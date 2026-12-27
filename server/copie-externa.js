'use strict';
// Copia de siguranță în alt loc (în afara serverului), criptată, într-un spațiu de stocare compatibil S3 din UE
// (de ex. AWS S3 Frankfurt, Cloudflare R2 cu jurisdicția UE, Backblaze B2 EU, Hetzner Object Storage).
// Pornește doar dacă sunt puse toate variabilele:
//   BACKUP_S3_ENDPOINT   ex. https://s3.eu-central-1.amazonaws.com   (fără numele găleții)
//   BACKUP_S3_REGIUNE    ex. eu-central-1  (la R2: auto)
//   BACKUP_S3_GALEATA    numele găleții (bucket)
//   BACKUP_S3_CHEIE_ID   / BACKUP_S3_SECRET   cheia de acces, doar cu drept de scriere în găleată
//   BACKUP_CHEIE         cheia de criptare: 32 de octeți în base64 (openssl rand -base64 32); se păstrează și offline!
// Fișierul trimis: gzip + AES-256-GCM, cu antetul „SKP1” + 12 octeți IV + 16 octeți tag. Furnizorul de stocare nu
// poate citi datele. Decriptarea: node scripts/copie-decripteaza.mjs <fisier.enc> <iesire.db> (cu BACKUP_CHEIE).
// Cât se păstrează acolo: regula de ciclu de viață a găleții (recomandat 30 de zile).
const crypto = require('node:crypto');
const fs = require('node:fs');
const zlib = require('node:zlib');

const ANTET = Buffer.from('SKP1');

function config(env = process.env) {
  const c = {
    endpoint: (env.BACKUP_S3_ENDPOINT || '').replace(/\/+$/, ''),
    regiune: env.BACKUP_S3_REGIUNE || '',
    galeata: env.BACKUP_S3_GALEATA || '',
    cheieId: env.BACKUP_S3_CHEIE_ID || '',
    secret: env.BACKUP_S3_SECRET || '',
    cheie: env.BACKUP_CHEIE ? Buffer.from(env.BACKUP_CHEIE, 'base64') : null,
  };
  const pornit = Boolean(c.endpoint && c.regiune && c.galeata && c.cheieId && c.secret && c.cheie);
  if (pornit && c.cheie.length !== 32) throw new Error('BACKUP_CHEIE trebuie să aibă 32 de octeți (base64)');
  if (pornit && !/^https:\/\//.test(c.endpoint)) throw new Error('BACKUP_S3_ENDPOINT trebuie să înceapă cu https://');
  return pornit ? c : null;
}

/** gzip + AES-256-GCM. */
function cripteaza(date, cheie) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', cheie, iv);
  const corp = Buffer.concat([c.update(zlib.gzipSync(date, { level: 6 })), c.final()]);
  return Buffer.concat([ANTET, iv, c.getAuthTag(), corp]);
}

function decripteaza(buf, cheie) {
  if (!buf.subarray(0, 4).equals(ANTET)) throw new Error('Nu e o copie sKOOLplay criptată');
  const d = crypto.createDecipheriv('aes-256-gcm', cheie, buf.subarray(4, 16));
  d.setAuthTag(buf.subarray(16, 32));
  return zlib.gunzipSync(Buffer.concat([d.update(buf.subarray(32)), d.final()]));
}

const sha256 = (x) => crypto.createHash('sha256').update(x).digest('hex');
const hmac = (k, x) => crypto.createHmac('sha256', k).update(x).digest();
const uriCale = (p) => p.split('/').map((s) => encodeURIComponent(s).replace(/[!'()*]/g, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`)).join('/');

/**
 * Antetele semnate AWS Signature V4 pentru o cerere S3 (fără parametri în URL).
 * `antete` sunt cele care se semnează pe lângă host, x-amz-date și x-amz-content-sha256.
 */
function semneaza({ metoda, url, regiune, cheieId, secret, corpSha, data = new Date(), antete = {} }) {
  const u = new URL(url);
  const amz = data.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const zi = amz.slice(0, 8);
  const toate = { ...Object.fromEntries(Object.entries(antete).map(([k, v]) => [k.toLowerCase(), String(v).trim()])), host: u.host, 'x-amz-content-sha256': corpSha, 'x-amz-date': amz };
  const chei = Object.keys(toate).sort();
  const canonic = [metoda, uriCale(decodeURIComponent(u.pathname)), '', chei.map((k) => `${k}:${toate[k]}\n`).join(''), chei.join(';'), corpSha].join('\n');
  const scop = `${zi}/${regiune}/s3/aws4_request`;
  const deSemnat = ['AWS4-HMAC-SHA256', amz, scop, sha256(canonic)].join('\n');
  const k = hmac(hmac(hmac(hmac(`AWS4${secret}`, zi), regiune), 's3'), 'aws4_request');
  const semnatura = crypto.createHmac('sha256', k).update(deSemnat).digest('hex');
  return { ...toate, authorization: `AWS4-HMAC-SHA256 Credential=${cheieId}/${scop}, SignedHeaders=${chei.join(';')}, Signature=${semnatura}` };
}

/**
 * Ca `cripteaza`, dar pe fluxuri, într-un fișier: baza nu se citește toată în memorie și comprimarea nu oprește serverul
 * (pe o bază de câțiva GB, varianta din memorie ar fi blocat serverul zeci de secunde și ar fi cerut GB de RAM).
 * Același format: antet, IV, tag (scris la final, la locul lui), apoi datele.
 */
async function cripteazaFisier(sursa, dest, cheie) {
  const { pipeline } = require('node:stream/promises');
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', cheie, iv);
  fs.writeFileSync(dest, Buffer.concat([ANTET, iv, Buffer.alloc(16)]));
  await pipeline(fs.createReadStream(sursa), zlib.createGzip({ level: 6 }), c, fs.createWriteStream(dest, { flags: 'a' }));
  const fd = fs.openSync(dest, 'r+');
  try {
    fs.writeSync(fd, c.getAuthTag(), 0, 16, 16);
  } finally {
    fs.closeSync(fd);
  }
  return dest;
}

async function sha256Fisier(fisier) {
  const h = crypto.createHash('sha256');
  for await (const b of fs.createReadStream(fisier)) h.update(b);
  return h.digest('hex');
}

/** Criptează fișierul și îl trimite în găleată, ca <prefix>/<nume>.enc. Întoarce cheia obiectului. */
async function trimite(fisier, c = config()) {
  if (!c) throw new Error('Copia externă nu e configurată');
  const enc = `${fisier}.enc.tmp`;
  try {
    await cripteazaFisier(fisier, enc, c.cheie);
    const cheieObiect = `copii/${require('node:path').basename(fisier)}.enc`;
    const url = `${c.endpoint}/${c.galeata}/${cheieObiect}`;
    const corpSha = await sha256Fisier(enc);
    const antete = semneaza({ metoda: 'PUT', url, regiune: c.regiune, cheieId: c.cheieId, secret: c.secret, corpSha, antete: { 'content-type': 'application/octet-stream' } });
    delete antete.host; // îl pune fetch
    antete['content-length'] = String(fs.statSync(enc).size);
    const { Readable } = require('node:stream');
    const r = await fetch(url, { method: 'PUT', headers: antete, body: Readable.toWeb(fs.createReadStream(enc)), duplex: 'half' });
    if (!r.ok) throw new Error(`stocarea a răspuns ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return cheieObiect;
  } finally {
    fs.rmSync(enc, { force: true });
  }
}

module.exports = { config, cripteaza, cripteazaFisier, decripteaza, semneaza, trimite };

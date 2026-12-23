// Urcă pachetul AAB semnat în Google Play, pe pista de testare internă. Rulează doar în GitHub Actions.
// Cheia contului de serviciu vine din Secrets (GOOGLE_PLAY_SERVICE_ACCOUNT_JSON), niciodată din repo, și nu se afișează.
//   node scripts/google-play.mjs <fișier.aab>
// Variabile: GOOGLE_PLAY_SERVICE_ACCOUNT_JSON (cheia JSON), GOOGLE_PLAY_TRACK (implicit „internal”),
//            GOOGLE_PLAY_STATUS (implicit „draft”: cât aplicația nu e publicată încă în Google Play, Google primește
//            doar ediții „draft”; după prima publicare se poate pune „completed”).
import crypto from 'node:crypto';
import { readFile } from 'node:fs/promises';

const PACHET = 'ro.skoolvers.skoolplay';
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PACHET}`;
const UPLOAD = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${PACHET}`;
const PISTA = process.env.GOOGLE_PLAY_TRACK || 'internal';
const STARE = process.env.GOOGLE_PLAY_STATUS || 'draft';

const aab = process.argv[2];
if (!aab) throw new Error('Lipsește fișierul AAB.');
if (!['draft', 'completed'].includes(STARE)) throw new Error('GOOGLE_PLAY_STATUS: draft sau completed.');
const cont = JSON.parse(process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON || '{}');
if (!cont.client_email || !cont.private_key) throw new Error('Cheia contului de serviciu Google Play lipsește sau e incompletă.');

const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
async function jeton() {
  const acum = Math.floor(Date.now() / 1000);
  const msg = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: cont.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: acum - 5, exp: acum + 1800 })}`;
  const sem = crypto.sign('sha256', Buffer.from(msg), cont.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${msg}.${sem}` }),
  });
  if (!r.ok) throw new Error(`Google nu a dat acces (${r.status}). Verificați contul de serviciu și invitația lui în Play Console.`);
  return (await r.json()).access_token;
}

const tok = await jeton();
async function cere(url, { method = 'GET', body, tip = 'application/json' } = {}) {
  const r = await fetch(url, { method, headers: { authorization: `Bearer ${tok}`, ...(body ? { 'content-type': tip } : {}) }, body: body && tip === 'application/json' ? JSON.stringify(body) : body });
  const text = await r.text();
  // mesajul Google spune ce lipsește (aplicația, drepturile contului), fără să conțină cheia
  if (!r.ok) throw new Error(`Google Play ${method} ${url.replace(API, '').replace(UPLOAD, '')}: ${r.status} ${text.slice(0, 400)}`);
  return text ? JSON.parse(text) : {};
}

const editare = await cere(`${API}/edits`, { method: 'POST', body: {} });
try {
  const pachet = await cere(`${UPLOAD}/edits/${editare.id}/bundles?uploadType=media`, { method: 'POST', body: await readFile(aab), tip: 'application/octet-stream' });
  console.log(`Pachet urcat: versiunea ${pachet.versionCode}`);
  await cere(`${API}/edits/${editare.id}/tracks/${PISTA}`, {
    method: 'PUT',
    body: { track: PISTA, releases: [{ name: `sKOOLplay ${pachet.versionCode}`, versionCodes: [String(pachet.versionCode)], status: STARE }] },
  });
  await cere(`${API}/edits/${editare.id}:commit`, { method: 'POST' });
  console.log(`Gata: versiunea ${pachet.versionCode} e pe pista „${PISTA}” (${STARE}).`);
} catch (e) {
  await cere(`${API}/edits/${editare.id}`, { method: 'DELETE' }).catch(() => {});
  throw e;
}

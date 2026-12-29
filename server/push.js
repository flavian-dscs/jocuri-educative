'use strict';
// Notificările pe telefon (Web Push), pentru aplicația familiilor:
//  - părintele: când copilul termină o lecție sau o fișă (dacă vrea);
//  - copilul: un memento pe zi, la ora aleasă de părinte, doar dacă n-a învățat încă în ziua aceea.
// Cheile VAPID: din variabilele VAPID_PUBLIC_KEY și VAPID_PRIVATE_KEY; dacă lipsesc, le generăm o dată
// și le păstrăm în baza de date (administratorul le vede în panou, ca să le poată pune în Render).
const webpush = require('web-push');
const { one, all, run } = require('./db');

let cheiCache = null;
function chei() {
  if (cheiCache) return cheiCache;
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) cheiCache = { publicKey: process.env.VAPID_PUBLIC_KEY, privateKey: process.env.VAPID_PRIVATE_KEY, sursa: 'env' };
  else {
    let r = one("SELECT v FROM config WHERE k = 'vapid'");
    if (!r) {
      const k = webpush.generateVAPIDKeys();
      run("INSERT OR IGNORE INTO config (k, v) VALUES ('vapid', ?)", JSON.stringify(k));
      r = one("SELECT v FROM config WHERE k = 'vapid'");
    }
    cheiCache = { ...JSON.parse(r.v), sursa: 'baza' };
  }
  webpush.setVapidDetails(process.env.VAPID_SUBJECT || `mailto:${process.env.EMAIL_FROM || 'contact@digitalitysmart.ro'}`, cheiCache.publicKey, cheiCache.privateKey);
  return cheiCache;
}

let sender = null;
/** Pentru teste: înlocuiește trimiterea reală. */
function setSender(fn) {
  sender = fn;
}

function aboneaza(parentId, sub) {
  const endpoint = String(sub?.endpoint || '');
  const p256dh = String(sub?.keys?.p256dh || '');
  const auth = String(sub?.keys?.auth || '');
  if (!/^https:\/\/\S{10,600}$/.test(endpoint) || !p256dh || !auth || p256dh.length > 200 || auth.length > 100) return false;
  run('INSERT INTO push_subs (parent_id, endpoint, p256dh, auth) VALUES (?, ?, ?, ?) ON CONFLICT (endpoint) DO UPDATE SET parent_id = excluded.parent_id, p256dh = excluded.p256dh, auth = excluded.auth', parentId, endpoint, p256dh, auth);
  return true;
}
const dezaboneaza = (parentId, endpoint) => run('DELETE FROM push_subs WHERE parent_id = ? AND endpoint = ?', parentId, String(endpoint || '')).changes > 0;
const abonamente = (parentId) => one('SELECT COUNT(*) AS n FROM push_subs WHERE parent_id = ?', parentId).n;

/** Cheile VAPID sunt puse în variabilele serverului (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)? Doar atunci paginile familiilor
 * fără cont (grădinița, after-school-ul, pagina părinților de la școală) arată butonul de notificări pe telefon. */
const dinVariabile = () => !!(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);

/** Trimite un mesaj către un singur abonament (telefon). Aruncă eroarea serviciului de notificări (404/410: abonamentul nu mai există). */
async function trimite(sub, payload, ttl = 6 * 3600) {
  if (sender) return sender(sub, payload);
  chei();
  return webpush.sendNotification(sub, payload, { TTL: ttl });
}

/** Trimite o notificare pe toate telefoanele părintelui. Întoarce câte au plecat. */
async function laParinte(parentId, { title, body, url = '/familie', tag }) {
  const subs = all('SELECT * FROM push_subs WHERE parent_id = ?', parentId);
  if (!subs.length) return 0;
  const payload = JSON.stringify({ title, body, url, tag });
  let n = 0;
  for (const s of subs) {
    const sub = { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } };
    try {
      await trimite(sub, payload);
      n++;
    } catch (e) {
      // abonamentul nu mai există (aplicația dezinstalată sau notificările oprite)
      if (e.statusCode === 404 || e.statusCode === 410) run('DELETE FROM push_subs WHERE id = ?', s.id);
      else console.error('[push]', e.statusCode || '', e.message);
    }
  }
  return n;
}

const acumRo = () => {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t) => f.find((x) => x.type === t).value;
  return { zi: process.env.ZI_AZI || `${g('year')}-${g('month')}-${g('day')}`, ora: process.env.ZI_ORA != null ? Number(process.env.ZI_ORA) : Number(g('hour')) };
};

/** Mementoul zilnic pentru copii: după ora aleasă, o dată pe zi, doar dacă n-a învățat încă azi. */
async function mementouri() {
  const { zi, ora } = acumRo();
  const F = require('./familie');
  const rows = all(
    `SELECT f.parent_id, f.student_id, f.memento_ora, s.first_name, s.gender FROM family_children f JOIN students s ON s.id = f.student_id
     WHERE s.active = 1 AND f.memento_ora IS NOT NULL AND f.memento_ora <= ? AND (f.memento_la IS NULL OR f.memento_la < ?)`,
    ora,
    zi,
  );
  let trimise = 0;
  for (const r of rows) {
    run('UPDATE family_children SET memento_la = ? WHERE parent_id = ? AND student_id = ?', zi, r.parent_id, r.student_id);
    if (F.timpAzi(r.student_id) > 0) continue; // a învățat deja azi
    // mesaj blând: fără „nu-ți pierde seria”; doar când mai lipsește o zi până la ținta săptămânii
    const body = F.zileSaptamana(r.student_id) === F.TINTA_ZILE - 1 ? 'Încă o zi și ajungi la ținta săptămânii! 🎯 O lecție de 5 minute și gata.' : 'Harta te așteaptă! O lecție de 5 minute și mai faci un pas. 🗺️';
    trimise += await laParinte(r.parent_id, { title: `🦉 ${r.first_name}, e timpul pentru o lecție!`, body, tag: `memento-${r.student_id}` });
  }
  return trimise;
}

module.exports = { chei, dinVariabile, trimite, setSender, aboneaza, dezaboneaza, abonamente, laParinte, mementouri };

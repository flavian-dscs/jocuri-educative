'use strict';
// 🔔 Notificările familiilor care intră fără cont, cu linkul personal al copilului:
//  - pagina părinților de la grădiniță și de la after-school (/gradinita/p/<cod>, /after-school/p/<cod>): familia „c:<id copil>”;
//  - pagina părinților de la școală (/parinte/<cod>): familia „s:<id elev>”.
// Ce intră în listă: copilul a sosit, a plecat (cu cine), raportul zilei e gata, anunț nou, răspuns la o cerere, mesaj de la
// învățător (școala), suma de plată a lunii și plata primită, reînscrierea pentru anul următor (grădinița și after-school-ul),
// „nu a fost la școală” la tura de preluare (after-school), incidentele și medicamentele. Doar despre copilul familiei:
// anunțurile sunt ale grupei, clasei sau ale întregului centru, niciodată despre alți copii. Nimic de vânzare.
// Pe pagină: lista cu cele necitite, „marchează citite” și ce vrea familia să primească. Pe telefon (Web Push), doar dacă
// serverul are cheile VAPID în variabile (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, opțional VAPID_SUBJECT); fără ele, butonul nu apare.
// Notificările sunt doar pentru adulți: copiii nu au pagina aceasta. Se șterg după 90 de zile.
// Aplicația pentru familii (cu cont) are mesajele ei (server/notificari.js); școala le trimite pe amândouă (legatura.anuntaFamilia).
const crypto = require('node:crypto');
const { db, one, all, run } = require('./db');

db.exec(`
CREATE TABLE IF NOT EXISTS nf_notificari (
  id          INTEGER PRIMARY KEY,
  familie     TEXT NOT NULL,
  tip         TEXT NOT NULL,
  cheie       TEXT NOT NULL UNIQUE,
  titlu       TEXT NOT NULL,
  text        TEXT NOT NULL DEFAULT '',
  ancora      TEXT,
  pe_telefon  INTEGER NOT NULL DEFAULT 0,
  citit_la    TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_nf_familie ON nf_notificari(familie, id);
CREATE INDEX IF NOT EXISTS idx_nf_vechi ON nf_notificari(created_at);
CREATE TABLE IF NOT EXISTS nf_preferinte (
  familie  TEXT PRIMARY KEY,
  oprite   TEXT NOT NULL DEFAULT '[]'
);
CREATE TABLE IF NOT EXISTS nf_push (
  id          INTEGER PRIMARY KEY,
  familie     TEXT NOT NULL,
  link        TEXT NOT NULL,
  endpoint    TEXT NOT NULL,
  p256dh      TEXT NOT NULL,
  auth        TEXT NOT NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (familie, endpoint)
);
CREATE INDEX IF NOT EXISTS idx_nf_push ON nf_push(familie);
-- ✉️ emailul familiei (pentru cei fără telefon abonat): adresa scrisă de familie pe pagina ei, confirmată din emailul primit
CREATE TABLE IF NOT EXISTS nf_email (
  familie      TEXT PRIMARY KEY,
  email        TEXT NOT NULL,
  link         TEXT NOT NULL,
  confirmat_la TEXT,
  mod          TEXT NOT NULL DEFAULT 'auto' CHECK (mod IN ('auto','mereu','nu')),
  rezumat_zi   TEXT,
  cereri_zi    TEXT,
  cereri_n     INTEGER NOT NULL DEFAULT 0,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
`);
if (!db.prepare('PRAGMA table_info(nf_notificari)').all().some((c) => c.name === 'pe_email')) db.exec('ALTER TABLE nf_notificari ADD COLUMN pe_email INTEGER NOT NULL DEFAULT 0');

const PASTRARE_ZILE = 90;
const MAX_LISTA = 40;
const MAX_TELEFOANE = 10; // telefoane abonate pe același link (mama, tata, bunica…)
const MAX_PE_TELEFON_ZI = 20; // peste atât, în aceeași zi, notificările rămân doar pe pagină

/** Felurile notificărilor; „unde”: centru (grădiniță, after-school) sau școală; „email”: intră și în rezumatul de pe email. */
const TIPURI = {
  sosire: { ic: '🚪', nume: 'A sosit', unde: ['centru'], email: true },
  plecare: { ic: '👋', nume: 'A plecat (și cu cine)', unde: ['centru'], email: true },
  raport: { ic: '🌙', nume: 'Raportul de seară e gata', nume_scoala: 'Raportul zilei e gata', unde: ['centru', 'scoala'], email: true },
  anunt: { ic: '📣', nume: 'Anunț nou', unde: ['centru', 'scoala'], email: true },
  cerere: { ic: '✉️', nume: 'Răspuns la o cerere', unde: ['centru', 'scoala'], email: true },
  mesaj: { ic: '💬', nume: 'Mesaj de la învățător', unde: ['scoala'], email: true },
  plata: { ic: '💰', nume: 'Suma de plată și plata primită', unde: ['centru'], email: true },
  // 🔁 reînscrierea pentru anul școlar următor (server/reinscrieri.js): pornirea, termenul nou, amintirea
  reinscriere: { ic: '🔁', nume: 'Reînscrierea pentru anul următor', unde: ['centru'], email: true },
  // ☀️ tabăra și programul de vacanță (after-school): locul primit de pe lista de așteptare, programul săptămânii
  tabara: { ic: '☀️', nume: 'Tabăra și programul de vacanță', unde: ['centru'], doar: 'after_school', email: true },
  // 🔐 codul de o zi făcut pe pagina familiei ajunge și pe celelalte telefoane ale familiei, ca să-l trimită (doar after-school);
  // nu pleacă niciodată pe email (e un cod de predare a copilului)
  predare: { ic: '🔐', nume: 'Codurile de predare de o zi', unde: ['centru'], doar: 'after_school' },
  // 🚶 tura de preluare (after-school): „nu a fost la școală azi” (Flavian, 01.01.2027) și corectura, dacă animatorul a greșit.
  // E urgentă: pleacă imediat, pe telefon și (cui primește veștile pe email) printr-un email pe loc, nu doar seara.
  tura: { ic: '🚶', nume: 'Nu a fost la școală (tura de preluare)', unde: ['centru'], doar: 'after_school', email: true },
  // 🩹 un incident sau un mic accident (pe loc și pe email, dacă familia primește emailuri) și 💊 medicamentele date (gradinita-sanatate.js)
  incident: { ic: '🩹', nume: 'Incidentele și accidentele mici', unde: ['centru'], email: true },
  medicament: { ic: '💊', nume: 'Medicamentele date sau nedate', unde: ['centru'], email: true },
};
const ANCORE = { sosire: 'azi', plecare: 'azi', raport: 'seara', anunt: 'anunturi', cerere: 'cereri', mesaj: 'scoala', plata: 'plata', predare: 'predare', tabara: 'tabara', tura: 'tura', reinscriere: 'reinscriere', incident: 'sanatate', medicament: 'sanatate' };

const unde = (familie) => (String(familie).startsWith('s:') ? 'scoala' : 'centru');
const amprenta = (s) => crypto.createHash('sha256').update(String(s || '')).digest('base64url').slice(0, 32);
const scurt = (s, n = 240) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };
const pentruCopil = (copilId) => `c:${Number(copilId)}`;
const pentruElev = (studentId) => `s:${Number(studentId)}`;

/** Felurile de notificări pe care le are familia (cu numele potrivit locului). */
function tipuriFamilie(familie, tip = null) {
  const u = unde(familie);
  if (!tip && u === 'centru') tip = copil(String(familie).slice(2))?.tip || null;
  return Object.entries(TIPURI).filter(([, t]) => t.unde.includes(u) && (!t.doar || t.doar === tip)).map(([id, t]) => ({ id, ic: t.ic, nume: u === 'scoala' && t.nume_scoala ? t.nume_scoala : tip === 'after_school' && id === 'raport' ? 'Raportul zilei e gata' : t.nume }));
}

// ---------------------------------------------------------------- preferințele
function oprite(familie) {
  const r = one('SELECT oprite FROM nf_preferinte WHERE familie = ?', familie);
  try { return new Set(r ? JSON.parse(r.oprite) : []); } catch { return new Set(); }
}
/** Ce vrea familia să primească: { sosire: true, plecare: false, … }; ce lipsește rămâne cum era. */
function salveazaPreferinte(familie, alegeri) {
  const valide = new Set(tipuriFamilie(familie).map((t) => t.id));
  const o = oprite(familie);
  for (const [k, v] of Object.entries(alegeri || {})) {
    if (!valide.has(k)) continue;
    if (v) o.delete(k);
    else o.add(k);
  }
  run('INSERT INTO nf_preferinte (familie, oprite) VALUES (?, ?) ON CONFLICT (familie) DO UPDATE SET oprite = excluded.oprite', familie, JSON.stringify([...o].sort()));
  return preferinte(familie);
}
const preferinte = (familie, tip) => { const o = oprite(familie); return tipuriFamilie(familie, tip).map((t) => ({ ...t, pornit: !o.has(t.id) })); };

// ---------------------------------------------------------------- linkul familiei (pentru telefon)
/** Codul de acum al linkului familiei și adresa paginii; null dacă linkul nu mai există. */
function linkFamilie(familie) {
  const [u, id] = String(familie).split(':');
  if (u === 'c') {
    const c = one('SELECT c.token, o.type FROM gr_copii c JOIN organizations o ON o.id = c.org_id WHERE c.id = ? AND c.activ = 1', Number(id));
    return c?.token ? { token: c.token, url: `${c.type === 'after_school' ? '/after-school' : '/gradinita'}/p/${c.token}` } : null;
  }
  if (u === 's') {
    const s = one('SELECT parent_token FROM students WHERE id = ? AND active = 1', Number(id));
    return s?.parent_token ? { token: s.parent_token, url: `/parinte/${s.parent_token}` } : null;
  }
  return null;
}

// ---------------------------------------------------------------- adăugarea
/**
 * O notificare pentru familie. „cheie” o face unică (de ex. „a sosit” o dată pe zi pentru același copil): a doua oară,
 * cu actualizeaza = true, textul se schimbă și redevine necitită, dar telefonul nu mai sună.
 * Nu se face nimic dacă familia a oprit felul acesta de notificare. Întoarce { id, noua } sau null.
 * faraTelefon: doar pe pagină (de exemplu datele demo, puse la pornire).
 */
function adauga(familie, tip, { cheie, titlu, text = '', ancora = null, actualizeaza = true, faraTelefon = false }) {
  if (!TIPURI[tip] || !cheie || !titlu) return null;
  if (oprite(familie).has(tip)) return null;
  const vechi = one('SELECT id FROM nf_notificari WHERE cheie = ?', cheie);
  if (vechi) {
    if (actualizeaza) run('UPDATE nf_notificari SET titlu = ?, text = ?, citit_la = NULL WHERE id = ?', scurt(titlu, 160), scurt(text, 600), vechi.id);
    return { id: vechi.id, noua: false };
  }
  const id = Number(run('INSERT INTO nf_notificari (familie, tip, cheie, titlu, text, ancora) VALUES (?, ?, ?, ?, ?, ?)', familie, tip, cheie, scurt(titlu, 160), scurt(text, 600), ancora || (unde(familie) === 'scoala' ? 'scoala' : ANCORE[tip]) || null).lastInsertRowid);
  if (!faraTelefon) peTelefon(familie, id).catch((e) => console.error('[notificări familii]', e.message));
  return { id, noua: true };
}
/** Scoate notificările cu aceste chei (de ex. sosirea anulată, anunțul șters, luna redeschisă). */
function retrage(cheie, { prefix = false } = {}) {
  return prefix ? run("DELETE FROM nf_notificari WHERE cheie LIKE ? ESCAPE '\\'", `${String(cheie).replace(/[\\%_]/g, (x) => `\\${x}`)}%`).changes : run('DELETE FROM nf_notificari WHERE cheie = ?', cheie).changes;
}

// ---------------------------------------------------------------- lista de pe pagină
const out = (n) => ({ id: n.id, tip: n.tip, ic: TIPURI[n.tip]?.ic || '🔔', titlu: n.titlu, text: n.text, ancora: n.ancora, citita: !!n.citit_la, created_at: n.created_at });
const lista = (familie, limit = MAX_LISTA) => all('SELECT * FROM nf_notificari WHERE familie = ? ORDER BY id DESC LIMIT ?', familie, limit).map(out);
const necitite = (familie) => one('SELECT COUNT(*) AS n FROM nf_notificari WHERE familie = ? AND citit_la IS NULL', familie).n;
/** „Marchează citite”: toate sau doar cele date (doar ale familiei). */
function marcheazaCitite(familie, ids = null) {
  if (Array.isArray(ids) && ids.length) {
    const v = ids.map(Number).filter(Number.isInteger).slice(0, 200);
    if (v.length) run(`UPDATE nf_notificari SET citit_la = datetime('now') WHERE familie = ? AND citit_la IS NULL AND id IN (${v.map(() => '?').join(',')})`, familie, ...v);
  } else run("UPDATE nf_notificari SET citit_la = datetime('now') WHERE familie = ? AND citit_la IS NULL", familie);
  return necitite(familie);
}

/** Tot ce arată pagina familiei: lista, câte sunt necitite, preferințele și dacă se pot primi pe telefon. */
function pentruPagina(familie, tip) {
  const disponibil = pushDisponibil();
  return {
    lista: lista(familie), necitite: necitite(familie), preferinte: preferinte(familie, tip),
    telefon: disponibil ? { disponibil: true, cheie: process.env.VAPID_PUBLIC_KEY, telefoane: telefoane(familie) } : { disponibil: false },
    email: emailStare(familie),
  };
}

// ---------------------------------------------------------------- pe telefon (Web Push)
/** Doar cu cheile VAPID puse în variabilele serverului (nu cele generate în bază pentru aplicația de acasă). */
const pushDisponibil = () => require('./push').dinVariabile();
const linkCurent = (familie) => linkFamilie(familie)?.token || '';
/** Telefoanele abonate cu linkul de acum (după un link nou, cele vechi nu mai primesc nimic). */
const telefoane = (familie) => { const l = amprenta(linkCurent(familie)); return one('SELECT COUNT(*) AS n FROM nf_push WHERE familie = ? AND link = ?', familie, l).n; };

function abonamentValid(sub) {
  const endpoint = String(sub?.endpoint || '');
  const p256dh = String(sub?.keys?.p256dh || '');
  const auth = String(sub?.keys?.auth || '');
  if (!/^https:\/\/\S{10,600}$/.test(endpoint) || !/^[A-Za-z0-9_-]{20,200}={0,2}$/.test(p256dh) || !/^[A-Za-z0-9_-]{8,100}={0,2}$/.test(auth)) return null;
  return { endpoint, p256dh, auth };
}
/** Abonează telefonul la notificările familiei. Cel mult 10 telefoane: cel mai vechi iese. */
async function aboneaza(familie, sub) {
  if (!pushDisponibil()) return { ok: false, motiv: 'indisponibil' };
  const v = abonamentValid(sub);
  if (!v) return { ok: false, motiv: 'invalid' };
  const link = amprenta(linkCurent(familie));
  run('INSERT INTO nf_push (familie, link, endpoint, p256dh, auth) VALUES (?, ?, ?, ?, ?) ON CONFLICT (familie, endpoint) DO UPDATE SET link = excluded.link, p256dh = excluded.p256dh, auth = excluded.auth', familie, link, v.endpoint, v.p256dh, v.auth);
  run('DELETE FROM nf_push WHERE familie = ? AND id NOT IN (SELECT id FROM nf_push WHERE familie = ? ORDER BY id DESC LIMIT ?)', familie, familie, MAX_TELEFOANE);
  // un mesaj de probă, ca familia să vadă că merge (nu intră în listă)
  await trimiteLa(familie, { title: '🔔 Gata: notificările vin pe acest telefon', body: 'Le puteți opri oricând de pe pagina copilului.', tag: `nf-proba-${familie}` }, { doar: v.endpoint });
  return { ok: true, telefoane: telefoane(familie) };
}
const dezaboneaza = (familie, endpoint) => run('DELETE FROM nf_push WHERE familie = ? AND endpoint = ?', familie, String(endpoint || '')).changes > 0;
const esteAbonat = (familie, endpoint) => !!one('SELECT 1 AS x FROM nf_push WHERE familie = ? AND endpoint = ? AND link = ?', familie, String(endpoint || ''), amprenta(linkCurent(familie)));

/** Ce pleacă spre serviciul de notificări: titlul, un rând, unde duce atingerea și eticheta (o notificare nouă o înlocuiește pe cea veche cu aceeași etichetă). */
function mesajTelefon(n, url) {
  return { title: n.titlu, body: scurt(n.text, 140), url: `${url}#${n.ancora || 'notificari'}`, tag: `nf-${n.familie}-${n.tip}` };
}
async function trimiteLa(familie, payload, { doar = null } = {}) {
  const P = require('./push');
  const l = linkFamilie(familie);
  if (!l) return 0;
  const link = amprenta(l.token);
  run('DELETE FROM nf_push WHERE familie = ? AND link != ?', familie, link); // abonate cu un link vechi: nu mai primesc nimic
  const subs = all('SELECT * FROM nf_push WHERE familie = ?', familie).filter((s) => !doar || s.endpoint === doar);
  const text = JSON.stringify({ ...payload, url: payload.url || `${l.url}#notificari` });
  let n = 0;
  for (const s of subs) {
    try {
      await P.trimite({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, text);
      n++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) run('DELETE FROM nf_push WHERE id = ?', s.id); // telefonul a oprit notificările
      else console.error('[notificări familii] telefon:', e.statusCode || '', e.message);
    }
  }
  return n;
}
/** Notificarea nouă pleacă și pe telefoanele familiei (cel mult 20 pe zi; restul rămân pe pagină). */
async function peTelefon(familie, id) {
  if (!pushDisponibil()) return 0;
  if (!one('SELECT 1 AS x FROM nf_push WHERE familie = ?', familie)) return 0;
  const azi = one("SELECT COUNT(*) AS n FROM nf_notificari WHERE familie = ? AND pe_telefon = 1 AND created_at > datetime('now', '-1 day')", familie).n;
  if (azi >= MAX_PE_TELEFON_ZI) return 0;
  const n = one('SELECT * FROM nf_notificari WHERE id = ?', id);
  const l = linkFamilie(familie);
  if (!n || !l) return 0;
  run('UPDATE nf_notificari SET pe_telefon = 1 WHERE id = ?', id);
  return trimiteLa(familie, mesajTelefon(n, l.url));
}

// ---------------------------------------------------------------- ✉️ pe email (familiile fără telefon abonat)
// Familia își scrie adresa pe pagina copilului (sau o ia din cererea de înscriere) și o confirmă din emailul primit.
// Decizia (val2e, 31.12.2026): un singur email pe zi, seara (rezumatul zilei), cu ce nu a citit încă pe pagină; nu câte un email
// la fiecare veste. Singura excepție: 🚶 „nu a fost la școală” (și corectura ei) pleacă pe loc (emailAcum, Flavian 01.01.2027).
// Implicit („auto”) pleacă doar dacă familia nu are niciun telefon abonat; poate alege „mereu” sau „deloc”.
// Ce a oprit la „⚙️ Ce notificări primiți” nu intră nici în email. Codurile de predare (🔐) nu pleacă niciodată pe email.
// În email: doar prenumele copilului și vestea (ca pe pagină). Fiecare email are linkul „Nu mai primesc emailuri” (semnat).
// Centrele și școlile demo nu trimit emailuri; adresele demo sunt oprite și în server/email.js.
const ORA_REZUMAT = 19; // ora României după care pleacă rezumatul zilei
const MAX_CONFIRMARI_ZI = 3; // emailuri de confirmare pe zi, pe familie
const ZILE_CONFIRMARE = 3; // linkul de confirmare merge 3 zile
const MODURI_EMAIL = { auto: 'Doar dacă nu primiți notificările pe telefon', mereu: 'Mereu, și dacă le primiți pe telefon', nu: 'Deloc' };
const eEmail = (e) => e.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const ascunde = (e) => String(e).replace(/^(.)[^@]*(@.*)$/, (_m, a, b) => `${a}•••${b}`);
const adresaSite = () => (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');
function cheieEmail() {
  let r = one("SELECT v FROM config WHERE k = 'nf_email_cheie'");
  if (!r) { run("INSERT OR IGNORE INTO config (k, v) VALUES ('nf_email_cheie', ?)", crypto.randomBytes(32).toString('hex')); r = one("SELECT v FROM config WHERE k = 'nf_email_cheie'"); }
  return r.v;
}
const semnEmail = (x) => crypto.createHmac('sha256', cheieEmail()).update(`nf-email|${x}`).digest('base64url').slice(0, 27);
/** Linkul semnat din email: c = confirmă adresa, o = oprește emailurile. Legat de familie, de adresă și (confirmarea) de zi. */
function jetonEmail(familie, email, scop, ts = Date.now()) {
  const x = Buffer.from(JSON.stringify({ f: familie, e: amprenta(String(email).toLowerCase()).slice(0, 12), s: scop, t: scop === 'c' ? Math.floor(ts / 1000) : 0 })).toString('base64url');
  return `${x}.${semnEmail(x)}`;
}
function dinJetonEmail(j) {
  const [x, s] = String(j || '').split('.');
  if (!x || !s || x.length > 300) return null;
  const a = Buffer.from(semnEmail(x));
  const b = Buffer.from(s);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  let d;
  try { d = JSON.parse(Buffer.from(x, 'base64url').toString('utf8')); } catch { return null; }
  if (!d || !/^[cs]:\d+$/.test(String(d.f)) || !['c', 'o'].includes(d.s)) return null;
  if (d.s === 'c' && Date.now() / 1000 - Number(d.t) > ZILE_CONFIRMARE * 86400) return { ...d, expirat: true };
  const r = one('SELECT * FROM nf_email WHERE familie = ?', d.f);
  if (!r || amprenta(r.email.toLowerCase()).slice(0, 12) !== d.e) return { ...d, alta_adresa: true };
  return { ...d, rand: r };
}
/** Centrul sau școala copilului e demo? Atunci nu pleacă emailuri (nici confirmarea). */
function eDemoFamilie(familie) {
  const [u, id] = String(familie).split(':');
  const o = u === 'c' ? one('SELECT o.demo FROM gr_copii c JOIN organizations o ON o.id = c.org_id WHERE c.id = ?', Number(id)) : one('SELECT o.demo FROM students s JOIN organizations o ON o.id = s.org_id WHERE s.id = ?', Number(id));
  return !!o?.demo;
}
/** Adresa din cererea de înscriere acceptată (grădinița și after-school-ul), dacă familia a scris una. */
function emailInscriere(familie) {
  const [u, id] = String(familie).split(':');
  if (u !== 'c') return '';
  try { return one("SELECT email FROM gr_inscrieri WHERE copil_id = ? AND email != '' ORDER BY id DESC LIMIT 1", Number(id))?.email || ''; } catch { return ''; }
}
const E = () => require('./email');
/** Rândul de email al familiei, doar dacă e legat de linkul de acum (după un link nou, adresa trebuie confirmată din nou). */
function randEmail(familie) {
  const r = one('SELECT * FROM nf_email WHERE familie = ?', familie);
  if (r && r.link !== amprenta(linkCurent(familie))) { run('DELETE FROM nf_email WHERE familie = ?', familie); return null; }
  return r;
}
/** Primește familia rezumatul pe email acum? (confirmată, nu „deloc”, iar la „auto”: niciun telefon abonat). */
const primesteEmail = (familie, r = randEmail(familie)) => !!(r?.confirmat_la && r.mod !== 'nu' && (r.mod === 'mereu' || !telefoane(familie)));
/** Ce vede pagina: adresa (ascunsă pe jumătate), dacă e confirmată, cum o primește și dacă emailurile chiar pleacă de pe server. */
function emailStare(familie) {
  const r = randEmail(familie);
  const ins = r ? '' : emailInscriere(familie);
  return {
    trimise: E().configurat(), demo: eDemoFamilie(familie), ora: ORA_REZUMAT, moduri: MODURI_EMAIL,
    ...(r ? { adresa: ascunde(r.email), confirmat: !!r.confirmat_la, mod: r.mod, primeste: primesteEmail(familie, r) } : { adresa: null }),
    ...(ins ? { din_inscriere: ascunde(ins) } : {}),
  };
}
async function trimiteConfirmarea(familie, email) {
  const x = familie.startsWith('c:') ? copil(familie.slice(2)) : one('SELECT first_name AS prenume FROM students WHERE id = ?', Number(familie.slice(2)));
  const link = `${adresaSite()}/email-familie/${jetonEmail(familie, email, 'c')}`;
  const titlu = 'Confirmați adresa pentru veștile despre copil';
  const corp = `<p>Bună ziua! Pe pagina copilului${x?.prenume ? ` (${E().esc(x.prenume)})` : ''} cineva a cerut ca veștile ${familie.startsWith('s:') ? 'de la școală' : 'de la centru'} să vină și pe această adresă de email: un singur email pe zi, seara, cu ce nu ați citit încă pe pagină.</p><p>Dacă dumneavoastră ați cerut, apăsați butonul de mai jos (linkul merge ${ZILE_CONFIRMARE} zile). Dacă nu, ignorați acest email: nu primiți nimic.</p>`;
  return E().trimite({ to: email, subject: titlu, html: E().sablon(titlu, corp, link, '✓ Confirm adresa', 'Primiți acest email pentru că adresa a fost scrisă pe pagina unui copil din sKOOLplay. Dacă nu vă privește, îl puteți ignora.'), text: `${titlu}\n\nDacă dumneavoastră ați cerut, deschideți linkul (merge ${ZILE_CONFIRMARE} zile):\n${link}\n\nDacă nu, ignorați acest email.` });
}
/** Familia își scrie adresa (sau o ia din cererea de înscriere): pleacă emailul de confirmare. Cel mult 3 pe zi. */
async function emailCere(familie, b = {}) {
  const email = (b.din_inscriere ? emailInscriere(familie) : b.retrimite ? one('SELECT email FROM nf_email WHERE familie = ?', familie)?.email || '' : String(b.email || '')).trim().toLowerCase();
  if (!eEmail(email)) return { ok: false, motiv: 'Adresa de email nu e validă.' };
  if (eDemoFamilie(familie)) return { ok: false, motiv: 'Aici e o pagină demo: emailurile nu pleacă.' };
  if (!linkFamilie(familie)) return { ok: false, motiv: 'Linkul nu mai este valabil.' };
  const zi = aziRo();
  const vechi = one('SELECT * FROM nf_email WHERE familie = ?', familie);
  const n = vechi?.cereri_zi === zi ? vechi.cereri_n : 0;
  if (n >= MAX_CONFIRMARI_ZI) return { ok: false, motiv: `Azi s-au trimis deja ${MAX_CONFIRMARI_ZI} emailuri de confirmare. Încercați mâine.` };
  const link = amprenta(linkCurent(familie));
  const aceeasi = vechi && vechi.email === email && vechi.link === link;
  run(`INSERT INTO nf_email (familie, email, link, confirmat_la, mod, cereri_zi, cereri_n) VALUES (?, ?, ?, NULL, 'auto', ?, 1)
       ON CONFLICT (familie) DO UPDATE SET email = excluded.email, link = excluded.link, confirmat_la = ${aceeasi ? 'nf_email.confirmat_la' : 'NULL'}, cereri_zi = excluded.cereri_zi, cereri_n = ?`, familie, email, link, zi, n + 1);
  if (aceeasi && vechi.confirmat_la) return { ok: true, deja: true };
  await trimiteConfirmarea(familie, email);
  return { ok: true };
}
function emailMod(familie, mod) {
  if (!MODURI_EMAIL[mod]) return false;
  return run('UPDATE nf_email SET mod = ? WHERE familie = ?', mod, familie).changes > 0;
}
const emailScoate = (familie) => run('DELETE FROM nf_email WHERE familie = ?', familie).changes > 0;
/** Linkul din email (pagina /email-familie/<jeton>): confirmă adresa sau oprește emailurile. */
function emailDinLink(jeton, { aplica = false } = {}) {
  const d = dinJetonEmail(jeton);
  if (!d) return { stare: 'invalid' };
  if (d.expirat) return { stare: 'expirat' };
  if (d.alta_adresa) return { stare: d.s === 'o' ? 'oprit' : 'invalid' };
  if (!aplica) return { stare: d.s === 'c' ? (d.rand.confirmat_la ? 'confirmat' : 'de_confirmat') : d.rand.mod === 'nu' ? 'oprit' : 'de_oprit', adresa: ascunde(d.rand.email) };
  if (d.s === 'c') run("UPDATE nf_email SET confirmat_la = COALESCE(confirmat_la, datetime('now')), mod = CASE WHEN mod = 'nu' THEN 'auto' ELSE mod END WHERE familie = ?", d.f);
  else run("UPDATE nf_email SET mod = 'nu' WHERE familie = ?", d.f);
  return { stare: d.s === 'c' ? 'confirmat' : 'oprit', adresa: ascunde(d.rand.email) };
}

const acumRo = () => {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t) => f.find((x) => x.type === t).value;
  return { zi: process.env.ZI_AZI || `${g('year')}-${g('month')}-${g('day')}`, ora: process.env.ZI_ORA != null ? Number(process.env.ZI_ORA) : Number(g('hour')) };
};
const TIPURI_EMAIL = Object.keys(TIPURI).filter((k) => TIPURI[k].email);
/** Rezumatul zilei pe email: cel mult unul pe zi pe familie, cu ce e nou și necitit de la ultimul (cel mult o zi și jumătate în urmă). */
async function rezumatEmail({ fortat = false } = {}) {
  const { zi, ora } = acumRo();
  if (!fortat && ora < ORA_REZUMAT) return 0;
  let trimise = 0;
  const randuri = all("SELECT * FROM nf_email WHERE confirmat_la IS NOT NULL AND mod != 'nu' AND (rezumat_zi IS NULL OR rezumat_zi < ?)", zi);
  for (const r0 of randuri) {
    await new Promise((x) => setImmediate(x)); // între familii, serverul răspunde și altor cereri
    const r = randEmail(r0.familie);
    if (!r) continue;
    run('UPDATE nf_email SET rezumat_zi = ? WHERE familie = ?', zi, r.familie);
    if (!primesteEmail(r.familie, r) || eDemoFamilie(r.familie)) continue;
    const ns = all(`SELECT * FROM nf_notificari WHERE familie = ? AND pe_email = 0 AND citit_la IS NULL AND created_at > datetime('now', '-36 hours') AND tip IN (${TIPURI_EMAIL.map(() => '?').join(',')}) ORDER BY id`, r.familie, ...TIPURI_EMAIL);
    if (!ns.length) continue;
    run(`UPDATE nf_notificari SET pe_email = 1 WHERE id IN (${ns.map(() => '?').join(',')})`, ...ns.map((n) => n.id));
    if (await E().trimite(mesajEmail(r, ns))) trimise++;
  }
  return trimise;
}
/** Emailul cu veștile (rezumatul de seară sau, fără „subiect”, o veste urgentă trimisă pe loc): doar prenumele copilului și
 *  vestea, linkul paginii și „Nu mai primesc emailuri” (semnat, și în antetul List-Unsubscribe). */
function mesajEmail(r, ns, { acum = false } = {}) {
  const l = linkFamilie(r.familie);
  const x = r.familie.startsWith('c:') ? copil(r.familie.slice(2)) : one('SELECT first_name AS prenume FROM students WHERE id = ?', Number(r.familie.slice(2)));
  const prenume = x?.prenume || 'copil';
  const unde2 = r.familie.startsWith('s:') ? 'de la școală' : x?.tip === 'after_school' ? 'de la after-school' : 'de la grădiniță';
  const subject = acum ? ns[0].titlu : `Veștile zilei despre ${prenume}, ${unde2}`;
  const pagina = `${adresaSite()}${l.url}#${acum ? ns[0].ancora || 'notificari' : 'notificari'}`;
  const opreste = `${adresaSite()}/email-familie/${jetonEmail(r.familie, r.email, 'o')}`;
  const es = E().esc;
  const intro = acum ? `<p>Bună ziua! O veste ${es(unde2)} despre ${es(prenume)}, trimisă imediat:</p>` : `<p>Bună seara! Iată ce e nou azi pe pagina copilului (${es(prenume)}):</p>`;
  const html = E().sablon(subject, `${intro}${ns.map((n) => `<h3 style="margin:16px 0 4px;font-size:16px">${es(n.titlu)}</h3>${n.text ? `<div style="color:#344054;white-space:pre-line">${es(n.text)}</div>` : ''}`).join('')}
<p style="margin-top:18px;color:#667085;font-size:13px">Nu mai vreți aceste emailuri? <a href="${es(opreste)}" style="color:#2563c9">Nu mai primesc emailuri</a>. Le puteți alege și de pe pagina copilului (🔔 Notificări → ✉️ Pe email).</p>`,
  pagina, 'Deschide pagina copilului', 'Primiți acest email pentru că ați confirmat adresa pe pagina copilului din sKOOLplay.');
  const text = `${subject}\n\n${ns.map((n) => `${n.titlu}${n.text ? `\n${n.text}` : ''}`).join('\n\n')}\n\nPagina copilului: ${pagina}\nNu mai primesc emailuri: ${opreste}`;
  return { to: r.email, subject, html, text, headers: { 'List-Unsubscribe': `<${opreste}>` } };
}
/**
 * ✉️ O veste urgentă pe email, pe loc (🚶 „nu a fost la școală” și corectura ei, 🩹 un incident), cu regulile rezumatului de seară: adresa
 * confirmată, „Deloc” oprește tot, la „auto” doar fără telefon abonat, niciodată la centrele demo. Vestea trimisă acum nu mai
 * intră în rezumatul de seară (pe_email = 1, pus înainte de trimitere; dacă emailul nu pleacă, redevine 0 și intră seara).
 * Întoarce promisiunea trimiterii sau null (nu pleacă nimic).
 */
function emailAcum(familie, notifId) {
  const r = randEmail(familie);
  if (!primesteEmail(familie, r) || eDemoFamilie(familie) || !E().configurat()) return null;
  const n = one('SELECT * FROM nf_notificari WHERE id = ? AND familie = ? AND pe_email = 0', Number(notifId), familie);
  if (!n || !TIPURI[n.tip]?.email || oprite(familie).has(n.tip) || !linkFamilie(familie)) return null;
  run('UPDATE nf_notificari SET pe_email = 1 WHERE id = ?', n.id);
  const inapoi = () => { run('UPDATE nf_notificari SET pe_email = 0 WHERE id = ?', n.id); return false; };
  return E().trimite(mesajEmail(r, [n], { acum: true })).then((ok) => ok || inapoi()).catch((e) => { console.error('[notificări familii] email:', e.message); return inapoi(); });
}

// ---------------------------------------------------------------- păstrarea: 90 de zile
function curata() {
  // abonamentele telefoanelor rămân cât e valabil linkul (cele de pe un link vechi se șterg la prima trimitere)
  return run("DELETE FROM nf_notificari WHERE created_at < datetime('now', ?)", `-${PASTRARE_ZILE} days`).changes;
}
try { curata(); } catch (e) { console.error('[notificări familii] curățare:', e.message); }
setInterval(() => { try { curata(); } catch (e) { console.error('[notificări familii] curățare:', e.message); } }, 24 * 3600e3).unref();

// ================================================================ evenimentele grădiniței și ale after-school-ului
const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const ziRo = (z) => { const d = new Date(`${z}T12:00:00Z`); return `${ZILE[d.getUTCDay()]}, ${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`; };
const lei = (b) => `${(Number(b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const aziRo = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());

/** Copilul de la centru, cu prenumele și felul centrului (grădiniță sau after-school). */
function copil(c) {
  const id = typeof c === 'object' ? c.id : c;
  return one('SELECT c.id, c.prenume, c.org_id, c.grupa_id, o.type AS tip FROM gr_copii c JOIN organizations o ON o.id = c.org_id WHERE c.id = ? AND c.activ = 1', Number(id));
}
const laCentru = (x) => (x.tip === 'after_school' ? 'la after-school' : 'la grădiniță');

/** 🚪 A sosit: din „sosirea” notată (cu ora) sau din prezența de azi (fără oră). O singură dată pe zi. */
function sosire(c, { zi = aziRo(), la = null } = {}) {
  const x = copil(c);
  if (!x || zi !== aziRo()) return null; // doar ziua de azi: o corectură din urmă nu sună la telefon
  return adauga(pentruCopil(x.id), 'sosire', {
    cheie: `sosire:c${x.id}:${zi}`, titlu: `🚪 ${x.prenume} a ajuns ${laCentru(x)}`, text: la ? `A sosit la ora ${la}.` : `${x.prenume} este azi ${laCentru(x)}.`, actualizeaza: !!la,
  });
}
/** 👋 A plecat: ora și cine l-a luat (doar ce s-a notat la plecare). */
function plecare(c, { zi = aziRo(), la, luat_de: luat }) {
  const x = copil(c);
  if (!x || zi !== aziRo()) return null;
  return adauga(pentruCopil(x.id), 'plecare', { cheie: `plecare:c${x.id}:${zi}`, titlu: `👋 ${x.prenume} a plecat ${x.tip === 'after_school' ? 'de la after-school' : 'de la grădiniță'}`, text: `La ora ${la}, cu ${luat}.` });
}
/** 🔐 Un cod de o zi făcut de familie: pe pagina ei și pe telefoanele familiei (mama îl face, tata îl poate trimite). */
function codZi(c, { id, nume, cod, zi = aziRo() }) {
  const x = copil(c);
  if (!x || x.tip !== 'after_school') return null;
  return adauga(pentruCopil(x.id), 'predare', { cheie: `predare:c${x.id}:${zi}:${Number(id)}`, titlu: `🔐 Cod de o zi pentru ${nume}: ${cod}`, text: `Merge doar azi. Trimiteți-i codul persoanei care vine după ${x.prenume}; la plecare, animatorul vede numele, nu codul.` });
}
const codZiSters = (copilId, id, zi = aziRo()) => retrage(`predare:c${Number(copilId)}:${zi}:${Number(id)}`);
const sosireAnulata = (copilId, zi) => retrage(`sosire:c${Number(copilId)}:${zi}`);
const plecareAnulata = (copilId, zi) => retrage(`plecare:c${Number(copilId)}:${zi}`);

/** 🌙 Raportul de seară trimis (o dată pe zi; retrimis după o schimbare: doar se actualizează). */
function raportCentru(r) {
  const x = copil(r.copil_id);
  if (!x) return null;
  const titlu = x.tip === 'after_school' ? `🌙 Ziua la after-school: ${x.prenume}` : `🌙 Ziua la grădiniță: ${x.prenume}`;
  return adauga(pentruCopil(x.id), 'raport', { cheie: `raport:c${x.id}:${r.zi}`, titlu, text: `${r.zi === aziRo() ? 'Raportul de azi' : `Raportul din ${ziRo(r.zi)}`} e gata: ce a făcut, două întrebări pentru drum și ${x.tip === 'after_school' ? '10 minute pentru acasă' : 'un joc de 5 minute pentru acasă'}.` });
}

/** 📣 Anunț nou: pentru fiecare copil activ al grupei (sau al întregului centru). */
function anuntCentru(a) {
  const copii = a.grupa_id
    ? all('SELECT id FROM gr_copii WHERE grupa_id = ? AND org_id = ? AND activ = 1', a.grupa_id, a.org_id)
    : all('SELECT id FROM gr_copii WHERE org_id = ? AND activ = 1', a.org_id);
  for (const c of copii) adauga(pentruCopil(c.id), 'anunt', { cheie: `anunt:c:${a.id}:${c.id}`, titlu: `${a.important ? '⭐' : '📣'} ${a.titlu}`, text: a.text });
  return copii.length;
}
const anuntCentruSters = (anuntId) => retrage(`anunt:c:${Number(anuntId)}:`, { prefix: true });

/** ✉️ Cererea familiei are un răspuns sau o stare nouă. */
function cerereCentru(r, { stare, stare_text: st, tip_text: tt, raspuns }) {
  const x = copil(r.copil_id);
  if (!x || stare === 'noua') return null;
  const t = x.tip === 'after_school' ? require('./gradinita').textAS : (s) => s; // la after-school: animatorul, nu educatoarea
  return adauga(pentruCopil(x.id), 'cerere', { cheie: `cerere:c:${r.id}:${stare}`, titlu: t(`✉️ ${tt}: ${String(st).toLowerCase()}`), text: raspuns || `Cererea are acum starea „${st}”.` });
}

/** 💰 Luna închisă: suma de plată a fiecărui copil. Plata primită: „✓ Am primit plata”. */
function plataLuna(orgId, luna) {
  const r = all('SELECT p.copil_id, p.de_plata FROM gr_hrana_plata p JOIN gr_copii c ON c.id = p.copil_id WHERE p.org_id = ? AND p.luna = ? AND c.activ = 1', orgId, luna);
  for (const p of r) {
    const x = copil(p.copil_id);
    if (!x) continue;
    adauga(pentruCopil(x.id), 'plata', { cheie: `plata:c${x.id}:${luna}`, titlu: `💰 De plată pentru ${numeLuna(luna)}: ${p.de_plata > 0 ? lei(p.de_plata) : '0 lei'}`, text: `${x.tip === 'after_school' ? 'After-school-ul' : 'Grădinița'} a închis luna. Pe pagină vedeți din ce se compune suma${p.de_plata > 0 ? ' și contul pentru plată' : ''}.` });
  }
  return r.length;
}
const plataLunaRedeschisa = (orgId, luna) => {
  for (const p of all('SELECT copil_id FROM gr_hrana_plata WHERE org_id = ? AND luna = ?', orgId, luna)) {
    retrage(`plata:c${p.copil_id}:${luna}`);
    retrage(`platit:c${p.copil_id}:${luna}`);
  }
};
function plataPrimita(copilId, luna, platit) {
  if (!platit) return retrage(`platit:c${Number(copilId)}:${luna}`);
  const x = copil(copilId);
  if (!x) return null;
  return adauga(pentruCopil(x.id), 'plata', { cheie: `platit:c${x.id}:${luna}`, titlu: `✓ Am primit plata pentru ${numeLuna(luna)}`, text: `${x.tip === 'after_school' ? 'After-school-ul' : 'Grădinița'} a trecut plata ca primită. Mulțumim!` });
}

// ---------------------------------------------------------------- 🚶 tura de preluare de la școli (after-school)
// Flavian, 01.01.2027: când animatorul bifează „nu era la școală”, familia primește vestea („Copilul nu a fost la școală azi”).
// Pleacă imediat (pe pagină, pe telefon și, cui primește veștile pe email, un email pe loc), o singură dată pe zi pe copil.
// Dacă animatorul anulează bifa (l-a găsit), familia care a primit vestea primește o corectură, tot o singură dată.
// O bifă pusă din nou după corectură nu mai trimite nimic: animatorul vede că familia are deja două mesaje și o sună.
const cheieTura = (id, zi) => `tura:c${Number(id)}:${zi}`;
const cheieTuraCorect = (id, zi) => `tura-corect:c${Number(id)}:${zi}`;
/** „Nu era la școală”: doar azi, doar la after-school. faraTelefon: datele demo (doar pe pagină). */
function lipsaScoala(c, { zi = aziRo(), la = null, scoala = '', faraTelefon = false } = {}) {
  const x = copil(c);
  if (!x || x.tip !== 'after_school' || zi !== aziRo()) return null;
  const o = one('SELECT name, phone FROM organizations WHERE id = ?', x.org_id) || {};
  const contact = [o.name, o.phone].filter(Boolean).join(', ');
  const cand = [la, scoala].filter(Boolean).join(', ');
  const familie = pentruCopil(x.id);
  const n = adauga(familie, 'tura', {
    cheie: cheieTura(x.id, zi), titlu: `🚶 ${x.prenume} nu a fost la școală azi`, actualizeaza: false, faraTelefon,
    text: `${x.prenume} nu a fost la școală azi, la ora preluării${cand ? ` (${cand})` : ''}. Dacă știți de ce, vă rugăm să ne spuneți${contact ? `: ${contact}` : ''}.`,
  });
  if (n?.noua && !faraTelefon) emailAcum(familie, n.id);
  return n;
}
/** Bifa „nu era la școală” anulată (sau schimbată în „✓ L-am luat”): corectura, doar dacă familia primise vestea. */
function lipsaCorectata(c, { zi = aziRo(), la = null } = {}) {
  const x = copil(c);
  if (!x || zi !== aziRo()) return null;
  const prima = one('SELECT * FROM nf_notificari WHERE cheie = ?', cheieTura(x.id, zi));
  if (!prima) return null; // familia nu a primit vestea (de exemplu a oprit aceste notificări): nu e nimic de corectat
  const familie = pentruCopil(x.id);
  const n = adauga(familie, 'tura', {
    cheie: cheieTuraCorect(x.id, zi), titlu: `✓ Am greșit: ${x.prenume} a fost la școală`, actualizeaza: false,
    text: `Mesajul de mai devreme („nu a fost la școală”) a fost o greșeală: animatorul a găsit copilul la școală${la ? ` (ora ${la})` : ''}. Ne cerem scuze pentru îngrijorare.`,
  });
  if (n?.noua && prima.pe_email) emailAcum(familie, n.id);
  return n;
}
/** Pentru ecranul animatorului: a aflat familia? pe unde (telefon, email; pagina mereu)? a primit și corectura? */
function turaStare(copilId, zi = aziRo()) {
  const n = one('SELECT pe_telefon, pe_email FROM nf_notificari WHERE cheie = ?', cheieTura(copilId, zi));
  if (!n) return { anuntata: false, oprit: oprite(pentruCopil(copilId)).has('tura') };
  return { anuntata: true, telefon: !!n.pe_telefon, email: !!n.pe_email, corectata: !!one('SELECT 1 AS x FROM nf_notificari WHERE cheie = ?', cheieTuraCorect(copilId, zi)) };
}

// ================================================================ evenimentele școlii (pagina părinților)
/** Din „anunțăFamilia” a școlii: același eveniment ajunge și pe pagina părinților (familiile fără aplicație). */
function laScoala(studentIds, { tip, cheie, title, text }) {
  if (!TIPURI[tip] || !cheie) return 0;
  let n = 0;
  for (const sid of studentIds) {
    const s = one('SELECT id FROM students WHERE id = ? AND active = 1 AND parent_token IS NOT NULL', Number(sid));
    if (!s) continue;
    if (adauga(pentruElev(s.id), tip, { cheie: `${cheie}:s${s.id}`, titlu: title, text })) n++;
  }
  return n;
}

module.exports = {
  TIPURI, PASTRARE_ZILE, MAX_PE_TELEFON_ZI, MAX_TELEFOANE, pentruCopil, pentruElev, tipuriFamilie, preferinte, salveazaPreferinte,
  adauga, retrage, lista, necitite, marcheazaCitite, pentruPagina, pushDisponibil, aboneaza, dezaboneaza, esteAbonat, telefoane, mesajTelefon, curata, linkFamilie,
  sosire, plecare, sosireAnulata, plecareAnulata, codZi, codZiSters, raportCentru, anuntCentru, anuntCentruSters, cerereCentru, plataLuna, plataLunaRedeschisa, plataPrimita, laScoala,
  lipsaScoala, lipsaCorectata, turaStare,
  ORA_REZUMAT, MODURI_EMAIL, emailStare, emailCere, emailMod, emailScoate, emailDinLink, jetonEmail, rezumatEmail, primesteEmail, emailAcum,
};

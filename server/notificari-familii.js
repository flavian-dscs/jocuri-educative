'use strict';
// 🔔 Notificările familiilor care intră fără cont, cu linkul personal al copilului:
//  - pagina părinților de la grădiniță și de la after-school (/gradinita/p/<cod>, /after-school/p/<cod>): familia „c:<id copil>”;
//  - pagina părinților de la școală (/parinte/<cod>): familia „s:<id elev>”.
// Ce intră în listă: copilul a sosit, a plecat (cu cine), raportul zilei e gata, anunț nou, răspuns la o cerere, mesaj de la
// învățător (școala), suma de plată a lunii și plata primită (grădinița și after-school-ul). Doar despre copilul familiei:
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
`);

const PASTRARE_ZILE = 90;
const MAX_LISTA = 40;
const MAX_TELEFOANE = 10; // telefoane abonate pe același link (mama, tata, bunica…)
const MAX_PE_TELEFON_ZI = 20; // peste atât, în aceeași zi, notificările rămân doar pe pagină

/** Felurile notificărilor; „unde”: centru (grădiniță, after-school) sau școală. */
const TIPURI = {
  sosire: { ic: '🚪', nume: 'A sosit', unde: ['centru'] },
  plecare: { ic: '👋', nume: 'A plecat (și cu cine)', unde: ['centru'] },
  raport: { ic: '🌙', nume: 'Raportul de seară e gata', nume_scoala: 'Raportul zilei e gata', unde: ['centru', 'scoala'] },
  anunt: { ic: '📣', nume: 'Anunț nou', unde: ['centru', 'scoala'] },
  cerere: { ic: '✉️', nume: 'Răspuns la o cerere', unde: ['centru', 'scoala'] },
  mesaj: { ic: '💬', nume: 'Mesaj de la învățător', unde: ['scoala'] },
  plata: { ic: '💰', nume: 'Suma de plată și plata primită', unde: ['centru'] },
  // 🔐 codul de o zi făcut pe pagina familiei ajunge și pe celelalte telefoane ale familiei, ca să-l trimită (doar after-school)
  predare: { ic: '🔐', nume: 'Codurile de predare de o zi', unde: ['centru'], doar: 'after_school' },
};
const ANCORE = { sosire: 'azi', plecare: 'azi', raport: 'seara', anunt: 'anunturi', cerere: 'cereri', mesaj: 'scoala', plata: 'plata', predare: 'predare' };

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
 */
function adauga(familie, tip, { cheie, titlu, text = '', ancora = null, actualizeaza = true }) {
  if (!TIPURI[tip] || !cheie || !titlu) return null;
  if (oprite(familie).has(tip)) return null;
  const vechi = one('SELECT id FROM nf_notificari WHERE cheie = ?', cheie);
  if (vechi) {
    if (actualizeaza) run('UPDATE nf_notificari SET titlu = ?, text = ?, citit_la = NULL WHERE id = ?', scurt(titlu, 160), scurt(text, 600), vechi.id);
    return { id: vechi.id, noua: false };
  }
  const id = Number(run('INSERT INTO nf_notificari (familie, tip, cheie, titlu, text, ancora) VALUES (?, ?, ?, ?, ?, ?)', familie, tip, cheie, scurt(titlu, 160), scurt(text, 600), ancora || (unde(familie) === 'scoala' ? 'scoala' : ANCORE[tip]) || null).lastInsertRowid);
  peTelefon(familie, id).catch((e) => console.error('[notificări familii]', e.message));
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
  const titlu = x.tip === 'after_school' ? `🌙 Ziua lui ${x.prenume} la after-school` : `🌙 Ziua lui ${x.prenume} la grădiniță`;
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
};

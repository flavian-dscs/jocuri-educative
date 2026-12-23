'use strict';
// Jocurile clasei (X și 0, Șotron, Vapoare…) jucate ONLINE cu un prieten, fiecare pe telefonul lui.
//  - cel care invită alege jocul; prietenul vede invitația oriunde ar fi în aplicație (ca la duelul live)
//    și are INVITATIE_SEC secunde să accepte;
//  - serverul doar transmite mutările: fiecare telefon rulează același joc, cu aceeași „sămânță” pentru
//    întrebări și zaruri, iar mutările unuia ajung la celălalt (evenimente numerotate, cerute „lung”:
//    cererea așteaptă până la ASTEAPTA_MS să apară ceva nou);
//  - cel care invită e jucătorul din stânga („left”), prietenul cel din dreapta („right”);
//  - întrebările sunt de la clasa celui mai mic dintre ei (ca la dueluri).
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

db.exec(`CREATE TABLE IF NOT EXISTS jocuri_online (
  id          INTEGER PRIMARY KEY,
  joc         TEXT NOT NULL,
  a           INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  b           INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  clasa       INTEGER NOT NULL,
  seed        INTEGER NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'invitat',
  castigator  INTEGER,
  scor_a      INTEGER, scor_b INTEGER,
  vazut_a     INTEGER, vazut_b INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  terminat_la TEXT
);
CREATE INDEX IF NOT EXISTS idx_jocuri_online_a ON jocuri_online(a, stare);
CREATE INDEX IF NOT EXISTS idx_jocuri_online_b ON jocuri_online(b, stare);
CREATE TABLE IF NOT EXISTS jocuri_online_ev (
  joc_id  INTEGER NOT NULL REFERENCES jocuri_online(id) ON DELETE CASCADE,
  n       INTEGER NOT NULL,
  cine    TEXT NOT NULL,
  date    TEXT NOT NULL,
  PRIMARY KEY (joc_id, n)
);
-- jocurile clasei jucate acasă (în orice mod): pentru părinte și pentru abțibildurile jocurilor
CREATE TABLE IF NOT EXISTS jocuri_acasa (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc         TEXT NOT NULL,
  mod         TEXT NOT NULL,
  castigat    INTEGER,
  corecte     INTEGER NOT NULL DEFAULT 0,
  total       INTEGER NOT NULL DEFAULT 0,
  at          TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_jocuri_acasa ON jocuri_acasa(student_id, at);`);

const INVITATIE_SEC = 90;
const PE_ZI = 40; // invitații trimise pe zi
const ASTEAPTA_MS = 20000; // cât ține deschisă o cerere de evenimente
const MAX_EV = 6000; // evenimente într-un joc (cu revanșe cu tot)
const MAX_OCTETI = 4000; // mărimea unui eveniment
const CONECTAT_MS = 35000; // fără nicio cerere de atâta timp: prietenul a închis jocul

// jocurile clasei care se pot juca online (restul doar singur, cu Kooli sau cu familia)
const JOCURI = () => require('./games').GAMES.filter((g) => g.acasa?.includes('online')).map((g) => g.id);
// jocurile aplicației jucate online în doi (aceeași invitație și aceleași evenimente)
const ALE_APLICATIEI = { traseu: { title: 'Cursa pe traseu', icon: '🏃' }, mina: { title: 'Mina împreună', icon: '⛏️' }, magazin: { title: 'Magazinul în doi', icon: '🏪' }, oras: { title: 'Orașul sKOOLplay împreună', icon: '🏙️' } };
const joculDin = (id) => require('./games').getGame(id) || (Object.hasOwn(ALE_APLICATIEI, String(id)) ? ALE_APLICATIEI[id] : null);

const CO = () => require('./comunitate');
const F = () => require('./familie');

// cine așteaptă evenimente noi, pe joc
const asteptatori = new Map();
function trezeste(id) {
  const l = asteptatori.get(id);
  if (!l) return;
  asteptatori.delete(id);
  for (const f of l) f();
}

function alMeu(s, id) {
  const j = one('SELECT * FROM jocuri_online WHERE id = ? AND (a = ? OR b = ?)', id, s.id, s.id);
  if (!j) throw new HttpError(404, 'Nu am găsit jocul.');
  return j;
}
const latura = (j, s) => (j.a === s.id ? 'left' : 'right');

function expira() {
  run(`UPDATE jocuri_online SET stare = 'expirat' WHERE stare = 'invitat' AND created_at < datetime('now', ?)`, `-${INVITATIE_SEC} seconds`);
  // jocurile lăsate deschise: după o oră fără nimic nou se închid
  run(`UPDATE jocuri_online SET stare = 'abandonat', terminat_la = datetime('now') WHERE stare = 'joc' AND MAX(COALESCE(vazut_a, 0), COALESCE(vazut_b, 0)) < ?`, Date.now() - 3600 * 1000);
}

const ms = (sqlTime) => Date.parse(`${String(sqlTime).replace(' ', 'T')}Z`);

function stare(s, id) {
  const j = alMeu(s, id);
  const eu = latura(j, s);
  const alt = one('SELECT * FROM students WHERE id = ?', eu === 'left' ? j.b : j.a);
  const elVazut = eu === 'left' ? j.vazut_b : j.vazut_a;
  const g = joculDin(j.joc);
  return {
    id: j.id,
    joc: j.joc,
    titlu: g?.title || j.joc,
    icon: g?.icon || '🎲',
    stare: j.stare,
    eu,
    eu_am_invitat: eu === 'left',
    cu: alt ? CO().public_(alt) : null,
    clasa: j.clasa,
    seed: j.seed,
    nume: { left: eu === 'left' ? s.first_name : alt?.first_name, right: eu === 'right' ? s.first_name : alt?.first_name },
    expira_la: j.stare === 'invitat' ? ms(j.created_at) + INVITATIE_SEC * 1000 : null,
    el_conectat: !!elVazut && Date.now() - elVazut < CONECTAT_MS,
    castigat: j.stare === 'gata' ? (j.castigator == null ? 'egal' : j.castigator === s.id) : null,
    acum: Date.now(),
  };
}

/** s îl invită pe prietenul spreId la jocul `joc`. */
function invita(s, spreId, joc) {
  if (!JOCURI().includes(joc) && !Object.hasOwn(ALE_APLICATIEI, String(joc))) throw new HttpError(400, 'Jocul ăsta nu se poate juca online.');
  const alt = one('SELECT * FROM students WHERE id = ? AND active = 1', spreId);
  if (!alt || !CO().suntPrieteni(s.id, spreId)) throw new HttpError(400, 'Poți invita doar prietenii.');
  expira();
  if (one("SELECT COUNT(*) AS n FROM jocuri_online WHERE a = ? AND created_at >= datetime('now', '-1 day')", s.id).n >= PE_ZI)
    throw new HttpError(429, 'Ajunge pentru azi! Mâine poți invita din nou.');
  // o singură invitație deschisă de la mine: cea veche se anulează
  run("UPDATE jocuri_online SET stare = 'anulat' WHERE a = ? AND stare = 'invitat'", s.id);
  const clasa = Math.min(F().gradeOf(s), F().gradeOf(alt));
  const { lastInsertRowid } = run(
    "INSERT INTO jocuri_online (joc, a, b, clasa, seed, stare, vazut_a) VALUES (?, ?, ?, ?, ?, 'invitat', ?)",
    joc, s.id, spreId, clasa, crypto.randomInt(1, 2 ** 31), Date.now(),
  );
  return stare(s, Number(lastInsertRowid));
}

function accepta(s, id) {
  expira();
  const j = alMeu(s, id);
  if (j.b !== s.id) throw new HttpError(403, 'Doar prietenul invitat poate accepta.');
  if (j.stare !== 'invitat') throw new HttpError(409, j.stare === 'expirat' ? 'Invitația a expirat.' : 'Invitația nu mai e valabilă.');
  run("UPDATE jocuri_online SET stare = 'joc', vazut_b = ? WHERE id = ? AND stare = 'invitat'", Date.now(), id);
  trezeste(id);
  return stare(s, id);
}

function refuza(s, id) {
  const j = alMeu(s, id);
  if (j.stare !== 'invitat') return { ok: true };
  run('UPDATE jocuri_online SET stare = ? WHERE id = ?', j.b === s.id ? 'refuzat' : 'anulat', id);
  trezeste(id);
  return { ok: true };
}

/** O mutare (sau orice mesaj al jocului) de la s; ajunge la celălalt telefon. */
function trimite(s, id, date) {
  const j = alMeu(s, id);
  // cel care invită poate trimite deja setările jocului (de ex. traseul ales), înainte să accepte prietenul
  const inainte = j.stare === 'invitat' && j.a === s.id;
  if (!inainte && !['joc', 'gata'].includes(j.stare)) throw new HttpError(409, 'Jocul nu mai e deschis.');
  const text = JSON.stringify(date ?? null);
  if (text.length > MAX_OCTETI) throw new HttpError(413, 'Mesaj prea mare.');
  const n = (one('SELECT MAX(n) AS n FROM jocuri_online_ev WHERE joc_id = ?', id).n || 0) + 1;
  if (n > MAX_EV) throw new HttpError(429, 'Jocul a fost prea lung.');
  run('INSERT INTO jocuri_online_ev (joc_id, n, cine, date) VALUES (?, ?, ?, ?)', id, n, latura(j, s), text);
  vazut(j, s);
  trezeste(id);
  return { n };
}

function vazut(j, s) {
  run(`UPDATE jocuri_online SET ${j.a === s.id ? 'vazut_a' : 'vazut_b'} = ? WHERE id = ?`, Date.now(), j.id);
}

const citeste = (id, dupa) => all('SELECT n, cine, date FROM jocuri_online_ev WHERE joc_id = ? AND n > ? ORDER BY n LIMIT 200', id, dupa).map((e) => ({ n: e.n, cine: e.cine, date: JSON.parse(e.date) }));

/** Evenimentele de după `dupa`; dacă nu e niciunul nou, așteaptă (cel mult ASTEAPTA_MS). */
async function evenimente(s, id, dupa, { asteapta = true, req } = {}) {
  dupa = Math.max(0, Number(dupa) || 0);
  let j = alMeu(s, id);
  vazut(j, s);
  let ev = citeste(id, dupa);
  if (!ev.length && asteapta && ['invitat', 'joc', 'gata'].includes(j.stare)) {
    await new Promise((gata) => {
      const l = asteptatori.get(id) || new Set();
      asteptatori.set(id, l);
      let t;
      const f = () => (clearTimeout(t), l.delete(f), gata());
      l.add(f);
      t = setTimeout(f, ASTEAPTA_MS);
      req?.on?.('close', f);
    });
    ev = citeste(id, dupa);
  }
  return { ev, stare: stare(s, id) };
}

/** Sfârșitul unei runde: cine a câștigat (fiecare telefon trimite ce a văzut; ultimul raport rămâne). */
function rezultat(s, id, { castigator, scor } = {}) {
  const j = alMeu(s, id);
  if (!['joc', 'gata'].includes(j.stare)) return stare(s, id);
  const c = castigator === 'left' ? j.a : castigator === 'right' ? j.b : null;
  const sc = scor && typeof scor === 'object' ? scor : {};
  run("UPDATE jocuri_online SET stare = 'gata', castigator = ?, scor_a = ?, scor_b = ?, terminat_la = datetime('now') WHERE id = ?",
    c, Math.round(Number(sc.left) || 0), Math.round(Number(sc.right) || 0), id);
  trezeste(id);
  return stare(s, id);
}

/** Revanșa: jocul rămâne deschis (aceeași cameră, runda următoare). */
function redeschide(s, id) {
  const j = alMeu(s, id);
  if (j.stare === 'gata') run("UPDATE jocuri_online SET stare = 'joc', castigator = NULL WHERE id = ?", id);
  trezeste(id);
  return stare(s, id);
}

/** Ieșirea din joc: celălalt află imediat. */
function iese(s, id) {
  const j = alMeu(s, id);
  if (['invitat'].includes(j.stare)) return refuza(s, id);
  // și după o rundă (pe ecranul cu rezultatul), ca celălalt să nu aștepte degeaba revanșa
  if (['joc', 'gata'].includes(j.stare)) run("UPDATE jocuri_online SET stare = 'abandonat', terminat_la = COALESCE(terminat_la, datetime('now')) WHERE id = ?", id);
  trezeste(id);
  return { ok: true };
}

const MODURI = ['singur', 'kooli', 'familie', 'online'];
/** O rundă dintr-un joc al clasei, terminată acasă (în orice mod). */
function rezultatAcasa(s, { joc, mod, castigat, corecte, total } = {}) {
  const g = require('./games').getGame(String(joc || ''));
  if (!g || !MODURI.includes(mod)) throw new HttpError(400, 'Joc necunoscut.');
  const zi = one("SELECT COUNT(*) AS n FROM jocuri_acasa WHERE student_id = ? AND at >= datetime('now', '-1 day')", s.id).n;
  if (zi >= 300) return { ok: true };
  const n = (v) => Math.max(0, Math.min(500, Math.round(Number(v) || 0)));
  run('INSERT INTO jocuri_acasa (student_id, joc, mod, castigat, corecte, total) VALUES (?, ?, ?, ?, ?, ?)',
    s.id, g.id, mod, castigat === true ? 1 : castigat === false ? 0 : null, n(corecte), n(total));
  F().ziActiva?.(s.id);
  return { ok: true, jucate: one('SELECT COUNT(*) AS n FROM jocuri_acasa WHERE student_id = ?', s.id).n };
}

/** Pentru orice ecran al copilului: invitațiile la jocuri online primite. */
function pentruCopil(s) {
  expira();
  const invitatii = all("SELECT * FROM jocuri_online WHERE b = ? AND stare = 'invitat' ORDER BY id DESC LIMIT 3", s.id)
    .map((j) => stare(s, j.id))
    .filter((x) => x.cu);
  return { invitatii, acum: Date.now() };
}

/** Jocuri care își trimit singure mișcările (Orașul): doar spun că telefonul e încă în joc. */
function prezent(s, id) {
  const j = alMeu(s, id);
  vazut(j, s);
  return j;
}

module.exports = { prezent, INVITATIE_SEC, MODURI, rezultatAcasa, JOCURI, invita, accepta, refuza, trimite, evenimente, rezultat, redeschide, iese, stare, pentruCopil };

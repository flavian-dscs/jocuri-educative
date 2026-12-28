'use strict';
// 🎓 Școala jocurilor lui Kooli: jocurile clasice (fără proprietar: domino, apoi moara, damele, mancala…) învățate
// de copil cu Kooli, nu cu părintele. Fiecare joc: „Cum se joacă?” (lecțiile pas cu pas, prima dată singure) →
// partide cu Kooli pe 3 niveluri → partide cu familia pe același telefon → insigna jocului (3 trepte).
//  - Ca la cărți: serverul dă la început un număr (seed) din care se amestecă piesele; la final copilul trimite doar
//    mutările lui, iar serverul rejoacă partida de la început cu aceleași reguli (public/js/domino-reguli.mjs).
//    Așa rezultatul și răspunsurile bune nu pot fi trișate.
//  - Ce se învață la domino: potrivirea numerelor (la grădiniță copilul numără bulinele capătului la fiecare piesă),
//    răbdarea (iei din grămadă, treci rândul), adunarea (la școală copilul adună punctele de la final), strategia.
//  - Bănuții: pentru victorie (după nivel) și pentru toate răspunsurile bune, doar cu Kooli, cu plafon pe zi
//    (aceleași limite ca la cărți). Partidele cu familia nu aduc bănuți.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const D = require('../public/js/domino-reguli.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS jocuri_scoala_partide (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,                   -- 'domino'
  opt        TEXT NOT NULL,                   -- JSON: nivelul, câți jucăm, cu cine ('kooli' | 'familie')
  seed       INTEGER NOT NULL,
  zi         TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  gata       INTEGER NOT NULL DEFAULT 0,
  rezultat   TEXT,                            -- 'castig' | 'pierdere' | 'egal' | 'renunt' | 'familie'
  corecte    INTEGER NOT NULL DEFAULT 0,
  intrebari  INTEGER NOT NULL DEFAULT 0,
  bani       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS jocuri_scoala_partide_copil ON jocuri_scoala_partide (student_id, zi);
CREATE TABLE IF NOT EXISTS jocuri_scoala_stare (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,
  reguli     INTEGER NOT NULL DEFAULT 0,      -- a parcurs lecțiile „Cum se joacă?”
  jucate     INTEGER NOT NULL DEFAULT 0,      -- partide terminate cu Kooli
  castigate  INTEGER NOT NULL DEFAULT 0,
  bune       INTEGER NOT NULL DEFAULT 0,      -- răspunsuri bune (bulinele numărate, punctele adunate)
  familie    INTEGER NOT NULL DEFAULT 0,      -- partide terminate cu familia
  PRIMARY KEY (student_id, joc)
)`);

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;

// jocurile școlii: deocamdată dominoul; următoarele se adaugă aici, cu regulile lor comune cu aplicația
const JOCURI = { domino: D };
const PARTIDE_PE_ZI = 60;      // partide începute pe zi (doar ca frână)
const PLATITE_PE_ZI = 6;       // partide care aduc bănuți, pe zi (ca la cărți)
const BANI_VICTORIE = { gradinita: 1, scoala: 2, istet: 3 };
const BANI_RASPUNSURI = 1;     // toate bulinele numărate bine (grădiniță) sau punctele adunate bine (școală)

const stari = (id) => new Map(all('SELECT * FROM jocuri_scoala_stare WHERE student_id = ?', id).map((r) => [r.joc, r]));
const platiteAzi = (id) => one('SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND zi = ? AND bani > 0', id, ziRo())?.n || 0;
/** La ce niveluri a câștigat copilul cu Kooli. */
const niveluriCastigate = (id, joc) => all(`SELECT DISTINCT json_extract(opt, '$.nivel') AS nivel FROM jocuri_scoala_partide
  WHERE student_id = ? AND joc = ? AND rezultat = 'castig'`, id, joc).map((r) => r.nivel);

/** Insigna jocului: 1 = Învățăcel (lecțiile + o partidă), 2 = Jucător (victorie „Ca la școală”), 3 = Maestru (victorie cu Kooli isteț). */
function insigna(x, castig) {
  if (castig.includes('istet')) return 3;
  if (castig.includes('scoala')) return 2;
  return x.reguli && x.jucate + x.familie > 0 ? 1 : 0;
}

/** Ecranul școlii: ce a jucat copilul la fiecare joc, nivelul potrivit clasei, insignele, bănuții de azi. */
function pentruCopil(s) {
  const m = stari(s.id);
  const clasa = F().gradeOf(s);
  return {
    jocuri: Object.values(JOCURI).map((R) => {
      const x = m.get(R.INFO.id) || { reguli: 0, jucate: 0, castigate: 0, bune: 0, familie: 0 };
      const castig = niveluriCastigate(s.id, R.INFO.id);
      return { id: R.INFO.id, reguli: !!x.reguli, jucate: x.jucate, castigate: x.castigate, bune: x.bune, familie: x.familie, castig, insigna: insigna(x, castig) };
    }),
    nivel: D.nivelPentru(clasa),
    clasa,
    platite_azi: platiteAzi(s.id),
    pe_zi: PLATITE_PE_ZI,
    bani_victorie: BANI_VICTORIE,
    bani_raspunsuri: BANI_RASPUNSURI,
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins || 0,
    ramas: F().ramas(s.id),
    testare: testare(),
  };
}

const jocul = (joc) => {
  if (!Object.hasOwn(JOCURI, String(joc))) throw new HttpError(400, 'Joc necunoscut.');
  return JOCURI[joc];
};

/** Copilul a parcurs lecțiile „Cum se joacă?” ale unui joc. */
function reguli(s, { joc } = {}) {
  jocul(joc);
  run(`INSERT INTO jocuri_scoala_stare (student_id, joc, reguli) VALUES (?, ?, 1)
       ON CONFLICT (student_id, joc) DO UPDATE SET reguli = 1`, s.id, joc);
  return pentruCopil(s);
}

/** O partidă nouă: serverul alege amestecul (seed-ul) și îl ține minte. */
function start(s, { joc, ...o } = {}) {
  const R = jocul(joc);
  let op;
  try {
    op = R.optiuni(o);
  } catch (e) {
    throw new HttpError(400, e.message);
  }
  const zi = ziRo();
  if ((one('SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0) >= PARTIDE_PE_ZI) {
    throw new HttpError(429, 'Ajunge pentru azi! Mâine jucăm iar. 🎓');
  }
  const seed = crypto.randomInt(1, 2 ** 31);
  const r = run('INSERT INTO jocuri_scoala_partide (student_id, joc, opt, seed, zi) VALUES (?, ?, ?, ?, ?)', s.id, joc, JSON.stringify(op), seed, zi);
  return { id: Number(r.lastInsertRowid), joc, opt: op, seed };
}

/**
 * Partida s-a terminat (sau copilul a ieșit: `renunt: true`). Rejucăm mutările de la început și socotim rezultatul,
 * răspunsurile bune și bănuții. La școală, `puncte` = câte puncte a spus copilul că primește câștigătorul.
 */
function gata(s, { id, mutari, renunt, puncte } = {}) {
  const p = one('SELECT * FROM jocuri_scoala_partide WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!p) throw new HttpError(404, 'Partida nu există.');
  if (p.gata) throw new HttpError(409, 'Partida s-a terminat deja.');
  const op = JSON.parse(p.opt);
  let st;
  try {
    st = JOCURI[p.joc].rejoaca(p.seed, op, mutari);
  } catch (e) {
    throw new HttpError(400, e.message || 'Partida nu se potrivește.');
  }
  if (!st.gata && !renunt) throw new HttpError(400, 'Partida nu s-a terminat.');
  const cuKooli = op.cu === 'kooli';
  let corecte = st.corecte || 0;
  let intrebari = st.intrebari || 0;
  // la școală: copilul adună bulinele rămase (dacă a câștigat cineva)
  if (cuKooli && st.gata && D.NIVELURI[op.nivel].aduna && st.castigator != null) {
    intrebari += 1;
    if (Number(puncte) === st.puncte) corecte += 1;
  }
  const rezultat = !st.gata ? 'renunt' : !cuKooli ? 'familie' : st.castigator === 0 ? 'castig' : st.castigator === null ? 'egal' : 'pierdere';
  let bani = 0;
  if (cuKooli && st.gata && platiteAzi(s.id) < PLATITE_PE_ZI) {
    if (rezultat === 'castig') bani += BANI_VICTORIE[op.nivel] || 0;
    if (intrebari > 0 && corecte === intrebari) bani += BANI_RASPUNSURI;
  }
  run('UPDATE jocuri_scoala_partide SET gata = 1, rezultat = ?, corecte = ?, intrebari = ?, bani = ? WHERE id = ?', rezultat, corecte, intrebari, bani, p.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  run(`INSERT INTO jocuri_scoala_stare (student_id, joc, jucate, castigate, bune, familie) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (student_id, joc) DO UPDATE SET jucate = jucate + excluded.jucate, castigate = castigate + excluded.castigate,
         bune = bune + excluded.bune, familie = familie + excluded.familie`,
  s.id, p.joc, st.gata && cuKooli ? 1 : 0, rezultat === 'castig' ? 1 : 0, corecte, st.gata && !cuKooli ? 1 : 0);
  return {
    rezultat: { rezultat, corecte, intrebari, bani, castigator: st.castigator, blocat: !!st.blocat, puncte: st.gata ? st.puncte : 0, ramase: st.maini.map(D.suma) },
    ...pentruCopil(s),
  };
}

module.exports = { pentruCopil, reguli, start, gata, PLATITE_PE_ZI, BANI_VICTORIE, BANI_RASPUNSURI };

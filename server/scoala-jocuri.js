'use strict';
// 🎓 Școala jocurilor lui Kooli: jocurile clasice (fără proprietar: domino, sudoku, apoi moara, damele, mancala…) învățate
// de copil cu Kooli, nu cu părintele. Fiecare joc: „Cum se joacă?” (lecțiile pas cu pas, prima dată singure) →
// partide cu Kooli pe 3 niveluri → partide cu familia pe același telefon → insigna jocului (3 trepte).
//  - Ca la cărți: serverul dă la început un număr (seed) din care se amestecă piesele; la final copilul trimite doar
//    mutările lui, iar serverul rejoacă partida de la început cu aceleași reguli (public/js/domino-reguli.mjs).
//    Așa rezultatul și răspunsurile bune nu pot fi trișate.
//  - 🔢 Sudoku (public/js/sudoku-reguli.mjs): din seed se face grila; copilul trimite căsuțele completate, iar serverul
//    reface grila și verifică rezolvarea. Nivelurile (4 × 4 → 6 × 6 → 9 × 9 → 9 × 9 de maestru) se deschid pe rând:
//    după ce copilul a rezolvat o dată nivelul dinainte (pe perioada testării, toate sunt deschise).
//  - 🧩 Integrame (public/js/integrame-reguli.mjs): cuvinte încrucișate din băncile de cuvinte pe clase și materii
//    (public/js/integrame/date/*.json); 50 de niveluri la fiecare clasă și materie, deschise pe rând. Nivelul e mereu
//    aceeași integramă (seed-ul se face din clasă, materie și nivel); copilul trimite literele puse, iar serverul reface
//    integrama și verifică rezolvarea. Bănuții după clasă, plus unul dacă n-a pus nicio literă greșită.
//  - 🏝️ Kooliland (public/js/kooliland/reguli.mjs): câte un Kooli pe fiecare rând, coloană și zonă, fără să se atingă.
//    Tablele sunt fișiere statice (public/js/kooliland/date/k4…k8.json, făcute de scripts/kooliland-genereaza.mjs);
//    serverul alege tabla (seed = numărul ei între tablele de aceeași mărime și greutate, întâi una nerezolvată),
//    copilul trimite mutările, iar serverul le rejoacă și verifică rezolvarea. Nivelurile: al clasei copilului și
//    cele de dinainte (ca la Cercetaș). Bănuții după mărime și greutate, plus unul dacă niciun Kooli n-a încălcat o regulă.
//  - Ce se învață la domino: potrivirea numerelor (la grădiniță copilul numără bulinele capătului la fiecare piesă),
//    răbdarea (iei din grămadă, treci rândul), adunarea (la școală copilul adună punctele de la final), strategia.
//  - Bănuții: pentru victorie (după nivel) și pentru toate răspunsurile bune, doar cu Kooli, cu plafon pe zi
//    (aceleași limite ca la cărți). Partidele cu familia nu aduc bănuți.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const D = require('../public/js/domino-reguli.mjs');
const SD = require('../public/js/sudoku-reguli.mjs');
const IR = require('../public/js/integrame-reguli.mjs');
const KR = require('../public/js/kooliland/reguli.mjs');
// jocurile de masă în doi (regulile comune în public/js/tabla-reguli.mjs): copilul e jucătorul 0, Kooli (sau cel din
// familie) jucătorul 1; Kooli e determinist, așa că serverul rejoacă partida din mutările copilului.
const MOARA = require('../public/js/moara-reguli.mjs');
const MANCALA = require('../public/js/mancala-reguli.mjs');
const PATRATELE = require('../public/js/patratele-reguli.mjs');
const DAME = require('../public/js/dame-reguli.mjs');
const CINCI = require('../public/js/cinci-reguli.mjs');
const PERECHI = require('../public/js/perechi-reguli.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS jocuri_scoala_partide (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,                   -- 'domino' | 'sudoku' | 'integrame' | 'kooliland' | 'moara' | 'mancala' | 'patratele' | 'dame' | 'cinci' | 'perechi'
  opt        TEXT NOT NULL,                   -- JSON: nivelul, câți jucăm, cu cine ('kooli' | 'familie'); la integrame și clasa, materia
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

// 🧩 Integrame: băncile de cuvinte (citite o dată) și regulile, cu aceeași formă ca celelalte jocuri.
const BANCI = new Map();
const banca = (clasa) => {
  if (!BANCI.has(clasa)) BANCI.set(clasa, JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'integrame', 'date', `${clasa}.json`), 'utf8')));
  return BANCI.get(clasa);
};
const IG = {
  INFO: IR.INFO,
  nivelPentru: (clasa, s) => IR.clasaPentru(clasa, s?.nivel === 'gradinita'),
  optiuni: (o) => IR.optiuni(o, banca(IR.optiuni(o).clasa)),
  rejoaca: (seed, op, mutari) => IR.rejoaca(banca(op.clasa), op, mutari),
  seedPentru: (op) => IR.seedNivel(op.clasa, op.materie, op.nivel),
  baniVictorie: IR.baniVictorie,
  // nivelurile rezolvate pe clasă și materie (nu o listă de niveluri, ca la celelalte jocuri)
  progres: (id) => IR.rezolvate(all("SELECT opt FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'integrame' AND rezultat = 'castig'", id).map((r) => JSON.parse(r.opt))),
  insigna: (x, rez) => IR.insigna(x, rez),
  eDeschis: (op, rez, toate) => IR.eDeschis(op, rez, toate),
};

// 🏝️ Kooliland: tablele (citite o dată) și regulile, cu aceeași formă ca integramele (progresul e lista tablelor rezolvate).
const TABLE_KL = new Map();
const tableKL = (nivel) => {
  if (!TABLE_KL.has(nivel)) TABLE_KL.set(nivel, JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'kooliland', 'date', `${nivel}.json`), 'utf8')).table);
  return TABLE_KL.get(nivel);
};
const tablaKL = (op, idx) => {
  const t = tableKL(op.nivel).filter((x) => x.g === op.greutate)[Number(idx)];
  if (!t) throw new Error('Tabla nu există.');
  return t;
};
const KL = {
  INFO: KR.INFO,
  nivelPentru: KR.nivelPentru,
  optiuni: KR.optiuni,
  rejoaca: (seed, op, mutari) => KR.rejoaca(tablaKL(op, seed), op, mutari),
  /** Tabla nouă: una pe care copilul n-a rezolvat-o încă (dacă le-a rezolvat pe toate, oricare). */
  seedCopil: (op, id) => {
    const cate = tableKL(op.nivel).filter((x) => x.g === op.greutate).length;
    const facute = new Set(all(`SELECT seed FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'kooliland' AND rezultat = 'castig'
      AND json_extract(opt, '$.nivel') = ? AND json_extract(opt, '$.greutate') = ?`, id, op.nivel, op.greutate).map((r) => r.seed));
    const libere = Array.from({ length: cate }, (_, k) => k).filter((k) => !facute.has(k));
    const din = libere.length ? libere : Array.from({ length: cate }, (_, k) => k);
    return din[crypto.randomInt(0, din.length)];
  },
  baniVictorie: KR.baniVictorie,
  progres: (id) => all("SELECT opt, seed FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'kooliland' AND rezultat = 'castig'", id)
    .map((r) => ({ nivel: JSON.parse(r.opt).nivel, greutate: JSON.parse(r.opt).greutate, tabla: r.seed })),
  insigna: (x, rez) => KR.insigna(x, rez),
  /** Insulele pe care le vede copilul: a clasei lui și cele de dinainte (decizia de la Cercetaș, 02.01.2027). */
  deschise: (s) => KR.niveluriCopil(F().gradeOf(s), s),
  eDeschis: (op, _rez, _toate, s) => KR.niveluriCopil(F().gradeOf(s), s).includes(op.nivel),
};

// jocurile școlii; următoarele se adaugă aici, cu regulile lor comune cu aplicația. Fiecare modul de reguli are
// INFO, NIVELURI, nivelPentru, optiuni, rejoaca și INSIGNA_NIVEL (nivelurile care dau 🥈 și 🥇); BANI_NIVEL,
// dacă bănuții victoriei sunt alții decât la domino; niveluriDeschise, dacă nivelurile se deschid pe rând.
// Integramele au progresul pe clasă și materie: progres(id), insigna(x, progres), eDeschis(op, progres), seedPentru(op).
const JOCURI = { domino: D, sudoku: SD, integrame: IG, kooliland: KL, moara: MOARA, mancala: MANCALA, patratele: PATRATELE, dame: DAME, cinci: CINCI, perechi: PERECHI };
const PARTIDE_PE_ZI = 60;      // partide începute pe zi (doar ca frână)
const PLATITE_PE_ZI = 6;       // partide care aduc bănuți, pe zi (ca la cărți)
const BANI_VICTORIE = { gradinita: 1, scoala: 2, istet: 3 };
const BANI_RASPUNSURI = 1;     // toate bulinele numărate bine (grădiniță) sau punctele adunate bine (școală); la sudoku: niciun număr greșit; la Kooliland: niciun Kooli pus împotriva regulilor
const baniVictorie = (R, op) => (R.baniVictorie ? R.baniVictorie(op) : (R.BANI_NIVEL || BANI_VICTORIE)[op.nivel] || 0);

const stari = (id) => new Map(all('SELECT * FROM jocuri_scoala_stare WHERE student_id = ?', id).map((r) => [r.joc, r]));
const platiteAzi = (id) => one('SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND zi = ? AND bani > 0', id, ziRo())?.n || 0;
/** La ce niveluri a câștigat copilul cu Kooli. */
const niveluriCastigate = (id, joc) => all(`SELECT DISTINCT json_extract(opt, '$.nivel') AS nivel FROM jocuri_scoala_partide
  WHERE student_id = ? AND joc = ? AND rezultat = 'castig'`, id, joc).map((r) => r.nivel);

/** Insigna jocului: 1 = Învățăcel (lecțiile + o partidă), 2 = Jucător (victorie la nivelul R.INSIGNA_NIVEL.jucator:
 *  domino „Ca la școală”, sudoku 9 × 9), 3 = Maestru (victorie la R.INSIGNA_NIVEL.maestru: Kooli isteț, sudoku de maestru). */
function insigna(R, x, castig) {
  if (castig.includes(R.INSIGNA_NIVEL.maestru)) return 3;
  if (castig.includes(R.INSIGNA_NIVEL.jucator)) return 2;
  return x.reguli && x.jucate + x.familie > 0 ? 1 : 0;
}
/** Nivelurile pe care copilul le poate juca (toate, dacă jocul nu le deschide pe rând). */
const deschise = (R, castig) => (R.niveluriDeschise ? R.niveluriDeschise(castig, testare()) : Object.keys(R.NIVELURI));

/** Ecranul școlii: ce a jucat copilul la fiecare joc, nivelul potrivit clasei, insignele, bănuții de azi. */
function pentruCopil(s) {
  const m = stari(s.id);
  const clasa = F().gradeOf(s);
  return {
    jocuri: Object.values(JOCURI).map((R) => {
      const x = m.get(R.INFO.id) || { reguli: 0, jucate: 0, castigate: 0, bune: 0, familie: 0 };
      const baza = { id: R.INFO.id, reguli: !!x.reguli, jucate: x.jucate, castigate: x.castigate, bune: x.bune, familie: x.familie };
      if (R.progres) {
        const rezolvate = R.progres(s.id);
        return { ...baza, castig: [], rezolvate, insigna: R.insigna(x, rezolvate), ...(R.deschise ? { deschise: R.deschise(s) } : {}) };
      }
      const castig = niveluriCastigate(s.id, R.INFO.id);
      return { ...baza, castig, insigna: insigna(R, x, castig), deschise: deschise(R, castig) };
    }),
    nivel: D.nivelPentru(clasa), // dominoul (ca înainte)
    niveluri: Object.fromEntries(Object.values(JOCURI).map((R) => [R.INFO.id, R.nivelPentru(clasa, s)])),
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
  const deschis = R.eDeschis ? R.eDeschis(op, R.progres(s.id), testare(), s) : deschise(R, niveluriCastigate(s.id, joc)).includes(op.nivel);
  if (!deschis) throw new HttpError(403, R === KL ? 'Insula asta e pentru clasele mai mari.' : 'Nivelul ăsta se deschide după ce rezolvi nivelul de dinainte.');
  const zi = ziRo();
  if ((one('SELECT COUNT(*) AS n FROM jocuri_scoala_partide WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0) >= PARTIDE_PE_ZI) {
    throw new HttpError(429, 'Ajunge pentru azi! Mâine jucăm iar. 🎓');
  }
  const seed = R.seedCopil ? R.seedCopil(op, s.id) : R.seedPentru ? R.seedPentru(op) : crypto.randomInt(1, 2 ** 31);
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
  if (p.joc === 'domino' && cuKooli && st.gata && D.NIVELURI[op.nivel].aduna && st.castigator != null) {
    intrebari += 1;
    if (Number(puncte) === st.puncte) corecte += 1;
  }
  const rezultat = !st.gata ? 'renunt' : !cuKooli ? 'familie' : st.castigator === 0 ? 'castig' : st.castigator === null ? 'egal' : 'pierdere';
  let bani = 0;
  if (cuKooli && st.gata && platiteAzi(s.id) < PLATITE_PE_ZI) {
    if (rezultat === 'castig') bani += baniVictorie(JOCURI[p.joc], op);
    if (intrebari > 0 && corecte === intrebari) bani += BANI_RASPUNSURI;
  }
  run('UPDATE jocuri_scoala_partide SET gata = 1, rezultat = ?, corecte = ?, intrebari = ?, bani = ? WHERE id = ?', rezultat, corecte, intrebari, bani, p.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  run(`INSERT INTO jocuri_scoala_stare (student_id, joc, jucate, castigate, bune, familie) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (student_id, joc) DO UPDATE SET jucate = jucate + excluded.jucate, castigate = castigate + excluded.castigate,
         bune = bune + excluded.bune, familie = familie + excluded.familie`,
  s.id, p.joc, st.gata && cuKooli ? 1 : 0, rezultat === 'castig' ? 1 : 0, corecte, st.gata && !cuKooli ? 1 : 0);
  return {
    rezultat: { rezultat, corecte, intrebari, bani, castigator: st.castigator, blocat: !!st.blocat, puncte: st.gata ? st.puncte || 0 : 0, ...(st.maini ? { ramase: st.maini.map(D.suma) } : {}) },
    ...pentruCopil(s),
  };
}

module.exports = { pentruCopil, reguli, start, gata, PLATITE_PE_ZI, BANI_VICTORIE, BANI_RASPUNSURI };

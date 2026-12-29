'use strict';
// 🃏 Cărțile lui Kooli: Războiul cu socoteli, Macao, Șeptică și Patru culori, jucate cu Kooli (și, la Macao și la
//    Patru culori, cu Bipo și Sclipi).
//  - Fiecare joc are regulile explicate pas cu pas în aplicație, înainte de prima partidă.
//  - Serverul dă la început un număr (seed) din care se amestecă pachetul; la final copilul trimite doar mutările
//    lui, iar serverul rejoacă partida de la început cu aceleași reguli (public/js/cartile-reguli.mjs). Așa
//    rezultatul și răspunsurile bune nu pot fi trișate.
//  - Ce se învață: la Războiul cu socoteli copilul spune la fiecare rundă cine câștigă (compară, adună sau
//    înmulțește, după clasă); la Macao spune câte cărți ia când i se dau de luat; la Șeptică numără la final
//    punctele din levatele lui; la Patru culori spune câte cărți ia, cei mici spun culoarea și numărul cărții de
//    jos, iar la final numără cărțile (cei mici) sau adună punctele (școlarii) rămase în mână. Bănuții vin din
//    răspunsurile bune și din victorii, cu plafon pe zi.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const C = require('../public/js/cartile-reguli.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS cartile_partide (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,                   -- 'razboi' | 'macao' | 'septica' | 'patru'
  opt        TEXT NOT NULL,                   -- JSON: modul, nivelul, câți jucători
  seed       INTEGER NOT NULL,
  zi         TEXT NOT NULL,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  gata       INTEGER NOT NULL DEFAULT 0,
  rezultat   TEXT,                            -- 'castig' | 'pierdere' | 'egal' | 'renunt'
  corecte    INTEGER NOT NULL DEFAULT 0,
  intrebari  INTEGER NOT NULL DEFAULT 0,
  bani       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS cartile_partide_copil ON cartile_partide (student_id, zi);
CREATE TABLE IF NOT EXISTS cartile_stare (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,
  jucate     INTEGER NOT NULL DEFAULT 0,
  castigate  INTEGER NOT NULL DEFAULT 0,
  bune       INTEGER NOT NULL DEFAULT 0,      -- răspunsuri bune (cine câștigă, câte cărți iei, câte puncte ai)
  reguli     INTEGER NOT NULL DEFAULT 0,      -- a parcurs regulile explicate
  PRIMARY KEY (student_id, joc)
)`);

const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;

const PARTIDE_PE_ZI = 60;      // partide începute pe zi (doar ca frână)
const PLATITE_PE_ZI = 6;       // partide care aduc bănuți, pe zi
// bănuți: pentru victorie (pe joc și nivel) și pentru toate răspunsurile bune
const BANI_VICTORIE = { razboi: 1, macao: { usor: 2, istet: 3 }, septica: { usor: 3, istet: 4 }, patru: { usor: 2, istet: 3 } };
const BANI_RASPUNSURI = 1;
const NIVELURI = ['usor', 'istet'];

function opt(joc, o = {}) {
  if (joc === 'razboi') {
    if (!C.MODURI_RAZBOI[o.mod]) throw new HttpError(400, 'Alege felul Războiului.');
    return { mod: o.mod };
  }
  const nivel = NIVELURI.includes(o.nivel) ? o.nivel : 'usor';
  if (joc === 'macao') {
    const jucatori = Math.floor(Number(o.jucatori));
    if (!(jucatori >= 2 && jucatori <= 4)) throw new HttpError(400, 'Macao se joacă în 2, 3 sau 4.');
    return { jucatori, nivel };
  }
  if (joc === 'septica') return { nivel, incepe: o.incepe === 1 ? 1 : 0 };
  if (joc === 'patru') {
    const jucatori = Math.floor(Number(o.jucatori));
    if (!(jucatori >= 2 && jucatori <= 4)) throw new HttpError(400, 'Patru culori se joacă în 2, 3 sau 4.');
    return { jucatori, nivel, fel: Object.hasOwn(C.PATRU_FELURI, String(o.fel)) ? o.fel : 'scoala' };
  }
  throw new HttpError(400, 'Joc necunoscut.');
}
const stari = (id) => new Map(all('SELECT * FROM cartile_stare WHERE student_id = ?', id).map((r) => [r.joc, r]));
const platiteAzi = (id) => one('SELECT COUNT(*) AS n FROM cartile_partide WHERE student_id = ? AND zi = ? AND bani > 0', id, ziRo())?.n || 0;

/** Ecranul jocului: ce a jucat copilul la fiecare joc, felul Războiului potrivit clasei lui, bănuții de azi. */
function pentruCopil(s) {
  const m = stari(s.id);
  const clasa = F().gradeOf(s);
  return {
    jocuri: Object.values(C.JOCURI).map((j) => {
      const x = m.get(j.id) || {};
      return { id: j.id, jucate: x.jucate || 0, castigate: x.castigate || 0, bune: x.bune || 0, reguli: !!x.reguli };
    }),
    mod_razboi: C.modRazboiPentru(clasa),
    fel_patru: s.varsta ? 'mici' : C.patruFelPentru(clasa),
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

/** Copilul a terminat regulile explicate ale unui joc. */
function reguli(s, { joc } = {}) {
  if (!Object.hasOwn(C.JOCURI, String(joc))) throw new HttpError(400, 'Joc necunoscut.');
  run(`INSERT INTO cartile_stare (student_id, joc, reguli) VALUES (?, ?, 1)
       ON CONFLICT (student_id, joc) DO UPDATE SET reguli = 1`, s.id, joc);
  return pentruCopil(s);
}

/** O partidă nouă: serverul alege amestecul (seed-ul) și îl ține minte. */
function start(s, { joc, ...o } = {}) {
  const op = opt(joc, o);
  const zi = ziRo();
  if ((one('SELECT COUNT(*) AS n FROM cartile_partide WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0) >= PARTIDE_PE_ZI) {
    throw new HttpError(429, 'Ajunge cu cărțile pentru azi! Mâine jucăm iar. 🃏');
  }
  const seed = crypto.randomInt(1, 2 ** 31);
  const r = run('INSERT INTO cartile_partide (student_id, joc, opt, seed, zi) VALUES (?, ?, ?, ?, ?)', s.id, joc, JSON.stringify(op), seed, zi);
  return { id: Number(r.lastInsertRowid), joc, opt: op, seed };
}

/**
 * Partida s-a terminat (sau copilul a ieșit: `renunt: true`). Rejucăm mutările copilului de la început și
 * socotim rezultatul, răspunsurile bune și bănuții. La Șeptică, `puncte` = câte puncte a spus copilul că are; la
 * Patru culori, câte cărți / puncte a numărat la final.
 */
function gata(s, { id, mutari, renunt, puncte } = {}) {
  const p = one('SELECT * FROM cartile_partide WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!p) throw new HttpError(404, 'Partida nu există.');
  if (p.gata) throw new HttpError(409, 'Partida s-a terminat deja.');
  const op = JSON.parse(p.opt);
  let st;
  try {
    st = C.rejoaca(p.joc, p.seed, op, mutari);
  } catch (e) {
    throw new HttpError(400, e.message || 'Partida nu se potrivește.');
  }
  if (!st.gata && !renunt) throw new HttpError(400, 'Partida nu s-a terminat.');
  let corecte = st.corecte || 0;
  let intrebari = st.intrebari || 0;
  if (p.joc === 'septica' && st.gata) {
    intrebari = 1;
    corecte = Number(puncte) === st.puncte[0] ? 1 : 0;
  }
  const numarare = p.joc === 'patru' && st.gata ? C.patruNumarare(st) : null;
  if (numarare) {
    intrebari += 1;
    corecte += Number(puncte) === numarare.valoare ? 1 : 0;
  }
  const rezultat = !st.gata ? 'renunt' : st.castigator === 0 ? 'castig' : st.castigator === null ? 'egal' : 'pierdere';
  let bani = 0;
  if (st.gata && platiteAzi(s.id) < PLATITE_PE_ZI) {
    const v = BANI_VICTORIE[p.joc];
    if (rezultat === 'castig') bani += typeof v === 'number' ? v : v[op.nivel] || 0;
    // la Războiul cu socoteli contează socotelile, nu norocul: cel puțin 80% răspunsuri bune
    const toateBune = p.joc === 'razboi' ? intrebari > 0 && corecte / intrebari >= 0.8 : intrebari > 0 && corecte === intrebari;
    if (toateBune) bani += p.joc === 'razboi' ? 2 : BANI_RASPUNSURI;
  }
  run('UPDATE cartile_partide SET gata = 1, rezultat = ?, corecte = ?, intrebari = ?, bani = ? WHERE id = ?', rezultat, corecte, intrebari, bani, p.id);
  if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  run(`INSERT INTO cartile_stare (student_id, joc, jucate, castigate, bune) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (student_id, joc) DO UPDATE SET jucate = jucate + excluded.jucate, castigate = castigate + excluded.castigate, bune = bune + excluded.bune`,
  s.id, p.joc, st.gata ? 1 : 0, rezultat === 'castig' ? 1 : 0, corecte);
  const extra = p.joc === 'septica' ? { puncte: st.puncte } : p.joc === 'razboi' ? { carti: st.gramezi.map((g) => g.length) }
    : numarare ? { numarare: { cui: numarare.cui, fel: numarare.fel, valoare: numarare.valoare } } : {};
  return { rezultat: { rezultat, castigator: st.gata ? st.castigator : null, corecte, intrebari, bani, ...extra }, ...pentruCopil(s) };
}

module.exports = { pentruCopil, reguli, start, gata, PLATITE_PE_ZI, BANI_VICTORIE, BANI_RASPUNSURI };

'use strict';
// 🤔 Ghicitori acasă (6–10 ani): progresul pe niveluri, încercările și bănuții. Ghicitorile și potrivirea răspunsului
// sunt aceleași ca în aplicație (public/js/ghicitori/reguli.mjs + date/<nivel>.mjs): copilul trimite ce a scris sau ce a
// ales, iar serverul verifică el răspunsul, așa că bănuții nu se pot trișa.
// Reguli: a doua încercare greșită arată răspunsul (ghicitoarea rămâne de dezlegat altă dată, dar fără bănuț);
// un bănuț pentru fiecare ghicitoare dezlegată prima dată, fără să-i fi văzut răspunsul, cel mult PLAFON pe zi.
// Indiciul nu scade nimic. Fără ceas, fără clasamente, fără zile la rând.
const path = require('node:path');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const R = require('../public/js/ghicitori/reguli.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS ghicitori_stare (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  ghicitoare TEXT NOT NULL,                  -- id-ul din reguli.mjs, ex. 'c2-umbra'
  nivel      TEXT NOT NULL,
  incercari  INTEGER NOT NULL DEFAULT 0,     -- răspunsuri greșite până acum
  aratat     INTEGER NOT NULL DEFAULT 0,     -- 1: i s-a arătat răspunsul (după 2 încercări sau la cerere)
  indiciu    INTEGER NOT NULL DEFAULT 0,     -- 1: a cerut indiciul
  rezolvat   INTEGER NOT NULL DEFAULT 0,     -- 1: a dezlegat-o (scris sau ales răspunsul bun)
  bani       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT NOT NULL,                  -- ziua dezlegării (sau a primei încercări)
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, ghicitoare)
);
CREATE INDEX IF NOT EXISTS ghicitori_stare_zi ON ghicitori_stare (student_id, zi);
`);

const PLAFON = 10; // bănuți pe zi din ghicitori
const INCERCARI = 2; // după a doua încercare greșită, răspunsul se arată
const F = () => require('./familie');
const ziRo = () => F().ziRo();

// ghicitorile, citite o dată (aceleași fișiere ca în aplicație)
const toate = new Map();
function nivel(n) {
  if (!R.NIVELURI[n]) return null;
  return R.dejaIncarcat(n) || R.pune(n, require(path.join(__dirname, '..', 'public', 'js', 'ghicitori', 'date', `${n}.mjs`)).default);
}
function ghicitoare(id) {
  if (!toate.size) for (const n of R.ORDINE) for (const g of nivel(n)) toate.set(g.id, g);
  return toate.get(String(id || '')) || null;
}

const baniAzi = (s) => one('SELECT COALESCE(SUM(bani), 0) AS n FROM ghicitori_stare WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0;

/** Starea copilului: nivelul clasei lui, ce a dezlegat pe fiecare nivel, bănuții de azi. */
function stare(s) {
  const r = all('SELECT ghicitoare, nivel, rezolvat, aratat FROM ghicitori_stare WHERE student_id = ?', s.id);
  let clasa = 1;
  try {
    clasa = F().gradeOf(s);
  } catch { /* fără clasă: clasa I */ }
  const niveluri = {};
  for (const n of R.ORDINE) niveluri[n] = { total: nivel(n).length, rezolvate: 0 };
  for (const x of r) if (x.rezolvat && niveluri[x.nivel]) niveluri[x.nivel].rezolvate++;
  let ramas = null;
  try {
    ramas = F().ramas(s.id);
  } catch { /* fără limită */ }
  return {
    nivel: R.nivelDupaClasa(clasa),
    clasa,
    niveluri,
    rezolvate: r.filter((x) => x.rezolvat).map((x) => x.ghicitoare),
    aratate: r.filter((x) => x.aratat && !x.rezolvat).map((x) => x.ghicitoare),
    bani_azi: baniAzi(s),
    plafon: PLAFON,
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0,
    ramas,
  };
}

const randul = (s, g) => one('SELECT * FROM ghicitori_stare WHERE student_id = ? AND ghicitoare = ?', s.id, g.id);
function asigura(s, g) {
  run('INSERT OR IGNORE INTO ghicitori_stare (student_id, ghicitoare, nivel, zi) VALUES (?, ?, ?, ?)', s.id, g.id, g.nivel, ziRo());
  return randul(s, g);
}
const verificata = (id) => {
  const g = ghicitoare(id);
  if (!g) throw new HttpError(400, 'Ghicitoare necunoscută.');
  return g;
};
const dezvaluie = (g) => ({ raspuns: g.raspuns, desen: g.desen });

/** Copilul răspunde (a scris sau a ales un cuvânt). Serverul verifică; după 2 greșeli arată răspunsul. */
function raspunde(s, { id, raspuns } = {}) {
  const g = verificata(id);
  if (typeof raspuns !== 'string' || !raspuns.trim() || raspuns.length > 80) throw new HttpError(400, 'Scrie un răspuns.');
  const x = asigura(s, g);
  if (x.rezolvat) return { corect: R.potriveste(g, raspuns), deja: true, bani: 0, ...dezvaluie(g), stare: stare(s) };
  if (R.potriveste(g, raspuns)) {
    const zi = ziRo();
    const bani = !x.aratat && baniAzi(s) < PLAFON ? 1 : 0;
    run("UPDATE ghicitori_stare SET rezolvat = 1, bani = ?, zi = ?, la = datetime('now') WHERE student_id = ? AND ghicitoare = ?", bani, zi, s.id, g.id);
    if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    return { corect: true, bani, plafon: !x.aratat && !bani, ...dezvaluie(g), stare: stare(s) };
  }
  const incercari = x.incercari + 1;
  const arata = incercari >= INCERCARI;
  run('UPDATE ghicitori_stare SET incercari = ?, aratat = MAX(aratat, ?) WHERE student_id = ? AND ghicitoare = ?', incercari, arata ? 1 : 0, s.id, g.id);
  return { corect: false, incercari, ...(arata ? dezvaluie(g) : {}), arata, stare: stare(s) };
}

/** 💡 Indiciul (nu scade nimic, doar se notează). */
function indiciu(s, { id } = {}) {
  const g = verificata(id);
  asigura(s, g);
  run('UPDATE ghicitori_stare SET indiciu = 1 WHERE student_id = ? AND ghicitoare = ?', s.id, g.id);
  return { indiciu: g.indiciu, primaLitera: R.primaLitera(g) };
}

/** 👀 „Arată răspunsul” cerut de copil (fără bănuț pentru ghicitoarea aceasta). */
function arata(s, { id } = {}) {
  const g = verificata(id);
  asigura(s, g);
  run('UPDATE ghicitori_stare SET aratat = 1 WHERE student_id = ? AND ghicitoare = ? AND rezolvat = 0', s.id, g.id);
  return { ...dezvaluie(g), stare: stare(s) };
}

/** Pentru abțibilduri (album-copil.js): câte ghicitori, câte fără indiciu, câte niveluri începute / terminate. */
function numara(studentId, fel) {
  if (fel === 'rezolvate') return one('SELECT COUNT(*) AS n FROM ghicitori_stare WHERE student_id = ? AND rezolvat = 1', studentId)?.n || 0;
  if (fel === 'fara-indiciu') return one('SELECT COUNT(*) AS n FROM ghicitori_stare WHERE student_id = ? AND rezolvat = 1 AND indiciu = 0 AND incercari = 0 AND aratat = 0', studentId)?.n || 0;
  if (fel === 'niveluri') return one('SELECT COUNT(DISTINCT nivel) AS n FROM ghicitori_stare WHERE student_id = ? AND rezolvat = 1', studentId)?.n || 0;
  if (fel === 'nivel-intreg') {
    const r = all('SELECT nivel, COUNT(*) AS n FROM ghicitori_stare WHERE student_id = ? AND rezolvat = 1 GROUP BY nivel', studentId);
    return r.some((x) => R.NIVELURI[x.nivel] && x.n >= nivel(x.nivel).length) ? 1 : 0;
  }
  return 0;
}

module.exports = { stare, raspunde, indiciu, arata, numara, ghicitoare, nivel, PLAFON, INCERCARI };

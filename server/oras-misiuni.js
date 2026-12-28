'use strict';
// 📋 Misiunile de pe Drumul mare al Orașului sKOOLplay și 🧩 piesele de puzzle (cerute după ce un copil de clasa I
// s-a plictisit că harta e prea mică). Drumul (inelul, tunelul, rampele, trenul) e desenat pe telefon (oras-lume.js);
// aici stau doar progresul și răsplata, ca să nu poată fi umflate din telefon:
//  - o misiune (📦 coletul, 🙋 pasagerul, 🏁 cursa, 🤸 săriturile, 🅿️ parcarea, 🧩 piesele, 🚂 trenul) începe pe server
//    (start) și se termină cu o întrebare pe măsura clasei, din meseria potrivită misiunii (de exemplu coletul: poștașul);
//    răspunsul corect rămâne pe server; o misiune nu se poate termina mai repede de câteva secunde;
//  - un răspuns bun: 💰 2 bănuți, cel mult 5 misiuni pe zi (plafon separat de ture și de case, ca jocul să nu aducă
//    mai mult decât lecțiile); după 10 misiuni: insigna „🗺️ Explorator al orașului”;
//  - piesele de puzzle (20 în fiecare cartier) rămân strânse; puzzle-ul complet al unui cartier: 💰 5 bănuți, o singură
//    dată, și insigna lui.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

db.exec(`
CREATE TABLE IF NOT EXISTS oras_misiuni (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  tip        TEXT NOT NULL,
  n          INTEGER NOT NULL DEFAULT 0,          -- misiuni terminate (cu întrebarea la final)
  PRIMARY KEY (student_id, tip)
);
CREATE TABLE IF NOT EXISTS oras_misiuni_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  n          INTEGER NOT NULL DEFAULT 0,          -- misiuni răsplătite azi
  PRIMARY KEY (student_id, zi)
);
CREATE TABLE IF NOT EXISTS oras_piese (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  cartier    TEXT NOT NULL,
  piese      TEXT NOT NULL DEFAULT '[]',          -- numerele pieselor găsite (0–19)
  gata       INTEGER NOT NULL DEFAULT 0,          -- puzzle-ul complet a fost răsplătit
  PRIMARY KEY (student_id, cartier)
);
`);

const TIPURI = { livrare: 'postas', pasager: 'sofer', cursa: 'pompier', saritura: 'constructor', parcare: 'mecanic', puzzle: 'ghid', tren: 'politist' };
const BANUTI = { pe_misiune: 2, misiuni_pe_zi: 5, puzzle: 5 };
const PIESE = 20;
const MIN_MS = 5000; // o misiune durează cel puțin atât (drumul până acolo)
const EXPLORATOR = 10;
const INSIGNA = '🗺️ Explorator al orașului';

const O = () => require('./oras');
const F = () => require('./familie');
const ziRo = () => F().ziRo();
const cartier = (id) => {
  const k = O().CARTIERE.find((x) => x.id === String(id || 'centru'));
  if (!k) throw new HttpError(404, 'Cartierul nu există.');
  return k;
};

function banuti(studentId) {
  const azi = one('SELECT n FROM oras_misiuni_zi WHERE student_id = ? AND zi = ?', studentId, ziRo())?.n || 0;
  return { pe_misiune: BANUTI.pe_misiune, misiuni_pe_zi: BANUTI.misiuni_pe_zi, ramase_azi: Math.max(0, BANUTI.misiuni_pe_zi - azi), puzzle: BANUTI.puzzle };
}
function piese(studentId, k) {
  const r = one('SELECT piese, gata FROM oras_piese WHERE student_id = ? AND cartier = ?', studentId, k);
  let l = [];
  try {
    l = JSON.parse(r?.piese || '[]').filter((i) => Number.isInteger(i) && i >= 0 && i < PIESE);
  } catch {
    l = [];
  }
  return { lista: [...new Set(l)].sort((a, b) => a - b), gata: !!r?.gata };
}
const facute = (studentId) => Object.fromEntries(all('SELECT tip, n FROM oras_misiuni WHERE student_id = ?', studentId).map((x) => [x.tip, x.n]));

/** Ce vede copilul în 📋 Ce am de făcut: piesele din cartier, misiunile făcute, bănuții de azi. */
function stare(s, cartierId) {
  const k = cartier(cartierId);
  const p = piese(s.id, k.id);
  const f = facute(s.id);
  const puzzle = Object.fromEntries(O().CARTIERE.map((x) => [x.id, piese(s.id, x.id).lista.length]));
  return { cartier: k.id, piese: p.lista, piese_total: PIESE, puzzle_gata: p.gata, puzzle, facute: f, total: Object.values(f).reduce((n, x) => n + x, 0), banuti: banuti(s.id) };
}

const misiuni = new Map(); // id → { student, tip, creat, corect }
const VIATA = 60 * 60 * 1000;

function start(s, { tip, cartier: c } = {}) {
  if (!TIPURI[tip]) throw new HttpError(404, 'Misiunea nu există.');
  cartier(c);
  const acum = Date.now();
  for (const [k, m] of misiuni) if (acum - m.creat > VIATA) misiuni.delete(k);
  for (const [k, m] of misiuni) if (m.student === s.id) misiuni.delete(k); // o singură misiune o dată
  const id = crypto.randomBytes(9).toString('base64url');
  misiuni.set(id, { student: s.id, tip, creat: acum, corect: null });
  return { misiune: id, banuti: banuti(s.id) };
}

/** Drumul misiunii e gata: întrebarea de la final (din meseria potrivită misiunii, pe clasa copilului). */
function gata(s, id) {
  const m = misiuni.get(String(id || ''));
  if (!m || m.student !== s.id) throw new HttpError(404, 'Misiunea s-a terminat. Alege una nouă din 📋!');
  if (Date.now() - m.creat < MIN_MS) throw new HttpError(409, 'Încă puțin: misiunea abia a început!');
  const q = O().intrebareMeserie(s, TIPURI[m.tip]);
  m.corect = q.corect;
  m.choices = q.choices.length;
  return { intrebare: { scena: q.scena || null, text: q.text, choices: q.choices }, banuti: banuti(s.id) };
}

const insigna = (studentId, cod, text) => {
  if (one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', studentId, cod)) return null;
  run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', studentId, cod, text);
  return text;
};

function raspunde(s, id, ales) {
  const m = misiuni.get(String(id || ''));
  if (!m || m.student !== s.id || m.corect === null) throw new HttpError(404, 'Misiunea s-a terminat. Alege una nouă din 📋!');
  misiuni.delete(String(id));
  const corect = ales === m.corect;
  run('INSERT INTO oras_misiuni (student_id, tip, n) VALUES (?, ?, 1) ON CONFLICT (student_id, tip) DO UPDATE SET n = n + 1', s.id, m.tip);
  let bani = 0;
  if (corect && banuti(s.id).ramase_azi > 0) {
    bani = BANUTI.pe_misiune;
    run('INSERT INTO oras_misiuni_zi (student_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET n = n + 1', s.id, ziRo());
    run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  }
  const total = Object.values(facute(s.id)).reduce((n, x) => n + x, 0);
  const ins = total >= EXPLORATOR ? insigna(s.id, 'oras-explorator', INSIGNA) : null;
  return { corect, raspuns: m.corect, bani, insigna: ins, facute: facute(s.id), total, banuti: banuti(s.id), coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

/** O piesă de puzzle găsită. Cu toate cele 20 dintr-un cartier: puzzle-ul e gata (bănuți și insignă, o singură dată). */
function piesa(s, { cartier: c, i } = {}) {
  const k = cartier(c);
  const kk = O().CARTIERE.find((x) => x.id === k.id);
  if (kk && !O().deschisPentru(s.id, kk)) throw new HttpError(403, `${kk.icon} ${kk.nume} nu e încă deschis.`);
  const n = Number(i);
  if (!Number.isInteger(n) || n < 0 || n >= PIESE) throw new HttpError(400, 'Piesa nu există.');
  const p = piese(s.id, k.id);
  const lista = [...new Set([...p.lista, n])].sort((a, b) => a - b);
  run('INSERT INTO oras_piese (student_id, cartier, piese) VALUES (?, ?, ?) ON CONFLICT (student_id, cartier) DO UPDATE SET piese = excluded.piese', s.id, k.id, JSON.stringify(lista));
  let bani = 0;
  let ins = null;
  if (lista.length >= PIESE && !p.gata) {
    run('UPDATE oras_piese SET gata = 1 WHERE student_id = ? AND cartier = ?', s.id, k.id);
    bani = BANUTI.puzzle;
    run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    ins = insigna(s.id, `oras-puzzle-${k.id}`, `🧩 Puzzle-ul: ${k.nume}`);
  }
  return { piese: lista, piese_total: PIESE, gata: lista.length >= PIESE, nou: !p.lista.includes(n), bani, insigna: ins, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

module.exports = { TIPURI, BANUTI, PIESE, MIN_MS, INSIGNA, stare, start, gata, raspunde, piesa, __corect: (id) => misiuni.get(id)?.corect, __vechi: (id) => { const m = misiuni.get(id); if (m) m.creat -= MIN_MS; } };

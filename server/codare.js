'use strict';
// 🧩 Codez cu Kooli (codare prin blocuri, grădiniță → clasa a IV-a): progresul copilului și bănuții.
// Exercițiile și verificarea sunt aceleași ca în aplicație (public/js/codare/niveluri.mjs și motor.mjs): copilul trimite
// programul (scris scurt, ex. „3{F}R”), iar serverul îl rulează din nou pe harta exercițiului. Așa stelele și bănuții
// nu se pot trișa. Bănuți: unul pentru fiecare exercițiu rezolvat prima dată, cel mult PLAFON pe zi (acasă).
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const M = require('../public/js/codare/motor.mjs');
const N = require('../public/js/codare/niveluri.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS codare_rezolvate (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  exercitiu  TEXT NOT NULL,                    -- id-ul din niveluri.mjs, ex. 'cp3-4'
  stele      INTEGER NOT NULL,                 -- cele mai multe stele obținute (1–3)
  blocuri    INTEGER NOT NULL,                 -- cel mai scurt program
  program    TEXT NOT NULL,                    -- programul cel mai scurt, scris scurt
  bani       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT NOT NULL,                    -- ziua primei rezolvări
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, exercitiu)
);
CREATE INDEX IF NOT EXISTS codare_rezolvate_zi ON codare_rezolvate (student_id, zi);
`);

const PLAFON = 10; // bănuți pe zi din codare
const F = () => require('./familie');
const ziRo = () => F().ziRo();
const testare = () => require('./cufar').PENTRU_TESTARE;

function stare(s) {
  const rez = all('SELECT exercitiu, stele FROM codare_rezolvate WHERE student_id = ?', s.id);
  let clasa = null;
  try {
    clasa = F().gradeOf(s);
  } catch { /* copil fără clasă (3–6 ani) */ }
  return {
    rezolvate: Object.fromEntries(rez.map((r) => [r.exercitiu, r.stele])),
    clasa,
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins || 0,
    bani_azi: one('SELECT COALESCE(SUM(bani), 0) AS n FROM codare_rezolvate WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0,
    plafon: PLAFON,
    total: Object.keys(N.EXERCITII).length,
    testare: testare(),
  };
}

/** Copilul a rezolvat un exercițiu: îl verificăm din nou, păstrăm cel mai bun rezultat, dăm bănuțul (prima dată). */
function rezolvat(s, { id, program } = {}) {
  const ex = N.EXERCITII[String(id)];
  if (!ex) throw new HttpError(400, 'Exercițiu necunoscut.');
  if (typeof program !== 'string' || program.length > 400) throw new HttpError(400, 'Programul lipsește.');
  let p;
  try {
    p = M.citeste(program);
  } catch {
    throw new HttpError(400, 'Programul nu se poate citi.');
  }
  const v = M.verifica(ex, p);
  if (!v.ok) throw new HttpError(400, 'Programul nu rezolvă exercițiul.');
  const vechi = one('SELECT * FROM codare_rezolvate WHERE student_id = ? AND exercitiu = ?', s.id, ex.id);
  const zi = ziRo();
  let bani = 0;
  if (!vechi) {
    const azi = one('SELECT COALESCE(SUM(bani), 0) AS n FROM codare_rezolvate WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0;
    if (azi < PLAFON) bani = 1;
    run('INSERT INTO codare_rezolvate (student_id, exercitiu, stele, blocuri, program, bani, zi) VALUES (?, ?, ?, ?, ?, ?, ?)',
      s.id, ex.id, v.stele, v.blocuri, M.scrie(p), bani, zi);
    if (bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  } else if (v.stele > vechi.stele || v.blocuri < vechi.blocuri) {
    run(`UPDATE codare_rezolvate SET stele = MAX(stele, ?), blocuri = MIN(blocuri, ?), program = CASE WHEN ? < blocuri THEN ? ELSE program END,
         la = datetime('now') WHERE student_id = ? AND exercitiu = ?`, v.stele, v.blocuri, v.blocuri, M.scrie(p), s.id, ex.id);
  }
  return { ok: true, stele: v.stele, bani, nou: !vechi, stare: stare(s) };
}

/** Pentru părinte (Harta mea / rapoarte): câte exerciții pe clasă și ultimul capitol lucrat. */
function rezumat(s) {
  const rez = all('SELECT exercitiu, stele FROM codare_rezolvate WHERE student_id = ? ORDER BY la DESC', s.id);
  const peClasa = {};
  for (const r of rez) {
    const ex = N.EXERCITII[r.exercitiu];
    if (ex) peClasa[ex.clasa] = (peClasa[ex.clasa] || 0) + 1;
  }
  return { rezolvate: rez.length, stele: rez.reduce((a, r) => a + r.stele, 0), peClasa, ultimul: rez[0]?.exercitiu || null };
}

module.exports = { stare, rezolvat, rezumat, PLAFON };

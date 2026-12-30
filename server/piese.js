'use strict';
// 🔧 Piese de construit, acasă (6–10 ani): ce fișe a construit copilul în atelierul 3D, bănuții (o singură dată pe fișă,
// cel mult FISE_PLATITE pe zi, doar cu răspunsul bun la întrebarea de la final, verificat aici) și construcția lui liberă.
// Fișele sunt aceleași ca în browser (public/js/piese/fise/<nivel>.mjs). Fără clasament: nimeni nu vede ce a construit altul.
const { db, one, all, run } = require('./db');
const { HttpError } = require('./auth');
const P = require('../public/js/piese/piese.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS piese_gata (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  fisa       TEXT NOT NULL,
  zi         TEXT NOT NULL,
  bani       INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, fisa)
);
CREATE TABLE IF NOT EXISTS piese_liber (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  nivel      TEXT NOT NULL,
  piese      TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

const BANI_FISA = 3;
const FISE_PLATITE = 4; // pe zi
const MAX_LIBER = 500; // piese într-o construcție liberă
const F = () => require('./familie');

const fise = {};
function fiseNivel(nivel) {
  if (!P.NIVELURI[nivel]) return [];
  if (!fise[nivel]) {
    try {
      fise[nivel] = require(`../public/js/piese/fise/${nivel}.mjs`).FISE || [];
    } catch {
      fise[nivel] = [];
    }
  }
  return fise[nivel];
}
const fisa = (id) => fiseNivel(String(id || '').split('-')[0]).find((f) => f.id === id) || null;
/** Nivelurile pe care le poate construi un școlar: al clasei lui și cele de dinainte (de la 5–6 ani). */
function niveluriCopil(s) {
  const al = P.nivelDupaClasa(s.grade ?? 2);
  const i = P.ORDINE_NIVELURI.indexOf(al);
  return P.ORDINE_NIVELURI.slice(Math.max(2, i - 2), i + 1);
}

function pentruCopil(s) {
  const liber = one('SELECT nivel, piese FROM piese_liber WHERE student_id = ?', s.id);
  let piese = [];
  try {
    piese = liber ? JSON.parse(liber.piese) : [];
  } catch {}
  const zi = F().ziRo();
  return {
    nivel: P.nivelDupaClasa(s.grade ?? 2),
    niveluri: niveluriCopil(s),
    gata: all('SELECT fisa FROM piese_gata WHERE student_id = ?', s.id).map((r) => r.fisa),
    platite_azi: one('SELECT COUNT(*) n FROM piese_gata WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n,
    fise_platite: FISE_PLATITE,
    bani_fisa: BANI_FISA,
    liber: piese,
    ramas: F().ramas(s.id),
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0,
  };
}

/** Copilul a terminat o fișă în atelier și a răspuns la întrebare. Bănuții: prima dată, cu răspunsul bun, în limita pe zi. */
function gata(s, body = {}) {
  const f = fisa(body.fisa);
  if (!f) throw new HttpError(404, 'Fișa nu există.');
  if (!niveluriCopil(s).includes(f.nivel)) throw new HttpError(400, 'Fișa nu e pentru clasa ta.');
  const q = f.intrebare;
  const corect = Number.isInteger(body.raspuns) && body.raspuns === q.corect;
  if (!corect) throw new HttpError(400, 'Răspunsul nu e cel bun. Mai numără o dată!');
  const zi = F().ziRo();
  const azi = one('SELECT COUNT(*) n FROM piese_gata WHERE student_id = ? AND zi = ? AND bani > 0', s.id, zi).n;
  const bani = azi < FISE_PLATITE ? BANI_FISA : 0;
  const nou = run('INSERT OR IGNORE INTO piese_gata (student_id, fisa, zi, bani) VALUES (?, ?, ?, ?)', s.id, f.id, zi, bani).changes > 0;
  if (nou && bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return { gata: true, nou, bani: nou ? bani : 0, coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0 };
}

/** Construcția liberă (una pe copil): verificată piesă cu piesă, ca să nu se salveze orice. */
function liber(s, body = {}) {
  const nivel = niveluriCopil(s).includes(body.nivel) ? body.nivel : P.nivelDupaClasa(s.grade ?? 2);
  const placa = P.NIVELURI[nivel].placa;
  const lista = Array.isArray(body.piese) ? body.piese : null;
  if (!lista) throw new HttpError(400, 'Lipsesc piesele.');
  if (lista.length > MAX_LIBER) throw new HttpError(400, `Cel mult ${MAX_LIBER} de piese.`);
  const piese = lista.map((p) => ({ x: p?.x, y: p?.y, z: p?.z, l: p?.l, w: p?.w, c: p?.c }));
  const erori = P.verificaPlan({ pasi: piese.length ? [{ piese }] : [] }, placa);
  if (erori.length) throw new HttpError(400, 'Construcția nu se poate salva (o piesă stă în aer sau iese de pe placă).');
  run(`INSERT INTO piese_liber (student_id, nivel, piese, updated_at) VALUES (?, ?, ?, datetime('now'))
       ON CONFLICT(student_id) DO UPDATE SET nivel = excluded.nivel, piese = excluded.piese, updated_at = excluded.updated_at`, s.id, nivel, JSON.stringify(piese));
  return { salvat: true, piese: piese.length };
}

module.exports = { pentruCopil, gata, liber, fiseNivel, fisa, niveluriCopil, BANI_FISA, FISE_PLATITE, MAX_LIBER };

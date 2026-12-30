'use strict';
// 🧪 Experimentele lui Labo, acasă (6–10 ani): ce experimente a terminat copilul pe ecran (bănuți: o singură dată pe
// experiment, cel mult EXP_PLATITE pe zi; prezicerea poate fi și greșită: și cercetătorii se înșală, nu pedepsim) și ce a
// făcut cu familia acasă („✓ Am făcut experimentul”, fără bănuți și fără poze: nu se încarcă nimic).
// Fără clasament și fără zile la rând. Experimentele sunt aceleași ca în browser (public/js/experimente/date/<nivel>.mjs).
const { db, one, all, run } = require('./db');
const { HttpError } = require('./auth');
const X = require('../public/js/experimente/experimente.mjs');

db.exec(`
CREATE TABLE IF NOT EXISTS experimente_gata (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  exp        TEXT NOT NULL,
  fel        TEXT NOT NULL DEFAULT 'ecran', -- 'ecran' (laboratorul digital) sau 'acasa' (făcut cu familia)
  zi         TEXT NOT NULL,
  bani       INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, exp, fel)
);
`);

const BANI_EXP = 3;
const EXP_PLATITE = 4; // pe zi
const F = () => require('./familie');

const date = {};
function experimenteNivel(nivel) {
  if (!X.NIVELURI[nivel]) return [];
  if (!date[nivel]) {
    try {
      date[nivel] = require(`../public/js/experimente/date/${nivel}.mjs`).EXPERIMENTE || [];
    } catch {
      date[nivel] = [];
    }
  }
  return date[nivel];
}
const experiment = (id) => experimenteNivel(String(id || '').split('-')[0]).find((e) => e.id === id) || null;
/** Nivelurile unui școlar: al clasei lui și cele două de dinainte (de la 5–6 ani). */
function niveluriCopil(s) {
  const al = X.nivelDupaClasa(s.grade ?? 2);
  const i = X.ORDINE_NIVELURI.indexOf(al);
  return X.ORDINE_NIVELURI.slice(Math.max(2, i - 2), i + 1);
}
const platiteAzi = (s, zi) => one("SELECT COUNT(*) n FROM experimente_gata WHERE student_id = ? AND zi = ? AND fel = 'ecran' AND bani > 0", s.id, zi).n;

function pentruCopil(s) {
  const r = all('SELECT exp, fel FROM experimente_gata WHERE student_id = ?', s.id);
  return {
    nivel: X.nivelDupaClasa(s.grade ?? 2),
    niveluri: niveluriCopil(s),
    gata: r.filter((x) => x.fel === 'ecran').map((x) => x.exp),
    acasa: r.filter((x) => x.fel === 'acasa').map((x) => x.exp),
    platite_azi: platiteAzi(s, F().ziRo()),
    exp_platite: EXP_PLATITE,
    bani_exp: BANI_EXP,
    ramas: F().ramas(s.id),
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0,
  };
}

function verificat(s, id) {
  const e = experiment(id);
  if (!e) throw new HttpError(404, 'Experimentul nu există.');
  if (!niveluriCopil(s).includes(e.nivel)) throw new HttpError(400, 'Experimentul nu e pentru clasa ta.');
  return e;
}

/** Experimentul terminat pe ecran, cu prezicerea aleasă înainte de rezultat (orice variantă). */
function gata(s, body = {}) {
  const e = verificat(s, body.exp);
  const p = body.prezis;
  if (!Number.isInteger(p) || p < 0 || p >= e.prezicere.variante.length) throw new HttpError(400, 'Lipsește prezicerea: ce ai crezut că se va întâmpla?');
  const zi = F().ziRo();
  const bani = platiteAzi(s, zi) < EXP_PLATITE ? BANI_EXP : 0;
  const nou = run("INSERT OR IGNORE INTO experimente_gata (student_id, exp, fel, zi, bani) VALUES (?, ?, 'ecran', ?, ?)", s.id, e.id, zi, bani).changes > 0;
  if (nou && bani) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
  return { gata: true, nou, bani: nou ? bani : 0, corect: p === e.prezicere.corect, coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0 };
}

/** „✓ Am făcut experimentul” acasă, cu familia: doar un semn pe cartonaș (fără bănuți, fără poze). */
function acasa(s, body = {}) {
  const e = verificat(s, body.exp);
  if (e.doarDigital) throw new HttpError(400, 'Acest experiment se face doar pe ecran, nu acasă.');
  const nou = run("INSERT OR IGNORE INTO experimente_gata (student_id, exp, fel, zi, bani) VALUES (?, ?, 'acasa', ?, 0)", s.id, e.id, F().ziRo()).changes > 0;
  return { acasa: true, nou };
}

module.exports = { pentruCopil, gata, acasa, experimenteNivel, experiment, niveluriCopil, BANI_EXP, EXP_PLATITE };

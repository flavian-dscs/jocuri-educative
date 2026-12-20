'use strict';
// 🏛️ „Muzeul meu”: săli ca la muzeele adevărate (prima: dinozaurii). Fiecare exponat are fișa lui (date reale),
// povestea lui (lucrurile adevărate citite cu voce) și câteva întrebări; după întrebări, exponatul intră în vitrina copilului.
// Datele sălilor: public/js/<sala>/specii.json (le citește și pagina).
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

db.exec(`CREATE TABLE IF NOT EXISTS muzeu_exponate (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  sala       TEXT NOT NULL,
  exponat    TEXT NOT NULL,
  stele      INTEGER NOT NULL DEFAULT 0,  -- 1–3, după răspunsurile bune (cel mai bun rezultat)
  vizite     INTEGER NOT NULL DEFAULT 1,
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, sala, exponat)
)`);

// „Duelul uriașilor” (jocul de cărți cu dinozauri): câte jocuri, câte câștigate, câte răsplătite azi
db.exec(`CREATE TABLE IF NOT EXISTS muzeu_duel (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  jucate     INTEGER NOT NULL DEFAULT 0,
  castigate  INTEGER NOT NULL DEFAULT 0,
  zi         TEXT,
  rasplatite INTEGER NOT NULL DEFAULT 0   -- jocuri câștigate răsplătite cu bănuți în ziua „zi”
)`);

const F = () => require('./familie');
// sălile muzeului, în ordinea din hol; o sală apare doar dacă are deja conținutul (public/js/muzeu/<sala>.json)
const TOATE_SALILE = [
  { id: 'dinozauri', nume: 'Lumea dinozaurilor', icon: '🦖', ghid: 'labo', fisier: 'dinozauri/specii.json' },
  ...['animale', 'plante', 'arheologie', 'spatiu', 'roci', 'satul', 'inventii'].map((id) => ({ id, fisier: `muzeu/${id}.json` })),
];
const fisierSala = (s) => path.join(__dirname, '..', 'public', 'js', s.fisier);
const SALI = TOATE_SALILE.filter((s) => fs.existsSync(fisierSala(s))).map((s) => {
  if (s.nume) return s;
  const d = JSON.parse(fs.readFileSync(fisierSala(s), 'utf8'));
  return { ...s, nume: d.nume, icon: d.icon, ghid: d.ghid };
});
const BANUTI = 5; // prima vizită reușită a unui exponat
const XP = 15;

const cache = new Map();
function exponate(sala) {
  if (!cache.has(sala)) {
    const s = SALI.find((x) => x.id === sala);
    if (!s) return null;
    const d = JSON.parse(fs.readFileSync(fisierSala(s), 'utf8'));
    cache.set(sala, d.specii || d.exponate || []);
  }
  return cache.get(sala);
}

/** Muzeul copilului: sălile, cu exponatele din vitrina lui (stele). */
function stare(s) {
  const ale = all('SELECT sala, exponat, stele FROM muzeu_exponate WHERE student_id = ?', s.id);
  return {
    sali: SALI.map((x) => {
      const v = ale.filter((r) => r.sala === x.id);
      return { id: x.id, nume: x.nume, icon: x.icon, ghid: x.ghid, total: exponate(x.id).length, vazute: v.length, vitrina: Object.fromEntries(v.map((r) => [r.exponat, r.stele])) };
    }),
    ramas: F().ramas(s.id),
  };
}

const steleDin = (corecte, total) => (corecte >= total ? 3 : corecte >= Math.ceil(total * 0.7) ? 2 : corecte >= Math.ceil(total / 2) ? 1 : 0);

/** Copilul a terminat întrebările unui exponat: intră în vitrină (de la jumătate din răspunsuri bune). */
function gata(s, sala, exponat, { corecte, total, sec } = {}) {
  const lista = exponate(sala);
  if (!lista) throw new HttpError(404, 'Sala nu există.');
  if (!lista.some((x) => x.id === exponat)) throw new HttpError(404, 'Exponatul nu există.');
  total = Math.max(1, Math.min(20, Number(total) || 0));
  corecte = Math.max(0, Math.min(total, Number(corecte) || 0));
  F().adaugaTimp(s.id, sec);
  const stele = steleDin(corecte, total);
  const era = one('SELECT stele FROM muzeu_exponate WHERE student_id = ? AND sala = ? AND exponat = ?', s.id, sala, exponat);
  let nou = false;
  let banuti = 0;
  if (stele > 0) {
    if (!era) {
      run('INSERT INTO muzeu_exponate (student_id, sala, exponat, stele) VALUES (?, ?, ?, ?)', s.id, sala, exponat, stele);
      nou = true;
      banuti = BANUTI;
      run('UPDATE students SET coins = coins + ?, xp = xp + ? WHERE id = ?', BANUTI, XP, s.id);
    } else run("UPDATE muzeu_exponate SET stele = MAX(stele, ?), vizite = vizite + 1, la = datetime('now') WHERE student_id = ? AND sala = ? AND exponat = ?", stele, s.id, sala, exponat);
  }
  const vazute = one('SELECT COUNT(*) AS n FROM muzeu_exponate WHERE student_id = ? AND sala = ?', s.id, sala).n;
  return { corecte, total, stele, nou, banuti, vazute, din: lista.length, ramas: F().ramas(s.id) };
}

const DUEL_BANUTI = 3;
const DUEL_PE_ZI = 3; // câte jocuri câștigate pe zi aduc bănuți (jocul rămâne deschis oricât)

/** S-a terminat un joc „Duelul uriașilor” (copilul contra lui Kooli). */
function duel(s, { castigat, sec } = {}) {
  F().adaugaTimp(s.id, sec);
  const zi = F().ziRo();
  run('INSERT OR IGNORE INTO muzeu_duel (student_id) VALUES (?)', s.id);
  run('UPDATE muzeu_duel SET rasplatite = 0, zi = ? WHERE student_id = ? AND (zi IS NULL OR zi <> ?)', zi, s.id, zi);
  run('UPDATE muzeu_duel SET jucate = jucate + 1, castigate = castigate + ? WHERE student_id = ?', castigat ? 1 : 0, s.id);
  let banuti = 0;
  if (castigat && one('SELECT rasplatite FROM muzeu_duel WHERE student_id = ?', s.id).rasplatite < DUEL_PE_ZI) {
    banuti = DUEL_BANUTI;
    run('UPDATE muzeu_duel SET rasplatite = rasplatite + 1 WHERE student_id = ?', s.id);
    run('UPDATE students SET coins = coins + ?, xp = xp + 5 WHERE id = ?', banuti, s.id);
  }
  const r = one('SELECT jucate, castigate FROM muzeu_duel WHERE student_id = ?', s.id);
  return { ...r, banuti, ramas: F().ramas(s.id) };
}

module.exports = { SALI, exponate, stare, gata, duel };

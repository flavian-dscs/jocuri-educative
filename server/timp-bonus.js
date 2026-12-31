'use strict';
// Timp câștigat cu întrebări (îl pornește doar părintele, din zona părintelui):
//  - când se termină timpul de azi, copilul poate răspunde la un set de 5 întrebări;
//  - dacă are cel puțin „pragul” ales de părinte (3, 4 sau 5 din 5), primește minutele alese (5, 10 sau 15);
//  - cel mult „seturi” câștigate pe zi (1, 2 sau 3) și cel mult de două ori atâtea încercări;
//  - întrebările și răspunsurile corecte stau pe server: telefonul primește doar enunțul și variantele.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');

const N = 5;
const PRAGURI = [3, 4, 5];
const MINUTE = [5, 10, 15];
const SETURI = [1, 2, 3];
const IMPLICIT = { prag: 4, minute: 10, seturi: 2 };

db.exec(`CREATE TABLE IF NOT EXISTS timp_bonus (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,
  intrebari   TEXT NOT NULL,
  corecte     INTEGER,
  trecut      INTEGER NOT NULL DEFAULT 0,
  sec         INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
)`);
db.exec('CREATE INDEX IF NOT EXISTS timp_bonus_zi ON timp_bonus (student_id, zi)');
{
  const col = db.prepare('PRAGMA table_info(setari_copil)').all().map((c) => c.name);
  for (const [c, def] of [
    ['bonus', 'INTEGER NOT NULL DEFAULT 0'],
    ['bonus_prag', 'INTEGER'],
    ['bonus_min', 'INTEGER'],
    ['bonus_seturi', 'INTEGER'],
  ]) if (col.length && !col.includes(c)) db.exec(`ALTER TABLE setari_copil ADD COLUMN ${c} ${def}`);
}

const F = () => require('./familie');

/** Ce a ales părintele (cu valorile implicite). */
function setari(studentId) {
  const r = one('SELECT bonus, bonus_prag, bonus_min, bonus_seturi FROM setari_copil WHERE student_id = ?', studentId);
  return {
    activ: !!r?.bonus,
    prag: r?.bonus_prag ?? IMPLICIT.prag,
    minute: r?.bonus_min ?? IMPLICIT.minute,
    seturi: r?.bonus_seturi ?? IMPLICIT.seturi,
  };
}

/** Salvează din body câmpurile bonus, bonus_prag, bonus_min, bonus_seturi (cele lipsă rămân cum erau). */
function salveaza(studentId, b = {}) {
  const sets = [];
  const vals = [];
  if ('bonus' in b) { sets.push('bonus = ?'); vals.push(b.bonus === true || b.bonus === 1 || b.bonus === '1' ? 1 : 0); }
  for (const [c, lista] of [['bonus_prag', PRAGURI], ['bonus_min', MINUTE], ['bonus_seturi', SETURI]]) {
    if (!(c in b)) continue;
    const n = Number(b[c]);
    if (!lista.includes(n)) throw new HttpError(400, 'Valoare nepermisă.');
    sets.push(`${c} = ?`);
    vals.push(n);
  }
  if (!sets.length) return setari(studentId);
  run('INSERT INTO setari_copil (student_id) VALUES (?) ON CONFLICT (student_id) DO NOTHING', studentId);
  run(`UPDATE setari_copil SET ${sets.join(', ')}, updated_at = datetime('now') WHERE student_id = ?`, ...vals, studentId);
  return setari(studentId);
}

/** Secundele câștigate azi (se adună la limita zilei). */
const secAzi = (studentId) => one('SELECT COALESCE(SUM(sec), 0) AS s FROM timp_bonus WHERE student_id = ? AND zi = ?', studentId, F().ziRo()).s;

/** Starea pentru copil: poate câștiga timp acum? */
function stare(studentId) {
  const st = setari(studentId);
  const zi = F().ziRo();
  const azi = all('SELECT trecut, corecte FROM timp_bonus WHERE student_id = ? AND zi = ?', studentId, zi);
  const castigate = azi.filter((r) => r.trecut).length;
  const incercari = azi.filter((r) => r.corecte != null).length;
  const areLimita = F().limitaSec(studentId) != null;
  const poate = st.activ && areLimita && !require('./setari-copil').noapte(studentId) && castigate < st.seturi && incercari < st.seturi * 2;
  return { ...st, n: N, castigate, incercari, poate, min_castigate: Math.round(secAzi(studentId) / 60) };
}

/** Un set nou de 5 întrebări din toată materia clasei (un set început și nerăspuns se înlocuiește). */
function porneste(s) {
  const st = stare(s.id);
  if (!st.activ) throw new HttpError(403, 'Timpul câștigat nu e pornit de părinte.');
  if (!st.poate) throw new HttpError(429, 'Pe azi ai câștigat tot timpul care se putea. Ne vedem mâine!');
  const zi = F().ziRo();
  run('DELETE FROM timp_bonus WHERE student_id = ? AND zi = ? AND corecte IS NULL', s.id, zi);
  const clasa = F().gradeOf(s);
  const q = require('./duel').intrebari(clasa, 'amestec', crypto.randomInt(1, 2 ** 31), N, require('./nivel-potrivit').pentru(s.id)); // 🎯 nivelul potrivit (F1)
  if (q.length < 3) throw new HttpError(503, 'Nu am găsit întrebări acum. Încearcă puțin mai târziu.');
  const { lastInsertRowid } = run('INSERT INTO timp_bonus (student_id, zi, intrebari) VALUES (?, ?, ?)', s.id, zi, JSON.stringify(q));
  return {
    id: Number(lastInsertRowid),
    prag: st.prag,
    minute: st.minute,
    intrebari: q.map((x) => ({ prompt: x.prompt, rostit: x.rostit || undefined, visual: x.visual, choices: x.choices, materie: x.materie })),
  };
}

/** Răspunsurile la tot setul: raspunsuri = indicii variantelor alese (-1 = fără răspuns). */
function raspunde(s, id, raspunsuri) {
  const r = one('SELECT * FROM timp_bonus WHERE id = ? AND student_id = ?', Number(id), s.id);
  if (!r) throw new HttpError(404, 'Setul nu există.');
  if (r.corecte != null) throw new HttpError(409, 'Ai răspuns deja la setul ăsta.');
  if (r.zi !== F().ziRo()) throw new HttpError(409, 'Setul era de ieri. Începe unul nou!');
  const q = JSON.parse(r.intrebari);
  const ales = Array.isArray(raspunsuri) ? raspunsuri.map((x) => (Number.isInteger(Number(x)) ? Number(x) : -1)) : [];
  const bine = q.map((x, i) => ales[i] === x.corect);
  const corecte = bine.filter(Boolean).length;
  // 🎯 răspunsurile contează la nivelul potrivit (doar întrebările date la un nivel)
  require('./nivel-potrivit').raspunsuri(s.id, q.map((x, i) => (x.nivel ? { materie: x.materie, corect: bine[i] } : null)).filter(Boolean));
  const st = setari(s.id);
  // pragul e din 5; dacă au ieșit mai puține întrebări, se cere aceeași proporție
  const trebuie = Math.ceil((st.prag / N) * q.length);
  const trecut = corecte >= trebuie && stare(s.id).poate;
  const sec = trecut ? st.minute * 60 : 0;
  run('UPDATE timp_bonus SET corecte = ?, trecut = ?, sec = ? WHERE id = ?', corecte, trecut ? 1 : 0, sec, r.id);
  return {
    corecte,
    total: q.length,
    trebuie,
    trecut,
    minute: trecut ? st.minute : 0,
    corect: q.map((x) => x.corect),
    bine,
    ramas: F().ramas(s.id),
    stare: stare(s.id),
  };
}

/** Pentru părinte: ce a câștigat copilul în ultimele zile. */
function istoric(studentId, zile = 7) {
  return all(
    `SELECT zi, COUNT(*) AS incercari, SUM(trecut) AS castigate, SUM(sec) / 60 AS minute FROM timp_bonus
     WHERE student_id = ? AND corecte IS NOT NULL AND zi >= date('now', ?) GROUP BY zi ORDER BY zi DESC`,
    studentId,
    `-${zile} days`,
  );
}

module.exports = { N, PRAGURI, MINUTE, SETURI, setari, salveaza, secAzi, stare, porneste, raspunde, istoric };

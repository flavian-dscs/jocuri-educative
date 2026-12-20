'use strict';
// 💡 „Știai că?” al zilei: în fiecare zi, copilul primește pe ecranul de acasă o curiozitate nouă pentru vârsta lui
// (din lecțiile materiei „Știai că?”, cele 5 fapte ale fiecărei lecții), citită de Sclipi.
// Copilul răspunde „Știam!” sau „Nu știam!”; zilele adunate aduc abțibilduri sclipitoare (album-copil.js, grupul „stiai”).
const { one, all, run, db } = require('./db');
const { catalog } = require('./catalog');

db.exec(`CREATE TABLE IF NOT EXISTS stiai_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  lesson     TEXT NOT NULL,
  idx        INTEGER NOT NULL,
  raspuns    TEXT,                    -- 'stiam' | 'nou' (null: încă nu a răspuns)
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, zi)
)`);

const F = () => require('./familie');
const hash = (t) => [...String(t)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);

/** Faptele „Știai că?” ale unei clase: [{ lesson, idx, emoji, text }]; pentru o clasă fără conținut, cea mai apropiată de dedesubt. */
function fapteClasa(grade) {
  const C = catalog();
  for (let g = Math.max(0, Math.min(4, grade)); g >= 0; g--) {
    const out = [];
    for (const l of C.lectii.values()) {
      if (l.subject !== 'stiai' || l.grade !== g) continue;
      (C.stiai[l.id]?.fapte || []).forEach(([emoji, text], idx) => out.push({ lesson: l.id, titlu: l.titlu, unitate: l.unitate, idx, emoji, text }));
    }
    if (out.length) return out;
  }
  return [];
}

/** Faptul de azi al copilului (îl alege o dată pe zi: unul nevăzut, într-o ordine amestecată, aceeași pentru copil). */
function azi(s) {
  const zi = F().ziRo();
  const toate = fapteClasa(F().gradeOf(s));
  if (!toate.length) return null;
  let r = one('SELECT * FROM stiai_zi WHERE student_id = ? AND zi = ?', s.id, zi);
  if (!r) {
    const vazute = new Set(all('SELECT lesson, idx FROM stiai_zi WHERE student_id = ?', s.id).map((x) => `${x.lesson}#${x.idx}`));
    const ordine = [...toate].sort((a, b) => hash(`${s.id}|${a.lesson}#${a.idx}`) - hash(`${s.id}|${b.lesson}#${b.idx}`));
    // dacă le-a văzut pe toate, o ia de la capăt (tot în ordinea lui)
    const f = ordine.find((x) => !vazute.has(`${x.lesson}#${x.idx}`)) || ordine[vazute.size % ordine.length];
    run('INSERT OR IGNORE INTO stiai_zi (student_id, zi, lesson, idx) VALUES (?, ?, ?, ?)', s.id, zi, f.lesson, f.idx);
    r = one('SELECT * FROM stiai_zi WHERE student_id = ? AND zi = ?', s.id, zi);
  }
  const f = toate.find((x) => x.lesson === r.lesson && x.idx === r.idx);
  if (!f) return null; // lecția a dispărut din catalog
  const zile = one('SELECT COUNT(*) AS n FROM stiai_zi WHERE student_id = ?', s.id).n;
  const urm = [7, 14, 30, 60].find((p) => p > zile) || null;
  return { zi, emoji: f.emoji, text: f.text, lectie: { id: f.lesson, titlu: f.titlu, unitate: f.unitate }, raspuns: r.raspuns, zile, pana_la_abtibild: urm ? urm - zile : null };
}

/** Răspunsul copilului la faptul zilei: „Știam!” sau „Nu știam!”. */
function raspunde(s, raspuns) {
  if (!['stiam', 'nou'].includes(raspuns)) return null;
  const x = azi(s);
  if (!x) return null;
  run('UPDATE stiai_zi SET raspuns = ? WHERE student_id = ? AND zi = ? AND raspuns IS NULL', raspuns, s.id, x.zi);
  return azi(s);
}

module.exports = { fapteClasa, azi, raspunde };

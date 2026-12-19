'use strict';
// Diplomele elevilor. Cele automate se dau o singură dată pe elev (cheie unică):
//  - unitate învățată: toate lecțiile unității au cel puțin 3 răspunsuri, cu cel puțin 80% corecte;
//  - provocarea zilei: 10, 30 și 100 de zile făcute în total (nu la rând; cheia rămâne `serie:N`, deci nu se dă de două ori);
//  - o pagină completă în albumul cu abțibilduri;
//  - picturi în Atelierul de pictură: 5, 15 și 30.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { catalog } = require('./catalog');

const MODELE = 10;
const SERII = [10, 30, 100];
const PRAG = { minim: 3, procent: 0.8 };

function acorda(studentId, { kind, key, title, text = '', emoji = '🏆', by = null, model = null }) {
  const s = one('SELECT id, class_id FROM students WHERE id = ?', studentId);
  if (!s) return null;
  const k = key || `manual:${crypto.randomBytes(6).toString('hex')}`;
  const r = run('INSERT OR IGNORE INTO diplomas (student_id, class_id, kind, key, emoji, title, text, model, awarded_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', s.id, s.class_id, kind, k, emoji, title, text, model, by);
  return r.changes ? one('SELECT * FROM diplomas WHERE id = ?', Number(r.lastInsertRowid)) : null;
}

/** Unitățile lecțiilor atinse acum: dacă elevul le știe pe toate, primește diploma unității. */
function verificaUnitati(studentId, lessons) {
  const C = catalog();
  const noi = [];
  const vazute = new Set();
  for (const id of new Set(lessons)) {
    const l = C.lectii.get(id);
    if (!l || vazute.has(l.cheieUnitate)) continue;
    vazute.add(l.cheieUnitate);
    const key = `unitate:${l.cheieUnitate}`;
    if (one('SELECT 1 FROM diplomas WHERE student_id = ? AND key = ?', studentId, key)) continue;
    const ids = C.unitati.get(l.cheieUnitate);
    const r = all(`SELECT lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE student_id = ? AND lesson IN (${ids.map(() => '?').join(',')}) GROUP BY lesson`, studentId, ...ids);
    const stiute = r.filter((x) => x.n >= PRAG.minim && x.ok / x.n >= PRAG.procent).length;
    if (stiute < ids.length) continue;
    const d = acorda(studentId, { kind: 'unitate', key, emoji: '🎓', title: 'Am învățat o unitate!', text: `pentru că a învățat toată unitatea „${l.unitate}” la ${l.materie}${ids.length > 1 ? ` (${ids.length} lecții)` : ''}` });
    if (d) noi.push(d);
  }
  return noi;
}

/** Diploma pentru totalul zilelor în care elevul a făcut Provocarea zilei (10, 30, 100). */
function verificaSerie(studentId, zile) {
  if (!SERII.includes(zile)) return [];
  const d = acorda(studentId, { kind: 'serie', key: `serie:${zile}`, emoji: '🔥', title: `${zile} zile de provocare!`, text: `pentru că a făcut Provocarea zilei în ${zile} zile de școală` });
  return d ? [d] : [];
}

function verificaAlbum(studentId, pagina) {
  const d = acorda(studentId, { kind: 'album', key: `album:${pagina.id}`, emoji: pagina.icon || '📒', title: 'Colecționar!', text: `pentru că a completat pagina „${pagina.title}” din albumul cu abțibilduri` });
  return d ? [d] : [];
}

const PICTOR = [
  { n: 5, emoji: '🎨', title: 'Mic pictor!' },
  { n: 15, emoji: '🖌️', title: 'Pictor talentat!' },
  { n: 30, emoji: '🏅', title: 'Maestru al culorilor!' },
];
/** După o pictură salvată: diploma pentru 5, 15 sau 30 de picturi (automată, ca cele din album). */
function verificaPicturi(studentId) {
  const n = one('SELECT COUNT(*) AS n FROM student_desene WHERE student_id = ?', studentId).n;
  const noi = [];
  for (const p of PICTOR) {
    if (n < p.n) continue;
    const d = acorda(studentId, { kind: 'album', key: `pictor:${p.n}`, emoji: p.emoji, title: p.title, text: `pentru cele ${p.n} picturi făcute în Atelierul de pictură al clasei` });
    if (d) noi.push(d);
  }
  return noi;
}

/** Ce trebuie pentru o diplomă tipărită: numele, clasa, școala, cine semnează. */
function deTiparit(rows) {
  return rows.map((d) => {
    const s = one('SELECT first_name, last_name, gender FROM students WHERE id = ?', d.student_id);
    const cls = d.class_id ? one('SELECT * FROM classes WHERE id = ?', d.class_id) : null;
    const org = cls ? one('SELECT name, city FROM organizations WHERE id = ?', cls.org_id) : null;
    const semn = (d.awarded_by && one('SELECT name FROM users WHERE id = ?', d.awarded_by)) || (cls?.homeroom_user_id && one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id));
    const { className, homeroomTitle } = require('./domain');
    return {
      id: d.id,
      kind: d.kind,
      emoji: d.emoji,
      title: d.title,
      text: d.text,
      model: d.model || cls?.diploma_model || 1,
      created_at: d.created_at,
      elev: `${s.first_name} ${s.last_name}`,
      gender: s.gender,
      clasa: cls ? className(cls) : '',
      scoala: org?.name || '',
      oras: org?.city || '',
      semneaza: semn?.name || '',
      rol: cls ? homeroomTitle(cls.grade) : 'Învățător',
    };
  });
}

module.exports = { MODELE, SERII, PRAG, acorda, verificaUnitati, verificaSerie, verificaAlbum, verificaPicturi, PICTOR, deTiparit };

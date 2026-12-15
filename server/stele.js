'use strict';
// Steluțele clasei: învățătorul dă o steluță unui copil (sau mai multora) pentru purtare, ajutor, curaj…
// Nu e un clasament: copiii își văd steluțele lor, iar clasa strânge împreună spre o țintă a săptămânii.
const { one, all, run, tx } = require('./db');

const MOTIVE = [
  { id: 'ajutor', icon: '🤝', nume: 'A ajutat un coleg' },
  { id: 'atentie', icon: '👂', nume: 'A ascultat atent' },
  { id: 'curaj', icon: '💪', nume: 'A avut curaj' },
  { id: 'efort', icon: '🎯', nume: 'S-a străduit' },
  { id: 'prietenie', icon: '💛', nume: 'Prieten bun' },
  { id: 'ordine', icon: '🧹', nume: 'Ordine și curățenie' },
  { id: 'liniste', icon: '🤫', nume: 'A lucrat în liniște' },
  { id: 'idee', icon: '💡', nume: 'Idee bună' },
];
const ID_MOTIVE = MOTIVE.map((m) => m.id);
const SAPTAMANA = "date('now', '-6 days', 'weekday 1')";

/** Ținta implicită a clasei: câte 3 steluțe de copil pe săptămână (între 20 și 120). */
const tintaImplicita = (elevi) => Math.max(20, Math.min(120, elevi * 3));

function stare(classId) {
  const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1', classId).map((r) => r.id);
  const rand = (sql) => Object.fromEntries(all(sql, classId).map((r) => [r.student_id, r.n]));
  const azi = rand("SELECT student_id, COUNT(*) AS n FROM class_stele WHERE class_id = ? AND created_at >= date('now') GROUP BY student_id");
  const sapt = rand(`SELECT student_id, COUNT(*) AS n FROM class_stele WHERE class_id = ? AND created_at >= ${SAPTAMANA} GROUP BY student_id`);
  const total = rand('SELECT student_id, COUNT(*) AS n FROM class_stele WHERE class_id = ? GROUP BY student_id');
  const t = one('SELECT tinta, premiu FROM class_stele_tinta WHERE class_id = ?', classId);
  const tinta = t?.tinta || tintaImplicita(elevi.length);
  const saptamana = one(`SELECT COUNT(*) AS n FROM class_stele WHERE class_id = ? AND created_at >= ${SAPTAMANA}`, classId).n;
  const recente = all(
    `SELECT cs.id, cs.student_id, cs.motiv, cs.created_at, s.first_name FROM class_stele cs JOIN students s ON s.id = cs.student_id
     WHERE cs.class_id = ? ORDER BY cs.id DESC LIMIT 12`,
    classId,
  );
  return {
    motive: MOTIVE,
    elevi: Object.fromEntries(elevi.map((id) => [id, { azi: azi[id] || 0, saptamana: sapt[id] || 0, total: total[id] || 0 }])),
    clasa: { saptamana, tinta, premiu: t?.premiu || '', atinsa: saptamana >= tinta, personalizata: !!t },
    recente,
  };
}

/** Dă câte o steluță fiecărui copil din listă (doar copii activi din clasă). Întoarce id-urile, pentru „Anulează”. */
function da(classId, userId, studentIds, motiv) {
  const valizi = new Set(all('SELECT id FROM students WHERE class_id = ? AND active = 1', classId).map((r) => r.id));
  const lista = [...new Set(studentIds.map(Number))].filter((id) => valizi.has(id));
  const ids = [];
  tx(() => {
    for (const id of lista) ids.push(Number(run('INSERT INTO class_stele (class_id, student_id, motiv, user_id) VALUES (?, ?, ?, ?)', classId, id, motiv, userId).lastInsertRowid));
  });
  return ids;
}

/** Șterge steluțe date din greșeală (doar din ultimele 24 de ore). */
function anuleaza(classId, ids) {
  let n = 0;
  tx(() => {
    for (const id of ids) n += Number(run("DELETE FROM class_stele WHERE id = ? AND class_id = ? AND created_at >= datetime('now', '-1 day')", Number(id), classId).changes);
  });
  return n;
}

function seteazaTinta(classId, tinta, premiu) {
  run(
    'INSERT INTO class_stele_tinta (class_id, tinta, premiu) VALUES (?, ?, ?) ON CONFLICT(class_id) DO UPDATE SET tinta = excluded.tinta, premiu = excluded.premiu',
    classId, tinta, premiu,
  );
}

/** Steluțele unui copil (pentru profilul lui și fișa pentru ședința cu părinții). */
function elev(studentId, { deLa } = {}) {
  const cond = deLa ? 'AND created_at >= ?' : '';
  const args = deLa ? [studentId, deLa] : [studentId];
  const pe = all(`SELECT motiv, COUNT(*) AS n FROM class_stele WHERE student_id = ? ${cond} GROUP BY motiv ORDER BY n DESC`, ...args);
  return {
    total: pe.reduce((s, r) => s + r.n, 0),
    saptamana: one(`SELECT COUNT(*) AS n FROM class_stele WHERE student_id = ? AND created_at >= ${SAPTAMANA}`, studentId).n,
    pe_motive: pe.map((r) => ({ ...(MOTIVE.find((m) => m.id === r.motiv) || { id: r.motiv, icon: '⭐', nume: r.motiv }), n: r.n })),
  };
}

module.exports = { MOTIVE, ID_MOTIVE, stare, da, anuleaza, seteazaTinta, elev };

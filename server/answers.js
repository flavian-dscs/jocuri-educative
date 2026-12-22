'use strict';
// Răspunsurile elevilor din jocuri și teme: raportul pentru învățător și întrebările greșite care revin.
const { all, run, tx } = require('./db');
const { SUBJECTS } = require('./questions');

const MATERII = [...Object.keys(SUBJECTS), 'logica'];
const LECTIE = /^[0-4]-[a-z]+-[a-z0-9-]{1,60}$/;
const text = (v, max) => (v == null ? '' : String(v)).replace(/\s+/g, ' ').trim().slice(0, max);

/** Exercițiul greșit, păstrat ca să poată reveni (doar câmpurile de care are nevoie un joc). */
function exercitiu(ex) {
  if (!ex || typeof ex !== 'object') return null;
  const choices = Array.isArray(ex.choices) ? ex.choices.map((c) => text(c, 160)) : [];
  const ci = Number(ex.correctIndex);
  if (choices.length < 2 || choices.length > 4 || !Number.isInteger(ci) || ci < 0 || ci >= choices.length || choices.some((c) => !c)) return null;
  const out = { subject: text(ex.subject, 20), topic: text(ex.topic, 80), prompt: text(ex.prompt, 300), choices, correctIndex: ci };
  if (!out.prompt) return null;
  if (ex.visual) out.visual = text(ex.visual, 80);
  if (ex.explicatie) out.explicatie = text(ex.explicatie, 300);
  if (ex.lectie && LECTIE.test(ex.lectie)) out.lectie = ex.lectie;
  const P = ex.potrivire;
  if (P && Array.isArray(P.perechi) && P.perechi.length >= 2 && P.perechi.length <= 6) {
    const perechi = P.perechi.map((p) => [text(p?.[0], 80), text(p?.[1], 120)]);
    if (perechi.every((p) => p[0] && p[1])) out.potrivire = { enunt: text(P.enunt, 160), coloane: (P.coloane || []).slice(0, 2).map((c) => text(c, 30)), perechi };
  }
  const s = JSON.stringify(out);
  return s.length <= 4000 ? s : null;
}

/** Curăță lista primită de la joc; rândurile greșite sunt ignorate (nu oprim salvarea rezultatului). */
const recap = require('./recap');

function curata(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const a of list.slice(0, 300)) {
    if (!a || typeof a !== 'object' || !MATERII.includes(a.subject)) continue;
    const prompt = text(a.prompt, 300);
    const answer = text(a.answer, 160);
    if (!prompt) continue;
    const correct = a.correct === true || a.correct === 1;
    out.push({
      subject: a.subject,
      topic: text(a.topic, 80) || null,
      lesson: typeof a.lesson === 'string' && LECTIE.test(a.lesson) ? a.lesson : null,
      prompt,
      answer,
      cheie: `${prompt}|${answer}`.slice(0, 480),
      correct: correct ? 1 : 0,
      exercise: correct ? null : exercitiu(a.ex),
    });
  }
  return out;
}

function salveaza(cine, list) {
  // toate răspunsurile unui joc într-o singură scriere pe disc
  const n = tx(() => salveazaRanduri(cine, list));
  if (n && cine.classId) uitaClasa(cine.classId);
  return n;
}

// Rapoartele grele ale clasei (raportul, harta greșelilor), ținute minte un minut: un învățător care
// le deschide de mai multe ori nu le face pe toate din nou. Un răspuns nou al clasei le șterge.
const MEMORIE = new Map(); // classId → Map(cheie → { t, v })
const VIATA_MS = 60_000;
function dinMemorie(classId, cheie, fa) {
  const m = MEMORIE.get(classId) || MEMORIE.set(classId, new Map()).get(classId);
  const x = m.get(cheie);
  if (x && Date.now() - x.t < VIATA_MS) return structuredClone(x.v);
  const v = fa();
  m.set(cheie, { t: Date.now(), v });
  if (MEMORIE.size > 2000) MEMORIE.delete(MEMORIE.keys().next().value);
  return structuredClone(v);
}
const uitaClasa = (classId) => MEMORIE.delete(classId);

function salveazaRanduri({ orgId, classId, studentId = null, sessionId = null, homeworkId = null }, list) {
  const rows = curata(list);
  for (const r of rows) {
    run(
      `INSERT INTO answers (org_id, class_id, student_id, session_id, homework_id, subject, topic, lesson, cheie, prompt, answer, correct, exercise)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      orgId,
      classId,
      studentId,
      sessionId,
      homeworkId,
      r.subject,
      r.topic,
      r.lesson,
      r.cheie,
      r.prompt,
      r.answer,
      r.correct,
      r.exercise,
    );
  }
  // o lecție lucrată cu clasa intră în calendarul de recapitulare (doar prima dată)
  if (classId) recap.porneste(classId, rows.map((r) => r.lesson).filter(Boolean));
  // o unitate învățată toată aduce o diplomă
  if (studentId) require('./diplome').verificaUnitati(studentId, rows.map((r) => r.lesson).filter(Boolean));
  return rows.length;
}

const cheieGrup = (r) => r.lesson || `${r.subject}#${r.topic || ''}`;
const procent = (ok, total) => (total ? Math.round((100 * ok) / total) : 0);

/** Raportul clasei pe ultimele `days` zile (0 = de la început). */
function raport(classId, days = 30) {
  const dela = days > 0 ? `-${days} days` : '-100 years';
  const where = "class_id = ? AND created_at >= datetime('now', ?)";
  const total = all(`SELECT COUNT(*) AS n, COALESCE(SUM(correct), 0) AS ok, COUNT(DISTINCT student_id) AS elevi FROM answers WHERE ${where}`, classId, dela)[0];
  const materii = all(`SELECT subject, COUNT(*) AS total, SUM(correct) AS ok FROM answers WHERE ${where} GROUP BY subject ORDER BY total DESC`, classId, dela).map((m) => ({ ...m, procent: procent(m.ok, m.total) }));
  const grupe = all(
    `SELECT subject, lesson, topic, COUNT(*) AS total, SUM(correct) AS ok, COUNT(DISTINCT student_id) AS elevi
     FROM answers WHERE ${where} GROUP BY subject, IFNULL(lesson, '#' || IFNULL(topic, '')) HAVING total >= 3`,
    classId,
    dela,
  )
    .map((g) => ({ ...g, procent: procent(g.ok, g.total), gresite: g.total - g.ok }))
    .sort((a, b) => a.procent - b.procent || b.total - a.total);
  const intrebari = all(
    `SELECT prompt, answer, subject, lesson, topic, COUNT(*) AS total, SUM(1 - correct) AS gresite
     FROM answers WHERE ${where} GROUP BY cheie HAVING gresite >= 1 ORDER BY gresite DESC, total DESC LIMIT 15`,
    classId,
    dela,
  );
  const peElev = all(
    `SELECT student_id, subject, lesson, topic, COUNT(*) AS total, SUM(correct) AS ok
     FROM answers WHERE ${where} AND student_id IS NOT NULL GROUP BY student_id, subject, IFNULL(lesson, '#' || IFNULL(topic, ''))`,
    classId,
    dela,
  );
  const elevi = new Map();
  for (const r of peElev) {
    const e = elevi.get(r.student_id) || { student_id: r.student_id, total: 0, ok: 0, greutati: [], puncteForte: [] };
    e.total += r.total;
    e.ok += r.ok;
    if (r.total >= 3) {
      const g = { subject: r.subject, lesson: r.lesson, topic: r.topic, total: r.total, procent: procent(r.ok, r.total) };
      if (g.procent < 60) e.greutati.push(g);
      else if (g.procent >= 90) e.puncteForte.push(g);
    }
    elevi.set(r.student_id, e);
  }
  const lista = [...elevi.values()].map((e) => ({
    ...e,
    procent: procent(e.ok, e.total),
    greutati: e.greutati.sort((a, b) => a.procent - b.procent).slice(0, 3),
    puncteForte: e.puncteForte.sort((a, b) => b.total - a.total).slice(0, 3),
  }));
  return { zile: days, total: { ...total, procent: procent(total.ok, total.n) }, materii, grupe, intrebari, elevi: lista };
}

/** Pentru un elev: lecțiile/temele grele și cele stăpânite (pagina elevului, pagina părinților). */
function profilElev(studentId, days = 60) {
  const r = all(
    `SELECT subject, lesson, topic, COUNT(*) AS total, SUM(correct) AS ok FROM answers
     WHERE student_id = ? AND created_at >= datetime('now', ?) GROUP BY subject, IFNULL(lesson, '#' || IFNULL(topic, '')) HAVING total >= 3`,
    studentId,
    `-${days} days`,
  ).map((g) => ({ ...g, procent: procent(g.ok, g.total) }));
  const tot = all(`SELECT COUNT(*) AS n, COALESCE(SUM(correct), 0) AS ok FROM answers WHERE student_id = ? AND created_at >= datetime('now', ?)`, studentId, `-${days} days`)[0];
  return {
    total: tot.n,
    procent: procent(tot.ok, tot.n),
    greutati: r.filter((g) => g.procent < 60).sort((a, b) => a.procent - b.procent).slice(0, 5),
    puncteForte: r.filter((g) => g.procent >= 85).sort((a, b) => b.total - a.total).slice(0, 5),
  };
}

/**
 * Întrebările greșite recent, la care elevul nu a răspuns corect de atunci: revin în jocurile următoare.
 * Întoarce Map(student_id → [exercițiu]).
 */
function deReluat(classId, { perElev = 6, zile = 30 } = {}) {
  const rows = all(
    `SELECT a.student_id, a.exercise FROM answers a
     WHERE a.class_id = ? AND a.student_id IS NOT NULL AND a.correct = 0 AND a.exercise IS NOT NULL
       AND a.created_at >= datetime('now', ?)
       AND a.id = (SELECT MAX(b.id) FROM answers b WHERE b.student_id = a.student_id AND b.cheie = a.cheie)
     ORDER BY a.id DESC`,
    classId,
    `-${zile} days`,
  );
  const out = new Map();
  for (const r of rows) {
    const l = out.get(r.student_id) || [];
    if (l.length >= perElev) continue;
    try {
      l.push(JSON.parse(r.exercise));
    } catch {}
    out.set(r.student_id, l);
  }
  return out;
}

module.exports = { curata, salveaza, raport, profilElev, deReluat, cheieGrup, exercitiu, dinMemorie, uitaClasa };

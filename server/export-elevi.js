'use strict';
// 📤 Exportul pe elev (pentru raportările de proiect, de exemplu PRIMII): pentru fiecare elev al clasei, pe o
// perioadă (un modul sau tot anul școlar), ce a lucrat în sKOOLplay: zilele cu activitate, jocurile de la clasă,
// temele și testele, lecțiile animate terminate, exercițiile și procentul de răspunsuri corecte (pe total și pe
// materii), calificativele puse de învățător. Fișierul e CSV cu „;” și UTF-8 (se deschide direct în Excel).
const { all } = require('./db');
const { SUBJECTS } = require('./questions');
const Ev = require('./evaluare');

const NUME = { ...SUBJECTS, logica: 'Logică' };
const procent = (ok, n) => (n ? Math.round((100 * ok) / n) : '');
const ziua = (t) => String(t || '').slice(0, 10);
// echivalent cu date(created_at) BETWEEN ? AND ?, dar poate folosi indexurile pe created_at
const PERIOADA = "created_at >= ? AND created_at < date(?, '+1 day')";

/** Datele exportului: coloanele și câte un rând pe elev. */
function exportElevi(cls, perioadaId = '') {
  const P = Ev.perioade(cls.org_id);
  const per = P.lista.find((p) => p.id === perioadaId) || P.lista.find((p) => p.id.endsWith('-an'));
  const elevi = all('SELECT id, first_name, last_name, gender FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const ids = elevi.map((s) => s.id);
  const pe = (rows) => {
    const m = new Map();
    for (const r of rows) m.set(r.student_id, r);
    return m;
  };
  const inClasa = ids.length ? `student_id IN (${ids.map(() => '?').join(',')})` : 'student_id IN (NULL)'; // clasă fără elevi: condiție mereu falsă (merge și cu prefixul r.)

  // răspunsurile (jocuri la clasă, dueluri, teme, teste) pe elev și pe materie
  const raspunsuri = all(`SELECT student_id, subject, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE ${inClasa} AND ${PERIOADA} GROUP BY student_id, subject`, ...ids, per.de, per.pana);
  const materii = [...new Set(raspunsuri.filter((r) => r.n).map((r) => r.subject))].sort((a, b) => Object.keys(NUME).indexOf(a) - Object.keys(NUME).indexOf(b));
  const totaluri = new Map();
  for (const r of raspunsuri) {
    const t = totaluri.get(r.student_id) || { n: 0, ok: 0 };
    t.n += r.n;
    t.ok += r.ok || 0;
    totaluri.set(r.student_id, t);
  }
  const peMaterie = new Map(raspunsuri.map((r) => [`${r.student_id}:${r.subject}`, r]));

  // zilele cu activitate: răspunsuri, jocuri, teme, lecții, timp în aplicație
  const zile = new Map(ids.map((id) => [id, new Set()]));
  const adauga = (rows, col = 'zi') => rows.forEach((r) => zile.get(r.student_id)?.add(ziua(r[col])));
  adauga(all(`SELECT DISTINCT student_id, date(created_at) AS zi FROM answers WHERE ${inClasa} AND ${PERIOADA}`, ...ids, per.de, per.pana));
  adauga(all(`SELECT DISTINCT student_id, date(created_at) AS zi FROM game_results WHERE ${inClasa} AND ${PERIOADA}`, ...ids, per.de, per.pana));
  adauga(all(`SELECT DISTINCT student_id, date(at) AS zi FROM drum WHERE ${inClasa} AND facuta = 1 AND date(at) BETWEEN ? AND ?`, ...ids, per.de, per.pana));
  adauga(all(`SELECT student_id, day AS zi FROM timp_zi WHERE ${inClasa} AND day BETWEEN ? AND ? AND sec > 0`, ...ids, per.de, per.pana));

  const jocuri = pe(all(`SELECT student_id, COUNT(DISTINCT session_id) AS n FROM game_results WHERE ${inClasa} AND ${PERIOADA} GROUP BY student_id`, ...ids, per.de, per.pana));
  const teme = pe(all(
    `SELECT r.student_id, SUM(h.kind = 'test') AS teste, SUM(h.kind IS NULL OR h.kind != 'test') AS teme FROM homework_results r JOIN homework h ON h.id = r.homework_id
     WHERE r.${inClasa} AND h.class_id = ? AND date(r.first_at) BETWEEN ? AND ? GROUP BY r.student_id`, ...ids, cls.id, per.de, per.pana));
  const lectii = pe(all(`SELECT student_id, COUNT(*) AS n FROM drum WHERE ${inClasa} AND facuta = 1 AND date(at) BETWEEN ? AND ? GROUP BY student_id`, ...ids, per.de, per.pana));
  const minute = pe(all(`SELECT student_id, SUM(sec) AS sec FROM timp_zi WHERE ${inClasa} AND day BETWEEN ? AND ? GROUP BY student_id`, ...ids, per.de, per.pana));
  // calificativele puse de învățător pe perioadă (pentru tot anul: cele ale modulelor din an)
  const cal = all(`SELECT student_id, subject, perioada, calificativ FROM calificative WHERE class_id = ? AND perioada IS NOT NULL`, cls.id)
    .filter((r) => r.perioada === per.id || (per.id.endsWith('-an') && r.perioada.startsWith(per.id.slice(0, -3))));
  const materiiCal = [...new Set(cal.map((r) => r.subject))];
  const calificative = new Map();
  for (const r of cal) {
    const k = `${r.student_id}:${r.subject}`;
    calificative.set(k, [...(calificative.get(k) || []), r.calificativ]);
  }

  const coloane = [
    'Nr.', 'Cod elev', 'Nume', 'Prenume', 'Gen', 'Clasa', 'Perioada',
    'Zile cu activitate', 'Jocuri la clasă', 'Teme rezolvate', 'Teste rezolvate', 'Lecții animate terminate', 'Minute în aplicație (acasă)',
    'Exerciții rezolvate', 'Răspunsuri corecte', '% corecte',
    ...materii.flatMap((m) => [`${NUME[m] || m}: exerciții`, `${NUME[m] || m}: % corecte`]),
    ...materiiCal.map((m) => `Calificativ ${NUME[m] || m}`),
    'Prima zi activă', 'Ultima zi activă',
  ];
  const randuri = elevi.map((s, i) => {
    const t = totaluri.get(s.id) || { n: 0, ok: 0 };
    const z = [...zile.get(s.id)].filter(Boolean).sort();
    return [
      i + 1, s.id, s.last_name, s.first_name, s.gender, cls.name || '', per.nume,
      z.length, jocuri.get(s.id)?.n || 0, teme.get(s.id)?.teme || 0, teme.get(s.id)?.teste || 0, lectii.get(s.id)?.n || 0, Math.round((minute.get(s.id)?.sec || 0) / 60),
      t.n, t.ok, procent(t.ok, t.n),
      ...materii.flatMap((m) => {
        const r = peMaterie.get(`${s.id}:${m}`);
        return [r?.n || 0, r ? procent(r.ok, r.n) : ''];
      }),
      ...materiiCal.map((m) => (calificative.get(`${s.id}:${m}`) || []).join(', ')),
      z[0] || '', z.at(-1) || '',
    ];
  });
  return { perioada: per, perioade: P.lista, coloane, randuri };
}

const { csv } = require('./csv'); // celulele care încep cu = + - @ nu devin formule în Excel

module.exports = { exportElevi, csv };

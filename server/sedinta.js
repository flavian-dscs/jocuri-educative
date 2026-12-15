'use strict';
// Fișa copilului pentru ședința cu părinții: ce a lucrat, cum îi merge la fiecare materie,
// ce știe bine, unde mai are nevoie de ajutor și steluțele primite. Doar cifre despre copilul respectiv.
const { one, all } = require('./db');
const answers = require('./answers');
const stele = require('./stele');
const { withProgress, className } = require('./domain');

const procent = (ok, n) => (n ? Math.round((100 * ok) / n) : 0);

function fisa(s, cls, zile) {
  const deLa = one("SELECT datetime('now', ?) AS d", `-${zile} days`).d;
  const materii = all(
    `SELECT subject, COUNT(*) AS total, COALESCE(SUM(correct), 0) AS ok FROM answers
     WHERE student_id = ? AND created_at >= ? GROUP BY subject ORDER BY total DESC`,
    s.id, deLa,
  ).map((m) => ({ ...m, procent: procent(m.ok, m.total) }));
  const jocuri = one(
    `SELECT COUNT(*) AS jocuri, COALESCE(SUM(gr.won), 0) AS castigate FROM game_results gr JOIN game_sessions gs ON gs.id = gr.session_id
     WHERE gr.student_id = ? AND gs.started_at >= ?`,
    s.id, deLa,
  );
  const teme = cls
    ? one(
        `SELECT COUNT(*) AS date, COUNT(hr.student_id) AS facute, COALESCE(ROUND(AVG(CASE WHEN hr.total > 0 THEN 100.0 * hr.best_correct / hr.total END)), 0) AS procent
         FROM homework h LEFT JOIN homework_results hr ON hr.homework_id = h.id AND hr.student_id = ?
         WHERE h.class_id = ? AND h.created_at >= ?`,
        s.id, cls.id, deLa,
      )
    : { date: 0, facute: 0, procent: 0 };
  const zileActive = one("SELECT COUNT(DISTINCT date(created_at)) AS n FROM answers WHERE student_id = ? AND created_at >= ?", s.id, deLa).n;
  const p = withProgress(s);
  return {
    elev: { id: s.id, first_name: s.first_name, last_name: s.last_name, gender: s.gender, level: p.level, xp: s.xp },
    zile,
    de_la: deLa.slice(0, 10),
    materii,
    invatare: answers.profilElev(s.id, zile),
    stele: stele.elev(s.id, { deLa }),
    jocuri,
    teme,
    zile_active: zileActive,
  };
}

function antet(cls) {
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  return { scoala: org?.name || '', clasa: className(cls), grade: cls.grade, invatator: inv?.name || '' };
}

module.exports = { fisa, antet };

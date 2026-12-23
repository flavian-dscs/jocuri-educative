'use strict';
// Statistici de utilizare, pentru platformă (toate școlile) sau pentru o singură școală.
const { one, all } = require('./db');

function lastDays(n) {
  const days = [];
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) days.push(new Date(d.getTime() - i * 864e5).toISOString().slice(0, 10));
  return days;
}

/** Utilizarea pe ultimele `days` zile. orgId null = toată platforma. */
function usage(orgId = null, days = 30) {
  const since = lastDays(days)[0];
  const where = orgId == null ? '' : 'AND gs.org_id = ?';
  const p = orgId == null ? [since] : [since, orgId];

  const perDayRows = all(
    `SELECT date(gs.started_at) AS day, COUNT(DISTINCT gs.id) AS sessions, COUNT(gr.id) AS duels
     FROM game_sessions gs LEFT JOIN game_results gr ON gr.session_id = gs.id
     WHERE date(gs.started_at) >= ? ${where}
     GROUP BY day`,
    ...p,
  );
  const byDay = new Map(perDayRows.map((r) => [r.day, r]));
  const perDay = lastDays(days).map((day) => ({
    day,
    sessions: byDay.get(day)?.sessions || 0,
    // fiecare duel are două rânduri în game_results (câte unul pentru fiecare elev)
    duels: Math.round((byDay.get(day)?.duels || 0) / 2),
  }));

  const totals = one(
    `SELECT COUNT(DISTINCT gs.id) AS sessions,
            COUNT(DISTINCT gs.user_id) AS teachers,
            COUNT(DISTINCT gs.class_id) AS classes,
            COUNT(DISTINCT gr.student_id) AS students,
            COUNT(gr.id) AS results,
            COALESCE(SUM(gr.correct), 0) AS correct
     FROM game_sessions gs LEFT JOIN game_results gr ON gr.session_id = gs.id
     WHERE date(gs.started_at) >= ? ${where}`,
    ...p,
  );

  const perGame = all(
    `SELECT gs.game_id, COUNT(*) AS sessions FROM game_sessions gs
     WHERE date(gs.started_at) >= ? ${where} GROUP BY gs.game_id ORDER BY sessions DESC`,
    ...p,
  );

  return {
    days,
    perDay,
    totals: { ...totals, duels: Math.round(totals.results / 2), activeDays: perDay.filter((d) => d.sessions).length },
    perGame,
  };
}

/** Numărători de bază pentru o școală. */
function orgCounts(orgId) {
  return one(
    `SELECT
       (SELECT COUNT(*) FROM students WHERE org_id = ? AND active = 1) AS students,
       (SELECT COUNT(*) FROM org_members WHERE org_id = ? AND active = 1 AND role IN ('director','profesor')) AS teachers,
       (SELECT COUNT(*) FROM classes WHERE org_id = ? AND active = 1) AS classes,
       (SELECT MAX(started_at) FROM game_sessions WHERE org_id = ?) AS last_session_at`,
    orgId,
    orgId,
    orgId,
    orgId,
  );
}

module.exports = { usage, orgCounts, lastDays };

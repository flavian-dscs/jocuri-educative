'use strict';
// Clase, elevi, sesiuni de joc și recompense.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const {
  HttpError,
  requireUser,
  classRights,
  getClassOr404,
  requireClassAccess,
  requireClassManage,
  requireOrgAdmin,
  isOrgAdmin,
} = require('../auth');
const {
  className,
  homeroomTitle,
  licenseState,
  withProgress,
  progress,
  duelReward,
  classReward,
  makeStudentUsername,
  displayNames,
} = require('../domain');
const { GAMES, getGame } = require('../games');
const { str, int, oneOf, bool } = require('../validate');
const answers = require('../answers');

const router = express.Router();
router.use(requireUser);

function classStudents(classId) {
  return all(
    'SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name',
    classId,
  ).map(withProgress);
}

function requireLicense(orgId, what = 'Licența școlii nu este activă.') {
  const state = licenseState(orgId);
  if (!state.license || !['activa', 'expira_curand'].includes(state.status)) throw new HttpError(402, what);
  return state;
}

function studentFields(body) {
  return {
    first_name: str(body.first_name, 'Prenume', { max: 60 }),
    last_name: str(body.last_name, 'Nume', { max: 60 }),
    gender: oneOf(body.gender, 'Fată / băiat', ['F', 'M']),
  };
}

// ---------- Clasă ----------
router.get('/classes/:id', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const homeroom = cls.homeroom_user_id ? one('SELECT id, name, email FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  const teachers = all(
    `SELECT u.id, u.name, u.email, ct.subject FROM class_teachers ct JOIN users u ON u.id = ct.user_id
     WHERE ct.class_id = ? ORDER BY u.name`,
    cls.id,
  );
  // 🧩 cine are profil de sprijin (doar profesorii clasei văd pagina aceasta): semnul de pe elev și „Fără grabă” la jocuri
  const sprijin = require('../sprijin').pentruClasa(cls.id);
  const students = classStudents(cls.id).map((s) => ({ ...s, sprijin: sprijin.get(s.id) || null }));
  const sessions = all(
    `SELECT gs.*, u.name AS teacher_name, (SELECT COUNT(*) FROM game_results gr WHERE gr.session_id = gs.id) / 2 AS duels
     FROM game_sessions gs LEFT JOIN users u ON u.id = gs.user_id
     WHERE gs.class_id = ? ORDER BY gs.id DESC LIMIT 8`,
    cls.id,
  ).map((s) => ({ ...s, game_title: getGame(s.game_id)?.title || s.game_id }));
  res.json({
    class: { ...cls, name: className(cls), homeroom_title: homeroomTitle(cls.grade) },
    org: one('SELECT id, name FROM organizations WHERE id = ?', cls.org_id),
    rights: classRights(req.user, cls),
    isOrgAdmin: isOrgAdmin(req.user, cls.org_id),
    homeroom,
    teachers,
    students,
    sessions,
    license: licenseState(cls.org_id),
  });
});

router.put('/classes/:id', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireOrgAdmin(req.user, cls.org_id);
  const body = req.body || {};
  const grade = 'grade' in body ? int(body.grade, 'Clasa', { min: 0, max: 12 }) : cls.grade;
  const letter = 'letter' in body ? (str(body.letter, 'Litera', { required: false, max: 10 }) || '').toUpperCase() : cls.letter;
  const schoolYear = 'school_year' in body ? str(body.school_year, 'An școlar', { max: 9 }) : cls.school_year;
  let homeroom = cls.homeroom_user_id;
  if ('homeroom_user_id' in body) {
    homeroom = body.homeroom_user_id ? Number(body.homeroom_user_id) : null;
    if (homeroom && !one("SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1 AND role IN ('director','profesor')", cls.org_id, homeroom)) {
      throw new HttpError(400, 'Profesorul ales nu face parte din școală.');
    }
  }
  const active = 'active' in body ? (bool(body.active) ? 1 : 0) : cls.active;
  run(
    'UPDATE classes SET grade = ?, letter = ?, school_year = ?, homeroom_user_id = ?, active = ? WHERE id = ?',
    grade,
    letter,
    schoolYear,
    homeroom,
    active,
    cls.id,
  );
  log(req.user.id, cls.org_id, active ? 'clasă modificată' : 'clasă arhivată', { clasa: className({ grade, letter }) });
  res.json({ ok: true });
});

// ---------- Profesorii clasei ----------
router.post('/classes/:id/teachers', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassManage(req.user, cls);
  const userId = int(req.body?.user_id, 'Profesor', { min: 1 });
  const subject = str(req.body?.subject, 'Materia', { required: false, max: 60 }) || '';
  const member = one(
    `SELECT u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.user_id = ? AND m.active = 1 AND m.role IN ('director','profesor')`,
    cls.org_id,
    userId,
  );
  if (!member) throw new HttpError(400, 'Profesorul nu face parte din școală.');
  run(
    `INSERT INTO class_teachers (class_id, user_id, subject) VALUES (?, ?, ?)
     ON CONFLICT (class_id, user_id) DO UPDATE SET subject = excluded.subject`,
    cls.id,
    userId,
    subject,
  );
  log(req.user.id, cls.org_id, 'profesor alocat la clasă', { clasa: className(cls), profesor: member.name, materia: subject });
  res.status(201).json({ ok: true });
});

router.delete('/classes/:id/teachers/:userId', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassManage(req.user, cls);
  run('DELETE FROM class_teachers WHERE class_id = ? AND user_id = ?', cls.id, Number(req.params.userId));
  log(req.user.id, cls.org_id, 'profesor scos de la clasă', { clasa: className(cls) });
  res.json({ ok: true });
});

// ---------- Elevi ----------
router.post('/classes/:id/students', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassManage(req.user, cls);
  const list = Array.isArray(req.body?.students) ? req.body.students : [req.body || {}];
  if (!list.length || list.length > 60) throw new HttpError(400, 'Puteți adăuga între 1 și 60 de elevi odată.');
  const fields = list.map((s, i) => {
    try {
      return studentFields(s);
    } catch (e) {
      throw new HttpError(400, list.length > 1 ? `Rândul ${i + 1}: ${e.message}` : e.message);
    }
  });
  const { license } = requireLicense(cls.org_id, 'Licența școlii nu este activă, așa că nu se pot adăuga elevi.');
  const used = one('SELECT COUNT(*) AS n FROM students WHERE org_id = ? AND active = 1', cls.org_id).n;
  if (used + fields.length > license.max_students) {
    throw new HttpError(
      409,
      `Licența permite ${license.max_students} elevi, iar școala are deja ${used}. Mai puteți adăuga ${Math.max(0, license.max_students - used)}.`,
    );
  }
  const created = tx(() =>
    fields.map((f) => {
      const username = makeStudentUsername(f.first_name, f.last_name);
      const r = run(
        `INSERT INTO students (org_id, class_id, first_name, last_name, gender, username, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        cls.org_id,
        cls.id,
        f.first_name,
        f.last_name,
        f.gender,
        username,
        req.user.id,
      );
      return withProgress(one('SELECT * FROM students WHERE id = ?', Number(r.lastInsertRowid)));
    }),
  );
  log(req.user.id, cls.org_id, 'elevi adăugați', { clasa: className(cls), numar: created.length });
  res.status(201).json({ students: created });
});

function getStudent(id) {
  const s = one('SELECT * FROM students WHERE id = ?', Number(id));
  if (!s) throw new HttpError(404, 'Elevul nu există.');
  return s;
}

router.get('/students/:id', (req, res) => {
  const s = getStudent(req.params.id);
  const cls = s.class_id ? getClassOr404(s.class_id) : null;
  if (cls) requireClassAccess(req.user, cls);
  else requireOrgAdmin(req.user, s.org_id);
  const history = all(
    `SELECT gr.*, gs.game_id, gs.started_at FROM game_results gr JOIN game_sessions gs ON gs.id = gr.session_id
     WHERE gr.student_id = ? ORDER BY gr.id DESC LIMIT 30`,
    s.id,
  ).map((h) => ({ ...h, game_title: getGame(h.game_id)?.title || h.game_id, game_mode: getGame(h.game_id)?.mode || 'duel' }));
  const totals = one(
    'SELECT COUNT(*) AS duels, COALESCE(SUM(won), 0) AS wins, COALESCE(SUM(correct), 0) AS correct FROM game_results WHERE student_id = ?',
    s.id,
  );
  const place = cls
    ? one('SELECT COUNT(*) + 1 AS n FROM students WHERE class_id = ? AND active = 1 AND xp > ?', cls.id, s.xp).n
    : null;
  res.json({
    student: withProgress(s),
    invatare: answers.profilElev(s.id),
    stele: require('../stele').elev(s.id),
    class: cls ? { id: cls.id, name: className(cls), grade: cls.grade } : null,
    rights: cls ? classRights(req.user, cls) : { manage: true, access: true },
    history,
    totals,
    place,
  });
});

router.put('/students/:id', (req, res) => {
  const s = getStudent(req.params.id);
  const cls = s.class_id ? getClassOr404(s.class_id) : null;
  if (cls) requireClassManage(req.user, cls);
  else requireOrgAdmin(req.user, s.org_id);
  const f = studentFields({ ...s, ...req.body });
  let classId = s.class_id;
  if ('class_id' in (req.body || {}) && Number(req.body.class_id) !== s.class_id) {
    // mutarea în altă clasă: doar directorul
    requireOrgAdmin(req.user, s.org_id);
    const target = getClassOr404(req.body.class_id);
    if (target.org_id !== s.org_id) throw new HttpError(400, 'Clasa aleasă este din altă școală.');
    classId = target.id;
  }
  run(
    'UPDATE students SET first_name = ?, last_name = ?, gender = ?, class_id = ? WHERE id = ?',
    f.first_name,
    f.last_name,
    f.gender,
    classId,
    s.id,
  );
  log(req.user.id, s.org_id, 'elev modificat', { elev: `${f.first_name} ${f.last_name}` });
  res.json({ student: withProgress(one('SELECT * FROM students WHERE id = ?', s.id)) });
});

router.delete('/students/:id', (req, res) => {
  const s = getStudent(req.params.id);
  const cls = s.class_id ? getClassOr404(s.class_id) : null;
  if (cls) requireClassManage(req.user, cls);
  else requireOrgAdmin(req.user, s.org_id);
  run('UPDATE students SET active = 0 WHERE id = ?', s.id);
  require('../sprijin').sterge(s.id); // 🧩 profilul de sprijin nu mai e nevoie să rămână
  log(req.user.id, s.org_id, 'elev scos din clasă', { elev: `${s.first_name} ${s.last_name}` });
  res.json({ ok: true });
});

// ---------- Raportul clasei: ce le e greu elevilor ----------
router.get('/classes/:id/report', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const days = [7, 30, 90, 0].includes(Number(req.query.zile)) ? Number(req.query.zile) : 30;
  const r = answers.dinMemorie(cls.id, `raport:${days}`, () => answers.raport(cls.id, days));
  const names = new Map(classStudents(cls.id).map((s) => [s.id, s]));
  r.elevi = r.elevi
    .filter((e) => names.has(e.student_id))
    .map((e) => {
      const s = names.get(e.student_id);
      return { ...e, first_name: s.first_name, last_name: s.last_name, gender: s.gender, level: s.level };
    })
    .sort((a, b) => a.procent - b.procent);
  res.json({ class: { id: cls.id, name: className(cls), grade: cls.grade }, ...r });
});

// ---------- Jocuri ----------
const favorite = (userId) => {
  try {
    const ids = JSON.parse(one('SELECT jocuri_favorite FROM users WHERE id = ?', userId)?.jocuri_favorite || '[]');
    return Array.isArray(ids) ? ids.filter((id) => getGame(id)) : [];
  } catch {
    return [];
  }
};
router.get('/games', (req, res) => res.json({ games: GAMES, favorite: favorite(req.user.id) }));

// Pune / scoate un joc de la favorite (inimioara de pe pagina Jocuri).
router.put('/games/:id/favorit', (req, res) => {
  const game = getGame(req.params.id);
  if (!game) throw new HttpError(404, 'Jocul nu există.');
  const pune = bool(req.body?.favorit);
  const ids = favorite(req.user.id).filter((id) => id !== game.id);
  if (pune) ids.push(game.id);
  run('UPDATE users SET jocuri_favorite = ? WHERE id = ?', JSON.stringify(ids), req.user.id);
  res.json({ favorite: ids });
});

router.post('/classes/:id/sessions', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const game = getGame(req.body?.game_id);
  if (!game) throw new HttpError(400, 'Jocul nu există.');
  requireLicense(cls.org_id, 'Licența școlii nu este activă, așa că jocurile nu pot fi pornite.');
  const students = classStudents(cls.id);
  if (students.length < 2) throw new HttpError(400, 'Clasa are nevoie de cel puțin 2 elevi ca să joace.');
  const r = run(
    'INSERT INTO game_sessions (org_id, class_id, user_id, game_id) VALUES (?, ?, ?, ?)',
    cls.org_id,
    cls.id,
    req.user.id,
    game.id,
  );
  const names = displayNames(students);
  const reluari = answers.deReluat(cls.id);
  log(req.user.id, cls.org_id, 'joc pornit', { joc: game.title, clasa: className(cls) });
  res.status(201).json({
    session: { id: Number(r.lastInsertRowid), game_id: game.id },
    game,
    class: { id: cls.id, name: className(cls), grade: cls.grade },
    players: students.map((s) => ({
      id: s.id,
      name: names.get(s.id),
      gender: s.gender,
      level: s.level,
      xp: s.xp,
      coins: s.coins,
      // întrebările greșite recent: revin în joc, ca elevul să le fixeze
      reluari: reluari.get(s.id) || [],
    })),
  });
});

function getOwnSession(req) {
  const gs = one('SELECT * FROM game_sessions WHERE id = ?', Number(req.params.id));
  if (!gs) throw new HttpError(404, 'Sesiunea de joc nu există.');
  if (gs.user_id !== req.user.id && !req.user.is_superadmin) throw new HttpError(403, 'Sesiunea aparține altui profesor.');
  return gs;
}

/** Rezultatul unui duel: {left:{student_id, correct}, right:{student_id, correct}, winner:'left'|'right'|'egal'} */
router.post('/sessions/:id/results', (req, res) => {
  const gs = getOwnSession(req);
  if (gs.ended_at) throw new HttpError(409, 'Sesiunea de joc s-a încheiat.');
  const count = one('SELECT COUNT(*) AS n FROM game_results WHERE session_id = ?', gs.id).n;
  if (count >= 400) throw new HttpError(429, 'S-au înregistrat prea multe dueluri în această sesiune.');
  const body = req.body || {};
  const winner = oneOf(body.winner, 'Câștigător', ['left', 'right', 'egal']);
  const sides = ['left', 'right'].map((side) => {
    const studentId = int(body[side]?.student_id, 'Elev', { min: 1 });
    const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', studentId, gs.class_id);
    if (!s) throw new HttpError(400, 'Elevul nu face parte din clasă.');
    return { side, student: s, reward: duelReward({ correct: body[side]?.correct, won: side === winner }) };
  });
  if (sides[0].student.id === sides[1].student.id) throw new HttpError(400, 'Același elev nu poate juca de ambele părți.');

  const out = tx(() =>
    sides.map(({ side, student, reward }) => {
      run(
        'INSERT INTO game_results (session_id, student_id, correct, won, xp, coins) VALUES (?, ?, ?, ?, ?, ?)',
        gs.id,
        student.id,
        reward.correct,
        reward.won,
        reward.xp,
        reward.coins,
      );
      run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, student.id);
      answers.salveaza({ orgId: gs.org_id, classId: gs.class_id, studentId: student.id, sessionId: gs.id }, body[side]?.answers);
      const before = progress(student.xp);
      const after = progress(student.xp + reward.xp);
      return {
        side,
        student_id: student.id,
        name: `${student.first_name} ${student.last_name}`,
        gender: student.gender,
        ...reward,
        coinsTotal: student.coins + reward.coins,
        before,
        after,
        levelUp: after.level > before.level,
      };
    }),
  );
  res.status(201).json({ results: out });
});

/** Joc cu toată clasa: recompensă de participare pentru elevii prezenți, o singură dată pe sesiune. */
router.post('/sessions/:id/class-reward', (req, res) => {
  const gs = getOwnSession(req);
  if (gs.ended_at) throw new HttpError(409, 'Sesiunea de joc s-a încheiat.');
  if (getGame(gs.game_id)?.mode !== 'clasa') throw new HttpError(400, 'Acest joc se joacă în dueluri.');
  if (one('SELECT COUNT(*) AS n FROM game_results WHERE session_id = ?', gs.id).n > 0) throw new HttpError(409, 'Recompensele pentru acest joc au fost deja date.');
  const body = req.body || {};
  const ids = [...new Set((Array.isArray(body.student_ids) ? body.student_ids : []).map(Number).filter((x) => Number.isInteger(x) && x > 0))];
  if (!ids.length || ids.length > 60) throw new HttpError(400, 'Alegeți elevii prezenți.');
  const reward = classReward({ rounds: body.rounds });
  if (!reward.xp) throw new HttpError(400, 'Nu s-a jucat nicio rundă.');
  const students = ids.map((id) => {
    const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', id, gs.class_id);
    if (!s) throw new HttpError(400, 'Elevul nu face parte din clasă.');
    return s;
  });
  answers.salveaza({ orgId: gs.org_id, classId: gs.class_id, sessionId: gs.id }, body.answers);
  const out = tx(() =>
    students.map((student) => {
      run('INSERT INTO game_results (session_id, student_id, correct, won, xp, coins) VALUES (?, ?, 0, 0, ?, ?)', gs.id, student.id, reward.xp, reward.coins);
      run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, student.id);
      const before = progress(student.xp);
      const after = progress(student.xp + reward.xp);
      return { student_id: student.id, name: `${student.first_name} ${student.last_name}`, gender: student.gender, ...reward, won: false, before, after, levelUp: after.level > before.level };
    }),
  );
  res.status(201).json({ results: out });
});

// ---------- poveștile citite cu clasa: răspunsurile la întrebări (hrănesc și mascota) ----------
router.post('/classes/:id/poveste', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const titlu = str(req.body?.titlu, 'Titlul', { max: 80 });
  const topic = `Lectură: ${titlu}`;
  // o singură dată pe zi pentru aceeași poveste (recitirea nu mai adaugă răspunsuri)
  if (one("SELECT 1 AS x FROM answers WHERE class_id = ? AND topic = ? AND created_at >= date('now')", cls.id, topic)) return res.json({ salvat: false, mascota: require('../mascota').stare(cls.id) });
  const lista = (Array.isArray(req.body?.raspunsuri) ? req.body.raspunsuri : []).slice(0, 8).map((a) => ({ subject: 'romana', topic, prompt: a?.prompt, answer: a?.answer, correct: a?.correct === true }));
  answers.salveaza({ orgId: cls.org_id, classId: cls.id }, lista);
  res.json({ salvat: true, mascota: require('../mascota').stare(cls.id) });
});

// ---------- 🏆 clasamentul clasei: îl pornește sau îl oprește învățătorul (dirigintele) sau directorul ----------
router.put('/classes/:id/clasament', (req, res) => {
  const cls = getClassOr404(req.params.id);
  if (!classRights(req.user, cls).manage) throw new HttpError(403, 'Doar învățătorul clasei și directorul pot porni sau opri clasamentul.');
  const activ = bool(req.body?.activ) ? 1 : 0;
  run('UPDATE classes SET clasament = ? WHERE id = ?', activ, cls.id);
  log(req.user.id, cls.org_id, activ ? 'clasament pornit' : 'clasament oprit', { clasa: className(cls) });
  res.json({ ok: true, clasament: !!activ });
});

// ---------- mascota clasei ----------
router.get('/classes/:id/mascota', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  res.json(require('../mascota').stare(cls.id));
});
router.put('/classes/:id/mascota', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const m = require('../mascota').alege(cls.id, { specie: req.body?.specie, nume: req.body?.nume });
  log(req.user.id, cls.org_id, 'mascota clasei aleasă', { clasa: cls.name, specie: m.specie, nume: m.nume });
  res.json(m);
});

router.post('/sessions/:id/end', (req, res) => {
  const gs = getOwnSession(req);
  if (!gs.ended_at) run("UPDATE game_sessions SET ended_at = datetime('now') WHERE id = ?", gs.id);
  const summary = all(
    `SELECT s.id, s.first_name, s.last_name, s.gender, s.xp, s.coins,
       SUM(gr.xp) AS xp_gained, SUM(gr.coins) AS coins_gained, SUM(gr.won) AS wins, COUNT(gr.id) AS duels
     FROM game_results gr JOIN students s ON s.id = gr.student_id
     WHERE gr.session_id = ? GROUP BY s.id ORDER BY xp_gained DESC`,
    gs.id,
  ).map(withProgress);
  res.json({ summary, mascota: gs.class_id ? require('../mascota').dupaJoc(gs.class_id, gs.id) : null });
});

module.exports = router;

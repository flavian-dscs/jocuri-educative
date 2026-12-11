'use strict';
// Temele pentru acasă (link/cod pentru elevi) și pagina părinților (link secret per elev).
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { className, licenseState, withProgress, progress, displayNames } = require('../domain');
const { str, int, oneOf, date } = require('../validate');
const { SUBJECTS, rowOut } = require('../questions');
const answers = require('../answers');
const { getGame } = require('../games');
const S = require('../stickers');

const LECTIE = /^[1-4]-[a-z]+-[a-z0-9-]{1,60}$/;
const MATERII = Object.keys(SUBJECTS);
const MAX_INCERCARI = 20;
// fără litere care se confundă (0/O, 1/I/L)
const ALFABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function codNou() {
  for (;;) {
    const bytes = crypto.randomBytes(7);
    const cod = [...bytes].map((b) => ALFABET[b % ALFABET.length]).join('');
    if (!one('SELECT 1 FROM homework WHERE code = ?', cod)) return cod;
  }
}
const azi = () => new Date().toISOString().slice(0, 10);
const licentaOk = (orgId) => ['activa', 'expira_curand'].includes(licenseState(orgId).status);

/** XP și bănuți pentru tema făcută (doar prima dată). */
function recompensaTema(correct) {
  const c = Math.max(0, Math.min(30, Number(correct) || 0));
  return { xp: 15 + 5 * c, coins: 2 + Math.floor(c / 2) };
}

function temaOut(h) {
  return {
    id: h.id,
    code: h.code,
    title: h.title,
    grade: h.grade,
    lessons: JSON.parse(h.lessons),
    subjects: JSON.parse(h.subjects),
    level: h.level,
    count: h.count,
    due_on: h.due_on,
    active: !!h.active,
    created_at: h.created_at,
    closed: !h.active || (h.due_on && h.due_on < azi()),
  };
}

function getTema(id) {
  const h = one('SELECT * FROM homework WHERE id = ?', Number(id));
  if (!h) throw new HttpError(404, 'Tema nu există.');
  return h;
}

// ---------- pentru profesori ----------
const prof = express.Router();
prof.use(requireUser);

prof.get('/classes/:id/homework', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const elevi = one('SELECT COUNT(*) AS n FROM students WHERE class_id = ? AND active = 1', cls.id).n;
  const rows = all(
    `SELECT h.*, u.name AS author, (SELECT COUNT(*) FROM homework_results r JOIN students s ON s.id = r.student_id AND s.active = 1 AND s.class_id = h.class_id WHERE r.homework_id = h.id) AS done,
       (SELECT ROUND(AVG(100.0 * r.best_correct / MAX(1, r.total))) FROM homework_results r WHERE r.homework_id = h.id) AS procent
     FROM homework h LEFT JOIN users u ON u.id = h.created_by WHERE h.class_id = ? ORDER BY h.id DESC LIMIT 50`,
    cls.id,
  ).map((h) => ({ ...temaOut(h), author: h.author, done: h.done, procent: h.procent ?? null }));
  res.json({ homework: rows, students: elevi });
});

prof.post('/classes/:id/homework', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  const b = req.body || {};
  const lessons = [...new Set(Array.isArray(b.lessons) ? b.lessons.map(String) : [])];
  if (lessons.length > 12 || lessons.some((l) => !LECTIE.test(l))) throw new HttpError(400, 'Lecțiile alese nu sunt valide.');
  const subjects = [...new Set(Array.isArray(b.subjects) ? b.subjects.map(String) : [])];
  if (subjects.some((s) => !MATERII.includes(s))) throw new HttpError(400, 'Materiile alese nu sunt valide.');
  if (!lessons.length && !subjects.length) throw new HttpError(400, 'Alege cel puțin o lecție sau o materie.');
  const grade = cls.grade >= 1 && cls.grade <= 4 ? cls.grade : int(b.grade, 'Clasa', { min: 1, max: 4 });
  const count = oneOf(Number(b.count) || 10, 'Numărul de întrebări', [5, 10, 15, 20]);
  const level = oneOf(b.level || 'normal', 'Nivelul', ['normal', 'recapitulare']);
  const due = b.due_on ? date(b.due_on, 'Termen') : null;
  if (due && due < azi()) throw new HttpError(400, 'Termenul nu poate fi în trecut.');
  const title = str(b.title, 'Titlul temei', { max: 80 });
  if (one('SELECT COUNT(*) AS n FROM homework WHERE class_id = ? AND active = 1', cls.id).n >= 30) throw new HttpError(409, 'Clasa are deja 30 de teme deschise. Închide-le pe cele vechi.');
  const code = codNou();
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, due_on) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    cls.org_id,
    cls.id,
    req.user.id,
    code,
    title,
    grade,
    JSON.stringify(lessons),
    JSON.stringify(subjects),
    level,
    count,
    due,
  );
  log(req.user.id, cls.org_id, 'temă creată', { tema: title, clasa: className(cls) });
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

prof.get('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  const rez = new Map(all('SELECT * FROM homework_results WHERE homework_id = ?', h.id).map((r) => [r.student_id, r]));
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id).map(withProgress);
  const grele = all(
    `SELECT prompt, answer, COUNT(*) AS total, SUM(1 - correct) AS gresite FROM answers WHERE homework_id = ?
     GROUP BY cheie HAVING gresite >= 1 ORDER BY gresite DESC, total DESC LIMIT 8`,
    h.id,
  );
  res.json({
    homework: temaOut(h),
    class: { id: cls.id, name: className(cls) },
    students: elevi.map((s) => ({ ...s, result: rez.get(s.id) || null })),
    grele,
  });
});

prof.put('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  const b = req.body || {};
  const active = b.active === undefined ? h.active : b.active ? 1 : 0;
  const due = b.due_on === undefined ? h.due_on : b.due_on ? date(b.due_on, 'Termen') : null;
  run('UPDATE homework SET active = ?, due_on = ? WHERE id = ?', active, due, h.id);
  res.json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', h.id)) });
});

prof.delete('/homework/:id', (req, res) => {
  const h = getTema(req.params.id);
  const cls = getClassOr404(h.class_id);
  requireClassAccess(req.user, cls);
  if (h.created_by !== req.user.id) requireClassManage(req.user, cls);
  tx(() => {
    run('UPDATE answers SET homework_id = NULL WHERE homework_id = ?', h.id);
    run('DELETE FROM homework WHERE id = ?', h.id);
  });
  res.json({ ok: true });
});

/** Linkul pentru părinți: unul per elev, se poate schimba (linkul vechi nu mai merge). */
prof.post('/students/:id/parent-link', (req, res) => {
  const s = one('SELECT * FROM students WHERE id = ? AND active = 1', Number(req.params.id));
  if (!s || !s.class_id) throw new HttpError(404, 'Elevul nu există.');
  const cls = getClassOr404(s.class_id);
  requireClassAccess(req.user, cls);
  let token = s.parent_token;
  if (!token || req.body?.nou) {
    token = crypto.randomBytes(18).toString('base64url');
    run('UPDATE students SET parent_token = ? WHERE id = ?', token, s.id);
    log(req.user.id, cls.org_id, 'link pentru părinți', { elev: `${s.first_name} ${s.last_name}` });
  }
  res.json({ token, url: `/parinte/${token}` });
});

// ---------- public: elevii (tema) și părinții ----------
const pub = express.Router();

// limită simplă pe IP, ca un cod să nu poată fi ghicit încercând la nesfârșit
const incercari = new Map();
pub.use(['/tema', '/parinte'], (req, _res, next) => {
  const k = req.ip;
  const now = Date.now();
  const e = incercari.get(k);
  if (!e || now - e.t > 60_000) incercari.set(k, { t: now, n: 1 });
  else if (++e.n > 90) throw new HttpError(429, 'Prea multe cereri. Mai încearcă peste un minut.');
  if (incercari.size > 5000) incercari.clear();
  next();
});

function temaDupaCod(code) {
  const c = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const h = c.length >= 6 && c.length <= 10 ? one('SELECT * FROM homework WHERE code = ?', c) : null;
  if (!h) throw new HttpError(404, 'Nu am găsit tema. Verifică codul primit de la doamna învățătoare / domnul învățător.');
  return h;
}

pub.get('/tema/:code', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const cls = getClassOr404(h.class_id);
  const t = temaOut(h);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY first_name, last_name', cls.id);
  const nume = displayNames(elevi);
  const facut = new Set(all('SELECT student_id FROM homework_results WHERE homework_id = ?', h.id).map((r) => r.student_id));
  // întrebările profesorilor din școală, pentru lecțiile / materiile temei
  const prof = all('SELECT * FROM questions WHERE org_id = ? AND active = 1 AND grade = ?', cls.org_id, h.grade)
    .map(rowOut)
    .filter((q) => (t.lessons.length ? t.lessons.includes(q.lesson) : t.subjects.includes(q.subject)));
  res.json({
    homework: { code: t.code, title: t.title, grade: t.grade, lessons: t.lessons, subjects: t.subjects, level: t.level, count: t.count, due_on: t.due_on, closed: t.closed || !licentaOk(h.org_id) },
    class: { name: className(cls), school: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name },
    students: elevi.map((s) => ({ id: s.id, name: nume.get(s.id), gender: s.gender, level: progress(s.xp).level, done: facut.has(s.id) })),
    questions: prof,
  });
});

pub.post('/tema/:code/trimite', (req, res) => {
  const h = temaDupaCod(req.params.code);
  const t = temaOut(h);
  if (t.closed) throw new HttpError(409, 'Tema s-a închis.');
  if (!licentaOk(h.org_id)) throw new HttpError(402, 'Tema nu mai poate fi trimisă.');
  const b = req.body || {};
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(b.student_id), h.class_id);
  if (!s) throw new HttpError(400, 'Alege-ți numele din listă.');
  const lista = (Array.isArray(b.answers) ? b.answers : []).slice(0, h.count);
  const curate = answers.curata(lista);
  if (curate.length < Math.min(h.count, 3)) throw new HttpError(400, 'Răspunde la toate întrebările înainte să trimiți tema.');
  const correct = curate.filter((a) => a.correct).length;
  const total = curate.length;
  const vechi = one('SELECT * FROM homework_results WHERE homework_id = ? AND student_id = ?', h.id, s.id);
  if (vechi && vechi.attempts >= MAX_INCERCARI) throw new HttpError(429, 'Ai trimis tema de prea multe ori.');
  const prima = !vechi;
  const reward = prima ? recompensaTema(correct) : { xp: 0, coins: 0 };
  tx(() => {
    answers.salveaza({ orgId: h.org_id, classId: h.class_id, studentId: s.id, homeworkId: h.id }, lista);
    if (prima) {
      run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct, attempts, xp, coins) VALUES (?, ?, ?, ?, ?, 1, ?, ?)', h.id, s.id, correct, total, correct, reward.xp, reward.coins);
      run('UPDATE students SET xp = xp + ?, coins = coins + ? WHERE id = ?', reward.xp, reward.coins, s.id);
    } else {
      run(
        "UPDATE homework_results SET correct = ?, total = ?, best_correct = MAX(best_correct, ?), attempts = attempts + 1, last_at = datetime('now') WHERE homework_id = ? AND student_id = ?",
        correct,
        total,
        correct,
        h.id,
        s.id,
      );
    }
  });
  const before = progress(s.xp);
  const after = progress(s.xp + reward.xp);
  res.status(201).json({ correct, total, first: prima, ...reward, coinsTotal: s.coins + reward.coins, level: after.level, levelUp: after.level > before.level });
});

pub.get('/parinte/:token', (req, res) => {
  const token = String(req.params.token || '');
  const s = token.length >= 20 && token.length <= 40 ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', token) : null;
  if (!s) throw new HttpError(404, 'Linkul nu mai este valabil. Cere un link nou de la învățător.');
  const cls = s.class_id ? one('SELECT * FROM classes WHERE id = ?', s.class_id) : null;
  const elev = withProgress(s);
  const jocuri = all(
    `SELECT gs.game_id, gr.correct, gr.won, gr.xp, gr.coins, gr.created_at FROM game_results gr JOIN game_sessions gs ON gs.id = gr.session_id
     WHERE gr.student_id = ? ORDER BY gr.id DESC LIMIT 10`,
    s.id,
  ).map((r) => ({ ...r, game: getGame(r.game_id)?.title || r.game_id, mode: getGame(r.game_id)?.mode }));
  const teme = cls
    ? all(
        `SELECT h.*, r.best_correct, r.total AS r_total, r.first_at FROM homework h LEFT JOIN homework_results r ON r.homework_id = h.id AND r.student_id = ?
         WHERE h.class_id = ? ORDER BY h.id DESC LIMIT 8`,
        s.id,
        cls.id,
      ).map((h) => ({ ...temaOut(h), code: undefined, facuta: !!h.first_at, corecte: h.best_correct, total: h.r_total }))
    : [];
  const lipite = one('SELECT COUNT(*) AS n FROM student_stickers WHERE student_id = ? AND count > 0', s.id).n;
  res.json({
    student: { first_name: s.first_name, gender: s.gender, level: elev.level, rank: elev.rank, xp: s.xp, coins: s.coins, levelXp: elev.levelXp, levelSize: elev.levelSize },
    class: cls ? { name: className(cls), school: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name } : null,
    jocuri,
    teme,
    album: { lipite, total: S.ALL.length },
    invatare: answers.profilElev(s.id),
  });
});

module.exports = { prof, pub, recompensaTema };

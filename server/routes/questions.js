'use strict';
// Întrebările profesorilor: fiecare școală are banca ei, folosită în toate jocurile.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, requireOrgMember, isOrgAdmin, getClassOr404, requireClassAccess } = require('../auth');
const { SUBJECTS, KINDS, LEVELS, questionFields, parseImport, rowOut } = require('../questions');
const ai = require('../ai');

const router = express.Router();
router.use(requireUser);

const MAX_PER_ORG = 5000;

function getQuestion(req) {
  const q = one('SELECT * FROM questions WHERE id = ? AND active = 1', Number(req.params.id));
  if (!q) throw new HttpError(404, 'Întrebarea nu există.');
  requireOrgMember(req.user, q.org_id);
  if (q.created_by !== req.user.id && !isOrgAdmin(req.user, q.org_id)) throw new HttpError(403, 'Poți modifica doar întrebările adăugate de tine.');
  return q;
}

function insert(orgId, userId, q) {
  const r = run(
    `INSERT INTO questions (org_id, created_by, grade, subject, topic, kind, prompt, answer, wrong, visual, explanation, level, lesson)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    orgId, userId, q.grade, q.subject, q.topic, q.kind, q.prompt, q.answer, JSON.stringify(q.wrong), q.visual, q.explanation, q.level, q.lesson,
  );
  return Number(r.lastInsertRowid);
}

function checkLimit(orgId, extra) {
  const n = one('SELECT COUNT(*) AS n FROM questions WHERE org_id = ? AND active = 1', orgId).n;
  if (n + extra > MAX_PER_ORG) throw new HttpError(400, `Școala poate avea cel mult ${MAX_PER_ORG} întrebări proprii.`);
}

const listQuery = `SELECT q.*, u.name AS author FROM questions q LEFT JOIN users u ON u.id = q.created_by WHERE q.active = 1`;

router.get('/questions/meta', (_req, res) => res.json({ subjects: SUBJECTS, kinds: KINDS, levels: LEVELS, ai: ai.disponibil() }));

/** Ciorne generate cu AI: nu se salvează nimic până nu le alege profesorul. */
router.post('/orgs/:orgId/questions/ai', async (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const r = await ai.genereaza(req.body, { userId: req.user.id, orgId });
  log(req.user.id, orgId, 'întrebări generate cu AI', { numar: r.questions.length, materie: SUBJECTS[req.body.subject], clasa: Number(req.body.grade) });
  res.json(r);
});

/** Salvează mai multe întrebări deodată (de exemplu ciornele alese de la AI). */
router.post('/orgs/:orgId/questions/bulk', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const list = Array.isArray(req.body?.questions) ? req.body.questions : [];
  if (!list.length) throw new HttpError(400, 'Alege cel puțin o întrebare.');
  if (list.length > 50) throw new HttpError(400, 'Poți salva cel mult 50 de întrebări odată.');
  const qs = list.map((b, i) => {
    try {
      return questionFields(b || {});
    } catch (ex) {
      throw new HttpError(400, `Întrebarea ${i + 1}: ${ex.message}`);
    }
  });
  checkLimit(orgId, qs.length);
  tx(() => qs.forEach((q) => insert(orgId, req.user.id, q)));
  log(req.user.id, orgId, 'întrebări adăugate', { numar: qs.length });
  res.status(201).json({ saved: qs.length });
});

router.get('/orgs/:orgId/questions', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const where = ['q.org_id = ?'];
  const args = [orgId];
  if (req.query.grade) (where.push('q.grade = ?'), args.push(Number(req.query.grade)));
  if (req.query.subject) (where.push('q.subject = ?'), args.push(String(req.query.subject)));
  if (req.query.lesson) (where.push('q.lesson = ?'), args.push(String(req.query.lesson)));
  if (req.query.mine === '1') (where.push('q.created_by = ?'), args.push(req.user.id));
  if (req.query.q) (where.push('(q.prompt LIKE ? OR q.answer LIKE ?)'), args.push(`%${req.query.q}%`, `%${req.query.q}%`));
  const rows = all(`${listQuery} AND ${where.join(' AND ')} ORDER BY q.id DESC LIMIT 500`, ...args).map((r) => ({
    ...rowOut(r),
    can_edit: r.created_by === req.user.id || isOrgAdmin(req.user, orgId),
  }));
  const total = one('SELECT COUNT(*) AS n FROM questions WHERE org_id = ? AND active = 1', orgId).n;
  res.json({ questions: rows, total });
});

router.post('/orgs/:orgId/questions', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  checkLimit(orgId, 1);
  const q = questionFields(req.body || {});
  const id = insert(orgId, req.user.id, q);
  log(req.user.id, orgId, 'întrebare adăugată', { materie: SUBJECTS[q.subject], clasa: q.grade });
  res.status(201).json({ question: rowOut(one('SELECT * FROM questions WHERE id = ?', id)) });
});

router.post('/orgs/:orgId/questions/import', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const b = req.body || {};
  const list = parseImport(b.text, { grade: b.grade, subject: b.subject, topic: b.topic, level: b.level, kind: b.kind, lesson: b.lesson });
  checkLimit(orgId, list.length);
  tx(() => list.forEach((q) => insert(orgId, req.user.id, q)));
  log(req.user.id, orgId, 'întrebări importate', { numar: list.length });
  res.status(201).json({ imported: list.length });
});

router.put('/questions/:id', (req, res) => {
  const old = getQuestion(req);
  const q = questionFields({ ...rowOut(old), ...(req.body || {}) });
  run(
    `UPDATE questions SET grade = ?, subject = ?, topic = ?, kind = ?, prompt = ?, answer = ?, wrong = ?, visual = ?, explanation = ?, level = ?, lesson = ?, updated_at = datetime('now') WHERE id = ?`,
    q.grade, q.subject, q.topic, q.kind, q.prompt, q.answer, JSON.stringify(q.wrong), q.visual, q.explanation, q.level, q.lesson, old.id,
  );
  res.json({ question: rowOut(one('SELECT * FROM questions WHERE id = ?', old.id)) });
});

router.delete('/questions/:id', (req, res) => {
  const q = getQuestion(req);
  run('UPDATE questions SET active = 0 WHERE id = ?', q.id);
  res.json({ ok: true });
});

/** Întrebările școlii, pentru jocurile pornite cu o clasă. */
router.get('/classes/:id/questions', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const rows = all(
    'SELECT id, grade, subject, topic, kind, prompt, answer, wrong, visual, explanation, level, lesson FROM questions WHERE org_id = ? AND active = 1 ORDER BY id',
    cls.org_id,
  ).map(rowOut);
  res.json({ questions: rows });
});

module.exports = router;

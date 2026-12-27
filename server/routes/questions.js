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
  if (q.created_by !== req.user.id && !isOrgAdmin(req.user, q.org_id)) throw new HttpError(403, 'Puteți modifica doar întrebările adăugate de dumneavoastră.');
  return q;
}

function insert(orgId, userId, q, copiataDin = null) {
  const r = run(
    `INSERT INTO questions (org_id, created_by, grade, subject, topic, kind, prompt, answer, wrong, visual, explanation, level, lesson, copiata_din)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    orgId, userId, q.grade, q.subject, q.topic, q.kind, q.prompt, q.answer, JSON.stringify(q.wrong), q.visual, q.explanation, q.level, q.lesson, copiataDin,
  );
  return Number(r.lastInsertRowid);
}

function checkLimit(orgId, extra) {
  const n = one('SELECT COUNT(*) AS n FROM questions WHERE org_id = ? AND active = 1', orgId).n;
  if (n + extra > MAX_PER_ORG) throw new HttpError(400, `Școala poate avea cel mult ${MAX_PER_ORG} întrebări proprii.`);
}

const listQuery = `SELECT q.*, u.name AS author, (SELECT COUNT(*) FROM question_likes l WHERE l.question_id = q.id) AS likes FROM questions q LEFT JOIN users u ON u.id = q.created_by WHERE q.active = 1`;

// generarea cu AI e doar pentru administratorii platformei: școlile nu văd butoane AI (singura excepție: Raportul zilei)
router.get('/questions/meta', (req, res) => res.json({ subjects: SUBJECTS, kinds: KINDS, levels: LEVELS, ai: ai.disponibil() && !!req.user?.is_superadmin }));

/** Ciorne generate cu AI: nu se salvează nimic până nu le alege profesorul. */
router.post('/orgs/:orgId/questions/ai', async (req, res) => {
  const orgId = Number(req.params.orgId);
  if (!req.user?.is_superadmin) throw new HttpError(403, 'Doar administratorii platformei au acces aici.');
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
  if (!list.length) throw new HttpError(400, 'Alegeți cel puțin o întrebare.');
  if (list.length > 50) throw new HttpError(400, 'Puteți salva cel mult 50 de întrebări odată.');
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

// ---------- comunitatea învățătorilor: întrebări împărtășite, ❤️ și copiere în școala ta ----------
/** Autorul pentru comunitate: prenumele și inițiala numelui, plus școala. */
const autorScurt = (nume) => {
  const p = String(nume || '').trim().split(/\s+/);
  return p.length > 1 ? `${p[0]} ${p[p.length - 1][0]}.` : p[0] || 'Un învățător';
};

router.put('/questions/:id/impartasita', (req, res) => {
  const q = getQuestion(req);
  const da = req.body?.da === true;
  run(`UPDATE questions SET shared_at = ${da ? "datetime('now')" : 'NULL'} WHERE id = ?`, q.id);
  if (da) log(req.user.id, q.org_id, 'întrebare împărtășită cu comunitatea', { materie: SUBJECTS[q.subject], clasa: q.grade });
  res.json({ shared_at: one('SELECT shared_at FROM questions WHERE id = ?', q.id).shared_at });
});

router.get('/comunitate/intrebari', (req, res) => {
  const orgId = Number(req.query.orgId) || null;
  if (orgId) requireOrgMember(req.user, orgId);
  const where = ['q.active = 1', 'q.shared_at IS NOT NULL'];
  const args = [];
  if (req.query.grade) (where.push('q.grade = ?'), args.push(Number(req.query.grade)));
  if (req.query.subject) (where.push('q.subject = ?'), args.push(String(req.query.subject)));
  if (req.query.q) (where.push('(q.prompt LIKE ? OR q.answer LIKE ? OR q.topic LIKE ?)'), args.push(`%${req.query.q}%`, `%${req.query.q}%`, `%${req.query.q}%`));
  const ordine = req.query.ordine === 'noi' ? 'q.shared_at DESC' : 'likes DESC, copii DESC, q.shared_at DESC';
  const rows = all(
    `SELECT q.id, q.org_id, q.grade, q.subject, q.topic, q.kind, q.prompt, q.answer, q.wrong, q.visual, q.explanation, q.level, q.lesson, q.shared_at, q.created_by,
       u.name AS autor, o.name AS scoala,
       (SELECT COUNT(*) FROM question_likes l WHERE l.question_id = q.id) AS likes,
       (SELECT COUNT(*) FROM question_likes l WHERE l.question_id = q.id AND l.user_id = ?) AS imi_place,
       (SELECT COUNT(*) FROM questions c WHERE c.copiata_din = q.id AND c.active = 1) AS copii,
       (SELECT COUNT(*) FROM questions c WHERE c.copiata_din = q.id AND c.active = 1 AND c.org_id = ?) AS copiata
     FROM questions q LEFT JOIN users u ON u.id = q.created_by JOIN organizations o ON o.id = q.org_id
     WHERE ${where.join(' AND ')} ORDER BY ${ordine} LIMIT 200`,
    req.user.id, orgId || 0, ...args,
  ).map((r) => {
    const { autor, created_by, ...rest } = rowOut(r);
    return { ...rest, autor: autorScurt(autor), a_mea: created_by === req.user.id, poate_retrage: created_by === req.user.id || !!req.user.is_superadmin, din_scoala_mea: r.org_id === orgId, imi_place: !!r.imi_place, copiata: !!r.copiata };
  });
  res.json({ questions: rows, total: one('SELECT COUNT(*) AS n FROM questions WHERE active = 1 AND shared_at IS NOT NULL').n });
});

function intrebareImpartasita(id) {
  const q = one('SELECT * FROM questions WHERE id = ? AND active = 1 AND shared_at IS NOT NULL', Number(id));
  if (!q) throw new HttpError(404, 'Întrebarea nu mai este împărtășită.');
  return q;
}

/** Scoate întrebarea din comunitate: o poate face autorul sau un administrator al platformei. Rămâne în școala autorului. */
router.post('/comunitate/intrebari/:id/retrage', (req, res) => {
  const q = intrebareImpartasita(req.params.id);
  const autor = q.created_by === req.user.id;
  if (!autor && !req.user.is_superadmin) throw new HttpError(403, 'Doar cine a scris întrebarea sau un administrator o poate retrage.');
  run('UPDATE questions SET shared_at = NULL WHERE id = ?', q.id);
  log(req.user.id, q.org_id, autor ? 'întrebare retrasă din comunitate' : 'întrebare scoasă din comunitate de administrator', { materie: SUBJECTS[q.subject], clasa: q.grade, motiv: autor ? undefined : String(req.body?.motiv || '').slice(0, 200) || undefined });
  res.json({ ok: true });
});

router.post('/comunitate/intrebari/:id/inima', (req, res) => {
  const q = intrebareImpartasita(req.params.id);
  const are = one('SELECT 1 AS x FROM question_likes WHERE question_id = ? AND user_id = ?', q.id, req.user.id);
  if (are) run('DELETE FROM question_likes WHERE question_id = ? AND user_id = ?', q.id, req.user.id);
  else run('INSERT INTO question_likes (question_id, user_id) VALUES (?, ?)', q.id, req.user.id);
  res.json({ imi_place: !are, likes: one('SELECT COUNT(*) AS n FROM question_likes WHERE question_id = ?', q.id).n });
});

router.post('/comunitate/intrebari/:id/copiaza', (req, res) => {
  const q = intrebareImpartasita(req.params.id);
  const orgId = Number(req.body?.orgId);
  requireOrgMember(req.user, orgId);
  if (q.org_id === orgId) throw new HttpError(400, 'Întrebarea e deja în școala dumneavoastră.');
  if (one('SELECT 1 AS x FROM questions WHERE org_id = ? AND copiata_din = ? AND active = 1', orgId, q.id)) throw new HttpError(400, 'Ați adăugat-o deja în școala dumneavoastră.');
  checkLimit(orgId, 1);
  const id = insert(orgId, req.user.id, questionFields(rowOut(q)), q.id);
  log(req.user.id, orgId, 'întrebare luată din comunitate', { materie: SUBJECTS[q.subject], clasa: q.grade });
  res.status(201).json({ question: rowOut(one('SELECT * FROM questions WHERE id = ?', id)) });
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

'use strict';
// Evaluarea clasei: testele de unitate (create ca „teme” de tip test) și calificativele propuse / puse.
const express = require('express');
const { one, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, classRights } = require('../auth');
const { className } = require('../domain');
const Ev = require('../evaluare');

const router = express.Router();
router.use(requireUser);

function clasa(req, id = req.params.id) {
  const cls = getClassOr404(id);
  requireClassAccess(req.user, cls);
  return cls;
}
function testul(req) {
  const h = one("SELECT * FROM homework WHERE id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NULL", Number(req.params.id));
  if (!h) throw new HttpError(404, 'Testul nu există.');
  clasa(req, h.class_id);
  return h;
}
const prinde = (fn) => {
  try {
    return fn();
  } catch (e) {
    if (e.status) throw new HttpError(e.status, e.message);
    throw e;
  }
};

router.get('/classes/:id/evaluare', (req, res) => {
  const cls = clasa(req);
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, unitati: Ev.unitati(cls), praguri: Ev.PRAGURI });
});

router.get('/classes/:id/greseli', async (req, res) => {
  const cls = clasa(req);
  await require('../lectii-animate').incarca(); // ca să știm ce lecții au lecție animată
  const zile = [30, 90, 0].includes(Number(req.query.zile)) ? Number(req.query.zile) : 90;
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, ...require('../answers').dinMemorie(cls.id, `harta:${zile}`, () => Ev.hartaGreselilor(cls, zile)) });
});

router.get('/teste/:id', (req, res) => res.json(Ev.rezultateTest(testul(req))));

router.put('/teste/:id/calificative', (req, res) => {
  const h = testul(req);
  const cls = getClassOr404(h.class_id);
  faraCalificativeLaCP(cls); // testarea v139: la CP nu se salvează calificative nici la teste
  // 🔒 profesorul de materie pune calificative doar la testele lui; învățătorul și directorul, la toate (testarea v139)
  if (!classRights(req.user, cls).manage && h.created_by !== req.user.id) throw new HttpError(403, 'Calificativele la acest test le pune cine l-a dat sau învățătorul clasei.');
  const n = prinde(() => Ev.puneLaTest(h, req.user.id, req.body?.calificative));
  log(req.user.id, h.org_id, 'calificative la test', { test: h.title, puse: n });
  res.json({ ok: true, puse: n, ...Ev.rezultateTest(h) });
});

/** Profesorul de materie predă materia aceasta la clasă? („Limba engleză (opțional)” se potrivește cu „Limba engleză”.) */
const faraDiacritice = (s) => String(s || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
function predaMateria(user, cls, subject) {
  const nume = faraDiacritice(require('../catalog').catalog().nume[subject] || subject);
  if (!nume) return false;
  return require('../db').all('SELECT subject FROM class_teachers WHERE class_id = ? AND user_id = ?', cls.id, user.id)
    .some((r) => faraDiacritice(r.subject).startsWith(nume));
}
const faraCalificativeLaCP = (cls) => {
  if (Number(cls.grade) === 0) throw new HttpError(400, 'La clasa pregătitoare nu se dau calificative: progresul se trece în raportul anual, pe domenii.');
};
router.get('/classes/:id/calificative', (req, res) => {
  const cls = clasa(req);
  faraCalificativeLaCP(cls);
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, ...Ev.calificativePerioada(cls, String(req.query.perioada || '')) });
});

router.put('/classes/:id/calificative', (req, res) => {
  const cls = clasa(req);
  faraCalificativeLaCP(cls);
  // 🔒 profesorul de materie pune calificativele pe perioadă doar la materia lui (testarea v139)
  if (!classRights(req.user, cls).manage && !predaMateria(req.user, cls, String(req.body?.subject || ''))) throw new HttpError(403, 'La această materie calificativele le pune învățătorul clasei sau profesorul materiei.');
  const b = req.body || {};
  const n = prinde(() => Ev.punePePerioada(cls, req.user.id, String(b.perioada || ''), String(b.subject || ''), b.calificative));
  log(req.user.id, cls.org_id, 'calificative pe perioadă', { clasa: className(cls), materie: b.subject, perioada: b.perioada, puse: n });
  res.json({ ok: true, puse: n, ...Ev.calificativePerioada(cls, String(b.perioada || '')) });
});

// 📤 Exportul pe elev (raportări de proiect, de exemplu PRIMII): previzualizare și fișierul CSV
const Exp = require('../export-elevi');
router.get('/classes/:id/export-elevi', (req, res) => {
  const cls = clasa(req);
  const r = Exp.exportElevi({ ...cls, name: className(cls) }, String(req.query.perioada || ''));
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, ...r });
});
router.get('/classes/:id/export-elevi.csv', (req, res) => {
  const cls = clasa(req);
  const r = Exp.exportElevi({ ...cls, name: className(cls) }, String(req.query.perioada || ''));
  log(req.user.id, cls.org_id, 'export pe elev', { clasa: className(cls), perioada: r.perioada.nume, elevi: r.randuri.length });
  const nume = `elevi-${className(cls)}-${r.perioada.id}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9-]+/g, '-');
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="${nume}.csv"` });
  res.send(Exp.csv([r.coloane, ...r.randuri]));
});

module.exports = router;

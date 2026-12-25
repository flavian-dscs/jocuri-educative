'use strict';
// 🎯 Rutele pentru pregătirea Evaluării Naționale (clasele a II-a și a IV-a): testele de antrenament (broșura și
// baremul de tipărit), testele date clasei, punctajele pe itemi și raportul. Doar profesorii clasei și directorul.
const express = require('express');
const { run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { date } = require('../validate');
const EN = require('../evaluare-nationala');

const router = express.Router();
router.use(requireUser);

function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  if (![2, 4].includes(cls.grade)) throw new HttpError(400, 'Evaluarea Națională se dă la clasele a II-a și a IV-a.');
  return cls;
}
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());

router.get('/classes/:id/en', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const are = [2, 4].includes(cls.grade);
  res.json({ grade: cls.grade, are, clasa: EN.CLASE[cls.grade] || null, probe: are ? EN.probePentru(cls.grade) : [], sesiuni: are ? EN.sesiuni(cls.id) : [] });
});

router.get('/classes/:id/en/teste/:tid', (req, res) => {
  const cls = clasa(req);
  const t = EN.testPentruTipar(req.params.tid);
  if (t.clasa !== cls.grade) throw new HttpError(400, `Testul e pentru ${EN.CLASE[t.clasa]}.`);
  res.json({ test: t });
});

router.post('/classes/:id/en/sesiuni', (req, res) => {
  const cls = clasa(req);
  const zi = req.body?.zi ? date(req.body.zi, 'Data') : azi();
  const id = EN.sesiuneNoua(cls, req.body?.test_id, zi, req.user.id);
  log(req.user.id, cls.org_id, 'en_test_dat', { class_id: cls.id, test_id: req.body?.test_id });
  res.status(201).json({ id });
});

router.get('/classes/:id/en/sesiuni/:sid', (req, res) => {
  const cls = clasa(req);
  const s = EN.sesiunea(req.params.sid, cls.id);
  res.json({ test: EN.testPentruTipar(s.test_id), raport: EN.raport(s) });
});

router.put('/classes/:id/en/sesiuni/:sid/punctaje', (req, res) => {
  const cls = clasa(req);
  const s = EN.sesiunea(req.params.sid, cls.id);
  const salvate = EN.salveazaPunctaje(s, req.body?.rezultate);
  res.json({ ok: true, salvate, raport: EN.raport(s) });
});

router.delete('/classes/:id/en/sesiuni/:sid', (req, res) => {
  const cls = clasa(req);
  const s = EN.sesiunea(req.params.sid, cls.id);
  if (s.created_by !== req.user.id) requireClassManage(req.user, cls);
  run('DELETE FROM en_sesiuni WHERE id = ?', s.id);
  res.json({ ok: true });
});

module.exports = router;

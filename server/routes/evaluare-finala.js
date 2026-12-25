'use strict';
// 📝 Rutele evaluării finale (clasele I–IV, materiile cu test scris): dosarul testului (matrice, test, barem și
// descriptori), testul dat clasei, punctajele pe itemi, calificativele confirmate de învățător, măsurile și analiza.
// Vede pagina oricine are acces la clasă; punctajele, calificativele și măsurile le trec învățătorul clasei și directorul.
const express = require('express');
const { one, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { className } = require('../domain');
const { date } = require('../validate');
const EF = require('../evaluare-finala');

const router = express.Router();
router.use(requireUser);

const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  if (!EF.MATERII[cls.grade]) throw new HttpError(400, 'Evaluarea finală cu test scris se face la clasele I–IV.');
  return cls;
}
function clasaManage(req) {
  const cls = clasa(req);
  requireClassManage(req.user, cls);
  return cls;
}
const poate = (user, cls) => {
  try {
    requireClassManage(user, cls);
    return true;
  } catch {
    return false;
  }
};

router.get('/classes/:id/ef', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const are = !!EF.MATERII[cls.grade];
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  res.json({
    grade: cls.grade, are, clasa: EF.CLASE[cls.grade] || null, clasa_nume: className(cls), an: cls.school_year,
    scoala: org?.name || '', invatator: inv?.name || '', poate: are && poate(req.user, cls),
    materii: are ? EF.materiiPentru(cls.grade, 'final') : [], sesiuni: are ? EF.sesiuni(cls.id) : [],
  });
});

router.get('/classes/:id/ef/teste/:tid', (req, res) => {
  const cls = clasa(req);
  const t = EF.testPentruTipar(req.params.tid);
  if (t.clasa !== cls.grade) throw new HttpError(400, `Testul e pentru ${EF.CLASE[t.clasa]}.`);
  res.json({ test: t });
});

/** Testul dat clasei (unul pe materie): îl deschide pe cel existent sau îl creează. */
router.post('/classes/:id/ef/sesiuni', (req, res) => {
  const cls = clasaManage(req);
  const zi = req.body?.zi ? date(req.body.zi, 'Data') : azi();
  const { id, nou } = EF.sesiuneNoua(cls, req.body?.test_id, zi, req.user.id);
  if (nou) log(req.user.id, cls.org_id, 'ef_test_dat', { class_id: cls.id, test_id: req.body?.test_id });
  res.status(nou ? 201 : 200).json({ id });
});

router.get('/classes/:id/ef/sesiuni/:sid', (req, res) => {
  const cls = clasa(req);
  const s = EF.sesiunea(req.params.sid, cls.id);
  res.json({ test: EF.testPentruTipar(s.test_id), raport: EF.raport(s), poate: poate(req.user, cls) });
});

router.put('/classes/:id/ef/sesiuni/:sid/punctaje', (req, res) => {
  const cls = clasaManage(req);
  const s = EF.sesiunea(req.params.sid, cls.id);
  const salvate = EF.salveazaPunctaje(s, req.body?.rezultate);
  res.json({ ok: true, salvate, raport: EF.raport(s) });
});

router.post('/classes/:id/ef/sesiuni/:sid/confirma', (req, res) => {
  const cls = clasaManage(req);
  const s = EF.sesiunea(req.params.sid, cls.id);
  const n = EF.confirmaPropuse(s);
  res.json({ confirmate: n, raport: EF.raport(s) });
});

router.put('/classes/:id/ef/sesiuni/:sid', (req, res) => {
  const cls = clasaManage(req);
  const s = EF.sesiunea(req.params.sid, cls.id);
  if (req.body?.zi !== undefined) run('UPDATE ef_sesiuni SET zi = ? WHERE id = ?', date(req.body.zi, 'Data'), s.id);
  if (req.body?.masuri !== undefined) EF.salveazaMasuri(s, req.body.masuri);
  res.json({ ok: true, raport: EF.raport(EF.sesiunea(s.id, cls.id)) });
});

router.delete('/classes/:id/ef/sesiuni/:sid', (req, res) => {
  const cls = clasaManage(req);
  const s = EF.sesiunea(req.params.sid, cls.id);
  run('DELETE FROM ef_sesiuni WHERE id = ?', s.id);
  log(req.user.id, cls.org_id, 'ef_test_sters', { class_id: cls.id, test_id: s.test_id });
  res.json({ ok: true });
});

module.exports = router;

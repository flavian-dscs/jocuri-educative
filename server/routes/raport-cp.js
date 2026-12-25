'use strict';
// 📋 Rutele raportului anual de evaluare de la clasa pregătitoare: ciorna din răspunsuri, bifele confirmate de
// învățător, punctele tari, tipărirea. Vede raportul cine are acces la clasă; îl completează învățătorul clasei și directorul.
const express = require('express');
const { one, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { className } = require('../domain');
const CP = require('../raport-cp');

const router = express.Router();
router.use(requireUser);

function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  if (cls.grade !== 0) throw new HttpError(400, 'Raportul anual de evaluare din Anexa 1 se face la clasa pregătitoare.');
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
const antet = (cls) => {
  const org = one('SELECT name, city, county FROM organizations WHERE id = ?', cls.org_id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  return { scoala: org?.name || '', localitate: org?.city || '', judet: org?.county || '', an: cls.school_year, clasa: className(cls), invatator: inv?.name || '' };
};

router.get('/classes/:id/raport-cp', (req, res) => {
  const cls = clasa(req);
  res.json({
    ...antet(cls), poate: poate(req.user, cls),
    niveluri: CP.NIVELURI, scurt: CP.SCURT, minim: CP.MINIM, praguri: { independent: CP.PRAG_INDEPENDENT, sprijin: CP.PRAG_SPRIJIN },
    domenii: CP.structura(), elevi: CP.clasa(cls), rezumat: CP.rezumat(cls),
  });
});

router.get('/classes/:id/raport-cp/elevi/:sid', (req, res) => {
  const cls = clasa(req);
  res.json(CP.raportElev(cls, req.params.sid));
});

router.put('/classes/:id/raport-cp/elevi/:sid/niveluri', (req, res) => {
  const cls = clasaManage(req);
  res.json({ niveluri: CP.seteazaNiveluri(cls, req.params.sid, req.body?.niveluri, req.user.id) });
});

router.put('/classes/:id/raport-cp/elevi/:sid', (req, res) => {
  const cls = clasaManage(req);
  const { puncte_tari, de_lucrat, stare } = req.body || {};
  const r = CP.salveazaElev(cls, req.params.sid, { puncte_tari, de_lucrat, stare }, req.user.id);
  if (stare === 'final') log(req.user.id, cls.org_id, 'raport_cp_final', { class_id: cls.id, student_id: Number(req.params.sid) });
  res.json({ stare: r.stare });
});

router.put('/classes/:id/raport-cp/elevi/:sid/informat', (req, res) => {
  const cls = clasaManage(req);
  res.json({ informat_la: CP.informat(cls, req.params.sid, req.body?.zi ?? null, req.user.id) });
});

router.post('/classes/:id/raport-cp/confirma', (req, res) => {
  const cls = clasaManage(req);
  const { cheie, domeniu, student_id } = req.body || {};
  res.json({ confirmate: CP.confirma(cls, { cheie, domeniu, student_id }, req.user.id) });
});

router.get('/classes/:id/raport-cp/tipar', (req, res) => {
  const cls = clasa(req);
  res.json({ ...antet(cls), niveluri: CP.NIVELURI, domenii: CP.structura(), rapoarte: CP.deTiparit(cls, req.query.elev || null) });
});

module.exports = router;

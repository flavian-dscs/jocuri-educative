'use strict';
// 🎯 Rutele pentru pregătirea Evaluării Naționale (clasele a II-a și a IV-a): testele de antrenament (broșura și
// baremul de tipărit), testele date clasei, punctajele pe itemi și raportul. Doar profesorii clasei și directorul.
const express = require('express');
const { one, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage, requireOrgMember, isOrgAdmin } = require('../auth');
const { className, currentSchoolYear } = require('../domain');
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
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const inv = cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id) : null;
  res.json({
    grade: cls.grade, are, clasa: EN.CLASE[cls.grade] || null, probe: are ? EN.probePentru(cls.grade) : [], sesiuni: are ? EN.sesiuni(cls.id) : [],
    // partea a doua: Evaluarea Națională propriu-zisă, PII, procesul-verbal
    an: cls.school_year, clasa_nume: className(cls), scoala: org?.name || '', invatator: inv?.name || '', org_id: cls.org_id,
    poate: are && canManage(req.user, cls),
    reale: are ? EN.realeClasa(cls) : [], pii: are ? EN.listaPii(cls) : [],
  });
});

const canManage = (user, cls) => {
  try {
    requireClassManage(user, cls);
    return true;
  } catch {
    return false;
  }
};
/** Proba reală, PII-urile și informarea părinților: învățătorul clasei și directorul. */
function clasaManage(req) {
  const cls = clasa(req);
  requireClassManage(req.user, cls);
  return cls;
}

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
  res.json({ test: EN.testSesiune(s), raport: EN.raport(s) });
});

router.put('/classes/:id/en/sesiuni/:sid/punctaje', (req, res) => {
  const cls = clasa(req);
  const s = EN.sesiunea(req.params.sid, cls.id);
  if (s.tip === 'real') requireClassManage(req.user, cls);
  const salvate = EN.salveazaPunctaje(s, req.body?.rezultate);
  res.json({ ok: true, salvate, raport: EN.raport(s) });
});

router.delete('/classes/:id/en/sesiuni/:sid', (req, res) => {
  const cls = clasa(req);
  const s = EN.sesiunea(req.params.sid, cls.id);
  if (s.created_by !== req.user.id || s.tip === 'real') requireClassManage(req.user, cls);
  run('DELETE FROM en_sesiuni WHERE id = ?', s.id);
  res.json({ ok: true });
});

// ---------- partea a doua: Evaluarea Națională propriu-zisă ----------
router.get('/classes/:id/en/reale/:cheie/alte', (req, res) => {
  const cls = clasaManage(req);
  res.json({ alte: EN.structuriAlte(cls, req.params.cheie) });
});

/** Structura probei, din Caietul cadrului didactic: etichetele itemilor, punctajul maxim, aria (opțional). */
router.put('/classes/:id/en/reale/:cheie', (req, res) => {
  const cls = clasaManage(req);
  const zi = req.body?.zi ? date(req.body.zi, 'Data probei') : EN.reala(cls.id, req.params.cheie)?.zi || azi();
  const nou = !EN.reala(cls.id, req.params.cheie);
  const id = EN.salveazaReala(cls, req.params.cheie, zi, req.body?.itemi, req.user.id);
  if (nou) log(req.user.id, cls.org_id, 'en_proba_reala', { class_id: cls.id, proba: req.params.cheie });
  res.json({ id });
});

router.get('/classes/:id/en/pii/:sid', (req, res) => {
  const cls = clasa(req);
  res.json(EN.piiElev(cls, req.params.sid));
});

/** Ciornele PII: pentru toți elevii fără plan sau, cu student_id, refăcută pentru un elev. */
router.post('/classes/:id/en/pii', (req, res) => {
  const cls = clasaManage(req);
  const n = EN.faCiorne(cls, req.user.id, req.user.name, { student_id: req.body?.student_id || null });
  if (n) log(req.user.id, cls.org_id, 'en_pii_ciorne', { class_id: cls.id, elevi: n });
  res.json({ facute: n, pii: EN.listaPii(cls) });
});

router.put('/classes/:id/en/pii/:sid', (req, res) => {
  const cls = clasaManage(req);
  const { pii } = EN.piiElev(cls, req.params.sid);
  if (!pii) throw new HttpError(404, 'Faceți întâi ciorna planului.');
  const continut = EN.curataPii(pii, req.body?.pii || {});
  const stare = req.body?.stare === 'final' ? 'final' : 'ciorna';
  const { stare: _s, informat_la: _i, updated_at: _u, ...curat } = continut;
  EN.scriePii(cls, Number(req.params.sid), curat, stare, req.user.id);
  res.json(EN.piiElev(cls, req.params.sid));
});

/** Părintele a fost informat (bifa din procesul-verbal): ziua, sau null ca să se scoată bifa. */
router.put('/classes/:id/en/pii/:sid/informat', (req, res) => {
  const cls = clasaManage(req);
  const { pii } = EN.piiElev(cls, req.params.sid);
  if (!pii) throw new HttpError(404, 'Elevul nu are încă plan.');
  const zi = req.body?.zi ? date(req.body.zi, 'Data') : null;
  run('UPDATE en_pii SET informat_la = ? WHERE student_id = ? AND class_id = ?', zi, Number(req.params.sid), cls.id);
  res.json({ pii: EN.listaPii(cls) });
});

/** Toate planurile clasei, pentru tipărit dintr-odată. */
router.get('/classes/:id/en/pii-toate', (req, res) => {
  const cls = clasa(req);
  res.json({ planuri: EN.listaPii(cls).filter((x) => x.stare).map((x) => EN.piiElev(cls, x.id)) });
});

// ---------- raportul școlii (directorul) ----------
function directorul(req) {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  if (!isOrgAdmin(req.user, orgId)) throw new HttpError(403, 'Raportul școlii îl face directorul.');
  const an = /^\d{4}-\d{4}$/.test(String(req.query.an || req.body?.an || '')) ? String(req.query.an || req.body.an) : currentSchoolYear();
  return { orgId, an };
}
router.get('/orgs/:orgId/en/raport', (req, res) => {
  const { orgId, an } = directorul(req);
  const date = EN.raportScoala(orgId, an);
  const org = one('SELECT name FROM organizations WHERE id = ?', orgId);
  res.json({ scoala: org?.name || '', ...date, ciorna: EN.ciornaPlanScoala(date), text: EN.textRaportScoala(orgId, an) });
});
router.put('/orgs/:orgId/en/raport', (req, res) => {
  const { orgId, an } = directorul(req);
  res.json({ text: EN.scrieRaportScoala(orgId, an, req.body?.text, req.user.id) });
});

module.exports = router;

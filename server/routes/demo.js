'use strict';
// Școala demo pentru prezentări (server/demo-scoala.js): administratorul platformei intră în ea și trece, fără parole,
// de la un cont la altul: directorul, învățătorii CP–IV, profesoara de engleză și părinții (aplicația de acasă).
// Sesiunea ține minte administratorul care a deschis-o (sessions.demo_admin); „Ieși din demo” îl duce înapoi în contul lui.
const express = require('express');
const { one, run, log } = require('../db');
const { HttpError, createSession, destroySession } = require('../auth');
const D = require('../demo-scoala');
const Fam = require('./familie');

const router = express.Router();

/** Administratorul platformei: cel care a deschis demo-ul sau cel autentificat acum. */
function admin(req) {
  const id = req.demoAdmin ?? (req.user?.is_superadmin ? req.user.id : null);
  const a = id ? one('SELECT * FROM users WHERE id = ? AND is_superadmin = 1 AND active = 1', id) : null;
  if (!a) throw new HttpError(403, 'Școala demo se deschide din contul de administrator al platformei.');
  return a;
}
const inDemo = (req) => {
  if (!req.demoAdmin) throw new HttpError(403, 'Nu sunteți în școala demo.');
  return admin(req);
};
const membruDemo = (userId) => {
  const org = D.scoala();
  return org ? one('SELECT u.* FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.user_id = ? AND m.active = 1 AND u.active = 1', org.id, userId) : null;
};
const director = () => {
  const org = D.scoala();
  return org ? one("SELECT user_id AS id FROM org_members WHERE org_id = ? AND role = 'director' AND active = 1 ORDER BY user_id LIMIT 1", org.id) : null;
};
/** Părintele demo din aplicația de acasă deschisă în același browser (dacă e unul). */
function parinteDemo(req) {
  const t = req.cookies?.[Fam.COOKIE];
  if (!t) return null;
  const p = one('SELECT p.id, p.email FROM parent_sessions s JOIN parents p ON p.id = s.parent_id WHERE s.token = ? AND s.expires_at > ?', t, new Date().toISOString());
  return p && D.eDemo(p.email) ? p : null;
}
function inchideParinte(req, res) {
  const t = req.cookies?.[Fam.COOKIE];
  if (t && parinteDemo(req)) run('DELETE FROM parent_sessions WHERE token = ?', t);
  if (t) res.clearCookie(Fam.COOKIE, { path: '/' });
}
// semnul pentru pagini că suntem în demo (public/js/demo-bara.js cere bara doar dacă îl vede); nu dă niciun drept
const SEMN = 'je_demo';
const semn = (res) => res.cookie(SEMN, '1', { sameSite: 'lax', secure: process.env.COOKIE_SECURE === '1', maxAge: 12 * 3600e3, path: '/' });
/** Contul de la școală (director, învățător) în care se lucrează acum în demo. */
function intraCa(req, res, userId, adminId) {
  destroySession(req, res);
  createSession(res, userId, { demoAdmin: adminId });
  semn(res);
}

router.get('/stare', (req, res) => {
  if (req.demoAdmin && req.user && membruDemo(req.user.id)) {
    const p = parinteDemo(req);
    return res.json({ activ: true, eu: { id: req.user.id, name: req.user.name }, parinte: p?.id ?? null, pin: D.PIN, ...D.conturi() });
  }
  res.json({ activ: false, admin: !!req.user?.is_superadmin, exista: !!D.scoala() });
});

// din pagina administratorului: intră în școala demo (o creează, dacă nu există încă), ca director
router.post('/intra', (req, res) => {
  const a = admin(req);
  const nou = !D.scoala();
  if (nou) D.creeaza();
  const d = director();
  if (!d) throw new HttpError(500, 'Școala demo nu are director.');
  intraCa(req, res, d.id, a.id);
  log(a.id, D.scoala().id, nou ? 'școala demo creată' : 'intrare în școala demo');
  res.json({ ok: true, url: '/' });
});

// bara demo: trece în alt cont (de la școală sau părintele unei clase)
router.post('/schimba', (req, res) => {
  const a = inDemo(req);
  const id = Number(req.body?.id);
  if (req.body?.tip === 'parinte') {
    const p = one('SELECT * FROM parents WHERE id = ?', id);
    if (!p || !D.eDemo(p.email)) throw new HttpError(404, 'Părintele nu este în școala demo.');
    inchideParinte(req, res);
    Fam.deschideSesiune(res, p.id);
    semn(res);
    return res.json({ ok: true, url: '/familie' });
  }
  if (!membruDemo(id)) throw new HttpError(404, 'Contul nu este în școala demo.');
  intraCa(req, res, id, a.id);
  res.json({ ok: true, url: '/' });
});

// datele demo de la capăt (ce s-a schimbat în timpul prezentării se pierde)
router.post('/reincarca', (req, res) => {
  const a = admin(req);
  inchideParinte(req, res);
  destroySession(req, res);
  D.creeaza();
  createSession(res, director().id, { demoAdmin: a.id });
  semn(res);
  log(a.id, D.scoala().id, 'școala demo reîncărcată');
  res.json({ ok: true, url: '/' });
});

// înapoi în contul de administrator
router.post('/iesi', (req, res) => {
  const a = inDemo(req);
  inchideParinte(req, res);
  destroySession(req, res);
  createSession(res, a.id);
  res.clearCookie(SEMN, { path: '/' });
  res.json({ ok: true, url: '/platforma' });
});

module.exports = router;

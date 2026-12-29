'use strict';
// 🗺️ Expediția clasei (școala): harta pe tot anul, pașii clasei din activitatea din aplicație și din activitățile fără
// ecran adăugate de învățător (server/expeditie.js). Pentru părinți (linkul secret): un singur rând, doar al clasei.
const express = require('express');
const { one } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, classRights } = require('../auth');
const E = require('../expeditie');
const { elevParinte } = require('./diplome');

const pub = express.Router();
pub.get('/parinte/:token/expeditie', (req, res) => {
  const s = elevParinte(req.params.token);
  const cls = s.class_id ? one('SELECT id, org_id FROM classes WHERE id = ?', s.class_id) : null;
  res.json({ expeditie: cls ? E.linie(E.tintaClasa(cls)) : null });
});

const prof = express.Router();
prof.use(requireUser);
/** Clasa, dacă utilizatorul are acces la ea; schimbă harta conducerea și învățătorul clasei, pașii îi adaugă orice profesor al clasei. */
function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const r = classRights(req.user, cls);
  return { t: E.tintaClasa(cls), poate: { schimba: r.manage, pasi: true, sterge_orice: r.manage, user_id: req.user.id } };
}
prof.get('/classes/:id/expeditie', (req, res) => { const { t, poate } = clasa(req); res.json(E.stare(t, poate)); });
prof.put('/classes/:id/expeditie', (req, res) => {
  const { t, poate } = clasa(req);
  if (!poate.schimba) throw new HttpError(403, 'Harta expediției o alege învățătorul clasei sau directorul.');
  E.alege(req.user, t, req.body || {});
  res.json(E.stare(t, poate));
});
prof.post('/classes/:id/expeditie/pasi', (req, res) => { const { t, poate } = clasa(req); E.adaugaPasi(req.user, t, req.body || {}); res.status(201).json(E.stare(t, poate)); });
prof.delete('/classes/:id/expeditie/pasi/:pid', (req, res) => { const { t, poate } = clasa(req); E.stergePasi(req.user, t, req.params.pid, poate.sterge_orice); res.json(E.stare(t, poate)); });
prof.post('/classes/:id/expeditie/vazut', (req, res) => { const { t } = clasa(req); E.vazut(t, (req.body || {}).oprire); res.json({ ok: true }); });

module.exports = { pub, prof };

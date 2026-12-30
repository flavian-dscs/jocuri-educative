'use strict';
// 🏝️ Ținutul Meșterilor: rutele copilului din aplicația pentru familii (/api/familie/copii/:id/tinutul…).
// Aceeași sesiune de părinte ca în server/routes/familie.js (cookie-ul je_familie); copilul trebuie să fie al familiei.
// Cât timp comutatorul `tinutul` e oprit (și familia nu e din școala demo), toate răspund 404, ca și cum jocul n-ar exista.
const express = require('express');
const { one } = require('../db');
const { HttpError } = require('../auth');
const T = require('../tinutul');

const router = express.Router();

function parinte(req) {
  const t = req.cookies?.je_familie;
  const p = t ? one('SELECT p.* FROM parent_sessions s JOIN parents p ON p.id = s.parent_id WHERE s.token = ? AND s.expires_at > ?', t, new Date().toISOString()) : null;
  if (!p) throw new HttpError(401, 'Intrați în cont.');
  return p;
}
/** Copilul (al familiei, activ), după ce verificăm că jocul e deschis. */
function copilul(req) {
  const p = parinte(req);
  T.verificaDeschis(p);
  const s = one('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND f.student_id = ? AND s.active = 1', p.id, Number(req.params.id));
  if (!s) throw new HttpError(404, 'Nu am găsit copilul.');
  return s;
}

router.get('/copii/:id/tinutul/deschis', (req, res) => {
  copilul(req);
  res.json({ deschis: true });
});
router.get('/copii/:id/tinutul', (req, res) => res.json(T.pentruCopil(copilul(req))));
router.put('/copii/:id/tinutul', (req, res) => res.json(T.salveaza(copilul(req), req.body || {})));
router.post('/copii/:id/tinutul/misiuni/:mid', (req, res) => res.json(T.misiuneGata(copilul(req), String(req.params.mid))));
router.get('/copii/:id/tinutul/cufar', (req, res) => res.json(T.cufar(copilul(req))));
router.post('/copii/:id/tinutul/cufar', (req, res) => res.json(T.cufarRaspuns(copilul(req), req.body || {})));

module.exports = router;

'use strict';
// 📊 Statisticile de utilizare: secțiunile deschise în paginile care nu cer nimic serverului (portalul școlii, ecranul
// celor mici) și raportul pentru panoul platformei (doar administratorul). Vezi server/statistici.js.
const express = require('express');
const { one } = require('../db');
const { requireSuperadmin } = require('../auth');
const S = require('../statistici');

const pub = express.Router();
/** Cine deschide: contul de la școală sau contul familiei (din cookie-ul aplicației de acasă). */
function cine(req) {
  if (req.user) return `u${req.user.id}`;
  const t = req.cookies?.je_familie;
  const p = t && one('SELECT parent_id FROM parent_sessions WHERE token = ? AND expires_at > ?', t, new Date().toISOString());
  return p ? `p${p.parent_id}` : null;
}
pub.post('/stat', (req, res) => {
  const produs = String(req.body?.produs || '');
  if (!['scoala', 'mici'].includes(produs)) return res.status(400).json({ error: 'Produs necunoscut.' });
  res.json({ ok: S.sectiune(produs, String(req.body?.sectiune || '').toLowerCase(), cine(req)) });
});

const admin = express.Router();
admin.get('/statistici', requireSuperadmin, (req, res) => res.json(S.raport(req.query.zile)));
// 📣 „De unde vin conturile noi”: codurile UTM și răspunsurile la „De unde ați aflat de noi?” (server/sursa-cont.js)
admin.get('/statistici/surse', requireSuperadmin, (req, res) => res.json(require('../sursa-cont').raport(req.query.zile)));

module.exports = { pub, admin };

'use strict';
// Temele de sezon (decorul animat: ninsoare, frunze, flori, fluturi, baloane), alese de administrator pentru toată platforma.
//  - oricine: GET /api/tema-sezon (paginile o citesc ca să știe ce decor arată)
//  - administratorul: PUT /api/platform/tema-sezon
const express = require('express');
const { db, one, run, log } = require('./db');
const { HttpError, requireUser, requireSuperadmin } = require('./auth');

db.exec('CREATE TABLE IF NOT EXISTS setari (cheie TEXT PRIMARY KEY, valoare TEXT NOT NULL)');

const TEME = ['iarna', 'primavara', 'martisor', 'vara', 'iunie', 'toamna'];
const IMPLICIT = { mod: 'auto', oprite: [] }; // mod: 'auto' (după calendar) | 'oprit' (pentru toți) | una din TEME (mereu aceea)

function citeste() {
  try {
    const v = JSON.parse(one("SELECT valoare FROM setari WHERE cheie = 'teme_sezon'")?.valoare || 'null');
    if (v && (v.mod === 'auto' || v.mod === 'oprit' || TEME.includes(v.mod))) return { mod: v.mod, oprite: (v.oprite || []).filter((t) => TEME.includes(t)) };
  } catch {
    // setare stricată: folosim implicitul
  }
  return { ...IMPLICIT };
}

const pub = express.Router();
pub.get('/tema-sezon', (_req, res) => res.json(citeste()));

const admin = express.Router();
admin.use(requireUser, requireSuperadmin);
admin.put('/tema-sezon', (req, res) => {
  const b = req.body || {};
  const mod = String(b.mod || 'auto');
  if (!(mod === 'auto' || mod === 'oprit' || TEME.includes(mod))) throw new HttpError(400, 'Alegere necunoscută.');
  const oprite = Array.isArray(b.oprite) ? [...new Set(b.oprite.filter((t) => TEME.includes(t)))] : [];
  const v = { mod, oprite };
  run("INSERT INTO setari (cheie, valoare) VALUES ('teme_sezon', ?) ON CONFLICT(cheie) DO UPDATE SET valoare = excluded.valoare", JSON.stringify(v));
  log(req.user.id, null, 'teme de sezon schimbate', v);
  res.json(v);
});

module.exports = { pub, admin, citeste, TEME };

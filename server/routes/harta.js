'use strict';
// Harta progresului: pentru copil (din provocarea zilei), pentru părinți (link secret) și pentru învățător (toată clasa).
const express = require('express');
const { one } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { hartaElev, hartaClasa } = require('../harta');
const zi = require('./zi');
const { elevParinte } = require('./diplome');

const clasaElevului = (s) => {
  const cls = s.class_id ? one('SELECT * FROM classes WHERE id = ?', s.class_id) : null;
  if (!cls) throw new HttpError(404, 'Copilul nu este încă într-o clasă.');
  return cls;
};

const pub = express.Router();
pub.get('/zi/p/:token/harta', (req, res) => {
  const { s, cls } = zi.elevDupaToken(req.params.token);
  res.json(hartaElev(s, cls.grade));
});
pub.get('/zi/:code/elev/:id/harta', (req, res) => {
  const cls = zi.clasaDupaCod(req.params.code);
  res.json(hartaElev(zi.elevulClasei(cls, req.params.id), cls.grade));
});
pub.get('/parinte/:token/harta', (req, res) => {
  const s = elevParinte(req.params.token);
  res.json(hartaElev(s, clasaElevului(s).grade));
});

const prof = express.Router();
prof.use(requireUser);
prof.get('/classes/:id/harta', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  res.json(hartaClasa(cls));
});

module.exports = { pub, prof };

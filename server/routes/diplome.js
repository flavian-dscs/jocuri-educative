'use strict';
// Diplomele: lista clasei, diplome date de învățător (unui copil sau întregii clase), tipărirea.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { className } = require('../domain');
const { str } = require('../validate');
const D = require('../diplome');

const lista = (rows) => {
  const nume = new Map();
  return rows.map((d) => {
    if (!nume.has(d.student_id)) nume.set(d.student_id, one('SELECT first_name, last_name, gender, xp FROM students WHERE id = ?', d.student_id));
    const s = nume.get(d.student_id);
    return { id: d.id, student_id: d.student_id, kind: d.kind, emoji: d.emoji, title: d.title, text: d.text, model: d.model, created_at: d.created_at, auto: d.kind !== 'manual', first_name: s.first_name, last_name: s.last_name, gender: s.gender, xp: s.xp };
  });
};
const idsDin = (v) => [...new Set(String(v || '').split(',').map(Number).filter((n) => Number.isInteger(n) && n > 0))].slice(0, 200);
const modelDin = (v) => {
  const m = Number(v);
  return Number.isInteger(m) && m >= 1 && m <= D.MODELE ? m : null;
};

// =================================================================== învățătorul
const prof = express.Router();
prof.use(requireUser);

prof.get('/classes/:id/diplome', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const de = /^\d{4}-\d{2}-\d{2}$/.test(req.query.de || '') ? req.query.de : '2000-01-01';
  const pana = /^\d{4}-\d{2}-\d{2}$/.test(req.query.pana || '') ? req.query.pana : '2999-12-31';
  const rows = all("SELECT * FROM diplomas WHERE class_id = ? AND date(created_at) >= ? AND date(created_at) <= ? ORDER BY id DESC LIMIT 500", cls.id, de, pana);
  res.json({
    model: cls.diploma_model || 1,
    diplome: lista(rows),
    elevi: all('SELECT id, first_name, last_name, gender, xp FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id),
  });
});

prof.post('/classes/:id/diplome', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const b = req.body || {};
  const title = str(b.title, 'Titlul diplomei', { max: 60 });
  const text = String(b.text || '').trim().slice(0, 200);
  const emoji = String(b.emoji || '🏆').slice(0, 8);
  const ids = b.student_ids === 'toti' ? all('SELECT id FROM students WHERE class_id = ? AND active = 1', cls.id).map((s) => s.id) : idsDin(Array.isArray(b.student_ids) ? b.student_ids.join(',') : '');
  if (!ids.length) throw new HttpError(400, 'Alegeți cel puțin un elev.');
  const elevi = all(`SELECT id FROM students WHERE class_id = ? AND active = 1 AND id IN (${ids.map(() => '?').join(',')})`, cls.id, ...ids).map((s) => s.id);
  if (elevi.length !== ids.length) throw new HttpError(400, 'Unii elevi aleși nu sunt în această clasă.');
  const noi = tx(() => elevi.map((id) => D.acorda(id, { kind: 'manual', title, text, emoji, by: req.user.id, model: modelDin(b.model) }).id));
  log(req.user.id, cls.org_id, 'diplome', { diploma: title, elevi: noi.length, clasa: className(cls) });
  res.status(201).json({ ids: noi });
});

prof.put('/classes/:id/diplome/model', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const m = modelDin(req.body?.model);
  if (!m) throw new HttpError(400, 'Modelul nu există.');
  run('UPDATE classes SET diploma_model = ? WHERE id = ?', m, cls.id);
  res.json({ model: m });
});

prof.delete('/diplome/:id', (req, res) => {
  const d = one('SELECT * FROM diplomas WHERE id = ?', Number(req.params.id));
  if (!d) throw new HttpError(404, 'Diploma nu există.');
  requireClassAccess(req.user, getClassOr404(d.class_id));
  run('DELETE FROM diplomas WHERE id = ?', d.id);
  res.json({ ok: true });
});

/** Diplomele de tipărit (doar din clasele la care profesorul are acces). */
prof.get('/diplome/tipar', (req, res) => {
  const ids = idsDin(req.query.ids);
  const rows = ids.length ? all(`SELECT * FROM diplomas WHERE id IN (${ids.map(() => '?').join(',')}) ORDER BY id`, ...ids) : [];
  for (const cid of new Set(rows.map((d) => d.class_id))) requireClassAccess(req.user, getClassOr404(cid));
  const model = modelDin(req.query.model);
  res.json({ diplome: D.deTiparit(rows).map((d) => (model ? { ...d, model } : d)) });
});

prof.get('/students/:id/diplome', (req, res) => {
  const s = one('SELECT * FROM students WHERE id = ?', Number(req.params.id));
  if (!s || !s.class_id) throw new HttpError(404, 'Elevul nu există.');
  requireClassAccess(req.user, getClassOr404(s.class_id));
  res.json({ diplome: lista(all('SELECT * FROM diplomas WHERE student_id = ? ORDER BY id DESC', s.id)) });
});

// =================================================================== părinții (link secret)
const pub = express.Router();
const elevParinte = (token) => {
  const t = String(token || '');
  const s = t.length >= 20 && t.length <= 40 ? one('SELECT * FROM students WHERE parent_token = ? AND active = 1', t) : null;
  if (!s) throw new HttpError(404, 'Linkul nu mai este valabil. Cereți un link nou de la învățător.');
  return s;
};
pub.get('/parinte/:token/diplome/tipar', (req, res) => {
  const s = elevParinte(req.params.token);
  const ids = idsDin(req.query.ids);
  const rows = ids.length ? all(`SELECT * FROM diplomas WHERE student_id = ? AND id IN (${ids.map(() => '?').join(',')}) ORDER BY id`, s.id, ...ids) : all('SELECT * FROM diplomas WHERE student_id = ? ORDER BY id', s.id);
  res.json({ diplome: D.deTiparit(rows) });
});

module.exports = { prof, pub, lista, elevParinte };

'use strict';
// Literație: proba de citire fluentă (copilul citește cu voce tare un minut, învățătorul atinge cuvintele greșite).
// Rezultatul: cuvinte corecte pe minut și acuratețea. Fără note: e o măsură a progresului copilului.
const express = require('express');
const { one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { className } = require('../domain');
const { str, int } = require('../validate');

const router = express.Router();
router.use(requireUser);

/** Repere orientative (cuvinte citite corect pe minut, spre finalul anului). Nu sunt norme oficiale. */
const REPERE = { 1: [25, 45], 2: [50, 70], 3: [70, 90], 4: [85, 110] };
/** Acuratețea la care un text e potrivit pentru citit singur. */
const ACURATETE_BUNA = 95;

const azi = () => new Date().toISOString().slice(0, 10);
const json = (v, implicit) => {
  try {
    return v ? JSON.parse(v) : implicit;
  } catch {
    return implicit;
  }
};
function clasa(req, id = req.params.id) {
  const cls = getClassOr404(id);
  requireClassAccess(req.user, cls);
  return cls;
}
const masuratoareOut = (m) => ({ id: m.id, zi: m.zi, text_id: m.text_id, titlu: m.titlu, nivel: m.nivel, cuvinte: m.cuvinte, citite: m.citite, gresite: m.gresite, secunde: m.secunde, cpm: m.cpm, acuratete: m.acuratete, nota: m.nota });

/** Măsurătorile unui copil (cele mai vechi întâi), pentru fișe. */
const aleElevului = (studentId, n = 30) => all('SELECT * FROM lectura_fluenta WHERE student_id = ? ORDER BY zi DESC, id DESC LIMIT ?', studentId, n).reverse().map(masuratoareOut);

router.get('/classes/:id/fluenta', (req, res) => {
  const cls = clasa(req);
  const elevi = all('SELECT id, first_name, last_name, gender FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const pe = new Map();
  for (const m of all('SELECT f.* FROM lectura_fluenta f JOIN students s ON s.id = f.student_id WHERE s.class_id = ? AND s.active = 1 ORDER BY f.zi, f.id', cls.id)) {
    if (!pe.has(m.student_id)) pe.set(m.student_id, []);
    pe.get(m.student_id).push(masuratoareOut(m));
  }
  res.json({
    clasa: { id: cls.id, name: className(cls), grade: cls.grade },
    repere: REPERE,
    acurateteBuna: ACURATETE_BUNA,
    elevi: elevi.map((s) => ({ id: s.id, nume: `${s.first_name} ${s.last_name}`.trim(), gender: s.gender, masuratori: (pe.get(s.id) || []).slice(-12) })),
  });
});

router.post('/classes/:id/fluenta', (req, res) => {
  const cls = clasa(req);
  const b = req.body || {};
  const s = one('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1', Number(b.student_id), cls.id);
  if (!s) throw new HttpError(400, 'Alege copilul.');
  const cuvinte = int(b.cuvinte, 'Cuvintele textului', { min: 1, max: 2000 });
  const citite = int(b.citite, 'Cuvintele citite', { min: 0, max: cuvinte });
  const gresite = int(b.gresite, 'Greșelile', { min: 0, max: citite });
  const secunde = int(b.secunde, 'Timpul', { min: 10, max: 300 });
  if (!citite) throw new HttpError(400, 'Copilul nu a citit niciun cuvânt. Încearcă un text mai ușor.');
  const cpm = Math.round(((citite - gresite) * 60) / secunde);
  const acuratete = Math.round((100 * (citite - gresite)) / citite);
  const greseli = [...new Set((Array.isArray(b.greseli) ? b.greseli : []).map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < cuvinte))].slice(0, 300);
  const r = run(
    'INSERT INTO lectura_fluenta (org_id, class_id, student_id, created_by, zi, text_id, titlu, nivel, cuvinte, citite, gresite, secunde, cpm, acuratete, greseli, nota) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    cls.org_id, cls.id, s.id, req.user.id, azi(),
    b.text_id ? str(b.text_id, 'Textul', { max: 40 }) : null,
    str(b.titlu, 'Titlul textului', { required: false, max: 120 }) || '',
    b.nivel == null ? null : int(b.nivel, 'Clasa textului', { min: 0, max: 4 }),
    cuvinte, citite, gresite, secunde, cpm, acuratete, JSON.stringify(greseli),
    str(b.nota, 'Observații', { required: false, max: 300 }) || '',
  );
  log(req.user.id, cls.org_id, 'citire fluentă', { clasa: className(cls) });
  res.status(201).json({ masuratoare: masuratoareOut(one('SELECT * FROM lectura_fluenta WHERE id = ?', Number(r.lastInsertRowid))) });
});

router.delete('/fluenta/:mid', (req, res) => {
  const m = one('SELECT * FROM lectura_fluenta WHERE id = ?', Number(req.params.mid));
  if (!m) throw new HttpError(404, 'Măsurătoarea nu există.');
  const s = one('SELECT class_id FROM students WHERE id = ?', m.student_id);
  clasa(req, s?.class_id || m.class_id);
  run('DELETE FROM lectura_fluenta WHERE id = ?', m.id);
  res.json({ ok: true });
});

module.exports = { router, aleElevului, REPERE, ACURATETE_BUNA, json };

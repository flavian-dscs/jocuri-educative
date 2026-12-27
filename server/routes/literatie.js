'use strict';
// Literație: proba de citire fluentă (copilul citește cu voce tare un minut, învățătorul atinge cuvintele greșite).
// Rezultatul: cuvinte corecte pe minut și acuratețea. Fără note: e o măsură a progresului copilului.
const express = require('express');
const { one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { className, licenseState } = require('../domain');
const { str, int } = require('../validate');
const { stare } = require('../remediere');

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
  if (!s) throw new HttpError(400, 'Alegeți copilul.');
  const cuvinte = int(b.cuvinte, 'Cuvintele textului', { min: 1, max: 2000 });
  const citite = int(b.citite, 'Cuvintele citite', { min: 0, max: cuvinte });
  const gresite = int(b.gresite, 'Greșelile', { min: 0, max: citite });
  const secunde = int(b.secunde, 'Timpul', { min: 10, max: 300 });
  if (!citite) throw new HttpError(400, 'Copilul nu a citit niciun cuvânt. Încercați un text mai ușor.');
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


// =====================================================================  înțelegerea textului (literal / inferențial / critic)
const NIVELURI = ['L', 'I', 'C'];
const licentaOk = (orgId) => ['activa', 'expira_curand'].includes(licenseState(orgId).status);
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

/** Biletul de ieșire cu întrebările unei cărți (sau ale unui text din viața de zi cu zi), pe niveluri de înțelegere. */
router.post('/classes/:id/lectura/bilet', (req, res) => {
  const { codNou, temaOut } = require('./homework');
  const cls = clasa(req);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  const b = req.body || {};
  const titlu = str(b.titlu, 'Titlul textului', { max: 70 });
  const sursa = str(b.sursa, 'Textul', { max: 40 });
  const lista = Array.isArray(b.intrebari) ? b.intrebari.slice(0, 8) : [];
  const fixed = lista.map((q, i) => {
    const prompt = str(q?.prompt, `Întrebarea ${i + 1}`, { max: 200 });
    const corect = str(q?.corect, `Răspunsul corect ${i + 1}`, { max: 90 });
    const gresite = (Array.isArray(q?.gresite) ? q.gresite : []).slice(0, 3).map((g) => str(g, `Variantele întrebării ${i + 1}`, { max: 90 }));
    if (gresite.length < 1 || new Set([corect, ...gresite]).size !== gresite.length + 1) throw new HttpError(400, `Întrebarea ${i + 1} are variante greșite lipsă sau repetate.`);
    const nivel = NIVELURI.includes(q?.nivel) ? q.nivel : 'L';
    const choices = amesteca([corect, ...gresite]);
    return { subject: 'romana', topic: `Lectură: ${titlu}`.slice(0, 80), prompt, choices, correctIndex: choices.indexOf(corect), nivel };
  });
  if (fixed.length < 3) throw new HttpError(400, 'Alegeți cel puțin 3 întrebări.');
  const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1', cls.id).map((x) => x.id);
  const doar = (Array.isArray(b.prezenti) ? b.prezenti.map(Number) : []).filter((id) => elevi.includes(id));
  run("UPDATE homework SET active = 0 WHERE class_id = ? AND kind = 'bilet' AND active = 1 AND COALESCE(json_extract(options, '$.recap'), 0) = 0", cls.id);
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, kind, show_answers, feedback, only_students, closes_at, options, fixed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?, ?)',
    cls.org_id, cls.id, req.user.id, codNou(), `📖 ${titlu}`.slice(0, 80), Math.max(1, Math.min(4, cls.grade || 1)), '[]', JSON.stringify(['romana']), 'normal', fixed.length, 'bilet',
    JSON.stringify(doar), new Date(Date.now() + 30 * 60_000).toISOString(), JSON.stringify({ lectura: sursa }), JSON.stringify(fixed),
  );
  log(req.user.id, cls.org_id, 'bilet de lectură', { text: titlu, clasa: className(cls) });
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

/** Înțelegerea textului pe niveluri, pe copil, din biletele de lectură ale ultimelor zile. */
function intelegere(classId, zile = 120) {
  const bilete = all("SELECT id, title, fixed, created_at FROM homework WHERE class_id = ? AND kind = 'bilet' AND json_extract(options, '$.lectura') IS NOT NULL AND created_at >= datetime('now', ?) ORDER BY id", classId, `-${zile} days`);
  const pe = new Map(); // elev -> { L: [ok, n], I: [...], C: [...] }
  const clasa = { L: [0, 0], I: [0, 0], C: [0, 0] };
  for (const h of bilete) {
    const nivelPe = new Map(json(h.fixed, []).map((q) => [q.prompt, q.nivel || 'L']));
    for (const a of all('SELECT student_id, prompt, correct FROM answers WHERE homework_id = ? AND student_id IS NOT NULL', h.id)) {
      const n = nivelPe.get(a.prompt);
      if (!n) continue;
      if (!pe.has(a.student_id)) pe.set(a.student_id, { L: [0, 0], I: [0, 0], C: [0, 0] });
      const x = pe.get(a.student_id)[n];
      x[0] += a.correct ? 1 : 0;
      x[1]++;
      clasa[n][0] += a.correct ? 1 : 0;
      clasa[n][1]++;
    }
  }
  const rez = (o) => Object.fromEntries(NIVELURI.map((k) => [k, { ok: o[k][0], n: o[k][1], procent: o[k][1] ? Math.round((100 * o[k][0]) / o[k][1]) : null, stare: stare(o[k][0], o[k][1]) }]));
  return { bilete: bilete.length, clasa: rez(clasa), elevi: new Map([...pe].map(([id, o]) => [id, rez(o)])) };
}

router.get('/classes/:id/intelegere', (req, res) => {
  const cls = clasa(req);
  const d = intelegere(cls.id);
  const elevi = all('SELECT id, first_name, last_name FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  res.json({ bilete: d.bilete, clasa: d.clasa, elevi: elevi.map((s) => ({ id: s.id, nume: `${s.first_name} ${s.last_name}`.trim(), niveluri: d.elevi.get(s.id) || null })) });
});

module.exports = { router, aleElevului, intelegere, REPERE, ACURATETE_BUNA, json };

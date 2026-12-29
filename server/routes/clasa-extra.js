'use strict';
// Pentru clasă, pe tablă: steluțele clasei, planul zilei („Ce facem azi”) și lecțiile animate predate.
const express = require('express');
const { one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireOrgAdmin } = require('../auth');
const { str, int, oneOf } = require('../validate');
const stele = require('../stele');
const sedinta = require('../sedinta');
const { className } = require('../domain');
const LA = require('../lectii-animate');

const router = express.Router();
router.use(requireUser);

function clasa(req) {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  return cls;
}

// ---------- steluțele clasei ----------
router.get('/classes/:id/stele', (req, res) => res.json(stele.stare(clasa(req).id)));

router.post('/classes/:id/stele', (req, res) => {
  const cls = clasa(req);
  const motiv = oneOf(req.body?.motiv, 'Motivul', stele.ID_MOTIVE);
  const elevi = Array.isArray(req.body?.elevi) ? req.body.elevi.slice(0, 60) : [];
  if (!elevi.length) throw new HttpError(400, 'Alegeți cel puțin un copil.');
  const inainte = stele.stare(cls.id).clasa;
  const ids = stele.da(cls.id, req.user.id, elevi, motiv);
  if (!ids.length) throw new HttpError(400, 'Copiii aleși nu sunt în această clasă.');
  const s = stele.stare(cls.id);
  res.status(201).json({ ...s, date: ids, tinta_atinsa_acum: !inainte.atinsa && s.clasa.atinsa });
});

router.post('/classes/:id/stele/anuleaza', (req, res) => {
  const cls = clasa(req);
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.slice(0, 60) : [];
  const n = stele.anuleaza(cls.id, ids);
  res.json({ ...stele.stare(cls.id), anulate: n });
});

router.put('/classes/:id/stele/tinta', (req, res) => {
  const cls = clasa(req);
  const tinta = int(req.body?.tinta, 'Ținta', { min: 5, max: 1000 });
  const premiu = str(req.body?.premiu, 'Premiul', { required: false, max: 80 });
  stele.seteazaTinta(cls.id, tinta, premiu);
  log(req.user.id, cls.org_id, 'ținta steluțelor schimbată', { tinta, premiu });
  res.json(stele.stare(cls.id));
});

// ---------- planul zilei ----------
const LINK_PREDARE = /^\/lectie-animata\.html\?l=[a-z0-9-]{2,40}&mod=predare&clasa=\d+(&nivel=(baza|complet|integral))?$/;
const ZI = /^\d{4}-\d{2}-\d{2}$/;
const ziDin = (v) => {
  const zi = String(v || '');
  if (!ZI.test(zi) || Number.isNaN(Date.parse(zi))) throw new HttpError(400, 'Data nu este bună.');
  return zi;
};

function pasDin(p, i) {
  if (!p || typeof p !== 'object') throw new HttpError(400, `Pasul ${i + 1} nu este bun.`);
  const link = p.link == null || p.link === '' ? null : String(p.link);
  // linkuri doar în aplicație: paginile clasei sau ale elevului, ori o lecție animată în Modul Predare
  // (cu varianta lecției, dacă a fost aleasă: &nivel=baza / complet / integral)
  const bun = /^\/(clasa|elev)\/[\w/-]+$/.test(link || '') || LINK_PREDARE.test(link || '');
  if (link && !bun) throw new HttpError(400, `Pasul ${i + 1}: linkul nu este bun.`);
  return {
    icon: str(p.icon, 'Iconița', { required: false, max: 12 }) || '📌',
    // un pas golit în timp ce învățătoarea scrie nu blochează salvarea întregului plan
    text: str(p.text, `Pasul ${i + 1}`, { required: false, max: 80 }) || 'Pas fără nume',
    minute: int(p.minute ?? 0, 'Minutele', { min: 0, max: 120 }),
    link,
    gata: p.gata === true,
  };
}

const citestePlan = (classId, zi) => {
  const r = one('SELECT pasi, updated_at FROM class_plan WHERE class_id = ? AND zi = ?', classId, zi);
  return r ? JSON.parse(r.pasi) : null;
};

router.get('/classes/:id/plan', (req, res) => {
  const cls = clasa(req);
  const zi = ziDin(req.query.zi);
  const anterior = one("SELECT zi, pasi FROM class_plan WHERE class_id = ? AND zi < ? AND pasi != '[]' ORDER BY zi DESC LIMIT 1", cls.id, zi);
  res.json({ zi, pasi: citestePlan(cls.id, zi) || [], anterior: anterior ? { zi: anterior.zi, pasi: JSON.parse(anterior.pasi).map((p) => ({ ...p, gata: false })) } : null });
});

router.put('/classes/:id/plan', (req, res) => {
  const cls = clasa(req);
  const zi = ziDin(req.body?.zi);
  const lista = Array.isArray(req.body?.pasi) ? req.body.pasi : [];
  if (lista.length > 20) throw new HttpError(400, 'Planul poate avea cel mult 20 de pași.');
  const pasi = lista.map(pasDin);
  run(
    `INSERT INTO class_plan (class_id, zi, pasi) VALUES (?, ?, ?)
     ON CONFLICT(class_id, zi) DO UPDATE SET pasi = excluded.pasi, updated_at = datetime('now')`,
    cls.id, zi, JSON.stringify(pasi),
  );
  res.json({ zi, pasi });
});

// ---------- lecțiile animate predate la clasă (Modul Predare) ----------
const LECTIE_ID = /^[a-z0-9]+(-[a-z0-9]+){0,5}$/;
// complet: de câte ori s-a predat varianta Completă (lecțiile care o au, de la clasa a II-a)
const lectiiPredate = (classId) =>
  all(
    `SELECT lectie, COUNT(*) AS ori, MAX(created_at) AS ultima, SUM(nivel = 'complet') AS complet, SUM(nivel = 'integral') AS integral FROM class_lectii_predate
     WHERE class_id = ? GROUP BY lectie ORDER BY ultima DESC`,
    classId,
  );

router.get('/classes/:id/lectii-predate', (req, res) => {
  const cls = clasa(req);
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, predate: lectiiPredate(cls.id) });
});

router.post('/classes/:id/lectii-predate', async (req, res) => {
  const cls = clasa(req);
  const lectie = String(req.body?.lectie || '');
  if (lectie.length > 40 || !LECTIE_ID.test(lectie)) throw new HttpError(400, 'Lecția nu este bună.');
  // varianta Completă se notează doar la lecțiile care o au
  await LA.incarca();
  const nivel = LA.nivelValid(lectie, req.body?.nivel);
  // aceeași lecție, reluată în aceeași oră, se socotește o singură dată (Completă după De bază: se trece Completă)
  const recent = one(
    "SELECT id, nivel FROM class_lectii_predate WHERE class_id = ? AND lectie = ? AND created_at > datetime('now', '-60 minutes')",
    cls.id, lectie,
  );
  const RANG = { baza: 1, complet: 2, integral: 3 };
  if (recent && (RANG[nivel] || 1) > (RANG[recent.nivel] || 1)) run('UPDATE class_lectii_predate SET nivel = ? WHERE id = ?', nivel, recent.id);
  if (!recent) {
    run('INSERT INTO class_lectii_predate (class_id, lectie, user_id, nivel) VALUES (?, ?, ?, ?)', cls.id, lectie, req.user.id, nivel);
    log(req.user.id, cls.org_id, 'lecție animată predată', { clasa: cls.id, lectie, nivel });
  }
  res.status(recent ? 200 : 201).json({ predate: lectiiPredate(cls.id) });
});

// ---------- fișa pentru ședința cu părinții ----------
const ZILE = [30, 90, 180, 365];
const zileDin = (v) => (ZILE.includes(Number(v)) ? Number(v) : 90);

function elevCuAcces(req) {
  const s = one('SELECT * FROM students WHERE id = ?', Number(req.params.id));
  if (!s) throw new HttpError(404, 'Elevul nu există.');
  const cls = s.class_id ? getClassOr404(s.class_id) : null;
  if (cls) requireClassAccess(req.user, cls);
  else requireOrgAdmin(req.user, s.org_id);
  return { s, cls };
}
const textNota = (req) => str(req.body?.text ?? '', 'Observațiile', { max: 3000, required: false }) || '';

router.get('/students/:id/sedinta', (req, res) => {
  const { s, cls } = elevCuAcces(req);
  const nota = sedinta.nota('elev', s.id);
  res.json({ antet: cls ? sedinta.antet(cls) : {}, nota, fise: [{ ...sedinta.fisa(s, cls, zileDin(req.query.zile)), obs: nota?.text || '' }] });
});

router.get('/classes/:id/sedinta', (req, res) => {
  const cls = clasa(req);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const obs = sedinta.noteClasa(cls.id);
  res.json({ antet: sedinta.antet(cls), nota: sedinta.nota('clasa', cls.id), fise: elevi.map((s) => ({ ...sedinta.fisa(s, cls, zileDin(req.query.zile)), obs: obs.get(s.id) || '' })) });
});

// observațiile pentru ședință: pe server, ca să se vadă de pe orice calculator
router.put('/students/:id/sedinta-nota', (req, res) => {
  const { s } = elevCuAcces(req);
  sedinta.salveazaNota('elev', s.id, textNota(req), req.user.id);
  res.json({ nota: sedinta.nota('elev', s.id) });
});
router.put('/classes/:id/sedinta-nota', (req, res) => {
  const cls = clasa(req);
  sedinta.salveazaNota('clasa', cls.id, textNota(req), req.user.id);
  res.json({ nota: sedinta.nota('clasa', cls.id) });
});

// ---------- 🔁 Amestecul săptămânii: lecțiile de acum 1, 3 și 8 săptămâni + cele grele (server/amestec.js) ----------
// doar profesorii clasei și directorul (requireClassAccess); fără nume de copii în răspuns
router.get('/classes/:id/amestec', async (req, res) => {
  const cls = clasa(req);
  const a = await require('../amestec').alcatuieste(cls);
  res.json({ clasa: { id: cls.id, name: className(cls), grade: cls.grade }, ...a });
});

module.exports = router;

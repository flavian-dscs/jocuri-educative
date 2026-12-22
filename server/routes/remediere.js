'use strict';
// Rutele pentru învățarea remedială (ÎR): evaluarea inițială, grupele, ora remedială, catalogul ÎR și fișa de progres.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { className, licenseState } = require('../domain');
const { str, int, oneOf, date } = require('../validate');
const IR = require('../remediere');
const LA = require('../lectii-animate');
const { codNou, temaOut } = require('./homework');

const router = express.Router();
router.use(requireUser);

const json = (v, implicit) => {
  try {
    return v ? JSON.parse(v) : implicit;
  } catch {
    return implicit;
  }
};
const azi = () => new Date().toISOString().slice(0, 10);
const licentaOk = (orgId) => ['activa', 'expira_curand'].includes(licenseState(orgId).status);

function clasa(req, id = req.params.id) {
  const cls = getClassOr404(id);
  requireClassAccess(req.user, cls);
  return cls;
}
function grupa(req) {
  const g = one('SELECT * FROM ir_grupe WHERE id = ? AND active = 1', Number(req.params.gid));
  if (!g) throw new HttpError(404, 'Grupa nu există.');
  return { g, cls: clasa(req, g.class_id) };
}
const eleviClasa = (cls) => all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
const elevOut = (s) => ({ id: s.id, first_name: s.first_name, last_name: s.last_name, gender: s.gender, nume: `${s.first_name} ${s.last_name}`.trim() });
const grupaOut = (g) => ({ id: g.id, nume: g.nume, materie: g.materie, zile: json(g.zile, []), ora: g.ora, elevi: json(g.elevi, []), created_at: g.created_at });
const domeniiOut = () => Object.fromEntries(Object.entries(IR.DOMENII).map(([m, l]) => [m, l.map(([cheie, nume, icon]) => ({ cheie, nume, icon }))]));

/** Ultima evaluare de fiecare tip și materie: rezultatele pe elevi. */
function ultimele(cls) {
  const out = { initiala: {}, progres: {} };
  for (const h of IR.evaluari(cls.id)) {
    const o = json(h.options, {});
    if (!out[o.ir] || out[o.ir][o.subject]) continue;
    out[o.ir][o.subject] = { h, rez: IR.rezultateEvaluare(h) };
  }
  return out;
}

function validGrupa(cls, b) {
  const nume = str(b.nume, 'Numele grupei', { max: 60 });
  const materie = oneOf(b.materie || 'ambele', 'Materia', ['romana', 'matematica', 'ambele']);
  const zile = [...new Set((Array.isArray(b.zile) ? b.zile : []).map(Number))].filter((z) => z >= 1 && z <= 5).sort();
  const ora = b.ora ? str(b.ora, 'Ora', { max: 20 }) : null;
  const ids = [...new Set((Array.isArray(b.elevi) ? b.elevi : []).map(Number))];
  if (!ids.length) throw new HttpError(400, 'Alege copiii grupei.');
  if (ids.length > 12) throw new HttpError(400, 'O grupă ÎR are cel mult 12 copii.');
  const buni = all(`SELECT id FROM students WHERE class_id = ? AND active = 1 AND id IN (${ids.map(() => '?').join(',')})`, cls.id, ...ids).map((x) => x.id);
  if (buni.length !== ids.length) throw new HttpError(400, 'Unii copii aleși nu sunt în această clasă.');
  return { nume, materie, zile, ora, elevi: ids };
}

// ---------- pagina ÎR a clasei ----------
router.get('/classes/:id/ir', (req, res) => {
  const cls = clasa(req);
  const elevi = eleviClasa(cls);
  const u = ultimele(cls);
  const ir = new Map(all('SELECT * FROM ir_elevi WHERE class_id = ?', cls.id).map((r) => [r.student_id, r]));
  const grupe = all('SELECT * FROM ir_grupe WHERE class_id = ? AND active = 1 ORDER BY id', cls.id).map(grupaOut);
  const inGrupa = new Map(grupe.flatMap((g) => g.elevi.map((id) => [id, g.id])));
  const sedinte = new Map(all(`SELECT grupa_id, COUNT(*) AS n, MAX(zi) AS ultima FROM ir_sedinte WHERE grupa_id IN (SELECT id FROM ir_grupe WHERE class_id = ? AND active = 1) GROUP BY grupa_id`, cls.id).map((r) => [r.grupa_id, r]));
  const rezultatePe = (tip) => Object.fromEntries(IR.MATERII.map((m) => [m, u[tip][m]?.rez || new Map()]));
  res.json({
    clasa: { id: cls.id, name: className(cls), grade: cls.grade },
    domenii: domeniiOut(),
    praguri: { formata: IR.PRAG_FORMAT, in_curs: IR.PRAG_IN_CURS },
    evaluari: IR.evaluari(cls.id).slice(0, 20).map((h) => {
      const t = temaOut(h);
      return { id: t.id, code: t.code, title: t.title, tip: t.options.ir, materie: t.options.subject, sursa: t.options.sursa, count: t.count, created_at: t.created_at, closed: t.closed, trimise: one('SELECT COUNT(*) AS n FROM homework_results WHERE homework_id = ?', h.id).n };
    }),
    elevi: elevi.map((s) => {
      const x = ir.get(s.id);
      const rez = (tip) => Object.fromEntries(IR.MATERII.map((m) => [m, u[tip][m]?.rez.get(s.id) || null]));
      return { ...elevOut(s), initiala: rez('initiala'), progres: rez('progres'), acord_la: x?.acord_la || null, retras_la: x?.retras_la || null, grupa: inGrupa.get(s.id) || null };
    }),
    grupe: grupe.map((g) => ({ ...g, sedinte: sedinte.get(g.id)?.n || 0, ultima: sedinte.get(g.id)?.ultima || null })),
    propuse: IR.propuneGrupe(elevi, rezultatePe('initiala')),
  });
});

// ---------- evaluarea inițială / de progres ----------
router.post('/classes/:id/ir/evaluare', (req, res) => {
  const cls = clasa(req);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  if (!(cls.grade >= 0 && cls.grade <= 4)) throw new HttpError(400, 'Evaluarea ÎR este pentru clasele CP–IV.');
  const b = req.body || {};
  const materie = oneOf(b.materie, 'Materia', IR.MATERII);
  const tip = oneOf(b.tip || 'initiala', 'Tipul evaluării', ['initiala', 'progres']);
  const count = oneOf(Number(b.count) || (cls.grade === 0 ? 10 : 15), 'Numărul de întrebări', [10, 15, 20]);
  const { sursa, intrebari } = IR.intrebariEvaluare(cls.grade, materie, tip, count);
  if (intrebari.length < Math.min(count, 8)) throw new HttpError(409, `Întrebările pentru ${sursa ? `clasa a ${['', 'I', 'II-a', 'III-a', 'IV-a'][sursa]}` : 'clasa pregătitoare'} la ${IR.NUME_MATERIE[materie]} sunt încă în pregătire. Încearcă evaluarea de alt tip sau revino peste câteva zile.`);
  const lessons = [...new Set(intrebari.map((q) => q.lectie))];
  const title = str(b.title || `${tip === 'initiala' ? 'Evaluare inițială' : 'Evaluare de progres'} · ${IR.NUME_MATERIE[materie]}`, 'Titlul', { max: 80 });
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, kind, show_answers, feedback, only_students, options, fixed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)',
    cls.org_id, cls.id, req.user.id, codNou(), title, cls.grade, JSON.stringify(lessons), JSON.stringify([materie]), 'normal', intrebari.length, 'test', '[]',
    JSON.stringify({ ir: tip, subject: materie, sursa }), JSON.stringify(intrebari),
  );
  log(req.user.id, cls.org_id, 'evaluare ÎR', { evaluare: title, clasa: className(cls) });
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

/** Rezultatele unei evaluări pe domenii: copiii pe rânduri, domeniile pe coloane. */
router.get('/ir/evaluare/:hid', (req, res) => {
  const h = one("SELECT * FROM homework WHERE id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NOT NULL", Number(req.params.hid));
  if (!h) throw new HttpError(404, 'Evaluarea nu există.');
  const cls = clasa(req, h.class_id);
  const t = temaOut(h);
  const rez = IR.rezultateEvaluare(h);
  const elevi = eleviClasa(cls);
  const domenii = IR.DOMENII[t.options.subject].map(([cheie, nume, icon]) => ({ cheie, nume, icon })).filter((d) => t.lessons.some((l) => IR.lectiaProgramei(l)?.domeniu === d.cheie));
  const clasaDom = IR.peDomenii(all('SELECT lesson, correct FROM answers WHERE homework_id = ?', h.id));
  res.json({
    evaluare: { ...t, tip: t.options.ir, materie: t.options.subject, sursa: t.options.sursa },
    clasa: { id: cls.id, name: className(cls), grade: cls.grade },
    domenii: domenii.map((d) => ({ ...d, clasa: clasaDom[d.cheie] || null })),
    elevi: elevi.map((s) => ({ ...elevOut(s), rezultat: rez.get(s.id) || null })),
    grele: all(`SELECT prompt, answer, lesson, COUNT(*) AS total, SUM(1 - correct) AS gresite FROM answers WHERE homework_id = ? GROUP BY cheie HAVING gresite >= 1 ORDER BY gresite DESC, total DESC LIMIT 6`, h.id),
  });
});

// ---------- grupele ----------
router.post('/classes/:id/ir/grupe', (req, res) => {
  const cls = clasa(req);
  const g = validGrupa(cls, req.body || {});
  const r = tx(() => {
    // un copil e într-o singură grupă ÎR
    for (const x of all('SELECT * FROM ir_grupe WHERE class_id = ? AND active = 1', cls.id)) {
      const ramasi = json(x.elevi, []).filter((id) => !g.elevi.includes(id));
      run('UPDATE ir_grupe SET elevi = ? WHERE id = ?', JSON.stringify(ramasi), x.id);
    }
    return run('INSERT INTO ir_grupe (org_id, class_id, nume, materie, zile, ora, elevi, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', cls.org_id, cls.id, g.nume, g.materie, JSON.stringify(g.zile), g.ora, JSON.stringify(g.elevi), req.user.id);
  });
  log(req.user.id, cls.org_id, 'grupă ÎR', { grupa: g.nume, clasa: className(cls), copii: g.elevi.length });
  res.status(201).json({ grupa: grupaOut(one('SELECT * FROM ir_grupe WHERE id = ?', Number(r.lastInsertRowid))) });
});

router.put('/ir/grupe/:gid', (req, res) => {
  const { g, cls } = grupa(req);
  const x = validGrupa(cls, { ...grupaOut(g), ...req.body });
  tx(() => {
    for (const alta of all('SELECT * FROM ir_grupe WHERE class_id = ? AND active = 1 AND id != ?', cls.id, g.id)) {
      run('UPDATE ir_grupe SET elevi = ? WHERE id = ?', JSON.stringify(json(alta.elevi, []).filter((id) => !x.elevi.includes(id))), alta.id);
    }
    run('UPDATE ir_grupe SET nume = ?, materie = ?, zile = ?, ora = ?, elevi = ? WHERE id = ?', x.nume, x.materie, JSON.stringify(x.zile), x.ora, JSON.stringify(x.elevi), g.id);
  });
  res.json({ grupa: grupaOut(one('SELECT * FROM ir_grupe WHERE id = ?', g.id)) });
});

/** Grupa se închide (catalogul ei rămâne în fișele copiilor). */
router.delete('/ir/grupe/:gid', (req, res) => {
  const { g } = grupa(req);
  run('UPDATE ir_grupe SET active = 0 WHERE id = ?', g.id);
  res.json({ ok: true });
});

// ---------- ora remedială ----------
router.get('/ir/grupe/:gid/ora', async (req, res) => {
  const { g, cls } = grupa(req);
  await LA.incarca();
  const materie = IR.MATERII.includes(req.query.materie) ? req.query.materie : g.materie !== 'ambele' ? g.materie : 'romana';
  const plan = IR.planOra({ grupa: g, gradeClasa: cls.grade, materie, domeniu: String(req.query.domeniu || ''), lectie: String(req.query.lectie || ''), LA });
  if (!plan) throw new HttpError(409, 'Încă nu sunt întrebări pentru această materie la clasa voastră.');
  const ids = json(g.elevi, []);
  res.json({ grupa: grupaOut(g), clasa: { id: cls.id, name: className(cls), grade: cls.grade }, materie, ...plan, copii: eleviClasa(cls).filter((s) => ids.includes(s.id)).map(elevOut) });
});

/** Biletul de ieșire al grupei: 5 întrebări din lecția orei, doar pentru copiii grupei. */
router.post('/ir/grupe/:gid/bilet', (req, res) => {
  const { g, cls } = grupa(req);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  const l = IR.lectiaProgramei(String(req.body?.lectie || ''));
  if (!l) throw new HttpError(400, 'Alege lecția orei.');
  const intrebari = IR.intrebariBilet(l.id);
  if (intrebari.length < 3) throw new HttpError(409, 'Lecția nu are destule întrebări pentru bilet.');
  const elevi = json(g.elevi, []);
  const prezenti = (Array.isArray(req.body?.prezenti) ? req.body.prezenti.map(Number) : elevi).filter((id) => elevi.includes(id));
  run("UPDATE homework SET active = 0 WHERE class_id = ? AND kind = 'bilet' AND active = 1 AND COALESCE(json_extract(options, '$.recap'), 0) = 0", cls.id);
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, kind, show_answers, feedback, only_students, closes_at, options, fixed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?, ?)',
    cls.org_id, cls.id, req.user.id, codNou(), `ÎR · ${l.titlu}`.slice(0, 80), cls.grade, JSON.stringify([l.id]), JSON.stringify([l.materie]), 'normal', intrebari.length, 'bilet',
    JSON.stringify(prezenti.length ? prezenti : elevi), new Date(Date.now() + 30 * 60_000).toISOString(), JSON.stringify({ ir_grupa: g.id }), JSON.stringify(intrebari),
  );
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

// ---------- catalogul ÎR ----------
router.post('/ir/grupe/:gid/sedinta', (req, res) => {
  const { g } = grupa(req);
  const b = req.body || {};
  const zi = date(b.zi || azi(), 'Data');
  if (zi > azi()) throw new HttpError(400, 'Data nu poate fi în viitor.');
  const inscrisi = json(g.elevi, []);
  const prezenti = [...new Set((Array.isArray(b.prezenti) ? b.prezenti : []).map(Number))].filter((id) => inscrisi.includes(id));
  const materie = IR.MATERII.includes(b.materie) ? b.materie : null;
  const lectie = IR.lectiaProgramei(String(b.lectie || '')) ? String(b.lectie) : null;
  const tema = str(b.tema, 'Ce ați lucrat', { required: false, max: 300 }) || (lectie ? IR.lectiaProgramei(lectie).titlu : '');
  const vechi = one('SELECT inscrisi FROM ir_sedinte WHERE grupa_id = ? AND zi = ?', g.id, zi);
  run(
    `INSERT INTO ir_sedinte (grupa_id, zi, materie, lectie, tema, inscrisi, prezenti, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (grupa_id, zi) DO UPDATE SET materie = COALESCE(excluded.materie, materie), lectie = COALESCE(excluded.lectie, lectie), tema = CASE WHEN excluded.tema != '' THEN excluded.tema ELSE tema END, prezenti = excluded.prezenti, updated_at = datetime('now')`,
    g.id, zi, materie, lectie, tema, vechi ? vechi.inscrisi : JSON.stringify(inscrisi), JSON.stringify(prezenti), req.user.id,
  );
  res.json({ ok: true, zi });
});

router.delete('/ir/grupe/:gid/sedinta/:zi', (req, res) => {
  const { g } = grupa(req);
  run('DELETE FROM ir_sedinte WHERE grupa_id = ? AND zi = ?', g.id, String(req.params.zi));
  res.json({ ok: true });
});

/** Catalogul unei luni: ședințele (cu tema) pe coloane, copiii pe rânduri, și absențele fiecăruia. */
router.get('/ir/grupe/:gid/catalog', (req, res) => {
  const { g, cls } = grupa(req);
  const luna = /^\d{4}-\d{2}$/.test(String(req.query.luna || '')) ? String(req.query.luna) : azi().slice(0, 7);
  const sedinte = all('SELECT * FROM ir_sedinte WHERE grupa_id = ? AND substr(zi, 1, 7) = ? ORDER BY zi', g.id, luna).map((s) => ({ zi: s.zi, materie: s.materie, lectie: s.lectie, tema: s.tema, inscrisi: json(s.inscrisi, []), prezenti: json(s.prezenti, []) }));
  const ids = new Set([...json(g.elevi, []), ...sedinte.flatMap((s) => s.inscrisi)]);
  const elevi = eleviClasa(cls).filter((s) => ids.has(s.id)).map((s) => {
    const inscris = sedinte.filter((x) => x.inscrisi.includes(s.id));
    const prezent = inscris.filter((x) => x.prezenti.includes(s.id)).length;
    return { ...elevOut(s), sedinte: inscris.length, prezent, absente: inscris.length - prezent };
  });
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const prof = one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id || req.user.id);
  res.json({ grupa: grupaOut(g), clasa: { id: cls.id, name: className(cls), grade: cls.grade, an: cls.school_year }, scoala: org?.name || '', profesor: prof?.name || '', luna, sedinte, elevi, luni: all('SELECT DISTINCT substr(zi, 1, 7) AS l FROM ir_sedinte WHERE grupa_id = ? ORDER BY l DESC', g.id).map((r) => r.l) });
});

// ---------- copilul: acordul părintelui, obiective, observații, fișa de progres ----------
function elev(req) {
  const s = one('SELECT * FROM students WHERE id = ? AND active = 1', Number(req.params.sid));
  if (!s || !s.class_id) throw new HttpError(404, 'Elevul nu există.');
  return { s, cls: clasa(req, s.class_id) };
}

router.put('/ir/elevi/:sid', (req, res) => {
  const { s, cls } = elev(req);
  const b = req.body || {};
  const v = one('SELECT * FROM ir_elevi WHERE student_id = ?', s.id) || {};
  const dataSau = (k, label) => (k in b ? (b[k] ? date(b[k], label) : null) : v[k] ?? null);
  const acord = dataSau('acord_la', 'Data acordului');
  const retras = dataSau('retras_la', 'Data retragerii');
  const obiective = 'obiective' in b ? str(b.obiective, 'Obiective', { required: false, max: 2000 }) || '' : v.obiective || '';
  const observatii = 'observatii' in b ? str(b.observatii, 'Observații', { required: false, max: 2000 }) || '' : v.observatii || '';
  run(
    `INSERT INTO ir_elevi (student_id, class_id, acord_la, retras_la, obiective, observatii) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (student_id) DO UPDATE SET class_id = excluded.class_id, acord_la = excluded.acord_la, retras_la = excluded.retras_la, obiective = excluded.obiective, observatii = excluded.observatii, updated_at = datetime('now')`,
    s.id, cls.id, acord, retras, obiective, observatii,
  );
  res.json({ ok: true, acord_la: acord, retras_la: retras, obiective, observatii });
});

/** Fișa de progres individual: evaluările pe domenii (de la prima la ultima), cum merge acum, prezența, ce s-a lucrat. */
router.get('/ir/elevi/:sid/fisa', (req, res) => {
  const { s, cls } = elev(req);
  const x = one('SELECT * FROM ir_elevi WHERE student_id = ?', s.id);
  const ev = IR.evaluari(cls.id).reverse().map((h) => {
    const r = IR.rezultateEvaluare(h).get(s.id);
    const o = json(h.options, {});
    return r ? { id: h.id, title: h.title, tip: o.ir, materie: o.subject, data: h.created_at.slice(0, 10), ...r } : null;
  }).filter(Boolean);
  const sedinte = all(
    `SELECT s.*, g.nume AS grupa FROM ir_sedinte s JOIN ir_grupe g ON g.id = s.grupa_id WHERE g.class_id = ? ORDER BY s.zi`,
    cls.id,
  ).filter((r) => json(r.inscrisi, []).includes(s.id)).map((r) => ({ zi: r.zi, grupa: r.grupa, materie: r.materie, tema: r.tema, prezent: json(r.prezenti, []).includes(s.id) }));
  const bilete = all(
    `SELECT h.title, h.created_at, r.correct, r.total FROM homework_results r JOIN homework h ON h.id = r.homework_id WHERE r.student_id = ? AND h.kind = 'bilet' AND json_extract(h.options, '$.ir_grupa') IS NOT NULL ORDER BY h.id`,
    s.id,
  );
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const prof = one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id || req.user.id);
  res.json({
    elev: elevOut(s),
    clasa: { id: cls.id, name: className(cls), grade: cls.grade, an: cls.school_year },
    scoala: org?.name || '',
    profesor: prof?.name || '',
    domenii: domeniiOut(),
    stari: IR.STARI,
    acord_la: x?.acord_la || null,
    retras_la: x?.retras_la || null,
    obiective: x?.obiective || '',
    observatii: x?.observatii || '',
    evaluari: ev,
    acum: Object.fromEntries(IR.MATERII.map((m) => [m, IR.curent(s.id, m)])),
    prezenta: { sedinte: sedinte.length, prezent: sedinte.filter((r) => r.prezent).length },
    sedinte: sedinte.slice(-30),
    bilete: bilete.slice(-20),
    fluenta: require('./literatie').aleElevului(s.id, 12),
  });
});

module.exports = router;

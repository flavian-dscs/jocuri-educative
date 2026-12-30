'use strict';
// Rutele pentru învățarea remedială (ÎR): evaluarea inițială, grupele, ora remedială, catalogul ÎR și fișa de progres.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, isOrgAdmin, requireOrgMember, classRights } = require('../auth');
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
  if (!ids.length) throw new HttpError(400, 'Alegeți copiii grupei.');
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
  if (intrebari.length < Math.min(count, 8)) throw new HttpError(409, `Întrebările pentru ${sursa ? `clasa a ${['', 'I', 'II-a', 'III-a', 'IV-a'][sursa]}` : 'clasa pregătitoare'} la ${IR.NUME_MATERIE[materie]} sunt încă în pregătire. Încercați evaluarea de alt tip sau reveniți peste câteva zile.`);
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
  const { g, cls } = grupa(req);
  // 🔒 grupa o închide cine a făcut-o, învățătorul clasei sau directorul (testarea v139)
  if (g.created_by !== req.user.id && !classRights(req.user, cls).manage) throw new HttpError(403, 'Grupa o închide cine a făcut-o sau învățătorul clasei.');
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
  if (!l) throw new HttpError(400, 'Alegeți lecția orei.');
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

// ---------- planul individualizat de învățare (PII) ----------
const STARI_OBIECTIV = { nou: 'neînceput', in_curs: 'în lucru', atins: 'atins' };
const plus = (zi, luni) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + luni);
  return d.toISOString().slice(0, 10);
};

/** Domeniile de lucru propuse: din ultimele evaluări ÎR ale copilului (ce nu e formată), altfel din răspunsurile recente. */
function domeniiDeLucru(s, cls) {
  const u = ultimele(cls);
  const out = [];
  for (const m of IR.MATERII) {
    const r = u.progres[m]?.rez.get(s.id) || u.initiala[m]?.rez.get(s.id);
    const dom = r ? r.domenii : IR.curent(s.id, m);
    for (const d of Object.values(dom)) if (d.stare && d.stare !== 'formata') out.push({ materie: m, domeniu: d.domeniu, procent: d.procent, stare: d.stare, din: r ? 'evaluare' : 'activitate' });
  }
  return out.sort((a, b) => a.procent - b.procent);
}

const piiOut = (p) => p && ({ inceput: p.inceput, revizuire: p.revizuire, obiective: json(p.obiective, []), sprijin: p.sprijin, familie: p.familie, responsabil: p.responsabil, updated_at: p.updated_at });

router.get('/ir/elevi/:sid/pii', (req, res) => {
  const { s, cls } = elev(req);
  const p = one('SELECT * FROM ir_pii WHERE student_id = ?', s.id);
  const lucru = domeniiDeLucru(s, cls);
  const org = one('SELECT name FROM organizations WHERE id = ?', cls.org_id);
  const prof = one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id || req.user.id);
  const x = one('SELECT * FROM ir_elevi WHERE student_id = ?', s.id);
  const teme = all("SELECT h.id, h.title, h.created_at, h.due_on, r.best_correct, r.total FROM homework h LEFT JOIN homework_results r ON r.homework_id = h.id AND r.student_id = ? WHERE h.class_id = ? AND h.kind = 'tema' AND json_extract(h.options, '$.ir_recuperare') IS NOT NULL AND EXISTS (SELECT 1 FROM json_each(h.only_students) WHERE value = ?) ORDER BY h.id DESC LIMIT 12", s.id, cls.id, s.id);
  res.json({
    elev: elevOut(s),
    clasa: { id: cls.id, name: className(cls), grade: cls.grade, an: cls.school_year },
    scoala: org?.name || '',
    profesor: prof?.name || '',
    acord_la: x?.acord_la || null,
    domenii: domeniiOut(),
    stari: IR.STARI,
    stari_obiectiv: STARI_OBIECTIV,
    pii: piiOut(p),
    // propunerea, dacă nu există încă un plan: câte un obiectiv pentru fiecare domeniu de lucru (cel mult 4)
    propunere: {
      inceput: azi(),
      revizuire: plus(azi(), 3),
      obiective: (lucru.length ? lucru : [{ materie: 'romana', domeniu: 'citire', procent: null }, { materie: 'matematica', domeniu: 'calcul', procent: null }]).slice(0, 4).map((d) => ({ materie: d.materie, domeniu: d.domeniu, obiectiv: IR.OBIECTIV[d.domeniu] || '', activitati: IR.ACTIVITATI, termen: plus(azi(), 3), stare: 'nou', start: d.procent })),
      sprijin: 'Ore remediale în grupă mică, de 2 ori pe săptămână; sarcini scurte, cu sprijin vizual; lauda pentru fiecare pas.',
      familie: 'Părintele vede tema de recuperare în linkul pentru părinți și îl încurajează pe copil să o facă (10–15 minute pe zi).',
      responsabil: prof?.name || '',
    },
    lucru,
    acum: Object.fromEntries(IR.MATERII.map((m) => [m, IR.curent(s.id, m)])),
    teme: teme.map((t) => ({ id: t.id, title: t.title, data: t.created_at.slice(0, 10), due_on: t.due_on, facuta: t.total != null, corecte: t.best_correct, total: t.total })),
  });
});

router.put('/ir/elevi/:sid/pii', (req, res) => {
  const { s, cls } = elev(req);
  const b = req.body || {};
  const inceput = date(b.inceput, 'Data începerii');
  const revizuire = b.revizuire ? date(b.revizuire, 'Data revizuirii') : null;
  const lista = Array.isArray(b.obiective) ? b.obiective : [];
  if (lista.length > 12) throw new HttpError(400, 'Un plan are cel mult 12 obiective.');
  const obiective = lista.map((o, i) => {
    const materie = oneOf(o?.materie, `Materia (obiectivul ${i + 1})`, IR.MATERII);
    const domeniu = oneOf(o?.domeniu, `Domeniul (obiectivul ${i + 1})`, IR.DOMENII[materie].map(([k]) => k));
    return {
      materie, domeniu,
      obiectiv: str(o.obiectiv, `Obiectivul ${i + 1}`, { max: 400 }),
      activitati: str(o.activitati, 'Activitățile', { required: false, max: 600 }) || '',
      termen: o.termen ? date(o.termen, 'Termenul') : null,
      stare: oneOf(o.stare || 'nou', 'Starea', Object.keys(STARI_OBIECTIV)),
      start: o.start == null || o.start === '' ? null : int(o.start, 'Punctul de plecare', { min: 0, max: 100 }),
    };
  });
  if (!obiective.length) throw new HttpError(400, 'Planul are nevoie de cel puțin un obiectiv.');
  const txt = (k, label) => str(b[k], label, { required: false, max: 1500 }) || '';
  run(
    `INSERT INTO ir_pii (student_id, class_id, inceput, revizuire, obiective, sprijin, familie, responsabil, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (student_id) DO UPDATE SET class_id = excluded.class_id, inceput = excluded.inceput, revizuire = excluded.revizuire, obiective = excluded.obiective, sprijin = excluded.sprijin, familie = excluded.familie, responsabil = excluded.responsabil, updated_by = excluded.updated_by, updated_at = datetime('now')`,
    s.id, cls.id, inceput, revizuire, JSON.stringify(obiective), txt('sprijin', 'Măsurile de sprijin'), txt('familie', 'Implicarea familiei'), str(b.responsabil, 'Responsabilul', { required: false, max: 120 }) || '', req.user.id,
  );
  log(req.user.id, cls.org_id, 'PII salvat', { elev: `${s.first_name} ${s.last_name}`.trim(), clasa: className(cls) });
  res.json({ pii: piiOut(one('SELECT * FROM ir_pii WHERE student_id = ?', s.id)) });
});

// ---------- tema de recuperare acasă (doar pentru copilul ales; părintele o vede în linkul lui) ----------
router.post('/ir/elevi/:sid/tema', (req, res) => {
  const { s, cls } = elev(req);
  if (!licentaOk(cls.org_id)) throw new HttpError(402, 'Licența școlii nu este activă.');
  if (!(cls.grade >= 0 && cls.grade <= 4)) throw new HttpError(400, 'Tema de recuperare este pentru clasele CP–IV.');
  const b = req.body || {};
  const materie = oneOf(b.materie, 'Materia', IR.MATERII);
  const chei = IR.DOMENII[materie].map(([k]) => k);
  const domenii = [...new Set((Array.isArray(b.domenii) ? b.domenii : []).map(String))].filter((d) => chei.includes(d));
  if (!domenii.length) throw new HttpError(400, 'Alegeți domeniile de lucru.');
  const count = oneOf(Number(b.count) || 10, 'Numărul de întrebări', [5, 10, 15]);
  const nivel = oneOf(b.nivel || 'usor', 'Nivelul', ['usor', 'normal']);
  const intrebari = IR.intrebariRecuperare(cls.grade, materie, domenii, count, nivel);
  if (intrebari.length < Math.min(count, 5)) throw new HttpError(409, 'Nu am destule întrebări pentru domeniile alese. Alegeți și alt domeniu.');
  if (one("SELECT COUNT(*) AS n FROM homework WHERE class_id = ? AND active = 1 AND kind = 'tema'", cls.id).n >= 30) throw new HttpError(409, 'Clasa are deja 30 de teme deschise. Închide-le pe cele vechi.');
  const numeDom = domenii.map((d) => IR.DOMENIU[d].nume.split(/[ /(]/)[0]).join(', ');
  const title = str(b.title || `Tema de recuperare · ${IR.NUME_MATERIE[materie]} · ${numeDom}`, 'Titlul', { max: 80 });
  const dueOn = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
  const r = run(
    'INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, subjects, level, count, due_on, kind, show_answers, feedback, only_students, options, fixed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1, ?, ?, ?)',
    cls.org_id, cls.id, req.user.id, codNou(), title, cls.grade, JSON.stringify([...new Set(intrebari.map((q) => q.lectie))]), JSON.stringify([materie]), nivel, intrebari.length, dueOn, 'tema',
    JSON.stringify([s.id]), JSON.stringify({ ir_recuperare: true, subject: materie, domenii }), JSON.stringify(intrebari),
  );
  log(req.user.id, cls.org_id, 'temă de recuperare', { elev: `${s.first_name} ${s.last_name}`.trim(), tema: title });
  res.status(201).json({ homework: temaOut(one('SELECT * FROM homework WHERE id = ?', Number(r.lastInsertRowid))) });
});

// ---------- raportul ÎR al școlii (pentru director și echipa PRIMII) ----------
router.get('/orgs/:orgId/ir/raport', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  if (!isOrgAdmin(req.user, orgId) && !require('./primii').inEchipa(req.user, orgId)) throw new HttpError(403, 'Raportul îl văd directorul și echipa de proiect.');
  const an = /^\d{4}-\d{4}$/.test(String(req.query.an || '')) ? String(req.query.an) : null;
  res.json(raportScoalaIR(orgId, an));
});

/** Raportul ÎR al școlii (folosit și de raportul învățării pentru director). */
function raportScoalaIR(orgId, an = null) {
  const clase = all('SELECT * FROM classes WHERE org_id = ? AND active = 1 AND grade BETWEEN 0 AND 4 ORDER BY grade, letter', orgId);
  const out = clase.map((cls) => {
    const elevi = eleviClasa(cls);
    const u = ultimele(cls);
    const ids = new Set(elevi.map((x) => x.id));
    const ir = all('SELECT * FROM ir_elevi WHERE class_id = ?', cls.id).filter((x) => ids.has(x.student_id));
    const grupe = all('SELECT * FROM ir_grupe WHERE class_id = ? AND active = 1', cls.id);
    const inGrupe = new Set(grupe.flatMap((g) => json(g.elevi, [])));
    const sed = all('SELECT s.* FROM ir_sedinte s JOIN ir_grupe g ON g.id = s.grupa_id WHERE g.class_id = ?', cls.id);
    const inscrieri = sed.reduce((n, x) => n + json(x.inscrisi, []).length, 0);
    const prezente = sed.reduce((n, x) => n + json(x.prezenti, []).length, 0);
    const pe = (tip, m) => u[tip][m]?.rez || new Map();
    const materii = Object.fromEntries(IR.MATERII.map((m) => {
      const ini = pe('initiala', m);
      const prog = pe('progres', m);
      const ambele = [...prog.keys()].filter((id) => ini.has(id) && ids.has(id));
      const medie = (map, lista) => (lista.length ? Math.round(lista.reduce((t, id) => t + map.get(id).procent, 0) / lista.length) : null);
      const evaluati = [...ini.keys()].filter((id) => ids.has(id));
      return [m, {
        evaluati: evaluati.length,
        nevoie: evaluati.filter((id) => ini.get(id).nevoie).length,
        initial: medie(ini, evaluati),
        // progresul: aceiași copii, la evaluarea inițială și la cea de progres
        reevaluati: ambele.length,
        de_la: medie(ini, ambele),
        la: medie(prog, ambele),
        au_crescut: ambele.filter((id) => prog.get(id).procent > ini.get(id).procent).length,
      }];
    }));
    const fl = all('SELECT student_id, cpm, acuratete FROM lectura_fluenta WHERE class_id = ? ORDER BY zi DESC, id DESC', cls.id);
    const ultimaFl = new Map();
    for (const f of fl) if (!ultimaFl.has(f.student_id) && ids.has(f.student_id)) ultimaFl.set(f.student_id, f);
    const L = require('./literatie');
    const reper = L.REPERE[cls.grade];
    return {
      id: cls.id, nume: className(cls), grade: cls.grade, elevi: elevi.length,
      in_ir: ir.filter((x) => x.acord_la && !x.retras_la).length,
      in_grupe: [...inGrupe].filter((id) => ids.has(id)).length,
      grupe: grupe.length,
      pii: one('SELECT COUNT(*) AS n FROM ir_pii WHERE class_id = ?', cls.id).n,
      sedinte: sed.length,
      prezenta: inscrieri ? Math.round((100 * prezente) / inscrieri) : null,
      teme_recuperare: one("SELECT COUNT(*) AS n FROM homework WHERE class_id = ? AND kind = 'tema' AND json_extract(options, '$.ir_recuperare') IS NOT NULL", cls.id).n,
      materii,
      fluenta: ultimaFl.size ? { masurati: ultimaFl.size, sub_reper: reper ? [...ultimaFl.values()].filter((f) => f.cpm < reper[0]).length : null, reper } : null,
    };
  });
  const sum = (k) => out.reduce((t, c) => t + (c[k] || 0), 0);
  return {
    scoala: one('SELECT name FROM organizations WHERE id = ?', orgId)?.name || '',
    an,
    total: { clase: out.length, elevi: sum('elevi'), in_ir: sum('in_ir'), in_grupe: sum('in_grupe'), grupe: sum('grupe'), pii: sum('pii'), sedinte: sum('sedinte'), teme_recuperare: sum('teme_recuperare') },
    clase: out,
    materii: IR.NUME_MATERIE,
  };
}

module.exports = router;
module.exports.raportScoalaIR = raportScoalaIR;

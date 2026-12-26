'use strict';
// 📅 Planificarea calendaristică (învățători, clasele CP–IV).
// Pentru fiecare materie din programa clasei, aplicația propune planificarea pe anul școlar: unitățile de învățare din
// programă (în ordinea lor), competențele specifice și conținuturile lecțiilor, orele repartizate proporțional cu
// lecțiile și săptămânile luate din calendarul oficial (calendar.js: modulele, vacanțele, vacanța intersemestrială a
// școlii). Învățătorul schimbă tot (titluri, competențe, conținuturi, ore, ordinea, observațiile), marchează săptămânile
// „Școala altfel” și „Săptămâna verde” (fără ore obișnuite), o salvează ca finală, o tipărește sau o descarcă pentru Excel.
// Coloanele sunt cele obișnuite ale planificării calendaristice; nu e un formular oficial: școala poate cere altă formă.
const express = require('express');
const fs = require('fs');
const path = require('path');
const { db, one, all, run, log } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, classRights } = require('../auth');
const { className } = require('../domain');
const C = require('../calendar');
const { str, int, oneOf } = require('../validate');

db.exec(`
CREATE TABLE IF NOT EXISTS plan_cal (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  materie     TEXT NOT NULL,
  an          TEXT NOT NULL,
  ore_sapt    INTEGER NOT NULL,
  randuri     TEXT NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'ciorna',
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (class_id, materie, an)
);
CREATE TABLE IF NOT EXISTS plan_cal_setari (
  class_id          INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  an                TEXT NOT NULL,
  scoala_altfel     TEXT,
  saptamana_verde   TEXT,
  PRIMARY KEY (class_id, an)
);
`);

const MAX_RANDURI = 60;
const MAX_TEXT = 3000;

// ---------------------------------------------------------------- programele
const DIR = path.join(__dirname, '..', '..', 'curriculum');
let cache = null;
function programe() {
  if (cache) return cache;
  cache = new Map();
  for (const f of fs.readdirSync(path.join(DIR, 'programe')).filter((x) => x.endsWith('.json'))) {
    const p = JSON.parse(fs.readFileSync(path.join(DIR, 'programe', f), 'utf8'));
    let comp = null;
    const fc = path.join(DIR, 'competente', f);
    if (fs.existsSync(fc)) comp = JSON.parse(fs.readFileSync(fc, 'utf8')).specifice || null;
    cache.set(`${p.clasa}-${p.materie}`, { ...p, competente_text: comp });
  }
  return cache;
}
const programa = (grade, materie) => programe().get(`${grade}-${materie}`) || null;
const materiiClasa = (grade) => [...programe().values()].filter((p) => p.clasa === grade);
// textul unei competențe specifice („1.2”), dacă îl avem
function textCompetenta(p, cod) {
  const s = p?.competente_text;
  if (!s) return null;
  if (Array.isArray(s)) return s.find((x) => x.cod === cod)?.text || null;
  const v = s[cod];
  return typeof v === 'string' ? v : v?.text || null;
}

// ---------------------------------------------------------------- săptămânile anului
const anCalendar = (nume) => C.ANI.find((a) => a.nume === nume) || null;
const anCurent = () => (C.ANI.find((a) => require('./zi').ziRo() <= C.plus(a.sfarsit, 80)) || C.ANI.at(-1)).nume;

/** Săptămânile de cursuri ale anului (cele cu măcar o zi de curs), numerotate S1…, cu modulul și zilele libere. */
function saptamani(an, lunea) {
  const zile = [];
  let nr = 0;
  for (let w = C.luni(an.start); w <= an.sfarsit; w = C.plus(w, 7)) {
    const lucr = [0, 1, 2, 3, 4].map((i) => C.plus(w, i)).filter((d) => d >= an.start && d <= an.sfarsit);
    const info = lucr.map((d) => C.zi(d, lunea));
    if (!info.some((x) => x.tip === 'curs' || x.tip === 'libera')) continue;
    nr++;
    const prima = lucr[info.findIndex((x) => x.tip === 'curs' || x.tip === 'libera')];
    const poz = C.pozitie(prima, lunea);
    zile.push({
      nr,
      luni: w,
      vineri: C.plus(w, 4),
      modul: poz?.modul || null,
      libere: info.filter((x) => x.tip === 'libera').map((x) => `${x.zi.slice(8, 10)}.${x.zi.slice(5, 7)} ${x.nume}`),
    });
  }
  return zile;
}

function contextClasa(cls, anNume) {
  const an = anCalendar(anNume);
  if (!an) throw new HttpError(400, 'Nu avem încă structura acestui an școlar (o adăugăm când apare ordinul ministrului).');
  const aleasa = C.mobilaScolii(cls.org_id);
  const lunea = aleasa && an.mobila.includes(aleasa) ? aleasa : an.mobila[0];
  const st = one('SELECT scoala_altfel, saptamana_verde FROM plan_cal_setari WHERE class_id = ? AND an = ?', cls.id, an.nume) || {};
  const sapt = saptamani(an, lunea).map((s) => ({
    ...s,
    speciala: s.luni === st.scoala_altfel ? 'Școala altfel' : s.luni === st.saptamana_verde ? 'Săptămâna verde' : null,
  }));
  return { an, lunea, mobila_aleasa: !!(aleasa && an.mobila.includes(aleasa)), setari: { scoala_altfel: st.scoala_altfel || null, saptamana_verde: st.saptamana_verde || null }, sapt };
}

// ---------------------------------------------------------------- propunerea
const listaCompetente = (lectii) => [...new Set(lectii.flatMap((l) => l.competente || []))]
  .sort((a, b) => a.split('.').map(Number).reduce((r, x, i) => r || x - Number(b.split('.')[i] || 0), 0));

/** Repartizează `total` ore pe greutăți, cu cel puțin 1 oră fiecare (metoda resturilor celor mai mari). */
function repartizeaza(total, greutati) {
  const n = greutati.length;
  if (!n) return [];
  if (total <= n) return greutati.map((_, i) => (i < total ? 1 : 0));
  const rest = total - n;
  const sum = greutati.reduce((a, b) => a + b, 0) || n;
  const exact = greutati.map((g) => (rest * g) / sum);
  const ore = exact.map((x) => 1 + Math.floor(x));
  let ramase = total - ore.reduce((a, b) => a + b, 0);
  const ord = exact.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; ramase > 0; k = (k + 1) % n, ramase--) ore[ord[k][1]]++;
  return ore;
}

function propune(grade, materie, oreSapt, saptDisponibile) {
  const p = programa(grade, materie);
  if (!p) throw new HttpError(404, 'Nu avem programa acestei materii.');
  const total = oreSapt * saptDisponibile;
  const randuri = [];
  const recapInitial = grade >= 1 ? oreSapt : 0;
  const recapFinal = oreSapt;
  const oreUnitati = repartizeaza(Math.max(p.unitati.length, total - recapInitial - recapFinal), p.unitati.map((u) => u.lectii.length || 1));
  if (recapInitial) randuri.push({ tip: 'recap', titlu: 'Recapitulare și evaluare inițială', competente: '', continuturi: 'Recapitularea materiei din clasa anterioară. Evaluarea inițială.', ore: recapInitial, observatii: '' });
  p.unitati.forEach((u, i) => randuri.push({
    tip: 'unitate',
    titlu: u.titlu,
    competente: listaCompetente(u.lectii).join(', '),
    continuturi: u.lectii.map((l) => l.titlu).join('; '),
    ore: oreUnitati[i],
    observatii: oreUnitati[i] > 2 ? 'Include recapitularea și evaluarea unității.' : '',
  }));
  randuri.push({ tip: 'recap', titlu: 'Recapitulare finală', competente: '', continuturi: 'Recapitularea materiei din anul școlar. Evaluarea finală.', ore: recapFinal, observatii: '' });
  return randuri;
}

/** Pune săptămânile pe rânduri: orele se așază la rând în săptămânile de cursuri (fără cele speciale). */
function aseaza(randuri, oreSapt, sapt) {
  const libere = sapt.filter((s) => !s.speciala);
  let ora = 0; // câte ore s-au folosit până acum
  return randuri.map((r) => {
    const ore = Math.max(0, Number(r.ore) || 0);
    if (!ore || !oreSapt) return { ...r, sapt: null };
    const a = Math.floor(ora / oreSapt);
    const b = Math.floor((ora + ore - 1) / oreSapt);
    ora += ore;
    const sa = libere[a];
    const sb = libere[Math.min(b, libere.length - 1)];
    return {
      ...r,
      sapt: sa ? { de: sa.nr, pana: sb.nr, luni: sa.luni, vineri: sb.vineri, module: [...new Set(libere.slice(a, b + 1).map((s) => s.modul))].filter(Boolean), peste: b >= libere.length } : { de: null, pana: null, peste: true },
    };
  });
}

function curata(randuri) {
  if (!Array.isArray(randuri)) throw new HttpError(400, 'Planificarea nu are rânduri.');
  if (randuri.length > MAX_RANDURI) throw new HttpError(400, `Cel mult ${MAX_RANDURI} de rânduri.`);
  return randuri.map((r, i) => {
    const titlu = String(r?.titlu ?? '').trim().slice(0, 200);
    if (!titlu) throw new HttpError(400, `Rândul ${i + 1} nu are titlu.`);
    const ore = Number(r.ore);
    if (!Number.isInteger(ore) || ore < 0 || ore > 300) throw new HttpError(400, `Rândul ${i + 1}: orele trebuie să fie un număr între 0 și 300.`);
    return {
      tip: r.tip === 'recap' ? 'recap' : 'unitate',
      titlu,
      competente: String(r.competente ?? '').trim().slice(0, 300),
      continuturi: String(r.continuturi ?? '').trim().slice(0, MAX_TEXT),
      ore,
      observatii: String(r.observatii ?? '').trim().slice(0, 500),
    };
  });
}

function stareMaterie(cls, anNume, p) {
  const x = one('SELECT stare, updated_at, ore_sapt FROM plan_cal WHERE class_id = ? AND materie = ? AND an = ?', cls.id, p.materie, anNume);
  return { materie: p.materie, disciplina: p.disciplina, ore_pe_saptamana: p.ore_pe_saptamana, unitati: p.unitati.length, lectii: p.unitati.reduce((a, u) => a + u.lectii.length, 0), stare: x?.stare || null, actualizat: x?.updated_at || null, ore_sapt: x?.ore_sapt ?? null };
}

// planificarea completă a unei materii, cu săptămânile puse și totalurile
function detaliu(cls, anNume, materie) {
  const p = programa(cls.grade, materie);
  if (!p) throw new HttpError(404, 'Nu avem programa acestei materii pentru clasa aceasta.');
  const ctx = contextClasa(cls, anNume);
  const x = one('SELECT * FROM plan_cal WHERE class_id = ? AND materie = ? AND an = ?', cls.id, materie, ctx.an.nume);
  const disponibile = ctx.sapt.filter((s) => !s.speciala).length;
  const oreSapt = x ? x.ore_sapt : p.ore_pe_saptamana;
  const randuri = x ? JSON.parse(x.randuri) : oreSapt > 0 ? propune(cls.grade, materie, oreSapt, disponibile) : [];
  const asezate = aseaza(randuri, oreSapt, ctx.sapt);
  const planificate = randuri.reduce((a, r) => a + (Number(r.ore) || 0), 0);
  const azi = require('./zi').ziRo();
  const acum = ctx.sapt.find((s) => azi >= s.luni && azi <= C.plus(s.luni, 6))?.nr || null;
  return {
    clasa: className(cls),
    scoala: one('SELECT name FROM organizations WHERE id = ?', cls.org_id)?.name || '',
    invatator: cls.homeroom_user_id ? one('SELECT name FROM users WHERE id = ?', cls.homeroom_user_id)?.name || '' : '',
    grade: cls.grade,
    an: ctx.an.nume,
    materie,
    disciplina: p.disciplina,
    sursa: p.sursa,
    ore_programa: p.ore_pe_saptamana,
    ore_sapt: oreSapt,
    salvata: !!x,
    stare: x?.stare || 'propunere',
    actualizat: x?.updated_at || null,
    randuri: asezate,
    saptamani: ctx.sapt,
    disponibile,
    ore_disponibile: oreSapt * disponibile,
    ore_planificate: planificate,
    mobila_aleasa: ctx.mobila_aleasa,
    setari: ctx.setari,
    saptamana_acum: acum,
    competente: Object.fromEntries(listaCompetente(p.unitati.flatMap((u) => u.lectii)).map((c) => [c, textCompetenta(p, c)])),
    lectii_aplicatie: p.unitati.map((u) => ({ titlu: u.titlu, lectii: u.lectii.length })),
  };
}

// ---------------------------------------------------------------- rutele
const router = express.Router();
router.use(requireUser);

const anDin = (q) => (q && anCalendar(String(q)) ? String(q) : anCurent());

router.get('/classes/:id/planificare', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const anNume = anDin(req.query.an);
  const ctx = contextClasa(cls, anNume);
  res.json({
    clasa: className(cls),
    grade: cls.grade,
    an: ctx.an.nume,
    ani: C.ANI.map((a) => a.nume),
    materii: materiiClasa(cls.grade).map((p) => stareMaterie(cls, ctx.an.nume, p)),
    saptamani: ctx.sapt,
    disponibile: ctx.sapt.filter((s) => !s.speciala).length,
    mobila_aleasa: ctx.mobila_aleasa,
    setari: ctx.setari,
  });
});

router.get('/classes/:id/planificare/:materie', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  res.json(detaliu(cls, anDin(req.query.an), req.params.materie));
});

router.put('/classes/:id/planificare/:materie', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const anNume = anDin(req.body?.an);
  const p = programa(cls.grade, req.params.materie);
  if (!p) throw new HttpError(404, 'Nu avem programa acestei materii pentru clasa aceasta.');
  requirePlanMaterie(req.user, cls, p.materie, anNume, p.disciplina);
  const oreSapt = int(req.body?.ore_sapt, 'Orele pe săptămână', { min: 1, max: 10 });
  const randuri = curata(req.body?.randuri);
  const stare = oneOf(req.body?.stare ?? 'ciorna', 'Starea', ['ciorna', 'finala']);
  run(`INSERT INTO plan_cal (class_id, materie, an, ore_sapt, randuri, stare, updated_by, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(class_id, materie, an) DO UPDATE SET ore_sapt = excluded.ore_sapt, randuri = excluded.randuri, stare = excluded.stare, updated_by = excluded.updated_by, updated_at = excluded.updated_at`,
  cls.id, p.materie, anNume, oreSapt, JSON.stringify(randuri), stare, req.user.id);
  log(req.user.id, cls.org_id, 'planificare', `${className(cls)} · ${p.disciplina} · ${anNume} · ${stare}`);
  res.json(detaliu(cls, anNume, p.materie));
});

/**
 * Cine poate schimba sau șterge planificarea unei materii deja salvate: învățătorul/dirigintele, directorul,
 * cine a salvat-o, sau profesorul care predă acea materie la clasă. Ceilalți profesori ai clasei o văd, dar nu o schimbă
 * (ca profesorul de engleză să nu poată șterge planificarea de română a învățătoarei).
 */
const fara = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function requirePlanMaterie(user, cls, materie, anNume, disciplina) {
  requireClassAccess(user, cls);
  if (classRights(user, cls).manage) return;
  const x = one('SELECT updated_by FROM plan_cal WHERE class_id = ? AND materie = ? AND an = ?', cls.id, materie, anNume);
  if (!x || x.updated_by === user.id) return;
  const sub = fara(one('SELECT subject FROM class_teachers WHERE class_id = ? AND user_id = ?', cls.id, user.id)?.subject);
  const d = fara(disciplina);
  if (sub && d && (d.includes(sub) || sub.includes(d) || sub.includes(fara(materie)))) return;
  throw new HttpError(403, 'Planificarea acestei materii o poate schimba doar cine o predă, învățătorul clasei sau directorul.');
}

// „Propune din nou”: șterge planificarea salvată, rămâne propunerea aplicației
router.delete('/classes/:id/planificare/:materie', (req, res) => {
  const cls = getClassOr404(req.params.id);
  const anNume = anDin(req.query.an);
  requirePlanMaterie(req.user, cls, req.params.materie, anNume, programa(cls.grade, req.params.materie)?.disciplina);
  run('DELETE FROM plan_cal WHERE class_id = ? AND materie = ? AND an = ?', cls.id, req.params.materie, anNume);
  res.json(detaliu(cls, anNume, req.params.materie));
});

// săptămânile „Școala altfel” și „Săptămâna verde” (lunea săptămânii; null = nealese)
router.put('/classes/:id/planificare-setari', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const anNume = anDin(req.body?.an);
  const ctx = contextClasa(cls, anNume);
  const lunea = (v, nume) => {
    if (v === null || v === undefined || v === '') return null;
    if (!ctx.sapt.some((s) => s.luni === v)) throw new HttpError(400, `${nume}: alegeți o săptămână de cursuri din anul ${anNume}.`);
    return v;
  };
  const sa = lunea(req.body?.scoala_altfel, 'Școala altfel');
  const sv = lunea(req.body?.saptamana_verde, 'Săptămâna verde');
  if (sa && sa === sv) throw new HttpError(400, '„Școala altfel” și „Săptămâna verde” nu pot fi în aceeași săptămână.');
  run(`INSERT INTO plan_cal_setari (class_id, an, scoala_altfel, saptamana_verde) VALUES (?, ?, ?, ?)
       ON CONFLICT(class_id, an) DO UPDATE SET scoala_altfel = excluded.scoala_altfel, saptamana_verde = excluded.saptamana_verde`, cls.id, anNume, sa, sv);
  res.json({ setari: { scoala_altfel: sa, saptamana_verde: sv } });
});

// exportul pentru Excel
router.get('/classes/:id/planificare/:materie/csv', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const d = detaliu(cls, anDin(req.query.an), req.params.materie);
  const { csv } = require('../csv');
  const zi = (s) => `${s.slice(8, 10)}.${s.slice(5, 7)}`;
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="planificare-${d.materie}-${d.an.replace('–', '-')}.csv"`);
  res.send(csv([
    [`Planificarea calendaristică · ${d.disciplina} · ${d.clasa} · anul școlar ${d.an} · ${d.ore_sapt} ${d.ore_sapt === 1 ? 'oră' : 'ore'} pe săptămână`],
    ['Nr.', 'Unitatea de învățare', 'Competențe specifice', 'Conținuturi', 'Nr. ore', 'Săptămâna', 'Perioada', 'Observații'],
    ...d.randuri.map((r, i) => [i + 1, r.titlu, r.competente, r.continuturi, r.ore,
      r.sapt?.de ? (r.sapt.de === r.sapt.pana ? `S${r.sapt.de}` : `S${r.sapt.de}–S${r.sapt.pana}`) : '',
      r.sapt?.de ? `${zi(r.sapt.luni)}–${zi(r.sapt.vineri)}` : '', r.observatii]),
    [],
    ['', 'Total ore planificate', '', '', d.ore_planificate, `din ${d.ore_disponibile} disponibile`],
    ...d.saptamani.filter((s) => s.speciala).map((s) => ['', s.speciala, '', '', '', `S${s.nr}`, `${zi(s.luni)}–${zi(s.vineri)}`, 'fără ore după planificare']),
  ]));
});

module.exports = { router, propune, aseaza, saptamani, repartizeaza, contextClasa, detaliu, programa, materiiClasa };

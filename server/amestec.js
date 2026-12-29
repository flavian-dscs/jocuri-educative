'use strict';
// 🔁 Amestecul săptămânii (Ș2, docs/analiza-piata/continut-jocuri-2027.md): un joc de recapitulare la distanță și amestecată.
// Lecțiile vin din ce s-a predat la clasă acum ~1, ~3 și ~8 săptămâni (cu câteva zile în jurul fiecărei date), plus lecțiile
// la care clasa a greșit des („Ce le e greu elevilor”). Ce s-a predat aflăm, în ordinea încrederii, din:
//   1. lecțiile animate predate la tablă (Modul Predare) și „Am predat azi” din recapitulare;
//   2. lecțiile folosite prima dată cu clasa în jocuri, teme și fișe (calendarul recapitulării);
//   3. planificarea calendaristică salvată de învățător (săptămâna în care cade fiecare lecție a unității).
// Ținta: ~14 lecții (cam 30% de acum o săptămână, 30% de acum 3 săptămâni, 20% de acum 2 luni, 20% grele), amestecate pe
// materii; jocul pune câte o întrebare din ele pe rând. Când istoricul e subțire, completează cu alte lecții predate, iar
// sub 4 lecții jocul ia întrebări din toate materiile clasei. Fără nume de copii: doar lecții și procente pe clasă.
const fs = require('node:fs');
const path = require('node:path');
const { all } = require('./db');
const answers = require('./answers');
const LA = require('./lectii-animate');
const { ziRo, plus } = require('./routes/zi');

const FERESTRE = [
  { motiv: 'o-saptamana', eticheta: 'acum o săptămână', centru: 7, de: 4, pana: 10, cota: 4 },
  { motiv: 'trei-saptamani', eticheta: 'acum 3 săptămâni', centru: 21, de: 17, pana: 25, cota: 4 },
  { motiv: 'doua-luni', eticheta: 'acum 2 luni', centru: 56, de: 49, pana: 63, cota: 3 },
];
const GREU = { motiv: 'greu', eticheta: 'le-a fost greu', cota: 3 };
const TINTA = 14; // lecții în amestec (≈ o întrebare din fiecare, într-un joc de 12–16 întrebări)
const MINIM = 4; // sub atât nu e un amestec: jocul ia întrebări din toate materiile clasei
const ISTORIC = 70; // câte zile înapoi ne uităm
const PRAG_GREU = 70; // sub 70% răspunsuri corecte (cel puțin 3 răspunsuri, ultimele 90 de zile)
const SURSE = { predata: 0, jocuri: 1, planificare: 2 };

const zileIntre = (a, b) => Math.round((new Date(`${b}T12:00:00Z`) - new Date(`${a}T12:00:00Z`)) / 864e5);
const fara = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Eticheta după vechime, pentru lecțiile care completează amestecul. */
function etichetaZile(z) {
  const w = Math.round(z / 7);
  if (w <= 1) return 'acum o săptămână';
  if (w <= 6) return `acum ${w} săptămâni`;
  return 'acum 2 luni';
}

// ---------- lecțiile pe care jocurile le pot juca ----------
let cp = null;
/** Lecțiile clasei pregătitoare din lista jocurilor (lecțiile animate CP, public/games/shared/lectii-cp.js). */
function lectiiCP() {
  if (cp) return cp;
  cp = new Map();
  try {
    const txt = fs.readFileSync(path.join(__dirname, '../public/games/shared/lectii-cp.js'), 'utf8');
    for (const m of txt.matchAll(/\["(cp-[a-z0-9-]+)",\s*"([a-z]+)",\s*"([^"]+)"\]/g)) cp.set(m[1], { subject: m[2], titlu: m[3] });
  } catch {}
  return cp;
}

let invers = null;
/** Lecția din programă → lecțiile vechi din catalogul jocurilor legate de ea. */
function catalogPentru(K, progId) {
  if (!invers) {
    invers = new Map();
    for (const [cat, prog] of K.programa.leg) for (const p of prog) (invers.get(p) || invers.set(p, []).get(p)).push(cat);
  }
  return (invers.get(progId) || []).find((x) => K.lectii.has(x)) || null;
}

// același nume de materie pentru lecțiile din catalog și din programă (ca materiile să se amestece corect)
const cu = (id, titlu, materie, grade) => ({ id, titlu, materie, materie_nume: materie === 'stiinte' && grade <= 2 ? 'Explorarea mediului' : LA.materie(materie) });

/** Lecția, așa cum o cere jocul (catalogul jocurilor, lecțiile din programă cu bancă, lecțiile CP), sau null. */
function lectieJoc(id) {
  if (typeof id !== 'string' || !id) return null;
  const K = require('./catalog').catalog();
  const c = K.lectii.get(id);
  // „Știai că?” nu e în jocurile clasei (curiozitățile se citesc, nu se predau)
  if (c) return c.subject === 'stiai' ? null : cu(id, c.titlu, K.L.materieJoc(c.subject), c.grade);
  const p = K.programa.lectii.get(id);
  if (p) {
    // o lecție din programă legată de una din catalog: jocul o știe pe loc (și ia și din banca mare)
    const cat = catalogPentru(K, id);
    if (cat) return lectieJoc(cat);
    return cu(id, p.titlu, p.subject, p.grade);
  }
  const x = lectiiCP().get(id);
  if (x) return cu(id, x.titlu, x.subject, 0);
  return null;
}

/** Lecția animată predată → lecția jocurilor (ea însăși la CP, apoi catalogul, apoi lecțiile din programă). */
function dinAnimata(aid) {
  if (lectiiCP().has(aid)) return lectieJoc(aid);
  const l = LA.lectie(aid);
  if (!l) return null;
  for (const id of [l.catalog, ...(l.programa || [])]) {
    const j = lectieJoc(id);
    if (j) return j;
  }
  return null;
}

// ---------- ce s-a predat și când ----------
/** Lecțiile din planificarea salvată, cu ziua estimată (lecțiile unității împărțite pe săptămânile ei). */
function dinPlanificare(cls, deLa, azi) {
  const P = require('./routes/planificare');
  const out = [];
  for (const x of all('SELECT materie, an FROM plan_cal WHERE class_id = ?', cls.id)) {
    let d;
    try {
      d = P.detaliu(cls, x.an, x.materie);
    } catch {
      continue;
    }
    const prog = P.programa(cls.grade, x.materie);
    if (!prog) continue;
    // titlurile lecțiilor din programă, cele lungi întâi (ca un titlu scurt să nu se potrivească în interiorul altuia)
    const titluri = prog.unitati.flatMap((u) => u.lectii).map((l) => ({ id: l.id, t: ` ${fara(l.titlu)} ` })).filter((l) => l.t.trim()).sort((a, b) => b.t.length - a.t.length);
    const libere = d.saptamani.filter((s) => !s.speciala);
    for (const r of d.randuri) {
      if (r.tip !== 'unitate' || !r.sapt?.luni) continue;
      const a = libere.findIndex((s) => s.luni === r.sapt.luni);
      if (a < 0) continue;
      const b = Math.max(a, libere.findIndex((s) => s.vineri === r.sapt.vineri));
      // lecțiile scrise la „Conținuturi”, în ordinea din text (învățătorul le poate muta, scoate sau rescrie)
      let text = ` ${fara(r.continuturi)} `;
      const gasite = [];
      for (const l of titluri) {
        const i = text.indexOf(l.t);
        if (i < 0) continue;
        gasite.push({ id: l.id, i });
        text = text.slice(0, i) + ' '.repeat(l.t.length - 1) + text.slice(i + l.t.length - 1);
      }
      gasite.sort((x, y) => x.i - y.i).forEach((l, k) => {
        const w = libere[a + Math.floor((k * (b - a + 1)) / gasite.length)];
        if (!w) return;
        const zi = plus(w.luni, 2); // miercurea săptămânii
        if (zi >= deLa && zi < azi) out.push({ id: l.id, zi, sursa: 'planificare' });
      });
    }
  }
  return out;
}

/** Toate predările cunoscute din ultimele ISTORIC zile: { lectie, zi, sursa }. */
function predari(cls, azi) {
  const deLa = plus(azi, -ISTORIC);
  const out = [];
  for (const r of all('SELECT lectie, date(created_at) AS zi FROM class_lectii_predate WHERE class_id = ? AND date(created_at) >= ? AND date(created_at) < ?', cls.id, deLa, azi)) {
    const j = dinAnimata(r.lectie);
    if (j) out.push({ lectie: j, zi: r.zi, sursa: 'predata' });
  }
  for (const r of all('SELECT lesson, taught_on, source FROM recaps WHERE class_id = ? AND taught_on >= ? AND taught_on < ?', cls.id, deLa, azi)) {
    const j = lectieJoc(r.lesson);
    if (j) out.push({ lectie: j, zi: r.taught_on, sursa: r.source === 'manual' ? 'predata' : 'jocuri' });
  }
  for (const r of dinPlanificare(cls, deLa, azi)) {
    const j = lectieJoc(r.id);
    if (j) out.push({ lectie: j, zi: r.zi, sursa: 'planificare' });
  }
  return out.map((p) => ({ ...p, zile: zileIntre(p.zi, azi) }));
}

/** Lecțiile grele ale clasei (aceleași date ca „Ce le e greu elevilor”), cele mai grele întâi. */
function grele(cls) {
  const r = answers.dinMemorie(cls.id, 'raport:90', () => answers.raport(cls.id, 90));
  const out = [];
  for (const g of r.grupe) {
    if (!g.lesson || g.procent >= PRAG_GREU) continue;
    const j = lectieJoc(g.lesson);
    if (j) out.push({ lectie: j, procent: g.procent, gresite: g.gresite });
  }
  return out;
}

// ---------- alcătuirea ----------
/**
 * Amestecul clasei pentru ziua `azi`. Întoarce lecțiile (fiecare cu motivul), câte sunt pe fiecare motiv și
 * dacă jocul trece pe „Amestec din materii” (rezerva), pentru că istoricul e prea subțire.
 */
async function alcatuieste(cls, azi = ziRo()) {
  await LA.incarca();
  const toate = predari(cls, azi);
  const ales = new Map(); // id → lecția aleasă
  const nrMaterie = new Map();
  const pune = (lectie, extra) => {
    ales.set(lectie.id, { ...lectie, ...extra, greu: extra.motiv === 'greu' });
    nrMaterie.set(lectie.materie, (nrMaterie.get(lectie.materie) || 0) + 1);
  };
  // dintr-o listă de candidați (deja în ordinea preferinței), câte `cota`, cu materiile cât mai amestecate
  const alege = (cand, cota, extra) => {
    const rest = cand.filter((c) => !ales.has(c.lectie.id));
    let n = 0;
    while (n < cota && rest.length) {
      let k = 0;
      for (let i = 1; i < rest.length; i++) if ((nrMaterie.get(rest[i].lectie.materie) || 0) < (nrMaterie.get(rest[k].lectie.materie) || 0)) k = i;
      const [c] = rest.splice(k, 1);
      pune(c.lectie, extra(c));
      n++;
      for (let i = rest.length - 1; i >= 0; i--) if (rest[i].lectie.id === c.lectie.id) rest.splice(i, 1);
    }
    return rest;
  };
  // în fereastra unei date: întâi ce s-a predat sigur, apoi jocurile, apoi planificarea; cel mai aproape de dată întâi
  const inFereastra = (f) =>
    toate
      .filter((p) => p.zile >= f.de && p.zile <= f.pana)
      .sort((a, b) => SURSE[a.sursa] - SURSE[b.sursa] || Math.abs(a.zile - f.centru) - Math.abs(b.zile - f.centru));
  const ramase = [];
  for (const f of FERESTRE) {
    const r = alege(inFereastra(f), f.cota, (c) => ({ motiv: f.motiv, eticheta: f.eticheta, sursa: c.sursa, zile: c.zile }));
    ramase.push(...r.map((c) => ({ ...c, f })));
  }
  const greleLista = grele(cls);
  // o lecție deja aleasă care e și grea primește și semnul „le-a fost greu”
  for (const g of greleLista) {
    const x = ales.get(g.lectie.id);
    if (x && !x.greu) Object.assign(x, { greu: true, procent: g.procent });
  }
  const greleRamase = alege(greleLista.map((g) => ({ ...g })), GREU.cota, (c) => ({ motiv: GREU.motiv, eticheta: GREU.eticheta, sursa: 'raport', procent: c.procent }));

  // istoric subțire: completăm cu ce a rămas în ferestre (cele mai vechi întâi: repetarea la distanță), apoi cu lecțiile
  // grele, apoi cu alte lecții predate (mai vechi de 3 zile)
  if (ales.size < TINTA) {
    ramase.sort((a, b) => b.f.centru - a.f.centru);
    alege(ramase, TINTA - ales.size, (c) => ({ motiv: c.f.motiv, eticheta: c.f.eticheta, sursa: c.sursa, zile: c.zile }));
  }
  if (ales.size < TINTA) alege(greleRamase, TINTA - ales.size, (c) => ({ motiv: GREU.motiv, eticheta: GREU.eticheta, sursa: 'raport', procent: c.procent }));
  if (ales.size < TINTA) {
    const alte = toate.filter((p) => p.zile >= 4).sort((a, b) => SURSE[a.sursa] - SURSE[b.sursa] || b.zile - a.zile);
    alege(alte, TINTA - ales.size, (c) => ({ motiv: 'mai-demult', eticheta: etichetaZile(c.zile), sursa: c.sursa, zile: c.zile }));
  }

  // ordinea din joc: materiile pe rând (română, matematică, științe, română…)
  const peMaterii = new Map();
  for (const l of ales.values()) (peMaterii.get(l.materie) || peMaterii.set(l.materie, []).get(l.materie)).push(l);
  const lectii = [];
  for (let i = 0; lectii.length < ales.size; i++) for (const lista of peMaterii.values()) if (lista[i]) lectii.push(lista[i]);

  const rezerva = lectii.length < MINIM;
  const grupe = [...FERESTRE, GREU, { motiv: 'mai-demult', eticheta: 'alte lecții predate', cota: 0 }]
    .map((g) => ({ motiv: g.motiv, eticheta: g.eticheta, cota: g.cota, n: lectii.filter((l) => l.motiv === g.motiv).length }))
    .filter((g) => g.cota || g.n);
  const zi = new Date(`${azi}T12:00:00Z`).getUTCDay();
  return {
    azi,
    vineri: zi === 5,
    tinta: TINTA,
    minim: MINIM,
    rezerva,
    lectii,
    grupe,
    materii: peMaterii.size,
    mesaj: rezerva
      ? lectii.length
        ? `Am găsit doar ${lectii.length === 1 ? 'o lecție predată' : `${lectii.length} lecții predate`} la distanța potrivită. Ca să fie un amestec adevărat, jocul ia întrebări din toate materiile clasei.`
        : 'Încă nu avem lecții predate la clasă în aplicație. Jocul ia întrebări din toate materiile clasei. După câteva săptămâni de lecții predate (sau cu planificarea salvată), amestecul se face singur.'
      : lectii.length < TINTA
        ? `Istoricul clasei e încă scurt: am pus ${lectii.length} lecții (ținta e ${TINTA}).`
        : null,
  };
}

/** Pentru teste: golește memoria lecțiilor CP și legăturile. */
const uita = () => ((cp = null), (invers = null));

module.exports = { alcatuieste, lectieJoc, dinAnimata, predari, grele, etichetaZile, FERESTRE, GREU, TINTA, MINIM, uita };

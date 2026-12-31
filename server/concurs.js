'use strict';
// Concursul național, în aplicația pentru familii. Două ediții pe an, la Matematică și Română, pe clase (I–IV).
//  1. Calificarea (deschisă tuturor, 2 săptămâni): un set de 10 întrebări pe zi (2 cu Premium), contează cele mai
//     bune 5 zile. Primii 10% din fiecare clasă merg în semifinală.
//  2. Semifinala: la o oră fixă, 20 de întrebări în 20 de minute, aceleași pentru toată clasa (în altă ordine).
//     Primii 50 din fiecare clasă merg în finală.
//  3. Finala: la fel, cu clasament live. Locurile 1–3 primesc premiile partenerilor.
// Întrebările se generează pe server și se corectează pe server: telefonul nu primește răspunsurile corecte.
const crypto = require('node:crypto');
const { one, all, run, tx } = require('./db');

const MATERII = ['matematica', 'romana'];
const FAZE = {
  calificare: { n: 10, secPeIntrebare: 30 },
  antrenament: { n: 10, secPeIntrebare: 30 },
  semifinala: { n: 20, minute: 20 },
  finala: { n: 20, minute: 20 },
};
const START_MIN = 15; // în cât timp de la ora de start poți începe semifinala/finala
const ZILE = 5; // câte zile din calificare contează
const PRAG = 0.1; // primii 10% merg în semifinală
const FINALISTI = 50;
const INCERCARI = { gratuit: 1, premium: 2 };
const NUME_CLASA = { 1: 'clasa I', 2: 'clasa a II-a', 3: 'clasa a III-a', 4: 'clasa a IV-a' };

const F = () => require('./familie');
const acum = () => (process.env.ACUM ? Date.parse(process.env.ACUM) : Date.now());
const azi = () => F().ziRo();
const iso = (ms) => new Date(ms).toISOString();

// ---------- întrebările ----------
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function amesteca(arr, r) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** n întrebări cu variante, din lecțiile de Matematică și Română ale clasei, generate din `seed`. */
/** nivel (opțional, acasă: nivel-potrivit.js): materie → 'usor' | 'normal' | 'greu'. La concursul clasei nu se dă. */
function setIntrebari(grade, n, seed, nivel = null) {
  if (grade === 0) return setCP(n, seed);
  const C = require('./catalog').catalog();
  const lectii = [...C.lectii.values()].filter((l) => l.grade === grade && MATERII.includes(l.subject));
  const r = rng(seed);
  const out = [];
  const vazute = new Set();
  // jumătate Matematică, jumătate Română (cât se poate)
  const pe = { matematica: lectii.filter((l) => l.subject === 'matematica'), romana: lectii.filter((l) => l.subject === 'romana') };
  for (let k = 0; out.length < n && k < n * 30; k++) {
    const materie = pe.romana.length && (out.length % 2 === 1 || !pe.matematica.length) ? 'romana' : 'matematica';
    const l = pe[materie][Math.floor(r() * pe[materie].length)];
    let ex;
    try {
      ex = nivel ? require('./nivel-potrivit').exercitiu(C, l, r, nivel(l.subject)) : C.L.exercitiu(C.L.gaseste(l.id), r);
    } catch {
      continue;
    }
    if (!ex || !Array.isArray(ex.choices) || ex.choices.length < 2 || ex.correctIndex == null || ex.potrivire || ex.piese || ex.lipire) continue;
    const cheie = `${ex.visual || ''}|${ex.prompt}`;
    if (vazute.has(cheie)) continue;
    vazute.add(cheie);
    out.push({ prompt: String(ex.prompt), visual: ex.visual ? String(ex.visual) : null, choices: ex.choices.map(String), corect: ex.correctIndex, materie: l.subject, ...(nivel ? { nivel: nivel(l.subject) } : {}) });
  }
  return out;
}
/** Pregătitoarea: exercițiile lecțiilor animate, cu variantele amestecate. */
function setCP(n, seed) {
  const r = rng(seed);
  const tot = require('./cp-exercitii').exercitiiCP();
  return amesteca(tot, r).slice(0, n).map((q) => {
    const ord = amesteca(q.choices.map((_, i) => i), r);
    return { ...q, choices: ord.map((i) => q.choices[i]), corect: ord.indexOf(q.corect) };
  });
}
/** Aceleași întrebări, în altă ordine și cu variantele amestecate, pentru fiecare copil. */
function pentruElev(intrebari, studentId) {
  const r = rng(studentId * 7919 + 17);
  return amesteca(intrebari, r).map((q) => {
    const ord = amesteca(q.choices.map((_, i) => i), r);
    return { ...q, choices: ord.map((i) => q.choices[i]), corect: ord.indexOf(q.corect) };
  });
}

// ---------- ediția și fazele ----------
const curent = () => one("SELECT * FROM concursuri WHERE datetime(finala_at, '+30 days') > ? ORDER BY calif_start LIMIT 1", iso(acum()).replace('T', ' ').slice(0, 19));
const durata = (faza) => (FAZE[faza].minute ? FAZE[faza].minute * 60e3 : FAZE[faza].n * FAZE[faza].secPeIntrebare * 1000 + 15e3);
function faza(c) {
  const t = azi();
  const n = acum();
  if (t < c.calif_start) return 'anuntat';
  if (t <= c.calif_end) return 'calificare';
  const semi = Date.parse(c.semi_at);
  const fin = Date.parse(c.finala_at);
  const fereastra = (START_MIN * 60e3) + durata('semifinala');
  if (n < semi) return 'dupa_calificare';
  if (n < semi + fereastra) return 'semifinala';
  if (n < fin) return 'dupa_semifinala';
  if (n < fin + fereastra) return 'finala';
  return 'incheiat';
}
const ORDINE = ['anuntat', 'calificare', 'dupa_calificare', 'semifinala', 'dupa_semifinala', 'finala', 'incheiat'];
const dupa = (c, f) => ORDINE.indexOf(faza(c)) > ORDINE.indexOf(f);

// ---------- clasamente ----------
function nume(r) {
  return `${r.first_name}${r.last_name ? ` ${r.last_name[0]}.` : ''}`;
}
/** Clasamentul unei faze pentru o clasă: [{student_id, nume, oras, scor, timp, loc}]. */
function clasament(c, f, grade) {
  const inscrisi = new Map(all('SELECT i.*, s.first_name, s.last_name, s.gender, s.xp FROM concurs_inscrieri i JOIN students s ON s.id = i.student_id WHERE i.concurs_id = ? AND i.grade = ? AND i.descalificat = 0 AND s.active = 1', c.id, grade).map((r) => [r.student_id, r]));
  const incercari = all("SELECT * FROM concurs_incercari WHERE concurs_id = ? AND faza = ? AND (gata_at IS NOT NULL OR ends_at < ?)", c.id, f, iso(acum())).filter((x) => inscrisi.has(x.student_id));
  const timp = (x) => x.timp_ms ?? Date.parse(x.ends_at) - Date.parse(x.started_at);
  const pe = new Map();
  for (const x of incercari) {
    if (!pe.has(x.student_id)) pe.set(x.student_id, []);
    pe.get(x.student_id).push(x);
  }
  const rez = [];
  for (const [id, lista] of pe) {
    let scor = 0;
    let t = 0;
    let zile = 0;
    if (f === 'calificare') {
      const peZi = new Map();
      for (const x of lista) {
        const b = peZi.get(x.zi);
        if (!b || x.corecte > b.corecte || (x.corecte === b.corecte && timp(x) < timp(b))) peZi.set(x.zi, x);
      }
      const bune = [...peZi.values()].sort((a, b) => b.corecte - a.corecte || timp(a) - timp(b)).slice(0, ZILE);
      zile = peZi.size;
      for (const x of bune) {
        scor += x.corecte;
        t += timp(x);
      }
    } else {
      const x = lista[0];
      scor = x.corecte;
      t = timp(x);
    }
    const i = inscrisi.get(id);
    rez.push({ student_id: id, nume: nume(i), first_name: i.first_name, gender: i.gender, xp: i.xp, oras: i.oras, scor, timp: t, zile });
  }
  rez.sort((a, b) => b.scor - a.scor || a.timp - b.timp || a.student_id - b.student_id);
  rez.forEach((r, i) => (r.loc = i + 1));
  return rez;
}
const locuriSemi = (n) => Math.max(1, Math.ceil(n * PRAG));
/** Cine a trecut în semifinală (după calificare) / în finală (după semifinală). */
function calificati(c, f, grade) {
  if (f === 'semifinala') {
    if (!dupa(c, 'calificare')) return new Set();
    const cl = clasament(c, 'calificare', grade).filter((r) => r.scor > 0);
    return new Set(cl.slice(0, locuriSemi(cl.length)).map((r) => r.student_id));
  }
  if (!dupa(c, 'semifinala')) return new Set();
  const semi = calificati(c, 'semifinala', grade);
  return new Set(clasament(c, 'semifinala', grade).filter((r) => r.scor > 0 && semi.has(r.student_id)).slice(0, FINALISTI).map((r) => r.student_id));
}
function clasamentFaza(c, f, grade) {
  const cl = clasament(c, f, grade);
  if (f === 'calificare') return cl;
  const ok = calificati(c, f, grade);
  return cl.filter((r) => ok.has(r.student_id)).map((r, i) => ({ ...r, loc: i + 1 }));
}

// ---------- încercările ----------
const inscriere = (c, studentId) => one('SELECT * FROM concurs_inscrieri WHERE concurs_id = ? AND student_id = ?', c.id, studentId);
const publice = (x) => ({
  id: x.id,
  faza: x.faza,
  intrebari: JSON.parse(x.intrebari).map((q) => ({ prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices })),
  raspunsuri: Object.fromEntries(Object.entries(JSON.parse(x.raspunsuri)).map(([i, r]) => [i, r.ales])),
  ends_at: x.ends_at,
  acum: iso(acum()),
  sec_pe_intrebare: FAZE[x.faza].secPeIntrebare || null,
});
const incercariAzi = (c, studentId) => one("SELECT COUNT(*) AS n FROM concurs_incercari WHERE concurs_id = ? AND student_id = ? AND faza = 'calificare' AND zi = ?", c.id, studentId, azi()).n;

function start(s, c, { antrenament = false, premium = false } = {}) {
  const ins = inscriere(c, s.id);
  if (!ins) return { cod: 403, eroare: 'Copilul nu este înscris la concurs.' };
  if (ins.descalificat) return { cod: 403, eroare: 'Participarea la această ediție a fost oprită.' };
  const fz = faza(c);
  const f = antrenament ? 'antrenament' : fz;
  if (antrenament && !premium) return { cod: 402, eroare: 'Seturile de antrenament sunt încuiate deocamdată. 🔒' };
  if (!antrenament && !['calificare', 'semifinala', 'finala'].includes(fz)) return { cod: 409, eroare: 'Acum nu se desfășoară nicio probă.' };
  // o încercare începută și neterminată se reia
  const deschisa = one('SELECT * FROM concurs_incercari WHERE concurs_id = ? AND student_id = ? AND faza = ? AND gata_at IS NULL AND ends_at > ?', c.id, s.id, f, iso(acum()));
  if (deschisa) return { incercare: publice(deschisa) };
  const n0 = acum();
  let intrebari;
  let ends;
  if (f === 'calificare' || f === 'antrenament') {
    if (f === 'calificare') {
      const max = premium ? INCERCARI.premium : INCERCARI.gratuit;
      if (incercariAzi(c, s.id) >= max) return { cod: 429, eroare: premium ? 'Ai folosit cele 2 încercări de azi. Revino mâine!' : 'Ai jucat setul de azi. Revino mâine! (Cu Premium ai 2 încercări pe zi.)' };
    }
    intrebari = setIntrebari(ins.grade, FAZE[f].n, crypto.randomInt(1, 2 ** 31));
    ends = n0 + durata(f);
  } else {
    if (!calificati(c, f, ins.grade).has(s.id)) return { cod: 403, eroare: f === 'semifinala' ? 'Doar copiii calificați intră în semifinală.' : 'Doar finaliștii intră în finală.' };
    if (one('SELECT 1 AS x FROM concurs_incercari WHERE concurs_id = ? AND student_id = ? AND faza = ?', c.id, s.id, f)) return { cod: 409, eroare: 'Ai terminat deja proba aceasta.' };
    const ora = Date.parse(f === 'semifinala' ? c.semi_at : c.finala_at);
    if (n0 > ora + START_MIN * 60e3) return { cod: 409, eroare: `Proba se putea începe doar în primele ${START_MIN} minute.` };
    // același set pentru toată clasa: îl creăm o dată și îl păstrăm
    run('INSERT OR IGNORE INTO concurs_seturi (concurs_id, faza, grade, intrebari) VALUES (?, ?, ?, ?)', c.id, f, ins.grade, JSON.stringify(setIntrebari(ins.grade, FAZE[f].n, crypto.randomInt(1, 2 ** 31))));
    intrebari = pentruElev(JSON.parse(one('SELECT intrebari FROM concurs_seturi WHERE concurs_id = ? AND faza = ? AND grade = ?', c.id, f, ins.grade).intrebari), s.id);
    ends = Math.min(n0 + durata(f), ora + START_MIN * 60e3 + durata(f));
  }
  if (intrebari.length < 5) return { cod: 500, eroare: 'Nu am putut pregăti întrebările.' };
  const id = Number(run('INSERT INTO concurs_incercari (concurs_id, student_id, faza, zi, intrebari, started_at, ends_at) VALUES (?, ?, ?, ?, ?, ?, ?)', c.id, s.id, f, azi(), JSON.stringify(intrebari), iso(n0), iso(ends)).lastInsertRowid);
  return { incercare: publice(one('SELECT * FROM concurs_incercari WHERE id = ?', id)) };
}

function raspunde(s, incercareId, i, ales) {
  const x = one('SELECT * FROM concurs_incercari WHERE id = ? AND student_id = ?', incercareId, s.id);
  if (!x) return { cod: 404, eroare: 'Nu am găsit proba.' };
  if (x.gata_at || acum() > Date.parse(x.ends_at) + 3000) return { cod: 409, eroare: 'Timpul s-a terminat.' };
  const q = JSON.parse(x.intrebari);
  i = Number(i);
  ales = Number(ales);
  if (!Number.isInteger(i) || !q[i] || !Number.isInteger(ales) || ales < 0 || ales >= q[i].choices.length) return { cod: 400, eroare: 'Răspuns nevalid.' };
  const r = JSON.parse(x.raspunsuri);
  if (r[i]) return { cod: 409, eroare: 'Ai răspuns deja la această întrebare.' };
  r[i] = { ales, ms: acum() - Date.parse(x.started_at) };
  const corecte = Object.entries(r).filter(([k, v]) => q[k].corect === v.ales).length;
  run('UPDATE concurs_incercari SET raspunsuri = ?, corecte = ? WHERE id = ?', JSON.stringify(r), corecte, x.id);
  // la finală: clasamentul live, după fiecare întrebare
  if (x.faza === 'finala') return { ok: true, live: live(x.concurs_id, s.id) };
  // la antrenament spunem imediat dacă e bine
  return x.faza === 'antrenament' ? { ok: true, corect: q[i].corect === ales, corectIndex: q[i].corect } : { ok: true };
}

/** Clasamentul live al finalei: după răspunsurile corecte de până acum, apoi după cine a răspuns mai repede. */
function live(concursId, studentId) {
  const c = one('SELECT * FROM concursuri WHERE id = ?', concursId);
  const ins = inscriere(c, studentId);
  const fin = calificati(c, 'finala', ins.grade);
  const rows = all("SELECT i.student_id, i.corecte, i.raspunsuri, s.first_name, s.last_name, n.oras FROM concurs_incercari i JOIN students s ON s.id = i.student_id JOIN concurs_inscrieri n ON n.concurs_id = i.concurs_id AND n.student_id = i.student_id WHERE i.concurs_id = ? AND i.faza = 'finala' AND n.descalificat = 0", c.id)
    .filter((r) => fin.has(r.student_id))
    .map((r) => {
      const ms = Object.values(JSON.parse(r.raspunsuri)).reduce((m, v) => Math.max(m, v.ms), 0);
      return { student_id: r.student_id, nume: nume(r), oras: r.oras, corecte: r.corecte, ms };
    })
    .sort((a, b) => b.corecte - a.corecte || a.ms - b.ms);
  const loc = rows.findIndex((r) => r.student_id === studentId) + 1;
  return { loc, din: rows.length, top: rows.slice(0, 5).map((r, i) => ({ loc: i + 1, nume: r.nume, oras: r.oras, corecte: r.corecte, eu: r.student_id === studentId })) };
}

function gata(s, incercareId) {
  const x = one('SELECT * FROM concurs_incercari WHERE id = ? AND student_id = ?', incercareId, s.id);
  if (!x) return { cod: 404, eroare: 'Nu am găsit proba.' };
  const q = JSON.parse(x.intrebari);
  if (!x.gata_at) {
    const t = Math.min(acum(), Date.parse(x.ends_at)) - Date.parse(x.started_at);
    // anti-copiat: totul corect, mult prea repede → de verificat de administrator
    const suspect = x.corecte === q.length && t < q.length * 2500 ? 1 : 0;
    run('UPDATE concurs_incercari SET gata_at = ?, timp_ms = ?, suspect = ? WHERE id = ?', iso(acum()), Math.max(0, t), suspect, x.id);
  }
  const y = one('SELECT * FROM concurs_incercari WHERE id = ?', x.id);
  const r = JSON.parse(y.raspunsuri);
  const out = { corecte: y.corecte, total: q.length, timp_ms: y.timp_ms, faza: y.faza };
  // la calificare și antrenament arătăm și răspunsurile (întrebările sunt doar ale lui); la semifinală și finală, nu
  if (['calificare', 'antrenament'].includes(y.faza)) out.recap = q.map((w, i) => ({ prompt: w.prompt, visual: w.visual, ales: r[i] ? w.choices[r[i].ales] : null, corect: w.choices[w.corect], bine: r[i]?.ales === w.corect }));
  return out;
}

// ---------- la final: insigne, diplome și premii ----------
function finalizeaza(c) {
  if (c.finalizat || faza(c) !== 'incheiat') return false;
  tx(() => {
    for (const g of [1, 2, 3, 4]) {
      const participanti = new Set(clasament(c, 'calificare', g).map((r) => r.student_id));
      const semi = calificati(c, 'semifinala', g);
      const finala = clasamentFaza(c, 'finala', g);
      const fin = new Set(calificati(c, 'finala', g));
      for (const id of participanti) {
        let titlu = `🏅 Participant la ${c.nume}`;
        if (semi.has(id)) titlu = `🎖️ Semifinalist la ${c.nume}`;
        if (fin.has(id)) titlu = `🏆 Finalist la ${c.nume}`;
        const loc = finala.find((r) => r.student_id === id && r.loc <= 3 && r.scor > 0);
        if (loc) titlu = `${['🥇', '🥈', '🥉'][loc.loc - 1]} Locul ${loc.loc} la ${c.nume}, ${NUME_CLASA[g]}`;
        run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', id, `concurs-${c.id}`, titlu);
      }
      for (const r of finala.filter((x) => x.loc <= 3 && x.scor > 0))
        for (const p of all('SELECT parent_id AS id FROM family_children WHERE student_id = ?', r.student_id))
          require('./push').laParinte(p.id, { title: `🏆 Felicitări! ${r.first_name} a luat locul ${r.loc}!`, body: `La ${c.nume}. Intrați în zona părintelui ca să confirmați datele pentru premiu.`, tag: `concurs-${c.id}` }).catch(() => {});
    }
    run('UPDATE concursuri SET finalizat = 1 WHERE id = ?', c.id);
  });
  return true;
}

/** Școlile cu cei mai mulți semifinaliști (sau participanți, până se încheie calificarea). */
function scoli(c) {
  const ids = new Set();
  for (const g of [1, 2, 3, 4]) {
    const lista = dupa(c, 'calificare') ? [...calificati(c, 'semifinala', g)] : clasament(c, 'calificare', g).map((r) => r.student_id);
    lista.forEach((id) => ids.add(id));
  }
  if (!ids.size) return [];
  const rows = all(
    `SELECT o.name, o.city, COUNT(*) AS n FROM students s JOIN organizations o ON o.id = s.org_id
     WHERE s.id IN (${[...ids].map(() => '?').join(',')}) AND o.type != 'familie' GROUP BY o.id ORDER BY n DESC, o.name LIMIT 5`,
    ...ids,
  );
  return rows.map((r) => ({ nume: r.name, oras: r.city, n: r.n }));
}

const info = (c) => ({
  id: c.id,
  nume: c.nume,
  calif_start: c.calif_start,
  calif_end: c.calif_end,
  semi_at: c.semi_at,
  finala_at: c.finala_at,
  regulament: c.regulament,
  faza: faza(c),
  start_min: START_MIN,
  zile: ZILE,
  prag: PRAG,
  finalisti: FINALISTI,
  parteneri: all('SELECT nume, premiu, link, logo FROM concurs_parteneri WHERE concurs_id = ? ORDER BY id', c.id),
});

/** Ce vede copilul. */
function pentruCopil(s, { premium }) {
  const c = curent();
  if (!c) return { concurs: null };
  finalizeaza(c);
  const ins = inscriere(c, s.id);
  const out = { concurs: info(c), inscris: !!ins, premium, incercari_pe_zi: premium ? INCERCARI.premium : INCERCARI.gratuit };
  if (!ins) return out;
  const g = ins.grade;
  const fz = faza(c);
  const cal = clasament(c, 'calificare', g);
  const eu = cal.find((r) => r.student_id === s.id);
  const semiOk = calificati(c, 'semifinala', g);
  const finOk = calificati(c, 'finala', g);
  const semi = clasamentFaza(c, 'semifinala', g);
  const fin = clasamentFaza(c, 'finala', g);
  const facut = (f) => !!one('SELECT 1 AS x FROM concurs_incercari WHERE concurs_id = ? AND student_id = ? AND faza = ? AND (gata_at IS NOT NULL OR ends_at < ?)', c.id, s.id, f, iso(acum()));
  out.grade = g;
  out.descalificat = !!ins.descalificat;
  out.calificare = { scor: eu?.scor || 0, loc: eu?.loc || null, din: cal.length, zile: eu?.zile || 0, azi: incercariAzi(c, s.id), locuri: locuriSemi(cal.filter((r) => r.scor > 0).length), calificat: dupa(c, 'calificare') ? semiOk.has(s.id) : null };
  out.semifinala = { calificat: semiOk.has(s.id), facut: facut('semifinala'), ...(semi.find((r) => r.student_id === s.id) || {}), din: semi.length, finalist: dupa(c, 'semifinala') ? finOk.has(s.id) : null };
  out.finala = { calificat: finOk.has(s.id), facut: facut('finala'), ...(fin.find((r) => r.student_id === s.id) || {}), din: fin.length };
  const f = fz === 'finala' || fz === 'incheiat' ? 'finala' : fz === 'semifinala' || fz === 'dupa_semifinala' ? 'semifinala' : 'calificare';
  const cl = f === 'finala' ? fin : f === 'semifinala' ? semi : cal;
  out.clasament = { faza: f, top: cl.slice(0, 10).map((r) => ({ ...publicRand(r), eu: r.student_id === s.id })), eu: cl.find((r) => r.student_id === s.id) ? publicRand(cl.find((r) => r.student_id === s.id)) : null };
  out.scoli = scoli(c);
  return out;
}
const publicRand = (r) => ({ loc: r.loc, nume: r.nume, oras: r.oras, scor: r.scor, timp: r.timp, gender: r.gender, level: require('./domain').withProgress({ xp: r.xp }).level });

/** Ce vede părintele: înscrierea copiilor și, pentru câștigători, datele pentru premiu. */
function pentruParinte(parentId) {
  const c = curent();
  if (!c) return { concurs: null, copii: [] };
  finalizeaza(c);
  const copii = all('SELECT s.* FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1 ORDER BY f.created_at', parentId);
  return {
    concurs: info(c),
    copii: copii.map((s) => {
      const ins = inscriere(c, s.id);
      const g = ins?.grade || F().gradeOf(s);
      const fin = ins && faza(c) === 'incheiat' ? clasamentFaza(c, 'finala', g).find((r) => r.student_id === s.id && r.loc <= 3 && r.scor > 0) : null;
      return { id: s.id, first_name: s.first_name, gender: s.gender, grade: g, inscris: !!ins, oras: ins?.oras || null, premiu: fin ? { loc: fin.loc, confirmat: !!ins.contact_la, nume_complet: ins.nume_complet, telefon: ins.telefon, adresa: ins.adresa } : null };
    }),
  };
}

function inscrie(s, parentId, oras) {
  const c = curent();
  if (!c) return { cod: 404, eroare: 'Nu există o ediție deschisă acum.' };
  if (dupa(c, 'calificare')) return { cod: 409, eroare: 'Înscrierile s-au încheiat odată cu calificarea.' };
  const g = F().gradeOf(s);
  if (!g || g < 1 || g > 4) return { cod: 400, eroare: 'Concursul este pentru clasele I–IV.' };
  run('INSERT INTO concurs_inscrieri (concurs_id, student_id, parent_id, grade, oras) VALUES (?, ?, ?, ?, ?) ON CONFLICT (concurs_id, student_id) DO UPDATE SET oras = excluded.oras', c.id, s.id, parentId, g, oras);
  return { ok: true };
}
function contact(s, date) {
  const c = curent();
  const p = c && pentruParinte(date.parentId).copii.find((x) => x.id === s.id)?.premiu;
  if (!p) return false;
  run("UPDATE concurs_inscrieri SET nume_complet = ?, telefon = ?, adresa = ?, contact_la = datetime('now') WHERE concurs_id = ? AND student_id = ?", date.nume_complet, date.telefon, date.adresa, c.id, s.id);
  return true;
}

// ---------- administratorul ----------
function lista() {
  return all('SELECT * FROM concursuri ORDER BY calif_start DESC').map((c) => ({
    ...c,
    faza: faza(c),
    inscrisi: one('SELECT COUNT(*) AS n FROM concurs_inscrieri WHERE concurs_id = ?', c.id).n,
    suspecte: one('SELECT COUNT(*) AS n FROM concurs_incercari WHERE concurs_id = ? AND suspect = 1', c.id).n,
    parteneri: all('SELECT * FROM concurs_parteneri WHERE concurs_id = ? ORDER BY id', c.id),
  }));
}
function clasamentAdmin(c, f, grade) {
  const cl = f === 'calificare' ? clasament(c, 'calificare', grade) : clasamentFaza(c, f, grade);
  const toti = all('SELECT i.student_id, i.descalificat, i.nume_complet, i.telefon, i.adresa, p.email FROM concurs_inscrieri i LEFT JOIN parents p ON p.id = i.parent_id WHERE i.concurs_id = ? AND i.grade = ?', c.id, grade);
  const m = new Map(toti.map((r) => [r.student_id, r]));
  const suspecti = new Set(all('SELECT DISTINCT student_id FROM concurs_incercari WHERE concurs_id = ? AND suspect = 1', c.id).map((r) => r.student_id));
  const descalificati = toti.filter((r) => r.descalificat).map((r) => ({ student_id: r.student_id, descalificat: true, email: r.email }));
  return [...cl.map((r) => ({ ...r, suspect: suspecti.has(r.student_id), email: m.get(r.student_id)?.email, nume_complet: m.get(r.student_id)?.nume_complet, telefon: m.get(r.student_id)?.telefon, adresa: m.get(r.student_id)?.adresa })), ...descalificati];
}
function exportCsv(c) {
  const rand = require('./csv').celula; // fără formule Excel în numele scrise de părinți
  const linii = [['Clasa', 'Faza', 'Locul', 'Copil', 'Oraș', 'Scor', 'Timp (s)', 'Email părinte', 'Nume complet', 'Telefon', 'Adresă'].map(rand).join(',')];
  for (const g of [1, 2, 3, 4])
    for (const f of ['finala', 'semifinala'])
      for (const r of clasamentAdmin(c, f, g).filter((x) => !x.descalificat).slice(0, f === 'finala' ? FINALISTI : 100))
        linii.push([NUME_CLASA[g], f, r.loc, r.nume, r.oras, r.scor, Math.round(r.timp / 1000), r.email, r.nume_complet, r.telefon, r.adresa].map(rand).join(','));
  return '﻿' + linii.join('\n');
}

module.exports = { rng, amesteca, FAZE, START_MIN, ZILE, PRAG, FINALISTI, INCERCARI, NUME_CLASA, setIntrebari, pentruElev, curent, faza, clasament, calificati, clasamentFaza, start, raspunde, gata, finalizeaza, pentruCopil, pentruParinte, inscrie, contact, lista, clasamentAdmin, exportCsv, scoli };

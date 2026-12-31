'use strict';
// Evaluarea la clasă: testele de unitate și calificativele (FB, B, S, I).
// Platforma PROPUNE calificativul (din procentul la test sau din teste și exerciții, pe o perioadă);
// învățătorul îl confirmă sau îl schimbă. Doar ce a confirmat învățătorul e „pus”.
const { one, all, run, tx } = require('./db');
const { catalog, programa } = require('./catalog');
const Cal = require('./calendar');

const CALIFICATIVE = ['FB', 'B', 'S', 'I'];
const NUME = { FB: 'Foarte bine', B: 'Bine', S: 'Suficient', I: 'Insuficient' };
// pragurile propunerii (procent de răspunsuri corecte); învățătorul are ultimul cuvânt
const PRAGURI = [['FB', 90], ['B', 70], ['S', 50], ['I', 0]];
const PUNCTE = { FB: 4, B: 3, S: 2, I: 1 };
const MIN_EXERCITII = 20; // fără teste, propunem din exerciții doar dacă sunt destule răspunsuri

const propune = (procent) => (procent == null ? null : PRAGURI.find(([, p]) => procent >= p)[0]);
const procent = (c, t) => (t ? Math.round((100 * c) / t) : null);
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());

/** Modulele anului școlar (și anul întreg), cu vacanța mobilă a școlii; `curenta` = perioada de azi. */
function perioade(orgId, zi = azi()) {
  const an = Cal.ANI.find((a) => zi >= Cal.plus(a.start, -70) && zi <= Cal.plus(a.sfarsit, 80)) || Cal.ANI.at(-1);
  const lunea = Cal.mobilaScolii(orgId);
  const m = lunea && an.mobila.includes(lunea) ? [Cal.plus(lunea, -2), Cal.plus(lunea, 6)] : null;
  const cod = an.nume.replace(/–/g, '-');
  let module = an.module.map(([a, b], i) => ({ nr: `${i + 1}`, de: a || (m ? Cal.plus(m[1], 1) : null), pana: b || (m ? Cal.plus(m[0], -1) : null) }));
  // fără vacanța mobilă aleasă, modulele 3 și 4 se văd împreună
  if (!m) module = [module[0], module[1], { nr: '3-4', de: module[2].de, pana: module[3].pana }, module[4]];
  const lista = [
    ...module.map((x) => ({ id: `${cod}-m${x.nr}`, nume: `Modulul ${x.nr.replace('-', '–')}`, de: x.de, pana: x.pana })),
    { id: `${cod}-an`, nume: `Anul școlar ${an.nume}`, de: an.start, pana: an.sfarsit },
  ];
  const curenta = lista.find((p) => p.id.endsWith('-an') === false && zi >= p.de && zi <= p.pana) || lista.at(-1);
  return { lista, curenta: curenta.id };
}

const numeElev = (s) => `${s.last_name || ''} ${s.first_name}`.trim();
const elevii = (classId) => all('SELECT id, first_name, last_name, gender FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', classId);
const json = (v, d) => {
  try {
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};

/** Unitățile clasei (din catalog), pe materii, cu cât de bine merg exercițiile și testele date. */
function unitati(cls) {
  const C = catalog();
  const teste = all("SELECT * FROM homework WHERE class_id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NULL ORDER BY id DESC", cls.id);
  const rez = new Map();
  for (const r of all(`SELECT r.homework_id, r.correct, r.total, r.student_id FROM homework_results r JOIN homework h ON h.id = r.homework_id JOIN students s ON s.id = r.student_id AND s.active = 1 WHERE h.class_id = ? AND h.kind = 'test' AND json_extract(h.options, '$.ir') IS NULL`, cls.id)) {
    if (!rez.has(r.homework_id)) rez.set(r.homework_id, []);
    rez.get(r.homework_id).push(r);
  }
  const stat = new Map(all("SELECT lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE class_id = ? AND lesson IS NOT NULL AND created_at >= datetime('now', '-365 days') GROUP BY lesson", cls.id).map((r) => [r.lesson, r]));
  const out = [];
  for (const [cheie, ids] of C.unitati) {
    const [g, subject, nume] = cheie.split('|');
    if (Number(g) !== cls.grade) continue;
    let n = 0, ok = 0;
    for (const id of ids) (n += stat.get(id)?.n || 0), (ok += stat.get(id)?.ok || 0);
    out.push({
      cheie,
      subject,
      materie: C.nume[subject] || subject,
      unitate: nume,
      lectii: ids.map((id) => ({ id, titlu: C.lectii.get(id)?.titlu || id })),
      raspunsuri: n,
      procent: procent(ok, n),
      teste: teste.filter((h) => json(h.options, {}).unitate === cheie).map((h) => rezumatTest(h, rez.get(h.id) || [])),
    });
  }
  // 🗓️ pachetele de sezon: o unitate a materiei „Tradiții românești”, după celelalte unități ale ei
  const ps = require('./pachete-sezon').unitate(cls.grade);
  if (ps) {
    let n = 0, ok = 0;
    for (const l of ps.lectii) (n += stat.get(l.id)?.n || 0), (ok += stat.get(l.id)?.ok || 0);
    const u = { ...ps, materie: C.nume[ps.subject] || ps.subject, raspunsuri: n, procent: procent(ok, n), teste: teste.filter((h) => json(h.options, {}).unitate === ps.cheie).map((h) => rezumatTest(h, rez.get(h.id) || [])) };
    const dupa = out.findLastIndex((x) => x.subject === ps.subject);
    out.splice(dupa < 0 ? out.length : dupa + 1, 0, u);
  }
  return out;
}

function rezumatTest(h, rezultate) {
  const distributie = { FB: 0, B: 0, S: 0, I: 0 };
  const puse = new Map(all('SELECT student_id, calificativ FROM calificative WHERE homework_id = ?', h.id).map((r) => [r.student_id, r.calificativ]));
  for (const r of rezultate) distributie[puse.get(r.student_id) || propune(procent(r.correct, r.total))]++;
  const expirat = h.closes_at && h.closes_at < new Date().toISOString();
  return { id: h.id, code: h.code, title: h.title, count: h.count, created_at: h.created_at, closed: !h.active || !!expirat, trimise: rezultate.length, distributie, confirmate: puse.size };
}

/** Rezultatele unui test: pe fiecare copil, procentul, calificativul propus și cel pus de învățător. */
function rezultateTest(h) {
  const o = json(h.options, {});
  const rez = new Map(all('SELECT * FROM homework_results WHERE homework_id = ?', h.id).map((r) => [r.student_id, r]));
  const puse = new Map(all('SELECT student_id, calificativ FROM calificative WHERE homework_id = ?', h.id).map((r) => [r.student_id, r.calificativ]));
  const elevi = elevii(h.class_id).map((s) => {
    const r = rez.get(s.id);
    const p = r ? procent(r.correct, r.total) : null;
    return { id: s.id, nume: numeElev(s), gender: s.gender, trimis: !!r, correct: r?.correct ?? null, total: r?.total ?? null, procent: p, propus: propune(p), calificativ: puse.get(s.id) || null };
  });
  const grele = all(
    `SELECT prompt, answer, COUNT(*) AS total, SUM(1 - correct) AS gresite FROM answers WHERE homework_id = ?
     GROUP BY cheie HAVING gresite >= 1 ORDER BY gresite DESC, total DESC LIMIT 6`,
    h.id,
  );
  const [, subject, unitate] = String(o.unitate || '||').split('|');
  return { test: { id: h.id, code: h.code, title: h.title, count: h.count, created_at: h.created_at, closed: !h.active || (h.closes_at && h.closes_at < new Date().toISOString()), subject, materie: catalog().nume[subject] || subject, unitate, show_answers: !!h.show_answers }, elevi, grele, praguri: PRAGURI };
}

/** Învățătorul pune (sau șterge, cu null) calificativele la un test. */
function puneLaTest(h, userId, calificative) {
  const subject = json(h.options, {}).subject || 'general';
  const ids = new Set(elevii(h.class_id).map((s) => s.id));
  let n = 0;
  tx(() => {
    for (const [sid, c] of Object.entries(calificative || {})) {
      const id = Number(sid);
      if (!ids.has(id)) continue;
      run('DELETE FROM calificative WHERE student_id = ? AND homework_id = ?', id, h.id);
      if (c == null || c === '') continue;
      if (!CALIFICATIVE.includes(c)) throw Object.assign(new Error('Calificativ necunoscut.'), { status: 400 });
      run('INSERT INTO calificative (class_id, student_id, subject, homework_id, calificativ, user_id) VALUES (?, ?, ?, ?, ?, ?)', h.class_id, id, subject, h.id, c, userId);
      n++;
    }
  });
  return n;
}

const mediaCalificativelor = (lista) => {
  if (!lista.length) return null;
  const m = lista.reduce((a, c) => a + PUNCTE[c], 0) / lista.length;
  return CALIFICATIVE.find((c) => PUNCTE[c] === Math.min(4, Math.max(1, Math.floor(m + 0.5))));
};

/**
 * Calificativele pe o perioadă: pentru fiecare materie cu teste sau exerciții în perioadă,
 * pe fiecare copil: calificativele de la teste, procentul la exerciții, propunerea și ce a pus învățătorul.
 * Propunerea: media calificativelor de la teste; fără teste, din exerciții (dacă sunt destule răspunsuri).
 */
function calificativePerioada(cls, perioadaId) {
  const P = perioade(cls.org_id);
  const per = P.lista.find((p) => p.id === perioadaId) || P.lista.find((p) => p.id === P.curenta);
  const C = catalog();
  const elevi = elevii(cls.id);
  const teste = all("SELECT * FROM homework WHERE class_id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NULL AND date(created_at) BETWEEN ? AND ? ORDER BY id", cls.id, per.de, per.pana);
  // rezultatele tuturor testelor dintr-o singură interogare (nu câte una pe test)
  const rezTeste = new Map(teste.map((h) => [h.id, new Map()]));
  if (teste.length) {
    for (const r of all(`SELECT homework_id, student_id, correct, total FROM homework_results WHERE homework_id IN (${teste.map(() => '?').join(',')})`, ...teste.map((h) => h.id))) rezTeste.get(r.homework_id).set(r.student_id, r);
  }
  const puseTeste = new Map(all(`SELECT homework_id || ':' || student_id AS k, calificativ FROM calificative WHERE class_id = ? AND homework_id IS NOT NULL`, cls.id).map((r) => [r.k, r.calificativ]));
  const ex = all(
    `SELECT student_id, subject, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE class_id = ? AND student_id IS NOT NULL AND created_at >= ? AND created_at < date(?, '+1 day') GROUP BY student_id, subject`,
    cls.id, per.de, per.pana,
  );
  const exMap = new Map(ex.map((r) => [`${r.student_id}:${r.subject}`, r]));
  const puse = new Map(all('SELECT student_id, subject, calificativ FROM calificative WHERE class_id = ? AND perioada = ?', cls.id, per.id).map((r) => [`${r.student_id}:${r.subject}`, r.calificativ]));
  const materiiTeste = teste.map((h) => json(h.options, {}).subject).filter(Boolean);
  // exercițiile (jocuri, lecții) intră doar la materiile din programa clasei; testele și calificativele puse, la orice materie
  const dinPrograma = new Set((programa().materii.get(Number(cls.grade)) || []).map((m) => m.subject));
  const materii = [...new Set([...materiiTeste, ...ex.filter((r) => r.n >= 5 && dinPrograma.has(r.subject)).map((r) => r.subject), ...[...puse.keys()].map((k) => k.split(':')[1])])];
  const ordine = [...new Set([...C.unitati.keys()].filter((k) => k.startsWith(`${cls.grade}|`)).map((k) => k.split('|')[1]))];
  materii.sort((a, b) => (ordine.indexOf(a) + 1 || 99) - (ordine.indexOf(b) + 1 || 99));
  return {
    perioada: per,
    perioade: P.lista,
    praguri: PRAGURI,
    materii: materii.map((subject) => {
      const tm = teste.filter((h) => json(h.options, {}).subject === subject);
      return {
        subject,
        materie: C.nume[subject] || subject,
        teste: tm.map((h) => ({ id: h.id, title: h.title, unitate: String(json(h.options, {}).unitate || '').split('|')[2] || '', created_at: h.created_at })),
        elevi: elevi.map((s) => {
          const laTeste = tm.map((h) => {
            const r = rezTeste.get(h.id).get(s.id);
            const p = r ? procent(r.correct, r.total) : null;
            const pus = puseTeste.get(`${h.id}:${s.id}`) || null;
            return { test: h.id, procent: p, calificativ: pus || propune(p), confirmat: !!pus };
          });
          const date = laTeste.filter((x) => x.calificativ).map((x) => x.calificativ);
          const e = exMap.get(`${s.id}:${subject}`);
          const pEx = e ? procent(e.ok, e.n) : null;
          const propus = date.length ? mediaCalificativelor(date) : e && e.n >= MIN_EXERCITII ? propune(pEx) : null;
          return {
            id: s.id,
            nume: numeElev(s),
            teste: laTeste,
            exercitii: e ? { raspunsuri: e.n, procent: pEx } : null,
            propus,
            din: date.length ? 'teste' : propus ? 'exercitii' : null,
            calificativ: puse.get(`${s.id}:${subject}`) || null,
          };
        }),
      };
    }),
  };
}

/** Învățătorul pune calificativele unei materii pe perioadă (null = șterge). */
function punePePerioada(cls, userId, perioadaId, subject, calificative) {
  if (!perioade(cls.org_id).lista.some((p) => p.id === perioadaId)) throw Object.assign(new Error('Perioada nu există.'), { status: 400 });
  if (!/^[a-z]{2,20}$/.test(String(subject))) throw Object.assign(new Error('Materia nu este validă.'), { status: 400 });
  const ids = new Set(elevii(cls.id).map((s) => s.id));
  let n = 0;
  tx(() => {
    for (const [sid, c] of Object.entries(calificative || {})) {
      const id = Number(sid);
      if (!ids.has(id)) continue;
      run('DELETE FROM calificative WHERE student_id = ? AND subject = ? AND perioada = ?', id, subject, perioadaId);
      if (c == null || c === '') continue;
      if (!CALIFICATIVE.includes(c)) throw Object.assign(new Error('Calificativ necunoscut.'), { status: 400 });
      run('INSERT INTO calificative (class_id, student_id, subject, perioada, calificativ, user_id) VALUES (?, ?, ?, ?, ?, ?)', cls.id, id, subject, perioadaId, c, userId);
      n++;
    }
  });
  return n;
}

/**
 * Harta greșelilor pe unități: pentru fiecare unitate din programa clasei, cât de bine merge clasa
 * și fiecare copil (din răspunsurile din jocuri, teme, bilete și teste), lecțiile cele mai grele
 * și copiii care au nevoie de ajutor. Unitățile nelucrate apar și ele, ca harta să arate toată programa.
 */
// CP: lecțiile de română și matematică ale clasei pregătitoare nu sunt în catalogul jocurilor.
// Unitățile vin din programa CP (aceeași ca la ÎR), iar lecțiile jocurilor de la tablă (cp-…, din banca CP)
// intră la materia lor, într-o unitate „Jocurile de la tablă”.
let cp = null;
function lectiiCP() {
  if (cp) return cp;
  const lectii = new Map();
  const unitati = new Map();
  const pune = (id, titlu, cheie) => {
    if (lectii.has(id)) return;
    lectii.set(id, { id, titlu, cheieUnitate: cheie });
    (unitati.get(cheie) || unitati.set(cheie, []).get(cheie)).push(id);
  };
  for (const l of require('./remediere').programa().values()) if (l.grade === 0) pune(l.id, l.titlu, `0|${l.materie}|${l.unitate}`);
  try {
    const txt = require('node:fs').readFileSync(require('node:path').join(__dirname, '../public/games/shared/banca-cp.js'), 'utf8');
    for (const m of txt.matchAll(/^\s*\["(cp-[a-z0-9-]+)", "([a-z-]+)", "((?:[^"\\]|\\.)*)", \[/gm)) pune(m[1], JSON.parse(`"${m[3]}"`), `0|${m[2]}|Jocurile de la tablă`);
  } catch {}
  cp = { lectii, unitati };
  return cp;
}

function hartaGreselilor(cls, zile = 90) {
  const C = catalog();
  const CP = cls.grade === 0 ? lectiiCP() : null;
  // 🗓️ pachetele de sezon: unitatea „Tradiții românești → Pachete de sezon” (aceeași ca la 📋 Teste de unitate)
  const ps = require('./pachete-sezon').unitate(cls.grade);
  const PS = ps ? new Map(ps.lectii.map((l) => [l.id, { titlu: l.titlu, cheieUnitate: ps.cheie }])) : null;
  const lectia = (id) => C.lectii.get(id) || CP?.lectii.get(id) || PS?.get(id) || null;
  const LA = require('./lectii-animate');
  const dela = zile > 0 ? `-${zile} days` : '-100 years';
  const elevi = elevii(cls.id);
  const ids = new Set(elevi.map((s) => s.id));
  const peLectie = new Map(all(
    "SELECT lesson, COUNT(*) AS n, SUM(correct) AS ok, COUNT(DISTINCT student_id) AS copii FROM answers WHERE class_id = ? AND lesson IS NOT NULL AND created_at >= datetime('now', ?) GROUP BY lesson",
    cls.id, dela,
  ).map((r) => [r.lesson, r]));
  const peElev = all(
    "SELECT student_id, lesson, COUNT(*) AS n, SUM(correct) AS ok FROM answers WHERE class_id = ? AND lesson IS NOT NULL AND student_id IS NOT NULL AND created_at >= datetime('now', ?) GROUP BY student_id, lesson",
    cls.id, dela,
  );
  // unitățile: ale clasei (toată programa) + cele din alte clase la care s-a lucrat (recapitulări)
  const chei = [...C.unitati.keys()].filter((k) => k.startsWith(`${cls.grade}|`));
  // la CP: toată programa de română și matematică (unitatea jocurilor de la tablă doar dacă s-a jucat)
  if (CP) for (const k of CP.unitati.keys()) if (!k.endsWith('|Jocurile de la tablă') && !chei.includes(k)) chei.push(k);
  // pachetele de sezon: după celelalte unități ale materiei lor
  if (ps && !chei.includes(ps.cheie)) {
    const dupa = chei.findLastIndex((k) => k.startsWith(`${cls.grade}|${ps.subject}|`));
    chei.splice(dupa < 0 ? chei.length : dupa + 1, 0, ps.cheie);
  }
  for (const l of peLectie.keys()) {
    const k = lectia(l)?.cheieUnitate;
    if (k && !chei.includes(k)) chei.push(k);
  }
  const unitati = new Map();
  for (const cheie of chei) {
    const [g, subject, unitate] = cheie.split('|');
    const lectii = (C.unitati.get(cheie) || CP?.unitati.get(cheie) || (ps && cheie === ps.cheie ? [...PS.keys()] : [])).map((id) => {
      const r = peLectie.get(id);
      const a = LA.dupaCatalog(id);
      return { id, titlu: lectia(id)?.titlu || id, n: r?.n || 0, procent: r ? procent(r.ok, r.n) : null, animata: a ? { id: a.id, titlu: a.titlu, icon: a.icon } : null };
    });
    const n = lectii.reduce((x, l) => x + l.n, 0);
    const ok = lectii.reduce((x, l) => x + (peLectie.get(l.id)?.ok || 0), 0);
    unitati.set(cheie, { cheie, grade: Number(g), subject, materie: C.nume[subject] || subject, unitate, lectii, n, procent: n ? procent(ok, n) : null, elevi: {}, deAjutat: [] });
  }
  for (const r of peElev) {
    if (!ids.has(r.student_id)) continue;
    const u = unitati.get(lectia(r.lesson)?.cheieUnitate);
    if (!u) continue;
    const e = (u.elevi[r.student_id] ||= { n: 0, ok: 0 });
    e.n += r.n;
    e.ok += r.ok;
  }
  for (const u of unitati.values()) {
    for (const [id, e] of Object.entries(u.elevi)) {
      e.procent = procent(e.ok, e.n);
      delete e.ok;
      if (e.n >= 3 && e.procent < 60) u.deAjutat.push(Number(id));
    }
    u.grele = u.lectii.filter((l) => l.n >= 3 && l.procent < 70).sort((a, b) => a.procent - b.procent).map((l) => l.id);
  }
  const ordine = [...new Set(chei.map((k) => k.split('|')[1]))];
  const materii = ordine.map((subject) => {
    const lista = [...unitati.values()].filter((u) => u.subject === subject).sort((a, b) => (a.grade === cls.grade) - (b.grade === cls.grade) || 0);
    return { subject, materie: lista[0].materie, n: lista.reduce((x, u) => x + u.n, 0), unitati: lista };
  });
  // întâi materiile la care se lucrează; unitățile rămân în ordinea programei (recapitulările din alte clase la final)
  materii.sort((a, b) => b.n - a.n);
  for (const m of materii) m.unitati.sort((a, b) => (b.grade === cls.grade) - (a.grade === cls.grade));
  return { zile, elevi: elevi.map((s) => ({ id: s.id, nume: numeElev(s), first_name: s.first_name, last_name: s.last_name, gender: s.gender })), materii };
}

module.exports = { hartaGreselilor, CALIFICATIVE, NUME, PRAGURI, propune, perioade, unitati, rezultateTest, puneLaTest, calificativePerioada, punePePerioada, mediaCalificativelor };

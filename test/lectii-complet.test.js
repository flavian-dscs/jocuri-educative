'use strict';
// Lecțiile animate în două variante (de la clasa a II-a): De bază (lecția scurtă, întrebări simple) și
// Completă (`<id>-complet.mjs`: lecția pe larg, întrebări simple și mai grele). Completă o acoperă și pe
// cea De bază, aduce steluțe în plus și mai mulți bănuți; jocurile de după ea amestecă întrebările.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const LA = require('../server/lectii-animate');
const F = require('../server/familie');

const DOSAR = path.join(__dirname, '..', 'public', 'js', 'lectii-animate');
const bunaVarianta = (varr, corect) => {
  const v = (varr || []).map(String);
  return v.length >= 2 && v.length <= 4 && new Set(v).size === v.length && v.includes(String(corect));
};

test('variantele Complete: fișiere, legătura cu lecția De bază și întrebările lor', async () => {
  const { LISTA, COMPLETE } = await import('../public/js/lectii-animate/index.mjs');
  assert.ok(Array.isArray(COMPLETE) && COMPLETE.length >= 2);
  assert.equal(new Set(COMPLETE).size, COMPLETE.length, 'fără dubluri în COMPLETE');
  for (const id of COMPLETE) {
    assert.ok(LISTA.includes(id), `${id}: lecția De bază trebuie să fie în LISTA`);
    assert.ok(fs.existsSync(path.join(DOSAR, `${id}-complet.mjs`)), `${id}: lipsește ${id}-complet.mjs`);
    const B = await import(`../public/js/lectii-animate/${id}.mjs`);
    const C = await import(`../public/js/lectii-animate/${id}-complet.mjs`);
    assert.equal(C.LECTIE.id, `${id}-complet`);
    assert.equal(C.LECTIE.baza, id);
    assert.equal(B.LECTIE.baza, undefined, `${id}: lecția De bază nu are câmpul baza`);
    assert.equal(C.LECTIE.catalog ?? null, null, `${id}: doar varianta De bază se leagă de catalog (harta)`);
    assert.ok(B.LECTIE.clasa >= 2 && C.LECTIE.clasa === B.LECTIE.clasa, `${id}: variantele sunt doar de la clasa a II-a`);
    for (const k of ['materie', 'mascota']) assert.equal(C.LECTIE[k], B.LECTIE[k], `${id}: ${k} diferă`);
    assert.deepEqual(C.LECTIE.programa, B.LECTIE.programa, `${id}: programa diferă`);
    const inLectie = C.PASI.filter((p) => p.q);
    assert.ok(inLectie.length >= 6, `${id}-complet: prea puține întrebări în lecție (${inLectie.length})`);
    for (const p of inLectie) assert.ok(bunaVarianta(p.q.var, p.q.corect), `${id}-complet: ${p.q.text}`);
    const ex = C.exercitii();
    assert.ok(ex.length >= 6, `${id}-complet: prea puține exerciții (${ex.length})`);
    for (const e of ex) assert.ok(bunaVarianta(e.var, e.corect), `${id}-complet: ${e.q}`);
    // varianta Completă e mai lungă decât cea De bază
    assert.ok(C.PASI.length > B.PASI.length, `${id}: varianta Completă ar trebui să fie mai pe larg`);
  }
  for (const id of LISTA) assert.ok(!id.endsWith('-complet'), `${id}: variantele Complete nu stau în LISTA`);
});

test('întrebările pentru jocuri: Completă = cele simple + cele mai grele; fără variantă → De bază', async () => {
  await LA.incarca();
  const { COMPLETE } = await import('../public/js/lectii-animate/index.mjs');
  const cheie = (q) => q.prompt + '|' + q.choices.join('|');
  for (const id of COMPLETE) {
    assert.ok(LA.areComplet(id), id);
    const baza = LA.intrebari(id, 'baza');
    const complet = LA.intrebari(id, 'complet');
    assert.deepEqual(LA.intrebari(id), baza, 'implicit: De bază');
    const toate = new Set(complet.map(cheie));
    for (const q of baza) assert.ok(toate.has(cheie(q)), `${id}: lipsește din Completă: ${q.prompt}`);
    assert.ok(complet.length > baza.length, `${id}: Completă adaugă întrebări`);
    for (const q of complet) assert.equal(q.lectie, id, 'id-ul public rămâne cel De bază');
  }
  const simpla = 'cl1-zeci-unitati';
  assert.equal(LA.areComplet(simpla), false);
  assert.equal(LA.nivelValid(simpla, 'complet'), 'baza');
  assert.deepEqual(LA.intrebari(simpla, 'complet'), LA.intrebari(simpla, 'baza'));
  assert.equal(LA.lectie('cl3-inmultire-cu-o-cifra-complet'), null, 'varianta Completă nu e o lecție separată');
});

test('acasă: Completă dă mai multe steluțe și bănuți; De bază după Completă nu mai dă bănuți', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const bani = (id) => one('SELECT coins FROM students WHERE id = ?', id).coins;
  try {
    await p('POST', '/inscriere', { email: 'complet@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    const ion = (await p('POST', '/copii', { first_name: 'Ion', grade: 3, gender: 'M' })).body.copil;
    const lectia = 'cl3-inmultire-cu-o-cifra';

    // Ana: De bază
    const b0 = bani(ana.id);
    let a = await p('POST', `/copii/${ana.id}/lectie-animata/${lectia}/gata`, { corecte: 9, total: 10, sec: 200, nivel: 'baza' });
    assert.equal(a.status, 200);
    assert.equal(a.body.nivel, 'baza');
    assert.equal(a.body.stelute, 3);
    assert.equal(a.body.bonus, 0);
    assert.equal(a.body.banuti, F.ANIMATA.banuti.baza);
    assert.equal(bani(ana.id) - b0, F.ANIMATA.banuti.baza);

    // Dan: Completă (aceeași notă): mai multe steluțe și mai mulți bănuți
    const d0 = bani(dan.id);
    let d = await p('POST', `/copii/${dan.id}/lectie-animata/${lectia}/gata`, { corecte: 16, total: 17, sec: 500, nivel: 'complet' });
    assert.equal(d.status, 200);
    assert.equal(d.body.nivel, 'complet');
    assert.equal(d.body.stele, 3, 'nota lecției rămâne 1–3');
    assert.equal(d.body.bonus, F.ANIMATA.bonus_complet);
    assert.ok(d.body.stelute > a.body.stelute, 'Completă: mai multe steluțe');
    assert.ok(d.body.banuti > a.body.banuti, 'Completă: mai mulți bănuți');
    assert.equal(bani(dan.id) - d0, F.ANIMATA.banuti.complet);
    assert.equal(d.body.nivel_atins, 2);
    assert.equal(one("SELECT MAX(n) AS n FROM stele_copil WHERE student_id = ? AND sursa = 'animata'", dan.id).n, 3, 'steluțele lecției rămân 0–3');

    // Dan, apoi De bază (aceeași zi și altă zi): fără bănuți, nivelul rămâne Completă
    d = await p('POST', `/copii/${dan.id}/lectie-animata/${lectia}/gata`, { corecte: 10, total: 10, nivel: 'baza' });
    assert.equal(d.body.banuti, 0);
    assert.equal(d.body.repetata, true);
    process.env.ZI_AZI = F.plusZile(F.ziRo(), 1);
    const d1 = bani(dan.id);
    d = await p('POST', `/copii/${dan.id}/lectie-animata/${lectia}/gata`, { corecte: 10, total: 10, nivel: 'baza' });
    assert.equal(d.body.repetata, false);
    assert.equal(d.body.banuti, 0, 'De bază după Completă: 0 bănuți');
    assert.equal(bani(dan.id), d1);
    assert.equal(d.body.nivel_atins, 2);

    // Ana, a doua zi, Completă: primește bănuții Completei chiar dacă a făcut De bază
    a = await p('POST', `/copii/${ana.id}/lectie-animata/${lectia}/gata`, { corecte: 15, total: 17, nivel: 'complet' });
    assert.equal(a.body.nivel, 'complet');
    assert.equal(a.body.banuti, F.ANIMATA.banuti.complet);
    // a doua oară, aceeași zi: nimic nou
    a = await p('POST', `/copii/${ana.id}/lectie-animata/${lectia}/gata`, { corecte: 17, total: 17, nivel: 'complet' });
    assert.equal(a.body.repetata, true);
    assert.equal(a.body.banuti, 0);
    assert.equal(a.body.stelute, 0);
    delete process.env.ZI_AZI;

    // prea puține întrebări pentru Completă (sau lecție fără variantă): se socotește De bază
    let i = await p('POST', `/copii/${ion.id}/lectie-animata/${lectia}/gata`, { corecte: 8, total: 8, nivel: 'complet' });
    assert.equal(i.body.nivel, 'baza');
    assert.equal(i.body.bonus, 0);
    assert.equal(i.body.banuti, F.ANIMATA.banuti.baza);
    const { LISTA, COMPLETE } = await import('../public/js/lectii-animate/index.mjs');
    const faraComplet = LISTA.find((id) => id.startsWith('cl1-') && !COMPLETE.includes(id));
    assert.ok(faraComplet, 'trebuie să existe o lecție fără variantă Completă (clasa I nu are)');
    i = await p('POST', `/copii/${ion.id}/lectie-animata/${faraComplet}/gata`, { corecte: 15, total: 15, nivel: 'complet' });
    assert.equal(i.body.nivel, 'baza');

    // pagina lecțiilor (și drumul) știe ce nivel a făcut copilul
    let info = (await p('GET', `/copii/${dan.id}/lectie-animata`)).body;
    assert.equal(info.niveluri[lectia], 2);
    info = (await p('GET', `/copii/${ion.id}/lectie-animata`)).body;
    assert.equal(info.niveluri[lectia], 1);

    // jocurile de după Completă: întrebări simple și mai grele
    let st = (await p('GET', `/copii/${dan.id}/lectie-joc`)).body;
    assert.equal(st.lectie.id, lectia);
    assert.equal(st.lectie.nivel, 'baza', 'ultima lecție a fost De bază');
    st = (await p('POST', `/copii/${dan.id}/lectie-joc`, { lectie: lectia, nivel: 'complet' })).body;
    assert.equal(st.lectie.nivel, 'complet');
    const complet = new Set(LA.intrebari(lectia, 'complet').map((q) => q.prompt));
    const doarBaza = new Set(LA.intrebari(lectia, 'baza').map((q) => q.prompt));
    const j = (await p('GET', `/copii/${dan.id}/joc-acasa?n=30`)).body;
    assert.equal(j.domeniu.id, 'lectie');
    for (const q of j.intrebari) assert.ok(complet.has(q.prompt), q.prompt);
    assert.ok(j.intrebari.some((q) => !doarBaza.has(q.prompt)), 'și întrebări din varianta Completă');
    st = (await p('POST', `/copii/${dan.id}/lectie-joc`, { lectie: lectia, nivel: 'baza' })).body;
    const jb = (await p('GET', `/copii/${dan.id}/joc-acasa?n=10`)).body;
    for (const q of jb.intrebari) assert.ok(doarBaza.has(q.prompt), `De bază: doar întrebări simple (${q.prompt})`);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

// ---------- a treia variantă, doar la clasa a IV-a: 📚 Completă (intern „integral”, `<id>-integral.mjs`) ----------
// Lecția întreagă (~13–15 minute), cu tot ce se predă la școală și „Fișa lecției” de tipărit.
test('varianta Completă de la clasa a IV-a: fișiere, Fișa lecției, legătura cu celelalte variante', async () => {
  const { LISTA, COMPLETE, INTEGRALE } = await import('../public/js/lectii-animate/index.mjs');
  assert.ok(Array.isArray(INTEGRALE));
  assert.equal(new Set(INTEGRALE).size, INTEGRALE.length, 'fără dubluri în INTEGRALE');
  for (const id of INTEGRALE) {
    assert.ok(LISTA.includes(id) && COMPLETE.includes(id), `${id}: are nevoie de De bază și Aprofundată`);
    const B = await import(`../public/js/lectii-animate/${id}.mjs`);
    const C = await import(`../public/js/lectii-animate/${id}-complet.mjs`);
    const I = await import(`../public/js/lectii-animate/${id}-integral.mjs`);
    assert.equal(B.LECTIE.clasa, 4, `${id}: doar la clasa a IV-a`);
    assert.equal(I.LECTIE.id, `${id}-integral`);
    assert.equal(I.LECTIE.baza, id);
    assert.equal(I.LECTIE.catalog ?? null, null);
    for (const k of ['materie', 'mascota', 'clasa']) assert.equal(I.LECTIE[k], B.LECTIE[k], `${id}: ${k} diferă`);
    assert.ok(I.PASI.length > C.PASI.length, `${id}: Completă e mai lungă decât Aprofundată`);
    assert.ok(I.PASI.length <= 65, `${id}: cel mult ~18 minute (${I.PASI.length} pași)`);
    const inLectie = I.PASI.filter((p) => p.q);
    assert.ok(inLectie.length >= 12, `${id}-integral: prea puține întrebări (${inLectie.length})`);
    for (const p of inLectie) assert.ok(bunaVarianta(p.q.var, p.q.corect), `${id}-integral: ${p.q.text}`);
    const ex = I.exercitii();
    assert.ok(ex.length >= 7, `${id}-integral: prea puține exerciții (${ex.length})`);
    for (const e of ex) assert.ok(bunaVarianta(e.var, e.corect), `${id}-integral: ${e.q}`);
    assert.equal(I.CAPITOLE[I.CAPITOLE.length - 1], 'Fișa lecției');
    assert.ok(I.FISA && I.FISA.idei.length >= 4 && I.FISA.intrebari.length === 3, `${id}: FISA`);
    for (const q of I.FISA.intrebari) assert.ok(q.q && q.r);
  }
  for (const id of LISTA) assert.ok(!id.endsWith('-integral'), `${id}: variantele Complete nu stau în LISTA`);
});

test('nivelul cerut: Completă coboară la Aprofundată, apoi la De bază, dacă lecția nu le are', async () => {
  await LA.incarca();
  const { COMPLETE, INTEGRALE } = await import('../public/js/lectii-animate/index.mjs');
  const doarAprofundata = COMPLETE.find((id) => !INTEGRALE.includes(id));
  assert.equal(LA.areIntegral(doarAprofundata), false);
  assert.equal(LA.nivelValid(doarAprofundata, 'integral'), 'complet');
  assert.equal(LA.nivelValid('cl1-zeci-unitati', 'integral'), 'baza');
  assert.deepEqual(LA.intrebari(doarAprofundata, 'integral'), LA.intrebari(doarAprofundata, 'complet'));
  assert.ok(F.ANIMATA.banuti.integral > F.ANIMATA.banuti.complet && F.ANIMATA.bonus_integral > F.ANIMATA.bonus_complet);
  assert.equal(F.NIVEL_ANIMATA.integral, 3);
  for (const id of INTEGRALE) {
    assert.equal(LA.nivelValid(id, 'integral'), 'integral');
    const cheie = (q) => q.prompt + '|' + q.choices.join('|');
    const toate = new Set(LA.intrebari(id, 'integral').map(cheie));
    for (const q of LA.intrebari(id, 'complet')) assert.ok(toate.has(cheie(q)), `${id}: Completă le cuprinde pe cele din Aprofundată`);
    assert.ok(toate.size > LA.intrebari(id, 'complet').length, `${id}: Completă adaugă întrebări`);
  }
});

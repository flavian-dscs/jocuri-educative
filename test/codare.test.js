'use strict';
// 🧩 Codez cu Kooli: ≥50 de exerciții pe fiecare clasă (grădiniță → clasa a IV-a), fiecare rezolvabil cu programul lui Kooli,
// programele de reparat chiar au o greșeală, lecțiile își arată blocul pe hartă; serverul refuză un program greșit.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const M = require('../public/js/codare/motor.mjs');
const N = require('../public/js/codare/niveluri.mjs');
const T = require('../public/js/codare/texte.mjs');

const PUB = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUB, f), 'utf8');

test('fiecare clasă are cel puțin 50 de exerciții, în 6 capitole, cu lecție; generarea nu are erori', () => {
  assert.deepStrictEqual(N.ERORI, []);
  assert.deepStrictEqual(N.ORDINE_CLASE, ['g', 'cp', 'c1', 'c2', 'c3', 'c4']);
  for (const cls of N.CLASE_CODARE) {
    const ex = cls.capitole.flatMap((c) => c.exercitii);
    assert.ok(ex.length >= 50, `${cls.id}: doar ${ex.length} exerciții`);
    assert.strictEqual(cls.capitole.length, 6, cls.id);
    for (const cap of cls.capitole) {
      assert.ok(cap.lectie.length >= 1, `${cap.id}: fără lecție`);
      assert.ok(cap.exercitii.length >= 6, `${cap.id}: prea puține exerciții`);
    }
  }
  assert.ok(Object.keys(N.EXERCITII).length >= 300);
});

test('programul lui Kooli rezolvă fiecare exercițiu cu 3 stele; harta e cel mult 9 × 9', () => {
  for (const ex of Object.values(N.EXERCITII)) {
    const v = M.verifica(ex, M.citeste(ex.sol));
    assert.ok(v.ok, `${ex.id}: soluția nu trece (${v.motiv})`);
    assert.strictEqual(v.stele, 3, `${ex.id}: soluția are ${v.stele} stele`);
    for (const h of M.harti(ex).filter((x) => x.harta)) {
      assert.ok(h.harta.length <= 9 && h.harta.every((r) => r.length <= 9), `${ex.id}: harta e prea mare`);
    }
    // blocurile soluției sunt toate în paleta exercițiului
    for (const b of M.folosite(M.citeste(ex.sol))) assert.ok(ex.blocuri.includes(b), `${ex.id}: blocul ${b} lipsește din paletă`);
  }
});

test('programele de reparat au o greșeală adevărată; lecțiile își rulează exemplul fără greș', () => {
  let repara = 0;
  for (const ex of Object.values(N.EXERCITII)) {
    if (!ex.dat) continue;
    repara++;
    assert.ok(!M.verifica(ex, M.citeste(ex.dat)).ok, `${ex.id}: programul de reparat merge deja`);
  }
  assert.ok(repara >= 20, `doar ${repara} exerciții de reparat`);
  for (const cls of N.CLASE_CODARE) for (const cap of cls.capitole) for (const p of cap.lectie) {
    if (p.demo) assert.ok(M.verifica(p.demo, M.citeste(p.demo.sol)).ok, `${cap.id}: exemplul lecției nu merge`);
  }
});

test('motorul: scrierea scurtă dus-întors, buclele, condițiile, blocul meu și limitele', () => {
  for (const s of ['3{F}R', 'U{?F{F}:{R}}', 'XXX|FLFR', '2{M3{J}}', 'U{F?b{A}}']) assert.strictEqual(M.scrie(M.citeste(s)), s);
  assert.throws(() => M.citeste('3{F'));
  // nu se poate trișa cu o buclă fără sfârșit: se oprește singur
  const ex = N.EXERCITII['c26-1'] || Object.values(N.EXERCITII).find((e) => e.sol.startsWith('U{'));
  const r = M.ruleaza(M.citeste('U{L}'), M.harti(ex)[0].harta, M.harti(ex)[0].dir);
  assert.ok(r.pasi.length <= M.MAX_PASI + 5);
  assert.ok(!M.verifica(ex, M.citeste('U{L}')).ok);
  // prea multe blocuri: motivul „max”
  const cuMax = Object.values(N.EXERCITII).find((e) => e.max && e.max < 6 && e.tip === 'drum' && !e.harti);
  assert.ok(cuMax);
  const lung = M.citeste(cuMax.sol);
  assert.ok(M.numara(lung) <= cuMax.max);
  assert.strictEqual(N.clasaPentru(null), 'g');
  assert.strictEqual(N.clasaPentru(0), 'cp');
  assert.strictEqual(N.clasaPentru(3), 'c3');
  assert.strictEqual(N.clasaPentru(7), 'c4');
});

test('Kooli spune doar propoziții fixe, adunate pentru înregistrare; ecranul nu folosește vocea dispozitivului', () => {
  const tot = T.toateTextele(N.CLASE_CODARE, N.EXERCITII);
  assert.ok(tot.length > 100);
  for (const t of tot) assert.ok(t.length <= 260, `prea lung: ${t}`);
  const ecran = citeste('js/codare/ecran.mjs');
  assert.doesNotMatch(ecran, /speechSynthesis|🤖 Kooli/);
  assert.match(fs.readFileSync(path.join(__dirname, '..', 'scripts', 'voci-texte.mjs'), 'utf8'), /colecteazaCodare/);
  // acasă și la cei mici: se deschide la nevoie (import dinamic), cu vocea înregistrată
  assert.match(citeste('js/familie.js'), /import\('\.\/codare\/ecran\.mjs'\)/);
  assert.match(citeste('js/mici/app.js'), /import\('\.\.\/codare\/ecran\.mjs'\)/);
  assert.doesNotMatch(citeste('js/familie.js'), /^import .*codare/m);
});

test('serverul: un program bun dă stele și un bănuț (o dată), unul greșit e refuzat, plafonul pe zi', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const C = require('../server/codare');
  const { run } = require('../server/db');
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
  try {
    await p('POST', '/inscriere', { email: 'codare@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/codare`;
    let st = (await p('GET', u)).body;
    assert.deepStrictEqual(st.rezolvate, {});
    assert.strictEqual(st.clasa, 1);
    const bani0 = st.coins;

    const ex = N.EXERCITII['c16-1']; // 5{F}, fără limită de blocuri
    // greșit: refuzat, fără bănuți
    assert.strictEqual((await p('POST', `${u}/rezolvat`, { id: ex.id, program: 'F' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/rezolvat`, { id: 'nu-exista', program: 'F' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/rezolvat`, { id: ex.id, program: '3{F' })).status, 400);
    // bun, dar lung: 2 sau 1 stea, un bănuț
    let r = (await p('POST', `${u}/rezolvat`, { id: 'c11-1', program: M.scrie(M.citeste(N.EXERCITII['c11-1'].sol)) })).body;
    assert.strictEqual(r.bani, 1);
    r = (await p('POST', `${u}/rezolvat`, { id: ex.id, program: 'FFFFF' })).body;
    assert.ok(r.ok && r.stele < 3 && r.bani === 1 && r.nou);
    // din nou, mai scurt: 3 stele, fără bănuț în plus
    r = (await p('POST', `${u}/rezolvat`, { id: ex.id, program: ex.sol })).body;
    assert.ok(r.ok && r.stele === 3 && r.bani === 0 && !r.nou);
    assert.strictEqual(r.stare.rezolvate[ex.id], 3);
    assert.strictEqual(r.stare.coins, bani0 + 2);

    // plafonul pe zi
    run('UPDATE codare_rezolvate SET bani = ? WHERE student_id = ? AND exercitiu = ?', C.PLAFON, c.id, ex.id);
    const alt = N.EXERCITII['c12-1'];
    r = (await p('POST', `${u}/rezolvat`, { id: alt.id, program: alt.sol })).body;
    assert.ok(r.ok && r.bani === 0, 'peste plafon: rezolvat, dar fără bănuț');
    assert.strictEqual(C.rezumat({ id: c.id }).rezolvate, 3);
  } finally {
    server.close();
  }
});

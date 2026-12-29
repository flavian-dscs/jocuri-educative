'use strict';
// 🔧 Piese de construit: fișele (pe niveluri, de la 3–4 ani la clasa a IV-a) sunt toate construibile, iar acasă bănuții vin
// doar cu răspunsul bun, o singură dată pe fișă și cel mult 4 fișe pe zi; construcția liberă se verifică piesă cu piesă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const P = require('../public/js/piese/piese.mjs');

const dir = path.join(__dirname, '..', 'public', 'js', 'piese');
const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

test('fișele: 12 pe fiecare nivel, construibile, cu întrebare bună și fără mărci', () => {
  const ids = new Set();
  for (const nivel of P.ORDINE_NIVELURI) {
    const { FISE } = require(path.join(dir, 'fise', `${nivel}.mjs`));
    assert.ok(FISE.length >= 12, `${nivel}: ${FISE.length} fișe`);
    for (const f of FISE) {
      assert.equal(f.nivel, nivel, f.id);
      assert.ok(f.id.startsWith(`${nivel}-`), f.id);
      assert.ok(!ids.has(f.id), `${f.id} de două ori`);
      ids.add(f.id);
      assert.deepEqual(P.verificaFisa(f), [], f.id);
      const q = f.intrebare;
      assert.ok(q && q.text && Array.isArray(q.variante) && q.variante.length >= 2 && q.variante.length <= 4, `${f.id}: întrebarea`);
      assert.ok(Number.isInteger(q.corect) && q.corect >= 0 && q.corect < q.variante.length, `${f.id}: răspunsul bun`);
      assert.equal(new Set(q.variante.map(String)).size, q.variante.length, `${f.id}: variante diferite`);
      const text = JSON.stringify(f);
      assert.ok(!/[şţŞŢ]/.test(text), `${f.id}: diacritice cu sedilă`);
      assert.ok(!/\b(lego|duplo|mega bloks)\b/.test(fara(text)), `${f.id}: o marcă`);
      assert.ok(!/\b(sange|mort\w*|moarte|ucid\w*|arma\w*|pistol\w*)\b/.test(fara(text)), `${f.id}: cuvânt nepotrivit`);
    }
  }
  // nicio fișă mai mare decât îi permite nivelul (piesele mari la cei mici)
  const { FISE: mici } = require(path.join(dir, 'fise', 'g3.mjs'));
  assert.ok(mici.every((f) => P.toatePiesele(f).every((p) => P.NIVELURI.g3.marimi.includes(P.numeMarime(p.l, p.w)))));
});

test('verificarea planului: piesă în aer, suprapusă, în afara plăcii, culoare necunoscută', () => {
  const plan = (piese) => P.verificaPlan({ pasi: [{ piese }] }, 8);
  assert.deepEqual(plan([{ x: 0, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 0, y: 1, z: 1, l: 2, w: 2, c: 'galben' }]), []);
  assert.ok(plan([{ x: 0, y: 0, z: 1, l: 2, w: 2, c: 'rosu' }]).length, 'în aer');
  assert.ok(plan([{ x: 0, y: 0, z: 0, l: 2, w: 2, c: 'rosu' }, { x: 1, y: 1, z: 0, l: 2, w: 2, c: 'rosu' }]).length, 'suprapusă');
  assert.ok(plan([{ x: 7, y: 0, z: 0, l: 2, w: 2, c: 'rosu' }]).length, 'iese de pe placă');
  assert.ok(plan([{ x: 0, y: 0, z: 0, l: 2, w: 2, c: 'auriu' }]).length, 'culoare');
  assert.ok(plan([{ x: 0, y: 0, z: 0, l: 3, w: 3, c: 'rosu' }]).length, 'mărime');
});

test('acasă: bănuții pentru fișe și construcția liberă', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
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
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'piese@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Mara', grade: 1, gender: 'F' })).body.copil.id;
    let r = await p('GET', `/copii/${id}/piese`);
    assert.equal(r.status, 200);
    assert.equal(r.body.nivel, 'c1');
    assert.deepEqual(r.body.niveluri, ['g5', 'cp', 'c1']);
    assert.deepEqual(r.body.gata, []);

    const { FISE } = require(path.join(dir, 'fise', 'cp.mjs'));
    const gata = (f, raspuns = f.intrebare.corect) => p('POST', `/copii/${id}/piese/gata`, { fisa: f.id, raspuns });
    // răspunsul greșit nu aduce nimic
    r = await gata(FISE[0], (FISE[0].intrebare.corect + 1) % FISE[0].intrebare.variante.length);
    assert.equal(r.status, 400);
    // prima dată: 3 bănuți; a doua oară aceeași fișă: nimic
    r = await gata(FISE[0]);
    assert.deepEqual([r.status, r.body.bani, r.body.nou, r.body.coins], [200, 3, true, 3]);
    r = await gata(FISE[0]);
    assert.deepEqual([r.body.bani, r.body.nou, r.body.coins], [0, false, 3]);
    // cel mult 4 fișe plătite pe zi
    for (const f of FISE.slice(1, 4)) assert.equal((await gata(f)).body.bani, 3);
    r = await gata(FISE[4]);
    assert.deepEqual([r.body.bani, r.body.nou, r.body.coins], [0, true, 12]);
    r = await p('GET', `/copii/${id}/piese`);
    assert.equal(r.body.gata.length, 5);
    assert.equal(r.body.platite_azi, 4);
    // o fișă de alt nivel (3–4 ani) sau una care nu există
    const { FISE: g3 } = require(path.join(dir, 'fise', 'g3.mjs'));
    assert.equal((await gata(g3[0])).status, 400);
    assert.equal((await p('POST', `/copii/${id}/piese/gata`, { fisa: 'cp-nu-exista', raspuns: 0 })).status, 404);

    // construcția liberă: se păstrează; o piesă în aer nu se salvează
    const piese = [{ x: 0, y: 0, z: 0, l: 2, w: 4, c: 'rosu' }, { x: 0, y: 0, z: 1, l: 2, w: 2, c: 'albastru' }];
    r = await p('PUT', `/copii/${id}/piese/liber`, { nivel: 'c1', piese });
    assert.deepEqual([r.status, r.body.piese], [200, 2]);
    assert.deepEqual((await p('GET', `/copii/${id}/piese`)).body.liber, piese);
    assert.equal((await p('PUT', `/copii/${id}/piese/liber`, { nivel: 'c1', piese: [{ x: 0, y: 0, z: 3, l: 2, w: 2, c: 'rosu' }] })).status, 400);
    assert.equal((await p('PUT', `/copii/${id}/piese/liber`, { nivel: 'c1', piese: Array.from({ length: 501 }, () => piese[0]) })).status, 400);
  } finally {
    server.close();
  }
});

test('piesele în toate produsele: acasă, cei mici, grădinița, after-school-ul, școala', () => {
  const citeste = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
  assert.match(citeste('js/familie.js'), /import\('\.\/piese\/acasa\.mjs'\)/);
  assert.match(citeste('js/mici/atelier.js'), /import\('\.\.\/piese\/atelier\.mjs'\)/);
  assert.match(citeste('js/centru/portal.js'), /import\('\.\.\/piese\/portal\.mjs'\)/);
  assert.match(citeste('js/app.js'), /'\/clasa\/:id\/piese'/);
  // la cei mici: fără bănuți și fără întrebare scrisă
  const mici = citeste('js/mici/atelier.js');
  assert.match(mici, /cuIntrebare: false/);
  // nicio pagină nu folosește numele unei mărci
  for (const f of ['js/piese/piese.mjs', 'js/piese/atelier.mjs', 'js/piese/fisa.mjs', 'js/piese/acasa.mjs', 'js/piese/portal.mjs', 'js/piese/desen.mjs']) {
    assert.ok(!/\b(lego|duplo)\b/i.test(citeste(f)), `${f}: o marcă`);
  }
});

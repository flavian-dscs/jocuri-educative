'use strict';
// 🏙️ Orașul Isteț: harta centrului, întrebările meseriilor noi, tura de lucru (stele, bănuți, insignă),
// semafoarele (Permis de conducere) și abțibildurile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const O = require('../server/oras');

test('harta: 20 de clădiri pe 4 × 5, 18 meserii (13 din „De-a meseriile” și 5 noi)', () => {
  assert.equal(O.CLADIRI.length, 20);
  assert.equal(new Set(O.CLADIRI.map((c) => `${c.col},${c.rand}`)).size, 20);
  assert.ok(O.CLADIRI.every((c) => c.col >= 0 && c.col <= 3 && c.rand >= 0 && c.rand <= 4));
  assert.equal(O.MESERII_ORAS.length, 18);
  assert.equal(O.MESERII_ORAS.filter((m) => m.noua).length, 5);
  assert.deepEqual(O.MESERII_ORAS.filter((m) => m.noua).map((m) => m.id).sort(), ['bibliotecar', 'brutar', 'casier', 'farmacist', 'ghid']);
  assert.equal(new Set(O.MESERII_ORAS.map((m) => m.id)).size, 18);
  const vechi = new Set(require('../server/meserii').MESERII.map((m) => m.id));
  for (const m of O.MESERII_ORAS) assert.ok(m.noua || vechi.has(m.id), m.id);
});

test('întrebările meseriilor noi: varianta bună e printre variante, fără dubluri, pe toate clasele', () => {
  const r = require('../server/concurs').rng(42);
  for (const [id, lista] of Object.entries(O.SARCINI_NOI))
    for (let g = 0; g <= 4; g++)
      for (const f of lista)
        for (let k = 0; k < 40; k++) {
          const x = f(r, g);
          assert.ok(x.text && x.choices.length >= 2, `${id} cl.${g}`);
          assert.ok(x.corect >= 0 && x.corect < x.choices.length, `${id} cl.${g}: ${x.text}`);
          assert.equal(new Set(x.choices).size, x.choices.length, `${id} cl.${g}: ${x.text}`);
          assert.ok(!/[şţŞŢ]/.test(x.text + x.choices.join('')), `${id}: fără sedilă`);
          assert.ok(!/NaN|undefined/.test(x.text + x.choices.join('')), `${id}: ${x.text}`);
        }
});

test('orașul: tura de lucru, stelele, bănuții, insigna, semafoarele și abțibildurile', async () => {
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
    await p('POST', '/inscriere', { email: 'oras@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    let st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.cladiri.length, 20);
    assert.equal(st.meserii.length, 18);
    assert.equal(st.stele, 0);
    assert.equal(st.sarcini_pe_tura, 4, 'clasa I: 4 sarcini');
    assert.equal((await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'pilot' })).status, 404, 'pilotul vine în etapa 2');

    // o tură perfectă de poștaș
    let t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'postas' })).body;
    assert.equal(t.sarcini.length, 4);
    assert.ok(t.sarcini.every((x) => x.la && x.la !== 'gara' && st.cladiri.some((cl) => cl.id === x.la)));
    assert.ok(t.sarcini.every((x) => x.corect === undefined), 'răspunsul corect nu pleacă la telefon');
    assert.notEqual(t.sarcini[0].la, 'posta', 'prima sarcină e la altă clădire');
    assert.equal(new Set(t.sarcini.map((x) => x.la)).size, t.sarcini.length, 'clădiri diferite');
    assert.equal((await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i: 2, ales: 0 })).status, 409);
    const bani = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    let r;
    for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: O.__corect(t.tura, i) })).body;
    assert.equal(r.gata, true);
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.bani, O.BANUTI.pe_tura);
    assert.ok(r.rezultat.insigna);
    assert.equal(r.rezultat.uniforma, 'chipiu-postas');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + O.BANUTI.pe_tura);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-prima'));
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-postas'));

    // o meserie nouă, cu toate greșite: fără stele și fără bănuți
    t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'brutar' })).body;
    for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: (O.__corect(t.tura, i) + 1) % t.sarcini[i].choices.length })).body;
    assert.equal(r.rezultat.stele, 0);
    assert.equal(r.rezultat.bani, 0);
    st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.stele, 3);
    assert.equal(st.meserii.find((m) => m.id === 'brutar').ture, 1);

    // plafonul de bănuți pe zi
    for (let k = 1; k < O.BANUTI.ture_pe_zi + 1; k++) {
      t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'casier' })).body;
      for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: O.__corect(t.tura, i) })).body;
    }
    assert.equal(r.rezultat.bani, 0, 'după 5 ture bune pe zi, doar stele');
    st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.banuti.ramase_azi, 0);

    // semafoarele: cel mult 3 o dată; la 10, Permisul de conducere
    let s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 50 })).body;
    assert.equal(s.opriri, 3);
    for (let k = 0; k < 2; k++) s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 3 })).body;
    assert.equal(s.opriri, 9);
    s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 1 })).body;
    assert.equal(s.are_permis, true);
    assert.ok(s.abtibilduri_noi?.some((a) => a.cheie === 'oras-permis'));
  } finally {
    server.close();
  }
});

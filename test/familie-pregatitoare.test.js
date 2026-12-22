'use strict';
// Aplicația pentru familii la clasa pregătitoare: drumul e făcut din lecțiile animate, în ordinea programei;
// lecția reușită (8 din 10) o deschide pe următoarea, iar Premium deblochează în orice ordine.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const LA = require('../server/lectii-animate');

test('familie: drumul de la clasa pregătitoare', async () => {
  ensureSuperadmin();
  await LA.incarca();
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
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'cp@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await p('POST', '/copii', { first_name: 'Mara', grade: 5, gender: 'F' })).status, 400);
    const r = await p('POST', '/copii', { first_name: 'Mara', grade: 0, gender: 'F' });
    assert.equal(r.status, 201);
    const id = r.body.copil.id;
    assert.equal(r.body.copil.grade, 0);

    let d = (await p('GET', `/copii/${id}/drum`)).body;
    assert.equal(d.grade, 0);
    const cp = LA.toate().filter((l) => l.clasa === 0 && !l.id.startsWith('opt')); // opționalele nu sunt pe drum
    const toate = d.materii.filter((m) => m.subject !== 'stiai').flatMap((m) => m.unitati.flatMap((u) => u.lectii)); // 💡 „Știai că?” e din catalog, nu animată
    assert.equal(toate.length, cp.length, 'toate lecțiile animate de la pregătitoare sunt pe drum');
    assert.equal(new Set(toate.map((l) => l.id)).size, toate.length, 'fiecare lecție o singură dată');
    assert.deepEqual(d.materii.map((m) => m.subject).slice(0, 2), ['matematica', 'romana']);
    const rom = () => d.materii.find((m) => m.subject === 'romana').unitati[0].lectii;
    const [l1, l2, l3] = rom();
    assert.ok(l1.doarAnimata && l1.animata.id === l1.id);
    assert.equal(l1.blocata, false);
    assert.equal(l2.blocata, true);

    // sub 8 din 10: lecția rămâne de refăcut (a doua încercare: doar exercițiile); de la 8 din 10 se deschide următoarea
    let g = await p('POST', `/copii/${id}/lectie-animata/${l1.id}/gata`, { total: 10, corecte: 5 });
    assert.equal(g.body.trecuta, false);
    g = await p('POST', `/copii/${id}/lectie-animata/${l1.id}/gata`, { total: 10, corecte: 7 });
    assert.equal(g.body.trecuta, false);
    d = (await p('GET', `/copii/${id}/drum`)).body;
    assert.equal(rom()[0].parcursa, false);
    assert.equal(rom()[1].blocata, true);
    // a doua încercare (doar exercițiile): 3 din 5 nu ajung, 4 din 5 da
    assert.equal((await p('POST', `/copii/${id}/lectie-animata/${l1.id}/gata`, { total: 5, corecte: 3 })).body.trecuta, false);
    g = await p('POST', `/copii/${id}/lectie-animata/${l1.id}/gata`, { total: 10, corecte: 8 });
    assert.equal(g.body.trecuta, true);
    d = (await p('GET', `/copii/${id}/drum`)).body;
    assert.equal(rom()[0].parcursa, true);
    assert.equal(rom()[1].blocata, false);
    assert.equal(d.materii.find((m) => m.subject === 'romana').aici, l2.id);

    // fără Premium nu se deblochează în altă ordine
    assert.equal((await p('POST', `/copii/${id}/deblocheaza`, { lesson: l3.id, deblocata: true })).status, 402);
    // cu Premium (încercarea gratuită), părintele o deschide pe oricare
    assert.equal((await p('POST', '/plan/proba', {})).status, 200);
    const u = await p('POST', `/copii/${id}/deblocheaza`, { lesson: l3.id, deblocata: true });
    assert.equal(u.status, 200);
    d = u.body;
    assert.equal(rom()[2].blocata, false);
    assert.equal(rom()[2].deParinte, true);
  } finally {
    server.close();
  }
});

'use strict';
// Setările copilului din zona părintelui: valorile implicite după clasă, PIN-ul, limita pe zi (Premium).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');

test('setările copilului: implicite după clasă, doar cu PIN, limita pe zi', async () => {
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
    assert.equal((await p('POST', '/inscriere', { name: 'Dan', email: 'tata@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await p('POST', '/copii', { first_name: 'Ilie', grade: 0, gender: 'M' })).body.copil;
    const mare = (await p('POST', '/copii', { first_name: 'Ioana', grade: 3, gender: 'F' })).body.copil;

    // implicit: liga oprită; CP fără cronometru, clasa a III-a cu cronometru; fără coborâre în ligă până în clasa a II-a
    assert.equal(mic.setari.liga, false);
    assert.equal(mic.setari.fara_timp, true);
    assert.equal(mic.setari.liga_fara_coborare, true);
    assert.equal(mare.setari.fara_timp, false);
    assert.equal(mare.setari.liga_fara_coborare, false);

    // părintele alege
    let r = await p('PUT', `/copii/${mare.id}/setari`, { fara_timp: 1, liga: 1, dislexie: 1, limita_min: 10 });
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.fara_timp, true);
    assert.equal(r.body.setari.liga, true);
    assert.equal(r.body.setari.dislexie, true);
    assert.equal(r.body.setari.limita_min, 10);
    // înapoi la „după vârstă”
    r = await p('PUT', `/copii/${mare.id}/setari`, { fara_timp: null });
    assert.equal(r.body.setari.fara_timp, false);
    assert.equal(r.body.alese.fara_timp, null);
    // valori nepermise se ignoră
    r = await p('PUT', `/copii/${mare.id}/setari`, { limita_min: 7 });
    assert.equal(r.body.setari.limita_min, 10);

    // fără Premium: nu mai mult decât limita contului gratuit
    assert.equal((await p('PUT', `/copii/${mare.id}/setari`, { limita_min: 30 })).status, 402);
    assert.equal((await p('PUT', `/copii/${mare.id}/setari`, { limita_min: 0 })).status, 402);
    run("UPDATE parents SET premium_until = '2999-01-01' WHERE email = 'tata@ex.ro'");
    assert.equal((await p('PUT', `/copii/${mare.id}/setari`, { limita_min: 30 })).body.setari.limita_min, 30);

    // cu PIN, zona închisă nu lasă schimbarea setărilor
    assert.equal((await p('PUT', '/pin', { pin: '4321' })).status, 200);
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('PUT', `/copii/${mare.id}/setari`, { liga: 0 })).status, 403);
    assert.equal((await p('GET', `/copii/${mare.id}/setari`)).status, 403);
    // dar copilul își vede setările în /eu
    const eu = (await p('GET', '/eu')).body;
    assert.equal(eu.copii.find((c) => c.id === mare.id).setari.liga, true);
  } finally {
    server.close();
  }
});

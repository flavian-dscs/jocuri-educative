'use strict';
// Garderoba: obiecte pentru avatar cumpărate cu bănuți, nivel minim, Premium și ținuta aleasă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');

test('garderoba: cumpărare, îmbrăcare, restricții', async () => {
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
    await p('POST', '/inscriere', { email: 'g@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let g = (await p('GET', `/copii/${ana.id}/garderoba`)).body;
    assert.equal(g.bani, 0);
    assert.ok(g.obiecte.find((o) => o.id === 'par-blond').are, 'culorile de bază sunt gratuite');
    assert.equal(g.obiecte.find((o) => o.id === 'sapca').are, false);

    let r = await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'sapca' });
    assert.equal(r.status, 400, 'fără bănuți');
    assert.equal((await p('PUT', `/copii/${ana.id}/garderoba/tinuta`, { tinuta: { cap: 'sapca' } })).status, 403, 'nu poți purta ce nu ai');

    run('UPDATE students SET coins = 100 WHERE id = ?', ana.id);
    r = await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'sapca' });
    assert.equal(r.status, 200);
    assert.equal(r.body.bani, 85);
    r = await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'sapca' });
    assert.equal(r.body.deja, true);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, 85, 'a doua oară nu se mai plătește');

    assert.equal((await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'coroana' })).status, 403, 'nivel prea mic');
    assert.equal((await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'casca-cosmonaut' })).status, 403, 'doar Premium');
    assert.equal((await p('POST', `/copii/${ana.id}/garderoba/cumpara`, { obiect: 'nu-exista' })).status, 404);

    r = await p('PUT', `/copii/${ana.id}/garderoba/tinuta`, { tinuta: { cap: 'sapca', par: 'par-blond', fata: 'sapca' } });
    assert.equal(r.status, 400, 'obiectul trebuie pus în slotul lui');
    r = await p('PUT', `/copii/${ana.id}/garderoba/tinuta`, { tinuta: { cap: 'sapca', par: 'par-blond' } });
    assert.deepEqual(r.body.tinuta, { par: 'par-blond', cap: 'sapca' });
    const eu = (await p('GET', '/eu')).body;
    assert.deepEqual(eu.copii[0].tinuta, { par: 'par-blond', cap: 'sapca' }, 'ținuta se vede în profil');
    const drum = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(drum.elev.tinuta.cap, 'sapca');
    assert.equal(drum.elev.coins, 85);
  } finally {
    server.close();
  }
});

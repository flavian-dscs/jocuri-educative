'use strict';
// 🌙 Ora de culcare: părintele alege ora; de atunci până dimineața, timpul copilului e 0 și drumul arată „Noapte bună”.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const SC = require('../server/setari-copil');
const F = require('../server/familie');

test('ora de culcare: fereastra peste miezul nopții, timpul 0, drumul și setările', async () => {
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
    await p('POST', '/inscriere', { email: 'somn@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let d = await p('GET', `/copii/${c.id}/setari`);
    assert.equal(d.body.alese.culcare, null, 'implicit oprită');
    assert.ok(d.body.culcare_opt.includes('20:30') && d.body.trezire_opt.includes('07:00'));

    let r = await p('PUT', `/copii/${c.id}/setari`, { culcare: '20:30' });
    assert.equal(r.body.alese.culcare, '20:30');
    assert.equal(r.body.alese.trezire, '07:00');
    r = await p('PUT', `/copii/${c.id}/setari`, { culcare: '25:99' });
    assert.equal(r.body.alese.culcare, '20:30', 'ora greșită se ignoră');
    r = await p('PUT', `/copii/${c.id}/setari`, { culcare: '18:00', trezire: '05:00' });
    assert.equal(r.body.alese.culcare, '20:30', 'doar orele din listă');
    assert.equal(r.body.alese.trezire, '07:00');

    // fereastra 20:30 → 07:00
    for (const [ora, doarme] of [['20:29', false], ['20:30', true], ['23:59', true], ['00:10', true], ['06:59', true], ['07:00', false], ['12:00', false]])
      assert.equal(!!SC.noapte(c.id, ora), doarme, ora);

    process.env.ORA_ACUM = '21:15';
    process.env.ZI_AZI = '2026-12-20';
    assert.equal(F.ramas(c.id), 0, 'la culcare, timpul rămas e 0 (și fără limită pe zi)');
    d = await p('GET', `/copii/${c.id}/drum`);
    assert.deepEqual(d.body.noapte, { culcare: '20:30', trezire: '07:00', povesti: 0, max_povesti: 3 });
    assert.equal(d.body.ramas, 0);
    // până la 3 povești de noapte bună pe seară: se numără cele terminate după ora de culcare
    let pv = await p('POST', `/copii/${c.id}/povesti`, { poveste: 'norisor', fel: 'noapte' });
    assert.equal(pv.status, 200, JSON.stringify(pv.body));
    assert.equal(pv.body.noapte.povesti, 1);
    process.env.ORA_ACUM = '06:10'; // a doua zi, dimineața devreme: e tot aceeași noapte
    process.env.ZI_AZI = '2026-12-21';
    pv = await p('POST', `/copii/${c.id}/povesti`, { poveste: 'luna', fel: 'noapte' });
    assert.equal(pv.body.noapte.povesti, 2);
    // seara următoare: o noapte nouă, din nou 3 povești
    process.env.ORA_ACUM = '21:15';
    assert.equal((await p('GET', `/copii/${c.id}/noapte`)).body.noapte.povesti, 0);
    process.env.ZI_AZI = '2026-12-20';
    assert.equal((await p('GET', `/copii/${c.id}/noapte`)).body.noapte.povesti, 2);
    // o poveste citită ziua nu se numără
    process.env.ORA_ACUM = '12:00';
    assert.equal((await p('POST', `/copii/${c.id}/povesti`, { poveste: 'soare', fel: 'noapte' })).body.noapte, null);
    process.env.ORA_ACUM = '21:15';
    assert.equal((await p('GET', `/copii/${c.id}/timp-bonus`)).body.poate, false, 'fără timp câștigat noaptea');

    process.env.ORA_ACUM = '07:30';
    assert.equal((await p('GET', `/copii/${c.id}/drum`)).body.noapte, null, 'dimineața se redeschide');
    assert.notEqual(F.ramas(c.id), 0);

    // oprită de părinte
    process.env.ORA_ACUM = '21:15';
    r = await p('PUT', `/copii/${c.id}/setari`, { culcare: null });
    assert.equal(r.body.alese.culcare, null);
    assert.equal((await p('GET', `/copii/${c.id}/noapte`)).body.noapte, null);
  } finally {
    delete process.env.ORA_ACUM;
    delete process.env.ZI_AZI;
    server.close();
  }
});

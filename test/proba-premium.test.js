'use strict';
// 🎁 7 zile de Premium gratuit la crearea contului (doar după lansare), apoi planul gratuit (10 minute pe zi),
// și mesajul „mâine se termină” o singură dată.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const F = require('../server/familie');
const N = require('../server/notificari');

test('proba Premium la înscriere: oprită în teste, 7 zile după lansare, apoi 10 minute pe zi', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  try {
    // perioada de test (comutatorul nepus): contul nou rămâne pe planul gratuit, cu butonul de încercare
    delete process.env.PROBA_LA_INSCRIERE;
    const a = sesiune();
    assert.equal((await a('POST', '/inscriere', { email: 'test@ex.ro', password: 'parola123', acord: true })).status, 201);
    let eu = (await a('GET', '/eu')).body;
    assert.equal(eu.parinte.premium, false, 'în perioada de test nu se dă singur Premium');
    assert.equal(eu.parinte.plan.proba, true, 'butonul „Încearcă 7 zile” rămâne');
    assert.equal(eu.parinte.plan.bun_venit, null);

    // după lansare: 7 zile de Premium, fără buton și fără limită de timp
    process.env.PROBA_LA_INSCRIERE = 'da';
    const b = sesiune();
    assert.equal((await b('POST', '/inscriere', { email: 'nou@ex.ro', password: 'parola123', acord: true })).status, 201);
    eu = (await b('GET', '/eu')).body;
    assert.equal(eu.parinte.premium, true);
    const zile = (Date.parse(eu.parinte.premium_until) - Date.now()) / 864e5;
    assert.ok(zile > 6.99 && zile <= 7, `7 zile (${zile})`);
    assert.equal(eu.parinte.plan.proba, false, 'o singură dată: fără al doilea buton de încercare');
    assert.equal(eu.parinte.plan.bun_venit.zile, 7);
    assert.equal((await b('POST', '/plan/proba', {})).status, 409);
    assert.equal((await b('PUT', '/pin', { pin: '1234' })).status, 200);
    const copil = (await b('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    assert.equal(F.ramas(copil.id), null, 'Premium: fără limită de timp');

    // cu o zi înainte de final: un singur mesaj pentru părinte
    const p = one('SELECT * FROM parents WHERE email = ?', 'nou@ex.ro');
    assert.equal(N.finalProba(), 0, 'încă nu');
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() + 20 * 3600e3).toISOString(), p.id);
    assert.equal(N.finalProba(), 1);
    assert.equal(N.finalProba(), 0, 'o singură dată');
    const m = all("SELECT * FROM notificari WHERE parent_id = ? AND kind = 'premium'", p.id);
    assert.equal(m.length, 1);
    assert.match(m[0].title, /Mâine se termină/);
    assert.equal((await b('GET', '/notificari')).status, 200);

    // după cele 7 zile: planul gratuit, 10 minute pe zi
    run('UPDATE parents SET premium_until = ? WHERE id = ?', new Date(Date.now() - 1000).toISOString(), p.id);
    eu = (await b('GET', '/eu')).body;
    assert.equal(eu.parinte.premium, false);
    assert.equal(eu.parinte.plan.bun_venit, null);
    assert.equal(eu.parinte.plan.proba, false);
    assert.equal(F.ramas(copil.id), F.LIMITA_SEC);
    assert.equal(F.LIMITA_SEC, 600);

    // comutatorul oprit din Render: contul nou nu mai primește nimic
    process.env.PROBA_LA_INSCRIERE = 'nu';
    const c = sesiune();
    assert.equal((await c('POST', '/inscriere', { email: 'altul@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await c('GET', '/eu')).body.parinte.premium, false);
  } finally {
    delete process.env.PROBA_LA_INSCRIERE;
    server.close();
  }
});

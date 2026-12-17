'use strict';
// Jocul de acasă după lecție (singur / cu mama sau tata pe același telefon): întrebări de la clasa copilului, fără echipe.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');

test('joc acasă: întrebări pentru clasa copilului, domeniul ales sau „din toate”', async () => {
  ensureSuperadmin();
  await require('../server/cp-exercitii').incarca(); // la pornire, serverul le încarcă singur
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
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    for (const [grade, nume] of [[0, 'Ana'], [2, 'Dan']]) {
      const c = (await p('POST', '/copii', { first_name: nume, grade, gender: 'F' })).body.copil;
      const r = await p('GET', `/copii/${c.id}/joc-acasa?domeniu=matematica&n=10`);
      assert.equal(r.status, 200);
      assert.equal(r.body.clasa, grade);
      assert.equal(r.body.domeniu.id, 'matematica');
      assert.equal(r.body.intrebari.length, 10);
      for (const q of r.body.intrebari) {
        assert.ok(q.choices.length >= 2 && q.corect >= 0 && q.corect < q.choices.length, q.prompt);
      }
      assert.equal(new Set(r.body.intrebari.map((q) => `${q.visual}|${q.prompt}`)).size, 10, 'fără repetări');
      // o materie fără întrebări (ex. muzica) → din toate
      const m = await p('GET', `/copii/${c.id}/joc-acasa?domeniu=muzica&n=3`);
      assert.equal(m.body.domeniu.id, 'amestec');
      assert.equal(m.body.intrebari.length, 3);
      assert.ok(!JSON.stringify(m.body).includes('Echipa'));
    }
  } finally {
    server.close();
  }
});

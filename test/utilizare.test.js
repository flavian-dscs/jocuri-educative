'use strict';
// Timpul activ al profesorilor: se adună pe zile, nu poate depăși timpul real și se vede pe școli și pe utilizatori.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');
const U = require('../server/utilizare');

test('plafonul: din mai multe file deodată nu se adună mai mult decât timpul real', () => {
  createApp();
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  U._reset();
  const u = one("SELECT id FROM users WHERE email = 'profesor@scoala-demo.ro'").id;
  const t0 = Date.parse('2025-11-02T10:00:00Z');
  assert.equal(U.adauga(u, 1, 60, t0), 60);
  assert.equal(U.adauga(u, 1, 60, t0 + 30e3), 35, 'a doua filă, la 30 de secunde: doar 30 (+5)');
  assert.equal(U.adauga(u, 1, 5000, t0 + 3600e3), 900, 'după o pană de internet: cel mult 15 minute odată');
});

test('timpul activ în platformă', async () => {
  U._reset();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}/api`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  try {
    const prof = client();
    await prof('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    const admin = client();
    await admin('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    assert.equal((await client()('POST', '/activitate', { secunde: 60 })).status, 401, 'fără cont nu se numără');
    let r = await prof('POST', '/activitate', { secunde: 120, org_id: 1 });
    assert.equal(r.body.numarat, 120);
    r = await prof('POST', '/activitate', { secunde: 60, org_id: 999 }); // școală străină: trece la școala lui
    assert.ok(r.body.numarat <= 5, 'imediat după: aproape nimic (timpul real)');
    assert.equal((await admin('POST', '/activitate', { secunde: 60 })).body.numarat, 0, 'administratorul nu se numără');
    assert.equal((await prof('GET', '/platform/utilizare')).status, 403);

    r = await admin('GET', '/platform/utilizare?zile=7');
    const demo = r.body.scoli.find((o) => o.id === 1);
    assert.ok(demo.secunde >= 120);
    assert.equal(demo.utilizatori, 1);
    r = await admin('GET', '/platform/utilizare/1?zile=30');
    assert.equal(r.body.peZile.length, 30);
    const carmen = r.body.utilizatori.find((u) => u.email === 'invatatoare@scoala-demo.ro');
    assert.ok(carmen.secundeAzi >= 120);
    assert.equal(carmen.zile_active, 1);
    r = await admin('GET', `/platform/utilizare/1/utilizator/${carmen.id}`);
    assert.equal(r.body.zile.length, 1);
  } finally {
    server.close();
  }
});

'use strict';
// Temele de sezon: administratorul le pornește sau le oprește pentru toată platforma.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');

test('teme de sezon', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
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
    const oricine = client();
    assert.deepEqual((await oricine('GET', '/tema-sezon')).body, { mod: 'auto', oprite: [] });
    const prof = client();
    await prof('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    assert.equal((await prof('PUT', '/platform/tema-sezon', { mod: 'oprit' })).status, 403);
    const admin = client();
    await admin('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    assert.equal((await admin('PUT', '/platform/tema-sezon', { mod: 'necunoscut' })).status, 400);
    assert.equal((await admin('PUT', '/platform/tema-sezon', { mod: 'auto', oprite: ['toamna', 'toamna', 'xyz'] })).status, 200);
    assert.deepEqual((await oricine('GET', '/tema-sezon')).body, { mod: 'auto', oprite: ['toamna'] });
    await admin('PUT', '/platform/tema-sezon', { mod: 'oprit' });
    assert.equal((await oricine('GET', '/tema-sezon')).body.mod, 'oprit');
    await admin('PUT', '/platform/tema-sezon', { mod: 'vara', oprite: [] });
    assert.equal((await oricine('GET', '/tema-sezon')).body.mod, 'vara');
  } finally {
    server.close();
  }
});

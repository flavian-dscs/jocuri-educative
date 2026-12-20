'use strict';
// 🧪 Pe perioada testării, cufărul are toate jocurile deschise din prima, pentru orice copil nou.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.CUFAR_TREPTAT;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const C = require('../server/cufar');

test('testare: un copil nou are toate jocurile deschise, fără descoperiri de arătat', async () => {
  assert.equal(C.PENTRU_TESTARE, true);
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
    await p('POST', '/inscriere', { email: 'testare@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ioana', grade: 0, gender: 'F' })).body.copil;
    const st = C.stare({ id: c.id });
    assert.equal(st.lectii, 0);
    assert.ok(st.jocuri.every((j) => j.deschis), st.jocuri.filter((j) => !j.deschis).map((j) => j.id).join(','));
    assert.deepEqual(st.nou, []);
    for (const id of ['oras', 'meserii', 'lume', 'traseu-meu', 'magazin']) assert.ok(C.eDeschis(c.id, id), id);
    assert.equal((await p('GET', `/copii/${c.id}/oras`)).status, 200);
  } finally {
    server.close();
  }
});

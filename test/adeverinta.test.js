'use strict';
// Adeverința de activitate pentru portofoliu: cifrele anului, emiterea cu cod și verificarea publică.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('adeverința: cifre, cod, verificare', async () => {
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
    const api = client();
    assert.equal((await api('GET', '/adeverinta')).status, 401, 'doar cu cont');
    await api('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    const cls = one("SELECT c.id FROM classes c JOIN organizations o ON o.id = c.org_id WHERE o.email = 'secretariat@scoala-demo.ro' AND c.grade = 2").id;
    const an = require('../server/adeverinta').anCurent();
    const inainte = (await api('GET', `/adeverinta?an=${an}`)).body.date;
    assert.ok(inainte.clase.some((c) => c.nume.includes('a II-a')));
    assert.equal((await api('POST', `/classes/${cls}/sessions`, { game_id: 'x-si-0' })).status, 201);
    let r = await api('GET', `/adeverinta?an=${an}`);
    assert.equal(r.body.date.jocuri.sesiuni, inainte.jocuri.sesiuni + 1);
    assert.ok(r.body.ani.includes(an));
    assert.equal((await api('GET', '/adeverinta?an=2026-2030')).status, 400);
    r = await api('POST', '/adeverinta', { an });
    assert.equal(r.status, 201);
    assert.match(r.body.cod, /^JE-[0-9A-F]{8}$/);
    // verificarea: fără cont, după cod (și cu litere mici)
    const anonim = client();
    const v = await anonim('GET', `/adeverinte/${r.body.cod.toLowerCase()}`);
    assert.equal(v.status, 200);
    assert.equal(v.body.nume, r.body.date.nume);
    assert.equal(v.body.jocuri.sesiuni, r.body.date.jocuri.sesiuni);
    assert.equal(JSON.stringify(v.body).includes('first_name'), false, 'fără date despre elevi');
    assert.equal((await anonim('GET', '/adeverinte/JE-00000000')).status, 404);
    // pagina de verificare
    const pag = await fetch(base.replace('/api', '') + `/verifica/${r.body.cod}`);
    assert.match(await pag.text(), /Verificarea unei adeverințe/);
  } finally {
    server.close();
  }
});

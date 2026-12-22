'use strict';
// Literație: proba de citire fluentă (cuvinte corecte pe minut, acuratețe) și fișa de progres. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');

test('citire fluentă: calcul, validare, acces și fișa ÎR', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const inv = sesiune();
  const anonim = sesiune();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const elev = all('SELECT id FROM students WHERE class_id = ? AND active = 1', cls)[0].id;
    assert.equal((await anonim('GET', `/classes/${cls}/fluenta`)).status, 401);

    // 48 de cuvinte citite în 60 s, 3 greșeli → 45 cuvinte corecte pe minut, 94%
    let r = await inv('POST', `/classes/${cls}/fluenta`, { student_id: elev, text_id: 'c2n01', titlu: 'Test', nivel: 2, cuvinte: 80, citite: 48, gresite: 3, secunde: 60, greseli: [2, 10, 40, 999] });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.masuratoare.cpm, 45);
    assert.equal(r.body.masuratoare.acuratete, 94);
    // a terminat textul în 40 s: 80 de cuvinte, 0 greșeli → 120 pe minut
    r = await inv('POST', `/classes/${cls}/fluenta`, { student_id: elev, titlu: 'Scurt', cuvinte: 80, citite: 80, gresite: 0, secunde: 40 });
    assert.equal(r.body.masuratoare.cpm, 120);
    assert.equal(r.body.masuratoare.acuratete, 100);
    // validări
    assert.equal((await inv('POST', `/classes/${cls}/fluenta`, { student_id: elev, cuvinte: 10, citite: 20, gresite: 0, secunde: 60 })).status, 400, 'citite > cuvinte');
    assert.equal((await inv('POST', `/classes/${cls}/fluenta`, { student_id: elev, cuvinte: 10, citite: 5, gresite: 6, secunde: 60 })).status, 400, 'greșeli > citite');
    assert.equal((await inv('POST', `/classes/${cls}/fluenta`, { student_id: 999999, cuvinte: 10, citite: 5, gresite: 0, secunde: 60 })).status, 400, 'copil din altă clasă');

    r = await inv('GET', `/classes/${cls}/fluenta`);
    assert.equal(r.status, 200);
    const e = r.body.elevi.find((x) => x.id === elev);
    assert.deepEqual(e.masuratori.map((m) => m.cpm), [45, 120]);
    assert.ok(r.body.repere[2]);
    assert.deepEqual(JSON.parse(one('SELECT greseli FROM lectura_fluenta WHERE cpm = 45').greseli), [2, 10, 40], 'indicii în afara textului sunt ignorați');

    // fișa de progres ÎR arată și citirea
    r = await inv('GET', `/ir/elevi/${elev}/fisa`);
    assert.equal(r.status, 200);
    assert.equal(r.body.fluenta.length, 2);

    // ștergere
    const id = e.masuratori[1].id;
    assert.equal((await anonim('DELETE', `/fluenta/${id}`)).status, 401);
    assert.equal((await inv('DELETE', `/fluenta/${id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) n FROM lectura_fluenta').n, 1);
  } finally {
    server.close();
  }
});

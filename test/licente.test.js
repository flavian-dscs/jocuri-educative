'use strict';
// Licențele: pachete, acordare din pachet, coduri de activare (directorul), prelungire, export și mementouri.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const { licenseState, today } = require('../server/domain');
const L = require('../server/licente');
const E = require('../server/email');

test('perioada licențelor', () => {
  assert.equal(L.sfarsitAnScolar('2026-12-15'), '2027-08-31');
  assert.equal(L.sfarsitAnScolar('2027-03-01'), '2027-08-31');
  assert.equal(L.sfarsitAnScolar('2027-07-20'), '2028-08-31', 'vara se vinde anul următor');
  assert.deepEqual(L.perioada(30, '2026-12-15'), { starts_on: '2026-12-15', ends_on: '2027-01-13' });
  assert.equal(L.normCod(' je-abcd efgh '), 'JE-ABCD-EFGH');
});

test('licențe: pachete, coduri, prelungire', async () => {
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
      const text = await res.text();
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? JSON.parse(text) : text };
    };
  };
  try {
    const admin = client();
    await admin('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    const dir = client();
    await dir('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' });
    const prof = client();
    await prof('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });

    // pachetele de pornire
    let r = await admin('GET', '/platform/pachete');
    assert.equal(r.body.pachete.length, 5);
    assert.equal((await dir('GET', '/platform/pachete')).status, 403, 'doar administratorul');
    r = await admin('POST', '/platform/pachete', { nume: 'Test anual', plan: 'standard', max_students: 200, max_teachers: 20, zile: 'an', pret: 1500 });
    assert.equal(r.status, 201);
    const pachet = r.body.pachet;
    assert.equal(pachet.zile, null);
    r = await admin('PUT', `/platform/pachete/${pachet.id}`, { pret: 1800 });
    assert.equal(r.body.pachet.pret, 1800);

    // o școală nouă, fără licență: acordăm din pachet
    const org = Number(run("INSERT INTO organizations (name, type, city) VALUES ('Școala Nouă', 'scoala', 'Cluj')").lastInsertRowid);
    r = await admin('GET', `/platform/licente/propunere?pachet=${pachet.id}&org=${org}`);
    assert.equal(r.body.starts_on, today());
    r = await admin('POST', '/platform/licente/acorda', { org_id: org, plan: 'standard', max_students: 200, max_teachers: 20, starts_on: r.body.starts_on, ends_on: r.body.ends_on, price: 1800, notes: 'factura 1' });
    assert.equal(r.status, 201);
    assert.equal(licenseState(org).status, 'activa');
    const prima = r.body.license;

    // școala demo are licență până la 31 august: propunerea începe a doua zi după ea
    const demo = one("SELECT id FROM organizations WHERE name = 'Școala Gimnazială Demo'").id;
    const ends = licenseState(demo).license.ends_on;
    r = await admin('GET', `/platform/licente/propunere?pachet=${pachet.id}&org=${demo}`);
    assert.ok(r.body.starts_on > ends);

    // coduri de activare
    r = await admin('POST', '/platform/coduri', { pachet_id: pachet.id, numar: 3, nota: 'Partener test' });
    assert.equal(r.status, 201);
    const [c1, c2, c3] = r.body.coduri;
    assert.match(c1, /^JE-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    assert.equal((await prof('POST', `/orgs/${demo}/activeaza-cod`, { cod: c1 })).status, 403, 'doar directorul');
    assert.equal((await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: 'JE-AAAA-BBBB' })).status, 404);
    r = await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: c1.toLowerCase().replace(/-/g, ' ') });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.ok(r.body.license.starts_on > ends, 'continuă după licența de acum');
    assert.equal(r.body.license.cod, c1);
    assert.equal((await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: c1 })).status, 409, 'o singură dată');
    r = await dir('GET', `/orgs/${demo}/licenta`);
    assert.equal(r.body.licente.length, 2);
    assert.equal(r.body.licente[0].state, 'viitoare');

    // anulare și alocare de către administrator
    assert.equal((await admin('POST', `/platform/coduri/${c2}/anuleaza`, {})).status, 200);
    assert.equal((await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: c2 })).status, 410);
    assert.equal((await admin('POST', `/platform/coduri/${c1}/anuleaza`, {})).status, 409, 'cod folosit');
    r = await admin('POST', `/platform/coduri/${c3}/aloca`, { org_id: org });
    assert.equal(r.status, 201);
    assert.equal(r.body.license.starts_on > prima.ends_on, true);
    r = await admin('GET', '/platform/coduri?stare=folosit');
    assert.equal(r.body.coduri.length, 2);

    // prelungire: an școlar următor, aceleași limite
    const lDemo = licenseState(org).license;
    r = await admin('POST', `/platform/licente/${prima.id}/prelungeste`, { price: 2000 });
    assert.equal(r.status, 201);
    assert.equal(r.body.license.max_students, 200);
    assert.equal(r.body.license.price, 2000);
    assert.ok(r.body.license.ends_on.endsWith('-08-31'));
    assert.ok(lDemo);

    // lista, căutarea și exportul
    r = await admin('GET', '/platform/licente?q=cluj');
    assert.ok(r.body.licenses.every((l) => l.org_name === 'Școala Nouă'));
    assert.ok(r.body.licenses[0].teachers_used >= 0);
    r = await admin('GET', '/platform/licente.csv');
    assert.match(r.body, /Școala Nouă/);
    r = await admin('GET', '/platform/licente/rezumat');
    assert.ok(r.body.active >= 2);
    assert.equal(r.body.coduriLibere, 0);

    // prea multe coduri greșite
    for (let i = 0; i < 9; i++) await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: 'JE-ZZZZ-ZZZZ' });
    assert.equal((await dir('POST', `/orgs/${demo}/activeaza-cod`, { cod: 'JE-ZZZZ-ZZZZ' })).status, 429);
  } finally {
    server.close();
  }
});

test('mementouri de expirare', async () => {
  const trimise = [];
  E.setTransport(async (m) => (trimise.push(m), true));
  const prev = process.env.BREVO_API_KEY;
  process.env.BREVO_API_KEY = 'test';
  try {
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala Expiră', 'scoala')").lastInsertRowid);
    const u = Number(run("INSERT INTO users (email, name, password_hash) VALUES ('dir@expira.ro', 'Dir Expiră', 'x')").lastInsertRowid);
    run("INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, 'director')", org, u);
    const d = today();
    const in5 = new Date(Date.parse(d) + 5 * 864e5).toISOString().slice(0, 10);
    run("INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on) VALUES (?, 'standard', 10, 2, '2026-09-01', ?)", org, in5);
    await L.mementouri();
    const aici = trimise.filter((m) => m.to === 'dir@expira.ro');
    assert.equal(aici.length, 2, 'memento de 30 și de 7 zile (ambele praguri atinse)');
    assert.match(aici[0].subject, /expiră în 5 zile/);
    await L.mementouri();
    assert.equal(trimise.filter((m) => m.to === 'dir@expira.ro').length, 2, 'nu se repetă');
  } finally {
    E.setTransport(null);
    if (prev === undefined) delete process.env.BREVO_API_KEY;
    else process.env.BREVO_API_KEY = prev;
  }
});

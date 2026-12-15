'use strict';
// Poveștile citite cu clasa: răspunsurile se salvează o dată pe zi și hrănesc mascota.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');

test('poveștile salvează răspunsurile la română și hrănesc mascota', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://localhost:${server.address().port}/api`;
  let cookie = '';
  const api = async (method, url, body) => {
    const res = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    assert.equal((await api('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    await api('PUT', `/classes/${cls}/mascota`, { specie: 'puisor' });
    run("UPDATE class_mascota SET created_at = datetime('now', '-1 minute') WHERE class_id = ?", cls);

    const raspunsuri = [
      { prompt: 'Ce culoare avea ghemul?', answer: 'roșu', correct: true },
      { prompt: 'Cine a găsit ghemul?', answer: 'pisica', correct: true },
      { prompt: 'Unde era ghemul?', answer: 'sub pat', correct: false },
    ];
    assert.equal((await api('POST', `/classes/${cls}/poveste`, { raspunsuri })).status, 400, 'fără titlu');
    let r = await api('POST', `/classes/${cls}/poveste`, { titlu: 'Ghemul roșu', raspunsuri });
    assert.equal(r.status, 200);
    assert.equal(r.body.salvat, true);
    assert.equal(r.body.mascota.total, 2);
    const rand = one("SELECT subject, COUNT(*) AS n FROM answers WHERE class_id = ? AND topic = 'Lectură: Ghemul roșu'", cls);
    assert.equal(rand.subject, 'romana');
    assert.equal(rand.n, 3);

    // a doua citire în aceeași zi nu mai adaugă
    r = await api('POST', `/classes/${cls}/poveste`, { titlu: 'Ghemul roșu', raspunsuri });
    assert.equal(r.body.salvat, false);
    assert.equal(r.body.mascota.total, 2);
  } finally {
    server.close();
  }
});

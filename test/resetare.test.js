'use strict';
// „Am uitat parola” (profesor și părinte), invitația pe email a unui profesor nou și acordul cu termenii.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');
const E = require('../server/email');

const linkDin = (m) => decodeURIComponent(/resetare=([A-Za-z0-9_-]+)/.exec(m.text)[1]);

test('resetare: link pe email, o singură folosire, invitații', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (baza) => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + baza + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  try {
    // fără emailuri configurate: mesaj clar
    const prof = sesiune('/api/auth');
    assert.equal((await prof('POST', '/am-uitat', { email: 'invatatoare@scoala-demo.ro' })).status, 503);

    const trimise = [];
    E.setTransport(async (m) => (trimise.push(m), true));

    // un email necunoscut primește același răspuns, dar nu pleacă nimic
    assert.equal((await prof('POST', '/am-uitat', { email: 'nimeni@ex.ro' })).status, 200);
    assert.equal(trimise.length, 0);

    // profesorul cere link, îl deschide și alege parola nouă
    assert.equal((await prof('POST', '/am-uitat', { email: 'Invatatoare@scoala-demo.ro ' })).status, 200);
    assert.equal(trimise.length, 1);
    assert.equal(trimise[0].to, 'invatatoare@scoala-demo.ro');
    const t = linkDin(trimise[0]);
    assert.ok(!one('SELECT 1 AS x FROM reset_tokens WHERE token_hash = ?', t), 'codul nu se păstrează în clar');
    assert.equal((await prof('GET', `/resetare/${t}`)).body.email, 'invatatoare@scoala-demo.ro');
    assert.equal((await prof('POST', '/resetare', { token: t, password: 'scurt' })).status, 400);
    const r = await prof('POST', '/resetare', { token: t, password: 'parola-noua-1', acord: true });
    assert.equal(r.status, 200);
    assert.equal(r.body.user.email, 'invatatoare@scoala-demo.ro');
    assert.equal(r.body.user.acord, true);
    assert.equal((await prof('GET', '/me')).body.user.email, 'invatatoare@scoala-demo.ro', 'intră direct în cont');
    assert.equal((await prof('POST', '/resetare', { token: t, password: 'alta-parola-2' })).status, 400, 'linkul merge o singură dată');
    const nou = sesiune('/api/auth');
    assert.equal((await nou('POST', '/login', { email: 'invatatoare@scoala-demo.ro', password: 'parola-noua-1' })).status, 200);

    // părintele
    const p = sesiune('/api/familie');
    assert.equal((await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.ok(one("SELECT acord_la FROM parents WHERE email = 'mama@ex.ro'").acord_la);
    await p('POST', '/logout');
    assert.equal((await p('POST', '/am-uitat', { email: 'mama@ex.ro' })).status, 200);
    const tp = linkDin(trimise.at(-1));
    assert.match(trimise.at(-1).text, /\/familie\?resetare=/);
    assert.equal((await sesiune('/api/auth')('GET', `/resetare/${tp}`)).status, 400, 'linkul părintelui nu merge la profesori');
    assert.equal((await p('POST', '/resetare', { token: tp, password: 'parola-mama-2' })).status, 200);
    assert.equal((await p('GET', '/eu')).body.parinte.email, 'mama@ex.ro');
    assert.equal((await sesiune('/api/familie')('POST', '/login', { email: 'mama@ex.ro', password: 'parola-mama-2' })).status, 200);

    // invitația: directorul adaugă un profesor nou și acesta primește linkul
    const org = one('SELECT id, name FROM organizations ORDER BY id LIMIT 1');
    const membru = await (async () => {
      const raspuns = await fetch(`${root}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'director@scoala-demo.ro', password: 'demo1234' }) });
      const cookie = raspuns.headers.get('set-cookie').split(';')[0];
      const res = await fetch(`${root}/api/orgs/${org.id}/members`, { method: 'POST', headers: { 'Content-Type': 'application/json', cookie }, body: JSON.stringify({ name: 'Ion Nou', email: 'ion.nou@ex.ro', role: 'profesor' }) });
      return { status: res.status, body: await res.json() };
    })();
    assert.equal(membru.status, 201);
    assert.equal(membru.body.invitatie, true);
    assert.ok(membru.body.tempPassword, 'parola temporară rămâne ca rezervă');
    const inv = trimise.at(-1);
    assert.equal(inv.to, 'ion.nou@ex.ro');
    assert.match(inv.subject, new RegExp(org.name));
    const ion = sesiune('/api/auth');
    assert.equal((await ion('GET', `/resetare/${linkDin(inv)}`)).body.motiv, 'invitatie');
    const ri = await ion('POST', '/resetare', { token: linkDin(inv), password: 'parola-ion-1', acord: true });
    assert.equal(ri.status, 200);
    assert.equal(ri.body.user.must_change_password, false, 'și-a ales deja parola');
  } finally {
    E.setTransport(null);
    server.close();
  }
});

test('familie: ștergerea contului șterge și copiii creați acasă', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}/api/familie`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  try {
    assert.equal((await p('POST', '/inscriere', { email: 'sterg@ex.ro', password: 'parola123', acord: true })).status, 201);
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    assert.equal((await p('POST', '/cont/sterge', { confirmare: 'nu', password: 'parola123' })).status, 400);
    assert.equal((await p('POST', '/cont/sterge', { confirmare: 'ȘTERGE', password: 'gresita1' })).status, 400);
    assert.equal((await p('POST', '/cont/sterge', { confirmare: 'ștergE', password: 'parola123' })).status, 200);
    assert.equal(one("SELECT COUNT(*) AS n FROM parents WHERE email = 'sterg@ex.ro'").n, 0);
    assert.equal(one('SELECT COUNT(*) AS n FROM students WHERE id = ?', c.id).n, 0);
    assert.equal((await p('GET', '/eu')).body.parinte, null);
  } finally {
    server.close();
  }
});

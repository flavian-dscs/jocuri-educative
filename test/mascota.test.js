'use strict';
// Mascota clasei: alegerea, creșterea din răspunsurile corecte, ținta săptămânii, mesajul de după joc.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const M = require('../server/mascota');

const raspuns = (i, ok) => ({ subject: 'matematica', topic: 'Adunare', lesson: '2-matematica-adunare-0-100-cu', prompt: `Cât face ${i} + 1?`, answer: String(i + 1), correct: ok });

test('mascota clasei crește din răspunsurile corecte ale clasei', async () => {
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

    let r = await api('GET', `/classes/${cls}/mascota`);
    assert.equal(r.body.aleasa, false);
    assert.ok(r.body.specii.length >= 6);
    assert.equal((await api('PUT', `/classes/${cls}/mascota`, { specie: 'nu-exista' })).status, 400);
    r = await api('PUT', `/classes/${cls}/mascota`, { specie: 'bufnita', nume: '  Bufi cea Isteață ' });
    assert.equal(r.status, 200);
    assert.equal(r.body.nume, 'Bufi cea Isteață');
    assert.equal(r.body.etapa, 0, 'începe ca ou');
    assert.equal(r.body.dispozitie, 'nou');
    // răspunsurile vechi (de dinainte de adopție) nu se numără
    run("UPDATE class_mascota SET created_at = datetime('now', '-1 minute') WHERE class_id = ?", cls);

    // un joc pe tablă cu 24 de răspunsuri corecte: oul se deschide
    r = await api('POST', `/classes/${cls}/sessions`, { game_id: 'sotron' });
    const sid = r.body.session.id;
    const [a, b] = r.body.players;
    const multe = (ok) => Array.from({ length: 12 }, (_, i) => raspuns(i, ok));
    r = await api('POST', `/sessions/${sid}/results`, { winner: 'left', left: { student_id: a.id, correct: 12, answers: multe(true) }, right: { student_id: b.id, correct: 12, answers: [...multe(true), raspuns(99, false)] } });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    r = await api('POST', `/sessions/${sid}/end`);
    assert.equal(r.body.mascota.hrana, 24);
    assert.equal(r.body.mascota.etapa, 1);
    assert.equal(r.body.mascota.a_crescut, true);
    assert.equal(r.body.mascota.dispozitie, 'vesel');
    assert.equal(r.body.mascota.icon, '🐦');
    assert.equal(r.body.mascota.urmatoarea.lipsa, 150 - 24);

    // ținta săptămânii atinsă: primul accesoriu
    const t = M.tinta(cls);
    assert.ok(r.body.mascota.saptamana.tinta === t && t >= 30);
    const stud = one('SELECT id FROM students WHERE class_id = ? LIMIT 1', cls).id;
    for (let i = 0; i < t; i++) run("INSERT INTO answers (org_id, class_id, student_id, subject, cheie, prompt, correct) VALUES (?, ?, ?, 'matematica', 'k', 'p', 1)", org, cls, stud);
    r = await api('GET', `/classes/${cls}/mascota`);
    assert.equal(r.body.saptamana.atinsa, true);
    assert.deepEqual(r.body.accesorii, ['🎀']);
    assert.equal(r.body.etapa, 2, `${r.body.total} răspunsuri`);

    // schimbarea animalului păstrează progresul
    r = await api('PUT', `/classes/${cls}/mascota`, { specie: 'delfin', nume: '' });
    assert.equal(r.body.nume, 'Stropi');
    assert.equal(r.body.etapa, 2);
    assert.equal(r.body.icon, '🐬');

    // alt profesor, fără acces la clasă
    cookie = '';
    await api('POST', '/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' });
    assert.equal((await api('GET', `/classes/${cls}/mascota`)).status, 200, 'administratorul platformei vede');
  } finally {
    server.close();
  }
});

test('zilele de școală nu numără weekendul', () => {
  // vineri → luni: o singură zi de școală
  assert.equal(M.zileDeScoala('2026-12-11T10:00:00Z', new Date('2026-12-14T10:00:00Z')), 1);
  assert.equal(M.zileDeScoala('2026-12-14T10:00:00Z', new Date('2026-12-14T18:00:00Z')), 0);
});

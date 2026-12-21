'use strict';
// 📤 Exportul pe elev (raportări de proiect): un rând pe elev, cu activitatea și rezultatele pe perioadă.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all, run } = require('../server/db');

test('exportul pe elev: JSON pentru previzualizare și CSV pentru Excel, doar pentru cine are acces la clasă', async () => {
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
      return { status: res.status, headers: res.headers, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const inv = sesiune();
  const anonim = sesiune();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const elevi = all('SELECT id FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls);
    const a = elevi[0].id;
    run('DELETE FROM answers WHERE class_id = ?', cls);
    for (const t of ['game_results', 'drum', 'timp_zi', 'homework_results']) run(`DELETE FROM ${t} WHERE student_id = ?`, elevi[0].id);
    // elevul a: 4 exerciții la matematică (3 bune), 2 la română (1 bun), în două zile; un joc la clasă; o lecție terminată
    const ins = (subject, correct, zi) => run(`INSERT INTO answers (org_id, class_id, student_id, subject, cheie, prompt, correct, created_at) VALUES (?, ?, ?, ?, 'k', 'p', ?, ?)`, org, cls, a, subject, correct, `${zi} 10:00:00`);
    ins('matematica', 1, '2026-11-03');
    ins('matematica', 1, '2026-11-03');
    ins('matematica', 0, '2026-11-04');
    ins('matematica', 1, '2026-11-04');
    ins('romana', 1, '2026-11-04');
    ins('romana', 0, '2026-11-04');
    ins('romana', 1, '2025-11-04'); // alt an școlar: nu intră
    const s = run('INSERT INTO game_sessions (org_id, class_id, game_id) VALUES (?, ?, ?)', org, cls, 'quiz-arena');
    run("INSERT INTO game_results (session_id, student_id, correct, created_at) VALUES (?, ?, 3, '2026-11-05 09:00:00')", s.lastInsertRowid, a);
    run("INSERT OR REPLACE INTO drum (student_id, lesson, facuta, at) VALUES (?, '2-matematica-x', 1, '2026-11-06 18:00:00')", a);

    assert.equal((await anonim('GET', `/classes/${cls}/export-elevi`)).status, 401);
    let r = await inv('GET', `/classes/${cls}/export-elevi`);
    assert.equal(r.status, 200);
    assert.equal(r.body.perioada.nume, 'Anul școlar 2026–2027');
    assert.equal(r.body.randuri.length, elevi.length);
    const C = (n) => r.body.coloane.indexOf(n);
    const x = r.body.randuri.find((y) => y[C('Cod elev')] === a);
    assert.equal(x[C('Exerciții rezolvate')], 6);
    assert.equal(x[C('Răspunsuri corecte')], 4);
    assert.equal(x[C('% corecte')], 67);
    assert.equal(x[C('Matematică: exerciții')], 4);
    assert.equal(x[C('Matematică: % corecte')], 75);
    assert.equal(x[C('Limba română: % corecte')], 50);
    assert.equal(x[C('Jocuri la clasă')], 1);
    assert.equal(x[C('Lecții animate terminate')], 1);
    assert.equal(x[C('Zile cu activitate')], 4, '3, 4, 5 și 6 noiembrie');
    assert.deepEqual([x[C('Prima zi activă')], x[C('Ultima zi activă')]], ['2026-11-03', '2026-11-06']);
    const altul = r.body.randuri.find((y) => y[C('Cod elev')] !== a);
    assert.equal(altul[C('% corecte')], '', 'fără exerciții: celula rămâne goală');

    // un modul anume
    r = await inv('GET', `/classes/${cls}/export-elevi?perioada=2026-2027-m1`);
    assert.equal(r.body.perioada.id, '2026-2027-m1');
    assert.equal(r.body.randuri.find((y) => y[1] === a)[r.body.coloane.indexOf('Exerciții rezolvate')], 0, 'noiembrie e în modulul 2');

    // CSV-ul
    r = await inv('GET', `/classes/${cls}/export-elevi.csv`);
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-type'), /text\/csv/);
    assert.match(r.headers.get('content-disposition'), /attachment; filename="elevi-[A-Za-z0-9-]+\.csv"/);
    const linii = r.body.replace(/^\ufeff/, '').split('\r\n');
    assert.equal(linii.length, elevi.length + 1);
    assert.ok(linii[0].startsWith('"Nr.";"Cod elev";"Nume";"Prenume"'));
    assert.equal((await anonim('GET', `/classes/${cls}/export-elevi.csv`)).status, 401);
  } finally {
    server.close();
  }
});

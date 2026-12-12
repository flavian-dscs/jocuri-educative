'use strict';
// Recapitularea lecțiilor: calendar automat / manual, încălzirea de 5 minute și pașii 1 zi → 1 săptămână → 1 lună.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const recap = require('../server/recap');

const L1 = '2-matematica-adunare-0-100-cu';
const L2 = '2-matematica-scaderea-0-100-cu';
const intrebare = (k, lectie = L1) => ({ subject: 'matematica', topic: 'Adunare', prompt: `${k} + 1 = ?`, choices: [String(k + 1), String(k + 2), String(k), String(k + 3)], correctIndex: 0, lectie });

test('pașii recapitulării', () => {
  assert.deepEqual(recap.urmator(0, 'bine'), { step: 1, zile: 7 });
  assert.deepEqual(recap.urmator(1, 'bine'), { step: 2, zile: 30 });
  assert.deepEqual(recap.urmator(2, 'bine'), { step: 3, zile: null }, 'după o lună: învățată');
  assert.deepEqual(recap.urmator(1, 'aproape'), { step: 1, zile: 7 }, 'aproape: același pas');
  assert.deepEqual(recap.urmator(2, 'greu'), { step: 0, zile: 1 }, 'greu: de la capăt');
  assert.deepEqual(recap.urmator(0, 'sari'), { step: 1, zile: 7 });
  assert.equal(recap.rezultatDin(0.8), 'bine');
  assert.equal(recap.rezultatDin(0.6), 'aproape');
  assert.equal(recap.rezultatDin(0.59), 'greu');
  assert.equal(recap.plus('2026-12-31', 1), '2027-01-01');
});

test('recapitulare: pornește singură, încălzire pe tablete și pe tablă, amânare', async () => {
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
  const azi = recap.azi();
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const rand = (l) => one('SELECT * FROM recaps WHERE class_id = ? AND lesson = ?', cls, l);
    run('DELETE FROM recaps WHERE class_id = ?', cls);

    // automat: o temă cu lecția o pune în calendar, pentru mâine
    let r = await inv('POST', `/classes/${cls}/homework`, { title: 'Tema', lessons: [L1], count: 5 });
    assert.equal(r.status, 201);
    assert.deepEqual([rand(L1).step, rand(L1).due_on, rand(L1).source], [0, recap.plus(azi, 1), 'auto']);
    r = await inv('GET', `/classes/${cls}/recapitulare`);
    assert.equal(r.body.deReluat.length, 0);
    assert.equal(r.body.urmeaza[0].lesson, L1);

    // a doua folosire nu mută calendarul
    run('UPDATE recaps SET due_on = ?, taught_on = ? WHERE class_id = ? AND lesson = ?', azi, recap.plus(azi, -1), cls, L1);
    await inv('POST', `/classes/${cls}/homework`, { kind: 'fisa', title: 'Fișa', lessons: [L1], count: 6 });
    assert.equal(rand(L1).due_on, azi);

    // manual: „Am predat azi”
    assert.equal((await inv('POST', `/classes/${cls}/recapitulare/predat`, { lessons: ['nu-e-lectie'] })).status, 400);
    r = await inv('POST', `/classes/${cls}/recapitulare/predat`, { lessons: [L2] });
    assert.equal(r.body.puse, 1);
    assert.equal(rand(L2).source, 'manual');
    run('UPDATE recaps SET due_on = ? WHERE class_id = ? AND lesson = ?', azi, cls, L2);

    r = await inv('GET', `/classes/${cls}/recapitulare`);
    assert.deepEqual(r.body.deReluat.map((x) => x.lesson).sort(), [L1, L2].sort());

    // o greșeală veche a clasei la L1 revine în încălzire
    run(
      "INSERT INTO answers (org_id, class_id, subject, lesson, cheie, prompt, answer, correct, exercise) VALUES (?, ?, 'matematica', ?, 'k', '40 + 2 = ?', '41', 0, ?)",
      org, cls, L1, JSON.stringify({ subject: 'matematica', topic: 'Adunare', prompt: '40 + 2 = ?', choices: ['42', '41', '43'], correctIndex: 0, lectie: L1 }),
    );

    // încălzirea pe tablete
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', recap: true, title: 'Recapitulare', subjects: ['matematica'] })).status, 400);
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', recap: true, title: 'Recapitulare', lessons: [L1, L2] });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const h = r.body.homework;
    assert.deepEqual([h.count, h.feedback, h.options.recap], [5, false, true]);
    assert.equal((await inv('GET', `/classes/${cls}/bilete`)).body.bilete.length, 0, 'nu apare printre biletele de ieșire');
    assert.equal((await inv('GET', `/classes/${cls}/recapitulare`)).body.inCurs.id, h.id);

    r = await anonim('POST', `/tema/${h.code}/intrebari`, { questions: [intrebare(1), intrebare(2), intrebare(3, L2), intrebare(4, L2), intrebare(5)] });
    assert.equal(r.status, 200);
    assert.equal(r.body.fixed.length, 5);
    assert.ok(r.body.fixed.some((q) => q.prompt === '40 + 2 = ?'), 'greșeala clasei e printre întrebări');

    assert.equal((await inv('POST', `/classes/${cls}/recapitulare/incheie`, { homework_id: h.id })).status, 409, 'fără răspunsuri');
    const elevi = (await anonim('GET', `/tema/${h.code}`)).body.students;
    for (const s of elevi.slice(0, 4)) assert.equal((await anonim('POST', `/tema/${h.code}/trimite`, { student_id: s.id, choices: [0, 0, 0, 0, 0] })).status, 201);
    r = await inv('POST', `/classes/${cls}/recapitulare/incheie`, { homework_id: h.id });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.rezultat, 'bine');
    assert.deepEqual([rand(L1).step, rand(L1).due_on, rand(L1).last_result], [1, recap.plus(azi, 7), 'bine']);
    assert.equal(rand(L2).step, 1);
    r = await inv('GET', `/classes/${cls}/recapitulare`);
    assert.equal(r.body.inCurs, null, 'încheiată');
    assert.equal(r.body.deReluat.length, 0);

    // pe tablă: învățătorul spune cum a mers
    run('UPDATE recaps SET due_on = ? WHERE class_id = ?', azi, cls);
    const p = (await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', recap: true, title: 'Recapitulare', lessons: [L1] })).body.homework;
    assert.equal((await inv('POST', `/classes/${cls}/recapitulare/incheie`, { homework_id: p.id, rezultat: 'oricum' })).status, 400);
    r = await inv('POST', `/classes/${cls}/recapitulare/incheie`, { homework_id: p.id, rezultat: 'greu' });
    assert.deepEqual([rand(L1).step, rand(L1).due_on], [0, recap.plus(azi, 1)], 'greu: din nou mâine');

    // mâine / sări / scoate
    await inv('POST', `/classes/${cls}/recapitulare/amana`, { lesson: L2, cum: 'maine' });
    assert.deepEqual([rand(L2).step, rand(L2).due_on], [1, recap.plus(azi, 1)]);
    await inv('POST', `/classes/${cls}/recapitulare/amana`, { lesson: L2, cum: 'sari' });
    assert.deepEqual([rand(L2).step, rand(L2).due_on], [2, recap.plus(azi, 30)]);
    await inv('POST', `/classes/${cls}/recapitulare/amana`, { lesson: L2, cum: 'sari' });
    assert.deepEqual([rand(L2).step, rand(L2).due_on], [3, null], 'învățată');
    assert.equal((await inv('GET', `/classes/${cls}/recapitulare`)).body.invatate, 1);
    await inv('POST', `/classes/${cls}/recapitulare/amana`, { lesson: L2, cum: 'scoate' });
    assert.ok(!rand(L2));
    assert.equal((await inv('POST', `/classes/${cls}/recapitulare/amana`, { lesson: L2, cum: 'sari' })).status, 404);

    // altă clasă nu are acces
    const anonimProf = sesiune();
    assert.equal((await anonimProf('GET', `/classes/${cls}/recapitulare`)).status, 401);
  } finally {
    server.close();
  }
});

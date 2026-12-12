'use strict';
// Biletul de ieșire: întrebări fixe, tabletă, hârtie, rezumat. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

const intrebare = (k) => ({ subject: 'matematica', topic: 'Adunare', prompt: `${k} + 1 = ?`, choices: [String(k + 1), String(k + 2), String(k), String(k + 3)], correctIndex: 0, lectie: '2-matematica-adunare-0-100-cu', explicatie: 'Adunăm 1.' });

test('bilet de ieșire: aceleași întrebări pentru toți, tabletă și hârtie, grupe și elevi de urmărit', async () => {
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
    const lectie = '2-matematica-adunare-0-100-cu';

    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'x', lessons: [lectie], count: 10 })).status, 400, 'biletul are 3 sau 5 întrebări');
    let r = await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'Adunarea', lessons: [lectie], count: 3, show_answers: false, feedback: true });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const b = r.body.homework;
    assert.equal(b.kind, 'bilet');
    assert.equal(b.show_answers, false);
    assert.equal(b.feedback, true);
    assert.ok(b.closes_at > new Date().toISOString());

    // biletele nu apar printre teme
    assert.equal((await inv('GET', `/classes/${cls}/homework`)).body.homework.length, 0);

    // fără întrebări fixe nu se poate trimite
    r = await anonim('GET', `/tema/${b.code}`);
    assert.equal(r.body.homework.kind, 'bilet');
    assert.equal(r.body.fixed, null);
    const elevi = r.body.students;
    assert.equal((await anonim('POST', `/tema/${b.code}/trimite`, { student_id: elevi[0].id, choices: [0, 0, 0] })).status, 409);

    // prima pagină fixează întrebările; a doua primește aceleași
    assert.equal((await anonim('POST', `/tema/${b.code}/intrebari`, { questions: [intrebare(1)] })).status, 400, 'număr greșit');
    r = await anonim('POST', `/tema/${b.code}/intrebari`, { questions: [intrebare(1), intrebare(2), intrebare(3)] });
    assert.equal(r.status, 200);
    assert.equal(r.body.fixed.length, 3);
    r = await anonim('POST', `/tema/${b.code}/intrebari`, { questions: [intrebare(7), intrebare(8), intrebare(9)] });
    assert.equal(r.body.fixed[0].prompt, '1 + 1 = ?', 'primele întrebări rămân');

    // tableta: elevul 0 răspunde corect la toate, elevul 1 greșește două (alege „3”)
    assert.equal((await anonim('POST', `/tema/${b.code}/trimite`, { student_id: elevi[0].id, choices: [0, 0] })).status, 400, 'trebuie toate');
    r = await anonim('POST', `/tema/${b.code}/trimite`, { student_id: elevi[0].id, choices: [0, 0, 0], feedback: 'bine' });
    assert.equal(r.status, 201);
    assert.deepEqual([r.body.correct, r.body.total, r.body.xp], [3, 3, 10]);
    assert.equal((await anonim('POST', `/tema/${b.code}/trimite`, { student_id: elevi[0].id, choices: [0, 0, 0] })).status, 409, 'o singură dată');
    r = await anonim('POST', `/tema/${b.code}/trimite`, { student_id: elevi[1].id, choices: [1, 2, 0], feedback: 'greu' });
    assert.equal(r.body.correct, 1, 'corectitudinea se calculează pe server');

    // hârtia: elevul 2 trecut de învățător
    r = await inv('POST', `/homework/${b.id}/hartie`, { rezultate: [{ student_id: elevi[2].id, choices: [0, 1, null], feedback: 'aproape' }, { student_id: 999999, choices: [0, 0, 0] }] });
    assert.equal(r.body.salvate, 1);

    r = await inv('GET', `/homework/${b.id}`);
    assert.equal(r.body.questions.length, 3);
    const rez = Object.fromEntries(r.body.students.filter((s) => s.result).map((s) => [s.id, s.result]));
    assert.equal(Object.keys(rez).length, 3);
    assert.deepEqual(rez[elevi[1].id].choices, [1, 2, 0]);
    assert.equal(rez[elevi[2].id].feedback, 'aproape');
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE homework_id = ?', b.id).n, 3 + 3 + 2, 'răspunsurile ajung în raport');

    // rezumatul clasei: grupe, părerea elevilor, de reluat
    assert.equal((await inv('PUT', `/homework/${b.id}`, { recall: true })).status, 200);
    r = await inv('GET', `/classes/${cls}/bilete`);
    const s = r.body.bilete[0];
    assert.deepEqual(s.grup, { verde: 1, galben: 0, rosu: 2 });
    assert.deepEqual(s.feedback, { bine: 1, aproape: 1, greu: 1 });
    assert.equal(s.recall, true);

    // un al doilea bilet închide primul; elevul 1 e iar „roșu” → apare la „de urmărit”
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'Scăderea', lessons: [lectie], count: 3 });
    const b2 = r.body.homework;
    assert.equal((await inv('GET', `/homework/${b.id}`)).body.homework.closed, true);
    await anonim('POST', `/tema/${b2.code}/intrebari`, { questions: [intrebare(4), intrebare(5), intrebare(6)] });
    await anonim('POST', `/tema/${b2.code}/trimite`, { student_id: elevi[1].id, choices: [3, 3, 3] });
    r = await inv('GET', `/classes/${cls}/bilete`);
    assert.deepEqual(r.body.deUrmarit.map((x) => x.id), [elevi[1].id]);

    // pragul de închidere: ales de învățător, 0 = îl închide el
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'x', lessons: [lectie], close_minutes: 7 })).status, 400);
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'Fără prag', lessons: [lectie], close_minutes: 0 });
    assert.equal(r.body.homework.closes_at, null);
    assert.equal(r.body.homework.closed, false);
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'bilet', title: 'Zece', lessons: [lectie], close_minutes: 10 });
    const zece = r.body.homework;
    assert.ok(Math.abs(Date.parse(zece.closes_at) - Date.now() - 10 * 60_000) < 60_000);
    const { run } = require('../server/db');
    run("UPDATE homework SET closes_at = '2000-01-01T00:00:00.000Z' WHERE id = ?", zece.id);
    assert.equal((await inv('GET', `/homework/${zece.id}`)).body.homework.closed, true, 'a expirat');
    r = await inv('PUT', `/homework/${zece.id}`, { active: true });
    assert.equal(r.body.homework.closed, false, 'redeschis');

    // tema doar pentru unii elevi
    r = await inv('POST', `/classes/${cls}/homework`, { title: 'Recapitulare', lessons: [lectie], count: 5, only_students: [elevi[1].id, elevi[2].id] });
    assert.equal(r.status, 201);
    const t = r.body.homework;
    r = await anonim('GET', `/tema/${t.code}`);
    assert.deepEqual(r.body.students.map((x) => x.id).sort(), [elevi[1].id, elevi[2].id].sort());
    assert.equal((await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elevi[0].id, answers: [] })).status, 400, 'elevul care nu e pe listă');

    // codul QR
    r = await anonim('GET', `/qr.svg?text=${encodeURIComponent('http://x/tema/ABC')}`);
    assert.equal(r.status, 200);
    assert.match(r.body, /<svg/);
  } finally {
    server.close();
  }
});

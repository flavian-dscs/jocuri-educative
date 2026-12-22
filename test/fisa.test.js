'use strict';
// Fișa de lucru: opțiuni, variante A/B fixe, alte exerciții, rezultatele trecute. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

const ex = (k, scris = false) => ({ subject: 'matematica', topic: 'Adunare', prompt: `${k} + 2 = ?`, choices: [String(k + 2), String(k + 1), String(k + 3)], correctIndex: 0, lectie: '2-matematica-adunare-0-100-cu', scris });
const lista = (de, n) => Array.from({ length: n }, (_, i) => ex(de + i, i % 2 === 1));

test('fișa de lucru: opțiuni, variante A/B, regenerare și rezultate', async () => {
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
      return { status: res.status, body: await res.json() };
    };
  };
  const inv = sesiune();
  const anonim = sesiune();
  try {
    await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const lectie = '2-matematica-adunare-0-100-cu';

    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'fisa', title: 'x', lessons: [lectie], count: 7 })).status, 400);
    assert.equal((await inv('POST', `/classes/${cls}/homework`, { kind: 'fisa', title: 'x', lessons: [lectie], count: 6, options: { variante: 3 } })).status, 400);
    let r = await inv('POST', `/classes/${cls}/homework`, { kind: 'fisa', title: 'Adunarea', lessons: [lectie], count: 6, options: { variante: 2, tip: 'amestecat', nume: true, raspunsuri: true, reflectie: true, rezultate: true } });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const f = r.body.homework;
    assert.deepEqual(f.options, { variante: 2, tip: 'amestecat', nume: true, raspunsuri: true, reflectie: true, online: true, rezultate: true });
    assert.equal((await inv('GET', `/classes/${cls}/homework`)).body.homework.length, 0, 'fișele nu sunt teme');
    assert.equal((await inv('GET', `/classes/${cls}/fise`)).body.fise.length, 1);

    // pagina de tipărit: elevii au varianta A/B pe rând
    r = await anonim('GET', `/tema/${f.code}`);
    assert.equal(r.body.homework.kind, 'fisa');
    const elevi = r.body.students;
    assert.deepEqual(elevi.slice(0, 4).map((s) => s.varianta), ['A', 'B', 'A', 'B']);

    // fixarea: ambele variante, cu numărul corect; prima câștigă; „scris” se păstrează
    assert.equal((await anonim('POST', `/tema/${f.code}/intrebari`, { variante: { A: lista(1, 6) } })).status, 400, 'lipsește B');
    r = await anonim('POST', `/tema/${f.code}/intrebari`, { variante: { A: lista(1, 6), B: lista(20, 6) } });
    assert.equal(r.status, 200);
    assert.equal(r.body.fixed.B[0].prompt, '20 + 2 = ?');
    assert.equal(r.body.fixed.A[1].scris, true);
    assert.equal((await anonim('POST', `/tema/${f.code}/trimite`, { student_id: elevi[0].id, answers: [] })).status, 400, 'fișa nu se trimite online');

    // alte exerciții: se golesc cât timp nu sunt rezultate
    assert.equal((await inv('POST', `/homework/${f.id}/regenereaza`, {})).status, 200);
    assert.equal((await anonim('GET', `/tema/${f.code}`)).body.fixed, null);
    await anonim('POST', `/tema/${f.code}/intrebari`, { variante: { A: lista(40, 6), B: lista(60, 6) } });

    // rezultatele: elevul 1 (varianta B) are 4 din 6, elevul 0 nimic
    r = await inv('POST', `/homework/${f.id}/fisa-rezultate`, { rezultate: [{ student_id: elevi[1].id, varianta: 'B', corecte: [true, true, false, true, false, true], feedback: 'aproape' }, { student_id: elevi[0].id, corecte: [null, null, null, null, null, null] }] });
    assert.equal(r.body.salvate, 1);
    r = await inv('GET', `/homework/${f.id}`);
    const e1 = r.body.students.find((s) => s.id === elevi[1].id);
    assert.equal(e1.varianta, 'B');
    assert.deepEqual([e1.result.correct, e1.result.total, e1.result.choices.varianta, e1.result.feedback], [4, 6, 'B', 'aproape']);
    assert.equal(one('SELECT COUNT(*) AS n FROM answers WHERE homework_id = ? AND correct = 0', f.id).n, 2, 'greșelile ajung în raport');
    assert.match(one('SELECT prompt FROM answers WHERE homework_id = ? LIMIT 1', f.id).prompt, /^6\d \+ 2/, 'exercițiile variantei B');
    assert.equal((await inv('POST', `/homework/${f.id}/regenereaza`, {})).status, 409, 'nu se mai schimbă după rezultate');
    r = await inv('GET', `/classes/${cls}/fise`);
    assert.deepEqual([r.body.fise[0].trecute, r.body.fise[0].procent], [1, 67]);

    // online: elevul 2 (varianta A) își completează fișa pe tabletă; se corectează singură (și cele scrise)
    const e2 = elevi[2];
    assert.equal(e2.varianta, 'A');
    assert.equal((await anonim('POST', `/tema/${f.code}/fisa`, { student_id: e2.id, raspunsuri: [0, '42'] })).status, 400, 'toate exercițiile');
    r = await anonim('POST', `/tema/${f.code}/fisa`, { student_id: e2.id, raspunsuri: [0, ' 43 ', 1, '45', 0, '4 7'], feedback: 'bine', reflectie: 'Am învățat  adunarea.' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.deepEqual([r.body.correct, r.body.total, r.body.corecte], [5, 6, [true, true, false, true, true, true]]);
    assert.ok(r.body.xp > 0);
    assert.equal((await anonim('POST', `/tema/${f.code}/fisa`, { student_id: e2.id, raspunsuri: [0, '43', 0, '45', 0, '47'] })).status, 409, 'o singură dată');
    assert.equal((await anonim('GET', `/tema/${f.code}`)).body.students.find((s) => s.id === e2.id).done, true);
    r = await inv('GET', `/homework/${f.id}`);
    let x = r.body.students.find((s) => s.id === e2.id).result;
    assert.deepEqual([x.correct, x.choices.online, x.choices.raspunsuri[1], x.choices.reflectie, x.feedback], [5, true, '43', 'Am învățat adunarea.', 'bine']);
    // învățătorul schimbă un ✓ / ✗: răspunsurile elevului rămân
    await inv('POST', `/homework/${f.id}/fisa-rezultate`, { rezultate: [{ student_id: e2.id, varianta: 'A', corecte: [true, true, true, true, true, true], feedback: 'bine' }] });
    x = (await inv('GET', `/homework/${f.id}`)).body.students.find((s) => s.id === e2.id).result;
    assert.deepEqual([x.correct, x.choices.online, x.choices.raspunsuri[2]], [6, true, 1]);
    // o fișă doar pe hârtie nu se trimite online
    r = await inv('POST', `/classes/${cls}/homework`, { kind: 'fisa', title: 'Hârtie', lessons: [lectie], count: 6, options: { online: false } });
    assert.equal(r.body.homework.options.online, false);
    assert.equal((await anonim('POST', `/tema/${r.body.homework.code}/fisa`, { student_id: e2.id, raspunsuri: [] })).status, 400);
  } finally {
    server.close();
  }
});

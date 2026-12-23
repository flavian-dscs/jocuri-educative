'use strict';
// Temele pentru acasă și pagina părinților. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('tema: profesorul o creează, elevii o fac cu codul, recompensa se dă o singură dată; părinții văd progresul', async () => {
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
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const lectie = '2-matematica-adunare-0-100-cu';

    for (const [b, mesaj] of [
      [{ title: 'x', lessons: [], subjects: [] }, 'nimic ales'],
      [{ title: 'x', lessons: ['../x'] }, 'lecție invalidă'],
      [{ title: 'x', subjects: ['hack'] }, 'materie invalidă'],
      [{ title: 'x', lessons: [lectie], count: 7 }, 'număr de întrebări'],
      [{ title: 'x', lessons: [lectie], due_on: '2000-01-01' }, 'termen în trecut'],
      [{ title: '', lessons: [lectie] }, 'fără titlu'],
    ]) assert.equal((await inv('POST', `/classes/${cls}/homework`, b)).status, 400, mesaj);

    let r = await inv('POST', `/classes/${cls}/homework`, { title: 'Adunarea', lessons: [lectie], count: 5, level: 'normal' });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const t = r.body.homework;
    assert.match(t.code, /^[A-Z2-9]{7}$/);

    // clasa pregătitoare: tema din lecțiile CP („cp-…” și „0-stiai-…”)
    const cp = sesiune();
    assert.equal((await cp('POST', '/auth/login', { email: 'invatator0@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const clsCp = one('SELECT id FROM classes WHERE org_id = ? AND grade = 0', org).id;
    r = await cp('POST', `/classes/${clsCp}/homework`, { title: 'Silabele', lessons: ['cp-silabe', '0-stiai-delfinul'], count: 5 });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    r = await anonim('GET', `/tema/${r.body.homework.code}`);
    assert.deepEqual([r.body.homework.grade, r.body.homework.lessons], [0, ['cp-silabe', '0-stiai-delfinul']]);

    // elevul (fără cont): tema, colegii, întrebările profesorilor
    assert.equal((await anonim('GET', '/tema/ZZZZZZZ')).status, 404);
    r = await anonim('GET', `/tema/${t.code.toLowerCase()}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.homework.count, 5);
    assert.deepEqual(r.body.homework.lessons, [lectie]);
    const elev = r.body.students[0];
    assert.ok(elev.name && !('last_name' in elev), 'doar prenumele și inițiala');
    assert.equal(elev.done, false);

    const raspuns = (i, ok) => ({ subject: 'matematica', lesson: lectie, prompt: `Cât face ${i} + ${i}?`, answer: String(2 * i), correct: ok, ...(ok ? {} : { ex: { subject: 'matematica', prompt: `Cât face ${i} + ${i}?`, choices: [String(2 * i), '1', '3'], correctIndex: 0, lectie } }) });
    const lista = [1, 2, 3, 4, 5].map((i) => raspuns(i, i !== 3));
    assert.equal((await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elev.id, answers: lista.slice(0, 2) })).status, 400, 'tema neterminată');
    assert.equal((await anonim('POST', `/tema/${t.code}/trimite`, { student_id: 999999, answers: lista })).status, 400, 'elev din altă clasă');

    const xp0 = one('SELECT xp, coins FROM students WHERE id = ?', elev.id);
    r = await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elev.id, answers: lista });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    assert.equal(r.body.correct, 4);
    assert.equal(r.body.first, true);
    assert.equal(r.body.xp, 35);
    assert.equal(r.body.coins, 4);
    const xp1 = one('SELECT xp, coins FROM students WHERE id = ?', elev.id);
    assert.equal(xp1.xp - xp0.xp, 35);

    // a doua oară: fără recompensă, se păstrează cel mai bun rezultat
    r = await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elev.id, answers: [1, 2, 3, 4, 5].map((i) => raspuns(i, true)) });
    assert.equal(r.body.first, false);
    assert.equal(r.body.xp, 0);
    assert.equal(one('SELECT xp FROM students WHERE id = ?', elev.id).xp, xp1.xp);
    assert.equal(one('SELECT best_correct, attempts FROM homework_results WHERE student_id = ?', elev.id).best_correct, 5);

    // profesorul vede cine a făcut-o; răspunsurile ajung în raportul clasei
    r = await inv('GET', `/classes/${cls}/homework`);
    assert.equal(r.body.homework[0].done, 1);
    r = await inv('GET', `/homework/${t.id}`);
    assert.equal(r.body.students.find((s) => s.id === elev.id).result.best_correct, 5);
    assert.equal(r.body.grele[0].prompt, 'Cât face 3 + 3?');
    r = await inv('GET', `/classes/${cls}/report`);
    assert.ok(r.body.grupe.some((g) => g.lesson === lectie));

    // tema închisă nu se mai trimite
    await inv('PUT', `/homework/${t.id}`, { active: false });
    assert.equal((await anonim('GET', `/tema/${t.code}`)).body.homework.closed, true);
    assert.equal((await anonim('POST', `/tema/${t.code}/trimite`, { student_id: elev.id, answers: lista })).status, 409);

    // pagina părinților
    assert.equal((await anonim('POST', `/students/${elev.id}/parent-link`, {})).status, 401);
    r = await inv('POST', `/students/${elev.id}/parent-link`, {});
    const tok = r.body.token;
    assert.ok(tok.length >= 20);
    assert.equal((await inv('POST', `/students/${elev.id}/parent-link`, {})).body.token, tok, 'același link până cere unul nou');
    r = await anonim('GET', `/parinte/${tok}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.teme[0].facuta, true);
    assert.equal(r.body.teme[0].code, undefined, 'codul temei nu apare la părinți');
    assert.ok(r.body.invatare.total >= 5);
    assert.equal(r.body.student.last_name, undefined);
    const nou = (await inv('POST', `/students/${elev.id}/parent-link`, { nou: true })).body.token;
    assert.notEqual(nou, tok);
    assert.equal((await anonim('GET', `/parinte/${tok}`)).status, 404, 'linkul vechi nu mai merge');

    // paginile se servesc
    assert.match(await (await fetch(`${root}/tema/${t.code}`)).text(), /Tema pentru acasă/);
    assert.match(await (await fetch(`${root}/parinte/${nou}`)).text(), /Pagina părinților/);

    // ștergerea temei păstrează răspunsurile în raport
    assert.equal((await inv('DELETE', `/homework/${t.id}`)).status, 200);
    assert.ok(one('SELECT COUNT(*) AS n FROM answers WHERE lesson = ?', lectie).n >= 10);
  } finally {
    server.close();
  }
});

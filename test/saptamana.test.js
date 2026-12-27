'use strict';
// Raportul săptămânal pentru părinți: conținut, mesajele învățătorului, comparația, vineri de la 15:00.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const W = require('../server/routes/saptamana');

const L1 = '2-matematica-adunare-0-100-cu';
const L2 = '2-matematica-scadere-0-100-cu';

test('săptămâna pe care o văd părinții', () => {
  assert.equal(W.saptamanaParinti({ zi: '2026-12-10', ora: 20 }), '2026-11-30', 'joi: săptămâna trecută');
  assert.equal(W.saptamanaParinti({ zi: '2026-12-11', ora: 14 }), '2026-11-30');
  assert.equal(W.saptamanaParinti({ zi: '2026-12-11', ora: 15 }), '2026-12-07', 'vineri de la 15:00');
  assert.equal(W.saptamanaParinti({ zi: '2026-12-13', ora: 23 }), '2026-12-07');
  assert.equal(W.inceputUtc('2026-12-07'), '2026-12-06 22:00:00', 'iarna: UTC+2');
  assert.equal(W.inceputUtc('2026-07-06'), '2026-07-05 21:00:00', 'vara: UTC+3');
});

test('raportul săptămânal: copilul, clasa, mesajele, comparația', async () => {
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
  // „azi” = vineri 11 decembrie, ora 16; săptămâna 7–11 decembrie
  process.env.ZI_AZI = '2026-12-11';
  process.env.ZI_ORA = '16';
  try {
    assert.equal((await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' })).status, 200);
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cls = one('SELECT id FROM classes WHERE org_id = ? AND grade = 2', org).id;
    const [a, b] = [one('SELECT * FROM students WHERE class_id = ? ORDER BY id LIMIT 1', cls), one('SELECT * FROM students WHERE class_id = ? ORDER BY id LIMIT 1 OFFSET 1', cls)];
    run('DELETE FROM answers WHERE class_id = ?', cls);
    const raspuns = (s, lesson, prompt, ok, cand = '2026-12-09 09:00:00') =>
      run("INSERT INTO answers (org_id, class_id, student_id, subject, lesson, cheie, prompt, answer, correct, created_at) VALUES (?, ?, ?, 'matematica', ?, ?, ?, '55', ?, ?)", org, cls, s.id, lesson, `${prompt}|55`, prompt, ok ? 1 : 0, cand);
    for (let i = 0; i < 6; i++) raspuns(a, L1, `47 + ${i} = ?`, true);
    for (let i = 0; i < 4; i++) raspuns(a, L2, `90 - ${i} = ?`, i === 0);
    for (let i = 0; i < 4; i++) raspuns(b, L1, '47 + 8 = ?', i < 2);
    raspuns(a, L1, 'săptămâna trecută', true, '2026-12-02 09:00:00');
    ['2026-12-07', '2026-12-08', '2026-12-10'].forEach((z) => run('INSERT INTO daily (student_id, day) VALUES (?, ?)', a.id, z));
    run("INSERT INTO homework (org_id, class_id, created_by, code, title, grade, lessons, count, created_at) VALUES (?, ?, 1, 'TSTSAPT', 'Tema de marți', 2, ?, 5, '2026-12-08 10:00:00')", org, cls, JSON.stringify([L1]));
    const tema = one("SELECT id FROM homework WHERE code = 'TSTSAPT'").id;
    run('INSERT INTO homework_results (homework_id, student_id, correct, total, best_correct) VALUES (?, ?, 4, 5, 4)', tema, a.id);

    let r = await inv('GET', `/classes/${cls}/saptamana`);
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.week, '2026-12-07');
    assert.equal(r.body.vizibil, true);
    assert.equal(r.body.lectii[0], L1, 'cea mai lucrată lecție prima');
    assert.equal(r.body.intreaba.prompt, '47 + 8 = ?', 'întrebarea greșită cel mai des');
    const ra = r.body.elevi.find((x) => x.id === a.id).raport;
    assert.deepEqual(ra.provocare, { zile: 3, din: 5, total: 3 }, 'zilele din săptămână și totalul, fără serie');
    assert.equal(ra.raspunsuri, 10, 'doar săptămâna aceasta');
    assert.equal(ra.teme[0].facuta, true);
    assert.equal(r.body.elevi.find((x) => x.id === b.id).raport.teme[0].facuta, false);
    assert.equal(ra.bine[0].lesson, L1);
    assert.equal(ra.exersat[0].lesson, L2);
    assert.equal(ra.comparatie, null, 'implicit fără comparație');

    // mesajele și comparația
    await inv('PUT', `/classes/${cls}/saptamana`, { nota_clasa: 'Săptămâna viitoare avem serbare.' });
    await inv('PUT', `/classes/${cls}/saptamana`, { student_id: a.id, nota_elev: 'Ana a citit foarte frumos.' });
    assert.equal((await inv('PUT', `/classes/${cls}/saptamana`, { student_id: 999999, nota_elev: 'x' })).status, 404);
    await inv('PUT', `/classes/${cls}/saptamana`, { comparatie: true });
    r = await inv('GET', `/classes/${cls}/saptamana`);
    const ra2 = r.body.elevi.find((x) => x.id === a.id).raport;
    assert.equal(ra2.nota_clasa, 'Săptămâna viitoare avem serbare.');
    assert.equal(ra2.nota_elev, 'Ana a citit foarte frumos.');
    assert.equal(r.body.elevi.find((x) => x.id === b.id).raport.nota_elev, '');
    assert.deepEqual(ra2.comparatie, { elev: 70, clasa: 64 });
    await inv('PUT', `/classes/${cls}/saptamana`, { student_id: a.id, nota_elev: '' });
    assert.equal(one('SELECT COUNT(*) AS n FROM weekly_notes WHERE student_id = ?', a.id).n, 0, 'mesaj gol = șters');

    // linkurile părinților, apoi pagina părinților
    r = await inv('POST', `/classes/${cls}/saptamana/linkuri`);
    const tok = r.body.linkuri[a.id];
    assert.ok(tok);
    r = await anonim('GET', `/parinte/${tok}`);
    assert.equal(r.body.saptamana.week, '2026-12-07');
    assert.equal(r.body.saptamana.nota_clasa, 'Săptămâna viitoare avem serbare.');
    // titlurile lecțiilor vin cu răspunsul: pagina părinților nu mai descarcă tot catalogul
    assert.equal(typeof r.body.titluri, 'object');
    for (const l of r.body.saptamana.lectii) assert.ok(r.body.titluri[l], `titlul lecției ${l}`);
    // joi: părinții văd încă săptămâna trecută
    process.env.ZI_AZI = '2026-12-10';
    r = await anonim('GET', `/parinte/${tok}`);
    assert.equal(r.body.saptamana.week, '2026-11-30');
  } finally {
    delete process.env.ZI_AZI;
    delete process.env.ZI_ORA;
    server.close();
  }
});

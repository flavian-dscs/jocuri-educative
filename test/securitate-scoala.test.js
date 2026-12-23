'use strict';
// Siguranța conturilor de la școală: un director nu poate „lua” contul altcuiva, parola unui cont folosit și la
// altă școală nu se resetează de la școală, profesorul de materie nu schimbă temele învățătorului, CSV fără formule.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_EMAIL = 'admin@test.ro';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const { csv, celula } = require('../server/csv');

test('CSV: celulele care încep cu = + - @ nu devin formule', () => {
  assert.equal(celula('=HYPERLINK("x")'), `"'=HYPERLINK(""x"")"`);
  assert.equal(celula('+40 7'), `"'+40 7"`);
  assert.equal(celula('@SUM(A1)'), `"'@SUM(A1)"`);
  assert.equal(celula(-5), '"-5"', 'numerele rămân numere');
  assert.equal(celula('Ana'), '"Ana"');
  assert.ok(csv([['a', '-b']]).endsWith(`"a";"'-b"`));
});

test('conturile și temele de la școală', async () => {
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
      return { status: res.status, body: await res.json() };
    };
  };
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    // a doua școală, cu directorul ei
    const admin = client();
    await admin('POST', '/auth/login', { email: 'admin@test.ro', password: 'parola-admin' });
    let r = await admin('POST', '/platform/orgs', { name: 'Școala a doua', director: { name: 'Director Doi', email: 'profesor@scoala-demo.ro' } });
    assert.equal(r.status, 409, 'un cont existent nu devine director fără confirmare');
    assert.ok(!one("SELECT id FROM organizations WHERE name = 'Școala a doua'"), 'școala nu rămâne creată pe jumătate');
    r = await admin('POST', '/platform/orgs', { name: 'Școala a doua', director: { name: 'Director Doi', email: 'director2@test.ro' } });
    assert.equal(r.status, 201);
    const org2 = r.body.org.id;
    const dir2 = client();
    await dir2('POST', '/auth/login', { email: 'director2@test.ro', password: r.body.director.tempPassword });
    await dir2('POST', '/auth/password', { current: r.body.director.tempPassword, password: 'director-doi' });
    await dir2('POST', '/auth/acord');

    // directorul altei școli nu poate adăuga (și apoi reseta) contul unui profesor existent
    r = await dir2('POST', `/orgs/${org2}/members`, { name: 'Oricine', email: 'invatatoare@scoala-demo.ro', role: 'profesor' });
    assert.equal(r.status, 409);
    assert.match(r.body.error, /Există deja un cont/);
    r = await dir2('POST', `/orgs/${org2}/members`, { name: 'Oricine', email: 'invatatoare@scoala-demo.ro', role: 'profesor', foloseste_contul: true });
    assert.equal(r.status, 409, 'doar administratorul platformei poate confirma un cont existent');
    // administratorul poate, explicit; apoi directorul nu-i mai poate reseta parola (contul e și la altă școală)
    r = await admin('POST', `/orgs/${org2}/members`, { name: 'Carmen Dobre', email: 'invatatoare@scoala-demo.ro', role: 'profesor', foloseste_contul: true });
    assert.equal(r.status, 201);
    const carmen = r.body.member.id;
    r = await dir2('POST', `/orgs/${org2}/members/${carmen}/reset-password`);
    assert.equal(r.status, 403);
    const dir1 = client();
    await dir1('POST', '/auth/login', { email: 'director@scoala-demo.ro', password: 'demo1234' });
    assert.equal((await dir1('POST', `/orgs/${org}/members/${carmen}/reset-password`)).status, 403, 'nici prima școală, cât timp e și la a doua');
    assert.equal((await admin('POST', `/orgs/${org2}/members/${carmen}/reset-password`)).status, 200, 'administratorul platformei poate');

    // tema învățătoarei: profesorul de engleză (la aceeași clasă) nu o închide și nu-i schimbă întrebările
    const c2 = one("SELECT c.id FROM classes c JOIN users u ON u.id = c.homeroom_user_id WHERE u.email = 'invatatoare@scoala-demo.ro'").id;
    const inv = client();
    await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' }).then(async (x) => {
      if (x.status !== 200) {
        // parola a fost resetată mai sus: o punem la loc
        const { hashPassword } = require('../server/auth');
        run('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?', hashPassword('demo1234'), carmen);
        await inv('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
      }
    });
    r = await inv('POST', `/classes/${c2}/homework`, { title: 'Adunarea', count: 5, subjects: ['matematica'] });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const tema = r.body.homework.id;
    const prof = client();
    await prof('POST', '/auth/login', { email: 'profesor@scoala-demo.ro', password: 'demo1234' });
    assert.equal((await prof('PUT', `/homework/${tema}`, { active: false })).status, 403);
    assert.equal((await prof('PUT', `/homework/${tema}/intrebari`, { questions: [{ prompt: 'x?', choices: ['a', 'b'], correctIndex: 0 }] })).status, 403);
    assert.equal((await prof('DELETE', `/homework/${tema}`)).status, 403);
    assert.equal((await inv('PUT', `/homework/${tema}`, { active: false })).status, 200, 'învățătoarea își închide tema');

    // linkul părinților: profesorul îl vede, dar nu-l schimbă (cel vechi s-ar strica)
    const elev = one('SELECT id FROM students WHERE class_id = ? AND active = 1 LIMIT 1', c2).id;
    const l1 = await inv('POST', `/students/${elev}/parent-link`, {});
    assert.equal(l1.status, 200);
    const l2 = await prof('POST', `/students/${elev}/parent-link`, {});
    assert.equal(l2.body.token, l1.body.token);
    assert.equal((await prof('POST', `/students/${elev}/parent-link`, { nou: true })).status, 403);
    assert.equal((await inv('POST', `/students/${elev}/parent-link`, { nou: true })).status, 200);

    // diplome: lista de elevi greșită e o eroare de date, nu o cădere a serverului
    assert.equal((await inv('POST', `/classes/${c2}/diplome`, { title: 'Bravo', student_ids: 'abc' })).status, 400);
    assert.equal((await inv('POST', `/classes/${c2}/diplome`, { title: 'Bravo', student_ids: { a: 1 } })).status, 400);
  } finally {
    server.close();
  }
});

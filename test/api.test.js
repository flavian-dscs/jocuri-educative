'use strict';
// Teste pentru regulile principale ale platformei. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_EMAIL = 'admin@test.ro';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { levelFromXp, xpForLevel, duelReward, displayNames } = require('../server/domain');

let server;
let base;

test.before(async () => {
  ensureSuperadmin();
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${server.address().port}/api`;
});
test.after(() => server.close());

/** Un „browser” cu propriul cookie de sesiune. */
function client() {
  let cookie = '';
  const call = async (method, url, body) => {
    const res = await fetch(base + url, {
      method,
      headers: { 'Content-Type': 'application/json', cookie },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  return {
    get: (u) => call('GET', u),
    post: (u, b = {}) => call('POST', u, b),
    put: (u, b = {}) => call('PUT', u, b),
    login: async (email, password) => {
      const r = await call('POST', '/auth/login', { email, password });
      assert.equal(r.status, 200, JSON.stringify(r.body));
      return r;
    },
  };
}

async function loginWithTemp(email, temp) {
  const c = client();
  await c.login(email, temp);
  const blocked = await c.get('/games');
  assert.equal(blocked.status, 403, 'parola temporară trebuie schimbată întâi');
  assert.equal((await c.post('/auth/password', { current: temp, password: 'parola-noua-1' })).status, 200);
  return c;
}

test('fluxul complet: școală, licență, director, clasă, elevi, joc, recompense', async () => {
  const admin = client();
  await admin.login('admin@test.ro', 'parola-admin');

  const org = await admin.post('/platform/orgs', {
    name: 'Școala Test',
    license: { plan: 'standard', max_students: 3, max_teachers: 3, starts_on: '2020-01-01', ends_on: '2099-12-31' },
    director: { name: 'Dir Ector', email: 'dir@test.ro' },
  });
  assert.equal(org.status, 201);
  const orgId = org.body.org.id;
  assert.ok(org.body.director.tempPassword);

  const director = await loginWithTemp('dir@test.ro', org.body.director.tempPassword);

  const inv = await director.post(`/orgs/${orgId}/members`, { name: 'Ana Învățătoare', email: 'inv@test.ro', role: 'profesor' });
  const prof = await director.post(`/orgs/${orgId}/members`, { name: 'Paul Profesor', email: 'prof@test.ro', role: 'profesor' });
  assert.equal(inv.status, 201);

  // limita de profesori: 3; directorul care nu predă nu ocupă loc, deci încape al treilea profesor, dar nu și al patrulea
  assert.equal((await director.post(`/orgs/${orgId}/members`, { name: 'Al Treilea', email: 'x@test.ro' })).status, 201);
  const over = await director.post(`/orgs/${orgId}/members`, { name: 'Al Patrulea', email: 'y@test.ro' });
  assert.equal(over.status, 409);

  const cls = await director.post(`/orgs/${orgId}/classes`, { grade: 2, letter: 'a', homeroom_user_id: inv.body.member.id });
  assert.equal(cls.status, 201);
  assert.equal(cls.body.class.name, 'Clasa a II-a A');
  assert.equal(cls.body.class.homeroom_title, 'Învățător');
  const classId = cls.body.class.id;

  const invC = await loginWithTemp('inv@test.ro', inv.body.tempPassword);
  const profC = await loginWithTemp('prof@test.ro', prof.body.tempPassword);

  // profesorul nealocat nu vede clasa
  assert.equal((await profC.get(`/classes/${classId}`)).status, 403);

  // învățătoarea (admin pe clasă) adaugă elevi și profesori
  const st = await invC.post(`/classes/${classId}/students`, {
    students: [
      { first_name: 'Ana', last_name: 'Pop', gender: 'F' },
      { first_name: 'Dan', last_name: 'Ion', gender: 'M' },
    ],
  });
  assert.equal(st.status, 201);
  assert.match(st.body.students[0].username, /^ana\.pop\.\d+$/);

  // limita de elevi: 3
  const tooMany = await invC.post(`/classes/${classId}/students`, {
    students: [
      { first_name: 'A', last_name: 'B', gender: 'F' },
      { first_name: 'C', last_name: 'D', gender: 'M' },
    ],
  });
  assert.equal(tooMany.status, 409);

  assert.equal((await invC.post(`/classes/${classId}/teachers`, { user_id: prof.body.member.id, subject: 'Engleză' })).status, 201);

  // profesorul alocat vede clasa, poate juca, dar nu poate adăuga elevi
  const view = await profC.get(`/classes/${classId}`);
  assert.equal(view.status, 200);
  assert.deepEqual(view.body.rights, { manage: false, access: true });
  assert.equal((await profC.post(`/classes/${classId}/students`, { first_name: 'X', last_name: 'Y', gender: 'F' })).status, 403);

  // 🏆 clasamentul: oprit implicit; doar învățătorul clasei (sau directorul) îl pornește
  assert.equal(view.body.class.clasament, 0, 'clasamentul pornește oprit');
  assert.equal((await profC.put(`/classes/${classId}/clasament`, { activ: true })).status, 403, 'profesorul de la altă materie nu îl pornește');
  assert.equal((await invC.put(`/classes/${classId}/clasament`, { activ: true })).status, 200);
  assert.equal((await profC.get(`/classes/${classId}`)).body.class.clasament, 1);
  assert.equal((await invC.put(`/classes/${classId}/clasament`, { activ: false })).status, 200);
  assert.equal((await invC.get(`/classes/${classId}`)).body.class.clasament, 0);

  const session = await profC.post(`/classes/${classId}/sessions`, { game_id: 'tara-tara' });
  assert.equal(session.status, 201);
  const [a, b] = st.body.students;
  const res = await profC.post(`/sessions/${session.body.session.id}/results`, {
    winner: 'left',
    left: { student_id: a.id, correct: 3 },
    right: { student_id: b.id, correct: 1 },
  });
  assert.equal(res.status, 201);
  assert.equal(res.body.results[0].xp, 55);
  assert.equal(res.body.results[0].coins, 11);
  assert.equal(res.body.results[1].xp, 15);

  // alt profesor nu poate scrie în sesiunea altcuiva
  assert.equal((await invC.post(`/sessions/${session.body.session.id}/results`, { winner: 'left', left: { student_id: a.id }, right: { student_id: b.id } })).status, 403);

  const end = await profC.post(`/sessions/${session.body.session.id}/end`);
  assert.equal(end.body.summary.length, 2);

  // licență suspendată: jocurile nu mai pornesc
  const lic = (await admin.get(`/platform/orgs/${orgId}`)).body.licenses[0];
  assert.equal((await admin.put(`/platform/licenses/${lic.id}`, { status: 'suspendata' })).status, 200);
  assert.equal((await profC.post(`/classes/${classId}/sessions`, { game_id: 'tara-tara' })).status, 402);

  // un director nu are acces la portalul platformei
  assert.equal((await director.get('/platform/dashboard')).status, 403);
});

test('niveluri și recompense', () => {
  assert.equal(levelFromXp(0), 1);
  assert.equal(levelFromXp(99), 1);
  assert.equal(levelFromXp(100), 2);
  assert.equal(xpForLevel(20), 19000);
  assert.equal(levelFromXp(19000), 20);
  assert.deepEqual(duelReward({ correct: 3, won: true }), { correct: 3, won: 1, xp: 55, coins: 11 });
  assert.deepEqual(duelReward({ correct: 0, won: false }), { correct: 0, won: 0, xp: 5, coins: 1 });
});

test('nume unice în joc', () => {
  const names = displayNames([
    { id: 1, first_name: 'Ana', last_name: 'Popescu' },
    { id: 2, first_name: 'Ana', last_name: 'Popa' },
    { id: 3, first_name: 'Dan', last_name: 'Ion' },
  ]);
  assert.equal(names.get(3), 'Dan I.');
  assert.notEqual(names.get(1), names.get(2));
});

test('platforma: grădinița privată se poate bifa de la creare (doar la tipul grădiniță)', async () => {
  const admin = client();
  await admin.login('admin@test.ro', 'parola-admin');
  const { one } = require('../server/db');
  const g = await admin.post('/platform/orgs', { name: 'Grădinița Albinuța', type: 'gradinita', privat: true });
  assert.equal(g.status, 201);
  assert.equal(one('SELECT privat FROM organizations WHERE id = ?', g.body.org.id).privat, 1);
  const s = await admin.post('/platform/orgs', { name: 'Școala cu bifa', type: 'scoala', privat: true });
  assert.equal(one('SELECT privat FROM organizations WHERE id = ?', s.body.org.id).privat, 0, 'o școală nu devine „privată” din bifă');
});

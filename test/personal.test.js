'use strict';
// 🗂️ Conturile de personal (secretariat, contabilitate, personal de proiect): fără clase, elevi, jocuri, lecții; nelimitate.
// Directorul nu ocupă loc în licență decât dacă predă. ⏱️ Pontajul: fiecare își trece orele, conducerea vede tot. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ADMIN_EMAIL = 'admin@test.ro';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const { profesoriInLicenta } = require('../server/domain');

test('conturi de personal, director gratuit și pontaj', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, body: ct.includes('json') ? await res.json() : await res.text() };
    };
  };
  const intra = async (email, temp) => {
    const c = sesiune();
    assert.equal((await c('POST', '/auth/login', { email, password: temp })).status, 200);
    assert.equal((await c('POST', '/auth/password', { current: temp, password: 'parola-noua-1' })).status, 200);
    return c;
  };
  try {
    const admin = sesiune();
    assert.equal((await admin('POST', '/auth/login', { email: 'admin@test.ro', password: 'parola-admin' })).status, 200);
    const o = await admin('POST', '/platform/orgs', {
      name: 'Școala Personal',
      license: { plan: 'standard', max_students: 50, max_teachers: 2, starts_on: '2020-01-01', ends_on: '2099-12-31' },
      director: { name: 'Dir Ector', email: 'dir@p.ro' },
    });
    assert.equal(o.status, 201);
    const org = o.body.org.id;
    const dir = await intra('dir@p.ro', o.body.director.tempPassword);

    // directorul nu ocupă loc: încap doi profesori, al treilea nu
    assert.equal(profesoriInLicenta(org), 0, 'directorul care nu predă e gratuit');
    const p1 = await dir('POST', `/orgs/${org}/members`, { name: 'Prof Unu', email: 'p1@p.ro' });
    assert.equal(p1.status, 201);
    assert.equal((await dir('POST', `/orgs/${org}/members`, { name: 'Prof Doi', email: 'p2@p.ro' })).status, 201);
    assert.equal((await dir('POST', `/orgs/${org}/members`, { name: 'Prof Trei', email: 'p3@p.ro' })).status, 409, 'limita de profesori');
    assert.equal(profesoriInLicenta(org), 2);

    // personalul nu are limită
    const sec = await dir('POST', `/orgs/${org}/members`, { name: 'Ana Secretara', email: 'sec@p.ro', role: 'secretariat' });
    assert.equal(sec.status, 201);
    const cont = await dir('POST', `/orgs/${org}/members`, { name: 'Ion Contabil', email: 'cont@p.ro', role: 'contabilitate' });
    assert.equal(cont.status, 201);
    for (let i = 0; i < 4; i++) assert.equal((await dir('POST', `/orgs/${org}/members`, { name: `Expert ${i}`, email: `ex${i}@p.ro`, role: 'proiect' })).status, 201);
    assert.equal(profesoriInLicenta(org), 2, 'personalul nu ocupă locuri');
    assert.equal((await dir('POST', `/orgs/${org}/members`, { name: 'X', email: 'x@p.ro', role: 'sef' })).status, 400);

    // directorul care predă ocupă un loc
    const cls = await dir('POST', `/orgs/${org}/classes`, { grade: 1, letter: 'A', homeroom_user_id: one("SELECT id FROM users WHERE email = 'dir@p.ro'").id });
    assert.equal(cls.status, 201);
    assert.equal(profesoriInLicenta(org), 3);
    const lic = (await admin('GET', '/platform/licente')).body;
    const randul = (lic.licente || lic.licenses || []).find((l) => l.org_id === org);
    if (randul) assert.equal(randul.teachers_used, 3);

    // contul de secretariat: biroul școlii da; clase, elevi, jocuri, lecții, invitații nu
    const s = await intra('sec@p.ro', sec.body.tempPassword);
    const info = await s('GET', `/orgs/${org}`);
    assert.equal(info.status, 200);
    assert.equal(info.body.role, 'secretariat');
    assert.equal((await s('GET', `/orgs/${org}/members`)).status, 200);
    assert.equal((await s('GET', `/orgs/${org}/calendar`)).status, 200);
    const u = await s('GET', `/orgs/${org}/usage?days=30`);
    assert.equal(u.status, 200);
    assert.deepEqual(u.body.topStudents, [], 'fără nume de elevi');
    for (const url of [`/orgs/${org}/classes`, `/orgs/${org}/students`, `/classes/${cls.body.class.id}`]) {
      assert.equal((await s('GET', url)).status, 403, url);
    }
    for (const url of ['/games', '/questions/meta', '/comunitate']) assert.equal((await s('GET', url)).status, 403, url);
    assert.equal((await s('POST', `/orgs/${org}/members`, { name: 'Y', email: 'y@p.ro' })).status, 403, 'nu adaugă profesori');
    // documentele proiectului: da
    assert.equal((await s('GET', `/orgs/${org}/primii/documente`)).status, 200);
    // nu poate fi învățătorul unei clase
    const prof2 = one("SELECT id FROM users WHERE email = 'sec@p.ro'").id;
    assert.equal((await dir('POST', `/classes/${cls.body.class.id}/teachers`, { user_id: prof2 })).status, 400);

    // pontajul
    const azi = new Date().toISOString().slice(0, 10);
    assert.equal((await s('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: '2,5', activitate: 'Dosare grup-țintă' })).status, 201);
    assert.equal((await s('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 14, activitate: 'Prea mult' })).status, 400);
    assert.equal((await s('POST', `/orgs/${org}/pontaj`, { zi: '2099-01-01', ore: 1, activitate: 'Viitor' })).status, 400);
    const p1c = await intra('p1@p.ro', p1.body.tempPassword);
    const r1 = await p1c('POST', `/orgs/${org}/pontaj`, { zi: azi, ore: 3, activitate: 'Activitate remedială' });
    assert.equal(r1.status, 201);
    let pj = await p1c('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.vede_tot, false);
    assert.equal(pj.body.persoane, null);
    assert.equal(pj.body.eu.length, 1);
    assert.equal((await p1c('GET', `/orgs/${org}/pontaj.csv`)).status, 403);
    assert.equal((await s('DELETE', `/orgs/${org}/pontaj/${r1.body.intrare.id}`)).status, 403, 'nu șterge orele altcuiva');
    pj = await s('GET', `/orgs/${org}/pontaj`);
    assert.equal(pj.body.vede_tot, true);
    assert.equal(pj.body.persoane.length, 2);
    assert.equal(pj.body.persoane.find((p) => p.nume === 'Ana Secretara').ore, 2.5);
    const csv = await s('GET', `/orgs/${org}/pontaj.csv?luna=${azi.slice(0, 7)}`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Prof Unu/);
    assert.match(csv.body, /2,5/);
    const c = await intra('cont@p.ro', cont.body.tempPassword);
    assert.equal((await c('GET', `/orgs/${org}/pontaj`)).body.vede_tot, true, 'contabilitatea vede pontajul tuturor');
    assert.equal((await p1c('DELETE', `/orgs/${org}/pontaj/${r1.body.intrare.id}`)).status, 200);

    // un profesor trecut la secretariat iese de la clase și eliberează locul
    const idP2 = one("SELECT id FROM users WHERE email = 'p2@p.ro'").id;
    assert.equal((await dir('PUT', `/orgs/${org}/members/${idP2}`, { role: 'secretariat' })).status, 200);
    assert.equal(profesoriInLicenta(org), 2);
  } finally {
    server.close();
  }
});

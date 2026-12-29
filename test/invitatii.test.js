'use strict';
// „Invită un coleg”: invitația, contul colegului cu școala lui (o lună de încercare) și limitele.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.SCOLI_GRATUIT = 'da'; // invitația face o școală nouă doar cu înscrierea școlilor pornită

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, run } = require('../server/db');
const { licenseState } = require('../server/domain');

test('invită un coleg', async () => {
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
    const api = client();
    await api('POST', '/auth/login', { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' });
    assert.equal((await api('POST', '/invitatii', { email: 'director@scoala-demo.ro' })).status, 409, 'are deja cont');
    let r = await api('POST', '/invitatii', { email: 'Maria.Coleg@Exemplu.ro', nume: 'Maria Ionescu' });
    assert.equal(r.status, 201);
    assert.equal(r.body.trimis, false, 'fără Brevo: doar linkul');
    const token = r.body.link.split('/invitatie/')[1];
    assert.equal((await api('POST', '/invitatii', { email: 'maria.coleg@exemplu.ro' })).status, 409, 'o singură invitație deschisă');
    r = await api('GET', '/invitatii');
    assert.equal(r.body.invitatii[0].stare, 'trimisa');
    assert.equal(r.body.ramase, 9);

    // colegul, fără cont
    const coleg = client();
    r = await coleg('GET', `/invitatie/${token}`);
    assert.equal(r.body.email, 'maria.coleg@exemplu.ro');
    assert.match(r.body.de_la, /Carmen/);
    assert.equal((await coleg('POST', `/invitatie/${token}`, { nume: 'Maria Ionescu', scoala: 'Școala nr. 5', localitate: 'Brașov', parola: 'scurt', acord: true })).status, 400);
    assert.equal((await coleg('POST', `/invitatie/${token}`, { nume: 'Maria Ionescu', scoala: 'Școala nr. 5', localitate: 'Brașov', parola: 'parola-buna', acord: false })).status, 400);
    assert.equal((await coleg('POST', `/invitatie/${token}`, { nume: 'Maria Ionescu', scoala: 'Școala nr. 5', localitate: 'Brașov', judet: 'Brașov', parola: 'parola-buna', acord: true })).status, 400, 'fără CIF');
    r = await coleg('POST', `/invitatie/${token}`, { nume: 'Maria Ionescu', scoala: 'Școala nr. 5', localitate: 'Brașov', judet: 'Brașov', cif: '4905584', parola: 'parola-buna', acord: true });
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const me = (await coleg('GET', '/auth/me')).body;
    assert.equal(me.user.name, 'Maria Ionescu');
    assert.equal(me.user.acord, true);
    assert.equal(me.orgs[0].role, 'director');
    assert.equal(me.orgs[0].name, 'Școala nr. 5');
    const lic = licenseState(me.orgs[0].id);
    assert.equal(lic.license.plan, 'demo');
    assert.ok(['activa', 'expira_curand'].includes(lic.status));
    // poate crea o clasă în școala nouă
    assert.equal((await coleg('POST', `/orgs/${me.orgs[0].id}/classes`, { grade: 1, letter: 'A' })).status, 201);
    // linkul nu mai merge a doua oară; invitatorul vede „acceptată”
    assert.equal((await client()('GET', `/invitatie/${token}`)).status, 410);
    assert.equal((await api('GET', '/invitatii')).body.invitatii[0].stare, 'acceptata');
    // expirată
    r = await api('POST', '/invitatii', { email: 'altcineva@exemplu.ro' });
    const t2 = r.body.link.split('/invitatie/')[1];
    run("UPDATE invitatii SET expira_la = '2020-01-01' WHERE token = ?", t2);
    assert.equal((await client()('GET', `/invitatie/${t2}`)).status, 410);
    // limita: 10 pe lună
    for (let i = 0; i < 8; i++) assert.equal((await api('POST', '/invitatii', { email: `c${i}@exemplu.ro` })).status, 201);
    assert.equal((await api('POST', '/invitatii', { email: 'prea-multe@exemplu.ro' })).status, 429);
    assert.ok(one("SELECT COUNT(*) AS n FROM activity_log WHERE action = 'școală creată din invitație'").n === 1);
  } finally {
    server.close();
  }
});

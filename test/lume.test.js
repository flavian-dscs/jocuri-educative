'use strict';
// Lumea Cuburilor: insula, salvarea verificată, mina cu întrebări și vizitele la prieteni.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const Lu = require('../server/lume');

test('lumea cuburilor: salvare, mină, vizite', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  process.env.ZI_AZI = '2027-02-10';
  try {
    await p('POST', '/inscriere', { email: 'l@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.deepEqual(d.marime, { X: 24, Y: 16, Z: 24 });
    const b = Buffer.from(d.blocuri, 'base64');
    assert.equal(b.length, 24 * 24 * 16);
    const i = (x, y, z) => x + z * 24 + y * 24 * 24;
    assert.ok(b[i(12, 1, 12)], 'insula are pământ în mijloc');
    assert.equal(b[i(0, 1, 0)], 10, 'apă la margine');
    assert.equal(d.inventar[7], 12, 'scânduri de început');

    // pun 2 scânduri (am 12) și sap un cub de iarbă
    const x = 12;
    const z = 12;
    let top = 15;
    while (!b[i(x, top, z)]) top--;
    b[i(x, top + 1, z)] = 7;
    b[i(x, top + 2, z)] = 7;
    let r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b.toString('base64') });
    assert.equal(r.status, 200);
    assert.equal(r.body.inventar[7], 10);
    // nu poți pune 20 de cuburi de aur pe care nu le ai
    const b2 = Buffer.from(b);
    for (let k = 0; k < 20; k++) b2[i(k, 10, 3)] = 15;
    r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b2.toString('base64') });
    assert.equal(r.status, 400);
    // stratul de jos nu se sapă
    const b3 = Buffer.from(b);
    b3[i(3, 0, 3)] = 0;
    assert.equal((await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b3.toString('base64') })).status, 400);
    // săpatul îți dă cubul înapoi
    const b4 = Buffer.from(b);
    b4[i(x, top + 2, z)] = 0;
    r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b4.toString('base64') });
    assert.equal(r.body.inventar[7], 11);

    // mina
    assert.equal((await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: 0 })).status, 409, 'fără întrebare');
    const q = (await p('GET', `/copii/${ana.id}/lume/intrebare`)).body;
    assert.ok(q.prompt && q.choices.length >= 2);
    assert.equal(q.corect, undefined, 'răspunsul corect nu pleacă la copil');
    const corect = Lu._asteapta.get(ana.id).q.corect;
    r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: corect })).body;
    assert.equal(r.corect, true);
    assert.equal(r.primit.n, 3);
    assert.equal(r.mina.azi, 1);
    await p('GET', `/copii/${ana.id}/lume/intrebare`);
    r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: (Lu._asteapta.get(ana.id).q.corect + 1) % 2 })).body;
    assert.equal(r.corect, false);
    assert.equal(r.primit, null);
    assert.equal(r.serie, 0);
    // a treia corectă la rând aduce aur
    for (let k = 0; k < 3; k++) {
      await p('GET', `/copii/${ana.id}/lume/intrebare`);
      r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: Lu._asteapta.get(ana.id).q.corect })).body;
    }
    assert.equal(r.primit.id, 15, 'aur la 3 la rând');
    // limita pe zi
    run('UPDATE lumi SET mina_n = ? WHERE student_id = ?', Lu.MAX_ZI.gratuit, ana.id);
    assert.equal((await p('GET', `/copii/${ana.id}/lume/intrebare`)).body.gata, true);

    // vizite: doar la prieteni (frații devin prieteni automat dacă părintele trimite cererea)
    assert.equal((await p('GET', `/copii/${ana.id}/lume/vizita/${dan.id}`)).status, 404);
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    const v = (await p('GET', `/copii/${ana.id}/lume/vizita/${dan.id}`)).body;
    assert.equal(v.gazda.first_name, 'Dan');
    assert.equal(v.dat_inima, false);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/vizita/${dan.id}/inima`, {})).body.inimi, 1);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/vizita/${dan.id}/inima`, {})).body.inimi, 1, 'o inimioară pe zi');
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d.prieteni[0].first_name, 'Dan');
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

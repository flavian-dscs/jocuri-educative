'use strict';
// Lecția animată, acasă: efortul se răsplătește, nu viteza. Greșelile reparate la a doua încercare
// (după indiciu) aduc +1 bănuț fiecare, cel mult 3 pe lecție, o dată pe zi pentru aceeași lecție.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const LA = require('../server/lectii-animate');

test('lecția animată: bănuți pentru greșelile reparate (reparate)', async () => {
  ensureSuperadmin();
  await LA.incarca();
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
  try {
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'efort@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil.id;
    const bani = async () => one('SELECT coins FROM students WHERE id = ?', id).coins;
    const [l1, l2] = LA.toate().filter((l) => l.clasa === 3 && !l.baza).map((l) => l.id);

    // valori greșite: refuzate
    assert.equal((await p('POST', `/copii/${id}/lectie-animata/${l1}/gata`, { corecte: 5, total: 8, reparate: -1 })).status, 400);
    assert.equal((await p('POST', `/copii/${id}/lectie-animata/${l1}/gata`, { corecte: 5, total: 8, reparate: 'mult' })).status, 400);

    // fără greșeli reparate: nimic în plus (rezultatul obișnuit, fără câmpul nou, merge ca înainte)
    let inainte = await bani();
    let r = await p('POST', `/copii/${id}/lectie-animata/${l1}/gata`, { corecte: 5, total: 8, sec: 200 });
    assert.equal(r.status, 200);
    assert.equal(r.body.efort, 0);
    assert.equal(r.body.trecuta, null, 'pragul 8 din 10 e doar la pregătitoare');
    assert.equal(await bani(), inainte + r.body.banuti);

    // 5 greșeli reparate: doar 3 bănuți (plafonul pe lecție)
    inainte = await bani();
    r = await p('POST', `/copii/${id}/lectie-animata/${l1}/gata`, { corecte: 7, total: 8, sec: 200, reparate: 5 });
    assert.equal(r.body.repetata, true);
    assert.equal(r.body.efort, 3);
    assert.equal(await bani(), inainte + 3);

    // aceeași lecție, aceeași zi: nu se mai dau (o dată pe zi pe lecție)
    inainte = await bani();
    r = await p('POST', `/copii/${id}/lectie-animata/${l1}/gata`, { corecte: 8, total: 8, reparate: 2 });
    assert.equal(r.body.efort, 0);
    assert.equal(await bani(), inainte);

    // altă lecție: 2 reparate → 2 bănuți (plus răsplata obișnuită a lecției, neschimbată)
    inainte = await bani();
    r = await p('POST', `/copii/${id}/lectie-animata/${l2}/gata`, { corecte: 6, total: 8, sec: 1, reparate: 2 });
    assert.equal(r.body.efort, 2);
    assert.equal(await bani(), inainte + r.body.banuti + 2);
    // viteza nu se răsplătește: același rezultat, oricât de repede
    assert.equal(r.body.stele, 2);
  } finally {
    server.close();
  }
});

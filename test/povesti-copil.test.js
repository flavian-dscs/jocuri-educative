'use strict';
// Poveștile citite acasă și „Scriem”: steluțe după răspunsuri, bănuți doar pentru steluțele noi (cu plafon pe zi),
// poveștile de noapte bună doar se țin minte; vocile povestitorilor se cer ca și vocea lui Kooli.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ELEVENLABS_API_KEY;

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const K = require('../server/kooli');

test('povești: steluțe, bănuți cu plafon, noapte bună, Scriem', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : null };
  };
  try {
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    const bani = () => one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    const b0 = bani();

    assert.equal((await p('POST', `/copii/${ana.id}/povesti`, { poveste: '../x' })).status, 400);
    // 2 din 3 → 2 steluțe → 6 bănuți; din nou 3 din 3 → doar steluța nouă (3 bănuți)
    let r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'c1u01', corecte: 2, total: 3 })).body;
    assert.equal(r.stele, 2);
    assert.equal(r.banuti, 6);
    assert.ok(r.xp > 0);
    r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'c1u01', corecte: 3, total: 3 })).body;
    assert.equal(r.stele, 3);
    assert.equal(r.banuti, 3);
    r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'c1u01', corecte: 3, total: 3 })).body;
    assert.equal(r.banuti, 0, 'aceeași carte nu mai dă bănuți');
    // niciun răspuns corect: fără steluță, fără bănuți; corecte nu poate trece de total
    r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'c1u02', corecte: 0, total: 3 })).body;
    assert.equal(r.stele, 0);
    assert.equal(r.banuti, 0);
    r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'c1u03', corecte: 99, total: 3 })).body;
    assert.equal(r.stele, 3);
    // plafonul zilei: 30 de bănuți din povești
    for (let i = 4; i < 12; i++) await p('POST', `/copii/${ana.id}/povesti`, { poveste: `c1u0${i}x`, corecte: 3, total: 3 });
    const st = (await p('GET', `/copii/${ana.id}/povesti`)).body;
    assert.equal(st.azi.banuti, 30);
    assert.equal(bani() - b0, 30);
    assert.equal(st.carti.c1u01.stele, 3);
    // noapte bună: se ține minte, fără bănuți
    r = (await p('POST', `/copii/${ana.id}/povesti`, { poveste: 'n01', fel: 'noapte' })).body;
    assert.equal(r.banuti, 0);
    assert.equal((await p('GET', `/copii/${ana.id}/povesti`)).body.noapte.n01, 1);

    // Scriem: o literă bine scrisă dă un bănuț prima dată
    const b1 = bani();
    assert.equal((await p('POST', `/copii/${ana.id}/scriem`, { set: 'mari', litera: '<b>' })).status, 400);
    r = (await p('POST', `/copii/${ana.id}/scriem`, { set: 'mari', litera: 'Ș', scor: 1 })).body;
    assert.equal(r.banuti, 0);
    r = (await p('POST', `/copii/${ana.id}/scriem`, { set: 'mari', litera: 'Ș', scor: 3 })).body;
    assert.equal(r.banuti, 1);
    r = (await p('POST', `/copii/${ana.id}/scriem`, { set: 'mari', litera: 'Ș', scor: 3 })).body;
    assert.equal(r.banuti, 0);
    assert.equal(bani() - b1, 1);

    // raportul părintelui
    await p('PUT', '/pin', { pin: '1234' });
    const rap = (await p('GET', `/copii/${ana.id}/raport`)).body;
    assert.ok(rap.povesti.citite >= 10);
    assert.equal(rap.povesti.noapte, 1);

    // vocile povestitorilor: fără cheie → 503 (aplicația arată textul, fără vocea dispozitivului)
    assert.equal((await p('GET', `/copii/${ana.id}/voce.mp3?v=P&t=Bun%C4%83`)).status, 503);
    assert.ok(K.VOCI.P.id && K.VOCI.B.id && K.VOCI.P.setari.speed < 1);
  } finally {
    server.close();
  }
});

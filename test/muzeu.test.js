'use strict';
// 🏛️ Muzeul meu: sala dinozaurilor, exponatul intră în vitrină după întrebări (bănuți o singură dată), abțibildul primului exponat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');

test('datele dinozaurilor: câmpuri complete și valori cu sens', () => {
  const lista = require('../server/muzeu').exponate('dinozauri');
  assert.ok(lista.length >= 30);
  assert.equal(new Set(lista.map((x) => x.id)).size, lista.length);
  for (const x of lista) {
    assert.ok(x.nume && x.nume_scurt && x.inseamna && x.arma && x.superputere, x.id);
    assert.ok(['carnivor', 'ierbivor', 'omnivor', 'piscivor'].includes(x.hrana), x.id);
    assert.ok(x.mil_ani[0] >= x.mil_ani[1] && x.lungime_m > 0 && x.fapte.length >= 4, x.id);
    assert.ok(!/[şţŞŢ]/.test(JSON.stringify(x)), `${x.id}: fără sedilă`);
  }
});

test('muzeul: vitrina, bănuții la prima vizită, abțibildul', async () => {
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
  try {
    await p('POST', '/inscriere', { email: 'muzeu@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Dan', grade: 0, gender: 'M' })).body.copil;
    let st = (await p('GET', `/copii/${c.id}/muzeu`)).body;
    assert.equal(st.sali[0].id, 'dinozauri');
    assert.equal(st.sali[0].vazute, 0);
    assert.equal((await p('POST', `/copii/${c.id}/muzeu/dinozauri/unicorn`, { corecte: 5, total: 5 })).status, 404);
    assert.equal((await p('POST', `/copii/${c.id}/muzeu/acvariu/t-rex`, { corecte: 5, total: 5 })).status, 404);
    // prea puține răspunsuri bune: nu intră în vitrină
    let r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 1, total: 5, sec: 40 })).body;
    assert.equal(r.stele, 0);
    assert.equal(r.vazute, 0);
    const bani = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 4, total: 5, sec: 40 })).body;
    assert.equal(r.nou, true);
    assert.equal(r.stele, 2);
    assert.equal(r.banuti, 5);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'muzeu-1'));
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + 5);
    r = (await p('POST', `/copii/${c.id}/muzeu/dinozauri/t-rex`, { corecte: 5, total: 5 })).body;
    assert.equal(r.nou, false);
    assert.equal(r.banuti, 0, 'bănuții doar prima dată');
    st = (await p('GET', `/copii/${c.id}/muzeu`)).body;
    assert.deepEqual(st.sali[0].vitrina, { 't-rex': 3 }, 'cel mai bun rezultat');

    // 🃏 Duelul uriașilor: un joc pierdut nu dă nimic; câștigatele dau bănuți de cel mult 3 ori pe zi
    r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: false, sec: 60 })).body;
    assert.deepEqual([r.jucate, r.castigate, r.banuti], [1, 0, 0]);
    const b0 = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: true, sec: 60 })).body;
    assert.equal(r.banuti, 3);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'muzeu-duel-1'), 'abțibildul primului duel câștigat');
    for (let i = 0; i < 3; i++) r = (await p('POST', `/copii/${c.id}/muzeu/duel`, { castigat: true })).body;
    assert.equal(r.banuti, 0, 'al patrulea câștig din zi nu mai dă bănuți');
    assert.deepEqual([r.jucate, r.castigate], [5, 4]);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, b0 + 9);
  } finally {
    server.close();
  }
});

'use strict';
// Timpul câștigat cu întrebări: îl pornește doar părintele (pragul 3/4/5 din 5, minutele, de câte ori pe zi);
// răspunsurile se verifică pe server și minutele câștigate se adună la limita zilei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');

test('timp în plus câștigat cu întrebări, ales de părinte', async () => {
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
    await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    await p('PUT', '/pin', { pin: '1234' });

    // implicit oprit: copilul nu poate câștiga timp
    const st0 = (await p('GET', `/copii/${ana.id}/timp-bonus`)).body;
    assert.equal(st0.activ, false);
    assert.equal(st0.poate, false);
    assert.equal((await p('POST', `/copii/${ana.id}/timp-bonus`, {})).status, 403);

    // părintele: limită de 10 minute, timp câștigat pornit, 4 din 5, 5 minute, o dată pe zi
    const set0 = (await p('GET', `/copii/${ana.id}/setari`)).body;
    assert.deepEqual(set0.bonus.praguri, [3, 4, 5]);
    assert.equal((await p('PUT', `/copii/${ana.id}/setari`, { bonus_prag: 7 })).status, 400, 'doar 3, 4 sau 5');
    const put = await p('PUT', `/copii/${ana.id}/setari`, { limita_min: 10, bonus: 1, bonus_prag: 4, bonus_min: 5, bonus_seturi: 1 });
    assert.equal(put.status, 200);
    assert.deepEqual(put.body.bonus, { activ: true, prag: 4, minute: 5, seturi: 1 });

    // fără zona părintelui, copilul nu-și poate schimba singur setările
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('PUT', `/copii/${ana.id}/setari`, { bonus_prag: 3 })).status, 403);

    // timpul s-a terminat
    one('SELECT 1 AS x'); // baza e deja pornită
    require('../server/familie').adaugaTimp(ana.id, 600);
    let st = (await p('GET', `/copii/${ana.id}/timp-bonus`)).body;
    assert.equal(st.ramas, 0);
    assert.equal(st.poate, true);

    // primul set: greșit peste tot
    const s1 = (await p('POST', `/copii/${ana.id}/timp-bonus`, {})).body;
    assert.ok(s1.intrebari.length >= 3);
    assert.ok(s1.intrebari.every((q) => !('corect' in q)), 'telefonul nu primește răspunsurile');
    const date1 = JSON.parse(one('SELECT intrebari FROM timp_bonus WHERE id = ?', s1.id).intrebari);
    const r1 = (await p('POST', `/copii/${ana.id}/timp-bonus/${s1.id}`, { raspunsuri: date1.map((q) => (q.corect + 1) % q.choices.length) })).body;
    assert.equal(r1.corecte, 0);
    assert.equal(r1.trecut, false);
    assert.equal(r1.ramas, 0);
    assert.equal((await p('POST', `/copii/${ana.id}/timp-bonus/${s1.id}`, { raspunsuri: [] })).status, 409, 'o singură dată');

    // al doilea set: toate corecte → +5 minute
    const s2 = (await p('POST', `/copii/${ana.id}/timp-bonus`, {})).body;
    const date2 = JSON.parse(one('SELECT intrebari FROM timp_bonus WHERE id = ?', s2.id).intrebari);
    const r2 = (await p('POST', `/copii/${ana.id}/timp-bonus/${s2.id}`, { raspunsuri: date2.map((q) => q.corect) })).body;
    assert.equal(r2.trecut, true);
    assert.equal(r2.minute, 5);
    assert.equal(r2.ramas, 300);
    assert.equal(r2.stare.poate, false, 'doar o dată pe zi');
    assert.equal((await p('POST', `/copii/${ana.id}/timp-bonus`, {})).status, 429);

    // istoricul pentru părinte
    await p('POST', '/pin/verifica', { pin: '1234' });
    const ist = (await p('GET', `/copii/${ana.id}/setari`)).body.bonus.istoric;
    assert.equal(ist[0].incercari, 2);
    assert.equal(ist[0].castigate, 1);
    assert.equal(ist[0].minute, 5);
  } finally {
    server.close();
  }
});

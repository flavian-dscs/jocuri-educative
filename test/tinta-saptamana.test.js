'use strict';
// Ținta săptămânii (în locul seriei de zile la rând): 3 zile active pe săptămână (luni–duminică),
// săptămânile reușite se adună și nu scad; jocurile unui copil Premium marchează ziua fără să intre în limită.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const F = require('../server/familie');

test('zileSaptamana și saptamaniReusite: nu se pierde nimic dacă lipsește o zi', () => {
  const parinte = Number(run("INSERT INTO parents (email) VALUES ('tinta@ex.ro')").lastInsertRowid);
  const s = F.copilNou(parinte, { first_name: 'Tudor', grade: 2, gender: 'M' });
  const zi = (z) => (process.env.ZI_AZI = z);
  try {
    zi('2027-01-13'); // miercuri
    assert.equal(F.zileSaptamana(s.id), 0);
    assert.equal(F.saptamaniReusite(s.id), 0);
    assert.deepEqual(F.tintaSaptamana(s.id), { zile: 0, tinta: 3, reusite: 0 });
    // săptămâna trecută: luni, miercuri, duminică (cu goluri) = o săptămână reușită
    for (const d of ['2027-01-04', '2027-01-06', '2027-01-10']) run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 60)', s.id, d);
    // acum două săptămâni: doar 2 zile = nereușită (dar nu strică nimic)
    for (const d of ['2026-12-28', '2026-12-29']) run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 60)', s.id, d);
    // o zi cu 0 secunde nu contează
    run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 0)', s.id, '2027-01-11');
    assert.equal(F.zileSaptamana(s.id), 0);
    assert.equal(F.saptamaniReusite(s.id), 1);
    // săptămâna aceasta: luni (timp) și azi (doar jocuri, marcat separat)
    run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 30)', s.id, '2027-01-12');
    F.ziActiva(s.id);
    F.ziActiva(s.id); // de două ori în aceeași zi: tot o zi
    assert.equal(F.zileSaptamana(s.id), 2);
    assert.deepEqual(F.gratuit(s.id), { zile: 2, trebuie: 3, folosita: false, poate: false });
    // vineri: a treia zi → ținta atinsă, încă o săptămână reușită, fișa gratuită se deschide
    zi('2027-01-15');
    run('INSERT INTO timp_zi (student_id, day, sec) VALUES (?, ?, 45)', s.id, '2027-01-15');
    assert.deepEqual(F.tintaSaptamana(s.id), { zile: 3, tinta: 3, reusite: 2 });
    assert.equal(F.gratuit(s.id).poate, true);
    // săptămâna următoare începe de la 0, dar săptămânile reușite rămân
    zi('2027-01-18');
    assert.deepEqual(F.tintaSaptamana(s.id), { zile: 0, tinta: 3, reusite: 2 });
  } finally {
    delete process.env.ZI_AZI;
  }
});

test('jocurile unui copil Premium marchează ziua activă fără să intre în limită', async () => {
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
    assert.equal((await p('POST', '/inscriere', { email: 'premium-tinta@ex.ro', password: 'parola123', acord: true })).status, 201);
    const c = (await p('POST', '/copii', { first_name: 'Mara', grade: 3, gender: 'F' })).body.copil;
    run("UPDATE parents SET premium_until = '2099-01-01' WHERE email = 'premium-tinta@ex.ro'");
    let d = (await p('GET', `/copii/${c.id}/drum`)).body;
    assert.deepEqual(d.saptamana, { zile: 0, tinta: 3, reusite: 0 });
    await p('POST', `/copii/${c.id}/joc/timp`, { sec: 20 });
    assert.equal(F.timpAzi(c.id), 0, 'Premium fără limită pusă: timpul nu se numără');
    assert.ok(one('SELECT 1 AS x FROM zile_active WHERE student_id = ? AND day = ?', c.id, F.ziRo()), 'dar ziua e activă');
    d = (await p('GET', `/copii/${c.id}/drum`)).body;
    assert.equal(d.saptamana.zile, 1);
    // un puls cu 0 secunde nu marchează nimic
    run('DELETE FROM zile_active WHERE student_id = ?', c.id);
    await p('POST', `/copii/${c.id}/joc/timp`, { sec: 0 });
    assert.equal(F.zileSaptamana(c.id), 0);
  } finally {
    server.close();
  }
});

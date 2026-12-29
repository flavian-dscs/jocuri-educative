'use strict';
// ✏️ Profilul copilului în zona părintelui (testarea v139): corectarea prenumelui, a clasei și a genului,
// scoaterea din cont, prenumele doar cu litere și insignele vechi de câștigător ascunse.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');

test('profilul copilului: schimb, scot, prenume curat, fără insigne de câștigător', async () => {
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
    assert.equal((await p('POST', '/inscriere', { name: 'Dan', email: 'dan@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await p('POST', '/copii', { first_name: '<b>Matei</b>', grade: 2, gender: 'M' })).status, 400, 'doar litere');
    const c = (await p('POST', '/copii', { first_name: 'Matie', grade: 2, gender: 'M' })).body.copil;
    assert.equal(c.din_familie, true);

    let r = await p('PUT', `/copii/${c.id}`, { first_name: 'Matei', grade: 3, gender: 'M' });
    assert.equal(r.status, 200);
    assert.equal(r.body.copil.first_name, 'Matei');
    assert.equal(r.body.copil.grade, 3);
    assert.equal((await p('PUT', `/copii/${c.id}`, { first_name: 'Ma1tei' })).status, 400);

    // insignele vechi „⚔️ A câștigat provocarea …” nu se mai arată; cele 🤝 da
    run("INSERT INTO insigne (student_id, cod, titlu) VALUES (?, 'provocare', '⚔️ A câștigat provocarea cu Ana'), (?, 'tel-comun', '🤝 Țelul atins împreună cu Ana')", c.id, c.id);
    const { pentruCopil } = require('../server/comunitate');
    const ins = pentruCopil(one('SELECT * FROM students WHERE id = ?', c.id), { premium: false }).insigne.map((x) => x.cod);
    assert.deepEqual(ins, ['tel-comun']);

    // scoaterea: cere prenumele scris; copilul făcut aici dispare
    assert.equal((await p('DELETE', `/copii/${c.id}`, { confirmare: 'Ana' })).status, 400);
    assert.equal((await p('DELETE', `/copii/${c.id}`, { confirmare: 'matei' })).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM students WHERE id = ?', c.id).n, 0);
  } finally {
    server.close();
  }
});

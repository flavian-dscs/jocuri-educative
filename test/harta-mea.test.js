'use strict';
// 🧭 Harta mea (părintele): unitățile colorate (verde / galben / albastru / gri) și „Exersează asta”,
// care apare la copil ca „De exersat azi” și dispare după ce exersează.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');

test('harta mea: culori, exersează asta, recomandarea dispare după lecție', async () => {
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
    const ion = (await p('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;
    const d = (await p('GET', `/copii/${ion.id}/drum`)).body;
    const mat = d.materii.find((x) => x.subject === 'matematica');
    const [u0, u1] = mat.unitati;
    for (const l of u0.lectii) run("INSERT INTO drum (student_id, lesson, facuta, at) VALUES (?, ?, 1, datetime('now', '-1 hour'))", ion.id, l.id);

    let h = (await p('GET', `/copii/${ion.id}/harta-mea`)).body;
    let m = h.materii.find((x) => x.subject === 'matematica');
    assert.equal(m.unitati[0].culoare, 'galben', 'lecții fără stele și test nedat');
    assert.match(m.unitati[0].motiv, /testul unității încă nedat/);
    assert.ok(m.unitati[0].de_exersat);
    assert.equal(m.unitati[1].culoare, 'albastru', 'aici învață acum');
    assert.equal(m.unitati[2].culoare, 'gri');

    // un test bun face unitatea verde
    require('../server/test-unitate');
    run("INSERT INTO unitati_copil (student_id, unitate, calificativ, corecte, total) VALUES (?, ?, 'FB', 9, 10)", ion.id, `2|matematica|${u0.titlu}`);
    h = (await p('GET', `/copii/${ion.id}/harta-mea`)).body;
    m = h.materii.find((x) => x.subject === 'matematica');
    assert.equal(m.unitati[0].culoare, 'verde');
    assert.equal(m.verde, 1);
    run('DELETE FROM unitati_copil WHERE student_id = ?', ion.id);

    // „Exersează asta”: nu pe o unitate neîncepută
    assert.equal((await p('POST', `/copii/${ion.id}/exerseaza`, { materie: 'matematica', unitate: mat.unitati[2].titlu })).status, 400);
    h = (await p('POST', `/copii/${ion.id}/exerseaza`, { materie: 'matematica', unitate: u0.titlu })).body;
    assert.equal(h.materii.find((x) => x.subject === 'matematica').unitati[0].recomandata, true);
    let ex = (await p('GET', `/copii/${ion.id}/drum`)).body.exerseaza;
    assert.equal(ex.unitate, u0.titlu);
    assert.ok(u0.lectii.some((l) => l.id === ex.lectie), 'o lecție din unitate');

    // copilul reia o lecție din unitate: recomandarea dispare
    run("UPDATE drum SET at = datetime('now', '+1 minute') WHERE student_id = ? AND lesson = ?", ion.id, ex.lectie);
    ex = (await p('GET', `/copii/${ion.id}/drum`)).body.exerseaza;
    assert.equal(ex, null);

    // părintele poate anula
    await p('POST', `/copii/${ion.id}/exerseaza`, { materie: 'matematica', unitate: u0.titlu });
    h = (await p('POST', `/copii/${ion.id}/exerseaza`, { materie: '', unitate: '' })).body;
    assert.equal(h.recomandare, null);
    void u1;

    // cu PIN, harta e doar în zona părintelui
    await p('PUT', '/pin', { pin: '1234' });
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('GET', `/copii/${ion.id}/harta-mea`)).status, 403);
  } finally {
    server.close();
  }
});

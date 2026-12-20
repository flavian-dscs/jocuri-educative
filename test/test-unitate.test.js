'use strict';
// 🎓 Testul unității (acasă): se deschide după ultima lecție a unității, 10 întrebări, calificativ,
// diplomă și chei pentru cufăr; un calificativ mai bun dă diferența; cel mult 3 încercări pe zi.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const TU = require('../server/test-unitate');

test('calificativele', () => {
  assert.equal(TU.calificativ(4), null);
  assert.equal(TU.calificativ(5).id, 'S');
  assert.equal(TU.calificativ(7).id, 'B');
  assert.equal(TU.calificativ(9).id, 'FB');
  assert.equal(TU.calificativ(10).id, 'FB');
  assert.equal(TU.calificativ(5, 6).id, 'B', 'pragurile se socotesc la câte întrebări au fost');
});

test('testul unității: deschidere, calificativ, diplomă, chei, încercări', async () => {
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
  // răspunde cu exact `bune` răspunsuri corecte
  const raspunde = async (id, t, bune) => {
    const q = JSON.parse(one('SELECT intrebari FROM test_unitate WHERE id = ?', t.id).intrebari);
    const r = q.map((x, i) => (i < bune ? x.corect : (x.corect + 1) % x.choices.length));
    return p('POST', `/copii/${id}/test-unitate/${t.id}`, { raspunsuri: r });
  };
  try {
    await p('POST', '/inscriere', { email: 'tata@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const m = d.materii.find((x) => x.subject === 'matematica') || d.materii[0];
    const u = m.unitati[0];
    assert.equal(u.test.deschis, false, 'închis până la ultima lecție');
    assert.equal((await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: u.titlu })).status, 403);
    assert.equal((await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: 'nu există' })).status, 404);

    for (const l of u.lectii) run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', ana.id, l.id);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    const u2 = d.materii.find((x) => x.subject === m.subject).unitati;
    assert.equal(u2[0].test.deschis, true);
    assert.equal(u2[1].test.deschis, false);
    const cheiInainte = (await p('GET', `/copii/${ana.id}/cufar`)).body.chei.castigate;
    const bani = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;

    // 1) 7 corecte: Bine → diplomă, bănuți, o cheie
    let t = (await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: u.titlu })).body;
    assert.ok(t.intrebari.length >= 5 && t.intrebari.length <= 10, `${t.intrebari.length} întrebări`);
    assert.equal(t.intrebari[0].corect, undefined, 'răspunsul corect rămâne pe server');
    const n = t.intrebari.length;
    let r = (await raspunde(ana.id, t, Math.ceil(0.7 * n))).body;
    assert.equal(r.calificativ.id, 'B');
    assert.equal(r.premiu.nou, true);
    assert.equal(r.premiu.chei, 1);
    assert.ok(r.premiu.diploma);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani + 10);
    assert.equal((await p('GET', `/copii/${ana.id}/cufar`)).body.chei.castigate, cheiInainte + 1);
    const dip = (await p('GET', `/copii/${ana.id}/diploma-unitate/${r.premiu.diploma}`)).body;
    assert.match(dip.text, /„Bine”/);
    assert.equal(dip.unitate, u.titlu);

    // 2) mai slab: nimic în plus, rămâne Bine
    t = (await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: u.titlu })).body;
    r = (await raspunde(ana.id, t, 2)).body;
    assert.equal(r.calificativ, null);
    assert.equal(r.premiu, null);
    assert.equal(r.cel_mai_bun.id, 'B');
    assert.ok(r.de_reluat.length > 0, 'arată lecțiile de reluat');

    // 3) Foarte bine: diferența (10 bănuți, o cheie) și aceeași diplomă, actualizată
    t = (await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: u.titlu })).body;
    r = (await raspunde(ana.id, t, n)).body;
    assert.equal(r.calificativ.id, 'FB');
    assert.equal(r.premiu.imbunatatit, true);
    assert.equal(r.premiu.chei, 1);
    assert.equal(r.premiu.banuti, 10);
    assert.equal(r.premiu.diploma, dip.id, 'aceeași diplomă');
    assert.match((await p('GET', `/copii/${ana.id}/diploma-unitate/${dip.id}`)).body.text, /Foarte bine/);
    assert.equal((await p('GET', `/copii/${ana.id}/cufar`)).body.chei.castigate, cheiInainte + 2);
    assert.equal(one("SELECT COUNT(*) AS n FROM diplomas WHERE student_id = ? AND key LIKE 'test-unitate:%'", ana.id).n, 1);

    // tot corect: nu mai are rost alt test
    assert.equal((await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: u.titlu })).status, 409);
    d = (await p('GET', `/copii/${ana.id}/drum`)).body;
    assert.equal(d.materii.find((x) => x.subject === m.subject).unitati[0].test.calificativ.id, 'FB');

    // 3 încercări pe zi (pe altă unitate)
    const v = u2[1];
    for (const l of v.lectii) run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', ana.id, l.id);
    for (let i = 0; i < 3; i++) {
      t = (await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: v.titlu })).body;
      await raspunde(ana.id, t, 0);
    }
    assert.equal((await p('POST', `/copii/${ana.id}/test-unitate`, { materie: m.subject, unitate: v.titlu })).status, 429);

    // altcineva nu vede diploma
    assert.equal((await p('GET', `/copii/${ana.id}/diploma-unitate/999999`)).status, 404);
    // părintele vede calificativele în raport
    await p('PUT', '/pin', { pin: '1234' });
    const rap = (await p('GET', `/copii/${ana.id}/raport`)).body;
    assert.equal(rap.unitati?.[0]?.calificativ?.id, 'FB');
  } finally {
    server.close();
  }
});

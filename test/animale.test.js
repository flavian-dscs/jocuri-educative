'use strict';
// Animăluțele mele: oul se clocește din lecții (sau se cumpără), animăluțul crește din întrebări verificate pe server.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const A = require('../server/animale');

test('animăluțele mele', async () => {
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
  process.env.ZI_AZI = '2027-03-03';
  try {
    await p('POST', '/inscriere', { email: 'a@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/animale`)).body;
    assert.equal(d.animale.length, 0);
    assert.equal(d.album.length, A.SPECII.length);
    assert.ok(d.album.every((x) => !x.are && x.nume !== '???'), 'copilul vede toate animăluțele, ca să aleagă');
    assert.ok(!d.album.some((x) => ['rar', 'legendar'].includes(x.raritate)), 'fără rar / legendar');
    // cele speciale se deblochează precis, după lecții; la început se pot alege doar cele obișnuite
    assert.deepEqual(d.album.filter((x) => x.raritate === 'special').map((x) => x.dupa), [10, 20, 30]);
    assert.deepEqual(d.disponibile, A.SPECII.filter((x) => !x.dupa).map((x) => x.id));
    assert.deepEqual(d.ou, { caldura: 0, necesar: A.OU.gratuit, gata: false });
    assert.equal((await p('POST', `/copii/${ana.id}/animale/clocire`, {})).status, 409, 'oul nu e gata');

    // lecțiile noi încălzesc oul
    for (let k = 0; k < A.OU.gratuit; k++) A.caldura({ id: ana.id });
    d = (await p('GET', `/copii/${ana.id}/animale`)).body;
    assert.equal(d.ou.gata, true);
    // copilul alege ce animăluț clocește: nu poate alege unul special încă blocat
    assert.equal((await p('POST', `/copii/${ana.id}/animale/clocire`, { specie: 'dragon' })).status, 400);
    assert.equal(one('SELECT ou_caldura FROM students WHERE id = ?', ana.id).ou_caldura, A.OU.gratuit, 'oul rămâne cald');
    let r = (await p('POST', `/copii/${ana.id}/animale/clocire`, { specie: 'panda' })).body;
    assert.ok(r.animal.id && r.nou);
    assert.equal(r.animal.specie, 'panda');
    assert.equal(r.animal.etapa, 1);
    assert.equal(r.animal.ales, true, 'primul animăluț devine însoțitor');
    assert.equal(one('SELECT ou_caldura FROM students WHERE id = ?', ana.id).ou_caldura, 0);
    const primul = r.animal;

    // ou cumpărat cu bănuți
    assert.equal((await p('POST', `/copii/${ana.id}/animale/clocire`, { cumpara: true })).status, 400, 'fără bănuți');
    run('UPDATE students SET coins = 35 WHERE id = ?', ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/animale/clocire`, { cumpara: true, specie: 'panda' })).status, 400, 'pe cel pe care îl are nu-l mai alege');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, 35, 'nu se plătește degeaba');
    r = (await p('POST', `/copii/${ana.id}/animale/clocire`, { cumpara: true })).body;
    assert.equal(r.bani, 35 - A.PRET_OU);
    assert.equal(r.animal.specie, A.SPECII[0].id, 'fără alegere: următorul din album, în ordine');
    assert.equal(r.animal.ales, false);
    d = (await p('GET', `/copii/${ana.id}/animale`)).body;
    assert.equal(d.animale.length, 2);
    assert.deepEqual(d.album.filter((x) => x.are).map((x) => x.id).sort(), ['panda', A.SPECII[0].id].sort());
    assert.ok(!d.disponibile.includes('panda'));
    // după 10 lecții terminate se deblochează primul animăluț special (fără noroc)
    for (let k = 0; k < 10; k++) run('INSERT INTO drum (student_id, lesson, facuta) VALUES (?, ?, 1)', ana.id, `test-lectia-${k}`);
    d = (await p('GET', `/copii/${ana.id}/animale`)).body;
    assert.equal(d.lectii, 10);
    assert.ok(d.disponibile.includes('dragon') && !d.disponibile.includes('unicorn'));
    assert.equal((await p('POST', `/copii/${ana.id}/animale/${r.animal.id}/alege`, {})).status, 200);
    d = (await p('GET', `/copii/${ana.id}/animale`)).body;
    assert.equal(d.animale.find((a) => a.id === r.animal.id).ales, true);
    await p('POST', `/copii/${ana.id}/animale/${primul.id}/alege`, {});

    // hrănire: răspunsul se verifică pe server
    assert.equal((await p('POST', `/copii/${ana.id}/animale/${primul.id}/raspuns`, { ales: 0 })).status, 409, 'întâi întrebarea');
    let q = (await p('GET', `/copii/${ana.id}/animale/${primul.id}/intrebare`)).body;
    assert.ok(q.prompt && q.choices.length >= 2 && q.corect === undefined, 'răspunsul corect nu pleacă la copil');
    let z = A._asteapta.get(ana.id).q;
    r = (await p('POST', `/copii/${ana.id}/animale/${primul.id}/raspuns`, { ales: (z.corect + 1) % z.choices.length })).body;
    assert.equal(r.corect, false);
    assert.equal(r.animal.xp, 5);
    await p('GET', `/copii/${ana.id}/animale/${primul.id}/intrebare`);
    z = A._asteapta.get(ana.id).q;
    r = (await p('POST', `/copii/${ana.id}/animale/${primul.id}/raspuns`, { ales: z.corect })).body;
    assert.equal(r.corect, true);
    assert.equal(r.animal.xp, 25);
    assert.equal(r.hrana.azi, 2);

    // evoluție
    run('UPDATE animale SET xp = ? WHERE id = ?', A.PRAG[1] - 10, primul.id);
    await p('GET', `/copii/${ana.id}/animale/${primul.id}/intrebare`);
    r = (await p('POST', `/copii/${ana.id}/animale/${primul.id}/raspuns`, { ales: A._asteapta.get(ana.id).q.corect })).body;
    assert.equal(r.evoluat, true);
    assert.equal(r.animal.etapa, 2);

    // limita zilnică de hrană
    run('UPDATE students SET hrana_n = ? WHERE id = ?', A.HRANA_ZI.gratuit, ana.id);
    q = (await p('GET', `/copii/${ana.id}/animale/${primul.id}/intrebare`)).body;
    assert.equal(q.satul, true);
    process.env.ZI_AZI = '2027-03-04';
    q = (await p('GET', `/copii/${ana.id}/animale/${primul.id}/intrebare`)).body;
    assert.ok(q.prompt, 'a doua zi poate mânca din nou');

    // gustări cumpărate cu bănuți: cresc animăluțul, cel mult GUSTARI_ZI pe zi
    const xp0 = one('SELECT xp FROM animale WHERE id = ?', primul.id).xp;
    run('UPDATE students SET coins = 4 WHERE id = ?', ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/animale/${primul.id}/gustare`, { gustare: 'biscuit' })).status, 402, 'nu ajung bănuții');
    assert.equal((await p('POST', `/copii/${ana.id}/animale/${primul.id}/gustare`, { gustare: 'nu-exista' })).status, 404);
    let g = (await p('POST', `/copii/${ana.id}/animale/${primul.id}/gustare`, { gustare: 'mar' })).body;
    assert.equal(g.bani, 2);
    assert.equal(g.animal.xp, xp0 + 10);
    assert.deepEqual(g.gustari, { azi: 1, max: A.GUSTARI_ZI });
    run('UPDATE students SET coins = 100 WHERE id = ?', ana.id);
    for (let k = 1; k < A.GUSTARI_ZI; k++) await p('POST', `/copii/${ana.id}/animale/${primul.id}/gustare`, { gustare: 'mar' });
    assert.equal((await p('POST', `/copii/${ana.id}/animale/${primul.id}/gustare`, { gustare: 'mar' })).status, 429, 'destule gustări pe azi');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, 100 - 2 * (A.GUSTARI_ZI - 1), 'gustarea refuzată nu ia bănuți');
    assert.equal((await p('GET', `/copii/${ana.id}/animale`)).body.gustari.azi, A.GUSTARI_ZI);

    // însoțitorul apare pe insulă și pe traseu
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.eu.animal, r.animal.emoji);
    assert.equal((await p('GET', `/copii/${ana.id}/traseu`)).body.eu.animal, r.animal.emoji);

    // alt copil nu are acces
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;
    assert.equal((await p('POST', `/copii/${dan.id}/animale/${primul.id}/alege`, {})).status, 404);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

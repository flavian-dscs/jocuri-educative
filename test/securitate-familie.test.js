'use strict';
// Aplicația pentru familii: limitele care apără serverul și copiii (picturi, PIN, coduri de prieten,
// reluarea aceleiași lecții, chei ciudate ca „__proto__”).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const D = require('../server/routes/desene');

const JPEG = (n = 1024) => 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), Buffer.alloc(n, 7)]).toString('base64');

test('familie: limitele de siguranță', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const t = await res.text();
      let b;
      try { b = JSON.parse(t); } catch { b = t; }
      return { status: res.status, body: b };
    };
  };
  const mama = sesiune();
  const tata = sesiune();
  try {
    await mama('POST', '/inscriere', { email: 'sig@ex.ro', password: 'parola123', acord: true });
    await mama('PUT', '/pin', { pin: '1234' });
    const ana = (await mama('POST', '/copii', { first_name: 'Ana', grade: 3, gender: 'F' })).body.copil;

    // 🎨 picturile: doar imagini adevărate (după primii octeți) și cu plafon pe zi
    const html = 'data:image/png;base64,' + Buffer.from('<html><script>alert(1)</script></html>').toString('base64');
    assert.equal((await mama('POST', `/copii/${ana.id}/desene`, { imagine: html })).status, 400, 'nu e PNG, chiar dacă scrie „image/png”');
    let r = await mama('POST', `/copii/${ana.id}/desene`, { imagine: JPEG(), zone_total: 10, zone_pictate: 10, sec: 60 });
    assert.equal(r.status, 201);
    run("INSERT INTO student_desene (student_id, desen, titlu, imagine) SELECT ?, 'x', 'x', x'00' FROM (WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < ?) SELECT i FROM n)", ana.id, D.LOC.copil_zi);
    r = await mama('POST', `/copii/${ana.id}/desene`, { imagine: JPEG() });
    assert.equal(r.status, 429);
    assert.match(r.body.error, /Ai pictat foarte mult azi/);

    // 🔒 PIN-ul: 8 greșeli → pauză, și pauza nu se poate „șterge” cu multe alte încercări
    await mama('POST', '/pin/inchide', {});
    for (let i = 0; i < 8; i++) assert.equal((await mama('POST', '/pin/verifica', { pin: '0000' })).status, 401);
    assert.equal((await mama('POST', '/pin/verifica', { pin: '1234' })).status, 429, 'nici PIN-ul bun nu merge în pauză');
    for (let i = 0; i < 30; i++) await tata('POST', '/login', { email: `nimeni${i}@ex.ro`, password: 'gresita1' });
    assert.equal((await mama('POST', '/pin/verifica', { pin: '1234' })).status, 429, 'încercările altora nu ridică pauza');
    run("DELETE FROM incercari_gresite WHERE cheie LIKE 'pin|%'");
    assert.equal((await mama('POST', '/pin/verifica', { pin: '1234' })).status, 200);

    // 👫 codurile de prieten: 6 cifre, iar până la aprobare aflăm doar prenumele
    await tata('POST', '/inscriere', { email: 'sig2@ex.ro', password: 'parola123', acord: true });
    const dan = (await tata('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    const cod = (await tata('GET', '/prieteni')).body.copii[0].cod;
    assert.match(cod, /^DAN-\d{6}$/);
    r = await mama('POST', '/prieteni/cerere', { copil: ana.id, cod });
    assert.equal(r.status, 201);
    assert.deepEqual(r.body.copil, { first_name: 'Dan' });
    // ghicitul codurilor: după 6 coduri greșite pe oră, pauză
    for (let i = 0; i < 6; i++) assert.equal((await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: `DAN-${100000 + i}` })).status, 400);
    assert.equal((await mama('POST', '/prieteni/cerere', { copil: ana.id, cod: 'DAN-100099' })).status, 429);

    // 🔁 aceeași lecție, reluată: steluțele promisiunii doar o dată pe zi
    await mama('PUT', `/copii/${ana.id}/promisiune`, { premiu: 'o carte', tinta: 30, emoji: '📚' });
    const d = (await mama('GET', `/copii/${ana.id}/drum`)).body;
    const l = d.materii.find((m) => m.subject === 'matematica').unitati[0].lectii[0];
    const rasp = Array.from({ length: 10 }, (_, k) => ({ subject: 'matematica', topic: 't', lesson: l.id, prompt: `${l.id} întrebarea ${k}`, answer: 'a', correct: true }));
    r = (await mama('POST', `/copii/${ana.id}/lectie/${l.id}/gata`, { answers: rasp, sec: 60 })).body;
    assert.equal(r.reusita, true);
    assert.ok(r.stelute > 0);
    const xp1 = r.xp;
    for (let i = 0; i < 3; i++) r = (await mama('POST', `/copii/${ana.id}/lectie/${l.id}/gata`, { answers: rasp, sec: 60 })).body;
    assert.equal(r.stelute, 0, 'la reluare, fără steluțe noi azi');
    assert.equal(r.stele_deja, true);
    assert.equal(r.xp, 0, 'după 3 reluări pe zi, fără XP');
    assert.ok(xp1 > 0);

    // 🧩 chei ca „__proto__”: 404/400, nu 500
    assert.equal((await mama('GET', `/copii/${ana.id}/kooli/__proto__.mp3`)).status < 500, true);
    assert.equal((await mama('POST', `/copii/${ana.id}/sah/lectie`, { lectie: '__proto__', raspunsuri: [] })).status, 404);
  } finally {
    server.close();
  }
});

'use strict';
// Kooli în aplicația familiei: turul de la prima intrare se ține minte, „știi să citești?” (și ritmul de citit)
// se salvează pe copil, iar salutul pe nume vine din baza de date (fără cheie ElevenLabs: 404, aplicația
// folosește „Bună, prietene/prietenă!”). Replicile înregistrate există pentru toate cheile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ELEVENLABS_API_KEY;

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const Kooli = require('../server/kooli');

test('Kooli: profilul copilului și salutul pe nume', async () => {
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
    assert.equal((await p('POST', '/inscriere', { name: 'Ioana', email: 'kooli@ex.ro', password: 'parola123', acord: true })).status, 201);
    const id = (await p('POST', '/copii', { first_name: 'Mara', grade: 0, gender: 'F' })).body.copil.id;
    const copil = async () => (await p('GET', '/eu')).body.copii.find((c) => c.id === id);

    // la început: n-a văzut turul, nu știm dacă citește
    assert.deepEqual((await copil()).kooli, { intro: false, citeste: null, cuvinte_min: null });
    // „nu știu să citesc”, apoi turul gata
    let r = await p('POST', `/copii/${id}/kooli`, { citeste: 0 });
    assert.deepEqual(r.body.kooli, { intro: false, citeste: 0, cuvinte_min: null });
    r = await p('POST', `/copii/${id}/kooli`, { intro: true });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 0, cuvinte_min: null });
    // a învățat să citească: proba de citit dă ritmul (limitat la valori rezonabile)
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 1, cuvinte_min: 9999 });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 1, cuvinte_min: 400 });
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 1, cuvinte_min: 38.6 });
    assert.equal(r.body.kooli.cuvinte_min, 39);
    // valori ciudate nu schimbă nimic
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 'da', intro: 'x' });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 1, cuvinte_min: 39 });
    assert.deepEqual((await copil()).kooli, { intro: true, citeste: 1, cuvinte_min: 39 });

    // salutul pe nume: fără cheie și fără înregistrare, 404
    const mp3 = (fel) => fetch(`${root}/api/familie/copii/${id}/kooli/${fel}.mp3`, { headers: { cookie } });
    assert.equal((await mp3('salut')).status, 404);
    assert.equal((await mp3('altceva')).status, 404);
    // înregistrat o dată (pentru oricare copil cu același prenume): îl primim
    run('INSERT INTO voce_nume (text, mp3) VALUES (?, ?)', 'Bună, Mara!', Buffer.alloc(800, 7));
    const s = await mp3('salut');
    assert.equal(s.status, 200);
    assert.equal(s.headers.get('content-type'), 'audio/mpeg');
    assert.equal((await s.arrayBuffer()).byteLength, 800);

    // copilul altui părinte: nu
    cookie = '';
    await p('POST', '/inscriere', { name: 'Alt', email: 'alt@ex.ro', password: 'parola123', acord: true });
    assert.equal((await p('POST', `/copii/${id}/kooli`, { intro: true })).status, 404);
    assert.equal((await mp3('salut')).status, 404);
  } finally {
    server.close();
  }
});

test('Kooli: numele curățat și replicile înregistrate', async () => {
  assert.equal(Kooli.curat('  Ana-Maria <script>1 '), 'Ana-Maria script');
  assert.equal(Kooli.curat('Ștefănuț'), 'Ștefănuț');
  assert.equal(await Kooli.vocePentru('salut', '123'), null);
  const { REPLICI, PROBA_CITIT } = await import('../public/js/kooli-replici.mjs');
  for (const k of Object.keys(REPLICI)) assert.ok(fs.statSync(path.join(__dirname, '../public/audio/kooli', `${k}.mp3`)).size > 2000, k);
  for (const g of [0, 1, 2, 3, 4]) assert.ok(PROBA_CITIT[g].split(' ').length >= 7);
});

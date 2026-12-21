'use strict';
// Kooli în aplicația familiei: turul de la prima intrare se ține minte, „știi să citești?” (și ritmul de citit)
// se salvează pe copil, la fel vocea lui Kooli (băiat / fată), iar salutul pe nume vine din baza de date (fără cheie ElevenLabs: 404, aplicația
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
    assert.deepEqual((await copil()).kooli, { intro: false, citeste: null, cuvinte_min: null, voce: null });
    // „nu știu să citesc”, apoi turul gata
    let r = await p('POST', `/copii/${id}/kooli`, { citeste: 0 });
    assert.deepEqual(r.body.kooli, { intro: false, citeste: 0, cuvinte_min: null, voce: null });
    r = await p('POST', `/copii/${id}/kooli`, { intro: true });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 0, cuvinte_min: null, voce: null });
    // a învățat să citească: proba de citit dă ritmul (limitat la valori rezonabile)
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 1, cuvinte_min: 9999 });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 1, cuvinte_min: 400, voce: null });
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 1, cuvinte_min: 38.6 });
    assert.equal(r.body.kooli.cuvinte_min, 39);
    // valori ciudate nu schimbă nimic
    r = await p('POST', `/copii/${id}/kooli`, { citeste: 'da', intro: 'x' });
    assert.deepEqual(r.body.kooli, { intro: true, citeste: 1, cuvinte_min: 39, voce: null });
    assert.deepEqual((await copil()).kooli, { intro: true, citeste: 1, cuvinte_min: 39, voce: null });

    // vocea lui Kooli aleasă de copil: M sau F, altceva nu
    r = await p('POST', `/copii/${id}/kooli`, { voce: 'robot' });
    assert.equal(r.body.kooli.voce, null);
    r = await p('POST', `/copii/${id}/kooli`, { voce: 'M' });
    assert.equal(r.body.kooli.voce, 'M');
    assert.equal(Kooli.voceCopil(id, 'F'), 'M');
    // întrebările citite de Kooli: fără cheie, 503 (aplicația folosește doar vocea înregistrată; fără ea, Kooli tace)
    const txt = (t, v = '') => fetch(`${root}/api/familie/copii/${id}/voce.mp3?t=${encodeURIComponent(t)}${v}`, { headers: { cookie } });
    assert.equal((await txt('Câte flori sunt?')).status, 503);

    // salutul pe nume: fără cheie și fără înregistrare, 404
    const mp3 = (fel, q = '') => fetch(`${root}/api/familie/copii/${id}/kooli/${fel}.mp3${q}`, { headers: { cookie } });
    assert.equal((await mp3('salut')).status, 404);
    assert.equal((await mp3('altceva')).status, 404);
    // înregistrat o dată (pentru oricare copil cu același prenume): îl primim
    run('INSERT INTO voce_text (voce, text, mp3) VALUES (?, ?, ?)', Kooli.VOCI.M.id, `${Kooli.VERSIUNE}Bună, Mara!`, Buffer.alloc(800, 7));
    // vocea de fată e pe pauză: ?v=F primește tot vocea de băiat
    assert.equal((await mp3('salut', '?v=F')).status, Kooli.VOCE_FATA_PE_PAUZA ? 200 : 404);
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
  for (const v of ['M', 'F']) for (const k of Object.keys(REPLICI)) assert.ok(fs.statSync(path.join(__dirname, '../public/audio/kooli', v, `${k}.mp3`)).size > 2000, `${v}/${k}`);
  assert.equal(Kooli.textCurat('  Câte <b>flori</b> sunt?  '), 'Câte flori sunt?');
  for (const g of [0, 1, 2, 3, 4]) assert.ok(PROBA_CITIT[g].split(' ').length >= 7);
});

test('Kooli: numerele se spun în cuvinte (cifrele singure, vocea le încurca)', () => {
  const r = (t) => Kooli.deRostit(Kooli.textCurat(t));
  assert.deepEqual(r('2'), { text: 'Doi.', norm: false, numar: true });
  assert.equal(r('1').text, 'Unu.');
  assert.equal(r('15').text, 'Cincisprezece.');
  assert.equal(r('21').text, 'Douăzeci și unu.');
  assert.equal(r('3 plus 4').text, 'Trei plus patru.');
  assert.equal(r('1.000').text, 'O mie.');
  assert.equal(r('2000').text, 'Două mii.');
  assert.equal(r('2,5').text, 'Doi virgulă cinci.');
  assert.equal(r('ce număr?').text, 'ce număr?'); // fără cifre: neschimbat
  // în propoziție: le citește ElevenLabs (normalizarea lui pune genul corect: „o pară”, „două mere”)
  assert.deepEqual(r('Ana are 2 mere.'), { text: 'Ana are 2 mere.', norm: true });
  assert.deepEqual(r('Câte baloane sunt?'), { text: 'Câte baloane sunt?', norm: false });
  // verificarea clipului (transcrierea): „Alo?” în loc de „Unu.” se reface
  assert.equal(Kooli.seAude('Unu.', 'Unu.'), true);
  assert.equal(Kooli.seAude('Cincisprezece.', '15.'), true);
  assert.equal(Kooli.seAude('Unu.', 'Alo?'), false);
  assert.equal(Kooli.seAude('Doi.', 'Dub.'), false);
});

test('Kooli: semnele din matematică se spun în cuvinte (nu se mai pierd la curățarea textului)', () => {
  const r = (t) => Kooli.deRostit(Kooli.textCurat(t)).text;
  assert.equal(r('<'), 'Semnul mai mic.');
  assert.equal(r('>'), 'Semnul mai mare.');
  assert.equal(r('='), 'Semnul: egal.');
  assert.equal(r('+'), 'Semnul plus.');
  assert.equal(r('5 + 3'), 'Cinci plus trei.');
  assert.equal(r('8 − 2'), 'Opt minus doi.');
  assert.equal(r('8 - 2'), 'Opt minus doi.');
  assert.equal(r('5 < 7'), 'Cinci este mai mic decât șapte.');
  assert.equal(r('9 > 4'), 'Nouă este mai mare decât patru.');
  assert.equal(r('3 + 4 = 7'), 'Trei plus patru egal șapte.');
  assert.equal(r('2 × 4'), 'Doi ori patru.');
  assert.equal(r('12 : 3'), 'Doisprezece împărțit la trei.');
  assert.equal(r('5 + ? = 8'), 'Cinci plus ce număr egal opt.');
  assert.equal(r('☀️ Soarele'), 'Soarele');
  assert.equal(Kooli.textCurat('ora 7:30'), 'ora 7:30'); // o oră, nu o împărțire
});

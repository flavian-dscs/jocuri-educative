'use strict';
// 📖 „Citesc cu voce tare” (pilot acasă): potrivirea cuvânt cu cuvânt (diacritice, punctuație, cuvinte sărite) și
// rutele: nimic salvat fără acordul părintelui, doar numerele, zona părintelui cu PIN. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const stari = (r) => r.cuvinte.map((c) => c.stare);

test('potrivirea: punctuația, literele mari și cratima nu contează; diacriticele lipsă = „aproape”', async () => {
  const P = await import('../public/js/citire-voce-potrivire.mjs');
  assert.equal(P.potrivire(P.cheie('Mare.'), P.cheie('mare')), 'bine');
  assert.equal(P.potrivire(P.cheie('s-a'), P.cheie('sa')), 'bine');
  assert.equal(P.potrivire(P.cheie('șase'), P.cheie('sase')), 'aproape', '„ș” față de „s”: aproape, nu greșit');
  assert.equal(P.potrivire(P.cheie('ţară'), P.cheie('țară')), 'bine', 'ț cu sedilă = ț cu virgulă');
  assert.equal(P.potrivire(P.cheie('pisica'), P.cheie('pisici')), 'aproape', 'o literă la un cuvânt lung');
  assert.equal(P.potrivire(P.cheie('pom'), P.cheie('pat')), null);
  assert.equal(P.potrivire(P.cheie('trei'), '3'), 'bine', 'cifra auzită în loc de cuvânt');
  assert.equal(P.potrivire(P.cheie('două'), '2'), 'bine');

  let r = P.aliniaza('Pisica stă pe sobă.', 'Pisica stă pe sobă');
  assert.deepEqual(stari(r), ['bine', 'bine', 'bine', 'bine']);
  assert.equal(r.acuratete, 100);
  assert.ok(r.tot);
  r = P.aliniaza('Pisica stă pe sobă.', 'pisica sta pe soba');
  assert.deepEqual(stari(r), ['bine', 'aproape', 'bine', 'aproape']);
  assert.ok(r.tot, 'citită toată, chiar dacă fără diacritice');
  assert.equal(r.acuratete, 75, 'cele „aproape” la jumătate');
  // cuvântul sărit și ezitările
  r = P.aliniaza('Dan are o minge mare.', 'dan o minge mare');
  assert.deepEqual(stari(r), ['bine', 'sarit', 'bine', 'bine', 'bine']);
  assert.equal(r.sarite, 1);
  r = P.aliniaza('Dan are o minge mare.', 'dan dan are ăă o minge mare');
  assert.deepEqual(stari(r), ['bine', 'bine', 'bine', 'bine', 'bine'], 'repetările și ezitările nu scad nimic');
  // un cuvânt citit altfel
  r = P.aliniaza('Mingea sare în pom.', 'mingea sare în pat');
  assert.deepEqual(stari(r), ['bine', 'bine', 'bine', 'sarit']);
  // în timp ce citește: ce urmează nu e „sărit”
  r = P.aliniaza('Rex ascunde osul în grădină.', 'Rex ascunde', { inCurs: true });
  assert.deepEqual(stari(r), ['bine', 'bine', 'inca', 'inca', 'inca']);
  assert.equal(r.urmatorul, 2);
  r = P.aliniaza('Rex ascunde osul în grădină.', 'Rex ascunde');
  assert.deepEqual(stari(r), ['bine', 'bine', 'sarit', 'sarit', 'sarit'], 'la final, ce n-a citit e sărit');
  // emoji și liniuțele nu se citesc
  assert.deepEqual(P.cuvinteText('🐈 Pisica – doarme.').map((c) => c.cheie), ['pisica', 'doarme']);
  assert.equal(P.cuvintePeMinut(30, 60), 30);
  assert.equal(P.cuvintePeMinut(10, 0), 0);
  assert.deepEqual([P.stele(95), P.stele(75), P.stele(10)], [3, 2, 1]);
});

test('confidențialitatea în cod: nicio înregistrare, nicio voce a dispozitivului, la server doar numerele', () => {
  const src = fs.readFileSync(path.join(__dirname, '../public/js/citire-voce.js'), 'utf8');
  const cod = src.replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(cod, /MediaRecorder|getUserMedia|speechSynthesis|SpeechSynthesisUtterance/);
  // singurul POST: numerele de la finalul cărții (fără transcript)
  const post = cod.match(/ctx\.api\(`\/copii\/\$\{c\.id\}\/citire-voce`, \{([^}]*)\}/);
  assert.ok(post, 'trimiterea rezultatului');
  assert.deepEqual(post[1].split(',').map((x) => x.trim().split(':')[0]).sort(), ['aproape', 'citite', 'cuvinte', 'secunde', 'text_id']);
});

test('rutele: fără acordul părintelui nu se salvează nimic; doar numere; zona părintelui', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { one } = require('../server/db');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(`${root}/api/familie${url}`, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json().catch(() => ({})) };
  };
  try {
    await p('POST', '/inscriere', { email: 'citesc@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    assert.equal(c.citire_voce, false, 'oprit de la început');
    const rezultat = { text_id: 'c2u01', cuvinte: 40, citite: 36, aproape: 4, secunde: 60 };

    // fără acord: 403 și nimic în baza de date
    let r = await p('POST', `/copii/${c.id}/citire-voce`, rezultat);
    assert.equal(r.status, 403);
    assert.equal(one('SELECT COUNT(*) AS n FROM citire_voce').n, 0);

    // pornirea cere bifa „am citit”
    r = await p('PUT', `/copii/${c.id}/citire-voce/acord`, { activ: true });
    assert.equal(r.status, 400);
    r = await p('PUT', `/copii/${c.id}/citire-voce/acord`, { activ: true, am_citit: true });
    assert.equal(r.status, 200);
    assert.equal(r.body.acord.activ, true);
    assert.equal((await p('GET', '/eu')).body.copii[0].citire_voce, true, 'copilul vede butonul');

    // validarea: cartea trebuie să existe, numerele în limite
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, { ...rezultat, text_id: 'nu-exista' })).status, 400);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, { ...rezultat, citite: 41 })).status, 400);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, { ...rezultat, secunde: 0 })).status, 400);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, { ...rezultat, cuvinte: 'mult' })).status, 400);

    // se salvează doar numerele (un transcript trimis în plus nu se păstrează nicăieri)
    r = await p('POST', `/copii/${c.id}/citire-voce`, { ...rezultat, auzit: 'ana are mere', audio: 'AAAA' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.stele, 2, '85%: două steluțe');
    const rand = one('SELECT * FROM citire_voce WHERE student_id = ?', c.id);
    assert.deepEqual(Object.keys(rand).sort(), ['acuratete', 'aproape', 'citite', 'cpm', 'cuvinte', 'id', 'la', 'secunde', 'student_id', 'text_id', 'zi']);
    assert.equal(rand.acuratete, 85, '(32 + 4/2) / 40, socotită pe server');
    assert.equal(rand.cpm, 36);
    assert.ok(!JSON.stringify(rand).includes('ana are mere'));

    // părintele vede săptămâna
    r = await p('GET', `/copii/${c.id}/citire-voce`);
    assert.equal(r.status, 200);
    assert.equal(r.body.zile.length, 7);
    assert.equal(r.body.zile[6].carti, 1);
    assert.equal(r.body.zile[6].cpm, 36);
    assert.equal(r.body.total, 1);

    // cu PIN și zona închisă: copilul poate salva, dar nu vede numerele și nu schimbă acordul
    await p('PUT', '/pin', { pin: '1234' });
    await p('POST', '/pin/inchide', {});
    assert.equal((await p('GET', `/copii/${c.id}/citire-voce`)).status, 403);
    assert.equal((await p('PUT', `/copii/${c.id}/citire-voce/acord`, { activ: false })).status, 403);
    assert.equal((await p('DELETE', `/copii/${c.id}/citire-voce`)).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 200);
    assert.equal((await p('POST', '/pin/verifica', { pin: '1234' })).status, 200);

    // oprit: nu se mai salvează; ștergerea golește tot
    r = await p('PUT', `/copii/${c.id}/citire-voce/acord`, { activ: false });
    assert.equal(r.body.acord.activ, false);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 403);
    r = await p('DELETE', `/copii/${c.id}/citire-voce`);
    assert.equal(r.body.sterse, 2);
    assert.equal(one('SELECT COUNT(*) AS n FROM citire_voce').n, 0);

    // alt cont nu ajunge la copilul altcuiva
    const cookieVechi = cookie;
    cookie = '';
    await p('POST', '/inscriere', { email: 'altul@ex.ro', password: 'parola123', acord: true });
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 404);
    assert.equal((await p('GET', `/copii/${c.id}/citire-voce`)).status, 404);
    cookie = '';
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 401);
    cookie = cookieVechi;

    // frâna pe zi
    await p('PUT', `/copii/${c.id}/citire-voce/acord`, { activ: true, am_citit: true });
    const CV = require('../server/citire-voce');
    for (let k = 0; k < CV.PE_ZI; k++) assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 200);
    assert.equal((await p('POST', `/copii/${c.id}/citire-voce`, rezultat)).status, 429);

    // 🔊 „gata=1”: doar înregistrarea care există deja (aici nu există), fără voce nouă
    r = await p('GET', `/copii/${c.id}/voce.mp3?gata=1&v=B&t=pisica`);
    assert.equal(r.status, 404);
  } finally {
    server.close();
  }
});

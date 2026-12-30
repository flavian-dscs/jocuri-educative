'use strict';
// 🧸 Acasă 3–6 ani (pagina /mici): regulile de pe server și vocea.
// - timpul e mereu limitat: 15 minute gratuit (sau 5, 10), 20 doar cu Premium; după ora de culcare, 0;
// - 🌙 povestea de noapte: gratuit una pe săptămână, Premium în fiecare seară; se poate opri din setări;
// - setările le schimbă doar părintele (cu PIN); pictura celor mici nu dă bănuți;
// - Kooli spune doar propoziții deja înregistrate (fără vocea dispozitivului).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.ACASA_MICI;
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');
const { one, run } = require('../server/db');
const Produse = require('../server/produse');
const M = require('../server/mici');

const PUBLIC = path.join(__dirname, '..', 'public');

test('Kooli spune doar propoziții înregistrate; animalele și dinozaurii au poza și sunetul lor', async () => {
  const D = await import('../public/js/mici/date.mjs');
  const { cale, caiText } = await import('../public/js/voce-inregistrata.mjs');
  const lipsa = [];
  for (const t of new Set(D.texteRostite())) if (!fs.existsSync(path.join(PUBLIC, await cale('ro', t)))) lipsa.push(t);
  assert.deepEqual(lipsa, [], 'propoziții fără voce înregistrată');
  for (const a of [...D.ANIMALE, ...D.DINOZAURI]) for (const f of [a.img, a.sunet]) if (f) assert.ok(fs.existsSync(path.join(PUBLIC, f)), f);
  // codul celor mici nu cheamă Kooli cu un text scris direct, în afara listei: spune('…') doar cu texte din date.mjs
  const voie = new Set(D.texteRostite());
  for (const f of fs.readdirSync(path.join(PUBLIC, 'js/mici')).filter((x) => x.endsWith('.js'))) {
    const cod = fs.readFileSync(path.join(PUBLIC, 'js/mici', f), 'utf8');
    for (const m of cod.matchAll(/spune\(\s*'([^']+)'/g)) assert.ok(voie.has(m[1]), `${f}: „${m[1]}” nu are voce`);
  }
  // fiecare vârstă are tipuri de întrebări cunoscute
  for (const v of [3, 4, 5, 6]) assert.ok(D.pentruVarsta(v).tipuri.length >= 4);
  // cărțile de ascultat au toate paginile înregistrate
  const carti = fs.readFileSync(path.join(PUBLIC, 'js/carti/c0-ascultare.js'), 'utf8');
  const pagini = [...carti.matchAll(/\['[^']*',\s*'([^']+)'\]/g)].map((m) => m[1].replace(/\\'/g, "'"));
  assert.ok(pagini.length > 30);
  for (const t of pagini) for (const c of await caiText('ro', t)) assert.ok(fs.existsSync(path.join(PUBLIC, c)), `cartea: „${t}”`);
});

test('regulile celor mici: minute, Premium, povestea de noapte, PIN, fără bănuți', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.2.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    return { status: res.status, body: json, text };
  };
  try {
    Produse.seteaza('acasa_mici', true);
    assert.equal((await p('POST', '/api/familie/inscriere', { name: 'Dana', email: 'dana.mici@ex.ro', password: 'parola123', acord: true })).status, 201);
    const mic = (await p('POST', '/api/familie/copii', { first_name: 'Tudor', gender: 'M', varsta: 3 })).body.copil;
    const mare = (await p('POST', '/api/familie/copii', { first_name: 'Matei', gender: 'M', grade: 2 })).body.copil;
    const u = `/api/familie/copii/${mic.id}/mici`;

    let r = await p('GET', u);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.deschis, true);
    assert.equal(r.body.varsta, 3);
    assert.equal(r.body.premium, false);
    assert.equal(r.body.minute, 15, 'gratuit: 15 minute implicit');
    assert.equal(r.body.ramas, 900);
    assert.deepEqual(r.body.minute_voie, [5, 10, 15]);
    assert.equal(r.body.noapte.poate, true);
    assert.equal((await p('GET', `/api/familie/copii/${mare.id}/mici`)).status, 400, 'un școlar nu are pagina celor mici');

    // timpul: un puls numără cel mult 30 de secunde
    r = await p('POST', `${u}/timp`, { sec: 500 });
    assert.equal(r.status, 200);
    assert.ok(r.body.ramas >= 870 && r.body.ramas <= 900, `rămas ${r.body.ramas}`);

    // setările: 20 de minute doar cu Premium; 5 se poate
    r = await p('PUT', `${u}/setari`, { minute: 20 });
    assert.equal(r.status, 403);
    r = await p('PUT', `${u}/setari`, { minute: 5, joaca_libera: false, varsta: 4 });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.minute, 5);
    assert.equal(r.body.setari.joaca_libera, false);
    assert.equal(r.body.varsta, 4);
    assert.equal(r.body.setari.joaca_mod, 'oprita');
    // 🎈 joaca liberă după drumul zilei (30.12.2026): a treia alegere; altceva nu se poate
    r = await p('PUT', `${u}/setari`, { joaca_mod: 'dupa_drum' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.setari.joaca_mod, 'dupa_drum');
    assert.equal(r.body.setari.joaca_libera, true, 'căsuțele există, doar că se deschid după drum');
    assert.equal(r.body.minute, 5, 'minutele alese rămân');
    assert.equal((await p('PUT', `${u}/setari`, { joaca_mod: 'mereu-mereu' })).status, 400);
    assert.equal((await p('PUT', `${u}/setari`, { minute: 10 })).body.setari.joaca_mod, 'dupa_drum', 'alt câmp nu schimbă alegerea');
    r = await p('PUT', `${u}/setari`, { joaca_libera: true });
    assert.equal(r.body.setari.joaca_mod, 'mereu', 'comutatorul vechi: pornit = mereu deschise');
    await p('PUT', `${u}/setari`, { minute: 5, joaca_libera: false });
    assert.equal((await p('PUT', `${u}/setari`, { varsta: 8 })).status, 400);
    assert.equal((await p('PUT', `${u}/setari`, { minute: 7 })).status, 400);

    // după ce s-au terminat minutele: 0 (și nu negativ)
    run('UPDATE timp_zi SET sec = 9999 WHERE student_id = ?', mic.id);
    assert.equal((await p('GET', u)).body.ramas, 0);

    // 🌙 povestea de noapte: una pe săptămână în planul gratuit (aceeași seară se poate relua)
    r = await p('POST', `${u}/noapte`, { poveste: 'c0-n001' });
    assert.equal(r.status, 200, r.text);
    assert.equal((await p('POST', `${u}/noapte`, { poveste: 'c0-n002' })).status, 200, 'aceeași seară: se poate relua');
    // ieri a ascultat una, în aceeași săptămână: azi nu mai poate (dacă azi nu e luni)
    run('DELETE FROM mici_noapte WHERE student_id = ?', mic.id);
    const F = require('../server/familie');
    const azi = F.ziRo();
    const luni = M.luniDin(azi);
    if (luni !== azi) {
      run('INSERT INTO mici_noapte (student_id, zi, poveste) VALUES (?, ?, ?)', mic.id, luni, 'c0-n003');
      r = await p('POST', `${u}/noapte`, { poveste: 'c0-n004' });
      assert.equal(r.status, 403);
      assert.equal((await p('GET', u)).body.noapte.motiv, 'folosita');
    }
    // săptămâna trecută nu contează
    assert.equal(M.luniDin('2026-12-27'), '2026-12-21', 'duminică → lunea de dinainte');
    assert.equal(M.luniDin('2026-12-28'), '2026-12-28');

    // Premium: 20 de minute implicit, 5–20 se pot, povestea în fiecare seară
    const parinte = one('SELECT parent_id FROM family_children WHERE student_id = ?', mic.id).parent_id;
    run("UPDATE parents SET premium_until = '2099-01-01' WHERE id = ?", parinte);
    run('UPDATE mici_setari SET minute = NULL WHERE student_id = ?', mic.id);
    run('UPDATE timp_zi SET sec = 0 WHERE student_id = ?', mic.id);
    r = await p('GET', u);
    assert.equal(r.body.premium, true);
    assert.equal(r.body.minute, 20);
    assert.equal(r.body.noapte.poate, true);
    assert.equal((await p('PUT', `${u}/setari`, { minute: 20 })).body.minute, 20);
    assert.equal((await p('POST', `${u}/noapte`, { poveste: 'c0-n005' })).status, 200);
    // Premium s-a terminat: 20 nu mai e voie, revine la 15
    run("UPDATE parents SET premium_until = '2000-01-01' WHERE id = ?", parinte);
    assert.equal((await p('GET', u)).body.minute, 15);

    // povestea oprită de părinte
    await p('PUT', `${u}/setari`, { noapte: false });
    assert.equal((await p('GET', u)).body.noapte.motiv, 'oprita');
    assert.equal((await p('POST', `${u}/noapte`, { poveste: 'c0-n006' })).status, 403);

    // 🎨 pictura celor mici: în galerie, fără bănuți
    const img = 'data:image/png;base64,' + Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8ffff3f0005fe02fea7d6a4c60000000049454e44ae426082', 'hex').toString('base64');
    r = await p('POST', `/api/familie/copii/${mic.id}/desene`, { imagine: img, desen: 'pisica', titlu: 'Pisica', mod: 'cuminte', zone_pictate: 5, zone_total: 5, sec: 300 });
    assert.equal(r.status, 201, r.text);
    assert.equal(r.body.bani, 0);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', mic.id).coins, 0);

    // cu PIN pus, setările cer zona părintelui
    assert.equal((await p('PUT', '/api/familie/pin', { pin: '2468' })).status, 200);
    run('UPDATE parent_sessions SET parinte_pana = NULL');
    assert.equal((await p('PUT', `${u}/setari`, { minute: 5 })).status, 403);
    assert.equal((await p('POST', '/api/familie/pin/verifica', { pin: '2468' })).status, 200);
    assert.equal((await p('PUT', `${u}/setari`, { minute: 5 })).status, 200);

    // produsul oprit: pagina spune „închis”, iar timpul și povestea nu mai merg
    Produse.seteaza('acasa_mici', false);
    assert.equal((await p('GET', u)).body.deschis, false);
    assert.equal((await p('POST', `${u}/timp`, { sec: 20 })).status, 403);
  } finally {
    Produse.seteaza('acasa_mici', false);
    server.close();
  }
});

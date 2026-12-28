'use strict';
// 🏙️ Orașul sKOOLplay: harta centrului și a cartierelor, întrebările meseriilor noi, tura de lucru (stele, bănuți,
// insignă), cartierele deschise cu stele, garajul, semafoarele (Permis de conducere), abțibildurile și 🏡 casele
// personajelor de pe Strada personajelor.
process.env.DB_FILE = ':memory:';
process.env.CUFAR_TREPTAT = '1'; // ca la lansare: cartierele se deschid treptat
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const O = require('../server/oras');

test('harta: centrul 4 × 5 (20 de clădiri), Strada personajelor 4 × 6 și 3 cartiere de 4 × 2; 36 de meserii (20 din „De-a meseriile” și 16 noi)', () => {
  const centru = O.CLADIRI.filter((c) => c.cartier === 'centru');
  assert.equal(centru.length, 20);
  assert.equal(centru.filter((c) => c.meserie).length, 18);
  for (const k of O.CARTIERE) {
    const cl = O.CLADIRI.filter((c) => c.cartier === k.id);
    assert.equal(cl.length, k.cols * k.rows, k.id);
    assert.equal(new Set(cl.map((c) => `${c.col},${c.rand}`)).size, cl.length, `${k.id}: fără suprapuneri`);
    assert.ok(cl.every((c) => c.col >= 0 && c.col < k.cols && c.rand >= 0 && c.rand < k.rows), k.id);
    assert.ok(cl.some((c) => c.id.startsWith('gara')), `${k.id}: are gară`);
    if (!['centru', 'personaje'].includes(k.id)) assert.equal(cl.filter((c) => c.meserie).length, 6, `${k.id}: 6 meserii`);
  }
  assert.equal(new Set(O.CLADIRI.map((c) => c.id)).size, O.CLADIRI.length);
  assert.equal(O.MESERII_ORAS.length, 36);
  assert.equal(new Set(O.MESERII_ORAS.map((m) => m.id)).size, 36);
  assert.equal(O.MESERII_ORAS.filter((m) => m.noua).length, 16);
  // primele 20 de meserii din „De-a meseriile” sunt toate în oraș; dintre cele 5 venite după (dentist, bibliotecar,
  // pădurar, marinar, actor), bibliotecarul și marinarul erau deja în oraș, cu întrebările lor, și primesc de acolo uniforma
  const vechi = require('../server/meserii').MESERII.slice(0, 20).map((m) => m.id);
  for (const id of vechi) assert.ok(O.MESERII_ORAS.some((m) => m.id === id), `${id} din „De-a meseriile” e în oraș`);
  for (const id of ['bibliotecar', 'marinar']) {
    const m = O.MESERII_ORAS.find((x) => x.id === id);
    assert.ok(m.noua && O.SARCINI_NOI[id]?.length, `${id}: în oraș, cu întrebările orașului`);
    assert.equal(m.uniforma, require('../server/meserii').MESERII.find((x) => x.id === id).uniforma);
  }
  for (const m of O.MESERII_ORAS) assert.ok(m.noua ? O.SARCINI_NOI[m.id]?.length : require('../server/meserii').SARCINI[m.id], `${m.id}: are întrebări`);
  assert.deepEqual(O.CARTIERE.map((k) => k.prag), [0, 0, 6, 15, 25], 'Strada personajelor e deschisă din prima');
});

test('întrebările meseriilor noi: varianta bună e printre variante, fără dubluri, pe toate clasele', () => {
  const r = require('../server/concurs').rng(42);
  for (const [id, lista] of Object.entries(O.SARCINI_NOI))
    for (let g = 0; g <= 4; g++)
      for (const f of lista)
        for (let k = 0; k < 40; k++) {
          const x = f(r, g);
          assert.ok(x.text && x.choices.length >= 2, `${id} cl.${g}`);
          assert.ok(x.corect >= 0 && x.corect < x.choices.length, `${id} cl.${g}: ${x.text}`);
          assert.equal(new Set(x.choices).size, x.choices.length, `${id} cl.${g}: ${x.text}`);
          assert.ok(!/[şţŞŢ]/.test(x.text + x.choices.join('')), `${id}: fără sedilă`);
          assert.ok(!/NaN|undefined/.test(x.text + x.choices.join('')), `${id}: ${x.text}`);
        }
});

test('orașul: tura de lucru, stelele, bănuții, insigna, semafoarele și abțibildurile', async () => {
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
    await p('POST', '/inscriere', { email: 'oras@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    let st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.cladiri.length, 20);
    assert.equal(st.cartier.id, 'centru');
    assert.equal(st.meserii.length, 36);
    assert.equal(st.stele, 0);
    assert.equal(st.sarcini_pe_tura, 4, 'clasa I: 4 sarcini');
    assert.deepEqual(st.cartiere.map((k) => k.deschis), [true, true, false, false, false]);
    assert.equal((await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'pilot' })).status, 403, 'portul e încă închis');
    assert.equal((await p('GET', `/copii/${c.id}/oras?cartier=parc`)).status, 403);
    assert.equal((await p('GET', `/copii/${c.id}/oras?cartier=luna`)).status, 404);
    assert.equal((await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'astronaut-pe-marte' })).status, 404);

    // o tură perfectă de poștaș
    let t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'postas' })).body;
    assert.equal(t.sarcini.length, 4);
    assert.ok(t.sarcini.every((x) => x.la && x.la !== 'gara' && st.cladiri.some((cl) => cl.id === x.la)));
    assert.ok(t.sarcini.every((x) => x.corect === undefined), 'răspunsul corect nu pleacă la telefon');
    assert.notEqual(t.sarcini[0].la, 'posta', 'prima sarcină e la altă clădire');
    assert.equal(new Set(t.sarcini.map((x) => x.la)).size, t.sarcini.length, 'clădiri diferite');
    assert.equal((await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i: 2, ales: 0 })).status, 409);
    const bani = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    let r;
    for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: O.__corect(t.tura, i) })).body;
    assert.equal(r.gata, true);
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.bani, O.BANUTI.pe_tura);
    assert.ok(r.rezultat.insigna);
    assert.equal(r.rezultat.uniforma, 'chipiu-postas');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + O.BANUTI.pe_tura);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-prima'));
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-postas'));

    // o meserie nouă, cu toate greșite: fără stele și fără bănuți
    t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'brutar' })).body;
    for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: (O.__corect(t.tura, i) + 1) % t.sarcini[i].choices.length })).body;
    assert.equal(r.rezultat.stele, 0);
    assert.equal(r.rezultat.bani, 0);
    st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.stele, 3);
    assert.equal(st.meserii.find((m) => m.id === 'brutar').ture, 1);

    // plafonul de bănuți pe zi
    for (let k = 1; k < O.BANUTI.ture_pe_zi + 1; k++) {
      t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'casier' })).body;
      for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: O.__corect(t.tura, i) })).body;
    }
    assert.equal(r.rezultat.bani, 0, 'după 5 ture bune pe zi, doar stele');
    st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.banuti.ramase_azi, 0);

    // cu 6 stele de oraș se deschide Parcul și Lacul: tura rămâne în cartier, fără gări
    assert.ok(st.stele >= 6);
    assert.deepEqual(st.cartiere.map((k) => k.deschis), [true, true, true, false, false]);
    const parc = (await p('GET', `/copii/${c.id}/oras?cartier=parc`)).body;
    assert.equal(parc.cladiri.length, 8);
    assert.equal(parc.cartier.cols, 4);
    assert.equal(parc.cartier.rows, 2);
    t = (await p('POST', `/copii/${c.id}/oras/start`, { meserie: 'salvamar' })).body;
    assert.equal(t.meserie.cartier, 'parc');
    assert.ok(t.sarcini.every((x) => parc.cladiri.some((cl) => cl.id === x.la) && !x.la.startsWith('gara')), 'toate în parc');
    for (let i = 0; i < t.sarcini.length; i++) r = (await p('POST', `/copii/${c.id}/oras/raspuns`, { tura: t.tura, i, ales: O.__corect(t.tura, i) })).body;
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.uniforma, null, 'salvamarul e meserie nouă: insignă, fără uniformă');
    assert.ok(r.rezultat.insigna);

    // garajul: mașina roșie e din prima; bicicleta costă 20 de bănuți, o singură dată
    assert.equal(st.garaj.vehicul, 'masina');
    assert.equal(st.garaj.culoare, 'rosu');
    run('UPDATE students SET coins = 5 WHERE id = ?', c.id);
    assert.equal((await p('POST', `/copii/${c.id}/oras/garaj`, { vehicul: 'bicicleta' })).status, 402, 'prea puțini bănuți');
    assert.equal((await p('POST', `/copii/${c.id}/oras/garaj`, { vehicul: 'racheta' })).status, 404);
    run('UPDATE students SET coins = 25 WHERE id = ?', c.id);
    let g = (await p('POST', `/copii/${c.id}/oras/garaj`, { vehicul: 'bicicleta' })).body;
    assert.equal(g.cumparat, true);
    assert.equal(g.coins, 5);
    assert.equal(g.garaj.vehicul, 'bicicleta');
    assert.ok(g.abtibilduri_noi?.some((a) => a.cheie === 'oras-garaj'));
    g = (await p('POST', `/copii/${c.id}/oras/garaj`, { vehicul: 'masina' })).body;
    assert.equal(g.garaj.vehicul, 'masina');
    g = (await p('POST', `/copii/${c.id}/oras/garaj`, { vehicul: 'bicicleta' })).body;
    assert.equal(g.cumparat, false, 'o ai deja: nu mai plătești');
    assert.equal(g.coins, 5);
    assert.equal((await p('POST', `/copii/${c.id}/oras/garaj`, { culoare: 'mov' })).status, 402);
    run('UPDATE students SET coins = 10 WHERE id = ?', c.id);
    g = (await p('POST', `/copii/${c.id}/oras/garaj`, { culoare: 'mov' })).body;
    assert.equal(g.garaj.culoare, 'mov');
    assert.equal(g.garaj.hex, '#a855f7');
    assert.equal(g.coins, 0);

    // semafoarele: cel mult 3 o dată; la 10, Permisul de conducere
    let s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 50 })).body;
    assert.equal(s.opriri, 3);
    for (let k = 0; k < 2; k++) s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 3 })).body;
    assert.equal(s.opriri, 9);
    s = (await p('POST', `/copii/${c.id}/oras/semafor`, { opriri: 1 })).body;
    assert.equal(s.are_permis, true);
    assert.ok(s.abtibilduri_noi?.some((a) => a.cheie === 'oras-permis'));
  } finally {
    server.close();
  }
});

test('orașul cu un prieten: invitația, pozițiile, reacțiile din listă, anunțurile, abțibildul și ieșirea', async () => {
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
    await p('POST', '/inscriere', { email: 'oras2@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    const ion = (await p('POST', '/copii', { first_name: 'Ion', grade: 3, gender: 'M' })).body.copil;
    const pm = (await p('GET', '/prieteni')).body.copii;
    await p('POST', '/prieteni/cerere', { copil: ana.id, cod: pm.find((c) => c.id === dan.id).cod });

    const inv = (await p('POST', `/copii/${ana.id}/joc-online`, { spre: dan.id, joc: 'oras' })).body;
    assert.equal(inv.stare, 'invitat');
    assert.equal(inv.titlu, 'Orașul sKOOLplay împreună');
    const sync = (cine, corp) => p('POST', `/copii/${cine.id}/oras-impreuna/${inv.id}`, corp);
    // până acceptă Dan, Ana se plimbă singură
    let r = (await sync(ana, { poz: { cartier: 'centru', x: -36, z: -36, h: 1.57, vehicul: 'masina', culoare: 'rosu' } })).body;
    assert.equal(r.stare, 'invitat');
    assert.equal(r.el, null);
    assert.equal((await sync(ion, {})).status, 404, 'doar cei doi din joc');

    await p('POST', `/copii/${dan.id}/joc-online/${inv.id}/accept`);
    r = (await sync(dan, { poz: { cartier: 'parc', x: 5, z: 999, h: 0, vehicul: 'racheta', culoare: 'auriu' } })).body;
    assert.equal(r.stare, 'joc');
    assert.equal(r.el.cartier, 'centru');
    assert.equal(r.el.x, -36);
    assert.equal(r.cu.first_name, 'Ana');
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-impreuna'), 'primul oraș cu un prieten');
    r = (await sync(ana, {})).body;
    assert.equal(r.el.cartier, 'parc');
    assert.equal(r.el.z, 200, 'poziția e ținută în hartă');
    assert.equal(r.el.vehicul, 'masina', 'vehicul necunoscut → mașina');
    assert.equal(r.el.culoare, 'rosu');
    assert.equal(one('SELECT impreuna FROM oras_stare WHERE student_id = ?', dan.id).impreuna, 1);
    assert.equal(one('SELECT impreuna FROM oras_stare WHERE student_id = ?', ana.id).impreuna, 1, 'se numără o singură dată pe joc');

    // reacțiile: doar din listă, nu prea des; anunțurile: doar cele ale jocului
    assert.equal((await sync(ana, { reactie: 'un text oarecare' })).status, 400);
    assert.equal((await sync(ana, { reactie: 'salut' })).status, 200);
    assert.equal((await sync(ana, { reactie: 'bravo' })).status, 429);
    await sync(ana, { anunt: { tip: 'tura', meserie: 'postas', stele: 9 } });
    await sync(ana, { anunt: { tip: 'tura', meserie: 'hacker', stele: 3 } });
    await sync(ana, { anunt: { tip: 'cartier', cartier: 'port' } });
    r = (await sync(dan, { dupa: 0 })).body;
    assert.deepEqual(r.ev.map((e) => e.tip), ['reactie', 'tura', 'cartier']);
    assert.equal(r.ev[0].text, O.REACTII.salut);
    assert.equal(r.ev[1].stele, 3);
    assert.equal(r.ev[1].meserie.nume, 'Poștaș');
    assert.equal((await sync(dan, { dupa: r.n })).body.ev.length, 0);
    assert.equal((await sync(ana, { dupa: 0 })).body.ev.length, 0, 'Ana nu își vede propriile reacții');

    // Ana iese: Dan află
    await p('POST', `/copii/${ana.id}/joc-online/${inv.id}/iesire`);
    r = (await sync(dan, {})).body;
    assert.equal(r.stare, 'abandonat');
  } finally {
    server.close();
  }
});

// ---------------------------------------------------------------- 🏡 casele personajelor
const fs = require('node:fs');
const path = require('node:path');
const PUB = path.join(__dirname, '..', 'public');

test('🏡 Strada personajelor: fiecare personaj are casa lui, pe hartă, cu poza, salutul și firma lui', () => {
  const k = O.CARTIERE.find((x) => x.id === 'personaje');
  assert.ok(k, 'cartierul există');
  const cl = O.CLADIRI.filter((c) => c.cartier === 'personaje');
  const case_ = cl.filter((c) => c.fel === 'casa');
  // personajele: toate cele cu emoții animate (Kooli fată locuiește cu Kooli) și toate numele din mascote.js
  const emotii = JSON.parse(fs.readFileSync(path.join(PUB, 'img', 'mascote', 'emotii', 'emotii.json'), 'utf8'));
  const mascote = fs.readFileSync(path.join(PUB, 'js', 'mascote.js'), 'utf8');
  const nume = [...mascote.match(/NUME_MASCOTA = \{([\s\S]*?)\};/)[1].matchAll(/(\w+): '([^']+)'/g)].map((m) => [m[1], m[2]]);
  assert.ok(nume.length >= 20);
  const personaje = new Set([...Object.keys(emotii), ...nume.map(([id]) => id)].filter((id) => id !== 'koolif'));
  for (const id of personaje) assert.ok(case_.some((c) => c.personaj === id), `${id} are casă`);
  assert.equal(case_.length, personaje.size, 'câte o casă pe personaj');
  assert.equal(case_.length, O.Case.PERSONAJE.length);
  for (const c of case_) {
    const p = O.Case.PERSONAJE.find((x) => x.id === c.personaj);
    assert.equal(c.nume, `Casa lui ${p.nume}`);
    assert.equal(nume.find(([id]) => id === p.id)?.[1], p.nume, `${p.id}: numele din mascote.js`);
    assert.ok(emotii[p.id]?.includes('salut'), `${p.id}: are salutul animat`);
    assert.ok(fs.existsSync(path.join(PUB, 'img', 'mascote', `${p.id}-192.webp`)), `${p.id}: are poza`);
    assert.ok(p.replica.length > 40 && p.replica.length < 260, `${p.id}: replica`);
    assert.ok(!/[şţŞŢ]/.test(p.replica), `${p.id}: fără sedilă`);
    assert.ok(/^#[0-9a-f]{6}$/.test(p.perete) && /^#[0-9a-f]{6}$/.test(p.acoperis), `${p.id}: culorile casei`);
  }
  // Kooli fată stă la Kooli acasă (are și ea emoții animate)
  assert.ok(emotii.koolif?.includes('salut'));
  // harta: 4 × 6, fără suprapuneri, cu gară; fiecare casă are locul de oprire pe o stradă din caroiaj (deci se ajunge la ea)
  assert.equal(cl.length, k.cols * k.rows);
  assert.ok(cl.some((c) => c.id === 'gara-personaje'));
  const PAS = 24;
  const XS = Array.from({ length: k.cols + 1 }, (_, i) => (i - k.cols / 2) * PAS);
  const ZS = Array.from({ length: k.rows + 1 }, (_, i) => (i - k.rows / 2) * PAS);
  for (const c of case_) {
    const x = (c.col - (k.cols - 1) / 2) * PAS;
    const z = (c.rand - (k.rows - 1) / 2) * PAS + PAS / 2;
    assert.ok(ZS.some((q) => Math.abs(q - z) < 1e-9), `${c.id}: oprirea e pe o stradă est–vest`);
    assert.ok(x >= XS[0] && x <= XS[k.cols], `${c.id}: în cartier`);
  }
});

test('🏡 vizita la casa unui personaj: salutul, întrebarea din materia lui, bănuții cu plafon și insigna', async () => {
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
    await p('POST', '/inscriere', { email: 'oras-case@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let st = (await p('GET', `/copii/${c.id}/oras`)).body;
    const k = st.cartiere.find((x) => x.id === 'personaje');
    assert.equal(k.deschis, true, 'Strada personajelor e deschisă din prima');
    assert.equal(k.case, O.Case.PERSONAJE.length);
    assert.equal(st.case.total, O.Case.PERSONAJE.length);
    assert.deepEqual(st.case.prieteni, []);
    const strada = (await p('GET', `/copii/${c.id}/oras?cartier=personaje`)).body;
    assert.equal(strada.cladiri.length, 24);
    assert.equal(strada.cladiri.filter((x) => x.fel === 'casa' && x.personaj && x.acoperis).length, O.Case.PERSONAJE.length);

    assert.equal((await p('POST', `/copii/${c.id}/oras/casa`, { personaj: 'dragonul' })).status, 404);
    let v = (await p('POST', `/copii/${c.id}/oras/casa`, { personaj: 'bipo' })).body;
    assert.equal(v.personaj.nume, 'Bipo');
    assert.equal(v.personaj.materie, 'romana');
    assert.ok(v.personaj.replica.includes('Bipo'));
    assert.equal(v.are_lectii, true, 'clasa a II-a are lecții de română');
    assert.ok(v.intrebare.prompt && v.intrebare.choices.length >= 2);
    assert.equal(v.intrebare.corect, undefined, 'răspunsul corect nu pleacă la telefon');
    assert.equal(v.banuti.ramase_azi, O.Case.CASE_BANUTI.case_pe_zi);
    const bani0 = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    let r = (await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: O.Case.__corect(v.vizita) })).body;
    assert.equal(r.corect, true);
    assert.equal(r.bani, O.Case.CASE_BANUTI.pe_raspuns);
    assert.deepEqual(r.case.prieteni, ['bipo']);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-casa'), 'abțibildul primei vizite');
    assert.equal((await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: 0 })).status, 404, 'o vizită, un răspuns');
    // aceeași casă, a doua oară azi: fără bănuț
    v = (await p('POST', `/copii/${c.id}/oras/casa`, { personaj: 'bipo' })).body;
    assert.equal(v.banuti.aici_azi, true);
    r = (await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: O.Case.__corect(v.vizita) })).body;
    assert.equal(r.bani, 0);
    // un răspuns greșit: fără bănuț, iar casa nu numără ca prietenie
    v = (await p('POST', `/copii/${c.id}/oras/casa`, { personaj: 'cifo' })).body;
    r = (await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: (O.Case.__corect(v.vizita) + 1) % v.intrebare.choices.length })).body;
    assert.equal(r.corect, false);
    assert.equal(r.bani, 0);
    assert.ok(!r.case.prieteni.includes('cifo'));
    // plafonul pe zi: cel mult 5 case dau bănuți
    const toate = O.Case.PERSONAJE.map((x) => x.id);
    let castigat = O.Case.CASE_BANUTI.pe_raspuns;
    for (const id of toate.filter((x) => x !== 'bipo')) {
      v = (await p('POST', `/copii/${c.id}/oras/casa`, { personaj: id })).body;
      assert.ok(v.intrebare, `${id}: are întrebare la clasa a II-a`);
      r = (await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: O.Case.__corect(v.vizita) })).body;
      assert.equal(r.corect, true);
      castigat += r.bani;
    }
    assert.equal(castigat, O.Case.CASE_BANUTI.pe_raspuns * O.Case.CASE_BANUTI.case_pe_zi, 'plafonul caselor');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani0 + castigat);
    // prieten cu toate personajele: insigna și abțibildul
    assert.equal(r.insigna, O.Case.INSIGNA);
    assert.ok(r.abtibilduri_noi?.some((a) => a.cheie === 'oras-case'));
    st = (await p('GET', `/copii/${c.id}/oras`)).body;
    assert.equal(st.case.prieteni.length, O.Case.PERSONAJE.length);
    assert.equal(st.case.ramase_azi, 0);
    assert.equal(st.meserii.length, 36, 'meseriile au rămas aceleași');
    // a doua zi: din nou bănuți
    process.env.ZI_AZI = '2099-01-02';
    try {
      v = (await p('POST', `/copii/${c.id}/oras/casa`, { personaj: 'poni' })).body;
      assert.equal(v.banuti.ramase_azi, O.Case.CASE_BANUTI.case_pe_zi);
      r = (await p('POST', `/copii/${c.id}/oras/casa/raspuns`, { vizita: v.vizita, ales: O.Case.__corect(v.vizita) })).body;
      assert.equal(r.bani, O.Case.CASE_BANUTI.pe_raspuns);
      assert.equal(r.insigna, null, 'insigna se dă o singură dată');
    } finally {
      delete process.env.ZI_AZI;
    }
  } finally {
    server.close();
  }
});

test('📋 misiunile de pe Drumul mare și 🧩 piesele de puzzle: start, întrebarea, bănuții cu plafon, insignele', async () => {
  const OM = require('../server/oras-misiuni');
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
    await p('POST', '/inscriere', { email: 'oras-misiuni@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Matei', grade: 1, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/oras`;
    let st = (await p('GET', `${u}/misiuni?cartier=centru`)).body;
    assert.deepEqual(st.piese, []);
    assert.equal(st.piese_total, 20);
    assert.equal(st.total, 0);
    assert.equal(st.banuti.ramase_azi, OM.BANUTI.misiuni_pe_zi);
    assert.equal((await p('GET', `${u}/misiuni?cartier=luna`)).status, 404);
    assert.equal((await p('POST', `${u}/misiune/start`, { tip: 'zbor-pe-luna', cartier: 'centru' })).status, 404);

    // o misiune: nu se termină mai repede de câteva secunde; întrebarea vine fără răspunsul corect
    let m = (await p('POST', `${u}/misiune/start`, { tip: 'livrare', cartier: 'centru' })).body.misiune;
    assert.equal((await p('POST', `${u}/misiune/gata`, { misiune: m })).status, 409, 'prea repede');
    assert.equal((await p('POST', `${u}/misiune/raspuns`, { misiune: m, ales: 0 })).status, 404, 'întâi drumul, apoi întrebarea');
    OM.__vechi(m);
    const q = (await p('POST', `${u}/misiune/gata`, { misiune: m })).body;
    assert.ok(q.intrebare.text && q.intrebare.choices.length >= 2);
    assert.equal(q.intrebare.corect, undefined, 'răspunsul corect nu pleacă la telefon');
    const bani = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    let r = (await p('POST', `${u}/misiune/raspuns`, { misiune: m, ales: OM.__corect(m) })).body;
    assert.equal(r.corect, true);
    assert.equal(r.bani, OM.BANUTI.pe_misiune);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + OM.BANUTI.pe_misiune);
    assert.equal((await p('POST', `${u}/misiune/raspuns`, { misiune: m, ales: 0 })).status, 404, 'o singură dată');

    // o singură misiune o dată: una nouă o anulează pe cea veche
    const veche = (await p('POST', `${u}/misiune/start`, { tip: 'cursa', cartier: 'centru' })).body.misiune;
    m = (await p('POST', `${u}/misiune/start`, { tip: 'tren', cartier: 'centru' })).body.misiune;
    OM.__vechi(veche);
    assert.equal((await p('POST', `${u}/misiune/gata`, { misiune: veche })).status, 404);

    // un răspuns greșit: fără bănuți; apoi plafonul pe zi și insigna de explorator după 10 misiuni
    const tipuri = Object.keys(OM.TIPURI);
    for (let i = 0; i < 9; i++) {
      if (i) m = (await p('POST', `${u}/misiune/start`, { tip: tipuri[i % tipuri.length], cartier: 'centru' })).body.misiune;
      OM.__vechi(m);
      const n = (await p('POST', `${u}/misiune/gata`, { misiune: m })).body.intrebare.choices.length;
      r = (await p('POST', `${u}/misiune/raspuns`, { misiune: m, ales: i === 0 ? (OM.__corect(m) + 1) % n : OM.__corect(m) })).body;
      if (i === 0) assert.equal(r.bani, 0, 'greșit: fără bănuți');
    }
    assert.equal(r.total, 10);
    assert.equal(r.insigna, OM.INSIGNA);
    assert.equal(r.banuti.ramase_azi, 0);
    assert.equal(r.bani, 0, 'după 5 misiuni răsplătite azi, misiunile sunt de plăcere');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, bani + OM.BANUTI.pe_misiune * OM.BANUTI.misiuni_pe_zi);
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'oras-explorator'", c.id));

    // 🧩 piesele: rămân strânse, fără dubluri; puzzle-ul complet aduce bănuții o singură dată
    assert.equal((await p('POST', `${u}/piesa`, { cartier: 'centru', i: 20 })).status, 400);
    assert.equal((await p('POST', `${u}/piesa`, { cartier: 'centru', i: 'x' })).status, 400);
    let pc = (await p('POST', `${u}/piesa`, { cartier: 'centru', i: 3 })).body;
    assert.deepEqual(pc.piese, [3]);
    assert.equal(pc.nou, true);
    pc = (await p('POST', `${u}/piesa`, { cartier: 'centru', i: 3 })).body;
    assert.equal(pc.nou, false);
    const b2 = one('SELECT coins FROM students WHERE id = ?', c.id).coins;
    for (let i = 0; i < 20; i++) pc = (await p('POST', `${u}/piesa`, { cartier: 'centru', i })).body;
    assert.equal(pc.gata, true);
    assert.equal(pc.bani, OM.BANUTI.puzzle, 'ultima piesă completează puzzle-ul');
    pc = (await p('POST', `${u}/piesa`, { cartier: 'centru', i: 5 })).body;
    assert.equal(pc.bani, 0, 'o singură dată');
    assert.equal(one('SELECT coins FROM students WHERE id = ?', c.id).coins, b2 + OM.BANUTI.puzzle);
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'oras-puzzle-centru'", c.id));
    st = (await p('GET', `${u}/misiuni?cartier=centru`)).body;
    assert.equal(st.piese.length, 20);
    assert.equal(st.puzzle_gata, true);
    assert.equal(st.puzzle.centru, 20);
    assert.equal(st.total, 10);
  } finally {
    server.close();
  }
});

test('🛣️ Drumul mare: harta e mai mare decât orașul, drumurile se leagă, piesele și rampele sunt pe drum', async () => {
  const fs2 = require('node:fs');
  const os = require('node:os');
  // oras-lume.js importă three.js din /vendor: îl încărcăm cu un THREE gol, doar pentru planul lumii (funcții pure)
  const src = fs2.readFileSync(path.join(__dirname, '..', 'public', 'js', 'oras-lume.js'), 'utf8').replace(/^import .*three.*$/m, "const THREE = new Proxy({}, { get: () => function () { return new Proxy(this, { get: (t, k) => (k in t ? t[k] : () => {}) }); } });");
  const f = path.join(os.tmpdir(), `oras-lume-${process.pid}.mjs`);
  fs2.writeFileSync(f, src);
  try {
    const { lumeMare, PIESE } = await import('file://' + f);
    for (const [cols, rows, cartier] of [[4, 5, 'centru'], [4, 2, 'port'], [4, 2, 'sat'], [4, 2, 'parc'], [4, 6, 'personaje']]) {
      // ca plan() din oras.js: străzile la 24 m, drumul de 9 m
      const XS = Array.from({ length: cols + 1 }, (_, k) => (k - cols / 2) * 24);
      const ZS = Array.from({ length: rows + 1 }, (_, k) => (k - rows / 2) * 24);
      const g = { cols, rows, cartier, XS, ZS, MX: XS[cols] + 4.5, MZ: ZS[rows] + 4.5 };
      const L = lumeMare(g);
      assert.ok(L.RX > g.MX + 20 && L.RZ > g.MZ + 20, 'inelul e în afara orașului');
      assert.equal(L.piete.length, 4);
      for (const pt of L.piete) assert.ok(L.peDrum(pt.x, pt.z), 'piața e pe drum');
      assert.equal(L.piese.length, PIESE);
      for (const pc of L.piese) assert.ok(L.peDrum(pc.x, pc.z) || (Math.abs(pc.x) <= g.MX && Math.abs(pc.z) <= g.MZ), 'piesa e pe drum');
      for (const q of L.rampe) assert.ok(L.peDrum(q.x, q.z), 'rampa e pe drum');
      // pe inel se poate merge de jur împrejur
      for (let s = 0; s < L.traseuInel.L; s += 3) {
        const pt = L.traseuInel.punct(s);
        assert.ok(L.peDrum(pt.x, pt.z), `inelul e continuu la ${s}`);
      }
    }
  } finally {
    fs2.unlinkSync(f);
  }
});

'use strict';
// 🎒➜🏠 Puntea spre acasă (AS5): codul after-school-ului dă familiei zile de Premium o singură dată, fără card;
// linkul copilului de la centru îl leagă de contul de acasă (cardul cu raportul de seară); centrul vede doar cifre,
// iar creditele lui vin din familiile aduse care au abonament plătit. Codul centrului demo nu dă zile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.AFTER_SCHOOL;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const CC = require('../server/centru-cod');
const Produse = require('../server/produse');

test('codul centrului: forma, unic, fără cuvintele de umplutură', () => {
  assert.equal(CC.codNou('After-school „Ghiozdanul vesel” SRL', 30), 'GHIOZDANUL30');
  assert.equal(CC.codNou('Clubul Albinuța', 14), 'ALBINUTA14');
  assert.equal(CC.codNou('AS', 30), 'CENTRU30');
  assert.equal(CC.codNou('After-school demo „Ghiozdanul vesel”', 30, true), 'DEMOGHIOZDANUL30');
});

test('puntea spre acasă: codul, legarea, cardul din contul familiei, cifrele centrului, panoul platformei', async () => {
  ensureSuperadmin();
  Produse.seteaza('after_school', true);
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = (baza = '') => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + baza + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.4.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  try {
    const orgId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Ghiozdanul vesel', 'after_school')").lastInsertRowid);
    const demoId = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('After-school demo Soare', 'after_school', 1)").lastInsertRowid);
    const scoalaId = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița nr. 9', 'gradinita')").lastInsertRowid);
    const g = { id: orgId, tip: 'after_school' };
    const gr = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa III–IV', educatoare: [] }).id);
    const ana = G.adaugaCopil(g, gr, { prenume: 'Ana', nume: 'Popa', clasa: 3, scoala: 'Școala nr. 5' });
    const tokenAna = one('SELECT token FROM gr_copii WHERE id = ?', ana.id).token;
    const gd = { id: demoId, tip: 'after_school' };
    const grd = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(gd, { nume: 'Demo', educatoare: [] }).id);
    const tokenDemo = one('SELECT token FROM gr_copii WHERE id = ?', G.adaugaCopil(gd, grd, { prenume: 'Eva', clasa: 1 }).id).token;
    assert.equal(CC.codulCentrului({ id: scoalaId, type: 'gradinita', name: 'Grădinița nr. 9' }), null, 'grădinița de stat nu are cod');

    // pagina centrului: invitația la aplicația de acasă, cu codul (fără preț)
    const anonim = sesiune();
    let r = await anonim('GET', `/api/after-school/p/${tokenAna}`);
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.acasa, { cod: 'GHIOZDANUL30', zile: 30, demo: false, link: `/familie?centru=${tokenAna}` });
    assert.ok(!/lei|preț|pret/i.test(JSON.stringify(r.body.acasa)));
    // un raport de seară trimis, ca să apară în cardul din contul familiei
    run(`INSERT INTO gr_seara (org_id, grupa_id, copil_id, zi, text, joc, trimis_la, trimis_json) VALUES (?, ?, ?, ?, 'x', 'y', datetime('now'), ?)`,
      orgId, gr.id, ana.id, G.azi(), JSON.stringify({ text: 'Ana a lucrat concentrat.', joc: 'Citiți 10 minute.' }));

    // familia: își face cont, verifică linkul, leagă un copil nou (cu clasa de la centru) și primește zilele
    const f = sesiune('/api/familie');
    assert.equal((await f('POST', '/inscriere', { name: 'Elena', email: 'elena@ex.ro', password: 'parola123', acord: true })).status, 201);
    const inainte = one("SELECT premium_until FROM parents WHERE email = 'elena@ex.ro'").premium_until;
    assert.equal((await f('POST', '/copii/nou/leaga-centru', { link: 'https://x/after-school/p/gresit-gresit-gresit-1' })).status, 404);
    r = await f('POST', '/copii/nou/leaga-centru', { link: `https://jocuri.dscs.ro/after-school/p/${tokenAna}`, doar_verifica: 1 });
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body, { copil: { prenume: 'Ana', initiala: 'P', clasa: 'clasa a III-a', grupa: 'Grupa III–IV', centru: 'After-school Ghiozdanul vesel' }, zile: 30 });
    assert.equal((await f('POST', '/copii/nou/leaga-centru', { link: tokenAna })).status, 400, 'fată sau băiat');
    r = await f('POST', '/copii/nou/leaga-centru', { link: tokenAna, gender: 'F' });
    assert.equal(r.status, 201, r.text);
    assert.equal(r.body.copil.first_name, 'Ana');
    assert.equal(r.body.copil.grade, 3);
    assert.equal(r.body.premium.zile, 30);
    const dupa = one("SELECT premium_until, venit_din_org FROM parents WHERE email = 'elena@ex.ro'");
    assert.equal(dupa.venit_din_org, orgId);
    const zile = (Date.parse(dupa.premium_until) - Math.max(Date.now(), Date.parse(inainte || 0))) / 864e5;
    assert.ok(zile > 29.9 && zile < 30.1, 'zilele se adaugă la Premium-ul de bun venit');
    assert.equal((await f('POST', `/copii/${r.body.copil.id}/leaga-centru`, { link: tokenAna })).status, 409, 'deja legat');
    assert.equal((await f('POST', '/plan/cod', { cod: 'ghiozdanul30' })).status, 409, 'o singură dată pe familie');
    // cardul centrului, în contul familiei
    const eu = (await f('GET', '/eu')).body;
    assert.equal(eu.parinte.plan.cod_centru, true, 'formularul codului apare cât e pornit after-school-ul');
    Produse.seteaza('after_school', false);
    assert.equal((await f('GET', '/eu')).body.parinte.plan.cod_centru, false, 'oprit: familia nu vede formularul');
    Produse.seteaza('after_school', true);
    assert.deepEqual(eu.copii[0].centre, [{ centru: 'After-school Ghiozdanul vesel', grupa: 'Grupa III–IV', pagina: `/after-school/p/${tokenAna}`, raport: { zi: G.azi(), text: 'Ana a lucrat concentrat.', joc: 'Citiți 10 minute.', citit: false } }]);

    // o altă familie: codul scris de mână; codul demo nu dă zile; cod greșit
    const f2 = sesiune('/api/familie');
    assert.equal((await f2('POST', '/inscriere', { name: 'Dan', email: 'dan@ex.ro', password: 'parola123', acord: true })).status, 201);
    assert.equal((await f2('POST', '/plan/cod', { cod: 'NUEXISTA1' })).status, 404);
    assert.equal((await f2('POST', '/plan/cod', { cod: 'cod cu spatii!' })).status, 400);
    const codDemo = CC.codulCentrului({ id: demoId, type: 'after_school', name: 'After-school demo Soare' }).cod;
    assert.equal(codDemo, 'DEMOSOARE30');
    assert.equal((await f2('POST', '/plan/cod', { cod: codDemo })).status, 400, 'codul demo nu dă zile');
    r = await f2('POST', '/copii/nou/leaga-centru', { link: tokenDemo, doar_verifica: 1 });
    assert.equal(r.body.zile, 0, 'centrul demo: legarea merge, zilele nu');
    r = await f2('POST', '/plan/cod', { cod: ' GHIOZDANUL30 ' });
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.zile, 30);
    // abonament plătit: un credit pentru centru
    run("UPDATE parents SET abonament = 'active' WHERE email = 'dan@ex.ro'");

    // administratorul centrului: doar cifre; animatorul nu le vede
    const parola = hashPassword('parola123');
    const cont = (email, rol) => {
      const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, 'X Y', ?, 0, datetime('now'))", email, parola).lastInsertRowid);
      run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    };
    cont('adm@as.ro', 'director');
    cont('an@as.ro', 'profesor');
    const adm = sesiune();
    assert.equal((await adm('POST', '/api/auth/login', { email: 'adm@as.ro', password: 'parola123' })).status, 200);
    r = await adm('GET', `/api/after-school/${orgId}/familii`);
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body, { cod: 'GHIOZDANUL30', zile: 30, activ: true, conectate: 1, aduse: 2, coduri: 2, credite: 1, credite_pe_luna: CC.CREDITE_PE_LUNA, luni_gratuite: 0 });
    assert.ok(!/elena|dan@/i.test(r.text), 'fără nume și emailuri');
    const an = sesiune();
    assert.equal((await an('POST', '/api/auth/login', { email: 'an@as.ro', password: 'parola123' })).status, 200);
    assert.equal((await an('GET', `/api/after-school/${orgId}/familii`)).status, 403);

    // panoul platformei: lista codurilor, zilele și oprirea
    const admin = sesiune();
    assert.equal((await admin('POST', '/api/auth/login', { email: 'admin@jocuri-educative.ro', password: 'parola-admin' })).status, 200);
    assert.equal((await adm('GET', '/api/platform/coduri-centre')).status, 403);
    r = await admin('GET', '/api/platform/coduri-centre');
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.coduri.map((k) => [k.cod, k.demo, k.credite]), [['GHIOZDANUL30', false, 1], ['DEMOSOARE30', true, 0]]);
    assert.equal((await admin('PUT', '/api/platform/coduri-centre/GHIOZDANUL30', { zile: 200 })).status, 400);
    r = await admin('PUT', '/api/platform/coduri-centre/GHIOZDANUL30', { zile: 14, activ: false });
    assert.equal(r.status, 200, r.text);
    assert.equal((await anonim('GET', `/api/after-school/p/${tokenAna}`)).body.acasa, null, 'codul oprit nu mai apare pe pagina centrului');
    const f3 = sesiune('/api/familie');
    await f3('POST', '/inscriere', { name: 'Ion', email: 'ion@ex.ro', password: 'parola123', acord: true });
    assert.equal((await f3('POST', '/plan/cod', { cod: 'GHIOZDANUL30' })).status, 404, 'codul oprit nu mai merge');
  } finally {
    server.close();
    Produse.seteaza('after_school', false);
  }
});

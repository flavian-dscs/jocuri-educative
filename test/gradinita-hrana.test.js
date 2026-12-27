'use strict';
// 🍲 Hrana la grădiniță: porțiile pentru mâine, contribuția pe lună cu reportul zilelor absente (după regula și ora-limită
// puse de grădiniță), scutirea, corecția zilelor, închiderea lunii, „💰 Cât aveți de plată” la părinte, drepturile.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const { hashPassword } = require('../server/auth');
const H = require('../server/gradinita-hrana');
const Produse = require('../server/produse');

test('bani și ora României', () => {
  assert.equal(H.bani('18,50'), 1850);
  assert.equal(H.bani('18.5'), 1850);
  assert.equal(H.bani('18'), 1800);
  assert.equal(H.bani('abc'), null);
  assert.equal(H.oraRo('2026-11-13 08:00:00'), '2026-11-13 10:00'); // iarna: UTC+2
  assert.equal(H.oraRo('2026-07-01 06:30:00'), '2026-07-01 09:30'); // vara: UTC+3
  assert.equal(H.lunaPlus('2026-01', -1), '2025-12');
});

test('hrana: porții, calculul lunii cu reportul, închiderea, pagina părintelui, drepturile', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.3.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const cont = (email, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    Produse.seteaza('gradinita', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița cu PP nr. 3', 'gradinita')").lastInsertRowid);
    cont('dir@h.ro', org, 'director');
    cont('con@h.ro', org, 'contabilitate');
    cont('sec@h.ro', org, 'secretariat');
    cont('edu@h.ro', org, 'profesor');
    const [dir, con, sec, edu] = [await intra('dir@h.ro'), await intra('con@h.ro'), await intra('sec@h.ro'), await intra('edu@h.ro')];
    const gp = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Fluturașii', 'mare', 'prelungit')", org).lastInsertRowid);
    const gn = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Albinuțele', 'mica', 'normal')", org).lastInsertRowid);
    const copil = (grupa, prenume, t) => Number(run('INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, ?, ?, 5, ?)', org, grupa, prenume, 'Test', t).lastInsertRowid);
    const ana = copil(gp, 'Ana', 'tokenAnaxxxxxxxxxxxxxxxxx');
    const bogdan = copil(gp, 'Bogdan', 'tokenBogdanxxxxxxxxxxxxxx');
    copil(gn, 'Cezar', 'tokenCezarxxxxxxxxxxxxxxx');
    const B = `/api/gradinita/${org}/hrana`;

    // drepturile: educatoarea nu vede hrana; secretariatul vede, dar nu schimbă tarifele
    assert.equal((await edu('GET', `${B}/luna/2026-12`)).status, 403);
    assert.equal((await edu('GET', `${B}/portii`)).status, 403);
    assert.equal((await sec('GET', `${B}/luna/2026-12`)).status, 200);
    assert.equal((await sec('PUT', `${B}/setari`, { tarif_prelungit: '18,50' })).status, 403);
    assert.equal((await con('PUT', `${B}/setari`, { tarif_prelungit: 'mult' })).status, 400);

    // fără tarif: nimic de calculat
    let r = await con('GET', `${B}/luna/2026-12`);
    assert.equal(r.body.fara_tarif, true);
    assert.equal(r.body.randuri.length, 0);

    r = await con('PUT', `${B}/setari`, { tarif_prelungit: '18,50', tarif_normal: '', report: 'anuntate', ora_limita: '09:00', nota: 'Hotărârea CA nr. 12/2026' });
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.tarif_prelungit, 1850);

    // zilele libere: 30 noiembrie, 1 decembrie, 25–26 decembrie
    assert.equal((await sec('POST', `${B}/zile-libere`, { zi: '2026-11-30', motiv: 'Sfântul Andrei' })).status, 200);
    assert.equal((await sec('POST', `${B}/zile-libere`, { de: '2026-12-01', motiv: 'Ziua Națională' })).status, 200);
    assert.equal((await sec('POST', `${B}/zile-libere`, { de: '2026-12-25', pana: '2026-12-27', motiv: 'Crăciunul' })).body.zile, 1, 'weekendul nu se numără');
    const zileDec = H.zileGradinita(org, '2026-12').zile.length;
    assert.equal(zileDec, 23 - 2, 'decembrie 2026: 23 de zile lucrătoare, minus 1 și 25 decembrie');

    // noiembrie: Ana lipsește 10–11 (anunțat din ajun) și 12 (neanunțat); Bogdan lipsește 13 (anunțat la 10:00, după ora-limită)
    const absent = (c, zi) => run('INSERT INTO gr_prezenta (copil_id, zi, prezent, motiv) VALUES (?, ?, 0, ?)', c, zi, 'boala');
    ['2026-11-10', '2026-11-11', '2026-11-12'].forEach((z) => absent(ana, z));
    absent(bogdan, '2026-11-13');
    run("INSERT INTO gr_cereri (org_id, copil_id, grupa_id, tip, de, pana, text, created_at) VALUES (?, ?, ?, 'absenta', '2026-11-10', '2026-11-11', 'răcită', '2026-11-09 17:00:00')", org, ana, gp);
    run("INSERT INTO gr_cereri (org_id, copil_id, grupa_id, tip, de, pana, text, created_at) VALUES (?, ?, ?, 'absenta', '2026-11-13', '2026-11-13', 'medic', '2026-11-13 08:00:00')", org, bogdan, gp);

    r = await con('GET', `${B}/luna/2026-12`);
    assert.equal(r.body.inchisa, null);
    assert.equal(r.body.randuri.length, 2, 'grupa cu program normal nu are tarif');
    const randA = r.body.randuri.find((x) => x.copil_id === ana);
    const randB = r.body.randuri.find((x) => x.copil_id === bogdan);
    assert.equal(randA.zile, zileDec);
    assert.equal(randA.report_zile, 2, 'doar zilele anunțate la timp');
    assert.equal(randA.de_plata, (zileDec - 2) * 1850);
    assert.equal(randB.report_zile, 0, 'anunțat după ora-limită');

    // regula „toate”: și ziua neanunțată, și cea anunțată târziu
    await con('PUT', `${B}/setari`, { tarif_prelungit: '18,50', report: 'toate', ora_limita: '09:00' });
    r = await con('GET', `${B}/luna/2026-12`);
    assert.equal(r.body.randuri.find((x) => x.copil_id === ana).report_zile, 3);
    assert.equal(r.body.randuri.find((x) => x.copil_id === bogdan).report_zile, 1);
    // ora-limită 11:00: Bogdan a anunțat la timp
    await con('PUT', `${B}/setari`, { tarif_prelungit: '18,50', report: 'anuntate', ora_limita: '11:00', nota: 'Hotărârea CA nr. 12/2026' });
    r = await con('GET', `${B}/luna/2026-12`);
    assert.equal(r.body.randuri.find((x) => x.copil_id === bogdan).report_zile, 1);

    // scutirea (50%) și corecția zilelor (copil venit la mijlocul lunii)
    assert.equal((await sec('PUT', `${B}/copii/${bogdan}`, { scutire: 50 })).status, 403);
    assert.equal((await con('PUT', `${B}/copii/${bogdan}`, { scutire: 50 })).status, 200);
    assert.equal((await con('PUT', `${B}/luna/2026-12/corectie/${ana}`, { zile: 10, nota: 'venită pe 14' })).status, 200);
    r = await con('GET', `${B}/luna/2026-12`);
    const a2 = r.body.randuri.find((x) => x.copil_id === ana);
    const b2 = r.body.randuri.find((x) => x.copil_id === bogdan);
    assert.equal(a2.zile, 10);
    assert.ok(a2.corectat);
    assert.equal(a2.de_plata, (10 - 2) * 1850);
    assert.equal(b2.de_plata, Math.round(((zileDec - 1) * 1850) / 2));

    // părintele nu vede nimic înainte de închidere
    let p = await sesiune()('GET', '/api/gradinita/p/tokenAnaxxxxxxxxxxxxxxxxx');
    assert.equal(p.body.plata, null);

    // închiderea lunii
    assert.equal((await sec('POST', `${B}/luna/2026-12/inchide`, {})).status, 403);
    r = await con('POST', `${B}/luna/2026-12/inchide`, {});
    assert.equal(r.status, 200);
    assert.ok(r.body.inchisa);
    assert.equal((await con('POST', `${B}/luna/2026-12/inchide`, {})).status, 409);
    assert.equal((await con('PUT', `${B}/luna/2026-12/corectie/${ana}`, { zile: 5 })).status, 409, 'luna închisă nu se mai schimbă');
    // o schimbare de tarif după închidere nu schimbă luna închisă
    await con('PUT', `${B}/setari`, { tarif_prelungit: '25', report: 'anuntate', ora_limita: '11:00' });
    r = await con('GET', `${B}/luna/2026-12`);
    assert.equal(r.body.randuri.find((x) => x.copil_id === ana).de_plata, (10 - 2) * 1850);

    p = await sesiune()('GET', '/api/gradinita/p/tokenAnaxxxxxxxxxxxxxxxxx');
    assert.equal(p.body.plata.luni[0].luna, '2026-12');
    assert.equal(p.body.plata.luni[0].de_plata, (10 - 2) * 1850);
    assert.equal(p.body.plata.luni[0].report_zile, 2);
    assert.equal(p.body.plata.luni[0].platit, false);
    assert.ok(!JSON.stringify(p.body.plata).includes('Bogdan'), 'părintele vede doar copilul lui');

    // plata primită, apoi redeschiderea (blocată cât e o plată trecută)
    assert.equal((await con('PUT', `${B}/luna/2026-12/platit/${ana}`, { platit: true })).status, 200);
    p = await sesiune()('GET', '/api/gradinita/p/tokenAnaxxxxxxxxxxxxxxxxx');
    assert.equal(p.body.plata.luni[0].platit, true);
    assert.equal((await con('POST', `${B}/luna/2026-12/redeschide`)).status, 409);
    await con('PUT', `${B}/luna/2026-12/platit/${ana}`, { platit: false });
    r = await dir('POST', `${B}/luna/2026-12/redeschide`);
    assert.equal(r.status, 200);
    assert.equal(r.body.inchisa, null);
    assert.equal(one('SELECT COUNT(*) AS n FROM gr_hrana_plata WHERE org_id = ?', org).n, 0);

    // 🍲 porțiile: o zi de luni, Ana anunțată absentă; Bogdan are alergie la lapte, iar în meniu e lapte
    const zi = '2027-01-11';
    run("INSERT INTO gr_cereri (org_id, copil_id, grupa_id, tip, de, pana, text) VALUES (?, ?, ?, 'absenta', ?, ?, 'plecăm')", org, ana, gp, zi, zi);
    run('INSERT INTO gr_alergii (copil_id, alergeni) VALUES (?, ?)', bogdan, 'lapte');
    run("INSERT INTO gr_meniu (org_id, zi, masa, fel, alergeni) VALUES (?, ?, 'mic_dejun', 'Lapte cu cereale', 'lapte,gluten')", org, zi);
    r = await sec('GET', `${B}/portii?zi=${zi}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.inscrisi, 3);
    assert.equal(r.body.total, 2);
    assert.equal(r.body.grupe.find((x) => x.id === gp).portii, 1);
    assert.deepEqual(r.body.grupe.find((x) => x.id === gp).lipsesc, ['Ana Test']);
    assert.equal(r.body.alergii.length, 1);
    assert.equal(r.body.alergii[0].numar, 1);
    assert.equal(r.body.alergii[0].copii, undefined, 'secretariatul nu vede numele copiilor cu alergii');
    r = await dir('GET', `${B}/portii?zi=${zi}`);
    assert.deepEqual(r.body.alergii[0].copii, ['Bogdan Test']);
    // zi liberă: se vede că nu se gătește
    r = await dir('GET', `${B}/portii?zi=2026-12-25`);
    assert.equal(r.body.libera, 'Crăciunul');
    // fără zi: următoarea zi de grădiniță (nu weekend)
    r = await dir('GET', `${B}/portii`);
    assert.ok(![0, 6].includes(new Date(`${r.body.zi}T12:00:00Z`).getUTCDay()));
  } finally {
    Produse.seteaza('gradinita', false);
    server.close();
  }
});

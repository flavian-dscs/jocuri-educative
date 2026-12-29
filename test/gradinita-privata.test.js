'use strict';
// 🏡 Grădinița privată: setarea „privat” (directorul), fără legătura cu o școală; „💰 Situația lunară de plată” adună taxa
// lunară a programului la masă, cu reducerea pe tot; părintele vede taxa. La grădinița de stat taxa nu intră în calcul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const H = require('../server/gradinita-hrana');
const Produse = require('../server/produse');

test('grădinița privată: setarea, taxa lunară în plata lunii, pagina părintelui', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.6.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json().catch(() => null) };
    };
  };
  const intra = async (email, org, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email, hashPassword('parola123')).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
    const s = sesiune();
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
    return s;
  };
  try {
    Produse.seteaza('gradinita', true);
    const org = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Căsuța Piticilor', 'gradinita')").lastInsertRowid);
    const dir = await intra('dir@p.ro', org, 'director');
    const con = await intra('con@p.ro', org, 'contabilitate');
    const gp = Number(run("INSERT INTO gr_grupe (org_id, nume, nivel, program) VALUES (?, 'Ursuleții', 'mare', 'prelungit')", org).lastInsertRowid);
    run("INSERT INTO gr_copii (org_id, grupa_id, prenume, nume, varsta, token) VALUES (?, ?, 'Ana', 'Pop', 5, 'tokenPrivatAnaxxxxxxxxxxx')", org, gp);
    const B = `/api/gradinita/${org}`;

    // de stat la început: taxa salvată nu intră în calcul
    let r = await con('PUT', `${B}/hrana/setari`, { tarif_prelungit: '20', taxa_prelungit: '1.800' });
    assert.equal(r.status, 200);
    assert.equal(r.body.setari.taxa_prelungit, 180000, '„1.800” înseamnă 1.800 lei');
    const zile = H.zileGradinita(org, '2026-12').zile.length;
    r = await con('GET', `${B}/hrana/luna/2026-12`);
    assert.equal(r.body.privat, false);
    assert.equal(r.body.randuri[0].taxa, 0);
    assert.equal(r.body.randuri[0].de_plata, zile * 2000);

    // setarea: doar directorul; legătura cu școala dispare
    assert.equal((await con('PUT', `${B}/setari`, { privat: true })).status, 403);
    assert.equal((await dir('PUT', `${B}/setari`, { privat: true })).status, 200);
    r = await dir('GET', B);
    assert.equal(r.body.gradinita.privat, true);
    assert.deepEqual((await dir('GET', `${B}/scoala`)).body, { scoala: null, cod: null, privat: true });

    // contabilitatea bugetară nu e la privată: serverul o refuză (meniul n-o arată); pontajul rămâne
    for (const u of ['alop', 'cab', 'opme', 'forexebug', 'salarii', 'pco', 'rapoarte', 'cab.csv']) {
      const x = await con('GET', `/api/orgs/${org}/${u}`);
      assert.equal(x.status, 403, u);
      assert.match(x.body.error, /grădinițele de stat/, u);
    }
    assert.equal((await con('POST', `/api/orgs/${org}/alop`, {})).status, 403);
    assert.equal((await con('GET', `/api/orgs/${org}/pontaj`)).status, 200, 'pontajul rămâne');

    // plata lunii: masa + taxa, reducerea pe tot
    r = await con('GET', `${B}/hrana/luna/2026-12`);
    assert.equal(r.body.privat, true);
    assert.equal(r.body.randuri[0].taxa, 180000);
    assert.equal(r.body.randuri[0].de_plata, zile * 2000 + 180000);
    const ana = r.body.randuri[0].copil_id;
    assert.equal((await con('PUT', `${B}/hrana/copii/${ana}`, { scutire: 10 })).status, 200);
    r = await con('GET', `${B}/hrana/luna/2026-12`);
    assert.equal(r.body.randuri[0].de_plata, Math.round((zile * 2000 + 180000) * 0.9));
    assert.equal(r.body.randuri[0].reducere, (zile * 2000 + 180000) - Math.round((zile * 2000 + 180000) * 0.9), 'reducerea în bani, ca rândurile să dea totalul');
    // doar taxă, fără masă: rândul rămâne
    assert.equal((await con('PUT', `${B}/hrana/setari`, { tarif_prelungit: '', taxa_prelungit: '1500' })).status, 200);
    r = await con('GET', `${B}/hrana/luna/2026-12`);
    assert.equal(r.body.fara_tarif, false);
    assert.equal(r.body.randuri[0].brut, 0);
    assert.equal(r.body.randuri[0].de_plata, 135000);

    // închiderea: părintele vede taxa
    assert.equal((await con('POST', `${B}/hrana/luna/2026-12/inchide`, {})).status, 200);
    r = await sesiune()('GET', '/api/gradinita/p/tokenPrivatAnaxxxxxxxxxxx');
    assert.equal(r.status, 200);
    assert.equal(r.body.plata.luni[0].taxa, 150000);
    assert.equal(r.body.plata.luni[0].de_plata, 135000);
    assert.equal(r.body.plata.luni[0].reducere, 15000, 'părintele vede reducerea și în lei');

    // înapoi la stat: lunile închise rămân, calculul nou nu mai are taxă
    assert.equal((await dir('PUT', `${B}/setari`, { privat: false })).status, 200);
    assert.notEqual((await con('GET', `/api/orgs/${org}/cab`)).status, 403, 'de stat din nou: contabilitatea bugetară se deschide');
    r = await con('GET', `${B}/hrana/luna/2027-01`);
    assert.equal(r.body.privat, false);
    assert.equal(r.body.randuri.length, 0, 'fără tarif pe zi și fără taxă la stat: nimic de plată');
  } finally {
    Produse.seteaza('gradinita', false);
    server.close();
  }
});

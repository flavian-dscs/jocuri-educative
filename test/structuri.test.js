'use strict';
// 🏫🧸 Grădinița-structură și școala coordonatoare: directorul grădiniței dă codul, directorul școlii îl scrie în biroul
// școlii; apoi directorul, secretariatul și contabilitatea școlii intră în portalul grădiniței din contul lor, cu același rol.
// Profesorii școlii nu primesc nimic. Legătura o desface oricare dintre directori; demo cu demo.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
delete process.env.GRADINITA;
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const Produse = require('../server/produse');

test('grădinița-structură: codul, legarea din biroul școlii, accesul oamenilor școlii, desfacerea', async () => {
  ensureSuperadmin();
  Produse.seteaza('gradinita', true);
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.5.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const parola = hashPassword('parola123');
  const intra = async (email, org, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, 'Ana Pop', ?, 0, datetime('now'))", email, parola).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
    const s = sesiune();
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
    return s;
  };
  try {
    const scoala = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala Gimnazială nr. 3', 'scoala')").lastInsertRowid);
    const alta = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala nr. 7', 'scoala')").lastInsertRowid);
    const grad = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița cu Program Normal nr. 2', 'gradinita')").lastInsertRowid);
    const asId = Number(run("INSERT INTO organizations (name, type) VALUES ('After-school Albinuța', 'after_school')").lastInsertRowid);
    const gr = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa({ id: grad }, { nume: 'Grupa mică', nivel: 'mica', program: 'normal', educatoare: [] }).id);
    G.adaugaCopil({ id: grad }, gr, { prenume: 'Ioana', nume: 'Marin', varsta: 4 });

    const dirG = await intra('dir@gr.ro', grad, 'director');
    const dirS = await intra('dir@sc.ro', scoala, 'director');
    const secS = await intra('sec@sc.ro', scoala, 'secretariat');
    const ctS = await intra('ct@sc.ro', scoala, 'contabilitate');
    const profS = await intra('prof@sc.ro', scoala, 'profesor');
    const dirAlta = await intra('dir@alta.ro', alta, 'director');

    // înainte de legare: oamenii școlii nu văd grădinița
    assert.equal((await secS('GET', `/api/gradinita/${grad}`)).status, 403);
    assert.deepEqual((await secS('GET', '/api/gradinita/eu')).body.gradinite, []);

    // directorul grădiniței: codul de legare
    let r = await dirG('GET', `/api/gradinita/${grad}/scoala`);
    assert.equal(r.status, 200, r.text);
    assert.equal(r.body.scoala, null);
    assert.match(r.body.cod, /^GR-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    const cod = r.body.cod;
    // after-school-ul nu are școală coordonatoare
    const dirAS = await intra('dir@as.ro', asId, 'director');
    Produse.seteaza('after_school', true);
    assert.equal((await dirAS('GET', `/api/after-school/${asId}/scoala`)).status, 404);
    Produse.seteaza('after_school', false);

    // biroul școlii: lista (goală), cine o vede, cine leagă
    r = await secS('GET', `/api/orgs/${scoala}/structuri`);
    assert.deepEqual(r.body, { deschis: true, structuri: [], poate_lega: false });
    assert.equal((await profS('GET', `/api/orgs/${scoala}/structuri`)).status, 403, 'profesorul nu');
    assert.equal((await secS('POST', `/api/orgs/${scoala}/structuri`, { cod })).status, 403, 'secretariatul nu leagă');
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: 'abc' })).status, 400);
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: 'GR-AAAA-AAAA' })).status, 404);
    r = await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: cod.toLowerCase().replace(/-/g, ' ') });
    assert.equal(r.status, 201, r.text);
    assert.equal(r.body.gradinita.name, 'Grădinița cu Program Normal nr. 2');
    assert.equal((await dirAlta('POST', `/api/orgs/${alta}/structuri`, { cod })).status, 404, 'codul merge o singură dată');

    // după legare: lista din biroul școlii, fără nume de copii
    r = await ctS('GET', `/api/orgs/${scoala}/structuri`);
    assert.equal(r.body.structuri.length, 1);
    assert.equal(r.body.structuri[0].copii, 1);
    assert.ok(!/Ioana|Marin/.test(r.text));

    // oamenii școlii intră în portalul grădiniței cu rolul lor; profesorul nu
    r = await secS('GET', '/api/gradinita/eu');
    assert.deepEqual(r.body.gradinite.map((o) => [o.id, o.role, o.prin_scoala]), [[grad, 'secretariat', 'Școala Gimnazială nr. 3']]);
    r = await secS('GET', `/api/gradinita/${grad}`);
    assert.equal(r.status, 200, r.text);
    assert.deepEqual(r.body.gradinita.prin_scoala, { id: scoala, name: 'Școala Gimnazială nr. 3' });
    assert.equal(r.body.poate.grupe, true);
    r = await ctS('GET', `/api/gradinita/${grad}/hrana/luna/2026-12`);
    assert.equal(r.status, 200, r.text);
    r = await dirS('GET', `/api/gradinita/${grad}`);
    assert.equal(r.body.gradinita.role, 'director');
    assert.equal((await profS('GET', `/api/gradinita/${grad}`)).status, 403);
    assert.deepEqual((await profS('GET', '/api/gradinita/eu')).body.gradinite, []);
    // directorul grădiniței vede școala; nu poate face alt cod cât e legată
    r = await dirG('GET', `/api/gradinita/${grad}`);
    assert.deepEqual(r.body.gradinita.scoala, { id: scoala, name: 'Școala Gimnazială nr. 3' });
    assert.equal(r.body.gradinita.prin_scoala, null);
    assert.equal((await dirG('POST', `/api/gradinita/${grad}/scoala/cod-nou`)).status, 409);

    // altă școală nu o poate desface; directorul școlii da
    assert.equal((await dirAlta('DELETE', `/api/orgs/${alta}/structuri/${grad}`)).status, 404);
    assert.equal((await secS('DELETE', `/api/orgs/${scoala}/structuri/${grad}`)).status, 403);
    assert.equal((await dirS('DELETE', `/api/orgs/${scoala}/structuri/${grad}`)).status, 200);
    assert.equal((await secS('GET', `/api/gradinita/${grad}`)).status, 403);

    // se leagă iar, apoi o desface directorul grădiniței
    const cod2 = (await dirG('GET', `/api/gradinita/${grad}/scoala`)).body.cod;
    assert.notEqual(cod2, cod);
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: cod2 })).status, 201);
    assert.equal((await dirG('PUT', `/api/gradinita/${grad}/setari`, { privat: true })).status, 409, 'o structură nu devine privată');
    assert.equal((await secS('PUT', `/api/gradinita/${grad}/setari`, { privat: true })).status, 403);
    assert.equal((await dirG('DELETE', `/api/gradinita/${grad}/scoala`)).status, 200);
    assert.deepEqual((await ctS('GET', `/api/orgs/${scoala}/structuri`)).body.structuri, []);

    // o grădiniță privată nu se leagă
    const priv = Number(run("INSERT INTO organizations (name, type, privat) VALUES ('Grădinița Piticot', 'gradinita', 1)").lastInsertRowid);
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: require('../server/structuri').codLegare(priv) })).status, 400);
    // demo doar cu demo; comutatorul oprit ascunde totul în biroul școlii
    const demoG = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('Grădinița demo', 'gradinita', 1)").lastInsertRowid);
    const codDemo = require('../server/structuri').codLegare(demoG);
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: codDemo })).status, 400);
    Produse.seteaza('gradinita', false);
    assert.deepEqual((await secS('GET', `/api/orgs/${scoala}/structuri`)).body, { deschis: false, structuri: [], poate_lega: false });
    assert.equal((await dirS('POST', `/api/orgs/${scoala}/structuri`, { cod: cod2 })).status, 403);
  } finally {
    Produse.seteaza('gradinita', false);
    server.close();
  }
});

test('⏱️ pontajul grădiniței-structură: educatoarele îl trec la școala coordonatoare, școala îl vede și îl semnează', async () => {
  ensureSuperadmin();
  Produse.seteaza('gradinita', true);
  require('../server/structuri');
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const parola = hashPassword('parola123');
  const intra = async (email, org, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, email.split('@')[0], parola).lastInsertRowid);
    run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', org, id, rol);
    let cookie = '';
    const s = async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': '10.6.0.' + Math.floor(Math.random() * 250) }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200);
    s.id = id;
    return s;
  };
  try {
    const scoala = Number(run("INSERT INTO organizations (name, type) VALUES ('Școala nr. 9', 'scoala')").lastInsertRowid);
    const grad = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Licurici', 'gradinita')").lastInsertRowid);
    const libera = Number(run("INSERT INTO organizations (name, type) VALUES ('Grădinița Fluturaș', 'gradinita')").lastInsertRowid);
    run('INSERT INTO gr_structuri (gradinita_id, scoala_id) VALUES (?, ?)', grad, scoala);
    const ed = await intra('ed.licurici@t.ro', grad, 'profesor');
    const edLibera = await intra('ed.fluturas@t.ro', libera, 'profesor');
    const sec = await intra('sec.sc9@t.ro', scoala, 'secretariat');
    const dir = await intra('dir.sc9@t.ro', scoala, 'director');
    const zi = new Date().toISOString().slice(0, 10);
    const luna = zi.slice(0, 7);

    // /auth/me spune unde e școala coordonatoare (meniul și linkul „⏱️ Pontajul meu”)
    const me = (await ed('GET', '/api/auth/me')).body;
    assert.equal(me.orgs.find((o) => o.id === grad).scoala_coord, scoala);

    // la grădiniță nu se mai trece: se trece la școală
    const laGr = await ed('POST', `/api/orgs/${grad}/pontaj`, { zi, ore: 4, activitate: 'Activități cu grupa mică' });
    assert.equal(laGr.status, 409);
    assert.match(laGr.body.error, /structură a școlii „Școala nr\. 9”/);
    assert.equal((await ed('GET', `/api/orgs/${grad}/pontaj`)).body.la_scoala.id, scoala);

    const r = await ed('POST', `/api/orgs/${scoala}/pontaj`, { zi, ore: 4, activitate: 'Activități cu grupa mică' });
    assert.equal(r.status, 201);
    const eu = (await ed('GET', `/api/orgs/${scoala}/pontaj?luna=${luna}`)).body;
    assert.equal(eu.eu.length, 1);
    assert.equal(eu.structura.name, 'Grădinița Licurici');
    assert.equal(eu.vede_tot, false, 'educatoarea vede doar orele ei');
    assert.equal(eu.poate_semna, false);
    assert.equal(eu.persoane, null);

    // altă grădiniță (nelegată) nu poate trece ore la școală; nici educatoarea nu șterge orele altcuiva
    assert.equal((await edLibera('POST', `/api/orgs/${scoala}/pontaj`, { zi, ore: 2, activitate: 'x' })).status, 403);
    assert.equal((await edLibera('GET', `/api/orgs/${scoala}/pontaj`)).status, 403);

    // secretariatul școlii vede orele educatoarei, cu grădinița ei; CSV-ul o arată la fel
    const tot = (await sec('GET', `/api/orgs/${scoala}/pontaj?luna=${luna}`)).body;
    const p = tot.persoane.find((x) => x.id === ed.id);
    assert.ok(p && p.ore === 4 && p.structura === 'Grădinița Licurici' && p.rol === 'profesor');
    const csv = await sec('GET', `/api/orgs/${scoala}/pontaj.csv?luna=${luna}`);
    assert.match(csv.text, /Educatoare · Grădinița Licurici/);

    // directorul școlii semnează; luna e blocată și pentru educatoare
    assert.equal((await dir('POST', `/api/orgs/${scoala}/pontaj/semnaturi`, { luna, user_id: ed.id })).status, 201);
    assert.equal((await ed('POST', `/api/orgs/${scoala}/pontaj`, { zi, ore: 1, activitate: 'încă o oră' })).status, 409);
    assert.equal((await ed('DELETE', `/api/orgs/${scoala}/pontaj/${r.body.intrare.id}`)).status, 409);

    // fără legătură (desfăcută): educatoarea nu mai trece ore la școală
    run('DELETE FROM gr_structuri WHERE gradinita_id = ?', grad);
    assert.equal((await ed('POST', `/api/orgs/${scoala}/pontaj`, { zi, ore: 1, activitate: 'x' })).status, 403);
    assert.equal((await ed('POST', `/api/orgs/${grad}/pontaj`, { zi, ore: 1, activitate: 'la grădiniță, din nou' })).status, 201);
  } finally {
    server.close();
  }
});

'use strict';
// 📒 Registrul de intrări-ieșiri și 📄 adeverințele elevilor: numerotarea, anularea, permisiunile, datele care nu se salvează. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const REG = require('../server/routes/secretariat');

test('modelele de adeverință au câmpurile cunoscute, iar completarea lasă CNP-ul și domiciliul pentru tipărire', () => {
  for (const [cheie, m] of Object.entries(REG.MODELE)) {
    assert.ok(m.text.includes('{elev}'), `${cheie}: are numele elevului`);
    for (const [, k] of m.text.matchAll(/\{(\w+)\}/g)) assert.ok(REG.CAMPURI.includes(k), `${cheie}: câmp necunoscut {${k}}`);
    assert.ok(!/[şţŞŢ]/.test(m.text + m.titlu), `${cheie}: diacritice cu sedilă`);
  }
  const t = REG.completeaza('{elevul} {elev}{identificare}, din {domiciliu}, {scop}', { elevul: 'eleva', elev: 'Pop Ana', scop: 'bursă' });
  assert.equal(t, 'eleva Pop Ana{identificare}, din {domiciliu}, bursă');
  assert.equal(REG.nrText({ nr: 7, data: '2026-03-09' }), '7/09.03.2026');
});

test('registrul: numere continue pe an, primul număr, ordinea zilelor, anulare, termene, permisiuni, adeverințe', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
  };
  const login = async (email) => {
    const s = sesiune();
    assert.equal((await s('POST', '/api/auth/login', { email, password: 'demo1234' })).status, 200);
    return (m, u, b) => s(m, '/api' + u, b);
  };
  try {
    const org = one("SELECT org_id FROM org_members m JOIN users u ON u.id = m.user_id WHERE u.email = 'secretariat@scoala-demo.ro'").org_id;
    const sec = await login('secretariat@scoala-demo.ro');
    const director = await login('director@scoala-demo.ro');
    const contabil = await login('contabil@scoala-demo.ro');
    const profesor = await login('invatatoare@scoala-demo.ro');

    // permisiunile: doar directorul și secretariatul
    for (const s of [contabil, profesor]) {
      assert.equal((await s('GET', `/orgs/${org}/registru`)).status, 403);
      assert.equal((await s('GET', `/orgs/${org}/adeverinte-elevi`)).status, 403);
      assert.equal((await s('POST', `/orgs/${org}/registru`, { tip: 'intrare', data: '2026-01-05', emitent: 'ISJ', continut: 'Adresă' })).status, 403);
      assert.equal((await s('GET', `/orgs/${org}/registru.csv`)).status, 403);
    }
    assert.equal((await director('GET', `/orgs/${org}/registru`)).status, 200);

    // un an în care nu e nimic: primul număr se poate stabili, apoi numerotarea e continuă
    const an = 2025;
    let g = await sec('GET', `/orgs/${org}/registru?an=${an}`);
    assert.equal(g.status, 200);
    assert.equal(g.body.randuri.length, 0);
    assert.equal(g.body.poate_start, true);
    assert.equal((await sec('PUT', `/orgs/${org}/registru/start`, { an, start: 120 })).status, 200);
    const nou = (v) => sec('POST', `/orgs/${org}/registru`, { tip: 'intrare', emitent: 'Inspectoratul Școlar', continut: 'Adresă de test', ...v });
    const a = await nou({ data: `${an}-03-10`, termen: `${an}-03-20` });
    assert.equal(a.status, 201);
    assert.equal(a.body.numar, `120/10.03.${an}`);
    const b = await nou({ tip: 'iesire', data: `${an}-03-12`, emitent: 'Inspectoratul Școlar', continut: 'Răspuns', raspuns_la: a.body.rand.id });
    assert.equal(b.body.numar, `121/12.03.${an}`);
    assert.equal((await nou({ data: `${an}-03-11` })).status, 400, 'o dată mai veche decât ultimul număr');
    assert.equal((await nou({ data: '2099-01-01' })).status, 400, 'o dată din viitor');
    assert.equal((await nou({ data: `${an}-03-12`, emitent: 'x' })).status, 400, 'emitent prea scurt');
    assert.equal((await sec('PUT', `/orgs/${org}/registru/start`, { an, start: 1 })).status, 409, 'după primul număr nu se mai schimbă');
    const c = await nou({ data: `${an}-03-12` });
    assert.equal(c.body.numar, `122/12.03.${an}`);

    // anularea: rândul rămâne, cu motiv; numărul nu se refolosește; nu se mai modifică
    assert.equal((await sec('POST', `/orgs/${org}/registru/${c.body.rand.id}/anuleaza`, { motiv: 'x' })).status, 400);
    assert.equal((await sec('POST', `/orgs/${org}/registru/${c.body.rand.id}/anuleaza`, { motiv: 'Înregistrat de două ori' })).status, 200);
    assert.equal((await sec('PUT', `/orgs/${org}/registru/${c.body.rand.id}`, { emitent: 'Altcineva', continut: 'Alt conținut' })).status, 409);
    const d = await nou({ data: `${an}-03-13` });
    assert.equal(d.body.numar, `123/13.03.${an}`);
    g = await sec('GET', `/orgs/${org}/registru?an=${an}`);
    assert.deepEqual(g.body.randuri.map((r) => r.nr).sort(), [120, 121, 122, 123]);
    const anulat = g.body.randuri.find((r) => r.nr === 122);
    assert.ok(anulat.anulat_la && anulat.anulat_motiv === 'Înregistrat de două ori');
    const intr = g.body.randuri.find((r) => r.nr === 120);
    assert.deepEqual(intr.raspunsuri, [`121/12.03.${an}`]);
    assert.equal(g.body.randuri.find((r) => r.nr === 121).raspuns_la_text, `120/10.03.${an}`);
    // căutarea după număr și după cuvânt
    assert.deepEqual((await sec('GET', `/orgs/${org}/registru?an=${an}&q=121`)).body.randuri.map((r) => r.nr), [121]);
    assert.deepEqual((await sec('GET', `/orgs/${org}/registru?an=${an}&q=Răspuns`)).body.randuri.map((r) => r.nr), [121]);
    // exportul pentru Excel
    const csv = await sec('GET', `/orgs/${org}/registru.csv?an=${an}&luna=${an}-03`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Înregistrat de două ori/);

    // termenele: o intrare cu termen apropiat apare; după răspuns sau „rezolvat” dispare
    const azi = new Date().toISOString().slice(0, 10);
    const peste3 = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10);
    const t = await nou({ data: azi, termen: peste3, continut: 'Cerere cu termen' });
    assert.equal(t.status, 201);
    g = await sec('GET', `/orgs/${org}/registru`);
    assert.ok(g.body.termene.some((x) => x.id === t.body.rand.id));
    assert.equal((await sec('POST', `/orgs/${org}/registru/${t.body.rand.id}/rezolvat`, {})).status, 200);
    g = await sec('GET', `/orgs/${org}/registru`);
    assert.ok(!g.body.termene.some((x) => x.id === t.body.rand.id));

    // adeverințele: fiecare elev primește număr de ieșire în registru și cod; CNP-ul nu ajunge pe server
    const ad = await sec('GET', `/orgs/${org}/adeverinte-elevi`);
    assert.equal(ad.status, 200);
    const clasa = ad.body.clase.find((x) => x.elevi.length >= 3);
    const ids = clasa.elevi.slice(0, 3).map((e) => e.id);
    assert.equal((await sec('POST', `/orgs/${org}/adeverinte-elevi`, { model: 'transport', scop: 'x', elevi: ids })).status, 400);
    assert.equal((await sec('POST', `/orgs/${org}/adeverinte-elevi`, { model: 'transport', scop: 'abonament', elevi: [999999] })).status, 400);
    const urm = (await sec('GET', `/orgs/${org}/registru`)).body.urmatorul;
    const e = await sec('POST', `/orgs/${org}/adeverinte-elevi`, { model: 'transport', scop: 'obținerea abonamentului de transport', elevi: ids, cnp: '5000101123456' });
    assert.equal(e.status, 201);
    assert.equal(e.body.adeverinte.length, 3);
    assert.deepEqual(e.body.adeverinte.map((x) => x.nr), [urm, urm + 1, urm + 2]);
    assert.equal(e.body.secretar, 'Gabriela Ionescu');
    for (const x of e.body.adeverinte) {
      assert.match(x.cod, /^AE-[0-9A-F]{8}$/);
      assert.ok(x.text.includes(x.elev) && x.text.includes(`clasa ${x.clasa.replace(/^Clasa /, '')}`), 'textul are numele și clasa');
      assert.ok(!/clasa Clasa/i.test(x.text), 'fără „clasa Clasa”');
      assert.ok(x.text.includes('{domiciliu}') || !REG.MODELE.transport.text.includes('{domiciliu}'), 'domiciliul rămâne de scris la tipărire');
    }
    const salvat = JSON.stringify(all('SELECT * FROM adev_emise WHERE org_id = ?', org)) + JSON.stringify(all('SELECT * FROM reg_randuri WHERE org_id = ?', org));
    assert.ok(!salvat.includes('5000101123456'), 'CNP-ul nu se salvează');
    const rand = one('SELECT r.* FROM reg_randuri r JOIN adev_emise a ON a.reg_id = r.id WHERE a.cod = ?', e.body.adeverinte[0].cod);
    assert.equal(rand.tip, 'iesire');
    assert.match(rand.emitent, /la cerere/);
    // un rând de adeverință își păstrează emitentul și conținutul
    assert.equal((await sec('PUT', `/orgs/${org}/registru/${rand.id}`, { emitent: 'Altcineva', continut: 'Alt text', dosar: '3-2' })).status, 200);
    const dupa = one('SELECT emitent, continut, dosar FROM reg_randuri WHERE id = ?', rand.id);
    assert.equal(dupa.emitent, rand.emitent);
    assert.equal(dupa.continut, rand.continut);
    assert.equal(dupa.dosar, '3-2');

    // retipărirea și verificarea publică (fără numele elevului)
    const emisa = one('SELECT id FROM adev_emise WHERE cod = ?', e.body.adeverinte[0].cod);
    const re = await sec('GET', `/orgs/${org}/adeverinte-elevi/${emisa.id}`);
    assert.equal(re.status, 200);
    assert.equal(re.body.adeverinte[0].cod, e.body.adeverinte[0].cod);
    assert.equal((await contabil('GET', `/orgs/${org}/adeverinte-elevi/${emisa.id}`)).status, 403);
    const v = await sesiune()('GET', `/api/adeverinte-scoala/${e.body.adeverinte[0].cod}`);
    assert.equal(v.status, 200);
    assert.equal(v.body.numar, e.body.adeverinte[0].numar);
    assert.equal(v.body.anulata, false);
    const tot = JSON.stringify(v.body);
    assert.ok(!tot.includes(e.body.adeverinte[0].elev.split(' ')[0]), 'verificarea nu arată numele elevului');
    assert.ok(!tot.includes(clasa.nume), 'verificarea nu arată clasa');
    assert.equal((await sesiune()('GET', '/api/adeverinte-scoala/AE-00000000')).status, 404);
    // anulată în registru → verificarea spune că e anulată
    await sec('POST', `/orgs/${org}/registru/${rand.id}/anuleaza`, { motiv: 'Greșeală la scop' });
    assert.equal((await sesiune()('GET', `/api/adeverinte-scoala/${e.body.adeverinte[0].cod}`)).body.anulata, true);

    // modelul școlii: textul se schimbă, cere numele elevului, se poate readuce cel inițial
    assert.equal((await sec('PUT', `/orgs/${org}/adeverinte-elevi/modele/elev`, { titlu: 'Adeverință', text: 'Fără nume' })).status, 400);
    assert.equal((await sec('PUT', `/orgs/${org}/adeverinte-elevi/modele/elev`, { titlu: 'Adeverință', text: 'Se adeverește că {elev} {cnp}' })).status, 400);
    assert.equal((await sec('PUT', `/orgs/${org}/adeverinte-elevi/modele/elev`, { titlu: 'Adeverința școlii', text: 'Textul școlii pentru {elev}, {clasa}.' })).status, 200);
    let m = (await sec('GET', `/orgs/${org}/adeverinte-elevi`)).body.modele.find((x) => x.cheie === 'elev');
    assert.equal(m.schimbat, true);
    assert.equal(m.titlu, 'Adeverința școlii');
    assert.equal((await sec('PUT', `/orgs/${org}/adeverinte-elevi/modele/elev`, { implicit: true })).status, 200);
    m = (await sec('GET', `/orgs/${org}/adeverinte-elevi`)).body.modele.find((x) => x.cheie === 'elev');
    assert.equal(m.schimbat, false);
    assert.equal((await contabil('PUT', `/orgs/${org}/adeverinte-elevi/modele/elev`, { implicit: true })).status, 403);
  } finally {
    server.close();
  }
});

test('școala demo: registrul are intrări, ieșiri, un număr anulat, un termen și adeverințe', () => {
  const { creeaza } = require('../server/demo-scoala');
  const log = console.log;
  console.log = () => {};
  const r = creeaza();
  console.log = log;
  const org = r?.org || one('SELECT id FROM organizations WHERE demo = 1').id;
  const rows = all('SELECT * FROM reg_randuri WHERE org_id = ? ORDER BY nr', org);
  assert.ok(rows.length >= 10);
  assert.deepEqual(rows.map((x) => x.nr), rows.map((_, i) => i + 1), 'numere continue, de la 1');
  assert.ok(rows.some((x) => x.anulat_la));
  assert.ok(rows.some((x) => x.raspuns_la));
  assert.ok(REG.termene(org).length >= 1);
  assert.ok(all('SELECT 1 FROM adev_emise WHERE org_id = ?', org).length >= 3);
});

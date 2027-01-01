'use strict';
// 🕐 Plata cu ora: cadrul didactic trece orele și trimite luna, directorul aprobă (luna se blochează), secretariatul trece ore
// și pentru cadrele didactice asociate, contabilitatea descarcă statul. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('plata cu ora: ore, trimitere, aprobare, blocare, stat', async () => {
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
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, body: ct.includes('json') ? await res.json() : await res.text() };
    };
  };
  const intra = async (email) => {
    const c = sesiune();
    assert.equal((await c('POST', '/auth/login', { email, password: 'demo1234' })).status, 200, email);
    return c;
  };
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const dir = await intra('director@scoala-demo.ro');
    const prof = await intra('invatator4@scoala-demo.ro');
    const sec = await intra('secretariat@scoala-demo.ro');
    const cont = await intra('contabil@scoala-demo.ro');
    const azi = new Date().toISOString().slice(0, 10);
    const luna = azi.slice(0, 7);
    const eu = `u:${one("SELECT id FROM users WHERE email = 'invatator4@scoala-demo.ro'").id}`;

    // datele demo: luna trecută aprobată, luna aceasta în lucru
    let r = await cont('GET', `/orgs/${org}/pco`);
    assert.equal(r.status, 200);
    assert.equal(r.body.pot.vede_tot, true);
    assert.equal(r.body.pot.aproba, false);
    assert.ok(r.body.persoane.some((p) => p.extern && p.nume === 'Victor Neagu'), 'cadrul didactic asociat din demo');

    // profesorul își trece orele; vede doar ale lui
    r = await prof('POST', `/orgs/${org}/pco/ore`, { zi: azi, ore: 2, clasa: 'Clasa a IV-a A', disciplina: 'Limba engleză', motiv: 'post_vacant' });
    assert.equal(r.status, 201);
    assert.equal((await prof('POST', `/orgs/${org}/pco/ore`, { zi: azi, ore: 1, disciplina: 'Matematică', motiv: 'suplinire' })).status, 400, 'la suplinire trebuie colegul');
    assert.equal((await prof('POST', `/orgs/${org}/pco/ore`, { zi: azi, ore: 9, disciplina: 'Matematică', motiv: 'post_vacant' })).status, 400, 'cel mult 10 ore pe zi');
    assert.equal((await prof('POST', `/orgs/${org}/pco/ore`, { zi: '2099-01-05', ore: 1, disciplina: 'Matematică' })).status, 400);
    const altul = `u:${one("SELECT id FROM users WHERE email = 'profesor@scoala-demo.ro'").id}`;
    assert.equal((await prof('POST', `/orgs/${org}/pco/ore`, { persoana: altul, zi: azi, ore: 1, disciplina: 'Matematică' })).status, 403, 'nu trece ore pentru alții');
    r = await prof('GET', `/orgs/${org}/pco`);
    assert.equal(r.body.pot.vede_tot, false);
    assert.equal(r.body.persoane.length, 1);
    assert.equal(r.body.persoane[0].cheie, eu);
    assert.equal(r.body.persoane[0].total, 2);

    // trimite luna; după trimitere nu mai poate schimba, secretariatul da
    assert.equal((await prof('PUT', `/orgs/${org}/pco/luna`, { luna, actiune: 'trimite' })).status, 200);
    assert.equal((await prof('POST', `/orgs/${org}/pco/ore`, { zi: azi, ore: 1, disciplina: 'Matematică' })).status, 409);
    assert.equal((await prof('PUT', `/orgs/${org}/pco/luna`, { luna, actiune: 'aproba' })).status, 403);
    r = await sec('POST', `/orgs/${org}/pco/ore`, { persoana: eu, zi: azi, ore: 1, clasa: 'Clasa a IV-a A', disciplina: 'Matematică', motiv: 'suplinire', inlocuit: 'Ana Popa' });
    assert.equal(r.status, 201, 'secretariatul corectează o lună trimisă');
    assert.equal((await sec('PUT', `/orgs/${org}/pco/luna`, { luna, persoana: eu, actiune: 'aproba' })).status, 403, 'doar directorul aprobă');

    // directorul aprobă: luna se blochează pentru toți; redeschide
    assert.equal((await dir('PUT', `/orgs/${org}/pco/luna`, { luna, persoana: eu, actiune: 'aproba' })).status, 200);
    assert.equal((await sec('POST', `/orgs/${org}/pco/ore`, { persoana: eu, zi: azi, ore: 1, disciplina: 'Matematică' })).status, 409);
    assert.equal((await sec('DELETE', `/orgs/${org}/pco/ore/${r.body.ora.id}`)).status, 409);

    // statul: doar lunile aprobate (cu totalul), sau toate
    let csv = await cont('GET', `/orgs/${org}/pco.csv?luna=${luna}`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Laura Ene/);
    assert.match(csv.body, /Ana Popa/, 'colegul suplinit apare în detaliu');
    assert.doesNotMatch(csv.body, /Victor Neagu/, 'luna lui nu e aprobată');
    csv = await cont('GET', `/orgs/${org}/pco.csv?luna=${luna}&toate=1`);
    // demo-ul trece orele lui Victor doar în zilele lucrătoare de până azi: în primele zile ale lunii (1 ianuarie) poate să nu aibă încă
    const areVictor = one("SELECT COUNT(*) AS n FROM pco_ore o JOIN pco_externi e ON o.persoana = 'e:' || e.id WHERE e.nume = 'Victor Neagu' AND o.org_id = ? AND substr(o.zi, 1, 7) = ?", org, luna)?.n > 0;
    if (areVictor) assert.match(csv.body, /Victor Neagu/);
    else assert.match(csv.body, /Laura Ene/);
    assert.equal((await prof('GET', `/orgs/${org}/pco.csv?luna=${luna}`)).status, 403);

    // statul se descarcă prin fetch (descarca.js): antetul dă tipul, numele (cu „-toate”) și BOM-ul pentru Excel
    const brut = async (cookieDe, url) => {
      const c = cookieDe ? await (async () => {
        const r = await fetch(`${root}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: cookieDe, password: 'demo1234' }) });
        return r.headers.get('set-cookie').split(';')[0];
      })() : '';
      const t0 = Date.now();
      const res = await fetch(root + '/api' + url, { headers: c ? { cookie: c } : {} });
      return { res, octeti: Buffer.from(await res.arrayBuffer()), ms: Date.now() - t0 };
    };
    for (const [email, toate, nume] of [
      ['contabil@scoala-demo.ro', false, `plata-cu-ora-${luna}.csv`],
      ['director@scoala-demo.ro', true, `plata-cu-ora-${luna}-toate.csv`],
      ['secretariat@scoala-demo.ro', true, `plata-cu-ora-${luna}-toate.csv`],
    ]) {
      const { res, octeti, ms } = await brut(email, `/orgs/${org}/pco.csv?luna=${luna}${toate ? '&toate=1' : ''}`);
      assert.equal(res.status, 200, email);
      assert.equal(res.headers.get('content-type'), 'text/csv; charset=utf-8');
      assert.equal(res.headers.get('content-disposition'), `attachment; filename="${nume}"`);
      assert.equal(octeti.subarray(0, 3).toString('hex'), 'efbbbf', 'BOM UTF-8 (diacriticele în Excel)');
      const text = octeti.toString('utf8');
      assert.match(text, toate ? /· toate"/ : /doar lunile aprobate/);
      assert.match(text, /"Numele și prenumele"/, 'diacriticele rămân UTF-8');
      assert.match(text, /"TOTAL"/);
      assert.ok(ms < 1000, `statul vine repede (${ms} ms)`);
    }
    assert.equal((await brut(null, `/orgs/${org}/pco.csv?luna=${luna}&toate=1`)).res.status, 401, 'fără cont: 401 (JSON), nu o pagină');
    const refuz = await brut('invatator4@scoala-demo.ro', `/orgs/${org}/pco.csv?luna=${luna}&toate=1`);
    assert.equal(refuz.res.status, 403, 'profesorul nu descarcă statul școlii');
    assert.match(JSON.parse(refuz.octeti.toString('utf8')).error, /directorul, secretariatul și contabilitatea/, 'mesajul pe care îl arată descarca.js');
    assert.equal((await brut('contabil@scoala-demo.ro', `/orgs/${org}/pco.csv?luna=nu-e-luna&toate=1`)).res.status, 200, 'o lună greșită devine luna curentă');

    assert.equal((await dir('PUT', `/orgs/${org}/pco/luna`, { luna, persoana: eu, actiune: 'redeschide' })).status, 200);
    assert.equal((await prof('DELETE', `/orgs/${org}/pco/ore/${r.body.ora.id}`)).status, 200, 'după redeschidere se poate corecta');

    // cadru didactic asociat: doar directorul și secretariatul îl adaugă
    assert.equal((await cont('POST', `/orgs/${org}/pco/externi`, { nume: 'X' })).status, 403);
    const ext = await sec('POST', `/orgs/${org}/pco/externi`, { nume: 'Irina Pavel', functie: 'Profesor de religie' });
    assert.equal(ext.status, 201);
    assert.equal((await sec('POST', `/orgs/${org}/pco/ore`, { persoana: ext.body.persoana.cheie, zi: azi, ore: 1, disciplina: 'Religie', motiv: 'asociat' })).status, 201);

    // personalul de proiect nu vede plata cu ora
    const pr = await dir('POST', `/orgs/${org}/members`, { name: 'Expert Proiect', email: 'expert@exemplu.ro', role: 'proiect' });
    assert.equal(pr.status, 201);
    const ex = sesiune();
    await ex('POST', '/auth/login', { email: 'expert@exemplu.ro', password: pr.body.tempPassword });
    await ex('POST', '/auth/password', { current: pr.body.tempPassword, password: 'parola-noua-1' });
    assert.equal((await ex('GET', `/orgs/${org}/pco`)).status, 403);
  } finally {
    server.close();
  }
});

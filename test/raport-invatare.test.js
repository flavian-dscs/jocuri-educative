'use strict';
// 🧭 Raportul învățării: cine îl vede, forma pentru inspectorat (fără nume, „sub 5”), măsurile, numărul din registru. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one, all } = require('../server/db');
const RI = require('../server/routes/raport-invatare');

/** Toate valorile dintr-un obiect, pe drumul lor (ca să căutăm numere mici de copii scăpate). */
function* valori(o, drum = '') {
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) yield* valori(v, `${drum}.${k}`);
  else yield [drum, o];
}

test('raportul învățării: permisiuni, forma pentru inspectorat, măsuri, număr din registru, Excel', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const login = async (email) => {
    let cookie = '';
    const s = async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: res.headers.get('content-type')?.includes('json') ? await res.json() : await res.text() };
    };
    assert.equal((await s('POST', '/auth/login', { email, password: 'demo1234' })).status, 200);
    return s;
  };
  try {
    const org = one("SELECT org_id FROM org_members m JOIN users u ON u.id = m.user_id WHERE u.email = 'director@scoala-demo.ro'").org_id;
    const director = await login('director@scoala-demo.ro');
    const inv = await login('invatatoare@scoala-demo.ro');
    const sec = await login('secretariat@scoala-demo.ro');
    const contabil = await login('contabil@scoala-demo.ro');

    for (const s of [sec, contabil]) assert.equal((await s('GET', `/orgs/${org}/raport-invatare`)).status, 403, 'personalul biroului nu vede rezultatele copiilor');

    const r = await director('GET', `/orgs/${org}/raport-invatare`);
    assert.equal(r.status, 200);
    assert.equal(r.body.forma, 'intern');
    assert.equal(r.body.poate_edita, true);
    assert.ok(r.body.perioade.length >= 2);
    assert.ok(Array.isArray(r.body.profesori));
    assert.equal(r.body.pe_scurt.length, 3);

    // forma pentru inspectorat: fără învățători, fără activitatea lor, fără nume de copii
    const ri = await director('GET', `/orgs/${org}/raport-invatare?forma=inspectorat`);
    assert.equal(ri.body.forma, 'inspectorat');
    assert.equal(ri.body.profesori, null);
    assert.ok(ri.body.pe_clase.every((c) => c.invatator === null));
    const tot = JSON.stringify(ri.body);
    for (const s of all('SELECT first_name, last_name FROM students WHERE org_id = ? AND active = 1', org)) assert.ok(!tot.includes(`${s.last_name} ${s.first_name}`), 'fără nume de copii');
    for (const u of all("SELECT u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'profesor'", org)) {
      assert.ok(!ri.body.pe_clase.some((c) => JSON.stringify(c).includes(u.name)), 'fără numele învățătorilor pe clase');
    }

    // învățătorul: doar clasele lui, doar forma internă, doar propria activitate; nu scrie măsuri, nu ia număr
    const ci = await inv('GET', `/orgs/${org}/raport-invatare?forma=inspectorat`);
    assert.equal(ci.status, 200);
    assert.equal(ci.body.forma, 'intern');
    assert.equal(ci.body.doar_clasele_mele, true);
    assert.equal(ci.body.poate_edita, false);
    const mele = new Set(all("SELECT c.id FROM classes c JOIN users u ON u.id = c.homeroom_user_id WHERE u.email = 'invatatoare@scoala-demo.ro'").map((x) => x.id)
      .concat(all("SELECT ct.class_id AS id FROM class_teachers ct JOIN users u ON u.id = ct.user_id WHERE u.email = 'invatatoare@scoala-demo.ro'").map((x) => x.id)));
    assert.ok(ci.body.pe_clase.length >= 1 && ci.body.pe_clase.every((c) => mele.has(c.id)));
    assert.ok(ci.body.profesori.length <= 1);
    assert.equal((await inv('PUT', `/orgs/${org}/raport-invatare/masuri`, { text: 'x' })).status, 403);
    assert.equal((await inv('POST', `/orgs/${org}/raport-invatare/numar`, {})).status, 403);

    // măsurile directorului rămân pe perioadă; textul gol readuce ciorna
    const per = r.body.perioada.id;
    assert.equal((await director('PUT', `/orgs/${org}/raport-invatare/masuri`, { perioada: per, text: 'Prima măsură\nA doua măsură' })).status, 200);
    assert.equal((await director('GET', `/orgs/${org}/raport-invatare?perioada=${per}`)).body.masuri.text, 'Prima măsură\nA doua măsură');
    await director('PUT', `/orgs/${org}/raport-invatare/masuri`, { perioada: per, text: '' });
    const dupa = (await director('GET', `/orgs/${org}/raport-invatare?perioada=${per}`)).body.masuri;
    assert.equal(dupa.text, null);
    assert.ok(dupa.ciorna.length > 10);

    // numărul din registru: o singură dată pe perioadă și formă; intră în registru ca ieșire
    const n1 = await director('POST', `/orgs/${org}/raport-invatare/numar`, { perioada: per, forma: 'inspectorat' });
    assert.equal(n1.status, 201);
    const n2 = await director('POST', `/orgs/${org}/raport-invatare/numar`, { perioada: per, forma: 'inspectorat' });
    assert.equal(n2.body.numar, n1.body.numar);
    assert.equal(n2.body.nou, false);
    assert.equal((await director('GET', `/orgs/${org}/raport-invatare?perioada=${per}&forma=inspectorat`)).body.numar, n1.body.numar);
    assert.equal((await director('GET', `/orgs/${org}/raport-invatare?perioada=${per}`)).body.numar, null, 'forma internă are numărul ei');
    const rand = one("SELECT * FROM reg_randuri WHERE org_id = ? AND continut LIKE 'Raportul învățării%'", org);
    assert.equal(rand.tip, 'iesire');
    assert.match(rand.emitent, /Inspectoratul/);

    const csv = await director('GET', `/orgs/${org}/raport-invatare.csv?perioada=${per}&forma=inspectorat`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Pe scurt/);
    assert.ok(!/Activitatea cadrelor didactice/.test(csv.body), 'forma pentru inspectorat nu are activitatea cadrelor');
    assert.equal((await sec('GET', `/orgs/${org}/raport-invatare.csv`)).status, 403);
  } finally {
    server.close();
  }
});

test('școala demo: raportul are date în fiecare secțiune, iar forma pentru inspectorat ascunde grupurile sub 5', () => {
  const { creeaza } = require('../server/demo-scoala');
  const log = console.log;
  const err = console.error;
  console.log = () => {};
  console.error = () => {};
  creeaza();
  console.log = log;
  console.error = err;
  const org = one('SELECT id FROM organizations WHERE demo = 1').id;
  const r = RI.raport(org, { forma: 'intern' });
  assert.ok(r.pe_scurt[0].cifra > 0, 'elevi activi');
  assert.ok(r.pe_clase.some((c) => c.finale.length), 'evaluarea finală');
  assert.ok(r.pe_clase.some((c) => c.initiale.length), 'evaluarea inițială');
  assert.ok(r.pe_clase.some((c) => c.finale.some((f) => f.initiala)), 'comparația inițial → final');
  assert.match(r.pe_scurt[1].sens, /media a trecut de la/);
  assert.ok(r.competente.lista.length >= 3, 'competențele slabe');
  assert.ok(r.remediere.clase.length, 'învățarea remedială');
  assert.ok(r.profesori.length, 'activitatea cadrelor');
  assert.ok(r.masuri.ciorna.split('\n').length >= 2, 'ciorna măsurilor');
  assert.ok(!/La Clasa/.test(r.masuri.ciorna), '„la clasa”, cu literă mică, în propoziții');

  const i = RI.raport(org, { forma: 'inspectorat' });
  // nicio celulă cu un număr de copii între 1 și 4 în distribuții și în numărările de copii
  const campuriCopii = /\.(distributie\.\w+|prezenti|evaluati|in_grupe|pii|pii\.\w+|au_crescut|au_urcat|comparati|din|masurati|sub_reper|lucrari)$/;
  for (const [drum, v] of valori(i)) if (campuriCopii.test(drum)) assert.ok(!(typeof v === 'number' && v > 0 && v < RI.PRAG), `${drum} = ${v}`);
  assert.ok(JSON.stringify(i).includes('sub 5'), 'în școala demo există grupuri mici, care apar „sub 5”');
  assert.equal(i.profesori, null);
});

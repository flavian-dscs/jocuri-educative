'use strict';
// 🧾 📅 Forexebug: calendarul raportărilor (termene, depuneri, alerte) și reconcilierea plăților ALOP cu execuția raportată.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('Forexebug: calendar, depuneri, reconciliere, drepturi', async () => {
  ensureSuperadmin();
  const log = console.log;
  console.log = () => {};
  seedDemo();
  console.log = log;
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const intra = async (email) => {
    let cookie = '';
    const c = async (method, url, body) => {
      const res = await fetch(root + '/api' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const ct = res.headers.get('content-type') || '';
      return { status: res.status, body: ct.includes('json') ? await res.json() : await res.text() };
    };
    assert.equal((await c('POST', '/auth/login', { email, password: 'demo1234' })).status, 200, email);
    return c;
  };
  try {
    const org = one("SELECT id FROM organizations WHERE email = 'secretariat@scoala-demo.ro'").id;
    const cont = await intra('contabil@scoala-demo.ro');
    const sec = await intra('secretariat@scoala-demo.ro');
    const prof = await intra('profesor@scoala-demo.ro');
    const an = require('../server/routes/forexebug').anDeLucru(); // anul deschis implicit (în ianuarie, anul trecut)
    const { termen } = require('../server/routes/forexebug');
    assert.equal(termen(2026, 12, 5), '2026-12-07', 'sâmbăta trece pe luni');
    assert.equal(termen(2027, 2, 31), '2027-03-01', 'ultima zi a lunii, apoi prima zi lucrătoare');
    const { pasteOrtodox } = require('../server/routes/forexebug');
    assert.deepEqual([2024, 2025, 2026, 2027].map((a) => pasteOrtodox(a).toISOString().slice(0, 10)), ['2024-05-05', '2025-04-20', '2026-04-12', '2027-05-02']);
    assert.equal(termen(2026, 6, 1), '2026-06-02', '1 iunie și Rusaliile');
    assert.equal(termen(2027, 1, 6), '2027-01-08', 'Boboteaza și Sf. Ioan');
    assert.equal(termen(2026, 12, 1), '2026-12-02', 'Ziua Națională');

    // demo: lista obișnuită (de verificat), o întârziere și o respingere, reconcilierea cu o diferență
    let r = await cont('GET', `/orgs/${org}/forexebug`);
    assert.equal(r.status, 200);
    assert.equal(r.body.formulare.length, 4);
    assert.ok(r.body.formulare.every((f) => f.de_verificat));
    assert.ok(r.body.termene.some((t) => t.situatie === 'intarziat' && t.cod === 'F1115'));
    assert.ok(r.body.termene.some((t) => t.situatie === 'respins'));
    assert.ok(r.body.alerte.length >= 2);
    assert.equal(r.body.diferente, 1);
    assert.equal((await prof('GET', `/orgs/${org}/forexebug`)).status, 403);
    assert.equal((await sec('GET', `/orgs/${org}/forexebug`)).status, 200);

    // depunerea: secretariatul nu o trece; respingerea cere motivul; perioada trebuie să se potrivească
    const t = r.body.termene.find((x) => x.situatie === 'intarziat');
    const dep = (c, body) => c('PUT', `/orgs/${org}/forexebug/depuneri`, { formular_id: t.formular_id, perioada: t.perioada, data: `${an}-12-22`, ...body });
    assert.equal((await dep(sec, { stare: 'depus' })).status, 403);
    assert.equal((await dep(cont, { stare: 'respins' })).status, 400);
    assert.equal((await dep(cont, { stare: 'depus', perioada: `${an}-T1` })).status, 400);
    assert.equal((await dep(cont, { stare: 'depus', referinta: 'Index 123' })).status, 200);
    r = await cont('GET', `/orgs/${org}/forexebug`);
    assert.equal(r.body.termene.find((x) => x.formular_id === t.formular_id && x.perioada === t.perioada).situatie, 'depus');

    // un formular nou, anual, cu luna termenului; corectarea scoate marcajul „de verificat”
    assert.equal((await cont('PUT', `/orgs/${org}/forexebug/formulare`, { cod: 'X 9', periodicitate: 'lunar', zi_termen: 5 })).status, 200);
    assert.equal((await cont('PUT', `/orgs/${org}/forexebug/formulare`, { cod: 'F1118', denumire: 'Plățile restante', periodicitate: 'lunar', zi_termen: 6 })).status, 200);
    assert.equal((await cont('PUT', `/orgs/${org}/forexebug/formulare`, { cod: 'ANUAL1', periodicitate: 'anual', zi_termen: 15, luna_termen: 4 })).status, 200);
    assert.equal((await cont('PUT', `/orgs/${org}/forexebug/formulare`, { cod: 'R', periodicitate: 'lunar', zi_termen: 40 })).status, 400);
    r = await cont('GET', `/orgs/${org}/forexebug`);
    assert.equal(r.body.formulare.find((f) => f.cod === 'F1118').de_verificat, 0);
    assert.equal(r.body.termene.find((x) => x.cod === 'ANUAL1').termen, termen(an + 1, 4, 15));
    // lista obișnuită nu dublează și nu strică ce e trecut
    assert.equal((await cont('POST', `/orgs/${org}/forexebug/formulare/obisnuite`)).body.adaugate, 0);

    // reconcilierea: corectez suma raportată și diferența dispare
    const dif = r.body.reconciliere.find((x) => x.diferenta);
    assert.equal((await cont('PUT', `/orgs/${org}/forexebug/executie`, { an, luna: dif.luna, sursa: dif.sursa, articol: dif.articol, platit: String(dif.alop / 100).replace('.', ',') })).status, 200);
    assert.equal((await cont('GET', `/orgs/${org}/forexebug`)).body.diferente, 0);

    const csv = await cont('GET', `/orgs/${org}/forexebug-csv`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Index 123/);
  } finally {
    server.close();
  }
});

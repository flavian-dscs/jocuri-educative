'use strict';
// 🧾 💸 Plățile (OPME): loturi din ordonanțările aprobate, verificările (IBAN, CUI, contul Trezoreriei), trimis → plătit.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('Plățile (OPME): verificări, lot, trimis, plătit', async () => {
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
    const dir = await intra('director@scoala-demo.ro');
    const cont = await intra('contabil@scoala-demo.ro');
    const sec = await intra('secretariat@scoala-demo.ro');
    const prof = await intra('profesor@scoala-demo.ro');
    const { ibanValid, cuiValid } = require('../server/contab-verificari');
    assert.ok(ibanValid('RO49AAAA1B31007593840000') && !ibanValid('RO49AAAA1B31007593840001'));
    assert.ok(cuiValid('RO18547290') && !cuiValid('18547291'));

    // demo: conturile la Trezorerie și o ordonanțare aprobată, fără erori
    let r = await cont('GET', `/orgs/${org}/opme`);
    assert.equal(r.status, 200);
    assert.ok(r.body.conturi.find((c) => c.sursa === 'buget_local').trezorerie);
    const hartie = r.body.de_platit.find((d) => /Hârtie/.test(d.obiect));
    assert.deepEqual(hartie.erori, []);
    assert.equal((await prof('GET', `/orgs/${org}/opme`)).status, 403);

    // curățenia ajunge ordonanțare aprobată, dar fără IBAN: nu intră în lot
    const cur = (await cont('GET', `/orgs/${org}/alop`)).body.dosare.find((d) => /curățenie/.test(d.obiect));
    await cont('POST', `/orgs/${org}/alop/${cur.id}/pas`, { actiune: 'viza' });
    assert.equal((await dir('POST', `/orgs/${org}/alop/${cur.id}/pas`, { actiune: 'aproba' })).body.dosar.stare, 'ordonantat');
    r = await cont('GET', `/orgs/${org}/opme`);
    assert.match(r.body.de_platit.find((d) => d.id === cur.id).erori.join(), /lipsește IBAN/);
    const azi = new Date().toISOString().slice(0, 10);
    r = await cont('POST', `/orgs/${org}/opme`, { dosare: [hartie.id, cur.id], data_plata: azi });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /lipsește IBAN/);

    // IBAN-ul greșit nu se primește; cel corect da
    assert.equal((await cont('PUT', `/orgs/${org}/opme/dosar/${cur.id}`, { iban: 'RO49AAAA1B31007593840001' })).status, 400);
    assert.equal((await cont('PUT', `/orgs/${org}/opme/dosar/${cur.id}`, { cui: '18547291' })).status, 400);
    assert.equal((await cont('PUT', `/orgs/${org}/opme/dosar/${cur.id}`, { iban: 'RO49 AAAA 1B31 0075 9384 0000', cui: 'RO18547290' })).status, 200);

    // lotul: secretariatul nu îl face; contabilitatea da
    assert.equal((await sec('POST', `/orgs/${org}/opme`, { dosare: [hartie.id], data_plata: azi })).status, 403);
    r = await cont('POST', `/orgs/${org}/opme`, { dosare: [hartie.id, cur.id], data_plata: azi });
    assert.equal(r.status, 201);
    const lot = r.body.lot;
    assert.equal(lot.pozitii.length, 2);
    assert.equal(lot.total, 125000 + 210000);
    assert.match(lot.pozitii[0].explicatie, /^c\/v Factura/);
    assert.equal((await cont('POST', `/orgs/${org}/opme`, { dosare: [hartie.id], data_plata: azi })).status, 409, 'nu intră în două loturi');
    r = await cont('POST', `/orgs/${org}/alop/${hartie.id}/pas`, { actiune: 'plateste', op: 'OP 1' });
    assert.equal(r.status, 409, 'cât e în lot, nu se plătește separat');
    assert.equal((await cont('PUT', `/orgs/${org}/opme/dosar/${cur.id}`, { iban: '' })).status, 409, 'în lot nu se mai schimbă IBAN-ul');

    // trimis în Forexebug → plătit: dosarele trec la „Plătit”
    assert.equal((await cont('POST', `/orgs/${org}/opme/${lot.id}/stare`, { actiune: 'platit' })).status, 409);
    assert.equal((await cont('POST', `/orgs/${org}/opme/${lot.id}/stare`, { actiune: 'trimis' })).status, 400);
    assert.equal((await cont('POST', `/orgs/${org}/opme/${lot.id}/stare`, { actiune: 'trimis', referinta: 'OPME nr. 15' })).body.lot.stare, 'trimis');
    r = await cont('POST', `/orgs/${org}/opme/${lot.id}/stare`, { actiune: 'platit' });
    assert.equal(r.body.lot.stare, 'platit');
    const d = (await cont('GET', `/orgs/${org}/alop/${cur.id}`)).body;
    assert.equal(d.dosar.stare, 'platit');
    assert.match(d.dosar.op, /OPME nr\. 15 .*poziția 2/);
    assert.ok(d.pasi.some((p) => p.pas === 'opme'));
    assert.equal((await cont('POST', `/orgs/${org}/opme/${lot.id}/stare`, { actiune: 'anuleaza', motiv: 'x' })).status, 409);

    const csv = await cont('GET', `/orgs/${org}/opme-lot/${lot.id}/csv`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /tabel de lucru, nu fișierul OPME/);
    assert.match(csv.body, /RO49AAAA1B31007593840000/);
  } finally {
    server.close();
  }
});

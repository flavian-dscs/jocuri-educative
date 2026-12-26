'use strict';
// 🧾 💶 Salarii (EduSAL): variabilele lunii, fluxul (trimisă → preluată), statul verificat și dosarul ALOP.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('Salarii EduSAL: variabile, flux, verificarea statului, ALOP, drepturi', async () => {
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
    const lun = (k) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - k); return d.toISOString().slice(0, 7); };
    const [L0, L1] = [lun(0), lun(1)];
    const { cheieNume } = require('../server/routes/edusal');
    assert.equal(cheieNume('Popescu-Ionescu Ana Maria'), cheieNume('ana maria POPESCU IONESCU'));
    assert.equal(cheieNume('Ștefănescu Țicu'), 'stefanescu ticu');

    assert.equal((await prof('GET', `/orgs/${org}/salarii`)).status, 403);
    // luna trecută (demo): statul are o zi de CM în minus și un salt de brut neexplicat
    let r = await cont('GET', `/orgs/${org}/salarii?luna=${L1}`);
    assert.equal(r.status, 200);
    assert.equal(r.body.stare, 'trimisa');
    const v = r.body.verificare;
    assert.ok(v.total.persoane >= 4);
    assert.ok(v.randuri.some((x) => x.erori.some((e) => /concediu medical: în stat 4, în variabile 5/.test(e))), 'nepotrivirea CM');
    assert.ok(v.randuri.some((x) => x.atentie.some((e) => /Brutul s-a schimbat/.test(e))), 'saltul de brut');
    assert.ok(!v.randuri.some((x) => x.erori.some((e) => /Ore plătite cu ora/.test(e))), 'orele PCO se potrivesc');

    // dosarul ALOP nu se face peste erori fără confirmare
    assert.equal((await cont('POST', `/orgs/${org}/salarii/alop`, { luna: L1, sursa: 'buget_stat', suma: '50000' })).status, 409);
    // contabilul încarcă statul corectat (lipit din Excel, cu cap de tabel)
    const linii = v.randuri.map((x) => [x.nume, String(x.brut / 100).replace('.', ','), String(x.net / 100).replace('.', ','), x.ore_pco, x.zile_co, /în stat 4/.test(x.erori.join()) ? 5 : x.zile_cm].join(';'));
    assert.equal((await sec('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: 'x' })).status, 403);
    r = await cont('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: ['Nume;Brut;Net;Ore PCO;Zile CO;Zile CM', ...linii, 'Persoană Necunoscută;1000;600;0;0;0'].join('\n') });
    assert.equal(r.status, 200);
    assert.equal(r.body.nepotrivite, 1);
    assert.equal(r.body.erori, 0);
    assert.equal((await cont('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: 'Ana;abc;1;0;0;0' })).status, 400);
    assert.equal((await cont('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: '   \n  \n' })).status, 400, 'un tabel gol nu șterge statul');
    assert.equal((await cont('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: 'Nume;Brut;Net' })).status, 400, 'nici doar capul de tabel');
    r = await cont('POST', `/orgs/${org}/salarii/alop`, { luna: L1, sursa: 'buget_stat', suma: '50.000,00' });
    assert.equal(r.status, 201);
    const d = one('SELECT * FROM alop_dosare WHERE id = ?', r.body.dosar_id);
    assert.equal(d.suma, 5000000);
    assert.match(d.obiect, /Salariile lunii/);
    assert.equal((await cont('POST', `/orgs/${org}/salarii/alop`, { luna: L1, sursa: 'buget_stat', suma: '1' })).status, 409);
    assert.equal((await cont('PUT', `/orgs/${org}/salarii/stat`, { luna: L1, text: linii.join('\n') })).status, 409, 'statul nu se mai schimbă după dosar');

    // variabilele lunii acesteia: secretariatul trece, trimite; contabilul preia și luna se blochează
    r = await sec('GET', `/orgs/${org}/salarii?luna=${L0}`);
    const p = r.body.persoane[0].cheie;
    const nou = (c, body) => c('POST', `/orgs/${org}/salarii/variabile`, { luna: L0, persoana: p, ...body });
    assert.equal((await nou(sec, { tip: 'cm', de_la: `${L0}-02`, pana_la: `${L0}-03`, zile: 2 })).status, 400, 'CM cere detaliile');
    assert.equal((await nou(sec, { tip: 'co', de_la: `${L0}-02`, pana_la: `${L0}-03`, zile: 5 })).status, 400, 'zile peste interval');
    assert.equal((await nou(sec, { tip: 'spor' })).status, 400, 'modificarea cere detalii');
    const id = (await nou(sec, { tip: 'co', de_la: `${L0}-02`, pana_la: `${L0}-03`, zile: 2 })).body.id;
    assert.ok(id);
    assert.equal((await sec('POST', `/orgs/${org}/salarii/luna`, { luna: L0, actiune: 'preia' })).status, 403);
    assert.equal((await sec('POST', `/orgs/${org}/salarii/luna`, { luna: L0, actiune: 'trimite' })).status, 200);
    assert.equal((await nou(sec, { tip: 'co', de_la: `${L0}-05`, pana_la: `${L0}-05`, zile: 1 })).status, 409, 'trimisă: secretariatul nu mai schimbă');
    assert.equal((await cont('POST', `/orgs/${org}/salarii/luna`, { luna: L0, actiune: 'preia' })).status, 200);
    assert.equal((await cont('DELETE', `/orgs/${org}/salarii/variabile/${id}`)).status, 409, 'preluată: blocată');
    assert.equal((await cont('POST', `/orgs/${org}/salarii/luna`, { luna: L0, actiune: 'redeschide' })).status, 200);
    assert.equal((await sec('DELETE', `/orgs/${org}/salarii/variabile/${id}`)).status, 200);

    const csv = await cont('GET', `/orgs/${org}/salarii-csv?luna=${L1}`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Cod indemnizație 01/);
  } finally {
    server.close();
  }
});

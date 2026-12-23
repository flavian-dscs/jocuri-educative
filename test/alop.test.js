'use strict';
// 🧾 ALOP + CFP: propunere → viza CFP → aprobarea directorului → lichidare → ordonanțare → viză → aprobare → plată,
// cu refuzurile în registrul CFP și cu drepturile pe roluri. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('ALOP și CFP: fluxul unei cheltuieli, drepturi, registru', async () => {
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

    // datele demo: 10 dosare (3 pe proiectul PRIMII), unul cu refuz de viză, vizele numerotate în ordinea datelor
    let r = await cont('GET', `/orgs/${org}/alop`);
    assert.equal(r.status, 200);
    assert.equal(r.body.dosare.length, 10);
    assert.equal(r.body.dosare.filter((d) => d.proiect === 'primii').length, 3);
    assert.equal(r.body.cfp.nume, 'Florin Matei');
    assert.ok(r.body.dosare.some((d) => d.stare === 'platit') && r.body.dosare.some((d) => d.stare === 'propunere'));
    const reg = (await cont('GET', `/orgs/${org}/cfp`)).body.vize;
    assert.ok(reg.some((v) => v.rezultat === 'refuz'));
    assert.deepEqual(reg.map((v) => v.nr), reg.map((_, i) => i + 1));
    assert.ok(reg.every((v, i) => !i || reg[i - 1].created_at <= v.created_at), 'registrul e în ordinea datelor');

    // la director, „de făcut” are doar aprobările lui (pașii contabilității rămân la contabil)
    const ld = (await dir('GET', `/orgs/${org}/alop`)).body;
    assert.ok(ld.de_facut.length);
    assert.ok(ld.de_facut.every((id) => ld.dosare.find((x) => x.id === id).la_rand === 'director'));
    const lc = (await cont('GET', `/orgs/${org}/alop`)).body;
    assert.ok(lc.de_facut.some((id) => lc.dosare.find((x) => x.id === id).la_rand === 'contabilitate'));

    // profesorii nu au acces
    assert.equal((await prof('GET', `/orgs/${org}/alop`)).status, 403);

    // 1. propunerea (secretariatul poate propune)
    assert.equal((await sec('POST', `/orgs/${org}/alop`, { obiect: 'Test', beneficiar: 'X', sursa: 'buget_local', articol: '20.01.01', suma: '0' })).status, 400);
    assert.equal((await sec('POST', `/orgs/${org}/alop`, { obiect: 'Test', beneficiar: 'X', sursa: 'buget_local', articol: '20.01.01', suma: '10', iban: 'RO12' })).status, 400);
    r = await sec('POST', `/orgs/${org}/alop`, { obiect: 'Detergenți', beneficiar: 'Curățenie Demo SRL', sursa: 'buget_local', articol: '20.01.02 Materiale pentru curățenie', suma: '1.234,50' });
    assert.equal(r.status, 201);
    const id = r.body.dosar.id;
    assert.equal(r.body.dosar.suma, 123450);
    assert.equal(r.body.dosar.cod, `${new Date().getFullYear()}/0011`);
    const pas = (c, body) => c('POST', `/orgs/${org}/alop/${id}/pas`, body);

    // 2. viza CFP: o dă doar persoana desemnată (contabilul din demo); directorul nu poate sări peste ea
    assert.equal((await sec('POST', `/orgs/${org}/alop/${id}/pas`, { actiune: 'viza' })).status, 403);
    assert.equal((await pas(dir, { actiune: 'aproba' })).status, 409);
    r = await pas(cont, { actiune: 'refuz', motiv: 'Lipsește referatul.' });
    assert.equal(r.status, 200);
    assert.equal(r.body.dosar.stare, 'propunere', 'după refuz se corectează');
    assert.equal((await sec('PUT', `/orgs/${org}/alop/${id}`, { suma: '1.200' })).status, 200);
    assert.equal((await pas(cont, { actiune: 'viza' })).status, 200);
    assert.equal((await sec('PUT', `/orgs/${org}/alop/${id}`, { suma: '5' })).status, 409, 'după viză nu se mai corectează');

    // 3. aprobarea: doar directorul
    assert.equal((await pas(cont, { actiune: 'aproba' })).status, 403);
    assert.equal((await pas(dir, { actiune: 'aproba' })).body.dosar.stare, 'angajat');

    // 4. lichidarea: nu peste angajament; secretariatul nu lichidează
    assert.equal((await pas(sec, { actiune: 'lichideaza', document: 'F 1', suma: '100' })).status, 403);
    assert.equal((await pas(cont, { actiune: 'lichideaza', document: 'Factura 55', suma: '1.300' })).status, 400);
    assert.equal((await pas(cont, { actiune: 'lichideaza', document: 'Factura 55 din 20.12', suma: '1.180,00' })).body.dosar.lichidat, 118000);

    // 5. ordonanțarea → viză → aprobare
    assert.equal((await pas(cont, { actiune: 'plateste', op: 'OP 1' })).status, 409, 'nu se plătește înainte de ordonanțare');
    assert.equal((await pas(cont, { actiune: 'ordonanteaza' })).body.dosar.stare, 'ordonantare');
    r = await pas(cont, { actiune: 'refuz', motiv: 'Suma diferă de factură.' });
    assert.equal(r.body.dosar.stare, 'lichidat', 'ordonanțarea refuzată se întoarce la lichidare');
    await pas(cont, { actiune: 'ordonanteaza' });
    assert.equal((await pas(cont, { actiune: 'viza' })).body.dosar.stare, 'viza_ordonantare');
    assert.equal((await pas(dir, { actiune: 'aproba' })).body.dosar.stare, 'ordonantat');

    // 6. plata
    r = await pas(cont, { actiune: 'plateste', op: 'OP nr. 300 din 22.12' });
    assert.equal(r.body.dosar.stare, 'platit');
    assert.equal((await pas(dir, { actiune: 'anuleaza', motiv: 'x' })).status, 409, 'un dosar plătit nu se anulează');

    // pașii și registrul
    r = await cont('GET', `/orgs/${org}/alop/${id}`);
    assert.deepEqual(r.body.pasi.map((p) => p.pas), ['propunere', 'refuz_angajament', 'corectura', 'viza_angajament', 'aprobare_angajament', 'lichidare', 'ordonantare', 'refuz_ordonantare', 'ordonantare', 'viza_ordonantare', 'aprobare_ordonantare', 'plata']);
    assert.equal(r.body.vize.length, 4);
    const csv = await cont('GET', `/orgs/${org}/cfp.csv`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /Registrul privind operațiunile prezentate la viza de control financiar preventiv/);
    assert.match(csv.body, /Suma diferă de factură/);
    const art = (await cont('GET', `/orgs/${org}/alop`)).body.pe_articole.find((a) => a.articol.startsWith('20.01.02'));
    assert.ok(art.platit >= 118000);

    // persoana cu CFP: o schimbă doar directorul; apoi viza trece la noua persoană
    const secId = one("SELECT id FROM users WHERE email = 'secretariat@scoala-demo.ro'").id;
    assert.equal((await cont('PUT', `/orgs/${org}/alop-setari`, { cfp_user_id: secId })).status, 403);
    assert.equal((await dir('PUT', `/orgs/${org}/alop-setari`, { cfp_user_id: secId })).status, 200);
    const nou = (await cont('POST', `/orgs/${org}/alop`, { obiect: 'Toner', beneficiar: 'Y', sursa: 'buget_local', articol: '20.01.01', suma: '50' })).body.dosar.id;
    assert.equal((await cont('POST', `/orgs/${org}/alop/${nou}/pas`, { actiune: 'viza' })).status, 403);
    assert.equal((await sec('POST', `/orgs/${org}/alop/${nou}/pas`, { actiune: 'viza' })).status, 200);
    assert.equal((await dir('POST', `/orgs/${org}/alop/${nou}/pas`, { actiune: 'anuleaza', motiv: 'Nu mai e nevoie.' })).body.dosar.stare, 'anulat');
  } finally {
    server.close();
  }
});

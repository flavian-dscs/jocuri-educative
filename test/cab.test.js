'use strict';
// 🧾 📑 Bugetul și CAB: creditele pe articole, disponibilul la viza CFP, codurile din CAB, lista de făcut și drepturile.
// Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { seedDemo } = require('../server/seed-demo');
const { one } = require('../server/db');

test('Bugetul și CAB: disponibil, coduri, de făcut, drepturi', async () => {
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
    const an = new Date().getFullYear();

    // datele demo: 8 articole cu buget, o rectificare, un angajament fără cod și o recepție de înregistrat
    let r = await cont('GET', `/orgs/${org}/cab`);
    assert.equal(r.status, 200);
    assert.equal(r.body.articole.length, 8);
    assert.equal(r.body.fara_buget, 0);
    assert.ok(r.body.modificari.some((m) => m.motiv.startsWith('Rectificare')));
    const ops = r.body.de_facut.map((x) => x.operatie).sort();
    assert.deepEqual(ops, ['angajament', 'receptie']);
    const carti = r.body.articole.find((a) => a.articol.startsWith('20.11'));
    assert.equal(carti.credite, 200000);
    assert.equal(carti.angajat, 168000);
    assert.equal(carti.disponibil, 32000);

    // drepturile: secretariatul vede, dar nu modifică; profesorii nu au acces
    assert.equal((await sec('GET', `/orgs/${org}/cab`)).status, 200);
    assert.equal((await sec('PUT', `/orgs/${org}/cab/buget`, { an, sursa: 'buget_local', articol: '20.02 Reparații curente', credite: '1' })).status, 403);
    assert.equal((await prof('GET', `/orgs/${org}/cab`)).status, 403);

    // creditele nu coboară sub ce s-a angajat
    assert.equal((await cont('PUT', `/orgs/${org}/cab/buget`, { an, sursa: 'venituri_proprii', articol: carti.articol, credite: '1.000' })).status, 400);

    // o propunere peste disponibil primește avertisment, iar viza CFP pe angajament e oprită
    r = await sec('POST', `/orgs/${org}/alop`, { obiect: 'Enciclopedii', beneficiar: 'Editura Exemplu SRL', sursa: 'venituri_proprii', articol: carti.articol, suma: '500' });
    assert.equal(r.status, 201);
    assert.match(r.body.avertisment, /depășește disponibilul/);
    const id = r.body.dosar.id;
    r = await cont('POST', `/orgs/${org}/alop/${id}/pas`, { actiune: 'viza' });
    assert.equal(r.status, 409);
    assert.match(r.body.error, /depășește creditele disponibile/);
    // după suplimentare (cu motiv în istoric), viza trece
    assert.equal((await dir('PUT', `/orgs/${org}/cab/buget`, { an, sursa: 'venituri_proprii', articol: carti.articol, credite: '2.500,00', motiv: 'Virare de credite' })).status, 200);
    assert.equal((await cont('POST', `/orgs/${org}/alop/${id}/pas`, { actiune: 'viza' })).status, 200);
    r = await cont('GET', `/orgs/${org}/cab`);
    assert.ok(r.body.modificari.some((m) => m.motiv === 'Virare de credite' && m.inainte === 200000 && m.dupa === 250000));

    // un articol fără buget: doar avertisment, viza nu e oprită
    r = await cont('POST', `/orgs/${org}/alop`, { obiect: 'Trusă de prim ajutor', beneficiar: 'Farmacia Exemplu', sursa: 'buget_local', articol: '20.14 Protecția muncii', suma: '150' });
    assert.match(r.body.avertisment, /nu e introdus/);
    assert.equal((await cont('POST', `/orgs/${org}/alop/${r.body.dosar.id}/pas`, { actiune: 'viza' })).status, 200);

    // codul din CAB pe angajamentul fără cod; recepția doar după factură
    const fara = (await cont('GET', `/orgs/${org}/cab`)).body.de_facut.find((x) => x.operatie === 'angajament');
    assert.equal((await sec('PUT', `/orgs/${org}/alop/${fara.id}/cab`, { cab_cod: 'X1' })).status, 403);
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${fara.id}/cab`, { cab_cod: 'cod rău!' })).status, 400);
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${fara.id}/cab`, { cab_cod: 'ANG-77', receptie: true })).status, 409);
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${fara.id}/cab`, { cab_cod: 'ang-77', cab_indicator: 'i1' })).status, 200);
    r = await cont('GET', `/orgs/${org}/alop/${fara.id}`);
    assert.equal(r.body.dosar.cab_cod, 'ANG-77');
    assert.equal(r.body.pasi.at(-1).pas, 'cab');
    const rec = (await cont('GET', `/orgs/${org}/cab`)).body.de_facut.find((x) => x.operatie === 'receptie');
    assert.equal((await cont('PUT', `/orgs/${org}/alop/${rec.id}/cab`, { cab_cod: rec.cab_cod, cab_indicator: rec.cab_indicator, receptie: true })).status, 200);
    assert.equal((await cont('GET', `/orgs/${org}/cab`)).body.de_facut.length, 0);

    // descărcarea e un tabel de lucru
    const csv = await cont('GET', `/orgs/${org}/cab.csv`);
    assert.equal(csv.status, 200);
    assert.match(csv.body, /tabel de lucru, nu fișier de import/);
    assert.match(csv.body, /ANG-77/);
  } finally {
    server.close();
  }
});

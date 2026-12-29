'use strict';
// „Traseul meu”: copilul își construiește traseul, îl termină o dată (verificat), îl publică;
// prietenii îl joacă, primesc bănuți la prima sosire, autorul primește și el, iar prietenii dau steluțe.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const TC = require('../server/trasee-copii');

test('Traseul meu: construiesc, verific, public, prietenii joacă', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const client = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
  };
  const pa = client();
  const pb = client();
  const pc = client();
  // o tură terminată corect: răspunsuri bune la toate steagurile, apoi „timpul” trece
  const joaca = async (p, copil, tid, sec = 30) => {
    const t = (await p('POST', `/copii/${copil.id}/trasee-mele/${tid}/start`, {})).body;
    for (let k = 0; k < t.puncte; k++) {
      await p('GET', `/copii/${copil.id}/trasee-mele/tura/${t.tura}/intrebare`);
      const r = (await p('POST', `/copii/${copil.id}/trasee-mele/tura/${t.tura}/raspuns`, { ales: TC._asteapta.get(t.tura).corect })).body;
      assert.equal(r.corect, true);
    }
    run('UPDATE trasee_copii_ture SET start_at = ? WHERE id = ?', Date.now() - sec * 1000, t.tura);
    return (await p('POST', `/copii/${copil.id}/trasee-mele/tura/${t.tura}/gata`, {})).body;
  };
  try {
    await pa('POST', '/inscriere', { email: 'a@ex.ro', password: 'parola123', acord: true });
    await pb('POST', '/inscriere', { email: 'b@ex.ro', password: 'parola123', acord: true });
    await pc('POST', '/inscriere', { email: 'c@ex.ro', password: 'parola123', acord: true });
    const ana = (await pa('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await pb('POST', '/copii', { first_name: 'Dan', grade: 1, gender: 'M' })).body.copil;
    const ion = (await pc('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;

    let d = (await pa('GET', `/copii/${ana.id}/trasee-mele`)).body;
    assert.deepEqual(d.mele, []);
    assert.ok(d.piese.length >= 10 && d.piese.some((x) => x.id === 'punct'));
    assert.ok(d.eu && d.eu.gender === 'F', 'datele pentru avatar în joc');

    // validare
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: ['salt'] })).status, 400, 'prea puține piese');
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: Array(31).fill('salt') })).status, 400, 'prea multe piese');
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: Array(9).fill('punct') })).status, 400, 'prea multe steaguri');
    const r0 = await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: ['salt', '<script>', 'sus', 'punct', 'bara'], nume_a: 99, nume_b: 1 });
    assert.equal(r0.status, 201);
    const tr = r0.body;
    assert.deepEqual(tr.piese, ['salt', 'sus', 'punct', 'bara'], 'piesele necunoscute se scot');
    assert.equal(tr.nume_a, 0, 'numele se alege doar din listă');
    assert.equal(tr.puncte, 2, 'un steag + sosirea');
    assert.equal(tr.verificat, false);

    // nu se publică înainte să-l termine autorul
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele/${tr.id}/publica`, { publicat: true })).status, 409);
    // fără toate steagurile nu se termină; nici prea repede
    let t = (await pa('POST', `/copii/${ana.id}/trasee-mele/${tr.id}/start`, {})).body;
    assert.deepEqual(t.piese, tr.piese);
    assert.equal(t.al_meu, true);
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele/tura/${t.tura}/gata`, {})).status, 409);
    let r = await joaca(pa, ana, tr.id, 0);
    assert.equal(r.timp_ms, undefined, 'prea repede: refuzat');

    r = await joaca(pa, ana, tr.id, 40);
    assert.equal(r.autor, true);
    assert.equal(r.verificat_acum, true);
    assert.equal(r.bani, 0, 'autorul nu primește bănuți pe traseul lui');
    let x = (await pa('POST', `/copii/${ana.id}/trasee-mele/${tr.id}/publica`, { publicat: true })).body;
    assert.equal(x.publicat, true);

    // un străin nu-l vede și nu-l poate juca
    assert.deepEqual((await pc('GET', `/copii/${ion.id}/trasee-mele`)).body.prieteni, []);
    assert.equal((await pc('POST', `/copii/${ion.id}/trasee-mele/${tr.id}/start`, {})).status, 404);

    // Dan devine prieten: îl vede, îl joacă, primesc amândoi bănuți
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    d = (await pb('GET', `/copii/${dan.id}/trasee-mele`)).body;
    assert.equal(d.prieteni.length, 1);
    assert.equal(d.prieteni[0].autor.first_name, 'Ana');
    assert.equal(d.prieteni[0].record, null);
    assert.equal((await pb('POST', `/copii/${dan.id}/trasee-mele/${tr.id}/stele`, { stele: 3 })).status, 409, 'steluțe doar după ce termină');
    assert.equal((await pb('PUT', `/copii/${dan.id}/trasee-mele/${tr.id}`, { piese: ['salt', 'salt', 'salt'] })).status, 404, 'nu poate schimba traseul altcuiva');
    const coinsA = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    const coinsD = one('SELECT coins FROM students WHERE id = ?', dan.id).coins;
    r = await joaca(pb, dan, tr.id, 30);
    assert.equal(r.autor, false);
    assert.equal(r.bani, TC.BANI.prima_sosire);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', dan.id).coins, coinsD + TC.BANI.prima_sosire);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coinsA + TC.BANI.autor);
    assert.equal(r.clasament, undefined, 'fără clasament pe timp');
    assert.ok(r.prieteni_gata.length >= 1 && r.prieteni_gata.every((k) => !('loc' in k) && !('timp_ms' in k)), 'doar cine a terminat, fără locuri și fără timpi');
    r = await joaca(pb, dan, tr.id, 25);
    assert.equal(r.bani, 0, 'bănuții doar la prima sosire');
    assert.equal(r.record_nou, true);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coinsA + TC.BANI.autor);

    // steluțe
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele/${tr.id}/stele`, { stele: 3 })).status, 400, 'autorul nu-și dă steluțe');
    assert.equal((await pb('POST', `/copii/${dan.id}/trasee-mele/${tr.id}/stele`, { stele: 5 })).status, 400);
    x = (await pb('POST', `/copii/${dan.id}/trasee-mele/${tr.id}/stele`, { stele: 2 })).body;
    assert.equal(x.steaua_mea, 2);
    x = (await pb('POST', `/copii/${dan.id}/trasee-mele/${tr.id}/stele`, { stele: 3 })).body;
    d = (await pa('GET', `/copii/${ana.id}/trasee-mele`)).body;
    assert.deepEqual([d.mele[0].jucatori, d.mele[0].stele.voturi, d.mele[0].stele.medie], [1, 1, 3]);

    // doar numele schimbat: rămâne publicat; piesele schimbate: iar ciornă, dispare de la prieteni
    x = (await pa('PUT', `/copii/${ana.id}/trasee-mele/${tr.id}`, { piese: tr.piese, nume_a: 2, nume_b: 3 })).body;
    assert.equal(x.publicat, true);
    x = (await pa('PUT', `/copii/${ana.id}/trasee-mele/${tr.id}`, { piese: [...tr.piese, 'dispare'], nume_a: 2, nume_b: 3 })).body;
    assert.deepEqual([x.publicat, x.verificat], [false, false]);
    assert.deepEqual((await pb('GET', `/copii/${dan.id}/trasee-mele`)).body.prieteni, []);
    assert.equal((await pb('POST', `/copii/${dan.id}/trasee-mele/${tr.id}/start`, {})).status, 404);
    // o tură pornită înainte de schimbare nu verifică noua versiune
    t = (await pa('POST', `/copii/${ana.id}/trasee-mele/${tr.id}/start`, {})).body;
    run('UPDATE trasee_copii_ture SET versiune = versiune - 1 WHERE id = ?', t.tura);
    for (let k = 0; k < t.puncte; k++) {
      await pa('GET', `/copii/${ana.id}/trasee-mele/tura/${t.tura}/intrebare`);
      await pa('POST', `/copii/${ana.id}/trasee-mele/tura/${t.tura}/raspuns`, { ales: TC._asteapta.get(t.tura).corect });
    }
    run('UPDATE trasee_copii_ture SET start_at = ? WHERE id = ?', Date.now() - 30000, t.tura);
    r = (await pa('POST', `/copii/${ana.id}/trasee-mele/tura/${t.tura}/gata`, {})).body;
    assert.equal(r.verificat, false);

    // limită de trasee și ștergere
    for (let i = 1; i < TC.LIMITE.trasee; i++) assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: ['salt', 'salt', 'salt'] })).status, 201);
    assert.equal((await pa('POST', `/copii/${ana.id}/trasee-mele`, { piese: ['salt', 'salt', 'salt'] })).status, 409);
    assert.equal((await pb('DELETE', `/copii/${dan.id}/trasee-mele/${tr.id}`)).status, 404, 'nu poate șterge traseul altcuiva');
    assert.equal((await pa('DELETE', `/copii/${ana.id}/trasee-mele/${tr.id}`)).status, 200);
    assert.equal(one('SELECT COUNT(*) AS n FROM trasee_copii_ture WHERE traseu_id = ?', tr.id).n, 0, 'turele pleacă odată cu traseul');
  } finally {
    server.close();
  }
});

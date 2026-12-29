'use strict';
// Traseul cu obstacole: start, puncte de salvare cu întrebări, timp măsurat pe server, bănuți, prietenii care au terminat (fără clasament).
// Plus: timpul petrecut în jocuri intră în limita zilnică a contului gratuit.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const Tr = require('../server/traseu');
const F = require('../server/familie');

test('traseul cu obstacole și timpul în jocuri', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  process.env.ZI_AZI = '2027-03-03';
  try {
    await p('POST', '/inscriere', { email: 't@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/traseu`)).body;
    assert.deepEqual(d.niveluri.map((n) => [n.id, n.blocat]), [['usor', false], ['mediu', false], ['greu', true]]);
    assert.equal(d.niveluri[0].seed, Tr.seedDin(`${d.saptamana}|usor`), 'același traseu pentru toți în săptămâna asta');
    assert.equal((await p('POST', `/copii/${ana.id}/traseu/start`, { nivel: 'greu' })).status, 403, 'Greu e Premium');

    const t = (await p('POST', `/copii/${ana.id}/traseu/start`, { nivel: 'usor' })).body;
    assert.equal(t.puncte, 3);
    assert.equal((await p('POST', `/copii/${ana.id}/traseu/${t.tura}/gata`, {})).status, 409, 'fără puncte nu se termină');
    for (let k = 0; k < 3; k++) {
      await p('GET', `/copii/${ana.id}/traseu/${t.tura}/intrebare`);
      const q = Tr._asteapta.get(t.tura);
      if (k === 0) {
        const r = (await p('POST', `/copii/${ana.id}/traseu/${t.tura}/raspuns`, { ales: (q.corect + 1) % q.choices.length })).body;
        assert.equal(r.corect, false);
        await p('GET', `/copii/${ana.id}/traseu/${t.tura}/intrebare`);
      }
      const r = (await p('POST', `/copii/${ana.id}/traseu/${t.tura}/raspuns`, { ales: Tr._asteapta.get(t.tura).corect })).body;
      assert.equal(r.puncte, k + 1);
    }
    assert.equal((await p('POST', `/copii/${ana.id}/traseu/${t.tura}/gata`, {})).status, 409, 'prea repede');
    run('UPDATE traseu_ture SET start_at = ? WHERE id = ?', Date.now() - 42000, t.tura);
    const coins0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    let r = (await p('POST', `/copii/${ana.id}/traseu/${t.tura}/gata`, {})).body;
    assert.ok(r.timp_ms >= 42000 && r.timp_ms < 45000, 'timpul se măsoară pe server');
    assert.equal(r.record_nou, true);
    assert.equal(r.bani, Tr.BANI.sosire + Tr.BANI.prima_saptamana);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coins0 + 12);
    assert.equal((await p('POST', `/copii/${ana.id}/traseu/${t.tura}/gata`, {})).status, 409, 'o tură se termină o singură dată');

    // Dan, prieten, face un timp mai bun
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    run('INSERT INTO traseu_ture (student_id, saptamana, nivel, start_at, puncte, timp_ms, zi) VALUES (?, ?, ?, 0, 3, 30000, ?)', dan.id, d.saptamana, 'usor', '2027-03-03');
    d = (await p('GET', `/copii/${ana.id}/traseu`)).body;
    // fără clasament: doar prietenii care au terminat, cu numele, fără timpi și fără locuri
    assert.deepEqual(d.niveluri[0].prieteni_gata.map((x) => x.first_name), ['Dan']);
    assert.ok(d.niveluri[0].prieteni_gata.every((x) => !('loc' in x) && !('timp_ms' in x)), 'fără locuri și fără timpi');
    assert.equal(d.niveluri[0].clasament, undefined, 'nu mai există clasamentul');
    assert.equal(d.niveluri[0].record, r.timp_ms);

    // timpul în jocuri
    const inainte = F.timpAzi(ana.id);
    r = (await p('POST', `/copii/${ana.id}/joc/timp`, { sec: 20 })).body;
    assert.equal(F.timpAzi(ana.id), inainte + 20);
    r = (await p('POST', `/copii/${ana.id}/joc/timp`, { sec: 20 })).body;
    assert.ok(F.timpAzi(ana.id) <= inainte + 22, 'nu se poate trimite mai mult timp decât a trecut');
    run('UPDATE timp_zi SET sec = ? WHERE student_id = ?', F.LIMITA_SEC, ana.id);
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.ramas, 0);
    assert.equal((await p('GET', `/copii/${ana.id}/lume/intrebare`)).status, 429);
    assert.equal((await p('POST', `/copii/${ana.id}/traseu/start`, { nivel: 'usor' })).status, 429);
    // meseriile: tura începută se termină, dar una nouă nu mai pornește
    assert.equal((await p('POST', `/copii/${ana.id}/meserii/start`, { meserie: 'pompier' })).status, 429);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

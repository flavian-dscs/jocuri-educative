'use strict';
// Magazinul meu: clienți, totalul comenzii, restul, câștiguri în lei de joc, deblocări, limite zilnice.
process.env.DB_FILE = ':memory:';
process.env.LIMITA_ZILNICA = 'da'; // testele verifică și limita de timp (oprită în perioada de test)
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const M = require('../server/magazin');
const F = require('../server/familie');

test('magazinul meu', async () => {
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
    await p('POST', '/inscriere', { email: 'm@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/magazin`)).body;
    assert.equal(d.tema, 'cofetarie');
    assert.equal(d.lei, 0);
    assert.equal(d.produse.filter((x) => x.deblocat).length, 3);
    assert.deepEqual(d.bancnote, M.BANCNOTE[2]);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/total`, { total: 100 })).status, 409, 'niciun client');

    // un client servit perfect
    let c = (await p('POST', `/copii/${ana.id}/magazin/client`, {})).body;
    assert.ok(c.client.nume && c.comanda.length >= 1 && c.optiuni.length >= 2);
    const total = c.comanda.reduce((a, x) => a + x.pret * x.cant, 0);
    assert.ok(c.optiuni.includes(total));
    assert.ok(c.plata > total, 'clientul plătește cu o bancnotă mai mare');
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/raspuns`, { rest: 0 })).status, 409, 'întâi totalul');
    let t = (await p('POST', `/copii/${ana.id}/magazin/total`, { total })).body;
    assert.equal(t.corect, true);
    let r = (await p('POST', `/copii/${ana.id}/magazin/raspuns`, { rest: c.plata - total })).body;
    assert.equal(r.corect_total, true);
    assert.equal(r.corect_rest, true);
    assert.equal(r.castig, Math.round(total / 100));
    assert.equal(r.lei, r.castig);
    assert.equal(r.stele, 1);
    assert.equal(r.clienti.azi, 1);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/raspuns`, { rest: 0 })).status, 409, 'clientul a plecat');

    // totalul greșit: a doua încercare nu schimbă verdictul, câștigul e pe jumătate
    c = (await p('POST', `/copii/${ana.id}/magazin/client`, {})).body;
    const tot2 = c.comanda.reduce((a, x) => a + x.pret * x.cant, 0);
    t = (await p('POST', `/copii/${ana.id}/magazin/total`, { total: tot2 + 1 })).body;
    assert.equal(t.corect, false);
    assert.equal(t.total, tot2);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/total`, { total: tot2 })).body.corect, false);
    r = (await p('POST', `/copii/${ana.id}/magazin/raspuns`, { rest: c.plata - tot2 })).body;
    assert.equal(r.corect_total, false);
    assert.equal(r.castig, Math.round(tot2 / 200));
    assert.equal(r.stele, 1);

    // bănuți la fiecare 5 clienți perfecți
    const coins0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    let banuti = 0;
    for (let k = 0; k < 4; k++) {
      c = (await p('POST', `/copii/${ana.id}/magazin/client`, {})).body;
      const tt = c.comanda.reduce((a, x) => a + x.pret * x.cant, 0);
      await p('POST', `/copii/${ana.id}/magazin/total`, { total: tt });
      banuti += (await p('POST', `/copii/${ana.id}/magazin/raspuns`, { rest: c.plata - tt })).body.banuti;
    }
    assert.equal(banuti, 1);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, coins0 + 1);

    // cumpărături cu lei de joc
    run('UPDATE magazin SET lei = 100 WHERE student_id = ?', ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/cumpara`, { tip: 'produs', id: 'inghetata' })).status, 400, 'nu ajung banii');
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/cumpara`, { tip: 'produs', id: 'gogoasa' })).status, 200);
    d = (await p('GET', `/copii/${ana.id}/magazin`)).body;
    assert.equal(d.lei, 40);
    assert.equal(d.produse.find((x) => x.id === 'gogoasa').deblocat, true);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/cumpara`, { tip: 'decor', id: 'planta' })).status, 200);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/cumpara`, { tip: 'tema', id: 'jucarii' })).status, 403, 'jucăriile sunt Premium');
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/tema`, { id: 'fructarie' })).status, 403, 'fructăria nu e deschisă');
    run('UPDATE magazin SET lei = 900 WHERE student_id = ?', ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/cumpara`, { tip: 'tema', id: 'fructarie' })).status, 200);
    d = (await p('GET', `/copii/${ana.id}/magazin`)).body;
    assert.equal(d.tema, 'fructarie');
    assert.equal(d.lei, 100);
    assert.equal(d.decor.find((x) => x.id === 'planta').are, true);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/tema`, { id: 'cofetarie' })).status, 200);
    d = (await p('GET', `/copii/${ana.id}/magazin`)).body;
    assert.equal(d.produse.find((x) => x.id === 'gogoasa').deblocat, true, 'produsele deblocate rămân');

    // limita de clienți pe zi
    run('UPDATE magazin SET clienti_n = ? WHERE student_id = ?', M.CLIENTI_ZI.gratuit, ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/client`, {})).body.inchis, true);
    process.env.ZI_AZI = '2027-03-04';
    assert.ok((await p('POST', `/copii/${ana.id}/magazin/client`, {})).body.client);

    // timpul zilnic s-a terminat
    run('INSERT OR REPLACE INTO timp_zi (student_id, day, sec) VALUES (?, ?, ?)', ana.id, F.ziRo(), F.LIMITA_SEC);
    assert.equal((await p('GET', `/copii/${ana.id}/magazin`)).body.ramas, 0);
    assert.equal((await p('POST', `/copii/${ana.id}/magazin/client`, {})).status, 429);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

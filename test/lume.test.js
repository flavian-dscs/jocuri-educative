'use strict';
// Lumea Cuburilor: insula, salvarea verificată, mina cu întrebări și vizitele la prieteni.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const Lu = require('../server/lume');

test('lumea cuburilor: salvare, mină, vizite', async () => {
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
  process.env.ZI_AZI = '2027-02-10';
  try {
    await p('POST', '/inscriere', { email: 'l@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.deepEqual(d.marime, { X: 24, Y: 16, Z: 24 });
    const b = Buffer.from(d.blocuri, 'base64');
    assert.equal(b.length, 24 * 24 * 16);
    const i = (x, y, z) => x + z * 24 + y * 24 * 24;
    assert.ok(b[i(12, 1, 12)], 'insula are pământ în mijloc');
    assert.equal(b[i(0, 1, 0)], 10, 'apă la margine');
    assert.equal(d.inventar[7], 12, 'scânduri de început');

    // pun 2 scânduri (am 12) și sap un cub de iarbă
    const x = 12;
    const z = 12;
    let top = 15;
    while (!b[i(x, top, z)]) top--;
    b[i(x, top + 1, z)] = 7;
    b[i(x, top + 2, z)] = 7;
    let r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b.toString('base64') });
    assert.equal(r.status, 200);
    assert.equal(r.body.inventar[7], 10);
    // nu poți pune 20 de cuburi de aur pe care nu le ai
    const b2 = Buffer.from(b);
    for (let k = 0; k < 20; k++) b2[i(k, 10, 3)] = 15;
    r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b2.toString('base64') });
    assert.equal(r.status, 400);
    // stratul de jos nu se sapă
    const b3 = Buffer.from(b);
    b3[i(3, 0, 3)] = 0;
    assert.equal((await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b3.toString('base64') })).status, 400);
    // săpatul îți dă cubul înapoi
    const b4 = Buffer.from(b);
    b4[i(x, top + 2, z)] = 0;
    r = await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b4.toString('base64') });
    assert.equal(r.body.inventar[7], 11);

    // mina
    assert.equal((await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: 0 })).status, 409, 'fără întrebare');
    const q = (await p('GET', `/copii/${ana.id}/lume/intrebare`)).body;
    assert.ok(q.prompt && q.choices.length >= 2);
    assert.equal(q.corect, undefined, 'răspunsul corect nu pleacă la copil');
    const corect = Lu._asteapta.get(ana.id).q.corect;
    assert.deepEqual(q.urmator, { id: Lu.ORDINE[0], nume: Lu.BLOCURI[Lu.ORDINE[0]][1] }, 'copilul știe dinainte ce cub sapă');
    r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: corect })).body;
    assert.equal(r.corect, true);
    assert.equal(r.primit.n, 3);
    assert.equal(r.primit.id, Lu.ORDINE[0], 'cuburile vin în ordine fixă, nu la noroc');
    assert.equal(r.mina.azi, 1);
    assert.equal(r.serie, undefined, 'fără serie');
    // o greșeală: întrebarea revine după alte 2, iar dacă acum răspunde bine, primește un cub în plus (efortul)
    await p('GET', `/copii/${ana.id}/lume/intrebare`);
    const gresita = Lu._asteapta.get(ana.id).q;
    r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: (gresita.corect + 1) % gresita.choices.length })).body;
    assert.equal(r.corect, false);
    assert.equal(r.primit, null);
    const tipuri = [];
    for (let k = 0; k < 2; k++) {
      const qq = (await p('GET', `/copii/${ana.id}/lume/intrebare`)).body;
      assert.ok(!qq.reluata);
      r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: Lu._asteapta.get(ana.id).q.corect })).body;
      tipuri.push(r.primit.id);
      assert.equal(r.primit.n, 3);
    }
    assert.deepEqual(tipuri, [Lu.ORDINE[1], Lu.ORDINE[2]]);
    const din_nou = (await p('GET', `/copii/${ana.id}/lume/intrebare`)).body;
    assert.equal(din_nou.reluata, true);
    assert.equal(din_nou.prompt, gresita.prompt);
    r = (await p('POST', `/copii/${ana.id}/lume/raspuns`, { ales: Lu._asteapta.get(ana.id).q.corect })).body;
    assert.equal(r.efort, Lu.EFORT);
    assert.equal(r.primit.n, 3 + Lu.EFORT);
    // aurul vine la al 10-lea răspuns bun (nu la 3 la rând), diamantul la al 20-lea
    assert.equal(Lu.cubNr(3), Lu.ORDINE[2]);
    assert.equal(Lu.cubNr(10), Lu.AUR);
    assert.equal(Lu.cubNr(20), Lu.DIAMANT);
    assert.equal(r.mina.pana_la_aur, 6);

    // magazinul de cuburi: cuburi pe bănuți (nu poți cumpăra fără bani)
    run('UPDATE students SET coins = 0 WHERE id = ?', ana.id);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/magazin`, { tip: 8 })).status, 400, 'fără bănuți');
    run('UPDATE students SET coins = 3 WHERE id = ?', ana.id);
    const inainte = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(inainte.bani, 3);
    assert.equal(inainte.din_lectii, undefined, 'cuburile nu mai apar ca a doua monedă');
    r = (await p('POST', `/copii/${ana.id}/lume/magazin`, { tip: 8, pachete: 2 })).body;
    assert.deepEqual([r.primit.n, r.pret, r.bani], [2 * Lu.MAGAZIN.cuburi, 2, 1]);
    assert.equal(r.inventar[8], (inainte.inventar[8] || 0) + 6);
    r = (await p('POST', `/copii/${ana.id}/lume/magazin`, { tip: Lu.AUR })).body;
    assert.deepEqual([r.primit.n, r.bani], [Lu.MAGAZIN.pretioase, 0]);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/magazin`, { tip: 8 })).status, 400, 'bănuții s-au terminat');
    assert.equal((await p('POST', `/copii/${ana.id}/lume/magazin`, { tip: 99 })).status, 400);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, 0);
    // limita pe zi
    run('UPDATE lumi SET mina_n = ? WHERE student_id = ?', Lu.MAX_ZI.gratuit, ana.id);
    assert.equal((await p('GET', `/copii/${ana.id}/lume/intrebare`)).body.gata, true);

    // vizite: doar la prieteni (frații devin prieteni automat dacă părintele trimite cererea)
    assert.equal((await p('GET', `/copii/${ana.id}/lume/vizita/${dan.id}`)).status, 404);
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    const v = (await p('GET', `/copii/${ana.id}/lume/vizita/${dan.id}`)).body;
    assert.equal(v.gazda.first_name, 'Dan');
    assert.equal(v.dat_inima, false);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/vizita/${dan.id}/inima`, {})).body.inimi, 1);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/vizita/${dan.id}/inima`, {})).body.inimi, 1, 'o inimioară pe zi');
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d.prieteni[0].first_name, 'Dan');
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

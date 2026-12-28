'use strict';
// Lumea Cuburilor: 📜 provocările de construcție (verificate pe insula salvată, premiul o singură dată)
// și 🗝️ comoara zilei (una pe zi, la locul ales de server).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { run, one } = require('../server/db');
const Lu = require('../server/lume');
const P = require('../server/lume-provocari');

test('planurile: celulele, potrivirea și locul comorii', () => {
  const turn = P.DEF.get('turn');
  assert.equal(turn.celule.length, 5);
  assert.ok(turn.celule.every(([dx, , dz, tip]) => dx === 0 && dz === 0 && tip === 0));
  const casuta = P.DEF.get('casuta');
  assert.equal(casuta.celule.filter((c) => c[3] === 0).length, 23, 'căsuța: 23 de cuburi');
  assert.equal(casuta.celule.filter((c) => c[3] === -1).length, 4, 'interiorul și ușa rămân goale');
  const fluture = P.DEF.get('fluture');
  assert.equal(fluture.celule.filter((c) => c[4]).length, 4, 'aripa dreaptă e ascunsă (simetria)');
  assert.ok(P.DEF.get('iaz').celule.every((c) => c[1] === -1 && c[3] === 10), 'iazul e săpat în pământ și umplut cu apă');
  assert.ok(P.potrivit(7, 0) && !P.potrivit(10, 0) && P.potrivit(0, -1) && !P.potrivit(12, 14));
  for (const p of P.PROVOCARI) {
    assert.ok(p.titlu && p.text && p.tema && p.icon, p.id);
    assert.ok(p.premiu.bani >= 0);
    for (const id of Object.keys(p.premiu.cuburi || {})) assert.ok(Lu.BLOCURI[id], `${p.id}: cub ${id}`);
  }
  // cuburile noi există și se pot săpa în mină
  assert.deepEqual(Lu.BLOCURI.slice(18).map((b) => b[0]), ['trambulina', 'usa', 'flori']);
  for (const id of [18, 19, 20]) assert.ok(Lu.ORDINE.includes(id));
  // comoara: pe un cub natural de la suprafață, aceeași în aceeași zi
  const b = Lu.genereaza(7);
  const m = { X: Lu.X, Y: Lu.Y, Z: Lu.Z };
  const a1 = P.locComoara(b, m, 7, '2027-02-10');
  assert.deepEqual(a1, P.locComoara(b, m, 7, '2027-02-10'));
  const i = (x, y, z) => x + z * Lu.X + y * Lu.X * Lu.Z;
  assert.ok([1, 2, 4].includes(b[i(a1.x, a1.y, a1.z)]));
  assert.equal(b[i(a1.x, a1.y + 1, a1.z)], 0, 'deasupra comorii e cer liber');
});

test('provocare și comoară prin API', async () => {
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
    await p('POST', '/inscriere', { email: 'lp@ex.ro', password: 'parola123', acord: true });
    const ana = (await p('POST', '/copii', { first_name: 'Ana', grade: 1, gender: 'F' })).body.copil;
    let d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d.provocari.lista.length, P.PROVOCARI.length);
    assert.deepEqual(d.provocari.facute, {});
    assert.ok(d.provocari.lista[0].celule.length, 'planurile pleacă cu celulele gata făcute');
    assert.ok(d.comoara && !d.comoara.gasita && d.comoara.cufar.n > 0);
    assert.equal(d.tipuri.length, 20);
    const b = Buffer.from(d.blocuri, 'base64');
    const i = (x, y, z) => x + z * 24 + y * 24 * 24;
    // un turn de 5 scânduri în (12, top+1, 12)
    let top = 15;
    while (!b[i(12, top, 12)]) top--;
    const y0 = top + 1;
    // planul nu e gata: 409, fără premiu
    assert.equal((await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn', x: 12, y: y0, z: 12 })).status, 409);
    for (let k = 0; k < 5; k++) b[i(12, y0 + k, 12)] = 7;
    assert.equal((await p('PUT', `/copii/${ana.id}/lume`, { blocuri: b.toString('base64') })).status, 200);
    const bani0 = one('SELECT coins FROM students WHERE id = ?', ana.id).coins;
    assert.equal((await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'nu-exista', x: 12, y: y0, z: 12 })).status, 400);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn', x: 11, y: y0, z: 12 })).status, 409, 'în alt loc nu e turnul');
    let r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn', x: 12, y: y0, z: 12 });
    assert.equal(r.status, 200);
    assert.equal(r.body.deja, false);
    assert.equal(r.body.premiu.bani, 1);
    assert.deepEqual(r.body.premiu.cuburi, [{ id: 10, nume: 'Apă', n: 4 }]);
    assert.equal(r.body.inventar[10], 4);
    assert.equal(r.body.bani, bani0 + 1);
    assert.deepEqual(r.body.facute.turn, { zi: '2027-02-10', x: 12, y: y0, z: 12 });
    assert.ok((r.body.abtibilduri_noi || []).some((x) => x.cheie === 'lume-provocare'), 'abțibildul „Primul plan”');
    // a doua oară: bravo, dar fără premiu
    r = await p('POST', `/copii/${ana.id}/lume/provocare`, { id: 'turn', x: 12, y: y0, z: 12 });
    assert.equal(r.body.deja, true);
    assert.equal(one('SELECT coins FROM students WHERE id = ?', ana.id).coins, bani0 + 1);

    // comoara zilei: doar la locul ei, o dată pe zi
    d = (await p('GET', `/copii/${ana.id}/lume`)).body;
    const c = d.comoara;
    assert.deepEqual(d.provocari.facute.turn.x, 12);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x + 1, y: c.y, z: c.z })).status, 400);
    r = await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x, y: c.y, z: c.z });
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.primit.n, c.cufar.n);
    assert.equal(r.body.inventar[c.cufar.id], (d.inventar[c.cufar.id] || 0) + c.cufar.n);
    assert.equal((await p('POST', `/copii/${ana.id}/lume/comoara`, { x: c.x, y: c.y, z: c.z })).status, 409, 'o comoară pe zi');
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).body.comoara.gasita, true);
    // a doua zi: altă comoară, din nou de găsit
    process.env.ZI_AZI = '2027-02-11';
    const d2 = (await p('GET', `/copii/${ana.id}/lume`)).body;
    assert.equal(d2.comoara.gasita, false);
    // insulele vechi (fără coloanele noi completate) se încarcă la fel
    run("UPDATE lumi SET provocari = '{}', comoara = NULL WHERE student_id = ?", ana.id);
    assert.equal((await p('GET', `/copii/${ana.id}/lume`)).status, 200);
  } finally {
    delete process.env.ZI_AZI;
    server.close();
  }
});

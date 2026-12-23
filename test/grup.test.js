'use strict';
// 👫 Jocurile în grup, în direct: camera gazdei, invitațiile (doar prieteni), intrarea pe /ws/grup,
// cuburile verificate (inventar, „doar ce ai pus tu”), trimis acasă, reacții din listă, salvarea insulei.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const WebSocket = require('ws');

test('Lumea Cuburilor împreună: invitații, cuburi verificate, trimis acasă, salvare', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { run, one } = require('../server/db');
  const Lu = require('../server/lume');
  const G = require('../server/grup');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const port = server.address().port;
  const root = `http://localhost:${port}`;
  // fiecare familie are cookie-ul ei
  const familie = () => {
    let cookie = '';
    const p = async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
    return { p, cookie: () => cookie };
  };
  const leaga = (fam, copil, camera) => new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://localhost:${port}/ws/grup?copil=${copil}&camera=${camera}`, { headers: { cookie: fam.cookie() } });
    const coada = [];
    const asteptari = [];
    ws.on('message', (raw) => {
      const d = JSON.parse(raw);
      const k = asteptari.findIndex((a) => a.f(d));
      if (k >= 0) asteptari.splice(k, 1)[0].r(d);
      else coada.push(d);
    });
    ws.astept = (f, ms = 3000) => new Promise((r, rj) => {
      const k = coada.findIndex(f);
      if (k >= 0) return r(coada.splice(k, 1)[0]);
      const a = { f, r };
      asteptari.push(a);
      setTimeout(() => {
        const j = asteptari.indexOf(a);
        if (j >= 0) {
          asteptari.splice(j, 1);
          rj(new Error('nu a venit mesajul'));
        }
      }, ms);
    });
    ws.trimite = (d) => ws.send(JSON.stringify(d));
    ws.on('open', () => resolve(ws));
    ws.on('unexpected-response', (_req, res) => reject(Object.assign(new Error(`refuzat ${res.statusCode}`), { status: res.statusCode })));
    ws.on('error', reject);
  });
  const legaturi = [];
  try {
    const A = familie();
    const B = familie();
    const C = familie();
    await A.p('POST', '/inscriere', { email: 'grup-a@ex.ro', password: 'parola123', acord: true });
    await B.p('POST', '/inscriere', { email: 'grup-b@ex.ro', password: 'parola123', acord: true });
    await C.p('POST', '/inscriere', { email: 'grup-c@ex.ro', password: 'parola123', acord: true });
    const ana = (await A.p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await B.p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;
    const ion = (await C.p('POST', '/copii', { first_name: 'Ion', grade: 3, gender: 'M' })).body.copil;
    // Ana și Dan sunt prieteni (aprobați de părinți); Ion nu e prietenul Anei
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    await A.p('GET', `/copii/${ana.id}/lume`);
    await B.p('GET', `/copii/${dan.id}/lume`);
    run('UPDATE lumi SET inventar = ? WHERE student_id = ?', JSON.stringify({ 8: 5 }), dan.id);

    // gazda deschide camera; doar ea invită, doar prietenii
    const cam = (await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'lume' })).body;
    assert.strictEqual(cam.max, 4);
    // cel mult 4 copii cu gazda cu tot: Ana + 3 invitați; al patrulea invitat nu mai încape
    const altii = [];
    for (const n of ['Eva', 'Gelu', 'Ilie', 'Oana']) {
      const x = (await C.p('POST', '/copii', { first_name: n, grade: 2, gender: 'F' })).body.copil;
      run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, x.id);
      altii.push(x);
    }
    const plin = await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'oras' });
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup/${plin.body.id}/invita`, { spre: altii.slice(0, 3).map((x) => x.id) })).status, 200);
    const prea = await A.p('POST', `/copii/${ana.id}/grup/${plin.body.id}/invita`, { spre: altii[3].id });
    assert.strictEqual(prea.status, 409);
    assert.match(prea.body.error, /cel mult 4/);
    G._camere.delete(plin.body.id); // camera de probă se închide
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'lume' })).body.id, cam.id, 'aceeași cameră');
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'sah' })).status, 400);
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup/${cam.id}/invita`, { spre: ion.id })).status, 400);
    assert.strictEqual((await B.p('POST', `/copii/${dan.id}/grup/${cam.id}/invita`, { spre: ana.id })).status, 403);

    // neinvitat: nu intră
    await assert.rejects(leaga(B, dan.id, cam.id), (e) => e.status === 403);
    await assert.rejects(leaga(C, ion.id, cam.id), (e) => e.status === 403);
    await assert.rejects(leaga(A, dan.id, cam.id), (e) => e.status === 404, 'alt părinte nu poate intra în numele lui Dan');

    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup/${cam.id}/invita`, { spre: [dan.id] })).status, 200);
    const inv = (await B.p('GET', `/copii/${dan.id}/joc-online`)).body.grupuri;
    assert.strictEqual(inv.length, 1);
    assert.strictEqual(inv[0].id, cam.id);
    assert.strictEqual(inv[0].cu.first_name, 'Ana');

    const wa = await leaga(A, ana.id, cam.id);
    legaturi.push(wa);
    const bunA = await wa.astept((d) => d.t === 'bun');
    assert.ok(bunA.eu_gazda);
    assert.strictEqual(Buffer.from(bunA.blocuri, 'base64').length, Lu.X * Lu.Y * Lu.Z);
    const wb = await leaga(B, dan.id, cam.id);
    legaturi.push(wb);
    const bunB = await wb.astept((d) => d.t === 'bun');
    assert.strictEqual(bunB.eu_gazda, false);
    assert.deepStrictEqual(bunB.inventar, { 8: 5 });
    assert.strictEqual((await wa.astept((d) => d.t === 'intra')).m.first_name, 'Dan');
    assert.strictEqual((await B.p('GET', `/copii/${dan.id}/joc-online`)).body.grupuri.length, 0, 'invitația s-a folosit');

    // pozițiile ajung la ceilalți
    wb.trimite({ t: 'p', x: 3.5, y: 6, z: 4.25, yaw: 1 });
    const poz = await wa.astept((d) => d.t === 'poz');
    assert.deepStrictEqual(poz.l[0], [dan.id, 3.5, 6, 4.25, 1]);

    // un cub pus de Dan, din inventarul lui: apare la toți
    const sus = Lu.Y - 2;
    wb.trimite({ t: 'cub', x: 2, y: sus, z: 2, v: 8 });
    const cubA = await wa.astept((d) => d.t === 'cub');
    assert.strictEqual(cubA.v, 8);
    assert.strictEqual(cubA.de, dan.id);
    assert.deepStrictEqual((await wb.astept((d) => d.t === 'inv')).inv, { 8: 4 });
    // un cub pe care Dan nu-l are
    wb.trimite({ t: 'cub', x: 3, y: sus, z: 2, v: 16 });
    assert.match((await wb.astept((d) => d.t === 'nu')).mesaj, /Nu mai ai/);
    // Dan nu poate scoate cuburile Anei, dar pe ale lui da
    const iDeAna = [...Buffer.from(bunA.blocuri, 'base64')].findIndex((v, i) => v && i >= Lu.X * Lu.Z);
    const [ax, ay, az] = [iDeAna % Lu.X, Math.floor(iDeAna / (Lu.X * Lu.Z)), Math.floor(iDeAna / Lu.X) % Lu.Z];
    wb.trimite({ t: 'cub', x: ax, y: ay, z: az, v: 0 });
    assert.match((await wb.astept((d) => d.t === 'nu')).mesaj, /doar cuburile puse de tine/);
    // gazda poate scoate orice și îl primește în inventar
    const invAinainte = Lu.inventarDe(one('SELECT inventar FROM lumi WHERE student_id = ?', ana.id));
    wa.trimite({ t: 'cub', x: ax, y: ay, z: az, v: 0 });
    const scos = await wb.astept((d) => d.t === 'cub' && d.de === ana.id);
    assert.strictEqual(scos.v, 0);
    const v0 = Buffer.from(bunA.blocuri, 'base64')[iDeAna];
    assert.strictEqual(Lu.inventarDe(one('SELECT inventar FROM lumi WHERE student_id = ?', ana.id))[v0], (invAinainte[v0] || 0) + 1);

    // reacțiile: doar din listă
    wb.trimite({ t: 'r', k: 'salut' });
    assert.strictEqual((await wa.astept((d) => d.t === 'r')).text, '👋 Salut!');
    wb.trimite({ t: 'r', k: 'orice text' });

    // cât e camera deschisă, insula gazdei nu se salvează din altă parte
    assert.strictEqual((await A.p('PUT', `/copii/${ana.id}/lume`, { blocuri: bunA.blocuri })).status, 409);

    // gazda îl trimite pe Dan acasă: nu mai poate intra în camera asta
    wa.trimite({ t: 'alunga', id: dan.id });
    await wb.astept((d) => d.t === 'alungat');
    assert.strictEqual((await wa.astept((d) => d.t === 'iese')).id, dan.id);
    await assert.rejects(leaga(B, dan.id, cam.id), (e) => e.status === 403);
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup/${cam.id}/invita`, { spre: dan.id })).status, 409);

    // cubul lui Dan e salvat pe insula Anei
    G._camere.get(cam.id).murdar = true;
    wa.close();
    await new Promise((r) => setTimeout(r, 200));
    const b = Buffer.from(one('SELECT blocuri FROM lumi WHERE student_id = ?', ana.id).blocuri, 'base64');
    assert.strictEqual(b[2 + 2 * Lu.X + sus * Lu.X * Lu.Z], 8);

    // 🏙️ Orașul sKOOLplay împreună: altă cameră, aceleași reguli (Dan poate veni aici, a fost trimis acasă doar de pe insulă)
    const oras = (await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'oras' })).body;
    assert.strictEqual(oras.joc, 'oras');
    assert.notStrictEqual(oras.id, cam.id);
    await A.p('POST', `/copii/${ana.id}/grup/${oras.id}/invita`, { spre: dan.id });
    assert.strictEqual((await B.p('GET', `/copii/${dan.id}/joc-online`)).body.grupuri[0].joc, 'oras');
    const oa = await leaga(A, ana.id, oras.id);
    legaturi.push(oa);
    const bunOa = await oa.astept((d) => d.t === 'bun');
    assert.ok(bunOa.reactii.vin, 'reacțiile orașului');
    assert.strictEqual(bunOa.blocuri, undefined);
    const ob = await leaga(B, dan.id, oras.id);
    legaturi.push(ob);
    await ob.astept((d) => d.t === 'bun');
    // mașina lui Dan: poziția, cartierul, vehiculul și culoarea (verificate)
    ob.trimite({ t: 'p', x: 12.5, z: -4, h: 1.5, v: 3, cartier: 'nu-exista', vehicul: 'racheta', culoare: 'x' });
    const pozO = await oa.astept((d) => d.t === 'poz');
    const [id, x, z, hh, v, cartier, vehicul, hex] = pozO.l[0];
    assert.deepStrictEqual([id, x, z, hh, v, cartier], [dan.id, 12.5, -4, 1.5, 3, 'centru']);
    assert.ok(vehicul && /^#/.test(hex), 'vehicul și culoare din listă');
    // anunțurile jocului și reacțiile orașului
    ob.trimite({ t: 'anunt', tip: 'tura', meserie: 'nu-exista' });
    ob.trimite({ t: 'r', k: 'vin' });
    assert.strictEqual((await oa.astept((d) => d.t === 'r')).text, '📍 Vin la tine!');
    // doi copii în oraș: un „oraș cu prietenii” pentru fiecare
    assert.strictEqual(one('SELECT impreuna FROM oras_stare WHERE student_id = ?', ana.id).impreuna, 1);
    assert.strictEqual(one('SELECT impreuna FROM oras_stare WHERE student_id = ?', dan.id).impreuna, 1);
    // cuburile nu au ce căuta în oraș
    ob.trimite({ t: 'cub', x: 2, y: 5, z: 2, v: 8 });
    await assert.rejects(oa.astept((d) => d.t === 'cub', 400));
  } finally {
    for (const w of legaturi) w.terminate();
    server.close();
  }
});

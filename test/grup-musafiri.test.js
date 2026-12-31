'use strict';
// 👫 Camerele în direct (SARCINI, „copiii dintr-o cameră sunt prieteni cu gazda, dar nu neapărat între ei”):
// doi musafiri care NU sunt prieteni între ei se văd doar cu prenumele și inițiala (fără nume de familie, fără cod de
// prieten), nu primesc lista prietenilor gazdei, nu pot invita și nu pot trimite pe nimeni acasă; nu se pot împrieteni
// și nu își pot trimite nimic după cameră (reacțiile, țelul comun, duelurile cer prietenia aprobată de părinți).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const WebSocket = require('ws');

test('Camera în direct: musafirii care nu sunt prieteni între ei', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { run } = require('../server/db');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const port = server.address().port;
  const root = `http://localhost:${port}`;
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
    const toate = [];
    ws.on('message', (raw) => toate.push(JSON.parse(raw)));
    ws.astept = async (f, ms = 3000) => {
      for (let t = 0; t < ms / 20; t++) {
        const k = toate.findIndex(f);
        if (k >= 0) return toate.splice(k, 1)[0];
        await new Promise((r) => setTimeout(r, 20));
      }
      throw new Error('nu a venit mesajul');
    };
    ws.toate = toate;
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
    await A.p('POST', '/inscriere', { email: 'musafiri-a@ex.ro', password: 'parola123', acord: true });
    await B.p('POST', '/inscriere', { email: 'musafiri-b@ex.ro', password: 'parola123', acord: true });
    await C.p('POST', '/inscriere', { email: 'musafiri-c@ex.ro', password: 'parola123', acord: true });
    const ana = (await A.p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const dan = (await B.p('POST', '/copii', { first_name: 'Dan', grade: 2, gender: 'M' })).body.copil;
    const ion = (await C.p('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;
    run("UPDATE students SET last_name = 'Popescu' WHERE id = ?", dan.id);
    run("UPDATE students SET last_name = 'Ionescu' WHERE id = ?", ion.id);
    // Dan și Ion sunt prietenii Anei, dar nu și prieteni între ei
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, dan.id);
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ion.id, ana.id);

    const cam = (await A.p('POST', `/copii/${ana.id}/grup`, { joc: 'oras' })).body;
    assert.strictEqual((await A.p('POST', `/copii/${ana.id}/grup/${cam.id}/invita`, { spre: [dan.id, ion.id] })).status, 200);
    const wa = await leaga(A, ana.id, cam.id);
    legaturi.push(wa);
    const bunA = await wa.astept((d) => d.t === 'bun');
    assert.strictEqual(bunA.prieteni.length, 2, 'gazda își vede prietenii (ca să-i invite)');
    const wd = await leaga(B, dan.id, cam.id);
    legaturi.push(wd);
    const bunD = await wd.astept((d) => d.t === 'bun');
    const wi = await leaga(C, ion.id, cam.id);
    legaturi.push(wi);
    const bunI = await wi.astept((d) => d.t === 'bun');

    // musafirii nu primesc lista prietenilor gazdei
    assert.strictEqual(bunD.prieteni, undefined);
    assert.strictEqual(bunI.prieteni, undefined);
    // Dan îl vede pe Ion doar cu prenumele și inițiala: fără numele de familie, fără codul de prieten
    const ionLaDan = (await wd.astept((d) => d.t === 'intra')).m;
    assert.strictEqual(ionLaDan.nume, 'Ion I.');
    assert.strictEqual(ionLaDan.first_name, 'Ion');
    const text = JSON.stringify([ionLaDan, bunI.membri, bunD.membri]);
    assert.ok(!/Popescu|Ionescu/.test(text), 'fără nume de familie');
    assert.ok(!/cod_prieten|ION-\d|DAN-\d|last_name|email|parent/i.test(text), 'fără cod de prieten și fără datele părinților');
    for (const m of bunI.membri) assert.deepStrictEqual(Object.keys(m).sort(), ['first_name', 'gender', 'id', 'level', 'nume', 'tinuta']);

    // un musafir nu poate invita și nu poate trimite pe nimeni acasă
    assert.strictEqual((await B.p('POST', `/copii/${dan.id}/grup/${cam.id}/invita`, { spre: ion.id })).status, 403);
    wd.trimite({ t: 'alunga', id: ion.id });
    await new Promise((r) => setTimeout(r, 150));
    assert.ok(!wi.toate.some((d) => d.t === 'alungat'), 'Ion a rămas în cameră');
    // fără text liber: doar reacțiile din listă
    wd.trimite({ t: 'r', k: 'Salut, care e codul tău?' });
    await new Promise((r) => setTimeout(r, 150));
    assert.ok(!wi.toate.some((d) => d.t === 'r'), 'textul liber nu ajunge');

    // după cameră: nicio legătură directă între doi copii care nu sunt prieteni
    assert.match((await B.p('POST', `/copii/${dan.id}/reactie`, { spre: ion.id, tip: 'bravo' })).body.error || '', /doar prietenilor/);
    assert.notStrictEqual((await B.p('POST', `/copii/${dan.id}/joc-online`, { spre: ion.id, joc: 'x-si-0' })).status, 201);
    assert.notStrictEqual((await B.p('POST', `/copii/${dan.id}/duel-live`, { spre: ion.id, domeniu: 'matematica' })).status, 201);
  } finally {
    for (const w of legaturi) w.close();
    await new Promise((r) => setTimeout(r, 100));
    server.close();
    server.closeAllConnections?.();
  }
});

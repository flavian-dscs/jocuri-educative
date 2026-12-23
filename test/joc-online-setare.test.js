'use strict';
// 🌐 Setarea părintelui „Jocul în direct cu prietenii”: oprită, copilul nu mai trimite și nu mai primește invitații
// în direct (camerele de joc împreună, duelul live, șahul live); jocurile pe rând rămân.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const SC = require('../server/setari-copil');
const G = require('../server/grup');
const DL = require('../server/duel-live');

test('părintele oprește jocul în direct cu prietenii', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const familie = () => {
    const t = { cookie: '' };
    t.p = async (method, url, body) => {
      const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie: t.cookie }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) t.cookie = set.split(';')[0];
      return { status: res.status, body: await res.json() };
    };
    return t;
  };
  try {
    const f1 = familie();
    await f1.p('POST', '/inscriere', { email: 'unu@ex.ro', password: 'parola123', acord: true });
    const ana = (await f1.p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const f2 = familie();
    await f2.p('POST', '/inscriere', { email: 'doi@ex.ro', password: 'parola123', acord: true });
    const ion = (await f2.p('POST', '/copii', { first_name: 'Ion', grade: 2, gender: 'M' })).body.copil;
    run("INSERT INTO prietenii (din, spre, stare) VALUES (?, ?, 'prieteni')", ana.id, ion.id);
    const elev = (id) => one('SELECT * FROM students WHERE id = ?', id);

    // implicit pornit
    assert.equal(SC.poateOnline(ana.id), true);
    assert.equal(SC.pentru(ana.id, 2).online, true);

    // părintele lui Ion îl oprește (din ⚙️ Setări)
    assert.equal((await f2.p('PUT', `/copii/${ion.id}/setari`, { online: false })).status, 200);
    assert.equal(SC.poateOnline(ion.id), false);
    assert.equal(SC.pentru(ion.id, 2).online, false);

    // Ana nu-l poate invita în cameră și nici la duel live
    const cam = G.deschide(elev(ana.id), 'lume');
    assert.throws(() => G.invita(elev(ana.id), cam.id, ion.id), /nu poate juca acum în direct/);
    const domeniu = require('../server/duel').domenii(2)[0].id;
    assert.throws(() => DL.invita(elev(ana.id), ion.id, domeniu), /nu poate juca acum în direct/);
    // Ion nu poate deschide o cameră și nu vede invitațiile în direct
    assert.throws(() => G.deschide(elev(ion.id), 'oras'), /au oprit jocul în direct/);
    assert.deepEqual(G.invitatii(elev(ion.id)), []);

    // o invitație trimisă înainte de oprire nu mai poate fi acceptată
    await f2.p('PUT', `/copii/${ion.id}/setari`, { online: true });
    const d = DL.invita(elev(ana.id), ion.id, domeniu);
    assert.equal(DL.pentruCopil(elev(ion.id)).invitatii.length, 1);
    await f2.p('PUT', `/copii/${ion.id}/setari`, { online: false });
    assert.equal(DL.pentruCopil(elev(ion.id)).invitatii.length, 0);
    assert.throws(() => DL.accepta(elev(ion.id), d.id), /au oprit jocul în direct/);

    // repornit: merge din nou
    await f2.p('PUT', `/copii/${ion.id}/setari`, { online: true });
    assert.ok(G.invita(elev(ana.id), cam.id, ion.id).invitati.includes(ion.id));
  } finally {
    server.close();
  }
});

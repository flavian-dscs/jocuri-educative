'use strict';
// „De-a meseriile”: sarcinile sunt bune la toate clasele, tura dă stele, bănuți (cu plafon) și uniforma
// (doar la prima tură perfectă); uniforma nu se poate cumpăra.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const Me = require('../server/meserii');
const { rng } = require('../server/concurs');

test('sarcinile meseriilor: corecte la fiecare clasă', () => {
  for (const m of Me.MESERII)
    for (let g = 0; g <= 4; g++)
      for (let seed = 1; seed <= 40; seed++) {
        const r = rng(seed * 7919 + g);
        for (const f of Me.SARCINI[m.id]) {
          const x = f(r, g);
          const unde = `${m.id} clasa ${g}: ${x.text}`;
          assert.ok(x.text && !/undefined|NaN|null/.test(x.text + x.choices.join('|')), unde);
          assert.ok(x.choices.length >= 2 && x.choices.length <= 4, unde);
          assert.equal(new Set(x.choices).size, x.choices.length, unde);
          assert.ok(x.corect >= 0 && x.corect < x.choices.length, unde);
          for (const v of x.choices) assert.ok(!/(^|\D)-\d/.test(v), `fără numere negative: ${unde} → ${v}`);
        }
      }
});

test('tura de lucru: stele, bănuți, uniforma', async () => {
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
  try {
    await p('POST', '/inscriere', { email: 'm@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Matei', grade: 0, gender: 'M' })).body.copil;
    let d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.meserii.length, 20);
    assert.ok(d.meserii.every((m) => m.stele === 0));

    // uniforma nu se cumpără și nu se poartă înainte de a fi câștigată
    assert.equal((await p('POST', `/copii/${c.id}/garderoba/cumpara`, { obiect: 'casca-pompier' })).status, 403);
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 403);
    const g0 = (await p('GET', `/copii/${c.id}/garderoba`)).body;
    assert.equal(g0.obiecte.find((o) => o.id === 'casca-pompier').are, false);

    // o tură cu toate greșite: fără stele și fără bănuți
    const joaca = async (meserie, gresite) => {
      const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie })).body;
      assert.equal(t.sarcini.length, Me.PE_TURA);
      assert.equal(t.sarcini[0].corect, undefined, 'răspunsul corect nu pleacă pe telefon');
      let r;
      for (let i = 0; i < t.sarcini.length; i++) {
        r = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: i < gresite ? 99 : Me.__corect(t.tura, i) })).body;
        assert.equal(typeof r.raspuns, 'number');
      }
      return r;
    };
    let r = await joaca('pompier', 5);
    assert.equal(r.gata, true);
    assert.equal(r.rezultat.stele, 0);
    assert.equal(r.rezultat.bani, 0);

    // tura perfectă (răspunsurile corecte le luăm din modul, ca un copil care știe tot)
    const perfecta = async (meserie) => {
      const t = Me.start({ ...one('SELECT * FROM students WHERE id = ?', c.id) }, meserie);
      let x;
      for (let i = 0; i < t.sarcini.length; i++) {
        x = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: Me.__corect(t.tura, i) })).body;
        assert.equal(x.corect, true);
      }
      return x;
    };
    r = await perfecta('pompier');
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.bani, Me.BANUTI.pe_tura);
    assert.equal(r.rezultat.uniforma.id, 'casca-pompier');
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'meserie-pompier'", c.id));
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 200);
    // a doua tură perfectă: fără uniformă din nou
    r = await perfecta('pompier');
    assert.equal(r.rezultat.uniforma, null);
    // plafonul de bănuți pe zi
    for (let k = 0; k < Me.BANUTI.ture_pe_zi; k++) r = await perfecta('doctor');
    assert.equal(r.rezultat.bani, 0);
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.banuti.ramase_azi, 0);
    assert.equal(d.meserii.find((m) => m.id === 'pompier').stele, 3);

    // tura altui copil / sarcină sărită
    const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pilot' })).body;
    assert.equal((await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: 2, ales: 0 })).status, 409);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'vrajitor' })).status, 404);
  } finally {
    server.close();
  }
});

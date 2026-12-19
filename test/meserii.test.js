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

test('sarcinile meseriilor: corecte la fiecare clasă și la fiecare nivel', () => {
  for (const m of Me.MESERII)
    for (let g = 0; g <= 4; g++)
      for (let seed = 1; seed <= 40; seed++) {
        const r = rng(seed * 7919 + g);
        const nivel = 1 + (seed % Me.NR_NIVELE);
        for (const f of Me.SARCINI[m.id]) {
          const x = Me.cuNivel(nivel, () => f(r, g));
          const unde = `${m.id} clasa ${g}: ${x.text}`;
          assert.ok(x.text && !/undefined|NaN|null/.test(x.text + x.choices.join('|')), unde);
          assert.ok(x.choices.length >= 2 && x.choices.length <= 4, unde);
          assert.equal(new Set(x.choices).size, x.choices.length, unde);
          assert.ok(x.corect >= 0 && x.corect < x.choices.length, unde);
          for (const v of x.choices) assert.ok(!/(^|\D)-\d/.test(v), `fără numere negative: ${unde} → ${v}`);
        }
      }
});

test('numerele cresc cu nivelul, dar rămân în programa clasei', () => {
  assert.equal(Me.NR_NIVELE, 10);
  for (const rand of Me.PLAFON) for (let k = 1; k < rand.length; k++) assert.ok(rand[k] >= rand[k - 1]);
  assert.ok(Me.PLAFON[0].every((x) => x <= 10), 'pregătitoare: până la 10');
  assert.ok(Me.PLAFON[1].every((x) => x <= 100), 'clasa I: până la 100');
  assert.ok(Me.NIVELE.every((n, k) => k === 0 || n.sarcini >= Me.NIVELE[k - 1].sarcini));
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
    assert.ok(d.meserii.every((m) => m.stele === 0 && m.deschis === 1 && m.terminate === 0 && m.niveluri.length === 10));
    assert.equal(d.nivele.length, 10);

    // uniforma nu se cumpără și nu se poartă înainte de a fi câștigată
    assert.equal((await p('POST', `/copii/${c.id}/garderoba/cumpara`, { obiect: 'casca-pompier' })).status, 403);
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 403);
    const g0 = (await p('GET', `/copii/${c.id}/garderoba`)).body;
    assert.equal(g0.obiecte.find((o) => o.id === 'casca-pompier').are, false);

    // o tură cu toate greșite: fără stele și fără bănuți
    const joaca = async (meserie, gresite) => {
      const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie })).body;
      assert.equal(t.sarcini.length, Me.PE_TURA);
      assert.equal(t.nivel, 1);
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
    const perfecta = async (meserie, nivel) => {
      const t = Me.start({ ...one('SELECT * FROM students WHERE id = ?', c.id) }, meserie, nivel);
      let x;
      for (let i = 0; i < t.sarcini.length; i++) {
        x = (await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i, ales: Me.__corect(t.tura, i) })).body;
        assert.equal(x.corect, true);
      }
      return x;
    };
    // nivelul 2 e închis până trece nivelul 1
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 2 })).status, 403);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 11 })).status, 400);
    r = await perfecta('pompier');
    assert.equal(r.rezultat.stele, 3);
    assert.equal(r.rezultat.bani, Me.BANUTI.pe_tura);
    assert.equal(r.rezultat.bani_nivel, Me.BANI_NIVEL);
    assert.equal(r.rezultat.deblocat, 2);
    assert.equal(r.rezultat.titlu, 'Ucenic');
    assert.equal(r.rezultat.uniforma.id, 'casca-pompier');
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'meserie-pompier'", c.id));
    assert.equal((await p('PUT', `/copii/${c.id}/garderoba/tinuta`, { tinuta: { cap: 'casca-pompier' } })).status, 200);
    // a doua tură perfectă la nivelul 1: fără uniformă și fără bonusul nivelului din nou
    r = await perfecta('pompier', 1);
    assert.equal(r.rezultat.uniforma, null);
    assert.equal(r.rezultat.bani_nivel, 0);
    assert.equal(r.rezultat.deblocat, null);
    // nivelurile 2–10: mai multe sarcini, cronometru, insigne la 5 și la 10
    for (let n = 2; n <= 10; n++) {
      r = await perfecta('pompier', n);
      assert.equal(r.rezultat.din, Me.NIVELE[n - 1].sarcini);
      assert.equal(r.rezultat.nivel, n);
      if (n === 5) assert.deepEqual(r.rezultat.insigne, ['⭐ Pompier: nivelul 5 – Priceput']);
      assert.equal(r.rezultat.deblocat, n < 10 ? n + 1 : null);
    }
    assert.equal(r.rezultat.ultimul, true);
    assert.equal(r.rezultat.titlu, 'Legendă');
    assert.equal(r.rezultat.bani_nivel, Me.BANI_NIVEL + Me.BANI_NIVEL_10);
    assert.ok(one("SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = 'meserie-pompier-n10'", c.id));
    // fără cronometru (A3): la pregătitoare, implicit nicio limită pe sarcină
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 10 })).body.sec, 0);
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.fara_timp, true);
    assert.ok(d.nivele.every((n) => n.sec === 0));
    // părintele pornește cronometrul: de la nivelul 4 există timp pe sarcină
    require('../server/setari-copil').salveaza(c.id, { fara_timp: 0 });
    assert.ok((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pompier', nivel: 10 })).body.sec > 0);
    assert.equal((await p('GET', `/copii/${c.id}/meserii`)).body.fara_timp, false);
    require('../server/setari-copil').salveaza(c.id, { fara_timp: 'auto' });
    // plafonul de bănuți pe zi
    for (let k = 0; k < Me.BANUTI.ture_pe_zi; k++) r = await perfecta('doctor');
    assert.equal(r.rezultat.bani, 0);
    d = (await p('GET', `/copii/${c.id}/meserii`)).body;
    assert.equal(d.banuti.ramase_azi, 0);
    const pomp = d.meserii.find((m) => m.id === 'pompier');
    assert.equal(pomp.stele, 3);
    assert.equal(pomp.terminate, 10);
    assert.equal(pomp.deschis, 10);

    // tura altui copil / sarcină sărită
    const t = (await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'pilot' })).body;
    assert.equal((await p('POST', `/copii/${c.id}/meserii/raspuns`, { tura: t.tura, i: 2, ales: 0 })).status, 409);
    assert.equal((await p('POST', `/copii/${c.id}/meserii/start`, { meserie: 'vrajitor' })).status, 404);
  } finally {
    server.close();
  }
});

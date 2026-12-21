'use strict';
// 🏅 Ești arbitru!: datele sporturilor și meciul arbitrat (răspunsurile stau pe server, bănuții au plafon).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const { SPORTURI } = require('../server/sporturi-date');

test('datele: fiecare sport are reguli și cel puțin 6 situații, cu răspunsul bun printre variante', () => {
  assert.ok(SPORTURI.length >= 8);
  const ids = new Set();
  for (const x of SPORTURI) {
    assert.ok(!ids.has(x.id), x.id);
    ids.add(x.id);
    assert.ok(x.reguli.length >= 5, x.id);
    assert.ok(x.situatii.length >= 6, x.id);
    for (const y of x.situatii) {
      assert.ok(y.var.length >= 3 && y.var[y.corect], `${x.id}: ${y.s}`);
      assert.strictEqual(new Set(y.var).size, y.var.length, `${x.id}: variante diferite`);
      assert.ok(y.explica.length > 10);
    }
    const tot = JSON.stringify(x);
    assert.ok(!/[şţŞŢ]/.test(tot), `${x.id}: diacritice cu virgulă`);
  }
});

test('serverul: regulile, meciul de 6 situații, Fluierul de aur, bănuții cu plafon, abțibildurile', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const K = require('../server/sporturi');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const noi = new Set();
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const json = await res.json();
    for (const a of json.abtibilduri_noi || []) noi.add(a.cheie);
    return { status: res.status, body: json };
  };
  try {
    await p('POST', '/inscriere', { email: 'sport@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Dan', grade: 3, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/sporturi`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.sporturi.length, SPORTURI.length);
    assert.ok(st.sporturi.every((x) => !x.am_reguli && x.reguli.length));
    assert.ok(!JSON.stringify(st).includes('"corect"'), 'răspunsurile nu pleacă la telefon');
    const bani0 = st.coins;

    assert.strictEqual((await p('POST', `${u}/meci`, { sport: 'curling' })).status, 404);
    st = (await p('POST', `${u}/reguli`, { sport: 'fotbal' })).body;
    assert.ok(st.sporturi.find((x) => x.id === 'fotbal').am_reguli);

    /** Un meci întreg; `gresite` = câte decizii greșește copilul (primele). */
    const joaca = async (sport, gresite) => {
      const m = (await p('POST', `${u}/meci`, { sport })).body;
      assert.strictEqual(m.situatii.length, K.PE_MECI);
      assert.ok(!JSON.stringify(m).includes('corect'));
      let r;
      for (let i = 0; i < m.situatii.length; i++) {
        const bun = K._meci(m.meci).q[i].corect;
        r = (await p('POST', `${u}/fluier`, { meci: m.meci, i, ales: i < gresite ? (bun + 1) % m.situatii[i].var.length : bun })).body;
        assert.strictEqual(r.corect, i >= gresite);
        if (i < m.situatii.length - 1) assert.ok(!r.gata);
      }
      assert.strictEqual((await p('POST', `${u}/fluier`, { meci: m.meci, i: 0, ales: 0 })).status, 404, 'meciul s-a încheiat');
      return r;
    };

    // o situație sărită nu se poate
    const m = (await p('POST', `${u}/meci`, { sport: 'volei' })).body;
    assert.strictEqual((await p('POST', `${u}/fluier`, { meci: m.meci, i: 2, ales: 0 })).status, 409);

    let r = await joaca('fotbal', 0);
    assert.deepStrictEqual([r.gata.bune, r.gata.aur, r.gata.aur_nou, r.gata.bani], [6, true, true, 2]);
    assert.ok(noi.has('sporturi-prim') && noi.has('sporturi-aur'));
    r = await joaca('fotbal', 1);
    assert.deepStrictEqual([r.gata.bune, r.gata.aur, r.gata.bani], [5, false, 1]);
    r = await joaca('oina', 3);
    assert.strictEqual(r.gata.bani, 0, '3 greșeli: fără bănuți');
    assert.ok(noi.has('sporturi-oina'));
    r = await joaca('baschet', 0);
    r = await joaca('handbal', 0);
    assert.strictEqual(r.bani_azi, 6, 'plafonul zilei');
    assert.strictEqual(r.gata.bani, 1, 'doar cât mai era până la plafon');
    r = await joaca('volei', 0);
    assert.strictEqual(r.gata.bani, 0);
    assert.strictEqual(r.coins, bani0 + 6);
    const f = r.sporturi.find((x) => x.id === 'fotbal');
    assert.deepStrictEqual([f.meciuri, f.bune, f.record, f.aur], [2, 11, 6, true]);
  } finally {
    server.close();
  }
});

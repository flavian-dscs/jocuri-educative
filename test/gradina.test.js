'use strict';
// 🌱 Grădina mea: creșterea plantelor (apă = răspunsuri bune, timp, îngrășământ), plantele lunii și serverul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
process.env.ZI_AZI = '2026-12-21'; // decembrie: iarna, plantele din casă

const test = require('node:test');
const assert = require('node:assert');
const G = require('../public/js/gradina-date.mjs');

test('datele: fiecare lună are plante și o plantă a lunii care se poate pune atunci', () => {
  for (let l = 1; l <= 12; l++) {
    const L = G.LUNI[l];
    assert.ok(L, `luna ${l}`);
    assert.ok(G.plantePentru(l).length >= 3, `${L.nume}: cel puțin 3 plante`);
    assert.ok(G.PLANTA[L.planta].luni.includes(l), `${L.nume}: planta lunii se pune în luna ei`);
    assert.ok(G.ANOTIMPURI[L.anotimp].luni.includes(l));
  }
  for (const l of [12, 1, 2]) assert.ok(G.plantePentru(l).every((p) => p.unde === 'casa'), 'iarna doar în casă');
  for (const p of G.PLANTE) {
    assert.ok(G.PARTI[p.parte], p.id);
    assert.ok(p.stiai.length > 20, p.id);
    assert.ok(!/[şţŞŢ]/.test(p.stiai + p.nume), `${p.id}: diacritice cu virgulă`);
  }
  assert.strictEqual(G.straturi(0), 4);
  assert.strictEqual(G.straturi(3), 5);
  assert.strictEqual(G.straturi(100), 9);
});

test('creșterea: fără apă nu crește; cu apă crește după timpul etapei; îngrășământul scurtează timpul', () => {
  const p = G.PLANTA.morcov; // 2 picături, 14 minute pe etapă
  const s = { planta: 'morcov', etapa: 0, apa: 0, grabit: 0, la: 0 };
  assert.strictEqual(G.creste(s, 4, 10 ** 9).etapa, 0, 'fără apă');
  assert.strictEqual(G.ceUrmeaza(s, 4), 'uda');
  const ud = { ...s, apa: 2 };
  assert.strictEqual(G.ceUrmeaza(ud, 4), 'ingrasa');
  assert.strictEqual(G.creste(ud, 4, p.minute * 60000 - 1).etapa, 0, 'timpul nu a trecut');
  const x = G.creste(ud, 4, p.minute * 60000);
  assert.deepStrictEqual([x.etapa, x.apa, x.la], [1, 0, p.minute * 60000]);
  assert.strictEqual(G.creste({ ...ud, grabit: G.GRABIRI }, 4, 0).etapa, 1, 'îngrășământul complet: crește pe loc');
  assert.strictEqual(G.ceUrmeaza({ ...ud, grabit: G.GRABIRI }, 4), 'asteapta');
  assert.strictEqual(G.apaPentru(p, 7), 3, 'arșița din iulie: o picătură în plus');
  assert.strictEqual(G.ceUrmeaza({ ...s, etapa: G.GATA }, 4), 'culege');
});

test('serverul: plantăm, udăm cu răspunsuri, culegem, planta lunii, straturi noi, bănuți cu plafon', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const K = require('../server/gradina');
  const { run } = require('../server/db');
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
    await p('POST', '/inscriere', { email: 'gradina@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/gradina`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.luna, 12);
    assert.strictEqual(st.deschise, 4);
    assert.deepStrictEqual(st.straturi, []);
    const bani0 = st.coins;
    assert.strictEqual(st.dar_azi, true, 'prima sămânță din zi e în dar');

    // ce nu se poate
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 0, planta: 'rosii' })).status, 400, 'roșiile nu se pun în decembrie');
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 4, planta: 'grau' })).status, 400, 'stratul 5 e încă închis');
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 0, planta: 'cactus' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 0, planta: 'crenguta-cires' })).status, 200);
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 0, planta: 'grau' })).status, 409, 'stratul e ocupat');
    assert.strictEqual((await p('GET', u)).body.dar_azi, false);
    // fără bănuți, a doua sămânță nu se poate cumpăra
    run('UPDATE students SET coins = 0 WHERE id = ?', c.id);
    assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: 1, planta: 'ceapa-verde' })).status, 402);
    run('UPDATE students SET coins = ? WHERE id = ?', bani0, c.id);
    assert.strictEqual((await p('POST', `${u}/intrebare`, { loc: 1 })).status, 404, 'stratul gol');
    assert.strictEqual((await p('POST', `${u}/culege`, { loc: 0, parte: 'floare' })).status, 409, 'nu e gata');

    /** Udă și grăbește stratul până e gata de cules (răspunsuri bune); întoarce câte întrebări au trebuit. */
    const crește = async (loc) => {
      let n = 0;
      for (;;) {
        const s = st.straturi.find((x) => x.loc === loc);
        if (s.ce === 'culege') return n;
        const q = (await p('POST', `${u}/intrebare`, { loc })).body;
        assert.ok(q.set && q.intrebare.choices.length >= 2, 'o întrebare');
        assert.strictEqual(q.intrebare.corect, undefined, 'răspunsul nu pleacă la telefon');
        const r = (await p('POST', `${u}/raspuns`, { set: q.set, ales: K._intrebare(q.set).corect })).body;
        assert.ok(r.corect);
        st = r;
        n++;
        assert.ok(n < 40);
      }
    };

    // un răspuns greșit nu udă
    let q = (await p('POST', `${u}/intrebare`, { loc: 0 })).body;
    assert.strictEqual(q.fel, 'uda');
    const bun = K._intrebare(q.set).corect;
    let r = (await p('POST', `${u}/raspuns`, { set: q.set, ales: (bun + 1) % q.intrebare.choices.length })).body;
    assert.strictEqual(r.corect, false);
    assert.strictEqual(r.straturi[0].apa, 0);
    assert.strictEqual((await p('POST', `${u}/raspuns`, { set: q.set, ales: bun })).status, 404, 'o întrebare, un răspuns');
    st = r;

    // crenguța: 2 picături + 3 îngrășăminte pe fiecare din cele 3 etape
    assert.strictEqual(await crește(0), 3 * (2 + G.GRABIRI));
    assert.strictEqual((await p('POST', `${u}/intrebare`, { loc: 0 })).status, 409, 'gata de cules: nu mai udăm');

    // culesul, cu partea greșită: fără bănuțul în plus; e planta lunii decembrie
    r = (await p('POST', `${u}/culege`, { loc: 0, parte: 'fruct' })).body;
    assert.deepStrictEqual([r.recolta.parte_buna, r.recolta.bani, r.recolta.nou, r.recolta.planta_lunii, r.recolta.luna_noua], [false, 3, true, true, true]);
    assert.deepStrictEqual(r.lunar, [12]);
    assert.strictEqual(r.ierbar['crenguta-cires'], 1);
    assert.strictEqual(r.coins, bani0 + 3);
    assert.ok(noi.has('gradina-prima'), 'abțibildul primei recolte');
    st = r;

    // încă două recolte (partea bună) deschid al cincilea strat
    for (const k of [1, 2]) {
      assert.strictEqual((await p('POST', `${u}/planteaza`, { loc: k, planta: 'ceapa-verde' })).status, 200);
      st = (await p('GET', u)).body;
      await crește(k);
      r = (await p('POST', `${u}/culege`, { loc: k, parte: 'frunza' })).body;
      assert.strictEqual(r.recolta.parte_buna, true);
      assert.strictEqual(r.recolta.bani, 2);
      st = r;
    }
    assert.strictEqual(r.recolta.strat_nou, true);
    assert.strictEqual(st.deschise, 5);
    assert.strictEqual(st.recolte, 3);
    assert.strictEqual(st.bani_azi, 7);

    // plafonul zilei: 10 bănuți
    for (const k of [4, 3]) {
      await p('POST', `${u}/planteaza`, { loc: k, planta: 'zambila' });
      st = (await p('GET', u)).body;
      await crește(k);
      r = (await p('POST', `${u}/culege`, { loc: k, parte: 'floare' })).body;
      st = r;
    }
    assert.strictEqual(st.bani_azi, 10);
    assert.strictEqual(st.coins, bani0 + 10 - 4 * K.PRET_SAMANTA, 'patru semințe cumpărate, prima a fost în dar');

    // scoatem o plantă
    await p('POST', `${u}/planteaza`, { loc: 2, planta: 'grau' });
    st = (await p('POST', `${u}/scoate`, { loc: 2 })).body;
    assert.ok(!st.straturi.some((x) => x.loc === 2));
  } finally {
    server.close();
  }
});

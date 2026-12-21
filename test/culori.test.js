'use strict';
// 💦 Bătălia Culorilor: datele jocului (valuri, steluțe, prețuri) și serverul (Laboratorul cu plafonul de cristale,
// deblocarea pentru totdeauna, alegerea echipamentului, runda cu plafoane, abțibildurile).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');

const D = require('../public/js/culori-date.mjs');

test('datele: 10 valuri tot mai pline, steluțele la 3/6/10, fiecare obiect are preț și o cheie', () => {
  assert.strictEqual(D.VALURI, 10);
  for (let v = 1; v <= D.VALURI; v++) {
    const t = D.val(v);
    assert.ok(t.length >= 3, `valul ${v}`);
    assert.ok(t.every((x) => D.TINTE[x]), `valul ${v} are doar ținte cunoscute`);
    if (v > 1) assert.ok(t.length >= D.val(v - 1).length, `valul ${v} nu e mai mic decât cel dinainte`);
  }
  assert.deepStrictEqual([0, 2, 3, 5, 6, 9, 10].map(D.stele), [0, 0, 1, 1, 2, 2, 3]);
  assert.strictEqual(D.ARME[0].pret, 0); // stropitoarea de bază e a tuturor
  for (const x of [...D.ARME, ...D.ABILITATI]) assert.ok(D.OBIECT.get(`${D.ARME.includes(x) ? 'arma' : 'abilitate'}:${x.id}`) === x);
  // nicăieri cuvinte despre moarte sau răni
  const tot = JSON.stringify([D.ARME, D.ABILITATI, D.TINTE, D.ARME_VIITOARE, D.ABILITATI_VIITOARE]).toLowerCase();
  for (const cuv of ['moar', 'ucide', 'omoar', 'sânge', 'sange', 'răn']) assert.ok(!tot.includes(cuv), cuv);
});

test('serverul: cristale din Laborator, deblocare, alegere, runda cu plafoane, abțibilduri', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const { run } = require('../server/db');
  const C = require('../server/culori');
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const json = await res.json();
    for (const a of json.abtibilduri_noi || []) noi.add(a.cheie);
    return { status: res.status, body: json };
  };
  const noi = new Set(); // abțibildurile primite pe parcurs
  try {
    await p('POST', '/inscriere', { email: 'culori@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/culori`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.cristale, 0);
    assert.strictEqual(st.arma, 'pistol');
    assert.strictEqual(st.abilitate, null);
    assert.deepStrictEqual(st.arme.map((x) => x.are), [true, false, false]);
    assert.ok(st.abilitati.every((x) => !x.are));
    assert.strictEqual(st.eu.first_name, 'Ana');

    // 🧪 un set: răspunsurile bune aduc câte un cristal; răspunsurile se dau în ordine, o singură dată
    let set = (await p('POST', `${u}/laborator`, {})).body;
    assert.strictEqual(set.intrebari.length, D.PE_SET);
    assert.ok(set.intrebari.every((q) => q.prompt && q.choices.length >= 2 && q.corect === undefined), 'răspunsul bun nu pleacă la telefon');
    assert.strictEqual((await p('POST', `${u}/raspuns`, { set: set.set, i: 1, ales: 0 })).status, 409);
    let bune = 0;
    for (let i = 0; i < set.intrebari.length; i++) {
      // prima oară greșit intenționat: aflăm răspunsul bun din ce întoarce serverul
      const r = (await p('POST', `${u}/raspuns`, { set: set.set, i, ales: i === 0 ? -1 : 0 })).body;
      if (i === 0) assert.strictEqual(r.corect, false);
      if (r.corect) bune++;
      assert.strictEqual(r.cristal, r.corect ? 1 : 0);
      assert.strictEqual(r.gata, i === set.intrebari.length - 1);
    }
    assert.strictEqual((await p('POST', `${u}/raspuns`, { set: set.set, i: 5, ales: 0 })).status, 404);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.cristale, bune);
    assert.strictEqual(st.cristale_azi, bune);

    // plafonul zilei: când e atins, Laboratorul nu mai dă seturi
    // (cu INSERT: dacă toate răspunsurile alese la întâmplare au fost greșite, rândul zilei încă nu există)
    run('INSERT INTO culori_zi (student_id, zi, cristale) VALUES (?, ?, ?) ON CONFLICT (student_id, zi) DO UPDATE SET cristale = excluded.cristale', c.id, require('../server/familie').ziRo(), st.pe_zi);
    assert.strictEqual((await p('POST', `${u}/laborator`, {})).status, 429);

    // 🎒 deblocarea: fără destule cristale → 402; cu destule → scade o singură dată și se alege singur
    run('UPDATE culori_stare SET cristale = 25 WHERE student_id = ?', c.id);
    assert.strictEqual((await p('POST', `${u}/alege`, { arma: 'tun' })).status, 403);
    let r = await p('POST', `${u}/deblocheaza`, { obiect: 'arma:tun' });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.deblocat, 'arma:tun');
    assert.strictEqual(r.body.cristale, 5);
    assert.strictEqual(r.body.arma, 'tun');
    assert.ok(r.body.arme.find((x) => x.id === 'tun').are);
    r = await p('POST', `${u}/deblocheaza`, { obiect: 'arma:tun' }); // a doua oară: nu mai plătește
    assert.strictEqual(r.body.cristale, 5);
    assert.strictEqual(r.body.deblocat, null);
    assert.strictEqual((await p('POST', `${u}/deblocheaza`, { obiect: 'arma:dubla' })).status, 402);
    assert.strictEqual((await p('POST', `${u}/deblocheaza`, { obiect: 'arma:laser' })).status, 404);
    // două atingeri rapide pe același obiect: se plătește o singură dată
    run('UPDATE culori_stare SET cristale = 15 WHERE student_id = ?', c.id);
    const [a1, a2] = await Promise.all([p('POST', `${u}/deblocheaza`, { obiect: 'abilitate:scut' }), p('POST', `${u}/deblocheaza`, { obiect: 'abilitate:scut' })]);
    assert.deepStrictEqual([a1.status, a2.status].sort(), [200, 200]);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.cristale, 0);
    assert.strictEqual(st.abilitate, 'scut');
    r = (await p('POST', `${u}/alege`, { arma: 'pistol', abilitate: null })).body;
    assert.strictEqual(r.arma, 'pistol');
    assert.strictEqual(r.abilitate, null);

    // 🌳 runda: valurile nu pot fi mai multe decât permite timpul, țintele nu pot fi mai multe decât valurile
    r = (await p('POST', `${u}/runda`, { valuri: 10, curatate: 999, secunde: 12 })).body;
    assert.strictEqual(r.valuri, 3);
    assert.strictEqual(r.curatate, C.maxTinte(3));
    assert.strictEqual(r.stele, 1);
    assert.strictEqual(r.record_nou, true);
    r = (await p('POST', `${u}/runda`, { valuri: 2, curatate: 7, secunde: 300 })).body;
    assert.strictEqual(r.record_nou, false);
    st = (await p('GET', u)).body;
    assert.deepStrictEqual(st.record, { runde: 2, curatate: C.maxTinte(3) + 7, val_max: 3, stele_max: 1 });
    r = (await p('POST', `${u}/runda`, { valuri: 10, curatate: 60, secunde: 400 })).body;
    assert.strictEqual(r.stele, 3);

    // 🏷️ abțibildurile jocului
    for (const id of ['culori-cristal', 'culori-prima', 'culori-val5', 'culori-parc', 'culori-arma', 'culori-abilitate']) assert.ok(noi.has(id), id);
    assert.ok(!noi.has('culori-savant'));
  } finally {
    server.close();
  }
});

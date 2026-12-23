'use strict';
// 💦 Bătălia Culorilor: datele jocului (valuri, steluțe, prețuri) și serverul (Laboratorul cu plafonul de bănuți,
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
  // lumile: prima fără șef, celelalte cu câte un șef cunoscut, cu tipul de bază al unei ținte
  assert.strictEqual(D.LUMI[0].id, 'parc');
  assert.strictEqual(D.LUMI[0].sef, null);
  for (const l of D.LUMI.slice(1)) {
    assert.ok(D.SEFI[l.sef], l.id);
    assert.ok(D.TINTE[D.SEFI[l.sef].baza], l.sef);
    assert.ok(D.SEFI[l.sef].viata > 10, 'șeful e mare');
  }
  for (const l of D.LUMI) assert.ok(l.cer && l.sol && l.alee && l.gard && l.loc && l.curat, l.id);
  assert.ok(D.LADA_VALURI.every((v) => v >= 1 && v <= D.VALURI));
  for (const x of [...D.ARME, ...D.ABILITATI]) assert.ok(D.OBIECT.get(`${D.ARME.includes(x) ? 'arma' : 'abilitate'}:${x.id}`) === x);
  for (const x of D.COSTUME) assert.ok(D.OBIECT.get(`costum:${x.id}`) === x && x.pret > 0);
  // nicăieri cuvinte despre moarte sau răni
  const tot = JSON.stringify([D.ARME, D.ABILITATI, D.TINTE, D.ARME_VIITOARE, D.ABILITATI_VIITOARE, D.SEFI, D.LUMI, D.COSTUME]).toLowerCase();
  for (const cuv of ['moar', 'ucide', 'omoar', 'sânge', 'sange', 'răn']) assert.ok(!tot.includes(cuv), cuv);
});

test('serverul: bănuți din Laborator, deblocare, alegere, runda cu plafoane, abțibilduri', async () => {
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
    const b0 = st.bani; // bănuții copilului, singura lui monedă
    assert.ok(Number.isInteger(b0));
    assert.strictEqual(st.arma, 'pistol');
    assert.strictEqual(st.abilitate, null);
    assert.deepStrictEqual(st.arme.map((x) => x.are), D.ARME.map((x, i) => i === 0));
    assert.deepStrictEqual(st.lumi.map((x) => x.id), D.LUMI.map((x) => x.id));
    assert.ok(st.lumi.every((x) => x.stele === 0 && !x.sef));
    assert.ok(st.abilitati.every((x) => !x.are));
    assert.strictEqual(st.eu.first_name, 'Ana');

    // 🧪 un set: răspunsurile bune aduc câte un bănuț; răspunsurile se dau în ordine, o singură dată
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
      assert.strictEqual(r.banut, r.corect ? 1 : 0);
      assert.strictEqual(r.gata, i === set.intrebari.length - 1);
    }
    assert.strictEqual((await p('POST', `${u}/raspuns`, { set: set.set, i: 5, ales: 0 })).status, 404);
    // „ales: 0” e bun doar din întâmplare (cam o dată din patru seturi, niciunul nu nimerește): abțibildul
    // „Primul experiment” cere măcar un răspuns bun, așa că mai cerem seturi până nimerim unul
    for (let k = 0; !bune && k < 40; k++) {
      const alt = (await p('POST', `${u}/laborator`, {})).body;
      for (let i = 0; i < alt.intrebari.length; i++) if ((await p('POST', `${u}/raspuns`, { set: alt.set, i, ales: 0 })).body.corect) bune++;
    }
    assert.ok(bune > 0, 'măcar un răspuns bun în Laborator');
    st = (await p('GET', u)).body;
    assert.strictEqual(st.bani, b0 + bune);
    assert.strictEqual(st.bani_azi, bune);

    // plafonul zilei: când e atins, Laboratorul nu mai dă seturi
    // (cu INSERT: dacă toate răspunsurile alese la întâmplare au fost greșite, rândul zilei încă nu există)
    run('INSERT INTO culori_zi (student_id, zi, cristale) VALUES (?, ?, ?) ON CONFLICT (student_id, zi) DO UPDATE SET cristale = excluded.cristale', c.id, require('../server/familie').ziRo(), st.pe_zi);
    assert.strictEqual((await p('POST', `${u}/laborator`, {})).status, 429);

    // 🎒 deblocarea: fără destui bănuți → 402; cu destule → scade o singură dată și se alege singur
    run('UPDATE students SET coins = 25 WHERE id = ?', c.id);
    assert.strictEqual((await p('POST', `${u}/alege`, { arma: 'tun' })).status, 403);
    let r = await p('POST', `${u}/deblocheaza`, { obiect: 'arma:tun' });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.deblocat, 'arma:tun');
    assert.strictEqual(r.body.bani, 5);
    assert.strictEqual(r.body.arma, 'tun');
    assert.ok(r.body.arme.find((x) => x.id === 'tun').are);
    r = await p('POST', `${u}/deblocheaza`, { obiect: 'arma:tun' }); // a doua oară: nu mai plătește
    assert.strictEqual(r.body.bani, 5);
    assert.strictEqual(r.body.deblocat, null);
    assert.strictEqual((await p('POST', `${u}/deblocheaza`, { obiect: 'arma:dubla' })).status, 402);
    assert.strictEqual((await p('POST', `${u}/deblocheaza`, { obiect: 'arma:laser' })).status, 404);
    // două atingeri rapide pe același obiect: se plătește o singură dată
    run('UPDATE students SET coins = 15 WHERE id = ?', c.id);
    const [a1, a2] = await Promise.all([p('POST', `${u}/deblocheaza`, { obiect: 'abilitate:scut' }), p('POST', `${u}/deblocheaza`, { obiect: 'abilitate:scut' })]);
    assert.deepStrictEqual([a1.status, a2.status].sort(), [200, 200]);
    st = (await p('GET', u)).body;
    assert.strictEqual(st.bani, 0);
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

    // 🗺️ lumile: plaja e închisă până la ⭐⭐ în parc (cu testarea oprită)
    const cufar = require('../server/cufar');
    const testareInainte = cufar.PENTRU_TESTARE;
    st = (await p('GET', u)).body;
    assert.ok(st.lumi.find((x) => x.id === 'plaja').deschisa, 'parcul are deja ⭐⭐⭐ de mai sus');
    run('DELETE FROM culori_lumi WHERE student_id = ?', c.id);
    run('UPDATE culori_stare SET stele_max = 1, val_max = 3 WHERE student_id = ?', c.id);
    if (testareInainte) Object.defineProperty(cufar, 'PENTRU_TESTARE', { value: false, configurable: true, writable: true });
    try {
      st = (await p('GET', u)).body;
      assert.deepStrictEqual(st.lumi.map((x) => x.deschisa), [true, false, false, false, false]);
      assert.strictEqual((await p('POST', `${u}/runda`, { lume: 'plaja', valuri: 3, curatate: 5, secunde: 100 })).status, 403);
      assert.strictEqual((await p('POST', `${u}/runda`, { lume: 'marte', valuri: 3, curatate: 5, secunde: 100 })).status, 404);
      r = (await p('POST', `${u}/runda`, { lume: 'parc', valuri: 6, curatate: 20, secunde: 100 })).body;
      assert.strictEqual(r.lume_noua, 'plaja');
      assert.deepStrictEqual(r.lumi.map((x) => x.deschisa), [true, true, false, false, false]);
      // pe plajă: șeful se poate spăla doar dacă toate valurile sunt curate
      r = (await p('POST', `${u}/runda`, { lume: 'plaja', valuri: 9, curatate: 999, secunde: 400, sef: true })).body;
      assert.strictEqual(r.prieten_nou, false);
      assert.strictEqual(r.lume_noua, 'iarna'); // 9 valuri = ⭐⭐
      assert.strictEqual(r.curatate, C.maxTinte(9, true));
      assert.strictEqual(C.maxTinte(9, true), C.maxTinte(9) + 1);
      r = (await p('POST', `${u}/runda`, { lume: 'plaja', valuri: 10, curatate: 80, secunde: 500, sef: true })).body;
      assert.strictEqual(r.prieten_nou, true);
      assert.strictEqual(r.lume_noua, null);
      assert.ok(r.lumi.find((x) => x.id === 'plaja').sef);
      r = (await p('POST', `${u}/runda`, { lume: 'plaja', valuri: 10, curatate: 80, secunde: 500, sef: true })).body;
      assert.strictEqual(r.prieten_nou, false, 'prieten nou doar prima dată');
      assert.strictEqual(r.lume_noua, null);
    } finally {
      if (testareInainte) Object.defineProperty(cufar, 'PENTRU_TESTARE', { value: testareInainte, configurable: true, writable: true });
    }

    // 📦 lada-întrebare: o întrebare, fără răspunsul bun la telefon; răspunsul bun dă super-apă, o singură dată
    let l = (await p('POST', `${u}/lada`, {})).body;
    assert.ok(l.set && l.intrebare.prompt && l.intrebare.choices.length >= 2 && l.intrebare.corect === undefined);
    let lr = (await p('POST', `${u}/lada/raspuns`, { set: l.set, ales: -1 })).body;
    assert.strictEqual(lr.corect, false);
    assert.strictEqual(lr.super, 0);
    assert.strictEqual((await p('POST', `${u}/lada/raspuns`, { set: l.set, ales: lr.raspuns })).status, 404);
    l = (await p('POST', `${u}/lada`, {})).body;
    const raspuns = (await p('POST', `${u}/lada/raspuns`, { set: l.set, ales: -1 })).body.raspuns;
    l = (await p('POST', `${u}/lada`, {})).body;
    lr = (await p('POST', `${u}/lada/raspuns`, { set: l.set, ales: 0 })).body;
    assert.strictEqual(lr.super, lr.corect ? D.SUPER_SEC : 0);
    assert.ok(Number.isInteger(raspuns));

    // 👕 costumele: se deblochează și se aleg ca restul; doar cele avute
    run('UPDATE students SET coins = 10 WHERE id = ?', c.id);
    assert.strictEqual((await p('POST', `${u}/alege`, { costum: 'sapca' })).status, 403);
    r = (await p('POST', `${u}/deblocheaza`, { obiect: 'costum:sapca' })).body;
    assert.strictEqual(r.costum, 'sapca');
    assert.strictEqual(r.bani, 4);
    assert.ok(r.costume.find((x) => x.id === 'sapca').are);
    r = (await p('POST', `${u}/alege`, { costum: null })).body;
    assert.strictEqual(r.costum, null);

    // o singură monedă: cristalele vechi (de dinainte de v128) devin bănuți, 1 la 1, o singură dată
    run('UPDATE culori_stare SET cristale = 7 WHERE student_id = ?', c.id);
    C.mutaCristale();
    C.mutaCristale();
    assert.strictEqual((await p('GET', u)).body.bani, 4 + 7);
    assert.strictEqual(require('../server/db').one('SELECT cristale FROM culori_stare WHERE student_id = ?', c.id).cristale, 0);

    // 🎨 Pictează cu Kooli: procente cu plafoane; câștigul contează doar la runda întreagă
    r = (await p('POST', `${u}/picteaza`, { eu: 90, kooli: 40, secunde: 10 })).body;
    assert.strictEqual(r.eu, 15); // în 10 secunde nu se poate colora mai mult
    assert.strictEqual(r.castig, false);
    assert.strictEqual(r.stele, 0);
    r = (await p('POST', `${u}/picteaza`, { eu: 48, kooli: 30, secunde: D.PICTEAZA_SEC })).body;
    assert.deepStrictEqual([r.eu, r.kooli, r.castig, r.stele, r.record_nou], [48, 30, true, 3, true]);
    r = (await p('POST', `${u}/picteaza`, { eu: 30, kooli: 90, secunde: D.PICTEAZA_SEC })).body;
    assert.strictEqual(r.kooli, 70, 'împreună nu trec de 100%');
    assert.strictEqual(r.stele, 1);
    assert.deepStrictEqual(r.pictura, { runde: 3, castigate: 1, max: 48 });
    assert.deepStrictEqual([D.stelePictura(20, 30), D.stelePictura(26, 30), D.stelePictura(31, 30), D.stelePictura(45, 30)], [0, 1, 2, 3]);

    // 🏷️ abțibildurile jocului
    for (const id of ['culori-cristal', 'culori-prima', 'culori-val5', 'culori-parc', 'culori-arma', 'culori-abilitate', 'culori-lume', 'culori-prieten', 'culori-costum', 'culori-pictor']) assert.ok(noi.has(id), id);
    assert.ok(!noi.has('culori-prieteni'));
    assert.ok(!noi.has('culori-savant'));
  } finally {
    server.close();
  }
});

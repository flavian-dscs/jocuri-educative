'use strict';
// 🃏 Cărțile lui Kooli: regulile celor trei jocuri (aceleași în aplicație și pe server) și serverul, care rejoacă
// partida din mutările copilului și dă bănuții doar pentru ce a făcut cu adevărat.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const C = require('../public/js/cartile-reguli.mjs');

/** Joacă o partidă întreagă, copilul mutând ca un personaj; întoarce starea și mutările copilului. */
function joacaMacao(seed, n, nivel) {
  const st = C.macaoNou(seed, n, nivel);
  const mutari = [];
  for (let g = 0; !st.gata && g < 3000; g++) {
    const m = C.macaoAI(st);
    if (st.rand === 0) mutari.push(m);
    C.macaoMuta(st, m);
  }
  return { st, mutari };
}
function joacaSeptica(seed, nivel, incepe = 0) {
  const st = C.septicaNou(seed, nivel, incepe);
  const mutari = [];
  for (let g = 0; !st.gata && g < 500; g++) {
    const m = C.septicaAI(st);
    if (st.rand === 0) mutari.push(m);
    C.septicaMuta(st, m);
  }
  return { st, mutari };
}

test('Războiul cu socoteli: valorile, cine câștigă, egalitatea, toate cărțile ajung la cineva', () => {
  assert.strictEqual(C.valoareRazboi('Ai', 'mare'), 14);
  assert.strictEqual(C.valoareRazboi('Ai', 'adun'), 1);
  assert.strictEqual(C.valoareRazboi('Kt', 'mare'), 13);
  assert.strictEqual(C.scorRazboi(['3t', '5r'], 'inmul'), 15);
  assert.strictEqual(C.scorRazboi(['3t', '5r'], 'adun'), 8);
  assert.strictEqual(C.razboiCine([['9i'], ['9t']], 'mare'), 'egal');
  assert.strictEqual(C.modRazboiPentru(0), 'mare');
  assert.strictEqual(C.modRazboiPentru(2), 'adun');
  assert.strictEqual(C.modRazboiPentru(4), 'inmul');
  for (const mod of Object.keys(C.MODURI_RAZBOI)) {
    for (let seed = 1; seed < 60; seed++) {
      const st = C.razboiNou(seed, mod);
      const total = st.maini[0].length + st.maini[1].length;
      let gresite = 0;
      while (!st.gata) {
        const corect = C.razboiCine(C.razboiUrmatoarele(st), mod);
        const spune = st.runde % 4 === 0 ? 'egal' : corect; // din când în când greșește
        if (spune !== corect) gresite++;
        C.razboiRunda(st, spune);
      }
      assert.strictEqual(st.gramezi[0].length + st.gramezi[1].length, total, `${mod} ${seed}`);
      assert.strictEqual(st.intrebari - st.corecte, gresite);
      if (mod !== 'mare') assert.ok(st.maini[0].concat(st.maini[1], st.gramezi[0], st.gramezi[1]).every((c) => ['J', 'Q', 'K'].indexOf(C.rang(c)) < 0));
    }
  }
});

test('Macao: 2 și 3 se adună, 4 oprește, 7 schimbă culoarea, Asul te face să stai, „Macao!” uitat', () => {
  const st = C.macaoNou(7, 2);
  st.jos = ['2i'];
  st.cul = null;
  st.maini = [['3i', '7r', 'Kn', 'At', '9i'], ['3t', '4i', '5n', 'Ar']];
  // copilul pune 3 de inimă (aceeași culoare): Kooli are de luat 3
  C.macaoMuta(st, { t: 'pune', c: '3i' });
  assert.strictEqual(st.penal, 3);
  assert.strictEqual(st.rand, 1);
  assert.ok(!C.macaoMerge(st, '5n') && C.macaoMerge(st, '3t') && C.macaoMerge(st, '4i'));
  C.macaoMuta(st, { t: 'pune', c: '3t' }); // le dă mai departe: 6
  assert.strictEqual(st.penal, 6);
  // copilul ia 6 cărți și spune corect câte ia
  C.macaoMuta(st, { t: 'ia', r: 6 });
  assert.strictEqual(st.maini[0].length, 4 + 6);
  assert.strictEqual(st.corecte, 1);
  assert.strictEqual(st.intrebari, 1);
  // fără cărți de luat, 4 de inimă nu merge peste 3 de treflă
  assert.ok(!C.macaoMerge(st, '4i'));
  // 7 schimbă culoarea (dăm rândul înapoi copilului)
  st.rand = 0;
  C.macaoMuta(st, { t: 'pune', c: '7r', cul: 'n' });
  assert.strictEqual(C.macaoCuloare(st), 'n');
  assert.ok(C.macaoMerge(st, '5n'));
  // Asul: următorul stă
  st.rand = 0;
  st.cul = null;
  st.jos.push('Ai');
  C.macaoMuta(st, { t: 'pune', c: 'At' });
  assert.strictEqual(st.stai, 1);
  assert.throws(() => C.macaoMuta(st, { t: 'trage' }));
  C.macaoMuta(st, { t: 'pune', c: 'Ar' }); // scapă cu un As
  assert.strictEqual(st.rand, 0);
  assert.strictEqual(st.stai, 1);
  C.macaoMuta(st, { t: 'stau' });
  assert.strictEqual(st.stai, 0);
  // „Macao!” uitat: cu o carte rămasă, iei două
  const s2 = C.macaoNou(9, 2);
  s2.jos = ['8i'];
  s2.maini = [['9i', 'Kn'], ['5t', '6t', '7t']];
  C.macaoMuta(s2, { t: 'pune', c: '9i' });
  assert.strictEqual(s2.maini[0].length, 1 + C.MACAO_UITAT);
  const s3 = C.macaoNou(9, 2);
  s3.jos = ['8i'];
  s3.maini = [['9i', 'Kn'], ['5t', '6t', '7t']];
  C.macaoMuta(s3, { t: 'pune', c: '9i', macao: true });
  assert.strictEqual(s3.maini[0].length, 1);
  // 4 oprește cărțile de luat
  const s4 = C.macaoNou(9, 2);
  s4.jos = ['8i'];
  s4.maini = [['2i', 'Kn'], ['4t', '6t', '7t']];
  C.macaoMuta(s4, { t: 'pune', c: '2i' });
  C.macaoMuta(s4, { t: 'pune', c: '4t' });
  assert.strictEqual(s4.penal, 0);
  assert.strictEqual(s4.rand, 0);
});

test('Macao: partidele se termină, nu se pierde nicio carte, rejucarea dă același rezultat', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const n = 2 + (seed % 3);
    const nivel = seed % 2 ? 'istet' : 'usor';
    const { st, mutari } = joacaMacao(seed, n, nivel);
    assert.ok(st.gata, `seed ${seed}`);
    assert.strictEqual(st.maini.flat().length + st.talon.length + st.jos.length, 52);
    assert.strictEqual(C.rejoaca('macao', seed, { jucatori: n, nivel }, mutari).castigator, st.castigator);
  }
  // o mutare care nu e voie oprește rejucarea
  const { mutari } = joacaMacao(5, 2, 'usor');
  const strica = mutari.map((m) => (m.t === 'pune' ? { ...m, c: '99x' } : m));
  assert.throws(() => C.rejoaca('macao', 5, { jucatori: 2, nivel: 'usor' }, strica));
});

test('Șeptică: tăietura, punctele (8 în tot), rejucarea', () => {
  const st = C.septicaNou(3, 'usor', 0);
  st.maini = [['9t', '7i', 'Kr', '8n'], ['9r', 'At', 'Qt', 'Jn']];
  C.septicaMuta(st, { t: 'pune', c: '9t' });
  assert.strictEqual(st.faza, 'raspuns');
  C.septicaMuta(st, { t: 'pune', c: '9r' }); // Kooli taie cu alt 9
  assert.strictEqual(st.faza, 'continua');
  assert.strictEqual(st.rand, 0);
  assert.deepStrictEqual(C.septicaPoate(st).carti, ['7i']); // poate tăia înapoi doar cu 7
  assert.throws(() => C.septicaMuta(st, { t: 'pune', c: 'Kr' }));
  C.septicaMuta(st, { t: 'pune', c: '7i' });
  C.septicaMuta(st, { t: 'pune', c: 'At' }); // Kooli dă un As, nu taie: levata e a copilului
  assert.strictEqual(st.levate[0].length, 4);
  assert.strictEqual(st.puncte[0], 1);
  assert.strictEqual(st.conduce, 0);
  for (let seed = 1; seed <= 300; seed++) {
    const nivel = seed % 2 ? 'istet' : 'usor';
    const { st: s, mutari } = joacaSeptica(seed, nivel, seed % 2);
    assert.ok(s.gata);
    assert.strictEqual(s.puncte[0] + s.puncte[1], 8);
    assert.strictEqual(s.levate[0].length + s.levate[1].length, 32);
    assert.deepStrictEqual(C.rejoaca('septica', seed, { nivel, incepe: seed % 2 }, mutari).puncte, s.puncte);
  }
});

test('serverul: regulile, partida rejucată, răspunsurile, bănuții cu plafon, abțibildurile', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const K = require('../server/cartile');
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
    await p('POST', '/inscriere', { email: 'cartile@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 4, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/cartile`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.mod_razboi, 'inmul');
    assert.ok(st.jocuri.every((j) => !j.jucate && !j.reguli));
    const bani0 = st.coins;

    // opțiuni greșite
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'poker' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'razboi', mod: 'impartim' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'macao', jucatori: 6 })).status, 400);

    // ⚔️ Războiul: răspunsurile corecte aduc bănuți chiar dacă norocul îl ajută pe Kooli
    let s = (await p('POST', `${u}/start`, { joc: 'razboi', mod: 'inmul' })).body;
    const r = C.razboiNou(s.seed, 'inmul');
    const rasp = [];
    while (!r.gata) {
      const x = C.razboiCine(C.razboiUrmatoarele(r), 'inmul');
      rasp.push(x);
      C.razboiRunda(r, x);
    }
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: rasp.slice(0, 2) })).status, 400, 'partida neterminată');
    let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rasp })).body;
    assert.strictEqual(g.rezultat.corecte, rasp.length);
    assert.strictEqual(g.rezultat.bani, 2 + (r.castigator === 0 ? 1 : 0));
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: rasp })).status, 409, 'o singură dată');

    // 🎴 Macao: copilul mută ca un personaj „isteț”; serverul rejoacă
    let castigMacao = false;
    for (let k = 0; k < 6 && !castigMacao; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'macao', jucatori: 2, nivel: 'usor' })).body;
      const st0 = C.macaoNou(s.seed, 2, 'usor');
      const mut = [];
      while (!st0.gata) {
        let m = C.macaoAI({ ...st0, nivel: 'istet' });
        if (st0.rand !== 0) m = C.macaoAI(st0);
        else mut.push(m);
        C.macaoMuta(st0, m);
      }
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: mut })).body;
      assert.strictEqual(g.rezultat.rezultat, st0.castigator === 0 ? 'castig' : 'pierdere');
      castigMacao = st0.castigator === 0;
    }
    // trișatul: o carte pe care n-o are
    s = (await p('POST', `${u}/start`, { joc: 'macao', jucatori: 2 })).body;
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: [{ t: 'pune', c: '10i', macao: false }, { t: 'pune', c: '10i' }] })).status, 400);
    // ieșirea din partidă: fără bănuți
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: [], renunt: true })).body;
    assert.strictEqual(g.rezultat.rezultat, 'renunt');
    assert.strictEqual(g.rezultat.bani, 0);

    // 7️⃣ Șeptică: punctele numărate corect aduc bănuți. Partidele de mai sus (cu rezultate întâmplătoare) pot atinge
    // plafonul zilnic de partide plătite; le mutăm pe ieri, ca Șeptica să înceapă de la zero.
    require('../server/db').run("UPDATE cartile_partide SET zi = date(zi, '-1 day')");
    s = (await p('POST', `${u}/start`, { joc: 'septica', nivel: 'istet', incepe: 1 })).body;
    const { st: sp, mutari: ms } = joacaSeptica(s.seed, 'istet', 1);
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: ms, puncte: sp.puncte[0] })).body;
    assert.deepStrictEqual(g.rezultat.puncte, sp.puncte);
    assert.strictEqual(g.rezultat.corecte, 1);
    assert.ok(g.rezultat.bani >= K.BANI_RASPUNSURI);

    // regulile
    for (const joc of ['razboi', 'macao', 'septica']) st = (await p('POST', `${u}/reguli`, { joc })).body;
    assert.ok(st.jocuri.every((j) => j.reguli));
    assert.ok(noi.has('cartile-prima') && noi.has('cartile-reguli'), [...noi].join());
    if (castigMacao) assert.ok(noi.has('cartile-macao'));
    assert.ok(st.coins > bani0);

    // plafonul pe zi: după PLATITE_PE_ZI partide plătite, nu mai vin bănuți
    for (let k = 0; k < K.PLATITE_PE_ZI + 1; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'razboi', mod: 'mare' })).body;
      const rr = C.razboiNou(s.seed, 'mare');
      const ra = [];
      while (!rr.gata) {
        const x = C.razboiCine(C.razboiUrmatoarele(rr), 'mare');
        ra.push(x);
        C.razboiRunda(rr, x);
      }
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: ra })).body;
    }
    assert.strictEqual(g.rezultat.bani, 0);
    assert.strictEqual(g.platite_azi, K.PLATITE_PE_ZI);
  } finally {
    server.close();
  }
});

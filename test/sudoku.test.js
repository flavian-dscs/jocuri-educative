'use strict';
// 🎓 Școala jocurilor lui Kooli: 🔢 Sudoku. Grila (aceeași în aplicație și pe server, din seed), o singură soluție,
// rezolvarea cu judecată, verificarea pe server, bănuții cu plafon, nivelurile deschise pe rând, vocea doar din
// propoziții fixe.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const S = require('../public/js/sudoku-reguli.mjs');

/** Rezolvă grila ca un copil: căsuță cu căsuță, cu numărul bun (și, dacă `greseli`, întâi câte un număr greșit). */
function rezolva(seed, nivel, { greseli = 0 } = {}) {
  const st = S.sudokuNou(seed, { nivel });
  const mutari = [];
  let g = greseli;
  st.date.forEach((v, i) => {
    if (v) return;
    if (g > 0) {
      g--;
      mutari.push({ i, v: (st.solutie[i] % st.n) + 1 });
    }
    mutari.push({ i, v: st.solutie[i] });
  });
  return { st, mutari };
}

test('grilele: o singură soluție, rezolvabile cu judecată, la toate nivelurile, pentru multe seed-uri; repede', () => {
  for (const nivel of S.ORDINE) {
    const N = S.NIVELURI[nivel];
    const g = S.geometriaNivel(nivel);
    let max = 0;
    for (let seed = 1; seed <= 150; seed++) {
      const t = performance.now();
      const { date, solutie } = S.grilaNoua(seed * 7919 + 13, nivel);
      max = Math.max(max, performance.now() - t);
      assert.strictEqual(date.length, N.n * N.n);
      // soluția e bună: fiecare număr o singură dată pe fiecare linie, coloană și căsuță mare
      for (const u of g.unitati) assert.deepStrictEqual(u.map((i) => solutie[i]).sort((a, b) => a - b), Array.from({ length: N.n }, (_, k) => k + 1));
      assert.ok(date.every((v, i) => v === 0 || v === solutie[i]), 'numerele date sunt din soluție');
      assert.strictEqual(date.filter((v) => !v).length, N.goale, `${nivel} ${seed}: câte căsuțe de completat`);
      assert.strictEqual(S.numaraSolutii(date, g), 1, `${nivel} ${seed}: o singură soluție`);
      assert.deepStrictEqual(S.rezolvaLogic(date, g, N.logica), solutie, `${nivel} ${seed}: se rezolvă fără ghicit`);
    }
    assert.ok(max < 200, `${nivel}: generarea durează ${max.toFixed(1)} ms`);
  }
  // aceeași grilă din același seed (aplicația și serverul o fac la fel); alt seed, altă grilă
  assert.deepStrictEqual(S.grilaNoua(42, 'mare'), S.grilaNoua(42, 'mare'));
  assert.notDeepStrictEqual(S.grilaNoua(42, 'mare').date, S.grilaNoua(43, 'mare').date);
  // la grilele ușoare, oricând există o căsuță cu un singur număr posibil (ce arată Kooli la „Ajutor”)
  const st = S.sudokuNou(5, { nivel: 'mare' });
  const g9 = S.geometriaNivel('mare');
  assert.strictEqual(S.candidati(st.grila, S.ceaMaiUsoara(st), g9).length, 1);
  // maestru e mai greu: mai puține numere date
  assert.ok(S.NIVELURI.maestru.goale > S.NIVELURI.mare.goale);
});

test('nivelurile: potrivite clasei, deschise pe rând, opțiunile verificate', () => {
  assert.strictEqual(S.nivelPentru(0), 'mic');
  assert.strictEqual(S.nivelPentru(1), 'mijlociu');
  assert.strictEqual(S.nivelPentru(2), 'mijlociu');
  assert.strictEqual(S.nivelPentru(4), 'mare');
  assert.deepStrictEqual(S.niveluriDeschise([]), ['mic']);
  assert.deepStrictEqual(S.niveluriDeschise(['mic']), ['mic', 'mijlociu']);
  assert.deepStrictEqual(S.niveluriDeschise(['mic', 'mijlociu', 'mare']), S.ORDINE);
  assert.deepStrictEqual(S.niveluriDeschise(['mare']), ['mic'], 'fără sărituri');
  assert.deepStrictEqual(S.niveluriDeschise([], true), S.ORDINE);
  assert.throws(() => S.optiuni({ nivel: 'gigant' }));
  assert.deepStrictEqual(S.optiuni({ nivel: 'mic', cu: 'familie' }), { nivel: 'mic', cu: 'kooli' });
  assert.deepStrictEqual([S.NIVELURI.mic.n, S.NIVELURI.mijlociu.n, S.NIVELURI.mare.n, S.NIVELURI.maestru.n], [4, 6, 9, 9]);
  assert.deepStrictEqual([S.NIVELURI.mijlociu.bh, S.NIVELURI.mijlociu.bw], [2, 3]);
});

test('ajutorul: vecinii, numerele posibile, ciocnirile; Kooli spune doar propoziții fixe', async () => {
  const T = await import('../public/js/sudoku-texte.mjs');
  const { propozitii } = await import('../public/js/voce-inregistrata.mjs');
  const g = S.geometrie(4, 2, 2);
  const grila = [0, 2, 0, 0, 3, 0, 0, 0, 0, 0, 4, 3, 4, 0, 0, 1];
  assert.deepStrictEqual(S.vecinii(grila, 0, g), { linie: [2], coloana: [3, 4], cutie: [2, 3] });
  assert.deepStrictEqual(S.candidati(grila, 0, g), [1]);
  assert.deepStrictEqual(S.ciocniri(grila, 0, 3, g), { linie: [], coloana: [4], cutie: [4] });
  const e = T.explicatie(S.vecinii(grila, 0, g), S.candidati(grila, 0, g));
  assert.strictEqual(e.vorbit, 'Uite ce numere sunt pe linia asta. Doi. Acum, pe coloana asta. Trei. Patru. Și în căsuța mare. Doi. Trei. Ce număr mai putem pune?');
  assert.match(e.bula, /Pe linia asta: 2\. Pe coloana asta: 3, 4\. În căsuța mare: 2, 3\./);
  // tot ce poate spune Kooli se compune din propozițiile de înregistrat
  const fixe = new Set(T.texteDeInregistrat().flatMap((t) => propozitii(t)));
  const deSpus = [e.vorbit, T.explicatie({ linie: [], coloana: [1, 9], cutie: [] }, [2, 5]).vorbit, T.secret(7).vorbit, T.deCeNu({ linie: [3], coloana: [], cutie: [] }).vorbit, T.deCeNu({ linie: [], coloana: [], cutie: [] }).vorbit];
  for (const t of deSpus) for (const p of propozitii(t)) assert.ok(fixe.has(p), `propoziție neînregistrabilă: ${p}`);
  for (const p of T.LECTII) {
    assert.ok(p.t && !/\$\{|\{nume\}/.test(p.t));
    if (p.sarcina) {
      const G = p.grila;
      if (G.randuri !== 1) assert.deepStrictEqual(S.candidati(G.valori, G.tinta, S.geometrie(G.n, G.bh, G.bw)), [p.sarcina.bun], 'sarcina are un singur răspuns');
    }
  }
  assert.ok(T.texteDeInregistrat().includes('Doi.'));
  // fără vocea dispozitivului în sudoku.js
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'public', 'js', 'sudoku.js'), 'utf8');
  assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(src));
});

test('rejucarea: acceptă rezolvarea bună, numără greșelile, respinge numerele date schimbate și mutările ciudate', () => {
  for (const nivel of S.ORDINE) {
    for (let seed = 1; seed < 20; seed++) {
      const { mutari } = rezolva(seed, nivel);
      const r = S.rejoaca(seed, { nivel }, mutari);
      assert.ok(r.gata, `${nivel} ${seed}`);
      assert.strictEqual(r.castigator, 0);
      assert.strictEqual(r.corecte, S.NIVELURI[nivel].goale);
      assert.strictEqual(r.intrebari, r.corecte);
    }
  }
  // cu greșeli corectate: tot rezolvat, dar greșelile se numără
  const { mutari } = rezolva(3, 'mic', { greseli: 2 });
  const r = S.rejoaca(3, { nivel: 'mic' }, mutari);
  assert.ok(r.gata);
  assert.strictEqual(r.intrebari - r.corecte, 2);
  // ștersul: un număr greșit se poate șterge
  const st = S.sudokuNou(3, { nivel: 'mic' });
  const gol = st.date.indexOf(0);
  S.muta(st, { i: gol, v: (st.solutie[gol] % 4) + 1 });
  S.muta(st, { i: gol, v: 0 });
  assert.strictEqual(st.grila[gol], 0);
  // neterminat: nu e gata
  assert.ok(!S.rejoaca(3, { nivel: 'mic' }, mutari.slice(0, 2)).gata);
  // trișatul: un număr dat schimbat, o căsuță care nu există, un număr prea mare, o căsuță deja bună, după final
  const dat = st.date.findIndex(Boolean);
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [{ i: dat, v: (st.date[dat] % 4) + 1 }]), /dată de la început/);
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [{ i: 16, v: 1 }]));
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [{ i: gol, v: 5 }]));
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [{ i: gol, v: 1.5 }]));
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [{ i: gol, v: st.solutie[gol] }, { i: gol, v: 0 }]), /deja completată/);
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [...rezolva(3, 'mic').mutari, { i: gol, v: 1 }]), /gata/);
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, 'nimic'));
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, Array(S.MAX_MUTARI + 1).fill({ i: gol, v: 0 })));
  assert.throws(() => S.rejoaca(3, { nivel: 'mic' }, [null]));
});

test('serverul: lecțiile, grila verificată, bănuții cu plafon, nivelurile, insigna, abțibildurile; dominoul merge ca înainte', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const SJ = require('../server/scoala-jocuri');
  const D = require('../public/js/domino-reguli.mjs');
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
  const ieri = () => require('../server/db').run("UPDATE jocuri_scoala_partide SET zi = date(zi, '-1 day')");
  try {
    await p('POST', '/inscriere', { email: 'sudoku@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ion', grade: 3, gender: 'M' })).body.copil;
    const u = `/copii/${c.id}/scoala-jocuri`;
    let st = (await p('GET', u)).body;
    const sd = () => st.jocuri.find((j) => j.id === 'sudoku');
    assert.ok(sd() && !sd().reguli && sd().insigna === 0);
    assert.strictEqual(st.niveluri.sudoku, 'mare');
    assert.strictEqual(st.niveluri.domino, 'istet');
    assert.strictEqual(st.nivel, 'istet', 'nivelul dominoului rămâne unde era');
    assert.deepStrictEqual(sd().deschise, S.niveluriDeschise([], st.testare));
    const bani0 = st.coins;

    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'urias' })).status, 400);
    st = (await p('POST', `${u}/reguli`, { joc: 'sudoku' })).body;
    assert.ok(sd().reguli);
    assert.ok(noi.has('sudoku-reguli'));

    // 🐣 4 × 4: rezolvat fără greșeli → bănuții nivelului + unul pentru „fără greșeli”
    let s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mic' })).body;
    assert.deepStrictEqual(s.opt, { nivel: 'mic', cu: 'kooli' });
    let j = rezolva(s.seed, 'mic');
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari.slice(0, 3) })).status, 400, 'nerezolvat');
    let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.rezultat, 'castig');
    assert.strictEqual(g.rezultat.bani, S.BANI_NIVEL.mic + SJ.BANI_RASPUNSURI);
    assert.strictEqual(g.rezultat.corecte, S.NIVELURI.mic.goale);
    assert.strictEqual(g.coins, bani0 + S.BANI_NIVEL.mic + SJ.BANI_RASPUNSURI);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).status, 409, 'o singură dată');
    st = g;
    assert.strictEqual(sd().insigna, 1, 'Învățăcel: lecțiile și un Sudoku');
    assert.ok(sd().deschise.includes('mijlociu'), 'după 4 × 4 se deschide 6 × 6');
    assert.ok(noi.has('sudoku-primul'));

    // 🐥 6 × 6 cu două greșeli corectate: bănuții nivelului, fără cel pentru „fără greșeli”
    s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mijlociu' })).body;
    j = rezolva(s.seed, 'mijlociu', { greseli: 2 });
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.bani, S.BANI_NIVEL.mijlociu);
    assert.strictEqual(g.rezultat.intrebari - g.rezultat.corecte, 2);
    assert.ok(noi.has('sudoku-6'));

    // trișatul: un număr dat schimbat
    s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mare' })).body;
    const st0 = S.sudokuNou(s.seed, s.opt);
    const dat = st0.date.findIndex(Boolean);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: [{ i: dat, v: (st0.date[dat] % 9) + 1 }] })).status, 400);
    // 🦉 9 × 9: insigna 🥈 Jucător
    j = rezolva(s.seed, 'mare');
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.bani, S.BANI_NIVEL.mare + SJ.BANI_RASPUNSURI);
    st = g;
    assert.strictEqual(sd().insigna, 2);
    assert.ok(noi.has('sudoku-9'));
    // 🧠 maestru: 🥇
    s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'maestru' })).body;
    assert.strictEqual(s.opt.nivel, 'maestru');
    j = rezolva(s.seed, 'maestru');
    st = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(sd().insigna, 3);
    assert.ok(noi.has('sudoku-maestru'));
    // renunțul: fără bănuți
    s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mic' })).body;
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: [], renunt: true })).body;
    assert.strictEqual(g.rezultat.rezultat, 'renunt');
    assert.strictEqual(g.rezultat.bani, 0);

    // plafonul pe zi, comun cu dominoul
    ieri();
    for (let k = 0; k < SJ.PLATITE_PE_ZI; k++) {
      s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mic' })).body;
      g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(s.seed, 'mic').mutari })).body;
      assert.ok(g.rezultat.bani > 0);
    }
    assert.strictEqual(g.platite_azi, SJ.PLATITE_PE_ZI);
    s = (await p('POST', `${u}/start`, { joc: 'sudoku', nivel: 'mic' })).body;
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(s.seed, 'mic').mutari })).body;
    assert.strictEqual(g.rezultat.rezultat, 'castig');
    assert.strictEqual(g.rezultat.bani, 0, 'după plafon, de plăcere');

    // 🁫 dominoul merge ca înainte, cu insigna lui separată
    ieri();
    s = (await p('POST', `${u}/start`, { joc: 'domino', nivel: 'gradinita', jucatori: 2 })).body;
    const dm = D.dominoNou(s.seed, s.opt);
    const mutariD = [];
    while (!dm.gata) {
      const m = D.ai(dm);
      if (dm.rand === 0) {
        if (m.t === 'pune') m.r = D.capatul(dm, m.la);
        mutariD.push(m);
      }
      D.muta(dm, m);
    }
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: mutariD })).body;
    assert.ok(Array.isArray(g.rezultat.ramase));
    assert.strictEqual(g.rezultat.bani, (dm.castigator === 0 ? SJ.BANI_VICTORIE.gradinita : 0) + (dm.intrebari ? SJ.BANI_RASPUNSURI : 0));
    assert.strictEqual(g.jocuri.find((x) => x.id === 'domino').insigna, 0, 'fără lecțiile de domino, nicio insignă de domino');
    assert.strictEqual(g.jocuri.find((x) => x.id === 'sudoku').insigna, 3);
  } finally {
    server.close();
  }
});

test('nivelurile se deschid pe rând și pe server (fără perioada de testare)', async () => {
  const SJ = require('../server/scoala-jocuri');
  const { run, one } = require('../server/db');
  const cufar = require('../server/cufar');
  if (cufar.PENTRU_TESTARE) {
    // pe perioada testării toate nivelurile sunt deschise; regula „pe rând” e verificată de niveluriDeschise()
    const s = one('SELECT * FROM students LIMIT 1');
    assert.ok(SJ.start(s, { joc: 'sudoku', nivel: 'maestru' }).id);
    return;
  }
  const s = one('SELECT * FROM students LIMIT 1');
  run("DELETE FROM jocuri_scoala_partide WHERE student_id = ? AND joc = 'sudoku'", s.id);
  assert.throws(() => SJ.start(s, { joc: 'sudoku', nivel: 'mijlociu' }), /se deschide/);
});

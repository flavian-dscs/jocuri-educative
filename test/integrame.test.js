'use strict';
// 🎓 Școala jocurilor lui Kooli: 🧩 Integrame. Fiecare integramă (toate cele 50 de niveluri, la toate clasele și materiile)
// e bună: cuvintele se încrucișează pe aceeași literă, nu se lipesc, sunt legate, fără dubluri, cu ghicitoare; nivelurile
// cresc; rejucarea pe server acceptă doar rezolvarea bună; bănuții, insigna, abțibildurile; Kooli spune doar propoziții fixe.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const I = require('../public/js/integrame-reguli.mjs');
const { POZE } = require('../public/js/integrame-poze.mjs');

const BANCI = Object.fromEntries(I.ORDINE_CLASE.map((cl) => [cl, JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'integrame', 'date', `${cl}.json`), 'utf8'))]));

/** Rezolvă integrama ca un copil: literă cu literă (și, dacă `greseli`, întâi câte o literă greșită). */
function rezolva(op, { greseli = 0, ajutoare = 0 } = {}) {
  const st = I.partidaNoua(BANCI[op.clasa], op);
  const mutari = [];
  let g = greseli;
  let a = ajutoare;
  st.solutie.forEach((l, i) => {
    if (l == null || st.date[i]) return;
    if (a > 0) {
      a--;
      mutari.push({ i, a: 1 });
      return;
    }
    if (g > 0) {
      g--;
      mutari.push({ i, l: l === 'Q' ? 'W' : 'Q' });
    }
    mutari.push({ i, l });
  });
  return { st, mutari };
}

test('toate integramele (6 clase, toate materiile, câte 50 de niveluri) sunt bune, cresc de la un nivel la altul și se fac repede', () => {
  let n = 0;
  let max = 0;
  for (const cl of I.ORDINE_CLASE) {
    const C = I.CLASE[cl];
    const b = BANCI[cl];
    const materii = I.materii(b);
    assert.ok(materii.length >= 4, `${cl}: materii`);
    assert.strictEqual(materii.at(-1).id, I.TOATE);
    for (const m of materii) {
      let inainte = 0;
      const folosite = new Set();
      for (let nivel = 1; nivel <= I.NR_NIVELURI; nivel++) {
        const t = performance.now();
        const g = I.integramaNoua(b, { clasa: cl, materie: m.id, nivel });
        max = Math.max(max, performance.now() - t);
        n++;
        assert.deepStrictEqual(I.verifica(g), [], `${cl} ${m.id} ${nivel}`);
        const M = I.marime(cl, nivel);
        assert.strictEqual(g.cuvinte.length, M.cuvinte, `${cl} ${m.id} ${nivel}: câte cuvinte`);
        assert.ok(g.cuvinte.length >= inainte, 'nivelurile nu scad');
        inainte = g.cuvinte.length;
        assert.ok(g.lat <= C.lat && g.inalt <= C.lat, `${cl} ${m.id} ${nivel}: încape pe telefon (${g.lat} × ${g.inalt})`);
        for (const w of g.cuvinte) {
          assert.ok([...w.c].length <= M.lung, `${w.c}: prea lung pentru nivelul ${nivel}`);
          assert.match(w.c, /^[A-ZĂÂÎȘȚ]{3,9}$/u);
          if (C.doarPoze) assert.ok(w.poza, `${cl}: ${w.c} are desen`);
          if (!C.poze) assert.strictEqual(w.poza, null);
          if (C.primaLitera) assert.strictEqual(g.date[w.celule[0]], [...w.c][0]);
          folosite.add(w.c);
        }
        if (!C.primaLitera) assert.ok(g.date.every((x) => x == null), 'fără litere date de la clasa I');
        if (C.poze) {
          const pz = g.cuvinte.map((w) => w.poza).filter(Boolean);
          assert.strictEqual(new Set(pz).size, pz.length, 'două cuvinte cu același desen s-ar încurca');
        }
        // același nivel: aceeași integramă (aplicația și serverul o fac la fel)
        if (nivel % 17 === 1) assert.deepStrictEqual(I.integramaNoua(b, { clasa: cl, materie: m.id, nivel }), g);
      }
      // cele 50 de niveluri trec prin multe cuvinte ale materiei, nu prin aceleași
      assert.ok(folosite.size >= Math.min(20, I.NR_NIVELURI), `${cl} ${m.id}: doar ${folosite.size} cuvinte folosite`);
    }
  }
  assert.ok(n >= 1800, `${n} integrame`);
  assert.ok(max < 250, `generarea durează ${max.toFixed(1)} ms`);
  // integramele cresc: la nivelul 50 sunt mai multe cuvinte decât la nivelul 1, la fiecare clasă
  for (const cl of I.ORDINE_CLASE) assert.ok(I.marime(cl, 50).cuvinte > I.marime(cl, 1).cuvinte);
  assert.deepStrictEqual([I.marime('gradinita', 1).cuvinte, I.marime('cl4', 50).cuvinte], [3, 10]);
  // nivelurile diferă între ele
  assert.notDeepStrictEqual(I.integramaNoua(BANCI.cp, { clasa: 'cp', materie: 'mem', nivel: 3 }).cuvinte.map((w) => w.c), I.integramaNoua(BANCI.cp, { clasa: 'cp', materie: 'mem', nivel: 4 }).cuvinte.map((w) => w.c));
});

test('verificarea prinde o grilă stricată; desenele sunt doar pentru cuvinte din bănci; clasa potrivită copilului', () => {
  const g = I.integramaNoua(BANCI.cl3, { clasa: 'cl3', materie: 'stiinte', nivel: 20 });
  const strica = structuredClone(g);
  strica.solutie[strica.cuvinte[0].celule[1]] = 'Q';
  assert.ok(I.verifica(strica).length > 0, 'o literă schimbată');
  const lipit = structuredClone(g);
  const liber = lipit.solutie.findIndex((l, i) => l == null && (lipit.solutie[i - 1] != null || lipit.solutie[i + 1] != null) && i % lipit.lat !== 0);
  lipit.solutie[liber] = 'A';
  assert.ok(I.verifica(lipit).length > 0, 'o literă lipită de un cuvânt');
  const dublu = structuredClone(g);
  dublu.cuvinte[1].c = dublu.cuvinte[0].c;
  assert.ok(I.verifica(dublu).some((p) => p.startsWith('dublură') || p.startsWith('litera')));
  // fiecare desen e al unui cuvânt din bănci
  const toate = new Set(Object.values(BANCI).flatMap((b) => Object.values(b.materii).flatMap((m) => m.cuvinte.map((w) => w.c))));
  for (const c of Object.keys(POZE)) assert.ok(toate.has(c), `desen pentru un cuvânt care nu e în bănci: ${c}`);
  // clasa copilului
  assert.strictEqual(I.clasaPentru(0), 'cp');
  assert.strictEqual(I.clasaPentru(0, true), 'gradinita');
  assert.strictEqual(I.clasaPentru(3), 'cl3');
  assert.strictEqual(I.clasaPentru(-1), 'gradinita');
  assert.strictEqual(I.clasaPentru(7), 'cl4');
  // opțiunile verificate
  assert.throws(() => I.optiuni({ clasa: 'cl9', materie: 'mate', nivel: 1 }), /clasa/);
  assert.throws(() => I.optiuni({ clasa: 'cl3', materie: 'istorie', nivel: 1 }, BANCI.cl3), /materia/);
  assert.throws(() => I.optiuni({ clasa: 'cl3', materie: 'mate', nivel: 51 }, BANCI.cl3), /nivelul/);
  assert.deepStrictEqual(I.optiuni({ clasa: 'cl3', materie: 'toate', nivel: '7' }, BANCI.cl3), { clasa: 'cl3', materie: 'toate', nivel: 7, cu: 'kooli' });
  // nivelurile se deschid pe rând
  const rez = I.rezolvate([{ clasa: 'cp', materie: 'mem', nivel: 1 }, { clasa: 'cp', materie: 'mem', nivel: 2 }, { clasa: 'cp', materie: 'clr', nivel: 1 }]);
  assert.deepStrictEqual(rez, { 'cp:mem': [1, 2], 'cp:clr': [1] });
  assert.ok(I.eDeschis({ clasa: 'cp', materie: 'mem', nivel: 3 }, rez));
  assert.ok(!I.eDeschis({ clasa: 'cp', materie: 'mem', nivel: 4 }, rez));
  assert.ok(I.eDeschis({ clasa: 'cp', materie: 'mem', nivel: 4 }, rez, true), 'pe perioada testării, toate');
  assert.ok(I.eDeschis({ clasa: 'cl4', materie: 'mate', nivel: 1 }, rez));
  assert.strictEqual(I.urmatorul(rez, 'cp', 'mem'), 3);
  assert.strictEqual(I.insigna({ reguli: 1, jucate: 1, castigate: 1 }, rez), 1);
  assert.strictEqual(I.insigna({ reguli: 1, jucate: 10, castigate: 10 }, rez), 2);
  assert.strictEqual(I.insigna({ reguli: 1, jucate: 50, castigate: 50 }, { 'cp:mem': [50] }), 3);
});

test('rejucarea: acceptă rezolvarea bună, numără greșelile, ajutoarele cu limită, respinge literele date schimbate și mutările ciudate', () => {
  const op = { clasa: 'cp', materie: 'clr', nivel: 9 };
  let { st, mutari } = rezolva(op);
  let r = I.rejoaca(BANCI.cp, op, mutari);
  assert.ok(r.gata);
  assert.strictEqual(r.castigator, 0);
  assert.strictEqual(r.corecte, r.intrebari);
  // cu două greșeli și două ajutoare
  ({ mutari } = rezolva(op, { greseli: 2, ajutoare: 2 }));
  r = I.rejoaca(BANCI.cp, op, mutari);
  assert.ok(r.gata);
  assert.strictEqual(r.intrebari - r.corecte, 2);
  assert.strictEqual(r.ajutoare, 2);
  // nerezolvată
  assert.ok(!I.rejoaca(BANCI.cp, op, mutari.slice(0, 2)).gata);
  // o literă dată de la început schimbată
  const dat = st.date.findIndex(Boolean);
  assert.throws(() => I.rejoaca(BANCI.cp, op, [{ i: dat, l: 'Z' }]), /dată/);
  // o căsuță fără literă, o literă care nu e în alfabet, o literă bună schimbată
  const gol = st.solutie.findIndex((l) => l == null);
  assert.throws(() => I.rejoaca(BANCI.cp, op, [{ i: gol, l: 'A' }]), /nu există/);
  const liber = st.solutie.findIndex((l, i) => l != null && !st.date[i]);
  assert.throws(() => I.rejoaca(BANCI.cp, op, [{ i: liber, l: '7' }]), /Litera/);
  assert.throws(() => I.rejoaca(BANCI.cp, op, [{ i: liber, l: st.solutie[liber] }, { i: liber, l: 'Z' }]), /deja/);
  assert.throws(() => I.rejoaca(BANCI.cp, op, 'nimic'), /lipsește/);
  // literele mici și cele scrise descompus (A + căciuliță) sunt aceleași
  assert.strictEqual(I.rejoaca(BANCI.cp, op, [{ i: liber, l: st.solutie[liber].toLowerCase().normalize('NFD') }]).corecte, 1);
  // ajutoarele: cel mult câte unul pentru fiecare cuvânt
  const libere = st.solutie.map((l, i) => (l != null && !st.date[i] ? i : null)).filter((i) => i != null);
  const prea = libere.slice(0, st.maxAjutor + 1).map((i) => ({ i, a: 1 }));
  assert.throws(() => I.rejoaca(BANCI.cp, op, prea), /Ajutoarele/);
  assert.strictEqual(I.rejoaca(BANCI.cp, op, prea.slice(0, -1)).ajutoare, st.maxAjutor);
  // o literă greșită poate fi ștearsă
  assert.strictEqual(I.rejoaca(BANCI.cp, op, [{ i: liber, l: 'Q' === st.solutie[liber] ? 'W' : 'Q' }, { i: liber, l: '' }]).grila[liber], null);
  // ajutorul pentru „următoarea căsuță”
  const w = st.cuvinte[0];
  assert.strictEqual(I.urmatoareaCasuta(st, w), w.celule.find((i) => !st.date[i]));
});

test('Kooli spune doar propoziții fixe; lecțiile au integrama lor bună și sarcini cu un singur răspuns', async () => {
  const T = await import('../public/js/integrame-texte.mjs');
  const { propozitii } = await import('../public/js/voce-inregistrata.mjs');
  const fixe = new Set(T.texteDeInregistrat().flatMap((t) => propozitii(t)));
  const deSpus = [T.deCeNu('A', 'Ă'), T.deCeNu('Â', 'Ă'), T.deCeNu('S', 'Ș'), T.deCeNu('Ă', 'A'), T.deCeNu('Q', 'M', true), T.deCeNu('Q', 'M', false), T.VORBE.ajutorGata, ...T.VORBE.cuvantGata, `${T.VORBE.rezultat} ${T.VORBE.nivelNou}`];
  for (const t of deSpus) for (const p of propozitii(t)) assert.ok(fixe.has(p), `propoziție neînregistrabilă: ${p}`);
  assert.strictEqual(T.deCeNu('A', 'Ă'), 'Aproape! Aici e Ă, cu căciuliță.');
  assert.strictEqual(T.deCeNu('T', 'Ț'), 'Aproape! Aici e Ț, cu codiță.');
  assert.strictEqual(T.deCeNu('Ă', 'A'), 'Aproape! Aici e litera fără semn.');
  assert.match(T.deCeNu('B', 'M', true), /trece prin căsuța asta/);
  for (const t of T.texteDeInregistrat()) assert.ok(!/\$\{|\{nume\}|\d/.test(t), `text cu bucăți schimbătoare: ${t}`);
  // integrama din lecții e bună
  assert.deepStrictEqual(I.verifica(T.MICA), []);
  for (const p of T.LECTII) {
    if (!p.sarcina) continue;
    const bun = T.MICA.solutie[p.arata.tinta];
    assert.strictEqual(p.sarcina.bun, bun);
    assert.strictEqual(p.sarcina.litere.filter((l) => l === bun).length, 1);
  }
  // fără vocea dispozitivului
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'integrame.js'), 'utf8');
  assert.ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(src));
});

test('serverul: lecțiile, integrama verificată (o rezolvare greșită e refuzată), bănuții, nivelurile, insigna, abțibildurile', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const SJ = require('../server/scoala-jocuri');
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
  const ieri = () => run("UPDATE jocuri_scoala_partide SET zi = date(zi, '-1 day')");
  try {
    await p('POST', '/inscriere', { email: 'integrame@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ioana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/scoala-jocuri`;
    let st = (await p('GET', u)).body;
    const ig = () => st.jocuri.find((j) => j.id === 'integrame');
    assert.ok(ig() && !ig().reguli && ig().insigna === 0);
    assert.deepStrictEqual(ig().rezolvate, {});
    assert.strictEqual(st.niveluri.integrame, 'cl2', 'clasa copilului');
    assert.strictEqual(st.niveluri.sudoku, 'mijlociu', 'Sudoku-ul neschimbat');
    const bani0 = st.coins;

    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'integrame', clasa: 'cl2', materie: 'istorie', nivel: 1 })).status, 400, 'materie care nu e la clasa a II-a');
    assert.strictEqual((await p('POST', `${u}/start`, { joc: 'integrame', clasa: 'cl2', materie: 'mem', nivel: 0 })).status, 400);
    st = (await p('POST', `${u}/reguli`, { joc: 'integrame' })).body;
    assert.ok(ig().reguli);
    assert.ok(noi.has('integrame-reguli'));

    // nivelul 1: seed-ul e al nivelului; o rezolvare greșită sau neterminată e refuzată
    const op1 = { clasa: 'cl2', materie: 'mem', nivel: 1 };
    let s = (await p('POST', `${u}/start`, { joc: 'integrame', ...op1 })).body;
    assert.deepStrictEqual(s.opt, { ...op1, cu: 'kooli' });
    assert.strictEqual(s.seed, I.seedNivel('cl2', 'mem', 1));
    let j = rezolva(op1);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari.slice(0, 3) })).status, 400, 'neterminată');
    const gresite = j.mutari.map((m) => ({ i: m.i, l: m.l === 'A' ? 'E' : 'A' }));
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: gresite })).status, 400, 'toate literele greșite: nerezolvată');
    const strain = [{ i: j.st.solutie.findIndex((l) => l == null), l: 'A' }];
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: strain })).status, 400, 'o literă pusă în afara grilei');
    let g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.rezultat, 'castig');
    assert.strictEqual(g.rezultat.bani, I.BANI_CLASA.cl2 + SJ.BANI_RASPUNSURI);
    assert.strictEqual(g.coins, bani0 + I.BANI_CLASA.cl2 + SJ.BANI_RASPUNSURI);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).status, 409, 'o singură dată');
    st = g;
    assert.deepStrictEqual(ig().rezolvate, { 'cl2:mem': [1] });
    assert.strictEqual(ig().insigna, 1, 'Învățăcel: lecțiile și o integramă');
    assert.ok(noi.has('integrame-prima'));
    assert.ok(noi.has('integrame-fara-greseli'));

    // nivelul 2, cu greșeli și ajutoare: fără bănuțul „fără greșeli”
    const op2 = { ...op1, nivel: 2 };
    s = (await p('POST', `${u}/start`, { joc: 'integrame', ...op2 })).body;
    j = rezolva(op2, { greseli: 2, ajutoare: 1 });
    g = (await p('POST', `${u}/gata`, { id: s.id, mutari: j.mutari })).body;
    assert.strictEqual(g.rezultat.bani, I.BANI_CLASA.cl2);
    assert.strictEqual(g.rezultat.intrebari - g.rezultat.corecte, 2);
    // prea multe ajutoare: refuzat
    s = (await p('POST', `${u}/start`, { joc: 'integrame', ...op2, nivel: 3 })).body;
    const st3 = I.partidaNoua(BANCI.cl2, { ...op2, nivel: 3 });
    const libere = st3.solutie.map((l, i) => (l != null ? i : null)).filter((i) => i != null);
    assert.strictEqual((await p('POST', `${u}/gata`, { id: s.id, mutari: libere.map((i) => ({ i, a: 1 })) })).status, 400);

    // alte clase și materii (grădinița, „din toate materiile”), apoi zece rezolvate: 🥈
    ieri();
    const alte = [{ clasa: 'gradinita', materie: 'animale', nivel: 1 }, { clasa: 'cl4', materie: 'toate', nivel: 1 }, { clasa: 'cl3', materie: 'stiinte', nivel: 1 }, { clasa: 'cp', materie: 'clr', nivel: 1 }];
    for (const op of alte) {
      s = (await p('POST', `${u}/start`, { joc: 'integrame', ...op })).body;
      st = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(op).mutari })).body;
      assert.strictEqual(st.rezultat.rezultat, 'castig', `${op.clasa} ${op.materie}`);
    }
    assert.ok(noi.has('integrame-materii'));
    for (let n = 3; ig().castigate < 10; n++) {
      ieri();
      const op = { ...op1, nivel: n };
      s = (await p('POST', `${u}/start`, { joc: 'integrame', ...op })).body;
      st = (await p('POST', `${u}/gata`, { id: s.id, mutari: rezolva(op).mutari })).body;
    }
    assert.strictEqual(ig().insigna, 2);
    assert.ok(noi.has('integrame-10'));

    // nivelurile se deschid pe rând (pe perioada testării, toate)
    const sare = await p('POST', `${u}/start`, { joc: 'integrame', clasa: 'cl1', materie: 'dp', nivel: 50 });
    if (st.testare) {
      assert.strictEqual(sare.status, 200);
      st = (await p('POST', `${u}/gata`, { id: sare.body.id, mutari: rezolva({ clasa: 'cl1', materie: 'dp', nivel: 50 }).mutari })).body;
      assert.strictEqual(ig().insigna, 3, '🥇 la nivelul 50');
      assert.ok(noi.has('integrame-maestru'));
    } else assert.strictEqual(sare.status, 403);
    const IGs = require('../server/scoala-jocuri');
    const { one } = require('../server/db');
    const elev = one('SELECT * FROM students WHERE id = ?', c.id);
    if (!require('../server/cufar').PENTRU_TESTARE) assert.throws(() => IGs.start(elev, { joc: 'integrame', clasa: 'cl1', materie: 'mem', nivel: 2 }), /se deschide/);
    assert.ok(IGs.start(elev, { joc: 'integrame', clasa: 'cl1', materie: 'mem', nivel: 1 }).id, 'primul nivel e mereu deschis');

    // Sudoku-ul și dominoul își păstrează insignele lor
    assert.strictEqual(st.jocuri.find((x) => x.id === 'sudoku').insigna, 0);
  } finally {
    server.close();
  }
});

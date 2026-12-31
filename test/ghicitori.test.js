'use strict';
// 🤔 Ghicitori (3 ani → clasa a IV-a): ≥50 pe nivel, fără repetări, fiecare cu răspuns, forme primite și indiciu; la 3–5 ani
// desen și variante care conțin răspunsul; potrivirea fără diacritice și litere mari; serverul verifică răspunsul și bănuții;
// fără cuvinte nepotrivite pentru copii; cei mici o încarcă la nevoie; școala o are pe tablă, cu articol în manual.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../public/js/ghicitori/reguli.mjs');
const T = require('../public/js/ghicitori/texte.mjs');
const { areDesen } = require('../public/js/ilustratii/pictograma.mjs');

const PUB = path.join(__dirname, '..', 'public');
const citeste = (f) => fs.readFileSync(path.join(PUB, f), 'utf8');
const NIV = Object.fromEntries(R.ORDINE.map((n) => [n, R.pune(n, require(`../public/js/ghicitori/date/${n}.mjs`).default)]));
const TOATE = Object.values(NIV).flat();

test('8 niveluri, fiecare cu cel puțin 50 de ghicitori; peste 400, fără repetări', () => {
  assert.deepStrictEqual(R.ORDINE, ['g3', 'g4', 'g5', 'cp', 'c1', 'c2', 'c3', 'c4']);
  for (const [n, l] of Object.entries(NIV)) assert.ok(l.length >= 50, `${n}: doar ${l.length}`);
  assert.ok(TOATE.length >= 400);
  const ids = new Set(TOATE.map((g) => g.id));
  assert.strictEqual(ids.size, TOATE.length, 'id-uri (răspunsuri) repetate');
  const texte = new Set(TOATE.map((g) => R.normalizeaza(g.text, { faraUmplutura: false })));
  assert.strictEqual(texte.size, TOATE.length, 'ghicitori repetate');
  assert.ok(TOATE.filter((g) => g.populara).length >= 20, 'și ghicitori populare');
});

test('fiecare ghicitoare: text, răspuns, cel puțin 2 forme primite, indiciu; răspunsul ei e primit, al altora nu', () => {
  for (const g of TOATE) {
    assert.ok(g.text.length >= 15 && /[?.!]$/.test(g.text), `${g.id}: text`);
    assert.ok(g.raspuns, `${g.id}: răspuns`);
    assert.ok(g.accept.length >= 2, `${g.id}: forme primite`);
    assert.ok(g.indiciu.length >= 8, `${g.id}: indiciu`);
    assert.ok(!R.normalizeaza(g.indiciu).split(' ').includes(R.normalizeaza(g.raspuns)) || g.raspuns.length < 3, `${g.id}: indiciul spune răspunsul`);
    assert.ok(R.potriveste(g, g.raspuns), `${g.id}: propriul răspuns`);
    for (const a of g.accept) assert.ok(R.potriveste(g, a), `${g.id}: forma „${a}”`);
    if (g.desen) assert.ok(areDesen(g.desen), `${g.id}: desenul ${g.desen} nu există`);
  }
  for (const l of Object.values(NIV)) for (const a of l) for (const b of l) if (a !== b) assert.ok(!R.potriveste(a, b.raspuns), `${a.id} primește „${b.raspuns}”`);
});

test('3–5 ani: desen, 3–4 desene de ales, toate desenate, cu răspunsul printre ele', () => {
  for (const n of R.MICI) {
    for (const g of NIV[n]) {
      assert.ok(g.desen && areDesen(g.desen), `${g.id}: fără desen`);
      assert.strictEqual(g.optiuni[0], g.desen);
      assert.ok(g.optiuni.length >= R.NIVELURI[n].variante, `${g.id}: prea puține desene`);
      assert.ok(g.optiuni.length <= 4, `${g.id}: prea multe desene`);
      assert.strictEqual(new Set(g.optiuni).size, g.optiuni.length, `${g.id}: desen repetat`);
      for (const e of g.optiuni) assert.ok(areDesen(e), `${g.id}: varianta ${e} nu are desen`);
    }
  }
  // de la CP: variantele de cuvinte au răspunsul bun o singură dată
  for (const g of NIV.cp.concat(NIV.c1)) {
    const v = R.variante(g, NIV[g.nivel]);
    assert.strictEqual(v.length, 4);
    assert.strictEqual(v.filter((x) => x.bun).length, 1);
    assert.strictEqual(v.find((x) => x.bun).text, g.raspuns);
  }
  // doar ghicitorile abstracte de la a III-a și a IV-a pot fi fără desen
  assert.ok(TOATE.filter((g) => !g.desen).every((g) => ['c3', 'c4'].includes(g.nivel)));
});

test('potrivirea: fără litere mari, fără diacritice, cu „e”/„este” în față, o literă greșită la cuvintele lungi', () => {
  const g = (n, r) => NIV[n].find((x) => x.raspuns === r) || assert.fail(`lipsește ${r}`);
  const pisica = TOATE.find((x) => R.normalizeaza(x.raspuns) === 'pisica');
  assert.ok(pisica, 'o ghicitoare cu pisica');
  for (const t of ['PISICA', 'pisică', 'Pisica!', 'e pisica', 'este o pisică', '  pisica  ']) assert.ok(R.potriveste(pisica, t), t);
  assert.ok(!R.potriveste(pisica, 'pisicuța mare'));
  assert.ok(!R.potriveste(pisica, ''));
  assert.ok(!R.potriveste(pisica, 'pisa'), 'la cuvintele scurte, nicio literă iertată');
  const umbra = g('c2', 'umbra');
  assert.ok(R.potriveste(umbra, 'UMBRĂ') && R.potriveste(umbra, 'umbra mea'));
  const lung = TOATE.find((x) => R.forme(x).every((f) => f.length >= 9 && !f.includes(' ')));
  assert.ok(lung, 'o ghicitoare cu răspunsuri lungi');
  const f = R.normalizeaza(lung.raspuns);
  assert.ok(R.potriveste(lung, f.slice(0, -1)), `${lung.id}: o literă lipsă`);
  assert.ok(R.potriveste(lung, f.slice(0, 2) + 'x' + f.slice(3)), `${lung.id}: o literă schimbată`);
  assert.ok(!R.potriveste(lung, f.slice(0, -3)), `${lung.id}: trei litere lipsă`);
  assert.strictEqual(R.normalizeaza('Șarpele ȚÂȘNEȘTE'), 'sarpele tasneste');
  assert.strictEqual(R.nivelDupaClasa(0), 'cp');
  assert.strictEqual(R.nivelDupaClasa(4), 'c4');
  assert.strictEqual(R.nivelDupaVarsta(3), 'g3');
  assert.strictEqual(R.nivelDupaVarsta(6), 'g5');
});

test('fără cuvinte nepotrivite pentru copii, fără personaje religioase sau mărci', () => {
  const RAU = /\b(s[aâ]nge\w*|arm[aăe]\w*|pistol\w*|moar\w*|mort\w*|ucide\w*|omoar\w*|monstr\w*|fantom\w*|drac\w*|diavol\w*|vr[aă]jitoare\w*|[iî]nger\w*|sf[aâ]nt\w*|biseric\w*|preo\w*|dumnezeu|isus|hristos|r[aă]zboi\w*|bomb[aăe]\w*|cu[tț]it\w*|disney|marvel|pokemon|barbie|lego|coca|mcdonald\w*|youtube|tiktok|minecraft|prost\w*|urât\w*)\b/i;
  for (const g of TOATE) {
    const t = `${g.text} ${g.raspuns} ${g.accept.join(' ')} ${g.indiciu}`;
    assert.doesNotMatch(t, RAU, `${g.id}: ${t.match(RAU)?.[0]}`);
  }
  const fraze = T.texteDeInregistrat();
  assert.ok(fraze.length >= 15);
  for (const f of fraze) assert.doesNotMatch(f, RAU);
});

test('textele lui Kooli: propoziții fixe, colecția de înregistrat cu ghicitorile, fără vocea telefonului', async () => {
  const toate = await T.texteGhicitori(async (n) => NIV[n], R.ORDINE);
  assert.strictEqual(toate.length, TOATE.length);
  assert.ok(toate.every((x) => x.texte.length === 3 && x.texte.every(Boolean)));
  const voci = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'voci-texte.mjs'), 'utf8');
  assert.match(voci, /sectiune === 'ghicitori'/);
  const cod = ['js/ghicitori/mici.mjs', 'js/ghicitori/acasa.mjs', 'js/ghicitori/ui.mjs', 'js/views/ghicitori.js'].map(citeste).join('\n').replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(cod, /speechSynthesis|SpeechSynthesisUtterance/);
  assert.doesNotMatch(cod, /🤖|\bAI\b/);
  assert.doesNotMatch(cod, /clasament|leaderboard/i);
});

test('cei mici o deschid din 🎪 Joacă, la nevoie; acasă și școala o încarcă tot la nevoie', () => {
  const joaca = citeste('js/mici/joaca.js');
  assert.match(joaca, /import\('\.\.\/ghicitori\/mici\.mjs'\)/);
  assert.match(joaca, /'aria-label': 'Ghicitori'/);
  assert.doesNotMatch(citeste('js/mici/app.js'), /ghicitori/i, 'pornirea /mici nu crește');
  assert.doesNotMatch(joaca, /^import .*ghicitori/m);
  const fam = citeste('js/familie.js');
  assert.match(fam, /import\('\.\/ghicitori\/acasa\.mjs'\)/);
  assert.doesNotMatch(fam, /^import .*ghicitori/m);
  assert.match(fam, /f-joc ghicitori/);
  const app = citeste('js/app.js');
  assert.match(app, /laCerere\('\.\/views\/ghicitori\.js', 'ghicitoriPagina'\)/);
  assert.match(app, /'\/clasa\/:id\/ghicitori'/);
  assert.match(app, /navLink\(`\$\{b\}\/ghicitori`, '🤔', 'Ghicitori'\)/);
  // tabla clasei: nu trimite nimic la server despre elevi
  assert.doesNotMatch(citeste('js/views/ghicitori.js'), /api\.(post|put|patch|del)/);
});

test('serverul: răspunsul verificat, bănuț doar la prima dezlegare fără răspunsul văzut, după 2 greșeli se arată, plafonul pe zi', async () => {
  const { createApp, ensureSuperadmin } = require('../server/index');
  const G = require('../server/ghicitori');
  const { run } = require('../server/db');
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
    await p('POST', '/inscriere', { email: 'ghicitori@ex.ro', password: 'parola123', acord: true });
    const c = (await p('POST', '/copii', { first_name: 'Ana', grade: 2, gender: 'F' })).body.copil;
    const u = `/copii/${c.id}/ghicitori`;
    let st = (await p('GET', u)).body;
    assert.strictEqual(st.nivel, 'c2');
    assert.strictEqual(st.plafon, 10);
    assert.deepStrictEqual(st.rezolvate, []);
    assert.strictEqual(st.niveluri.c2.total, NIV.c2.length);
    const bani0 = st.coins;
    const [a, b, d] = NIV.c2;

    // necunoscută sau goală: 400
    assert.strictEqual((await p('POST', `${u}/raspuns`, { id: 'nu-exista', raspuns: 'x' })).status, 400);
    assert.strictEqual((await p('POST', `${u}/raspuns`, { id: a.id, raspuns: '  ' })).status, 400);
    // greșit: fără bănuț și fără răspuns; a doua oară, răspunsul se arată
    let r = (await p('POST', `${u}/raspuns`, { id: a.id, raspuns: 'nimic de aici' })).body;
    assert.ok(!r.corect && !r.arata && r.raspuns === undefined && r.incercari === 1);
    r = (await p('POST', `${u}/raspuns`, { id: a.id, raspuns: 'tot nu' })).body;
    assert.ok(!r.corect && r.arata && r.raspuns === a.raspuns);
    // după ce l-a văzut: bun, dar fără bănuț
    r = (await p('POST', `${u}/raspuns`, { id: a.id, raspuns: a.raspuns })).body;
    assert.ok(r.corect && r.bani === 0);
    // indiciul nu scade nimic; bun din prima (fără diacritice, cu litere mari): un bănuț, o singură dată
    const ind = (await p('POST', `${u}/indiciu`, { id: b.id })).body;
    assert.strictEqual(ind.indiciu, b.indiciu);
    r = (await p('POST', `${u}/raspuns`, { id: b.id, raspuns: R.normalizeaza(b.raspuns).toUpperCase() })).body;
    assert.ok(r.corect && r.bani === 1, 'un bănuț');
    r = (await p('POST', `${u}/raspuns`, { id: b.id, raspuns: b.raspuns })).body;
    assert.ok(r.deja && r.bani === 0, 'a doua oară, fără bănuț');
    assert.strictEqual(r.stare.coins, bani0 + 1);
    assert.strictEqual(r.stare.niveluri.c2.rezolvate, 2);
    // „Arată răspunsul” cerut: fără bănuț după aceea
    const ar = (await p('POST', `${u}/arata`, { id: d.id })).body;
    assert.strictEqual(ar.raspuns, d.raspuns);
    r = (await p('POST', `${u}/raspuns`, { id: d.id, raspuns: d.raspuns })).body;
    assert.ok(r.corect && r.bani === 0);

    // plafonul pe zi: dezlegată, dar fără bănuț
    run('UPDATE ghicitori_stare SET bani = ? WHERE student_id = ? AND ghicitoare = ?', G.PLAFON, c.id, b.id);
    const e = NIV.c3[0];
    r = (await p('POST', `${u}/raspuns`, { id: e.id, raspuns: e.raspuns })).body;
    assert.ok(r.corect && r.bani === 0 && r.plafon, 'peste plafon');
    assert.strictEqual(r.stare.nivel, 'c2', 'nivelul clasei rămâne același');
    // abțibildurile din album
    assert.strictEqual(G.numara(c.id, 'rezolvate'), 4);
    assert.strictEqual(G.numara(c.id, 'niveluri'), 2);
    assert.strictEqual(G.numara(c.id, 'fara-indiciu'), 1);
    assert.strictEqual(G.numara(c.id, 'nivel-intreg'), 0);
    // copilul altei familii: 404
    const altul = (await p('POST', '/copii', { first_name: 'Ion', grade: 4, gender: 'M' })).body.copil;
    assert.strictEqual((await p('GET', `/copii/${altul.id}/ghicitori`)).body.nivel, 'c4');
    assert.strictEqual((await p('GET', `/copii/999999/ghicitori`)).status, 404);
  } finally {
    server.close();
  }
});

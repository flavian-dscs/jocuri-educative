'use strict';
// Limbile străine extracurriculare (franceză, germană, spaniolă, italiană): vocabularul din
// lectii-extracurricular.js (TEME_LIMBI) și plus-limbi.js (FD, FOLOSIRE) are toate coloanele completate. Rulare: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SHARED = path.join(__dirname, '../public/games/shared');
const sursa = (f) => fs.readFileSync(path.join(SHARED, f), 'utf8');
const bucata = (src, de, pana) => {
  const a = src.indexOf(de);
  const b = src.indexOf(pana, a);
  assert.ok(a >= 0 && b > a, `nu găsesc ${de}`);
  return src.slice(a + de.length, b).trim().replace(/;$/, '');
};
const TEME_LIMBI = vm.runInNewContext(bucata(sursa('lectii-extracurricular.js'), 'const TEME_LIMBI =', 'const VOCAB ='));
const plus = sursa('plus-limbi.js');
const FD = vm.runInNewContext(`(${bucata(plus, 'const FD =', '// întrebări de folosire')})`);
const FOLOSIRE = vm.runInNewContext(`(${bucata(plus, 'const FOLOSIRE =', 'const COD =')})`);

const RO = /[ăâîșțşţ]/i; // diacriticele românești (și ş ţ cu sedilă) nu au ce căuta în cuvintele străine
const RO_FR = /[ășțşţ]/i; // franceza are „â” și „î” ale ei (gâteau, s’il te plaît)
const COLOANE = { fr: 1, de: 2, es: 3, it: 4 };

function verificaStrain(t, limba, unde) {
  assert.ok(t && t.trim() === t, `${unde}: ${limba} gol sau cu spații`);
  assert.ok(!(limba === 'fr' ? RO_FR : RO).test(t), `${unde}: „${t}” are diacritice românești`);
  assert.ok(!/[=;|]/.test(t), `${unde}: „${t}” are un separator`);
  if (limba === 'es') {
    if (t.includes('?')) assert.ok(t.includes('¿'), `${unde}: „${t}” fără „¿”`);
    if (t.includes('!')) assert.ok(t.includes('¡'), `${unde}: „${t}” fără „¡”`);
    assert.ok(!/[àèìòù]/.test(t), `${unde}: „${t}” are accent grav (nu e spaniolă)`);
  }
  if (limba === 'it') {
    assert.ok(!/[¿¡ñ]/.test(t), `${unde}: „${t}” are semne spaniole`);
    assert.ok(!/l'/.test(t), `${unde}: „${t}”: apostroful se scrie ’`);
  }
}

function verificaRanduri(text, unde) {
  const randuri = text.split(';');
  assert.ok(randuri.length >= 5, `${unde}: prea puține cuvinte`);
  for (const r of randuri) {
    const c = r.split('=');
    assert.ok(c.length === 5 || c.length === 6, `${unde}: „${r}” trebuie să fie română=franceză=germană=spaniolă=italiană[=emoji]`);
    assert.ok(c[0] && !/[\p{Extended_Pictographic}]/u.test(c[0]), `${unde}: „${r}” fără română`);
    for (const [limba, i] of Object.entries(COLOANE)) verificaStrain(c[i], limba, `${unde} / ${c[0]} (${limba})`);
    if (c.length === 6) assert.ok(c[5] && !/\p{L}{2,}/u.test(c[5]), `${unde}: „${r}”: ultima coloană e emoji`);
  }
  return randuri.map((r) => r.split('='));
}

test('TEME_LIMBI: fiecare cuvânt are franceză, germană, spaniolă și italiană', () => {
  assert.ok(TEME_LIMBI.length >= 8);
  for (const [slug, , , substantive, text] of TEME_LIMBI) {
    const r = verificaRanduri(text, `TEME_LIMBI ${slug}`);
    // substantivele au articolul hotărât, ca la franceză
    if (substantive)
      for (const c of r) {
        assert.match(c[3], /^(el|la|los|las) \S/, `TEME_LIMBI ${slug} / ${c[0]}: spaniola fără articol („${c[3]}”)`);
        assert.match(c[4], /^((il|lo|la|i|gli|le) \S|l’\S)/, `TEME_LIMBI ${slug} / ${c[0]}: italiana fără articol („${c[4]}”)`);
      }
    // în aceeași temă, același cuvânt străin nu înseamnă două lucruri diferite
    for (const i of [3, 4]) assert.equal(new Set(r.map((c) => c[i])).size, r.length, `TEME_LIMBI ${slug}: cuvinte repetate (coloana ${i})`);
  }
});

test('FD (plus-limbi): fiecare cuvânt are franceză, germană, spaniolă și italiană', () => {
  assert.ok(Object.keys(FD).length >= 7);
  for (const [tema, text] of Object.entries(FD)) verificaRanduri(text, `FD ${tema}`);
});

test('FOLOSIRE (plus-limbi): răspunsuri în fr, de, es și it, cu variantele greșite', () => {
  for (const [tema, randuri] of Object.entries(FOLOSIRE))
    for (const r of randuri) {
      const unde = `FOLOSIRE ${tema} / ${r[0]}`;
      assert.equal(r.length, 10, `${unde}: [întrebare, fr, fr greșite, de, de greșite, es, es greșite, it, it greșite, emoji]`);
      for (const [limba, k] of Object.entries({ fr: 1, de: 3, es: 5, it: 7 })) {
        verificaStrain(r[k], limba, `${unde} (${limba})`);
        const gresite = r[k + 1].split('|');
        assert.equal(gresite.length, 3, `${unde} (${limba}): trei variante greșite`);
        for (const g of gresite) verificaStrain(g, limba, `${unde} (${limba}, greșit)`);
        assert.ok(!gresite.includes(r[k]), `${unde} (${limba}): răspunsul corect e și printre cele greșite`);
        assert.equal(new Set(gresite).size, 3, `${unde} (${limba}): variante greșite repetate`);
      }
      assert.ok(r[9] && !/\p{L}{2,}/u.test(r[9]), `${unde}: ultima coloană e emoji`);
    }
});

test('spaniola și italiana au lecții la clasele 1–4 și întrebări în jocuri, ca franceza și germana', () => {
  const FISIERE = ['lectii.js', 'lectii-matematica.js', 'lectii-romana.js', 'lectii-stiinte.js', 'lectii-istorie-geografie.js', 'lectii-alte-materii.js', 'lectii-extracurricular.js', 'plus-matematica.js', 'plus-romana.js', 'plus-limbi.js', 'plus-stiinte.js', 'plus-arte.js', 'plus-extra.js', 'banca.js', 'banca-romana.js', 'banca-engleza.js', 'banca-stiinte.js', 'banca-societate.js', 'banca-arte.js', 'banca-potrivire.js', 'banca-extracurricular.js', 'banca-cp.js', 'materii.js', 'intrebari.js'];
  const ctx = { console, localStorage: { getItem: () => null, setItem() {} }, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of FISIERE) vm.runInContext(sursa(f), ctx, { filename: f });
  const { JOCURI_LECTII: L, JOCURI_INTREBARI: Q, JOCURI_BANCA: B } = ctx;
  for (const m of ['spaniola', 'italiana']) {
    assert.ok(Q.nume[m]?.startsWith('Limba '), `${m}: fără nume`);
    for (const g of [1, 2, 3, 4]) {
      const fr = L.pentru(g).filter((l) => l.subject === 'franceza').length;
      assert.equal(L.pentru(g).filter((l) => l.subject === m).length, fr, `clasa ${g}, ${m}: alt număr de lecții decât franceza`);
      assert.ok(Q.disponibile(g).includes(m), `clasa ${g}: ${m} nu e printre materiile jocurilor`);
    }
    const cod = m === 'spaniola' ? 'es' : 'it';
    assert.ok(B.generatoare.some((x) => x.id === `${cod}-animale-articol`), `${m}: fără întrebarea despre articol`);
  }
  // „el agua” e feminin: nu apare la întrebarea despre articol
  const art = B.generatoare.find((x) => x.id === 'es-mancare-articol');
  for (let i = 0; i < 300; i++) assert.ok(!/„agua”/.test(art.generate(2, Math.random).prompt));
});

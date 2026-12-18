'use strict';
// Verifică lecțiile din programă (public/games/shared/lectii*.js) și legătura lor cu jocurile. Rulare: npm test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SHARED = path.join(__dirname, '../public/games/shared');
const FISIERE = ['lectii.js', 'lectii-matematica.js', 'lectii-romana.js', 'lectii-stiinte.js', 'lectii-istorie-geografie.js', 'lectii-alte-materii.js', 'lectii-extracurricular.js', 'plus-matematica.js', 'plus-romana.js', 'plus-limbi.js', 'plus-stiinte.js', 'plus-arte.js', 'plus-extra.js', 'banca.js', 'banca-romana.js', 'banca-engleza.js', 'banca-stiinte.js', 'banca-societate.js', 'banca-arte.js', 'banca-potrivire.js', 'banca-extracurricular.js', 'banca-cp.js', 'materii.js', 'intrebari.js'];

function incarca(storage = {}) {
  const ctx = { console, localStorage: { getItem: (k) => storage[k] ?? null, setItem() {} }, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of FISIERE) vm.runInContext(fs.readFileSync(path.join(SHARED, f), 'utf8'), ctx, { filename: f });
  return ctx;
}

const valid = (ex, eticheta) => {
  assert.ok(ex.prompt && typeof ex.prompt === 'string', eticheta);
  assert.ok(ex.choices.length >= 2 && ex.choices.length <= 4, `${eticheta}: ${ex.prompt} (${ex.choices.length} variante)`);
  assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.choices.length, `${eticheta}: ${ex.prompt}`);
  assert.strictEqual(new Set(ex.choices).size, ex.choices.length, `${eticheta}: variante duplicate la „${ex.prompt}”`);
  // „null” e cuvânt real în germană (zero)
  for (const c of ex.choices) assert.ok(c !== '' && !/undefined|NaN/.test(c) && !(/null/.test(c) && !/german|^de-|Was ist|deutsch/i.test(eticheta + ' ' + ex.prompt)), `${eticheta}: variantă ciudată „${c}” la „${ex.prompt}”`);
  if (ex.potrivire) {
    const P = ex.potrivire.perechi;
    assert.ok(P.length >= 2 && P.length <= 4, `${eticheta}: ${P.length} perechi`);
    assert.strictEqual(new Set(P.map((p) => p[0])).size, P.length, `${eticheta}: termeni repetați`);
    assert.strictEqual(new Set(P.map((p) => p[1])).size, P.length, `${eticheta}: definiții repetate ${JSON.stringify(P)}`);
    for (const p of P) assert.ok(p.every((x) => typeof x === 'string' && x && !/undefined|NaN/.test(x) && (x !== 'null' || /german/.test(eticheta))), `${eticheta}: pereche ciudată ${JSON.stringify(p)}`);
    assert.strictEqual(ex.choices[ex.correctIndex], P[0][1], `${eticheta}: varianta simplă nu se potrivește cu prima pereche`);
    assert.ok(ex.potrivire.enunt, eticheta);
  }
};

test('fiecare lecție dă exerciții valide (normal și recapitulare)', () => {
  const { JOCURI_LECTII: L } = incarca();
  assert.ok(L.lectii.length >= 100, `doar ${L.lectii.length} lecții`);
  for (const l of L.lectii) {
    assert.ok([1, 2, 3, 4].includes(l.grade) && l.titlu && l.unitate, l.id);
    assert.ok(l.gen || l.items.length >= 4, `${l.id}: prea puține exerciții`);
    for (const recap of [false, true]) for (let i = 0; i < 40; i++) valid(L.exercitiu(l, Math.random, recap), l.id);
  }
  for (const g of [1, 2, 3, 4]) for (const m of ['matematica', 'romana']) assert.ok(L.pentru(g, m).length >= 5, `clasa ${g}, ${m}`);
});

test('banca mare: generatoare valide, legate doar de lecții care există, multe întrebări diferite', () => {
  const { JOCURI_BANCA: B, JOCURI_LECTII: L, JOCURI_INTREBARI: Q } = incarca();
  for (const g of B.generatoare) {
    for (const id of g.lectii) assert.ok(L.gaseste(id), `${g.id}: lecția „${id}” nu există`);
    for (const grade of g.grades) for (let i = 0; i < 150; i++) valid(g.generate(grade, Math.random), g.id);
  }
  // cel puțin 300 de întrebări diferite la fiecare materie și clasă
  for (const grade of [1, 2, 3, 4])
    for (const m of Q.disponibile(grade)) {
      const gens = Q.generatoare.filter((g) => g.subject === m && g.grades.includes(grade));
      const unice = new Set();
      for (const g of gens) for (let i = 0; i < 1500; i++) {
        const ex = g.generate(grade, Math.random);
        unice.add((ex.visual || '') + ex.prompt + '|' + ex.choices[ex.correctIndex]);
      }
      const minim = 300;
      assert.ok(unice.size >= minim, `clasa ${grade}, ${m}: doar ${unice.size} întrebări diferite`);
    }
});

test('exercițiile „unește coloana A cu coloana B” există la fiecare materie și clasă', () => {
  const { JOCURI_BANCA: B, JOCURI_INTREBARI: Q } = incarca();
  const pot = B.generatoare.filter((g) => g.id.startsWith('pt-'));
  assert.ok(pot.length >= 30, `doar ${pot.length} generatoare de potrivire`);
  for (const grade of [1, 2, 3, 4])
    for (const m of Q.disponibile(grade)) assert.ok(pot.some((g) => g.subject === m && g.grades.includes(grade)), `clasa ${grade}, ${m}: nicio potrivire`);
  for (const g of pot) for (const grade of g.grades) for (let i = 0; i < 100; i++) assert.ok(g.generate(grade, Math.random).potrivire, g.id);
});

test('cu lecțiile alese, jocurile folosesc doar exercițiile acelor lecții', () => {
  const ales = ['2-matematica-tabla-2-5', '2-romana-antonime'];
  const ctx = incarca({ 'jocuri:mod-intrebari': JSON.stringify({ lectii: ales }) });
  const gen = ctx.JOCURI_INTREBARI.pentru(2, ['matematica']);
  const vazute = new Set();
  for (let i = 0; i < 80; i++) {
    const ex = gen.next();
    valid(ex, 'joc');
    assert.ok(ales.includes(ex.lectie), `exercițiu din afara lecțiilor: ${ex.prompt}`);
    vazute.add(ex.lectie);
  }
  assert.strictEqual(vazute.size, 2, 'ambele lecții trebuie să apară');
});

test('întrebările profesorului legate de o lecție apar în jocul cu acea lecție', () => {
  const q = { grade: 3, subject: 'romana', kind: 'alegere', prompt: 'Întrebarea doamnei?', answer: 'da', wrong: ['nu', 'poate'], lesson: '3-romana-verbul', level: 'normal' };
  const ctx = incarca({
    'jocuri:mod-intrebari': JSON.stringify({ lectii: ['3-romana-verbul'], profesor: 'doar' }),
    'jocuri:intrebari-profesor': JSON.stringify({ items: [q] }),
  });
  const gen = ctx.JOCURI_INTREBARI.pentru(3, ['romana']);
  for (let i = 0; i < 10; i++) assert.strictEqual(gen.next().prompt, 'Întrebarea doamnei?');
});

test('fiecare materie din jocuri are lecții din programă, la fiecare clasă', () => {
  const { JOCURI_LECTII: L, JOCURI_INTREBARI: Q } = incarca();
  for (const g of [1, 2, 3, 4])
    for (const m of Q.disponibile(g)) {
      if (g === 3 && ['istorie', 'geografie'].includes(m)) continue; // în programă încep din clasa a IV-a
      const n = L.pentru(g).filter((l) => L.materieJoc(l.subject) === m).length;
      assert.ok(n >= 2, `clasa ${g}, ${m}: doar ${n} lecții`);
    }
  // lecțiile de engleză aleg vocea engleză pentru variantele fără diacritice
  const l = L.gaseste('1-engleza-culorile');
  assert.strictEqual(L.exercitiu(l, Math.random).subject, 'engleza');
});

test('fiecare lecție are destule întrebări diferite (să nu se repete)', () => {
  const { JOCURI_LECTII: L } = incarca();
  let s = 12345;
  const rng = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const putine = [];
  const peMaterie = {};
  for (const l of L.lectii) {
    const diferite = new Set();
    for (let i = 0; i < 1500; i++) { const e = L.exercitiu(l, rng, false); diferite.add((e.visual || '') + e.prompt + '|' + e.choices[e.correctIndex]); }
    // în 1500 de încercări vedem cam 90% din întrebări; pragul real este de 100 pe lecție
    if (diferite.size < 90) putine.push(`${l.id}: ${diferite.size}`);
    peMaterie[l.subject] = (peMaterie[l.subject] || 0) + diferite.size;
  }
  assert.deepStrictEqual(putine, [], 'lecții cu prea puține întrebări');
  for (const [m, n] of Object.entries(peMaterie)) assert.ok(n >= 1000, `${m}: doar ${n} întrebări`);
});

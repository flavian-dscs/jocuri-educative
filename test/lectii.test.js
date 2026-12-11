'use strict';
// Verifică lecțiile din programă (public/games/shared/lectii*.js) și legătura lor cu jocurile. Rulare: npm test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const SHARED = path.join(__dirname, '../public/games/shared');
const FISIERE = ['lectii.js', 'lectii-matematica.js', 'lectii-romana.js', 'lectii-stiinte.js', 'lectii-istorie-geografie.js', 'banca.js', 'banca-romana.js', 'banca-engleza.js', 'banca-stiinte.js', 'banca-societate.js', 'banca-arte.js', 'materii.js', 'intrebari.js'];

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
  for (const c of ex.choices) assert.ok(c !== '' && !/undefined|NaN|null/.test(c), `${eticheta}: variantă ciudată „${c}” la „${ex.prompt}”`);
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

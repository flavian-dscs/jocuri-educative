'use strict';
// Verifică întrebările din public/games/shared/materii.js. Rulare: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadMaterii() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/games/shared/materii.js'), 'utf8'), ctx);
  return ctx.window.JOCURI_MATERII;
}

const M = loadMaterii();

test('fiecare exercițiu are răspunsul corect printre variante, fără repetări', () => {
  for (const g of M.generators) {
    for (const grade of g.grades) {
      for (let i = 0; i < 300; i++) {
        const ex = g.generate(grade, Math.random);
        const where = `${g.id}, clasa ${grade}: ${ex.prompt}`;
        assert.ok(ex.prompt && typeof ex.prompt === 'string', where);
        assert.ok(ex.choices.length >= 2 && ex.choices.length <= 4, `${where} (variante: ${ex.choices.length})`);
        assert.equal(new Set(ex.choices).size, ex.choices.length, `${where} are variante repetate`);
        assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.choices.length, where);
        assert.ok(ex.choices.every((c) => typeof c === 'string' && c.length && c !== 'undefined'), where);
        assert.equal(ex.subject, g.subject, where);
      }
    }
  }
});

test('fiecare materie are destule întrebări diferite la fiecare clasă', () => {
  const prompts = {};
  // matematica și romana au deja multe exerciții în jocul original; aici verificăm materiile noi
  for (const g of M.generators.filter((x) => !['matematica', 'romana'].includes(x.subject))) {
    for (const grade of g.grades) {
      const key = `${g.subject} / clasa ${grade}`;
      prompts[key] ??= new Set();
      for (let i = 0; i < 400; i++) {
        const ex = g.generate(grade, Math.random);
        prompts[key].add((ex.visual || '') + ex.prompt);
      }
    }
  }
  for (const [key, set] of Object.entries(prompts)) {
    assert.ok(set.size >= 12, `${key}: doar ${set.size} întrebări diferite`);
  }
});

test('materiile apar la clasele potrivite', () => {
  const grades = (subject) => [...new Set(M.generators.filter((g) => g.subject === subject).flatMap((g) => g.grades))].sort();
  assert.deepEqual(grades('istorie'), [4]);
  assert.deepEqual(grades('geografie'), [4]);
  assert.deepEqual(grades('civica'), [3, 4]);
  assert.deepEqual(grades('dezvoltare'), [1, 2]);
  for (const s of ['stiinte', 'engleza', 'muzica', 'arte']) assert.deepEqual(grades(s), [1, 2, 3, 4]);
});

test('cardul „Ce exersăm azi?” arată aceleași materii ca jocurile, la fiecare clasă', async () => {
  const fisiere = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra', 'banca', 'banca-romana', 'banca-engleza', 'banca-stiinte', 'banca-societate', 'banca-arte', 'banca-potrivire', 'banca-extracurricular', 'materii', 'intrebari'];
  const ctx = { localStorage: { getItem: () => null, setItem() {} } };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of fisiere) vm.runInContext(fs.readFileSync(path.join(__dirname, `../public/games/shared/${f}.js`), 'utf8'), ctx);
  const sursa = fs.readFileSync(path.join(__dirname, '../public/js/views/lectii-alegere.js'), 'utf8');
  const bloc = sursa.match(/export const MATERII_CLASA = (\{[\s\S]*?\n\});/)[1];
  const MATERII_CLASA = vm.runInNewContext(`(${bloc})`);
  for (const g of [1, 2, 3, 4]) assert.deepEqual([...MATERII_CLASA[g]].sort(), [...ctx.JOCURI_INTREBARI.disponibile(g)].sort(), `clasa ${g}`);
});

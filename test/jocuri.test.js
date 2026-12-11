'use strict';
// Verifică banca comună de întrebări (public/games/shared) și catalogul de jocuri. Rulare: npm test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const GAMES_DIR = path.join(__dirname, '../public/games');

function incarca() {
  const ctx = { console, localStorage: { getItem: () => null, setItem() {} }, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['banca.js', 'banca-romana.js', 'banca-engleza.js', 'banca-stiinte.js', 'banca-societate.js', 'banca-arte.js', 'banca-potrivire.js', 'materii.js', 'intrebari.js']) vm.runInContext(fs.readFileSync(path.join(GAMES_DIR, 'shared', f), 'utf8'), ctx);
  return ctx.JOCURI_INTREBARI;
}

test('banca comună dă întrebări valide la toate materiile, clasele I–IV', () => {
  const Q = incarca();
  for (const grade of [1, 2, 3, 4]) {
    const materii = Q.disponibile(grade);
    assert.ok(materii.includes('matematica') && materii.includes('romana'), `clasa ${grade}`);
    for (const m of materii) {
      const gen = Q.pentru(grade, [m]);
      for (let i = 0; i < 60; i++) {
        const ex = gen.next();
        assert.strictEqual(ex.subject, m);
        assert.ok(ex.prompt && ex.choices.length >= 2, `${m}/${grade}: ${ex.prompt}`);
        assert.ok(ex.correctIndex >= 0 && ex.correctIndex < ex.choices.length, `${m}/${grade}: ${ex.prompt}`);
        assert.strictEqual(new Set(ex.choices).size, ex.choices.length, `variante duplicate: ${ex.prompt}`);
      }
    }
  }
});

test('fiecare joc din catalog are pagina lui și folosește banca comună', () => {
  const { GAMES } = require('../server/games');
  assert.ok(GAMES.length >= 6);
  for (const g of GAMES) {
    const file = path.join(__dirname, '../public', g.url.split('#')[0]);
    assert.ok(fs.existsSync(file), `lipsește ${file}`);
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(html.includes('../shared/materii.js'), `${g.id} nu încarcă materii.js`);
    if (g.family === 'copilarie') {
      assert.ok(html.includes('../shared/intrebari.js') && html.includes('../shared/joc.js'), g.id);
      assert.ok(html.includes(`id: '${g.id}'`), `${g.id}: id diferit în pagină`);
    }
  }
});

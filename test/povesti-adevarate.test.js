'use strict';
// 🇷🇴 Poveștile adevărate de acasă (public/js/adevarate): 6 teme × 10 povești, câte 2 pe clasă (CP … a IV-a),
// cu scene animate valide, întrebări corecte și fără cuvinte nepotrivite pentru copii.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = path.join(__dirname, '..', 'public', 'js', 'adevarate');
const esm = (f) => {
  const m = { exports: {} };
  vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^export default /m, 'module.exports = ').replace(/^export const (\w+) =/gm, 'exports.$1 ='), { module: m, exports: m.exports });
  return m.exports;
};
const TEME = ['istorie', 'geografie', 'agricultura', 'paduri', 'fauna', 'plante'];
const sceneSrc = fs.readFileSync(path.join(dir, 'scene.js'), 'utf8');
const FUNDALURI = [...sceneSrc.match(/const FUNDALURI = \{([\s\S]*?)\n\};/)[1].matchAll(/^ {2}(\w+): \(\)/gm)].map((m) => m[1]);

test('povești adevărate: 10 pe fiecare temă, câte 2 pentru fiecare clasă, id-uri unice', () => {
  const idx = fs.readFileSync(path.join(dir, 'index.js'), 'utf8');
  for (const t of TEME) assert.match(idx, new RegExp(`id: '${t}'`), `tema ${t} lipsește din index`);
  const id = new Set();
  for (const t of TEME) {
    const l = esm(`${t}.js`);
    assert.equal(l.length, 10, `${t}: ${l.length} povești`);
    for (let c = 0; c <= 4; c++) assert.equal(l.filter((x) => x.clasa === c).length, 2, `${t}: clasa ${c}`);
    for (const x of l) {
      assert.match(x.id, /^[\w-]{1,40}$/, x.id);
      assert.ok(!id.has(x.id), `id dublat ${x.id}`);
      id.add(x.id);
    }
  }
  assert.equal(id.size, 60);
});

test('povești adevărate: pagini, scene, întrebări și fapte bine făcute', () => {
  const MIN_PAGINI = [5, 6, 7, 8, 8];
  const MIN_Q = [3, 4, 5, 5, 5];
  const interzise = /\b(sânge|sângel\w*|mort\w*|moarte\w*|omor\w*|ucis\w*|ucid\w*|decapit\w*|sinucid\w*)\b/i;
  for (const t of TEME) for (const x of esm(`${t}.js`)) {
    assert.ok(x.t && x.i && x.fapt, `${x.id}: titlu, icon, fapt`);
    assert.ok(x.p.length >= MIN_PAGINI[x.clasa], `${x.id}: doar ${x.p.length} pagini`);
    assert.ok(x.q.length >= MIN_Q[x.clasa] && x.q.length <= 8, `${x.id}: ${x.q.length} întrebări`);
    for (const [scena, text] of x.p) {
      const fundal = /@(\w+)/.exec(scena)?.[1];
      assert.ok(FUNDALURI.includes(fundal), `${x.id}: fundal necunoscut „${fundal}”`);
      assert.ok(scena.split(/\s+/).filter((s) => !s.startsWith('@')).length >= 1, `${x.id}: scenă fără personaje`);
      // serverul de voce primește propoziții de cel mult ~220 de semne
      for (const prop of text.match(/(?:[^.!?…]|(?<=\d)\.(?=\d))+[.!?…]+[”"]?|(?:[^.!?…]|(?<=\d)\.(?=\d))+$/g)) assert.ok(prop.trim().length <= 220, `${x.id}: propoziție prea lungă`);
      assert.ok(!interzise.test(text), `${x.id}: cuvânt nepotrivit în „${text}”`);
    }
    for (const [q, corect, gresite, pagina] of x.q) {
      const g = gresite.split('|');
      assert.ok(q.endsWith('?'), `${x.id}: „${q}”`);
      assert.equal(g.length, 3, `${x.id}: „${q}” are ${g.length} variante greșite`);
      assert.ok(g.every(Boolean), `${x.id}: variantă goală la „${q}”`);
      assert.equal(new Set([corect, ...g]).size, 4, `${x.id}: variante repetate la „${q}”`);
      assert.ok(pagina >= 1 && pagina <= x.p.length, `${x.id}: pagina ${pagina}`);
    }
    assert.ok(!interzise.test(x.fapt), `${x.id}: fapt`);
  }
});

test('povești adevărate: raftul din aplicația de acasă și scenele animate', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'povesti-familie.js'), 'utf8');
  assert.match(src, /tabBtn\('adevarate', '🇷🇴 Adevărate'\)/);
  assert.match(src, /carte\.adevarata \? scenaAdevarata\(/);
  assert.match(src, /carte\.fapt \?/);
  // cititorul nu taie „2.600 de ani” în două propoziții
  const f = src.match(/function propozitii\(t\) \{[\s\S]*?\n\}/)[0];
  const propozitii = new Function(`${f}; return propozitii;`)();
  assert.deepEqual(propozitii('Acum mai bine de 2.600 de ani, au venit corăbii. Apoi au plecat!'), ['Acum mai bine de 2.600 de ani, au venit corăbii.', 'Apoi au plecat!']);
  const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'familie.html'), 'utf8');
  for (const m of ['dreapta', 'stanga', 'valuri', 'lupta', 'urca', 'sclipeste', 'creste', 'pluteste']) assert.ok(html.includes(`.ad-m-${m}`), `lipsește stilul .ad-m-${m}`);
  assert.match(html, /\.ad-teatru/);
});

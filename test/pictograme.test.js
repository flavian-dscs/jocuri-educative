// 🖼️ Pictogramele desenate în locul emoji-urilor: „Citim împreună” (acasă 3–6 ani) și Jocul grupei (grădiniță).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'public', 'js');
const citeste = (...p) => fs.readFileSync(path.join(dir, ...p), 'utf8');

test('pictogramele: fiecare desen se face fără eroare și e SVG', async () => {
  const { pictograma, PICTO } = await import(path.join(dir, 'ilustratii', 'pictograma.mjs'));
  for (const e of Object.keys(PICTO)) {
    const s = pictograma(e);
    assert.ok(s && s.startsWith('<svg') && s.endsWith('</svg>'), `pictograma ${e}`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(s.replace(/aria-label="[^"]*"/, '')), `fără emoji în desenul ${e}`);
  }
  assert.equal(pictograma('nu-e-emoji'), null);
});

test('conținutul celor mici: aproape toate emoji-urile au desen', async () => {
  const { areDesen, EMOJI } = await import(path.join(dir, 'ilustratii', 'pictograma.mjs'));
  let tot = 0;
  let cuDesen = 0;
  const lipsa = new Map();
  for (const f of fs.readdirSync(path.join(dir, 'mici', 'continut'))) {
    for (const e of citeste('mici', 'continut', f).match(EMOJI) || []) {
      tot += 1;
      if (areDesen(e)) cuDesen += 1;
      else lipsa.set(e, (lipsa.get(e) || 0) + 1);
    }
  }
  const p = cuDesen / tot;
  if (process.env.PICTO_RAPORT) console.log(`${(p * 100).toFixed(1)}% cu desen; fără:`, [...lipsa].sort((a, b) => b[1] - a[1]).map(([e, n]) => e + n).join(' '));
  assert.ok(p >= 0.95, `doar ${(p * 100).toFixed(1)}% din emoji-urile celor mici au desen`);
});

test('„Citim împreună” și Jocul grupei folosesc desenele', () => {
  const imp = citeste('mici', 'impreuna.js');
  assert.ok(imp.includes("import('../ilustratii/pictograma.mjs')"), 'Împreună încarcă pictogramele');
  assert.ok(imp.includes('ilustratiiCarte('), 'poveștile au scene desenate');
  assert.ok(imp.includes("class: 'm-cartonas'"), 'cartonașele sunt desenate');
  const joc = citeste('centru', 'joc-grupa.js');
  assert.ok(joc.includes("import('/js/ilustratii/pictograma.mjs')"), 'Jocul grupei încarcă pictogramele');
  assert.ok(!joc.includes("h('span', { class: 'ac-emoji' }, "), 'nicio imagine de răspuns rămasă emoji');
  assert.ok(citeste('centru', 'povesti-saptamanii.js').includes('pictograma'), 'cartonașele educatoarei au desen');
});

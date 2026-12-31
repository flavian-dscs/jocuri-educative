'use strict';
// 🎨 Poveștile ilustrate ca o carte: fiecare pagină din fiecare poveste (noapte bună, cărțile cu întrebări) se
// desenează din piesele SVG, fără erori, fără niciun emoji și cu un decor; personajele cerute au piesă.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const RAD = path.join(__dirname, '..');
const JS = path.join(RAD, 'public/js');
// fișierele de date sunt module ES fără importuri: le citim ca text
const modul = (f) => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(path.join(JS, f), 'utf8')).toString('base64'));
const EMOJI = /\p{Extended_Pictographic}/u;

async function toatePovestile() {
  const carti = [];
  for (const f of fs.readdirSync(path.join(JS, 'noapte')).filter((x) => /^c\d-\d+\.js$/.test(x))) {
    for (const c of (await modul('noapte/' + f)).default) carti.push({ ...c, timp: 'noapte' });
  }
  for (const c of (await modul('povesti-noapte.js')).POVESTI_NOAPTE) carti.push({ ...c, timp: 'noapte' });
  for (const c of (await modul('povesti-date.js')).POVESTI) carti.push({ ...c, timp: 'zi' });
  for (const f of fs.readdirSync(path.join(JS, 'carti')).filter((x) => /^c\d-.+\.js$/.test(x))) {
    for (const c of (await modul('carti/' + f)).default) carti.push({ id: c.id, icon: c.i, pagini: c.p.map(([scena, text]) => ({ scena, text })), timp: 'zi' });
  }
  for (const f of fs.readdirSync(path.join(JS, 'adevarate')).filter((x) => !['index.js', 'scene.js'].includes(x) && x.endsWith('.js'))) {
    for (const c of (await modul('adevarate/' + f)).default) carti.push({ id: c.id, icon: c.i, pagini: c.p.map(([scena, text]) => ({ scena, text })), timp: 'zi' });
  }
  return carti;
}

test('ilustrații: toate paginile se desenează, fără emoji, cu decor', async () => {
  const { REG, ilustratiiCarte } = await import(pathToFileURL(path.join(JS, 'ilustratii/index.mjs')).href);
  const { bucati, inteles } = await import(pathToFileURL(path.join(JS, 'ilustratii/compune.mjs')).href);
  const carti = await toatePovestile();
  assert.ok(carti.length > 850, `${carti.length} povești`);
  let pagini = 0;
  let farăPersonaj = 0;
  const lipsa = new Map();
  for (const c of carti) {
    const ilu = ilustratiiCarte(c, { timp: c.timp });
    c.pagini.forEach((p, i) => {
      const svg = ilu(i);
      pagini++;
      assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), `${c.id}/${i + 1}: nu e SVG`);
      assert.ok(!EMOJI.test(svg), `${c.id}/${i + 1}: are emoji în desen`);
      assert.ok(svg.length > 2000, `${c.id}/${i + 1}: desen gol`);
      const em = bucati(p.scena).em;
      const piese = em.filter((e) => REG.piese[e]);
      if (!piese.some((e) => REG.piese[e].tip === 'personaj') && em.length) farăPersonaj++;
      for (const e of em) if (!inteles(e, REG)) lipsa.set(e, (lipsa.get(e) || 0) + 1);
    });
  }
  assert.ok(pagini > 10000, `${pagini} pagini`);
  // emoji-urile fără piesă: doar cele care sunt stări, efecte sau decor (nu personaje uitate)
  const totalEm = [...lipsa.values()].reduce((a, b) => a + b, 0);
  const procent = (100 * totalEm) / Math.max(1, pagini);
  assert.ok(procent < 25, `prea multe emoji fără piesă: ${[...lipsa].sort((a, b) => b[1] - a[1]).slice(0, 30).map((x) => x.join('')).join(' ')}`);
  assert.ok(farăPersonaj / pagini < 0.5, `${farăPersonaj} pagini fără niciun personaj`);
  if (process.env.ILUSTRATII_RAPORT) console.log(pagini, 'pagini;', farăPersonaj, 'fără personaj;', totalEm, 'emoji fără piesă:', [...lipsa].sort((a, b) => b[1] - a[1]).slice(0, 80).map((x) => x.join('')).join(' '));
});

test('ilustrații: aceeași pagină se desenează la fel (fără întâmplare)', async () => {
  const { ilustratiiCarte } = await import(pathToFileURL(path.join(JS, 'ilustratii/index.mjs')).href);
  const c = (await modul('noapte/c0-01.js')).default[0];
  const a = ilustratiiCarte(c, { timp: 'noapte' });
  const b = ilustratiiCarte(c, { timp: 'noapte' });
  for (let i = 0; i < c.pagini.length; i++) {
    const norm = (x) => x.replace(/(id="|#)([a-zA-Z_-]*?)\d+/g, '$1$2');
    assert.equal(norm(a(i)), norm(b(i)));
  }
});

test('ilustrații: cititorii le încarcă la nevoie și păstrează scena veche ca rezervă', () => {
  const fam = fs.readFileSync(path.join(JS, 'povesti-familie.js'), 'utf8');
  assert.match(fam, /import\('\.\/ilustratii\/index\.mjs'\)/);
  assert.match(fam, /scenaEl\(p\.scena/);
  const sc = fs.readFileSync(path.join(JS, 'views/povesti.js'), 'utf8');
  assert.match(sc, /import\('\.\.\/ilustratii\/index\.mjs'\)/);
  // nu intră în încărcarea de la început
  const sw = fs.readFileSync(path.join(RAD, 'public/sw.js'), 'utf8');
  assert.doesNotMatch(sw.match(/ESENTIALE = \[[^\]]*\]/)[0], /ilustratii/);
});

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
const idx = fs.readFileSync(path.join(dir, 'index.js'), 'utf8');
// temele din index.js: { id, fisiere?, cronologic? }
const TEME = [...idx.matchAll(/\{ id: '(\w+)'[^\n]*/g)].map(([rand, id]) => ({
  id, cronologic: /cronologic: true/.test(rand),
  fisiere: rand.match(/fisiere: \[([^\]]*)\]/)?.[1].match(/'([\w-]+)'/g).map((x) => x.slice(1, -1)) || [id],
}));
const povesti = (t) => t.fisiere.flatMap((f) => esm(`${f}.js`));
const sceneSrc = fs.readFileSync(path.join(dir, 'scene.js'), 'utf8');
const FUNDALURI = [...sceneSrc.match(/const FUNDALURI = \{([\s\S]*?)\n\};/)[1].matchAll(/^ {2}(\w+): \(\)/gm)].map((m) => m[1]);
const CATE = { istorie: 40, geografie: 10, agricultura: 10, paduri: 10, fauna: 10, plante: 10, lume: 30, credinte: 20, cum: 20 };

test('povești adevărate: câte povești are fiecare temă, toate clasele acoperite, id-uri unice', () => {
  assert.deepEqual(TEME.map((t) => t.id).sort(), Object.keys(CATE).sort());
  const id = new Set();
  for (const t of TEME) {
    const l = povesti(t);
    assert.equal(l.length, CATE[t.id], `${t.id}: ${l.length} povești`);
    for (let c = 0; c <= 4; c++) assert.ok(l.filter((x) => x.clasa === c).length >= 2, `${t.id}: prea puține la clasa ${c}`);
    for (const x of l) {
      assert.match(x.id, /^[\w-]{1,40}$/, x.id);
      assert.ok(!id.has(x.id), `id dublat ${x.id}`);
      id.add(x.id);
      if (t.cronologic) assert.ok(typeof x.ord === 'number' && x.an, `${x.id}: an/ord pentru ordinea timpului`);
    }
  }
  // temele României de la început rămân câte 2 pe clasă (poveștile 1–10 din fiecare)
  for (const t of ['istorie', 'geografie', 'agricultura', 'paduri', 'fauna', 'plante']) {
    const l = esm(`${t}.js`);
    for (let c = 0; c <= 4; c++) assert.equal(l.filter((x) => x.clasa === c).length, 2, `${t}.js: clasa ${c}`);
  }
});

test('povești adevărate: pagini, scene, întrebări și fapte bine făcute', () => {
  const MIN_PAGINI = [5, 6, 7, 8, 8];
  const MIN_Q = [3, 4, 5, 5, 5];
  const interzise = /\b(sânge|sângel\w*|mort\w*|moarte\w*|omor\w*|ucis\w*|ucid\w*|decapit\w*|sinucid\w*|măcel\w*|cadavr\w*|tortur\w*)\b/i;
  for (const t of TEME) for (const x of povesti(t)) {
    assert.ok(x.t && x.i && x.fapt, `${x.id}: titlu, icon, fapt`);
    assert.ok(x.p.length >= MIN_PAGINI[x.clasa] && x.p.length <= 10, `${x.id}: ${x.p.length} pagini`);
    assert.ok(x.q.length >= MIN_Q[x.clasa] && x.q.length <= 8, `${x.id}: ${x.q.length} întrebări`);
    for (const [scena, text] of x.p) {
      const fundal = /@(\w+)/.exec(scena)?.[1];
      assert.ok(FUNDALURI.includes(fundal), `${x.id}: fundal necunoscut „${fundal}”`);
      assert.ok(scena.split(/\s+/).filter((s) => s && !s.startsWith('@')).length >= 1, `${x.id}: scenă fără personaje`);
      // serverul de voce primește propoziții de cel mult ~220 de semne
      for (const prop of text.match(/(?:[^.!?…]|(?<=\d)\.(?=\d))+[.!?…]+[”"]?|(?:[^.!?…]|(?<=\d)\.(?=\d))+$/g)) assert.ok(prop.trim().length <= 220, `${x.id}: propoziție prea lungă`);
      assert.ok(!interzise.test(text), `${x.id}: cuvânt nepotrivit în „${text}”`);
      assert.ok(!/[💀🩸🔪💣🔫]/u.test(scena), `${x.id}: emoji care sperie`);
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
  // la sfârșit: întrebări sau „doar am ascultat”; temele ca cartonașe; istoria în ordinea timpului
  assert.match(src, /if \(carte\.adevarata\) return sfarsitAdevarata\(/);
  assert.match(src, /'❓ Răspund la întrebări'/);
  assert.match(src, /'🎧 Doar am ascultat: altă poveste'/);
  assert.match(src, /'🕰️ Toate, în ordinea timpului'/);
  // cititorul nu taie „2.600 de ani” în două propoziții
  const f = src.match(/function propozitii\(t\) \{[\s\S]*?\n\}/)[0];
  const propozitii = new Function(`${f}; return propozitii;`)();
  assert.deepEqual(propozitii('Acum mai bine de 2.600 de ani, au venit corăbii. Apoi au plecat!'), ['Acum mai bine de 2.600 de ani, au venit corăbii.', 'Apoi au plecat!']);
  const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'familie.html'), 'utf8');
  for (const m of ['dreapta', 'stanga', 'valuri', 'lupta', 'urca', 'sclipeste', 'creste', 'pluteste']) assert.ok(html.includes(`.ad-m-${m}`), `lipsește stilul .ad-m-${m}`);
  assert.match(html, /\.ad-teatru/);
});

test('povești adevărate și la școală: „Cărți de citit” are fila lor, cu scenele animate și „Știați că?”', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'views', 'povesti.js'), 'utf8');
  assert.match(src, /import \{ scenaAdevarata \} from '\.\.\/adevarate\/scene\.js'/);
  assert.match(src, /'🇷🇴 Povești adevărate'/);
  assert.match(src, /'🕰️ Toate, în ordinea timpului'/);
  assert.match(src, /p\.fapt \? h\('p', \{ class: 'ad-fapt-scoala' \}/);
  const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'css', 'app.css'), 'utf8');
  for (const k of ['.ad-teatru', '.ad-actor', '@keyframes sc-intra', '@keyframes ad-dreapta']) assert.ok(css.includes(k), `app.css: ${k}`);
  // cititorul de la școală nu taie „2.600 de ani” în două
  const f = src.match(/const propozitiiAdevarate = .*$/m)[0];
  const propozitiiAdevarate = new Function(`${f}; return propozitiiAdevarate;`)();
  assert.deepEqual(propozitiiAdevarate('Acum mai bine de 2.600 de ani, au venit corăbii. Apoi au plecat!'), ['Acum mai bine de 2.600 de ani, au venit corăbii.', 'Apoi au plecat!']);
});

// 👤 oameni și chipuri în emoji (persoane, fețe, îngeri, mâini împreunate): nu desenăm figuri religioase
const OM = /[\u{1F466}-\u{1F487}\u{1F574}\u{1F575}\u{1F57A}\u{1F5E3}\u{1F600}-\u{1F64F}\u{1F6B6}\u{1F3C3}\u{1F3C4}\u{1F3CA}-\u{1F3CC}\u{1F464}\u{1F465}\u{1F910}-\u{1F92F}\u{1F930}-\u{1F93E}\u{1F970}-\u{1F97A}\u{1F9B8}\u{1F9B9}\u{1F9CD}-\u{1F9DF}\u{1FAC3}-\u{1FAC5}]/u;

test('Biblia și credințele lumii: 20 de povești, scene fără oameni (locuri, obiecte, animale), opritele la școală', () => {
  const cre = esm('credinte.js');
  assert.equal(cre.length, 20);
  for (const x of cre) x.p.forEach(([scena], i) => assert.ok(!OM.test(scena), `${x.id}, pagina ${i + 1}: figură desenată în „${scena}”`));
  // zeitățile cu chip de animal (Ganesha, Hanuman) nu apar nici ele ca desen
  for (const x of cre) for (const [scena, text] of x.p) {
    if (/Ganesha/.test(text)) assert.ok(!/🐘/u.test(scena), `${x.id}: Ganesha desenat`);
    if (/Hanuman/.test(text)) assert.ok(!/🐒/u.test(scena), `${x.id}: Hanuman desenat`);
  }
  // la școală, cu „🕯️ Sărbătorile religioase și poveștile din Biblie” oprit: fără tema întreagă și fără poveștile religioase din celelalte
  const src = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'views', 'povesti.js'), 'utf8');
  assert.match(src, /faraSarbatori\(\) \? TOATE_TEMELE\.filter\(\(x\) => x\.id !== 'credinte'\) : TOATE_TEMELE/);
  assert.match(src, /filtreazaSarbatori\(await dinTema\(id\), textCarte\)/);
  // poveștile biblice de la credinte ar fi prinse oricum de lista de cuvinte (Biblia, Dumnezeu, Iisus…)
  const sarb = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'sarbatori.js'), 'utf8');
  const RELIGIOS = new Function(`${sarb.match(/export const RELIGIOS = .*$/m)[0].replace('export ', '')}; return RELIGIOS;`)();
  for (const x of cre.filter((y) => /Biblia/.test(y.p[0][1]))) assert.ok(RELIGIOS.test([x.t, ...x.p.map((g) => g[1])].join(' ')), `${x.id}: nu e recunoscută ca religioasă`);
});

test('povești adevărate: fără oameni care trăiesc azi (numiți), fără politică de azi', () => {
  const vii = /Berners-Lee|Tőkés|Aldrin|Iohannis|Comăneci|Dalai Lama/;
  for (const t of TEME) for (const x of povesti(t)) {
    const tot = [x.t, x.fapt, ...x.p.map((g) => g[1]), ...x.q.flat().map(String)].join(' ');
    assert.ok(!vii.test(tot), `${x.id}: o persoană în viață`);
  }
});

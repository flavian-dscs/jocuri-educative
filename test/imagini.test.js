// Imaginile din aplicație: nicio cale spre un fișier care nu există (altfel apare „X”-ul de imagine ruptă),
// fiecare mascotă are ambele poze, iar Kooli apare mereu cu poza lui, niciodată cu fața de robot 🤖.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.join(__dirname, '..', 'public');
const EXT = 'webp|png|svg|gif|jpe?g|ico|avif';
const exista = (cale) => fs.existsSync(path.join(PUBLIC, cale.replace(/^\//, '').split(/[?#]/)[0]));
const citeste = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');

/** Fișierele de interfață: tot JS-ul, jocurile, paginile HTML și CSS-ul. */
function fisiere(dosar = '', toate = []) {
  for (const f of fs.readdirSync(path.join(PUBLIC, dosar), { withFileTypes: true })) {
    const rel = path.posix.join(dosar, f.name);
    if (f.isDirectory()) {
      if (!dosar && !['js', 'games', 'css'].includes(f.name)) continue;
      fisiere(rel, toate);
    } else if (/\.(m?js|html|css)$/.test(f.name) && (dosar || f.name.endsWith('.html'))) toate.push(rel);
  }
  return toate;
}
const FISIERE = fisiere();

// ---------------------------------------------------------------- mascotele
const MASCOTE_JS = citeste('js/mascote.js');
const bloc = (nume) => MASCOTE_JS.slice(MASCOTE_JS.indexOf(`export const ${nume} = {`), MASCOTE_JS.indexOf('};', MASCOTE_JS.indexOf(`export const ${nume} = {`)));
const MASCOTE = new Set([
  ...[...bloc('MASCOTA').matchAll(/:\s*'([a-z]+)'/g)].map((m) => m[1]),
  ...[...bloc('NUME_MASCOTA').matchAll(/([a-z]+):\s*'/g)].map((m) => m[1]),
  'kooli', 'koolif',
]);
const EMOTII = JSON.parse(citeste('img/mascote/emotii/emotii.json'));

test('fiecare mascotă are pozele -192.webp și -512.webp', () => {
  assert.ok(MASCOTE.size > 15, `lista mascotelor pare goală (${MASCOTE.size})`);
  // și cele cerute din lecții (mascota: 'x') sau direct din cod (imgMascota('poni'), srcMascota('sclipi')…)
  const folosite = new Set(MASCOTE);
  for (const f of FISIERE) {
    const t = citeste(f);
    for (const m of t.matchAll(/\bmascota:\s*'([a-z]+)'/g)) folosite.add(m[1]);
    for (const m of t.matchAll(/\b(?:imgMascota|srcMascota|imgEmotie|puneEmotie|arataEmotie|preincarca)\('([a-z]+)'/g)) folosite.add(m[1]);
  }
  for (const n of folosite) {
    for (const px of [192, 512]) assert.ok(exista(`/img/mascote/${n}-${px}.webp`), `lipsește /img/mascote/${n}-${px}.webp`);
  }
});

test('emoțiile din emotii.json au fișierele lor', () => {
  for (const [nume, stari] of Object.entries(EMOTII)) {
    for (const s of stari) assert.ok(exista(`/img/mascote/emotii/${nume}-${s}.webp`), `lipsește emotii/${nume}-${s}.webp`);
  }
});

// ---------------------------------------------------------------- căile de imagini din cod
// căile construite cu variabile: fiecare tip știut e verificat cu toate valorile lui; un tip nou face testul să pice,
// ca să i se adauge verificarea aici
function caiDinamice(cale) {
  const dupaImg = cale.slice(cale.indexOf('/img/'));
  if (!dupaImg.includes('${')) return [dupaImg]; // ${origine}/img/… : restul e fix
  if (/^\/img\/mascote\/emotii\/\$\{[^}]+\}-\$\{[^}]+\}\.webp$/.test(dupaImg)) {
    return Object.entries(EMOTII).flatMap(([n, st]) => st.map((s) => `/img/mascote/emotii/${n}-${s}.webp`));
  }
  if (/^\/img\/mascote\/\$\{/.test(dupaImg)) return [...MASCOTE].flatMap((n) => [`/img/mascote/${n}-192.webp`, `/img/mascote/${n}-512.webp`]);
  // muzeul cere doar ilustrațiile din public/img/muzeu/imagini.json (celelalte exponate au emoji)
  const imaginiMuzeu = () => JSON.parse(citeste('img/muzeu/imagini.json'));
  // și miniatura fiecăruia, din <sala>/mic/
  if (dupaImg === '/img/muzeu/dinozauri/${sp.id}.webp' || dupaImg === '/img/muzeu/dinozauri/mic/${sp.id}.webp') {
    const are = new Set(imaginiMuzeu().dinozauri || []);
    const mic = dupaImg.includes('/mic/') ? 'mic/' : '';
    return JSON.parse(citeste('js/dinozauri/specii.json')).specii.filter((s) => are.has(s.id)).map((s) => `/img/muzeu/dinozauri/${mic}${s.id}.webp`);
  }
  if (dupaImg === '/img/muzeu/${id}/${x.id}.webp' || dupaImg === '/img/muzeu/${id}/mic/${x.id}.webp') {
    const mic = dupaImg.includes('/mic/') ? 'mic/' : '';
    const im = imaginiMuzeu();
    return fs.readdirSync(path.join(PUBLIC, 'js/muzeu')).filter((f) => f.endsWith('.json')).flatMap((f) => {
      const sala = f.replace('.json', '');
      const are = new Set(im[sala] || []);
      return JSON.parse(citeste(`js/muzeu/${f}`)).exponate.filter((x) => are.has(x.id)).map((x) => `/img/muzeu/${sala}/${mic}${x.id}.webp`);
    });
  }
  if (dupaImg.startsWith('/img/povesti/dragoni/${')) {
    const sursa = citeste('js/povesti-familie.js');
    const harta = sursa.match(/const SUNET_DRAGON = (\{[^}]*\})/)[1];
    return [...harta.matchAll(/:\s*'([a-z-]+)'/g)].map((m) => `/img/povesti/dragoni/${m[1]}.webp`);
  }
  return null;
}

test('nicio imagine din cod nu trimite la un fișier care lipsește', () => {
  const lipsa = [];
  const necunoscute = [];
  let verificate = 0;
  // căile absolute spre fișiere de imagine din /img, /games, /css, /js (în ghilimele, backtick sau url(…))
  const RE = new RegExp(`(?:^|[\\s'"\`(=])((?:\\$\\{[^}]+\\})?\\/(?:img|games|css|js)\\/[^'"\`()<>\\s,;]*?\\.(?:${EXT}))(?=[?#'"\`)\\s,;]|$)`, 'gm');
  for (const f of FISIERE) {
    const t = citeste(f);
    for (const m of t.matchAll(RE)) {
      const cale = m[1];
      const linie = t.slice(0, m.index).split('\n').length;
      const cai = cale.includes('${') ? caiDinamice(cale) : [cale];
      if (!cai) {
        necunoscute.push(`${f}:${linie} ${cale}`);
        continue;
      }
      for (const c of cai) {
        verificate++;
        if (!exista(c)) lipsa.push(`${f}:${linie} ${c}`);
      }
    }
  }
  assert.ok(verificate > 300, `prea puține căi găsite (${verificate}): s-a stricat căutarea?`);
  assert.deepEqual(lipsa, [], `imagini care lipsesc:\n${lipsa.join('\n')}`);
  assert.deepEqual(necunoscute, [], `căi de imagini construite cu variabile, fără verificare în test/imagini.test.js:\n${necunoscute.join('\n')}`);
});

test('emoji-urile de rezervă (Twemoji) au toate fișierul lor', () => {
  const t = citeste('js/emoji-rezerva.js');
  const cod = JSON.parse(t.match(/const COD = (\{.*?\});/)[1]);
  for (const [e, c] of Object.entries(cod)) assert.ok(exista(`/img/emoji/${c}.svg`), `lipsește /img/emoji/${c}.svg (${e})`);
  // rezerva pentru o poză de mascotă care nu se încarcă e tot poza lui Kooli (care există)
  const kooli = t.match(/const KOOLI = '([^']+)'/)?.[1];
  assert.ok(kooli && /\/img\/mascote\/kooli-/.test(kooli) && exista(kooli), 'rezerva pentru Kooli trebuie să fie poza lui');
});

// ---------------------------------------------------------------- Kooli, niciodată 🤖
// 🤖 apare legitim în conținut (roboți în lecții, povești, cărți, jocul cu robotul din Atelierul de Logică);
// dar nu ține niciodată locul lui Kooli: nu pe aceeași linie cu Kooli sau cu adversarul-bot (care e Kooli).
test('Kooli apare cu poza lui, nu cu fața de robot 🤖', () => {
  const gresit = [];
  for (const f of FISIERE) {
    const linii = citeste(f).split('\n');
    linii.forEach((l, i) => {
      if (!l.includes('🤖')) return;
      const cod = l.replace(/^\s*(\/\/|\*|\/\*).*$/, '').replace(/\s\/\/\s.*$/, ''); // fără comentarii
      if (/kooli/i.test(cod) || /\.bot\b|\bbot\s*\?|esteBot\(/.test(cod)) gresit.push(`${f}:${i + 1}: ${l.trim().slice(0, 140)}`);
    });
  }
  // fișierele interfeței lui Kooli și ale ecranelor de acasă: deloc 🤖 (nici în comentarii, nici în CSS)
  for (const f of ['familie.html', 'js/familie.js', 'js/povesti-familie.js', 'js/kooli.js', 'js/asistent.js', 'js/mascote.js', 'js/emotii.js', 'js/avatar.js', 'js/emoji-rezerva.js', 'js/benzi-cititor.js']) {
    citeste(f).split('\n').forEach((l, i) => l.includes('🤖') && gresit.push(`${f}:${i + 1}: ${l.trim().slice(0, 140)}`));
  }
  assert.deepEqual([...new Set(gresit)], [], `🤖 în locul lui Kooli:\n${[...new Set(gresit)].join('\n')}`);
});

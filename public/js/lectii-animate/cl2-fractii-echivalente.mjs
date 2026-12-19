// Matematică și explorarea mediului, clasa a II-a: Fracții egale (echivalente): o jumătate = două sferturi; întregul din jumătăți și sferturi. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-fractii-echivalente', titlu: 'Fracții egale: o jumătate = două sferturi', icon: '🍫', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-fractii-echivalente'] };
export const CAPITOLE = ['Pornim', 'Aceeași bucată', 'Întregul', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${corp}</svg>`)}`;
// o pizza (cerc) tăiată în `n` felii egale, din care `col` sunt colorate (începând de sus, în sensul acelor de ceas)
const pizza = (n, col) => svg(Array.from({ length: n }, (_, i) => {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const p = (a) => `${(60 + 52 * Math.cos(a)).toFixed(1)},${(60 + 52 * Math.sin(a)).toFixed(1)}`;
  return `<path d="M60,60 L${p(a0)} A52,52 0 0 1 ${p(a1)} Z" fill="${i < col ? '#f97316' : '#fef3c7'}" stroke="#7c2d12" stroke-width="2.5"/>`;
}).join(''), 120, 120);
const fr = (n, col, x = 312, y = 130, m = 180, alt = {}) => ({ k: `p${x}`, img: pizza(n, col), x, y, m, ...alt });
const scris = (w, x = 312) => ({ k: `s${x}`, w, box: true, bg: '#fde68a', m: 32, x, y: 290 });
// o ciocolată ruptă în `n` bucăți egale, din care primele `col` sunt colorate
const bara = (n, col) => svg(Array.from({ length: n }, (_, i) => `<rect x="${(6 + (i * 188) / n).toFixed(1)}" y="6" width="${(188 / n).toFixed(1)}" height="88" rx="4" fill="${i < col ? '#f97316' : '#92400e'}" stroke="#fef3c7" stroke-width="3"/>`).join(''), 200, 100);
const ciocolata = (k, n, col, y, l) => ({ k, img: bara(n, col), x: 230, y, m: 280, h: 120, l });
// `n` obiecte în `g` grupe egale, fiecare într-o ramă; grupele din `lum` pulsează
const RAMA = svg('<rect x="3" y="3" width="94" height="94" rx="14" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>', 100, 100);
const grupe = (n, g, e, lum = [], y = 120) => Array.from({ length: g }, (_, i) => {
  const cate = n / g, col = cate > 4 ? 3 : 2, randuri = Math.ceil(cate / col), cx = Math.round((624 * (i + 1)) / (g + 1));
  return [{ k: `g${i}`, img: RAMA, x: cx, y, m: col * 46 + 26, h: randuri * 46 + 26 },
    ...Array.from({ length: cate }, (_, j) => ({ k: `o${i * cate + j}`, e, m: 38, x: Math.round(cx + ((j % col) - (col - 1) / 2) * 46), y: Math.round(y + (Math.floor(j / col) - (randuri - 1) / 2) * 46), lumina: lum.includes(i) }))];
}).flat();

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim că aceeași bucată de pizza poate avea două nume.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am mâncat o jumătate de pizza, iar prietenul meu două sferturi. Cine a mâncat mai mult?', s: { obiecte: [fr(2, 1, 170), fr(4, 2, 454), scris('1/2', 170), scris('2/4', 454)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să le comparăm! Partea colorată este la fel de mare la amândouă. Ați mâncat la fel de mult!', s: { obiecte: [fr(2, 1, 170, 130, 180, { lumina: true }), fr(4, 2, 454, 130, 180, { lumina: true }), scris('1/2', 170), scris('2/4', 454)] } },
  { c: 'B', poza: 'arata', t: 'Spunem că o jumătate este egală cu două sferturi. Pe tablă scriem: unu supra doi egal doi supra patru.', s: { obiecte: [fr(2, 1, 170), fr(4, 2, 454)], creta: ['!1/2 = 2/4'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'La fel e și cu ciocolata. O rupem în două: avem jumătăți. Apoi rupem fiecare jumătate în două: avem sferturi. Într-o jumătate încap două sferturi.', s: { obiecte: [ciocolata('c1', 2, 1, 90, 'jumătăți'), ciocolata('c2', 4, 2, 260, 'sferturi'), { k: 'e1', w: '1/2', box: true, bg: '#fde68a', m: 32, x: 500, y: 90 }, { k: 'e2', w: '2/4', box: true, bg: '#fde68a', m: 32, x: 500, y: 260 }], creta: [] } },
  { c: 'B', q: { text: 'Câte sferturi sunt într-o jumătate?', var: [2, 4, 1], corect: 2, bine: 'Bravo! O jumătate este cât două sferturi.', rau: 'Uită-te la ciocolată: sub jumătatea colorată sunt două sferturi colorate.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă luăm toate bucățile, avem întregul. Două jumătăți fac un întreg. Patru sferturi fac și ele un întreg.', s: { obiecte: [fr(2, 2, 170), fr(4, 4, 454)], creta: ['2/2 = 1 întreg', '4/4 = 1 întreg'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ai mâncat 3 sferturi. Cât a mai rămas?', rostit: 'Pizza are patru sferturi. Ai mâncat trei sferturi. Cât a mai rămas?', var: ['un sfert', 'o jumătate', 'nimic'], corect: 'un sfert', bine: 'Corect! Din patru sferturi am mâncat trei, deci a rămas un sfert.', rau: 'Pizza are patru sferturi. Dacă mâncăm trei, rămâne unul: un sfert.' }, s: { obiecte: [fr(4, 3, 312, 150, 210)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am mâncat un sfert. Cât mai trebuie să mănânc ca să am o jumătate?', s: { obiecte: [fr(2, 1, 170), fr(4, 1, 454), scris('1/2', 170), scris('1/4', 454)] } },
  { c: 'B', q: { text: 'Ai mâncat un sfert. Cât mai trebuie ca să fie o jumătate?', rostit: 'Ai mâncat un sfert. Cât mai trebuie să mănânci ca să fie o jumătate?', var: ['încă un sfert', 'încă o jumătate', 'nimic'], corect: 'încă un sfert', bine: 'Bravo! O jumătate înseamnă două sferturi: un sfert și încă un sfert.', rau: 'O jumătate e cât două sferturi. Ai un sfert, deci îți mai trebuie încă un sfert.' } },
  { cap: 3, c: 'B', q: { text: 'Ce fracție este egală cu 1/2?', rostit: 'Ce fracție este egală cu o jumătate?', var: ['2/4', '1/4', '4/4'], corect: '2/4', bine: 'Perfect! O jumătate este egală cu două sferturi.', rau: 'Jumătatea acoperă exact două sferturi: unu supra doi egal doi supra patru.' }, s: { obiecte: [fr(2, 1, 312, 150, 210)] } },
  { c: 'B', poza: 'arata', t: 'Merge și cu numerele. Jumătate din opt mere înseamnă patru mere. Două sferturi din opt mere înseamnă două grupe de câte două mere: tot patru!', s: { obiecte: grupe(8, 4, '🍎', [0, 1]), creta: ['jumătate din 8 = 4', 'două sferturi din 8 = 2 + 2 = 4'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce e mai mult: 1/2 sau 2/4 din 8 mere?', rostit: 'Ce este mai mult: o jumătate sau două sferturi din opt mere?', var: ['sunt la fel', 'o jumătate', 'două sferturi'], corect: 'sunt la fel', bine: 'Corect! Și una, și cealaltă înseamnă patru mere.', rau: 'Jumătate din opt sunt patru mere, iar două sferturi din opt sunt tot patru mere. Sunt la fel.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aceeași bucată are două nume: o jumătate sau două sferturi.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fracții diferite pot arăta aceeași parte dintr-un întreg.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții egale', randuri: ['O jumătate este cât două sferturi.', 'Două jumătăți fac un întreg.', 'Patru sferturi fac un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'O jumătate este cât două sferturi. Două jumătăți sau patru sferturi fac un întreg.' });
  return [
    e('O jumătate este egală cu…', 'O jumătate este egală cu câte sferturi?', 'două sferturi', ['un sfert', 'trei sferturi']),
    e('1/2 = ?/4', 'Unu supra doi egal ce număr supra patru?', 2, [1, 4]),
    e('Câte jumătăți fac un întreg?', null, 2, [1, 4]),
    e('4/4 înseamnă…', 'Ce înseamnă patru sferturi?', 'un întreg', ['o jumătate', 'un sfert']),
    e('🍕 Ai 2 sferturi și mai primești 2 sferturi. Cât ai?', 'Ai două sferturi de pizza și mai primești două sferturi. Cât ai acum?', 'o pizza întreagă', ['o jumătate', 'trei sferturi']),
    e('Două sferturi din 8 = ?', 'Cât sunt două sferturi din opt?', 4, [2, 6]),
  ];
}

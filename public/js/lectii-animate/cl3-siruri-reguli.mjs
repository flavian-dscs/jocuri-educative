// Matematică, clasa a III-a: Șiruri de numere și modele repetitive (pași mari, în sus și în jos; dublarea; doi pași care se repetă; diferențe care cresc; ce element stă pe un anumit loc). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-siruri-reguli', titlu: 'Șiruri de numere: găsim regula ascunsă', icon: '🔍', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-siruri-reguli'] };
export const CAPITOLE = ['Pornim', 'Pași mari', 'Reguli ascunse', 'Modele', 'Regula'];

// un șir de numere pe cartonașe, la distanțe egale; `dif` = ce scriem între doi vecini (de exemplu „+25”); `lum` = pozițiile luminate
const sir = (numere, { dif = [], y = 150, lum = [] } = {}) => {
  const x = (i) => Math.round((624 * (i + 1)) / (numere.length + 1));
  const m = numere.length > 6 ? 30 : 36;
  return [
    ...numere.map((n, i) => ({ k: `n${i}`, w: String(n), box: true, bg: n === '?' ? '#fde68a' : '#fffbea', m, x: x(i), y, lumina: n === '?' || lum.includes(i) })),
    ...dif.map((d, i) => ({ k: `d${i}`, w: d, m: 22, c: '#86efac', x: Math.round((x(i) + x(i + 1)) / 2), y: y - 62 })),
  ];
};
// modelul cerc roșu, pătrat albastru, pătrat albastru, repetat; `lum` = locurile luminate; `ultim` = ce stă pe ultimul loc
const FORME = ['🔴', '🟦', '🟦'];
const model = (cate, { lum = [], ultim = null } = {}) => Array.from({ length: cate }, (_, i) => ({ k: `f${i}`, e: i === cate - 1 && ultim ? ultim : FORME[i % 3], l: String(i + 1), m: 40, x: 38 + i * 61, y: 150, lumina: lum.includes(i + 1) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi de șiruri. Descoperim reguli mai bine ascunse decât în clasa întâi.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja șirurile din doi în doi și din zece în zece. Ce poate fi mai greu de atât?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pașii pot fi mari. Uite: o sută douăzeci, o sută patruzeci și cinci, o sută șaptezeci. Calculăm diferența dintre doi vecini și vedem că fiecare număr crește cu douăzeci și cinci.', s: { obiecte: sir([120, 145, 170], { dif: ['+25', '+25'] }) } },
  { c: 'B', q: { text: '120, 145, 170, ?', rostit: 'O sută douăzeci, o sută patruzeci și cinci, o sută șaptezeci. Ce număr urmează?', var: [195, 190, 180], corect: 195, bine: 'Bravo! O sută șaptezeci plus douăzeci și cinci egal o sută nouăzeci și cinci.', rau: 'Fiecare număr crește cu douăzeci și cinci. O sută șaptezeci plus douăzeci și cinci fac o sută nouăzeci și cinci.' }, s: { obiecte: sir([120, 145, 170, '?'], { dif: ['+25', '+25', '+25'] }) } },
  { c: 'B', q: { text: '1000, 1250, 1500, ?', rostit: 'O mie, o mie două sute cincizeci, o mie cinci sute. Ce număr urmează?', var: [1750, 1550, 2000], corect: 1750, bine: 'Corect! Pasul este de două sute cincizeci: o mie cinci sute plus două sute cincizeci egal o mie șapte sute cincizeci.', rau: 'Diferența dintre vecini este două sute cincizeci. O mie cinci sute plus două sute cincizeci fac o mie șapte sute cincizeci.' }, s: { obiecte: sir([1000, 1250, 1500, '?']) } },
  { c: 'B', poza: 'arata', t: 'Un șir poate și să scadă cu pași mari: trei mii șase sute, trei mii trei sute, trei mii, două mii șapte sute. Aici scădem de fiecare dată trei sute.', s: { obiecte: sir([3600, 3300, 3000, 2700], { dif: ['−300', '−300', '−300'] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori pasul nu rămâne același. În șirul trei, șase, doisprezece, douăzeci și patru, fiecare număr se dublează, adică îl înmulțim cu doi.', s: { obiecte: sir([3, 6, 12, 24], { dif: ['× 2', '× 2', '× 2'] }) } },
  { c: 'B', q: { text: '3, 6, 12, 24, ?', rostit: 'Trei, șase, doisprezece, douăzeci și patru. Ce număr urmează?', var: [48, 30, 36], corect: 48, bine: 'Bravo! Douăzeci și patru ori doi fac patruzeci și opt.', rau: 'Fiecare număr este dublul celui dinainte. Dublul lui douăzeci și patru este patruzeci și opt.' }, s: { obiecte: sir([3, 6, 12, 24, '?'], { dif: ['× 2', '× 2', '× 2', '?'] }) } },
  { c: 'B', poza: 'arata', t: 'Alt șir ascuns: unu, patru, trei, șase, cinci, opt. Aici regula are doi pași care se repetă: adunăm trei, apoi scădem unu.', s: { obiecte: sir([1, 4, 3, 6, 5, 8], { dif: ['+3', '−1', '+3', '−1', '+3'] }) } },
  { c: 'B', q: { text: '1, 4, 3, 6, 5, 8, ?', rostit: 'Unu, patru, trei, șase, cinci, opt. Ce număr urmează?', var: [7, 11, 9], corect: 7, bine: 'Corect! După plus trei vine minus unu: opt minus unu egal șapte.', rau: 'Pașii se repetă: plus trei, minus unu. Ultimul pas a fost plus trei, deci acum scădem unu: șapte.' }, s: { obiecte: sir([1, 4, 3, 6, 5, 8, '?'], { dif: ['+3', '−1', '+3', '−1', '+3', '?'] }) } },
  { c: 'B', poza: 'arata', t: 'Și un șir care crește tot mai repede: unu, doi, patru, șapte, unsprezece. Diferențele sunt unu, doi, trei, patru. Ele cresc și ele, după o regulă!', s: { obiecte: sir([1, 2, 4, 7, 11], { dif: ['+1', '+2', '+3', '+4'] }) } },
  { c: 'B', q: { text: '1, 2, 4, 7, 11, ?', rostit: 'Unu, doi, patru, șapte, unsprezece. Ce număr urmează?', var: [16, 15, 14], corect: 16, bine: 'Perfect! Următoarea diferență este cinci: unsprezece plus cinci egal șaisprezece.', rau: 'Diferențele sunt unu, doi, trei, patru, deci urmează cinci. Unsprezece plus cinci fac șaisprezece.' }, s: { obiecte: sir([1, 2, 4, 7, 11, '?'], { dif: ['+1', '+2', '+3', '+4', '?'] }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și formele pot face șiruri. Uite modelul: cerc roșu, pătrat albastru, pătrat albastru, și apoi se repetă. Grupul care se repetă are trei elemente.', s: { obiecte: model(9) } },
  { c: 'C', poza: 'gandeste', t: 'Și ce formă ar sta pe locul zece? Trebuie să le desenez pe toate?' },
  { c: 'B', poza: 'arata', t: 'Nu e nevoie! Numărăm din trei în trei: grupurile se termină pe locurile trei, șase și nouă. Locul zece începe un grup nou, deci acolo stă un cerc roșu.', s: { obiecte: model(10, { lum: [3, 6, 9, 10] }) } },
  { c: 'B', q: { text: 'Ce formă stă pe locul 14?', rostit: 'În același model, ce formă stă pe locul paisprezece?', var: ['pătrat albastru', 'cerc roșu'], corect: 'pătrat albastru', bine: 'Bravo! Locul doisprezece încheie un grup. Pe locul treisprezece vine cercul roșu, iar pe locul paisprezece, un pătrat albastru.', rau: 'Grupurile se termină pe locurile nouă și doisprezece. Apoi vin cercul roșu, pe locul treisprezece, și pătratul albastru, pe locul paisprezece.' }, s: { obiecte: model(10, { lum: [10] }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mă uit la diferențe, verific dacă numerele se dublează și număr grupurile care se repetă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim regula unui șir.', s: { obiecte: [], card: { titlu: '⭐ Găsim regula', randuri: ['Calculăm diferența dintre vecini: șirul 120, 145, 170 crește din 25 în 25.', 'Regula poate fi și o dublare: 3, 6, 12, 24.', 'Pot fi doi pași care se repetă: plus 3, minus 1.', 'La modele, găsim grupul care se repetă și numărăm grupurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Calculează diferența dintre vecini. Verifică dacă numerele se dublează sau dacă doi pași se repetă.' });
  return [
    e('250, 500, 750, ?', 'Două sute cincizeci, cinci sute, șapte sute cincizeci. Ce număr urmează?', 1000, [800, 1250]),
    e('9000, 8500, 8000, ?', 'Nouă mii, opt mii cinci sute, opt mii. Ce număr urmează?', 7500, [7000, 7900]),
    e('5, 10, 20, 40, ?', 'Cinci, zece, douăzeci, patruzeci. Ce număr urmează?', 80, [45, 60]),
    e('2, 7, 5, 10, 8, ?', 'Doi, șapte, cinci, zece, opt. Ce număr urmează?', 13, [6, 11]),
    e('10, 11, 13, 16, 20, ?', 'Zece, unsprezece, treisprezece, șaisprezece, douăzeci. Ce număr urmează?', 25, [24, 21]),
    e('⭐🌙🌙 ⭐🌙🌙 … Ce stă pe locul 7?', 'Modelul este: stea, lună, lună, și apoi se repetă. Ce stă pe locul șapte?', 'stea', ['lună']),
  ];
}

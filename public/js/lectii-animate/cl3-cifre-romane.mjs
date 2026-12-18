// Matematică, clasa a III-a: Cifrele romane I, V, X (repetarea de cel mult trei ori, cifra mai mică la dreapta se adună, la stânga se scade; numere până la 39; unde le întâlnim). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-cifre-romane', titlu: 'Cifrele romane I, V, X', icon: '🏛️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-cifre-romane-i-v-x'] };
export const CAPITOLE = ['Pornim', 'I, V, X', 'Adunăm sau scădem', 'Încearcă tu', 'Regula'];

const ROMANE = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
// cadranul unui ceas cu cifre romane
const ceas = () => [
  { k: 'ceas', e: '🕰️', m: 80, x: 312, y: 195 },
  ...ROMANE.map((w, i) => {
    const a = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2;
    return { k: `o${i}`, w, m: 26, c: '#fde68a', x: Math.round(312 + 150 * Math.cos(a)), y: Math.round(195 + 145 * Math.sin(a)) };
  }),
];
const rom = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, bg: '#fffbea', m: 48, x, y, ...alt });
// o listă de egalități scrise pe cartonașe, pe două coloane
const lista = (randuri, lum = []) => randuri.map((w, i) => ({ k: `r${i}`, w, box: true, bg: lum.includes(i) ? '#fde68a' : '#fffbea', m: 28, x: i % 2 ? 460 : 164, y: 70 + Math.floor(i / 2) * 85, lumina: lum.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să scriem numerele ca romanii din vechime, cu cifre romane.' },
  { c: 'C', poza: 'gandeste', t: 'Am văzut niște cifre ciudate pe ceasul bunicii. Seamănă cu literele!', s: { obiecte: ceas() } },
  { c: 'B', poza: 'arata', t: 'Exact! Romanii scriau numerele cu semne care seamănă cu literele noastre. Azi folosim trei dintre ele: cifra pentru unu, cifra pentru cinci și cifra pentru zece.', s: { obiecte: [rom('i', 'I', 150, 140, '1'), rom('v', 'V', 312, 140, '5'), rom('x', 'X', 474, 140, '10')] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cifra pentru unu este un simplu bețișor. Cea pentru cinci seamănă cu o palmă deschisă, cu degetul mare depărtat. Cea pentru zece arată ca două asemenea semne puse vârf în vârf.', s: { obiecte: [rom('i', 'I', 150, 140, '1'), rom('v', 'V', 312, 140, '5', { lumina: true }), rom('x', 'X', 474, 140, '10'), { k: 'mana', e: '🖐️', m: 60, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Prima regulă: un semn se poate repeta de cel mult trei ori, iar valorile se adună. Doi se scrie cu două bețișoare, trei cu trei bețișoare. Cifra pentru cinci nu se repetă niciodată.', s: { obiecte: lista(['II = 1 + 1 = 2', 'III = 1 + 1 + 1 = 3', 'XX = 10 + 10 = 20', 'XXX = 10 + 10 + 10 = 30']) } },
  { c: 'B', q: { text: 'XXX = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane?', var: [30, 3, 20], corect: 30, bine: 'Bravo! Trei semne de zece: zece plus zece plus zece egal treizeci.', rau: 'Fiecare semn valorează zece. Zece plus zece plus zece fac treizeci.' }, s: { obiecte: [rom('q', 'XXX', 312, 140)] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua regulă: când o cifră mai mică stă la dreapta uneia mai mari, o adunăm. Așa scriem șase, adică cinci și unu, sau doisprezece, adică zece și doi.', s: { obiecte: lista(['VI = 5 + 1 = 6', 'VII = 5 + 2 = 7', 'XII = 10 + 2 = 12', 'XV = 10 + 5 = 15']) } },
  { c: 'B', q: { text: 'XVII = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane?', var: [17, 12, 7, 22], corect: 17, bine: 'Corect! Zece, apoi cinci, apoi încă doi: șaptesprezece.', rau: 'Cifrele mai mici stau toate la dreapta, deci adunăm: zece plus cinci plus doi fac șaptesprezece.' }, s: { obiecte: [rom('q', 'XVII', 312, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum scriu patru? Patru bețișoare nu am voie, ar fi mai mult de trei!' },
  { c: 'B', poza: 'arata', t: 'Aici vine a treia regulă: când bețișorul stă la stânga lui cinci sau a lui zece, îl scădem. Patru este cinci minus unu, iar nouă este zece minus unu.', s: { obiecte: lista(['IV = 5 − 1 = 4', 'IX = 10 − 1 = 9'], [0, 1]) } },
  { c: 'B', q: { text: 'IX = ?', rostit: 'Ce număr este scris pe tablă? Uită-te bine unde stă bețișorul!', var: [9, 11, 10], corect: 9, bine: 'Bravo! Bețișorul stă în stânga lui zece, deci scădem: zece minus unu egal nouă.', rau: 'Bețișorul stă în stânga lui zece, deci îl scădem: zece minus unu egal nouă.' }, s: { obiecte: [rom('q', 'IX', 312, 140)] } },
  { c: 'B', poza: 'arata', t: 'Fii {atent} la diferență! Un bețișor la dreapta lui zece înseamnă unsprezece. Un bețișor la stânga lui zece înseamnă nouă.', s: { obiecte: [rom('a', 'XI', 180, 140, '10 + 1 = 11'), rom('b', 'IX', 444, 140, '10 − 1 = 9')] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Numerele mai mari le scriem pe bucăți: întâi zecile, apoi restul. Douăzeci și patru înseamnă două semne de zece, apoi patru, scris ca unu în fața lui cinci.', s: { obiecte: [], creta: ['24 = 20 + 4', 'XX + IV', '!24 = XXIV'], cretaY: 110 } },
  { c: 'B', q: { text: 'XIV = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane?', var: [14, 16, 6], corect: 14, bine: 'Perfect! Zece, apoi patru, scris ca unu în fața lui cinci. Paisprezece.', rau: 'Avem zece, apoi patru, adică unu în fața lui cinci. Zece plus patru fac paisprezece.' }, s: { obiecte: [rom('q', 'XIV', 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'Câte semne romane folosim ca să scriem 8?', rostit: 'De câte semne avem nevoie ca să scriem opt cu cifre romane?', var: [4, 3, 8], corect: 4, bine: 'Corect! Opt înseamnă cinci și încă trei bețișoare: patru semne în total.', rau: 'Opt este cinci plus trei. Scriem cifra pentru cinci și trei bețișoare: patru semne.' }, s: { obiecte: [], creta: ['8 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cifrele romane le găsești pe ceasuri, la capitolele unor cărți și când scriem secolele. Noi trăim în secolul douăzeci și unu, scris cu cifre romane.', s: { obiecte: [rom('s', 'secolul XXI', 312, 110, undefined, { m: 34 }), rom('c', 'Capitolul III', 312, 220, undefined, { m: 34 })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Repet un semn de cel mult trei ori. Cifra mică la dreapta o adun, la stânga o scad.', s: { obiecte: ceas() } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile cifrelor romane.', s: { obiecte: [], card: { titlu: '⭐ Cifrele romane', randuri: ['I = 1, V = 5, X = 10.', 'Același semn se scrie de cel mult trei ori la rând; cifra pentru 5 nu se repetă.', 'Cifra mai mică la dreapta se adună: 5 și 1 fac 6.', 'Unu la stânga lui 5 sau 10 se scade: așa scriem 4 și 9.'] } } },
  FINAL,
];

export function exercitii() {
  const R = 'Ce număr este scris cu cifre romane pe ecran?';
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'I = 1, V = 5, X = 10. Cifra mai mică la dreapta se adună, la stânga se scade.' });
  return [
    e('VIII = ?', R, 8, [3, 13]),
    e('XIX = ?', R, 19, [21, 11]),
    e('XXVI = ?', R, 26, [24, 16]),
    e('IV = ?', R, 4, [6, 5]),
    e('De câte ori poate sta la rând același semn roman?', 'De câte ori poate sta la rând același semn roman?', 3, [2, 4]),
    e('Câte semne romane folosim ca să scriem 30?', 'De câte semne avem nevoie ca să scriem treizeci cu cifre romane?', 3, [1, 30]),
  ];
}

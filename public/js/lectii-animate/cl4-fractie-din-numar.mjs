// Matematică, clasa a IV-a: O fracție dintr-un număr: jumătatea, sfertul, trei sferturi, zecimea, sutimea. Împărțim numărul
// la numitor (aflăm o parte), apoi înmulțim cu numărătorul; bomboane în grupe și segmente împărțite în părți egale;
// ce rămâne; zecimea și sutimea numerelor terminate în zerouri; probleme simple (drum, carte). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-fractie-din-numar', titlu: 'Jumătatea, sfertul, trei sferturi, zecimea, sutimea dintr-un număr', icon: '🍬', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-fractie-din-numar'] };
export const CAPITOLE = ['Pornim', 'O parte', 'Mai multe părți', 'Zecimea și sutimea', 'Regula'];

const A = '#fbbf24', FONT = 'font-family="Arial,sans-serif" font-weight="700"';
const svg = (corp, W, H) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${corp}</svg>`)}`;
// un segment (numărul întreg) împărțit în `n` părți egale, fiecare cu eticheta `val`; primele `luate` părți sunt colorate
const seg = (k, n, val, luate, x, y, W = 400) => {
  const w = W / n;
  const corp = Array.from({ length: n }, (_, i) => `<rect x="${i * w + 1}" y="2" width="${w - 2}" height="40" rx="4" fill="${i < luate ? A : '#fef3c7'}" stroke="#78350f" stroke-width="2"/><text x="${i * w + w / 2}" y="29" font-size="${n > 8 ? 16 : 20}" ${FONT} fill="#1f2937" text-anchor="middle">${val}</text>`).join('');
  return { k, img: svg(corp, W, 44), m: W, h: 44, x, y };
};
const intreg = (w, y = 60, x = 312) => ({ k: 'int', w, m: 28, x, y, c: '#fde68a' });
// o sută de pătrățele (10 × 10), primele `col` colorate
const sute = (col) => svg(Array.from({ length: 100 }, (_, i) => `<rect x="${(i % 10) * 20 + 1}" y="${Math.floor(i / 10) * 20 + 1}" width="18" height="18" rx="2" fill="${i < col ? A : '#fef3c7'}" stroke="#78350f" stroke-width="1"/>`).join(''), 200, 200);
// douăzeci de bomboane, în patru grupe egale de câte cinci (un sfert = o grupă); primele `luate` grupe sunt colorate
const BOMBOANE = (luate) => [[180, 80], [444, 80], [180, 165], [444, 165]].map(([x, y], i) => ({ k: `g${i}`, w: '🍬🍬🍬🍬🍬', box: true, m: 26, bg: i < luate ? '#fde68a' : '#fffbea', l: '1/4', lumina: i < luate, x, y }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm o fracție dintr-un număr: jumătatea, sfertul, trei sferturi, zecimea și sutimea. Sunt socoteli pe care le faci la cumpărături, în excursii și la joacă.' },
  { c: 'C', poza: 'gandeste', t: 'Jumătatea o știu: împart la doi. Dar cum aflu trei sferturi dintr-un număr?' },

  // O parte
  { cap: 1, c: 'B', poza: 'arata', t: 'Avem douăzeci de bomboane. Le împărțim în patru părți egale, adică în sferturi. Fiecare sfert are cinci bomboane, pentru că douăzeci împărțit la patru egal cinci.', s: { obiecte: BOMBOANE(1), creta: ['1/4 din 20 = 20 : 4 = 5'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Așadar, ca să aflăm sfertul unui număr, îl împărțim la patru. Pentru jumătate, împărțim la doi. Merge și la numere mari: sfertul lui trei mii șase sute este nouă sute.', s: { creta: ['1/2 din 20 = 20 : 2 = 10', '1/4 din 20 = 20 : 4 = 5', '1/4 din 3 600 = 3 600 : 4 = 900'], cretaY: 225 } },
  { c: 'B', q: { text: '1/5 din 35 = ?', rostit: 'Cât este o cincime din treizeci și cinci?', var: [7, 5, 30], corect: 7, bine: 'Bravo! O cincime înseamnă o parte din cinci părți egale: treizeci și cinci împărțit la cinci egal șapte.', rau: 'Împărțim numărul la numitor: treizeci și cinci împărțit la cinci egal șapte.' }, s: { obiecte: [intreg('întregul: 35'), seg('s', 5, '?', 1, 312, 120)], creta: ['1/5 din 35 = ?'], cretaY: 230 } },

  // Mai multe părți
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum trei sferturi din douăzeci. Un sfert înseamnă cinci bomboane. Trei sferturi înseamnă trei astfel de părți: trei ori cinci, adică cincisprezece bomboane.', s: { obiecte: BOMBOANE(3), creta: ['3/4 din 20:', '20 : 4 = 5 (un sfert)', '5 × 3 = 15 (trei sferturi)'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Deci întâi împart la numitor și aflu cât este o parte. Apoi înmulțesc cu numărătorul.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Numitorul ne spune în câte părți egale împărțim, iar numărătorul câte părți luăm. Și din cele douăzeci de bomboane rămân cinci, adică ultimul sfert.', s: { creta: ['3/4 din 20 = 15', '20 − 15 = 5 (un sfert rămâne)'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Încă un exemplu, cu un segment: două cincimi din patruzeci. Împărțim segmentul în cinci părți egale: patruzeci împărțit la cinci egal opt. Luăm două părți: opt ori doi egal șaisprezece.', s: { obiecte: [intreg('întregul: 40'), seg('s', 5, '8', 2, 312, 120)], creta: ['2/5 din 40:', '40 : 5 = 8', '8 × 2 = 16'], cretaY: 200 } },
  { c: 'B', q: { text: '3/4 din 28 = ?', rostit: 'Cât fac trei sferturi din douăzeci și opt?', var: [21, 7, 84], corect: 21, bine: 'Bravo! Douăzeci și opt împărțit la patru egal șapte, iar șapte ori trei egal douăzeci și unu.', rau: 'Întâi împărțim la numitor: douăzeci și opt împărțit la patru egal șapte. Apoi înmulțim cu numărătorul: șapte ori trei egal douăzeci și unu.' }, s: { obiecte: [intreg('întregul: 28'), seg('s', 4, '?', 3, 312, 120)], creta: ['3/4 din 28 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'O problemă: drumul unei excursii are o sută douăzeci de kilometri. Autocarul a parcurs trei sferturi din drum. Un sfert înseamnă o sută douăzeci împărțit la patru, adică treizeci. Trei sferturi: treizeci ori trei, nouăzeci de kilometri.', s: { obiecte: [{ k: 'em', e: '🚌', m: 56, x: 60, y: 120 }, intreg('drumul: 120 km', 60, 360), seg('s', 4, '30', 3, 360, 120)], creta: ['3/4 din 120 = 120 : 4 × 3', '= 30 × 3 = 90 km'], cretaY: 220 } },
  { c: 'B', q: { text: '🚌 Câți km mai are autocarul de parcurs?', rostit: 'Câți kilometri mai are autocarul de parcurs până la capătul drumului?', var: [30, 90, 40], corect: 30, bine: 'Corect! Mai rămâne un sfert din drum: treizeci de kilometri. Sau: o sută douăzeci minus nouăzeci egal treizeci.', rau: 'Autocarul a parcurs trei sferturi, deci mai rămâne un sfert: o sută douăzeci împărțit la patru egal treizeci de kilometri.' } },

  // Zecimea și sutimea
  { cap: 3, c: 'B', poza: 'arata', t: 'Zecimea unui număr este o parte din zece părți egale, deci împărțim la zece. Zecimea lui trei sute cincizeci este treizeci și cinci.', s: { obiecte: [intreg('întregul: 350'), seg('s', 10, '35', 1, 312, 120)], creta: ['1/10 din 350 = 350 : 10 = 35'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Sutimea este o parte dintr-o sută de părți egale, deci împărțim la o sută. Sutimea lui două mii patru sute este douăzeci și patru. Când numărul se termină cu zerouri, e ușor: la zecime tăiem un zero, la sutime tăiem două.', s: { obiecte: [{ k: 'sute', img: sute(1), m: 160, h: 160, x: 312, y: 100 }, { k: 'int', w: 'o sutime', m: 24, x: 470, y: 40, c: '#fde68a' }], creta: ['1/100 din 2 400 = 2 400 : 100 = 24'], cretaY: 230 } },
  { c: 'B', q: { text: 'Zecimea lui 640 = ?', rostit: 'Cât este zecimea lui șase sute patruzeci?', var: [64, 6, 320], corect: 64, bine: 'Bravo! Împărțim la zece, adică tăiem un zero: șaizeci și patru.', rau: 'Zecimea înseamnă împărțit la zece. Șase sute patruzeci împărțit la zece egal șaizeci și patru.' }, s: { obiecte: [], creta: ['1/10 din 640 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cu mai multe zecimi sau sutimi lucrăm la fel. Trei zecimi din două sute: două sute împărțit la zece egal douăzeci, iar douăzeci ori trei egal șaizeci.', s: { creta: ['3/10 din 200:', '200 : 10 = 20', '20 × 3 = 60'], cretaY: 120 } },
  { c: 'B', q: { text: '7/100 din 500 = ?', rostit: 'Cât fac șapte sutimi din cinci sute?', var: [35, 5, 700], corect: 35, bine: 'Perfect! Cinci sute împărțit la o sută egal cinci, iar cinci ori șapte egal treizeci și cinci.', rau: 'Întâi împărțim la o sută: cinci sute împărțit la o sută egal cinci. Apoi înmulțim cu șapte: treizeci și cinci.' }, s: { creta: ['7/100 din 500 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '📚 O carte are 160 de pagini. Ai citit 3/4 din ea. Câte pagini ai citit?', rostit: 'O carte are o sută șaizeci de pagini. Ai citit trei sferturi din ea. Câte pagini ai citit?', var: [120, 40, 80], corect: 120, bine: 'Bravo! O sută șaizeci împărțit la patru egal patruzeci, iar patruzeci ori trei egal o sută douăzeci de pagini.', rau: 'Un sfert din carte: o sută șaizeci împărțit la patru egal patruzeci de pagini. Trei sferturi: patruzeci ori trei egal o sută douăzeci.' }, s: { obiecte: [{ k: 'em', e: '📚', m: 90, x: 312, y: 110 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Împart numărul la numitor, apoi înmulțesc cu numărătorul. La zecime împart la zece, iar la sutime împart la o sută.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm o fracție dintr-un număr.', s: { obiecte: [], creta: [], card: { titlu: '⭐ O fracție dintr-un număr', randuri: ['Împărțim numărul la numitor: aflăm o parte.', 'Înmulțim rezultatul cu numărătorul.', 'Jumătatea: împărțim la 2. Sfertul: împărțim la 4.', 'Trei sferturi din 20: 20 : 4 × 3 = 15.', 'Zecimea: împărțim la 10. Sutimea: împărțim la 100.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Împarte numărul la numitor, apoi înmulțește cu numărătorul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Jumătatea lui 860 = ?', 'Cât este jumătatea lui opt sute șaizeci?', 430, [420, 215], 'Jumătatea înseamnă împărțit la doi.'),
    e('Sfertul lui 360 = ?', 'Cât este sfertul lui trei sute șaizeci?', 90, [180, 120], 'Sfertul înseamnă împărțit la patru.'),
    e('3/4 din 48 = ?', 'Cât fac trei sferturi din patruzeci și opt?', 36, [12, 24]),
    e('Zecimea lui 4 500 = ?', 'Cât este zecimea lui patru mii cinci sute?', 450, [45, 900], 'Zecimea înseamnă împărțit la zece: tai un zero.'),
    e('Sutimea lui 7 300 = ?', 'Cât este sutimea lui șapte mii trei sute?', 73, [730, 7], 'Sutimea înseamnă împărțit la o sută: tai două zerouri.'),
    e('🚲 Un traseu are 60 km. Ai parcurs 2/5 din el. Câți km ai parcurs?', 'Un traseu are șaizeci de kilometri. Ai parcurs două cincimi din el. Câți kilometri ai parcurs?', 24, [12, 36]),
  ];
}

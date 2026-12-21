// Geografie, clasa a IV-a: România – limite și vecini. Limita (granița, hotarul) unei țări; vecinii: Ucraina (nord și
// est), Republica Moldova (est), Bulgaria (sud), Serbia (sud-vest), Ungaria (vest și nord-vest), iar la sud-est Marea
// Neagră; limite naturale (Prutul, Dunărea, Marea Neagră) și limite pe uscat. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-limite-vecini', titlu: 'România: limite și vecini', icon: '🧭', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-limite-vecini'] };
export const CAPITOLE = ['Pornim', 'Limita unei țări', 'Vecinii României', 'Ape la graniță', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// România, schematic (desen 440 × 305; pe tablă, colțul din stânga sus e la 92, 30): conturul, Dunărea, Marea Neagră
const RO = 'M133 39 159 37 180 39 205 39 222 52 247 40 272 36 290 20 314 45 331 72 352 99 356 126 352 156 356 188 377 201 398 191 419 204 415 225 388 240 377 264 373 291 348 288 322 276 317 269 285 279 264 291 238 299 209 293 180 291 150 285 133 277 124 263 123 238 112 233 96 243 70 229 54 204 37 189 23 149 54 141 62 120 79 96 96 72 108 51Z';
const MAREA = '<path d="M375 305 L440 305 L440 150 L410 200 L419 204 L415 225 L388 240 L377 264 L373 291Z" fill="#7dd3fc"/>';
const DUNAREA = '<path d="M70 227 96 240 112 233 123 238 124 263 135 277 175 289 216 292 237 296 262 283 290 271 317 269 349 256 346 235 346 200 350 190 367 200 381 205 M381 205 398 192 418 201 M381 205 417 207 M381 205 398 219 415 225" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const harta = (corp = '', fond = '#bbf7d0') => ({ k: 'harta', img: svg(`${MAREA}<path d="${RO}" fill="${fond}" stroke="#fef3c7" stroke-width="3"/>${corp}${DUNAREA}`, 440, 305), x: 312, y: 182, m: 440, h: 305 });
const P = (x, y) => ({ x: 92 + x, y: 30 + y }); // un punct de pe desen, mutat pe tablă
// un oraș: semnul pe hartă și, sub el, numele într-o etichetă
const oras = (k, l, x, y, e = '🔴', m = 14, lum = false) => [{ k, e, m, ...P(x, y), lumina: lum }, { k: `${k}-n`, w: l, box: true, bg: lum ? '#fde68a' : '#ffffff', m: 12, x: P(x, y).x, y: P(x, y).y + m / 2 + 11 }];
const tara = (k, w, x, y, bg = '#fde68a', m = 16) => ({ k, w, box: true, bg, m, x, y });
// vecinii, scriși în jurul hărții
const VECINI = [
  tara('ua', 'UCRAINA', 250, 22, '#fde68a'), tara('ua2', 'UCRAINA', 568, 205, '#fde68a'), tara('md', 'REPUBLICA MOLDOVA', 528, 92, '#fbcfe8', 14),
  tara('bg', 'BULGARIA', 230, 345, '#bbf7d0'), tara('rs', 'SERBIA', 110, 300, '#fecaca'), tara('hu', 'UNGARIA', 82, 115, '#bfdbfe'), tara('mn', 'Marea Neagră', 558, 300, '#7dd3fc', 15),
];
const PRUT = '<path d="M290 20 314 45 331 72 352 99 356 126 352 156 356 188" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round"/>';
const hartaV = (corp = '') => harta(corp, '#fef3c7');
const ROU = tara('ro', 'ROMÂNIA', 312, 170, '#ffffff', 22);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Ai casa ta, cu gardul ei, și vecinii tăi. Și o țară are un fel de gard al ei și vecini. Azi aflăm care sunt vecinii României.', s: { obiecte: [hartaV(), ROU] } },
  { c: 'C', poza: 'gandeste', t: 'Dar în jurul unei țări nu e un gard adevărat, nu?' },

  // Limita unei țări
  { cap: 1, c: 'B', poza: 'arata', t: 'De obicei, nu. Linia care desparte o țară de țările vecine se numește limită, graniță sau hotar. Pe hartă o vedem ca o linie de jur împrejurul țării.', s: { obiecte: [hartaV(), ROU] } },
  { c: 'B', poza: 'arata', t: 'Unele limite sunt naturale: un râu, un fluviu sau o mare. Altele sunt pe uscat, stabilite de oameni prin înțelegeri și marcate cu stâlpi de hotar.' },
  { c: 'B', q: { text: 'Cum se mai numește limita unei țări?', var: ['graniță', 'capitală', 'județ'], corect: 'graniță', bine: 'Corect! Limita, granița și hotarul înseamnă același lucru.', rau: 'Capitala e orașul principal, iar județul e o parte a țării. Limita se mai numește graniță sau hotar.' } },

  // Vecinii României
  { cap: 2, c: 'B', poza: 'arata', t: 'România are cinci țări vecine. La nord este Ucraina. La est, Republica Moldova. La sud, Bulgaria. La sud-vest, Serbia. La vest și la nord-vest, Ungaria.', s: { obiecte: [hartaV(), ROU, ...VECINI] } },
  { c: 'B', poza: 'arata', t: 'La sud-est, România nu are o țară vecină, ci Marea Neagră. Iar Ucraina ne este vecină în două părți: la nord și la est, lângă Delta Dunării.', s: { obiecte: [hartaV(), ROU, ...cu(VECINI, ['mn', 'ua', 'ua2'], { lumina: true })] } },
  { c: 'B', q: { text: 'Ce țară se învecinează cu România la sud?', var: ['Bulgaria', 'Ungaria', 'Ucraina'], corect: 'Bulgaria', bine: 'Bravo! Bulgaria este la sud, dincolo de Dunăre.', rau: 'Sudul e jos pe hartă. Acolo, dincolo de Dunăre, este Bulgaria. Ungaria e la vest, Ucraina la nord.' }, s: { obiecte: [hartaV(), ROU, ...VECINI] } },
  { c: 'B', q: { text: 'Ce țară vecină se află la vest de România?', var: ['Ungaria', 'Republica Moldova', 'Bulgaria'], corect: 'Ungaria', bine: 'Corect! Ungaria este la vest și la nord-vest.', rau: 'Vestul e în stânga hărții. Acolo este Ungaria. Republica Moldova e la est.' } },

  // Ape la graniță
  { cap: 3, c: 'B', poza: 'arata', t: 'Râul Prut desparte România de Republica Moldova. Fluviul Dunărea curge în sudul țării și ne desparte de Serbia și de Bulgaria.', s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, ['md', 'bg', 'rs'], { lumina: true }), tara('pr', 'Prut', P(352, 110).x + 30, P(352, 110).y, '#bfdbfe', 14), tara('du', 'Dunărea', 300, 318, '#bfdbfe', 14)] } },
  { c: 'B', q: { text: 'Ce râu desparte România de Republica Moldova?', var: ['Prutul', 'Oltul', 'Mureșul'], corect: 'Prutul', bine: 'Bravo! Prutul curge la granița de est.', rau: 'Oltul și Mureșul curg prin interiorul țării. La granița cu Republica Moldova curge Prutul.' } },
  { c: 'B', q: { text: 'La sud-est, România are ca limită:', var: ['Marea Neagră', 'Munții Carpați', 'Ungaria'], corect: 'Marea Neagră', bine: 'Corect! Marea Neagră este o limită naturală, la sud-est.', rau: 'Carpații sunt în interiorul țării, iar Ungaria e la vest. La sud-est e Marea Neagră.' }, s: { obiecte: [hartaV(PRUT), ROU, ...cu(VECINI, 'mn', { lumina: true })] } },
  { c: 'C', poza: 'bucuros', t: 'Pornind de sus, ca acele ceasornicului: Ucraina, Republica Moldova, Marea Neagră, Bulgaria, Serbia și Ungaria!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte vecinii României!', s: { obiecte: [], card: { titlu: '⭐ Vecinii României', randuri: ['N: Ucraina. E: Republica Moldova (și Ucraina).', 'S: Bulgaria. SV: Serbia. V și NV: Ungaria.', 'SE: Marea Neagră.', 'Limite naturale: Prutul, Dunărea, Marea Neagră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'N: Ucraina; E: Republica Moldova; S: Bulgaria; SV: Serbia; V: Ungaria; SE: Marea Neagră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte țări vecine are România?', null, 5, [3, 7]),
    e('Ce țară se află la nordul României?', null, 'Ucraina', ['Bulgaria', 'Serbia']),
    e('Ce țară vecină este la est, dincolo de Prut?', null, 'Republica Moldova', ['Ungaria', 'Serbia']),
    e('Ce fluviu desparte România de Bulgaria?', null, 'Dunărea', ['Prutul', 'Oltul'], 'Dunărea curge în sudul țării.'),
    e('Serbia se află față de România la:', null, 'sud-vest', ['nord-est', 'est']),
    e('Ce limită naturală are România la sud-est?', null, 'Marea Neagră', ['Munții Carpați', 'râul Mureș']),
  ];
}

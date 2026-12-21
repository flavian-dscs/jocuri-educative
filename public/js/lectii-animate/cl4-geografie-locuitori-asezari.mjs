// Geografie, clasa a IV-a: Locuitorii și așezările omenești ale României. Aproximativ nouăsprezece milioane de
// locuitori; majoritatea români, alături de minorități (maghiari, romi, ucraineni, germani, ruși-lipoveni, turci,
// tătari, sârbi și alții); limba oficială, româna. Unde trăiesc mai mulți oameni (câmpii, dealuri, orașe) și unde mai
// puțini (munții înalți, Delta Dunării). Așezările: satele și orașele; capitala București și alte orașe mari pe hartă.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-locuitori-asezari', titlu: 'Locuitorii și așezările României', icon: '🏘️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-locuitori-asezari'] };
export const CAPITOLE = ['Pornim', 'Locuitorii', 'Unde trăiesc oamenii', 'Sate și orașe', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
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
// harta fizică, schematic: câmpiile verzi, dealurile și podișurile galbene, Carpații maro, Delta Dunării
const CARP = 'M180 42 230 78 259 126 276 168 255 189 222 189 180 189 138 198 108 216 96 219 M96 219 117 180 121 138 138 105';
const DEAL = 'M163 48 201 60 264 72 293 120 301 168 285 207 222 216 163 222 125 234 87 198 91 144 104 96 121 72Z';
const RELIEF = `<defs><clipPath id="ro"><path d="${RO}"/></clipPath></defs><g clip-path="url(#ro)"><rect width="440" height="305" fill="#86efac"/><path d="${DEAL}" fill="#fde68a"/><path d="M296 48 330 75 352 100 356 150 346 185 305 182 292 120Z" fill="#fde68a"/><ellipse cx="362" cy="248" rx="28" ry="30" fill="#fde68a"/><path d="${CARP}" fill="none" stroke="#b45309" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M383 197 L420 190 L420 228 L392 222Z" fill="#5eead4"/></g>`;
// orașele mari, pe hartă (capitala cu stea)
const ORASE = (lum = []) => [
  ...oras('buc', 'București', 268, 250, '⭐', 20, lum.includes('buc')), ...oras('cj', 'Cluj-Napoca', 163, 110, '🔴', 14, lum.includes('cj')),
  ...oras('is', 'Iași', 331, 86, '🔴', 14, lum.includes('is')), ...oras('tm', 'Timișoara', 63, 171, '🔴', 14, lum.includes('tm')),
  ...oras('ct', 'Constanța', 375, 265, '🔴', 14, lum.includes('ct')), ...oras('cv', 'Craiova', 171, 257, '🔴', 14, lum.includes('cv')),
  ...oras('bv', 'Brașov', 247, 177, '🔴', 14, lum.includes('bv')), ...oras('gl', 'Galați', 350, 190, '🔴', 14, lum.includes('gl')),
];
// unde trăiesc mulți și unde trăiesc puțini oameni
const DESIMEA = [
  ob('d1', '🌾', 'câmpii și dealuri', 130, 110, 80), ob('d2', '🏔️', 'munții înalți', 312, 110, 80), ob('d3', '🛶', 'Delta Dunării', 494, 110, 80),
  et('d5', 'mulți locuitori', 130, 200, '#bbf7d0', 17), et('d6', 'puțini locuitori', 312, 200, '#fecaca', 17), et('d7', 'puțini locuitori', 494, 200, '#fecaca', 17),
  et('d4', 'în orașe, mulți oameni trăiesc pe un loc mic', 312, 290, '#bfdbfe', 19),
];
const SAT_ORAS = [ob('s1', '🏡', 'satul', 180, 120, 100), ob('s2', '🏙️', 'orașul', 444, 120, 100), et('s3', 'case, grădini, câmpuri, animale', 180, 250, '#bbf7d0', 15), et('s4', 'blocuri, fabrici, spitale, teatre', 444, 250, '#bfdbfe', 15)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Globi. Am aflat cum arată România: munți, dealuri, câmpii, ape. Azi aflăm cine trăiește în țara noastră și în ce fel de localități.', s: { obiecte: [ob('a', '👫', '', 200, 160, 110), ob('b', '🏘️', '', 420, 160, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu locuiesc într-o localitate. Dar câți oameni trăiesc în toată țara?' },

  // Locuitorii
  { cap: 1, c: 'B', poza: 'arata', t: 'România are aproximativ nouăsprezece milioane de locuitori. Majoritatea sunt români. Alături de ei trăiesc și alte popoare, numite minorități naționale.', s: { obiecte: [et('n1', 'aproximativ 19 milioane de locuitori', 312, 90, '#fde68a', 24), ob('n2', '🧑‍🤝‍🧑', 'majoritatea: români', 312, 220, 90)] } },
  { c: 'B', poza: 'arata', t: 'Printre minorități sunt maghiarii, romii, ucrainenii, germanii, rușii-lipoveni, turcii, tătarii, sârbii și alții. Limba oficială a țării este limba română. Toți locuitorii sunt cetățeni ai României.', s: { obiecte: [et('m1', 'maghiari', 130, 90, '#bbf7d0', 18), et('m2', 'romi', 312, 90, '#bfdbfe', 18), et('m3', 'ucraineni', 494, 90, '#fbcfe8', 18), et('m4', 'germani', 130, 160, '#fecaca', 18), et('m5', 'ruși-lipoveni', 312, 160, '#fde68a', 18), et('m6', 'turci, tătari', 494, 160, '#ddd6fe', 18), et('m7', 'sârbi și alții', 312, 230, '#e5e7eb', 18), et('m8', 'limba oficială: limba română', 312, 300, '#ffffff', 20)] } },
  { c: 'B', q: { text: 'Care este limba oficială a României?', var: ['limba română', 'limba engleză', 'limba franceză'], corect: 'limba română', bine: 'Corect! Limba oficială a țării este limba română.', rau: 'Engleza și franceza se învață la școală, dar limba oficială a României este limba română.' } },

  // Unde trăiesc oamenii
  { cap: 2, c: 'B', poza: 'arata', t: 'Oamenii nu sunt răspândiți la fel peste tot. La câmpie și pe dealuri, unde terenul e bun pentru agricultură și drumurile se fac ușor, trăiesc mulți oameni. La munte, sus, și în Delta Dunării, trăiesc puțini.', s: { obiecte: DESIMEA } },
  { c: 'B', q: { text: 'Unde trăiesc mai puțini oameni?', var: ['pe munții înalți', 'în câmpii', 'în orașele mari'], corect: 'pe munții înalți', bine: 'Bravo! Sus, la munte, e frig și greu de trăit, așa că acolo locuiesc puțini oameni.', rau: 'În câmpii și în orașele mari trăiesc mulți oameni. Pe munții înalți trăiesc puțini.' } },

  // Sate și orașe
  { cap: 3, c: 'B', poza: 'arata', t: 'Locurile unde trăiesc oamenii se numesc așezări omenești. Ele sunt de două feluri: satele și orașele.', s: { obiecte: SAT_ORAS } },
  { c: 'B', poza: 'arata', t: 'Satul are case cu grădini, iar mulți oameni lucrează pământul și cresc animale. Mai multe sate formează împreună o comună. Orașul are mai mulți locuitori, blocuri, fabrici, magazine, spitale, teatre și universități.' },
  { c: 'B', q: { text: 'Cum se numesc mai multe sate puse împreună, cu o singură primărie?', var: ['comună', 'oraș', 'județ'], corect: 'comună', bine: 'Corect! Mai multe sate formează o comună.', rau: 'Orașul e o singură localitate mare, iar județul e mult mai mare. Mai multe sate formează o comună.' } },
  { c: 'B', poza: 'arata', t: 'Capitala României este Bucureștiul, cel mai mare oraș al țării. Alte orașe mari sunt Cluj-Napoca, Iași, Timișoara, Constanța, Craiova, Brașov și Galați.', s: { obiecte: [harta(RELIEF), ...ORASE(['buc'])] } },
  { c: 'B', poza: 'arata', t: 'Constanța este un port la Marea Neagră, iar Galațiul, un port la Dunăre. Timișoara este în vest, Iașiul în est, iar Clujul în mijlocul țării, în Transilvania.', s: { obiecte: [harta(RELIEF), ...ORASE(['ct', 'gl'])] } },
  { c: 'B', q: { text: 'Care este capitala României?', var: ['București', 'Cluj-Napoca', 'Constanța'], corect: 'București', bine: 'Bravo! Bucureștiul este capitala și cel mai mare oraș.', rau: 'Clujul și Constanța sunt orașe mari, dar capitala este Bucureștiul.' }, s: { obiecte: [harta(RELIEF), ...ORASE()] } },
  { c: 'C', poza: 'bucuros', t: 'Constanța e lângă mare, deci acolo vin vapoarele!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cine trăiește în România și unde.', s: { obiecte: [], card: { titlu: '⭐ Locuitori și așezări', randuri: ['Aproximativ 19 milioane de locuitori, majoritatea români.', 'Minorități: maghiari, romi, ucraineni, germani și alții.', 'Mulți oameni la câmpie și deal, puțini la munte și în Deltă.', 'Așezări: sate (mai multe sate = comună) și orașe.', 'Capitala: București, cel mai mare oraș.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Capitala: București. Așezări: sate și orașe.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câți locuitori are România, aproximativ?', null, 'aproximativ 19 milioane', ['aproximativ 2 milioane', 'aproximativ 100 de milioane'], 'Aproximativ nouăsprezece milioane.'),
    e('Cine formează majoritatea locuitorilor României?', null, 'românii', ['maghiarii', 'germanii'], 'Majoritatea sunt români.'),
    e('Care este cel mai mare oraș al României?', null, 'București', ['Iași', 'Brașov']),
    e('Ce oraș este port la Marea Neagră?', null, 'Constanța', ['Cluj-Napoca', 'Timișoara'], 'Constanța este pe malul Mării Negre.'),
    e('Unde trăiesc mulți oameni?', null, 'la câmpie și pe dealuri', ['pe vârfurile munților', 'în mijlocul Deltei'], 'Terenul de câmpie și deal e bun pentru agricultură.'),
    e('Ce formează mai multe sate împreună?', null, 'o comună', ['o capitală', 'o țară'], 'Mai multe sate formează o comună.'),
  ];
}

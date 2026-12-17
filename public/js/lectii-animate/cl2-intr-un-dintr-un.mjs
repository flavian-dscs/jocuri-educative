// Comunicare în limba română, clasa a II-a: scrierea cu cratimă a formelor într-un, într-o, dintr-un, dintr-o;
// alegem un sau o după cuvântul care urmează. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-intr-un-dintr-un', titlu: 'Într-un, într-o, dintr-un, dintr-o', icon: '🧺', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-intr-un-dintr-un'] };
export const CAPITOLE = ['Pornim', 'Cuvinte lipite', 'Un sau o', 'Citim un text', 'Regula'];

// „în + un ➜ într-un”: două cuvinte mici care se lipesc
const lipire = (k, a, b, rez, y, alt = {}) => [
  { k: `${k}a`, w: `${a} + ${b}`, box: true, m: 30, x: 200, y },
  { k: `${k}s`, w: '➜', m: 32, x: 332, y },
  { k: `${k}r`, w: rez, box: true, bg: '#fde68a', m: 32, x: 450, y, ...alt },
];
const PATRU = [...lipire('l1', 'în', 'un', 'într-un', 60), ...lipire('l2', 'în', 'o', 'într-o', 140), ...lipire('l3', 'din', 'un', 'dintr-un', 220), ...lipire('l4', 'din', 'o', 'dintr-o', 300)];
const prop = (w, e) => [{ k: 'qe', e, x: 312, y: 100, m: 90 }, { k: 'qw', w, box: true, m: 28, x: 312, y: 250 }];
const TEXT = [
  { k: 'te', e: '🦔🍎', x: 312, y: 55, m: 50 },
  { k: 't1', w: 'Într-o zi, un arici a ieșit dintr-un tufiș.', box: true, m: 24, x: 312, y: 140 },
  { k: 't2', w: 'A găsit un măr într-o grădină.', box: true, m: 24, x: 312, y: 210 },
  { k: 't3', w: 'Apoi a adormit într-un culcuș moale.', box: true, m: 24, x: 312, y: 280 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să scriem patru cuvinte mici, pe care le rostim dintr-o suflare: într-un, într-o, dintr-un și dintr-o.' },
  { c: 'C', poza: 'gandeste', t: 'Sunt câte două cuvinte lipite?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! În și un se lipesc și se face într-un. Apare litera r, iar între ele punem o liniuță mică, numită cratimă.', s: { obiecte: lipire('l1', 'în', 'un', 'într-un', 160, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La fel: în și o fac într-o. Din și un fac dintr-un. Din și o fac dintr-o.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Ascultă două exemple. Pisica doarme într-un coș. Am băut apă dintr-o sticlă.', s: { obiecte: [{ k: 'qe', e: '🐱🧺', x: 312, y: 70, m: 70 }, { k: 'p1', w: 'Pisica doarme într-un coș.', box: true, m: 28, x: 312, y: 190 }, { k: 'p2', w: 'Am băut apă dintr-o sticlă.', box: true, m: 28, x: 312, y: 270 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă uit cratima?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci cuvântul e scris greșit. Nu le scriem legat și nici despărțite. Le scriem mereu cu cratimă.', s: { obiecte: [{ k: 'g1', w: 'întrun', box: true, m: 30, x: 140, y: 200, tai: true }, { k: 'g2', w: 'într un', box: true, m: 30, x: 312, y: 200, tai: true }, { k: 'g3', w: 'într-un', box: true, bg: '#bbf7d0', m: 30, x: 484, y: 200 }] } },
  { c: 'B', q: { text: 'Care este scris corect?', rostit: 'Care dintre ele este scris corect?', var: ['dintro', 'dintr-o', 'din tr-o'], corect: 'dintr-o', bine: 'Bravo! Dintr-o, cu cratimă.', rau: 'Se scrie dintr-o: lipit, cu cratimă între r și o.' }, s: { obiecte: [{ k: 'qe', e: '✏️', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum alegem între un și o? Ne uităm la cuvântul care urmează. Spunem un copac, deci într-un copac. Spunem o casă, deci într-o casă.', s: { obiecte: [{ k: 'u1', w: 'un copac', box: true, m: 28, x: 180, y: 130 }, { k: 'u2', w: 'într-un copac', box: true, bg: '#fde68a', m: 28, x: 440, y: 130 }, { k: 'o1', w: 'o casă', box: true, m: 28, x: 180, y: 250 }, { k: 'o2', w: 'într-o casă', box: true, bg: '#fde68a', m: 28, x: 440, y: 250 }] } },
  { c: 'B', q: { text: 'Pasărea și-a făcut cuib … copac.', rostit: 'Ce cuvânt lipsește: pasărea și-a făcut cuib, ceva, copac?', var: ['într-un', 'într-o'], corect: 'într-un', bine: 'Corect! Spunem un copac, deci într-un copac.', rau: 'Spunem un copac, nu o copac. Deci scriem: într-un copac.' }, s: { obiecte: prop('Pasărea și-a făcut cuib … copac.', '🐦🌳') } },
  { c: 'B', q: { text: 'Ana a luat o carte … bibliotecă.', rostit: 'Ce cuvânt lipsește: Ana a luat o carte, ceva, bibliotecă?', var: ['dintr-un', 'dintr-o', 'într-o'], corect: 'dintr-o', bine: 'Bravo! O bibliotecă, deci dintr-o bibliotecă. Cartea iese din bibliotecă.', rau: 'Spunem o bibliotecă, iar cartea iese din ea. Deci: dintr-o bibliotecă.' }, s: { obiecte: prop('Ana a luat o carte … bibliotecă.', '📚') } },
  { c: 'C', poza: 'bucuros', t: 'Un copac, într-un copac. O bibliotecă, dintr-o bibliotecă!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Citește cu mine o mini-poveste. Într-o zi, un arici a ieșit dintr-un tufiș. A găsit un măr într-o grădină. Apoi a adormit într-un culcuș moale.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Câte cuvinte învățate azi sunt în poveste?', rostit: 'Câte dintre cuvintele învățate azi sunt în poveste?', var: ['două', 'trei', 'patru'], corect: 'patru', bine: 'Perfect! Într-o, dintr-un, într-o și într-un.', rau: 'Caută din nou: într-o zi, dintr-un tufiș, într-o grădină, într-un culcuș. Sunt patru.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se lipesc cuvintele mici.', s: { obiecte: [], card: { titlu: '⭐ Într-un, dintr-un', randuri: ['În și un: într-un. În și o: într-o.', 'Din și un: dintr-un. Din și o: dintr-o.', 'Le scriem mereu cu cratimă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul care urmează cu un sau cu o. Scriem mereu cu cratimă.' });
  return [
    e('Care cuvânt este scris corect?', null, 'într-o', ['întro', 'în tr-o']),
    e('Peștele înoată … lac.', 'Ce cuvânt lipsește: peștele înoată, ceva, lac?', 'într-un', ['într-o', 'dintr-o']),
    e('Am băut lapte … cană.', 'Ce cuvânt lipsește: am băut lapte, ceva, cană?', 'dintr-o', ['dintr-un', 'într-un']),
    e('Fluturele a ieșit … cocon.', 'Ce cuvânt lipsește: fluturele a ieșit, ceva, cocon?', 'dintr-un', ['dintr-o', 'într-o']),
    e('Locuim … casă mare.', 'Ce cuvânt lipsește: locuim, ceva, casă mare?', 'într-o', ['într-un', 'dintr-un']),
    e('Cum se scriu lipite din și un?', null, 'dintr-un', ['dintrun', 'din un']),
  ];
}

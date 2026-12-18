// Comunicare în limba română, clasa a II-a: scriem m înainte de p și b (împărat, umbrelă, câmp),
// iar înainte de alte consoane scriem n (încet, înger). Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-m-inainte-de-p-b', titlu: 'm înainte de p și b', icon: '☂️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-m-inainte-de-p-b'] };
export const CAPITOLE = ['Pornim', 'Buzele lipite', 'Citim și căutăm', 'Regula'];

// un cuvânt pe cartonaș, cu perechea de litere scrisă mic dedesubt
const cuvinte = (lista, y, bg) => lista.map(([w, l], i) => ({ k: `w${i}`, w, l, box: true, bg, m: 28, x: Math.round((624 * (i + 1)) / (lista.length + 1)), y }));
const intrebare = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 110 }, { k: 'qw', w, box: true, m: 38, x: 312, y: 260 }];
const TEXT = [
  { k: 't1', w: 'Un împărat a ieșit la plimbare.', box: true, m: 26, x: 312, y: 130 },
  { k: 't2', w: 'Pe câmp, a început să plouă.', box: true, m: 26, x: 312, y: 200 },
  { k: 't3', w: 'Noroc că avea o umbrelă!', box: true, m: 26, x: 312, y: 270 },
  { k: 'te', e: '🤴🌾☂️', x: 312, y: 55, m: 50 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți spun un secret al scrierii: ce literă punem înainte de p și de b.' },
  { c: 'C', poza: 'gandeste', t: 'Înainte de p și de b? Ce poate fi greu aici?' },
  { c: 'B', poza: 'arata', t: 'Ascultă cuvântul umbrelă. Mulți copii ar scrie un, cu litera N. Dar umbrelă se scrie cu litera M.', s: { obiecte: [{ k: 'ue', e: '☂️', x: 312, y: 100, m: 100 }, { k: 'ub', w: 'umbrelă', box: true, bg: '#bbf7d0', m: 32, x: 200, y: 250 }, { k: 'ur', w: 'unbrelă', box: true, m: 32, x: 424, y: 250, tai: true }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fă un test: spune sunetul m, apoi p, apoi b. Ce fac buzele tale?', s: { obiecte: [{ k: 'gura', e: '👄', x: 312, y: 90, m: 90 }, ...randCuv([['M', 'M m'], ['P', 'P p'], ['B', 'B b']], 240, { m: 50 })] } },
  { c: 'C', poza: 'bucuros', t: 'La toate trei, buzele se lipesc!' },
  { c: 'B', poza: 'arata', t: 'Așa e! De aceea, înainte de p și de b, scriem tot o literă cu buzele lipite: m. Împărat, câmp, umbrelă.', s: { obiecte: cuvinte([['împărat', 'm + p'], ['câmp', 'm + p'], ['umbrelă', 'm + b']], 200, '#bbf7d0') } },
  { c: 'B', q: { text: '🤴 Ce literă lipsește? î_părat', rostit: 'Ce literă lipsește din cuvântul împărat?', var: ['m', 'n'], corect: 'm', bine: 'Bravo! După litera care lipsește vine p, deci scriem m: împărat.', rau: 'Uită-te la litera de după: este p. Înainte de p scriem m: împărat.' }, s: { obiecte: intrebare('🤴', 'î_părat') } },
  { c: 'B', poza: 'arata', t: 'Înainte de alte litere scriem n, ca de obicei: încet, înger, îndată. Numai p și b cer litera m.', s: { obiecte: cuvinte([['încet', 'n + c'], ['înger', 'n + g'], ['îndată', 'n + d']], 200, '#bfdbfe') } },
  { c: 'B', q: { text: '👼 Ce literă lipsește? î_ger', rostit: 'Ce literă lipsește din cuvântul înger?', var: ['m', 'n'], corect: 'n', bine: 'Corect! După litera care lipsește vine g, nu p sau b, deci scriem n.', rau: 'După litera care lipsește vine g. Doar înainte de p și de b scriem m. Aici scriem n: înger.' }, s: { obiecte: intrebare('👼', 'î_ger') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Citește cu mine o poveste scurtă. Un împărat a ieșit la plimbare. Pe câmp, a început să plouă. Noroc că avea o umbrelă!', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Câte cuvinte au m înainte de p sau b?', rostit: 'Câte cuvinte din poveste au litera m înainte de p sau de b?', var: ['două', 'patru', 'șase'], corect: 'patru', bine: 'Bravo! Împărat, plimbare, câmp și umbrelă.', rau: 'Caută din nou: împărat, plimbare, câmp și umbrelă. Sunt patru cuvinte.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar început? Are n, nu m!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! În cuvântul început, după n vine c. De aceea scriem n.' },
  { c: 'B', q: { text: '🚑 Ce literă lipsește? a_bulanță', rostit: 'Ce literă lipsește din cuvântul ambulanță?', var: ['n', 'm'], corect: 'm', bine: 'Perfect! După litera care lipsește vine b, deci scriem m: ambulanță.', rau: 'După litera care lipsește vine b. Înainte de b scriem m: ambulanță.' }, s: { obiecte: intrebare('🚑', 'a_bulanță') } },
  { c: 'B', q: { text: 'Care cuvânt este scris corect?', var: ['conpunere', 'compunere'], corect: 'compunere', bine: 'Corect! Compunere: m înainte de p.', rau: 'Se scrie compunere, cu m, pentru că urmează p.' }, s: { obiecte: [{ k: 'qe', e: '📝', x: 312, y: 150, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: buzele se lipesc pentru m, p și b. De aceea m stă înainte de p și de b.', s: { obiecte: [], card: { titlu: '⭐ m înainte de p și b', randuri: ['Înainte de p și b scriem m, nu n.', 'Împărat, câmp, timp, umbrelă, ambulanță.', 'Înainte de alte litere scriem n: încet, înger, îndată.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Uită-te la litera de după: înainte de p și b scriem m, altfel n.' });
  return [
    e('☂️ Ce literă lipsește? u_brelă', 'Ce literă lipsește din cuvântul umbrelă?', 'm', ['n']),
    e('🌾 Ce literă lipsește? câ_p', 'Ce literă lipsește din cuvântul câmp?', 'm', ['n']),
    e('🐢 Ce literă lipsește? î_cet', 'Ce literă lipsește din cuvântul încet?', 'n', ['m']),
    e('Care cuvânt este scris corect?', null, 'împreună', ['înpreună']),
    e('Care cuvânt este scris corect?', null, 'tâmplar', ['tânplar']),
    e('Care cuvânt este scris greșit?', null, 'înbrac', ['îmbrac', 'încalț']),
  ];
}

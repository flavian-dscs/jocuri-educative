// Muzică și mișcare, clasa pregătitoare: Vorbim sau cântăm? Sunete vorbite și sunete cântate. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-vorbit-cantat', titlu: 'Vorbim sau cântăm?', icon: '🗣️', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-vorbit-sau-cantat'] };
export const CAPITOLE = ['Pornim', 'Vorbit', 'Cântat', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Vocea noastră poate vorbi și poate cânta. Azi descoperim diferența.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când vorbim, sunetele sunt scurte și trec repede unul după altul: Bună dimineața, ce mai faci?', s: { obiecte: [{ k: 'd', e: '🗣️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Când cântăm, sunetele se lungesc, urcă și coboară, ca o melodie: La-la-laaa!', s: { obiecte: [{ k: 'd', e: '🎶', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci la cântat vocea urcă și coboară?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ca pe o scară: unele sunete sunt sus, altele jos.', s: { obiecte: randCuv([['jos', 'jos ⬇️'], ['sus', 'sus ⬆️']], 150) } },
  { cap: 2, c: 'B', q: { text: 'Mama îți spune: Vino la masă! Ea vorbește sau cântă?', var: ['vorbește', 'cântă'], corect: 'vorbește', bine: 'Corect! E o vorbire obișnuită.', rau: 'Vino la masă! e spus vorbit.' } },
  { c: 'B', q: { text: 'La serbare corul face: La-la-laaa! Asta e vorbit sau cântat?', var: ['cântat', 'vorbit'], corect: 'cântat', bine: 'Bravo! Sunetele lungi și melodioase sunt cântate.', rau: 'La-la-laaa! e cântat, cu sunete lungi.' }, s: { obiecte: [{ k: 'd', e: '🎤', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Putem spune același cuvânt în două feluri. Spune vorbit: soare. Acum cântă-l lung: soaaareee!', s: { obiecte: rand([['soare', '☀️']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Cum sunt sunetele cântate?', var: ['lungi și melodioase', 'foarte scurte', 'fără sunet'], corect: 'lungi și melodioase', bine: 'Corect! Cântatul are melodie.', rau: 'Sunetele cântate sunt lungi și urcă sau coboară.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: vorbim cu sunete scurte; cântăm cu sunete lungi, care urcă și coboară.', s: { obiecte: [], card: { titlu: '⭐ Vorbit sau cântat', randuri: ['Vorbit: sunete scurte', 'Cântat: sunete lungi', 'Melodia urcă și coboară'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Vorbitul are sunete scurte; cântatul are sunete lungi, cu melodie.' });
  return [
    e('Bună ziua, doamna învățătoare! este...', 'Bună ziua, doamna învățătoare! Este vorbit sau cântat?', 'vorbit', ['cântat']),
    e('🎂 Mulți ani trăiască! la ziua ta este...', 'Mulți ani trăiască, la ziua ta, este vorbit sau cântat?', 'cântat', ['vorbit']),
    e('La cântat, vocea urcă și...', null, 'coboară', ['tace', 'fuge']),
    e('Sunetele vorbite sunt...', null, 'scurte', ['foarte lungi', 'colorate']),
    e('Un șir de sunete cântate frumos e o...', null, 'melodie', ['mașină', 'pernă']),
  ];
}

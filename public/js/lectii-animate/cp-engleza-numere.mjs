// Limba modernă 1 (engleză), clasa pregătitoare: Numărăm de la 1 la 10. Profesor: Feni.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-numere', titlu: 'One, two, three! Numărăm până la 10', icon: '🔢', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-numaram-1-10'] };
export const STRAINE = ['One, two, three, four, five', 'six, seven, eight, nine, ten', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'Very good', 'Yes', 'Hello'];
export const CAPITOLE = ['Pornim', 'De la 1 la 5', 'De la 6 la 10', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi numărăm în engleză, de la unu la zece. Ridică degetele!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'One, two, three, four, five! Adică unu, doi, trei, patru, cinci.', s: { obiecte: randCuv([['1', '1 one'], ['2', '2 two'], ['3', '3 three'], ['4', '4 four'], ['5', '5 five']], 150, { m: 24 }) } },
  { c: 'B', q: { text: 'Cum se spune trei în engleză?', var: ['three', 'two', 'five'], corect: 'three', bine: 'Very good! Three!', rau: 'Trei se spune three.' }, s: { obiecte: randCuv([['n', '🍎🍎🍎']], 150, { m: 40 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Six, seven, eight, nine, ten! Adică șase, șapte, opt, nouă, zece.', s: { obiecte: randCuv([['6', '6 six'], ['7', '7 seven'], ['8', '8 eight'], ['9', '9 nine'], ['10', '10 ten']], 150, { m: 24 }) } },
  { c: 'C', poza: 'bucuros', t: 'Ten! Am zece degete!' },
  { c: 'B', q: { text: 'Câte înseamnă ten?', var: ['zece', 'doi', 'șase'], corect: 'zece', bine: 'Yes! Ten înseamnă zece.', rau: 'Ten înseamnă zece.' }, s: { obiecte: randCuv([['n', '🖐️🖐️']], 150, { m: 50 }) } },
  { c: 'B', q: { text: 'Ce urmează: seven, eight...?', var: ['nine', 'two', 'four'], corect: 'nine', bine: 'Corect! Seven, eight, nine!', rau: 'După eight vine nine.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Numărăm orice: mere, stele, pași. Numără cu mine treptele când urci scările: one, two, three!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: one, two, three, four, five, six, seven, eight, nine, ten!', s: { obiecte: [], card: { titlu: '⭐ 1 – 10', randuri: ['one, two, three, four, five', 'six, seven, eight, nine, ten'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'one 1, two 2, three 3, four 4, five 5, six 6, seven 7, eight 8, nine 9, ten 10.' });
  return [
    e('🍎🍎 Câte mere? (în engleză)', 'Câte mere sunt? Spune în engleză.', 'two', ['one', 'three']),
    e('Five înseamnă...', 'Ce înseamnă five?', 'cinci', ['patru', 'nouă']),
    e('Cum se spune opt?', 'Cum se spune opt în engleză?', 'eight', ['seven', 'nine']),
    e('one, two, ... ?', 'One, two, ce urmează?', 'three', ['five', 'ten']),
    e('⭐⭐⭐⭐ Câte stele? (în engleză)', 'Câte stele sunt? Spune în engleză.', 'four', ['six', 'two']),
  ];
}

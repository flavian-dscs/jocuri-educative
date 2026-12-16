// Limba engleză, clasa a II-a: Mâncare și băuturi (Food). Profesor: Feni.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'engleza-food', titlu: 'Food – Mâncarea în engleză', icon: '🍎', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: '2-engleza-mancarea', joc: '/games/quiz-arena/' };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hello', 'apple', 'apples', 'banana', 'bread', 'milk', 'cake', 'I like apples', 'I like cake', 'I like bread', 'I like', 'Yes', 'Very good', 'Perfect', 'Well done'];
export const CAPITOLE = ['Pornim', 'Cuvinte noi', 'I like', 'Regula'];

const M = { k: 'apple', e: '🍎', l: 'apple', x: 90, y: 100, m: 80 };
const B = { k: 'banana', e: '🍌', l: 'banana', x: 225, y: 100, m: 80 };
const P = { k: 'bread', e: '🍞', l: 'bread', x: 360, y: 100, m: 80 };
const L = { k: 'milk', e: '🥛', l: 'milk', x: 500, y: 100, m: 80 };
const T = { k: 'cake', e: '🍰', l: 'cake', x: 312, y: 290, m: 80 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi învățăm în engleză cum se numesc mâncărurile.' },
  { c: 'C', poza: 'bucuros', t: 'Super! Mi s-a făcut și foame!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite un măr. În engleză, mărul se numește apple. Spune cu mine: apple!', s: { obiecte: [M] } },
  { c: 'B', poza: 'arata', t: 'Pentru banană, cuvântul e aproape la fel ca la noi: banana!', s: { obiecte: [M, B] } },
  { c: 'B', poza: 'arata', t: 'Pâinea se numește bread. Iar laptele este milk.', s: { obiecte: [M, B, P, L] } },
  { c: 'B', q: { text: 'Cum se spune în engleză la „măr”?', rostit: 'Cum se spune în engleză la măr?', var: ['apple', 'bread', 'milk'], corect: 'apple', bine: 'Yes! Apple înseamnă măr.', rau: 'Mărul se spune apple.' }, s: { obiecte: cu([M, B, P, L], 'apple', { lumina: true, l: '?' }) } },
  { c: 'B', q: { text: 'Ce înseamnă „milk”?', rostit: 'Ce înseamnă milk?', var: ['lapte', 'pâine', 'apă'], corect: 'lapte', bine: 'Very good! Milk înseamnă lapte.', rau: 'Milk înseamnă lapte.' }, s: { obiecte: cu([M, B, P, L], 'milk', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spui ce îți place, spui: I like. De exemplu: I like apples. Adică: îmi plac merele.', s: { obiecte: [M], creta: ['I like apples.'], cretaY: 200 } },
  { c: 'C', poza: 'bucuros', t: 'I like cake! Îmi place tortul!', s: { obiecte: [M, { ...T, x: 520, y: 100 }], creta: ['I like apples.'] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Cake înseamnă tort sau prăjitură.', s: { creta: ['I like apples.', 'I like cake.'], cretaY: 170, obiecte: [{ ...M, y: 80 }, { ...T, x: 520, y: 80 }] } },
  { c: 'B', q: { text: 'Cum spui: „Îmi place pâinea”?', rostit: 'Cum spui: îmi place pâinea?', var: ['I like bread.', 'I like milk.', 'I like cake.'], corect: 'I like bread.', bine: 'Perfect! I like bread.', rau: 'Pâinea este bread, deci: I like bread.' }, s: { creta: [], obiecte: [{ ...P, x: 312 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm cuvintele noi.', s: { obiecte: [], card: { titlu: '⭐ Food – Mâncare', randuri: ['apple – măr, bread – pâine', 'milk – lapte, cake – tort', 'I like… = Îmi place…'] } } },
  { c: 'B', poza: 'bucuros', t: 'Well done, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'apple – măr, banana – banană, bread – pâine, milk – lapte, cake – tort' });
  return [
    e('bread = ?', 'Ce înseamnă bread?', 'pâine', ['lapte', 'tort']),
    e('lapte = ?', 'Cum se spune în engleză la lapte?', 'milk', ['cake', 'apple']),
    e('cake = ?', 'Ce înseamnă cake?', 'tort', ['măr', 'pâine']),
    e('🍌 = ?', 'Cum se spune în engleză la banană?', 'banana', ['bread', 'milk']),
    e('I like = ?', 'Ce înseamnă I like?', 'îmi place', ['nu vreau', 'am']),
    e('🍎 = ?', 'Cum se spune în engleză la măr?', 'apple', ['cake', 'banana']),
    e('pâine = ?', 'Cum se spune în engleză la pâine?', 'bread', ['milk', 'cake']),
  ];
}

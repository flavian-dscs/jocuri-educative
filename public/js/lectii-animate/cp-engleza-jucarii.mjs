// Limba modernă 1 (engleză), clasa pregătitoare: Jucăriile mele și personajele din desene animate. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-jucarii', titlu: 'My toys: jucăriile mele', icon: '🧸', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-jucarii-personaje'] };
export const STRAINE = ['I like my teddy bear', 'I like', 'teddy bear', 'ball', 'doll', 'car', 'train', 'cat', 'dog', 'Very good', 'Yes', 'Hello', 'My toys'];
export const CAPITOLE = ['Pornim', 'Jucăriile', 'Personajele', 'Regula'];

const ob = (k, e, l, x) => ({ k, e, l, x, y: 130, m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi vorbim despre jucării, în engleză!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea este ball. Păpușa este doll. Mașinuța este car. Trenulețul este train. Ursulețul este teddy bear.', s: { obiecte: [ob('minge', '⚽', 'ball', 90), ob('papusa', '🪆', 'doll', 200), ob('masina', '🚗', 'car', 312), ob('tren', '🚂', 'train', 424), ob('urs', '🧸', 'teddy bear', 534)] } },
  { c: 'B', q: { text: '⚽ Cum se spune minge în engleză?', rostit: 'Cum se spune minge în engleză?', var: ['ball', 'doll', 'car'], corect: 'ball', bine: 'Very good! Ball!', rau: 'Mingea se spune ball.' }, s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să spunem ce ne place, spunem I like. De exemplu: I like my teddy bear, adică îmi place ursulețul meu.', s: { obiecte: [{ k: 'd', e: '🧸', x: 312, y: 110, m: 100 }], creta: ['I like my teddy bear.'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'I like my car!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'În desenele animate, multe personaje sunt animale: o pisică, cat, sau un câine, dog.', s: { obiecte: [ob('pisica', '🐱', 'cat', 220), ob('caine', '🐶', 'dog', 404)], creta: [] } },
  { c: 'B', q: { text: '🐶 Cum se spune câine în engleză?', rostit: 'Cum se spune câine în engleză?', var: ['dog', 'cat', 'doll'], corect: 'dog', bine: 'Yes! Dog!', rau: 'Câinele se spune dog.' }, s: { obiecte: [{ k: 'd', e: '🐶', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: '🚗 Ce înseamnă car?', rostit: 'Ce înseamnă car?', var: ['mașinuță', 'păpușă', 'minge'], corect: 'mașinuță', bine: 'Corect!', rau: 'Car înseamnă mașină.' }, s: { obiecte: [{ k: 'd', e: '🚗', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: ball, doll, car, train, teddy bear. Și spunem I like, pentru ce ne place!', s: { obiecte: [], card: { titlu: '⭐ My toys', randuri: ['ball, doll, car', 'train, teddy bear', 'I like my…'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'ball: minge, doll: păpușă, car: mașinuță, train: tren, teddy bear: ursuleț, cat: pisică, dog: câine.' });
  return [
    e('🪆 Păpușa se spune...', 'Cum se spune păpușa în engleză?', 'doll', ['ball', 'train']),
    e('🚂 Trenul se spune...', 'Cum se spune trenul în engleză?', 'train', ['car', 'dog']),
    e('🐱 Cat înseamnă...', 'Ce înseamnă cat?', 'pisică', ['câine', 'urs']),
    e('🧸 Ursulețul se spune...', 'Cum se spune ursulețul în engleză?', 'teddy bear', ['doll', 'ball']),
    e('I like înseamnă...', 'Ce înseamnă I like?', 'îmi place', ['mă doare', 'la revedere']),
  ];
}

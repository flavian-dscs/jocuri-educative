// Limba modernă 1 (engleză), clasa I: Dă-mi, te rog! Cerem politicos un obiect (Can I have the…, please? Here you are. Thank you.). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-da-mi-te-rog', titlu: 'Can I have…, please? Cerem politicos', icon: '🙏', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['1-limba-moderna-da-mi-te-rog'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Can I have the pencil, please', 'Can I have the apple, please', 'Can I have the book, please', 'Can I have the ball, please', 'Can I have the', 'Here you are', 'Can I have', 'Very good', 'Well done', 'thank you', 'Goodbye', 'pencil', 'please', 'apple', 'Hello', 'book', 'ball', 'Yes'];
export const CAPITOLE = ['Pornim', 'Please și thank you', 'Can I have…?', 'Here you are!', 'Regula'];

const LUCRURI = rand([['creion', '✏️', 'pencil'], ['carte', '📖', 'book'], ['minge', '⚽', 'ball'], ['mar', '🍎', 'apple']], 130, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm să cerem frumos un lucru, în engleză, cu cuvintele magice.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Please înseamnă te rog. Thank you înseamnă mulțumesc. Sunt cuvinte magice și în engleză!', s: { obiecte: [{ k: 'magic', e: '✨', x: 312, y: 110, m: 100 }], creta: ['please: te rog', 'thank you: mulțumesc'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ce înseamnă please?', var: ['te rog', 'mulțumesc', 'pa'], corect: 'te rog', bine: 'Very good! Please înseamnă te rog.', rau: 'Please înseamnă te rog.' }, s: { obiecte: [], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să cerem un lucru, spunem: Can I have the pencil, please? Adică: îmi dai creionul, te rog?', s: { obiecte: [{ k: 'creion', e: '✏️', l: 'pencil', x: 312, y: 120, m: 110 }], creta: ['Can I have the pencil, please?'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Putem cere orice lucru: Can I have the book, please? Can I have the ball, please?', s: { obiecte: LUCRURI, creta: ['Can I have the …, please?'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Can I have the apple, please?' },
  { c: 'B', q: { text: '📖 Vrei cartea. Can I have the ..., please?', rostit: 'Vrei cartea. Ce cuvânt lipsește: Can I have the, please?', var: ['book', 'ball', 'pencil'], corect: 'book', bine: 'Well done! Can I have the book, please?', rau: 'Cartea se spune book: Can I have the book, please?' }, s: { obiecte: [{ k: 'carte', e: '📖', l: 'book', x: 312, y: 140, m: 120, lumina: true }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când dăm lucrul, spunem: Here you are! Adică: poftim! Iar cel care primește spune: Thank you!', s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 120, m: 110 }], creta: ['Here you are!', 'Thank you!'], cretaY: 270 } },
  { c: 'C', poza: 'arata', t: 'Can I have the pencil, please?' },
  { c: 'B', poza: 'bucuros', t: 'Here you are!' },
  { c: 'C', poza: 'bucuros', t: 'Thank you, Feni!' },
  { c: 'B', q: { text: '⚽ Îi dai prietenului mingea. Ce spui?', rostit: 'Îi dai prietenului mingea. Ce spui?', var: ['Here you are!', 'Thank you!', 'Please!'], corect: 'Here you are!', bine: 'Very good! Here you are!', rau: 'Când dăm un lucru, spunem Here you are!' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: '✏️ Primești creionul. Ce spui?', rostit: 'Primești creionul. Ce spui?', var: ['Thank you!', 'Here you are!', 'Goodbye!'], corect: 'Thank you!', bine: 'Yes! Thank you!', rau: 'Când primim un lucru, spunem Thank you!' }, s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cerem cu Can I have și please, dăm cu Here you are, iar când primim spunem Thank you.', s: { obiecte: [], card: { titlu: '⭐ Cerem politicos', randuri: ['Can I have the pencil, please?', 'Here you are!', 'Thank you!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'please: te rog, thank you: mulțumesc, Here you are: poftim. Cerem cu Can I have the…, please?' });
  return [
    e('Please înseamnă...', 'Ce înseamnă please?', 'te rog', ['mulțumesc', 'poftim']),
    e('Thank you înseamnă...', 'Ce înseamnă thank you?', 'mulțumesc', ['te rog', 'bună ziua']),
    e('Here you are! înseamnă...', 'Ce înseamnă Here you are?', 'poftim', ['la revedere', 'te rog']),
    e('✏️ Vrei creionul. Can I have the ..., please?', 'Vrei creionul. Ce cuvânt lipsește: Can I have the, please?', 'pencil', ['book', 'ball']),
    e('Primești ce ai cerut. Spui...', 'Primești ce ai cerut. Ce spui?', 'Thank you!', ['Here you are!', 'Hello!']),
    e('🍎 Apple înseamnă...', 'Ce înseamnă apple?', 'măr', ['minge', 'carte']),
  ];
}

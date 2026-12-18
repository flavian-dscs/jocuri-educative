// Limba modernă 1 (engleză), clasa pregătitoare: Ce este aceasta? Obiectele din clasă. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-clasa', titlu: 'What is this? Obiectele din clasă', icon: '✏️', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-ce-este-aceasta'] };
export const STRAINE = ['What is this', "It's a pencil", "It's a book", "It's a bag", "It's a chair", "It's a", 'a pencil', 'a book', 'a bag', 'a chair', 'pencil', 'book', 'bag', 'chair', 'Very good', 'Yes', 'Hello', 'Goodbye', 'Jump'];
export const CAPITOLE = ['Pornim', 'Lucrurile din clasă', 'What is this?', 'Regula'];

const ob = (k, e, l, x) => ({ k, e, l, x, y: 130, m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi ne uităm prin clasă și spunem în engleză ce vedem.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Creionul este pencil. Cartea este book. Ghiozdanul este bag. Scaunul este chair.', s: { obiecte: [ob('creion', '✏️', 'pencil', 120), ob('carte', '📖', 'book', 250), ob('ghiozdan', '🎒', 'bag', 380), ob('scaun', '🪑', 'chair', 510)] } },
  { c: 'B', q: { text: '📖 Cum se spune carte în engleză?', rostit: 'Cum se spune carte în engleză?', var: ['book', 'bag', 'chair'], corect: 'book', bine: 'Very good! Book!', rau: 'Cartea se spune book.' }, s: { obiecte: [{ k: 'd', e: '📖', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să întrebăm ce este un lucru, spunem: What is this? Și răspundem: It\'s a pencil, adică este un creion.', s: { obiecte: [{ k: 'd', e: '✏️', x: 312, y: 110, m: 100 }], creta: ['What is this?', "It's a pencil."], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: "What is this? It's a bag!" },
  { c: 'B', poza: 'bucuros', t: 'Very good! Ai întrebat și ai răspuns singur.', s: { obiecte: [{ k: 'd', e: '🎒', x: 312, y: 130, m: 120 }], creta: [] } },
  { c: 'B', q: { text: '🪑 What is this?', rostit: 'What is this?', var: ["It's a chair.", "It's a book.", "It's a pencil."], corect: "It's a chair.", bine: "Yes! It's a chair.", rau: "Scaunul este chair: It's a chair." }, s: { obiecte: [{ k: 'd', e: '🪑', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce înseamnă bag?', var: ['ghiozdan', 'carte', 'creion'], corect: 'ghiozdan', bine: 'Corect! Bag este ghiozdanul.', rau: 'Bag înseamnă ghiozdan.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: "Ține minte: întrebăm What is this? și răspundem It's a, plus numele lucrului.", s: { obiecte: [], card: { titlu: '⭐ What is this?', randuri: ['pencil: creion, book: carte', 'bag: ghiozdan, chair: scaun', "It's a pencil."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "pencil: creion, book: carte, bag: ghiozdan, chair: scaun. Răspundem cu It's a…" });
  return [
    e('✏️ What is this?', 'What is this? Un creion.', "It's a pencil.", ["It's a bag.", "It's a chair."]),
    e('🎒 What is this?', 'What is this? Un ghiozdan.', "It's a bag.", ["It's a book.", "It's a pencil."]),
    e('Chair înseamnă...', 'Ce înseamnă chair?', 'scaun', ['carte', 'creion']),
    e('📖 Cartea se spune...', 'Cum se spune cartea în engleză?', 'book', ['bag', 'pencil']),
    e('Ca să întrebăm ce este un lucru, spunem...', null, 'What is this?', ['Goodbye!', 'Jump!']),
  ];
}

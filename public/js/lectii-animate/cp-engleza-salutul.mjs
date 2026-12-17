// Limba modernă 1 (engleză), clasa pregătitoare: Salutul: Hello! Goodbye! How are you? Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-salutul', titlu: 'Hello! Salutăm în engleză', icon: '👋', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-salutul'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hello', 'Hi', 'Goodbye', 'Bye-bye', 'Good morning', 'How are you', "I'm fine, thank you", "I'm fine", 'thank you', 'Very good', 'Yes'];
export const CAPITOLE = ['Pornim', 'Hello și Goodbye', 'How are you?', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi salutăm în engleză!' },
  { c: 'C', poza: 'bucuros', t: 'Hello, Feni!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când ne întâlnim, spunem Hello sau Hi. Și facem cu mâna!', s: { obiecte: [{ k: 'd', e: '👋', x: 312, y: 120, m: 110 }], creta: ['Hello! Hi!'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Dimineața putem spune Good morning. Când plecăm, spunem Goodbye sau Bye-bye.', s: { obiecte: rand([['soare', '🌅'], ['pa', '🚪']], 120, { m: 100 }), creta: ['Good morning! Goodbye!'], cretaY: 280 } },
  { c: 'B', q: { text: '🚪 Pleci acasă. Ce spui?', rostit: 'Pleci acasă. Ce spui?', var: ['Goodbye!', 'Hello!', 'Good morning!'], corect: 'Goodbye!', bine: 'Very good! Goodbye!', rau: 'Când plecăm spunem Goodbye.' }, s: { obiecte: [{ k: 'd', e: '🚪', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'B', q: { text: '🌅 E dimineață și intri în clasă. Ce spui?', rostit: 'E dimineață și intri în clasă. Ce spui?', var: ['Good morning!', 'Goodbye!', 'Bye-bye!'], corect: 'Good morning!', bine: 'Yes! Good morning!', rau: 'Dimineața spunem Good morning.' }, s: { obiecte: [{ k: 'd', e: '🌅', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să întrebăm ce mai face cineva, spunem How are you? Iar răspunsul este: I\'m fine, thank you!', s: { obiecte: [{ k: 'd', e: '😊', x: 312, y: 120, m: 110 }], creta: ['How are you?', "I'm fine, thank you!"], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: 'How are you, Feni?' },
  { c: 'B', poza: 'bucuros', t: "I'm fine, thank you! Very good!" },
  { c: 'B', q: { text: 'Cineva te întreabă: How are you? Ce răspunzi?', var: ["I'm fine, thank you!", 'Goodbye!', 'Good morning!'], corect: "I'm fine, thank you!", bine: "Very good! I'm fine, thank you!", rau: "La How are you răspundem I'm fine, thank you." }, s: { obiecte: [], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: Hello când venim, Goodbye când plecăm, și How are you ca să întrebăm ce mai face cineva.', s: { obiecte: [], card: { titlu: '⭐ Salutul', randuri: ['Hello! Hi!', 'Good morning!', 'Goodbye! Bye-bye!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hello când venim, Goodbye când plecăm. La How are you răspundem I\'m fine, thank you.' });
  return [
    e('👋 Te întâlnești cu un prieten. Spui...', 'Te întâlnești cu un prieten. Ce spui?', 'Hello!', ['Goodbye!', 'thank you']),
    e('🚪 Pleci de la școală. Spui...', 'Pleci de la școală. Ce spui?', 'Bye-bye!', ['Hello!', 'Good morning!']),
    e('How are you?', 'How are you? Ce răspunzi?', "I'm fine, thank you!", ['Hello!', 'Goodbye!']),
    e('🌅 Dimineața spunem...', 'Ce spunem dimineața?', 'Good morning!', ['Goodbye!', 'Bye-bye!']),
    e('Thank you înseamnă...', 'Ce înseamnă thank you?', 'mulțumesc', ['bună ziua', 'la revedere']),
  ];
}

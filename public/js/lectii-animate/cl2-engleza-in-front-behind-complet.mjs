// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: în fața, în spatele, lângă, între (in front of, behind,
// next to, between); Where is the dog? It’s in front of the house. Is the dog behind the house? No, it isn’t.; cum vedem
// pe desen ce e în față și ce e în spate; instrucțiuni de desen și de colorat (Draw a tree behind the house. Colour the
// sun yellow.); capcanele: in front of are trei cuvinte (nu uităm of), in front of nu e același lucru cu in, between cere
// două lucruri legate cu and; aplicăm: desenăm o curte întreagă după instrucțiuni. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-in-front-behind-complet', baza: 'cl2-engleza-in-front-behind', titlu: 'In front of, behind: desenăm după instrucțiuni', icon: '🏠', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-in-fata-in-spatele'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['The cat is between the dog and the tree', 'Is the tree in front of the house', 'Draw a dog in front of the house', 'The dog is in front of the house', 'The girl is in front of the tree', 'The dog in front of the house', 'The dog is in front the house', 'between the dog and the tree', 'Draw a tree behind the house', 'The tree is behind the house', 'Draw a sun next to the tree', 'Is the dog behind the house', 'The girl is behind the tree', 'Draw a cat next to the dog', 'It’s in front of the house', 'The cat is next to the dog', 'It’s in front of the dog', 'The dog is in the house', 'Colour the sun yellow', 'Colour the tree green', 'in front of the house', 'It’s behind the house', 'It’s next to the dog', 'Colour the ball red', 'It’s behind the dog', 'in front the house', 'It’s in the house', 'Where is the ball', 'Where is the cat', 'Where is the dog', 'Draw a house', 'No, it isn’t', 'Draw a ball', 'Draw a tree', 'In front of', 'Where is it', 'Draw a sun', 'Yes, it is', 'on, under', 'Very good', 'Well done', 'Where is', 'between', 'next to', 'Behind', 'colour', 'green', 'Hello', 'Draw', 'tree', 'and', 'Yes', 'in', 'of'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const CASA = { k: 'casa', e: '🏠', l: 'house', x: 312, y: 150, m: 130 };
const COPAC = { k: 'copac', e: '🌳', l: 'tree', x: 400, y: 110, m: 140 };
const CAINE = { k: 'caine', e: '🐶', l: 'dog', x: 312, y: 250, m: 70 };
const PISICA = { k: 'pisica', e: '🐱', l: 'cat', x: 420, y: 250, m: 60 };
const SOARE = { k: 'soare', e: '☀️', l: 'sun', x: 545, y: 70, m: 70 };
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 26, x, y, ...alt });
// rândul pentru between: câinele, pisica la mijloc, copacul
const RAND = [{ ...CAINE, x: 140, y: 150, m: 100 }, { ...PISICA, x: 312, y: 160, m: 90 }, { ...COPAC, x: 484, y: 140, m: 140 }];
// desenul din dictare, pas cu pas
const D_COPAC = { ...COPAC, x: 380, y: 100, m: 130 };
const D_CASA = { ...CASA, x: 312, y: 140, m: 120 };
const D_CAINE = { ...CAINE, x: 312, y: 245, m: 60 };
const D_PISICA = { ...PISICA, x: 410, y: 245, m: 55 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre în fața, în spatele și lângă. La sfârșit desenăm o curte întreagă, după instrucțiuni în engleză.', s: { obiecte: [{ k: 'titlu', e: '🏠', x: 312, y: 130, m: 130 }, { k: 'creion', e: '🖍️', x: 470, y: 210, m: 70 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja on, under și in. Azi învățăm alte cuvinte pentru locuri?' },
  { c: 'B', poza: 'arata', t: 'Da! Cu ele spui unde stă ceva față de alt lucru. Te ajută la joacă, la desen și când îți cauți lucrurile.', s: { obiecte: [D_COPAC, D_CASA, D_CAINE], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'In front of înseamnă în fața. Câinele stă în fața casei: The dog is in front of the house.', s: { obiecte: [CASA, CAINE], creta: ['The dog is in front of the house.'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Behind înseamnă în spatele. Copacul e în spatele casei: The tree is behind the house. De aceea casa acoperă o parte din copac.', s: { obiecte: [COPAC, CASA, CAINE], creta: ['The tree is behind the house.'], cretaY: 340 } },
  { c: 'B', q: { text: '🌳 Copacul e în spatele casei. The tree is ... the house.', rostit: 'Copacul e în spatele casei. Ce cuvânt alegi?', var: ['behind', 'in front of', 'next to'], corect: 'behind', bine: 'Very good! În spatele se spune behind: The tree is behind the house.', rau: 'În spatele se spune behind: The tree is behind the house.' }, s: { obiecte: [{ ...COPAC, lumina: true }, CASA, CAINE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Next to înseamnă lângă. Pisica a venit lângă câine: The cat is next to the dog.', s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 100 }, { ...PISICA, x: 394, y: 150, m: 100 }], creta: ['The cat is next to the dog.'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Când ceva stă la mijloc, între două lucruri, spunem between. Pisica e între câine și copac: The cat is between the dog and the tree.', s: { obiecte: RAND, creta: ['The cat is between the dog and the tree.'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce înseamnă next to?', var: ['lângă', 'în spatele', 'între'], corect: 'lângă', bine: 'Yes! Next to înseamnă lângă. Între se spune between.', rau: 'Next to înseamnă lângă. Behind înseamnă în spatele, iar between înseamnă între.' }, s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 100 }, { ...PISICA, x: 394, y: 150, m: 100, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întrebăm cu Where is: Where is the dog? It’s in front of the house. Sau întrebăm cu da și nu: Is the dog behind the house? No, it isn’t.', s: { obiecte: [{ ...COPAC, x: 345, y: 55, m: 70 }, { ...CASA, x: 312, y: 75, m: 70, l: '' }, { ...CAINE, x: 312, y: 125, m: 34, l: '' }], creta: ['Where is the dog?', "It's in front of the house.", 'Is the dog behind the house?', "No, it isn't."], cretaY: 170 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Uită-te la fată și la copac. Unde stă fata?', s: { obiecte: [{ k: 'copac', e: '🌳', l: 'tree', x: 312, y: 130, m: 170 }, { k: 'fata', e: '👧', l: 'girl', x: 300, y: 220, m: 90 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'The girl is behind the tree!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Uită-te bine: fata se vede întreagă și acoperă o parte din copac. Deci e în fața copacului: The girl is in front of the tree.', s: { obiecte: [{ k: 'copac', e: '🌳', l: 'tree', x: 312, y: 130, m: 170 }, { k: 'fata', e: '👧', l: 'girl', x: 300, y: 220, m: 90, lumina: true }], creta: ['The girl is in front of the tree.'], cretaY: 340 } },
  { c: 'B', q: { text: '⚽ Where is the ball?', rostit: 'Where is the ball? Uită-te la tablă.', var: ['It’s next to the dog.', 'It’s behind the dog.', 'It’s in front of the dog.'], corect: 'It’s next to the dog.', bine: 'Well done! Mingea stă alături de câine: It’s next to the dog.', rau: 'Mingea nu e nici în față, nici în spate, ci alături. Lângă se spune next to: It’s next to the dog.' }, s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 110 }, { k: 'minge', e: '⚽', x: 380, y: 175, m: 60, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru desen mai avem nevoie de două cuvinte. Draw înseamnă desenează, iar colour înseamnă colorează. Draw a ball. Colour the ball red.', s: { obiecte: [{ k: 'minge', e: '⚪', x: 200, y: 140, m: 100 }, { k: 'mingerosie', e: '🔴', x: 424, y: 140, m: 100 }], creta: ['Draw a ball.', 'Colour the ball red.'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Draw a sun. Colour the sun yellow! Asta e ușor.', s: { obiecte: [{ ...SOARE, x: 312, y: 140, m: 120 }], creta: ['Draw a sun.', 'Colour the sun yellow.'], cretaY: 290 } },
  { c: 'B', q: { text: '🌳 Colour the tree green. Ce faci?', rostit: 'Colour the tree green. Ce faci?', var: ['Colorez copacul cu verde.', 'Desenez o casă verde.', 'Colorez soarele cu verde.'], corect: 'Colorez copacul cu verde.', bine: 'Very good! Colour înseamnă colorează, tree înseamnă copac, iar green înseamnă verde.', rau: 'Colour the tree green înseamnă: colorează copacul cu verde. Tree este copacul.' }, s: { obiecte: [{ k: 'copac', e: '🌳', x: 312, y: 150, m: 150 }], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: in front of are trei cuvinte. Nu uita cuvântul of de la sfârșit! Spunem in front of the house, nu in front the house.', s: { obiecte: [cart('gresit', 'in front the house', 312, 110, { tai: true }), cart('corect', 'in front of the house', 312, 220, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: in front of nu e același lucru cu in. The dog is in the house: câinele e înăuntru. The dog is in front of the house: câinele e afară, în fața casei.', s: { obiecte: [{ k: 'casa1', e: '🏠', l: 'in the house', x: 170, y: 140, m: 120 }, { k: 'caine1', e: '🐶', x: 170, y: 160, m: 36 }, { k: 'casa2', e: '🏠', l: 'in front of the house', x: 454, y: 140, m: 120 }, { k: 'caine2', e: '🐶', x: 454, y: 250, m: 50 }], creta: [] } },
  { c: 'B', q: { text: '🐶 Câinele e afară, în fața casei. The dog is ... the house.', rostit: 'Câinele e afară, în fața casei. Ce cuvinte alegi?', var: ['in front of', 'in', 'behind'], corect: 'in front of', bine: 'Very good! Câinele e afară, în fața casei: The dog is in front of the house.', rau: 'In ar însemna că e înăuntru. Câinele e afară, în fața casei: in front of.' }, s: { obiecte: [CASA, { ...CAINE, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: between are nevoie de două lucruri, legate cu and. Spunem between the dog and the tree. Nu uita and!', s: { obiecte: RAND, creta: ['between the dog and the tree'], cretaY: 320 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum desenăm o curte întreagă! Ia o foaie și ascultă. Draw a house. Draw a tree behind the house.', s: { obiecte: [D_COPAC, D_CASA], creta: ['Draw a house.', 'Draw a tree behind the house.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Mai departe: Draw a dog in front of the house. Draw a cat next to the dog.', s: { obiecte: [D_COPAC, D_CASA, D_CAINE, D_PISICA], creta: ['Draw a dog in front of the house.', 'Draw a cat next to the dog.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Și ultima: Draw a sun next to the tree. Colour the sun yellow.', s: { obiecte: [D_COPAC, D_CASA, D_CAINE, D_PISICA, SOARE], creta: ['Draw a sun next to the tree.', 'Colour the sun yellow.'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'Am terminat! Am desenat tot: casa, copacul, câinele, pisica și soarele.' },
  { c: 'B', q: { text: '🐱 Where is the cat?', rostit: 'Where is the cat? Uită-te la desen.', var: ['It’s next to the dog.', 'It’s behind the house.', 'It’s in the house.'], corect: 'It’s next to the dog.', bine: 'Well done! Pisica stă lângă câine: It’s next to the dog.', rau: 'Pisica stă lângă câine, iar lângă se spune next to: It’s next to the dog.' }, s: { obiecte: [D_COPAC, D_CASA, D_CAINE, { ...D_PISICA, lumina: true }, SOARE], creta: [] } },
  { c: 'B', q: { text: 'Is the tree in front of the house?', rostit: 'Is the tree in front of the house? Uită-te la desen.', var: ['No, it isn’t.', 'Yes, it is.'], corect: 'No, it isn’t.', bine: 'Very good! Copacul e în spatele casei: No, it isn’t. It’s behind the house.', rau: 'Casa acoperă copacul, deci copacul e în spate: No, it isn’t. It’s behind the house.' }, s: { obiecte: [{ ...D_COPAC, lumina: true }, D_CASA, D_CAINE, D_PISICA, SOARE], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: in front of, în fața; behind, în spatele; next to, lângă; between, între. Iar draw înseamnă desenează, și colour, colorează. Dă-i unui prieten instrucțiunile tale de desen!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Where is it?', randuri: ['in front of: în fața · behind: în spatele', 'next to: lângă · between: între', 'Where is the dog? It’s in front of the house.', 'Draw a tree behind the house.', 'Colour the sun yellow.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'in front of: în fața, behind: în spatele, next to: lângă, between: între. Draw înseamnă desenează, colour înseamnă colorează.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Behind înseamnă...', 'Ce înseamnă behind?', 'în spatele', ['în fața', 'lângă']),
    b('In front of înseamnă...', 'Ce înseamnă in front of?', 'în fața', ['în spatele', 'înăuntru']),
    b('Next to înseamnă...', 'Ce înseamnă next to?', 'lângă', ['între', 'sub']),
    // mediu
    e('Draw a tree. înseamnă...', 'Ce înseamnă: Draw a tree?', 'Desenează un copac.', ['Colorează un copac.', 'Udă un copac.'], 'Draw înseamnă desenează, iar tree înseamnă copac.'),
    e('🐱 Pisica stă între câine și copac. The cat is ... the dog and the tree.', 'Pisica stă între câine și copac. Ce cuvânt alegi?', 'between', ['behind', 'in front of'], 'Între două lucruri se spune between: between the dog and the tree.'),
    e('☀️ Colour the sun yellow. Cu ce culoare colorezi soarele?', 'Colour the sun yellow. Cu ce culoare colorezi soarele?', 'galben', ['verde', 'roșu'], 'Yellow înseamnă galben.'),
    // de gândire
    e('Care propoziție e corectă?', null, 'The dog is in front of the house.', ['The dog is in front the house.', 'The dog in front of the house.'], 'In front of are trei cuvinte, iar propoziția are nevoie de is: The dog is in front of the house.'),
    e('🏠 Câinele e înăuntru, în casă. The dog is ... the house.', 'Câinele e înăuntru, în casă. Ce cuvânt alegi?', 'in', ['in front of', 'behind'], 'Înăuntru se spune in: The dog is in the house. In front of înseamnă afară, în fața casei.'),
  ];
}

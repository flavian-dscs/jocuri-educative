// Limba modernă 1 (engleză), clasa a II-a: În fața, în spatele, lângă (in front of, behind, next to) și desenăm după instrucțiuni (Draw a tree behind the house.). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-in-front-behind', titlu: 'In front of, behind: desenăm după instrucțiuni', icon: '🏠', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-in-fata-in-spatele'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Draw a dog in front of the house', 'The dog is in front of the house', 'Draw a tree behind the house', 'The tree is behind the house', 'Draw a sun next to the tree', 'I am in front of the board', 'The cat is next to the dog', "It's next to the dog", 'Next to the tree', 'Where is the cat', 'Draw a house', 'In front of', 'The tree is', 'Where is it', 'The cat is', 'The dog is', 'the house', 'Very good', 'Well done', 'next to', 'the dog', 'Behind', 'Hello', 'under', 'Draw', 'Yes'];
export const CAPITOLE = ['Pornim', 'In front of și behind', 'Next to', 'Desenăm!', 'Regula'];

const CASA = { k: 'casa', e: '🏠', l: 'house', x: 312, y: 150, m: 130 };
const COPAC = { k: 'copac', e: '🌳', l: 'tree', x: 400, y: 110, m: 140 };
const CAINE = { k: 'caine', e: '🐶', l: 'dog', x: 312, y: 250, m: 70 };
const PISICA = { k: 'pisica', e: '🐱', l: 'cat', x: 400, y: 250, m: 70 };
const SOARE = { k: 'soare', e: '☀️', l: 'sun', x: 540, y: 80, m: 70 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi învățăm să spunem în engleză în fața, în spatele și lângă. La final desenăm după instrucțiuni!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'In front of înseamnă în fața. Câinele stă în fața casei: The dog is in front of the house.', s: { obiecte: [CASA, CAINE], creta: ['The dog is in front of the house.'], cretaY: 350 } },
  { c: 'B', poza: 'arata', t: 'Behind înseamnă în spatele. Copacul e în spatele casei: The tree is behind the house.', s: { obiecte: [COPAC, CASA, CAINE], creta: ['The tree is behind the house.'], cretaY: 350 } },
  { c: 'B', q: { text: '🌳 Copacul e în spatele casei. The tree is ... the house.', rostit: 'Copacul e în spatele casei. Ce cuvânt alegi?', var: ['behind', 'in front of', 'next to'], corect: 'behind', bine: 'Very good! The tree is behind the house.', rau: 'În spatele se spune behind: The tree is behind the house.' }, s: { obiecte: [{ ...COPAC, lumina: true }, CASA, CAINE], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Și eu stau acum în fața tablei: I am in front of the board!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Next to înseamnă lângă. Pisica stă lângă câine: The cat is next to the dog.', s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 100 }, { ...PISICA, x: 394, y: 150, m: 100 }], creta: ['The cat is next to the dog.'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Întrebăm tot așa: Where is the cat? Și răspundem: It\'s next to the dog.', s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 100 }, { ...PISICA, x: 394, y: 150, m: 100 }], creta: ['Where is the cat?', "It's next to the dog."], cretaY: 300 } },
  { c: 'B', q: { text: 'Ce înseamnă next to?', var: ['lângă', 'în spatele', 'în fața'], corect: 'lângă', bine: 'Yes! Next to înseamnă lângă.', rau: 'Next to înseamnă lângă. Behind înseamnă în spatele.' }, s: { obiecte: [{ ...CAINE, x: 230, y: 150, m: 100 }, { ...PISICA, x: 394, y: 150, m: 100, lumina: true }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum desenăm după instrucțiuni! Draw înseamnă desenează. Draw a house! Desenează o casă!', s: { obiecte: [CASA], creta: ['Draw a house.'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Draw a tree behind the house. Draw a sun next to the tree. Desenăm copacul în spatele casei și soarele lângă copac.', s: { obiecte: [COPAC, CASA, SOARE], creta: ['Draw a tree behind the house.', 'Draw a sun next to the tree.'], cretaY: 310 } },
  { c: 'C', poza: 'bucuros', t: 'Draw a dog in front of the house! Gata, am desenat și câinele!', s: { obiecte: [COPAC, CASA, SOARE, CAINE], creta: [] } },
  { c: 'B', q: { text: '☀️ Draw a sun next to the tree. Unde desenezi soarele?', rostit: 'Draw a sun next to the tree. Unde desenezi soarele?', var: ['lângă copac', 'în spatele casei', 'în fața casei'], corect: 'lângă copac', bine: 'Well done! Next to the tree: lângă copac.', rau: 'Next to înseamnă lângă: soarele stă lângă copac.' }, s: { obiecte: [COPAC, CASA, { ...SOARE, lumina: true }, CAINE] } },
  { c: 'B', q: { text: '🐶 Câinele e în fața casei. The dog is ... the house.', rostit: 'Câinele e în fața casei. Ce cuvinte alegi?', var: ['in front of', 'behind', 'next to'], corect: 'in front of', bine: 'Very good! The dog is in front of the house.', rau: 'În fața se spune in front of: The dog is in front of the house.' }, s: { obiecte: [COPAC, CASA, SOARE, { ...CAINE, lumina: true }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: in front of, în fața; behind, în spatele; next to, lângă. Iar draw înseamnă desenează. Cere-i unui prieten să deseneze după instrucțiunile tale!', s: { obiecte: [], card: { titlu: '⭐ Where is it?', randuri: ['in front of: în fața', 'behind: în spatele, next to: lângă', 'Draw a tree behind the house.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'in front of: în fața, behind: în spatele, next to: lângă. Draw înseamnă desenează: Draw a house! Desenează o casă!' });
  return [
    e('Behind înseamnă...', 'Ce înseamnă behind?', 'în spatele', ['în fața', 'lângă']),
    e('In front of înseamnă...', 'Ce înseamnă in front of?', 'în fața', ['în spatele', 'sub']),
    e('Next to înseamnă...', 'Ce înseamnă next to?', 'lângă', ['pe', 'departe']),
    e('Draw a house! înseamnă...', 'Ce înseamnă Draw a house?', 'Desenează o casă!', ['Deschide ușa!', 'Mergi acasă!']),
    e('🌳 Copacul e în spatele casei. The tree is ... the house.', 'Copacul e în spatele casei. Ce cuvânt alegi?', 'behind', ['next to', 'in front of']),
    e('🐱 Pisica stă lângă câine. The cat is ... the dog.', 'Pisica stă lângă câine. Ce cuvinte alegi?', 'next to', ['behind', 'under']),
  ];
}

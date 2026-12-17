// Limba modernă 1 (engleză), clasa a II-a: Cine are…? Ce ai în mână? (I have got a…, Tom has got a…, Who has got a ball? I have! What have you got in your hand?). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-have-got', titlu: 'Who has got…? Ce ai în mână?', icon: '✋', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-cine-are'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I have got a pencil and a ruler', 'What have you got in your hand', 'Who has got a pencil', 'I have got a pencil', 'Ana has got a doll', 'I have got a ruler', 'Tom has got a ball', 'Who has got a ball', 'I have got a ball', 'I have got a book', 'Who has got a key', 'I have got a key', 'I have got a', 'Ana has got', 'got a ruler', 'Tom has got', 'got a doll', 'I have got', 'got a key', 'Thank you', 'Very good', 'Well done', 'Have got', 'has got', 'Tom has', 'I have', 'pencil', 'a key', 'Hello', 'ruler', 'book', 'Hand', 'have', 'has', 'key', 'Yes'];
export const CAPITOLE = ['Pornim', 'I have got', 'Who has got…?', 'In your hand', 'Regula'];

const TOM = { k: 'tom', e: '👦', l: 'Tom', x: 200, y: 120, m: 110 };
const ANA = { k: 'ana', e: '👧', l: 'Ana', x: 424, y: 120, m: 110 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi ne jucăm de-a cine ce are, în engleză. Învățăm să întrebăm și să răspundem.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să spunem ce avem, folosim I have got. I have got a pencil: am un creion.', s: { obiecte: [{ k: 'creion', e: '✏️', l: 'pencil', x: 312, y: 130, m: 110 }], creta: ['I have got a pencil.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Mai am o carte: I have got a book. Și o riglă: I have got a ruler.', s: { obiecte: [{ k: 'creion', e: '✏️', l: 'pencil', x: 156, y: 130, m: 90 }, { k: 'carte', e: '📖', l: 'book', x: 312, y: 130, m: 90 }, { k: 'rigla', e: '📏', l: 'ruler', x: 468, y: 130, m: 90 }], creta: ['I have got a book.', 'I have got a ruler.'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'I have got a pencil and a ruler!' },
  { c: 'B', q: { text: '📏 Ai o riglă. I have got a...', rostit: 'Ai o riglă. Cum termini: I have got a?', var: ['ruler', 'book', 'pencil'], corect: 'ruler', bine: 'Very good! I have got a ruler.', rau: 'Rigla se spune ruler: I have got a ruler.' }, s: { obiecte: [{ k: 'rigla', e: '📏', x: 312, y: 150, m: 120, lumina: true }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să aflăm cine are un lucru, întrebăm: Who has got a ball? Adică: cine are o minge?', s: { obiecte: [TOM, ANA, { k: 'minge', e: '⚽', x: 312, y: 60, m: 60 }], creta: ['Who has got a ball?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Cine are mingea ridică mâna și spune: I have got a ball! Sau, mai scurt: I have! Iar despre altcineva spunem: Tom has got a ball.', s: { obiecte: [TOM, ANA, { k: 'minge', e: '⚽', x: 200, y: 210, m: 60 }], creta: ['I have got a ball! I have!', 'Tom has got a ball.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Atenție: despre mine spun I have got. Despre altcineva spun has got: Tom has got, Ana has got.', s: { obiecte: [TOM, ANA, { k: 'minge', e: '⚽', x: 200, y: 210, m: 60 }, { k: 'papusa', e: '🪆', x: 424, y: 210, m: 60 }], creta: ['I have got…', 'Tom has got… Ana has got…'], cretaY: 310 } },
  { c: 'B', q: { text: '👧 Ana are o păpușă. Ana ... got a doll.', rostit: 'Ana are o păpușă. Ce cuvânt alegi: have sau has?', var: ['has', 'have'], corect: 'has', bine: 'Very good! Ana has got a doll.', rau: 'Despre altcineva spunem has: Ana has got a doll.' }, s: { obiecte: [{ ...ANA, x: 312, lumina: true }, { k: 'papusa', e: '🪆', x: 312, y: 230, m: 60 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc de ghicit! Țin ceva ascuns în mână și te întreb: What have you got in your hand? Adică: ce ai în mână?', s: { obiecte: [{ k: 'mana', e: '✊', x: 312, y: 130, m: 120 }], creta: ['What have you got in your hand?'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'I have got a key!', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 150, m: 120 }, { k: 'cheie', e: '🔑', l: 'key', x: 312, y: 90, m: 60 }], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Well done! O cheie se spune a key. Acum e rândul tău să întrebi un prieten.' },
  { c: 'B', q: { text: 'What have you got in your hand? înseamnă...', rostit: 'Ce înseamnă: What have you got in your hand?', var: ['Ce ai în mână?', 'Cine are o minge?', 'Unde e mâna?'], corect: 'Ce ai în mână?', bine: 'Yes! Hand înseamnă mână.', rau: 'What have you got in your hand? înseamnă: ce ai în mână?' }, s: { obiecte: [{ k: 'mana', e: '✊', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: '⚽ Who has got a ball? Tu ai mingea. Ce răspunzi?', rostit: 'Who has got a ball? Tu ai mingea. Ce răspunzi?', var: ['I have!', 'Tom has!', 'Thank you!'], corect: 'I have!', bine: 'Very good! I have! Adică: eu am!', rau: 'Mingea e la tine, așa că răspunzi: I have!' }, s: { obiecte: [{ k: 'minge', e: '⚽', x: 312, y: 150, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: I have got, pentru mine; Tom has got, pentru altcineva. Întrebăm Who has got a ball? și What have you got in your hand?', s: { obiecte: [], card: { titlu: '⭐ Have got', randuri: ['I have got a pencil.', 'Tom has got a ball.', 'Who has got a key? I have!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'I have got: eu am. Tom has got: Tom are. Who has got a ball? înseamnă: cine are o minge? What have you got in your hand? înseamnă: ce ai în mână?' });
  return [
    e('I have got a book. înseamnă...', 'Ce înseamnă: I have got a book?', 'Am o carte.', ['Vreau o carte.', 'Citesc o carte.']),
    e('Who has got a pencil? înseamnă...', 'Ce înseamnă: Who has got a pencil?', 'Cine are un creion?', ['Unde e creionul?', 'Ce ai în mână?']),
    e('Tom ... got a key.', 'Tom are o cheie. Ce cuvânt alegi: have sau has?', 'has', ['have']),
    e('I ... got a ruler.', 'Eu am o riglă. Ce cuvânt alegi: have sau has?', 'have', ['has']),
    e('🔑 Key înseamnă...', 'Ce înseamnă key?', 'cheie', ['riglă', 'minge']),
    e('Hand înseamnă...', 'Ce înseamnă hand?', 'mână', ['picior', 'cap']),
  ];
}

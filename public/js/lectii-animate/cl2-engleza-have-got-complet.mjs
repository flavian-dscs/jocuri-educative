// Limba modernă 1 (engleză), clasa a II-a, varianta Completă: ce avem – I have got (eu), he / she / Tom has got
// (altcineva); ce nu avem: I haven’t got a dog; întrebăm: Have you got a pencil? Yes, I have. No, I haven’t.; Who has
// got a ball? I have!; capcanele: have sau has, răspunsul scurt fără got, mai multe lucruri primesc S (seven pencils);
// aplicăm: ce are Ben în ghiozdan (Has Ben got a ruler? Yes, he has.) și jocul What have you got in your hand?
// Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-engleza-have-got-complet', baza: 'cl2-engleza-have-got', titlu: 'Who has got…? Ce ai în mână?', icon: '✋', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['2-limba-moderna-cine-are'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I have got a book, a ruler and three pencils', 'he has got, she has got, Tom has got', 'What have you got in your hand', 'How many pencils have you got', 'I have got eight pencils', 'I have got seven pencils', 'I have got, you have got', 'I have got eight pencil', 'I have got six pencils', 'And I have got a ball', 'Have you got a pencil', 'I haven’t got a ball', 'Ana have got a doll', 'Has Ben got a ruler', 'I have got a pencil', 'I haven’t got a cat', 'I haven’t got a dog', 'She has got a dolls', 'She have got a doll', 'Ana has got a doll', 'Has Ben got a ball', 'Has Ben got a book', 'Have you got a key', 'She has got a doll', 'Tom has got a ball', 'Who has got a ball', 'He has got a ball', 'I have got a book', 'I have got a star', 'Who has got a key', 'I have got a key', 'I have got nine', 'Yes, I have got', 'No, I have got', 'I haven’t got', 'No, he hasn’t', 'No, I haven’t', 'seven pencils', 'you have got', 'She has got', 'Tom has got', 'Yes, he has', 'Yes, I have', 'I have got', 'One pencil', 'Yes, I has', 'Very good', 'Well done', 'Have got', 'a ruler', 'has got', 'he, she', 'pencils', 'I have', 'pencil', 'Hello', 'I has', 'have', 'got', 'has', 'she', 'he'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TOM = { k: 'tom', e: '👦', l: 'Tom', x: 200, y: 120, m: 110 };
const ANA = { k: 'ana', e: '👧', l: 'Ana', x: 424, y: 120, m: 110 };
const MINGE_TOM = { k: 'minge', e: '⚽', x: 200, y: 230, m: 60 };
const PAPUSA_ANA = { k: 'papusa', e: '🪆', x: 424, y: 230, m: 60 };
const cart = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 26, x, y, ...alt });
// creioane de numărat, în rânduri de câte cinci
const creioane = (n, alt = {}) => [
  { k: 'cr1', e: '✏️'.repeat(Math.min(5, n)), x: 312, y: 90, m: 44, ...alt },
  ...(n > 5 ? [{ k: 'cr2', e: '✏️'.repeat(n - 5), x: 312, y: 160, m: 44, ...alt }] : []),
];
// ghiozdanul lui Ben
const BEN = [
  { k: 'ben', e: '👦', l: 'Ben', x: 90, y: 110, m: 90 },
  { k: 'ghiozdan', e: '🎒', l: 'bag', x: 90, y: 250, m: 80 },
  { k: 'carte', e: '📖', l: 'a book', x: 250, y: 90, m: 60 },
  { k: 'rigla', e: '📏', l: 'a ruler', x: 420, y: 90, m: 60 },
  { k: 'cr1', e: '✏️✏️✏️', l: 'three pencils', x: 250, y: 220, m: 44 },
  { k: 'minge', e: '⚽', l: 'a ball', x: 420, y: 220, m: 60, tai: true },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre ce avem. Învățăm să spunem ce avem, ce nu avem și să-i întrebăm pe alții.', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 140, m: 130 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am multe lucruri în ghiozdan. Pot să le spun pe toate în engleză?' },
  { c: 'B', poza: 'arata', t: 'Da! La sfârșitul lecției vei putea spune ce ai în ghiozdan și vei ghici ce are un prieten în mână.', s: { obiecte: [{ k: 'ghiozdan', e: '🎒', x: 200, y: 140, m: 120 }, { k: 'mana', e: '✊', x: 424, y: 140, m: 110 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Despre mine spun I have got. I have got a pencil: am un creion. I have got a book: am o carte.', s: { obiecte: [{ k: 'creion', e: '✏️', l: 'pencil', x: 200, y: 130, m: 100 }, { k: 'carte', e: '📖', l: 'book', x: 424, y: 130, m: 100 }], creta: ['I have got a pencil.', 'I have got a book.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Despre altcineva spun has got. Tom are o minge: Tom has got a ball. Ana are o păpușă: Ana has got a doll.', s: { obiecte: [TOM, ANA, MINGE_TOM, PAPUSA_ANA], creta: ['Tom has got a ball.', 'Ana has got a doll.'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'În loc de nume putem spune he, adică el, sau she, adică ea. He has got a ball. She has got a doll.', s: { obiecte: [{ ...TOM, l: 'he' }, { ...ANA, l: 'she' }, MINGE_TOM, PAPUSA_ANA], creta: ['He has got a ball.', 'She has got a doll.'], cretaY: 300 } },
  { c: 'B', q: { text: '👧 Ana are o păpușă. Ana ... got a doll.', rostit: 'Ana are o păpușă. Ce cuvânt alegi: have sau has?', var: ['has', 'have'], corect: 'has', bine: 'Very good! Ana e altcineva, deci has: Ana has got a doll.', rau: 'Despre altcineva spunem has: Ana has got a doll.' }, s: { obiecte: [{ ...ANA, x: 312, lumina: true }, { ...PAPUSA_ANA, x: 312 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când nu avem ceva, spunem I haven’t got. I haven’t got a dog: nu am un câine. I haven’t got a cat: nu am o pisică.', s: { obiecte: [{ k: 'caine', e: '🐶', x: 200, y: 140, m: 100, tai: true }, { k: 'pisica', e: '🐱', x: 424, y: 140, m: 100, tai: true }], creta: ["I haven't got a dog.", "I haven't got a cat."], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Ca să întrebi pe cineva, pui have la început: Have you got a pencil? Ai un creion? Răspunzi scurt: Yes, I have. Sau: No, I haven’t.', s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 80, m: 70 }], creta: ['Have you got a pencil?', 'Yes, I have.', "No, I haven't."], cretaY: 170 } },
  { c: 'B', q: { text: '✏️ Have you got a pencil? Tu ai un creion.', rostit: 'Have you got a pencil? Tu ai un creion. Ce răspunzi?', var: ['Yes, I have.', 'No, I haven’t.', 'Yes, I has.'], corect: 'Yes, I have.', bine: 'Very good! Ai creionul, deci răspunzi: Yes, I have.', rau: 'Creionul e la tine, deci răspunzi: Yes, I have. Spunem I have, nu I has.' }, s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 150, m: 110, lumina: true }], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne jucăm de-a cine ce are. Întreb: Who has got a ball? Cine are o minge? Cine o are ridică mâna și spune: I have! Adică: eu am!', s: { obiecte: [TOM, ANA, MINGE_TOM], creta: ['Who has got a ball?', 'I have!'], cretaY: 300 } },
  { c: 'B', q: { text: '⚽ Who has got a ball?', rostit: 'Who has got a ball? Uită-te la tablă.', var: ['Tom', 'Ana'], corect: 'Tom', bine: 'Well done! Mingea e la Tom: Tom has got a ball.', rau: 'Mingea e lângă Tom, nu lângă Ana: Tom has got a ball.' }, s: { obiecte: [TOM, ANA, { ...MINGE_TOM, lumina: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Ana are o păpușă. Spune asta în engleză.', s: { obiecte: [{ ...ANA, x: 312 }, { ...PAPUSA_ANA, x: 312 }], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Ana have got a doll.' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ana e altcineva, nu eu, deci folosim has: Ana has got a doll. Have rămâne pentru mine și pentru tine: I have got, you have got.', s: { obiecte: [{ ...ANA, x: 312, y: 80, m: 80 }, cart('gresit', 'Ana have got a doll.', 312, 190, { tai: true }), cart('corect', 'Ana has got a doll.', 312, 280, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Ana has got a doll. And I have got a ball!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: have sau has? I have got și you have got. Dar he has got, she has got, Tom has got.', s: { obiecte: [cart('h1', 'I have got', 170, 100, { bg: '#bfdbfe' }), cart('h2', 'you have got', 170, 190, { bg: '#bfdbfe' }), cart('h3', 'he has got', 454, 80, { bg: '#fde68a' }), cart('h4', 'she has got', 454, 160, { bg: '#fde68a' }), cart('h5', 'Tom has got', 454, 240, { bg: '#fde68a' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: în răspunsul scurt nu mai spunem got. Have you got a key? Yes, I have. Nu spunem Yes, I have got.', s: { obiecte: [{ k: 'cheie', e: '🔑', x: 312, y: 70, m: 60 }, cart('gresit', 'Yes, I have got.', 312, 180, { tai: true }), cart('corect', 'Yes, I have.', 312, 270, { bg: '#bbf7d0', lumina: true })], creta: [] } },
  { c: 'B', q: { text: '🔑 Have you got a key? Tu nu ai cheie.', rostit: 'Have you got a key? Tu nu ai cheie. Ce răspunzi?', var: ['No, I haven’t.', 'No, I have got.', 'Yes, I have.'], corect: 'No, I haven’t.', bine: 'Very good! Nu ai cheie, deci: No, I haven’t.', rau: 'Nu ai cheie, deci răspunsul scurt este: No, I haven’t. Fără got la sfârșit.' }, s: { obiecte: [{ k: 'cheie', e: '🔑', x: 312, y: 150, m: 110, tai: true }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: când avem mai multe lucruri, cuvântul primește S. One pencil, dar seven pencils. Uite: cinci creioane sus și încă două jos fac șapte. I have got seven pencils.', s: { obiecte: creioane(7), creta: ['one pencil', 'I have got seven pencils.'], cretaY: 240 } },
  { c: 'B', q: { text: '✏️ How many pencils have you got?', rostit: 'How many pencils have you got? Numără creioanele de pe tablă.', var: ['I have got eight pencils.', 'I have got eight pencil.', 'I have got six pencils.'], corect: 'I have got eight pencils.', bine: 'Well done! Cinci sus și încă trei jos fac opt. Sunt mai multe, deci pencils, cu S.', rau: 'Sus sunt cinci creioane, jos încă trei: fac opt. Și spunem pencils, cu S: I have got eight pencils.' }, s: { obiecte: creioane(8), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ne uităm în ghiozdanul lui Ben. Ben spune: I have got a book, a ruler and three pencils. I haven’t got a ball.', s: { obiecte: BEN, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Despre Ben întrebăm cu has: Has Ben got a book? Răspundem cu he: Yes, he has. Sau: No, he hasn’t.', s: { obiecte: BEN, creta: ['Has Ben got a book?', 'Yes, he has.', "No, he hasn't."], cretaY: 300 } },
  { c: 'B', q: { text: '📏 Has Ben got a ruler?', rostit: 'Has Ben got a ruler? Uită-te în ghiozdanul lui Ben.', var: ['Yes, he has.', 'No, he hasn’t.'], corect: 'Yes, he has.', bine: 'Well done! Rigla e la Ben: Yes, he has.', rau: 'Ben are o riglă, a ruler. Despre el răspundem: Yes, he has.' }, s: { obiecte: BEN.map((o) => (o.k === 'rigla' ? { ...o, lumina: true } : o)), creta: [] } },
  { c: 'B', q: { text: '⚽ Has Ben got a ball?', rostit: 'Has Ben got a ball?', var: ['No, he hasn’t.', 'Yes, he has.'], corect: 'No, he hasn’t.', bine: 'Very good! Ben a spus: I haven’t got a ball. Deci: No, he hasn’t.', rau: 'Mingea e tăiată pe tablă, Ben nu o are: No, he hasn’t.' }, s: { obiecte: BEN.map((o) => (o.k === 'minge' ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Și acum jocul din mână! Țin ceva ascuns și te întreb: What have you got in your hand? Adică: ce ai în mână?', s: { obiecte: [{ k: 'mana', e: '✊', x: 312, y: 130, m: 120 }], creta: ['What have you got in your hand?'], cretaY: 300 } },
  { c: 'C', poza: 'bucuros', t: 'I have got a key! Și tu, Feni? What have you got in your hand?', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 150, m: 120 }, { k: 'cheie', e: '🔑', l: 'key', x: 312, y: 80, m: 60 }], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'I have got a star! Bravo, ai pus întrebarea corect. Joacă jocul acesta și cu un prieten.', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 150, m: 120 }, { k: 'cheie', e: '⭐', l: 'star', x: 312, y: 80, m: 60 }], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: I have got, pentru mine; he, she sau Tom has got, pentru altcineva. Întrebăm Have you got a key? și răspundem scurt: Yes, I have. No, I haven’t.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Have got', randuri: ['I have got a pencil. I haven’t got a dog.', 'Tom has got a ball. She has got a doll.', 'Have you got a key? Yes, I have. No, I haven’t.', 'Who has got a ball? I have!', 'one pencil · seven pencils'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'I have got: eu am. Tom has got: Tom are. I haven’t got: nu am. Have you got a key? Yes, I have. No, I haven’t.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('I have got a book. înseamnă...', 'Ce înseamnă: I have got a book?', 'Am o carte.', ['Vreau o carte.', 'Citesc o carte.']),
    b('Tom ... got a ball.', 'Tom are o minge. Ce cuvânt alegi: have sau has?', 'has', ['have']),
    b('I ... got a ruler.', 'Eu am o riglă. Ce cuvânt alegi: have sau has?', 'have', ['has']),
    // mediu
    e('I haven’t got a dog. înseamnă...', 'Ce înseamnă: I haven’t got a dog?', 'Nu am un câine.', ['Am un câine.', 'Vreau un câine.'], 'I haven’t got înseamnă: nu am.'),
    e('Who has got a key? înseamnă...', 'Ce înseamnă: Who has got a key?', 'Cine are o cheie?', ['Ai o cheie?', 'Unde e cheia?'], 'Who înseamnă cine, iar key înseamnă cheie.'),
    e('✏️ Have you got a pencil? Tu ai creion.', 'Have you got a pencil? Tu ai creion. Ce răspunzi?', 'Yes, I have.', ['Yes, I have got.', 'No, I haven’t.'], 'Răspunsul scurt nu are got: Yes, I have.'),
    // de gândire
    e('✏️ Ai nouă creioane. I have got nine...', 'Ai nouă creioane. Cum termini: I have got nine?', 'pencils', ['pencil'], 'Sunt mai multe creioane, deci cuvântul primește S: nine pencils.'),
    e('Care propoziție e corectă?', null, 'She has got a doll.', ['She have got a doll.', 'She has got a dolls.'], 'Despre ea spunem has, iar o singură păpușă este a doll: She has got a doll.'),
  ];
}

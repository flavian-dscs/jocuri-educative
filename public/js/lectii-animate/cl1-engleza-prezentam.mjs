// Limba modernă 1 (engleză), clasa I: Prezentarea: eu și prietenul meu (This is my friend. His/Her name is…, I live in…, I like…). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-prezentam', titlu: 'This is my friend: eu și prietenul meu', icon: '🤝', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['1-limba-moderna-prezentam-pe-cineva'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I live in a village', 'Where do you live', 'I live in a city', 'This is my friend', 'I like football', 'His name is Tom', 'Her name is Ana', 'His name is Ana', 'Her name is Tom', 'My name is Ana', 'I like drawing', 'I like a city', 'I like music', 'His name is', 'Her name is', 'I live in', 'Very good', 'Well done', 'I like Tom', 'football', 'drawing', 'village', 'I like', 'Hello', 'music', 'city', 'His', 'Yes'];
export const CAPITOLE = ['Pornim', 'This is my friend', 'I live in…', 'I like…', 'Regula'];

const TOM = { k: 'tom', e: '👦', l: 'Tom', x: 200, y: 120, m: 100 };
const ANA = { k: 'ana', e: '👧', l: 'Ana', x: 424, y: 120, m: 100 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm să vorbim în engleză despre noi și despre un prieten: unde locuim și ce ne place.' },
  { c: 'C', poza: 'bucuros', t: 'Hello, Feni!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când prezentăm un prieten, spunem: This is my friend. Adică: acesta este prietenul meu.', s: { obiecte: [TOM, ANA], creta: ['This is my friend.'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Pentru un băiat spunem: His name is Tom. Pentru o fată spunem: Her name is Ana.', s: { obiecte: [TOM, ANA], creta: ['His name is Tom.', 'Her name is Ana.'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'This is my friend. His name is Tom!' },
  { c: 'B', q: { text: '👧 This is my friend. Cum o prezinți pe Ana?', rostit: 'This is my friend. Cum o prezinți pe Ana?', var: ['Her name is Ana.', 'His name is Ana.', 'My name is Ana.'], corect: 'Her name is Ana.', bine: 'Very good! Pentru o fată spunem Her name is.', rau: 'Ana este o fată, așa că spunem Her name is Ana. His este pentru un băiat.' }, s: { obiecte: [{ ...ANA, x: 312, lumina: true }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem unde locuim, spunem: I live in a city, adică locuiesc într-un oraș. Sau: I live in a village, adică locuiesc la sat.', s: { obiecte: rand([['oras', '🏙️', 'city'], ['sat', '🏡', 'village']], 120, { m: 100 }), creta: ['I live in a city.', 'I live in a village.'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Ca să întrebăm pe cineva unde locuiește, spunem: Where do you live?', s: { obiecte: rand([['oras', '🏙️', 'city'], ['sat', '🏡', 'village']], 120, { m: 100 }), creta: ['Where do you live?'], cretaY: 290 } },
  { c: 'B', q: { text: '🏡 Where do you live? Locuiești la sat. Ce răspunzi?', rostit: 'Where do you live? Locuiești la sat. Ce răspunzi?', var: ['I live in a village.', 'I live in a city.', 'His name is Tom.'], corect: 'I live in a village.', bine: 'Well done! I live in a village.', rau: 'Satul se spune village: I live in a village.' }, s: { obiecte: [{ k: 'sat', e: '🏡', l: 'village', x: 312, y: 140, m: 120, lumina: true }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să spunem ce ne place, spunem I like. I like football, îmi place fotbalul. I like music, îmi place muzica. I like drawing, îmi place să desenez.', s: { obiecte: rand([['fotbal', '⚽', 'football'], ['muzica', '🎵', 'music'], ['desen', '🎨', 'drawing']], 120, { m: 90 }), creta: ['I like music.'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'I like drawing!' },
  { c: 'B', q: { text: '⚽ Îți place fotbalul. Ce spui?', rostit: 'Îți place fotbalul. Ce spui?', var: ['I like football.', 'I like music.', 'I live in a city.'], corect: 'I like football.', bine: 'Yes! I like football.', rau: 'Fotbalul este football, deci spunem I like football.' }, s: { obiecte: [{ k: 'fotbal', e: '⚽', l: 'football', x: 312, y: 140, m: 120, lumina: true }], creta: [] } },
  { c: 'B', q: { text: 'Ce înseamnă I like?', var: ['îmi place', 'locuiesc', 'mă numesc'], corect: 'îmi place', bine: 'Very good! I like înseamnă îmi place.', rau: 'I like înseamnă îmi place.' }, s: { obiecte: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: This is my friend, ca să prezentăm un prieten; I live in, pentru locul unde stăm; I like, pentru ce ne place.', s: { obiecte: [], card: { titlu: '⭐ Eu și prietenul meu', randuri: ['This is my friend.', 'His name is Tom. / Her name is Ana.', 'I live in a city. I like music.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'His name is, pentru un băiat; Her name is, pentru o fată. I live in a city: locuiesc într-un oraș. I like: îmi place.' });
  return [
    e('👦 This is my friend. Cum îl prezinți pe Tom?', 'This is my friend. Cum îl prezinți pe Tom?', 'His name is Tom.', ['Her name is Tom.', 'I like Tom.']),
    e('Her name is Ana. Ana este...', 'Her name is Ana. Ana este băiat sau fată?', 'o fată', ['un băiat']),
    e('🏙️ Locuiești la oraș. Spui...', 'Locuiești la oraș. Ce spui?', 'I live in a city.', ['I live in a village.', 'I like a city.']),
    e('Village înseamnă...', 'Ce înseamnă village?', 'sat', ['oraș', 'prieten']),
    e('Where do you live?', 'Where do you live? Ce înseamnă?', 'Unde locuiești?', ['Câți ani ai?', 'Cum te cheamă?']),
    e('🎵 Îți place muzica. Spui...', 'Îți place muzica. Ce spui?', 'I like music.', ['I like football.', 'I like drawing.']),
  ];
}

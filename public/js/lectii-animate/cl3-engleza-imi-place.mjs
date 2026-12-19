// Limba modernă 1 (engleză), clasa a III-a: Ce îmi place și ce nu-mi place, la masă, la cumpărături și în parc (I like, I don't like, I love; Do you like…? Yes, I do. No, I don't.; Tom likes…). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-imi-place', titlu: "I like, I don't like: ce ne place", icon: '👍', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-imi-place-nu-imi-place'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['I like the blue dress. I don’t like the yellow dress.', 'Do you like apples? Yes, I do. No, I don’t.', 'I love the slide! I don’t like the rain.', 'I love cake! I don’t like carrots.', 'I like pizza. I don’t like fish.', 'I like pizza. I love ice cream!', 'Do you like milk, Feni?', 'I don’t like ice cream.', 'I like playing football', 'Ana likes the swings.', 'I don’t like carrots.', 'Tom likes the swings.', 'I don’t like carrots', 'I like, I don’t like', 'Tom likes ice cream.', 'Do you like apples?', 'Tom likes ice cream', 'Do you like apples', 'I don’t like fish.', 'Do you like cake?', 'Do you like milk?', 'I like the swings', 'I love ice cream!', 'I love the slide', 'Tom likes pizza.', 'I like carrots.', 'I love carrots.', 'Do you like…?', 'Here you are.', 'I don’t like', 'I like fish.', 'No, I don’t.', 'Do you like', 'No, I don’t', 'the swings', 'Yes, I am.', 'Yes, I do.', 'the slide', 'Very good', 'Well done', 'Yes, I do', 'the park', 'I like', 'I love', 'Hello', 'likes', 'like', 'Yes'];
export const CAPITOLE = ['Pornim', 'La masă', 'Do you like…?', 'La cumpărături și în parc', 'Regula'];

const fel = (k, e, l, semn, x, y = 120) => [{ k, e, l, x, y, m: 90 }, { k: `${k}s`, e: semn, x: x + 55, y: y - 45, m: 40 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi spunem în engleză ce ne place și ce nu ne place: la masă, la cumpărături și în parc.' },
  { c: 'C', poza: 'bucuros', t: 'Știu deja: I like înseamnă îmi place!' },
  { cap: 1, c: 'B', poza: 'arata', t: "Bravo! Iar când ceva nu ne place, spunem I don’t like. I like pizza. I don’t like fish. Îmi place pizza. Nu-mi place peștele.", s: { obiecte: [...fel('pizza', '🍕', 'pizza', '👍', 200), ...fel('peste', '🐟', 'fish', '👎', 424)], creta: ['I like pizza.', "I don't like fish."], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Când ceva ne place foarte, foarte mult, spunem I love: I love ice cream! Ador înghețata!', s: { obiecte: [...fel('inghetata', '🍦', 'ice cream', '❤️', 312)], creta: ['I love ice cream!'], cretaY: 270 } },
  { c: 'C', poza: 'bucuros', t: "I love cake! I don’t like carrots.", s: { obiecte: [...fel('tort', '🍰', 'cake', '❤️', 200), ...fel('morcovi', '🥕', 'carrots', '👎', 424)], creta: [] } },
  { c: 'B', q: { text: '🥕 Nu-ți plac morcovii. Ce spui?', rostit: 'Nu-ți plac morcovii. Ce spui?', var: ["I don’t like carrots.", 'I like carrots.', 'I love carrots.'], corect: "I don’t like carrots.", bine: "Very good! I don’t like înseamnă nu-mi place.", rau: "Când nu ne place ceva, spunem I don’t like: I don’t like carrots." }, s: { obiecte: [{ k: 'morcovi', e: '🥕', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să întrebi un prieten ce îi place, spui Do you like: Do you like apples? Îți plac merele?', s: { obiecte: [{ k: 'mere', e: '🍎', x: 312, y: 120, m: 110 }], creta: ['Do you like apples?'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: "Răspunsul scurt este Yes, I do, pentru da. Sau No, I don’t, pentru nu.", s: { obiecte: [{ k: 'mere', e: '🍎', x: 312, y: 100, m: 90 }], creta: ['Do you like apples?', 'Yes, I do. 👍', "No, I don't. 👎"], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Do you like milk, Feni?' },
  { c: 'B', q: { text: '🥛 Do you like milk? Îți place laptele.', rostit: 'Do you like milk? Îți place laptele. Ce răspunzi?', var: ['Yes, I do.', "No, I don’t.", 'Here you are.'], corect: 'Yes, I do.', bine: 'Well done! Yes, I do, da, îmi place.', rau: 'Îți place laptele, deci spui da: Yes, I do.' }, s: { obiecte: [{ k: 'mere', e: '🥛', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: "La cumpărături, Ana alege o rochie: I like the blue dress. I don’t like the yellow dress.", s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 110, y: 130, m: 90 }, ...fel('albastra', '👗', 'blue', '👍', 290, 140), ...fel('galbena', '👗', 'yellow', '👎', 470, 140)], creta: ['I like the blue dress.', "I don't like the yellow dress."], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'În parc: I like the swings, îmi plac leagănele. I love the slide, ador toboganul. Și: I like playing football, îmi place să joc fotbal.', s: { creta: [], obiecte: [{ k: 'leagan', w: 'the swings', box: true, bg: '#fde68a', m: 26, x: 156, y: 130 }, ...rand([['tobogan', '🛝', 'the slide'], ['fotbal', '⚽', 'playing football']], 130, { m: 90 }).map((o, i) => ({ ...o, x: [340, 500][i] }))] } },
  { c: 'B', q: { text: '🛝 Toboganul se spune...', rostit: 'Cum se spune toboganul, în engleză?', var: ['the slide', 'the swings', 'the park'], corect: 'the slide', bine: 'Yes! the slide, toboganul.', rau: 'Toboganul este the slide. Leagănele sunt the swings.' }, s: { obiecte: [{ k: 'tobogan', e: '🛝', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Când vorbim despre altcineva, adăugăm litera S la final: Tom likes pizza. Îi place pizza. Ana likes the swings. Ei îi plac leagănele.', s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 200, y: 110, m: 90 }, { k: 'ana', e: '👧', l: 'Ana', x: 424, y: 110, m: 90 }], creta: ['I like… Tom likes…', 'Ana likes the swings.'], cretaY: 260 } },
  { c: 'B', q: { text: 'Tom ... ice cream.', rostit: 'Lui Tom îi place înghețata. Alegi like sau likes?', var: ['likes', 'like'], corect: 'likes', bine: 'Very good! Tom likes ice cream.', rau: 'Când vorbim despre Tom, adăugăm S: Tom likes ice cream.' }, s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 230, y: 150, m: 110 }, { k: 'inghetata', e: '🍦', x: 420, y: 150, m: 100 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: "I love the slide! I don’t like the rain." },
  { cap: 4, c: 'B', poza: 'arata', t: "Ține minte: I like, îmi place; I don’t like, nu-mi place; I love, ador. Întrebăm Do you like…? și răspundem Yes, I do sau No, I don’t.", s: { obiecte: [], card: { titlu: "⭐ I like, I don’t like", randuri: ['I like pizza. I love ice cream!', "I don’t like fish.", "Do you like apples? Yes, I do. No, I don’t.", 'Tom likes the swings.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "I like: îmi place. I don't like: nu-mi place. I love: ador. Do you like apples: îți plac merele? Yes, I do sau No, I don't. Despre altcineva: Tom likes." });
  return [
    e("I don't like înseamnă...", "Ce înseamnă I don’t like?", 'nu-mi place', ['îmi place', 'ador']),
    e('Do you like cake? Răspunzi da.', 'Do you like cake? Răspunzi da.', 'Yes, I do.', ["No, I don’t.", 'Yes, I am.']),
    e('🍦 Adori înghețata. Ce spui?', 'Adori înghețata. Ce spui?', 'I love ice cream!', ["I don’t like ice cream.", 'I like fish.']),
    e('The swings înseamnă...', 'Ce înseamnă the swings?', 'leagănele', ['toboganul', 'parcul']),
    e('Ana ... the slide.', 'Anei îi place toboganul. Alegi like sau likes?', 'likes', ['like']),
    e('Do you like apples? înseamnă...', 'Ce înseamnă Do you like apples?', 'Îți plac merele?', ['Ai mere?', 'Câte mere?']),
  ];
}

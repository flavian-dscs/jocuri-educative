// Limba engleză, clasa a II-a: Prezentăm o persoană: nume, vârstă, ce îi place (This is… He/She is… He/She likes…).
// Sensul se intuiește din imagine și gest, cu cât mai puțină traducere. Profesor: Feni.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'engleza-food', titlu: 'This is Tom! Prezentăm un prieten', icon: '🧒', clasa: 2, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: '2-engleza-mancarea', joc: '/games/quiz-arena/', programa: ['2-limba-moderna-prezentam-o-persoana'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hello', 'This is Tom', 'This is Ana', 'He is seven', 'She is eight', 'He likes apples', 'She likes cake', 'He likes', 'She likes', 'He is', 'She is', 'This is', 'He', 'She', 'seven', 'eight', 'apples', 'cake', 'Yes', 'Very good', 'Perfect', 'Well done'];
export const CAPITOLE = ['Pornim', 'This is…', 'He is seven', 'He likes…', 'Regula'];

const TOM = { k: 'tom', e: '👦', l: 'Tom', x: 180, y: 120, m: 120 };
const ANA = { k: 'ana', e: '👧', l: 'Ana', x: 444, y: 120, m: 120 };
const MERE = { k: 'mere', e: '🍎🍎', x: 180, y: 290, m: 60 };
const TORT = { k: 'tort', e: '🍰', x: 444, y: 290, m: 70 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni, vulpița care vorbește multe limbi. Azi învățăm să prezentăm un prieten în engleză.' },
  { c: 'C', poza: 'bucuros', t: 'Vreau să-mi prezint și eu prietenii!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite un băiat. Arătăm spre el și spunem: This is Tom!', s: { obiecte: [TOM], creta: ['This is Tom.'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Și uite o fată: This is Ana!', s: { obiecte: [TOM, ANA], creta: ['This is Ana.'], cretaY: 290 } },
  { c: 'B', q: { text: '👧 Cum o prezinți pe Ana?', rostit: 'Cum o prezinți pe Ana?', var: ['This is Ana.', 'This is Tom.', 'Hello, Tom.'], corect: 'This is Ana.', bine: 'Yes! This is Ana.', rau: 'Arătăm spre ea și spunem: This is Ana.' }, s: { creta: [], obiecte: cu([TOM, ANA], 'ana', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spunem câți ani are. Tom are șapte ani: He is seven.', s: { obiecte: [TOM, { k: 'n7', w: '7', box: true, m: 40, x: 180, y: 270 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru o fată spunem She. Ana are opt ani: She is eight.', s: { obiecte: [TOM, ANA, { k: 'n7', w: '7', box: true, m: 40, x: 180, y: 270 }, { k: 'n8', w: '8', box: true, m: 40, x: 444, y: 270 }] } },
  { c: 'B', q: { text: 'Pentru Tom spunem…', rostit: 'Pentru Tom spunem He sau She?', var: ['He', 'She'], corect: 'He', bine: 'Very good! Tom este băiat: He.', rau: 'Pentru un băiat spunem He, pentru o fată spunem She.' }, s: { obiecte: cu([TOM, ANA], 'tom', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și spunem ce îi place. Lui Tom îi plac merele: He likes apples.', s: { obiecte: [{ ...TOM, x: 470 }, { ...MERE, x: 470, y: 270 }], creta: ['He likes apples.'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'Și Anei îi place tortul! She likes cake!', s: { obiecte: [TOM, ANA, MERE, TORT], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Acum îi prezentăm pe toți: This is Ana. She is eight. She likes cake.', s: { obiecte: [{ ...ANA, x: 480 }, { ...TORT, x: 480, y: 280 }], creta: ['This is Ana.', 'She is eight.', 'She likes cake.'], cretaY: 110 } },
  { c: 'B', q: { text: '👦🍎 Ce îi place lui Tom?', rostit: 'Ce îi place lui Tom?', var: ['He likes apples.', 'She likes cake.', 'He is seven.'], corect: 'He likes apples.', bine: 'Well done! He likes apples.', rau: 'Lui Tom îi plac merele: He likes apples.' }, s: { obiecte: [TOM, MERE], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Așa prezentăm un prieten: cum îl cheamă, câți ani are și ce îi place.', s: { obiecte: [], card: { titlu: '⭐ This is Tom!', randuri: ['This is Tom. 👦', 'He is seven. / She is eight.', 'He likes apples. / She likes cake.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'This is… (cine e), He/She is… (câți ani are), He/She likes… (ce îi place). He = băiat, She = fată.' });
  return [
    e('👧 Ana → ?', 'Pentru Ana spunem He sau She?', 'She', ['He']),
    e('👦 Tom → ?', 'Pentru Tom spunem He sau She?', 'He', ['She']),
    e('👦 7', 'Cum spui că Tom are șapte ani?', 'He is seven.', ['She is eight.', 'This is Tom.']),
    e('👧🍰', 'Ce îi place Anei?', 'She likes cake.', ['He likes apples.', 'She is eight.']),
    e('👉👦 Tom', 'Cum îl prezinți pe Tom?', 'This is Tom.', ['He likes cake.', 'Hello, Ana.']),
    e('👦🍎', 'Ce îi place lui Tom?', 'He likes apples.', ['She likes cake.', 'He is seven.']),
  ];
}

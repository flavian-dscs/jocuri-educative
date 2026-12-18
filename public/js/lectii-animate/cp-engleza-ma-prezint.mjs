// Limba modernă 1 (engleză), clasa pregătitoare: Mă prezint: numele, vârsta, fată sau băiat. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-engleza-ma-prezint', titlu: 'My name is… Mă prezint', icon: '🙋', clasa: 0, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['0-limba-moderna-ma-prezint'] };
export const STRAINE = ["What's your name", 'My name is Feni', 'My name is Tom', 'My name is Ana', 'My name is', 'How old are you', "I'm six", "I'm seven", "I'm a boy", "I'm a girl", 'six', 'seven', 'a boy', 'a girl', 'boy', 'girl', 'Hello', 'Very good', 'Yes', "I'm a"];
export const CAPITOLE = ['Pornim', 'Numele', 'Vârsta', 'Băiat sau fată', 'Regula'];

const TOM = { k: 'tom', e: '👦', l: 'Tom', x: 200, y: 120, m: 110 };
const ANA = { k: 'ana', e: '👧', l: 'Ana', x: 424, y: 120, m: 110 };

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi învățăm să ne prezentăm în engleză: numele, vârsta și dacă suntem băiat sau fată.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să spunem cum ne cheamă, spunem: My name is Feni. Ca să întrebăm, spunem: What\'s your name?', s: { obiecte: [], creta: ["What's your name?", 'My name is Feni.'], cretaY: 200 } },
  { c: 'B', q: { text: "What's your name? Cum răspunde Tom?", rostit: "What's your name? Cum răspunde Tom?", var: ['My name is Tom.', "I'm six.", 'Hello!'], corect: 'My name is Tom.', bine: 'Very good! My name is Tom.', rau: 'Numele îl spunem cu My name is.' }, s: { obiecte: [{ ...TOM, x: 312, lumina: true }], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru vârstă întrebăm: How old are you? Și răspundem: I\'m six, adică am șase ani. Sau I\'m seven, adică am șapte ani.', s: { obiecte: [{ k: 'n6', w: '6', box: true, m: 50, x: 220, y: 120 }, { k: 'n7', w: '7', box: true, m: 50, x: 404, y: 120 }], creta: ['How old are you?', "I'm six."], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: "I'm six!" },
  { c: 'B', q: { text: 'How old are you? Ai șase ani. Ce spui?', rostit: 'How old are you? Ai șase ani. Ce spui?', var: ["I'm six.", "I'm seven.", 'My name is Ana.'], corect: "I'm six.", bine: "Yes! I'm six.", rau: "Șase se spune six: I'm six." }, s: { obiecte: [{ k: 'n6', w: '6', box: true, m: 60, x: 312, y: 140 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Băiatul spune: I\'m a boy. Fata spune: I\'m a girl.', s: { obiecte: [TOM, ANA], creta: ["I'm a boy.  I'm a girl."], cretaY: 280 } },
  { c: 'B', q: { text: '👧 Ana se prezintă. Ce spune?', rostit: 'Ana se prezintă. Ce spune?', var: ["I'm a girl.", "I'm a boy."], corect: "I'm a girl.", bine: "Very good! I'm a girl.", rau: "Fata spune I'm a girl." }, s: { obiecte: [{ ...ANA, x: 312, lumina: true }], creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: My name is, pentru nume; I\'m six, pentru vârstă; I\'m a boy sau I\'m a girl.', s: { obiecte: [], card: { titlu: '⭐ Mă prezint', randuri: ['My name is…', "I'm six.", "I'm a boy. / I'm a girl."] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "Numele: My name is… Vârsta: I'm six. Băiatul: I'm a boy. Fata: I'm a girl." });
  return [
    e("What's your name?", "What's your name? Ce răspunzi?", 'My name is Ana.', ["I'm six.", 'Hello!']),
    e('How old are you? (7)', 'How old are you? Ai șapte ani.', "I'm seven.", ["I'm six.", "I'm a girl."]),
    e("👦 Tom spune: I'm a...", "Tom spune: I'm a...", 'boy', ['girl']),
    e('Six înseamnă...', 'Ce înseamnă six?', 'șase', ['șapte', 'zece']),
    e('Girl înseamnă...', 'Ce înseamnă girl?', 'fată', ['băiat', 'mamă']),
  ];
}

// Comunicare în limba română, clasa pregătitoare: Mă prezint (nume, vârstă, unde locuiesc, familie, ce îmi place). Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cp-ne-prezentam', titlu: 'Eu sunt…: mă prezint', icon: '🙋', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-ne-prezentam'] };
export const CAPITOLE = ['Pornim', 'Cine sunt eu', 'Ce îmi place', 'Regula'];

const MARIA = { k: 'maria', e: '👧', l: 'Maria', x: 130, y: 150, m: 130 };
const CINE = coloanaCuv([['n', 'Mă numesc Maria.'], ['v', 'Am șase ani.'], ['l', 'Locuiesc în Brașov.']], 90, { x: 400 }, 80);
const PLACE = coloanaCuv([['c', 'Culoarea mea preferată: verde 🟢'], ['a', 'Îmi plac pisicile. 🐱'], ['f', 'Am un frate: Andrei. 👦']], 90, { x: 400, m: 22 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să ne prezentăm, adică să spunem cine suntem.' },
  { c: 'C', poza: 'gandeste', t: 'Și ce spun despre mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite cum se prezintă Maria. Întâi salută, apoi spune cum o cheamă: Bună! Mă numesc Maria.', s: { obiecte: [MARIA, CINE[0]] } },
  { c: 'B', poza: 'arata', t: 'Apoi spune câți ani are și unde locuiește: Am șase ani. Locuiesc în Brașov.', s: { obiecte: [MARIA, ...CINE] } },
  { c: 'B', q: { text: 'Cum îi spui cuiva cum te cheamă?', var: ['Mă numesc Ana.', 'Am șase ani.', 'Îmi place roșu.'], corect: 'Mă numesc Ana.', bine: 'Corect! Mă numesc… și spunem numele nostru.', rau: 'Numele îl spunem așa: Mă numesc Ana.' }, s: { obiecte: [MARIA] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem spune și ce ne place. Maria spune: Culoarea mea preferată este verde. Îmi plac pisicile.', s: { obiecte: [MARIA, ...PLACE.slice(0, 2)] } },
  { c: 'B', poza: 'arata', t: 'Și putem vorbi despre familie: Am un frate mai mic. Îl cheamă Andrei.', s: { obiecte: [MARIA, ...PLACE] } },
  { c: 'C', poza: 'bucuros', t: 'Acum mă prezint și eu! Am șase ani și îmi plac cățeii!' },
  { c: 'B', q: { text: 'Maria spune: „Am șase ani.” Ce ne-a spus?', rostit: 'Maria spune: Am șase ani. Ce ne-a spus?', var: ['câți ani are', 'cum o cheamă', 'unde locuiește'], corect: 'câți ani are', bine: 'Da! Ne-a spus câți ani are.', rau: 'Am șase ani: așa ne spune câți ani are.' }, s: { obiecte: [MARIA, CINE[1]] } },
  { c: 'B', q: { text: 'Cum spui ce animal îți place?', var: ['Îmi plac cățeii.', 'Mă numesc Ion.', 'Bună seara!'], corect: 'Îmi plac cățeii.', bine: 'Perfect! Îmi plac… și spunem ce ne place.', rau: 'Ce ne place spunem așa: Îmi plac cățeii.' }, s: { obiecte: [{ k: 'cat', e: '🐶', x: 312, y: 140, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum ne prezentăm.', s: { obiecte: [], card: { titlu: '⭐ Mă prezint', randuri: ['Bună! Mă numesc…', 'Am … ani. Locuiesc în…', 'Îmi place… Familia mea…'] } } },
  { c: 'B', poza: 'bucuros', t: 'Acum e rândul tău! Spune cu voce tare cum te numești, câți ani ai și ce îți place.' },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mă numesc… (numele). Am … ani (vârsta). Locuiesc în… (unde stau). Îmi place… (ce îmi place).' });
  return [
    e('„Mă numesc Ana.” Ana ne spune…', 'Mă numesc Ana. Ce ne spune Ana?', 'numele', ['vârsta', 'culoarea preferată']),
    e('„Am șapte ani.” Ne spune…', 'Am șapte ani. Ce ne spune?', 'vârsta', ['numele', 'unde locuiește']),
    e('„Locuiesc în Cluj.” Ne spune…', 'Locuiesc în Cluj. Ce ne spune?', 'unde locuiește', ['vârsta', 'numele']),
    e('„Îmi place albastru.” Ne spune…', 'Îmi place albastru. Ce ne spune?', 'ce culoare îi place', ['numele', 'vârsta']),
    e('Cum începi prezentarea?', 'Cum începi prezentarea?', 'Bună! Mă numesc…', ['La revedere!', 'Noapte bună!']),
  ];
}

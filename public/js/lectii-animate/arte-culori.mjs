// Arte vizuale, clasa a II-a: Culorile primare și secundare. Profesor: Penso.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'arte-culori', titlu: 'Culorile primare și secundare', icon: '🎨', clasa: 2, materie: 'arte', mascota: 'penso', catalog: '2-arte-culori-secundare', joc: '/games/pictorii-isteti/', programa: ['3-arte-culori-primare-binare'] };
export const CAPITOLE = ['Pornim', 'Culorile primare', 'Amestecăm', 'Regula'];

const pata = (k, e, l, x, y, alt = {}) => ({ k, e, l, x, y, m: 84, ...alt });
const ROSU = pata('rosu', '🔴', 'roșu', 156, 110);
const GALBEN = pata('galben', '🟡', 'galben', 312, 110);
const ALBASTRU = pata('albastru', '🔵', 'albastru', 468, 110);
const PRIMARE = [ROSU, GALBEN, ALBASTRU];
// amestecul: două pete, semnul +, semnul = și rezultatul
const amestec = (a, b, rez, e, l) => [
  { ...a, x: 120, y: 160 }, { k: 'plus', w: '+', x: 216, y: 160, m: 50 }, { ...b, x: 312, y: 160 },
  { k: 'egal', w: '=', x: 408, y: 160, m: 50 }, pata(rez, e, l, 504, 160, { lumina: true }),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Salut, {nume}! Eu sunt Penso, pensula cea veselă. Azi facem magie cu culorile!' },
  { c: 'C', poza: 'gandeste', t: 'Magie? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, cunoaște culorile primare: roșu, galben și albastru. Ele nu se pot obține din alte culori.', s: { obiecte: PRIMARE } },
  { c: 'B', q: { text: 'Care dintre acestea este o culoare primară?', var: ['albastru', 'verde', 'mov'], corect: 'albastru', bine: 'Corect! Albastrul este o culoare primară.', rau: 'Culorile primare sunt roșu, galben și albastru.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum magia! Amestecăm galben cu albastru și obținem verde!', s: { obiecte: amestec(GALBEN, ALBASTRU, 'verde', '🟢', 'verde') } },
  { c: 'C', poza: 'bucuros', t: 'Uau! Ca iarba!' },
  { c: 'B', poza: 'arata', t: 'Roșu cu galben ne dă portocaliu.', s: { obiecte: amestec(ROSU, GALBEN, 'portocaliu', '🟠', 'portocaliu') } },
  { c: 'B', poza: 'arata', t: 'Iar roșu cu albastru ne dă mov, adică violet.', s: { obiecte: amestec(ROSU, ALBASTRU, 'mov', '🟣', 'violet') } },
  { c: 'B', poza: 'arata', t: 'Verde, portocaliu și violet se numesc culori secundare, pentru că le obținem amestecând două culori primare.', s: { obiecte: [pata('verde', '🟢', 'verde', 156, 110), pata('portocaliu', '🟠', 'portocaliu', 312, 110), pata('mov', '🟣', 'violet', 468, 110)] } },
  { c: 'B', q: { text: 'Ce obținem din roșu și galben?', var: ['portocaliu', 'verde', 'violet'], corect: 'portocaliu', bine: 'Bravo! Roșu cu galben dă portocaliu.', rau: 'Roșu amestecat cu galben ne dă portocaliu.' }, s: { obiecte: [{ ...ROSU, x: 200 }, { k: 'plus', w: '+', x: 312, y: 110, m: 50 }, { ...GALBEN, x: 424 }] } },
  { c: 'B', q: { text: 'Ce obținem din galben și albastru?', var: ['verde', 'portocaliu', 'roz'], corect: 'verde', bine: 'Perfect! Galben cu albastru dă verde.', rau: 'Galben amestecat cu albastru ne dă verde.' }, s: { obiecte: [{ ...GALBEN, x: 200 }, { k: 'plus', w: '+', x: 312, y: 110, m: 50 }, { ...ALBASTRU, x: 424 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: trei culori primare, și din ele faci toate celelalte!', s: { obiecte: [], card: { titlu: '⭐ Culorile', randuri: ['Primare: roșu, galben, albastru', 'galben + albastru = verde', 'roșu + galben = portocaliu, roșu + albastru = violet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'galben + albastru = verde; roșu + galben = portocaliu; roșu + albastru = violet.' });
  return [
    e('galben + albastru = ?', 'Galben și albastru dau...', 'verde', ['portocaliu', 'violet']),
    e('roșu + galben = ?', 'Roșu și galben dau...', 'portocaliu', ['verde', 'violet']),
    e('roșu + albastru = ?', 'Roșu și albastru dau...', 'violet', ['verde', 'portocaliu']),
    e('Care culoare este primară?', 'Care culoare este primară?', 'galben', ['verde', 'portocaliu']),
    e('Care culoare este secundară?', 'Care culoare este secundară?', 'verde', ['roșu', 'albastru']),
    e('Câte culori primare sunt?', 'Câte culori primare sunt?', '3', ['2', '5']),
  ];
}

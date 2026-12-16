// Educație financiară, clasa a II-a: Economisim. Nevoi și dorințe. Profesor: Banu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'financiara-economii', titlu: 'Nevoi, dorințe și economii', icon: '🐷', clasa: 2, materie: 'financiara', mascota: 'banu', catalog: '2-financiara-economii', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Nevoi și dorințe', 'Pușculița', 'Regula'];

const NEVOI = [{ k: 'tn', w: 'NEVOI', x: 312, y: 28, m: 30, c: '#ffd54f' }, ...rand([['paine', '🍞', 'mâncare'], ['casa', '🏠', 'casă'], ['haine', '👕', 'haine']], 100, { m: 70 })];
const DORINTE = [{ k: 'td', w: 'DORINȚE', x: 312, y: 218, m: 30, c: '#ffd54f' }, ...rand([['joc', '🎮', 'joc video'], ['dulce', '🍭', 'acadea'], ['robot', '🤖', 'jucărie']], 290, { m: 70 })];
const S = (n) => Array.from({ length: n }, (_, i) => ({ k: 'b' + i, w: '5 lei', box: true, bg: '#fff3c4', x: 90 + i * 110, y: 110, m: 22 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Banu, banuțul isteț. Azi aflăm cum folosim banii cu cap.' },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau o mulțime de jucării!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le vrem toate, nu? Dar întâi avem nevoi: lucruri fără de care nu putem trăi. Mâncare, o casă, haine.', s: { obiecte: NEVOI } },
  { c: 'B', poza: 'arata', t: 'Apoi avem dorințe: lucruri care ne fac plăcere, dar putem trăi și fără ele. Un joc, o acadea, o jucărie nouă.', s: { obiecte: [...NEVOI, ...DORINTE] } },
  { c: 'B', q: { text: 'Pâinea este o nevoie sau o dorință?', var: ['nevoie', 'dorință'], corect: 'nevoie', bine: 'Corect! Mâncarea este o nevoie.', rau: 'Fără mâncare nu putem trăi, deci pâinea e o nevoie.' }, s: { obiecte: [{ k: 'paine', e: '🍞', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'O jucărie nouă este...', var: ['dorință', 'nevoie'], corect: 'dorință', bine: 'Bravo! O jucărie nouă este o dorință.', rau: 'Putem trăi fără o jucărie nouă, deci este o dorință.' }, s: { obiecte: [{ k: 'robot', e: '🤖', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să ne cumpărăm o dorință mai mare, economisim. Adică punem bani deoparte, în pușculiță.', s: { obiecte: [{ k: 'pusc', e: '🐷', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Să zicem că jucăria costă 20 de lei și pui 5 lei pe săptămână. După o săptămână ai 5 lei...', s: { obiecte: [...S(1), { k: 'robot', e: '🤖', l: '20 lei', x: 312, y: 280, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'După două săptămâni ai 10, după trei ai 15, iar după patru săptămâni ai 20 de lei. Poți cumpăra jucăria!', s: { obiecte: [...S(4), { k: 'robot', e: '🤖', l: '20 lei', x: 312, y: 280, m: 80, lumina: true }] } },
  { c: 'C', poza: 'bucuros', t: 'Răbdarea se plătește!' },
  { c: 'B', q: { text: 'Pui 5 lei pe săptămână. Câți lei ai după 2 săptămâni?', var: ['10', '5', '20'], corect: '10', bine: 'Perfect! 5 plus 5 fac 10 lei.', rau: 'După 2 săptămâni ai 5 plus 5, adică 10 lei.' }, s: { obiecte: S(2) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: întâi nevoile, apoi dorințele, și economisim pentru ce ne dorim!', s: { obiecte: [], card: { titlu: '⭐ Banii cu cap', randuri: ['Nevoi: mâncare, casă, haine', 'Dorințe: jucării, dulciuri, jocuri', 'Economisim puțin câte puțin, în pușculiță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Nevoie = nu putem trăi fără ea. Dorință = ne face plăcere. Economisim pas cu pas.' });
  return [
    e('Apa de băut este o...', 'nevoie', ['dorință']),
    e('O acadea este o...', 'dorință', ['nevoie']),
    e('Unde păstrăm banii economisiți?', 'în pușculiță', ['sub pernă, risipiți', 'nicăieri']),
    e('Pui 5 lei pe săptămână. Câți lei ai după 3 săptămâni?', '15', ['10', '8']),
    e('Ce cumpărăm mai întâi?', 'ce avem nevoie', ['ce vedem la reclamă', 'dulciuri']),
    e('A economisi înseamnă...', 'a pune bani deoparte', ['a cheltui tot', 'a pierde bani']),
  ];
}

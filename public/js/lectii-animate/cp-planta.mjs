// Matematică și explorarea mediului, clasa pregătitoare: Plante; părți componente (rădăcină, tulpină, frunze, floare, fruct). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-planta', titlu: 'Părțile unei plante', icon: '🌱', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-partile-plantei'] };
export const CAPITOLE = ['Pornim', 'Părțile plantei', 'Floarea și fructul', 'Ce mâncăm', 'Regula'];

const et = (k, w, x, y, alt = {}) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a', ...alt });
// planta desenată din bucăți: floarea sus, tulpina din pătrățele verzi, două frunze, pământul și rădăcina
const PLANTA = [
  { k: 'fl', e: '🌼', x: 312, y: 70, m: 74 },
  ...Array.from({ length: 8 }, (_, i) => ({ k: `t${i}`, e: '🟩', x: 312, y: 112 + i * 20, m: 16 })),
  { k: 'f1', e: '🍃', x: 268, y: 180, m: 50 }, { k: 'f2', e: '🍃', x: 356, y: 215, m: 50 },
  ...Array.from({ length: 7 }, (_, i) => ({ k: `p${i}`, e: '🟫', x: 222 + i * 30, y: 280, m: 26 })),
  { k: 'rad', w: '╱│╲', x: 312, y: 320, m: 40, c: '#f5deb3' },
];
const ETICHETE = [et('e1', 'floarea', 480, 70), et('e2', 'frunzele', 150, 180), et('e3', 'tulpina', 480, 200), et('e4', 'rădăcina', 480, 320)];
const cu = (chei) => [...PLANTA, ...ETICHETE.map((o) => (chei.includes(o.k) ? { ...o, lumina: true } : o))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cunoaștem părțile unei plante: rădăcina, tulpina, frunzele, floarea și fructul.' },
  { c: 'C', poza: 'gandeste', t: 'Plantele au părți, ca noi?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite o plantă. Sus are floarea, la mijloc tulpina cu frunze, iar în pământ, rădăcina.', s: { obiecte: [...PLANTA, ...ETICHETE] } },
  { c: 'B', poza: 'arata', t: 'Rădăcina ține planta în pământ și ia apa din sol. Tulpina duce apa până la frunze și la flori.', s: { obiecte: cu(['e4', 'e3']) } },
  { c: 'B', poza: 'arata', t: 'Frunzele folosesc lumina soarelui ca să facă hrana plantei. De aceea plantele au nevoie de lumină.', s: { obiecte: cu(['e2']) } },
  { c: 'B', q: { text: 'Ce parte a plantei stă în pământ?', var: ['rădăcina', 'floarea', 'frunza'], corect: 'rădăcina', bine: 'Bravo! Rădăcina stă în pământ și ia apa.', rau: 'În pământ stă rădăcina.' }, s: { obiecte: PLANTA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Din floare se face fructul, iar în fruct sunt semințele. Din semințe cresc plante noi.', s: { obiecte: rand([['a', '🌸', 'floarea'], ['s1', '➡️'], ['b', '🍏', 'fructul'], ['s2', '➡️'], ['c', '🌱', 'plantă nouă']], 150, { m: 66 }) } },
  { c: 'B', q: { text: 'Ce se face din floare?', var: ['fructul', 'rădăcina', 'tulpina'], corect: 'fructul', bine: 'Corect! Din floare se face fructul, cu semințe în el.', rau: 'Floarea se transformă în fruct.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din unele plante mâncăm rădăcina, ca la morcov. Din altele mâncăm frunzele, ca la salată. Din altele, fructul, ca la măr.', s: { obiecte: rand([['m1', '🥕', 'rădăcina'], ['m2', '🥬', 'frunzele'], ['m3', '🍎', 'fructul']], 150, { m: 84 }) } },
  { c: 'B', q: { text: '🥕 Ce parte a morcovului mâncăm?', rostit: 'Ce parte a morcovului mâncăm?', var: ['rădăcina', 'floarea', 'tulpina'], corect: 'rădăcina', bine: 'Bravo! Morcovul este rădăcina plantei.', rau: 'Morcovul crește în pământ: este rădăcina.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: planta are rădăcină, tulpină, frunze, flori și fructe cu semințe. Fiecare parte are un rol.', s: { obiecte: [], card: { titlu: '⭐ Părțile plantei', randuri: ['rădăcina, tulpina, frunzele', 'floarea, fructul cu semințe', 'Fiecare parte are un rol.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Rădăcina ia apa, tulpina o duce, frunzele fac hrana, din floare se face fructul.' });
  return [
    e('Ce parte a plantei ia apa din pământ?', 'rădăcina', ['floarea', 'fructul']),
    e('Ce parte ține frunzele și florile?', 'tulpina', ['rădăcina', 'sămânța']),
    e('Ce parte folosește lumina soarelui ca să facă hrana plantei?', 'frunza', ['rădăcina', 'sămânța']),
    e('Unde găsim semințele?', 'în fruct', ['în rădăcină', 'în frunză']),
    e('🥬 Din salată mâncăm:', 'frunzele', ['rădăcina', 'floarea']),
    e('🍒 Cireașa este:', 'un fruct', ['o rădăcină', 'o tulpină']),
  ];
}

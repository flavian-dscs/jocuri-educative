// Educație rutieră, clasa a II-a: Traversarea străzii. Profesor: Semi.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'rutiera-traversarea', titlu: 'Traversăm strada în siguranță', icon: '🚦', clasa: 2, materie: 'rutiera', mascota: 'semi', catalog: '2-rutiera-traversarea', joc: '/games/quiz-arena/' };
export const CAPITOLE = ['Pornim', 'Unde trecem', 'Semaforul', 'Regula'];

const SEMAFOR = [
  { k: 'rosu', e: '🔴', l: 'stai', x: 200, y: 90, m: 80 },
  { k: 'verde', e: '🟢', l: 'treci', x: 200, y: 230, m: 80 },
  { k: 'om', e: '🧒', x: 420, y: 140, m: 110 },
];
const ATENT = randCuv([['stanga', '1. stânga'], ['dreapta', '2. dreapta'], ['iar', '3. iar stânga']], 290, { m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi învățăm cum traversăm strada fără pericol.' },
  { c: 'C', poza: 'gandeste', t: 'Eu merg mereu la școală cu mama. Dar vreau să știu și singur.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Strada se traversează doar pe trecerea de pietoni, adică pe zebră, cu dungile albe.', s: { obiecte: [{ k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 312, y: 150, m: 50 }, { k: 'om', e: '🧒', x: 312, y: 290, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Înainte să pășești, te oprești pe trotuar și te uiți: la stânga, la dreapta și iar la stânga.', s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 130, m: 100 }, ...ATENT] } },
  { c: 'B', q: { text: 'Unde traversăm strada?', var: ['pe trecerea de pietoni', 'printre mașini', 'unde vrem'], corect: 'pe trecerea de pietoni', bine: 'Corect! Traversăm doar pe trecerea de pietoni.', rau: 'Strada se traversează doar pe trecerea de pietoni.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unde există semafor pentru pietoni, ascultăm de el. Omulețul roșu înseamnă stai. Omulețul verde înseamnă că poți trece.', s: { obiecte: SEMAFOR } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă verdele începe să clipească?' },
  { c: 'B', poza: 'arata', t: 'Atunci nu mai pornești. Aștepți următorul verde. Și nu alerga niciodată pe stradă!', s: { obiecte: cu(SEMAFOR, 'verde', { cls: 'pulseaza' }) } },
  { c: 'B', q: { text: 'Omulețul de la semafor este roșu. Ce faci?', var: ['aștept', 'traversez repede', 'alerg'], corect: 'aștept', bine: 'Bravo! La roșu așteptăm pe trotuar.', rau: 'La roșu stăm și așteptăm pe trotuar.' }, s: { obiecte: cu(SEMAFOR, 'rosu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe stradă nu ne uităm în telefon și nu ne jucăm cu mingea. Suntem atenți la mașini.', s: { obiecte: [{ k: 'tel', e: '📱', x: 200, y: 140, m: 90, tai: true }, { k: 'minge', e: '⚽', x: 424, y: 140, m: 90, tai: true }] } },
  { c: 'B', q: { text: 'Cum traversăm strada?', var: ['mergând, atent', 'alergând', 'cu ochii în telefon'], corect: 'mergând, atent', bine: 'Perfect! Mergem liniștit și suntem atenți.', rau: 'Traversăm mergând liniștit și fiind atenți.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte regulile pietonului isteț!', s: { obiecte: [], card: { titlu: '⭐ Traversarea', randuri: ['Doar pe trecerea de pietoni', 'Mă uit: stânga, dreapta, iar stânga', 'Roșu – stau. Verde – trec, fără să alerg'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Trecem pe zebră, la verde, după ce ne uităm stânga, dreapta, stânga.' });
  return [
    e('Omulețul verde înseamnă...', 'poți trece', ['stai', 'alergi']),
    e('Omulețul roșu înseamnă...', 'stai', ['treci', 'alergi']),
    e('Înainte să traversezi, te uiți...', 'stânga, dreapta, stânga', ['doar în sus', 'în telefon']),
    e('Trecerea de pietoni se mai numește...', 'zebră', ['girafă', 'pod']),
    e('Verdele clipește. Ce faci?', 'aștept', ['fug', 'pornesc']),
    e('Unde aștepți să traversezi?', 'pe trotuar', ['pe stradă', 'între mașini']),
  ];
}

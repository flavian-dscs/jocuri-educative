// Matematică și explorarea mediului, clasa I: Vecinii numerelor și ordonarea până la 31. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-vecini', titlu: 'Vecinii numerelor', icon: '🏘️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: '1-matematica-vecini-0-10', joc: '/games/matematica-aventurilor/' };
export const CAPITOLE = ['Pornim', 'Vecinii', 'Încearcă tu', 'Regula'];

// o stradă cu trei case; numărul din mijloc este al nostru, vecinii stau de o parte și de alta
const strada = (a, b, c, { ascunde = [] } = {}) => [a, b, c].flatMap((n, i) => [
  { k: `h${i}`, e: '🏠', x: 150 + i * 162, y: 120, m: 110, lumina: i === 1 },
  { k: `n${i}`, w: ascunde.includes(i) ? '?' : String(n), box: true, bg: i === 1 ? '#fde68a' : '#fff', m: 40, x: 150 + i * 162, y: 245 },
]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm că și numerele au vecini, la fel ca oamenii de pe stradă.' },
  { c: 'C', poza: 'gandeste', t: 'Numerele au vecini? Unde locuiesc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe strada numerelor! Uite casa numărului cinci. În stânga lui stă patru, în dreapta lui stă șase.', s: { obiecte: strada(4, 5, 6) } },
  { c: 'B', poza: 'arata', t: 'Vecinul din stânga este cu unu mai mic. Vecinul din dreapta este cu unu mai mare.', s: { creta: ['5 − 1 = 4', '5 + 1 = 6'], cretaY: 295 } },
  { c: 'B', q: { text: 'Care sunt vecinii lui 8?', rostit: 'Care sunt vecinii numărului opt?', var: ['7 și 9', '6 și 10', '8 și 9'], corect: '7 și 9', bine: 'Bravo! Șapte este înainte, nouă este după.', rau: 'Cu unu mai mic: șapte. Cu unu mai mare: nouă.' }, s: { obiecte: strada(7, 8, 9, { ascunde: [0, 2] }), creta: [] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și numerele mari au vecini? De exemplu douăzeci?', s: { obiecte: strada(19, 20, 21, { ascunde: [0, 2] }) } },
  { c: 'B', poza: 'arata', t: 'Desigur! Înaintea lui douăzeci vine nouăsprezece, iar după el vine douăzeci și unu.', s: { obiecte: strada(19, 20, 21) } },
  { c: 'B', q: { text: 'Ce număr vine după 29?', rostit: 'Ce număr vine imediat după douăzeci și nouă?', var: [28, 30, 31], corect: 30, bine: 'Corect! După douăzeci și nouă vine treizeci.', rau: 'Douăzeci și nouă plus unu fac treizeci.' }, s: { obiecte: strada(28, 29, 30, { ascunde: [0, 2] }) } },
  { c: 'B', q: { text: 'Ce număr vine înainte de 14?', rostit: 'Ce număr vine imediat înainte de paisprezece?', var: [13, 15, 12], corect: 13, bine: 'Perfect! Înaintea lui paisprezece este treisprezece.', rau: 'Paisprezece minus unu fac treisprezece.' }, s: { obiecte: strada(13, 14, 15, { ascunde: [0, 2] }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Vecinul mic e cu unu mai puțin, vecinul mare e cu unu mai mult!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cum găsim vecinii unui număr.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Vecinii numerelor', randuri: ['Vecinul dinainte: cu 1 mai mic.', 'Vecinul de după: cu 1 mai mare.', 'Vecinii lui 10 sunt 9 și 11.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înainte: cu 1 mai mic. După: cu 1 mai mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('? 3 ?  Vecinii lui 3', 'Care sunt vecinii numărului trei?', '2 și 4', ['1 și 5', '3 și 4']),
    e('După 10 vine…', 'Ce număr vine după zece?', 11, [9, 12]),
    e('Înainte de 20 vine…', 'Ce număr vine înainte de douăzeci?', 19, [21, 18]),
    e('? 16 ?  Vecinii lui 16', 'Care sunt vecinii numărului șaisprezece?', '15 și 17', ['14 și 18', '16 și 17']),
    e('După 30 vine…', 'Ce număr vine după treizeci?', 31, [29, 40]),
    e('Înainte de 1 vine…', 'Ce număr vine înainte de unu?', 0, [2, 10]),
  ];
}

// Comunicare în limba română, clasa I: Alfabetul limbii române – cele 31 de litere în ordine; unde stau Ă, Â, Î,
// Ș, Ț; la ce folosește ordinea alfabetică (catalogul, lista de nume, dicționarul). Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl1-alfabetul', titlu: 'Alfabetul limbii române', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-alfabetul'] };
export const CAPITOLE = ['Pornim', 'Cele 31 de litere', 'Literele cu semne', 'Ordinea alfabetică', 'Regula'];

const LITERE = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Î', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'Ș', 'T', 'Ț', 'U', 'V', 'W', 'X', 'Y', 'Z'];
// alfabetul pe trei rânduri: 11 + 10 + 10 litere; pe fiecare cartonaș, litera de tipar și, dedesubt, cea de mână
const ALFABET = [
  ...randCuv(LITERE.slice(0, 11).map((l) => [`l${l}`, l]), 80, { m: 26, mana: 'si' }),
  ...randCuv(LITERE.slice(11, 21).map((l) => [`l${l}`, l]), 165, { m: 26, mana: 'si' }),
  ...randCuv(LITERE.slice(21).map((l) => [`l${l}`, l]), 250, { m: 26, mana: 'si' }),
];
const CU_SEMNE = ['lĂ', 'lÂ', 'lÎ', 'lȘ', 'lȚ'];
const RARE = ['lK', 'lQ', 'lW', 'lY'];
const lista = (nume, y = 120) => nume.map((n, i) => ({ k: `n${n}`, w: `${i + 1}. ${n}`, box: true, m: 28, x: 312, y: y + i * 60 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai învățat multe litere. Azi le așezăm pe toate în ordine, într-un șir care se numește alfabet.' },
  { c: 'C', poza: 'gandeste', t: 'Câte litere are alfabetul nostru?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alfabetul limbii române are treizeci și una de litere. Fiecare are locul ei în șir, mereu același. Începe cu A și se termină cu Z.', s: { obiecte: cu(ALFABET, ['lA', 'lZ'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'Hai să le spunem împreună, rar: A, Ă, Â, B, C, D, E, F, G, H, I, Î, J, K, L, M, N, O, P, Q, R, S, Ș, T, Ț, U, V, W, X, Y, Z.', s: { obiecte: ALFABET } },
  { c: 'B', q: { text: 'Ce literă vine după B?', rostit: 'În alfabet, ce literă vine după litera B?', var: ['C', 'A', 'D'], corect: 'C', bine: 'Bravo! A, B, C.', rau: 'Spune rar: A, Ă, Â, B, C. După B vine C.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Literele cu semne stau lângă sora lor fără semn. Ă și Â vin după A. Î vine după I. Ș vine după S, iar Ț vine după T.', s: { obiecte: cu(ALFABET, CU_SEMNE, { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'C', poza: 'bucuros', t: 'Și literele rare, K, Q, W, Y, au și ele locul lor!', s: { obiecte: cu(ALFABET, RARE, { lumina: true, bg: '#fecdd3' }) } },
  { c: 'B', q: { text: 'Ce literă vine între S și T?', rostit: 'În alfabet, ce literă vine între S și T?', var: ['Ș', 'Ț', 'R'], corect: 'Ș', bine: 'Corect! S, Ș, T.', rau: 'Ș vine imediat după S: S, Ș, T.' }, s: { obiecte: cu(ALFABET, ['lS', 'lT'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Ce literă vine după I?', rostit: 'În alfabet, ce literă vine imediat după litera I?', var: ['Î', 'J', 'Â'], corect: 'Î', bine: 'Bravo! I, Î, J.', rau: 'Î stă lângă sora lui, I: I, Î, J.' }, s: { obiecte: cu(ALFABET, ['lI'], { lumina: true, bg: '#fde68a' }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La ce ne ajută ordinea? În catalogul clasei, numele copiilor sunt scrise în ordinea alfabetului, după prima literă. Ana, Bogdan, Dana.', s: { obiecte: [{ k: 'cat', e: '📒', x: 110, y: 200, m: 90 }, ...lista(['Ana', 'Bogdan', 'Dana'])] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci Ana e prima, pentru că A e prima literă!' },
  { c: 'B', q: { text: 'Cine e scris primul în catalog?', rostit: 'Cine este scris primul în catalog: Mihai, Elena sau Radu?', var: ['Elena', 'Mihai', 'Radu'], corect: 'Elena', bine: 'Perfect! E vine înaintea lui M și R.', rau: 'Uită-te la prima literă: E, M, R. Litera E vine prima, deci Elena.' }, s: { obiecte: [{ k: 'cat', e: '📒', x: 312, y: 110, m: 90 }, ...randCuv([['m', 'Mihai'], ['e', 'Elena'], ['r', 'Radu']], 260, { m: 28 })] } },
  { c: 'B', poza: 'arata', t: 'Tot în ordinea alfabetului sunt așezate cuvintele în dicționar, cartea care ne spune ce înseamnă cuvintele.', s: { obiecte: [{ k: 'dic', e: '📚', x: 312, y: 150, m: 120 }, ...randCuv([['d1', 'A…'], ['d2', 'B…'], ['d3', 'C…']], 300, { m: 26 })] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: alfabetul are treizeci și una de litere, mereu în aceeași ordine.', s: { obiecte: [], card: { titlu: '⭐ Alfabetul', randuri: ['31 de litere, de la A la Z', 'A Ă Â … I Î … S Ș T Ț … Z', 'Catalogul și dicționarul folosesc ordinea alfabetică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune alfabetul rar, de la A, până ajungi la litera căutată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă vine după M?', 'În alfabet, ce literă vine după litera M?', 'N', ['L', 'O']),
    e('Ce literă vine după T?', 'În alfabet, ce literă vine imediat după litera T?', 'Ț', ['U', 'S']),
    e('Ce literă vine înainte de B?', 'În alfabet, ce literă vine imediat înainte de litera B?', 'Â', ['A', 'C']),
    e('Cu ce literă se termină alfabetul?', null, 'Z', ['Y', 'X']),
    e('Câte litere are alfabetul limbii române?', null, '31', ['26', '30'], 'Numără literele de la A la Z, cu tot cu Ă, Â, Î, Ș, Ț.'),
    e('Cine e scris primul în catalog?', 'Cine este scris primul în catalog: Victor, Cosmin sau Ioana?', 'Cosmin', ['Ioana', 'Victor'], 'Uită-te la prima literă a fiecărui nume.'),
  ];
}

// Muzică și mișcare, clasa pregătitoare: Dansul cu o mișcare care se repetă. Profesor: Noti.
import { randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-dans', titlu: 'Dansul cu mișcări care se repetă', icon: '💃', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['0-muzica-dans-miscare-repetata'] };
export const CAPITOLE = ['Pornim', 'Pașii dansului', 'Hora', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi învățăm un dans simplu. Secretul lui: o mișcare care se repetă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite pașii: un pas la dreapta, apropii piciorul, bați din palme. Apoi la stânga: pas, apropii, bați din palme.', s: { obiecte: coloanaCuv([['p1', '1. Pas la dreapta'], ['p2', '2. Apropii piciorul'], ['p3', '3. Bat din palme']], 100) } },
  { c: 'B', poza: 'arata', t: 'Și o luăm de la capăt! Dreapta, stânga, dreapta, stânga, mereu la fel, pe muzică.', s: { obiecte: randCuv([['r', '➡️ 👏  ⬅️ 👏  ➡️ 👏  ⬅️ 👏']], 150) } },
  { c: 'B', q: { text: 'Dreapta, stânga, dreapta... Unde mergem acum?', var: ['la stânga', 'la dreapta', 'în sus'], corect: 'la stânga', bine: 'Corect! Mișcarea se repetă.', rau: 'După dreapta vine stânga.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă greșesc pasul?' },
  { c: 'B', poza: 'bucuros', t: 'Te uiți la colegi și intri din nou în ritm. La dans ne ajutăm unii pe alții!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hora e dansul nostru românesc. Ne prindem de mână, în cerc, și facem aceiași pași, toți deodată.', s: { obiecte: [{ k: 'd', e: '⭕', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum ne prindem la horă?', var: ['de mână, în cerc', 'fiecare singur', 'spate în spate'], corect: 'de mână, în cerc', bine: 'Bravo! Hora ne unește.', rau: 'La horă ne prindem de mână, în cerc.' } },
  { c: 'B', q: { text: 'Ce face ca un dans să fie ușor de învățat?', var: ['mișcarea care se repetă', 'pașii mereu noi', 'să nu ascultăm muzica'], corect: 'mișcarea care se repetă', bine: 'Corect! Repetiția ne ajută.', rau: 'Mișcarea care se repetă face dansul ușor.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: învățăm pașii, îi repetăm pe muzică și dansăm împreună, ca la horă!', s: { obiecte: [], card: { titlu: '⭐ Dansul', randuri: ['Pas, apropii, bat din palme', 'Dreapta, apoi stânga', 'Hora: de mână, în cerc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Dansul simplu are o mișcare care se repetă. Hora se dansează de mână, în cerc.' });
  return [
    e('⭕ Dansul românesc în cerc se numește...', 'Dansul românesc în cerc cum se numește?', 'hora', ['valsul', 'tangoul']),
    e('➡️ 👏 ⬅️ 👏 ➡️ 👏 ... Ce urmează?', 'Dreapta, palme, stânga, palme, dreapta, palme. Ce urmează?', 'stânga', ['dreapta', 'sus']),
    e('Dacă greșesc pasul, mă uit la...', null, 'colegi', ['tavan', 'ceas']),
    e('Dansul îl facem pe...', null, 'muzică', ['întuneric', 'fugă']),
    e('Un dans ușor are o mișcare care se...', null, 'repetă', ['ascunde', 'termină imediat']),
  ];
}

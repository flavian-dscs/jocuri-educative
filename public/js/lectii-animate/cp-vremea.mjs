// Matematică și explorarea mediului, clasa pregătitoare: Date; colectarea și gruparea datelor – calendarul vremii pe o săptămână. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-vremea', titlu: 'Calendarul vremii', icon: '⛅', clasa: 0, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['0-matematica-calendarul-vremii'] };
export const CAPITOLE = ['Pornim', 'Simbolurile', 'Calendarul', 'Numărăm', 'Regula'];

const SIMB = rand([['v1', '☀️', 'însorit'], ['v2', '⛅', 'înnorat'], ['v3', '🌧️', 'ploaie'], ['v4', '❄️', 'ninsoare'], ['v5', '💨', 'vânt']], 150, { m: 64 });
const ZILE = [['luni', '☀️'], ['marți', '☀️'], ['miercuri', '🌧️'], ['joi', '⛅'], ['vineri', '☀️']];
const CAL = ZILE.flatMap(([z, e], i) => [{ k: `z${i}`, w: z, box: true, m: 20, x: 80 + i * 116, y: 100 }, { k: `s${i}`, e, x: 80 + i * 116, y: 190, m: 56 }]);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem un calendar al vremii: în fiecare zi desenăm cum este vremea.' },
  { c: 'C', poza: 'bucuros', t: 'Azi e soare!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Folosim simboluri: soarele pentru vreme însorită, norul pentru înnorat, picăturile pentru ploaie, fulgul pentru ninsoare și vântul.', s: { obiecte: SIMB } },
  { c: 'B', q: { text: 'Ce simbol punem când plouă?', var: ['🌧️', '☀️', '❄️'], corect: '🌧️', bine: 'Bravo! Norul cu picături înseamnă ploaie.', rau: 'Pentru ploaie desenăm norul cu picături.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite calendarul nostru pe o săptămână de școală. Luni a fost soare, marți tot soare, miercuri a plouat, joi a fost înnorat, iar vineri iar soare.', s: { obiecte: CAL } },
  { c: 'B', q: { text: 'Câte zile cu soare au fost?', var: [3, 2, 5], corect: 3, bine: 'Corect! Luni, marți și vineri: trei zile cu soare.', rau: 'Numără sorii: luni, marți, vineri. Sunt trei.' } },
  { c: 'B', q: { text: 'În ce zi a plouat?', var: ['miercuri', 'luni', 'vineri'], corect: 'miercuri', bine: 'Bravo! Miercuri a plouat.', rau: 'Caută norul cu picături: este sub miercuri.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum grupăm simbolurile pe rânduri și le numărăm: trei sori, o ploaie și un nor. Cel mai des a fost soare.', s: { obiecte: [
    ...['☀️', '☀️', '☀️'].map((e, i) => ({ k: `r${i}`, e, x: 200 + i * 70, y: 90, m: 50 })), { k: 'n1', w: '3', box: true, m: 26, x: 470, y: 90, bg: '#fde68a' },
    { k: 'r3', e: '🌧️', x: 200, y: 180, m: 50 }, { k: 'n2', w: '1', box: true, m: 26, x: 470, y: 180, bg: '#fde68a' },
    { k: 'r4', e: '⛅', x: 200, y: 270, m: 50 }, { k: 'n3', w: '1', box: true, m: 26, x: 470, y: 270, bg: '#fde68a' }] } },
  { c: 'B', q: { text: 'Ce vreme a fost cel mai des?', var: ['☀️ soare', '🌧️ ploaie', '⛅ înnorat'], corect: '☀️ soare', bine: 'Corect! Soarele are rândul cel mai lung.', rau: 'Rândul cel mai lung este al soarelui: trei zile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: desenăm vremea în fiecare zi, apoi numărăm simbolurile ca să vedem ce vreme a fost cel mai des.', s: { obiecte: [], card: { titlu: '⭐ Calendarul vremii', randuri: ['Desenăm vremea în fiecare zi.', '☀️  ⛅  🌧️  ❄️  💨', 'Numărăm: ce vreme a fost cel mai des?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numără fiecare simbol. Cel mai des este cel care apare de cele mai multe ori.' });
  return [
    e('Ce simbol punem când ninge?', null, '❄️', ['☀️', '🌧️']),
    e('☀️☀️🌧️☀️ Câte zile cu soare?', 'Soare, soare, ploaie, soare. Câte zile cu soare?', 3, [1, 4]),
    e('🌧️🌧️☀️🌧️ Ce vreme a fost cel mai des?', 'Ploaie, ploaie, soare, ploaie. Ce vreme a fost cel mai des?', 'ploaie', ['soare', 'ninsoare']),
    e('Ce luăm cu noi când plouă?', null, '☂️ umbrela', ['🕶️ ochelarii de soare', '🩴 papucii de plajă']),
    e('⛅ Ce înseamnă acest simbol?', 'Soare pe jumătate acoperit de un nor. Ce înseamnă acest simbol?', 'înnorat', ['ninsoare', 'ploaie']),
    e('Câte zile are calendarul unei săptămâni de școală?', null, 5, [7, 3]),
  ];
}

// Comunicare în limba română, clasa I: Grupurile de litere che, chi, ghe, ghi. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-che-chi', titlu: 'Grupurile de litere che, chi, ghe, ghi', icon: '🔠', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-che-chi-ghe-ghi', joc: '/games/academia-cuvintelor/', programa: ['1-romana-che-chi-ghe-ghi'] };
export const CAPITOLE = ['Pornim', 'che, chi', 'ghe, ghi', 'Regula'];

const desene = (lista) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y: 100, m: 90 }, { k: `${k}w`, w, box: true, m: 24, x, y: 205 }];
});
const grup = (w) => ({ k: 'grup', w, box: true, bg: '#bbf7d0', m: 44, x: 312, y: 320 });
const lipsa = (k, e, w) => [{ k, e, x: 312, y: 110, m: 120 }, { k: `${k}w`, w, box: true, m: 34, x: 312, y: 250 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja grupurile ce, ci, ge și gi. Azi le cunoaștem pe verișoarele lor: che, chi, ghe și ghi.' },
  { c: 'C', poza: 'gandeste', t: 'Au trei litere! Cum se citesc?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: cheie, ureche, chec. Toate au grupul che. Se aude tare, nu moale ca în cer.', s: { obiecte: [...desene([['cheie', '🔑', 'cheie'], ['ureche', '👂', 'ureche'], ['chec', '🍰', 'chec']]), grup('che')] } },
  { c: 'B', poza: 'arata', t: 'Și acum: chitară, ochi, chibrit. Toate au grupul chi.', s: { obiecte: [...desene([['chitara', '🎸', 'chitară'], ['ochi', '👀', 'ochi'], ['chibrit', '🔥', 'chibrit']]), grup('chi')] } },
  { c: 'B', q: { text: 'Ce grup lipsește? __tară 🎸', rostit: 'Ce grup de litere lipsește din cuvântul chitară?', var: ['chi', 'ci', 'che'], corect: 'chi', bine: 'Bravo! Chi-ta-ră începe cu grupul chi.', rau: 'Ascultă: chitară. Începe cu grupul chi.' }, s: { obiecte: lipsa('q1', '🎸', '__tară') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La fel se întâmplă cu ghe: gheată, ghem, gheață.', s: { obiecte: [...desene([['gheata', '🥾', 'gheată'], ['ghem', '🧶', 'ghem'], ['gheata2', '🧊', 'gheață']]), grup('ghe')] } },
  { c: 'B', poza: 'arata', t: 'Și cu ghi: ghiozdan, ghindă, ghiocel.', s: { obiecte: [...desene([['ghiozdan', '🎒', 'ghiozdan'], ['ghinda', '🌰', 'ghindă'], ['ghiocel', '🌼', 'ghiocel']]), grup('ghi')] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci ce face litera h acolo, la mijloc?' },
  { c: 'B', poza: 'bucuros', t: 'Ea este ca un scut: face ca sunetul să rămână tare. Fără ea, am citi ce și ge, moale.' },
  { c: 'B', q: { text: 'Ce grup lipsește? __ozdan 🎒', rostit: 'Ce grup de litere lipsește din cuvântul ghiozdan?', var: ['gi', 'ghi', 'ghe'], corect: 'ghi', bine: 'Corect! Ghioz-dan începe cu grupul ghi.', rau: 'Ascultă: ghiozdan. Începe cu grupul ghi.' }, s: { obiecte: lipsa('q2', '🎒', '__ozdan') } },
  { c: 'B', q: { text: 'Ce grup lipsește? __ie 🔑', rostit: 'Ce grup de litere lipsește din cuvântul cheie?', var: ['ce', 'che', 'chi'], corect: 'che', bine: 'Perfect! Cheie începe cu grupul che.', rau: 'Ascultă: cheie. Începe cu grupul che.' }, s: { obiecte: lipsa('q3', '🔑', '__ie') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele patru grupuri cu litera h.', s: { obiecte: [], card: { titlu: '⭐ che, chi, ghe, ghi', randuri: ['che: cheie. chi: chitară, ochi.', 'ghe: ghem. ghi: ghiozdan, ghiocel.', 'Cu h la mijloc, sunetul rămâne tare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, gol, corect, alte) => ({ q: `Ce grup lipsește? ${emoji} ${gol}`, rostit: `Ce grup de litere lipsește din cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar: se aude che, chi, ghe sau ghi?' });
  return [
    e('👀', 'ochi', 'o__', 'chi', ['ci', 'che']),
    e('🧶', 'ghem', '__m', 'ghe', ['ge', 'ghi']),
    e('🌼', 'ghiocel', '__ocel', 'ghi', ['gi', 'ghe']),
    e('👂', 'ureche', 'ure__', 'che', ['ce', 'chi']),
    e('🌰', 'ghindă', '__ndă', 'ghi', ['gi', 'chi']),
    e('🍰', 'chec', '__c', 'che', ['ce', 'ghe']),
  ];
}

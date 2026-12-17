// Comunicare în limba română, clasa I: Grupurile de litere ce, ci, ge, gi. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-ce-ci-ge-gi', titlu: 'Grupurile de litere ce, ci, ge, gi', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-ce-ci-ge-gi', joc: '/games/academia-cuvintelor/', programa: ['1-romana-ce-ci-ge-gi'] };
export const CAPITOLE = ['Pornim', 'ce, ci', 'ge, gi', 'Regula'];

// un rând de desene, cu cuvântul sub fiecare; grupul de litere e scris separat, pe cartonaș galben
const desene = (lista) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y: 100, m: 90 }, { k: `${k}w`, w, box: true, m: 24, x, y: 205 }];
});
const grup = (w, y = 320) => ({ k: 'grup', w, box: true, bg: '#fde68a', m: 44, x: 312, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi descoperim patru grupuri de litere care se citesc împreună: ce, ci, ge și gi.' },
  { c: 'C', poza: 'gandeste', t: 'Grupuri de litere? Adică două litere care stau mereu împreună?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ascultă: ceas, cer, ceapă. Toate încep cu grupul ce.', s: { obiecte: [...desene([['ceas', '⏰', 'ceas'], ['cer', '🌌', 'cer'], ['ceapa', '🧅', 'ceapă']]), grup('ce')] } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă: cireașă, cizme, cinci. Toate au grupul ci.', s: { obiecte: [...desene([['cires', '🍒', 'cireașă'], ['cizme', '👢', 'cizme'], ['cinci', '5️⃣', 'cinci']]), grup('ci')] } },
  { c: 'C', poza: 'gandeste', t: 'Dar în cuvântul cal nu se aude la fel!', s: { obiecte: [...desene([['cal', '🐴', 'cal'], ['cap', '🙂', 'cap']])] } },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Sunetul se schimbă doar când vin împreună cu e sau cu i. De aceea le învățăm ca grup.' },
  { c: 'B', q: { text: 'Ce grup lipsește? __reașă 🍒', rostit: 'Ce grup de litere lipsește din cuvântul cireașă?', var: ['ci', 'ce', 'ge'], corect: 'ci', bine: 'Bravo! Ci-rea-șă începe cu grupul ci.', rau: 'Ascultă: cireașă. Începe cu grupul ci.' }, s: { obiecte: [{ k: 'q1', e: '🍒', x: 312, y: 110, m: 120 }, { k: 'q1w', w: '__reașă', box: true, m: 34, x: 312, y: 250 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La fel se întâmplă și cu grupul ge: ger, gem, genunchi.', s: { obiecte: [...desene([['ger', '🥶', 'ger'], ['gem', '🍓', 'gem'], ['genunchi', '🦵', 'genunchi']]), grup('ge')] } },
  { c: 'B', poza: 'arata', t: 'Și cu grupul gi: girafă, gimnastică, ginere.', s: { obiecte: [...desene([['girafa', '🦒', 'girafă'], ['gimn', '🤸', 'gimnastică'], ['ginere', '🤵', 'ginere']]), grup('gi')] } },
  { c: 'B', q: { text: 'Ce grup lipsește? __rafă 🦒', rostit: 'Ce grup de litere lipsește din cuvântul girafă?', var: ['ge', 'gi', 'ci'], corect: 'gi', bine: 'Corect! Gi-ra-fă începe cu grupul gi.', rau: 'Ascultă: girafă. Începe cu grupul gi.' }, s: { obiecte: [{ k: 'q2', e: '🦒', x: 312, y: 110, m: 120 }, { k: 'q2w', w: '__rafă', box: true, m: 34, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Ce grup lipsește? __as ⏰', rostit: 'Ce grup de litere lipsește din cuvântul ceas?', var: ['ci', 'ce', 'ge'], corect: 'ce', bine: 'Perfect! Ceas începe cu grupul ce.', rau: 'Ascultă: ceas. Începe cu grupul ce.' }, s: { obiecte: [{ k: 'q3', e: '⏰', x: 312, y: 110, m: 120 }, { k: 'q3w', w: '__as', box: true, m: 34, x: 312, y: 250 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot citi: cinci cireșe, ceas, girafă și gem!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele patru grupuri și citește-le mereu împreună.', s: { obiecte: [], card: { titlu: '⭐ Grupurile de litere', randuri: ['ce: ceas, cer. ci: cireașă, cinci.', 'ge: ger, gem. gi: girafă, gimnastică.', 'Cele două litere se citesc împreună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, gol, corect, alte) => ({ q: `Ce grup lipsește? ${emoji} ${gol}`, rostit: `Ce grup de litere lipsește din cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă începutul: ce, ci, ge sau gi?' });
  return [
    e('👢', 'cizme', '__zme', 'ci', ['ce', 'gi']),
    e('🧅', 'ceapă', '__apă', 'ce', ['ci', 'ge']),
    e('🥶', 'ger', '__r', 'ge', ['gi', 'ce']),
    e('🤸', 'gimnastică', '__mnastică', 'gi', ['ge', 'ci']),
    e('5️⃣', 'cinci', '__nci', 'ci', ['ce', 'gi']),
    e('🍓', 'gem', '__m', 'ge', ['gi', 'ce']),
  ];
}

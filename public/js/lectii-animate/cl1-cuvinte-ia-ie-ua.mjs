// Comunicare în limba română, clasa I: Citim cuvinte cu ia, ie, ua, uă (iarnă, iarbă, iepure, miere, ziua,
// două, ouă, plouă): vocalele se citesc legat, în aceeași silabă. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-cuvinte-ia-ie-ua', titlu: 'Citim cuvinte cu ia, ie, ua și uă', icon: '🐰', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-cuvinte-cu-ia-ie-ua-ua'] };
export const CAPITOLE = ['Pornim', 'ia și ie', 'ua și uă', 'Citim', 'Regula'];

// un rând de desene cu cuvântul despărțit în silabe dedesubt; grupul e scris separat, pe cartonaș galben
const desene = (lista) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y: 100, m: 90 }, { k: `${k}w`, w, box: true, m: 26, x, y: 210 }];
});
const grup = (w) => ({ k: 'grup', w, box: true, bg: '#fde68a', m: 46, x: 312, y: 320 });
const intrebare = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 120 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai citit cu mine oa și ea. Azi mai citim patru grupuri de vocale lipite: ia, ie, ua și uă.' },
  { c: 'C', poza: 'gandeste', t: 'Și pe acestea le citim dintr-o suflare?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Ascultă: iar-nă, iar-bă. Vocalele i și a stau în aceeași silabă.', s: { obiecte: [...desene([['iarna', '❄️', 'iar-nă'], ['iarba', '🌿', 'iar-bă']]), grup('ia')] } },
  { c: 'B', poza: 'arata', t: 'Acum ascultă: ie-pu-re, ied, mie-re. Aici stau împreună vocalele i și e.', s: { obiecte: [...desene([['iepure', '🐰', 'ie-pu-re'], ['ied', '🐐', 'ied'], ['miere', '🍯', 'mie-re']]), grup('ie')] } },
  { c: 'B', q: { text: '🐰 Ce grup lipsește? __pure', rostit: 'Ce grup de litere lipsește din cuvântul iepure?', var: ['ie', 'ia', 'ei'], corect: 'ie', bine: 'Bravo! Ie-pu-re începe cu ie.', rau: 'Ascultă: ie-pu-re. La început auzim ie.' }, s: { obiecte: intrebare('🐰', '__pure') } },
  { c: 'B', q: { text: '❄️ Ce grup lipsește? __rnă', rostit: 'Ce grup de litere lipsește din cuvântul iarnă?', var: ['ie', 'ia', 'ea'], corect: 'ia', bine: 'Corect! Iar-nă începe cu ia.', rau: 'Ascultă: iar-nă. La început auzim ia.' }, s: { obiecte: intrebare('❄️', '__rnă') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum vocala u. Ascultă: do-uă, no-uă, o-uă. Grupul se termină cu litera ă, cu căciulă.', s: { obiecte: [...desene([['doua', '2️⃣', 'do-uă'], ['noua', '9️⃣', 'no-uă'], ['oua', '🥚🥚', 'o-uă']]), grup('uă')] } },
  { c: 'B', poza: 'arata', t: 'Iar în cuvântul zi-ua grupul se termină cu litera a, fără căciulă. Ziua e partea luminoasă, când e soare.', s: { obiecte: [{ k: 'ziuae', e: '🌞', x: 312, y: 100, m: 100 }, { k: 'ziuaw', w: 'zi-ua', box: true, m: 30, x: 312, y: 210 }, grup('ua')] } },
  { c: 'C', poza: 'gandeste', t: 'Deci ascult bine sfârșitul: a sau ă?' },
  { c: 'B', q: { text: '🌧️ Ce grup lipsește? plo__', rostit: 'Ce grup de litere lipsește din cuvântul plouă?', var: ['ua', 'uă', 'ia'], corect: 'uă', bine: 'Perfect! Plo-uă se termină cu uă.', rau: 'Ascultă: plo-uă. La sfârșit auzim uă, cu ă.' }, s: { obiecte: intrebare('🌧️', 'plo__') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să citim o propoziție. Iarna, iepurele caută iarbă sub zăpadă.', s: { obiecte: [{ k: 'pe', e: '🐰❄️🌿', x: 312, y: 110, m: 80 }, { k: 'pw', w: 'Iarna, iepurele caută iarbă sub zăpadă.', box: true, m: 24, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Câte cuvinte cu ia sau ie are propoziția?', rostit: 'Câte cuvinte cu ia sau cu ie are propoziția: Iarna, iepurele caută iarbă sub zăpadă?', var: ['trei', 'unul', 'șase'], corect: 'trei', bine: 'Bravo! Iarna, iepurele și iarbă.', rau: 'Caută-le: iarna, iepurele și iarbă. Sunt trei.' } },
  { c: 'B', poza: 'arata', t: 'Încă una: Găina a făcut două ouă. Citește legat: do-uă, o-uă.', s: { obiecte: [{ k: 'pe', e: '🐔🥚🥚', x: 312, y: 110, m: 80 }, { k: 'pw', w: 'Găina a făcut două ouă.', box: true, m: 28, x: 312, y: 260 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am citit: iarnă, iepure, miere, ziua, două ouă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ia, ie, ua și uă se citesc legat, în aceeași silabă.', s: { obiecte: [], card: { titlu: '⭐ ia, ie, ua, uă', randuri: ['ia: iar-nă · ie: ie-pu-re, mie-re', 'ua: zi-ua · uă: do-uă, o-uă, plo-uă', 'Se citesc dintr-o suflare, în aceeași silabă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă grupul de vocale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🌿 Ce grup lipsește? __rbă', 'Ce grup de litere lipsește din cuvântul iarbă?', 'ia', ['ie', 'ua']),
    e('🍯 Ce grup lipsește? m__re', 'Ce grup de litere lipsește din cuvântul miere?', 'ie', ['ia', 'ei']),
    e('9️⃣ Ce grup lipsește? no__', 'Ce grup de litere lipsește din cuvântul nouă?', 'uă', ['ua', 'ia']),
    e('🌞 Ce grup lipsește? zi__', 'Ce grup de litere lipsește din cuvântul ziua?', 'ua', ['uă', 'ie']),
    e('Cum despărțim „iepure”?', 'Cum despărțim în silabe cuvântul iepure?', 'ie-pu-re', ['i-e-pu-re', 'iep-u-re']),
    e('Câte silabe are „ied”?', 'Câte silabe are cuvântul ied?', 'una', ['două', 'trei'], 'Ie se citește dintr-o suflare: ied.'),
  ];
}

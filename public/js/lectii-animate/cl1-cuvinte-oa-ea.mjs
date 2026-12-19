// Comunicare în limba română, clasa I: Citim cuvinte cu oa și ea (soare, floare, școală, seară, stea, fereastră):
// cele două vocale se citesc împreună, în aceeași silabă. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-cuvinte-oa-ea', titlu: 'Citim cuvinte cu oa și ea', icon: '☀️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-cuvinte-cu-oa-ea'] };
export const CAPITOLE = ['Pornim', 'oa', 'ea', 'Citim', 'Regula'];

// un rând de desene cu cuvântul despărțit în silabe dedesubt; grupul e scris separat, pe cartonaș galben
const desene = (lista) => lista.flatMap(([k, e, w], i, a) => {
  const x = Math.round((624 * (i + 1)) / (a.length + 1));
  return [{ k: `${k}e`, e, x, y: 100, m: 90 }, { k: `${k}w`, w, box: true, m: 26, x, y: 210 }];
});
const grup = (w) => ({ k: 'grup', w, box: true, bg: '#fde68a', m: 46, x: 312, y: 320 });
const intrebare = (e, w) => [{ k: 'qe', e, x: 312, y: 110, m: 120 }, { k: 'qw', w, box: true, m: 36, x: 312, y: 260 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim cuvinte în care două vocale stau lipite și se citesc dintr-o suflare: oa și ea.' },
  { c: 'C', poza: 'gandeste', t: 'Două vocale care se citesc împreună? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: soa-re, floa-re, școa-lă. Vocalele o și a stau în aceeași silabă. Le citim legat, ca un singur pas.', s: { obiecte: [...desene([['soare', '☀️', 'soa-re'], ['floare', '🌷', 'floa-re'], ['scoala', '🏫', 'școa-lă']]), grup('oa')] } },
  { c: 'B', poza: 'arata', t: 'Uite ce se întâmplă dacă punem litera o în cuvântul sare: se face soare! Un cuvânt cu totul nou.', s: { obiecte: [{ k: 'sare', w: 'sare', box: true, m: 40, x: 170, y: 150 }, { k: 'sag', w: '➜', x: 312, y: 150, m: 40 }, { k: 'soarew', w: 'soare', box: true, bg: '#fde68a', m: 40, x: 454, y: 150 }, { k: 'soaree', e: '☀️', x: 454, y: 270, m: 80 }, { k: 'saree', e: '🧂', x: 170, y: 270, m: 80 }] } },
  { c: 'B', q: { text: '🌷 Ce grup lipsește? fl__re', rostit: 'Ce grup de litere lipsește din cuvântul floare?', var: ['oa', 'ea', 'ao'], corect: 'oa', bine: 'Bravo! Floa-re se scrie cu oa.', rau: 'Ascultă: floa-re. Auzim oa.' }, s: { obiecte: intrebare('🌷', 'fl__re') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ascultă: sea-ră, stea, fe-reas-tră. Aici stau împreună vocalele e și a.', s: { obiecte: [...desene([['seara', '🌆', 'sea-ră'], ['stea', '⭐', 'stea'], ['fereastra', '🪟', 'fe-reas-tră']]), grup('ea')] } },
  { c: 'C', poza: 'bucuros', t: 'Stea are o singură silabă, deși are două vocale!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Pentru că ea se citește dintr-o suflare, stea are o singură silabă.' },
  { c: 'B', q: { text: '⭐ Ce grup lipsește? st__', rostit: 'Ce grup de litere lipsește din cuvântul stea?', var: ['oa', 'ea', 'ia'], corect: 'ea', bine: 'Corect! Stea se scrie cu ea.', rau: 'Ascultă: stea. La sfârșit auzim ea.' }, s: { obiecte: intrebare('⭐', 'st__') } },
  { c: 'B', q: { text: '☀️ Câte silabe are „soare”?', rostit: 'Câte silabe are cuvântul soare?', var: ['două', 'trei', 'una'], corect: 'două', bine: 'Bravo! Soa-re are două silabe, pentru că oa stă într-o singură silabă.', rau: 'Bate din palme: soa-re. Sunt două silabe.' }, s: { obiecte: intrebare('☀️', 'soa - re') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să citim împreună o propoziție. Seara, soarele apune și apare prima stea.', s: { obiecte: [{ k: 'pe', e: '🌇⭐', x: 312, y: 110, m: 90 }, { k: 'pw', w: 'Seara, soarele apune și apare prima stea.', box: true, m: 24, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Câte cuvinte cu ea sau oa are propoziția?', rostit: 'Câte cuvinte cu ea sau cu oa are propoziția: Seara, soarele apune și apare prima stea?', var: ['trei', 'unul', 'cinci'], corect: 'trei', bine: 'Perfect! Seara, soarele și stea.', rau: 'Caută-le: seara, soarele și stea. Sunt trei.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum pot citi: o floare, o școală, o stea și o fereastră!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: oa și ea se citesc legat, în aceeași silabă.', s: { obiecte: [], card: { titlu: '⭐ oa și ea', randuri: ['oa: soa-re, floa-re, școa-lă', 'ea: sea-ră, stea, fe-reas-tră', 'Se citesc dintr-o suflare, în aceeași silabă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă: oa sau ea?') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('🏫 Ce grup lipsește? șc__lă', 'Ce grup de litere lipsește din cuvântul școală?', 'oa', ['ea', 'ao']),
    e('🌆 Ce grup lipsește? s__ră', 'Ce grup de litere lipsește din cuvântul seară?', 'ea', ['oa', 'ia']),
    e('🪟 Ce grup lipsește? fer__stră', 'Ce grup de litere lipsește din cuvântul fereastră?', 'ea', ['oa', 'ia']),
    e('🐸 Ce grup lipsește? br__scă', 'Ce grup de litere lipsește din cuvântul broască?', 'oa', ['ea', 'ua']),
    e('Cum despărțim „floare”?', 'Cum despărțim în silabe cuvântul floare?', 'floa-re', ['flo-a-re', 'fl-oa-re']),
    e('Câte silabe are „stea”?', 'Câte silabe are cuvântul stea?', 'una', ['două', 'trei'], 'Ea se citește dintr-o suflare: stea.'),
  ];
}

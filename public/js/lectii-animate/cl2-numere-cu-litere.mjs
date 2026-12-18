// Matematică și explorarea mediului, clasa a II-a: Numerele până la 100, scrise cu cifre și cu litere (ortografia: unsprezece, paisprezece, șaisprezece, cincizeci, șaizeci; „și” între zeci și unități). Profesor: Cifo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-numere-cu-litere', titlu: 'Numerele scrise cu cifre și cu litere', icon: '✍️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-numere-0-100-litere'] };
export const CAPITOLE = ['Pornim', 'De la 11 la 19', 'Zecile', 'Zeci și unități', 'Regula'];

// un număr scris cu cifre (stânga, galben) și același număr scris cu litere (dreapta)
const pereche = (k, cifre, litere, y, lum = false) => [
  { k: `${k}n`, w: cifre, box: true, bg: '#fde68a', m: 32, x: 130, y, lumina: lum },
  { k: `${k}c`, w: litere, box: true, m: 28, x: 390, y, lumina: lum },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scriem numerele până la o sută în două feluri: cu cifre și cu litere.' },
  { c: 'C', poza: 'gandeste', t: 'Cu cifre e ușor. Dar cu litere? Unele cuvinte sunt tare lungi!', s: { obiecte: pereche('a', '37', 'treizeci și șapte', 130) } },
  { c: 'B', poza: 'arata', t: 'Cu litere scriem numerele în compuneri, în scrisori și în probleme. Hai să învățăm câteva reguli!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele de la unsprezece la nouăsprezece se scriu dintr-un singur cuvânt. Unsprezece vine de la: unu spre zece.', s: { obiecte: [...pereche('a', '11', 'unsprezece', 80), ...pereche('b', '12', 'doisprezece', 160), ...pereche('c', '13', 'treisprezece', 240)] } },
  { c: 'B', poza: 'arata', t: 'Atenție la trei dintre ele! La paisprezece, patru devine pai. La cincisprezece, cinci rămâne întreg. La șaisprezece, șase devine șai.', s: { obiecte: [...pereche('a', '14', 'paisprezece', 80, true), ...pereche('b', '15', 'cincisprezece', 160, true), ...pereche('c', '16', 'șaisprezece', 240, true)] } },
  { c: 'B', q: { text: 'Cum se scrie 14 cu litere?', rostit: 'Cum se scrie cu litere numărul paisprezece?', var: ['paisprezece', 'patrusprezece'], corect: 'paisprezece', bine: 'Bravo! Paisprezece: patru se scurtează și devine pai.', rau: 'Corect este paisprezece. La acest număr, patru devine pai.' }, s: { obiecte: [{ k: 'n', w: '14', box: true, bg: '#fde68a', m: 60, x: 312, y: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Zecile întregi se scriu tot dintr-un singur cuvânt: douăzeci, treizeci, patruzeci, cincizeci.', s: { obiecte: [...pereche('a', '20', 'douăzeci', 60), ...pereche('b', '30', 'treizeci', 135), ...pereche('c', '40', 'patruzeci', 210), ...pereche('d', '50', 'cincizeci', 285)] } },
  { c: 'B', poza: 'arata', t: 'Mai departe: șaizeci, șaptezeci, optzeci, nouăzeci. La șaizeci, șase devine iar șai, ca la șaisprezece.', s: { obiecte: [...pereche('a', '60', 'șaizeci', 60, true), ...pereche('b', '70', 'șaptezeci', 135), ...pereche('c', '80', 'optzeci', 210), ...pereche('d', '90', 'nouăzeci', 285)] } },
  { c: 'B', q: { text: 'Cum se scrie 50 cu litere?', rostit: 'Cum se scrie cu litere numărul cincizeci?', var: ['cinzeci', 'cincizeci'], corect: 'cincizeci', bine: 'Corect! Cincizeci: cuvântul cinci, întreg, lipit de zeci.', rau: 'Corect este cincizeci: cuvântul cinci, întreg, plus zeci. Nu pierdem nicio literă.' }, s: { obiecte: [{ k: 'n', w: '50', box: true, bg: '#fde68a', m: 60, x: 312, y: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când numărul are și zeci, și unități, scriem trei cuvinte: zecile, apoi cuvântul și, apoi unitățile.', s: { obiecte: [{ k: 'n', w: '48', box: true, bg: '#fde68a', m: 50, x: 312, y: 70 }, ...randCuv([['c1', 'patruzeci'], ['c2', 'și'], ['c3', 'opt']], 180)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci cuvântul și stă separat, între zeci și unități!' },
  { c: 'B', poza: 'arata', t: 'Exact! La citire facem invers. Șaptezeci și doi înseamnă șapte zeci și două unități. Scriem șapte, apoi doi.', s: { obiecte: pereche('a', '72', 'șaptezeci și doi', 130), creta: ['7 zeci și 2 unități'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce număr este „nouăzeci și unu”?', rostit: 'Ce număr scriem cu cifre: nouăzeci și unu?', var: [91, 19, 901], corect: 91, bine: 'Bravo! Nouă zeci și o unitate: nouăzeci și unu.', rau: 'Nouăzeci înseamnă nouă zeci, iar unu înseamnă o unitate. Scriem nouă, apoi unu.' }, s: { obiecte: [{ k: 'c', w: 'nouăzeci și unu', box: true, m: 36, x: 312, y: 130 }], creta: [] } },
  { c: 'B', q: { text: 'Cum se scrie 66 cu litere?', rostit: 'Cum se scrie cu litere numărul șaizeci și șase?', var: ['șaizeci și șase', 'șasezeci și șase'], corect: 'șaizeci și șase', bine: 'Perfect! Șaizeci, cu șai, apoi și, apoi șase.', rau: 'Corect este șaizeci și șase: la zeci, șase devine șai.' }, s: { obiecte: [{ k: 'n', w: '66', box: true, bg: '#fde68a', m: 60, x: 312, y: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ultimul număr de azi este o sută. Se scrie din două cuvinte: o și sută.', s: { obiecte: pereche('a', '100', 'o sută', 130) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Fac atenție la paisprezece, șaisprezece, cincizeci și șaizeci.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile numerelor scrise cu litere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele scrise cu litere', randuri: ['De la 11 la 19: un singur cuvânt, ca paisprezece.', 'Zecile întregi: un singur cuvânt, ca șaizeci.', 'Zeci și unități: patruzeci și opt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'De la 11 la 19 și zecile întregi se scriu dintr-un cuvânt. Între zeci și unități punem „și”.' });
  return [
    e('Cum se scrie 14?', 'Cum se scrie cu litere numărul paisprezece?', 'paisprezece', ['patrusprezece']),
    e('Cum se scrie 60?', 'Cum se scrie cu litere numărul șaizeci?', 'șaizeci', ['șasezeci']),
    e('Ce număr este „optzeci și nouă”?', 'Ce număr scriem cu cifre: optzeci și nouă?', 89, [98, 809]),
    e('Cum se scrie 15?', 'Cum se scrie cu litere numărul cincisprezece?', 'cincisprezece', ['cinsprezece']),
    e('Ce număr este „treizeci și patru”?', 'Ce număr scriem cu cifre: treizeci și patru?', 34, [43, 304]),
    e('Cum se scrie 27?', 'Cum se scrie cu litere numărul douăzeci și șapte?', 'douăzeci și șapte', ['șaptezeci și doi']),
  ];
}

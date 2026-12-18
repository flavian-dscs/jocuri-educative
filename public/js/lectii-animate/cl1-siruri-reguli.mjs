// Matematică și explorarea mediului, clasa I: Șiruri de numere și de obiecte după o regulă (crește, scade, ce lipsește). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-siruri-reguli', titlu: 'Șiruri după o regulă', icon: '🔢', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-siruri-reguli'] };
export const CAPITOLE = ['Pornim', 'Crește', 'Scade', 'Ce lipsește', 'Regula'];

// un șir de cartonașe cu numere; între ele, săgeata cu regula (de exemplu „+2”); „?” = numărul căutat
const sir = (numere, regula, y = 140) => {
  const pas = Math.min(120, Math.floor(580 / numere.length));
  const x = (i) => Math.round(312 + (i - (numere.length - 1) / 2) * pas);
  return [
    ...numere.map((n, i) => ({ k: `n${i}`, w: String(n), box: true, m: 30, x: x(i), y, bg: n === '?' ? '#fecaca' : null })),
    ...(regula ? numere.slice(1).map((_, i) => ({ k: `r${i}`, w: regula, m: 22, c: '#fde68a', x: Math.round((x(i) + x(i + 1)) / 2), y: y - 50 })) : []),
  ];
};
const stele = (n) => Array.from({ length: n }, (_, i) => i);
const GRUPURI = (cate) => [
  ...[1, 2, 3].slice(0, cate).flatMap((n, g) => stele(n).map((i) => ({ k: `g${g}s${i}`, e: '⭐', x: 110 + g * 150, y: 210 - i * 50, m: 40 }))),
  ...[1, 2, 3].slice(0, cate).map((n, g) => ({ k: `g${g}l`, w: String(n), box: true, m: 22, x: 110 + g * 150, y: 270 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi ne facem detectivi: descoperim regula unui șir și îl continuăm.' },
  { c: 'C', poza: 'gandeste', t: 'Ce este un șir?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un șir înseamnă numere sau obiecte puse unul după altul, după o regulă. Uite: doi, patru, șase, opt. Regula: fiecare număr este cu doi mai mare decât cel dinainte.', s: { obiecte: sir([2, 4, 6, 8], '+2') } },
  { c: 'B', q: { text: '2, 4, 6, 8, ?', rostit: 'Doi, patru, șase, opt. Ce număr urmează?', var: [10, 9, 12], corect: 10, bine: 'Bravo! Opt plus doi fac zece.', rau: 'Regula este: adunăm doi. Opt plus doi fac zece.' }, s: { obiecte: sir([2, 4, 6, 8, '?'], '+2') } },
  { c: 'B', poza: 'arata', t: 'Putem număra și din cinci în cinci: cinci, zece, cincisprezece, douăzeci. Sau din zece în zece: zece, douăzeci, treizeci, patruzeci.', s: { obiecte: [], creta: ['5, 10, 15, 20, ...', '10, 20, 30, 40, ...'], cretaY: 120 } },
  { c: 'B', q: { text: '10, 20, 30, 40, ?', rostit: 'Zece, douăzeci, treizeci, patruzeci. Ce număr urmează?', var: [50, 41, 60], corect: 50, bine: 'Corect! Din zece în zece: după patruzeci vine cincizeci.', rau: 'Regula este: adunăm zece. Patruzeci plus zece fac cincizeci.' }, s: { obiecte: sir([10, 20, 30, 40, '?'], '+10'), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un șir poate să și scadă. Douăzeci, optsprezece, șaisprezece, paisprezece: fiecare număr este cu doi mai mic.', s: { obiecte: sir([20, 18, 16, 14], '−2') } },
  { c: 'B', q: { text: '50, 45, 40, 35, ?', rostit: 'Cincizeci, patruzeci și cinci, patruzeci, treizeci și cinci. Ce număr urmează?', var: [30, 34, 25], corect: 30, bine: 'Bravo! Scădem câte cinci: treizeci și cinci minus cinci fac treizeci.', rau: 'Fiecare număr este cu cinci mai mic. Treizeci și cinci minus cinci fac treizeci.' }, s: { obiecte: sir([50, 45, 40, 35, '?'], '−5') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori lipsește un număr din mijloc. Întâi găsim regula, apoi completăm locul gol.', s: { obiecte: sir([3, 6, '?', 12, 15]) } },
  { c: 'B', q: { text: '3, 6, ?, 12, 15', rostit: 'Trei, șase, un număr lipsă, doisprezece, cincisprezece. Ce număr lipsește?', var: [9, 8, 10], corect: 9, bine: 'Corect! Regula este: adunăm trei. Șase plus trei fac nouă, iar nouă plus trei fac doisprezece.', rau: 'Fiecare număr este cu trei mai mare: trei, șase, nouă, doisprezece, cincisprezece.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot face șiruri și cu obiecte?' },
  { c: 'B', poza: 'arata', t: 'Sigur! Uite un șir care crește: o stea, apoi două stele, apoi trei stele. La fiecare pas adăugăm o stea.', s: { obiecte: GRUPURI(3) } },
  { c: 'B', q: { text: 'Câte stele vor fi în grupul următor?', var: [4, 3, 6], corect: 4, bine: 'Bravo! Trei stele și încă una fac patru.', rau: 'La fiecare pas adăugăm o stea. După trei stele urmează patru.' }, s: { obiecte: [...GRUPURI(3), { k: 'g3l', w: '?', box: true, m: 22, x: 560, y: 270, bg: '#fecaca' }] } },
  { c: 'B', q: { text: '1, 3, 5, 7, 9: care este regula?', rostit: 'Unu, trei, cinci, șapte, nouă. Care este regula?', var: ['crește cu doi', 'crește cu unu', 'scade cu doi'], corect: 'crește cu doi', bine: 'Corect! Fiecare număr este cu doi mai mare.', rau: 'De la unu la trei, de la trei la cinci: de fiecare dată adunăm doi. Șirul crește cu doi.' }, s: { obiecte: sir([1, 3, 5, 7, 9]) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: găsim regula, apoi continuăm șirul după aceeași regulă.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Șiruri după o regulă', randuri: ['Găsim regula: cu cât crește sau scade.', 'Continuăm șirul după aceeași regulă.', '2, 4, 6, 8, 10: crește cu 2.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Găsește cu cât crește sau scade fiecare număr, apoi fă la fel.' });
  return [
    e('5, 10, 15, 20, ?', 'Cinci, zece, cincisprezece, douăzeci. Ce număr urmează?', 25, [21, 30]),
    e('30, 40, 50, 60, ?', 'Treizeci, patruzeci, cincizeci, șaizeci. Ce număr urmează?', 70, [61, 80]),
    e('19, 17, 15, 13, ?', 'Nouăsprezece, șaptesprezece, cincisprezece, treisprezece. Ce număr urmează?', 11, [12, 10]),
    e('2, 4, ?, 8, 10', 'Doi, patru, un număr lipsă, opt, zece. Ce număr lipsește?', 6, [5, 7]),
    e('🔺🔺🔵🔺🔺🔵🔺🔺 ?', 'Triunghi, triunghi, cerc, triunghi, triunghi, cerc, triunghi, triunghi. Ce urmează?', 'cercul', ['triunghiul']),
    e('80, 70, 60, 50: care este regula?', 'Optzeci, șaptezeci, șaizeci, cincizeci. Care este regula?', 'scade cu zece', ['crește cu zece', 'scade cu unu']),
  ];
}

// Matematică, clasa a IV-a: Înmulțirea unui număr mai mic decât 1 000 000 cu un număr de o cifră: legătura cu descompunerea,
// scrierea în coloană pe ordine (până la sutele de mii), mai multe treceri cu „ținem minte”, zerourile din mijloc,
// verificarea rezultatului prin estimare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-inmultire-cu-o-cifra', titlu: 'Înmulțim numere până la 1 000 000 cu un număr de o cifră', icon: '✖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-inmultire-cu-o-cifra'] };
export const CAPITOLE = ['Pornim', 'În coloană', 'Zero în mijloc', 'Încearcă tu', 'Regula'];

// înmulțirea în coloană, pe ordine: ordinul 0 = unitățile (dreapta), ordinul 5 = sutele de mii (stânga)
const XO = [470, 418, 366, 294, 242, 190];
const ORD = ['U', 'Z', 'S', 'UM', 'ZM', 'SM'];
const CUL = ['#86efac', '#86efac', '#86efac', '#93c5fd', '#93c5fd', '#93c5fd'];
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`;
const cifre = (p, nr, y, alt = {}) => String(nr).split('').reverse().map((d, o) => ({ k: `${p}${o}`, w: d, m: 44, x: XO[o], y, ...alt }));
// p = prefixul cheilor; a × b; `rez` = cifrele produsului scrise până acum (de la dreapta); `tin` = [cifra, ordinul] ținute minte, deasupra
const coloana = (p, a, b, rez = '', tin = []) => [
  ...ORD.map((w, o) => ({ k: `h${o}`, w, m: 18, c: CUL[o], x: XO[o], y: 30 })),
  ...tin.map(([d, o]) => ({ k: `${p}t${o}`, w: d, m: 24, x: XO[o], y: 66, c: '#fca5a5' })),
  ...cifre(`${p}a`, a, 110),
  { k: `${p}x`, w: '×', m: 44, x: 120, y: 165 },
  ...cifre(`${p}b`, b, 165),
  { k: `${p}l`, img: LINIE, m: 340, h: 10, x: 330, y: 202 },
  ...rez.split('').reverse().map((d, o) => ({ k: `${p}r${o}`, w: d, m: 44, x: XO[o], y: 248, c: '#86efac', lumina: o === rez.length - 1 })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am înmulțit numere de trei cifre cu un număr de o cifră. Azi mergem mai departe, la numere de patru, cinci și șase cifre, mai mici decât un milion.' },
  { c: 'C', poza: 'gandeste', t: 'Cu cât are mai multe cifre, cu atât e mai greu, nu?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Desfacem numărul pe ordine și înmulțim fiecare bucată. Patru mii două sute treisprezece ori doi: patru mii ori doi, două sute ori doi, zece ori doi și trei ori doi. Apoi adunăm.', s: { obiecte: [], creta: ['4 213 × 2 = 4 000 × 2 + 200 × 2 + 10 × 2 + 3 × 2', '= 8 000 + 400 + 20 + 6', '!= 8 426'], cretaY: 110 } },
  { c: 'B', q: { text: '3 102 × 3 = ?', rostit: 'Trei mii o sută doi ori trei. Înmulțește fiecare ordin cu trei. Cât fac?', var: ['9 306', '9 336', '3 105'], corect: '9 306', bine: 'Bravo! Nouă mii, plus trei sute, plus șase: nouă mii trei sute șase.', rau: 'Trei mii ori trei fac nouă mii, o sută ori trei fac trei sute, doi ori trei fac șase. Împreună: nouă mii trei sute șase.' }, s: { creta: ['3 102 × 3 = ?'], cretaY: 150 } },

  // În coloană
  { cap: 1, c: 'B', poza: 'arata', t: 'Când apar treceri peste ordin, scriem în coloană. Douăzeci și trei de mii patru sute optsprezece ori patru: factorul de o cifră stă sub unități. Începem din dreapta.', s: { obiecte: coloana('a', 23418, 4), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unitățile: opt ori patru egal treizeci și doi. Scriem doi și ținem minte trei, deasupra zecilor.', s: { obiecte: coloana('a', 23418, 4, '2', [['3', 1]]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zecile: unu ori patru egal patru. Acum adunăm trei ținut minte: patru plus trei, șapte. Scriem șapte.', s: { obiecte: coloana('a', 23418, 4, '72', [['3', 1]]), creta: [] } },
  { c: 'B', q: { text: 'La sute: 4 × 4 = 16. Ce cifră scriem la sute?', rostit: 'La sute: patru ori patru egal șaisprezece. Ce cifră scriem la sute?', var: [6, 1, 16], corect: 6, bine: 'Corect! Scriem șase la sute, iar unu îl ținem minte pentru unitățile de mii.', rau: 'Șaisprezece sute înseamnă o mie și șase sute. Scriem șase la sute și ținem minte unu pentru mii.' } },
  { c: 'B', poza: 'arata', t: 'Scriem șase la sute. Unitățile de mii: trei ori patru egal doisprezece, plus unu ținut minte, treisprezece. Scriem trei și ținem minte unu.', s: { obiecte: coloana('a', 23418, 4, '3672', [['3', 1], ['1', 3], ['1', 4]]), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Zecile de mii: doi ori patru egal opt, plus unu, nouă. Produsul este nouăzeci și trei de mii șase sute șaptezeci și doi!', s: { obiecte: coloana('a', 23418, 4, '93672', [['3', 1], ['1', 3], ['1', 4]]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Are sens rezultatul? Estimăm: rotunjim la mii și obținem douăzeci și trei de mii. Douăzeci și trei de mii ori patru fac nouăzeci și două de mii, foarte aproape de produsul nostru.', s: { obiecte: [], creta: ['23 418 × 4 = 93 672', 'Estimăm: 23 000 × 4 = 92 000', '92 000 este aproape de 93 672 ✔'], cretaY: 120 } },

  // Zero în mijloc
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un număr cu zerouri în mijloc: o sută douăzeci de mii cinci sute nouă ori șase. Lucrăm la fel, ordin cu ordin.', s: { obiecte: coloana('b', 120509, 6), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Nouă ori șase egal cincizeci și patru: scriu patru și țin minte cinci. Apoi zero ori șase egal zero... deci scriu zero?', s: { obiecte: coloana('b', 120509, 6, '4', [['5', 1]]), creta: [] } },
  { c: 'B', q: { text: 'La zeci: 0 × 6, plus 5 ținut minte. Cât fac?', rostit: 'La zeci: zero ori șase, plus cinci ținut minte. Cât fac?', var: [5, 0, 11], corect: 5, bine: 'Exact! Zero ori șase dă zero, dar nu uităm cinci ținut minte. Scriem cinci la zeci.', rau: 'Zero ori șase dă zero, dar adunăm cinci ținut minte. Zero plus cinci fac cinci, deci scriem cinci la zeci.' } },
  { c: 'B', poza: 'arata', t: 'Sutele: cinci ori șase egal treizeci. Scriem zero și ținem minte trei. Unitățile de mii: zero ori șase egal zero, plus trei, trei.', s: { obiecte: coloana('b', 120509, 6, '3054', [['5', 1], ['3', 3]]), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Zecile de mii: doi ori șase egal doisprezece, scriem doi și ținem minte unu. Sutele de mii: unu ori șase, plus unu, șapte. Produsul este șapte sute douăzeci și trei de mii cincizeci și patru.', s: { obiecte: coloana('b', 120509, 6, '723054', [['5', 1], ['3', 3], ['1', 5]]), creta: [] } },

  // Încearcă tu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Începe de la unități, mergi spre stânga și nu uita ce ții minte.', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: '31 205 × 3 = ?', rostit: 'Treizeci și una de mii două sute cinci ori trei. Cât fac?', var: ['93 615', '93 605', '31 208'], corect: '93 615', bine: 'Corect! Cinci ori trei fac cincisprezece: scrii cinci, ții minte unu. Zero ori trei, plus unu, unu. Apoi șase, trei și nouă.', rau: 'Cinci ori trei fac cincisprezece: scrii cinci, ții minte unu. La zeci, zero ori trei plus unu fac unu. Produsul este nouăzeci și trei de mii șase sute cincisprezece.' }, s: { creta: ['31 205 × 3 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '204 152 × 4 = ?', rostit: 'Două sute patru mii o sută cincizeci și doi ori patru. Cât fac?', var: ['816 608', '816 408', '806 608'], corect: '816 608', bine: 'Bravo! Opt sute șaisprezece mii șase sute opt. La unitățile de mii, zero ori patru plus unu ținut minte a dat unu.', rau: 'Ordin cu ordin: opt, apoi zero cu doi ținut minte, apoi șase, apoi șase cu unu ținut minte, apoi unu, apoi opt. Produsul este opt sute șaisprezece mii șase sute opt.' }, s: { creta: ['204 152 × 4 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '🚲 O fabrică face 12 450 de biciclete pe lună. Câte face în 6 luni?', rostit: 'O fabrică face douăsprezece mii patru sute cincizeci de biciclete pe lună. Câte biciclete face în șase luni?', var: ['74 700', '72 450', '74 200'], corect: '74 700', bine: 'Corect! Douăsprezece mii patru sute cincizeci ori șase egal șaptezeci și patru de mii șapte sute de biciclete.', rau: 'Înmulțim douăsprezece mii patru sute cincizeci cu șase, ordin cu ordin. Produsul este șaptezeci și patru de mii șapte sute.' }, s: { obiecte: [{ k: 'bici', e: '🚲', m: 90, x: 312, y: 100 }], creta: ['12 450 × 6 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc fiecare ordin, de la dreapta la stânga, și adun ce am ținut minte. La final estimez, ca să văd dacă rezultatul are sens.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim numere mari cu un număr de o cifră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu un număr de o cifră', randuri: ['Scriem în coloană, unități sub unități.', 'Începem cu unitățile și mergem spre stânga.', 'Întâi înmulțim, apoi adunăm ce am ținut minte.', 'Zero ori orice număr dă zero, dar adunăm ce am ținut minte.', 'Estimăm: 23 000 × 4 = 92 000, aproape de 93 672.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Înmulțește pe rând fiecare ordin, de la unități spre stânga. Întâi înmulțești, apoi aduni ce ai ținut minte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('2 312 × 3 = ?', 'Două mii trei sute doisprezece ori trei. Cât fac?', '6 936', ['6 966', '2 315']),
    e('14 205 × 4 = ?', 'Paisprezece mii două sute cinci ori patru. Cât fac?', '56 820', ['56 800', '14 209']),
    e('3 618 × 5 = ?', 'Trei mii șase sute optsprezece ori cinci. Cât fac?', '18 090', ['18 050', '15 090']),
    e('107 306 × 8 = ?', 'O sută șapte mii trei sute șase ori opt. Cât fac?', '858 448', ['856 448', '107 314'], 'Atenție la zerouri: zero ori opt dă zero, dar aduni ce ai ținut minte.'),
    e('Estimează: 48 950 × 2 este aproape de…', 'Rotunjește la mii și estimează. Patruzeci și opt de mii nouă sute cincizeci ori doi este aproape de cât?', '98 000', ['80 000', '9 800'], 'Rotunjește la mii: patruzeci și nouă de mii. Apoi înmulțește cu doi.'),
    e('📚 O tipografie tipărește 9 375 de cărți pe zi. Câte cărți în 7 zile?', 'O tipografie tipărește nouă mii trei sute șaptezeci și cinci de cărți pe zi. Câte cărți tipărește în șapte zile?', '65 625', ['63 625', '9 382']),
  ];
}

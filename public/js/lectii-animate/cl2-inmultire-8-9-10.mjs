// Matematică și explorarea mediului, clasa a II-a: Tabla înmulțirii cu 8, cu 9 și cu 10 (ori 10 adaugă un zero; ori 9 cu degetele; ori 8 = dublăm de trei ori). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-inmultire-8-9-10', titlu: 'Înmulțirea cu 8, cu 9 și cu 10', icon: '🔟', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-inmultire-8-9-10'] };
export const CAPITOLE = ['Pornim', 'Ori 10', 'Ori 9', 'Ori 8', 'Regula'];

// rândul cu `n` din tabla înmulțirii, scris cu creta pe două coloane; `lum` = rânduri luminate, `ascunse` = rezultate ascunse
const randTabla = (n, { lum = [], ascunse = [] } = {}) => Array.from({ length: 10 }, (_, j) => {
  const i = j + 1;
  return { k: `r${n}_${i}`, w: `${n} × ${i} = ${ascunse.includes(i) ? '?' : n * i}`, m: 32, x: i <= 5 ? 170 : 450, y: 44 + ((i - 1) % 5) * 60, lumina: lum.includes(i) };
});
// cele zece degete, numerotate de la stânga; degetul `jos` e lăsat jos (tăiat); cu `grupe`, scriem câte zeci și câte unități rămân
const X_DEGET = (i) => (i <= 5 ? 56 + (i - 1) * 52 : 360 + (i - 6) * 52);
const degete = (jos, grupe = false) => [
  ...Array.from({ length: 10 }, (_, j) => ({ k: `d${j + 1}`, e: '☝️', l: String(j + 1), m: 44, x: X_DEGET(j + 1), y: 100, tai: j + 1 === jos, lumina: j + 1 === jos })),
  ...(grupe ? [
    { k: 'gz', w: `${jos - 1} zeci`, m: 28, c: '#93c5fd', x: Math.round((X_DEGET(1) + X_DEGET(jos - 1)) / 2), y: 175 },
    { k: 'gu', w: `${10 - jos} unități`, m: 28, c: '#fde68a', x: Math.round((X_DEGET(jos + 1) + X_DEGET(10)) / 2), y: 175 },
  ] : []),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi terminăm tabla înmulțirii: învățăm rândurile cu opt, cu nouă și cu zece.' },
  { c: 'C', poza: 'gandeste', t: 'Ultimele rânduri! Sunt cele mai grele?' },
  { c: 'B', poza: 'bucuros', t: 'Unul dintre ele e cel mai ușor din toată tabla! Începem cu el.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Rândul cu zece. Zece ori trei înseamnă trei zeci, adică treizeci. Adăugăm un zero la sfârșitul numărului!', s: { obiecte: randTabla(10, { lum: [3] }) } },
  { c: 'B', q: { text: '10 × 7 = ?', rostit: 'Zece ori șapte. Cât fac?', var: [70, 17, 700], corect: 70, bine: 'Bravo! Șapte cu un zero la sfârșit: șaptezeci.', rau: 'Adăugăm un zero după șapte: șaptezeci.' }, s: { obiecte: randTabla(10, { ascunse: [7], lum: [7] }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rândul cu nouă. Uită-te la rezultate: cifra zecilor crește cu unu, iar cifra unităților scade cu unu.', s: { obiecte: randTabla(9) } },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: cifrele fiecărui rezultat, adunate, fac nouă. Unu și opt, doi și șapte, trei și șase.', s: { obiecte: randTabla(9, { lum: [2, 3, 4] }) } },
  { c: 'B', poza: 'arata', t: 'Acum trucul cu degetele. Ridicăm toate cele zece degete. Pentru nouă ori patru, lăsăm jos al patrulea deget.', s: { obiecte: degete(4) } },
  { c: 'B', poza: 'bucuros', t: 'În stânga lui au rămas trei degete: trei zeci. În dreapta, șase degete: șase unități. Nouă ori patru egal treizeci și șase!', s: { obiecte: degete(4, true), creta: ['!9 × 4 = 36'], cretaY: 250 } },
  { c: 'B', q: { text: '9 × 7 = ?', rostit: 'Nouă ori șapte. Lăsăm jos al șaptelea deget. Cât fac?', var: [63, 72, 56], corect: 63, bine: 'Corect! Șase degete în stânga și trei în dreapta: șaizeci și trei.', rau: 'În stânga rămân șase degete, adică șase zeci. În dreapta rămân trei degete. Șaizeci și trei.' }, s: { obiecte: degete(7), creta: ['9 × 7 = ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Rândul cu opt. Trucul: ori opt înseamnă să dublăm de trei ori. Opt ori trei: trei, șase, doisprezece, douăzeci și patru.', s: { obiecte: randTabla(8, { lum: [3] }), creta: ['3 → 6 → 12 → 24'], cretaY: 320 } },
  { c: 'B', q: { text: '8 × 4 = ?', rostit: 'Opt ori patru. Dublăm de trei ori, pornind de la patru. Cât fac?', var: [32, 36, 24], corect: 32, bine: 'Bravo! Patru, opt, șaisprezece, treizeci și doi.', rau: 'Dublăm de trei ori: patru, opt, șaisprezece, treizeci și doi.' }, s: { obiecte: randTabla(8, { ascunse: [4], lum: [4] }), creta: ['4 → 8 → 16 → ?'] } },
  { c: 'B', q: { text: '8 × 6 = ?', rostit: 'Opt ori șase. Cât fac?', var: [48, 42, 54], corect: 48, bine: 'Corect! Șase, doisprezece, douăzeci și patru, patruzeci și opt.', rau: 'Dublăm de trei ori: șase, doisprezece, douăzeci și patru, patruzeci și opt.' }, s: { obiecte: randTabla(8, { ascunse: [6], lum: [6] }), creta: ['6 → 12 → 24 → ?'] } },
  { c: 'B', poza: 'arata', t: 'Și un secret pentru opt ori șapte. Spune în ordine: cinci, șase, șapte, opt. Cincizeci și șase egal șapte ori opt!', s: { obiecte: randTabla(8, { lum: [7] }), creta: ['56 = 7 × 8'] } },
  { c: 'B', q: { text: '8 × 9 = ?', rostit: 'Opt ori nouă. Cât fac?', var: [72, 81, 64], corect: 72, bine: 'Perfect! Cu degetele: nouă ori opt, al optulea deget jos. Șapte în stânga și doi în dreapta: șaptezeci și doi.', rau: 'Schimbăm ordinea: nouă ori opt. Lăsăm jos al optulea deget: șapte zeci și două unități, adică șaptezeci și doi.' }, s: { obiecte: [], creta: ['8 × 9 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Super! Acum știu toată tabla înmulțirii!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru opt, nouă și zece.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 8, ori 9, ori 10', randuri: ['Ori 10, adăugăm un 0 la sfârșit: 10 × 7 = 70.', 'Ori 9, lăsăm jos un deget și citim zecile și unitățile: 9 × 4 = 36.', 'Ori 8, dublăm de trei ori: 8 × 3 = 24.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ori zece: adaugă un zero. Ori nouă: folosește degetele. Ori opt: dublează de trei ori.' });
  return [
    e('10 × 6 = ?', 'Zece ori șase. Cât fac?', 60, [16, 600]),
    e('9 × 3 = ?', 'Nouă ori trei. Cât fac?', 27, [24, 36]),
    e('8 × 5 = ?', 'Opt ori cinci. Cât fac?', 40, [45, 35]),
    e('9 × 9 = ?', 'Nouă ori nouă. Cât fac?', 81, [72, 99]),
    e('8 × 8 = ?', 'Opt ori opt. Cât fac?', 64, [56, 72]),
    e('🍪 9 cutii, câte 6 biscuiți. Câți biscuiți?', 'Avem nouă cutii cu câte șase biscuiți. Câți biscuiți sunt în total?', 54, [45, 63]),
  ];
}

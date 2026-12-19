// Limba și literatura română, clasa a IV-a: diagrama Venn – construim singuri diagrama: alegem ce comparăm și
// criteriile (culoarea, gustul, ce fac personajele); la fiecare criteriu întrebăm: la fel sau diferit? Asemănările
// stau la mijloc, deosebirile în părți, în perechi, pe același criteriu; comparăm două personaje dintr-un text;
// din diagramă scriem un text de comparație (amândoi, și…, și…; în schimb, iar). Texte originale: „Gemenii”, de Bipo.
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-diagrama-venn', titlu: 'Diagrama Venn: asemănări și deosebiri', icon: '⭕', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-diagrama-venn'] };
export const CAPITOLE = ['Pornim', 'Construim diagrama', 'Două personaje', 'Din diagramă în text', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true });
const XV = [110, 312, 514];
const BG = ['#fecdd3', '#e9d5ff', '#bfdbfe'];
// o diagramă Venn: capetele celor trei zone, câte un emoji și ideile din fiecare zonă
const venn = (capete, emoji, zone) => [
  ...capete.map((w, i) => ({ k: `vc${i}`, w, box: true, bg: BG[i], m: 19, x: XV[i], y: 50 })),
  ...emoji.map((e, i) => ({ k: `ve${i}`, e, x: XV[i], y: 125, m: 60 })),
  ...zone.flatMap((lista, i) => lista.map(([k, w], j) => ({ k, w, box: true, bg: BG[i], m: 17, x: XV[i], y: 215 + j * 60 }))),
];

const ZONE = venn(['primul', 'AMÂNDOUĂ', 'al doilea'], ['🔴', '🟣', '🔵'], [
  [['z1', 'deosebiri']], [['z2', 'asemănări']], [['z3', 'deosebiri']],
]);
const METODA = coloanaCuv([
  ['p1', 'Aleg cele două lucruri pe care le compar.'],
  ['p2', 'Aleg criteriile: după ce le compar?'],
  ['p3', 'La fiecare criteriu: la fel sau diferit?'],
  ['p4', 'La fel: la mijloc. Diferit: în părți.'],
], 90, { m: 19, bg: '#bbf7d0' }, 72);

const CAP_FR = ['doar LĂMÂIA', 'AMÂNDOUĂ', 'doar PORTOCALA'];
const EM_FR = ['🍋', '🍋🍊', '🍊'];
const FRUCTE = venn(CAP_FR, EM_FR, [
  [['l1', 'galbenă'], ['l2', 'gust acru']],
  [['m1', 'au coajă și felii'], ['m2', 'au vitamina C'], ['m3', 'cresc în țări calde']],
  [['o1', 'portocalie'], ['o2', 'gust dulce']],
]);
const fr = (chei) => FRUCTE.filter((o) => o.k.startsWith('v') || chei.includes(o.k));

const titlu = { k: 'tt', w: 'Gemenii', x: 312, y: 40, m: 26, c: '#fde68a' };
const TEXT = [titlu, ...coloanaCuv([
  ['r0', 'Daria și Victor sunt gemeni și au zece ani.'],
  ['r1', 'Daria vorbește mult, râde tare și citește în fiecare seară.'],
  ['r2', 'Victor e mai tăcut și desenează păsările din livadă.'],
  ['r3', 'Amândoi au grijă de cățelul lor, Grivei.'],
  ['r4', 'Dimineața, merg împreună la școală.'],
], 100, { m: 17 }, 62)];

const GEMENI = venn(['doar DARIA', 'AMÂNDOI', 'doar VICTOR'], ['👧', '🐶', '👦'], [
  [['d1', 'vorbește mult'], ['d2', 'citește seara']],
  [['a1', 'au zece ani'], ['a2', 'au grijă de Grivei'], ['a3', 'merg la școală']],
  [['v1', 'e tăcut'], ['v2', 'desenează păsări']],
]);
const ge = (chei) => GEMENI.filter((o) => o.k.startsWith('v') && o.k.length === 3 || chei.includes(o.k));

const COMPARATIE = [
  { k: 'ct', w: 'Daria și Victor', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['c1', 'Amândoi au zece ani și au grijă de Grivei.'],
    ['c2', 'Și Daria, și Victor merg dimineața la școală.'],
    ['c3', 'Daria vorbește mult, în schimb Victor e tăcut.'],
    ['c4', 'Ea citește seara, iar el desenează păsări.'],
  ], 110, { m: 18, bg: '#e0f2fe' }, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi construim singuri o diagramă Venn și o folosim ca să comparăm lucruri și personaje.' },
  { c: 'C', poza: 'gandeste', t: 'Am mai văzut-o: două cercuri care se suprapun la mijloc.' },
  { c: 'B', poza: 'arata', t: 'Exact. Poartă numele unui matematician englez, John Venn. Fiecare cerc este unul dintre lucrurile comparate. Unde cercurile se suprapun scriem asemănările, iar în părțile din afară, deosebirile.', s: { obiecte: ZONE } },

  // Construim diagrama
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca s-o construim, lucrăm cu o metodă. Alegem cele două lucruri, apoi criteriile, adică după ce le comparăm. La fiecare criteriu ne întrebăm: e la fel sau e diferit?', s: { obiecte: METODA } },
  { c: 'B', poza: 'arata', t: 'Comparăm lămâia și portocala. Primul criteriu: culoarea. Lămâia este galbenă, portocala este portocalie. E diferit, deci scriem în părți, câte o idee pentru fiecare.', s: { obiecte: lumina(fr(['l1', 'o1']), ['l1', 'o1']) } },
  { c: 'B', q: { text: 'Lămâia e acră, portocala e dulce. Unde scriem gustul?', rostit: null, var: ['în părți, separat', 'la mijloc'], corect: 'în părți, separat', bine: 'Bravo! Gustul e diferit, deci e o deosebire. Scriem gust acru la lămâie și gust dulce la portocală.', rau: 'Gustul nu e la fel: una e acră, cealaltă dulce. Deosebirile stau în părți, câte una pentru fiecare fruct.' }, s: { obiecte: fr(['l1', 'o1']) } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Deosebirile vin în perechi: același criteriu, răspunsuri diferite. Culoarea în stânga și în dreapta, gustul tot așa.', s: { obiecte: lumina(fr(['l1', 'o1', 'l2', 'o2']), ['l2', 'o2']) } },
  { c: 'B', poza: 'arata', t: 'Acum criteriile la care răspunsul e același. Amândouă au coajă și felii și amândouă cresc în țările calde. Acestea sunt asemănări, deci le scriem la mijloc.', s: { obiecte: lumina(fr(['l1', 'o1', 'l2', 'o2', 'm1', 'm3']), ['m1', 'm3']) } },
  { c: 'B', q: { text: 'Și lămâia, și portocala au vitamina C. Unde scriem?', rostit: null, var: ['la mijloc', 'doar la lămâie', 'doar la portocală'], corect: 'la mijloc', bine: 'Corect! E adevărat pentru amândouă, deci este o asemănare și stă la mijloc.', rau: 'Vitamina C o au amândouă fructele. Ce e adevărat pentru amândouă stă la mijloc.' }, s: { obiecte: fr(['l1', 'o1', 'l2', 'o2', 'm1', 'm3']) } },
  { c: 'C', poza: 'bucuros', t: 'Deci la mijloc pun doar ce e adevărat pentru amândouă, iar în părți, ce are doar unul.', s: { obiecte: FRUCTE } },

  // Două personaje
  { cap: 2, c: 'B', poza: 'arata', t: 'Diagrama Venn ne ajută și la lectură, când comparăm personaje. Ascultă textul Gemenii. Daria și Victor sunt gemeni și au zece ani. Daria vorbește mult, râde tare și citește în fiecare seară.', s: { obiecte: lumina(TEXT, ['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Victor e mai tăcut și desenează păsările din livadă. Amândoi au grijă de cățelul lor, Grivei. Dimineața, merg împreună la școală.', s: { obiecte: lumina(TEXT, ['r2', 'r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'La personaje, criteriile pot fi: vârsta, cum sunt, ce le place să facă și ce fac împreună. Începem cu vârsta: amândoi au zece ani, deci scriem la mijloc.', s: { obiecte: lumina(ge(['a1']), ['a1']) } },
  { c: 'B', q: { text: 'Unde scriem: au grijă de Grivei?', rostit: null, var: ['la mijloc', 'doar la Daria', 'doar la Victor'], corect: 'la mijloc', bine: 'Bravo! Textul spune: amândoi au grijă de cățel. Cuvântul amândoi este un indiciu pentru mijloc.', rau: 'Textul spune că amândoi au grijă de Grivei. Ce fac amândoi este o asemănare și stă la mijloc.' }, s: { obiecte: ge(['a1']) } },
  { c: 'B', q: { text: 'Victor e tăcut. Ce scriem în partea Dariei, pe același criteriu?', rostit: null, var: ['vorbește mult', 'citește seara', 'are zece ani'], corect: 'vorbește mult', bine: 'Corect! Criteriul este cum sunt ei. Victor e tăcut, iar Daria vorbește mult. Asta este o pereche de deosebiri.', rau: 'Căutăm același criteriu, cum sunt ei. Opusul lui tăcut este vorbește mult. Citește seara ține de alt criteriu.' }, s: { obiecte: lumina(ge(['a1', 'a2', 'v1']), ['v1']) } },
  { c: 'B', poza: 'arata', t: 'Iată diagrama întreagă. Ce le place să facă e diferit: Daria citește, Victor desenează. Iar dimineața merg amândoi la școală.', s: { obiecte: GEMENI } },

  // Din diagramă în text
  { cap: 3, c: 'B', poza: 'arata', t: 'Din diagramă putem scrie un text de comparație. Întâi asemănările, cu amândoi sau cu și Daria, și Victor. Apoi deosebirile, legate cu în schimb sau iar.', s: { obiecte: lumina(COMPARATIE, ['c1', 'c2']) } },
  { c: 'C', poza: 'bucuros', t: 'Ea citește seara, iar el desenează păsări!', s: { obiecte: lumina(COMPARATIE, ['c3', 'c4']) } },
  { c: 'B', q: { text: 'Ce cuvânt folosim când scriem o asemănare?', rostit: null, var: ['amândoi', 'în schimb', 'dar'], corect: 'amândoi', bine: 'Bravo! Amândoi arată ce au la fel. În schimb și dar le folosim pentru deosebiri.', rau: 'În schimb și dar arată ce e diferit. Pentru asemănări spunem amândoi sau și Daria, și Victor.' } },
  { c: 'B', poza: 'arata', t: 'O diagramă bună are și asemănări, și deosebiri. Dacă o zonă rămâne goală, mai citim o dată textul și mai căutăm.' },
  { c: 'B', q: { text: 'Comparăm vara și iarna. Unde scriem: sunt anotimpuri?', rostit: null, var: ['la mijloc', 'doar la vară', 'doar la iarnă'], corect: 'la mijloc', bine: 'Corect! Amândouă sunt anotimpuri, deci este o asemănare. Căldura și zăpada ar sta în părți.', rau: 'Și vara, și iarna sunt anotimpuri. Asemănarea stă la mijloc.' }, s: { obiecte: [{ k: 'vi', e: '☀️ ❄️', x: 312, y: 170, m: 110 }] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum construim o diagramă Venn.', s: { obiecte: [], card: { titlu: '⭐ Diagrama Venn', randuri: ['Aleg ce compar și după ce criterii.', 'Asemănările stau la mijloc.', 'Deosebirile stau în părți, în perechi.', 'Comparăm și personaje dintr-un text.', 'În text: amândoi pentru asemănări, iar, în schimb pentru deosebiri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Asemănările stau la mijloc, deosebirile în părți, pe același criteriu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În diagrama Venn, unde scriem deosebirile?', null, 'în părțile din afară', ['la mijloc', 'în titlu']),
    e('Cum se numește aspectul după care comparăm?', null, 'criteriul', ['titlul', 'rândul'], 'Culoarea sau gustul sunt criterii.'),
    e('Lămâia e galbenă. Portocala e…', 'Lămâia e galbenă. Ce culoare are portocala?', 'portocalie', ['acră', 'galbenă'], 'Pe același criteriu, culoarea, scriem perechea.'),
    e('Daria citește seara. Victor desenează păsări. Ce sunt acestea?', null, 'deosebiri', ['asemănări', 'titluri']),
    e('Și câinele, și pisica au patru picioare. Unde scriem?', null, 'la mijloc', ['doar la câine', 'doar la pisică']),
    e('Ce cuvânt leagă două deosebiri? Ea citește, … el desenează.', 'Ea citește, el desenează. Ce cuvânt le leagă?', 'iar', ['amândoi', 'și ea, și el'], 'Pentru deosebiri folosim iar sau în schimb.'),
  ];
}

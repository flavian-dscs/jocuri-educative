// Limba și literatura română, clasa a III-a: genul substantivului – masculin (un – doi), feminin (o – două) și
// neutru (un – două), și la lucruri, nu doar la ființe; perechi de ființe (elev – elevă, leu – leoaică) și perechi
// cu alt cuvânt (cocoș – găină); genul ne ajută să potrivim cuvintele (un măr roșu, o lalea roșie). Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-genul', titlu: 'Un băiat, o fată: genul substantivelor', icon: '👫', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-genul'] };
export const CAPITOLE = ['Pornim', 'Trei genuri', 'Perechi', 'Cuvintele se potrivesc', 'Regula'];

const CUL = { m: '#bfdbfe', f: '#fbcfe8', n: '#bbf7d0' };
// cele trei genuri, pe coloane; „pana” = câte coloane se văd
const GENURI = (pana = 3, lumina) => [
  ['m', 'masculin', 'un … doi', ['un băiat, doi băieți', 'un pom, doi pomi']],
  ['f', 'feminin', 'o … două', ['o fată, două fete', 'o masă, două mese']],
  ['n', 'neutru', 'un … două', ['un ou, două ouă', 'un scaun, două scaune']],
].slice(0, pana).flatMap(([k, nume, truc, ex], i) => [
  { k: `g${k}`, w: nume, box: true, bg: CUL[k], m: 26, x: 110 + i * 202, y: 50, lumina: lumina === k },
  { k: `t${k}`, w: truc, m: 24, c: '#fde68a', x: 110 + i * 202, y: 115 },
  ...ex.map((w, j) => ({ k: `e${k}${j}`, w, box: true, m: 15, x: 110 + i * 202, y: 200 + j * 85 })),
]);
// perechi masculin – feminin
const perechi = (lista) => [
  { k: 'h1', w: 'el', m: 26, c: '#fde68a', x: 170, y: 45 },
  { k: 'h2', w: 'ea', m: 26, c: '#fde68a', x: 454, y: 45 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, bg: CUL.m, m: 28, x: 170, y: 115 + i * 72 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 115 + i * 72 },
    { k: `b${i}`, w: b, box: true, bg: CUL.f, m: 28, x: 454, y: 115 + i * 72 },
  ]),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi de anul trecut că spunem el despre un băiat și ea despre o fată. Azi aflăm că fiecare substantiv are un gen, chiar și lucrurile.' },
  { c: 'C', poza: 'gandeste', t: 'Băiat și fată înțeleg. Dar masa ce e? Băiat sau fată?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! La lucruri, genul nu înseamnă băiat sau fată. Genul ne arată cum se potrivesc cuvintele cu el. Avem trei genuri, și le recunoaștem numărând până la doi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul gen este masculinul. Spunem un la unul și doi la doi: un băiat, doi băieți. Un pom, doi pomi.', s: { obiecte: GENURI(1, 'm') } },
  { c: 'B', poza: 'arata', t: 'Al doilea gen este femininul. Spunem o la unul și două la două: o fată, două fete. O masă, două mese. Deci masa e de genul feminin.', s: { obiecte: GENURI(2, 'f') } },
  { c: 'B', poza: 'arata', t: 'Al treilea gen este neutrul. Aici se amestecă: un la unul, dar două la două. Un ou, două ouă. Un scaun, două scaune.', s: { obiecte: GENURI(3, 'n') } },
  { c: 'B', q: { text: 'O carte, două cărți. Ce gen are „carte”?', rostit: 'O carte, două cărți. Ce gen are substantivul carte?', var: ['feminin', 'masculin', 'neutru'], corect: 'feminin', bine: 'Bravo! O și două: genul feminin.', rau: 'Spunem o carte, două cărți. O și două arată genul feminin.' }, s: { obiecte: GENURI(3) } },
  { c: 'B', q: { text: 'Ce gen are „caiet”?', rostit: 'Ce gen are substantivul caiet?', var: ['neutru', 'masculin', 'feminin'], corect: 'neutru', bine: 'Corect! Un caiet, două caiete: un și două, deci neutru.', rau: 'Numărăm: un caiet, două caiete. Un și două arată genul neutru.' }, s: { obiecte: GENURI(3) } },
  { c: 'B', q: { text: 'Ce gen are „câine”?', rostit: 'Ce gen are substantivul câine?', var: ['masculin', 'feminin', 'neutru'], corect: 'masculin', bine: 'Perfect! Un câine, doi câini: masculin.', rau: 'Numărăm: un câine, doi câini. Un și doi arată genul masculin.' }, s: { obiecte: [{ k: 'em', e: '🐕', x: 312, y: 160, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Multe ființe au perechi, una de genul masculin și una de genul feminin: elev și elevă, bunic și bunică, învățător și învățătoare, leu și leoaică.', s: { obiecte: perechi([['elev', 'elevă'], ['bunic', 'bunică'], ['învățător', 'învățătoare'], ['leu', 'leoaică']]) } },
  { c: 'B', poza: 'arata', t: 'Uneori perechea este un cuvânt cu totul diferit: tată și mamă, frate și soră, berbec și oaie.', s: { obiecte: perechi([['tată', 'mamă'], ['frate', 'soră'], ['berbec', 'oaie']]) } },
  { c: 'B', q: { text: 'Care este perechea lui „lup”?', rostit: 'Care este perechea de gen feminin a cuvântului lup?', var: ['lupoaică', 'lupă', 'lupiță'], corect: 'lupoaică', bine: 'Bravo! Lup și lupoaică, ca leu și leoaică.', rau: 'Perechea lui lup este lupoaică.' }, s: { obiecte: [{ k: 'em', e: '🐺', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Iar perechea lui cocoș este găina!', s: { obiecte: perechi([['cocoș', 'găină']]) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Genul ne ajută să potrivim cuvintele. Un măr roșu, dar o lalea roșie. Un trandafir alb, dar o floare albă.', s: { obiecte: perechi([['un măr roșu', 'o lalea roșie'], ['un trandafir alb', 'o floare albă']]).map((o) => (o.w === 'el' ? { ...o, w: 'masculin' } : o.w === 'ea' ? { ...o, w: 'feminin' } : o.box ? { ...o, m: 22 } : o)) } },
  { c: 'B', q: { text: 'Care grup de cuvinte este corect?', var: ['o rochie nouă', 'o rochie nou', 'un rochie nouă'], corect: 'o rochie nouă', bine: 'Corect! Rochie e de genul feminin: o rochie nouă.', rau: 'Spunem o rochie, două rochii: e feminin. Deci: o rochie nouă.' }, s: { obiecte: [{ k: 'em', e: '👗', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Când nu știi genul unui cuvânt, numără până la doi. Un și doi, masculin. O și două, feminin. Un și două, neutru.', s: { obiecte: GENURI(3).filter((o) => !o.k.startsWith('e')) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei genuri.', s: { obiecte: [], card: { titlu: '⭐ Genul substantivului', randuri: ['Masculin: un pom, doi pomi.', 'Feminin: o masă, două mese.', 'Neutru: un creion, două creioane.'] } } },
  FINAL,
];

export function exercitii() {
  const V = ['masculin', 'feminin', 'neutru'];
  const g = (sing, plu, corect) => ({ q: `Ce gen are „${sing}”? (${plu})`, rostit: `Ce gen are substantivul ${sing}?`, var: [corect, ...V.filter((v) => v !== corect)], corect, ajutor: 'Numără: un și doi, masculin; o și două, feminin; un și două, neutru.' });
  return [
    g('floare', 'o floare, două flori', 'feminin'),
    g('tren', 'un tren, două trenuri', 'neutru'),
    g('copac', 'un copac, doi copaci', 'masculin'),
    g('pisică', 'o pisică, două pisici', 'feminin'),
    g('scaun', 'un scaun, două scaune', 'neutru'),
    { q: 'Perechea lui „bunic” este…', rostit: 'Care este perechea de gen feminin a cuvântului bunic?', var: ['bunică', 'bunicoaică', 'bunicoasă'], corect: 'bunică', ajutor: 'Bunic și bunică, elev și elevă.' },
  ];
}

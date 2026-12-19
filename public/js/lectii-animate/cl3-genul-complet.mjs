// Limba și literatura română, clasa a III-a (varianta Completă): genul substantivului – trei genuri, găsite cu proba
// un – doi (masculin), o – două (feminin), un – două (neutru), la ființe, lucruri și fenomene ale naturii; de ce
// „neutru” (la singular ca masculinul, la plural ca femininul); terminația dă doar un indiciu, proba e sigură;
// perechi de ființe cu sufixe (elevă, lupoaică, croitoreasă, doctoriță, învățătoare, împărăteasă), perechi în care
// masculinul vine din feminin (vulpoi, rățoi, gâscan) și perechi cu alt cuvânt (unchi – mătușă, țap – capră);
// capcane: tată (în -ă, dar masculin), zi (în -i, dar feminin), animale cu un singur cuvânt (veveriță, rândunică),
// potrivirea adjectivului (un bloc înalt, două blocuri înalte); aplicăm: corectăm un bilet. Varianta De bază:
// cl3-genul. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-genul-complet', baza: 'cl3-genul', titlu: 'Un băiat, o fată: genul substantivelor', icon: '👫', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-genul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const CUL = { m: '#bfdbfe', f: '#fbcfe8', n: '#bbf7d0' };
// cele trei genuri, pe coloane; „pana” = câte coloane se văd
const GENURI = (pana = 3, lumina) => [
  ['m', 'masculin', 'un … doi', ['un nor, doi nori', 'un câine, doi câini']],
  ['f', 'feminin', 'o … două', ['o ploaie, două ploi', 'o stea, două stele']],
  ['n', 'neutru', 'un … două', ['un vânt, două vânturi', 'un ou, două ouă']],
].slice(0, pana).flatMap(([k, nume, truc, ex], i) => [
  { k: `g${k}`, w: nume, box: true, bg: CUL[k], m: 26, x: 110 + i * 202, y: 50, lumina: lumina === k },
  { k: `t${k}`, w: truc, m: 24, c: '#fde68a', x: 110 + i * 202, y: 115 },
  ...ex.map((w, j) => ({ k: `e${k}${j}`, w, box: true, m: 15, x: 110 + i * 202, y: 200 + j * 85 })),
]);
// perechi pe două coloane (masculin în stânga, feminin în dreapta)
const perechi = (lista, titluri = ['masculin', 'feminin'], m = 26) => [
  { k: 'h1', w: titluri[0], m: 24, c: '#fde68a', x: 170, y: 45 },
  { k: 'h2', w: titluri[1], m: 24, c: '#fde68a', x: 454, y: 45 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, bg: CUL.m, m, x: 170, y: 105 + i * 62 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 105 + i * 62 },
    { k: `b${i}`, w: b, box: true, bg: CUL.f, m, x: 454, y: 105 + i * 62 },
  ]),
];
const NEUTRU = [
  { k: 'nh', w: 'neutrul se poartă:', m: 24, c: '#fde68a', x: 312, y: 45 },
  { k: 'n1', w: 'la singular ca masculinul', box: true, bg: CUL.m, m: 22, x: 312, y: 120 },
  { k: 'n2', w: 'un pom, un scaun', m: 22, x: 312, y: 175 },
  { k: 'n3', w: 'la plural ca femininul', box: true, bg: CUL.f, m: 22, x: 312, y: 260 },
  { k: 'n4', w: 'două case, două scaune', m: 22, x: 312, y: 315 },
];
const INDICIU = [
  { k: 'x1', w: 'casă, carte: feminine', box: true, bg: CUL.f, m: 24, x: 312, y: 70 },
  { k: 'x2', w: 'pom, creion: masculin, neutru', box: true, bg: CUL.m, m: 24, x: 312, y: 160 },
  { k: 'x3', w: 'terminația: doar un indiciu', box: true, bg: '#fde68a', m: 24, x: 312, y: 260 },
  { k: 'x4', w: 'proba cu un, doi: sigură', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 340 },
];
const INCEARCA = ['tren', 'frunză', 'fluture'].map((w, i) => ({ k: `ic${i}`, w, box: true, m: 34, x: 110 + i * 202, y: 180 }));
const ACORD = [
  { k: 'h1', w: 'singular', m: 24, c: '#fde68a', x: 170, y: 45 },
  { k: 'h2', w: 'plural', m: 24, c: '#fde68a', x: 454, y: 45 },
  ...[['un pom înalt', 'doi pomi înalți', 'm'], ['o casă înaltă', 'două case înalte', 'f'], ['un bloc înalt', 'două blocuri înalte', 'n']].flatMap(([a, b, g], i) => [
    { k: `a${i}`, w: a, box: true, bg: CUL[g], m: 22, x: 170, y: 125 + i * 90 },
    { k: `b${i}`, w: b, box: true, bg: CUL[g], m: 22, x: 454, y: 125 + i * 90 },
  ]),
];
const BILET = (corect) => [
  { k: 'bt', w: corect ? 'Biletul corectat' : 'Biletul lui Dan', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['b0', corect ? 'Am văzut în parc o veveriță.' : 'Am văzut în parc un veveriță.'],
    ['b1', corect ? 'Avea o coadă stufoasă.' : 'Avea o coadă stufos.'],
    ['b2', 'Lângă ea zburau doi fluturi albi.'],
    ['b3', corect ? 'Am cules două mere roșii.' : 'Am cules două mere roșu.'],
  ], 110, { m: 22, bg: corect ? '#bbf7d0' : '#fff' }, 72),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi că spunem un băiat și o fată. Azi aflăm pe larg ce este genul substantivului, cum îl găsim sigur și cum ne ajută să vorbim corect.' },
  { c: 'C', poza: 'gandeste', t: 'Dar o masă nu e nici băiat, nici fată. Atunci ce gen are?' },
  { c: 'B', poza: 'bucuros', t: 'La lucruri, genul nu ține de băiat sau fată. E o însușire a cuvântului, care ne arată cum se potrivesc alte cuvinte cu el. De aceea au gen și lucrurile, și fenomenele naturii.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Limba română are trei genuri: masculin, feminin și neutru. Le găsim cu o probă: numărăm până la doi. Primul este masculinul: un la singular, doi la plural. Un nor, doi nori. Un câine, doi câini.', s: { obiecte: GENURI(1, 'm') } },
  { c: 'B', poza: 'arata', t: 'Al doilea este femininul: o la singular, două la plural. O ploaie, două ploi. O stea, două stele.', s: { obiecte: GENURI(2, 'f') } },
  { c: 'B', poza: 'arata', t: 'Al treilea este neutrul: un la singular, dar două la plural. Un vânt, două vânturi. Un ou, două ouă.', s: { obiecte: GENURI(3, 'n') } },
  { c: 'B', q: { text: 'Ce gen are substantivul pantof?', rostit: null, var: ['masculin', 'feminin', 'neutru'], corect: 'masculin', bine: 'Bravo! Un pantof, doi pantofi: un și doi, deci masculin.', rau: 'Numărăm: un pantof, doi pantofi. Un și doi arată genul masculin.' }, s: { obiecte: GENURI(3) } },
  { c: 'B', poza: 'arata', t: 'De ce se numește neutru? Pentru că nu ține cu nimeni: la singular se poartă ca masculinul, iar la plural ca femininul. Un scaun, ca un pom. Două scaune, ca două case.', s: { obiecte: NEUTRU } },
  { c: 'B', poza: 'arata', t: 'Sfârșitul cuvântului ne dă un indiciu. Multe substantive feminine se termină în ă sau e: casă, carte. Multe masculine și neutre se termină în consoană: pom, creion. Dar indiciul nu e sigur! Proba cu un și doi este sigură.', s: { obiecte: INDICIU } },
  { c: 'B', poza: 'arata', t: 'Multe ființe au perechi de gen. Femininul se formează adăugând un sfârșit nou: elev, elevă. Lup, lupoaică. Croitor, croitoreasă. Doctor, doctoriță. Învățător, învățătoare.', s: { obiecte: perechi([['elev', 'elevă'], ['lup', 'lupoaică'], ['croitor', 'croitoreasă'], ['doctor', 'doctoriță'], ['învățător', 'învățătoare']], undefined, 22) } },
  { c: 'B', q: { text: 'Care este perechea de gen feminin a cuvântului împărat?', rostit: null, var: ['împărăteasă', 'împărată', 'împărățică'], corect: 'împărăteasă', bine: 'Corect! Împărat, împărăteasă, ca la croitor, croitoreasă.', rau: 'Perechea lui împărat este împărăteasă, ca la croitor, croitoreasă.' }, s: { obiecte: [{ k: 'em', e: '👑', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori perechea este un cuvânt cu totul diferit: unchi și mătușă, țap și capră, cocoș și găină.', s: { obiecte: perechi([['unchi', 'mătușă'], ['țap', 'capră'], ['cocoș', 'găină']]) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Spune ce gen au aceste substantive: tren, frunză, fluture.', s: { obiecte: INCEARCA } },
  { c: 'C', poza: 'gandeste', t: 'Tren e masculin, frunză e feminin, iar fluture e feminin, pentru că se termină în e.' },
  { c: 'B', poza: 'arata', t: 'Frunză este corect: o frunză, două frunze. Dar fă proba și la celelalte. Un tren, două trenuri: neutru. Un fluture, doi fluturi: masculin. Vezi? Terminația te-a păcălit.', s: { obiecte: INCEARCA.map((o, i) => ({ ...o, bg: [CUL.n, CUL.f, CUL.m][i], l: ['neutru', 'feminin', 'masculin'][i] })) } },
  { c: 'B', q: { text: 'Ce gen are substantivul munte?', rostit: null, var: ['masculin', 'feminin', 'neutru'], corect: 'masculin', bine: 'Bravo! Un munte, doi munți: masculin, deși se termină în e.', rau: 'Facem proba: un munte, doi munți. Un și doi arată genul masculin.' }, s: { obiecte: [{ k: 'em', e: '⛰️', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și perechea lui vulpoi este vulpe!' },
  { c: 'B', poza: 'arata', t: 'Exact! Aici femininul este cuvântul de bază, iar masculinul se formează din el: vulpe, vulpoi. Rață, rățoi. Gâscă, gâscan.', s: { obiecte: perechi([['vulpoi', 'vulpe'], ['rățoi', 'rață'], ['gâscan', 'gâscă']]) } },
  { c: 'B', q: { text: 'Cum se numește masculul gâștei?', rostit: null, var: ['gâscan', 'gâscoi', 'gâsc'], corect: 'gâscan', bine: 'Corect! Gâscă și gâscan.', rau: 'Masculul gâștei este gâscanul. Gâscă, gâscan.' }, s: { obiecte: [{ k: 'em', e: '🪿', x: 312, y: 160, m: 130 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: terminația care păcălește. Tată se termină în ă, ca multe feminine, dar spunem un tată, doi tați. Zi se termină în i, dar spunem o zi, două zile.', s: { obiecte: [{ k: 'c1', w: 'un tată, doi tați: masculin', box: true, bg: CUL.m, m: 26, x: 312, y: 120 }, { k: 'c2', w: 'o zi, două zile: feminin', box: true, bg: CUL.f, m: 26, x: 312, y: 250 }] } },
  { c: 'B', q: { text: 'Ce gen are substantivul tată?', rostit: null, var: ['masculin', 'feminin', 'neutru'], corect: 'masculin', bine: 'Bravo! Litera ă nu te-a păcălit. Un tată, doi tați: masculin.', rau: 'Facem proba, nu ne luăm după ă: un tată, doi tați. Este masculin.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: unele animale au un singur cuvânt, și pentru mascul, și pentru femelă. Spunem o veveriță sau o rândunică, chiar dacă e un mascul. Genul cuvântului rămâne același.', s: { obiecte: [{ k: 'em', e: '🐿️🐦', x: 312, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Am văzut o veveriță mascul. Ce gen are cuvântul veveriță?', rostit: null, var: ['feminin', 'masculin', 'neutru'], corect: 'feminin', bine: 'Corect! O veveriță, două veverițe: cuvântul e feminin, oricare ar fi animalul.', rau: 'Facem proba cu cuvântul: o veveriță, două veverițe. Cuvântul este feminin.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: potrivirea. Adjectivul ia genul și numărul substantivului. Un pom înalt, o casă înaltă. La neutru: un bloc înalt, dar două blocuri înalte, ca la feminin.', s: { obiecte: ACORD } },
  { c: 'B', q: { text: 'Care grup de cuvinte este corect?', rostit: null, var: ['două creioane albe', 'două creioane albi', 'doi creioane albe'], corect: 'două creioane albe', bine: 'Perfect! Creion e neutru: la plural se poartă ca femininul, două creioane albe.', rau: 'Creion e neutru: un creion, două creioane. La plural ia forma de feminin: două creioane albe.' }, s: { obiecte: [{ k: 'em', e: '✏️✏️', x: 312, y: 160, m: 120 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Dan a scris un bilet, dar a încurcat genurile. Hai să-l corectăm împreună.', s: { obiecte: BILET(false) } },
  { c: 'B', q: { text: 'Cum corectăm: un veveriță?', rostit: null, var: ['o veveriță', 'un veverițe', 'doi veveriță'], corect: 'o veveriță', bine: 'Bravo! Veveriță e feminin, deci o veveriță.', rau: 'Spunem o veveriță, două veverițe. Este feminin, deci o veveriță.' }, s: { obiecte: cu(BILET(false), 'b0', { lumina: true }) } },
  { c: 'B', q: { text: 'Care rând din bilet este scris corect?', rostit: null, var: ['al treilea', 'primul', 'al doilea'], corect: 'al treilea', bine: 'Corect! Fluture e masculin: doi fluturi albi.', rau: 'Al treilea rând e corect: doi fluturi albi. Fluture e masculin.' }, s: { obiecte: BILET(false) } },
  { c: 'B', poza: 'arata', t: 'Coadă este feminin, deci coadă stufoasă. Iar măr e neutru: un măr, două mere. La plural se poartă ca femininul, deci spunem două mere roșii.', s: { obiecte: cu(BILET(false), ['b1', 'b3'], { lumina: true, bg: '#fecaca' }) } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut în parc o veveriță. Avea o coadă stufoasă. Lângă ea zburau doi fluturi albi. Am cules două mere roșii.', s: { obiecte: BILET(true) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte genul substantivului.', s: { obiecte: [], card: { titlu: '⭐ Genul substantivului', randuri: ['Masculin: un nor, doi nori.', 'Feminin: o stea, două stele.', 'Neutru: un ou, două ouă.', 'Proba sigură: numărăm până la doi, nu ne luăm după terminație.', 'Adjectivul ia genul substantivului: un pom înalt, o casă înaltă.'] } } },
  FINAL,
];

export function exercitii() {
  const V = ['masculin', 'feminin', 'neutru'];
  const AJ = 'Numără: un și doi, masculin; o și două, feminin; un și două, neutru.';
  const g = (sing, plu, corect, ajutor = AJ) => ({ q: plu ? `Ce gen are „${sing}”? (${plu})` : `Ce gen are „${sing}”?`, rostit: `Ce gen are substantivul ${sing}?`, var: [corect, ...V.filter((v) => v !== corect)], corect, ajutor });
  const e = (q, rostit, corect, alte, ajutor = AJ) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (x) => ({ ...x, nivel: 'baza' });
  return [
    // ușor
    b(g('lingură', 'o lingură, două linguri', 'feminin')),
    b(g('cal', 'un cal, doi cai', 'masculin')),
    b(e('Perechea lui „elev” este…', 'Care este perechea de gen feminin a cuvântului elev?', 'elevă', ['elevoaică', 'elevică'], 'Elev și elevă, bunic și bunică.')),
    // mediu
    g('drum', null, 'neutru'),
    e('Perechea lui „croitor” este…', 'Care este perechea de gen feminin a cuvântului croitor?', 'croitoreasă', ['croitoare', 'croitoriță'], 'Croitor și croitoreasă, împărat și împărăteasă.'),
    e('Care grup de cuvinte este corect?', null, 'două ouă fierte', ['două ouă fierți', 'doi ouă fierte'], 'Ou e neutru: la plural se poartă ca femininul.'),
    // de gândire
    g('tată', null, 'masculin', 'Nu te lua după terminație: fă proba cu un și doi.'),
    e('O rândunică mascul. Ce gen are cuvântul „rândunică”?', 'O rândunică mascul. Ce gen are cuvântul rândunică?', 'feminin', ['masculin', 'neutru'], 'Facem proba cu cuvântul, nu cu animalul: o rândunică, două rândunici.'),
  ];
}

// Limba și literatura română, clasa a III-a: numărul substantivului – singular și plural, trucul cu un/o și doi/două,
// terminațiile pluralului (-i, -e, -uri), schimbări în interiorul cuvântului (floare – flori, carte – cărți),
// aceeași formă la singular și la plural (un ardei – doi ardei), cuvinte doar cu plural (ochelari, tăiței)
// și potrivirea propoziției când trecem la plural. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numarul', titlu: 'Unul sau mai mulți: singular și plural', icon: '🔢', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-numarul'] };
export const CAPITOLE = ['Pornim', 'Singular și plural', 'Cum se formează', 'Cazuri speciale', 'Regula'];

// perechi pe două coloane: singular (stânga) și plural (dreapta)
const perechi = (lista, titluri = ['singular', 'plural'], m = 26) => [
  { k: 'h1', w: titluri[0], m: 24, c: '#fde68a', x: 170, y: 45 },
  { k: 'h2', w: titluri[1], m: 24, c: '#fde68a', x: 454, y: 45 },
  ...lista.flatMap(([a, b], i) => [
    { k: `a${i}`, w: a, box: true, m, x: 170, y: 115 + i * 72 },
    { k: `s${i}`, w: '→', m: 30, c: '#fff', x: 312, y: 115 + i * 72 },
    { k: `b${i}`, w: b, box: true, bg: '#bfdbfe', m, x: 454, y: 115 + i * 72 },
  ]),
];
// trei coloane, câte una pentru fiecare terminație
const TERMINATII = [
  ...['-i', '-e', '-uri'].map((w, i) => ({ k: `t${i}`, w, box: true, bg: '#fde68a', m: 32, x: 110 + i * 202, y: 55 })),
  ...[['pom → pomi', 'lup → lupi'], ['casă → case', 'fată → fete'], ['tren → trenuri', 'joc → jocuri']].flatMap((col, i) =>
    col.map((w, j) => ({ k: `e${i}${j}`, w, box: true, m: 22, x: 110 + i * 202, y: 160 + j * 90 }))),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Ai învățat ce este substantivul. Azi aflăm că el ne spune și câte ființe sau lucruri sunt: una singură sau mai multe.' },
  { c: 'C', poza: 'gandeste', t: 'Știu de anul trecut: o carte, două cărți! Are și un nume asta?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Are! Se numește numărul substantivului. Când e vorba de o singură ființă sau un singur lucru, substantivul este la singular: un copil, o floare. Când sunt mai multe, este la plural: copii, flori.', s: { obiecte: perechi([['un copil', 'doi copii'], ['o floare', 'trei flori'], ['un caiet', 'multe caiete']]) } },
  { c: 'B', poza: 'arata', t: 'Un truc: pune în fața cuvântului un sau o. Dacă se potrivește, cuvântul e la singular. Dacă se potrivește doi, două sau mulți, e la plural.', s: { obiecte: [{ k: 'u', w: 'un, o → singular', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 140 }, { k: 'd', w: 'doi, două, mulți → plural', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 260 }] } },
  { c: 'B', q: { text: 'Cuvântul „caiete” este la…', rostit: 'Cuvântul caiete este la singular sau la plural?', var: ['plural', 'singular'], corect: 'plural', bine: 'Bravo! Spunem două caiete, deci e la plural.', rau: 'Spunem două caiete, nu un caiete. Deci este la plural.' }, s: { obiecte: [{ k: 'em', e: '📒📒📒', x: 312, y: 130, m: 90 }, { k: 'fr', w: 'caiete', box: true, m: 40, x: 312, y: 280 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum se formează pluralul? De cele mai multe ori se schimbă sfârșitul cuvântului. Unele primesc i: pom, pomi. Altele primesc e: casă, case. Altele primesc uri: tren, trenuri.', s: { obiecte: TERMINATII } },
  { c: 'B', poza: 'arata', t: 'Uneori se schimbă și sunete din mijlocul cuvântului. Floare devine flori, carte devine cărți, seară devine seri, iar băiat devine băieți.', s: { obiecte: perechi([['floare', 'flori'], ['carte', 'cărți'], ['seară', 'seri'], ['băiat', 'băieți']]) } },
  { c: 'B', q: { text: 'Pluralul lui „tren” este…', rostit: 'Care este pluralul cuvântului tren?', var: ['trenuri', 'treni', 'trene'], corect: 'trenuri', bine: 'Corect! Un tren, două trenuri.', rau: 'Spunem: un tren, două trenuri.' }, s: { obiecte: [{ k: 'em', e: '🚂', x: 312, y: 160, m: 130 }] } },
  { c: 'B', q: { text: 'Pluralul lui „masă” este…', rostit: 'Care este pluralul cuvântului masă?', var: ['mese', 'masi', 'masuri'], corect: 'mese', bine: 'Perfect! O masă, două mese. S-a schimbat și sunetul din mijloc.', rau: 'Spunem: o masă, două mese.' }, s: { obiecte: [{ k: 'em', e: '🪑', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Un lup, doi lupi. O fată, două fete. Un joc, multe jocuri!', s: { obiecte: TERMINATII.map((o) => ({ ...o, lumina: o.k.startsWith('e') && o.k.endsWith('1') })) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele cuvinte au aceeași formă la singular și la plural: un ardei, doi ardei. Un pui, trei pui. Un ochi, doi ochi. Ne dăm seama după cuvântul din fața lor.', s: { obiecte: perechi([['un ardei', 'doi ardei'], ['un pui', 'trei pui'], ['un ochi', 'doi ochi']]) } },
  { c: 'B', q: { text: 'În „doi ardei”, cuvântul „ardei” este la…', rostit: 'În grupul doi ardei, cuvântul ardei este la singular sau la plural?', var: ['plural', 'singular'], corect: 'plural', bine: 'Bravo! Doi ne arată că sunt mai mulți.', rau: 'Cuvântul doi ne arată că sunt mai mulți ardei. Deci e la plural.' }, s: { obiecte: [{ k: 'em', e: '🫑🫑', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și mai sunt câteva cuvinte care au doar plural. Nu spunem un ochelar, ci ochelari. Nu spunem un tăiței, ci tăiței.', s: { obiecte: [{ k: 'em', e: '👓🍜', x: 312, y: 130, m: 100 }, { k: 'fr', w: 'ochelari, tăiței: doar plural', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci spun: o pereche de ochelari!' },
  { c: 'B', poza: 'arata', t: 'Când un substantiv trece la plural, se schimbă și cuvintele din jurul lui. Floarea albă înflorește. Florile albe înfloresc.', s: { obiecte: perechi([['Floarea albă', 'Florile albe'], ['înflorește.', 'înfloresc.']], ['singular', 'plural'], 26) } },
  { c: 'B', q: { text: 'Trecem la plural: „Copilul vesel cântă.”', rostit: 'Cum spunem la plural propoziția: copilul vesel cântă?', var: ['Copiii veseli cântă.', 'Copiii vesel cântă.', 'Copilul veseli cântă.'], corect: 'Copiii veseli cântă.', bine: 'Perfect! Copiii veseli cântă: toate cuvintele s-au potrivit.', rau: 'La plural spunem: Copiii veseli cântă. Se schimbă și copilul, și vesel.' }, s: { obiecte: [{ k: 'em', e: '🧒🎤', x: 312, y: 160, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte numărul substantivului.', s: { obiecte: [], card: { titlu: '⭐ Singular și plural', randuri: ['Singular: unul singur, un pom. Plural: mai mulți, doi pomi.', 'Pluralul se termină de obicei în i, e sau uri: pomi, case, trenuri.', 'Unele cuvinte au aceeași formă: un ardei, doi ardei. Altele au doar plural: ochelari.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un, o: singular. Doi, două, mulți: plural.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pluralul lui „carte” este…', 'Care este pluralul cuvântului carte?', 'cărți', ['carte', 'cărțe']),
    e('Pluralul lui „joc” este…', 'Care este pluralul cuvântului joc?', 'jocuri', ['joci', 'joce']),
    e('Pluralul lui „fată” este…', 'Care este pluralul cuvântului fată?', 'fete', ['fați', 'fată']),
    e('„Flori” este la…', 'Cuvântul flori este la singular sau la plural?', 'plural', ['singular']),
    e('„Pom” este la…', 'Cuvântul pom este la singular sau la plural?', 'singular', ['plural']),
    e('Care cuvânt are doar plural?', null, 'ochelari', ['ochi', 'pantof']),
  ];
}

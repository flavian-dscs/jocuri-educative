// Comunicare în limba română, clasa I: repovestim o întâmplare auzită (povestea originală „Veverița și
// nucile”) – personajele, întâmplările în ordine (început, mijloc, sfârșit), cu cuvintele noastre. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-repovestim', titlu: 'Repovestim o întâmplare auzită', icon: '🐿️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-repovestim'] };
export const CAPITOLE = ['Pornim', 'Povestea', 'În ordine', 'Cu cuvintele mele', 'Regula'];

const TITLU = { k: 'tit', w: 'Veverița și nucile', box: true, bg: '#fde68a', m: 30, x: 312, y: 50 };
const VEV = { k: 'vev', e: '🐿️', l: 'Rița', x: 180, y: 200, m: 100 };
const NUCI = { k: 'nuc', e: '🌰🌰', x: 330, y: 270, m: 50 };
const STEJAR = { k: 'ste', e: '🌳', x: 460, y: 180, m: 140 };
const PASARE = { k: 'pas', e: '🐦', l: 'Cip', x: 500, y: 100, m: 70 };
const ORDINE = coloanaCuv([['o1', '1. Rița ascunde nucile.'], ['o2', '2. Iarna nu le mai găsește.'], ['o3', '3. Cip o ajută.']], 140, { m: 26 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi îți spun o poveste scurtă. Apoi o vei repovesti tu, adică o vei spune din nou, cu cuvintele tale.' },
  { c: 'C', poza: 'gandeste', t: 'Adică trebuie să țin minte tot, cuvânt cu cuvânt?' },
  { c: 'B', poza: 'bucuros', t: 'Nu cuvânt cu cuvânt! Ții minte personajele și întâmplările, în ordine. Ascultă povestea: Veverița și nucile.', s: { obiecte: [TITLU, { ...VEV, x: 312, y: 210, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Toamna, veverița Rița a strâns multe nuci. Le-a ascuns sub un stejar bătrân, pentru iarnă.', s: { obiecte: [TITLU, VEV, NUCI, STEJAR, { k: 'ano', e: '🍂', x: 90, y: 320, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Iarna a nins mult. Rița a căutat nucile, dar nu mai știa unde le ascunsese. Era tare tristă.', s: { obiecte: [TITLU, { ...VEV, e: '🐿️😢' }, STEJAR, { k: 'ano', e: '❄️', x: 90, y: 320, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Pițigoiul Cip văzuse totul din copac. A zburat jos și i-a arătat locul. Rița a găsit nucile și le-a împărțit cu el.', s: { obiecte: [TITLU, VEV, NUCI, STEJAR, { ...PASARE, x: 400, y: 280 }, { k: 'ano', e: '❄️', x: 90, y: 320, m: 60 }] } },
  { c: 'B', q: { text: 'Unde a ascuns Rița nucile?', var: ['sub un stejar', 'în casă', 'lângă lac'], corect: 'sub un stejar', bine: 'Bravo! Sub un stejar bătrân.', rau: 'Rița a ascuns nucile sub un stejar bătrân.' }, s: { obiecte: [VEV, STEJAR] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să repovestim, punem întâmplările în ordine: ce s-a întâmplat la început, la mijloc și la sfârșit.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce s-a întâmplat la mijlocul poveștii?', var: ['nu găsea nucile', 'a strâns nucile', 'a împărțit nucile'], corect: 'nu găsea nucile', bine: 'Corect! La mijloc, iarna, Rița nu mai găsea nucile.', rau: 'La început a strâns nucile, la mijloc nu le mai găsea, la sfârșit le-a împărțit.' }, s: { obiecte: ORDINE.map((o) => (o.k === 'o2' ? { ...o, lumina: true } : o)) } },
  { cap: 3, c: 'C', poza: 'bucuros', t: 'Toamna, o veveriță a ascuns nuci sub un copac. Iarna nu le mai găsea. Un pițigoi a ajutat-o, iar ea i-a dat și lui nuci.', s: { obiecte: ORDINE.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai repovestit cu cuvintele tale. N-ai spus totul ca mine, dar ai păstrat ce este important.' },
  { c: 'B', poza: 'arata', t: 'Când repovestim, nu adăugăm lucruri care n-au fost în poveste și nu sărim peste întâmplările importante.', s: { obiecte: [{ k: 'a1', w: 'Nu adaug.', box: true, m: 30, x: 180, y: 200 }, { k: 'a2', w: 'Nu sar peste.', box: true, m: 30, x: 444, y: 200 }] } },
  { c: 'B', q: { text: 'Care propoziție NU este din poveste?', rostit: 'Care propoziție nu este din poveste?', var: ['Rița merge la mare.', 'Iarna a nins mult.', 'Cip a ajutat-o.'], corect: 'Rița merge la mare.', bine: 'Bravo! Asta nu s-a întâmplat în poveste.', rau: 'Rița nu a mers la mare în poveste. Când repovestim, nu adăugăm lucruri noi.' } },
  { c: 'B', q: { text: 'Ce cuvinte ne ajută la repovestire?', var: ['La început, apoi', 'Bună ziua', 'Noapte bună'], corect: 'La început, apoi', bine: 'Corect! Ele ne ajută să spunem totul în ordine.', rau: 'Ne ajută cuvintele: la început, apoi, la sfârșit.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, repovestește povestea cuiva din familie. Vei vedea că o ții minte!', s: { obiecte: [{ ...VEV, x: 312, y: 180, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum repovestim o întâmplare auzită.', s: { obiecte: [], card: { titlu: '⭐ Repovestim', randuri: ['Țin minte personajele.', 'Spun întâmplările în ordine.', 'Folosesc cuvintele mele, fără să adaug.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți povestea Veverița și nucile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cine este Cip?', null, 'un pițigoi', ['un iepure', 'o veveriță']),
    e('Când a ascuns Rița nucile?', null, 'toamna', ['vara', 'primăvara']),
    e('De ce era tristă Rița?', null, 'nu găsea nucile', ['îi era frig', 'a pierdut un prieten']),
    e('Ce a făcut Rița la sfârșit?', null, 'a împărțit nucile', ['a plecat departe', 'a dormit']),
    e('Ce înseamnă să repovestim?', null, 'spunem din nou', ['inventăm alta', 'desenăm'], 'Repovestim = spunem din nou povestea, cu cuvintele noastre.'),
    e('Când repovestim, putem adăuga lucruri noi?', null, 'nu', ['da'], 'Spunem doar ce a fost în poveste.'),
  ];
}

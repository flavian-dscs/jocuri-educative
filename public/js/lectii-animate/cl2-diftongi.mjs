// Comunicare în limba română, clasa a II-a: scriem corect cuvinte cu oa, ea, ia, ie, ua, uă;
// trucul familiei de cuvinte (floare, flori), eu/el/ea/este scrise cu e, ua sau uă. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-diftongi', titlu: 'Scriem corect: oa, ea, ia, ie, ua, uă', icon: '🌷', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-diftongi'] };
export const CAPITOLE = ['Pornim', 'oa și ea', 'ia, ie sau e', 'ua sau uă', 'Regula'];

const pereche = (k, a, b, y) => [
  { k: `${k}a`, w: a, box: true, bg: '#fde68a', m: 30, x: 170, y },
  { k: `${k}s`, w: '➜', m: 34, x: 312, y },
  { k: `${k}b`, w: b, box: true, m: 30, x: 454, y },
];
const prop = (w, e) => [{ k: 'qe', e, x: 312, y: 100, m: 90 }, { k: 'qw', w, box: true, m: 30, x: 312, y: 250 }];
const coloana = (k, titlu, lista, x, bg) => [
  { k: `${k}t`, w: titlu, m: 22, c: bg, x, y: 50 },
  ...lista.map((w, i) => ({ k: `${k}${i}`, w, box: true, bg, m: 28, x, y: 110 + i * 62 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi să citești oa, ea, ia, ie, ua și uă. Azi învățăm să le și scriem fără greșeală.' },
  { c: 'C', poza: 'gandeste', t: 'Unde se poate greși? Le aud bine!', s: { obiecte: randCuv([['g1', 'oa'], ['g2', 'ea'], ['g3', 'ia'], ['g4', 'ie'], ['g5', 'ua'], ['g6', 'uă']], 200, { bg: '#fde68a', m: 40 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneori grupul se ascunde. Floare are oa, dar flori are doar o. Seară are ea, dar seri are doar e.', s: { obiecte: [{ k: 'pe', e: '🌷🌆', x: 312, y: 60, m: 60 }, ...pereche('p1', 'floare', 'flori', 160), ...pereche('p2', 'seară', 'seri', 260)] } },
  { c: 'B', poza: 'arata', t: 'Truc: când nu știi cum se scrie, gândește-te la alt cuvânt din aceeași familie. Școală și școli. Fereastră și ferestre.', s: { obiecte: [{ k: 'pe', e: '🏫🪟', x: 312, y: 60, m: 60 }, ...pereche('p1', 'școală', 'școli', 160), ...pereche('p2', 'fereastră', 'ferestre', 260)] } },
  { c: 'B', q: { text: '🌆 Ce grup lipsește? s__ră', rostit: 'Ce grup de litere lipsește din cuvântul seară?', var: ['ia', 'ea', 'oa'], corect: 'ea', bine: 'Bravo! Sea-ră se scrie cu ea. Gândește-te la seri, care are e.', rau: 'Seară se scrie cu ea. Gândește-te la seri: are litera e.' }, s: { obiecte: prop('s__ră', '🌆') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o surpriză. Citește: eu, el, ea, este. Le rostim ca și cum ar avea un i mic la început, dar le scriem doar cu e!', s: { obiecte: randCuv([['e1', 'eu'], ['e2', 'el'], ['e3', 'ea'], ['e4', 'este'], ['e5', 'era']], 200, { bg: '#bfdbfe', m: 32 }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce iepure se scrie cu ie?' },
  { c: 'B', poza: 'arata', t: 'Pentru că iepure, ied, iarnă și iarbă se scriu cu i la început. Cuvintele mici eu, el, ea, ei, ele, este și era se scriu doar cu e. Pe acestea le învățăm pe de rost.', s: { obiecte: [...coloana('ci', 'cu i', ['iepure', 'ied', 'iarnă'], 180, '#fde68a'), ...coloana('ce', 'doar cu e', ['eu, el, ea', 'ei, ele', 'este, era'], 444, '#bfdbfe')] } },
  { c: 'B', q: { text: '… este colegul meu.', rostit: 'Cum scriem primul cuvânt din propoziția: el este colegul meu?', var: ['Iel', 'El'], corect: 'El', bine: 'Corect! El se scrie doar cu e, chiar dacă îl rostim cu un i mic.', rau: 'El se scrie doar cu e. Este unul dintre cuvintele mici pe care le învățăm pe de rost.' }, s: { obiecte: prop('… este colegul meu.', '👦') } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', var: ['Ia are un ied.', 'Ea are un ied.', 'Ea are un ed.'], corect: 'Ea are un ied.', bine: 'Bravo! Ea se scrie cu e, iar ied se scrie cu ie.', rau: 'Ea, cuvântul mic, se scrie doar cu e. Ied se scrie cu ie. Corect este: Ea are un ied.' }, s: { obiecte: [{ k: 'qe', e: '👧🐐', x: 312, y: 150, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ultimii doi: ua și uă. Două, nouă, ouă și plouă se termină cu uă, cu căciulă.', s: { obiecte: randCuv([['u1', 'două'], ['u2', 'nouă'], ['u3', 'ouă'], ['u4', 'plouă']], 200, { bg: '#bbf7d0', m: 34 }) } },
  { c: 'B', poza: 'arata', t: 'Dar ascultă: o zi, ziua. O stea, steaua. Când spunem ziua aceea sau steaua aceea, scriem ua, fără căciulă.', s: { obiecte: [{ k: 'pe', e: '☀️⭐', x: 312, y: 60, m: 60 }, ...pereche('p1', 'o zi', 'ziua', 160), ...pereche('p2', 'o stea', 'steaua', 260)] } },
  { c: 'B', q: { text: '🥚 Ce lipsește? Am cumpărat zece o__.', rostit: 'Ce grup de litere lipsește din cuvântul ouă, în propoziția: am cumpărat zece ouă?', var: ['ua', 'uă'], corect: 'uă', bine: 'Perfect! Ouă se termină cu uă, cu căciulă.', rau: 'Ouă, ca două și nouă, se termină cu uă, cu căciulă.' }, s: { obiecte: prop('Am cumpărat zece o__.', '🥚') } },
  { c: 'B', q: { text: '☀️ Ce lipsește? Zi__ de azi e frumoasă.', rostit: 'Ce grup de litere lipsește din cuvântul ziua, în propoziția: ziua de azi e frumoasă?', var: ['uă', 'ua'], corect: 'ua', bine: 'Bravo! O zi, ziua: scriem ua, fără căciulă.', rau: 'Spunem o zi, ziua aceea. Se scrie ziua, cu ua, fără căciulă.' }, s: { obiecte: prop('Zi__ de azi e frumoasă.', '☀️') } },
  { c: 'C', poza: 'bucuros', t: 'Două, nouă, ouă au căciulă. Ziua și steaua nu au!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru grupurile de vocale.', s: { obiecte: [], card: { titlu: '⭐ Scriem corect', randuri: ['Floare, flori. Seară, seri. Caută familia cuvântului.', 'Eu, el, ea, ei, ele, este, era: scriem doar cu e.', 'Două, nouă, ouă, plouă. Dar: ziua, steaua.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută un cuvânt din aceeași familie. Eu, el, ea, este se scriu doar cu e.' });
  return [
    e('🌷 Ce grup lipsește? fl__re', 'Ce grup de litere lipsește din cuvântul floare?', 'oa', ['ua', 'ea']),
    e('🏫 Ce grup lipsește? șc__lă', 'Ce grup de litere lipsește din cuvântul școală?', 'oa', ['ua', 'ia']),
    e('Care cuvânt este scris corect?', null, 'este', ['ieste']),
    e('Care cuvânt este scris corect?', null, 'iepure', ['epure']),
    e('🐦 Ce lipsește? În cuib sunt trei o__.', 'Ce grup de litere lipsește din cuvântul ouă, în propoziția: în cuib sunt trei ouă?', 'uă', ['ua']),
    e('⭐ Ce lipsește? Stea__ strălucește.', 'Ce grup de litere lipsește din cuvântul steaua, în propoziția: steaua strălucește?', 'ua', ['uă']),
  ];
}

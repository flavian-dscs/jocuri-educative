// Muzică și mișcare, clasa a II-a: Versul, strofa și refrenul: strofele au aceeași melodie și cuvinte noi,
// refrenul se repetă la fel după fiecare strofă; solistul cântă strofa, toți cântă refrenul.
// Cântec original: „Sănioara”, de Noti (două strofe și un refren). Profesor: Noti.
import { randCuv, rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-strofa-refren', titlu: 'Strofa și refrenul', icon: '🛷', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-strofa-refren'] };
export const CAPITOLE = ['Pornim', 'Versul și strofa', 'Refrenul', 'Cum le cântăm', 'Regula'];

const STROFA = '#fde68a';
const REFREN = '#bfdbfe';
const v = (k, w, y, bg, m = 24) => ({ k, w, box: true, bg, m, x: 370, y });
const et = (k, w, y, bg) => ({ k, w, box: true, bg, m: 16, x: 80, y });

const S1 = [v('s1a', 'Iarna albă a venit,', 0, STROFA), v('s1b', 'Dealul tot s-a troienit.', 0, STROFA)];
const S2 = [v('s2a', 'Tragem sania la deal,', 0, STROFA), v('s2b', 'Coborâm ca pe un val.', 0, STROFA)];
const R = [v('ra', 'Zboară, zboară, sănioară,', 0, REFREN), v('rb', 'Iarna-i veselă afară!', 0, REFREN)];
// Așază versurile de sus în jos, de la y, la distanța dy.
const aseaza = (lista, y, dy = 60, m) => lista.map((o, i) => ({ ...o, y: y + i * dy, ...(m ? { m } : {}) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi descoperim din ce e construit un cântec: din strofe și din refren.', s: { obiecte: randCuv([['st', 'strofa'], ['ref', 'refrenul']], 150, { m: 34 }).map((o, i) => ({ ...o, bg: i ? REFREN : STROFA })) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un rând dintr-un cântec se numește vers. Câteva versuri puse împreună formează o strofă.', s: { obiecte: [{ k: 'sanie', e: '🛷', m: 90, x: 312, y: 90 }, et('e1', 'Strofa 1', 230, STROFA), ...aseaza(S1, 200)] } },
  { c: 'B', poza: 'arata', t: 'Am scris un cântec nou, Sănioara. Prima lui strofă are două versuri: Iarna albă a venit, dealul tot s-a troienit.', s: { obiecte: [{ k: 'sanie', e: '🛷', m: 90, x: 312, y: 90, lumina: true }, et('e1', 'Strofa 1', 230, STROFA), ...aseaza(S1, 200)] } },
  { c: 'B', q: { text: 'Cum se numește un rând dintr-un cântec?', var: ['vers', 'strofă', 'refren'], corect: 'vers', bine: 'Corect! Un rând este un vers.', rau: 'Un rând dintr-un cântec se numește vers. Mai multe versuri fac o strofă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'După strofă vine refrenul: Zboară, zboară, sănioară, iarna-i veselă afară! Refrenul are culoarea lui, ca să-l recunoști.', s: { obiecte: [et('e1', 'Strofa 1', 110, STROFA), ...aseaza(S1, 80), et('e2', 'Refren', 250, REFREN), ...aseaza(R, 220)] } },
  { c: 'B', poza: 'arata', t: 'Acum a doua strofă: Tragem sania la deal, coborâm ca pe un val. Melodia e aceeași ca la prima strofă, dar cuvintele sunt altele.', s: { obiecte: [et('e1', 'Strofa 2', 110, STROFA), ...aseaza(S2, 80)] } },
  { c: 'C', poza: 'gandeste', t: 'Și după a doua strofă cântăm iar refrenul?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Refrenul se întoarce după fiecare strofă, neschimbat: aceleași cuvinte, aceeași melodie. De aceea îl învățăm cel mai repede.', s: { obiecte: [et('e1', 'Strofa 1', 77, STROFA), ...aseaza(S1, 50, 54, 20), et('e2', 'Refren', 185, REFREN), ...aseaza(R, 158, 54, 20).map((o) => ({ ...o, lumina: true })), et('e3', 'Strofa 2', 293, STROFA), ...aseaza(S2, 266, 54, 20)] } },
  { c: 'B', q: { text: 'Ce se repetă la fel după fiecare strofă?', var: ['refrenul', 'prima strofă', 'titlul'], corect: 'refrenul', bine: 'Corect! Refrenul vine după fiecare strofă, neschimbat.', rau: 'După fiecare strofă se repetă refrenul, cu aceleași cuvinte.' } },
  { c: 'B', q: { text: 'La a doua strofă, ce se schimbă?', var: ['cuvintele', 'melodia', 'nimic'], corect: 'cuvintele', bine: 'Bravo! Melodia strofei rămâne aceeași, cuvintele sunt noi.', rau: 'Strofele au aceeași melodie, dar cuvintele se schimbă.' } },
  { c: 'B', q: { text: 'Cântecul Sănioara are două strofe. De câte ori cântăm refrenul?', var: ['de două ori', 'o dată', 'de cinci ori'], corect: 'de două ori', bine: 'Corect! Câte o dată după fiecare strofă.', rau: 'Refrenul vine după fiecare strofă. Două strofe, deci de două ori.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem împărți cântecul. Un solist cântă strofa, iar toată clasa îi răspunde cu refrenul.', s: { obiecte: rand([['solist', '🎤', 'strofa: solistul'], ['cor', '🧑‍🤝‍🧑', 'refrenul: toți']], 160, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Strofa o cântă unul, iar refrenul îl cântăm toți împreună!' },
  { c: 'B', poza: 'arata', t: 'Așa, fiecare strofă sună altfel, cu altă voce, iar refrenul ne adună pe toți. Putem bate și din palme la refren, ca să se audă că s-a întors.' },
  { c: 'B', q: { text: 'Cine cântă refrenul, când îl împărțim?', var: ['toată clasa', 'doar solistul', 'nimeni'], corect: 'toată clasa', bine: 'Bravo! Refrenul îl cântăm toți.', rau: 'Solistul cântă strofa, iar refrenul îl cântă toată clasa.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: versul e un rând, strofa e un grup de versuri, iar refrenul se repetă la fel după fiecare strofă.', s: { obiecte: [], card: { titlu: '⭐ Strofa și refrenul', randuri: ['Versul: un rând din cântec', 'Strofa: câteva versuri, cu cuvinte noi', 'Refrenul: se repetă la fel după fiecare strofă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Versul e un rând. Strofa e un grup de versuri cu cuvinte noi. Refrenul se repetă la fel după fiecare strofă.' });
  return [
    e('Câteva versuri puse împreună formează...', null, 'o strofă', ['un refren', 'un titlu']),
    e('Refrenul se cântă...', null, 'la fel de fiecare dată', ['mereu cu alte cuvinte', 'o singură dată']),
    e('Strofele unui cântec au de obicei...', null, 'aceeași melodie', ['aceleași cuvinte', 'alt titlu']),
    e('🛷 Zboară, zboară, sănioară vine după fiecare strofă. Este...', 'Versul zboară, zboară, sănioară vine după fiecare strofă. Ce este?', 'refrenul', ['o strofă', 'titlul']),
    e('Un cântec cu trei strofe are refrenul cântat...', null, 'de trei ori', ['o dată', 'de două ori']),
    e('Un rând dintr-un cântec se numește...', null, 'vers', ['refren', 'strofă']),
  ];
}

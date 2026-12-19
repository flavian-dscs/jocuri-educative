// Muzică și mișcare, clasa a III-a: Notele muzicale: cele șapte nume (do, re, mi, fa, sol, la, si), ordinea lor pe scară,
// do de sus și gama Do; „Cântecul notelor” (versuri originale), urcat și coborât, cu mâna; de unde vin numele notelor
// (Guido din Arezzo); notele pe clapele pianului. Profesor: Noti.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-muzica-notele', titlu: 'Notele muzicale: cântecul notelor', icon: '🎼', clasa: 3, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['3-muzica-notele'] };
export const CAPITOLE = ['Pornim', 'Șapte nume', 'Cântecul notelor', 'De unde vin numele', 'Regula'];

const NOTE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
const CULORI = ['#fecaca', '#fed7aa', '#fef08a', '#bbf7d0', '#bae6fd', '#c7d2fe', '#e9d5ff', '#fecaca'];
// Scara notelor: fiecare notă e o treaptă, de jos (stânga) în sus (dreapta). n = câte trepte arătăm.
const scara = (n = 8, lumina = []) => NOTE.slice(0, n).map((w, i) => ({ k: `s${i}`, w, box: true, bg: CULORI[i], m: 26, x: 60 + i * 72, y: 340 - i * 40, ...(lumina.includes(i) ? { lumina: true } : {}) }));
// Notele pe un rând (de la stânga la dreapta), urcând sau, întors, coborând.
const rand8 = (y, invers = false) => (invers ? [...NOTE].reverse() : NOTE).map((w, i) => ({ k: `r${i}`, w, box: true, bg: CULORI[invers ? 7 - i : i], m: 22, x: 48 + i * 75, y }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Până acum am spus sunetelor înalte sau joase. Azi afli că fiecare sunet muzical are un nume, ca un copil din catalog!', s: { obiecte: [{ k: 'note', e: '🎶', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Sunetele au nume? Și cum le cheamă?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt doar șapte nume, iar tu le-ai auzit sigur: do, re, mi, fa, sol, la, si. Se numesc note muzicale.', s: { obiecte: randCuv(NOTE.slice(0, 7).map((w, i) => [`s${i}`, w]), 170, { m: 30 }).map((o, i) => ({ ...o, bg: CULORI[i] })) } },
  { c: 'B', poza: 'arata', t: 'Notele stau în ordine, ca treptele unei scări. Do este jos, apoi fiecare notă urcă o treaptă: re, mi, fa, sol, la, si.', s: { obiecte: scara(7) } },
  { c: 'B', q: { text: 'Urcăm pe scară. Ce notă vine după mi?', var: ['fa', 're', 'sol'], corect: 'fa', bine: 'Corect! Do, re, mi, fa.', rau: 'Urcăm treaptă cu treaptă: do, re, mi, apoi fa.' } },
  { c: 'C', poza: 'gandeste', t: 'Și după si ce vine? Se termină scara?' },
  { c: 'B', poza: 'arata', t: 'După si vine iar do, dar mai sus! Este aceeași notă, doar mai înaltă. Îi spunem do de sus. Scara de la do la do de sus se numește gama Do.', s: { obiecte: [...scara(8, [0, 7]), { k: 'gama', w: 'gama Do', box: true, bg: '#fde68a', m: 24, x: 150, y: 90 }] } },
  { c: 'B', q: { text: 'Câte nume diferite au notele muzicale?', var: ['șapte', 'opt', 'zece'], corect: 'șapte', bine: 'Corect! Do de sus are același nume ca do de jos, așa că sunt șapte nume.', rau: 'Numele sunt do, re, mi, fa, sol, la, si. Do de sus se repetă, deci sunt șapte nume.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Am compus un cântec ca să ținem minte notele. Prima strofă urcă pe scară: Do, re, mi, fa, sol, la, si, do, scara sună, urcă sus!', s: { obiecte: rand8(330), creta: ['Do, re, mi, fa, sol, la, si, do,', 'Scara sună, urcă sus!'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'A doua strofă coboară și citește notele de sus în jos: Do, si, la, sol, fa, mi, re, do, am coborât și am ajuns!', s: { obiecte: rand8(330, true), creta: ['Do, si, la, sol, fa, mi, re, do,', 'Am coborât și-am ajuns!'], cretaY: 70 } },
  { c: 'C', poza: 'bucuros', t: 'La urcare, vocea mea urcă. La coborâre, coboară odată cu notele!' },
  { c: 'B', q: { text: 'Coborâm pe scară. Ce notă vine după sol?', var: ['fa', 'la', 'do'], corect: 'fa', bine: 'Bravo! Coborând: la, sol, fa.', rau: 'Când coborâm, mergem înapoi: la, sol, apoi fa.' }, s: { creta: [], obiecte: scara(8, [4]) } },
  { c: 'B', poza: 'arata', t: 'Cântăm notele și cu mâna. La do ținem mâna jos, lângă genunchi, și o ridicăm câte puțin la fiecare notă. La do de sus, mâna ajunge deasupra capului.', s: { obiecte: [...scara(8), { k: 'mana', e: '✋', m: 70, x: 540, y: 300 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Numele notelor le-a ales, acum aproape o mie de ani, un călugăr italian pe nume Guido din Arezzo. Le-a luat din primele silabe ale versurilor unui cântec vechi, ca să-i ajute pe cântăreți să le țină minte.', s: { obiecte: [{ k: 'carte', e: '📜', m: 110, x: 312, y: 150 }, { k: 'it', w: 'Guido din Arezzo', box: true, m: 26, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Mai târziu s-a adăugat nota si, iar prima notă și-a schimbat numele în do, pentru că se cântă mai ușor. Așa au ajuns la noi cele șapte note.' },
  { c: 'B', q: { text: 'Cine a dat nume notelor, acum aproape o mie de ani?', var: ['un călugăr italian', 'un pianist român', 'un copil'], corect: 'un călugăr italian', bine: 'Corect! Guido din Arezzo, un călugăr italian.', rau: 'Numele notelor le-a ales un călugăr italian, Guido din Arezzo.' } },
  { c: 'B', poza: 'arata', t: 'Pe pian, notele se găsesc ușor. Clapele negre sunt așezate în grupe de câte două și de câte trei. Do este clapa albă aflată chiar în stânga celor două clape negre.', s: { obiecte: [{ k: 'pian', e: '🎹', m: 130, x: 312, y: 150 }, { k: 'do', w: 'do: în stânga celor două clape negre', box: true, bg: '#fecaca', m: 22, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Pe pian, spre dreapta lui do, ce notă urmează?', var: ['re', 'si', 'sol'], corect: 're', bine: 'Bravo! Spre dreapta, notele urcă: do, re, mi.', rau: 'Pe pian, spre dreapta sunetele urcă, la fel ca pe scară: după do vine re.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sunt șapte note, le urcăm și le coborâm în ordine, iar după si vine iar do, mai sus.', s: { obiecte: [], card: { titlu: '⭐ Notele muzicale', randuri: ['Șapte note: do, re, mi, fa, sol, la, si', 'Urcăm: do, re, mi. Coborâm: do, si, la', 'După si vine iar do, mai sus', 'De la do la do de sus: gama Do'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Notele urcă așa: do, re, mi, fa, sol, la, si, apoi do de sus. Coborând, le spunem invers.' });
  return [
    e('Urcăm pe scară. Ce notă vine după re?', null, 'mi', ['fa', 'do']),
    e('Urcăm pe scară. Ce notă vine înainte de la?', null, 'sol', ['si', 'fa']),
    e('Câte trepte are gama Do, de la do la do de sus?', null, 'opt', ['șapte', 'cinci']),
    e('După si, când urcăm, vine...', null, 'do de sus', ['la', 're']),
    e('Coborâm: do, si, la. Ce notă urmează?', null, 'sol', ['si', 'do']),
    e('Pe pian, do este o clapă...', null, 'albă', ['neagră', 'roșie']),
  ];
}

// Muzică și mișcare, clasa I: Improvizăm împreună: ecoul ritmic, întrebare și răspuns, mici melodii pe două sunete. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-improvizam', titlu: 'Improvizăm împreună', icon: '🎶', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-improvizam'] };
export const CAPITOLE = ['Pornim', 'Ecoul', 'Întrebare și răspuns', 'Melodia noastră', 'Regula'];

const RITM = randCuv([['r1', 'TA'], ['r2', 'TA'], ['r3', 'TI-TI'], ['r4', 'TA']], 230);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi improvizăm, adică inventăm pe loc ritmuri și mici melodii.', s: { obiecte: rand([['palme', '👏'], ['toba', '🥁'], ['nota', '🎵']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Adică inventăm fără să învățăm dinainte?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dar mai întâi ascultăm bătaia egală a cântecului. Ea merge mereu la fel, ca un ceas: tic, tac, tic, tac.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 110, m: 100 }, ...randCuv([['b1', 'TIC'], ['b2', 'TAC'], ['b3', 'TIC'], ['b4', 'TAC']], 260)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul joc se numește Ecoul. Eu bat un ritm scurt, iar tu îl repeți exact la fel, ca ecoul din munți.', s: { obiecte: [{ k: 'munte', e: '⛰️', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă: ta, ta, ti-ti, ta. Ta e un sunet pe o bătaie. Ti-ti sunt două sunete repezi pe o singură bătaie. Acum încearcă tu!', s: { obiecte: [{ k: 'munte', e: '⛰️', x: 312, y: 90, m: 80 }, ...RITM] } },
  { c: 'C', poza: 'bucuros', t: 'Ta, ta, ti-ti, ta! Am bătut la fel!' },
  { c: 'B', q: { text: 'Cum sună ti-ti?', var: ['două sunete repezi', 'un sunet lung', 'o pauză'], corect: 'două sunete repezi', bine: 'Corect! Ti-ti: două sunete repezi pe o bătaie.', rau: 'Ti-ti înseamnă două sunete repezi, puse pe o singură bătaie.' } },
  { c: 'B', q: { text: 'Ce face ecoul?', var: ['repetă la fel', 'tace', 'schimbă tot'], corect: 'repetă la fel', bine: 'Bravo! Ecoul repetă exact ce aude.', rau: 'Ecoul repetă exact la fel ce aude.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea joc: întrebare și răspuns. Eu bat o întrebare de patru bătăi. Tu inventezi un răspuns tot de patru bătăi, dar altfel.', s: { obiecte: [{ k: 'iq', w: 'Întrebare:', m: 26, x: 312, y: 70 }, ...randCuv([['r1', 'TA'], ['r2', 'TA'], ['r3', 'TI-TI'], ['r4', 'TA']], 130), { k: 'ir', w: 'Răspuns:', m: 26, x: 312, y: 220 }, ...randCuv([['a1', '?'], ['a2', '?'], ['a3', '?'], ['a4', '?']], 290)] } },
  { c: 'B', poza: 'arata', t: 'De exemplu, poți răspunde așa: ti-ti, ti-ti, ta, ta. E un ritm nou, inventat chiar acum!', s: { obiecte: [{ k: 'iq', w: 'Întrebare:', m: 26, x: 312, y: 70 }, ...randCuv([['r1', 'TA'], ['r2', 'TA'], ['r3', 'TI-TI'], ['r4', 'TA']], 130), { k: 'ir', w: 'Răspuns:', m: 26, x: 312, y: 220 }, ...randCuv([['a1', 'TI-TI'], ['a2', 'TI-TI'], ['a3', 'TA'], ['a4', 'TA']], 290, { bg: '#bbf7d0', lumina: true })] } },
  { c: 'B', q: { text: 'La jocul întrebare și răspuns, răspunsul este...', var: ['un ritm nou', 'același ritm', 'o tăcere lungă'], corect: 'un ritm nou', bine: 'Corect! La ecou copiem, la răspuns inventăm.', rau: 'Răspunsul e un ritm nou, inventat de noi, tot de patru bătăi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum improvizăm o mică melodie, cu doar două sunete: unul mai sus și unul mai jos, ca la cuc. Cu-cu!', s: { obiecte: [{ k: 'cuc', e: '🐦', x: 140, y: 200, m: 100 }, { k: 'sus', w: 'SUS', box: true, bg: '#fde68a', m: 30, x: 360, y: 110 }, { k: 'jos', w: 'JOS', box: true, bg: '#bfdbfe', m: 30, x: 480, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Cântă-ți numele pe aceste două sunete: o silabă sus, una jos. Sau inventează altfel: sus, sus, jos! Așa se naște o melodie.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am cântat bu-nă zi-ua: o silabă sus, una jos!' },
  { c: 'B', q: { text: 'Câte sunete am folosit în melodia ca la cuc?', var: ['două', 'zece', 'niciunul'], corect: 'două', bine: 'Bravo! Cu două sunete putem inventa multe melodii.', rau: 'Am folosit două sunete: unul sus și unul jos.' } },
  { c: 'B', poza: 'arata', t: 'În grup improvizăm pe rând. Un copil inventează un ritm scurt, iar ceilalți țin bătaia egală, fără să se oprească.', s: { obiecte: rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧑']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Când improvizăm în grup, ce facem?', var: ['ne ascultăm pe rând', 'strigăm toți odată', 'ne oprim mereu'], corect: 'ne ascultăm pe rând', bine: 'Corect! Fiecare are rândul lui, iar bătaia merge mai departe.', rau: 'În grup ne ascultăm și inventăm pe rând.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: a improviza înseamnă a inventa pe loc, păstrând bătaia egală și ascultându-i pe ceilalți.', s: { obiecte: [], card: { titlu: '⭐ Improvizăm', randuri: ['Ecoul: repet la fel', 'Întrebare și răspuns: inventez', 'Păstrez bătaia egală'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A improviza înseamnă a inventa pe loc. La ecou repetăm la fel, la răspuns inventăm altceva, dar păstrăm bătaia egală.' });
  return [
    e('A improviza înseamnă...', null, 'a inventa pe loc', ['a citi o carte', 'a tăcea']),
    e('La jocul Ecoul, repetăm ritmul...', null, 'la fel', ['pe dos', 'mâine']),
    e('⛰️ Ce face ecoul din munți?', 'Ce face ecoul din munți?', 'repetă ce strigăm', ['cântă altceva', 'doarme']),
    e('TI-TI înseamnă...', 'Ce înseamnă ti-ti?', 'două sunete repezi', ['un sunet lung', 'o pauză']),
    e('⏰ Bătaia egală a cântecului e ca...', 'Bătaia egală a cântecului e ca ce?', 'un ceas', ['un fulger', 'o pauză']),
    e('Când improvizăm în grup, ne...', null, 'ascultăm pe rând', ['certăm', 'acoperim urechile']),
  ];
}

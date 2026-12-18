// Muzică și mișcare, clasa I: Bătem ritmul cântecului: o bătaie pe silabă (ritmul versului) și bătaia egală, apoi amândouă, pe grupe. Profesor: Noti.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-batem-ritmul', titlu: 'Bătem ritmul cântecului', icon: '👏', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-batem-ritmul'] };
export const CAPITOLE = ['Pornim', 'Ritmul versului', 'Bătaia egală', 'Împreună', 'Regula'];

const MELC = randCuv([['s1', 'Melc,'], ['s2', 'melc,'], ['s3', 'co'], ['s4', 'do'], ['s5', 'belc!']], 230, { l: '👏' });
const PLOAIE = [...randCuv([['p1', 'Ploa'], ['p2', 'ia'], ['p3', 'ba'], ['p4', 'te-n'], ['p5', 'geam']], 130, { m: 26, l: '👏' }), ...randCuv([['t1', 'tro'], ['t2', 'pa'], ['t3', 'tro'], ['t4', 'pa'], ['t5', 'tam!']], 290, { m: 26, l: '👏' })];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi batem din palme ritmul unui cântec, ca să-l simțim în tot corpul.' },
  { c: 'C', poza: 'gandeste', t: 'Bat din palme la fiecare cuvânt?' },
  { c: 'B', poza: 'bucuros', t: 'Aproape! Batem la fiecare silabă. Așa aflăm ritmul versului.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă un vers din cântecul vechi al copiilor: Melc, melc, co-do-belc! Batem o dată pe fiecare silabă.', s: { obiecte: [{ k: 'melc', e: '🐌', x: 312, y: 90, m: 90 }, ...MELC] } },
  { c: 'B', q: { text: 'Câte bătăi din palme are versul „Melc, melc, codobelc”?', rostit: 'Câte bătăi din palme are versul: Melc, melc, codobelc?', var: ['cinci', 'trei', 'patru'], corect: 'cinci', bine: 'Corect! Melc, melc, co-do-belc: cinci bătăi.', rau: 'Numărăm silabele: melc, melc, co-do-belc. Sunt cinci bătăi.' } },
  { c: 'B', poza: 'arata', t: 'Acum un vers nou, inventat de noi: Ploaia bate-n geam, tropa, tropa, tam! Batem pe silabe: ploa-ia ba-te-n geam, tro-pa tro-pa tam!', s: { obiecte: PLOAIE } },
  { c: 'C', poza: 'bucuros', t: 'Cinci bătăi și încă cinci! Cele două versuri se potrivesc!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mai e un fel de a bate: bătaia egală. Batem rar și mereu la fel, ca pașii pe drum sau ca ceasul: tic, tac, tic, tac.', s: { obiecte: [{ k: 'ceas', e: '⏰', x: 312, y: 110, m: 100 }, ...randCuv([['b1', 'tic'], ['b2', 'tac'], ['b3', 'tic'], ['b4', 'tac']], 270)] } },
  { c: 'B', poza: 'arata', t: 'Bătaia egală nu se grăbește și nu se oprește, chiar dacă silabele aleargă. Ea e ca inima cântecului.', s: { obiecte: [{ k: 'ceas', e: '❤️', x: 312, y: 170, m: 120 }] } },
  { c: 'B', q: { text: 'Cum este bătaia egală?', var: ['rară, mereu la fel', 'când repede, când rar', 'doar la final'], corect: 'rară, mereu la fel', bine: 'Bravo! Ca tic-tacul ceasului.', rau: 'Bătaia egală e rară și mereu la fel, ca ceasul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum împreună! O grupă bate ușor pe genunchi bătaia egală. Cealaltă grupă bate din palme ritmul versului. Apoi schimbăm.', s: { obiecte: [{ k: 'g1', w: 'Grupa 1: genunchi, bătaia egală', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 130 }, { k: 'g2', w: 'Grupa 2: palme, ritmul versului', box: true, bg: '#fde68a', m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să nu ne încurcăm, pornim toți la semnal și ne ascultăm unii pe alții. Cine se pierde intră din nou la bătaia următoare.' },
  { c: 'B', q: { text: 'Când batem ritmul versului, batem la fiecare...', var: ['silabă', 'propoziție', 'pauză'], corect: 'silabă', bine: 'Corect! O bătaie pentru fiecare silabă.', rau: 'Ritmul versului îl batem pe silabe: o bătaie pe silabă.' } },
  { c: 'B', q: { text: 'Câte bătăi din palme are versul „Bate vântul”?', rostit: 'Câte bătăi din palme are versul: Bate vântul?', var: ['patru', 'două', 'trei'], corect: 'patru', bine: 'Bravo! Ba-te vân-tul: patru bătăi.', rau: 'Ba-te vân-tul are patru silabe, deci patru bătăi.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ritmul versului îl batem pe silabe, iar bătaia egală e rară și mereu la fel, ca ceasul.', s: { obiecte: [], card: { titlu: '⭐ Bătem ritmul', randuri: ['Ritmul versului: o bătaie pe silabă', 'Bătaia egală: rară, ca ceasul', 'Pornim la semnal, ne ascultăm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ritmul versului: o bătaie pe fiecare silabă. Bătaia egală: rară și mereu la fel, ca tic-tacul ceasului.' });
  return [
    e('La ritmul versului batem o dată pe fiecare...', null, 'silabă', ['literă', 'propoziție']),
    e('Câte bătăi din palme are cuvântul fluture?', null, 'trei', ['două', 'patru']),
    e('Bătaia egală seamănă cu...', null, 'tic-tacul ceasului', ['un strigăt', 'o pauză lungă']),
    e('Când silabele aleargă, bătaia egală...', null, 'rămâne la fel', ['se grăbește', 'se oprește']),
    e('Câte bătăi din palme are versul „Soarele răsare”?', 'Câte bătăi din palme are versul: Soarele răsare?', 'șase', ['patru', 'cinci']),
    e('Ca să batem ritmul împreună, pornim...', null, 'la semnal', ['fiecare când vrea', 'după final']),
  ];
}

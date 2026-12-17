// Comunicare în limba română, clasa I: Cuvinte cu sens opus (fără terminologie) – perechi citite în
// propoziții, completarea propozițiilor, cuvinte opuse formate cu „ne” în față. Profesor: Bipo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-sens-opus', titlu: 'Cuvinte cu înțeles opus', icon: '🔄', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-sens-opus'] };
export const CAPITOLE = ['Pornim', 'Perechi pe dos', 'Cu ne în față', 'Încearcă tu', 'Regula'];

// două desene față în față, fiecare cu propoziția lui dedesubt
const opuse = (k, [e1, p1], [e2, p2]) => [
  { k: `${k}1`, e: e1, x: 165, y: 105, m: 100 }, { k: `${k}2`, e: e2, x: 459, y: 105, m: 100 },
  { k: `${k}p1`, w: p1, box: true, m: 24, x: 165, y: 250 }, { k: `${k}p2`, w: p2, box: true, bg: '#fde68a', m: 24, x: 459, y: 250 },
];
const pereche = (k, a, b, y) => randCuv([[`${k}a`, a], [`${k}b`, b]], y, { m: 26 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim propoziții cu cuvinte care spun exact pe dos.' },
  { c: 'C', poza: 'bucuros', t: 'Ca mare și mic? Sau zi și noapte?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Citește: Coșul meu este plin. Coșul tău este gol. Plin și gol au înțeles opus.', s: { obiecte: opuse('p', ['🧺🍎', 'Coșul meu e plin.'], ['🧺', 'Coșul tău e gol.']) } },
  { c: 'B', poza: 'arata', t: 'Încă o pereche: Copilul urcă pe tobogan. Apoi coboară pe tobogan. A urca și a coborî spun pe dos.', s: { obiecte: opuse('u', ['🧒⬆️', 'Copilul urcă.'], ['🧒⬇️', 'Copilul coboară.']) } },
  { c: 'B', q: { text: 'Creionul roșu e lung. Creionul verde e…', rostit: 'Creionul roșu este lung. Creionul verde este…?', var: ['scurt', 'lung', 'nou'], corect: 'scurt', bine: 'Bravo! Lung și scurt au înțeles opus.', rau: 'Pe dos de lung este scurt.' }, s: { obiecte: opuse('c', ['✏️', 'Creionul roșu e lung.'], ['✏️', 'Creionul verde e …']) } },
  { c: 'B', q: { text: 'Ghiozdanul e greu. Penarul e…', rostit: 'Ghiozdanul este greu. Penarul este…?', var: ['ușor', 'greu', 'mare'], corect: 'ușor', bine: 'Corect! Greu și ușor spun pe dos.', rau: 'Pe dos de greu este ușor.' }, s: { obiecte: opuse('g', ['🎒', 'Ghiozdanul e greu.'], ['✏️', 'Penarul e …']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un secret. Unele cuvinte își schimbă înțelesul pe dos dacă le punem în față bucățica ne. Atent devine neatent.', s: { obiecte: [{ k: 'n1', w: 'atent', box: true, m: 34, x: 150, y: 150 }, { k: 'ne', w: 'ne', box: true, bg: '#fde68a', m: 34, x: 312, y: 150, lumina: true }, { k: 'n2', w: 'neatent', box: true, bg: '#bbf7d0', m: 34, x: 474, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'La fel: plăcut și neplăcut, cuminte și necuminte, ascultător și neascultător.', s: { obiecte: [...pereche('a', 'plăcut', 'neplăcut', 90), ...pereche('b', 'cuminte', 'necuminte', 180), ...pereche('c', 'ascultător', 'neascultător', 270)] } },
  { c: 'B', q: { text: 'Ce cuvânt spune pe dos de „fericit”?', rostit: 'Ce cuvânt spune pe dos de fericit?', var: ['nefericit', 'vesel', 'bucuros'], corect: 'nefericit', bine: 'Bravo! Punem ne în față: nefericit.', rau: 'Punem ne în față și obținem nefericit.' }, s: { obiecte: [{ k: 'fe', e: '😊', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe dos de mare nu pot spune nemare!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! Nu merge la toate cuvintele. Pe dos de mare spunem mic.' },
  { cap: 3, c: 'B', q: { text: 'Ușa clasei este deschisă. Pe dos este…', rostit: 'Ușa clasei este deschisă. Ce cuvânt spune pe dos?', var: ['închisă', 'nouă', 'largă'], corect: 'închisă', bine: 'Corect! Deschisă și închisă spun pe dos.', rau: 'Pe dos de deschisă este închisă.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Am ajuns devreme la școală. Pe dos este…', rostit: 'Am ajuns devreme la școală. Ce cuvânt spune pe dos de devreme?', var: ['târziu', 'repede', 'azi'], corect: 'târziu', bine: 'Perfect! Devreme și târziu spun pe dos.', rau: 'Pe dos de devreme este târziu.' }, s: { obiecte: [{ k: 'sc', e: '🏫', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Pe dos de „vechi” este…', rostit: 'Ce cuvânt spune pe dos de vechi?', var: ['nou', 'bătrân', 'rupt'], corect: 'nou', bine: 'Bravo! Vechi și nou au înțeles opus.', rau: 'Pe dos de vechi este nou.' }, s: { obiecte: [{ k: 'ca', e: '📚', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: unele cuvinte au înțeles opus. Uneori îl găsim punând ne în față.', s: { obiecte: [], card: { titlu: '⭐ Înțeles opus', randuri: ['plin – gol · lung – scurt · greu – ușor', 'a urca – a coborî · devreme – târziu', 'atent – neatent · plăcut – neplăcut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (cuv, corect, alte) => ({ q: `Pe dos de „${cuv}”?`, rostit: `Ce cuvânt spune pe dos de ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care spune exact invers.' });
  return [
    e('plin', 'gol', ['mare', 'curat']),
    e('lung', 'scurt', ['înalt', 'subțire']),
    e('a urca', 'a coborî', ['a sări', 'a merge']),
    e('greu', 'ușor', ['mare', 'tare']),
    e('atent', 'neatent', ['liniștit', 'harnic']),
    e('devreme', 'târziu', ['acum', 'mâine']),
  ];
}

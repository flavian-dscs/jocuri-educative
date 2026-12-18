// Muzică și mișcare, clasa a II-a: Sunet lung și sunete scurte arătate cu jetoane: linia lungă (ta), două linii scurte (ti-ti); citim și așezăm ritmuri. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-jetoane', titlu: 'Ritmul pe jetoane: ta și ti-ti', icon: '🎴', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['2-muzica-lung-scurt-jetoane'] };
export const CAPITOLE = ['Pornim', 'Jetoanele', 'Citim jetoane', 'Cuvinte pe jetoane', 'Regula'];

// Un jeton: 'ta' = o linie lungă, 'ti' = două linii scurte. Sub el, eticheta (silaba sau citirea).
const JET = { ta: { w: '━━━━', bg: '#bfdbfe' }, ti: { w: '━━  ━━', bg: '#fde68a' } };
const jet = (k, tip, x, y, l) => ({ k, ...JET[tip], box: true, m: 30, x, y, l: l ?? (tip === 'ta' ? 'ta' : 'ti-ti') });
const sir = (tipuri, y = 170, etichete = [], pref = 'j') => tipuri.map((t, i) => jet(`${pref}${i}`, t, Math.round((624 * (i + 1)) / (tipuri.length + 1)), y, etichete[i]));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. În clasa întâi ai desenat sunetul lung cu o linie și pe cel scurt cu un punct. Azi lucrăm cu jetoane: cartonașe pe care le așezăm pe tablă, ca să citim și să scriem ritmuri.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Jetonul cu o linie lungă arată un sunet mai lung. Îl citim ta. El ține o bătaie întreagă, ca un pas obișnuit.', s: { obiecte: [jet('a', 'ta', 312, 170)] } },
  { c: 'B', poza: 'arata', t: 'Jetonul cu două linii scurte arată două sunete scurte, repezi. Le citim ti-ti. Amândouă încap într-o singură bătaie.', s: { obiecte: [jet('a', 'ta', 200, 170), jet('b', 'ti', 424, 170)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci ti-ti durează cât un singur ta?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pe ta faci un pas obișnuit. Pe ti-ti faci doi pași mărunți, în același timp cât un pas mare.', s: { obiecte: [jet('a', 'ta', 200, 130), jet('b', 'ti', 424, 130), { k: 'p1', e: '👣', x: 200, y: 280, m: 60 }, { k: 'p2', e: '👣👣', x: 424, y: 280, m: 44 }] } },
  { c: 'B', q: { text: 'Jetonul cu două linii scurte se citește...', var: ['ti-ti', 'ta', 'pauză'], corect: 'ti-ti', bine: 'Corect! Două sunete scurte, pe o singură bătaie.', rau: 'Două linii scurte se citesc ti-ti: două sunete repezi.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Am așezat patru jetoane: ta, ta, ti-ti, ta. Le citim de la stânga la dreapta și batem din palme. Sună exact ca melc, melc, co-do-belc!', s: { obiecte: sir(['ta', 'ta', 'ti', 'ta'], 170, ['Melc,', 'melc,', 'co-do', 'belc!']) } },
  { c: 'B', q: { text: 'Cum citim jetoanele de pe tablă?', rostit: 'Jetoanele sunt: linie lungă, două linii scurte, linie lungă, linie lungă. Cum citim?', var: ['ta, ti-ti, ta, ta', 'ti-ti, ta, ta, ta', 'ta, ta, ta, ta'], corect: 'ta, ti-ti, ta, ta', bine: 'Bravo! Ai citit jetoanele în ordine.', rau: 'Linia lungă e ta, cele două linii scurte sunt ti-ti: ta, ti-ti, ta, ta.' }, s: { obiecte: sir(['ta', 'ti', 'ta', 'ta'], 170, ['?', '?', '?', '?']) } },
  { c: 'B', q: { text: 'Câte bătăi au jetoanele ta, ti-ti, ta?', var: ['trei', 'patru', 'două'], corect: 'trei', bine: 'Corect! Ti-ti are două sunete, dar o singură bătaie.', rau: 'Fiecare jeton ține o bătaie, chiar și ti-ti. Sunt trei jetoane, deci trei bătăi.' }, s: { obiecte: sir(['ta', 'ti', 'ta'], 170) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem așeza și cuvinte pe jetoane. Un cuvânt scurt, ca mac, rostit rar, merge pe ta. Un cuvânt de două silabe rostit repede, ca ra-ță, merge pe ti-ti.', s: { obiecte: [jet('a', 'ta', 200, 150, 'mac'), jet('b', 'ti', 424, 150, 'ra-ță'), { k: 'rata', e: '🦆', x: 312, y: 300, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Acum un vers întreg: ra-ță, ra-ță, mac, mac! Întâi două jetoane cu linii scurte, apoi două cu linie lungă.', s: { obiecte: [...sir(['ti', 'ti', 'ta', 'ta'], 170, ['Ra-ță,', 'ra-ță,', 'mac,', 'mac!']), { k: 'rata', e: '🦆', x: 312, y: 320, m: 60 }] } },
  { c: 'B', q: { text: 'Ce jetoane are versul „Pisi, pisi, miau, miau”?', rostit: 'Ce jetoane are versul: Pisi, pisi, miau, miau?', var: ['ti-ti, ti-ti, ta, ta', 'ta, ta, ti-ti, ti-ti', 'ta, ta, ta, ta'], corect: 'ti-ti, ti-ti, ta, ta', bine: 'Bravo! Pi-si e repede, iar miau ține o bătaie întreagă.', rau: 'Pi-si, pi-si sunt câte două sunete repezi, adică ti-ti, iar miau, miau sunt ta, ta.' }, s: { obiecte: [{ k: 'rata', e: '🐱', x: 312, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să așez și eu jetoane pentru un vers inventat?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Bate versul din palme, alege jetoanele potrivite și așază-le pe bancă. Apoi un coleg citește ritmul tău cu ta și ti-ti.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: linia lungă se citește ta, două linii scurte se citesc ti-ti. Fiecare jeton ține o bătaie.', s: { obiecte: [], card: { titlu: '⭐ Ta și ti-ti', randuri: ['Linia lungă: ta, un sunet pe o bătaie', 'Două linii scurte: ti-ti, două sunete pe o bătaie', 'Citim jetoanele de la stânga la dreapta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Jetonul cu o linie lungă se citește ta. Jetonul cu două linii scurte se citește ti-ti. Fiecare jeton ține o singură bătaie.' });
  return [
    e('Jetonul cu o linie lungă se citește...', null, 'ta', ['ti-ti', 'pauză']),
    e('Ti-ti înseamnă...', null, 'două sunete repezi', ['un sunet lung', 'liniște']),
    e('Câte bătăi ține jetonul ti-ti?', null, 'una', ['două', 'trei']),
    e('Cum citim versul „Melc, melc, codobelc”?', 'Cum citim cu jetoane versul: Melc, melc, codobelc?', 'ta, ta, ti-ti, ta', ['ti-ti, ta, ta, ta', 'ta, ta, ta, ta']),
    e('Câte bătăi au jetoanele ti-ti, ti-ti, ta, ta?', null, 'patru', ['șase', 'două']),
    e('Jetoanele le citim...', null, 'de la stânga la dreapta', ['de la dreapta la stânga', 'de jos în sus']),
  ];
}

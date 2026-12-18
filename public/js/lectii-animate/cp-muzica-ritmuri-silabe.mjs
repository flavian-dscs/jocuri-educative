// Muzică și mișcare, clasa pregătitoare: Inventăm ritmuri din silabe. Profesor: Noti.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-ritmuri-silabe', titlu: 'Ritmuri din silabe', icon: '🔤', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-ritmuri-din-silabe'] };
export const CAPITOLE = ['Pornim', 'Batem silabele', 'Inventăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Cuvintele au ritm! Când le spunem pe silabe și batem din palme, facem muzică.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvântul mă-ră are două silabe: două bătăi din palme. Mă-ră!', s: { obiecte: randCuv([['m', 'MĂ - RĂ  👏 👏']], 150) } },
  { c: 'B', poza: 'arata', t: 'Ur-su-leț are trei silabe: trei bătăi. Ur-su-leț!', s: { obiecte: randCuv([['u', 'UR - SU - LEȚ  👏 👏 👏']], 150) } },
  { c: 'B', q: { text: 'Câte bătăi din palme are cuvântul pi-si-că?', var: ['trei', 'una', 'cinci'], corect: 'trei', bine: 'Corect! Pi-si-că: trei bătăi.', rau: 'Pi-si-că are trei silabe, deci trei bătăi.' } },
  { c: 'C', poza: 'bucuros', t: 'Și numele meu are ritm! Îl bat din palme!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum inventăm un ritm din cuvinte: mă-ră, pa-ră, pru-nă! Batem și spunem, din nou și din nou.', s: { obiecte: randCuv([['a', 'mă-ră'], ['b', 'pa-ră'], ['c', 'pru-nă']], 150) } },
  { c: 'B', poza: 'arata', t: 'Putem schimba vocea: tare, apoi încet. Sau repede, apoi rar. Fiecare ritm inventat e al nostru!' },
  { c: 'B', q: { text: 'Câte bătăi are cuvântul soa-re?', var: ['două', 'trei', 'patru'], corect: 'două', bine: 'Bravo! Soa-re: două bătăi.', rau: 'Soa-re are două silabe: două bătăi.' } },
  { c: 'B', q: { text: 'Care cuvânt are o singură bătaie?', var: ['pâine', 'pom', 'floare'], corect: 'pom', bine: 'Corect! Pom are o singură silabă.', rau: 'Pom are o singură silabă, deci o bătaie.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: câte silabe, atâtea bătăi din palme. Din cuvinte inventăm ritmuri!', s: { obiecte: [], card: { titlu: '⭐ Ritmuri din silabe', randuri: ['O silabă: o bătaie', 'Mă-ră: două bătăi', 'Inventez ritmuri din cuvinte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spunem cuvântul pe silabe și batem din palme la fiecare silabă.' });
  return [
    e('Câte bătăi are ca-să?', 'Câte bătăi are cuvântul ca-să?', 'două', ['una', 'trei']),
    e('Câte bătăi are bi-ci-cle-tă?', 'Câte bătăi are cuvântul bi-ci-cle-tă?', 'patru', ['două', 'trei']),
    e('Câte bătăi are cal?', 'Câte bătăi are cuvântul cal?', 'una', ['două', 'trei']),
    e('Câte bătăi are ba-lo-ne?', 'Câte bătăi are cuvântul ba-lo-ne?', 'trei', ['una', 'cinci']),
    e('La fiecare silabă batem...', null, 'o dată din palme', ['de zece ori', 'deloc']),
  ];
}

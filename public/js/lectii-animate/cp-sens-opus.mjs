// Comunicare în limba română, clasa pregătitoare: Cuvinte cu sens opus (oral, fără terminologie). Profesor: Bipo.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sens-opus', titlu: 'Cuvinte care spun pe dos', icon: '🔄', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-sens-opus'] };
export const CAPITOLE = ['Pornim', 'Pe dos', 'Încearcă tu', 'Regula'];

// două desene față în față, cu cuvintele lor
const opuse = (k, [e1, w1], [e2, w2]) => [
  { k: `${k}1`, e: e1, x: 190, y: 120, m: 120 }, { k: `${k}2`, e: e2, x: 434, y: 120, m: 120 },
  ...randCuv([[`${k}w1`, w1], [`${k}w2`, w2]], 270).map((o, i) => ({ ...o, x: i ? 434 : 190 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne jucăm de-a pe dos: căutăm cuvinte care spun exact invers.' },
  { c: 'C', poza: 'bucuros', t: 'Ca atunci când spun da, și fratele meu spune nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Uite: elefantul este mare, șoricelul este mic. Mare și mic spun pe dos.', s: { obiecte: opuse('m', ['🐘', 'mare'], ['🐭', 'mic']) } },
  { c: 'B', poza: 'arata', t: 'Ziua este lumină, iar noaptea este întuneric. Zi și noapte spun pe dos.', s: { obiecte: opuse('z', ['☀️', 'zi'], ['🌙', 'noapte']) } },
  { c: 'B', q: { text: 'Înghețata este rece. Ceaiul este…', rostit: 'Înghețata este rece. Ceaiul este…?', var: ['cald', 'rece', 'dulce'], corect: 'cald', bine: 'Bravo! Rece și cald spun pe dos.', rau: 'Pe dos de rece este cald.' }, s: { obiecte: opuse('r', ['🍦', 'rece'], ['🍵', '?']) } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Știu și eu: sus și jos! Pasărea zboară sus, viermele stă jos!', s: { obiecte: opuse('s', ['🐦', 'sus'], ['🪱', 'jos']) } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Sus și jos spun pe dos.' },
  { c: 'B', q: { text: 'Ușa este deschisă. Pe dos este…', rostit: 'Ușa este deschisă. Ce cuvânt spune pe dos?', var: ['închisă', 'mare', 'nouă'], corect: 'închisă', bine: 'Corect! Deschisă și închisă spun pe dos.', rau: 'Pe dos de deschisă este închisă.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: 'Copilul este vesel. Pe dos este…', rostit: 'Copilul este vesel. Ce cuvânt spune pe dos?', var: ['trist', 'bucuros', 'mic'], corect: 'trist', bine: 'Perfect! Vesel și trist spun pe dos.', rau: 'Pe dos de vesel este trist.' }, s: { obiecte: opuse('v', ['😀', 'vesel'], ['😢', '?']) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: unele cuvinte spun exact pe dos.', s: { obiecte: [], card: { titlu: '⭐ Pe dos', randuri: ['mare – mic', 'zi – noapte', 'rece – cald · sus – jos'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care spune exact invers.' });
  return [
    e('Pe dos de „mare”?', 'Ce spune pe dos de mare?', 'mic', ['înalt', 'gras']),
    e('Pe dos de „zi”?', 'Ce spune pe dos de zi?', 'noapte', ['dimineață', 'soare']),
    e('Pe dos de „sus”?', 'Ce spune pe dos de sus?', 'jos', ['aici', 'departe']),
    e('Pe dos de „cald”?', 'Ce spune pe dos de cald?', 'rece', ['fierbinte', 'dulce']),
    e('Pe dos de „vesel”?', 'Ce spune pe dos de vesel?', 'trist', ['bucuros', 'mic']),
    e('Pe dos de „deschis”?', 'Ce spune pe dos de deschis?', 'închis', ['larg', 'nou']),
  ];
}

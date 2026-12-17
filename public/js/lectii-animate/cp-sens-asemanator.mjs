// Comunicare în limba română, clasa pregătitoare: Cuvinte cu sens asemănător (oral, fără terminologie). Profesor: Bipo.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sens-asemanator', titlu: 'Cuvinte care spun aproape la fel', icon: '🤝', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-sens-asemanator'] };
export const CAPITOLE = ['Pornim', 'Spun la fel', 'Încearcă tu', 'Regula'];

// un desen și două cuvinte care îl numesc la fel
const pereche = (k, e, a, b) => [{ k, e, x: 312, y: 110, m: 120 }, ...randCuv([[`${k}a`, a], [`${k}b`, b]], 260)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știai că putem spune același lucru cu cuvinte diferite?' },
  { c: 'C', poza: 'gandeste', t: 'Cu alte cuvinte? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite: copilul aleargă. Putem spune și: copilul fuge. Aleargă și fuge spun aproape la fel.', s: { obiecte: pereche('fuge', '🏃', 'aleargă', 'fuge') } },
  { c: 'B', poza: 'arata', t: 'Cățelul este mic. Putem spune și: cățelul este mititel. Mic și mititel spun aproape la fel.', s: { obiecte: pereche('mic', '🐶', 'mic', 'mititel') } },
  { c: 'B', q: { text: 'Floarea este frumoasă. Ce cuvânt spune aproape la fel ca „frumoasă”?', rostit: 'Floarea este frumoasă. Ce cuvânt spune aproape la fel ca frumoasă?', var: ['drăguță', 'urâtă', 'mare'], corect: 'drăguță', bine: 'Bravo! Floarea este frumoasă, floarea este drăguță.', rau: 'Frumoasă și drăguță spun aproape la fel.' }, s: { obiecte: [{ k: 'fl', e: '🌸', x: 312, y: 140, m: 130 }] } },
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Am găsit și eu! Bunica mea e veselă. Adică… e bucuroasă!', s: { obiecte: pereche('bun', '👵', 'veselă', 'bucuroasă') } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Veselă și bucuroasă spun aproape la fel.' },
  { c: 'B', q: { text: 'Mama spune: „Repede, că pierdem autobuzul!” Ce cuvânt spune la fel ca „repede”?', rostit: 'Mama spune: repede, că pierdem autobuzul! Ce cuvânt spune la fel ca repede?', var: ['iute', 'încet', 'târziu'], corect: 'iute', bine: 'Corect! Repede și iute spun aproape la fel.', rau: 'Repede și iute spun aproape la fel. Încet spune altceva.' }, s: { obiecte: [{ k: 'bus', e: '🚌', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: 'Pisica doarme. Ce cuvânt spune la fel ca „doarme”?', rostit: 'Pisica doarme. Ce cuvânt spune aproape la fel ca doarme?', var: ['moțăie', 'sare', 'mănâncă'], corect: 'moțăie', bine: 'Perfect! Pisica doarme, pisica moțăie.', rau: 'Doarme și moțăie spun aproape la fel.' }, s: { obiecte: [{ k: 'pis', e: '😴🐱', x: 312, y: 140, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: unele cuvinte spun aproape același lucru. Le putem folosi pe oricare.', s: { obiecte: [], card: { titlu: '⭐ Spun aproape la fel', randuri: ['aleargă – fuge', 'mic – mititel', 'frumoasă – drăguță'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Caută cuvântul care spune același lucru.' });
  return [
    e('Ce spune la fel ca „aleargă”?', 'Ce cuvânt spune la fel ca aleargă?', 'fuge', ['stă', 'doarme']),
    e('Ce spune la fel ca „mic”?', 'Ce cuvânt spune la fel ca mic?', 'mititel', ['uriaș', 'lung']),
    e('Ce spune la fel ca „veselă”?', 'Ce cuvânt spune la fel ca veselă?', 'bucuroasă', ['tristă', 'supărată']),
    e('Ce spune la fel ca „repede”?', 'Ce cuvânt spune la fel ca repede?', 'iute', ['încet', 'mâine']),
    e('Ce spune la fel ca „frumos”?', 'Ce cuvânt spune la fel ca frumos?', 'drăguț', ['urât', 'greu']),
  ];
}

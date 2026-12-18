// Arte vizuale și abilități practice, clasa pregătitoare: Modelăm plastilina: presare și modelare liberă. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-plastilina', titlu: 'Modelăm plastilina', icon: '🟠', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-plastilina'] };
export const CAPITOLE = ['Pornim', 'Frământăm', 'Modelăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi suntem mici sculptori. Lucrăm cu plastilina!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi frământăm plastilina în palme, ca să se încălzească și să devină moale.', s: { obiecte: [{ k: 'd', e: '👐', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'De ce frământăm plastilina la început?', var: ['ca să devină moale', 'ca să se întărească', 'ca să o mâncăm'], corect: 'ca să devină moale', bine: 'Corect! Plastilina caldă se modelează ușor.', rau: 'O frământăm ca să se înmoaie.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Rulăm între palme și facem o bilă. Rulăm pe masă și facem un sul, ca un șarpe. Presăm cu palma și facem o turtă.', s: { obiecte: randCuv([['bila', '⚪ bilă'], ['sul', '〰️ sul'], ['turta', '🟤 turtă']], 150) } },
  { c: 'C', poza: 'bucuros', t: 'Din bile mici fac un șirag de mărgele!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Din două bile facem un om de zăpadă, iar din suluri facem un melc.', s: { obiecte: rand([['om', '⛄'], ['melc', '🐌']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce formă facem rulând plastilina pe masă?', var: ['un sul', 'o turtă', 'un cub'], corect: 'un sul', bine: 'Bravo! Sulul seamănă cu un șarpe.', rau: 'Rulând pe masă obținem un sul.' } },
  { c: 'B', q: { text: 'Cum obținem o turtă?', var: ['presăm cu palma', 'suflăm', 'tăiem cu foarfeca'], corect: 'presăm cu palma', bine: 'Corect! Presăm și plastilina se turtește.', rau: 'Turta se face presând cu palma.' } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pe o planșetă, nu pe masă, și nu băgăm plastilina în gură. La final ne spălăm pe mâini.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: frământăm, rulăm, presăm și ne folosim imaginația!', s: { obiecte: [], card: { titlu: '⭐ Plastilina', randuri: ['Frământ: devine moale', 'Rulez: bilă sau sul', 'Presez: turtă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Frământăm ca să se înmoaie, rulăm pentru bile și suluri, presăm pentru turte.' });
  return [
    e('⚪ Rulând plastilina între palme facem o...', 'Rulând plastilina între palme, ce facem?', 'bilă', ['turtă', 'foaie']),
    e('⛄ Din două bile puse una peste alta facem un...', 'Din două bile puse una peste alta, ce facem?', 'om de zăpadă', ['avion', 'tren']),
    e('Pe ce lucrăm cu plastilina?', null, 'pe planșetă', ['pe covor', 'pe pat']),
    e('Plastilina se pune în gură?', null, 'nu', ['da', 'uneori']),
    e('După ce lucrăm cu plastilina, ne...', null, 'spălăm pe mâini', ['culcăm', 'ascundem']),
  ];
}

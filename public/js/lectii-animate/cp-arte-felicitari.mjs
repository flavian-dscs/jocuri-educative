// Arte vizuale și abilități practice, clasa pregătitoare: Felicitări și cadouri pentru cei dragi. Profesor: Penso.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-felicitari', titlu: 'Felicitări și cadouri', icon: '🎁', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-felicitari-cadouri'] };
export const CAPITOLE = ['Pornim', 'Felicitarea', 'Cadoul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Cel mai frumos cadou e cel făcut cu mâna ta. Azi facem felicitări și cadouri pentru cei dragi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Felicitarea o facem dintr-un carton îndoit în două. Pe față desenăm sau lipim ceva frumos, iar înăuntru un adult ne ajută să scriem urarea.', s: { obiecte: coloanaCuv([['p1', '1. Îndoi cartonul'], ['p2', '2. Decorez fața'], ['p3', '3. Scriem urarea']], 100) } },
  { c: 'B', poza: 'arata', t: 'Fiecare sărbătoare are simbolurile ei: bradul și steaua de Crăciun, ouăle de Paște, mărțișorul primăvara, tortul de ziua de naștere.', s: { obiecte: rand([['brad', '🎄'], ['ou', '🥚'], ['martisor', '🎀'], ['tort', '🎂']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce desenăm pe o felicitare de Crăciun?', var: ['un brad cu steluță', 'o umbrelă', 'o pălărie de soare'], corect: 'un brad cu steluță', bine: 'Corect! Bradul e simbolul Crăciunului.', rau: 'De Crăciun desenăm bradul împodobit.' } },
  { c: 'B', q: { text: 'Ce dăruim pe întâi martie?', var: ['un mărțișor', 'un brad', 'un ou roșu'], corect: 'un mărțișor', bine: 'Bravo! Mărțișorul vestește primăvara.', rau: 'Pe întâi martie dăruim mărțișoare.' }, s: { obiecte: [{ k: 'd', e: '🎀', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și cadourile le putem face noi: un semn de carte pictat, o ramă din carton, un ghiveci decorat.', s: { obiecte: rand([['semn', '🔖'], ['rama', '🖼️'], ['ghiveci', '🪴']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Pentru bunica fac un semn de carte, că ea citește mult!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee frumoasă! Un cadou bun se potrivește cu ce îi place celui care îl primește.' },
  { c: 'B', q: { text: 'Bunicului îi plac florile. Ce cadou îi faci?', var: ['un ghiveci decorat', 'o minge de fotbal', 'o trotinetă'], corect: 'un ghiveci decorat', bine: 'Corect! Ai ales după ce îi place lui.', rau: 'Cuiva care iubește florile îi potrivim un ghiveci decorat.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: un cadou făcut de mâna ta, cu drag, bucură cel mai mult.', s: { obiecte: [], card: { titlu: '⭐ Daruri făcute de mine', randuri: ['Felicitarea: carton îndoit', 'Simbolul sărbătorii', 'Cadoul potrivit, făcut cu drag'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Felicitarea e un carton îndoit și decorat. Fiecare sărbătoare are simbolul ei: brad, ou, mărțișor, tort.' });
  return [
    e('🥚 Ouăle încondeiate sunt simbolul...', 'Ouăle încondeiate sunt simbolul cărei sărbători?', 'Paștelui', ['Crăciunului', 'vacanței de vară']),
    e('🎂 Pe felicitarea de ziua de naștere desenăm un...', 'Ce desenăm pe felicitarea de ziua de naștere?', 'tort', ['brad', 'mărțișor']),
    e('Felicitarea o facem din carton...', null, 'îndoit', ['ars', 'ud']),
    e('🔖 Cui îi facem un semn de carte?', 'Cui îi facem un semn de carte?', 'cuiva care citește', ['unui pește', 'unei mașini']),
    e('Cel mai frumos cadou e cel făcut...', null, 'cu drag', ['în grabă', 'cu supărare']),
  ];
}

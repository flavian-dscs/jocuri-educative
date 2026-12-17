// Arte vizuale și abilități practice, clasa pregătitoare: Transformăm hârtia: mototolim, rupem, îndoim, răsucim. Profesor: Penso.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-arte-hartia', titlu: 'Transformăm hârtia', icon: '📄', clasa: 0, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['0-arte-transformam-hartia'] };
export const CAPITOLE = ['Pornim', 'Mototolim și rupem', 'Îndoim și răsucim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! O foaie de hârtie poate deveni orice. Azi o transformăm în patru feluri.', s: { obiecte: randCuv([['m', 'mototolim'], ['r', 'rupem'], ['i', 'îndoim'], ['x', 'răsucim']], 150, { m: 24 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mototolim: strângem hârtia în pumn și facem un ghemotoc. Din ghemotoace colorate facem boabe de strugure sau flori.', s: { obiecte: rand([['strugure', '🍇'], ['floare', '🌸']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Rupem: cu degetele, încet, rupem fâșii și bucățele. Le lipim și facem un mozaic, ca o coroană de copac.', s: { obiecte: [{ k: 'd', e: '🌳', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum facem un ghemotoc de hârtie?', var: ['o mototolim în pumn', 'o tăiem cu foarfeca', 'o udăm'], corect: 'o mototolim în pumn', bine: 'Corect! Strângem hârtia în pumn.', rau: 'Ghemotocul îl facem mototolind hârtia.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Îndoim: aducem o margine peste cealaltă și apăsăm bine pe pliu. Așa facem un evantai sau o felicitare.', s: { obiecte: rand([['evantai', '🪭'], ['felicitare', '💌']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și răsucim cum?' },
  { c: 'B', poza: 'arata', t: 'Ținem fâșia de capete și o învârtim, ca pe o sfoară. Din fâșii răsucite facem codițe de cireșe sau mustăți de pisică.', s: { obiecte: rand([['cirese', '🍒'], ['pisica', '🐱']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce facem din fâșii răsucite?', var: ['codițe de cireșe', 'o minge', 'o carte'], corect: 'codițe de cireșe', bine: 'Bravo! Fâșia răsucită e subțire, ca o codiță.', rau: 'Din fâșii răsucite facem codițe de cireșe.' } },
  { c: 'B', q: { text: 'Cum facem un evantai?', var: ['îndoim hârtia', 'o mototolim', 'o aruncăm'], corect: 'îndoim hârtia', bine: 'Corect! Evantaiul se face îndoind hârtia.', rau: 'Evantaiul îl facem îndoind hârtia, înainte și înapoi.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: mototolim, rupem, îndoim și răsucim. Iar resturile de hârtie le punem la reciclat!', s: { obiecte: [], card: { titlu: '⭐ Hârtia se transformă', randuri: ['Mototolesc: ghemotoc', 'Rup: mozaic', 'Îndoi și răsucesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mototolim pentru ghemotoace, rupem pentru mozaic, îndoim pentru evantai și răsucim pentru codițe.' });
  return [
    e('🍇 Boabele de strugure le facem din hârtie...', 'Boabele de strugure le facem din hârtie cum?', 'mototolită', ['udă', 'arsă']),
    e('Bucățelele rupte și lipite fac un...', null, 'mozaic', ['tren', 'cântec']),
    e('🪭 Evantaiul îl facem...', 'Cum facem evantaiul?', 'îndoind hârtia', ['rupând-o', 'mototolind-o']),
    e('🐱 Mustățile pisicii le facem din fâșii...', 'Mustățile pisicii le facem din fâșii cum?', 'răsucite', ['mototolite', 'udate']),
    e('Resturile de hârtie le punem la...', null, 'reciclat', ['frigider', 'pat']),
  ];
}

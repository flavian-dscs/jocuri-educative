// Muzică și mișcare, clasa pregătitoare: Muzica din palme: percuția corporală. Profesor: Noti.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-percutie-corporala', titlu: 'Muzica din palme', icon: '👏', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['0-muzica-percutia-corporala'] };
export const CAPITOLE = ['Pornim', 'Instrumentele corpului', 'Ritmul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Știai că și corpul tău e un instrument? Azi facem muzică fără nicio jucărie!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Batem din palme, lovim ușor genunchii, batem din picior și pocnim din degete.', s: { obiecte: rand([['palme', '👏', 'palme'], ['genunchi', '🦵', 'genunchi'], ['picior', '🦶', 'picior'], ['degete', '🫰', 'degete']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu încă nu știu să pocnesc din degete, dar bat tare din palme!' },
  { c: 'B', poza: 'bucuros', t: 'Nu-i nimic, pocnitul se învață. Fiecare face cum poate!' },
  { c: 'B', q: { text: 'Care e un instrument al corpului?', var: ['palmele', 'pixul', 'masa'], corect: 'palmele', bine: 'Corect! Palmele fac muzică.', rau: 'Palmele sunt un instrument al corpului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem un ritm: palme, palme, genunchi. Palme, palme, genunchi. Se repetă!', s: { obiecte: randCuv([['r', '👏 👏 🦵 | 👏 👏 🦵']], 150) } },
  { c: 'B', q: { text: 'Palme, palme, genunchi. Palme, palme... Ce urmează?', var: ['genunchi', 'palme', 'picior'], corect: 'genunchi', bine: 'Bravo! Ai ținut ritmul.', rau: 'După două palme vine genunchi.' } },
  { c: 'B', poza: 'arata', t: 'Bătăile trebuie să fie la fel de depărtate, ca pașii unui ceas: tic, tac, tic, tac. Asta înseamnă să ții ritmul.' },
  { c: 'B', q: { text: 'Ca să ținem ritmul, bătăile sunt...', var: ['la fel de rare', 'când repede, când rar', 'la întâmplare'], corect: 'la fel de rare', bine: 'Corect! Ca un ceas.', rau: 'Bătăile ritmului sunt egale, ca tic-tacul ceasului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: palmele, genunchii, picioarele și degetele sunt instrumentele corpului. Cu ele facem ritmuri.', s: { obiecte: [], card: { titlu: '⭐ Percuția corporală', randuri: ['Palme, genunchi, picior', 'Ritmul se repetă', 'Bătăi egale, ca ceasul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Corpul are instrumentele lui: palme, genunchi, picioare, degete. Ritmul se repetă, cu bătăi egale.' });
  return [
    e('🦶 Cu piciorul putem...', 'Cu piciorul ce putem face?', 'bate în podea', ['cânta la pian', 'desena']),
    e('👏 👏 🦵 👏 👏 ...', 'Palme, palme, genunchi, palme, palme. Ce urmează?', 'genunchi', ['palme', 'nas']),
    e('Muzica făcută cu corpul se numește percuție...', null, 'corporală', ['electrică', 'de hârtie']),
    e('Tic-tacul ceasului are bătăi...', null, 'egale', ['amestecate', 'tăcute']),
    e('🫰 Din degete putem...', 'Din degete ce putem face?', 'pocni', ['sufla', 'mirosi']),
  ];
}

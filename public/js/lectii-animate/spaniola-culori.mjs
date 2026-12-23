// Limba spaniolă, clasa I: Culorile. Profesor: Feni.
import { rand, cu } from './comun.mjs';

export const LECTIE = { id: 'spaniola-culori', titlu: 'Los colores: culorile în spaniolă', icon: '🇪🇸', clasa: 1, materie: 'spaniola', mascota: 'feni', limba: 'es', catalog: '1-spaniola-culori', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-culorile'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hola', 'los colores', 'rojo', 'azul', 'amarillo', 'verde', 'negro', 'blanco', 'es', 'El sol es amarillo', 'el sol', 'Muy bien', 'Correcto'];
export const CAPITOLE = ['Pornim', 'Culori', 'Ce culoare?', 'Regula'];

const CULORI = rand([['rojo', '🔴', 'rojo'], ['azul', '🔵', 'azul'], ['amarillo', '🟡', 'amarillo'], ['verde', '🟢', 'verde']], 110, { m: 84 });
const MAI_MULT = rand([['negro', '⚫', 'negro'], ['blanco', '⚪', 'blanco']], 290, { m: 76 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hola, {nume}! Eu sunt Feni. Azi vorbim spaniolă și învățăm culorile. În spaniolă, culorile se numesc los colores.' },
  { c: 'C', poza: 'bucuros', t: 'Hola! Îmi plac culorile!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Roșu se spune rojo. Albastru se spune azul.', s: { obiecte: CULORI.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Galben se spune amarillo, iar verde se spune verde, la fel ca la noi!', s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Cum se spune în spaniolă „albastru”?', rostit: 'Cum se spune în spaniolă albastru?', var: ['azul', 'rojo', 'amarillo'], corect: 'azul', bine: 'Muy bien! Azul înseamnă albastru.', rau: 'Albastru se spune azul.' }, s: { obiecte: cu(CULORI, 'azul', { lumina: true, l: '?' }) } },
  { c: 'B', poza: 'arata', t: 'Mai avem două: negru se spune negro, iar alb se spune blanco.', s: { obiecte: [...CULORI, ...MAI_MULT] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem ce culoare are ceva, zicem: es. De exemplu: El sol es amarillo. Adică: soarele este galben.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'el sol', x: 312, y: 110, m: 84 }], creta: ['El sol es amarillo.'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Iar cerul este albastru: azul!', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'amarillo', x: 200, y: 110, m: 84 }, { k: 'cer', e: '🌤️', l: 'azul', x: 424, y: 110, m: 84 }], creta: ['El sol es amarillo.'] } },
  { c: 'B', q: { text: 'Ce culoare are frunza? 🍀', rostit: 'Ce culoare are frunza?', var: ['verde', 'rojo', 'negro'], corect: 'verde', bine: 'Correcto! Frunza este verde, la fel și în spaniolă.', rau: 'Frunza este verde, iar în spaniolă tot verde se spune.' }, s: { creta: [], obiecte: [{ k: 'frunza', e: '🍀', l: '?', x: 312, y: 140, m: 100, lumina: true }] } },
  { c: 'B', q: { text: 'Ce înseamnă „rojo”?', rostit: 'Ce înseamnă rojo?', var: ['roșu', 'galben', 'alb'], corect: 'roșu', bine: 'Super! Rojo înseamnă roșu, ca un măr copt.', rau: 'Rojo înseamnă roșu.' }, s: { obiecte: [{ k: 'mar', e: '🍎', l: 'rojo', x: 312, y: 140, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm culorile în spaniolă.', s: { obiecte: [], card: { titlu: '⭐ Los colores', randuri: ['rojo – roșu, azul – albastru', 'amarillo – galben, verde – verde', 'negro – negru, blanco – alb'] } } },
  { c: 'B', poza: 'bucuros', t: 'Muy bien, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'rojo – roșu, azul – albastru, amarillo – galben, verde – verde, negro – negru, blanco – alb' });
  return [
    e('🔴 = ?', 'Cum se spune în spaniolă roșu?', 'rojo', ['azul', 'amarillo']),
    e('blanco = ?', 'Ce înseamnă blanco?', 'alb', ['roșu', 'negru']),
    e('⚫ = ?', 'Cum se spune în spaniolă negru?', 'negro', ['blanco', 'verde']),
    e('amarillo = ?', 'Ce înseamnă amarillo?', 'galben', ['albastru', 'verde']),
    e('🔵 = ?', 'Cum se spune în spaniolă albastru?', 'azul', ['rojo', 'negro']),
    e('verde = ?', 'Ce înseamnă verde în spaniolă?', 'verde', ['roșu', 'alb']),
  ];
}

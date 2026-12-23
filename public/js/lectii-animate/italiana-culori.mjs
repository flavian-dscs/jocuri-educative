// Limba italiană, clasa I: Culorile. Profesor: Feni.
import { rand, cu } from './comun.mjs';

export const LECTIE = { id: 'italiana-culori', titlu: 'I colori: culorile în italiană', icon: '🇮🇹', clasa: 1, materie: 'italiana', mascota: 'feni', limba: 'it', catalog: '1-italiana-culori', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-culorile'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Ciao', 'i colori', 'rosso', 'blu', 'giallo', 'verde', 'nero', 'bianco', 'è', 'Il sole è giallo', 'il sole', 'Molto bene', 'Esatto'];
export const CAPITOLE = ['Pornim', 'Culori', 'Ce culoare?', 'Regula'];

const CULORI = rand([['rosso', '🔴', 'rosso'], ['blu', '🔵', 'blu'], ['giallo', '🟡', 'giallo'], ['verde', '🟢', 'verde']], 110, { m: 84 });
const MAI_MULT = rand([['nero', '⚫', 'nero'], ['bianco', '⚪', 'bianco']], 290, { m: 76 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Ciao, {nume}! Eu sunt Feni. Azi vorbim italiană și învățăm culorile. În italiană, culorile se numesc i colori.' },
  { c: 'C', poza: 'bucuros', t: 'Ciao! Îmi plac culorile!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Roșu se spune rosso. Albastru se spune blu.', s: { obiecte: CULORI.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Galben se spune giallo, iar verde se spune verde, la fel ca la noi!', s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Cum se spune în italiană „albastru”?', rostit: 'Cum se spune în italiană albastru?', var: ['blu', 'rosso', 'giallo'], corect: 'blu', bine: 'Molto bene! Blu înseamnă albastru.', rau: 'Albastru se spune blu.' }, s: { obiecte: cu(CULORI, 'blu', { lumina: true, l: '?' }) } },
  { c: 'B', poza: 'arata', t: 'Mai avem două: negru se spune nero, iar alb se spune bianco.', s: { obiecte: [...CULORI, ...MAI_MULT] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem ce culoare are ceva, zicem: è. De exemplu: Il sole è giallo. Adică: soarele este galben.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'il sole', x: 312, y: 110, m: 84 }], creta: ['Il sole è giallo.'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Iar cerul este albastru: blu!', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'giallo', x: 200, y: 110, m: 84 }, { k: 'cer', e: '🌤️', l: 'blu', x: 424, y: 110, m: 84 }], creta: ['Il sole è giallo.'] } },
  { c: 'B', q: { text: 'Ce culoare are frunza? 🍀', rostit: 'Ce culoare are frunza?', var: ['verde', 'rosso', 'nero'], corect: 'verde', bine: 'Esatto! Frunza este verde, la fel și în italiană.', rau: 'Frunza este verde, iar în italiană tot verde se spune.' }, s: { creta: [], obiecte: [{ k: 'frunza', e: '🍀', l: '?', x: 312, y: 140, m: 100, lumina: true }] } },
  { c: 'B', q: { text: 'Ce înseamnă „rosso”?', rostit: 'Ce înseamnă rosso?', var: ['roșu', 'galben', 'alb'], corect: 'roșu', bine: 'Super! Rosso înseamnă roșu, ca un măr copt.', rau: 'Rosso înseamnă roșu.' }, s: { obiecte: [{ k: 'mar', e: '🍎', l: 'rosso', x: 312, y: 140, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm culorile în italiană.', s: { obiecte: [], card: { titlu: '⭐ I colori', randuri: ['rosso – roșu, blu – albastru', 'giallo – galben, verde – verde', 'nero – negru, bianco – alb'] } } },
  { c: 'B', poza: 'bucuros', t: 'Molto bene, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'rosso – roșu, blu – albastru, giallo – galben, verde – verde, nero – negru, bianco – alb' });
  return [
    e('🔴 = ?', 'Cum se spune în italiană roșu?', 'rosso', ['blu', 'giallo']),
    e('bianco = ?', 'Ce înseamnă bianco?', 'alb', ['roșu', 'negru']),
    e('⚫ = ?', 'Cum se spune în italiană negru?', 'nero', ['bianco', 'verde']),
    e('giallo = ?', 'Ce înseamnă giallo?', 'galben', ['albastru', 'verde']),
    e('🔵 = ?', 'Cum se spune în italiană albastru?', 'blu', ['rosso', 'nero']),
    e('verde = ?', 'Ce înseamnă verde în italiană?', 'verde', ['roșu', 'alb']),
  ];
}

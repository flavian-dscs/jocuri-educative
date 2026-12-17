// Limba germană, clasa I: Culorile. Profesor: Feni.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'germana-culori', titlu: 'Die Farben: culorile în germană', icon: '🇩🇪', clasa: 1, materie: 'germana', mascota: 'feni', limba: 'de', catalog: '1-germana-culori', joc: '/games/quiz-arena/', programa: ['1-limba-moderna-culorile'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hallo', 'die Farben', 'rot', 'blau', 'gelb', 'grün', 'schwarz', 'weiß', 'ist', 'Der Apfel ist rot', 'der Apfel', 'Sehr gut', 'Richtig'];
export const CAPITOLE = ['Pornim', 'Culori', 'Ce culoare?', 'Regula'];

const CULORI = rand([['rot', '🔴', 'rot'], ['blau', '🔵', 'blau'], ['gelb', '🟡', 'gelb'], ['gruen', '🟢', 'grün']], 110, { m: 84 });
const MAI_MULT = rand([['schwarz', '⚫', 'schwarz'], ['weiss', '⚪', 'weiß']], 290, { m: 76 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hallo, {nume}! Eu sunt Feni. Azi vorbim germană și învățăm culorile. În germană, culorile se numesc die Farben.' },
  { c: 'C', poza: 'bucuros', t: 'Hallo! Îmi plac culorile!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Roșu se spune rot. Albastru se spune blau.', s: { obiecte: CULORI.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Galben se spune gelb, iar verde se spune grün.', s: { obiecte: CULORI } },
  { c: 'B', q: { text: 'Cum se spune în germană „albastru”?', rostit: 'Cum se spune în germană albastru?', var: ['blau', 'rot', 'gelb'], corect: 'blau', bine: 'Sehr gut! Blau înseamnă albastru.', rau: 'Albastru se spune blau.' }, s: { obiecte: cu(CULORI, 'blau', { lumina: true, l: '?' }) } },
  { c: 'B', poza: 'arata', t: 'Mai avem două: negru se spune schwarz, iar alb se spune weiß.', s: { obiecte: [...CULORI, ...MAI_MULT] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să spunem ce culoare are ceva, zicem: ist. De exemplu: Der Apfel ist rot. Adică: mărul este roșu.', s: { obiecte: [{ k: 'mar', e: '🍎', l: 'der Apfel', x: 312, y: 110, m: 84 }], creta: ['Der Apfel ist rot.'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Iar cerul este albastru: blau!', s: { obiecte: [{ k: 'mar', e: '🍎', l: 'rot', x: 200, y: 110, m: 84 }, { k: 'cer', e: '🌤️', l: 'blau', x: 424, y: 110, m: 84 }], creta: ['Der Apfel ist rot.'] } },
  { c: 'B', q: { text: 'Ce culoare are frunza? 🍀', rostit: 'Ce culoare are frunza?', var: ['grün', 'rot', 'schwarz'], corect: 'grün', bine: 'Richtig! Frunza este grün, adică verde.', rau: 'Frunza este verde, adică grün.' }, s: { creta: [], obiecte: [{ k: 'frunza', e: '🍀', l: '?', x: 312, y: 140, m: 100, lumina: true }] } },
  { c: 'B', q: { text: 'Ce înseamnă „gelb”?', rostit: 'Ce înseamnă gelb?', var: ['galben', 'verde', 'alb'], corect: 'galben', bine: 'Super! Gelb înseamnă galben, ca soarele.', rau: 'Gelb înseamnă galben.' }, s: { obiecte: [{ k: 'soare', e: '☀️', l: 'gelb', x: 312, y: 140, m: 100 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Hai să recapitulăm culorile în germană.', s: { obiecte: [], card: { titlu: '⭐ Die Farben', randuri: ['rot – roșu, blau – albastru', 'gelb – galben, grün – verde', 'schwarz – negru, weiß – alb'] } } },
  { c: 'B', poza: 'bucuros', t: 'Sehr gut, {nume}! Adică: foarte bine! Acum hai la câteva exerciții, iar la final te așteaptă un joc!' },
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'rot – roșu, blau – albastru, gelb – galben, grün – verde, schwarz – negru, weiß – alb' });
  return [
    e('🔴 = ?', 'Cum se spune în germană roșu?', 'rot', ['blau', 'gelb']),
    e('grün = ?', 'Ce înseamnă grün?', 'verde', ['roșu', 'negru']),
    e('⚫ = ?', 'Cum se spune în germană negru?', 'schwarz', ['weiß', 'grün']),
    e('weiß = ?', 'Ce înseamnă weiß?', 'alb', ['albastru', 'galben']),
    e('🟡 = ?', 'Cum se spune în germană galben?', 'gelb', ['rot', 'blau']),
    e('blau = ?', 'Ce înseamnă blau?', 'albastru', ['verde', 'roșu']),
  ];
}

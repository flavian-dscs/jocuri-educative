// Dezvoltare personală, clasa a II-a: Emoțiile – cum le recunosc și ce fac cu ele. Profesor: Inimi.
import { rand, randCuv, cu, FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'dezvoltare-emotii', titlu: 'Emoțiile mele', icon: '💛', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: '2-dezvoltare-emotii-2', joc: '/games/quiz-arena/', programa: ['2-dezvoltare-emotii-si-comportamente'] };
export const CAPITOLE = ['Pornim', 'Le recunoaștem', 'Ce facem', 'Regula'];

const FETE = rand([['bucurie', '😊', 'bucurie'], ['tristete', '😢', 'tristețe'], ['frica', '😨', 'frică'], ['furie', '😠', 'furie']], 120, { m: 86 });
const PASI_FURIE = coloanaCuv([['op', '1. mă opresc'], ['resp', '2. respir adânc'], ['spun', '3. spun ce simt']], 230, {}, 56);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre emoții, adică despre ce simțim în inimioara noastră.' },
  { c: 'C', poza: 'bucuros', t: 'Eu azi mă simt foarte bine!' },
  { c: 'B', poza: 'arata', t: 'Ce frumos! Asta se numește bucurie. Dar mai avem și alte emoții: tristețea, frica și furia.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'Toate emoțiile sunt normale. Le simțim cu toții, și copiii, și adulții.' },
  { c: 'B', q: { text: 'Cum se simte un copil care primește un cadou?', var: ['bucuros', 'trist', 'speriat'], corect: 'bucuros', bine: 'Da! Un cadou ne aduce bucurie.', rau: 'Când primim un cadou, simțim bucurie.' }, s: { obiecte: [{ k: 'cadou', e: '🎁', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Emoțiile se văd pe fața noastră. Când suntem triști, colțurile gurii coboară și uneori plângem.', s: { obiecte: cu(FETE, 'tristete', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce emoție arată chipul de pe tablă?', var: ['furie', 'bucurie', 'frică'], corect: 'furie', bine: 'Corect! Sprâncenele încruntate arată furia.', rau: 'Chipul încruntat arată furie.' }, s: { obiecte: [{ k: 'furie', e: '😠', x: 312, y: 170, m: 150 }] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar ce fac când mă enervez? Uneori îmi vine să țip.' },
  { c: 'B', poza: 'arata', t: 'Când simți furie, oprește-te și respiră adânc de trei ori. Apoi spune în cuvinte ce simți.', s: { obiecte: [{ k: 'furie', e: '😠', x: 200, y: 140, m: 100 }, { k: 'sag', w: '→', x: 312, y: 140, m: 60 }, { k: 'calm', e: '😌', x: 424, y: 140, m: 100 }, ...PASI_FURIE] } },
  { c: 'B', poza: 'arata', t: 'Și dacă ești trist sau îți e frică, vorbește cu cineva drag: părinții, doamna învățătoare sau un prieten.', s: { obiecte: rand([['tristete', '😢'], ['sag', '→'], ['familie', '🤗', 'cineva drag']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce poți face când simți furie?', var: ['respir adânc', 'lovesc', 'strig la toți'], corect: 'respir adânc', bine: 'Bravo! Respirația adâncă te liniștește.', rau: 'Când simți furie, te oprești și respiri adânc.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: toate emoțiile sunt bune de cunoscut. Important e ce facem cu ele.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile mele', randuri: ['Toate emoțiile sunt normale', 'Le spun în cuvinte', 'Respir adânc și cer ajutor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bucurie 😊, tristețe 😢, frică 😨, furie 😠. Le spunem în cuvinte și respirăm adânc.' });
  return [
    e('Ce simți când pierzi jucăria preferată?', null, 'tristețe', ['bucurie', 'furie']),
    e('😨 Ce emoție arată chipul?', 'Ce emoție arată chipul?', 'frică', ['bucurie', 'furie']),
    e('😊 Ce emoție arată chipul?', 'Ce emoție arată chipul?', 'bucurie', ['tristețe', 'frică']),
    e('Când ești supărat, e bine să...', null, 'spui ce simți', ['strici lucruri', 'lovești']),
    e('Cu cine vorbești când îți e frică?', null, 'cu un om drag', ['cu nimeni', 'cu un străin']),
    e('Toate emoțiile sunt...', null, 'normale', ['rușinoase', 'interzise']),
  ].map(({ rostit, ...x }) => (rostit ? { ...x, rostit } : x));
}

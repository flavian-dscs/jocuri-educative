// Dezvoltare personală, clasa pregătitoare: Frica și furia. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-frica-furie', titlu: 'Frica și furia', icon: '😨', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-frica-furie'] };
export const CAPITOLE = ['Pornim', 'Frica', 'Furia', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Azi cunoaștem alte două emoții: frica și furia. Le simțim cu toții, uneori.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ieduțul din poveste aude un zgomot în noapte și tremură. Simte frică.', s: { obiecte: [{ k: 'd', e: '😨', x: 312, y: 130, m: 140 }, { k: 'w', w: 'frică', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Când ne e frică, căutăm un om drag și îi spunem. Lângă el ne simțim în siguranță.' },
  { c: 'B', q: { text: 'Afară tună tare și copilul tremură. Ce simte?', var: ['frică', 'bucurie', 'foame'], corect: 'frică', bine: 'Corect! Tunetul ne poate speria.', rau: 'Copilul care tremură la tunet simte frică.' }, s: { obiecte: [{ k: 'd', e: '⛈️', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cocoșul supărat își zbârlește penele și strigă. El simte furie.', s: { obiecte: [{ k: 'd', e: '😠', x: 312, y: 130, m: 140 }, { k: 'w', w: 'furie', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și eu m-am supărat când fratele mi-a stricat castelul.' },
  { c: 'B', poza: 'arata', t: 'Așa e, ne supărăm. Dar nu lovim și nu stricăm. Ne oprim, respirăm adânc și spunem ce simțim.', s: { obiecte: coloanaCuv([['p1', '1. mă opresc'], ['p2', '2. respir adânc'], ['p3', '3. spun ce simt']], 130, {}, 70) } },
  { c: 'B', q: { text: 'Fetița a spart o cană și este...', var: ['supărată', 'veselă', 'fericită'], corect: 'supărată', bine: 'Da! Un lucru spart ne supără.', rau: 'Când spargem ceva, suntem supărați.' }, s: { obiecte: [{ k: 'd', e: '☕', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce faci când simți furie?', var: ['respir adânc', 'lovesc', 'arunc lucruri'], corect: 'respir adânc', bine: 'Bravo! Respirația te liniștește.', rau: 'Când simți furie, te oprești și respiri adânc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: frica și furia sunt normale. Le spunem în cuvinte și cerem ajutor.', s: { obiecte: [], card: { titlu: '⭐ Frica și furia', randuri: ['😨 frică: cer ajutor', '😠 furie: respir adânc', 'Spun ce simt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Frica 😨: căutăm un om drag. Furia 😠: ne oprim, respirăm adânc și spunem ce simțim.' });
  return [
    e('😨 Ce emoție arată chipul?', 'Ce emoție arată chipul speriat?', 'frică', ['bucurie', 'tristețe']),
    e('😠 Ce emoție arată chipul?', 'Ce emoție arată chipul încruntat?', 'furie', ['bucurie', 'frică']),
    e('Ți-e frică de întuneric. Ce faci?', null, 'îi spun mamei', ['nu spun nimănui', 'țip la frați']),
    e('Un coleg ți-a luat creionul. Te superi. Ce faci?', null, 'îi spun ce simt', ['îl lovesc', 'îi rup caietul']),
    e('Albina zboară spre floare fără teamă. Ea e...', null, 'curajoasă', ['fricoasă', 'tristă']),
  ];
}

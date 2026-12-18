// Dezvoltare personală, clasa pregătitoare: Bucuria și tristețea. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-bucurie-tristete', titlu: 'Bucuria și tristețea', icon: '😊', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-bucurie-tristete'] };
export const CAPITOLE = ['Pornim', 'Bucuria', 'Tristețea', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Știai că inimioara noastră simte lucruri? Ce simțim se numește emoție.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când ne jucăm cu prietenii sau primim o îmbrățișare, simțim bucurie. Zâmbim și ochii ne strălucesc.', s: { obiecte: [{ k: 'd', e: '😊', x: 312, y: 130, m: 140 }, { k: 'w', w: 'bucurie', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'C', poza: 'bucuros', t: 'M-am bucurat mult când am terminat un desen frumos!' },
  { c: 'B', q: { text: 'Băiețelul a terminat un desen frumos și este...', var: ['bucuros', 'trist', 'supărat'], corect: 'bucuros', bine: 'Bravo! Un lucru reușit ne aduce bucurie.', rau: 'Când reușim ceva frumos, suntem bucuroși.' }, s: { obiecte: [{ k: 'd', e: '🖼️', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori simțim tristețe: când pierdem o jucărie sau ne e dor de cineva. Colțurile gurii coboară și uneori plângem.', s: { obiecte: [{ k: 'd', e: '😢', x: 312, y: 130, m: 140 }, { k: 'w', w: 'tristețe', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Și tristețea e normală. Ne ajută să vorbim cu cineva drag și să primim o îmbrățișare.', s: { obiecte: rand([['trist', '😢'], ['sag', '→'], ['imbratisare', '🤗', 'o îmbrățișare']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Fetița și-a pierdut ursulețul. Cum se simte?', var: ['tristă', 'bucuroasă', 'veselă'], corect: 'tristă', bine: 'Corect! Pierderea unei jucării ne face triști.', rau: 'Când pierdem o jucărie dragă, suntem triști.' }, s: { obiecte: [{ k: 'd', e: '🧸', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce poți face când un prieten e trist?', var: ['îl îmbrățișez', 'râd de el', 'plec'], corect: 'îl îmbrățișez', bine: 'Ce frumos! O îmbrățișare îl ajută.', rau: 'Un prieten trist are nevoie de o îmbrățișare.' }, s: { obiecte: [{ k: 'd', e: '🤗', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: bucuria o împărțim cu ceilalți, iar despre tristețe vorbim cu cineva drag.', s: { obiecte: [], card: { titlu: '⭐ Bucuria și tristețea', randuri: ['😊 bucurie: zâmbim', '😢 tristețe: plângem', 'Vorbim despre ce simțim'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Bucurie 😊 când ceva e frumos, tristețe 😢 când pierdem ceva drag.' });
  return [
    e('😊 Ce emoție arată chipul?', 'Ce emoție arată chipul zâmbitor?', 'bucurie', ['tristețe', 'frică']),
    e('😢 Ce emoție arată chipul?', 'Ce emoție arată chipul care plânge?', 'tristețe', ['bucurie', 'furie']),
    e('🎂 E ziua ta și vin prietenii. Ești...', 'E ziua ta și vin prietenii. Cum te simți?', 'bucuros', ['trist', 'speriat']),
    e('Prietenul tău s-a mutat departe. Ești...', null, 'trist', ['bucuros', 'furios']),
    e('Când sunt trist, e bine să...', null, 'vorbesc cu cineva drag', ['stau ascuns', 'stric jucării']),
  ];
}

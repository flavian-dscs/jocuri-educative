// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Ghicește instrumentul după sunet. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-instrumente', titlu: 'Ghicește instrumentul după sunet', icon: '🎻', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-glasul-instrumentelor'] };
export const CAPITOLE = ['Pornim', 'Instrumentele', 'Cum sună', 'Ghicim', 'Regula'];

const INSTR = rand([['toba', '🥁', 'toba'], ['pian', '🎹', 'pianul'], ['vioara', '🎻', 'vioara'], ['trompeta', '🎺', 'trompeta']], 150, { m: 90 });
const ALTE = rand([['chitara', '🎸', 'chitara'], ['clopotel', '🔔', 'clopoțelul']], 150, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ghicim instrumentele muzicale doar după sunetul lor.', s: { obiecte: [{ k: 'note', e: '🎶', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Se poate ghici un instrument fără să-l vezi?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Fiecare instrument are glasul lui, la fel ca oamenii. Glasul acesta se numește timbru.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată câteva instrumente: toba, pianul, vioara și trompeta.', s: { obiecte: INSTR } },
  { c: 'B', poza: 'arata', t: 'Mai avem chitara, cu corzi, și clopoțelul, care sună cristalin.', s: { obiecte: ALTE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Toba face bum-bum: sună gros și puternic. În ea batem cu palma sau cu bețișorul.', s: { obiecte: cu(INSTR, 'toba', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Vioara cântă cu un arcuș pe corzi și sună lin, ca o voce care cântă. Trompeta sună puternic și strălucitor: ta-ta-ta!', s: { obiecte: cu(INSTR, ['vioara', 'trompeta'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pianul are clape albe și negre. Clopoțelul face cling-cling.', s: { obiecte: rand([['pian', '🎹', 'clape'], ['clopotel', '🔔', 'cling-cling']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Ce instrument face bum-bum?', var: ['toba', 'clopoțelul', 'vioara'], corect: 'toba', bine: 'Corect! Toba face bum-bum.', rau: 'Bum-bum face toba. Clopoțelul face cling-cling.' }, s: { obiecte: INSTR } },
  { c: 'B', q: { text: 'Ce instrument face cling-cling?', var: ['clopoțelul', 'toba', 'trompeta'], corect: 'clopoțelul', bine: 'Bravo! Clopoțelul sună cling-cling.', rau: 'Cling-cling face clopoțelul. Toba face bum-bum.' }, s: { obiecte: ALTE } },
  { c: 'B', q: { text: 'La ce instrument cântăm cu arcușul?', var: ['la vioară', 'la tobă', 'la trompetă'], corect: 'la vioară', bine: 'Corect! Arcușul alunecă pe corzile viorii.', rau: 'Arcușul alunecă pe corzile viorii.' }, s: { obiecte: [{ k: 'vioara', e: '🎻', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum jocul ghicitorii! Închide ochii și ascultă cum sună. Apoi ghicește instrumentul.', s: { obiecte: [{ k: 'ochi', e: '🙈', x: 220, y: 150, m: 110 }, { k: 'q', e: '❓', x: 404, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Aud ceva puternic și strălucitor: ta-ta-ta! Cred că e trompeta.', s: { obiecte: [{ k: 'trompeta', e: '🎺', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'bucuros', t: 'Ai ghicit! Și tu poți juca acasă: un adult bate ușor cu o lingură de lemn într-o oală, într-o cutie sau într-o carte, iar tu ghicești cu ochii închiși.' },
  { c: 'B', q: { text: 'Cum ghicim un instrument fără să-l vedem?', var: ['după sunet', 'după culoare', 'după mărime'], corect: 'după sunet', bine: 'Bravo! Fiecare instrument are timbrul lui.', rau: 'Cu ochii închiși nu vedem culoarea. Ghicim după sunet.' }, s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare instrument are glasul lui. Îl recunoaștem după timbru.', s: { obiecte: [], card: { titlu: '⭐ Glasul instrumentelor', randuri: ['Toba: bum-bum', 'Clopoțelul: cling-cling', 'Ghicesc după sunet'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fiecare instrument are glasul lui: toba face bum-bum, clopoțelul face cling-cling.' });
  return [
    e('🥁 Toba face...', 'Toba face...', 'bum-bum', ['cling-cling', 'miau']),
    e('🔔 Clopoțelul face...', 'Clopoțelul face...', 'cling-cling', ['bum-bum', 'muuu']),
    e('🎻 Vioara cântă cu...', 'Vioara cântă cu...', 'arcușul', ['lingura', 'ciocanul']),
    e('🎹 Pianul are...', 'Pianul are...', 'clape', ['roți', 'aripi']),
    e('🎺 Trompeta sună...', 'Trompeta sună...', 'puternic', ['ca o pisică', 'deloc']),
    e('🎸 Chitara are...', 'Chitara are...', 'corzi', ['clape', 'pene']),
    e('Glasul unui instrument se numește...', null, 'timbru', ['culoare', 'mărime']),
    e('Cu ochii închiși, ghicim instrumentul după...', null, 'sunet', ['culoare', 'formă']),
  ];
}

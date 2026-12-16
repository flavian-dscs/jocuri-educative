// Muzică și mișcare, clasa a II-a: Familii de instrumente. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'muzica-instrumente', titlu: 'Familiile instrumentelor', icon: '🎵', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: '2-muzica-instrumente-2', joc: '/games/quiz-arena/', programa: ['2-muzica-ghiceste-instrumentul'] };
export const CAPITOLE = ['Pornim', 'Trei familii', 'Pianul', 'Regula'];

const COARDE = { k: 'coarde', w: 'cu coarde', box: true, m: 24, x: 110, y: 40 };
const SUFLAT = { k: 'suflat', w: 'de suflat', box: true, m: 24, x: 312, y: 40 };
const PERC = { k: 'perc', w: 'de percuție', box: true, m: 24, x: 514, y: 40 };
const VIOARA = { k: 'vioara', e: '🎻', l: 'vioara', x: 70, y: 150, m: 72 };
const CHITARA = { k: 'chitara', e: '🎸', l: 'chitara', x: 160, y: 150, m: 72 };
const TROMPETA = { k: 'trompeta', e: '🎺', l: 'trompeta', x: 262, y: 150, m: 72 };
const SAXOFON = { k: 'saxofon', e: '🎷', l: 'saxofonul', x: 366, y: 150, m: 72 };
const TOBA = { k: 'toba', e: '🥁', l: 'toba', x: 514, y: 150, m: 80 };
const TOATE = [COARDE, VIOARA, CHITARA, SUFLAT, TROMPETA, SAXOFON, PERC, TOBA];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi cunoaștem instrumentele muzicale și familiile lor!' },
  { c: 'C', poza: 'gandeste', t: 'Instrumentele au și ele familii?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Le grupăm după cum scot sunetul. Prima familie: instrumentele cu coarde. Vioara și chitara cântă când ciupim sau frecăm corzile.', s: { obiecte: [COARDE, VIOARA, CHITARA] } },
  { c: 'B', poza: 'arata', t: 'A doua familie: instrumentele de suflat. Trompeta și saxofonul cântă când suflăm în ele.', s: { obiecte: [COARDE, VIOARA, CHITARA, SUFLAT, TROMPETA, SAXOFON] } },
  { c: 'B', poza: 'arata', t: 'A treia familie: instrumentele de percuție. Toba cântă când o lovim cu bețele.', s: { obiecte: TOATE } },
  { c: 'B', q: { text: 'Din ce familie face parte toba?', var: ['de percuție', 'de suflat', 'cu coarde'], corect: 'de percuție', bine: 'Corect! Toba este un instrument de percuție.', rau: 'Toba se lovește, deci este instrument de percuție.' }, s: { obiecte: cu(TOATE, 'toba', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și pianul are clape. Când apăsăm o clapă, un ciocănel mic lovește o coardă din interiorul lui.', s: { obiecte: [{ k: 'pian', e: '🎹', l: 'pianul', x: 312, y: 140, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să cânt la chitară!', s: { obiecte: [{ ...CHITARA, x: 312, y: 140, m: 110 }] } },
  { c: 'B', poza: 'bucuros', t: 'Super alegere! Chitara este din familia instrumentelor cu coarde.' },
  { c: 'B', q: { text: 'Care instrument este de suflat?', var: ['trompeta', 'chitara', 'toba'], corect: 'trompeta', bine: 'Bravo! În trompetă suflăm.', rau: 'Trompeta este instrumentul de suflat.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'Cum cântă vioara?', var: ['cu arcușul', 'suflând', 'lovind-o'], corect: 'cu arcușul', bine: 'Exact! Frecăm corzile viorii cu arcușul.', rau: 'La vioară, frecăm corzile cu arcușul.' }, s: { obiecte: [{ ...VIOARA, x: 312, y: 140, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele trei familii de instrumente!', s: { obiecte: [], card: { titlu: '⭐ Familiile instrumentelor', randuri: ['Cu coarde: vioara, chitara', 'De suflat: trompeta, saxofonul', 'De percuție: toba'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Coarde: vioara, chitara. Suflat: trompeta, saxofonul. Percuție: toba.' });
  return [
    e('🎸 Chitara este un instrument...', 'Chitara este un instrument...', 'cu coarde', ['de suflat', 'de percuție']),
    e('🎺 Trompeta este un instrument...', 'Trompeta este un instrument...', 'de suflat', ['cu coarde', 'de percuție']),
    e('🥁 Toba este un instrument...', 'Toba este un instrument...', 'de percuție', ['de suflat', 'cu coarde']),
    e('🎻 Vioara este un instrument...', 'Vioara este un instrument...', 'cu coarde', ['de percuție', 'de suflat']),
    e('Ce instrument are clape?', 'Ce instrument are clape?', 'pianul', ['toba', 'trompeta']),
  ];
}

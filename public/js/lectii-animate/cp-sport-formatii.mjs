// Educație fizică, clasa pregătitoare: Formații: cerc, semicerc, linie, coloană; întoarceri prin săritură. Profesor: Iepu.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-formatii', titlu: 'Cerc, linie și coloană', icon: '⭕', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['0-educatie-fizica-formatii-cerc-linie-coloana'] };
export const CAPITOLE = ['Pornim', 'Linia și coloana', 'Cercul', 'Întoarcerile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! La sport ne așezăm în formații: linie, coloană, cerc sau semicerc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În linie stăm unul lângă altul, umăr lângă umăr, ca pe o bancă lungă.', s: { obiecte: randCuv([['l', '🧒 🧒 🧒 🧒 🧒']], 150) } },
  { c: 'B', poza: 'arata', t: 'În coloană stăm unul în spatele altuia, ca vagoanele unui tren. Vedem doar ceafa colegului din față.', s: { obiecte: randCuv([['c', '🚂 🧒 🧒 🧒 🧒']], 150) } },
  { c: 'B', q: { text: 'Cum stăm în coloană?', var: ['unul în spatele altuia', 'unul lângă altul', 'în cerc'], corect: 'unul în spatele altuia', bine: 'Corect! Ca un trenuleț.', rau: 'În coloană stăm unul în spatele altuia.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În cerc ne ținem de mână și ne vedem toți fețele. Semicercul e jumătate de cerc, ca un zâmbet.', s: { obiecte: randCuv([['c', '⭕ cerc'], ['s', '◡ semicerc']], 150) } },
  { c: 'C', poza: 'bucuros', t: 'În cerc jucăm Rața și vânătorii!' },
  { c: 'B', q: { text: 'Ce formă are semicercul?', var: ['jumătate de cerc', 'un pătrat', 'o linie dreaptă'], corect: 'jumătate de cerc', bine: 'Bravo!', rau: 'Semicercul e jumătate de cerc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ne putem întoarce printr-o săritură mică: la stânga, la dreapta sau înapoi, aterizând ușor pe vârfuri.' },
  { c: 'B', q: { text: 'Cum aterizăm după săritură?', var: ['ușor, pe vârfuri', 'pe genunchi', 'pe spate'], corect: 'ușor, pe vârfuri', bine: 'Corect! Ca un iepuraș.', rau: 'Aterizăm ușor, pe vârfurile picioarelor.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: linia e umăr lângă umăr, coloana e unul după altul, cercul e de mână.', s: { obiecte: [], card: { titlu: '⭐ Formațiile', randuri: ['Linia: unul lângă altul', 'Coloana: unul după altul', 'Cercul și semicercul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Linia: umăr lângă umăr. Coloana: unul în spatele altuia. Cercul: de mână, ne vedem fețele.' });
  return [
    e('Umăr lângă umăr stăm în...', null, 'linie', ['coloană', 'cerc']),
    e('🚂 Ca vagoanele trenului stăm în...', 'Ca vagoanele trenului, în ce formație stăm?', 'coloană', ['linie', 'semicerc']),
    e('⭕ În ce formație ne vedem toți fețele?', 'În ce formație ne vedem toți fețele?', 'cerc', ['coloană', 'linie']),
    e('Jumătate de cerc este...', null, 'semicercul', ['coloana', 'linia']),
    e('Ne întoarcem printr-o mică...', null, 'săritură', ['alergare lungă', 'cădere']),
  ];
}

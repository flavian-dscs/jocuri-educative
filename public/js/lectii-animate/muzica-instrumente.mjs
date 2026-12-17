// Muzică și mișcare, clasa a II-a: Sunete muzicale instrumentale – toba, pianul, vioara.
// Jocurile „Ghicește instrumentul!” și „De unde se aude?” (competențele 1.1 și 1.2). Profesor: Noti.
// Sunetele instrumentelor sunt în /audio/sunete/instrumente/ (pasul le cântă după replică).
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'muzica-instrumente', titlu: 'Ghicește instrumentul: toba, pianul, vioara', icon: '🎵', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: '2-muzica-instrumente-2', joc: '/games/quiz-arena/', programa: ['2-muzica-ghiceste-instrumentul'] };
export const CAPITOLE = ['Pornim', 'Ascultăm instrumentele', 'Ghicește instrumentul!', 'De unde se aude?', 'Regula'];

const S = (f) => `instrumente/${f}.mp3`;
const TOBA = { k: 'toba', e: '🥁', l: 'toba', x: 140, y: 150, m: 100 };
const PIAN = { k: 'pian', e: '🎹', l: 'pianul', x: 312, y: 150, m: 100 };
const VIOARA = { k: 'vioara', e: '🎻', l: 'vioara', x: 484, y: 150, m: 100 };
const TREI = [TOBA, PIAN, VIOARA];
const ASCUNS = [{ k: 'ochi', e: '🙈', x: 312, y: 110, m: 110 }, { k: 'ureche', e: '👂', l: 'ascultă bine', x: 312, y: 250, m: 70 }];
const STANGA = { k: 'st', w: '⬅️ stânga', box: true, m: 30, x: 150, y: 200 };
const DREAPTA = { k: 'dr', w: 'dreapta ➡️', box: true, m: 30, x: 474, y: 200 };
const VAR = ['toba', 'pianul', 'vioara'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm trei instrumente muzicale: toba, pianul și vioara.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'Și o să le recunosc doar după sunet?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Mai întâi le ascultăm pe rând. Aceasta este toba. Ascultă!', sunet: S('toba'), s: { obiecte: cu(TREI, 'toba', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Toba bate ritmul: bum, bum, bum! O lovim cu bețele.' },
  { c: 'B', poza: 'arata', t: 'Acesta este pianul. Apăsăm clapele și se aude așa:', sunet: S('pian'), s: { obiecte: cu(TREI, 'pian', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și aceasta este vioara. Frecăm corzile cu arcușul, iar ea cântă lin, ca o voce.', sunet: S('vioara'), s: { obiecte: cu(TREI, 'vioara', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fiecare are sunetul lui! Pe toate le recunosc!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Atunci jucăm „Ghicește instrumentul!”. Închide ochii și ascultă bine.', s: { obiecte: ASCUNS } },
  { c: 'B', q: { text: '🔊 Ce instrument ai auzit?', rostit: 'Ascultă! Ce instrument ai auzit?', sunet: S('pian'), var: VAR, corect: 'pianul', bine: 'Bravo! Ai auzit pianul.', rau: 'A fost pianul. Ascultă-i notele clare, de la clape.' } },
  { c: 'B', q: { text: '🔊 Ce instrument ai auzit acum?', rostit: 'Ascultă din nou! Ce instrument ai auzit acum?', sunet: S('toba'), var: VAR, corect: 'toba', bine: 'Corect! Toba face bum, bum!', rau: 'A fost toba. Bate ritmul: bum, bum!' } },
  { c: 'B', q: { text: '🔊 Și acum?', rostit: 'Și acum? Ce instrument ai auzit?', sunet: S('vioara'), var: VAR, corect: 'vioara', bine: 'Excelent! Vioara cântă lin, cu arcușul.', rau: 'A fost vioara. Ea cântă lin, ca o voce.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum alt joc: „De unde se aude?”. Sunetul vine din stânga sau din dreapta. Ascultă!', s: { obiecte: [STANGA, DREAPTA, { ...ASCUNS[1], y: 110 }] } },
  { c: 'B', q: { text: '🔊 De unde se aude toba?', rostit: 'De unde se aude toba?', sunet: S('toba-stanga'), var: ['din stânga', 'din dreapta'], corect: 'din stânga', bine: 'Da! Toba s-a auzit din stânga.', rau: 'Toba s-a auzit din stânga. Mai ascultă o dată!' }, s: { obiecte: [STANGA, DREAPTA] } },
  { c: 'B', q: { text: '🔊 De unde se aude pianul?', rostit: 'Și pianul? De unde se aude?', sunet: S('pian-dreapta'), var: ['din stânga', 'din dreapta'], corect: 'din dreapta', bine: 'Corect! Pianul s-a auzit din dreapta.', rau: 'Pianul s-a auzit din dreapta.' }, s: { obiecte: [STANGA, DREAPTA] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare instrument are sunetul lui, iar urechile ne spun și de unde vine.', s: { obiecte: [], card: { titlu: '⭐ Ghicește instrumentul!', randuri: ['Toba: bum, bum! O lovim cu bețele', 'Pianul: note clare, de la clape', 'Vioara: cântă lin, cu arcușul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, sunet) => ({ q, rostit, var: [corect, ...alte], corect, sunet, ajutor: 'Toba bate ritmul, pianul are note clare, vioara cântă lin, cu arcușul.' });
  return [
    e('🔊 Ce instrument ai auzit?', 'Ascultă! Ce instrument ai auzit?', 'toba', ['pianul', 'vioara'], S('toba')),
    e('🔊 Ce instrument ai auzit?', 'Ascultă! Ce instrument ai auzit?', 'pianul', ['toba', 'vioara'], S('pian')),
    e('🔊 Ce instrument ai auzit?', 'Ascultă! Ce instrument ai auzit?', 'vioara', ['toba', 'pianul'], S('vioara')),
    e('Ce instrument are clape?', 'Ce instrument are clape?', 'pianul', ['toba', 'vioara']),
    e('La ce instrument folosim arcușul?', 'La ce instrument folosim arcușul?', 'vioara', ['toba', 'pianul']),
    e('Ce instrument lovim cu bețele?', 'Ce instrument lovim cu bețele?', 'toba', ['vioara', 'pianul']),
  ];
}

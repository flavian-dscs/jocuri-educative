// Muzică și mișcare, clasa pregătitoare: Tare, încet sau mediu: nuanțele. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-tare-incet', titlu: 'Tare, încet sau mediu', icon: '🔊', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-tare-incet'] };
export const CAPITOLE = ['Pornim', 'Tare și încet', 'Mediu', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Același cântec poate fi cântat tare, încet sau la mijloc. Acestea se numesc nuanțe.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Leul rage tare. Șoricelul chițăie încet.', s: { obiecte: rand([['leu', '🦁', 'tare'], ['soarece', '🐭', 'încet']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Cântecul de leagăn îl cântăm încet, ca să adoarmă bebelușul. Un marș vesel îl cântăm mai tare.', s: { obiecte: rand([['bebe', '👶'], ['tobe', '🥁']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum cântăm cântecul de leagăn?', var: ['încet', 'foarte tare'], corect: 'încet', bine: 'Corect! Încet, ca să nu-l trezim pe bebeluș.', rau: 'Cântecul de leagăn se cântă încet.' }, s: { obiecte: [{ k: 'd', e: '👶', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Între tare și încet e mediu: nici prea tare, nici prea încet, așa cum vorbim în clasă.' },
  { c: 'C', poza: 'bucuros', t: 'Pot să arăt cu mâinile: sus e tare, jos e încet!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună! Mâinile sus: tare. La mijloc: mediu. Jos: încet.' },
  { c: 'B', q: { text: 'Cum vorbim în clasă?', var: ['mediu', 'strigând', 'în șoaptă tot timpul'], corect: 'mediu', bine: 'Bravo! Ne aud toți, fără să strigăm.', rau: 'În clasă vorbim cu voce medie.' } },
  { c: 'B', q: { text: 'Cine face un sunet tare?', var: ['leul care rage', 'șoricelul', 'fluturele'], corect: 'leul care rage', bine: 'Corect! Leul rage tare.', rau: 'Leul rage tare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: cântăm tare, mediu sau încet, după cum ne cere cântecul.', s: { obiecte: [], card: { titlu: '⭐ Nuanțele', randuri: ['Tare: ca leul', 'Mediu: ca în clasă', 'Încet: ca la leagăn'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tare ca leul, mediu ca în clasă, încet ca la cântecul de leagăn.' });
  return [
    e('🐭 Șoricelul chițăie...', 'Cum chițăie șoricelul?', 'încet', ['tare']),
    e('Când doarme bebelușul, vorbim...', null, 'încet', ['tare', 'strigând']),
    e('Mâinile sus înseamnă...', null, 'tare', ['încet', 'mediu']),
    e('Tare, mediu și încet se numesc...', null, 'nuanțe', ['culori', 'animale']),
    e('🥁 Un marș vesel îl cântăm mai...', 'Un marș vesel îl cântăm mai tare sau mai încet?', 'tare', ['încet']),
  ];
}

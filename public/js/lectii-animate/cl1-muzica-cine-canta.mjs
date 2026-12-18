// Muzică și mișcare, clasa I: Cine cântă? Recunoaștem vocea de bărbat, de femeie, de copil sau un instrument. Profesor: Noti.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-muzica-cine-canta', titlu: 'Cine cântă? Voci și instrumente', icon: '🗣️', clasa: 1, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['1-muzica-cine-canta'] };
export const CAPITOLE = ['Pornim', 'Vocile oamenilor', 'Instrumentele', 'Ghicim', 'Regula'];

const VOCI = rand([['barbat', '👨', 'bărbat'], ['femeie', '👩', 'femeie'], ['copil', '🧒', 'copil']], 160, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi ascultăm și ghicim cine cântă: un bărbat, o femeie, un copil sau un instrument?', s: { obiecte: [{ k: 'd', e: '🎧', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Nu au toți oamenii aceeași voce?' },
  { c: 'B', poza: 'bucuros', t: 'Deloc! Fiecare om are vocea lui, la fel cum are chipul lui. Dar putem recunoaște câteva feluri de voci.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Vocea de bărbat e mai groasă și mai joasă, ca vocea unui tată sau a unui bunic.', s: { obiecte: [{ k: 'barbat', e: '👨', l: 'bărbat', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Vocea de femeie e mai subțire și mai înaltă decât a bărbatului, ca vocea unei mame sau a unei bunici.', s: { obiecte: [{ k: 'femeie', e: '👩', l: 'femeie', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Vocea de copil e subțire, ușoară și luminoasă. E vocea ta și a colegilor tăi!', s: { obiecte: VOCI } },
  { c: 'B', q: { text: 'Ce voce este de obicei cea mai groasă?', var: ['vocea de bărbat', 'vocea de copil', 'vocea de femeie'], corect: 'vocea de bărbat', bine: 'Corect! Vocea de bărbat e groasă și joasă.', rau: 'De obicei, vocea de bărbat este cea mai groasă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori nu cântă niciun om, ci un instrument: pianul, vioara, chitara sau fluierul. Instrumentul cântă melodia fără cuvinte.', s: { obiecte: rand([['pian', '🎹', 'pianul'], ['vioara', '🎻', 'vioara'], ['chitara', '🎸', 'chitara'], ['fluier', '🪈', 'fluierul']], 160, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Deci dacă aud o melodie fără cuvinte, poate e un instrument!' },
  { c: 'B', poza: 'bucuros', t: 'Bine gândit! Iar dacă auzim și cuvinte, ascultăm vocea: e groasă, mai subțire sau de copil?' },
  { c: 'B', q: { text: 'Auzi o melodie fără cuvinte. Cine cântă, probabil?', var: ['un instrument', 'un cor cu versuri'], corect: 'un instrument', bine: 'Corect! Instrumentele cântă fără cuvinte.', rau: 'O melodie fără cuvinte e cântată, de obicei, de un instrument.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ghicim! Ascultă descrierea și spune cine cântă.', s: { obiecte: [{ k: 'd', e: '❓', x: 312, y: 170, m: 130 }] } },
  { c: 'B', q: { text: 'O voce groasă și joasă cântă un cântec de leagăn. Cine cântă?', var: ['un bărbat', 'un copil', 'un clopoțel'], corect: 'un bărbat', bine: 'Bravo! Vocea groasă și joasă e de bărbat.', rau: 'Vocea groasă și joasă este a unui bărbat.' } },
  { c: 'B', q: { text: 'O voce subțire și veselă cântă la serbarea clasei întâi. Cine cântă?', var: ['un copil', 'un bunic', 'o tobă'], corect: 'un copil', bine: 'Corect! E o voce de copil.', rau: 'Vocea subțire și luminoasă, de la serbarea clasei, este a unui copil.' } },
  { c: 'B', q: { text: 'Se aude o melodie lină, fără cuvinte, cântată cu arcușul. Cine cântă?', var: ['vioara', 'o femeie', 'toba'], corect: 'vioara', bine: 'Bravo! Vioara cântă cu arcușul.', rau: 'Cu arcușul cântă vioara.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ascultăm cu atenție și recunoaștem cine cântă după voce sau după instrument.', s: { obiecte: [], card: { titlu: '⭐ Cine cântă?', randuri: ['Bărbat: voce groasă și joasă', 'Femeie și copil: voci mai subțiri', 'Instrumentul: melodie fără cuvinte'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Vocea de bărbat e groasă și joasă, a femeii e mai subțire, a copilului e subțire și luminoasă. Instrumentul cântă fără cuvinte.' });
  return [
    e('Vocea bunicului este, de obicei...', null, 'groasă', ['subțire', 'de clopoțel']),
    e('Vocea colegilor de clasă este o voce de...', null, 'copil', ['bărbat', 'instrument']),
    e('Instrumentul cântă melodia...', null, 'fără cuvinte', ['cu versuri', 'doar noaptea']),
    e('🎻 Ce instrument cântă cu arcușul?', 'Ce instrument cântă cu arcușul?', 'vioara', ['pianul', 'toba']),
    e('Față de vocea tatălui, vocea mamei e de obicei mai...', null, 'subțire', ['groasă', 'joasă']),
    e('Cum aflăm cine cântă?', null, 'ascultând cu atenție', ['după haine', 'privind pe geam']),
  ];
}

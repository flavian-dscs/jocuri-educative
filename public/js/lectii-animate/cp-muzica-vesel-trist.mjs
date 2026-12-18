// Muzică și mișcare, clasa pregătitoare: Cântec vesel, cântec trist. Profesor: Noti.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-muzica-vesel-trist', titlu: 'Cântec vesel, cântec trist', icon: '😊', clasa: 0, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-muzica-vesel-trist'] };
export const CAPITOLE = ['Pornim', 'Vesel', 'Trist', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Muzica ne poate face veseli sau ne poate întrista. Azi ascultăm cum se simte un cântec.', s: { obiecte: rand([['vesel', '😄'], ['trist', '😢']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cântecul vesel e de obicei repede și săltăreț. Ne vine să batem din palme și să dansăm.', s: { obiecte: rand([['dans', '💃'], ['palme', '👏']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'La cântecele vesele îmi vine să sar!' },
  { c: 'B', q: { text: 'Cum este de obicei un cântec vesel?', var: ['repede și săltăreț', 'rar și apăsat', 'fără sunet'], corect: 'repede și săltăreț', bine: 'Corect! Ne vine să dansăm.', rau: 'Cântecul vesel e repede și săltăreț.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cântecul trist e mai rar și mai încet, ca o ploaie liniștită. Ne face să stăm și să ascultăm.', s: { obiecte: [{ k: 'd', e: '🌧️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Și cântecul de leagăn e liniștit. Nu e trist, dar ne liniștește și ne adoarme.' },
  { c: 'B', q: { text: 'Cum este de obicei un cântec trist?', var: ['rar și încet', 'repede și tare', 'cu chiote'], corect: 'rar și încet', bine: 'Bravo! Ai simțit bine muzica.', rau: 'Cântecul trist e rar și încet.' } },
  { c: 'B', q: { text: 'La o petrecere de ziua ta cântăm un cântec...', var: ['vesel', 'trist'], corect: 'vesel', bine: 'Corect! E zi de bucurie.', rau: 'La o petrecere cântăm un cântec vesel.' }, s: { obiecte: [{ k: 'd', e: '🎉', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Când asculți un cântec, întreabă-te: cum mă face să mă simt? Și poți arăta cu fața: zâmbet sau tristețe.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: muzica are și ea emoții. Repede și săltăreț e vesel; rar și încet e trist.', s: { obiecte: [], card: { titlu: '⭐ Emoția muzicii', randuri: ['Vesel: repede, săltăreț', 'Trist: rar, încet', 'Cum mă simt ascultând?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cântecul vesel e repede și săltăreț; cântecul trist e rar și încet.' });
  return [
    e('💃 La ce fel de cântec ne vine să dansăm?', 'La ce fel de cântec ne vine să dansăm?', 'vesel', ['trist']),
    e('Un cântec rar și încet este de obicei...', null, 'trist', ['vesel']),
    e('🎉 La serbarea de sfârșit de an cântăm...', 'La serbarea de sfârșit de an cântăm vesel sau trist?', 'vesel', ['trist']),
    e('Cântecul de leagăn ne...', null, 'liniștește', ['sperie', 'trezește']),
    e('Cântecul săltăreț este...', null, 'repede', ['foarte rar', 'mut']),
  ];
}

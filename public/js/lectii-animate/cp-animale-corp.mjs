// Matematică și explorarea mediului, clasa pregătitoare: Animale; părți componente (cap, trunchi, membre; blană, pene, solzi; aripi, înotătoare). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-animale-corp', titlu: 'Părțile corpului la animale', icon: '🐈', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-partile-animalelor'] };
export const CAPITOLE = ['Pornim', 'Corpul', 'Blană, pene, solzi', 'Cum se mișcă', 'Regula'];

const et = (k, w, x, y) => ({ k, w, box: true, m: 22, x, y, bg: '#fde68a' });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi ne uităm cu atenție la animale: ce părți are corpul lor.' },
  { c: 'C', poza: 'bucuros', t: 'Pisica mea are mustăți și coadă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca și noi, animalele au cap, trunchi și membre. Pisica are patru picioare, o coadă lungă, mustăți și blană moale.', s: { obiecte: [{ k: 'an', e: '🐈', x: 312, y: 170, m: 200 }, et('e1', 'capul', 130, 80), et('e2', 'trunchiul', 130, 180), et('e3', 'picioarele', 490, 290), et('e4', 'coada', 490, 90)] } },
  { c: 'B', q: { text: 'Câte picioare are pisica?', var: [4, 2, 6], corect: 4, bine: 'Bravo! Pisica are patru picioare.', rau: 'Numără: două în față, două în spate. Sunt patru.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Corpul animalelor este acoperit diferit: pisica are blană, pasărea are pene, iar peștele are solzi.', s: { obiecte: rand([['a1', '🐈', 'blană'], ['a2', '🐦', 'pene'], ['a3', '🐟', 'solzi']], 150, { m: 90 }) } },
  { c: 'B', q: { text: '🐦 Cu ce este acoperit corpul păsării?', rostit: 'Cu ce este acoperit corpul păsării?', var: ['cu pene', 'cu solzi', 'cu blană'], corect: 'cu pene', bine: 'Corect! Păsările au pene.', rau: 'Păsările au corpul acoperit cu pene.' }, s: { obiecte: [{ k: 'd', e: '🐦', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Animalele se mișcă în feluri diferite: pasărea zboară cu aripile, peștele înoată cu înotătoarele, iar calul aleargă pe patru picioare.', s: { obiecte: rand([['m1', '🦅', 'aripi'], ['m2', '🐠', 'înotătoare'], ['m3', '🐎', 'picioare']], 150, { m: 90 }) } },
  { c: 'B', q: { text: '🐟 Cu ce înoată peștele?', rostit: 'Cu ce înoată peștele?', var: ['cu înotătoarele', 'cu aripile', 'cu picioarele'], corect: 'cu înotătoarele', bine: 'Bravo! Peștele înoată cu înotătoarele și cu coada.', rau: 'Peștele nu are picioare: înoată cu înotătoarele.' }, s: { obiecte: [{ k: 'd', e: '🐟', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce are pasărea, dar nu are câinele?', var: ['aripi', 'cap', 'ochi'], corect: 'aripi', bine: 'Corect! Pasărea are aripi și cioc.', rau: 'Amândoi au cap și ochi, dar numai pasărea are aripi.' }, s: { obiecte: [{ k: 'p', e: '🐦', x: 200, y: 150, m: 100 }, { k: 'c', e: '🐕', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: '🐓 Câte picioare are cocoșul?', rostit: 'Câte picioare are cocoșul?', var: [2, 4, 6], corect: 2, bine: 'Bravo! Păsările au două picioare.', rau: 'Cocoșul este pasăre: are două picioare și două aripi.' }, s: { obiecte: [{ k: 'd', e: '🐓', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: animalele au cap, trunchi și membre. Unele au blană, altele pene sau solzi.', s: { obiecte: [], card: { titlu: '⭐ Corpul animalelor', randuri: ['cap, trunchi, membre', 'blană, pene sau solzi', 'aripi, înotătoare, picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Păsările au pene și aripi, peștii au solzi și înotătoare, mamiferele au blană.' });
  return [
    e('Corpul peștelui este acoperit cu:', 'solzi', ['pene', 'blană']),
    e('Oaia are corpul acoperit cu:', 'lână', ['pene', 'solzi']),
    e('Cu ce zboară fluturele?', 'cu aripile', ['cu coada', 'cu picioarele']),
    e('Câte picioare are câinele?', 4, [2, 6]),
    e('Ce parte lungă are elefantul pe față?', 'trompa', ['ciocul', 'aripile']),
    e('Cocoșul are:', 'cioc și pene', ['trompă și solzi', 'blană și coarne']),
  ];
}

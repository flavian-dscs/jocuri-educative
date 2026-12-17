// Matematică și explorarea mediului, clasa pregătitoare: Fenomene ale naturii – ploaie, ninsoare, vânt, fulger, tunet. Profesor: Labo.
// Sunetele (ploaie, vânt, tunet) sunt în /audio/sunete/natura/.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cp-fenomene', titlu: 'Fenomenele naturii: ploaia, ninsoarea, vântul, fulgerul, tunetul', icon: '⛈️', clasa: 0, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['0-matematica-fenomene-natura'] };
export const CAPITOLE = ['Pornim', 'Ploaia și ninsoarea', 'Vântul', 'Fulgerul și tunetul', 'Regula'];

const S = (n) => `natura/${n}.mp3`;
const VAR = ['ploaia', 'vântul', 'tunetul'];
const unul = (e) => [{ k: 'd', e, x: 312, y: 150, m: 130 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre fenomenele naturii: ploaia, ninsoarea, vântul, fulgerul și tunetul.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi e puțin frică de tunet...' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ploaia cade din nori ca picături de apă. Ascultă cum sună!', sunet: S('ploaie'), s: { obiecte: unul('🌧️') } },
  { c: 'B', poza: 'arata', t: 'Când e foarte frig, apa din nori cade ca fulgi de zăpadă: ninge.', s: { obiecte: rand([['p', '🌧️', 'plouă'], ['n', '🌨️', 'ninge']], 150, { m: 100 }) } },
  { c: 'B', q: { text: '❄️ Când ninge?', rostit: 'Când ninge?', var: ['când e frig', 'când e foarte cald', 'vara, la prânz'], corect: 'când e frig', bine: 'Bravo! Ninge când e frig, de obicei iarna.', rau: 'Zăpada cade când e frig, iarna.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vântul este aerul care se mișcă. Nu-l vedem, dar îl auzim și vedem cum mișcă frunzele, norii și zmeul. Ascultă!', sunet: S('vant'), s: { obiecte: rand([['v1', '🌬️', 'vântul'], ['v2', '🍃', 'frunze'], ['v3', '🪁', 'zmeul']], 150, { m: 84 }) } },
  { c: 'B', q: { text: '🔊 Ce auzi?', rostit: 'Ascultă! Ce auzi?', sunet: S('vant'), var: VAR, corect: 'vântul', bine: 'Corect! Este vântul, care șuieră printre copaci.', rau: 'Este vântul: aerul care se mișcă și șuieră.' }, s: { obiecte: unul('👂') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În timpul furtunii, pe cer apare fulgerul, o lumină foarte puternică. După el se aude tunetul, un bubuit mare. Ascultă!', sunet: S('tunet'), s: { obiecte: rand([['f1', '⛈️', 'furtună'], ['f2', '⚡', 'fulgerul']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Întâi vedem fulgerul, apoi auzim tunetul. Nu trebuie să ne fie frică dacă stăm în casă, la adăpost.', s: { obiecte: rand([['f2', '⚡', '1. fulgerul'], ['t', '🔊', '2. tunetul'], ['c', '🏠', 'stăm în casă']], 150, { m: 84 }) } },
  { c: 'B', q: { text: '🔊 Ce auzi acum?', rostit: 'Ascultă din nou! Ce auzi acum?', sunet: S('tunet'), var: VAR, corect: 'tunetul', bine: 'Bravo! Este tunetul, după fulger.', rau: 'Bubuitul acela mare este tunetul.' }, s: { obiecte: unul('👂') } },
  { c: 'B', q: { text: 'Ce facem când e furtună cu fulgere?', var: ['stăm în casă', 'stăm sub un copac înalt', 'ne jucăm în lac'], corect: 'stăm în casă', bine: 'Corect! În casă suntem în siguranță.', rau: 'Pe furtună stăm în casă, nu sub copaci și nu în apă.' }, s: { obiecte: unul('🏠') } },
  { c: 'C', poza: 'bucuros', t: 'Atunci nu-mi mai e frică: stau în casă, la adăpost!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ploaia și ninsoarea cad din nori, vântul este aer care se mișcă, iar după fulger vine tunetul.', s: { obiecte: [], card: { titlu: '⭐ Fenomenele naturii', randuri: ['🌧️ ploaia, 🌨️ ninsoarea', '🌬️ vântul: aerul care se mișcă', '⚡ fulgerul, apoi tunetul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, sunet) => ({ q, var: [corect, ...alte], corect, ajutor: 'Ploaia și ninsoarea cad din nori. Vântul e aer care se mișcă. După fulger vine tunetul.', ...(sunet ? { sunet: S(sunet), rostit: 'Ascultă! Ce auzi?' } : {}) });
  return [
    e('Aerul care se mișcă se numește:', 'vânt', ['ploaie', 'zăpadă']),
    e('🔊 Ce auzi?', 'ploaia', ['vântul', 'tunetul'], 'ploaie'),
    e('După fulger se aude:', 'tunetul', ['clopoțelul', 'cântecul păsărilor']),
    e('Iarna, din nori cad:', 'fulgi de zăpadă', ['frunze', 'flori']),
    e('Când tună și fulgeră, stăm:', 'în casă', ['sub un copac', 'în lac']),
    e('🪁 Ce înalță zmeul?', 'vântul', ['ploaia', 'ninsoarea']),
  ];
}

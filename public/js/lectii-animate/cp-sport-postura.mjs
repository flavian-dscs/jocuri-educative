// Educație fizică, clasa pregătitoare: Postura corectă: cum stăm drept. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-postura', titlu: 'Postura corectă', icon: '🧍', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['0-educatie-fizica-postura-corecta'] };
export const CAPITOLE = ['Pornim', 'În picioare', 'În bancă', 'Ghiozdanul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Postura înseamnă felul în care ne ținem corpul. O postură corectă ne ajută spatele să crească drept.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În picioare: capul sus, umerii trași ușor înapoi, burtica strânsă și greutatea pe ambele picioare.', s: { obiecte: [{ k: 'd', e: '🧍', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Un truc: imaginează-ți că un fir te trage ușor în sus, din creștetul capului.' },
  { c: 'B', q: { text: 'Cum ținem capul când stăm corect?', var: ['sus', 'în piept', 'pe umăr'], corect: 'sus', bine: 'Corect! Capul sus, privirea înainte.', rau: 'Capul îl ținem sus.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În bancă: spatele lipit de spătar, tălpile pe podea, iar caietul la o palmă distanță de ochi.', s: { obiecte: rand([['scaun', '🪑'], ['caiet', '📓']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Uneori mă aplec mult peste caiet...' },
  { c: 'B', poza: 'bucuros', t: 'Atunci îți aduci aminte de firul magic și te îndrepți. Așa nu te dor nici spatele, nici ochii.' },
  { c: 'B', q: { text: 'Unde stau tălpile când scriem în bancă?', var: ['pe podea', 'pe scaun', 'în aer'], corect: 'pe podea', bine: 'Bravo!', rau: 'Tălpile stau pe podea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ghiozdanul îl purtăm pe ambii umeri, nu doar pe unul, și nu îl umplem cu lucruri de care nu avem nevoie.', s: { obiecte: [{ k: 'd', e: '🎒', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum purtăm ghiozdanul?', var: ['pe ambii umeri', 'pe un singur umăr', 'târât pe jos'], corect: 'pe ambii umeri', bine: 'Corect! Greutatea se împarte egal.', rau: 'Ghiozdanul se poartă pe ambii umeri.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: capul sus, spatele drept, ghiozdanul pe ambii umeri!', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Capul sus, umerii înapoi', 'În bancă: spatele lipit', 'Ghiozdanul pe ambii umeri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Stăm cu capul sus și spatele drept; în bancă, spatele lipit și tălpile pe podea; ghiozdanul pe ambii umeri.' });
  return [
    e('În bancă, spatele stă lipit de...', null, 'spătar', ['bancă', 'coleg']),
    e('📓 Caietul stă la ce distanță de ochi?', 'Caietul stă la ce distanță de ochi?', 'o palmă', ['un deget', 'un metru']),
    e('🎒 Ghiozdanul îl purtăm pe...', 'Ghiozdanul pe ce îl purtăm?', 'ambii umeri', ['un umăr', 'cap']),
    e('Felul în care ne ținem corpul se numește...', null, 'postură', ['culoare', 'gustare']),
    e('Umerii îi ținem trași ușor...', null, 'înapoi', ['în față', 'în sus, la urechi']),
  ];
}

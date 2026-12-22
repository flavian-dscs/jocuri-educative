// Aventuri în lumea sunetelor (opțional), clasa pregătitoare: Tare, încet sau mediu: intensitatea. Profesor: Noti.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt0-sunete-tare-incet', titlu: 'Tare, încet sau mediu: intensitatea', icon: '🔊', clasa: 0, materie: 'aventuri-lumea-sunetelor', mascota: 'noti', catalog: null, joc: '/games/quiz-arena/', programa: ['0-aventuri-lumea-sunetelor-tare-incet'] };
export const CAPITOLE = ['Pornim', 'Tare și încet', 'Mediu', 'Jocul palmelor', 'Regula'];

const TREI = [
  { k: 'tare', box: true, w: '●', c: '#e53935', bg: 'transparent', l: 'tare', x: 150, y: 150, m: 120 },
  { k: 'mediu', box: true, w: '●', c: '#fb8c00', bg: 'transparent', l: 'mediu', x: 312, y: 150, m: 76 },
  { k: 'incet', box: true, w: '●', c: '#43a047', bg: 'transparent', l: 'încet', x: 474, y: 150, m: 40 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Azi aflăm că sunetele pot fi tari, încete sau mijlocii.', s: { obiecte: [{ k: 'difuzor', e: '🔊', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică mijlocii?' },
  { c: 'B', poza: 'bucuros', t: 'Stai să vezi! Mai întâi ascultăm sunetele tari și pe cele încete.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Tunetul bubuie tare. Și toba, când batem cu putere, sună tare.', s: { obiecte: rand([['tunet', '⛈️', 'tare'], ['toba', '🥁', 'tare']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Șoapta se aude încet. Și pisica, când toarce lângă tine, face un sunet încet.', s: { obiecte: rand([['soapta', '🤫', 'încet'], ['pisica', '🐈', 'încet']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Tunetul bubuie...', var: ['tare', 'încet'], corect: 'tare', bine: 'Corect! Tunetul sună tare.', rau: 'Tunetul are un sunet puternic. Sună tare.' }, s: { obiecte: [{ k: 'tunet', e: '⛈️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Când ne spunem un secret, vorbim...', var: ['încet, în șoaptă', 'tare, strigând'], corect: 'încet, în șoaptă', bine: 'Bravo! Secretul îl spunem în șoaptă.', rau: 'Un secret îl spunem încet, în șoaptă.' }, s: { obiecte: [{ k: 'soapta', e: '🤫', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Între tare și încet este mediu. Așa vorbim în clasă, cu colegii: nici strigăt, nici șoaptă.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Pe tablă desenăm sunetul tare cu un cerc mare, pe cel mediu cu un cerc mijlociu și pe cel încet cu un cerc mic.', s: { obiecte: cu(TREI, ['tare', 'mediu', 'incet'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cercul mic arată un sunet...', var: ['încet', 'tare', 'mediu'], corect: 'încet', bine: 'Corect! Cerc mic, sunet încet.', rau: 'Cercul mic arată sunetul încet. Cercul mare arată sunetul tare.' }, s: { obiecte: cu(TREI, 'incet', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum vorbim în clasă cu colegii?', var: ['mediu', 'foarte tare', 'deloc'], corect: 'mediu', bine: 'Bravo! Vorbim mediu, ca toți să ne audă liniștit.', rau: 'În clasă vorbim mediu: nici nu strigăm, nici nu șoptim.' }, s: { obiecte: cu(TREI, 'mediu', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum jocul palmelor! Când arăt cercul mare, bați tare din palme. La cel mijlociu, bați mediu. La cel mic, bați încet.', s: { obiecte: [...TREI, { k: 'palme', e: '👏', x: 312, y: 290, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Tare, mediu, încet! La cercul mic abia se aude.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Putem cânta un cântec încet, apoi tot mai tare. Dar nu strigăm niciodată: avem grijă de urechi și de voce.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, spune numele tău de trei ori: tare, mediu și încet. Ascultă cum se schimbă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: un sunet poate fi tare, mediu sau încet. Avem grijă de urechi și nu strigăm.', s: { obiecte: [], card: { titlu: '⭐ Tare, mediu, încet', randuri: ['Tare: ⛈️ tunetul', 'Mediu: vorbim în clasă', 'Încet: 🤫 șoapta'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tunetul e tare, șoapta e încet, iar vorbirea în clasă e mediu.' });
  return [
    e('⛈️ Tunetul sună...', 'Tunetul sună...', 'tare', ['încet', 'mediu']),
    e('🤫 Șoapta sună...', 'Șoapta sună...', 'încet', ['tare', 'mediu']),
    e('În clasă, cu colegii, vorbim...', null, 'mediu', ['strigând', 'deloc']),
    e('🔴 Cercul mare arată un sunet...', 'Cercul mare arată un sunet...', 'tare', ['încet', 'mediu']),
    e('🟢 Cercul mic arată un sunet...', 'Cercul mic arată un sunet...', 'încet', ['tare', 'mediu']),
    e('🐈 Pisica toarce...', 'Pisica toarce...', 'încet', ['tare', 'ca tunetul']),
    e('🥁 Batem cu putere în tobă. Sună...', 'Batem cu putere în tobă. Cum sună?', 'tare', ['încet', 'deloc']),
    e('Ca să avem grijă de urechi...', null, 'nu strigăm', ['strigăm mereu', 'batem tare']),
  ];
}

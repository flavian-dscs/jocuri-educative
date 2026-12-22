// Opțional „Educație pentru prevenirea riscului rutier”, clasa I: Drumul public – stradă, șosea, carosabil, trotuar,
// intersecție; strada pe care locuiesc; drumul spre școală. Profesor: Semi.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-rutier-drumul-public', titlu: 'Drumul public: stradă, șosea, trotuar, intersecție', icon: '🛣️', clasa: 1, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-prevenirea-riscului-rutier-drumul-public'] };
export const CAPITOLE = ['Pornim', 'Strada și șoseaua', 'Carosabil și trotuar', 'Intersecția', 'Drumul meu', 'Regula'];

const CASE = rand([['c1', '🏠'], ['c2', '🏫'], ['c3', '🏪'], ['c4', '🏡']], 50, { m: 54 });
const TROT_SUS = { k: 'trotSus', w: 'trotuar', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 120, m: 24 };
const CAROS = { k: 'caros', w: '🚗   carosabil   🚌', box: true, bg: '#455a64', c: '#fff', x: 312, y: 195, m: 28 };
const TROT_JOS = { k: 'trotJos', w: 'trotuar', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 270, m: 24 };
const STRADA = [...CASE, TROT_SUS, CAROS, TROT_JOS];
const INTERSECTIE = [
  { k: 'cruce', w: '✚', x: 312, y: 175, m: 260, c: '#607d8b' },
  { k: 'm1', e: '🚗', x: 120, y: 190, m: 54 },
  { k: 'm2', e: '🚕', x: 300, y: 60, m: 54 },
  { k: 'm3', e: '🚌', x: 510, y: 160, m: 54 },
  { k: 'et', w: 'intersecție', box: true, bg: '#fff9c4', c: '#333', x: 470, y: 300, m: 24 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi aflăm din ce este făcut drumul pe care mergem în fiecare zi.' },
  { c: 'C', poza: 'gandeste', t: 'Drumul? Eu știu doar că pe el merg mașinile.' },
  { c: 'B', poza: 'arata', t: 'Pe drum merg mașini, dar și oameni. Hai să cunoaștem, pe rând, fiecare parte a drumului!', s: { obiecte: [{ k: 'drum', e: '🛣️', x: 312, y: 170, m: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Drumul public este drumul pe care poate circula oricine: oameni, biciclete, mașini. În oraș sau în sat, drumul dintre case se numește stradă.', s: { obiecte: [...CASE, { k: 'str', w: 'stradă', box: true, bg: '#455a64', c: '#fff', x: 312, y: 190, m: 32 }, { k: 'om', e: '🚶', x: 150, y: 290, m: 60 }, { k: 'bic', e: '🚴', x: 470, y: 290, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Drumul care leagă un oraș de alt oraș, printre câmpuri și păduri, se numește șosea. Pe șosea, mașinile merg mai repede.', s: { obiecte: [{ k: 'p1', e: '🌳', x: 90, y: 110, m: 70 }, { k: 'p2', e: '🌾', x: 530, y: 110, m: 70 }, { k: 'sos', w: '🚗   șosea   🚚', box: true, bg: '#455a64', c: '#fff', x: 312, y: 200, m: 30 }, { k: 'p3', e: '🌲', x: 312, y: 300, m: 60 }] } },
  { c: 'B', q: { text: 'Cum se numește drumul dintre case, din oraș sau din sat?', var: ['stradă', 'șosea', 'curte'], corect: 'stradă', bine: 'Corect! Drumul dintre case, din localitate, este strada.', rau: 'Șoseaua leagă localitățile între ele, iar curtea este lângă casă. Drumul dintre case se numește stradă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Strada are mai multe părți. Partea din mijloc, pe care merg mașinile, se numește carosabil.', s: { obiecte: cu(STRADA, 'caros', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De o parte și de alta a carosabilului este trotuarul. El este puțin mai sus și este făcut pentru pietoni, adică pentru oamenii care merg pe jos.', s: { obiecte: cu(STRADA, ['trotSus', 'trotJos'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci eu, când merg pe jos, sunt pieton!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar locul pietonului este pe trotuar.', s: { obiecte: [...STRADA, { k: 'om', e: '🧒', x: 150, y: 270, m: 56 }] } },
  { c: 'B', q: { text: 'Pe ce parte a străzii merg pietonii?', var: ['pe trotuar', 'pe carosabil', 'printre mașini'], corect: 'pe trotuar', bine: 'Bravo! Trotuarul este locul pietonilor.', rau: 'Carosabilul este pentru mașini. Pietonii merg pe trotuar.' } },
  { c: 'B', poza: 'arata', t: 'Între trotuar și carosabil este bordura. Ea ne arată unde se termină locul nostru. Acolo ne oprim!', s: { obiecte: [{ k: 'trot', w: 'trotuar', box: true, bg: '#cfd8dc', c: '#37474f', x: 312, y: 110, m: 28 }, { k: 'bord', w: 'bordură', box: true, bg: '#fff', c: '#333', x: 312, y: 180, m: 24, lumina: true }, { k: 'car', w: 'carosabil', box: true, bg: '#455a64', c: '#fff', x: 312, y: 250, m: 28 }, { k: 'stop', e: '✋', x: 500, y: 180, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Unele drumuri, mai ales la sat, nu au trotuar. Atunci mergem pe marginea drumului, cât mai departe de mașini, împreună cu un adult.', s: { obiecte: [{ k: 'cas', e: '🏡', x: 120, y: 90, m: 70 }, { k: 'drum', w: 'drum fără trotuar', box: true, bg: '#795548', c: '#fff', x: 312, y: 200, m: 26 }, { k: 'om', e: '👩‍👧', x: 500, y: 290, m: 64 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Locul unde două sau mai multe drumuri se întâlnesc și se încrucișează se numește intersecție.', s: { obiecte: INTERSECTIE } },
  { c: 'B', poza: 'arata', t: 'În intersecție vin mașini din mai multe părți. De aceea, acolo suntem foarte atenți și traversăm doar pe trecerea de pietoni.', s: { obiecte: cu(INTERSECTIE, ['m1', 'm2', 'm3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește locul unde se încrucișează două drumuri?', var: ['intersecție', 'trotuar', 'bordură'], corect: 'intersecție', bine: 'Corect! Acolo unde drumurile se întâlnesc este o intersecție.', rau: 'Trotuarul și bordura sunt părți ale străzii. Locul unde drumurile se încrucișează este intersecția.' } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Și pe drumul meu spre școală sunt toate acestea?', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Sigur! Gândește-te la strada pe care locuiești. Are trotuar? Este liniștită sau trec multe mașini? Unde este cea mai apropiată trecere de pietoni?', s: { obiecte: [{ k: 'casa', e: '🏠', l: 'strada mea', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu un părinte, desenează drumul tău de acasă până la școală. Pune pe desen casa, școala, străzile, trotuarele, intersecțiile și trecerile de pietoni.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 110, y: 200, m: 80 }, { k: 'drum', w: '· · · · · · · ·', x: 312, y: 200, m: 36, c: '#fef9c3' }, { k: 'scoala', e: '🏫', x: 514, y: 200, m: 80 }, { k: 'creion', e: '✏️', x: 312, y: 290, m: 50 }], creta: ['Drumul meu spre școală'], cretaY: 30 } },
  { c: 'B', q: { text: 'Ce parte a străzii este pentru mașini?', var: ['carosabilul', 'trotuarul', 'curtea'], corect: 'carosabilul', bine: 'Bravo! Mașinile merg pe carosabil.', rau: 'Trotuarul este al pietonilor, iar curtea e lângă casă. Mașinile merg pe carosabil.' }, s: { obiecte: STRADA, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Fac harta drumului meu, cu toate trecerile de pietoni!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte părțile drumului!', s: { obiecte: [], card: { titlu: '⭐ Drumul public', randuri: ['Strada – drumul dintre case', 'Șoseaua – drumul dintre localități', 'Carosabilul – pentru mașini', 'Trotuarul – pentru pietoni', 'Intersecția – unde se întâlnesc drumurile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Carosabilul e pentru mașini, trotuarul pentru pietoni. Intersecția e locul unde se întâlnesc drumurile.' });
  return [
    e('Pietonul este omul care...', 'merge pe jos', ['conduce mașina', 'zboară cu avionul']),
    e('Partea străzii pe care merg mașinile se numește...', 'carosabil', ['trotuar', 'bordură']),
    e('Partea străzii pentru pietoni se numește...', 'trotuar', ['carosabil', 'intersecție']),
    e('Drumul care leagă două orașe se numește...', 'șosea', ['trotuar', 'curte']),
    e('Locul unde se întâlnesc două drumuri este...', 'intersecția', ['trotuarul', 'bordura']),
    e('Marginea dintre trotuar și carosabil este...', 'bordura', ['zebra', 'intersecția']),
    e('Drumul dintre casele unui sat sau ale unui oraș este...', 'strada', ['pădurea', 'râul']),
    e('Unde te oprești înainte de carosabil?', 'pe trotuar, înainte de bordură', ['în mijlocul străzii', 'pe carosabil']),
    e('Drumul public este drumul pe care...', 'poate circula oricine', ['merg doar mașinile', 'nu merge nimeni']),
  ];
}

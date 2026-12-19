// Educație fizică, clasa a II-a: Gimnastică ritmică (balansări de brațe, întoarceri pe loc), pași aerobici noi (pasul V, pasul încrucișat) legați într-un complex, euritmie și dans popular (hora), în grup. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-aerobica-dans', titlu: 'Aerobică, euritmie și dans', icon: '💃', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/elasticul/', programa: ['2-educatie-fizica-aerobica-dans-euritmie'] };
export const CAPITOLE = ['Pornim', 'Ritmica', 'Pașii aerobici', 'Euritmie și dans', 'Regula'];

const PASI_NOI = coloanaCuv([['p1', 'Mers pe loc'], ['p2', 'Pasul V'], ['p3', 'Pasul încrucișat']], 110);
const TEMPO = rand([['lent', '🐢', 'muzică lentă'], ['rapid', '🐇', 'muzică rapidă']], 150, { m: 100 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut am numărat timpii până la opt și am făcut primii pași de aerobică. Azi învățăm balansări, întoarceri, pași noi și un dans în grup.', s: { obiecte: [{ k: 'd', e: '🎶', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'La gimnastica ritmică brațele se balansează lin, înainte și înapoi sau dintr-o parte în alta, ca o creangă în vânt. Cu o eșarfă ușoară în mână, balansarea se vede și mai frumos.', s: { obiecte: rand([['esarfa', '🎀', 'eșarfa'], ['creanga', '🌿', 'ca o creangă']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Întoarcerea pe loc: facem pași mici și ne rotim încet. Privim cât mai mult un punct din față, ca să nu amețim. Acasă alegem un loc liber, departe de mobilă.' },
  { c: 'C', poza: 'gandeste', t: 'De ce nu mă învârt repede, ca un titirez?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că amețești și poți cădea. Ne întoarcem încet, în ritmul muzicii, și ne oprim cu picioarele apropiate, în echilibru.' },
  { c: 'B', q: { text: 'Cum ne întoarcem pe loc?', var: ['încet, cu pași mici', 'repede, pe un picior', 'cu ochii închiși'], corect: 'încet, cu pași mici', bine: 'Corect! Așa nu amețim și nu cădem.', rau: 'Ne întoarcem încet, cu pași mici, privind un punct din față.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La aerobică învățăm pași noi. Pasul V: un picior pășește înainte și spre stânga, celălalt înainte și spre dreapta, apoi ne întoarcem pe rând la loc. Pe podea desenăm litera V.', s: { obiecte: cu(PASI_NOI, 'p2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul încrucișat: pas într-o parte, celălalt picior trece prin spatele lui, încă un pas în aceeași parte, apoi apropiem piciorul. Fiecare dintre acești pași ține patru timpi.', s: { obiecte: cu(PASI_NOI, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți timpi ține pasul încrucișat?', var: ['patru', 'doi', 'zece'], corect: 'patru', bine: 'Bravo! Pas, încrucișat, pas, apropiat: patru timpi.', rau: 'Pasul încrucișat ține patru timpi: pas, încrucișat, pas și apropiat.' } },
  { c: 'B', poza: 'arata', t: 'Pașii îi legăm într-un complex: opt timpi mers pe loc, opt timpi pasul V, opt timpi pasul încrucișat. Toată grupa începe odată și schimbă pasul odată.', s: { obiecte: PASI_NOI, creta: ['8 + 8 + 8 timpi, toți odată'], cretaY: 320 } },
  { c: 'C', poza: 'bucuros', t: 'Număr până la opt în gând și schimb pasul odată cu ceilalți!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Euritmia înseamnă mișcare frumoasă și armonioasă, care urmează muzica. Când muzica e lentă, mișcările sunt largi și lente. Când e rapidă, sunt mici și vioaie.', s: { creta: [], obiecte: TEMPO } },
  { c: 'B', q: { text: 'Muzica devine lentă. Cum ne mișcăm?', var: ['larg și lent', 'repede și mărunt', 'deloc'], corect: 'larg și lent', bine: 'Corect! Mișcarea urmează muzica.', rau: 'Pe muzică lentă ne mișcăm larg și lent.' } },
  { c: 'B', poza: 'arata', t: 'Și dansul! Hora e un dans popular românesc: ne prindem de mâini într-un cerc mare și pășim toți în același ritm. La horă nimeni nu rămâne pe dinafară.', s: { obiecte: [{ k: 'hora', e: '🧑‍🤝‍🧑', x: 312, y: 150, m: 120, l: 'hora, în cerc' }] } },
  { c: 'C', poza: 'bucuros', t: 'La horă ne ținem de mâini și pășim toți odată!' },
  { c: 'B', q: { text: 'Cum dansăm hora?', var: ['în cerc, de mână', 'fiecare separat', 'pe scaune'], corect: 'în cerc, de mână', bine: 'Bravo! Toți în cerc, în același ritm.', rau: 'Hora se dansează în cerc, ținându-ne de mâini.' } },
  { c: 'B', poza: 'arata', t: 'La final, ca după orice efort, ne liniștim: muzică lentă, respirăm adânc și ne întindem ușor.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: balansăm brațele lin, ne întoarcem încet, legăm pașii pe timpi și ne mișcăm după muzică, împreună cu grupa.', s: { obiecte: [], card: { titlu: '⭐ Pe muzică, în grup', randuri: ['Balansări line, întoarceri încete', 'Pasul V și pasul încrucișat, pe timpi', 'Euritmie: mișcarea urmează muzica', 'Hora: în cerc, în același ritm'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Balansăm brațele lin și ne întoarcem încet. Pasul V și pasul încrucișat țin câte patru timpi. La euritmie mișcarea urmează muzica, iar hora o dansăm în cerc.' });
  return [
    e('Brațele merg lin dintr-o parte în alta. Este o...', null, 'balansare', ['săritură', 'rostogolire']),
    e('La întoarcerea pe loc, ca să nu amețim, privim...', null, 'un punct din față', ['în sus', 'în jos']),
    e('Pe podea desenăm o literă. Ce pas facem?', null, 'pasul V', ['pasul încrucișat', 'mersul pe loc']),
    e('Mișcarea frumoasă care urmează muzica se numește...', null, 'euritmie', ['alergare', 'aruncare']),
    e('🐇 Pe muzică rapidă, mișcările sunt...', 'Pe muzică rapidă, cum sunt mișcările?', 'mici și vioaie', ['largi și lente', 'oprite']),
    e('Hora este un dans...', null, 'popular românesc', ['de pe gheață', 'cu mingea']),
  ];
}

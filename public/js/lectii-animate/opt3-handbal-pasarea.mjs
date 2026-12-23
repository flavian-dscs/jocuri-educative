// Minihandbal (opțional), clasa a III-a: pasarea mingii cu o mână (pasa de deasupra umărului) – de pe loc, din
// alergare (cel mult trei pași cu mingea în mână) și precedată de elan cu pași adăugați; proba: pase în doi, din
// alergare, pe lungimea terenului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-pasarea', titlu: 'Pasarea mingii cu o mână', icon: '🤾', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-pasarea-mingii'] };
export const CAPITOLE = ['Pornim', 'Pasa de pe loc', 'Pasa din alergare', 'Pași adăugați și proba', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['loc', '🧍', 'de pe loc'], ['alerg', '🏃', 'din alergare'], ['elan', '👣', 'cu pași adăugați']], 170, { m: 90 });
const PASA = coloanaCuv([['a1', '1. mingea dusă înapoi, deasupra umărului'], ['a2', '2. cotul sus, la înălțimea umărului'], ['a3', '3. piciorul opus mâinii, în față'], ['a4', '4. brațul se întinde, încheietura împinge mingea']], 90, { m: 20, bg: '#bfdbfe' }, 75);
const TINTA = [
  { k: 'eu', e: '🤾', m: 90, x: 140, y: 190 },
  { k: 'minge', e: '🏐', m: 40, x: 312, y: 170 },
  { k: 'drum', w: '➝', c: '#ffffff', m: 50, x: 240, y: 175 },
  { k: 'el', e: '🙋', m: 90, x: 484, y: 190, l: 'la pieptul colegului' },
];
const PASI3 = [
  et('pr', 'prind mingea', 100, 120, '#bbf7d0', 20),
  et('p1', 'pas 1', 230, 200, '#fde68a', 20), et('p2', 'pas 2', 330, 200, '#fde68a', 20), et('p3', 'pas 3', 430, 200, '#fde68a', 20),
  et('ps', 'pasez!', 540, 120, '#bfdbfe', 20),
  et('reg', 'cu mingea în mână: cel mult 3 pași', 312, 320, '#fecaca', 20),
];
const ADAUGATI = [
  { k: 'cop', e: '🧍', m: 90, x: 200, y: 180 },
  et('a1', 'pas lateral spre țintă', 430, 110, '#fde68a', 20),
  et('a2', 'piciorul din spate se apropie de cel din față', 430, 180, '#eff6ff', 18),
  et('a3', 'apoi pasa, cu tot corpul', 430, 250, '#bfdbfe', 20),
];
const PROBA = [
  { k: 'c1', e: '🏃', m: 70, x: 120, y: 140 }, { k: 'c2', e: '🏃‍♀️', m: 70, x: 120, y: 280 },
  { k: 'm', e: '🏐', m: 36, x: 200, y: 210 },
  { k: 'drum', w: '→ → → pase în doi, pe lungimea terenului → → →', c: '#ffffff', m: 18, x: 360, y: 210 },
  { k: 'poarta', e: '🥅', m: 60, x: 574, y: 210 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Pasa este legătura dintre coechipieri: mingea zboară mai repede decât aleargă orice jucător. Azi învățăm pasa cu o mână, de pe loc, din alergare și cu pași adăugați.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Pasa cea mai folosită în handbal este pasa de deasupra umărului, cu o mână. E rapidă și precisă și o putem trimite atât aproape, cât și departe.' },

  // Pasa de pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Ținem mingea apucată cu o mână și o ducem înapoi, deasupra umărului. Cotul stă sus, cam la înălțimea umărului. Dacă pasăm cu mâna dreaptă, piciorul stâng este în față.', s: { obiecte: cu(PASA, ['a1', 'a2', 'a3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Apoi brațul pornește înainte, se întinde, iar la final încheietura și degetele împing mingea spre coleg. Greutatea corpului trece de pe piciorul din spate pe cel din față.', s: { obiecte: cu(PASA, 'a4', { lumina: true }) } },
  { c: 'B', q: { text: 'Pasezi cu mâna dreaptă. Care picior este în față?', var: ['stângul', 'dreptul'], corect: 'stângul', bine: 'Corect! Piciorul opus mâinii ne ține în echilibru.', rau: 'Piciorul opus mâinii de aruncare stă în față. Pentru mâna dreaptă, e stângul.' } },
  { c: 'B', poza: 'arata', t: 'Înainte de pasă ne uităm la coleg. Ținta este pieptul lui, ca să poată prinde ușor mingea. Spre un coleg aflat aproape pasăm mai încet; spre unul aflat departe, mai tare.', s: { obiecte: TINTA } },
  { c: 'B', q: { text: 'Unde țintim când îi pasăm unui coleg?', var: ['la pieptul lui', 'la picioarele lui', 'deasupra capului lui'], corect: 'la pieptul lui', bine: 'Bravo! La piept mingea se prinde cel mai ușor.', rau: 'Țintim la pieptul colegului. Acolo mingea se prinde cel mai ușor.' } },

  // Pasa din alergare
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa din alergare: primim mingea în timp ce alergăm și o pasăm mai departe fără să ne oprim. Aici trebuie să știm regula pașilor: cu mingea în mână putem face cel mult trei pași.', s: { obiecte: PASI3 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă fac patru pași cu mingea în mână?' },
  { c: 'B', poza: 'arata', t: 'Atunci arbitrul fluieră greșeala de pași, iar mingea trece la cealaltă echipă. De aceea, numărăm în gând: unu, doi, trei, și pasăm!', s: { obiecte: cu(PASI3, 'reg', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți pași putem face, cel mult, cu mingea în mână?', var: ['trei', 'cinci', 'zece'], corect: 'trei', bine: 'Corect! Unu, doi, trei, și mingea pleacă.', rau: 'Cu mingea în mână putem face cel mult trei pași. Al patrulea este greșeală.' } },
  { c: 'B', poza: 'arata', t: 'Când pasăm unui coleg care aleargă, trimitem mingea puțin în fața lui, acolo unde va ajunge, nu acolo unde este acum. Așa nu trebuie să se oprească.' },
  { c: 'B', q: { text: 'Colegul tău aleargă. Unde îi trimiți mingea?', var: ['puțin în fața lui', 'în spatele lui', 'la picioarele lui'], corect: 'puțin în fața lui', bine: 'Bravo! Mingea și colegul se întâlnesc din mers.', rau: 'Mingea o trimitem puțin în fața colegului care aleargă, acolo unde va ajunge.' } },

  // Pași adăugați și proba
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru o pasă mai lungă, luăm elan cu pași adăugați: facem un pas lateral spre țintă, apoi piciorul din spate se apropie de cel din față, fără să-l depășească. Corpul prinde viteză, iar pasa pleacă mai puternic.', s: { obiecte: ADAUGATI } },
  { c: 'B', q: { text: 'La pașii adăugați, ce face piciorul din spate?', var: ['se apropie de cel din față', 'trece mult înaintea lui', 'rămâne în aer'], corect: 'se apropie de cel din față', bine: 'Corect! Pas lateral, piciorul din spate vine după.', rau: 'La pasul adăugat, piciorul din spate se apropie de cel din față, fără să-l depășească.' } },
  { c: 'B', poza: 'arata', t: 'Proba noastră: pase în doi, din alergare, pe lungimea terenului. Doi colegi aleargă în paralel și își pasează mingea până la celălalt capăt, fără s-o scape și fără să facă mai mult de trei pași cu ea.', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'La proba de pase în doi, ce trebuie să respectăm?', var: ['regula celor trei pași', 'să ținem mingea cât mai mult', 'să alergăm fără minge'], corect: 'regula celor trei pași', bine: 'Bravo! Și să nu scăpăm mingea.', rau: 'Respectăm regula pașilor: cel mult trei pași cu mingea în mână.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum pasăm cu o mână.', s: { obiecte: [], card: { titlu: '⭐ Pasarea cu o mână', randuri: ['Mingea deasupra umărului, cotul sus', 'Piciorul opus mâinii, în față', 'Ne uităm la coleg, țintim pieptul lui', 'Cu mingea în mână: cel mult 3 pași', 'Colegului care aleargă: mingea în fața lui'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La pasa cu o mână, mingea e dusă deasupra umărului, cotul e sus, piciorul opus mâinii e în față. Țintim pieptul colegului. Cu mingea în mână facem cel mult 3 pași. Colegului care aleargă îi trimitem mingea puțin în față.' });
  return [
    e('La pasa cu o mână, mingea pornește de...', null, 'deasupra umărului', ['de sub genunchi', 'de la spate, de jos']),
    e('Cotul brațului de aruncare stă...', null, 'sus, la înălțimea umărului', ['lipit de șold', 'jos, lângă genunchi']),
    e('🤾 Pasezi cu mâna stângă. În față este piciorul...', 'Pasezi cu mâna stângă. Ce picior este în față?', 'drept', ['stâng']),
    e('Cu mingea în mână facem cel mult...', null, '3 pași', ['5 pași', '10 pași']),
    e('Pasa o țintim la...', null, 'pieptul colegului', ['picioarele colegului', 'tavanul sălii']),
    e('Pasul adăugat: piciorul din spate...', null, 'se apropie de cel din față', ['sare peste cel din față', 'stă pe loc']),
  ];
}

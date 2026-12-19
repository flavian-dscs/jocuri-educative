// Muzică și mișcare, clasa a II-a (varianta Completă): Marșul – muzică pentru mers, cu bătăi egale numărate în doi
// (UNU apăsat, doi ușor, ca în măsura de doi timpi); pasul cadențat: pas egal, toți deodată, stângul pe bătaia unu;
// ținuta și brațele (invers decât picioarele); comenzile „Pe loc, marș!”, „Înainte, marș!”, „Stai!”; pașii pe un vers
// original („Stâng și drept, stâng și drept”); tempoul: toba mai rară sau mai deasă, pașii o urmează și rămân egali;
// capcane (pornim cu dreptul, braț și picior de aceeași parte, pași grăbiți, privirea în jos); aplicăm: audiția
// Marșul Radetzky (Johann Strauss tatăl, Viena, 1848; publicul bate din palme la Concertul de Anul Nou de la Viena),
// intrarea la serbare. Varianta De bază: cl2-muzica-marsul. Profesor: Noti.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-muzica-marsul-complet', baza: 'cl2-muzica-marsul', titlu: 'Mărșăluim pe muzică: pasul cadențat', icon: '🥁', clasa: 2, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['2-muzica-marsul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe';
const VERDE = '#bbf7d0';
const GALBEN = '#fde68a';
const ROZ = '#fecdd3';
const GRI = '#e5e7eb';

// Bătăile marșului: UNU apăsat, doi ușor.
const BATAI = [
  { k: 'b1', w: 'UNU', box: true, bg: ROZ, m: 38, x: 125, y: 130 },
  { k: 'b2', w: 'doi', box: true, bg: GRI, m: 24, x: 250, y: 130 },
  { k: 'b3', w: 'UNU', box: true, bg: ROZ, m: 38, x: 375, y: 130 },
  { k: 'b4', w: 'doi', box: true, bg: GRI, m: 24, x: 500, y: 130 },
];
const PASI4 = randCuv([['p1', 'stâng'], ['p2', 'drept'], ['p3', 'stâng'], ['p4', 'drept']], 250, { m: 26 }).map((o, i) => ({ ...o, bg: i % 2 ? GRI : ROZ }));
// Versul original de marș: patru pași pe fiecare vers.
const VERS = coloanaCuv([['v1', 'Stâng și drept, stâng și drept,'], ['v2', 'mergem toți cu pieptul drept!'], ['v3', 'Bate toba: bum și bum,'], ['v4', 'pasul nostru sună-n drum!']], 70, { m: 26, bg: '#ffffff' }, 72);
const COMENZI = coloanaCuv([['co1', 'Pe loc, marș! ➜ genunchii sus, pe loc'], ['co2', 'Înainte, marș! ➜ pornim cu stângul'], ['co3', 'Stai! ➜ ne oprim, alăturăm piciorul']], 100, { m: 24 }, 90).map((o, i) => ({ ...o, bg: [ALB, VERDE, ROZ][i] }));
const COLOANA = rand([['c1', '🧒'], ['c2', '👧'], ['c3', '👦'], ['c4', '🧑']], 170, { m: 80 });
const RADETZKY = [
  { k: 'r1', w: 'Marșul Radetzky', box: true, bg: GALBEN, m: 34, x: 312, y: 90 },
  { k: 'r2', w: 'compozitor: Johann Strauss tatăl', box: true, bg: '#ffffff', m: 24, x: 312, y: 190 },
  { k: 'r3', w: 'Viena, 1848', box: true, bg: '#ffffff', m: 24, x: 312, y: 270 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știi deja că la marș numărăm unu, doi și pornim cu stângul. Azi mărșăluim pe muzică adevărată și ascultăm un marș foarte cunoscut.', s: { obiecte: rand([['toba', '🥁'], ['pasi', '👣'], ['muzica', '🎶']], 160, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar cum știu că o muzică este un marș?' },
  { c: 'B', poza: 'bucuros', t: 'Marșul este o muzică făcută pentru mers. Are bătăi egale și hotărâte, numărate în doi, ca pașii noștri: stâng, drept. Îl auzi la parade și la serbări.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă bătăile marșului. Vin la distanțe egale, ca tic-tacul ceasului. Nici nu se grăbesc, nici nu întârzie.', s: { obiecte: BATAI } },
  { c: 'B', poza: 'arata', t: 'Bătăile se adună câte două: UNU apăsat, doi mai ușor. Știi de la dirijat că aceasta este măsura de doi timpi. Toba bate mai tare pe unu.', s: { obiecte: [...cu(BATAI, ['b1', 'b3'], { lumina: true }), { k: 'toba', e: '🥁', m: 80, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Pe ce bătaie lovește toba mai apăsat?', var: ['pe unu', 'pe doi', 'pe niciuna'], corect: 'pe unu', bine: 'Corect! UNU apăsat, doi mai ușor.', rau: 'Bătaia unu este cea apăsată. Pe doi, toba lovește mai ușor.' }, s: { obiecte: [...BATAI, { k: 'toba', e: '🥁', m: 80, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Pasul cadențat este pasul egal, făcut de toți în același timp, pe bătăile muzicii. Piciorul stâng calcă pe unu, piciorul drept calcă pe doi.', s: { obiecte: [...BATAI, ...PASI4] } },
  { c: 'B', poza: 'arata', t: 'Și ținuta contează. Spatele drept, capul sus, privirea înainte. Brațele se leagănă pe lângă corp, invers decât picioarele. Când pășește stângul, vine înainte brațul drept.', s: { obiecte: coloanaCuv([['t1', 'spatele drept, capul sus'], ['t2', 'privirea înainte'], ['t3', 'brațele: invers decât picioarele']], 110, { m: 26, bg: VERDE }, 90) } },
  { c: 'B', q: { text: 'Pășești cu piciorul drept. Ce braț vine înainte?', var: ['brațul stâng', 'brațul drept', 'amândouă'], corect: 'brațul stâng', bine: 'Bravo! Brațele merg mereu invers decât picioarele.', rau: 'Brațul merge invers decât piciorul. Când pășește dreptul, vine înainte brațul stâng.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'La marș ascultăm de comenzi. Pe loc, marș: ridicăm genunchii, dar nu înaintăm. Înainte, marș: pornim cu stângul. Stai: ne oprim și alăturăm piciorul, toți odată.', s: { obiecte: COMENZI } },
  { c: 'B', q: { text: 'La comanda Pe loc, marș, ce facem?', var: ['ridicăm genunchii pe loc', 'alergăm înainte', 'ne așezăm'], corect: 'ridicăm genunchii pe loc', bine: 'Corect! Pășim pe bătăi, dar rămânem pe loc.', rau: 'Pe loc, marș înseamnă că ridicăm genunchii pe bătăi, fără să înaintăm.' }, s: { obiecte: cu(COMENZI, ['co1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum mărșăluim pe un vers inventat de mine. Spune-l rar și apăsat. Pe fiecare silabă apăsată faci un pas: stâng, drept, stâng, drept.', s: { obiecte: VERS } },
  { c: 'B', poza: 'arata', t: 'Primul vers ne spune singur ce să facem: stâng și drept, stâng și drept. Facem patru pași pe fiecare vers, deci șaisprezece pași pe toate cele patru versuri.', s: { obiecte: cu(VERS, ['v1'], { lumina: true, bg: ROZ }) } },
  { c: 'C', poza: 'gandeste', t: 'Am pornit cu dreptul, pentru că așa pornesc mereu. Și acum colegii mei calcă invers decât mine!' },
  { c: 'B', poza: 'arata', t: 'Asta se întâmplă des. La marș, toți pornesc cu stângul, pe bătaia unu. Dacă ai greșit, faci un pas mic pe loc și te potrivești cu ceilalți: stâng pe unu.', s: { obiecte: [...BATAI, ...PASI4] } },
  { c: 'B', q: { text: 'Câți pași faci pe versul Mergem toți cu pieptul drept?', var: ['patru', 'doi', 'șapte'], corect: 'patru', bine: 'Corect! Silabele apăsate sunt mer, toți, piep și drept: patru bătăi, patru pași.', rau: 'Pe fiecare vers facem patru pași, câte unul pe fiecare silabă apăsată: mer, toți, piep, drept.' }, s: { obiecte: cu(VERS, ['v2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un marș poate fi mai rar sau mai repede. Când toba bate mai rar, pașii se fac mai rari. Când bate mai repede, pașii se fac mai deși, dar rămân egali. Nu alergăm niciodată.', s: { obiecte: randCuv([['r1', 'toba rar ➜ pași rari'], ['r2', 'toba repede ➜ pași deși']], 170, { m: 26 }).map((o, i) => ({ ...o, bg: i ? GALBEN : ALB })) } },
  { c: 'B', q: { text: 'Toba bate mai rar. Ce fac pașii?', var: ['se fac mai rari', 'se fac mai repezi', 'se opresc'], corect: 'se fac mai rari', bine: 'Bravo! Pașii ascultă toba și o urmează.', rau: 'Pașii urmează toba. Când toba bate mai rar, pășim mai rar, dar tot egal.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: brațul și piciorul de aceeași parte pornesc împreună. Mersul devine țeapăn, ca al unui robot. Brațele merg invers decât picioarele, ca atunci când mergi pe stradă.', s: { obiecte: [{ k: 'k1', w: 'stâng + brațul drept ✔️', box: true, bg: VERDE, m: 28, x: 312, y: 120 }, { k: 'k2', w: 'stâng + brațul stâng ✖️', box: true, bg: ROZ, m: 28, x: 312, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pașii prea mari sau grăbiți. Ajungi în spatele colegului și îl calci pe călcâie. În coloană păstrăm distanța de un braț față de cel din față.', s: { obiecte: [...COLOANA, { k: 'dist', w: 'distanța: un braț', box: true, bg: GALBEN, m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: privirea în jos, la picioare. Atunci pierzi bătaia și te ciocnești de colegi. Privește înainte și ascultă toba: urechile țin pasul, nu ochii.', s: { obiecte: [{ k: 'k1', w: 'Privirea înainte', box: true, bg: VERDE, m: 28, x: 312, y: 120 }, { k: 'k2', w: 'Urechile ascultă toba', box: true, bg: VERDE, m: 28, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Un copil pornește cu dreptul, ceilalți cu stângul. Ce se întâmplă?', var: ['pașii nu sună deodată', 'marșul sună mai frumos', 'nimic'], corect: 'pașii nu sună deodată', bine: 'Corect! Pasul cadențat înseamnă toți deodată, cu același picior.', rau: 'Dacă un copil pornește cu alt picior, pașii nu mai sună deodată. De aceea toți pornim cu stângul.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ascultăm un marș celebru: Marșul Radetzky. L-a compus Johann Strauss tatăl, un compozitor din orașul Viena, în Austria, acum aproape o sută optzeci de ani.', s: { obiecte: RADETZKY } },
  { c: 'B', poza: 'arata', t: 'În fiecare an, de Anul Nou, la Viena are loc un concert mare. La sfârșit, orchestra cântă Marșul Radetzky, iar oamenii din sală bat din palme pe bătăi. Dirijorul se întoarce spre ei și le arată când să bată tare și când încet.', s: { obiecte: [...RADETZKY.slice(0, 1), { k: 'palme', e: '👏', m: 90, x: 200, y: 240 }, { k: 'dirijor', e: '🧑‍🏫', l: 'dirijorul', m: 90, x: 430, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'Facem și noi la fel. Întâi batem din palme pe bătăile marșului, tare sau încet, după mâna dirijorului. Apoi mărșăluim în coloană prin clasă, pe aceeași muzică.', s: { obiecte: [...COLOANA, { k: 'toba', e: '🥁', m: 70, x: 312, y: 300 }] } },
  { c: 'C', poza: 'bucuros', t: 'Când muzica a fost tare, am bătut din palme tare. La partea încetă, am bătut ușor, dar tot pe bătăi!' },
  { c: 'B', q: { text: 'Cine a compus Marșul Radetzky?', var: ['Johann Strauss tatăl', 'Vasile Alecsandri', 'Ion Creangă'], corect: 'Johann Strauss tatăl', bine: 'Corect! Johann Strauss tatăl, un compozitor din Viena.', rau: 'Marșul Radetzky l-a compus Johann Strauss tatăl, la Viena.' }, s: { obiecte: RADETZKY } },
  { c: 'B', poza: 'bucuros', t: 'La serbare, intrăm pe scenă în pas de marș, în coloană, cu distanța de un braț. Când muzica se oprește, ne oprim toți odată, fiecare la locul lui, și alăturăm piciorul.', s: { obiecte: [{ k: 'scena', e: '🎭', m: 80, x: 312, y: 90 }, ...COLOANA.map((o) => ({ ...o, y: 240 }))] } },
  { c: 'B', q: { text: 'Muzica marșului devine mai încetă. Cum batem din palme?', var: ['mai ușor, pe bătăi', 'mai repede', 'ne oprim'], corect: 'mai ușor, pe bătăi', bine: 'Bravo! Se schimbă cât de tare batem, nu bătăile.', rau: 'Când muzica e mai încetă, batem mai ușor. Bătăile rămân egale și la locul lor.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum mărșăluim pe muzică.', s: { obiecte: [], card: { titlu: '⭐ Pasul cadențat', randuri: ['Bătăi egale, în doi: UNU, doi', 'Stângul pe unu, toți deodată', 'Brațele: invers decât picioarele', 'Pașii urmează toba, fără să alergăm', 'Marșul Radetzky: Johann Strauss tatăl'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La marș numărăm unu, doi. Pornim cu stângul pe unu, pășim toți deodată, iar brațele merg invers decât picioarele.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La marș numărăm...', null, 'unu, doi', ['unu, doi, trei', 'până la zece'], 'Marșul are bătăi numărate în doi, ca pașii.'),
    b('Pornim marșul cu piciorul...', null, 'stâng', ['drept'], 'Piciorul stâng calcă pe bătaia unu.'),
    b('🥁 Ce instrument ține pasul la marș?', 'Ce instrument ține pasul la marș?', 'toba', ['harpa', 'flautul'], 'Toba bate apăsat pe unu și mai ușor pe doi.'),
    // mediu
    e('Pășești cu dreptul. Vine înainte brațul...', null, 'stâng', ['drept'], 'Brațele merg invers decât picioarele.'),
    e('La comanda Pe loc, marș, noi...', null, 'pășim fără să înaintăm', ['alergăm', 'ne așezăm'], 'Ridicăm genunchii pe bătăi, dar rămânem pe loc.'),
    e('Marșul Radetzky l-a compus...', null, 'Johann Strauss tatăl', ['Vasile Alecsandri', 'Ion Creangă'], 'Un compozitor din orașul Viena, în Austria.'),
    // de gândire
    e('Toba bate tot mai repede. Pașii...', null, 'mai deși, dar egali', ['mai rari', 'devin alergare'], 'Pașii urmează toba, dar nu alergăm.'),
    e('Stâng și drept, stâng și drept. Câți pași faci pe acest vers?', null, 'patru', ['doi', 'opt'], 'Un pas pe fiecare silabă apăsată: stâng, drept, stâng, drept.'),
  ];
}

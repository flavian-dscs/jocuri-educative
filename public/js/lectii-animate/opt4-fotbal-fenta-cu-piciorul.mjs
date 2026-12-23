// Opționalul Ora de fotbal, clasa a IV-a: mișcările înșelătoare (fentele). Recapitularea fentei cu trunchiul din
// poziție statică; noutatea clasei: fenta cu piciorul din poziție statică (pasul lateral pe lângă minge) și din
// deplasare (simularea pasei sau a șutului); distanța față de adversar, schimbarea de ritm, exersarea de la ușor la
// greu; fenta e permisă, simularea unui fault nu e fair-play. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-fenta-cu-piciorul', titlu: 'Mișcări înșelătoare cu piciorul, pe loc și din deplasare', icon: '🌀', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-fenta-cu-piciorul'] };
export const CAPITOLE = ['Ce este fenta', 'Fenta pe loc', 'Fenta din deplasare', 'Exersăm corect', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ar', '👉', 'arăt într-o parte'], ['pl', '🏃', 'plec în cealaltă'], ['mi', '⚽', 'mingea rămâne a mea']], 170, { m: 90 });
const TRUNCHI = [
  ob('eu', '🧍', 'eu, cu mingea', 200, 200, 100),
  ob('mi', '⚽', '', 200, 290, 40),
  ob('ad', '🧍‍♂️', 'adversarul', 450, 200, 100),
  et('t1', '1. înclin umerii spre dreapta', 312, 60, '#bfdbfe', 20),
  et('t2', '2. el se mută spre dreapta', 312, 110, '#bfdbfe', 20),
  et('t3', '3. eu plec spre stânga', 312, 360, '#bbf7d0', 20),
];
const PASLAT = coloanaCuv([['s1', '1. pas cu dreptul pe lângă minge, spre dreapta'], ['s2', '2. nu ating mingea, umerii merg și ei'], ['s3', '3. adversarul se mută spre dreapta'], ['s4', '4. împing mingea cu exteriorul stângului, spre stânga'], ['s5', '5. accelerez!']], 70, { m: 20, bg: '#fde68a' }, 62);
const DEPLASARE = [
  ob('eu', '🏃', 'conduc mingea', 130, 200, 90),
  ob('mi', '⚽', '', 190, 250, 36),
  ob('ad', '🧍‍♂️', 'adversarul', 440, 200, 90),
  et('d1', 'duc piciorul înapoi, ca pentru șut', 312, 60, '#bfdbfe', 20),
  et('d2', 'el se oprește sau întinde piciorul', 312, 110, '#bfdbfe', 20),
  et('d3', 'nu lovesc: duc mingea pe lângă el', 312, 350, '#bbf7d0', 20),
];
const DISTANTA = [
  et('x1', 'prea departe: nu mă crede', 312, 90, '#fecaca', 21),
  et('x2', 'la 1–2 metri: e momentul potrivit ✅', 312, 170, '#bbf7d0', 21),
  et('x3', 'prea aproape: îmi ia mingea', 312, 250, '#fecaca', 21),
];
const PASII = coloanaCuv([['e1', '1. singur, încet, fără minge'], ['e2', '2. cu mingea, în fața unui jalon'], ['e3', '3. cu un coleg care stă pe loc'], ['e4', '4. cu un coleg care încearcă ușor să ia mingea']], 90, { m: 23, bg: '#bfdbfe' }, 72);

export const PASI = [
  // Ce este fenta
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm să-l păcălim, cinstit, pe adversar. O mișcare înșelătoare, sau fentă, înseamnă să arăți că pleci într-o parte și să pleci, de fapt, în cealaltă.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Ne amintim fenta cu trunchiul: stăm cu mingea în fața adversarului, înclinăm umerii spre dreapta, el se mută spre dreapta, iar noi plecăm cu mingea spre stânga.', s: { obiecte: TRUNCHI } },
  { c: 'B', q: { text: 'Ce face o fentă bună?', var: ['îl face pe adversar să creadă că plec în altă parte', 'îl împinge pe adversar', 'oprește jocul'], corect: 'îl face pe adversar să creadă că plec în altă parte', bine: 'Corect! Adversarul se mută, iar drumul se eliberează.', rau: 'Fenta nu e împingere. Ea îl face pe adversar să creadă că plecăm în altă parte.' } },

  // Fenta pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum fenta cu piciorul, din poziție statică. Mingea e în fața noastră, adversarul la un pas-doi. Facem un pas cu piciorul drept pe lângă minge, spre dreapta, fără s-o atingem. Umerii merg și ei spre dreapta.', s: { obiecte: cu(PASLAT, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarul crede că plecăm spre dreapta și se mută acolo. Atunci împingem mingea cu exteriorul piciorului stâng spre stânga și accelerăm. Pe partea cealaltă facem la fel, cu picioarele schimbate.', s: { obiecte: cu(PASLAT, ['s3', 's4', 's5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La fenta pe loc, pasul spre dreapta îl faci...', var: ['pe lângă minge, fără s-o ating', 'lovind mingea tare', 'cu spatele la adversar'], corect: 'pe lângă minge, fără s-o ating', bine: 'Bravo! Mingea rămâne pe loc, iar adversarul e păcălit.', rau: 'La fentă nu lovim mingea. Facem pasul pe lângă ea, ca și cum am pleca în acea parte.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci picioarele mint, dar mingea pleacă în partea cealaltă!' },

  // Fenta din deplasare
  { cap: 2, c: 'B', poza: 'arata', t: 'Fenta din deplasare o facem în timp ce conducem mingea. Ne apropiem de adversar și ducem piciorul înapoi, ca pentru un șut sau o pasă lungă.', s: { obiecte: cu(DEPLASARE, 'd1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Adversarul se oprește, se întoarce sau întinde piciorul ca să blocheze șutul. Noi nu lovim: ducem mingea pe lângă el, cu latul sau cu exteriorul, și trecem.', s: { obiecte: cu(DEPLASARE, ['d2', 'd3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La fenta din deplasare, ce simulăm?', var: ['un șut sau o pasă', 'o cădere', 'o accidentare'], corect: 'un șut sau o pasă', bine: 'Corect! Adversarul se pregătește de blocaj, iar noi trecem.', rau: 'Simulăm doar un șut sau o pasă. Căderile prefăcute nu sunt fair-play.' } },
  { c: 'B', poza: 'arata', t: 'Distanța contează. Prea departe, adversarul nu ne crede. Prea aproape, ne ia mingea. Fenta o facem la cam unul-doi metri de el. Imediat după fentă schimbăm ritmul: plecăm repede.', s: { obiecte: DISTANTA } },
  { c: 'B', q: { text: 'De la ce distanță față de adversar faci fenta?', var: ['cam de la 1 sau 2 metri', 'de la 15 metri', 'lipit de el'], corect: 'cam de la 1 sau 2 metri', bine: 'Bravo! Destul de aproape ca să te creadă, destul de departe ca să nu-ți ia mingea.', rau: 'De departe nu te crede, iar lipit de el îți ia mingea. Fenta se face cam de la unul-doi metri.' }, s: { obiecte: cu(DISTANTA, 'x2', { lumina: true }) } },

  // Exersăm corect
  { cap: 3, c: 'B', poza: 'arata', t: 'Exersăm de la ușor la greu: întâi încet, fără minge, apoi cu mingea în fața unui jalon, apoi cu un coleg care stă pe loc și, la sfârșit, cu un coleg care încearcă ușor să ia mingea.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Fenta este o mișcare corectă, permisă de regulament. Dar dacă ne aruncăm pe jos, prefăcându-ne că am fost faultați, nu mai e fentă: este o simulare și nu e fair-play.' },
  { c: 'B', q: { text: 'Un jucător se aruncă pe jos, deși nu l-a atins nimeni. Ce este asta?', var: ['o simulare, nu e fair-play', 'o fentă reușită', 'o pasă'], corect: 'o simulare, nu e fair-play', bine: 'Corect! Fenta păcălește cinstit; simularea păcălește arbitrul.', rau: 'Fenta se face cu mingea, pentru adversar. A te arunca pe jos este o simulare și nu e fair-play.' } },
  { c: 'B', q: { text: 'Ce faci imediat după fentă?', var: ['accelerez cu mingea', 'mă opresc să văd ce face adversarul', 'mă întorc la poarta mea'], corect: 'accelerez cu mingea', bine: 'Bravo! Schimbarea de ritm îl lasă pe adversar în urmă.', rau: 'Dacă te oprești, adversarul are timp să revină. Imediat după fentă accelerezi.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem o fentă.', s: { obiecte: [], card: { titlu: '⭐ Fenta cu piciorul', randuri: ['Arăt într-o parte, plec în cealaltă', 'Pe loc: pas pe lângă minge, fără s-o ating', 'Din mers: simulez șutul, duc mingea pe lângă', 'La 1–2 metri de adversar, apoi accelerez', 'Fenta e permisă; simularea unui fault, nu'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fenta înseamnă să arăți că pleci într-o parte și să pleci în cealaltă. Pe loc, faci un pas pe lângă minge; din deplasare, simulezi un șut. O faci la 1–2 metri de adversar, apoi accelerezi.' });
  return [
    e('O mișcare înșelătoare se mai numește...', null, 'fentă', ['henț', 'corner', 'aut']),
    e('Înclini umerii spre dreapta. Apoi pleci spre...', null, 'stânga', ['dreapta', 'poarta ta']),
    e('La fenta din deplasare, ducem piciorul înapoi ca pentru...', null, 'un șut', ['o săritură', 'o cădere']),
    e('🌀 După fentă, ritmul...', 'Ce faci cu ritmul după fentă?', 'crește, accelerez', ['scade, mă opresc', 'rămâne foarte lent']),
    e('Fenta făcută prea departe de adversar...', null, 'nu îl păcălește', ['e cea mai bună', 'aduce un gol sigur']),
    e('Te arunci pe jos fără să fii atins. Este...', null, 'o simulare', ['o fentă', 'o preluare', 'un dublaj']),
  ];
}

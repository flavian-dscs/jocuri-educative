// Ora de fotbal (opțional), clasa a II-a: preluarea mingii (oprirea și păstrarea ei lângă noi): mingea rostogolită,
// cu interiorul labei; mingea care cade, cu șiretul plin din amortizare (laba coboară odată cu mingea); mingea venită
// la înălțimea coapsei, cu coapsa prin amortizare; mingea venită la piept, cu pieptul prin amortizare (brațele
// deschise, pieptul se retrage ușor, mingea cade la picioare). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-preluarea-coapsa-piept', titlu: 'Preluarea mingii prin amortizare', icon: '🫴', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-preluarea-coapsa-piept'] };
export const CAPITOLE = ['Pornim', 'Mingea pe jos', 'Cu șiretul plin', 'Coapsa și pieptul', 'Regula'];

const START = rand([['jos', '🦶', 'pe jos'], ['coa', '🦵', 'cu coapsa'], ['pie', '👕', 'cu pieptul']], 170, { m: 90 });
const PERNA = rand([['tare', '🧱', 'piciorul țeapăn: mingea sare departe'], ['moale', '🛏️', 'piciorul cedează: mingea rămâne']], 170, { m: 90 });
const INTERIOR = coloanaCuv([
  ['i1', 'privim mingea cum vine'],
  ['i2', 'ducem latul în calea ei'],
  ['i3', 'retragem ușor piciorul la atingere'],
], 110, { m: 24 }, 70);
const INALTIMI = coloanaCuv([
  ['h1', 'la piept: cu pieptul'],
  ['h2', 'la coapsă: cu coapsa'],
  ['h3', 'pe jos sau căzând: cu laba piciorului'],
], 100, { m: 24 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când primim o pasă, trebuie să oprim mingea lângă noi. Asta se numește preluare. Azi învățăm preluarea pe jos, cu șiretul plin, cu coapsa și cu pieptul.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Secretul se numește amortizare. Partea corpului care atinge mingea se retrage puțin, ca o pernă. Așa mingea își pierde viteza și nu sare departe.', s: { obiecte: PERNA } },
  { c: 'B', q: { text: 'Ce înseamnă amortizarea?', var: ['corpul cedează ca o pernă', 'lovim mingea cât mai tare', 'fugim de minge'], corect: 'corpul cedează ca o pernă', bine: 'Corect! Mingea își pierde viteza și rămâne lângă noi.', rau: 'La amortizare, partea corpului care atinge mingea se retrage ușor, ca o pernă.' }, s: { obiecte: cu(PERNA, 'moale', { lumina: true }) } },

  // Mingea pe jos
  { cap: 1, c: 'B', poza: 'arata', t: 'Mingea vine rostogolită pe jos. Privim mingea și ducem latul piciorului în calea ei. În momentul atingerii, retragem ușor piciorul. Mingea se oprește lângă noi.', s: { obiecte: INTERIOR } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului preluăm mingea rostogolită?', var: ['cu interiorul labei', 'cu genunchiul', 'cu călcâiul'], corect: 'cu interiorul labei', bine: 'Bravo! Latul are o suprafață mare și sigură.', rau: 'Mingea rostogolită o preluăm cu interiorul labei, adică cu latul.' }, s: { obiecte: cu(INTERIOR, 'i2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dacă țin piciorul țeapăn, mingea sare înapoi la adversar!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! De aceea retragem ușor piciorul. Și ne uităm la minge până o oprim.' },

  // Cu șiretul plin
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori mingea vine din aer și cade spre noi. Ridicăm ușor piciorul, cu laba întinsă. Când mingea atinge șiretul plin, coborâm laba odată cu ea, ca s-o așezăm pe iarbă.' },
  { c: 'B', q: { text: 'La preluarea cu șiretul plin, ce face laba când atinge mingea?', var: ['coboară odată cu mingea', 'lovește mingea în sus', 'stă țeapănă'], corect: 'coboară odată cu mingea', bine: 'Corect! Așa mingea se liniștește.', rau: 'Laba coboară odată cu mingea, ca o pernă. Dacă stă țeapănă, mingea sare.' } },
  { c: 'B', poza: 'arata', t: 'E o preluare grea. O exersăm întâi cu mingea aruncată ușor de un coleg, cu mâna, de aproape.' },

  // Coapsa și pieptul
  { cap: 3, c: 'B', poza: 'arata', t: 'Alegem partea corpului după înălțimea mingii. Mingea care vine la piept o preluăm cu pieptul. Cea care vine mai jos, la coapsă, o preluăm cu coapsa. Pe jos, cu laba piciorului.', s: { obiecte: INALTIMI } },
  { c: 'B', poza: 'arata', t: 'Cu coapsa: ridicăm genunchiul, iar coapsa stă ca o măsuță. Când mingea atinge coapsa, o coborâm ușor. Mingea cade la picioare.', s: { obiecte: cu(INALTIMI, 'h2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce facem cu coapsa când mingea o atinge?', var: ['o coborâm ușor', 'o ridicăm brusc', 'o ținem țeapănă'], corect: 'o coborâm ușor', bine: 'Bravo! Coapsa amortizează mingea.', rau: 'Coborâm ușor coapsa, ca mingea să-și piardă viteza și să cadă la picioare.' } },
  { c: 'B', poza: 'arata', t: 'Cu pieptul: deschidem brațele lateral, ca să nu atingem mingea cu mâna. Împingem puțin pieptul înainte. Când mingea îl atinge, ne lăsăm ușor pe spate și mingea cade la picioare.', s: { obiecte: cu(INALTIMI, 'h1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce deschidem brațele la preluarea cu pieptul?', var: ['ca să nu atingem mingea cu mâna', 'ca să prindem mingea', 'ca să ne apărăm'], corect: 'ca să nu atingem mingea cu mâna', bine: 'Corect! Mâna nu are voie să atingă mingea.', rau: 'Brațele stau deschise lateral, ca mingea să nu atingă mâna. Asta ar fi greșeală.' } },
  { c: 'B', poza: 'arata', t: 'Preluăm mingea cu pieptul, nu cu fața sau cu gâtul. Dacă mingea vine prea tare spre cap, ne ferim și o lăsăm să cadă. Siguranța e mai importantă.' },
  { c: 'B', q: { text: 'Mingea vine la înălțimea coapsei. Cum o preiei?', var: ['cu coapsa', 'cu pieptul', 'cu mâna'], corect: 'cu coapsa', bine: 'Bravo! Alegem partea corpului după înălțimea mingii.', rau: 'Mingea venită la coapsă o preluăm cu coapsa.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum preluăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Preluarea mingii', randuri: ['Amortizare: corpul cedează ca o pernă', 'Pe jos: cu latul, retragem ușor piciorul', 'Din aer: șiretul plin coboară odată cu mingea', 'Coapsa și pieptul: cedăm ușor, mingea cade la picioare', 'Brațele deschise, privirea pe minge'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La amortizare, partea corpului care atinge mingea se retrage ușor, ca o pernă. Mingea rostogolită o preluăm cu latul, cea venită la coapsă cu coapsa, cea venită la piept cu pieptul, cu brațele deschise.' });
  return [
    e('Oprirea mingii lângă noi se numește...', null, 'preluare', ['șut', 'aruncare']),
    e('La amortizare, piciorul...', null, 'se retrage ușor', ['lovește tare', 'stă țeapăn']),
    e('Mingea rostogolită o preluăm cu...', null, 'latul', ['pieptul', 'capul']),
    e('🦵 Mingea vine la coapsă. O preluăm cu...', 'Mingea vine la coapsă. Cu ce o preluăm?', 'coapsa', ['palma', 'umărul']),
    e('La preluarea cu pieptul, brațele sunt...', null, 'deschise lateral', ['strânse pe minge', 'la spate']),
    e('După preluarea cu pieptul, mingea cade...', null, 'la picioare', ['în tribună', 'în poartă']),
  ];
}

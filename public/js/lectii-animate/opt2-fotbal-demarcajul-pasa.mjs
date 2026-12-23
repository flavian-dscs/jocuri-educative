// Ora de fotbal (opțional), clasa a II-a: acțiuni tactice de atac: demarcajul (mă desprind de adversar și mă duc
// într-un loc liber, ca să pot primi mingea; mă arăt, cer mingea cu glas sau cu mâna) și pasa (o acțiune colectivă:
// privesc, aleg colegul liber, pasez cu latul, apoi mă demarchez din nou: „pasează și mișcă-te”); jocul bilateral
// cu temă (de exemplu, golul contează doar după trei pase). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-demarcajul-pasa', titlu: 'Demarcajul și pasa', icon: '🙋', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-demarcajul-pasa'] };
export const CAPITOLE = ['Pornim', 'Demarcajul', 'Pasa', 'Joc cu temă', 'Regula'];

const START = rand([['dem', '🏃', 'mă fac liber'], ['pas', '⚽', 'pasez'], ['ech', '🤝', 'jucăm în echipă']], 170, { m: 90 });
const TEREN = [
  { k: 'eu', e: '🧒', m: 60, x: 150, y: 220, l: 'eu, cu mingea' },
  { k: 'mg', e: '⚽', m: 30, x: 185, y: 245 },
  { k: 'adv', e: '🧑', m: 60, x: 330, y: 160, l: 'adversar' },
  { k: 'c1', e: '👧', m: 60, x: 400, y: 130, l: 'coleg ascuns' },
  { k: 'c2', e: '👦', m: 60, x: 470, y: 300, l: 'coleg liber' },
  { k: 'sag', w: '➘ în spațiul liber', c: '#ffffff', m: 20, x: 430, y: 220 },
];
const PASA = coloanaCuv([
  ['p1', '1. privesc: cine e liber?'],
  ['p2', '2. pasez cu latul, pe jos'],
  ['p3', '3. mă mișc din nou, în loc liber'],
], 110, { m: 24 }, 70);
const TEMA = rand([['t1', '⚽⚽⚽', 'trei pase'], ['t2', '🥅', 'apoi gol']], 170, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Fotbalul e un joc de echipă. Mingea aleargă mai repede decât noi, dacă ne-o pasăm. Azi învățăm cum ne facem liberi și cum pasăm.', s: { obiecte: START } },

  // Demarcajul
  { cap: 1, c: 'B', poza: 'arata', t: 'Demarcajul înseamnă să te desprinzi de adversar și să te duci într-un loc liber, unde colegul cu mingea te poate vedea și îți poate pasa.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Uite: un coleg e ascuns în spatele adversarului. Mingea nu poate ajunge la el. Celălalt coleg s-a mutat într-un loc liber. Lui i se poate pasa.', s: { obiecte: cu(TEREN, ['c2', 'sag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă demarcajul?', var: ['mă duc într-un loc liber', 'stau lângă adversar', 'mă așez jos'], corect: 'mă duc într-un loc liber', bine: 'Corect! Așa colegul îmi poate pasa.', rau: 'Demarcajul înseamnă să mă desprind de adversar și să mă duc într-un loc liber.' } },
  { c: 'B', poza: 'arata', t: 'Când te demarchezi, te arăți: stai cu fața spre coleg și ceri mingea cu glas, „Aici!”, sau arătând cu mâna. Nu sta ascuns în spatele unui adversar.' },
  { c: 'C', poza: 'gandeste', t: 'Dacă stăm toți grămadă lângă minge, nu mai are cine primi pasa!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ne răspândim pe teren: unii mai în față, alții în lateral. Așa sunt mereu colegi liberi.' },
  { c: 'B', q: { text: 'Unde NU e bine să stai când vrei să primești mingea?', var: ['ascuns în spatele unui adversar', 'într-un loc liber', 'cu fața spre coleg'], corect: 'ascuns în spatele unui adversar', bine: 'Bravo! Acolo mingea nu poate ajunge la tine.', rau: 'În spatele unui adversar mingea nu poate ajunge. Caută un loc liber.' } },

  // Pasa
  { cap: 2, c: 'B', poza: 'arata', t: 'Pasa e o acțiune a echipei. Cel cu mingea ridică privirea și alege un coleg liber. Pasează cu latul, pe jos, nici prea tare, nici prea încet.', s: { obiecte: cu(PASA, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Înainte de pasă, ce face cel cu mingea?', var: ['ridică privirea și caută un coleg liber', 'închide ochii', 'șutează în tribună'], corect: 'ridică privirea și caută un coleg liber', bine: 'Corect! Întâi privim, apoi pasăm.', rau: 'Întâi ridicăm privirea și găsim un coleg liber.' } },
  { c: 'B', poza: 'arata', t: 'După pasă nu stăm pe loc. Ne mișcăm din nou într-un loc liber, ca să putem primi iar mingea. Asta se numește „pasează și mișcă-te”.', s: { obiecte: cu(PASA, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci după ce ai pasat?', var: ['mă mișc într-un loc liber', 'stau pe loc', 'mă opresc să mă uit'], corect: 'mă mișc într-un loc liber', bine: 'Bravo! Pasează și mișcă-te!', rau: 'După pasă ne mișcăm din nou, ca să putem primi iar mingea.' } },
  { c: 'B', poza: 'arata', t: 'O pasă bună ajunge la piciorul colegului sau puțin în fața lui, dacă aleargă. Cel care primește e atent și preia mingea.' },

  // Joc cu temă
  { cap: 3, c: 'B', poza: 'arata', t: 'La ora din sală jucăm meciuri cu temă. De exemplu: golul se poate marca doar după trei pase între colegi. Așa exersăm demarcajul și pasa chiar în joc.', s: { obiecte: TEMA } },
  { c: 'B', q: { text: 'La jocul cu tema „trei pase”, când contează golul?', var: ['după trei pase între colegi', 'oricând', 'doar dacă șutează portarul'], corect: 'după trei pase între colegi', bine: 'Corect! Toată echipa participă la gol.', rau: 'Golul contează doar după ce echipa a făcut trei pase.' }, s: { obiecte: cu(TEMA, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În jocul cu temă, toți atingem mingea. Pasăm și colegilor care joacă mai puțin bine. Ne încurajăm și ne bucurăm împreună de gol.' },
  { c: 'B', q: { text: 'Un coleg e liber, dar joacă mai puțin bine. Îi pasezi?', var: ['da, toți suntem în echipă', 'nu, niciodată', 'doar dacă plânge'], corect: 'da, toți suntem în echipă', bine: 'Bravo! Așa joacă o echipă adevărată.', rau: 'Pasăm colegului liber. Toți suntem în echipă și toți învățăm.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum jucăm în echipă.', s: { obiecte: [], card: { titlu: '⭐ Demarcajul și pasa', randuri: ['Demarcajul: mă duc într-un loc liber', 'Mă arăt și cer mingea: „Aici!”', 'Privesc, aleg colegul liber, pasez cu latul', 'Pasează și mișcă-te', 'Joc cu temă: gol după trei pase'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Demarcajul înseamnă să te duci într-un loc liber, ca să primești mingea. Cel cu mingea privește, alege un coleg liber și pasează cu latul. După pasă ne mișcăm din nou.' });
  return [
    e('Ca să primesc mingea, mă duc într-un loc...', null, 'liber', ['plin de adversari', 'din afara terenului']),
    e('Cer mingea strigând...', null, '„Aici!”', ['„Pa!”', '„Gata!”']),
    e('Pasa scurtă se face cu...', null, 'latul', ['călcâiul', 'mâna']),
    e('După pasă...', null, 'mă mișc din nou', ['stau pe loc', 'ies din teren']),
    e('🙋 Colegul ascuns după un adversar...', 'Ce se întâmplă cu colegul ascuns după un adversar?', 'nu poate primi mingea', ['primește mereu mingea', 'marchează sigur']),
    e('La jocul cu temă, golul contează după...', null, 'trei pase', ['un fluier', 'o pauză']),
  ];
}

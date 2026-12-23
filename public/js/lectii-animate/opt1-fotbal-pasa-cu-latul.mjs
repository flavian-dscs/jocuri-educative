// Ora de fotbal (opțional), clasa I: Lovirea mingii cu interiorul labei piciorului (latul) – pasa către un partener,
// pas cu pas (piciorul de sprijin, laba întoarsă, glezna fixă, lovirea la mijlocul mingii, continuarea mișcării) și
// proba de evaluare: pasa cu latul la un coleg. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-pasa-cu-latul', titlu: 'Pasa cu latul piciorului', icon: '⚽', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-pasa-cu-latul'] };
export const CAPITOLE = ['Pornim', 'Latul piciorului', 'Cum lovim', 'Pasa la coleg', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('c1', '🧒', '', 120, 180, 100), ob('minge', '⚽', '', 312, 220, 50), ob('c2', '👧', '', 504, 180, 100), et('pasa', 'pasa: trimit mingea unui coleg', 312, 330, '#bfdbfe', 20)];
const PARTI = [
  ob('picior', '🦶', '', 312, 170, 140),
  et('lat', 'latul = partea dinăuntru a labei', 312, 300, '#bbf7d0', 21),
  et('var', 'vârful', 470, 110, '#fecaca', 18), et('cal', 'călcâiul', 160, 230, '#e5e7eb', 18),
];
const PASII = [
  et('p1', '1. piciorul de sprijin lângă minge', 312, 70, '#fde68a', 19),
  et('p2', '2. laba întoarsă, vârful în afară', 312, 135, '#fde68a', 19),
  et('p3', '3. glezna țeapănă, ca un zid', 312, 200, '#fde68a', 19),
  et('p4', '4. lovesc mingea la mijloc', 312, 265, '#fde68a', 19),
  et('p5', '5. piciorul merge spre coleg', 312, 330, '#fde68a', 19),
];
const PROBA = [
  ob('eu', '🧒', 'eu', 100, 180, 90), ob('minge', '⚽', '', 200, 220, 44),
  { k: 'drum', w: '· · · · · · · · ·', c: '#ffffff', m: 22, x: 330, y: 220 },
  ob('coleg', '👦', 'colegul', 524, 180, 90),
  et('jos', 'mingea merge pe jos', 330, 320, '#bfdbfe', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pasa. Pasa înseamnă să trimiți mingea unui coleg.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Fotbalul este un joc de echipă. Cu pase bune, mingea ajunge repede la colegi.' },
  { c: 'B', q: { text: 'Ce este pasa?', var: ['trimit mingea unui coleg', 'țin mingea în mână', 'arunc mingea afară'], corect: 'trimit mingea unui coleg', bine: 'Corect! Pasa ne ajută să jucăm împreună.', rau: 'Pasa înseamnă să trimitem mingea unui coleg.' } },

  // Latul piciorului
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasa o facem cu latul piciorului. Latul este partea dinăuntru a labei, dintre degetul mare și călcâi.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Latul este lat și drept, ca o paletă. De aceea mingea pleacă exact unde vrem.', s: { obiecte: cu(PARTI, 'lat', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este latul piciorului?', var: ['partea dinăuntru a labei', 'vârful degetelor', 'călcâiul'], corect: 'partea dinăuntru a labei', bine: 'Bravo! Partea dinăuntru, ca o paletă.', rau: 'Latul este partea dinăuntru a labei piciorului.' } },

  // Cum lovim
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul pas: punem piciorul de sprijin lângă minge. Vârful lui arată spre colegul căruia îi dăm pasa.', s: { obiecte: cu(PASII, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: întoarcem laba piciorului care lovește, cu vârful în afară. Al treilea pas: ținem glezna țeapănă, ca un zid.', s: { obiecte: cu(PASII, ['p2', 'p3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă glezna e moale?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci mingea pleacă strâmb și încet. Cu glezna țeapănă, pasa e precisă.' },
  { c: 'B', poza: 'arata', t: 'Al patrulea pas: lovim mingea la mijloc, ca să meargă pe jos. Al cincilea pas: după lovire, piciorul merge mai departe, spre coleg.', s: { obiecte: cu(PASII, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde pui piciorul de sprijin?', var: ['lângă minge', 'departe, în spate', 'peste minge'], corect: 'lângă minge', bine: 'Corect! Lângă minge, cu vârful spre coleg.', rau: 'Piciorul de sprijin stă lângă minge, cu vârful spre coleg.' } },
  { c: 'B', q: { text: 'Unde lovești mingea, ca să meargă pe jos?', var: ['la mijloc', 'sub ea', 'sus, deasupra'], corect: 'la mijloc', bine: 'Bravo! Lovită la mijloc, mingea se rostogolește pe jos.', rau: 'Lovim mingea la mijloc, ca să meargă pe jos.' } },

  // Pasa la coleg
  { cap: 3, c: 'B', poza: 'arata', t: 'Înainte de pasă, ne uităm la coleg. În timpul lovirii, ne uităm la minge. Pasa merge pe jos, nici prea tare, nici prea încet.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Proba de evaluare: îi dai pasa unui coleg, cu latul piciorului. Colegul trebuie să primească mingea ușor, la picior.', s: { obiecte: cu(PROBA, ['minge', 'drum'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cât de tare dăm pasa colegului de lângă noi?', var: ['atât cât s-o poată opri', 'cât putem de tare', 'foarte încet, să nu ajungă'], corect: 'atât cât s-o poată opri', bine: 'Corect! Pasa bună e ușor de oprit.', rau: 'Pasa nu e nici prea tare, nici prea încet: colegul trebuie s-o poată opri.' } },
  { c: 'B', poza: 'arata', t: 'Siguranța: trimitem mingea doar când colegul se uită la noi. Nu lovim mingea spre capul cuiva.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii pasei cu latul.', s: { obiecte: [], card: { titlu: '⭐ Pasa cu latul', randuri: ['Piciorul de sprijin lângă minge', 'Laba întoarsă, vârful în afară', 'Glezna țeapănă, lovesc mingea la mijloc', 'Piciorul merge spre coleg', 'Mingea merge pe jos, ușor de oprit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pasa cu latul: piciorul de sprijin lângă minge, laba întoarsă, glezna țeapănă, lovim mingea la mijloc și piciorul merge spre coleg.' });
  return [
    e('Pasa cu latul o facem cu...', null, 'partea dinăuntru a labei', ['vârful piciorului', 'genunchiul']),
    e('La pasă, glezna este...', null, 'țeapănă', ['moale', 'ridicată']),
    e('Vârful piciorului de sprijin arată spre...', null, 'coleg', ['cer', 'spate']),
    e('⚽ Lovită la mijloc, mingea merge...', 'Lovită la mijloc, cum merge mingea?', 'pe jos', ['în aer, sus', 'înapoi']),
    e('După lovire, piciorul merge...', null, 'spre coleg', ['înapoi', 'în sus, la cap']),
    e('Dăm pasa când colegul...', null, 'se uită la noi', ['e cu spatele', 'își leagă șiretul']),
  ];
}

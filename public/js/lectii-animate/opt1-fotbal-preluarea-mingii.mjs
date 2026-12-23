// Ora de fotbal (opțional), clasa I: Preluarea mingii – mingea rostogolită, preluată cu interiorul labei (latul), și
// mingea care vine din aer, preluată cu șiretul plin din amortizare (piciorul coboară odată cu mingea). Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-preluarea-mingii', titlu: 'Preluarea mingii', icon: '🦶', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-preluarea-mingii'] };
export const CAPITOLE = ['Pornim', 'Ce e preluarea', 'Mingea rostogolită', 'Mingea din aer', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('coleg', '👦', 'pasa vine', 110, 180, 90), ob('minge', '⚽', '', 312, 220, 50), ob('eu', '🧒', 'eu o opresc', 514, 180, 90)];
const ROSTOGOLITA = [
  ob('minge', '⚽', '', 120, 240, 50), { k: 'drum', w: '→ → →', c: '#ffffff', m: 26, x: 250, y: 240 },
  ob('eu', '🧒', '', 470, 170, 110),
  et('p1', '1. merg spre minge', 470, 60, '#fde68a', 18),
  et('p2', '2. pun latul în calea mingii', 312, 310, '#fde68a', 19),
  et('p3', '3. trag piciorul puțin înapoi', 312, 355, '#fde68a', 19),
];
const AER = [
  ob('minge', '⚽', '', 470, 70, 50), { k: 'drum', w: '↓', c: '#ffffff', m: 40, x: 470, y: 140 },
  ob('eu', '🧒', '', 300, 190, 110),
  et('p1', '1. ridic piciorul spre minge', 312, 270, '#bbf7d0', 19),
  et('p2', '2. o primesc pe șiretul plin', 312, 315, '#bbf7d0', 19),
  et('p3', '3. cobor piciorul odată cu ea', 312, 360, '#bbf7d0', 19),
];
const PERNA = [ob('perna', '🛏️', 'piciorul e ca o pernă', 200, 180, 100), ob('minge', '⚽', 'mingea nu sare departe', 430, 180, 80)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un coleg ți-a dat pasa. Ce faci cu mingea? O preiei! Azi învățăm preluarea.', s: { obiecte: START } },

  // Ce e preluarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Preluarea înseamnă să oprești mingea și s-o ții lângă tine. Apoi poți s-o conduci, să dai pasa sau să șutezi.' },
  { c: 'B', poza: 'arata', t: 'O preluare bună e moale. Mingea nu sare departe de picior. Rămâne a ta.' },
  { c: 'B', q: { text: 'Ce înseamnă să preiei mingea?', var: ['o oprești și o ții lângă tine', 'o trimiți afară', 'o lovești cât poți de tare'], corect: 'o oprești și o ții lângă tine', bine: 'Corect! Mingea rămâne lângă piciorul tău.', rau: 'Preluarea înseamnă să oprești mingea și s-o ții lângă tine.' } },

  // Mingea rostogolită
  { cap: 2, c: 'B', poza: 'arata', t: 'Mingea vine rostogolită pe jos. O preluăm cu latul, adică cu partea dinăuntru a labei.', s: { obiecte: ROSTOGOLITA } },
  { c: 'B', poza: 'arata', t: 'Primul pas: mergem spre minge, nu o așteptăm pe loc. Ne uităm la ea tot timpul.', s: { obiecte: cu(ROSTOGOLITA, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: punem latul în calea mingii. Al treilea pas: când mingea ne atinge piciorul, îl tragem puțin înapoi. Așa o amortizăm.', s: { obiecte: cu(ROSTOGOLITA, ['p2', 'p3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce trag piciorul înapoi?' },
  { c: 'B', poza: 'bucuros', t: 'Ca să nu sară mingea. Dacă piciorul stă țeapăn, mingea ricoșează departe.' },
  { c: 'B', q: { text: 'Cu ce parte a labei preluăm mingea rostogolită?', var: ['cu latul', 'cu vârful', 'cu talpa ridicată sus'], corect: 'cu latul', bine: 'Bravo! Cu partea dinăuntru a labei.', rau: 'Mingea rostogolită o preluăm cu latul, partea dinăuntru a labei.' } },
  { c: 'B', q: { text: 'Mingea îți atinge piciorul. Ce faci?', var: ['trag piciorul puțin înapoi', 'împing piciorul înainte', 'sar peste minge'], corect: 'trag piciorul puțin înapoi', bine: 'Corect! Așa mingea rămâne lângă tine.', rau: 'Tragem piciorul puțin înapoi, ca mingea să nu sară departe.' } },

  // Mingea din aer
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori mingea vine din aer. O preluăm cu șiretul plin, adică partea de sus a labei.', s: { obiecte: AER } },
  { c: 'B', poza: 'arata', t: 'Ridicăm piciorul spre minge. O primim pe șiretul plin. Apoi coborâm piciorul odată cu mingea, până jos. Asta e amortizarea.', s: { obiecte: cu(AER, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Piciorul este ca o pernă moale. Mingea cade pe pernă și nu mai sare.', s: { obiecte: PERNA } },
  { c: 'B', q: { text: 'Mingea vine din aer. Cu ce o preiei?', var: ['cu șiretul plin', 'cu genunchiul', 'cu călcâiul'], corect: 'cu șiretul plin', bine: 'Corect! Pe partea de sus a labei.', rau: 'Mingea din aer o preluăm cu șiretul plin.' } },
  { c: 'B', q: { text: 'După ce primești mingea pe șiret, piciorul...', var: ['coboară odată cu mingea', 'lovește tare în sus', 'rămâne țeapăn sus'], corect: 'coboară odată cu mingea', bine: 'Bravo! Asta e amortizarea.', rau: 'Coborâm piciorul odată cu mingea, ca o pernă.' } },
  { c: 'B', poza: 'arata', t: 'Siguranța: ne uităm la minge, nu închidem ochii. Mingea din aer nu o oprim cu capul. Lăsăm loc colegilor.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum preluăm mingea.', s: { obiecte: [], card: { titlu: '⭐ Preluarea mingii', randuri: ['Mergem spre minge și o privim', 'Rostogolită: o preluăm cu latul', 'Tragem piciorul puțin înapoi', 'Din aer: o primim pe șiretul plin', 'Coborâm piciorul odată cu mingea'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mingea rostogolită o preluăm cu latul și tragem piciorul puțin înapoi. Mingea din aer o primim pe șiretul plin și coborâm piciorul odată cu ea.' });
  return [
    e('O preluare bună ține mingea...', null, 'lângă picior', ['departe de noi', 'în aer']),
    e('Când vine pasa, noi mergem...', null, 'spre minge', ['departe de minge', 'la bancă']),
    e('Mingea rostogolită o preluăm cu...', null, 'latul', ['vârful', 'genunchiul']),
    e('⚽ Mingea din aer o preluăm cu...', 'Mingea din aer cu ce o preluăm?', 'șiretul plin', ['capul', 'talpa']),
    e('Amortizarea înseamnă că piciorul...', null, 'cedează ușor, ca o pernă', ['lovește tare', 'stă țeapăn']),
    e('La preluare, ochii privesc...', null, 'mingea', ['cerul', 'tribuna']),
  ];
}

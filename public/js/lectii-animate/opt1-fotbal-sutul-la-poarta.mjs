// Ora de fotbal (opțional), clasa I: Șutul la poartă de pe loc (mingea oprită) și din deplasare (după conducere);
// țintim colțurile, mingea pe jos, precizia înaintea forței; proba de evaluare: conducerea mingii 5 metri urmată de
// șutul la poartă din deplasare. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-sutul-la-poarta', titlu: 'Șutul la poartă', icon: '🥅', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-sutul-la-poarta'] };
export const CAPITOLE = ['Pornim', 'Șutul de pe loc', 'Șutul din deplasare', 'Proba', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('eu', '🧒', '', 120, 200, 100), ob('minge', '⚽', '', 220, 240, 44), { k: 'drum', w: '→ → →', c: '#ffffff', m: 28, x: 350, y: 220 }, ob('poarta', '🥅', 'gol!', 520, 200, 130)];
const POARTA = [
  ob('poarta', '🥅', '', 312, 170, 220),
  ob('c1', '🎯', 'colț', 180, 250, 50), ob('c2', '🎯', 'colț', 444, 250, 50),
  ob('portar', '🧤', 'portarul', 312, 230, 50),
  et('jos', 'țintim jos, în colțuri', 312, 350, '#bbf7d0', 20),
];
const PE_LOC = [
  et('p1', '1. mingea stă oprită', 312, 70, '#fde68a', 19),
  et('p2', '2. mă uit la poartă și aleg colțul', 312, 135, '#fde68a', 19),
  et('p3', '3. elan scurt, sprijin lângă minge', 312, 200, '#fde68a', 19),
  et('p4', '4. lovesc cu latul sau cu șiretul plin', 312, 265, '#fde68a', 19),
  et('p5', '5. ochii pe minge când lovesc', 312, 330, '#fde68a', 19),
];
const PROBA = [
  ob('start', '🚩', 'start', 60, 200, 50),
  ob('minge', '⚽', '', 120, 240, 36),
  { k: 'drum', w: '→ → → → →', c: '#ffffff', m: 26, x: 250, y: 240 },
  et('m5', '5 metri', 250, 300, '#bfdbfe', 20),
  ob('sut', '💥', 'șut', 400, 230, 50),
  ob('poarta', '🥅', '', 540, 200, 120),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm partea preferată a multor copii: șutul la poartă!', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Șutul este lovitura cu care trimitem mingea spre poartă, ca să marcăm gol.' },
  { c: 'B', poza: 'arata', t: 'Portarul stă de obicei la mijloc. De aceea țintim jos, în colțuri. Acolo mingea ajunge mai greu la portar.', s: { obiecte: POARTA } },
  { c: 'B', q: { text: 'Unde țintim la șut?', var: ['jos, în colțuri', 'drept în portar', 'sus, peste poartă'], corect: 'jos, în colțuri', bine: 'Corect! În colțuri, portarul ajunge greu.', rau: 'Țintim jos, în colțurile porții, departe de portar.' }, s: { obiecte: cu(POARTA, ['c1', 'c2'], { lumina: true }) } },

  // Șutul de pe loc
  { cap: 1, c: 'B', poza: 'arata', t: 'Șutul de pe loc: mingea stă oprită. Întâi ne uităm la poartă și alegem colțul.', s: { obiecte: cu(PE_LOC, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Facem un elan scurt și punem piciorul de sprijin lângă minge. Lovim cu latul, pentru precizie, sau cu șiretul plin, pentru putere.', s: { obiecte: cu(PE_LOC, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când lovim, ochii stau pe minge. Precizia e mai importantă decât forța.', s: { obiecte: cu(PE_LOC, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce e mai important la șut?', var: ['precizia', 'să strig tare', 'să lovesc cu vârful'], corect: 'precizia', bine: 'Bravo! Un șut precis valorează mai mult decât unul doar tare.', rau: 'La șut, precizia e mai importantă decât forța.' } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului șutăm pentru precizie?', var: ['cu latul', 'cu călcâiul', 'cu vârful'], corect: 'cu latul', bine: 'Corect! Latul e precis, șiretul plin e puternic.', rau: 'Pentru precizie folosim latul piciorului.' } },

  // Șutul din deplasare
  { cap: 2, c: 'B', poza: 'arata', t: 'Șutul din deplasare: conducem mingea spre poartă și șutăm fără să ne oprim.' },
  { c: 'B', poza: 'arata', t: 'Ultima atingere împinge mingea puțin în față. Apoi punem piciorul de sprijin lângă ea și șutăm.' },
  { c: 'C', poza: 'gandeste', t: 'Deci nu mă opresc să pun mingea frumos?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Șutezi din mers. Așa portarul are mai puțin timp să se pregătească.' },
  { c: 'B', q: { text: 'Ce înseamnă șutul din deplasare?', var: ['șutez din mers, după conducere', 'șutez cu mingea oprită', 'arunc mingea cu mâna'], corect: 'șutez din mers, după conducere', bine: 'Corect! Conduc mingea și șutez fără să mă opresc.', rau: 'Din deplasare înseamnă că șutăm din mers, după ce am condus mingea.' } },

  // Proba
  { cap: 3, c: 'B', poza: 'arata', t: 'Proba de evaluare: conduci mingea 5 metri. Apoi șutezi la poartă din deplasare.', s: { obiecte: PROBA } },
  { c: 'B', poza: 'arata', t: 'Conduci cu atingeri mici. Ridici privirea și vezi poarta. Șutezi spre un colț, fără să te oprești.', s: { obiecte: cu(PROBA, ['minge', 'sut'], { lumina: true }) } },
  { c: 'B', q: { text: 'La probă, câți metri conduci mingea înainte de șut?', var: ['5 metri', '50 de metri', 'niciun metru'], corect: '5 metri', bine: 'Bravo! 5 metri, apoi șutul din mers.', rau: 'Conducem mingea 5 metri, apoi șutăm din deplasare.' }, s: { obiecte: cu(PROBA, 'm5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța: șutăm doar când profesorul dă semnalul. Nu șutăm când cineva strânge mingile din poartă.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum șutăm la poartă.', s: { obiecte: [], card: { titlu: '⭐ Șutul la poartă', randuri: ['Țintim jos, în colțuri', 'De pe loc: mingea oprită, alegem colțul', 'Din deplasare: șutăm din mers', 'Ochii pe minge când lovim', 'Șutăm doar la semnal, cu poarta liberă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Țintim jos, în colțuri. De pe loc, mingea stă oprită; din deplasare, șutăm din mers, după conducere. Precizia e mai importantă decât forța.' });
  return [
    e('🥅 Șutul trimite mingea spre...', 'Șutul trimite mingea spre ce?', 'poartă', ['bancă', 'vestiar']),
    e('La șutul de pe loc, mingea...', null, 'stă oprită', ['zboară prin aer', 'e în mână']),
    e('Portarul ajunge greu în...', null, 'colțurile porții', ['mijlocul porții', 'brațele lui']),
    e('Pentru o lovitură puternică folosim...', null, 'șiretul plin', ['latul', 'genunchiul']),
    e('La probă, după 5 metri de conducere...', null, 'șutez din mers', ['mă opresc și mă așez', 'iau mingea în mână']),
    e('Șutăm la poartă când...', null, 'profesorul dă semnalul', ['cineva strânge mingile', 'portarul e cu spatele']),
  ];
}

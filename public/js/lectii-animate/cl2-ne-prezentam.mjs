// Comunicare în limba română, clasa a II-a: o prezentare mai bogată (cine sunt, ce știu, ce aș vrea să învăț),
// prezentarea unui coleg cu un lucru interesant despre el și cine pe cine prezintă (te/vă cunosc). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-ne-prezentam', titlu: 'Mă prezint și îl prezint pe colegul meu', icon: '🙋', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-ne-prezentam-prezentam-pe-cineva'] };
export const CAPITOLE = ['Pornim', 'Mă prezint', 'Prezint un coleg', 'Cine pe cine', 'Regula'];

const PLAN = coloanaCuv([['p1', '1. Cine sunt?'], ['p2', '2. Ce știu și ce îmi place?'], ['p3', '3. Ce aș vrea să învăț?']], 130, { m: 26, bg: '#fde68a' }, 80);
const ELENA = { k: 'ele', e: '👧', l: 'Elena', x: 312, y: 70, m: 80 };
const PREZ = coloanaCuv([
  ['r1', 'Mă numesc Elena și sunt în clasa a II-a.'],
  ['r2', 'Știu să înot și îmi plac benzile desenate.'],
  ['r3', 'Aș vrea să învăț să cânt la chitară.'],
], 180, { m: 20 }, 70);
const MATEI = [
  { k: 'mat', e: '👦', l: 'Matei', x: 150, y: 150, m: 100 },
  { k: 'dino', e: '🦕', x: 150, y: 290, m: 70 },
  ...coloanaCuv([['m1', 'El este Matei,'], ['m2', 'colegul meu de bancă.'], ['m3', 'Matei știe multe despre dinozauri.']], 110, { m: 20, x: 400 }, 70),
];
const INTALNIRE = [
  { k: 'tan', e: '👧', l: 'sora mea', x: 150, y: 140, m: 100 },
  { k: 'sag', e: '➡️', x: 312, y: 140, m: 60 },
  { k: 'mare', e: '👩‍🏫', l: 'doamna învățătoare', x: 474, y: 140, m: 100 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să spui cum te cheamă și câți ani ai. Azi învățăm o prezentare mai bogată și cum prezentăm un coleg.' },
  { c: 'C', poza: 'gandeste', t: 'Ce altceva mai pot spune despre mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O prezentare bună are trei părți. Întâi spui cine ești. Apoi spui ce știi să faci și ce îți place. La sfârșit, ce ai vrea să înveți.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Uite cum se prezintă Elena. Mă numesc Elena și sunt în clasa a doua. Știu să înot și îmi plac benzile desenate. Aș vrea să învăț să cânt la chitară.', s: { obiecte: [ELENA, ...PREZ] } },
  { c: 'B', q: { text: 'Ce propoziție spune ce ai vrea să înveți?', var: ['Vreau să învăț șah.', 'Mă numesc Dan.', 'Am opt ani.'], corect: 'Vreau să învăț șah.', bine: 'Bravo! Așa spunem ce ne dorim să învățăm.', rau: 'Ce ne dorim să învățăm spunem cu: Aș vrea să învăț… sau Vreau să învăț…' }, s: { obiecte: [ELENA, ...cu(PREZ, 'r3', { lumina: true })] } },
  { c: 'C', poza: 'bucuros', t: 'Eu știu să merg pe role și îmi plac puzzle-urile. Aș vrea să învăț să fac prăjituri!', s: { obiecte: PLAN.map((o) => ({ ...o, lumina: true })) } },
  { c: 'B', poza: 'arata', t: 'Când ne prezentăm unor colegi noi, nu spunem adresa sau numărul de telefon. Ele rămân în familie.', s: { obiecte: [{ k: 'em', e: '🏠🔒', x: 312, y: 150, m: 100 }, { k: 'fr', w: 'Adresa rămâne în familie.', box: true, m: 26, x: 312, y: 290 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când prezentăm un coleg, spunem cine este pentru noi și un lucru interesant despre el. El este Matei, colegul meu de bancă. Matei știe multe despre dinozauri.', s: { obiecte: MATEI } },
  { c: 'B', poza: 'arata', t: 'Lucrul interesant îi ajută pe ceilalți să înceapă o discuție. Cine iubește dinozaurii are deja un subiect cu Matei!', s: { obiecte: cu(MATEI, ['m3', 'dino'], { lumina: true }) } },
  { c: 'B', q: { text: 'Prezinți o colegă. Ce adaugi după: Ea este Sara?', var: ['Sara cântă frumos.', 'Eu am un câine.', 'Mâine plouă.'], corect: 'Sara cântă frumos.', bine: 'Bravo! Ai spus ceva interesant chiar despre Sara.', rau: 'Spunem un lucru despre colega pe care o prezentăm: Sara cântă frumos.' }, s: { obiecte: [{ k: 'em', e: '👧🎤', x: 312, y: 160, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Bipo, ea este Ana, prietena mea. Ana știe să facă animale din hârtie.', s: { obiecte: [{ k: 'em', e: '👧🦢', x: 312, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un secret al politeții. Când două persoane nu se cunosc, îl prezentăm pe cel mai tânăr celui mai în vârstă.', s: { obiecte: INTALNIRE } },
  { c: 'B', poza: 'arata', t: 'Mai întâi ne adresăm celui mare: Doamnă învățătoare, ea este sora mea, Irina. Apoi spunem: Irina, ea este doamna mea învățătoare.', s: { obiecte: [...INTALNIRE, { k: 'fr', w: 'Doamnă învățătoare, ea este sora mea, Irina.', box: true, m: 20, x: 312, y: 300 }] } },
  { c: 'B', q: { text: 'Prietena ta și bunica nu se cunosc. Pe cine prezinți întâi?', var: ['pe prietena mea', 'pe bunica'], corect: 'pe prietena mea', bine: 'Corect! Pe cel mai tânăr îl prezentăm celui mai în vârstă.', rau: 'Pe cel mai tânăr îl prezentăm celui mai în vârstă: Bunico, ea este prietena mea.' }, s: { obiecte: [{ k: 'tan', e: '👧', x: 200, y: 150, m: 110 }, { k: 'mare', e: '👵', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, cei care s-au cunoscut își spun o vorbă bună. Adultul spune: Mă bucur să te cunosc! Copilul răspunde: Mă bucur să vă cunosc!', s: { obiecte: [{ k: 'tan', e: '👧', x: 150, y: 130, m: 100 }, { k: 'w1', w: '…să vă cunosc!', box: true, m: 24, x: 150, y: 270 }, { k: 'mare', e: '👩‍🏫', x: 474, y: 130, m: 100 }, { k: 'w2', w: '…să te cunosc!', box: true, m: 24, x: 474, y: 270 }] } },
  { c: 'B', q: { text: 'Ce cuvânt lipsește când îi vorbești unui adult? Mă bucur să … cunosc!', rostit: 'Ce cuvânt spui unui adult: mă bucur să te cunosc, sau mă bucur să vă cunosc?', var: ['vă', 'te'], corect: 'vă', bine: 'Bravo! Celor mari le vorbim cu vă.', rau: 'Unui adult îi spunem politicos: Mă bucur să vă cunosc!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne prezentăm și cum prezentăm pe altcineva.', s: { obiecte: [], card: { titlu: '⭐ Ne prezentăm', randuri: ['Eu: cine sunt, ce știu, ce aș vrea să învăț.', 'Colegul: cine este + un lucru interesant.', 'Pe cel tânăr îl prezentăm celui mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne prezentăm în trei părți, iar pe coleg îl prezentăm cu un lucru interesant despre el.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce spui la sfârșitul prezentării tale?', null, 'ce vreau să învăț', ['adresa mea', 'ce am mâncat azi']),
    e('Ce NU spui unor colegi noi?', 'Ce nu spui unor colegi noi?', 'numărul de telefon', ['ce îmi place', 'în ce clasă sunt'], 'Adresa și numărul de telefon rămân în familie.'),
    e('Cum îl prezinți pe Mihai?', null, 'El este Mihai.', ['Ea este Mihai.', 'Tu ești Mihai.']),
    e('Ce adaugi când prezinți un coleg?', null, 'un lucru interesant', ['o glumă urâtă', 'nota lui']),
    e('Pe cine prezentăm întâi?', null, 'pe cel mai tânăr', ['pe cel mai mare', 'pe cel mai înalt'], 'Pe cel mai tânăr îl prezentăm celui mai în vârstă.'),
    e('Un adult îți spune: Mă bucur să te cunosc! Ce răspunzi?', null, 'Și eu mă bucur!', ['Pa!', 'Nu știu.'], 'Răspundem politicos: Și eu mă bucur să vă cunosc!'),
  ];
}

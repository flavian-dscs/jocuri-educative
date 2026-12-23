// Opțional „Educație prin minibaschet”, clasa a III-a: ce este minibaschetul (baschet simplificat, pentru băieți și
// fete, în echipe mixte); echipa (cel mult 12, cel puțin 8 jucători, cel puțin o fată în teren); terenul (28 × 15 m,
// cel puțin 24 × 12 m); panoul și coșul (3,05 m, cel puțin 2,60 m); mingea nr. 5. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-ce-este', titlu: 'Ce este minibaschetul?', icon: '🏀', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-ce-este-minibaschetul'] };
export const CAPITOLE = ['Pornim', 'Echipa', 'Terenul', 'Coșul și mingea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['ec', '👧🧒', 'echipa'], ['te', '🟧', 'terenul'], ['co', '🗑️', 'coșul'], ['mi', '🏀', 'mingea']], 170, { m: 80 });
const MIXT = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `a${i}`, e: i === 1 || i === 3 ? '👧' : '🧒', m: 60, x: 110 + i * 100, y: 170 })),
  et('cinci', '5 jucători în teren, din fiecare echipă', 312, 280, '#bfdbfe', 20),
];
const ECHIPA = [
  et('max', 'cel mult 12 jucători', 160, 110, '#bbf7d0', 22),
  et('min', 'cel puțin 8 jucători', 464, 110, '#fde68a', 22),
  { k: 'banca', e: '🪑', l: 'rezervele, pe bancă', m: 70, x: 160, y: 250 },
  { k: 'fata', e: '👧', l: 'cel puțin o fată în teren', m: 70, x: 464, y: 250 },
];
const TEREN = [
  { k: 'teren', w: '▭', c: '#f97316', m: 260, x: 312, y: 200 },
  { k: 'c1', e: '🗑️', m: 40, x: 120, y: 200 }, { k: 'c2', e: '🗑️', m: 40, x: 504, y: 200 },
  et('lung', '28 m lungime', 312, 60, '#fed7aa', 20),
  et('lat', '15 m lățime', 312, 340, '#fed7aa', 20),
];
const LINII = coloanaCuv([['l1', 'liniile de fund: la capete, sub coșuri'], ['l2', 'liniile laterale: pe lungime'], ['l3', 'linia de mijloc: împarte terenul în două']], 110, { m: 22, bg: '#fef3c7' }, 80);
const COSUL = [
  { k: 'panou', e: '🗑️', l: 'panoul și inelul cu plasă', m: 100, x: 200, y: 160 },
  et('h', 'inelul la 3,05 m', 450, 120, '#bfdbfe', 22),
  et('h2', 'pentru copii: cel puțin 2,60 m', 450, 190, '#dbeafe', 20),
  { k: 'copil', e: '🧒', m: 60, x: 200, y: 320 },
];
const MINGEA = [
  { k: 'mica', e: '🏀', l: 'mingea nr. 5', m: 70, x: 190, y: 170 },
  { k: 'mare', e: '🏀', l: 'mingea adulților', m: 110, x: 434, y: 170 },
  et('m5', 'mai mică și mai ușoară: o stăpânim mai bine', 312, 310, '#fef3c7', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm ce este minibaschetul: cine joacă, pe ce teren, la ce coș și cu ce minge.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Minibaschetul este baschetul pentru copii, un joc de baschet simplificat. Are reguli mai puține și mai ușoare, un coș mai jos și o minge mai mică.' },
  { c: 'B', poza: 'arata', t: 'Două echipe încearcă să arunce mingea în coșul celeilalte echipe. Mingea se joacă doar cu mâinile: o pasăm colegilor, o driblăm, adică o batem de podea, și o aruncăm la coș.' },
  { c: 'B', q: { text: 'Ce este minibaschetul?', var: ['baschetul simplificat, pentru copii', 'un joc cu mingea jucată cu piciorul', 'un joc doar pentru adulți'], corect: 'baschetul simplificat, pentru copii', bine: 'Corect! E baschet, cu reguli potrivite pentru copii.', rau: 'Minibaschetul este baschetul pentru copii, cu reguli mai simple.' } },

  // Echipa
  { cap: 1, c: 'B', poza: 'arata', t: 'La minibaschet joacă și băieții, și fetele, în echipe mixte. În teren, fiecare echipă are câte cinci jucători.', s: { obiecte: MIXT } },
  { c: 'B', poza: 'arata', t: 'O echipă are cel mult 12 jucători și cel puțin 8. Cei care nu sunt în teren stau pe bancă, la rezerve, și așteaptă să intre.', s: { obiecte: cu(ECHIPA, ['max', 'min', 'banca'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O regulă specială: în teren trebuie să fie mereu cel puțin o fată din fiecare echipă. Așa, toți copiii joacă împreună.', s: { obiecte: cu(ECHIPA, 'fata', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la minibaschet nu există echipe doar de băieți sau doar de fete?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Echipele sunt mixte. Fetele și băieții joacă în aceeași echipă și se ajută.' },
  { c: 'B', q: { text: 'Câte fete trebuie să fie, cel puțin, în teren, din fiecare echipă?', var: ['cel puțin una', 'niciuna', 'toate cele cinci'], corect: 'cel puțin una', bine: 'Bravo! Cel puțin o fată din fiecare echipă e mereu în teren.', rau: 'Regula cere cel puțin o fată din fiecare echipă în teren.' } },
  { c: 'B', q: { text: 'Câți jucători poate avea, cel mult, o echipă de minibaschet?', var: ['12', '5', '20'], corect: '12', bine: 'Corect! Cel mult 12, iar în teren joacă 5.', rau: 'O echipă are cel mult 12 jucători și cel puțin 8.' } },

  // Terenul
  { cap: 2, c: 'B', poza: 'arata', t: 'Terenul de minibaschet este un dreptunghi. Lungimea lui este de 28 de metri, iar lățimea de 15 metri. La fiecare capăt este câte un coș.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Dacă sala e mai mică, terenul poate fi mai mic, dar nu mai mic de 24 de metri pe 12 metri.', s: { obiecte: cu(TEREN, ['lung', 'lat'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Terenul are linii. Liniile de fund sunt la capete, sub coșuri. Liniile laterale sunt pe lungime. Linia de mijloc împarte terenul în două jumătăți.', s: { obiecte: LINII } },
  { c: 'B', q: { text: 'Ce lungime are terenul de minibaschet?', var: ['28 de metri', '100 de metri', '5 metri'], corect: '28 de metri', bine: 'Corect! 28 de metri lungime și 15 metri lățime.', rau: 'Terenul are 28 de metri lungime și 15 metri lățime.' }, s: { obiecte: TEREN } },

  // Coșul și mingea
  { cap: 3, c: 'B', poza: 'arata', t: 'Coșul este un inel cu plasă, prins de un panou. Panoul este o placă dreptunghiulară, de care mingea poate să ricoșeze în coș.', s: { obiecte: cu(COSUL, 'panou', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La adulți, inelul este la 3 metri și 5 centimetri de la podea. Pentru copii, coșul poate fi coborât, dar nu mai jos de 2 metri și 60 de centimetri.', s: { obiecte: cu(COSUL, ['h', 'h2'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce poate fi coșul mai jos pentru copii?', var: ['ca să putem înscrie mai ușor', 'ca să nu se vadă', 'ca să-l atingem cu capul'], corect: 'ca să putem înscrie mai ușor', bine: 'Corect! Coșul potrivit înălțimii noastre ne ajută să reușim.', rau: 'Coșul e coborât ca să-l putem atinge cu mingea mai ușor.' } },
  { c: 'B', poza: 'arata', t: 'La minibaschet folosim mingea numărul 5. Ea este mai mică și mai ușoară decât mingea adulților, așa că o prindem, o driblăm și o aruncăm mai bine.', s: { obiecte: MINGEA } },
  { c: 'B', q: { text: 'Ce minge folosim la minibaschet?', var: ['mingea numărul 5', 'o minge de tenis', 'mingea cea mai grea'], corect: 'mingea numărul 5', bine: 'Bravo! Mingea nr. 5 e pe măsura mâinilor noastre.', rau: 'La minibaschet folosim mingea numărul 5, mai mică și mai ușoară.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce este minibaschetul.', s: { obiecte: [], card: { titlu: '⭐ Minibaschetul', randuri: ['Baschet pentru copii, cu reguli simple', 'Echipe mixte: 8–12 jucători, 5 în teren', 'Cel puțin o fată din fiecare echipă în teren', 'Terenul: 28 pe 15 metri', 'Coșul mai jos, mingea nr. 5'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Minibaschetul e baschetul pentru copii: echipe mixte de 8–12 jucători, 5 în teren, cel puțin o fată în teren, terenul de 28 pe 15 metri, coșul la cel puțin 2,60 m și mingea nr. 5.' });
  return [
    e('În teren, fiecare echipă de minibaschet are...', null, '5 jucători', ['11 jucători', '2 jucători']),
    e('Echipele de minibaschet sunt...', null, 'mixte: băieți și fete', ['doar de băieți', 'doar de fete']),
    e('O echipă are cel puțin...', null, '8 jucători', ['30 de jucători', '1 jucător']),
    e('Terenul de minibaschet are lățimea de...', null, '15 metri', ['2 metri', '50 de metri']),
    e('Mingea de minibaschet are numărul...', null, '5', ['10', '1']),
    e('Placa de care e prins inelul se numește...', null, 'panou', ['poartă', 'fileu']),
  ];
}

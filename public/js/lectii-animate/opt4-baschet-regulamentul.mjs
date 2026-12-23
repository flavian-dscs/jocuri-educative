// Opțional „Educație prin minibaschet”, clasa a IV-a: regulamentul de întrecere: echipa, terenul, coșul, mingea nr. 5,
// timpul de joc (4 perioade de 8 minute), coșul reușit și valoarea lui, schimbările (regimul 4+1 din regulamentul
// clasei), aruncările libere, echipamentul. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-baschet-regulamentul', titlu: 'Regulamentul de întrecere: echipa, timpul de joc, punctele și schimbările', icon: '📋', clasa: 4, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-minibaschet-regulamentul-de-intrecere'] };
export const CAPITOLE = ['Pornim', 'Echipa și terenul', 'Timpul și punctele', 'Schimbări și echipament', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['ech', '👕', 'echipa'], ['ter', '🏟️', 'terenul'], ['tim', '⏱️', 'timpul'], ['pct', '🔢', 'punctele']], 170, { m: 80 });
const TEREN = [
  { k: 'cadru', w: '▭', c: '#f59e0b', m: 260, x: 312, y: 200 },
  { k: 'c1', e: '🥅', x: 60, y: 200, m: 40 }, { k: 'c2', e: '🥅', x: 564, y: 200, m: 40 },
  { k: 'mij', w: '│', c: '#ffffff', m: 160, x: 312, y: 200 }, { k: 'cerc', w: '◯', c: '#ffffff', m: 60, x: 312, y: 200 },
  et('lm', 'liniile de margine: cele lungi', 312, 50, '#bfdbfe', 18),
  et('lf', 'liniile de fund: cele scurte, sub coșuri', 312, 350, '#fde68a', 18),
];
const ECHIPA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔵', m: 40, x: 120 + i * 96, y: 130 })),
  et('pe', '5 jucători pe teren', 312, 200, '#bfdbfe', 22),
  ...[0, 1, 2].map((i) => ({ k: `r${i}`, e: '🪑', m: 34, x: 230 + i * 80, y: 280 })),
  et('rez', 'ceilalți, rezerve pe bancă', 312, 340, '#e5e7eb', 20),
];
const TIMP = [
  ...[1, 2, 3, 4].map((i) => ({ k: `p${i}`, w: `perioada ${i}: 8 min`, box: true, bg: i % 2 ? '#bbf7d0' : '#bfdbfe', m: 19, x: 312, y: 40 + i * 55 })),
  et('mb', '🏀 începe cu mingea de arbitru, în cercul de la mijloc', 312, 330, '#fde68a', 18),
];
const PUNCTE = rand([['doi', '✌️', 'coș din acțiune: 2 puncte'], ['unu', '☝️', 'aruncare liberă: 1 punct']], 170, { m: 90 });
const ECHIPAMENT = rand([['mai', '🎽', 'maiou cu număr, culoarea echipei'], ['pan', '🩳', 'pantaloni scurți'], ['inc', '👟', 'pantofi de sport'], ['bij', '🚫💍', 'fără bijuterii']], 180, { m: 64 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ca să ne întrecem corect cu altă clasă, avem nevoie de reguli pe care le știm toți. Azi învățăm regulamentul de întrecere pentru minibaschet, la clasele a III-a și a IV-a.', s: { obiecte: START } },

  // Echipa și terenul
  { cap: 1, c: 'B', poza: 'arata', t: 'O echipă are mai mulți jucători, dar pe teren sunt câte cinci din fiecare echipă. Ceilalți sunt rezerve: stau pe bancă și intră prin schimbări.', s: { obiecte: ECHIPA } },
  { c: 'B', q: { text: 'Câți jucători are fiecare echipă pe teren?', var: ['cinci', 'trei', 'unsprezece'], corect: 'cinci', bine: 'Corect! Cinci contra cinci.', rau: 'La minibaschet sunt câte cinci jucători din fiecare echipă pe teren.' } },
  { c: 'B', poza: 'arata', t: 'Terenul este un dreptunghi. Liniile lungi sunt liniile de margine, cele scurte, de sub coșuri, sunt liniile de fund. La mijloc e linia de centru, cu cercul central. Liniile nu fac parte din teren: mingea pe linie e afară.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'La fiecare capăt e un coș: un inel cu plasă, prins de un panou. La minibaschet, coșul e mai jos decât la cei mari, la 2,60 metri, iar mingea este mai mică și mai ușoară: mingea numărul 5.', s: { obiecte: rand([['cos', '🥅', 'coșul: 2,60 m'], ['min', '🏀', 'mingea nr. 5']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Mingea atinge linia de margine. Unde e?', var: ['afară', 'în teren'], corect: 'afară', bine: 'Corect! Linia nu face parte din teren.', rau: 'Liniile nu fac parte din teren. Mingea pe linie e afară.' } },

  // Timpul și punctele
  { cap: 2, c: 'B', poza: 'arata', t: 'Meciul are patru perioade de câte opt minute. Între perioade sunt pauze scurte, iar la jumătatea meciului, o pauză mai lungă. Jocul începe cu mingea de arbitru, aruncată în sus în cercul central, între doi jucători.', s: { obiecte: TIMP } },
  { c: 'B', q: { text: 'Câte perioade are un meci de minibaschet și cât durează fiecare?', var: ['4 perioade de 8 minute', '2 reprize de 45 de minute', '3 perioade de 20 de minute'], corect: '4 perioade de 8 minute', bine: 'Bravo! Patru perioade, câte opt minute.', rau: 'Regulamentul nostru are 4 perioade de câte 8 minute.' } },
  { c: 'B', poza: 'arata', t: 'Un coș reușit din acțiune valorează două puncte. O aruncare liberă reușită valorează un punct. Aruncarea liberă se execută de pe linia de aruncări libere, fără ca cineva să ne apere. Câștigă echipa cu mai multe puncte.', s: { obiecte: PUNCTE } },
  { c: 'C', poza: 'gandeste', t: 'Deci trei coșuri din acțiune și o aruncare liberă fac șapte puncte!' },
  { c: 'B', q: { text: 'Câte puncte valorează o aruncare liberă reușită?', var: ['un punct', 'două puncte', 'trei puncte'], corect: 'un punct', bine: 'Corect! Coșul din acțiune valorează două.', rau: 'Aruncarea liberă reușită valorează un punct; coșul din acțiune, două.' } },
  { c: 'B', poza: 'arata', t: 'Regulamentul întrecerii noastre prevede și aruncări libere în pauză. Profesorul ne spune înainte de meci câte se aruncă și cum se numără. Fiecare copil exersează așa aruncarea liberă.', s: { obiecte: cu(PUNCTE, 'unu', { lumina: true }) } },

  // Schimbări și echipament
  { cap: 3, c: 'B', poza: 'arata', t: 'Schimbările se fac doar când jocul e oprit. Jucătorul care intră așteaptă la margine, lângă masa oficială, până îi face semn arbitrul. Regulamentul clasei noastre are un regim al schimbărilor numit 4+1, pe care profesorul îl explică înainte de întrecere, ca toți copiii să joace.' },
  { c: 'B', q: { text: 'Când intră o rezervă în teren?', var: ['când jocul e oprit și arbitrul îi face semn', 'oricând vrea, în timpul jocului', 'doar la sfârșitul meciului'], corect: 'când jocul e oprit și arbitrul îi face semn', bine: 'Corect! Schimbarea se face cu jocul oprit.', rau: 'O rezervă nu intră în timpul fazei. Așteaptă oprirea jocului și semnul arbitrului.' } },
  { c: 'B', poza: 'arata', t: 'Echipamentul: maiou cu număr, de aceeași culoare pentru toată echipa, pantaloni scurți și pantofi de sport. Nu purtăm bijuterii, ceasuri sau agrafe tari. Numărul de pe maiou îl ajută pe arbitru să știe cine a făcut o greșeală.', s: { obiecte: ECHIPAMENT } },
  { c: 'B', q: { text: 'De ce are fiecare jucător un număr pe maiou?', var: ['ca arbitrul și scorerul să știe cine e', 'ca să fie mai frumos', 'ca să știm vârsta lui'], corect: 'ca arbitrul și scorerul să știe cine e', bine: 'Bravo! Numărul trece în foaia de joc.', rau: 'Numărul ne arată cine e fiecare jucător, pentru arbitru și pentru scorer.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulamentul de întrecere.', s: { obiecte: [], card: { titlu: '⭐ Regulamentul de minibaschet', randuri: ['5 jucători pe teren; ceilalți sunt rezerve', 'Mingea nr. 5; coșul la 2,60 m; linia e afară', '4 perioade de câte 8 minute', 'Coș din acțiune: 2 puncte; aruncare liberă: 1 punct', 'Schimbări cu jocul oprit; maiou cu număr, fără bijuterii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La minibaschet sunt 5 jucători pe teren, mingea e nr. 5, meciul are 4 perioade de 8 minute. Coșul din acțiune valorează 2 puncte, aruncarea liberă 1 punct. Schimbările se fac cu jocul oprit.' });
  return [
    e('La minibaschet folosim mingea numărul...', null, '5', ['7', '1']),
    e('Un meci are 4 perioade de câte...', null, '8 minute', ['45 de minute', '1 minut']),
    e('Un coș reușit din acțiune valorează...', null, '2 puncte', ['10 puncte', '5 puncte']),
    e('Liniile terenului fac parte din teren?', null, 'nu, linia e afară', ['da, linia e în teren']),
    e('🔄 Schimbările se fac când jocul e...', 'Când se fac schimbările?', 'oprit', ['în plină fază', 'terminat']),
    e('Jocul începe cu mingea de arbitru, în...', null, 'cercul central', ['colțul terenului', 'vestiar']),
  ];
}

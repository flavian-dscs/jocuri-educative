// Opționalul Ora de fotbal, clasa a IV-a: prevederi regulamentare. Lovitura liberă directă (faulturile asupra
// adversarului, hențul); lovitura liberă indirectă (jocul periculos, obstrucția, alunecarea, greșelile portarului);
// lovitura de pedeapsă de la 7 m; sancțiunile disciplinare: cartonașul galben, eliminarea temporară de 2 minute,
// cartonașul roșu; primirea calmă a observațiilor arbitrului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-faulturi-sanctiuni', titlu: 'Faulturile, loviturile libere, lovitura de pedeapsă, cartonașele', icon: '🟨', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-faulturi-sanctiuni'] };
export const CAPITOLE = ['Lovitura liberă directă', 'Lovitura liberă indirectă', 'Lovitura de pedeapsă', 'Cartonașele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['di', '⚽', 'directă'], ['in', '☝️', 'indirectă'], ['pe', '🥅', '7 metri'], ['ca', '🟨', 'cartonașe']], 170, { m: 80 });
const DIRECTA = coloanaCuv([['d1', '🦵 lovesc sau încerc să lovesc adversarul'], ['d2', '🦶 îi pun piedică'], ['d3', '🙅 îl împing sau îl țin'], ['d4', '✋ joc mingea cu mâna (henț)']], 90, { m: 23, bg: '#fecaca' }, 66);
const INDIRECTA = coloanaCuv([['i1', '🦶⬆️ joc periculos: piciorul sus, lângă capul cuiva'], ['i2', '🚧 obstrucție: îi blochez drumul, fără să joc mingea'], ['i3', '⛔ alunecarea pe jos spre minge'], ['i4', '🧤 greșelile portarului']], 90, { m: 20, bg: '#fde68a' }, 66);
const PORTAR = coloanaCuv([['g1', 'ține mingea în mâini prea mult'], ['g2', 'prinde cu mâna pasa dată cu piciorul de un coleg'], ['g3', 'o lasă jos și o prinde iar cu mâna']], 120, { m: 21, bg: '#bfdbfe' }, 80);
const PEDEAPSA = [
  ob('po', '🥅', '', 312, 70, 110),
  ob('pt', '🧤', 'portarul, pe linia porții', 312, 150, 50),
  ob('mi', '⚽', 'punctul de 7 metri', 312, 260, 40),
  ob('ex', '🏃', 'executantul', 312, 315, 50),
  et('ce', 'ceilalți: în afara suprafeței de pedeapsă', 312, 372, '#e5e7eb', 17),
];
const CARTONASE = [
  ob('g', '🟨', 'galben: avertisment', 110, 170, 90),
  ob('t', '⏱️', 'eliminare 2 minute', 312, 170, 90),
  ob('r', '🟥', 'roșu: eliminat din meci', 514, 170, 90),
  et('c', 'acceptăm calm decizia arbitrului', 312, 320, '#bbf7d0', 21),
];

export const PASI = [
  // Lovitura liberă directă
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. În clasa a treia am învățat cum începe și cum se desfășoară un meci. Azi învățăm ce se întâmplă când cineva greșește: loviturile libere, lovitura de pedeapsă și cartonașele.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Lovitura liberă directă se acordă pentru faulturile asupra adversarului: când lovești sau încerci să lovești un adversar, îi pui piedică, îl împingi sau îl ții. Și pentru henț, adică atunci când un jucător de câmp joacă mingea cu mâna.', s: { obiecte: DIRECTA } },
  { c: 'B', poza: 'arata', t: 'Lovitura se execută din locul greșelii, cu mingea nemișcată. Se numește directă pentru că din ea se poate înscrie gol direct în poarta adversă.' },
  { c: 'B', q: { text: 'Un jucător îi pune piedică adversarului. Ce acordă arbitrul?', var: ['lovitură liberă directă', 'lovitură de început', 'nimic, jocul continuă'], corect: 'lovitură liberă directă', bine: 'Corect! Piedica este un fault asupra adversarului.', rau: 'Piedica e fault asupra adversarului, iar pentru ea se acordă lovitură liberă directă.' } },

  // Lovitura liberă indirectă
  { cap: 1, c: 'B', poza: 'arata', t: 'Lovitura liberă indirectă se acordă pentru alte greșeli: jocul periculos, de exemplu piciorul ridicat lângă capul cuiva; obstrucția, adică blocarea drumului adversarului fără să joci mingea; și alunecarea pe jos spre minge.', s: { obiecte: INDIRECTA } },
  { c: 'B', poza: 'arata', t: 'Tot cu lovitură liberă indirectă se sancționează greșelile portarului: când ține mingea în mâini prea mult, când prinde cu mâna o pasă dată intenționat cu piciorul de un coleg sau când lasă mingea jos și o prinde iar cu mâna, fără s-o fi atins altcineva.', s: { obiecte: PORTAR } },
  { c: 'B', poza: 'arata', t: 'La lovitura liberă indirectă, arbitrul ține brațul ridicat. Golul este valabil numai dacă mingea mai atinge un alt jucător înainte să intre în poartă.', s: { obiecte: cu(INDIRECTA, 'i4', { lumina: true }) } },
  { c: 'B', q: { text: 'Executantul unei lovituri libere indirecte trimite mingea direct în poartă, fără s-o mai atingă nimeni. Este gol?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! La indirectă, mingea trebuie să mai atingă un jucător.', rau: 'Din lovitura liberă indirectă nu se poate înscrie direct. Mingea trebuie să mai atingă un jucător.' } },
  { c: 'B', q: { text: 'Pentru ce greșeală se acordă lovitură liberă indirectă?', var: ['alunecarea pe jos spre minge', 'piedica pusă adversarului', 'împingerea adversarului'], corect: 'alunecarea pe jos spre minge', bine: 'Bravo! Piedica și împingerea se sancționează cu lovitură directă.', rau: 'Piedica și împingerea sunt faulturi asupra adversarului: directă. Alunecarea se sancționează cu indirectă.' } },

  // Lovitura de pedeapsă
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă un apărător face, în propria suprafață de pedeapsă, o greșeală pentru care se dă lovitură liberă directă, arbitrul acordă lovitură de pedeapsă. Mingea se așază pe punctul de 7 metri.', s: { obiecte: PEDEAPSA } },
  { c: 'B', poza: 'arata', t: 'Executantul șutează direct la poartă. Portarul stă pe linia porții, iar ceilalți jucători așteaptă în afara suprafeței de pedeapsă până când mingea este lovită.', s: { obiecte: cu(PEDEAPSA, ['pt', 'ce'], { lumina: true }) } },
  { c: 'B', q: { text: 'De la ce distanță se execută lovitura de pedeapsă în jocul nostru?', var: ['de la 7 metri', 'de la 11 metri', 'de la 2 metri'], corect: 'de la 7 metri', bine: 'Corect! În fotbalul pentru copii, terenul e mai mic, iar lovitura de pedeapsă e de la 7 metri.', rau: 'În regulamentul nostru, lovitura de pedeapsă se execută de la 7 metri.' } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă îl împing pe atacant în suprafața mea de pedeapsă, e lovitură de la 7 metri?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! De aceea apărătorii buni joacă mingea, nu adversarul, mai ales lângă poarta lor.' },

  // Cartonașele
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe lângă lovituri, arbitrul poate da sancțiuni disciplinare. Cartonașul galben este un avertisment, de exemplu pentru un comportament nesportiv sau pentru protest. Eliminarea temporară de 2 minute înseamnă că jucătorul iese 2 minute de pe teren, iar echipa lui joacă, în acest timp, cu unul mai puțin.', s: { obiecte: cu(CARTONASE, ['g', 't'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cartonașul roșu înseamnă eliminarea din meci, pentru o greșeală foarte gravă, de exemplu lovirea intenționată a unui adversar sau jignirea cuiva.', s: { obiecte: cu(CARTONASE, 'r', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă cartonașul galben?', var: ['un avertisment', 'eliminarea din meci', 'un gol în plus'], corect: 'un avertisment', bine: 'Corect! E semnul că trebuie să fii mai atent.', rau: 'Eliminarea din meci e cartonașul roșu. Cartonașul galben este un avertisment.' } },
  { c: 'B', poza: 'arata', t: 'Când arbitrul ne face o observație sau ne sancționează, o primim calm. Nu protestăm, nu strigăm și nu gesticulăm. Ne cerem scuze, îl ajutăm pe adversar să se ridice și continuăm jocul cinstit.', s: { obiecte: cu(CARTONASE, 'c', { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul îți atrage atenția pentru un fault. Ce faci?', var: ['accept calm și îmi cer scuze', 'strig la arbitru', 'arunc mingea departe'], corect: 'accept calm și îmi cer scuze', bine: 'Bravo! Așa se poartă un jucător fair-play.', rau: 'Protestul poate aduce un cartonaș galben. Accepți calm observația și îți ceri scuze.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte greșelile și sancțiunile.', s: { obiecte: [], card: { titlu: '⭐ Greșeli și sancțiuni', randuri: ['Directă: lovire, piedică, împingere, ținere, henț', 'Indirectă: joc periculos, obstrucție, alunecare, greșelile portarului', 'Greșeală de directă în careul propriu: 7 metri', 'Galben: avertisment; 2 minute afară; roșu: eliminare', 'Primesc calm observațiile arbitrului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Faulturile asupra adversarului și hențul se sancționează cu lovitură liberă directă. Jocul periculos, obstrucția, alunecarea și greșelile portarului, cu indirectă. Lovitura de pedeapsă se execută de la 7 metri.' });
  return [
    e('Hențul unui jucător de câmp se sancționează cu lovitură liberă...', null, 'directă', ['indirectă', 'de început']),
    e('La lovitura liberă indirectă, arbitrul ține brațul...', null, 'ridicat', ['la spate', 'în buzunar']),
    e('Lovitura de pedeapsă se execută de la...', null, '7 metri', ['3 metri', '20 de metri', '50 de metri']),
    e('🟥 Cartonașul roșu înseamnă...', 'Ce înseamnă cartonașul roșu?', 'eliminarea din meci', ['un avertisment', 'pauza de joc', 'un gol']),
    e('Eliminarea temporară durează...', null, '2 minute', ['o oră', 'toată ziua', '10 secunde']),
    e('Portarul ține mingea în mâini prea mult. Se acordă...', null, 'lovitură liberă indirectă', ['lovitură de pedeapsă', 'cartonaș roșu']),
  ];
}

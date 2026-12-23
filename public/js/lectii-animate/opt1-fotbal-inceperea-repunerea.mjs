// Ora de fotbal (opțional), clasa I: Noțiuni de regulament – lovitura de începere (de la centrul terenului, la începutul
// reprizelor și după gol), mingea afară din joc (trece în întregime linia de margine sau linia porții), aruncarea de la
// margine (cu ambele mâini, de deasupra capului), autul de poartă repus de portar cu mâna și lovitura de la colț.
// Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-inceperea-repunerea', titlu: 'Începerea jocului și repunerea mingii', icon: '🏟️', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-inceperea-si-repunerea'] };
export const CAPITOLE = ['Pornim', 'Lovitura de începere', 'Mingea afară din joc', 'Margine, poartă, colț', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// terenul văzut de sus: liniile de margine sus și jos, liniile porților în stânga și în dreapta
const TEREN = [
  { k: 'ls', w: '━━━━━━━━━━━━━━━━━━', c: '#ffffff', m: 26, x: 312, y: 60 },
  { k: 'lj', w: '━━━━━━━━━━━━━━━━━━', c: '#ffffff', m: 26, x: 312, y: 340 },
  { k: 'lp1', w: '┃', c: '#ffffff', m: 280, x: 40, y: 200 }, { k: 'lp2', w: '┃', c: '#ffffff', m: 280, x: 584, y: 200 },
  { k: 'mij', w: '┊', c: '#ffffff', m: 280, x: 312, y: 200 },
  ob('p1', '🥅', '', 60, 200, 60), ob('p2', '🥅', '', 564, 200, 60),
];
const INCEPERE = [
  ...TEREN,
  ob('minge', '⚽', 'centrul terenului', 312, 200, 44),
  ob('a1', '🔵', '', 200, 150, 34), ob('a2', '🔵', '', 200, 250, 34), ob('a3', '🔵', '', 270, 200, 34),
  ob('r1', '🔴', '', 420, 150, 34), ob('r2', '🔴', '', 420, 250, 34), ob('r3', '🔴', '', 400, 200, 34),
];
const AFARA = [
  ...TEREN,
  et('marg', 'linia de margine', 312, 30, '#fde68a', 18),
  et('lpo', 'linia porții', 70, 370, '#bfdbfe', 18),
  ob('m1', '⚽', 'în joc: e încă pe linie', 312, 340, 36),
  ob('m2', '⚽', 'afară: a trecut toată', 480, 30, 36),
];
const MARGINE = [ob('arunca', '🙆', 'cu ambele mâini, de deasupra capului', 200, 170, 110), et('pic', 'picioarele pe sol', 200, 320, '#bbf7d0', 20), et('cine', 'aruncă echipa care NU a atins-o ultima', 450, 170, '#fde68a', 18)];
const POARTA_COLT = [
  et('aut', 'a atins-o ultima un atacant → aut de poartă', 312, 90, '#bfdbfe', 19),
  ob('portar', '🧤', 'portarul o repune cu mâna', 312, 160, 60),
  et('colt', 'a atins-o ultima un apărător → lovitura de la colț', 312, 270, '#bbf7d0', 19),
  ob('steag', '🚩', 'din colțul terenului', 312, 340, 50),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Orice joc are reguli. Azi aflăm cum începe meciul de fotbal și ce facem când mingea iese de pe teren.', s: { obiecte: TEREN } },
  { c: 'B', poza: 'arata', t: 'Terenul are linii. Pe laturile lungi sunt liniile de margine. Pe laturile scurte, unde sunt porțile, sunt liniile porților.', s: { obiecte: cu(TEREN, ['ls', 'lj', 'lp1', 'lp2'], { lumina: true }) } },

  // Lovitura de începere
  { cap: 1, c: 'B', poza: 'arata', t: 'Meciul începe cu lovitura de începere. Mingea stă pe centrul terenului. Fiecare echipă stă în jumătatea ei de teren.', s: { obiecte: INCEPERE } },
  { c: 'B', poza: 'arata', t: 'Arbitrul fluieră. Un jucător lovește mingea și jocul pornește. Adversarii stau la distanță de minge până atunci.', s: { obiecte: cu(INCEPERE, 'minge', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Lovitura de începere se dă la începutul meciului, la începutul reprizei a doua și după fiecare gol. După gol, începe echipa care a primit golul.' },
  { c: 'B', q: { text: 'De unde se dă lovitura de începere?', var: ['din centrul terenului', 'din colțul terenului', 'din poartă'], corect: 'din centrul terenului', bine: 'Corect! Mingea stă pe mijlocul terenului.', rau: 'Lovitura de începere se dă din centrul terenului.' } },
  { c: 'B', q: { text: 'Echipa albastră a dat gol. Cine dă lovitura de începere?', var: ['echipa care a primit golul', 'echipa care a dat golul', 'arbitrul'], corect: 'echipa care a primit golul', bine: 'Bravo! Echipa care a primit golul pornește din nou jocul.', rau: 'După gol, lovitura de începere o dă echipa care a primit golul.' } },

  // Mingea afară din joc
  { cap: 2, c: 'B', poza: 'arata', t: 'Mingea iese din joc când trece în întregime peste linia de margine sau peste linia porții. Pe jos sau prin aer.', s: { obiecte: AFARA } },
  { c: 'B', poza: 'arata', t: 'Atenție: dacă mingea e încă puțin pe linie, ea este în joc! Jocul se oprește și când fluieră arbitrul.', s: { obiecte: cu(AFARA, ['m1', 'm2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci mingea de pe linie nu e afară?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! E afară doar când a trecut toată de linie.' },
  { c: 'B', q: { text: 'Mingea stă jumătate pe linia de margine. Ce e?', var: ['e încă în joc', 'e afară din joc', 'e gol'], corect: 'e încă în joc', bine: 'Corect! Ca să fie afară, trebuie să treacă toată.', rau: 'Mingea e afară doar când trece în întregime linia.' } },

  // Margine, poartă, colț
  { cap: 3, c: 'B', poza: 'arata', t: 'Mingea a ieșit peste linia de margine. Facem aruncarea de la margine. Aruncă echipa care NU a atins-o ultima.', s: { obiecte: MARGINE } },
  { c: 'B', poza: 'arata', t: 'Aruncăm cu ambele mâini, de deasupra capului. Stăm cu fața spre teren. Ambele picioare rămân pe sol.', s: { obiecte: cu(MARGINE, ['arunca', 'pic'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se face aruncarea de la margine?', var: ['cu ambele mâini, de deasupra capului', 'cu o mână, de jos', 'cu piciorul'], corect: 'cu ambele mâini, de deasupra capului', bine: 'Bravo! Și cu picioarele pe sol.', rau: 'La margine aruncăm cu ambele mâini, de deasupra capului.' } },
  { c: 'B', poza: 'arata', t: 'Mingea a ieșit peste linia porții, dar nu e gol. Dacă a atins-o ultima un atacant, e aut de poartă. Portarul repune mingea cu mâna.', s: { obiecte: cu(POARTA_COLT, ['aut', 'portar'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă a atins-o ultima un apărător sau portarul, e lovitura de la colț. Atacanții lovesc mingea din colțul terenului, din partea pe unde a ieșit.', s: { obiecte: cu(POARTA_COLT, ['colt', 'steag'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un apărător a trimis mingea peste linia propriei porți. Ce urmează?', var: ['lovitura de la colț', 'aruncarea de la margine', 'lovitura de începere'], corect: 'lovitura de la colț', bine: 'Corect! Atacanții execută din colțul terenului.', rau: 'Când apărătorul trimite mingea peste linia porții lui, urmează lovitura de la colț.' } },
  { c: 'B', q: { text: 'Cine repune mingea la autul de poartă?', var: ['portarul, cu mâna', 'atacantul, cu capul', 'arbitrul'], corect: 'portarul, cu mâna', bine: 'Bravo! Portarul o dă unui coleg.', rau: 'La autul de poartă, portarul repune mingea cu mâna.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum începe jocul și cum repunem mingea.', s: { obiecte: [], card: { titlu: '⭐ Începerea și repunerea', randuri: ['Lovitura de începere: din centrul terenului', 'Mingea e afară când trece toată linia', 'Margine: cu ambele mâini, de deasupra capului', 'Aut de poartă: portarul repune cu mâna', 'Colț: când apărătorul a atins-o ultima'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Jocul începe din centrul terenului. Mingea e afară când trece toată linia. La margine aruncăm cu ambele mâini; la autul de poartă repune portarul; la colț execută atacanții.' });
  return [
    e('Lovitura de începere se dă și după...', null, 'fiecare gol', ['fiecare pasă', 'fiecare aruncare']),
    e('Mingea e afară când trece linia...', null, 'în întregime', ['pe jumătate', 'deloc']),
    e('🙆 La aruncarea de la margine, picioarele stau...', 'La aruncarea de la margine, unde stau picioarele?', 'pe sol', ['în aer', 'pe minge']),
    e('🔵 Mingea iese pe margine, atinsă ultima de un jucător albastru. Cine aruncă?', 'Mingea iese pe margine, atinsă ultima de un jucător albastru. Cine aruncă?', 'echipa roșie', ['echipa albastră', 'arbitrul']),
    e('🚩 Lovitura de la colț se execută din...', 'De unde se execută lovitura de la colț?', 'colțul terenului', ['centrul terenului', 'poarta proprie']),
    e('La autul de poartă, mingea o repune...', null, 'portarul, cu mâna', ['atacantul, cu capul', 'un spectator']),
  ];
}

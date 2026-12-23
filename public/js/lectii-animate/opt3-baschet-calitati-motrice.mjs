// Opțional „Educație prin minibaschet”, clasa a III-a: calitățile motrice de care avem nevoie în minibaschet: viteza
// (de reacție la semnale văzute și simțite, de execuție, de deplasare pe distanțe scurte), forța (explozivă a
// picioarelor și a brațelor, statică, dinamică), coordonarea (precizia cu mingea, jocul cu partenerii), rezistența la
// efort, mobilitatea șoldului și a umerilor; capacitatea aerobă și revenirea după efort (pulsul). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-baschet-calitati-motrice', titlu: 'Viteză, forță, coordonare, rezistență', icon: '💪', clasa: 3, materie: 'minibaschet', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minibaschet-calitati-motrice'] };
export const CAPITOLE = ['Viteza', 'Forța', 'Coordonarea și mobilitatea', 'Rezistența și revenirea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const PATRU = rand([['vi', '⚡', 'viteză'], ['fo', '💪', 'forță'], ['co', '🤹', 'coordonare'], ['re', '🔋', 'rezistență']], 170, { m: 80 });
const VITEZA = coloanaCuv([['r', 'de reacție: pornesc imediat la semnal'], ['x', 'de execuție: fac mișcarea repede'], ['d', 'de deplasare: alerg repede pe distanțe scurte']], 100, { m: 22, bg: '#fef9c3' }, 90);
const SEMNALE = [
  { k: 'ochi', e: '👀', l: 'semnal văzut: steag, mână, culoare', m: 80, x: 170, y: 170 },
  { k: 'mana', e: '🤚', l: 'semnal simțit: o atingere pe umăr', m: 80, x: 454, y: 170 },
  et('start', 'Start!', 312, 310, '#bbf7d0', 24),
];
const FORTA = [
  et('ex', 'explozivă: sar sus, pasez departe', 312, 80, '#fecaca', 21),
  et('st', 'statică: țin o poziție fără să mă mișc', 312, 170, '#fed7aa', 21),
  et('di', 'dinamică: repet mișcarea de mai multe ori', 312, 260, '#fef3c7', 21),
  { k: 'sar', e: '🦘', m: 60, x: 70, y: 80 }, { k: 'stau', e: '🧍', m: 60, x: 70, y: 170 }, { k: 'rep', e: '🔁', m: 50, x: 70, y: 260 },
];
const COORD = [
  { k: 'min', e: '🏀', l: 'precizie: mingea ajunge unde vreau', m: 80, x: 170, y: 150 },
  { k: 'par', e: '🤝', l: 'cu partenerii: ne potrivim mișcările', m: 80, x: 454, y: 150 },
  et('mob', 'mobilitate: șoldurile și umerii se mișcă larg', 312, 320, '#e0f2fe', 20),
];
const REZ = [
  { k: 'fuga', e: '🏃', l: 'alerg, mă opresc, sar, iar alerg', m: 90, x: 170, y: 160 },
  { k: 'inima', e: '❤️', l: 'inima bate mai repede', m: 70, x: 454, y: 160 },
  et('aer', 'capacitatea aerobă: alerg mult fără să obosesc repede', 312, 320, '#dcfce7', 19),
];
const PULS = [
  { k: 'deget', e: '☝️', l: 'două degete pe încheietură sau pe gât', m: 80, x: 170, y: 160 },
  { k: 'ceas', e: '⏱️', l: 'număr bătăile', m: 80, x: 454, y: 160 },
  et('rev', 'revenirea: după efort, pulsul scade încet la loc', 312, 320, '#e0f2fe', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un jucător de minibaschet are nevoie de patru calități: viteză, forță, coordonare și rezistență. Azi aflăm ce înseamnă fiecare.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Le numim calități motrice, adică puterile corpului nostru în mișcare. Le dezvoltăm la ora de sport, prin jocuri și exerciții, puțin câte puțin.' },

  // Viteza
  { c: 'B', poza: 'arata', t: 'Viteza are trei fețe. Viteza de reacție: pornești imediat ce primești semnalul. Viteza de execuție: faci repede o mișcare, de exemplu o pasă. Viteza de deplasare: alergi repede pe o distanță scurtă.', s: { obiecte: VITEZA } },
  { c: 'B', poza: 'arata', t: 'Semnalul poate fi văzut: profesorul ridică un steag, mâna sau un cartonaș colorat. Sau poate fi simțit: un coleg te atinge ușor pe umăr și tu pornești.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Colegul te atinge pe umăr și tu pornești imediat. Ce exersezi?', var: ['viteza de reacție', 'rezistența', 'mobilitatea'], corect: 'viteza de reacție', bine: 'Corect! Reacționezi repede la un semnal simțit.', rau: 'Când pornești imediat la un semnal, exersezi viteza de reacție.' } },
  { c: 'B', poza: 'arata', t: 'În minibaschet alergăm mult pe distanțe scurte: de la un coș la altul, după o minge scăpată, pe lângă un adversar. De aceea viteza pe distanțe scurte ne ajută mult.' },
  { c: 'B', q: { text: 'De ce avem nevoie de viteză de deplasare în minibaschet?', var: ['ca să ajungem repede la minge sau la coș', 'ca să stăm mai mult pe bancă', 'ca să aruncăm mingea în tribună'], corect: 'ca să ajungem repede la minge sau la coș', bine: 'Bravo! Cine ajunge primul, câștigă mingea.', rau: 'Viteza ne ajută să ajungem repede la minge sau la coș.' } },

  // Forța
  { cap: 1, c: 'B', poza: 'arata', t: 'Forța explozivă înseamnă o mișcare puternică și scurtă: săritura sus după minge sau o pasă lungă. Pentru ea lucrăm picioarele și brațele.', s: { obiecte: cu(FORTA, ['ex', 'sar'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Forța statică înseamnă să ții o poziție fără să te miști, de exemplu poziția de apărare, cu genunchii îndoiți. Forța dinamică înseamnă să repeți de mai multe ori o mișcare, de exemplu ridicarea brațelor.', s: { obiecte: cu(FORTA, ['st', 'di', 'stau', 'rep'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci când sar ca să prind mingea de la panou, folosesc forța explozivă a picioarelor!' },
  { c: 'B', q: { text: 'Stai câteva secunde în poziția de apărare, cu genunchii îndoiți. Ce fel de forță folosești?', var: ['forța statică', 'forța explozivă', 'viteza de reacție'], corect: 'forța statică', bine: 'Corect! Ții poziția fără să te miști.', rau: 'Când ții o poziție nemișcat, folosești forța statică.' } },

  // Coordonarea și mobilitatea
  { cap: 2, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă ca mâinile, picioarele și ochii să lucreze împreună. Cu mingea, ne ajută la precizie: pasa ajunge la coleg, iar aruncarea ajunge la coș.', s: { obiecte: cu(COORD, 'min', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Coordonarea cu partenerii înseamnă să ne potrivim mișcările: eu pasez exact când colegul e liber, iar el pornește exact când mingea vine.', s: { obiecte: cu(COORD, 'par', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mobilitatea înseamnă că articulațiile se mișcă larg și ușor. În minibaschet avem nevoie de șolduri mobile, ca să ne aplecăm și să ne întoarcem, și de umeri mobili, ca să aruncăm și să pasăm.', s: { obiecte: cu(COORD, 'mob', { lumina: true }) } },
  { c: 'B', q: { text: 'Pasa ta ajunge exact în mâinile colegului. Ce calitate ai folosit?', var: ['coordonarea și precizia', 'forța statică', 'rezistența'], corect: 'coordonarea și precizia', bine: 'Corect! Ochii și mâinile au lucrat împreună.', rau: 'Când mingea ajunge exact unde vrei, ai folosit coordonarea și precizia.' } },

  // Rezistența și revenirea
  { cap: 3, c: 'B', poza: 'arata', t: 'Rezistența înseamnă să poți juca mult timp fără să obosești repede. În minibaschet efortul este mixt: alergi, te oprești, sari, apoi alergi iar.', s: { obiecte: cu(REZ, ['fuga', 'inima'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Capacitatea aerobă înseamnă că inima și plămânii duc oxigen mușchilor mult timp. O dezvoltăm prin alergare ușoară și jocuri, nu deodată, ci în fiecare oră câte puțin.', s: { obiecte: cu(REZ, 'aer', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'După efort, inima bate repede. Ne putem lua pulsul: punem două degete pe încheietură sau pe gât și numărăm bătăile. Când ne odihnim, pulsul scade încet la loc. Asta se numește revenire după efort.', s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul când ne odihnim după joc?', var: ['scade încet la loc', 'crește tot mai mult', 'se oprește'], corect: 'scade încet la loc', bine: 'Corect! Inima revine la ritmul obișnuit.', rau: 'Când ne odihnim, pulsul scade încet la loc. Asta e revenirea după efort.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte calitățile unui jucător de minibaschet.', s: { obiecte: [], card: { titlu: '⭐ Calitățile jucătorului', randuri: ['Viteza: reacție, execuție, deplasare', 'Forța: explozivă, statică, dinamică', 'Coordonarea: precizie cu mingea și cu partenerii', 'Mobilitatea: șolduri și umeri', 'Rezistența: joc mult; pulsul revine după efort'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Viteza: pornesc și mă mișc repede. Forța: sar, împing, țin o poziție. Coordonarea: ochii și mâinile lucrează împreună. Rezistența: joc mult fără să obosesc repede.' });
  return [
    e('Pornești imediat ce profesorul ridică steagul. Exersezi...', null, 'viteza de reacție', ['forța statică', 'mobilitatea']),
    e('Săritura sus după minge cere forța...', null, 'explozivă a picioarelor', ['statică a brațelor', 'degetelor de la mâini']),
    e('Ochii, mâinile și picioarele lucrează împreună. Aceasta este...', null, 'coordonarea', ['rezistența', 'viteza de deplasare']),
    e('Să joci mult fără să obosești repede înseamnă...', null, 'rezistență', ['mobilitate', 'precizie']),
    e('Pulsul îl putem simți pe...', null, 'încheietură sau pe gât', ['genunchi', 'unghii']),
    e('Pentru aruncări și pase avem nevoie de umeri...', null, 'mobili', ['înțepeniți', 'ridicați mereu']),
  ];
}

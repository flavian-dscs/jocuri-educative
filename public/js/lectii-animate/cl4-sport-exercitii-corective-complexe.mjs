// Educație fizică, clasa a IV-a: exerciții de influențare selectivă (pentru o singură parte a corpului), libere, cu
// obiecte și cu partener; exerciții corective pentru atitudinile deficiente segmentare și ale coloanei; complexul de
// dezvoltare fizică armonioasă (de sus în jos, cu un corectiv), ales după condițiile locuinței. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-exercitii-corective-complexe', titlu: 'Exerciții corective și complexul de dezvoltare fizică pentru acasă', icon: '🙆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-exercitii-corective-complexe'] };
export const CAPITOLE = ['Pornim', 'Exerciții pentru fiecare parte', 'Exerciții corective', 'Complexul de acasă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const PARTI = rand([['p1', '💪', 'brațele'], ['p2', '🧍', 'trunchiul'], ['p3', '🦵', 'picioarele'], ['p4', '🦶', 'tălpile']], 140, { m: 76 });
const SELECTIV = [
  et('s0', 'exercițiul → partea care lucrează', 312, 45, '#ffffff', 22),
  ...coloanaCuv([
    ['s1', 'cercuri cu brațele → umerii'],
    ['s2', 'aplecări laterale → trunchiul'],
    ['s3', 'genuflexiuni → coapsele'],
    ['s4', 'ridicări pe vârfuri → gambele, tălpile'],
  ], 115, { m: 22, bg: '#bfdbfe' }, 62),
];
const FELURI = [
  ob('f1', '🙆', 'libere', 110, 120),
  ob('f2', '⚽', 'cu obiecte', 312, 120),
  ob('f3', '🧑‍🤝‍🧑', 'cu partener', 514, 120),
  et('f4', 'mingea, bastonul, coarda, cercul', 312, 270, '#fde68a', 22),
];
const ABATERI = [
  et('a0', 'o singură parte', 160, 50, '#bfdbfe', 20),
  ...coloanaCuv([['a1', 'capul aplecat înainte'], ['a2', 'umerii aduși înainte'], ['a3', 'talpa plată']], 120, { m: 20, bg: '#ffffff' }, 60, 160),
  et('b0', 'toată coloana', 464, 50, '#fecdd3', 20),
  ...coloanaCuv([['b1', 'spatele rotund'], ['b2', 'spatele prea scobit'], ['b3', 'coloana curbată lateral']], 120, { m: 20, bg: '#ffffff' }, 60, 464),
  et('a4', 'Abaterile coloanei le stabilește medicul.', 312, 330, '#fef9c3', 20),
];
const CORECTIVE = [
  ob('c1', '🧍', 'bastonul la spate', 170, 120, 90),
  ob('c2', '⚾', 'mingea sub talpă', 454, 120, 90),
  et('c3', 'deschide pieptul, umerii merg înapoi', 312, 260, '#bfdbfe', 21),
  et('c4', 'întărește bolta tălpii', 312, 320, '#bbf7d0', 21),
];
const REGULI = coloanaCuv([['r1', 'lent și controlat'], ['r2', 'poziția ținută câteva secunde'], ['r3', 'pe ambele părți la fel'], ['r4', 'zilnic, fără durere']], 80, { m: 24, bg: '#bbf7d0' }, 66);
const COMPLEX = coloanaCuv([
  ['x1', '1. mers pe loc'],
  ['x2', '2. gâtul: înclinări lente'],
  ['x3', '3. brațele: cercuri'],
  ['x4', '4. trunchiul: aplecări, răsuciri'],
  ['x5', '5. abdomenul și spatele'],
  ['x6', '6. picioarele: genuflexiuni'],
  ['x7', '7. corectivul: bastonul la spate'],
  ['x8', '8. respirații adânci'],
], 36, { m: 19, bg: '#fef9c3' }, 44);
const CASA = [
  ob('h1', '🙆', 'loc cât brațele întinse', 110, 110),
  ob('h2', '🪟', 'cameră aerisită', 312, 110),
  ob('h3', '🦶', 'desculț sau în teniși', 514, 110),
  et('h4', 'departe de colțuri de mobilă', 312, 255, '#fde68a', 22),
  et('h5', 'podea care nu alunecă', 312, 315, '#fde68a', 22),
];
const OBIECTE = [
  ob('o1', '🧻', 'prosop rulat = baston', 110, 120),
  ob('o2', '🏐', 'minge moale', 312, 120),
  ob('o3', '🧴', 'sticlă mică de plastic, cu apă', 514, 120),
  et('o4', 'Săriturile și rostogolirile: doar la ora de sport!', 312, 300, '#fecdd3', 20),
];
const MUZICA = [ob('m1', '🎵', 'o bătaie = un timp', 200, 140, 100), ob('m2', '🧑‍🤝‍🧑', 'ne verificăm unul pe altul', 430, 140, 100)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat exerciții corective și înviorarea de dimineață. Azi mergem mai departe: alegem exerciții pentru fiecare parte a corpului și ne facem un complex de dezvoltare fizică, potrivit casei noastre.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă o dezvoltare fizică armonioasă?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă că toate părțile corpului devin puternice și echilibrate: brațele, trunchiul, picioarele, chiar și tălpile. Niciuna nu e uitată, iar partea stângă lucrează la fel ca partea dreaptă.', s: { obiecte: PARTI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unele exerciții lucrează mai ales o singură parte a corpului. Le spunem exerciții de influențare selectivă. Cercurile cu brațele lucrează umerii, iar ridicările pe vârfuri lucrează gambele și tălpile.', s: { obiecte: SELECTIV } },
  { c: 'B', q: { text: 'Ce parte a corpului lucrează mai ales genuflexiunile?', var: ['picioarele', 'gâtul', 'brațele'], corect: 'picioarele', bine: 'Corect! La genuflexiuni lucrează coapsele și tot piciorul.', rau: 'La genuflexiuni coborâm și urcăm din picioare. Lucrează mai ales coapsele.' }, s: { obiecte: cu(SELECTIV, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exercițiile pot fi libere, adică fără nimic în mâini. Pot fi cu obiecte: mingea, bastonul, coarda sau cercul. Și pot fi cu un partener, care lucrează împreună cu noi.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Un exemplu cu partener: stați spate în spate și vă dați mingea, răsucind trunchiul o dată spre stânga, o dată spre dreapta. Lucrați încet, fără smucituri.', s: { obiecte: cu(FELURI, 'f3', { lumina: true }) } },
  { c: 'B', q: { text: 'Treci mingea dintr-o mână în alta, pe după spate. Ce fel de exercițiu este?', var: ['cu obiect', 'liber', 'cu partener'], corect: 'cu obiect', bine: 'Bravo! Folosești mingea, deci e un exercițiu cu obiect.', rau: 'Lucrezi singur, dar cu mingea în mână. E un exercițiu cu obiect.' }, s: { obiecte: FELURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Exercițiile corective îndreaptă atitudinile deficiente ale corpului. Unele privesc o singură parte: capul aplecat, umerii aduși înainte sau talpa plată. Altele privesc toată coloana: spatele rotund, spatele prea scobit sau coloana curbată lateral.', s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Abaterile coloanei le stabilește medicul, care ne spune și ce exerciții facem. Noi putem preveni multe dintre ele cu exerciții potrivite, făcute zilnic.', s: { obiecte: cu(ABATERI, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Două corective noi. Bastonul ținut la spate, în îndoitura coatelor, deschide pieptul și trage umerii înapoi. O minge mică, rulată încet sub talpă, întărește bolta tălpii.', s: { obiecte: CORECTIVE } },
  { c: 'C', poza: 'gandeste', t: 'Pot să le fac repede, ca să termin mai iute?' },
  { c: 'B', poza: 'arata', t: 'Nu. Corectivele se fac lent, cu poziția ținută câteva secunde, la fel pe ambele părți și în fiecare zi. Și niciodată până la durere.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Cum facem exercițiile corective?', var: ['lent, cu poziția ținută', 'repede, cu smucituri', 'doar pe partea dreaptă'], corect: 'lent, cu poziția ținută', bine: 'Corect! Mușchii care țin corpul drept se întăresc când țin poziția.', rau: 'Smuciturile pot răni, iar o singură parte nu ajunge. Lucrăm lent, cu poziția ținută, pe ambele părți.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum complexul de dezvoltare fizică. Are cam opt până la zece exerciții, de sus în jos: mers pe loc, gâtul, brațele, trunchiul, abdomenul și spatele, picioarele, un corectiv și, la final, respirații adânci.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Îl potrivim casei noastre. Facem loc cât să rotim brațele fără să atingem nimic, departe de colțuri de mobilă. Aerisim camera, iar podeaua nu trebuie să alunece.', s: { obiecte: CASA } },
  { c: 'B', q: { text: 'Unde faci complexul de dezvoltare acasă?', var: ['într-un loc liber și aerisit', 'între mobile, pe un preș care alunecă', 'pe pat'], corect: 'într-un loc liber și aerisit', bine: 'Bravo! Ai loc de mișcare, aer curat și nu aluneci.', rau: 'Între mobile te poți lovi, iar preșul și patul te fac să aluneci. Alegem un loc liber și aerisit.' }, s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'Obiectele le găsim acasă: un prosop rulat în loc de baston, o minge moale, o sticlă mică de plastic cu apă în loc de greutate. Săriturile și rostogolirile le lăsăm pentru ora de sport, pe saltea, cu profesorul.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'bucuros', t: 'Poți lucra și pe muzică: fiecare bătaie e un timp, iar mișcarea devine ritmică. Iar dacă lucrezi cu un frate sau cu un părinte, vă verificați poziția unul altuia.', s: { obiecte: MUZICA } },
  { c: 'B', q: { text: 'Care exercițiu NU îl faci singur acasă?', var: ['rostogolirea', 'cercurile cu brațele', 'ridicările pe vârfuri'], corect: 'rostogolirea', bine: 'Corect! Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul.', rau: 'Cercurile și ridicările pe vârfuri sunt sigure acasă. Rostogolirea se face doar la școală, pe saltea, cu profesorul.' }, s: { obiecte: cu(OBIECTE, 'o4', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum îți alegi exercițiile și complexul pentru acasă.', s: { obiecte: [], card: { titlu: '⭐ Corective și complexul meu', randuri: ['Exercițiile selective lucrează o singură parte a corpului.', 'Pot fi libere, cu obiecte sau cu partener.', 'Corectivele: lent, poziția ținută, pe ambele părți, zilnic, fără durere.', 'Complexul: de sus în jos, cu un corectiv și respirații la final.', 'Acasă: loc liber, aerisit, fără sărituri și rostogoliri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Exercițiile selective lucrează o parte a corpului. Corectivele se fac lent, cu poziția ținută, pe ambele părți. Complexul de acasă merge de sus în jos, într-un loc liber și aerisit.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce lucrează mai ales cercurile cu brațele?', null, 'umerii', ['tălpile', 'genunchii'], 'Când rotim brațele, lucrează articulația și mușchii umerilor.'),
    e('Un exercițiu făcut fără nimic în mâini se numește...', null, 'liber', ['cu obiect', 'cu partener']),
    e('Cine stabilește abaterile coloanei?', null, 'medicul', ['colegul de bancă', 'eu, singur'], 'Doar medicul poate spune dacă avem o abatere a coloanei și ce exerciții ne ajută.'),
    e('Ce poți folosi acasă în loc de baston?', null, 'un prosop rulat', ['un scaun', 'o vază'], 'Un prosop rulat e ușor, moale și se ține bine cu ambele mâini.'),
    e('Cu ce începe complexul de dezvoltare fizică?', null, 'mers pe loc', ['respirații adânci', 'exercițiul corectiv'], 'Pornim ușor, cu mers pe loc, ca să se încălzească tot corpul.'),
    e('Faci un exercițiu spre stânga. Ce urmează?', null, 'la fel, spre dreapta', ['altul, tot spre stânga', 'pauză lungă'], 'Lucrăm la fel pe ambele părți, ca să ne dezvoltăm echilibrat.'),
    e('La un exercițiu simți durere. Ce faci?', null, 'mă opresc și spun unui adult', ['continui mai repede', 'repet de zece ori'], 'Exercițiile nu trebuie să doară. Durerea înseamnă oprire.'),
  ];
}

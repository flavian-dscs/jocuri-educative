// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre exercițiile corective și complexul
// de dezvoltare fizică pentru acasă. Ce știm deja (postura corectă, avionul, nuca, omida, regulile corectivelor).
// Exercițiile de influențare selectivă, pe părți ale corpului (gât, umeri și brațe, trunchi, abdomen, spate, picioare,
// tălpi). Felurile: libere, cu obiecte portative, cu partener (regulile perechii), cu sau fără fond muzical.
// Atitudinile deficiente: segmentare (capul, umerii, omoplații, talpa) și ale coloanei (cifoza, lordoza, scolioza);
// atitudine deficientă și deficiență tratată de medic; corectivul potrivit fiecăreia. Complexul de dezvoltare fizică
// armonioasă: ordinea de sus în jos, timpii, repetările, muzica, durata. Complexul ales după condițiile locuinței
// (spațiu, aer, podea, încălțăminte, obiecte de acasă, bloc sau curte, momentul zilei). Capcane; aplicăm; fișa.
// Siguranță: săriturile și rostogolirile doar la ora de sport, pe saltea, cu profesorul. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-exercitii-corective-complexe-integral', baza: 'cl4-sport-exercitii-corective-complexe', titlu: 'Exerciții corective și complexul de dezvoltare fizică pentru acasă', icon: '🙆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-exercitii-corective-complexe'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Exerciții pentru fiecare parte', 'Libere, cu obiecte, cu partener', 'Atitudinile deficiente', 'Complexul de dezvoltare', 'Complexul potrivit casei mele', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '🙆', null, 200, 140, 120), ob('s2', '🏠', 'complexul meu', 430, 140, 100)];
const POSTURA = [
  ob('p0', '🧍', null, 110, 170, 130),
  ...coloanaCuv([['p1', 'capul sus, privirea înainte'], ['p2', 'umerii relaxați, la fel de înalți'], ['p3', 'spatele drept'], ['p4', 'greutatea pe ambele picioare']], 80, { m: 21, bg: '#bbf7d0' }, 66, 390),
];
const STIUTE = [
  ob('s1', '✈️', 'avionul', 130, 110), ob('s2', '🌰', 'nuca între omoplați', 312, 110), ob('s3', '🐛', 'omida cu prosopul', 494, 110),
  et('s4', 'lent · poziția ținută · pe ambele părți · zilnic', 312, 290, '#bbf7d0', 20),
];
const PARTI = [
  ob('g1', '🙂', 'gâtul', 90, 110, 70), ob('g2', '💪', 'umerii, brațele', 240, 110, 70), ob('g3', '🧍', 'trunchiul', 390, 110, 70), ob('g4', '🧘', 'abdomenul', 530, 110, 70),
  ob('g5', '✈️', 'spatele', 170, 270, 70), ob('g6', '🦵', 'picioarele', 312, 270, 70), ob('g7', '🦶', 'tălpile', 454, 270, 70),
];
const SELECTIV = [
  et('s0', 'exercițiul → partea care lucrează', 312, 35, '#ffffff', 21),
  ...coloanaCuv([
    ['s1', 'înclinări lente ale capului → gâtul'],
    ['s2', 'cercuri cu brațele → umerii'],
    ['s3', 'aplecări și răsuciri → trunchiul'],
    ['s4', 'ridicarea capului și umerilor → abdomenul'],
    ['s5', 'avionul → spatele'],
    ['s6', 'genuflexiuni, fandări → coapsele'],
    ['s7', 'ridicări pe vârfuri → gambele, tălpile'],
  ], 85, { m: 19, bg: '#bfdbfe' }, 44),
];
const FELURI = [
  ob('f1', '🙆', 'libere', 110, 110),
  ob('f2', '⚽', 'cu obiecte', 312, 110),
  ob('f3', '🧑‍🤝‍🧑', 'cu partener', 514, 110),
  et('f4', 'și oricare dintre ele: cu sau fără muzică', 312, 290, '#bfdbfe', 21),
];
const OBIECTE_SCOALA = [
  ob('b1', '📏', 'bastonul', 90, 110, 70), ob('b2', '⚽', 'mingea', 240, 110, 70), ob('b3', '🪢', 'coarda', 390, 110, 70), ob('b4', '⭕', 'cercul', 530, 110, 70),
  et('b5', 'bastonul la spate: umerii înapoi', 312, 250, '#f8fafc', 20),
  et('b6', 'mingea: prinsă, rulată, trecută pe după corp', 312, 310, '#f8fafc', 20),
];
const PARTENER = [
  ob('p1', '🤲', 'palmele lipite', 170, 110, 90),
  ob('p2', '🔄', 'spate în spate', 454, 110, 90),
  ...coloanaCuv([['p3', 'încet, fără smucituri'], ['p4', 'ne uităm unul la altul'], ['p5', '„stop” = ne oprim imediat']], 240, { m: 21, bg: '#bbf7d0' }, 50),
];
const ABATERI = [
  et('a0', 'o singură parte', 160, 50, '#bfdbfe', 21),
  ...coloanaCuv([['a1', 'capul aplecat înainte'], ['a2', 'umerii aduși înainte'], ['a3', 'omoplații depărtați'], ['a5', 'talpa plată']], 110, { m: 19, bg: '#ffffff' }, 52, 160),
  et('b0', 'toată coloana', 464, 50, '#fecdd3', 21),
  ...coloanaCuv([['b1', 'cifoza: spatele rotund'], ['b2', 'lordoza: prea scobit'], ['b3', 'scolioza: curbată lateral']], 110, { m: 19, bg: '#ffffff' }, 52, 464),
  et('a4', 'Abaterile coloanei le stabilește medicul.', 312, 330, '#fef9c3', 20),
];
const DOUA = [
  ob('d1', '🙇', 'atitudine deficientă', 170, 110, 90),
  ob('d2', '🩺', 'deficiență: o tratează medicul', 454, 110, 90),
  et('d3', 'exerciții și ținută bună', 170, 270, '#bbf7d0', 17),
  et('d4', 'exerciții de la medic', 454, 270, '#fecdd3', 17),
];
const CORESP = [
  et('c0', 'abaterea → corectivul', 312, 35, '#ffffff', 21),
  ...coloanaCuv([
    ['c1', 'capul înainte → bărbia trasă înapoi'],
    ['c2', 'umerii înainte → bastonul la spate, îngerul'],
    ['c3', 'omoplații depărtați → nuca între omoplați'],
    ['c4', 'spatele rotund → avionul'],
    ['c5', 'spatele scobit → talia lipită de podea'],
    ['c6', 'talpa plată → mingea sub talpă, omida'],
    ['c7', 'coloana curbată → exercițiile de la medic'],
  ], 82, { m: 18, bg: '#bfdbfe' }, 44),
];
const COMPLEX = coloanaCuv([
  ['x1', '1. mers pe loc'],
  ['x2', '2. gâtul: înclinări lente'],
  ['x3', '3. brațele și umerii'],
  ['x4', '4. trunchiul: aplecări, răsuciri'],
  ['x5', '5. abdomenul'],
  ['x6', '6. spatele'],
  ['x7', '7. picioarele: genuflexiuni'],
  ['x8', '8. corectivul'],
  ['x9', '9. respirații adânci'],
], 30, { m: 18, bg: '#fef9c3' }, 40);
const DOZARE = [
  ob('d1', '🔢', '4 sau 8 timpi', 130, 110, 80),
  ob('d2', '🔁', 'de câteva ori', 312, 110, 80),
  ob('d3', '⏱️', 'cam 10–15 minute', 494, 110, 80),
  et('d4', 'pe muzică: o bătaie = un timp', 312, 260, '#bfdbfe', 22),
  et('d5', 'ritm liniștit, nu prea rapid', 312, 320, '#bfdbfe', 22),
];
const CASA = [
  ob('h1', '🙆', 'loc cât brațele întinse', 110, 110),
  ob('h2', '🪟', 'cameră aerisită', 312, 110),
  ob('h3', '🦶', 'desculț sau în teniși', 514, 110),
  et('h4', 'departe de colțuri de mobilă și de geamuri', 312, 255, '#fde68a', 21),
  et('h5', 'covor fixat sau saltea, podea care nu alunecă', 312, 315, '#fde68a', 21),
];
const OBIECTE = [
  ob('o1', '🧻', 'prosop rulat = baston', 110, 120),
  ob('o2', '🏐', 'minge moale', 312, 120),
  ob('o3', '🧴', 'sticlă mică de plastic, cu apă', 514, 120),
  et('o4', 'Săriturile și rostogolirile: doar la ora de sport!', 312, 300, '#fecdd3', 20),
];
const LOCURI = [
  ob('l1', '🏢', 'la bloc', 110, 110), ob('l2', '🏡', 'în curte', 312, 110), ob('l3', '🧳', 'în vacanță', 514, 110),
  et('l4', 'pe loc, fără sărituri', 110, 250, '#f8fafc', 17),
  et('l5', 'la umbră, pe iarbă', 312, 250, '#f8fafc', 17),
  et('l6', 'exerciții libere', 514, 250, '#f8fafc', 17),
];
const CAPCANE = coloanaCuv([
  ['k1', 'sărituri și rostogoliri în casă'],
  ['k2', 'imediat după o masă mare'],
  ['k3', 'fără mers pe loc la început'],
  ['k4', 'smucituri, gâtul rotit în cerc'],
  ['k5', 'lucrăm doar o parte a corpului'],
  ['k6', 'obiecte grele sau care se sparg'],
], 50, { m: 21, bg: '#fecdd3' }, 54);
const PLAN = (n, gresit = false) => coloanaCuv([
  ['y1', '1. mers pe loc'],
  ['y2', '2. înclinări lente ale capului'],
  ['y3', gresit ? '3. avionul' : '3. cercuri cu brațele'],
  ['y4', '4. răsuciri cu mingea moale'],
  ['y5', '5. ridicarea capului și umerilor'],
  ['y6', '6. genuflexiuni'],
  ['y7', gresit ? '7. cercuri cu brațele' : '7. avionul'],
  ['y8', '8. respirații adânci'],
].slice(0, n), 36, { m: 18, bg: '#fef9c3' }, 44);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre exercițiile corective și despre complexul de dezvoltare fizică pe care îl poți face acasă.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Complex de dezvoltare fizică? Sună complicat!' },
  { c: 'B', poza: 'bucuros', t: 'E simplu: un șir de exerciții, făcute într-o anumită ordine, care lucrează tot corpul. Azi afli cum îl construiești și cum îl potrivești casei tale.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Postura corectă: capul sus, umerii relaxați și la aceeași înălțime, spatele drept, greutatea pe ambele picioare.', s: { obiecte: POSTURA } },
  { c: 'B', poza: 'arata', t: 'Știm și câteva exerciții corective: avionul pentru spate, nuca între omoplați pentru umeri, omida cu prosopul pentru tălpi. Le facem lent, cu poziția ținută, pe ambele părți și în fiecare zi.', s: { obiecte: STIUTE } },
  { c: 'B', q: { text: 'Cât de des facem exercițiile corective?', var: ['în fiecare zi', 'o dată pe lună', 'doar când ne doare spatele'], corect: 'în fiecare zi', bine: 'Corect! Mușchii care țin corpul drept se întăresc încet, cu exerciții zilnice.', rau: 'Corectivele ajută doar dacă le facem regulat, în fiecare zi, câteva minute.' } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: alegem singuri exerciții pentru fiecare parte a corpului și le punem într-un complex potrivit casei noastre.' },

  // Exerciții pentru fiecare parte
  { cap: 2, c: 'B', poza: 'arata', t: 'Aparatul locomotor e format din oase, articulații și mușchi: tot ce ne ajută să ne mișcăm. Unele exerciții lucrează mai ales o singură parte a lui. Le spunem exerciții de influențare selectivă.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Pentru gât: înclinări lente ale capului, înainte și lateral. Pentru umeri și brațe: cercuri cu brațele. Pentru trunchi: aplecări și răsuciri.', s: { obiecte: cu(SELECTIV, ['s1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru abdomen: culcat pe spate, cu genunchii îndoiți, ridicăm ușor capul și umerii. Pentru spate: avionul. Pentru picioare: genuflexiuni și fandări. Pentru gambe și tălpi: ridicări pe vârfuri.', s: { obiecte: cu(SELECTIV, ['s4', 's5', 's6', 's7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce parte lucrează mai ales ridicarea capului și a umerilor din culcat pe spate?', var: ['abdomenul', 'tălpile', 'gâtul'], corect: 'abdomenul', bine: 'Bravo! Mușchii abdomenului ridică umerii de pe podea.', rau: 'Când ridicăm umerii din culcat pe spate, lucrează mușchii abdomenului.' }, s: { obiecte: SELECTIV } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu facem doar exercițiul care ne place cel mai mult?' },
  { c: 'B', poza: 'arata', t: 'Pentru că atunci o parte s-ar întări, iar celelalte ar rămâne slabe. Dezvoltarea armonioasă înseamnă că toate părțile lucrează, iar stânga la fel ca dreapta.' },
  { c: 'B', q: { text: 'Ce exercițiu lucrează mai ales gambele și tălpile?', var: ['ridicările pe vârfuri', 'cercurile cu brațele', 'înclinările capului'], corect: 'ridicările pe vârfuri', bine: 'Corect! Pe vârfuri lucrează mușchii gambei și ai tălpii.', rau: 'Cercurile lucrează umerii, înclinările lucrează gâtul. Gambele și tălpile lucrează la ridicările pe vârfuri.' }, s: { obiecte: SELECTIV } },

  // Libere, cu obiecte, cu partener
  { cap: 3, c: 'B', poza: 'arata', t: 'Exercițiile pot fi de trei feluri. Libere, fără nimic în mâini. Cu obiecte. Sau cu un partener. Și oricare dintre ele se poate face cu muzică sau fără.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Obiectele portative sunt ușor de purtat: bastonul, mingea, coarda, cercul. Bastonul ținut la spate, în îndoitura coatelor, trage umerii înapoi. Mingea o prindem, o rulăm sau o trecem pe după corp.', s: { obiecte: OBIECTE_SCOALA } },
  { c: 'B', poza: 'arata', t: 'Cu partenerul, față în față, cu palmele lipite, împingem ușor, pe rând. Spate în spate, ne dăm mingea, răsucind trunchiul. Lucrăm încet și, când unul spune stop, ne oprim imediat.', s: { obiecte: PARTENER } },
  { c: 'C', poza: 'gandeste', t: 'Și la ce e bun partenerul?' },
  { c: 'B', poza: 'arata', t: 'Partenerul ne ajută să ținem poziția și vede ce noi nu vedem. Privindu-ne din spate, ne spune dacă umerii sunt la aceeași înălțime. Și e mai vesel în doi!' },
  { c: 'B', q: { text: 'Treci mingea dintr-o mână în alta, pe după spate. Ce fel de exercițiu este?', var: ['cu obiect', 'liber', 'cu partener'], corect: 'cu obiect', bine: 'Bravo! Folosești mingea, deci e un exercițiu cu obiect.', rau: 'Lucrezi singur, dar cu mingea în mână. E un exercițiu cu obiect.' }, s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Împingi cu palmele lipite de ale partenerului. Cum împingi?', var: ['ușor, fără smucituri', 'brusc, cât poți de tare', 'pe neașteptate'], corect: 'ușor, fără smucituri', bine: 'Corect! Așa lucrați amândoi în siguranță.', rau: 'O împingere bruscă îl poate dezechilibra pe partener. Împingem ușor și egal.' }, s: { obiecte: PARTENER } },

  // Atitudinile deficiente
  { cap: 4, c: 'B', poza: 'arata', t: 'Când ne ținem mult timp corpul greșit, apar atitudini deficiente. Unele privesc o singură parte: capul aplecat înainte, umerii aduși înainte, omoplații depărtați sau talpa plată. Le spunem segmentare.', s: { obiecte: cu(ABATERI, ['a0', 'a1', 'a2', 'a3', 'a5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Altele privesc toată coloana: cifoza, adică spatele rotund, lordoza, spatele prea scobit, și scolioza, coloana curbată lateral.', s: { obiecte: cu(ABATERI, ['b0', 'b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O atitudine deficientă se poate îndrepta cu exerciții și cu o ținută bună. Dacă abaterea rămâne, medicul o tratează și ne recomandă exerciții speciale.', s: { obiecte: DOUA } },
  { c: 'C', poza: 'gandeste', t: 'Pot avea o abatere fără să știu?' },
  { c: 'B', poza: 'arata', t: 'Da, de aceea medicul ne verifică postura la control, iar profesorul de sport ne observă la oră. Acasă, un părinte te poate privi din spate: umerii și omoplații trebuie să fie la aceeași înălțime.' },
  { c: 'B', poza: 'arata', t: 'Fiecare abatere are corectivul ei. Pentru spatele prea scobit: culcat pe spate, cu genunchii îndoiți, lipim talia de podea, strângând ușor abdomenul. Ținem câteva secunde și relaxăm. La scolioză facem doar exercițiile date de medic.', s: { obiecte: CORESP } },
  { c: 'B', q: { text: 'Umerii îți fug înainte când scrii. Ce corectiv alegi?', var: ['bastonul la spate', 'mingea sub talpă', 'genuflexiunile'], corect: 'bastonul la spate', bine: 'Bravo! Bastonul la spate și îngerul la perete trag umerii înapoi.', rau: 'Mingea sub talpă ajută talpa, genuflexiunile ajută picioarele. Pentru umeri alegem bastonul la spate.' }, s: { obiecte: cu(CORESP, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește coloana curbată lateral?', var: ['scolioză', 'cifoză', 'lordoză'], corect: 'scolioză', bine: 'Corect! La scolioză, privită din spate, coloana nu mai e dreaptă.', rau: 'Cifoza e spatele rotund, lordoza e spatele prea scobit. Coloana curbată lateral e scolioza.' }, s: { obiecte: ABATERI } },

  // Complexul de dezvoltare
  { cap: 5, c: 'B', poza: 'arata', t: 'Complexul de dezvoltare fizică armonioasă are cam opt până la zece exerciții, de sus în jos. Pornim cu mers pe loc, apoi gâtul, brațele, trunchiul, abdomenul, spatele și picioarele.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Corectivul vine după ce corpul s-a încălzit, iar la final respirăm adânc, ca să se liniștească inima. Exercițiile le putem schimba de la o săptămână la alta, dar ordinea rămâne.', s: { obiecte: cu(COMPLEX, ['x8', 'x9'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare exercițiu are patru sau opt timpi și se repetă de câteva ori. Pe muzică, fiecare bătaie e un timp, deci alegem o melodie cu ritm liniștit. Tot complexul durează cam zece până la cincisprezece minute.', s: { obiecte: DOZARE } },
  { c: 'B', q: { text: 'Cu ce începe complexul de dezvoltare fizică?', var: ['mers pe loc', 'respirații adânci', 'corectivul'], corect: 'mers pe loc', bine: 'Bravo! Mersul pe loc încălzește ușor tot corpul.', rau: 'Respirațiile vin la final, iar corectivul după încălzire. Pornim cu mers pe loc.' }, s: { obiecte: COMPLEX } },
  { c: 'B', q: { text: 'Un exercițiu are 4 timpi. Îl faci de 4 ori spre stânga și de 4 ori spre dreapta. Câți timpi numeri?', rostit: 'Un exercițiu are patru timpi. Îl faci de patru ori spre stânga și de patru ori spre dreapta. Câți timpi numeri?', var: [32, 16, 12], corect: 32, bine: 'Corect! Opt repetări ori patru timpi fac treizeci și doi de timpi.', rau: 'Patru plus patru fac opt repetări. Opt ori patru timpi fac treizeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'Ridică-te și încearcă! Ține un prosop rulat cu ambele mâini. La unu, brațele sus. La doi, aplecare spre stânga. La trei, brațele sus. La patru, revenim. Apoi la fel spre dreapta.', s: { obiecte: [ob('pr', '🧻', 'prosopul rulat', 312, 80, 80)], creta: ['T1: brațele sus', 'T2: aplecare spre stânga', 'T3: brațele sus', 'T4: revenim'], cretaY: 170 } },

  // Complexul potrivit casei mele
  { cap: 6, c: 'B', poza: 'arata', t: 'Complexul îl alegem după casa noastră. Ne trebuie un loc cât să rotim brațele fără să atingem nimic, departe de colțuri de mobilă și de geamuri. Camera e aerisită, iar podeaua nu alunecă.', s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'Lucrăm în haine lejere, desculți sau în teniși, nu în șosete. Obiectele le găsim acasă: un prosop rulat în loc de baston, o minge moale, o sticlă mică de plastic cu apă.', s: { obiecte: OBIECTE } },
  { c: 'B', poza: 'arata', t: 'La bloc alegem exerciții pe loc, culcat sau așezat, cu muzica dată încet, ca să nu-i deranjăm pe vecini. În curte lucrăm la umbră, pe iarbă. În vacanță ne ajung exercițiile libere.', s: { obiecte: LOCURI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Săriturile, rostogolirile și cățărările le facem doar la ora de sport, pe saltea, cu profesorul. Acasă nu avem saltele și nici pe cineva care să ne asigure.', s: { obiecte: cu(OBIECTE, 'o4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde faci complexul acasă?', var: ['într-un loc liber și aerisit', 'între mobile, pe un preș care alunecă', 'pe pat'], corect: 'într-un loc liber și aerisit', bine: 'Corect! Ai loc de mișcare, aer curat și nu aluneci.', rau: 'Între mobile te poți lovi, iar preșul și patul alunecă. Alegem un loc liber și aerisit.' }, s: { obiecte: CASA } },
  { c: 'B', q: { text: 'Care exercițiu NU îl faci singur acasă?', var: ['rostogolirea', 'cercurile cu brațele', 'ridicările pe vârfuri'], corect: 'rostogolirea', bine: 'Bravo! Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul.', rau: 'Cercurile și ridicările pe vârfuri sunt sigure acasă. Rostogolirea se face doar la școală, pe saltea, cu profesorul.' }, s: { obiecte: OBIECTE } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: sărituri și rostogoliri în casă. A doua: complexul făcut imediat după o masă mare; după masă așteptăm cam o oră. A treia: începem direct cu exercițiile grele, fără mers pe loc.', s: { obiecte: cu(CAPCANE, ['k1', 'k2', 'k3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: smuciturile și rotirea gâtului în cerc. A cincea: lucrăm doar pe o parte. A șasea: obiecte grele sau care se sparg, ca o sticlă de sticlă. Și dacă ceva doare, ne oprim și spunem unui adult.', s: { obiecte: cu(CAPCANE, ['k4', 'k5', 'k6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce mișcare facem pentru gât?', var: ['înclinări lente', 'rotiri rapide, în cerc', 'smucituri'], corect: 'înclinări lente', bine: 'Corect! Gâtul e delicat: îl încălzim cu înclinări lente.', rau: 'Rotirile rapide și smuciturile pot răni gâtul. Facem înclinări lente, înainte și lateral.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Ce folosești ca greutate ușoară acasă?', var: ['o sticlă mică de plastic cu apă', 'o sticlă de sticlă', 'o oală de fontă'], corect: 'o sticlă mică de plastic cu apă', bine: 'Bravo! E ușoară și nu se sparge dacă îți scapă.', rau: 'Sticla de sticlă se poate sparge, iar oala e prea grea. Alegem o sticlă mică de plastic.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Ana locuiește la bloc. Și-a scris complexul, dar a greșit locul a două exerciții. Le găsești?', s: { obiecte: PLAN(8, true) } },
  { c: 'C', poza: 'gandeste', t: 'Avionul e corectivul pentru spate. El trebuie să vină după genuflexiuni, când corpul e încălzit. Iar cercurile cu brațele merg sus, după gât.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Acum ordinea e de sus în jos, cu corectivul la locul lui. Și toate exercițiile se fac pe loc, fără sărituri.', s: { obiecte: cu(PLAN(8), ['y3', 'y7'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ana face complexul câte 12 minute, în 5 zile ale săptămânii. Câte minute adună?', rostit: 'Ana face complexul câte douăsprezece minute, în cinci zile ale săptămânii. Câte minute adună?', var: [60, 17, 50], corect: 60, bine: 'Bravo! Douăsprezece ori cinci fac șaizeci de minute, adică o oră.', rau: 'Înmulțim: douăsprezece minute ori cinci zile fac șaizeci de minute.' } },
  { c: 'B', q: { text: 'Medicul i-a dat lui Radu exerciții speciale pentru spate. Ce face Radu?', var: ['le face, cu prioritate', 'le înlocuiește cu ce-i place', 'le face doar vara'], corect: 'le face, cu prioritate', bine: 'Corect! Exercițiile date de medic sunt cele mai importante. Radu îi spune și profesorului de sport.', rau: 'Exercițiile recomandate de medic nu se înlocuiesc. Radu le face cu prioritate, regulat.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Exercițiile selective lucrează o singură parte a corpului.', 'Pot fi libere, cu obiecte, cu partener, cu sau fără muzică.', 'Abateri: capul, umerii, omoplații, talpa; cifoza, lordoza, scolioza.', 'Fiecare abatere are corectivul ei; la coloană decide medicul.', 'Corectivele: lent, poziția ținută, pe ambele părți, zilnic, fără durere.', 'Complexul: de sus în jos, corectivul după încălzire, respirații la final.', 'Acasă: loc liber, aerisit; săriturile și rostogolirile doar la școală.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['aparatul locomotor: oasele, articulațiile și mușchii', 'exercițiu selectiv: lucrează mai ales o parte a corpului', 'obiecte portative: ușor de purtat, ca mingea și bastonul', 'atitudine deficientă: corpul ținut greșit', 'exercițiu corectiv: îndreaptă o atitudine deficientă', 'armonios: echilibrat, toate părțile la fel'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Exercițiile de influențare selectivă lucrează mai ales o singură parte a corpului (gât, umeri, trunchi, abdomen, spate, picioare, tălpi).',
    'Exercițiile pot fi libere, cu obiecte portative (baston, minge, coardă, cerc) sau cu partener, cu ori fără fond muzical.',
    'Atitudini deficiente: ale unei părți (capul aplecat, umerii aduși înainte, omoplații depărtați, talpa plată) sau ale coloanei (cifoza, lordoza, scolioza).',
    'Fiecare abatere are corectivul ei; abaterile coloanei le stabilește medicul, iar exercițiile date de el se fac cu prioritate.',
    'Corectivele se fac lent, cu poziția ținută, pe ambele părți, zilnic și fără durere.',
    'Complexul de dezvoltare fizică armonioasă: 8–10 exerciții, de sus în jos, corectivul după încălzire, respirații la final; cam 10–15 minute.',
    'Acasă: loc liber și aerisit, podea care nu alunecă, obiecte ușoare; săriturile și rostogolirile doar la ora de sport, pe saltea, cu profesorul.',
  ],
  cuvinte: [
    { cuvant: 'aparat locomotor', sens: 'oasele, articulațiile și mușchii, care ne ajută să ne mișcăm' },
    { cuvant: 'exercițiu selectiv', sens: 'exercițiu care lucrează mai ales o parte a corpului' },
    { cuvant: 'obiecte portative', sens: 'obiecte ușor de purtat: mingea, bastonul, coarda, cercul' },
    { cuvant: 'atitudine deficientă', sens: 'poziție greșită a corpului, păstrată mult timp' },
    { cuvant: 'exercițiu corectiv', sens: 'exercițiu care îndreaptă o atitudine deficientă' },
    { cuvant: 'armonios', sens: 'echilibrat: toate părțile corpului se dezvoltă la fel' },
  ],
  intrebari: [
    { q: 'În ce ordine se fac exercițiile complexului de dezvoltare fizică?', r: 'De sus în jos: mers pe loc, gât, brațe, trunchi, abdomen, spate, picioare, corectivul, respirații.' },
    { q: 'Ce corectiv ajută umerii aduși înainte?', r: 'Bastonul ținut la spate, nuca între omoplați, îngerul la perete.' },
    { q: 'Ce exerciții nu facem singuri acasă?', r: 'Săriturile, rostogolirile și cățărările: doar la ora de sport, pe saltea, cu profesorul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Exercițiile selective lucrează o parte a corpului. Fiecare abatere are corectivul ei. Complexul merge de sus în jos și îl alegem după casa noastră, fără sărituri și rostogoliri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce lucrează mai ales cercurile cu brațele?', null, 'umerii', ['tălpile', 'genunchii'], 'Când rotim brațele lucrează mușchii și articulația umerilor.'),
    e('Un exercițiu făcut fără nimic în mâini se numește...', null, 'liber', ['cu obiect', 'cu partener'], 'Exercițiile libere se fac fără obiecte și fără partener.'),
    e('Mingea, bastonul și coarda sunt obiecte...', null, 'portative', ['grele', 'fixe'], 'Obiectele portative sunt ușor de purtat și de folosit la exerciții.'),
    e('Cu ce începe complexul de dezvoltare?', null, 'mers pe loc', ['respirații adânci', 'corectivul'], 'Pornim ușor, cu mers pe loc, ca să se încălzească tot corpul.'),
    // mediu
    e('Spatele rotund se numește...', null, 'cifoză', ['lordoză', 'scolioză'], 'Cifoza este spatele rotund, lordoza e spatele prea scobit, scolioza e coloana curbată lateral.'),
    e('Ce corectiv ajută talpa plată?', null, 'mingea rulată sub talpă', ['bastonul la spate', 'bărbia trasă înapoi'], 'Mingea rulată sub talpă și omida cu prosopul întăresc bolta tălpii.'),
    e('Capul îți fuge înainte când citești. Ce corectiv alegi?', null, 'bărbia trasă înapoi', ['genuflexiunile', 'mersul pe vârfuri'], 'Bărbia trasă ușor înapoi aduce capul deasupra umerilor.'),
    e('Cine stabilește o abatere a coloanei?', null, 'medicul', ['colegul de bancă', 'eu, singur'], 'Doar medicul poate spune dacă avem o abatere și ce exerciții facem.'),
    e('Unde punem corectivul în complex?', null, 'după ce corpul e încălzit', ['chiar la început', 'după respirațiile de final'], 'Corectivul vine după exercițiile pentru picioare, când corpul e încălzit.'),
    e('Cu partenerul, la palmele lipite, împingem...', null, 'ușor, pe rând', ['brusc', 'cât putem de tare'], 'Cu partenerul lucrăm încet, fără smucituri, și ne oprim la „stop”.'),
    // de gândire
    e('Locuiești la bloc. Ce exerciții alegi seara?', null, 'pe loc, fără sărituri', ['sărituri cu coarda', 'rostogoliri pe covor'], 'La bloc, săriturile îi deranjează pe vecini, iar rostogolirile se fac doar la școală, pe saltea.'),
    e('Un exercițiu are 8 timpi și îl repeți de 4 ori. Câți timpi numeri?', 'Un exercițiu are opt timpi și îl repeți de patru ori. Câți timpi numeri?', 32, [12, 24], 'Înmulțim numărul de timpi cu numărul de repetări: opt ori patru.'),
    e('Matei face toate aplecările doar spre dreapta. Ce îi spui?', null, 'la fel și spre stânga', ['mai repede', 'e perfect așa'], 'Lucrăm la fel pe ambele părți, ca să ne dezvoltăm echilibrat.'),
    e('Ce diferență e între o atitudine deficientă și o deficiență?', null, 'deficiența o tratează medicul', ['nu e nicio diferență', 'atitudinea nu se corectează'], 'Atitudinea deficientă se îndreaptă cu exerciții și ținută; dacă rămâne, medicul o tratează.'),
  ];
}

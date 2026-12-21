// Educație fizică, clasa a IV-a (varianta Aprofundată): exercițiile de influențare selectivă (gâtul, umerii, trunchiul,
// abdomenul, spatele, picioarele, tălpile), libere, cu obiecte portative și cu partener (reguli de lucru în pereche);
// atitudinile deficiente segmentare și ale coloanei (cifoza, lordoza, scolioza) și corectivul potrivit fiecăreia;
// complexul de dezvoltare fizică armonioasă (ordinea, timpii, muzica, durata); complexul ales după condițiile
// locuinței; capcane (sărituri și rostogoliri acasă, după masă, fără încălzire, smucituri, o singură parte, obiecte
// grele sau care se sparg); aplicăm: complexul la bloc și la curte, calcule de timpi și minute. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-exercitii-corective-complexe-complet', baza: 'cl4-sport-exercitii-corective-complexe', titlu: 'Exerciții corective și complexul de dezvoltare fizică pentru acasă', icon: '🙆', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-exercitii-corective-complexe'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const STIUTE = [ob('s1', '✈️', 'avionul', 130, 140), ob('s2', '🌰', 'nuca între omoplați', 312, 140), ob('s3', '🌅', 'înviorarea', 494, 140)];
const ARMONIE = [
  ob('a1', '🌅', 'înviorarea: scurtă', 170, 120, 90),
  ob('a2', '🙆', 'complexul: tot corpul', 454, 120, 90),
  et('a3', 'armonios = toate părțile, echilibrat', 312, 300, '#bbf7d0', 22),
];
const SELECTIV = [
  et('s0', 'exercițiul → partea care lucrează', 312, 35, '#ffffff', 21),
  ...coloanaCuv([
    ['s1', 'înclinări lente ale capului → gâtul'],
    ['s2', 'cercuri cu brațele → umerii'],
    ['s3', 'aplecări și răsuciri → trunchiul'],
    ['s4', 'ridicarea capului și umerilor → abdomenul'],
    ['s5', 'avionul → spatele'],
    ['s6', 'genuflexiuni → coapsele'],
    ['s7', 'ridicări pe vârfuri → gambele, tălpile'],
  ], 85, { m: 19, bg: '#bfdbfe' }, 44),
];
const FELURI = [
  ob('f1', '🙆', 'libere', 110, 110),
  ob('f2', '⚽', 'cu obiecte', 312, 110),
  ob('f3', '🧑‍🤝‍🧑', 'cu partener', 514, 110),
  et('f4', 'obiecte: bastonul, mingea, coarda, cercul', 312, 255, '#fde68a', 21),
  et('f5', 'cu sau fără muzică', 312, 315, '#bfdbfe', 22),
];
const PARTENER = [
  ob('p1', '🤲', 'palmele lipite', 170, 110, 90),
  ob('p2', '🔄', 'spate în spate', 454, 110, 90),
  et('p3', 'încet, fără smucituri, ne înțelegem din priviri', 312, 270, '#bbf7d0', 20),
  et('p4', 'spunem „stop” când e prea greu', 312, 325, '#fef9c3', 21),
];
const ABATERI = [
  et('a0', 'o singură parte', 160, 50, '#bfdbfe', 21),
  ...coloanaCuv([['a1', 'capul aplecat înainte'], ['a2', 'umerii aduși înainte'], ['a3', 'talpa plată']], 115, { m: 20, bg: '#ffffff' }, 58, 160),
  et('b0', 'toată coloana', 464, 50, '#fecdd3', 21),
  ...coloanaCuv([['b1', 'cifoza: spatele rotund'], ['b2', 'lordoza: prea scobit'], ['b3', 'scolioza: curbată lateral']], 115, { m: 20, bg: '#ffffff' }, 58, 464),
  et('a4', 'Abaterile coloanei le stabilește medicul.', 312, 320, '#fef9c3', 20),
];
const CORESP = [
  et('c0', 'abaterea → corectivul', 312, 35, '#ffffff', 21),
  ...coloanaCuv([
    ['c1', 'capul înainte → bărbia trasă înapoi'],
    ['c2', 'umerii înainte → bastonul la spate, nuca'],
    ['c3', 'spatele rotund → avionul'],
    ['c4', 'spatele scobit → talia lipită de podea'],
    ['c5', 'talpa plată → mingea sub talpă, omida'],
    ['c6', 'coloana curbată → exercițiile de la medic'],
  ], 85, { m: 19, bg: '#bfdbfe' }, 48),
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
  ob('d1', '🎵', 'o bătaie = un timp', 130, 110, 80),
  ob('d2', '🔁', '4 sau 8 timpi', 312, 110, 80),
  ob('d3', '⏱️', 'cam 10–15 minute', 494, 110, 80),
  et('d4', 'muzică cu ritm liniștit, nu prea rapid', 312, 290, '#bfdbfe', 21),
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
const CAPCANE = coloanaCuv([
  ['k1', 'sărituri și rostogoliri în casă'],
  ['k2', 'imediat după o masă mare'],
  ['k3', 'fără mers pe loc la început'],
  ['k4', 'smucituri, gâtul rotit în cerc'],
  ['k5', 'lucrăm doar o parte a corpului'],
  ['k6', 'obiecte grele sau care se sparg'],
], 50, { m: 21, bg: '#fecdd3' }, 54);
const BLOC = [
  ob('b1', '🏢', 'Ana: bloc, cameră mică', 170, 100, 90),
  ob('b2', '🏡', 'Tudor: casă cu curte', 454, 100, 90),
];
const ANA = (n) => [
  ...BLOC.slice(0, 1).map((o) => ({ ...o, x: 110 })),
  ...coloanaCuv([
    ['n1', 'exerciții pe loc, fără sărituri'],
    ['n2', 'culcat pe o saltea sau pe covor'],
    ['n3', 'muzică încet, ca să nu deranjeze'],
    ['n4', 'prosopul rulat și mingea moale'],
  ].slice(0, n), 70, { m: 20, bg: '#bbf7d0' }, 66, 390),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja avionul, nuca între omoplați și înviorarea de dimineață. Azi alegem exerciții pentru fiecare parte a corpului, găsim corectivul potrivit fiecărei abateri și ne construim un complex de dezvoltare fizică potrivit casei noastre.', s: { obiecte: STIUTE } },
  { c: 'C', poza: 'gandeste', t: 'Dar eu fac deja înviorarea. Nu ajunge?' },
  { c: 'B', poza: 'arata', t: 'Înviorarea e un complex scurt, care te trezește dimineața. Complexul de dezvoltare fizică armonioasă e mai bogat: lucrează pe rând toate părțile corpului, ca ele să crească puternice și echilibrate.', s: { obiecte: ARMONIE } },
  { c: 'B', q: { text: 'Ce înseamnă o dezvoltare fizică armonioasă?', var: ['toate părțile, echilibrat', 'doar brațe puternice', 'doar picioare rapide'], corect: 'toate părțile, echilibrat', bine: 'Corect! Nicio parte a corpului nu e uitată, iar stânga lucrează la fel ca dreapta.', rau: 'Armonios înseamnă echilibrat: toate părțile corpului lucrează, nu doar una.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Exercițiile de influențare selectivă lucrează mai ales o singură parte a corpului. Uite pe tablă câte un exemplu pentru fiecare: de la gât până la tălpi.', s: { obiecte: SELECTIV } },
  { c: 'B', poza: 'arata', t: 'Pentru abdomen: culcat pe spate, cu genunchii îndoiți, ridicăm ușor capul și umerii, apoi coborâm. Pentru spate: avionul, culcat facial, cu capul, pieptul și brațele ridicate puțin.', s: { obiecte: cu(SELECTIV, ['s4', 's5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce parte lucrează ridicarea capului și a umerilor din culcat pe spate?', var: ['abdomenul', 'tălpile', 'gâtul'], corect: 'abdomenul', bine: 'Bravo! Mușchii abdomenului ridică umerii de pe podea.', rau: 'Când ridicăm umerii din culcat pe spate, lucrează mușchii abdomenului.' }, s: { obiecte: SELECTIV } },
  { c: 'B', poza: 'arata', t: 'Exercițiile pot fi libere, fără nimic în mâini, sau cu obiecte portative, adică ușor de purtat: bastonul, mingea, coarda, cercul. Pot fi și cu un partener. Și toate se pot face cu muzică sau fără.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Cu partenerul lucrăm încet și ne înțelegem din priviri. Față în față, cu palmele lipite, împingem ușor, pe rând. Spate în spate, ne dăm mingea, răsucind trunchiul. Când unul spune stop, ne oprim.', s: { obiecte: PARTENER } },
  { c: 'B', q: { text: 'Împingi cu palmele lipite de ale partenerului. Cum împingi?', var: ['ușor, fără smucituri', 'brusc, cât poți de tare', 'pe neașteptate'], corect: 'ușor, fără smucituri', bine: 'Corect! Așa lucrează amândoi în siguranță.', rau: 'O împingere bruscă îl poate dezechilibra pe partener. Împingem ușor și egal.' }, s: { obiecte: PARTENER } },
  { c: 'B', poza: 'arata', t: 'Abaterile de la postura corectă pot privi o singură parte: capul aplecat, umerii aduși înainte, talpa plată. Sau toată coloana: cifoza, adică spatele rotund, lordoza, spatele prea scobit, și scolioza, coloana curbată lateral.', s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Fiecare abatere are corectivul ei. Pentru umerii aduși înainte, bastonul ținut la spate, în îndoitura coatelor. Pentru talpa plată, mingea mică rulată sub talpă. La scolioză facem doar exercițiile date de medic.', s: { obiecte: CORESP } },
  { c: 'B', poza: 'arata', t: 'Pentru spatele prea scobit: culcat pe spate, cu genunchii îndoiți, lipim talia de podea, strângând ușor abdomenul. Ținem câteva secunde, respirând liniștit, apoi relaxăm.', s: { obiecte: cu(CORESP, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Umerii îți fug înainte când scrii. Ce corectiv alegi?', var: ['bastonul la spate', 'mingea sub talpă', 'genuflexiunile'], corect: 'bastonul la spate', bine: 'Bravo! Bastonul ținut la spate deschide pieptul și trage umerii înapoi.', rau: 'Mingea sub talpă ajută talpa, genuflexiunile ajută picioarele. Pentru umeri alegem bastonul la spate sau nuca.' }, s: { obiecte: cu(CORESP, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Complexul de dezvoltare fizică are cam opt până la zece exerciții, de sus în jos. Începe cu mers pe loc, continuă cu gâtul, brațele, trunchiul, abdomenul, spatele și picioarele. Corectivul vine când corpul e încălzit, iar la final respirăm adânc.', s: { obiecte: COMPLEX } },
  { c: 'B', poza: 'arata', t: 'Fiecare exercițiu are patru sau opt timpi și se repetă de câteva ori. Pe muzică, fiecare bătaie e un timp, deci alegem o melodie cu ritm liniștit. Tot complexul durează cam zece până la cincisprezece minute.', s: { obiecte: DOZARE } },
  { c: 'B', poza: 'arata', t: 'Complexul îl alegem după casa noastră. Ne trebuie un loc cât să rotim brațele fără să atingem nimic, departe de colțuri de mobilă și de geamuri. Camera e aerisită, iar podeaua nu alunecă.', s: { obiecte: CASA } },
  { c: 'B', poza: 'arata', t: 'Obiectele le găsim acasă: un prosop rulat în loc de baston, o minge moale, o sticlă mică de plastic cu apă. Săriturile și rostogolirile le lăsăm pentru ora de sport, pe saltea, cu profesorul.', s: { obiecte: OBIECTE } },
  { c: 'B', q: { text: 'Unde faci complexul acasă?', var: ['într-un loc liber și aerisit', 'între mobile, pe un preș care alunecă', 'pe pat'], corect: 'într-un loc liber și aerisit', bine: 'Corect! Ai loc de mișcare, aer curat și nu aluneci.', rau: 'Între mobile te poți lovi, iar preșul și patul alunecă. Alegem un loc liber și aerisit.' }, s: { obiecte: CASA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te și ia un prosop rulat, ținut cu ambele mâini. Facem un exercițiu în patru timpi. La unu, brațele sus. La doi, aplecare spre stânga. La trei, brațele sus. La patru, revenim.', s: { obiecte: [ob('pr', '🧻', 'prosopul rulat', 312, 80, 80)], creta: ['T1: brațele sus', 'T2: aplecare spre stânga', 'T3: brațele sus', 'T4: revenim'], cretaY: 170 } },
  { c: 'C', poza: 'bucuros', t: 'L-am făcut de opt ori spre stânga, că mi-a plăcut!' },
  { c: 'B', poza: 'arata', t: 'Bravo pentru chef! Dar acum îl faci tot de opt ori spre dreapta. Altfel o parte a trunchiului lucrează mai mult decât cealaltă, iar corpul nu se dezvoltă echilibrat.' },
  { c: 'B', q: { text: 'Exercițiul are 4 timpi. Îl faci de 4 ori spre stânga și de 4 ori spre dreapta. Câți timpi numeri în total?', rostit: 'Exercițiul are patru timpi. Îl faci de patru ori spre stânga și de patru ori spre dreapta. Câți timpi numeri în total?', var: [32, 16, 12], corect: 32, bine: 'Corect! Opt repetări ori patru timpi fac treizeci și doi de timpi.', rau: 'Patru plus patru fac opt repetări. Opt ori patru timpi fac treizeci și doi.' } },
  { c: 'B', poza: 'arata', t: 'Acum un corectiv cu partenerul. Unul face nuca între omoplați, iar celălalt îl privește din spate. Verifică dacă umerii sunt la aceeași înălțime și dacă omoplații se apropie la fel.', s: { obiecte: [ob('pv', '👀', 'partenerul privește din spate', 312, 120, 90)], creta: [] } },
  { c: 'B', q: { text: 'Partenerul te privește din spate la nuca între omoplați. Ce verifică?', var: ['umerii la aceeași înălțime', 'cât de repede lucrezi', 'culoarea tricoului'], corect: 'umerii la aceeași înălțime', bine: 'Bravo! Partenerul vede ce tu nu poți vedea: dacă lucrezi la fel pe ambele părți.', rau: 'La corective nu contează viteza. Partenerul verifică dacă umerii sunt la aceeași înălțime.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele complexului de acasă. Uite-le pe toate.', s: { obiecte: CAPCANE } },
  { c: 'B', poza: 'arata', t: 'Prima: sărituri și rostogoliri în casă. Fără saltea și fără profesor te poți lovi de mobilă, iar la bloc îi deranjezi pe vecinii de dedesubt. Acasă alegem exerciții pe loc, culcat sau așezat.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua și a treia: lucrăm imediat după o masă mare sau începem direct cu exercițiile grele. Așteptăm după masă și pornim mereu cu mers pe loc.', s: { obiecte: cu(CAPCANE, ['k2', 'k3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Tocmai ai mâncat o masă mare. Ce faci cu complexul?', var: ['îl fac mai târziu', 'îl fac imediat', 'sar peste încălzire'], corect: 'îl fac mai târziu', bine: 'Corect! Cu stomacul plin, efortul nu ne face bine. Așteptăm puțin.', rau: 'Imediat după o masă mare, efortul ne poate face rău. Așteptăm și facem complexul mai târziu.' } },
  { c: 'B', poza: 'arata', t: 'A patra și a cincea: smuciturile și rotirea gâtului în cerc, sau lucrul doar pe o parte. A șasea: obiecte grele sau care se sparg, ca o sticlă de sticlă. Folosim doar obiecte ușoare, din plastic sau moi.', s: { obiecte: cu(CAPCANE, ['k4', 'k5', 'k6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce folosești ca greutate ușoară acasă?', var: ['o sticlă mică de plastic cu apă', 'o sticlă de sticlă', 'o oală de fontă'], corect: 'o sticlă mică de plastic cu apă', bine: 'Bravo! E ușoară și nu se sparge dacă îți scapă.', rau: 'Sticla de sticlă se poate sparge, iar oala e prea grea. Alegem o sticlă mică de plastic.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Ana locuiește la bloc, într-o cameră mică, iar Tudor într-o casă cu curte. Fiecare își alege complexul după casa lui. Ce i-ai recomanda Anei?', s: { obiecte: BLOC } },
  { c: 'C', poza: 'gandeste', t: 'Exerciții pe loc, fără sărituri, unele culcat pe covor. Muzica dată încet. Și în loc de baston, un prosop rulat.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Așa Ana are destul loc, nu se lovește și nu-i deranjează pe vecini. Adaugă și o minge moale pentru exercițiile cu obiecte.', s: { obiecte: ANA(4) } },
  { c: 'B', q: { text: 'Tudor face complexul în curte, vara. Când îl face?', var: ['dimineața sau seara, la umbră', 'la prânz, în soare', 'noaptea, pe întuneric'], corect: 'dimineața sau seara, la umbră', bine: 'Corect! La umbră și pe răcoare, corpul nu se încinge prea tare.', rau: 'La prânz soarele e prea puternic, iar pe întuneric nu vedem. Alegem dimineața sau seara, la umbră.' }, s: { obiecte: BLOC } },
  { c: 'B', q: { text: 'Ana face complexul câte 12 minute, în 5 zile ale săptămânii. Câte minute adună?', rostit: 'Ana face complexul câte douăsprezece minute, în cinci zile ale săptămânii. Câte minute adună?', var: [60, 17, 50], corect: 60, bine: 'Bravo! Douăsprezece ori cinci fac șaizeci de minute, adică o oră.', rau: 'Înmulțim: douăsprezece minute ori cinci zile fac șaizeci de minute.' } },
  { c: 'B', poza: 'bucuros', t: 'Și o regulă importantă: dacă medicul ți-a dat exerciții speciale, le faci pe acelea, cu prioritate, iar la ora de sport îi spui profesorului.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum îți alegi exercițiile și complexul pentru acasă.', s: { obiecte: [], card: { titlu: '⭐ Corective și complexul meu', randuri: ['Exercițiile selective lucrează o singură parte a corpului.', 'Pot fi libere, cu obiecte, cu partener, cu sau fără muzică.', 'Fiecare abatere are corectivul ei; la coloană decide medicul.', 'Corectivele: lent, poziția ținută, pe ambele părți, fără durere.', 'Complexul: de sus în jos, corectivul după încălzire, respirații la final.', 'Acasă: loc liber, aerisit, fără sărituri și rostogoliri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Exercițiile selective lucrează o parte a corpului. Fiecare abatere are corectivul ei. Complexul merge de sus în jos și îl alegem după casa noastră, fără sărituri și rostogoliri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce lucrează mai ales ridicările pe vârfuri?', null, 'gambele și tălpile', ['gâtul', 'umerii'], 'Când ne ridicăm pe vârfuri lucrează mușchii gambei și ai tălpii.'),
    b('Mingea, bastonul și coarda sunt obiecte...', null, 'portative', ['grele', 'fixe'], 'Obiectele portative sunt ușor de purtat și de folosit la exerciții.'),
    b('Cine stabilește o abatere a coloanei?', null, 'medicul', ['colegul de bancă', 'eu, singur'], 'Doar medicul poate spune dacă avem o abatere și ce exerciții facem.'),
    // mediu
    e('Spatele rotund se numește...', null, 'cifoză', ['lordoză', 'scolioză'], 'Cifoza este spatele rotund, lordoza e spatele prea scobit, scolioza e coloana curbată lateral.'),
    e('Ce corectiv ajută talpa plată?', null, 'mingea rulată sub talpă', ['bastonul la spate', 'bărbia trasă înapoi'], 'Mingea rulată sub talpă și omida cu prosopul întăresc bolta tălpii.'),
    e('Unde punem corectivul în complex?', null, 'după ce corpul e încălzit', ['chiar la început', 'după respirațiile de final'], 'Corectivul vine după exercițiile pentru picioare, când corpul e încălzit.'),
    e('Locuiești la bloc. Ce exerciții alegi seara?', null, 'pe loc, fără sărituri', ['sărituri cu coarda', 'rostogoliri pe covor'], 'La bloc, săriturile îi deranjează pe vecini, iar rostogolirile se fac doar la școală, pe saltea.'),
    // de gândire
    e('Un exercițiu are 8 timpi și îl repeți de 4 ori. Câți timpi numeri?', 'Un exercițiu are opt timpi și îl repeți de patru ori. Câți timpi numeri?', 32, [12, 24], 'Înmulțim numărul de timpi cu numărul de repetări: opt ori patru.'),
    e('Matei face toate aplecările doar spre dreapta. Ce îi spui?', null, 'la fel și spre stânga', ['mai repede', 'e perfect așa'], 'Lucrăm la fel pe ambele părți, ca să ne dezvoltăm echilibrat.'),
  ];
}

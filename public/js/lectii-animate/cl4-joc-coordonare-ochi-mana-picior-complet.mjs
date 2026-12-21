// Joc și mișcare, clasa a IV-a (varianta Completă): coordonarea ochi–mână, ochi–picior și coordonarea generală –
// ochii văd, creierul hotărăște, corpul execută; timpul de reacție se scurtează prin exercițiu; ochi–mână: privirea pe
// țintă, aruncarea înaintea țintei mobile, driblingul cu privirea ridicată, balonul ținut în aer; ochi–picior:
// conducerea mingii cu atingeri mici, cu ambele picioare, trimiterea cu latul piciorului (piciorul de sprijin lângă
// minge); coordonarea generală: săritura cu prinderea mingii; Țintașii iscusiți cu ținte de 1, 2 și 3 puncte, ștafeta
// cu mingea la picior și Vânătorii și rațele (doar la picioare, rața atinsă trece la vânători, varianta cu mingea
// rostogolită) – variante de clasă; capcane (privirea pe mână, vârful piciorului, privirea lipită de minge, ținta
// spre cap, aruncarea de aproape, rața ascunsă după colegi); aplicăm: punctajul țintașilor (calcul) și un plan de
// exersare acasă cu balonul. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-coordonare-ochi-mana-picior-complet', baza: 'cl4-joc-coordonare-ochi-mana-picior', titlu: 'Coordonarea ochi–mână și ochi–picior', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-coordonare-ochi-mana-picior'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['mana', '✋', 'ochi și mână'], ['picior', '🦶', 'ochi și picior'], ['tot', '🤸', 'tot corpul']], 170, { m: 90 });
const COORD = [
  ob('o', '👀', 'ochii văd', 110, 170, 80), { k: 's1', w: '➜', c: '#ffffff', m: 40, x: 210, y: 160 },
  ob('c', '🧠', 'creierul hotărăște', 312, 170, 80), { k: 's2', w: '➜', c: '#ffffff', m: 40, x: 414, y: 160 },
  ob('m', '🤸', 'corpul execută', 514, 170, 80),
];
const MANA = coloanaCuv([['m1', 'Privim ținta, nu mâna'], ['m2', 'Țintă mobilă: aruncăm înaintea ei'], ['m3', 'Dribling: privirea ridicată'], ['m4', 'Balonul: atingeri ușoare, cu degetele']], 80, { m: 23, bg: '#bfdbfe' }, 66);
const PICIOR = coloanaCuv([['p1', 'Atingeri mici, mingea aproape'], ['p2', 'Ambele picioare, pe rând'], ['p3', 'Latul piciorului pentru precizie'], ['p4', 'Piciorul de sprijin lângă minge']], 80, { m: 23, bg: '#bbf7d0' }, 66);
const TINTE = [
  et('t1', '1 punct', 160, 60, '#fef3c7', 20), ob('p1', '🍶', 'popice aproape', 160, 140, 50),
  et('t2', '2 puncte', 312, 60, '#fde68a', 20), ob('p2', '🎯', 'ținta de pe perete', 312, 140, 50),
  et('t3', '3 puncte', 464, 60, '#fdba74', 20), ob('p3', '⭕', 'cercul rostogolit', 464, 140, 50),
  ob('tin', '🧒', 'țintașul, după linie', 312, 290, 60),
];
const STAFETA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `j${i}`, e: '🔺', m: 36, x: 170 + i * 100, y: i % 2 ? 250 : 150 })),
  ob('jucator', '🏃', '', 70, 200, 60), ob('minge', '⚽', '', 110, 230, 30),
  ob('poarta', '🥅', 'poarta mică', 580, 200, 60),
];
const RATE = [
  { k: 'teren', w: '- - - terenul rațelor - - -', c: '#ffffff', m: 17, x: 312, y: 100 },
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `r${i}`, e: '🦆', m: 40, x: 200 + (i % 3) * 110, y: i < 3 ? 160 : 250 })),
  ob('v1', '🧒', 'vânători', 312, 40, 46), ob('v2', '👧', 'vânători', 312, 345, 46),
  ob('minge', '🔴', 'minge moale', 470, 60, 30),
];
const GRESELI = coloanaCuv([['x1', '❌ mă uit la mână, nu la țintă'], ['x2', '❌ lovesc cu vârful piciorului'], ['x3', '❌ privesc doar mingea la dribling'], ['x4', '❌ țintesc capul'], ['x5', '❌ arunc tare de foarte aproape'], ['x6', '❌ mă ascund după alt coleg']], 55, { m: 21, bg: '#fee2e2' }, 52);
const PLAN = [et('pl', 'Planul Ioanei: balonul în aer', 312, 45, '#fde68a', 21), ob('balon', '🎈', '', 570, 60, 50)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi de ce prind eu un morcov din zbor? Pentru că ochii și lăbuțele mele lucrează împreună! Azi învățăm pe larg coordonarea ochi și mână, ochi și picior și coordonarea întregului corp.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu scap des mingea. Înseamnă că sportul nu e pentru mine?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Coordonarea se învață. Ochii văd mingea, creierul hotărăște ce facem, iar corpul execută. La început durează mai mult. Cu cât exersăm, cu atât drumul acesta devine mai scurt. Timpul dintre ce vedem și ce facem se numește timp de reacție.', s: { obiecte: COORD } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Coordonarea ochi și mână. Prima regulă: privim ținta, nu mâna. Mâna trimite mingea acolo unde privesc ochii. A doua: dacă ținta se mișcă, aruncăm puțin înaintea ei, acolo unde va ajunge.', s: { obiecte: cu(MANA, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aleargă spre stânga, iar tu vrei să-i pasezi. Unde trimiți mingea?', var: ['puțin înaintea lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin înaintea lui', bine: 'Corect! Colegul aleargă exact în minge.', rau: 'Până ajunge mingea, colegul s-a mutat. Pasăm puțin înaintea lui, acolo unde va fi.' } },
  { c: 'B', poza: 'arata', t: 'La dribling împingem mingea în podea cu degetele răsfirate, nu o lovim cu palma întinsă. O vedem cu coada ochiului și ținem privirea ridicată, ca să vedem colegii. Iar un balon îl ținem în aer cu atingeri ușoare, din degete.', s: { obiecte: cu(MANA, ['m3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Coordonarea ochi și picior. Conducem mingea cu atingeri mici, ca să rămână aproape. Folosim ambele picioare, pe rând, nu doar pe cel preferat. Pentru o pasă sau un șut precis folosim latul piciorului.', s: { obiecte: PICIOR } },
  { c: 'B', poza: 'arata', t: 'La lovitură, piciorul de sprijin stă lângă minge, cu vârful spre țintă. Privim ținta înainte, apoi mingea, chiar în clipa loviturii. Dacă piciorul de sprijin e prea în spate, mingea zboară în sus.', s: { obiecte: cu(PICIOR, 'p4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde stă piciorul de sprijin la o pasă cu latul piciorului?', var: ['lângă minge, cu vârful spre țintă', 'mult în spatele mingii', 'pe minge'], corect: 'lângă minge, cu vârful spre țintă', bine: 'Bravo! Așa mingea pleacă jos și drept.', rau: 'Piciorul de sprijin stă lângă minge, cu vârful spre țintă. Prea în spate, mingea zboară în sus.' } },
  { c: 'B', poza: 'arata', t: 'Coordonarea generală folosește tot corpul deodată. De exemplu: colegul aruncă mingea sus, iar noi sărim și o prindem în aer, apoi aterizăm moale. Sau alergăm și prindem în același timp.' },
  { c: 'B', q: { text: 'Sari și prinzi mingea în aer. Ce fel de coordonare folosești?', var: ['generală, a întregului corp', 'doar ochi și picior', 'niciuna'], corect: 'generală, a întregului corp', bine: 'Corect! Picioarele sar, mâinile prind, ochii urmăresc: tot corpul lucrează.', rau: 'Când sar picioarele și prind mâinile, lucrează tot corpul. Aceasta e coordonarea generală.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Țintașii iscusiți, varianta clasei a patra. Țintele au puncte diferite: popicele apropiate, un punct; ținta desenată pe perete, două puncte; cercul rostogolit încet de un coleg, trei puncte. Fiecare țintaș are trei aruncări, de după linie.', s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Colegul care rostogolește cercul stă lateral, departe de drumul mingii, și primește mingea înapoi doar după ce aruncarea s-a terminat. Fiecare țintaș alege singur la ce țintă aruncă.', s: { obiecte: cu(TINTE, ['t3', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștafeta cu mingea la picior: conducem mingea printre jaloane, apoi o trimitem cu latul piciorului într-o poartă mică. Ne întoarcem cu mingea în mână, pe lângă traseu, și o dăm următorului coleg.', s: { obiecte: STAFETA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă mingea fuge prea departe de mine, pierd jaloanele din ochi!' },
  { c: 'B', poza: 'arata', t: 'Exact de aceea folosim atingeri mici. Iar dacă ratezi poarta, nu e nicio problemă: echipa primește punct pentru fiecare traseu terminat corect, plus un punct pentru fiecare minge ajunsă în poartă.' },
  { c: 'B', q: { text: 'La ștafetă, de ce conducem mingea cu atingeri mici?', var: ['ca să rămână aproape și s-o controlăm', 'ca să obosim mai puțin', 'ca să meargă mai încet colegii'], corect: 'ca să rămână aproape și s-o controlăm', bine: 'Corect! Mingea aproape înseamnă control.', rau: 'Atingerile mari trimit mingea departe și o pierdem. Cu atingeri mici rămâne aproape și o controlăm.' } },
  { c: 'B', poza: 'arata', t: 'Vânătorii și rațele: rațele stau în teren, iar vânătorii, pe două laturi opuse, își pasează o minge moale și țintesc doar picioarele rațelor. Rața atinsă trece la vânători. Când nu mai sunt rațe, echipele schimbă rolurile.', s: { obiecte: RATE } },
  { c: 'B', poza: 'arata', t: 'Aici coordonarea e peste tot: vânătorii pasează repede și țintesc înaintea raței care fuge, iar rațele urmăresc mingea și se feresc. În varianta cu mingea rostogolită pe jos, rațele sar peste ea cu ambele picioare.', s: { obiecte: cu(RATE, ['r0', 'r1', 'r2', 'r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești vânător, iar o rață fuge spre dreapta. Unde trimiți mingea?', var: ['puțin înaintea picioarelor ei', 'spre capul ei', 'unde a fost înainte'], corect: 'puțin înaintea picioarelor ei', bine: 'Bravo! Ținta mobilă: aruncăm înaintea ei, și doar la picioare.', rau: 'Capul nu e țintă niciodată. Pentru o rață care fuge, țintim puțin înaintea picioarelor ei.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: mă uit la mâna mea, nu la țintă, și mingea pleacă alături. A doua: lovesc mingea cu vârful piciorului. Zboară la întâmplare și mă poate durea degetul.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: la dribling privesc doar mingea și mă ciocnesc de un coleg. A patra, cea mai serioasă: țintesc capul cuiva. Nici măcar cu o minge moale nu facem asta.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mingea ta a atins din greșeală umărul unei rațe. Ce faci?', var: ['îmi cer scuze și țintesc mai jos', 'râd și arunc iar la fel', 'spun că nu am fost eu'], corect: 'îmi cer scuze și țintesc mai jos', bine: 'Corect! Scuza și grija arată fair-play.', rau: 'Fair-play înseamnă să recunoaștem și să ne cerem scuze. Apoi țintim mai jos, la picioare.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: arunc tare de foarte aproape. Colegul nu are timp să se ferească. Vânătorii aruncă doar de pe linia lor. A șasea, la rațe: mă ascund după alt coleg, iar el primește mingea în locul meu.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'De unde aruncă vânătorii?', var: ['doar de pe linia lor', 'de lângă rațe', 'de oriunde vor'], corect: 'doar de pe linia lor', bine: 'Corect! Distanța le dă rațelor timp să se ferească.', rau: 'De aproape, aruncarea e prea rapidă și poate lovi dureros. Vânătorii aruncă doar de pe linia lor.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să socotim punctele la Țintașii iscusiți. Andrei a nimerit o dată popicele, o dată ținta de pe perete și o dată cercul rostogolit.', s: { obiecte: TINTE, creta: ['popice: 1 punct', 'perete: 2 puncte', 'cerc: 3 puncte'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câte puncte are Andrei?', rostit: 'Un punct, două puncte și trei puncte. Câte puncte are Andrei?', var: [6, 3, 5], corect: 6, bine: 'Corect! Unu plus doi plus trei fac șase puncte.', rau: 'Adunăm: un punct la popice, două la perete și trei la cerc. Unu plus doi plus trei fac șase.' } },
  { c: 'B', q: { text: 'Maria a nimerit de 3 ori ținta de pe perete. Câte puncte are?', rostit: 'Maria a nimerit de trei ori ținta de pe perete. Câte puncte are?', var: [6, 3, 9], corect: 6, bine: 'Bravo! De trei ori câte două puncte fac șase puncte. La egalitate cu Andrei!', rau: 'Ținta de pe perete aduce două puncte. Trei ori doi fac șase puncte.' } },
  { c: 'B', poza: 'arata', t: 'Acum un plan pentru acasă. Ioana ține un balon în aer cu atingeri ușoare și numără. Luni a reușit douăsprezece atingeri la rând, iar vineri, douăzeci. Ea se compară doar cu ea însăși.', s: { obiecte: PLAN, creta: ['luni: 12 atingeri', 'vineri: 20 de atingeri'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Deci a progresat cu opt atingeri! Și balonul nu sparge nimic în casă.', s: { creta: ['luni: 12 atingeri', 'vineri: 20 de atingeri', '20 − 12 = 8'] } },
  { c: 'B', poza: 'arata', t: 'Exersează și tu: balonul cu mâna dreaptă, apoi cu stânga, apoi cu genunchiul. Cinci minute pe zi ajung. Iar în curte, cu un adult aproape, poți conduce mingea printre două sticle de plastic.', s: { creta: [], obiecte: [ob('b', '🎈', 'mâna dreaptă, stânga, genunchiul', 312, 170, 100)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum faci ochii, mâinile și picioarele să lucreze împreună.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Coordonarea ochi–mână și ochi–picior', randuri: ['Ochii văd, creierul hotărăște, corpul execută', 'Privim ținta; spre ținta mobilă aruncăm înaintea ei', 'Dribling și conducere: privirea ridicată, mingea aproape', 'Latul piciorului, piciorul de sprijin lângă minge', 'Doar la picioare, de pe linie, cu minge moale', 'Exersăm puțin în fiecare zi și ne comparăm cu noi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Privim ținta, nu mâna, iar spre o țintă care se mișcă aruncăm înaintea ei. Mingea o conducem cu atingeri mici și o trimitem cu latul piciorului, cu piciorul de sprijin lângă ea. Țintim doar picioarele, de pe linie, cu o minge moale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La aruncarea la țintă privim...', null, 'ținta', ['mâna', 'podeaua']),
    b('Pasa precisă cu piciorul o facem cu...', null, 'latul piciorului', ['vârful', 'călcâiul']),
    b('🦆 Vânătorii țintesc rațele la...', 'Unde țintesc vânătorii rațele?', 'picioare', ['cap', 'umeri']),
    // mediu
    e('Timpul dintre ce vedem și ce facem se numește...', null, 'timp de reacție', ['timp liber', 'timp de joc'], 'Timpul de reacție se scurtează când exersăm.'),
    e('La dribling privirea este...', null, 'ridicată, să vedem colegii', ['lipită de minge', 'spre tavan'], 'Mingea o vedem cu coada ochiului, iar privirea rămâne ridicată.'),
    e('Sari și prinzi mingea în aer. E coordonare...', null, 'generală', ['doar ochi și picior', 'doar ochi și mână'], 'Când lucrează tot corpul deodată, e coordonare generală.'),
    // de gândire
    e('Popice: 1 punct, perete: 2, cerc: 3. Ai nimerit cercul de 2 ori și popicele o dată. Câte puncte?', 'Popicele aduc un punct, peretele două, cercul trei. Ai nimerit cercul de două ori și popicele o dată. Câte puncte ai?', 7, [6, 3], 'De două ori trei fac șase, plus un punct de la popice: șapte puncte.'),
    e('Luni 15 atingeri cu balonul, vineri 24. Cu cât ai progresat?', 'Luni ai făcut cincisprezece atingeri cu balonul, vineri douăzeci și patru. Cu câte atingeri ai progresat?', 9, [11, 39], 'Douăzeci și patru minus cincisprezece fac nouă atingeri.'),
    e('Ai nimerit de 4 ori ținta de pe perete (2 puncte). Câte puncte?', 'Ai nimerit de patru ori ținta de pe perete, care aduce două puncte. Câte puncte ai?', 8, [6, 4], 'Patru ori două puncte fac opt puncte.'),
  ];
}

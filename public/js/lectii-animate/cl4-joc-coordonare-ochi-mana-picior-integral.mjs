// Joc și mișcare, clasa a IV-a (varianta Integrală): coordonarea ochi–mână, ochi–picior și coordonarea generală –
// toată lecția, spusă concis. Ce știm deja: ochii pe minge, prinderea ca o pâlnie, privirea pe țintă, mâna și piciorul
// preferat. Ce este coordonarea oculo-motorie: ochii văd, creierul hotărăște, corpul execută; timpul de reacție se
// scurtează prin exercițiu. Ochi–mână: privirea pe țintă, aruncarea înaintea țintei mobile, aruncarea și prinderea
// singuri, driblingul cu privirea ridicată, balonul ținut în aer. Ochi–picior: conducerea mingii cu atingeri mici, cu
// ambele picioare, oprirea cu talpa, pasa cu latul piciorului (piciorul de sprijin lângă minge). Coordonarea generală:
// săritura cu prinderea mingii, săritura peste mingea rostogolită. Jocurile din programă, în variante de clasă:
// Țintașii iscusiți (ținte de 1, 2, 3 puncte), ștafeta cu mingea la picior, Vânătorii și rațele și Între două focuri
// (mingea moale, la picioare / sub umeri, fără eliminare). Capcane; aplicăm: punctajul țintașilor (calcul) și un plan
// de exersare acasă. Programa: 4-joc-miscare-coordonare-ochi-mana-picior (1.2). Variantele De bază și Completă:
// cl4-joc-coordonare-ochi-mana-picior(-complet). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-coordonare-ochi-mana-picior-integral', baza: 'cl4-joc-coordonare-ochi-mana-picior', titlu: 'Coordonarea ochi–mână și ochi–picior', icon: '🎯', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-joc-miscare-coordonare-ochi-mana-picior'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este coordonarea', 'Ochi și mână', 'Ochi și picior', 'Coordonarea generală', 'Jocurile', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['mana', '✋', 'ochi și mână'], ['picior', '🦶', 'ochi și picior'], ['tot', '🤸', 'tot corpul']], 170, { m: 90 });
const STIM = coloanaCuv([['s1', '👀 Ochii pe minge'], ['s2', '🤲 Prindem cu mâinile ca o pâlnie'], ['s3', '🎯 Privim ținta când aruncăm']], 110, { m: 24, bg: '#dcfce7' }, 76);
const PREFERAT = [ob('d', '✋', 'mâna preferată', 200, 170, 90), ob('p', '🦶', 'piciorul preferat', 424, 170, 90), et('t', 'dreptaci sau stângaci', 312, 300, '#bfdbfe', 22)];
const COORD = [
  ob('o', '👀', 'ochii văd', 110, 170, 80), { k: 's1', w: '➜', c: '#ffffff', m: 40, x: 210, y: 160 },
  ob('c', '🧠', 'creierul hotărăște', 312, 170, 80), { k: 's2', w: '➜', c: '#ffffff', m: 40, x: 414, y: 160 },
  ob('m', '🤸', 'corpul execută', 514, 170, 80),
  et('r', 'timpul de reacție: de la „văd” la „fac”', 312, 300, '#fde68a', 20),
];
const MANA = coloanaCuv([['m1', 'Privim ținta, nu mâna'], ['m2', 'Țintă mobilă: aruncăm înaintea ei'], ['m3', 'Aruncăm sus și prindem singuri'], ['m4', 'Dribling: privirea ridicată'], ['m5', 'Balonul: atingeri ușoare']], 70, { m: 23, bg: '#bfdbfe' }, 62);
const PICIOR = coloanaCuv([['p1', 'Atingeri mici, mingea aproape'], ['p2', 'Ambele picioare, pe rând'], ['p3', 'Oprim mingea cu talpa'], ['p4', 'Latul piciorului pentru precizie'], ['p5', 'Piciorul de sprijin lângă minge']], 70, { m: 23, bg: '#bbf7d0' }, 62);
const GENERAL = rand([['g1', '🤾', 'sar și prind mingea'], ['g2', '🏃', 'alerg și prind'], ['g3', '⚽', 'sar peste mingea rostogolită']], 180, { m: 80, cls: 'ingust' });
const TINTE = [
  et('t1', '1 punct', 160, 60, '#fef3c7', 20), ob('p1', '🎳', 'popice aproape', 160, 140, 50),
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
const FOCURI = [
  et('z1', 'capăt', 70, 40, '#fecaca', 20), et('z2', 'MIJLOC', 312, 40, '#bfdbfe', 20), et('z3', 'capăt', 554, 40, '#fecaca', 20),
  { k: 'l1', w: '┃', c: '#f59e0b', m: 200, x: 160, y: 200 }, { k: 'l2', w: '┃', c: '#f59e0b', m: 200, x: 464, y: 200 },
  ob('r1', '🔴', '', 70, 150, 40), ob('r2', '🔴', '', 554, 250, 40),
  ...[0, 1, 2, 3].map((i) => ({ k: `m${i}`, e: '🔵', m: 40, x: 250 + (i % 2) * 120, y: i < 2 ? 140 : 260 })),
];
const GRESELI = coloanaCuv([['x1', '❌ mă uit la mână, nu la țintă'], ['x2', '❌ lovesc cu vârful piciorului'], ['x3', '❌ privesc doar mingea la dribling'], ['x4', '❌ țintesc capul'], ['x5', '❌ arunc tare de foarte aproape'], ['x6', '❌ mă ascund după alt coleg']], 55, { m: 21, bg: '#fee2e2' }, 52);
const PLAN = [et('pl', 'Planul lui Radu: balonul în aer', 312, 45, '#fde68a', 21), ob('balon', '🎈', '', 570, 60, 50)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi de ce prind eu un morcov din zbor? Pentru că ochii și lăbuțele mele lucrează împreună! Azi învățăm toată lecția despre coordonarea ochi și mână, ochi și picior și coordonarea întregului corp.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Eu scap des mingea. Înseamnă că sportul nu e pentru mine?' },
  { c: 'B', poza: 'arata', t: 'Deloc! Coordonarea se învață, ca cititul. Azi afli cum, apoi o exersăm în jocuri: Țintașii iscusiți, Vânătorii și rațele și Între două focuri.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Din lecțiile cu mingea știi deja trei lucruri: ochii rămân pe minge până ajunge în mâini, prindem cu mâinile ca o pâlnie și, când aruncăm, privim ținta.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Mai știi că fiecare are o mână preferată și un picior preferat. Cei care folosesc mai ales mâna dreaptă sunt dreptaci, iar cei care folosesc mai ales stânga sunt stângaci. Azi le exersăm pe amândouă.', s: { obiecte: PREFERAT } },
  { c: 'B', q: { text: 'Unde privim când vine mingea spre noi?', var: ['la minge, până ajunge în mâini', 'la picioare', 'în altă parte'], corect: 'la minge, până ajunge în mâini', bine: 'Corect! Ochii urmăresc mingea, mâinile o așteaptă.', rau: 'Dacă nu privim mingea, nu știm unde s-o prindem. O urmărim până ajunge în mâini.' }, s: { obiecte: cu(STIM, 's1', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce exersăm și cu mâna care nu e preferată?', var: ['ca să devină și ea îndemânatică', 'ca s-o obosim', 'nu trebuie exersată'], corect: 'ca să devină și ea îndemânatică', bine: 'Bravo! În joc, mingea vine și pe partea cealaltă.', rau: 'În joc, mingea vine din toate părțile. Exersăm ambele mâini și ambele picioare ca să fim pregătiți.' } },

  // Ce este coordonarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Coordonarea înseamnă ca ochii și corpul să lucreze împreună. Ochii văd mingea, creierul hotărăște ce facem, iar corpul execută. De aceea se numește coordonare oculo-motorie: oculo înseamnă ochi, motor înseamnă mișcare.', s: { obiecte: COORD } },
  { c: 'B', poza: 'arata', t: 'Timpul dintre ce vedem și ce facem se numește timp de reacție. La început e mai lung. Cu cât exersăm, cu atât devine mai scurt, iar mișcarea iese de la sine.', s: { obiecte: cu(COORD, 'r', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face creierul în coordonare?', var: ['hotărăște ce facem', 'vede mingea', 'prinde mingea'], corect: 'hotărăște ce facem', bine: 'Corect! Ochii văd, creierul hotărăște, corpul execută.', rau: 'Ochii văd, corpul execută, iar între ele creierul hotărăște ce facem.' }, s: { obiecte: COORD } },
  { c: 'B', q: { text: 'Cum se scurtează timpul de reacție?', var: ['prin exercițiu', 'dacă închidem ochii', 'nu se poate scurta'], corect: 'prin exercițiu', bine: 'Bravo! Fiecare exercițiu face drumul de la ochi la mână mai scurt.', rau: 'Timpul de reacție se scurtează exersând. Cu cât repetăm, cu atât reacționăm mai repede.' } },

  // Ochi și mână
  { cap: 3, c: 'B', poza: 'arata', t: 'Coordonarea ochi și mână. Prima regulă: privim ținta, nu mâna. Mâna trimite mingea acolo unde privesc ochii. A doua: dacă ținta se mișcă, aruncăm puțin înaintea ei, acolo unde va ajunge.', s: { obiecte: cu(MANA, ['m1', 'm2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg aleargă spre stânga, iar tu vrei să-i pasezi. Unde trimiți mingea?', var: ['puțin înaintea lui', 'exact unde e acum', 'în spatele lui'], corect: 'puțin înaintea lui', bine: 'Corect! Colegul aleargă exact în minge.', rau: 'Până ajunge mingea, colegul s-a mutat. Pasăm puțin înaintea lui, acolo unde va fi.' } },
  { c: 'B', poza: 'arata', t: 'Exersăm și singuri: aruncăm mingea puțin în sus și o prindem. Apoi batem din palme o dată, de două ori, înainte s-o prindem. Ochii urmăresc mingea tot drumul.', s: { obiecte: cu(MANA, 'm3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La dribling împingem mingea în podea cu degetele răsfirate, nu o lovim cu palma întinsă. O vedem cu coada ochiului și ținem privirea ridicată, ca să vedem colegii. Iar un balon îl ținem în aer cu atingeri ușoare, din degete.', s: { obiecte: cu(MANA, ['m4', 'm5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă nu mă uit la minge când driblez, n-o pierd?' },
  { c: 'B', q: { text: 'La dribling, cum ținem privirea?', var: ['ridicată, vedem mingea cu coada ochiului', 'lipită de minge', 'închisă'], corect: 'ridicată, vedem mingea cu coada ochiului', bine: 'Bravo! La început e greu, dar cu exercițiul mâna simte mingea singură.', rau: 'Dacă privim doar mingea, ne ciocnim de colegi. Ținem privirea ridicată și vedem mingea cu coada ochiului.' }, s: { obiecte: cu(MANA, 'm4', { lumina: true }) } },

  // Ochi și picior
  { cap: 4, c: 'B', poza: 'arata', t: 'Coordonarea ochi și picior. Conducem mingea cu atingeri mici, ca să rămână aproape. Folosim ambele picioare, pe rând, nu doar pe cel preferat. Mingea care vine spre noi o oprim punând talpa ușor deasupra ei.', s: { obiecte: cu(PICIOR, ['p1', 'p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pentru o pasă sau un șut precis folosim latul piciorului, adică partea dinăuntru a labei piciorului. Piciorul de sprijin stă lângă minge, cu vârful spre țintă.', s: { obiecte: cu(PICIOR, ['p4', 'p5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Privim ținta înainte, apoi mingea, chiar în clipa loviturii. Dacă piciorul de sprijin e prea în spate, mingea zboară în sus.', s: { obiecte: cu(PICIOR, 'p5', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce parte a piciorului dăm o pasă precisă?', var: ['cu latul piciorului', 'cu vârful piciorului', 'cu călcâiul'], corect: 'cu latul piciorului', bine: 'Corect! Latul piciorului e lat și drept, deci mingea pleacă exact unde vrem.', rau: 'Vârful trimite mingea la întâmplare. Pentru precizie folosim latul piciorului, partea dinăuntru.' } },
  { c: 'B', q: { text: 'Unde stă piciorul de sprijin la o pasă cu latul piciorului?', var: ['lângă minge, cu vârful spre țintă', 'mult în spatele mingii', 'pe minge'], corect: 'lângă minge, cu vârful spre țintă', bine: 'Bravo! Așa mingea pleacă jos și drept.', rau: 'Piciorul de sprijin stă lângă minge, cu vârful spre țintă. Prea în spate, mingea zboară în sus.' }, s: { obiecte: cu(PICIOR, 'p5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Atunci exersez conducerea și cu stângul, chiar dacă la început merge mai greu!' },

  // Coordonarea generală
  { cap: 5, c: 'B', poza: 'arata', t: 'Coordonarea generală folosește tot corpul deodată. Colegul aruncă mingea sus, iar noi sărim, o prindem în aer și aterizăm moale. Sau alergăm și prindem mingea din mers. Sau sărim peste o minge rostogolită spre noi.', s: { obiecte: GENERAL } },
  { c: 'B', poza: 'arata', t: 'Aici trebuie să potrivim momentul: sărim exact când mingea ajunge sus, sau exact când trece pe sub noi. Ochii spun corpului când să pornească.', s: { obiecte: cu(GENERAL, ['g1', 'g3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Sari și prinzi mingea în aer. Ce fel de coordonare folosești?', var: ['generală, a întregului corp', 'doar ochi și picior', 'niciuna'], corect: 'generală, a întregului corp', bine: 'Corect! Picioarele sar, mâinile prind, ochii urmăresc: tot corpul lucrează.', rau: 'Când sar picioarele și prind mâinile, lucrează tot corpul. Aceasta e coordonarea generală.' } },

  // Jocurile
  { cap: 6, c: 'B', poza: 'arata', t: 'Țintașii iscusiți, varianta clasei a patra. Țintele au puncte diferite: popicele apropiate, un punct; ținta desenată pe perete, două puncte; cercul rostogolit încet de un coleg, trei puncte. Fiecare țintaș are trei aruncări, de după linie.', s: { obiecte: TINTE } },
  { c: 'B', poza: 'arata', t: 'Colegul care rostogolește cercul stă lateral, departe de drumul mingii. Fiecare țintaș alege singur la ce țintă aruncă: mai sigur la un punct sau mai greu, la trei puncte.', s: { obiecte: cu(TINTE, ['t3', 'p3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce cercul rostogolit aduce cele mai multe puncte?', var: ['pentru că ținta se mișcă și e mai greu', 'pentru că e cel mai mare', 'pentru că e cel mai aproape'], corect: 'pentru că ținta se mișcă și e mai greu', bine: 'Corect! La ținta mobilă trebuie să arunci înaintea ei.', rau: 'Cercul se mișcă, deci trebuie să aruncăm înaintea lui. E cea mai grea țintă, de aceea aduce trei puncte.' }, s: { obiecte: cu(TINTE, 'p3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ștafeta cu mingea la picior: conducem mingea printre jaloane, apoi o trimitem cu latul piciorului într-o poartă mică. Ne întoarcem cu mingea în mână, pe lângă traseu, și o dăm următorului coleg.', s: { obiecte: STAFETA } },
  { c: 'B', poza: 'arata', t: 'Vânătorii și rațele: rațele stau în teren, iar vânătorii, pe două laturi opuse, își pasează o minge moale și țintesc doar picioarele rațelor. Rața atinsă trece la vânători. Când nu mai sunt rațe, echipele schimbă rolurile.', s: { obiecte: RATE } },
  { c: 'B', poza: 'arata', t: 'Aici coordonarea e peste tot: vânătorii pasează repede și țintesc înaintea raței care fuge, iar rațele urmăresc mingea și se feresc. În varianta cu mingea rostogolită pe jos, rațele sar peste ea.', s: { obiecte: cu(RATE, ['r0', 'r1', 'r2', 'r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ești vânător, iar o rață fuge spre dreapta. Unde trimiți mingea?', var: ['puțin înaintea picioarelor ei', 'spre capul ei', 'unde a fost înainte'], corect: 'puțin înaintea picioarelor ei', bine: 'Bravo! Ținta mobilă: aruncăm înaintea ei, și doar la picioare.', rau: 'Capul nu e țintă niciodată. Pentru o rață care fuge, țintim puțin înaintea picioarelor ei.' } },
  { c: 'B', poza: 'arata', t: 'Între două focuri: o echipă stă în mijloc, iar cealaltă, la cele două capete. Cei de la capete trimit mingea moale, sub nivelul umerilor, spre cei din mijloc. Cei din mijloc se feresc sau prind mingea.', s: { obiecte: FOCURI } },
  { c: 'B', q: { text: 'La Între două focuri, ești în mijloc. Ce coordonare folosești când prinzi mingea?', var: ['ochi și mână', 'ochi și picior', 'niciuna'], corect: 'ochi și mână', bine: 'Corect! Ochii urmăresc mingea, mâinile o prind. În varianta noastră, prinderea aduce un punct.', rau: 'Când prindem mingea, ochii o urmăresc și mâinile o prind: coordonare ochi și mână.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: mă uit la mâna mea, nu la țintă, și mingea pleacă alături. A doua: lovesc mingea cu vârful piciorului. Zboară la întâmplare și mă poate durea degetul.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: la dribling privesc doar mingea și mă ciocnesc de un coleg. A patra, cea mai serioasă: țintesc capul cuiva. Nici măcar cu o minge moale nu facem asta.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: arunc tare de foarte aproape. Vânătorii aruncă doar de pe linia lor. A șasea, la rațe: mă ascund după alt coleg, iar el primește mingea în locul meu.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Mingea ta a atins din greșeală umărul unei rațe. Ce faci?', var: ['îmi cer scuze și țintesc mai jos', 'râd și arunc iar la fel', 'spun că nu am fost eu'], corect: 'îmi cer scuze și țintesc mai jos', bine: 'Corect! Scuza și grija arată fair-play.', rau: 'Fair-play înseamnă să recunoaștem și să ne cerem scuze. Apoi țintim mai jos, la picioare.' } },
  { c: 'B', q: { text: 'De unde aruncă vânătorii?', var: ['doar de pe linia lor', 'de lângă rațe', 'de oriunde vor'], corect: 'doar de pe linia lor', bine: 'Corect! Distanța le dă rațelor timp să se ferească.', rau: 'De aproape, aruncarea e prea rapidă și poate lovi dureros. Vânătorii aruncă doar de pe linia lor.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Să socotim punctele la Țintașii iscusiți. Elena a nimerit de două ori cercul rostogolit și o dată popicele.', s: { obiecte: TINTE, creta: ['popice: 1 punct', 'perete: 2 puncte', 'cerc: 3 puncte'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câte puncte are Elena?', rostit: 'De două ori câte trei puncte și încă un punct. Câte puncte are Elena?', var: [7, 4, 6], corect: 7, bine: 'Corect! Trei plus trei plus unu fac șapte puncte.', rau: 'Cercul aduce trei puncte, de două ori: șase. Plus un punct la popice: șapte.' } },
  { c: 'B', q: { text: 'Mihai a nimerit de 3 ori ținta de pe perete. Câte puncte are?', rostit: 'Mihai a nimerit de trei ori ținta de pe perete. Câte puncte are?', var: [6, 3, 9], corect: 6, bine: 'Bravo! De trei ori câte două puncte fac șase puncte.', rau: 'Ținta de pe perete aduce două puncte. Trei ori doi fac șase puncte.' } },
  { c: 'B', poza: 'arata', t: 'Acum un plan pentru acasă. Radu ține un balon în aer cu atingeri ușoare și numără. Luni a reușit paisprezece atingeri la rând, iar vineri, douăzeci și una. El se compară doar cu el însuși.', s: { obiecte: PLAN, creta: ['luni: 14 atingeri', 'vineri: 21 de atingeri', '21 − 14 = 7'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Exersează și tu: balonul cu mâna dreaptă, apoi cu stânga, apoi cu genunchiul. Cinci minute pe zi ajung. Iar în curte, cu un adult aproape, poți conduce mingea printre două sticle de plastic.', s: { creta: [], obiecte: [ob('b', '🎈', 'mâna dreaptă, stânga, genunchiul', 312, 170, 100)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Coordonarea: ochii văd, creierul hotărăște, corpul execută.', 'Timpul de reacție se scurtează prin exercițiu.', 'Ochi și mână: privim ținta; spre ținta care se mișcă aruncăm înaintea ei.', 'Dribling: privirea ridicată, mingea împinsă cu degetele.', 'Ochi și picior: atingeri mici, ambele picioare, latul piciorului.', 'Coordonarea generală: tot corpul, de exemplu sar și prind.', 'Jocuri: Țintașii iscusiți, Vânătorii și rațele, Între două focuri.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Coordonare: ochii și corpul lucrează împreună.', 'Oculo-motor: legat de ochi și de mișcare.', 'Timp de reacție: timpul de la „văd” la „fac”.', 'Dribling: mingea împinsă în podea, din mers.', 'Latul piciorului: partea dinăuntru a labei piciorului.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Coordonarea oculo-motorie: ochii văd, creierul hotărăște, corpul execută.',
    'Timpul de reacție (de la ce vedem la ce facem) se scurtează prin exercițiu.',
    'Ochi–mână: privim ținta, nu mâna; spre o țintă care se mișcă aruncăm puțin înaintea ei.',
    'La dribling împingem mingea cu degetele răsfirate și ținem privirea ridicată.',
    'Ochi–picior: conducem mingea cu atingeri mici, cu ambele picioare; pasa precisă – cu latul piciorului, piciorul de sprijin lângă minge.',
    'Coordonarea generală folosește tot corpul: sar și prind, alerg și prind, sar peste mingea rostogolită.',
    'Jocuri: Țintașii iscusiți, Vânătorii și rațele, Între două focuri – cu minge moale, doar la picioare sau sub umeri.',
  ],
  cuvinte: [
    { cuvant: 'coordonare', sens: 'ochii și corpul lucrează împreună' },
    { cuvant: 'oculo-motor', sens: 'legat de ochi (oculo) și de mișcare (motor)' },
    { cuvant: 'timp de reacție', sens: 'timpul de la ce vedem până la ce facem' },
    { cuvant: 'dribling', sens: 'mingea împinsă în podea, din mers sau pe loc' },
    { cuvant: 'latul piciorului', sens: 'partea dinăuntru a labei piciorului' },
  ],
  intrebari: [
    { q: 'Ținta se mișcă spre dreapta. Unde arunci?', r: 'puțin înaintea ei, acolo unde va ajunge' },
    { q: 'Cu ce parte a piciorului dăm o pasă precisă?', r: 'cu latul piciorului' },
    { q: 'Ținte de 1, 2 și 3 puncte. Ai nimerit de 2 ori ținta de 2 puncte și o dată pe cea de 3. Câte puncte ai?', r: '7 puncte' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ochii văd, creierul hotărăște, corpul execută. Privim ținta, nu mâna; spre ținta mobilă aruncăm înaintea ei. Cu piciorul folosim latul, iar piciorul de sprijin stă lângă minge.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Când aruncăm la țintă, privim...', null, 'ținta', ['mâna', 'pământul']),
    e('Coordonarea ochi–picior o folosim când...', null, 'conducem mingea cu piciorul', ['prindem mingea cu mâinile', 'citim o carte']),
    e('Cu mingea la picior folosim...', null, 'ambele picioare', ['doar piciorul preferat', 'doar mâinile']),
    e('La Vânătorii și rațele, vânătorii țintesc...', null, 'doar picioarele', ['capul', 'spatele']),
    // mediu
    e('Timpul de la „văd” la „fac” se numește...', null, 'timp de reacție', ['timp liber', 'pauză'], 'Timpul de reacție se scurtează prin exercițiu.'),
    e('O țintă se mișcă. Arunci...', null, 'puțin înaintea ei', ['exact unde e acum', 'în spatele ei'], 'Până ajunge mingea, ținta s-a mutat. Aruncăm acolo unde va fi.'),
    e('Pentru o pasă precisă cu piciorul folosim...', null, 'latul piciorului', ['vârful piciorului', 'călcâiul'], 'Latul piciorului trimite mingea drept, unde vrem.'),
    e('Mingea care vine spre noi o oprim cu...', null, 'talpa, pusă ușor deasupra ei', ['vârful piciorului, lovind-o tare', 'genunchiul'], 'Talpa pusă ușor deasupra mingii o oprește lângă noi.'),
    e('Sari și prinzi mingea în aer. Ce coordonare e?', null, 'generală', ['doar ochi–picior', 'niciuna'], 'Când lucrează tot corpul, coordonarea este generală.'),
    // de gândire
    e('🎯 Țintașii: popice 1 punct, perete 2, cerc 3. Ai nimerit cercul și peretele. Câte puncte?', 'La Țintașii iscusiți, popicele aduc un punct, peretele două, cercul trei. Ai nimerit cercul și peretele. Câte puncte ai?', 5, [3, 6], 'Trei puncte la cerc plus două la perete fac cinci puncte.'),
    e('🎯 Trei aruncări, toate la cerc (3 puncte). Câte puncte?', 'Trei aruncări, toate nimerite la cerc, care aduce trei puncte. Câte puncte ai?', 9, [6, 3], 'Trei ori trei fac nouă puncte.'),
    e('🎈 Luni: 15 atingeri. Vineri: 24. Cu câte a progresat?', 'Luni ai ținut balonul în aer cincisprezece atingeri, vineri douăzeci și patru. Cu câte atingeri ai progresat?', 9, [11, 39], 'Douăzeci și patru minus cincisprezece fac nouă.'),
    e('Mingea ta a atins din greșeală umărul unui coleg. Ce faci?', null, 'îmi cer scuze și țintesc mai jos', ['continui la fel', 'spun că nu am fost eu'], 'Fair-play: ne cerem scuze și țintim doar la picioare.'),
  ];
}

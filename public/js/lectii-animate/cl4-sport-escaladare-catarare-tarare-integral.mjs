// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre escaladare, cățărare și târâre.
// Ce știm deja (cele trei deprinderi de locomoție, târârea ca pisoiul, ca șopârla și pe spate, trei puncte de sprijin).
// Siguranța la aparate (regula de aur, verificările, încălzirea, frica). Escaladarea prin apucare, sprijin și pășire și
// prin rulare pe partea anterioară a corpului. Cățărarea și coborârea pe banca înclinată; scara fixă din două în două
// trepte, deplasarea laterală pe scara alăturată, coborârea din două în două trepte. Târârea: tracțiuni alternative și
// simultane din culcat facial și dorsal pe bancă, împingeri simultane și alternative, târârea joasă pe o latură, pe sub
// obstacole. Exersăm, capcane, aplicăm (traseul, în afara orei); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-escaladare-catarare-tarare-integral', baza: 'cl4-sport-escaladare-catarare-tarare', titlu: 'Escaladarea, cățărarea pe scara fixă și târârea', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-escaladare-catarare-tarare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Siguranța la aparate', 'Escaladarea', 'Cățărarea pe bancă și pe scară', 'Târârea', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const TREI = rand([['d1', '🧱', 'escaladarea'], ['d2', '🪜', 'cățărarea'], ['d3', '🦎', 'târârea']], 140, { m: 90 });
const DEF = [
  et('f0', 'deprinderi de locomoție: ne deplasăm', 312, 40, '#ffffff', 21),
  ...coloanaCuv([['f1', 'TÂRÂRE: aproape de sol, pe sub obstacol'], ['f2', 'ESCALADARE: trec peste obstacol'], ['f3', 'CĂȚĂRARE: urc pe aparat, cu mâini și picioare']], 120, { m: 21, bg: '#fde68a' }, 80),
];
const STIUT = [
  ...rand([['s1', '🐱', 'ca pisoiul'], ['s2', '🦎', 'ca șopârla'], ['s3', '🛷', 'pe spate']], 100, { m: 76 }),
  et('s4', 'scara fixă: trei puncte de sprijin', 312, 250, '#bbf7d0', 21),
  et('s5', 'cobor cu fața spre scară, nu sar', 312, 310, '#bbf7d0', 21),
];
const SIGUR = [
  ...rand([['g1', '🟦', 'saltele'], ['g2', '🧑‍🏫', 'profesorul aproape'], ['g3', '🔩', 'aparat verificat']], 110, { m: 80, cls: 'ingust' }),
  et('g4', 'doar la ora de sport, niciodată acasă', 312, 280, '#fecdd3', 21),
];
const VERIF = coloanaCuv([['v1', '✔ aparatul e stabil, banca bine prinsă'], ['v2', '✔ saltele dedesubt și după obstacol'], ['v3', '✔ profesorul e lângă aparat'], ['v4', '✔ palme uscate, șireturi legate'], ['v5', '✔ fără brățări, ceas sau lănțișor']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const INCALZ = coloanaCuv([['i1', 'încheieturile mâinilor și degetele'], ['i2', 'coatele și umerii'], ['i3', 'trunchiul'], ['i4', 'genunchii și gleznele']], 80, { m: 22, bg: '#fef9c3' }, 64);
const APUCARE = coloanaCuv([['a1', '1. apuc marginea obstacolului'], ['a2', '2. mă sprijin pe palme, brațele întinse'], ['a3', '3. pășesc cu un picior pe obstacol'], ['a4', '4. trec dincolo și cobor pe saltea'], ['a5', 'aterizez pe ambele picioare, genunchii îndoiți']], 60, { m: 21, bg: '#fde68a' }, 64);
const RULARE = coloanaCuv([['r1', '1. mă sprijin pe palme'], ['r2', '2. urc pieptul și burta pe obstacol'], ['r3', '3. corpul stă de-a lungul obstacolului'], ['r4', '4. mă rostogolesc încet, ca un buștean'], ['r5', '5. cobor pe saltea, ajutat de profesor']], 60, { m: 21, bg: '#fde68a' }, 64);
const CORP = [
  { k: 'om', e: '🧍', m: 130, x: 312, y: 160 },
  et('ant', 'ANTERIOR: în față (piept, burtă)', 150, 300, '#bbf7d0', 19),
  et('post', 'POSTERIOR: în spate (spatele)', 474, 300, '#bfdbfe', 19),
];
const SCARA = [
  { k: 'scara', e: '🪜', m: 150, x: 160, y: 190 },
  et('c1', 'din două în două trepte', 440, 70, '#fef9c3', 20),
  et('c2', 'un singur membru odată', 440, 135, '#fef9c3', 20),
  et('c3', 'toată palma pe șipcă', 440, 200, '#fef9c3', 20),
  et('c4', 'lateral: întâi mâna și piciorul', 440, 265, '#fef9c3', 19),
  et('c5', 'cobor cu fața spre scară', 440, 330, '#fef9c3', 20),
];
const BANCA = [
  { k: 'b', e: '📐', l: 'banca înclinată, prinsă de scară', m: 100, x: 312, y: 100 },
  et('b1', 'urc: pe palme și tălpi, țin marginile', 312, 230, '#bbf7d0', 21),
  et('b2', 'cobor: înapoi, picioarele spre jos', 312, 295, '#bbf7d0', 21),
];
const TARARE = coloanaCuv([
  ['t1', 'culcat facial (pe burtă) pe bancă'],
  ['t2', 'culcat dorsal (pe spate) pe bancă'],
  ['t3', 'tracțiune: mă trag cu brațele'],
  ['t4', 'împingere: mă împing cu picioarele'],
  ['t5', 'alternativ = pe rând · simultan = deodată'],
], 50, { m: 21, bg: '#e0f2fe' }, 64);
const LATURA = [
  { k: 'l', e: '🦎', m: 90, x: 160, y: 140, l: 'pe o latură' },
  et('l1', 'culcat pe o parte', 440, 80, '#e0f2fe', 21),
  et('l2', 'trag cu antebrațul de jos', 440, 150, '#e0f2fe', 21),
  et('l3', 'împing cu piciorul de sus', 440, 220, '#e0f2fe', 21),
  et('l4', 'capul jos, pe sub obstacol', 440, 290, '#e0f2fe', 21),
];
const ALEG = coloanaCuv([['h1', 'obstacol mai înalt: ca pisoiul'], ['h2', 'obstacol jos: ca șopârla, pe burtă'], ['h3', 'obstacol foarte jos: pe o latură']], 100, { m: 22, bg: '#bfdbfe' }, 80);
const CAPC = coloanaCuv([['g1', '✖ mut mâna și piciorul deodată'], ['g2', '✖ sar două trepte cu ambele picioare'], ['g3', '✖ urc mai sus de semnul profesorului'], ['g4', '✖ mă arunc peste obstacol, în grabă'], ['g5', '✖ ridic capul la târâre'], ['g6', '✖ urc lângă alt copil']], 45, { m: 20, bg: '#fecdd3' }, 56);
const TRASEU = coloanaCuv([['q1', '1. târâre pe bancă, culcat facial'], ['q2', '2. escaladarea lăzii prin rulare'], ['q3', '3. târâre pe o latură, pe sub sfoară'], ['q4', '4. urcare pe banca înclinată'], ['q5', '5. lateral pe scară, apoi coborâre']], 60, { m: 21, bg: '#fde68a' }, 64);
const NU = [...rand([['n1', '🚧', 'garduri'], ['n2', '🌳', 'copaci înalți'], ['n3', '🗄️', 'dulapuri']], 120, { m: 76, tai: true }), { k: 'da', e: '🛝', l: 'locul de joacă, cu un adult', m: 80, x: 312, y: 280 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre trei deprinderi: escaladarea, cățărarea și târârea. Învățăm mișcări noi pe ladă, pe banca înclinată, pe scara fixă și pe banca de gimnastică.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosesc, dacă nu suntem alpiniști?' },
  { c: 'B', poza: 'arata', t: 'Ne fac brațele și picioarele mai puternice, ne învață să ne coordonăm și ne dau curaj. Și în viață: la o drumeție treci peste un trunchi căzut sau te apleci pe sub o creangă joasă, cu un adult alături.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Toate trei sunt deprinderi de locomoție, adică ne deplasează. Târârea: înaintăm aproape de sol, pe sub un obstacol. Escaladarea: trecem peste un obstacol. Cățărarea: urcăm pe un aparat, cu mâinile și cu picioarele.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Anul trecut te-ai târât ca pisoiul, ca șopârla și pe spate. Pe scara fixă ai păstrat trei puncte de sprijin și ai coborât cu fața spre scară, fără să sari.', s: { obiecte: STIUT } },
  { c: 'B', q: { text: 'Treci pe sub o bancă, aproape de sol. Ce deprindere folosești?', var: ['târârea', 'escaladarea', 'cățărarea'], corect: 'târârea', bine: 'Corect! Pe sub obstacol, aproape de sol, ne târâm.', rau: 'Pe sub obstacol ne târâm. Peste obstacol escaladăm, iar pe aparat ne cățărăm.' }, s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: un fel nou de escaladare, scara fixă din două în două trepte, mersul lateral pe scară și târâri noi, pe bancă și pe o latură.' },

  // Siguranța la aparate
  { cap: 2, c: 'B', poza: 'arata', t: 'Întâi, regula de aur: escaladarea, cățărarea și târârea pe aparate se fac doar la ora de sport, pe aparate verificate, cu saltele și cu profesorul lângă noi. Niciodată singuri, acasă.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Înainte de traseu facem cinci verificări: aparatul e stabil și banca e bine prinsă, saltelele sunt la locul lor, profesorul e lângă aparat, palmele sunt uscate și șireturile legate, iar brățările, ceasul și lănțișorul sunt scoase.', s: { obiecte: VERIF } },
  { c: 'B', poza: 'arata', t: 'Apoi ne încălzim. Brațele lucrează mult, deci rotim încheieturile mâinilor, degetele, coatele și umerii. Apoi trunchiul, genunchii și gleznele.', s: { obiecte: INCALZ } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mi-e frică sus, pe scară?' },
  { c: 'B', poza: 'arata', t: 'Te oprești, te ții bine cu trei puncte de sprijin și îi spui profesorului. El te ajută să cobori încet. Nimeni nu urcă mai sus decât semnul arătat de profesor.', s: { obiecte: [{ k: 'aj', e: '🙋', m: 110, x: 312, y: 150, l: 'mă opresc și spun profesorului' }] } },
  { c: 'B', q: { text: 'De ce scoatem brățările și ceasul înainte de traseu?', var: ['se pot agăța de aparat', 'sunt prea grele', 'ca să nu le pierdem'], corect: 'se pot agăța de aparat', bine: 'Corect! Se pot agăța de șipci sau de marginea lăzii.', rau: 'Brățările și ceasul se pot agăța de aparat. De aceea le scoatem.' }, s: { obiecte: lum(VERIF, 'v5') } },

  // Escaladarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Escaladarea: trecem peste o bancă, o ladă sau o capră de gimnastică. Primul fel este prin apucare, sprijin și pășire. Apuci marginea obstacolului, te sprijini pe palme, cu brațele întinse, și pășești cu un picior pe obstacol.', s: { obiecte: lum(APUCARE, ['a1', 'a2', 'a3']) } },
  { c: 'B', poza: 'arata', t: 'Treci dincolo și cobori pe saltea. Dacă faci o săritură mică, aterizezi pe ambele picioare, cu genunchii îndoiți, ca un arc.', s: { obiecte: lum(APUCARE, ['a4', 'a5']) } },
  { c: 'B', poza: 'arata', t: 'Al doilea fel e nou: escaladarea prin rulare pe partea din față a corpului. Te sprijini pe palme și urci pieptul și burta pe obstacol. Corpul stă de-a lungul obstacolului. Apoi te rostogolești încet peste el, ca un buștean, ținându-te cu mâinile, și cobori pe saltea.', s: { obiecte: RULARE } },
  { c: 'B', poza: 'arata', t: 'Partea din față a corpului, adică pieptul și burta, se numește partea anterioară. Spatele este partea posterioară. Le vei auzi des la ora de sport.', s: { obiecte: CORP } },
  { c: 'C', poza: 'gandeste', t: 'De ce mai învățăm și rularea, dacă știm deja pășirea?' },
  { c: 'B', poza: 'arata', t: 'Rularea e bună la obstacolele mai înalte sau mai late. Corpul se sprijină pe obstacol pe toată lungimea, așa că nu trebuie să sari de sus. Profesorul stă alături și te ajută.', s: { obiecte: RULARE } },
  { c: 'B', q: { text: 'La escaladarea prin rulare, cum stă corpul pe obstacol?', var: ['de-a lungul lui, pe piept și burtă', 'în picioare, pe el', 'pe spate, de-a curmezișul'], corect: 'de-a lungul lui, pe piept și burtă', bine: 'Bravo! Ca un buștean întins pe obstacol, apoi rostogolit încet peste el.', rau: 'La rulare, pieptul și burta stau pe obstacol, iar corpul e de-a lungul lui, ca un buștean.' }, s: { obiecte: RULARE } },
  { c: 'B', q: { text: 'Partea posterioară a corpului este...', var: ['spatele', 'pieptul', 'burta'], corect: 'spatele', bine: 'Corect! Posterior înseamnă în spate.', rau: 'Posterior înseamnă în spate, deci spatele. Pieptul și burta sunt partea anterioară.' }, s: { obiecte: CORP } },

  // Cățărarea pe bancă și pe scară
  { cap: 4, c: 'B', poza: 'arata', t: 'Scara fixă, numită și spalier, are bare orizontale numite șipci, sau trepte. Prindem șipca cu toată palma, cu degetul mare pe dedesubt. Picioarele se sprijină pe șipci cu mijlocul tălpii.', s: { obiecte: lum(SCARA, 'c3') } },
  { c: 'B', poza: 'arata', t: 'Acum urcăm din două în două trepte: fiecare mână și fiecare picior sar peste o șipcă și se prind de următoarea. Mutăm în continuare un singur membru odată: o mână, un picior, apoi cealaltă mână și celălalt picior.', s: { obiecte: lum(SCARA, ['c1', 'c2']) } },
  { c: 'B', poza: 'arata', t: 'La semnul profesorului ne deplasăm lateral, pe scara alăturată. Mergând spre dreapta, mutăm întâi mâna dreaptă și piciorul drept, unul câte unul, apoi pe cele din stânga. Pași mici, fără să ne încrucișăm mâinile.', s: { obiecte: lum(SCARA, 'c4') } },
  { c: 'B', poza: 'arata', t: 'Coborâm tot din două în două trepte, cu fața spre scară, privind în jos, spre șipca pe care punem piciorul. De sus nu sărim niciodată.', s: { obiecte: lum(SCARA, 'c5') } },
  { c: 'B', q: { text: 'Te deplasezi lateral spre stânga pe scară. Ce muți întâi?', var: ['mâna și piciorul stâng', 'mâna și piciorul drept', 'ambele mâini deodată'], corect: 'mâna și piciorul stâng', bine: 'Corect! Întâi partea spre care mergi, unul câte unul.', rau: 'Spre stânga mutăm întâi mâna stângă și piciorul stâng, pe rând, apoi pe cele din dreapta.' }, s: { obiecte: lum(SCARA, 'c4') } },
  { c: 'B', poza: 'arata', t: 'Banca înclinată are un capăt prins de scara fixă. Urcăm pe ea pe palme și pe tălpi, ținând marginile. Coborâm înapoi, cu picioarele spre jos, tot ținând marginile, încet.', s: { obiecte: BANCA } },
  { c: 'C', poza: 'gandeste', t: 'De ce cobor înapoi și nu cu fața în jos, ca pe un tobogan?' },
  { c: 'B', poza: 'arata', t: 'Cu fața în jos, corpul alunecă spre înainte și mâinile nu te mai țin bine. Înapoi, cu picioarele spre jos, ca pe o scară, controlezi fiecare mișcare.' },
  { c: 'B', q: { text: 'Urci din două în două trepte. Câte membre stau pe scară când muți unul?', var: ['trei', 'două', 'unul'], corect: 'trei', bine: 'Bravo! Trei puncte de sprijin, mereu.', rau: 'Mutăm un singur membru, deci celelalte trei rămân pe scară.' }, s: { obiecte: SCARA } },

  // Târârea
  { cap: 5, c: 'B', poza: 'arata', t: 'Târârea pe banca de gimnastică. Din culcat facial, adică pe burtă, apuci marginile băncii și te tragi cu brațele. Din culcat dorsal, adică pe spate, mâinile prind banca deasupra capului și te trag. Aceste mișcări se numesc tracțiuni.', s: { obiecte: lum(TARARE, ['t1', 't2', 't3']) } },
  { c: 'B', poza: 'arata', t: 'Picioarele ajută cu împingeri. Și tracțiunile, și împingerile pot fi alternative, adică pe rând, sau simultane, adică deodată, cu amândouă brațele sau cu amândouă picioarele.', s: { obiecte: lum(TARARE, ['t4', 't5']) } },
  { c: 'B', q: { text: 'Pe bancă, te tragi cu un braț, apoi cu celălalt. Ce fel de tracțiune este?', var: ['alternativă', 'simultană', 'laterală'], corect: 'alternativă', bine: 'Corect! Pe rând înseamnă alternativ.', rau: 'Când brațele trag pe rând, tracțiunea e alternativă. Deodată ar fi simultană.' }, s: { obiecte: lum(TARARE, 't5') } },
  { c: 'B', poza: 'arata', t: 'Târârea joasă pe o latură: te culci pe o parte, te tragi cu antebrațul de jos și împingi cu piciorul de sus, îndoit. Capul rămâne jos.', s: { obiecte: LATURA } },
  { c: 'B', poza: 'arata', t: 'Pe sub obstacole alegem târârea după înălțime: sub o bancă mai înaltă, ca pisoiul; sub una joasă, ca șopârla; sub o sfoară foarte aproape de sol, pe o latură.', s: { obiecte: ALEG } },
  { c: 'B', q: { text: 'Sfoara e foarte aproape de sol. Ce târâre alegi?', var: ['pe o latură', 'ca pisoiul', 'în picioare'], corect: 'pe o latură', bine: 'Bravo! Pe o parte, corpul e cel mai aproape de sol.', rau: 'Sub un obstacol foarte jos ne târâm pe o latură sau pe burtă. Ca pisoiul trecem doar pe sub obstacole mai înalte.' }, s: { obiecte: ALEG } },
  { c: 'B', q: { text: 'Ești pe spate pe bancă. Unde prind mâinile banca?', var: ['deasupra capului', 'lângă genunchi', 'nu o prind'], corect: 'deasupra capului', bine: 'Corect! Mâinile prind banca deasupra capului și trag corpul.', rau: 'Din culcat dorsal, mâinile prind banca deasupra capului, apoi trag.' }, s: { obiecte: lum(TARARE, 't2') } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, în picioare, pe loc: brațele fac în aer tracțiunea alternativă, ca pe bancă. Întâi brațul drept trage spre piept, apoi cel stâng. Acum simultan: amândouă deodată. Pe bancă, la sală, o faci cu profesorul.' },
  { c: 'C', poza: 'gandeste', t: 'Pe scară, ca să ajung mai repede sus, sar cu ambele picioare două trepte.' },
  { c: 'B', poza: 'arata', t: 'Așa rămâi doar pe mâini, fără sprijin sub picioare. Mută un picior, apoi celălalt, unul câte unul. Pe scară nu ne grăbim.', s: { obiecte: lum(SCARA, 'c2') } },
  { c: 'B', q: { text: 'Andrei mută mâna dreaptă și piciorul drept deodată. Pe câte puncte de sprijin rămâne?', var: ['două', 'trei', 'patru'], corect: 'două', bine: 'Corect! Doar două, și nu e sigur. Mutăm unul câte unul.', rau: 'Dacă muți două membre deodată, rămâi pe două puncte de sprijin. Mutăm unul câte unul, ca să rămână trei.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele de pe scară: mutăm mâna și piciorul deodată, sărim două trepte cu ambele picioare sau urcăm mai sus de semnul profesorului.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: ne aruncăm peste obstacol, în grabă, ridicăm capul la târâre și lovim obstacolul, sau urcăm lângă alt copil. Pe aparat urcă un singur copil odată.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Colegul din față urcă încet pe scară. Ce faci?', var: ['aștept să coboare', 'urc lângă el', 'îl grăbesc'], corect: 'aștept să coboare', bine: 'Bravo! Pe aparat urcă un singur copil, iar tu pornești la semnal.', rau: 'Pe scară urcă un singur copil odată. Aștepți să coboare și pornești la semnalul profesorului.' } },
  { c: 'B', q: { text: 'Observi că banca înclinată se mișcă. Ce faci?', var: ['spun profesorului', 'urc repede', 'o împing la loc singur'], corect: 'spun profesorului', bine: 'Corect! Profesorul o fixează, apoi pornim din nou.', rau: 'Pe un aparat care se mișcă nu urcăm. Spunem imediat profesorului.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! La ora de sport, profesorul a pregătit un traseu cu toate mișcările de azi. Pornim câte unul, doar la semnalul lui.', s: { obiecte: TRASEU } },
  { c: 'B', q: { text: 'La a doua stație treci lada culcat pe piept și burtă. Ce escaladare este?', var: ['prin rulare', 'prin pășire', 'nu e escaladare'], corect: 'prin rulare', bine: 'Corect! Rulăm pe partea anterioară a corpului.', rau: 'Când pieptul și burta stau pe ladă și ne rostogolim peste ea, facem escaladare prin rulare.' }, s: { obiecte: lum(TRASEU, 'q2') } },
  { c: 'B', poza: 'arata', t: 'În afara orei nu ne cățărăm pe garduri, pe copaci înalți sau pe dulapuri: se pot rupe sau răsturna. La locul de joacă, cu un adult aproape, folosim aparatele făcute pentru cățărat.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Vrei o cutie de pe dulapul înalt. Ce faci?', var: ['cer ajutorul unui adult', 'mă cațăr pe rafturi', 'urc pe un scaun pe masă'], corect: 'cer ajutorul unui adult', bine: 'Bravo! Dulapul nu e pentru cățărat. Un adult te ajută.', rau: 'Dulapurile și rafturile se pot răsturna. Cerem ajutorul unui adult.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Doar la sală, pe aparate verificate, cu saltele și cu profesorul.', 'Escaladare: prin apucare, sprijin și pășire sau prin rulare pe piept.', 'Scara fixă: din două în două trepte, un membru odată, până la semn.', 'Lateral: întâi mâna și piciorul din partea spre care merg.', 'Cobor cu fața spre scară; pe banca înclinată, înapoi.', 'Târâre pe bancă: tracțiuni și împingeri, alternative sau simultane.', 'Pe o latură: trag cu antebrațul de jos, împing cu piciorul de sus.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['anterior: în față (pieptul, burta)', 'posterior: în spate', 'culcat facial: pe burtă; dorsal: pe spate', 'tracțiune: mă trag cu brațele', 'alternativ: pe rând; simultan: deodată', 'spalier: scara fixă din sală'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Escaladarea, cățărarea și târârea pe aparate se fac doar la ora de sport, cu saltele și cu profesorul lângă noi.',
    'Escaladarea se face prin apucare, sprijin și pășire sau prin rulare pe partea din față a corpului (piept și burtă).',
    'Pe scara fixă urcăm și coborâm din două în două trepte, mutând un singur membru odată; trei rămân pe scară.',
    'Deplasarea laterală pe scara alăturată: întâi mâna și piciorul din partea spre care mergem.',
    'Coborâm cu fața spre scară și nu sărim de sus. Pe banca înclinată coborâm înapoi, ținând marginile.',
    'Târârea pe bancă: tracțiuni cu brațele și împingeri cu picioarele, alternative (pe rând) sau simultane (deodată).',
    'Târârea joasă pe o latură: trag cu antebrațul de jos și împing cu piciorul de sus, cu capul jos.',
  ],
  cuvinte: [
    { cuvant: 'anterior', sens: 'în față (partea anterioară: pieptul și burta)' },
    { cuvant: 'posterior', sens: 'în spate (partea posterioară: spatele)' },
    { cuvant: 'culcat facial / dorsal', sens: 'culcat pe burtă / culcat pe spate' },
    { cuvant: 'tracțiune', sens: 'mișcarea prin care ne tragem cu brațele' },
    { cuvant: 'alternativ / simultan', sens: 'pe rând / deodată' },
    { cuvant: 'spalier', sens: 'scara fixă din sala de sport' },
  ],
  intrebari: [
    { q: 'Care sunt cele două feluri de escaladare învățate?', r: 'Prin apucare, sprijin și pășire; prin rulare pe partea din față a corpului.' },
    { q: 'Cum urci pe scara fixă din două în două trepte?', r: 'Mut un singur membru odată, sărind peste o șipcă; trei membre rămân pe scară.' },
    { q: 'Ce înseamnă tracțiune alternativă?', r: 'Mă trag cu brațele pe rând: un braț, apoi celălalt.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladarea și cățărarea se fac doar la sală, cu profesorul. Pe scară mutăm un singur membru odată. Alternativ înseamnă pe rând, simultan înseamnă deodată. Facial: pe burtă, dorsal: pe spate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Trecerea peste o ladă de gimnastică se numește...', null, 'escaladare', ['târâre', 'cățărare'], 'Când trecem peste un obstacol, facem escaladare.'),
    e('Culcat facial înseamnă culcat...', null, 'pe burtă', ['pe spate', 'pe o parte'], 'Facial: cu fața în jos, pe burtă.'),
    e('Culcat dorsal înseamnă culcat...', null, 'pe spate', ['pe burtă', 'în picioare'], 'Dorsal vine de la spate.'),
    e('Simultan înseamnă...', null, 'deodată', ['pe rând', 'încet'], 'Simultan: deodată. Alternativ: pe rând.'),
    // mediu
    e('Partea anterioară a corpului este...', null, 'pieptul și burta', ['spatele', 'tălpile'], 'Anterior înseamnă în față.'),
    e('Cum prinzi șipca scării fixe?', null, 'cu toată palma', ['doar cu vârful degetelor', 'cu cotul'], 'Toată palma pe șipcă, degetul mare pe dedesubt.'),
    e('Cum cobori de pe banca înclinată?', null, 'înapoi, ținând marginile', ['cu capul înainte', 'sărind'], 'Coborâm înapoi, cu picioarele spre jos, ținând marginile.'),
    e('Te deplasezi lateral spre dreapta pe scară. Ce muți întâi?', null, 'mâna și piciorul drept', ['mâna și piciorul stâng', 'ambele picioare'], 'Întâi partea spre care mergi, unul câte unul.'),
    e('La târârea pe o latură, cu ce te tragi?', null, 'cu antebrațul de jos', ['cu bărbia', 'cu ambele picioare'], 'Tragem cu antebrațul de jos și împingem cu piciorul de sus.'),
    e('Escaladarea prin rulare: pe obstacol stau...', null, 'pieptul și burta', ['spatele', 'genunchii'], 'Rulăm pe partea anterioară a corpului.'),
    // de gândire
    e('Ai urcat până la semn și ți se înmoaie brațele. Ce faci?', null, 'spun profesorului și cobor încet', ['sar pe saltea', 'urc mai sus'], 'Ne oprim, păstrăm trei puncte de sprijin și cerem ajutor.'),
    e('Sfoara e foarte aproape de sol. Cum treci pe sub ea?', null, 'târâre pe o latură', ['ca pisoiul', 'prin escaladare'], 'Cu cât obstacolul e mai jos, cu atât ne lipim mai mult de sol.'),
    e('Ioana sare două trepte cu ambele picioare deodată. Ce îi spui?', null, 'să mute un picior odată', ['să sară mai sus', 'să urce mai repede'], 'Mutăm un singur membru odată, ca trei să rămână pe scară.'),
    e('Mingea a căzut dincolo de gard. Ce faci?', null, 'chem un adult', ['sar gardul', 'mă cațăr pe stâlp'], 'Gardurile nu sunt pentru cățărat. Un adult aduce mingea pe la poartă.'),
  ];
}

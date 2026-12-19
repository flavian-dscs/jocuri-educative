// Educație fizică, clasa a III-a (varianta Completă): Escaladarea, cățărarea și târârea – regula de aur (doar la sală,
// pe aparate verificate, cu saltele și cu profesorul care asigură, niciodată singuri acasă, pe mobilă); cele cinci
// verificări; definițiile celor trei deprinderi; trei feluri de târâre, alese după înălțimea obstacolului;
// escaladarea lăzii pe pași și aterizarea cu genunchii îndoiți; prinderea șipcii cu toată palma; regula celor trei
// puncte de sprijin; banca înclinată; coborârea cu fața spre scară, până la semnul profesorului; exersăm cu corecturi;
// capcanele (graba, prinderea doar cu degetele, capul ridicat, aparatul care se clatină, mobila și gardurile);
// aplicăm: traseul de la sală, locul de joacă, oprim efortul și cerem ajutor. Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-escaladare-catarare-tarare-complet', baza: 'cl3-sport-escaladare-catarare-tarare', titlu: 'Escaladarea, cățărarea și târârea în siguranță', icon: '🧗', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-escaladare-catarare-tarare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const TREI = randCuv([['t1', 'târârea'], ['t2', 'escaladarea'], ['t3', 'cățărarea']], 150, { m: 22, bg: '#fde68a' });
const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'saltele', x: 140, y: 130, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'profesorul asigură', x: 312, y: 130, m: 90 },
  { k: 'mob', e: '🗄️', l: 'nu pe mobilă', tai: true, x: 494, y: 130, m: 90 },
  et('regula', 'niciodată singuri acasă', 312, 300, '#fecdd3', 24),
];
const VERIF = coloanaCuv([['v1', '✔ aparatul e stabil'], ['v2', '✔ saltelele la locul lor'], ['v3', '✔ profesorul e aproape'], ['v4', '✔ palme uscate, șireturi legate'], ['v5', '✔ fără brățări sau ceas']], 60, { m: 22, bg: '#bbf7d0' }, 66);
const DEF = coloanaCuv([['d1', 'TÂRÂRE: aproape de sol, pe sub obstacol'], ['d2', 'ESCALADARE: urc pe obstacol și trec dincolo'], ['d3', 'CĂȚĂRARE: urc pe aparat, cu mâini și picioare']], 100, { m: 20 }, 100);
const TARARE = coloanaCuv([['tr1', '🐱 ca pisoiul: pe genunchi și palme'], ['tr2', '🦎 ca șopârla: pe burtă, cu antebrațele'], ['tr3', '🛷 pe spate: împing cu tălpile']], 100, { m: 22 }, 100);
const ESC = coloanaCuv([['s1', '1. Mă apropii în mers'], ['s2', '2. Palmele pe obstacol'], ['s3', '3. Urc cu un genunchi, apoi cu piciorul'], ['s4', '4. Trec dincolo'], ['s5', '5. Cobor sau sar mic, genunchii îndoiți']], 70, { m: 21 }, 62);
const PRIZA = [
  { k: 'mana', e: '✊', x: 170, y: 170, m: 110, l: 'degetul mare sub șipcă' },
  et('pz1', 'toată palma pe șipcă', 460, 110, '#bbf7d0', 20),
  et('pz2', 'mijlocul tălpii pe șipcă', 460, 190, '#bbf7d0', 20),
  et('pz3', 'doar degetele: alunecă!', 460, 270, '#fecdd3', 20),
];
const PUNCTE = [...rand([['m1', '🤚', 'mână'], ['m2', '✋', 'mână'], ['m3', '🦶', 'picior'], ['m4', '🦶', 'picior']], 130, { m: 80 }), et('m0', '3 puncte pe scară, mut doar unul', 312, 290, '#bbf7d0', 22)];
const BANCA = [{ k: 'banca', e: '📐', x: 312, y: 110, m: 100, l: 'banca înclinată, prinsă de scara fixă' }, et('bi1', 'pe palme și genunchi, de margini', 312, 260, '#fef9c3', 22), et('bi2', 'sau târâre pe burtă, cu brațele', 312, 330, '#fef9c3', 22)];
const SCARA = [
  { k: 'scara', e: '🪜', m: 150, x: 180, y: 190 },
  et('c1', 'cu fața spre scară', 450, 100, '#fef9c3', 20),
  et('c2', 'privesc șipca de dedesubt', 450, 170, '#fef9c3', 20),
  et('c3', 'trei puncte de sprijin', 450, 240, '#fef9c3', 20),
  et('c4', 'până la semnul profesorului', 450, 310, '#fef9c3', 20),
];
const CAPC = coloanaCuv([['g1', '✖ grăbesc colegul din față'], ['g2', '✖ urc lângă alt copil'], ['g3', '✖ prind șipca doar cu degetele'], ['g4', '✖ ridic capul la târâre'], ['g5', '✖ aparat care se clatină'], ['g6', '✖ fără saltea dedesubt']], 50, { m: 20, bg: '#fecdd3' }, 58);
const NU = [...rand([['n1', '🗄️', 'rafturi'], ['n2', '🚧', 'garduri'], ['n3', '🌳', 'copaci înalți']], 120, { m: 80, tai: true }), { k: 'adult', e: '🧑', x: 312, y: 290, m: 70, l: 'cer ajutorul unui adult' }];
const TRASEU = coloanaCuv([['r1', '1. Târâre pe sub bancă'], ['r2', '2. Escaladarea lăzii'], ['r3', '3. Urcare pe banca înclinată'], ['r4', '4. Coborâre pe scara fixă'], ['r5', 'câte unul, la semnalul profesorului']], 60, { m: 22, bg: '#e0f2fe' }, 66);
const LOC = coloanaCuv([['j1', '🛝 aparatul e uscat și întreg'], ['j2', '🪜 urc pe scărițe, nu pe afară'], ['j3', '🤝 nu împing pe nimeni'], ['j4', '🧑 un adult e aproape']], 80, { m: 22, bg: '#bfdbfe' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg trei deprinderi: târârea, escaladarea și cățărarea. Aflăm cum se fac corect, cum ne asigură profesorul și unde ne putem cățăra în afara orei.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: escaladarea și cățărarea se fac doar la sală, pe aparatele pregătite, cu saltele dedesubt și cu profesorul lângă noi. Profesorul ne asigură: stă lângă aparat și ne poate sprijini sau prinde. Niciodată nu le exersăm singuri acasă, pe mobilă.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Înainte de traseu facem cinci verificări: aparatul e stabil, saltelele sunt la locul lor, profesorul e aproape, palmele sunt uscate și șireturile legate. Scoatem brățările și ceasul, care se pot agăța.', s: { obiecte: VERIF } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să am palmele uscate?' },
  { c: 'B', poza: 'arata', t: 'Palmele transpirate alunecă pe șipcă sau pe marginea băncii. Le ștergem cu un prosop înainte să urcăm. Așa prinderea e bună, iar mâna nu scapă.', s: { obiecte: lum(VERIF, 'v4') } },
  { c: 'B', q: { text: 'Ce scoatem înainte de cățărare?', var: ['brățările și ceasul', 'pantofii de sport', 'tricoul'], corect: 'brățările și ceasul', bine: 'Corect! Se pot agăța de șipci sau de marginea aparatului.', rau: 'Brățările și ceasul se pot agăța de aparat. Pantofii de sport rămân în picioare, cu șireturile legate.' }, s: { obiecte: lum(VERIF, 'v5') } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum, definițiile. Târârea este deplasarea aproape de sol, pe sub un obstacol. Escaladarea este trecerea peste un obstacol: urcăm pe el și coborâm de partea cealaltă. Cățărarea este urcarea pe un aparat înalt, cu mâinile și cu picioarele.', s: { obiecte: DEF } },
  { c: 'B', q: { text: 'Treci peste lada de gimnastică. Ce deprindere folosești?', var: ['escaladarea', 'târârea', 'cățărarea'], corect: 'escaladarea', bine: 'Bravo! Urcăm pe ladă și coborâm dincolo: asta e escaladarea.', rau: 'Când trecem peste un obstacol, urcând și coborând, facem escaladare. Pe sub obstacol ne târâm.' }, s: { obiecte: lum(DEF, 'd2') } },
  { c: 'B', poza: 'arata', t: 'Târârea are trei variante: pe genunchi și palme, ca pisoiul, pe burtă, trăgându-ne cu antebrațele, ca șopârla, și pe spate, împingând cu tălpile. Alegem varianta după cât de jos e obstacolul.', s: { obiecte: TARARE } },
  { c: 'B', poza: 'arata', t: 'Sub o sfoară întinsă foarte aproape de sol trecem ca șopârla. Sub o bancă mai înaltă putem trece ca pisoiul. În ambele cazuri, capul și spatele rămân jos, iar noi înaintăm încet, nu în viteză.', s: { obiecte: lum(TARARE, ['tr1', 'tr2']) } },
  { c: 'B', poza: 'arata', t: 'Escaladarea lăzii, pe pași: ne apropiem în mers, punem palmele pe obstacol, urcăm cu un genunchi, apoi cu celălalt picior, și trecem dincolo. Coborâm cu fața spre ladă sau cu o săritură mică pe saltea.', s: { obiecte: ESC } },
  { c: 'B', q: { text: 'La aterizarea pe saltea, genunchii sunt...', var: ['îndoiți', 'întinși, țepeni'], corect: 'îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Aterizăm pe ambele picioare, cu genunchii îndoiți. Genunchii țepeni ar primi tot șocul.' }, s: { obiecte: lum(ESC, 's5') } },
  { c: 'B', poza: 'arata', t: 'Pe scara fixă ne ținem cu toată palma, iar degetul mare înconjoară șipca pe partea cealaltă. Așa mâna nu alunecă. Picioarele se sprijină pe șipci cu mijlocul tălpii, nu doar cu vârfurile.', s: { obiecte: PRIZA } },
  { c: 'B', poza: 'arata', t: 'Regula celor trei puncte de sprijin: din cele patru, două mâini și două picioare, trei stau mereu pe scară. Mutăm un singur membru odată: o mână, apoi un picior, apoi cealaltă mână. Nu sărim de pe o șipcă pe alta.', s: { obiecte: lum(PUNCTE, 'm2') } },
  { c: 'B', q: { text: 'Câte membre mutăm odată pe scara fixă?', var: ['unul', 'două', 'toate patru'], corect: 'unul', bine: 'Bravo! Unul singur, iar celelalte trei ne țin pe scară.', rau: 'Mutăm un singur membru odată, ca trei să rămână mereu pe scară.' } },
  { c: 'B', poza: 'arata', t: 'Banca înclinată are un capăt agățat de scara fixă, iar profesorul verifică întâi că e bine prinsă. Urcăm pe ea pe palme și pe genunchi, ținându-ne de margini, sau ne târâm pe burtă, trăgându-ne cu brațele.', s: { obiecte: BANCA } },
  { c: 'B', poza: 'arata', t: 'Coborârea e partea cea mai grea. Coborâm cu fața spre scară, privim spre șipca de dedesubt și păstrăm trei puncte de sprijin. Urcăm doar până la semnul arătat de profesor, nu mai sus.', s: { obiecte: SCARA } },
  { c: 'B', q: { text: 'Până unde urcăm pe scara fixă?', var: ['până la semnul profesorului', 'până în tavan', 'cât mai sus'], corect: 'până la semnul profesorului', bine: 'Corect! Profesorul arată înălțimea potrivită pentru clasa noastră.', rau: 'Urcăm doar până unde ne arată profesorul. Mai sus, el nu ne mai poate asigura.' }, s: { obiecte: lum(SCARA, 'c4') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu cum urci pe scara fixă.', s: { obiecte: [{ k: 'scara', e: '🪜', m: 150, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Prind șipca de sus cu ambele mâini deodată, apoi urc cu ambele picioare.' },
  { c: 'B', poza: 'arata', t: 'Așa ai rămâne pe doar două puncte de sprijin. Mută o singură mână, apoi un picior, apoi cealaltă mână și celălalt picior. În fiecare clipă, trei sunt pe scară.', s: { obiecte: lum(PUNCTE, 'm0') } },
  { c: 'C', poza: 'gandeste', t: 'Când ajung sus, mă întorc cu fața spre sală și sar pe saltea.' },
  { c: 'B', poza: 'arata', t: 'Nu! De sus nu sărim niciodată, nici măcar pe saltea. Rămâi cu fața spre scară și cobori șipcă cu șipcă. Profesorul stă lângă tine și te asigură.', s: { obiecte: lum(SCARA, ['c1', 'c3']) } },
  { c: 'B', q: { text: 'Ajungi sus pe scara fixă. Cum cobori?', var: ['cu fața spre scară', 'cu spatele spre scară', 'sărind pe saltea'], corect: 'cu fața spre scară', bine: 'Bravo! Cu fața spre scară vedem unde punem mâinile și picioarele.', rau: 'Coborâm cu fața spre scară, șipcă cu șipcă, cu trei puncte de sprijin. De sus nu sărim.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele. Prima: grăbim colegul din față sau urcăm lângă el. Pe scară sau pe bancă urcă un singur copil odată, iar următorul așteaptă semnalul. A doua: ne ținem doar cu degetele, fără degetul mare, iar mâna alunecă.', s: { obiecte: lum(CAPC, ['g1', 'g2', 'g3']) } },
  { c: 'B', poza: 'arata', t: 'A treia: la târâre ridicăm capul sau spatele și lovim obstacolul. A patra: urcăm pe un aparat care se clatină sau fără saltea dedesubt. Atunci ne oprim și îi spunem profesorului.', s: { obiecte: lum(CAPC, ['g4', 'g5', 'g6']) } },
  { c: 'B', q: { text: 'Observi că lada se clatină. Ce faci?', var: ['spun profesorului', 'urc repede', 'o împing'], corect: 'spun profesorului', bine: 'Corect! Profesorul o fixează, apoi pornim din nou.', rau: 'Pe un aparat care se clatină nu urcăm. Ne oprim și îi spunem profesorului.' } },
  { c: 'B', poza: 'arata', t: 'O capcană din afara sălii: rafturile, dulapurile, gardurile, stâlpii și copacii înalți nu sunt pentru cățărat. Un raft se poate răsturna peste noi. Dacă vrei ceva de sus, ceri ajutorul unui adult.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Mingea a sărit dincolo de gardul școlii. Ce faci?', var: ['chem un adult', 'sar gardul', 'urc pe stâlp'], corect: 'chem un adult', bine: 'Bravo! Un adult aduce mingea pe la poartă.', rau: 'Gardul nu e pentru cățărat. Chemăm un adult, care aduce mingea pe la poartă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport facem un traseu cu toate trei: târâre pe sub bancă, escaladarea lăzii, urcare pe banca înclinată și coborâre pe scara fixă. Pornim câte unul, doar la semnalul profesorului.', s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'La locul de joacă, cu un adult aproape: verificăm că aparatul e uscat și întreg, urcăm pe scărițe, nu pe partea de afară, și nu împingem pe nimeni. Acolo ne putem cățăra cu bucurie și cu grijă.', s: { obiecte: LOC } },
  { c: 'B', poza: 'arata', t: 'Și oprim efortul la timp. Dacă ți se înmoaie brațele, te doare ceva sau ți-e frică sus, spune-i profesorului: te ajută să cobori încet. Curajul înseamnă și să ceri ajutor.', s: { obiecte: [{ k: 'ajutor', e: '🙋', x: 312, y: 150, m: 110, l: 'spun profesorului' }] } },
  { c: 'B', q: { text: 'Ți-e teamă la jumătatea scării. Ce faci?', var: ['spun profesorului', 'sar jos', 'urc mai repede'], corect: 'spun profesorului', bine: 'Corect! Profesorul te ajută să cobori încet, cu fața spre scară.', rau: 'Nu sărim și nu ne grăbim. Îi spunem profesorului, iar el ne ajută să coborâm încet.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile târârii, escaladării și cățărării.', s: { obiecte: [], card: { titlu: '⭐ Târâre, escaladare, cățărare', randuri: ['Doar la sală, pe aparate verificate, cu profesorul', 'Târâre: aproape de sol, încet, capul jos', 'Escaladare: palmele pe obstacol, genunchii îndoiți la aterizare', 'Cățărare: toată palma, trei puncte de sprijin, câte unul', 'Cobor cu fața spre scară și nu sar de sus'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladarea și cățărarea se fac doar la sală, cu profesorul care asigură. Pe scară păstrăm trei puncte de sprijin și coborâm cu fața spre ea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Trecerea pe sub o bancă, aproape de sol, se numește...', null, 'târâre', ['escaladare', 'cățărare'], 'Târârea este deplasarea aproape de sol, pe sub un obstacol.'),
    b('Pe scara fixă urcă odată...', null, 'un singur copil', ['doi copii', 'toată clasa'], 'Un singur copil urcă, iar următorul așteaptă semnalul profesorului.'),
    b('Înainte de traseu verificăm dacă aparatul este...', null, 'stabil', ['nou', 'colorat'], 'Un aparat care se clatină nu e sigur. Îl verificăm întâi.'),
    // mediu
    e('Câte puncte de sprijin păstrăm pe scara fixă?', null, 'trei', ['unul', 'două'], 'Din două mâini și două picioare, trei stau mereu pe scară.'),
    e('Cum prindem șipca scării fixe?', null, 'cu toată palma', ['doar cu vârfurile', 'cu o singură mână'], 'Toată palma pe șipcă, iar degetul mare o înconjoară pe partea cealaltă.'),
    e('Sub o sfoară foarte joasă ne târâm...', null, 'pe burtă, ca șopârla', ['în picioare', 'pe vârfuri'], 'Cu cât obstacolul e mai jos, cu atât ne lipim mai mult de sol.'),
    // de gândire
    e('Ana a ajuns sus și vrea să sară pe saltea. Ce îi spui?', null, 'coboară treaptă cu treaptă', ['sari cu grijă', 'sari cu ochii închiși'], 'De sus nu sărim. Coborâm cu fața spre scară, cu trei puncte de sprijin.'),
    e('Vrei o carte de pe raftul cel mai de sus. Ce faci?', null, 'cer ajutorul unui adult', ['urc pe raft', 'urc pe un scaun'], 'Rafturile nu sunt pentru cățărat și se pot răsturna. Cerem ajutorul unui adult.'),
  ];
}

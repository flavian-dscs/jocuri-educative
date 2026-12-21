// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția de gimnastică ritmică, dans și aerobic.
// Ce știm deja (obiectele ritmicii, elementele fără obiect, cei șapte pași de bază ai aerobicii, impactul, fraza de
// treizeci și doi de timpi). Variații de pași specifici ritmicii (pe vârfuri, gimnastic, săltat, fandat, galop lateral)
// și balansările brațelor; passé, întoarcerea cu pași succesivi și săritura dreaptă, legate pe fond muzical; dansul
// clasic (ținuta, valsul în trei timpi) și modern (pasul lateral cu atingere, mișcări izolate, poza); aerobic (pași de
// legătură noi, brațele, structuri de opt timpi); ansamblul (sincron, canon, oglindă, formații) și expresivitatea
// corporală; capcane; aplicăm (ansamblul pentru serbare, exersarea acasă); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-ritmica-dans-aerobic-integral', baza: 'cl4-sport-gimnastica-ritmica-dans-aerobic', titlu: 'Gimnastică ritmică, pași de dans și aerobic în ansamblu', icon: '💃', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-ritmica-dans-aerobic'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Pașii ritmicii și balansările', 'Elemente legate pe muzică', 'Pași de dans clasic și modern', 'Aerobic: pași și structuri', 'Ansamblul și expresivitatea', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const START = rand([['r', '🎀', 'ritmică'], ['d', '💃', 'dans'], ['a', '🎵', 'aerobic']], 150, { m: 90 });
const FOLOS = rand([['f1', '🎶', 'ritm'], ['f2', '🧍', 'ținută'], ['f3', '❤️', 'inimă'], ['f4', '🤝', 'echipă']], 150, { m: 76 });
const SIGUR = rand([['inc', '🤸', 'încălzire'], ['loc', '🟩', 'loc liber'], ['pan', '👟', 'nu alunecăm'], ['apa', '💧', 'apă']], 150, { m: 76 });
const STIM = coloanaCuv([['k1', 'ritmica: minge, cerc, panglică, coardă'], ['k2', 'fără obiect: passé, întoarcere, săritură'], ['k3', 'aerobic: 7 pași de bază'], ['k4', 'impact mic și impact mare'], ['k5', 'fraza: 4 × 8 = 32 de timpi']], 60, { m: 20, bg: '#fef9c3' }, 62);
const PASI_R = coloanaCuv([['p1', 'pasul pe vârfuri'], ['p2', 'pasul gimnastic: vârful întins, apoi talpa'], ['p3', 'pasul săltat'], ['p4', 'pasul fandat: genunchiul din față îndoit'], ['p5', 'galopul lateral']], 60, { m: 20, bg: '#fce7f3' }, 60);
const BRATE = [
  ...rand([['b1', '↕️', 'înainte-înapoi'], ['b2', '↔️', 'lateral'], ['b3', '🔄', 'în cerc'], ['b4', '♾️', 'în opt']], 130, { m: 70 }),
  et('b5', 'moale, din umăr, ca un pendul', 312, 270, '#fce7f3', 21),
];
const ELEM = coloanaCuv([['e1', 'passé: vârful la genunchi, genunchiul în lateral'], ['e2', 'întoarcere: pași mici pe vârfuri, privirea fixă'], ['e3', 'săritura dreaptă: corpul întins, aterizare moale']], 100, { m: 19, bg: '#fce7f3' }, 80);
const TINUTA = coloanaCuv([['t1', 'spatele drept, umerii jos'], ['t2', 'gâtul lung, bărbia sus'], ['t3', 'brațele rotunjite, ca în jurul unei mingi']], 100, { m: 21, bg: '#e0f2fe' }, 72);
const VALS = rand([['v1', '1️⃣', 'UNU: pas apăsat'], ['v2', '2️⃣', 'doi: pe vârfuri'], ['v3', '3️⃣', 'trei: pe vârfuri']], 160, { m: 80, cls: 'ingust' });
const MODERN = coloanaCuv([['m1', 'pasul lateral cu atingere'], ['m2', 'mișcări izolate: doar umerii, doar capul'], ['m3', 'poza: ne oprim ca o statuie']], 100, { m: 20, bg: '#e0f2fe' }, 76);
const BAZA = [
  et('t7', 'Cei 7 pași de bază', 312, 40, '#fde68a', 22),
  ...coloanaCuv([['a1', 'mersul'], ['a2', 'alergarea ușoară'], ['a3', 'pasul săltat'], ['a4', 'ridicarea genunchiului']], 110, { m: 20, bg: '#e0f2fe' }, 62, 170),
  ...coloanaCuv([['a5', 'lovitura cu piciorul'], ['a6', 'săritura cu depărtare'], ['a7', 'fandarea']], 110, { m: 20, bg: '#e0f2fe' }, 62, 455),
];
const LEG = coloanaCuv([['g1', 'pasul lateral: 2 timpi'], ['g2', 'pasul V și pasul încrucișat: 4 timpi'], ['g3', 'mambo: înainte, revin, înapoi, revin'], ['g4', 'pasul în pătrat: 4 timpi, 4 colțuri']], 70, { m: 20, bg: '#dcfce7' }, 66);
const BRATE_A = rand([['ba1', '💪', 'îndoite la piept'], ['ba2', '🙌', 'întinse sus'], ['ba3', '🤸', 'întinse lateral']], 160, { m: 80, cls: 'ingust' });
const FEL = [
  et('f1', 'SINCRON: toți deodată', 312, 60, '#bbf7d0', 21),
  et('f2', 'ÎN CANON: grupă după grupă, ca un val', 312, 130, '#fde68a', 21),
  et('f3', 'ÎN OGLINDĂ: ca reflectat într-o oglindă', 312, 200, '#e0f2fe', 21),
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 40, x: 150 + (i % 3) * 160 + (i > 2 ? 80 : 0), y: i > 2 ? 330 : 275 })),
];
const FORMATII = rand([['o1', '🟰', 'rânduri decalate'], ['o2', '⭕', 'cerc'], ['o3', '⏸️', 'coloane'], ['o4', '↗️', 'diagonală']], 150, { m: 70, cls: 'ingust' });
const GRESELI = coloanaCuv([['x1', '✖ pierd numărătoarea și mă opresc'], ['x2', '✖ privesc în podea'], ['x3', '✖ aterizez cu genunchii întinși'], ['x4', '✖ stau prea aproape de coleg'], ['x5', '✖ învăț brațele înaintea picioarelor'], ['x6', '✖ îmi țin respirația']], 50, { m: 20, bg: '#fee2e2' }, 56);
const SERBARE = coloanaCuv([['s1', '8 timpi: pasul V de 2 ori, sincron'], ['s2', '8 timpi: mambo, în canon pe 2 grupe'], ['s3', '8 timpi: pasul în pătrat, intrăm în cerc'], ['s4', '8 timpi: passé, întoarcere, săritură, poza']], 80, { m: 20, bg: '#fde68a' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre mișcarea pe muzică: pașii gimnasticii ritmice, elemente legate între ele, pași de dans clasic și modern, aerobic și dansul în ansamblu, cu toată clasa.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar ce legătură are dansul cu sportul?' },
  { c: 'B', poza: 'arata', t: 'Mișcarea pe muzică ne învață ritmul, ne îndreaptă ținuta, face inima să lucreze și ne obișnuiește să lucrăm împreună. Și ne pregătește pentru serbări și concursuri.', s: { obiecte: FOLOS } },
  { c: 'B', poza: 'arata', t: 'Siguranța, înainte de toate: ne încălzim gleznele, genunchii și umerii, alegem un loc liber și lucrăm în pantofi de sport, nu în șosete pe parchet. Bem apă, iar dacă amețim sau ne doare ceva, ne oprim și spunem unui adult.', s: { obiecte: SIGUR } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Gimnastica ritmică se face cu mingea, cercul, panglica și coarda, dar și fără obiect. Am învățat passé, întoarcerea cu pași succesivi și săritura dreaptă. La aerobic știm cei șapte pași de bază.', s: { obiecte: lum(STIM, ['k1', 'k2', 'k3']) } },
  { c: 'B', poza: 'arata', t: 'Mai știm că pașii fără săritură au impact mic, iar cei cu săritură au impact mare. Și că fraza muzicală are patru grupe de câte opt timpi, adică treizeci și doi de timpi.', s: { obiecte: lum(STIM, ['k4', 'k5']) } },
  { c: 'B', q: { text: 'Care pas are impact mare?', var: ['săritura cu depărtare', 'mersul pe loc', 'pasul lateral'], corect: 'săritura cu depărtare', bine: 'Corect! Pașii cu săritură ridică repede pulsul.', rau: 'Impactul mare îl au pașii cu săritură, ca săritura cu depărtare. Mersul și pasul lateral au impact mic.' }, s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: pași noi, elemente legate fără pauză, pași de dans și un ansamblu în care fiecare își știe locul și timpul.' },

  // Pașii ritmicii și balansările
  { cap: 2, c: 'B', poza: 'arata', t: 'Gimnastica ritmică are pași specifici. Pasul pe vârfuri e ușor și înalt. La pasul gimnastic, vârful întins atinge primul podeaua, apoi coboară toată talpa. La pasul săltat, fiecare pas are o mică săltare.', s: { obiecte: lum(PASI_R, ['p1', 'p2', 'p3']) } },
  { c: 'B', poza: 'arata', t: 'Pasul fandat este un pas mare înainte: genunchiul din față se îndoaie deasupra gleznei, iar piciorul din spate rămâne întins. La galopul lateral, un picior pășește în lateral, iar celălalt îl ajunge din urmă, dintr-o mică săritură.', s: { obiecte: lum(PASI_R, ['p4', 'p5']) } },
  { c: 'B', q: { text: 'La pasul gimnastic, ce atinge primul podeaua?', var: ['vârful întins', 'călcâiul', 'toată talpa deodată'], corect: 'vârful întins', bine: 'Bravo! Vârful întins, apoi talpa: pasul devine elegant.', rau: 'La pasul gimnastic, vârful întins atinge primul podeaua. Pe călcâi pășim la mersul obișnuit.' }, s: { obiecte: lum(PASI_R, 'p2') } },
  { c: 'B', q: { text: 'La pasul fandat, unde stă genunchiul piciorului din față?', var: ['deasupra gleznei', 'mult înaintea vârfului', 'întins'], corect: 'deasupra gleznei', bine: 'Corect! Așa genunchiul e ferit, iar echilibrul e bun.', rau: 'Genunchiul din față se îndoaie deasupra gleznei. Dacă trece mult de vârf, genunchiul se încarcă.' }, s: { obiecte: lum(PASI_R, 'p4') } },
  { c: 'B', poza: 'arata', t: 'Pe pași adăugăm balansări de brațe. Brațele se mișcă moale, din umăr, ca un pendul: înainte și înapoi, lateral, în cerc sau în formă de opt, ca și cum am desena cifra opt în aer.', s: { obiecte: BRATE } },
  { c: 'C', poza: 'gandeste', t: 'Și pot să balansez brațele în timp ce merg?' },
  { c: 'B', poza: 'arata', t: 'Da, asta e o legare! De exemplu, la fiecare pas gimnastic, brațele trec o dată înainte și o dată înapoi. Picioarele și brațele merg pe aceeași numărătoare.' },

  // Elemente legate pe muzică
  { cap: 3, c: 'B', poza: 'arata', t: 'Elementele știute le perfecționăm. La passé, vârful piciorului îndoit urcă la genunchiul piciorului de sprijin, iar genunchiul îndoit privește în lateral. Când echilibrul e sigur, ne putem ridica pe vârful piciorului de sprijin.', s: { obiecte: lum(ELEM, 'e1') } },
  { c: 'B', poza: 'arata', t: 'La întoarcerea cu pași succesivi, pașii sunt mici, pe vârfuri, iar privirea revine repede la un punct fix, ca să nu amețim. La săritura dreaptă, corpul e întins ca un creion, iar aterizarea e moale, cu genunchii ușor îndoiți.', s: { obiecte: lum(ELEM, ['e2', 'e3']) } },
  { c: 'B', q: { text: 'De ce privim un punct fix la întoarcerea cu pași succesivi?', var: ['ca să nu amețim', 'ca să mergem mai încet', 'ca să ne vadă publicul'], corect: 'ca să nu amețim', bine: 'Bravo! Capul rămâne spre punct, apoi se întoarce repede la el.', rau: 'Punctul fix ne ajută să nu amețim: capul rămâne spre el cât mai mult, apoi se întoarce repede.' }, s: { obiecte: ELEM } },
  { c: 'B', poza: 'arata', t: 'Pe muzică, elementele se leagă fără pauză. Iată o structură de opt timpi: passé pe doi timpi, întoarcerea pe patru timpi, apoi săritura dreaptă. Pe timpul unu al structurii următoare suntem gata de alt pas.', s: { obiecte: [], creta: ['passé: 2 timpi', 'întoarcere: 4 timpi', 'săritura dreaptă: ? timpi', 'total: 8 timpi'], cretaY: 90 } },
  { c: 'B', q: { text: 'Câți timpi rămân pentru săritura dreaptă?', var: ['doi', 'patru', 'șase'], corect: 'doi', bine: 'Corect! Doi plus patru plus doi fac opt.', rau: 'Doi plus patru fac șase. Până la opt mai sunt doi timpi.' } },

  // Pași de dans clasic și modern
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, dansul clasic. Totul începe cu ținuta: spatele drept, umerii jos, gâtul lung și brațele rotunjite, ca și cum ai ține în brațe o minge mare.', s: { obiecte: TINUTA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Valsul se dansează pe muzică în trei timpi. Pe unu, timpul tare, facem un pas mai apăsat, cu genunchiul ușor îndoit. Pe doi și pe trei, doi pași mici pe vârfuri. Corpul coboară și urcă, ca un leagăn.', s: { obiecte: VALS } },
  { c: 'B', q: { text: 'La vals, pe ce timp facem pasul mai apăsat?', var: ['pe unu', 'pe doi', 'pe trei'], corect: 'pe unu', bine: 'Corect! Unu e timpul tare.', rau: 'Timpul tare la vals e unu: atunci pasul e mai apăsat. Pe doi și pe trei pășim pe vârfuri.' }, s: { obiecte: lum(VALS, 'v1') } },
  { c: 'B', poza: 'arata', t: 'Dansul modern merge pe muzică numărată în patru sau în opt. Facem pasul lateral cu atingere: un pas în lateral, iar celălalt picior vine lângă el și atinge podeaua cu vârful.', s: { obiecte: lum(MODERN, 'm1') } },
  { c: 'B', poza: 'arata', t: 'Mai facem mișcări izolate, în care se mișcă doar umerii sau doar capul, iar restul corpului stă liniștit. Și poza: ne oprim deodată, ca o statuie, exact pe un timp.', s: { obiecte: lum(MODERN, ['m2', 'm3']) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să inventez și eu mișcări?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Dansul modern lasă loc stilului tău. Regula e una singură: rămâi pe ritm, ca să poți dansa și împreună cu alții.' },
  { c: 'B', q: { text: 'Se mișcă doar umerii, restul corpului stă liniștit. Ce fel de mișcare este?', var: ['o mișcare izolată', 'o săritură', 'o poză'], corect: 'o mișcare izolată', bine: 'Bravo! O singură parte a corpului lucrează.', rau: 'Când se mișcă doar o parte a corpului, mișcarea e izolată. Poza înseamnă că ne oprim de tot.' }, s: { obiecte: lum(MODERN, 'm2') } },

  // Aerobic: pași și structuri
  { cap: 5, c: 'B', poza: 'arata', t: 'La aerobic, amintește-ți cei șapte pași de bază: mersul, alergarea ușoară, pasul săltat, ridicarea genunchiului, lovitura cu piciorul, săritura cu depărtare și fandarea.', s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Pașii de legătură îi leagă între ei. Pe lângă pasul lateral, pasul V și pasul încrucișat, învățăm doi pași noi, de câte patru timpi. Mambo: pas înainte, revin pe loc, pas înapoi, revin. Pasul în pătrat: picioarele calcă, pe rând, cele patru colțuri ale unui pătrat.', s: { obiecte: LEG } },
  { c: 'B', q: { text: 'Câți timpi are pasul mambo?', var: ['patru', 'doi', 'trei'], corect: 'patru', bine: 'Corect! Înainte, revin, înapoi, revin.', rau: 'Mambo are patru timpi: pas înainte, revin pe loc, pas înapoi, revin.' }, s: { obiecte: lum(LEG, 'g3') } },
  { c: 'B', poza: 'arata', t: 'Brațele de la aerobic sunt energice: îndoite la piept, întinse sus sau întinse lateral. Dar întâi învățăm picioarele, încet, cu numărătoare. Abia când pașii sunt siguri, adăugăm brațele.', s: { obiecte: BRATE_A } },
  { c: 'B', poza: 'arata', t: 'Pașii îi legăm în structuri de opt timpi, iar patru structuri fac o frază de treizeci și doi de timpi. Schimbăm pasul doar la începutul unei structuri, niciodată la mijloc.', s: { obiecte: [], creta: ['1 structură = 8 timpi', '1 frază = 4 structuri = 32 de timpi'], cretaY: 140 } },
  { c: 'B', q: { text: 'Faci pasul lateral (2 timpi) de mai multe ori. De câte ori îl faci într-o structură de 8 timpi?', rostit: 'Faci pasul lateral, de doi timpi, de mai multe ori. De câte ori îl faci într-o structură de opt timpi?', var: [4, 2, 8], corect: 4, bine: 'Bravo! Patru ori doi fac opt.', rau: 'Pasul lateral are doi timpi. Ca să ajungi la opt, îl faci de patru ori.' } },

  // Ansamblul și expresivitatea
  { cap: 6, c: 'B', poza: 'arata', t: 'Ansamblul înseamnă că toată clasa execută aceeași coregrafie. Putem lucra sincron, toți deodată, sau în canon: grupele pornesc una după alta, la distanță de opt timpi, ca un val.', s: { obiecte: lum(FEL, ['f1', 'f2']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Profesorul, cu fața la noi, lucrează în oglindă: când noi ducem brațul drept, el îl duce pe stângul. Așa îl copiem ușor, fără să ne încurcăm.', s: { obiecte: lum(FEL, 'f3') } },
  { c: 'B', q: { text: 'Profesorul stă cu fața la clasă și ridică brațul stâng. Ce braț ridicați voi?', var: ['brațul drept', 'brațul stâng', 'ambele brațe'], corect: 'brațul drept', bine: 'Corect! El lucrează în oglindă.', rau: 'Profesorul lucrează în oglindă: brațul lui stâng e în dreptul brațului vostru drept.' }, s: { obiecte: FEL } },
  { c: 'B', poza: 'arata', t: 'Ansamblul se așază în formații: rânduri decalate, ca toți să vadă și să aibă loc, cerc, coloane sau diagonale. Schimbăm formația pe o structură de opt timpi, iar fiecare știe dinainte unde merge.', s: { obiecte: FORMATII } },
  { c: 'B', poza: 'arata', t: 'Expresivitatea corporală înseamnă că mișcarea spune o poveste. Pe muzică veselă: mișcări ample, zâmbet, privirea spre public. Pe muzică lentă: mișcări moi și largi. Putem mima valuri, vânt sau un robot.', s: { obiecte: rand([['v', '😊', 'veselă: ample'], ['l', '🌊', 'lentă: moi și largi'], ['r', '🤖', 'mimăm un robot']], 160, { m: 90, cls: 'ingust' }) } },
  { c: 'B', q: { text: 'Muzica e lentă și liniștită. Cum ne mișcăm?', var: ['moale și larg', 'repede și sacadat', 'deloc'], corect: 'moale și larg', bine: 'Bravo! Corpul spune aceeași poveste ca muzica.', rau: 'Pe muzica lentă ne mișcăm moale și larg. Mișcările rapide se potrivesc cu muzica energică.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Iată capcanele. Pierd numărătoarea și mă opresc. Privesc în podea, iar spatele se rotunjește. Aterizez cu genunchii întinși.', s: { obiecte: lum(GRESELI, ['x1', 'x2', 'x3']) } },
  { c: 'B', q: { text: 'Ai pierdut numărătoarea în mijlocul dansului. Ce faci?', var: ['intru din nou la timpul unu', 'mă opresc', 'încep altă mișcare'], corect: 'intru din nou la timpul unu', bine: 'Bravo! Asculți muzica și intri la începutul următoarei structuri.', rau: 'Nu oprim ansamblul. Asculți muzica și intri din nou pe timpul unu al următoarei structuri.' }, s: { obiecte: lum(GRESELI, 'x1') } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: stăm prea aproape de colegi, învățăm brațele înaintea picioarelor sau ne ținem respirația. Întindem brațele lateral: dacă nu atingem pe nimeni, avem loc. Și respirăm liniștit tot timpul.', s: { obiecte: lum(GRESELI, ['x4', 'x5', 'x6']) } },
  { c: 'B', q: { text: 'Cum aterizezi după săritura dreaptă?', var: ['pe vârfuri, cu genunchii ușor îndoiți', 'pe călcâie, cu genunchii întinși', 'pe un singur picior'], corect: 'pe vârfuri, cu genunchii ușor îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii ușor îndoiți. Altfel, șocul ajunge în genunchi.' }, s: { obiecte: lum(GRESELI, 'x3') } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Pregătim ansamblul pentru serbarea clasei, pe o frază de treizeci și doi de timpi. La sfârșit, toți rămânem în poză pe ultimul timp.', s: { obiecte: SERBARE } },
  { c: 'B', q: { text: 'În a doua structură, grupele lucrează una după alta. Cum se numește?', var: ['în canon', 'sincron', 'în oglindă'], corect: 'în canon', bine: 'Bravo! Grupă după grupă, ca un val.', rau: 'Când grupele pornesc una după alta, lucrăm în canon.' }, s: { obiecte: lum(SERBARE, 's2') } },
  { c: 'B', poza: 'arata', t: 'După dans urmează revenirea, pe muzică lentă: mers pe loc, respirații adânci și întinderi ușoare. Acasă exersezi pașii într-un loc liber. Săriturile le faci pe podea, nu pe pat, iar passé lângă un perete, cu o mână sprijinită.', s: { obiecte: [{ k: 'rev', e: '🧘', x: 200, y: 160, m: 100, l: 'revenirea' }, { k: 'per', e: '🧱', x: 430, y: 160, m: 90, l: 'passé lângă perete' }] } },
  { c: 'C', poza: 'bucuros', t: 'Îmi învăț și frățiorul pasul mambo, ca să dansăm împreună!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Ritmică: pași pe vârfuri, gimnastic, săltat, fandat, galop', 'Balansări: înainte-înapoi, lateral, în cerc, în opt', 'Passé, întoarcere, săritură: legate pe muzică', 'Valsul: 3 timpi, pe unu pasul e mai apăsat', 'Dans modern: pas cu atingere, mișcări izolate, poza', 'Aerobic: structuri de 8 timpi, întâi picioarele', 'Ansamblu: sincron, în canon, în oglindă'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['ansamblu: grupul care dansează aceeași coregrafie', 'sincron: toți deodată, pe aceeași numărătoare', 'canon: grupele pornesc una după alta', 'mișcare izolată: se mișcă doar o parte a corpului', 'expresivitate: mișcarea spune o poveste'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Pașii gimnasticii ritmice: pe vârfuri, gimnastic (vârful întins atinge primul podeaua), săltat, fandat, galopul lateral.',
    'Brațele se balansează moale, din umăr: înainte-înapoi, lateral, în cerc și în formă de opt.',
    'Passé, întoarcerea cu pași succesivi și săritura dreaptă se leagă pe muzică, fără pauză, într-o structură de 8 timpi.',
    'Valsul (dans clasic) are 3 timpi; pe timpul 1 pasul e mai apăsat. Dansul modern se numără în 4 sau 8 timpi.',
    'La aerobic legăm pașii de bază și de legătură (mambo, pasul în pătrat) în structuri de 8 timpi; întâi picioarele, apoi brațele.',
    'O frază are 4 structuri de câte 8 timpi = 32 de timpi; schimbăm pasul doar la începutul unei structuri.',
    'În ansamblu lucrăm sincron (toți deodată) sau în canon (grupă după grupă); profesorul lucrează în oglindă.',
    'Siguranță: încălzire, loc liber, aterizare moale cu genunchii îndoiți, revenire pe muzică lentă.',
  ],
  cuvinte: [
    { cuvant: 'ansamblu', sens: 'grupul care execută împreună aceeași coregrafie' },
    { cuvant: 'sincron', sens: 'toți deodată, pe aceeași numărătoare' },
    { cuvant: 'canon', sens: 'grupele pornesc aceeași mișcare una după alta, ca un val' },
    { cuvant: 'mișcare izolată', sens: 'se mișcă doar o parte a corpului (umerii, capul)' },
    { cuvant: 'expresivitate corporală', sens: 'mișcarea spune o poveste, potrivită cu muzica' },
  ],
  intrebari: [
    { q: 'În câți timpi se numără valsul?', r: 'În trei timpi; pe unu pasul e mai apăsat.' },
    { q: 'Ce înseamnă să lucrăm în canon?', r: 'Grupele pornesc aceeași mișcare una după alta.' },
    { q: 'Ce învățăm întâi la un pas de aerobic?', r: 'Mișcarea picioarelor; brațele le adăugăm după.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pasul gimnastic pornește cu vârful întins. Valsul are trei timpi. Mambo și pasul în pătrat au câte patru timpi. O structură are opt timpi. Sincron înseamnă toți deodată, în canon grupă după grupă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Valsul se numără în...', null, 'trei timpi', ['doi timpi', 'opt timpi'], 'Valsul: unu, doi, trei.'),
    e('La pasul gimnastic, primul atinge podeaua...', null, 'vârful întins', ['călcâiul', 'genunchiul'], 'Vârful întins, apoi toată talpa.'),
    e('Toată clasa face aceeași mișcare deodată. Lucrează...', null, 'sincron', ['în canon', 'pe rând'], 'Sincron înseamnă toți deodată.'),
    e('O structură de aerobic are...', null, 'opt timpi', ['trei timpi', 'zece timpi'], 'Structurile au câte opt timpi.'),
    // mediu
    e('Pasul mambo are...', null, 'patru timpi', ['doi timpi', 'trei timpi'], 'Înainte, revin, înapoi, revin.'),
    e('La pasul fandat, genunchiul din față stă...', null, 'deasupra gleznei', ['întins', 'pe podea'], 'Genunchiul din față se îndoaie deasupra gleznei.'),
    e('Se mișcă doar capul, restul corpului stă. Este o mișcare...', null, 'izolată', ['sincronă', 'săltată'], 'O singură parte a corpului lucrează.'),
    e('La passé, vârful piciorului îndoit urcă la...', null, 'genunchiul de sprijin', ['gleznă', 'șold'], 'Vârful urcă la genunchiul piciorului de sprijin.'),
    e('O frază muzicală are 4 structuri de 8 timpi. Câți timpi are?', 'O frază muzicală are patru structuri de câte opt timpi. Câți timpi are?', 32, [12, 24], 'Patru ori opt fac treizeci și doi.'),
    e('Ce învățăm întâi la aerobic?', null, 'picioarele, apoi brațele', ['brațele, apoi picioarele', 'doar poza'], 'Când pașii sunt siguri, adăugăm brațele.'),
    // de gândire
    e('passé 2 timpi + întoarcere 4 timpi + săritură ? = 8 timpi', 'Passé doi timpi, întoarcerea patru timpi. Câți timpi are săritura, ca totalul să fie opt?', 2, [4, 6], 'Doi plus patru fac șase. Până la opt mai sunt doi.'),
    e('Profesorul, cu fața la clasă, duce brațul drept. Tu duci...', null, 'brațul stâng', ['brațul drept', 'niciun braț'], 'Profesorul lucrează în oglindă.'),
    e('Andrei amețește la întoarcere. Ce îi spui?', null, 'să privească un punct fix', ['să închidă ochii', 'să se întoarcă mai repede'], 'Privirea revine repede la un punct fix.'),
    e('Ana vrea să exerseze săritura dreaptă pe pat. Ce îi spui?', null, 'pe podea, într-un loc liber', ['pe pat e bine', 'pe un scaun'], 'Patul nu e stabil. Săriturile le facem pe podea.'),
  ];
}

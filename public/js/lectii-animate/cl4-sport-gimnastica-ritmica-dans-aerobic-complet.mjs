// Educație fizică, clasa a IV-a (varianta Aprofundată): gimnastică ritmică — variații de pași specifici (pe vârfuri,
// gimnastic, săltat, fandat, galop lateral), balansări de brațe, passé, întoarcerea cu pași succesivi, săritura dreaptă,
// legate pe fond muzical; pași de dans clasic (ținuta, valsul în trei timpi) și modern (pasul lateral cu atingere,
// mișcările izolate, poza); aerobic — pași de legătură noi (mambo, pasul în pătrat), structuri de opt timpi, întâi
// picioarele, apoi brațele; ansamblul (sincron, în canon, în oglindă, formații decalate); expresivitatea corporală;
// capcane; aplicăm: ansamblul clasei pe o frază de treizeci și doi de timpi, cu schimbarea formației. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-gimnastica-ritmica-dans-aerobic-complet', baza: 'cl4-sport-gimnastica-ritmica-dans-aerobic', titlu: 'Gimnastică ritmică, pași de dans și aerobic în ansamblu', icon: '💃', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['4-educatie-fizica-gimnastica-ritmica-dans-aerobic'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const SIGUR = rand([['inc', '🤸', 'încălzire'], ['loc', '🟩', 'loc liber'], ['pan', '👟', 'nu alunecăm'], ['apa', '💧', 'apă']], 150, { m: 76 });
const PASI_R = coloanaCuv([['p1', 'pasul pe vârfuri'], ['p2', 'pasul gimnastic: vârful întins, apoi talpa'], ['p3', 'pasul săltat'], ['p4', 'pasul fandat: genunchiul din față îndoit'], ['p5', 'galopul lateral']], 60, { m: 20, bg: '#fce7f3' }, 60);
const BRATE = rand([['b1', '↕️', 'înainte-înapoi'], ['b2', '↔️', 'lateral'], ['b3', '🔄', 'în cerc'], ['b4', '♾️', 'în opt']], 150, { m: 70 });
const ELEM = coloanaCuv([['e1', 'passé: vârful la genunchi, genunchiul în lateral'], ['e2', 'întoarcere: pași mici pe vârfuri, privirea fixă'], ['e3', 'săritura dreaptă: corpul întins, aterizare moale']], 100, { m: 19, bg: '#fce7f3' }, 80);
const TINUTA = coloanaCuv([['t1', 'spatele drept, umerii jos'], ['t2', 'gâtul lung, bărbia sus'], ['t3', 'brațele rotunjite, ca în jurul unei mingi']], 100, { m: 21, bg: '#e0f2fe' }, 72);
const VALS = rand([['v1', '1️⃣', 'UNU: pas apăsat'], ['v2', '2️⃣', 'doi: pe vârfuri'], ['v3', '3️⃣', 'trei: pe vârfuri']], 160, { m: 80, cls: 'ingust' });
const MODERN = coloanaCuv([['m1', 'pasul lateral cu atingere'], ['m2', 'mișcări izolate: doar umerii, doar capul'], ['m3', 'poza: ne oprim ca o statuie']], 100, { m: 20, bg: '#e0f2fe' }, 76);
const LEG = coloanaCuv([['g1', 'pasul lateral: 2 timpi'], ['g2', 'pasul V și pasul încrucișat: 4 timpi'], ['g3', 'mambo: înainte, revin, înapoi, revin'], ['g4', 'pasul în pătrat: 4 timpi, 4 colțuri']], 70, { m: 20, bg: '#dcfce7' }, 66);
const FEL = [
  et('f1', 'SINCRON: toți deodată', 312, 60, '#bbf7d0', 21),
  et('f2', 'ÎN CANON: grupă după grupă, ca un val', 312, 130, '#fde68a', 21),
  et('f3', 'ÎN OGLINDĂ: ca reflectat într-o oglindă', 312, 200, '#e0f2fe', 21),
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: `c${i}`, e: '🧍', m: 40, x: 150 + (i % 3) * 160 + (i > 2 ? 80 : 0), y: i > 2 ? 330 : 275 })),
];
const GRESELI = coloanaCuv([['x1', '✖ pierd numărătoarea și mă opresc'], ['x2', '✖ privesc în podea'], ['x3', '✖ aterizez cu genunchii întinși'], ['x4', '✖ stau prea aproape de coleg'], ['x5', '✖ învăț brațele înaintea picioarelor']], 60, { m: 20, bg: '#fee2e2' }, 62);
const SERBARE = coloanaCuv([['s1', '8 timpi: pasul V de 2 ori, sincron'], ['s2', '8 timpi: mambo, în canon pe 2 grupe'], ['s3', '8 timpi: pasul în pătrat, schimbăm formația'], ['s4', '8 timpi: passé, întoarcere, săritură, poza']], 80, { m: 20, bg: '#fde68a' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja passé, întoarcerea cu pași succesivi, săritura dreaptă și cei șapte pași de bază ai aerobicii. Azi învățăm noi pași de ritmică și de dans, îi legăm pe muzică și construim un ansamblu pentru toată clasa.', s: { obiecte: [{ k: 'd', e: '💃', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Ne încălzim gleznele, genunchii și umerii, alegem un loc liber și lucrăm în pantofi de sport. Bem apă, iar dacă amețim sau ne doare ceva, ne oprim și spunem unui adult.', s: { obiecte: SIGUR } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie mereu să numărăm timpii? Eu vreau doar să dansez.' },
  { c: 'B', poza: 'arata', t: 'Numărătoarea ne ține împreună. Când toți știu că schimbăm pasul pe timpul unu, ansamblul arată ca un singur corp. Muzica bună pentru noi are un ritm clar, ușor de numărat.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Gimnastica ritmică are pași specifici. Pasul pe vârfuri, pasul gimnastic, la care vârful întins atinge primul podeaua, și pasul săltat, cu o mică săltare pe fiecare pas.', s: { obiecte: lum(PASI_R, ['p1', 'p2', 'p3']) } },
  { c: 'B', poza: 'arata', t: 'Pasul fandat este un pas mare înainte: genunchiul din față se îndoaie deasupra gleznei, iar piciorul din spate rămâne întins. La galopul lateral, un picior pășește în lateral, iar celălalt îl ajunge din urmă, dintr-o mică săritură.', s: { obiecte: lum(PASI_R, ['p4', 'p5']) } },
  { c: 'B', q: { text: 'La pasul fandat, unde stă genunchiul piciorului din față?', var: ['deasupra gleznei', 'mult înaintea vârfului', 'întins'], corect: 'deasupra gleznei', bine: 'Corect! Așa genunchiul e ferit, iar echilibrul e bun.', rau: 'Genunchiul din față se îndoaie deasupra gleznei. Dacă trece mult de vârf, genunchiul se încarcă.' }, s: { obiecte: lum(PASI_R, 'p4') } },
  { c: 'B', poza: 'arata', t: 'Pe pași adăugăm balansări de brațe, moi, din umăr: înainte și înapoi, lateral, în cerc sau în formă de opt, ca și cum am desena cifra opt în aer.', s: { obiecte: BRATE } },
  { c: 'B', poza: 'arata', t: 'Elementele știute le perfecționăm. La passé, când echilibrul e sigur, ne putem ridica pe vârful piciorului de sprijin. La întoarcere, pașii sunt mici, pe vârfuri, iar privirea revine repede la un punct fix. Săritura dreaptă o legăm direct după întoarcere.', s: { obiecte: ELEM } },
  { c: 'B', q: { text: 'De ce privim un punct fix la întoarcerea cu pași succesivi?', var: ['ca să nu amețim', 'ca să mergem mai încet', 'ca să ne vadă publicul'], corect: 'ca să nu amețim', bine: 'Bravo! Capul rămâne spre punct, apoi se întoarce repede la el.', rau: 'Punctul fix ne ajută să nu amețim: capul rămâne spre el cât mai mult, apoi se întoarce repede.' }, s: { obiecte: lum(ELEM, 'e2') } },
  { c: 'B', poza: 'arata', t: 'Acum, dansul clasic. Totul începe cu ținuta: spatele drept, umerii jos, gâtul lung și brațele rotunjite, ca și cum ai ține în brațe o minge mare.', s: { obiecte: TINUTA } },
  { c: 'B', poza: 'arata', t: 'Valsul se dansează pe muzică în trei timpi. Pe unu facem un pas mai apăsat, cu genunchiul ușor îndoit. Pe doi și pe trei, doi pași mici pe vârfuri. Așa corpul coboară și urcă, ca un leagăn.', s: { obiecte: VALS } },
  { c: 'B', q: { text: 'La vals, pe ce timp facem pasul mai apăsat?', var: ['pe unu', 'pe doi', 'pe trei'], corect: 'pe unu', bine: 'Corect! Unu e timpul tare, doi și trei sunt pe vârfuri.', rau: 'Timpul tare la vals e unu: atunci pasul e mai apăsat. Pe doi și pe trei pășim pe vârfuri.' }, s: { obiecte: lum(VALS, 'v1') } },
  { c: 'B', poza: 'arata', t: 'Dansul modern merge pe muzică numărată în patru sau în opt. Facem pasul lateral cu atingere, mișcări izolate, în care se mișcă doar umerii sau doar capul, și poza, când ne oprim deodată, ca o statuie.', s: { obiecte: MODERN } },
  { c: 'B', poza: 'arata', t: 'La aerobic, pe lângă pasul lateral, pasul V și pasul încrucișat, învățăm doi pași de legătură noi, de câte patru timpi. Mambo: pas înainte, revin pe loc, pas înapoi, revin. Pasul în pătrat: picioarele calcă, pe rând, cele patru colțuri ale unui pătrat.', s: { obiecte: LEG } },
  { c: 'B', q: { text: 'Câți timpi are pasul mambo?', var: ['patru', 'doi', 'trei'], corect: 'patru', bine: 'Bravo! Înainte, revin, înapoi, revin: patru timpi.', rau: 'Mambo are patru timpi: pas înainte, revin pe loc, pas înapoi, revin.' }, s: { obiecte: lum(LEG, 'g3') } },
  { c: 'B', poza: 'arata', t: 'Pașii îi legăm în structuri de opt timpi. Întâi învățăm picioarele, încet, cu numărătoare. Abia când pașii sunt siguri, adăugăm brațele. Apoi pornim muzica.' },
  { c: 'B', poza: 'arata', t: 'În ansamblu putem lucra sincron, toți deodată, sau în canon, grupă după grupă, ca un val. Profesorul, cu fața la noi, lucrează în oglindă: când noi ducem brațul drept, el îl duce pe stângul, ca să-l putem copia ușor.', s: { obiecte: FEL } },
  { c: 'B', q: { text: 'Profesorul stă cu fața la clasă și ridică brațul stâng. Ce braț ridicați voi?', var: ['brațul drept', 'brațul stâng', 'ambele brațe'], corect: 'brațul drept', bine: 'Corect! El lucrează în oglindă, iar voi copiați ca în oglindă.', rau: 'Profesorul lucrează în oglindă: brațul lui stâng e în dreptul brațului vostru drept.' }, s: { obiecte: lum(FEL, 'f3') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Construim o structură de opt timpi din elemente de ritmică: passé pe doi timpi, întoarcerea cu pași succesivi pe patru timpi, apoi săritura dreaptă. Câți timpi rămân pentru săritură?', s: { obiecte: [], creta: ['passé: 2 timpi', 'întoarcere: 4 timpi', 'săritura dreaptă: ? timpi', 'total: 8 timpi'], cretaY: 90 } },
  { c: 'C', poza: 'bucuros', t: 'Doi timpi! Doi plus patru plus doi fac opt.' },
  { c: 'B', poza: 'arata', t: 'Exact! Pe timpul unu al structurii următoare suntem deja pregătiți pentru alt pas. Așa elementele se leagă, fără pauză între ele.', s: { creta: ['passé: 2 timpi', 'întoarcere: 4 timpi', 'săritura dreaptă: 2 timpi', 'total: 8 timpi'] } },
  { c: 'B', q: { text: 'O structură are pasul mambo și pasul în pătrat. Câți timpi are?', var: ['opt', 'patru', 'șase'], corect: 'opt', bine: 'Bravo! Patru plus patru fac opt timpi, o structură întreagă.', rau: 'Fiecare pas are patru timpi. Patru plus patru fac opt.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum, canonul. Clasa are două grupe. Grupa întâi pornește structura pe timpul unu. Grupa a doua o pornește când prima a terminat opt timpi.', s: { obiecte: [], creta: ['grupa 1: pornește pe timpul 1', 'grupa 2: pornește după 8 timpi'], cretaY: 120 } },
  { c: 'B', q: { text: 'Fraza are 32 de timpi. Grupa a doua pornește după 8. Câți timpi dansează grupa întâi singură?', rostit: 'Fraza are treizeci și doi de timpi. Grupa a doua pornește după opt. Câți timpi dansează grupa întâi singură?', var: [8, 32, 24], corect: 8, bine: 'Corect! Primii opt timpi îi dansează singură, apoi intră și grupa a doua.', rau: 'Grupa a doua intră după opt timpi, deci primii opt timpi grupa întâi e singură.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Iată capcanele. Prima: pierd numărătoarea și mă opresc. A doua: privesc în podea, iar spatele se rotunjește. A treia: aterizez după săritură cu genunchii întinși.', s: { obiecte: lum(GRESELI, ['x1', 'x2', 'x3']), creta: [] } },
  { c: 'B', q: { text: 'Ai pierdut numărătoarea în mijlocul dansului. Ce faci?', var: ['intru din nou la timpul unu', 'mă opresc', 'încep altă mișcare'], corect: 'intru din nou la timpul unu', bine: 'Bravo! Asculți muzica și intri la începutul următoarei structuri.', rau: 'Nu oprim ansamblul. Asculți muzica și intri din nou pe timpul unu al următoarei structuri.' }, s: { obiecte: lum(GRESELI, 'x1') } },
  { c: 'B', poza: 'arata', t: 'Alte capcane: stăm prea aproape de colegi și ne lovim cu brațele, sau învățăm brațele înaintea picioarelor și ne încurcăm. Întindem brațele lateral: dacă nu atingem pe nimeni, avem loc.', s: { obiecte: lum(GRESELI, ['x4', 'x5']) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să exersez acasă săritura dreaptă pe pat? E mai moale.' },
  { c: 'B', poza: 'arata', t: 'Nu, patul nu e stabil și poți cădea. Săriturile și passé le exersezi pe podea, într-un loc liber, iar passé lângă un perete, cu o mână sprijinită.' },
  { c: 'B', q: { text: 'Cum aterizezi după săritura dreaptă?', var: ['pe vârfuri, cu genunchii ușor îndoiți', 'pe călcâie, cu genunchii întinși', 'pe un singur picior'], corect: 'pe vârfuri, cu genunchii ușor îndoiți', bine: 'Corect! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii ușor îndoiți. Altfel, șocul ajunge în genunchi.' }, s: { obiecte: lum(GRESELI, 'x3') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Pregătim un ansamblu pentru serbarea clasei, pe o frază de treizeci și doi de timpi, adică patru structuri de opt.', s: { obiecte: SERBARE } },
  { c: 'B', poza: 'arata', t: 'În a treia structură schimbăm formația: din rânduri decalate trecem în cerc, făcând pasul în pătrat. Fiecare știe dinainte unde merge. La final, toți rămânem în poză pe ultimul timp.', s: { obiecte: lum(SERBARE, 's3') } },
  { c: 'B', q: { text: 'În a doua structură, grupele lucrează una după alta. Cum se numește?', var: ['în canon', 'sincron', 'în oglindă'], corect: 'în canon', bine: 'Bravo! Grupă după grupă, ca un val.', rau: 'Când grupele pornesc una după alta, lucrăm în canon.' }, s: { obiecte: lum(SERBARE, 's2') } },
  { c: 'B', poza: 'arata', t: 'Și expresivitatea: zâmbim, privim spre public și facem mișcările ample, cu energie. Corpul spune aceeași poveste ca muzica.' },
  { c: 'C', poza: 'bucuros', t: 'Le arăt și părinților poza de la sfârșit!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! După dans urmează revenirea, pe muzică lentă: mers pe loc, respirații adânci și întinderi ușoare.', s: { obiecte: [{ k: 'rev', e: '🧘', x: 312, y: 160, m: 110, l: 'revenirea' }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pașii, numărătoarea și lucrul în ansamblu.', s: { obiecte: [], card: { titlu: '⭐ Ritmică, dans și aerobic', randuri: ['Ritmică: pași pe vârfuri, gimnastic, săltat, fandat, galop', 'Elementele se leagă pe muzică, fără pauză', 'Valsul: 3 timpi, pe unu pasul e mai apăsat', 'Aerobic: mambo și pasul în pătrat, câte 4 timpi', 'Întâi picioarele, apoi brațele', 'Ansamblu: sincron, în canon, în oglindă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pasul gimnastic pornește cu vârful întins. Valsul are trei timpi. Mambo și pasul în pătrat au câte patru timpi. Sincron înseamnă toți deodată, în canon grupă după grupă, iar profesorul lucrează în oglindă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Valsul se numără în...', null, 'trei timpi', ['doi timpi', 'opt timpi'], 'Valsul: unu, doi, trei.'),
    b('La pasul gimnastic, primul atinge podeaua...', null, 'vârful întins', ['călcâiul', 'genunchiul'], 'Vârful întins atinge primul podeaua, apoi talpa.'),
    b('Toată clasa face aceeași mișcare deodată. Lucrează...', null, 'sincron', ['în canon', 'pe rând'], 'Sincron înseamnă toți deodată.'),
    // mediu
    e('Pasul mambo are...', null, 'patru timpi', ['doi timpi', 'trei timpi'], 'Înainte, revin, înapoi, revin: patru timpi.'),
    e('La pasul fandat, genunchiul din față stă...', null, 'deasupra gleznei', ['întins', 'pe podea'], 'Genunchiul din față se îndoaie deasupra gleznei.'),
    e('La aerobic învățăm întâi...', null, 'picioarele, apoi brațele', ['brațele, apoi picioarele', 'doar poza'], 'Când pașii sunt siguri, adăugăm brațele.'),
    e('Grupele pornesc una după alta, ca un val. Lucrează...', null, 'în canon', ['sincron', 'în oglindă'], 'În canon, grupă după grupă.'),
    // de gândire
    e('passé 2 timpi + întoarcere 4 timpi + săritură ? = 8 timpi', 'Passé doi timpi, întoarcerea patru timpi. Câți timpi are săritura, ca totalul să fie opt?', 2, [4, 6], 'Doi plus patru fac șase. Până la opt mai sunt doi.'),
    e('Profesorul, cu fața la clasă, duce brațul drept. Tu duci...', null, 'brațul stâng', ['brațul drept', 'niciun braț'], 'Profesorul lucrează în oglindă, deci tu duci brațul din partea opusă lui.'),
    e('Ai pierdut numărătoarea. Ce faci?', null, 'intru la următorul timp unu', ['mă opresc', 'încep alt dans'], 'Asculți muzica și intri la începutul următoarei structuri.'),
  ];
}

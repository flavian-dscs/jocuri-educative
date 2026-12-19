// Educație fizică, clasa a III-a (varianta Completă): Gimnastică ritmică și aerobică pe muzică – siguranța și muzica
// potrivită (populară sau clasică veche, din domeniul public); elementele ritmicii fără obiect: balansările brațelor,
// passé (element de echilibru), întoarcerea cu pași succesivi (cu privirea fixată, ca să nu amețim), săritura dreaptă
// cu balansarea sau încrucișarea brațelor și aterizarea; cei șapte pași de bază ai gimnasticii aerobice; pașii de
// legătură și timpii lor (pasul lateral, pasul V, pasul încrucișat); direcțiile; structuri de opt timpi; expresivitatea
// corporală; capcane; aplicăm: un ansamblu sincron al clasei, pe o frază repetată, și revenirea. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-ritmica-aerobica-coregrafie-complet', baza: 'cl3-sport-ritmica-aerobica-coregrafie', titlu: 'Ritmică și aerobică: elemente, pași și coregrafie', icon: '🎀', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-gimnastica-ritmica-aerobica'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SIGUR = rand([['inc', '🤸', 'încălzire'], ['loc', '🟩', 'loc liber'], ['pan', '👟', 'nu alunecăm'], ['apa', '💧', 'apă']], 170, { m: 70 });
const RITM = coloanaCuv([['r1', 'Balansările brațelor'], ['r2', 'Passé: vârful la genunchi'], ['r3', 'Întoarcerea cu pași succesivi'], ['r4', 'Săritura dreaptă']], 90, { m: 24, bg: '#fce7f3' }, 72);
const BAZA = [
  et('t7', 'Cei 7 pași de bază ai aerobicii', 312, 50, '#fde68a', 22),
  ...coloanaCuv([['a1', 'mersul'], ['a2', 'alergarea ușoară'], ['a3', 'pasul săltat'], ['a4', 'ridicarea genunchiului']], 120, { m: 22, bg: '#e0f2fe' }, 70, 170),
  ...coloanaCuv([['a5', 'lovitura cu piciorul'], ['a6', 'săritura cu depărtare'], ['a7', 'fandarea']], 120, { m: 22, bg: '#e0f2fe' }, 70, 455),
];
const LEGATURA = coloanaCuv([['g1', 'Pasul lateral: 2 timpi'], ['g2', 'Pasul V: 4 timpi'], ['g3', 'Pasul încrucișat: 4 timpi']], 110, { m: 24, bg: '#dcfce7' }, 85);
const DIR = rand([['d0', '⏺️', 'pe loc'], ['d1', '⬆️', 'înainte'], ['d2', '⬇️', 'înapoi'], ['d3', '↔️', 'lateral'], ['d4', '↗️', 'diagonală'], ['d5', '🔄', 'în cerc']], 170, { m: 54 });
const GRESELI = coloanaCuv([['x1', '❌ privim în podea'], ['x2', '❌ aterizăm cu genunchii întinși'], ['x3', '❌ ne ținem respirația'], ['x4', '❌ lucrăm doar cu partea preferată']], 80, { m: 22, bg: '#fee2e2' }, 72);
const ANSAMBLU = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ k: `c${i}`, e: '🧍', m: 54, x: 130 + (i % 4) * 120 + (i > 3 ? 60 : 0), y: i > 3 ? 270 : 140 }));
const COREO = coloanaCuv([['c1', '8 timpi: mers 4 înainte și 4 înapoi'], ['c2', '8 timpi: pasul V de două ori'], ['c3', '8 timpi: pasul încrucișat dreapta, stânga'], ['c4', '8 timpi: întoarcere, apoi passé și poza']], 80, { m: 22 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja obiectele gimnasticii ritmice, impactul mic și mare și fraza muzicală de treizeci și doi de timpi. Azi învățăm elementele ritmicii fără obiect, cei șapte pași de bază ai aerobicii, direcțiile și o coregrafie de ansamblu.', s: { obiecte: [{ k: 'd', e: '🎵', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Întâi, siguranța. Ne încălzim, alegem un loc liber și lucrăm în pantofi de sport sau desculți pe covor, nu în șosete pe parchet, ca să nu alunecăm. Bem apă, iar dacă amețim, ne oprim și spunem unui adult.', s: { obiecte: SIGUR } },
  { c: 'C', poza: 'gandeste', t: 'Și pe ce muzică ne mișcăm?' },
  { c: 'B', poza: 'arata', t: 'Pe o muzică cu ritm clar, pe care o putem număra ușor. Poate fi o horă populară sau o piesă clasică veche, ca Marșul turcesc de Mozart. Profesorul alege muzica potrivită pentru fiecare parte a lecției.', s: { obiecte: [{ k: 'muz', e: '🎶', x: 312, y: 160, m: 110, l: 'ritm clar, ușor de numărat' }] } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Gimnastica ritmică are elemente pe care le facem și fără obiect. Primul: balansările brațelor. Brațele se mișcă moale, din umăr, înainte și înapoi, lateral sau în cerc, ca un pendul.', s: { obiecte: cu(RITM, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al doilea: passé, un element de echilibru. Stăm pe un picior, iar celălalt se îndoaie, cu vârful lipit de genunchiul piciorului de sprijin. Genunchiul îndoit privește în lateral, trunchiul e drept, iar brațele ne ajută la echilibru.', s: { obiecte: cu(RITM, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'La passé, unde se sprijină vârful piciorului îndoit?', var: ['la genunchi', 'pe gleznă', 'pe podea'], corect: 'la genunchi', bine: 'Corect! Vârful stă la genunchiul piciorului de sprijin, iar genunchiul îndoit privește în lateral.', rau: 'La passé, vârful piciorului îndoit urcă până la genunchiul piciorului de sprijin.' } },
  { c: 'B', poza: 'arata', t: 'Al treilea: întoarcerea cu pași succesivi. Facem pași mici pe vârfuri, unul după altul, și ne rotim pe loc până facem un cerc întreg. Privirea pleacă de la un punct din față și se întoarce repede la el, ca să nu amețim.', s: { obiecte: cu(RITM, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al patrulea: săritura dreaptă. Ne desprindem de pe ambele picioare, corpul stă întins ca un creion, iar brațele se balansează spre sus sau se încrucișează în fața corpului. Aterizăm moale, pe vârfuri, apoi pe toată talpa, cu genunchii ușor îndoiți.', s: { obiecte: cu(RITM, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după săritura dreaptă?', var: ['cu genunchii ușor îndoiți', 'cu genunchii întinși', 'pe călcâie'], corect: 'cu genunchii ușor îndoiți', bine: 'Bravo! Genunchii ușor îndoiți amortizează aterizarea, ca un arc.', rau: 'Cu genunchii întinși sau pe călcâie, șocul ajunge în genunchi și în spate. Aterizăm pe vârfuri, cu genunchii ușor îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Acum, aerobica. Gimnastica aerobică are șapte pași de bază: mersul, alergarea ușoară, pasul săltat, ridicarea genunchiului, lovitura cu piciorul, săritura cu depărtare și fandarea.', s: { obiecte: BAZA } },
  { c: 'B', poza: 'arata', t: 'Pe lângă pașii de bază folosim pași de legătură, care leagă mișcările între ele și ne mută prin sală. Pasul lateral are doi timpi. Pasul V și pasul încrucișat au câte patru timpi.', s: { obiecte: LEGATURA } },
  { c: 'B', q: { text: 'Câți timpi are pasul V?', var: [4, 2, 8], corect: 4, bine: 'Corect! Doi timpi pentru brațele literei V, înainte, și doi timpi înapoi, la locul de pornire.', rau: 'Pasul V are patru timpi: dreptul înainte, stângul înainte, dreptul înapoi, stângul înapoi.' } },
  { c: 'B', poza: 'arata', t: 'Pașii se pot face pe mai multe direcții: pe loc, înainte, înapoi, lateral, pe diagonală sau în cerc. Într-o structură de opt timpi putem schimba direcția, de exemplu patru timpi înainte și patru timpi înapoi.', s: { obiecte: DIR } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Să construim o structură de opt timpi. Pasul V are patru timpi, deci îl facem de două ori. Acum încearcă tu: pasul lateral are doi timpi. De câte ori îl facem într-o structură de opt timpi?', s: { obiecte: [], creta: ['pasul V: 2 × 4 = 8 timpi', 'pasul lateral: ? × 2 = 8 timpi'], cretaY: 140 } },
  { c: 'C', poza: 'bucuros', t: 'De patru ori, pentru că patru ori doi fac opt!' },
  { c: 'B', poza: 'arata', t: 'Exact! Cele patru repetări le putem împărți pe direcții: de două ori spre dreapta și de două ori spre stânga. Așa lucrăm egal cu ambele părți ale corpului.', s: { obiecte: [], creta: ['pasul V: 2 × 4 = 8 timpi', 'pasul lateral: 4 × 2 = 8 timpi'], cretaY: 140 } },
  { c: 'B', q: { text: 'Faci pasul încrucișat spre dreapta, apoi spre stânga. Câți timpi are structura?', var: [8, 4, 16], corect: 8, bine: 'Corect! Patru timpi spre dreapta și patru spre stânga fac opt timpi, o grupă întreagă.', rau: 'Pasul încrucișat are patru timpi. Spre dreapta și spre stânga: patru plus patru fac opt.' } },
  { c: 'B', poza: 'arata', t: 'Mișcarea spune și o poveste: aceasta este expresivitatea corporală. Pe o muzică veselă facem mișcări ample, zâmbim și privim spre cei care ne văd. Pe o muzică lentă, mișcările devin moi și largi, ca valurile.', s: { obiecte: rand([['ves', '😊', 'muzică veselă: mișcări ample'], ['len', '🌊', 'muzică lentă: mișcări moi']], 170, { m: 100 }), creta: [] } },
  { c: 'B', q: { text: 'Muzica e lentă și liniștită. Cum ne mișcăm?', var: ['moale și larg', 'repede și sacadat', 'deloc'], corect: 'moale și larg', bine: 'Bravo! Mișcările moi și largi se potrivesc cu muzica lentă. Așa corpul spune aceeași poveste ca muzica.', rau: 'Pe muzica lentă ne mișcăm moale și larg. Mișcările rapide și sacadate se potrivesc cu o muzică energică.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: privim în podea, iar spatele se rotunjește. A doua: aterizăm cu genunchii întinși și ne lovim genunchii.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alte greșeli: ne ținem respirația când ne concentrăm sau exersăm doar cu partea preferată. Respirăm liniștit tot timpul și repetăm fiecare element și pe partea cealaltă.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă încurc când numărăm repede.' },
  { c: 'B', poza: 'arata', t: 'Începem încet, fără muzică, numărând cu voce tare. Apoi pornim muzica. Dacă ratezi un pas, nu te oprești: intri din nou la începutul grupei următoare de opt timpi.' },
  { c: 'B', q: { text: 'Ai greșit un pas în coregrafie. Ce faci?', var: ['intru la grupa următoare', 'mă opresc', 'reîncep de la început'], corect: 'intru la grupa următoare', bine: 'Bravo! Grupa merge mai departe, iar tu te alături la începutul următoarei grupe de opt timpi.', rau: 'Nu oprim toată grupa. Te alături din nou la începutul următoarei grupe de opt timpi.' } },
  { c: 'B', q: { text: 'Unde exersezi passé acasă?', var: ['lângă un perete', 'pe pat', 'pe un scaun'], corect: 'lângă un perete', bine: 'Corect! Cu o mână sprijinită de perete îți ții ușor echilibrul. Pe pat sau pe scaun poți cădea.', rau: 'Exersăm passé pe podea, lângă un perete, cu o mână sprijinită. Pe pat sau pe scaun e periculos.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, un ansamblu: toată clasa execută aceeași coregrafie. Ne așezăm pe rânduri, cu loc liber între noi, și lucrăm sincron, adică toți deodată, pe aceeași numărătoare.', s: { obiecte: ANSAMBLU } },
  { c: 'B', poza: 'arata', t: 'Coregrafia are o frază de treizeci și doi de timpi. Mergem patru timpi înainte și patru înapoi, facem pasul V de două ori, apoi pasul încrucișat spre dreapta și spre stânga. La sfârșit, întoarcerea cu pași succesivi, passé și poza finală.', s: { obiecte: COREO } },
  { c: 'B', q: { text: 'Repetăm fraza de două ori. Câți timpi dansăm în total?', var: [64, 32, 48], corect: 64, bine: 'Corect! Treizeci și doi plus treizeci și doi fac șaizeci și patru de timpi.', rau: 'O frază are treizeci și doi de timpi. De două ori: treizeci și doi plus treizeci și doi fac șaizeci și patru.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot să le arăt coregrafia și celor de acasă!' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! La final urmează revenirea, pe o muzică lentă: mers pe loc, respirații adânci și întinderi ușoare. Acasă exersezi doar într-un loc liber, iar passé îl faci lângă un perete.', s: { obiecte: [{ k: 'rev', e: '🧘', x: 312, y: 160, m: 110, l: 'revenirea' }] } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte elementele ritmicii, pașii aerobicii și cum construim coregrafia.', s: { obiecte: [], card: { titlu: '⭐ Ritmică și aerobică', randuri: ['Ritmica: balansări, passé, întoarcere cu pași succesivi, săritura dreaptă', 'Aterizăm moale, cu genunchii ușor îndoiți', 'Aerobica: șapte pași de bază și pași de legătură', 'Structuri de 8 timpi, pe direcții diferite', 'Ansamblul lucrează sincron și cu expresivitate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La passé, vârful piciorului urcă la genunchi. Aterizăm cu genunchii ușor îndoiți. Aerobica are șapte pași de bază, iar pasul lateral are doi timpi, pasul V patru. O structură are opt timpi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('La passé, vârful piciorului îndoit atinge...', null, 'genunchiul celuilalt picior', ['glezna', 'podeaua']),
    b('La săritura dreaptă ne desprindem de pe...', null, 'ambele picioare', ['un singur picior', 'mâini'], 'Săritura dreaptă pornește de pe ambele picioare, cu corpul întins.'),
    b('Pe o muzică lentă, mișcările sunt...', null, 'moi și largi', ['bruște', 'foarte rapide'], 'Muzica lentă cere mișcări moi și largi.'),
    // mediu
    e('Câți pași de bază are gimnastica aerobică?', null, 7, [5, 10], 'Pașii de bază sunt șapte: mersul, alergarea ușoară, pasul săltat, ridicarea genunchiului, lovitura cu piciorul, săritura cu depărtare și fandarea.'),
    e('Pasul lateral are 2 timpi. De câte ori îl faci în 8 timpi?', 'Pasul lateral are doi timpi. De câte ori îl faci în opt timpi?', 4, [2, 8], 'Patru ori doi fac opt, deci pasul lateral se face de patru ori.'),
    e('Când toată grupa face aceeași mișcare deodată, lucrează...', null, 'sincron', ['pe rând', 'la întâmplare'], 'Sincron înseamnă toți deodată, pe aceeași numărătoare.'),
    // de gândire
    e('O coregrafie are 3 fraze de câte 32 de timpi. Câți timpi are?', 'O coregrafie are trei fraze de câte treizeci și doi de timpi. Câți timpi are?', 96, [64, 35], 'Trei ori treizeci și doi fac nouăzeci și șase de timpi.'),
    e('La întoarcerea cu pași succesivi, ca să nu amețim, privirea...', null, 'revine la un punct', ['privește podeaua', 'se închide'], 'Privirea pleacă de la un punct din față și se întoarce repede la el.'),
  ];
}

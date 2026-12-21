// Joc și mișcare, clasa a IV-a (varianta Integrală): trasee aplicative cu escaladare – toată lecția, spusă concis.
// Ce știm deja: deprinderile utilitar-aplicative (folositoare în viață), traseul aplicativ, regulile de la sală (un
// copil la obstacol, linia de așteptare, saltelele, profesorul la obstacolul înalt). Escaladarea lăzii (mâinile,
// genunchiul, piciorul; coborârea cu picioarele întâi) și a obstacolelor succesive. Cățărarea și coborârea la scara
// fixă (trei puncte de sprijin, mutăm doar unul) și pe banca înclinată. Tracțiunea (picioare depărtate, genunchi
// îndoiți, corpul înapoi) și împingerea (corpul aplecat, brațe întinse, împingem din picioare). Jocurile din programă,
// în variante de clasă: Remorcarea, Ancorăm corabia la mal, Lupta cocoșilor (umăr la umăr, pe un picior, pe saltea) și
// Transportul rănitului (pe targă, „rănitul” e o jucărie de pluș; în realitate nu mutăm colegul lovit, chemăm un
// adult). Traseul în circuit și capacitatea de efort (alternarea efortului, respirația, pulsul, apa); calculul duratei.
// Capcane. Programa: 4-joc-miscare-trasee-escaladare (1.1, 1.3). Variantele De bază și Completă:
// cl4-joc-trasee-escaladare(-complet). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-trasee-escaladare-integral', baza: 'cl4-joc-trasee-escaladare', titlu: 'Trasee aplicative cu escaladare', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-trasee-escaladare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Escaladarea', 'Cățărarea și coborârea', 'Tracțiunea și împingerea', 'Jocuri cu tragere și împingere', 'Transportul rănitului', 'Traseul și efortul', 'Capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['es', '🧗', 'escaladare'], ['rm', '🪢', 'tracțiune'], ['tg', '🚑', 'transport pe targă']], 170, { m: 90 });
const TRASEU = [
  ...[['t1', '🧗', 'urcăm'], ['t2', '🪜', 'coborâm'], ['t3', '🪢', 'tragem'], ['t4', '📦', 'împingem'], ['t5', '🚑', 'transportăm']].map(([k, e, l], i) => ob(k, e, l, 70 + i * 120, 170, 64)),
  { k: 'sg', w: '➜     ➜     ➜     ➜', c: '#ffffff', m: 24, x: 312, y: 250 },
  et('st', 'Deprinderi folositoare în viață', 312, 50, '#bbf7d0', 22),
];
const REGULI = coloanaCuv([['r1', 'Un singur copil la obstacol'], ['r2', 'Așteptăm la linia albă'], ['r3', 'Saltele sub fiecare obstacol'], ['r4', 'Profesorul la obstacolul înalt']], 80, { m: 24, bg: '#dcfce7' }, 66);
const LADA = coloanaCuv([['l1', '1. Mâinile pe ladă'], ['l2', '2. Urc un genunchi'], ['l3', '3. Trec celălalt picior'], ['l4', '4. Cobor cu picioarele întâi']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const SCARA = [ob('sc', '🪜', 'scara fixă', 170, 180, 130), et('p3', '4 puncte de sprijin: 2 mâini, 2 picioare', 430, 110, '#fde68a', 19), et('p1', 'mut doar unul odată', 430, 180, '#fde68a', 21), et('p2', 'celelalte trei mă țin', 430, 250, '#bbf7d0', 21)];
const POZITII = [
  et('tr', 'TRACȚIUNE', 160, 60, '#bbf7d0', 24),
  et('tr1', 'picioare depărtate', 160, 130, '#f0fdf4', 18), et('tr2', 'genunchi îndoiți', 160, 180, '#f0fdf4', 18), et('tr3', 'corpul ușor înapoi', 160, 230, '#f0fdf4', 18),
  et('im', 'ÎMPINGERE', 464, 60, '#bfdbfe', 24),
  et('im1', 'corpul aplecat înainte', 464, 130, '#eff6ff', 18), et('im2', 'brațele întinse', 464, 180, '#eff6ff', 18), et('im3', 'împing din picioare', 464, 230, '#eff6ff', 18),
];
const REMORCA = [
  ob('ech', '🧑‍🤝‍🧑', 'echipa trage', 90, 200, 80),
  { k: 'fr', w: '〰〰〰〰〰〰', c: '#92400e', m: 26, x: 260, y: 200 },
  { k: 'saltea', w: '▬▬▬', c: '#60a5fa', m: 50, x: 440, y: 205 },
  ob('minge', '⚽', 'încărcătura', 440, 170, 44),
  et('tr', 'dus: tracțiune · întors: împingere', 312, 60, '#bbf7d0', 21),
];
const CORABIA = [
  { k: 'mal', w: '┃', c: '#22c55e', m: 140, x: 150, y: 200, l: 'malul' },
  ob('ech', '🧑‍🤝‍🧑', '', 70, 200, 70),
  { k: 'fr', w: '〰〰〰〰〰', c: '#92400e', m: 26, x: 290, y: 200 },
  ob('cor', '⛵', 'corabia: salteaua încărcată', 460, 200, 80),
  { k: 'apa', w: '🌊 🌊 🌊', m: 30, x: 460, y: 300 },
];
const COCOSI = [
  ob('c1', '🐓', '', 250, 170, 80), ob('c2', '🐓', '', 374, 170, 80),
  { k: 'cerc', w: '◯', c: '#ffffff', m: 220, x: 312, y: 190 },
  et('r1', 'pe un picior, brațele la piept', 312, 50, '#bbf7d0', 20), et('r2', 'doar umăr la umăr, pe saltea', 312, 330, '#fde68a', 20),
];
const TARGA = [
  { k: 'targa', w: '▬▬▬▬', c: '#f87171', m: 60, x: 312, y: 200 },
  ob('pac', '🧸', '„rănitul”', 312, 160, 50),
  ob('s1', '🧑', '', 200, 130, 46), ob('s2', '👧', '', 424, 130, 46), ob('s3', '🧒', '', 200, 270, 46), ob('s4', '👩', '', 424, 270, 46),
  et('cmd', 'La comanda mea: ridicăm!', 312, 40, '#fde68a', 21),
];
const CIRCUIT = [
  ob('c1', '🧗', 'stația 1: lada', 160, 110, 60), ob('c2', '🪢', 'stația 2: corabia', 464, 110, 60),
  ob('c3', '🚑', 'stația 3: targa', 464, 280, 60), ob('c4', '🪜', 'stația 4: scara fixă', 160, 280, 60),
  { k: 'sg', w: '⟳', c: '#ffffff', m: 70, x: 312, y: 195 },
];
const EFORT = rand([['r', '😮‍💨', 'respirăm mai repede'], ['p', '💓', 'pulsul crește'], ['a', '💧', 'bem apă între stații']], 180, { m: 80, cls: 'ingust' });
const GRESELI = coloanaCuv([['x1', '❌ urc fără saltea și fără profesor'], ['x2', '❌ doi copii pe ladă'], ['x3', '❌ înfășor frânghia pe mână'], ['x4', '❌ dau drumul brusc frânghiei'], ['x5', '❌ alerg cu targa'], ['x6', '❌ cobor cu capul înainte']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm toată lecția despre traseele aplicative cu escaladare: urcăm peste obstacole, ne cățărăm și coborâm, tragem și împingem, transportăm pe targă, ca salvatorii, și parcurgem un circuit întreg.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ca într-un parc de aventură! Pot să încep cu obstacolul cel mai înalt?' },
  { c: 'B', poza: 'arata', t: 'Pornim pe rând, cu reguli, și învățăm întâi fiecare mișcare. Să vedem ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Mersul, alergarea, săritura, târârea sunt deprinderi pe care le știi. Când le folosim pentru lucruri din viața de zi cu zi, se numesc deprinderi utilitar-aplicative: urcăm pe un mal, coborâm o pantă, tragem o sanie, împingem o cutie, cărăm ceva împreună.', s: { obiecte: TRASEU } },
  { c: 'B', poza: 'arata', t: 'Un traseu aplicativ înseamnă mai multe obstacole puse la rând, pe care le parcurgem unul după altul. Le alegem așa încât să folosim brațele, picioarele și tot corpul.', s: { obiecte: cu(TRASEU, 'sg', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Regulile de la sală: la un obstacol stă un singur copil. Ceilalți așteaptă la linia albă. Sub fiecare obstacol e o saltea, iar lângă cel mai înalt stă mereu profesorul.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Ce înseamnă o deprindere utilitar-aplicativă?', var: ['o mișcare folositoare în viața de zi cu zi', 'o mișcare doar pentru concursuri', 'un joc cu mingea'], corect: 'o mișcare folositoare în viața de zi cu zi', bine: 'Corect! Urcăm, coborâm, tragem, împingem, cărăm: toate ne folosesc zilnic.', rau: 'Utilitar înseamnă folositor. Sunt mișcări pe care le folosim în viața de zi cu zi.' } },
  { c: 'B', q: { text: 'Un coleg este pe ladă. Unde aștepți?', var: ['la linia albă', 'lângă ladă', 'pe ladă, lângă el'], corect: 'la linia albă', bine: 'Bravo! La obstacol stă un singur copil.', rau: 'Lângă obstacol putem fi loviți, iar doi copii pe ladă se pot împinge. Așteptăm la linia albă.' }, s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },

  // Escaladarea
  { cap: 2, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol mai înalt, cum este lada de gimnastică. Punem întâi mâinile pe ladă, ne sprijinim pe ele, urcăm un genunchi și apoi trecem celălalt picior.', s: { obiecte: LADA } },
  { c: 'B', poza: 'arata', t: 'Pe partea cealaltă coborâm mereu cu picioarele întâi: o săritură mică pe saltea, cu genunchii îndoiți, sau ne lăsăm încet, cu fața spre ladă.', s: { obiecte: cu(LADA, 'l4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când sunt mai multe obstacole la rând, de exemplu două lăzi sau o ladă și o bancă, ne oprim o clipă între ele, ne găsim echilibrul și privim înainte. Nu ne grăbim de la un obstacol la altul.' },
  { c: 'B', q: { text: 'Care e prima mișcare la escaladarea lăzii?', var: ['pun mâinile pe ladă', 'sar cu capul înainte', 'urc ambele picioare deodată'], corect: 'pun mâinile pe ladă', bine: 'Corect! Mâinile ne dau sprijin, apoi urcă genunchiul.', rau: 'Întâi punem mâinile pe ladă și ne sprijinim. Apoi urcăm un genunchi și trecem celălalt picior.' }, s: { obiecte: cu(LADA, 'l1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum coborâm de pe ladă?', var: ['cu picioarele întâi', 'cu capul înainte', 'cu spatele, fără să privim'], corect: 'cu picioarele întâi', bine: 'Bravo! Picioarele întâi, cu genunchii îndoiți, pe saltea.', rau: 'Coborârea cu capul înainte e periculoasă. Coborâm mereu cu picioarele întâi.' }, s: { obiecte: cu(LADA, 'l4', { lumina: true }) } },

  // Cățărarea și coborârea
  { cap: 3, c: 'B', poza: 'arata', t: 'La scara fixă urcăm și coborâm cu fața spre ea, ținând șipcile cu toată palma. Avem patru puncte de sprijin: două mâini și două picioare. Mutăm doar unul odată, iar celelalte trei ne țin.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'La coborâre mergem încet, tot cu fața spre scară, și căutăm cu piciorul șipca de dedesubt înainte să mutăm mâna. Pe banca înclinată ne cățărăm cu mâinile și cu genunchii, ținând marginile băncii.', s: { obiecte: cu(SCARA, ['p1', 'p2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă mut un picior, rămân agățat cu ambele mâini și cu celălalt picior. Trei puncte mă țin!' },
  { c: 'B', q: { text: 'Pe scara fixă, câte puncte de sprijin muți deodată?', var: ['unul singur', 'două', 'toate patru'], corect: 'unul singur', bine: 'Corect! Celelalte trei te țin în siguranță.', rau: 'Mutăm doar un punct de sprijin odată. Celelalte trei, mâini sau picioare, ne țin pe scară.' }, s: { obiecte: SCARA } },

  // Tracțiunea și împingerea
  { cap: 4, c: 'B', poza: 'arata', t: 'Tracțiunea înseamnă să tragem ceva spre noi. Stăm cu picioarele depărtate, cu genunchii îndoiți și cu corpul ușor lăsat înapoi. Tragem cu tot corpul, nu doar din brațe.', s: { obiecte: cu(POZITII, ['tr', 'tr1', 'tr2', 'tr3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Împingerea înseamnă să îndepărtăm ceva de noi. Ne aplecăm înainte, cu brațele întinse și spatele drept, și împingem din picioare, cu pași mici. Picioarele sunt mai puternice decât brațele.', s: { obiecte: cu(POZITII, ['im', 'im1', 'im2', 'im3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La tracțiune, cum stă corpul?', var: ['ușor lăsat înapoi', 'aplecat mult înainte', 'drept, cu picioarele lipite'], corect: 'ușor lăsat înapoi', bine: 'Bravo! Corpul lăsat înapoi și genunchii îndoiți ne dau putere.', rau: 'La tracțiune, corpul e ușor lăsat înapoi, cu picioarele depărtate. Aplecarea înainte e pentru împingere.' } },
  { c: 'B', q: { text: 'Muți o ladă grea, apăsând cu mâinile pe ea și pășind înainte. Ce mișcare faci?', var: ['împingere', 'tracțiune', 'escaladare'], corect: 'împingere', bine: 'Corect! O îndepărtezi de tine, deci o împingi.', rau: 'Când îndepărtăm ceva de noi, facem împingere. Tracțiunea aduce spre noi.' }, s: { obiecte: POZITII } },

  // Jocuri cu tragere și împingere
  { cap: 5, c: 'B', poza: 'arata', t: 'Remorcarea, în varianta clasei: echipa trage cu frânghia o saltea ușoară pe care stă o minge mare, până la o linie. Apoi un coleg împinge salteaua înapoi, la start. Așa exersăm și tracțiunea, și împingerea.', s: { obiecte: REMORCA } },
  { c: 'B', poza: 'arata', t: 'Ancorăm corabia la mal: corabia este salteaua încărcată. Toată echipa ține frânghia și trage până când corabia trece de linia malului. Căpitanul dă comanda: unu, doi, trageți! Toți trag deodată, în același ritm.', s: { obiecte: CORABIA } },
  { c: 'B', poza: 'arata', t: 'Frânghia o ținem cu ambele mâini, fără s-o înfășurăm pe mână sau pe corp. Câștigă echipa care își ancorează prima corabia, fără să scape încărcătura. La final lăsăm frânghia jos încet.', s: { obiecte: cu(CORABIA, 'ech', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce trage toată echipa deodată, la comandă?', var: ['puterile se adună și corabia se mișcă', 'ca să obosim mai repede', 'ca să cădem toți'], corect: 'puterile se adună și corabia se mișcă', bine: 'Corect! Trași pe rând, abia o mișcăm. Deodată, puterile se adună.', rau: 'Dacă tragem pe rând, fiecare trage singur. La comandă, toți deodată, puterile se adună.' } },
  { c: 'B', poza: 'arata', t: 'Lupta cocoșilor este un joc de împingere și echilibru. Doi colegi stau într-un cerc mic, pe saltea, fiecare pe un picior, cu brațele încrucișate la piept. Se împing ușor, doar umăr la umăr.', s: { obiecte: COCOSI } },
  { c: 'B', poza: 'arata', t: 'Pierde runda cel care pune jos piciorul ridicat sau iese din cerc. Jucăm în perechi de aceeași înălțime și putere, fără mâini și fără îmbrânceli, iar la fluier ne oprim imediat.', s: { obiecte: cu(COCOSI, 'r2', { lumina: true }) } },
  { c: 'B', q: { text: 'La Lupta cocoșilor, cu ce ne împingem?', var: ['doar cu umărul', 'cu mâinile', 'cu capul'], corect: 'doar cu umărul', bine: 'Bravo! Umăr la umăr, ușor, pe saltea.', rau: 'Mâinile stau încrucișate la piept, iar capul nu se folosește niciodată. Ne împingem doar umăr la umăr.' }, s: { obiecte: COCOSI } },

  // Transportul rănitului
  { cap: 6, c: 'B', poza: 'arata', t: 'Transportul rănitului este un joc de-a salvatorii. Patru colegi țin de colțuri o targă, adică o saltea ușoară sau o pătură groasă. Pe targă stă „rănitul” din joc: o jucărie de pluș sau o minge mare.', s: { obiecte: TARGA } },
  { c: 'B', poza: 'arata', t: 'Un salvator este șeful echipei și dă comenzile: ridicăm, pornim, oprim, coborâm. Toți ridică deodată, merg în pas și țin targa dreaptă. Echipa primește un punct dacă „rănitul” ajunge fără să cadă.', s: { obiecte: cu(TARGA, 'cmd', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe drum, targa se înclină spre tine. Ce faci?', var: ['spun: oprim! și o îndreptăm', 'merg mai repede', 'îi dau drumul'], corect: 'spun: oprim! și o îndreptăm', bine: 'Corect! Ne oprim împreună, îndreptăm targa și pornim din nou.', rau: 'Dacă dăm drumul sau grăbim pasul, „rănitul” cade. Oprim echipa, îndreptăm targa și pornim iar.' } },
  { c: 'B', poza: 'arata', t: 'Atenție: targa din joc e doar un exercițiu. Dacă un coleg chiar se lovește, nu îl ridicăm și nu îl mutăm noi. Rămâne pe loc, cineva stă lângă el, iar altcineva cheamă repede un adult.', s: { obiecte: [ob('adult', '🧑‍🏫', 'chemăm un adult', 200, 170, 90), ob('coleg', '🤝', 'cineva rămâne lângă el', 424, 170, 90)] } },
  { c: 'B', q: { text: 'În curte, un coleg cade și nu se poate ridica. Ce faceți?', var: ['unul rămâne cu el, altul cheamă un adult', 'îl ducem noi pe targă', 'îl tragem de mâini să se ridice'], corect: 'unul rămâne cu el, altul cheamă un adult', bine: 'Corect! Un adult știe ce trebuie făcut. Noi nu mutăm colegul lovit.', rau: 'Dacă îl mutăm noi, îl putem răni mai tare. Unul rămâne cu el, iar altul cheamă repede un adult.' } },

  // Traseul și efortul
  { cap: 7, c: 'B', poza: 'arata', t: 'La final punem stațiile într-un circuit: lada, corabia, targa, scara fixă. Clasa e împărțită în patru grupe, iar fiecare grupă începe la altă stație. La semnal, grupele trec la stația următoare.', s: { obiecte: CIRCUIT } },
  { c: 'B', poza: 'arata', t: 'Circuitul alternează eforturile: după o stație grea pentru brațe vine una pentru picioare sau pentru echipă. Așa putem lucra mai mult timp fără să obosim prea tare. Puterea de a lucra mult timp se numește capacitate de efort.', s: { obiecte: CIRCUIT } },
  { c: 'B', poza: 'arata', t: 'În efort respirăm mai repede, iar inima bate mai tare. Bătăile inimii le simțim ca puls, punând două degete la încheietura mâinii. Între stații respirăm adânc și bem câteva guri de apă.', s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'De ce alternăm stațiile grele pentru brațe cu cele pentru picioare?', var: ['ca să lucrăm mai mult fără să obosim prea tare', 'ca să terminăm mai repede', 'ca să nu mai bem apă'], corect: 'ca să lucrăm mai mult fără să obosim prea tare', bine: 'Corect! Brațele se odihnesc cât lucrează picioarele.', rau: 'Când brațele obosesc, lucrează picioarele. Așa putem lucra mai mult timp: asta crește capacitatea de efort.' } },
  { c: 'B', poza: 'arata', t: 'Să calculăm cât durează circuitul. La fiecare dintre cele patru stații lucrăm trei minute. Între stații avem câte un minut pentru schimbare și apă. După ultima stație nu mai e nevoie de schimbare.', s: { obiecte: CIRCUIT, creta: ['4 stații × 3 minute', '3 schimbări × 1 minut'], cretaY: 330 } },
  { c: 'B', q: { text: 'Câte minute durează tot circuitul?', rostit: 'Patru stații a câte trei minute și trei schimbări a câte un minut. Câte minute durează tot circuitul?', var: [15, 12, 16], corect: 15, bine: 'Corect! Douăsprezece minute de lucru și trei de schimbare fac cincisprezece minute.', rau: 'Patru ori trei fac douăsprezece minute de lucru. Trei schimbări adaugă trei minute. În total, cincisprezece minute.' } },
  { c: 'C', poza: 'bucuros', t: 'Iar în excursie, când urcăm pe o pantă, ne ajutăm cu mâinile, ca la ladă, și coborâm încet, cu pași mici!', s: { creta: [] } },

  // Capcane
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: urc pe un obstacol înalt fără saltea și fără profesor. A doua: urcăm doi copii deodată pe ladă și ne împingem.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: înfășor frânghia pe mână, ca să o țin mai bine. Dacă echipa trage brusc, frânghia îmi strânge mâna. A patra: dau drumul frânghiei dintr-odată, iar colegii mei cad pe spate.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea: alerg cu targa, ca să câștigăm, iar „rănitul” cade. A șasea: cobor de pe ladă cu capul înainte.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să te oprești din tras la Ancorăm corabia. Ce faci?', var: ['anunț și las frânghia jos încet', 'dau drumul brusc', 'o înfășor pe mână și mă așez'], corect: 'anunț și las frânghia jos încet', bine: 'Bravo! Colegii știu ce urmează și nimeni nu cade.', rau: 'Dacă dăm drumul brusc, colegii cad pe spate. Anunțăm și lăsăm frânghia jos încet.' } },
  { c: 'B', q: { text: 'Care dintre acestea este o greșeală?', var: ['înfășor frânghia pe mână', 'țin frânghia cu ambele mâini', 'trag la comanda căpitanului'], corect: 'înfășor frânghia pe mână', bine: 'Corect! Frânghia înfășurată ne poate strânge mâna.', rau: 'Ținem frânghia cu ambele mâini și tragem la comandă: e corect. Greșeala este să o înfășurăm pe mână.' }, s: { obiecte: cu(GRESELI, 'x3', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Deprinderi utilitar-aplicative: mișcări folositoare în viața de zi cu zi.', 'Un copil la obstacol, saltea dedesubt, profesorul aproape.', 'Escaladăm: mâinile, genunchiul, piciorul; coborâm cu picioarele întâi.', 'Scara fixă: mutăm un singur punct de sprijin, trei ne țin.', 'Tracțiune: corpul înapoi; împingere: corpul înainte, din picioare.', 'Frânghia: cu ambele mâini, neînfășurată, lăsată jos încet.', 'Targa: la comandă, în pas; în realitate nu mutăm colegul lovit, chemăm un adult.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Escaladare: trecerea peste un obstacol înalt.', 'Tracțiune: tragem ceva spre noi.', 'Împingere: îndepărtăm ceva de noi.', 'Traseu aplicativ: obstacole puse la rând.', 'Capacitate de efort: puterea de a lucra mult timp.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Deprinderile utilitar-aplicative sunt mișcări folositoare în viață: urcăm, coborâm, tragem, împingem, transportăm.',
    'Reguli: un singur copil la obstacol, ceilalți așteaptă la linie; saltea sub obstacole; profesorul la obstacolul înalt.',
    'Escaladarea lăzii: mâinile pe ladă, urcăm un genunchi, trecem celălalt picior; coborâm cu picioarele întâi.',
    'La scara fixă: cu fața spre ea, mutăm un singur punct de sprijin odată; celelalte trei ne țin.',
    'Tracțiune: picioare depărtate, genunchi îndoiți, corpul ușor înapoi. Împingere: corpul aplecat, brațe întinse, împingem din picioare.',
    'Jocuri: Remorcarea, Ancorăm corabia la mal, Lupta cocoșilor, Transportul rănitului.',
    'Circuitul alternează eforturile; între stații respirăm adânc și bem apă.',
    'Dacă un coleg chiar se lovește, nu îl mutăm: unul rămâne cu el, altul cheamă un adult.',
  ],
  cuvinte: [
    { cuvant: 'escaladare', sens: 'trecerea peste un obstacol mai înalt' },
    { cuvant: 'tracțiune', sens: 'tragem ceva spre noi' },
    { cuvant: 'împingere', sens: 'îndepărtăm ceva de noi' },
    { cuvant: 'traseu aplicativ', sens: 'mai multe obstacole puse la rând' },
    { cuvant: 'capacitate de efort', sens: 'puterea de a lucra mult timp fără să obosim prea tare' },
  ],
  intrebari: [
    { q: 'Cum coborâm de pe ladă?', r: 'cu picioarele întâi, cu genunchii îndoiți' },
    { q: 'Câte puncte de sprijin mutăm odată pe scara fixă?', r: 'unul singur' },
    { q: '5 stații a câte 2 minute și 4 schimbări a câte 1 minut. Cât durează circuitul?', r: '14 minute' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladăm cu mâinile întâi și coborâm cu picioarele întâi. La tracțiune corpul e lăsat înapoi, la împingere aplecat înainte. Frânghia o ținem cu ambele mâini, fără s-o înfășurăm, iar targa o ducem la comandă, în pas.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Trecerea peste un obstacol înalt, ca lada, se numește...', null, 'escaladare', ['remorcare', 'tracțiune']),
    e('De pe ladă coborâm...', null, 'cu picioarele întâi', ['cu capul înainte', 'sărind pe spate']),
    e('La un obstacol stau deodată...', null, 'un singur copil', ['doi copii', 'toată grupa']),
    e('Când tragem ceva spre noi, facem...', null, 'tracțiune', ['împingere', 'escaladare']),
    // mediu
    e('La tracțiune, corpul stă...', null, 'ușor lăsat înapoi', ['aplecat înainte', 'pe vârfuri, drept'], 'Picioarele depărtate, genunchii îndoiți, corpul ușor lăsat înapoi.'),
    e('Pe scara fixă, din patru puncte de sprijin mutăm odată...', null, 'unul', ['două', 'trei'], 'Mutăm doar un punct de sprijin; celelalte trei ne țin.'),
    e('Frânghia de la Ancorăm corabia o ținem...', null, 'cu ambele mâini, neînfășurată', ['înfășurată pe mână', 'legată de mijloc'], 'Frânghia înfășurată ne poate strânge mâna dacă echipa trage brusc.'),
    e('La Lupta cocoșilor ne împingem...', null, 'umăr la umăr, pe un picior', ['cu mâinile', 'cu capul'], 'Brațele stau încrucișate la piept; ne împingem ușor, doar cu umărul.'),
    e('La Transportul rănitului, cine dă comenzile?', null, 'șeful echipei de salvatori', ['fiecare cum vrea', 'nimeni'], 'Un singur salvator dă comenzile, ca toți să ridice și să meargă deodată.'),
    e('Un coleg chiar s-a lovit și nu se poate ridica. Ce faci?', null, 'chem un adult, nu îl mut', ['îl duc eu pe targă', 'îl ridic de mâini'], 'Nu mutăm un coleg lovit. Unul rămâne cu el, altul cheamă un adult.'),
    // de gândire
    e('Circuit: 4 stații a câte 2 minute și 3 schimbări de 1 minut. Câte minute durează?', 'Circuit: patru stații a câte două minute și trei schimbări de câte un minut. Câte minute durează?', 11, [8, 12], 'Patru ori doi fac opt minute de lucru, plus trei minute de schimbare: unsprezece minute.'),
    e('O echipă de 6 copii e împărțită în 2 grupe egale. Câți copii are o grupă?', 'O echipă de șase copii e împărțită în două grupe egale. Câți copii are o grupă?', 3, [2, 4], 'Șase împărțit la doi fac trei.'),
    e('După stația pentru brațe e bine să urmeze o stație...', null, 'pentru picioare', ['tot pentru brațe', 'fără pauză, la fel'], 'Alternăm eforturile, ca brațele să se odihnească.'),
  ];
}

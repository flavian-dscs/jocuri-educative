// Joc și mișcare, clasa a IV-a (varianta Completă): trasee aplicative cu escaladare – deprinderile utilitar-aplicative,
// stațiile și regulile de la sală (un copil la obstacol, linia de așteptare, profesorul la obstacolul înalt);
// escaladarea lăzii (mâinile, genunchiul, piciorul, coborârea cu picioarele întâi) și a obstacolelor succesive;
// cățărarea și coborârea la scara fixă (trei puncte de sprijin); poziția la tracțiune (picioare depărtate, genunchi
// îndoiți, corp ușor înapoi) și la împingere (corp aplecat, brațe întinse, împingem din picioare); Remorcarea,
// Ancorăm corabia la mal și Transportul pe targă, ca salvatorii (pacientul: o minge mare sau o jucărie de pluș) –
// variante de clasă; traseul în circuit, cu alternarea efortului; capcane (obstacolul fără saltea, doi copii pe
// ladă, frânghia înfășurată sau scăpată brusc, alergatul cu targa, coborârea cu capul înainte); aplicăm: durata
// circuitului (calcul) și ce facem în realitate când un coleg se lovește (nu îl mutăm, chemăm un adult). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-joc-trasee-escaladare-complet', baza: 'cl4-joc-trasee-escaladare', titlu: 'Trasee aplicative cu escaladare', icon: '🧗', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-joc-miscare-trasee-escaladare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['es', '🧗', 'escaladare'], ['rm', '🪢', 'tracțiune'], ['tg', '🚑', 'targa salvatorilor']], 170, { m: 90 });
const TRASEU = [
  ...[['t1', '🧗', 'urcăm'], ['t2', '🪜', 'coborâm'], ['t3', '🪢', 'tragem'], ['t4', '📦', 'împingem'], ['t5', '🚑', 'transportăm']].map(([k, e, l], i) => ob(k, e, l, 70 + i * 120, 170, 64)),
  { k: 'sg', w: '➜     ➜     ➜     ➜', c: '#ffffff', m: 24, x: 312, y: 250 },
  et('st', 'Deprinderi folositoare în viață', 312, 50, '#bbf7d0', 22),
];
const REGULI = coloanaCuv([['r1', 'Un singur copil la obstacol'], ['r2', 'Așteptăm la linia albă'], ['r3', 'Saltele sub fiecare obstacol'], ['r4', 'Profesorul la obstacolul înalt']], 80, { m: 24, bg: '#dcfce7' }, 66);
const LADA = coloanaCuv([['l1', '1. Mâinile pe ladă'], ['l2', '2. Urc un genunchi'], ['l3', '3. Trec celălalt picior'], ['l4', '4. Cobor cu picioarele întâi']], 80, { m: 24, bg: '#bfdbfe' }, 66);
const SCARA = [ob('sc', '🪜', 'scara fixă', 200, 180, 130), et('p3', '3 puncte de sprijin', 440, 120, '#fde68a', 22), et('p1', 'mut doar unul odată', 440, 200, '#fde68a', 22)];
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
const TARGA = [
  { k: 'targa', w: '▬▬▬▬', c: '#f87171', m: 60, x: 312, y: 200 },
  ob('pac', '🧸', 'pacientul', 312, 160, 50),
  ob('s1', '🧑', '', 200, 130, 46), ob('s2', '👧', '', 424, 130, 46), ob('s3', '🧒', '', 200, 270, 46), ob('s4', '👩', '', 424, 270, 46),
  et('cmd', 'La comanda mea: ridicăm!', 312, 40, '#fde68a', 21),
];
const CIRCUIT = [
  ob('c1', '🧗', 'stația 1: lada', 160, 110, 60), ob('c2', '🪢', 'stația 2: corabia', 464, 110, 60),
  ob('c3', '🚑', 'stația 3: targa', 464, 280, 60), ob('c4', '🪜', 'stația 4: scara fixă', 160, 280, 60),
  { k: 'sg', w: '⟳', c: '#ffffff', m: 70, x: 312, y: 195 },
];
const GRESELI = coloanaCuv([['x1', '❌ urc fără saltea și fără profesor'], ['x2', '❌ doi copii pe ladă'], ['x3', '❌ înfășor frânghia pe mână'], ['x4', '❌ dau drumul brusc frânghiei'], ['x5', '❌ alerg cu targa'], ['x6', '❌ cobor cu capul înainte']], 55, { m: 21, bg: '#fee2e2' }, 52);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg să parcurgem un traseu aplicativ: escaladăm, ne cățărăm, tragem, împingem și transportăm pe targă, ca salvatorii. La final facem un circuit întreg.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Aceste mișcări se numesc deprinderi utilitar-aplicative, adică folositoare în viața de zi cu zi. Urcăm pe un mal, coborâm o pantă, tragem o sanie, împingem o cutie, cărăm ceva împreună cu alții.', s: { obiecte: TRASEU } },
  { c: 'C', poza: 'gandeste', t: 'Ca într-un parc de aventură! Pot să încep cu obstacolul cel mai înalt?' },
  { c: 'B', poza: 'arata', t: 'Pornim pe rând, cu reguli. La un obstacol stă un singur copil. Ceilalți așteaptă la linia albă. Sub fiecare obstacol e o saltea, iar lângă cel mai înalt stă mereu profesorul.', s: { obiecte: REGULI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Escaladarea înseamnă să trecem peste un obstacol mai înalt, cum este lada de gimnastică. Punem întâi mâinile pe ladă, ne sprijinim pe ele, urcăm un genunchi și apoi trecem celălalt picior.', s: { obiecte: LADA } },
  { c: 'B', poza: 'arata', t: 'Pe partea cealaltă coborâm mereu cu picioarele întâi: o săritură mică pe saltea, cu genunchii îndoiți, sau ne lăsăm încet, cu fața spre ladă. Dacă sunt mai multe obstacole la rând, ne oprim o clipă între ele și privim înainte.', s: { obiecte: cu(LADA, 'l4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care e prima mișcare la escaladarea lăzii?', var: ['pun mâinile pe ladă', 'sar cu capul înainte', 'urc ambele picioare deodată'], corect: 'pun mâinile pe ladă', bine: 'Corect! Mâinile ne dau sprijin, apoi urcă genunchiul.', rau: 'Întâi punem mâinile pe ladă și ne sprijinim. Apoi urcăm un genunchi și trecem celălalt picior.' } },
  { c: 'B', poza: 'arata', t: 'La scara fixă urcăm și coborâm cu fața spre ea, ținând șipcile cu toată palma. Avem patru puncte de sprijin: două mâini și două picioare. Mutăm doar unul odată, iar celelalte trei ne țin.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Acum tracțiunea și împingerea. La tracțiune stăm cu picioarele depărtate, cu genunchii îndoiți și cu corpul ușor lăsat înapoi. Tragem cu tot corpul, nu doar din brațe.', s: { obiecte: cu(POZITII, ['tr', 'tr1', 'tr2', 'tr3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La împingere ne aplecăm înainte, cu brațele întinse și spatele drept, și împingem din picioare, cu pași mici. Picioarele sunt mai puternice decât brațele.', s: { obiecte: cu(POZITII, ['im', 'im1', 'im2', 'im3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La tracțiune, cum stă corpul?', var: ['ușor lăsat înapoi', 'aplecat mult înainte', 'drept, cu picioarele lipite'], corect: 'ușor lăsat înapoi', bine: 'Bravo! Corpul lăsat înapoi și genunchii îndoiți ne dau putere.', rau: 'La tracțiune, corpul e ușor lăsat înapoi, cu picioarele depărtate și genunchii îndoiți. Aplecarea înainte e pentru împingere.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Primul joc: Remorcarea, în varianta clasei. Echipa trage cu frânghia o saltea ușoară pe care stă o minge mare, până la o linie. Apoi un coleg împinge salteaua înapoi, la start.', s: { obiecte: REMORCA } },
  { c: 'B', q: { text: 'Colegul duce salteaua înapoi, apăsând cu mâinile pe ea. Ce mișcare face?', var: ['împingere', 'tracțiune', 'escaladare'], corect: 'împingere', bine: 'Corect! Îndepărtează salteaua de el, deci o împinge.', rau: 'Când îndepărtăm ceva de noi, facem împingere. Tracțiunea aduce spre noi.' } },
  { c: 'B', poza: 'arata', t: 'Al doilea joc: Ancorăm corabia la mal. Corabia este salteaua încărcată. Toată echipa ține frânghia și trage, până când corabia trece de linia malului. Câștigă echipa care își ancorează prima corabia, fără să scape încărcătura.', s: { obiecte: CORABIA } },
  { c: 'B', poza: 'arata', t: 'Căpitanul dă comanda: unu, doi, trageți! Toți trag deodată, în același ritm. Frânghia o ținem cu ambele mâini, fără s-o înfășurăm pe mână sau pe corp, iar la final o lăsăm jos încet.', s: { obiecte: cu(CORABIA, 'ech', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă tragem pe rând, corabia abia se mișcă. Trebuie să tragem toți odată!' },
  { c: 'B', poza: 'arata', t: 'Al treilea joc: Transportul pe targă, ca salvatorii. Patru colegi țin de colțuri o targă, adică o saltea ușoară sau o pătură groasă. Pe targă stă pacientul: o minge mare sau o jucărie de pluș.', s: { obiecte: TARGA } },
  { c: 'B', poza: 'arata', t: 'Un salvator este șeful echipei și dă comenzile: ridicăm, pornim, oprim, coborâm. Toți ridică deodată, merg în pas și țin targa dreaptă. Echipa primește un punct dacă pacientul ajunge fără să cadă.', s: { obiecte: cu(TARGA, 'cmd', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe drum, targa se înclină spre tine. Ce faci?', var: ['spun: oprim! și o îndreptăm', 'merg mai repede', 'îi dau drumul'], corect: 'spun: oprim! și o îndreptăm', bine: 'Corect! Ne oprim împreună, îndreptăm targa și pornim din nou.', rau: 'Dacă dăm drumul sau grăbim pasul, pacientul cade. Oprim echipa, îndreptăm targa și pornim iar.' } },
  { c: 'B', poza: 'arata', t: 'La final punem stațiile într-un circuit: lada, corabia, targa, scara fixă. Clasa e împărțită în patru grupe, iar fiecare grupă începe la altă stație. La semnal, grupele trec la stația următoare.', s: { obiecte: CIRCUIT } },
  { c: 'B', poza: 'arata', t: 'Circuitul alternează eforturile: după stația grea pentru brațe vine una pentru picioare sau pentru echipă. Așa putem lucra mai mult timp fără să obosim prea tare. Asta înseamnă capacitate de efort.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: urc pe un obstacol înalt fără saltea și fără profesor. A doua: urcăm doi copii deodată pe ladă și ne împingem.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: înfășor frânghia pe mână, ca să o țin mai bine. Dacă echipa trage brusc, frânghia îmi strânge mâna. A patra: dau drumul frânghiei dintr-odată, iar colegii mei cad pe spate.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrei să te oprești din tras la Ancorăm corabia. Ce faci?', var: ['anunț și las frânghia jos încet', 'dau drumul brusc', 'o înfășor pe mână și mă așez'], corect: 'anunț și las frânghia jos încet', bine: 'Bravo! Colegii știu ce urmează și nimeni nu cade.', rau: 'Dacă dăm drumul brusc, colegii cad pe spate. Anunțăm și lăsăm frânghia jos încet.' } },
  { c: 'B', poza: 'arata', t: 'A cincea: alerg cu targa, ca să câștigăm. Pacientul cade și pierdem punctul. A șasea: cobor de pe ladă cu capul înainte. Coborâm mereu cu picioarele întâi.', s: { obiecte: cu(GRESELI, ['x5', 'x6'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care e greșeala cea mai periculoasă la ladă?', var: ['coborârea cu capul înainte', 'urcarea cu mâinile întâi', 'așteptarea la linie'], corect: 'coborârea cu capul înainte', bine: 'Corect! Picioarele întâi, mereu.', rau: 'Urcarea cu mâinile întâi și așteptarea la linie sunt corecte. Periculoasă e coborârea cu capul înainte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să calculăm cât durează circuitul. Sunt patru stații. La fiecare stație lucrăm trei minute, iar între stații avem câte un minut pentru schimbare și apă. După ultima stație nu mai e nevoie de schimbare.', s: { obiecte: CIRCUIT, creta: ['4 stații × 3 minute', '3 schimbări × 1 minut'], cretaY: 330 } },
  { c: 'B', q: { text: 'Cât durează tot circuitul?', rostit: 'Patru stații a câte trei minute și trei schimbări a câte un minut. Cât durează tot circuitul?', var: ['15 minute', '12 minute', '16 minute'], corect: '15 minute', bine: 'Corect! Douăsprezece minute de lucru și trei de schimbare fac cincisprezece minute.', rau: 'Patru ori trei fac douăsprezece minute de lucru. Trei schimbări adaugă trei minute. În total, cincisprezece minute.' } },
  { c: 'B', poza: 'arata', t: 'Și o lecție pentru viața reală. Targa din joc e doar un exercițiu. Dacă un coleg chiar se lovește, nu îl ridicăm și nu îl mutăm noi. Rămâne pe loc, cineva stă lângă el, iar altcineva cheamă repede un adult.', s: { obiecte: [ob('adult', '🧑‍🏫', 'chemăm un adult', 200, 170, 90), ob('coleg', '🤝', 'cineva rămâne lângă el', 424, 170, 90)], creta: [] } },
  { c: 'B', q: { text: 'În curte, un coleg cade și nu se poate ridica. Ce faceți?', var: ['unul rămâne cu el, altul cheamă un adult', 'îl ducem noi pe targă', 'îl tragem de mâini să se ridice'], corect: 'unul rămâne cu el, altul cheamă un adult', bine: 'Corect! Un adult știe ce trebuie făcut. Noi nu mutăm colegul lovit.', rau: 'Dacă îl mutăm noi, îl putem răni mai tare. Unul rămâne cu el, iar altul cheamă repede un adult.' } },
  { c: 'C', poza: 'bucuros', t: 'Iar în excursie, când urcăm pe o pantă, ne ajutăm cu mâinile, ca la ladă, și coborâm încet, cu pași mici!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum parcurgem un traseu aplicativ, puternic și în siguranță.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Trasee aplicative cu escaladare', randuri: ['Un copil la obstacol, saltea dedesubt, profesorul aproape', 'Escaladăm: mâinile, genunchiul, piciorul', 'Coborâm cu picioarele întâi', 'Tracțiune: corpul înapoi; împingere: corpul înainte', 'Frânghia: cu mâinile, neînfășurată, lăsată încet', 'Targa: la comandă, în pas; în realitate chemăm un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Escaladăm cu mâinile întâi, apoi genunchiul și piciorul, și coborâm cu picioarele întâi. La tracțiune corpul e lăsat înapoi, la împingere aplecat înainte. Frânghia nu se înfășoară, iar targa se ridică toți deodată, la comandă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când împingi o saltea departe de tine faci...', null, 'împingere', ['tracțiune', 'escaladare']),
    b('Frânghia o ținem...', null, 'cu ambele mâini, neînfășurată', ['legată de mână', 'cu dinții']),
    b('De pe ladă coborâm cu...', null, 'picioarele întâi', ['capul înainte', 'spatele pe saltea']),
    // mediu
    e('La împingere, corpul este...', null, 'aplecat înainte', ['lăsat înapoi', 'culcat'], 'La împingere ne aplecăm înainte, cu brațele întinse, și împingem din picioare.'),
    e('La scara fixă, câte puncte de sprijin rămân când mutăm o mână?', null, 'trei', ['unul', 'două'], 'Avem patru puncte de sprijin. Mutăm unul, iar celelalte trei ne țin.'),
    e('Un coleg chiar s-a lovit și nu se poate ridica. Ce faci?', null, 'chem un adult', ['îl duc pe targă', 'îl ridic singur'], 'Nu mutăm colegul lovit. Cineva rămâne lângă el, iar altcineva cheamă un adult.'),
    // de gândire
    e('Circuit: 5 stații × 2 minute. Câte minute de lucru?', 'Un circuit are cinci stații, a câte două minute fiecare. Câte minute de lucru sunt?', 10, [7, 12], 'Cinci ori două fac zece minute.'),
    e('28 de copii în 4 grupe egale. Câți copii are o grupă?', 'Douăzeci și opt de copii se împart în patru grupe egale. Câți copii are o grupă?', 7, [6, 8], 'Douăzeci și opt împărțit la patru fac șapte copii.'),
    e('Patru salvatori, o targă. Cine dă comanda „ridicăm”?', 'Patru salvatori duc o targă. Cine dă comanda: ridicăm?', 'șeful echipei, ales dinainte', ['oricine, oricând', 'nimeni'], 'Echipa alege dinainte un șef care dă comenzile, ca toți să se miște deodată.'),
  ];
}

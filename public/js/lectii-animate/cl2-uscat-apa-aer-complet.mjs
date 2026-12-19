// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Pământul – uscat, apă și aer. Culorile de pe
// glob și de pe hartă; planeta albastră (apa: cam trei părți din patru); uscatul: continentele (Asia, cel mai mare;
// România în Europa) și insulele (Groenlanda, cea mai mare insulă); apa: oceanele (Pacificul, cel mai mare) și mările,
// sărate; apa dulce din izvoare, râuri, lacuri, din pământ și din gheață; cele o sută de pahare (nouăzeci și șapte sărate,
// trei dulci, două dintre ele înghețate); nu risipim apa; atmosfera: aerul pe care îl respirăm, ne apără și păstrează
// căldura, norii, stelele căzătoare; experimentul cu paharul răsturnat (aerul ocupă loc); capcanele (gheața ghețarilor e
// apă dulce, apa de mare nu potolește setea, aerul și apa se pot murdări). Varianta De bază: cl2-uscat-apa-aer. Profesor: Labo.
import { FINAL, rand, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-uscat-apa-aer-complet', baza: 'cl2-uscat-apa-aer', titlu: 'Pământul: uscat, apă și aer', icon: '🌍', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-uscat-apa-aer'] };
export const CAPITOLE = ['Pornim', 'Uscatul', 'Apa', 'Aerul', 'Capcane', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 80, alt = {}) => ({ k, e, l, x, y, m, ...alt });

const parte = (k, w, x, bg) => ({ k, w, box: true, m: 26, x, y: 150, bg });
const PARTI = [parte('a1', 'apă', 140, '#93c5fd'), parte('a2', 'apă', 255, '#93c5fd'), parte('a3', 'apă', 370, '#93c5fd'), parte('u1', 'uscat', 485, '#bbf7d0')];
// paharul răsturnat în apă, cu șervețelul lipit pe fund
const PAHAR = [
  et('ap', 'apă', 312, 250, '#93c5fd', 30),
  ob('ph', '🥛', 'paharul', 312, 150, 110),
  et('sv', 'șervețel pe fund', 500, 110, '#fef9c3'),
  et('gj', 'gura paharului în jos', 500, 190, '#fef9c3'),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi facem pe larg ocolul Pământului. Aflăm ce acoperă fața lui și ce îl înconjoară: uscatul, apa și aerul.', s: { obiecte: [ob('glob', '🌍', 'Pământul', 312, 160, 160)] } },
  { c: 'C', poza: 'gandeste', t: 'În pozele din spațiu, Pământul e albastru, cu pete verzi și maro, și cu vârtejuri albe.' },
  { c: 'B', poza: 'arata', t: 'Ai văzut bine! Albastrul este apa. Verdele și maroul sunt uscatul. Vârtejurile albe sunt norii din aer. Și pe glob sau pe hartă, apa se colorează tot cu albastru.', s: { obiecte: [ob('glob', '🌍', '', 160, 170, 140), et('c1', 'albastru: apa', 440, 90, '#93c5fd'), et('c2', 'verde, maro: uscatul', 440, 170, '#bbf7d0'), et('c3', 'alb: norii', 440, 250, '#f1f5f9')] } },
  { c: 'B', poza: 'arata', t: 'Dacă împărțim fața Pământului în patru părți egale, cam trei părți sunt apă și doar una este uscat. De aceea, Pământul mai este numit planeta albastră.', s: { obiecte: PARTI, creta: ['apa: cam 3 părți din 4', 'uscatul: cam 1 parte din 4'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte părți din patru sunt acoperite cu apă?', var: ['cam trei', 'cam una', 'toate patru'], corect: 'cam trei', bine: 'Bravo! Apa acoperă cam trei sferturi din Pământ.', rau: 'Din patru părți, cam trei sunt apă. Uscatul e doar cam un sfert.' } },

  // Uscatul
  { cap: 1, c: 'B', poza: 'arata', t: 'Uscatul este format din bucăți foarte mari, numite continente. Ele sunt Europa, Asia, Africa, America de Nord, America de Sud, Australia și Antarctica.', s: { obiecte: [...randCuv([['e1', 'Europa'], ['e2', 'Asia'], ['e3', 'Africa']], 90, { m: 24, bg: '#bbf7d0' }), ...randCuv([['e4', 'America de Nord'], ['e5', 'America de Sud']], 170, { m: 24, bg: '#bbf7d0' }), ...randCuv([['e6', 'Australia'], ['e7', 'Antarctica']], 250, { m: 24, bg: '#bbf7d0' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cel mai mare continent este Asia. Țara noastră, România, se află pe continentul Europa, pe malul Mării Negre.', s: { obiecte: [et('e2', 'Asia: cel mai mare', 170, 120, '#fde68a', 26), et('e1', 'Europa', 450, 120, '#bbf7d0', 26), et('ro', 'România', 450, 210, '#fde68a', 26)], creta: [] } },
  { c: 'B', q: { text: 'Care este cel mai mare continent?', var: ['Asia', 'Europa', 'Australia'], corect: 'Asia', bine: 'Corect! Asia este cel mai mare continent.', rau: 'Cel mai mare continent este Asia. Noi trăim în Europa.' } },
  { c: 'B', poza: 'arata', t: 'Pe lângă continente există și bucăți mai mici de uscat, cu apă de jur împrejur. Ele se numesc insule. Cea mai mare insulă de pe Pământ este Groenlanda.', s: { obiecte: [ob('in', '🏝️', 'insula', 312, 140, 130)], creta: ['insula = uscat cu apă de jur împrejur'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Pe uscat sunt munți, dealuri și câmpii. Aici cresc pădurile și pășunile, iar oamenii își fac case, drumuri și ogoare.', s: { obiecte: rand([['u1', '🏔️', 'munți'], ['u2', '🌳', 'păduri'], ['u3', '🏘️', 'sate și orașe']], 150, { m: 90 }), creta: [] } },
  { c: 'B', q: { text: 'Cum se numește o bucată mică de uscat, cu apă de jur împrejur?', var: ['insulă', 'continent', 'munte'], corect: 'insulă', bine: 'Bravo! Groenlanda este cea mai mare insulă.', rau: 'Bucata mai mică de uscat, cu apă de jur împrejur, se numește insulă. Continentele sunt foarte mari.' } },

  // Apa
  { cap: 2, c: 'B', poza: 'arata', t: 'Cele mai mari ape de pe Pământ sunt oceanele. Cel mai mare este Oceanul Pacific. Mările sunt mai mici și sunt legate de oceane. Apa oceanelor și a mărilor este sărată.', s: { obiecte: rand([['o1', '🌊', 'oceane și mări'], ['o2', '🧂', 'apă sărată']], 150, { m: 100 }), creta: ['Oceanul Pacific: cel mai mare'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Apa dulce se află în izvoare, în râuri, în cele mai multe lacuri, sub pământ și în gheața de pe munți și de la poli. Pe aceasta o bem, după ce este curățată.', s: { obiecte: rand([['d1', '⛲', 'izvoare'], ['d2', '🏞️', 'râuri, lacuri'], ['d3', '🧊', 'gheață']], 150, { m: 90 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă toată apa de pe Pământ ar încăpea în o sută de pahare, nouăzeci și șapte ar avea apă sărată. Doar trei pahare ar avea apă dulce, iar în două dintre ele apa ar fi înghețată.', s: { obiecte: [ob('ps', '🌊', '97 pahare: apă sărată', 170, 140, 100), ob('pd', '🧊🧊💧', '3 pahare: apă dulce', 450, 140, 60)], creta: ['97 + 3 = 100'], cretaY: 300 } },
  { c: 'B', q: { text: 'Din o sută de pahare, câte ar avea apă dulce?', var: [3, 97, 50], corect: 3, bine: 'Corect! Doar trei pahare. Apa dulce este foarte puțină.', rau: 'Nouăzeci și șapte de pahare ar fi cu apă sărată. Doar trei ar avea apă dulce.' } },
  { c: 'B', poza: 'arata', t: 'De aceea nu risipim apa dulce. Închidem robinetul cât ne spălăm pe dinți și facem un duș scurt în loc de baie.', s: { obiecte: rand([['r1', '🚰', 'închidem robinetul'], ['r2', '🚿', 'duș scurt']], 150, { m: 100 }), creta: [] } },

  // Aerul
  { cap: 3, c: 'B', poza: 'arata', t: 'În jurul Pământului se află un strat de aer, ca o pătură nevăzută. Acest strat de aer se numește atmosferă.', s: { obiecte: [{ k: 'atm', w: '◯', x: 312, y: 170, m: 300, c: '#bae6fd' }, ob('glob', '🌍', '', 312, 170, 150), et('atme', 'atmosfera', 520, 60, '#bae6fd')] } },
  { c: 'B', poza: 'arata', t: 'Atmosfera ne dă aerul pe care îl respirăm. Ne apără de razele prea puternice ale Soarelui și păstrează căldura, ca o pătură. Fără ea, ziua ar fi foarte cald, iar noaptea foarte frig.', s: { obiecte: rand([['f1', '🫁', 'respirăm'], ['f2', '☀️', 'ne apără'], ['f3', '🌡️', 'păstrează căldura']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Tot în atmosferă se formează norii, din picături foarte mici de apă. Știai că stelele căzătoare nu sunt stele? Sunt pietricele din spațiu, care se încing și ard în atmosferă.', s: { obiecte: rand([['n1', '☁️', 'norii'], ['n2', '🌠', 'stelele căzătoare']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce sunt stelele căzătoare?', var: ['pietricele care ard', 'stele adevărate', 'avioane'], corect: 'pietricele care ard', bine: 'Bravo! Pietricelele din spațiu ard în atmosferă, iar noi vedem o dâră de lumină.', rau: 'Stelele căzătoare sunt pietricele din spațiu care ard în atmosferă.' } },
  { c: 'B', poza: 'arata', t: 'Aerul nu se vede, dar ocupă loc. Facem un experiment. Lipim un șervețel uscat pe fundul unui pahar și băgăm paharul drept în apă, cu gura în jos.', s: { obiecte: PAHAR } },
  { c: 'C', poza: 'gandeste', t: 'Cred că șervețelul se udă, pentru că paharul e în apă.' },
  { c: 'B', poza: 'arata', t: 'E bine că ai încercat! Dar șervețelul rămâne uscat. Paharul nu era gol: era plin cu aer. Aerul a ocupat locul și nu a lăsat apa să intre.', s: { obiecte: [...PAHAR, et('ae', 'aerul ocupă loc', 140, 110, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'De ce rămâne uscat șervețelul?', var: ['aerul ocupă loc', 'apa e rece', 'paharul e mic'], corect: 'aerul ocupă loc', bine: 'Corect! Aerul din pahar nu lasă apa să urce până la șervețel.', rau: 'Paharul este plin cu aer. Aerul ocupă loc și nu lasă apa să intre.' } },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: gheața ghețarilor de la poli și de pe munți este apă dulce, nu sărată. Chiar și munții de gheață care plutesc pe mare sunt din apă dulce înghețată.', s: { obiecte: [ob('gh', '🧊', 'apă dulce înghețată', 312, 150, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa de mare nu potolește setea. Sarea din ea ne face și mai însetați. Când mergem cu barca pe mare, luăm cu noi apă dulce.', s: { obiecte: [ob('mr', '🌊', 'apa de mare', 190, 150, 100, { tai: true }), ob('st', '🧴', 'apă dulce, de acasă', 434, 150, 100)] } },
  { c: 'B', q: { text: 'Ce bem când suntem cu barca pe mare?', var: ['apă dulce', 'apă de mare', 'apă sărată'], corect: 'apă dulce', bine: 'Bravo! Apa dulce o aducem de acasă, pentru că apa mării este sărată.', rau: 'Apa de mare e sărată și ne face mai însetați. Bem apă dulce, adusă de acasă.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aerul și apa par fără sfârșit, dar se pot murdări. Fumul de la mașini și de la fabrici murdărește aerul. Gunoiul aruncat murdărește râurile și mările. Le ocrotim, pentru că toate viețuitoarele au nevoie de ele.', s: { obiecte: rand([['m1', '🏭', 'fumul'], ['m2', '🗑️', 'gunoiul'], ['m3', '🐟', 'viețuitoarele']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pe uscat trăim, apa dulce o bem, iar aerul din atmosferă îl respirăm.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: fața Pământului este acoperită de apă și de uscat, iar în jurul lui se află atmosfera.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Pământul: uscat, apă, aer', randuri: ['Apa acoperă cam trei sferturi din Pământ.', 'Uscatul: continente și insule; România e în Europa.', 'Oceanele și mările au apă sărată; apa dulce e puțină.', 'Atmosfera: aerul care ne înconjoară și ne apără.', 'Aerul nu se vede, dar ocupă loc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pământul are mai multă apă decât uscat. Uscatul are continente și insule, iar aerul din jurul Pământului se numește atmosferă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce acoperă mai mult din fața Pământului?', null, 'apa', ['uscatul']),
    b('Pe ce continent se află România?', null, 'Europa', ['Asia', 'Africa']),
    b('Cum se numește stratul de aer din jurul Pământului?', null, 'atmosfera', ['oceanul', 'continentul']),
    // mediu
    e('Care este cel mai mare ocean?', null, 'Oceanul Pacific', ['Oceanul Atlantic', 'Marea Neagră'], 'Cel mai mare ocean este Oceanul Pacific.'),
    e('Ce este o insulă?', null, 'uscat înconjurat de apă', ['apă înconjurată de uscat', 'un munte înalt'], 'Insula este o bucată de uscat cu apă de jur împrejur.'),
    e('Unde se află cea mai multă apă dulce?', null, 'în gheață', ['în mări', 'în oceane'], 'Din trei pahare cu apă dulce, două sunt gheață.'),
    // de gândire
    e('Din 100 de pahare cu apă, 97 au apă sărată. Câte au apă dulce?', 'Din o sută de pahare cu apă, nouăzeci și șapte au apă sărată. Câte au apă dulce?', 3, [7, 13], 'O sută minus nouăzeci și șapte. Numără de la nouăzeci și șapte până la o sută.'),
    e('Paharul răsturnat în apă: de ce nu intră apa în el?', null, 'e plin cu aer', ['e prea mic', 'apa e grea'], 'Aerul nu se vede, dar ocupă loc și nu lasă apa să intre.'),
  ];
}

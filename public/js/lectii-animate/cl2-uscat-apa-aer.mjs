// Matematică și explorarea mediului, clasa a II-a: Pământul – uscat (continente), apă (cam trei sferturi, sărată și dulce) și atmosferă (aerul). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-uscat-apa-aer', titlu: 'Pământul: uscat, apă și aer', icon: '🌍', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-uscat-apa-aer'] };
export const CAPITOLE = ['Pornim', 'Uscatul', 'Apa', 'Aerul', 'Regula'];

const parte = (k, w, x, bg) => ({ k, w, box: true, m: 26, x, y: 170, bg });
const PARTI = [parte('a1', 'apă', 140, '#93c5fd'), parte('a2', 'apă', 255, '#93c5fd'), parte('a3', 'apă', 370, '#93c5fd'), parte('u1', 'uscat', 485, '#bbf7d0')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi privim Pământul de sus, ca un astronaut, și aflăm ce acoperă fața lui: uscatul, apa și aerul.', s: { obiecte: [{ k: 'glob', e: '🌍', l: 'Pământul', x: 312, y: 160, m: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'În pozele din spațiu, Pământul pare albastru. De ce?' },
  { c: 'B', poza: 'arata', t: 'Pentru că cea mai mare parte a lui e acoperită cu apă. Dacă împărțim fața Pământului în patru părți egale, cam trei părți sunt apă și doar una e uscat.', s: { obiecte: PARTI, creta: ['apa: cam 3 părți din 4', 'uscatul: cam 1 parte din 4'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce acoperă mai mult din fața Pământului?', var: ['apa', 'uscatul'], corect: 'apa', bine: 'Bravo! Apa acoperă cam trei sferturi din Pământ.', rau: 'Apa acoperă cam trei sferturi din Pământ, iar uscatul doar un sfert.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uscatul este partea pe care putem merge. Bucățile foarte mari de uscat se numesc continente. Țara noastră, România, se află pe continentul Europa.', s: { obiecte: [{ k: 'glob', e: '🌍', x: 200, y: 160, m: 140 }, { k: 'eu', w: 'Europa', box: true, m: 26, x: 450, y: 120, bg: '#bbf7d0' }, { k: 'ro', w: 'România', box: true, m: 26, x: 450, y: 210, bg: '#fde68a' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe uscat sunt munți, dealuri și câmpii. Aici cresc pădurile și pășunile, iar oamenii își construiesc satele și orașele.', s: { obiecte: rand([['u1', '🏔️', 'munți'], ['u2', '🌳', 'păduri'], ['u3', '🏘️', 'sate și orașe']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum se numesc bucățile foarte mari de uscat?', var: ['continente', 'oceane', 'nori'], corect: 'continente', bine: 'Corect! Noi trăim pe continentul Europa.', rau: 'Bucățile mari de uscat se numesc continente. Europa este un continent.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cea mai multă apă de pe Pământ se află în oceane și mări, și este sărată. Nu o putem bea.', s: { obiecte: rand([['o1', '🌊', 'oceane'], ['o2', '🧂', 'apă sărată']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Apa dulce se află în râuri, lacuri, izvoare și în gheața de pe munți și de la poli. Ea este puțină, așa că nu o risipim: închidem robinetul cât ne spălăm pe dinți.', s: { obiecte: rand([['d1', '🏞️', 'râuri, lacuri'], ['d2', '🧊', 'gheață'], ['d3', '🚰', 'nu risipim']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum este apa din oceane și mări?', var: ['sărată', 'dulce'], corect: 'sărată', bine: 'Bravo! Apa mărilor și a oceanelor este sărată.', rau: 'Apa din oceane și mări este sărată. Apa dulce e în râuri, lacuri și izvoare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În jurul Pământului se află un strat de aer, ca o pătură nevăzută. Acest strat de aer se numește atmosferă.', s: { obiecte: [{ k: 'atm', w: '◯', x: 312, y: 170, m: 300, c: '#bae6fd' }, { k: 'glob', e: '🌍', x: 312, y: 170, m: 150 }, { k: 'et', w: 'atmosfera', box: true, m: 22, x: 520, y: 60, bg: '#bae6fd' }] } },
  { c: 'B', poza: 'arata', t: 'Atmosfera ne dă aerul pe care îl respirăm. Ne apără de razele prea puternice ale Soarelui și păstrează căldura. Tot în ea se formează norii și ploaia.', s: { obiecte: rand([['r1', '🫁', 'respirăm'], ['r2', '☀️', 'ne apără'], ['r3', '🌧️', 'nori, ploaie']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Aerul nu se vede, dar îl simțim când bate vântul. Un balon umflat este plin cu aer.', s: { obiecte: rand([['v1', '🌬️', 'vântul'], ['v2', '🎈', 'balonul']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum se numește stratul de aer din jurul Pământului?', var: ['atmosferă', 'ocean', 'continent'], corect: 'atmosferă', bine: 'Corect! Atmosfera este aerul din jurul Pământului.', rau: 'Aerul din jurul Pământului se numește atmosferă.' } },
  { c: 'B', q: { text: 'Unde găsim apă dulce?', var: ['în râuri și lacuri', 'în ocean', 'în mare'], corect: 'în râuri și lacuri', bine: 'Bravo! Râurile, lacurile și izvoarele au apă dulce.', rau: 'Apa dulce este în râuri, lacuri, izvoare și în gheață.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pământul are uscat, apă și aer, iar noi avem nevoie de toate trei.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fața Pământului este acoperită de apă și de uscat, iar în jurul lui se află atmosfera.', s: { obiecte: [], card: { titlu: '⭐ Pământul', randuri: ['Apa acoperă cam trei sferturi din Pământ.', 'Uscatul: continentele; România e în Europa.', 'Atmosfera: aerul din jurul Pământului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Pământul are mai multă apă decât uscat, iar aerul din jurul lui se numește atmosferă.' });
  return [
    e('Ce este mai mult pe Pământ?', 'apa', ['uscatul']),
    e('Cât din Pământ acoperă apa?', 'cam trei sferturi', ['cam un sfert', 'aproape nimic']),
    e('Pe ce continent se află România?', 'Europa', ['Africa', 'America']),
    e('Ce fel de apă este în mare?', 'sărată', ['dulce']),
    e('Ce este atmosfera?', 'aerul din jurul Pământului', ['apa din ocean', 'un munte înalt']),
    e('Cum simțim aerul, deși nu-l vedem?', 'când bate vântul', ['când e întuneric', 'când dormim']),
  ];
}

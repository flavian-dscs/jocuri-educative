// Matematică, clasa a IV-a: Unități de lungime – transformări. Scara unităților (km, hm, dam, m, dm, cm, mm): coborâm o treaptă
// și înmulțim cu 10, urcăm o treaptă și împărțim la 10 (două trepte: 100, trei trepte: 1 000); transformări doar cu numere
// naturale, din mare în mic și din mic în mare; lungimi cu două unități (3 m 40 cm); o problemă cu scădere; instrumentele. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-lungime-transformari', titlu: 'Unități de lungime: transformări', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-lungime-transformari'] };
export const CAPITOLE = ['Pornim', 'Scara unităților', 'Din mare în mic', 'Din mic în mare', 'Regula'];

const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
// scara în trepte, de sus-stânga (km) până jos-dreapta (mm); `sag`: 'jos' (× 10 la fiecare treaptă) sau 'ambele' (și : 10)
const scara = (lum = '', sag = '') => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 70 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) {
    o.push({ k: `j${i}`, w: '× 10', m: 15, c: '#bbf7d0', x: X(i) + 26, y: 70 + i * 40 + 42 });
    if (sag === 'ambele') o.push({ k: `s${i}`, w: ': 10', m: 15, c: '#bfdbfe', x: X(i) + 58, y: 70 + i * 40 - 2 });
  }
  if (sag === 'ambele') o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 40, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 90, '#bfdbfe', 20));
  return o;
};
// aceeași scară, întinsă pe un rând, sus pe tablă; `lum` = treptele drumului nostru
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
// operația scrisă sub drumul dintre două unități
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Familia metrului o cunoști din clasa a treia. Azi învățăm să scriem o lungime într-o altă unitate de măsură, adică să facem transformări.' },
  { c: 'C', poza: 'gandeste', t: 'Bunicul spune că până la pădure sunt doi kilometri. Câți metri înseamnă asta?', s: { obiecte: [{ k: 'casa', e: '🏡', m: 90, x: 130, y: 140 }, { k: 'drum', e: '🚶', m: 60, x: 312, y: 150 }, { k: 'padure', e: '🌲', m: 90, x: 494, y: 140 }, et('intr', '2 km = ? m', 312, 270, '#fde68a', 36)] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm, folosim scara unităților de lungime. Sus stă kilometrul, cel mai mare. Jos stă milimetrul, cel mai mic. Metrul, unitatea principală, stă la mijloc.', s: { obiecte: scara('m') } },

  // Scara unităților
  { cap: 1, c: 'B', poza: 'arata', t: 'Între două trepte vecine, unitatea de sus este de zece ori mai mare decât cea de jos. Un kilometru are zece hectometri, un metru are zece decimetri, iar un centimetru are zece milimetri.', s: { obiecte: scara('', 'jos') } },
  { c: 'B', poza: 'arata', t: 'De aici vine regula scării. Când coborâm o treaptă, înmulțim cu zece. Când urcăm o treaptă, împărțim la zece.', s: { obiecte: scara('', 'ambele') } },
  { c: 'B', poza: 'arata', t: 'Dacă trecem peste două trepte, înmulțim de două ori cu zece, adică cu o sută. Peste trei trepte, înmulțim cu o mie. La urcare, împărțim la fel.', s: { obiecte: rand7(), creta: ['1 treaptă: × 10', '2 trepte: × 100', '3 trepte: × 1 000'], cretaY: 130 } },
  { c: 'B', q: { text: 'Cu cât înmulțim când trecem din metri în centimetri?', var: [100, 10, 1000], corect: 100, bine: 'Corect! De la metru coborâm la decimetru, apoi la centimetru: două trepte. Zece ori zece fac o sută.', rau: 'Numără treptele: metru, decimetru, centimetru. Sunt două trepte, deci înmulțim cu o sută.' }, s: { obiecte: rand7('m dm cm'), creta: [] } },

  // Din mare în mic
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum rezolvăm întrebarea bunicului. De la kilometri la metri coborâm trei trepte: hectometri, decametri, metri. Trei trepte înseamnă că înmulțim cu o mie.', s: { obiecte: [...rand7('km hm dam m'), op('× 1 000', 'km', 'm')], creta: ['2 km = ? m'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Doi ori o mie fac două mii. Până la pădure sunt două mii de metri!', s: { creta: ['2 km = ? m', '2 × 1 000 = 2 000', '!2 km = 2 000 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: câți centimetri au șapte metri? Coborâm două trepte, de la metri la centimetri, deci înmulțim cu o sută. Șapte metri au șapte sute de centimetri.', s: { obiecte: [...rand7('m dm cm'), op('× 100', 'm', 'cm')], creta: ['7 m = ? cm', '7 × 100 = 700', '!7 m = 700 cm'], cretaY: 150 } },
  { c: 'B', q: { text: '4 m = ? dm', rostit: 'Câți decimetri au patru metri?', var: [40, 400, 4], corect: 40, bine: 'Bravo! De la metri la decimetri coborâm o singură treaptă, deci înmulțim cu zece: patruzeci de decimetri.', rau: 'De la metru la decimetru este o singură treaptă. Înmulțim cu zece: patru ori zece fac patruzeci de decimetri.' }, s: { obiecte: rand7('m dm'), creta: ['4 m = ? dm'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Uneori lungimea are două unități: trei metri și patruzeci de centimetri. Întâi transformăm metrii: trei metri au trei sute de centimetri. Apoi adăugăm cei patruzeci și obținem trei sute patruzeci de centimetri.', s: { obiecte: rand7('m cm'), creta: ['3 m 40 cm = ? cm', '3 m = 300 cm', '300 + 40 = 340', '!3 m 40 cm = 340 cm'], cretaY: 100 } },
  { c: 'B', q: { text: '5 km 200 m = ? m', rostit: 'Cinci kilometri și două sute de metri. Câți metri sunt în total?', var: ['5 200', '5 020', '520'], corect: '5 200', bine: 'Corect! Cinci kilometri au cinci mii de metri. Cu încă două sute, fac cinci mii două sute de metri.', rau: 'Cinci kilometri înseamnă cinci mii de metri. Adăugăm cei două sute de metri: cinci mii două sute.' }, s: { obiecte: rand7('km m'), creta: ['5 km 200 m = ? m'], cretaY: 150 } },

  // Din mic în mare
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum drumul invers: de la o unitate mică la una mare. Urcăm pe scară, deci împărțim. Șase sute de centimetri în metri: urcăm două trepte și împărțim la o sută. Obținem șase metri.', s: { obiecte: [...rand7('m dm cm'), op(': 100', 'm', 'cm')], creta: ['600 cm = ? m', '600 : 100 = 6', '!600 cm = 6 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel, opt mii de metri înseamnă opt kilometri. De la metri la kilometri urcăm trei trepte, deci împărțim la o mie.', s: { obiecte: [...rand7('km hm dam m'), op(': 1 000', 'km', 'm')], creta: ['8 000 m = ? km', '8 000 : 1 000 = 8', '!8 000 m = 8 km'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Am observat ceva! La unitatea mai mare, numărul a ieșit mai mic.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Metrul e mare, deci încape de puține ori într-o lungime. Centimetrul e mic, deci încape de multe ori. Verifică mereu: unitate mai mare, număr mai mic.', s: { obiecte: [et('v1', '6 m', 170, 140, '#bbf7d0', 44), et('v2', '600 cm', 454, 140, '#bfdbfe', 44), et('v3', 'unitate mare, număr mic', 170, 225, '#fff', 18), et('v4', 'unitate mică, număr mare', 454, 225, '#fff', 18), et('v5', 'aceeași lungime', 312, 310, '#fde68a', 24)], creta: [] } },
  { c: 'B', q: { text: '90 mm = ? cm', rostit: 'Câți centimetri sunt în nouăzeci de milimetri?', var: [9, 900, 90], corect: 9, bine: 'Bravo! De la milimetri la centimetri urcăm o treaptă și împărțim la zece: nouă centimetri.', rau: 'Centimetrul e mai mare decât milimetrul, deci urcăm o treaptă și împărțim la zece. Nouăzeci împărțit la zece fac nouă.' }, s: { obiecte: rand7('cm mm'), creta: ['90 mm = ? cm'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Transformările ne ajută să socotim. Mama are o panglică de doi metri și taie din ea șaptezeci de centimetri pentru un cadou. Nu putem scădea direct centimetri din metri, așa că transformăm întâi.', s: { obiecte: [{ k: 'pg', e: '🎀', m: 90, x: 312, y: 85 }], creta: ['2 m − 70 cm = ?', '2 m = 200 cm', '200 cm − 70 cm = ?'], cretaY: 170 } },
  { c: 'B', q: { text: 'Câți centimetri de panglică rămân?', var: ['130 cm', '68 cm', '270 cm'], corect: '130 cm', bine: 'Corect! Două sute minus șaptezeci egal o sută treizeci de centimetri, adică un metru și treizeci de centimetri.', rau: 'Doi metri înseamnă două sute de centimetri. Două sute minus șaptezeci egal o sută treizeci de centimetri.' } },
  { c: 'B', poza: 'arata', t: 'Și instrumentul de măsură ne arată ce unitate folosim. Rigla are centimetri și milimetri. Ruleta are metri și centimetri. Kilometrajul bicicletei sau al mașinii numără kilometri.', s: { obiecte: [{ k: 'i1', e: '📏', m: 80, x: 110, y: 150, l: 'rigla: cm, mm' }, { k: 'i2', e: '🧰', m: 80, x: 312, y: 150, l: 'ruleta: m, cm' }, { k: 'i3', e: '🚲', m: 80, x: 514, y: 150, l: 'kilometrajul: km' }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Spre o unitate mai mică cobor pe scară și înmulțesc. Spre o unitate mai mare urc și împart.', s: { obiecte: scara('', 'ambele') } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula scării.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Transformări de lungime', randuri: ['Coborâm o treaptă: înmulțim cu 10.', 'Urcăm o treaptă: împărțim la 10.', 'Un metru are 100 de centimetri.', 'Un kilometru are 1 000 de metri.', 'Unitate mai mare, număr mai mic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spre o unitate mai mică cobori pe scară și înmulțești cu zece la fiecare treaptă. Spre o unitate mai mare urci și împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('6 m = ? cm', 'Câți centimetri au șase metri?', 600, [60, 6000], 'De la metri la centimetri cobori două trepte: înmulțești cu o sută.'),
    e('3 km = ? m', 'Câți metri au trei kilometri?', '3 000', ['300', '30 000'], 'Un kilometru are o mie de metri.'),
    e('80 mm = ? cm', 'Câți centimetri sunt în optzeci de milimetri?', 8, [800, 80], 'Centimetrul e mai mare: urci o treaptă și împarți la zece.'),
    e('4 m 25 cm = ? cm', 'Câți centimetri au patru metri și douăzeci și cinci de centimetri?', '425', ['4 025', '452'], 'Patru metri au patru sute de centimetri. Adaugă cei douăzeci și cinci.'),
    e('7 000 m = ? km', 'Câți kilometri sunt în șapte mii de metri?', 7, [70, 700], 'De la metri la kilometri urci trei trepte: împarți la o mie.'),
    e('🚲 Un drum are 2 km. Am mers 800 m. Câți metri mai avem?', 'Un drum are doi kilometri. Am mers opt sute de metri. Câți metri mai avem de mers?', '1 200 m', ['798 m', '2 800 m'], 'Transformă întâi: doi kilometri înseamnă două mii de metri. Apoi scade.'),
  ];
}

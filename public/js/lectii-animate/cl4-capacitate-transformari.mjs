// Matematică, clasa a IV-a: Unități pentru volumul lichidelor – transformări. Scara litrului (kl, hl, dal, l, dl, cl, ml): coborâm
// o treaptă și înmulțim cu 10, urcăm o treaptă și împărțim la 10 (două trepte: 100, trei trepte: 1 000); transformări doar cu
// numere naturale, în ambele sensuri; cantități cu două unități (1 l 250 ml); compararea capacităților unor vase; probleme cu
// sticle, pahare și găleți. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-capacitate-transformari', titlu: 'Unități pentru volumul lichidelor: transformări', icon: '🥛', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volum-transformari'] };
export const CAPITOLE = ['Pornim', 'Scara litrului', 'Din mare în mic', 'Din mic în mare', 'Regula'];

const UN = ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
// scara în trepte, de sus-stânga (kl) până jos-dreapta (ml); `sag`: 'jos' (× 10 la fiecare treaptă) sau 'ambele' (și : 10)
const scara = (lum = '', sag = '') => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 70 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) {
    o.push({ k: `j${i}`, w: '× 10', m: 16, c: '#bbf7d0', x: X(i) + 26, y: 70 + i * 40 + 42 });
    if (sag === 'ambele') o.push({ k: `s${i}`, w: ': 10', m: 16, c: '#bfdbfe', x: X(i) + 58, y: 70 + i * 40 - 2 });
  }
  if (sag === 'ambele') o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 40, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 90, '#bfdbfe', 20));
  return o;
};
// aceeași scară, pe un rând, sus pe tablă; `lum` = treptele drumului nostru
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);
// zece pahare, pe două rânduri de câte cinci
const pahare = Array.from({ length: 10 }, (_, i) => ({ k: `p${i}`, e: '🥤', m: 50, x: 190 + (i % 5) * 61, y: i < 5 ? 75 : 145 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Familia litrului o cunoști din clasa a treia. Azi învățăm să trecem dintr-o unitate de volum în alta, adică să facem transformări.' },
  { c: 'C', poza: 'gandeste', t: 'Am o sticlă cu doi litri de suc și pahare de câte doi decilitri. Câte pahare pot umple?', s: { obiecte: [{ k: 'sticla', e: '🧃', m: 100, x: 170, y: 140, l: '2 l' }, { k: 'pahar', e: '🥤', m: 80, x: 454, y: 150, l: '2 dl' }] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm, scriem totul în aceeași unitate. Ne ajută scara unităților de volum. Sus stă kilolitrul, jos stă mililitrul, iar litrul, unitatea principală, stă la mijloc.', s: { obiecte: scara('l') } },

  // Scara litrului
  { cap: 1, c: 'B', poza: 'arata', t: 'Scara litrului seamănă cu scara metrului. Între două trepte vecine, unitatea de sus este de zece ori mai mare. Un litru are zece decilitri, un decilitru are zece centilitri, iar un centilitru are zece mililitri.', s: { obiecte: scara('', 'jos') } },
  { c: 'B', poza: 'arata', t: 'Regula e aceeași ca la lungimi: când coborâm o treaptă, înmulțim cu zece, iar când urcăm o treaptă, împărțim la zece. Peste două trepte folosim o sută, iar peste trei trepte, o mie.', s: { obiecte: scara('', 'ambele') } },
  { c: 'B', q: { text: 'Câți mililitri are un litru?', var: [1000, 100, 10], corect: 1000, bine: 'Corect! De la litru la mililitru coborâm trei trepte: decilitru, centilitru, mililitru. Trei trepte înseamnă o mie.', rau: 'Numără treptele de la litru: decilitru, centilitru, mililitru. Sunt trei, deci un litru are o mie de mililitri.' }, s: { obiecte: rand7('l dl cl ml') } },
  { c: 'B', poza: 'arata', t: 'Ține minte și multiplii. Un decalitru are zece litri, un hectolitru are o sută de litri, iar un kilolitru are o mie de litri.', s: { obiecte: rand7('kl hl dal l'), creta: ['1 dal = 10 l', '1 hl = 100 l', '1 kl = 1 000 l'], cretaY: 130 } },

  // Din mare în mic
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum problema cu sucul. Doi litri în decilitri: coborâm o singură treaptă, deci înmulțim cu zece. Doi litri au douăzeci de decilitri.', s: { obiecte: [...rand7('l dl'), op('× 10', 'l', 'dl')], creta: ['2 l = ? dl', '2 × 10 = 20', '!2 l = 20 dl'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Un pahar are doi decilitri. Douăzeci de decilitri împărțit la doi fac zece, deci umplem zece pahare!', s: { obiecte: pahare, creta: ['20 dl : 2 dl = 10'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Zece pahare! Ajung pentru toată familia și pentru prieteni.' },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: câți litri are un butoi de trei hectolitri? De la hectolitri la litri coborâm două trepte, deci înmulțim cu o sută. Butoiul are trei sute de litri.', s: { obiecte: [...rand7('hl dal l'), op('× 100', 'hl', 'l')], creta: ['3 hl = ? l', '3 × 100 = 300', '!3 hl = 300 l'], cretaY: 150 } },
  { c: 'B', q: { text: '5 l = ? ml', rostit: 'Câți mililitri au cinci litri?', var: ['5 000', '500', '50'], corect: '5 000', bine: 'Bravo! De la litri la mililitri coborâm trei trepte și înmulțim cu o mie: cinci mii de mililitri.', rau: 'Un litru are o mie de mililitri, deci cinci litri au cinci mii de mililitri.' }, s: { obiecte: rand7('l dl cl ml'), creta: ['5 l = ? ml'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și cantitățile scrise cu două unități se transformă ușor. Un litru și două sute cincizeci de mililitri: un litru are o mie de mililitri, iar cu încă două sute cincizeci fac o mie două sute cincizeci.', s: { obiecte: rand7('l ml'), creta: ['1 l 250 ml = ? ml', '1 l = 1 000 ml', '1 000 + 250 = 1 250', '1 l 250 ml = 1 250 ml'], cretaY: 100 } },
  { c: 'B', q: { text: '4 dal = ? l', rostit: 'Câți litri au patru decalitri?', var: [40, 400, 4], corect: 40, bine: 'Corect! Un decalitru are zece litri, deci patru decalitri au patruzeci de litri.', rau: 'De la decalitru la litru coborâm o singură treaptă și înmulțim cu zece. Patru ori zece fac patruzeci de litri.' }, s: { obiecte: rand7('dal l'), creta: ['4 dal = ? l'], cretaY: 150 } },

  // Din mic în mare
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum urcăm pe scară, deci împărțim. Șase mii de mililitri în litri: urcăm trei trepte și împărțim la o mie. Obținem șase litri.', s: { obiecte: [...rand7('l dl cl ml'), op(': 1 000', 'l', 'ml')], creta: ['6 000 ml = ? l', '6 000 : 1 000 = 6', '!6 000 ml = 6 l'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel urcăm de la litri spre multiplii lui. Două sute de litri înseamnă doi hectolitri, pentru că urcăm două trepte și împărțim la o sută.', s: { obiecte: [...rand7('hl dal l'), op(': 100', 'hl', 'l')], creta: ['200 l = ? hl', '200 : 100 = 2', '!200 l = 2 hl'], cretaY: 150 } },
  { c: 'B', q: { text: '70 dl = ? l', rostit: 'Câți litri sunt în șaptezeci de decilitri?', var: [7, 700, 70], corect: 7, bine: 'Bravo! Litrul e mai mare decât decilitrul, deci urcăm o treaptă și împărțim la zece: șapte litri.', rau: 'De la decilitri la litri urcăm o treaptă și împărțim la zece. Șaptezeci împărțit la zece fac șapte.' }, s: { obiecte: rand7('l dl'), creta: ['70 dl = ? l'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Transformările ne ajută să comparăm capacitățile vaselor. O cană are un litru, iar o carafă are doisprezece decilitri. Un litru înseamnă zece decilitri, iar zece e mai puțin decât doisprezece. Carafa este mai încăpătoare.', s: { obiecte: [{ k: 'cana', e: '☕', m: 80, x: 170, y: 90, l: 'cana: 1 l' }, { k: 'carafa', e: '🫖', m: 80, x: 454, y: 90, l: 'carafa: 12 dl' }], creta: ['1 l = 10 dl', '10 dl < 12 dl'], cretaY: 230 } },
  { c: 'B', q: { text: 'O găleată are 1 dal de apă. Câte sticle de 2 l umple?', rostit: 'O găleată are un decalitru de apă. Câte sticle de câte doi litri putem umple?', var: [5, 10, 20], corect: 5, bine: 'Corect! Un decalitru are zece litri. Zece împărțit la doi fac cinci sticle.', rau: 'Transformăm întâi: un decalitru înseamnă zece litri. Zece litri, în sticle de câte doi litri, ajung pentru cinci sticle.' }, s: { obiecte: [{ k: 'galeata', e: '🪣', m: 90, x: 170, y: 110, l: '1 dal' }, { k: 'sticla', e: '🧃', m: 80, x: 454, y: 110, l: '2 l' }], creta: ['1 dal = 10 l', '10 l : 2 l = ?'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Spre o unitate mai mică cobor și înmulțesc. Spre o unitate mai mare urc și împart. Unitate mai mare, număr mai mic!', s: { obiecte: scara('', 'ambele'), creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regula scării litrului.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Transformări de volum', randuri: ['Coborâm o treaptă: înmulțim cu 10.', 'Urcăm o treaptă: împărțim la 10.', 'Un litru are 1 000 de mililitri.', 'Un hectolitru are 100 de litri.', 'Comparăm vasele în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spre o unitate mai mică cobori pe scară și înmulțești cu zece la fiecare treaptă. Spre o unitate mai mare urci și împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('3 l = ? dl', 'Câți decilitri au trei litri?', 30, [300, 3], 'Un litru are zece decilitri.'),
    e('2 l = ? ml', 'Câți mililitri au doi litri?', '2 000', ['200', '20 000'], 'Un litru are o mie de mililitri.'),
    e('500 l = ? hl', 'Câți hectolitri sunt în cinci sute de litri?', 5, [50, 5000], 'Un hectolitru are o sută de litri: împarte la o sută.'),
    e('8 000 ml = ? l', 'Câți litri sunt în opt mii de mililitri?', 8, [80, 800], 'De la mililitri la litri urci trei trepte: împarți la o mie.'),
    e('1 l 300 ml = ? ml', 'Câți mililitri au un litru și trei sute de mililitri?', '1 300', ['1 030', '130'], 'Un litru are o mie de mililitri. Adaugă cei trei sute.'),
    e('🥛 Un vas are 3 l de lapte. Umplem căni de câte 2 dl. Câte căni?', 'Un vas are trei litri de lapte. Umplem căni de câte doi decilitri. Câte căni umplem?', 15, [6, 30], 'Transformă întâi litrii în decilitri, apoi împarte la doi.'),
  ];
}

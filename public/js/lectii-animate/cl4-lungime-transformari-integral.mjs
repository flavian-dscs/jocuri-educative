// Matematică, clasa a IV-a (varianta Integrală): Unități de măsură pentru lungime – transformări. Toată lecția de la școală,
// spusă concis. Ce știm deja: unitățile nestandard (palma, pasul) și de ce ne trebuie metrul; 1 m = 100 cm. Metrul (unitatea
// principală), submultiplii (dm, cm, mm) și multiplii (dam, hm, km), prescurtările, ce înseamnă deci, centi, mili, deca,
// hecto, kilo; scara unităților (de 10 ori la fiecare treaptă). Transformări în jos (înmulțim cu 10, 100, 1 000; tabelul
// unităților, zerourile) și în sus (împărțim; unitate mai mare, număr mai mic). Lungimi cu două unități, în ambele sensuri.
// Compararea lungimilor; operații cu unități (adunare, scădere, înmulțire, împărțire) și probleme. Instrumentele de măsură,
// măsurarea cu rigla de la zero, alegerea unității potrivite. Capcane (direcția greșită, zeroul uitat, decametru / decimetru)
// și proba prin drumul invers. Doar numere naturale. Profesor: Cifo.
// Variantele De bază și Completă: cl4-lungime-transformari(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-lungime-transformari-integral', baza: 'cl4-lungime-transformari', titlu: 'Unități de lungime: transformări', icon: '📏', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-lungime-transformari'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Metrul, multiplii și submultiplii', 'Transformăm în jos', 'Transformăm în sus', 'Lungimi cu două unități', 'Comparăm și calculăm', 'Instrumente de măsură', 'Capcane', 'Fișa lecției'];

const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const X = (i) => 60 + i * 84;
const culoare = (u, i, L) => (L.includes(u) ? '#fde68a' : i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fff');
const et = (k, w, x, y, bg = '#fff', m = 22) => ({ k, w, box: true, bg, m, x, y });
// scara în trepte, de sus-stânga (km) până jos-dreapta (mm); cu `sag`: × 10 la coborâre, : 10 la urcare
const scara = (lum = '', sag = '') => {
  const L = lum.split(' ');
  const o = UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 70 + i * 40, bg: culoare(u, i, L), lumina: L.includes(u) }));
  for (let i = 0; i < 6 && sag; i++) o.push({ k: `j${i}`, w: '× 10', m: 16, c: '#bbf7d0', x: X(i) + 26, y: 70 + i * 40 + 42 }, { k: `s${i}`, w: ': 10', m: 16, c: '#bfdbfe', x: X(i) + 58, y: 70 + i * 40 - 2 });
  if (sag) o.push(et('lj', '↓ în jos: înmulțim cu 10', 450, 40, '#bbf7d0', 20), et('ls', '↑ în sus: împărțim la 10', 450, 90, '#bfdbfe', 20));
  return o;
};
// scara pe un rând, sus pe tablă (și capul de tabel al tabelului unităților)
const rand7 = (lum = '') => UN.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 24, x: X(i), y: 45, bg: culoare(u, i, lum.split(' ')), lumina: lum.split(' ').includes(u) }));
const op = (w, de, la) => et('op', w, (X(UN.indexOf(de)) + X(UN.indexOf(la))) / 2, 98, '#fde68a', 22);
// tabelul unităților: cifre = 'm:2 dm:4 cm:5'; zerourile adăugate de noi se scriu cu * (galbene)
const tabel = (lum, cifre) => [...rand7(lum), ...cifre.split(' ').map((c) => {
  const [u, v] = c.split(':');
  const nou = v.endsWith('*');
  return { k: `c${u}`, w: v.replace('*', ''), box: true, m: 40, x: X(UN.indexOf(u)), y: 115, bg: nou ? '#fde68a' : '#fffbea', lumina: nou };
})];
const SENS = [
  et('p1', 'kilo = o mie', 160, 60, '#bbf7d0', 20), et('p2', 'hecto = o sută', 160, 115, '#bbf7d0', 20), et('p3', 'deca = zece', 160, 170, '#bbf7d0', 20),
  et('p4', 'deci = a zecea parte', 450, 60, '#bfdbfe', 20), et('p5', 'centi = a suta parte', 450, 115, '#bfdbfe', 20), et('p6', 'mili = a mia parte', 450, 170, '#bfdbfe', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre unitățile de măsură pentru lungime: metrul, multiplii și submultiplii lui, transformările, socotelile cu lungimi și instrumentele de măsură.', s: { obiecte: [{ k: 'r', e: '📏', m: 110, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'La sport am alergat trei ture. Antrenorul a spus o mie două sute de metri, iar tata, un kilometru și două sute de metri. Cine are dreptate?', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 100, x: 312, y: 110 }, et('a1', '1 200 m', 170, 260, '#bfdbfe', 34), et('a2', '1 km 200 m', 454, 260, '#bbf7d0', 34)] } },
  { c: 'B', poza: 'arata', t: 'Amândoi! Aceeași lungime se poate scrie în unități diferite. Trecerea dintr-o unitate în alta se numește transformare.', s: { obiecte: [{ k: 'alerg', e: '🏃', m: 100, x: 312, y: 110 }, et('a1', '1 200 m', 170, 260, '#bfdbfe', 34), et('eg', '=', 312, 260, '#fde68a', 34), et('a2', '1 km 200 m', 454, 260, '#bbf7d0', 34)] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Demult, oamenii măsurau cu palma, cu pasul sau cu cotul. Dar palmele și pașii diferă de la om la om, așa că rezultatele nu se potriveau. De aceea s-a ales o unitate la fel pentru toți: metrul.', s: { obiecte: [{ k: 'p', e: '✋', m: 80, x: 120, y: 140, l: 'palma' }, { k: 'pa', e: '🦶', m: 80, x: 312, y: 140, l: 'pasul' }, { k: 'mt', e: '📏', m: 80, x: 504, y: 140, l: 'metrul' }] } },
  { c: 'B', q: { text: 'De ce măsurăm cu metrul, nu cu palma?', var: ['metrul e la fel pentru toți', 'palma e prea mică', 'metrul e mai frumos'], corect: 'metrul e la fel pentru toți', bine: 'Corect! Cu aceeași unitate, oricine măsoară obține același rezultat.', rau: 'Palmele diferă de la om la om. Metrul e la fel pentru toți, deci rezultatele se potrivesc.' } },
  { c: 'B', poza: 'arata', t: 'Din clasa a treia știi că un metru are o sută de centimetri, iar un centimetru are zece milimetri. Distanțele mari le măsurăm în kilometri: un kilometru are o mie de metri.', s: { obiecte: [], creta: ['1 m = 100 cm', '1 cm = 10 mm', '1 km = 1 000 m'], cretaY: 120 } },
  { c: 'B', q: { text: 'Câți centimetri are un metru?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Un metru are o sută de centimetri.', rau: 'Zece milimetri are un centimetru, o mie de metri are un kilometru. Un metru are o sută de centimetri.' } },

  // Metrul, multiplii și submultiplii
  { cap: 2, c: 'B', poza: 'arata', t: 'Metrul este unitatea principală pentru lungime. Unitățile mai mici decât el sunt submultiplii: decimetrul, centimetrul și milimetrul. Unitățile mai mari sunt multiplii: decametrul, hectometrul și kilometrul.', s: { obiecte: [...scara('m'), et('mul', 'multiplii metrului', 450, 60, '#bbf7d0', 22), et('sub', 'submultiplii metrului', 170, 320, '#bfdbfe', 22)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Numele ne ajută să le ținem minte. La multipli: kilo înseamnă o mie, hecto o sută, deca zece. La submultipli: deci înseamnă a zecea parte, centi a suta parte, mili a mia parte. Prescurtările se scriu fără punct: km, hm, dam, m, dm, cm, mm.', s: { obiecte: SENS, creta: ['km  hm  dam  m  dm  cm  mm'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pe scara unităților, între oricare două trepte vecine, unitatea de sus este de zece ori mai mare decât cea de jos. Un kilometru are zece hectometri, un hectometru are zece decametri, un decametru are zece metri, și tot așa, până la milimetru.', s: { obiecte: scara('', 'ambele'), creta: [] } },
  { c: 'B', q: { text: 'Care dintre acestea este un multiplu al metrului?', var: ['decametrul', 'decimetrul', 'milimetrul'], corect: 'decametrul', bine: 'Corect! Decametrul are zece metri, deci e mai mare decât metrul.', rau: 'Decimetrul și milimetrul sunt mai mici decât metrul: sunt submultipli. Decametrul are zece metri: e multiplu.' } },
  { c: 'B', q: { text: 'Câți metri are un hectometru?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Hecto înseamnă o sută: un hectometru are o sută de metri.', rau: 'Hecto înseamnă o sută. De la hectometru la metru sunt două trepte: zece ori zece, o sută de metri.' } },

  // Transformăm în jos
  { cap: 3, c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mică, coborâm pe scară și înmulțim cu zece la fiecare treaptă. Peste două trepte înmulțim cu o sută, peste trei trepte cu o mie.', s: { obiecte: rand7(), creta: ['1 treaptă → × 10', '2 trepte → × 100', '3 trepte → × 1 000'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Câți centimetri au cinci metri? De la metri la centimetri coborâm două trepte, deci înmulțim cu o sută. Cinci metri au cinci sute de centimetri.', s: { obiecte: [...rand7('m dm cm'), op('× 100', 'm', 'cm')], creta: ['5 m = ? cm', '5 × 100 = 500', '!5 m = 500 cm'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și tabelul unităților. Scriem numărul cu ultima cifră în coloana unității date, apoi completăm cu zerouri până la unitatea cerută. Trei kilometri în metri: trei, zero, zero, zero, adică trei mii de metri.', s: { obiecte: tabel('km m', 'km:3 hm:0* dam:0* m:0*'), creta: ['3 km = 3 000 m'], cretaY: 190 } },
  { c: 'B', q: { text: '4 m = ? dm', rostit: 'Câți decimetri au patru metri?', var: [40, 400, 4], corect: 40, bine: 'Bravo! O singură treaptă: înmulțim cu zece, patruzeci de decimetri.', rau: 'De la metru la decimetru este o singură treaptă. Înmulțim cu zece: patruzeci.' }, s: { obiecte: rand7('m dm'), creta: ['4 m = ? dm'], cretaY: 150 } },
  { c: 'B', q: { text: '8 dm = ? mm', rostit: 'Câți milimetri au opt decimetri?', var: [800, 80, 8000], corect: 800, bine: 'Corect! Două trepte, deci înmulțim cu o sută: opt sute de milimetri.', rau: 'Numără treptele: decimetru, centimetru, milimetru. Sunt două, deci înmulțim cu o sută: opt sute.' }, s: { obiecte: rand7('dm cm mm'), creta: ['8 dm = ? mm'], cretaY: 150 } },

  // Transformăm în sus
  { cap: 4, c: 'B', poza: 'arata', t: 'Când trecem la o unitate mai mare, urcăm pe scară și împărțim. Nouă sute de centimetri în metri: urcăm două trepte și împărțim la o sută. Obținem nouă metri.', s: { obiecte: [...rand7('m dm cm'), op(': 100', 'm', 'cm')], creta: ['900 cm = ? m', '900 : 100 = 9', '!900 cm = 9 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel, opt mii de metri înseamnă opt kilometri: urcăm trei trepte și împărțim la o mie. Când împărțim la zece, la o sută sau la o mie, ștergem unul, două sau trei zerouri de la sfârșit.', s: { obiecte: [...rand7('km hm dam m'), op(': 1 000', 'km', 'm')], creta: ['8 000 m = ? km', '8 000 : 1 000 = 8', '!8 000 m = 8 km'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Am observat ceva! La unitatea mai mare, numărul a ieșit mai mic.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Metrul e mare, deci încape de puține ori într-o lungime. Centimetrul e mic, deci încape de multe ori. Verifică mereu: unitate mai mare, număr mai mic.', s: { obiecte: [et('v1', '9 m', 170, 140, '#bbf7d0', 44), et('v2', '900 cm', 454, 140, '#bfdbfe', 44), et('eg', '=', 312, 140, '#fde68a', 44)], creta: [] } },
  { c: 'B', q: { text: '15 000 m = ? km', rostit: 'Câți kilometri sunt în cincisprezece mii de metri?', var: [15, 150, 1500], corect: 15, bine: 'Corect! Împărțim la o mie, adică ștergem trei zerouri: cincisprezece kilometri.', rau: 'De la metri la kilometri urcăm trei trepte și împărțim la o mie: cincisprezece.' }, s: { obiecte: rand7('km hm dam m'), creta: ['15 000 m = ? km'], cretaY: 150 } },
  { c: 'B', q: { text: '90 mm = ? cm', rostit: 'Câți centimetri sunt în nouăzeci de milimetri?', var: [9, 900, 90], corect: 9, bine: 'Bravo! O treaptă în sus: împărțim la zece, nouă centimetri.', rau: 'Centimetrul e mai mare decât milimetrul, deci urcăm o treaptă și împărțim la zece: nouă.' }, s: { obiecte: rand7('cm mm'), creta: ['90 mm = ? cm'], cretaY: 150 } },

  // Lungimi cu două unități
  { cap: 5, c: 'B', poza: 'arata', t: 'O lungime se poate scrie și cu două unități: doi metri și patruzeci și cinci de centimetri. În tabel, doi stă la metri, iar patruzeci și cinci se termină la centimetri. Citim tot numărul: două sute patruzeci și cinci de centimetri.', s: { obiecte: tabel('m cm', 'm:2 dm:4 cm:5'), creta: ['2 m 45 cm = 245 cm'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Atenție la locurile goale. Patru metri și șapte centimetri: la decimetri nu este nimic, deci scriem zero. Obținem patru sute șapte centimetri.', s: { obiecte: tabel('m cm', 'm:4 dm:0* cm:7'), creta: ['4 m 7 cm = 407 cm'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Și invers. O mie trei sute cinci metri: ultima cifră stă la metri. Cifra care trece în coloana kilometrilor ne spune câți kilometri avem: un kilometru și trei sute cinci metri.', s: { obiecte: tabel('km m', 'km:1 hm:3 dam:0 m:5'), creta: ['1 305 m = 1 km 305 m'], cretaY: 190 } },
  { c: 'B', q: { text: '6 km 80 m = ? m', rostit: 'Șase kilometri și optzeci de metri. Câți metri sunt în total?', var: ['6 080', '6 800', '680'], corect: '6 080', bine: 'Bravo! Șase mii de metri și încă optzeci: șase mii optzeci. Zeroul stă la hectometri.', rau: 'După kilometri urmează trei coloane. Optzeci ocupă doar două, deci la hectometri scriem zero: șase mii optzeci.' }, s: { obiecte: rand7('km m'), creta: ['6 km 80 m = ? m'], cretaY: 150 } },
  { c: 'B', q: { text: '458 cm = ? m ? cm', rostit: 'Patru sute cincizeci și opt de centimetri. Câți metri și câți centimetri sunt?', var: ['4 m 58 cm', '45 m 8 cm', '4 m 5 cm'], corect: '4 m 58 cm', bine: 'Corect! Patru sute de centimetri fac patru metri, iar restul sunt cincizeci și opt de centimetri.', rau: 'Un metru are o sută de centimetri. În patru sute cincizeci și opt sunt patru sute întregi, adică patru metri, și rămân cincizeci și opt de centimetri.' }, s: { obiecte: rand7('m cm'), creta: ['458 cm = ? m ? cm'], cretaY: 150 } },

  // Comparăm și calculăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să comparăm lungimi scrise în unități diferite, le aducem întâi la aceeași unitate. Trei metri sau două sute nouăzeci de centimetri? Trei metri au trei sute de centimetri, mai mult decât două sute nouăzeci.', s: { obiecte: [], creta: ['3 m ? 290 cm', '300 cm > 290 cm', '!3 m > 290 cm'], cretaY: 110 } },
  { c: 'B', q: { text: '4 km ? 3 900 m', rostit: 'Compară: patru kilometri și trei mii nouă sute de metri. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Patru kilometri înseamnă patru mii de metri, mai mult decât trei mii nouă sute.', rau: 'Transformă întâi: patru kilometri sunt patru mii de metri. Patru mii e mai mare, deci punem semnul mai mare.' }, s: { creta: ['4 km ? 3 900 m'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel adunăm și scădem: întâi aceeași unitate, apoi calculul. O scândură de un metru și șaizeci de centimetri și una de nouăzeci de centimetri, puse cap la cap: o sută șaizeci plus nouăzeci, două sute cincizeci de centimetri, adică doi metri și cincizeci de centimetri.', s: { obiecte: [{ k: 'sc', e: '🪵', m: 70, x: 540, y: 60 }], creta: ['1 m 60 cm + 90 cm', '160 cm + 90 cm = 250 cm', '250 cm = 2 m 50 cm'], cretaY: 130 } },
  { c: 'B', q: { text: '🧵 Mama are 3 m de stofă și taie 1 m 70 cm. Cât rămâne?', rostit: 'Mama are trei metri de stofă și taie din ea un metru și șaptezeci de centimetri. Cât rămâne?', var: ['1 m 30 cm', '2 m 30 cm', '1 m 70 cm'], corect: '1 m 30 cm', bine: 'Corect! Trei sute minus o sută șaptezeci fac o sută treizeci de centimetri: un metru și treizeci.', rau: 'Transformăm în centimetri: trei sute minus o sută șaptezeci fac o sută treizeci, adică un metru și treizeci de centimetri.' }, s: { obiecte: [{ k: 'stofa', e: '🧵', m: 90, x: 312, y: 80 }], creta: ['3 m = 300 cm', '1 m 70 cm = 170 cm', '300 cm − 170 cm = ?'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Putem și înmulți. Ioana merge până la școală un kilometru și două sute de metri, adică o mie două sute de metri. Dus și întors, de două ori: două mii patru sute de metri pe zi.', s: { obiecte: [{ k: 'casa', e: '🏡', m: 80, x: 100, y: 90 }, et('d', '1 km 200 m', 312, 90, '#bbf7d0', 28), { k: 'scoala', e: '🏫', m: 80, x: 524, y: 90 }], creta: ['1 km 200 m = 1 200 m', '2 × 1 200 m = 2 400 m'], cretaY: 180 } },
  { c: 'B', q: { text: 'Câți kilometri merge Ioana în 5 zile de școală?', rostit: 'Câți kilometri merge Ioana în cinci zile de școală, dacă merge două mii patru sute de metri pe zi?', var: ['12 km', '10 km', '6 km'], corect: '12 km', bine: 'Bravo! Cinci ori două mii patru sute fac douăsprezece mii de metri, adică doisprezece kilometri.', rau: 'În cinci zile: cinci ori două mii patru sute, douăsprezece mii de metri. Împărțim la o mie: doisprezece kilometri.' } },
  { c: 'B', q: { text: 'O sfoară de 2 m se taie în 4 bucăți egale. Cât are o bucată?', rostit: 'O sfoară de doi metri se taie în patru bucăți egale. Cât are o bucată?', var: ['50 cm', '5 cm', '20 cm'], corect: '50 cm', bine: 'Corect! Doi metri au două sute de centimetri, iar două sute împărțit la patru fac cincizeci.', rau: 'Transformăm întâi: doi metri, două sute de centimetri. Împărțim la patru: cincizeci de centimetri.' }, s: { obiecte: [{ k: 'sf', e: '🧶', m: 80, x: 312, y: 110 }], creta: ['2 m = 200 cm', '200 cm : 4 = ?'], cretaY: 200 } },

  // Instrumente de măsură
  { cap: 7, c: 'B', poza: 'arata', t: 'Pentru fiecare lungime alegem instrumentul potrivit. Rigla arată centimetri și milimetri. Metrul de croitorie e moale și se îndoaie pe corp. Metrul de tâmplărie se pliază, iar ruleta se trage dintr-o cutie. Kilometrajul mașinii arată kilometri.', s: { obiecte: [{ k: 'i1', e: '📏', m: 60, x: 90, y: 110, l: 'rigla' }, { k: 'i2', e: '🧵', m: 60, x: 230, y: 110, l: 'de croitorie' }, { k: 'i3', e: '🪚', m: 60, x: 380, y: 110, l: 'de tâmplărie' }, { k: 'i4', e: '🧰', m: 60, x: 530, y: 110, l: 'ruleta' }, { k: 'i5', e: '🚗', m: 60, x: 312, y: 250, l: 'kilometrajul' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când măsurăm cu rigla, așezăm un capăt al obiectului în dreptul lui zero, nu la marginea riglei. Citim numărul din dreptul celuilalt capăt.', s: { obiecte: [{ k: 'r', e: '📏', m: 120, x: 312, y: 140 }, et('e1', 'pornim de la 0', 312, 270, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Alegem și unitatea potrivită. Grosimea unei monede o spunem în milimetri, lungimea unui creion în centimetri, înălțimea ușii în metri, iar drumul dintre două orașe în kilometri.', s: { obiecte: [{ k: 'o1', e: '🪙', m: 56, x: 90, y: 130, l: 'mm' }, { k: 'o2', e: '✏️', m: 56, x: 240, y: 130, l: 'cm' }, { k: 'o3', e: '🚪', m: 56, x: 390, y: 130, l: 'm' }, { k: 'o4', e: '🛣️', m: 56, x: 540, y: 130, l: 'km' }] } },
  { c: 'B', q: { text: 'În ce unitate spunem distanța dintre două orașe?', var: ['kilometri', 'centimetri', 'milimetri'], corect: 'kilometri', bine: 'Corect! Distanțele mari le spunem în kilometri.', rau: 'Centimetrii și milimetrii sunt pentru lucruri mici. Între orașe sunt distanțe mari: kilometri.' } },
  { c: 'B', q: { text: 'Cu ce instrument măsoară croitoreasa talia unui copil?', var: ['metrul de croitorie', 'rigla', 'kilometrajul'], corect: 'metrul de croitorie', bine: 'Bravo! E moale și se îndoaie în jurul taliei.', rau: 'Rigla e țeapănă, kilometrajul măsoară drumuri lungi. Pentru talie folosim metrul de croitorie, care se îndoaie.' } },

  // Capcane
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: direcția greșită. Cineva a scris că șase sute de centimetri fac șaizeci de mii de metri. A înmulțit, deși trebuia să împartă! Verificarea rapidă: unitate mai mare, număr mai mic.', s: { obiecte: [], creta: ['✘ 600 cm = 60 000 m', '✔ 600 cm = 6 m'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care transformare este corectă?', var: ['7 km = 7 000 m', '7 m = 70 cm', '70 mm = 70 cm'], corect: '7 km = 7 000 m', bine: 'Corect! Un kilometru are o mie de metri.', rau: 'Șapte metri au șapte sute de centimetri, iar șaptezeci de milimetri sunt șapte centimetri. Corect: șapte kilometri, șapte mii de metri.' }, s: { creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: zeroul uitat. Cinci kilometri și patruzeci de metri nu fac cinci sute patruzeci de metri, ci cinci mii patruzeci. După kilometri urmează trei cifre: zero, patru, zero.', s: { obiecte: tabel('km m', 'km:5 hm:0* dam:4 m:0'), creta: ['✘ 5 km 40 m = 540 m', '✔ 5 km 40 m = 5 040 m'], cretaY: 190 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: decametrul și decimetrul. Un decametru are zece metri, iar un metru are zece decimetri. Între ele sunt două trepte: un decametru are o sută de decimetri!', s: { obiecte: rand7('dam m dm'), creta: ['1 dam = 10 m', '1 m = 10 dm', '1 dam = 100 dm'], cretaY: 130 } },
  { c: 'B', q: { text: 'Ce lungime este mai mare: 5 dam sau 50 dm?', rostit: 'Ce lungime este mai mare: cinci decametri sau cincizeci de decimetri?', var: ['cinci decametri', 'cincizeci de decimetri', 'sunt egale'], corect: 'cinci decametri', bine: 'Bravo! Cinci decametri au cincizeci de metri, iar cincizeci de decimetri doar cinci metri.', rau: 'Cinci decametri înseamnă cincizeci de metri. Cincizeci de decimetri înseamnă cinci metri. Deci cinci decametri sunt mai mult.' } },
  { c: 'B', poza: 'arata', t: 'Cum verificăm o transformare? Facem drumul invers, ca la probă. Doi kilometri au două mii de metri. Împărțim două mii la o mie și trebuie să obținem înapoi doi.', s: { obiecte: [], creta: ['2 km = 2 000 m', 'proba: 2 000 : 1 000 = 2'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu: cobor pe scară și înmulțesc, urc și împart, aduc lungimile la aceeași unitate și verific: unitate mai mare, număr mai mic!', s: { obiecte: scara('', 'ambele'), creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Metrul este unitatea principală pentru lungime.', 'Submultiplii: decimetrul, centimetrul, milimetrul. Multiplii: decametrul, hectometrul, kilometrul.', 'Între două trepte vecine: de zece ori mai mare.', 'În jos pe scară înmulțim, în sus împărțim: zece, o sută, o mie.', 'Unitate mai mare, număr mai mic.', 'Comparăm și socotim doar în aceeași unitate.', 'Instrumente: rigla, metrul de croitorie, metrul de tâmplărie, ruleta.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Metrul (m) este unitatea principală pentru lungime.',
    'Submultiplii: 1 m = 10 dm = 100 cm = 1 000 mm. Multiplii: 1 dam = 10 m, 1 hm = 100 m, 1 km = 1 000 m.',
    'Între două unități vecine: de 10 ori mai mare. În jos pe scară înmulțim (× 10, × 100, × 1 000), în sus împărțim.',
    'Unitate mai mare → număr mai mic (900 cm = 9 m).',
    'Lungimi cu două unități: 2 m 45 cm = 245 cm; 4 m 7 cm = 407 cm (zero la dm); 1 305 m = 1 km 305 m.',
    'Comparăm, adunăm, scădem, înmulțim și împărțim lungimi numai după ce le aducem la aceeași unitate.',
    'Instrumente: rigla (cm, mm), metrul de croitorie, metrul de tâmplărie, ruleta (m, cm), kilometrajul (km). Cu rigla măsurăm de la 0.',
  ],
  cuvinte: [
    { cuvant: 'multiplu', sens: 'unitate mai mare decât metrul (dam, hm, km)' },
    { cuvant: 'submultiplu', sens: 'unitate mai mică decât metrul (dm, cm, mm)' },
    { cuvant: 'transformare', sens: 'scrierea aceleiași lungimi în altă unitate' },
    { cuvant: 'ruletă', sens: 'bandă de măsurat care se trage dintr-o cutie' },
    { cuvant: 'kilometraj', sens: 'aparatul care arată câți kilometri a mers un vehicul' },
  ],
  intrebari: [
    { q: 'Câți centimetri au 3 m 6 cm?', r: '306 cm' },
    { q: 'Câți kilometri și câți metri sunt în 2 450 m?', r: '2 km 450 m' },
    { q: 'Ce este mai lung: 4 dm sau 35 cm?', r: '4 dm (= 40 cm)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adu lungimile la aceeași unitate. În jos pe scară înmulțești cu zece la fiecare treaptă, în sus împarți la zece.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Care este unitatea principală pentru lungime?', null, 'metrul', ['centimetrul', 'kilometrul'], 'Celelalte unități sunt multipli și submultipli ai ei.'),
    e('Care este un submultiplu al metrului?', null, 'centimetrul', ['kilometrul', 'hectometrul'], 'Submultiplii sunt mai mici decât metrul.'),
    e('9 m = ? cm', 'Câți centimetri au nouă metri?', 900, [90, 9000], 'De la metri la centimetri cobori două trepte: înmulțești cu o sută.'),
    e('6 cm = ? mm', 'Câți milimetri au șase centimetri?', 60, [600, 6], 'Un centimetru are zece milimetri.'),
    e('5 000 m = ? km', 'Câți kilometri sunt în cinci mii de metri?', 5, [50, 500], 'De la metri la kilometri urci trei trepte: împarți la o mie.'),
    // mediu
    e('3 m 8 cm = ? cm', 'Câți centimetri au trei metri și opt centimetri?', 308, [38, 380], 'Trei metri au trei sute de centimetri. Nu uita zeroul de la decimetri.'),
    e('2 km 450 m = ? m', 'Câți metri au doi kilometri și patru sute cincizeci de metri?', '2 450', ['2 045', '245'], 'Doi kilometri au două mii de metri. Adaugă restul de metri.'),
    e('7 km ? 6 950 m', 'Compară: șapte kilometri și șase mii nouă sute cincizeci de metri. Ce semn punem?', '>', ['<', '='], 'Transformă întâi kilometrii în metri, apoi compară.'),
    e('3 hm = ? m', 'Câți metri au trei hectometri?', 300, [30, 3000], 'Hecto înseamnă o sută.'),
    e('Ce unitate folosim pentru lungimea unei radiere?', null, 'centimetrul', ['kilometrul', 'metrul'], 'Radiera e mică: încape în palmă.'),
    // de gândire
    e('🏃 O pistă are 400 m. Matei aleargă 6 ture. Cât aleargă în total?', 'O pistă are patru sute de metri. Matei aleargă șase ture. Ce distanță aleargă în total?', '2 km 400 m', ['24 km', '2 km 40 m'], 'Înmulțește, apoi scrie metrii în kilometri și metri.'),
    e('1 m 20 cm + 85 cm = ?', 'Cât fac un metru și douăzeci de centimetri plus optzeci și cinci de centimetri?', '2 m 5 cm', ['1 m 105 cm', '2 m 50 cm'], 'Transformă în centimetri: o sută douăzeci plus optzeci și cinci.'),
    e('O panglică de 3 m se taie în 6 bucăți egale. Cât are o bucată?', 'O panglică de trei metri se taie în șase bucăți egale. Cât are o bucată?', '50 cm', ['5 dm 5 cm', '2 cm'], 'Trei metri au trei sute de centimetri. Împarte la șase.'),
    e('Care lungime e cea mai mare: 2 dam, 150 dm, 1 900 cm?', 'Care lungime este cea mai mare: doi decametri, o sută cincizeci de decimetri sau o mie nouă sute de centimetri?', '2 dam', ['150 dm', '1 900 cm'], 'Transformă toate în metri: douăzeci, cincisprezece, nouăsprezece.'),
  ];
}

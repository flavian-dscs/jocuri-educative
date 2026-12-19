// Matematică, clasa a III-a (varianta Completă): Graficul cu bare – de ce îl folosim (comparăm dintr-o privire);
// elementele lui: titlul, axa orizontală (categoriile), axa verticală (numerele), unitatea, scara; alegem scara după
// cel mai mare număr din tabel (din 10 în 10, din 2 în 2, din 100 în 100); desenăm bară cu bară, cu valori pe linie
// și la mijloc între două linii; barele au aceeași lățime și stau la distanțe egale; barele culcate (graficul orizontal);
// citim și interpretăm: cea mai mare și cea mai mică valoare, ordonarea, cu cât (scădere), de câte ori (împărțire),
// totalul; capcane: numărăm liniile în loc să citim scara, „cu cât” față de „de câte ori”, scara cu pași inegali;
// aplicăm: sondajul cu liniuțe, tabelul și graficul fructului preferat. Varianta De bază: cl3-grafice-bare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-grafice-bare-complet', baza: 'cl3-grafice-bare', titlu: 'Graficul cu bare: îl construim și îl citim', icon: '📊', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-grafice-cu-bare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// sticle de plastic strânse pentru reciclare, pe clase
const STICLE = [['CP', 20], ['I', 35], ['a II-a', 50], ['a III-a', 60], ['a IV-a', 45]];
// puieți plantați (pentru capcana cu scara din 5 în 5)
const PUIETI = [['luni', 15], ['marți', 20], ['miercuri', 10]];
// sondajul: fructul preferat (25 de elevi)
const FRUCTE = [['măr', 8], ['banană', 6], ['portocală', 4], ['struguri', 7]];

const PORTOCALIU = '#f97316', ALBASTRU = '#60a5fa', GRI = '#64748b';
const svg = (s) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 330">${s}</svg>`)}`;
const text = (x, y, t, m = 16, ancora = 'middle', c = '#1e293b') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${ancora}" fill="${c}">${t}</text>`;

// Graficul cu bare verticale. n = câte bare sunt desenate; aprins = barele evidențiate (cu valoarea deasupra);
// evid = 'titlu' | 'axe' | 'scara' (elementul colorat, ca să-l arătăm).
const grafic = ({ date, titlu, unitate, pas, max, n = date.length, aprins = [], scara = true, evid = '' }) => {
  const Y0 = 280, YT = 62, X0 = 62, X1 = 540;
  const y = (v) => Y0 - (v * (Y0 - YT)) / max;
  const lat = (X1 - X0) / date.length, lb = Math.min(56, lat * 0.6);
  const ax = evid === 'axe' ? PORTOCALIU : GRI;
  let s = '<rect width="560" height="330" rx="14" fill="#fff"/>';
  s += text(300, 30, titlu, 19, 'middle', evid === 'titlu' ? PORTOCALIU : '#1e293b');
  if (scara) for (let v = 0; v <= max; v += pas) s += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${v ? '#e2e8f0' : ax}" stroke-width="${v ? 1.5 : 3}"/>` + text(50, y(v) + 6, v, 16, 'end', evid === 'scara' ? PORTOCALIU : '#475569');
  s += `<line x1="${X0}" x2="${X0}" y1="${YT - 14}" y2="${Y0}" stroke="${ax}" stroke-width="3"/><line x1="${X0}" x2="${X1}" y1="${Y0}" y2="${Y0}" stroke="${ax}" stroke-width="3"/>`;
  s += text(68, 50, unitate, 13, 'start', evid === 'axe' ? PORTOCALIU : '#475569');
  date.forEach(([et, v], i) => {
    const cx = X0 + lat * (i + 0.5), top = y(v), aici = aprins.includes(i);
    if (i < n) s += `<rect x="${cx - lb / 2}" y="${top}" width="${lb}" height="${Y0 - top}" rx="4" fill="${aici ? PORTOCALIU : ALBASTRU}"/>`;
    if (i < n && aici) s += text(cx, top - 8, v, 17);
    s += text(cx, 304, et, 16, 'middle', evid === 'axe' ? PORTOCALIU : '#1e293b');
  });
  return svg(s);
};

// Graficul cu bare culcate (orizontale): categoriile stau în stânga, scara jos.
const graficOriz = ({ date, titlu, unitate, pas, max, n = date.length, aprins = [] }) => {
  const X0 = 140, X1 = 530, YS = 52, YJ = 272;
  const x = (v) => X0 + (v * (X1 - X0)) / max;
  const lat = (YJ - YS) / date.length, lb = Math.min(36, lat * 0.6);
  let s = '<rect width="560" height="330" rx="14" fill="#fff"/>' + text(300, 30, titlu, 19);
  for (let v = 0; v <= max; v += pas) s += `<line x1="${x(v)}" x2="${x(v)}" y1="${YS - 6}" y2="${YJ}" stroke="${v ? '#e2e8f0' : GRI}" stroke-width="${v ? 1.5 : 3}"/>` + text(x(v), YJ + 24, v, 16, 'middle', '#475569');
  s += `<line x1="${X0}" x2="${X1 + 8}" y1="${YJ}" y2="${YJ}" stroke="${GRI}" stroke-width="3"/>` + text(X1, YJ + 48, unitate, 13, 'end', '#475569');
  date.forEach(([et, v], i) => {
    const cy = YS + lat * (i + 0.5), aici = aprins.includes(i);
    if (i < n) s += `<rect x="${X0}" y="${cy - lb / 2}" width="${x(v) - X0}" height="${lb}" rx="4" fill="${aici ? PORTOCALIU : ALBASTRU}"/>`;
    if (i < n && aici) s += text(x(v) + 8, cy + 6, v, 17, 'start');
    s += text(X0 - 10, cy + 6, et, 16, 'end');
  });
  return svg(s);
};

const GS = (opt = {}) => ({ k: 'gr', img: grafic({ date: STICLE, titlu: 'Sticle strânse pentru reciclare', unitate: 'sticle', pas: 10, max: 60, ...opt }), x: 312, y: 180, m: 500, h: 295 });
const GP = (opt = {}) => ({ k: 'gr', img: grafic({ date: PUIETI, titlu: 'Puieți plantați de clasa noastră', unitate: 'puieți', pas: 5, max: 25, ...opt }), x: 312, y: 180, m: 500, h: 295 });
const GF = (opt = {}) => ({ k: 'gr', img: graficOriz({ date: FRUCTE, titlu: 'Fructul preferat al clasei', unitate: 'voturi', pas: 2, max: 10, ...opt }), x: 312, y: 180, m: 500, h: 295 });
const tabel = (date, titlu) => [
  { k: 'tt', w: titlu, box: true, bg: '#fde68a', m: 22, x: 312, y: 60 },
  ...date.flatMap(([et, v], i) => {
    const x = Math.round((624 * (i + 1)) / (date.length + 1));
    return [{ k: `z${i}`, w: et, box: true, m: 22, x, y: 140, bg: '#e0f2fe' }, { k: `v${i}`, w: String(v), box: true, m: 26, x, y: 205 }];
  }),
];
const LINIUTE = [
  { k: 'tt', w: 'Sondaj: fructul preferat', box: true, bg: '#fde68a', m: 22, x: 312, y: 45 },
  ...FRUCTE.flatMap(([et, v], i) => [
    { k: `z${i}`, w: et, box: true, m: 20, x: 150, y: 115 + i * 62, bg: '#e0f2fe' },
    { k: `l${i}`, w: (v >= 5 ? '||||| ' : '') + '|'.repeat(v % 5), m: 26, x: 330, y: 115 + i * 62, c: '#fde68a' },
    { k: `v${i}`, w: String(v), box: true, m: 24, x: 500, y: 115 + i * 62 },
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm graficul cu bare: cum îl construim corect și cum citim tot ce ne spune.' },
  { c: 'B', poza: 'arata', t: 'Școala noastră a strâns sticle de plastic pentru reciclare. Fiecare clasă și-a numărat sticlele, iar numerele au fost trecute într-un tabel.', s: { obiecte: tabel(STICLE, 'Sticle strânse pentru reciclare') } },
  { c: 'C', poza: 'gandeste', t: 'Tabelul are deja toate numerele. De ce să mai desenăm și un grafic?' },
  { c: 'B', poza: 'arata', t: 'Pentru că ochii compară mai repede înălțimi decât numere. Într-un grafic cu bare, fiecare număr devine o bară. Bara mai înaltă arată un număr mai mare, dintr-o singură privire.', s: { obiecte: [GS()] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să-l construim de la zero. Primul element este titlul. Titlul ne spune despre ce sunt datele: sticle strânse pentru reciclare.', s: { obiecte: [GS({ n: 0, scara: false, evid: 'titlu' })] } },
  { c: 'B', poza: 'arata', t: 'Apoi desenăm două axe. Pe axa orizontală, cea de jos, scriem categoriile: clasele. Pe axa verticală, cea din stânga, punem numerele. Sus notăm și unitatea: sticle.', s: { obiecte: [GS({ n: 0, scara: false, evid: 'axe' })] } },
  { c: 'B', poza: 'arata', t: 'Acum alegem scara. Scara este șirul de numere de pe axa verticală, care crește mereu cu același pas. Ea pornește întotdeauna de la zero.', s: { obiecte: [GS({ n: 0, evid: 'scara' })] } },
  { c: 'B', q: { text: 'Cel mai mare număr din tabel este 60. Ce scară alegem?', rostit: 'Cel mai mare număr din tabel este șaizeci. Ce scară alegem?', var: ['din 10 în 10', 'din 1 în 1', 'din 100 în 100'], corect: 'din 10 în 10', bine: 'Bravo! Din zece în zece, ajungem la șaizeci în doar șase pași. Graficul încape frumos pe foaie.', rau: 'Din unu în unu ne-ar trebui șaizeci de linii, iar din o sută în o sută barele ar fi pitice. Din zece în zece e potrivit.' } },
  { c: 'B', poza: 'arata', t: 'Începem cu barele. Clasa pregătitoare a strâns douăzeci de sticle. Douăzeci este chiar o linie a scării, deci bara se oprește exact pe linia douăzeci.', s: { obiecte: [GS({ n: 1, aprins: [0] })] } },
  { c: 'B', poza: 'arata', t: 'Clasa întâi a strâns treizeci și cinci. Treizeci și cinci nu are linia lui. Este la mijloc între treizeci și patruzeci, deci bara se oprește la jumătatea distanței dintre ele.', s: { obiecte: [GS({ n: 2, aprins: [1] })] } },
  { c: 'B', poza: 'arata', t: 'La fel desenăm și celelalte bare. Toate au aceeași lățime și stau la aceeași distanță una de alta. Contează doar înălțimea barei.', s: { obiecte: [GS({ n: 5 })] } },
  { c: 'B', q: { text: 'Bara clasei a IV-a se oprește la mijloc între 40 și 50. Ce număr arată?', rostit: 'Bara clasei a patra se oprește la mijloc între patruzeci și cincizeci. Ce număr arată?', var: [45, 40, 50], corect: 45, bine: 'Corect! La mijloc între patruzeci și cincizeci este patruzeci și cinci.', rau: 'Bara nu ajunge la cincizeci, dar trece de patruzeci. Exact la mijloc este patruzeci și cinci.' }, s: { obiecte: [GS({ aprins: [4] })] } },
  { c: 'B', poza: 'arata', t: 'Barele pot sta și culcate. Atunci clasele stau în stânga, iar scara este jos, pe axa orizontală. Numerele sunt aceleași, doar graficul s-a întors.', s: { obiecte: [{ k: 'gr', img: graficOriz({ date: STICLE, titlu: 'Sticle strânse pentru reciclare', unitate: 'sticle', pas: 10, max: 60 }), x: 312, y: 180, m: 500, h: 295 }] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu graficul, iar eu te ascult. Ce clasă a strâns cele mai multe sticle și care cele mai puține?', s: { obiecte: [GS()] } },
  { c: 'C', poza: 'gandeste', t: 'Cele mai multe le-a strâns clasa a treia, șaizeci de sticle. Cele mai puține le-a strâns clasa întâi.' },
  { c: 'B', poza: 'arata', t: 'Prima parte e corectă! Dar uită-te iar la bare. Cea mai scurtă este bara clasei pregătitoare, cu douăzeci de sticle. Clasa întâi are treizeci și cinci.', s: { obiecte: [GS({ aprins: [0, 3] })] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Dacă le ordonez crescător, de la bara cea mai scurtă: pregătitoare, întâi, a patra, a doua, a treia.', s: { creta: ['20, 35, 45, 50, 60'], cretaY: 340 } },
  { c: 'B', q: { text: 'Cu câte sticle mai multe a strâns clasa a III-a decât clasa a II-a?', rostit: 'Clasa a treia a strâns șaizeci de sticle, clasa a doua cincizeci. Cu câte sticle mai multe a strâns clasa a treia?', var: [10, 110, 6], corect: 10, bine: 'Bravo! Cu câte mai multe înseamnă scădere: șaizeci minus cincizeci egal zece.', rau: 'Ca să aflăm cu câte mai multe, scădem: șaizeci minus cincizeci egal zece sticle.' }, s: { obiecte: [GS({ aprins: [2, 3] })], creta: ['60 − 50 = ?'], cretaY: 340 } },
  { c: 'B', q: { text: 'De câte ori mai multe sticle a strâns clasa a III-a decât clasa pregătitoare?', rostit: 'Clasa a treia, șaizeci de sticle. Clasa pregătitoare, douăzeci. De câte ori mai multe sticle a strâns clasa a treia?', var: [3, 40, 2], corect: 3, bine: 'Corect! De câte ori înseamnă împărțire: șaizeci împărțit la douăzeci egal trei. Bara clasei a treia e de trei ori mai înaltă.', rau: 'De câte ori înseamnă împărțire: șaizeci împărțit la douăzeci egal trei. Douăzeci, de trei ori, fac șaizeci.' }, s: { obiecte: [GS({ aprins: [0, 3] })], creta: ['60 : 20 = ?'], cretaY: 340 } },
  { c: 'B', q: { text: 'Câte sticle a strâns toată școala?', rostit: 'Douăzeci, treizeci și cinci, cincizeci, șaizeci și patruzeci și cinci. Câte sticle a strâns toată școala?', var: [210, 200, 220], corect: 210, bine: 'Perfect! Douăzeci plus treizeci și cinci fac cincizeci și cinci, plus cincizeci fac o sută cinci, plus șaizeci fac o sută șaizeci și cinci, plus patruzeci și cinci fac două sute zece.', rau: 'Adunăm pe rând: cincizeci și cinci, apoi o sută cinci, apoi o sută șaizeci și cinci, iar la final două sute zece sticle.' }, s: { obiecte: [GS()], creta: ['20 + 35 + 50 + 60 + 45 = ?'], cretaY: 340 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm liniile, în loc să citim scara. Aici scara crește din cinci în cinci. Bara de marți ajunge la a patra linie de deasupra lui zero.', s: { obiecte: [GP({ aprins: [1] })], creta: [] } },
  { c: 'B', q: { text: 'Câți puieți s-au plantat marți?', rostit: 'Scara crește din cinci în cinci, iar bara de marți ajunge la a patra linie. Câți puieți s-au plantat marți?', var: [20, 4, 25], corect: 20, bine: 'Bravo! Citim numărul scris pe scară, nu numărul liniei. A patra linie, din cinci în cinci, înseamnă douăzeci.', rau: 'Nu numărăm liniile. Citim pe scară: cinci, zece, cincisprezece, douăzeci. Bara arată douăzeci de puieți.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: încurcăm întrebările. Cu cât mai mult înseamnă diferența, deci scădem. De câte ori mai mult înseamnă că împărțim numărul mare la cel mic.', s: { obiecte: [GP({ aprins: [0, 2] })], creta: ['Cu cât? Scădem.   De câte ori? Împărțim.'], cretaY: 340 } },
  { c: 'B', q: { text: 'Luni: 15 puieți, miercuri: 10. Cu câți mai mulți luni?', rostit: 'Luni s-au plantat cincisprezece puieți, miercuri zece. Cu câți puieți mai mulți s-au plantat luni?', var: [5, 25, 150], corect: 5, bine: 'Corect! Cu câți mai mulți înseamnă scădere: cincisprezece minus zece egal cinci.', rau: 'Cu câți mai mulți cere scăderea: cincisprezece minus zece egal cinci puieți.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: scara cu pași inegali. Dacă scriem zero, zece, douăzeci, cincizeci, barele ne păcălesc ochii. Pe scara corectă, pasul rămâne mereu același.', s: { obiecte: [], creta: ['Greșit: 0, 10, 20, 50, 100', 'Corect: 0, 10, 20, 30, 40, 50'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Și încă un sfat: graficul fără titlu nu ne spune nimic. Barele arată sticle, puieți sau voturi? Fără titlu și fără unitate, nu putem ști.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un grafic adevărat. Douăzeci și cinci de elevi au votat fructul preferat pentru serbare. Fiecare vot a fost notat cu o liniuță, iar liniuțele le grupăm câte cinci.', s: { obiecte: LINIUTE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cel mai mare număr este opt, deci scara din doi în doi e potrivită. Alegem barele culcate, ca să încapă bine numele fructelor.', s: { obiecte: [GF({ n: 3 })] } },
  { c: 'B', q: { text: 'Strugurii au 7 voturi. Unde se oprește bara lor?', rostit: 'Strugurii au șapte voturi. Scara crește din doi în doi. Unde se oprește bara lor?', var: ['la mijloc între 6 și 8', 'pe linia 6', 'pe linia 8'], corect: 'la mijloc între 6 și 8', bine: 'Bravo! Pe scara din doi în doi, șapte nu are linia lui. Stă la mijloc între șase și opt.', rau: 'Scara are liniile șase și opt. Șapte este la mijloc între ele, deci bara se oprește acolo.' }, s: { obiecte: [GF({ aprins: [3] })] } },
  { c: 'B', q: { text: 'Câți elevi au ales alt fruct decât mărul?', rostit: 'Au votat douăzeci și cinci de elevi, iar mărul are opt voturi. Câți elevi au ales alt fruct decât mărul?', var: [17, 33, 8], corect: 17, bine: 'Excelent! Douăzeci și cinci minus opt egal șaptesprezece. Proba: șase plus patru plus șapte fac tot șaptesprezece.', rau: 'Din toți cei douăzeci și cinci de elevi îi scădem pe cei opt care au ales mărul: rămân șaptesprezece.' }, s: { obiecte: [GF({ aprins: [0] })], creta: ['25 − 8 = ?'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Atunci la serbare punem cele mai multe mere și cele mai puține portocale!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Graficul nu e doar un desen. Ne ajută să luăm o decizie bună, pe baza datelor.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim și cum citim un grafic cu bare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Graficul cu bare', randuri: ['Are titlu, două axe, unitate și o scară care pornește de la 0.', 'Scara crește mereu cu același pas, ales după cel mai mare număr.', 'Barele au aceeași lățime; contează doar înălțimea lor.', 'Citim numărul de pe scară, nu numărul liniei.', 'Cu cât mai mult? Scădem. De câte ori mai mult? Împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește pe scară unde se oprește bara. Cu cât înseamnă scădere, de câte ori înseamnă împărțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce scriem pe axa verticală a unui grafic cu bare?', null, 'numerele', ['titlul', 'numele claselor'], 'Axa verticală este cea din stânga, cu scara.'),
    b('Scara crește din 20 în 20: 0, 20, 40… Ce urmează după 40?', 'Scara crește din douăzeci în douăzeci: zero, douăzeci, patruzeci. Ce urmează după patruzeci?', 60, [41, 50], 'Adună pasul scării la ultimul număr.'),
    b('O bară se oprește la mijloc între 30 și 40. Ce număr arată?', 'O bară se oprește la mijloc între treizeci și patruzeci. Ce număr arată?', 35, [30, 40], 'La mijloc între două linii vecine.'),
    // mediu
    e('Scara crește din 100 în 100. O bară se oprește la mijloc între 200 și 300. Ce număr arată?', 'Scara crește din o sută în o sută. O bară se oprește la mijloc între două sute și trei sute. Ce număr arată?', 250, [205, 300], 'Jumătate din pasul de o sută înseamnă cincizeci.'),
    e('Bara A arată 80, bara B arată 20. De câte ori este mai mare numărul de la A?', 'Bara A arată optzeci, bara B arată douăzeci. De câte ori este mai mare numărul de la bara A?', 4, [60, 100], 'De câte ori înseamnă împărțire.'),
    e('Bara A arată 45, bara B arată 30. Cu cât este mai mare numărul de la A?', 'Bara A arată patruzeci și cinci, bara B arată treizeci. Cu cât este mai mare numărul de la bara A?', 15, [75, 25], 'Cu cât înseamnă scădere.'),
    // de gândire
    e('Cel mai mare număr din tabel este 400. Ce scară alegi?', 'Cel mai mare număr din tabel este patru sute. Ce scară alegi?', 'din 100 în 100', ['din 1 în 1', 'din 1000 în 1000'], 'Scara trebuie să ajungă la cel mai mare număr în câțiva pași.'),
    e('30 de elevi au votat. Mere: 12 voturi, pere: 9 voturi. Câți au ales alt fruct?', 'Au votat treizeci de elevi. Merele au doisprezece voturi, perele nouă voturi. Câți elevi au ales alt fruct?', 9, [21, 3], 'Adună voturile pentru mere și pere, apoi scade suma din numărul tuturor elevilor.'),
  ];
}

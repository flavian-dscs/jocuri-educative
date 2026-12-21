// Matematică, clasa a IV-a (varianta Integrală): Volumul cubului și al paralelipipedului, cu cubulețe de 1 cm – toată lecția
// de la școală, spusă concis. Ce știm deja: lungimea (centimetrul), aria (pătrățelul de 1 cm), cubul și paralelipipedul
// (fețe, muchii, cele trei dimensiuni). Ce este volumul: cât loc ocupă un corp; compararea prin umplere și cu bucăți la fel.
// Unitatea: cubulețul cu muchia de 1 cm (centimetrul cub); volumul = câte cubulețe formează corpul, fără goluri. Volumul
// paralelipipedului: strat cu strat (rânduri × cubulețe pe rând × straturi), lungimea × lățimea × înălțimea, proba pe
// turnulețe. Volumul cubului (muchia 2, 3, 4, 10 cm). Corpuri din cubulețe care nu sunt paralelipipede (pe bucăți). Compararea
// volumelor; forme diferite cu același volum. Capcane (cubulețele ascunse, adunarea dimensiunilor, numai primul strat).
// Aplicații: cutia de bomboane, câte straturi ies, mililitrul și litrul. Profesor: Cifo.
// Variantele De bază și Completă: cl4-volumul(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-volumul-integral', baza: 'cl4-volumul', titlu: 'Volumul cubului și al paralelipipedului, cu cubulețe de 1 cm', icon: '🧊', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volumul-cub-paralelipiped'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este volumul', 'Unitatea de măsură', 'Volumul paralelipipedului', 'Volumul cubului', 'Corpuri din cubulețe', 'Comparăm volume', 'Capcane și aplicații', 'Fișa lecției'];

// ---------- corpuri din cubulețe, desenate în perspectivă ----------
// un cubuleț = [x, y, z]: x spre dreapta, y în adâncime (spre spate), z în sus; culoarea după strat (z)
const PAL = [['#60a5fa', '#bfdbfe', '#2563eb'], ['#fbbf24', '#fde68a', '#d97706'], ['#34d399', '#a7f3d0', '#059669'], ['#f472b6', '#fbcfe8', '#db2777']];
const svg = (c, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${c}</svg>`)}`;
const corp = (cuburi, s = 34, cul = null) => {
  const dx = Math.round(s * 0.5), dy = Math.round(s * 0.4);
  const X = Math.max(...cuburi.map((c) => c[0])) + 1, Y = Math.max(...cuburi.map((c) => c[1])) + 1, Z = Math.max(...cuburi.map((c) => c[2])) + 1;
  const W = X * s + Y * dx + 6, H = Z * s + Y * dy + 6;
  const p = (x, y, z) => `${3 + x * s + y * dx},${H - 3 - z * s - y * dy}`;
  const fata = (pts, f) => `<polygon points="${pts.map((q) => p(...q)).join(' ')}" fill="${f}" stroke="#1e293b" stroke-width="1.6" stroke-linejoin="round"/>`;
  const ord = [...cuburi].sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]); // din spate în față, de jos în sus, de la stânga la dreapta
  let c = '';
  for (const [x, y, z] of ord) {
    const [f, t, d] = PAL[cul ?? z % PAL.length];
    c += `<g>${fata([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], f)}${fata([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], t)}${fata([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], d)}</g>`;
  }
  return { img: svg(c, W, H), W, H };
};
// paralelipiped: L cubulețe pe un rând, l rânduri, h straturi
const cutie = (L, l, h) => { const r = []; for (let z = 0; z < h; z++) for (let y = 0; y < l; y++) for (let x = 0; x < L; x++) r.push([x, y, z]); return r; };
const fig = (k, cuburi, x, y, s, cul) => { const c = corp(cuburi, s, cul); return { k, img: c.img, m: c.W, h: c.H, x, y }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// corpuri care nu sunt paralelipipede
const TREAPTA = [...cutie(4, 2, 1), ...cutie(2, 2, 1).map(([x, y]) => [x, y, 1])]; // 8 + 4 = 12
const COLT = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [0, 0, 2]]; // 5
const SCARITA = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1], [2, 0, 1], [2, 0, 2]]; // 3 + 2 + 1 = 6
const UNITATI = [
  et('u1', '📏 lungimea: centimetrul', 312, 90, '#bfdbfe', 22),
  et('u2', '🟦 aria: pătrățelul de 1 cm', 312, 160, '#fde68a', 22),
  et('u3', '🧊 volumul: cubulețul de 1 cm', 312, 230, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre volum: ce este, cu ce îl măsurăm, cum aflăm volumul paralelipipedului și al cubului și cum comparăm volumele.', s: { obiecte: [{ k: 'cutie', e: '📦', m: 110, x: 220, y: 170 }, { k: 'zar', e: '🎲', m: 70, x: 420, y: 190 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am două cutii de carton, una lungă și joasă, alta mică și înaltă. Cum aflu în care încap mai multe jucării?' },
  { c: 'B', poza: 'bucuros', t: 'Asta e o întrebare despre volum! Pornim de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Lungimea unei linii o măsurăm în centimetri, cu rigla. Aria unei suprafețe o aflăm numărând pătrățelele cu latura de un centimetru care o acoperă.', s: { obiecte: UNITATI.slice(0, 2) } },
  { c: 'B', q: { text: 'Cu ce aflăm aria unei suprafețe?', var: ['cu pătrățele de 1 cm', 'cu rigla, în cm', 'cu cântarul'], corect: 'cu pătrățele de 1 cm', bine: 'Corect! Aria se măsoară cu pătrate cu latura de un centimetru.', rau: 'Rigla măsoară lungimi, cântarul măsoară masa. Aria o aflăm cu pătrățele de un centimetru.' } },
  { c: 'B', poza: 'arata', t: 'Mai știi că paralelipipedul dreptunghic și cubul sunt corpuri cu șase fețe, douăsprezece muchii și opt vârfuri. Un paralelipiped are trei dimensiuni: lungimea, lățimea și înălțimea. La cub, toate trei sunt egale.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 220, 190, 44), et('e1', 'lungimea', 495, 130, '#bfdbfe', 20), et('e2', 'lățimea', 495, 190, '#fde68a', 20), et('e3', 'înălțimea', 495, 250, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Câte dimensiuni are un paralelipiped?', var: [3, 2, 6], corect: 3, bine: 'Bravo! Lungimea, lățimea și înălțimea.', rau: 'Șase sunt fețele. Dimensiunile sunt trei: lungimea, lățimea și înălțimea.' } },

  // Ce este volumul
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice corp ocupă un loc în spațiu. Măsura locului ocupat de un corp se numește volum. Un dulap are un volum mare, un zar are un volum mic.', s: { obiecte: [{ k: 'd', e: '🗄️', m: 130, x: 200, y: 160, l: 'volum mare' }, { k: 'z', e: '🎲', m: 60, x: 440, y: 190, l: 'volum mic' }] } },
  { c: 'B', poza: 'arata', t: 'Cum comparăm două cutii? Le putem umple cu nisip sau cu boabe și vedem în care încape mai mult. Sau le umplem cu bucăți la fel, de exemplu cuburi egale, și numărăm cuburile.', s: { obiecte: [{ k: 'c1', e: '📦', m: 100, x: 200, y: 150 }, { k: 'c2', e: '🧊', m: 60, x: 420, y: 150, l: 'cuburi egale' }] } },
  { c: 'C', poza: 'gandeste', t: 'Și apa dintr-un pahar are volum? Ea nu are o formă a ei.' },
  { c: 'B', poza: 'arata', t: 'Are! Și apa ocupă loc: ia forma vasului în care o turnăm. La sfârșitul lecției vei vedea cum se leagă cubulețele de mililitri și de litri.', s: { obiecte: [{ k: 'pa', e: '🥛', m: 100, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Ce ne arată volumul unui corp?', var: ['cât loc ocupă în spațiu', 'cât de lungă e o muchie', 'cât de întinsă e o față'], corect: 'cât loc ocupă în spațiu', bine: 'Corect! Volumul arată cât loc ocupă corpul în spațiu.', rau: 'Muchia are o lungime, fața are o arie. Volumul arată cât loc ocupă tot corpul.' } },

  // Unitatea de măsură
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca toți să obținem același rezultat, folosim o unitate la fel pentru toți: cubulețul cu toate muchiile de un centimetru. Se mai numește centimetru cub.', s: { obiecte: [fig('c1', [[0, 0, 0]], 200, 190, 110), et('e1', '1 cubuleț = 1 centimetru cub', 445, 150, '#bbf7d0', 19), et('e2', 'toate muchiile: 1 cm', 445, 220, '#fde68a', 19)] } },
  { c: 'B', poza: 'arata', t: 'Volumul unui corp este numărul de cubulețe de un centimetru din care este construit, așezate fără goluri. Corpul acesta are cinci cubulețe, deci volumul lui este de cinci cubulețe de un centimetru.', s: { obiecte: [fig('c1', COLT, 230, 180, 56), et('e1', 'volumul: 5 cubulețe', 470, 180, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare mărime are unitatea ei: lungimea, centimetrul; aria, pătrățelul de un centimetru; volumul, cubulețul de un centimetru.', s: { obiecte: UNITATI } },
  { c: 'B', q: { text: 'Cu ce unitate măsurăm volumul unei cutii?', var: ['cubulețul de 1 cm', 'pătrățelul de 1 cm', 'centimetrul'], corect: 'cubulețul de 1 cm', bine: 'Corect! Cutia ocupă loc în lungime, în lățime și în înălțime, așa că o umplem cu cubulețe.', rau: 'Centimetrul măsoară o lungime, pătrățelul acoperă o suprafață. Volumul îl umplem cu cubulețe de un centimetru.' } },
  { c: 'B', q: { text: 'Ce volum are scărița?', var: [6, 3, 5], corect: 6, bine: 'Bravo! Trei cubulețe jos, două în mijloc și unul sus: șase.', rau: 'Numărăm pe straturi: trei jos, două în mijloc, unul sus. Trei plus doi plus unu fac șase.' }, s: { obiecte: [fig('s', SCARITA, 312, 170, 56)] } },

  // Volumul paralelipipedului
  { cap: 4, c: 'B', poza: 'arata', t: 'Paralelipipedul acesta are lungimea de patru centimetri, lățimea de trei și înălțimea de doi. Adică patru cubulețe pe un rând, trei rânduri și două straturi.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 220, 190, 44), et('e1', 'lungimea: 4 cm', 495, 130, '#bfdbfe', 20), et('e2', 'lățimea: 3 cm', 495, 190, '#fde68a', 20), et('e3', 'înălțimea: 2 cm', 495, 250, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm cu socoteală. Stratul de jos are trei rânduri a câte patru: douăsprezece cubulețe. Al doilea strat e la fel. Două straturi a câte douăsprezece fac douăzeci și patru.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 220, 160, 40)], creta: ['un strat: 3 × 4 = 12', '2 straturi: 2 × 12 = 24'], cretaY: 300 } },
  { c: 'B', q: { text: 'Mai punem un strat la fel. Ce volum are acum corpul?', rostit: 'Mai punem deasupra încă un strat la fel. Ce volum are acum corpul?', var: [36, 27, 24], corect: 36, bine: 'Bravo! Trei straturi a câte douăsprezece: treizeci și șase de cubulețe.', rau: 'Fiecare strat are douăsprezece cubulețe. Acum sunt trei straturi: trei ori doisprezece fac treizeci și șase.' }, s: { obiecte: [fig('p1', cutie(4, 3, 3), 220, 180, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Cubulețele de pe un rând sunt lungimea, rândurile sunt lățimea, iar straturile sunt înălțimea. Volumul paralelipipedului este lungimea ori lățimea ori înălțimea, în cubulețe de un centimetru.', s: { obiecte: [fig('p1', cutie(4, 3, 3), 220, 160, 40), et('e1', 'V = L × l × h', 312, 340, '#bbf7d0', 24)], creta: ['4 × 3 × 3 = 36 de cubulețe'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu mai număr cubulețele unul câte unul. Înmulțesc cele trei dimensiuni!' },
  { c: 'B', poza: 'arata', t: 'Exact. Paralelipipedul de cinci, doi și trei centimetri: un strat are două rânduri a câte cinci, zece, iar trei straturi fac treizeci. Proba, numărând altfel: privit de sus are zece turnulețe, fiecare de trei cubulețe. Zece ori trei, tot treizeci.', s: { obiecte: [fig('p2', cutie(5, 2, 3), 230, 160, 40)], creta: ['strat cu strat: 3 × 10 = 30', 'proba, pe turnulețe: 10 × 3 = 30'], cretaY: 290 } },
  { c: 'B', q: { text: 'Paralelipiped: lungimea 6 cm, lățimea 2 cm, înălțimea 2 cm. Volumul?', rostit: 'Un paralelipiped are lungimea de șase centimetri, lățimea de doi și înălțimea de doi. Câte cubulețe de un centimetru are volumul lui?', var: [24, 10, 12], corect: 24, bine: 'Corect! Un strat are doi ori șase, douăsprezece cubulețe. Două straturi: douăzeci și patru.', rau: 'Zece iese dacă aduni dimensiunile, douăsprezece e doar un strat. Doi ori șase ori doi fac douăzeci și patru.' }, s: { obiecte: [fig('p2', cutie(6, 2, 2), 312, 170, 40)], creta: [] } },
  { c: 'B', q: { text: 'Un strat are 3 rânduri a câte 5 cubulețe. Sunt 4 straturi. Ce volum are corpul?', rostit: 'Un strat are trei rânduri a câte cinci cubulețe. Corpul are patru straturi. Ce volum are?', var: [60, 15, 12], corect: 60, bine: 'Bravo! Un strat are cincisprezece cubulețe, iar patru straturi fac șaizeci.', rau: 'Cincisprezece este un singur strat. Patru straturi: patru ori cincisprezece, șaizeci.' }, s: { obiecte: [] } },

  // Volumul cubului
  { cap: 5, c: 'B', poza: 'arata', t: 'Cubul are lungimea, lățimea și înălțimea egale, toate cât muchia. Cubul cu muchia de doi centimetri are două rânduri a câte două, patru, și două straturi: opt cubulețe.', s: { obiecte: [fig('p1', cutie(2, 2, 2), 220, 190, 60), et('e1', 'muchia: 2 cm', 470, 160, '#bfdbfe', 22), et('e2', '2 × 2 × 2 = 8', 470, 230, '#bbf7d0', 22)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cubul cu muchia de trei centimetri: un strat are trei ori trei, nouă, iar trei straturi fac douăzeci și șapte de cubulețe. Volumul cubului este muchia ori muchia ori muchia.', s: { obiecte: [fig('p2', cutie(3, 3, 3), 220, 180, 46), et('e1', '3 × 3 × 3 = 27', 470, 180, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Câte cubulețe de 1 cm are cubul cu muchia de 4 cm?', rostit: 'Câte cubulețe de un centimetru are cubul cu muchia de patru centimetri?', var: [64, 16, 12], corect: 64, bine: 'Excelent! Un strat are șaisprezece, iar patru straturi fac șaizeci și patru.', rau: 'Șaisprezece este doar un strat. Cubul are patru straturi: patru ori șaisprezece, șaizeci și patru.' }, s: { obiecte: [fig('p1', cutie(4, 4, 4), 220, 190, 34)] } },
  { c: 'B', poza: 'arata', t: 'Observă cât de repede crește volumul cubului. Muchia de unu, doi, trei și patru centimetri dă unu, opt, douăzeci și șapte și șaizeci și patru de cubulețe. Când muchia se dublează, volumul devine de opt ori mai mare.', s: { obiecte: [], creta: ['muchia 1 cm → 1', 'muchia 2 cm → 8', 'muchia 3 cm → 27', 'muchia 4 cm → 64'], cretaY: 90 } },
  { c: 'B', q: { text: 'Câte cubulețe de 1 cm are cubul cu muchia de 5 cm?', rostit: 'Câte cubulețe de un centimetru are cubul cu muchia de cinci centimetri?', var: [125, 25, 15], corect: 125, bine: 'Bravo! Un strat are douăzeci și cinci, iar cinci straturi fac o sută douăzeci și cinci.', rau: 'Douăzeci și cinci este un strat, cincisprezece iese din adunare. Cinci ori douăzeci și cinci fac o sută douăzeci și cinci.' }, s: { obiecte: [] } },

  // Corpuri din cubulețe
  { cap: 6, c: 'B', poza: 'arata', t: 'Unele corpuri nu sunt paralelipipede. Pe acesta îl despărțim în două paralelipipede: jos, două rânduri a câte patru, opt cubulețe; sus, două rânduri a câte două, patru. În total, douăsprezece.', s: { obiecte: [fig('p2', TREAPTA, 230, 160, 46)], creta: ['jos: 2 × 4 = 8', 'sus: 2 × 2 = 4', 'volumul: 8 + 4 = 12'], cretaY: 270 } },
  { c: 'B', q: { text: 'Jos: un strat de 3 × 3 cubulețe. Sus, peste el: 4 cubulețe. Ce volum are corpul?', rostit: 'Jos este un strat de trei rânduri a câte trei cubulețe. Deasupra lui sunt încă patru cubulețe. Ce volum are corpul?', var: [13, 9, 18], corect: 13, bine: 'Corect! Nouă cubulețe jos și patru sus: treisprezece.', rau: 'Numărăm pe bucăți: jos, trei ori trei, nouă; sus, patru. Nouă plus patru fac treisprezece.' }, s: { obiecte: [fig('p3', [...cutie(3, 3, 1), ...cutie(2, 2, 1).map(([x, y]) => [x, y, 1])], 312, 170, 46)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Regula: când corpul nu e un paralelipiped întreg, îl despărțim în paralelipipede mai mici, aflăm volumul fiecăruia și le adunăm.' },

  // Comparăm volume
  { cap: 7, c: 'B', poza: 'arata', t: 'Ca să comparăm volumele a două corpuri, aflăm câte cubulețe are fiecare. Corpul cu mai multe cubulețe are volumul mai mare.', s: { obiecte: [fig('a', cutie(3, 2, 2), 180, 180, 40), fig('b', cutie(2, 2, 2), 450, 180, 40), et('e1', '12 cubulețe', 180, 300, '#bfdbfe'), et('e2', '8 cubulețe', 450, 300, '#fde68a')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu aceleași douăsprezece cubulețe putem construi corpuri diferite: o placă joasă, o cutie sau un turn. Toate au același volum, pentru că sunt făcute din aceleași cubulețe.', s: { obiecte: [fig('f1', cutie(6, 2, 1), 130, 220, 30), fig('f2', cutie(3, 2, 2), 330, 205, 36), fig('f3', cutie(2, 2, 3), 510, 195, 36), et('e1', '6 × 2 × 1 = 12', 130, 320, '#bfdbfe', 18), et('e2', '3 × 2 × 2 = 12', 330, 320, '#fde68a', 18), et('e3', '2 × 2 × 3 = 12', 510, 320, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'A: 4 × 2 × 2. B: 3 × 3 × 2. C: 5 × 3 × 1. Care are volumul cel mai mare?', rostit: 'Corpul A are patru cubulețe pe rând, două rânduri și două straturi. Corpul B are trei pe rând, trei rânduri și două straturi. Corpul C are cinci pe rând, trei rânduri și un strat. Care are volumul cel mai mare?', var: ['corpul B', 'corpul A', 'corpul C'], corect: 'corpul B', bine: 'Bravo! A are șaisprezece cubulețe, B optsprezece, C cincisprezece.', rau: 'Calculăm: A, patru ori doi ori doi, șaisprezece. B, trei ori trei ori doi, optsprezece. C, cinci ori trei, cincisprezece. Câștigă B.' }, s: { obiecte: [fig('f1', cutie(4, 2, 2), 120, 200, 34), fig('f2', cutie(3, 3, 2), 320, 200, 34), fig('f3', cutie(5, 3, 1), 515, 210, 30), et('e1', 'A', 120, 320, '#bfdbfe', 20), et('e2', 'B', 320, 320, '#fde68a', 20), et('e3', 'C', 515, 320, '#bbf7d0', 20)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci cutia mai înaltă nu are neapărat volumul mai mare?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Nu judecăm după ochi și nici doar după o dimensiune. Le înmulțim pe toate trei și comparăm rezultatele.' },

  // Capcane și aplicații
  { cap: 8, c: 'B', poza: 'gandeste', t: 'Prima capcană: numărăm doar ce vedem. Ana a numărat cubulețele care se văd la cubul cu muchia de trei centimetri și a găsit nouăsprezece. Dar înăuntru și în spate stau ascunse încă opt.', s: { obiecte: [fig('p2', cutie(3, 3, 3), 230, 190, 50)], creta: [] } },
  { c: 'B', q: { text: 'Ana vede 19 cubulețe. Care este volumul cubului cu muchia de 3 cm?', rostit: 'Ana vede nouăsprezece cubulețe. Care este volumul cubului cu muchia de trei centimetri?', var: [27, 19, 9], corect: 27, bine: 'Corect! Trei ori trei ori trei fac douăzeci și șapte. Opt sunt ascunse.', rau: 'Calculul nu ține cont de ce se vede: nouă cubulețe într-un strat, trei straturi, douăzeci și șapte.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: adunăm dimensiunile în loc să le înmulțim. A treia: ne oprim la primul strat. La paralelipipedul de patru, trei și doi centimetri, volumul nu este nouă, nici douăsprezece, ci douăzeci și patru.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 200, 190, 40), et('e1', '4 + 3 + 2 = 9 ✘', 490, 130, '#fecaca', 20), et('e2', '4 × 3 = 12 ✘', 490, 190, '#fecaca', 20), et('e3', '4 × 3 × 2 = 24 ✔', 490, 250, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'O problemă. Bomboanele au forma unui cubuleț de un centimetru. Cutia are, pe dinăuntru, lungimea de șase centimetri, lățimea de patru și înălțimea de doi.', s: { obiecte: [{ k: 'f1', e: '🍬', m: 70, x: 150, y: 150 }, { k: 'f2', e: '🎁', m: 90, x: 312, y: 150 }, et('e1', 'cutia: 6 cm × 4 cm × 2 cm', 312, 270, '#fde68a', 22)], creta: [] } },
  { c: 'B', q: { text: 'Câte bomboane-cubuleț încap în cutia de 6 cm × 4 cm × 2 cm?', rostit: 'Câte bomboane în formă de cubuleț încap în cutia lungă de șase centimetri, lată de patru și înaltă de doi?', var: [48, 24, 12], corect: 48, bine: 'Corect! Un strat are douăzeci și patru, iar două straturi fac patruzeci și opt.', rau: 'Douăzeci și patru este doar stratul de jos. Cutia are două straturi: patruzeci și opt.' } },
  { c: 'B', q: { text: '36 de cubulețe, câte 12 într-un strat. Câte straturi ies?', rostit: 'Avem treizeci și șase de cubulețe și punem câte douăsprezece într-un strat. Câte straturi ies?', var: [3, 4, 12], corect: 3, bine: 'Bravo! Treizeci și șase împărțit la doisprezece fac trei. Proba: trei ori doisprezece, treizeci și șase.', rau: 'Împărțim: treizeci și șase împărțit la doisprezece fac trei straturi.' }, s: { obiecte: [fig('f1', cutie(4, 3, 3), 312, 180, 40)] } },
  { c: 'B', poza: 'arata', t: 'Și o legătură cu lichidele: într-un cubuleț gol cu muchia de un centimetru încape exact un mililitru de apă. Un cub cu muchia de zece centimetri are o mie de cubulețe, deci în el încape un litru.', s: { obiecte: [{ k: 'f1', e: '🧊', l: '1 cubuleț: 1 ml', m: 60, x: 170, y: 150 }, { k: 'f2', e: '🥛', l: '1 000 de cubulețe: 1 l', m: 80, x: 450, y: 150 }], creta: ['10 × 10 × 10 = 1 000 de cubulețe', '1 000 ml = 1 l'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu ce fac cu cele două cutii: le măsor lungimea, lățimea și înălțimea, înmulțesc și compar!' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Volumul arată cât loc ocupă un corp în spațiu.', 'Unitatea: cubulețul cu muchia de un centimetru, centimetrul cub.', 'Un strat: rândurile ori cubulețele de pe un rând.', 'Paralelipipedul: lungimea ori lățimea ori înălțimea.', 'Cubul: muchia ori muchia ori muchia.', 'Corpul din bucăți: aflăm volumul fiecărei bucăți și le adunăm.', 'Numărăm și cubulețele ascunse; înmulțim, nu adunăm.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Volumul unui corp arată cât loc ocupă acesta în spațiu.',
    'Unitatea de măsură: cubulețul cu muchia de 1 cm (centimetrul cub). Volumul = câte astfel de cubulețe formează corpul.',
    'Volumul paralelipipedului = lungimea × lățimea × înălțimea (de exemplu 4 × 3 × 2 = 24 de cubulețe).',
    'Volumul cubului = muchia × muchia × muchia (muchia 2 cm: 8; 3 cm: 27; 4 cm: 64 de cubulețe).',
    'Strat cu strat: un strat = rânduri × cubulețe pe rând; volumul = un strat × numărul de straturi.',
    'Corpurile din bucăți: aflăm volumul fiecărei bucăți și adunăm. Forme diferite pot avea același volum.',
    'În 1 centimetru cub încape 1 ml de apă; în 1 000 de centimetri cubi încape 1 litru.',
  ],
  cuvinte: [
    { cuvant: 'volum', sens: 'cât loc ocupă un corp în spațiu' },
    { cuvant: 'centimetru cub', sens: 'cubulețul cu toate muchiile de 1 cm' },
    { cuvant: 'strat', sens: 'un „etaj” de cubulețe, așezat orizontal' },
    { cuvant: 'dimensiuni', sens: 'lungimea, lățimea și înălțimea unui corp' },
  ],
  intrebari: [
    { q: 'Ce volum are un paralelipiped cu lungimea 5 cm, lățimea 4 cm și înălțimea 2 cm?', r: '5 × 4 × 2 = 40 de cubulețe de 1 cm' },
    { q: 'Câte cubulețe de 1 cm are cubul cu muchia de 3 cm?', r: '3 × 3 × 3 = 27' },
    { q: 'Corpul A are 4 × 3 × 1 cubulețe, corpul B are 2 × 2 × 3. Care are volumul mai mare?', r: 'au același volum: 12 cubulețe' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Află câte cubulețe are un strat, apoi înmulțește cu numărul de straturi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce ne arată volumul unui corp?', null, 'cât loc ocupă', ['cât de lung este', 'câte fețe are'], 'Volumul se referă la tot corpul, în toate direcțiile.'),
    e('Volumul unei cutii îl măsurăm cu…', 'Cu ce măsurăm volumul unei cutii?', 'cubulețe de 1 cm', ['pătrățele de 1 cm', 'rigla'], 'Cutia ocupă loc în toate direcțiile, așa că o umplem cu cubulețe.'),
    e('Un corp are 3 cubulețe jos și 2 deasupra. Ce volum are?', 'Un corp are trei cubulețe jos și două deasupra. Ce volum are?', 5, [6, 3], 'Numără toate cubulețele.'),
    e('3 straturi, fiecare cu 2 rânduri a câte 6 cubulețe. Volumul?', 'Un corp are trei straturi, fiecare cu două rânduri a câte șase cubulețe. Care este volumul?', 36, [12, 11]),
    e('Câte cubulețe de 1 cm are cubul cu muchia de 2 cm?', 'Câte cubulețe de un centimetru are cubul cu muchia de doi centimetri?', 8, [6, 4], 'Un strat are două rânduri a câte două cubulețe, iar cubul are două straturi.'),
    // mediu
    e('Paralelipiped: 5 cm, 3 cm, 2 cm. Câte cubulețe de 1 cm are?', 'Un paralelipiped are lungimea de cinci centimetri, lățimea de trei și înălțimea de doi. Câte cubulețe de un centimetru are?', 30, [10, 15], 'Înmulțește lungimea, lățimea și înălțimea; nu le aduna.'),
    e('Câte cubulețe de 1 cm are cubul cu muchia de 3 cm?', 'Câte cubulețe de un centimetru are cubul cu muchia de trei centimetri?', 27, [9, 19], 'Un strat are nouă cubulețe; cubul are trei straturi.'),
    e('Corpul A: 4 × 3 × 2 cubulețe. Corpul B: 6 × 2 × 2 cubulețe. Ce observi?', 'Corpul A are patru cubulețe pe rând, trei rânduri și două straturi. Corpul B are șase cubulețe pe rând, două rânduri și două straturi. Ce observi?', 'au același volum', ['A e mai mare', 'B e mai mare'], 'Calculează ambele volume, apoi compară-le.'),
    e('Jos: 2 × 5 cubulețe. Sus: 2 × 2 cubulețe. Ce volum are corpul?', 'Jos sunt două rânduri a câte cinci cubulețe, iar deasupra două rânduri a câte două. Ce volum are corpul?', 14, [10, 20], 'Află volumul fiecărei bucăți și adună.'),
    e('Câte cubulețe de 1 cm are cubul cu muchia de 5 cm?', 'Câte cubulețe de un centimetru are cubul cu muchia de cinci centimetri?', 125, [25, 15], 'Un strat are cinci ori cinci cubulețe, iar cubul are cinci straturi.'),
    // de gândire
    e('Ai 40 de cubulețe. Un strat are 4 × 5 cubulețe. Câte straturi construiești?', 'Ai patruzeci de cubulețe. Un strat are patru rânduri a câte cinci cubulețe. Câte straturi construiești?', 2, [4, 8], 'Un strat are douăzeci de cubulețe. Împarte patruzeci la douăzeci.'),
    e('Un acvariu de jucărie are 10 cm × 5 cm × 4 cm. Câți ml de apă încap în el?', 'Un acvariu de jucărie are lungimea de zece centimetri, lățimea de cinci și înălțimea de patru. Câți mililitri de apă încap în el?', '200 ml', ['19 ml', '50 ml'], 'Câte cubulețe de un centimetru încap? În fiecare cubuleț încape un mililitru.'),
    e('Un paralelipiped are volumul de 24 de cubulețe, lungimea 4 cm și lățimea 3 cm. Ce înălțime are?', 'Un paralelipiped are volumul de douăzeci și patru de cubulețe, lungimea de patru centimetri și lățimea de trei. Ce înălțime are?', '2 cm', ['3 cm', '17 cm'], 'Un strat are patru ori trei cubulețe. Câte straturi fac douăzeci și patru?'),
    e('Care are volumul mai mare: cubul cu muchia de 3 cm sau paralelipipedul de 5 × 5 × 1?', 'Care are volumul mai mare: cubul cu muchia de trei centimetri sau paralelipipedul de cinci, cinci și un centimetru?', 'cubul', ['paralelipipedul', 'sunt egale'], 'Cubul are douăzeci și șapte de cubulețe; calculează și paralelipipedul.'),
  ];
}

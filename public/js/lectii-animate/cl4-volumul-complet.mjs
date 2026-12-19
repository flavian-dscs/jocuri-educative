// Matematică, clasa a IV-a (varianta Completă): Volumul cubului și al paralelipipedului, pe larg – unitățile de măsură
// (centimetrul, pătrățelul, cubulețul cu muchia de 1 cm, numit și centimetru cub); dimensiunile paralelipipedului
// (lungime, lățime, înălțime) văzute în cubulețe; strat cu strat: rânduri × cubulețe pe rând × straturi; cubul (muchia 2,
// 3, 4 cm); proba prin numărarea pe turnulețe; corpuri din două paralelipipede; capcanele (cubulețele ascunse, adunarea
// dimensiunilor, numai primul strat); compararea volumelor, forme diferite cu același volum; aplicații (cutia de
// bomboane, câte straturi, legătura cu mililitrul și litrul). Varianta De bază: cl4-volumul. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-volumul-complet', baza: 'cl4-volumul', titlu: 'Volumul cubului și al paralelipipedului, cu cubulețe de 1 cm', icon: '🧊', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-volumul-cub-paralelipiped'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
    c += `<g class="cb">${fata([[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], f)}${fata([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], t)}${fata([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], d)}</g>`;
  }
  return { img: svg(c, W, H), W, H };
};
// paralelipiped: L cubulețe pe un rând, l rânduri, h straturi
const cutie = (L, l, h) => { const r = []; for (let z = 0; z < h; z++) for (let y = 0; y < l; y++) for (let x = 0; x < L; x++) r.push([x, y, z]); return r; };
const fig = (k, cuburi, x, y, s, cul) => { const c = corp(cuburi, s, cul); return { k, img: c.img, m: c.W, h: c.H, x, y }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// un corp din două paralelipipede: stratul de jos 4 × 2, iar deasupra, în stânga, 2 × 2
const TREAPTA = [...cutie(4, 2, 1), ...cutie(2, 2, 1).map(([x, y]) => [x, y, 1])];
const UNITATI = [
  et('u1', '📏 lungimea: centimetrul', 312, 110, '#bfdbfe', 22),
  et('u2', '🟦 suprafața: pătrățelul de 1 cm', 312, 180, '#fde68a', 22),
  et('u3', '🧊 volumul: cubulețul de 1 cm', 312, 250, '#bbf7d0', 22),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm pe larg cât loc ocupă un corp, adică volumul lui. Construim paralelipipede și cuburi din cubulețe, le comparăm și rezolvăm probleme adevărate.', s: { obiecte: [{ k: 'cutie', e: '📦', m: 110, x: 220, y: 170 }, { k: 'zar', e: '🎲', m: 70, x: 420, y: 190 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cu rigla pot măsura cât de lungă e o cutie. Dar cum măsor cât loc ocupă toată?' },
  { c: 'B', poza: 'arata', t: 'Fiecare mărime are unitatea ei. Lungimea o măsurăm în centimetri. Suprafața o acoperim cu pătrățele de un centimetru. Iar volumul îl umplem cu cubulețe care au muchia de un centimetru.', s: { obiecte: UNITATI } },
  { c: 'B', q: { text: 'Cu ce unitate măsurăm volumul unei cutii?', rostit: null, var: ['cubulețul de 1 cm', 'pătrățelul de 1 cm', 'centimetrul'], corect: 'cubulețul de 1 cm', bine: 'Corect! Cutia ocupă loc în toate direcțiile: în lungime, în lățime și în înălțime. De aceea o măsurăm cu cubulețe.', rau: 'Centimetrul măsoară o lungime, pătrățelul acoperă o suprafață. Ca să aflăm cât loc ocupă cutia, o umplem cu cubulețe de un centimetru.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cubulețul nostru are toate cele douăsprezece muchii de câte un centimetru. Se mai numește și centimetru cub. Volumul unui corp este numărul de astfel de cubulețe din care e construit.', s: { obiecte: [fig('c1', [[0, 0, 0]], 200, 190, 110), et('e1', '1 cubuleț = 1 centimetru cub', 460, 150, '#bbf7d0', 20), et('e2', 'toate muchiile: 1 cm', 460, 220, '#fde68a', 20)] } },
  { c: 'B', poza: 'arata', t: 'Un paralelipiped are trei dimensiuni: lungimea, lățimea și înălțimea. Acesta are lungimea de patru centimetri, lățimea de trei și înălțimea de doi. Adică patru cubulețe pe un rând, trei rânduri și două straturi.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 220, 190, 44), et('e1', 'lungimea: 4 cm', 495, 130, '#bfdbfe', 20), et('e2', 'lățimea: 3 cm', 495, 190, '#fde68a', 20), et('e3', 'înălțimea: 2 cm', 495, 250, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm cu socoteală. Stratul de jos are trei rânduri a câte patru cubulețe: douăsprezece. Al doilea strat e la fel. Două straturi a câte douăsprezece fac douăzeci și patru.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 220, 160, 40)], creta: ['un strat: 3 × 4 = 12', '2 straturi: 2 × 12 = 24'], cretaY: 300 } },
  { c: 'B', q: { text: 'Mai punem un strat la fel. Ce volum are acum corpul?', rostit: 'Mai punem deasupra încă un strat la fel. Ce volum are acum corpul?', var: [36, 27, 24], corect: 36, bine: 'Bravo! Trei straturi a câte douăsprezece cubulețe: trei ori doisprezece fac treizeci și șase.', rau: 'Fiecare strat are douăsprezece cubulețe. Acum sunt trei straturi: trei ori doisprezece fac treizeci și șase.' }, s: { obiecte: [fig('p1', cutie(4, 3, 3), 220, 180, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ai observat? Numărul de cubulețe de pe un rând e chiar lungimea, numărul de rânduri e lățimea, iar numărul de straturi e înălțimea. Le înmulțim și aflăm volumul în cubulețe.', s: { obiecte: [fig('p1', cutie(4, 3, 3), 220, 160, 40), et('e1', 'lungimea × lățimea × înălțimea', 312, 340, '#bbf7d0', 22)], creta: ['4 × 3 × 3 = 36 de cubulețe'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu trebuie să număr fiecare cubuleț, unul câte unul. Pot să înmulțesc!' },
  { c: 'B', poza: 'arata', t: 'Cubul este un paralelipiped cu toate muchiile egale, deci are aceeași lungime, lățime și înălțime. Cubul cu muchia de doi centimetri: două rânduri a câte două, adică patru, și două straturi. Are opt cubulețe.', s: { obiecte: [fig('p1', cutie(2, 2, 2), 220, 190, 60), et('e1', 'muchia: 2 cm', 470, 160, '#bfdbfe', 22), et('e2', '2 × 2 × 2 = 8', 470, 230, '#bbf7d0', 22)], creta: [] } },
  { c: 'B', q: { text: 'Câte cubulețe de 1 cm are cubul cu muchia de 4 cm?', rostit: 'Câte cubulețe de un centimetru are cubul cu muchia de patru centimetri?', var: [64, 16, 12], corect: 64, bine: 'Excelent! Un strat are patru ori patru, adică șaisprezece. Patru straturi: patru ori șaisprezece, șaizeci și patru.', rau: 'Șaisprezece este doar un strat: patru ori patru. Cubul are patru straturi, deci patru ori șaisprezece: șaizeci și patru.' }, s: { obiecte: [fig('p1', cutie(4, 4, 4), 220, 190, 34)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Paralelipipedul acesta are lungimea de cinci centimetri, lățimea de doi și înălțimea de trei. Ce volum are?', s: { obiecte: [fig('p2', cutie(5, 2, 3), 230, 190, 40), et('e1', 'lungimea: 5 cm', 500, 130, '#bfdbfe', 20), et('e2', 'lățimea: 2 cm', 500, 190, '#fde68a', 20), et('e3', 'înălțimea: 3 cm', 500, 250, '#bbf7d0', 20)] } },
  { c: 'C', poza: 'gandeste', t: 'Un strat are două rânduri a câte cinci: zece cubulețe. Sunt trei straturi, deci trei ori zece: treizeci de cubulețe.' },
  { c: 'B', poza: 'bucuros', t: 'Corect! Facem și proba, numărând altfel. Privit de sus, corpul are zece turnulețe, fiecare înalt de trei cubulețe. Zece ori trei fac tot treizeci. Ordinea în care înmulțim nu schimbă rezultatul.', s: { obiecte: [fig('p2', cutie(5, 2, 3), 230, 160, 40)], creta: ['strat cu strat: 3 × 10 = 30', 'proba, pe turnulețe: 10 × 3 = 30'], cretaY: 290 } },
  { c: 'B', q: { text: 'Jos: un strat de 2 × 4 cubulețe. Sus, în stânga: un strat de 2 × 2. Care este volumul?', rostit: 'Jos este un strat de două rânduri a câte patru cubulețe. Deasupra, în stânga, este un strat de două rânduri a câte două cubulețe. Care este volumul corpului?', var: [12, 16, 8], corect: 12, bine: 'Bravo! Jos sunt opt cubulețe, sus patru. Opt plus patru fac douăsprezece.', rau: 'Corpul nu e un paralelipiped întreg, așa că numărăm pe bucăți. Jos: doi ori patru, opt cubulețe. Sus: doi ori doi, patru. Împreună: douăsprezece.' }, s: { obiecte: [fig('p2', TREAPTA, 230, 190, 46)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când corpul nu e un paralelipiped întreg, îl despărțim în paralelipipede mai mici. Aflăm volumul fiecăruia și le adunăm. Aici: opt cubulețe jos și patru sus.', s: { obiecte: [fig('p2', TREAPTA, 230, 160, 46)], creta: ['jos: 2 × 4 = 8', 'sus: 2 × 2 = 4', 'volumul: 8 + 4 = 12'], cretaY: 270 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm doar ce vedem. Ana a numărat cubulețele care se văd la acest cub cu muchia de trei centimetri și a găsit nouăsprezece. Dar înăuntru și în spate stau ascunse încă opt.', s: { obiecte: [fig('p2', cutie(3, 3, 3), 230, 190, 50)], creta: [] } },
  { c: 'B', q: { text: 'Ana vede 19 cubulețe. Care este volumul cubului cu muchia de 3 cm?', rostit: 'Ana vede nouăsprezece cubulețe. Care este volumul cubului cu muchia de trei centimetri?', var: [27, 19, 9], corect: 27, bine: 'Corect! Trei ori trei ori trei fac douăzeci și șapte. Nouăsprezece se văd, iar opt sunt ascunse.', rau: 'Calculul nu se încurcă de ce se vede: un strat are nouă cubulețe, iar cubul are trei straturi. Trei ori nouă fac douăzeci și șapte.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: adunăm dimensiunile în loc să le înmulțim. A treia: ne oprim la primul strat. La paralelipipedul de patru, trei și doi centimetri, volumul nu este nouă, nici douăsprezece, ci douăzeci și patru.', s: { obiecte: [fig('p1', cutie(4, 3, 2), 200, 190, 40), et('e1', '4 + 3 + 2 = 9 ✘', 490, 130, '#fecaca', 20), et('e2', '4 × 3 = 12 ✘', 490, 190, '#fecaca', 20), et('e3', '4 × 3 × 2 = 24 ✔', 490, 250, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Câte cubulețe de 1 cm are cubul cu muchia de 2 cm?', rostit: 'Câte cubulețe de un centimetru are cubul cu muchia de doi centimetri?', var: [8, 6, 4], corect: 8, bine: 'Bravo, ai ocolit ambele capcane! Doi ori doi ori doi fac opt.', rau: 'Șase vine din adunare, iar patru este doar un strat. Cubul are două straturi a câte patru cubulețe: opt.' } },
  { c: 'C', poza: 'gandeste', t: 'Număr și cubulețele ascunse, înmulțesc, nu adun, și nu uit de straturile de sus.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cu aceleași douăsprezece cubulețe putem construi corpuri diferite: o placă joasă, o cutie sau un turn. Toate au același volum, pentru că sunt făcute din aceleași cubulețe.', s: { obiecte: [fig('f1', cutie(6, 2, 1), 130, 220, 30), fig('f2', cutie(3, 2, 2), 330, 205, 36), fig('f3', cutie(2, 2, 3), 510, 195, 36), et('e1', '6 × 2 × 1 = 12', 130, 320, '#bfdbfe', 18), et('e2', '3 × 2 × 2 = 12', 330, 320, '#fde68a', 18), et('e3', '2 × 2 × 3 = 12', 510, 320, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'A: 4 × 2 × 2. B: 3 × 3 × 2. C: 5 × 3 × 1. Care are volumul cel mai mare?', rostit: 'Corpul A are patru cubulețe pe rând, două rânduri și două straturi. Corpul B are trei cubulețe pe rând, trei rânduri și două straturi. Corpul C are cinci cubulețe pe rând, trei rânduri și un singur strat. Care are volumul cel mai mare?', var: ['corpul B', 'corpul A', 'corpul C'], corect: 'corpul B', bine: 'Bravo! A are șaisprezece cubulețe, B are optsprezece, C are cincisprezece. Cel mai mare volum îl are B.', rau: 'Calculăm fiecare volum: A, patru ori doi ori doi, șaisprezece. B, trei ori trei ori doi, optsprezece. C, cinci ori trei, cincisprezece. B are cele mai multe cubulețe.' }, s: { obiecte: [fig('f1', cutie(4, 2, 2), 120, 200, 34), fig('f2', cutie(3, 3, 2), 320, 200, 34), fig('f3', cutie(5, 3, 1), 515, 210, 30), et('e1', 'A', 120, 320, '#bfdbfe', 20), et('e2', 'B', 320, 320, '#fde68a', 20), et('e3', 'C', 515, 320, '#bbf7d0', 20)] } },
  { c: 'B', poza: 'arata', t: 'O problemă de la fabrica de bomboane. Bomboanele au forma unui cubuleț de un centimetru. Cutia are, pe dinăuntru, lungimea de șase centimetri, lățimea de patru și înălțimea de doi.', s: { obiecte: [{ k: 'f1', e: '🍬', m: 70, x: 150, y: 150 }, { k: 'f2', e: '🎁', m: 90, x: 312, y: 150 }, et('e1', 'cutia: 6 cm × 4 cm × 2 cm', 312, 270, '#fde68a', 22)] } },
  { c: 'B', q: { text: 'Câte bomboane-cubuleț încap în cutia de 6 cm × 4 cm × 2 cm?', rostit: 'Câte bomboane în formă de cubuleț încap în cutia lungă de șase centimetri, lată de patru și înaltă de doi?', var: [48, 24, 12], corect: 48, bine: 'Corect! Un strat are șase ori patru, douăzeci și patru de bomboane. Două straturi: patruzeci și opt.', rau: 'Douăzeci și patru este doar stratul de jos: șase ori patru. Cutia are două straturi, deci patruzeci și opt de bomboane.' } },
  { c: 'B', poza: 'arata', t: 'Acum invers. Avem treizeci și șase de cubulețe și construim un paralelipiped cu stratul de trei rânduri a câte patru. Câte straturi ies?', s: { obiecte: [fig('f1', cutie(4, 3, 1), 220, 210, 40), { k: 'f2', e: '🧊', l: '36 de cubulețe', m: 60, x: 490, y: 180 }], creta: ['un strat: 3 × 4 = 12', '36 : 12 = ?'], cretaY: 310 } },
  { c: 'B', q: { text: '36 de cubulețe, câte 12 într-un strat. Câte straturi?', rostit: 'Avem treizeci și șase de cubulețe, câte douăsprezece într-un strat. Câte straturi ies?', var: [3, 4, 12], corect: 3, bine: 'Bravo! Treizeci și șase împărțit la doisprezece fac trei. Proba: trei ori doisprezece fac treizeci și șase.', rau: 'Împărțim: treizeci și șase împărțit la doisprezece fac trei. Verificăm: trei straturi a câte douăsprezece fac treizeci și șase.' }, s: { obiecte: [fig('f1', cutie(4, 3, 3), 220, 180, 40), { k: 'f2', e: '🧊', l: '36 de cubulețe', m: 60, x: 490, y: 180 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și o legătură surprinzătoare: într-un cubuleț gol cu muchia de un centimetru încape exact un mililitru de apă. Un cub cu muchia de zece centimetri are o mie de cubulețe, deci în el încape un litru!', s: { obiecte: [{ k: 'f1', e: '🧊', l: '1 cubuleț: 1 ml', m: 60, x: 170, y: 150 }, { k: 'f2', e: '🥛', l: '1 000 de cubulețe: 1 l', m: 80, x: 450, y: 150 }], creta: ['10 × 10 × 10 = 1 000 de cubulețe', '1 000 ml = 1 l'], cretaY: 290 } },
  { c: 'C', poza: 'bucuros', t: 'Deci cu cubulețele pot măsura și cutii, și cât lichid încape în ele!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm și cum comparăm volumele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Volumul, cu cubulețe', randuri: ['Volumul: câte cubulețe de un centimetru are corpul.', 'Un strat: rândurile ori cubulețele de pe rând.', 'Volumul: un strat ori numărul de straturi.', 'Numărăm și cubulețele ascunse; înmulțim, nu adunăm.', 'Forme diferite pot avea același volum.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Află câte cubulețe are un strat, apoi înmulțește cu numărul de straturi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Volumul unei cutii îl măsurăm cu…', 'Cu ce măsurăm volumul unei cutii?', 'cubulețe de 1 cm', ['pătrățele de 1 cm', 'rigla'], 'Cutia ocupă loc în toate direcțiile, așa că o umplem cu cubulețe.'),
    b('3 straturi, fiecare cu 2 rânduri a câte 6 cubulețe. Volumul?', 'Un corp are trei straturi, fiecare cu două rânduri a câte șase cubulețe. Care este volumul?', 36, [12, 11]),
    b('Câte cubulețe de 1 cm are cubul cu muchia de 2 cm?', 'Câte cubulețe de un centimetru are cubul cu muchia de doi centimetri?', 8, [6, 4], 'Un strat are două rânduri a câte două cubulețe, iar cubul are două straturi.'),
    // mediu
    e('Paralelipiped: lungimea 5 cm, lățimea 3 cm, înălțimea 2 cm. Câte cubulețe de 1 cm are?', 'Un paralelipiped are lungimea de cinci centimetri, lățimea de trei și înălțimea de doi. Câte cubulețe de un centimetru are?', 30, [10, 15], 'Înmulțește lungimea, lățimea și înălțimea; nu le aduna.'),
    e('Câte cubulețe de 1 cm are cubul cu muchia de 5 cm?', 'Câte cubulețe de un centimetru are cubul cu muchia de cinci centimetri?', 125, [25, 15], 'Un strat are cinci ori cinci cubulețe, iar cubul are cinci straturi.'),
    e('Corpul A: 4 × 3 × 2 cubulețe. Corpul B: 6 × 2 × 2 cubulețe. Ce observi?', 'Corpul A are patru cubulețe pe rând, trei rânduri și două straturi. Corpul B are șase cubulețe pe rând, două rânduri și două straturi. Ce observi despre volumele lor?', 'au același volum', ['A e mai mare', 'B e mai mare'], 'Calculează ambele volume, apoi compară-le.'),
    // de gândire
    e('Ai 40 de cubulețe. Un strat are 4 × 5 cubulețe. Câte straturi construiești?', 'Ai patruzeci de cubulețe. Un strat are patru rânduri a câte cinci cubulețe. Câte straturi construiești?', 2, [4, 8], 'Un strat are douăzeci de cubulețe. Împarte patruzeci la douăzeci.'),
    e('Un acvariu de jucărie are 10 cm × 5 cm × 4 cm. Câți ml de apă încap în el?', 'Un acvariu de jucărie are lungimea de zece centimetri, lățimea de cinci și înălțimea de patru. Câți mililitri de apă încap în el?', '200 ml', ['19 ml', '50 ml'], 'Câte cubulețe de un centimetru încap? În fiecare cubuleț încape un mililitru.'),
  ];
}

// Matematică, clasa a IV-a: Aria unei suprafețe, pe o rețea de pătrate cu latura de 1 cm: unitatea de măsură (pătratul cu
// latura de 1 cm), numărăm pătrățelele rând cu rând, figuri diferite cu aceeași arie, comparăm arii, la dreptunghi
// observăm rânduri × pătrățele pe rând, aria (suprafața dinăuntru) nu este perimetrul (conturul). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-aria', titlu: 'Aria unei suprafețe, cu pătrățele de 1 cm', icon: '🟦', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-aria-retea'] };
export const CAPITOLE = ['Pornim', 'Numărăm pătrățelele', 'Rânduri și pătrățele', 'Aria și perimetrul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const S = 30; // latura unui pătrățel de 1 cm, în desen
const CUL = { '#': '#60a5fa', '%': '#f472b6', '@': '#fbbf24' };
// O figură pe rețea: câte un șir pe rând; '#', '%', '@' = un pătrățel plin (în culori diferite), '.' = rețea goală.
// m = rânduri și coloane goale în jurul figurii; nr = numerotăm pătrățelele; contur = marginea figurii, îngroșată;
// randuri = rândurile figurii colorate pe rând (ca să se vadă rândurile egale)
const retea = (fig, { m = 1, nr = false, contur = false, randuri = false } = {}) => {
  const lin = fig.length + 2 * m, col = Math.max(...fig.map((r) => r.length)) + 2 * m;
  const W = col * S + 4, H = lin * S + 4, X = (c) => 2 + (c + m) * S, Y = (r) => 2 + (r + m) * S;
  const plin = (r, c) => CUL[fig[r]?.[c]] !== undefined;
  let s = '', k = 0;
  for (let i = 0; i <= col; i++) s += `<line x1="${2 + i * S}" y1="2" x2="${2 + i * S}" y2="${H - 2}" stroke="#fff8dc" stroke-opacity=".35" stroke-width="1.5"/>`;
  for (let j = 0; j <= lin; j++) s += `<line x1="2" y1="${2 + j * S}" x2="${W - 2}" y2="${2 + j * S}" stroke="#fff8dc" stroke-opacity=".35" stroke-width="1.5"/>`;
  fig.forEach((rand, r) => [...rand].forEach((ch, c) => {
    if (!plin(r, c)) return;
    const f = randuri ? (r % 2 ? '#fbbf24' : '#60a5fa') : CUL[ch];
    s += `<rect class="p" x="${X(c)}" y="${Y(r)}" width="${S}" height="${S}" fill="${f}" fill-opacity=".85" stroke="#fff8dc" stroke-width="1.5"/>`;
    if (nr) s += `<text x="${X(c) + S / 2}" y="${Y(r) + S / 2 + 5}" font-size="14" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${++k}</text>`;
  }));
  if (contur) fig.forEach((rand, r) => [...rand].forEach((ch, c) => {
    if (!plin(r, c)) return;
    const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>`;
    if (!plin(r - 1, c)) s += L(X(c), Y(r), X(c) + S, Y(r));
    if (!plin(r + 1, c)) s += L(X(c), Y(r) + S, X(c) + S, Y(r) + S);
    if (!plin(r, c - 1)) s += L(X(c), Y(r), X(c), Y(r) + S);
    if (!plin(r, c + 1)) s += L(X(c) + S, Y(r), X(c) + S, Y(r) + S);
  }));
  return svg(s, W, H);
};
// un pătrățel de 1 cm, mărit, cu latura scrisă
const UNITATE = svg('<rect x="30" y="30" width="100" height="100" fill="#60a5fa" fill-opacity=".85" stroke="#fff8dc" stroke-width="3"/><text x="80" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text><text x="80" y="155" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text>', 160, 165);

// un desen pe tablă: lățimea m (px), înălțimea din viewBox
const fig = (k, img, x = 312, y = 160, m = 260) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

// figurile lecției (numărul pătrățelelor e verificat cu un script)
const STEAG = ['###.', '####', '#...', '#...']; // 3 + 4 + 1 + 1 = 9
const SCARA = ['#..', '##.', '###']; // 6
const FASIE = ['######'], DREPT23 = ['###', '###'], LITERA_L = ['#..', '#..', '####']; // câte 6
const FIG_A = ['####', '###.'], FIG_B = ['##', '##', '##', '##']; // 7 și 8
const D5x3 = ['#####', '#####', '#####']; // 15
const D6x4 = ['######', '######', '######', '######']; // 24
const P4 = ['####', '####', '####', '####']; // 16
const D4x2 = ['####', '####']; // 8
const D5x2 = ['#####', '#####']; // 10

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai comparat două suprafețe acoperindu-le cu pătrățele. Azi îi dăm acestei măsuri numele ei adevărat: aria. Și o măsurăm pe o rețea de pătrățele.' },
  { c: 'C', poza: 'gandeste', t: 'O rețea de pătrățele? Ca foaia din caietul de matematică?' },
  { c: 'B', poza: 'arata', t: 'Seamănă, dar pătrățelele din caiet sunt mai mici. Noi lucrăm pe o rețea în care fiecare pătrățel are latura de un centimetru. Pătratul cu latura de un centimetru este unitatea noastră de măsură pentru arie.', s: { obiecte: [fig('u', UNITATE, 170, 170, 200), fig('r', retea(['....', '....', '....'], { m: 0 }), 450, 170, 220), et('e1', 'unitatea de măsură', 170, 320, '#fde68a'), et('e2', 'rețeaua', 450, 320, '#fde68a')] } },

  // Numărăm pătrățelele
  { cap: 1, c: 'B', poza: 'arata', t: 'Aria unei figuri ne spune cât loc ocupă suprafața ei. O aflăm numărând câte pătrățele de un centimetru o acoperă. Uite un steag desenat pe rețea.', s: { obiecte: [fig('f', retea(STEAG), 312, 160, 210)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm rând cu rând, ca să nu sărim peste niciun pătrățel. Sus sunt trei, apoi patru, apoi unu și încă unu. Trei plus patru plus unu plus unu egal nouă.', s: { obiecte: [fig('f', retea(STEAG, { nr: true }), 312, 140, 190)], creta: ['3 + 4 + 1 + 1 = 9', '!Aria steagului: 9 pătrățele de 1 cm'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ce arie are scărița? Câte pătrățele de 1 cm o acoperă?', rostit: 'Ce arie are scărița? Câte pătrățele de un centimetru o acoperă?', var: [6, 3, 9], corect: 6, bine: 'Bravo! Unu plus doi plus trei egal șase pătrățele.', rau: 'Numărăm pe rânduri: sus unu, apoi doi, jos trei. Unu plus doi plus trei egal șase.' }, s: { obiecte: [fig('f', retea(SCARA), 312, 150, 180)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum privește aceste trei figuri. Una e o fâșie lungă, una e un dreptunghi, una arată ca litera L. Numără pătrățelele fiecăreia.', s: { obiecte: [fig('a1', retea(FASIE), 312, 70, 300), fig('a2', retea(DREPT23), 150, 230, 160), fig('a3', retea(LITERA_L), 440, 240, 190)] } },
  { c: 'C', poza: 'gandeste', t: 'Șase, șase și iar șase! Au forme diferite, dar aceeași arie.', s: { obiecte: [fig('a1', retea(FASIE), 312, 70, 300), fig('a2', retea(DREPT23), 150, 230, 160), fig('a3', retea(LITERA_L), 440, 240, 190), et('e1', '6', 312, 145, '#bbf7d0', 26), et('e2', '6', 150, 330, '#bbf7d0', 26), et('e3', '6', 440, 355, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă tai o figură în bucăți și le așezi altfel, fără să pierzi nimic, aria rămâne aceeași. Contează câte pătrățele sunt, nu cum sunt așezate.' },
  { c: 'B', q: { text: 'Care figură are aria mai mare?', var: ['B', 'A', 'sunt egale'], corect: 'B', bine: 'Corect! A are șapte pătrățele, iar B are opt. Chiar dacă A pare mai lată, B ocupă mai mult loc.', rau: 'Nu ne luăm după cum arată. Numărăm: A are patru plus trei, adică șapte pătrățele. B are patru rânduri a câte două, adică opt.' }, s: { obiecte: [fig('b1', retea(FIG_A), 180, 150, 200), fig('b2', retea(FIG_B), 450, 160, 130), et('e1', 'A', 180, 300, '#bfdbfe', 28), et('e2', 'B', 450, 320, '#fbcfe8', 28)] } },

  // Rânduri și pătrățele
  { cap: 2, c: 'B', poza: 'arata', t: 'La un dreptunghi, pătrățelele stau frumos în rânduri egale. Acest dreptunghi are trei rânduri, cu câte cinci pătrățele pe fiecare rând. Le putem aduna: cinci plus cinci plus cinci.', s: { obiecte: [fig('d', retea(D5x3, { randuri: true }), 312, 130, 260)], creta: ['5 + 5 + 5 = 15'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Mai repede: avem trei rânduri a câte cinci pătrățele, deci înmulțim. Trei ori cinci egal cincisprezece. Aria dreptunghiului este de cincisprezece pătrățele de un centimetru.', s: { creta: ['5 + 5 + 5 = 15', '!3 × 5 = 15 pătrățele'] } },
  { c: 'B', q: { text: 'Dreptunghiul are 4 rânduri a câte 6 pătrățele. Ce arie are?', rostit: 'Dreptunghiul are patru rânduri a câte șase pătrățele. Ce arie are?', var: [24, 10, 20], corect: 24, bine: 'Bravo! Patru ori șase egal douăzeci și patru de pătrățele.', rau: 'Nu adunăm patru cu șase. Avem patru rânduri a câte șase pătrățele: patru ori șase egal douăzeci și patru.' }, s: { obiecte: [fig('d', retea(D6x4, { randuri: true }), 312, 150, 270)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și la un pătrat cu latura de patru centimetri? Pe un rând încap patru pătrățele și sunt patru rânduri. Patru ori patru egal șaisprezece!', s: { obiecte: [fig('d', retea(P4, { randuri: true }), 312, 140, 210)], creta: ['4 × 4 = 16 pătrățele'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Latura de jos îți spune câte pătrățele încap pe un rând. Latura din stânga îți spune câte rânduri sunt. Așa afli aria oricărui dreptunghi desenat pe rețea.' },

  // Aria și perimetrul
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție să nu le încurci! Perimetrul este conturul, drumul de pe marginea figurii, desenat aici cu galben. Aria este suprafața dinăuntru, colorată cu albastru.', s: { obiecte: [fig('d', retea(D4x2, { contur: true }), 312, 130, 260), et('e1', 'perimetrul: marginea', 170, 290, '#fde68a'), et('e2', 'aria: suprafața', 454, 290, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are patru centimetri pe doi centimetri. Perimetrul îl măsurăm în centimetri: doisprezece centimetri. Aria o măsurăm în pătrățele: doi ori patru, opt pătrățele de un centimetru.', s: { obiecte: [fig('d', retea(D4x2, { contur: true }), 312, 100, 230)], creta: ['P = 4 + 2 + 4 + 2 = 12 cm', 'Aria = 2 × 4 = 8 pătrățele de 1 cm'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce măsurăm ca să știm câtă gresie trebuie pentru podeaua băii?', var: ['aria', 'perimetrul'], corect: 'aria', bine: 'Corect! Gresia acoperă toată suprafața podelei, deci ne interesează aria.', rau: 'Gresia acoperă podeaua pe toată suprafața, nu doar pe margine. Ne trebuie aria.' }, s: { obiecte: [{ k: 'g', e: '🛁', m: 110, x: 312, y: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Dreptunghi de 5 cm pe 2 cm. Ce arie are?', rostit: 'Un dreptunghi are cinci centimetri pe doi centimetri. Câte pătrățele de un centimetru are aria lui?', var: [10, 14, 7], corect: 10, bine: 'Bravo! Două rânduri a câte cinci pătrățele: doi ori cinci egal zece.', rau: 'Paisprezece centimetri este perimetrul, marginea. Pentru arie numărăm pătrățelele: două rânduri a câte cinci, adică zece.' }, s: { obiecte: [fig('d', retea(D5x2), 312, 150, 260)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Perimetrul îl măsor pe margine, în centimetri. Aria o număr înăuntru, în pătrățele de un centimetru.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre arie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Aria unei suprafețe', randuri: ['Aria arată cât loc ocupă o suprafață.', 'O măsurăm cu pătratul cu latura de un centimetru.', 'Numărăm pătrățelele rând cu rând.', 'La dreptunghi: rândurile ori pătrățelele de pe un rând.', 'Aria e suprafața dinăuntru, perimetrul e marginea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără pătrățelele de 1 cm. La dreptunghi: rândurile ori pătrățelele de pe un rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un dreptunghi are 4 rânduri a câte 3 pătrățele de 1 cm. Ce arie are?', 'Un dreptunghi are patru rânduri a câte trei pătrățele de un centimetru. Câte pătrățele are aria lui?', 12, [7, 14], 'Patru rânduri a câte trei: înmulțește.'),
    e('O figură are 5 pătrățele pe primul rând, 4 pe al doilea și 2 pe al treilea. Ce arie are?', 'O figură are cinci pătrățele pe primul rând, patru pe al doilea și două pe al treilea. Câte pătrățele are aria ei?', 11, [10, 12], 'Adună pătrățelele de pe toate rândurile.'),
    e('Un pătrat cu latura de 6 cm e desenat pe rețea. Câte pătrățele de 1 cm acoperă?', 'Un pătrat cu latura de șase centimetri e desenat pe rețea. Câte pătrățele de un centimetru acoperă?', 36, [24, 12], 'Șase rânduri a câte șase pătrățele.'),
    e('Un dreptunghi are 7 cm pe 2 cm. Câte pătrățele de 1 cm are aria lui?', 'Un dreptunghi are șapte centimetri pe doi centimetri. Câte pătrățele de un centimetru are aria lui?', 14, [18, 9], 'Optsprezece centimetri ar fi perimetrul. Pentru arie: două rânduri a câte șapte pătrățele.'),
    e('Ce măsurăm ca să știm cât covor acoperă podeaua camerei?', null, 'aria', ['perimetrul', 'lungimea'], 'Covorul acoperă o suprafață, deci ne interesează aria.'),
    e('Figura A: 3 rânduri a câte 4 pătrățele. Figura B: 2 rânduri a câte 6. Care are aria mai mare?', 'Figura A are trei rânduri a câte patru pătrățele. Figura B are două rânduri a câte șase. Care are aria mai mare?', 'sunt egale', ['A', 'B'], 'Calculează aria fiecăreia: trei ori patru și doi ori șase.'),
  ];
}

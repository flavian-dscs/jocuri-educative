// Matematică, clasa a IV-a (varianta Completă): Aria unei suprafețe, pe o rețea de pătrate cu latura de 1 cm – ce este o
// suprafață și de ce ne trebuie o unitate de măsură la fel pentru toți; definiția ariei (pătrățele care acoperă figura fără
// goluri și fără suprapuneri); numărăm rând cu rând; dreptunghiul: rânduri × pătrățele pe rând, pe rânduri sau pe coloane;
// figuri compuse: le descompunem în dreptunghiuri sau completăm până la un dreptunghi și scădem (două căi = verificare);
// jumătățile de pătrățel; estimarea ariei unei figuri rotunjite (lacul); capcanele (aceeași arie, perimetre diferite și
// invers; pătrățele numărate de două ori; aria nu se scrie în centimetri); aplicații: mozaicul cu un loc gol, aria palmei.
// Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-aria-complet', baza: 'cl4-aria', titlu: 'Aria unei suprafețe, cu pătrățele de 1 cm', icon: '🟦', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-aria-retea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const S = 30; // latura unui pătrățel de 1 cm, în desen
const CUL = { '#': '#60a5fa', '%': '#f472b6', '@': '#fbbf24', '&': '#34d399' };
// O figură pe rețea: câte un șir pe rând.
//   '#', '%', '@', '&' = un pătrățel plin (în culori diferite); '.' = rețea goală;
//   'L', 'R', 'l', 'r' = o jumătate de pătrățel, tăiat pe diagonală (triunghiul de jos-stânga, jos-dreapta, sus-stânga, sus-dreapta);
//   'o' = un loc gol, conturat punctat (nu face parte din figură).
// Opțiuni: m = rânduri și coloane goale în jur; nr = numerotăm pătrățelele; contur = marginea figurii, îngroșată;
// jum = culoarea jumătăților; lac = [cx, cy, a, b] o elipsă (în pătrățele); cu puncte = true, un punct în pătrățelele
// acoperite în întregime (albastru) și în cele acoperite mai mult de jumătate (portocaliu)
const retea = (fig, { m = 1, nr = false, contur = false, jum = '#f472b6', lac = null, puncte = false } = {}) => {
  const lin = fig.length + 2 * m, col = Math.max(...fig.map((r) => r.length)) + 2 * m;
  const W = col * S + 4, H = lin * S + 4, X = (c) => 2 + (c + m) * S, Y = (r) => 2 + (r + m) * S;
  const plin = (r, c) => CUL[fig[r]?.[c]] !== undefined;
  let s = '', k = 0;
  for (let i = 0; i <= col; i++) s += `<line x1="${2 + i * S}" y1="2" x2="${2 + i * S}" y2="${H - 2}" stroke="#fff8dc" stroke-opacity=".35" stroke-width="1.5"/>`;
  for (let j = 0; j <= lin; j++) s += `<line x1="2" y1="${2 + j * S}" x2="${W - 2}" y2="${2 + j * S}" stroke="#fff8dc" stroke-opacity=".35" stroke-width="1.5"/>`;
  fig.forEach((rand, r) => [...rand].forEach((ch, c) => {
    const x = X(c), y = Y(r);
    if (plin(r, c)) {
      s += `<rect class="p" x="${x}" y="${y}" width="${S}" height="${S}" fill="${CUL[ch]}" fill-opacity=".85" stroke="#fff8dc" stroke-width="1.5"/>`;
      if (nr) s += `<text x="${x + S / 2}" y="${y + S / 2 + 5}" font-size="14" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${++k}</text>`;
    }
    const tri = { L: [[x, y], [x, y + S], [x + S, y + S]], R: [[x + S, y], [x + S, y + S], [x, y + S]], l: [[x, y], [x + S, y], [x, y + S]], r: [[x, y], [x + S, y], [x + S, y + S]] }[ch];
    if (tri) s += `<polygon class="h" points="${tri.map((p) => p.join(',')).join(' ')}" fill="${jum}" fill-opacity=".85" stroke="#fff8dc" stroke-width="1.5"/>`;
    if (ch === 'o') s += `<rect class="g" x="${x + 2}" y="${y + 2}" width="${S - 4}" height="${S - 4}" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="4 4"/>`;
  }));
  if (contur) fig.forEach((rand, r) => [...rand].forEach((ch, c) => {
    if (!plin(r, c)) return;
    const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>`;
    if (!plin(r - 1, c)) s += L(X(c), Y(r), X(c) + S, Y(r));
    if (!plin(r + 1, c)) s += L(X(c), Y(r) + S, X(c) + S, Y(r) + S);
    if (!plin(r, c - 1)) s += L(X(c), Y(r), X(c), Y(r) + S);
    if (!plin(r, c + 1)) s += L(X(c) + S, Y(r), X(c) + S, Y(r) + S);
  }));
  if (lac) {
    const [cx, cy, a, b] = lac, N = 24;
    s += `<ellipse cx="${2 + cx * S}" cy="${2 + cy * S}" rx="${a * S}" ry="${b * S}" fill="#38bdf8" fill-opacity=".55" stroke="#fff8dc" stroke-width="2.5"/>`;
    if (puncte) for (let c = 0; c < col; c++) for (let r = 0; r < lin; r++) {
      let n = 0;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (((c + (i + 0.5) / N - cx) / a) ** 2 + ((r + (j + 0.5) / N - cy) / b) ** 2 <= 1) n++;
      if (n === N * N) s += `<circle class="di" cx="${2 + (c + 0.5) * S}" cy="${2 + (r + 0.5) * S}" r="5" fill="#1e3a8a"/>`;
      else if (n * 2 > N * N) s += `<circle class="dp" cx="${2 + (c + 0.5) * S}" cy="${2 + (r + 0.5) * S}" r="5" fill="#f59e0b"/>`;
    }
  }
  return svg(s, W, H);
};
// un pătrățel de 1 cm, mărit, cu latura scrisă; împărțit punctat în cele patru pătrățele mici din caiet
const UNITATE = svg('<rect x="30" y="30" width="100" height="100" fill="#60a5fa" fill-opacity=".85" stroke="#fff8dc" stroke-width="3"/><text x="80" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text><text x="80" y="155" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text>', 160, 165);
const CAIET = svg('<rect x="30" y="30" width="100" height="100" fill="#60a5fa" fill-opacity=".85" stroke="#fff8dc" stroke-width="3"/><line x1="80" y1="30" x2="80" y2="130" stroke="#fff8dc" stroke-width="2" stroke-dasharray="6 5"/><line x1="30" y1="80" x2="130" y2="80" stroke="#fff8dc" stroke-width="2" stroke-dasharray="6 5"/><text x="80" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text>', 160, 140);

const fig = (k, img, x = 312, y = 160, m = 260) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

// figurile lecției (ariile sunt verificate cu un script)
const BARCA = ['..#...', '..##..', '######', '.####.']; // 1 + 2 + 6 + 4 = 13
const D7x4 = Array(4).fill('#######'); // 28
const P5 = Array(5).fill('#####'); // 25
const L_DOUA = ['##....', '##....', '##....', '%%%%%%', '%%%%%%']; // 6 + 12 = 18
const L_COMPLETAT = ['##oooo', '##oooo', '##oooo', '######', '######']; // 30 − 12 = 18
const DREPT_SI_PATRAT = ['####..', '####%%', '####%%']; // 12 + 4 = 16
const CASA = ['.RL.', 'R%%L', '####', '####', '####']; // 14 întregi + 4 jumătăți = 16
const TRIUNGHI = ['L...', '#L..', '##L.', '###L']; // 6 întregi + 4 jumătăți = 8
const LAC = Array(6).fill('........'); // lacul: 16 pătrățele întregi, 8 acoperite mai mult de jumătate
const LAC_OPT = { m: 0, lac: [4, 3, 3.4, 2.4], puncte: true };
const FASIE = ['######'], D3x2 = ['###', '###']; // aria 6, perimetrele 14 cm și 10 cm
const D5x1 = ['#####'], P3 = ['###', '###', '###']; // perimetrul 12 cm, ariile 5 și 9
const D4x3 = ['####', '####', '####']; // 12
const MOZAIC = ['#%@&#%@&', '%@&#%@&#', '@&#%@&#%', '&#%@&#%@', '#%@&#%@&']; // 40
const MOZAIC_POZA = ['#%@&#%@&', '%@&oo@&#', '@&#oo&#%', '&#%@&#%@', '#%@&#%@&']; // 40 − 4 = 36

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg despre arie: cum o numărăm, cum o calculăm la dreptunghi, cum o estimăm la figurile rotunjite și cum o deosebim de perimetru.' },
  { c: 'C', poza: 'gandeste', t: 'Dar ce este, de fapt, o suprafață?' },
  { c: 'B', poza: 'arata', t: 'Suprafața este fața întinsă a unui lucru: tăblia mesei, o foaie, un perete, podeaua. Când zugrăvim un perete sau punem gresie, vrem să știm cât de întinsă este suprafața. Această măsură se numește arie.', s: { obiecte: [{ k: 'o1', e: '🖼️', m: 80, x: 130, y: 150, l: 'un tablou' }, { k: 'o2', e: '🪟', m: 80, x: 312, y: 150, l: 'o fereastră' }, { k: 'o3', e: '📄', m: 80, x: 494, y: 150, l: 'o foaie' }] } },
  { c: 'B', poza: 'arata', t: 'Ca să măsurăm aria, ne trebuie o unitate de măsură la fel pentru toți: pătratul cu latura de un centimetru. Pătrățelele din caietul de matematică sunt mai mici: patru dintre ele, puse două câte două, fac un pătrat de un centimetru.', s: { obiecte: [fig('u', UNITATE, 180, 170, 200), fig('cai', CAIET, 444, 160, 200), et('e1', 'unitatea de măsură', 180, 320, '#fde68a'), et('e2', '4 pătrățele de caiet', 444, 320, '#fde68a')] } },
  { c: 'B', q: { text: 'De ce măsurăm aria cu pătrățele egale, nu cu bucăți de mărimi diferite?', var: ['ca să putem compara', 'ca să arate frumos', 'ca să fie mai multe'], corect: 'ca să putem compara', bine: 'Corect! Dacă unitatea e aceeași, orice copil care numără pe aceeași figură obține același rezultat, iar două figuri se pot compara.', rau: 'Cu bucăți de mărimi diferite, fiecare ar obține alt rezultat. Pătratul cu latura de un centimetru e la fel pentru toți, deci ne permite să comparăm.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Aria unei figuri este numărul de pătrate cu latura de un centimetru care o acoperă în întregime, fără goluri și fără să se suprapună.', s: { obiecte: [], creta: ['Aria = câte pătrate cu latura de 1 cm', 'acoperă figura, fără goluri', 'și fără suprapuneri'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: o barcă desenată pe rețea. Numărăm rând cu rând, de sus în jos: unu, doi, șase și patru. Unu plus doi plus șase plus patru egal treisprezece.', s: { obiecte: [fig('f', retea(BARCA, { nr: true }), 312, 120, 240)], creta: ['1 + 2 + 6 + 4 = 13', '!Aria bărcii: 13 pătrățele de 1 cm'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: un dreptunghi de șapte centimetri pe patru centimetri. Pe un rând încap șapte pătrățele, iar rânduri sunt patru. Patru rânduri a câte șapte: patru ori șapte egal douăzeci și opt.', s: { obiecte: [fig('f', retea(D7x4), 312, 120, 270)], creta: ['4 × 7 = 28 pătrățele'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Putem număra și pe coloane: șapte coloane a câte patru pătrățele. Șapte ori patru tot douăzeci și opt. Știi de ce? Înmulțirea este comutativă: dacă schimbăm ordinea factorilor, produsul rămâne același.', s: { creta: ['4 × 7 = 28 pătrățele', '7 × 4 = 28 pătrățele'] } },
  { c: 'B', q: { text: 'Un pătrat cu latura de 5 cm e desenat pe rețea. Ce arie are?', rostit: 'Un pătrat cu latura de cinci centimetri e desenat pe rețea. Câte pătrățele de un centimetru are aria lui?', var: [25, 20, 10], corect: 25, bine: 'Bravo! Cinci rânduri a câte cinci pătrățele: cinci ori cinci egal douăzeci și cinci.', rau: 'Douăzeci de centimetri ar fi perimetrul. Aria: cinci rânduri a câte cinci pătrățele, cinci ori cinci egal douăzeci și cinci.' }, s: { obiecte: [fig('f', retea(P5), 312, 150, 220)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Al treilea exemplu: o figură compusă, ca un L mare. O descompunem în două dreptunghiuri. Partea roz are două rânduri a câte șase: doisprezece. Partea albastră are trei rânduri a câte două: șase. Împreună, optsprezece.', s: { obiecte: [fig('f', retea(L_DOUA), 312, 125, 230)], creta: ['3 × 2 = 6', '2 × 6 = 12', '!6 + 12 = 18 pătrățele'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Verificăm pe altă cale. Completăm figura până la un dreptunghi de șase pe cinci: treizeci de pătrățele. Locul adăugat, punctat, are trei rânduri a câte patru: doisprezece. Treizeci minus doisprezece egal optsprezece. Același rezultat!', s: { obiecte: [fig('f', retea(L_COMPLETAT), 312, 125, 230)], creta: ['5 × 6 = 30', '3 × 4 = 12', '!30 − 12 = 18 pătrățele'] } },
  { c: 'B', q: { text: 'Figura e făcută dintr-un dreptunghi de 4 cm pe 3 cm și un pătrat de 2 cm. Ce arie are?', rostit: 'Figura e făcută dintr-un dreptunghi de patru centimetri pe trei centimetri și un pătrat cu latura de doi centimetri. Câte pătrățele are aria ei?', var: [16, 14, 12], corect: 16, bine: 'Corect! Dreptunghiul are trei ori patru, doisprezece pătrățele, iar pătratul are doi ori doi, patru. Doisprezece plus patru egal șaisprezece.', rau: 'Calculăm fiecare parte: dreptunghiul, trei ori patru egal doisprezece; pătratul, doi ori doi egal patru. Apoi adunăm: șaisprezece.' }, s: { obiecte: [fig('f', retea(DREPT_SI_PATRAT), 312, 140, 250)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Uite o căsuță pe rețea. Acoperișul are și pătrățele tăiate în două, pe diagonală. Cum îi afli aria?', s: { obiecte: [fig('f', retea(CASA), 312, 150, 200)] } },
  { c: 'C', poza: 'gandeste', t: 'Pătrățelele întregi le număr ușor: sunt paisprezece. Dar ce fac cu bucățile tăiate?' },
  { c: 'B', poza: 'arata', t: 'Fiecare bucată este o jumătate de pătrățel. Două jumătăți fac un pătrățel întreg. Acoperișul are patru jumătăți, adică două pătrățele. Paisprezece plus doi egal șaisprezece.', s: { creta: ['14 pătrățele întregi', '4 jumătăți = 2 pătrățele', '!14 + 2 = 16 pătrățele'], cretaY: 290 } },
  { c: 'B', q: { text: 'Triunghiul are 6 pătrățele întregi și 4 jumătăți. Ce arie are?', rostit: 'Triunghiul are șase pătrățele întregi și patru jumătăți. Câte pătrățele are aria lui?', var: [8, 10, 6], corect: 8, bine: 'Bravo! Patru jumătăți fac două pătrățele. Șase plus doi egal opt.', rau: 'O jumătate nu este un pătrățel întreg. Patru jumătăți fac doar două pătrățele: șase plus doi egal opt.' }, s: { obiecte: [fig('f', retea(TRIUNGHI, { jum: '#60a5fa' }), 312, 150, 200)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unele figuri au margini rotunjite, ca un lac sau o frunză. Pe ele nu le putem număra exact. Le putem însă estima aria, adică o putem afla cu aproximație.', s: { obiecte: [fig('lac', retea(LAC, { m: 0, lac: [4, 3, 3.4, 2.4] }), 312, 150, 300)] } },
  { c: 'B', poza: 'arata', t: 'Cum estimăm? Numărăm pătrățelele acoperite în întregime: le-am marcat cu albastru. Apoi, dintre cele tăiate de mal, le numărăm doar pe cele acoperite mai mult de jumătate, marcate cu portocaliu. Pe celelalte le lăsăm deoparte.', s: { obiecte: [fig('lac', retea(LAC, LAC_OPT), 312, 130, 280), et('e1', '● întregi: 16', 180, 300, '#bfdbfe'), et('e2', '● peste jumătate: 8', 444, 300, '#fde68a')] } },
  { c: 'B', q: { text: 'Lacul acoperă 16 pătrățele întregi și 8 pătrățele mai mult de jumătate. Cam ce arie are?', rostit: 'Lacul acoperă șaisprezece pătrățele întregi și opt pătrățele mai mult de jumătate. Cam câte pătrățele are aria lui?', var: [24, 16, 8], corect: 24, bine: 'Corect! Șaisprezece plus opt egal douăzeci și patru. Aria lacului este de aproximativ douăzeci și patru de pătrățele.', rau: 'Adunăm pătrățelele întregi cu cele acoperite mai mult de jumătate: șaisprezece plus opt, cam douăzeci și patru.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: aria nu este perimetrul. Perimetrul este conturul și se măsoară în centimetri. Aria este suprafața dinăuntru și se măsoară în pătrate cu latura de un centimetru.', s: { obiecte: [fig('f', retea(D4x3, { contur: true }), 312, 130, 230), et('e1', 'perimetrul: marginea', 170, 300, '#fde68a'), et('e2', 'aria: suprafața', 454, 300, '#bfdbfe')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uite două dreptunghiuri cu aceeași arie, șase pătrățele. Fâșia lungă are perimetrul de paisprezece centimetri, iar dreptunghiul de trei pe doi are perimetrul de zece centimetri. Aceeași arie nu înseamnă același perimetru!', s: { obiecte: [fig('a1', retea(FASIE, { contur: true }), 170, 120, 260), fig('a2', retea(D3x2, { contur: true }), 470, 120, 160)], creta: ['fâșia: aria 6, P = 14 cm', 'dreptunghiul: aria 6, P = 10 cm'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dreptunghiul de 5 cm pe 1 cm și pătratul de 3 cm au același perimetru, 12 cm. Care are aria mai mare?', rostit: 'Un dreptunghi de cinci centimetri pe un centimetru și un pătrat cu latura de trei centimetri au același perimetru, doisprezece centimetri. Care are aria mai mare?', var: ['pătratul', 'dreptunghiul', 'sunt egale'], corect: 'pătratul', bine: 'Bravo! Pătratul are trei ori trei, nouă pătrățele, iar dreptunghiul doar cinci. Același perimetru nu înseamnă aceeași arie.', rau: 'Numărăm pătrățelele: dreptunghiul are un rând de cinci, adică cinci. Pătratul are trei rânduri a câte trei, adică nouă. Pătratul are aria mai mare.' }, s: { obiecte: [fig('a1', retea(D5x1, { contur: true }), 170, 130, 230), fig('a2', retea(P3, { contur: true }), 470, 140, 170)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: numărăm un pătrățel de două ori sau sărim peste unul. Ca să nu greșim, numărăm pe rânduri, de sus în jos, și scriem câte pătrățele are fiecare rând. La final adunăm.', s: { obiecte: [fig('f', retea(BARCA, { nr: true }), 312, 120, 240)], creta: ['rândul 1: 1, rândul 2: 2, rândul 3: 6, rândul 4: 4', '1 + 2 + 6 + 4 = 13'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: jumătățile nu se numără ca pătrățele întregi. Două jumătăți fac un singur pătrățel.', s: { obiecte: [fig('f', retea(CASA), 312, 130, 180)], creta: ['greșit: 14 + 4 = 18', 'corect: 14 + 2 = 16'], cretaY: 290 } },
  { c: 'B', q: { text: 'Matei scrie: „Aria dreptunghiului este 12 cm.” Ce a greșit?', rostit: 'Matei scrie: aria dreptunghiului este doisprezece centimetri. Ce a greșit?', var: ['unitatea de măsură', 'calculul', 'nimic'], corect: 'unitatea de măsură', bine: 'Corect! Centimetrul măsoară o lungime. Aria se scrie în pătrate cu latura de un centimetru: douăsprezece pătrățele.', rau: 'Centimetrul măsoară lungimi, cum e perimetrul. Aria o scriem în pătrate cu latura de un centimetru: douăsprezece pătrățele de un centimetru.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ioana face un mozaic. Are o plăcuță de opt centimetri pe cinci centimetri și o acoperă cu pietricele pătrate, cu latura de un centimetru. Câte pietricele îi trebuie ca s-o acopere toată?', s: { obiecte: [fig('f', retea(MOZAIC), 312, 150, 300)] } },
  { c: 'B', q: { text: '5 × 8 = ? Câte pietricele îi trebuie Ioanei?', rostit: 'Cinci rânduri a câte opt pietricele. Câte pietricele îi trebuie Ioanei?', var: [40, 26, 13], corect: 40, bine: 'Bravo! Cinci ori opt egal patruzeci de pietricele.', rau: 'Douăzeci și șase de centimetri ar fi perimetrul plăcuței. Pietricelele acoperă suprafața: cinci rânduri a câte opt, adică patruzeci.' }, s: { creta: ['5 × 8 = ?'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'În mijloc, Ioana lasă un loc pentru o poză: un pătrat cu latura de doi centimetri, fără pietricele. Locul ocupă doi ori doi, patru pătrățele. Atunci îi trebuie patruzeci minus patru, adică treizeci și șase de pietricele.', s: { obiecte: [fig('f', retea(MOZAIC_POZA), 312, 140, 280)], creta: ['5 × 8 = 40', '2 × 2 = 4', '!40 − 4 = 36 de pietricele'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'O provocare pentru acasă: așază palma pe o foaie cu rețea de un centimetru și contureaz-o cu creionul. Apoi estimează-i aria, ca la lac: pătrățelele întregi, plus cele acoperite mai mult de jumătate.', s: { obiecte: [{ k: 'p1', e: '✋', m: 110, x: 230, y: 160 }, { k: 'p2', e: '✏️', m: 80, x: 420, y: 170 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am încercat! Mi-au ieșit cam nouăzeci de pătrățele. Palma mea ocupă mai mult loc decât credeam.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Fiecare palmă e altfel, așa că rezultatele diferă de la un copil la altul. Important este să numeri cu grijă și să spui că rezultatul e aproximativ.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am aflat despre arie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Aria unei suprafețe', randuri: ['Aria arată câte pătrate cu latura de un centimetru acoperă figura.', 'La dreptunghi: numărul de rânduri ori pătrățelele de pe un rând.', 'Figura compusă o împărțim în dreptunghiuri. Două jumătăți fac un pătrățel.', 'La marginile rotunjite estimăm: întregi plus cele acoperite peste jumătate.', 'Aria e suprafața dinăuntru, perimetrul e marginea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără pătrățelele de 1 cm rând cu rând. La dreptunghi: rândurile ori pătrățelele de pe un rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un dreptunghi are 3 rânduri a câte 8 pătrățele de 1 cm. Ce arie are?', 'Un dreptunghi are trei rânduri a câte opt pătrățele de un centimetru. Câte pătrățele are aria lui?', 24, [11, 22], 'Trei rânduri a câte opt: înmulțește.'),
    b('O figură are pe rânduri 2, 5, 5 și 3 pătrățele. Ce arie are?', 'O figură are pe rânduri două, cinci, cinci și trei pătrățele. Câte pătrățele are aria ei?', 15, [14, 4], 'Adună pătrățelele de pe toate rândurile.'),
    b('Ce ne arată aria unei figuri?', null, 'cât loc ocupă suprafața', ['lungimea marginii', 'câte colțuri are'], 'Aria măsoară suprafața dinăuntru, perimetrul măsoară marginea.'),
    // mediu
    e('O figură are 12 pătrățele întregi și 6 jumătăți. Ce arie are?', 'O figură are douăsprezece pătrățele întregi și șase jumătăți de pătrățel. Câte pătrățele are aria ei?', 15, [18, 12], 'Două jumătăți fac un pătrățel întreg.'),
    e('Un dreptunghi are 9 cm pe 4 cm. Câte pătrățele de 1 cm are aria lui?', 'Un dreptunghi are nouă centimetri pe patru centimetri. Câte pătrățele de un centimetru are aria lui?', 36, [26, 13], 'Douăzeci și șase de centimetri ar fi perimetrul. Pentru arie: patru rânduri a câte nouă.'),
    e('O figură e formată dintr-un dreptunghi de 5 cm pe 2 cm și un pătrat de 3 cm. Ce arie are?', 'O figură e formată dintr-un dreptunghi de cinci centimetri pe doi centimetri și un pătrat cu latura de trei centimetri. Câte pătrățele are aria ei?', 19, [15, 25], 'Află aria fiecărei părți, apoi adună: doi ori cinci și trei ori trei.'),
    // de gândire
    e('Un pătrat are aria de 49 de pătrățele de 1 cm. Ce latură are?', 'Un pătrat are aria de patruzeci și nouă de pătrățele de un centimetru. Ce latură are?', '7 cm', ['49 cm', '12 cm'], 'Caută numărul care, înmulțit cu el însuși, dă patruzeci și nouă.'),
    e('Dreptunghiurile de 6 cm pe 2 cm și de 4 cm pe 3 cm au…', 'Un dreptunghi are șase centimetri pe doi centimetri, iar altul are patru centimetri pe trei centimetri. Ce au la fel?', 'aceeași arie', ['același perimetru', 'nimic la fel'], 'Calculează la fiecare aria (rânduri ori pătrățele) și perimetrul (suma laturilor).'),
  ];
}

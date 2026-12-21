// Matematică, clasa a IV-a (varianta Integrală): Aria unei suprafețe, pe o rețea de pătrate cu latura de 1 cm – toată
// lecția de la școală, spusă concis. Ce știm deja: figurile plane, perimetrul (marginea, în cm), înmulțirea ca adunare
// repetată. Ce este suprafața și aria; compararea suprafețelor prin suprapunere și prin acoperire cu bucăți la fel.
// Unitatea de măsură: pătratul cu latura de 1 cm (numit și centimetru pătrat), pătrățelele caietului; definiția ariei
// (acoperire fără goluri și fără suprapuneri), numărarea rând cu rând; aceeași arie la forme diferite. Dreptunghiul:
// rânduri × pătrățele pe rând (pe rânduri sau pe coloane), pătratul, problema inversă (câte rânduri). Figuri compuse:
// descompunere sau completare și scădere; jumătățile de pătrățel. Estimarea ariei (lacul, palma). Capcane (arie / perimetru,
// numărare dublă, jumătățile, unitatea). Aplicații (mozaicul cu loc gol, compararea a două etichete). Profesor: Cifo.
// Variantele De bază și Completă: cl4-aria(-complet).
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-aria-integral', baza: 'cl4-aria', titlu: 'Aria unei suprafețe, cu pătrățele de 1 cm', icon: '🟦', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-aria-retea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Suprafața și aria', 'Unitatea de măsură', 'Aria dreptunghiului', 'Figuri compuse și jumătăți', 'Estimăm aria', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const S = 30; // latura unui pătrățel de 1 cm, în desen
const CUL = { '#': '#60a5fa', '%': '#f472b6', '@': '#fbbf24', '&': '#34d399' };
// O figură pe rețea, câte un șir pe rând: '#', '%', '@', '&' = pătrățel plin; '.' = rețea goală; 'L', 'R', 'l', 'r' =
// jumătate de pătrățel, tăiat pe diagonală (jos-stânga, jos-dreapta, sus-stânga, sus-dreapta); 'o' = loc gol, punctat.
// Opțiuni: m = margine goală; nr = numerotăm pătrățelele; contur = marginea, îngroșată; jum = culoarea jumătăților;
// lac = [cx, cy, a, b] o elipsă; puncte = un punct în pătrățelele acoperite întreg (albastru) sau peste jumătate (portocaliu).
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
      s += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${CUL[ch]}" fill-opacity=".85" stroke="#fff8dc" stroke-width="1.5"/>`;
      if (nr) s += `<text x="${x + S / 2}" y="${y + S / 2 + 5}" font-size="14" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${++k}</text>`;
    }
    const tri = { L: [[x, y], [x, y + S], [x + S, y + S]], R: [[x + S, y], [x + S, y + S], [x, y + S]], l: [[x, y], [x + S, y], [x, y + S]], r: [[x, y], [x + S, y], [x + S, y + S]] }[ch];
    if (tri) s += `<polygon points="${tri.map((p) => p.join(',')).join(' ')}" fill="${jum}" fill-opacity=".85" stroke="#fff8dc" stroke-width="1.5"/>`;
    if (ch === 'o') s += `<rect x="${x + 2}" y="${y + 2}" width="${S - 4}" height="${S - 4}" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="4 4"/>`;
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
      if (n === N * N) s += `<circle cx="${2 + (c + 0.5) * S}" cy="${2 + (r + 0.5) * S}" r="5" fill="#1e3a8a"/>`;
      else if (n * 2 > N * N) s += `<circle cx="${2 + (c + 0.5) * S}" cy="${2 + (r + 0.5) * S}" r="5" fill="#f59e0b"/>`;
    }
  }
  return svg(s, W, H);
};
// pătratul cu latura de 1 cm, mărit; și împărțit în cele patru pătrățele mici din caiet
const UNITATE = svg('<rect x="30" y="30" width="100" height="100" fill="#60a5fa" fill-opacity=".85" stroke="#fff8dc" stroke-width="3"/><text x="80" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text><text x="80" y="155" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text>', 160, 165);
const CAIET = svg('<rect x="30" y="30" width="100" height="100" fill="#60a5fa" fill-opacity=".85" stroke="#fff8dc" stroke-width="3"/><line x1="80" y1="30" x2="80" y2="130" stroke="#fff8dc" stroke-width="2" stroke-dasharray="6 5"/><line x1="30" y1="80" x2="130" y2="80" stroke="#fff8dc" stroke-width="2" stroke-dasharray="6 5"/><text x="80" y="22" font-size="20" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">1 cm</text>', 160, 140);

const fig = (k, img, x = 312, y = 160, m = 260) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

// figurile lecției (ariile, numărate de mână și verificate)
const BARCA = ['..#...', '..##..', '######', '.####.']; // 1 + 2 + 6 + 4 = 13
const COMP_A = ['####', '####', '####']; // 12
const COMP_B = ['######', '####..']; // 6 + 4 = 10
const FASIE = ['######'], D3x2 = ['###', '###']; // 6, 6
const LITERA_L2 = ['#...', '#...', '####']; // 1 + 1 + 4 = 6
const D7x4 = Array(4).fill('#######'); // 28
const P5 = Array(5).fill('#####'); // 25
const D6x1 = ['######']; // un rând de 6
const L_DOUA = ['##....', '##....', '##....', '%%%%%%', '%%%%%%']; // 6 + 12 = 18
const L_COMPLETAT = ['##oooo', '##oooo', '##oooo', '######', '######']; // 30 − 12 = 18
const DREPT_SI_PATRAT = ['####..', '####%%', '####%%']; // 12 + 4 = 16
const CASA = ['.RL.', 'R%%L', '####', '####', '####']; // 14 întregi + 4 jumătăți = 16
const TRIUNGHI = ['L...', '#L..', '##L.', '###L']; // 6 întregi + 4 jumătăți = 8 (jumătate din pătratul de 4 × 4)
const LAC = Array(6).fill('........'); // lacul: 16 pătrățele întregi, 8 acoperite mai mult de jumătate
const LAC_OPT = { m: 0, lac: [4, 3, 3.4, 2.4], puncte: true };
const D4x3 = ['####', '####', '####']; // 12
const D5x1 = ['#####'], P3 = ['###', '###', '###']; // perimetrul 12 cm, ariile 5 și 9
const MOZAIC = ['#%@&#%@&', '%@&#%@&#', '@&#%@&#%', '&#%@&#%@', '#%@&#%@&']; // 40
const MOZAIC_POZA = ['#%@&#%@&', '%@&oo@&#', '@&#oo&#%', '&#%@&#%@', '#%@&#%@&']; // 40 − 4 = 36

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre arie: ce este o suprafață, cu ce o măsurăm, cum aflăm aria unui dreptunghi și a altor figuri, cum o estimăm și cum o deosebim de perimetru.', s: { obiecte: [{ k: 'o', e: '🟦', m: 110, x: 312, y: 160 }] } },
  { c: 'C', poza: 'gandeste', t: 'Vreau să acopăr coperta caietului cu abțibilduri pătrate, toate la fel. Cum aflu câte îmi trebuie?' },
  { c: 'B', poza: 'bucuros', t: 'Exact asta ne spune aria! La sfârșitul lecției vei ști să socotești. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Cunoști figurile plane: pătratul, dreptunghiul, triunghiul, cercul. Știi și perimetrul: lungimea marginii figurii, adică suma laturilor. Perimetrul se măsoară în unități de lungime, de exemplu în centimetri.', s: { obiecte: [fig('f', retea(D4x3, { contur: true }), 312, 130, 230)], creta: ['P = 4 + 3 + 4 + 3 = 14 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce perimetru are un pătrat cu latura de 3 cm?', rostit: 'Ce perimetru are un pătrat cu latura de trei centimetri?', var: ['12 cm', '9 cm', '6 cm'], corect: '12 cm', bine: 'Corect! Patru laturi a câte trei centimetri: doisprezece centimetri.', rau: 'Perimetrul adună toate cele patru laturi: trei plus trei plus trei plus trei, adică doisprezece centimetri.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mai știi că înmulțirea este o adunare repetată. Trei rânduri a câte cinci obiecte înseamnă cinci plus cinci plus cinci, adică trei ori cinci, cincisprezece. Ne va ajuta mult azi.', s: { obiecte: [], creta: ['5 + 5 + 5 = 3 × 5 = 15'], cretaY: 150 } },
  { c: 'B', q: { text: '4 rânduri a câte 6 bănci. Câte bănci sunt?', rostit: 'În clasă sunt patru rânduri a câte șase bănci. Câte bănci sunt?', var: [24, 10, 20], corect: 24, bine: 'Bravo! Patru ori șase egal douăzeci și patru.', rau: 'Patru rânduri a câte șase: șase plus șase plus șase plus șase, adică patru ori șase, douăzeci și patru.' }, s: { creta: [] } },

  // Suprafața și aria
  { cap: 2, c: 'B', poza: 'arata', t: 'Suprafața este fața întinsă a unui lucru: tăblia mesei, o foaie, un perete, podeaua. Măsura care ne spune cât de întinsă este o suprafață, adică cât loc ocupă, se numește arie.', s: { obiecte: [{ k: 'o1', e: '🖼️', m: 80, x: 130, y: 150, l: 'un tablou' }, { k: 'o2', e: '🪟', m: 80, x: 312, y: 150, l: 'o fereastră' }, { k: 'o3', e: '📄', m: 80, x: 494, y: 150, l: 'o foaie' }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Două suprafețe le putem compara punându-le una peste alta: o carte pusă pe o foaie lasă foaia să se vadă pe margini, deci foaia are aria mai mare. Când nu le putem suprapune, le acoperim cu bucăți la fel și numărăm bucățile.', s: { obiecte: [{ k: 'f', e: '📄', m: 150, x: 220, y: 160 }, { k: 'c', e: '📕', m: 90, x: 220, y: 170 }, et('e1', 'suprapunem', 470, 120, '#fde68a'), et('e2', 'sau acoperim și numărăm', 470, 190, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Care figură are aria mai mare?', var: ['A', 'B', 'sunt egale'], corect: 'A', bine: 'Corect! A are douăsprezece pătrățele, B are doar zece. B pare mai lungă, dar ocupă mai puțin loc.', rau: 'Nu ne luăm după cum arată. Numărăm: A are trei rânduri a câte patru, douăsprezece. B are șase plus patru, zece.' }, s: { obiecte: [fig('a', retea(COMP_A), 170, 150, 180), fig('b', retea(COMP_B), 460, 150, 240), et('e1', 'A', 170, 290, '#bfdbfe', 26), et('e2', 'B', 460, 290, '#fbcfe8', 26)] } },

  // Unitatea de măsură
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Pot să măsor masa cu palma? Eu am găsit douăzeci de palme, iar fratele meu doar cincisprezece.' },
  { c: 'B', poza: 'arata', t: 'Vezi problema: palmele sunt diferite, deci și rezultatele. Ne trebuie o unitate de măsură la fel pentru toți: pătratul cu latura de un centimetru. Se mai numește și centimetru pătrat. Pătrățelele din caietul de matematică sunt mai mici: patru dintre ele fac un pătrat de un centimetru.', s: { obiecte: [fig('u', UNITATE, 180, 170, 200), fig('cai', CAIET, 444, 160, 200), et('e1', 'unitatea de măsură', 180, 320, '#fde68a'), et('e2', '4 pătrățele de caiet', 444, 320, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Definiția: aria unei figuri este numărul de pătrate cu latura de un centimetru care o acoperă în întregime, fără goluri și fără să se suprapună. Pe o rețea cu pătrățele de un centimetru, le putem număra direct.', s: { obiecte: [], creta: ['Aria = câte pătrate cu latura de 1 cm', 'acoperă figura, fără goluri', 'și fără suprapuneri'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Exemplu: barca de pe rețea. Numărăm rând cu rând, de sus în jos, ca să nu sărim niciun pătrățel: unu, doi, șase și patru. În total, treisprezece pătrățele de un centimetru.', s: { obiecte: [fig('f', retea(BARCA, { nr: true }), 312, 120, 240)], creta: ['1 + 2 + 6 + 4 = 13', '!Aria bărcii: 13 pătrățele de 1 cm'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Fâșia, dreptunghiul mic și litera L au forme diferite, dar fiecare are șase pătrățele. Deci au aceeași arie! Dacă tăiem o figură și îi așezăm bucățile altfel, fără să pierdem nimic, aria nu se schimbă.', s: { obiecte: [fig('a1', retea(FASIE), 312, 60, 280), fig('a2', retea(D3x2), 160, 220, 150), fig('a3', retea(LITERA_L2), 450, 225, 180)], creta: [] } },
  { c: 'B', q: { text: 'De ce măsurăm aria cu pătrate egale, nu cu palma?', var: ['ca să obținem toți același rezultat', 'ca să arate frumos', 'ca să fie mai multe bucăți'], corect: 'ca să obținem toți același rezultat', bine: 'Corect! Cu aceeași unitate, oricine măsoară obține același număr, iar figurile se pot compara.', rau: 'Palmele au mărimi diferite, deci fiecare ar găsi alt rezultat. Pătratul cu latura de un centimetru e la fel pentru toți.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'O figură are pe rânduri 2, 4, 4 și 3 pătrățele de 1 cm. Ce arie are?', rostit: 'O figură are pe rânduri două, patru, patru și trei pătrățele de un centimetru. Ce arie are?', var: [13, 4, 12], corect: 13, bine: 'Bravo! Doi plus patru plus patru plus trei egal treisprezece pătrățele.', rau: 'Patru sunt doar rândurile. Adunăm pătrățelele de pe toate rândurile: doi, patru, patru și trei fac treisprezece.' } },

  // Aria dreptunghiului
  { cap: 4, c: 'B', poza: 'arata', t: 'La dreptunghi, pătrățelele stau în rânduri egale. Dreptunghiul de șapte centimetri pe patru centimetri are patru rânduri a câte șapte pătrățele. În loc să adunăm, înmulțim: patru ori șapte, douăzeci și opt.', s: { obiecte: [fig('f', retea(D7x4), 312, 120, 270)], creta: ['7 + 7 + 7 + 7 = 4 × 7 = 28 pătrățele'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Putem număra și pe coloane: șapte coloane a câte patru, șapte ori patru, tot douăzeci și opt. Înmulțirea este comutativă: schimbăm ordinea factorilor, iar produsul rămâne același.', s: { creta: ['4 × 7 = 28', '7 × 4 = 28'] } },
  { c: 'B', poza: 'arata', t: 'Regula: latura de jos ne spune câte pătrățele încap pe un rând, iar latura din stânga ne spune câte rânduri sunt. Aria dreptunghiului este numărul de rânduri ori pătrățelele de pe un rând. La pătrat, cele două numere sunt egale.', s: { obiecte: [fig('f', retea(D7x4), 312, 120, 270), et('e1', 'rânduri × pătrățele pe rând', 312, 300, '#bbf7d0')], creta: [] } },
  { c: 'B', q: { text: 'Un pătrat cu latura de 5 cm e desenat pe rețea. Ce arie are?', rostit: 'Un pătrat cu latura de cinci centimetri e desenat pe rețea. Câte pătrățele de un centimetru are aria lui?', var: [25, 20, 10], corect: 25, bine: 'Bravo! Cinci rânduri a câte cinci pătrățele: douăzeci și cinci.', rau: 'Douăzeci de centimetri ar fi perimetrul. Aria: cinci rânduri a câte cinci, adică douăzeci și cinci de pătrățele.' }, s: { obiecte: [fig('f', retea(P5), 312, 150, 220)], creta: [] } },
  { c: 'B', q: { text: 'Un dreptunghi are 9 cm pe 4 cm. Câte pătrățele de 1 cm are aria lui?', rostit: 'Un dreptunghi are nouă centimetri pe patru centimetri. Câte pătrățele de un centimetru are aria lui?', var: [36, 26, 13], corect: 36, bine: 'Corect! Patru rânduri a câte nouă: treizeci și șase de pătrățele.', rau: 'Treisprezece iese dacă aduni laturile, douăzeci și șase e perimetrul. Aria: patru ori nouă, treizeci și șase.' }, s: { obiecte: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și invers? Dacă știu că un dreptunghi are douăzeci și patru de pătrățele, câte șase pe un rând, câte rânduri are?' },
  { c: 'B', poza: 'arata', t: 'Împărțim: douăzeci și patru împărțit la șase fac patru rânduri. Proba: patru ori șase, douăzeci și patru. Așa aflăm o latură când știm aria și cealaltă latură.', s: { obiecte: [fig('f', retea(D6x1), 312, 90, 220)], creta: ['24 : 6 = 4 rânduri', 'proba: 4 × 6 = 24'], cretaY: 190 } },

  // Figuri compuse și jumătăți
  { cap: 5, c: 'B', poza: 'arata', t: 'O figură compusă, ca un L mare, o descompunem în dreptunghiuri. Partea albastră are trei rânduri a câte două: șase. Partea roz are două rânduri a câte șase: doisprezece. Împreună, optsprezece.', s: { obiecte: [fig('f', retea(L_DOUA), 312, 125, 230)], creta: ['3 × 2 = 6', '2 × 6 = 12', '!6 + 12 = 18 pătrățele'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Verificăm pe altă cale. Completăm figura până la un dreptunghi de șase pe cinci: treizeci de pătrățele. Locul adăugat, punctat, are doisprezece. Treizeci minus doisprezece fac tot optsprezece.', s: { obiecte: [fig('f', retea(L_COMPLETAT), 312, 125, 230)], creta: ['5 × 6 = 30', '3 × 4 = 12', '!30 − 12 = 18 pătrățele'] } },
  { c: 'B', q: { text: 'Figura e făcută dintr-un dreptunghi de 4 cm pe 3 cm și un pătrat de 2 cm. Ce arie are?', rostit: 'Figura e făcută dintr-un dreptunghi de patru centimetri pe trei centimetri și un pătrat cu latura de doi centimetri. Câte pătrățele are aria ei?', var: [16, 14, 12], corect: 16, bine: 'Corect! Dreptunghiul are doisprezece pătrățele, pătratul patru. Împreună, șaisprezece.', rau: 'Calculăm fiecare parte: trei ori patru fac doisprezece, doi ori doi fac patru. Apoi adunăm: șaisprezece.' }, s: { obiecte: [fig('f', retea(DREPT_SI_PATRAT), 312, 140, 250)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unele figuri au pătrățele tăiate pe diagonală. Fiecare bucată este o jumătate de pătrățel, iar două jumătăți fac un pătrățel întreg. Căsuța are paisprezece pătrățele întregi și patru jumătăți, adică încă două: în total, șaisprezece.', s: { obiecte: [fig('f', retea(CASA), 312, 130, 180)], creta: ['14 întregi + 4 jumătăți', '!14 + 2 = 16 pătrățele'], cretaY: 290 } },
  { c: 'B', q: { text: 'Triunghiul are 6 pătrățele întregi și 4 jumătăți. Ce arie are?', rostit: 'Triunghiul are șase pătrățele întregi și patru jumătăți. Câte pătrățele are aria lui?', var: [8, 10, 6], corect: 8, bine: 'Bravo! Patru jumătăți fac două pătrățele: șase plus doi, opt. E chiar jumătate din pătratul de patru pe patru, care are șaisprezece.', rau: 'O jumătate nu este un pătrățel întreg. Patru jumătăți fac două pătrățele: șase plus doi egal opt.' }, s: { obiecte: [fig('f', retea(TRIUNGHI, { jum: '#60a5fa' }), 312, 150, 200)], creta: [] } },

  // Estimăm aria
  { cap: 6, c: 'B', poza: 'arata', t: 'Figurile cu margini rotunjite, ca un lac sau o frunză, nu se pot acoperi exact cu pătrățele. Le putem însă estima aria, adică o putem afla cu aproximație.', s: { obiecte: [fig('lac', retea(LAC, { m: 0, lac: [4, 3, 3.4, 2.4] }), 312, 150, 300)] } },
  { c: 'B', poza: 'arata', t: 'Numărăm pătrățelele acoperite în întregime, marcate cu albastru. Apoi, dintre cele tăiate de mal, le adăugăm doar pe cele acoperite mai mult de jumătate, marcate cu portocaliu. Pe celelalte le lăsăm deoparte.', s: { obiecte: [fig('lac', retea(LAC, LAC_OPT), 312, 130, 280), et('e1', '● întregi: 16', 180, 300, '#bfdbfe'), et('e2', '● peste jumătate: 8', 444, 300, '#fde68a')] } },
  { c: 'B', q: { text: 'Lacul acoperă 16 pătrățele întregi și 8 mai mult de jumătate. Cam ce arie are?', rostit: 'Lacul acoperă șaisprezece pătrățele întregi și opt pătrățele mai mult de jumătate. Cam câte pătrățele are aria lui?', var: [24, 16, 8], corect: 24, bine: 'Corect! Șaisprezece plus opt: aria lacului este de aproximativ douăzeci și patru de pătrățele.', rau: 'Adunăm pătrățelele întregi cu cele acoperite mai mult de jumătate: șaisprezece plus opt, cam douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: așază palma pe o foaie cu rețea de un centimetru, contureaz-o cu creionul și estimează-i aria la fel. Rezultatul diferă de la un copil la altul și spunem că este aproximativ.', s: { obiecte: [{ k: 'p1', e: '✋', m: 110, x: 230, y: 160 }, { k: 'p2', e: '✏️', m: 80, x: 420, y: 170 }] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: aria nu este perimetrul. Perimetrul este marginea și se măsoară în centimetri. Aria este suprafața dinăuntru și se măsoară în pătrate cu latura de un centimetru.', s: { obiecte: [fig('f', retea(D4x3, { contur: true }), 312, 130, 230), et('e1', 'perimetrul: marginea', 170, 300, '#fde68a'), et('e2', 'aria: suprafața', 454, 300, '#bfdbfe')] } },
  { c: 'B', poza: 'gandeste', t: 'Fâșia de șase pe unu și dreptunghiul de trei pe doi au aceeași arie, șase pătrățele. Dar fâșia are perimetrul de paisprezece centimetri, iar dreptunghiul de zece. Aceeași arie nu înseamnă același perimetru, și nici invers.', s: { obiecte: [fig('a1', retea(FASIE, { contur: true }), 170, 120, 260), fig('a2', retea(D3x2, { contur: true }), 470, 120, 160)], creta: ['aria 6, P = 14 cm', 'aria 6, P = 10 cm'], cretaY: 250 } },
  { c: 'B', q: { text: 'Dreptunghiul de 5 cm pe 1 cm și pătratul de 3 cm au același perimetru, 12 cm. Care are aria mai mare?', rostit: 'Un dreptunghi de cinci centimetri pe un centimetru și un pătrat cu latura de trei centimetri au același perimetru, doisprezece centimetri. Care are aria mai mare?', var: ['pătratul', 'dreptunghiul', 'sunt egale'], corect: 'pătratul', bine: 'Bravo! Pătratul are nouă pătrățele, dreptunghiul doar cinci.', rau: 'Numărăm pătrățelele: dreptunghiul are cinci, pătratul are trei ori trei, nouă. Pătratul are aria mai mare.' }, s: { obiecte: [fig('a1', retea(D5x1, { contur: true }), 170, 130, 230), fig('a2', retea(P3, { contur: true }), 470, 140, 170)], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numărăm un pătrățel de două ori sau sărim peste unul. Numărăm pe rânduri și scriem câte are fiecare rând. A treia: jumătățile nu se numără ca pătrățele întregi.', s: { obiecte: [fig('f', retea(CASA), 312, 130, 180)], creta: ['greșit: 14 + 4 = 18', 'corect: 14 + 2 = 16'], cretaY: 290 } },
  { c: 'B', q: { text: 'Matei scrie: „Aria dreptunghiului este 12 cm.” Ce a greșit?', rostit: 'Matei scrie: aria dreptunghiului este doisprezece centimetri. Ce a greșit?', var: ['unitatea de măsură', 'calculul', 'nimic'], corect: 'unitatea de măsură', bine: 'Corect! Centimetrul măsoară lungimi. Aria se scrie în pătrate cu latura de un centimetru.', rau: 'Centimetrul măsoară lungimi, cum e perimetrul. Aria o scriem în pătrate cu latura de un centimetru: douăsprezece pătrățele.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Ioana face un mozaic. Plăcuța are opt centimetri pe cinci centimetri și o acoperă cu pietricele pătrate cu latura de un centimetru.', s: { obiecte: [fig('f', retea(MOZAIC), 312, 150, 300)] } },
  { c: 'B', q: { text: 'Câte pietricele îi trebuie Ioanei pentru plăcuța de 8 cm pe 5 cm?', rostit: 'Câte pietricele îi trebuie Ioanei pentru plăcuța de opt centimetri pe cinci centimetri?', var: [40, 26, 13], corect: 40, bine: 'Bravo! Cinci rânduri a câte opt: patruzeci de pietricele.', rau: 'Douăzeci și șase de centimetri ar fi perimetrul. Pietricelele acoperă suprafața: cinci ori opt, patruzeci.' } },
  { c: 'B', poza: 'arata', t: 'În mijloc, Ioana lasă loc pentru o poză: un pătrat cu latura de doi centimetri, fără pietricele. Locul are patru pătrățele, deci îi trebuie patruzeci minus patru, adică treizeci și șase de pietricele.', s: { obiecte: [fig('f', retea(MOZAIC_POZA), 312, 140, 280)], creta: ['5 × 8 = 40', '2 × 2 = 4', '!40 − 4 = 36 de pietricele'], cretaY: 280 } },
  { c: 'B', q: { text: 'Eticheta A: 5 cm pe 4 cm. Eticheta B: 6 cm pe 3 cm. Care acoperă mai mult loc?', rostit: 'Eticheta A are cinci centimetri pe patru centimetri. Eticheta B are șase centimetri pe trei centimetri. Care acoperă mai mult loc?', var: ['eticheta A', 'eticheta B', 'la fel'], corect: 'eticheta A', bine: 'Corect! A are douăzeci de pătrățele, B are optsprezece.', rau: 'Calculăm ariile: A, patru ori cinci, douăzeci. B, trei ori șase, optsprezece. A acoperă mai mult.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În viață, suprafețele mari, ca podeaua unei camere sau un teren, se măsoară cu pătrate mai mari, de exemplu cu latura de un metru. Ideea rămâne aceeași: numărăm câte pătrate acoperă suprafața.', s: { obiecte: [{ k: 'p', e: '🏠', m: 100, x: 312, y: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! Pentru coperta caietului număr câte rânduri de abțibilduri încap și câte pe un rând, apoi înmulțesc.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Aria arată cât loc ocupă o suprafață.', 'Unitatea de măsură: pătratul cu latura de un centimetru.', 'Aria: câte astfel de pătrate acoperă figura, fără goluri și fără suprapuneri.', 'Dreptunghiul: numărul de rânduri ori pătrățelele de pe un rând.', 'Figura compusă o împărțim în dreptunghiuri. Două jumătăți fac un pătrățel.', 'La marginile rotunjite estimăm: întregi plus cele acoperite peste jumătate.', 'Aria e suprafața dinăuntru, perimetrul e marginea, în centimetri.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Aria arată cât loc ocupă o suprafață (cât de întinsă este).',
    'Unitatea de măsură pentru arie este pătratul cu latura de 1 cm (centimetrul pătrat).',
    'Aria unei figuri = numărul de pătrate cu latura de 1 cm care o acoperă, fără goluri și fără suprapuneri.',
    'Dreptunghi: aria = numărul de rânduri × pătrățelele de pe un rând (de exemplu 4 × 7 = 28).',
    'Figurile compuse le împărțim în dreptunghiuri și adunăm ariile (sau completăm și scădem). Două jumătăți = un pătrățel.',
    'Estimarea ariei: pătrățelele întregi + cele acoperite mai mult de jumătate.',
    'Aria nu este perimetrul: perimetrul e marginea (în cm), aria e suprafața dinăuntru (în pătrate de 1 cm).',
  ],
  cuvinte: [
    { cuvant: 'suprafață', sens: 'fața întinsă a unui lucru' },
    { cuvant: 'arie', sens: 'măsura unei suprafețe' },
    { cuvant: 'rețea', sens: 'desen format din pătrățele egale, pe rânduri și coloane' },
    { cuvant: 'a estima', sens: 'a afla ceva cu aproximație' },
  ],
  intrebari: [
    { q: 'Ce arie are un dreptunghi de 6 cm pe 3 cm?', r: '3 × 6 = 18 pătrate cu latura de 1 cm' },
    { q: 'O figură are 10 pătrățele întregi și 4 jumătăți. Ce arie are?', r: '10 + 2 = 12 pătrățele' },
    { q: 'Un pătrat are aria de 36 de pătrățele de 1 cm. Ce latură are?', r: '6 cm (6 × 6 = 36)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără pătrățelele de 1 cm rând cu rând. La dreptunghi: rândurile ori pătrățelele de pe un rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce ne arată aria unei figuri?', null, 'cât loc ocupă suprafața', ['lungimea marginii', 'câte colțuri are'], 'Aria măsoară suprafața dinăuntru, perimetrul măsoară marginea.'),
    e('Cu ce măsurăm aria pe o rețea?', null, 'cu pătrate cu latura de 1 cm', ['cu rigla, în cm', 'cu palma'], 'Unitatea trebuie să fie o suprafață, la fel pentru toți.'),
    e('Un dreptunghi are 3 rânduri a câte 8 pătrățele de 1 cm. Ce arie are?', 'Un dreptunghi are trei rânduri a câte opt pătrățele de un centimetru. Câte pătrățele are aria lui?', 24, [11, 22], 'Trei rânduri a câte opt: înmulțește.'),
    e('O figură are pe rânduri 2, 5, 5 și 3 pătrățele. Ce arie are?', 'O figură are pe rânduri două, cinci, cinci și trei pătrățele. Câte pătrățele are aria ei?', 15, [14, 4], 'Adună pătrățelele de pe toate rândurile.'),
    e('Un pătrat are latura de 6 cm. Ce arie are?', 'Un pătrat are latura de șase centimetri. Câte pătrățele de un centimetru are aria lui?', 36, [24, 12], 'Șase rânduri a câte șase pătrățele.'),
    // mediu
    e('O figură are 12 pătrățele întregi și 6 jumătăți. Ce arie are?', 'O figură are douăsprezece pătrățele întregi și șase jumătăți de pătrățel. Câte pătrățele are aria ei?', 15, [18, 12], 'Două jumătăți fac un pătrățel întreg.'),
    e('Un dreptunghi are 7 cm pe 5 cm. Câte pătrățele de 1 cm are aria lui?', 'Un dreptunghi are șapte centimetri pe cinci centimetri. Câte pătrățele de un centimetru are aria lui?', 35, [24, 12], 'Douăzeci și patru de centimetri ar fi perimetrul. Pentru arie: cinci rânduri a câte șapte.'),
    e('Dreptunghi de 5 cm pe 2 cm, lipit de un pătrat cu latura de 3 cm. Ce arie are figura?', 'O figură e formată dintr-un dreptunghi de cinci centimetri pe doi centimetri și un pătrat cu latura de trei centimetri. Câte pătrățele are aria ei?', 19, [15, 25], 'Află aria fiecărei părți, apoi adună.'),
    e('Un lac acoperă 20 de pătrățele întregi și 6 peste jumătate. Cam ce arie are?', 'Un lac acoperă douăzeci de pătrățele întregi și șase pătrățele mai mult de jumătate. Cam ce arie are?', 26, [20, 14], 'Adună pătrățelele întregi cu cele acoperite peste jumătate.'),
    e('Un dreptunghi are aria de 32 de pătrățele, cu 8 pe un rând. Câte rânduri are?', 'Un dreptunghi are aria de treizeci și două de pătrățele, câte opt pe un rând. Câte rânduri are?', 4, [24, 40], 'Împarte aria la numărul de pătrățele de pe un rând.'),
    // de gândire
    e('Un pătrat are aria de 49 de pătrățele de 1 cm. Ce latură are?', 'Un pătrat are aria de patruzeci și nouă de pătrățele de un centimetru. Ce latură are?', '7 cm', ['49 cm', '12 cm'], 'Caută numărul care, înmulțit cu el însuși, dă patruzeci și nouă.'),
    e('Dreptunghiurile de 6 cm pe 2 cm și de 4 cm pe 3 cm au…', 'Un dreptunghi are șase centimetri pe doi centimetri, iar altul are patru centimetri pe trei centimetri. Ce au la fel?', 'aceeași arie', ['același perimetru', 'nimic la fel'], 'Calculează la fiecare aria și perimetrul.'),
    e('Plăcuță de 6 cm pe 4 cm, cu un loc gol de 2 cm pe 2 cm. Câte pietricele de 1 cm trebuie?', 'O plăcuță de șase centimetri pe patru centimetri are în mijloc un loc gol, pătrat, cu latura de doi centimetri. Câte pietricele de un centimetru trebuie?', 20, [24, 4], 'Din aria plăcuței scade aria locului gol.'),
    e('Un triunghi este jumătate dintr-un pătrat cu latura de 6 cm. Ce arie are?', 'Un triunghi este jumătate dintr-un pătrat cu latura de șase centimetri. Ce arie are?', 18, [36, 12], 'Află aria pătratului, apoi ia jumătate.'),
  ];
}

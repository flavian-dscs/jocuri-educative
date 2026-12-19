// Matematică, clasa a III-a (varianta Completă): Punctul și liniile – punctul și numele lui, liniile drepte, curbe și
// frânte, deschise și închise, linia frântă formată din segmente; prin două puncte trece o singură dreaptă, printr-un
// punct trec oricâte; punct pe dreaptă sau în afara ei; dreapta, semidreapta (originea, punctul care împarte dreapta
// în două semidrepte) și segmentul (capetele, lungimea, segmente egale); desenarea unui segment de lungime dată,
// capcanele (dreapta cu capete, măsurarea care nu începe de la zero, semidreapta OA și AO), lungimea unei linii frânte
// și segmentul ca drumul cel mai scurt. Profesor: Cifo.
import { FINAL } from './comun.mjs';
import { desen, linieCurba, linieFranta } from './grafice.mjs';

export const LECTIE = { id: 'cl3-linii-complet', baza: 'cl3-linii', titlu: 'Punctul, dreapta, semidreapta și segmentul', icon: '✏️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-punct-linii-segment'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// desenele cu creta au 300 × 120; așezate cu lățimea m în (x, y), un punct (px, py) din desen ajunge pe tablă în
// (x + (px - 150) · m / 300, y + (py - 60) · m / 300)
const D = (k, trasee, x = 312, y = 150, m = 300) => {
  const img = desen(trasee);
  return { k, img, x, y, m, h: Math.round((m * 120) / 300) };
};
// o literă (numele unui punct) pusă lângă punctul (px, py) al unui desen așezat în (x, y) cu lățimea m
const lit = (k, w, x, y, m, px, py, dx = 0, dy = -28, c = '#fde68a') => ({ k, w, m: 28, c, x: Math.round(x + ((px - 150) * m) / 300 + dx), y: Math.round(y + ((py - 60) * m) / 300 + dy) });
const nume = (k, w, x, y, bg = '#bfdbfe', m = 21) => ({ k, w, box: true, bg, m, x, y });

const DREAPTA = [{ d: 'M14 60 H286' }];
const SEGMENT = [{ p: [60, 60] }, { d: 'M60 60 H240' }, { p: [240, 60] }];
const SEMIDREAPTA = [{ p: [50, 60] }, { d: 'M50 60 H286' }];
const DOUA_PUNCTE = [{ p: [80, 60] }, { p: [220, 60] }, { d: 'M14 60 H286', cul: '#86efac' }];
const STEA = [{ d: 'M30 60 H270' }, { d: 'M70 110 L230 10' }, { d: 'M70 10 L230 110' }, { d: 'M150 4 V116' }, { p: [150, 60], cul: '#fca5a5' }];
const PE_DREAPTA = [{ d: 'M14 80 H286' }, { p: [110, 80], cul: '#86efac' }, { p: [210, 24], cul: '#fca5a5' }];
const DOUA_SEMI = [{ d: 'M150 60 H14', cul: '#93c5fd' }, { d: 'M150 60 H286', cul: '#fde68a' }, { p: [150, 60], cul: '#fca5a5' }];
const FRANTA4 = [{ d: 'M20 100 L80 30 L150 90 L220 25 L280 80' }, ...[[20, 100], [80, 30], [150, 90], [220, 25], [280, 80]].map((p) => ({ p, cul: '#fca5a5' }))];
const FR_DESCH = [{ d: 'M20 100 L80 30 L150 90 L220 25 L280 80' }];
const FR_INCH = [{ d: 'M80 110 L50 55 L140 12 L240 40 L250 110 Z' }];
const CB_DESCH = [{ d: 'M20 80 C80 0 160 120 280 40' }];
const CB_INCH = [{ d: 'M150 12 C230 12 272 40 272 60 C272 92 220 108 150 108 C72 108 28 86 28 60 C28 34 78 12 150 12 Z' }];
const PATRULATER = [{ d: 'M40 100 L90 20 L230 30 L260 100 Z' }, ...[[40, 100], [90, 20], [230, 30], [260, 100]].map((p) => ({ p, cul: '#fca5a5' }))];
const LINII3 = [nume('n1', 'linie dreaptă', 520, 80), nume('n2', 'linie curbă', 520, 200), nume('n3', 'linie frântă', 520, 320)];

// rigla de 12 cm (40 px pe centimetru, liniuțe la fiecare milimetru); deasupra, segmentul AB de la `a` la `b` centimetri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const RIGLA = (a, b) => {
  let s = `<rect x="10" y="56" width="520" height="54" rx="4" fill="#fde68a" stroke="#fff" stroke-width="2"/>`;
  for (let i = 0; i <= 120; i++) {
    const x = 30 + i * 4, h = i % 10 ? (i % 5 ? 8 : 13) : 19;
    s += `<line x1="${x}" y1="56" x2="${x}" y2="${56 + h}" stroke="#1e293b" stroke-width="${i % 10 ? 1 : 2}"/>`;
    if (i % 10 === 0) s += `<text x="${x}" y="100" font-size="15" font-family="Arial" font-weight="700" fill="#1e293b" text-anchor="middle">${i / 10}</text>`;
  }
  if (b > a) {
    const xa = 30 + a * 40, xb = 30 + b * 40;
    s += `<line x1="${xa}" y1="30" x2="${xb}" y2="30" stroke="#fff8dc" stroke-width="5" stroke-linecap="round"/><circle cx="${xa}" cy="30" r="6" fill="#fca5a5"/><circle cx="${xb}" cy="30" r="6" fill="#fca5a5"/>`;
    s += `<line x1="${xa}" y1="36" x2="${xa}" y2="56" stroke="#f472b6" stroke-width="2" stroke-dasharray="4 3"/><line x1="${xb}" y1="36" x2="${xb}" y2="56" stroke="#f472b6" stroke-width="2" stroke-dasharray="4 3"/>`;
    s += `<text x="${xa}" y="18" font-size="18" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">A</text><text x="${xb}" y="18" font-size="18" font-family="Arial" font-weight="700" fill="#fde68a" text-anchor="middle">B</text>`;
  }
  return svg(s, 540, 120);
};
const rigla = (a, b, y = 150) => ({ k: 'rigla', img: RIGLA(a, b), x: 312, y, m: 560, h: 124 });
// drumul furnicii: o linie frântă cu trei segmente și, punctat, segmentul de la plecare la mușuroi
const FURNICA = (drept) => [{ d: 'M20 100 L80 15 L170 15 L280 100' }, ...(drept ? [{ d: 'M20 100 H280', cul: '#86efac', gros: 5 }] : []), { p: [20, 100], cul: '#fca5a5' }, { p: [280, 100], cul: '#fca5a5' }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi intrăm pe larg în lumea geometriei: punctul, liniile și cele trei linii drepte speciale. Învățăm să le desenăm, să le numim și să le măsurăm.' },
  { c: 'C', poza: 'gandeste', t: 'Geometrie? Eu știu doar că o linie e o dungă trasă cu creionul.' },
  { c: 'B', poza: 'arata', t: 'E un început bun! Liniile au nume după formă: dreaptă, curbă sau frântă. Marginea băncii e o linie dreaptă, un râu pe hartă e o linie curbă, iar un fulger desenat e o linie frântă.', s: { obiecte: [D('l1', DREAPTA, 230, 80, 260), D('l2', linieCurba(), 230, 200, 260), D('l3', linieFranta(), 230, 320, 260), ...LINII3] } },
  { c: 'B', q: { text: 'Ce fel de linie desenează un curcubeu?', var: ['curbă', 'frântă', 'dreaptă'], corect: 'curbă', bine: 'Bravo! Curcubeul e rotunjit, fără colțuri: o linie curbă.', rau: 'Curcubeul nu are nicio bucată dreaptă și niciun colț. Este o linie curbă.' }, s: { obiecte: [{ k: 'curc', e: '🌈', m: 140, x: 312, y: 170 }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel mai mic desen din geometrie este punctul. Îl facem cu vârful creionului și îl numim cu o literă mare de tipar: punctul A, punctul B. Două puncte diferite primesc nume diferite.', s: { obiecte: [D('pp', [{ p: [80, 60] }, { p: [220, 60] }], 312, 150, 360), lit('la', 'A', 312, 150, 360, 80, 60), lit('lb', 'B', 312, 150, 360, 220, 60)] } },
  { c: 'B', poza: 'arata', t: 'Prin două puncte, cu rigla, putem trasa o singură dreaptă. Oricât am încerca, o a doua dreaptă prin aceleași două puncte ar cădea chiar peste prima.', s: { obiecte: [D('pp', DOUA_PUNCTE, 312, 150, 360), lit('la', 'A', 312, 150, 360, 80, 60), lit('lb', 'B', 312, 150, 360, 220, 60), nume('n1', 'o singură dreaptă', 312, 280, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Printr-un singur punct, în schimb, putem trasa oricât de multe drepte, în toate direcțiile, ca spițele unei roți.', s: { obiecte: [D('pp', STEA, 312, 160, 330), lit('lb', 'O', 312, 160, 330, 150, 60, 42, 12), nume('n1', 'oricâte drepte', 312, 310, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte drepte putem trasa prin două puncte?', var: ['una singură', 'două', 'oricâte'], corect: 'una singură', bine: 'Corect! Prin două puncte trece o singură dreaptă. Oricâte trec doar printr-un singur punct.', rau: 'Așază rigla pe două puncte: o poți pune într-un singur fel. Prin două puncte trece o singură dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Dreapta merge la nesfârșit, în ambele părți. Pe caiet desenăm doar o bucată din ea și o numim cu o literă mică, de exemplu dreapta d. Un punct poate fi pe dreaptă, ca punctul M, sau în afara ei, ca punctul N.', s: { obiecte: [D('pp', PE_DREAPTA, 312, 150, 390), lit('lm', 'M', 312, 150, 390, 110, 80, 0, 34, '#86efac'), lit('ln', 'N', 312, 150, 390, 210, 24, 26, 0, '#fca5a5'), lit('ld', 'd', 312, 150, 390, 280, 80, 0, -26), nume('n1', 'M este pe dreapta d', 200, 300, '#bbf7d0'), nume('n2', 'N nu este pe dreaptă', 440, 300, '#fecaca')] } },
  { c: 'B', poza: 'arata', t: 'Dacă pe o dreaptă marcăm un punct O, el o împarte în două semidrepte. Fiecare semidreaptă pornește din O și merge la nesfârșit într-o singură parte. Punctul de unde pornește se numește originea semidreptei.', s: { obiecte: [D('pp', DOUA_SEMI, 312, 150, 390), lit('lo', 'O', 312, 150, 390, 150, 60), nume('n1', '← o semidreaptă', 170, 260, '#bfdbfe'), nume('n2', 'altă semidreaptă →', 454, 260, '#fde68a'), nume('n3', 'O = originea', 312, 320, '#fecaca')] } },
  { c: 'B', q: { text: 'Razele care pleacă din Soare seamănă cu…', rostit: 'Razele care pleacă din Soare seamănă cu niște linii. Cu care?', var: ['semidreptele', 'segmentele', 'liniile curbe'], corect: 'semidreptele', bine: 'Bravo! O rază pornește din Soare, ca dintr-o origine, și merge mai departe, într-o singură parte. Exact ca o semidreaptă.', rau: 'O rază pornește din Soare și merge mai departe, fără să se oprească. Are un singur capăt, ca semidreapta.' }, s: { obiecte: [{ k: 'soare', e: '☀️', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Segmentul este bucata de dreaptă dintre două puncte. Are două capete și se numește după ele: segmentul A B. Pentru că are capete, îl putem măsura cu rigla.', s: { obiecte: [D('pp', SEGMENT, 312, 150, 390), lit('la', 'A', 312, 150, 390, 60, 60), lit('lb', 'B', 312, 150, 390, 240, 60), nume('n1', 'segmentul AB: două capete', 312, 280, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Linia frântă este formată din segmente puse cap la cap, fiecare în altă direcție. Aceasta are patru segmente. Acolo unde două segmente se întâlnesc, linia se frânge, adică își schimbă direcția.', s: { obiecte: [D('pp', FRANTA4, 312, 160, 420), nume('n1', '4 segmente', 312, 320, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Liniile frânte și liniile curbe pot fi deschise sau închise. Linia închisă se întoarce exact în punctul de unde a plecat și înconjoară o parte a foii.', s: { obiecte: [D('a1', FR_DESCH, 160, 90, 240), D('a2', FR_INCH, 464, 90, 240), D('a3', CB_DESCH, 160, 270, 240), D('a4', CB_INCH, 464, 270, 240), nume('n1', 'frântă deschisă', 160, 170, '#fde68a', 19), nume('n2', 'frântă închisă', 464, 170, '#bbf7d0', 19), nume('n3', 'curbă deschisă', 160, 350, '#fde68a', 19), nume('n4', 'curbă închisă', 464, 350, '#bbf7d0', 19)] } },
  { c: 'B', q: { text: 'Ce fel de linie este aceasta?', var: ['frântă închisă', 'frântă deschisă', 'curbă închisă'], corect: 'frântă închisă', bine: 'Perfect! E făcută din segmente, deci e frântă, și se întoarce de unde a plecat, deci e închisă.', rau: 'Linia are numai bucăți drepte, deci e frântă. Ultimul segment ajunge înapoi la început, deci e închisă.' }, s: { obiecte: [D('pp', FR_INCH, 312, 170, 360)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum desenăm împreună un segment de cinci centimetri. Tu spui pașii, eu desenez.', s: { obiecte: [rigla(0, 0)] } },
  { c: 'C', poza: 'gandeste', t: 'Fac punctul A în dreptul lui zero și punctul B în dreptul lui cinci. Apoi le unesc cu rigla și scriu literele.', s: { obiecte: [rigla(0, 5)] } },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! Scriem pe scurt: A B egal cinci centimetri. Dacă și segmentul C D are cinci centimetri, spunem că cele două segmente sunt egale: au aceeași lungime.', s: { obiecte: [rigla(0, 5)], creta: ['AB = 5 cm', 'CD = 5 cm', 'AB și CD sunt segmente egale'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Acum numără tu segmentele acestei linii frânte închise.', s: { obiecte: [D('pp', PATRULATER, 312, 170, 380)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Văd trei segmente: unul în stânga, unul sus și unul în dreapta.' },
  { c: 'B', poza: 'arata', t: 'Ai uitat segmentul de jos! La o linie închisă, ultimul segment se întoarce la început. Linia are patru segmente și patru colțuri. Numără colțurile: câte colțuri, atâtea segmente.', s: { obiecte: [D('pp', PATRULATER, 312, 170, 380), nume('n1', '4 segmente, 4 colțuri', 312, 330, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Segmentul AB are 6 cm, iar segmentul CD are tot 6 cm. Cum sunt cele două segmente?', rostit: 'Segmentul A B are șase centimetri, iar segmentul C D are tot șase centimetri. Cum sunt cele două segmente?', var: ['egale', 'primul e mai lung', 'al doilea e mai lung'], corect: 'egale', bine: 'Bravo! Au aceeași lungime, deci sunt segmente egale.', rau: 'Ambele au șase centimetri, adică aceeași lungime. Se numesc segmente egale.' }, s: { obiecte: [], creta: ['AB = 6 cm', 'CD = 6 cm'], cretaY: 160 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dacă desenăm o bucată de dreaptă și punem puncte la ambele capete, am desenat un segment, nu o dreaptă. Dreapta nu are capete, chiar dacă pe caiet o desenăm scurtă.', s: { obiecte: [D('c1', DREAPTA, 230, 110, 300), D('c2', SEGMENT, 230, 240, 300), nume('n1', 'dreaptă: fără capete', 500, 110, '#bfdbfe'), nume('n2', 'segment: două capete', 500, 240, '#bbf7d0')], creta: [] } },
  { c: 'B', q: { text: 'Ce am desenat aici?', var: ['o semidreaptă', 'un segment', 'o dreaptă'], corect: 'o semidreaptă', bine: 'Corect! Are un singur capăt, originea, iar în cealaltă parte merge mai departe.', rau: 'Uită-te la capete: este un singur punct, la stânga. Un singur capăt înseamnă semidreaptă.' }, s: { obiecte: [D('c1', SEMIDREAPTA, 312, 160, 400)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: segmentul nu pornește din dreptul lui zero. Acest segment stă de la doi la opt. Lungimea lui nu este opt, ci opt minus doi, adică șase centimetri.', s: { obiecte: [rigla(2, 8)], creta: ['8 − 2 = 6 cm'], cretaY: 290 } },
  { c: 'B', q: { text: 'Segmentul stă pe riglă de la 3 la 10. Cât măsoară?', rostit: 'Segmentul stă pe riglă de la trei la zece. Cât măsoară?', var: ['7 cm', '10 cm', '13 cm'], corect: '7 cm', bine: 'Bravo! Zece minus trei egal șapte centimetri.', rau: 'Segmentul nu pornește de la zero. Scădem: zece minus trei egal șapte centimetri.' }, s: { obiecte: [rigla(3, 10)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: la semidreaptă, ordinea literelor contează. Semidreapta O A pornește din O și trece prin A. Semidreapta A O pornește din A și merge în partea cealaltă. Prima literă este mereu originea.', s: { obiecte: [D('c1', [{ p: [90, 60] }, { d: 'M90 60 H290', cul: '#fde68a' }, { p: [210, 60] }], 260, 110, 330), lit('o1', 'O', 260, 110, 330, 90, 60), lit('a1', 'A', 260, 110, 330, 210, 60), D('c2', [{ p: [210, 60] }, { d: 'M210 60 H10', cul: '#93c5fd' }, { p: [90, 60] }], 260, 250, 330), lit('o2', 'O', 260, 250, 330, 90, 60), lit('a2', 'A', 260, 250, 330, 210, 60), nume('n1', 'semidreapta OA', 520, 110, '#fde68a'), nume('n2', 'semidreapta AO', 520, 250, '#bfdbfe')], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Furnica Lina merge spre mușuroi pe un drum frânt, cu trei segmente: patru centimetri, trei centimetri și cinci centimetri. Lungimea unei linii frânte este suma lungimilor segmentelor ei.', s: { obiecte: [D('fu', FURNICA(false), 312, 170, 450), { k: 'furnica', e: '🐜', m: 40, x: 100, y: 232 }, { k: 'musuroi', e: '⛰️', m: 44, x: 526, y: 222 }, nume('s1', '4 cm', 130, 150, '#fde68a', 19), nume('s2', '3 cm', 274, 72, '#fde68a', 19), nume('s3', '5 cm', 480, 140, '#fde68a', 19)] } },
  { c: 'B', q: { text: 'Ce lungime are drumul frânt al furnicii?', rostit: 'Drumul are segmente de patru, trei și cinci centimetri. Ce lungime are tot drumul?', var: ['12 cm', '9 cm', '60 cm'], corect: '12 cm', bine: 'Corect! Patru plus trei plus cinci egal doisprezece centimetri.', rau: 'Adunăm lungimile segmentelor: patru plus trei fac șapte, plus cinci fac doisprezece centimetri.' }, s: { creta: ['4 cm + 3 cm + 5 cm = ?'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Dacă Lina ar merge drept, pe segmentul de la plecare până la mușuroi, ar avea doar nouă centimetri. Dintre toate drumurile dintre două puncte, segmentul este cel mai scurt.', s: { obiecte: [D('fu', FURNICA(true), 312, 170, 450), { k: 'furnica', e: '🐜', m: 40, x: 100, y: 232 }, { k: 'musuroi', e: '⛰️', m: 44, x: 526, y: 222 }, nume('s1', '4 cm', 130, 150, '#fde68a', 19), nume('s2', '3 cm', 274, 72, '#fde68a', 19), nume('s3', '5 cm', 480, 140, '#fde68a', 19), nume('s4', 'drept: 9 cm', 312, 264, '#bbf7d0', 19)], creta: ['4 cm + 3 cm + 5 cm = 12 cm'], cretaY: 330 } },
  { c: 'B', q: { text: 'Cu câți centimetri este mai scurt drumul drept?', rostit: 'Drumul frânt are doisprezece centimetri, iar cel drept are nouă centimetri. Cu câți centimetri este mai scurt drumul drept?', var: ['3 cm', '21 cm', '4 cm'], corect: '3 cm', bine: 'Bravo! Doisprezece minus nouă egal trei centimetri. Linia dreaptă scurtează drumul.', rau: 'Ca să aflăm cu cât e mai scurt, scădem: doisprezece minus nouă egal trei centimetri.' }, s: { creta: ['12 cm − 9 cm = ?'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Liniile sunt peste tot în jurul nostru. O sfoară întinsă între doi pomi e ca un segment. Raza unei lanterne e ca o semidreaptă. Șinele de tren, care par că nu se mai termină, ne amintesc de dreaptă.', s: { obiecte: [{ k: 'i1', e: '🧵', m: 70, x: 130, y: 160, l: 'segment' }, { k: 'i2', e: '🔦', m: 70, x: 312, y: 160, l: 'semidreaptă' }, { k: 'i3', e: '🛤️', m: 70, x: 494, y: 160, l: 'dreaptă' }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Dreapta nu are capete, semidreapta are unul, segmentul are două. Iar linia frântă e făcută din segmente!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte punctul și liniile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Punctul și liniile', randuri: ['Punctul se numește cu o literă mare: punctul A.', 'Prin două puncte trece o singură dreaptă.', 'Dreapta nu are capete, semidreapta are unul: originea.', 'Segmentul are două capete. Segmentele egale au aceeași lungime.', 'Linia frântă e făcută din segmente. Lungimea ei este suma lor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dreapta nu are capete, semidreapta are unul, originea, iar segmentul are două.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce putem numi o dreaptă, dacă folosim o singură literă?', null, 'o literă mică', ['o literă mare', 'o cifră'], 'Punctele primesc litere mari, iar dreapta, o literă mică, de exemplu d.'),
    b('Câte capete are o semidreaptă?', null, 1, [0, 2]),
    b('Un cerc desenat pe caiet este o linie…', 'Un cerc desenat pe caiet este o linie. Ce fel de linie?', 'curbă închisă', ['frântă închisă', 'curbă deschisă'], 'Cercul e rotund și se întoarce de unde a pornit.'),
    // mediu
    e('Câte drepte putem trasa prin două puncte?', null, 'una singură', ['două', 'oricâte'], 'Rigla se poate așeza pe două puncte într-un singur fel.'),
    e('Un segment stă pe riglă de la 4 la 11. Cât măsoară?', 'Un segment stă pe riglă de la patru la unsprezece. Cât măsoară?', '7 cm', ['11 cm', '15 cm'], 'Segmentul nu pornește de la zero: scade numărul de la început din cel de la sfârșit.'),
    e('O linie frântă are segmente de 2 cm, 5 cm și 3 cm. Ce lungime are?', 'O linie frântă are segmente de doi, cinci și trei centimetri. Ce lungime are?', '10 cm', ['8 cm', '30 cm'], 'Lungimea liniei frânte este suma lungimilor segmentelor ei.'),
    // de gândire
    e('O linie frântă închisă are 3 segmente egale, de câte 6 cm. Ce lungime are?', 'O linie frântă închisă are trei segmente egale, fiecare de câte șase centimetri. Ce lungime are?', '18 cm', ['9 cm', '12 cm'], 'Segmentele sunt egale: poți aduna de trei ori aceeași lungime sau poți înmulți.'),
    e('Pe o dreaptă sunt punctele A, B și C. Câte segmente au capetele în aceste puncte?', 'Pe o dreaptă sunt punctele A, B și C. Câte segmente diferite au capetele în aceste puncte?', 3, [2, 6], 'Caută toate perechile de puncte: A cu B, B cu C și încă una, mai lungă.'),
  ];
}

// Matematică, clasa a IV-a: Rotunjirea numerelor până la 1 000 000 la zeci de mii și la sute de mii (cifra ordinului și vecina
// din dreapta), același număr rotunjit la cele cinci ordine, cazurile cu 9 și cu 5, rotunjirea unor prețuri și distanțe. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-rotunjire-1000000', titlu: 'Rotunjim la zeci de mii și la sute de mii', icon: '🎯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-rotunjire-1000000'] };
export const CAPITOLE = ['Pornim', 'Zeci de mii', 'Sute de mii', 'Prețuri și distanțe', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 247 800
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const nr = (k, w, x, y, alt = {}) => ({ k, w: typeof w === 'number' ? fmt(w) : w, box: true, bg: '#fffbea', m: 30, x, y, ...alt });
// un număr de șase cifre pe ordine (SM ZM UM | S Z U); `ord` = ordinul la care rotunjim (galben), vecina lui din dreapta e albastră
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const cifre = (n, ord = null) => {
  const i = COLS.findIndex(([p]) => p === ord);
  return [
    { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: 26 },
    { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: 26 },
    ...COLS.map(([p, w], j) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[j], y: 70 })),
    ...COLS.map(([p], j) => ({ k: `d${p}`, w: String(n).padStart(6, '0')[j], box: true, m: 44, x: XS[j], y: 138, bg: j === i ? '#fde68a' : j === i + 1 ? '#bfdbfe' : '#fffbea', lumina: j === i })),
  ];
};
// axa numerelor: 11 gradații, din `pas` în `pas`, de la `de`; numerele scrise sub gradațiile 0, 5 și 10; `n` = numărul de rotunjit
const AX = (i) => 42 + i * 54;
const axa = (de, pas, n = null, y = 230) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: i % 5 === 0 ? fmt(de + i * pas) : undefined, m: 30, c: i % 10 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16 })),
  ...(n != null ? [{ k: 'nr', w: fmt(n), box: true, bg: '#fde68a', m: 24, x: Math.round(AX((n - de) / pas)), y: y - 84 }, { k: 'sageata', e: '⬇️', m: 26, x: Math.round(AX((n - de) / pas)), y: y - 42 }] : []),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia am rotunjit la zeci, la sute și la mii. Azi mergem mai departe: rotunjim la zeci de mii și la sute de mii.' },
  { c: 'C', poza: 'gandeste', t: 'Când numărul are șase cifre, cum știu la ce cifră să mă uit?' },
  { c: 'B', poza: 'arata', t: 'Regula rămâne aceeași. Găsim cifra ordinului la care rotunjim și ne uităm la vecina ei din dreapta. Dacă vecina este de la zero la patru, cifra rămâne. Dacă este de la cinci la nouă, cifra crește cu unu. În dreapta ei scriem numai zerouri.', s: { obiecte: [nr('jos', '0 1 2 3 4 → cifra rămâne', 312, 120, { bg: '#bfdbfe' }), nr('sus', '5 6 7 8 9 → cifra crește cu 1', 312, 210, { bg: '#fde68a' })] } },

  // Zeci de mii
  { cap: 1, c: 'B', poza: 'arata', t: 'Rotunjim două sute patruzeci și șapte de mii opt sute la zeci de mii. Cifra zecilor de mii este patru. Vecina ei din dreapta, cifra unităților de mii, este șapte.', s: { obiecte: cifre(247800, 'zm') } },
  { c: 'B', poza: 'arata', t: 'Șapte este mai mare decât cinci, deci patru crește la cinci. Toate cifrele din dreapta devin zero. Obținem două sute cincizeci de mii.', s: { obiecte: cifre(250000, 'zm'), creta: ['!247 800 ≈ 250 000 (la zeci de mii)'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Pe axă se vede de ce: numărul stă mai aproape de două sute cincizeci de mii decât de două sute patruzeci de mii. Rotunjirea alege numărul rotund cel mai apropiat.', s: { obiecte: axa(240000, 1000, 247800), creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 163 500 la zeci de mii', rostit: 'Rotunjește o sută șaizeci și trei de mii cinci sute la zeci de mii.', var: ['160 000', '170 000', '164 000'], corect: '160 000', bine: 'Bravo! Cifra zecilor de mii este șase, iar vecina ei, trei, este mai mică decât cinci. Șase rămâne: o sută șaizeci de mii.', rau: 'La zeci de mii ne uităm la cifra unităților de mii: trei. Trei este mai mic decât cinci, deci rotunjim în jos, la o sută șaizeci de mii.' }, s: { obiecte: cifre(163500, 'zm') } },

  // Sute de mii
  { cap: 2, c: 'B', poza: 'arata', t: 'La sute de mii, vecina din dreapta este cifra zecilor de mii. Rotunjim patru sute șaptezeci și două de mii o sută cincizeci. Cifra sutelor de mii este patru, iar vecina ei este șapte.', s: { obiecte: cifre(472150, 'sm') } },
  { c: 'B', poza: 'arata', t: 'Șapte este mai mare decât cinci, deci patru crește la cinci. Obținem cinci sute de mii. Toate cele cinci cifre din dreapta devin zero.', s: { obiecte: cifre(500000, 'sm'), creta: ['!472 150 ≈ 500 000 (la sute de mii)'], cretaY: 230 } },
  { c: 'B', q: { text: 'Rotunjește 238 900 la sute de mii', rostit: 'Rotunjește două sute treizeci și opt de mii nouă sute la sute de mii.', var: ['200 000', '300 000', '240 000'], corect: '200 000', bine: 'Corect! Vecina sutelor de mii este trei, mai mică decât cinci. Doi rămâne: două sute de mii.', rau: 'La sute de mii ne uităm doar la cifra zecilor de mii: trei. Trei este mai mic decât cinci, deci rotunjim în jos, la două sute de mii.' }, s: { obiecte: cifre(238900, 'sm'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Același număr se rotunjește diferit, după ordinul ales. Trei sute optzeci și șase de mii cinci sute patruzeci și șapte devine, pe rând, aceste cinci numere.', s: { obiecte: [nr('n', 386547, 312, 36, { m: 34, bg: '#fde68a' }), nr('r1', 'la zeci: 386 550', 170, 120, { m: 24 }), nr('r2', 'la sute: 386 500', 454, 120, { m: 24 }), nr('r3', 'la mii: 387 000', 170, 205, { m: 24 }), nr('r4', 'la zeci de mii: 390 000', 454, 205, { m: 24 }), nr('r5', 'la sute de mii: 400 000', 312, 290, { m: 24 })] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă rotunjesc nouă sute șaizeci de mii la sute de mii? Nouă ar trebui să crească la zece!', s: { obiecte: [nr('n', 960000, 312, 120, { m: 44 })] } },
  { c: 'B', poza: 'arata', t: 'Bine gândit! Nouă sute de mii și încă o sută de mii fac zece sute de mii, adică un milion. Așa că nouă sute șaizeci de mii, rotunjit la sute de mii, devine un milion.', s: { obiecte: [nr('n', 960000, 170, 120, { m: 36 }), nr('r', 1000000, 454, 120, { m: 36, bg: '#fde68a', l: 'la sute de mii' })], creta: ['!960 000 ≈ 1 000 000'], cretaY: 240 } },
  { c: 'B', q: { text: 'Rotunjește 296 400 la zeci de mii', rostit: 'Rotunjește două sute nouăzeci și șase de mii patru sute la zeci de mii.', var: ['300 000', '290 000', '200 000'], corect: '300 000', bine: 'Perfect! Vecina este șase, deci nouăzeci de mii crește cu încă zece mii. Două sute nouăzeci de mii plus zece mii fac trei sute de mii.', rau: 'Cifra unităților de mii este șase, deci rotunjim în sus. După două sute nouăzeci de mii, următoarea zece de mii este trei sute de mii.' }, s: { obiecte: cifre(296400, 'zm'), creta: [] } },
  { c: 'B', q: { text: 'Rotunjește 450 000 la sute de mii', rostit: 'Rotunjește patru sute cincizeci de mii la sute de mii.', var: ['500 000', '400 000', '450 000'], corect: '500 000', bine: 'Bravo! Numărul este exact la jumătate, iar la cinci rotunjim mereu în sus: cinci sute de mii.', rau: 'Vecina sutelor de mii este cinci. La cinci rotunjim mereu în sus, deci obținem cinci sute de mii.' }, s: { obiecte: axa(400000, 10000, 450000) } },

  // Prețuri și distanțe
  { cap: 3, c: 'B', poza: 'arata', t: 'Rotunjirea ne ajută în viața de zi cu zi. O mașină costă optzeci și șapte de mii patru sute de lei. Rotunjit la mii, spunem că mașina costă cam optzeci și șapte de mii de lei. Rotunjit la zeci de mii, cam nouăzeci de mii.', s: { obiecte: [{ k: 'masina', e: '🚗', m: 80, x: 312, y: 80 }], creta: ['87 400 lei ≈ 87 000 lei (la mii)', '87 400 lei ≈ 90 000 lei (la zeci de mii)'], cretaY: 200 } },
  { c: 'B', q: { text: '🏠 O casă costă 245 600 de lei. Cam câți lei, rotunjit la zeci de mii?', rostit: 'O casă costă două sute patruzeci și cinci de mii șase sute de lei. Cam câți lei costă, dacă rotunjim la zeci de mii?', var: ['250 000', '240 000', '200 000'], corect: '250 000', bine: 'Corect! Cifra zecilor de mii este patru, iar vecina ei este cinci. La cinci urcăm: două sute cincizeci de mii de lei.', rau: 'La zeci de mii ne uităm la unitățile de mii: cinci. La cinci rotunjim în sus, deci casa costă cam două sute cincizeci de mii de lei.' }, s: { obiecte: [{ k: 'casa', e: '🏠', m: 80, x: 312, y: 80 }], creta: ['245 600 lei ≈ ?'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Și distanțele se rotunjesc. De la Pământ până la Lună sunt, în medie, cam trei sute optzeci și patru de mii patru sute de kilometri. Rotunjit la sute de mii, spunem că Luna este la aproximativ patru sute de mii de kilometri.', s: { obiecte: [{ k: 'pamant', e: '🌍', m: 70, x: 120, y: 100 }, { k: 'luna', e: '🌙', m: 60, x: 504, y: 100 }], creta: ['384 400 km ≈ 400 000 km (la sute de mii)'], cretaY: 220 } },
  { c: 'B', q: { text: '🌙 Rotunjește 384 400 km la zeci de mii', rostit: 'Rotunjește trei sute optzeci și patru de mii patru sute de kilometri la zeci de mii.', var: ['380 000 km', '390 000 km', '384 000 km'], corect: '380 000 km', bine: 'Bravo! Cifra zecilor de mii este opt, iar vecina ei, patru, este mai mică decât cinci. Opt rămâne: trei sute optzeci de mii de kilometri.', rau: 'La zeci de mii ne uităm la cifra unităților de mii: patru. Patru este mai mic decât cinci, deci rotunjim în jos, la trei sute optzeci de mii de kilometri.' }, s: { obiecte: cifre(384400, 'zm'), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Găsesc cifra ordinului, mă uit o dată la vecina din dreapta, iar în dreapta scriu numai zerouri.', s: { obiecte: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum rotunjim numerele până la un milion.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Rotunjim numerele mari', randuri: ['Găsim cifra ordinului și ne uităm la vecina din dreapta.', 'Vecina de la 0 la 4: cifra rămâne. De la 5 la 9: crește cu 1.', 'În dreapta cifrei scriem numai zerouri.', 'La zeci de mii ne uităm la unitățile de mii: 247 800 devine 250 000.', 'La sute de mii ne uităm la zecile de mii: 472 150 devine 500 000.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește cifra ordinului și uită-te la vecina din dreapta: de la zero la patru rămâne, de la cinci la nouă crește cu unu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('538 270 rotunjit la mii', 'Rotunjește cinci sute treizeci și opt de mii două sute șaptezeci la mii.', '538 000', ['539 000', '540 000'], 'La mii, uită-te la cifra sutelor.'),
    e('72 650 rotunjit la zeci de mii', 'Rotunjește șaptezeci și două de mii șase sute cincizeci la zeci de mii.', '70 000', ['80 000', '73 000'], 'La zeci de mii, uită-te la cifra unităților de mii.'),
    e('652 000 rotunjit la sute de mii', 'Rotunjește șase sute cincizeci și două de mii la sute de mii.', '700 000', ['600 000', '650 000'], 'La sute de mii, uită-te la cifra zecilor de mii.'),
    e('395 820 rotunjit la zeci de mii', 'Rotunjește trei sute nouăzeci și cinci de mii opt sute douăzeci la zeci de mii.', '400 000', ['390 000', '300 000'], 'Vecina este cinci, deci urci. După trei sute nouăzeci de mii vine patru sute de mii.'),
    e('849 999 rotunjit la sute de mii', 'Rotunjește opt sute patruzeci și nouă de mii nouă sute nouăzeci și nouă la sute de mii.', '800 000', ['900 000', '850 000'], 'Uită-te doar la cifra zecilor de mii. Cifrele de nouă de mai departe nu contează.'),
    e('🏙️ Un oraș are 318 650 de locuitori. Cam câți, la zeci de mii?', 'Un oraș are trei sute optsprezece mii șase sute cincizeci de locuitori. Cam câți locuitori are, dacă rotunjim la zeci de mii?', '320 000', ['310 000', '300 000'], 'Cifra zecilor de mii este unu, iar vecina ei este opt.'),
  ];
}

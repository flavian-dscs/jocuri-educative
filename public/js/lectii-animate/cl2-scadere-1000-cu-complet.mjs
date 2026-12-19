// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Scăderea până la 1000, cu trecere peste ordin, pe larg:
// termenii (descăzut, scăzător, diferență), desfacerea unei zeci în zece unități și a unei sute în zece zeci (cu desen),
// scrierea în coloană cu cifrele tăiate, desfacerea de două ori, zero la zeci și sutele întregi, proba prin adunare și prin scădere,
// capcanele (scădem invers, uităm să micșorăm vecinul), probleme cu „cât rămâne” și „câte mai are”. Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-scadere-1000-cu-complet', baza: 'cl2-scadere-1000-cu', titlu: 'Scăderea până la 1000, cu trecere peste ordin', icon: '➖', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-scadere-0-1000-cu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U); cifrele din fața numărului (zerourile) nu se scriu.
// sus = cifrele noi, scrise mic deasupra după ce desfacem ({ z: 4, u: 12 }); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const X = { s: 120, z: 180, u: 240 };
const LOC = { s: 100, z: 10, u: 1 };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });
const coloana = (a, b, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  const are = (n, p) => n >= LOC[p] || p === 'u';
  return [
    { k: 'hs', w: 'S', m: 24, c: '#f9a8d4', x: X.s, y: 24 },
    { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: X.z, y: 24 },
    { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: X.u, y: 24 },
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...['s', 'z', 'u'].filter((p) => are(a, p)).map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', '−', 65, 160),
    ...['s', 'z', 'u'].filter((p) => are(b, p)).map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 22 }, 60, 455);

// descăzutul desenat: sutele („100”) sus, zecile („10”) la mijloc, unitățile (bile) jos; cele luate sunt tăiate.
// Obiectele de numărat stau în grupe de câte 5: după al cincilea lăsăm un mic spațiu.
const GOL = 18;
const sir = (p, cate, pas, o, y, tai) => {
  const lat = (cate - 1) * pas + Math.floor((cate - 1) / 5) * GOL;
  return Array.from({ length: cate }, (_, i) => ({ k: `${p}${i}`, ...o, x: Math.round(312 - lat / 2 + i * pas + Math.floor(i / 5) * GOL), y, tai: i >= cate - tai }));
};
const desen = (s, z, u, [ts, tz, tu] = [0, 0, 0]) => [
  ...sir('s', s, 84, { w: '100', box: true, bg: '#93c5fd', m: 26 }, 50, ts),
  ...sir('z', z, 62, { w: '10', box: true, bg: '#bfdbfe', m: 24 }, 120, tz),
  ...sir('u', u, 44, { e: '🟡', m: 30 }, 185, tu),
];
const A1 = { sus: { z: 3, u: 12 }, tai: ['z', 'u'] }; // 342: desfacem o zece
const B1 = { sus: { s: 6, z: 12 }, tai: ['s', 'z'] }; // 726: desfacem o sută
const C1 = { sus: { s: 5, z: 11, u: 11 }, tai: ['s', 'z', 'u'] }; // 621: desfacem de două ori
const D1 = { sus: { s: 3, z: 9, u: 13 }, tai: ['s', 'z', 'u'] }; // 403: zero la zeci
const MAGAZIN = [{ k: 'bani', e: '💰', l: 'are 500 de lei', m: 80, x: 190, y: 90 }, { k: 'set', e: '🎨', l: 'trusa: 368 de lei', m: 80, x: 434, y: 90 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere până la o mie, chiar și atunci când sus sunt prea puține unități sau zeci. Învățăm pe larg cum desfacem, ce facem cu zero și cum facem proba.' },
  { c: 'C', poza: 'gandeste', t: 'Școala noastră are trei sute patruzeci și doi de elevi. O sută optsprezece au plecat în excursie. Câți au rămas la școală? La unități, din doi nu pot lua opt!', s: { obiecte: [], creta: ['342 − 118 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ne amintim numele: trei sute patruzeci și doi este descăzutul, o sută optsprezece este scăzătorul, iar rezultatul este diferența. Când sus e prea puțin, desfacem ceva de la vecinul din stânga.', s: { creta: ['342 − 118 = ?', 'descăzut − scăzător = diferență'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Uite descăzutul desenat: trei sute, patru zeci și două unități. Din două bile nu putem lua opt.', s: { obiecte: desen(3, 4, 2), creta: ['342 − 118 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Desfacem o zece în zece unități. Acum avem trei sute, trei zeci și douăsprezece unități. Numărul este același, doar l-am scris altfel!', s: { obiecte: desen(3, 3, 12), creta: ['342 = 3 sute, 3 zeci, 12 unități'], cretaY: 260 } },
  { c: 'B', q: { text: '12 − 8 = ?', rostit: 'Acum putem lua. Douăsprezece unități minus opt. Cât fac?', var: [4, 6, 3], corect: 4, bine: 'Bravo! Rămân patru unități. La zeci: trei minus unu fac doi. La sute: trei minus unu fac doi.', rau: 'Din douăsprezece luăm doi și ajungem la zece, apoi încă șase: rămân patru.' } },
  { c: 'B', poza: 'bucuros', t: 'Au rămas la școală două sute douăzeci și patru de elevi. Diferența este două sute douăzeci și patru.', s: { obiecte: desen(3, 3, 12, [1, 1, 8]), creta: ['U: 12 − 8 = 4, Z: 3 − 1 = 2', 'S: 3 − 1 = 2', '!342 − 118 = 224'], cretaY: 245 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum în coloană. Doi e mai mic decât opt, deci desfacem o zece. Tăiem patru la zeci și scriem trei deasupra. La unități scriem doisprezece.', s: { obiecte: [...coloana(342, 118, { ...A1, lum: 'u' }), ...pasi(['Desfacem o zece:', '4 zeci → 3 zeci', '2 unități → 12'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unități: doisprezece minus opt fac patru. Zeci: trei minus unu fac doi. Sute: trei minus unu fac doi. Diferența este două sute douăzeci și patru.', s: { obiecte: [...coloana(342, 118, { ...A1, r: { u: 4, z: 2, s: 2 } }), ...pasi(['U: 12 − 8 = 4', 'Z: 3 − 1 = 2', 'S: 3 − 1 = 2'])] } },
  { c: 'B', poza: 'arata', t: 'Uneori zecile sunt prea puține. Șapte sute douăzeci și șase minus două sute optzeci și patru. Unități: șase minus patru fac doi. Zeci: din două nu putem lua opt.', s: { obiecte: coloana(726, 284, { r: { u: 2 }, lum: 'z' }) } },
  { c: 'B', poza: 'arata', t: 'Desfacem o sută în zece zeci. Șapte sute devin șase sute, iar două zeci devin douăsprezece zeci. Doisprezece minus opt fac patru, iar șase minus doi fac patru.', s: { obiecte: [...coloana(726, 284, { ...B1, r: { u: 2, z: 4, s: 4 } }), ...pasi(['Desfacem o sută:', '7 sute → 6 sute', '2 zeci → 12 zeci'])], creta: ['!726 − 284 = 442'], cretaY: 300 } },
  { c: 'B', q: { text: '835 − 362 = ?', rostit: 'Opt sute treizeci și cinci minus trei sute șaizeci și doi. Cât fac?', var: [473, 533, 573], corect: 473, bine: 'Bravo! Cinci minus doi fac trei. La zeci desfacem o sută: treisprezece minus șase fac șapte. La sute au rămas șapte: șapte minus trei fac patru.', rau: 'La zeci, din trei nu putem lua șase: desfacem o sută și avem treisprezece zeci. Treisprezece minus șase fac șapte. La sute rămân șapte: șapte minus trei fac patru. Patru sute șaptezeci și trei.' }, s: { obiecte: coloana(835, 362), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu. Aici desfacem de două ori: șase sute douăzeci și unu minus două sute patruzeci și șapte.', s: { obiecte: coloana(621, 247), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'La unități, din unu nu pot lua șapte. Desfac o zece: unsprezece minus șapte fac patru. La zeci a rămas doar o zece.', s: { obiecte: coloana(621, 247, { sus: { z: 1, u: 11 }, tai: ['z', 'u'], r: { u: 4 } }) } },
  { c: 'B', q: { text: '11 − 4 = ?', rostit: 'La zeci, din unu nu putem lua patru. Desfacem o sută: unsprezece minus patru. Cât fac?', var: [7, 3, 6], corect: 7, bine: 'Corect! Scriem șapte la zeci. La sute, din șase au rămas cinci.', rau: 'Din unsprezece luăm unu și ajungem la zece, apoi încă trei: rămân șapte.' }, s: { obiecte: coloana(621, 247, { ...C1, r: { u: 4 }, lum: 'z' }) } },
  { c: 'C', poza: 'bucuros', t: 'La sute au rămas cinci. Cinci minus doi fac trei. Diferența este trei sute șaptezeci și patru!', s: { obiecte: coloana(621, 247, { ...C1, r: { u: 4, z: 7, s: 3 } }), creta: ['!621 − 247 = 374'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: diferența plus scăzătorul dă descăzutul. Trei sute șaptezeci și patru plus două sute patruzeci și șapte fac șase sute douăzeci și unu.', s: { obiecte: [], creta: ['621 − 247 = 374', '!proba: 374 + 247 = 621'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Proba se poate face și prin scădere: descăzutul minus diferența dă scăzătorul. Șase sute douăzeci și unu minus trei sute șaptezeci și patru fac două sute patruzeci și șapte.', s: { creta: ['621 − 247 = 374', 'proba: 374 + 247 = 621', 'proba: 621 − 374 = 247'], cretaY: 130 } },
  { c: 'B', q: { text: 'Proba pentru 512 − 286 = 226: 226 + 286 = ?', rostit: 'Facem proba pentru cinci sute doisprezece minus două sute optzeci și șase egal două sute douăzeci și șase. Două sute douăzeci și șase plus două sute optzeci și șase. Cât fac?', var: [512, 412, 502], corect: 512, bine: 'Perfect! Am obținut descăzutul, cinci sute doisprezece. Scăderea a fost corectă.', rau: 'Șase plus șase fac doisprezece: scriem doi, mutăm o zece. Unu plus doi plus opt fac unsprezece: scriem unu, mutăm o sută. Unu plus doi plus doi fac cinci. Cinci sute doisprezece, chiar descăzutul.' }, s: { creta: ['512 − 286 = 226', 'proba: 226 + 286 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scădem invers. La patru sute șaizeci și trei minus o sută douăzeci și șapte, unii copii fac șapte minus trei. Greșit! Scădem mereu cifra de jos din cifra de sus. Desfacem o zece: treisprezece minus șapte fac șase.', s: { obiecte: coloana(463, 127, { sus: { z: 5, u: 13 }, tai: ['z', 'u'], r: { u: 6 }, lum: 'u' }), creta: ['greșit: 7 − 3 = 4', 'corect: 13 − 7 = 6'], cretaY: 290 } },
  { c: 'B', q: { text: '463 − 127 = ?', rostit: 'A doua capcană: uităm că vecinul s-a micșorat. Cât face patru sute șaizeci și trei minus o sută douăzeci și șapte?', var: [336, 346, 344], corect: 336, bine: 'Bravo! După ce am desfăcut o zece, la zeci au rămas cinci. Cinci minus doi fac trei, patru minus unu fac trei. Trei sute treizeci și șase.', rau: 'După ce desfacem o zece, la zeci rămân cinci, nu șase. Cinci minus doi fac trei, patru minus unu fac trei: trei sute treizeci și șase.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zero la zeci. Patru sute trei minus o sută cincizeci și opt. La unități, din trei nu putem lua opt, dar la zeci nu avem nicio zece de desfăcut!', s: { obiecte: coloana(403, 158, { lum: 'z' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mergem la sute. Desfacem o sută în zece zeci, apoi o zece în zece unități. Rămân trei sute, nouă zeci și treisprezece unități.', s: { obiecte: coloana(403, 158, D1), creta: ['403 = 3 sute, 9 zeci, 13 unități'], cretaY: 300 } },
  { c: 'B', q: { text: '403 − 158 = ?', rostit: 'Acum scădem: treisprezece minus opt, nouă minus cinci, trei minus unu. Cât fac?', var: [245, 355, 255], corect: 245, bine: 'Super! Cinci unități, patru zeci și două sute: două sute patruzeci și cinci.', rau: 'Treisprezece minus opt fac cinci, nouă minus cinci fac patru, trei minus unu fac doi. Două sute patruzeci și cinci.' } },
  { c: 'B', poza: 'arata', t: 'La fel facem la sutele întregi. Șase sute minus două sute patruzeci și cinci: desfacem o sută în nouă zeci și zece unități. Zece minus cinci, nouă minus patru, cinci minus doi: trei sute cincizeci și cinci.', s: { obiecte: coloana(600, 245, { sus: { s: 5, z: 9, u: 10 }, tai: ['s', 'z', 'u'], r: { u: 5, z: 5, s: 3 } }), creta: ['!600 − 245 = 355'], cretaY: 300 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la magazin. Andrei are cinci sute de lei și cumpără o trusă de pictură de trei sute șaizeci și opt de lei. Câți lei îi rămân?', s: { obiecte: MAGAZIN, creta: [] } },
  { c: 'B', q: { text: '500 − 368 = ?', rostit: 'Cinci sute minus trei sute șaizeci și opt. Câți lei îi rămân?', var: [132, 232, 142], corect: 132, bine: 'Corect! Desfacem o sută în nouă zeci și zece unități. Zece minus opt fac doi, nouă minus șase fac trei, patru minus trei fac unu. O sută treizeci și doi de lei.', rau: 'Cinci sute înseamnă patru sute, nouă zeci și zece unități. Zece minus opt fac doi, nouă minus șase fac trei, patru minus trei fac unu: o sută treizeci și doi de lei.' }, s: { creta: ['500 − 368 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Încă o problemă. O carte are trei sute douăzeci și patru de pagini. Maria a citit o sută cincizeci și șapte. Câte pagini mai are de citit?', s: { obiecte: [{ k: 'carte', e: '📖', l: '324 de pagini', m: 90, x: 312, y: 100 }], creta: ['324 − 157 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Paisprezece minus șapte fac șapte. Unsprezece minus cinci fac șase. Doi minus unu fac unu. Mai are de citit o sută șaizeci și șapte de pagini!', s: { creta: ['!324 − 157 = 167'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană, cu trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea cu trecere peste ordin', randuri: ['Descăzutul minus scăzătorul dă diferența.', 'Sus e prea puțin? Desfacem o zece sau o sută.', 'Vecinul desfăcut scade cu unu: îl tăiem și scriem deasupra.', 'Zero la zeci? Desfacem întâi o sută: 403 − 158 = 245.', 'Proba prin adunare: 374 + 247 = 621.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începe cu unitățile. Dacă sus sunt prea puține, desfă o zece sau o sută. Dacă la zeci e zero, desfă întâi o sută în zece zeci.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('351 − 126 = ?', 'Trei sute cincizeci și unu minus o sută douăzeci și șase. Cât fac?', 225, [235, 215]),
    b('527 − 263 = ?', 'Cinci sute douăzeci și șapte minus două sute șaizeci și trei. Cât fac?', 264, [364, 344]),
    b('640 − 25 = ?', 'Șase sute patruzeci minus douăzeci și cinci. Cât fac?', 615, [625, 390], 'Douăzeci și cinci are doar zeci și unități. Așază-l la dreapta.'),
    // mediu
    e('832 − 475 = ?', 'Opt sute treizeci și doi minus patru sute șaptezeci și cinci. Cât fac?', 357, [457, 443]),
    e('705 − 368 = ?', 'Șapte sute cinci minus trei sute șaizeci și opt. Cât fac?', 337, [447, 347]),
    e('🚲 O bicicletă costă 450 de lei. O trotinetă costă cu 185 de lei mai puțin. Cât costă trotineta?', 'O bicicletă costă patru sute cincizeci de lei. O trotinetă costă cu o sută optzeci și cinci de lei mai puțin. Cât costă trotineta?', 265, [635, 275], 'Cu mai puțin înseamnă că scazi.'),
    // de gândire
    e('Cu cât este mai mare 913 decât 547?', 'Cu cât este mai mare nouă sute treisprezece decât cinci sute patruzeci și șapte?', 366, [376, 434], 'Cu cât mai mare aflăm prin scădere. La zeci e zero după ce desfaci: desfă o sută.'),
    e('1000 − 375 = ?', 'O mie minus trei sute șaptezeci și cinci. Cât fac?', 625, [735, 725], 'O mie înseamnă nouă sute, nouă zeci și zece unități.'),
  ];
}

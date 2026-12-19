// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Numerele de trei cifre, pe larg: cel mai mic și cel mai mare
// număr de trei cifre, locul cifrei și valoarea ei (555 = 500 + 50 + 5), descompunerea în sute, zeci și unități, citirea și scrierea
// cu litere („și” doar între zeci și unități, 11–19 după sute), formarea numărului din bucăți amestecate, zero pe locul gol;
// capcanele (305 și 350, „trei sute și patruzeci”, 214 nu e 240), aplicații: mere în lăzi și coșuri, numere formate din cartonașe. Profesor: Cifo.
import { FINAL, randCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-numere-trei-cifre-complet', baza: 'cl2-numere-trei-cifre', titlu: 'Numerele de trei cifre: sute, zeci, unități', icon: '🔢', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-numere-trei-cifre'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const VERDE = '#bbf7d0';
const ROSU = '#fecaca';
// un șir de obiecte de numărat, în grupe de câte cinci (cu un spațiu între grupe), centrat pe tablă
const sir5 = (p, cate, pas, gol, o, y, lum = false) => {
  const xs = Array.from({ length: cate }, (_, i) => Math.floor(i / 5) * (4 * pas + gol) + (i % 5) * pas);
  const dx = 312 - (xs[cate - 1] || 0) / 2;
  return xs.map((x, i) => ({ k: `${p}${i}`, ...o, x: Math.round(x + dx), y, lumina: lum }));
};
// un număr desenat: sutele (cartonașe „100”) sus, zecile („10”) la mijloc, unitățile (bile) jos
const desen = (n, lum = null) => [
  ...sir5('s', Math.floor(n / 100), 62, 30, { w: '100', box: true, bg: '#93c5fd', m: 24 }, 55, lum === 's'),
  ...sir5('z', Math.floor(n / 10) % 10, 52, 26, { w: '10', box: true, bg: '#bfdbfe', m: 22 }, 130, lum === 'z'),
  ...sir5('u', n % 10, 42, 26, { e: '🟡', m: 30 }, 205, lum === 'u'),
];
// tabelul S Z U, cu câte o cifră pe cartonaș
const XS = 232, XZ = 312, XU = 392;
const tabel = (n, lum = null, y = 130) => [
  ...[['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 34, c: GALBEN, x, y: y - 72 })),
  ...[['cs', Math.floor(n / 100), XS, 's'], ['cz', Math.floor(n / 10) % 10, XZ, 'z'], ['cu', n % 10, XU, 'u']].map(([k, c, x, col]) => ({ k, w: String(c), box: true, m: 52, x, y, bg: lum === col ? GALBEN : '#fffbea', lumina: lum === col })),
];
const nr = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, m: 44, bg: '#fffbea', x, y, ...alt });
// capcane: în stânga scrierea greșită (tăiată), în dreapta cea corectă
const gresitCorect = (perechi) => perechi.flatMap(([gr, ok], i) => [
  { k: `g${i}`, w: gr, box: true, bg: ROSU, m: 22, x: 165, y: 90 + i * 110, tai: true },
  { k: `o${i}`, w: ok, box: true, bg: VERDE, m: 22, x: 459, y: 90 + i * 110, lumina: true },
]);
// merele bunicului: 3 lăzi de câte 100, 5 coșuri de câte 10, 8 mere (cinci și încă trei)
const MERE = [
  ...sir5('l', 3, 120, 0, { e: '📦', l: '100 de mere', m: 50 }, 55),
  ...sir5('k', 5, 100, 0, { e: '🧺', l: '10 mere', m: 44 }, 160),
  ...sir5('m', 8, 44, 30, { e: '🍎', m: 34 }, 260),
];
const CARTONASE = [4, 0, 7].map((c, i) => ({ k: `cc${c}`, w: String(c), box: true, bg: GALBEN, m: 56, x: 192 + i * 120, y: 100 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm pe larg cu numerele de trei cifre. Le formăm, le citim, le scriem și le descompunem în sute, zeci și unități.' },
  { c: 'C', poza: 'gandeste', t: 'Numerele de trei cifre încep de la o sută?' },
  { c: 'B', poza: 'arata', t: 'Da! Cel mai mic număr de trei cifre este o sută. Cel mai mare este nouă sute nouăzeci și nouă. După el vine o mie, care are patru cifre.', s: { obiecte: [nr('m1', '100', 170, 110, 'cel mai mic'), nr('m2', '999', 454, 110, 'cel mai mare')], creta: ['999 + 1 = 1000'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Fiecare cifră stă pe locul ei: sutele în stânga, zecile la mijloc, unitățile în dreapta. Locul îi spune cifrei cât valorează.', s: { obiecte: tabel(243), creta: [] } },
  { c: 'B', q: { text: 'Pe ce loc stă cifra unităților?', var: ['în dreapta', 'în stânga', 'la mijloc'], corect: 'în dreapta', bine: 'Corect! Unitățile stau mereu în dreapta, la sfârșitul numărului.', rau: 'Unitățile stau în dreapta. Sutele sunt în stânga, iar zecile la mijloc.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un număr îl putem desena. Două sute patruzeci și trei înseamnă două cartonașe de o sută, patru cartonașe de zece și trei bile.', s: { obiecte: desen(243), creta: ['2 sute, 4 zeci, 3 unități'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Îl putem și descompune, adică desface după locul cifrelor. Două sute patruzeci și trei înseamnă două sute, plus patruzeci, plus trei.', s: { obiecte: tabel(243), creta: ['!243 = 200 + 40 + 3'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Uite ceva interesant: cinci sute cincizeci și cinci. Toate cifrele sunt cinci, dar fiecare valorează altceva. Primul cinci înseamnă cinci sute, al doilea cincizeci, al treilea doar cinci.', s: { obiecte: tabel(555), creta: ['555 = 500 + 50 + 5'], cretaY: 230 } },
  { c: 'B', q: { text: 'În 777, cât valorează cifra 7 din mijloc?', rostit: 'În numărul șapte sute șaptezeci și șapte, cât valorează cifra șapte din mijloc?', var: [70, 7, 700], corect: 70, bine: 'Bravo! Cifra din mijloc arată zecile: șapte zeci, adică șaptezeci.', rau: 'Cifra din mijloc stă pe locul zecilor. Șapte zeci înseamnă șaptezeci.' }, s: { obiecte: tabel(777, 'z'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Citim numărul de la stânga la dreapta: întâi sutele, apoi zecile și unitățile, ca la numerele mai mici. Patru sute șaizeci și doi.', s: { obiecte: [nr('n1', '462', 312, 110, 'patru sute șaizeci și doi', { m: 56 })] } },
  { c: 'B', poza: 'arata', t: 'Când îl scriem cu litere, cuvântul și apare doar între zeci și unități. După sute nu punem și: trei sute patruzeci și cinci.', s: { obiecte: [nr('n1', '345', 312, 70, undefined, { m: 50 }), ...randCuv([['w1', 'trei sute'], ['w2', 'patruzeci'], ['w3', 'și'], ['w4', 'cinci']], 200)] } },
  { c: 'B', poza: 'arata', t: 'După sute pot veni și numerele de la unsprezece la nouăsprezece, scrise dintr-un cuvânt: două sute paisprezece. Iar dacă vin doar unități, le scriem direct: o sută unu.', s: { obiecte: [nr('a1', '214', 110, 70, undefined, { m: 34 }), { k: 'b1', w: 'două sute paisprezece', box: true, m: 24, x: 380, y: 70 }, nr('a2', '101', 110, 170, undefined, { m: 34 }), { k: 'b2', w: 'o sută unu', box: true, m: 24, x: 380, y: 170 }, nr('a3', '560', 110, 270, undefined, { m: 34 }), { k: 'b3', w: 'cinci sute șaizeci', box: true, m: 24, x: 380, y: 270 }] } },
  { c: 'B', q: { text: 'Cum se citește 718?', rostit: 'Cum se citește numărul de pe tablă?', var: ['șapte sute optsprezece', 'șapte sute optzeci', 'șapte sute și optsprezece'], corect: 'șapte sute optsprezece', bine: 'Bravo! Șapte sute, apoi o zece și opt unități: optsprezece.', rau: 'Avem șapte sute, o zece și opt unități. Citim: șapte sute optsprezece, fără și după sute.' }, s: { obiecte: [nr('n1', '718', 312, 130, undefined, { m: 60 })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Îți dau bucățile amestecate: trei unități, șase sute și două zeci. Ce număr formăm?', s: { obiecte: [], creta: ['3 unități, 6 sute, 2 zeci'], cretaY: 120 } },
  { c: 'C', poza: 'gandeste', t: 'Pun fiecare bucată la locul ei. Sutele: șase. Zecile: doi. Unitățile: trei. Șase sute douăzeci și trei!', s: { obiecte: tabel(623), creta: ['3 unități, 6 sute, 2 zeci', '!623'], cretaY: 230 } },
  { c: 'B', q: { text: '4 zeci, 8 unități și 1 sută = ?', rostit: 'Patru zeci, opt unități și o sută. Ce număr formăm?', var: [148, 481, 418], corect: 148, bine: 'Bravo! Ordinea în care le spunem nu contează. Sutele: unu, zecile: patru, unitățile: opt. O sută patruzeci și opt.', rau: 'Punem fiecare bucată la locul ei: o sută, patru zeci, opt unități. Numărul este o sută patruzeci și opt.' }, s: { obiecte: desen(148), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum tu scrii cu cifre numărul cinci sute șapte.', s: { obiecte: [{ k: 'ac', w: 'cinci sute șapte', box: true, m: 34, x: 312, y: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cinci sute șapte. Scriu cinci, apoi șapte!', s: { obiecte: [{ k: 'ac', w: 'cinci sute șapte', box: true, m: 34, x: 312, y: 90 }, { k: 'an', w: '57', box: true, bg: ROSU, m: 50, x: 312, y: 220 }] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Cinci sute șapte nu are zeci, dar locul zecilor nu rămâne gol. Scriem acolo zero: cinci, zero, șapte. Fără zero, numărul ar fi doar cincizeci și șapte.', s: { obiecte: [{ k: 'ac', w: 'cinci sute șapte', box: true, m: 34, x: 312, y: 90 }, { k: 'gr', w: '57', box: true, bg: ROSU, m: 50, x: 200, y: 210, tai: true }, { k: 'an', w: '507', box: true, bg: VERDE, m: 50, x: 424, y: 210, lumina: true }], creta: ['507 = 5 sute, 0 zeci, 7 unități'], cretaY: 300 } },
  { c: 'B', q: { text: 'Cum se scrie: nouă sute treizeci?', rostit: 'Cum se scrie cu cifre numărul nouă sute treizeci?', var: [930, 903, 93], corect: 930, bine: 'Corect! Nouă sute, trei zeci și nicio unitate: nouă, trei, zero.', rau: 'Nouă sute treizeci are trei zeci și nicio unitate. Punem zero la unități: nouă, trei, zero.' }, s: { obiecte: [], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zero pe locuri diferite. Trei sute cinci și trei sute cincizeci au aceleași cifre, dar sunt numere diferite. La primul lipsesc zecile, la al doilea lipsesc unitățile.', s: { obiecte: [nr('n1', '305', 170, 110, '3 sute, 0 zeci, 5 unități'), nr('n2', '350', 454, 110, '3 sute, 5 zeci, 0 unități')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul și pus greșit. Nu scriem trei sute și patruzeci, ci trei sute patruzeci. Și stă doar între zeci și unități.', s: { obiecte: gresitCorect([['trei sute și patruzeci', 'trei sute patruzeci'], ['o sută și cinci', 'o sută cinci']]) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele de la unsprezece la nouăsprezece, la sfârșit. Două sute paisprezece înseamnă două sute, o zece și patru unități. Nu este două sute patruzeci!', s: { obiecte: tabel(214), creta: ['214 = 200 + 10 + 4'], cretaY: 230 } },
  { c: 'B', q: { text: 'Cum se scrie: o sută șaisprezece?', rostit: 'Cum se scrie cu cifre numărul o sută șaisprezece?', var: [116, 160, 106], corect: 116, bine: 'Bravo! O sută, o zece și șase unități: unu, unu, șase.', rau: 'Șaisprezece înseamnă o zece și șase unități. Scriem unu la sute, unu la zeci și șase la unități.' }, s: { obiecte: [], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Bunicul a cules mere. A umplut trei lăzi cu câte o sută de mere și cinci coșuri cu câte zece mere. Pe masă au mai rămas opt mere.', s: { obiecte: MERE } },
  { c: 'B', q: { text: 'Câte mere are bunicul în total?', var: [358, 385, 3058], corect: 358, bine: 'Bravo! Trei sute, cinci zeci și opt unități: trei sute cincizeci și opt de mere.', rau: 'Lăzile sunt sutele: trei. Coșurile sunt zecile: cinci. Merele de pe masă sunt unitățile: opt. Trei sute cincizeci și opt de mere.' } },
  { c: 'B', poza: 'arata', t: 'Acum un joc cu cartonașe: patru, zero și șapte. Formăm numere de trei cifre, cu fiecare cifră o singură dată. Zero nu poate sta primul, altfel numărul nu mai are trei cifre.', s: { obiecte: CARTONASE, creta: ['047 = 47, are doar 2 cifre'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care este cel mai mare număr format din 4, 0 și 7?', rostit: 'Care este cel mai mare număr format din cifrele patru, zero și șapte?', var: [740, 704, 470], corect: 740, bine: 'Bravo! Cea mai mare cifră, șapte, merge la sute. Apoi patru la zeci și zero la unități.', rau: 'Punem cea mai mare cifră la sute: șapte. Apoi patru, apoi zero. Șapte sute patruzeci.' }, s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Și cel mai mic este patru sute șapte! Zero nu poate sta primul, așa că pun patru în față.', s: { creta: ['cel mai mare: 740', 'cel mai mic: 407'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum sunt făcute numerele de trei cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numerele de trei cifre', randuri: ['Prima cifră: sutele. A doua: zecile. A treia: unitățile.', '243 = 200 + 40 + 3.', 'Și stă doar între zeci și unități: trei sute patruzeci și cinci.', 'Zero ține locul gol: 305, 350.', 'Cel mai mic număr de trei cifre: 100. Cel mai mare: 999.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Prima cifră arată sutele, a doua zecile, a treia unitățile. Când lipsește ceva, scrii zero.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce cifră are 371 la zeci?', 'Ce cifră are numărul trei sute șaptezeci și unu pe locul zecilor?', 7, [3, 1], 'Zecile stau la mijloc.'),
    b('2 sute, 5 zeci, 9 unități = ?', 'Două sute, cinci zeci și nouă unități. Ce număr este?', 259, [952, 295]),
    b('Cum se scrie: șase sute opt?', 'Cum se scrie cu cifre numărul șase sute opt?', 608, [68, 680], 'Nu are zeci, deci la mijloc scrii zero.'),
    // mediu
    e('800 + 9 = ?', 'Opt sute plus nouă. Ce număr formăm?', 809, [890, 89], 'Opt sute, nicio zece și nouă unități.'),
    e('Cum se citește 513?', 'Cum se citește numărul de pe ecran? Are cinci sute, o zece și trei unități.', 'cinci sute treisprezece', ['cinci sute treizeci', 'cinci sute și treisprezece'], 'O zece și trei unități fac treisprezece. După sute nu punem și.'),
    e('În 444, cât valorează primul 4?', 'În numărul patru sute patruzeci și patru, cât valorează prima cifră patru?', 400, [4, 40], 'Prima cifră stă pe locul sutelor.'),
    // de gândire
    e('Cel mai mare număr cu cifrele 3, 9 și 1?', 'Care este cel mai mare număr de trei cifre format din cifrele trei, nouă și unu, fiecare folosită o dată?', 931, [913, 391], 'Pune cea mai mare cifră la sute, apoi pe cea mijlocie la zeci.'),
    e('Cel mai mic număr de trei cifre, cu cifre diferite?', 'Care este cel mai mic număr de trei cifre, cu toate cifrele diferite?', 102, [100, 123], 'Începe de la o sută și caută primul număr fără cifre la fel.'),
  ];
}

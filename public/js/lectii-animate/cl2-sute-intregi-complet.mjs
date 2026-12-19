// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Sutele întregi (100, 200, …, 1000), pe larg:
// scara „câte zece” (10 unități = 1 zece, 10 zeci = 1 sută, 10 sute = 1 mie), numărarea din sută în sută înainte și înapoi,
// cifrele zero ale sutelor întregi, o mie cu patru cifre, citirea și scrierea cu litere, câte zeci are o sută întreagă;
// capcanele (unu sută / doi sute / șai sute, zero uitat, ce vine după 900), aplicații: topuri de hârtie, bancnote de 100 de lei. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sute-intregi-complet', baza: 'cl2-sute-intregi', titlu: 'Sutele întregi: de la 100 la 1000', icon: '💯', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-sute-intregi'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const VERDE = '#bbf7d0';
const ROSU = '#fecaca';
const ALBASTRU = '#93c5fd';
// zece bile (unități), în două grupe de câte cinci
const BILE = Array.from({ length: 10 }, (_, i) => ({ k: `u${i}`, e: '🟡', m: 36, x: 67 + Math.floor(i / 5) * 290 + (i % 5) * 50, y: 110 }));
// zece cartonașe „10” (zeci), pe două rânduri de câte cinci
const ZECI = Array.from({ length: 10 }, (_, i) => ({ k: `z${i}`, w: '10', box: true, bg: '#bfdbfe', m: 30, x: 112 + (i % 5) * 100, y: i < 5 ? 80 : 160 }));
// n cartonașe mari „100” (sute), câte cinci pe un rând; `l` = eticheta de sub fiecare
const sute = (n, { y = 80, l } = {}) => Array.from({ length: n }, (_, i) => {
  const r = Math.floor(i / 5), pe = Math.min(5, n - r * 5), j = i % 5;
  return { k: `s${i}`, w: '100', l, box: true, bg: ALBASTRU, m: 34, x: Math.round(312 + (j - (pe - 1) / 2) * 110), y: y + r * 90 };
});
// sutele întregi pe cartonașe, de la 100 la 1000, pe două rânduri de câte cinci
const toate = (lum = []) => Array.from({ length: 10 }, (_, i) => {
  const n = (i + 1) * 100, aprins = lum.includes(n);
  return { k: `t${i}`, w: String(n), box: true, m: 28, bg: aprins ? GALBEN : '#fffbea', lumina: aprins, x: 92 + (i % 5) * 110, y: i < 5 ? 80 : 170 };
});
// scara: unitate, zece, sută, mie
const SCARA = [['1', 'o unitate', GALBEN], ['10', 'o zece', '#bfdbfe'], ['100', 'o sută', ALBASTRU], ['1000', 'o mie', '#a5b4fc']]
  .map(([w, l, bg], i) => ({ k: `sc${i}`, w, l, box: true, bg, m: 34, x: 90 + i * 150, y: 300 - i * 80 }));
// tabelul S Z U pentru o sută întreagă
const tabel = (n) => [
  ...[['hs', 'S', 232], ['hz', 'Z', 312], ['hu', 'U', 392]].map(([k, w, x]) => ({ k, w, m: 34, c: GALBEN, x, y: 58 })),
  ...[['cs', Math.floor(n / 100), 232], ['cz', 0, 312], ['cu', 0, 392]].map(([k, c, x]) => ({ k, w: String(c), box: true, m: 52, x, y: 130, bg: '#fffbea' })),
];
// sutele întregi scrise cu cifre și cu litere, pe două coloane
const CUVINTE = ['o sută', 'două sute', 'trei sute', 'patru sute', 'cinci sute', 'șase sute', 'șapte sute', 'opt sute', 'nouă sute', 'o mie'];
const cuvinte = (lum = []) => CUVINTE.flatMap((cuv, i) => {
  const n = (i + 1) * 100, col = Math.floor(i / 5), y = 55 + (i % 5) * 72, aprins = lum.includes(n);
  return [
    { k: `wn${i}`, w: String(n), box: true, bg: ALBASTRU, m: 24, x: 70 + col * 312, y, lumina: aprins },
    { k: `wc${i}`, w: cuv, box: true, bg: aprins ? VERDE : undefined, m: 22, x: 220 + col * 312, y, lumina: aprins },
  ];
});
// capcane: în stânga scrierea greșită (tăiată), în dreapta cea corectă
const gresitCorect = (perechi, y0 = 60, dy = 80) => perechi.flatMap(([gr, ok], i) => [
  { k: `g${i}`, w: gr, box: true, bg: ROSU, m: 26, x: 170, y: y0 + i * dy, tai: true },
  { k: `o${i}`, w: ok, box: true, bg: VERDE, m: 26, x: 450, y: y0 + i * dy, lumina: true },
]);
const FOI = Array.from({ length: 4 }, (_, i) => ({ k: `f${i}`, e: '📄', l: '100 de foi', m: 60, x: 102 + i * 140, y: 100 }));
// șapte bancnote de 100 de lei: cinci pe primul rând, două pe al doilea
const BANI = Array.from({ length: 7 }, (_, i) => ({ k: `b${i}`, w: '100 LEI', box: true, bg: '#bfdbfe', m: 26, x: 92 + (i % 5) * 110, y: i < 5 ? 90 : 180 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg sutele întregi: o sută, două sute, până la o mie. Le numărăm, le citim, le scriem și le folosim.' },
  { c: 'C', poza: 'gandeste', t: 'Știu să număr până la o sută. Dar ce vine după, când număr din sută în sută?' },
  { c: 'B', poza: 'arata', t: 'Întâi ne amintim cum am ajuns la o sută. Uite zece bile: cinci și încă cinci. Zece unități fac o zece.', s: { obiecte: BILE, creta: ['10 unități = 1 zece'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum avem zece cartonașe, pe fiecare câte o zece. Zece zeci fac o sută.', s: { obiecte: ZECI, creta: ['10 unități = 1 zece', '10 zeci = 1 sută'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câte zeci are o sută?', var: [10, 100, 1], corect: 10, bine: 'Bravo! Zece zeci fac o sută. Numără cartonașele: cinci sus și cinci jos.', rau: 'O sută are zece zeci. Numără cartonașele de pe tablă: cinci sus și cinci jos.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Strângem cele zece zeci într-un singur cartonaș mare și albastru. El valorează o sută.', s: { obiecte: [{ k: 's0', w: '100', box: true, bg: ALBASTRU, m: 60, x: 312, y: 120 }], creta: ['!10 zeci = 100'] } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm cu cartonașele mari, din sută în sută: o sută, două sute, trei sute, patru sute, cinci sute.', s: { obiecte: sute(5), creta: ['100, 200, 300, 400, 500'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe: șase sute, șapte sute, opt sute, nouă sute. Iar zece sute fac o mie!', s: { obiecte: sute(10), creta: ['600, 700, 800, 900, 1000', '!10 sute = 1000'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Privește scara. Zece unități fac o zece. Zece zeci fac o sută. Zece sute fac o mie. Mereu câte zece!', s: { obiecte: SCARA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sutele întregi au cifra sutelor și apoi două cifre zero. Zerourile ne spun că nu avem nicio zece și nicio unitate. Patru sute înseamnă patru sute, zero zeci și zero unități.', s: { obiecte: tabel(400), creta: ['400 = 4 sute, 0 zeci, 0 unități'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte cifre zero are numărul 1000?', rostit: 'Câte cifre zero are numărul o mie, scris cu cifre?', var: [3, 2, 4], corect: 3, bine: 'Corect! O mie se scrie cu unu și trei cifre zero. Este primul număr cu patru cifre.', rau: 'O mie se scrie cu unu, apoi trei cifre zero. Este primul număr cu patru cifre.' }, s: { obiecte: [{ k: 'mie', w: '1000', box: true, bg: '#a5b4fc', m: 70, x: 312, y: 130 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum le citim și le scriem cu litere. Spunem o sută și o mie. Celelalte se spun cu cifra lor și cuvântul sute: două sute, trei sute, până la nouă sute.', s: { obiecte: cuvinte([100, 1000]) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm împreună, din sută în sută. Eu încep: o sută, două sute. Continui tu?', s: { obiecte: toate([100, 200]) } },
  { c: 'C', poza: 'bucuros', t: 'Trei sute, patru sute, cinci sute, șase sute, șapte sute, opt sute, nouă sute, o mie!', s: { obiecte: toate([100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]) } },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum numărăm înapoi, de la o mie. La fiecare pas luăm o sută: o mie, nouă sute, opt sute, șapte sute.', s: { obiecte: toate([1000, 900, 800, 700]), creta: ['1000, 900, 800, 700, …'], cretaY: 260 } },
  { c: 'B', q: { text: '800, 700, ?, 500', rostit: 'Opt sute, șapte sute, ce număr urmează, înainte de cinci sute?', var: [600, 650, 900], corect: 600, bine: 'Bravo! Înapoi din sută în sută: opt sute, șapte sute, șase sute, cinci sute.', rau: 'Numărăm înapoi și luăm câte o sută. După șapte sute vine șase sute.' }, s: { obiecte: [], creta: ['800, 700, ?, 500'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Cinci sute are cinci sute. Atunci are și cinci zeci?', s: { obiecte: sute(5), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu chiar! Fiecare sută are zece zeci. Numărăm zecile din zece în zece, câte un cartonaș: zece, douăzeci, treizeci, patruzeci, cincizeci. Cinci sute au cincizeci de zeci.', s: { obiecte: sute(5, { l: '10 zeci' }), creta: ['1 sută = 10 zeci', '!500 = 50 de zeci'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câte zeci are 300?', rostit: 'Câte zeci are numărul trei sute?', var: [30, 3, 300], corect: 30, bine: 'Corect! Trei sute înseamnă trei cartonașe de câte zece zeci: zece, douăzeci, treizeci de zeci.', rau: 'Fiecare sută are zece zeci. Pentru trei sute numărăm: zece, douăzeci, treizeci de zeci.' }, s: { obiecte: sute(3, { l: '10 zeci' }), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cum spunem. O sută, nu unu sută. Două sute, nu doi sute. Șase sute, cu șase întreg. Și o mie, nu unu mie.', s: { obiecte: gresitCorect([['unu sută', 'o sută'], ['doi sute', 'două sute'], ['șai sute', 'șase sute'], ['unu mie', 'o mie']]) } },
  { c: 'B', q: { text: 'Cum se citește 600?', rostit: 'Cum se citește numărul de pe tablă?', var: ['șase sute', 'șai sute', 'șaizeci'], corect: 'șase sute', bine: 'Bravo! Șase sute, cu șase întreg.', rau: 'Spunem șase sute, cu șase întreg. Șai apare doar la șaisprezece și la șaizeci.' }, s: { obiecte: [{ k: 'n', w: '600', box: true, bg: ALBASTRU, m: 60, x: 312, y: 130 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: câte cifre zero punem. Patru sute are două cifre zero. Dacă uităm unul, scriem patruzeci, un număr mult mai mic.', s: { obiecte: [{ k: 'g0', w: '40', box: true, bg: ROSU, m: 50, x: 170, y: 110, tai: true }, { k: 'o0', w: '400', box: true, bg: VERDE, m: 50, x: 450, y: 110, lumina: true }], creta: ['400 = 4 sute', '40 = 4 zeci'], cretaY: 230 } },
  { c: 'B', q: { text: 'Cum se scrie cu cifre: șapte sute?', rostit: 'Cum se scrie cu cifre numărul șapte sute?', var: [700, 70, 7], corect: 700, bine: 'Perfect! Șapte, apoi două cifre zero.', rau: 'Șapte sute se scrie cu șapte și două cifre zero. Șaptezeci are doar o cifră zero.' }, s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ce vine după nouă sute. Din sută în sută, nu vine nouă sute unu și nici nouă sute zece. Vine o mie: nouă sute și încă o sută.', s: { creta: ['…, 800, 900, 1000', '900 + 100 = 1000'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Sutele întregi apar des în viață. Un top de hârtie are o sută de foi. Doamna învățătoare aduce patru topuri. Câte foi sunt în total?', s: { obiecte: FOI, creta: ['4 topuri, câte 100 de foi'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Număr din sută în sută: o sută, două sute, trei sute, patru sute. Sunt patru sute de foi!', s: { creta: ['4 topuri, câte 100 de foi', '100, 200, 300, 400', '!400 de foi'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Și la bani. Bunicul are bancnote de câte o sută de lei. Pune pe masă șapte bancnote: cinci pe un rând și încă două.', s: { obiecte: BANI, creta: [] } },
  { c: 'B', q: { text: 'Câți lei sunt în 7 bancnote de 100 de lei?', rostit: 'Câți lei sunt în șapte bancnote de câte o sută de lei?', var: [700, 107, 70], corect: 700, bine: 'Bravo! Numărăm din sută în sută, de șapte ori: șapte sute de lei.', rau: 'Numărăm bancnotele din sută în sută: o sută, două sute și tot așa, până la șapte sute de lei.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr din sută în sută, pun două cifre zero, iar zece sute fac o mie.', s: { obiecte: toate([100, 500, 1000]) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum sunt făcute sutele întregi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Sutele întregi', randuri: ['10 unități = 1 zece, 10 zeci = o sută, 10 sute = o mie.', 'Sutele întregi: 100, 200, 300, …, 900, 1000.', 'Au două cifre zero: 400 = 4 sute, 0 zeci, 0 unități.', 'Spunem: o sută, două sute, șase sute, o mie.', 'O sută = 10 zeci, deci 300 = 30 de zeci.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără din sută în sută: o sută, două sute, trei sute, până la o mie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('3 sute = ?', 'Trei sute. Cum se scrie cu cifre?', 300, [30, 3], 'Scrie cifra sutelor, apoi două cifre zero.'),
    b('600, 700, ?, 900', 'Șase sute, șapte sute, ce număr urmează, înainte de nouă sute?', 800, [750, 1000]),
    b('Câte sute are 900?', 'Câte sute are numărul nouă sute?', 9, [90, 900], 'Prima cifră arată câte sute sunt.'),
    // mediu
    e('Cum se citește 1000?', 'Cum se citește numărul de pe ecran: unu, urmat de trei cifre zero?', 'o mie', ['o sută', 'unu mie'], 'Zece sute fac o mie.'),
    e('Câte zeci are 500?', 'Câte zeci are numărul cinci sute?', 50, [5, 500], 'Fiecare sută are zece zeci. Numără din zece în zece.'),
    e('Înapoi din 100 în 100: 1000, 900, ?', 'Numărăm înapoi din sută în sută: o mie, nouă sute, ce urmează?', 800, [990, 700], 'Înapoi, la fiecare pas luăm câte o sută.'),
    // de gândire
    e('📄 6 topuri cu câte 100 de foi. Câte foi?', 'Șase topuri de hârtie, fiecare cu o sută de foi. Câte foi sunt în total?', 600, [106, 60], 'Numără din sută în sută, câte un top.'),
    e('Câte sute întregi sunt de la 100 la 1000?', 'Câte sute întregi sunt de la o sută până la o mie, cu tot cu ele?', 10, [9, 100], 'Numără pe degete: o sută, două sute, și tot așa, până la o mie.'),
  ];
}

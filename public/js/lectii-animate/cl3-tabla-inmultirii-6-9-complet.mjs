// Matematică, clasa a III-a (varianta Completă): Tabla înmulțirii cu 6, 7, 8 și 9, pe larg: factori și produs, schimbarea ordinii
// factorilor (rămân doar zece înmulțiri noi); câte un truc pentru fiecare rând (ori 6 = ori 5 plus o dată sau dublul lui ori 3,
// ori 7 = ori 5 plus ori 2, ori 8 = dublăm de trei ori sau ori 10 minus ori 2, ori 9 = ori 10 minus o dată); semnele rândului cu 9
// (suma cifrelor, zecile cresc, unitățile scad); „scara” 36, 49, 64, 81; capcanele (produsele vecine 54/56, 63/64, paritatea
// produsului, factorul necunoscut); probleme cu două operații și cu „de … ori mai mult”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-inmultirii-6-9-complet', baza: 'cl3-tabla-inmultirii-6-9', titlu: 'Tabla înmulțirii cu 6, 7, 8 și 9', icon: '🧠', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-inmultirii-6-9'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// cele zece înmulțiri cu adevărat noi, pe două rânduri; `lum` = cele luminate; `gata` = cele deja aflate (cu rezultat)
const NOI = [[6, 6], [6, 7], [6, 8], [6, 9], [7, 7], [7, 8], [7, 9], [8, 8], [8, 9], [9, 9]];
const noi = ({ lum = [], gata = [] } = {}) => NOI.map(([a, b], i) => {
  const k = `${a}x${b}`;
  return { k: `n${k}`, w: `${a} × ${b}${gata.includes(k) ? ` = ${a * b}` : ''}`, box: true, bg: gata.includes(k) ? '#bbf7d0' : lum.includes(k) ? '#fde68a' : '#fffbea', m: 24, x: 70 + (i % 5) * 121, y: i < 5 ? 60 : 140, lumina: lum.includes(k) };
});
// rândul cu 9, scris pe două coloane
const randNoua = (lum = []) => Array.from({ length: 10 }, (_, j) => ({ k: `r${j + 1}`, w: `9 × ${j + 1} = ${9 * (j + 1)}`, m: 30, x: j < 5 ? 170 : 450, y: 50 + (j % 5) * 62, lumina: lum.includes(j + 1) }));
const TERMENI = [
  { k: 'f1', w: '6', m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: '4', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '24', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
const G1 = ['6x7', '6x8', '6x6'];
const G2 = [...G1, '7x9', '7x7', '8x8', '6x9', '8x9'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm temeinic tabla înmulțirii cu șase, șapte, opt și nouă. Pentru fiecare rând aflăm un truc, iar apoi un semn după care ne verificăm.' },
  { c: 'C', poza: 'gandeste', t: 'Rândurile astea mi se par cele mai grele. Am de învățat patruzeci de înmulțiri?' },
  { c: 'B', poza: 'arata', t: 'Mult mai puține! Amintește-ți termenii: numerele înmulțite sunt factori, iar rezultatul este produsul. Factorii pot schimba locul, iar produsul rămâne același.', s: { obiecte: TERMENI, creta: ['6 × 4 = 4 × 6 = 24'], cretaY: 290 } },
  { c: 'B', q: { text: '8 × 5 = ?', rostit: 'Opt ori cinci. Gândește-te la cinci ori opt. Cât face?', var: [40, 45, 13], corect: 40, bine: 'Bravo! Cinci ori opt fac patruzeci, deci și opt ori cinci fac patruzeci.', rau: 'Schimbăm ordinea factorilor: cinci ori opt, adică patruzeci. Treisprezece ar fi opt plus cinci.' }, s: { obiecte: [], creta: ['8 × 5 = 5 × 8 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Rândurile cu zero, unu, doi, trei, patru, cinci și zece le știi deja. Din rândurile mari rămân doar zece înmulțiri cu adevărat noi. Le vezi pe tablă și azi le cucerim pe toate.', s: { obiecte: noi(), creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Rândul cu șase are două trucuri. Primul: șase ori un număr înseamnă cinci ori numărul, plus încă o dată numărul. Șase ori șapte: cinci ori șapte fac treizeci și cinci, plus șapte, patruzeci și doi.', s: { obiecte: noi({ lum: ['6x7'] }), creta: ['6 × 7 = 5 × 7 + 7', '!6 × 7 = 35 + 7 = 42'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: șase este dublul lui trei. Șase ori opt este dublul lui trei ori opt: douăzeci și patru plus douăzeci și patru, patruzeci și opt. Toate produsele cu șase sunt numere pare.', s: { obiecte: noi({ lum: ['6x8'], gata: ['6x7'] }), creta: ['3 × 8 = 24', '!6 × 8 = 24 + 24 = 48'], cretaY: 240 } },
  { c: 'B', q: { text: '6 × 6 = ?', rostit: 'Șase ori șase. Cinci ori șase fac treizeci. Cât face?', var: [36, 30, 42], corect: 36, bine: 'Corect! Treizeci plus încă șase fac treizeci și șase.', rau: 'Cinci ori șase fac treizeci. Mai adăugăm o dată șase: treizeci și șase.' }, s: { obiecte: noi({ lum: ['6x6'], gata: ['6x7', '6x8'] }), creta: ['5 × 6 = 30', '6 × 6 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'La rândul cu șapte desfacem șapte în cinci și doi. Șapte ori nouă: cinci ori nouă fac patruzeci și cinci, doi ori nouă fac optsprezece. Împreună, șaizeci și trei.', s: { obiecte: noi({ lum: ['7x9'], gata: G1 }), creta: ['7 × 9 = 5 × 9 + 2 × 9', '!7 × 9 = 45 + 18 = 63'], cretaY: 240 } },
  { c: 'B', q: { text: '7 × 7 = ?', rostit: 'Șapte ori șapte. Cinci ori șapte, plus doi ori șapte. Cât face?', var: [49, 47, 42], corect: 49, bine: 'Bravo! Treizeci și cinci plus paisprezece fac patruzeci și nouă.', rau: 'Cinci ori șapte fac treizeci și cinci, iar doi ori șapte fac paisprezece. Împreună: patruzeci și nouă.' }, s: { obiecte: noi({ lum: ['7x7'], gata: [...G1, '7x9'] }), creta: ['7 × 7 = 35 + 14 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu opt: dublăm de trei ori, pentru că opt înseamnă doi ori doi ori doi. Opt ori opt: opt, șaisprezece, treizeci și doi, șaizeci și patru.', s: { obiecte: noi({ lum: ['8x8'], gata: [...G1, '7x9', '7x7'] }), creta: ['8 → 16 → 32 → 64', '!8 × 8 = 64'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu nouă: zece ori numărul, minus o dată numărul. Nouă ori șase: zece ori șase fac șaizeci, minus șase, cincizeci și patru.', s: { obiecte: noi({ lum: ['6x9'], gata: [...G1, '7x9', '7x7', '8x8'] }), creta: ['10 × 6 = 60', '!9 × 6 = 60 − 6 = 54'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Uită-te acum la tot rândul cu nouă. Cifra zecilor crește: zero, unu, doi, trei. Cifra unităților scade: nouă, opt, șapte, șase. Iar adunate, cifrele dau mereu nouă.', s: { obiecte: randNoua([1, 2, 3, 4]), creta: [] } },
  { c: 'B', q: { text: '9 × 8 = ?', rostit: 'Nouă ori opt. Cât face?', var: [72, 81, 63], corect: 72, bine: 'Bravo! Optzeci minus opt fac șaptezeci și doi. Și verificăm: șapte plus doi fac nouă.', rau: 'Zece ori opt fac optzeci. Scădem o dată opt și obținem șaptezeci și doi.' }, s: { obiecte: randNoua([8]).map((o) => (o.k === 'r8' ? { ...o, w: '9 × 8 = ?' } : o)) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu calculezi, iar eu verific. Opt ori șapte. Ce truc alegi?', s: { obiecte: noi({ lum: ['7x8'], gata: G2 }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Aleg trucul cu opt: dublez șapte de trei ori. Paisprezece, douăzeci și opt, cincizeci și șase!', s: { creta: ['7 → 14 → 28 → 56', '!8 × 7 = 56'], cretaY: 240 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Merge și cu trucul de la șapte: cinci ori opt plus doi ori opt, patruzeci plus șaisprezece. Tot cincizeci și șase. Acum, șapte ori șase.', s: { obiecte: noi({ gata: [...G2, '7x8'] }), creta: ['7 × 6 = ?'], cretaY: 240 } },
  { c: 'C', poza: 'gandeste', t: 'Cinci ori șase fac treizeci, doi ori șase fac doisprezece. Treizeci plus doisprezece... patruzeci și unu?', s: { creta: ['7 × 6 = 30 + 12 = 41 ?'] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Treizeci plus doisprezece fac patruzeci și doi. Și un semn îți arată greșeala: șase este număr par, deci produsul trebuie să fie par. Patruzeci și unu este impar.', s: { creta: ['!7 × 6 = 30 + 12 = 42'] } },
  { c: 'B', poza: 'arata', t: 'Patru înmulțiri au același factor de două ori. Ține-le minte ca pe o scară: treizeci și șase, patruzeci și nouă, șaizeci și patru, optzeci și unu.', s: { obiecte: [], creta: ['6 × 6 = 36', '7 × 7 = 49', '8 × 8 = 64', '9 × 9 = 81'], cretaY: 90 } },
  { c: 'B', q: { text: '9 × 9 = ?', rostit: 'Nouă ori nouă, ultima treaptă din scară. Cât face?', var: [81, 72, 99], corect: 81, bine: 'Bravo! Nouăzeci minus nouă fac optzeci și unu, iar opt plus unu fac nouă.', rau: 'Zece ori nouă fac nouăzeci. Scădem o dată nouă: optzeci și unu.' }, s: { creta: ['6 × 6 = 36', '7 × 7 = 49', '8 × 8 = 64', '9 × 9 = ?'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: produsele vecine, care se încurcă ușor. Cincizeci și patru cu cincizeci și șase, șaizeci și trei cu șaizeci și patru.', s: { obiecte: [], creta: ['6 × 9 = 54', '7 × 8 = 56', '7 × 9 = 63', '8 × 8 = 64'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Un ajutor: cinci, șase, șapte, opt. Adică cincizeci și șase este șapte ori opt. Iar la cincizeci și patru, cifrele adunate dau nouă, deci este în rândul cu nouă: șase ori nouă.', s: { creta: ['5, 6, 7, 8 → 56 = 7 × 8', '5 + 4 = 9, deci 54 = 6 × 9'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un rezultat care nu se poate. Impar ori impar dă mereu un număr impar. Dacă un factor este par, produsul este par. Șapte ori nouă nu poate fi șaizeci și patru, pentru că e par.', s: { creta: ['impar × impar = impar', 'par × orice număr = par', '7 × 9 = 63, nu 64'], cretaY: 120 } },
  { c: 'B', q: { text: '7 × 9: care rezultat se poate?', rostit: 'Șapte ori nouă. Ambii factori sunt impari. Care rezultat este corect?', var: [63, 64, 72], corect: 63, bine: 'Corect! Impar ori impar dă impar, iar șase plus trei fac nouă. Șaizeci și trei.', rau: 'Ambii factori sunt impari, deci produsul este impar. Singurul impar este șaizeci și trei.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: tabla citită invers. Ce număr înmulțit cu opt dă șaptezeci și doi? Nu scădem și nu adunăm. Căutăm în rândul cu opt: nouă ori opt fac șaptezeci și doi.', s: { creta: ['? × 8 = 72', '9 × 8 = 72', '!? = 9'], cretaY: 120 } },
  { c: 'B', q: { text: '6 × ? = 42', rostit: 'Șase ori ce număr fac patruzeci și doi?', var: [7, 6, 36], corect: 7, bine: 'Bravo! Șase ori șapte fac patruzeci și doi.', rau: 'Căutăm în rândul cu șase: treizeci și șase, apoi patruzeci și doi. Șase ori șapte fac patruzeci și doi.' }, s: { creta: ['6 × ? = 42'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă cu insecte. O furnică are șase picioare, iar un păianjen are opt. Pe o frunză sunt șapte furnici și trei păianjeni. Câte picioare sunt în total?', s: { obiecte: [{ k: 'fur', e: '🐜', l: '7 furnici, câte 6 picioare', m: 80, x: 180, y: 100 }, { k: 'pai', e: '🕷️', l: '3 păianjeni, câte 8 picioare', m: 80, x: 444, y: 100 }], creta: [] } },
  { c: 'B', q: { text: '🐜 Câte picioare au 7 furnici?', rostit: 'O furnică are șase picioare. Câte picioare au șapte furnici?', var: [42, 13, 48], corect: 42, bine: 'Bravo! Șapte ori șase fac patruzeci și două de picioare.', rau: 'Avem de șapte ori câte șase picioare: șapte ori șase fac patruzeci și doi. Treisprezece ar fi o adunare.' }, s: { creta: ['7 × 6 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Trei păianjeni au trei ori opt, adică douăzeci și patru de picioare. În total: patruzeci și doi plus douăzeci și patru, șaizeci și șase!', s: { creta: ['7 × 6 = 42', '3 × 8 = 24', '!42 + 24 = 66'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des de câteva ori mai mult. Un creion costă șase lei, iar un rucsac costă de nouă ori mai mult. De nouă ori mai mult înseamnă că înmulțim cu nouă.', s: { obiecte: [{ k: 'cr', e: '✏️', l: '6 lei', m: 80, x: 200, y: 100 }, { k: 'ru', e: '🎒', l: 'de 9 ori mai mult', m: 80, x: 430, y: 100 }], creta: [] } },
  { c: 'B', q: { text: '🎒 Cât costă rucsacul?', rostit: 'Creionul costă șase lei, iar rucsacul de nouă ori mai mult. Cât costă rucsacul?', var: [54, 15, 56], corect: 54, bine: 'Corect! Nouă ori șase fac cincizeci și patru de lei.', rau: 'De nouă ori mai mult înseamnă că înmulțim: nouă ori șase fac cincizeci și patru. Cincisprezece ar fi cu nouă mai mult.' }, s: { creta: ['9 × 6 = ?'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pentru fiecare rând am un truc, iar cu paritatea și cu suma cifrelor îmi verific rezultatul.', s: { obiecte: noi({ gata: NOI.map(([a, b]) => `${a}x${b}`) }), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte trucurile pentru rândurile mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ori 6, 7, 8 și 9', randuri: ['Factorii pot schimba locul, așa că rămân doar 10 înmulțiri noi.', 'Ori 6 este ori 5 plus o dată numărul. Ori 7 este ori 5 plus ori 2.', 'La ori 8 dublăm de trei ori. Ori 9 este ori 10 minus o dată numărul.', 'La ori 9, cifrele produsului adunate dau 9.', 'Impar ori impar dă impar. Cu un factor par, produsul este par.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori șase: ori cinci plus o dată. Ori șapte: ori cinci plus ori doi. Ori opt: dublezi de trei ori. Ori nouă: ori zece minus o dată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 × 7 = ?', 'Șase ori șapte. Cât face?', 42, [48, 36]),
    b('8 × 6 = ?', 'Opt ori șase. Cât face?', 48, [42, 56]),
    b('9 × 4 = ?', 'Nouă ori patru. Cât face?', 36, [32, 45], 'Zece ori patru, minus o dată patru.'),
    // mediu
    e('7 × 8 = ?', 'Șapte ori opt. Cât face?', 56, [54, 63], 'Cinci, șase, șapte, opt.'),
    e('? × 9 = 81', 'Ce număr înmulțit cu nouă dă optzeci și unu?', 9, [8, 72], 'Caută în rândul cu nouă.'),
    e('9 × 7 = 63. Cât fac cifrele 6 + 3?', 'Nouă ori șapte fac șaizeci și trei. Cât fac cifrele produsului adunate?', 9, [7, 10], 'La rândul cu nouă, cifrele produsului adunate dau mereu același număr.'),
    // de gândire
    e('🐜 5 furnici și 2 păianjeni. Câte picioare?', 'O furnică are șase picioare, un păianjen are opt. Câte picioare au cinci furnici și doi păianjeni?', 46, [44, 13], 'Înmulțește separat pentru furnici și pentru păianjeni, apoi adună.'),
    e('Un caiet costă 7 lei, un ghiozdan de 8 ori mai mult. Cât costă amândouă?', 'Un caiet costă șapte lei, iar un ghiozdan costă de opt ori mai mult. Cât costă amândouă?', 63, [56, 15], 'Află întâi prețul ghiozdanului, apoi adună și caietul.'),
  ];
}

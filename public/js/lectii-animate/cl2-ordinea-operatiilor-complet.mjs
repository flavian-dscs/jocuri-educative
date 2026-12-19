// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Ordinea efectuării operațiilor, pe larg:
// operațiile de ordinul întâi (adunarea, scăderea) și de ordinul al doilea (înmulțirea, împărțirea); la ordine diferite,
// întâi ordinul al doilea; la același ordin, de la stânga la dreapta (și la înmulțiri cu împărțiri); calcul pe etape, cu rescrierea
// exercițiului; compararea rezultatelor (aceleași numere, altă ordine); capcanele; probleme scrise ca un singur exercițiu. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordinea-operatiilor-complet', baza: 'cl2-ordinea-operatiilor', titlu: 'Ordinea efectuării operațiilor', icon: '🔢', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ordinea-operatiilor'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0';
// cele două ordine ale operațiilor, pe două cartonașe
const ORDINE = (lum) => [
  { k: 'o1', w: 'ordinul întâi:  +  −', l: 'adunarea și scăderea', box: true, bg: VERDE, m: 30, x: 312, y: 70, lumina: lum === 1 },
  { k: 'o2', w: 'ordinul al doilea:  ×  :', l: 'înmulțirea și împărțirea', box: true, bg: GALBEN, m: 30, x: 312, y: 170, lumina: lum === 2 },
];
// Ana are o bancnotă de 10 lei și cumpără două caiete de câte 3 lei
const CUMPARATURI = [
  nota('b10', 10, 130, 90, 30),
  { k: 'cai1', e: '📒', l: '3 lei', m: 64, x: 340, y: 90 },
  { k: 'cai2', e: '📒', l: '3 lei', m: 64, x: 470, y: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg ordinea efectuării operațiilor. Aflăm ce operație facem prima, când într-un exercițiu sunt mai multe.' },
  { c: 'C', poza: 'gandeste', t: 'Doi colegi au calculat același exercițiu: zece minus doi ori trei. Dan a obținut douăzeci și patru, iar Ana a obținut patru. Cine are dreptate?', s: { creta: ['10 − 2 × 3 = ?', 'Dan: 24', 'Ana: 4'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu are un singur rezultat corect. De aceea toți oamenii folosesc aceeași regulă: ordinea efectuării operațiilor. Azi o învățăm, apoi ne întoarcem la Dan și la Ana.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Operațiile sunt de două feluri. Adunarea și scăderea sunt operații de ordinul întâi.', s: { obiecte: ORDINE(1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Înmulțirea și împărțirea sunt operații de ordinul al doilea. Când le întâlnim lângă adunări și scăderi, le facem pe ele primele.', s: { obiecte: ORDINE(2), creta: [] } },
  { c: 'B', q: { text: 'Ce ordin are împărțirea?', var: ['ordinul al doilea', 'ordinul întâi'], corect: 'ordinul al doilea', bine: 'Corect! Înmulțirea și împărțirea sunt operații de ordinul al doilea.', rau: 'Împărțirea, ca și înmulțirea, este o operație de ordinul al doilea. Adunarea și scăderea sunt de ordinul întâi.' }, s: { obiecte: ORDINE(0) } },
  { c: 'B', poza: 'arata', t: 'Prima regulă: când un exercițiu are operații de ordine diferite, facem întâi înmulțirile și împărțirile. Apoi facem adunările și scăderile.', s: { obiecte: [], creta: ['ordine diferite:', '1. înmulțirea și împărțirea', '2. adunarea și scăderea'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Hai să vedem de ce. Ana are o bancnotă de zece lei. Cumpără două caiete, fiecare de câte trei lei. Câți lei îi rămân?', s: { obiecte: CUMPARATURI, creta: ['10 − 2 × 3 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Întâi aflăm cât costă caietele: doi ori trei egal șase lei. Apoi scădem: zece minus șase egal patru lei. Ana avea dreptate!', s: { creta: ['10 − 2 × 3', '= 10 − 6', '!= 4'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: când toate operațiile sunt de același ordin, le facem pe rând, de la stânga la dreapta, cum citim.', s: { obiecte: [], creta: ['12 − 4 + 6', '= 8 + 6', '!= 14'], cretaY: 130 } },
  { c: 'B', q: { text: '20 − 5 + 3 = ?', rostit: 'Douăzeci minus cinci plus trei. Cât face?', var: [18, 12, 28], corect: 18, bine: 'Bravo! De la stânga la dreapta: douăzeci minus cinci egal cincisprezece, apoi cincisprezece plus trei egal optsprezece.', rau: 'Mergem de la stânga la dreapta: douăzeci minus cinci egal cincisprezece, apoi cincisprezece plus trei egal optsprezece.' }, s: { creta: ['20 − 5 + 3 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La fel facem și când avem doar înmulțiri și împărțiri. Douăzeci și patru împărțit la patru ori doi: întâi împărțirea, care e prima, apoi înmulțirea. Rezultatul este doisprezece.', s: { creta: ['24 : 4 × 2', '= 6 × 2', '!= 12'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Tu spui, eu scriu. Șase plus patru ori cinci.', s: { creta: ['6 + 4 × 5 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Șase plus patru egal zece, iar zece ori cinci egal cincizeci!' },
  { c: 'B', poza: 'arata', t: 'Stai puțin! Ai mers de la stânga la dreapta, dar aici avem ordine diferite. Întâi înmulțirea: patru ori cinci egal douăzeci. Apoi șase plus douăzeci egal douăzeci și șase.', s: { creta: ['6 + 4 × 5', '= 6 + 20', '!= 26'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Un sfat: lucrăm pe etape. Calculăm înmulțirile și împărțirile, apoi rescriem exercițiul, mai scurt. La sfârșit facem adunările și scăderile.', s: { creta: ['3 × 4 + 18 : 2', '= 12 + 9', '!= 21'], cretaY: 130 } },
  { c: 'B', q: { text: '7 × 2 + 15 : 5 = ?', rostit: 'Șapte ori doi plus cincisprezece împărțit la cinci. Cât face?', var: [17, 20, 27], corect: 17, bine: 'Bravo! Șapte ori doi egal paisprezece, cincisprezece împărțit la cinci egal trei. Apoi paisprezece plus trei egal șaptesprezece.', rau: 'Întâi cele două operații de ordinul al doilea: paisprezece și trei. Apoi paisprezece plus trei egal șaptesprezece.' }, s: { creta: ['7 × 2 + 15 : 5 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '50 − 6 × 8 = ?', rostit: 'Cincizeci minus șase ori opt. Cât face?', var: [2, 352, 42], corect: 2, bine: 'Corect! Șase ori opt egal patruzeci și opt, iar cincizeci minus patruzeci și opt egal doi.', rau: 'Întâi înmulțirea: șase ori opt egal patruzeci și opt. Apoi cincizeci minus patruzeci și opt egal doi.' }, s: { creta: ['50 − 6 × 8 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi caut înmulțirile și împărțirile, apoi fac restul.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mergem de la stânga la dreapta și uităm de ordinul operațiilor. Comparăm: aceleași numere, două rezultate. Doar unul este corect.', s: { creta: ['5 + 5 × 2', 'greșit: 10 × 2 = 20', '!corect: 5 + 10 = 15'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: la operațiile de același ordin nu sărim peste rând. Optsprezece minus opt plus doi. Nu facem întâi opt plus doi! Facem optsprezece minus opt egal zece, apoi zece plus doi egal doisprezece.', s: { creta: ['18 − 8 + 2', 'greșit: 18 − 10 = 8', '!corect: 10 + 2 = 12'], cretaY: 130 } },
  { c: 'B', q: { text: '30 − 10 − 5 = ?', rostit: 'Treizeci minus zece minus cinci. Cât face?', var: [15, 25, 5], corect: 15, bine: 'Bravo! Treizeci minus zece egal douăzeci, apoi douăzeci minus cinci egal cincisprezece.', rau: 'De la stânga la dreapta: treizeci minus zece egal douăzeci, apoi douăzeci minus cinci egal cincisprezece.' }, s: { creta: ['30 − 10 − 5 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele pierdute pe drum. Când rescriem exercițiul, copiem tot ce n-am calculat încă.', s: { creta: ['40 − 3 × 5 + 2', '= 40 − 15 + 2', '= 25 + 2', '!= 27'], cretaY: 110 } },
  { c: 'B', q: { text: '9 + 12 : 3 − 1 = ?', rostit: 'Nouă plus doisprezece împărțit la trei minus unu. Cât face?', var: [12, 6, 4], corect: 12, bine: 'Perfect! Doisprezece împărțit la trei egal patru. Rescriem: nouă plus patru minus unu egal doisprezece.', rau: 'Întâi împărțirea: doisprezece împărțit la trei egal patru. Apoi nouă plus patru egal treisprezece, minus unu egal doisprezece.' }, s: { creta: ['9 + 12 : 3 − 1 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă poate fi scrisă ca un singur exercițiu. Mihai cumpără o pâine de cinci lei și trei mere, fiecare de câte doi lei. Cât plătește?', s: { obiecte: [{ k: 'paine', e: '🍞', l: '5 lei', m: 70, x: 140, y: 100 }, ...[0, 1, 2].map((i) => ({ k: `mar${i}`, e: '🍎', l: '2 lei', m: 56, x: 330 + i * 100, y: 100 }))], creta: ['5 + 3 × 2 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '5 + 3 × 2 = ?', rostit: 'Cinci plus trei ori doi. Cât plătește Mihai?', var: [11, 16, 10], corect: 11, bine: 'Bravo! Merele costă trei ori doi egal șase lei. Cu pâinea, cinci plus șase egal unsprezece lei.', rau: 'Întâi merele: trei ori doi egal șase lei. Apoi adăugăm pâinea: cinci plus șase egal unsprezece lei.' } },
  { c: 'B', poza: 'arata', t: 'Încă una. Ioana are patruzeci de lei. Cumpără șase pixuri, fiecare de câte cinci lei. Câți lei îi rămân?', s: { obiecte: [{ k: 'bani', e: '👛', l: '40 de lei', m: 70, x: 190, y: 100 }, { k: 'pix', e: '🖊️', l: '6 pixuri, câte 5 lei', m: 70, x: 434, y: 100 }], creta: ['40 − 6 × 5 = ?'], cretaY: 260 } },
  { c: 'B', q: { text: '40 − 6 × 5 = ?', rostit: 'Patruzeci minus șase ori cinci. Câți lei îi rămân Ioanei?', var: [10, 170, 29], corect: 10, bine: 'Corect! Pixurile costă șase ori cinci egal treizeci de lei. Patruzeci minus treizeci egal zece lei.', rau: 'Întâi aflăm cât costă pixurile: șase ori cinci egal treizeci. Apoi patruzeci minus treizeci egal zece lei.' } },
  { c: 'B', poza: 'arata', t: 'La final, compară aceste două exerciții. Au aceleași numere, dar operațiile sunt în alt loc. De aceea rezultatele sunt diferite.', s: { obiecte: [], creta: ['8 + 2 × 3 = 8 + 6 = 14', '8 × 2 + 3 = 16 + 3 = 19'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Și știu cine a avut dreptate la început: Ana!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ordinea efectuării operațiilor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordinea operațiilor', randuri: ['Ordinul întâi: adunarea și scăderea.', 'Ordinul al doilea: înmulțirea și împărțirea.', 'Ordine diferite: întâi înmulțirea și împărțirea.', 'Același ordin: de la stânga la dreapta.', 'Exemplu: 10 − 2 × 3 = 10 − 6 = 4.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă întâi înmulțirile și împărțirile, apoi adunările și scăderile. La același ordin, mergi de la stânga la dreapta.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 + 3 × 2 = ?', 'Patru plus trei ori doi. Cât face?', 10, [14, 9]),
    b('16 − 6 + 4 = ?', 'Șaisprezece minus șase plus patru. Cât face?', 14, [6, 26], 'Aici toate operațiile sunt de ordinul întâi: mergi de la stânga la dreapta.'),
    b('Ce facem întâi în 20 − 8 : 2?', 'Douăzeci minus opt împărțit la doi. Ce operație facem întâi?', 'împărțirea', ['scăderea']),
    // mediu
    e('5 × 4 − 12 : 3 = ?', 'Cinci ori patru minus doisprezece împărțit la trei. Cât face?', 16, [8, 4]),
    e('36 : 6 : 2 = ?', 'Treizeci și șase împărțit la șase, împărțit la doi. Cât face?', 3, [12, 6], 'Aici toate operațiile sunt de ordinul al doilea: mergi de la stânga la dreapta.'),
    e('Care exercițiu are rezultatul 14?', 'Care exercițiu are rezultatul paisprezece?', '2 + 3 × 4', ['2 × 3 + 4', '3 + 2 × 4']),
    // de gândire
    e('🍪 Un pachet de biscuiți costă 4 lei, un suc 3 lei. Cât costă 5 pachete și un suc?', 'Un pachet de biscuiți costă patru lei, iar un suc costă trei lei. Cât costă cinci pachete de biscuiți și un suc?', 23, [35, 12], 'Scrie un singur exercițiu: cinci ori patru plus trei. Înmulțirea se face prima.'),
    e('Ce semn lipsește? 3 + 4 … 2 = 11', 'Ce semn lipsește? Trei plus patru, semnul lipsă, doi, egal unsprezece.', '×', ['+', '−'], 'Încearcă fiecare semn și ține minte ordinea operațiilor.'),
  ];
}

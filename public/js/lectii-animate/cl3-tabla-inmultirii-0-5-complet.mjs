// Matematică, clasa a III-a: Tabla înmulțirii cu 0, 1, 2, 3, 4, 5 și 10, pe larg: adunarea repetată de termeni egali, factori și produs,
// aranjarea în rânduri și coloane și schimbarea ordinii factorilor, înmulțirea cu 1 și cu 0, legăturile dintre rânduri (dublul, dublul dublului,
// triplul, jumătate din ori 10), semnele rândurilor (pare, terminate în 0 sau 5), capcanele (ori sau plus, 0 și 1, vecinii din tablă),
// factorul necunoscut, probleme cu „de … ori mai mult” și cu două operații. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabla-inmultirii-0-5-complet', baza: 'cl3-tabla-inmultirii-0-5', titlu: 'Tabla înmulțirii cu 0, 1, 2, 3, 4, 5 și 10', icon: '✖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabla-inmultirii-2-5'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o grilă de `r` rânduri a câte `c` obiecte (emoji)
const grila = (r, c, e, { y0 = 50, dx = 52, dy = 52, m = 34, x0 = 312 } = {}) => Array.from({ length: r * c }, (_, i) => ({ k: `g${i}`, e, m, x: Math.round(x0 + ((i % c) - (c - 1) / 2) * dx), y: y0 + Math.floor(i / c) * dy }));
// 3 × 5 = 15, cu numele termenilor
const TERMENI = [
  { k: 'f1', w: '3', m: 56, x: 150, y: 110 }, { k: 'ori', w: '×', m: 56, x: 230, y: 110 }, { k: 'f2', w: '5', m: 56, x: 310, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 390, y: 110 }, { k: 'pr', w: '15', m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'lf1', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 200 },
  { k: 'lf2', w: 'factor', box: true, bg: '#bfdbfe', m: 20, x: 310, y: 200 },
  { k: 'lpr', w: 'produs', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm temeinic tabla înmulțirii cu zero, unu, doi, trei, patru, cinci și zece. Aflăm de ce funcționează și cum o folosim în probleme.' },
  { c: 'C', poza: 'gandeste', t: 'O spun pe de rost, dar uneori mă încurc la patru ori șapte sau la trei ori opt.' },
  { c: 'B', poza: 'arata', t: 'Nu-i nimic! Cine înțelege tabla nu se pierde. Înmulțirea este o adunare repetată de termeni egali. Cinci plus cinci plus cinci înseamnă de trei ori câte cinci, adică trei ori cinci.', s: { obiecte: [], creta: ['5 + 5 + 5 = 15', '!3 × 5 = 15'], cretaY: 130 } },
  { c: 'B', q: { text: 'Care adunare se poate scrie ca înmulțire?', rostit: null, var: ['4 + 4 + 4', '4 + 3 + 2', '4 + 5 + 6'], corect: '4 + 4 + 4', bine: 'Bravo! Termenii sunt egali, deci scriem trei ori patru, adică doisprezece.', rau: 'Ca înmulțire scriem doar adunarea cu termeni egali: patru plus patru plus patru înseamnă trei ori patru.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele pe care le înmulțim se numesc factori. Rezultatul se numește produs. În trei ori cinci egal cincisprezece, trei și cinci sunt factori, iar cincisprezece este produsul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așezăm cincisprezece căpșuni în trei rânduri a câte cinci. Pe rânduri socotim trei ori cinci. Pe coloane socotim cinci ori trei. Sunt aceleași căpșuni, deci același produs!', s: { obiecte: grila(3, 5, '🍓', { y0: 60, dx: 64, dy: 64, m: 40 }), creta: ['3 × 5 = 5 × 3 = 15'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Aceasta este o proprietate a înmulțirii: putem schimba ordinea factorilor, iar produsul rămâne același. Așa, din jumătate de tablă o aflăm și pe cealaltă jumătate.', s: { obiecte: [], creta: ['3 × 5 = 5 × 3', '4 × 7 = 7 × 4 = 28', '2 × 9 = 9 × 2 = 18'], cretaY: 120 } },
  { c: 'B', q: { text: '7 × 4 = 4 × ?', rostit: 'Șapte ori patru este egal cu patru ori cât?', var: [7, 4, 28], corect: 7, bine: 'Corect! Am schimbat ordinea factorilor: patru ori șapte. Ambele fac douăzeci și opt.', rau: 'Când schimbăm ordinea, factorii rămân aceiași: patru și șapte. Deci patru ori șapte.' }, s: { creta: ['7 × 4 = 4 × ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Cu unu și cu zero e simplu, dar trebuie să știm de ce. Orice număr înmulțit cu unu rămâne același: o dată câte opt înseamnă opt. Orice număr înmulțit cu zero dă zero: de opt ori câte nimic înseamnă nimic.', s: { obiecte: [], creta: ['8 × 1 = 8', '1 × 8 = 8', '8 × 0 = 0', '0 × 8 = 0'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu zece e cel mai ușor: la număr adăugăm un zero la dreapta. Zece ori șapte fac șaptezeci, iar zece ori zece fac o sută.', s: { creta: ['10 × 7 = 70', '10 × 10 = 100'], cretaY: 130 } },
  { c: 'B', q: { text: 'Un factor este 0. Produsul este…', rostit: 'Unul dintre factori este zero. Cât este produsul?', var: ['zero', 'celălalt factor', 'unu'], corect: 'zero', bine: 'Bravo! Oricât de mare ar fi celălalt factor, produsul este zero.', rau: 'De oricâte ori am lua nimic, tot nimic avem. Produsul este zero.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum legăturile dintre rânduri. Rândul cu doi înseamnă dublul. Numărăm din doi în doi, iar toate produsele cu doi sunt numere pare.', s: { obiecte: [], creta: ['2, 4, 6, 8, 10, 12, 14, 16, 18, 20', 'dublul lui 7: 2 × 7 = 14'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu patru este dublul dublului. Patru ori șase: dublul lui șase este doisprezece, iar dublul lui doisprezece este douăzeci și patru.', s: { creta: ['2 × 6 = 12', '4 × 6 = 12 + 12', '!4 × 6 = 24'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Patru ori șapte: dublul lui șapte e paisprezece, iar dublul lui paisprezece e douăzeci și opt!', s: { creta: ['2 × 7 = 14', '!4 × 7 = 28'], cretaY: 130 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! La rândul cu trei luăm dublul și mai adăugăm o dată numărul. Trei ori opt: doi ori opt fac șaisprezece, plus încă opt, douăzeci și patru. Trei ori un număr se numește triplul lui.', s: { creta: ['3 × 8 = 2 × 8 + 8', '3 × 8 = 16 + 8', '!3 × 8 = 24 = triplul lui 8'], cretaY: 110 } },
  { c: 'B', q: { text: 'Triplul lui 7 = ?', rostit: 'Cât este triplul lui șapte?', var: [21, 14, 10], corect: 21, bine: 'Bravo! Dublul lui șapte e paisprezece, plus încă șapte, douăzeci și unu.', rau: 'Triplul înseamnă de trei ori. Doi ori șapte fac paisprezece, plus încă șapte: douăzeci și unu.' }, s: { creta: ['triplul lui 7 = 3 × 7 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Rândul cu cinci este jumătate din rândul cu zece. Zece ori nouă fac nouăzeci, deci cinci ori nouă fac jumătate: patruzeci și cinci. Și un semn: produsele cu cinci se termină mereu cu zero sau cu cinci.', s: { creta: ['10 × 9 = 90', '5 × 9 = jumătate din 90 = 45', '5, 10, 15, 20, 25, 30, 35, 40, 45, 50'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care număr NU apare în rândul cu 5?', rostit: 'Care număr nu apare în rândul tablei înmulțirii cu cinci?', var: [32, 35, 40, 15], corect: 32, bine: 'Corect! Treizeci și doi nu se termină cu zero sau cu cinci, deci nu este în rândul cu cinci.', rau: 'În rândul cu cinci, toate produsele se termină cu zero sau cu cinci. Treizeci și doi se termină cu doi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: confundăm înmulțirea cu adunarea. Trei ori patru nu fac șapte! Trei plus patru fac șapte, dar trei ori patru fac doisprezece.', s: { obiecte: [], creta: ['3 + 4 = 7', '3 × 4 = 12'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zero și unu. Mulți scriu cinci ori zero egal cinci, sau cinci ori unu egal șase. Ține minte: ori zero dă zero, iar ori unu lasă numărul neschimbat.', s: { creta: ['greșit: 5 × 0 = 5', 'corect: 5 × 0 = 0', 'greșit: 5 × 1 = 6', 'corect: 5 × 1 = 5'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: produsele vecine care se încurcă. Pornește de la un rezultat pe care îl știi sigur. Cinci ori opt fac patruzeci, deci patru ori opt înseamnă cu un opt mai puțin: treizeci și doi.', s: { creta: ['5 × 8 = 40', '4 × 8 = 40 − 8 = 32'], cretaY: 130 } },
  { c: 'B', q: { text: '3 × 9 = ?', rostit: 'Știi că trei ori zece fac treizeci. Cât fac trei ori nouă?', var: [27, 21, 33], corect: 27, bine: 'Bravo! Trei ori nouă înseamnă cu un trei mai puțin decât treizeci: douăzeci și șapte.', rau: 'Trei ori zece fac treizeci. Trei ori nouă au cu un trei mai puțin: treizeci minus trei, douăzeci și șapte.' }, s: { creta: ['3 × 10 = 30', '3 × 9 = ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Tabla merge și invers. Ce număr înmulțit cu patru dă douăzeci și opt? Căutăm în rândul cu patru: patru ori șapte fac douăzeci și opt. Deci factorul necunoscut este șapte.', s: { creta: ['? × 4 = 28', '7 × 4 = 28', '!? = 7'], cretaY: 120 } },
  { c: 'B', q: { text: '5 × ? = 35', rostit: 'Cinci ori ce număr fac treizeci și cinci?', var: [7, 6, 30], corect: 7, bine: 'Corect! Cinci ori șapte fac treizeci și cinci.', rau: 'Numărăm din cinci în cinci până la treizeci și cinci: am făcut șapte pași. Cinci ori șapte fac treizeci și cinci.' }, s: { creta: ['5 × ? = 35'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum probleme. În sala de mese sunt șase mese, iar la fiecare stau câte patru copii. Câți copii stau la mese?', s: { obiecte: grila(6, 4, '🧒', { y0: 40, dx: 46, dy: 46, m: 30 }), creta: [] } },
  { c: 'B', q: { text: '6 mese, câte 4 copii. Câți copii?', rostit: 'Șase mese, cu câte patru copii la fiecare. Câți copii sunt?', var: [24, 10, 20], corect: 24, bine: 'Bravo! De șase ori câte patru: patru ori șase fac douăzeci și patru de copii.', rau: 'Avem de șase ori câte patru copii. Patru ori șase fac douăzeci și patru, nu zece. Zece ar fi dacă am aduna șase cu patru.' }, s: { creta: ['6 × 4 = ?'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des de câteva ori mai mult. Mara are cinci timbre. Fratele ei are de trei ori mai multe. De trei ori mai mult înseamnă că înmulțim cu trei.', s: { obiecte: [{ k: 'tim', e: '📮', l: 'Mara: 5 timbre', m: 80, x: 312, y: 100 }], creta: ['de 3 ori mai mult = înmulțim cu 3'], cretaY: 240 } },
  { c: 'B', q: { text: 'Mara are 5 timbre, fratele de 3 ori mai multe. Câte au împreună?', rostit: 'Mara are cinci timbre, iar fratele ei de trei ori mai multe. Câte timbre au împreună?', var: [20, 15, 8], corect: 20, bine: 'Bravo! Fratele are trei ori cinci, adică cincisprezece. Împreună: cincisprezece plus cinci, douăzeci.', rau: 'Întâi aflăm cât are fratele: trei ori cinci, cincisprezece. Apoi adunăm și timbrele Marei: cincisprezece plus cinci, douăzeci.' }, s: { creta: ['fratele: 3 × 5 = 15', 'împreună: 15 + 5 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Ultima problemă, la librărie. Un caiet costă cinci lei, iar un creion doi lei. Cumpărăm patru caiete și trei creioane. Cât plătim?', s: { obiecte: [{ k: 'caiet', e: '📒', l: '5 lei', m: 80, x: 200, y: 100 }, { k: 'creion', e: '✏️', l: '2 lei', m: 80, x: 430, y: 100 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Patru ori cinci fac douăzeci de lei pe caiete. Trei ori doi fac șase lei pe creioane. În total, douăzeci și șase de lei!', s: { creta: ['4 × 5 = 20 lei', '3 × 2 = 6 lei', '!20 + 6 = 26 lei'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum funcționează tabla înmulțirii.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabla cu 0, 1, 2, 3, 4, 5 și 10', randuri: ['Înmulțirea este adunare repetată de termeni egali: 5 + 5 + 5 = 3 × 5.', 'Factorii pot schimba locul, produsul rămâne același: 3 × 5 = 5 × 3 = 15.', 'Ori 1 lasă numărul neschimbat, ori 0 dă 0.', 'Ori 2 înseamnă dublul, ori 4 dublul dublului, ori 3 triplul.', 'Ori 10 adaugă un zero, iar ori 5 este jumătate din ori 10.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ori doi este dublul, ori patru dublul dublului, ori cinci jumătate din ori zece. Poți schimba ordinea factorilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('4 × 7 = ?', 'Patru ori șapte. Cât face?', 28, [24, 11]),
    b('5 × 6 = ?', 'Cinci ori șase. Cât face?', 30, [35, 11]),
    b('3 × 0 = ?', 'Trei ori zero. Cât face?', 0, [3, 30], 'Orice număr înmulțit cu zero dă zero.'),
    // mediu
    e('Triplul lui 9 = ?', 'Cât este triplul lui nouă?', 27, [18, 12], 'Triplul înseamnă de trei ori: dublul, plus încă o dată numărul.'),
    e('? × 5 = 45', 'Ce număr înmulțit cu cinci dă patruzeci și cinci?', 9, [8, 40], 'Numără din cinci în cinci până la patruzeci și cinci.'),
    e('2 + 2 + 2 + 2 + 2 + 2 + 2 = ? × 2', 'Doi adunat de șapte ori este egal cu doi înmulțit cu ce număr?', 7, [2, 14], 'Numără de câte ori apare termenul doi.'),
    // de gândire
    e('🚗 8 mașini, câte 4 roți. Câte roți?', 'În parcare sunt opt mașini, fiecare cu patru roți. Câte roți sunt în total?', 32, [12, 28], 'Patru ori opt: dublul lui opt, apoi încă o dată dublul.'),
    e('Ana are 4 lei, Ion de 5 ori mai mulți. Câți lei au împreună?', 'Ana are patru lei, iar Ion are de cinci ori mai mulți. Câți lei au împreună?', 24, [20, 9], 'Află întâi câți lei are Ion, apoi adună și leii Anei.'),
  ];
}

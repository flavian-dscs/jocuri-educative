// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre adunarea și scăderea până la 1 000 000, cu trecere
// peste ordin – ce știm deja (lanțul ordinelor până la un milion, termenii, o mie = zece sute); adunarea cu trecere în coloană
// (mutăm unu în ordinul din stânga, trecem din clasa unităților în clasa miilor), mutări repetate, suma care ajunge la un
// milion, trei termeni (mutăm și doi); scăderea cu trecere (desfacem din ordinul din stânga, și din clasa miilor), scăderea
// peste zerouri; proba adunării, cele două probe ale scăderii și verificarea prin estimare; capcane (uităm ce am mutat,
// uităm că am desfăcut), greșeala găsită prin probă; o problemă cu două operații („cu … mai puține”), termenul necunoscut.
// Programa: adunarea și scăderea în concentrul 0 – 1 000 000, cu trecere peste ordin; efectuarea probei adunării și a scăderii.
// Variantele De bază și Completă: cl4-adunare-scadere-cu-trecere(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-cu-trecere-integral', baza: 'cl4-adunare-scadere-cu-trecere', titlu: 'Adunăm și scădem până la 1 000 000, cu trecere', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-cu-trecere'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Adunarea cu trecere', 'Mutăm de mai multe ori', 'Scăderea cu trecere', 'Scădem din zerouri', 'Proba', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// calculul în coloană, cu șase coloane: clasa miilor (SM, ZM, UM, albastru) și clasa unităților (S, Z, U, verde)
// sus = cifrele mici scrise deasupra (ce mutăm sau ce rămâne după ce desfacem); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['sm', 'zm', 'um', 's', 'z', 'u'];
const X = { sm: 70, zm: 120, um: 170, s: 240, z: 290, u: 340 };
const CUL = { sm: '#93c5fd', zm: '#93c5fd', um: '#93c5fd', s: '#86efac', z: '#86efac', u: '#86efac' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 44, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(6, ' '); return Object.fromEntries(P.map((p, i) => [p, c[i]])); };
// ultimele k cifre ale rezultatului n, așezate pe coloane
const rez = (n, k = 6) => Object.fromEntries(Object.entries(cifre(n)).slice(6 - k).filter(([, v]) => v !== ' '));
const coloana = (a, b, semn, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 20, c: CUL[p], x: X[p], y: 22 })),
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 24, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 58 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 95, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', semn, 25, 150),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 150, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 330, h: 6, x: 195, y: 186 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 228, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 500, y: 50 + i * 48 }));
// o operație pe un rând și numele termenilor ei, dedesubt
const OP = (k, w, y) => ({ k, w, m: 34, x: 312, y });
const termeni = (y, nume) => nume.map(([w, x, bg], i) => ({ k: `t${y}${i}`, w, box: true, bg, m: 18, x, y }));

// adunarea 385 764 + 247 658 = 633 422
const A0 = { sus: { z: 1, s: 1 }, r: rez(633422, 2) };
const A1 = { sus: { z: 1, s: 1, um: 1 }, r: rez(633422, 3) };
const A2 = { sus: { z: 1, s: 1, um: 1, zm: 1, sm: 1 }, r: rez(633422) };
// scăderea 802 516 − 365 839 = 436 677
const D1 = { sus: { z: 0, u: 16 }, tai: ['z', 'u'], r: rez(436677, 1) };
const D2 = { sus: { s: 4, z: 10, u: 16 }, tai: ['s', 'z', 'u'], r: rez(436677, 2) };
const D3 = { sus: { um: 1, s: 14, z: 10, u: 16 }, tai: ['um', 's', 'z', 'u'], r: rez(436677, 3) };
const D4 = { sus: { sm: 7, zm: 9, um: 11, s: 14, z: 10, u: 16 }, tai: P, r: rez(436677) };
// scăderea 600 004 − 257 317 = 342 687
const Z = { sus: { sm: 5, zm: 9, um: 9, s: 9, z: 9, u: 14 }, tai: P };
// adunarea 477 549 + 322 451 = 800 000
const T = { sus: { z: 1, s: 1, um: 1, zm: 1, sm: 1 }, r: rez(800000) };
// scăderea 704 520 − 382 260 = 322 260
const U = { sus: { sm: 6, zm: 10, s: 4, z: 12 }, tai: ['sm', 'zm', 's', 'z'], r: rez(322260) };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre adunarea și scăderea numerelor până la un milion, cu trecere peste ordin: cum mutăm, cum desfacem, cum scădem din zerouri și cum ne verificăm prin probă.', s: { obiecte: [{ k: 'abac', e: '🧮', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am adunat cu trecere până la zece mii. E mai greu cu numere de șase cifre?' },
  { c: 'B', poza: 'bucuros', t: 'Nu e mai greu, e doar mai lung. Facem aceiași pași, pe șase coloane.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Zece unități dintr-un ordin fac o unitate din ordinul din stânga. Lanțul continuă până la un milion: zece sute de mii fac un milion.', s: { obiecte: [], creta: ['10 unități → 1 zece', '10 zeci → 1 sută', '10 sute → 1 mie', '10 mii → 1 zece de mii', '10 zeci de mii → 1 sută de mii', '10 sute de mii → 1 000 000'], cretaY: 30 } },
  { c: 'B', poza: 'arata', t: 'Și numele: la adunare, numerele adunate sunt termenii, iar rezultatul este suma. La scădere, descăzutul minus scăzătorul dă diferența.', s: { obiecte: [OP('op1', '380 000 + 250 000 = 630 000', 70), ...termeni(125, [['termen', 126, '#bfdbfe'], ['termen', 316, '#bfdbfe'], ['suma', 506, '#bbf7d0']]), OP('op2', '630 000 − 250 000 = 380 000', 225), ...termeni(280, [['descăzut', 126, '#fde68a'], ['scăzător', 316, '#fbcfe8'], ['diferența', 506, '#bbf7d0']])], creta: [] } },
  { c: 'B', q: { text: '90 000 + 40 000 = ?', rostit: 'Nouăzeci de mii plus patruzeci de mii. Cât fac?', var: ['130 000', '94 000', '13 000'], corect: '130 000', bine: 'Bravo! Nouă zeci de mii și patru zeci de mii fac treisprezece zeci de mii, adică o sută treizeci de mii.', rau: 'Treisprezece zeci de mii înseamnă o sută de mii și încă trei zeci de mii, adică o sută treizeci de mii.' }, s: { obiecte: [], creta: ['90 000 + 40 000 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: 'O mie, desfăcută în sute, înseamnă…', rostit: 'Dacă desfacem o mie în sute, câte sute obținem?', var: ['10 sute', '100 de sute', 'o sută'], corect: '10 sute', bine: 'Corect! O mie are zece sute. Ne va trebui la scădere.', rau: 'Zece sute fac o mie, deci o mie desfăcută înseamnă zece sute.' } },

  // Adunarea cu trecere
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu trecere înseamnă că într-o coloană suma trece de nouă. Scriem cifra unităților ei și mutăm unu în coloana din stânga. Unități: patru plus opt fac doisprezece, scriem doi și mutăm unu. Zeci: unu plus șase plus cinci fac tot doisprezece.', s: { obiecte: [...coloana(385764, 247658, '+', A0), ...pasi(['U: 4 + 8 = 12', 'Z: 1 + 6 + 5 = 12'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Sute: unu plus șapte plus șase fac paisprezece. Scriem patru, iar unul îl mutăm la unitățile de mii, pentru că zece sute fac o mie. Așa trecem din clasa unităților în clasa miilor.', s: { obiecte: [...coloana(385764, 247658, '+', A1), ...pasi(['U: 4 + 8 = 12', 'Z: 1 + 6 + 5 = 12', 'S: 1 + 7 + 6 = 14'])] } },
  { c: 'B', q: { text: 'UM: 1 + 5 + 7 = ?', rostit: 'La unitățile de mii: unu plus cinci plus șapte. Cât fac?', var: [13, 12, 3], corect: 13, bine: 'Bravo! Scriem trei și mutăm unu la zecile de mii.', rau: 'Nu uita mia venită din clasa unităților: unu plus cinci fac șase, plus șapte fac treisprezece. Scriem trei și mutăm unu.' }, s: { obiecte: coloana(385764, 247658, '+', { ...A1, lum: 'um' }) } },
  { c: 'B', poza: 'bucuros', t: 'Zeci de mii: unu plus opt plus patru fac treisprezece, scriem trei și mutăm unu. Sute de mii: unu plus trei plus doi fac șase. Suma este șase sute treizeci și trei de mii patru sute douăzeci și doi.', s: { obiecte: [...coloana(385764, 247658, '+', A2), ...pasi(['UM: 1 + 5 + 7 = 13', 'ZM: 1 + 8 + 4 = 13', 'SM: 1 + 3 + 2 = 6'])], creta: ['!385 764 + 247 658 = 633 422'], cretaY: 290 } },
  { c: 'B', q: { text: '456 278 + 239 547 = ?', rostit: 'Patru sute cincizeci și șase de mii două sute șaptezeci și opt plus două sute treizeci și nouă de mii cinci sute patruzeci și șapte. Cât fac?', var: ['695 825', '685 825', '695 725'], corect: '695 825', bine: 'Corect! La unități, la zeci și la unitățile de mii am mutat câte unu.', rau: 'Opt plus șapte fac cincisprezece, scriem cinci și mutăm unu. Unu plus șapte plus patru fac doisprezece, mutăm unu. Mai mutăm o dată la unitățile de mii: șase sute nouăzeci și cinci de mii opt sute douăzeci și cinci.' }, s: { obiecte: coloana(456278, 239547, '+'), creta: [] } },

  // Mutăm de mai multe ori
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum o adunare pe care o faci {singur}: patru sute șaptezeci și șapte de mii cinci sute patruzeci și nouă plus trei sute douăzeci și două de mii patru sute cincizeci și unu.', s: { obiecte: coloana(477549, 322451, '+'), creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Nouă plus unu fac zece: scriu zero și mut unu. Unu plus patru plus cinci, tot zece! Și la sute, și la unitățile de mii, și la zecile de mii iese zece. La sutele de mii, unu plus patru plus trei fac opt. Opt sute de mii!', s: { obiecte: coloana(477549, 322451, '+', T) } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Am mutat unu de cinci ori și au ieșit numai zerouri. Uneori suma ajunge chiar la un milion, care are șapte cifre: ultimul unu mutat trece în ordinul milioanelor.', s: { obiecte: [], creta: ['477 549 + 322 451 = 800 000', '!625 480 + 374 520 = 1 000 000'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă adun trei numere, pot să mut mai mult de unu?' },
  { c: 'B', poza: 'arata', t: 'Da! La trei termeni, o coloană poate da mai mult de nouăsprezece. Atunci scriem unitățile și mutăm zecile. Unități: nouă plus șapte plus opt fac douăzeci și patru. Scriem patru și mutăm doi.', s: { obiecte: [], creta: ['278 469 + 356 787 + 194 658 = ?', 'U: 9 + 7 + 8 = 24 → scriem 4, mutăm 2', 'Z: 2 + 6 + 8 + 5 = 21 → scriem 1, mutăm 2', 'S: 2 + 4 + 7 + 6 = 19 → scriem 9, mutăm 1'], cretaY: 80 } },
  { c: 'B', q: { text: '278 469 + 356 787 + 194 658 = ?', rostit: 'Continuă la clasa miilor: unu plus opt plus șase plus patru, apoi unu plus șapte plus cinci plus nouă, apoi doi plus doi plus trei plus unu. Care este suma celor trei termeni?', var: ['829 914', '819 914', '829 814'], corect: '829 914', bine: 'Bravo! Nouăsprezece, scriem nouă și mutăm unu; douăzeci și doi, scriem doi și mutăm doi; apoi opt. Suma este opt sute douăzeci și nouă de mii nouă sute paisprezece.', rau: 'Unitățile de mii dau nouăsprezece: scriem nouă, mutăm unu. Zecile de mii dau douăzeci și doi: scriem doi, mutăm doi. Sutele de mii dau opt. Suma este opt sute douăzeci și nouă de mii nouă sute paisprezece.' }, s: { creta: ['278 469 + 356 787 + 194 658 = ?', 'U: 4, Z: 1, S: 9 (am mutat 1 la UM)'], cretaY: 130 } },

  // Scăderea cu trecere
  { cap: 4, c: 'B', poza: 'arata', t: 'La scădere, cu trecere înseamnă că într-o coloană cifra de sus este prea mică. Atunci desfacem o unitate din ordinul din stânga în zece. Din șase nu putem lua nouă, deci desfacem o zece: șaisprezece minus nouă fac șapte.', s: { obiecte: [...coloana(802516, 365839, '−', D1), ...pasi(['U: 16 − 9 = 7'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La zeci a rămas zero, iar din zero nu putem lua trei. Desfacem o sută: rămân patru sute, iar zecile devin zece. Zece minus trei fac șapte.', s: { obiecte: [...coloana(802516, 365839, '−', D2), ...pasi(['U: 16 − 9 = 7', 'Z: 10 − 3 = 7'])] } },
  { c: 'B', poza: 'arata', t: 'La sute, din patru nu putem lua opt. Desfacem o mie în zece sute: acum trecem înapoi, din clasa miilor în clasa unităților. Rămâne o mie, iar sutele devin paisprezece. Paisprezece minus opt fac șase.', s: { obiecte: [...coloana(802516, 365839, '−', D3), ...pasi(['U: 16 − 9 = 7', 'Z: 10 − 3 = 7', 'S: 14 − 8 = 6'])] } },
  { c: 'B', q: { text: 'La UM avem 1 și scădem 5. La ZM e 0. De unde desfacem?', rostit: 'La unitățile de mii avem unu și trebuie să scădem cinci. La zecile de mii este zero. De unde desfacem?', var: ['din sutele de mii', 'din zecile de mii', 'din sute'], corect: 'din sutele de mii', bine: 'Corect! La zecile de mii nu avem nimic, deci mergem până la sutele de mii și desfacem din ordin în ordin.', rau: 'Zecile de mii sunt zero, deci n-avem ce desface acolo. Mergem mai departe, la sutele de mii, și desfacem din ordin în ordin.' }, s: { obiecte: coloana(802516, 365839, '−', { ...D3, lum: 'um' }) } },
  { c: 'B', poza: 'bucuros', t: 'Sutele de mii rămân șapte, zecile de mii devin nouă, iar unitățile de mii devin unsprezece. Unsprezece minus cinci fac șase, nouă minus șase fac trei, șapte minus trei fac patru. Diferența este patru sute treizeci și șase de mii șase sute șaptezeci și șapte.', s: { obiecte: coloana(802516, 365839, '−', D4), creta: ['!802 516 − 365 839 = 436 677'], cretaY: 290 } },

  // Scădem din zerouri
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum conduci tu: șase sute de mii patru minus două sute cincizeci și șapte de mii trei sute șaptesprezece. Ce faci la unități?', s: { obiecte: coloana(600004, 257317, '−', { lum: 'u' }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Din patru nu pot lua șapte. Până la sutele de mii sunt numai zerouri, deci desfac o sută de mii: rămân cinci, fiecare zero devine nouă, iar unitățile devin paisprezece.', s: { obiecte: coloana(600004, 257317, '−', Z) } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce zerourile devin nouă, și nu zece?' },
  { c: 'B', poza: 'arata', t: 'Pentru că desfacem din ordin în ordin. O sută de mii devine zece zeci de mii; păstrăm nouă și desfacem una în zece mii. Păstrăm nouă mii și desfacem una în zece sute, și tot așa, până la unități, care primesc zece.', s: { obiecte: [], creta: ['1 sută de mii = 10 zeci de mii → păstrăm 9', '1 zece de mii = 10 mii → păstrăm 9', '… și tot așa, până la unități: 4 + 10 = 14'], cretaY: 110 } },
  { c: 'B', q: { text: '600 004 − 257 317 = ?', rostit: 'Foarte bine! Acum scade: paisprezece minus șapte, nouă minus unu, nouă minus trei, nouă minus șapte, nouă minus cinci, cinci minus doi. Ce obții?', var: ['342 687', '442 687', '342 787'], corect: '342 687', bine: 'Bravo! Trei sute patruzeci și două de mii șase sute optzeci și șapte.', rau: 'Paisprezece minus șapte fac șapte, apoi opt, șase, doi, patru, iar cinci minus doi fac trei. Trei sute patruzeci și două de mii șase sute optzeci și șapte.' }, s: { obiecte: coloana(600004, 257317, '−', Z), creta: [] } },
  { c: 'B', q: { text: '900 000 − 357 086 = ?', rostit: 'Nouă sute de mii minus trei sute cincizeci și șapte de mii optzeci și șase. Cât fac?', var: ['542 914', '642 914', '543 914'], corect: '542 914', bine: 'Corect! Am desfăcut o sută de mii: rămân opt, zerourile devin nouă, iar unitățile devin zece.', rau: 'Desfacem o sută de mii: sutele de mii rămân opt, zerourile devin nouă, unitățile devin zece. Rezultatul este cinci sute patruzeci și două de mii nouă sute paisprezece.' }, s: { obiecte: coloana(900000, 357086, '−') } },

  // Proba
  { cap: 6, c: 'B', poza: 'arata', t: 'Cum ne verificăm? Prin probă. Proba adunării: suma minus un termen dă celălalt termen. Proba scăderii: diferența plus scăzătorul dă descăzutul.', s: { obiecte: [], creta: ['385 764 + 247 658 = 633 422', 'proba: 633 422 − 247 658 = 385 764 ✔', '802 516 − 365 839 = 436 677', 'proba: 436 677 + 365 839 = 802 516 ✔'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Scăderea are și o a doua probă, tot prin scădere: descăzutul minus diferența trebuie să dea scăzătorul.', s: { creta: ['802 516 − 365 839 = 436 677', '!802 516 − 436 677 = 365 839 ✔'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Putem face și o verificare rapidă, prin estimare. Rotunjim termenii la zeci de mii și calculăm în minte. Dacă rezultatul exact este departe de estimare, căutăm greșeala.', s: { creta: ['385 764 + 247 658 ≈ 390 000 + 250 000 = 640 000', 'exact: 633 422 – aproape ✔'], cretaY: 130 } },
  { c: 'B', q: { text: '642 158 − 275 369 = 366 789. Cum facem proba?', rostit: 'Șase sute patruzeci și două de mii o sută cincizeci și opt minus două sute șaptezeci și cinci de mii trei sute șaizeci și nouă egal trei sute șaizeci și șase de mii șapte sute optzeci și nouă. Cum facem proba?', var: ['366 789 + 275 369', '642 158 + 275 369', '366 789 − 275 369'], corect: '366 789 + 275 369', bine: 'Bravo! Diferența plus scăzătorul trebuie să dea descăzutul.', rau: 'Proba scăderii: adunăm diferența cu scăzătorul și trebuie să obținem descăzutul.' }, s: { creta: ['642 158 − 275 369 = 366 789', 'proba: ?'], cretaY: 130 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: uităm ce am mutat. Radu a adunat trei sute șaizeci și opt de mii două sute patruzeci cu două sute cincizeci și patru de mii o sută nouăzeci. A obținut cinci sute douăsprezece mii trei sute treizeci, pentru că n-a mutat nimic.', s: { obiecte: [], creta: ['Radu: 368 240 + 254 190 = 512 330 ✘', 'a uitat să mute unu în stânga'], cretaY: 130 } },
  { c: 'B', q: { text: 'Proba lui Radu: 512 330 − 254 190 = ?', rostit: 'Facem proba rezultatului lui Radu: cinci sute douăsprezece mii trei sute treizeci minus două sute cincizeci și patru de mii o sută nouăzeci. Ce obținem?', var: ['258 140', '268 140', '258 040'], corect: '258 140', bine: 'Corect! Nu obținem primul termen al lui Radu, deci proba a găsit greșeala.', rau: 'Rezultatul este două sute cincizeci și opt de mii o sută patruzeci. Nu este primul termen, deci adunarea lui Radu a fost greșită.' }, s: { creta: ['Radu: 368 240 + 254 190 = 512 330 ✘', 'proba: 512 330 − 254 190 = ?'], cretaY: 130 } },
  { c: 'B', q: { text: '368 240 + 254 190 = ?', rostit: 'Ajută-l pe Radu! Trei sute șaizeci și opt de mii două sute patruzeci plus două sute cincizeci și patru de mii o sută nouăzeci, fără să uiți ce muți. Cât fac?', var: ['622 430', '512 330', '612 430'], corect: '622 430', bine: 'Bravo! La zeci, la unitățile de mii și la zecile de mii mutăm câte unu. Suma corectă este șase sute douăzeci și două de mii patru sute treizeci.', rau: 'La zeci, patru plus nouă fac treisprezece: mutăm unu. La unitățile de mii, opt plus patru fac doisprezece: mutăm unu. La fel la zecile de mii. Suma este șase sute douăzeci și două de mii patru sute treizeci.' }, s: { obiecte: coloana(368240, 254190, '+'), creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: uităm că am desfăcut. La șapte sute patru mii cinci sute douăzeci minus trei sute optzeci și două de mii două sute șaizeci, cine nu micșorează sutele și sutele de mii obține patru sute douăzeci și două de mii trei sute șaizeci. Corect este trei sute douăzeci și două de mii două sute șaizeci.', s: { obiecte: coloana(704520, 382260, '−', U), creta: ['greșit: 422 360 ✘', '!corect: 322 260'], cretaY: 270 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă cu două operații. Într-un oraș, primăvara s-au plantat o sută optzeci și șase de mii patru sute cincizeci de flori. Vara s-au plantat cu nouăzeci și șapte de mii opt sute mai puține. Câte flori s-au plantat în total?', s: { obiecte: [{ k: 'flori', e: '🌷', m: 90, x: 312, y: 80 }], creta: ['primăvara: 186 450', 'vara: cu 97 800 mai puține', 'în total: ?'], cretaY: 170 } },
  { c: 'B', q: { text: 'Vara: 186 450 − 97 800 = ?', rostit: 'Întâi aflăm câte flori s-au plantat vara. Cu mai puține înseamnă că scădem. O sută optzeci și șase de mii patru sute cincizeci minus nouăzeci și șapte de mii opt sute. Cât fac?', var: ['88 650', '284 250', '98 650'], corect: '88 650', bine: 'Bravo! Vara s-au plantat optzeci și opt de mii șase sute cincizeci de flori.', rau: 'Cu mai puține înseamnă scădere. Desfacem la sute, la unitățile de mii și la zecile de mii. Rezultatul este optzeci și opt de mii șase sute cincizeci.' } },
  { c: 'B', q: { text: 'În total: 186 450 + 88 650 = ?', rostit: 'Acum adunăm florile din cele două anotimpuri. O sută optzeci și șase de mii patru sute cincizeci plus optzeci și opt de mii șase sute cincizeci. Cât fac?', var: ['275 100', '274 100', '265 100'], corect: '275 100', bine: 'Corect! În total s-au plantat două sute șaptezeci și cinci de mii o sută de flori.', rau: 'Cinci plus cinci fac zece, apoi unsprezece, cincisprezece, șaptesprezece, mutând de fiecare dată unu. În total: două sute șaptezeci și cinci de mii o sută de flori.' }, s: { creta: ['primăvara: 186 450', 'vara: 88 650', 'în total: 186 450 + 88 650 = ?'] } },
  { c: 'B', poza: 'arata', t: 'Uneori lipsește un număr. Termenul necunoscut se află scăzând din sumă termenul cunoscut. Descăzutul necunoscut se află adunând. Scăzătorul necunoscut se află scăzând diferența din descăzut.', s: { obiecte: [], creta: ['? + 175 800 = 402 000 → 402 000 − 175 800', '? − 186 450 = 527 380 → 527 380 + 186 450', '503 000 − ? = 264 750 → 503 000 − 264 750'], cretaY: 110 } },
  { c: 'B', q: { text: '503 000 − ? = 264 750', rostit: 'Din cinci sute trei mii scădem un număr și obținem două sute șaizeci și patru de mii șapte sute cincizeci. Ce număr am scăzut?', var: ['238 250', '767 750', '248 250'], corect: '238 250', bine: 'Bravo! Scăzătorul necunoscut se află scăzând diferența din descăzut: două sute treizeci și opt de mii două sute cincizeci.', rau: 'Când lipsește scăzătorul, scădem diferența din descăzut: cinci sute trei mii minus două sute șaizeci și patru de mii șapte sute cincizeci.' }, s: { creta: ['503 000 − ? = 264 750'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Și verific: cinci sute trei mii minus două sute treizeci și opt de mii două sute cincizeci dă două sute șaizeci și patru de mii șapte sute cincizeci. Se potrivește!', s: { creta: ['503 000 − 264 750 = 238 250', '!503 000 − 238 250 = 264 750 ✔'], cretaY: 130 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Zece unități dintr-un ordin fac o unitate din ordinul din stânga, și între clase.', 'Adunare: când o coloană trece de 9, scriem unitățile și mutăm în stânga.', 'Scădere: când sus e prea puțin, desfacem o unitate din stânga în zece.', 'Peste zerouri: desfacem din primul ordin care nu e zero; zerourile devin 9.', 'Proba adunării: suma minus un termen dă celălalt termen.', 'Proba scăderii: diferența plus scăzătorul dă descăzutul.', 'Verificăm rapid și prin estimare, cu numere rotunjite.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Trecere peste ordin: mutăm sau desfacem între ordine.', 'A muta: ducem o unitate în ordinul din stânga.', 'A desface: transformăm o unitate în zece din ordinul din dreapta.', 'Proba: operația care verifică rezultatul.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Zece unități dintr-un ordin fac o unitate din ordinul din stânga: 10 sute = 1 mie, 10 sute de mii = 1 000 000.',
    'Adunarea cu trecere: când suma dintr-o coloană trece de 9, scriem cifra unităților și mutăm 1 (sau 2) în coloana din stânga.',
    'Scăderea cu trecere: când cifra de sus e prea mică, desfacem o unitate din ordinul din stânga în 10.',
    'Peste zerouri: 600 004 − 257 317; desfacem o sută de mii, zerourile devin 9, unitățile devin 14. Rezultat: 342 687.',
    'Proba adunării: suma − un termen = celălalt termen.',
    'Proba scăderii: diferența + scăzătorul = descăzutul; sau descăzutul − diferența = scăzătorul.',
    'Verificăm rapid prin estimare: rotunjim termenii și calculăm în minte.',
  ],
  cuvinte: [
    { cuvant: 'trecere peste ordin', sens: 'mutarea sau desfacerea unei unități între două ordine vecine' },
    { cuvant: 'a desface', sens: 'a transforma o unitate dintr-un ordin în zece unități din ordinul din dreapta' },
    { cuvant: 'proba', sens: 'o operație prin care verificăm rezultatul' },
    { cuvant: 'a estima', sens: 'a afla repede, cu aproximație, cât face un calcul' },
  ],
  intrebari: [
    { q: 'Calculează 367 845 + 458 376.', r: '826 221' },
    { q: 'Calculează 700 000 − 248 563 și fă proba.', r: '451 437; proba: 451 437 + 248 563 = 700 000' },
    { q: 'Află numărul necunoscut: ? + 285 670 = 604 300.', r: '318 630 (604 300 − 285 670)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La adunare, mută unu în ordinul din stânga când treci de nouă. La scădere, desfă din ordinul din stânga când sus e prea puțin.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('60 000 + 70 000 = ?', 'Șaizeci de mii plus șaptezeci de mii. Cât fac?', '130 000', ['13 000', '120 000'], 'Șase zeci de mii și șapte zeci de mii fac treisprezece zeci de mii.'),
    e('150 000 − 70 000 = ?', 'O sută cincizeci de mii minus șaptezeci de mii. Cât fac?', '80 000', ['120 000', '90 000'], 'Cincisprezece zeci de mii minus șapte zeci de mii.'),
    e('456 278 + 239 547 = ?', 'Patru sute cincizeci și șase de mii două sute șaptezeci și opt plus două sute treizeci și nouă de mii cinci sute patruzeci și șapte. Cât fac?', '695 825', ['685 825', '695 725']),
    e('730 425 − 284 316 = ?', 'Șapte sute treizeci de mii patru sute douăzeci și cinci minus două sute optzeci și patru de mii trei sute șaisprezece. Cât fac?', '446 109', ['546 109', '456 109']),
    // mediu
    e('900 000 − 357 086 = ?', 'Nouă sute de mii minus trei sute cincizeci și șapte de mii optzeci și șase. Cât fac?', '542 914', ['642 914', '543 914'], 'Desfă o sută de mii: fiecare zero de sus devine nouă, iar unitățile devin zece.'),
    e('384 615 + 615 385 = ?', 'Trei sute optzeci și patru de mii șase sute cincisprezece plus șase sute cincisprezece mii trei sute optzeci și cinci. Cât fac?', '1 000 000', ['990 000', '900 000'], 'În fiecare coloană iese zece: scrii zero și muți unu. La sfârșit, unul mutat trece în ordinul milioanelor.'),
    e('642 158 − 275 369 = 366 789. Cum facem proba?', 'Șase sute patruzeci și două de mii o sută cincizeci și opt minus două sute șaptezeci și cinci de mii trei sute șaizeci și nouă egal trei sute șaizeci și șase de mii șapte sute optzeci și nouă. Cum facem proba?', '366 789 + 275 369', ['642 158 + 275 369', '366 789 − 275 369'], 'Proba scăderii: diferența plus scăzătorul trebuie să dea descăzutul.'),
    e('145 678 + 236 459 + 108 765 = ?', 'O sută patruzeci și cinci de mii șase sute șaptezeci și opt, plus două sute treizeci și șase de mii patru sute cincizeci și nouă, plus o sută opt mii șapte sute șaizeci și cinci. Cât fac?', '490 902', ['480 902', '490 802'], 'La unități: opt plus nouă plus cinci fac douăzeci și doi. Scrii doi și muți doi.'),
    e('Un elev a calculat 520 000 − 186 400 = 433 600. Proba dă…', 'Un elev a calculat cinci sute douăzeci de mii minus o sută optzeci și șase de mii patru sute și a obținut patru sute treizeci și trei de mii șase sute. Ce dă proba, patru sute treizeci și trei de mii șase sute plus o sută optzeci și șase de mii patru sute?', '620 000: e greșit', ['520 000: e corect', '420 000: e greșit'], 'Adună diferența cu scăzătorul. Trebuie să obții descăzutul, cinci sute douăzeci de mii.'),
    // de gândire
    e('? − 186 450 = 527 380', 'Din ce număr scădem o sută optzeci și șase de mii patru sute cincizeci ca să obținem cinci sute douăzeci și șapte de mii trei sute optzeci?', '713 830', ['340 930', '713 730'], 'Descăzutul necunoscut se află adunând diferența cu scăzătorul.'),
    e('🏛️ Un muzeu a avut 248 375 de vizitatori într-un an, iar anul următor cu 76 890 mai mulți. Câți în cei doi ani?', 'Un muzeu a avut două sute patruzeci și opt de mii trei sute șaptezeci și cinci de vizitatori într-un an, iar în anul următor cu șaptezeci și șase de mii opt sute nouăzeci mai mulți. Câți vizitatori a avut în cei doi ani?', '573 640', ['325 265', '563 640'], 'Află întâi câți vizitatori au fost în anul următor, apoi adună vizitatorii din cei doi ani.'),
    e('Cam cât face 598 760 − 203 150? Alege estimarea, la zeci de mii.', 'Cinci sute nouăzeci și opt de mii șapte sute șaizeci minus două sute trei mii o sută cincizeci. Cam cât face, dacă rotunjim la zeci de mii?', '400 000', ['300 000', '500 000'], 'Rotunjește: șase sute de mii și două sute de mii, apoi scade.'),
    e('Cu cât este mai mare 1 000 000 decât 374 586?', 'Cu cât este mai mare un milion decât trei sute șaptezeci și patru de mii cinci sute optzeci și șase?', '625 414', ['625 424', '735 414'], 'Scazi: un milion minus trei sute șaptezeci și patru de mii cinci sute optzeci și șase. Zerourile devin nouă, iar unitățile devin zece.'),
  ];
}

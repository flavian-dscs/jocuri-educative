// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre adunarea și scăderea până la 1 000 000, fără trecere
// peste ordin – ce știm deja (ordinele și descompunerea unui număr de șase cifre, termenii: termen, sumă; descăzut, scăzător,
// diferență); cum recunoaștem „fără trecere”; adunarea: numere rotunde în minte, pe clase (descompunere), în coloană cu șase
// coloane, trei termeni; scăderea: în minte, în coloană, diferența cu zerouri în față; proba adunării (prin scădere, prin
// schimbarea ordinii termenilor) și cele două probe ale scăderii; aflarea termenului necunoscut (termen, descăzut, scăzător);
// capcane (numere de lungimi diferite, zerourile din mijloc); o problemă cu două întrebări.
// Programa: adunarea și scăderea în concentrul 0 – 1 000 000, fără trecere peste ordin, cu algoritmi de calcul și descompuneri.
// Variantele De bază și Completă: cl4-adunare-scadere-fara-trecere(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-fara-trecere-integral', baza: 'cl4-adunare-scadere-fara-trecere', titlu: 'Adunăm și scădem până la 1 000 000, fără trecere', icon: '➕', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-fara-trecere'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce înseamnă fără trecere', 'Adunarea', 'Scăderea', 'Proba', 'Termenul necunoscut', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// calculul în coloană, cu șase coloane: clasa miilor (SM, ZM, UM, albastru) și clasa unităților (S, Z, U, verde)
// nums = numerele scrise unul sub altul (doi sau trei termeni); r = cifrele rezultatului; lum = coloana luminată; rTai = cifre tăiate
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['sm', 'zm', 'um', 's', 'z', 'u'];
const X = { sm: 70, zm: 120, um: 170, s: 240, z: 290, u: 340 };
const CUL = { sm: '#93c5fd', zm: '#93c5fd', um: '#93c5fd', s: '#86efac', z: '#86efac', u: '#86efac' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 44, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(6, ' '); return Object.fromEntries(P.map((p, i) => [p, c[i]])); };
// ultimele k cifre ale rezultatului n, așezate pe coloane
const rez = (n, k = 6) => Object.fromEntries(Object.entries(cifre(n)).slice(6 - k).filter(([, v]) => v !== ' '));
const coloana = (nums, semn, { r = {}, lum = '', rTai = [] } = {}) => {
  const ys = nums.length === 2 ? [95, 150] : [80, 125, 170];
  const yl = ys[ys.length - 1] + 36;
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 20, c: CUL[p], x: X[p], y: 22 })),
    ...nums.flatMap((n, j) => { const c = cifre(n); return P.map((p) => cif(`${'abc'[j]}${p}`, c[p], X[p], ys[j], { lumina: lum === p })); }),
    cif('semn', semn, 25, ys[ys.length - 1]),
    { k: 'linie', img: LINIE, m: 330, h: 6, x: 195, y: yl },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], yl + 42, { c: '#fde68a', tai: rTai.includes(p) })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista, dy = 52) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 500, y: 50 + i * dy }));
// o operație pe un rând și numele termenilor ei, dedesubt
const OP = (k, w, y) => ({ k, w, m: 34, x: 312, y });
const termeni = (y, nume) => nume.map(([w, x, bg], i) => ({ k: `t${y}${i}`, w, box: true, bg, m: 18, x, y }));
// ordinele numărului 472 816, pe cartonașe: clasa miilor sus, clasa unităților jos
const ORDINE = [['400 000', 'SM'], ['70 000', 'ZM'], ['2 000', 'UM'], ['800', 'S'], ['10', 'Z'], ['6', 'U']].map(([w, l], i) => ({ k: `o${i}`, w, l, box: true, bg: i < 3 ? '#bfdbfe' : '#bbf7d0', m: 26, x: 140 + (i % 3) * 172, y: i < 3 ? 170 : 270 }));
const TERMENI = [OP('op1', '320 000 + 150 000 = 470 000', 70), ...termeni(125, [['termen', 126, '#bfdbfe'], ['termen', 316, '#bfdbfe'], ['suma', 506, '#bbf7d0']]), OP('op2', '860 000 − 340 000 = 520 000', 225), ...termeni(280, [['descăzut', 126, '#fde68a'], ['scăzător', 316, '#fbcfe8'], ['diferența', 506, '#bbf7d0']])];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre adunarea și scăderea numerelor până la un milion, fără trecere peste ordin: în minte, pe clase și în coloană, cu probă și cu termenul necunoscut.', s: { obiecte: [{ k: 'plus', e: '➕', m: 90, x: 230, y: 150 }, { k: 'minus', e: '➖', m: 90, x: 394, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu să adun până la zece mii. Merge la fel și cu numerele de șase cifre?' },
  { c: 'B', poza: 'bucuros', t: 'Da, pentru că și ele sunt făcute din ordine. Calculăm tot ordin cu ordin, doar că avem mai multe coloane.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Patru sute șaptezeci și două de mii opt sute șaisprezece are șase ordine, în două clase. Fiecare cifră spune câte unități din ordinul ei avem.', s: { obiecte: [{ k: 'nr', w: '472 816', m: 60, x: 312, y: 70 }, ...ORDINE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'De aceea putem scrie numărul ca o sumă a ordinelor lui. Aceasta este descompunerea numărului.', s: { obiecte: [{ k: 'nr', w: '472 816', m: 60, x: 312, y: 70 }], creta: ['472 816 =', '400 000 + 70 000 + 2 000 + 800 + 10 + 6'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Numele numerelor le știi. La adunare avem termenii și suma. La scădere avem descăzutul, din care scădem, scăzătorul, pe care îl scădem, și diferența, adică rezultatul.', s: { obiecte: TERMENI, creta: [] } },
  { c: 'B', q: { text: 'În 860 000 − 340 000 = 520 000, cum se numește 340 000?', rostit: 'În scăderea opt sute șaizeci de mii minus trei sute patruzeci de mii egal cinci sute douăzeci de mii, cum se numește trei sute patruzeci de mii?', var: ['scăzătorul', 'descăzutul', 'diferența'], corect: 'scăzătorul', bine: 'Corect! Trei sute patruzeci de mii este numărul pe care îl scădem, adică scăzătorul.', rau: 'Descăzutul este numărul din care scădem, primul. Numărul pe care îl scădem, trei sute patruzeci de mii, este scăzătorul.' } },
  { c: 'B', q: { text: '300 000 + 40 000 + 5 000 + 600 + 20 + 1 = ?', rostit: 'Ce număr are descompunerea: trei sute de mii, plus patruzeci de mii, plus cinci mii, plus șase sute, plus douăzeci, plus unu?', var: ['345 621', '354 621', '345 612'], corect: '345 621', bine: 'Bravo! Fiecare ordin își pune cifra la locul lui: trei sute patruzeci și cinci de mii șase sute douăzeci și unu.', rau: 'Punem cifrele pe ordine: trei la sutele de mii, patru la zecile de mii, cinci la unitățile de mii, apoi șase, doi, unu.' }, s: { obiecte: [], creta: ['300 000 + 40 000 + 5 000 + 600 + 20 + 1'], cretaY: 150 } },

  // Ce înseamnă fără trecere
  { cap: 2, c: 'B', poza: 'arata', t: 'Fără trecere peste ordin înseamnă așa. La adunare, în fiecare coloană suma cifrelor este cel mult nouă. La scădere, în fiecare coloană cifra de sus este cel puțin cât cifra de jos. Atunci nu mutăm și nu desfacem nimic.', s: { obiecte: [], creta: ['adunare: fiecare coloană dă cel mult 9', 'scădere: sus e cel puțin cât jos', 'nu mutăm, nu desfacem nimic'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care adunare se face fără trecere peste ordin?', var: ['421 305 + 356 472', '421 305 + 356 478', '421 365 + 356 472'], corect: '421 305 + 356 472', bine: 'Bravo! În fiecare coloană suma este șapte, deci nu trecem peste ordin.', rau: 'Verifică fiecare coloană. La a doua adunare, la unități, cinci plus opt fac treisprezece. La a treia, la zeci, șase plus șapte fac treisprezece. Doar prima merge fără trecere.' }, s: { creta: ['421 305 + 356 472', '421 305 + 356 478', '421 365 + 356 472'], cretaY: 110 } },

  // Adunarea
  { cap: 3, c: 'B', poza: 'arata', t: 'Începem cu numerele rotunde, pe care le adunăm în minte. Trei sute de mii plus două sute de mii este ca trei sute plus două sute, doar că numărăm mii.', s: { obiecte: [], creta: ['300 000 + 200 000 = 500 000', '40 000 + 50 000 = 90 000', '120 000 + 4 000 = 124 000'], cretaY: 110 } },
  { c: 'B', q: { text: '410 000 + 250 000 = ?', rostit: 'Patru sute zece mii plus două sute cincizeci de mii. Cât fac?', var: ['660 000', '650 000', '66 000'], corect: '660 000', bine: 'Corect! Patru sute zece plus două sute cincizeci fac șase sute șaizeci, deci șase sute șaizeci de mii.', rau: 'Adunăm ca la numere mici: patru sute zece plus două sute cincizeci fac șase sute șaizeci. Adăugăm cuvântul mii.' }, s: { creta: ['410 000 + 250 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Prima cale pentru numere oarecare este calculul pe clase, cu ajutorul descompunerii. Adunăm miile cu miile și unitățile cu unitățile, apoi le punem la un loc.', s: { creta: ['263 104 + 512 873 = ?', 'mii: 263 + 512 = 775', 'unități: 104 + 873 = 977', '!263 104 + 512 873 = 775 977'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'A doua cale este scrierea în coloană. Scriem unitățile sub unități, zecile sub zeci, și tot așa. Adunăm de la dreapta la stânga. Clasa unităților: patru plus doi, doi plus unu, cinci plus trei.', s: { obiecte: [...coloana([632524, 246312], '+', { r: rez(878836, 3) }), ...pasi(['U: 4 + 2 = 6', 'Z: 2 + 1 = 3', 'S: 5 + 3 = 8'])], creta: [] } },
  { c: 'B', q: { text: 'Clasa miilor: 632 + 246 = ?', rostit: 'Acum clasa miilor: șase sute treizeci și două plus două sute patruzeci și șase. Câte mii obținem?', var: [878, 868, 788], corect: 878, bine: 'Bravo! Doi plus șase, trei plus patru, șase plus doi: opt sute șaptezeci și opt de mii.', rau: 'Unități de mii: doi plus șase, opt. Zeci de mii: trei plus patru, șapte. Sute de mii: șase plus doi, opt.' }, s: { obiecte: [...coloana([632524, 246312], '+', { r: rez(878836, 3), lum: 'um' }), ...pasi(['U: 4 + 2 = 6', 'Z: 2 + 1 = 3', 'S: 5 + 3 = 8'])] } },
  { c: 'B', poza: 'bucuros', t: 'Punem cele două clase împreună. Suma este opt sute șaptezeci și opt de mii opt sute treizeci și șase.', s: { obiecte: [...coloana([632524, 246312], '+', { r: rez(878836) }), ...pasi(['UM: 2 + 6 = 8', 'ZM: 3 + 4 = 7', 'SM: 6 + 2 = 8'])], creta: ['!632 524 + 246 312 = 878 836'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Putem aduna și trei termeni, tot în coloană. În fiecare coloană adunăm trei cifre. Începe tu cu clasa unităților.', s: { obiecte: coloana([232402, 105230, 412155], '+', { lum: 'u' }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Unități: doi plus zero plus cinci fac șapte. Zeci: zero plus trei plus cinci fac opt. Sute: patru plus doi plus unu fac șapte.', s: { obiecte: coloana([232402, 105230, 412155], '+', { r: rez(749787, 3), lum: 'um' }) } },
  { c: 'B', q: { text: '232 402 + 105 230 + 412 155 = ?', rostit: 'Continuă cu clasa miilor: doi plus cinci plus doi, trei plus zero plus unu, doi plus unu plus patru. Care este suma celor trei termeni?', var: ['749 787', '749 777', '739 787'], corect: '749 787', bine: 'Bravo! Nouă, patru, șapte: suma este șapte sute patruzeci și nouă de mii șapte sute optzeci și șapte.', rau: 'Doi plus cinci plus doi fac nouă, trei plus zero plus unu fac patru, doi plus unu plus patru fac șapte. Suma este șapte sute patruzeci și nouă de mii șapte sute optzeci și șapte.' }, s: { obiecte: coloana([232402, 105230, 412155], '+', { r: rez(749787) }) } },

  // Scăderea
  { cap: 4, c: 'B', poza: 'arata', t: 'Și la scădere, numerele rotunde le calculăm în minte. Opt sute șaizeci de mii minus trei sute patruzeci de mii este ca opt sute șaizeci minus trei sute patruzeci, doar că numărăm mii.', s: { obiecte: [], creta: ['860 000 − 340 000 = 520 000', '75 000 − 30 000 = 45 000', '506 000 − 6 000 = 500 000'], cretaY: 110 } },
  { c: 'B', q: { text: '970 000 − 450 000 = ?', rostit: 'Nouă sute șaptezeci de mii minus patru sute cincizeci de mii. Cât fac?', var: ['520 000', '420 000', '52 000'], corect: '520 000', bine: 'Corect! Nouă sute șaptezeci minus patru sute cincizeci fac cinci sute douăzeci: cinci sute douăzeci de mii.', rau: 'Calculăm nouă sute șaptezeci minus patru sute cincizeci, adică cinci sute douăzeci, apoi adăugăm cuvântul mii.' }, s: { creta: ['970 000 − 450 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Scăderea în coloană urmează același drum: de la unități spre sutele de mii, din cifra de sus scădem cifra de jos. Nouă sute cincizeci și șapte de mii patru sute optzeci și șase minus trei sute paisprezece mii două sute cincizeci și trei fac șase sute patruzeci și trei de mii două sute treizeci și trei.', s: { obiecte: [...coloana([957486, 314253], '−', { r: rez(643233) }), ...pasi(['U: 6 − 3 = 3', 'Z: 8 − 5 = 3', 'S: 4 − 2 = 2', 'UM: 7 − 4 = 3', 'ZM: 5 − 1 = 4', 'SM: 9 − 3 = 6'], 44)], creta: ['!957 486 − 314 253 = 643 233'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care scădere se face fără trecere peste ordin?', var: ['587 694 − 345 273', '587 694 − 345 278', '587 694 − 395 273'], corect: '587 694 − 345 273', bine: 'Bravo! În fiecare coloană, cifra de sus este cel puțin cât cifra de jos.', rau: 'La a doua scădere, la unități, din patru nu putem lua opt. La a treia, la zecile de mii, din opt nu putem lua nouă. Doar prima merge fără trecere.' }, s: { obiecte: [], creta: ['587 694 − 345 273', '587 694 − 345 278', '587 694 − 395 273'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Acum scad eu: șase sute patruzeci și cinci de mii trei sute optzeci și doi minus șase sute patruzeci și trei de mii două sute cincizeci și unu. Am obținut zero, zero, doi, unu, trei, unu!', s: { obiecte: coloana([645382, 643251], '−', { r: { sm: '0', zm: '0', ...rez(2131, 4) } }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Calculul e bun, dar zerourile din fața numărului nu se scriu. Diferența este două mii o sută treizeci și unu, un număr de patru cifre. Când descăzutul și scăzătorul sunt apropiate, diferența e mică.', s: { obiecte: coloana([645382, 643251], '−', { r: { sm: '0', zm: '0', ...rez(2131, 4) }, rTai: ['sm', 'zm'] }), creta: ['!645 382 − 643 251 = 2 131'], cretaY: 290 } },

  // Proba
  { cap: 5, c: 'B', poza: 'arata', t: 'Ca să fim siguri de rezultat, facem proba. Proba adunării: suma minus un termen dă celălalt termen. Putem face proba și adunând termenii în altă ordine: suma rămâne aceeași.', s: { obiecte: [], creta: ['632 524 + 246 312 = 878 836', 'proba: 878 836 − 246 312 = 632 524 ✔', 'sau: 246 312 + 632 524 = 878 836 ✔'], cretaY: 100 } },
  { c: 'B', poza: 'arata', t: 'Proba scăderii: diferența plus scăzătorul dă descăzutul. Sau: descăzutul minus diferența dă scăzătorul.', s: { creta: ['957 486 − 314 253 = 643 233', 'proba: 643 233 + 314 253 = 957 486 ✔', 'sau: 957 486 − 643 233 = 314 253 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'Care este proba scăderii 786 543 − 254 321 = 532 222?', rostit: 'Șapte sute optzeci și șase de mii cinci sute patruzeci și trei minus două sute cincizeci și patru de mii trei sute douăzeci și unu egal cinci sute treizeci și două de mii două sute douăzeci și doi. Care este proba prin adunare?', var: ['532 222 + 254 321', '786 543 + 254 321', '532 222 + 786 543'], corect: '532 222 + 254 321', bine: 'Corect! Diferența plus scăzătorul trebuie să dea descăzutul, șapte sute optzeci și șase de mii cinci sute patruzeci și trei.', rau: 'La proba scăderii adunăm diferența cu scăzătorul. Trebuie să obținem descăzutul.' }, s: { creta: ['786 543 − 254 321 = 532 222', 'proba: ?'], cretaY: 130 } },
  { c: 'B', q: { text: 'Proba adunării 213 102 + 142 431 = 355 533 este…', rostit: 'Două sute treisprezece mii o sută doi plus o sută patruzeci și două de mii patru sute treizeci și unu egal trei sute cincizeci și cinci de mii cinci sute treizeci și trei. Ce scădere este proba?', var: ['355 533 − 142 431', '355 533 + 142 431', '213 102 − 142 431'], corect: '355 533 − 142 431', bine: 'Bravo! Suma minus un termen trebuie să dea celălalt termen, două sute treisprezece mii o sută doi.', rau: 'La proba adunării scădem din sumă unul dintre termeni. Trebuie să obținem celălalt termen.' }, s: { creta: ['213 102 + 142 431 = 355 533', 'proba: ?'], cretaY: 130 } },

  // Termenul necunoscut
  { cap: 6, c: 'B', poza: 'arata', t: 'Uneori lipsește un număr din operație. Termenul necunoscut se află scăzând din sumă termenul cunoscut. Apoi verificăm.', s: { obiecte: [], creta: ['? + 210 300 = 758 400', '758 400 − 210 300 = 548 100', 'verificare: 548 100 + 210 300 = 758 400 ✔'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La scădere sunt două cazuri. Descăzutul necunoscut se află adunând diferența cu scăzătorul. Scăzătorul necunoscut se află scăzând diferența din descăzut.', s: { creta: ['? − 132 400 = 615 300  →  615 300 + 132 400', '869 500 − ? = 425 300  →  869 500 − 425 300'], cretaY: 120 } },
  { c: 'B', q: { text: '? + 132 400 = 586 700', rostit: 'Ce număr adunat cu o sută treizeci și două de mii patru sute dă cinci sute optzeci și șase de mii șapte sute?', var: ['454 300', '719 100', '454 200'], corect: '454 300', bine: 'Corect! Din sumă scădem termenul cunoscut: patru sute cincizeci și patru de mii trei sute.', rau: 'Termenul necunoscut se află prin scădere: cinci sute optzeci și șase de mii șapte sute minus o sută treizeci și două de mii patru sute.' }, s: { creta: ['? + 132 400 = 586 700'], cretaY: 150 } },
  { c: 'B', q: { text: '? − 132 400 = 615 300', rostit: 'Din ce număr scădem o sută treizeci și două de mii patru sute ca să obținem șase sute cincisprezece mii trei sute?', var: ['747 700', '482 900', '747 600'], corect: '747 700', bine: 'Bravo! Descăzutul se află adunând diferența cu scăzătorul: șapte sute patruzeci și șapte de mii șapte sute.', rau: 'Descăzutul este cel mai mare număr din scădere. Îl aflăm adunând: șase sute cincisprezece mii trei sute plus o sută treizeci și două de mii patru sute.' }, s: { creta: ['? − 132 400 = 615 300'], cretaY: 150 } },
  { c: 'B', q: { text: '869 500 − ? = 425 300', rostit: 'Din opt sute șaizeci și nouă de mii cinci sute scădem un număr și obținem patru sute douăzeci și cinci de mii trei sute. Ce număr am scăzut?', var: ['444 200', '1 294 800', '444 300'], corect: '444 200', bine: 'Corect! Scăzătorul se află scăzând diferența din descăzut: patru sute patruzeci și patru de mii două sute.', rau: 'Când lipsește scăzătorul, scădem diferența din descăzut: opt sute șaizeci și nouă de mii cinci sute minus patru sute douăzeci și cinci de mii trei sute.' }, s: { creta: ['869 500 − ? = 425 300'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: numerele au lungimi diferite. Cinci sute șase mii trei sute patruzeci plus treizeci și două de mii patru sute cincizeci. Numărul mai scurt începe mai la dreapta, cu unitățile sub unități.', s: { obiecte: coloana([506340, 32450], '+'), creta: [] } },
  { c: 'B', q: { text: '506 340 + 32 450 = ?', rostit: 'Cinci sute șase mii trei sute patruzeci plus treizeci și două de mii patru sute cincizeci. Cât fac?', var: ['538 790', '830 840', '538 780'], corect: '538 790', bine: 'Corect! Cine așază greșit numărul scurt, sub sutele de mii, obține un rezultat mult prea mare.', rau: 'Așezăm unitățile sub unități. Pe coloane: zero, nouă, șapte, opt, trei, cinci. Rezultatul este cinci sute treizeci și opt de mii șapte sute nouăzeci.' }, s: { obiecte: coloana([506340, 32450], '+', { lum: 'zm' }) } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: zerourile din mijloc. Zeroul din fața numărului nu se scrie, dar cel din mijloc ține locul unui ordin și rămâne. Nouă sute cinci mii șaptezeci și opt minus trei sute două mii cincizeci fac șase sute trei mii douăzeci și opt.', s: { obiecte: coloana([905078, 302050], '−', { r: rez(603028) }), creta: ['!905 078 − 302 050 = 603 028'], cretaY: 290 } },
  { c: 'B', q: { text: '709 406 − 504 302 = ?', rostit: 'Șapte sute nouă mii patru sute șase minus cinci sute patru mii trei sute doi. Atenție la zerouri! Cât fac?', var: ['205 104', '25 104', '250 104'], corect: '205 104', bine: 'Bravo! Ambele zerouri stau în mijloc, deci se scriu: două sute cinci mii o sută patru.', rau: 'La zeci, zero minus zero dă zero, la fel și la zecile de mii. Zerourile din mijloc se scriu: două sute cinci mii o sută patru.' }, s: { obiecte: [], creta: ['709 406 − 504 302 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'O problemă cu două întrebări. O bibliotecă online a avut în martie două sute treisprezece mii o sută două vizite. În aprilie a avut cu o sută patruzeci și două de mii patru sute treizeci și unu mai multe. Câte vizite a avut în aprilie? Câte în cele două luni?', s: { obiecte: [{ k: 'carte', e: '💻', m: 90, x: 312, y: 80 }], creta: ['martie: 213 102', 'aprilie: cu 142 431 mai multe', 'în cele două luni: ?'], cretaY: 170 } },
  { c: 'C', poza: 'gandeste', t: 'Cu mai multe înseamnă că adun. Două sute treisprezece mii o sută doi plus o sută patruzeci și două de mii patru sute treizeci și unu fac trei sute cincizeci și cinci de mii cinci sute treizeci și trei de vizite în aprilie.', s: { creta: ['martie: 213 102', 'aprilie: 213 102 + 142 431 = 355 533', 'în cele două luni: ?'] } },
  { c: 'B', q: { text: 'În cele două luni: 213 102 + 355 533 = ?', rostit: 'Acum adunăm vizitele din martie cu cele din aprilie. Două sute treisprezece mii o sută doi plus trei sute cincizeci și cinci de mii cinci sute treizeci și trei. Cât fac?', var: ['568 635', '355 533', '568 535'], corect: '568 635', bine: 'Bravo! În cele două luni au fost cinci sute șaizeci și opt de mii șase sute treizeci și cinci de vizite.', rau: 'Pe coloane: cinci, trei, șase, opt, șase, cinci. În cele două luni au fost cinci sute șaizeci și opt de mii șase sute treizeci și cinci de vizite.' } },
  { c: 'B', poza: 'arata', t: 'Problema avea două întrebări, deci are două răspunsuri. Cu mai multe înseamnă adunare, iar cu mai puține înseamnă scădere. La sfârșit scriem răspunsul cu unitatea de măsură sau cu numele lucrurilor numărate.', s: { obiecte: [], creta: ['aprilie: 355 533 de vizite', '!în total: 568 635 de vizite', 'cu … mai mult → adunare', 'cu … mai puțin → scădere'], cretaY: 110 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Termen plus termen egal suma. Descăzut minus scăzător egal diferența.', 'Fără trecere: fiecare coloană dă cel mult 9; nu mutăm, nu desfacem nimic.', 'Pe clase: adunăm miile cu miile și unitățile cu unitățile.', 'În coloană: unități sub unități, calculăm de la dreapta la stânga.', 'Zerourile din față nu se scriu; cele din mijloc rămân.', 'Proba adunării: suma minus un termen. Proba scăderii: diferența plus scăzătorul.', 'Termenul necunoscut: scădem din sumă termenul cunoscut.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Descompunere: scrierea numărului ca sumă a ordinelor lui.', 'Fără trecere peste ordin: fără să mutăm sau să desfacem.', 'Proba: o operație care verifică rezultatul.', 'Termen necunoscut: numărul care lipsește din operație.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'La adunare: termen + termen = suma. La scădere: descăzut − scăzător = diferența.',
    'Fără trecere peste ordin: la adunare, fiecare coloană dă cel mult 9; la scădere, cifra de sus este cel puțin cât cea de jos.',
    'Calculăm în minte numerele rotunde (410 000 + 250 000 = 660 000), pe clase (263 mii + 512 mii = 775 mii) sau în coloană.',
    'În coloană: unitățile sub unități; calculăm de la dreapta (unități) spre stânga (sute de mii).',
    'Zerourile din fața rezultatului nu se scriu (2 131); zerourile din mijloc se scriu (603 028).',
    'Proba adunării: suma − un termen = celălalt termen. Proba scăderii: diferența + scăzătorul = descăzutul.',
    'Termen necunoscut: suma − termenul cunoscut. Descăzut necunoscut: diferența + scăzătorul. Scăzător necunoscut: descăzutul − diferența.',
  ],
  cuvinte: [
    { cuvant: 'termeni', sens: 'numerele care se adună' },
    { cuvant: 'descăzut', sens: 'numărul din care scădem' },
    { cuvant: 'scăzător', sens: 'numărul pe care îl scădem' },
    { cuvant: 'descompunere', sens: 'scrierea unui număr ca sumă a ordinelor lui: 472 816 = 400 000 + 70 000 + 2 000 + 800 + 10 + 6' },
    { cuvant: 'proba', sens: 'o operație prin care verificăm dacă rezultatul este corect' },
  ],
  intrebari: [
    { q: 'Calculează 524 136 + 352 412 și fă proba.', r: '876 548; proba: 876 548 − 352 412 = 524 136' },
    { q: 'Calculează 968 754 − 625 312.', r: '343 442' },
    { q: 'Află numărul necunoscut: ? − 214 300 = 563 400.', r: '777 700 (563 400 + 214 300)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie cifrele pe coloane, unitățile sub unități, și calculează pe rând, de la unități spre sutele de mii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('500 000 + 400 000 = ?', 'Cinci sute de mii plus patru sute de mii. Cât fac?', '900 000', ['90 000', '100 000'], 'Gândește-te la cinci sute plus patru sute, doar că numeri mii.'),
    e('876 000 − 350 000 = ?', 'Opt sute șaptezeci și șase de mii minus trei sute cincizeci de mii. Cât fac?', '526 000', ['536 000', '52 600'], 'Calculează opt sute șaptezeci și șase minus trei sute cincizeci, apoi adaugă cuvântul mii.'),
    e('În 754 000 − 231 000 = 523 000, numărul 754 000 este…', 'În scăderea șapte sute cincizeci și patru de mii minus două sute treizeci și una de mii egal cinci sute douăzeci și trei de mii, cum se numește șapte sute cincizeci și patru de mii?', 'descăzutul', ['scăzătorul', 'diferența'], 'Descăzutul este numărul din care scădem.'),
    e('422 305 + 357 462 = ?', 'Patru sute douăzeci și două de mii trei sute cinci plus trei sute cincizeci și șapte de mii patru sute șaizeci și doi. Cât fac?', '779 767', ['779 667', '778 767']),
    // mediu
    e('968 754 − 625 312 = ?', 'Nouă sute șaizeci și opt de mii șapte sute cincizeci și patru minus șase sute douăzeci și cinci de mii trei sute doisprezece. Cât fac?', '343 442', ['343 432', '353 442']),
    e('120 341 + 303 125 + 25 432 = ?', 'O sută douăzeci de mii trei sute patruzeci și unu, plus trei sute trei mii o sută douăzeci și cinci, plus douăzeci și cinci de mii patru sute treizeci și doi. Cât fac?', '448 898', ['448 888', '438 898'], 'Al treilea termen are doar cinci cifre: scrie unitățile sub unități, apoi adună câte trei cifre în fiecare coloană.'),
    e('754 386 − 752 041 = ?', 'Șapte sute cincizeci și patru de mii trei sute optzeci și șase minus șapte sute cincizeci și două de mii patruzeci și unu. Cât fac?', '2 345', ['2 335', '12 345'], 'La sutele de mii și la zecile de mii obții zero, iar zerourile din fața numărului nu se scriu.'),
    e('Care adunare se face fără trecere?', 'Care dintre aceste adunări se face fără trecere peste ordin?', '531 204 + 246 753', ['531 204 + 246 758', '581 204 + 246 753'], 'Verifică fiecare coloană: suma cifrelor trebuie să fie cel mult nouă.'),
    e('Proba scăderii 659 874 − 413 052 = 246 822 este…', 'Șase sute cincizeci și nouă de mii opt sute șaptezeci și patru minus patru sute treisprezece mii cincizeci și doi egal două sute patruzeci și șase de mii opt sute douăzeci și doi. Care adunare este proba?', '246 822 + 413 052', ['659 874 + 413 052', '246 822 + 659 874'], 'Diferența plus scăzătorul trebuie să dea descăzutul.'),
    // de gândire
    e('? + 242 030 = 685 270', 'Ce număr adunat cu două sute patruzeci și două de mii treizeci dă șase sute optzeci și cinci de mii două sute șaptezeci?', '443 240', ['927 300', '443 340'], 'Termenul necunoscut se află scăzând din sumă termenul cunoscut.'),
    e('897 650 − ? = 563 420', 'Din opt sute nouăzeci și șapte de mii șase sute cincizeci scădem un număr și obținem cinci sute șaizeci și trei de mii patru sute douăzeci. Ce număr am scăzut?', '334 230', ['334 330', '1 461 070'], 'Scăzătorul necunoscut se află scăzând diferența din descăzut.'),
    e('🎪 La un festival au venit sâmbătă 132 410 oameni, duminică cu 22 300 mai puțini. Câți în cele două zile?', 'La un festival au venit sâmbătă o sută treizeci și două de mii patru sute zece oameni, iar duminică cu douăzeci și două de mii trei sute mai puțini. Câți oameni au venit în cele două zile?', '242 520', ['110 110', '154 710'], 'Află întâi câți oameni au venit duminică, apoi adună oamenii din cele două zile.'),
    e('Suma a două numere este 999 999. Unul este 456 789. Celălalt este…', 'Suma a două numere este nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă. Unul dintre ele este patru sute cincizeci și șase de mii șapte sute optzeci și nouă. Care este celălalt?', '543 210', ['543 200', '1 456 788'], 'Scade din sumă termenul cunoscut. Fiecare cifră se scade din nouă.'),
  ];
}

// Matematică, clasa a III-a (varianta Completă): Adunarea și scăderea până la 10 000, fără trecere peste ordin: ordinele
// (mii, sute, zeci, unități), termenii (termen, sumă; descăzut, scăzător, diferență), cum recunoaștem „fără trecere”,
// calculul în minte pe ordine și cu mii, sute sau zeci întregi, scrierea în coloană cu patru coloane (și cu zerouri),
// capcanele (așezarea greșită, zerourile din față și cele din mijloc), proba adunării și a scăderii, estimarea la mii,
// o problemă rezolvată pe două căi și „cu … mai puțin”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-fara-10000-complet', baza: 'cl3-adunare-scadere-fara-10000', titlu: 'Adunăm și scădem până la 10 000, fără trecere', icon: '➕', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-fara-trecere-10000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// calculul în coloană, cu mii (M), sute (S), zeci (Z) și unități (U); zerourile din fața numărului nu se scriu
// r = cifrele rezultatului ({ u, z, s, m }); lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['m', 's', 'z', 'u'];
const X = { m: 100, s: 160, z: 220, u: 280 };
const CUL = { m: '#86efac', s: '#f9a8d4', z: '#93c5fd', u: '#fde68a' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 50, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(4, ' '); return { m: c[0], s: c[1], z: c[2], u: c[3] }; };
const coloana = (a, b, semn, { r = {}, lum = '', rTai = [] } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 24, c: CUL[p], x: X[p], y: 30 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 100, { lumina: lum === p })),
    cif('semn', semn, 45, 160),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 290, h: 6, x: 180, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a', tai: rTai.includes(p) })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 475, y: 80 + i * 60 }));
// numele termenilor, sub o operație scrisă pe un rând
const termeni = (y, nume) => nume.map(([w, x, bg]) => ({ k: `t${w}${y}`, w, box: true, bg, m: 18, x, y }));
const OP = (k, w, y) => ({ k, w, m: 44, x: 312, y });
// ordinele unui număr de patru cifre, pe cartonașe colorate
const ORDINE = [['m', '3 mii', 160], ['s', '2 sute', 280], ['z', '4 zeci', 400], ['u', '5 unități', 520]].map(([p, w, x]) => ({ k: `o${p}`, w, box: true, bg: CUL[p], m: 22, x, y: 210 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere de patru cifre, fără trecere peste ordin. Calculăm în minte și în coloană, apoi verificăm.' },
  { c: 'C', poza: 'gandeste', t: 'Până acum am adunat numere până la o mie. Ce se schimbă la numerele mai mari?' },
  { c: 'B', poza: 'arata', t: 'Apare o coloană nouă, a miilor. Trei mii două sute patruzeci și cinci are trei mii, două sute, patru zeci și cinci unități. Fiecare cifră stă în ordinul ei.', s: { obiecte: [{ k: 'nr', w: '3245', m: 70, x: 312, y: 90 }, ...ORDINE], creta: ['3245 = 3000 + 200 + 40 + 5'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Numele numerelor rămân aceleași. La adunare avem termenii și suma. La scădere avem descăzutul, din care scădem, scăzătorul, pe care îl scădem, și diferența, adică rezultatul.', s: { obiecte: [OP('op1', '2300 + 1500 = 3800', 70), ...termeni(130, [['termen', 175, '#bfdbfe'], ['termen', 330, '#bfdbfe'], ['suma', 470, '#bbf7d0']]), OP('op2', '5800 − 2300 = 3500', 230), ...termeni(290, [['descăzut', 175, '#fde68a'], ['scăzător', 330, '#fbcfe8'], ['diferența', 470, '#bbf7d0']])], creta: [] } },
  { c: 'B', q: { text: 'În 5800 − 2300 = 3500, cum se numește 5800?', rostit: 'În scăderea cinci mii opt sute minus două mii trei sute egal trei mii cinci sute, cum se numește cinci mii opt sute?', var: ['descăzutul', 'scăzătorul', 'diferența'], corect: 'descăzutul', bine: 'Corect! Cinci mii opt sute este numărul din care scădem, adică descăzutul.', rau: 'Numărul din care scădem, primul, se numește descăzut. Scăzătorul este cel pe care îl scădem.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce înseamnă fără trecere peste ordin? La adunare, fiecare coloană dă cel mult nouă. La scădere, în fiecare coloană cifra de sus e cel puțin cât cea de jos. Atunci nu mutăm și nu desfacem nimic.', s: { obiecte: [], creta: ['2314 + 4523 = 6837', 'U: 4 + 3 = 7   Z: 1 + 2 = 3', 'S: 3 + 5 = 8   M: 2 + 4 = 6'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care adunare se face fără trecere peste ordin?', var: ['4352 + 3416', '4352 + 3458', '4352 + 3906'], corect: '4352 + 3416', bine: 'Bravo! Doi plus șase, cinci plus unu, trei plus patru, patru plus trei: toate coloanele dau cel mult nouă.', rau: 'Verifică fiecare coloană. La a doua, doi plus opt fac zece. La a treia, trei plus nouă fac doisprezece. Doar prima nu trece de nouă.' }, s: { creta: ['4352 + 3416', '4352 + 3458', '4352 + 3906'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'În minte, adunăm pe ordine. Trei mii două sute patruzeci și cinci plus o mie patru sute treizeci și doi. Miile cu miile, sutele cu sutele, apoi zecile și unitățile. Rezultatul este patru mii șase sute șaptezeci și șapte.', s: { creta: ['3245 + 1432 = ?', 'M: 3000 + 1000 = 4000', 'S: 200 + 400 = 600', 'Z: 40 + 30 = 70   U: 5 + 2 = 7', '!3245 + 1432 = 4677'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Când adunăm sau scădem sute ori zeci întregi, se schimbă doar acele ordine. Șase mii șapte sute patruzeci minus trei sute douăzeci. Șapte sute minus trei sute fac patru sute, patru zeci minus două zeci fac două zeci. Rezultatul este șase mii patru sute douăzeci.', s: { creta: ['6740 − 320 = ?', 'S: 7 − 3 = 4   Z: 4 − 2 = 2', '!6740 − 320 = 6420'], cretaY: 120 } },
  { c: 'B', q: { text: '5230 + 140 = ?', rostit: 'Cinci mii două sute treizeci plus o sută patruzeci. Cât fac?', var: [5370, 6630, 5270], corect: 5370, bine: 'Bravo! Miile rămân cinci, sutele devin trei, zecile devin șapte: cinci mii trei sute șaptezeci.', rau: 'O sută patruzeci are o sută și patru zeci. Sutele: două plus una fac trei. Zecile: trei plus patru fac șapte. Cinci mii trei sute șaptezeci.' }, s: { creta: ['5230 + 140 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'În coloană scriem miile sub mii, sutele sub sute, zecile sub zeci și unitățile sub unități. Patru mii cincizeci și șase plus două mii nouă sute trei. Zerourile se adună ca orice cifră.', s: { obiecte: coloana(4056, 2903, '+'), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Unități: șase plus trei, nouă. Zeci: cinci plus zero, cinci. Sute: zero plus nouă, nouă. Mii: patru plus doi, șase. Suma este șase mii nouă sute cincizeci și nouă.', s: { obiecte: [...coloana(4056, 2903, '+', { r: { u: 9, z: 5, s: 9, m: 6 } }), ...pasi(['U: 6 + 3 = 9', 'Z: 5 + 0 = 5', 'S: 0 + 9 = 9', 'M: 4 + 2 = 6'])], creta: ['!4056 + 2903 = 6959'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Scăderea se face la fel, de la unități spre mii. Șapte mii opt sute șaizeci și nouă minus patru mii trei sute douăzeci și cinci. Nouă minus cinci, patru. Șase minus doi, patru. Opt minus trei, cinci. Șapte minus patru, trei.', s: { obiecte: [...coloana(7869, 4325, '−', { r: { u: 4, z: 4, s: 5, m: 3 } }), ...pasi(['U: 9 − 5 = 4', 'Z: 6 − 2 = 4', 'S: 8 − 3 = 5', 'M: 7 − 4 = 3'])], creta: ['!7869 − 4325 = 3544'], cretaY: 300 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună: cinci mii trei sute șaptezeci și doi plus două mii patru sute cincisprezece. Tu spui, eu scriu. Cu ce începi?', s: { obiecte: coloana(5372, 2415, '+', { lum: 'u' }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cu unitățile: doi plus cinci fac șapte. Apoi zecile: șapte plus unu fac opt.', s: { obiecte: coloana(5372, 2415, '+', { r: { u: 7, z: 8 }, lum: 's' }) } },
  { c: 'B', q: { text: '5372 + 2415 = ?', rostit: 'Mai rămân sutele, trei plus patru, și miile, cinci plus doi. Care este suma?', var: [7787, 7887, 7777], corect: 7787, bine: 'Bravo! Șapte mii șapte sute optzeci și șapte.', rau: 'Trei plus patru fac șapte sute, cinci plus doi fac șapte mii. Cu cele opt zeci și șapte unități: șapte mii șapte sute optzeci și șapte.' }, s: { obiecte: coloana(5372, 2415, '+', { r: { u: 7, z: 8, s: 7, m: 7 } }) } },
  { c: 'B', poza: 'arata', t: 'Acum o scădere pe care o faci {singur}: opt mii patru sute șaptezeci și cinci minus opt mii o sută treizeci și doi.', s: { obiecte: coloana(8475, 8132, '−') } },
  { c: 'C', poza: 'gandeste', t: 'Cinci minus doi, trei. Șapte minus trei, patru. Patru minus unu, trei. Opt minus opt, zero. Scriu zero, trei, patru, trei!', s: { obiecte: coloana(8475, 8132, '−', { r: { u: 3, z: 4, s: 3, m: 0 } }) } },
  { c: 'B', poza: 'arata', t: 'Calculul e bun, dar zeroul din fața numărului nu se scrie. Nu avem nicio mie. Diferența este trei sute patruzeci și trei, un număr de trei cifre.', s: { obiecte: coloana(8475, 8132, '−', { r: { u: 3, z: 4, s: 3, m: 0 }, rTai: ['m'] }), creta: ['!8475 − 8132 = 343'], cretaY: 300 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Chiar și fără trecere peste ordin, se pot strecura greșeli. Hai să vedem două capcane, apoi cum ne verificăm calculele.', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Prima capcană: 2105 + 63 = ?', rostit: 'Prima capcană: așezarea. Două mii o sută cinci plus șaizeci și trei. Unitățile stau sub unități! Cât fac?', var: [2168, 8405, 2735], corect: 2168, bine: 'Corect! Șaizeci și trei are doar zeci și unități, deci îl scriem sub zeci și unități. Cinci plus trei, opt; zero plus șase, șase.', rau: 'Dacă scriem șaizeci și trei sub mii sau sub sute, adunăm alt număr. Unitățile stau sub unități: rezultatul este două mii o sută șaizeci și opt.' }, s: { obiecte: coloana(2105, 63, '+'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zerourile din mijloc. Zeroul din fața numărului nu se scrie, dar cel din mijloc rămâne. Șase mii patruzeci și cinci minus două mii treizeci fac patru mii cincisprezece, nu patru sute cincisprezece.', s: { obiecte: coloana(6045, 2030, '−', { r: { u: 5, z: 1, s: 0, m: 4 } }), creta: ['!6045 − 2030 = 4015'], cretaY: 300 } },
  { c: 'B', q: { text: '9507 − 4302 = ?', rostit: 'Nouă mii cinci sute șapte minus patru mii trei sute doi. Atenție la zerouri! Cât fac?', var: [5205, 525, 5250], corect: 5205, bine: 'Bravo! Șapte minus doi, cinci. Zero minus zero, zero. Cinci minus trei, doi. Nouă minus patru, cinci. Cinci mii două sute cinci.', rau: 'La zeci, zero minus zero dă zero, și acest zero se scrie, pentru că stă în mijloc. Rezultatul este cinci mii două sute cinci.' }, s: { obiecte: [], creta: ['9507 − 4302 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ca să fim siguri, facem proba. Proba adunării se face prin scădere: suma minus un termen dă celălalt termen. Proba scăderii se face prin adunare: diferența plus scăzătorul dă descăzutul.', s: { creta: ['4056 + 2903 = 6959', 'proba: 6959 − 2903 = 4056 ✔', '7869 − 4325 = 3544', 'proba: 3544 + 4325 = 7869 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'Proba adunării: 6959 − 4056 = ?', rostit: 'Facem proba adunării cu celălalt termen. Șase mii nouă sute cincizeci și nouă minus patru mii cincizeci și șase. Ce trebuie să obținem?', var: [2903, 2093, 3903], corect: 2903, bine: 'Corect! Obținem celălalt termen, două mii nouă sute trei. Adunarea a fost bună.', rau: 'Suma minus un termen dă celălalt termen. Trebuie să obținem două mii nouă sute trei.' }, s: { creta: ['4056 + 2903 = 6959', 'proba: 6959 − 4056 = ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'O verificare rapidă este estimarea. Rotunjim fiecare număr la mii. Dan a scris că trei mii două sute zece plus patru mii cinci sute douăzeci fac trei mii șapte sute treizeci. Dar trei mii plus cinci mii fac opt mii. Rezultatul lui e mult prea mic: corect este șapte mii șapte sute treizeci.', s: { creta: ['3210 + 4520 = 3730 ?', 'estimăm: 3000 + 5000 = 8000', '!corect: 3210 + 4520 = 7730'], cretaY: 120 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la fermă. Un fermier avea șase mii opt sute șaptezeci de răsaduri. A plantat două mii trei sute patruzeci de răsaduri de roșii și o mie cinci sute douăzeci de răsaduri de ardei. Câte răsaduri i-au rămas?', s: { obiecte: [{ k: 'r', e: '🍅', l: '2340', m: 80, x: 200, y: 100 }, { k: 'a', e: '🫑', l: '1520', m: 80, x: 424, y: 100 }], creta: ['avea: 6870 de răsaduri', 'a plantat: 2340 și 1520', 'au rămas: ?'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu câte răsaduri a plantat în total: două mii trei sute patruzeci plus o mie cinci sute douăzeci fac trei mii opt sute șaizeci.', s: { creta: ['avea: 6870 de răsaduri', 'a plantat: 2340 + 1520 = 3860', 'au rămas: ?'] } },
  { c: 'B', q: { text: '6870 − 3860 = ?', rostit: 'Acum scădem din ce avea ce a plantat. Șase mii opt sute șaptezeci minus trei mii opt sute șaizeci. Cât fac?', var: [3010, 3110, 310], corect: 3010, bine: 'Bravo! I-au rămas trei mii zece răsaduri. Zeroul din mijloc se scrie.', rau: 'Zero minus zero, zero. Șapte minus șase, unu. Opt minus opt, zero. Șase minus trei, trei. Trei mii zece răsaduri.' }, s: { creta: ['a plantat: 3860', 'au rămas: 6870 − 3860 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Problema se poate rezolva și pe altă cale. Scădem pe rând: întâi roșiile, apoi ardeii. Obținem tot trei mii zece. Când două căi dau același rezultat, suntem și mai siguri.', s: { obiecte: [], creta: ['calea 1: 6870 − 3860 = 3010', 'calea 2: 6870 − 2340 = 4530', '4530 − 1520 = 3010 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'În probleme apare des cu atât mai puțin. Un muzeu a avut sâmbătă trei mii șase sute șaptezeci și cinci de vizitatori, iar duminică cu o mie două sute patruzeci mai puțini. Câți vizitatori au fost duminică?', s: { obiecte: [{ k: 'muzeu', e: '🏛️', m: 100, x: 312, y: 100 }], creta: ['sâmbătă: 3675', 'duminică: cu 1240 mai puțini'], cretaY: 240 } },
  { c: 'C', poza: 'bucuros', t: 'Cu mai puțini înseamnă că scad! Trei mii șase sute șaptezeci și cinci minus o mie două sute patruzeci fac două mii patru sute treizeci și cinci de vizitatori.', s: { creta: ['sâmbătă: 3675', '!duminică: 3675 − 1240 = 2435'], cretaY: 240 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem fără trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Până la 10 000, fără trecere', randuri: ['Termenii dau suma. Din descăzut luăm scăzătorul și obținem diferența.', 'Fără trecere: fiecare coloană dă cel mult 9 și nu desfacem nimic.', 'Scriem unitățile sub unități și calculăm de la unități spre mii.', 'Zeroul din față nu se scrie, cel din mijloc rămâne: 9507 − 4302 = 5205.', 'Proba: 3544 + 4325 = 7869. Estimarea ne arată dacă rezultatul e potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scrie cifrele pe coloane și calculează pe rând: unități, zeci, sute, mii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6000 + 3000 = ?', 'Șase mii plus trei mii. Cât fac?', 9000, [900, 3000], 'Gândește-te la șase plus trei, doar că numeri mii.'),
    b('8500 − 300 = ?', 'Opt mii cinci sute minus trei sute. Cât fac?', 8200, [5500, 8000], 'Se schimbă doar sutele: cinci sute minus trei sute.'),
    b('3142 + 2615 = ?', 'Trei mii o sută patruzeci și doi plus două mii șase sute cincisprezece. Cât fac?', 5757, [5747, 5857]),
    // mediu
    e('7958 − 3427 = ?', 'Șapte mii nouă sute cincizeci și opt minus trei mii patru sute douăzeci și șapte. Cât fac?', 4531, [4521, 4631]),
    e('4062 + 105 = ?', 'Patru mii șaizeci și doi plus o sută cinci. Cât fac?', 4167, [5112, 4177], 'O sută cinci are o sută și cinci unități. Scrie unitățile sub unități.'),
    e('9876 − 9542 = ?', 'Nouă mii opt sute șaptezeci și șase minus nouă mii cinci sute patruzeci și doi. Cât fac?', 334, [1334, 344], 'La mii obții zero, iar zeroul din față nu se scrie.'),
    // de gândire
    e('? + 2310 = 5786', 'Ce număr adunat cu două mii trei sute zece dă cinci mii șapte sute optzeci și șase?', 3476, [8096, 3466], 'Termenul necunoscut se află scăzând din sumă termenul cunoscut.'),
    e('🎮 Ana are 1210 puncte, Dan cu 2350 mai multe. Câte au împreună?', 'Ana are o mie două sute zece puncte, iar Dan are cu două mii trei sute cincizeci mai multe. Câte puncte au împreună?', 4770, [3560, 4660], 'Află întâi câte puncte are Dan, apoi adună punctele amândurora.'),
  ];
}

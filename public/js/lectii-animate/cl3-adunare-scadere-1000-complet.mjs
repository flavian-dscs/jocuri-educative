// Matematică, clasa a III-a (varianta Completă): Adunarea și scăderea în concentrul 0 – 1000, fără și cu trecere peste ordin:
// termenii (termen, sumă; descăzut, scăzător, diferență), ce înseamnă „fără trecere” și „cu trecere”, calculul în minte
// (pe ordine, completăm la sută, rotunjim și corectăm), adunarea în coloană cu două treceri, scăderea cu desfacerea unei zeci
// și cu zerouri în descăzut, capcanele (cifra mică din cea mare, așezarea greșită, mutatul uitat), proba adunării și a scăderii,
// estimarea, adunarea a trei numere prin grupare și o problemă cu două operații. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-1000-complet', baza: 'cl3-adunare-scadere-1000', titlu: 'Adunăm și scădem până la 1000: trucuri și coloană', icon: '🔁', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-0-1000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U); zerourile din fața numărului nu se scriu
// sus = cifrele mici scrise deasupra (ce mutăm sau ce rămâne după ce desfacem); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['s', 'z', 'u'];
const X = { s: 120, z: 180, u: 240 };
const CUL = { s: '#f9a8d4', z: '#93c5fd', u: '#fde68a' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(3, ' '); return { s: c[0], z: c[1], u: c[2] }; };
const coloana = (a, b, semn, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 24, c: CUL[p], x: X[p], y: 24 })),
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', semn, 65, 160),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 455, y: 80 + i * 60 }));
// numele termenilor, sub o operație scrisă pe un rând
const termeni = (y, nume) => nume.map(([w, x, bg]) => ({ k: `t${w}${y}`, w, box: true, bg, m: 18, x, y }));
const OP = (k, w, y) => ({ k, w, m: 44, x: 312, y });

// 700 − 264 = 436: desfacem o sută, apoi o zece
const Z2 = { sus: { s: 6, z: 9, u: 10 }, tai: ['s', 'z', 'u'] };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere până la o mie, pe larg. Calculăm în minte și în coloană, apoi verificăm cu proba și cu estimarea.' },
  { c: 'C', poza: 'gandeste', t: 'Am mai adunat numere de trei cifre. Ce lucruri noi învățăm azi?' },
  { c: 'B', poza: 'arata', t: 'Întâi, numele exacte. La adunare, numerele adunate se numesc termeni, iar rezultatul se numește sumă. La scădere avem descăzutul, din care scădem, scăzătorul, pe care îl scădem, și diferența, adică rezultatul.', s: { obiecte: [OP('op1', '356 + 200 = 556', 70), ...termeni(130, [['termen', 185, '#bfdbfe'], ['termen', 330, '#bfdbfe'], ['suma', 465, '#bbf7d0']]), OP('op2', '845 − 320 = 525', 230), ...termeni(290, [['descăzut', 185, '#fde68a'], ['scăzător', 330, '#fbcfe8'], ['diferența', 465, '#bbf7d0']])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Adunăm fără trecere peste ordin când fiecare coloană dă cel mult nouă. Adunăm cu trecere când o coloană trece de nouă. La trei sute patruzeci și opt plus o sută douăzeci și cinci, opt plus cinci fac treisprezece: aici trecem peste ordin.', s: { obiecte: [], creta: ['fără trecere: 342 + 125 = 467', 'cu trecere: 348 + 125 = 473', '8 + 5 = 13 → mutăm o zece'], cretaY: 110 } },
  { c: 'B', q: { text: 'La care adunare trecem peste ordin?', var: ['254 + 138', '254 + 135', '254 + 103'], corect: '254 + 138', bine: 'Bravo! Patru plus opt fac doisprezece, mai mult de nouă. Scriem doi și mutăm o zece.', rau: 'Verifică fiecare coloană. La două sute cincizeci și patru plus o sută treizeci și opt, patru plus opt fac doisprezece: trecem peste ordin.' }, s: { creta: ['254 + 138', '254 + 135', '254 + 103'], cretaY: 120 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul truc de calcul în minte: adunăm pe ordine. Două sute treizeci și patru plus o sută cincizeci și doi. Sutele cu sutele, zecile cu zecile, unitățile cu unitățile. Rezultatul este trei sute optzeci și șase.', s: { creta: ['234 + 152 = ?', 'S: 200 + 100 = 300', 'Z: 30 + 50 = 80', 'U: 4 + 2 = 6', '!234 + 152 = 386'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: completăm până la o sută întreagă. Trei sute șaizeci plus două sute optzeci. Luăm patruzeci și ajungem la patru sute. Ne-au mai rămas două sute patruzeci, deci rezultatul este șase sute patruzeci.', s: { creta: ['360 + 280 = ?', '360 + 40 = 400', '400 + 240 = 640'], cretaY: 120 } },
  { c: 'B', q: { text: '590 + 230 = ?', rostit: 'Cinci sute nouăzeci plus două sute treizeci. Completează întâi până la șase sute. Cât fac?', var: [820, 720, 810], corect: 820, bine: 'Corect! Cinci sute nouăzeci plus zece fac șase sute. Mai rămân două sute douăzeci: opt sute douăzeci.', rau: 'Din două sute treizeci luăm zece și completăm la șase sute. Mai rămân două sute douăzeci, deci opt sute douăzeci.' }, s: { creta: ['590 + 230 = ?', '590 + 10 = 600'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Al treilea truc: rotunjim și corectăm. Șase sute treizeci și patru minus o sută nouăzeci și șapte. Scădem două sute și obținem patru sute treizeci și patru. Am scăzut cu trei prea mult, așa că le adăugăm înapoi: patru sute treizeci și șapte.', s: { creta: ['634 − 197 = ?', '634 − 200 = 434', '!434 + 3 = 437'], cretaY: 120 } },
  { c: 'B', q: { text: '512 − 99 = ?', rostit: 'Cinci sute doisprezece minus nouăzeci și nouă. Scădem o sută, apoi corectăm. Cât fac?', var: [413, 411, 423], corect: 413, bine: 'Bravo! Cinci sute doisprezece minus o sută fac patru sute doisprezece. Am luat cu unu mai mult, deci adăugăm unu: patru sute treisprezece.', rau: 'Scădem o sută: patru sute doisprezece. Dar trebuia să scădem doar nouăzeci și nouă, cu unu mai puțin. Adăugăm unu: patru sute treisprezece.' }, s: { creta: ['512 − 99 = ?', '512 − 100 = 412'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Când numerele sunt încâlcite, lucrăm în coloană. Trei sute optzeci și șase plus patru sute cincizeci și șapte. Unități: șase plus șapte fac treisprezece. Scriem trei și mutăm o zece în coloana zecilor.', s: { obiecte: [...coloana(386, 457, '+', { sus: { z: 1 }, r: { u: 3 }, lum: 'u' }), ...pasi(['U: 6 + 7 = 13'])], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Zeci: unu mutat, plus opt, plus cinci fac paisprezece. Scriem patru și mutăm o sută. Sute: unu plus trei plus patru fac opt. Suma este opt sute patruzeci și trei.', s: { obiecte: [...coloana(386, 457, '+', { sus: { z: 1, s: 1 }, r: { u: 3, z: 4, s: 8 } }), ...pasi(['U: 6 + 7 = 13', 'Z: 1 + 8 + 5 = 14', 'S: 1 + 3 + 4 = 8'])], creta: ['!386 + 457 = 843'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum o scădere cu trecere: șase sute patruzeci și doi minus trei sute optsprezece. La unități, din doi nu putem lua opt. Desfacem o zece: zecile rămân trei, iar unitățile devin doisprezece. Doisprezece minus opt fac patru.', s: { obiecte: [...coloana(642, 318, '−', { sus: { z: 3, u: 12 }, tai: ['z', 'u'], r: { u: 4 }, lum: 'u' }), ...pasi(['Desfacem 1 zece', 'U: 12 − 8 = 4'])], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'La zeci: trei minus unu fac doi. La sute: șase minus trei fac trei. Diferența este trei sute douăzeci și patru.', s: { obiecte: [...coloana(642, 318, '−', { sus: { z: 3, u: 12 }, tai: ['z', 'u'], r: { u: 4, z: 2, s: 3 } }), ...pasi(['Desfacem 1 zece', 'U: 12 − 8 = 4', 'Z: 3 − 1 = 2', 'S: 6 − 3 = 3'])], creta: ['!642 − 318 = 324'], cretaY: 300 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Cel mai greu caz: zerouri în descăzut. Șapte sute minus două sute șaizeci și patru. Tu spui, eu scriu. Ce facem la unități?', s: { obiecte: coloana(700, 264, '−', { lum: 'u' }), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Din zero nu pot lua patru, iar la zeci e tot zero. Atunci desfac o sută: rămân șase sute, iar zecile devin zece. Din zece zeci desfac una: rămân nouă, iar unitățile devin zece.', s: { obiecte: [...coloana(700, 264, '−', Z2), ...pasi(['7 sute → 6 sute', '0 zeci → 10 zeci', '10 zeci → 9 zeci', '0 unități → 10'])] } },
  { c: 'B', q: { text: '700 − 264 = ?', rostit: 'Acum scazi: zece minus patru, nouă minus șase, șase minus doi. Ce rezultat obții?', var: [436, 564, 446], corect: 436, bine: 'Bravo! Șase, trei și patru: patru sute treizeci și șase.', rau: 'Zece minus patru fac șase, nouă minus șase fac trei, șase minus doi fac patru. Rezultatul este patru sute treizeci și șase.' }, s: { obiecte: coloana(700, 264, '−', { ...Z2, r: { u: 6, z: 3, s: 4 } }) } },
  { c: 'B', poza: 'arata', t: 'Acum lucrezi {singur}: patru sute cincizeci și opt plus trei sute șaptezeci și șase.', s: { obiecte: coloana(458, 376, '+') } },
  { c: 'C', poza: 'gandeste', t: 'Opt plus șase fac paisprezece: scriu patru și mut unu. Cinci plus șapte fac doisprezece: scriu doi. Patru plus trei fac șapte. Șapte sute douăzeci și patru!', s: { obiecte: coloana(458, 376, '+', { sus: { z: 1 }, r: { u: 4, z: 2, s: 7 } }) } },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai mutat unu, dar ai uitat să-l aduni. La zeci: unu plus cinci plus șapte fac treisprezece. Scriem trei și mutăm unu la sute. Acolo, unu plus patru plus trei fac opt. Corect este opt sute treizeci și patru.', s: { obiecte: coloana(458, 376, '+', { sus: { z: 1, s: 1 }, r: { u: 4, z: 3, s: 8 } }), creta: ['!458 + 376 = 834'], cretaY: 300 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scădem cifra mică din cea mare, oricare ar fi sus. La cinci sute douăzeci și trei minus o sută optzeci și șapte, unii scriu șapte minus trei. Greșit! Sus este trei, deci desfacem o zece.', s: { obiecte: coloana(523, 187, '−', { lum: 'u' }), creta: ['greșit: 464', '!corect: 336'], cretaY: 300 } },
  { c: 'B', q: { text: 'A doua capcană: 607 + 85 = ?', rostit: 'A doua capcană: așezarea. Șase sute șapte plus optzeci și cinci. Atenție, unitățile stau sub unități! Cât fac?', var: [692, 1457, 682], corect: 692, bine: 'Corect! Optzeci și cinci are doar zeci și unități, deci începe mai la dreapta. Șapte plus cinci, doisprezece; zero plus opt plus unu, nouă; la sute, șase.', rau: 'Optzeci și cinci nu are sute, deci nu îl scriem sub sute. Unitățile stau sub unități. Rezultatul este șase sute nouăzeci și doi.' }, s: { obiecte: coloana(607, 85, '+'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cum știm că nu am greșit? Facem proba. Proba adunării se face prin scădere: suma minus un termen dă celălalt termen. Proba scăderii se face prin adunare: diferența plus scăzătorul dă descăzutul.', s: { obiecte: [], creta: ['386 + 457 = 843', 'proba: 843 − 457 = 386 ✔', '642 − 318 = 324', 'proba: 324 + 318 = 642 ✔'], cretaY: 100 } },
  { c: 'B', q: { text: 'Proba pentru 700 − 264 = 436: 436 + 264 = ?', rostit: 'Facem proba pentru șapte sute minus două sute șaizeci și patru. Patru sute treizeci și șase plus două sute șaizeci și patru. Ce trebuie să obținem?', var: [700, 600, 690], corect: 700, bine: 'Bravo! Obținem descăzutul, șapte sute. Scăderea a fost corectă.', rau: 'Diferența plus scăzătorul dă descăzutul. Trebuie să obținem șapte sute.' }, s: { creta: ['700 − 264 = 436', 'proba: 436 + 264 = ?'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'O verificare rapidă este estimarea. Rotunjim numerele la zeci și calculăm în minte. Trei sute nouăzeci plus patru sute șaizeci fac opt sute cincizeci. Suma noastră, opt sute patruzeci și trei, este foarte aproape.', s: { obiecte: [], creta: ['386 + 457 = 843', 'estimăm: 390 + 460 = 850', '850 e aproape de 843 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ion a scris: 298 + 405 = 603. Estimează. Are dreptate?', rostit: 'Ion a scris că două sute nouăzeci și opt plus patru sute cinci fac șase sute trei. Estimează la sute. Are dreptate?', var: ['nu, e prea mic', 'da, e corect'], corect: 'nu, e prea mic', bine: 'Bravo! Trei sute plus patru sute fac șapte sute, deci șase sute trei e prea puțin. Suma corectă este șapte sute trei.', rau: 'Estimăm: trei sute plus patru sute fac șapte sute. Rezultatul lui Ion e prea mic. Suma corectă este șapte sute trei.' }, s: { creta: ['298 + 405 = 603 ?', 'estimăm: 300 + 400 = ?'], cretaY: 140 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă cu două operații. Clasa a strâns hârtie pentru reciclare. În prima săptămână a strâns patru sute optzeci și cinci de kilograme, iar în a doua, cu o sută douăzeci și opt de kilograme mai puțin.', s: { obiecte: [{ k: 'hartie', e: '♻️', m: 100, x: 312, y: 100 }], creta: ['săptămâna 1: 485 kg', 'săptămâna 2: cu 128 kg mai puțin', 'în total: ?'], cretaY: 220 } },
  { c: 'B', q: { text: '485 − 128 = ?', rostit: 'Întâi aflăm cât a strâns în a doua săptămână. Patru sute optzeci și cinci minus o sută douăzeci și opt. Cât fac?', var: [357, 367, 613], corect: 357, bine: 'Corect! Cu mai puțin înseamnă scădere: trei sute cincizeci și șapte de kilograme.', rau: 'La unități, din cinci nu putem lua opt, desfacem o zece: cincisprezece minus opt fac șapte. Apoi șapte minus doi, cinci, și patru minus unu, trei. Trei sute cincizeci și șapte.' }, s: { creta: ['săptămâna 1: 485 kg', 'săptămâna 2: 485 − 128 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '485 + 357 = ?', rostit: 'Acum aflăm cât a strâns în total. Patru sute optzeci și cinci plus trei sute cincizeci și șapte. Cât fac?', var: [842, 832, 742], corect: 842, bine: 'Bravo! În cele două săptămâni, clasa a strâns opt sute patruzeci și două de kilograme de hârtie.', rau: 'Cinci plus șapte fac doisprezece: scriem doi, mutăm unu. Unu plus opt plus cinci fac paisprezece: scriem patru, mutăm unu. Unu plus patru plus trei fac opt. Opt sute patruzeci și doi.' }, s: { creta: ['485 − 128 = 357', 'total: 485 + 357 = ?'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Ultimul truc: când adunăm trei numere, căutăm două care fac o sută întreagă. O sută douăzeci și cinci plus trei sute patruzeci și opt plus șaptezeci și cinci. Adunăm întâi o sută douăzeci și cinci cu șaptezeci și cinci: fac două sute.', s: { obiecte: [], creta: ['125 + 348 + 75 = ?', '125 + 75 = 200', '200 + 348 = 548'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Mai întâi mă uit la numere și aleg calea: în minte sau în coloană. La sfârșit fac proba sau estimez.', s: { creta: ['!125 + 348 + 75 = 548'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem până la o mie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunăm și scădem până la 1000', randuri: ['Termenii dau suma. Din descăzut luăm scăzătorul și obținem diferența.', 'În minte: pe ordine, completăm la sută sau rotunjim și corectăm.', 'În coloană: unitățile sub unități, începem din dreapta.', 'Cu trecere: mutăm unu în stânga sau desfacem din stânga: 700 − 264 = 436.', 'Proba: 436 + 264 = 700. Estimarea ne arată dacă rezultatul e potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Începe cu unitățile. La adunare mută unu când treci de nouă, la scădere desfă din ordinul din stânga când sus e prea puțin.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('263 + 425 = ?', 'Două sute șaizeci și trei plus patru sute douăzeci și cinci. Cât fac?', 688, [678, 698], 'Adună pe ordine: sute cu sute, zeci cu zeci, unități cu unități.'),
    b('754 − 321 = ?', 'Șapte sute cincizeci și patru minus trei sute douăzeci și unu. Cât fac?', 433, [443, 1075], 'Scade pe ordine: sute din sute, zeci din zeci, unități din unități.'),
    b('480 + 350 = ?', 'Patru sute optzeci plus trei sute cincizeci. Cât fac?', 830, [730, 820], 'Completează întâi până la cinci sute, apoi adaugă ce a rămas.'),
    // mediu
    e('567 + 278 = ?', 'Cinci sute șaizeci și șapte plus două sute șaptezeci și opt. Cât fac?', 845, [835, 745]),
    e('803 − 457 = ?', 'Opt sute trei minus patru sute cincizeci și șapte. Cât fac?', 346, [454, 356], 'La zeci e zero: desfă întâi o sută, apoi o zece.'),
    e('Estimează la sute: 412 + 295 ≈ ?', 'Patru sute doisprezece plus două sute nouăzeci și cinci. Rotunjește la sute. Cam cât face?', 700, [600, 800], 'Rotunjește fiecare număr la cea mai apropiată sută, apoi adună.'),
    // de gândire
    e('? − 386 = 457', 'Din ce număr scădem trei sute optzeci și șase ca să obținem patru sute cincizeci și șapte?', 843, [71, 833], 'Descăzutul se află adunând diferența cu scăzătorul.'),
    e('📖 O carte are 640 de pagini. Ana a citit 175 luni și 238 marți. Câte mai are?', 'O carte are șase sute patruzeci de pagini. Ana a citit o sută șaptezeci și cinci de pagini luni și două sute treizeci și opt marți. Câte pagini mai are de citit?', 227, [413, 237], 'Află întâi câte pagini a citit în total, apoi scade din numărul paginilor cărții.'),
  ];
}

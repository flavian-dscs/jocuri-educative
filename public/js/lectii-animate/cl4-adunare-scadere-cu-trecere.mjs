// Matematică, clasa a IV-a: Adunarea și scăderea până la 1 000 000, cu trecere peste ordin: zece dintr-un ordin fac unu în ordinul
// din stânga (și la zecile și sutele de mii), adunarea în coloană cu mai multe treceri, scăderea cu desfacerea unui ordin și peste
// zerouri, proba adunării și a scăderii, o greșeală găsită prin probă, o problemă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-cu-trecere', titlu: 'Adunăm și scădem până la 1 000 000, cu trecere', icon: '🧮', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-cu-trecere'] };
export const CAPITOLE = ['Pornim', 'Adunăm', 'Scădem', 'Proba', 'Regula'];

// calculul în coloană, cu șase coloane: clasa miilor (SM, ZM, UM, albastru) și clasa unităților (S, Z, U, verde)
// sus = cifrele mici scrise deasupra (ce mutăm sau ce rămâne după ce desfacem); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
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
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 20, x: 500, y: 60 + i * 52 }));

// adunarea 274 586 + 159 347 = 433 933
const A1 = { sus: { z: 1, s: 1 }, r: rez(433933, 2) };
const A2 = { sus: { z: 1, s: 1, zm: 1, sm: 1 }, r: rez(433933) };
// scăderea 723 415 − 252 638 = 470 777
const S1 = { sus: { z: 0, u: 15 }, tai: ['z', 'u'] };
const S2 = { sus: { s: 3, z: 10, u: 15 }, tai: ['s', 'z', 'u'] };
const S3 = { sus: { um: 2, s: 13, z: 10, u: 15 }, tai: ['um', 's', 'z', 'u'] };
const S4 = { sus: { sm: 6, zm: 12, um: 2, s: 13, z: 10, u: 15 }, tai: ['sm', 'zm', 'um', 's', 'z', 'u'] };
// scăderea 500 000 − 137 245 = 362 755
const Z1 = { sus: { sm: 4, zm: 10 }, tai: ['sm', 'zm'] };
const Z2 = { sus: { sm: 4, zm: 9, um: 9, s: 9, z: 9, u: 10 }, tai: P };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere până la un milion, cu trecere peste ordin. La sfârșit verificăm totul prin probă.' },
  { c: 'C', poza: 'gandeste', t: 'Cu trecere, adică atunci când o coloană trece de nouă sau când sus avem prea puțin?' },
  { c: 'B', poza: 'arata', t: 'Exact. Regula o știi de la numerele mici: zece dintr-un ordin fac unu în ordinul din stânga. La numerele mari merge la fel: zece mii fac o zece de mii, iar zece zeci de mii fac o sută de mii.', s: { obiecte: [], creta: ['10 unități = 1 zece', '10 sute = 1 mie', '10 mii = 1 zece de mii', '10 zeci de mii = 1 sută de mii'], cretaY: 60 } },
  { c: 'B', q: { text: '70 000 + 50 000 = ?', rostit: 'Șaptezeci de mii plus cincizeci de mii. Cât fac?', var: ['120 000', '12 000', '102 000'], corect: '120 000', bine: 'Bravo! Șapte zeci de mii și cinci zeci de mii fac douăsprezece zeci de mii. Zece dintre ele formează o sută de mii, deci avem o sută douăzeci de mii.', rau: 'Șapte zeci de mii și cinci zeci de mii fac douăsprezece zeci de mii, adică o sută de mii și încă două zeci de mii: o sută douăzeci de mii.' }, s: { creta: ['70 000 + 50 000 = ?'], cretaY: 150 } },

  // Adunăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum o adunare cu mai multe treceri: două sute șaptezeci și patru de mii cinci sute optzeci și șase plus o sută cincizeci și nouă de mii trei sute patruzeci și șapte. Așezăm unitățile sub unități.', s: { obiecte: coloana(274586, 159347, '+', { lum: 'u' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Unități: șase plus șapte fac treisprezece. Scriem trei și mutăm o zece, scrisă mic deasupra zecilor. Zeci: unu plus opt plus patru fac tot treisprezece. Scriem trei și mutăm o sută.', s: { obiecte: [...coloana(274586, 159347, '+', A1), ...pasi(['U: 6 + 7 = 13', 'Z: 1 + 8 + 4 = 13'])] } },
  { c: 'B', q: { text: 'Sute: 1 + 5 + 3 = ?', rostit: 'La sute: unu plus cinci plus trei. Cât fac?', var: [9, 10, 8], corect: 9, bine: 'Corect! Nouă nu trece de nouă, deci scriem nouă și nu mutăm nimic la unitățile de mii.', rau: 'Unu mutat plus cinci fac șase, și încă trei fac nouă. Scriem nouă și nu mutăm nimic.' }, s: { obiecte: [...coloana(274586, 159347, '+', { ...A1, lum: 's' }), ...pasi(['U: 6 + 7 = 13', 'Z: 1 + 8 + 4 = 13'])] } },
  { c: 'B', poza: 'bucuros', t: 'În clasa miilor: patru plus nouă fac treisprezece, scriem trei și mutăm unu. Unu plus șapte plus cinci fac treisprezece, scriem trei și mutăm unu. La sutele de mii: unu plus doi plus unu fac patru.', s: { obiecte: [...coloana(274586, 159347, '+', A2), ...pasi(['S: 1 + 5 + 3 = 9', 'UM: 4 + 9 = 13', 'ZM: 1 + 7 + 5 = 13', 'SM: 1 + 2 + 1 = 4'])], creta: ['!274 586 + 159 347 = 433 933'], cretaY: 290 } },

  // Scădem
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și la scădere? Șapte sute douăzeci și trei de mii patru sute cincisprezece minus două sute cincizeci și două de mii șase sute treizeci și opt. Din cinci nu pot lua opt!', s: { obiecte: coloana(723415, 252638, '−', { lum: 'u' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desfacem o zece din coloana din stânga. Zecea de sus devine zero, iar unitățile devin cincisprezece. Cincisprezece minus opt fac șapte.', s: { obiecte: [...coloana(723415, 252638, '−', { ...S1, r: rez(470777, 1) }), ...pasi(['Desfacem 1 zece', 'U: 15 − 8 = 7'])] } },
  { c: 'B', poza: 'arata', t: 'La zeci, din zero nu putem lua trei. Desfacem o sută: sutele devin trei, iar zecile devin zece. Zece minus trei fac șapte.', s: { obiecte: [...coloana(723415, 252638, '−', { ...S2, r: rez(470777, 2) }), ...pasi(['Desfacem 1 zece', 'U: 15 − 8 = 7', 'Desfacem 1 sută', 'Z: 10 − 3 = 7'])] } },
  { c: 'B', q: { text: 'Sute: 13 − 6 = ?', rostit: 'La sute, din trei nu putem lua șase, deci desfacem o mie. Treisprezece minus șase. Cât fac?', var: [7, 6, 8], corect: 7, bine: 'Bravo! Scriem șapte la sute. La unitățile de mii au rămas două.', rau: 'Din treisprezece luăm trei și ajungem la zece, apoi încă trei: rămân șapte.' }, s: { obiecte: coloana(723415, 252638, '−', { ...S3, r: rez(470777, 2), lum: 's' }) } },
  { c: 'B', poza: 'arata', t: 'La unitățile de mii, doi minus doi fac zero, fără să desfacem nimic. La zecile de mii, din doi nu putem lua cinci, deci desfacem o sută de mii. Doisprezece minus cinci fac șapte, iar la sutele de mii șase minus doi fac patru.', s: { obiecte: coloana(723415, 252638, '−', { ...S4, r: rez(470777) }), creta: ['!723 415 − 252 638 = 470 777'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Cel mai greu caz: cinci sute de mii minus o sută treizeci și șapte de mii două sute patruzeci și cinci. Sus avem numai zerouri, așa că desfacem o sută de mii. Rămân patru, iar zecile de mii devin zece.', s: { obiecte: coloana(500000, 137245, '−', Z1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Mergem mai departe spre dreapta, din ordin în ordin. Fiecare zero de sus devine nouă, pentru că dăm unu ordinului din dreapta. La capăt, unitățile devin zece.', s: { obiecte: [...coloana(500000, 137245, '−', Z2), ...pasi(['SM: 5 → 4', 'zerourile → 9', 'U: 0 → 10'])] } },
  { c: 'B', q: { text: '500 000 − 137 245 = ?', rostit: 'Acum scădem: zece minus cinci, nouă minus patru, nouă minus doi, nouă minus șapte, nouă minus trei, patru minus unu. Ce obținem?', var: ['362 755', '462 755', '363 755'], corect: '362 755', bine: 'Bravo! Trei sute șaizeci și două de mii șapte sute cincizeci și cinci.', rau: 'Cinci, cinci, șapte, apoi doi, șase, trei. Diferența este trei sute șaizeci și două de mii șapte sute cincizeci și cinci.' }, s: { obiecte: coloana(500000, 137245, '−', Z2) } },

  // Proba
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum știm că nu am greșit? Facem proba. Proba scăderii se face prin adunare: diferența plus scăzătorul trebuie să dea descăzutul.', s: { obiecte: [], creta: ['723 415 − 252 638 = 470 777', 'proba: 470 777 + 252 638 = 723 415 ✔'], cretaY: 120 } },
  { c: 'B', q: { text: 'Proba adunării: 433 933 − 159 347 = ?', rostit: 'Proba adunării se face prin scădere: din sumă scădem un termen. Patru sute treizeci și trei de mii nouă sute treizeci și trei minus o sută cincizeci și nouă de mii trei sute patruzeci și șapte. Ce trebuie să obținem?', var: ['274 586', '159 347', '274 686'], corect: '274 586', bine: 'Bravo! Obținem celălalt termen, două sute șaptezeci și patru de mii cinci sute optzeci și șase. Adunarea a fost corectă.', rau: 'Suma minus un termen dă celălalt termen. Trebuie să obținem două sute șaptezeci și patru de mii cinci sute optzeci și șase.' }, s: { creta: ['274 586 + 159 347 = 433 933', 'proba: 433 933 − 159 347 = ?'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Proba prinde greșelile. Mara a calculat șase sute patru mii minus două sute cincizeci și opt de mii și a obținut patru sute patruzeci și șase de mii. La probă i-a ieșit șapte sute patru mii, nu șase sute patru mii. A uitat că a desfăcut o sută de mii!', s: { creta: ['Mara: 604 000 − 258 000 = 446 000 ✘', 'proba: 446 000 + 258 000 = 704 000', '!corect: 604 000 − 258 000 = 346 000'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Acum o problemă. Într-o lună, o gară mare a avut trei sute optzeci și șase de mii șapte sute cincizeci de călători. În luna următoare au fost cu o sută patruzeci și cinci de mii șase sute optzeci mai mulți.', s: { obiecte: [{ k: 'tren', e: '🚆', m: 90, x: 312, y: 90 }], creta: ['prima lună: 386 750', 'a doua lună: cu 145 680 mai mulți'], cretaY: 200 } },
  { c: 'B', q: { text: 'Câți călători au fost în a doua lună?', rostit: 'Câți călători au fost în a doua lună?', var: ['532 430', '241 070', '432 430'], corect: '532 430', bine: 'Bravo! Cu mai mulți înseamnă că adunăm: trei sute optzeci și șase de mii șapte sute cincizeci plus o sută patruzeci și cinci de mii șase sute optzeci fac cinci sute treizeci și două de mii patru sute treizeci.', rau: 'Cu mai mulți înseamnă că adunăm, cu trecere la zeci, la sute, la unitățile de mii și la zecile de mii. Rezultatul este cinci sute treizeci și două de mii patru sute treizeci.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La adunare mut unu în ordinul din stânga, la scădere desfac din ordinul din stânga, iar la sfârșit fac proba.', s: { creta: ['prima lună: 386 750', '!386 750 + 145 680 = 532 430'] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem cu trecere peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cu trecere peste ordin', randuri: ['Zece dintr-un ordin fac unu în ordinul din stânga.', 'La adunare, mutăm unu în coloana următoare.', 'La scădere, desfacem din stânga, chiar și peste zerouri.', 'Proba scăderii: 470 777 + 252 638 = 723 415.', 'Proba adunării: 433 933 − 159 347 = 274 586.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La adunare, mută unu în coloana din stânga când treci de nouă. La scădere, desfă din coloana din stânga când sus e prea puțin.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('80 000 + 60 000 = ?', 'Optzeci de mii plus șaizeci de mii. Cât fac?', '140 000', ['14 000', '130 000'], 'Opt zeci de mii și șase zeci de mii fac paisprezece zeci de mii, adică o sută de mii și încă patruzeci de mii.'),
    e('347 856 + 286 579 = ?', 'Trei sute patruzeci și șapte de mii opt sute cincizeci și șase plus două sute optzeci și șase de mii cinci sute șaptezeci și nouă. Cât fac?', '634 435', ['624 435', '634 335']),
    e('612 304 − 285 167 = ?', 'Șase sute douăsprezece mii trei sute patru minus două sute optzeci și cinci de mii o sută șaizeci și șapte. Cât fac?', '327 137', ['337 137', '327 237']),
    e('700 000 − 254 618 = ?', 'Șapte sute de mii minus două sute cincizeci și patru de mii șase sute optsprezece. Cât fac?', '445 382', ['455 382', '545 382'], 'Sus ai numai zerouri: desfă o sută de mii, iar fiecare zero devine nouă. Unitățile devin zece.'),
    e('582 234 − 296 459 = 285 775. Cum facem proba?', 'Cinci sute optzeci și două de mii două sute treizeci și patru minus două sute nouăzeci și șase de mii patru sute cincizeci și nouă egal două sute optzeci și cinci de mii șapte sute șaptezeci și cinci. Cum facem proba?', '285 775 + 296 459', ['582 234 + 296 459', '285 775 + 582 234'], 'Proba scăderii: diferența plus scăzătorul trebuie să dea descăzutul.'),
    e('💧 Un rezervor avea 450 000 de litri de apă. S-au folosit 186 750. Câți litri au rămas?', 'Un rezervor avea patru sute cincizeci de mii de litri de apă. S-au folosit o sută optzeci și șase de mii șapte sute cincizeci de litri. Câți litri au rămas?', '263 250', ['636 750', '273 250'], 'Au rămas înseamnă că scădem. Desfă din stânga acolo unde sus e zero.'),
  ];
}

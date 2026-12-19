// Matematică, clasa a III-a: Adunarea și scăderea până la 10 000, cu trecere peste ordin (mutăm în coloana următoare; desfacem o zece, o sută, o mie; scăderea din numere cu zerouri; proba; o problemă). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-adunare-scadere-cu-10000', titlu: 'Adunăm și scădem până la 10 000, cu trecere', icon: '🧮', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-adunare-scadere-cu-trecere-10000'] };
export const CAPITOLE = ['Pornim', 'Adunăm', 'Scădem', 'Cu zerouri', 'Regula'];

// calculul în coloană, cu mii (M), sute (S), zeci (Z) și unități (U)
// sus = cifrele mici scrise deasupra (ce mutăm sau ce rămâne după ce desfacem); tai = cifrele de sus tăiate; r = rezultatul; lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const P = ['m', 's', 'z', 'u'];
const X = { m: 100, s: 160, z: 220, u: 280 };
const CUL = { m: '#86efac', s: '#f9a8d4', z: '#93c5fd', u: '#fde68a' };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 50, x, y, ...alt });
const cifre = (n) => { const c = String(n).padStart(4, ' '); return { m: c[0], s: c[1], z: c[2], u: c[3] }; };
const coloana = (a, b, semn, { sus = {}, tai = [], r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    ...P.map((p) => ({ k: `h${p}`, w: p.toUpperCase(), m: 24, c: CUL[p], x: X[p], y: 24 })),
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 28, c: '#fbbf24', x: X[p] + (String(v).length > 1 ? 6 : 0), y: 60 })),
    ...P.map((p) => cif(`a${p}`, A[p], X[p], 100, { tai: tai.includes(p), lumina: lum === p })),
    cif('semn', semn, 45, 160),
    ...P.map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 290, h: 6, x: 180, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => lista.map((w, i) => ({ k: `p${i}`, w, box: true, m: 22, x: 475, y: 80 + i * 60 }));
const S1 = { sus: { z: 2, u: 12 }, tai: ['z', 'u'] }; // 5432: desfacem o zece
const S2 = { sus: { s: 3, z: 12, u: 12 }, tai: ['s', 'z', 'u'] }; // apoi o sută
const S3 = { sus: { m: 4, s: 13, z: 12, u: 12 }, tai: ['m', 's', 'z', 'u'] }; // apoi o mie
const Z1 = { sus: { m: 5, s: 10 }, tai: ['m', 's'] }; // 6000: desfacem o mie
const Z2 = { sus: { m: 5, s: 9, z: 9, u: 10 }, tai: ['m', 's', 'z', 'u'] }; // apoi o sută și o zece

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem numere de patru cifre, chiar și atunci când o coloană trece de zece sau când sus nu avem destul.' },
  { c: 'C', poza: 'gandeste', t: 'Ca la numerele cu trei cifre, doar că acum avem și miile?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Două mii șapte sute șaizeci și opt plus trei mii patru sute cincizeci și șase. La unități: opt plus șase egal paisprezece. Scriem patru și mutăm o zece la zeci.', s: { obiecte: [...coloana(2768, 3456, '+', { sus: { z: 1 }, r: { u: 4 } }), ...pasi(['Unități: 8 + 6 = 14', 'Scriem 4, mutăm 1'])] } },
  { c: 'B', q: { text: '1 + 6 + 5 = ?', rostit: 'La zeci: unu plus șase plus cinci. Cât fac?', var: [12, 11, 13], corect: 12, bine: 'Bravo! Scriem doi la zeci și mutăm o sută la sute.', rau: 'Unu plus șase fac șapte, și încă cinci fac doisprezece. Scriem doi și mutăm unu la sute.' }, s: { obiecte: [...coloana(2768, 3456, '+', { sus: { z: 1 }, r: { u: 4 }, lum: 'z' }), ...pasi(['Unități: 8 + 6 = 14', 'Scriem 4, mutăm 1'])] } },
  { c: 'B', poza: 'arata', t: 'La sute: unu plus șapte plus patru egal doisprezece. Scriem doi și mutăm o mie la mii, pentru că zece sute fac o mie!', s: { obiecte: [...coloana(2768, 3456, '+', { sus: { z: 1, s: 1, m: 1 }, r: { u: 4, z: 2, s: 2 } }), ...pasi(['Unități: 8 + 6 = 14', 'Zeci: 1 + 6 + 5 = 12', 'Sute: 1 + 7 + 4 = 12'])] } },
  { c: 'B', q: { text: '1 + 2 + 3 = ?', rostit: 'La mii: unu plus doi plus trei. Cât fac?', var: [6, 5, 7], corect: 6, bine: 'Corect! Rezultatul este șase mii două sute douăzeci și patru.', rau: 'Nu uita mia mutată: unu plus doi plus trei fac șase. Rezultatul este șase mii două sute douăzeci și patru.' }, s: { obiecte: coloana(2768, 3456, '+', { sus: { z: 1, s: 1, m: 1 }, r: { u: 4, z: 2, s: 2 }, lum: 'm' }) } },
  { c: 'B', poza: 'bucuros', t: 'Am trecut peste ordin de trei ori, dar am lucrat liniștit, coloană cu coloană. Două mii șapte sute șaizeci și opt plus trei mii patru sute cincizeci și șase egal șase mii două sute douăzeci și patru.', s: { obiecte: coloana(2768, 3456, '+', { sus: { z: 1, s: 1, m: 1 }, r: { u: 4, z: 2, s: 2, m: 6 } }), creta: ['!2768 + 3456 = 6224'], cretaY: 300 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și la scădere? Cinci mii patru sute treizeci și doi minus o mie șapte sute șaizeci și opt. Din doi nu pot lua opt!', s: { obiecte: coloana(5432, 1768, '−', { lum: 'u' }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desfacem o zece. Trei zeci devin două, iar unitățile devin doisprezece. Doisprezece minus opt egal patru.', s: { obiecte: [...coloana(5432, 1768, '−', { ...S1, r: { u: 4 } }), ...pasi(['Desfacem 1 zece', 'Unități: 12 − 8 = 4'])] } },
  { c: 'B', poza: 'arata', t: 'La zeci, din doi nu putem lua șase. Desfacem o sută: patru sute devin trei, iar zecile devin doisprezece. Doisprezece minus șase egal șase.', s: { obiecte: [...coloana(5432, 1768, '−', { ...S2, r: { u: 4, z: 6 } }), ...pasi(['Desfacem 1 zece', 'Unități: 12 − 8 = 4', 'Desfacem 1 sută', 'Zeci: 12 − 6 = 6'])] } },
  { c: 'B', q: { text: '13 − 7 = ?', rostit: 'La sute, din trei nu putem lua șapte, așa că desfacem o mie. Treisprezece minus șapte. Cât fac?', var: [6, 5, 4], corect: 6, bine: 'Bravo! Scriem șase la sute.', rau: 'Din treisprezece luăm trei și ajungem la zece, apoi încă patru: rămân șase.' }, s: { obiecte: coloana(5432, 1768, '−', { ...S3, r: { u: 4, z: 6 }, lum: 's' }) } },
  { c: 'B', poza: 'arata', t: 'La mii au rămas patru. Patru minus unu egal trei. Rezultatul este trei mii șase sute șaizeci și patru.', s: { obiecte: coloana(5432, 1768, '−', { ...S3, r: { u: 4, z: 6, s: 6, m: 3 } }), creta: ['!5432 − 1768 = 3664'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Proba prin adunare: trei mii șase sute șaizeci și patru plus o mie șapte sute șaizeci și opt egal cinci mii patru sute treizeci și doi. Corect!', s: { obiecte: [], creta: ['5432 − 1768 = 3664', '!3664 + 1768 = 5432 ✔'], cretaY: 140 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cel mai greu caz: șase mii minus două mii trei sute patruzeci și șapte. Sus avem doar zerouri, așa că desfacem o mie. Rămân cinci mii, iar mia desfăcută devine zece sute.', s: { obiecte: coloana(6000, 2347, '−', Z1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Din cele zece sute desfacem una în zece zeci, deci rămân nouă sute. Apoi din cele zece zeci desfacem una în zece unități, deci rămân nouă zeci.', s: { obiecte: [...coloana(6000, 2347, '−', Z2), ...pasi(['6 mii → 5 mii', '10 sute → 9 sute', '10 zeci → 9 zeci', '0 unități → 10'])] } },
  { c: 'B', q: { text: '6000 − 2347 = ?', rostit: 'Acum scădem: zece minus șapte, nouă minus patru, nouă minus trei, cinci minus doi. Ce rezultat obținem?', var: [3653, 4763, 3663], corect: 3653, bine: 'Bravo! Trei mii șase sute cincizeci și trei.', rau: 'Zece minus șapte fac trei, nouă minus patru fac cinci, nouă minus trei fac șase, cinci minus doi fac trei. Trei mii șase sute cincizeci și trei.' }, s: { obiecte: coloana(6000, 2347, '−', Z2) } },
  { c: 'B', q: { text: '📒 Un magazin avea 3285 de caiete și a primit încă 1947. Câte caiete are acum?', rostit: 'Un magazin avea trei mii două sute optzeci și cinci de caiete și a primit încă o mie nouă sute patruzeci și șapte. Câte caiete are acum?', var: [5232, 4232, 5222], corect: 5232, bine: 'Corect! Trei mii două sute optzeci și cinci plus o mie nouă sute patruzeci și șapte egal cinci mii două sute treizeci și două de caiete.', rau: 'Adunăm cu trecere: cinci plus șapte fac doisprezece, opt plus patru plus unu fac treisprezece, doi plus nouă plus unu fac doisprezece, trei plus unu plus unu fac cinci. Cinci mii două sute treizeci și doi.' }, s: { obiecte: coloana(3285, 1947, '+') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La adunare mut în coloana următoare, iar la scădere desfac din coloana din stânga.', s: { obiecte: coloana(3285, 1947, '+', { sus: { z: 1, s: 1, m: 1 }, r: { u: 2, z: 3, s: 2, m: 5 } }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum trecem peste ordin.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cu trecere peste ordin', randuri: ['La adunare: zece unități fac o zece, zece zeci fac o sută, zece sute fac o mie.', 'La scădere: când sus avem prea puțin, desfacem din coloana din stânga.', 'Dacă acolo e zero, mergem mai departe: 6000 − 2347 = 3653.', 'La sfârșit facem proba.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La adunare, mută unu în coloana următoare când treci de nouă. La scădere, desfă din coloana din stânga când sus e prea puțin.' });
  return [
    e('3586 + 2745 = ?', 'Trei mii cinci sute optzeci și șase plus două mii șapte sute patruzeci și cinci. Cât fac?', 6331, [5331, 6231]),
    e('4709 + 1896 = ?', 'Patru mii șapte sute nouă plus o mie opt sute nouăzeci și șase. Cât fac?', 6605, [5605, 6505]),
    e('7254 − 3687 = ?', 'Șapte mii două sute cincizeci și patru minus trei mii șase sute optzeci și șapte. Cât fac?', 3567, [4567, 3667]),
    e('8000 − 4625 = ?', 'Opt mii minus patru mii șase sute douăzeci și cinci. Cât fac?', 3375, [3385, 4485]),
    e('5000 − 1 = ?', 'Cinci mii minus unu. Cât fac?', 4999, [4000, 4099]),
    e('💰 Erau 2950 de lei. S-au cheltuit 1475. Câți lei au rămas?', 'O clasă avea două mii nouă sute cincizeci de lei. A cheltuit o mie patru sute șaptezeci și cinci de lei pe cărți. Câți lei au rămas?', 1475, [1525, 1575]),
  ];
}

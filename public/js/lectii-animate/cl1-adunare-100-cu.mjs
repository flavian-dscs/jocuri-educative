// Matematică și explorarea mediului, clasa I: Adunarea până la 100, cu trecere peste ordin (mutăm o zece; în coloană). Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-adunare-100-cu', titlu: 'Adunarea până la 100, cu trecere peste ordin', icon: '➕', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-adunare-0-100-cu'] };
export const CAPITOLE = ['Pornim', 'Mutăm o zece', 'În coloană', 'Încearcă tu', 'Regula'];

// zecile: cartonașe albastre „10”; unitățile: bile galbene
const Z10 = (k, x, y, alt = {}) => ({ k, w: '10', box: true, bg: '#bfdbfe', m: 26, x, y, ...alt });
const bila = (k, x, y, alt = {}) => ({ k, e: '🟡', m: 30, x, y, ...alt });
const eticheta = (k, w, y) => ({ k, w, m: 36, c: '#fde68a', x: 40, y });
// 38 și 25, pe două rânduri, fiecare cu zecile și unitățile lui
const SEPARAT = [
  eticheta('e38', '38', 70), ...[0, 1, 2].map((i) => Z10(`za${i}`, 110 + i * 72, 70)), ...Array.from({ length: 8 }, (_, i) => bila(`ua${i}`, 330 + i * 34, 70)),
  eticheta('e25', '25', 170), ...[0, 1].map((i) => Z10(`zb${i}`, 110 + i * 72, 170)), ...Array.from({ length: 5 }, (_, i) => bila(`ub${i}`, 330 + i * 34, 170)),
];
const CHEI_U = [...Array.from({ length: 8 }, (_, i) => `ua${i}`), ...Array.from({ length: 5 }, (_, i) => `ub${i}`)];
// toate zecile sus, toate unitățile jos; primele 10 unități luminate
const IMPREUNA = [
  ...[0, 1, 2].map((i) => Z10(`za${i}`, 110 + i * 72, 70)), ...[0, 1].map((i) => Z10(`zb${i}`, 110 + (i + 3) * 72, 70)),
  ...CHEI_U.map((k, i) => bila(k, 60 + i * 40, 170, { lumina: i < 10 })),
];
// zece unități au devenit o zece nouă (galbenă); au rămas trei unități
const DUPA_MUTARE = [
  ...[0, 1, 2].map((i) => Z10(`za${i}`, 110 + i * 72, 70)), ...[0, 1].map((i) => Z10(`zb${i}`, 110 + (i + 3) * 72, 70)),
  Z10('zn', 110 + 5 * 72, 70, { bg: '#fde68a', lumina: true }),
  ...['ub2', 'ub3', 'ub4'].map((k, i) => bila(k, 60 + i * 40, 170)),
];

// calculul în coloană: zecile sub zeci, unitățile sub unități; „sus” = zecea mutată, scrisă mică deasupra zecilor
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const ZX = 150, UX = 205;
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const coloana = (a, b, { ru = null, rz = null, sus = false, lumU = false, lumZ = false } = {}) => [
  { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: ZX, y: 24 },
  { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: UX, y: 24 },
  ...(sus ? [{ k: 'sus', w: '1', m: 30, c: '#fbbf24', x: ZX, y: 60, lumina: true }] : []),
  cif('az', Math.floor(a / 10), ZX, 100, { lumina: lumZ }), cif('au', a % 10, UX, 100, { lumina: lumU }),
  cif('semn', '+', 95, 160),
  cif('bz', Math.floor(b / 10), ZX, 160, { lumina: lumZ }), cif('bu', b % 10, UX, 160, { lumina: lumU }),
  { k: 'linie', img: LINIE, m: 170, h: 6, x: 150, y: 198 },
  ...(ru != null ? [cif('ru', ru, UX, 240, { c: '#fde68a' })] : []),
  ...(rz != null ? [cif('rz', rz, ZX, 240, { c: '#fde68a' })] : []),
];
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 24 }, 62, 450);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere mari, chiar și atunci când unitățile trec de zece.' },
  { c: 'C', poza: 'gandeste', t: 'Treizeci și opt plus douăzeci și cinci? Dar opt plus cinci face mai mult de zece!', s: { creta: ['38 + 25 = ?'], cretaY: 300 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să le construim. Treizeci și opt are trei zeci și opt unități. Douăzeci și cinci are două zeci și cinci unități.', s: { obiecte: SEPARAT } },
  { c: 'B', q: { text: '8 + 5 = ?', rostit: 'Câte unități avem împreună? Opt plus cinci.', var: [13, 12, 3], corect: 13, bine: 'Bravo! Opt plus cinci fac treisprezece unități.', rau: 'Opt și încă cinci: nouă, zece, unsprezece, doisprezece, treisprezece.' }, s: { obiecte: IMPREUNA } },
  { c: 'B', poza: 'arata', t: 'Treisprezece unități sunt prea multe. Zece unități formează un grup de zece, pe care îl mutăm la zeci. Rămân trei unități.', s: { obiecte: DUPA_MUTARE } },
  { c: 'B', q: { text: '3 + 2 + 1 = ?', rostit: 'Câte zeci avem acum? Trei plus doi, plus zecea mutată.', var: [5, 6, 7], corect: 6, bine: 'Corect! Trei plus doi plus unu fac șase zeci.', rau: 'Nu uita zecea nouă, cea galbenă: trei plus doi plus unu fac șase zeci.' } },
  { c: 'B', poza: 'bucuros', t: 'Șase zeci și trei unități înseamnă șaizeci și trei. Deci treizeci și opt plus douăzeci și cinci egal șaizeci și trei!', s: { creta: ['!38 + 25 = 63'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În caiet scriem adunarea în coloană: zecile sub zeci, unitățile sub unități.', s: { obiecte: coloana(38, 25), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem mereu cu unitățile: opt plus cinci egal treisprezece. Scriem trei la unități, iar zecea o mutăm la zeci. O scriem mică, deasupra.', s: { obiecte: [...coloana(38, 25, { ru: 3, sus: true, lumU: true }), ...pasi(['Unități: 8 + 5 = 13', 'Scriem 3, mutăm 1 zece'])] } },
  { c: 'C', poza: 'gandeste', t: 'Și acum adun zecile? Trei plus doi?' },
  { c: 'B', poza: 'arata', t: 'Da, dar nu uităm zecea mutată: unu plus trei plus doi egal șase. Scriem șase la zeci. Rezultatul este șaizeci și trei.', s: { obiecte: [...coloana(38, 25, { ru: 3, rz: 6, sus: true, lumZ: true }), ...pasi(['Unități: 8 + 5 = 13', 'Scriem 3, mutăm 1 zece', 'Zeci: 1 + 3 + 2 = 6'])], creta: ['!38 + 25 = 63'], cretaY: 300 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}: patruzeci și șapte plus treizeci și șase.', s: { obiecte: coloana(47, 36), creta: ['47 + 36 = ?'] } },
  { c: 'B', q: { text: '7 + 6 = ?', rostit: 'Începem cu unitățile. Șapte plus șase. Cât fac?', var: [13, 12, 11], corect: 13, bine: 'Bravo! Scriem trei la unități și mutăm o zece la zeci.', rau: 'Șapte plus trei fac zece, și încă trei fac treisprezece. Scriem trei și mutăm o zece.' }, s: { obiecte: coloana(47, 36, { lumU: true }) } },
  { c: 'B', q: { text: '1 + 4 + 3 = ?', rostit: 'Acum zecile: unu plus patru plus trei. Cât fac?', var: [7, 8, 9], corect: 8, bine: 'Perfect! Zecea mutată, plus patru, plus trei fac opt zeci.', rau: 'Unu plus patru fac cinci, și încă trei fac opt.' }, s: { obiecte: coloana(47, 36, { ru: 3, sus: true, lumZ: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Patruzeci și șapte plus treizeci și șase egal optzeci și trei!', s: { obiecte: coloana(47, 36, { ru: 3, rz: 8, sus: true }), creta: ['!47 + 36 = 83'] } },
  { c: 'B', q: { text: '56 + 29 = ?', rostit: 'Ultima: cincizeci și șase plus douăzeci și nouă. Cât fac?', var: [75, 85, 86], corect: 85, bine: 'Super! Șase plus nouă fac cincisprezece: scriem cinci și mutăm o zece. Unu plus cinci plus doi fac opt. Optzeci și cinci!', rau: 'Șase plus nouă fac cincisprezece: scriem cinci și mutăm o zece. Unu plus cinci plus doi fac opt zeci. Optzeci și cinci.' }, s: { obiecte: coloana(56, 29), creta: ['56 + 29 = ?'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea în coloană', randuri: ['Scriem zecile sub zeci, unitățile sub unități.', 'Începem cu unitățile. Dacă trec de 9, mutăm o zece.', 'Adunăm zecile, cu tot cu zecea mutată: 38 + 25 = 63.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună întâi unitățile. Dacă trec de 9, scrie unitățile și mută o zece la zeci. Apoi adună zecile, cu tot cu zecea mutată.' });
  return [
    e('27 + 15 = ?', 'Douăzeci și șapte plus cincisprezece. Cât fac?', 42, [32, 43]),
    e('49 + 34 = ?', 'Patruzeci și nouă plus treizeci și patru. Cât fac?', 83, [73, 84]),
    e('18 + 56 = ?', 'Optsprezece plus cincizeci și șase. Cât fac?', 74, [64, 72]),
    e('65 + 28 = ?', 'Șaizeci și cinci plus douăzeci și opt. Cât fac?', 93, [83, 94]),
    e('46 + 7 = ?', 'Patruzeci și șase plus șapte. Cât fac?', 53, [43, 54]),
    e('📚 37 + 45 = ?', 'Pe raft sunt treizeci și șapte de cărți. Mai punem patruzeci și cinci. Câte cărți sunt pe raft?', 82, [72, 81]),
  ];
}

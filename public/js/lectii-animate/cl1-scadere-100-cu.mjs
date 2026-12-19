// Matematică și explorarea mediului, clasa I: Scăderea până la 100, cu trecere peste ordin (mutăm o zece la unități; în coloană). Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-scadere-100-cu', titlu: 'Scăderea până la 100, cu trecere peste ordin', icon: '➖', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-scadere-0-100-cu'] };
export const CAPITOLE = ['Pornim', 'Desfacem o zece', 'În coloană', 'Încearcă tu', 'Regula'];

// zecile: cartonașe albastre „10”; unitățile: bile galbene (cele luate sunt tăiate)
const Z10 = (k, x, y, alt = {}) => ({ k, w: '10', box: true, bg: '#bfdbfe', m: 26, x, y, ...alt });
const bila = (k, x, y, alt = {}) => ({ k, e: '🟡', m: 30, x, y, ...alt });
const ZECI = (n, alt = () => ({})) => Array.from({ length: n }, (_, i) => Z10(`z${i}`, 80 + i * 72, 80, alt(i)));
// 52: cinci zeci și două unități
const INCEPUT = [...ZECI(5), bila('u0', 80, 190), bila('u1', 120, 190)];
// zecea a cincea se desface în zece unități: acum 4 zeci și 12 unități
const unitati12 = (luate = 0) => Array.from({ length: 12 }, (_, i) => bila(`u${i}`, 80 + i * 40, 190, { tai: i >= 12 - luate, lumina: i >= 2 && luate === 0 }));
const DESFACUT = [...ZECI(4), ...unitati12()];

// calculul în coloană; „susZ”/„susU” = cifrele mici scrise deasupra, după ce mutăm o zece
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const ZX = 150, UX = 210;
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const coloana = (a, b, { ru = null, rz = null, mutat = false, lumU = false, lumZ = false } = {}) => [
  { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: ZX, y: 24 },
  { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: UX, y: 24 },
  ...(mutat ? [{ k: 'susz', w: String(Math.floor(a / 10) - 1), m: 30, c: '#fbbf24', x: ZX, y: 60 }, { k: 'susu', w: String((a % 10) + 10), m: 30, c: '#fbbf24', x: UX + 6, y: 60 }] : []),
  cif('az', Math.floor(a / 10), ZX, 100, { tai: mutat, lumina: lumZ }), cif('au', a % 10, UX, 100, { tai: mutat, lumina: lumU }),
  cif('semn', '−', 95, 160),
  cif('bz', Math.floor(b / 10), ZX, 160, { lumina: lumZ }), cif('bu', b % 10, UX, 160, { lumina: lumU }),
  { k: 'linie', img: LINIE, m: 175, h: 6, x: 152, y: 198 },
  ...(ru != null ? [cif('ru', ru, UX, 240, { c: '#fde68a' })] : []),
  ...(rz != null ? [cif('rz', rz, ZX, 240, { c: '#fde68a' })] : []),
];
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 24 }, 62, 455);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi scădem numere mari, chiar și atunci când sus sunt prea puține unități.' },
  { c: 'C', poza: 'gandeste', t: 'Cincizeci și doi minus șaptesprezece? Din două unități nu pot lua șapte!', s: { creta: ['52 − 17 = ?'], cretaY: 300 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate. Cincizeci și doi are cinci zeci și două unități. Prea puține unități!', s: { obiecte: INCEPUT } },
  { c: 'B', poza: 'arata', t: 'Trucul: desfacem o zece în zece unități. Acum avem patru zeci și douăsprezece unități. Numărul e tot cincizeci și doi.', s: { obiecte: DESFACUT } },
  { c: 'B', q: { text: '12 − 7 = ?', rostit: 'Din douăsprezece unități luăm șapte. Câte rămân?', var: [5, 6, 4], corect: 5, bine: 'Bravo! Douăsprezece minus șapte egal cinci unități.', rau: 'Din douăsprezece luăm două și ajungem la zece. Mai luăm cinci și rămân cinci.' }, s: { obiecte: [...ZECI(4), ...unitati12(7)] } },
  { c: 'B', q: { text: '4 − 1 = ?', rostit: 'Acum zecile: din patru zeci luăm o zece. Câte zeci rămân?', var: [3, 4, 5], corect: 3, bine: 'Corect! Rămân trei zeci.', rau: 'Patru zeci minus o zece fac trei zeci.' }, s: { obiecte: [...ZECI(4, (i) => ({ tai: i === 3 })), ...unitati12(7)] } },
  { c: 'B', poza: 'bucuros', t: 'Trei zeci și cinci unități înseamnă treizeci și cinci. Deci cincizeci și doi minus șaptesprezece egal treizeci și cinci!', s: { creta: ['!52 − 17 = 35'] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În caiet scriem scăderea în coloană: zecile sub zeci, unitățile sub unități.', s: { obiecte: coloana(52, 17), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Începem cu unitățile: din doi nu putem lua șapte. Mutăm o zece la unități: tăiem cinci și scriem patru, iar doi devine doisprezece.', s: { obiecte: [...coloana(52, 17, { mutat: true }), ...pasi(['Mutăm 1 zece:', '5 zeci → 4 zeci', '2 unități → 12'])] } },
  { c: 'C', poza: 'gandeste', t: 'De ce am scris patru deasupra lui cinci?' },
  { c: 'B', poza: 'arata', t: 'Pentru că o zece a plecat la unități. Din cinci zeci au rămas patru.' },
  { c: 'B', poza: 'arata', t: 'Acum scădem: doisprezece minus șapte egal cinci. Patru minus unu egal trei. Rezultatul este treizeci și cinci.', s: { obiecte: [...coloana(52, 17, { mutat: true, ru: 5, rz: 3 }), ...pasi(['Unități: 12 − 7 = 5', 'Zeci: 4 − 1 = 3'])], creta: ['!52 − 17 = 35'], cretaY: 300 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}: șaizeci și unu minus douăzeci și patru.', s: { obiecte: coloana(61, 24), creta: ['61 − 24 = ?'] } },
  { c: 'B', q: { text: 'Putem lua 4 din 1?', rostit: 'La unități avem unu și trebuie să luăm patru. Se poate?', var: ['nu', 'da'], corect: 'nu', bine: 'Exact! Mutăm o zece: șase devine cinci, iar unu devine unsprezece.', rau: 'Din unu nu putem lua patru. Mutăm o zece: șase devine cinci, iar unu devine unsprezece.' }, s: { obiecte: coloana(61, 24, { lumU: true }) } },
  { c: 'B', q: { text: '11 − 4 = ?', rostit: 'Unsprezece minus patru. Cât fac?', var: [7, 6, 8], corect: 7, bine: 'Bravo! Scriem șapte la unități.', rau: 'Din unsprezece luăm unu și ajungem la zece, apoi încă trei: rămân șapte.' }, s: { obiecte: coloana(61, 24, { mutat: true, lumU: true }) } },
  { c: 'B', q: { text: '5 − 2 = ?', rostit: 'Acum zecile: cinci minus doi. Cât fac?', var: [3, 4, 2], corect: 3, bine: 'Perfect! Scriem trei la zeci.', rau: 'Atenție, după ce am mutat o zece, sus sunt cinci zeci. Cinci minus doi egal trei.' }, s: { obiecte: coloana(61, 24, { mutat: true, ru: 7, lumZ: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Șaizeci și unu minus douăzeci și patru egal treizeci și șapte!', s: { obiecte: coloana(61, 24, { mutat: true, ru: 7, rz: 3 }), creta: ['!61 − 24 = 37'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scădem în coloană.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Scăderea în coloană', randuri: ['Începem cu unitățile.', 'Sus sunt prea puține? Mutăm o zece la unități.', 'Apoi scădem zecile rămase: 52 − 17 = 35.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Începe cu unitățile. Dacă sus sunt prea puține, mută o zece la unități: zecile scad cu unu. Apoi scade zecile.' });
  return [
    e('43 − 18 = ?', 'Patruzeci și trei minus optsprezece. Cât fac?', 25, [35, 24]),
    e('70 − 26 = ?', 'Șaptezeci minus douăzeci și șase. Cât fac?', 44, [54, 56]),
    e('81 − 35 = ?', 'Optzeci și unu minus treizeci și cinci. Cât fac?', 46, [54, 56]),
    e('92 − 47 = ?', 'Nouăzeci și doi minus patruzeci și șapte. Cât fac?', 45, [55, 44]),
    e('64 − 9 = ?', 'Șaizeci și patru minus nouă. Cât fac?', 55, [65, 53]),
    e('💰 50 − 28 = ?', 'Ai cincizeci de lei și cumperi o carte de douăzeci și opt de lei. Câți lei îți rămân?', 22, [32, 78]),
  ];
}

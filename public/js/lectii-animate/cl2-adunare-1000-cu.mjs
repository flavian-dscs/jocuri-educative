// Matematică și explorarea mediului, clasa a II-a: Adunarea până la 1000, cu trecere peste ordin (mutăm o zece la zeci și o sută la sute; în coloană). Profesor: Cifo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-adunare-1000-cu', titlu: 'Adunarea până la 1000, cu trecere peste ordin', icon: '➕', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-adunare-0-1000-cu'] };
export const CAPITOLE = ['Pornim', 'Trecem la zeci', 'Trecem la sute', 'Încearcă tu', 'Regula'];

// calculul în coloană, cu sute (S), zeci (Z) și unități (U)
// sus = cifrele mici mutate deasupra ({ z: 1, s: 1 }); r = cifrele rezultatului ({ u, z, s }); lum = coloana luminată
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" rx="3" fill="#ffffff"/></svg>')}`; // se întinde pe toată lățimea
const X = { s: 120, z: 180, u: 240 };
const cif = (k, v, x, y, alt = {}) => ({ k, w: String(v), m: 52, x, y, ...alt });
const cifre = (n) => ({ s: Math.floor(n / 100), z: Math.floor(n / 10) % 10, u: n % 10 });
const coloana = (a, b, { sus = {}, r = {}, lum = '' } = {}) => {
  const A = cifre(a), B = cifre(b);
  return [
    { k: 'hs', w: 'S', m: 24, c: '#f9a8d4', x: X.s, y: 24 },
    { k: 'hz', w: 'Z', m: 24, c: '#93c5fd', x: X.z, y: 24 },
    { k: 'hu', w: 'U', m: 24, c: '#fde68a', x: X.u, y: 24 },
    ...Object.entries(sus).map(([p, v]) => ({ k: `sus${p}`, w: String(v), m: 30, c: '#fbbf24', x: X[p], y: 60, lumina: true })),
    ...['s', 'z', 'u'].map((p) => cif(`a${p}`, A[p], X[p], 100, { lumina: lum === p })),
    cif('semn', '+', 65, 160),
    ...['s', 'z', 'u'].map((p) => cif(`b${p}`, B[p], X[p], 160, { lumina: lum === p })),
    { k: 'linie', img: LINIE, m: 230, h: 6, x: 165, y: 198 },
    ...Object.entries(r).map(([p, v]) => cif(`r${p}`, v, X[p], 240, { c: '#fde68a' })),
  ];
};
// pașii scriși pe cartonașe, în dreapta tablei
const pasi = (lista) => coloanaCuv(lista.map((w, i) => [`p${i}`, w]), 80, { m: 22 }, 60, 455);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm numere de trei cifre, chiar și atunci când o coloană trece de zece.' },
  { c: 'C', poza: 'gandeste', t: 'Știu să adun în coloană până la o sută. Merge la fel și cu sutele?', s: { creta: ['247 + 135 = ?'], cretaY: 300 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Acum avem trei coloane: sutele, zecile și unitățile. Scriem fiecare cifră sub locul ei.', s: { obiecte: coloana(247, 135) } },
  { c: 'B', q: { text: '7 + 5 = ?', rostit: 'Începem cu unitățile. Șapte plus cinci. Cât fac?', var: [12, 11, 2], corect: 12, bine: 'Bravo! Douăsprezece unități înseamnă o zece și două unități.', rau: 'Șapte plus trei fac zece, și încă doi fac doisprezece.' }, s: { obiecte: coloana(247, 135, { lum: 'u' }) } },
  { c: 'B', poza: 'arata', t: 'Scriem doi la unități. Zecea o mutăm la zeci și o scriem mică, deasupra zecilor.', s: { obiecte: [...coloana(247, 135, { sus: { z: 1 }, r: { u: 2 } }), ...pasi(['Unități: 7 + 5 = 12', 'Scriem 2, mutăm 1 zece'])] } },
  { c: 'B', q: { text: '1 + 4 + 3 = ?', rostit: 'Acum zecile: unu plus patru plus trei. Cât fac?', var: [7, 8, 9], corect: 8, bine: 'Corect! Cu zecea mutată, avem opt zeci.', rau: 'Nu uita zecea mutată: unu plus patru plus trei fac opt.' }, s: { obiecte: [...coloana(247, 135, { sus: { z: 1 }, r: { u: 2 }, lum: 'z' }), ...pasi(['Unități: 7 + 5 = 12', 'Scriem 2, mutăm 1 zece'])] } },
  { c: 'B', poza: 'bucuros', t: 'La sute: doi plus unu egal trei. Rezultatul este trei sute optzeci și doi!', s: { obiecte: [...coloana(247, 135, { sus: { z: 1 }, r: { u: 2, z: 8, s: 3 } }), ...pasi(['Unități: 7 + 5 = 12', 'Zeci: 1 + 4 + 3 = 8', 'Sute: 2 + 1 = 3'])], creta: ['!247 + 135 = 382'], cretaY: 300 } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Și dacă zecile trec de zece?', s: { obiecte: coloana(164, 253), creta: ['164 + 253 = ?'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Hai să vedem. La unități: patru plus trei egal șapte, fără trecere. La zeci: șase plus cinci egal unsprezece zeci.', s: { obiecte: [...coloana(164, 253, { r: { u: 7 }, lum: 'z' }), ...pasi(['Unități: 4 + 3 = 7', 'Zeci: 6 + 5 = 11'])] } },
  { c: 'B', poza: 'arata', t: 'Zece zeci fac o sută! Scriem unu la zeci și mutăm o sută la sute. O scriem mică, deasupra sutelor.', s: { obiecte: [...coloana(164, 253, { sus: { s: 1 }, r: { u: 7, z: 1 } }), ...pasi(['Unități: 4 + 3 = 7', 'Zeci: 6 + 5 = 11', 'Scriem 1, mutăm 1 sută'])] } },
  { c: 'B', q: { text: '1 + 1 + 2 = ?', rostit: 'Acum sutele: unu plus unu plus doi. Cât fac?', var: [3, 4, 5], corect: 4, bine: 'Perfect! Cu suta mutată, avem patru sute.', rau: 'Nu uita suta mutată: unu plus unu plus doi fac patru.' }, s: { obiecte: [...coloana(164, 253, { sus: { s: 1 }, r: { u: 7, z: 1 }, lum: 's' }), ...pasi(['Unități: 4 + 3 = 7', 'Zeci: 6 + 5 = 11', 'Scriem 1, mutăm 1 sută'])] } },
  { c: 'C', poza: 'bucuros', t: 'O sută șaizeci și patru plus două sute cincizeci și trei egal patru sute șaptesprezece!', s: { obiecte: coloana(164, 253, { sus: { s: 1 }, r: { u: 7, z: 1, s: 4 } }), creta: ['!164 + 253 = 417'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Aici trecem de două ori: patru sute șaptezeci și șase plus două sute cincizeci și opt.', s: { obiecte: coloana(476, 258), creta: ['476 + 258 = ?'] } },
  { c: 'B', q: { text: '6 + 8 = ?', rostit: 'Unitățile: șase plus opt. Cât fac?', var: [14, 13, 4], corect: 14, bine: 'Bravo! Scriem patru și mutăm o zece la zeci.', rau: 'Șase plus patru fac zece, și încă patru fac paisprezece. Scriem patru și mutăm o zece.' }, s: { obiecte: coloana(476, 258, { lum: 'u' }) } },
  { c: 'B', q: { text: '1 + 7 + 5 = ?', rostit: 'Zecile: unu plus șapte plus cinci. Cât fac?', var: [12, 13, 14], corect: 13, bine: 'Corect! Treisprezece zeci: scriem trei și mutăm o sută la sute.', rau: 'Unu plus șapte fac opt, și încă cinci fac treisprezece. Scriem trei și mutăm o sută.' }, s: { obiecte: coloana(476, 258, { sus: { z: 1 }, r: { u: 4 }, lum: 'z' }) } },
  { c: 'B', q: { text: '1 + 4 + 2 = ?', rostit: 'Sutele: unu plus patru plus doi. Cât fac?', var: [6, 7, 8], corect: 7, bine: 'Super! Șapte sute.', rau: 'Cu suta mutată: unu plus patru plus doi fac șapte.' }, s: { obiecte: coloana(476, 258, { sus: { z: 1, s: 1 }, r: { u: 4, z: 3 }, lum: 's' }) } },
  { c: 'C', poza: 'bucuros', t: 'Patru sute șaptezeci și șase plus două sute cincizeci și opt egal șapte sute treizeci și patru!', s: { obiecte: coloana(476, 258, { sus: { z: 1, s: 1 }, r: { u: 4, z: 3, s: 7 } }), creta: ['!476 + 258 = 734'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm în coloană numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Adunarea până la 1000', randuri: ['Scriem sutele sub sute, zecile sub zeci, unitățile sub unități.', 'Începem cu unitățile. Zece unități formează un grup de zece, zece zeci fac o sută.', 'Ce mutăm adunăm în coloana următoare: 476 + 258 = 734.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună pe rând unitățile, zecile și sutele. Dacă o coloană trece de nouă, scrie ultima cifră și mută unu în coloana următoare.' });
  return [
    e('258 + 136 = ?', 'Două sute cincizeci și opt plus o sută treizeci și șase. Cât fac?', 394, [384, 395]),
    e('371 + 245 = ?', 'Trei sute șaptezeci și unu plus două sute patruzeci și cinci. Cât fac?', 616, [516, 606]),
    e('489 + 337 = ?', 'Patru sute optzeci și nouă plus trei sute treizeci și șapte. Cât fac?', 826, [716, 816]),
    e('567 + 85 = ?', 'Cinci sute șaizeci și șapte plus optzeci și cinci. Cât fac?', 652, [642, 552]),
    e('695 + 205 = ?', 'Șase sute nouăzeci și cinci plus două sute cinci. Cât fac?', 900, [800, 890]),
    e('📚 348 + 275 = ?', 'Biblioteca avea trei sute patruzeci și opt de cărți. A primit încă două sute șaptezeci și cinci. Câte cărți are acum?', 623, [513, 613]),
  ];
}

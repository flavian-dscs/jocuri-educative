// Matematică, clasa a III-a: Înmulțirea a două numere de două cifre (rezultat mai mic decât 1000): desfacem al doilea factor (modelul dreptunghiului), apoi scriem în coloană cu două rânduri și adunăm. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-doua-cifre', titlu: 'Înmulțim două numere de două cifre', icon: '🧮', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-doua-cifre'] };
export const CAPITOLE = ['Pornim', 'Desfacem', 'În coloană', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const tx = (x, y, s, m = 22) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">${s}</text>`;
// sala de spectacole ca un dreptunghi: 12 rânduri; 14 scaune pe rând = 10 + 4
const SALA = svg(
  `<rect x="40" y="30" width="250" height="150" fill="#3b82f6" fill-opacity=".45" stroke="#fde68a" stroke-width="3"/>` +
  `<rect x="290" y="30" width="100" height="150" fill="#f97316" fill-opacity=".5" stroke="#fde68a" stroke-width="3"/>` +
  tx(165, 22, '10') + tx(340, 22, '4') + tx(20, 112, '12') +
  tx(165, 100, '12 × 10') + tx(165, 132, '= 120') + tx(340, 100, '12 × 4') + tx(340, 132, '= 48'),
  400, 190);
// înmulțirea în coloană: a × b, cu primul rând (a × unitățile lui b), al doilea (a × zecile lui b) și totalul
const XC = [450, 395, 340]; // unități, zeci, sute
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`; // se întinde pe toată lățimea
const cifre = (k, nr, y, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${k}${i}`, w: d, m: 40, x: XC[i], y, ...alt }));
const coloana = (p, a, b, pasi = 0) => {
  const u = b % 10, z = b - u;
  return [
    ...cifre(`${p}a`, a, 45), { k: `${p}x`, w: '×', m: 40, x: 270, y: 95 }, ...cifre(`${p}b`, b, 95),
    { k: `${p}l1`, img: LINIE, m: 250, h: 10, x: 380, y: 128 },
    ...(pasi >= 1 ? cifre(`${p}r1`, a * u, 165, { c: '#93c5fd', lumina: pasi === 1 }) : []),
    ...(pasi >= 2 ? [{ k: `${p}plus`, w: '+', m: 40, x: 270, y: 212 }, ...cifre(`${p}r2`, a * z, 212, { c: '#fdba74', lumina: pasi === 2 })] : []),
    ...(pasi >= 3 ? [{ k: `${p}l2`, img: LINIE, m: 250, h: 10, x: 380, y: 245 }, ...cifre(`${p}t`, a * b, 285, { c: '#86efac', lumina: true })] : []),
  ];
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem cea mai mare înmulțire de până acum: un număr de două cifre ori alt număr de două cifre.' },
  { c: 'C', poza: 'gandeste', t: 'Două numere de două cifre? Asta nu mai e în tabla înmulțirii!' },
  { c: 'B', poza: 'bucuros', t: 'Nu, dar avem două unelte vechi: înmulțirea cu zece și desfacerea unui factor în zeci și unități. Cu ele, înmulțirea devine ușoară.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'În sala de spectacole sunt doisprezece rânduri, cu câte paisprezece scaune pe fiecare rând. Câte scaune sunt în sală?', s: { obiecte: [{ k: 'sala', e: '🎭', m: 100, x: 312, y: 110 }], creta: ['12 × 14 = ?'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Desfacem paisprezece în zece și patru. Așa, sala se împarte în două: o parte cu câte zece scaune pe rând și alta cu câte patru.', s: { obiecte: [{ k: 'dr', img: SALA, m: 420, h: 200, x: 312, y: 115 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Doisprezece ori zece egal o sută douăzeci. Doisprezece ori patru egal patruzeci și opt. Adunăm cele două părți: o sută șaizeci și opt de scaune.', s: { creta: ['12 × 14 = 12 × 10 + 12 × 4', '= 120 + 48 = 168'], cretaY: 250 } },
  { c: 'B', q: { text: '13 × 12 = 13 × 10 + 13 × 2 = ?', rostit: 'Treisprezece ori doisprezece. Desfacem doisprezece în zece și doi. Cât fac?', var: [156, 136, 25], corect: 156, bine: 'Bravo! O sută treizeci plus douăzeci și șase egal o sută cincizeci și șase.', rau: 'Treisprezece ori zece egal o sută treizeci. Treisprezece ori doi egal douăzeci și șase. Împreună: o sută cincizeci și șase.' }, s: { obiecte: [], creta: ['13 × 12 = 13 × 10 + 13 × 2 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Același calcul îl putem scrie în coloană. Douăzeci și trei ori paisprezece. Întâi înmulțim cu cifra unităților: douăzeci și trei ori patru egal nouăzeci și doi.', s: { obiecte: coloana('a', 23, 14, 1), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Apoi înmulțim cu zecile: douăzeci și trei ori zece egal două sute treizeci. Scriem rezultatul pe rândul de dedesubt.', s: { obiecte: coloana('a', 23, 14, 2) } },
  { c: 'B', poza: 'arata', t: 'La final adunăm cele două rânduri: nouăzeci și doi plus două sute treizeci egal trei sute douăzeci și doi.', s: { obiecte: coloana('a', 23, 14, 3) } },
  { c: 'C', poza: 'gandeste', t: 'Al doilea rând se termină mereu cu zero, pentru că acolo înmulțim cu zeci!' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai observat! De aceea, acel zero ne ajută să așezăm cifrele la locul lor. Acum calculăm împreună douăzeci și unu ori cincisprezece.', s: { obiecte: coloana('b', 21, 15) } },
  { c: 'B', q: { text: 'Primul rând: 21 × 5 = ?', rostit: 'Primul rând: douăzeci și unu ori cinci. Cât face?', var: [105, 100, 26], corect: 105, bine: 'Corect! Douăzeci ori cinci egal o sută, plus unu ori cinci egal cinci: o sută cinci.', rau: 'Douăzeci ori cinci egal o sută, unu ori cinci egal cinci. Împreună: o sută cinci.' } },
  { c: 'B', q: { text: 'Al doilea rând: 21 × 10 = ?', rostit: 'Al doilea rând: douăzeci și unu ori zece. Cât face?', var: [210, 21, 2100], corect: 210, bine: 'Bravo! Adăugăm un zero: două sute zece.', rau: 'Ori zece, adăugăm un zero: două sute zece.' }, s: { obiecte: coloana('b', 21, 15, 1) } },
  { c: 'B', q: { text: 'Totalul: 105 + 210 = ?', rostit: 'Acum adunăm cele două rânduri: o sută cinci plus două sute zece. Cât fac?', var: [315, 305, 215], corect: 315, bine: 'Perfect! Douăzeci și unu ori cincisprezece egal trei sute cincisprezece.', rau: 'O sută cinci plus două sute zece egal trei sute cincisprezece.' }, s: { obiecte: coloana('b', 21, 15, 2) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Poți desface un factor sau poți scrie în coloană, cum îți este mai ușor.', s: { obiecte: coloana('b', 21, 15, 3) } },
  { c: 'B', q: { text: '📦 25 de cutii cu câte 12 creioane. Câte creioane?', rostit: 'Sunt douăzeci și cinci de cutii, fiecare cu câte douăsprezece creioane. Câte creioane sunt în total?', var: [300, 250, 37], corect: 300, bine: 'Excelent! Douăzeci și cinci ori zece egal două sute cincizeci, douăzeci și cinci ori doi egal cincizeci. Împreună: trei sute.', rau: 'Desfacem doisprezece în zece și doi: două sute cincizeci plus cincizeci egal trei sute.' }, s: { obiecte: [{ k: 'cut', e: '📦', m: 90, x: 312, y: 100 }], creta: ['25 × 12 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc cu unitățile, apoi cu zecile, și adun cele două rezultate.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim două numere de două cifre.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțim două numere de două cifre', randuri: ['Desfacem al doilea factor în zeci și unități.', '12 × 14 = 12 × 10 + 12 × 4 = 120 + 48 = 168.', 'În coloană: rândul cu unitățile, rândul cu zecile, apoi adunăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Desfă al doilea factor în zeci și unități, înmulțește fiecare parte, apoi adună.' });
  return [
    e('11 × 13 = ?', 'Unsprezece ori treisprezece. Cât fac?', 143, [133, 24]),
    e('14 × 15 = ?', 'Paisprezece ori cincisprezece. Cât fac?', 210, [200, 29]),
    e('32 × 12 = ?', 'Treizeci și doi ori doisprezece. Cât fac?', 384, [364, 44]),
    e('25 × 20 = ?', 'Douăzeci și cinci ori douăzeci. Cât fac?', 500, [450, 45]),
    e('18 × 10 + 18 × 3 = 18 × ?', 'Optsprezece ori zece, plus optsprezece ori trei, egal optsprezece ori cât?', 13, [3, 10]),
    e('🌳 24 de rânduri cu câte 11 pomi. Câți pomi?', 'Într-o livadă sunt douăzeci și patru de rânduri, cu câte unsprezece pomi. Câți pomi sunt în livadă?', 264, [244, 35]),
  ];
}

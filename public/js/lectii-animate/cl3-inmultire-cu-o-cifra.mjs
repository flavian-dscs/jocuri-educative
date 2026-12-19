// Matematică, clasa a III-a: Înmulțirea unui număr de două sau trei cifre cu un număr de o cifră: prin descompunere în zeci și unități, apoi în scris, în coloană, cu „ținem minte”. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-inmultire-cu-o-cifra', titlu: 'Înmulțim numere mari cu un număr de o cifră', icon: '✖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-inmultire-cu-o-cifra'] };
export const CAPITOLE = ['Pornim', 'Desfacem', 'În coloană', 'Încearcă tu', 'Regula'];

// înmulțirea scrisă în coloană: cifrele stau una sub alta (sute, zeci, unități)
const XC = [450, 395, 340]; // unități, zeci, sute
const LINIE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10" preserveAspectRatio="none"><rect x="0" y="3" width="100" height="4" rx="2" fill="#fde68a"/></svg>')}`;
const cifre = (p, nr, y, alt = {}) => String(nr).split('').reverse().map((d, i) => ({ k: `${p}${i}`, w: d, m: 46, x: XC[i], y, ...alt }));
// p = prefixul cheilor; a × b; `rez` = cifrele rezultatului scrise până acum (de la dreapta); `tin` = ce ținem minte, deasupra coloanei
const coloana = (p, a, b, rez = '', tin = []) => [
  ...cifre(`${p}a`, a, 85),
  { k: `${p}x`, w: '×', m: 46, x: 270, y: 150 },
  ...cifre(`${p}b`, b, 150),
  { k: `${p}l`, img: LINIE, m: 250, h: 10, x: 380, y: 192 },
  ...rez.split('').reverse().map((d, i) => ({ k: `${p}r${i}`, w: d, m: 46, x: XC[i], y: 240, c: '#86efac', lumina: i === rez.length - 1 })),
  ...tin.map(([d, i]) => ({ k: `${p}t${i}`, w: d, m: 26, x: XC[i], y: 32, c: '#fca5a5' })),
];
const AUTOBUZE = [0, 1, 2].map((i) => ({ k: `bus${i}`, e: '🚌', l: '24 de locuri', m: 70, x: 150 + i * 162, y: 90 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi înmulțim numere mai mari, de două și de trei cifre, cu un număr de o cifră.' },
  { c: 'C', poza: 'gandeste', t: 'Tabla înmulțirii merge doar până la zece ori zece. Cum fac cu numere mai mari?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Le desfacem în bucăți pe care le știm! Un autobuz are douăzeci și patru de locuri. Câte locuri sunt în trei autobuze?', s: { obiecte: AUTOBUZE, creta: ['24 × 3 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Douăzeci și patru înseamnă două zeci și patru unități. Înmulțim fiecare parte cu trei: douăzeci ori trei egal șaizeci, patru ori trei egal doisprezece.', s: { creta: ['24 × 3 = 20 × 3 + 4 × 3', '= 60 + 12'], cretaY: 200 } },
  { c: 'B', poza: 'bucuros', t: 'Apoi adunăm: șaizeci plus doisprezece egal șaptezeci și doi. În cele trei autobuze sunt șaptezeci și două de locuri.', s: { creta: ['24 × 3 = 20 × 3 + 4 × 3', '= 60 + 12', '!= 72'], cretaY: 190 } },
  { c: 'B', q: { text: '32 × 4 = ?', rostit: 'Treizeci și doi ori patru. Desfacem: treizeci ori patru, plus doi ori patru. Cât fac?', var: [128, 126, 36], corect: 128, bine: 'Bravo! O sută douăzeci plus opt egal o sută douăzeci și opt.', rau: 'Treizeci ori patru egal o sută douăzeci, doi ori patru egal opt. Împreună: o sută douăzeci și opt.' }, s: { obiecte: [], creta: ['32 × 4 = 30 × 4 + 2 × 4 = ?'], cretaY: 150 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru numerele de trei cifre, scriem înmulțirea în coloană. Cifrele stau una sub alta: unități sub unități. Începem mereu de la unități, adică din dreapta.', s: { obiecte: coloana('a', 126, 3), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Șase ori trei egal optsprezece. Scriem opt la unități, iar unu îl ținem minte. Îl scriem mic, deasupra zecilor, ca să nu-l uităm.', s: { obiecte: coloana('a', 126, 3, '8', [['1', 1]]) } },
  { c: 'B', poza: 'arata', t: 'La zeci: doi ori trei egal șase, plus unu ținut minte fac șapte. Scriem șapte la zeci.', s: { obiecte: coloana('a', 126, 3, '78', [['1', 1]]) } },
  { c: 'B', poza: 'bucuros', t: 'La sute: unu ori trei egal trei. O sută douăzeci și șase ori trei egal trei sute șaptezeci și opt!', s: { obiecte: coloana('a', 126, 3, '378', [['1', 1]]) } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu uit niciodată numărul ținut minte. Îl adun după înmulțire!' },
  { c: 'B', poza: 'arata', t: 'Exact! Mai facem una împreună: două sute patruzeci și cinci ori patru. Începem cu unitățile.', s: { obiecte: coloana('b', 245, 4) } },
  { c: 'B', q: { text: '5 × 4 = 20. Ce cifră scriem la unități?', rostit: 'Cinci ori patru egal douăzeci. Ce cifră scriem la unități?', var: [0, 2, 20], corect: 0, bine: 'Bravo! Scriem zero la unități și ținem minte doi pentru zeci.', rau: 'Douăzeci înseamnă două zeci și zero unități. Scriem zero și ținem minte doi.' } },
  { c: 'B', poza: 'arata', t: 'La zeci: patru ori patru egal șaisprezece, plus doi, optsprezece. Scriem opt și ținem minte unu. La sute: doi ori patru egal opt, plus unu, nouă. Rezultatul: nouă sute optzeci.', s: { obiecte: coloana('b', 245, 4, '980', [['2', 1], ['1', 2]]) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Începe de la unități și nu uita ce ții minte.', s: { obiecte: [] } },
  { c: 'B', q: { text: '213 × 3 = ?', rostit: 'Două sute treisprezece ori trei. Cât fac?', var: [639, 619, 216], corect: 639, bine: 'Corect! Trei ori trei egal nouă, unu ori trei egal trei, doi ori trei egal șase: șase sute treizeci și nouă.', rau: 'De la unități: trei ori trei egal nouă, apoi unu ori trei egal trei, apoi doi ori trei egal șase. Șase sute treizeci și nouă.' }, s: { creta: ['213 × 3 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '108 × 6 = ?', rostit: 'O sută opt ori șase. Cât fac?', var: [648, 608, 114], corect: 648, bine: 'Perfect! Opt ori șase egal patruzeci și opt: scriem opt, ținem minte patru. La zeci, zero plus patru egal patru. La sute, șase. Șase sute patruzeci și opt.', rau: 'Începe de la unități: opt ori șase egal patruzeci și opt. Scriem opt și ținem minte patru. Zero ori șase egal zero, plus patru, patru. Unu ori șase egal șase.' }, s: { creta: ['108 × 6 = ?'] } },
  { c: 'B', q: { text: '🚌 5 autobuze a câte 45 de locuri. Câte locuri?', rostit: 'La o excursie merg cinci autobuze, fiecare cu patruzeci și cinci de locuri. Câte locuri sunt în total?', var: [225, 205, 50], corect: 225, bine: 'Bravo! Patruzeci ori cinci egal două sute, cinci ori cinci egal douăzeci și cinci. Două sute douăzeci și cinci de locuri.', rau: 'Patruzeci și cinci ori cinci: patruzeci ori cinci egal două sute, plus cinci ori cinci egal douăzeci și cinci. Două sute douăzeci și cinci.' }, s: { obiecte: [{ k: 'bus', e: '🚌', m: 90, x: 312, y: 100 }], creta: ['45 × 5 = ?'], cretaY: 220 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Înmulțesc pe rând unitățile, zecile și sutele, iar ce am ținut minte adun la ordinul următor.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înmulțim cu un număr de o cifră.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Înmulțirea cu un număr de o cifră', randuri: ['Desfacem: 24 × 3 = 20 × 3 + 4 × 3 = 72.', 'În coloană: începem de la unități, din dreapta.', 'Ce trece de 9 ținem minte și adunăm la ordinul următor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înmulțește pe rând unitățile, zecile și sutele. Nu uita să aduni ce ai ținut minte.' });
  return [
    e('23 × 3 = ?', 'Douăzeci și trei ori trei. Cât fac?', 69, [66, 26]),
    e('41 × 5 = ?', 'Patruzeci și unu ori cinci. Cât fac?', 205, [215, 46]),
    e('112 × 4 = ?', 'O sută doisprezece ori patru. Cât fac?', 448, [444, 116]),
    e('125 × 6 = ?', 'O sută douăzeci și cinci ori șase. Cât fac?', 750, [720, 131]),
    e('19 × 5 = ?', 'Nouăsprezece ori cinci. Cât fac?', 95, [55, 24]),
    e('📚 3 rafturi cu câte 124 de cărți. Câte cărți?', 'Pe fiecare dintre cele trei rafturi sunt o sută douăzeci și patru de cărți. Câte cărți sunt în total?', 124 * 3, [127, 362]),
  ];
}

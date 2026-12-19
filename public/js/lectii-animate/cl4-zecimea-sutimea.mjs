// Matematică, clasa a IV-a: Zecimea și sutimea: întregul împărțit în zece și în o sută de părți egale (banda și pătratul de 100 de pătrățele),
// citirea și scrierea fracțiilor cu numitorul 10 și 100, zece zecimi și o sută de sutimi fac un întreg, sutimea la bani și la metru,
// marcarea zecimilor pe axa de la 0 la 1. Fracțiile de bază sunt în cl3-fractii. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl4-zecimea-sutimea', titlu: 'Zecimea și sutimea: fracții cu numitorul 10 și 100', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-sutimea'] };
export const CAPITOLE = ['Pornim', 'Zecimea', 'Sutimea', 'Pe axă', 'Regula'];

const svg = (corp, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corp}</svg>`)}`;
const PLIN = '#f97316', GOL = '#fef3c7';
// o bandă împărțită în `n` părți egale, din care primele `k` sunt colorate
const banda = (n, k) => svg(Array.from({ length: n }, (_, i) => `<rect x="${(i * 300) / n + 1}" y="2" width="${300 / n - 2}" height="36" rx="3" fill="${i < k ? PLIN : GOL}" stroke="#7c2d12" stroke-width="2"/>`).join(''), '0 0 300 40');
// pătratul cu 100 de pătrățele egale (10 rânduri a câte 10); primele `k` sunt colorate, rând cu rând
const patrat = (k) => svg(Array.from({ length: 100 }, (_, i) => `<rect x="${(i % 10) * 20 + 1}" y="${Math.floor(i / 10) * 20 + 1}" width="20" height="20" fill="${i < k ? '#60a5fa' : GOL}" stroke="#1e3a8a" stroke-width="1.5"/>`).join(''), '0 0 202 202');
// axa de la 0 la 1, împărțită în 10 părți egale; punctul stă la gradația `p` (0…10), iar drumul de la 0 până la el e colorat
const TX = (i) => 20 + i * 48;
const axaSvg = (p) => svg([
  `<line x1="${TX(0)}" y1="40" x2="${TX(10)}" y2="40" stroke="#fff" stroke-width="3"/>`,
  p ? `<line x1="${TX(0)}" y1="40" x2="${TX(p)}" y2="40" stroke="${PLIN}" stroke-width="7"/>` : '',
  ...Array.from({ length: 11 }, (_, i) => `<line x1="${TX(i)}" y1="${i % 10 ? 30 : 24}" x2="${TX(i)}" y2="${i % 10 ? 50 : 56}" stroke="#fff" stroke-width="3"/>`),
  `<text x="${TX(0)}" y="84" fill="#fde68a" font-size="26" font-family="sans-serif" text-anchor="middle">0</text>`,
  `<text x="${TX(10)}" y="84" fill="#fde68a" font-size="26" font-family="sans-serif" text-anchor="middle">1</text>`,
  p != null ? `<circle cx="${TX(p)}" cy="40" r="10" fill="${PLIN}" stroke="#fff" stroke-width="3"/>` : '',
].join(''), '0 0 520 90');
// axa pe tablă (centrul la x = 312): gradația i stă la x = 72 + 48·i; eticheta fracției stă deasupra punctului
const axa = (p = null, eticheta = null) => [
  { k: 'axa', img: axaSvg(p), m: 520, h: 90, x: 312, y: 220 },
  ...(eticheta ? [{ k: 'ax-et', w: eticheta, box: true, bg: '#fde68a', m: 28, x: 72 + 48 * p, y: 140 }] : []),
];
const ban = (k) => ({ k: 'banda', img: banda(10, k), m: 450, h: 60, x: 312, y: 110 });
const pat = (k) => ({ k: 'patrat', img: patrat(k), m: 230, h: 230, x: 180, y: 170 });
const scris = (w, x = 312, y = 230, m = 34) => ({ k: 'scris', w, box: true, bg: '#fde68a', m, x, y });
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem cunoștință cu două fracții speciale: zecimea și sutimea. Le găsești la bani, la metru și chiar pe axa numerelor.' },
  { c: 'C', poza: 'gandeste', t: 'Zecimile le știu din clasa a treia. Dar ce este o sutime?' },
  { c: 'B', poza: 'arata', t: 'Gândește-te la bani. Un leu are o sută de bani, iar un ban este o parte foarte mică din leu: o sutime. La fel, un metru are o sută de centimetri.', s: { obiecte: [{ ...nota('leu', 1, 180, 130, 36), l: '1 leu = 100 de bani' }, { k: 'metru', e: '📏', l: '1 m = 100 cm', m: 80, x: 444, y: 130 }] } },

  // Zecimea
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu zecimea. Împărțim o bandă în zece părți egale. Fiecare parte este o zecime din bandă și se scrie unu supra zece.', s: { obiecte: [ban(1), scris('1/10')] } },
  { c: 'B', poza: 'arata', t: 'Colorăm trei părți și avem trei zecimi. Numitorul zece arată în câte părți egale am împărțit banda, iar numărătorul trei arată câte părți am luat.', s: { obiecte: [ban(3), scris('3/10'), eticheta('e1', 'sus: câte părți am luat', 312, 310, '#fed7aa'), eticheta('e2', 'jos: în câte părți egale', 312, 360)] } },
  { c: 'B', q: { text: 'Ce fracție din bandă este colorată?', rostit: 'Banda are zece părți egale și șapte sunt colorate. Ce fracție este colorată?', var: ['7/10', '3/10', '7/100'], corect: '7/10', bine: 'Bravo! Șapte părți din zece părți egale: șapte zecimi.', rau: 'Banda are zece părți egale, deci numitorul este zece. Sunt colorate șapte, deci avem șapte zecimi.' }, s: { obiecte: [ban(7)] } },
  { c: 'B', poza: 'bucuros', t: 'Dacă colorăm toate cele zece părți, avem zece zecimi. Zece zecimi formează un întreg: toată banda.', s: { obiecte: [ban(10), scris('10/10 = 1 întreg')] } },

  // Sutimea
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum luăm un pătrat și îl împărțim în o sută de pătrățele egale: zece rânduri a câte zece. Un singur pătrățel este o sutime din pătrat. Se scrie unu supra o sută.', s: { obiecte: [pat(1), scris('1/100', 450, 170, 40)] } },
  { c: 'B', poza: 'arata', t: 'Colorăm două rânduri întregi și încă trei pătrățele. Zece, douăzeci, douăzeci și unu, douăzeci și doi, douăzeci și trei. Am colorat douăzeci și trei de sutimi din pătrat.', s: { obiecte: [pat(23), scris('23/100', 450, 170, 40)] } },
  { c: 'B', q: { text: 'Ce fracție din pătrat este colorată?', rostit: 'Pătratul are o sută de pătrățele egale. Sunt colorate patru rânduri întregi și încă cinci pătrățele. Ce fracție este colorată?', var: ['45/100', '45/10', '55/100'], corect: '45/100', bine: 'Corect! Patru rânduri înseamnă patruzeci de pătrățele, plus cinci fac patruzeci și cinci. Avem patruzeci și cinci de sutimi.', rau: 'Fiecare rând are zece pătrățele. Patru rânduri și încă cinci pătrățele fac patruzeci și cinci din o sută: patruzeci și cinci de sutimi.' }, s: { obiecte: [pat(45)] } },
  { c: 'B', poza: 'arata', t: 'Cum citim? Spunem numărătorul, apoi cuvântul sutimi: opt sutimi, nouăsprezece sutimi. De la douăzeci în sus adăugăm cuvântul de: douăzeci și trei de sutimi.', s: { obiecte: [], creta: ['8/100 = opt sutimi', '19/100 = nouăsprezece sutimi', '23/100 = douăzeci și trei de sutimi'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cum citim 60/100?', rostit: 'Cum citim fracția care are numărătorul șaizeci și numitorul o sută?', var: ['șaizeci de sutimi', 'șaizeci de zecimi', 'o sută șaizeci'], corect: 'șaizeci de sutimi', bine: 'Bravo! Numitorul o sută ne spune că sunt sutimi. Șaizeci este peste douăzeci, deci spunem șaizeci de sutimi.', rau: 'Spunem întâi numărătorul, șaizeci, apoi numele părților. Numitorul este o sută, deci sunt sutimi: șaizeci de sutimi.' }, s: { creta: ['60/100 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă colorez tot pătratul?', s: { obiecte: [pat(100)], creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Atunci ai o sută de sutimi, adică tot pătratul. O sută de sutimi formează un întreg, la fel ca zece zecimi.', s: { obiecte: [pat(100), scris('100/100 = 1', 450, 170, 36)] } },
  { c: 'B', q: { text: 'Un ban este ce parte dintr-un leu?', rostit: 'Un leu are o sută de bani. Ce parte dintr-un leu este un singur ban?', var: ['1/100', '1/10', '100/1'], corect: '1/100', bine: 'Corect! Leul are o sută de părți egale, banii. Un ban este o sutime dintr-un leu.', rau: 'Un leu are o sută de bani, deci o sută de părți egale. Un singur ban este o sutime: unu supra o sută.' }, s: { obiecte: [{ ...nota('leu', 1, 312, 130, 36), l: '1 leu = 100 de bani' }] } },
  { c: 'B', poza: 'arata', t: 'Cincizeci de bani sunt cincizeci de sutimi dintr-un leu, adică o jumătate de leu. Iar un centimetru este o sutime dintr-un metru.', s: { obiecte: [], creta: ['1 ban = 1/100 dintr-un leu', '50 de bani = 50/100 dintr-un leu', '1 cm = 1/100 dintr-un metru'], cretaY: 110 } },
  { c: 'B', q: { text: '✏️ Un creion are 15 cm. Ce parte dintr-un metru este?', rostit: 'Un creion are cincisprezece centimetri. Ce parte dintr-un metru este lungimea lui?', var: ['15/100', '15/10', '85/100'], corect: '15/100', bine: 'Bravo! Metrul are o sută de centimetri, deci cincisprezece centimetri sunt cincisprezece sutimi dintr-un metru.', rau: 'Un metru are o sută de centimetri. Creionul are cincisprezece dintre ei: cincisprezece sutimi dintr-un metru.' }, s: { obiecte: [{ k: 'creion', e: '✏️', l: '15 cm', m: 80, x: 312, y: 140 }], creta: [] } },

  // Pe axă
  { cap: 3, c: 'B', poza: 'arata', t: 'Fracțiile au loc și pe axa numerelor. Segmentul dintre zero și unu este întregul. Îl împărțim în zece părți egale, iar fiecare parte este o zecime.', s: { obiecte: axa() } },
  { c: 'B', poza: 'arata', t: 'Ca să marcăm trei zecimi, pornim de la zero și numărăm trei părți spre dreapta. Acolo punem punctul.', s: { obiecte: axa(3, '3/10') } },
  { c: 'B', q: { text: 'Ce fracție este marcată pe axă?', rostit: 'Pe axa de la zero la unu, împărțită în zece părți egale, punctul este la a șaptea gradație după zero. Ce fracție este marcată?', var: ['7/10', '3/10', '7/100'], corect: '7/10', bine: 'Corect! De la zero până la punct sunt șapte părți din zece: șapte zecimi.', rau: 'Numărăm părțile de la zero până la punct: sunt șapte. Axa are zece părți egale, deci punctul arată șapte zecimi.' }, s: { obiecte: axa(7, '?') } },
  { c: 'B', poza: 'bucuros', t: 'După zece părți ajungem la capătul axei, adică la unu. Zece zecimi sunt chiar întregul.', s: { obiecte: axa(10, '10/10 = 1') } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Zecimea este una din zece părți egale, iar sutimea este una din o sută de părți egale. Zece zecimi sau o sută de sutimi fac un întreg.', s: { obiecte: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce sunt zecimea și sutimea.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Zecimea și sutimea', randuri: ['Zecimea: una din zece părți egale ale întregului.', 'Sutimea: una din o sută de părți egale ale întregului.', 'Zece zecimi sau o sută de sutimi formează un întreg.', 'Un ban este o sutime dintr-un leu.', 'Citim: șapte zecimi, douăzeci și trei de sutimi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numitorul arată în câte părți egale am împărțit întregul: zece pentru zecimi, o sută pentru sutimi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Banda are 10 părți egale, 9 sunt colorate. Ce fracție?', 'O bandă are zece părți egale și nouă sunt colorate. Ce fracție este colorată?', '9/10', ['9/100', '1/9']),
    e('Cum se scrie „douăzeci și cinci de sutimi”?', 'Cum se scrie fracția douăzeci și cinci de sutimi?', '25/100', ['25/10', '100/25']),
    e('Câte sutimi formează un întreg?', null, 100, [10, 1]),
    e('Ce parte dintr-un metru este 1 cm?', 'Ce parte dintr-un metru este un centimetru?', '1/100', ['1/10', '10/100'], 'Un metru are o sută de centimetri.'),
    e('Axa de la 0 la 1 are 10 părți egale. Punctul e la a patra gradație. Ce fracție?', 'Axa de la zero la unu are zece părți egale. Punctul este la a patra gradație după zero. Ce fracție arată?', '4/10', ['4/100', '6/10'], 'Numără părțile de la zero până la punct.'),
    e('Din 100 de pătrățele, 64 sunt colorate. Ce parte NU e colorată?', 'Un pătrat are o sută de pătrățele și șaizeci și patru sunt colorate. Ce parte nu este colorată?', '36/100', ['64/100', '36/10'], 'Câte pătrățele mai sunt până la o sută?'),
  ];
}

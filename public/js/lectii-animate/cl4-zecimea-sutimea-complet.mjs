// Matematică, clasa a IV-a (varianta Completă): Zecimea și sutimea, pe larg: diviziunile întregului, pătratul de 100 de pătrățele
// (10 rânduri × 10), un rând = zece sutimi = cât o zecime din pătrat, citirea fracțiilor cu numitorul 100 (sutime e feminin; „de” de la
// douăzeci în sus), partea necolorată până la întreg, marcarea zecimilor pe axa de la 0 la 1; capcanele (zecimi confundate cu sutimi,
// citirea greșită, liniuțele numărate în locul părților); aplicații cu bani, centimetri și elevii unei școli. Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl4-zecimea-sutimea-complet', baza: 'cl4-zecimea-sutimea', titlu: 'Zecimea și sutimea: fracții cu numitorul 10 și 100', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-sutimea'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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
const pat = (k, kk = 'patrat', x = 180, y = 170, m = 230) => ({ k: kk, img: patrat(k), m, h: m, x, y });
const scris = (w, x = 312, y = 230, m = 34) => ({ k: 'scris', w, box: true, bg: '#fde68a', m, x, y });
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const LEU = { ...nota('leu', 1, 140, 120, 36), l: '1 leu = 100 de bani' };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg zecimea și sutimea: cum le desenăm, cum le citim și le scriem, cum le punem pe axă și unde le întâlnim în viața de zi cu zi.' },
  { c: 'C', poza: 'gandeste', t: 'Știu ce este o zecime. De ce am avea nevoie de bucăți și mai mici?' },
  { c: 'B', poza: 'arata', t: 'Pentru că multe întregi se împart firesc în o sută de părți. Un leu are o sută de bani, un metru are o sută de centimetri, iar un secol are o sută de ani.', s: { obiecte: [LEU, { k: 'metru', e: '📏', l: '1 m = 100 cm', m: 70, x: 312, y: 120 }, { k: 'secol', e: '📅', l: '1 secol = 100 de ani', m: 70, x: 484, y: 120 }] } },
  { c: 'B', q: { text: '🍫 Ciocolata are 10 pătrățele egale. Mănânci 3. Ce fracție ai mâncat?', rostit: 'O ciocolată are zece pătrățele egale. Mănânci trei. Ce fracție din ciocolată ai mâncat?', var: ['3/10', '7/10', '3/100'], corect: '3/10', bine: 'Bravo! Trei părți din zece părți egale: trei zecimi. Șapte zecimi sunt pătrățelele rămase.', rau: 'Ciocolata are zece părți egale, deci numitorul este zece. Ai mâncat trei: trei zecimi.' }, s: { obiecte: [ban(3)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când împărțim un întreg în părți egale, obținem diviziuni ale întregului. Zecimea este una din cele zece părți egale. O scriem unu supra zece.', s: { obiecte: [ban(1), scris('1/10'), eticheta('e1', 'o diviziune a întregului: zecimea', 312, 310, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Acum luăm ca întreg un pătrat. Îl împărțim în zece rânduri egale, apoi fiecare rând în zece pătrățele egale. Zece ori zece fac o sută de pătrățele.', s: { obiecte: [pat(0), eticheta('e1', '10 rânduri', 450, 130, '#bfdbfe', 26), eticheta('e2', '10 × 10 = 100', 450, 210, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare pătrățel este o sutime din pătrat: una din cele o sută de părți egale. O scriem cu numitorul o sută: unu supra o sută.', s: { obiecte: [pat(1), scris('1/100', 450, 170, 40)] } },
  { c: 'B', poza: 'arata', t: 'Un rând întreg are zece pătrățele, adică zece sutimi. Dar pătratul are zece rânduri, deci un rând este și o zecime din pătrat. Zece sutimi ocupă cât o zecime.', s: { obiecte: [pat(10), eticheta('e1', '1 rând = 10/100', 450, 130, '#bfdbfe', 28), eticheta('e2', '1 rând = 1/10 din pătrat', 450, 210, '#fed7aa', 24)] } },
  { c: 'B', q: { text: 'Câte sutimi sunt în 3 rânduri întregi?', rostit: 'Câte sutimi sunt în trei rânduri întregi ale pătratului?', var: [30, 3, 13], corect: 30, bine: 'Corect! Fiecare rând are zece sutimi, iar trei ori zece fac treizeci. Trei rânduri înseamnă treizeci de sutimi.', rau: 'Un rând are zece pătrățele. Trei rânduri au trei ori zece, adică treizeci de pătrățele: treizeci de sutimi.' }, s: { obiecte: [pat(30)] } },
  { c: 'B', poza: 'arata', t: 'Cum citim fracțiile cu numitorul o sută? Spunem numărătorul, apoi cuvântul sutimi. Atenție, sutime este un cuvânt feminin: o sutime, două sutimi, douăsprezece sutimi.', s: { obiecte: [], creta: ['1/100 = o sutime', '2/100 = două sutimi', '12/100 = douăsprezece sutimi'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'De la douăzeci în sus adăugăm cuvântul de, ca atunci când numărăm obiecte: douăzeci de sutimi, treizeci și una de sutimi, nouăzeci și nouă de sutimi.', s: { creta: ['1/100 = o sutime', '2/100 = două sutimi', '12/100 = douăsprezece sutimi', '20/100 = douăzeci de sutimi', '31/100 = treizeci și una de sutimi', '99/100 = nouăzeci și nouă de sutimi'], cretaY: 70 } },
  { c: 'B', q: { text: 'Scrie cu cifre: patruzeci și două de sutimi', rostit: 'Cum se scrie cu cifre fracția patruzeci și două de sutimi?', var: ['42/100', '42/10', '24/100'], corect: '42/100', bine: 'Bravo! Numărătorul este patruzeci și doi, iar sutimile au numitorul o sută.', rau: 'Sutimile au numitorul o sută. Sus scriem numărătorul, patruzeci și doi: patruzeci și doi supra o sută.' }, s: { creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Colorează treizeci și cinci de sutimi din pătrat. Cum numeri repede, fără să iei pătrățelele unul câte unul?', s: { obiecte: [pat(0), scris('35/100', 450, 170, 40)] } },
  { c: 'C', poza: 'gandeste', t: 'Colorez trei rânduri întregi, adică treizeci de pătrățele, și încă cinci pătrățele. Treizeci și cinci!', s: { obiecte: [pat(35), scris('35/100', 450, 170, 40)] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Rămân necolorate șaizeci și cinci de pătrățele, adică șaizeci și cinci de sutimi. Treizeci și cinci și cu șaizeci și cinci fac o sută: tot pătratul.', s: { obiecte: [pat(35), eticheta('e1', 'colorat: 35/100', 450, 130, '#bfdbfe', 26), eticheta('e2', 'necolorat: 65/100', 450, 210, GOL, 26)], creta: ['35 + 65 = 100'], cretaY: 320 } },
  { c: 'B', q: { text: 'Ce fracție din pătrat NU este colorată?', rostit: 'Pătratul are cincizeci și opt de pătrățele colorate. Ce fracție din pătrat nu este colorată?', var: ['42/100', '58/100', '42/10'], corect: '42/100', bine: 'Corect! O sută minus cincizeci și opt egal patruzeci și doi. Nu sunt colorate patruzeci și două de sutimi.', rau: 'Tot pătratul are o sută de sutimi. O sută minus cincizeci și opt egal patruzeci și doi: patruzeci și două de sutimi nu sunt colorate.' }, s: { obiecte: [pat(58)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum pe axa numerelor. Segmentul de la zero la unu este întregul, împărțit în zece părți egale. Marchează tu șase zecimi.', s: { obiecte: axa() } },
  { c: 'C', poza: 'gandeste', t: 'Pornesc de la zero și număr șase părți spre dreapta: una, două, trei, patru, cinci, șase. Aici pun punctul.', s: { obiecte: axa(6, '6/10') } },
  { c: 'B', q: { text: 'Ce fracție arată punctul de pe axă?', rostit: 'Punctul de pe axă este cu o singură parte înainte de unu. Ce fracție arată?', var: ['9/10', '1/10', '9/100'], corect: '9/10', bine: 'Bravo! De la zero până la punct sunt nouă părți din zece: nouă zecimi. Până la unu mai lipsește o zecime.', rau: 'Numărăm părțile de la zero: sunt nouă. Axa are zece părți egale, deci punctul arată nouă zecimi.' }, s: { obiecte: axa(9, '?') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: zecimile și sutimile se confundă ușor. Șapte zecimi din pătrat înseamnă șapte rânduri întregi. Șapte sutimi înseamnă doar șapte pătrățele.', s: { obiecte: [pat(70, 'pA', 160, 160, 190), pat(7, 'pB', 464, 160, 190), eticheta('e1', '7/10 din pătrat', 160, 285, '#bfdbfe', 24), eticheta('e2', '7/100 din pătrat', 464, 285, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Ana a colorat 7 rânduri întregi din pătrat. Ce fracție a colorat?', rostit: 'Ana a colorat șapte rânduri întregi din pătratul cu o sută de pătrățele. Ce fracție a colorat?', var: ['70/100', '7/100', '70/10'], corect: '70/100', bine: 'Corect! Șapte rânduri a câte zece fac șaptezeci de pătrățele: șaptezeci de sutimi. Este tot atât cât șapte zecimi din pătrat.', rau: 'Fiecare rând are zece pătrățele, deci șapte rânduri au șaptezeci. Ana a colorat șaptezeci de sutimi, nu șapte.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: citirea. Spunem două sutimi, nu doi sutimi. Și spunem douăzeci și trei de sutimi, fără să uităm cuvântul de.', s: { obiecte: [eticheta('g1', 'doi sutimi', 170, 110, '#fecaca', 26, { tai: true }), eticheta('c1', 'două sutimi', 454, 110, '#bbf7d0', 26), eticheta('g2', 'douăzeci și trei sutimi', 170, 220, '#fecaca', 22, { tai: true }), eticheta('c2', 'douăzeci și trei de sutimi', 454, 220, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e pe axă. De la zero la unu sunt unsprezece liniuțe, dar numai zece părți. Numărăm spațiile dintre liniuțe, nu liniuțele, iar zero este doar punctul de plecare.', s: { obiecte: axa() } },
  { c: 'B', q: { text: 'Pe axa de la 0 la 1 sunt 11 liniuțe. În câte părți egale e împărțită?', rostit: 'Pe axa de la zero la unu sunt unsprezece liniuțe la distanțe egale. În câte părți egale este împărțit segmentul?', var: [10, 11, 9], corect: 10, bine: 'Bravo! Între unsprezece liniuțe sunt zece spații. Fiecare spațiu este o zecime.', rau: 'Numărăm spațiile dintre liniuțe, nu liniuțele. Unsprezece liniuțe închid zece spații: zece părți egale.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La magazin. Un ban este o sutime dintr-un leu. O bomboană de treizeci de bani costă treizeci de sutimi dintr-un leu.', s: { obiecte: [LEU, { k: 'bomb', e: '🍬', l: '30 de bani', m: 70, x: 470, y: 120 }], creta: ['1 ban = 1/100 dintr-un leu', '30 de bani = 30/100 dintr-un leu'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ai 1 leu și cumperi o gumă de 45 de bani. Ce parte din leu îți rămâne?', rostit: 'Ai un leu și cumperi o gumă de patruzeci și cinci de bani. Ce parte din leu îți rămâne?', var: ['55/100', '45/100', '55/10'], corect: '55/100', bine: 'Corect! O sută minus patruzeci și cinci egal cincizeci și cinci. Îți rămân cincizeci și cinci de bani, adică cincizeci și cinci de sutimi dintr-un leu.', rau: 'Leul are o sută de bani. Dai patruzeci și cinci și îți rămân cincizeci și cinci: cincizeci și cinci de sutimi dintr-un leu.' }, s: { obiecte: [LEU, { k: 'guma', e: '🍬', l: '45 de bani', m: 70, x: 470, y: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La croitorie. Pe metrul croitorului, fiecare centimetru este o sutime de metru. Mama taie douăzeci și cinci de centimetri de panglică, adică douăzeci și cinci de sutimi de metru.', s: { obiecte: [{ k: 'metru', e: '📏', l: '1 m = 100 cm', m: 70, x: 180, y: 120 }, { k: 'foarf', e: '✂️', l: '25 cm', m: 70, x: 444, y: 120 }], creta: ['1 cm = 1/100 dintr-un metru', '25 cm = 25/100 dintr-un metru'], cretaY: 250 } },
  { c: 'B', q: { text: '📏 Radu a crescut într-un an 6 cm. Ce parte dintr-un metru este?', rostit: 'Radu a crescut într-un an cu șase centimetri. Ce parte dintr-un metru este?', var: ['6/100', '6/10', '60/100'], corect: '6/100', bine: 'Bravo! Un metru are o sută de centimetri, deci șase centimetri sunt șase sutimi de metru.', rau: 'Un centimetru este o sutime de metru. Șase centimetri sunt șase sutimi dintr-un metru, nu șase zecimi.' }, s: { obiecte: [{ k: 'metru', e: '📏', l: '1 m = 100 cm', m: 70, x: 312, y: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și la școală. Din cei o sută de elevi ai unei școli, treizeci și unu merg la cercul de șah. Spunem că treizeci și una de sutimi dintre elevi joacă șah.', s: { obiecte: [{ k: 'sah', e: '♟️', l: '31 de elevi din 100', m: 70, x: 312, y: 110 }], creta: ['31 de elevi din 100 = 31/100 din elevi'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Zecimea este una din zece părți egale, iar sutimea una din o sută. Un rând de zece sutimi ocupă cât o zecime, iar o sută de sutimi fac un întreg.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte tot ce am învățat despre zecimi și sutimi.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Zecimea și sutimea', randuri: ['Zecimea: una din zece părți egale; numitorul este zece.', 'Sutimea: una din o sută de părți egale; numitorul este o sută.', 'Zece sutimi ocupă cât o zecime; o sută de sutimi fac un întreg.', 'Citim: două sutimi, douăzeci și trei de sutimi.', 'Pe axă numărăm părțile de la zero, nu liniuțele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numitorul arată în câte părți egale am împărțit întregul: zece pentru zecimi, o sută pentru sutimi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Din 100 de pătrățele egale, 13 sunt colorate. Ce fracție?', 'Un pătrat are o sută de pătrățele egale și treisprezece sunt colorate. Ce fracție este colorată?', '13/100', ['13/10', '87/100']),
    b('Cum se scrie „șase zecimi”?', 'Cum se scrie fracția șase zecimi?', '6/10', ['6/100', '10/6']),
    b('Câte zecimi formează un întreg?', null, 10, [100, 1]),
    // mediu
    e('Cum citim 21/100?', 'Cum citim fracția douăzeci și unu supra o sută?', 'douăzeci și una de sutimi', ['douăzeci și una de zecimi', 'două sute unu'], 'Spunem numărătorul, apoi numele părților. De la douăzeci în sus adăugăm cuvântul de.'),
    e('Câți bani înseamnă 75/100 dintr-un leu?', 'Câți bani înseamnă șaptezeci și cinci de sutimi dintr-un leu?', 75, [25, 7], 'Un leu are o sută de bani, iar fiecare ban este o sutime de leu.'),
    e('Axa de la 0 la 1 are 10 părți egale. Punctul e cu 2 părți înainte de 1. Ce fracție?', 'Axa de la zero la unu are zece părți egale. Punctul este cu două părți înainte de unu. Ce fracție arată?', '8/10', ['2/10', '8/100'], 'Unu înseamnă zece zecimi. Cu două părți mai puțin, câte zecimi rămân?'),
    // de gândire
    e('4 rânduri întregi și încă 6 pătrățele din pătratul de 100. Ce fracție?', 'Colorăm patru rânduri întregi și încă șase pătrățele din pătratul cu o sută de pătrățele. Ce fracție am colorat?', '46/100', ['10/100', '64/100'], 'Fiecare rând are zece pătrățele.'),
    e('Dintr-un metru de sfoară tai 38 cm. Ce parte din metru rămâne?', 'Dintr-un metru de sfoară tai treizeci și opt de centimetri. Ce parte din metru rămâne?', '62/100', ['38/100', '62/10'], 'Un metru are o sută de centimetri. Câți centimetri rămân?'),
  ];
}

// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre zecime și sutime – ce știm deja (fracția, numărătorul,
// numitorul, întregul ca fracție echiunitară); zecimea (diviziune a întregului, bandă în zece părți, zece zecimi fac un întreg,
// partea rămasă); sutimea (pătratul de o sută de pătrățele, zece rânduri a câte zece, o sută de sutimi fac un întreg, numărarea
// pe rânduri); legătura zecimi–sutimi (un rând = zece sutimi = o zecime din pătrat, trei zecimi ocupă cât treizeci de sutimi);
// citirea și scrierea fracțiilor cu numitorul 100 (sutime e feminin, „de” de la douăzeci în sus), partea necolorată până la
// întreg; marcarea zecimilor pe axa de la 0 la 1 (jumătatea, sutimile ca pe metrul croitorului); capcane (zecimi confundate cu
// sutimi, citirea, liniuțele numărate în locul părților); aplicații cu bani, centimetri, decimetri și elevi. Programa:
// „diviziuni ale unui întreg: sutime; reprezentări prin desene; fracții cu numitorul egal cu 100; marcarea pe o axă a unor
// părți dintr-un întreg”. Variantele De bază și Completă: cl4-zecimea-sutimea(-complet). Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl4-zecimea-sutimea-integral', baza: 'cl4-zecimea-sutimea', titlu: 'Zecimea și sutimea: fracții cu numitorul 10 și 100', icon: '💯', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-sutimea'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Zecimea', 'Sutimea', 'Zecimi și sutimi', 'Citim și scriem sutimi', 'Pe axa numerelor', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
const ban = (k, n = 10) => ({ k: 'banda', img: banda(n, k), m: 450, h: 60, x: 312, y: 110 });
const pat = (k, kk = 'patrat', x = 180, y = 170, m = 230) => ({ k: kk, img: patrat(k), m, h: m, x, y });
const scris = (w, x = 312, y = 230, m = 34) => ({ k: 'scris', w, box: true, bg: '#fde68a', m, x, y });
const eticheta = (k, w, x, y, bg = '#bfdbfe', m = 22, alt = {}) => ({ k, w, box: true, bg, m, x, y, ...alt });
const LEU = { ...nota('leu', 1, 140, 120, 36), l: '1 leu = 100 de bani' };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre zecime și sutime: ce sunt, cum le desenăm, cum le citim și le scriem, cum le punem pe axă și unde le întâlnim.', s: { obiecte: [{ k: 'em', e: '💯', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu ce este o zecime. De ce am avea nevoie de bucăți și mai mici?' },
  { c: 'B', poza: 'arata', t: 'Pentru că multe lucruri se împart firesc într-o sută de părți. Un leu are o sută de bani, un metru are o sută de centimetri, iar un secol are o sută de ani.', s: { obiecte: [LEU, { k: 'metru', e: '📏', l: '1 m = 100 cm', m: 70, x: 312, y: 120 }, { k: 'secol', e: '📅', l: '1 secol = 100 de ani', m: 70, x: 484, y: 120, cls: 'ingust' }] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim: o fracție arată părți dintr-un întreg împărțit în părți egale. Numitorul, jos, spune în câte părți egale am împărțit. Numărătorul, sus, spune câte părți am luat.', s: { obiecte: [ban(2, 5), scris('2/5', 312, 210, 40), eticheta('e1', 'sus: numărătorul, 2', 160, 300, '#fed7aa', 20), eticheta('e2', 'jos: numitorul, 5', 464, 300, '#bfdbfe', 20)] } },
  { c: 'B', q: { text: '🍫 Ciocolata are 10 pătrățele egale. Mănânci 3. Ce fracție ai mâncat?', rostit: 'Ciocolata are zece pătrățele egale. Mănânci trei. Ce fracție din ciocolată ai mâncat?', var: ['3/10', '10/3', '3/7'], corect: '3/10', bine: 'Bravo! Jos stă numărul tuturor părților, zece, iar sus cele luate, trei: trei zecimi.', rau: 'Numitorul arată toate părțile egale: zece. Numărătorul arată câte ai luat: trei. Deci trei zecimi.' }, s: { obiecte: [ban(3)] } },
  { c: 'B', q: { text: 'Banda are 10 părți egale, toate colorate. Ce fracție este colorată?', rostit: 'Banda are zece părți egale și toate sunt colorate. Ce fracție este colorată?', var: ['10/10', '1/10', '10/1'], corect: '10/10', bine: 'Corect! Zece zecimi: am luat tot întregul. Numărătorul egal cu numitorul înseamnă un întreg.', rau: 'Toate cele zece părți sunt luate: zece zecimi. Când sus și jos e același număr, fracția este un întreg.' }, s: { obiecte: [ban(10)] } },

  // Zecimea
  { cap: 2, c: 'B', poza: 'arata', t: 'Când împărțim un întreg în părți egale, obținem diviziuni ale întregului. Împărțim banda în zece părți egale. Fiecare parte este o zecime. O scriem unu supra zece.', s: { obiecte: [ban(1), scris('1/10'), eticheta('e1', 'o diviziune a întregului: zecimea', 312, 310, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Colorăm șapte părți: șapte zecimi. Necolorate rămân trei zecimi. Împreună fac zece zecimi, adică întregul.', s: { obiecte: [ban(7), eticheta('e1', 'colorat: 7/10', 200, 220, '#fed7aa', 26), eticheta('e2', 'necolorat: 3/10', 424, 220, GOL, 26)], creta: ['7/10 + 3/10 = 10/10 = 1 întreg'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte zecimi formează un întreg?', var: [10, 1, 100], corect: 10, bine: 'Bravo! Zece zecimi fac un întreg.', rau: 'Întregul a fost împărțit în zece părți egale. Toate zece la un loc fac întregul.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Pe o bandă cu 10 părți egale, 4 sunt colorate. Ce fracție NU este colorată?', rostit: 'Pe o bandă cu zece părți egale, patru sunt colorate. Ce fracție nu este colorată?', var: ['6/10', '4/10', '10/4'], corect: '6/10', bine: 'Corect! Zece minus patru fac șase: șase zecimi sunt necolorate.', rau: 'Din zece părți, patru sunt colorate. Rămân zece minus patru, adică șase zecimi.' }, s: { obiecte: [ban(4)] } },

  // Sutimea
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum luăm ca întreg un pătrat. Îl împărțim în zece rânduri egale, apoi fiecare rând în zece pătrățele egale. Zece ori zece fac o sută de pătrățele.', s: { obiecte: [pat(0), eticheta('e1', '10 rânduri', 450, 130, '#bfdbfe', 26), eticheta('e2', '10 × 10 = 100', 450, 210, '#fde68a', 30)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Fiecare pătrățel este o sutime din pătrat: una din cele o sută de părți egale. O scriem cu numitorul o sută: unu supra o sută.', s: { obiecte: [pat(1), scris('1/100', 450, 170, 40)] } },
  { c: 'B', poza: 'arata', t: 'Dacă le colorăm pe toate, avem o sută de sutimi, adică tot pătratul. O sută de sutimi fac un întreg.', s: { obiecte: [pat(100), scris('100/100 = 1', 450, 170, 34)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar ca să număr pătrățelele colorate, trebuie să le iau pe toate, unul câte unul?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Numeri rândurile pline, câte zece, apoi pătrățelele rămase. Aici sunt două rânduri pline și încă trei pătrățele: douăzeci și trei de sutimi.', s: { obiecte: [pat(23), scris('20 + 3 = 23', 450, 170, 32)] } },
  { c: 'B', q: { text: 'Ce fracție din pătrat este colorată?', rostit: 'Sunt colorate patru rânduri pline și încă șase pătrățele. Ce fracție din pătrat este colorată?', var: ['46/100', '46/10', '10/46'], corect: '46/100', bine: 'Bravo! Patruzeci și șase de pătrățele dintr-o sută: patruzeci și șase de sutimi.', rau: 'Patru rânduri a câte zece fac patruzeci, plus șase fac patruzeci și șase. Pătratul are o sută de pătrățele: patruzeci și șase de sutimi.' }, s: { obiecte: [pat(46)] } },

  // Zecimi și sutimi
  { cap: 4, c: 'B', poza: 'arata', t: 'Un rând întreg are zece pătrățele, adică zece sutimi. Dar pătratul are zece rânduri, deci un rând este și o zecime din pătrat. Zece sutimi ocupă cât o zecime.', s: { obiecte: [pat(10), eticheta('e1', '1 rând = 10/100', 450, 130, '#bfdbfe', 28), eticheta('e2', '1 rând = 1/10 din pătrat', 450, 210, '#fed7aa', 24)] } },
  { c: 'B', q: { text: 'Câte sutimi sunt în 3 rânduri întregi?', rostit: 'Câte sutimi sunt în trei rânduri întregi ale pătratului?', var: [30, 3, 300], corect: 30, bine: 'Corect! Trei rânduri a câte zece pătrățele fac treizeci de sutimi.', rau: 'Fiecare rând are zece pătrățele. Trei rânduri au trei ori zece, adică treizeci de sutimi.' }, s: { obiecte: [pat(30)] } },
  { c: 'B', poza: 'arata', t: 'Trei rânduri sunt trei zecimi din pătrat. Așadar trei zecimi și treizeci de sutimi ocupă aceeași parte din întreg.', s: { obiecte: [pat(30), eticheta('e1', '3 rânduri = 3/10', 450, 130, '#fed7aa', 26), eticheta('e2', '30 de pătrățele = 30/100', 450, 210, '#bfdbfe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Am prins ideea! Șapte zecimi înseamnă șapte rânduri, deci ocupă cât șaptezeci de sutimi.' },
  { c: 'B', q: { text: '5/10 din pătrat ocupă cât … sutimi?', rostit: 'Cinci zecimi din pătrat ocupă cât câte sutimi?', var: [50, 5, 15], corect: 50, bine: 'Corect! Cinci rânduri înseamnă cincizeci de pătrățele: cincizeci de sutimi, adică jumătate din pătrat.', rau: 'O zecime este un rând de zece pătrățele. Cinci rânduri au cincizeci de pătrățele: cincizeci de sutimi.' }, s: { obiecte: [pat(50)] } },

  // Citim și scriem sutimi
  { cap: 5, c: 'B', poza: 'arata', t: 'Cum citim fracțiile cu numitorul o sută? Spunem numărătorul, apoi cuvântul sutimi. Atenție, sutime este un cuvânt feminin, ca zecime: o sutime, două sutimi, douăsprezece sutimi.', s: { obiecte: [], creta: ['1/100 = o sutime', '2/100 = două sutimi', '12/100 = douăsprezece sutimi'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'De la douăzeci în sus adăugăm cuvântul de, ca atunci când numărăm obiecte: douăzeci de sutimi, treizeci și una de sutimi, nouăzeci și nouă de sutimi.', s: { creta: ['1/100 = o sutime', '2/100 = două sutimi', '12/100 = douăsprezece sutimi', '20/100 = douăzeci de sutimi', '31/100 = treizeci și una de sutimi', '99/100 = nouăzeci și nouă de sutimi'] } },
  { c: 'B', poza: 'arata', t: 'La scriere, numărul spus întâi este numărătorul și stă sus. Cuvântul sutimi ne spune că jos, la numitor, scriem o sută.', s: { creta: ['șaizeci și cinci de sutimi → 65/100', 'sus: 65    jos: 100'], cretaY: 120 } },
  { c: 'B', q: { text: 'Scrie cu cifre: patruzeci și două de sutimi', rostit: 'Cum scriem cu cifre fracția patruzeci și două de sutimi?', var: ['42/100', '42/10', '100/42'], corect: '42/100', bine: 'Bravo! Numărătorul patruzeci și doi stă sus, iar numitorul o sută stă jos.', rau: 'Sutimi înseamnă numitorul o sută, jos. Sus scriem cât am luat: patruzeci și doi.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Cum citim 21/100?', rostit: 'Cum citim fracția douăzeci și unu supra o sută?', var: ['douăzeci și una de sutimi', 'douăzeci și unu sutimi', 'douăzeci și una zecimi'], corect: 'douăzeci și una de sutimi', bine: 'Corect! Sutimea e feminină, deci spunem una, și de la douăzeci în sus adăugăm de.', rau: 'Spunem douăzeci și una, pentru că sutime e feminin, apoi de sutimi, pentru că numărul trece de douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Mai privim și partea necolorată. Aici sunt colorate treizeci și cinci de sutimi. Necolorate rămân șaizeci și cinci de sutimi. Împreună fac o sută de sutimi: tot pătratul.', s: { obiecte: [pat(35), eticheta('e1', 'colorat: 35/100', 450, 130, '#bfdbfe', 26), eticheta('e2', 'necolorat: 65/100', 450, 210, GOL, 26)], creta: ['35 + 65 = 100'], cretaY: 320 } },
  { c: 'B', q: { text: 'Sunt colorate 58/100. Ce fracție din pătrat NU este colorată?', rostit: 'Sunt colorate cincizeci și opt de sutimi. Ce fracție din pătrat nu este colorată?', var: ['42/100', '58/100', '52/100'], corect: '42/100', bine: 'Bravo! O sută minus cincizeci și opt fac patruzeci și doi: patruzeci și două de sutimi.', rau: 'Tot pătratul are o sută de sutimi. O sută minus cincizeci și opt fac patruzeci și doi.' }, s: { obiecte: [pat(58)], creta: [] } },

  // Pe axa numerelor
  { cap: 6, c: 'B', poza: 'arata', t: 'Părțile unui întreg se pot marca și pe axa numerelor. Segmentul de la zero la unu este întregul. Îl împărțim în zece părți egale: fiecare parte este o zecime.', s: { obiecte: axa() } },
  { c: 'C', poza: 'gandeste', t: 'Ca să marchez șase zecimi, pornesc de la zero și număr șase părți spre dreapta. Aici pun punctul.', s: { obiecte: axa(6, '6/10') } },
  { c: 'B', poza: 'arata', t: 'Bine! Punctul din mijloc este cinci zecimi, adică jumătate din întreg. Iar la capăt, zece zecimi ajung exact la unu.', s: { obiecte: axa(5, '5/10'), creta: ['5/10 = jumătate', '10/10 = 1'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce fracție arată punctul de pe axă?', rostit: 'Punctul este la a noua liniuță după zero. Ce fracție arată?', var: ['9/10', '1/9', '9/100'], corect: '9/10', bine: 'Corect! Nouă părți din cele zece: nouă zecimi. Mai lipsește o zecime până la unu.', rau: 'Numără părțile de la zero până la punct: nouă. Întregul are zece părți, deci nouă zecimi.' }, s: { obiecte: axa(9, '?'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Dacă fiecare zecime de pe axă o împărțim tot în zece, întregul are o sută de părți: sutimi. Așa arată metrul croitorului: o sută de centimetri, iar fiecare centimetru este o sutime de metru.', s: { obiecte: [{ k: 'metru', e: '📏', l: '1 m = 100 cm', m: 80, x: 312, y: 110 }], creta: ['1 zecime împărțită în 10 → 10 sutimi', '1 cm = 1/100 dintr-un metru'], cretaY: 220 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: zecimile și sutimile se confundă ușor. Șapte zecimi din pătrat înseamnă șapte rânduri întregi. Șapte sutimi înseamnă doar șapte pătrățele.', s: { obiecte: [pat(70, 'pA', 160, 160, 190), pat(7, 'pB', 464, 160, 190), eticheta('e1', '7/10 din pătrat', 160, 285, '#bfdbfe', 24), eticheta('e2', '7/100 din pătrat', 464, 285, '#bfdbfe', 24)], creta: [] } },
  { c: 'B', q: { text: 'Ana a colorat 7 rânduri întregi din pătrat. Ce fracție a colorat, în sutimi?', rostit: 'Ana a colorat șapte rânduri întregi din pătratul de o sută. Ce fracție a colorat, scrisă în sutimi?', var: ['70/100', '7/100', '17/100'], corect: '70/100', bine: 'Bravo! Șapte rânduri a câte zece fac șaptezeci de pătrățele: șaptezeci de sutimi, cât șapte zecimi.', rau: 'Un rând are zece pătrățele. Șapte rânduri au șaptezeci, deci șaptezeci de sutimi, nu șapte.' } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: citirea. Spunem două sutimi, nu doi sutimi. Și spunem douăzeci și trei de sutimi, fără să uităm cuvântul de.', s: { obiecte: [eticheta('g1', 'doi sutimi', 170, 110, '#fecaca', 26, { tai: true }), eticheta('c1', 'două sutimi', 454, 110, '#bbf7d0', 26), eticheta('g2', 'douăzeci și trei sutimi', 170, 220, '#fecaca', 22, { tai: true, cls: 'ingust' }), eticheta('c2', 'douăzeci și trei de sutimi', 454, 220, '#bbf7d0', 22, { cls: 'ingust' })] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană e pe axă. De la zero la unu sunt unsprezece liniuțe, dar numai zece părți. Numărăm spațiile dintre liniuțe, nu liniuțele, iar zero este doar punctul de plecare.', s: { obiecte: axa() } },
  { c: 'B', q: { text: 'Pe axa de la 0 la 1 sunt 11 liniuțe. În câte părți egale e împărțită?', rostit: 'Pe axa de la zero la unu sunt unsprezece liniuțe, la distanțe egale. În câte părți egale este împărțită?', var: [10, 11, 12], corect: 10, bine: 'Corect! Între unsprezece liniuțe sunt zece spații, deci zece părți: zecimi.', rau: 'Numără spațiile dintre liniuțe, nu liniuțele. Unsprezece liniuțe au între ele zece spații.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La magazin. Un ban este o sutime dintr-un leu. O bomboană de treizeci de bani costă treizeci de sutimi dintr-un leu.', s: { obiecte: [LEU, { k: 'bomb', e: '🍬', l: '30 de bani', m: 70, x: 470, y: 120 }], creta: ['1 ban = 1/100 dintr-un leu', '30 de bani = 30/100 dintr-un leu'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ai 1 leu și cumperi o gumă de 45 de bani. Ce parte din leu îți rămâne?', rostit: 'Ai un leu și cumperi o gumă de patruzeci și cinci de bani. Ce parte din leu îți rămâne?', var: ['55/100', '45/100', '65/100'], corect: '55/100', bine: 'Bravo! O sută de bani minus patruzeci și cinci fac cincizeci și cinci: cincizeci și cinci de sutimi dintr-un leu.', rau: 'Leul are o sută de bani. O sută minus patruzeci și cinci fac cincizeci și cinci de bani, adică cincizeci și cinci de sutimi.' }, s: { obiecte: [LEU, { k: 'guma', e: '🍬', l: '45 de bani', m: 70, x: 470, y: 120 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'La croitorie. Un centimetru este o sutime de metru, iar un decimetru, adică zece centimetri, este o zecime de metru. Douăzeci și cinci de centimetri de panglică sunt douăzeci și cinci de sutimi de metru.', s: { obiecte: [{ k: 'metru', e: '📏', l: '1 m = 10 dm = 100 cm', m: 70, x: 180, y: 120 }, { k: 'foarf', e: '✂️', l: '25 cm', m: 70, x: 444, y: 120 }], creta: ['1 cm = 1/100 dintr-un metru', '1 dm = 1/10 dintr-un metru', '25 cm = 25/100 dintr-un metru'], cretaY: 230 } },
  { c: 'B', q: { text: '📏 Radu a crescut într-un an 6 cm. Ce parte dintr-un metru este?', rostit: 'Radu a crescut într-un an șase centimetri. Ce parte dintr-un metru este?', var: ['6/100', '6/10', '1/6'], corect: '6/100', bine: 'Corect! Un metru are o sută de centimetri, deci șase centimetri sunt șase sutimi de metru.', rau: 'Metrul are o sută de centimetri. Șase centimetri sunt șase dintr-o sută: șase sutimi.' }, s: { obiecte: [{ k: 'metru', e: '📏', l: '1 m = 100 cm', m: 70, x: 312, y: 120 }], creta: [] } },
  { c: 'B', q: { text: 'O sfoară are 3 dm. Ce parte dintr-un metru este?', rostit: 'O sfoară are trei decimetri. Ce parte dintr-un metru este?', var: ['3/10', '3/100', '30/10'], corect: '3/10', bine: 'Bravo! Un metru are zece decimetri, deci trei decimetri sunt trei zecimi de metru. Adică treizeci de sutimi, cât treizeci de centimetri.', rau: 'Un metru are zece decimetri. Trei decimetri sunt trei din zece: trei zecimi.' } },
  { c: 'B', poza: 'arata', t: 'Și la școală. Dintre o sută de elevi, treizeci și unu merg la cercul de șah. Spunem că treizeci și una de sutimi dintre elevi joacă șah.', s: { obiecte: [{ k: 'sah', e: '♟️', l: '31 de elevi din 100', m: 70, x: 312, y: 110 }], creta: ['31 de elevi din 100 = 31/100 din elevi'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Zecimea este una din zece părți egale, iar sutimea una dintr-o sută. Zece sutimi ocupă cât o zecime, iar o sută de sutimi fac un întreg.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Zecimea: una din zece părți egale ale întregului; numitorul este zece.', 'Sutimea: una dintr-o sută de părți egale; numitorul este o sută.', 'Zece zecimi fac un întreg; o sută de sutimi fac un întreg.', 'Zece sutimi ocupă cât o zecime: un rând din pătratul de o sută.', 'Citim: două sutimi, douăzeci și una de sutimi.', 'Pe axa de la zero la unu numărăm părțile, nu liniuțele.', 'Un ban e o sutime de leu; un centimetru e o sutime de metru.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Zecimea este una din cele 10 părți egale ale unui întreg: 1/10. Zece zecimi fac un întreg (10/10 = 1).',
    'Sutimea este una din cele 100 de părți egale ale unui întreg: 1/100. O sută de sutimi fac un întreg (100/100 = 1).',
    'Pătratul de 100 are 10 rânduri a câte 10 pătrățele. Un rând = 10/100 = 1/10 din pătrat; 3/10 ocupă cât 30/100.',
    'Citim: o sutime, două sutimi, douăsprezece sutimi; de la 20 în sus cu „de”: 20/100 = douăzeci de sutimi, 21/100 = douăzeci și una de sutimi.',
    'Partea necolorată completează întregul: 35/100 colorat, 65/100 necolorat (35 + 65 = 100).',
    'Pe axa de la 0 la 1 împărțită în 10 părți, fiecare parte este o zecime; numărăm spațiile, nu liniuțele.',
    '1 ban = 1/100 dintr-un leu; 1 cm = 1/100 dintr-un metru; 1 dm = 1/10 dintr-un metru.',
  ],
  cuvinte: [
    { cuvant: 'zecime', sens: 'una din zece părți egale ale unui întreg' },
    { cuvant: 'sutime', sens: 'una dintr-o sută de părți egale ale unui întreg' },
    { cuvant: 'diviziune a întregului', sens: 'partea obținută când împărțim întregul în părți egale' },
    { cuvant: 'axa numerelor', sens: 'o dreaptă pe care numerele stau în ordine, la distanțe egale' },
  ],
  intrebari: [
    { q: 'Scrie cu cifre: „treizeci și șapte de sutimi”.', r: '37/100' },
    { q: 'Câte sutimi ocupă cât 4 zecimi?', r: '40 de sutimi (40/100)' },
    { q: 'Ai 1 leu și cheltuiești 70 de bani. Ce parte din leu îți rămâne?', r: '30/100 (30 de bani)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Zecimea este una din zece părți egale, iar sutimea una dintr-o sută. Un rând din pătratul de o sută are zece sutimi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte zecimi formează un întreg?', 'Câte zecimi formează un întreg?', 10, [100, 1], 'Întregul împărțit în zece părți egale.'),
    e('Câte sutimi formează un întreg?', 'Câte sutimi formează un întreg?', 100, [10, 1000], 'Întregul împărțit într-o sută de părți egale.'),
    e('Cum se scrie „șase zecimi”?', 'Cum se scrie cu cifre fracția șase zecimi?', '6/10', ['6/100', '10/6'], 'Zecimi înseamnă numitorul zece.'),
    e('Din 100 de pătrățele egale, 13 sunt colorate. Ce fracție?', 'Dintr-un pătrat cu o sută de pătrățele egale, treisprezece sunt colorate. Ce fracție este colorată?', '13/100', ['13/10', '87/100'], 'Jos scrii toate pătrățelele, sus pe cele colorate.'),
    // mediu
    e('Cum citim 21/100?', 'Cum citim fracția douăzeci și unu supra o sută?', 'douăzeci și una de sutimi', ['douăzeci și unu sutimi', 'douăzeci și una zecimi'], 'Sutime e feminin, iar după douăzeci spunem de.'),
    e('Câți bani înseamnă 75/100 dintr-un leu?', 'Câți bani înseamnă șaptezeci și cinci de sutimi dintr-un leu?', 75, [25, 750], 'Un leu are o sută de bani, deci o sutime este un ban.'),
    e('4 rânduri întregi și încă 6 pătrățele din pătratul de 100. Ce fracție?', 'Din pătratul de o sută sunt colorate patru rânduri întregi și încă șase pătrățele. Ce fracție este colorată?', '46/100', ['10/100', '4/100'], 'Fiecare rând are zece pătrățele.'),
    e('2/10 din pătrat ocupă cât…', 'Două zecimi din pătratul de o sută ocupă cât câte sutimi?', '20/100', ['2/100', '12/100'], 'O zecime este un rând de zece pătrățele.'),
    e('Axa de la 0 la 1 are 10 părți egale. Punctul e cu 2 părți înainte de 1. Ce fracție?', 'Axa de la zero la unu are zece părți egale. Punctul este cu două părți înainte de unu. Ce fracție arată?', '8/10', ['2/10', '12/10'], 'Unu înseamnă zece zecimi. Scade cele două părți.'),
    // de gândire
    e('Dintr-un metru de sfoară tai 38 cm. Ce parte din metru rămâne?', 'Dintr-un metru de sfoară tai treizeci și opt de centimetri. Ce parte din metru rămâne?', '62/100', ['38/100', '72/100'], 'Un metru are o sută de centimetri.'),
    e('O panglică are 7 dm. Ce parte dintr-un metru este, în sutimi?', 'O panglică are șapte decimetri. Ce parte dintr-un metru este, scrisă în sutimi?', '70/100', ['7/100', '17/100'], 'Un decimetru are zece centimetri, adică zece sutimi de metru.'),
    e('Sunt colorate 9 rânduri întregi. Câte pătrățele mai trebuie colorate ca să fie tot pătratul?', 'Din pătratul de o sută sunt colorate nouă rânduri întregi. Câte pătrățele mai trebuie colorate ca să fie colorat tot pătratul?', 10, [1, 91], 'Nouă rânduri au nouăzeci de pătrățele. Cât mai lipsește până la o sută?'),
    e('Pe axă, punctul A arată 3/10, iar punctul B e cu 4 părți mai la dreapta. Ce fracție arată B?', 'Pe axa de la zero la unu, punctul A arată trei zecimi, iar punctul B este cu patru părți mai la dreapta. Ce fracție arată punctul B?', '7/10', ['4/10', '1/10'], 'Pornește de la trei zecimi și mai numără patru părți.'),
  ];
}

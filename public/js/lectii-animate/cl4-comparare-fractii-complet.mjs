// Matematică, clasa a IV-a (varianta Completă): Compararea și ordonarea fracțiilor, pe larg: semnele de comparare, regula numitorului comun
// (recapitulare), regula numărătorului comun (numitorul mai mic înseamnă părți mai mari), fracțiile subunitare, echiunitare și supraunitare
// față de întreg, întregul ca punte între două fracții, ordonarea crescătoare și descrescătoare, fracția aflată între alte două, proba citind
// semnul; capcanele (numitorul mare luat drept fracție mare, doar numărătorii comparați, întregi diferiți); aplicații: crosul școlii, pizza.
// Fără aducere la același numitor. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-fractii-complet', baza: 'cl4-comparare-fractii', titlu: 'Compararea și ordonarea fracțiilor', icon: '🥧', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-fractii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, vb) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${corp}</svg>`)}`;
const GOL = '#fef3c7', W = 230, SPATIU = 12;
// fracția k/n desenată pe benzi la fel de lungi (fiecare bandă = un întreg, împărțit în n părți egale);
// dacă k > n, se desenează încă o bandă alături; primele k părți sunt colorate
const benzi = (n, k, f) => {
  const intregi = Math.max(1, Math.ceil(k / n)), L = intregi * W + (intregi - 1) * SPATIU;
  const parti = Array.from({ length: intregi * n }, (_, i) => {
    const j = Math.floor(i / n), p = i % n;
    return `<rect x="${j * (W + SPATIU) + (p * W) / n + 1}" y="2" width="${W / n - 2}" height="36" rx="3" fill="${i < k ? f : GOL}" stroke="#7c2d12" stroke-width="2"/>`;
  });
  return { img: svg(parti.join(''), `0 0 ${L} 40`), L };
};
// un rând pe tablă: fracția scrisă în stânga (cu numele dedesubt), apoi benzile, aliniate la stânga (x = 100)
const fr = (key, n, k, y, { nume, f = '#f97316', lum = false } = {}) => {
  const { img, L } = benzi(n, k, f);
  return [{ k: `f${key}`, w: `${k}/${n}`, box: true, bg: '#fde68a', m: 26, x: 52, y, l: nume, lumina: lum }, { k: `b${key}`, img, m: L, h: 40, x: 100 + L / 2, y }];
};
// mai multe fracții (numărător, numitor), una sub alta; `ordine` = în ce ordine le așezăm (indicii din listă)
const lista = (p, fractii, ordine = fractii.map((_, i) => i), f = '#60a5fa') => fractii.flatMap(([k, n], i) => fr(`${p}${i}`, n, k, 60 + ordine.indexOf(i) * 66, { f }));
const PATRU = [[4, 5], [4, 9], [4, 7], [4, 10]];
const ZECIMI = [[7, 10], [3, 10], [10, 10], [12, 10]];
const CROS = (lum = null) => [['Ana', 4, 3], ['Bogdan', 8, 3], ['Carla', 4, 4]].flatMap(([nume, n, k], i) => fr(`c${i}`, n, k, 100 + i * 90, { nume, f: '#22c55e', lum: lum === i }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să comparăm și să ordonăm fracții: cu același numitor, cu același numărător și față de întreg. La final le folosim la crosul școlii.' },
  { c: 'C', poza: 'gandeste', t: 'Semnele mai mic, mai mare și egal le știu de la numere. Merg și la fracții?' },
  { c: 'B', poza: 'arata', t: 'Da, exact la fel: vârful semnului arată spre fracția mai mică. Și ne amintim regula din clasa a treia: la același numitor, este mai mare fracția cu numărătorul mai mare.', s: { obiecte: [], creta: ['5/8 > 3/8', '3/8 < 5/8', 'vârful arată spre fracția mai mică'], cretaY: 110 } },
  { c: 'B', q: { text: '2/7 … 5/7. Ce semn punem?', rostit: 'Compară două șeptimi cu cinci șeptimi. Ce semn punem între ele?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Numitorul este același, șapte, iar doi este mai mic decât cinci.', rau: 'Numitorii sunt egali, deci comparăm numărătorii. Doi este mai mic decât cinci: punem semnul mai mic.' }, s: { obiecte: [...fr('a', 7, 2, 120), ...fr('b', 7, 5, 220)], creta: ['2/7 … 5/7'], cretaY: 300 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum ceva nou. Luăm trei benzi la fel de lungi. Pe prima o împărțim în două părți egale, pe a doua în patru, pe a treia în opt. Din fiecare colorăm o singură parte.', s: { obiecte: [...fr('h', 2, 1, 90), ...fr('p', 4, 1, 170), ...fr('o', 8, 1, 250)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Vezi? Cu cât numitorul este mai mare, cu atât bucata este mai mică. O doime este mai mare decât o pătrime, iar o pătrime este mai mare decât o optime.', s: { creta: ['1/2 > 1/4 > 1/8'], cretaY: 320 } },
  { c: 'B', poza: 'bucuros', t: 'Iată regula pentru același numărător: este mai mare fracția cu numitorul mai mic. Trei pătrimi este mai mare decât trei optimi. Avem tot câte trei bucăți, dar pătrimile sunt mai mari.', s: { obiecte: [...fr('a', 4, 3, 100, { lum: true }), ...fr('b', 8, 3, 180)], creta: ['3/4 > 3/8', '!același numărător: numitorul mai mic → fracția mai mare'], cretaY: 250 } },
  { c: 'B', q: { text: '3/5 … 3/10. Ce semn punem?', rostit: 'Compară trei cincimi cu trei zecimi. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Numărătorii sunt egali. Cincimile sunt mai mari decât zecimile, deci trei cincimi este mai mare.', rau: 'La același numărător, mai mare este fracția cu numitorul mai mic. Cinci este mai mic decât zece, deci trei cincimi este mai mare: punem semnul mai mare.' }, s: { obiecte: [...fr('a', 5, 3, 120), ...fr('b', 10, 3, 220)], creta: ['3/5 … 3/10'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum comparăm cu întregul. Fracția cu numărătorul mai mic decât numitorul se numește subunitară: este mai mică decât un întreg. Cea cu numărătorul egal cu numitorul se numește echiunitară: este egală cu un întreg.', s: { obiecte: [...fr('s', 6, 4, 90, { nume: 'subunitară', f: '#22c55e' }), ...fr('e', 6, 6, 180, { nume: 'echiunitară', f: '#22c55e' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Fracția cu numărătorul mai mare decât numitorul se numește supraunitară: este mai mare decât un întreg. Nouă șesimi înseamnă o bandă plină și încă trei șesimi.', s: { obiecte: [...fr('s', 6, 4, 90, { nume: 'subunitară', f: '#22c55e' }), ...fr('e', 6, 6, 180, { nume: 'echiunitară', f: '#22c55e' }), ...fr('u', 6, 9, 270, { nume: 'supraunitară', f: '#22c55e' })], creta: ['4/6 < 1     6/6 = 1     9/6 > 1'], cretaY: 345 } },
  { c: 'B', q: { text: '9/10 … 1. Ce semn punem?', rostit: 'Compară nouă zecimi cu un întreg. Ce semn punem?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Numărătorul nouă este mai mic decât numitorul zece. Fracția este subunitară, deci mai mică decât un întreg.', rau: 'Un întreg înseamnă zece zecimi. Nouă zecimi nu ajunge până acolo, deci punem semnul mai mic.' }, s: { obiecte: fr('a', 10, 9, 150, { f: '#22c55e' }), creta: ['9/10 … 1'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Întregul ne ajută și ca punte. Patru cincimi și șapte șesimi nu au la fel nici numitorul, nici numărătorul. Dar patru cincimi este sub un întreg, iar șapte șesimi trece de el. Deci patru cincimi este mai mică.', s: { obiecte: [...fr('a', 5, 4, 120), ...fr('b', 6, 7, 220)], creta: ['4/5 < 1 < 7/6'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Acum ordonăm fracții cu același numărător: patru cincimi, patru noimi, patru șeptimi și patru zecimi. Ordinea crescătoare începe cu cea mai mică, adică cu numitorul cel mai mare.', s: { obiecte: lista('q', PATRU), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așezăm numitorii de la mare la mic: zece, nouă, șapte, cinci. Ordinea crescătoare este: patru zecimi, patru noimi, patru șeptimi, patru cincimi.', s: { obiecte: lista('q', PATRU, [3, 1, 2, 0]), creta: ['4/10 < 4/9 < 4/7 < 4/5'], cretaY: 330 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu scriu pe tablă. Compară cinci optimi cu cinci șesimi.', s: { obiecte: [], creta: ['5/8 … 5/6'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Numărătorii sunt egali, cinci. Șesimile sunt mai mari decât optimile, deci cinci optimi este mai mic decât cinci șesimi.', s: { obiecte: [...fr('a', 8, 5, 120), ...fr('b', 6, 5, 220, { lum: true })], creta: ['5/8 < 5/6'], cretaY: 300 } },
  { c: 'B', poza: 'bucuros', t: 'Corect, iar benzile o arată. Acum fă proba: citește cu voce tare ce ai scris. Cinci optimi este mai mic decât cinci șesimi. Sună adevărat și se vede pe desen.' },
  { c: 'B', poza: 'arata', t: 'Încă una. Ordonează descrescător, de la cea mai mare la cea mai mică: șapte zecimi, trei zecimi, zece zecimi și douăsprezece zecimi.', s: { obiecte: lista('z', ZECIMI), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Numitorul este același, zece. Numărătorii, de la mare la mic: doisprezece, zece, șapte, trei. Deci douăsprezece zecimi, zece zecimi, șapte zecimi, trei zecimi.', s: { obiecte: lista('z', ZECIMI, [2, 3, 1, 0]), creta: ['12/10 > 10/10 > 7/10 > 3/10'], cretaY: 330 } },
  { c: 'B', q: { text: 'Care fracție stă între 1/4 și 1/2?', rostit: 'Care fracție stă între o pătrime și o doime?', var: ['1/3', '1/5', '1/8'], corect: '1/3', bine: 'Bravo! Numărătorii sunt egali, unu. Numitorul trei este între doi și patru, deci o treime stă între o pătrime și o doime.', rau: 'La numărătorul unu, numitorul trebuie să fie între doi și patru. Acesta este trei: o treime.' }, s: { obiecte: [], creta: ['1/4 < ? < 1/2'], cretaY: 150 } },
  { c: 'B', q: { text: 'Crescător: 3/2, 2/3, 3/3. Care este la mijloc?', rostit: 'Ordonăm crescător trei doimi, două treimi și trei treimi. Care fracție este la mijloc?', var: ['3/3', '2/3', '3/2'], corect: '3/3', bine: 'Corect! Două treimi este sub un întreg, trei treimi este exact un întreg, iar trei doimi trece de întreg.', rau: 'Comparăm fiecare fracție cu întregul. Două treimi este mai mică, trei doimi este mai mare, iar trei treimi este chiar întregul, la mijloc.' }, s: { creta: ['3/2   2/3   3/3'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: unii cred că un numitor mai mare înseamnă o fracție mai mare. Matei a scris că o zecime este mai mare decât o pătrime.', s: { obiecte: [], creta: ['Matei: 1/10 > 1/4'], cretaY: 150 } },
  { c: 'B', q: { text: 'Matei: 1/10 > 1/4. Are dreptate?', rostit: 'Matei a scris că o zecime este mai mare decât o pătrime. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Când împărțim întregul în zece, fiecare bucată iese mai mică decât atunci când îl împărțim în patru. O zecime este mai mică decât o pătrime.', rau: 'Nu are dreptate. Când tăiem întregul în zece, bucățile ies mai mici decât când îl tăiem în patru. Corect este: o zecime mai mică decât o pătrime.' }, s: { obiecte: [...fr('a', 10, 1, 120), ...fr('b', 4, 1, 200)], creta: ['Matei: 1/10 > 1/4', 'corect: 1/10 < 1/4'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: comparăm doar numărătorii, deși numitorii sunt diferiți. Două zecimi are numărătorul doi, iar o doime are numărătorul unu. Dar uite benzile!', s: { obiecte: [...fr('a', 10, 2, 120), ...fr('b', 2, 1, 220)], creta: [] } },
  { c: 'B', q: { text: 'Care e mai mare: 2/10 sau 1/2?', rostit: 'Care fracție este mai mare: două zecimi sau o doime?', var: ['1/2', '2/10'], corect: '1/2', bine: 'Bravo! O doime este jumătate din bandă, iar două zecimi abia două bucăți mici. Când nu avem nimic la fel, desenăm benzi la fel de lungi și privim.', rau: 'Uită-te la benzi: o doime acoperă jumătate din bandă, iar două zecimi mult mai puțin. Numărătorul mai mare nu ajută dacă bucățile sunt mai mici.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întregii trebuie să fie la fel de mari. Un sfert dintr-un pepene mare poate fi mai mult decât o jumătate dintr-un măr. Comparăm fracțiile doar pentru întregi egali.', s: { obiecte: [{ k: 'pep', e: '🍉', l: '1/4 dintr-un pepene', m: 120, x: 180, y: 140 }, { k: 'mar', e: '🍎', l: '1/2 dintr-un măr', m: 50, x: 444, y: 160 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La crosul școlii, toți aleargă pe același traseu. După zece minute, Ana a parcurs trei pătrimi din traseu, Bogdan trei optimi, iar Carla patru pătrimi, adică tot traseul.', s: { obiecte: CROS() } },
  { c: 'B', q: { text: 'Cine a parcurs cel mai puțin din traseu?', var: ['Bogdan', 'Ana', 'Carla'], corect: 'Bogdan', bine: 'Corect! Trei optimi este mai puțin decât trei pătrimi, pentru că optimile sunt bucăți mai mici. Iar Carla a terminat traseul.', rau: 'Ana și Bogdan au câte trei bucăți, dar optimile sunt mai mici decât pătrimile. Bogdan, cu trei optimi, a parcurs cel mai puțin.' }, s: { obiecte: CROS(1) } },
  { c: 'B', poza: 'arata', t: 'Ordinea descrescătoare este: Carla, cu un întreg, apoi Ana, cu trei pătrimi, apoi Bogdan, cu trei optimi. Carla și Ana au același numitor, patru, iar Ana și Bogdan au același numărător, trei.', s: { obiecte: CROS(), creta: ['4/4 > 3/4 > 3/8'], cretaY: 350 } },
  { c: 'B', q: { text: '🍕 S-au mâncat 9/8 din pizza cu ciuperci și 7/8 din pizza cu brânză. Din care s-a mâncat mai mult?', rostit: 'La o petrecere sunt două pizza cu ciuperci și două pizza cu brânză, toate la fel de mari și tăiate în câte opt felii. S-au mâncat nouă optimi de pizza cu ciuperci și șapte optimi de pizza cu brânză. Din care s-a mâncat mai mult?', var: ['cu ciuperci', 'cu brânză'], corect: 'cu ciuperci', bine: 'Bravo! Nouă optimi trece de un întreg: o pizza întreagă și încă o felie. Șapte optimi nu ajunge nici la o pizza.', rau: 'Numitorul este același, opt, deci comparăm numărătorii. Nouă este mai mare decât șapte: s-a mâncat mai mult din pizza cu ciuperci.' }, s: { obiecte: [...fr('a', 8, 9, 120, { nume: 'ciuperci' }), ...fr('b', 8, 7, 220, { nume: 'brânză' })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor compar numărătorii, iar la același numărător câștigă numitorul mai mic. Când nu am nimic la fel, mă ajută întregul sau un desen.', s: { obiecte: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm fracțiile.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm și ordonăm fracțiile', randuri: ['Același numitor: mai mare e fracția cu numărătorul mai mare.', 'Același numărător: mai mare e fracția cu numitorul mai mic.', 'Subunitară: sub un întreg. Echiunitară: cât un întreg. Supraunitară: peste.', 'Crescător: de la mică la mare. Descrescător: de la mare la mică.', 'Altfel ne ajută întregul sau un desen cu întregi egali.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La același numitor, compară numărătorii. La același numărător, mai mare e fracția cu numitorul mai mic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Mai mare: 4/9 sau 7/9?', 'Care este mai mare: patru noimi sau șapte noimi?', '7/9', ['4/9']),
    b('Mai mare: 1/3 sau 1/8?', 'Care este mai mare: o treime sau o optime?', '1/3', ['1/8']),
    b('8/8 … 1. Ce semn?', 'Compară opt optimi cu un întreg. Ce semn punem?', '=', ['<', '>'], 'Numărătorul egal cu numitorul înseamnă exact un întreg.'),
    // mediu
    e('6/7 … 6/5. Ce semn?', 'Compară șase șeptimi cu șase cincimi. Ce semn punem între ele?', '<', ['>', '='], 'Numărătorii sunt egali. Care numitor dă bucăți mai mari?'),
    e('Descrescător: 2/5, 2/3, 2/9. Prima este…', 'Ordonăm descrescător două cincimi, două treimi și două noimi. Care fracție este prima?', '2/3', ['2/9', '2/5'], 'Descrescător începe cu cea mai mare. La același numărător, ea are numitorul cel mai mic.'),
    e('Mai mare: 10/9 sau 9/10?', 'Care este mai mare: zece noimi sau nouă zecimi?', '10/9', ['9/10'], 'Compară fiecare fracție cu un întreg.'),
    // de gândire
    e('Care fracție stă între 3/8 și 3/6?', 'Care fracție stă între trei optimi și trei șesimi?', '3/7', ['3/9', '3/5'], 'Numărătorii sunt egali. Numitorul trebuie să fie între șase și opt.'),
    e('Câte fracții cu numitorul 7 sunt mai mari decât 4/7, dar mai mici decât un întreg?', 'Câte fracții cu numitorul șapte sunt mai mari decât patru șeptimi, dar mai mici decât un întreg?', 2, [3, 4], 'Numărătorul trebuie să fie mai mare decât patru și mai mic decât șapte.'),
  ];
}

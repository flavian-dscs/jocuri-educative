// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre compararea și ordonarea fracțiilor – ce știm deja
// (semnele <, >, = la numere, numărătorul și numitorul, întregi la fel de mari pe desen); fracții cu același numitor (regula,
// fracții egale); fracții cu același numărător (numitorul mai mare dă bucăți mai mici, regula); comparația cu întregul
// (subunitare, echiunitare, supraunitare); întregul ca punte între două fracții fără nimic la fel; ordonarea crescătoare și
// descrescătoare, fracția aflată între alte două; capcane (numitorul mare luat drept fracție mare, doar numărătorii
// comparați, întregi diferiți); aplicații (crosul școlii, proba citind semnul, pizza). Programa: „compararea unor fracții cu
// întregul; compararea a două fracții cu același numitor sau cu același numărător; ordonarea unor fracții folosind exemple
// din viața cotidiană sau reprezentări grafice”. Fără aducere la același numitor. Variantele De bază și Completă:
// cl4-comparare-fractii(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-fractii-integral', baza: 'cl4-comparare-fractii', titlu: 'Compararea și ordonarea fracțiilor', icon: '🥧', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-fractii'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Același numitor', 'Același numărător', 'Comparăm cu întregul', 'Întregul ca punte', 'Ordonăm fracții', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre compararea și ordonarea fracțiilor: cu același numitor, cu același numărător, față de întreg și cu ajutorul desenelor.', s: { obiecte: [{ k: 'em', e: '🥧', m: 120, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Semnele mai mic, mai mare și egal le știu de la numere. Merg și la fracții?' },
  { c: 'B', poza: 'arata', t: 'Da, exact la fel. Partea deschisă a semnului stă spre numărul mai mare, iar vârful arată spre cel mai mic.', s: { obiecte: [], creta: ['307 < 370', '370 > 307', 'vârful arată spre numărul mai mic'], cretaY: 110 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne amintim: o fracție arată părți dintr-un întreg împărțit în părți egale. Numitorul, jos, spune în câte părți am împărțit. Numărătorul, sus, spune câte părți am luat.', s: { obiecte: fr('a', 8, 3, 150, { nume: 'trei optimi' }), creta: ['3/8: întregul are 8 părți egale; luăm 3'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Ca să comparăm fracții pe desen, întregii trebuie să fie la fel de mari. De aceea desenăm benzi la fel de lungi, una sub alta.', s: { obiecte: [...fr('a', 8, 3, 120), ...fr('b', 8, 5, 210)], creta: [] } },
  { c: 'B', q: { text: '307 … 370. Ce semn punem?', rostit: 'Compară trei sute șapte cu trei sute șaptezeci. Ce semn punem?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Sutele sunt la fel, iar la zeci zero este mai mic decât șapte.', rau: 'Comparăm pe rând: sutele sunt egale, iar la zeci avem zero și șapte. Trei sute șapte este mai mic.' }, s: { obiecte: [], creta: ['307 … 370'], cretaY: 150 } },
  { c: 'B', q: { text: 'În câte părți egale este împărțit întregul la fracția 5/9?', rostit: 'În câte părți egale este împărțit întregul la fracția cinci noimi?', var: [9, 5, 14], corect: 9, bine: 'Corect! Numitorul, nouă, spune în câte părți egale am împărțit întregul.', rau: 'Numitorul stă jos și arată în câte părți egale am împărțit întregul: nouă.' }, s: { creta: ['5/9'] } },

  // Același numitor
  { cap: 2, c: 'B', poza: 'arata', t: 'Comparăm două șeptimi cu cinci șeptimi. Ambele benzi au părți de aceeași mărime, șeptimi. Atunci numărăm bucățile: cine are mai multe, are mai mult.', s: { obiecte: [...fr('a', 7, 2, 120), ...fr('b', 7, 5, 220, { lum: true })], creta: ['2/7 < 5/7'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Regula: dintre două fracții cu același numitor, este mai mare fracția cu numărătorul mai mare. Iar dacă au și numărătorii egali, fracțiile sunt egale.', s: { obiecte: [], creta: ['!același numitor: numărătorul mai mare → fracția mai mare', '5/7 > 2/7', '4/9 = 4/9'], cretaY: 110 } },
  { c: 'B', q: { text: '6/10 … 4/10. Ce semn punem?', rostit: 'Compară șase zecimi cu patru zecimi. Ce semn punem?', var: ['>', '<', '='], corect: '>', bine: 'Bravo! Numitorul este același, zece, iar șase este mai mare decât patru.', rau: 'Numitorii sunt egali, deci comparăm numărătorii. Șase este mai mare decât patru: semnul mai mare.' }, s: { obiecte: [...fr('a', 10, 6, 120), ...fr('b', 10, 4, 220)], creta: ['6/10 … 4/10'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care este cea mai mare: 3/8, 7/8 sau 5/8?', rostit: 'Care fracție este cea mai mare: trei optimi, șapte optimi sau cinci optimi?', var: ['7/8', '3/8', '5/8'], corect: '7/8', bine: 'Corect! Toate sunt optimi, iar șapte este cel mai mare numărător.', rau: 'Toate au numitorul opt, deci comparăm numărătorii: trei, șapte, cinci. Cel mai mare este șapte.' }, s: { obiecte: [], creta: ['3/8    7/8    5/8'], cretaY: 150 } },

  // Același numărător
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum altceva. Luăm trei benzi la fel de lungi. Pe prima o împărțim în două părți egale, pe a doua în patru, pe a treia în opt. Din fiecare colorăm o singură parte.', s: { obiecte: [...fr('h', 2, 1, 90), ...fr('p', 4, 1, 170), ...fr('o', 8, 1, 250)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Vezi? Cu cât numitorul este mai mare, cu atât bucata este mai mică. O doime este mai mare decât o pătrime, iar o pătrime este mai mare decât o optime.', s: { creta: ['1/2 > 1/4 > 1/8'], cretaY: 320 } },
  { c: 'C', poza: 'gandeste', t: 'Dar opt este mai mare decât doi! Cum poate o optime să fie mai mică?' },
  { c: 'B', poza: 'bucuros', t: 'Gândește-te la o pizza. Dacă o împarți la doi prieteni, fiecare primește o felie mare. Dacă o împarți la opt prieteni, feliile sunt mult mai mici. Mai multe părți înseamnă bucăți mai mici.', s: { obiecte: [{ k: 'pz', e: '🍕', m: 110, x: 312, y: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Regula pentru același numărător: este mai mare fracția cu numitorul mai mic. Trei pătrimi este mai mare decât trei optimi: avem tot câte trei bucăți, dar pătrimile sunt mai mari.', s: { obiecte: [...fr('a', 4, 3, 100, { lum: true }), ...fr('b', 8, 3, 180)], creta: ['3/4 > 3/8', '!același numărător: numitorul mai mic → fracția mai mare'], cretaY: 250 } },
  { c: 'B', q: { text: '3/5 … 3/10. Ce semn punem?', rostit: 'Compară trei cincimi cu trei zecimi. Ce semn punem între ele?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Numărătorii sunt egali. Cincimile sunt mai mari decât zecimile, deci trei cincimi este mai mare.', rau: 'La același numărător, mai mare este fracția cu numitorul mai mic. Cinci este mai mic decât zece: punem semnul mai mare.' }, s: { obiecte: [...fr('a', 5, 3, 120), ...fr('b', 10, 3, 220)], creta: ['3/5 … 3/10'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care este mai mare: 1/3 sau 1/6?', rostit: 'Care fracție este mai mare: o treime sau o șesime?', var: ['1/3', '1/6'], corect: '1/3', bine: 'Bravo! Întregul împărțit în trei dă bucăți mai mari decât împărțit în șase.', rau: 'Numărătorii sunt egali, unu. Câștigă numitorul mai mic: o treime este mai mare decât o șesime.' }, s: { obiecte: [...fr('a', 3, 1, 120), ...fr('b', 6, 1, 220)], creta: [] } },

  // Comparăm cu întregul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum comparăm cu întregul. Când numărătorul este mai mic decât numitorul, fracția este subunitară: mai mică decât un întreg. Când sunt egali, fracția este echiunitară: egală cu un întreg.', s: { obiecte: [...fr('s', 6, 4, 90, { nume: 'subunitară', f: '#22c55e' }), ...fr('e', 6, 6, 180, { nume: 'echiunitară', f: '#22c55e' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când numărătorul este mai mare decât numitorul, fracția este supraunitară: mai mare decât un întreg. Nouă șesimi înseamnă o bandă plină și încă trei șesimi.', s: { obiecte: [...fr('s', 6, 4, 90, { nume: 'subunitară', f: '#22c55e' }), ...fr('e', 6, 6, 180, { nume: 'echiunitară', f: '#22c55e' }), ...fr('u', 6, 9, 270, { nume: 'supraunitară', f: '#22c55e' })], creta: ['4/6 < 1     6/6 = 1     9/6 > 1'], cretaY: 345 } },
  { c: 'B', q: { text: '9/10 … 1. Ce semn punem?', rostit: 'Compară nouă zecimi cu un întreg. Ce semn punem?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Nouă este mai mic decât zece. Fracția este subunitară, deci mai mică decât un întreg.', rau: 'Un întreg înseamnă zece zecimi. Nouă zecimi nu ajunge până acolo, deci punem semnul mai mic.' }, s: { obiecte: fr('a', 10, 9, 150, { f: '#22c55e' }), creta: ['9/10 … 1'], cretaY: 260 } },
  { c: 'B', q: { text: '7/7 … 1. Ce semn punem?', rostit: 'Compară șapte șeptimi cu un întreg. Ce semn punem?', var: ['=', '<', '>'], corect: '=', bine: 'Corect! Șapte șeptimi înseamnă toată banda: exact un întreg.', rau: 'Numărătorul este egal cu numitorul, deci am luat toate părțile: șapte șeptimi este egal cu un întreg.' }, s: { obiecte: fr('a', 7, 7, 150, { f: '#22c55e' }), creta: ['7/7 … 1'], cretaY: 260 } },

  // Întregul ca punte
  { cap: 5, c: 'B', poza: 'arata', t: 'Întregul ne ajută și ca punte. Patru cincimi și șapte șesimi nu au la fel nici numitorul, nici numărătorul. Dar patru cincimi este sub un întreg, iar șapte șesimi trece de el. Deci patru cincimi este mai mică.', s: { obiecte: [...fr('a', 5, 4, 120), ...fr('b', 6, 7, 220)], creta: ['4/5 < 1 < 7/6'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Deci orice fracție subunitară este mai mică decât orice fracție supraunitară?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Orice fracție subunitară stă sub întreg, iar orice fracție supraunitară stă peste el. Fracțiile echiunitare sunt toate egale cu întregul.', s: { creta: ['subunitară < 1 = echiunitară < supraunitară'], cretaY: 300 } },
  { c: 'B', q: { text: 'Care este mai mare: 8/9 sau 10/7?', rostit: 'Care fracție este mai mare: opt noimi sau zece șeptimi?', var: ['10/7', '8/9'], corect: '10/7', bine: 'Bravo! Opt noimi este sub un întreg, iar zece șeptimi trece de un întreg. Una e sub punte, cealaltă peste.', rau: 'Compară fiecare cu întregul. Opt noimi este subunitară, iar zece șeptimi este supraunitară, deci mai mare.' }, s: { obiecte: [...fr('a', 9, 8, 120), ...fr('b', 7, 10, 220)], creta: ['8/9 … 10/7'], cretaY: 300 } },

  // Ordonăm fracții
  { cap: 6, c: 'B', poza: 'arata', t: 'Să ordonăm înseamnă să așezăm fracțiile la rând. Ordinea crescătoare merge de la cea mai mică la cea mai mare. Ordinea descrescătoare merge de la cea mai mare la cea mai mică.', s: { obiecte: [], creta: ['crescător: 1/8 < 1/4 < 1/2', 'descrescător: 1/2 > 1/4 > 1/8'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Ordonăm crescător patru fracții cu același numărător: patru cincimi, patru noimi, patru șeptimi și patru zecimi. Prima vine cea mai mică, adică cea cu numitorul cel mai mare.', s: { obiecte: lista('q', PATRU), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așezăm numitorii de la mare la mic: zece, nouă, șapte, cinci. Ordinea crescătoare este: patru zecimi, patru noimi, patru șeptimi, patru cincimi.', s: { obiecte: lista('q', PATRU, [3, 1, 2, 0]), creta: ['4/10 < 4/9 < 4/7 < 4/5'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Acum ordonează tu descrescător: șapte zecimi, trei zecimi, zece zecimi și douăsprezece zecimi.', s: { obiecte: lista('z', ZECIMI), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Numitorul este același, zece. Numărătorii, de la mare la mic: doisprezece, zece, șapte, trei. Deci douăsprezece zecimi, zece zecimi, șapte zecimi, trei zecimi.', s: { obiecte: lista('z', ZECIMI, [2, 3, 1, 0]), creta: ['12/10 > 10/10 > 7/10 > 3/10'], cretaY: 330 } },
  { c: 'B', q: { text: 'Care fracție stă între 1/4 și 1/2?', rostit: 'Care fracție stă între o pătrime și o doime?', var: ['1/3', '1/5', '1/8'], corect: '1/3', bine: 'Bravo! Numărătorii sunt egali, unu. Numitorul trei este între doi și patru, deci o treime stă între ele.', rau: 'La numărătorul unu, numitorul trebuie să fie între doi și patru. Acesta este trei: o treime.' }, s: { obiecte: [], creta: ['1/4 < ? < 1/2'], cretaY: 150 } },
  { c: 'B', q: { text: 'Crescător: 3/2, 2/3, 3/3. Care este la mijloc?', rostit: 'Ordonăm crescător trei doimi, două treimi și trei treimi. Care fracție este la mijloc?', var: ['3/3', '2/3', '3/2'], corect: '3/3', bine: 'Corect! Două treimi este sub un întreg, trei treimi este exact un întreg, iar trei doimi trece de întreg.', rau: 'Comparăm fiecare cu întregul. Două treimi este mai mică, trei doimi este mai mare, iar trei treimi este întregul, la mijloc.' }, s: { creta: ['3/2   2/3   3/3'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: unii cred că un numitor mai mare înseamnă o fracție mai mare. Matei a scris că o zecime este mai mare decât o pătrime.', s: { obiecte: [], creta: ['Matei: 1/10 > 1/4'], cretaY: 150 } },
  { c: 'B', q: { text: 'Matei: 1/10 > 1/4. Are dreptate?', rostit: 'Matei a scris că o zecime este mai mare decât o pătrime. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Împărțit în zece, întregul dă bucăți mai mici decât împărțit în patru. O zecime este mai mică decât o pătrime.', rau: 'Nu are dreptate. Când tăiem întregul în zece, bucățile ies mai mici decât când îl tăiem în patru.' }, s: { obiecte: [...fr('a', 10, 1, 120), ...fr('b', 4, 1, 200)], creta: ['Matei: 1/10 > 1/4', 'corect: 1/10 < 1/4'], cretaY: 270 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: comparăm doar numărătorii, deși numitorii sunt diferiți. Două zecimi are numărătorul doi, iar o doime are numărătorul unu. Dar uite benzile!', s: { obiecte: [...fr('a', 10, 2, 120), ...fr('b', 2, 1, 220)], creta: [] } },
  { c: 'B', q: { text: 'Care este mai mare: 2/10 sau 1/2?', rostit: 'Care fracție este mai mare: două zecimi sau o doime?', var: ['1/2', '2/10'], corect: '1/2', bine: 'Bravo! O doime este jumătate din bandă, iar două zecimi abia două bucăți mici.', rau: 'Uită-te la benzi: o doime acoperă jumătate din bandă, iar două zecimi mult mai puțin.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: întregii trebuie să fie la fel de mari. Un sfert dintr-un pepene poate fi mai mult decât o jumătate dintr-un măr. Comparăm fracțiile doar pentru întregi egali.', s: { obiecte: [{ k: 'pep', e: '🍉', l: '1/4 dintr-un pepene', m: 120, x: 180, y: 140 }, { k: 'mar', e: '🍎', l: '1/2 dintr-un măr', m: 50, x: 444, y: 160 }], creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La crosul școlii, toți aleargă pe același traseu. După zece minute, Ana a parcurs trei pătrimi din traseu, Bogdan trei optimi, iar Carla patru pătrimi, adică tot traseul.', s: { obiecte: CROS() } },
  { c: 'B', q: { text: 'Cine a parcurs cel mai puțin din traseu?', var: ['Bogdan', 'Ana', 'Carla'], corect: 'Bogdan', bine: 'Corect! Trei optimi este mai puțin decât trei pătrimi, pentru că optimile sunt bucăți mai mici.', rau: 'Ana și Bogdan au câte trei bucăți, dar optimile sunt mai mici decât pătrimile. Bogdan a parcurs cel mai puțin.' }, s: { obiecte: CROS(1) } },
  { c: 'B', poza: 'arata', t: 'Ordinea descrescătoare este: Carla, cu un întreg, apoi Ana, cu trei pătrimi, apoi Bogdan, cu trei optimi. Carla și Ana au același numitor, iar Ana și Bogdan același numărător.', s: { obiecte: CROS(), creta: ['4/4 > 3/4 > 3/8'], cretaY: 350 } },
  { c: 'B', poza: 'arata', t: 'Când terminăm, facem proba: citim cu voce tare ce am scris și verificăm pe desen. Patru pătrimi este mai mare decât trei pătrimi. Sună adevărat și se vede pe benzi.' },
  { c: 'B', poza: 'arata', t: 'Comparăm fracții și la ceas. Un sfert de oră înseamnă cincisprezece minute, iar o jumătate de oră înseamnă treizeci. O pătrime de oră este mai puțin decât o doime de oră.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 90, x: 312, y: 110 }], creta: ['1/4 de oră = 15 minute', '1/2 de oră = 30 de minute', '!1/4 < 1/2'], cretaY: 200 } },
  { c: 'B', q: { text: '🍕 S-au mâncat 9/8 din pizza cu ciuperci și 7/8 din pizza cu brânză. Din care s-a mâncat mai mult?', rostit: 'Toate pizzele sunt la fel de mari și tăiate în câte opt felii. S-au mâncat nouă optimi de pizza cu ciuperci și șapte optimi de pizza cu brânză. Din care s-a mâncat mai mult?', var: ['cu ciuperci', 'cu brânză'], corect: 'cu ciuperci', bine: 'Bravo! Nouă optimi trece de un întreg: o pizza întreagă și încă o felie. Șapte optimi nu ajunge nici la o pizza.', rau: 'Numitorul este același, opt, deci comparăm numărătorii. Nouă este mai mare decât șapte.' }, s: { obiecte: [...fr('a', 8, 9, 120, { nume: 'ciuperci' }), ...fr('b', 8, 7, 220, { nume: 'brânză' })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor compar numărătorii, iar la același numărător câștigă numitorul mai mic. Când nu am nimic la fel, mă ajută întregul sau un desen.', s: { obiecte: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Vârful semnului arată spre fracția mai mică.', 'Același numitor: mai mare e fracția cu numărătorul mai mare.', 'Același numărător: mai mare e fracția cu numitorul mai mic.', 'Subunitară: mai mică decât un întreg. Echiunitară: egală cu un întreg. Supraunitară: mai mare.', 'Când nu avem nimic la fel, comparăm cu întregul sau desenăm.', 'Crescător: de la mică la mare. Descrescător: de la mare la mică.', 'Comparăm doar părți din întregi la fel de mari.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Semnele <, >, = se folosesc ca la numere: vârful arată spre fracția mai mică.',
    'Același numitor: este mai mare fracția cu numărătorul mai mare (5/7 > 2/7).',
    'Același numărător: este mai mare fracția cu numitorul mai mic (3/4 > 3/8), pentru că bucățile sunt mai mari.',
    'Față de întreg: subunitară < 1, echiunitară = 1, supraunitară > 1.',
    'Întregul ca punte: o fracție subunitară este mai mică decât una supraunitară (4/5 < 1 < 7/6).',
    'Ordine crescătoare: de la cea mai mică la cea mai mare; descrescătoare: invers.',
    'Comparăm fracții doar din întregi la fel de mari; pe desen folosim benzi la fel de lungi.',
  ],
  cuvinte: [
    { cuvant: 'a compara', sens: 'a afla care este mai mare, mai mic sau dacă sunt egale' },
    { cuvant: 'a ordona', sens: 'a așeza la rând, după mărime' },
    { cuvant: 'crescător', sens: 'de la cel mai mic la cel mai mare' },
    { cuvant: 'descrescător', sens: 'de la cel mai mare la cel mai mic' },
  ],
  intrebari: [
    { q: 'Pune semnul potrivit: 4/9 … 7/9', r: '4/9 < 7/9 (același numitor)' },
    { q: 'Care este mai mare: 2/3 sau 2/7?', r: '2/3 (același numărător, numitorul mai mic)' },
    { q: 'Ordonează crescător: 5/5, 3/5, 6/5.', r: '3/5 < 5/5 < 6/5' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vezi ce au la fel fracțiile: numitorul sau numărătorul. Dacă nu au nimic la fel, compară-le cu întregul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Mai mare: 4/9 sau 7/9?', 'Care fracție este mai mare: patru noimi sau șapte noimi?', '7/9', ['4/9'], 'Același numitor: compară numărătorii.'),
    e('5/6 … 5/6. Ce semn?', 'Ce semn punem între cinci șesimi și cinci șesimi?', '=', ['<', '>'], 'Fracțiile sunt la fel.'),
    e('Mai mare: 1/3 sau 1/8?', 'Care fracție este mai mare: o treime sau o optime?', '1/3', ['1/8'], 'Același numărător: câștigă numitorul mai mic.'),
    e('8/8 … 1. Ce semn?', 'Ce semn punem între opt optimi și un întreg?', '=', ['<', '>'], 'Numărătorul egal cu numitorul înseamnă un întreg.'),
    // mediu
    e('6/7 … 6/5. Ce semn?', 'Ce semn punem între șase șeptimi și șase cincimi?', '<', ['>', '='], 'Același numărător: cincimile sunt mai mari decât șeptimile.'),
    e('Mai mare: 10/9 sau 9/10?', 'Care fracție este mai mare: zece noimi sau nouă zecimi?', '10/9', ['9/10'], 'Una trece de întreg, cealaltă nu.'),
    e('Crescător: 5/8, 1/8, 7/8. Prima este…', 'Ordonăm crescător cinci optimi, o optime și șapte optimi. Care este prima?', '1/8', ['7/8', '5/8'], 'Crescător începe cu cea mai mică.'),
    e('Descrescător: 2/5, 2/3, 2/9. Prima este…', 'Ordonăm descrescător două cincimi, două treimi și două noimi. Care este prima?', '2/3', ['2/9', '2/5'], 'Descrescător începe cu cea mai mare. Numitorul mai mic dă bucăți mai mari.'),
    e('Care fracție este mai mică decât un întreg?', 'Care dintre fracțiile nouă optimi, opt optimi și șapte optimi este mai mică decât un întreg?', '7/8', ['9/8', '8/8'], 'Numărătorul trebuie să fie mai mic decât numitorul.'),
    // de gândire
    e('Care fracție stă între 3/8 și 3/6?', 'Care fracție stă între trei optimi și trei șesimi?', '3/7', ['3/9', '3/5'], 'Numărătorii sunt egali. Numitorul trebuie să fie între șase și opt.'),
    e('Câte fracții cu numitorul 7 sunt mai mari decât 4/7, dar mai mici decât un întreg?', 'Câte fracții cu numitorul șapte sunt mai mari decât patru șeptimi, dar mai mici decât un întreg?', 2, [3, 1], 'Numărătorul poate fi cinci sau șase.'),
    e('Ana a citit 3/4 dintr-o carte, Dan 3/5 din aceeași carte. Cine a citit mai mult?', 'Ana a citit trei pătrimi dintr-o carte, iar Dan trei cincimi din aceeași carte. Cine a citit mai mult?', 'Ana', ['Dan', 'la fel'], 'Același numărător: pătrimile sunt mai mari decât cincimile.'),
    e('Ordonează crescător: 4/3, 2/3, 3/4. Ultima este…', 'Ordonăm crescător patru treimi, două treimi și trei pătrimi. Care este ultima?', '4/3', ['3/4', '2/3'], 'Una singură trece de un întreg.'),
  ];
}

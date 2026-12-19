// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Probleme cu mai multe operații, pe larg:
// pornim de la întrebare și facem planul cu întrebări mici, probleme cu două și trei operații (toate cele patru operații),
// scrierea ca un singur exercițiu și ordinea operațiilor, compunerea unei probleme după un exercițiu,
// transformarea unei probleme prin extinderea sau reducerea numărului de operații, capcanele (oprirea prea devreme,
// ordinea operațiilor, datele de care nu avem nevoie), proba la final, o problemă de la magazin. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-probleme-mai-multe-complet', baza: 'cl2-probleme-mai-multe', titlu: 'Probleme cu mai multe operații', icon: '🧠', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-probleme-mai-multe-operatii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERDE = '#bbf7d0', ROSU = '#fecaca', GALBEN = '#fde68a', ALBASTRU = '#bfdbfe';
// povestea problemei, pe cartonașe: ce avem și ce se întâmplă, pe rând
const poveste = (lista, lum = []) => lista.map(([e, w, bg], i, a) => ({ k: `pv${i}`, w: `${e} ${w}`, box: true, bg, m: 28, x: Math.round((624 * (i + 1)) / (a.length + 1)), y: 70, lumina: lum.includes(i) }));
const FERMA = [['🧺', '4 × 8 ouă', GALBEN], ['🥚', '+ 9 ouă', VERDE]];
const SALA = [['🧒', '28 de elevi', GALBEN], ['🏠', '− 4 lipsesc', ROSU], ['👥', 'grupe de 6', ALBASTRU], ['⚽', '3 mingi la grupă', GALBEN]];
const MAGAZIN = [['👛', '50 de lei', GALBEN], ['📚', '3 × 9 lei', ROSU], ['🖊️', '6 lei', ROSU]];
const autor = (e) => [{ k: 'au', e, m: 90, x: 312, y: 100 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm pe larg probleme cu mai multe operații. Învățăm să facem un plan, să compunem probleme și chiar să le schimbăm.' },
  { c: 'C', poza: 'gandeste', t: 'Când o problemă are multe numere, nu știu de unde să încep.' },
  { c: 'B', poza: 'arata', t: 'Începem de la întrebare! Ne întrebăm: ce ne trebuie ca să răspundem? Dacă lipsește un număr, îl aflăm întâi. Așa apare planul: întrebări mici, pas cu pas.', s: { obiecte: [{ k: 'lupa', e: '🔍', m: 90, x: 312, y: 110 }], creta: ['Ce ne trebuie ca să răspundem?'], cretaY: 230 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă problema. Un fermier are patru coșuri cu câte opt ouă. Mai culege încă nouă ouă. Câte ouă are fermierul în total?', s: { obiecte: poveste(FERMA), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm totalul, ne trebuie ouăle din coșuri, dar nu le știm. Deci planul are două întrebări mici. Fiecare întrebare are o operație.', s: { creta: ['1. Câte ouă sunt în coșuri?', '2. Câte ouă are în total?'], cretaY: 170 } },
  { c: 'B', q: { text: '4 × 8 = ?', rostit: 'Prima întrebare: câte ouă sunt în patru coșuri cu câte opt ouă? Patru ori opt. Cât fac?', var: [32, 12, 48], corect: 32, bine: 'Bravo! În coșuri sunt treizeci și două de ouă.', rau: 'Patru coșuri cu câte opt: opt, șaisprezece, douăzeci și patru, treizeci și doi. Patru ori opt egal treizeci și doi.' }, s: { obiecte: poveste(FERMA, [0]), creta: ['1. Câte ouă sunt în coșuri?', '4 × 8 = ?'], cretaY: 170 } },
  { c: 'B', q: { text: '32 + 9 = ?', rostit: 'A doua întrebare: câte ouă are în total? Treizeci și două de ouă plus nouă ouă.', var: [41, 23, 40], corect: 41, bine: 'Corect! Fermierul are patruzeci și unu de ouă.', rau: 'Treizeci și doi plus nouă: treizeci și doi plus opt fac patruzeci, plus încă unu fac patruzeci și unu.' }, s: { obiecte: poveste(FERMA, [1]), creta: ['4 × 8 = 32', '2. Câte ouă are în total?', '32 + 9 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Tot planul îl putem scrie ca un singur exercițiu: patru ori opt plus nouă. Ordinea operațiilor ne ajută: întâi înmulțirea, apoi adunarea. Răspuns: fermierul are patruzeci și unu de ouă.', s: { obiecte: [], creta: ['4 × 8 = 32', '32 + 9 = 41', '!4 × 8 + 9 = 41', 'R: 41 de ouă'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Acum una cu trei pași. Clasa are douăzeci și opt de elevi, dar azi lipsesc patru. Cei prezenți fac grupe de câte șase. Fiecare grupă primește trei mingi. Câte mingi ne trebuie?', s: { obiecte: poveste(SALA), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu câți elevi sunt: douăzeci și opt minus patru egal douăzeci și patru. Apoi câte grupe: douăzeci și patru împărțit la șase egal patru grupe.', s: { obiecte: poveste(SALA, [1, 2]), creta: ['28 − 4 = 24', '24 : 6 = 4 grupe'], cretaY: 170 } },
  { c: 'B', q: { text: '4 × 3 = ?', rostit: 'Ultimul pas: patru grupe, fiecare cu câte trei mingi. Câte mingi ne trebuie?', var: [12, 7, 24], corect: 12, bine: 'Bravo! Patru ori trei egal douăsprezece mingi. Trei pași, trei operații diferite.', rau: 'Patru grupe a câte trei mingi: patru ori trei egal douăsprezece mingi. Douăzeci și patru erau elevii, nu mingile.' }, s: { obiecte: poveste(SALA, [3]), creta: ['28 − 4 = 24', '24 : 6 = 4 grupe', '4 × 3 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum devenim autori. O problemă are datele, o întâmplare care le leagă și întrebarea. Pornim de la exercițiul cinci ori șase minus șase. Inventezi tu o poveste?', s: { obiecte: autor('✍️'), creta: ['5 × 6 − 6 = ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'La o petrecere sunt cinci farfurii cu câte șase brioșe. Copiii mănâncă șase brioșe. Câte brioșe au rămas?', s: { obiecte: autor('🧁'), creta: ['5 × 6 − 6 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '5 × 6 − 6 = ?', rostit: 'Cinci ori șase minus șase. Câte brioșe au rămas?', var: [24, 36, 30], corect: 24, bine: 'Bravo! Cinci ori șase egal treizeci de brioșe. Treizeci minus șase egal douăzeci și patru. Povestea se potrivește cu exercițiul.', rau: 'Întâi înmulțirea: cinci ori șase egal treizeci. Apoi scădem cele mâncate: treizeci minus șase egal douăzeci și patru.' } },
  { c: 'B', poza: 'arata', t: 'O problemă o putem lungi, cu încă o operație. Adăugăm o dată nouă și schimbăm întrebarea. Brioșele rămase se pun câte patru în pungi. Câte pungi se umplu? Douăzeci și patru împărțit la patru egal șase pungi.', s: { creta: ['5 × 6 − 6 = 24', '+ o dată nouă: câte 4 în pungă', '!24 : 4 = 6 pungi'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'O problemă o putem și scurta, cu o operație mai puțin. Spunem direct un număr pe care înainte îl calculam: pe masă sunt douăzeci și patru de brioșe, puse câte patru în pungi. Acum avem o singură împărțire.', s: { creta: ['Pe masă sunt 24 de brioșe.', 'Se pun câte 4 în pungă.', '!24 : 4 = 6 pungi'], cretaY: 200 } },
  { c: 'B', q: { text: 'Ce exercițiu se potrivește?', rostit: 'Un autobuz are patruzeci de locuri. Urcă trei grupe de câte nouă copii. Câte locuri rămân libere? Ce exercițiu se potrivește?', var: ['40 − 3 × 9', '40 − 3 − 9', '40 + 3 × 9'], corect: '40 − 3 × 9', bine: 'Bravo! Trei grupe de câte nouă înseamnă trei ori nouă, iar locurile ocupate le scădem din patruzeci. Rămân treisprezece locuri libere.', rau: 'Copiii vin în grupe egale: trei ori nouă egal douăzeci și șapte. Locurile ocupate le scădem: patruzeci minus douăzeci și șapte egal treisprezece.' }, s: { obiecte: autor('🚌'), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne oprim prea devreme. La fermier, ouăle din coșuri nu erau răspunsul, ci doar un pas. La final citim din nou întrebarea și ne întrebăm: am răspuns chiar la ea?', s: { obiecte: [], creta: ['4 × 8 = 32: doar un pas', '!32 + 9 = 41: răspunsul'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când scriem un singur exercițiu, ținem cont de ordinea operațiilor. Cincizeci minus trei ori opt nu înseamnă cincizeci minus trei, apoi ori opt. Întâi înmulțim.', s: { creta: ['50 − 3 × 8 = ?', 'greșit: întâi 50 − 3 = 47', '!corect: 50 − 24 = 26'], cretaY: 140 } },
  { c: 'B', q: { text: '30 − 4 × 5 = ?', rostit: 'Treizeci minus patru ori cinci. Cât face?', var: [10, 130, 26], corect: 10, bine: 'Corect! Întâi înmulțirea: patru ori cinci egal douăzeci. Apoi treizeci minus douăzeci egal zece.', rau: 'Înmulțirea se face prima: patru ori cinci egal douăzeci. Apoi treizeci minus douăzeci egal zece.' }, s: { creta: ['30 − 4 × 5 = ?'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: datele de care nu avem nevoie. Ana are nouă ani și cumpără trei caiete a câte șase lei. Câți lei plătește? Vârsta Anei nu ne ajută la calcul!', s: { obiecte: [{ k: 'ana', e: '👧', l: '9 ani', m: 70, x: 190, y: 90 }, { k: 'caiete', e: '📒', l: '3 caiete a câte 6 lei', m: 70, x: 434, y: 90 }], creta: ['9 ani: nu ne trebuie', '!3 × 6 = 18 lei'], cretaY: 220 } },
  { c: 'B', q: { text: 'Ce dată nu ne trebuie?', rostit: 'Dan are opt ani. El are trei pungi cu câte șapte bile. Câte bile are Dan? Ce dată nu ne trebuie?', var: ['vârsta lui Dan', 'numărul de pungi', 'bilele dintr-o pungă'], corect: 'vârsta lui Dan', bine: 'Bravo! Vârsta nu schimbă numărul de bile. Trei ori șapte egal douăzeci și una de bile.', rau: 'Pentru bile ne trebuie pungile și câte bile sunt într-o pungă: trei ori șapte. Vârsta lui Dan nu ne ajută.' }, s: { obiecte: [{ k: 'dan', e: '👦', l: '8 ani', m: 70, x: 190, y: 90 }, { k: 'pungi', e: '🛍️', l: '3 pungi a câte 7 bile', m: 70, x: 434, y: 90 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă de la magazin. Elena are cincizeci de lei. Cumpără trei cărți a câte nouă lei și un pix de șase lei. Câți lei îi rămân?', s: { obiecte: poveste(MAGAZIN), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Fac planul. Cât costă cărțile? Cât costă cărțile și pixul? Câți lei rămân?', s: { creta: ['1. Cât costă cărțile?', '2. Cât costă tot?', '3. Câți lei rămân?'], cretaY: 170 } },
  { c: 'B', q: { text: 'Câți lei îi rămân Elenei?', rostit: 'Trei cărți a câte nouă lei, plus un pix de șase lei, scădem totul din cincizeci. Câți lei îi rămân Elenei?', var: [17, 23, 33], corect: 17, bine: 'Bravo! Cărțile costă douăzeci și șapte de lei, cu pixul treizeci și trei de lei. Cincizeci minus treizeci și trei egal șaptesprezece lei.', rau: 'Trei ori nouă egal douăzeci și șapte. Plus șase fac treizeci și trei. Cincizeci minus treizeci și trei egal șaptesprezece lei. Nu uita pixul!' } },
  { c: 'B', poza: 'bucuros', t: 'La final facem proba: șaptesprezece lei rămași plus treizeci și trei de lei cheltuiți fac din nou cincizeci. Iese! Răspuns: Elenei îi rămân șaptesprezece lei.', s: { obiecte: [], creta: ['3 × 9 = 27', '27 + 6 = 33', '50 − 33 = 17', 'Proba: 17 + 33 = 50', '!R: 17 lei'], cretaY: 40 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Pornesc de la întrebare, fac planul, calculez pas cu pas și verific la final.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu probleme cu mai multe operații.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu mai multe operații', randuri: ['Pornim de la întrebare: ce ne trebuie ca să răspundem?', 'Facem un plan cu întrebări mici, pas cu pas.', 'Într-un singur exercițiu: întâi înmulțirea și împărțirea.', 'Lungim o problemă cu o dată nouă și o întrebare nouă.', 'Scurtăm o problemă dând direct un număr de la mijloc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fă un plan: la fiecare pas află un număr nou, apoi folosește-l la pasul următor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🌰 3 pungi cu câte 5 nuci și încă 4 nuci. Câte nuci sunt?', 'Sunt trei pungi cu câte cinci nuci și încă patru nuci. Câte nuci sunt în total?', 19, [12, 60]),
    b('6 × 4 − 5 = ?', 'Șase ori patru, minus cinci. Cât face?', 19, [29, 21]),
    b('Ce scriem la sfârșitul rezolvării?', null, 'răspunsul', ['enunțul', 'datele'], 'După ce calculăm și facem proba, scriem răspunsul.'),
    // mediu
    e('40 − 5 × 6 = ?', 'Patruzeci minus cinci ori șase. Cât face?', 10, [30, 210], 'Întâi înmulțirea, apoi scăderea.'),
    e('🚌 Un autobuz are 45 de locuri. Urcă 4 grupe de câte 8 copii. Câte locuri rămân libere?', 'Un autobuz are patruzeci și cinci de locuri. Urcă patru grupe de câte opt copii. Câte locuri rămân libere?', 13, [37, 32]),
    e('5 cutii cu câte 7 creioane; se pierd 3. Ce exercițiu se potrivește?', 'Sunt cinci cutii cu câte șapte creioane, iar trei creioane se pierd. Ce exercițiu se potrivește?', '5 × 7 − 3', ['5 + 7 − 3', '5 × 7 + 3']),
    // de gândire
    e('Mama are 60 de lei. Cumpără 4 sucuri a câte 6 lei și o pâine de 5 lei. Câți lei îi rămân?', 'Mama are șaizeci de lei. Cumpără patru sucuri a câte șase lei și o pâine de cinci lei. Câți lei îi rămân?', 31, [36, 55], 'Află întâi cât costă sucurile, apoi cât costă tot, apoi câți lei rămân.'),
    e('3 cutii cu câte 6 ouă, se sparg 2. Scurtăm: spunem direct că sunt 18 ouă. Ce exercițiu rămâne?', 'Problema: trei cutii cu câte șase ouă, iar două ouă se sparg. O scurtăm și spunem direct că sunt optsprezece ouă. Ce exercițiu rămâne?', '18 − 2', ['3 × 6', '18 + 2'], 'Când scurtăm problema, numărul de la mijloc îl spunem direct. Rămâne doar ultima operație.'),
  ];
}

// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre proprietățile adunării, estimare și calcul rapid –
// ce știm deja (termeni, sumă; descăzut, scăzător, diferență; proba adunării și a scăderii); comutativitatea, asociativitatea
// (parantezele), zero ca element neutru; calcul rapid (grupări, descompunerea pe clase, rotunjire și compensare, mutarea între
// termeni); trucuri la scădere (scăderea unei sume, diferența care nu se schimbă, scăzătorul descompus); rotunjirea la mii,
// zeci de mii, sute de mii și estimarea sumei și a diferenței; verificarea cu calculatorul; capcane; o problemă cu reciclarea.
// Programa: proprietăți ale adunării (comutativitate, asociativitate, element neutru); estimarea rezultatului unui calcul fără
// efectuarea lui; tehnici de calcul rapid (grupări și descompuneri); utilizarea calculatorului pentru verificare.
// Variantele De bază și Completă: cl4-proprietati-adunare(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-adunare-integral', baza: 'cl4-proprietati-adunare', titlu: 'Proprietățile adunării, estimare și calcul rapid', icon: '⚡', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-adunare-calcul-rapid'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Proprietățile adunării', 'Calcul rapid la adunare', 'Trucuri la scădere', 'Rotunjim și estimăm', 'Verificăm cu calculatorul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// ecranul unui calculator: numerele apar fără spații între clase
const ecran = (w, y = 110) => ({ k: 'calc', w, box: true, bg: '#1f2937', c: '#86efac', m: 46, l: 'ecranul calculatorului', x: 312, y });
const nr = (k, w, x, y, alt = {}) => ({ k, w, m: 34, x, y, ...alt });
const et = (k, w, x, y, bg) => ({ k, w, box: true, bg, m: 18, x, y });
// numele numerelor la adunare și la scădere
const TERMENI = [
  nr('a1', '245 000', 110, 70), nr('a2', '+', 210, 70), nr('a3', '130 000', 310, 70), nr('a4', '=', 405, 70), nr('a5', '375 000', 510, 70, { c: '#86efac' }),
  et('la1', 'termen', 110, 118, '#bfdbfe'), et('la3', 'termen', 310, 118, '#bfdbfe'), et('la5', 'sumă', 510, 118, '#bbf7d0'),
  nr('s1', '375 000', 110, 215), nr('s2', '−', 210, 215), nr('s3', '130 000', 310, 215), nr('s4', '=', 405, 215), nr('s5', '245 000', 510, 215, { c: '#86efac' }),
  et('ls1', 'descăzut', 110, 263, '#fde68a'), et('ls3', 'scăzător', 310, 263, '#fde68a'), et('ls5', 'diferență', 510, 263, '#bbf7d0'),
];
// cele trei luni ale campaniei de reciclare
const RECICLARE = [
  { k: 'l1', e: '📦', l: 'martie: 87 600 kg', m: 66, x: 110, y: 100, cls: 'ingust' },
  { k: 'l2', e: '📰', l: 'aprilie: 112 400 kg', m: 66, x: 312, y: 100, cls: 'ingust' },
  { k: 'l3', e: '♻️', l: 'mai: 95 300 kg', m: 66, x: 514, y: 100, cls: 'ingust' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre proprietățile adunării. Apoi socotim repede cu numere mari, rotunjim, estimăm și verificăm cu calculatorul.', s: { obiecte: [{ k: 'fulger', e: '⚡', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu adun orice în coloană. De ce aș avea nevoie de proprietăți și de trucuri?' },
  { c: 'B', poza: 'arata', t: 'Coloana e sigură, dar uneori e lentă. Proprietățile ne lasă să schimbăm locul numerelor și să le grupăm, ca să socotim mai ușor. Întâi, ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'La adunare, numerele adunate se numesc termeni, iar rezultatul se numește sumă. La scădere avem descăzutul, scăzătorul și rezultatul, care se numește diferență.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Adunarea și scăderea sunt operații inverse. De aceea, proba adunării se face prin scădere: din sumă scădem un termen și obținem celălalt. Proba scăderii se face prin adunare: diferența plus scăzătorul dau descăzutul.', s: { obiecte: [], creta: ['245 000 + 130 000 = 375 000', 'proba: 375 000 − 130 000 = 245 000 ✔', '375 000 − 130 000 = 245 000', 'proba: 245 000 + 130 000 = 375 000 ✔'], cretaY: 70 } },
  { c: 'B', q: { text: 'Cum se numește rezultatul scăderii?', var: ['diferență', 'sumă', 'scăzător'], corect: 'diferență', bine: 'Corect! Rezultatul scăderii este diferența. Rezultatul adunării este suma.', rau: 'Rezultatul scăderii se numește diferență. Suma este rezultatul adunării, iar scăzătorul este numărul pe care îl scădem.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Proba pentru 520 000 + 180 000 = 700 000 este:', rostit: 'Cinci sute douăzeci de mii plus o sută optzeci de mii egal șapte sute de mii. Care este proba?', var: ['700 000 − 180 000', '700 000 + 180 000', '520 000 − 180 000'], corect: '700 000 − 180 000', bine: 'Corect! Din sumă scădem un termen și trebuie să obținem celălalt termen: cinci sute douăzeci de mii.', rau: 'Proba adunării se face prin scădere: din sumă, șapte sute de mii, scădem un termen. Trebuie să rămână celălalt termen.' }, s: { creta: ['520 000 + 180 000 = 700 000', 'proba: ?'], cretaY: 130 } },

  // Proprietățile adunării
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima proprietate a adunării este comutativitatea. Dacă schimbăm ordinea termenilor, suma nu se schimbă.', s: { creta: ['43 000 + 508 000 = 551 000', '508 000 + 43 000 = 551 000', '!a + b = b + a'], cretaY: 100 } },
  { c: 'C', poza: 'gandeste', t: 'De ce are un nume așa de ciudat?' },
  { c: 'B', poza: 'bucuros', t: 'A comuta înseamnă a schimba între ele două lucruri. Termenii își schimbă locurile, iar suma rămâne aceeași. Așa putem începe cu numărul cel mai mare, sau cu cel mai ușor de adunat.' },
  { c: 'B', poza: 'arata', t: 'A doua proprietate este asociativitatea. Când avem trei termeni sau mai mulți, îi putem grupa oricum. Parantezele arată ce adunăm întâi, iar suma iese la fel.', s: { creta: ['(160 000 + 240 000) + 75 500', '= 400 000 + 75 500 = 475 500', '160 000 + (240 000 + 75 500)', '= 160 000 + 315 500 = 475 500'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'A treia proprietate: zero este elementul neutru al adunării. Adunat cu orice număr, îl lasă neschimbat. Și invers: dacă suma este egală cu un termen, atunci celălalt termen este zero.', s: { creta: ['0 + 850 007 = 850 007', '463 120 + 0 = 463 120', '463 120 + ? = 463 120 → ? = 0'], cretaY: 100 } },
  { c: 'B', q: { text: '(250 000 + 175 000) + 25 000 = 250 000 + (175 000 + 25 000). Ce proprietate vedem?', rostit: 'Am adunat aceiași trei termeni, dar i-am grupat altfel cu parantezele. Suma a ieșit la fel. Ce proprietate vedem?', var: ['asociativitatea', 'comutativitatea', 'elementul neutru'], corect: 'asociativitatea', bine: 'Bravo! Termenii au rămas în aceeași ordine, doar parantezele s-au mutat. Asta este asociativitatea.', rau: 'Ordinea termenilor nu s-a schimbat, doar gruparea lor, adică parantezele. Gruparea liberă se numește asociativitate.' }, s: { creta: ['(250 000 + 175 000) + 25 000', '250 000 + (175 000 + 25 000)'], cretaY: 120 } },
  { c: 'B', q: { text: '129 400 + 70 600 = 70 600 + ?', rostit: 'O sută douăzeci și nouă de mii patru sute plus șaptezeci de mii șase sute este egal cu șaptezeci de mii șase sute plus ce număr?', var: ['129 400', '70 600', '200 000'], corect: '129 400', bine: 'Corect! Comutativitatea: termenii doar și-au schimbat locurile.', rau: 'Termenii își schimbă doar locurile, iar suma rămâne aceeași. Lipsește o sută douăzeci și nouă de mii patru sute.' }, s: { creta: ['129 400 + 70 600 = 70 600 + ?'], cretaY: 140 } },

  // Calcul rapid la adunare
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum folosim proprietățile ca să socotim repede. Primul truc sunt grupările: căutăm termenii care fac împreună un număr rotund. Datorită celor două proprietăți, avem voie să-i mutăm și să-i grupăm.', s: { creta: ['36 700 + 58 000 + 63 300 + 42 000', '= (36 700 + 63 300) + (58 000 + 42 000)', '= 100 000 + 100 000', '!= 200 000'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: descompunerea. Desfacem numerele pe clase, adunăm separat miile și separat unitățile, apoi le punem împreună. Fiecare calcul e mic și se face ușor în minte.', s: { creta: ['253 140 + 314 520', 'mii: 253 000 + 314 000 = 567 000', 'unități: 140 + 520 = 660', '!567 000 + 660 = 567 660'], cretaY: 60 } },
  { c: 'B', q: { text: '402 300 + 275 400 = ?', rostit: 'Patru sute două mii trei sute plus două sute șaptezeci și cinci de mii patru sute. Adună separat miile și sutele. Cât fac?', var: ['677 700', '677 300', '687 700'], corect: '677 700', bine: 'Bravo! Miile fac șase sute șaptezeci și șapte de mii, iar sutele fac șapte sute: șase sute șaptezeci și șapte de mii șapte sute.', rau: 'Patru sute două mii plus două sute șaptezeci și cinci de mii fac șase sute șaptezeci și șapte de mii. Trei sute plus patru sute fac șapte sute.' }, s: { creta: ['402 300 + 275 400 = ?'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Al treilea truc: rotunjirea și compensarea. Trei sute nouăzeci și nouă de mii e aproape de patru sute de mii. Adunăm patru sute de mii, apoi scădem mia pusă în plus.', s: { creta: ['215 000 + 399 000', '= 215 000 + 400 000 − 1 000', '= 615 000 − 1 000', '!= 614 000'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mut o bucată de la un termen la altul? La o sută nouăzeci și opt de mii plus două sute treizeci și patru de mii, dau două mii primului termen.', s: { creta: ['198 000 + 234 000', '= 200 000 + 232 000', '!= 432 000'], cretaY: 90 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ce ai adăugat la un termen ai luat de la celălalt, deci suma a rămas aceeași: patru sute treizeci și două de mii.' },
  { c: 'B', q: { text: '456 000 + 298 000 = ?', rostit: 'Patru sute cincizeci și șase de mii plus două sute nouăzeci și opt de mii. Rotunjește și compensează. Cât fac?', var: ['754 000', '756 000', '744 000'], corect: '754 000', bine: 'Bravo! Plus trei sute de mii fac șapte sute cincizeci și șase de mii. Scădem cele două mii puse în plus: șapte sute cincizeci și patru de mii.', rau: 'Adunăm trei sute de mii și obținem șapte sute cincizeci și șase de mii. Am pus două mii în plus, deci le scădem: șapte sute cincizeci și patru de mii.' }, s: { creta: ['456 000 + 298 000 = ?'], cretaY: 140 } },

  // Trucuri la scădere
  { cap: 4, c: 'B', poza: 'arata', t: 'Și la scădere avem trucuri. Când scădem două numere unul după altul, le putem aduna întâi și scădem o singură dată suma lor. Spunem că scădem o sumă.', s: { creta: ['650 000 − 230 000 − 70 000', '= 650 000 − (230 000 + 70 000)', '= 650 000 − 300 000', '!= 350 000'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: diferența nu se schimbă dacă adăugăm același număr și la descăzut, și la scăzător. Așa facem din scăzător un număr rotund.', s: { creta: ['500 000 − 197 000', '= 503 000 − 200 000', '!= 303 000'], cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Pot să scad și pe bucăți? Opt sute patruzeci și șase de mii minus trei sute douăzeci de mii: întâi scad trei sute de mii, apoi douăzeci de mii.', s: { creta: ['846 000 − 320 000', '= 846 000 − 300 000 − 20 000', '= 546 000 − 20 000', '!= 526 000'], cretaY: 60 } },
  { c: 'B', poza: 'bucuros', t: 'Da! Scăzătorul se poate descompune, iar bucățile le scădem pe rând. Rezultatul este cinci sute douăzeci și șase de mii.' },
  { c: 'B', q: { text: '900 000 − 450 000 − 150 000 = ?', rostit: 'Nouă sute de mii minus patru sute cincizeci de mii minus o sută cincizeci de mii. Cât fac?', var: ['300 000', '600 000', '500 000'], corect: '300 000', bine: 'Corect! Cele două numere scăzute fac împreună șase sute de mii. Nouă sute de mii minus șase sute de mii fac trei sute de mii.', rau: 'Adunăm întâi ce scădem: patru sute cincizeci de mii plus o sută cincizeci de mii fac șase sute de mii. Apoi nouă sute de mii minus șase sute de mii fac trei sute de mii.' }, s: { creta: ['900 000 − 450 000 − 150 000 = ?'], cretaY: 140 } },
  { c: 'B', q: { text: '720 000 − 399 000 = ?', rostit: 'Șapte sute douăzeci de mii minus trei sute nouăzeci și nouă de mii. Adaugă o mie la ambele numere. Cât fac?', var: ['321 000', '319 000', '421 000'], corect: '321 000', bine: 'Bravo! Șapte sute douăzeci și una de mii minus patru sute de mii fac trei sute douăzeci și una de mii.', rau: 'Adăugăm o mie la ambele numere: șapte sute douăzeci și una de mii minus patru sute de mii. Rezultatul este trei sute douăzeci și una de mii.' }, s: { creta: ['720 000 − 399 000 = ?'], cretaY: 140 } },

  // Rotunjim și estimăm
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori nu avem nevoie de rezultatul exact, ci doar să știm cam cât de mare este. Atunci estimăm: rotunjim numerele și socotim cu numerele rotunde, în minte.', s: { creta: [], obiecte: [{ k: 'lupa', e: '🔎', m: 100, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Cum rotunjim? Ca să rotunjim la mii, ne uităm la cifra sutelor, cea din dreapta miilor. Dacă este zero, unu, doi, trei sau patru, rotunjim în jos. Dacă este cinci, șase, șapte, opt sau nouă, rotunjim în sus.', s: { obiecte: [], creta: ['347 862, rotunjit la mii:', 'cifra sutelor este 8 → în sus', '!347 862 ≈ 348 000'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Ca să rotunjim la zeci de mii, ne uităm la cifra miilor: șapte, deci în sus, la trei sute cincizeci de mii. La sute de mii ne uităm la cifra zecilor de mii: patru, deci în jos, la trei sute de mii.', s: { creta: ['347 862 ≈ 348 000 (la mii)', '347 862 ≈ 350 000 (la zeci de mii)', '347 862 ≈ 300 000 (la sute de mii)'], cretaY: 90 } },
  { c: 'B', q: { text: 'Rotunjește 584 316 la mii.', rostit: 'Rotunjește la mii numărul cinci sute optzeci și patru de mii trei sute șaisprezece.', var: ['584 000', '585 000', '580 000'], corect: '584 000', bine: 'Corect! Cifra sutelor este trei, deci rotunjim în jos: cinci sute optzeci și patru de mii.', rau: 'La mii ne uităm la cifra sutelor. Este trei, mai mică decât cinci, deci rotunjim în jos: cinci sute optzeci și patru de mii.' }, s: { creta: ['584 316 ≈ ? (la mii)'], cretaY: 140 } },
  { c: 'B', q: { text: 'Rotunjește 625 500 la zeci de mii.', rostit: 'Rotunjește la zeci de mii numărul șase sute douăzeci și cinci de mii cinci sute.', var: ['630 000', '620 000', '626 000'], corect: '630 000', bine: 'Bravo! Cifra miilor este cinci, deci rotunjim în sus: șase sute treizeci de mii.', rau: 'La zeci de mii ne uităm la cifra miilor. Este cinci, iar la cinci rotunjim în sus: șase sute treizeci de mii.' }, s: { creta: ['625 500 ≈ ? (la zeci de mii)'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Acum estimăm o sumă. Două sute nouăzeci și opt de mii patru sute plus o sută nouă mii șapte sute. Rotunjim la zeci de mii: trei sute de mii plus o sută zece mii fac aproximativ patru sute zece mii. Rezultatul exact este aproape.', s: { creta: ['298 400 + 109 700', '≈ 300 000 + 110 000', '!≈ 410 000', 'exact: 298 400 + 109 700 = 408 100'], cretaY: 70 } },
  { c: 'B', q: { text: 'Cam cât face 702 300 − 197 900?', rostit: 'Rotunjește la zeci de mii și estimează: șapte sute două mii trei sute minus o sută nouăzeci și șapte de mii nouă sute. Cam cât face?', var: ['500 000', '600 000', '400 000'], corect: '500 000', bine: 'Corect! Șapte sute de mii minus două sute de mii fac cinci sute de mii. Rezultatul exact, cinci sute patru mii patru sute, este aproape.', rau: 'Rotunjim: șapte sute două mii trei sute devine șapte sute de mii, iar o sută nouăzeci și șapte de mii nouă sute devine două sute de mii. Diferența estimată este cinci sute de mii.' }, s: { creta: ['702 300 − 197 900 ≈ ?'], cretaY: 140 } },

  // Verificăm cu calculatorul
  { cap: 6, c: 'B', poza: 'arata', t: 'Calculatorul ne ajută să verificăm. Tastăm numărul fără spații, apăsăm plus sau minus, al doilea număr, apoi semnul egal. Calculatorul nu greșește, dar degetele pot apăsa o tastă greșită. De aceea estimăm înainte.', s: { obiecte: [ecran('0')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cineva a adunat patru sute treizeci și două de mii cinci sute cu o sută șaptezeci și opt de mii două sute. Estimarea dă cam șase sute zece mii. Pe ecran a apărut acest număr.', s: { obiecte: [ecran('450320')], creta: ['432 500 + 178 200 ≈ 430 000 + 180 000', '!≈ 610 000'], cretaY: 230 } },
  { c: 'B', q: { text: 'Pe ecran: 450320. Estimarea: 610 000. Rezultatul de pe ecran e bun?', rostit: 'Pe ecran a apărut patru sute cincizeci de mii trei sute douăzeci. Estimarea dă șase sute zece mii. Rezultatul de pe ecran este bun?', var: ['nu, e prea mic', 'da, e bun', 'nu, e prea mare'], corect: 'nu, e prea mic', bine: 'Bravo! Rezultatul e mult sub estimare. S-a tastat șaptesprezece mii opt sute douăzeci în loc de o sută șaptezeci și opt de mii două sute. Corect este șase sute zece mii șapte sute.', rau: 'Estimarea dă șase sute zece mii, iar pe ecran e mult mai puțin. S-a apăsat o tastă greșită. Rezultatul corect este șase sute zece mii șapte sute.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: scăderea nu are proprietățile adunării. Nu putem schimba ordinea numerelor. Nici parantezele nu le mutăm cum vrem, fiindcă rezultatul se schimbă.', s: { obiecte: [], creta: ['800 000 − 300 000 = 500 000 ✔', '300 000 − 800 000 ✘ nu se poate', '(800 000 − 300 000) − 100 000 = 400 000', '800 000 − (300 000 − 100 000) = 600 000'], cretaY: 60 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: compensarea la scădere. Dacă scădem un număr rotunjit în sus, am scăzut prea mult. Deci adăugăm înapoi diferența, nu o mai scădem încă o dată.', s: { creta: ['610 000 − 298 000', '610 000 − 300 000 = 310 000', 'corect: 310 000 + 2 000 = 312 000 ✔', 'greșit: 310 000 − 2 000 = 308 000 ✘'], cretaY: 60 } },
  { c: 'B', q: { text: '530 000 − 199 000 = ?', rostit: 'Cinci sute treizeci de mii minus o sută nouăzeci și nouă de mii. Cât fac?', var: ['331 000', '329 000', '341 000'], corect: '331 000', bine: 'Corect! Minus două sute de mii rămân trei sute treizeci de mii. Am scăzut o mie în plus, deci o adăugăm: trei sute treizeci și una de mii.', rau: 'Scădem două sute de mii și rămân trei sute treizeci de mii. Dar am scăzut o mie prea mult, deci o adăugăm înapoi: trei sute treizeci și una de mii.' }, s: { creta: ['530 000 − 199 000 = ?'], cretaY: 140 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană e la rotunjire. Ne uităm doar la o singură cifră: cea din dreapta ordinului la care rotunjim. Iar la cifra cinci rotunjim în sus.', s: { creta: ['45 000 ≈ 50 000 (la zeci de mii)', '44 900 ≈ 40 000 (la zeci de mii)'], cretaY: 120 } },
  { c: 'B', q: { text: 'Rotunjit la zeci de mii, 64 999 devine:', rostit: 'Rotunjește la zeci de mii numărul șaizeci și patru de mii nouă sute nouăzeci și nouă.', var: ['60 000', '70 000', '65 000'], corect: '60 000', bine: 'Perfect! Ne uităm doar la cifra miilor, patru, deci rotunjim în jos. Cifrele de după ea nu contează, chiar dacă sunt nouă.', rau: 'La zeci de mii ne uităm numai la cifra miilor. Ea este patru, deci rotunjim în jos: șaizeci de mii.' }, s: { creta: ['64 999 ≈ ? (la zeci de mii)'], cretaY: 140 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum, o problemă. Elevii unui oraș au strâns hârtie pentru reciclare timp de trei luni. Pe tablă vezi câte kilograme au strâns în fiecare lună. Ei sperau să treacă de trei sute de mii de kilograme.', s: { obiecte: RECICLARE, creta: ['87 600 + 112 400 + 95 300 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Întâi estimăm, rotunjind la zeci de mii: nouăzeci de mii, o sută zece mii și o sută de mii. Împreună, trei sute de mii. Estimarea a ieșit chiar la prag!', s: { creta: ['≈ 90 000 + 110 000 + 100 000', '!≈ 300 000'], cretaY: 230 } },
  { c: 'B', q: { text: '87 600 + 112 400 + 95 300 = ?', rostit: 'Calculează exact. Grupează prima lună cu a doua. Câte kilograme de hârtie s-au strâns?', var: ['295 300', '305 300', '294 300'], corect: '295 300', bine: 'Bravo! Primele două luni fac fix două sute de mii de kilograme. Cu luna mai, sunt două sute nouăzeci și cinci de mii trei sute.', rau: 'Optzeci și șapte de mii șase sute plus o sută douăsprezece mii patru sute fac două sute de mii. Plus nouăzeci și cinci de mii trei sute: două sute nouăzeci și cinci de mii trei sute.' } },
  { c: 'C', poza: 'gandeste', t: 'Estimarea dădea trei sute de mii. Deci au trecut de prag?' },
  { c: 'B', poza: 'arata', t: 'Nu! Au strâns două sute nouăzeci și cinci de mii trei sute de kilograme, puțin sub prag. Când rezultatul e aproape de un prag, estimarea nu ne ajunge. Atunci calculăm exact și verificăm cu calculatorul.', s: { obiecte: [ecran('295300')], creta: ['295 300 este sub 300 000'], cretaY: 230 } },
  { c: 'B', q: { text: 'Câte kilograme au lipsit până la 300 000?', rostit: 'Câte kilograme au lipsit până la trei sute de mii?', var: ['4 700', '5 700', '14 700'], corect: '4 700', bine: 'Corect! Trei sute de mii minus două sute nouăzeci și cinci de mii trei sute fac patru mii șapte sute.', rau: 'Completăm: de la două sute nouăzeci și cinci de mii trei sute mai sunt șapte sute până la două sute nouăzeci și șase de mii, apoi încă patru mii. În total, patru mii șapte sute.' }, s: { obiecte: [], creta: ['300 000 − 295 300 = ?'], cretaY: 140 } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Comutativitatea: schimbăm ordinea termenilor, suma rămâne aceeași.', 'Asociativitatea: grupăm termenii oricum, suma rămâne aceeași.', 'Zero este elementul neutru: adunat cu un număr, nu îl schimbă.', 'Calcul rapid: grupăm, descompunem pe clase, rotunjim și compensăm.', 'Scăderea nu are aceste proprietăți: nu schimbăm ordinea numerelor.', 'Rotunjim după cifra din dreapta ordinului: 0–4 în jos, 5–9 în sus.', 'Estimăm întâi, apoi verificăm cu calculatorul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Comutativitate: termenii își pot schimba locul.', 'Asociativitate: termenii se pot grupa oricum.', 'Element neutru: numărul care nu schimbă rezultatul, la adunare zero.', 'A estima: a afla cam cât face, fără calcul exact.', 'A compensa: a da înapoi ce am pus sau am luat în plus.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'La adunare: termen + termen = sumă. La scădere: descăzut − scăzător = diferență.',
    'Comutativitatea: a + b = b + a. Schimbăm ordinea termenilor, suma rămâne aceeași.',
    'Asociativitatea: (a + b) + c = a + (b + c). Grupăm termenii oricum, suma rămâne aceeași.',
    'Zero este elementul neutru al adunării: a + 0 = 0 + a = a.',
    'Calcul rapid: grupăm termenii care dau numere rotunde, descompunem pe clase, rotunjim și compensăm (215 000 + 399 000 = 615 000 − 1 000).',
    'La scădere: scădem o sumă (650 000 − 230 000 − 70 000 = 650 000 − 300 000); diferența nu se schimbă dacă adăugăm același număr la ambele numere.',
    'Rotunjirea: ne uităm la cifra din dreapta ordinului; 0, 1, 2, 3, 4 → în jos; 5, 6, 7, 8, 9 → în sus. 347 862 ≈ 350 000.',
    'Estimăm înainte, ca să prindem greșelile mari; aproape de un prag calculăm exact și verificăm cu calculatorul.',
  ],
  cuvinte: [
    { cuvant: 'comutativitate', sens: 'proprietatea de a schimba ordinea termenilor fără să se schimbe suma' },
    { cuvant: 'asociativitate', sens: 'proprietatea de a grupa termenii oricum fără să se schimbe suma' },
    { cuvant: 'element neutru', sens: 'numărul care nu schimbă rezultatul; la adunare, zero' },
    { cuvant: 'a estima', sens: 'a afla cam cât face un calcul, cu numere rotunjite' },
    { cuvant: 'a compensa', sens: 'a adăuga sau a scădea înapoi ce am pus sau am luat în plus' },
  ],
  intrebari: [
    { q: 'Calculează rapid: 37 500 + 81 000 + 62 500.', r: '181 000 (37 500 + 62 500 = 100 000)' },
    { q: 'Rotunjește 456 789 la zeci de mii.', r: '460 000 (cifra miilor este 6)' },
    { q: 'Calculează rapid: 840 000 − 298 000.', r: '542 000 (840 000 − 300 000 + 2 000)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Privește întâi numerele: grupează, descompune sau rotunjește și compensează. Estimează ca să verifici.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('64 000 + 285 000 = 285 000 + ?', 'Șaizeci și patru de mii plus două sute optzeci și cinci de mii egal două sute optzeci și cinci de mii plus ce număr?', '64 000', ['285 000', '349 000'], 'Comutativitatea: schimbăm ordinea termenilor, iar suma rămâne aceeași.'),
    e('0 + 507 090 = ?', 'Zero plus cinci sute șapte mii nouăzeci. Cât fac?', '507 090', ['57 090', '0'], 'Zero este elementul neutru: nu schimbă numărul.'),
    e('Cum se numește rezultatul adunării?', null, 'sumă', ['diferență', 'termen'], 'Numerele adunate sunt termeni, iar rezultatul lor este suma.'),
    e('Proba scăderii 600 000 − 250 000 = 350 000 este:', 'Care este proba scăderii șase sute de mii minus două sute cincizeci de mii egal trei sute cincizeci de mii?', '350 000 + 250 000', ['600 000 + 250 000', '350 000 − 250 000'], 'Proba scăderii se face prin adunare: diferența plus scăzătorul dau descăzutul.'),
    e('145 000 + 238 000 + 55 000 = ?', 'O sută patruzeci și cinci de mii plus două sute treizeci și opt de mii plus cincizeci și cinci de mii. Cât fac?', '438 000', ['428 000', '448 000'], 'Grupează primul termen cu ultimul: fac două sute de mii.'),
    // mediu
    e('Rotunjește 238 610 la mii.', 'Rotunjește la mii numărul două sute treizeci și opt de mii șase sute zece.', '239 000', ['238 000', '240 000'], 'Ne uităm la cifra sutelor: șase, deci în sus.'),
    e('Rotunjește 451 200 la sute de mii.', 'Rotunjește la sute de mii numărul patru sute cincizeci și una de mii două sute.', '500 000', ['400 000', '450 000'], 'Ne uităm la cifra zecilor de mii: cinci, deci în sus.'),
    e('508 000 + 297 000 = ?', 'Cinci sute opt mii plus două sute nouăzeci și șapte de mii. Cât fac?', '805 000', ['803 000', '795 000'], 'Adună trei sute de mii, apoi scade cele trei mii puse în plus.'),
    e('700 000 − 180 000 − 120 000 = ?', 'Șapte sute de mii minus o sută optzeci de mii minus o sută douăzeci de mii. Cât fac?', '400 000', ['640 000', '420 000'], 'Adună întâi numerele scăzute, apoi scade o singură dată suma lor.'),
    e('830 000 − 499 000 = ?', 'Opt sute treizeci de mii minus patru sute nouăzeci și nouă de mii. Cât fac?', '331 000', ['329 000', '431 000'], 'Adaugă o mie la ambele numere: scăzătorul devine un număr rotund.'),
    // de gândire
    e('Cam cât face 289 700 + 410 200 + 199 800?', 'Două sute optzeci și nouă de mii șapte sute plus patru sute zece mii două sute plus o sută nouăzeci și nouă de mii opt sute. Cam cât face?', '900 000', ['800 000', '700 000'], 'Rotunjește fiecare termen la zeci de mii, apoi adună numerele rotunde.'),
    e('Calculatorul arată: 186 400 + 23 700 = 423 400. Care era rezultatul corect?', 'Pe ecranul calculatorului: o sută optzeci și șase de mii patru sute plus douăzeci și trei de mii șapte sute egal patru sute douăzeci și trei de mii patru sute. Care era rezultatul corect?', '210 100', ['423 400', '200 100'], 'Estimează întâi: cam o sută nouăzeci de mii plus douăzeci de mii. Apoi calculează exact.'),
    e('Care calcul este greșit?', null, '500 000 − 200 000 = 200 000 − 500 000', ['300 000 + 0 = 300 000', '(1 + 2) + 3 = 1 + (2 + 3)'], 'Scăderea nu este comutativă: nu putem schimba ordinea numerelor.'),
    e('Un magazin a vândut 125 600 de caiete toamna și 74 400 iarna. A vândut peste 200 000?', 'Un magazin a vândut o sută douăzeci și cinci de mii șase sute de caiete toamna și șaptezeci și patru de mii patru sute iarna. A vândut peste două sute de mii de caiete?', 'nu, fix 200 000', ['da, peste', 'nu, sub'], 'Calculează exact: suma este chiar la prag.'),
  ];
}

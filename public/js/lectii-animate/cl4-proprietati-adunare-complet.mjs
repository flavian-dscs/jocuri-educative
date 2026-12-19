// Matematică, clasa a IV-a (varianta Completă): Proprietățile adunării cu numere până la 1 000 000, cu numele exacte (termeni, sumă,
// comutativitate, asociativitate cu paranteze, zero ca element neutru și termenul necunoscut zero), tehnici de calcul rapid (grupări,
// descompunerea pe clase, rotunjire și compensare, mutarea între termeni), trucuri la scădere (scăderea unei sume, diferența care nu se
// schimbă), capcanele (scăderea nu e comutativă și nici asociativă, compensarea în sens greșit, tasta greșită la calculator), estimarea
// și limitele ei (rezultatul aproape de un prag), verificarea cu calculatorul, o problemă cu vizitatorii unui festival. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-proprietati-adunare-complet', baza: 'cl4-proprietati-adunare', titlu: 'Proprietățile adunării, estimare și calcul rapid', icon: '⚡', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-proprietati-adunare-calcul-rapid'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ecranul unui calculator: numerele apar fără spații între clase
const ecran = (w, y = 110) => ({ k: 'calc', w, box: true, bg: '#1f2937', c: '#86efac', m: 46, l: 'ecranul calculatorului', x: 312, y });
// cele trei zile ale festivalului
const FESTIVAL = [
  { k: 'z1', e: '🎪', l: 'vineri: 128 400', m: 70, x: 110, y: 110 },
  { k: 'z2', e: '🎡', l: 'sâmbătă: 171 600', m: 70, x: 312, y: 110 },
  { k: 'z3', e: '🎠', l: 'duminică: 96 700', m: 70, x: 514, y: 110 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm să socotim cu numere mari repede și sigur. Folosim proprietățile adunării, trucuri de calcul rapid, estimarea și calculatorul.' },
  { c: 'C', poza: 'gandeste', t: 'Eu adun orice în coloană. De ce aș avea nevoie de trucuri?' },
  { c: 'B', poza: 'arata', t: 'Coloana e sigură, dar uneori ne pierdem timpul. Privește: o sută nouăzeci și nouă de mii nouă sute nouăzeci și nouă, plus unu, plus patru sute de mii. Aici nu e nevoie de coloană!', s: { creta: ['199 999 + 1 + 400 000 = ?'], cretaY: 150 } },
  { c: 'B', q: { text: '199 999 + 1 + 400 000 = ?', rostit: 'O sută nouăzeci și nouă de mii nouă sute nouăzeci și nouă, plus unu, plus patru sute de mii. Cât fac?', var: ['600 000', '599 999', '600 001'], corect: '600 000', bine: 'Bravo! Primii doi termeni fac fix două sute de mii. Cu încă patru sute de mii, avem șase sute de mii.', rau: 'Adunăm întâi unu: o sută nouăzeci și nouă de mii nouă sute nouăzeci și nouă devine două sute de mii. Plus patru sute de mii fac șase sute de mii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numerele pe care le adunăm se numesc termeni, iar rezultatul se numește sumă. Prima proprietate are un nume științific: comutativitatea. Dacă schimbăm ordinea termenilor, suma nu se schimbă.', s: { creta: ['43 000 + 508 000 = 551 000', '508 000 + 43 000 = 551 000'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'A doua proprietate este asociativitatea. Când avem trei sau mai mulți termeni, îi putem grupa oricum. Parantezele arată ce adunăm întâi, iar suma iese la fel.', s: { creta: ['(160 000 + 240 000) + 75 500', '= 400 000 + 75 500 = 475 500', '160 000 + (240 000 + 75 500)', '= 160 000 + 315 500 = 475 500'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'A treia: zero este elementul neutru al adunării. Adunat cu orice număr, îl lasă neschimbat. Și invers: dacă suma este egală cu un termen, atunci celălalt termen este zero.', s: { creta: ['0 + 850 007 = 850 007', '463 120 + ? = 463 120', '!? = 0'], cretaY: 100 } },
  { c: 'B', q: { text: '318 000 + 0 = 318 000. Ce proprietate vedem?', rostit: 'Trei sute optsprezece mii plus zero egal trei sute optsprezece mii. Ce proprietate a adunării vedem aici?', var: ['elementul neutru', 'comutativitatea', 'asociativitatea'], corect: 'elementul neutru', bine: 'Corect! Zero nu schimbă suma: este elementul neutru al adunării.', rau: 'Am adunat zero, iar numărul a rămas același. Zero este elementul neutru al adunării.' }, s: { creta: ['318 000 + 0 = 318 000'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum, trucurile. Primul sunt grupările: căutăm termeni care se completează până la un număr rotund. Treizeci și cinci de mii șase sute cu șaizeci și patru de mii patru sute fac o sută de mii, la fel ca optsprezece mii cu optzeci și două de mii.', s: { creta: ['35 600 + 18 000 + 64 400 + 82 000', '= (35 600 + 64 400) + (18 000 + 82 000)', '= 100 000 + 100 000', '!= 200 000'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Al doilea truc: descompunerea pe clase. Adunăm separat miile și separat unitățile, apoi le punem împreună. Fiecare calcul e mic și se face ușor în minte.', s: { creta: ['346 250 + 128 430', 'mii: 346 000 + 128 000 = 474 000', 'unități: 250 + 430 = 680', '!474 000 + 680 = 474 680'], cretaY: 60 } },
  { c: 'B', poza: 'arata', t: 'Al treilea truc: rotunjirea și compensarea. O sută nouăzeci și opt de mii e aproape de două sute de mii. Adunăm două sute de mii, apoi scădem cele două mii puse în plus.', s: { creta: ['427 000 + 198 000', '= 427 000 + 200 000 − 2 000', '= 627 000 − 2 000', '!= 625 000'], cretaY: 60 } },
  { c: 'B', q: { text: '356 000 + 299 000 = ?', rostit: 'Trei sute cincizeci și șase de mii plus două sute nouăzeci și nouă de mii. Folosește rotunjirea și compensarea. Cât fac?', var: ['655 000', '657 000', '645 000'], corect: '655 000', bine: 'Bravo! Trei sute cincizeci și șase de mii plus trei sute de mii fac șase sute cincizeci și șase de mii. Am pus o mie în plus, deci o scădem: șase sute cincizeci și cinci de mii.', rau: 'Rotunjim două sute nouăzeci și nouă de mii la trei sute de mii și obținem șase sute cincizeci și șase de mii. Apoi scădem mia pusă în plus: șase sute cincizeci și cinci de mii.' }, s: { creta: ['356 000 + 299 000 = ?'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Avem trucuri și la scădere. Când scădem două numere unul după altul, le putem aduna întâi și scădem o singură dată suma lor.', s: { creta: ['500 000 − 120 000 − 80 000', '= 500 000 − (120 000 + 80 000)', '= 500 000 − 200 000', '!= 300 000'], cretaY: 60 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu: nouă sute de mii minus trei sute cincizeci de mii minus o sută cincizeci de mii. Cele două fac împreună cinci sute de mii, deci rămân patru sute de mii!', s: { creta: ['900 000 − 350 000 − 150 000', '= 900 000 − 500 000', '!= 400 000'], cretaY: 90 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Alt truc la scădere: diferența nu se schimbă dacă adăugăm același număr și la descăzut, și la scăzător. Așa aducem scăzătorul la un număr rotund.', s: { creta: ['600 000 − 298 000', '= 602 000 − 300 000', '!= 302 000'], cretaY: 90 } },
  { c: 'B', q: { text: '750 000 − 399 000 = ?', rostit: 'Șapte sute cincizeci de mii minus trei sute nouăzeci și nouă de mii. Adaugă o mie la ambele numere. Cât fac?', var: ['351 000', '349 000', '361 000'], corect: '351 000', bine: 'Bravo! Șapte sute cincizeci și una de mii minus patru sute de mii fac trei sute cincizeci și una de mii.', rau: 'Adăugăm o mie la ambele numere: șapte sute cincizeci și una de mii minus patru sute de mii. Rezultatul este trei sute cincizeci și una de mii.' }, s: { creta: ['750 000 − 399 000 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Și la adunare pot muta ceva de la un termen la altul? La două sute nouăzeci și opt de mii plus o sută patruzeci și șapte de mii, dau două mii primului termen. Obțin trei sute de mii plus o sută patruzeci și cinci de mii, adică patru sute patruzeci și cinci de mii!', s: { creta: ['298 000 + 147 000', '= 300 000 + 145 000', '!= 445 000'], cretaY: 90 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ce ai adăugat la un termen ai luat de la celălalt, deci suma a rămas aceeași. Ține minte diferența: la adunare mutăm de la un termen la altul, iar la scădere adăugăm la ambele numere.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scăderea nu are proprietățile adunării. Nu putem schimba ordinea numerelor. Și nici nu putem pune parantezele oriunde, fiindcă rezultatul se schimbă.', s: { creta: ['800 000 − 500 000 − 200 000 = 100 000 ✔', '800 000 − (500 000 − 200 000) = 500 000 ✘'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: compensarea la scădere. Dacă scădem un număr rotunjit în sus, am scăzut prea mult. Deci adăugăm înapoi diferența, nu o mai scădem încă o dată.', s: { creta: ['520 000 − 199 000', '520 000 − 200 000 = 320 000', 'corect: 320 000 + 1 000 = 321 000 ✔', 'greșit: 320 000 − 1 000 = 319 000 ✘'], cretaY: 60 } },
  { c: 'B', q: { text: '640 000 − 298 000 = ?', rostit: 'Șase sute patruzeci de mii minus două sute nouăzeci și opt de mii. Cât fac?', var: ['342 000', '338 000', '352 000'], corect: '342 000', bine: 'Corect! Șase sute patruzeci de mii minus trei sute de mii fac trei sute patruzeci de mii. Am scăzut două mii în plus, deci le adăugăm: trei sute patruzeci și două de mii.', rau: 'Scădem trei sute de mii și rămân trei sute patruzeci de mii. Dar am scăzut două mii prea mult, deci le adăugăm înapoi: trei sute patruzeci și două de mii.' }, s: { creta: ['640 000 − 298 000 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: calculatorul. El nu greșește, dar degetele noastre pot apăsa o tastă greșită. De aceea estimăm înainte. Cineva a calculat cinci sute douăsprezece mii trei sute plus optzeci și șapte de mii nouă sute.', s: { obiecte: [ecran('521090')], creta: ['512 300 + 87 900 ≈ 510 000 + 90 000', '!≈ 600 000'], cretaY: 230 } },
  { c: 'B', q: { text: 'Pe ecran: 521090. Estimarea: 600 000. Rezultatul de pe ecran e bun?', rostit: 'Pe ecran a apărut cinci sute douăzeci și una de mii nouăzeci. Estimarea dă șase sute de mii. Rezultatul de pe ecran este bun?', var: ['nu, e prea mic', 'da, e bun', 'nu, e prea mare'], corect: 'nu, e prea mic', bine: 'Bravo! Rezultatul e mult sub estimare. S-a tastat opt mii șapte sute nouăzeci în loc de optzeci și șapte de mii nouă sute. Corect este șase sute de mii două sute.', rau: 'Estimarea dă șase sute de mii, iar pe ecran este mult mai puțin. S-a apăsat o tastă greșită: rezultatul corect este șase sute de mii două sute.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, o problemă adevărată. Un oraș a organizat un festival de trei zile. Pe tablă vezi câți vizitatori au venit în fiecare zi. Organizatorii speră că au avut peste patru sute de mii de vizitatori.', s: { obiecte: FESTIVAL, creta: ['128 400 + 171 600 + 96 700 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Întâi estimăm, rotunjind la zeci de mii. O sută treizeci de mii, o sută șaptezeci de mii și o sută de mii fac împreună patru sute de mii. Estimarea a ieșit chiar la prag!', s: { creta: ['≈ 130 000 + 170 000 + 100 000', '!≈ 400 000'], cretaY: 230 } },
  { c: 'B', q: { text: '128 400 + 171 600 + 96 700 = ?', rostit: 'Calculează exact. Grupează vinerea cu sâmbăta. Câți vizitatori au venit în total?', var: ['396 700', '386 700', '397 600'], corect: '396 700', bine: 'Bravo! Vineri și sâmbătă au venit fix trei sute de mii de vizitatori. Cu cei de duminică, sunt trei sute nouăzeci și șase de mii șapte sute.', rau: 'O sută douăzeci și opt de mii patru sute plus o sută șaptezeci și una de mii șase sute fac trei sute de mii. Plus nouăzeci și șase de mii șapte sute: trei sute nouăzeci și șase de mii șapte sute.' }, s: { creta: ['128 400 + 171 600 + 96 700 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Estimarea dădea patru sute de mii. Deci au fost peste patru sute de mii de vizitatori?' },
  { c: 'B', poza: 'arata', t: 'Nu! Au fost trei sute nouăzeci și șase de mii șapte sute, adică puțin sub prag. Când rezultatul e aproape de un prag, estimarea nu ne ajunge. Atunci calculăm exact și verificăm cu calculatorul.', s: { obiecte: [ecran('396700')], creta: ['396 700 este sub 400 000'], cretaY: 250 } },
  { c: 'B', q: { text: 'Câți vizitatori au lipsit până la 400 000?', rostit: 'Câți vizitatori au lipsit până la patru sute de mii?', var: ['3 300', '13 300', '4 300'], corect: '3 300', bine: 'Corect! Patru sute de mii minus trei sute nouăzeci și șase de mii șapte sute fac trei mii trei sute. Am putut socoti și completând: trei sute până la trei sute nouăzeci și șapte de mii, apoi încă trei mii.', rau: 'Completăm până la patru sute de mii: de la trei sute nouăzeci și șase de mii șapte sute mai sunt trei sute până la trei sute nouăzeci și șapte de mii, apoi încă trei mii. În total, trei mii trei sute.' }, s: { obiecte: [], creta: ['400 000 − 396 700 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Privesc întâi numerele și aleg trucul potrivit. Estimez ca să prind greșelile mari, iar aproape de prag calculez exact și verific.', s: { creta: ['!400 000 − 396 700 = 3 300'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile adunării și cum socotim repede și sigur.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile adunării și calculul rapid', randuri: ['Comutativitatea: schimbăm ordinea termenilor, suma rămâne.', 'Asociativitatea: grupăm termenii oricum, suma rămâne.', 'Zero este elementul neutru al adunării.', 'Calcul rapid: grupăm, descompunem pe clase, rotunjim și compensăm.', 'Estimăm întâi; aproape de prag calculăm exact și verificăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Privește întâi numerele: grupează, descompune sau rotunjește și compensează. Estimează ca să verifici.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('64 000 + 285 000 = 285 000 + ?', 'Șaizeci și patru de mii plus două sute optzeci și cinci de mii egal două sute optzeci și cinci de mii plus ce număr?', '64 000', ['285 000', '349 000'], 'Comutativitatea: schimbăm ordinea termenilor, iar suma rămâne aceeași.'),
    b('0 + 507 090 = ?', 'Zero plus cinci sute șapte mii nouăzeci. Cât fac?', '507 090', ['57 090', '0'], 'Zero este elementul neutru: nu schimbă suma.'),
    b('145 000 + 238 000 + 55 000 = ?', 'O sută patruzeci și cinci de mii plus două sute treizeci și opt de mii plus cincizeci și cinci de mii. Cât fac?', '438 000', ['428 000', '448 000'], 'Grupează primul termen cu ultimul: fac două sute de mii.'),
    // mediu
    e('508 000 + 297 000 = ?', 'Cinci sute opt mii plus două sute nouăzeci și șapte de mii. Cât fac?', '805 000', ['803 000', '795 000'], 'Adună trei sute de mii, apoi scade cele trei mii puse în plus.'),
    e('700 000 − 180 000 − 120 000 = ?', 'Șapte sute de mii minus o sută optzeci de mii minus o sută douăzeci de mii. Cât fac?', '400 000', ['640 000', '420 000'], 'Adună întâi numerele scăzute, apoi scade o singură dată suma lor.'),
    e('830 000 − 499 000 = ?', 'Opt sute treizeci de mii minus patru sute nouăzeci și nouă de mii. Cât fac?', '331 000', ['329 000', '431 000'], 'Adaugă o mie la ambele numere: scăzătorul devine un număr rotund.'),
    // de gândire
    e('Cam cât face 289 700 + 410 200 + 199 800?', 'Două sute optzeci și nouă de mii șapte sute plus patru sute zece mii două sute plus o sută nouăzeci și nouă de mii opt sute. Cam cât face?', '900 000', ['800 000', '700 000'], 'Rotunjește fiecare termen la zeci de mii, apoi adună numerele rotunde.'),
    e('Calculatorul arată: 186 400 + 23 700 = 423 400. Care era rezultatul corect?', 'Pe ecranul calculatorului: o sută optzeci și șase de mii patru sute plus douăzeci și trei de mii șapte sute egal patru sute douăzeci și trei de mii patru sute. Care era rezultatul corect?', '210 100', ['423 400', '200 100'], 'Estimează întâi: cam o sută nouăzeci de mii plus douăzeci de mii. Apoi calculează exact.'),
  ];
}

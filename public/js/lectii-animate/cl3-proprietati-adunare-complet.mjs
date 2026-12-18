// Matematică, clasa a III-a (varianta Completă): termenii adunării și ai scăderii (termeni, sumă, descăzut, scăzător, diferență),
// proprietățile adunării (schimbarea ordinii, gruparea termenilor, zero ca element neutru; zero la scădere), proba adunării și a scăderii
// în două feluri, capcanele (scăderea nu se poate „întoarce” și nici grupa altfel), estimarea prin rotunjire și limitele ei,
// o problemă de cumpărături cu grupare, rest și probă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-proprietati-adunare-complet', baza: 'cl3-proprietati-adunare', titlu: 'Secretele adunării, proba și estimarea', icon: '✅', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-proprietati-adunare-proba'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// un rând de calcul cu numele fiecărui număr dedesubt
const randCalcul = (p, [a, semn, b, rez], [la, lb, lr], y) => [
  { k: `${p}a`, w: a, m: 40, x: 110, y }, { k: `${p}s`, w: semn, m: 40, x: 205, y }, { k: `${p}b`, w: b, m: 40, x: 300, y },
  { k: `${p}e`, w: '=', m: 40, x: 395, y }, { k: `${p}r`, w: rez, m: 40, x: 495, y, c: '#86efac' },
  { k: `${p}la`, w: la, box: true, bg: '#bfdbfe', m: 18, x: 110, y: y + 58 },
  { k: `${p}lb`, w: lb, box: true, bg: '#bfdbfe', m: 18, x: 300, y: y + 58 },
  { k: `${p}lr`, w: lr, box: true, bg: '#bbf7d0', m: 18, x: 495, y: y + 58 },
];
const TERMENI = [
  ...randCalcul('ad', ['3450', '+', '1320', '4770'], ['termen', 'termen', 'sumă'], 70),
  ...randCalcul('sc', ['5000', '−', '1800', '3200'], ['descăzut', 'scăzător', 'diferență'], 240),
];
const CUMPARATURI = [
  { k: 'bici', e: '🚲', l: 'bicicleta: 1250 lei', m: 70, x: 130, y: 90 },
  { k: 'casca', e: '⛑️', l: 'casca: 175 lei', m: 70, x: 320, y: 90 },
  { k: 'lacat', e: '🔒', l: 'lacătul: 75 lei', m: 70, x: 500, y: 90 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi aflăm trei proprietăți ale adunării, cu care socotim mai repede. Apoi învățăm să ne verificăm calculele prin probă și prin estimare.' },
  { c: 'C', poza: 'gandeste', t: 'Adunarea o știu de mult. Ce mai e de aflat despre ea?' },
  { c: 'B', poza: 'arata', t: 'Întâi, cuvintele matematicii. Numerele pe care le adunăm se numesc termeni, iar rezultatul se numește sumă. La scădere avem descăzutul, scăzătorul și diferența.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: 'În 2500 + 700 = 3200, cum se numește 3200?', rostit: 'Două mii cinci sute plus șapte sute egal trei mii două sute. Cum se numește trei mii două sute?', var: ['suma', 'termenul', 'diferența'], corect: 'suma', bine: 'Corect! Rezultatul adunării este suma. Două mii cinci sute și șapte sute sunt termenii.', rau: 'Rezultatul adunării se numește sumă. Numerele adunate, două mii cinci sute și șapte sute, sunt termenii.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima proprietate: schimbăm ordinea termenilor, iar suma rămâne aceeași. Două mii trei sute plus cinci sute dau două mii opt sute, la fel ca cinci sute plus două mii trei sute.', s: { obiecte: [], creta: ['2300 + 500 = 2800', '500 + 2300 = 2800', '!2300 + 500 = 500 + 2300'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Numele ei științific este comutativitate. Ne ajută la socotit în minte, fiindcă e mai ușor să pornim de la numărul mare. Șapte plus o mie două sute? Pornim de la o mie două sute și mai adăugăm șapte.', s: { creta: ['7 + 1200 = 1200 + 7', '!= 1207'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A doua proprietate apare când adunăm trei termeni. Putem aduna întâi primii doi sau întâi ultimii doi. Suma iese aceeași. Parantezele ne arată ce calculăm mai întâi.', s: { creta: ['(320 + 180) + 455 = 500 + 455 = 955', '320 + (180 + 455) = 320 + 635 = 955'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Proprietatea se numește asociativitate. Căutăm termeni care împreună fac un număr rotund. O mie trei sute șaptezeci și cinci cu șase sute douăzeci și cinci fac exact două mii. Apoi adăugăm două mii patru sute optzeci.', s: { creta: ['1375 + 2480 + 625', '= (1375 + 625) + 2480', '= 2000 + 2480', '!= 4480'], cretaY: 90 } },
  { c: 'B', q: { text: '460 + 1725 + 540 = ?', rostit: 'Patru sute șaizeci plus o mie șapte sute douăzeci și cinci plus cinci sute patruzeci. Caută doi termeni care fac o mie. Cât fac?', var: [2725, 2625, 2715], corect: 2725, bine: 'Bravo! Patru sute șaizeci plus cinci sute patruzeci fac o mie. O mie plus o mie șapte sute douăzeci și cinci egal două mii șapte sute douăzeci și cinci.', rau: 'Grupăm patru sute șaizeci cu cinci sute patruzeci: fac o mie. Apoi adăugăm o mie șapte sute douăzeci și cinci: două mii șapte sute douăzeci și cinci.' }, s: { creta: ['460 + 1725 + 540 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia proprietate: orice număr adunat cu zero rămâne același, oricât de mare ar fi. Zero nu schimbă suma, de aceea se numește element neutru al adunării.', s: { creta: ['6082 + 0 = 6082', '0 + 975 = 975'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Zero apare și la scădere. Dacă scădem zero, numărul nu se schimbă. Dacă scădem un număr din el însuși, rezultatul este zero.', s: { creta: ['3518 − 0 = 3518', '3518 − 3518 = 0'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum verificarea. Proba ne arată dacă am calculat corect. La adunare, din sumă scădem unul dintre termeni și trebuie să obținem celălalt termen.', s: { creta: ['2645 + 1380 = 4025', 'Proba: 4025 − 1380 = 2645 ✔'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Putem face proba în două feluri: scădem al doilea termen sau pe primul. Patru mii douăzeci și cinci minus două mii șase sute patruzeci și cinci ne dă înapoi o mie trei sute optzeci.', s: { creta: ['2645 + 1380 = 4025', 'Proba: 4025 − 1380 = 2645 ✔', 'Sau: 4025 − 2645 = 1380 ✔'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Și la scădere? Cum fac proba?' },
  { c: 'B', poza: 'arata', t: 'La scădere, adunăm diferența cu scăzătorul și trebuie să obținem descăzutul. Sau scădem diferența din descăzut și obținem scăzătorul.', s: { creta: ['6000 − 2350 = 3650', 'Proba: 3650 + 2350 = 6000 ✔', 'Sau: 6000 − 3650 = 2350 ✔'], cretaY: 110 } },
  { c: 'B', q: { text: '8100 − 4700 = 3400. Proba: 3400 + 4700 = ?', rostit: 'Opt mii o sută minus patru mii șapte sute egal trei mii patru sute. Facem proba: trei mii patru sute plus patru mii șapte sute. Ce trebuie să obținem?', var: [8100, 4700, 3400], corect: 8100, bine: 'Corect! Proba scăderii trebuie să ne dea înapoi descăzutul, opt mii o sută.', rau: 'Diferența plus scăzătorul ne dau înapoi descăzutul: opt mii o sută. Dacă iese altceva, am greșit.' }, s: { creta: ['8100 − 4700 = 3400', 'Proba: 3400 + 4700 = ?'], cretaY: 130 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu una. Trei mii nouă sute plus două mii trei sute cincizeci egal șase mii două sute cincizeci. Proba: șase mii două sute cincizeci minus două mii trei sute cincizeci dă trei mii nouă sute!', s: { creta: ['3900 + 2350 = 6250', 'Proba: 6250 − 2350 = 3900 ✔'], cretaY: 130 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Proba ți-a dat înapoi primul termen, deci calculul este corect. Acum privește calculul unui coleg.', s: { creta: ['4568 + 2754 = 7212 ?', 'Proba: 7212 − 2754 = 4458'], cretaY: 130 } },
  { c: 'B', q: { text: 'Proba dă 4458, nu 4568. Ce facem?', rostit: 'La probă a ieșit patru mii patru sute cincizeci și opt, nu patru mii cinci sute șaizeci și opt. Ce facem?', var: ['refacem calculul', 'e corect așa', 'schimbăm proba'], corect: 'refacem calculul', bine: 'Exact! Proba nu a dat primul termen, deci adunarea e greșită. Refăcută, dă șapte mii trei sute douăzeci și doi.', rau: 'Proba trebuia să dea patru mii cinci sute șaizeci și opt. Nu a dat, deci refacem adunarea: rezultatul corect este șapte mii trei sute douăzeci și doi.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scăderea nu are proprietățile adunării. La scădere nu putem schimba ordinea. Cinci sute minus două sute fac trei sute, dar două sute minus cinci sute nu putem calcula cu numerele pe care le știm.', s: { creta: ['500 − 200 = 300 ✔', '200 − 500 = ? ✘'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Nici gruparea nu merge la scădere. Când avem doar scăderi, calculăm de la stânga la dreapta. Dacă grupăm ultimii doi termeni, obținem alt rezultat, greșit.', s: { creta: ['1000 − 300 − 200 = 700 − 200 = 500 ✔', '1000 − (300 − 200) = 900 ✘'], cretaY: 130 } },
  { c: 'B', q: { text: '2000 − 600 − 400 = ?', rostit: 'Două mii minus șase sute minus patru sute. Calculează de la stânga la dreapta. Cât fac?', var: [1000, 1800, 1200], corect: 1000, bine: 'Bravo! Două mii minus șase sute egal o mie patru sute, minus patru sute egal o mie.', rau: 'De la stânga la dreapta: două mii minus șase sute egal o mie patru sute. Apoi minus patru sute: o mie.' }, s: { creta: ['2000 − 600 − 400 = ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: uităm să trecem la ordinul următor. Proba ne-ar prinde, dar ne cere timp. Atunci folosim estimarea: rotunjim termenii și vedem cam cât trebuie să iasă.', s: { creta: ['2960 + 3070 = 5030 ?', 'Estimăm: 3000 + 3000 = 6000', '5030 e prea departe de 6000 ✘'], cretaY: 110 } },
  { c: 'B', q: { text: 'Estimează: 4890 + 2105. Care rezultat poate fi corect?', rostit: 'Patru mii opt sute nouăzeci plus două mii o sută cinci. Estimează: care rezultat poate fi corect?', var: [6995, 5995, 7995], corect: 6995, bine: 'Corect! Rotunjim: cinci mii plus două mii fac șapte mii. Șase mii nouă sute nouăzeci și cinci este foarte aproape.', rau: 'Rotunjim la mii: cinci mii plus două mii fac șapte mii. Rezultatul trebuie să fie aproape de șapte mii: șase mii nouă sute nouăzeci și cinci.' }, s: { creta: ['4890 + 2105 ≈ ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Atenție: estimarea ne spune doar cam cât iese. Ea prinde greșelile mari, dar nu și pe cele mici. Pentru siguranță deplină, facem proba.', s: { creta: ['Estimarea: cam cât iese', 'Proba: exact, sigur'], cretaY: 140 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum la cumpărături. Familia lui Radu cumpără o bicicletă, o cască și un lacăt. Prețurile sunt pe tablă. Cât plătesc în total?', s: { obiecte: CUMPARATURI, creta: ['1250 + 175 + 75 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '1250 + 175 + 75 = ?', rostit: 'O mie două sute cincizeci plus o sută șaptezeci și cinci plus șaptezeci și cinci. Grupează casca cu lacătul. Cât plătesc în total?', var: [1500, 1400, 1510], corect: 1500, bine: 'Bravo! O sută șaptezeci și cinci plus șaptezeci și cinci fac două sute cincizeci. Apoi o mie două sute cincizeci plus două sute cincizeci egal o mie cinci sute de lei.', rau: 'Grupăm casca cu lacătul: două sute cincizeci de lei. Plus o mie două sute cincizeci: o mie cinci sute de lei.' } },
  { c: 'B', q: { text: 'Plătesc cu 2000 de lei. Cât rest primesc?', rostit: 'Plătesc cu două mii de lei. Cât rest primesc?', var: [500, 600, 1500], corect: 500, bine: 'Corect! Două mii minus o mie cinci sute egal cinci sute. Proba: cinci sute plus o mie cinci sute egal două mii.', rau: 'Restul este diferența: două mii minus o mie cinci sute egal cinci sute de lei. Proba: cinci sute plus o mie cinci sute dau două mii.' }, s: { creta: ['1250 + 175 + 75 = 1500 lei', '2000 − 1500 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Caut termeni care fac un număr rotund, estimez cam cât iese, iar la final fac proba.', s: { obiecte: [], creta: ['Proba: 500 + 1500 = 2000 ✔'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte proprietățile adunării și cum ne verificăm.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Proprietățile adunării și proba', randuri: ['Schimbăm ordinea termenilor: suma rămâne aceeași.', 'Grupăm termenii: 1375 + 625 + 2480 = 2000 + 2480.', 'Zero este element neutru: 6082 + 0 = 6082.', 'Adunarea o verificăm prin scădere, scăderea prin adunare.', 'Estimăm rotunjind, ca să prindem greșelile mari.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Poți schimba ordinea și grupa termenii. Proba adunării se face prin scădere, proba scăderii prin adunare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('2450 + 380 = 380 + ?', 'Două mii patru sute cincizeci plus trei sute optzeci egal trei sute optzeci plus ce număr?', 2450, [380, 2830], 'Schimbăm ordinea termenilor, iar suma rămâne aceeași.'),
    b('9035 + 0 = ?', 'Nouă mii treizeci și cinci plus zero. Cât fac?', 9035, [9036, 0], 'Zero nu schimbă suma.'),
    b('Proba pentru 3200 + 1500 = 4700 este…', 'Trei mii două sute plus o mie cinci sute egal patru mii șapte sute. Care calcul este proba?', '4700 − 1500', ['4700 + 1500', '3200 − 1500'], 'La adunare, din sumă scădem un termen.'),
    // mediu
    e('325 + 1490 + 675 = ?', 'Trei sute douăzeci și cinci plus o mie patru sute nouăzeci plus șase sute șaptezeci și cinci. Cât fac?', 2490, [2390, 2480], 'Caută doi termeni care fac împreună o mie.'),
    e('Proba pentru 7300 − 2800 = 4500 este…', 'Șapte mii trei sute minus două mii opt sute egal patru mii cinci sute. Care calcul este proba?', '4500 + 2800', ['4500 − 2800', '7300 + 2800'], 'La scădere, adunăm diferența cu scăzătorul.'),
    e('Cam cât face 6020 + 1970?', 'Șase mii douăzeci plus o mie nouă sute șaptezeci. Cam cât face, dacă rotunjim la mii?', 8000, [7000, 9000], 'Rotunjește fiecare termen la mii, apoi adună.'),
    // de gândire
    e('Un elev a scris 3678 + 2455 = 5023. Care este rezultatul corect?', 'Un elev a scris: trei mii șase sute șaptezeci și opt plus două mii patru sute cincizeci și cinci egal cinci mii douăzeci și trei. Care este rezultatul corect?', 6133, [5133, 6123], 'Estimează întâi: rezultatul trebuie să fie cam șase mii. Apoi adună atent, cu trecere peste ordin.'),
    e('🚲 Bicicletă 1640 lei, cască 360 lei, pompă 85 lei. Cât costă tot?', 'O bicicletă costă o mie șase sute patruzeci de lei, o cască trei sute șaizeci de lei, iar o pompă optzeci și cinci de lei. Cât costă tot?', 2085, [1985, 2075], 'Grupează bicicleta cu casca: fac un număr rotund.'),
  ];
}

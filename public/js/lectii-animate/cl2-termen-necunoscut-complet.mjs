// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Aflarea termenului necunoscut, pe larg:
// termenii adunării (termeni, sumă) și ai scăderii (descăzut, scăzător, diferență), întregul și părțile,
// cele trei cazuri (termen necunoscut, descăzut necunoscut, scăzător necunoscut) cu numere până la 1000, proba,
// capcanele (unde stă cutia, proba uitată, cuvintele problemei), probleme cu bani și cu balanța. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-termen-necunoscut-complet', baza: 'cl2-termen-necunoscut', titlu: 'Numărul ascuns: aflăm termenul necunoscut', icon: '🔍', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-termen-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o cutie misterioasă care ascunde un număr
const cutie = (w = '?', x = 312, y = 100) => ({ k: 'cutie', w, box: true, bg: '#fde68a', m: 56, x, y });
// o operație cu numele termenilor dedesubt
const termeni = (a, semn, b, c, nume) => [
  { k: 't1', w: String(a), m: 56, x: 130, y: 110 }, { k: 'semn', w: semn, m: 56, x: 215, y: 110 }, { k: 't2', w: String(b), m: 56, x: 300, y: 110 },
  { k: 'eg', w: '=', m: 56, x: 385, y: 110 }, { k: 't3', w: String(c), m: 56, x: 480, y: 110, c: '#86efac' },
  { k: 'l1', w: nume[0], box: true, bg: '#bfdbfe', m: 20, x: 130, y: 200 },
  { k: 'l2', w: nume[1], box: true, bg: '#fde68a', m: 20, x: 300, y: 200 },
  { k: 'l3', w: nume[2], box: true, bg: '#bbf7d0', m: 20, x: 480, y: 200 },
];
// zece bile: șase roșii și patru albastre (întregul și cele două părți)
const BILE = [
  ...Array.from({ length: 10 }, (_, i) => ({ k: `b${i}`, e: i < 6 ? '🔴' : '🔵', m: 40, x: 90 + i * 50, y: 90 })),
  { k: 'p1', w: 'o parte: 6', box: true, bg: '#fecaca', m: 20, x: 215, y: 150 },
  { k: 'p2', w: 'cealaltă parte: 4', box: true, bg: '#bfdbfe', m: 20, x: 465, y: 150 },
  { k: 'tot', w: 'întregul: 10', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 30 },
];
const PUSCULITA = [{ k: 'pusc', e: '🐷', l: 'la început: ?', m: 76, x: 170, y: 90 }, { k: 'bunic', e: '👴', l: 'primește 150 de lei', m: 76, x: 450, y: 90 }];
const BALANTA = [
  { k: 'bal', e: '⚖️', m: 150, x: 312, y: 140 },
  cutie('?', 150, 80),
  { k: 'g300', w: '300 g', box: true, bg: '#e5e7eb', m: 24, x: 150, y: 150 },
  { k: 'g500', w: '500 g', box: true, bg: '#e5e7eb', m: 24, x: 474, y: 110 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem din nou detectivi de numere. Aflăm pe larg cum găsim numărul ascuns la adunare și la scădere, chiar și cu numere până la o mie.' },
  { c: 'C', poza: 'gandeste', t: 'Îmi amintesc! Un număr plus patru egal zece. Numărul ascuns este șase.', s: { obiecte: [cutie()], creta: ['? + 4 = 10'], cretaY: 200 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Azi aflăm de ce merge trucul și ce facem în fiecare caz. Dar întâi, cuvintele detectivului: numele numerelor dintr-o operație.' },
  { c: 'B', poza: 'arata', t: 'La adunare, numerele pe care le adunăm se numesc termeni. Rezultatul se numește sumă. În șase plus patru egal zece, termenii sunt șase și patru, iar suma este zece.', s: { obiecte: termeni(6, '+', 4, 10, ['termen', 'termen', 'sumă']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'La scădere, numerele au alte nume. Numărul din care scădem este descăzutul. Numărul pe care îl scădem este scăzătorul. Rezultatul se numește diferență.', s: { obiecte: termeni(17, '−', 5, 12, ['descăzut', 'scăzător', 'diferență']), creta: [] } },
  { c: 'B', q: { text: '17 − 5 = 12. Care număr este scăzătorul?', rostit: 'Șaptesprezece minus cinci egal doisprezece. Care număr este scăzătorul?', var: [5, 17, 12], corect: 5, bine: 'Corect! Scăzătorul este numărul pe care îl scădem: cinci. Șaptesprezece este descăzutul, iar doisprezece este diferența.', rau: 'Scăzătorul este numărul pe care îl scădem, adică cinci. Șaptesprezece este descăzutul, iar doisprezece este diferența.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum, de ce merge trucul. Zece bile sunt întregul: șase roșii și patru albastre sunt cele două părți. Dacă știm întregul și o parte, cealaltă parte o aflăm prin scădere.', s: { obiecte: BILE, creta: ['6 + 4 = 10', '10 − 4 = 6', '10 − 6 = 4'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Primul caz: un termen necunoscut la adunare. Un număr plus două sute cincizeci egal șapte sute. Din sumă scădem termenul cunoscut: șapte sute minus două sute cincizeci egal patru sute cincizeci.', s: { obiecte: [cutie()], creta: ['? + 250 = 700', '700 − 250 = 450'], cretaY: 190 } },
  { c: 'B', poza: 'bucuros', t: 'Acum facem proba: punem numărul găsit în locul cutiei. Patru sute cincizeci plus două sute cincizeci egal șapte sute. Corect!', s: { obiecte: [cutie('450')], creta: ['? + 250 = 700', '700 − 250 = 450', '!450 + 250 = 700'] } },
  { c: 'B', q: { text: '36 + ? = 90', rostit: 'Treizeci și șase plus un număr egal nouăzeci. Care este numărul ascuns?', var: [54, 126, 64], corect: 54, bine: 'Bravo! Nu contează dacă cutia e primul sau al doilea termen. Nouăzeci minus treizeci și șase egal cincizeci și patru.', rau: 'Din sumă scădem termenul cunoscut: nouăzeci minus treizeci și șase egal cincizeci și patru. Proba: treizeci și șase plus cincizeci și patru egal nouăzeci.' }, s: { obiecte: [cutie()], creta: ['36 + ? = 90'] } },
  { c: 'B', poza: 'arata', t: 'Al doilea caz: descăzutul necunoscut. Un număr minus o sută egal trei sute. Am luat o sută și au rămas trei sute. Deci la început erau trei sute plus o sută: patru sute.', s: { obiecte: [cutie('400')], creta: ['? − 100 = 300', '300 + 100 = 400', '!400 − 100 = 300'] } },
  { c: 'B', poza: 'arata', t: 'Al treilea caz: scăzătorul necunoscut. Cinci sute minus un număr egal trei sute. Din descăzut scădem diferența: cinci sute minus trei sute egal două sute.', s: { obiecte: [cutie('200')], creta: ['500 − ? = 300', '500 − 300 = 200', '!500 − 200 = 300'] } },
  { c: 'B', q: { text: '? − 45 = 55', rostit: 'Un număr minus patruzeci și cinci egal cincizeci și cinci. Care este numărul ascuns?', var: [100, 10, 90], corect: 100, bine: 'Corect! Descăzutul este diferența plus scăzătorul: cincizeci și cinci plus patruzeci și cinci egal o sută.', rau: 'Când lipsește descăzutul, adunăm: cincizeci și cinci plus patruzeci și cinci egal o sută.' }, s: { obiecte: [cutie()], creta: ['? − 45 = 55'] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Optzeci minus un număr egal treizeci și doi. Spune tu cum afli numărul ascuns.', s: { obiecte: [cutie()], creta: ['80 − ? = 32'] } },
  { c: 'C', poza: 'gandeste', t: 'Adun! Optzeci plus treizeci și doi egal o sută doisprezece.', s: { creta: ['80 − ? = 32', '80 + 32 = 112'] } },
  { c: 'B', poza: 'arata', t: 'Facem proba: din optzeci nu putem lua o sută doisprezece, e prea mult! Aici cutia este scăzătorul, deci scădem. Optzeci minus treizeci și doi egal patruzeci și opt.', s: { obiecte: [cutie('48')], creta: ['80 − ? = 32', '80 − 32 = 48', '!80 − 48 = 32'] } },
  { c: 'B', q: { text: '400 − ? = 150', rostit: 'Patru sute minus un număr egal o sută cincizeci. Care este numărul ascuns?', var: [250, 550, 350], corect: 250, bine: 'Bravo! Din descăzut scădem diferența: patru sute minus o sută cincizeci egal două sute cincizeci.', rau: 'Cutia este scăzătorul, deci scădem: patru sute minus o sută cincizeci egal două sute cincizeci.' }, s: { obiecte: [cutie()], creta: ['400 − ? = 150'] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană ai văzut-o: la scădere, uită-te unde stă cutia. Dacă stă la început, adunăm. Dacă stă după semnul minus, scădem.', s: { obiecte: [], creta: ['? − 20 = 30 → adunăm: 30 + 20 = 50', '50 − ? = 30 → scădem: 50 − 30 = 20'], cretaY: 150 } },
  { c: 'B', q: { text: '? − 70 = 130. Adunăm sau scădem?', rostit: 'Un număr minus șaptezeci egal o sută treizeci. Ca să afli numărul, aduni sau scazi?', var: ['adunăm', 'scădem'], corect: 'adunăm', bine: 'Exact! Cutia este descăzutul. O sută treizeci plus șaptezeci egal două sute.', rau: 'Cutia stă la început, deci este descăzutul. Adunăm: o sută treizeci plus șaptezeci egal două sute.' }, s: { obiecte: [cutie()], creta: ['? − 70 = 130'] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu sări peste probă. Pune numărul găsit în cutie și calculează din nou. Dacă iese la fel, ai găsit numărul. Dacă nu, mai caută.', s: { obiecte: [cutie('200')], creta: ['200 − 70 = 130', 'adevărat!'] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cuvintele din problemă. Mă gândesc la un număr. Dacă adaug treizeci, obțin o sută. Adaug înseamnă plus, iar obțin înseamnă egal.', s: { obiecte: [cutie()], creta: ['adaug → +', 'scad → −', 'obțin → =', '? + 30 = 100'] } },
  { c: 'B', q: { text: 'M-am gândit la un număr. Am scăzut 25 și am obținut 75. Care este numărul?', rostit: 'M-am gândit la un număr. Am scăzut douăzeci și cinci și am obținut șaptezeci și cinci. Care este numărul?', var: [100, 50, 25], corect: 100, bine: 'Bravo! Un număr minus douăzeci și cinci egal șaptezeci și cinci. Adunăm: șaptezeci și cinci plus douăzeci și cinci egal o sută.', rau: 'Scriem: un număr minus douăzeci și cinci egal șaptezeci și cinci. Lipsește descăzutul, deci adunăm: o sută.' }, s: { creta: ['? − 25 = 75'] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă cu bani. Andrei avea niște lei în pușculiță. Bunicul i-a mai dat o sută cincizeci de lei, iar acum are patru sute de lei. Câți lei avea la început?', s: { obiecte: PUSCULITA, creta: ['? + 150 = 400'], cretaY: 230 } },
  { c: 'B', q: { text: '? + 150 = 400', rostit: 'Un număr plus o sută cincizeci egal patru sute. Câți lei avea Andrei la început?', var: [250, 550, 350], corect: 250, bine: 'Corect! Patru sute minus o sută cincizeci egal două sute cincizeci de lei. Proba: două sute cincizeci plus o sută cincizeci egal patru sute.', rau: 'Din sumă scădem termenul cunoscut: patru sute minus o sută cincizeci egal două sute cincizeci de lei.' } },
  { c: 'B', poza: 'arata', t: 'Și balanța ne ajută. Pe un taler sunt o cutie și o greutate de trei sute de grame. Pe celălalt taler sunt cinci sute de grame. Balanța stă dreaptă, deci cele două părți cântăresc la fel.', s: { obiecte: BALANTA, creta: ['? + 300 = 500'], cretaY: 260 } },
  { c: 'C', poza: 'bucuros', t: 'Cutia cântărește cinci sute minus trei sute, adică două sute de grame!', s: { obiecte: [...BALANTA.filter((o) => o.k !== 'cutie'), cutie('200 g', 150, 80)], creta: ['? + 300 = 500', '!500 − 300 = 200'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte trucurile detectivului de numere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Termenul necunoscut', randuri: ['Adunare: termen plus termen egal sumă.', 'Scădere: descăzut minus scăzător egal diferență.', 'Lipsește un termen: scădem, 700 − 250 = 450.', 'Lipsește descăzutul: adunăm, 300 + 100 = 400.', 'Lipsește scăzătorul: scădem, 500 − 300 = 200. Apoi facem proba!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te unde stă numărul ascuns. Lipsește descăzutul? Aduni. Altfel, scazi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('? + 6 = 15', 'Un număr plus șase egal cincisprezece. Care este numărul?', 9, [21, 8]),
    b('? − 7 = 8', 'Un număr minus șapte egal opt. Care este numărul?', 15, [1, 14]),
    b('20 − ? = 12', 'Douăzeci minus un număr egal doisprezece. Care este numărul?', 8, [32, 9]),
    // mediu
    e('? + 320 = 580', 'Un număr plus trei sute douăzeci egal cinci sute optzeci. Care este numărul?', 260, [900, 360]),
    e('? − 140 = 360', 'Un număr minus o sută patruzeci egal trei sute șaizeci. Care este numărul?', 500, [220, 400]),
    e('750 − ? = 500', 'Șapte sute cincizeci minus un număr egal cinci sute. Care este numărul?', 250, [150, 350]),
    // de gândire
    e('În 64 − 29 = 35, care este descăzutul?', 'În șaizeci și patru minus douăzeci și nouă egal treizeci și cinci, care număr este descăzutul?', 64, [29, 35], 'Descăzutul este numărul din care scădem.'),
    e('Mă gândesc la un număr. Îi adaug 45 și obțin 100. Care este?', 'Mă gândesc la un număr. Dacă îi adaug patruzeci și cinci, obțin o sută. Care este numărul?', 55, [145, 65], 'Scrie problema cu o cutie: un număr plus patruzeci și cinci egal o sută.'),
  ];
}

// Matematică, clasa a III-a: Aflarea numărului necunoscut: numele numerelor din fiecare operație (termen, sumă;
// descăzut, scăzător, diferență; factor, produs; deîmpărțit, împărțitor, cât) și regula pentru fiecare; metoda balanței
// (inclusiv cu mai multe cutii la fel), cele două cazuri de la scădere, proba prin înlocuire; mersul invers cu toate
// cele patru operații (și cu „jumătate”); capcane (scăzătorul necunoscut, deîmpărțitul necunoscut, ordinea la mersul
// invers); probleme din viața reală (banii Anei, călătorii din autobuz). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-numar-necunoscut-complet', baza: 'cl3-numar-necunoscut', titlu: 'Numărul necunoscut: balanța și mersul invers', icon: '🕵️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-numar-necunoscut'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o balanță în echilibru: cartonașele de pe talerul stâng și de pe cel drept; `tai` = cartonașele scoase (tăiate)
const greutate = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: w === '?' ? '#fde68a' : '#fffbea', m: 32, x, y, ...alt });
const balanta = (stanga, dreapta, tai = []) => {
  const pas = stanga.length > 2 ? 75 : 110;
  return [
    { k: 'bal', e: '⚖️', m: 150, x: 312, y: 105 },
    ...stanga.map((w, i) => greutate(`st${i}`, w, 70 + i * pas, 215, { tai: tai.includes(`st${i}`) })),
    ...dreapta.map((w, i) => greutate(`dr${i}`, w, 470 + i * 100, 215, { tai: tai.includes(`dr${i}`) })),
  ];
};
// un lanț de operații: numărul, apoi pașii, apoi rezultatul; `lum` = pozițiile luminate
const lant = (bucati, lum = [], y = 110) => bucati.map((w, i) => ({ k: `l${i}`, w, box: i % 2 === 0, bg: w === '?' ? '#fde68a' : '#fffbea', c: i % 2 ? '#86efac' : undefined, m: i % 2 ? 26 : 32, x: Math.round((624 * (i + 1)) / (bucati.length + 1)), y, lumina: lum.includes(i) }));
// numele numerelor din cele patru operații
const NUME = [
  ['termen + termen = sumă', '#bfdbfe'], ['descăzut − scăzător = diferență', '#fde68a'],
  ['factor × factor = produs', '#bbf7d0'], ['deîmpărțit : împărțitor = cât', '#fecdd3'],
].map(([w, bg], i) => ({ k: `nume${i}`, w, box: true, bg, m: 24, x: 312, y: 70 + i * 70 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem detectivi și aflăm numere necunoscute la toate cele patru operații: adunare, scădere, înmulțire și împărțire.' },
  { c: 'C', poza: 'gandeste', t: 'Am mai căutat numere ascunse. Cum știu de fiecare dată ce operație să fac?' },
  { c: 'B', poza: 'arata', t: 'Secretul este să știi cum se numește fiecare număr din operație. Când știi numele numărului ascuns, știi și regula prin care îl afli.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'În ? + 350 = 800, cum se numește numărul necunoscut?', rostit: 'Un număr necunoscut plus trei sute cincizeci egal opt sute. Cum se numește numărul necunoscut?', var: ['un termen', 'suma', 'diferența'], corect: 'un termen', bine: 'Corect! Numerele pe care le adunăm sunt termeni, iar opt sute este suma.', rau: 'La adunare, numerele adunate se numesc termeni, iar rezultatul se numește sumă. Numărul necunoscut este un termen.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'La adunare folosim balanța. Pe talerul stâng sunt o cutie și o greutate de o mie două sute cincizeci. Pe talerul drept sunt patru mii. Balanța e în echilibru.', s: { obiecte: balanta(['?', '1250'], ['4000']), creta: ['? + 1250 = 4000'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Luăm o mie două sute cincizeci de pe ambele talere, iar balanța rămâne în echilibru. În stânga rămâne doar cutia, iar în dreapta, două mii șapte sute cincizeci.', s: { obiecte: balanta(['?', '1250'], ['4000 − 1250'], ['st1']), creta: ['? + 1250 = 4000', '? = 4000 − 1250', '!? = 2750'], cretaY: 265 } },
  { c: 'B', poza: 'bucuros', t: 'Regula: termenul necunoscut este egal cu suma minus termenul cunoscut. Apoi facem proba, punând numărul găsit în locul cutiei. Două mii șapte sute cincizeci plus o mie două sute cincizeci egal patru mii. Corect!', s: { obiecte: [], creta: ['termen = sumă − termenul cunoscut', 'Proba: 2750 + 1250 = 4000 ✓'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'La scădere avem două cazuri. Primul: nu știm descăzutul, numărul din care scădem. Dintr-un număr am scăzut o mie opt sute și au rămas trei mii cinci sute. Punem la loc ce am scăzut, deci adunăm.', s: { creta: ['? − 1800 = 3500', 'descăzut = diferență + scăzător', '? = 3500 + 1800 = 5300'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Al doilea caz: nu știm scăzătorul, numărul scăzut. Din șase mii am scăzut un număr și au rămas două mii patru sute. Numărul scăzut este cât s-a luat, deci aici scădem.', s: { creta: ['6000 − ? = 2400', 'scăzător = descăzut − diferență', '? = 6000 − 2400 = 3600'], cretaY: 110 } },
  { c: 'B', q: { text: '? − 2500 = 4500', rostit: 'Un număr minus două mii cinci sute egal patru mii cinci sute. Care este numărul?', var: [7000, 2000, 6500], corect: 7000, bine: 'Bravo! Nu știm descăzutul, deci adunăm diferența cu scăzătorul: patru mii cinci sute plus două mii cinci sute egal șapte mii.', rau: 'Numărul necunoscut este descăzutul. Îl aflăm adunând: patru mii cinci sute plus două mii cinci sute egal șapte mii.' }, s: { creta: ['? − 2500 = 4500'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'La înmulțire, un factor necunoscut se află împărțind produsul la celălalt factor. Un număr ori șase egal patruzeci și doi, deci numărul este patruzeci și doi împărțit la șase, adică șapte.', s: { creta: ['? × 6 = 42', 'factor = produs : celălalt factor', '? = 42 : 6 = 7'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'La împărțire, dacă nu știm deîmpărțitul, înmulțim câtul cu împărțitorul. Un număr împărțit la patru egal nouă, deci numărul este nouă ori patru, adică treizeci și șase.', s: { creta: ['? : 4 = 9', 'deîmpărțit = cât × împărțitor', '? = 9 × 4 = 36'], cretaY: 110 } },
  { c: 'B', q: { text: '56 : ? = 8', rostit: 'Cincizeci și șase împărțit la un număr egal opt. Care este împărțitorul?', var: [7, 48, 64], corect: 7, bine: 'Corect! Împărțitorul se află împărțind deîmpărțitul la cât: cincizeci și șase împărțit la opt egal șapte.', rau: 'Aici nu știm împărțitorul. Îl aflăm împărțind cincizeci și șase la opt: șapte. Proba: cincizeci și șase împărțit la șapte egal opt.' }, s: { creta: ['56 : ? = 8'], cretaY: 150 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Tu spui regula și calculul, eu scriu pe tablă. Primul: un număr plus două mii trei sute cincizeci egal cinci mii.', s: { creta: ['? + 2350 = 5000'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Nu știm un termen, deci scad din sumă: cinci mii minus două mii trei sute cincizeci egal două mii șase sute cincizeci.', s: { creta: ['? + 2350 = 5000', '? = 5000 − 2350 = 2650', 'Proba: 2650 + 2350 = 5000 ✓'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Acum unul mai greu, de data asta lucrezi {singur}: șapte mii minus un număr egal patru mii două sute.', s: { creta: ['7000 − ? = 4200'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut minus, deci adun: patru mii două sute plus șapte mii egal unsprezece mii două sute.' },
  { c: 'B', poza: 'arata', t: 'Facem proba: din șapte mii nu putem scădea unsprezece mii două sute, e mai mult decât avem! Aici lipsește scăzătorul, nu descăzutul. Scăzătorul îl aflăm prin scădere.', s: { creta: ['7000 − ? = 4200', 'greșit: 4200 + 7000 = 11200', 'scăzător = descăzut − diferență'], cretaY: 110 } },
  { c: 'B', q: { text: '7000 − ? = 4200', rostit: 'Șapte mii minus un număr egal patru mii două sute. Care este numărul?', var: [2800, 11200, 3800], corect: 2800, bine: 'Bravo! Șapte mii minus patru mii două sute egal două mii opt sute. Proba: șapte mii minus două mii opt sute egal patru mii două sute.', rau: 'Lipsește scăzătorul, deci scădem: șapte mii minus patru mii două sute egal două mii opt sute.' } },
  { c: 'B', poza: 'arata', t: 'Balanța ne ajută și când avem mai multe cutii la fel. Pe un taler sunt trei cutii identice și o greutate de opt. Pe celălalt taler sunt treizeci și cinci.', s: { obiecte: balanta(['?', '?', '?', '8'], ['35']), creta: ['3 × ? + 8 = 35'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Scot opt de pe ambele talere. Rămân trei cutii la fel, care cântăresc douăzeci și șapte. O cutie are douăzeci și șapte împărțit la trei, adică nouă!', s: { obiecte: balanta(['?', '?', '?', '8'], ['35 − 8'], ['st3']), creta: ['3 × ? = 27', '!? = 27 : 3 = 9'], cretaY: 270 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană ai văzut-o: cele două cazuri de la scădere. Întreabă-te mereu ce lipsește. Dacă lipsește descăzutul, adunăm. Dacă lipsește scăzătorul, scădem.', s: { obiecte: [], creta: ['? − 300 = 500: adunăm, 500 + 300 = 800', '800 − ? = 500: scădem, 800 − 500 = 300'], cretaY: 130 } },
  { c: 'B', q: { text: '900 − ? = 350. Ce facem?', rostit: 'Nouă sute minus un număr egal trei sute cincizeci. Ce facem ca să aflăm numărul?', var: ['scădem', 'adunăm'], corect: 'scădem', bine: 'Exact! Lipsește scăzătorul, deci scădem: nouă sute minus trei sute cincizeci egal cinci sute cincizeci.', rau: 'Aici lipsește scăzătorul, numărul scăzut. Îl aflăm prin scădere: nouă sute minus trei sute cincizeci egal cinci sute cincizeci.' }, s: { creta: ['900 − ? = 350'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană e la împărțire. Un număr împărțit la patru egal opt. Mulți împart și ei și scriu doi. Dar numărul căutat e deîmpărțitul, deci înmulțim: opt ori patru egal treizeci și doi.', s: { creta: ['? : 4 = 8', 'greșit: 8 : 4 = 2', 'corect: 8 × 4 = 32', 'Proba: 32 : 4 = 8 ✓'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e la mersul invers: ordinea. Pornim de la ultimul pas, nu de la primul, și facem operația opusă. Opusul adunării este scăderea, iar opusul înmulțirii este împărțirea.', s: { obiecte: lant(['?', ': 3', '?', '+ 15', '23']), creta: ['opusul lui + este −, opusul lui − este +', 'opusul lui × este :, opusul lui : este ×'], cretaY: 220 } },
  { c: 'B', q: { text: 'Un număr : 3, apoi + 15, dă 23. Care este numărul?', rostit: 'M-am gândit la un număr, l-am împărțit la trei, am adunat cincisprezece și am obținut douăzeci și trei. La ce număr m-am gândit?', var: [24, 114, 8], corect: 24, bine: 'Perfect! Înapoi: douăzeci și trei minus cincisprezece egal opt, apoi opt ori trei egal douăzeci și patru. Proba: douăzeci și patru împărțit la trei egal opt, plus cincisprezece, douăzeci și trei.', rau: 'Pornim de la sfârșit. În loc de plus cincisprezece, scădem: douăzeci și trei minus cincisprezece egal opt. În loc de împărțit la trei, înmulțim: opt ori trei egal douăzeci și patru.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Mersul invers rezolvă și probleme adevărate. Ana a primit niște bani. A cheltuit jumătate pe o carte, apoi douăzeci de lei pe un penar și i-au rămas treizeci de lei. Câți lei a primit?', s: { obiecte: lant(['?', ': 2', '?', '− 20', '30']), creta: ['jumătate = împărțim la 2'], cretaY: 230 } },
  { c: 'C', poza: 'gandeste', t: 'Pornesc de la sfârșit: treizeci plus douăzeci fac cincizeci. Cincizeci era jumătatea, deci înmulțesc cu doi: o sută de lei!', s: { obiecte: lant(['100', ': 2', '50', '− 20', '30'], [0, 2]), creta: ['30 + 20 = 50', '!50 × 2 = 100'], cretaY: 220 } },
  { c: 'B', poza: 'bucuros', t: 'Verificăm, mergând înainte: jumătate din o sută este cincizeci, iar cincizeci minus douăzeci fac treizeci. Corect! Ana a primit o sută de lei.', s: { creta: ['100 : 2 = 50', '50 − 20 = 30 ✓'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Încă una. Un autobuz pleacă din autogară. La prima stație coboară doisprezece călători și urcă cinci. La a doua stație coboară nouă. Acum în autobuz sunt treizeci de călători. Câți erau la plecare?', s: { obiecte: lant(['?', '− 12', '?', '+ 5', '?', '− 9', '30']), creta: [] } },
  { c: 'B', q: { text: 'Câți călători erau la plecare?', rostit: 'Mergi înapoi de la treizeci și fă operațiile opuse. Câți călători erau în autobuz la plecare?', var: [46, 32, 56], corect: 46, bine: 'Bravo! Treizeci plus nouă egal treizeci și nouă. Minus cinci, treizeci și patru. Plus doisprezece, patruzeci și șase de călători.', rau: 'Înapoi: treizeci plus nouă egal treizeci și nouă. Cei cinci care au urcat îi scădem: treizeci și patru. Cei doisprezece care au coborât îi adunăm: patruzeci și șase.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi văd ce număr lipsește și cum se numește, apoi aleg regula. La sfârșit fac proba.', s: { obiecte: lant(['46', '− 12', '34', '+ 5', '39', '− 9', '30'], [0]) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile detectivului de numere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numărul necunoscut', randuri: ['Termenul necunoscut: din sumă scădem termenul cunoscut.', 'Descăzutul: adunăm diferența cu scăzătorul. Scăzătorul: din descăzut scădem diferența.', 'Factorul: împărțim produsul la celălalt factor. Deîmpărțitul: înmulțim câtul cu împărțitorul.', 'Mersul invers: pornim de la sfârșit și facem operația opusă.', 'Proba: punem numărul găsit în locul lui și verificăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vezi cum se numește numărul necunoscut și alege regula. La sfârșit fă proba.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('? + 1500 = 6000', 'Un număr plus o mie cinci sute egal șase mii. Care este numărul?', 4500, [7500, 5500]),
    b('? − 800 = 1200', 'Un număr minus opt sute egal o mie două sute. Care este numărul?', 2000, [400, 1800]),
    b('? × 7 = 56', 'Un număr ori șapte egal cincizeci și șase. Care este numărul?', 8, [9, 49]),
    // mediu
    e('5000 − ? = 3250', 'Cinci mii minus un număr egal trei mii două sute cincizeci. Care este numărul?', 1750, [8250, 2750], 'Lipsește scăzătorul: din descăzut scade diferența.'),
    e('? : 6 = 9', 'Un număr împărțit la șase egal nouă. Care este numărul?', 54, [15, 3], 'Lipsește deîmpărțitul: înmulțește câtul cu împărțitorul.'),
    e('⚖️ 4 cutii la fel și o greutate de 5 cântăresc 41. Cât cântărește o cutie?', 'Pe o balanță, patru cutii la fel și o greutate de cinci cântăresc cât patruzeci și unu. Cât cântărește o cutie?', 9, [11, 36], 'Scoate greutatea de pe ambele talere, apoi împarte la numărul de cutii.'),
    // de gândire
    e('Un număr × 2, apoi − 15, dă 45. Care este numărul?', 'M-am gândit la un număr, l-am înmulțit cu doi, am scăzut cincisprezece și am obținut patruzeci și cinci. Ce număr era?', 30, [15, 60], 'Pornește de la sfârșit și fă operațiile opuse, în ordine inversă.'),
    e('Ion cheltuiește 25 de lei, apoi jumătate din ce i-a rămas. Mai are 20 de lei. Câți lei avea?', 'Ion a cheltuit douăzeci și cinci de lei, apoi jumătate din banii rămași. Acum mai are douăzeci de lei. Câți lei avea la început?', 65, [45, 90], 'Pornește de la sfârșit: jumătatea se dublează, iar ce a cheltuit se adaugă înapoi.'),
  ];
}

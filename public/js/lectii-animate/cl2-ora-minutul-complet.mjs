// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Ora și minutele, pe larg: cadranul, orarul (limba mică)
// și minutarul (limba mare), 1 oră = 60 de minute (60 de liniuțe), pasul de 5 minute și legătura cu tabla înmulțirii cu 5,
// citirea ceasului în doi pași, așezarea minutarului pentru un număr de minute dat, capcanele (cifra citită în loc de minute,
// orarul aproape de cifra următoare, limbile încurcate, ora fixă), aplicații: cât durează, cât mai e până la ora următoare,
// orele transformate în minute, „peste 15 minute”. Profesor: Cifo.
import { FINAL } from './comun.mjs';
import { ceas } from './cl2-ora-minutul.mjs';

export const LECTIE = { id: 'cl2-ora-minutul-complet', baza: 'cl2-ora-minutul', titlu: 'Ceasul la minut: orarul, minutarul și pasul de 5 minute', icon: '🕰️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ora-minutul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// ceasul pe tablă: MARE = în mijloc (creta dedesubt, un rând, cretaY 330); SUS = mai mic, sus (creta pe două rânduri, cretaY 262)
const MARE = (ora, min = 0, opt = {}) => ({ k: 'ceas', img: ceas(ora, min, opt), x: 312, y: 165, m: 260, h: 260 });
const SUS = (ora, min = 0, opt = {}) => ({ k: 'ceas', img: ceas(ora, min, opt), x: 312, y: 135, m: 220, h: 220 });
// ceasul în stânga, cu numele limbilor în dreapta
const NUME = [
  { k: 'ceas', img: ceas(8, 0), x: 190, y: 185, m: 290, h: 290 },
  { k: 'lo', w: 'orarul', l: 'limba mică: arată ora', box: true, bg: '#fecaca', m: 30, x: 465, y: 130 },
  { k: 'lm', w: 'minutarul', l: 'limba mare: arată minutele', box: true, bg: '#bfdbfe', m: 30, x: 465, y: 260 },
];
// două ceasuri alăturate: începutul și sfârșitul unei activități
const DOUA = (o1, m1, o2, m2) => [
  { k: 'ceas', img: ceas(o1, m1), l: 'începe', x: 170, y: 165, m: 230, h: 230 },
  { k: 'ceas2', img: ceas(o2, m2, { arc: true }), l: 'se termină', x: 454, y: 165, m: 230, h: 230 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi citim ceasul pe larg: ora și minutele, numărând din cinci în cinci. Așa știi exact când începe filmul sau când se termină pauza.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu ora fixă și ora și jumătate. Dar ceasul arată și alte ore, nu?', s: { obiecte: [MARE(8, 0)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Da! Întâi, numele limbilor. Limba mică arată ora: se numește orarul. Limba mare arată minutele: se numește minutarul.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Cum se numește limba mare a ceasului?', var: ['minutarul', 'orarul'], corect: 'minutarul', bine: 'Bravo! Limba mare arată minutele, de aceea se numește minutarul.', rau: 'Limba mare arată minutele: este minutarul. Limba mică arată ora: este orarul.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fața ceasului, cu cifrele, se numește cadran. Minutarul face un tur întreg al cadranului: pleacă de la doisprezece și se întoarce la doisprezece. Un tur durează o oră.', s: { obiecte: [SUS(9, 0)], creta: ['de la ora 8 la ora 9: un tur al minutarului'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Pe marginea cadranului sunt șaizeci de liniuțe mici. Când minutarul trece de la o liniuță la următoarea, a trecut un minut. Un tur are șaizeci de liniuțe, deci o oră are șaizeci de minute.', s: { obiecte: [SUS(9, 1)], creta: ['!o oră = 60 de minute'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Între două cifre mari sunt cinci liniuțe, adică cinci minute. Am scris cu albastru minutele de lângă fiecare cifră: cinci, zece, cincisprezece și tot așa, până la șaizeci.', s: { obiecte: [MARE(9, 15, { minute: true, arc: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un truc: minutele sunt chiar tabla înmulțirii cu cinci! Minutarul arată spre patru: patru ori cinci egal douăzeci de minute. Spre șapte: șapte ori cinci egal treizeci și cinci de minute.', s: { obiecte: [SUS(9, 20, { minute: true, arc: true })], creta: ['spre 4: 4 × 5 = 20 de minute', 'spre 7: 7 × 5 = 35 de minute'], cretaY: 262 } },
  { c: 'B', q: { text: 'Minutarul arată spre 9. Câte minute au trecut de la ora fixă?', rostit: 'Minutarul arată spre nouă. Câte minute au trecut de la ora fixă?', var: [45, 9, 40], corect: 45, bine: 'Corect! Nouă ori cinci egal patruzeci și cinci. Au trecut patruzeci și cinci de minute.', rau: 'Folosim tabla înmulțirii cu cinci: nouă ori cinci egal patruzeci și cinci. Nouă este doar cifra spre care arată minutarul.' }, s: { obiecte: [MARE(6, 45)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum citim tot ceasul, în doi pași. Întâi orarul: a trecut de trei, deci ora este trei. Apoi minutarul: arată spre doi, adică zece minute. Ceasul arată ora trei și zece minute.', s: { obiecte: [SUS(3, 10)], creta: ['ora 3 și 10 minute'], cretaY: 262 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Tu citești ceasul, eu scriu pe tablă. Începe cu orarul, apoi treci la minutar.', s: { obiecte: [SUS(7, 25)], creta: ['ora … și … de minute'], cretaY: 262 } },
  { c: 'C', poza: 'gandeste', t: 'Orarul a trecut de șapte, deci ora este șapte. Minutarul arată spre cinci: cinci ori cinci, douăzeci și cinci de minute.', s: { creta: ['ora 7 și 25 de minute'], cretaY: 262 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum invers: ceasul arată ora zece fix. Unde mutăm minutarul, ca să arate zece și treizeci și cinci de minute?', s: { obiecte: [SUS(10, 0)], creta: ['ora 10 și 35 de minute'], cretaY: 262 } },
  { c: 'B', q: { text: 'Pentru 35 de minute, spre ce cifră mutăm minutarul?', rostit: 'Pentru treizeci și cinci de minute, spre ce cifră mutăm minutarul?', var: [7, 6, 8], corect: 7, bine: 'Bravo! Șapte ori cinci egal treizeci și cinci, deci minutarul arată spre șapte.', rau: 'Numărăm din cinci în cinci până la treizeci și cinci: cinci, zece, cincisprezece, douăzeci, douăzeci și cinci, treizeci, treizeci și cinci. Am ajuns la cifra șapte.' } },
  { c: 'B', poza: 'arata', t: 'Uite ceasul: minutarul arată spre șapte. Și orarul s-a mișcat puțin: a trecut de zece și merge spre unsprezece.', s: { obiecte: [SUS(10, 35, { arc: true })], creta: ['ora 10 și 35 de minute'], cretaY: 262 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: citim cifra în loc de minute. Aici minutarul arată spre unsprezece, dar asta nu înseamnă unsprezece minute!', s: { obiecte: [SUS(1, 55)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci număr din cinci în cinci. Spre zece sunt cincizeci de minute, iar spre unsprezece încă cinci: cincizeci și cinci!', s: { creta: ['spre 10: 50 de minute', 'spre 11: 50 + 5 = 55 de minute'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Exact! A doua capcană: orarul e foarte aproape de doi, dar n-a ajuns. Cât timp n-a ajuns la cifra următoare, citim ora dinainte. Ceasul arată ora unu și cincizeci și cinci de minute.', s: { creta: ['ora 1 și 55 de minute'], cretaY: 262 } },
  { c: 'B', q: { text: 'Cât arată ceasul?', var: ['6 și 40', '7 și 40', '8 și 35'], corect: '6 și 40', bine: 'Bravo! Orarul n-a ajuns încă la șapte: ora șase. Minutarul arată spre opt: opt ori cinci, patruzeci de minute.', rau: 'Orarul e între șase și șapte, deci ora este șase. Minutarul arată spre opt: patruzeci de minute. Ceasul arată șase și patruzeci.' }, s: { obiecte: [MARE(6, 40)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu încurca limbile! Orarul e scurt și gros, minutarul e lung și subțire. Cine le încurcă aici citește opt și ceva, în loc de șase și patruzeci.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: când minutarul arată spre doisprezece, au trecut zero minute. Este ora fixă, nu ora și doisprezece minute.', s: { obiecte: [MARE(5, 0)], creta: ['minutarul spre 12: ora 5 fix'], cretaY: 330 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, ceasul în viața de zi cu zi. Ora de matematică începe la opt fix și se termină la opt și cincizeci de minute. Câte minute durează?', s: { obiecte: DOUA(8, 0, 8, 50), creta: [] } },
  { c: 'B', q: { text: 'Câte minute durează ora de matematică?', var: [50, 10, 60], corect: 50, bine: 'Corect! Minutarul a mers de la doisprezece până la zece: cincizeci de minute.', rau: 'Minutarul pleacă de la doisprezece și ajunge la zece. Din cinci în cinci, până la zece, sunt cincizeci de minute.' } },
  { c: 'B', q: { text: 'Acum este ora 9 și 40 de minute. Câte minute mai sunt până la ora 10?', rostit: 'Acum este ora nouă și patruzeci de minute. Câte minute mai sunt până la ora zece?', var: [20, 40, 10], corect: 20, bine: 'Bravo! Șaizeci minus patruzeci egal douăzeci. Minutarul mai are de mers de la opt la doisprezece: douăzeci de minute.', rau: 'O oră are șaizeci de minute. Au trecut patruzeci, deci mai sunt șaizeci minus patruzeci, adică douăzeci de minute.' }, s: { obiecte: [SUS(9, 40, { arc: true })], creta: ['60 − 40 = ?'], cretaY: 262 } },
  { c: 'B', poza: 'arata', t: 'Orele se pot transforma în minute. O oră are șaizeci de minute, deci două ore au șaizeci plus șaizeci, adică o sută douăzeci de minute.', s: { obiecte: [{ k: 'auto', e: '🚗', l: 'drumul la bunici: 2 ore', x: 312, y: 100, m: 110 }], creta: ['o oră = 60 de minute', '2 ore = 60 + 60 = 120 de minute'], cretaY: 220 } },
  { c: 'B', q: { text: 'Mama spune: plecăm peste 15 minute. Acum este ora 8 și 30. La ce oră plecăm?', rostit: 'Mama spune: plecăm peste cincisprezece minute. Acum este ora opt și treizeci de minute. La ce oră plecăm?', var: ['8 și 45', '8 și 15', '9 și 45'], corect: '8 și 45', bine: 'Corect! Treizeci plus cincisprezece egal patruzeci și cinci. Plecăm la opt și patruzeci și cinci de minute.', rau: 'Ora rămâne opt, iar la minute adunăm: treizeci plus cincisprezece egal patruzeci și cinci. Plecăm la opt și patruzeci și cinci.' }, s: { obiecte: [SUS(8, 30)], creta: ['ora 8 și 30 + 15 minute = ?'], cretaY: 262 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi citesc ora la orar, apoi număr minutele din cinci în cinci la minutar.', s: { obiecte: [MARE(8, 45, { arc: true })], creta: ['ora 8 și 45 de minute'], cretaY: 330 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim ceasul la minut.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ora și minutele', randuri: ['Orarul, limba mică, arată ora.', 'Minutarul, limba mare, arată minutele.', 'O oră = 60 de minute.', 'De la o cifră la alta: 5 minute.', 'Spre 4: 4 × 5 = 20 de minute.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi citești ora la orar. Apoi numeri minutele din cinci în cinci la minutar.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte minute are o oră?', null, 60, [30, 100], 'Minutarul face un tur întreg într-o oră și trece prin toate liniuțele.'),
    b('Minutarul arată spre 6. Câte minute au trecut de la ora fixă?', 'Minutarul arată spre șase. Câte minute au trecut de la ora fixă?', 30, [6, 60], 'Înmulțește cifra cu cinci.'),
    b('Cum se numește limba mică a ceasului?', null, 'orarul', ['minutarul', 'cadranul'], 'Limba mică arată ora.'),
    // mediu
    e('Orarul e între 3 și 4. Minutarul arată spre 5. Cât arată ceasul?', 'Orarul este între trei și patru. Minutarul arată spre cinci. Cât arată ceasul?', '3 și 25', ['4 și 25', '5 și 15']),
    e('Pentru 45 de minute, spre ce cifră arată minutarul?', 'Pentru patruzeci și cinci de minute, spre ce cifră arată minutarul?', 9, [8, 45], 'Numără din cinci în cinci până ajungi la numărul de minute.'),
    e('Un drum ține 2 ore. Câte minute ține?', 'Un drum ține două ore. Câte minute ține drumul?', 120, [200, 60], 'O oră are șaizeci de minute. Adună de două ori.'),
    // de gândire
    e('Pauza începe la ora 10 și 50 de minute și ține 10 minute. La ce oră se termină?', 'Pauza începe la ora zece și cincizeci de minute și ține zece minute. La ce oră se termină?', 'ora 11', ['10 și 60', '10 și 40'], 'Când minutarul ajunge la doisprezece, începe ora următoare.'),
    e('Acum este ora 6 și 35 de minute. Câte minute mai sunt până la ora 7?', 'Acum este ora șase și treizeci și cinci de minute. Câte minute mai sunt până la ora șapte?', 25, [35, 15], 'O oră are șaizeci de minute. Scade minutele care au trecut.'),
  ];
}

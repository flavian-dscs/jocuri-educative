// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Bancnotele de 200 și 500 de lei, pe larg:
// de ce avem bancnote mari, toate cele opt bancnote românești (1, 5, 10, 20, 50, 100, 200, 500 de lei; Lucian Blaga și
// Mihai Eminescu), bancnotele care NU există (300, 400, 1000 de lei), schimburi echivalente (200 = 2 × 100 = 4 × 50,
// 500 în mai multe feluri, 1000 = 5 bancnote de 200), numărarea unei sume de la bancnota cea mai mare, plata cu cât mai
// puține bancnote, capcanele (mai multe bancnote nu înseamnă mai mulți bani; restul cu trecere peste ordin, numărat de la
// preț în sus, cu probă), aplicații (cumpărături pentru o excursie: total, rest, cât lipsește). Profesor: Cifo.
import { FINAL, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-lei-200-500-complet', baza: 'cl2-lei-200-500', titlu: 'Bancnotele de 200 și 500 de lei', icon: '💵', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-lei-200-500'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// bancnotele: 1, 5, 10 lei cu helperul comun; pe celelalte le colorăm aici (300 și 400 sunt gri: nu există)
const CULORI = { 20: '#d9f99d', 50: '#fde68a', 100: '#bfdbfe', 200: '#fed7aa', 500: '#e9d5ff', 300: '#e5e7eb', 400: '#e5e7eb', 1000: '#e5e7eb' };
const bn = (k, v, x, y, m = 22, alt = {}) => ({ ...(v <= 10 ? nota(k, v, x, y, m) : { k, w: `${v} LEI`, box: true, bg: CULORI[v], m, x, y }), ...alt });
// un rând de bancnote la distanțe egale: [cheie, valoare]
const rand = (lista, y, m = 22) => lista.map(([k, v], i) => bn(k, v, Math.round((624 * (i + 1)) / (lista.length + 1)), y, m));
const eticheta = (k, w, x, y, m = 20) => ({ k, w, m, x, y, c: '#fde68a' });
const lucru = (k, e, pret, x, y = 90) => [{ k, e, x, y, m: 80 }, { k: `${k}p`, w: `${pret} de lei`, box: true, m: 20, x, y: y + 72, bg: '#fef9c3' }];

const MICI = [...rand([['n1', 1], ['n5', 5], ['n10', 10]], 110, 28), ...rand([['n20', 20], ['n50', 50], ['n100', 100]], 220, 28)];
const TOATE = [...rand([['n1', 1], ['n5', 5], ['n10', 10], ['n20', 20]], 110, 24), ...rand([['n50', 50], ['n100', 100], ['n200', 200], ['n500', 500]], 230, 26)];
// șapte bancnote de 100 de lei, așezate câte cinci
const SAPTE_SUTE = [0, 1, 2, 3, 4].map((i) => bn(`s${i}`, 100, 72 + i * 120, 210, 22)).concat([5, 6].map((i) => bn(`s${i}`, 100, 72 + (i - 5) * 120, 290, 22)));
const BICICLETA = lucru('bi', '🚲', 700, 312, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu cele mai mari bancnote românești: cea de două sute și cea de cinci sute de lei. Le schimbăm, plătim cu ele și socotim restul.' },
  { c: 'C', poza: 'gandeste', t: 'Eu știu bancnotele până la o sută de lei. De ce ne trebuie unele și mai mari?', s: { obiecte: MICI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Uite o bicicletă de șapte sute de lei. Cu bancnote de o sută ne trebuie șapte bancnote. Le-am așezat câte cinci, ca să le numărăm ușor.', s: { obiecte: [...BICICLETA, ...SAPTE_SUTE], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu bancnotele mari, aceeași bicicletă se plătește cu doar două bancnote: una de cinci sute și una de două sute. E mai simplu și mai repede.', s: { obiecte: [...BICICLETA, bn('n500', 500, 220, 230, 30), bn('n200', 200, 404, 230, 30)], creta: ['500 + 200 = 700 de lei'], cretaY: 310 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată bancnotele mari! Pe bancnota de două sute de lei este poetul Lucian Blaga. Pe bancnota de cinci sute de lei este poetul Mihai Eminescu.', s: { obiecte: [bn('n200', 200, 175, 150, 40, { l: 'Lucian Blaga' }), bn('n500', 500, 449, 150, 40, { l: 'Mihai Eminescu' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum le avem pe toate. În România sunt opt bancnote: de un leu, de cinci, de zece, de douăzeci, de cincizeci, de o sută, de două sute și de cinci sute de lei.', s: { obiecte: TOATE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Atenție! Nu există bancnote de trei sute, de patru sute sau de o mie de lei. Aceste sume le facem din mai multe bancnote.', s: { obiecte: rand([['f300', 300], ['f400', 400], ['f1000', 1000]], 150, 32).map((o) => ({ ...o, tai: true })), creta: [] } },
  { c: 'B', q: { text: 'Trebuie să dai 400 de lei. Ce bancnote folosești?', rostit: 'Trebuie să dai patru sute de lei. Ce bancnote folosești?', var: ['200 + 200', '400', '300 + 100'], corect: '200 + 200', bine: 'Corect! Două bancnote de două sute fac patru sute de lei. Bancnote de trei sute sau de patru sute nu există.', rau: 'Bancnotele de trei sute și de patru sute de lei nu există. Dăm două bancnote de două sute: două sute plus două sute fac patru sute.' } },
  { c: 'B', poza: 'arata', t: 'Bancnotele se pot schimba între ele. O bancnotă de două sute de lei valorează cât două bancnote de o sută. Sau cât patru bancnote de cincizeci.', s: { obiecte: [...rand([['a1', 100], ['a2', 100]], 80, 24), ...rand([['b1', 50], ['b2', 50], ['b3', 50], ['b4', 50]], 190, 22)], creta: ['200 = 100 + 100', '200 = 50 + 50 + 50 + 50'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Și bancnota de cinci sute se schimbă în mai multe feluri. Pe cinci bancnote de o sută. Sau pe două bancnote de două sute și una de o sută.', s: { obiecte: [...rand([['a1', 100], ['a2', 100], ['c1', 100], ['c2', 100], ['c3', 100]], 80, 19), ...rand([['d1', 200], ['d2', 200], ['d3', 100]], 190, 22)], creta: ['500 = 100 + 100 + 100 + 100 + 100', '500 = 200 + 200 + 100'], cretaY: 260 } },
  { c: 'B', q: { text: 'Câte bancnote de 200 de lei fac 1000 de lei?', rostit: 'Câte bancnote de două sute de lei fac o mie de lei?', var: [5, 2, 10], corect: 5, bine: 'Bravo! Două sute, patru sute, șase sute, opt sute, o mie: cinci bancnote. Sau mai simplu: două bancnote de cinci sute.', rau: 'Numărăm din două sute în două sute: două sute, patru sute, șase sute, opt sute, o mie. Sunt cinci bancnote.' }, s: { obiecte: rand([['d1', 200], ['d2', 200], ['d4', 200], ['d5', 200], ['d6', 200]], 140, 19), creta: ['200 + 200 + 200 + 200 + 200 = ?'], cretaY: 250 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum numărăm o sumă. Regula: începem cu bancnota cea mai mare și adunăm pe rând. Încearcă tu!', s: { obiecte: [...rand([['e1', 500], ['e2', 200], ['e3', 100]], 90, 28), ...rand([['e4', 50], ['e5', 20], ['e6', 5]], 180, 28)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cinci sute, șapte sute, opt sute, opt sute cincizeci, opt sute șaptezeci, opt sute șaptezeci și cinci. Sunt opt sute șaptezeci și cinci de lei!', s: { creta: ['500 + 200 + 100 + 50 + 20 + 5 = 875 de lei'], cretaY: 260 } },
  { c: 'B', q: { text: 'Bancnotele sunt amestecate. Câți lei sunt?', rostit: 'Bancnotele sunt amestecate: o sută, douăzeci, cinci sute, zece și două sute de lei. Le ordonăm întâi. Câți lei sunt?', var: [830, 730, 820], corect: 830, bine: 'Corect! Cinci sute, șapte sute, opt sute, opt sute douăzeci, opt sute treizeci de lei.', rau: 'Le ordonăm: cinci sute, două sute, o sută, douăzeci, zece. Adunăm pe rând: cinci sute, șapte sute, opt sute, opt sute douăzeci, opt sute treizeci.' }, s: { obiecte: [...rand([['e3', 100], ['e5', 20], ['e1', 500]], 110, 28), ...rand([['e7', 10], ['e2', 200]], 220, 28)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum invers: plătim o sumă cu cât mai puține bancnote. Pentru șase sute cincizeci de lei, luăm întâi bancnota cea mai mare care încape: cinci sute. Mai rămân o sută cincizeci: o bancnotă de o sută și una de cincizeci.', s: { obiecte: rand([['e1', 500], ['e3', 100], ['e4', 50]], 130, 26), creta: ['650 = 500 + 100 + 50'], cretaY: 240 } },
  { c: 'C', poza: 'gandeste', t: 'Pot și eu! Pentru nouă sute douăzeci de lei dau o bancnotă de cinci sute, una de patru sute și una de douăzeci.', s: { obiecte: rand([['e1', 500], ['f400', 400], ['e5', 20]], 130, 26), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Bancnota de patru sute de lei nu există. Patru sute facem din două bancnote de două sute. Deci dăm cinci sute, două sute, două sute și douăzeci.', s: { obiecte: rand([['e1', 500], ['e2', 200], ['e8', 200], ['e5', 20]], 130, 24), creta: ['920 = 500 + 200 + 200 + 20'], cretaY: 240 } },
  { c: 'B', q: { text: 'Care este cel mai mic număr de bancnote cu care plătești 900 de lei?', rostit: 'Care este cel mai mic număr de bancnote cu care plătești nouă sute de lei?', var: [3, 9, 2], corect: 3, bine: 'Bravo! Cinci sute, plus două sute, plus încă două sute fac nouă sute: trei bancnote.', rau: 'Luăm întâi cinci sute. Mai rămân patru sute: două bancnote de două sute. În total, trei bancnote.' }, s: { obiecte: [], creta: ['900 = ?'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: mai multe bancnote nu înseamnă mai mulți bani. Ana are patru bancnote de o sută de lei. Radu are o singură bancnotă, de cinci sute de lei.', s: { obiecte: [eticheta('ana', 'Ana', 70, 100, 30), ...[0, 1, 2, 3].map((i) => bn(`g${i}`, 100, 180 + i * 116, 100, 20)), eticheta('radu', 'Radu', 70, 240, 30), bn('h1', 500, 238, 240, 26)], creta: [] } },
  { c: 'B', q: { text: 'Cine are mai mulți bani?', var: ['Radu', 'Ana', 'au la fel'], corect: 'Radu', bine: 'Corect! Ana are patru sute de lei, iar Radu cinci sute. Contează valoarea bancnotelor, nu câte sunt.', rau: 'Ana are patru bancnote, dar doar patru sute de lei. Radu are cinci sute de lei, deci mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: restul, când scăderea are trecere peste ordin. Un cort costă trei sute optzeci de lei, iar noi dăm cinci sute. Vânzătorul numără de la preț în sus: trei sute optzeci și încă douăzeci fac patru sute, și încă o sută fac cinci sute.', s: { obiecte: [...lucru('co', '⛺', 380, 150), bn('h1', 500, 450, 90, 30)], creta: ['380 + 20 = 400', '400 + 100 = 500', 'rest: 20 + 100 = 120 de lei'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Restul este o sută douăzeci de lei. Facem și proba: prețul plus restul trebuie să dea banii dați. Trei sute optzeci plus o sută douăzeci fac cinci sute. Corect!', s: { creta: ['500 - 380 = 120 de lei', 'Proba: 380 + 120 = 500'], cretaY: 250 } },
  { c: 'B', q: { text: 'Un ghiozdan costă 270 de lei. Plătești cu 500 de lei. Cât rest primești?', rostit: 'Un ghiozdan costă două sute șaptezeci de lei. Plătești cu cinci sute de lei. Câți lei primești rest?', var: [230, 330, 270], corect: 230, bine: 'Bravo! De la două sute șaptezeci la trei sute sunt treizeci, iar de la trei sute la cinci sute sunt două sute. Restul este două sute treizeci de lei.', rau: 'Numărăm de la preț: două sute șaptezeci și încă treizeci fac trei sute, și încă două sute fac cinci sute. Restul este două sute treizeci de lei.' }, s: { obiecte: [...lucru('gh', '🎒', 270, 150), bn('h1', 500, 450, 90, 30)], creta: ['500 - 270 = ?'], cretaY: 250 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. Familia lui Radu pleacă la munte și are o mie de lei, în două bancnote de cinci sute. Cumpără bocanci de trei sute douăzeci de lei și o geacă de două sute cincizeci de lei.', s: { obiecte: [...lucru('bo', '🥾', 320, 140), ...lucru('ge', '🧥', 250, 312), bn('i1', 500, 500, 70, 24), bn('i2', 500, 500, 140, 24)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi aflăm cât costă împreună. Trei sute douăzeci plus două sute cincizeci fac cinci sute șaptezeci de lei.', s: { creta: ['320 + 250 = 570 de lei'], cretaY: 270 } },
  { c: 'B', q: { text: 'Familia plătește cu 1000 de lei. Cât rest primește?', rostit: 'Familia plătește cu o mie de lei. Lucrurile costă cinci sute șaptezeci. Câți lei primește rest?', var: [430, 530, 570], corect: 430, bine: 'Corect! O mie minus cinci sute șaptezeci fac patru sute treizeci. Proba: cinci sute șaptezeci plus patru sute treizeci fac o mie.', rau: 'Din banii dați scădem prețul: o mie minus cinci sute șaptezeci fac patru sute treizeci de lei. Proba: cinci sute șaptezeci plus patru sute treizeci fac o mie.' }, s: { creta: ['320 + 250 = 570 de lei', '1000 - 570 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Cu restul de patru sute treizeci de lei, putem cumpăra și o trotinetă de patru sute cincizeci de lei?', s: { obiecte: [...lucru('tr', '🛴', 450, 200), ...rand([['j1', 200], ['j2', 200], ['j3', 20], ['j4', 10]], 300, 20)], creta: [] } },
  { c: 'B', q: { text: 'Au 430 de lei. Trotineta costă 450 de lei. Câți lei lipsesc?', rostit: 'Familia are patru sute treizeci de lei. Trotineta costă patru sute cincizeci de lei. Câți lei lipsesc?', var: [20, 120, 880], corect: 20, bine: 'Bravo! Patru sute treizeci este mai puțin decât patru sute cincizeci. Lipsesc douăzeci de lei, deci trotineta mai așteaptă.', rau: 'Patru sute cincizeci minus patru sute treizeci fac douăzeci. Lipsesc douăzeci de lei.' }, s: { creta: ['450 - 430 = ?'], cretaY: 205 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum lucrăm cu bancnotele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Bancnotele mari', randuri: ['200 = 100 + 100', '500 = 200 + 200 + 100', 'Începem cu cea mai mare.', 'Restul: scădem prețul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numărăm banii de la bancnota cea mai mare. Restul: banii dați minus prețul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte bancnote de 100 de lei fac 500 de lei?', 'Câte bancnote de o sută de lei fac cinci sute de lei?', 5, [2, 50], 'Numără din sută în sută până la cinci sute.'),
    b('Pe bancnota de 200 de lei este poetul…', 'Ce poet este pe bancnota de două sute de lei?', 'Lucian Blaga', ['Mihai Eminescu', 'Ion Creangă'], 'Mihai Eminescu este pe bancnota cea mai mare.'),
    b('500 lei + 200 lei + 100 lei = ? lei', 'Cinci sute de lei plus două sute de lei plus o sută de lei. Câți lei fac?', 800, [700, 600]),
    // mediu
    e('Bancnota de câți lei nu există?', null, 300, [200, 500], 'Avem bancnote de o sută, de două sute și de cinci sute de lei.'),
    e('1000 de lei = 500 de lei + ? lei', 'O mie de lei înseamnă cinci sute de lei plus încă câți lei?', 500, [100, 200]),
    e('🚲 O bicicletă costă 640 de lei. Plătești cu 500 de lei + 200 de lei. Cât rest primești?', 'O bicicletă costă șase sute patruzeci de lei. Plătești cu o bancnotă de cinci sute și una de două sute. Câți lei primești rest?', 60, [160, 140], 'Adună întâi banii dați, apoi scade prețul.'),
    // de gândire
    e('Ai 3 bancnote de 200 de lei și una de 50. Câți lei îți lipsesc pentru o tabletă de 680 de lei?', 'Ai trei bancnote de două sute de lei și una de cincizeci. Câți lei îți lipsesc pentru o tabletă de șase sute optzeci de lei?', 30, [130, 20], 'Numără întâi câți bani ai. Apoi scade din preț.'),
    e('Cu câte bancnote, cel mai puțin, plătești 970 de lei?', 'Cu câte bancnote, cel mai puțin, plătești nouă sute șaptezeci de lei?', 5, [4, 9], 'Ia de fiecare dată cea mai mare bancnotă care încape.'),
  ];
}

// Matematică, clasa a III-a: Probleme cu două sau mai multe operații: scriem datele pe scurt, facem planul cu întrebări, rezolvăm, verificăm și scriem rezolvarea ca un singur exercițiu. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-probleme-operatii', titlu: 'Probleme cu mai multe operații: planul', icon: '📝', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-probleme-mai-multe-operatii'] };
export const CAPITOLE = ['Pornim', 'Planul', 'Trei operații', 'Încearcă tu', 'Regula'];

// enunțul problemei, rând cu rând, pe cartonașe
const enunt = (p, randuri, y = 60, dy = 52) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 22, x: 312, y: y + i * dy }));
const LIBRARIA = enunt('l', ['📦 Librăria primește 4 colete cu câte 25 de cărți.', 'Vinde 38 de cărți.', 'Câte cărți au rămas?']);
const DATE = [
  { k: 'd0', w: 'Știm: 4 colete × 25 de cărți', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 80 },
  { k: 'd1', w: 'vinde 38 de cărți', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 145 },
  { k: 'd2', w: 'Aflăm: câte cărți au rămas?', box: true, bg: '#fde68a', m: 24, x: 312, y: 225 },
];
const FERMA = enunt('f', ['🐔 La fermă sunt 120 de găini', 'și de 3 ori mai puține rațe.', 'Gâștele sunt cu 15 mai multe decât rațele.', 'Câte păsări sunt în total?'], 50, 48);
const PIATA = enunt('p', ['🍎 3 kg de mere a câte 6 lei', '🍐 2 kg de pere a câte 8 lei', 'Mama plătește cu 50 de lei. Cât rest primește?']);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme cu două sau mai multe operații, ca niște ingineri adevărați: cu un plan scris.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a doua am rezolvat problemele pas cu pas. Ce este nou acum?' },
  { c: 'B', poza: 'bucuros', t: 'Acum scriem planul cu întrebări, verificăm rezultatul și scriem toată rezolvarea într-un exercițiu unic.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă problema. O librărie primește patru colete cu câte douăzeci și cinci de cărți. Vinde treizeci și opt de cărți. Câte cărți au rămas?', s: { obiecte: LIBRARIA } },
  { c: 'B', poza: 'arata', t: 'Întâi scriem pe scurt ce știm și ce aflăm. Știm: patru colete cu câte douăzeci și cinci de cărți și treizeci și opt de cărți vândute. Aflăm: câte cărți au rămas.', s: { obiecte: DATE } },
  { c: 'B', q: { text: 'Care este prima întrebare din plan?', var: ['Câte cărți a primit?', 'Câte cărți au rămas?'], corect: 'Câte cărți a primit?', bine: 'Bravo! Nu putem afla câte cărți au rămas până nu știm câte cărți au fost la început.', rau: 'Ca să aflăm câte au rămas, trebuie să știm întâi câte cărți a primit librăria.' } },
  { c: 'B', poza: 'arata', t: 'Prima întrebare: câte cărți a primit librăria? Patru ori douăzeci și cinci egal o sută. A doua întrebare: câte cărți au rămas? O sută minus treizeci și opt egal șaizeci și doi.', s: { obiecte: [], creta: ['1) Câte cărți a primit?', '4 × 25 = 100', '2) Câte cărți au rămas?', '100 − 38 = 62'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Acum scriem totul într-un exercițiu unic. Apoi verificăm: șaizeci și doi plus treizeci și opt egal o sută. Corect! Răspuns: au rămas șaizeci și două de cărți.', s: { creta: ['4 × 25 − 38 = 62', 'verificare: 62 + 38 = 100 ✓', '!R: 62 de cărți'], cretaY: 90 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum o problemă cu trei operații. La o fermă sunt o sută douăzeci de găini și de trei ori mai puține rațe. Gâștele sunt cu cincisprezece mai multe decât rațele. Câte păsări sunt în total?', s: { obiecte: FERMA, creta: [] } },
  { c: 'B', q: { text: 'Câte rațe sunt? 120 : 3 = ?', rostit: 'Prima întrebare: câte rațe sunt? O sută douăzeci împărțit la trei.', var: [40, 360, 117], corect: 40, bine: 'Corect! De trei ori mai puține înseamnă împărțire: patruzeci de rațe.', rau: 'De trei ori mai puține înseamnă că împărțim: o sută douăzeci împărțit la trei egal patruzeci.' }, s: { obiecte: FERMA.map((o, i) => (i === 1 ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Câte gâște sunt? 40 + 15 = ?', rostit: 'A doua întrebare: câte gâște sunt? Cu cincisprezece mai multe decât cele patruzeci de rațe.', var: [55, 25, 600], corect: 55, bine: 'Bravo! Cu cincisprezece mai multe înseamnă adunare: cincizeci și cinci de gâște.', rau: 'Cu cincisprezece mai multe înseamnă că adunăm: patruzeci plus cincisprezece egal cincizeci și cinci.' }, s: { obiecte: FERMA.map((o, i) => (i === 2 ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Câte păsări în total? 120 + 40 + 55 = ?', rostit: 'A treia întrebare: câte păsări sunt în total? O sută douăzeci plus patruzeci plus cincizeci și cinci.', var: [215, 205, 175], corect: 215, bine: 'Perfect! O sută douăzeci plus patruzeci egal o sută șaizeci, plus cincizeci și cinci egal două sute cincisprezece.', rau: 'O sută douăzeci plus patruzeci egal o sută șaizeci. Apoi o sută șaizeci plus cincizeci și cinci egal două sute cincisprezece.' }, s: { obiecte: FERMA.map((o, i) => (i === 3 ? { ...o, lumina: true } : o)) } },
  { c: 'B', poza: 'arata', t: 'Exercițiul întreg e mai lung, dar urmează exact planul nostru. Răspuns: pe fermă sunt două sute cincisprezece păsări.', s: { obiecte: [], creta: ['120 + 120 : 3 + (120 : 3 + 15)', '= 120 + 40 + 55', '!= 215'], cretaY: 100 } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Mama cumpără trei kilograme de mere a câte șase lei și două kilograme de pere a câte opt lei. Plătește cu cincizeci de lei. Cât rest primește?', s: { obiecte: PIATA, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Întâi aflu cât costă merele, apoi cât costă perele, apoi cât costă totul. La final aflu restul!' },
  { c: 'B', q: { text: 'Cât rest primește mama?', var: [16, 34, 26], corect: 16, bine: 'Perfect! Merele costă optsprezece lei, perele șaisprezece lei, în total treizeci și patru. Cincizeci minus treizeci și patru egal șaisprezece lei.', rau: 'Trei ori șase egal optsprezece, doi ori opt egal șaisprezece. Împreună: treizeci și patru de lei. Restul: cincizeci minus treizeci și patru egal șaisprezece.' }, s: { creta: ['50 − (3 × 6 + 2 × 8) = ?'], cretaY: 250 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Scriu ce știu și ce aflu, fac planul cu întrebări, rezolv, verific și scriu răspunsul.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte drumul rezolvării unei probleme.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Probleme cu mai multe operații', randuri: ['Scriem pe scurt: ce știm și ce aflăm.', 'Facem planul: câte o întrebare pentru fiecare operație.', 'Rezolvăm, verificăm și scriem răspunsul.', 'Putem scrie toată rezolvarea într-un exercițiu unic.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fă planul: o întrebare pentru fiecare operație. Rezolvă pe rând și verifică.' });
  return [
    e('📚 5 rafturi cu câte 20 de cărți. Se iau 35. Câte rămân?', 'Pe cinci rafturi sunt câte douăzeci de cărți. Se iau treizeci și cinci de cărți. Câte cărți rămân?', 65, [100, 135]),
    e('🚌 În autobuz sunt 40 de oameni. Coboară 12 și urcă 9. Câți sunt acum?', 'În autobuz sunt patruzeci de oameni. La o stație coboară doisprezece și urcă nouă. Câți oameni sunt acum în autobuz?', 37, [43, 61]),
    e('🍫 3 ciocolate a câte 7 lei și un suc de 5 lei. Cât costă tot?', 'Cumperi trei ciocolate a câte șapte lei și un suc de cinci lei. Cât costă totul?', 26, [15, 36]),
    e('Ion are 18 bile. Dan are de 2 ori mai multe. Câte au împreună?', 'Ion are optsprezece bile. Dan are de două ori mai multe. Câte bile au împreună?', 54, [36, 20]),
    e('45 de elevi în 5 grupe egale. Din fiecare grupă pleacă 2. Câți rămân într-o grupă?', 'Patruzeci și cinci de elevi formează cinci grupe egale. Din fiecare grupă pleacă doi elevi. Câți elevi rămân într-o grupă?', 7, [9, 43]),
    e('Ultimul pas al rezolvării este…', 'Care este ultimul pas al rezolvării unei probleme?', 'scriem răspunsul', ['citim problema', 'facem planul']),
  ];
}

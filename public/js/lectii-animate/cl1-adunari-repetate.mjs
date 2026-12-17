// Matematică și explorarea mediului, clasa I: Grupuri egale – adunări repetate și scăderi repetate (fără a numi înmulțirea sau împărțirea). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-adunari-repetate', titlu: 'Grupuri egale: adunări și scăderi repetate', icon: '🍓', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-adunari-repetate'] };
export const CAPITOLE = ['Pornim', 'Grupuri egale', 'Scăderi repetate', 'Încearcă tu', 'Regula'];

// farfuria desenată (SVG); pe ea stau obiectele unui grup, pe un rând
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const FARFURIE = svg('<ellipse cx="75" cy="30" rx="72" ry="27" fill="#f8fafc"/><ellipse cx="75" cy="30" rx="50" ry="17" fill="#e2e8f0"/>', 150, 60);
const grupuri = (e, marimi, { y = 130, pas = 36, farfurie = 150, lum = [] } = {}) => marimi.flatMap((n, g, a) => {
  const cx = Math.round((624 * (g + 1)) / (a.length + 1));
  return [
    ...(farfurie ? [{ k: `f${g}`, img: FARFURIE, m: farfurie, h: Math.round(farfurie * 0.4), x: cx, y: y + 22 }] : []),
    ...Array.from({ length: n }, (_, i) => ({ k: `o${g}_${i}`, e, m: 36, x: Math.round(cx + (i - (n - 1) / 2) * pas), y, lumina: lum.includes(g) })),
  ];
});
const sir = (e, n, y = 120, pas = 46, alt = () => ({})) => Array.from({ length: n }, (_, i) => ({ k: `c${i}`, e, m: 36, x: Math.round(312 + (i - (n - 1) / 2) * pas), y, ...alt(i) }));
// bomboanele, puse câte două în pungi
const PUNGI = [
  ...Array.from({ length: 10 }, (_, i) => ({ k: `c${i}`, e: '🍬', m: 32, x: Math.round(104 * (Math.floor(i / 2) + 1) + (i % 2 ? 18 : -18)), y: 120 })),
  ...Array.from({ length: 5 }, (_, i) => ({ k: `p${i}`, e: '🛍️', m: 60, x: 104 * (i + 1), y: 180, l: '2' })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi descoperim grupurile egale și un fel mai scurt de a număra.' },
  { c: 'C', poza: 'gandeste', t: 'Grupuri egale? Ce înseamnă egale?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite trei farfurii. Pe fiecare sunt câte trei căpșuni. Grupurile sunt egale, pentru că au același număr de căpșuni.', s: { obiecte: grupuri('🍓', [3, 3, 3]) } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm câte sunt în total, adunăm același număr de mai multe ori: trei plus trei plus trei.', s: { obiecte: grupuri('🍓', [3, 3, 3], { lum: [0, 1, 2] }), creta: ['3 + 3 + 3 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '3 + 3 + 3 = ?', rostit: 'Trei plus trei plus trei. Câte căpșuni sunt?', var: [9, 6, 12], corect: 9, bine: 'Bravo! Trei, șase, nouă. Sunt nouă căpșuni.', rau: 'Trei plus trei fac șase, și încă trei fac nouă.' } },
  { c: 'B', poza: 'arata', t: 'Aceasta este o adunare repetată: am adunat trei, de trei ori. Putem număra și din trei în trei: trei, șase, nouă.', s: { obiecte: grupuri('🍓', [3, 3, 3]), creta: ['3 + 3 + 3 = 9', '3, 6, 9'] } },
  { c: 'B', q: { text: 'Sunt grupuri egale?', rostit: 'Privește merele de pe farfurii. Sunt grupuri egale?', var: ['da', 'nu'], corect: 'nu', bine: 'Corect! Ultima farfurie are doar trei mere, celelalte au patru. Grupurile nu sunt egale.', rau: 'Numără din nou: patru, patru și trei. Ultimul grup are mai puține, deci grupurile nu sunt egale.' }, s: { obiecte: grupuri('🍎', [4, 4, 3], { pas: 32 }), creta: [] } },
  { c: 'B', q: { text: '2 + 2 + 2 + 2 + 2 = ?', rostit: 'Cinci perechi de mănuși, câte două în fiecare pereche. Câte mănuși sunt?', var: [10, 7, 12], corect: 10, bine: 'Super! Doi, patru, șase, opt, zece. Sunt zece mănuși.', rau: 'Numărăm din doi în doi: doi, patru, șase, opt, zece.' }, s: { obiecte: grupuri('🧤', [2, 2, 2, 2, 2], { farfurie: 0 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Merge și invers! Avem zece bomboane și le punem câte două în pungi. Scădem doi, iar și iar, până nu mai rămâne nimic.', s: { obiecte: sir('🍬', 10, 120, 50), creta: ['10 − 2 − 2 − 2 − 2 − 2 = 0'] } },
  { c: 'B', poza: 'arata', t: 'Zece minus doi, opt. Minus doi, șase. Apoi patru, doi și zero. Am scăzut doi de cinci ori, deci am umplut cinci pungi.', s: { obiecte: PUNGI, creta: ['10 − 2 − 2 − 2 − 2 − 2 = 0', '5 pungi cu câte 2'] } },
  { c: 'B', q: { text: 'Câte coșuri umplem?', rostit: 'Avem douăsprezece mere și le punem câte trei într-un coș. Câte coșuri umplem?', var: [4, 3, 9], corect: 4, bine: 'Bravo! Douăsprezece, nouă, șase, trei, zero. Am scăzut trei de patru ori: patru coșuri.', rau: 'Scădem trei, iar și iar: douăsprezece, nouă, șase, trei, zero. Am scăzut de patru ori, deci umplem patru coșuri.' }, s: { obiecte: [...sir('🍎', 12, 110, 44), { k: 'cos', e: '🧺', m: 70, x: 312, y: 200, l: 'câte 3' }], creta: ['12 − 3 − 3 − … = 0'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Patru mașinuțe au câte patru roți. Câte roți sunt în total?', s: { obiecte: sir('🚗', 4, 130, 130, () => ({ m: 80, l: '4 roți' })), creta: ['4 + 4 + 4 + 4 = ?'] } },
  { c: 'B', q: { text: '4 + 4 + 4 + 4 = ?', rostit: 'Patru plus patru plus patru plus patru. Câte roți sunt?', var: [16, 12, 8], corect: 16, bine: 'Perfect! Patru, opt, douăsprezece, șaisprezece. Sunt șaisprezece roți.', rau: 'Numărăm din patru în patru: patru, opt, douăsprezece, șaisprezece.' } },
  { c: 'B', q: { text: '5 + 5 + 5 = ?', rostit: 'Trei mâini, cu câte cinci degete. Câte degete sunt în total?', var: [15, 10, 20], corect: 15, bine: 'Corect! Cinci, zece, cincisprezece degete.', rau: 'Numărăm din cinci în cinci: cinci, zece, cincisprezece.' }, s: { obiecte: sir('✋', 3, 130, 150, () => ({ m: 90, l: '5 degete' })), creta: ['5 + 5 + 5 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să număr din cinci în cinci: cinci, zece, cincisprezece!', s: { creta: ['!5 + 5 + 5 = 15'] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte grupurile egale.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Grupuri egale', randuri: ['Grupuri egale: în fiecare grup e același număr.', 'Adunare repetată: 3 + 3 + 3 = 9.', 'Scădere repetată: 10 − 2 − 2 − 2 − 2 − 2 = 0, adică 5 grupuri de 2.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună același număr de câte ori sunt grupuri, sau numără din acel număr în acel număr.' });
  return [
    e('2 + 2 + 2 + 2 = ?', 'Doi plus doi plus doi plus doi. Cât fac?', 8, [6, 10]),
    e('5 + 5 + 5 + 5 = ?', 'Cinci plus cinci plus cinci plus cinci. Cât fac?', 20, [15, 25]),
    e('10 + 10 + 10 = ?', 'Zece plus zece plus zece. Cât fac?', 30, [20, 13]),
    e('🐞 3 buburuze, câte 6 picioare. Câte picioare?', 'Trei buburuze au câte șase picioare. Câte picioare au în total?', 18, [12, 9]),
    e('🍬 15 bomboane, câte 5 în pungă. Câte pungi?', 'Avem cincisprezece bomboane și punem câte cinci într-o pungă. Câte pungi umplem?', 3, [5, 10]),
    e('Grupuri: 4, 4, 4. Sunt egale?', 'Avem trei grupuri, cu câte patru jucării în fiecare. Sunt grupuri egale?', 'da', ['nu']),
  ];
}

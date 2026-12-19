// Matematică, clasa a III-a: Metoda figurativă (reprezentarea grafică cu segmente): probleme de sumă și diferență, sumă și „de câteva ori mai mult”; facem segmentele egale, împărțim, verificăm. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-metoda-figurativa', titlu: 'Metoda figurativă: problemele desenate', icon: '📐', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-metoda-figurativa'] };
export const CAPITOLE = ['Pornim', 'Cu mai mult', 'Ori mai mult', 'Încearcă tu', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// un segment desenat din bucăți: [[lățime, etichetă, culoare], …]
const bara = (bucati) => {
  const W = bucati.reduce((s, [w]) => s + w, 0);
  let x = 0, c = '';
  for (const [w, t, f] of bucati) {
    c += `<rect x="${x + 1}" y="2" width="${w - 2}" height="36" rx="4" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="27" font-size="20" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">${t}</text>`;
    x += w;
  }
  return { img: svg(c, W, 40), m: W, h: 40, W };
};
const X0 = 180; // de aici începe fiecare segment
const rand = (k, nume, bucati, y) => {
  const b = bara(bucati);
  return [{ k: `${k}n`, w: nume, m: 24, x: 100, y, c: '#fde68a' }, { k: `${k}b`, img: b.img, m: b.m, h: b.h, x: X0 + b.W / 2, y }];
};
// acolada din dreapta, care cuprinde două rânduri, cu totalul lângă ea
const ACOLADA = svg('<path d="M4,4 Q18,4 18,18 L18,40 Q18,50 30,50 Q18,50 18,60 L18,82 Q18,96 4,96" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>', 34, 100);
const acolada = (k, x, y, total) => [{ k: `${k}a`, img: ACOLADA, m: 34, h: 100, x, y }, { k: `${k}t`, w: total, m: 34, x: x + 50, y, c: '#fde68a' }];
const titlu = (w) => ({ k: 'titlu', w, box: true, bg: '#fef3c7', m: 22, x: 312, y: 40 });
const enunt = (p, randuri) => randuri.map((w, i) => ({ k: `${p}${i}`, w, box: true, bg: '#fef3c7', m: 22, x: 312, y: 70 + i * 55 }));

const G = '#fde68a', A = '#93c5fd', R = '#fca5a5', V = '#86efac';
const NUCI = (fara10 = false) => [titlu('împreună 50 de nuci · Matei are cu 10 mai multe'),
  ...rand('an', 'Ana', [[150, '?', A]], 130), ...rand('ma', 'Matei', fara10 ? [[150, '?', A], [60, '', '#4b5563']] : [[150, '?', A], [60, '10', R]], 195), ...acolada('n', 420, 162, '50')];
const PESTI = (val = '?') => [titlu('32 de pești · roșii de 3 ori mai mulți decât aurii'),
  ...rand('au', 'aurii', [[90, val, G]], 130), ...rand('ro', 'roșii', [[90, val, R], [90, val, R], [90, val, R]], 195), ...acolada('p', 480, 162, '32')];
const FRATI = [titlu('împreună 36 de lei · cel mare are de 2 ori mai mult'),
  ...rand('fm', 'mic', [[110, '?', V]], 130), ...rand('fM', 'mare', [[110, '?', V], [110, '?', V]], 195), ...acolada('f', 420, 162, '36')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi rezolvăm probleme desenând. Metoda se numește metoda figurativă: numerele devin segmente.' },
  { c: 'C', poza: 'bucuros', t: 'Desenăm la matematică? Super!' },
  { c: 'B', poza: 'arata', t: 'Un număr îl desenăm ca un segment. Un număr mai mare are un segment mai lung. Un număr de două ori mai mare are două segmente la fel de lungi.', s: { obiecte: [...rand('e1', 'un număr', [[100, '', A]], 110), ...rand('e2', 'mai mare', [[100, '', A], [50, '', R]], 190), ...rand('e3', 'dublul', [[100, '', A], [100, '', A]], 270)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima problemă. Ana și Matei au împreună cincizeci de nuci. Matei are cu zece nuci mai multe decât Ana. Câte nuci are fiecare?', s: { obiecte: enunt('t', ['🌰 Ana și Matei au împreună 50 de nuci.', 'Matei are cu 10 nuci mai multe decât Ana.', 'Câte nuci are fiecare?']) } },
  { c: 'B', poza: 'arata', t: 'Desenăm. Ana are un segment. Matei are un segment la fel de lung, plus o bucată de zece. Acolada arată că împreună au cincizeci.', s: { obiecte: NUCI() } },
  { c: 'B', poza: 'arata', t: 'Dacă scoatem bucata de zece, rămân două segmente egale. Cincizeci minus zece egal patruzeci.', s: { obiecte: NUCI(true), creta: ['50 − 10 = 40'], cretaY: 280 } },
  { c: 'B', q: { text: 'Câte nuci are Ana? 40 : 2 = ?', rostit: 'Patruzeci de nuci, în două segmente egale. Câte nuci are Ana?', var: [20, 40, 25], corect: 20, bine: 'Bravo! Patruzeci împărțit la doi egal douăzeci. Un segment înseamnă douăzeci de nuci.', rau: 'Două segmente egale fac patruzeci, deci un segment înseamnă patruzeci împărțit la doi, adică douăzeci.' } },
  { c: 'B', poza: 'arata', t: 'Ana are douăzeci de nuci. Matei are douăzeci plus zece, adică treizeci. Verificăm: douăzeci plus treizeci egal cincizeci. Corect!', s: { obiecte: [], creta: ['Ana: 40 : 2 = 20', 'Matei: 20 + 10 = 30', 'verificare: 20 + 30 = 50 ✓'], cretaY: 100 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua problemă. Într-un acvariu sunt treizeci și doi de pești roșii și aurii. Peștii roșii sunt de trei ori mai mulți decât cei aurii. Câți pești de fiecare fel sunt?', s: { obiecte: enunt('u', ['🐠 În acvariu sunt 32 de pești roșii și aurii.', 'Roșii sunt de 3 ori mai mulți decât aurii.', 'Câți pești de fiecare fel sunt?']), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Peștii aurii au un segment. Peștii roșii au trei segmente la fel de lungi. Împreună sunt patru segmente egale, care fac treizeci și doi.', s: { obiecte: PESTI() } },
  { c: 'B', q: { text: 'Cât valorează un segment? 32 : 4 = ?', rostit: 'Patru segmente egale fac treizeci și doi. Cât valorează un segment?', var: [8, 4, 28], corect: 8, bine: 'Corect! Treizeci și doi împărțit la patru egal opt. Sunt opt pești aurii.', rau: 'Numărăm toate segmentele: patru. Treizeci și doi împărțit la patru egal opt.' } },
  { c: 'B', q: { text: 'Câți pești roșii sunt?', rostit: 'Un segment înseamnă opt pești. Câți pești roșii sunt, dacă au trei segmente?', var: [24, 11, 32], corect: 24, bine: 'Bravo! Trei ori opt egal douăzeci și patru. Verificăm: opt plus douăzeci și patru egal treizeci și doi.', rau: 'Trei segmente a câte opt: trei ori opt egal douăzeci și patru de pești roșii.' }, s: { obiecte: PESTI('8') } },
  { c: 'C', poza: 'gandeste', t: 'Deci trucul este să număr segmentele egale!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Când părțile sunt egale, împărțim totalul la numărul de segmente. Când o parte are ceva în plus, o scoatem întâi, ca să rămână doar segmente egale.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum încearcă tu, {singur}. Doi frați au împreună treizeci și șase de lei. Fratele mare are de două ori mai mulți lei decât cel mic. Privește desenul.', s: { obiecte: FRATI } },
  { c: 'B', q: { text: 'Câți lei are fratele mic?', var: [12, 18, 24], corect: 12, bine: 'Perfect! Sunt trei segmente egale: treizeci și șase împărțit la trei egal doisprezece lei.', rau: 'Numără segmentele: unul la cel mic și două la cel mare, adică trei. Treizeci și șase împărțit la trei egal doisprezece.' } },
  { c: 'B', q: { text: 'Suma a două numere este 30. Unul e cu 6 mai mare. Cel mic = ?', rostit: 'Suma a două numere este treizeci. Unul este cu șase mai mare decât celălalt. Care este numărul mai mic?', var: [12, 18, 15], corect: 12, bine: 'Bravo! Treizeci minus șase egal douăzeci și patru, iar douăzeci și patru împărțit la doi egal doisprezece.', rau: 'Scoatem bucata în plus: treizeci minus șase egal douăzeci și patru. Două segmente egale: douăzeci și patru împărțit la doi egal doisprezece.' }, s: { obiecte: [], creta: ['suma = 30', 'diferența = 6'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Desenez segmentele, fac părțile egale, împart și la final verific.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii metodei figurative.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metoda figurativă', randuri: ['Desenăm fiecare număr ca un segment.', 'Dacă unul are ceva în plus, scoatem bucata în plus.', 'Numărăm segmentele egale și împărțim totalul la ele.', 'La final, verificăm rezultatul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Desenează segmentele. Scoate bucata în plus, numără segmentele egale și împarte totalul la ele.' });
  return [
    e('Suma 20. Un număr e cu 4 mai mare. Cel mic = ?', 'Două numere au suma douăzeci. Unul este cu patru mai mare decât celălalt. Care este numărul mai mic?', 8, [12, 16]),
    e('Suma 20. Un număr e de 4 ori mai mare. Cel mic = ?', 'Două numere au suma douăzeci. Unul este de patru ori mai mare decât celălalt. Care este numărul mai mic?', 4, [5, 16]),
    e('🍎 45 de mere și pere. Merele sunt de 2 ori mai multe. Câte pere?', 'Într-un coș sunt patruzeci și cinci de fructe, mere și pere. Merele sunt de două ori mai multe decât perele. Câte pere sunt?', 15, [30, 22]),
    e('🏫 2 clase au 50 de elevi. Una are cu 2 mai mulți. Câți are clasa mare?', 'Două clase au împreună cincizeci de elevi. Una are cu doi elevi mai mult decât cealaltă. Câți elevi are clasa mai mare?', 26, [24, 25]),
    e('„De 3 ori mai mare”: câte segmente egale în total?', 'Un număr este de trei ori mai mare decât altul. Câte segmente egale desenăm în total, pentru amândouă?', 4, [3, 2]),
    e('Metoda figurativă înseamnă că…', null, 'desenăm segmente', ['ghicim numerele', 'numărăm pe degete']),
  ];
}

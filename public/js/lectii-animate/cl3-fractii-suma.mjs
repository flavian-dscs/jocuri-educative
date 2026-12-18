// Matematică, clasa a III-a: Fracții ca sumă de părți cu același numitor (intuitiv): o fracție din bucăți egale, adunăm numărătorii, numitorul rămâne; completăm până la întreg. Fracțiile de bază sunt în cl3-fractii. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-fractii-suma', titlu: 'Fracții construite din bucăți', icon: '🧩', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-fractii-suma-intuitiv'] };
export const CAPITOLE = ['Pornim', 'Din bucăți', 'Adunăm', 'Întregul', 'Regula'];

const GOL = '#78350f';
// o bandă cu `n` părți egale; `culori[i]` = culoarea părții i (lipsă = goală)
const banda = (n, culori, W = 300) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 40">${Array.from({ length: n }, (_, i) => `<rect x="${(i * W) / n + 1}" y="2" width="${W / n - 2}" height="36" rx="3" fill="${culori[i] || GOL}" stroke="#fef3c7" stroke-width="2"/>`).join('')}</svg>`)}`;
const B = '#60a5fa', R = '#f97316', V = '#22c55e';
const ob = (k, n, culori, x, y, W = 300) => ({ k, img: banda(n, culori, W), m: W, h: 40, x, y });
const eticheta = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 26, x, y, ...alt });
// trei bucăți de câte o cincime, apoi lipite într-o bandă
const BUCATI = [0, 1, 2].flatMap((i) => [ob(`c${i}`, 1, [B], 120 + i * 150, 90, 60), eticheta(`ce${i}`, '1/5', 120 + i * 150, 150)]);
const LIPITE = [0, 1, 2].map((i) => ob(`c${i}`, 1, [B], 192 + i * 60, 240, 60));
const contur5 = ob('contur', 5, Array(5).fill('transparent'), 312, 240); // doar conturul (stă deasupra bucăților)
// gardul vopsit: Ana două șeptimi (albastru), Ion trei șeptimi (portocaliu)
const GARD = (ion = true) => [{ k: 'gn', e: '🎨', m: 60, x: 70, y: 150 }, ob('gard', 7, [B, B, ...(ion ? [R, R, R] : [])], 312, 150, 350),
  eticheta('ga', 'Ana: 2/7', 220, 230, { bg: '#bfdbfe' }), ...(ion ? [eticheta('gi', 'Ion: 3/7', 420, 230, { bg: '#fed7aa' })] : [])];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi construim fracții din bucăți, ca într-un joc de construcții.' },
  { c: 'C', poza: 'gandeste', t: 'Fracții din bucăți? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite trei bucăți egale. Fiecare este o cincime dintr-o bandă împărțită în cinci părți egale.', s: { obiecte: [...BUCATI, contur5] } },
  { c: 'B', poza: 'arata', t: 'Le punem una lângă alta în bandă. O cincime plus o cincime plus o cincime fac trei cincimi. Numărătorul ne spune câte bucăți am pus.', s: { obiecte: [...LIPITE, contur5, eticheta('t35', '3/5', 312, 310)], creta: ['1/5 + 1/5 + 1/5 = 3/5'], cretaY: 40 } },
  { c: 'B', q: { text: '1/6 + 1/6 + 1/6 + 1/6 = ?', rostit: 'O șesime plus o șesime plus o șesime plus o șesime. Cât fac?', var: ['4/6', '4/24', '1/6'], corect: '4/6', bine: 'Bravo! Patru bucăți de câte o șesime fac patru șesimi.', rau: 'Am pus patru bucăți de câte o șesime: patru șesimi. Numitorul rămâne șase.' }, s: { obiecte: [ob('s6', 6, [B, B, B, B], 312, 160)], creta: ['1/6 + 1/6 + 1/6 + 1/6 = ?'], cretaY: 260 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Putem aduna și bucăți mai mari. Ana vopsește două șeptimi dintr-un gard, iar Ion încă trei șeptimi din același gard. Ce parte din gard au vopsit împreună?', s: { obiecte: GARD(false), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Adunăm bucățile: două plus trei egal cinci. Au vopsit cinci șeptimi. Numitorul rămâne șapte, pentru că bucățile au aceeași mărime.', s: { obiecte: GARD(true), creta: ['2/7 + 3/7 = 5/7'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu adun și numitorii? Nu ar ieși paisprezecimi?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Gardul a rămas același, împărțit tot în șapte părți. Numitorul arată mărimea bucății, iar bucățile nu s-au schimbat. Adunăm doar numărătorii.' },
  { c: 'B', q: { text: '3/10 + 4/10 = ?', rostit: 'Trei zecimi plus patru zecimi. Cât fac?', var: ['7/10', '7/20', '1/10'], corect: '7/10', bine: 'Corect! Trei plus patru egal șapte. Numitorul rămâne zece: șapte zecimi.', rau: 'Adunăm doar numărătorii: trei plus patru egal șapte. Numitorul rămâne zece. Șapte zecimi.' }, s: { obiecte: [ob('z', 10, [B, B, B, R, R, R, R], 312, 150, 400)], creta: ['3/10 + 4/10 = ?'], cretaY: 250 } },
  { c: 'B', q: { text: '5/8 = 2/8 + ?', rostit: 'Cinci optimi este egal cu două optimi plus cât?', var: ['3/8', '7/8', '3/16'], corect: '3/8', bine: 'Bravo! Două optimi plus trei optimi fac cinci optimi.', rau: 'Ne mai trebuie trei bucăți de câte o optime, pentru că doi plus trei egal cinci. Trei optimi.' }, s: { obiecte: [ob('o8', 8, [B, B, R, R, R], 312, 150)], creta: ['5/8 = 2/8 + ?'] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O pizza are opt felii egale. Am mâncat trei optimi. Cât a mai rămas? Întreaga pizza înseamnă opt optimi. Opt optimi minus trei optimi egal cinci optimi.', s: { obiecte: [{ k: 'pz', e: '🍕', m: 70, x: 70, y: 150 }, ob('p8', 8, [GOL, GOL, GOL, V, V, V, V, V], 312, 150)], creta: ['8/8 − 3/8 = 5/8'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Și invers: trei optimi plus cinci optimi fac opt optimi, adică un întreg. Când numărătorul ajunge cât numitorul, am completat întregul.', s: { obiecte: [{ k: 'pz', e: '🍕', m: 70, x: 70, y: 150 }, ob('p8', 8, [R, R, R, V, V, V, V, V], 312, 150)], creta: ['3/8 + 5/8 = 8/8 = 1'] } },
  { c: 'B', q: { text: '2/5 + ? = 1 întreg', rostit: 'Două cincimi plus cât fac un întreg?', var: ['3/5', '5/5', '2/5'], corect: '3/5', bine: 'Perfect! Două cincimi plus trei cincimi fac cinci cincimi, adică un întreg.', rau: 'Un întreg are cinci cincimi. Avem două, deci mai trebuie trei cincimi.' }, s: { obiecte: [ob('c5', 5, [B, B], 312, 150)], creta: ['2/5 + ? = 5/5'] } },
  { c: 'B', q: { text: '🧃 Dimineața bei 2/6 din suc, seara 3/6. Cât ai băut?', rostit: 'Dimineața bei două șesimi dintr-o sticlă de suc, iar seara încă trei șesimi. Ce parte din sticlă ai băut?', var: ['5/6', '5/12', '1/6'], corect: '5/6', bine: 'Corect! Două șesimi plus trei șesimi egal cinci șesimi. În sticlă a mai rămas o șesime.', rau: 'Adunăm numărătorii: doi plus trei egal cinci. Numitorul rămâne șase. Cinci șesimi.' }, s: { obiecte: [{ k: 'suc', e: '🧃', m: 100, x: 312, y: 140 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Adun numărătorii, iar numitorul rămâne la fel. Când numărătorul ajunge cât numitorul, am un întreg.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum construim fracțiile din bucăți.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții din bucăți', randuri: ['Trei cincimi înseamnă trei bucăți de câte o cincime.', 'La același numitor, adunăm doar numărătorii.', 'Numitorul rămâne la fel: bucățile nu își schimbă mărimea.', 'Când numărătorul ajunge cât numitorul, avem un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Adună numărătorii. Numitorul rămâne același, pentru că bucățile au aceeași mărime.' });
  return [
    e('1/3 + 1/3 = ?', 'O treime plus o treime. Cât fac?', '2/3', ['2/6', '1/3']),
    e('2/9 + 5/9 = ?', 'Două noimi plus cinci noimi. Cât fac?', '7/9', ['7/18', '3/9']),
    e('4/5 = 1/5 + ?', 'Patru cincimi este egal cu o cincime plus cât?', '3/5', ['4/5', '3/10']),
    e('3/4 + 1/4 = ?', 'Trei pătrimi plus o pătrime. Cât fac?', 'un întreg', ['4/8', 'o jumătate']),
    e('🍫 Ciocolata are 10 pătrățele. Mănânci 4/10. Cât rămâne?', 'O ciocolată are zece pătrățele egale. Mănânci patru zecimi din ea. Ce parte a rămas?', '6/10', ['4/10', '6/20']),
    e('Câte bucăți de 1/7 fac 5/7?', 'Câte bucăți de câte o șeptime fac cinci șeptimi?', 5, [7, 12]),
  ];
}

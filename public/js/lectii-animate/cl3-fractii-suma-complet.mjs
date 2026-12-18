// Matematică, clasa a III-a (varianta Completă): fracții ca sumă de părți cu același numitor (intuitiv): fracția unitară ca piesă,
// o fracție construită din bucăți egale, adunarea și scăderea numărătorilor (numitorul rămâne), desfacerea unei fracții în mai multe feluri,
// proba prin scădere, completarea până la întreg, capcanele (adunăm numitorii, întregi diferiți, bucăți de mărimi diferite),
// aplicații: sucul băut, ciocolata împărțită, sferturile de oră. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-fractii-suma-complet', baza: 'cl3-fractii-suma', titlu: 'Fracții construite din bucăți', icon: '🧩', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-fractii-suma-intuitiv'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GOL = '#78350f';
// o bandă cu `n` părți egale; `culori[i]` = culoarea părții i (lipsă = goală)
const banda = (n, culori, W = 300) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 40">${Array.from({ length: n }, (_, i) => `<rect x="${(i * W) / n + 1}" y="2" width="${W / n - 2}" height="36" rx="3" fill="${culori[i] || GOL}" stroke="#fef3c7" stroke-width="2"/>`).join('')}</svg>`)}`;
const B = '#60a5fa', R = '#f97316', V = '#22c55e';
const ob = (k, n, culori, x, y, W = 300) => ({ k, img: banda(n, culori, W), m: W, h: 40, x, y });
const eticheta = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 26, x, y, ...alt });
const de = (c, cate) => Array(cate).fill(c);
// trei bucăți de câte o cincime, apoi lipite într-o bandă
const BUCATI = [0, 1, 2].flatMap((i) => [ob(`c${i}`, 1, [B], 120 + i * 150, 90, 60), eticheta(`ce${i}`, '1/5', 120 + i * 150, 150)]);
const LIPITE = [0, 1, 2].map((i) => ob(`c${i}`, 1, [B], 192 + i * 60, 240, 60));
const contur5 = ob('contur', 5, de('transparent', 5), 312, 240); // doar conturul (stă deasupra bucăților)
// gardul vopsit: Ana două șeptimi (albastru), Ion trei șeptimi (portocaliu)
const GARD = (ion = true) => [{ k: 'gn', e: '🎨', m: 60, x: 70, y: 150 }, ob('gard', 7, [B, B, ...(ion ? [R, R, R] : [])], 312, 150, 350),
  eticheta('ga', 'Ana: 2/7', 220, 230, { bg: '#bfdbfe' }), ...(ion ? [eticheta('gi', 'Ion: 3/7', 420, 230, { bg: '#fed7aa' })] : [])];
// cinci șeptimi desfăcute în două feluri
const DESFACERI = [
  ob('d1', 7, [B, R, R, R, R], 250, 90, 350), eticheta('e1', '1/7 + 4/7', 520, 90, { m: 24 }),
  ob('d2', 7, [B, B, R, R, R], 250, 170, 350), eticheta('e2', '2/7 + 3/7', 520, 170, { m: 24 }),
  ob('d3', 7, [B, B, B, B, R], 250, 250, 350), eticheta('e3', '4/7 + 1/7', 520, 250, { m: 24 }),
];
const SUC = [{ k: 'suc', e: '🧃', m: 90, x: 80, y: 150 }, ob('sc', 6, [B, B, R, V, V], 360, 150, 360),
  eticheta('s1', 'dimineața 2/6', 210, 230, { bg: '#bfdbfe', m: 20 }), eticheta('s2', 'prânz 1/6', 360, 230, { bg: '#fed7aa', m: 20 }), eticheta('s3', 'seara 2/6', 500, 230, { bg: '#bbf7d0', m: 20 })];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi construim fracții din bucăți, ca într-un joc de construcții. Le adunăm, le scădem și completăm întregul.' },
  { c: 'C', poza: 'gandeste', t: 'Fracții din bucăți? Ca piesele unui joc de construcții?' },
  { c: 'B', poza: 'arata', t: 'Exact! Cea mai mică piesă este fracția cu numărătorul unu: o cincime, o șesime, o zecime. Ea se numește fracție unitară. Din astfel de piese construim toate celelalte fracții.', s: { obiecte: [...BUCATI, contur5] } },
  { c: 'B', q: { text: 'O bandă are 7 părți egale. Ce fracție este o singură parte?', rostit: 'O bandă are șapte părți egale. Ce fracție este o singură parte din ea?', var: ['1/7', '7/1', '7/7'], corect: '1/7', bine: 'Bravo! Șapte părți egale se numesc șeptimi. O singură parte este o șeptime, o fracție unitară.', rau: 'Numitorul arată în câte părți egale am împărțit: șapte. Am luat o parte, deci numărătorul este unu: o șeptime.' }, s: { obiecte: [ob('u7', 7, [V], 312, 150, 350)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum lipim trei bucăți de câte o cincime, una lângă alta. O cincime plus o cincime plus o cincime fac trei cincimi.', s: { obiecte: [...LIPITE, contur5, eticheta('t35', '3/5', 312, 310)], creta: ['1/5 + 1/5 + 1/5 = 3/5'], cretaY: 40 } },
  { c: 'B', poza: 'arata', t: 'Deci trei cincimi înseamnă trei bucăți de câte o cincime. Numărătorul numără bucățile. Numitorul ne spune cât de mare este fiecare bucată.', s: { obiecte: [...LIPITE, contur5, eticheta('t35', '3/5 = 3 bucăți de câte 1/5', 312, 310)], creta: [] } },
  { c: 'B', q: { text: '1/6 + 1/6 + 1/6 + 1/6 = ?', rostit: 'O șesime plus o șesime plus o șesime plus o șesime. Cât fac?', var: ['4/6', '4/24', '1/6'], corect: '4/6', bine: 'Bravo! Patru bucăți de câte o șesime fac patru șesimi.', rau: 'Am pus patru bucăți de câte o șesime: patru șesimi. Numitorul rămâne șase, pentru că bucățile au aceeași mărime.' }, s: { obiecte: [ob('s6', 6, de(B, 4), 312, 160)], creta: ['1/6 + 1/6 + 1/6 + 1/6 = ?'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Putem aduna și bucăți mai mari. Ana vopsește două șeptimi dintr-un gard, iar Ion încă trei șeptimi din același gard. Ce parte din gard au vopsit împreună?', s: { obiecte: GARD(false), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Adunăm numărătorii: doi plus trei egal cinci. Au vopsit cinci șeptimi. Numitorul rămâne șapte, pentru că gardul este tot împărțit în șapte părți egale.', s: { obiecte: GARD(true), creta: ['2/7 + 3/7 = 5/7'], cretaY: 300 } },
  { c: 'C', poza: 'gandeste', t: 'Deci nu adun și numitorii? Nu ar ieși paisprezecimi?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Numitorul arată mărimea bucății, iar bucățile nu s-au schimbat. Când adunăm bucăți la fel de mari, le numărăm, deci adunăm doar numărătorii.' },
  { c: 'B', poza: 'arata', t: 'O fracție se poate desface în bucăți în mai multe feluri. Cinci șeptimi este o șeptime plus patru șeptimi. Este și două șeptimi plus trei șeptimi, sau patru șeptimi plus o șeptime.', s: { obiecte: DESFACERI, creta: [] } },
  { c: 'B', q: { text: '5/8 = 2/8 + ?', rostit: 'Cinci optimi este egal cu două optimi plus cât?', var: ['3/8', '7/8', '3/16'], corect: '3/8', bine: 'Bravo! Două optimi plus trei optimi fac cinci optimi, pentru că doi plus trei egal cinci.', rau: 'Ne mai trebuie trei bucăți de câte o optime, pentru că doi plus trei egal cinci. Răspunsul este trei optimi.' }, s: { obiecte: [ob('o8', 8, [B, B, R, R, R], 312, 150)], creta: ['5/8 = 2/8 + ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Putem și scădea bucăți. Ai șase optimi dintr-o ciocolată și îi dai fratelui două optimi. Șase minus doi egal patru, deci îți rămân patru optimi. Numitorul rămâne tot opt.', s: { obiecte: [{ k: 'cio', e: '🍫', m: 60, x: 70, y: 150 }, ob('o8', 8, [V, V, V, V, R, R], 330, 150)], creta: ['6/8 − 2/8 = 4/8'], cretaY: 250 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum calculezi tu, iar eu desenez. Trei zecimi plus patru zecimi. Cum faci?', s: { obiecte: [ob('z', 10, [B, B, B, R, R, R, R], 312, 150, 400)], creta: ['3/10 + 4/10 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Adun numărătorii: trei plus patru egal șapte. Numitorul rămâne zece. Rezultatul este șapte zecimi!', s: { creta: ['3/10 + 4/10 = 7/10'], cretaY: 250 } },
  { c: 'B', poza: 'bucuros', t: 'Corect! Facem și proba, prin scădere. Șapte zecimi minus patru zecimi trebuie să dea trei zecimi. Șapte minus patru egal trei, deci adunarea este bună.', s: { creta: ['3/10 + 4/10 = 7/10', 'Proba: 7/10 − 4/10 = 3/10'], cretaY: 240 } },
  { c: 'B', q: { text: '9/10 − 5/10 = ?', rostit: 'Nouă zecimi minus cinci zecimi. Cât fac?', var: ['4/10', '14/10', '5/10'], corect: '4/10', bine: 'Bravo! Nouă minus cinci egal patru, iar numitorul rămâne zece: patru zecimi.', rau: 'La scădere, scădem doar numărătorii: nouă minus cinci egal patru. Numitorul rămâne zece. Patru zecimi.' }, s: { obiecte: [ob('z', 10, de(B, 9), 312, 150, 400)], creta: ['9/10 − 5/10 = ?'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă adun trei fracții? O noime plus două noimi plus patru noimi?', s: { obiecte: [ob('n9', 9, [B, R, R, V, V, V, V], 312, 150, 360)], creta: ['1/9 + 2/9 + 4/9 = ?'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'La fel! Adunăm toți numărătorii: unu plus doi plus patru egal șapte. Rezultatul este șapte noimi, iar numitorul rămâne nouă.', s: { creta: ['1/9 + 2/9 + 4/9 = 7/9'], cretaY: 250 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: adunăm și numitorii. Paul a scris că două cincimi plus o cincime fac trei zecimi. Să vedem pe desen dacă are dreptate.', s: { obiecte: [ob('p5', 5, [B, B, R], 312, 130)], creta: ['Paul: 2/5 + 1/5 = 3/10'], cretaY: 250 } },
  { c: 'B', q: { text: 'Paul: 2/5 + 1/5 = 3/10. Are dreptate?', rostit: 'Paul a scris că două cincimi plus o cincime fac trei zecimi. Are dreptate?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Pe desen se văd trei bucăți de câte o cincime, adică trei cincimi. Numitorul rămâne cinci.', rau: 'Nu are dreptate. Bucățile sunt tot cincimi, deci rezultatul este trei cincimi. Numitorii nu se adună.' }, s: { creta: ['Paul: 2/5 + 1/5 = 3/10', 'corect: 2/5 + 1/5 = 3/5'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întregi diferiți. O cincime dintr-un pepene și o cincime dintr-o cireașă nu fac două cincimi din ceva. Adunăm bucăți din același întreg sau din întregi la fel de mari.', s: { obiecte: [{ k: 'pep', e: '🍉', m: 110, x: 190, y: 140 }, { k: 'cir', e: '🍒', m: 50, x: 440, y: 150 }, eticheta('l1', '1/5 din pepene', 190, 260, { bg: '#fecaca', m: 22 }), eticheta('l2', '1/5 din cireașă', 440, 260, { bg: '#fecaca', m: 22 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: bucăți de mărimi diferite. O doime și o treime nu au același numitor, deci nu le putem aduna doar numărând bucățile. Această socoteală o vei învăța mai târziu.', s: { obiecte: [ob('h2', 2, [B], 312, 110), ob('h3', 3, [R], 312, 190), eticheta('l1', 'bucăți diferite', 312, 280, { bg: '#fecaca', m: 22 })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum completăm întregul. O pizza are opt felii egale și am mâncat trei optimi. Toată pizza înseamnă opt optimi. Opt optimi minus trei optimi egal cinci optimi: atât a rămas.', s: { obiecte: [{ k: 'pz', e: '🍕', m: 70, x: 70, y: 150 }, ob('p8', 8, [GOL, GOL, GOL, V, V, V, V, V], 312, 150)], creta: ['8/8 − 3/8 = 5/8'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Și invers: trei optimi plus cinci optimi fac opt optimi, adică un întreg. Când numărătorul ajunge cât numitorul, am completat întregul.', s: { obiecte: [{ k: 'pz', e: '🍕', m: 70, x: 70, y: 150 }, ob('p8', 8, [R, R, R, V, V, V, V, V], 312, 150)], creta: ['3/8 + 5/8 = 8/8 = 1 întreg'] } },
  { c: 'B', q: { text: '2/5 + ? = 1 întreg', rostit: 'Două cincimi plus cât fac un întreg?', var: ['3/5', '5/5', '2/5'], corect: '3/5', bine: 'Perfect! Două cincimi plus trei cincimi fac cinci cincimi, adică un întreg.', rau: 'Un întreg are cinci cincimi. Avem două, deci mai trebuie trei cincimi.' }, s: { obiecte: [ob('c5', 5, [B, B], 312, 150)], creta: ['2/5 + ? = 5/5'] } },
  { c: 'B', q: { text: '🧃 Bei 2/6 din suc dimineața, 1/6 la prânz și 2/6 seara. Cât ai băut?', rostit: 'Dimineața bei două șesimi dintr-o sticlă de suc, la prânz o șesime, iar seara încă două șesimi. Ce parte din sticlă ai băut?', var: ['5/6', '5/18', '4/6'], corect: '5/6', bine: 'Corect! Doi plus unu plus doi egal cinci, deci ai băut cinci șesimi.', rau: 'Adunăm toți numărătorii: doi plus unu plus doi egal cinci. Numitorul rămâne șase: cinci șesimi.' }, s: { obiecte: SUC, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cât a rămas în sticlă? Toată sticla înseamnă șase șesimi. Șase șesimi minus cinci șesimi egal o șesime.', s: { creta: ['6/6 − 5/6 = 1/6'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Fracțiile apar și la ceas. Un sfert de oră are cincisprezece minute. Un sfert plus încă un sfert fac două sferturi, adică o jumătate de oră. Trei sferturi de oră înseamnă patruzeci și cinci de minute.', s: { obiecte: [{ k: 'ceas', e: '🕒', m: 90, x: 312, y: 80 }], creta: ['1/4 de oră = 15 minute', '1/4 + 1/4 = 2/4 de oră = 30 de minute', '3/4 de oră = 45 de minute'], cretaY: 190 } },
  { c: 'B', q: { text: 'Faci teme 2/4 de oră și citești 1/4 de oră. Câte minute în total?', rostit: 'Faci teme două sferturi de oră și apoi citești un sfert de oră. Câte minute ai lucrat în total?', var: [45, 30, 60], corect: 45, bine: 'Bravo! Două sferturi plus un sfert fac trei sferturi de oră, adică patruzeci și cinci de minute.', rau: 'Adunăm sferturile: două plus unu egal trei sferturi de oră. Trei ori cincisprezece minute fac patruzeci și cinci de minute.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! La același numitor adun sau scad doar numărătorii. Fac proba cu operația inversă. Și știu cât lipsește până la întreg.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim fracțiile din bucăți.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții din bucăți', randuri: ['Trei cincimi înseamnă trei bucăți de câte o cincime.', 'La același numitor, adunăm sau scădem doar numărătorii.', 'Numitorul rămâne la fel: bucățile nu își schimbă mărimea.', 'Proba adunării o facem prin scădere.', 'Când numărătorul ajunge cât numitorul, avem un întreg.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună sau scade doar numărătorii. Numitorul rămâne același, pentru că bucățile au aceeași mărime.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('1/3 + 1/3 = ?', 'O treime plus o treime. Cât fac?', '2/3', ['2/6', '1/3']),
    b('2/9 + 5/9 = ?', 'Două noimi plus cinci noimi. Cât fac?', '7/9', ['7/18', '3/9']),
    b('Câte bucăți de 1/7 fac 5/7?', 'Câte bucăți de câte o șeptime fac cinci șeptimi?', 5, [7, 12]),
    // mediu
    e('7/8 − 4/8 = ?', 'Șapte optimi minus patru optimi. Cât fac?', '3/8', ['11/8', '4/8']),
    e('4/5 = 1/5 + ?', 'Patru cincimi este egal cu o cincime plus cât?', '3/5', ['4/5', '3/10']),
    e('🍫 Ciocolata are 10 pătrățele. Mănânci 3/10, fratele 4/10. Ce parte rămâne?', 'O ciocolată are zece pătrățele egale. Tu mănânci trei zecimi, iar fratele tău patru zecimi. Ce parte a rămas?', '3/10', ['7/10', '1/10'], 'Află cât ați mâncat împreună, apoi scade din întreg, adică din zece zecimi.'),
    // de gândire
    e('2/9 + ? = 7/9 − 1/9', 'Două noimi plus cât este egal cu șapte noimi minus o noime?', '4/9', ['5/9', '6/9'], 'Calculează întâi partea din dreapta, apoi află cât lipsește.'),
    e('În câte feluri scriem 4/6 ca sumă de două fracții cu numitorul 6, fără 0?', 'În câte feluri putem scrie patru șesimi ca sumă de două fracții cu numitorul șase, fără zero și fără să conteze ordinea?', 2, [3, 4], 'Caută perechi de numărători care adunați dau patru.'),
  ];
}

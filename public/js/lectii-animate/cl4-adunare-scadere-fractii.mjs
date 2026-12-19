// Matematică, clasa a IV-a: Adunarea și scăderea fracțiilor cu același numitor: adunăm sau scădem numărătorii, numitorul rămâne;
// de ce nu adunăm numitorii; trei termeni; scăderea dintr-un întreg (1 = 5/5) și proba prin adunare; suma care trece de un întreg
// (fracție supraunitară, desenată pe două benzi); o problemă cu o carte citită pe bucăți. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-adunare-scadere-fractii', titlu: 'Adunarea și scăderea fracțiilor cu același numitor', icon: '🍫', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-adunare-scadere-fractii'] };
export const CAPITOLE = ['Pornim', 'Adunarea', 'Scăderea', 'Peste întreg', 'Regula'];

// o bandă cu `n` părți egale; `culori[i]` = culoarea părții i (lipsă = goală, X = parte luată, tăiată)
const GOL = '#78350f', X = 'X';
const banda = (n, culori, W) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 40">${Array.from({ length: n }, (_, i) => {
  const x = (i * W) / n + 1, w = W / n - 2, c = culori[i];
  const rect = `<rect x="${x}" y="2" width="${w}" height="36" rx="3" fill="${c === X ? '#fca5a5' : c || GOL}" stroke="#fef3c7" stroke-width="2"/>`;
  return c === X ? `${rect}<path d="M${x + 5},9 L${x + w - 5},31 M${x + w - 5},9 L${x + 5},31" stroke="#b91c1c" stroke-width="3"/>` : rect;
}).join('')}</svg>`)}`;
const B = '#60a5fa', R = '#f97316', V = '#22c55e';
const de = (c, cate) => Array(cate).fill(c);
const ob = (k, n, culori, x, y, W = 300, alt = {}) => ({ k, img: banda(n, culori, W), m: W, h: 40, x, y, ...alt });
const eticheta = (k, w, x, y, alt = {}) => ({ k, w, box: true, bg: '#fde68a', m: 24, x, y, ...alt });

const GRADINA = (cu18 = false) => [{ k: 'em', e: '🌱', m: 60, x: 70, y: 100 }, ob('b9', 9, [R, R, B, B, B, B], 340, 100, 360),
  ...(cu18 ? [ob('b18', 18, de(B, 6), 340, 170, 360, { tai: true }), eticheta('e18', 'greșit: 6/18', 340, 225, { bg: '#fecaca', m: 22 })]
    : [eticheta('er', 'roșii: 2/9', 250, 170, { bg: '#fed7aa' }), eticheta('ea', 'ardei: 4/9', 440, 170, { bg: '#bfdbfe' })])];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi adunăm și scădem fracții care au același numitor. Regula este scurtă, iar desenele ne arată de ce este adevărată.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa a treia am construit fracții din bucăți. Dar cum scad fracții? Și ce fac dacă trec de un întreg?' },
  { c: 'B', poza: 'arata', t: 'Întâi ne amintim. În fracția trei optimi, numitorul opt arată în câte părți egale am împărțit întregul. Numărătorul trei arată câte părți am luat. Același numitor înseamnă bucăți de aceeași mărime.', s: { obiecte: [ob('b8', 8, de(B, 3), 312, 90, 320), eticheta('f', '3/8', 312, 165, { m: 40 }), eticheta('nr', 'sus: numărătorul, 3 părți luate', 312, 245, { bg: '#fed7aa', m: 22 }), eticheta('nm', 'jos: numitorul, 8 părți egale', 312, 305, { bg: '#bfdbfe', m: 22 })], creta: [] } },
  { c: 'B', q: { text: 'Care pereche de fracții are același numitor?', rostit: null, var: ['2/9 și 5/9', '2/9 și 2/5', '5/9 și 9/5'], corect: '2/9 și 5/9', bine: 'Corect! Două noimi și cinci noimi au amândouă numitorul nouă: sunt bucăți de aceeași mărime.', rau: 'Numitorul este numărul de jos. Doar la două noimi și cinci noimi numitorul este același: nouă.' } },

  // Adunarea
  { cap: 1, c: 'B', poza: 'arata', t: 'Grădina bunicului are nouă straturi egale. Pe două noimi din grădină a plantat roșii, iar pe patru noimi ardei. Ce parte din grădină este plantată?', s: { obiecte: GRADINA(), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bucățile sunt la fel de mari, deci le numărăm. Adunăm numărătorii: doi plus patru egal șase. Numitorul rămâne nouă. Sunt plantate șase noimi din grădină.', s: { creta: ['2/9 + 4/9 = 6/9', 'numărătorii: 2 + 4 = 6', 'numitorul rămâne 9'], cretaY: 220 } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce nu adun și numitorii? Nouă plus nouă fac optsprezece.' },
  { c: 'B', poza: 'bucuros', t: 'Privește desenul. Șase optsprezecimi ar fi bucăți de două ori mai mici, deși noi doar am pus straturile împreună. Numitorul arată mărimea bucății, iar ea nu se schimbă. Deci numitorul rămâne același.', s: { obiecte: GRADINA(true), creta: ['2/9 + 4/9 = 6/9'], cretaY: 270 } },
  { c: 'B', q: { text: '3/10 + 5/10 = ?', rostit: 'Trei zecimi plus cinci zecimi. Cât fac?', var: ['8/10', '8/20', '2/10'], corect: '8/10', bine: 'Bravo! Trei plus cinci egal opt, iar numitorul rămâne zece: opt zecimi.', rau: 'Adunăm doar numărătorii: trei plus cinci egal opt. Numitorul rămâne zece. Rezultatul este opt zecimi.' }, s: { obiecte: [ob('b10', 10, [B, B, B, R, R, R, R, R], 312, 120, 400)], creta: ['3/10 + 5/10 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Putem aduna și trei fracții deodată. O șeptime plus două șeptimi plus trei șeptimi: unu plus doi plus trei egal șase. Rezultatul este șase șeptimi.', s: { obiecte: [ob('b7', 7, [B, R, R, V, V, V], 312, 120, 350)], creta: ['1/7 + 2/7 + 3/7 = 6/7'], cretaY: 220 } },

  // Scăderea
  { cap: 2, c: 'B', poza: 'arata', t: 'La scădere facem la fel: scădem numărătorii, iar numitorul rămâne. Ai șapte optimi dintr-o ciocolată și mănânci trei optimi. Șapte minus trei egal patru, deci îți rămân patru optimi.', s: { obiecte: [{ k: 'em', e: '🍫', m: 60, x: 70, y: 100 }, ob('b8', 8, [V, V, V, V, X, X, X], 340, 100, 360), eticheta('e1', 'ai: 7/8', 200, 170, { m: 22 }), eticheta('e2', 'mănânci: 3/8', 360, 170, { bg: '#fecaca', m: 22 }), eticheta('e3', 'rămân: 4/8', 520, 170, { bg: '#bbf7d0', m: 22 })], creta: ['7/8 − 3/8 = 4/8'], cretaY: 250 } },
  { c: 'B', q: { text: '9/10 − 6/10 = ?', rostit: 'Nouă zecimi minus șase zecimi. Cât fac?', var: ['3/10', '15/10', '6/10'], corect: '3/10', bine: 'Corect! Nouă minus șase egal trei. Numitorul rămâne zece: trei zecimi.', rau: 'La scădere, scădem doar numărătorii: nouă minus șase egal trei. Numitorul rămâne zece. Trei zecimi.' }, s: { obiecte: [ob('b10', 10, [V, V, V, X, X, X, X, X, X], 312, 120, 400)], creta: ['9/10 − 6/10 = ?'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Cum scădem dintr-un întreg? Întregul are tot atâtea părți cât arată numitorul, deci unu înseamnă cinci cincimi. Cinci cincimi minus două cincimi egal trei cincimi.', s: { obiecte: [eticheta('e1', '1 întreg = 5/5', 312, 60, { m: 26 }), ob('b5', 5, [V, V, V, X, X], 312, 130, 300)], creta: ['1 − 2/5 = 5/5 − 2/5 = 3/5'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Verificăm scăderea prin adunare: diferența plus ce am scăzut trebuie să dea ce aveam la început. Trei cincimi plus două cincimi fac cinci cincimi, adică un întreg. Este corect!', s: { creta: ['1 − 2/5 = 5/5 − 2/5 = 3/5', 'Proba: 3/5 + 2/5 = 5/5 = 1'], cretaY: 220 } },
  { c: 'B', q: { text: '1 − 3/8 = ?', rostit: 'Un întreg minus trei optimi. Cât fac?', var: ['5/8', '2/8', '3/8'], corect: '5/8', bine: 'Bravo! Un întreg înseamnă opt optimi. Opt minus trei egal cinci: cinci optimi.', rau: 'Scriem întregul ca opt optimi. Opt optimi minus trei optimi egal cinci optimi.' }, s: { obiecte: [eticheta('e1', '1 întreg = 8/8', 312, 60, { m: 26 }), ob('b8', 8, de(V, 8), 312, 130, 320)], creta: ['1 − 3/8 = ?'], cretaY: 220 } },

  // Peste întreg
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce se întâmplă când suma trece de un întreg? Cinci șesimi plus patru șesimi: cinci plus patru egal nouă. Obținem nouă șesimi.', s: { obiecte: [ob('b6a', 6, [B, B, B, B, B, R], 312, 80, 300), ob('b6b', 6, [R, R, R], 312, 140, 300), eticheta('e1', 'albastru: 5/6', 200, 205, { bg: '#bfdbfe', m: 22 }), eticheta('e2', 'portocaliu: 4/6', 430, 205, { bg: '#fed7aa', m: 22 })], creta: ['5/6 + 4/6 = 9/6'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Numărătorul nouă este mai mare decât numitorul șase, deci nouă șesimi este o fracție supraunitară. Pe desen se vede: o bandă întreagă, adică șase șesimi, și încă trei șesimi.', s: { obiecte: [ob('b6a', 6, [B, B, B, B, B, R], 312, 80, 300), ob('b6b', 6, [R, R, R], 312, 140, 300), eticheta('e1', '6/6 = 1', 545, 80, { m: 22 }), eticheta('e2', '3/6', 545, 140, { m: 22 })], creta: ['5/6 + 4/6 = 9/6', '9/6 = 6/6 + 3/6'], cretaY: 230 } },
  { c: 'B', q: { text: '4/5 + 3/5 = ?', rostit: 'Patru cincimi plus trei cincimi. Cât fac?', var: ['7/5', '7/10', '1/5'], corect: '7/5', bine: 'Perfect! Patru plus trei egal șapte: șapte cincimi. Este o fracție supraunitară, adică un întreg și încă două cincimi.', rau: 'Adunăm numărătorii: patru plus trei egal șapte. Numitorul rămâne cinci: șapte cincimi, mai mult decât un întreg.' }, s: { obiecte: [ob('b5a', 5, [B, B, B, B, R], 312, 80, 300), ob('b5b', 5, [R, R], 312, 140, 300)], creta: ['4/5 + 3/5 = ?'], cretaY: 230 } },
  { c: 'B', q: { text: '📖 Luni Ana citește 3/10 dintr-o carte, iar marți 4/10. Ce parte din carte mai are de citit?', rostit: 'Luni, Ana citește trei zecimi dintr-o carte, iar marți încă patru zecimi. Ce parte din carte mai are de citit?', var: ['3/10', '7/10', '1/10'], corect: '3/10', bine: 'Bravo! În două zile a citit șapte zecimi. Toată cartea înseamnă zece zecimi, deci mai are trei zecimi.', rau: 'Întâi adunăm: trei zecimi plus patru zecimi egal șapte zecimi. Apoi scădem din întreg: zece zecimi minus șapte zecimi egal trei zecimi.' }, s: { obiecte: [{ k: 'em', e: '📖', m: 60, x: 70, y: 110 }, ob('b10', 10, [B, B, B, R, R, R, R], 350, 110, 400)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Adun sau scad numărătorii, iar numitorul rămâne. Întregul îl scriu ca fracție cu același numitor. Și suma poate trece de un întreg.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum adunăm și scădem fracțiile cu același numitor.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fracții cu același numitor', randuri: ['Adunăm sau scădem doar numărătorii.', 'Numitorul rămâne același.', 'Un întreg are tot atâtea părți cât arată numitorul.', 'Scăderea o verificăm prin adunare.', 'Suma poate trece de un întreg: fracție supraunitară.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Adună sau scade doar numărătorii. Numitorul rămâne același.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('2/7 + 4/7 = ?', 'Două șeptimi plus patru șeptimi. Cât fac?', '6/7', ['6/14', '2/7']),
    e('8/9 − 5/9 = ?', 'Opt noimi minus cinci noimi. Cât fac?', '3/9', ['13/9', '3/18']),
    e('1 − 4/10 = ?', 'Un întreg minus patru zecimi. Cât fac?', '6/10', ['4/10', '5/10'], 'Scrie întregul ca zece zecimi, apoi scade numărătorii.'),
    e('3/8 + 2/8 + 1/8 = ?', 'Trei optimi plus două optimi plus o optime. Cât fac?', '6/8', ['6/24', '5/8']),
    e('3/4 + 3/4 = ?', 'Trei pătrimi plus trei pătrimi. Cât fac?', '6/4', ['6/8', '3/4'], 'Adună numărătorii. Suma poate trece de un întreg.'),
    e('🍕 O pizza are 8 felii egale. Tu mănânci 3/8, sora ta 2/8. Ce parte a rămas?', 'O pizza are opt felii egale. Tu mănânci trei optimi, iar sora ta două optimi. Ce parte din pizza a rămas?', '3/8', ['5/8', '1/8'], 'Află cât ați mâncat împreună, apoi scade din întreg, adică din opt optimi.'),
  ];
}

// Arte vizuale și abilități practice, clasa a III-a: transparență și opacitate. Acuarela (transparentă,
// albul e hârtia, suprapuneri), guașa (opacă, mată, acoperă) și tempera (opacă, cremoasă; tempera cu ou). Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-transparenta', titlu: 'Transparență și opacitate: acuarelă, guașă, tempera', icon: '💧', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-transparenta-opacitate'] };
export const CAPITOLE = ['Pornim', 'Acuarela', 'Guașa', 'Tempera', 'Regula'];

const pata = (k, w, bg, x, y, c = '#ffffff', m = 24) => ({ k, w, box: true, bg, c, m, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi deschidem trei cutii de culori: acuarela, guașa și tempera. Aflăm care culori lasă să se vadă prin ele și care acoperă tot.' },
  { c: 'C', poza: 'gandeste', t: 'Să se vadă prin culoare? Ca printr-o fereastră?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! O culoare transparentă e ca o sticlă colorată: vezi prin ea ce e dedesubt. O culoare opacă e ca un zid: acoperă tot.', s: { obiecte: rand([['fereastra', '🪟', 'transparent'], ['zid', '🧱', 'opac']], 150, { m: 110 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Acuarela este o culoare transparentă. O diluăm cu multă apă, iar lumina trece prin ea și se întoarce din hârtia albă. De aceea acuarela pare luminoasă.', s: { obiecte: rand([['acuarela', '🎨', 'acuarelă'], ['apa', '💧', 'multă apă'], ['hartie', '📄', 'hârtie groasă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La acuarelă, albul este chiar hârtia. Locurile care trebuie să rămână albe, ca spuma valurilor sau zăpada, nu le pictăm deloc. Lucrăm de la deschis spre închis.' },
  { c: 'B', poza: 'arata', t: 'Pictăm o pată galbenă și o lăsăm să se usuce. Trecem peste ea cu albastru transparent. Unde se suprapun, apare verde. Prin stratul de sus se vede cel de jos!', s: { obiecte: [pata('g', 'galben', '#facc15', 150, 160, '#1f2937'), pata('v', 'verde', '#16a34a', 312, 160), pata('a', 'albastru', '#60a5fa', 474, 160, '#1f2937'), { k: 'sup', w: 'suprapunere', m: 22, x: 312, y: 240 }] } },
  { c: 'B', q: { text: 'Care dintre aceste culori este transparentă?', var: ['acuarela', 'guașa'], corect: 'acuarela', bine: 'Corect! Acuarela lasă să se vadă hârtia și culorile de dedesubt.', rau: 'Acuarela este transparentă. Guașa este opacă și acoperă.' } },
  { c: 'B', q: { text: 'La acuarelă, cum obținem albul?', var: ['lăsăm hârtia albă', 'punem mult negru', 'răzuim foaia'], corect: 'lăsăm hârtia albă', bine: 'Bravo! La acuarelă, albul îl dă hârtia nepictată.', rau: 'La acuarelă nu pictăm albul: lăsăm hârtia albă acolo unde avem nevoie de el.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Guașa este o culoare opacă, mai groasă, cu o pastă albă în ea. Acoperă bine ce este dedesubt, așa că putem picta o culoare deschisă peste una închisă.', s: { obiecte: [pata('cer', '\u00a0'.repeat(12), '#1e3a8a', 312, 160, '#ffffff', 70), { k: 'stea1', e: '⭐', x: 240, y: 140, m: 50 }, { k: 'stea2', e: '⭐', x: 380, y: 180, m: 50 }] } },
  { c: 'B', poza: 'arata', t: 'Cu guașa putem repara o greșeală: așteptăm să se usuce și pictăm peste ea. După uscare, guașa devine mată, adică fără luciu.' },
  { c: 'C', poza: 'bucuros', t: 'Am pictat cu guașă stele galbene pe un cer albastru închis și se văd foarte bine!' },
  { c: 'B', q: { text: 'Pictăm stele galbene peste un cer albastru închis, deja uscat. Ce culori folosim?', var: ['guașă', 'acuarelă'], corect: 'guașă', bine: 'Corect! Guașa opacă acoperă albastrul, iar stelele rămân galbene.', rau: 'Acuarela galbenă s-ar amesteca vizual cu albastrul de dedesubt. Guașa opacă acoperă și stelele rămân galbene.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Tempera este tot o culoare opacă, cremoasă, în tuburi sau în borcănașe. Se întinde ușor, acoperă bine și e potrivită pentru afișe, măști și decoruri.', s: { obiecte: rand([['afis', '🪧', 'afișe'], ['masca', '🎭', 'măști'], ['decor', '🏰', 'decoruri']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Demult, meșterii își făceau singuri tempera, amestecând pulberi colorate cu gălbenuș de ou. Cu ea au pictat icoane vechi, care își păstrează culorile de sute de ani.', s: { obiecte: rand([['ou', '🥚', 'gălbenuș'], ['pulbere', '🟤', 'pulbere colorată']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Oricare ar fi culorile: purtăm un șorț, ținem un pahar cu apă curată, spălăm pensula între culori și nu ducem pensula la gură.' },
  { c: 'B', q: { text: 'Ce culoare acoperă bine, ca un zid?', var: ['tempera', 'acuarela', 'apa colorată'], corect: 'tempera', bine: 'Bravo! Tempera este opacă, la fel ca guașa.', rau: 'Tempera și guașa sunt opace și acoperă. Acuarela e transparentă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: acuarela lasă lumina să treacă, iar guașa și tempera acoperă ce e dedesubt.', s: { obiecte: [], card: { titlu: '⭐ Transparent și opac', randuri: ['Transparent: se vede prin culoare ce e dedesubt', 'Acuarela: transparentă, albul e hârtia', 'Guașa: opacă, mată, acoperă și repară', 'Tempera: opacă, cremoasă, pentru afișe și decoruri'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Acuarela e transparentă: se diluează cu apă, iar albul e hârtia. Guașa și tempera sunt opace: acoperă ce e dedesubt.' });
  return [
    e('O culoare prin care se vede ce e dedesubt este...', null, 'transparentă', ['opacă', 'mată']),
    e('Acuarela o diluăm cu...', null, 'multă apă', ['lipici', 'nisip']),
    e('Guașa este o culoare...', null, 'opacă', ['transparentă']),
    e('La acuarelă, locurile albe le obținem...', null, 'lăsând hârtia albă', ['cu mult negru', 'cu pixul']),
    e('Galben transparent sub albastru transparent dă...', null, 'verde', ['roșu', 'alb']),
    e('Icoanele vechi erau pictate cu tempera făcută cu...', null, 'gălbenuș de ou', ['sare', 'zăpadă']),
  ];
}

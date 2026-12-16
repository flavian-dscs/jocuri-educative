// Comunicare în limba română, clasa pregătitoare: Silabele (batem din palme). Profesor: Bipo.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-silabe', titlu: 'Silabele: batem din palme', icon: '👏', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-silabe'] };
export const CAPITOLE = ['Pornim', 'Silabele', 'Încearcă tu', 'Regula'];

// desenul cuvântului, silabele pe cartonașe și câte o palmă pentru fiecare silabă
const cuvant = (k, e, silabe, { arata = true, palme = arata } = {}) => [
  { k, e, x: 312, y: 105, m: 110 },
  ...(arata ? randCuv(silabe.map((s, i) => [`${k}s${i}`, s]), 235) : []),
  ...(palme ? silabe.map((_, i) => ({ k: `${k}p${i}`, e: '👏', x: Math.round((624 * (i + 1)) / (silabe.length + 1)), y: 330, m: 44 })) : []),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi spunem cuvintele pe bucățele, bătând din palme.' },
  { c: 'C', poza: 'gandeste', t: 'Bătând din palme? Ca la un cântec?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Ascultă cuvântul mama. Ma, ma. Am bătut de două ori din palme.', s: { obiecte: cuvant('mama', '👩', ['MA', 'MA']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare bucățică se numește silabă. Cuvântul mama are două silabe.' },
  { c: 'B', poza: 'arata', t: 'Acum cuvântul pisică: pi, si, că. Trei bătăi din palme, trei silabe.', s: { obiecte: cuvant('pisica', '🐱', ['PI', 'SI', 'CĂ']) } },
  { c: 'B', q: { text: 'Câte silabe are cuvântul „urs”?', rostit: 'Bateți din palme și numărați: urs. Câte silabe are?', var: [1, 2, 3], corect: 1, bine: 'Corect! Urs are o singură silabă: o singură bătaie din palme.', rau: 'Urs se spune dintr-o suflare, cu o singură bătaie: o silabă.' }, s: { obiecte: cuvant('urs', '🐻', ['URS'], { arata: false }) } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar un cuvânt lung are multe silabe?' },
  { c: 'B', poza: 'arata', t: 'Da! Ciocolată: cio, co, la, tă. Patru silabe!', s: { obiecte: cuvant('cioco', '🍫', ['CIO', 'CO', 'LA', 'TĂ']) } },
  { c: 'B', q: { text: 'Câte silabe are cuvântul „minge”?', rostit: 'Bateți din palme și numărați: minge.', var: [1, 2, 3], corect: 2, bine: 'Bravo! Min, ge: două silabe.', rau: 'Spunem rar: min, ge. Două bătăi, două silabe.' }, s: { obiecte: cuvant('minge', '⚽', ['MIN', 'GE'], { arata: false }) } },
  { c: 'B', q: { text: 'Câte silabe are cuvântul „broscuță”?', rostit: 'Bateți din palme și numărați: broscuță.', var: [2, 3, 4], corect: 3, bine: 'Perfect! Bros, cu, ță: trei silabe.', rau: 'Spunem rar: bros, cu, ță. Trei bătăi, trei silabe.' }, s: { obiecte: cuvant('brosc', '🐸', ['BROS', 'CU', 'ȚĂ'], { arata: false }) } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu! Câte bătăi din palme, atâtea silabe!', s: { obiecte: cuvant('brosc', '🐸', ['BROS', 'CU', 'ȚĂ']) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Exact! Ține minte cum aflăm silabele unui cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Silabele', randuri: ['Spunem cuvântul rar, pe bucățele.', 'Batem din palme la fiecare bucățică.', 'Câte bătăi, atâtea silabe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect, alte) => ({ q: `Câte silabe? ${emoji} ${cuv}`, rostit: `Câte silabe are cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și bate din palme la fiecare bucățică.' });
  return [
    e('🍎', 'măr', 1, [2, 3]),
    e('🏠', 'casă', 2, [1, 3]),
    e('🦋', 'fluture', 3, [2, 4]),
    e('🐘', 'elefant', 3, [2, 4]),
    e('☀️', 'soare', 2, [1, 3]),
    e('🌙', 'lună', 2, [1, 3]),
    e('🚲', 'bicicletă', 4, [3, 5]),
  ];
}

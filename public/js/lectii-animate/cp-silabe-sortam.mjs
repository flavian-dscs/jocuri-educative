// Comunicare în limba română, clasa pregătitoare: Cuvinte cu una, două sau trei silabe; sortăm jetoanele. Profesor: Bipo.
import { randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-silabe-sortam', titlu: 'Cuvinte cu una, două sau trei silabe', icon: '👏', clasa: 0, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['0-romana-una-doua-trei-silabe'] };
export const CAPITOLE = ['Pornim', 'Numărăm silabele', 'Sortăm', 'Regula'];

// desenul, silabele scrise și câte o palmă pentru fiecare silabă
const cuvant = (k, e, silabe) => [
  { k, e, x: 312, y: 100, m: 110 },
  ...randCuv(silabe.map((s, i) => [`${k}s${i}`, s]), 225),
  ...silabe.map((_, i) => ({ k: `${k}p${i}`, e: '👏', x: Math.round((624 * (i + 1)) / (silabe.length + 1)), y: 325, m: 44 })),
];
// trei cutii: 1, 2, 3 silabe; în fiecare, desenele puse până acum
const CUTII = [['c1', '1 👏'], ['c2', '2 👏👏'], ['c3', '3 👏👏👏']];
const cutii = (puse = [[], [], []]) => [
  ...CUTII.map(([k, w], i) => ({ k, w, box: true, m: 26, x: 110 + i * 202, y: 60, bg: '#e0f2fe' })),
  ...puse.flatMap((lista, i) => lista.map((e, j) => ({ k: `p${i}${j}`, e, x: 110 + i * 202, y: 150 + j * 80, m: 64 }))),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să bați din palme silabele. Azi le numărăm și sortăm cuvintele.' },
  { c: 'C', poza: 'bucuros', t: 'Câte bătăi din palme, atâtea silabe!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ascultă: pom. O singură bătaie. Pom are o silabă.', s: { obiecte: cuvant('pom', '🌳', ['POM']) } },
  { c: 'B', poza: 'arata', t: 'Acum: ca, să. Două bătăi. Casă are două silabe.', s: { obiecte: cuvant('casa', '🏠', ['CA', 'SĂ']) } },
  { c: 'B', poza: 'arata', t: 'Și: pi, si, că. Trei bătăi. Pisică are trei silabe.', s: { obiecte: cuvant('pis', '🐱', ['PI', 'SI', 'CĂ']) } },
  { c: 'B', q: { text: 'Câte silabe are cuvântul „lună”?', rostit: 'Bate din palme: lu, nă. Câte silabe are cuvântul lună?', var: [1, 2, 3], corect: 2, bine: 'Bravo! Lu, nă: două silabe.', rau: 'Lu, nă: două bătăi din palme, deci două silabe.' }, s: { obiecte: [{ k: 'luna', e: '🌙', x: 312, y: 140, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum sortăm cartonașele în trei cutii: cuvinte cu o silabă, cu două și cu trei silabe.', s: { obiecte: cutii() } },
  { c: 'B', poza: 'arata', t: 'Cal: o bătaie, merge în prima cutie. Ra, ță: două bătăi, în a doua. Ba, na, nă: trei bătăi, în a treia.', s: { obiecte: cutii([['🐴'], ['🦆'], ['🍌']]) } },
  { c: 'B', q: { text: 'În ce cutie punem cuvântul „păpușă”?', rostit: 'Bate din palme: pă, pu, șă. În ce cutie punem cuvântul păpușă?', var: ['1 silabă', '2 silabe', '3 silabe'], corect: '3 silabe', bine: 'Corect! Pă, pu, șă: trei silabe.', rau: 'Pă, pu, șă: trei bătăi, deci trei silabe.' }, s: { obiecte: [...cutii([['🐴'], ['🦆'], ['🍌']]), { k: 'pap', e: '🪆', x: 560, y: 330, m: 60 }] } },
  { c: 'B', q: { text: 'Care cuvânt are o singură silabă?', rostit: 'Care cuvânt are o singură silabă: urs, rață sau banană?', var: ['🐻', '🦆', '🍌'], corect: '🐻', bine: 'Perfect! Urs: o singură bătaie din palme.', rau: 'Urs are o singură silabă. Rață are două, banană are trei.' }, s: { obiecte: cutii([['🐴'], ['🦆'], ['🍌', '🪆']]) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: câte bătăi din palme, atâtea silabe.', s: { obiecte: [], card: { titlu: '⭐ Câte silabe?', randuri: ['O bătaie: pom, cal, urs', 'Două bătăi: ca-să, lu-nă, ra-ță', 'Trei bătăi: pi-si-că, ba-na-nă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, rostit, corect) => ({ q: `Câte silabe? ${emoji} ${cuv}`, rostit: `Câte silabe are cuvântul ${rostit}?`, var: [1, 2, 3], corect, ajutor: 'Bate din palme pentru fiecare bucată din cuvânt.' });
  return [
    e('🐴', 'cal', 'cal', 1),
    e('🦆', 'rață', 'rață', 2),
    e('🍌', 'banană', 'banană', 3),
    e('🍐', 'pară', 'pară', 2),
    e('👃', 'nas', 'nas', 1),
    e('🐫', 'cămilă', 'cămilă', 3),
  ];
}

// Comunicare în limba română, clasa a II-a: Despărțirea cuvintelor în silabe. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-despartire-silabe', titlu: 'Despărțim cuvintele în silabe', icon: '✂️', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: '2-romana-despartire-silabe', joc: '/games/academia-cuvintelor/', programa: ['2-romana-despartirea-capat-de-rand'] };
export const CAPITOLE = ['Pornim', 'Regulile', 'Încearcă tu', 'Regula'];

// silabele pe cartonașe, cu cratime între ele; vocalele (inima silabei) colorate
const silabe = (k, e, lista, y = 250) => {
  const items = lista.flatMap((s, i) => (i ? ['-', s] : [s]));
  const l = items.map((w) => (w === '-' ? 24 : w.length * 20 + 30)), tot = l.reduce((a, b) => a + b, 0) + 8 * (items.length - 1);
  let x = 312 - tot / 2;
  return [{ k, e, x: 312, y: 105, m: 110 }, ...items.map((w, i) => { const o = w === '-' ? { k: `${k}d${i}`, w: '-', m: 40, c: '#fff', x: Math.round(x + l[i] / 2), y } : { k: `${k}s${i}`, w, box: true, m: 34, x: Math.round(x + l[i] / 2), y }; x += l[i] + 8; return o; })];
};

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când un cuvânt nu încape la capătul rândului, îl despărțim în silabe. Azi învățăm cum.' },
  { c: 'C', poza: 'gandeste', t: 'Știu silabele de anul trecut: batem din palme!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Iar când scriem, punem între silabe o liniuță mică, numită cratimă.', s: { obiecte: silabe('mama', '👩', ['ma', 'ma']) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima regulă: fiecare silabă are o vocală, care este inima ei. Fără vocală nu există silabă.', s: { obiecte: silabe('cas', '🏠', ['ca', 'să']) } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: când între două vocale e o singură consoană, ea trece la silaba următoare. Ca, să. Pe, ne. Lu, pu.', s: { obiecte: silabe('pene', '🪶', ['pe', 'ne']) } },
  { c: 'B', poza: 'arata', t: 'A treia regulă: când între vocale sunt două consoane, prima rămâne, a doua pleacă. Măr, gea. Car, te.', s: { obiecte: silabe('carte', '📕', ['car', 'te']) } },
  { c: 'B', q: { text: 'Cum despărțim „pisică”?', rostit: 'Cum despărțim în silabe cuvântul pisică?', var: ['pi-si-că', 'pis-i-că', 'pi-sic-ă'], corect: 'pi-si-că', bine: 'Bravo! Pi, si, că: trei silabe.', rau: 'Batem din palme: pi, si, că. Pi-si-că.' }, s: { obiecte: [{ k: 'p', e: '🐱', x: 312, y: 130, m: 130 }] } },
  { cap: 2, c: 'B', q: { text: 'Cum despărțim „pădure”?', rostit: 'Cum despărțim în silabe cuvântul pădure?', var: ['păd-u-re', 'pă-du-re', 'pă-dur-e'], corect: 'pă-du-re', bine: 'Corect! Pă, du, re.', rau: 'O singură consoană între vocale trece mai departe: pă-du-re.' }, s: { obiecte: [{ k: 'pd', e: '🌲', x: 312, y: 130, m: 130 }] } },
  { c: 'B', q: { text: 'Cum despărțim „pantof”?', rostit: 'Cum despărțim în silabe cuvântul pantof?', var: ['pa-ntof', 'pan-tof', 'pant-of'], corect: 'pan-tof', bine: 'Perfect! Pan, tof. Două consoane între vocale se despart.', rau: 'Între vocale sunt două consoane: prima rămâne, a doua pleacă. Pan-tof.' }, s: { obiecte: [{ k: 'pt', e: '👞', x: 312, y: 130, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Fluture: flu, tu, re! Trei silabe!', s: { obiecte: silabe('flu', '🦋', ['flu', 'tu', 're']) } },
  { c: 'B', poza: 'arata', t: 'Atenție: o literă singură nu rămâne niciodată la capăt de rând. Nu scriem a, apoi pa, ci apa întreg.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte regulile despărțirii în silabe.', s: { obiecte: [], card: { titlu: '⭐ Despărțirea în silabe', randuri: ['Fiecare silabă are o vocală.', 'O consoană între vocale trece mai departe: ca-să.', 'Două consoane se despart: car-te. Punem cratimă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (emoji, cuv, corect, alte) => ({ q: `Cum despărțim? ${emoji} ${cuv}`, rostit: `Cum despărțim în silabe cuvântul ${cuv}?`, var: [corect, ...alte], corect, ajutor: 'Bate din palme. O consoană între vocale trece mai departe; două se despart.' });
  return [
    e('🍋', 'lămâie', 'lă-mâ-ie', ['lăm-âi-e', 'lă-mâie']),
    e('🐸', 'broască', 'broas-că', ['bro-as-că', 'broa-scă']),
    e('🎒', 'ghiozdan', 'ghioz-dan', ['ghi-oz-dan', 'ghio-zdan']),
    e('🌼', 'floare', 'floa-re', ['flo-a-re', 'floar-e']),
    e('🐭', 'șoricel', 'șo-ri-cel', ['șor-i-cel', 'șo-ric-el']),
    e('🍉', 'pepene', 'pe-pe-ne', ['pep-en-e', 'pe-pen-e']),
  ];
}

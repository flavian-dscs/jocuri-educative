// Comunicare în limba română, clasa a II-a (Vocale și consoane): Vocalele. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-vocale', titlu: 'Vocalele: sunetele care cântă', icon: '🎶', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-vocale-consoane'] };
export const CAPITOLE = ['Pornim', 'Vocalele', 'Încearcă tu', 'Regula'];

const VOC = ['a', 'ă', 'â', 'e', 'i', 'î', 'o', 'u'];
const vocale = (lumina = []) => VOC.map((v, i) => ({ k: `v${i}`, w: v, box: true, bg: '#fde68a', m: 40, x: 60 + i * 72, y: 80, lumina: lumina.includes(v) }));
const cuvant = (k, e, w, vocaleIn) => [
  { k, e, x: 312, y: 200, m: 100 },
  ...[...w].map((l, i, a) => ({ k: `${k}${i}`, w: l, box: true, bg: vocaleIn.includes(i) ? '#fde68a' : '#fff', m: 34, x: Math.round(312 + (i - (a.length - 1) / 2) * 56), y: 320 })),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem niște sunete speciale: vocalele.' },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt speciale?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că le putem cânta cât vrem, fără să ne încurce buzele sau limba. Ascultă: aaa, ooo, uuu!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Limba română are opt litere-vocale: a, ă, â, e, i, î, o și u. Le-am scris pe cartonașe galbene.', s: { obiecte: vocale() } },
  { c: 'B', poza: 'arata', t: 'Litera î din început de cuvânt și litera â din mijloc se citesc la fel, ca în cuvintele înger și pâine.', s: { obiecte: vocale(['â', 'î']) } },
  { c: 'B', poza: 'arata', t: 'Uite cuvântul oaie. Vocalele din el sunt o, a, i, e. Le colorăm cu galben.', s: { obiecte: [...vocale(), ...cuvant('oaie', '🐑', 'oaie', [0, 1, 2, 3])] } },
  { c: 'C', poza: 'bucuros', t: 'Oaie are numai vocale! Ce cuvânt cântăreț!' },
  { c: 'B', q: { text: 'Cu ce vocală începe „albină”?', rostit: 'Cu ce vocală începe cuvântul albină?', var: ['a', 'o', 'u'], corect: 'a', bine: 'Bravo! Albină începe cu vocala a.', rau: 'Ascultă: aaalbină. Începe cu a.' }, s: { obiecte: [...vocale(), { k: 'alb', e: '🐝', x: 312, y: 230, m: 120 }] } },
  { cap: 2, c: 'B', q: { text: 'Cu ce vocală începe „urs”?', rostit: 'Cu ce vocală începe cuvântul urs?', var: ['o', 'u', 'i'], corect: 'u', bine: 'Corect! Urs începe cu vocala u.', rau: 'Ascultă: uuurs. Începe cu u.' }, s: { obiecte: [...vocale(), { k: 'urs', e: '🐻', x: 312, y: 230, m: 120 }] } },
  { c: 'B', q: { text: 'Cu ce vocală începe „înger”?', rostit: 'Cu ce vocală începe cuvântul înger?', var: ['î', 'i', 'e'], corect: 'î', bine: 'Perfect! Înger începe cu î.', rau: 'La început de cuvânt scriem î, ca în înger.' }, s: { obiecte: [...vocale(), { k: 'ing', e: '👼', x: 312, y: 230, m: 120 }] } },
  { c: 'B', q: { text: 'Câte vocale are „casă”?', rostit: 'Câte vocale are cuvântul casă?', var: [1, 2, 3], corect: 2, bine: 'Bravo! Casă are două vocale: a și ă.', rau: 'În casă găsim a și ă: două vocale.' }, s: { obiecte: [...vocale(), ...cuvant('casa', '🏠', 'casă', [])] } },
  { c: 'B', poza: 'arata', t: 'Uite-le colorate: a și ă.', s: { obiecte: [...vocale(['a', 'ă']), ...cuvant('casa', '🏠', 'casă', [1, 3])] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte vocalele: sunetele pe care le putem cânta.', s: { obiecte: [], card: { titlu: '⭐ Vocalele', randuri: ['a, ă, â, e, i, î, o, u.', 'Le putem cânta lung: aaa, ooo.', 'Fiecare silabă are cel puțin o vocală.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Vocalele sunt: a, ă, â, e, i, î, o, u.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cu ce vocală începe? 🥚 ou', 'Cu ce vocală începe cuvântul ou?', 'o', ['u', 'a']),
    e('Cu ce vocală începe? 🐘 elefant', 'Cu ce vocală începe cuvântul elefant?', 'e', ['i', 'a']),
    e('Care este vocală?', 'Care dintre aceste litere este o vocală?', 'i', ['m', 's']),
    e('Câte vocale are? 🍎 măr', 'Câte vocale are cuvântul măr?', 1, [2, 3]),
    e('Câte vocale are? 🐱 pisică', 'Câte vocale are cuvântul pisică?', 3, [2, 4]),
    e('Cu ce vocală începe? 🏝️ insulă', 'Cu ce vocală începe cuvântul insulă?', 'i', ['î', 'u']),
  ];
}

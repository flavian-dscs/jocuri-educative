// Comunicare în limba română, clasa I (abecedarul): Literele Ș ș, Î î și Â â – Ș cu virgulă dedesubt;
// Î la începutul și la sfârșitul cuvântului, Â în interior; silabe, cuvinte și propoziții doar cu literele învățate. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-s-i-a', titlu: 'Literele Ș ș, Î î și Â â', icon: '🐭', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-s-virgula-i-circumflex'] };
export const CAPITOLE = ['Pornim', 'Litera Ș', 'Î și Â', 'Citim', 'Regula'];

// litera sus, trei desene și, sub fiecare, unde se aude sunetul în cuvânt
const unde = (lit, lista) => [
  ...tiparSiMana('L', lit, 312, 48, 56, { etichete: false, dx: 80 }),
  ...lista.flatMap(([k, e, l, loc], i) => {
    const x = [140, 312, 484][i];
    return [{ k, e, l, x, y: 165, m: 76 }, { k: `${k}u`, w: loc, box: true, m: 20, bg: '#fde68a', x, y: 305 }];
  }),
];
const poza = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];
// un desen și cuvântul cu o literă lipsă
const lipsa = (e, w) => [{ k: 'd', e, x: 312, y: 110, m: 110 }, { k: 'dw', w, box: true, m: 40, x: 312, y: 265 }];
// de citit (doar cu literele învățate): rânduri de silabe, cuvinte, un cartonaș, propoziții
const silabe = (randuri) => randuri.flatMap((r, j) => randCuv(r.map((w, i) => [`rs${j}${i}`, w]), 90 + j * 110, { m: 34, ...(j % 2 ? { bg: '#fde68a' } : {}) }));
const cuvinte = (l) => [...randCuv(l.slice(0, 3).map((w, i) => [`rc${i}`, w]), 120, { m: 32 }), ...randCuv(l.slice(3).map((w, i) => [`rc${i + 3}`, w]), 260, { m: 32, bg: '#fde68a' })];
const carton = (w) => [{ k: 'rq', w, box: true, m: 64, x: 312, y: 170 }];
const propozitii = (e, l) => [{ k: 'pe', e, x: 312, y: 80, m: 90 }, ...coloanaCuv(l.map((w, i) => [`rp${i}`, w]), 210, { m: 30 }, 80)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm trei litere: Ș, Î și Â. Toate trei au ceva în plus: o codiță sau o căciulă.' },
  { c: 'C', poza: 'gandeste', t: 'Ș seamănă cu S, nu?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Ș este S cu o codiță mică dedesubt, ca o virgulă. Ș mare și ș mic. Litera Ș se citește cu sunetul ș.', s: { obiecte: [...tiparPesteMana('L0', 'S s', 180, 90, 100, { dy: 150, c: '#e5e7eb' }), ...tiparPesteMana('L', 'Ș ș', 444, 90, 110, { dy: 150, tipar: { lumina: true } })] } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul ș. În șarpe e la început. În mașină e în mijloc. În cocoș e la sfârșit.', s: { obiecte: unde('Ș ș', [['p1', '🐍', 'șarpe', 'la început'], ['p2', '🚗', 'mașină', 'în mijloc'], ['p3', '🐓', 'cocoș', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🧦 Cu ce literă începe cuvântul „șosete”?', rostit: 'Cu ce literă începe cuvântul șosete?', var: ['Ș', 'S', 'T'], corect: 'Ș', bine: 'Bravo! Șosete începe cu Ș, cu codiță.', rau: 'Se aude ș, nu s. Șosete începe cu Ș, cu codiță.' }, s: { obiecte: poza('🧦', 'șosete') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum Î și Â. Amândouă au o căciulă ascuțită și se citesc la fel, cu sunetul î.', s: { obiecte: [...tiparPesteMana('L', 'Î î', 200, 90, 105, { dy: 150 }), ...tiparPesteMana('L2', 'Â â', 424, 90, 105, { dy: 150 })] } },
  { c: 'B', poza: 'arata', t: 'Pe Î îl scriem la începutul cuvântului, ca în înghețată, și la sfârșit, ca în a coborî.', s: { obiecte: [...tiparSiMana('L', 'Î î', 312, 48, 56, { etichete: false, dx: 80 }), { k: 'p1', e: '🍦', l: 'înghețată', x: 200, y: 165, m: 76 }, { k: 'p1u', w: 'la început', box: true, m: 20, bg: '#fde68a', x: 200, y: 305 }, { k: 'p2', e: '⬇️', l: 'a coborî', x: 424, y: 165, m: 76 }, { k: 'p2u', w: 'la sfârșit', box: true, m: 20, bg: '#fde68a', x: 424, y: 305 }] } },
  { c: 'B', poza: 'arata', t: 'Pe Â îl scriem în mijlocul cuvântului: pâine, câine, mână.', s: { obiecte: unde('Â â', [['p1', '🍞', 'pâine', 'în mijloc'], ['p2', '🐕', 'câine', 'în mijloc'], ['p3', '✋', 'mână', 'în mijloc']]) } },
  { c: 'B', q: { text: '🍦 Ce literă lipsește: _nghețată', rostit: 'Ce literă lipsește la începutul cuvântului înghețată?', var: ['î', 'â', 'a'], corect: 'î', bine: 'Corect! La începutul cuvântului scriem î.', rau: 'La începutul cuvântului scriem î, nu â: înghețată.' }, s: { obiecte: lipsa('🍦', '_nghețată') } },
  { c: 'B', q: { text: '🐕 Ce literă lipsește: c_ine', rostit: 'Ce literă lipsește din mijlocul cuvântului câine?', var: ['â', 'î', 'ă'], corect: 'â', bine: 'Bravo! În mijlocul cuvântului scriem â: câine.', rau: 'În mijlocul cuvântului scriem â: câine.' }, s: { obiecte: lipsa('🐕', 'c_ine') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe: șa, șe, și, șo, șu. Apoi în, îm și mâ, pâ, câ.', s: { obiecte: silabe([['șa', 'șe', 'și', 'șo', 'șu'], ['în', 'îm', 'mâ', 'pâ', 'câ']]) } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: u-șă, coș, șa-se. Apoi î-not, mâ-nă, pâi-ne.', s: { obiecte: cuvinte(['ușă', 'coș', 'șase', 'înot', 'mână', 'pâine']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['mașină', 'mână', 'ușă'], corect: 'mașină', bine: 'Corect! Ma-și-nă. Ai citit un cuvânt lung!', rau: 'Citește pe silabe: ma-și-nă. Scrie mașină.' }, s: { obiecte: carton('mașină') } },
  { c: 'B', poza: 'bucuros', t: 'Acum o propoziție. Citește cu mine: Câinele stă la ușă. Mama are pâine.', s: { obiecte: propozitii('🐕', ['Câinele stă la ușă.', 'Mama are pâine.']) } },
  { c: 'B', q: { text: 'Unde stă câinele?', var: ['la ușă', 'pe masă', 'în coș'], corect: 'la ușă', bine: 'Bravo! Câinele stă la ușă.', rau: 'Citește din nou: Câinele stă la ușă.' } },
  { c: 'C', poza: 'bucuros', t: 'Î la început și la sfârșit, Â în mijloc. Am înțeles!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Ș are o codiță ca o virgulă. Î și Â se citesc la fel: Î stă la început și la sfârșit, Â stă în mijlocul cuvântului.', s: { obiecte: [], card: { mana: 'Ș ș   Î î   Â â', titlu: '⭐ Literele Ș ș, Î î și Â â', randuri: ['Ș ș are codiță: șarpe, mașină, cocoș.', 'Î î la început și la sfârșit: înot, a coborî.', 'Â â în mijloc: pâine, câine, mână.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const ia = 'Î stă la început sau la sfârșit, Â stă în mijlocul cuvântului.';
  return [
    e('Ce literă mică se potrivește cu Ș?', 'Ce literă mică se potrivește cu Ș mare?', 'ș', ['s', 'ă'], 'Ș mic are și el codiță dedesubt.'),
    e('🐍 Cu ce literă începe cuvântul „șarpe”?', 'Cu ce literă începe cuvântul șarpe?', 'Ș', ['S', 'P']),
    e('✋ Ce literă lipsește: m_nă', 'Ce literă lipsește din cuvântul mână?', 'â', ['î', 'a'], ia),
    e('🏊 Ce literă lipsește: _not', 'Ce literă lipsește din cuvântul înot?', 'î', ['â', 'i'], ia),
    e('🐓 Unde auzi sunetul ș în cuvântul „cocoș”?', 'Unde auzi sunetul ș în cuvântul cocoș?', 'la sfârșit', ['la început', 'în mijloc']),
    e('Ce literă scriem pentru sunetul î în mijlocul cuvântului?', null, 'â', ['î', 'ă'], ia),
  ];
}

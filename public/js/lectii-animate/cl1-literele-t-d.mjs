// Comunicare în limba română, clasa I (abecedarul): Literele Ț ț (cu virgulă dedesubt) și D d – sunetul, locul lui
// în cuvânt, silabe, cuvinte și propoziții doar cu literele învățate până acum. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv } from './comun.mjs';
import { tiparSiMana, tiparPesteMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-t-d', titlu: 'Literele Ț ț și D d', icon: '🐢', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-t-virgula-d'] };
export const CAPITOLE = ['Pornim', 'Litera Ț', 'Litera D', 'Citim', 'Regula'];

// litera nouă, mare pe tablă: de tipar (ca în carte) și de mână (cum o scriem în caiet)
const mare = (w) => tiparSiMana('L', w, 312, 150, 130);
// litera sus, trei desene și, sub fiecare, unde se aude sunetul în cuvânt
const unde = (lit, lista) => [
  ...tiparSiMana('L', lit, 312, 48, 56, { etichete: false, dx: 80 }),
  ...lista.flatMap(([k, e, l, loc], i) => {
    const x = [140, 312, 484][i];
    return [{ k, e, l, x, y: 165, m: 76 }, { k: `${k}u`, w: loc, box: true, m: 20, bg: '#fde68a', x, y: 305 }];
  }),
];
const poza = (e, l) => [{ k: 'd', e, l, x: 312, y: 150, m: 120 }];
// de citit (doar cu literele învățate): rânduri de silabe, cuvinte, un cartonaș, propoziții
const silabe = (randuri) => randuri.flatMap((r, j) => randCuv(r.map((w, i) => [`rs${j}${i}`, w]), 90 + j * 110, { m: 34, ...(j % 2 ? { bg: '#fde68a' } : {}) }));
const cuvinte = (l) => [...randCuv(l.slice(0, 3).map((w, i) => [`rc${i}`, w]), 120, { m: 32 }), ...randCuv(l.slice(3).map((w, i) => [`rc${i + 3}`, w]), 260, { m: 32, bg: '#fde68a' })];
const carton = (w) => [{ k: 'rq', w, box: true, m: 64, x: 312, y: 170 }];
const propozitii = (e, l) => [{ k: 'pe', e, x: 312, y: 80, m: 90 }, ...coloanaCuv(l.map((w, i) => [`rp${i}`, w]), 210, { m: 30 }, 80)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm litera Ț, sora lui T, și litera D.' },
  { c: 'C', poza: 'gandeste', t: 'Sora lui T? Are și ea o codiță, ca Ș?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Ț este T cu o codiță dedesubt, ca o virgulă. Ț mare și ț mic. Litera Ț se citește cu sunetul ț.', s: { obiecte: [...tiparPesteMana('L0', 'T t', 180, 90, 100, { dy: 150, c: '#e5e7eb' }), ...tiparPesteMana('L', 'Ț ț', 444, 90, 110, { dy: 150, tipar: { lumina: true } })] } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul ț. În țestoasă e la început. În cuțit e în mijloc. În colț e la sfârșit.', s: { obiecte: unde('Ț ț', [['p1', '🐢', 'țestoasă', 'la început'], ['p2', '🔪', 'cuțit', 'în mijloc'], ['p3', '📐', 'colț', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🦟 Cu ce literă începe cuvântul „țânțar”?', rostit: 'Cu ce literă începe cuvântul țânțar?', var: ['Ț', 'T', 'Ș'], corect: 'Ț', bine: 'Bravo! Țânțar începe cu Ț. Ai auzit? Sunetul ț apare de două ori!', rau: 'Se aude ț, nu t. Țânțar începe cu Ț, cu codiță.' }, s: { obiecte: poza('🦟', 'țânțar') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum litera D: d mare și d mic. D mic are burtica în stânga și bastonul în sus. Litera D se citește cu sunetul d.', s: { obiecte: mare('D d') } },
  { c: 'B', poza: 'arata', t: 'Ascultă sunetul d. În delfin e la început. În cadou e în mijloc. În pod e la sfârșit.', s: { obiecte: unde('D d', [['p1', '🐬', 'delfin', 'la început'], ['p2', '🎁', 'cadou', 'în mijloc'], ['p3', '🌉', 'pod', 'la sfârșit']]) } },
  { c: 'B', q: { text: '🎄 Unde auzi sunetul d în cuvântul „brad”?', rostit: 'Unde auzi sunetul d în cuvântul brad?', var: ['la început', 'în mijloc', 'la sfârșit'], corect: 'la sfârșit', bine: 'Corect! Brad se termină cu sunetul d.', rau: 'Spune rar cuvântul brad. Sunetul d se aude la sfârșit.' }, s: { obiecte: poza('🎄', 'brad') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim silabe noi: ța, țe, ți, țo, țu. Apoi da, de, di, do, du.', s: { obiecte: silabe([['ța', 'țe', 'ți', 'țo', 'țu'], ['da', 'de', 'di', 'do', 'du']]) } },
  { c: 'B', q: { text: 'Ce silabă formăm din d și u?', var: ['du', 'ud', 'do'], corect: 'du', bine: 'Bravo! Întâi d, apoi u: du.', rau: 'Întâi citim d, apoi u: du.' } },
  { c: 'B', poza: 'arata', t: 'Din silabe facem cuvinte. Citește: dop, pod, doi. Apoi ra-ță, a-ță, du-lap.', s: { obiecte: cuvinte(['dop', 'pod', 'doi', 'rață', 'ață', 'dulap']) } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe cartonaș?', var: ['dulap', 'pod', 'rață'], corect: 'dulap', bine: 'Corect! Du-lap. Ai citit un cuvânt întreg!', rau: 'Citește pe silabe: du-lap. Scrie dulap.' }, s: { obiecte: carton('dulap') } },
  { c: 'C', poza: 'bucuros', t: 'Hai să citim și o propoziție!' },
  { c: 'B', poza: 'bucuros', t: 'Citește cu mine: Dana are o rață mică. Rața stă pe lac.', s: { obiecte: propozitii('🦆', ['Dana are o rață mică.', 'Rața stă pe lac.']) } },
  { c: 'B', q: { text: 'Unde stă rața?', var: ['pe lac', 'pe pod', 'în dulap'], corect: 'pe lac', bine: 'Bravo! Rața stă pe lac.', rau: 'Citește din nou: Rața stă pe lac.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: Ț este T cu o codiță ca o virgulă. D mic are burtica în stânga. Acum poți citi rață, ață și dulap.', s: { obiecte: [], card: { mana: 'Ț ț   D d', titlu: '⭐ Literele Ț ț și D d', randuri: ['Ț ț are codiță: țestoasă, cuțit, colț.', 'D d: delfin, cadou, pod.', 'Dana are o rață mică.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Spune cuvântul rar și ascultă fiecare sunet.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce literă mică se potrivește cu D?', 'Ce literă mică se potrivește cu D mare?', 'd', ['p', 't'], 'D mic are burtica în stânga și bastonul în sus.'),
    e('🐢 Cu ce literă începe cuvântul „țestoasă”?', 'Cu ce literă începe cuvântul țestoasă?', 'Ț', ['T', 'Ș']),
    e('🧵 Ce literă lipsește: a_ă', 'Ce literă lipsește din cuvântul ață?', 'ț', ['t', 'ș']),
    e('🌉 Cu ce sunet se termină cuvântul „pod”?', 'Cu ce sunet se termină cuvântul pod?', 'd', ['t', 'o']),
    e('Ce silabă formăm din ț și a?', null, 'ța', ['ta', 'aț'], 'Citește întâi ț, apoi a.'),
    e('🐬 Unde auzi sunetul d în cuvântul „delfin”?', 'Unde auzi sunetul d în cuvântul delfin?', 'la început', ['în mijloc', 'la sfârșit']),
  ];
}

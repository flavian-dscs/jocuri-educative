// Matematică și explorarea mediului, clasa I: Comparăm numerele până la 100 (întâi zecile, apoi unitățile; semnele <, >, =). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-comparare-100', titlu: 'Comparăm numerele până la 100', icon: '⚖️', clasa: 1, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['1-matematica-comparare-0-100'] };
export const CAPITOLE = ['Pornim', 'Întâi zecile', 'Apoi unitățile', 'Încearcă tu', 'Regula'];

// un număr de două cifre, fiecare cifră pe cartonașul ei; `lum`: 'z' (zecile) sau 'u' (unitățile) sunt luminate
const nr = (p, n, x, y = 110, lum = null) => [
  { k: `${p}z`, w: String(Math.floor(n / 10)), box: true, m: 48, x: x - 34, y, bg: lum === 'z' ? '#fde68a' : '#fffbea', lumina: lum === 'z' },
  { k: `${p}u`, w: String(n % 10), box: true, m: 48, x: x + 34, y, bg: lum === 'u' ? '#fde68a' : '#fffbea', lumina: lum === 'u' },
];
const semn = (w) => ({ k: 'semn', w, m: 60, c: '#fde68a', x: 312, y: 110 });
const doua = (a, b, lum, s = '?') => [...nr('a', a, 160, 110, lum), semn(s), ...nr('b', b, 464, 110, lum)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm numerele până la o sută. Aflăm care este mai mare și care este mai mic.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am patruzeci și doi de nasturi, iar Ana are treizeci și opt. Cine are mai mulți?', s: { obiecte: doua(42, 38), creta: ['42 ? 38'], cretaY: 250 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi ne uităm la zeci. Patruzeci și doi are patru zeci. Treizeci și opt are doar trei zeci.', s: { obiecte: doua(42, 38, 'z'), creta: ['4 zeci și 3 zeci'] } },
  { c: 'B', poza: 'arata', t: 'Patru zeci sunt mai multe decât trei zeci. Deci patruzeci și doi este mai mare decât treizeci și opt, chiar dacă opt e mai mare decât doi!', s: { obiecte: doua(42, 38, 'z', '>'), creta: ['!42 > 38'] } },
  { c: 'B', q: { text: 'Care număr este mai mare: 61 sau 59?', rostit: 'Care număr este mai mare: șaizeci și unu sau cincizeci și nouă?', var: [61, 59], corect: 61, bine: 'Bravo! Șase zeci sunt mai multe decât cinci zeci.', rau: 'Uită-te întâi la zeci: șase zeci sunt mai multe decât cinci zeci. Șaizeci și unu este mai mare.' }, s: { obiecte: doua(61, 59, 'z'), creta: [] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dacă au la fel de multe zeci? De exemplu, șaptezeci și trei și șaptezeci și cinci.', s: { obiecte: doua(73, 75, 'z'), creta: ['73 ? 75'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Atunci ne uităm la unități. Trei unități sunt mai puține decât cinci. Deci șaptezeci și trei este mai mic decât șaptezeci și cinci.', s: { obiecte: doua(73, 75, 'u', '<'), creta: ['!73 < 75'] } },
  { c: 'B', poza: 'arata', t: 'Semnul are ciocul deschis spre numărul mai mare și vârful spre numărul mai mic. Când numerele sunt la fel, punem semnul egal.', s: { obiecte: [{ k: 'm1', w: '>', l: 'mai mare', box: true, m: 54, x: 150, y: 110 }, { k: 'm2', w: '<', l: 'mai mic', box: true, m: 54, x: 312, y: 110 }, { k: 'm3', w: '=', l: 'egal', box: true, m: 54, x: 474, y: 110 }], creta: ['50 = 50'] } },
  { cap: 3, c: 'B', q: { text: 'Ce semn punem? 86 ? 68', rostit: 'Ce semn punem între optzeci și șase și șaizeci și opt?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Opt zeci sunt mai multe decât șase zeci. Optzeci și șase este mai mare.', rau: 'Întâi zecile: opt zeci și șase zeci. Optzeci și șase este mai mare, deci punem semnul mai mare.' }, s: { obiecte: doua(86, 68), creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? 34 ? 39', rostit: 'Ce semn punem între treizeci și patru și treizeci și nouă?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Zecile sunt la fel, iar patru unități sunt mai puține decât nouă.', rau: 'Zecile sunt la fel, trei și trei. Comparăm unitățile: patru e mai mic decât nouă. Punem semnul mai mic.' }, s: { obiecte: doua(34, 39) } },
  { c: 'B', q: { text: 'Ce semn punem? 50 ? 50', rostit: 'Ce semn punem între cincizeci și cincizeci?', var: ['=', '<', '>'], corect: '=', bine: 'Perfect! Numerele sunt la fel, deci punem semnul egal.', rau: 'Cincizeci și cincizeci sunt la fel. Punem semnul egal.' }, s: { obiecte: doua(50, 50) } },
  { c: 'B', q: { text: 'Care este cel mai mic: 90, 9 sau 19?', rostit: 'Care număr este cel mai mic: nouăzeci, nouă sau nouăsprezece?', var: [9, 19, 90], corect: 9, bine: 'Super! Nouă are zero zeci, deci este cel mai mic.', rau: 'Nouă nu are nicio zece, nouăsprezece are o zece, nouăzeci are nouă zeci. Cel mai mic este nouă.' }, s: { obiecte: [{ k: 'x1', w: '90', box: true, m: 44, x: 150, y: 110 }, { k: 'x2', w: '9', box: true, m: 44, x: 312, y: 110 }, { k: 'x3', w: '19', box: true, m: 44, x: 474, y: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Întâi compar zecile. Dacă sunt la fel, compar unitățile.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm două numere.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm numerele', randuri: ['Întâi comparăm zecile.', 'Dacă zecile sunt la fel, comparăm unitățile.', 'Ciocul semnului se deschide spre numărul mai mare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Compară întâi zecile. Dacă sunt la fel, compară unitățile.' });
  return [
    e('Ce semn punem? 47 ? 74', 'Ce semn punem între patruzeci și șapte și șaptezeci și patru?', '<', ['>', '=']),
    e('Ce semn punem? 91 ? 89', 'Ce semn punem între nouăzeci și unu și optzeci și nouă?', '>', ['<', '=']),
    e('Ce semn punem? 65 ? 65', 'Ce semn punem între șaizeci și cinci și șaizeci și cinci?', '=', ['<', '>']),
    e('Ce semn punem? 52 ? 58', 'Ce semn punem între cincizeci și doi și cincizeci și opt?', '<', ['>', '=']),
    e('Care este mai mare: 31 sau 29?', 'Care număr este mai mare: treizeci și unu sau douăzeci și nouă?', 31, [29]),
    e('Care este cel mai mic: 70, 17 sau 71?', 'Care număr este cel mai mic: șaptezeci, șaptesprezece sau șaptezeci și unu?', 17, [70, 71]),
  ];
}

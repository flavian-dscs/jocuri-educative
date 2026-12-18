// Matematică și explorarea mediului, clasa a II-a: Comparăm numerele până la 1000 (numărul de cifre, apoi sutele, zecile, unitățile; semnele <, >, =). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-comparare-1000', titlu: 'Comparăm numerele până la 1000', icon: '⚖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-comparare-0-1000'] };
export const CAPITOLE = ['Pornim', 'Câte cifre?', 'Întâi sutele', 'Zecile și unitățile', 'Regula'];

// un număr cu cifrele pe cartonașe, aliniate pe locurile S, Z, U (centrul = locul zecilor);
// `lum`: 's', 'z' sau 'u' = cifrele de pe acel loc sunt luminate
const nr = (p, n, x, y = 110, lum = null) => [[100, 's', -62], [10, 'z', 0], [1, 'u', 62]]
  .filter(([o]) => n >= o || o === 1)
  .map(([o, col, dx]) => ({ k: `${p}${col}`, w: String(Math.floor(n / o) % 10), box: true, m: 44, x: x + dx, y, bg: lum === col ? '#fde68a' : '#fffbea', lumina: lum === col }));
const semn = (w) => ({ k: 'semn', w, m: 60, c: '#fde68a', x: 312, y: 110 });
const doua = (a, b, lum = null, s = '?') => [...nr('a', a, 150, 110, lum), semn(s), ...nr('b', b, 474, 110, lum)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm numere mari, până la o mie. Aflăm care este mai mare și care este mai mic.' },
  { c: 'C', poza: 'gandeste', t: 'La școala mea sunt trei sute douăzeci de elevi, iar la grădiniță sunt optzeci și cinci de copii. Unde sunt mai mulți?', s: { obiecte: doua(320, 85), creta: ['320 ? 85'], cretaY: 250 } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi numărăm cifrele. Trei sute douăzeci are trei cifre, optzeci și cinci are doar două. Numărul cu mai multe cifre este mai mare.', s: { obiecte: doua(320, 85, null, '>'), creta: ['!320 > 85'] } },
  { c: 'B', q: { text: 'Care număr este mai mare: 99 sau 101?', rostit: 'Care număr este mai mare: nouăzeci și nouă sau o sută unu?', var: [101, 99], corect: 101, bine: 'Bravo! O sută unu are trei cifre, nouăzeci și nouă are doar două.', rau: 'O sută unu are trei cifre, deci este mai mare decât nouăzeci și nouă.' }, s: { obiecte: doua(99, 101), creta: [] } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar dacă amândouă au trei cifre? Patru sute doisprezece și trei sute nouăzeci și opt?', s: { obiecte: doua(412, 398), creta: ['412 ? 398'] } },
  { c: 'B', poza: 'arata', t: 'Atunci comparăm întâi sutele. Patru sute sunt mai mult decât trei sute. Deci patru sute doisprezece este mai mare, chiar dacă celălalt număr are cifre mari la sfârșit!', s: { obiecte: doua(412, 398, 's', '>'), creta: ['!412 > 398'] } },
  { c: 'B', q: { text: 'Ce semn punem? 587 ? 621', rostit: 'Ce semn punem între cinci sute optzeci și șapte și șase sute douăzeci și unu?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Cinci sute sunt mai puține decât șase sute.', rau: 'Comparăm sutele: cinci și șase. Cinci este mai mic, deci punem semnul mai mic.' }, s: { obiecte: doua(587, 621), creta: [] } },
  { c: 'B', q: { text: 'Care număr este mai mic: 300 sau 299?', rostit: 'Care număr este mai mic: trei sute sau două sute nouăzeci și nouă?', var: [299, 300], corect: 299, bine: 'Bravo! Două sute nouăzeci și nouă are doar două sute.', rau: 'Comparăm sutele: două sute și trei sute. Două sute nouăzeci și nouă este mai mic.' }, s: { obiecte: doua(300, 299) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă sutele sunt la fel, comparăm zecile. Șapte sute patruzeci și șapte sute treizeci și nouă: patru zeci sunt mai multe decât trei zeci.', s: { obiecte: doua(740, 739, 'z', '>'), creta: ['!740 > 739'] } },
  { c: 'B', poza: 'arata', t: 'Dacă și zecile sunt la fel, comparăm unitățile. Două sute cincizeci și trei este mai mic decât două sute cincizeci și opt.', s: { obiecte: doua(253, 258, 'u', '<'), creta: ['!253 < 258'] } },
  { c: 'B', q: { text: 'Ce semn punem? 864 ? 846', rostit: 'Ce semn punem între opt sute șaizeci și patru și opt sute patruzeci și șase?', var: ['>', '<', '='], corect: '>', bine: 'Bravo! Sutele sunt la fel, iar șase zeci sunt mai multe decât patru zeci.', rau: 'Sutele sunt la fel: opt. Comparăm zecile: șase este mai mare decât patru. Punem semnul mai mare.' }, s: { obiecte: doua(864, 846), creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? 509 ? 509', rostit: 'Ce semn punem între cinci sute nouă și cinci sute nouă?', var: ['=', '<', '>'], corect: '=', bine: 'Perfect! Toate cifrele sunt la fel, deci punem semnul egal.', rau: 'Sutele, zecile și unitățile sunt la fel. Punem semnul egal.' }, s: { obiecte: doua(509, 509) } },
  { c: 'B', q: { text: 'Care este cel mai mare: 699, 960 sau 906?', rostit: 'Care număr este cel mai mare: șase sute nouăzeci și nouă, nouă sute șaizeci sau nouă sute șase?', var: [960, 906, 699], corect: 960, bine: 'Super! Nouă sute șaizeci are cele mai multe sute și, dintre cele cu nouă sute, cele mai multe zeci.', rau: 'Nouă sute șaizeci și nouă sute șase au câte nouă sute. Comparăm zecile: șase și zero. Cel mai mare este nouă sute șaizeci.' }, s: { obiecte: [{ k: 'x1', w: '699', box: true, m: 44, x: 150, y: 110 }, { k: 'x2', w: '960', box: true, m: 44, x: 312, y: 110 }, { k: 'x3', w: '906', box: true, m: 44, x: 474, y: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar pe rând sutele, zecile și unitățile.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm numerele până la 1000', randuri: ['Numărul cu mai multe cifre este mai mare.', 'Comparăm întâi sutele, apoi zecile, apoi unitățile.', '412 este mai mare decât 398.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Numără cifrele. Apoi compară sutele; dacă sunt la fel, zecile; apoi unitățile.' });
  return [
    e('Ce semn punem? 473 ? 437', 'Ce semn punem între patru sute șaptezeci și trei și patru sute treizeci și șapte?', '>', ['<', '=']),
    e('Ce semn punem? 206 ? 260', 'Ce semn punem între două sute șase și două sute șaizeci?', '<', ['>', '=']),
    e('Ce semn punem? 98 ? 189', 'Ce semn punem între nouăzeci și opt și o sută optzeci și nouă?', '<', ['>', '=']),
    e('Ce semn punem? 715 ? 715', 'Ce semn punem între șapte sute cincisprezece și șapte sute cincisprezece?', '=', ['<', '>']),
    e('Care este mai mare: 851 sau 815?', 'Care număr este mai mare: opt sute cincizeci și unu sau opt sute cincisprezece?', 851, [815]),
    e('Care este cel mai mic: 430, 403 sau 340?', 'Care număr este cel mai mic: patru sute treizeci, patru sute trei sau trei sute patruzeci?', 340, [403, 430]),
  ];
}

// Matematică, clasa a III-a: Compararea și ordonarea numerelor până la 10 000 (numărul de cifre, compararea pe rând a miilor, sutelor, zecilor, unităților; ordine crescătoare și descrescătoare; predecesorul și succesorul). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-comparare-10000', titlu: 'Comparăm și ordonăm numerele până la 10 000', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-comparare-ordonare-10000'] };
export const CAPITOLE = ['Pornim', 'Comparăm', 'Ordonăm', 'Vecinii', 'Regula'];

const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// două numere de patru cifre, scrise unul sub altul pe coloanele M S Z U; `lum` = coloana luminată
const COL = [['m', 'M', 232], ['s', 'S', 312], ['z', 'Z', 392], ['u', 'U', 472]];
const doua = (a, b, lum = null) => [
  ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 30, c: '#fde68a', x, y: 40 })),
  ...[[a, 'a', 110], [b, 'b', 200]].flatMap(([n, r, y]) => COL.map(([p, , x], i) => ({ k: `${r}${p}`, w: String(n)[i], box: true, m: 46, x, y, bg: lum === p ? '#fde68a' : '#fffbea', lumina: lum === p }))),
];
// patru sate și numărul locuitorilor; `ordine` = pozițiile în care le așezăm
const SATE = [['Livada', 2354], ['Poiana', 2345], ['Valea', 3120], ['Dealu', 2435]];
const sate = (ordine = [0, 1, 2, 3], lum = []) => ordine.map((i, poz) => nr(`v${i}`, SATE[i][1], 90 + poz * 148, 130, { l: SATE[i][0], lumina: lum.includes(i) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm și ordonăm numerele până la zece mii.' },
  { c: 'C', poza: 'gandeste', t: 'Biblioteca orașului are patru mii trei sute de cărți, iar biblioteca școlii are nouă sute optzeci. Care are mai multe?', s: { obiecte: [nr('n1', 4300, 180, 130, { l: 'biblioteca orașului' }), nr('n2', 980, 444, 130, { l: 'biblioteca școlii' })] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi numărăm cifrele. Patru mii trei sute are patru cifre, nouă sute optzeci are doar trei. Numărul cu mai multe cifre este mai mare.', s: { creta: ['!4300 > 980'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care este mai mare: 9999 sau 10000?', rostit: 'Care număr este mai mare: nouă mii nouă sute nouăzeci și nouă sau zece mii?', var: [10000, 9999], corect: 10000, bine: 'Bravo! Zece mii are cinci cifre, deci este mai mare.', rau: 'Zece mii are cinci cifre, celălalt doar patru. Zece mii este mai mare.' }, s: { obiecte: [], creta: ['9999 ? 10 000'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă amândouă au patru cifre? Șase mii optzeci și nouă și șase mii nouăzeci și opt?', s: { obiecte: doua(6089, 6098), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Comparăm cifrele pe rând, de la stânga la dreapta: întâi miile, apoi sutele, zecile și unitățile. Ne oprim la primul loc unde cifrele sunt diferite.', s: { obiecte: doua(6089, 6098, 'm') } },
  { c: 'B', poza: 'arata', t: 'Miile sunt egale, șase și șase. Sutele sunt egale, zero și zero. La zeci, opt este mai mic decât nouă. Deci șase mii optzeci și nouă este mai mic!', s: { obiecte: doua(6089, 6098, 'z'), creta: ['!6089 < 6098'], cretaY: 270 } },
  { c: 'B', q: { text: 'Ce semn punem? 7450 ? 7405', rostit: 'Ce semn punem între șapte mii patru sute cincizeci și șapte mii patru sute cinci?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Miile și sutele sunt egale. La zeci, cinci este mai mare decât zero.', rau: 'Comparăm pe rând. Miile și sutele sunt egale, iar la zeci cinci este mai mare decât zero. Punem semnul mai mare.' }, s: { obiecte: doua(7450, 7405), creta: ['7450 ? 7405'], cretaY: 270 } },
  { c: 'B', q: { text: 'Care este mai mic: 3200 sau 2999?', rostit: 'Care număr este mai mic: trei mii două sute sau două mii nouă sute nouăzeci și nouă?', var: [2999, 3200], corect: 2999, bine: 'Bravo! Ne uităm întâi la mii: două mii este mai puțin decât trei mii. Nu contează că restul are cifre mari.', rau: 'Comparăm întâi miile. Doi este mai mic decât trei, deci două mii nouă sute nouăzeci și nouă este mai mic.' }, s: { obiecte: doua(3200, 2999, 'm'), creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ordonăm. Patru sate și-au numărat locuitorii. Le punem în ordine crescătoare, de la cel mai mic număr la cel mai mare.', s: { obiecte: sate() } },
  { c: 'B', poza: 'arata', t: 'Satul Valea are peste trei mii de locuitori, deci are cel mai mare număr. Îl punem la sfârșit. Celelalte au câte două mii și ceva, așa că ne uităm la sute, apoi la zeci.', s: { obiecte: sate([0, 1, 3, 2], [2]) } },
  { c: 'B', poza: 'arata', t: 'Iată ordinea crescătoare: Poiana, Livada, Dealu, Valea. Dacă o citim de la dreapta la stânga, avem ordinea descrescătoare, de la cel mai mare la cel mai mic.', s: { obiecte: sate([1, 0, 3, 2]), creta: ['crescător →', '← descrescător'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care este cel mai mare: 5609, 5960 sau 5906?', rostit: 'Care număr este cel mai mare: cinci mii șase sute nouă, cinci mii nouă sute șaizeci sau cinci mii nouă sute șase?', var: [5960, 5906, 5609], corect: 5960, bine: 'Perfect! Toate au cinci mii. La sute câștigă nouă, iar între cele două cu nouă sute, la zeci, șase este mai mare decât zero.', rau: 'Miile sunt egale. La sute, cel mai mare este nouă. Apoi, la zeci, șase este mai mare decât zero: cinci mii nouă sute șaizeci.' }, s: { obiecte: [nr('a', 5609, 140, 130), nr('b', 5960, 312, 130), nr('c', 5906, 484, 130)], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare număr are doi vecini. Predecesorul vine chiar înainte, iar succesorul vine chiar după. Vecinii lui patru mii sunt trei mii nouă sute nouăzeci și nouă și patru mii unu.', s: { obiecte: [nr('a', 3999, 130, 130, { l: 'predecesorul' }), nr('b', 4000, 312, 130, { bg: '#fde68a', m: 48 }), nr('c', 4001, 494, 130, { l: 'succesorul' })], creta: ['3999 = 4000 − 1', '4001 = 4000 + 1'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care este succesorul lui 6999?', rostit: 'Care număr vine chiar după șase mii nouă sute nouăzeci și nouă?', var: [7000, 6998, 6000], corect: 7000, bine: 'Bravo! Succesorul lui șase mii nouă sute nouăzeci și nouă este șapte mii.', rau: 'Adunăm unu: șase mii nouă sute nouăzeci și nouă plus unu egal șapte mii.' }, s: { obiecte: [nr('a', '?', 130, 130), nr('b', 6999, 312, 130, { bg: '#fde68a', m: 48 }), nr('c', '?', 494, 130, { lumina: true })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar de la stânga la dreapta, până găsesc două cifre diferite.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm și ordonăm', randuri: ['Mai multe cifre înseamnă un număr mai mare: 10000 este mai mare decât 9999.', 'La fel de multe cifre: comparăm pe rând miile, sutele, zecile, unitățile.', 'Crescător: de la cel mai mic la cel mai mare. Descrescător: invers.', 'Vecinii lui 4000 sunt 3999 și 4001.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mai multe cifre înseamnă un număr mai mare. Altfel, compară pe rând miile, sutele, zecile și unitățile.' });
  return [
    e('8304 ? 8340', 'Ce semn punem între opt mii trei sute patru și opt mii trei sute patruzeci?', '<', ['>', '=']),
    e('5001 ? 4999', 'Ce semn punem între cinci mii unu și patru mii nouă sute nouăzeci și nouă?', '>', ['<', '=']),
    e('Cel mai mic: 1234, 1243, 1324', 'Care număr este cel mai mic: o mie două sute treizeci și patru, o mie două sute patruzeci și trei sau o mie trei sute douăzeci și patru?', 1234, [1243, 1324]),
    e('Predecesorul lui 9000 este…', 'Care număr vine chiar înainte de nouă mii?', 8999, [9001, 8000]),
    e('Crescător: 4700, 4070, 7400. Al doilea este…', 'Ordonăm crescător numerele patru mii șapte sute, patru mii șaptezeci și șapte mii patru sute. Care număr este al doilea?', 4700, [4070, 7400]),
    e('2020 ? 2020', 'Ce semn punem între două mii douăzeci și două mii douăzeci?', '=', ['<', '>']),
  ];
}

// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Comparăm numerele până la 1000, pe larg:
// semnele <, >, = și cum le citim (vârful spre numărul mai mic), numărul de cifre (100 > 99, 1000 > 999), compararea pe rând
// a sutelor, zecilor și unităților, aceeași relație citită în două feluri; capcanele (cifrele mari de la sfârșit, semnul întors,
// aceleași cifre în altă ordine), aplicații: prețuri la magazin, compararea rezultatului unui calcul cu un număr. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-comparare-1000-complet', baza: 'cl2-comparare-1000', titlu: 'Comparăm numerele până la 1000', icon: '⚖️', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-comparare-0-1000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a';
const VERDE = '#bbf7d0';
const ROSU = '#fecaca';
// un număr cu cifrele pe cartonașe, aliniate pe locuri (M, S, Z, U; centrul = locul zecilor);
// `lum`: 's', 'z' sau 'u' = cifrele de pe acel loc sunt luminate
const nr = (p, n, x, y = 110, lum = null) => [[1000, 'm', -124], [100, 's', -62], [10, 'z', 0], [1, 'u', 62]]
  .filter(([o]) => n >= o || o === 1)
  .map(([o, col, dx]) => ({ k: `${p}${col}`, w: String(Math.floor(n / o) % 10), box: true, m: 44, x: x + dx, y, bg: lum === col ? GALBEN : '#fffbea', lumina: lum === col }));
const semn = (w) => ({ k: 'semn', w, m: 60, c: GALBEN, x: 312, y: 110 });
const doua = (a, b, lum = null, s = '?') => [...nr('a', a, 150, 110, lum), semn(s), ...nr('b', b, 474, 110, lum)];
const SEMNE = [['<', 'mai mic decât', 130], ['>', 'mai mare decât', 312], ['=', 'egal cu', 494]].map(([w, l, x], i) => ({ k: `sg${i}`, w, l, m: 70, c: GALBEN, x, y: 120 }));
const trei = (a, b, c) => [a, b, c].map((n, i) => ({ k: `x${i}`, w: String(n), box: true, m: 44, x: 150 + i * 162, y: 110 }));
// capcane: în stânga scrierea greșită (tăiată), în dreapta cea corectă
const gresitCorect = (gr, ok) => [
  { k: 'g0', w: gr, box: true, bg: ROSU, m: 34, x: 165, y: 120, tai: true },
  { k: 'o0', w: ok, box: true, bg: VERDE, m: 34, x: 459, y: 120, lumina: true },
];
const BICICLETE = [{ k: 'bc1', e: '🚲', l: 'roșie: 450 de lei', m: 90, x: 170, y: 110 }, { k: 'bc2', e: '🚲', l: 'albastră: 405 lei', m: 90, x: 454, y: 110 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să comparăm numerele până la o mie. Aflăm care este mai mare și care este mai mic, apoi scriem asta cu semne.' },
  { c: 'C', poza: 'gandeste', t: 'Eu am strâns două sute patruzeci de capace, iar fratele meu are două sute treizeci și opt. Cine are mai multe?', s: { obiecte: doua(240, 238), creta: ['240 ? 238'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm, comparăm numerele. Folosim trei semne: semnul mai mic, semnul mai mare și semnul egal.', s: { obiecte: SEMNE, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un truc: semnul are o parte deschisă și un vârf. Partea deschisă stă mereu spre numărul mai mare. Vârful arată spre numărul mai mic.', s: { obiecte: [{ k: 'a', w: '9', l: 'mai mare', box: true, bg: VERDE, m: 50, x: 180, y: 110 }, semn('>'), { k: 'b', w: '4', l: 'mai mic', box: true, m: 50, x: 444, y: 110 }] } },
  { c: 'B', q: { text: 'Ce semn punem? 25 ? 52', rostit: 'Ce semn punem între numărul douăzeci și cinci și numărul cincizeci și doi?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Două zeci sunt mai puține decât cinci zeci. Vârful arată spre douăzeci și cinci, numărul mai mic.', rau: 'Comparăm zecile: două și cinci. Douăzeci și cinci este mai mic, deci punem semnul mai mic, cu vârful spre el.' }, s: { obiecte: doua(25, 52) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas: numărăm cifrele. Un număr de trei cifre este mai mare decât unul de două cifre. Chiar și o sută este mai mare decât nouăzeci și nouă.', s: { obiecte: doua(100, 99, null, '>'), creta: ['!100 > 99'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Iar o mie, cu patru cifre, este mai mare decât orice număr de trei cifre, chiar și decât nouă sute nouăzeci și nouă.', s: { obiecte: doua(1000, 999, null, '>'), creta: ['!1000 > 999'] } },
  { c: 'B', poza: 'arata', t: 'Dacă numerele au tot atâtea cifre, le comparăm cifră cu cifră, de la stânga la dreapta. Întâi sutele. Patru sute doisprezece este mai mare decât trei sute nouăzeci și opt, pentru că patru sute sunt mai mult decât trei sute.', s: { obiecte: doua(412, 398, 's', '>'), creta: ['!412 > 398'] } },
  { c: 'B', poza: 'arata', t: 'Dacă sutele sunt la fel, trecem la zeci. Cinci sute șaizeci și doi este mai mare decât cinci sute patruzeci și opt, pentru că șase zeci sunt mai multe decât patru zeci.', s: { obiecte: doua(562, 548, 'z', '>'), creta: ['!562 > 548'] } },
  { c: 'B', poza: 'arata', t: 'Dacă și zecile sunt la fel, trecem la unități. Trei sute șaptezeci și unu este mai mic decât trei sute șaptezeci și șase. Iar dacă toate cifrele sunt la fel, numerele sunt egale.', s: { obiecte: doua(371, 376, 'u', '<'), creta: ['!371 < 376'] } },
  { c: 'B', q: { text: 'Ce semn punem? 645 ? 654', rostit: 'Ce semn punem între numărul șase sute patruzeci și cinci și numărul șase sute cincizeci și patru?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Sutele sunt la fel, șase. La zeci, patru este mai mic decât cinci.', rau: 'Sutele sunt la fel. Comparăm zecile: patru și cinci. Patru este mai mic, deci punem semnul mai mic.' }, s: { obiecte: doua(645, 654), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Același lucru îl putem spune în două feluri. Patru sute doisprezece este mai mare decât trei sute nouăzeci și opt. Sau invers: trei sute nouăzeci și opt este mai mic decât patru sute doisprezece.', s: { obiecte: [], creta: ['412 > 398', '398 < 412'], cretaY: 130 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum compari tu. Cine are mai multe capace: tu sau fratele tău?', s: { obiecte: doua(240, 238), creta: ['240 ? 238'], cretaY: 250 } },
  { c: 'C', poza: 'gandeste', t: 'Sutele sunt la fel: două. La zeci, eu am patru, iar fratele meu are trei. Eu am mai multe capace!', s: { obiecte: doua(240, 238, 'z', '>'), creta: ['!240 > 238'] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Cifra opt de la unități nu mai contează, pentru că zecile au hotărât deja. Încă una: opt sute nouă și opt sute nouăzeci.', s: { obiecte: doua(809, 890), creta: ['809 ? 890'] } },
  { c: 'C', poza: 'gandeste', t: 'Sutele sunt la fel. La zeci: zero și nouă. Opt sute nouă este mai mic!', s: { obiecte: doua(809, 890, 'z', '<'), creta: ['!809 < 890'] } },
  { c: 'B', q: { text: 'Ce semn punem? 703 ? 730', rostit: 'Ce semn punem între numărul șapte sute trei și numărul șapte sute treizeci?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Sutele sunt la fel. La zeci, zero este mai mic decât trei.', rau: 'Sutele sunt la fel: șapte. La zeci avem zero și trei. Șapte sute trei este mai mic.' }, s: { obiecte: doua(703, 730), creta: [] } },
  { c: 'B', q: { text: 'Care număr este cel mai mic: 520, 502 sau 250?', rostit: 'Care număr este cel mai mic: cinci sute douăzeci, cinci sute doi sau două sute cincizeci?', var: [250, 502, 520], corect: 250, bine: 'Corect! Două sute cincizeci are cele mai puține sute: doar două.', rau: 'Comparăm întâi sutele: cinci, cinci și doi. Cel mai mic este două sute cincizeci.' }, s: { obiecte: trei(520, 502, 250) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cifrele mari de la sfârșit. Două sute nouăzeci și nouă are doi de nouă, dar trei sute unu este mai mare. Contează întâi sutele, nu cifrele de la sfârșit.', s: { obiecte: doua(299, 301, 's', '<'), creta: ['!299 < 301'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnul întors. Cinci sute este mai mare decât trei sute, deci partea deschisă stă spre cinci sute. Verifică mereu: vârful arată spre numărul mai mic.', s: { obiecte: gresitCorect('500 < 300', '500 > 300'), creta: [] } },
  { c: 'B', q: { text: 'Care scriere este corectă?', var: ['456 > 465', '456 < 465'], corect: '456 < 465', bine: 'Bravo! Sutele sunt la fel. La zeci, cinci este mai mic decât șase, deci patru sute cincizeci și șase este mai mic.', rau: 'Sutele sunt la fel. La zeci avem cinci și șase. Patru sute cincizeci și șase este mai mic, deci vârful arată spre el.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: aceleași cifre, în altă ordine. Trei sute șaptezeci și unu și trei sute șaptesprezece au aceleași cifre, dar nu sunt egale. Semnul egal îl punem doar când toate cifrele sunt la fel, pe aceleași locuri.', s: { obiecte: doua(371, 317, 'z', '>'), creta: ['!371 > 317'], cretaY: 250 } },
  { c: 'B', q: { text: 'Ce semn punem? 1000 ? 999', rostit: 'Ce semn punem între numărul o mie și numărul nouă sute nouăzeci și nouă?', var: ['>', '<', '='], corect: '>', bine: 'Corect! O mie are patru cifre, deci este mai mare decât orice număr de trei cifre.', rau: 'O mie are patru cifre, iar nouă sute nouăzeci și nouă are doar trei. O mie este mai mare.' }, s: { obiecte: doua(1000, 999), creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La magazin. O bicicletă roșie costă patru sute cincizeci de lei. O bicicletă albastră costă patru sute cinci lei. Care este mai ieftină?', s: { obiecte: BICICLETE } },
  { c: 'B', q: { text: 'Cât costă bicicleta mai ieftină?', var: [405, 450], corect: 405, bine: 'Bravo! Sutele sunt la fel. La zeci, zero este mai mic decât cinci. Bicicleta albastră, de patru sute cinci lei, este mai ieftină.', rau: 'Sutele sunt la fel: patru. La zeci avem cinci și zero. Patru sute cinci este mai mic, deci bicicleta albastră este mai ieftină.' } },
  { c: 'B', poza: 'arata', t: 'Putem compara și rezultatul unui calcul. Întâi calculăm, apoi comparăm. Două sute plus cincizeci fac două sute cincizeci, adică mai mult decât două sute patruzeci și nouă.', s: { obiecte: [], creta: ['200 + 50 ? 249', '200 + 50 = 250', '!250 > 249'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ce semn punem? 300 + 40 ? 345', rostit: 'Calculează trei sute plus patruzeci. Apoi compară rezultatul cu trei sute patruzeci și cinci. Ce semn punem?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Trei sute plus patruzeci fac trei sute patruzeci. Acesta este mai mic decât trei sute patruzeci și cinci.', rau: 'Întâi calculăm: trei sute plus patruzeci fac trei sute patruzeci. Apoi comparăm unitățile: zero și cinci. Punem semnul mai mic.' }, s: { creta: ['300 + 40 ? 345'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar de la stânga: sutele, zecile, unitățile.', s: { creta: ['300 + 40 = 340', '!340 < 345'], cretaY: 150 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm numerele până la o mie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm numerele până la 1000', randuri: ['Semnele: mai mic, mai mare, egal. Vârful arată spre numărul mai mic.', 'Mai multe cifre înseamnă un număr mai mare: 100 mai mare decât 99.', 'Dacă au tot atâtea cifre: întâi sutele, apoi zecile, apoi unitățile.', 'Egal: toate cifrele la fel, pe aceleași locuri.', '412 mai mare decât 398 înseamnă și 398 mai mic decât 412.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Numără cifrele. Apoi compară sutele; dacă sunt la fel, zecile; apoi unitățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce semn punem? 384 ? 348', 'Ce semn punem între numărul trei sute optzeci și patru și numărul trei sute patruzeci și opt?', '>', ['<', '=']),
    b('Ce semn punem? 99 ? 109', 'Ce semn punem între numărul nouăzeci și nouă și numărul o sută nouă?', '<', ['>', '='], 'Numără întâi cifrele fiecărui număr.'),
    b('Ce semn punem? 620 ? 620', 'Ce semn punem între numărul șase sute douăzeci și numărul șase sute douăzeci?', '=', ['<', '>']),
    // mediu
    e('Care este mai mare: 708 sau 780?', 'Care număr este mai mare: șapte sute opt sau șapte sute optzeci?', 780, [708], 'Sutele sunt la fel. Compară zecile.'),
    e('Care este cel mai mare: 199, 910 sau 901?', 'Care număr este cel mai mare: o sută nouăzeci și nouă, nouă sute zece sau nouă sute unu?', 910, [901, 199]),
    e('Ce semn punem? 500 + 30 ? 503', 'Calculează cinci sute plus treizeci. Apoi compară rezultatul cu cinci sute trei. Ce semn punem?', '>', ['<', '='], 'Întâi calculează, apoi compară rezultatul.'),
    // de gândire
    e('5▢2 < 532. Ce cifră poate fi ▢?', 'Un număr începe cu cinci și se termină cu doi. Este mai mic decât cinci sute treizeci și doi. Ce cifră poate avea la zeci?', 2, [3, 7], 'Sutele și unitățile sunt la fel. Cifra zecilor trebuie să fie mai mică decât trei.'),
    e('Cel mai mare număr de trei cifre, mai mic decât 400?', 'Care este cel mai mare număr de trei cifre, mai mic decât patru sute?', 399, [390, 401], 'Numără înapoi un pas de la patru sute.'),
  ];
}

// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Numere pare și impare până la 1000, pe larg:
// perechi și două grupe egale, șirul par–impar pe axă, zero este par, cifra unităților (și de ce zecile și sutele nu contează),
// sortarea numerelor, capcanele (prima cifră, numerele terminate în zero, vecinii, cel mai mare și cel mai mic),
// aplicații: numerele caselor de pe stradă, împărțirea frățească în două. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-pare-impare-complet', baza: 'cl2-pare-impare', titlu: 'Numere pare și impare', icon: '🧦', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-pare-impare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERDE = '#bbf7d0';
const ROSU = '#fecaca';
// n obiecte așezate în perechi (două câte două, unul sub altul); cel fără pereche e luminat
const perechi = (n, e) => Array.from({ length: n }, (_, i) => ({ k: `p${i}`, e, x: 70 + Math.floor(i / 2) * 80, y: i % 2 ? 170 : 90, m: 58, lumina: n % 2 === 1 && i === n - 1 }));
// axa numerelor de la 0 la 12; `arata` = 'par' sau 'impar' (ce numere colorăm)
const axa = (arata) => Array.from({ length: 13 }, (_, n) => {
  const da = arata === 'par' ? n % 2 === 0 : arata === 'impar' ? n % 2 === 1 : false;
  return { k: `a${n}`, w: String(n), box: true, m: 22, x: 60 + n * 42, y: 120, bg: da ? (n % 2 ? ROSU : VERDE) : undefined, lumina: da };
});
// cartonașe cu cifre
const cifre = (lista, bg, y = 100) => lista.map((n, i) => ({ k: `c${n}`, w: String(n), box: true, bg, m: 40, x: 120 + i * 96, y }));
// un număr de trei cifre, cu sutele, zecile și unitățile etichetate; unitățile luminate
const numar = (n) => String(n).split('').flatMap((d, i) => [
  { k: `n${i}`, w: d, box: true, m: 60, x: 232 + i * 80, y: 100, bg: i === 2 ? '#fde68a' : undefined, lumina: i === 2 },
  { k: `l${i}`, w: ['S', 'Z', 'U'][i], l: ['sute', 'zeci', 'unități'][i], m: 22, x: 232 + i * 80, y: 175, c: '#fde68a' },
]);
// numerele de sortat: la început pe un rând, apoi în două coloane (pare la stânga, impare la dreapta)
const DE_SORTAT = [38, 125, 640, 97, 803, 216];
const sortare = (mutate = []) => [
  { k: 'hp', w: 'PARE', m: 26, x: 160, y: 40, c: '#86efac' },
  { k: 'hi', w: 'IMPARE', m: 26, x: 464, y: 40, c: '#fca5a5' },
  ...DE_SORTAT.map((n, i) => {
    if (!mutate.includes(n)) return { k: `d${n}`, w: String(n), box: true, m: 34, x: 72 + i * 96, y: 300 };
    const par = n % 2 === 0;
    const loc = DE_SORTAT.filter((x) => x % 2 === n % 2).indexOf(n);
    return { k: `d${n}`, w: String(n), box: true, m: 34, bg: par ? VERDE : ROSU, x: par ? 160 : 464, y: 100 + loc * 62 };
  }),
];
// casele de pe o stradă: pare pe o parte, impare pe cealaltă
const STRADA = [
  ...[2, 4, 6, 8].map((n, i) => ({ k: `h${n}`, e: '🏠', l: `nr. ${n}`, m: 56, x: 120 + i * 128, y: 70 })),
  { k: 'str', w: '— STRADA FLORILOR —', m: 22, x: 312, y: 165, c: '#94a3b8' },
  ...[1, 3, 5, 7].map((n, i) => ({ k: `h${n}`, e: '🏡', l: `nr. ${n}`, m: 56, x: 120 + i * 128, y: 240 })),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi vorbim pe larg despre numerele pare și impare, până la o mie. Învățăm să le recunoaștem dintr-o privire.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că șase este par și șapte este impar. Dar de ce?' },
  { c: 'B', poza: 'arata', t: 'Uite șase copii care se țin de mână doi câte doi. Fiecare are o pereche și nu rămâne nimeni singur. De aceea șase este par.', s: { obiecte: perechi(6, '🧒'), creta: ['6 = 3 perechi'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Acum vine încă un copil. Sunt șapte. Facem perechi și unul rămâne fără pereche. De aceea șapte este impar.', s: { obiecte: perechi(7, '🧒'), creta: ['7 = 3 perechi și încă 1'] } },
  { c: 'B', q: { text: '9 este par sau impar?', rostit: 'Nouă este par sau impar?', var: ['par', 'impar'], corect: 'impar', bine: 'Bravo! Patru perechi și unul în plus: nouă este impar.', rau: 'Facem perechi: patru perechi, iar unul rămâne singur. Nouă este impar.' }, s: { obiecte: perechi(9, '🧦'), creta: ['9 = ?'] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un număr par se poate împărți în două grupe egale. Șase înseamnă trei plus trei. Șapte nu se poate: o grupă are trei, cealaltă patru.', s: { obiecte: [], creta: ['6 = 3 + 3 → par', '7 = 3 + 4 → impar'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Acum pe axa numerelor. Pornim de la zero și sărim din doi în doi: zero, doi, patru, șase, opt, zece, doisprezece. Acestea sunt numere pare.', s: { obiecte: axa('par'), creta: ['pare: 0, 2, 4, 6, 8, 10, 12'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Numerele dintre ele sunt impare: unu, trei, cinci, șapte, nouă, unsprezece. Pe axă, un număr par și unul impar vin mereu pe rând.', s: { obiecte: axa('impar'), creta: ['pare: 0, 2, 4, 6, 8, 10, 12', 'impare: 1, 3, 5, 7, 9, 11'] } },
  { c: 'B', q: { text: '0 este par sau impar?', rostit: 'Zero este par sau impar?', var: ['par', 'impar'], corect: 'par', bine: 'Corect! Zero este par. Nu rămâne nimeni fără pereche, iar pe axă șirul numerelor pare începe cu zero.', rau: 'Zero este par. Nu rămâne nimeni fără pereche, iar pe axă șirul numerelor pare începe cu zero.' }, s: { obiecte: axa('par'), creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'La numerele mari nu mai desenăm perechi. Ne uităm doar la ultima cifră, adică la cifra unităților. Dacă ea este zero, doi, patru, șase sau opt, numărul este par.', s: { obiecte: cifre([0, 2, 4, 6, 8], VERDE), creta: ['cifre pare: 0, 2, 4, 6, 8'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Dacă cifra unităților este unu, trei, cinci, șapte sau nouă, numărul este impar.', s: { obiecte: cifre([1, 3, 5, 7, 9], ROSU), creta: ['cifre impare: 1, 3, 5, 7, 9'] } },
  { c: 'B', poza: 'arata', t: 'De ce doar ultima cifră? O zece înseamnă cinci perechi, iar o sută înseamnă cincizeci de perechi. Zecile și sutele nu lasă pe nimeni singur. Doar unitățile pot lăsa unul fără pereche.', s: { obiecte: numar(436), creta: ['10 = 5 perechi', '100 = 50 de perechi'], cretaY: 270 } },
  { c: 'B', q: { text: '574 este par sau impar?', rostit: 'Cinci sute șaptezeci și patru este par sau impar?', var: ['par', 'impar'], corect: 'par', bine: 'Bravo! Cifra unităților este patru, o cifră pară. Deci numărul este par.', rau: 'Ne uităm la cifra unităților: patru. Patru este cifră pară, deci cinci sute șaptezeci și patru este par.' }, s: { obiecte: numar(574), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Pe tablă sunt șase numere. Le sortăm: cele pare merg la stânga, cele impare la dreapta.', s: { obiecte: sortare() } },
  { c: 'C', poza: 'gandeste', t: 'Opt sute trei începe cu opt, deci este par!' },
  { c: 'B', poza: 'arata', t: 'Atenție! Nu ne uităm la prima cifră, ci la ultima. Opt sute trei se termină cu trei, deci este impar. Îl punem la dreapta.', s: { obiecte: sortare([803]), creta: ['803: cifra unităților 3 → impar'], cretaY: 370 } },
  { c: 'B', q: { text: 'Care număr este par?', var: [125, 97, 216], corect: 216, bine: 'Corect! Două sute șaisprezece se termină cu șase, deci este par.', rau: 'Ne uităm la ultima cifră. Doar două sute șaisprezece se termină cu o cifră pară: șase.' }, s: { creta: [] } },
  { c: 'B', poza: 'bucuros', t: 'Am terminat sortarea! La stânga: treizeci și opt, șase sute patruzeci și două sute șaisprezece. La dreapta: o sută douăzeci și cinci, nouăzeci și șapte și opt sute trei.', s: { obiecte: sortare(DE_SORTAT), creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numerele care se termină cu zero. Șaizeci, șase sute patruzeci, o mie. Zero este cifră pară, deci toate sunt numere pare!', s: { obiecte: [], creta: ['60 → par', '640 → par', '1000 → par'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: vecinii. Pe axă, par și impar vin pe rând. Vecinii unui număr par sunt impari. Vecinii lui trei sute patruzeci sunt trei sute treizeci și nouă și trei sute patruzeci și unu.', s: { creta: ['339  340  341', 'impar  par  impar'] } },
  { c: 'B', q: { text: 'Ce număr par urmează după 498?', rostit: 'Care este următorul număr par după patru sute nouăzeci și opt?', var: [500, 499, 497], corect: 500, bine: 'Bravo! După patru sute nouăzeci și opt vine patru sute nouăzeci și nouă, care e impar. Apoi vine cinci sute, par.', rau: 'Numerele pare sar din doi în doi. Patru sute nouăzeci și nouă e impar, așa că următorul par este cinci sute.' }, s: { creta: ['498, ?'] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cel mai mare și cel mai mic. Cel mai mare număr par de trei cifre este nouă sute nouăzeci și opt. Cel mai mic număr impar de trei cifre este o sută unu.', s: { creta: ['cel mai mare par de 3 cifre: 998', 'cel mai mic impar de 3 cifre: 101'] } },
  { c: 'B', q: { text: 'Cel mai mare număr impar de două cifre este…', rostit: 'Care este cel mai mare număr impar de două cifre?', var: [99, 98, 89], corect: 99, bine: 'Corect! Nouăzeci și nouă este cel mai mare număr de două cifre și se termină cu nouă: impar.', rau: 'Cel mai mare număr de două cifre este nouăzeci și nouă. Se termină cu nouă, deci este chiar impar.' }, s: { creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Numerele pare și impare le vezi și pe stradă. Pe o parte a străzii, casele au numere pare. Pe cealaltă parte, au numere impare.', s: { obiecte: STRADA, creta: [] } },
  { c: 'B', q: { text: 'Ioana stă la numărul 15. Pe ce parte a străzii?', rostit: 'Ioana stă la numărul cincisprezece. Pe ce parte a străzii este casa ei?', var: ['la impare', 'la pare'], corect: 'la impare', bine: 'Bravo! Cincisprezece se termină cu cinci, deci este impar. Casa ei este pe partea cu numere impare.', rau: 'Cincisprezece se termină cu cinci, o cifră impară. Casa ei este pe partea cu numere impare.' } },
  { c: 'B', poza: 'arata', t: 'Și la împărțit frățește ne ajută. Doi frați primesc treizeci și șapte de nuci. Le pot împărți în două grupe egale?', s: { obiecte: [{ k: 'f1', e: '👦', m: 70, x: 200, y: 90 }, { k: 'f2', e: '🧒', m: 70, x: 424, y: 90 }, { k: 'nuci', e: '🌰', l: '37 de nuci', m: 60, x: 312, y: 180 }], creta: ['37: cifra unităților 7 → impar'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Treizeci și șapte este impar, deci o nucă rămâne în plus. Dacă mai primesc una, au treizeci și opt!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un număr par se împarte în două grupe egale. Treizeci și opt înseamnă nouăsprezece plus nouăsprezece. Fiecare frate primește câte nouăsprezece nuci.', s: { creta: ['37: cifra unităților 7 → impar', '!38 = 19 + 19'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum recunoaștem numerele pare și impare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Numere pare și impare', randuri: ['Par: facem perechi și nu rămâne nimic.', 'Impar: rămâne unul fără pereche.', 'Ne uităm doar la cifra unităților.', 'Cifre pare: 0, 2, 4, 6, 8. Cifre impare: 1, 3, 5, 7, 9.', 'Pe axă, par și impar vin pe rând.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uită-te la cifra unităților: zero, doi, patru, șase sau opt înseamnă par.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('26 este…', 'Douăzeci și șase este par sau impar?', 'par', ['impar']),
    b('71 este…', 'Șaptezeci și unu este par sau impar?', 'impar', ['par']),
    b('Care număr este par?', null, 90, [45, 13]),
    // mediu
    e('Care număr este impar?', null, 609, [416, 850, 222], 'Nu te uita la prima cifră, ci la ultima.'),
    e('4▢ este impar. Ce cifră poate fi ▢?', 'Un număr de două cifre începe cu patru și este impar. Ce cifră poate avea la unități?', 7, [2, 0], 'Un număr impar se termină cu unu, trei, cinci, șapte sau nouă.'),
    e('Ce număr impar urmează după 199?', 'Care este următorul număr impar după o sută nouăzeci și nouă?', 201, [200, 198], 'Numerele impare sar din doi în doi.'),
    // de gândire
    e('Cel mai mic număr par de trei cifre este…', 'Care este cel mai mic număr par de trei cifre?', 100, [102, 101], 'Care este cel mai mic număr de trei cifre? Verifică dacă este par.'),
    e('Câte numere pare sunt de la 1 la 10?', 'Câte numere pare sunt de la unu la zece?', 5, [4, 10], 'Numără din doi în doi: doi, patru, și așa mai departe.'),
  ];
}

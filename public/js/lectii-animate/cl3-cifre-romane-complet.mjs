// Matematică, clasa a III-a (varianta Completă): cifrele romane I, V, X: cifre romane și cifre arabe, nu există zero,
// repetarea de cel mult trei ori (V nu se repetă), adunarea la dreapta, scăderea la stânga (un singur I, doar în fața lui V și X),
// scrierea pe bucăți (zeci, apoi unități) până la 39, citirea pe grupuri, capcanele (stânga/dreapta, patru semne la rând, VX),
// aplicații: ceasul, secolele, clasa, luna din dată, calcule cu numere scrise roman. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-cifre-romane-complet', baza: 'cl3-cifre-romane', titlu: 'Cifrele romane I, V, X', icon: '🏛️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-cifre-romane-i-v-x'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ROMANE = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
// cadranul unui ceas cu cifre romane
const ceas = () => [
  { k: 'ceas', e: '🕰️', m: 80, x: 312, y: 195 },
  ...ROMANE.map((w, i) => {
    const a = ((i + 1) / 12) * 2 * Math.PI - Math.PI / 2;
    return { k: `o${i}`, w, m: 26, c: '#fde68a', x: Math.round(312 + 150 * Math.cos(a)), y: Math.round(195 + 145 * Math.sin(a)) };
  }),
];
const rom = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, bg: '#fffbea', m: 48, x, y, ...alt });
// o listă de egalități scrise pe cartonașe, pe două coloane
const lista = (randuri, lum = []) => randuri.map((w, i) => ({ k: `r${i}`, w, box: true, bg: lum.includes(i) ? '#fde68a' : '#fffbea', m: 28, x: i % 2 ? 460 : 164, y: 70 + Math.floor(i / 2) * 85, lumina: lum.includes(i) }));
const SEMNE = [rom('i', 'I', 150, 140, '1'), rom('v', 'V', 312, 140, '5'), rom('x', 'X', 474, 140, '10')];
const gresit = (k, w, x, y) => ({ k, w, box: true, bg: '#fecaca', m: 40, x, y, tai: true });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg cifrele romane: cum le citim, cum le scriem și unde le întâlnim.' },
  { c: 'C', poza: 'gandeste', t: 'Am văzut niște cifre ciudate pe ceasul bunicii. Seamănă cu literele!', s: { obiecte: ceas() } },
  { c: 'B', poza: 'arata', t: 'Exact! Romanii din vechime scriau numerele cu semne care seamănă cu literele noastre. Cifrele pe care le folosim noi în fiecare zi se numesc cifre arabe.', s: { obiecte: [rom('a7', '7', 200, 140, 'cifre arabe'), rom('r7', 'VII', 424, 140, 'cifre romane')] } },
  { c: 'B', poza: 'arata', t: 'Azi folosim trei semne romane. Bețișorul valorează unu. Semnul ca o palmă deschisă, cu degetul mare depărtat, valorează cinci. Semnul cu două linii încrucișate valorează zece.', s: { obiecte: [...SEMNE, { k: 'mana', e: '🖐️', m: 60, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'Un lucru curios: romanii nu aveau cifra zero. Cu cifre romane nu putem scrie zero, ci doar numere de la unu în sus.', s: { obiecte: [...SEMNE, gresit('zero', '0', 312, 280)] } },
  { c: 'B', q: { text: 'X = ?', rostit: 'Cât valorează semnul cu două linii încrucișate, care seamănă cu litera iks?', var: [10, 5, 1], corect: 10, bine: 'Bravo! Semnul cu liniile încrucișate valorează zece.', rau: 'Bețișorul valorează unu, palma deschisă cinci, iar semnul cu liniile încrucișate valorează zece.' }, s: { obiecte: [rom('q', 'X', 312, 140)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima regulă: un semn se poate repeta de cel mult trei ori la rând, iar valorile se adună. Doi se scrie cu două bețișoare, trei cu trei bețișoare. Douăzeci are două semne de zece.', s: { obiecte: lista(['II = 1 + 1 = 2', 'III = 1 + 1 + 1 = 3', 'XX = 10 + 10 = 20', 'XXX = 10 + 10 + 10 = 30']) } },
  { c: 'B', poza: 'arata', t: 'Semnul pentru cinci nu se repetă niciodată. Două semne de cinci ar face zece, iar pentru zece avem deja semnul lui.', s: { obiecte: [gresit('vv', 'VV', 200, 140), rom('x10', 'X', 424, 140, '10')] } },
  { c: 'B', q: { text: 'XXX = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Sunt trei semne de zece.', var: [30, 3, 20], corect: 30, bine: 'Bravo! Zece plus zece plus zece egal treizeci.', rau: 'Fiecare semn valorează zece. Zece plus zece plus zece fac treizeci.' }, s: { obiecte: [rom('q', 'XXX', 312, 140)] } },
  { c: 'B', poza: 'arata', t: 'A doua regulă: când un semn mai mic stă la dreapta unuia mai mare, îl adunăm. Așa scriem șase, adică cinci și unu, sau doisprezece, adică zece și doi.', s: { obiecte: lista(['VI = 5 + 1 = 6', 'VII = 5 + 2 = 7', 'XII = 10 + 2 = 12', 'XV = 10 + 5 = 15']) } },
  { c: 'B', poza: 'arata', t: 'La dreapta pot sta mai multe semne mici. Șaptesprezece înseamnă zece, apoi cinci, apoi doi. Le adunăm pe toate, de la stânga la dreapta.', s: { obiecte: [rom('q', 'XVII', 312, 120)], creta: ['XVII = 10 + 5 + 1 + 1 = 17'], cretaY: 250 } },
  { c: 'B', q: { text: 'XXVIII = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Adună semnele de la stânga la dreapta.', var: [28, 23, 32], corect: 28, bine: 'Corect! Două semne de zece fac douăzeci, apoi cinci și încă trei. Douăzeci și opt.', rau: 'Adunăm: zece plus zece fac douăzeci, plus cinci, douăzeci și cinci, plus trei bețișoare, douăzeci și opt.' }, s: { obiecte: [rom('q', 'XXVIII', 312, 140)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și cum scriu patru? Patru bețișoare nu am voie, ar fi mai mult de trei!' },
  { c: 'B', poza: 'arata', t: 'Aici vine a treia regulă: bețișorul pus la stânga lui cinci sau a lui zece se scade. Patru este cinci minus unu, iar nouă este zece minus unu.', s: { obiecte: lista(['IV = 5 − 1 = 4', 'IX = 10 − 1 = 9'], [0, 1]) } },
  { c: 'B', poza: 'arata', t: 'La stânga poate sta un singur bețișor. Opt nu se scrie cu două bețișoare în fața lui zece, ci ca cinci și încă trei.', s: { obiecte: [gresit('iix', 'IIX', 180, 140), rom('viii', 'VIII', 444, 140, '5 + 3 = 8')] } },
  { c: 'B', q: { text: 'IX = ?', rostit: 'Ce număr este scris pe tablă? Uită-te bine unde stă bețișorul!', var: [9, 11, 10], corect: 9, bine: 'Bravo! Bețișorul stă la stânga lui zece, deci îl scădem: zece minus unu egal nouă.', rau: 'Bețișorul stă la stânga lui zece, deci îl scădem: zece minus unu egal nouă.' }, s: { obiecte: [rom('q', 'IX', 312, 140)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum scriem noi. Numerele mai mari le scriem pe bucăți: întâi zecile, apoi unitățile. Douăzeci și patru înseamnă două semne de zece, apoi patru, scris ca bețișor în fața lui cinci.', s: { obiecte: [], creta: ['24 = 20 + 4', '20 = XX     4 = IV', '!24 = XXIV'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Acum scrii tu treizeci și nouă. Cum desfaci numărul?', s: { creta: ['39 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Desfac: treizeci plus nouă. Treizeci înseamnă trei semne de zece. Nouă este bețișorul în fața lui zece.', s: { creta: ['39 = 30 + 9', '30 = XXX     9 = IX', '!39 = XXXIX'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Treizeci și nouă este cel mai mare număr pe care îl putem scrie doar cu aceste trei semne, respectând regulile. Pentru patruzeci, romanii foloseau alt semn, pe care îl înveți în clasa a patra.' },
  { c: 'B', poza: 'arata', t: 'La citire facem invers: împărțim numărul în grupuri. La douăzeci și nouă, scris roman, vedem întâi două semne de zece, apoi bețișorul în fața lui zece, adică nouă.', s: { obiecte: [rom('g1', 'XX', 230, 120, '20', { bg: '#bfdbfe' }), rom('g2', 'IX', 394, 120, '9', { bg: '#fed7aa' })], creta: ['XXIX = 20 + 9 = 29'], cretaY: 260 } },
  { c: 'B', q: { text: 'XXXIV = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Împarte-l în grupuri.', var: [34, 36, 26], corect: 34, bine: 'Bravo! Trei semne de zece fac treizeci, iar bețișorul în fața lui cinci face patru. Treizeci și patru.', rau: 'Grupurile sunt: trei semne de zece, adică treizeci, apoi bețișor în fața lui cinci, adică patru. Treizeci și patru.' }, s: { obiecte: [rom('q', 'XXXIV', 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'Câte semne romane folosim ca să scriem 18?', rostit: 'De câte semne avem nevoie ca să scriem optsprezece cu cifre romane?', var: [5, 4, 3], corect: 5, bine: 'Corect! Optsprezece este zece, cinci și trei bețișoare: cinci semne în total.', rau: 'Optsprezece înseamnă zece, apoi cinci, apoi trei bețișoare. Numărăm: unu, doi, trei, patru, cinci semne.' }, s: { obiecte: [], creta: ['18 = 10 + 5 + 3'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: confundăm stânga cu dreapta. Un bețișor la dreapta lui zece înseamnă unsprezece. Același bețișor la stânga lui zece înseamnă nouă.', s: { obiecte: [rom('a', 'XI', 180, 140, '10 + 1 = 11'), rom('b', 'IX', 444, 140, '10 − 1 = 9')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: patru semne la fel, la rând. Pe unele ceasuri vechi, patru apare cu patru bețișoare. E un obicei al ceasornicarilor, dar la școală scriem patru ca bețișor în fața lui cinci.', s: { obiecte: [rom('c4', 'IIII', 180, 140, 'pe unele ceasuri'), rom('s4', 'IV', 444, 140, 'la școală', { bg: '#bbf7d0' })] } },
  { c: 'B', q: { text: 'Ion a scris 19 așa: XVIIII. Este corect?', rostit: 'Ion a scris nouăsprezece așa: zece, cinci și patru bețișoare. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Patru bețișoare la rând nu sunt voie. Nouăsprezece se scrie zece, apoi nouă, adică bețișor în fața lui zece.', rau: 'Nu este corect: patru bețișoare la rând nu sunt voie. Nouăsprezece se scrie zece, apoi nouă, adică bețișor în fața lui zece.' }, s: { obiecte: [gresit('q', 'XVIIII', 200, 140), rom('ok', 'XIX', 444, 140, '10 + 9 = 19', { bg: '#bbf7d0' })] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: scădem cu semnul greșit. Doar bețișorul se pune în fața lui cinci și a lui zece. Semnul pentru cinci nu stă niciodată în fața lui zece: cinci se scrie direct, cu semnul lui.', s: { obiecte: [gresit('vx', 'VX', 200, 140), rom('v5', 'V', 444, 140, '5', { bg: '#bbf7d0' })] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Unde întâlnim cifrele romane? Pe ceasuri, la capitolele unor cărți și la secole. Noi trăim în secolul douăzeci și unu. Chiar și clasa ta se scrie așa: clasa a treia, cu trei bețișoare.', s: { obiecte: [rom('s', 'secolul XXI', 312, 80, undefined, { m: 34 }), rom('c', 'clasa a III-a', 312, 180, undefined, { m: 34 }), rom('k', 'Capitolul VII', 312, 280, undefined, { m: 34 })] } },
  { c: 'B', poza: 'arata', t: 'Uneori, într-o dată, luna se scrie cu cifre romane. Decembrie este a douăsprezecea lună a anului. Ziua Națională a României, întâi decembrie, se poate scrie așa.', s: { obiecte: [rom('d', '1.XII', 312, 120, 'întâi decembrie', { m: 44 })], creta: ['XII = 10 + 2 = 12, luna a douăsprezecea'], cretaY: 260 } },
  { c: 'B', q: { text: 'Ce lună este a IX-a?', rostit: 'Ce lună a anului se scrie cu bețișor în fața lui zece?', var: ['septembrie', 'noiembrie', 'iulie'], corect: 'septembrie', bine: 'Bravo! Bețișor în fața lui zece înseamnă nouă, iar a noua lună este septembrie.', rau: 'Bețișorul în fața lui zece înseamnă nouă. A noua lună a anului este septembrie.' }, s: { creta: [], obiecte: [rom('q', 'IX', 312, 140, 'luna a ?-a')] } },
  { c: 'B', q: { text: 'XII + VIII = ?', rostit: 'Transformă în cifre arabe cele două numere de pe tablă și adună-le. Cât fac?', var: [20, 18, 14], corect: 20, bine: 'Corect! Doisprezece plus opt egal douăzeci. Cu cifre romane, douăzeci se scrie cu două semne de zece.', rau: 'Primul număr este doisprezece, al doilea este opt. Doisprezece plus opt egal douăzeci.' }, s: { obiecte: [rom('a', 'XII', 180, 140, '?'), rom('b', 'VIII', 444, 140, '?')], creta: ['XII + VIII = ?'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Repet un semn de cel mult trei ori. Semnul mic la dreapta îl adun, bețișorul la stânga îl scad. Numerele mari le scriu pe bucăți.', s: { obiecte: ceas(), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile cifrelor romane.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cifrele romane', randuri: ['I = 1, V = 5, X = 10. Cifra zero nu există.', 'Același semn se scrie de cel mult trei ori la rând; semnul pentru 5 nu se repetă.', 'Semnul mai mic la dreapta se adună: 5 și 1 fac 6.', 'Un singur bețișor la stânga lui 5 sau 10 se scade: așa scriem 4 și 9.', 'Numerele mari le scriem pe bucăți: întâi zecile, apoi unitățile.'] } } },
  FINAL,
];

export function exercitii() {
  const R = 'Ce număr este scris cu cifre romane pe ecran?';
  const e = (q, rostit, corect, alte, ajutor = 'I înseamnă unu, V cinci, X zece. Semnul mai mic la dreapta se adună, bețișorul la stânga se scade.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('VIII = ?', R, 8, [3, 13]),
    b('IV = ?', R, 4, [6, 5]),
    b('XIX = ?', R, 19, [21, 11]),
    // mediu
    e('XXXVI = ?', R, 36, [34, 31], 'Împarte în grupuri: întâi zecile, apoi restul.'),
    e('Câte semne romane folosim ca să scriem 27?', 'De câte semne avem nevoie ca să scriem douăzeci și șapte cu cifre romane?', 5, [4, 6], 'Desfă numărul: întâi zecile, apoi unitățile. Apoi numără semnele.'),
    e('Care este mai mare: XIV sau XVI? Alege valoarea lui.', 'Pe ecran sunt două numere scrise cu cifre romane. Care este mai mare? Alege valoarea lui.', 16, [14], 'Transformă ambele numere în cifre arabe, apoi compară-le.'),
    // de gândire
    e('XXIV − IX = ?', 'Transformă în cifre arabe cele două numere de pe ecran și scade-le. Cât fac?', 15, [13, 33], 'Primul număr are două semne de zece și un patru. Al doilea este nouă.'),
    e('Cel mai mare număr scris cu exact 3 semne romane (doar I, V, X)', 'Care este cel mai mare număr pe care îl putem scrie cu exact trei semne romane, folosind doar unu, cinci și zece?', 30, [38, 27], 'Folosește semnul cu cea mai mare valoare de câte ori ai voie.'),
  ];
}

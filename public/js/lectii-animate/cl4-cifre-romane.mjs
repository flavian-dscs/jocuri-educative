// Matematică, clasa a IV-a: Cifrele romane I, V, X, L, C, D, M: cele patru semne noi (L, C, D, M), repetarea (I, X, C, M de cel mult
// trei ori; V, L, D niciodată), adunarea la dreapta și scăderea la stânga (XL, XC, CD, CM), scrierea pe ordine (mii, sute, zeci,
// unități), citirea pe grupuri, cifrele romane ca numerale ordinale (clasa, secolul, regele, luna din dată). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-cifre-romane', titlu: 'Cifrele romane I, V, X, L, C, D, M', icon: '🏛️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-cifre-romane'] };
export const CAPITOLE = ['Pornim', 'Semnele noi', 'Scriem pe ordine', 'Unde le folosim', 'Regula'];

const rom = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, bg: '#fffbea', m: 48, x, y, ...alt });
// cele șapte semne romane, cu valoarea dedesubt; `noi` = luminăm semnele învățate azi
const SEMNE = [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100'], ['D', '500'], ['M', '1 000']];
const semne = (noi = false) => SEMNE.map(([w, l], i) => rom(`s${w}`, w, 78 + i * 78, 130, l, { m: 40, bg: noi && i > 2 ? '#fde68a' : '#fffbea', lumina: noi && i > 2 }));
// o listă de egalități scrise pe cartonașe, pe două coloane
const lista = (randuri, lum = []) => randuri.map((w, i) => ({ k: `r${i}`, w, box: true, bg: lum.includes(i) ? '#fde68a' : '#fffbea', m: 28, x: i % 2 ? 460 : 164, y: 70 + Math.floor(i / 2) * 85, lumina: lum.includes(i) }));
// trei scrieri ale aceluiași număr, pe cartonașe numite primul, al doilea, al treilea
const LOCURI = ['primul', 'al doilea', 'al treilea'];
const trei = (scrieri) => scrieri.map((w, i) => rom(`t${i}`, w, 130 + i * 182, 150, LOCURI[i], { m: 40 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai scris cu cifre romane numere până la treizeci și nouă. Azi învățăm încă patru semne și ajungem până la numere de câteva mii!' },
  { c: 'C', poza: 'gandeste', t: 'Cu bețișorul, cu semnul pentru cinci și cu cel pentru zece nu pot scrie patruzeci. Mi-ar trebui patru semne de zece, iar asta nu am voie!' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate. De aceea romanii aveau semne și pentru numerele mari. Pe lângă cele trei pe care le știi, azi învățăm încă patru.', s: { obiecte: semne(), creta: [] } },

  // Semnele noi
  { cap: 1, c: 'B', poza: 'arata', t: 'Semnul ca litera L valorează cincizeci. Litera C valorează o sută, litera D cinci sute, iar litera M o mie.', s: { obiecte: semne(true), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un ajutor de memorie: litera C ne amintește de cuvântul latinesc centum, adică o sută, ca în cuvântul centimetru. Litera M ne amintește de mille, adică o mie, ca în cuvântul mileniu.', s: { obiecte: [rom('c', 'C', 200, 130, '100', { bg: '#fde68a' }), rom('m', 'M', 424, 130, '1 000', { bg: '#fde68a' })], creta: ['centum = o sută', 'mille = o mie'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Regulile din clasa a treia rămân aceleași. Un semn mai mic, pus la dreapta unuia mai mare, se adună. Așa scriem șaizeci, o sută cincizeci, șase sute sau o mie cinci sute.', s: { obiecte: lista(['LX = 50 + 10 = 60', 'CL = 100 + 50 = 150', 'DC = 500 + 100 = 600', 'MD = 1 000 + 500 = 1 500']), creta: [] } },
  { c: 'B', q: { text: 'CLX = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Semnele mai mici stau toate la dreapta.', var: [160, 140, 610], corect: 160, bine: 'Bravo! O sută, plus cincizeci, plus zece fac o sută șaizeci.', rau: 'Semnele sunt așezate de la cel mai mare la cel mai mic, deci le adunăm: o sută plus cincizeci plus zece fac o sută șaizeci.' }, s: { obiecte: [rom('q', 'CLX', 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Semnele pentru unu, zece, o sută și o mie se pot repeta de cel mult trei ori. Semnele pentru cinci, cincizeci și cinci sute nu se repetă niciodată: pentru dublul lor avem deja alt semn.', s: { obiecte: lista(['CCC = 300', 'MMM = 3 000', 'LL ✗  →  C = 100', 'DD ✗  →  M = 1 000'], [2, 3]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un semn mai mic pus la stânga se scade. Știi deja patru și nouă. La fel scriem patruzeci, nouăzeci, patru sute și nouă sute.', s: { obiecte: lista(['XL = 50 − 10 = 40', 'XC = 100 − 10 = 90', 'CD = 500 − 100 = 400', 'CM = 1 000 − 100 = 900'], [0, 1, 2, 3]), creta: [] } },
  { c: 'B', q: { text: 'XC = ?', rostit: 'Ce număr este scris pe tablă? Uită-te bine unde stă semnul pentru zece!', var: [90, 110, 40], corect: 90, bine: 'Corect! Zece stă la stânga lui o sută, deci îl scădem: o sută minus zece egal nouăzeci.', rau: 'Semnul pentru zece stă la stânga semnului pentru o sută, deci îl scădem: o sută minus zece egal nouăzeci.' }, s: { obiecte: [rom('q', 'XC', 312, 140)], creta: [] } },

  // Scriem pe ordine
  { cap: 2, c: 'B', poza: 'arata', t: 'Un număr mare îl scriem pe ordine: întâi miile, apoi sutele, zecile și unitățile. Luăm anul o mie nouă sute nouăzeci. Îl desfacem în o mie, nouă sute și nouăzeci.', s: { obiecte: [], creta: ['1990 = 1 000 + 900 + 90'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'O mie se scrie cu litera M. Nouă sute este o sută în fața lui o mie. Nouăzeci este zece în fața lui o sută. Lipim bucățile și obținem o mie nouă sute nouăzeci, scris cu cifre romane.', s: { creta: ['1990 = 1 000 + 900 + 90', '1 000 = M    900 = CM    90 = XC', '!1990 = MCMXC'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Încerc eu cu anul două mii douăzeci și patru! Două mii înseamnă de două ori litera M. Douăzeci este de două ori zece, iar patru este bețișorul în fața lui cinci.', s: { creta: ['2024 = 2 000 + 20 + 4', '2 000 = MM    20 = XX    4 = IV', '!2024 = MMXXIV'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Aici nu avem sute, așa că pentru ele nu scriem nimic. Cu cifre romane nu există zero: un ordin gol pur și simplu lipsește.' },
  { c: 'B', q: { text: 'CDXLV = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Împarte-l în grupuri: sute, zeci, unități.', var: [445, 665, 455], corect: 445, bine: 'Bravo! Grupurile sunt: patru sute, patruzeci și cinci. Împreună fac patru sute patruzeci și cinci.', rau: 'Împărțim în grupuri: o sută în fața lui cinci sute înseamnă patru sute, zece în fața lui cincizeci înseamnă patruzeci, apoi cinci. Patru sute patruzeci și cinci.' }, s: { obiecte: [rom('q', 'CDXLV', 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'Cum scriem 40 cu cifre romane?', rostit: 'Care cartonaș arată patruzeci scris corect cu cifre romane?', var: ['al doilea', 'primul', 'al treilea'], corect: 'al doilea', bine: 'Corect! Patruzeci este cincizeci minus zece, deci zece stă în fața lui cincizeci. Patru semne de zece la rând nu sunt voie.', rau: 'Primul cartonaș are patru semne de zece la rând, ceea ce nu e voie. Al treilea înseamnă cincizeci plus zece, adică șaizeci. Patruzeci este zece în fața lui cincizeci.' }, s: { obiecte: trei(['XXXX', 'XL', 'LX']), creta: [] } },

  // Unde le folosim
  { cap: 3, c: 'B', poza: 'arata', t: 'Cifrele romane arată, de obicei, locul într-o ordine. Spunem clasa a patra, secolul al douăzeci și unulea, capitolul al șaptelea. Le citim ca numerale ordinale.', s: { obiecte: [rom('a', 'clasa a IV-a', 312, 70, undefined, { m: 34 }), rom('b', 'secolul al XXI-lea', 312, 170, undefined, { m: 34 }), rom('c', 'capitolul al VII-lea', 312, 270, undefined, { m: 34 })], creta: [] } },
  { c: 'B', q: { text: 'Carol I a fost primul rege al României. Cum citim numele lui?', rostit: 'Carol, urmat de bețișorul pentru unu, a fost primul rege al României. Cum citim numele lui?', var: ['Carol întâi', 'Carol unu'], corect: 'Carol întâi', bine: 'Bravo! La regi, cifra romană arată al câtelea rege cu acest nume a fost. O citim ca numeral ordinal: Carol întâi.', rau: 'La regi, cifra romană arată un loc în ordine, deci o citim ca numeral ordinal: Carol întâi, adică primul cu acest nume.' }, s: { obiecte: [{ k: 'rege', e: '👑', m: 70, x: 312, y: 80 }, rom('q', 'Carol I', 312, 210)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Și în date, luna se scrie uneori cu cifre romane. Întâi decembrie o mie nouă sute optsprezece este ziua Marii Uniri. Decembrie este a douăsprezecea lună.', s: { obiecte: [rom('d', '1.XII.1918', 312, 120, 'Ziua Marii Uniri', { m: 44 })], creta: ['XII = 10 + 2 = 12 → luna a douăsprezecea'], cretaY: 260 } },
  { c: 'B', q: { text: 'Secolul al XIX-lea. Al câtelea secol este?', rostit: 'Ce număr este scris cu cifre romane în numele secolului de pe tablă?', var: [19, 21, 11], corect: 19, bine: 'Corect! Zece, apoi bețișorul în fața lui zece, adică nouă. Este secolul al nouăsprezecelea.', rau: 'Avem zece, apoi bețișorul în fața lui zece, adică nouă. Zece plus nouă fac nouăsprezece: secolul al nouăsprezecelea.' }, s: { obiecte: [rom('q', 'secolul al XIX-lea', 312, 140, undefined, { m: 40 })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Scriem numărul pe ordine: miile, sutele, zecile, unitățile. Semnul mic la dreapta se adună, la stânga se scade.', s: { obiecte: semne(), creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile cifrelor romane.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cifrele romane', randuri: ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000.', 'Semnele pentru 1, 10, 100 și 1 000 se repetă de cel mult trei ori.', 'Semnele pentru 5, 50 și 500 nu se repetă.', 'Semnul mai mic la dreapta se adună, la stânga se scade.', 'Scriem pe ordine: miile, sutele, zecile, unitățile.'] } } },
  FINAL,
];

export function exercitii() {
  const R = 'Ce număr este scris cu cifre romane pe ecran?';
  const e = (q, rostit, corect, alte, ajutor = 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000. Semnul mai mic la dreapta se adună, la stânga se scade.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('LXX = ?', R, 70, [30, 120]),
    e('CM = ?', R, 900, ['1 100', 100]),
    e('Anul MMXXV este anul…', 'Ce an este scris cu cifre romane pe ecran?', 2025, [2015, 2050], 'Două semne de o mie, două de zece, apoi semnul pentru cinci.'),
    e('Câte semne romane folosim ca să scriem 1990?', 'Câte semne folosim ca să scriem o mie nouă sute nouăzeci cu cifre romane?', 5, [4, 7], 'Desfă numărul pe ordine: o mie, nouă sute, nouăzeci. Scrie fiecare bucată, apoi numără semnele.'),
    e('Cum scriem 90 cu cifre romane? Prima: LXXXX. A doua: XC. A treia: CX.', 'Pe ecran sunt trei scrieri ale numărului nouăzeci cu cifre romane. Care este corectă?', 'a doua', ['prima', 'a treia'], 'Nouăzeci este o sută minus zece.'),
    e('Ce semn roman nu se repetă niciodată?', null, 'D', ['C', 'M'], 'Semnele pentru cinci, cincizeci și cinci sute nu se repetă.'),
  ];
}

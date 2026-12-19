// Matematică, clasa a IV-a (varianta Completă): Cifrele romane I, V, X, L, C, D, M: recapitularea regulilor din clasa a III-a,
// cele patru semne noi și legătura dintre semne (× 5, × 2), repetarea (I, X, C, M de cel mult trei ori; V, L, D niciodată),
// cele șase perechi care se scad (IV, IX, XL, XC, CD, CM) și regula exactă a scăderii, transcrierea pe ordine cu probă (citirea înapoi),
// citirea pe grupuri, capcanele (IC, IL, VC, patru semne la rând, aceleași semne în altă ordine), cel mai mare număr (3 999),
// aplicații: numerale ordinale (clasa, secolul, regele), luna din dată, calcule cu numere scrise roman. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-cifre-romane-complet', baza: 'cl4-cifre-romane', titlu: 'Cifrele romane I, V, X, L, C, D, M', icon: '🏛️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-cifre-romane'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const rom = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, bg: '#fffbea', m: 48, x, y, ...alt });
const gresit = (k, w, x, y, l) => ({ k, w, l, box: true, bg: '#fecaca', m: 40, x, y, tai: true });
const bun = (k, w, x, y, l) => rom(k, w, x, y, l, { m: 40, bg: '#bbf7d0' });
// cele șapte semne romane, cu valoarea dedesubt; `noi` = luminăm semnele învățate în clasa a IV-a
const SEMNE = [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100'], ['D', '500'], ['M', '1 000']];
const semne = (noi = false, y = 130) => SEMNE.map(([w, l], i) => rom(`s${w}`, w, 78 + i * 78, y, l, { m: 40, bg: noi && i > 2 ? '#fde68a' : '#fffbea', lumina: noi && i > 2 }));
// o listă de egalități scrise pe cartonașe, pe două coloane
const lista = (randuri, lum = []) => randuri.map((w, i) => ({ k: `r${i}`, w, box: true, bg: lum.includes(i) ? '#fde68a' : '#fffbea', m: 28, x: i % 2 ? 460 : 164, y: 70 + Math.floor(i / 2) * 85, lumina: lum.includes(i) }));
// trei scrieri ale aceluiași număr, pe cartonașe numite primul, al doilea, al treilea
const LOCURI = ['primul', 'al doilea', 'al treilea'];
const trei = (scrieri) => scrieri.map((w, i) => rom(`t${i}`, w, 130 + i * 182, 150, LOCURI[i], { m: 34 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg toate cele șapte cifre romane: cum scriem numere de câteva mii, ce greșeli ne pândesc și unde le folosim.' },
  { c: 'C', poza: 'gandeste', t: 'Știu deja trei semne romane: bețișorul, semnul pentru cinci și cel pentru zece. Dar cu ele ajung doar până la treizeci și nouă.' },
  { c: 'B', poza: 'arata', t: 'Să ne amintim regulile. Cifrele romane nu au zero. Un semn se repetă de cel mult trei ori. Semnul mai mic pus la dreapta se adună, iar cel pus la stânga se scade.', s: { obiecte: lista(['XXIV = 20 + 4 = 24', 'XXXVI = 30 + 6 = 36', 'XI = 10 + 1 = 11', 'IX = 10 − 1 = 9'], [2, 3]), creta: [] } },
  { c: 'B', q: { text: 'XXXIX = ?', rostit: 'Să încălzim mintea. Ce număr este scris pe tablă cu cifre romane?', var: [39, 41, 31], corect: 39, bine: 'Bravo! Trei semne de zece fac treizeci, iar bețișorul în fața lui zece înseamnă nouă. Treizeci și nouă.', rau: 'Împărțim în grupuri: trei semne de zece, adică treizeci, apoi bețișorul în fața lui zece, adică nouă. Treizeci și nouă.' }, s: { obiecte: [rom('q', 'XXXIX', 312, 140)], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru numerele mari, romanii aveau încă patru semne. Semnul ca litera L valorează cincizeci, litera C o sută, litera D cinci sute, iar litera M o mie.', s: { obiecte: semne(true), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Privește valorile în ordine. De la unu la cinci înmulțim cu cinci, de la cinci la zece înmulțim cu doi, și tot așa, pe rând. Fiecare semn pentru cinci, cincizeci sau cinci sute stă la jumătatea drumului.', s: { obiecte: semne(false, 90), creta: ['1 → 5 → 10 → 50 → 100 → 500 → 1 000', '× 5, × 2, × 5, × 2, × 5, × 2'], cretaY: 220 } },
  { c: 'B', q: { text: 'D = ?', rostit: 'Cât valorează semnul care seamănă cu litera D?', var: [500, 50, '1 000'], corect: 500, bine: 'Corect! Litera D valorează cinci sute, adică jumătate dintr-o mie.', rau: 'Litera L valorează cincizeci, litera M o mie, iar litera D cinci sute, la jumătatea drumului dintre o sută și o mie.' }, s: { obiecte: [rom('q', 'D', 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Semnele pentru unu, zece, o sută și o mie se pot repeta de cel mult trei ori. Semnele pentru cinci, cincizeci și cinci sute nu se repetă niciodată, pentru că dublul lor are deja un semn.', s: { obiecte: lista(['CCC = 300', 'MMM = 3 000', 'LL ✗  →  C = 100', 'DD ✗  →  M = 1 000'], [2, 3]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Când semnele stau de la cel mai mare la cel mai mic, le adunăm pe toate. Uite un număr care folosește fiecare semn o singură dată: o mie șase sute șaizeci și șase.', s: { obiecte: [rom('q', 'MDCLXVI', 312, 80)], creta: ['= 1 000 + 500 + 100 + 50 + 10 + 5 + 1', '!= 1 666'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Când un semn mai mic stă la stânga, îl scădem. Există exact șase astfel de perechi. Pe primele două le știi din clasa a treia.', s: { obiecte: lista(['IV = 4', 'IX = 9', 'XL = 40', 'XC = 90', 'CD = 400', 'CM = 900'], [2, 3, 4, 5]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Regula exactă: doar semnele pentru unu, zece și o sută pot sta la stânga, și numai în fața următoarelor două semne mai mari. Iar la stânga stă un singur semn, nu două.', s: { obiecte: [], creta: ['I în fața lui V sau X', 'X în fața lui L sau C', 'C în fața lui D sau M'], cretaY: 110 } },
  { c: 'B', q: { text: 'CD = ?', rostit: 'Ce număr este scris pe tablă? Uită-te bine unde stă semnul pentru o sută!', var: [400, 600, 104], corect: 400, bine: 'Bravo! O sută stă la stânga lui cinci sute, deci o scădem: cinci sute minus o sută egal patru sute.', rau: 'Semnul pentru o sută stă la stânga semnului pentru cinci sute, deci îl scădem: cinci sute minus o sută egal patru sute.' }, s: { obiecte: [rom('q', 'CD', 312, 140)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Transcriem un număr în patru pași: îl desfacem pe ordine, scriem fiecare ordin, lipim bucățile și facem proba. Luăm anul o mie opt sute cincizeci și nouă, anul Unirii Principatelor.', s: { obiecte: [], creta: ['1859 = 1 000 + 800 + 50 + 9', '1 000 = M    800 = DCCC', '50 = L    9 = IX', '!1859 = MDCCCLIX'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Acum proba: citim înapoi, pe grupuri. O mie, apoi cinci sute și trei sute, adică opt sute, apoi cincizeci, apoi nouă. Am obținut din nou o mie opt sute cincizeci și nouă, deci am scris corect.', s: { obiecte: [rom('g1', 'M', 130, 120, '1 000', { bg: '#bfdbfe' }), rom('g2', 'DCCC', 270, 120, '800', { bg: '#fed7aa' }), rom('g3', 'L', 400, 120, '50', { bg: '#bbf7d0' }), rom('g4', 'IX', 510, 120, '9', { bg: '#ddd6fe' })], creta: ['proba: 1 000 + 800 + 50 + 9 = 1859'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Acum scrii tu patru sute patruzeci și patru. Cum desfaci numărul?', s: { obiecte: [], creta: ['444 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Desfac: patru sute, patruzeci și patru. Patru sute este o sută în fața lui cinci sute. Patruzeci este zece în fața lui cincizeci. Patru este bețișorul în fața lui cinci.', s: { creta: ['444 = 400 + 40 + 4', '400 = CD    40 = XL    4 = IV', '!444 = CDXLIV'], cretaY: 110 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Observă că fiecare ordin se scrie separat, cu semnele lui. Proba: patru sute, patruzeci, patru. Se potrivește!' },
  { c: 'B', q: { text: 'Cum scriem 2 900 cu cifre romane?', rostit: 'Care cartonaș arată două mii nouă sute scris corect cu cifre romane?', var: ['al doilea', 'primul', 'al treilea'], corect: 'al doilea', bine: 'Corect! Două mii înseamnă de două ori litera M, iar nouă sute este o sută în fața lui o mie.', rau: 'Primul cartonaș are patru semne de o sută la rând, ceea ce nu e voie. Al treilea începe cu o sută în fața lui o mie, adică nouă sute, și abia apoi miile. Scriem întâi miile, apoi nouă sute.' }, s: { obiecte: trei(['MMDCCCC', 'MMCM', 'CMMM']), creta: [] } },
  { c: 'B', q: { text: 'MMCDLXXVIII = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane? Împarte-l în grupuri: mii, sute, zeci, unități.', var: ['2 478', '2 678', '2 488'], corect: '2 478', bine: 'Bravo! Două mii, patru sute, șaptezeci și opt: două mii patru sute șaptezeci și opt.', rau: 'Grupurile sunt: două semne de o mie, adică două mii; o sută în fața lui cinci sute, adică patru sute; cincizeci și două de zece, adică șaptezeci; apoi opt.' }, s: { obiecte: [rom('q', 'MMCDLXXVIII', 312, 140, undefined, { m: 44 })], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: scădem peste prea multe semne. Nouăzeci și nouă nu se scrie cu bețișorul în fața lui o sută. Îl scriem pe ordine: nouăzeci, apoi nouă.', s: { obiecte: [gresit('a', 'IC', 180, 140, 'nu e voie'), bun('b', 'XCIX', 444, 140, '90 + 9 = 99')], creta: [] } },
  { c: 'B', q: { text: 'Ana a scris 49 așa: IL. Este corect?', rostit: 'Ana a scris patruzeci și nouă cu bețișorul în fața lui cincizeci. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect, nu este! Bețișorul stă doar în fața lui cinci sau zece. Patruzeci și nouă se scrie pe ordine: patruzeci, apoi nouă.', rau: 'Nu este corect: bețișorul stă doar în fața lui cinci sau zece. Patruzeci și nouă se scrie pe ordine: zece în fața lui cincizeci, apoi bețișorul în fața lui zece.' }, s: { obiecte: [gresit('a', 'IL', 180, 140, 'Ana'), bun('b', 'XLIX', 444, 140, '40 + 9 = 49')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnele pentru cinci, cincizeci și cinci sute nu se scad niciodată. Nouăzeci și cinci nu se scrie cu cinci în fața lui o sută, ci ca nouăzeci și apoi cinci.', s: { obiecte: [gresit('a', 'VC', 180, 140, 'nu e voie'), bun('b', 'XCV', 444, 140, '90 + 5 = 95')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: patru semne la fel, la rând. Patru sute nu are patru semne de o sută, ci o sută în fața lui cinci sute. Tot din această regulă, miile se repetă de cel mult trei ori, deci cel mai mare număr pe care îl scriem așa este trei mii nouă sute nouăzeci și nouă.', s: { obiecte: [gresit('a', 'CCCC', 180, 110, 'nu e voie'), bun('b', 'CD', 444, 110, '400')], creta: ['!3 999 = MMMCMXCIX'], cretaY: 270 } },
  { c: 'B', q: { text: 'Care este mai mare: MCD sau MDC? Alege valoarea lui.', rostit: 'Pe tablă sunt două numere scrise cu aceleași semne, în altă ordine. Care este mai mare? Alege valoarea lui.', var: ['1 600', '1 400'], corect: '1 600', bine: 'Bravo! În primul număr, o sută stă în fața lui cinci sute și se scade: o mie patru sute. În al doilea se adună: o mie șase sute.', rau: 'Aceleași semne, dar locul contează. O sută în fața lui cinci sute se scade, deci primul este o mie patru sute. Al doilea este o mie șase sute, mai mare.' }, s: { obiecte: [rom('a', 'MCD', 180, 140), rom('b', 'MDC', 444, 140)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cifrele romane arată, de obicei, un loc într-o ordine. De aceea le citim ca numerale ordinale: clasa a patra, secolul al douăzecilea, capitolul al doisprezecelea.', s: { obiecte: [rom('a', 'clasa a IV-a', 312, 70, undefined, { m: 34 }), rom('b', 'secolul al XX-lea', 312, 170, undefined, { m: 34 }), rom('c', 'capitolul al XII-lea', 312, 270, undefined, { m: 34 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un secol înseamnă o sută de ani. Noi trăim în secolul al douăzeci și unulea, care a început în anul două mii unu.', s: { obiecte: [rom('s', 'secolul al XXI-lea', 312, 110, undefined, { m: 40, bg: '#fde68a' })], creta: ['XXI = 10 + 10 + 1 = 21'], cretaY: 260 } },
  { c: 'B', q: { text: 'Carol I a devenit rege al României în anul MDCCCLXXXI. Ce an este?', rostit: 'Carol întâi a devenit rege al României în anul scris pe tablă cu cifre romane. Ce an este?', var: [1881, 1861, 1891], corect: 1881, bine: 'Corect! O mie, opt sute, optzeci și unu: anul o mie opt sute optzeci și unu.', rau: 'Grupurile sunt: o mie; cinci sute și trei sute, adică opt sute; cincizeci și trei de zece, adică optzeci; apoi unu. Anul o mie opt sute optzeci și unu.' }, s: { obiecte: [{ k: 'rege', e: '👑', m: 60, x: 312, y: 60 }, rom('q', 'MDCCCLXXXI', 312, 180, undefined, { m: 44 })], creta: [] } },
  { c: 'B', q: { text: '9.V.1877 este Ziua Independenței României. Ce lună este?', rostit: 'Pe tablă este data Zilei Independenței României, cu luna scrisă cu cifre romane. Ce lună este?', var: ['mai', 'iulie', 'aprilie'], corect: 'mai', bine: 'Bravo! Semnul pentru cinci arată luna a cincea, adică mai. Data se citește: nouă mai o mie opt sute șaptezeci și șapte.', rau: 'Semnul din mijloc valorează cinci, deci este a cincea lună a anului: mai.' }, s: { obiecte: [rom('d', '9.V.1877', 312, 140, 'Ziua Independenței', { m: 44 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să calculăm cu numere scrise roman, le transformăm întâi în cifre arabe. O mie cinci sute minus patru sute egal o mie o sută. La sfârșit, putem scrie rezultatul tot cu cifre romane.', s: { obiecte: [], creta: ['MD − CD = ?', '1 500 − 400 = 1 100', '!1 100 = MC'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Desfac numărul pe ordine, scriu fiecare ordin și fac proba citind înapoi. Scad doar unu, zece sau o sută, și numai în fața următoarelor două semne.', s: { obiecte: semne(), creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile cifrelor romane.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Cifrele romane', randuri: ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000.', 'Semnele pentru 1, 10, 100 și 1 000 se repetă de cel mult trei ori.', 'Se scad doar 1, 10 și 100: așa scriem 4, 9, 40, 90, 400 și 900.', 'Scriem pe ordine, apoi facem proba citind înapoi.', 'Le citim ca numerale ordinale: clasa a patra.'] } } },
  FINAL,
];

export function exercitii() {
  const R = 'Ce număr este scris cu cifre romane pe ecran?';
  const e = (q, rostit, corect, alte, ajutor = 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000. Semnul mai mic la dreapta se adună, la stânga se scade.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('XL = ?', R, 40, [60, 30]),
    b('DC = ?', R, 600, [400, 550]),
    b('Ce semn roman valorează 1 000?', 'Ce semn roman valorează o mie?', 'M', ['D', 'C'], 'Litera C ne amintește de o sută, litera M de o mie.'),
    // mediu
    e('Anul MDCCCXLVIII este anul…', 'Ce an este scris cu cifre romane pe ecran?', 1848, [1868, 1648], 'Împarte în grupuri: mii, sute, zeci, unități. Zece în fața lui cincizeci se scade.'),
    e('Cum scriem 494 cu cifre romane? Prima: CCCCLXXXXIV. A doua: XDIV. A treia: CDXCIV.', 'Pe ecran sunt trei scrieri ale numărului patru sute nouăzeci și patru. Care este corectă?', 'a treia', ['prima', 'a doua'], 'Desfă pe ordine: patru sute, nouăzeci, patru. Scrie fiecare bucată separat.'),
    e('Secolul al XVIII-lea. Al câtelea secol este?', 'Ce număr este scris cu cifre romane în numele secolului de pe ecran?', 18, [13, 17], 'Zece, apoi cinci, apoi trei bețișoare.'),
    // de gândire
    e('MMC − DC = ?', 'Transformă în cifre arabe cele două numere de pe ecran și scade-le. Cât fac?', '1 500', ['2 700', '1 700'], 'Primul număr este două mii o sută, al doilea este șase sute.'),
    e('Câte semne romane are 3 888 scris cu cifre romane?', 'Câte semne folosim ca să scriem trei mii opt sute optzeci și opt cu cifre romane?', 15, [4, 12], 'Desfă pe ordine: trei mii, opt sute, optzeci, opt. Scrie fiecare bucată și numără toate semnele.'),
  ];
}

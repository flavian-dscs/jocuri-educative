// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre cifrele romane I, V, X, L, C, D, M –
// de unde vin (romanii; nu au zero), ce știm deja din clasa a III-a (I, V, X, adunarea la dreapta, scăderea la stânga);
// cele patru semne noi și legătura dintre valori (× 5, × 2); repetarea (I, X, C, M de cel mult trei ori; V, L, D niciodată);
// adunarea semnelor și cele șase perechi care se scad (IV, IX, XL, XC, CD, CM), regula exactă a scăderii, semnul mic între
// doi mari; transcrierea pe ordine, cu probă; citirea pe grupuri; cel mai mare număr (3 999); capcane; folosirea în situații
// uzuale: numerale ordinale (clasa, secolul, capitolul, regii), luna din dată, calcule. Programa: scrierea numerelor cu cifrele
// romane; transcrierea cu cifre romane a unor numere scrise cu cifre arabe; utilizarea cifrelor romane în situații uzuale.
// Variantele De bază și Completă: cl4-cifre-romane(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-cifre-romane-integral', baza: 'cl4-cifre-romane', titlu: 'Cifrele romane I, V, X, L, C, D, M', icon: '🏛️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-cifre-romane'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Cele șapte semne', 'Repetarea semnelor', 'Adunăm și scădem semne', 'Scriem cu cifre romane', 'Citim numere romane', 'Capcane', 'Unde le folosim', 'Fișa lecției'];

const rom = (k, w, x, y, l, alt = {}) => ({ k, w, l, box: true, bg: '#fffbea', m: 48, x, y, ...alt });
const gresit = (k, w, x, y, l) => ({ k, w, l, box: true, bg: '#fecaca', m: 40, x, y, tai: true });
const bun = (k, w, x, y, l) => rom(k, w, x, y, l, { m: 40, bg: '#bbf7d0' });
// cele șapte semne romane, cu valoarea dedesubt; `noi` = luminăm semnele învățate în clasa a IV-a
const SEMNE = [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100'], ['D', '500'], ['M', '1 000']];
const semne = (noi = false, y = 130) => SEMNE.map(([w, l], i) => rom(`s${w}`, w, 78 + i * 78, y, l, { m: 40, bg: noi && i > 2 ? '#fde68a' : '#fffbea', lumina: noi && i > 2 }));
// o listă de egalități scrise pe cartonașe, pe două coloane
const lista = (randuri, lum = []) => randuri.map((w, i) => ({ k: `r${i}`, w, box: true, bg: lum.includes(i) ? '#fde68a' : '#fffbea', m: 28, x: i % 2 ? 460 : 164, y: 70 + Math.floor(i / 2) * 85, lumina: lum.includes(i) }));
// trei scrieri pe cartonașe numite primul, al doilea, al treilea
const LOCURI = ['primul', 'al doilea', 'al treilea'];
const trei = (scrieri, m = 34) => scrieri.map((w, i) => rom(`t${i}`, w, 130 + i * 182, 150, LOCURI[i], { m }));
// un număr roman împărțit pe grupuri (mii, sute, zeci, unități), cu valoarea fiecărui grup
const CUL = ['#bfdbfe', '#fed7aa', '#bbf7d0', '#ddd6fe'];
const grupuri = (gr, y = 120) => gr.map(([w, l], i) => rom(`g${i}`, w, Math.round((624 * (i + 1)) / (gr.length + 1)), y, l, { m: 36, bg: CUL[i] }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre cifrele romane: cele șapte semne, regulile după care scriem și citim numerele cu ele și locurile în care le folosim.', s: { obiecte: [{ k: 'tem', e: '🏛️', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numesc cifre romane?' },
  { c: 'B', poza: 'arata', t: 'Pentru că le foloseau romanii, în Antichitate. Noi scriem de obicei cu cifrele arabe, de la zero la nouă. Cifrele romane se scriu cu litere, iar zero nu există printre ele.', s: { obiecte: [], creta: ['cifre arabe: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9', 'cifre romane: I, V, X, L, C, D, M', 'cifrele romane nu au zero'], cretaY: 110 } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Litera I valorează unu, litera V valorează cinci, iar litera X valorează zece.', s: { obiecte: semne().slice(0, 3).map((o, i) => ({ ...o, x: 180 + i * 132 })), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un semn se repetă de cel mult trei ori. Un semn mai mic pus la dreapta unuia mai mare se adună. Un semn mai mic pus la stânga se scade.', s: { obiecte: lista(['XXIV = 20 + 4 = 24', 'XXXVI = 30 + 6 = 36', 'XI = 10 + 1 = 11', 'IX = 10 − 1 = 9'], [2, 3]) } },
  { c: 'B', q: { text: 'XXXIX = ?', rostit: 'Ce număr este scris pe tablă cu cifre romane?', var: [39, 41, 31], corect: 39, bine: 'Bravo! Trei semne de zece fac treizeci, iar litera I în fața lui X înseamnă nouă. Treizeci și nouă.', rau: 'Împărțim în grupuri: trei semne de zece, adică treizeci, apoi unu în fața lui zece, adică nouă. Treizeci și nouă.' }, s: { obiecte: [rom('q', 'XXXIX', 312, 140)] } },
  { c: 'B', q: { text: 'Cum scriem 14 cu cifre romane?', rostit: 'Care cartonaș arată paisprezece scris corect cu cifre romane?', var: ['primul', 'al doilea', 'al treilea'], corect: 'primul', bine: 'Corect! Zece, apoi patru, adică unu în fața lui cinci.', rau: 'Paisprezece înseamnă zece și patru. Patru nu se scrie cu patru semne de unu, ci cu unu în fața lui cinci.' }, s: { obiecte: trei(['XIV', 'XIIII', 'IVX']) } },

  // Cele șapte semne
  { cap: 2, c: 'B', poza: 'arata', t: 'Pentru numerele mari, romanii mai aveau patru semne. Litera L valorează cincizeci, litera C, o sută, litera D, cinci sute, iar litera M, o mie.', s: { obiecte: semne(true) } },
  { c: 'B', poza: 'arata', t: 'Privește valorile în ordine. De la unu la cinci înmulțim cu cinci, de la cinci la zece înmulțim cu doi, și tot așa, pe rând. Semnele pentru cinci, cincizeci și cinci sute stau la jumătatea drumului.', s: { obiecte: semne(false, 90), creta: ['1 → 5 → 10 → 50 → 100 → 500 → 1 000', '× 5, × 2, × 5, × 2, × 5, × 2'], cretaY: 220 } },
  { c: 'B', q: { text: 'D = ?', rostit: 'Cât valorează litera D?', var: [500, 50, '1 000'], corect: 500, bine: 'Corect! Litera D valorează cinci sute, adică jumătate dintr-o mie.', rau: 'Litera L valorează cincizeci, litera M o mie, iar litera D cinci sute, la jumătatea drumului dintre o sută și o mie.' }, s: { obiecte: [rom('q', 'D', 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'Care literă valorează 100?', rostit: 'Care literă valorează o sută?', var: ['C', 'M', 'L'], corect: 'C', bine: 'Bravo! Litera C valorează o sută.', rau: 'Litera L valorează cincizeci, litera M o mie. O sută este litera C.' }, s: { obiecte: semne(false).map((o) => ({ ...o, l: undefined })) } },

  // Repetarea semnelor
  { cap: 3, c: 'B', poza: 'arata', t: 'Semnele pentru unu, zece, o sută și o mie se pot repeta de cel mult trei ori. Semnele pentru cinci, cincizeci și cinci sute nu se repetă niciodată, pentru că dublul lor are deja un semn.', s: { obiecte: lista(['CCC = 300', 'MMM = 3 000', 'LL ✗  →  C = 100', 'DD ✗  →  M = 1 000'], [2, 3]) } },
  { c: 'B', q: { text: 'Care scriere NU este corectă?', rostit: 'Care dintre cele trei cartonașe NU este o scriere corectă?', var: ['primul', 'al doilea', 'al treilea'], corect: 'al doilea', bine: 'Bravo! Litera V nu se repetă: zece se scrie cu litera X.', rau: 'Semnele pentru cinci, cincizeci și cinci sute nu se repetă. Al doilea cartonaș are de două ori litera V.' }, s: { obiecte: trei(['XXX', 'VV', 'CC'], 40) } },
  { c: 'B', q: { text: 'MMM = ?', rostit: 'Ce număr este scris pe tablă?', var: ['3 000', '300', '1 003'], corect: '3 000', bine: 'Corect! De trei ori o mie fac trei mii.', rau: 'Litera M valorează o mie. De trei ori o mie fac trei mii.' }, s: { obiecte: [rom('q', 'MMM', 312, 140)], creta: [] } },

  // Adunăm și scădem semne
  { cap: 4, c: 'B', poza: 'arata', t: 'Când semnele stau de la cel mai mare la cel mai mic, le adunăm pe toate. Iată un număr care folosește fiecare semn o singură dată: o mie șase sute șaizeci și șase.', s: { obiecte: [rom('q', 'MDCLXVI', 312, 80)], creta: ['= 1 000 + 500 + 100 + 50 + 10 + 5 + 1', '!= 1 666'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Când un semn mai mic stă la stânga unuia mai mare, îl scădem. Există exact șase astfel de perechi. Pe primele două le știi din clasa a treia.', s: { obiecte: lista(['IV = 4', 'IX = 9', 'XL = 40', 'XC = 90', 'CD = 400', 'CM = 900'], [2, 3, 4, 5]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Regula exactă: doar semnele pentru unu, zece și o sută pot sta la stânga, și numai în fața următoarelor două semne mai mari. La stânga stă un singur semn, nu două.', s: { obiecte: [], creta: ['I în fața lui V sau X', 'X în fața lui L sau C', 'C în fața lui D sau M'], cretaY: 110 } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un semn mic stă între două semne mari? De exemplu, litera I între două litere X.', s: { obiecte: [rom('q', 'XIX', 312, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Îl scădem din semnul din dreapta lui, cu care face pereche. Avem zece, apoi nouă: nouăsprezece.', s: { obiecte: [rom('g0', 'X', 230, 120, '10', { bg: '#bfdbfe' }), rom('g1', 'IX', 394, 120, '9', { bg: '#bbf7d0' })], creta: ['XIX = 10 + 9 = 19'], cretaY: 240 } },
  { c: 'B', q: { text: 'CD = ?', rostit: 'Ce număr este scris pe tablă? Uită-te bine unde stă litera C!', var: [400, 600, 104], corect: 400, bine: 'Bravo! O sută stă la stânga lui cinci sute, deci o scădem: patru sute.', rau: 'Litera C stă la stânga literei D, deci o scădem: cinci sute minus o sută egal patru sute.' }, s: { obiecte: [rom('q', 'CD', 312, 140)], creta: [] } },
  { c: 'B', q: { text: 'XC = ?', rostit: 'Ce număr este scris acum pe tablă?', var: [90, 110, 60], corect: 90, bine: 'Corect! Zece stă în fața lui o sută: o sută minus zece, nouăzeci.', rau: 'Litera X stă la stânga literei C, deci o scădem: o sută minus zece egal nouăzeci.' }, s: { obiecte: [rom('q', 'XC', 312, 140)] } },

  // Scriem cu cifre romane
  { cap: 5, c: 'B', poza: 'arata', t: 'Transcriem un număr în patru pași: îl desfacem pe ordine, scriem fiecare ordin, lipim bucățile și facem proba. Luăm anul o mie opt sute cincizeci și nouă, anul Unirii Principatelor.', s: { obiecte: [], creta: ['1859 = 1 000 + 800 + 50 + 9', '1 000 = M    800 = DCCC', '50 = L    9 = IX', '!1859 = MDCCCLIX'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Proba: citim înapoi, pe grupuri. O mie, apoi opt sute, apoi cincizeci, apoi nouă. Am obținut din nou o mie opt sute cincizeci și nouă, deci am scris corect.', s: { obiecte: grupuri([['M', '1 000'], ['DCCC', '800'], ['L', '50'], ['IX', '9']]), creta: ['proba: 1 000 + 800 + 50 + 9 = 1859'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Acum scrii tu patru sute patruzeci și patru. Cum desfaci numărul?', s: { obiecte: [], creta: ['444 = ?'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Îl desfac: patru sute plus patruzeci plus patru. Patru sute este o sută în fața lui cinci sute. Patruzeci este zece în fața lui cincizeci. Patru este unu în fața lui cinci.', s: { creta: ['444 = 400 + 40 + 4', '400 = CD    40 = XL    4 = IV', '!444 = CDXLIV'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cum scriem 2 900 cu cifre romane?', rostit: 'Care cartonaș arată două mii nouă sute scris corect cu cifre romane?', var: ['al doilea', 'primul', 'al treilea'], corect: 'al doilea', bine: 'Corect! Două mii înseamnă de două ori litera M, iar nouă sute este o sută în fața lui o mie.', rau: 'Primul cartonaș are patru semne de o sută la rând, ceea ce nu e voie. Al treilea pune nouă sute înaintea miilor. Scriem întâi miile, apoi nouă sute.' }, s: { obiecte: trei(['MMDCCCC', 'MMCM', 'CMMM']), creta: [] } },
  { c: 'B', q: { text: 'Cum scriem 1918, anul Marii Uniri?', rostit: 'Care cartonaș arată anul o mie nouă sute optsprezece, anul Marii Uniri, scris corect cu cifre romane?', var: ['primul', 'al doilea', 'al treilea'], corect: 'primul', bine: 'Bravo! O mie, nouă sute, zece și opt: o mie nouă sute optsprezece.', rau: 'Desfacem pe ordine: o mie, nouă sute, zece, opt. Nouă sute este o sută în fața lui o mie, iar opt se scrie cu cinci și trei semne de unu, nu cu două semne de unu în fața lui zece.' }, s: { obiecte: trei(['MCMXVIII', 'MDCCCCXVIII', 'MCMXIIX'], 26) } },

  // Citim numere romane
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să citim un număr roman, îl împărțim în grupuri, de la stânga la dreapta: miile, sutele, zecile și unitățile. Fiecare grup îl transformăm, apoi adunăm.', s: { obiecte: [rom('q', 'MMCDLXXVIII', 312, 50, undefined, { m: 40 }), ...grupuri([['MM', '2 000'], ['CD', '400'], ['LXX', '70'], ['VIII', '8']], 160)], creta: ['!MMCDLXXVIII = 2 478'], cretaY: 270 } },
  { c: 'B', q: { text: 'CMLXXIV = ?', rostit: 'Ce număr este scris pe tablă? Împarte-l în grupuri: sute, zeci, unități.', var: [974, 1174, 976], corect: 974, bine: 'Bravo! Nouă sute, șaptezeci, patru: nouă sute șaptezeci și patru.', rau: 'Grupurile sunt: o sută în fața lui o mie, adică nouă sute; cincizeci și două semne de zece, adică șaptezeci; unu în fața lui cinci, adică patru.' }, s: { obiecte: [rom('q', 'CMLXXIV', 312, 140)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru că litera M se repetă de cel mult trei ori, cel mai mare număr pe care îl scriem așa este trei mii nouă sute nouăzeci și nouă.', s: { obiecte: grupuri([['MMM', '3 000'], ['CM', '900'], ['XC', '90'], ['IX', '9']]), creta: ['!MMMCMXCIX = 3 999'], cretaY: 250 } },
  { c: 'B', q: { text: 'MDCCCXLVIII = ?', rostit: 'Ce an este scris pe tablă cu cifre romane?', var: [1848, 1868, 1648], corect: 1848, bine: 'Corect! O mie, opt sute, patruzeci, opt: o mie opt sute patruzeci și opt.', rau: 'Grupurile: o mie; cinci sute și trei sute, adică opt sute; zece în fața lui cincizeci, adică patruzeci; apoi opt.' }, s: { obiecte: [rom('q', 'MDCCCXLVIII', 312, 140, undefined, { m: 40 })], creta: [] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: scădem peste prea multe semne. Nouăzeci și nouă nu se scrie cu unu în fața lui o sută. Îl scriem pe ordine: nouăzeci, apoi nouă.', s: { obiecte: [gresit('a', 'IC', 180, 140, 'nu e voie'), bun('b', 'XCIX', 444, 140, '90 + 9 = 99')], creta: [] } },
  { c: 'B', q: { text: 'Ana a scris 49 așa: IL. Este corect?', rostit: 'Ana a scris patruzeci și nouă cu litera I în fața literei L. Este corect?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect, nu este! Litera I stă doar în fața lui V sau X. Patruzeci și nouă se scrie pe ordine: patruzeci, apoi nouă.', rau: 'Nu este corect: litera I stă doar în fața lui V sau X. Patruzeci și nouă se scrie pe ordine: patruzeci, apoi nouă.' }, s: { obiecte: [gresit('a', 'IL', 180, 140, 'Ana'), bun('b', 'XLIX', 444, 140, '40 + 9 = 49')], creta: [] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: semnele pentru cinci, cincizeci și cinci sute nu se scad niciodată. A treia: patru semne la fel la rând. A patra: două semne mici la stânga. Opt nu se scrie cu două semne de unu în fața lui zece.', s: { obiecte: [gresit('a', 'VC', 120, 110, '95?'), gresit('b', 'CCCC', 312, 110, '400?'), gresit('c', 'IIX', 504, 110, '8?'), bun('d', 'XCV', 120, 240, '95'), bun('e', 'CD', 312, 240, '400'), bun('f', 'VIII', 504, 240, '8')], creta: [] } },
  { c: 'B', q: { text: 'Care este mai mare: MCD sau MDC? Alege valoarea lui.', rostit: 'Pe tablă sunt două numere scrise cu aceleași semne, în altă ordine. Care este mai mare? Alege valoarea lui.', var: ['1 600', '1 400'], corect: '1 600', bine: 'Bravo! În primul număr, o sută stă în fața lui cinci sute și se scade: o mie patru sute. În al doilea se adună: o mie șase sute.', rau: 'Aceleași semne, dar locul contează. O sută în fața lui cinci sute se scade, deci primul este o mie patru sute. Al doilea este o mie șase sute.' }, s: { obiecte: [rom('a', 'MCD', 180, 140), rom('b', 'MDC', 444, 140)], creta: [] } },

  // Unde le folosim
  { cap: 8, c: 'B', poza: 'arata', t: 'Cifrele romane arată de obicei un loc într-o ordine. De aceea le citim ca numerale ordinale: clasa a patra, secolul al douăzecilea, capitolul al doisprezecelea.', s: { obiecte: [rom('a', 'clasa a IV-a', 312, 70, undefined, { m: 34 }), rom('b', 'secolul al XX-lea', 312, 170, undefined, { m: 34 }), rom('c', 'capitolul al XII-lea', 312, 270, undefined, { m: 34 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un secol înseamnă o sută de ani. Noi trăim în secolul al douăzeci și unulea, care a început în anul două mii unu.', s: { obiecte: [rom('s', 'secolul al XXI-lea', 312, 110, undefined, { m: 40, bg: '#fde68a' })], creta: ['XXI = 10 + 10 + 1 = 21'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Le mai găsim la numele regilor, de exemplu Carol întâi, primul rege al României. Le găsim și pe unele ceasuri, iar uneori în date, pentru lună.', s: { obiecte: [rom('r', 'Carol I', 160, 110, 'Carol întâi', { m: 36 }), { k: 'ceas', e: '🕰️', m: 70, x: 470, y: 110 }, rom('d', '1.XII.1918', 312, 250, 'luna: decembrie', { m: 34 })], creta: [] } },
  { c: 'B', q: { text: 'Carol I a devenit rege al României în anul MDCCCLXXXI. Ce an este?', rostit: 'Carol întâi a devenit rege al României în anul scris pe tablă cu cifre romane. Ce an este?', var: [1881, 1861, 1891], corect: 1881, bine: 'Corect! O mie, opt sute, optzeci, unu: anul o mie opt sute optzeci și unu.', rau: 'Grupurile: o mie; cinci sute și trei sute, adică opt sute; cincizeci și trei semne de zece, adică optzeci; apoi unu.' }, s: { obiecte: [{ k: 'rege', e: '👑', m: 60, x: 312, y: 60 }, rom('q', 'MDCCCLXXXI', 312, 180, undefined, { m: 44 })], creta: [] } },
  { c: 'B', q: { text: '9.V.1877 este Ziua Independenței României. Ce lună este?', rostit: 'Pe tablă este data Zilei Independenței României, cu luna scrisă cu cifre romane. Ce lună este?', var: ['mai', 'iulie', 'aprilie'], corect: 'mai', bine: 'Bravo! Litera V arată luna a cincea, adică mai.', rau: 'Litera V valorează cinci, deci este a cincea lună a anului: mai.' }, s: { obiecte: [rom('d', '9.V.1877', 312, 140, 'Ziua Independenței', { m: 44 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ca să calculăm cu numere scrise roman, le transformăm întâi în cifre arabe. O mie cinci sute minus patru sute egal o mie o sută. La sfârșit putem scrie rezultatul tot cu cifre romane.', s: { obiecte: [], creta: ['MD − CD = ?', '1 500 − 400 = 1 100', '!1 100 = MC'], cretaY: 110 } },
  { c: 'B', q: { text: 'XXV + XV = ?', rostit: 'Adună cele două numere scrise roman pe tablă. Cât fac?', var: [40, 30, 50], corect: 40, bine: 'Corect! Douăzeci și cinci plus cincisprezece fac patruzeci, adică litera X în fața literei L.', rau: 'Transformăm întâi: douăzeci și cinci și cincisprezece. Adunate fac patruzeci.' }, s: { obiecte: [], creta: ['XXV + XV = ?'], cretaY: 150 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Desfac numărul pe ordine, scriu fiecare ordin și fac proba citind înapoi. Scad doar unu, zece sau o sută, și numai în fața următoarelor două semne.', s: { obiecte: semne(), creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000.', 'Cifrele romane nu au zero.', 'Semnele pentru 1, 10, 100 și 1 000 se repetă de cel mult trei ori; cele pentru 5, 50 și 500, niciodată.', 'Semnul mai mic la dreapta se adună, la stânga se scade.', 'Se scad doar 1, 10 și 100: așa scriem 4, 9, 40, 90, 400 și 900.', 'Scriem pe ordine, apoi facem proba citind înapoi.', 'Le citim ca numerale ordinale: clasa a patra, secolul al douăzecilea.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Cifre arabe: cifrele de la 0 la 9, cu care scriem de obicei.', 'Cifre romane: semnele folosite de romani.', 'A transcrie: a scrie un număr cu alte semne.', 'Numeral ordinal: arată locul, de exemplu al patrulea.', 'Secol: o sută de ani.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Cele șapte cifre romane: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000. Cifrele romane nu au zero.',
    'I, X, C și M se pot repeta de cel mult trei ori; V, L și D nu se repetă niciodată.',
    'Un semn mai mic pus la dreapta se adună (XI = 11); pus la stânga se scade (IX = 9).',
    'Se scad doar I, X și C, numai în fața următoarelor două semne: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.',
    'Transcriem pe ordine: 1859 = 1 000 + 800 + 50 + 9 = MDCCCLIX. Proba: citim înapoi, pe grupuri.',
    'Cel mai mare număr scris astfel este 3 999 = MMMCMXCIX.',
    'Le folosim ca numerale ordinale: clasa a IV-a, secolul al XXI-lea, Carol I; și pentru lună, în date: 1.XII.1918.',
  ],
  cuvinte: [
    { cuvant: 'cifre arabe', sens: 'cifrele 0, 1, 2, …, 9, cu care scriem de obicei' },
    { cuvant: 'cifre romane', sens: 'semnele I, V, X, L, C, D, M, folosite de romani' },
    { cuvant: 'a transcrie', sens: 'a scrie același număr cu alte semne' },
    { cuvant: 'numeral ordinal', sens: 'cuvânt care arată locul într-o ordine: al patrulea, a doua' },
    { cuvant: 'secol', sens: 'o perioadă de o sută de ani' },
  ],
  intrebari: [
    { q: 'Scrie cu cifre romane numărul 1 494.', r: 'MCDXCIV' },
    { q: 'Ce număr este MMXLIX?', r: '2 049' },
    { q: 'Cum citim „secolul al XIX-lea”?', r: 'secolul al nouăsprezecelea' },
  ],
};

export function exercitii() {
  const R = 'Ce număr este scris cu cifre romane pe ecran?';
  const e = (q, rostit, corect, alte, ajutor = 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1 000. Semnul mai mic la dreapta se adună, la stânga se scade.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('XL = ?', R, 40, [60, 30]),
    e('DC = ?', R, 600, [400, 550]),
    e('Ce semn roman valorează 1 000?', 'Ce semn roman valorează o mie?', 'M', ['D', 'C'], 'Litera C ne amintește de o sută, litera M de o mie.'),
    e('Ce semn roman NU se repetă niciodată?', 'Care dintre aceste semne romane nu se repetă niciodată?', 'L', ['X', 'C'], 'Nu se repetă semnele pentru cinci, cincizeci și cinci sute.'),
    // mediu
    e('CCCXCIV = ?', R, 394, [396, 414], 'Grupurile: trei sute, apoi zece în fața lui o sută, apoi unu în fața lui cinci.'),
    e('Anul MDCCCXLVIII este anul…', 'Ce an este scris cu cifre romane pe ecran?', 1848, [1868, 1648], 'Împarte în grupuri: mii, sute, zeci, unități. Zece în fața lui cincizeci se scade.'),
    e('Cum scriem 494 cu cifre romane? Prima: CCCCLXXXXIV. A doua: XDIV. A treia: CDXCIV.', 'Pe ecran sunt trei scrieri ale numărului patru sute nouăzeci și patru. Care este corectă?', 'a treia', ['prima', 'a doua'], 'Desfă pe ordine: patru sute, nouăzeci, patru. Scrie fiecare bucată separat.'),
    e('Secolul al XVIII-lea. Al câtelea secol este?', 'Ce număr este scris cu cifre romane în numele secolului de pe ecran?', 18, [13, 17], 'Zece, apoi cinci, apoi trei semne de unu.'),
    e('Data 24.I.1859. Ce lună este?', 'Pe ecran este data Unirii Principatelor, cu luna scrisă cu cifre romane. Ce lună este?', 'ianuarie', ['februarie', 'iunie'], 'Litera I valorează unu: prima lună a anului.'),
    // de gândire
    e('MMC − DC = ?', 'Transformă în cifre arabe cele două numere de pe ecran și scade-le. Cât fac?', '1 500', ['2 700', '1 700'], 'Primul număr este două mii o sută, al doilea este șase sute.'),
    e('Câte semne romane are 3 888 scris cu cifre romane?', 'Câte semne folosim ca să scriem trei mii opt sute optzeci și opt cu cifre romane?', 15, [4, 12], 'Desfă pe ordine: trei mii, opt sute, optzeci, opt. Scrie fiecare bucată și numără toate semnele.'),
    e('Care este cel mai mare număr scris cu cifre romane după regulile învățate?', 'Care este cel mai mare număr pe care îl putem scrie cu cifre romane după regulile învățate?', '3 999', ['1 000 000', '4 000'], 'Litera M se repetă de cel mult trei ori.'),
    e('Care număr are mai multe semne romane: 88 sau 100?', 'Care număr se scrie cu mai multe semne romane: optzeci și opt sau o sută?', 88, [100], 'Optzeci și opt înseamnă cincizeci, trei semne de zece, cinci și trei semne de unu.'),
  ];
}

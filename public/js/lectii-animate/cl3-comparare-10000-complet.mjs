// Matematică, clasa a III-a (varianta Completă): Compararea și ordonarea numerelor până la 10 000, pe larg: semnele „mai mic”,
// „mai mare”, „egal” și cum le citim; regula numărului de cifre; compararea pe ordine (mii, sute, zeci, unități), de la stânga;
// axa numerelor; ordinea crescătoare și descrescătoare; predecesorul, succesorul și numerele dintre două numere;
// capcanele (cifrele mari pe locul greșit, zeroul, numere scrise altfel, semnul întors); aplicații cu anii unor evenimente
// și cu cel mai mare / cel mai mic număr format din cifre date. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-comparare-10000-complet', baza: 'cl3-comparare-10000', titlu: 'Comparăm și ordonăm numerele până la 10 000', icon: '⚖️', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-comparare-ordonare-10000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const nr = (k, w, x, y, alt = {}) => ({ k, w: String(w), box: true, bg: '#fffbea', m: 40, x, y, ...alt });
// două numere de patru cifre, scrise unul sub altul pe coloanele M S Z U; `lum` = coloana luminată
const COL = [['m', 'M', 232], ['s', 'S', 312], ['z', 'Z', 392], ['u', 'U', 472]];
const doua = (a, b, lum = null) => [
  ...COL.map(([p, w, x]) => ({ k: `h${p}`, w, m: 30, c: '#fde68a', x, y: 40 })),
  ...[[a, 'a', 110], [b, 'b', 200]].flatMap(([n, r, y]) => COL.map(([p, , x], i) => ({ k: `${r}${p}`, w: String(n)[i], box: true, m: 46, x, y, bg: lum === p ? '#fde68a' : '#fffbea', lumina: lum === p }))),
];
// axa numerelor: 11 gradații, din unu în unu, de la `de`; `puncte` = numerele marcate deasupra axei
const AX = (i) => 42 + i * 54;
const axa = (de, puncte = [], y = 220) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: String(de + i), m: 30, c: '#fff', x: AX(i), y: y + 16 })),
  ...puncte.map((n, j) => ({ k: `p${j}`, w: String(n), box: true, bg: j ? '#bbf7d0' : '#fde68a', m: 26, x: AX(n - de), y: y - 80 })),
  ...puncte.map((n, j) => ({ k: `s${j}`, e: '⬇️', m: 26, x: AX(n - de), y: y - 38 })),
];
const SEMNE = [
  { k: 'mic', w: '<', box: true, bg: '#bfdbfe', m: 54, x: 140, y: 80, l: 'mai mic decât' },
  { k: 'mare', w: '>', box: true, bg: '#fde68a', m: 54, x: 312, y: 80, l: 'mai mare decât' },
  { k: 'egal', w: '=', box: true, bg: '#bbf7d0', m: 54, x: 484, y: 80, l: 'egal cu' },
];
// patru sate și numărul locuitorilor; `ordine` = pozițiile în care le așezăm
const SATE = [['Livada', 3125], ['Poiana', 3215], ['Valea', 2980], ['Dealu', 3152]];
const sate = (ordine = [0, 1, 2, 3], lum = []) => ordine.map((i, poz) => nr(`v${i}`, SATE[i][1], 90 + poz * 148, 120, { l: SATE[i][0], lumina: lum.includes(i) }));
// cifrele pentru jocul „cel mai mare număr”
const cifreJoc = (ord) => ord.map((d, i) => ({ k: `c${d}`, w: String(d), box: true, bg: '#fffbea', m: 46, x: 222 + i * 60, y: 100 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi comparăm și ordonăm pe larg numerele până la zece mii. Așa aflăm ce sat e mai mare, ce preț e mai mic sau ce s-a întâmplat mai demult.' },
  { c: 'C', poza: 'gandeste', t: 'Numerele până la o mie știu să le compar. Cu cele de patru cifre merge la fel?' },
  { c: 'B', poza: 'arata', t: 'Da, cu aceleași unelte, doar că avem un ordin în plus: miile. Întâi semnele. Avem semnul mai mic decât, semnul mai mare decât și semnul egal cu.', s: { obiecte: SEMNE, creta: ['3 < 8', '8 > 3', '5 = 5'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Ca să nu le încurci, ține minte așa: vârful semnului arată mereu spre numărul mai mic. Partea deschisă stă spre numărul mai mare.', s: { creta: ['vârful → numărul mic', '2500 > 900', '900 < 2500'], cretaY: 210 } },
  { c: 'B', q: { text: 'Vârful semnului < sau > arată spre…', rostit: 'Vârful semnului mai mic sau mai mare arată spre care număr?', var: ['numărul mai mic', 'numărul mai mare'], corect: 'numărul mai mic', bine: 'Bravo! În două mii cinci sute mai mare decât nouă sute, vârful arată spre nouă sute, numărul mai mic.', rau: 'Vârful arată spre numărul mai mic, iar deschiderea spre cel mai mare. În două mii cinci sute mai mare decât nouă sute, vârful arată spre nouă sute.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Acum regulile. Biblioteca orașului are patru mii trei sute de cărți, iar biblioteca școlii are nouă sute optzeci. Care are mai multe?', s: { obiecte: [nr('n1', 4300, 180, 120, { l: 'biblioteca orașului' }), nr('n2', 980, 444, 120, { l: 'biblioteca școlii' })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Prima regulă: numărăm cifrele. Patru mii trei sute are patru cifre, nouă sute optzeci are doar trei. Numărul cu mai multe cifre este mai mare.', s: { creta: ['4 cifre > 3 cifre', '!4300 > 980'], cretaY: 250 } },
  { c: 'B', q: { text: 'Care număr este mai mic: 999 sau 1000?', rostit: 'Care număr este mai mic: nouă sute nouăzeci și nouă sau o mie?', var: [999, 1000], corect: 999, bine: 'Corect! Nouă sute nouăzeci și nouă are trei cifre, iar o mie are patru. Cel mai mare număr de trei cifre este mai mic decât cel mai mic număr de patru cifre.', rau: 'Numărăm cifrele: nouă sute nouăzeci și nouă are trei, o mie are patru. Deci nouă sute nouăzeci și nouă este mai mic, chiar dacă are cifre mari.' }, s: { obiecte: [nr('n1', 999, 180, 120), nr('n2', 1000, 444, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua regulă, când numerele au la fel de multe cifre. Le scriem unul sub altul, pe ordine: mii, sute, zeci și unități. Apoi comparăm de la stânga la dreapta, începând cu miile.', s: { obiecte: doua(6089, 6098, 'm'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Miile sunt egale, șase și șase. Sutele sunt egale, zero și zero. La zeci, opt este mai mic decât nouă. Ne oprim aici: unitățile nu mai contează.', s: { obiecte: doua(6089, 6098, 'z'), creta: ['!6089 < 6098'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Mai e un mod de a vedea. Pe axa numerelor, fiecare număr are locul lui. Cu cât un număr stă mai la dreapta, cu atât este mai mare.', s: { obiecte: axa(4510, [4512, 4518]), creta: ['4512 < 4518'], cretaY: 330 } },
  { c: 'B', q: { text: 'Ce semn punem? 3708 ? 3780', rostit: 'Ce semn punem între trei mii șapte sute opt și trei mii șapte sute optzeci?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Miile și sutele sunt egale. La zeci, zero este mai mic decât opt, deci punem semnul mai mic.', rau: 'Comparăm pe rând. Miile și sutele sunt egale, iar la zeci zero este mai mic decât opt. Trei mii șapte sute opt este mai mic.' }, s: { obiecte: doua(3708, 3780), creta: ['3708 ? 3780'], cretaY: 290 } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu te ajut. Comparăm cinci mii două sute treizeci cu cinci mii o sută nouăzeci și opt. Cu ce începi?', s: { obiecte: doua(5230, 5198), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Amândouă au patru cifre. Miile sunt egale. La sute, doi este mai mare decât unu. Deci cinci mii două sute treizeci este mai mare!', s: { obiecte: doua(5230, 5198, 's'), creta: ['!5230 > 5198'], cretaY: 290 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Nu ai mai comparat zecile și unitățile, pentru că știai deja răspunsul. Acum ordonăm mai multe numere deodată.' },
  { c: 'B', poza: 'arata', t: 'Patru sate și-au numărat locuitorii. Le ordonăm crescător, adică de la cel mai mic număr la cel mai mare. Căutăm întâi cel mai mic.', s: { obiecte: sate(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Valea are doar două mii și ceva, celelalte au trei mii și ceva. Deci Valea este primul. La sute, Poiana are două sute, celelalte doar o sută, deci Poiana e ultimul.', s: { obiecte: sate([2, 0, 3, 1], [2, 1]) } },
  { c: 'B', q: { text: 'Între 3125 și 3152, care vine primul, în ordine crescătoare?', rostit: 'Între trei mii o sută douăzeci și cinci și trei mii o sută cincizeci și doi, care vine primul în ordine crescătoare?', var: [3125, 3152], corect: 3125, bine: 'Bravo! Miile și sutele sunt egale, iar la zeci doi este mai mic decât cinci.', rau: 'Miile și sutele sunt egale. La zeci, doi este mai mic decât cinci, deci trei mii o sută douăzeci și cinci vine primul.' }, s: { obiecte: sate([2, 0, 3, 1], [0, 3]) } },
  { c: 'B', poza: 'arata', t: 'Iată ordinea crescătoare: Valea, Livada, Dealu, Poiana. Dacă o citim de la sfârșit spre început, avem ordinea descrescătoare, de la cel mai mare la cel mai mic.', s: { obiecte: sate([2, 0, 3, 1]), creta: ['crescător: 2980 < 3125 < 3152 < 3215', 'descrescător: 3215 > 3152 > 3125 > 2980'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Fiecare număr are doi vecini. Predecesorul vine chiar înainte și este cu unu mai mic. Succesorul vine chiar după și este cu unu mai mare. Vecinii lui cinci mii sunt patru mii nouă sute nouăzeci și nouă și cinci mii unu.', s: { obiecte: [nr('a', 4999, 130, 110, { l: 'predecesorul' }), nr('b', 5000, 312, 110, { bg: '#fde68a', m: 48 }), nr('c', 5001, 494, 110, { l: 'succesorul' })], creta: ['4999 = 5000 − 1', '5001 = 5000 + 1'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Putem căuta și numerele aflate între două numere. Între patru mii nouă sute nouăzeci și șapte și cinci mii unu sunt trei numere: patru mii nouă sute nouăzeci și opt, patru mii nouă sute nouăzeci și nouă și cinci mii.', s: { obiecte: axa(4995, [4997, 5001]), creta: ['între 4997 și 5001: 4998, 4999, 5000'], cretaY: 330 } },
  { c: 'B', q: { text: 'Predecesorul lui 8000 este…', rostit: 'Care este predecesorul lui opt mii, adică numărul care vine chiar înainte?', var: [7999, 8001, 7000], corect: 7999, bine: 'Bravo! Opt mii minus unu egal șapte mii nouă sute nouăzeci și nouă.', rau: 'Predecesorul este cu unu mai mic: opt mii minus unu egal șapte mii nouă sute nouăzeci și nouă. Opt mii unu este succesorul.' }, s: { obiecte: [nr('a', '?', 130, 110, { lumina: true }), nr('b', 8000, 312, 110, { bg: '#fde68a', m: 48 }), nr('c', 8001, 494, 110)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne lăsăm păcăliți de cifrele mari. Opt mii nouă sute nouăzeci și nouă are multe cifre de nouă, dar nouă mii unu este mai mare. Contează întâi ordinul cel mai mare, adică miile.', s: { obiecte: doua(8999, 9001, 'm'), creta: ['!8999 < 9001'], cretaY: 290 } },
  { c: 'B', q: { text: 'Care este mai mare: 4099 sau 4100?', rostit: 'Care număr este mai mare: patru mii nouăzeci și nouă sau patru mii o sută?', var: [4100, 4099], corect: 4100, bine: 'Bravo! Miile sunt egale, iar la sute unu este mai mare decât zero. Cifrele de nouă de la sfârșit nu mai contează.', rau: 'Miile sunt egale. La sute, patru mii o sută are unu, iar celălalt are zero. Deci patru mii o sută este mai mare.' }, s: { obiecte: doua(4099, 4100), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zeroul. Trei mii cincizeci și trei mii cinci sute se aud asemănător. Scrise pe ordine, se vede clar: trei mii cincizeci are zero sute, deci este mai mic.', s: { obiecte: doua(3050, 3500, 's'), creta: ['!3050 < 3500'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numere scrise în feluri diferite. Douăzeci și patru de sute înseamnă tot două mii patru sute. Înainte să comparăm, le aducem la aceeași formă.', s: { obiecte: [], creta: ['2 mii și 4 sute = 2400', '24 de sute = 2400', '!2400 = 2400'], cretaY: 120 } },
  { c: 'B', q: { text: '35 de sute ? 3050', rostit: 'Ce semn punem între treizeci și cinci de sute și trei mii cincizeci?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Treizeci și cinci de sute înseamnă trei mii cinci sute, care este mai mare decât trei mii cincizeci.', rau: 'Treizeci și cinci de sute înseamnă trei mii cinci sute. La sute, cinci este mai mare decât zero, deci punem semnul mai mare.' }, s: { creta: ['35 de sute ? 3050'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: semnul întors. După ce scrii semnul, citește cu voce tare. O mie cinci sute mai mare decât două mii sună greșit, deci întoarce semnul.', s: { creta: ['greșit: 1500 > 2000', 'corect: 1500 < 2000'], cretaY: 130 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și anii sunt numere. Unirea Principatelor a fost în anul o mie opt sute cincizeci și nouă, Independența în o mie opt sute șaptezeci și șapte, iar Marea Unire în o mie nouă sute optsprezece.', s: { obiecte: [nr('a1', 1918, 140, 120, { l: 'Marea Unire' }), nr('a2', 1859, 312, 120, { l: 'Unirea Principatelor' }), nr('a3', 1877, 484, 120, { l: 'Independența' })], creta: [] } },
  { c: 'B', q: { text: 'Care an este cel mai mic: 1918, 1859 sau 1877?', rostit: 'Care an este cel mai mic: o mie nouă sute optsprezece, o mie opt sute cincizeci și nouă sau o mie opt sute șaptezeci și șapte?', var: [1859, 1877, 1918], corect: 1859, bine: 'Bravo! La sute, opt este mai mic decât nouă. Apoi, la zeci, cinci este mai mic decât șapte. Unirea Principatelor a fost prima.', rau: 'Miile sunt egale. La sute, opt este mai mic decât nouă. Între cei doi ani cu opt sute, la zeci cinci este mai mic decât șapte: o mie opt sute cincizeci și nouă.' }, s: { creta: ['1859 < 1877 < 1918'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Acum un joc cu cifre. Avem cifrele trei, zero, șapte și cinci. Ca să formăm cel mai mare număr, le punem în ordine descrescătoare: șapte mii cinci sute treizeci.', s: { obiecte: cifreJoc([3, 0, 7, 5]), creta: ['cel mai mare: 7530'], cretaY: 230 } },
  { c: 'B', q: { text: 'Cel mai mic număr de 4 cifre cu 3, 0, 7, 5', rostit: 'Cu cifrele trei, zero, șapte și cinci, folosite o singură dată, care este cel mai mic număr de patru cifre?', var: [3057, 3075, 3507], corect: 3057, bine: 'Corect! Zero nu poate sta pe primul loc, altfel numărul ar avea doar trei cifre. Punem trei, apoi zero, cinci și șapte.', rau: 'Primul loc îl ia cea mai mică cifră, dar nu zero: trei. Apoi restul, crescător: zero, cinci, șapte. Trei mii cincizeci și șapte.' }, s: { obiecte: cifreJoc([3, 0, 5, 7]), creta: ['cel mai mare: 7530', 'cel mai mic: ?'], cretaY: 230 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar ordinele de la stânga la dreapta. Mă opresc la prima pereche de cifre diferite.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm numerele mari.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm și ordonăm', randuri: ['Mai multe cifre înseamnă un număr mai mare: 1000 este mai mare decât 999.', 'La fel de multe cifre: comparăm miile, apoi sutele, zecile, unitățile.', 'Vârful semnului arată mereu spre numărul mai mic.', 'Crescător: de la mic la mare. Descrescător: de la mare la mic.', 'Predecesorul lui 5000 este 4999, iar succesorul este 5001.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mai multe cifre înseamnă un număr mai mare. Altfel, compară pe rând miile, sutele, zecile și unitățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6402 ? 6420', 'Ce semn punem între șase mii patru sute doi și șase mii patru sute douăzeci?', '<', ['>', '='], 'Miile și sutele sunt egale. Compară zecile.'),
    b('Cel mai mare: 2899, 2989, 2998', 'Care număr este cel mai mare: două mii opt sute nouăzeci și nouă, două mii nouă sute optzeci și nouă sau două mii nouă sute nouăzeci și opt?', 2998, [2989, 2899]),
    b('Succesorul lui 4999 este…', 'Care este succesorul lui patru mii nouă sute nouăzeci și nouă?', 5000, [4998, 4000], 'Succesorul este cu unu mai mare.'),
    // mediu
    e('Descrescător: 7070, 7700, 7007. Primul este…', 'Ordonăm descrescător numerele șapte mii șaptezeci, șapte mii șapte sute și șapte mii șapte. Care număr este primul?', 7700, [7070, 7007], 'Descrescător începe cu cel mai mare număr.'),
    e('40 de sute ? 4000', 'Ce semn punem între patruzeci de sute și patru mii?', '=', ['<', '>'], 'Zece sute fac o mie. Câte mii fac patruzeci de sute?'),
    e('Câte numere sunt între 3996 și 4001?', 'Câte numere se află între trei mii nouă sute nouăzeci și șase și patru mii unu?', 4, [5, 3], 'Scrie-le pe rând, fără cele două capete.'),
    // de gândire
    e('5▢18 > 5818. Ce cifră este în căsuță?', 'Un număr are cinci mii, o cifră ascunsă la sute, apoi unu la zeci și opt la unități. El este mai mare decât cinci mii opt sute optsprezece. Ce cifră este ascunsă?', 9, [8, 7], 'Zecile și unitățile sunt la fel, deci sutele trebuie să fie mai mari decât opt.'),
    e('Cel mai mare număr de 4 cifre cu 1, 0, 6, 2', 'Cu cifrele unu, zero, șase și doi, folosite o singură dată, care este cel mai mare număr de patru cifre?', 6210, [6201, 1026], 'Pune cifrele în ordine descrescătoare.'),
  ];
}

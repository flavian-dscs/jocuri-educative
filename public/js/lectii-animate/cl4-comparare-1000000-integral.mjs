// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre compararea și ordonarea numerelor până la 1 000 000 –
// ce știm deja (semnele <, >, =, clasele și ordinele, valoarea cifrei după loc); algoritmul de comparare: numărul de cifre
// (cel mai mic și cel mai mare număr de șase cifre), scrierea pe ordine și prima pereche de cifre diferite, compararea pe clase,
// numere egale; axa numerelor și numerele cuprinse între două numere; predecesorul și succesorul (zero nu are predecesor,
// trecerea peste ordin); ordonarea crescătoare și descrescătoare, cel mai mare și cel mai mic număr format din cifre date;
// capcane; aplicații (tabel cu vizitatori, cifra ștearsă). Programa: compararea numerelor mai mici sau egale cu 1 000 000
// cu algoritmul de comparare; succesorul și predecesorul; ordonarea crescătoare/descrescătoare.
// Variantele De bază și Completă: cl4-comparare-1000000(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-1000000-integral', baza: 'cl4-comparare-1000000', titlu: 'Comparăm și ordonăm numerele până la 1 000 000', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-ordonare-1000000'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Numărăm cifrele', 'Comparăm pe ordine', 'Axa numerelor', 'Predecesor și succesor', 'Ordonăm numere', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 527 384
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: typeof w === 'number' ? fmt(w) : w, box: true, bg: '#fffbea', m: 32, x, y, ...alt });
// numere de șase cifre pe ordine: SM ZM UM | S Z U; `lum` = ordinele luminate
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const CLASE = [
  { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: 26 },
  { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: 26 },
  ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[i], y: 70 })),
];
const rand = (n, r, y, lum) => COLS.map(([p], i) => ({ k: `${r}${p}`, w: String(n)[i], box: true, m: 40, x: XS[i], y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) }));
const unu = (n, lum = []) => [...CLASE, ...rand(n, 'a', 140, lum)];
const doua = (a, b, lum = []) => [...CLASE, ...rand(a, 'a', 132, lum), ...rand(b, 'b', 208, lum)];
const MII = ['sm', 'zm', 'um'], UNIT = ['s', 'z', 'u'];
// axa numerelor: 11 gradații, din `pas` în `pas`, de la `de`; scriem numărul doar sub gradațiile 0, 5 și 10
const AX = (i) => 42 + i * 54;
const axa = (de, pas, puncte = [], y = 230) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => ({ k: `t${i}`, w: '|', l: i % 5 === 0 ? fmt(de + i * pas) : undefined, m: 30, c: i % 5 === 0 ? '#fde68a' : '#fff', x: AX(i), y: y + 16 })),
  ...puncte.map((n, j) => ({ k: `p${j}`, w: fmt(n), box: true, bg: j ? '#bbf7d0' : '#fde68a', m: 22, x: Math.round(AX((n - de) / pas)), y: y - 84 })),
  ...puncte.map((n, j) => ({ k: `s${j}`, e: '⬇️', m: 24, x: Math.round(AX((n - de) / pas)), y: y - 42 })),
];
// cinci școli și dopurile de plastic strânse pentru reciclare; `ordine` = pozițiile în care le așezăm
const SCOLI = [['Școala Verde', 125600], ['Școala Mare', 98900], ['Școala Nouă', 152060], ['Școala din Deal', 125060], ['Școala Albastră', 150260]];
const scoli = (ordine = [0, 1, 2, 3, 4], lum = []) => ordine.map((i, poz) => nr(`sc${i}`, SCOLI[i][1], 72 + poz * 120, 120, { m: 22, l: SCOLI[i][0], cls: 'ingust', lumina: lum.includes(i) }));
// vizitatorii unui muzeu în trei luni de vară
const LUNI = [['iunie', 215430], ['iulie', 252340], ['august', 215340]];
const muzeu = (lum = []) => [
  { k: 'muz', e: '🏛️', m: 60, x: 312, y: 40 },
  ...LUNI.flatMap(([a, n], i) => [nr(`an${i}`, a, 200, 110 + i * 70, { m: 24, bg: '#bfdbfe' }), nr(`viz${i}`, n, 420, 110 + i * 70, { m: 26, lumina: lum.includes(i) })]),
];
const VECINI = (a, b, c) => [nr('a', a, 120, 110, { l: 'predecesorul' }), nr('b', b, 312, 110, { bg: '#fde68a' }), nr('c', c, 504, 110, { l: 'succesorul' })];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre compararea și ordonarea numerelor până la un milion: algoritmul de comparare, axa numerelor, vecinii unui număr și ordonarea.', s: { obiecte: [{ k: 'bal', e: '⚖️', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să comparăm numere atât de mari?' },
  { c: 'B', poza: 'arata', t: 'Ca să aflăm care oraș are mai mulți locuitori, care echipă are mai multe puncte sau care preț este mai mic. Numerele mari apar des în viața de zi cu zi.', s: { obiecte: [{ k: 'oras', e: '🏙️', l: 'locuitori', m: 70, x: 140, y: 120 }, { k: 'cupa', e: '🏆', l: 'puncte', m: 70, x: 312, y: 120 }, { k: 'pret', e: '🏷️', l: 'prețuri', m: 70, x: 484, y: 120 }] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Avem trei semne: mai mic, mai mare și egal. Vârful semnului arată mereu spre numărul mai mic, iar deschizătura, spre numărul mai mare.', s: { obiecte: [], creta: ['350 000 > 35 000   (mai mare decât)', '35 000 < 350 000   (mai mic decât)', '500 000 = 500 000   (egal cu)'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Numerele de șase cifre au două clase. Clasa miilor are sutele de mii, zecile de mii și unitățile de mii. Clasa unităților are sutele, zecile și unitățile.', s: { obiecte: unu(527384), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Valoarea unei cifre depinde de locul ei. Cifra cinci de la stânga înseamnă cinci sute de mii, iar cifra patru de la capăt înseamnă doar patru unități. De aceea, la comparare, cifrele din stânga contează cel mai mult.', s: { obiecte: unu(527384, ['sm', 'u']), creta: ['5 sute de mii = 500 000', '4 unități = 4'], cretaY: 230 } },
  { c: 'B', q: { text: 'Care este cifra zecilor de mii în 527 384?', rostit: 'Care este cifra zecilor de mii în numărul cinci sute douăzeci și șapte de mii trei sute optzeci și patru?', var: [2, 5, 7], corect: 2, bine: 'Bravo! Zecile de mii stau pe locul al doilea din stânga: cifra doi, adică douăzeci de mii.', rau: 'Ordinele, de la stânga: sute de mii, zeci de mii, unități de mii. Zecile de mii au cifra doi.' }, s: { obiecte: unu(527384), creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? 8 405 ? 8 450', rostit: 'Ca în clasa a treia: ce semn punem între opt mii patru sute cinci și opt mii patru sute cincizeci?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Miile și sutele sunt egale, iar la zeci, zero este mai mic decât cinci.', rau: 'Comparăm de la stânga. Miile și sutele sunt egale. La zeci, zero este mai mic decât cinci, deci primul număr este mai mic.' }, s: { obiecte: [], creta: ['8 405 ? 8 450'], cretaY: 150 } },

  // Numărăm cifrele
  { cap: 2, c: 'B', poza: 'arata', t: 'Algoritmul de comparare înseamnă niște pași făcuți mereu în aceeași ordine. Primul pas: numărăm cifrele. Numărul care are mai multe cifre este mai mare.', s: { obiecte: [nr('a', 124000, 170, 120, { l: '6 cifre' }), nr('b', 98765, 454, 120, { l: '5 cifre' })], creta: ['Pasul 1: numărăm cifrele.', '!124 000 > 98 765'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Cel mai mic număr de șase cifre este o sută de mii. Cel mai mare este nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă. După el vine un milion, primul număr cu șapte cifre.', s: { obiecte: [], creta: ['cel mai mic de 6 cifre: 100 000', 'cel mai mare de 6 cifre: 999 999', '999 999 < 1 000 000 (7 cifre)'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ce semn punem? 87 654 ? 120 000', rostit: 'Ce semn punem între optzeci și șapte de mii șase sute cincizeci și patru și o sută douăzeci de mii?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Primul număr are cinci cifre, al doilea are șase. Numărul cu mai puține cifre este mai mic.', rau: 'Numărăm cifrele: primul are cinci, al doilea are șase. Deci primul este mai mic, chiar dacă începe cu opt.' }, s: { obiecte: [], creta: ['87 654 ? 120 000'], cretaY: 150 } },
  { c: 'B', q: { text: 'Care număr este cel mai mare: 99 999, 100 000 sau 10 000?', rostit: 'Care număr este cel mai mare: nouăzeci și nouă de mii nouă sute nouăzeci și nouă, o sută de mii sau zece mii?', var: ['100 000', '99 999', '10 000'], corect: '100 000', bine: 'Corect! O sută de mii are șase cifre, celelalte au doar cinci.', rau: 'Numărăm cifrele. O sută de mii are șase cifre, iar celelalte două au câte cinci. Cel cu mai multe cifre este cel mai mare.' } },

  // Comparăm pe ordine
  { cap: 3, c: 'B', poza: 'arata', t: 'Al doilea pas: dacă numerele au la fel de multe cifre, le scriem unul sub altul, pe ordine. Al treilea pas: comparăm cifrele de la stânga la dreapta. Prima pereche de cifre diferite hotărăște.', s: { obiecte: [], creta: ['Pasul 1: numărăm cifrele.', 'Pasul 2: le scriem pe ordine.', 'Pasul 3: căutăm prima pereche de cifre diferite.'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Comparăm cinci sute douăzeci și șapte de mii trei sute optzeci și patru cu cinci sute douăzeci și șapte de mii opt sute treizeci și patru. Clasa miilor are aceleași cifre. La sute, trei este mai mic decât opt, deci primul număr este mai mic.', s: { obiecte: doua(527384, 527834, ['s']), creta: ['!527 384 < 527 834'], cretaY: 290 } },
  { c: 'C', poza: 'gandeste', t: 'Dar la zeci primul număr are opt, iar al doilea doar trei. Asta nu mai contează?', s: { obiecte: doua(527384, 527834, ['z']) } },
  { c: 'B', poza: 'arata', t: 'Nu mai contează. O sută în plus este mai mult decât toate zecile și unitățile la un loc, care fac cel mult nouăzeci și nouă. De aceea ne oprim la prima pereche diferită.', s: { obiecte: doua(527384, 527834, ['s']) } },
  { c: 'B', poza: 'arata', t: 'Putem merge și mai repede, pe clase. Citim clasa miilor ca pe un număr de trei cifre: cinci sute douăzeci și șapte și cinci sute douăzeci și șapte. Sunt egale, deci comparăm clasa unităților: trei sute optzeci și patru este mai mic decât opt sute treizeci și patru.', s: { obiecte: doua(527384, 527834, UNIT), creta: ['mii: 527 = 527', 'unități: 384 < 834'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Dacă toate cifrele de pe aceleași ordine sunt egale, numerele sunt egale și punem semnul egal.', s: { obiecte: doua(306090, 306090, [...MII, ...UNIT]), creta: ['!306 090 = 306 090'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce semn punem? 613 250 ? 632 105', rostit: 'Ce semn punem între șase sute treisprezece mii două sute cincizeci și șase sute treizeci și două de mii o sută cinci?', var: ['<', '>', '='], corect: '<', bine: 'Corect! La zecile de mii, unu este mai mic decât trei. Restul cifrelor nu mai contează.', rau: 'Sutele de mii sunt egale. La zecile de mii, unu este mai mic decât trei, deci primul număr este mai mic.' }, s: { obiecte: doua(613250, 632105), creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? 745 302 ? 745 032', rostit: 'Ce semn punem între șapte sute patruzeci și cinci de mii trei sute doi și șapte sute patruzeci și cinci de mii treizeci și doi?', var: ['>', '<', '='], corect: '>', bine: 'Bravo! Clasa miilor este egală. La sute, trei este mai mare decât zero.', rau: 'Clasa miilor este la fel. Comparăm sutele: trei sute în primul număr, zero sute în al doilea. Primul este mai mare.' }, s: { obiecte: doua(745302, 745032), creta: [] } },

  // Axa numerelor
  { cap: 4, c: 'B', poza: 'arata', t: 'Pe axa numerelor, numerele cresc de la stânga la dreapta. Aici gradațiile merg din zece mii în zece mii. Numărul mai mare stă mai la dreapta.', s: { obiecte: axa(200000, 10000, [240000, 290000]), creta: ['240 000 < 290 000'], cretaY: 320 } },
  { c: 'B', q: { text: 'Care număr stă mai la dreapta pe axă: 270 000 sau 207 000?', rostit: 'Care număr stă mai la dreapta pe axă: două sute șaptezeci de mii sau două sute șapte mii?', var: ['270 000', '207 000'], corect: '270 000', bine: 'Bravo! Două sute șaptezeci de mii este mai mare, deci stă mai la dreapta.', rau: 'Pe axă, numărul mai mare stă mai la dreapta. La zecile de mii, șapte este mai mare decât zero.' }, s: { obiecte: axa(200000, 10000), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe axă vedem și numerele cuprinse între două numere. Trei sute cincizeci de mii stă între trei sute de mii și patru sute de mii. Scriem asta cu două semne mai mic.', s: { obiecte: axa(300000, 10000, [350000]), creta: ['300 000 < 350 000 < 400 000'], cretaY: 320 } },
  { c: 'B', q: { text: 'Care număr este cuprins între 480 000 și 490 000?', rostit: 'Care număr este cuprins între patru sute optzeci de mii și patru sute nouăzeci de mii?', var: ['485 500', '495 000', '408 500'], corect: '485 500', bine: 'Corect! Patru sute optzeci și cinci de mii cinci sute este mai mare decât primul și mai mic decât al doilea.', rau: 'Căutăm un număr mai mare decât patru sute optzeci de mii, dar mai mic decât patru sute nouăzeci de mii. Doar patru sute optzeci și cinci de mii cinci sute se potrivește.' }, s: { obiecte: axa(480000, 1000), creta: [] } },

  // Predecesor și succesor
  { cap: 5, c: 'B', poza: 'arata', t: 'Fiecare număr are vecini. Succesorul vine imediat după număr și este cu unu mai mare. Predecesorul vine imediat înaintea lui și este cu unu mai mic.', s: { obiecte: VECINI(345677, 345678, 345679), creta: ['345 678 − 1 = 345 677', '345 678 + 1 = 345 679'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Zero nu are predecesor, pentru că numerele naturale încep de la zero. Succesorul lui nouă sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă este un milion.', s: { obiecte: [], creta: ['0 nu are predecesor', '999 999 + 1 = 1 000 000'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'Atenție la trecerea peste ordin. Când adunăm unu, cifrele de nouă de la capăt devin zero, iar cifra din stânga lor crește. Când scădem unu, zerourile de la capăt devin nouă, iar cifra din stânga lor scade.', s: { obiecte: VECINI(239999, 240000, 240001), creta: ['239 999 + 1 = 240 000', '700 000 − 1 = 699 999'], cretaY: 230 } },
  { c: 'B', q: { text: 'Succesorul lui 459 999 este…', rostit: 'Care este succesorul lui patru sute cincizeci și nouă de mii nouă sute nouăzeci și nouă?', var: ['460 000', '459 998', '450 000', '469 999'], corect: '460 000', bine: 'Bravo! Adunăm unu: cifrele de nouă devin zero, iar cinci devine șase. Patru sute șaizeci de mii.', rau: 'Succesorul este cu unu mai mare. Cele patru cifre de nouă devin zero, iar zecile de mii cresc de la cinci la șase: patru sute șaizeci de mii.' }, s: { obiecte: [nr('b', 459999, 312, 110, { bg: '#fde68a' }), nr('c', '?', 504, 110, { lumina: true })], creta: [] } },
  { c: 'B', q: { text: 'Predecesorul lui 380 000 este…', rostit: 'Care este predecesorul lui trei sute optzeci de mii?', var: ['379 999', '379 000', '380 001', '370 999'], corect: '379 999', bine: 'Corect! Scădem doar unu: zerourile devin nouă, iar opt devine șapte. Trei sute șaptezeci și nouă de mii nouă sute nouăzeci și nouă.', rau: 'Predecesorul este cu unu mai mic, nu cu o mie. Zerourile devin nouă, iar opt devine șapte: trei sute șaptezeci și nouă de mii nouă sute nouăzeci și nouă.' }, s: { obiecte: [nr('a', '?', 120, 110, { lumina: true }), nr('b', 380000, 312, 110, { bg: '#fde68a' })], creta: [] } },
  { c: 'B', q: { text: 'Câte numere sunt cuprinse între 99 998 și 100 002?', rostit: 'Câte numere sunt cuprinse între nouăzeci și nouă de mii nouă sute nouăzeci și opt și o sută de mii doi?', var: [3, 4, 5], corect: 3, bine: 'Bravo! Nouăzeci și nouă de mii nouă sute nouăzeci și nouă, o sută de mii și o sută de mii unu. Capetele nu le numărăm.', rau: 'Scriem numerele dintre ele: nouăzeci și nouă de mii nouă sute nouăzeci și nouă, o sută de mii, o sută de mii unu. Sunt trei; capetele nu se numără.' }, s: { obiecte: [], creta: ['99 998 < … < 100 002'], cretaY: 150 } },

  // Ordonăm numere
  { cap: 6, c: 'B', poza: 'arata', t: 'A ordona înseamnă a așeza numerele la rând. Crescător: de la cel mai mic la cel mai mare, cu semnul mai mic. Descrescător: de la cel mai mare la cel mai mic, cu semnul mai mare.', s: { obiecte: [], creta: ['crescător: 120 < 1 200 < 12 000 < 120 000', 'descrescător: 120 000 > 12 000 > 1 200 > 120'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Cinci școli au strâns dopuri de plastic pentru reciclare. Le ordonăm descrescător, de la cele mai multe dopuri la cele mai puține. Întâi ne uităm câte cifre are fiecare număr.', s: { obiecte: scoli(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Școala Mare are un număr de cinci cifre, deci vine ultima. Școala Nouă și Școala Albastră au cifra cinci la zecile de mii, deci vin primele.', s: { obiecte: scoli([2, 4, 0, 3, 1], [1, 2, 4]) } },
  { c: 'B', q: { text: 'Care vine primul, descrescător: 152 060 sau 150 260?', rostit: 'În ordine descrescătoare, care număr vine primul: o sută cincizeci și două de mii șaizeci sau o sută cincizeci de mii două sute șaizeci?', var: ['152 060', '150 260'], corect: '152 060', bine: 'Corect! La unitățile de mii, doi este mai mare decât zero.', rau: 'Sutele de mii și zecile de mii sunt egale. La unitățile de mii, doi este mai mare decât zero, deci o sută cincizeci și două de mii șaizeci vine primul.' }, s: { obiecte: scoli([2, 4, 0, 3, 1], [2, 4]) } },
  { c: 'B', poza: 'arata', t: 'La fel, Școala Verde are mai multe dopuri decât Școala din Deal. Iată ordinea descrescătoare. Citită de la coadă la cap, devine ordinea crescătoare.', s: { obiecte: scoli([2, 4, 0, 3, 1]), creta: ['152 060 > 150 260 > 125 600 > 125 060 > 98 900'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Din cifre date putem forma cel mai mare și cel mai mic număr. Cu cifrele opt, zero, cinci, trei, nouă și unu, cel mai mare număr are cifrele așezate descrescător. La cel mai mic, zeroul nu poate sta primul, deci începem cu unu.', s: { obiecte: [], creta: ['cifrele: 8, 0, 5, 3, 9, 1', 'cel mai mare: 985 310', 'cel mai mic: 103 589'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cu cifrele 7, 0, 2, 4, 6, 9, folosite o dată, cel mai mic număr de șase cifre este…', rostit: 'Cu cifrele șapte, zero, doi, patru, șase și nouă, folosite câte o dată, care este cel mai mic număr de șase cifre?', var: ['204 679', '240 679', '976 420'], corect: '204 679', bine: 'Bravo! Începem cu cea mai mică cifră diferită de zero, doi, apoi punem zeroul și restul cifrelor crescător.', rau: 'Zeroul nu poate fi prima cifră. Începem cu doi, apoi punem zero, patru, șase, șapte, nouă: două sute patru mii șase sute șaptezeci și nouă.' }, s: { creta: ['cifrele: 7, 0, 2, 4, 6, 9'], cretaY: 150 } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: cifrele mari ne păcălesc. Nouăzeci și nouă de mii nouă sute nouăzeci și nouă are numai cifre de nouă, dar este mai mic decât o sută de mii unu. Numărăm întâi cifrele!', s: { obiecte: [nr('a', 99999, 170, 120, { l: '5 cifre' }), nr('b', 100001, 454, 120, { l: '6 cifre' })], creta: ['!99 999 < 100 001'], cretaY: 250 } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: numerele spuse cu mii. Patru sute cincizeci de mii și patru sute cinci mii se aud asemănător. Le scriem cu cifre și le comparăm pe ordine.', s: { obiecte: doua(450000, 405000, ['zm']), creta: ['!450 000 > 405 000'], cretaY: 290 } },
  { c: 'B', q: { text: '60 de mii ? 600 000', rostit: 'Ce semn punem între șaizeci de mii și șase sute de mii?', var: ['<', '>', '='], corect: '<', bine: 'Corect! Șaizeci de mii se scrie cu cinci cifre, iar șase sute de mii cu șase.', rau: 'Scriem întâi cu cifre: șaizeci de mii are cinci cifre, șase sute de mii are șase. Deci primul este mai mic.' }, s: { obiecte: [], creta: ['60 de mii ? 600 000'], cretaY: 150 } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: predecesorul greșit. Predecesorul lui șapte sute de mii nu este șase sute nouăzeci și nouă de mii. Scădem doar unu, nu o mie. A patra capcană: semnul întors. Vârful arată mereu spre numărul mai mic.', s: { obiecte: [], creta: ['700 000 − 1 = ?', 'greșit: 699 000', '!corect: 699 999'], cretaY: 110 } },
  { c: 'B', q: { text: 'Care scriere este corectă?', var: ['505 050 < 550 050', '505 050 > 550 050', '550 050 < 505 050'], corect: '505 050 < 550 050', bine: 'Bravo! La zecile de mii, zero este mai mic decât cinci, iar vârful semnului arată spre numărul mai mic.', rau: 'Cinci sute cinci mii cincizeci este mai mic, pentru că la zecile de mii are zero. Vârful semnului trebuie să arate spre el.' }, s: { obiecte: doua(505050, 550050, ['zm']), creta: [] } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Un muzeu și-a numărat vizitatorii în trei luni de vară. Vrem să aflăm în ce lună au venit cei mai mulți și în ce lună cei mai puțini.', s: { obiecte: muzeu(), creta: [] } },
  { c: 'B', q: { text: 'În ce lună au venit cei mai puțini vizitatori?', var: ['august', 'iunie', 'iulie'], corect: 'august', bine: 'Corect! În iunie și în august clasa miilor este egală. La sute, trei este mai mic decât patru, deci august.', rau: 'Iulie are cei mai mulți vizitatori. Iunie și august au aceeași clasă a miilor. La sute, trei este mai mic decât patru, deci august are cei mai puțini.' }, s: { obiecte: muzeu([0, 2]) } },
  { c: 'B', poza: 'arata', t: 'Acum o ghicitoare. Pe un bilet s-a șters o cifră. Știm că numărul este mai mare decât șase sute optzeci și două de mii cinci sute.', s: { obiecte: [nr('bilet', '6▢2 418', 312, 110, { m: 48, bg: '#fde68a', l: 'o cifră s-a șters' })], creta: ['6▢2 418 > 682 500'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce cifră s-a șters?', rostit: 'Ce cifră s-a șters de pe bilet?', var: [9, 8, 7], corect: 9, bine: 'Bravo! Cu nouă obținem șase sute nouăzeci și două de mii patru sute optsprezece, care este mai mare.', rau: 'Încercăm cu opt: șase sute optzeci și două de mii patru sute optsprezece. La sute, patru este mai mic decât cinci, deci e prea mic. Doar cu nouă numărul este mai mare.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar pe ordine sau pe clase, de la stânga. La vecini adun sau scad doar unu.', s: { obiecte: [], creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Pasul 1: numărul cu mai multe cifre este mai mare.', 'Pasul 2: la fel de multe cifre? Le scriem pe ordine.', 'Pasul 3: de la stânga, prima pereche de cifre diferite hotărăște.', 'Pe axă, numărul mai mare stă mai la dreapta.', 'Succesorul: cu 1 mai mare. Predecesorul: cu 1 mai mic. Zero nu are predecesor.', 'Crescător: de la mic la mare. Descrescător: de la mare la mic.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Algoritm de comparare: pașii făcuți mereu în aceeași ordine.', 'Succesor: numărul care urmează imediat.', 'Predecesor: numărul care vine imediat înainte.', 'Crescător: de la cel mai mic la cel mai mare.', 'Descrescător: de la cel mai mare la cel mai mic.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Semnele: < (mai mic decât), > (mai mare decât), = (egal cu). Vârful semnului arată spre numărul mai mic.',
    'Algoritmul de comparare, pasul 1: numărul cu mai multe cifre este mai mare (99 999 < 100 000).',
    'Pasul 2 și 3: la același număr de cifre, le scriem pe ordine și comparăm de la stânga; prima pereche de cifre diferite hotărăște (527 384 < 527 834).',
    'Putem compara și pe clase: întâi clasa miilor, apoi clasa unităților.',
    'Pe axa numerelor, numărul mai mare stă mai la dreapta.',
    'Succesorul unui număr este cu 1 mai mare, predecesorul cu 1 mai mic. 0 nu are predecesor. 700 000 − 1 = 699 999.',
    'Ordonare crescătoare: de la cel mai mic la cel mai mare; descrescătoare: de la cel mai mare la cel mai mic.',
    'Cel mai mic număr de 6 cifre este 100 000, cel mai mare este 999 999.',
  ],
  cuvinte: [
    { cuvant: 'algoritm de comparare', sens: 'pașii pe care îi facem mereu, în aceeași ordine, ca să comparăm două numere' },
    { cuvant: 'succesor', sens: 'numărul care vine imediat după un număr (cu 1 mai mare)' },
    { cuvant: 'predecesor', sens: 'numărul care vine imediat înaintea unui număr (cu 1 mai mic)' },
    { cuvant: 'crescător', sens: 'de la cel mai mic la cel mai mare' },
    { cuvant: 'descrescător', sens: 'de la cel mai mare la cel mai mic' },
  ],
  intrebari: [
    { q: 'Ce semn punem între 408 917 și 408 971?', r: '< (la zeci, 1 < 7)' },
    { q: 'Care sunt predecesorul și succesorul lui 600 000?', r: '599 999 și 600 001' },
    { q: 'Ordonează crescător: 72 500, 705 200, 702 500.', r: '72 500 < 702 500 < 705 200' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi numără cifrele. Dacă sunt la fel de multe, compară pe ordine, de la stânga, până la prima pereche de cifre diferite.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('824 105 ? 824 015', 'Ce semn punem între opt sute douăzeci și patru de mii o sută cinci și opt sute douăzeci și patru de mii cincisprezece?', '>', ['<', '='], 'Clasa miilor este egală. Compară sutele.'),
    e('99 990 ? 100 000', 'Ce semn punem între nouăzeci și nouă de mii nouă sute nouăzeci și o sută de mii?', '<', ['>', '='], 'Numără cifrele fiecărui număr.'),
    e('Succesorul lui 449 999 este…', 'Care este succesorul lui patru sute patruzeci și nouă de mii nouă sute nouăzeci și nouă?', '450 000', ['449 998', '440 000'], 'Succesorul este cu unu mai mare. Cifrele de nouă devin zero.'),
    e('Predecesorul lui 200 000 este…', 'Care este predecesorul lui două sute de mii?', '199 999', ['199 000', '200 001'], 'Predecesorul este cu unu mai mic. Zerourile devin nouă.'),
    // mediu
    e('Cel mai mic: 370 650, 307 650, 370 560', 'Care număr este cel mai mic: trei sute șaptezeci de mii șase sute cincizeci, trei sute șapte mii șase sute cincizeci sau trei sute șaptezeci de mii cinci sute șaizeci?', '307 650', ['370 560', '370 650'], 'Sutele de mii sunt egale. Compară zecile de mii.'),
    e('Ce număr NU are predecesor?', 'Care număr natural nu are predecesor?', 0, [1, '1 000 000'], 'Numerele naturale încep de la zero.'),
    e('Care număr este cuprins între 650 000 și 660 000?', 'Care număr este cuprins între șase sute cincizeci de mii și șase sute șaizeci de mii?', '655 000', ['665 000', '605 500'], 'Numărul trebuie să fie mai mare decât primul și mai mic decât al doilea.'),
    e('Descrescător: 560 060, 506 600, 560 600, 506 060. Al treilea este…', 'Ordonăm descrescător numerele cinci sute șaizeci de mii șaizeci, cinci sute șase mii șase sute, cinci sute șaizeci de mii șase sute și cinci sute șase mii șaizeci. Care număr este al treilea?', '506 600', ['560 060', '506 060'], 'Compară întâi clasa miilor: cinci sute șaizeci sau cinci sute șase. Apoi compară clasa unităților.'),
    e('38 de mii ? 308 000', 'Ce semn punem între treizeci și opt de mii și trei sute opt mii?', '<', ['>', '='], 'Scrie întâi treizeci și opt de mii cu cifre, apoi numără cifrele.'),
    // de gândire
    e('Cel mai mare număr de 6 cifre mai mic decât 500 000 este…', 'Care este cel mai mare număr de șase cifre mai mic decât cinci sute de mii?', '499 999', ['490 000', '499 990'], 'Este chiar predecesorul lui cinci sute de mii.'),
    e('Cu cifrele 5, 0, 8, 1, 3, 6 (o dată fiecare), cel mai mare număr este…', 'Cu cifrele cinci, zero, opt, unu, trei și șase, folosite câte o dată, care este cel mai mare număr de șase cifre?', '865 310', ['856 310', '103 568'], 'Așază cifrele de la cea mai mare la cea mai mică.'),
    e('Câte numere de 6 cifre sunt mai mici decât 100 005?', 'Câte numere de șase cifre sunt mai mici decât o sută de mii cinci?', 5, [6, 4], 'Cel mai mic număr de șase cifre este o sută de mii. Scrie numerele de la el până la o sută de mii cinci, fără o sută de mii cinci.'),
    e('34▢ 512 < 343 000. Ce cifră poate fi în căsuță?', 'În numărul de pe ecran lipsește cifra unităților de mii. Numărul trebuie să fie mai mic decât trei sute patruzeci și trei de mii. Ce cifră poate fi în căsuță?', 2, [3, 5], 'Compară cifra lipsă cu trei, cifra unităților de mii din al doilea număr. Dacă ar fi trei, la sute cinci este mai mare decât zero.'),
  ];
}

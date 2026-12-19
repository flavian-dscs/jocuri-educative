// Matematică, clasa a IV-a (varianta Completă): Compararea și ordonarea numerelor până la 1 000 000, pe larg: algoritmul de comparare
// în trei pași (numărul de cifre, scrierea pe ordine, prima pereche de cifre diferite), compararea mai rapidă pe clase, axa numerelor
// din zece mii în zece mii, ordonarea a cinci numere, predecesorul și succesorul la trecerea peste ordine, numerele cuprinse între
// două numere; capcanele (cifrele de nouă, zerourile, numerele spuse „în mii”, predecesorul greșit); aplicații cu un tabel
// de vizitatori și cu o cifră ascunsă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-comparare-1000000-complet', baza: 'cl4-comparare-1000000', titlu: 'Comparăm și ordonăm numerele până la 1 000 000', icon: '⚖️', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-comparare-ordonare-1000000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// numerele mari se scriu pe tablă cu cifrele grupate câte trei: 527 384
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// un cartonaș cu un număr; `l` = eticheta mică, dedesubt
const nr = (k, w, x, y, alt = {}) => ({ k, w: typeof w === 'number' ? fmt(w) : w, box: true, bg: '#fffbea', m: 32, x, y, ...alt });
// două numere de șase cifre, unul sub altul, pe ordine: SM ZM UM | S Z U; `lum` = ordinele luminate
const COLS = [['sm', 'SM'], ['zm', 'ZM'], ['um', 'UM'], ['s', 'S'], ['z', 'Z'], ['u', 'U']];
const XS = [102, 172, 242, 382, 452, 522];
const doua = (a, b, lum = []) => [
  { k: 'clM', w: 'clasa miilor', box: true, bg: '#bfdbfe', m: 18, x: 172, y: 26 },
  { k: 'clU', w: 'clasa unităților', box: true, bg: '#bbf7d0', m: 18, x: 452, y: 26 },
  ...COLS.map(([p, w], i) => ({ k: `h${p}`, w, m: 24, c: '#fde68a', x: XS[i], y: 70 })),
  ...[[a, 'a', 132], [b, 'b', 208]].flatMap(([n, r, y]) => COLS.map(([p], i) => ({ k: `${r}${p}`, w: String(n)[i], box: true, m: 40, x: XS[i], y, bg: lum.includes(p) ? '#fde68a' : '#fffbea', lumina: lum.includes(p) }))),
];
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
const scoli = (ordine = [0, 1, 2, 3, 4], lum = []) => ordine.map((i, poz) => nr(`sc${i}`, SCOLI[i][1], 72 + poz * 120, 120, { m: 22, l: SCOLI[i][0], lumina: lum.includes(i) }));
// tabelul cu vizitatorii grădinii zoologice în trei ani
const ANI = [['2022', 215430], ['2023', 252340], ['2024', 215340]];
const zoo = (lum = []) => [
  { k: 'zoo', e: '🦒', m: 60, x: 312, y: 40 },
  ...ANI.flatMap(([a, n], i) => [nr(`an${i}`, `anul ${a}`, 200, 110 + i * 70, { m: 24, bg: '#bfdbfe' }), nr(`viz${i}`, n, 420, 110 + i * 70, { m: 26, lumina: lum.includes(i) })]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg să comparăm și să ordonăm numerele până la un milion. Vom folosi algoritmul de comparare, axa numerelor și vecinii fiecărui număr.' },
  { c: 'C', poza: 'gandeste', t: 'Semnele mai mic, mai mare și egal le știu. Se schimbă ceva la numerele de șase cifre?' },
  { c: 'B', poza: 'arata', t: 'Semnele rămân aceleași, iar vârful arată tot spre numărul mai mic. Se schimbă doar lungimea: acum avem două clase, fiecare cu câte trei ordine.', s: { obiecte: [], creta: ['350 000 > 35 000', '35 000 < 350 000', 'vârful arată spre numărul mai mic'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Comparăm numere mari când vedem care oraș are mai mulți locuitori, care echipă a strâns mai multe puncte sau care preț este mai mic.', s: { obiecte: [{ k: 'oras', e: '🏙️', l: 'locuitori', m: 70, x: 140, y: 120 }, { k: 'cupa', e: '🏆', l: 'puncte', m: 70, x: 312, y: 120 }, { k: 'pret', e: '🏷️', l: 'prețuri', m: 70, x: 484, y: 120 }], creta: [] } },
  { c: 'B', q: { text: 'Ce semn punem? 99 999 ? 100 000', rostit: 'Ce semn punem între nouăzeci și nouă de mii nouă sute nouăzeci și nouă și o sută de mii?', var: ['<', '>', '='], corect: '<', bine: 'Bravo! Cel mai mare număr de cinci cifre este mai mic decât cel mai mic număr de șase cifre.', rau: 'Numărăm cifrele: primul are cinci, al doilea are șase. Deci primul este mai mic, chiar dacă are numai cifre de nouă.' }, s: { obiecte: [], creta: ['99 999 ? 100 000'], cretaY: 150 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată algoritmul de comparare, adică pașii pe care îi facem mereu în aceeași ordine. Primul pas: numărăm cifrele. Numărul care are mai multe cifre este mai mare.', s: { creta: ['Pasul 1: numărăm cifrele.'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Al doilea pas: dacă au la fel de multe cifre, le scriem unul sub altul, pe ordine. Al treilea pas: comparăm de la stânga la dreapta și ne oprim la prima pereche de cifre diferite.', s: { creta: ['Pasul 1: numărăm cifrele.', 'Pasul 2: le scriem pe ordine.', 'Pasul 3: căutăm prima pereche de cifre diferite.'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Comparăm cinci sute douăzeci și șapte de mii trei sute optzeci și patru cu cinci sute douăzeci și șapte de mii opt sute treizeci și patru. Clasa miilor este la fel. La sute, trei este mai mic decât opt.', s: { obiecte: doua(527384, 527834, ['s']), creta: ['!527 384 < 527 834'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Putem merge și mai repede, pe clase. Citim clasa miilor ca pe un număr de trei cifre: cinci sute douăzeci și șapte și cinci sute douăzeci și șapte. Sunt egale, deci trecem la clasa unităților.', s: { obiecte: doua(527384, 527834, MII), creta: ['527 = 527'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'În clasa unităților comparăm trei sute optzeci și patru cu opt sute treizeci și patru. Primul este mai mic, deci tot numărul este mai mic. Am ajuns la același răspuns.', s: { obiecte: doua(527384, 527834, UNIT), creta: ['527 = 527', '384 < 834'], cretaY: 290 } },
  { c: 'B', q: { text: 'Ce semn punem? 613 250 ? 632 105', rostit: 'Ce semn punem între șase sute treisprezece mii două sute cincizeci și șase sute treizeci și două de mii o sută cinci?', var: ['<', '>', '='], corect: '<', bine: 'Corect! În clasa miilor, șase sute treisprezece este mai mic decât șase sute treizeci și doi. Restul nu mai contează.', rau: 'Comparăm clasa miilor: șase sute treisprezece și șase sute treizeci și doi. La zecile de mii, unu este mai mic decât trei, deci primul număr este mai mic.' }, s: { obiecte: doua(613250, 632105), creta: ['613 250 ? 632 105'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Mai putem compara și pe axa numerelor. Aici gradațiile merg din zece mii în zece mii. Cu cât un număr stă mai la dreapta, cu atât este mai mare.', s: { obiecte: axa(200000, 10000, [240000, 290000]), creta: ['240 000 < 290 000'], cretaY: 320 } },
  { c: 'B', q: { text: 'Care număr stă mai la dreapta pe axă: 270 000 sau 207 000?', rostit: 'Care număr stă mai la dreapta pe axă: două sute șaptezeci de mii sau două sute șapte mii?', var: ['270 000', '207 000'], corect: '270 000', bine: 'Bravo! Două sute șaptezeci de mii este mai mare, deci stă mai la dreapta. Două sute șapte mii este aproape de începutul axei.', rau: 'Pe axă, numărul mai mare stă mai la dreapta. La zecile de mii, șapte este mai mare decât zero, deci două sute șaptezeci de mii stă mai la dreapta.' }, s: { obiecte: axa(200000, 10000, [270000, 207000]), creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu, iar eu te ajut. Comparăm o sută nouă mii nouă sute nouăzeci și nouă cu o sută zece mii. Cu ce începi?', s: { obiecte: doua(109999, 110000) } },
  { c: 'C', poza: 'gandeste', t: 'Amândouă au șase cifre. Sutele de mii sunt egale, unu și unu. La zecile de mii, zero este mai mic decât unu. Deci primul număr este mai mic!', s: { obiecte: doua(109999, 110000, ['zm']), creta: ['!109 999 < 110 000'], cretaY: 290 } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Cifrele de nouă de la sfârșit nu au mai contat. De fapt, cele două numere sunt vecine. Acum ordonăm cinci numere deodată.' },
  { c: 'B', poza: 'arata', t: 'Cinci școli au strâns dopuri de plastic pentru reciclare. Le ordonăm descrescător, de la cel mai mare număr de dopuri la cel mai mic.', s: { obiecte: scoli(), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Școala Mare are un număr de cinci cifre, deci vine ultima. Școala Nouă și Școala Albastră au o sută cincizeci și ceva de mii, deci ele vin primele.', s: { obiecte: scoli([2, 4, 0, 3, 1], [1, 2, 4]) } },
  { c: 'B', q: { text: 'Care vine primul, descrescător: 152 060 sau 150 260?', rostit: 'În ordine descrescătoare, care număr vine primul: o sută cincizeci și două de mii șaizeci sau o sută cincizeci de mii două sute șaizeci?', var: ['152 060', '150 260'], corect: '152 060', bine: 'Corect! La unitățile de mii, doi este mai mare decât zero. Școala Nouă a strâns cele mai multe dopuri.', rau: 'Sutele de mii și zecile de mii sunt egale. La unitățile de mii, doi este mai mare decât zero, deci o sută cincizeci și două de mii șaizeci vine primul.' }, s: { obiecte: scoli([2, 4, 0, 3, 1], [2, 4]) } },
  { c: 'B', poza: 'arata', t: 'La fel comparăm Școala Verde cu Școala din Deal: o sută douăzeci și cinci de mii șase sute este mai mare. Iată ordinea descrescătoare. Citită invers, este ordinea crescătoare.', s: { obiecte: scoli([2, 4, 0, 3, 1]), creta: ['152 060 > 150 260 > 125 600 > 125 060 > 98 900'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Acum vecinii. Predecesorul este cu unu mai mic, iar succesorul este cu unu mai mare. Vecinii lui cinci sute de mii sunt patru sute nouăzeci și nouă de mii nouă sute nouăzeci și nouă și cinci sute de mii unu.', s: { obiecte: [nr('a', 499999, 120, 110, { l: 'predecesorul' }), nr('b', 500000, 312, 110, { bg: '#fde68a' }), nr('c', 500001, 504, 110, { l: 'succesorul' })], creta: ['500 000 − 1 = 499 999', '500 000 + 1 = 500 001'], cretaY: 230 } },
  { c: 'B', q: { text: 'Succesorul lui 239 999 este…', rostit: 'Care este succesorul lui două sute treizeci și nouă de mii nouă sute nouăzeci și nouă?', var: ['240 000', '239 998', '230 000', '249 999'], corect: '240 000', bine: 'Bravo! Adunăm unu. Toate cifrele de nouă devin zero, iar trei devine patru: două sute patruzeci de mii.', rau: 'Succesorul este cu unu mai mare. Patru cifre de nouă devin zero, iar zecile de mii cresc de la trei la patru: două sute patruzeci de mii.' }, s: { obiecte: [nr('a', 239998, 120, 110), nr('b', 239999, 312, 110, { bg: '#fde68a' }), nr('c', '?', 504, 110, { lumina: true })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Putem căuta și numerele cuprinse între două numere. Între trei sute nouăzeci și nouă de mii nouă sute nouăzeci și șapte și patru sute de mii unu sunt exact trei numere. Capetele nu le numărăm.', s: { obiecte: [399997, 399998, 399999, 400000, 400001].map((n, i) => nr(`v${i}`, n, 72 + i * 120, 130, { m: 22, bg: i === 0 || i === 4 ? '#bfdbfe' : '#fde68a', lumina: i > 0 && i < 4 })), creta: ['între 399 997 și 400 001: trei numere'], cretaY: 230 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cifrele mari ne păcălesc. Nouăzeci și nouă de mii nouă sute nouăzeci și nouă are numai cifre de nouă, dar este mai mic decât o sută de mii unu. Numărăm întâi cifrele!', s: { obiecte: [nr('a', 99999, 170, 120, { l: '5 cifre' }), nr('b', 100001, 454, 120, { l: '6 cifre' })], creta: ['!99 999 < 100 001'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: zerourile. Trei sute de mii cincizeci și trei sute cinci mii se aud asemănător. Scrise pe ordine, se vede clar: la unitățile de mii, primul are zero, al doilea are cinci.', s: { obiecte: doua(300050, 305000, ['um']), creta: ['!300 050 < 305 000'], cretaY: 290 } },
  { c: 'B', q: { text: '450 de mii ? 405 000', rostit: 'Ce semn punem între patru sute cincizeci de mii și patru sute cinci mii?', var: ['>', '<', '='], corect: '>', bine: 'Corect! Patru sute cincizeci de mii se scrie patru, cinci, zero, urmat de trei zerouri. La zecile de mii, cinci este mai mare decât zero.', rau: 'Întâi scriem amândouă numerele cu cifre: patru sute cincizeci de mii și patru sute cinci mii. La zecile de mii, cinci este mai mare decât zero, deci punem semnul mai mare.' }, s: { obiecte: [], creta: ['450 de mii ? 405 000', '450 000 ? 405 000'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: predecesorul greșit. Predecesorul lui șapte sute de mii nu este șase sute nouăzeci și nouă de mii. Scădem doar unu, nu o mie, deci zerourile devin nouă.', s: { creta: ['700 000 − 1 = ?', 'greșit: 699 000', '!corect: 699 999'], cretaY: 120 } },
  { c: 'B', q: { text: 'Predecesorul lui 510 000 este…', rostit: 'Care este predecesorul lui cinci sute zece mii?', var: ['509 999', '509 000', '510 001', '500 999'], corect: '509 999', bine: 'Bravo! Cinci sute zece mii minus unu fac cinci sute nouă mii nouă sute nouăzeci și nouă.', rau: 'Predecesorul este cu unu mai mic. Cele patru zerouri devin nouă, iar unu de la zecile de mii devine zero: cinci sute nouă mii nouă sute nouăzeci și nouă.' }, s: { creta: ['510 000 − 1 = ?'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O grădină zoologică și-a numărat vizitatorii în trei ani la rând. Vrem să aflăm în ce an au venit cei mai mulți și în ce an cei mai puțini.', s: { obiecte: zoo(), creta: [] } },
  { c: 'B', q: { text: 'În ce an au venit cei mai puțini vizitatori?', rostit: null, var: ['2024', '2022', '2023'], corect: '2024', bine: 'Corect! În anul două mii douăzeci și patru au venit două sute cincisprezece mii trei sute patruzeci de vizitatori. La sute, trei este mai mic decât patru.', rau: 'Anul două mii douăzeci și trei are cei mai mulți vizitatori. Ceilalți doi ani au clasa miilor egală, două sute cincisprezece. La sute, trei este mai mic decât patru, deci anul două mii douăzeci și patru.' }, s: { obiecte: zoo([0, 2]) } },
  { c: 'B', poza: 'arata', t: 'Acum o ghicitoare. Pe un bilet s-a șters o cifră. Știm că numărul este mai mare decât șase sute optzeci și două de mii cinci sute. Ce cifră s-a șters?', s: { obiecte: [nr('bilet', '6▢2 418', 312, 110, { m: 48, bg: '#fde68a', l: 'o cifră s-a șters' })], creta: ['6▢2 418 > 682 500'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ce cifră s-a șters?', rostit: null, var: [9, 8, 7], corect: 9, bine: 'Bravo! Cu nouă obținem șase sute nouăzeci și două de mii patru sute optsprezece, care este mai mare. Cu opt, numărul ar fi mai mic.', rau: 'Încercăm cu opt: șase sute optzeci și două de mii patru sute optsprezece. La sute, patru este mai mic decât cinci, deci e prea mic. Doar cu nouă numărul este mai mare.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Număr cifrele, apoi compar pe clase sau ordin cu ordin, de la stânga. Iar la vecini adun sau scad doar unu.', s: { obiecte: [], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte algoritmul de comparare și ordonare a numerelor până la un milion.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Comparăm și ordonăm numerele mari', randuri: ['Pasul 1: numărul cu mai multe cifre este mai mare.', 'Pasul 2: la fel de multe cifre, le scriem pe ordine.', 'Pasul 3: de la stânga, căutăm prima pereche de cifre diferite.', 'Crescător: de la mic la mare. Descrescător: de la mare la mic.', 'Predecesorul lui 700 000 este 699 999, succesorul este 700 001.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întâi numără cifrele. Dacă sunt la fel de multe, compară pe clase sau ordin cu ordin, de la stânga.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('824 105 ? 824 015', 'Ce semn punem între opt sute douăzeci și patru de mii o sută cinci și opt sute douăzeci și patru de mii cincisprezece?', '>', ['<', '='], 'Clasa miilor este egală. Compară sutele.'),
    b('Cel mai mic: 370 650, 307 650, 370 560', 'Care număr este cel mai mic: trei sute șaptezeci de mii șase sute cincizeci, trei sute șapte mii șase sute cincizeci sau trei sute șaptezeci de mii cinci sute șaizeci?', '307 650', ['370 560', '370 650'], 'Sutele de mii sunt egale. Compară zecile de mii.'),
    b('Succesorul lui 449 999 este…', 'Care este succesorul lui patru sute patruzeci și nouă de mii nouă sute nouăzeci și nouă?', '450 000', ['449 998', '440 000'], 'Succesorul este cu unu mai mare. Cifrele de nouă devin zero.'),
    // mediu
    e('Câte numere sunt între 199 997 și 200 002?', 'Câte numere sunt cuprinse între o sută nouăzeci și nouă de mii nouă sute nouăzeci și șapte și două sute de mii doi?', 4, [5, 3], 'Scrie-le pe rând, fără cele două capete.'),
    e('Descrescător: 560 060, 506 600, 560 600, 506 060. Al treilea este…', 'Ordonăm descrescător numerele cinci sute șaizeci de mii șaizeci, cinci sute șase mii șase sute, cinci sute șaizeci de mii șase sute și cinci sute șase mii șaizeci. Care număr este al treilea?', '506 600', ['560 060', '506 060'], 'Compară întâi clasa miilor: cinci sute șaizeci sau cinci sute șase. Apoi compară clasa unităților.'),
    e('38 de mii ? 308 000', 'Ce semn punem între treizeci și opt de mii și trei sute opt mii?', '<', ['>', '='], 'Scrie întâi treizeci și opt de mii cu cifre, apoi numără cifrele.'),
    // de gândire
    e('Cel mai mare număr de 6 cifre mai mic decât 500 000 este…', 'Care este cel mai mare număr de șase cifre mai mic decât cinci sute de mii?', '499 999', ['490 000', '499 990'], 'Este chiar predecesorul lui cinci sute de mii.'),
    e('Câte numere de 6 cifre sunt mai mici decât 100 005?', 'Câte numere de șase cifre sunt mai mici decât o sută de mii cinci?', 5, [6, 4], 'Cel mai mic număr de șase cifre este o sută de mii. Scrie numerele de la el până la o sută de mii cinci, fără o sută de mii cinci.'),
  ];
}

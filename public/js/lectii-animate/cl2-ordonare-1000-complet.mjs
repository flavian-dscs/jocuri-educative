// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Ordonăm numerele până la 1000, pe larg:
// vecinii (cu unu, cu zece, cu o sută), compararea pe sute, zeci și unități, axa numerelor (din sută în sută și din zece în zece),
// ordonarea crescătoare și descrescătoare, șiruri cu pas, numerele cuprinse între două numere, capcanele (cifrele mari,
// numerele de două cifre, zero la sute), cel mai mic și cel mai mare număr de trei cifre, aplicații (puncte, cărți, prețuri). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-ordonare-1000-complet', baza: 'cl2-ordonare-1000', titlu: 'Ordonăm numerele până la 1000', icon: '📏', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-ordonare-0-1000'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// trei numere pe cartonașe, unul lângă altul; cel din mijloc (galben) are vecinii de o parte și de alta
const vecini = (a, b, c, asc = []) => [a, b, c].map((n, i) => ({ k: `v${i}`, w: asc.includes(i) ? '?' : String(n), l: ['înainte', 'numărul', 'după'][i], box: true, bg: i === 1 ? '#fde68a' : '#fffbea', m: 44, x: 150 + i * 162, y: 110 }));
// axa numerelor: o linie cu 11 gradații, din `pas` în `pas`, pornind de la `de`;
// `asc` = gradația cu „?” și săgeata deasupra, `lum` = gradațiile luminate,
// `semne` = numere arătate pe cartonașe deasupra axei, la locul lor (pe două înălțimi, ca să nu se suprapună)
const AX = (i) => 42 + i * 54;
const axa = (de, pas, { asc = null, lum = [], semne = [], y = 200 } = {}) => [
  { k: 'linie', w: '—'.repeat(23), m: 26, c: '#fff', x: 312, y },
  ...Array.from({ length: 11 }, (_, i) => {
    const v = de + i * pas;
    return { k: `t${i}`, w: '|', l: v === asc ? '?' : String(v), m: 30, c: v === asc || lum.includes(v) ? '#fde68a' : '#fff', x: AX(i), y: y + 16, lumina: lum.includes(v) };
  }),
  ...(asc != null ? [{ k: 'sageata', e: '⬇️', m: 40, x: AX((asc - de) / pas), y: y - 52 }] : []),
  ...semne.map((n, i) => ({ k: `m${n}`, w: String(n), box: true, bg: '#fde68a', m: 24, x: Math.round(AX((n - de) / pas)), y: y - 60 - (i % 2) * 64 })),
];
// numerele de ordonat, pe cartonașe galbene; cheia rămâne aceeași, ca să se mute animat; `l` = eticheta de sub cartonaș
const PUNCTE = { 406: 'Ana', 398: 'Mihai', 460: 'Ioana' };
const carti = (nr, y = 110, l = () => undefined) => nr.map((n, i) => ({ k: `c${n}`, w: String(n), l: l(n), box: true, bg: '#fde68a', m: 40, x: Math.round((624 * (i + 1)) / (nr.length + 1)), y }));
const copii = (nr) => carti(nr, 110, (n) => PUNCTE[n]);
// două numere unul sub altul, pe coloanele S Z U (sute, zeci, unități); coloana `lum` este cea care decide
const XS = 232, XZ = 312, XU = 392;
const randCifre = (p, n, y, lum) => [['s', 100, XS], ['z', 10, XZ], ['u', 1, XU]]
  .filter(([, o]) => n >= o || o === 1)
  .map(([col, o, x]) => ({ k: `${p}${col}`, w: String(Math.floor(n / o) % 10), box: true, m: 44, x, y, bg: lum === col ? '#fde68a' : '#fffbea', lumina: lum === col }));
const compara = (a, b, lum = null) => [
  ...[['hs', 'S', XS], ['hz', 'Z', XZ], ['hu', 'U', XU]].map(([k, w, x]) => ({ k, w, m: 30, c: '#fde68a', x, y: 30 })),
  ...randCifre('a', a, 95, lum),
  ...randCifre('b', b, 170, lum),
];
// un șir de numere din zece în zece, cu ultimul ascuns
const sir = (nr) => nr.map((n, i) => ({ k: `s${i}`, w: n == null ? '?' : String(n), box: true, bg: n == null ? '#fde68a' : '#fffbea', m: 40, x: Math.round((624 * (i + 1)) / (nr.length + 1)), y: 120 }));
const CIFRE730 = [['d7', '7'], ['d3', '3'], ['d0', '0']].map(([k, w], i) => ({ k, w, box: true, bg: '#bfdbfe', m: 48, x: 212 + i * 100, y: 90 }));
const CARTI = [
  { k: 'cr', e: '📕', l: '128 de pagini', m: 70, x: 130, y: 100 },
  { k: 'cv', e: '📗', l: '96 de pagini', m: 70, x: 312, y: 100 },
  { k: 'ca', e: '📘', l: '312 pagini', m: 70, x: 494, y: 100 },
];
const TROTINETE = [485, 458, 548].map((n, i) => ({ k: `tr${i}`, e: '🛴', l: `${n} lei`, m: 70, x: 130 + i * 182, y: 100 }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi punem în ordine numerele până la o mie. Învățăm pe larg cum le comparăm, cum le găsim locul pe axă și cum le așezăm în șir.' },
  { c: 'C', poza: 'gandeste', t: 'La concursul de sărituri, Ana are patru sute șase puncte, Mihai trei sute nouăzeci și opt, iar Ioana patru sute șaizeci. Cine a câștigat?', s: { obiecte: copii([406, 398, 460]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aflăm imediat! A ordona înseamnă a așeza numerele unul după altul, după o regulă. Întâi ne amintim cum stau numerele unul lângă altul.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare număr are doi vecini. Vecinul dinainte este cu unu mai mic, iar vecinul de după este cu unu mai mare. Vecinii lui șase sute douăzeci și șapte sunt șase sute douăzeci și șase și șase sute douăzeci și opt.', s: { obiecte: vecini(626, 627, 628), creta: ['627 − 1 = 626', '627 + 1 = 628'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'Un număr are și vecini mai depărtați. Șase sute douăzeci și șapte stă între două zeci întregi: mai jos este șase sute douăzeci, mai sus este șase sute treizeci. Și stă între două sute întregi: șase sute și șapte sute.', s: { creta: ['620 < 627 < 630', '600 < 627 < 700'] } },
  { c: 'B', poza: 'arata', t: 'Acum comparăm. Scriem numerele unul sub altul: sute, zeci, unități. Ne uităm întâi la sute. Patru sute șase are patru sute, iar trei sute nouăzeci și opt are doar trei. Deci patru sute șase este mai mare.', s: { obiecte: compara(406, 398, 's'), creta: ['406 > 398'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Dacă sutele sunt egale, trecem la zeci. Patru sute șase are patru sute. Patru sute șaizeci are tot patru sute. La zeci, șase este mai mult decât zero. Deci patru sute șaizeci este mai mare.', s: { obiecte: compara(460, 406, 'z'), creta: ['460 > 406'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'Dacă și zecile sunt egale, decid unitățile. Patru sute șaizeci și trei este mai mare decât patru sute șaizeci și unu, pentru că trei este mai mult decât unu.', s: { obiecte: compara(463, 461, 'u'), creta: ['463 > 461'], cretaY: 240 } },
  { c: 'B', q: { text: 'Care este mai mare: 572 sau 527?', rostit: 'Care număr este mai mare: cinci sute șaptezeci și doi sau cinci sute douăzeci și șapte?', var: [572, 527, 'sunt egale'], corect: 572, bine: 'Bravo! Sutele sunt egale, câte cinci. La zeci, șapte este mai mult decât doi, deci cinci sute șaptezeci și doi este mai mare.', rau: 'Sutele sunt egale, câte cinci. Trecem la zeci: șapte față de doi. Cinci sute șaptezeci și doi este mai mare.' }, s: { obiecte: compara(572, 527), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Numerele au și un loc pe axa numerelor. Uite axa de la zero la o mie, din sută în sută. Cu cât un număr stă mai la dreapta, cu atât este mai mare.', s: { obiecte: axa(0, 100), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Punctele copiilor stau toate lângă patru sute, așa că mărim axa: de la trei sute șaizeci la patru sute șaizeci, din zece în zece. Mihai stă cel mai la stânga, apoi Ana, iar Ioana cel mai la dreapta.', s: { obiecte: axa(360, 10, { semne: [398, 406, 460] }) } },
  { c: 'B', q: { text: 'Ce număr arată săgeata?', rostit: null, var: [760, 706, 670], corect: 760, bine: 'Corect! Pornim de la șapte sute și facem șase pași de câte zece: șapte sute șaizeci.', rau: 'Numărăm din zece în zece de la șapte sute: șapte sute zece, douăzeci, treizeci, patruzeci, cincizeci, șaizeci. Săgeata arată șapte sute șaizeci.' }, s: { obiecte: axa(700, 10, { asc: 760 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ordonăm împreună punctele copiilor, crescător. Crescător înseamnă de la cel mai mic la cel mai mare, ca atunci când urci scările. Tu spui, eu mut cartonașele.', s: { obiecte: copii([406, 398, 460]), creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Cel mai mic este trei sute nouăzeci și opt, pentru că are doar trei sute. Apoi patru sute șase, apoi patru sute șaizeci.', s: { obiecte: copii([398, 406, 460]), creta: ['!398 < 406 < 460'], cretaY: 230 } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Descrescător înseamnă invers, de la cel mai mare la cel mai mic, ca atunci când cobori scările. Primul în șir este câștigătorul: Ioana, cu patru sute șaizeci de puncte.', s: { obiecte: copii([460, 406, 398]), creta: ['!460 > 406 > 398'], cretaY: 230 } },
  { c: 'B', q: { text: 'Ordonează crescător: 715, 157, 571, 517', rostit: 'Ordonează crescător numerele șapte sute cincisprezece, o sută cincizeci și șapte, cinci sute șaptezeci și unu și cinci sute șaptesprezece. Care este ordinea corectă?', var: ['157, 517, 571, 715', '157, 571, 517, 715', '715, 571, 517, 157'], corect: '157, 517, 571, 715', bine: 'Perfect! Întâi cel cu o sută, apoi cele două cu cinci sute, unde decid zecile: unu înaintea lui șapte. La sfârșit, șapte sute cincisprezece.', rau: 'Comparăm sutele: o sută este cel mai mic. Cinci sute șaptesprezece și cinci sute șaptezeci și unu au aceleași sute, dar zecile unu sunt mai puține decât șapte. Ultimul este șapte sute cincisprezece.' }, s: { obiecte: carti([715, 157, 571, 517]), creta: [] } },
  { c: 'B', q: { text: 'Numărăm descrescător, din zece în zece: 930, 920, 910, ?', rostit: 'Numărăm descrescător, din zece în zece: nouă sute treizeci, nouă sute douăzeci, nouă sute zece. Ce număr urmează?', var: [900, 909, 990], corect: 900, bine: 'Bravo! Coborâm câte zece: după nouă sute zece vine nouă sute.', rau: 'Fiecare număr este cu zece mai mic decât cel dinainte. Nouă sute zece minus zece fac nouă sute.' }, s: { obiecte: sir([930, 920, 910, null]) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc ceva mai greu? Ce numere stau între trei sute nouăzeci și șapte și patru sute doi?', s: { obiecte: axa(396, 1, { lum: [397, 402] }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Le căutăm pe axă. Între ele stau trei sute nouăzeci și opt, trei sute nouăzeci și nouă, patru sute, apoi patru sute unu. Atenție: cele două capete nu intră, ele doar mărginesc șirul.', s: { obiecte: axa(396, 1, { lum: [398, 399, 400, 401] }), creta: ['398, 399, 400, 401'], cretaY: 50 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ne lăsăm păcăliți de cifrele mari. Două sute nouăzeci și nouă are doi de nouă, dar trei sute unu este mai mare. Hotărăsc sutele: trei față de doi.', s: { obiecte: compara(301, 299, 's'), creta: ['301 > 299'], cretaY: 240 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: un număr de două cifre lângă unul de trei cifre. Nouăzeci și opt nu are nicio sută. De aceea, orice număr de trei cifre este mai mare decât el, chiar și o sută cinci.', s: { obiecte: compara(105, 98, 's'), creta: ['105 > 98'], cretaY: 240 } },
  { c: 'B', q: { text: 'Care este cel mai mic: 89, 809, 98, 890?', rostit: 'Care este cel mai mic număr: optzeci și nouă, opt sute nouă, nouăzeci și opt sau opt sute nouăzeci?', var: [89, 98, 809, 890], corect: 89, bine: 'Corect! Optzeci și nouă și nouăzeci și opt au doar două cifre, deci sunt mai mici. Dintre ele, optzeci și nouă are mai puține zeci.', rau: 'Numerele de două cifre sunt mai mici decât cele de trei cifre. Între optzeci și nouă și nouăzeci și opt, decid zecile: opt față de nouă.' }, s: { obiecte: carti([89, 809, 98, 890]), creta: [] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: zero la sute. Cu cifrele șapte, trei și zero, cel mai mare număr este șapte sute treizeci. Cel mai mic nu începe cu zero, pentru că atunci ar avea doar două cifre. Cel mai mic este trei sute șapte.', s: { obiecte: CIFRE730, creta: ['cel mai mare: 730', 'cel mai mic: 307'], cretaY: 190 } },
  { c: 'B', q: { text: 'Cu cifrele 5, 1 și 8, fiecare o singură dată, care este cel mai mare număr?', rostit: 'Cu cifrele cinci, unu și opt, fiecare folosită o singură dată, care este cel mai mare număr?', var: [851, 815, 158], corect: 851, bine: 'Bravo! Punem cifra cea mai mare la sute, apoi pe următoarea la zeci: opt sute cincizeci și unu.', rau: 'Cifra cea mai mare, opt, merge la sute. Apoi cinci la zeci și unu la unități: opt sute cincizeci și unu.' }, s: { obiecte: [['d5', '5'], ['d1', '1'], ['d8', '8']].map(([k, w], i) => ({ k, w, box: true, bg: '#bfdbfe', m: 48, x: 212 + i * 100, y: 90 })), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Încă ceva de ținut minte. Cel mai mic număr de trei cifre este o sută, iar cel mai mare este nouă sute nouăzeci și nouă. După el vine o mie, primul număr cu patru cifre.', s: { obiecte: [], creta: ['cel mai mic de 3 cifre: 100', 'cel mai mare de 3 cifre: 999', '!999 + 1 = 1000'], cretaY: 110 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ordinea ne ajută des. Matei are trei cărți: una cu o sută douăzeci și opt de pagini, una cu nouăzeci și șase și una cu trei sute douăsprezece. Vrea să le citească de la cea mai subțire la cea mai groasă.', s: { obiecte: CARTI, creta: [] } },
  { c: 'B', q: { text: 'Ce carte citește Matei prima? Câte pagini are?', rostit: null, var: [96, 128, 312], corect: 96, bine: 'Corect! Nouăzeci și șase are doar două cifre, deci este cel mai mic număr. Apoi o sută douăzeci și opt, apoi trei sute douăsprezece.', rau: 'Cea mai subțire carte are cele mai puține pagini. Nouăzeci și șase nu are nicio sută, deci este cel mai mic număr.' } },
  { c: 'B', poza: 'arata', t: 'Și la cumpărături. Trei trotinete costă patru sute optzeci și cinci de lei, patru sute cincizeci și opt de lei și cinci sute patruzeci și opt de lei. Care este cea mai ieftină?', s: { obiecte: TROTINETE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Patru sute cincizeci și opt de lei! Are patru sute, ca prima, dar mai puține zeci. Cea de cinci sute patruzeci și opt este cea mai scumpă.', s: { creta: ['!458 < 485 < 548'], cretaY: 230 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum comparăm și ordonăm numerele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Ordonăm numerele', randuri: ['Comparăm întâi sutele, apoi zecile, apoi unitățile.', 'Crescător: de la cel mai mic la cel mai mare.', 'Descrescător: de la cel mai mare la cel mai mic.', 'Pe axă, numerele cresc spre dreapta.', 'Cel mai mic număr de trei cifre: 100. Cel mai mare: 999.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Compară întâi sutele, apoi zecile, apoi unitățile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce număr vine imediat după 479?', 'Ce număr vine imediat după patru sute șaptezeci și nouă?', 480, [470, 489], 'Vecinul de după este cu unu mai mare.'),
    b('Ce număr vine imediat înainte de 600?', 'Ce număr vine imediat înainte de șase sute?', 599, [590, 601], 'Vecinul dinainte este cu unu mai mic.'),
    b('Care este mai mare: 368 sau 386?', 'Care număr este mai mare: trei sute șaizeci și opt sau trei sute optzeci și șase?', 386, [368]),
    // mediu
    e('Ordonează crescător: 245, 254, 205', 'Ordonează crescător numerele două sute patruzeci și cinci, două sute cincizeci și patru și două sute cinci.', '205, 245, 254', ['245, 205, 254', '254, 245, 205']),
    e('Ordonează descrescător: 803, 380, 830, 308', 'Ordonează descrescător numerele opt sute trei, trei sute optzeci, opt sute treizeci, iar ultimul, trei sute opt.', '830, 803, 380, 308', ['308, 380, 803, 830', '803, 830, 380, 308']),
    e('Ce număr urmează: 150, 250, 350, ?', 'Ce număr urmează în șir: o sută cincizeci, două sute cincizeci, trei sute cincizeci?', 450, [360, 400], 'Fiecare număr este cu o sută mai mare decât cel dinainte.'),
    // de gândire
    e('Câte numere sunt între 596 și 602?', 'Câte numere stau între cinci sute nouăzeci și șase și șase sute doi?', 5, [6, 7], 'Scrie-le pe rând, fără cele două capete.'),
    e('Care este cel mai mic număr scris cu cifrele 4, 0 și 9, fiecare o dată?', 'Care este cel mai mic număr de trei cifre scris cu cifrele patru, zero și nouă, fiecare o singură dată?', 409, [490, 904], 'Zero nu poate sta la sute. Pune la sute cea mai mică cifră care nu este zero.'),
  ];
}

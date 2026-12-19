// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Graficul cu bare, pe larg: din liniuțe (grupate câte
// cinci) în tabel și din tabel în grafic; elementele graficului (titlul, barele, scara care pornește de la zero și crește
// cu același pas, numele de sub bare); desenăm bară cu bară; citim barele pe scara din unu în unu și din doi în doi,
// inclusiv la mijloc între două linii; comparăm și ordonăm barele; capcanele (numărăm liniile în loc să citim scara,
// bara mai lată nu înseamnă mai mult, „cu câte mai mult/mai puțin” înseamnă scădere); aplicații: votul pentru excursie
// (câștigătorul, totalul, diferența). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-grafice-bare-complet', baza: 'cl2-grafice-bare', titlu: 'Graficul cu bare', icon: '📊', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-grafice-bare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// vremea în primele două săptămâni din martie (14 zile)
const VREME = [['soare', 6, '☀️'], ['nori', 4, '☁️'], ['ploaie', 3, '🌧️'], ['ninsoare', 1, '❄️']];
// desenele aduse la expoziția școlii (scara din 2 în 2)
const DESENE = [['luni', 8], ['marți', 12], ['miercuri', 5], ['joi', 10]];
// voturile pentru excursie (22 de copii, scara din 2 în 2)
const EXCURSIE = [['zoo', 9], ['muzeu', 4], ['parc', 7], ['fermă', 2]];

const svg = (s, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${s}</svg>`)}`;
const text = (x, y, t, m = 17, c = '#1e293b', ancora = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${ancora}" fill="${c}">${t}</text>`;

// Graficul cu bare: n = câte bare sunt desenate; aprins = barele colorate portocaliu; val = barele cu numărul scris deasupra;
// lat = lățimea fiecărei bare (implicit aceeași); culori = culoarea fiecărei bare (implicit albastru)
const grafic = ({ date, titlu, unitate, max, pas, n = date.length, aprins = [], val = [], lat = null, culori = null }) => {
  const Y0 = 250, Y1 = 62, X0 = 62, X1 = 505, y = (v) => Y0 - ((Y0 - Y1) * v) / max;
  let s = `<rect width="520" height="300" rx="14" fill="#fff"/>${text(260, 26, titlu, 18)}${text(14, 50, unitate, 13, '#475569', 'start')}`;
  for (let v = 0; v <= max; v += pas) s += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}" stroke="${v ? '#e2e8f0' : '#64748b'}" stroke-width="${v ? 1.5 : 2.5}"/>${text(48, y(v) + 6, v, 16, '#475569', 'end')}`;
  const loc = (X1 - X0) / date.length;
  date.forEach(([nume, v], i) => {
    const cx = X0 + loc * (i + 0.5), w = lat ? lat[i] : 56, x0 = cx - w / 2, top = y(v);
    if (i < n) s += `<path d="M${x0} ${Y0} V${top + 4} Q${x0} ${top} ${x0 + 4} ${top} H${x0 + w - 4} Q${x0 + w} ${top} ${x0 + w} ${top + 4} V${Y0} Z" fill="${culori ? culori[i] : aprins.includes(i) ? '#f97316' : '#60a5fa'}"/>`;
    if (i < n && val.includes(i)) s += text(cx, top - 8, v, 18);
    s += text(cx, 278, nume, 17);
  });
  return svg(s, 520, 300);
};
const GR = (opt, k = 'gr') => ({ k, img: grafic(opt), x: 312, y: 172, m: 490, h: 283 });
const VR = (opt = {}) => GR({ date: VREME, titlu: 'Vremea în martie, două săptămâni', unitate: 'zile', max: 8, pas: 1, ...opt }, 'gv');
const DS = (opt = {}) => GR({ date: DESENE, titlu: 'Desene aduse la expoziție', unitate: 'desene', max: 12, pas: 2, ...opt }, 'gd');
const EX = (opt = {}) => GR({ date: EXCURSIE, titlu: 'Unde mergem în excursie?', unitate: 'voturi', max: 10, pas: 2, ...opt }, 'ge');
// capcana: o bară lată și joasă lângă una subțire și înaltă
const LATA = GR({ date: [['bara lată', 3], ['bara subțire', 5]], titlu: 'Care arată mai mult?', unitate: '', max: 6, pas: 1, lat: [150, 34], culori: ['#f97316', '#60a5fa'] }, 'gl');

// liniuțele: câte patru verticale, a cincea le taie pe toate (grupe de câte cinci)
const liniute = (n) => {
  const g = Math.floor(n / 5), r = n % 5, w = g * 66 + r * 14 + 6;
  let s = '';
  for (let i = 0; i < g; i++) {
    for (let j = 0; j < 4; j++) s += `<line x1="${i * 66 + 8 + j * 12}" y1="6" x2="${i * 66 + 8 + j * 12}" y2="44" stroke="#fff8dc" stroke-width="4" stroke-linecap="round"/>`;
    s += `<line x1="${i * 66 + 2}" y1="34" x2="${i * 66 + 52}" y2="16" stroke="#fca5a5" stroke-width="4" stroke-linecap="round"/>`;
  }
  for (let j = 0; j < r; j++) s += `<line x1="${g * 66 + 8 + j * 14}" y1="6" x2="${g * 66 + 8 + j * 14}" y2="44" stroke="#fff8dc" stroke-width="4" stroke-linecap="round"/>`;
  return { img: svg(s, w, 50), w };
};
const LINIUTE = VREME.flatMap(([nume, n, e], i) => {
  const { img, w } = liniute(n), y = 75 + i * 80;
  return [{ k: `ve${i}`, e, m: 46, x: 90, y }, { k: `vn${i}`, w: nume, m: 26, x: 215, y, c: '#fde68a' }, { k: `vl${i}`, img, m: w, h: 50, x: 330 + w / 2, y }];
});
const TABEL = [
  { k: 'h1', w: 'vremea', box: true, m: 22, x: 230, y: 40, bg: '#fde68a' }, { k: 'h2', w: 'zile', box: true, m: 22, x: 400, y: 40, bg: '#fde68a' },
  ...VREME.flatMap(([nume, n, e], i) => [{ k: `ve${i}`, e, m: 40, x: 120, y: 100 + i * 58 }, { k: `vn${i}`, w: nume, box: true, m: 22, x: 230, y: 100 + i * 58, bg: '#e0f2fe' }, { k: `vv${i}`, w: String(n), box: true, m: 24, x: 400, y: 100 + i * 58 }]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi suntem cercetători ai vremii. Notăm vremea, o scriem într-un tabel și apoi o desenăm într-un grafic cu bare.' },
  { c: 'C', poza: 'gandeste', t: 'Cum poți să desenezi vremea cu bare?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi strângem datele. În primele două săptămâni din martie, clasa a notat vremea în fiecare zi, cu câte o liniuță. A cincea liniuță o tragem peste primele patru, ca să numărăm din cinci în cinci.', s: { obiecte: LINIUTE, creta: [] } },
  { c: 'B', q: { text: 'Câte zile au fost cu soare?', var: [6, 5, 2], corect: 6, bine: 'Bravo! Un grup de cinci și încă o liniuță fac șase zile.', rau: 'Grupul tăiat înseamnă cinci zile. Lângă el mai este o liniuță. Cinci plus unu fac șase.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Numărăm liniuțele și scriem numerele într-un tabel. Soare: șase zile. Nori: patru. Ploaie: trei. Ninsoare: o singură zi. În total paisprezece zile, adică două săptămâni.', s: { obiecte: TABEL, creta: ['6 + 4 + 3 + 1 = 14 zile'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm graficul. Sus scriem titlul: el ne spune despre ce sunt datele. Jos desenăm o linie, iar în stânga o scară cu numere. Scara pornește de la zero și crește din unu în unu.', s: { obiecte: [VR({ n: 0 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru soare, bara urcă până la linia lui șase. Pentru nori, bara urcă până la linia lui patru. Sub fiecare bară scriem numele ei.', s: { obiecte: [VR({ n: 2, val: [0, 1] })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desenăm la fel și celelalte bare. Toate barele au aceeași lățime și stau la distanțe egale. Contează doar cât de înalte sunt.', s: { obiecte: [VR()], creta: [] } },
  { c: 'B', q: { text: 'Câte zile a nins?', var: [1, 0, 2], corect: 1, bine: 'Corect! Bara ninsorii se oprește pe linia lui unu: o singură zi.', rau: 'Urmărim vârful barei ninsorii până la scară. Se oprește la unu: o singură zi.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum un grafic cu numere mai mari: desenele aduse la expoziția școlii, în patru zile. Aici scara crește din doi în doi: zero, doi, patru, șase și tot așa. Citește tu bara de luni!', s: { obiecte: [DS()], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Bara de luni se oprește pe linia lui opt. Luni au venit opt desene!', s: { obiecte: [DS({ aprins: [0], val: [0] })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Bravo! Acum bara de miercuri. Ea trece de linia lui patru, dar nu ajunge la șase. Se oprește exact la mijloc. Ce număr este la mijloc între patru și șase?', s: { obiecte: [DS({ aprins: [2] })], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Cinci! Miercuri au venit cinci desene.', s: { obiecte: [DS({ aprins: [2], val: [2] })], creta: ['4, 5, 6'], cretaY: 350 } },
  { c: 'B', q: { text: 'Câte desene au venit joi?', var: [10, 5, 9], corect: 10, bine: 'Bravo! Bara de joi se oprește pe linia lui zece.', rau: 'Citim numărul scris pe scară, acolo unde se oprește bara de joi: zece.' }, s: { obiecte: [DS()], creta: [] } },
  { c: 'B', q: { text: 'În ce zi au venit cele mai multe desene?', var: ['marți', 'joi', 'luni'], corect: 'marți', bine: 'Corect! Bara de marți este cea mai înaltă: douăsprezece desene.', rau: 'Cel mai mult înseamnă bara cea mai înaltă. Este bara de marți, cu douăsprezece desene.' } },
  { c: 'C', poza: 'bucuros', t: 'Le pot ordona de la bara cea mai scurtă: miercuri, luni, joi, marți. Cinci, opt, zece, douăsprezece!', s: { obiecte: [DS({ val: [0, 1, 2, 3] })], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm liniile în loc să citim scara. Bara de joi ajunge la a cincea linie de deasupra lui zero. Dar scara crește din doi în doi, deci numărul este zece, nu cinci.', s: { obiecte: [DS({ aprins: [3], val: [3] })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: o bară mai lată pare mai mare, dar nu este. Contează doar înălțimea barei, nu lățimea și nici culoarea.', s: { obiecte: [LATA], creta: [] } },
  { c: 'B', q: { text: 'Care bară arată un număr mai mare?', rostit: 'Bara lată ajunge la trei, bara subțire ajunge la cinci. Care bară arată un număr mai mare?', var: ['bara subțire', 'bara lată'], corect: 'bara subțire', bine: 'Bravo! Bara subțire este mai înaltă: ajunge la cinci. Bara lată ajunge doar la trei.', rau: 'Ne uităm doar la înălțime. Bara subțire ajunge la cinci, bara lată doar la trei.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întrebarea cu câte mai multe. Aici nu adunăm, ci scădem: numărul mare minus numărul mic. Marți au venit cu patru desene mai multe decât luni.', s: { obiecte: [DS({ aprins: [0, 1], val: [0, 1] })], creta: ['12 - 8 = 4'], cretaY: 350 } },
  { c: 'B', q: { text: 'Cu câte desene mai puține au venit miercuri decât joi?', rostit: 'Miercuri au venit cinci desene, joi zece. Cu câte desene mai puține au venit miercuri?', var: [5, 15, 4], corect: 5, bine: 'Corect! Zece minus cinci fac cinci desene.', rau: 'Și la mai puține scădem: zece minus cinci fac cinci desene.' }, s: { obiecte: [DS({ aprins: [2, 3], val: [2, 3] })], creta: ['10 - 5 = ?'], cretaY: 350 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o problemă adevărată. Clasa alege unde merge în excursie. Fiecare copil a votat o singură dată, iar voturile sunt în graficul acesta.', s: { obiecte: [EX()], creta: [] } },
  { c: 'B', q: { text: 'Unde merge clasa în excursie?', var: ['la zoo', 'la parc', 'la muzeu'], corect: 'la zoo', bine: 'Corect! Bara grădinii zoologice este cea mai înaltă. Se oprește la mijloc între opt și zece: nouă voturi.', rau: 'Câștigă bara cea mai înaltă: grădina zoologică, cu nouă voturi.' } },
  { c: 'B', q: { text: 'Câți copii au votat în total?', rostit: 'Nouă, patru, șapte și două voturi. Câți copii au votat în total?', var: [22, 20, 21], corect: 22, bine: 'Bravo! Nouă plus patru fac treisprezece, plus șapte fac douăzeci, plus doi fac douăzeci și doi.', rau: 'Adunăm toate barele: nouă plus patru fac treisprezece, plus șapte fac douăzeci, plus doi fac douăzeci și doi.' }, s: { obiecte: [EX({ val: [0, 1, 2, 3] })], creta: ['9 + 4 + 7 + 2 = ?'], cretaY: 350 } },
  { c: 'C', poza: 'bucuros', t: 'Parcul a pierdut la doar două voturi. Poate mergem acolo data viitoare!', s: { obiecte: [EX({ aprins: [0, 2], val: [0, 2] })], creta: ['9 - 7 = 2'], cretaY: 350 } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim un grafic cu bare.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Graficul cu bare', randuri: ['Are titlu, bare și scară.', 'Scara pornește de la 0.', 'Bara înaltă: mai mult.', 'Între 4 și 6 este 5.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citim numărul pe scară, acolo unde se oprește bara. Bara mai înaltă arată un număr mai mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  const fructe = 'Bara merelor ajunge la opt, a perelor la cinci, a prunelor la trei.';
  return [
    // ușor
    b('Ce arată o bară mai înaltă?', null, 'un număr mai mare', ['un număr mai mic', 'același număr']),
    b('Un grup tăiat de 5 liniuțe și încă 2 liniuțe. Câte sunt?', 'Un grup tăiat de cinci liniuțe și încă două liniuțe. Câte liniuțe sunt?', 7, [6, 52], 'Grupul tăiat înseamnă cinci.'),
    b('De la ce număr pornește scara unui grafic?', null, 0, [1, 10], 'Scara pornește de jos, de la linia de bază.'),
    // mediu
    e('Scara crește din 2 în 2. O bară ajunge la a treia linie deasupra lui 0. Ce număr arată?', 'Scara crește din doi în doi. O bară ajunge la a treia linie de deasupra lui zero. Ce număr arată?', 6, [3, 5], 'Numără din doi în doi: doi, patru, șase.'),
    e('Scara are liniile 0, 2, 4, 6, 8. O bară se oprește la mijloc între 6 și 8. Ce număr arată?', 'Scara are liniile zero, doi, patru, șase și opt. O bară se oprește la mijloc între șase și opt. Ce număr arată?', 7, [6, 8], 'La mijloc între două linii este numărul dintre ele.'),
    e('Bara merelor ajunge la 8, a perelor la 5, a prunelor la 3. Cu câte mai multe mere decât prune?', `${fructe} Cu câte mai multe mere decât prune?`, 5, [11, 3], 'Cu câte mai multe înseamnă că scădem.'),
    // de gândire
    e('Barele arată: luni 6, marți 9, miercuri 7. Câte sunt în total?', 'Bara de luni arată șase, bara de marți nouă, iar bara de miercuri șapte. Cât fac toate împreună?', 22, [21, 16], 'Adună toate barele, pe rând.'),
    e('Totalul este 20. Două bare arată 7 și 5. Ce număr arată a treia bară?', 'Totalul este douăzeci. Două bare arată șapte și cinci. Ce număr arată a treia bară?', 8, [12, 32], 'Adună barele pe care le vezi, apoi scade din total.'),
  ];
}

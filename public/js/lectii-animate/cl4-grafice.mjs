// Matematică, clasa a IV-a: Grafice cu bare și grafice liniare – graficul cu bare pe rețeaua de pătrățele (scara: un pătrățel = 10),
// citire (și la jumătate de pătrățel), construire bară cu bară, diferență și total; graficul liniar pentru o mărime care se schimbă
// în timp (temperatura la prânz, pe zile): puncte unite în ordine, linia urcă / coboară, cea mai mare creștere; când folosim
// fiecare tip de grafic. Date originale. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-grafice', titlu: 'Grafice cu bare și grafice liniare', icon: '📈', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-grafice-bare-liniare'] };
export const CAPITOLE = ['Pornim', 'Graficul cu bare', 'Graficul liniar', 'Care grafic?', 'Regula'];

// sondajul din școală: sportul preferat (200 de elevi); un pătrățel = 10 elevi
const SPORT = [['fotbal', 60], ['înot', 45], ['baschet', 30], ['tenis', 25], ['handbal', 40]];
// temperatura la ora 12, de luni până vineri; un pătrățel = 2 grade
const TEMP = [['luni', 6], ['marți', 12], ['miercuri', 14], ['joi', 10], ['vineri', 8]];

const svg = (corp, w = 560, h = 330) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, anc = 'middle', c = '#1e293b', cls = '') => `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const PORT = '#f97316', ALB = '#60a5fa', LIN = '#2563eb', GRI = '#64748b';

// Graficul pe o rețea de pătrățele. tip: 'bare' sau 'linie'; date: [[eticheta, valoarea]]; pas: cât înseamnă un pătrățel;
// nY: câte pătrățele are axa verticală; n: câte bare / puncte sunt desenate; linie: unim punctele; aprins: indicii evidențiați
// (cu valoarea scrisă lângă ei); evid: 'leg' colorează scara (legenda).
const grafic = ({ tip, date, titlu, leg, pas, nY, n = date.length, linie = true, aprins = [], evid = '' }) => {
  const k = date.length, nX = tip === 'bare' ? 3 * k + 1 : 3 * k - 1;
  const l = Math.min(206 / nY, 456 / nX); // latura unui pătrățel
  const X0 = Math.max(72, Math.round((560 - nX * l) / 2 + 16)), X1 = X0 + nX * l, YB = 272, YT = YB - nY * l;
  const y = (v) => YB - (v / pas) * l;
  const cx = (i) => X0 + l * (tip === 'bare' ? 2 + 3 * i : 1 + 3 * i);
  let s = '<rect width="560" height="330" rx="14" fill="#fff"/>' + txt(300, 28, titlu, 19);
  for (let i = 0; i <= nY; i++) s += `<line class="gh" x1="${X0}" x2="${X1}" y1="${YB - i * l}" y2="${YB - i * l}" stroke="#cbd5e1" stroke-width="1"/>` + txt(X0 - 8, YB - i * l + 5, i * pas, 14, 'end', '#475569', 'ety');
  for (let j = 0; j <= nX; j++) s += `<line class="gv" x1="${X0 + j * l}" x2="${X0 + j * l}" y1="${YT}" y2="${YB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${X0}" x2="${X0}" y1="${YT - 10}" y2="${YB}" stroke="${GRI}" stroke-width="3"/><line x1="${X0}" x2="${X1 + 8}" y1="${YB}" y2="${YB}" stroke="${GRI}" stroke-width="3"/>`;
  const cl = evid === 'leg' ? PORT : '#334155';
  s += `<rect x="${X0 + 6}" y="${YT - 30}" width="14" height="14" fill="#fff" stroke="${cl}" stroke-width="2"/>` + txt(X0 + 26, YT - 18, leg, 15, 'start', cl, 'leg');
  const pct = [];
  date.forEach(([et, v], i) => {
    const x = cx(i), sus = y(v), aici = aprins.includes(i) && i < n;
    if (tip === 'bare' && i < n) s += `<rect class="bara" data-et="${et}" x="${x - l}" y="${sus}" width="${2 * l}" height="${YB - sus}" fill="${aici ? PORT : ALB}" stroke="#1e40af" stroke-width="1"/>`;
    if (tip === 'linie' && i < n) pct.push([x, sus, aici, et]);
    if (aici) s += txt(x, sus - 10, v, 16, 'middle', '#1e293b', 'val');
    s += txt(x, YB + 22, et, 15, 'middle', '#1e293b', 'etx');
  });
  if (linie && pct.length > 1) s += `<polyline class="linie" points="${pct.map(([x, yy]) => `${x},${yy}`).join(' ')}" fill="none" stroke="${LIN}" stroke-width="4" stroke-linejoin="round"/>`;
  for (const [x, yy, aici, et] of pct) s += `<circle class="punct" data-et="${et}" cx="${x}" cy="${yy}" r="${aici ? 8 : 6}" fill="${aici ? PORT : LIN}" stroke="#fff" stroke-width="2"/>`;
  return svg(s);
};
const BARE = { tip: 'bare', date: SPORT, titlu: 'Sportul preferat al elevilor', leg: '1 pătrățel = 10 elevi', pas: 10, nY: 7 };
const LINIE = { tip: 'linie', date: TEMP, titlu: 'Temperatura la ora 12 (°C)', leg: '1 pătrățel = 2 °C', pas: 2, nY: 8 };
const GS = (opt = {}) => ({ k: 'gr', img: grafic({ ...BARE, ...opt }), x: 312, y: 180, m: 500, h: 295 });
const GT = (opt = {}) => ({ k: 'gr', img: grafic({ ...LINIE, ...opt }), x: 312, y: 180, m: 500, h: 295 });
// tabelul sondajului, pe cartonașe
const TABEL = [
  { k: 'tt', w: 'Sondaj: sportul preferat', box: true, bg: '#fde68a', m: 22, x: 312, y: 70 },
  ...SPORT.flatMap(([et, v], i) => [
    { k: `z${i}`, w: et, box: true, m: 22, x: 80 + i * 116, y: 170, bg: '#e0f2fe' },
    { k: `v${i}`, w: String(v), box: true, m: 28, x: 80 + i * 116, y: 240 },
  ]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai construit grafice cu bare. Azi le citim pe o rețea de pătrățele și învățăm un grafic nou: graficul liniar.' },
  { c: 'C', poza: 'gandeste', t: 'Un grafic cu linii? Ca o cărare care urcă și coboară?', s: { obiecte: rand([['b', '📊', 'cu bare'], ['l', '📈', 'liniar']], 170, { m: 110 }) } },
  { c: 'B', poza: 'bucuros', t: 'Exact așa arată! Dar mai întâi, barele. Școala a făcut un sondaj: ce sport preferă elevii? Răspunsurile au fost numărate și trecute într-un tabel.', s: { obiecte: TABEL } },

  // Graficul cu bare
  { cap: 1, c: 'B', poza: 'arata', t: 'Graficul are un titlu și două axe. Jos stau sporturile, iar în stânga, numerele. Sus scrie scara graficului: un pătrățel înseamnă zece elevi.', s: { obiecte: [GS({ n: 0, evid: 'leg' })] } },
  { c: 'B', q: { text: 'Un pătrățel = 10 elevi. O bară urcă 6 pătrățele. Câți elevi arată?', rostit: 'Un pătrățel înseamnă zece elevi. O bară urcă șase pătrățele. Câți elevi arată?', var: [60, 6, 16], corect: 60, bine: 'Bravo! Șase pătrățele a câte zece elevi fac șaizeci de elevi.', rau: 'Nu numărăm doar pătrățelele. Fiecare înseamnă zece elevi: șase ori zece fac șaizeci.' } },
  { c: 'B', poza: 'arata', t: 'Construim! Fotbalul are șaizeci de elevi: bara urcă șase pătrățele. Înotul are patruzeci și cinci: patru pătrățele și încă o jumătate, pentru că jumătate din zece este cinci.', s: { obiecte: [GS({ n: 2, aprins: [1] })] } },
  { c: 'B', poza: 'arata', t: 'La fel desenăm celelalte bare: baschet treizeci, tenis douăzeci și cinci, handbal patruzeci. Toate barele au aceeași lățime: câte două pătrățele.', s: { obiecte: [GS()] } },
  { c: 'B', q: { text: 'Câți elevi preferă tenisul?', rostit: 'Bara tenisului urcă două pătrățele și jumătate. Câți elevi preferă tenisul?', var: [25, 20, 30], corect: 25, bine: 'Corect! Două pătrățele fac douăzeci, iar jumătatea de pătrățel înseamnă încă cinci: douăzeci și cinci.', rau: 'Două pătrățele întregi fac douăzeci. Jumătatea de pătrățel înseamnă cinci. Douăzeci plus cinci fac douăzeci și cinci.' }, s: { obiecte: [GS({ aprins: [3] })] } },
  { c: 'B', q: { text: 'Cu câți elevi mai mulți preferă fotbalul decât baschetul?', rostit: 'Fotbalul are șaizeci de elevi, baschetul treizeci. Cu câți elevi mai mulți preferă fotbalul?', var: [30, 90, 2], corect: 30, bine: 'Bravo! Șaizeci minus treizeci fac treizeci. Bara fotbalului e cu trei pătrățele mai înaltă.', rau: 'Cu câți mai mulți înseamnă scădere: șaizeci minus treizeci fac treizeci de elevi.' }, s: { obiecte: [GS({ aprins: [0, 2] })], creta: ['60 − 30 = ?'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Din grafic aflăm și câți elevi au răspuns. Adunăm toate barele: șaizeci, patruzeci și cinci, treizeci, douăzeci și cinci și patruzeci fac două sute de elevi.', s: { obiecte: [GS()], creta: ['60 + 45 + 30 + 25 + 40 = 200'] } },
  { c: 'C', poza: 'bucuros', t: 'Concluzia mea: fotbalul este sportul preferat, iar tenisul a fost ales de cei mai puțini elevi.', s: { obiecte: [GS({ aprins: [0, 3] })], creta: [] } },

  // Graficul liniar
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, graficul nou. Unele mărimi se schimbă în timp, ca temperatura de afară. Am măsurat-o în fiecare zi, la ora douăsprezece. Jos punem zilele, la rând, iar în stânga, gradele: un pătrățel înseamnă două grade.', s: { obiecte: [GT({ n: 0, evid: 'leg' })] } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare zi desenăm un punct, nu o bară. Luni au fost șase grade: punctul stă la trei pătrățele de jos. Marți, doisprezece grade: la șase pătrățele.', s: { obiecte: [GT({ n: 2, linie: false, aprins: [0, 1] })] } },
  { c: 'B', poza: 'arata', t: 'Punem toate punctele, apoi le unim în ordine, de la stânga la dreapta, cu linii drepte. Așa se naște graficul liniar.', s: { obiecte: [GT()] } },
  { c: 'B', q: { text: 'Câte grade au fost joi?', rostit: 'Punctul de joi stă la cinci pătrățele de jos. Un pătrățel înseamnă două grade. Câte grade au fost joi?', var: [10, 5, 12], corect: 10, bine: 'Bravo! Cinci pătrățele a câte două grade fac zece grade.', rau: 'Punctul stă la cinci pătrățele, iar fiecare înseamnă două grade. Cinci ori doi fac zece grade.' } },
  { c: 'B', poza: 'arata', t: 'Linia spune o poveste. De luni până miercuri urcă: se încălzește. De miercuri până vineri coboară: se răcește. Cu cât o bucată de linie e mai înclinată, cu atât schimbarea e mai mare.', s: { obiecte: [GT({ aprins: [2] })] } },
  { c: 'B', q: { text: 'Între ce zile a crescut temperatura cel mai mult?', var: ['luni și marți', 'marți și miercuri', 'joi și vineri'], corect: 'luni și marți', bine: 'Bravo! De la șase la doisprezece grade: a crescut cu șase grade. Bucata aceea de linie e cea mai înclinată.', rau: 'Între luni și marți a crescut de la șase la doisprezece grade, adică cu șase. Între marți și miercuri, doar cu două. Între joi și vineri a scăzut.' } },

  // Care grafic?
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și de ce n-am desenat temperatura tot cu bare?', s: { obiecte: [{ k: 'g1', img: grafic(BARE), x: 160, y: 175, m: 290, h: 171 }, { k: 'g2', img: grafic(LINIE), x: 464, y: 175, m: 290, h: 171 }] } },
  { c: 'B', poza: 'arata', t: 'Graficul cu bare compară lucruri diferite: sporturi, clase, fructe. Graficul liniar urmărește aceeași mărime în timp: pe ore, pe zile, pe săptămâni. Linia arată dintr-o privire când mărimea crește și când scade.' },
  { c: 'B', q: { text: 'Ce grafic alegi pentru înălțimea unei plante, măsurată în fiecare săptămână?', var: ['graficul liniar', 'graficul cu bare'], corect: 'graficul liniar', bine: 'Corect! Este aceeași plantă, iar înălțimea ei se schimbă de la o săptămână la alta. Linia ne arată cum crește.', rau: 'Este aceeași plantă, măsurată în timp. Pentru o mărime care se schimbă în timp alegem graficul liniar.' } },
  { c: 'B', q: { text: 'Ce grafic alegi pentru numărul de elevi din fiecare clasă a școlii?', var: ['graficul cu bare', 'graficul liniar'], corect: 'graficul cu bare', bine: 'Bravo! Clasele sunt lucruri diferite, pe care le comparăm. O linie între ele n-ar avea niciun sens.', rau: 'Clasele nu vin una după alta în timp, ca zilele. Sunt lucruri diferite pe care le comparăm, deci alegem barele.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Barele pentru comparat, linia pentru ce se schimbă în timp.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim cele două grafice.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Grafice cu bare și liniare', randuri: ['Citim întâi scara: cât înseamnă un pătrățel.', 'Graficul cu bare compară lucruri diferite.', 'Graficul liniar arată cum se schimbă o mărime în timp.', 'Punctele se unesc în ordine, cu linii drepte.', 'Linia urcă: mărimea crește. Linia coboară: scade.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește scara: un pătrățel poate însemna zece, două sau mai multe unități. Barele compară, linia arată schimbarea în timp.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Un pătrățel = 10 kg. O bară urcă 8 pătrățele. Câte kilograme arată?', 'Un pătrățel înseamnă zece kilograme. O bară urcă opt pătrățele. Câte kilograme arată?', 80, [8, 18], 'Înmulțește numărul de pătrățele cu zece.'),
    e('Un pătrățel = 10. O bară urcă 3 pătrățele și jumătate. Ce număr arată?', 'Un pătrățel înseamnă zece. O bară urcă trei pătrățele și jumătate. Ce număr arată?', 35, [30, 4], 'Jumătate de pătrățel înseamnă cinci.'),
    e('Un pătrățel = 2 grade. Un punct stă la 7 pătrățele de jos. Câte grade arată?', 'Un pătrățel înseamnă două grade. Un punct stă la șapte pătrățele de jos. Câte grade arată?', 14, [7, 9], 'Fiecare pătrățel înseamnă două grade.'),
    e('Luni au fost 8 grade, marți 14 grade. Cu câte grade a crescut temperatura?', 'Luni au fost opt grade, marți paisprezece grade. Cu câte grade a crescut temperatura?', 6, [22, 4], 'Cu cât a crescut înseamnă scădere: numărul mare minus cel mic.'),
    e('Pe un grafic liniar, linia coboară de marți la miercuri. Ce s-a întâmplat?', null, 'mărimea a scăzut', ['mărimea a crescut', 'a rămas la fel'], 'Linia care coboară arată o scădere.'),
    e('Ce grafic alegi pentru temperatura măsurată din oră în oră?', null, 'graficul liniar', ['graficul cu bare'], 'Temperatura se schimbă în timp.'),
  ];
}

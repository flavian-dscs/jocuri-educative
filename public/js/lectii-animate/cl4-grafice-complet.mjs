// Matematică, clasa a IV-a (varianta Completă): Grafice cu bare și grafice liniare, pe larg – de la tabel la grafic; elementele
// (titlul, axa categoriilor sau a timpului, axa numerelor, scara pe rețeaua de pătrățele: 1 pătrățel = 100, = 2); alegem scara
// după cel mai mare număr; construim bară cu bară și punct cu punct (valori pe linie și la jumătate de pătrățel); graficul liniar:
// puncte unite în ordine prin segmente, linia urcă / coboară / stă orizontală; citim și prelucrăm: cea mai mare și cea mai mică
// valoare, creșterea și scăderea între două momente, „de câte ori”, totalul; capcane: numărăm pătrățelele fără scară, linia între
// categorii, pașii inegali pe axa timpului; aplicăm: ce cărți trebuie cumpărate (pragul de 300), povestea creșterii unei plante.
// Varianta De bază: cl4-grafice. Date originale. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-grafice-complet', baza: 'cl4-grafice', titlu: 'Grafice cu bare și grafice liniare', icon: '📈', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-grafice-bare-liniare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// cărțile din biblioteca școlii, pe genuri; un pătrățel = 100 de cărți (total 1 450)
const CARTI = [['povești', 450], ['poezii', 200], ['aventuri', 350], ['atlase', 150], ['reviste', 300]];
// înălțimea unei plante de fasole, măsurată la sfârșitul fiecărei săptămâni; un pătrățel = 2 cm
const PLANTA = [['1', 2], ['2', 5], ['3', 9], ['4', 14], ['5', 18], ['6', 20]];
// temperatura într-o zi de aprilie, din două în două ore; un pătrățel = 2 grade
const ZI = [['ora 8', 4], ['ora 10', 8], ['ora 12', 12], ['ora 14', 14], ['ora 16', 9], ['ora 18', 6]];

const svg = (corp, w = 560, h = 330) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, anc = 'middle', c = '#1e293b', cls = '') => `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;
const PORT = '#f97316', ALB = '#60a5fa', LIN = '#2563eb', GRI = '#64748b', ROSU = '#dc2626';

// Graficul pe o rețea de pătrățele. tip: 'bare' sau 'linie'; date: [[eticheta, valoarea]]; pas: cât înseamnă un pătrățel;
// nY: câte pătrățele are axa verticală; n: câte bare / puncte sunt desenate; linie: unim punctele; aprins: indicii evidențiați
// (cu valoarea scrisă); evid: 'leg' colorează scara, 'titlu' titlul, 'axe' axele; prag: o linie punctată la acea valoare;
// gresit: linia e roșie (graficul nepotrivit); axaX: ce scrie sub axa orizontală.
const grafic = ({ tip, date, titlu, leg, pas, nY, n = date.length, linie = true, aprins = [], evid = '', prag = null, gresit = false, axaX = '' }) => {
  const k = date.length, nX = tip === 'bare' ? 3 * k + 1 : 3 * k - 1;
  const l = Math.min(206 / nY, 456 / nX); // latura unui pătrățel
  const X0 = Math.max(72, Math.round((560 - nX * l) / 2 + 16)), X1 = X0 + nX * l, YB = 272, YT = YB - nY * l;
  const y = (v) => YB - (v / pas) * l;
  const cx = (i) => X0 + l * (tip === 'bare' ? 2 + 3 * i : 1 + 3 * i);
  const ax = evid === 'axe' ? PORT : GRI;
  let s = '<rect width="560" height="330" rx="14" fill="#fff"/>' + txt(300, 28, titlu, 19, 'middle', evid === 'titlu' ? PORT : gresit ? ROSU : '#1e293b');
  for (let i = 0; i <= nY; i++) s += `<line class="gh" x1="${X0}" x2="${X1}" y1="${YB - i * l}" y2="${YB - i * l}" stroke="#cbd5e1" stroke-width="1"/>` + txt(X0 - 8, YB - i * l + 5, i * pas, 14, 'end', evid === 'axe' ? PORT : '#475569', 'ety');
  for (let j = 0; j <= nX; j++) s += `<line class="gv" x1="${X0 + j * l}" x2="${X0 + j * l}" y1="${YT}" y2="${YB}" stroke="#cbd5e1" stroke-width="1"/>`;
  s += `<line x1="${X0}" x2="${X0}" y1="${YT - 10}" y2="${YB}" stroke="${ax}" stroke-width="3"/><line x1="${X0}" x2="${X1 + 8}" y1="${YB}" y2="${YB}" stroke="${ax}" stroke-width="3"/>`;
  const cl = evid === 'leg' ? PORT : '#334155';
  s += `<rect x="${X0 + 6}" y="${YT - 30}" width="14" height="14" fill="#fff" stroke="${cl}" stroke-width="2"/>` + txt(X0 + 26, YT - 18, leg, 15, 'start', cl, 'leg');
  if (prag !== null) s += `<line class="prag" x1="${X0}" x2="${X1}" y1="${y(prag)}" y2="${y(prag)}" stroke="${ROSU}" stroke-width="3" stroke-dasharray="10 6"/>`;
  const pct = [];
  date.forEach(([et, v], i) => {
    const x = cx(i), sus = y(v), aici = aprins.includes(i) && i < n;
    if (tip === 'bare' && i < n) s += `<rect class="bara" data-et="${et}" x="${x - l}" y="${sus}" width="${2 * l}" height="${YB - sus}" fill="${aici ? PORT : ALB}" stroke="#1e40af" stroke-width="1"/>`;
    if (tip === 'linie' && i < n) pct.push([x, sus, aici, et]);
    if (aici) s += txt(x, sus - 10, v, 16, 'middle', '#1e293b', 'val');
    s += txt(x, YB + 22, et, 15, 'middle', evid === 'axe' ? PORT : '#1e293b', 'etx');
  });
  if (axaX) s += txt(X1 + 8, YB + 46, axaX, 14, 'end', '#475569');
  if (linie && pct.length > 1) s += `<polyline class="linie" points="${pct.map(([x, yy]) => `${x},${yy}`).join(' ')}" fill="none" stroke="${gresit ? ROSU : LIN}" stroke-width="4" stroke-linejoin="round"${gresit ? ' stroke-dasharray="12 6"' : ''}/>`;
  for (const [x, yy, aici, et] of pct) s += `<circle class="punct" data-et="${et}" cx="${x}" cy="${yy}" r="${aici ? 8 : 6}" fill="${aici ? PORT : LIN}" stroke="#fff" stroke-width="2"/>`;
  return svg(s);
};
const GC_ = { tip: 'bare', date: CARTI, titlu: 'Cărțile din biblioteca școlii', leg: '1 pătrățel = 100 de cărți', pas: 100, nY: 5 };
const GP_ = { tip: 'linie', date: PLANTA, titlu: 'Înălțimea plantei de fasole (cm)', leg: '1 pătrățel = 2 cm', pas: 2, nY: 10, axaX: 'săptămâna' };
const GZ_ = { tip: 'linie', date: ZI, titlu: 'Temperatura într-o zi de aprilie (°C)', leg: '1 pătrățel = 2 °C', pas: 2, nY: 8 };
const ob = (img) => ({ k: 'gr', img, x: 312, y: 180, m: 500, h: 295 });
const GC = (opt = {}) => ob(grafic({ ...GC_, ...opt }));
const GP = (opt = {}) => ob(grafic({ ...GP_, ...opt }));
const GZ = (opt = {}) => ob(grafic({ ...GZ_, ...opt }));
// un tabel pe cartonașe: un rând cu etichetele, unul cu numerele
const tabel = (date, titlu, cap, fmt = String) => [
  { k: 'tt', w: titlu, box: true, bg: '#fde68a', m: 22, x: 312, y: 60 },
  { k: 'tcap', w: cap, box: true, bg: '#bfdbfe', m: 18, x: 312, y: 115 },
  ...date.flatMap(([et, v], i) => {
    const x = Math.round((624 * (i + 1)) / (date.length + 1));
    return [{ k: `z${i}`, w: et, box: true, m: 20, x, y: 180, bg: '#e0f2fe' }, { k: `v${i}`, w: fmt(v), box: true, m: 26, x, y: 245 }];
  }),
];
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm cu două feluri de grafice: cu bare și liniare. Le construim pe rețeaua de pătrățele, le citim și facem calcule cu informațiile din ele.' },
  { c: 'B', poza: 'arata', t: 'Biblioteca școlii și-a numărat cărțile, pe genuri. Tabelul ne dă numerele exacte. Un grafic face din ele un desen, în care vedem dintr-o privire ce e mult și ce e puțin.', s: { obiecte: tabel(CARTI, 'Cărțile din biblioteca școlii', 'genul și numărul de cărți') } },
  { c: 'C', poza: 'gandeste', t: 'Și cum știu ce fel de grafic să desenez?', s: { obiecte: rand([['b', '📊', 'cu bare: comparăm'], ['l', '📈', 'liniar: urmărim în timp']], 170, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ne întrebăm ce vrem să aflăm. Dacă vrem să comparăm lucruri diferite, alegem barele. Dacă vrem să urmărim cum se schimbă ceva în timp, alegem linia. Azi le învățăm pe amândouă.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Construim graficul cu bare. Întâi titlul, care spune despre ce este graficul. Apoi cele două axe: jos, genurile de cărți; în stânga, numerele.', s: { obiecte: [GC({ n: 0, evid: 'axe' })] } },
  { c: 'B', q: { text: 'Cel mai mare număr din tabel este 450. Cât să însemne un pătrățel?', rostit: 'Cel mai mare număr din tabel este patru sute cincizeci. Cât să însemne un pătrățel?', var: ['100', '10', '1 000'], corect: '100', bine: 'Bravo! Cu o sută pe pătrățel, ajungem la patru sute cincizeci în patru pătrățele și jumătate. Graficul încape frumos pe foaie.', rau: 'Cu zece pe pătrățel ne-ar trebui patruzeci și cinci de pătrățele, iar cu o mie barele ar fi pitice. Potrivit este o sută pe pătrățel.' }, s: { obiecte: [GC({ n: 0, evid: 'leg' })] } },
  { c: 'B', poza: 'arata', t: 'Poveștile: patru sute cincizeci de cărți, adică patru pătrățele și jumătate. Poeziile: două sute, adică două pătrățele. Aventurile: trei sute cincizeci, trei pătrățele și jumătate.', s: { obiecte: [GC({ n: 3, aprins: [0, 2] })] } },
  { c: 'B', poza: 'arata', t: 'Atlasele: o sută cincizeci, un pătrățel și jumătate. Revistele: trei sute, trei pătrățele. Barele au aceeași lățime și stau la distanțe egale. Contează doar înălțimea lor.', s: { obiecte: [GC()] } },
  { c: 'B', poza: 'arata', t: 'Acum graficul liniar. Am măsurat o plantă de fasole la sfârșitul fiecărei săptămâni. Pe axa de jos punem timpul, cu pași egali: săptămâna unu, doi, trei. În stânga, centimetrii: un pătrățel înseamnă doi centimetri.', s: { obiecte: [GP({ n: 0, evid: 'leg' })] } },
  { c: 'B', poza: 'arata', t: 'Construim punct cu punct. În prima săptămână, planta avea doi centimetri: punctul stă pe prima linie. În a doua, cinci centimetri. Cinci nu are linia lui: punctul stă la jumătatea pătrățelului dintre patru și șase.', s: { obiecte: [GP({ n: 2, linie: false, aprins: [0, 1] })] } },
  { c: 'B', poza: 'arata', t: 'Punem toate punctele și le unim în ordine, cu segmente drepte. Fiecare segment arată cum s-a schimbat înălțimea de la o săptămână la următoarea.', s: { obiecte: [GP()] } },
  { c: 'B', q: { text: 'Ce înălțime avea planta la sfârșitul săptămânii a 3-a?', rostit: 'Punctul săptămânii a treia stă la patru pătrățele și jumătate. Un pătrățel înseamnă doi centimetri. Câți centimetri avea planta?', var: [9, 8, 10], corect: 9, bine: 'Corect! Patru pătrățele fac opt centimetri, iar jumătatea de pătrățel încă unul: nouă centimetri.', rau: 'Patru pătrățele a câte doi centimetri fac opt. Jumătate de pătrățel înseamnă încă un centimetru. Planta avea nouă centimetri.' }, s: { obiecte: [GP({ aprins: [2] })] } },
  { c: 'B', poza: 'arata', t: 'Ține minte cum citim linia. Când urcă, mărimea crește. Când coboară, mărimea scade. Când stă orizontală, mărimea a rămas la fel.', s: { obiecte: [et('u', '↗ linia urcă: crește', 312, 110, '#bbf7d0', 26), et('c', '↘ linia coboară: scade', 312, 190, '#fecdd3', 26), et('o', '→ linia orizontală: rămâne la fel', 312, 270, '#e0f2fe', 26)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citești tu. Graficul arată temperatura într-o zi de aprilie, măsurată din două în două ore. Când a fost cel mai cald și când cel mai frig?', s: { obiecte: [GZ()] } },
  { c: 'C', poza: 'gandeste', t: 'Cel mai cald a fost la ora paisprezece, cu paisprezece grade. Cel mai frig a fost la ora optsprezece, cu șase grade.' },
  { c: 'B', poza: 'arata', t: 'Prima parte e corectă! Dar uită-te la primul punct, de la ora opt: stă la doar două pătrățele, adică patru grade. Dimineața a fost cel mai frig.', s: { obiecte: [GZ({ aprins: [0, 3] })] } },
  { c: 'B', q: { text: 'Cu câte grade a crescut temperatura de la ora 8 la ora 14?', rostit: 'La ora opt erau patru grade, iar la ora paisprezece, paisprezece grade. Cu câte grade a crescut temperatura?', var: [10, 18, 6], corect: 10, bine: 'Bravo! Paisprezece minus patru fac zece grade.', rau: 'Ca să aflăm cu cât a crescut, scădem: paisprezece minus patru fac zece grade.' }, s: { obiecte: [GZ({ aprins: [0, 3] })], creta: ['14 − 4 = ?'], cretaY: 340 } },
  { c: 'B', q: { text: 'Între ce ore a scăzut temperatura cel mai mult?', var: ['ora 14 și ora 16', 'ora 16 și ora 18', 'ora 12 și ora 14'], corect: 'ora 14 și ora 16', bine: 'Corect! De la paisprezece la nouă grade: a scăzut cu cinci grade. Acolo linia coboară cel mai abrupt.', rau: 'Între ora paisprezece și ora șaisprezece a scăzut de la paisprezece la nouă, adică cu cinci grade. Apoi doar cu trei. Între ora doisprezece și ora paisprezece a crescut.' }, s: { obiecte: [GZ({ aprins: [3, 4] })], creta: [] } },
  { c: 'B', q: { text: 'De câte ori mai multe povești decât atlase are biblioteca?', rostit: 'Biblioteca are patru sute cincizeci de povești și o sută cincizeci de atlase. De câte ori mai multe povești are?', var: [3, 300, 4], corect: 3, bine: 'Bravo! De câte ori înseamnă împărțire: patru sute cincizeci împărțit la o sută cincizeci fac trei. Și barele: patru pătrățele și jumătate față de un pătrățel și jumătate.', rau: 'De câte ori înseamnă împărțire: patru sute cincizeci împărțit la o sută cincizeci fac trei. Trei sute ar fi răspunsul la cu câte mai multe.' }, s: { obiecte: [GC({ aprins: [0, 3] })] } },
  { c: 'B', poza: 'arata', t: 'Din grafic aflăm și totalul. Patru sute cincizeci, două sute, trei sute cincizeci, o sută cincizeci și trei sute fac o mie patru sute cincizeci de cărți.', s: { obiecte: [GC()], creta: ['450 + 200 + 350 + 150 + 300 = 1 450'], cretaY: 340 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm pătrățelele și uităm scara. Bara aventurilor urcă trei pătrățele și jumătate, dar nu sunt trei cărți și jumătate! Fiecare pătrățel înseamnă o sută: trei sute cincizeci de cărți.', s: { obiecte: [GC({ aprins: [2] })], creta: [] } },
  { c: 'B', q: { text: 'Un pătrățel = 100. O bară urcă 6 pătrățele și jumătate. Ce număr arată?', rostit: 'Un pătrățel înseamnă o sută. O bară urcă șase pătrățele și jumătate. Ce număr arată?', var: ['650', '65', '605'], corect: '650', bine: 'Corect! Șase pătrățele fac șase sute, iar jumătate de pătrățel înseamnă cincizeci: șase sute cincizeci.', rau: 'Șase pătrățele a câte o sută fac șase sute. Jumătate din o sută este cincizeci. Bara arată șase sute cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: linia pusă unde nu are sens. Dacă unim genurile de cărți cu o linie, ce ar însemna bucata dintre poezii și aventuri? Nimic! Genurile nu vin unul după altul în timp, așa că aici folosim barele.', s: { obiecte: [ob(grafic({ ...GC_, tip: 'linie', titlu: 'Greșit: o linie între genuri de cărți', gresit: true }))] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pașii inegali pe axa timpului. Dacă după ora doisprezece sărim direct la ora șaisprezece, dar o desenăm la aceeași distanță, linia ne păcălește. Timpul crește cu pași egali, la fel ca scara.', s: { obiecte: [], creta: ['corect: ora 8, 10, 12, 14, 16', 'greșit: ora 8, 10, 12, 16, 18'], cretaY: 150 } },
  { c: 'B', q: { text: 'Pe axa timpului scrie: săpt. 1, 2, 3, 5. Ce lipsește?', rostit: 'Pe axa timpului scrie: săptămâna unu, doi, trei, cinci. Ce lipsește?', var: ['săptămâna a patra', 'săptămâna a șasea', 'nimic'], corect: 'săptămâna a patra', bine: 'Bravo! Pasul este de o săptămână, deci după trei vine patru. Fără ea, linia ar sări peste o săptămână întreagă.', rau: 'Timpul crește cu pași egali: unu, doi, trei, patru, cinci. Lipsește săptămâna patru.' }, s: { creta: ['săpt. 1, 2, 3, 5'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Biblioteca vrea să aibă cel puțin trei sute de cărți din fiecare gen. Pe grafic am tras o linie punctată la trei sute. Barele care nu ajung la ea arată ce trebuie cumpărat.', s: { obiecte: [GC({ prag: 300 })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Poeziile și atlasele sunt sub linie! La poezii lipsesc trei sute minus două sute, adică o sută. La atlase, trei sute minus o sută cincizeci, adică o sută cincizeci.', s: { obiecte: [GC({ prag: 300, aprins: [1, 3] })], creta: ['300 − 200 = 100   300 − 150 = 150'], cretaY: 340 } },
  { c: 'B', q: { text: 'Câte cărți trebuie cumpărate în total?', rostit: 'La poezii lipsesc o sută de cărți, la atlase o sută cincizeci. Câte cărți trebuie cumpărate în total?', var: [250, 100, 300], corect: 250, bine: 'Excelent! O sută plus o sută cincizeci fac două sute cincizeci de cărți. Am prelucrat informațiile din grafic ca să luăm o decizie.', rau: 'Adunăm ce lipsește la cele două genuri: o sută plus o sută cincizeci fac două sute cincizeci.' } },
  { c: 'B', poza: 'arata', t: 'Acum ne întoarcem la plantă. Cât a crescut ea în fiecare săptămână? Scădem două înălțimi vecine. Din săptămâna întâi până într-a doua: cinci minus doi, adică trei centimetri.', s: { obiecte: [GP({ aprins: [0, 1] })], creta: [] } },
  { c: 'B', q: { text: 'În ce săptămână a crescut planta cel mai mult?', rostit: 'Între ce săptămâni a crescut planta cel mai mult?', var: ['între săptămânile 3 și 4', 'între săptămânile 5 și 6', 'între săptămânile 1 și 2'], corect: 'între săptămânile 3 și 4', bine: 'Bravo! De la nouă la paisprezece centimetri: cinci centimetri într-o săptămână. Acolo segmentul e cel mai înclinat.', rau: 'Scădem pe rând: trei, patru, cinci, patru, doi centimetri. Cea mai mare creștere, cinci centimetri, este între săptămânile trei și patru.' }, s: { obiecte: [GP({ aprins: [2, 3] })], creta: ['+3  +4  +5  +4  +2'], cretaY: 340 } },
  { c: 'C', poza: 'bucuros', t: 'Iar între săptămânile cinci și șase a crescut doar doi centimetri. Segmentul aproape s-a culcat!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta înseamnă să interpretezi: planta a crescut tot mai repede până în săptămâna a patra, apoi a încetinit. În total, din prima săptămână până în a șasea, a crescut optsprezece centimetri.', s: { obiecte: [GP({ aprins: [0, 5] })], creta: ['20 − 2 = 18'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum construim, citim și folosim graficele.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Grafice cu bare și liniare', randuri: ['Titlu, axe și o scară: cât înseamnă un pătrățel.', 'Alegem scara după cel mai mare număr din tabel.', 'Barele compară lucruri diferite; linia urmărește timpul.', 'Linia urcă: crește. Coboară: scade. Orizontală: la fel.', 'Cu cât? Scădem. De câte ori? Împărțim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește întâi scara: cât înseamnă un pătrățel. Cu cât înseamnă scădere, de câte ori înseamnă împărțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Un pătrățel = 10 elevi. O bară urcă 7 pătrățele. Câți elevi arată?', 'Un pătrățel înseamnă zece elevi. O bară urcă șapte pătrățele. Câți elevi arată?', 70, [7, 17], 'Înmulțește numărul de pătrățele cu zece.'),
    b('Ce grafic alegi ca să compari numărul de elevi din patru clase?', null, 'graficul cu bare', ['graficul liniar'], 'Clasele sunt lucruri diferite, pe care le comparăm.'),
    b('Pe un grafic liniar, linia stă orizontală între joi și vineri. Ce înseamnă?', null, 'mărimea a rămas la fel', ['mărimea a crescut', 'mărimea a scăzut'], 'Linia nici nu urcă, nici nu coboară.'),
    // mediu
    e('Un pătrățel = 100. O bară urcă 2 pătrățele și jumătate. Ce număr arată?', 'Un pătrățel înseamnă o sută. O bară urcă două pătrățele și jumătate. Ce număr arată?', 250, [25, 205], 'Jumătate din o sută înseamnă cincizeci.'),
    e('Ora 10: 7 grade. Ora 14: 15 grade. Cu câte grade a crescut temperatura?', 'La ora zece erau șapte grade, iar la ora paisprezece, cincisprezece grade. Cu câte grade a crescut temperatura?', 8, [22, 2], 'Scade numărul mic din numărul mare.'),
    e('Cel mai mare număr din tabel este 800. Ce scară alegi?', 'Cel mai mare număr din tabel este opt sute. Ce scară alegi?', 'din 100 în 100', ['din 1 în 1', 'din 1 000 în 1 000'], 'Scara trebuie să ajungă la cel mai mare număr în câțiva pași.'),
    // de gândire
    e('O plantă avea 6 cm în săptămâna 2 și 15 cm în săptămâna 5. Cu câți cm a crescut?', 'O plantă avea șase centimetri în săptămâna a doua și cincisprezece centimetri în săptămâna a cincea. Cu câți centimetri a crescut?', 9, [21, 3], 'Scade înălțimea de la început din înălțimea de la sfârșit.'),
    e('Bare: luni 300 de bilete, marți 450, miercuri 250. Câte bilete trebuie vândute joi ca totalul să fie 1 400?', 'Graficul arată: luni trei sute de bilete, marți patru sute cincizeci, miercuri două sute cincizeci. Câte bilete trebuie vândute joi, ca totalul să fie o mie patru sute?', 400, [1000, 350], 'Adună întâi biletele celor trei zile, apoi scade suma din o mie patru sute.'),
  ];
}

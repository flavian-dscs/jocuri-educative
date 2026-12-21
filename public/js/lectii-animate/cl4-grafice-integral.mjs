// Matematică, clasa a IV-a (varianta Integrală): Grafice cu bare și grafice liniare — toată lecția de la școală, spusă concis.
// Ce știm deja: datele (sondaj, măsurători), tabelul, graficul cu bare simplu din clasa a III-a. Părțile unui grafic: titlul,
// cele două axe, scara (cât înseamnă un pătrățel), alegerea scării după cel mai mare număr. Graficul cu bare: construire bară
// cu bară (și la jumătate de pătrățel), lățimi și distanțe egale, barele culcate. Citim și calculăm: cea mai mare și cea mai
// mică valoare, ordonarea, „cu cât” (scădere), „de câte ori” (împărțire), totalul. Graficul liniar: timpul pe axa orizontală,
// cu pași egali; puncte unite în ordine prin segmente; linia urcă / coboară / stă orizontală; cea mai mare creștere.
// Când alegem fiecare grafic. Capcane: scara uitată, linia între lucruri diferite, pașii inegali. Aplicăm: pragul (cel puțin
// cincizeci de elevi la fiecare cerc). Date originale. Variantele De bază și Completă: cl4-grafice(-complet). Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-grafice-integral', baza: 'cl4-grafice', titlu: 'Grafice cu bare și grafice liniare', icon: '📈', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-grafice-bare-liniare'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Părțile unui grafic', 'Graficul cu bare', 'Citim și calculăm', 'Graficul liniar', 'Care grafic alegem?', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// elevii școlii care merg la cercuri; un pătrățel = 10 elevi (total 240)
const CERCURI = [['șah', 40], ['dans', 80], ['robotică', 55], ['pictură', 20], ['teatru', 45]];
// temperatura aerului într-o zi de mai, din două în două ore; un pătrățel = 2 grade
const ZI = [['8', 6], ['10', 10], ['12', 15], ['14', 18], ['16', 18], ['18', 12]];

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
  if (axaX) s += txt(X1 + 8, YB + 46, axaX, 14, 'end', evid === 'axe' ? PORT : '#475569');
  if (linie && pct.length > 1) s += `<polyline class="linie" points="${pct.map(([x, yy]) => `${x},${yy}`).join(' ')}" fill="none" stroke="${gresit ? ROSU : LIN}" stroke-width="4" stroke-linejoin="round"${gresit ? ' stroke-dasharray="12 6"' : ''}/>`;
  for (const [x, yy, aici, et] of pct) s += `<circle class="punct" data-et="${et}" cx="${x}" cy="${yy}" r="${aici ? 8 : 6}" fill="${aici ? PORT : LIN}" stroke="#fff" stroke-width="2"/>`;
  return svg(s);
};
const GC_ = { tip: 'bare', date: CERCURI, titlu: 'Elevii școlii la cercuri', leg: '1 pătrățel = 10 elevi', pas: 10, nY: 8 };
const GT_ = { tip: 'linie', date: ZI, titlu: 'Temperatura într-o zi de mai (°C)', leg: '1 pătrățel = 2 °C', pas: 2, nY: 10, axaX: 'ora' };
const ob = (img) => ({ k: 'gr', img, x: 312, y: 180, m: 500, h: 295 });
const GC = (opt = {}) => ob(grafic({ ...GC_, ...opt }));
const GT = (opt = {}) => ob(grafic({ ...GT_, ...opt }));
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// tabelul sondajului, pe cartonașe
const TABEL = [
  et('tt', 'Sondaj: la ce cerc mergi?', 312, 60),
  et('tcap', 'cercul și numărul de elevi', 312, 115, '#bfdbfe', 18),
  ...CERCURI.flatMap(([n, v], i) => {
    const x = Math.round((624 * (i + 1)) / (CERCURI.length + 1));
    return [et(`z${i}`, n, x, 180, '#e0f2fe', 20), et(`v${i}`, String(v), x, 245, '#f8fafc', 26)];
  }),
];
const DOUA = [{ k: 'g1', img: grafic(GC_), x: 160, y: 175, m: 290, h: 171 }, { k: 'g2', img: grafic(GT_), x: 464, y: 175, m: 290, h: 171 }];
const CITIM_LINIA = [et('u', '↗ linia urcă: crește', 312, 110, '#bbf7d0', 26), et('c', '↘ linia coboară: scade', 312, 190, '#fecdd3', 26), et('o', '→ linia orizontală: rămâne la fel', 312, 270, '#e0f2fe', 26)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre grafice: cum construim un grafic cu bare și un grafic liniar, cum le citim și ce calcule facem cu informațiile din ele.', s: { obiecte: rand([['b', '📊', 'cu bare'], ['l', '📈', 'liniar']], 170, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar la ce ne trebuie graficul, dacă avem deja un tabel cu numere?' },
  { c: 'B', poza: 'arata', t: 'Tabelul dă numerele exacte. Graficul face din ele un desen: vezi dintr-o privire ce e mult și ce e puțin, ce crește și ce scade.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Totul începe cu datele. Le strângem printr-un sondaj, adică punem aceeași întrebare mai multor oameni, sau prin măsurători. Apoi le numărăm și le trecem într-un tabel.', s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Școala noastră i-a întrebat pe elevi: la ce cerc mergi? Tabelul arată răspunsurile: șah, patruzeci de elevi; dans, optzeci; robotică, cincizeci și cinci; pictură, douăzeci; teatru, patruzeci și cinci.' },
  { c: 'B', poza: 'arata', t: 'În clasa a treia ai desenat grafice cu bare în care un pătrățel însemna un singur lucru. Acum numerele sunt mai mari, așa că un pătrățel va însemna mai mult.' },
  { c: 'B', q: { text: 'Din tabel: la ce cerc merg cei mai mulți elevi?', var: ['dans', 'robotică', 'șah'], corect: 'dans', bine: 'Bravo! Optzeci este cel mai mare număr din tabel.', rau: 'Căutăm cel mai mare număr din tabel: optzeci. El este la cercul de dans.' }, s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Câți elevi merg la cercul de robotică?', var: [55, 45, 50], corect: 55, bine: 'Corect! Sub cuvântul robotică scrie cincizeci și cinci.', rau: 'Găsim în tabel cuvântul robotică și citim numărul de sub el: cincizeci și cinci.' } },

  // Părțile unui grafic
  { cap: 2, c: 'B', poza: 'arata', t: 'Orice grafic are un titlu. El spune despre ce este graficul: elevii școlii la cercuri.', s: { obiecte: [GC({ n: 0, evid: 'titlu' })] } },
  { c: 'B', poza: 'arata', t: 'Are două axe. Axa orizontală, jos, arată ce comparăm: cercurile. Axa verticală, în stânga, arată numerele. Ele cresc cu pași egali: zero, zece, douăzeci, treizeci.', s: { obiecte: [GC({ n: 0, evid: 'axe' })] } },
  { c: 'B', poza: 'arata', t: 'Și are scara: cât înseamnă un pătrățel. Aici, un pătrățel înseamnă zece elevi. Fără scară, graficul nu poate fi citit.', s: { obiecte: [GC({ n: 0, evid: 'leg' })] } },
  { c: 'C', poza: 'gandeste', t: 'Și cine hotărăște cât înseamnă un pătrățel?' },
  { c: 'B', poza: 'arata', t: 'Noi, după cel mai mare număr din tabel. Cu zece pe pătrățel, optzeci de elevi încap în opt pătrățele. Cu unu pe pătrățel, ne-ar trebui optzeci de pătrățele: nu încap pe foaie!', s: { obiecte: [GC({ n: 0, evid: 'leg' })], creta: ['80 : 10 = 8 pătrățele'], cretaY: 335 } },
  { c: 'B', q: { text: 'Cel mai mare număr din tabel este 400. Ce scară alegi?', rostit: 'Cel mai mare număr din tabel este patru sute. Ce scară alegi?', var: ['1 pătrățel = 100', '1 pătrățel = 1', '1 pătrățel = 1 000'], corect: '1 pătrățel = 100', bine: 'Bravo! Patru sute încap în patru pătrățele. Graficul iese frumos pe foaie.', rau: 'Cu unu pe pătrățel ne-ar trebui patru sute de pătrățele, iar cu o mie barele ar fi pitice. Potrivit este o sută pe pătrățel.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Ce ne spune titlul unui grafic?', var: ['despre ce este graficul', 'cât înseamnă un pătrățel', 'care este cel mai mare număr'], corect: 'despre ce este graficul', bine: 'Corect! Titlul ne spune despre ce este graficul. Cât înseamnă un pătrățel ne spune scara.', rau: 'Cât înseamnă un pătrățel ne spune scara. Titlul ne spune despre ce este graficul.' } },

  // Graficul cu bare
  { cap: 3, c: 'B', poza: 'arata', t: 'Construim. Pentru fiecare cerc desenăm o bară. Șahul are patruzeci de elevi: patruzeci împărțit la zece fac patru, deci bara urcă patru pătrățele.', s: { obiecte: [GC({ n: 1, aprins: [0] })] } },
  { c: 'B', poza: 'arata', t: 'Dansul are optzeci: opt pătrățele. Robotica are cincizeci și cinci. Cinci este jumătate din zece, deci bara urcă cinci pătrățele și încă o jumătate.', s: { obiecte: [GC({ n: 3, aprins: [1, 2] })] } },
  { c: 'B', poza: 'arata', t: 'La fel desenăm pictura și teatrul. Toate barele au aceeași lățime și stau la distanțe egale. Contează doar înălțimea lor.', s: { obiecte: [GC()] } },
  { c: 'B', poza: 'gandeste', t: 'Barele pot sta și culcate, una sub alta. Atunci numerele sunt pe axa de jos, iar lungimea barei ne arată cât de mult. Se citesc la fel.' },
  { c: 'B', q: { text: 'Bara teatrului urcă 4 pătrățele și jumătate. Câți elevi merg la teatru?', rostit: 'Bara teatrului urcă patru pătrățele și jumătate. Câți elevi merg la teatru?', var: [45, 40, 4], corect: 45, bine: 'Bravo! Patru pătrățele fac patruzeci, iar jumătatea de pătrățel înseamnă încă cinci: patruzeci și cinci.', rau: 'Patru pătrățele a câte zece fac patruzeci. Jumătate de pătrățel înseamnă cinci. Deci patruzeci și cinci de elevi.' }, s: { obiecte: [GC({ aprins: [4] })] } },
  { c: 'B', q: { text: 'Un pătrățel = 10 elevi. Câte pătrățele urcă bara pentru 30 de elevi?', rostit: 'Un pătrățel înseamnă zece elevi. Câte pătrățele urcă bara pentru treizeci de elevi?', var: [3, 30, 10], corect: 3, bine: 'Corect! Treizeci împărțit la zece fac trei pătrățele.', rau: 'Fiecare pătrățel înseamnă zece elevi. Treizeci împărțit la zece fac trei pătrățele.' }, s: { obiecte: [GC()] } },

  // Citim și calculăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum graficul răspunde la întrebări. Bara cea mai înaltă arată cercul cu cei mai mulți elevi: dansul. Putem așeza cercurile în ordine, de la bara cea mai înaltă la cea mai scundă.', s: { obiecte: [GC({ aprins: [1] })], creta: ['dans, robotică, teatru, șah, pictură'], cretaY: 335 } },
  { c: 'B', q: { text: 'La ce cerc merg cei mai puțini elevi?', var: ['pictură', 'șah', 'teatru'], corect: 'pictură', bine: 'Bravo! Bara picturii este cea mai scundă: doar două pătrățele, adică douăzeci de elevi.', rau: 'Căutăm bara cea mai scundă. Este bara picturii: douăzeci de elevi.' }, s: { obiecte: [GC()], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu câți mai mulți? Facem o scădere. Dansul are optzeci de elevi, șahul patruzeci: optzeci minus patruzeci fac patruzeci. Bara dansului e cu patru pătrățele mai înaltă.', s: { obiecte: [GC({ aprins: [0, 1] })], creta: ['80 − 40 = 40'], cretaY: 335 } },
  { c: 'B', q: { text: 'Cu câți elevi mai mulți merg la robotică decât la pictură?', rostit: 'Robotica are cincizeci și cinci de elevi, pictura douăzeci. Cu câți elevi mai mulți merg la robotică?', var: [35, 75, 25], corect: 35, bine: 'Corect! Cincizeci și cinci minus douăzeci fac treizeci și cinci.', rau: 'Cu câți mai mulți înseamnă scădere: cincizeci și cinci minus douăzeci fac treizeci și cinci.' }, s: { obiecte: [GC({ aprins: [2, 3] })], creta: ['55 − 20 = ?'], cretaY: 335 } },
  { c: 'B', poza: 'arata', t: 'De câte ori mai mulți? Facem o împărțire. Dansul are optzeci, pictura douăzeci: optzeci împărțit la douăzeci fac patru. La dans merg de patru ori mai mulți elevi.', s: { obiecte: [GC({ aprins: [1, 3] })], creta: ['80 : 20 = 4'], cretaY: 335 } },
  { c: 'B', q: { text: 'De câte ori mai mulți elevi merg la șah decât la pictură?', rostit: 'Șahul are patruzeci de elevi, pictura douăzeci. De câte ori mai mulți elevi merg la șah?', var: [2, 20, 60], corect: 2, bine: 'Bravo! Patruzeci împărțit la douăzeci fac doi: de două ori mai mulți.', rau: 'De câte ori înseamnă împărțire: patruzeci împărțit la douăzeci fac doi. Douăzeci ar fi răspunsul la cu câți mai mulți.' }, s: { obiecte: [GC({ aprins: [0, 3] })], creta: ['40 : 20 = ?'], cretaY: 335 } },
  { c: 'B', poza: 'arata', t: 'Din grafic aflăm și totalul: adunăm toate barele. Patruzeci, optzeci, cincizeci și cinci, douăzeci și patruzeci și cinci fac două sute patruzeci de elevi.', s: { obiecte: [GC()], creta: ['40 + 80 + 55 + 20 + 45 = 240'], cretaY: 335 } },
  { c: 'B', q: { text: 'Câți elevi merg, împreună, la șah și la teatru?', rostit: 'Câți elevi merg, împreună, la șah și la teatru?', var: [85, 80, 5], corect: 85, bine: 'Corect! Patruzeci plus patruzeci și cinci fac optzeci și cinci.', rau: 'Împreună înseamnă adunare: patruzeci plus patruzeci și cinci fac optzeci și cinci.' }, s: { obiecte: [GC({ aprins: [0, 4] })], creta: [] } },

  // Graficul liniar
  { cap: 5, c: 'B', poza: 'arata', t: 'Unele mărimi se schimbă în timp: temperatura, înălțimea unei plante. Pentru ele folosim graficul liniar. Am măsurat temperatura aerului într-o zi de mai, din două în două ore.', s: { obiecte: [GT({ n: 0 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe axa orizontală punem timpul, cu pași egali: ora opt, zece, douăsprezece și așa mai departe. Pe axa verticală, gradele: un pătrățel înseamnă două grade.', s: { obiecte: [GT({ n: 0, evid: 'axe' })] } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare oră desenăm un punct, nu o bară. La ora opt au fost șase grade: punctul stă la trei pătrățele. La ora zece, zece grade: la cinci pătrățele.', s: { obiecte: [GT({ n: 2, linie: false, aprins: [0, 1] })] } },
  { c: 'B', poza: 'arata', t: 'Punem toate punctele. Apoi le unim în ordine, de la stânga la dreapta, cu segmente drepte. Așa se naște graficul liniar.', s: { obiecte: [GT()] } },
  { c: 'B', q: { text: 'Punctul de la ora 12 stă la 7 pătrățele și jumătate. Câte grade au fost?', rostit: 'Punctul de la ora douăsprezece stă la șapte pătrățele și jumătate. Câte grade au fost?', var: [15, 14, 7], corect: 15, bine: 'Bravo! Șapte pătrățele fac paisprezece grade, iar jumătatea de pătrățel încă unul: cincisprezece.', rau: 'Șapte pătrățele a câte două grade fac paisprezece. Jumătate de pătrățel înseamnă un grad. În total, cincisprezece grade.' }, s: { obiecte: [GT({ aprins: [2] })] } },
  { c: 'B', poza: 'arata', t: 'Linia spune o poveste. Când urcă, mărimea crește. Când coboară, mărimea scade. Când stă orizontală, mărimea a rămas la fel.', s: { obiecte: CITIM_LINIA } },
  { c: 'B', q: { text: 'Între ora 14 și ora 16, linia stă orizontală. Ce înseamnă?', rostit: 'Între ora paisprezece și ora șaisprezece, linia stă orizontală. Ce înseamnă?', var: ['temperatura a rămas la fel', 'temperatura a crescut', 'temperatura a scăzut'], corect: 'temperatura a rămas la fel', bine: 'Corect! La ambele ore au fost optsprezece grade.', rau: 'Linia orizontală nici nu urcă, nici nu coboară: temperatura a rămas la fel, optsprezece grade.' }, s: { obiecte: [GT({ aprins: [3, 4] })] } },
  { c: 'B', poza: 'arata', t: 'Cu cât o bucată de linie e mai înclinată, cu atât schimbarea e mai mare. Ca să aflăm cât a crescut, scădem: de la ora zece la ora douăsprezece, cincisprezece minus zece fac cinci grade.', s: { obiecte: [GT({ aprins: [1, 2] })], creta: ['+4   +5   +3   0   −6'], cretaY: 335 } },
  { c: 'B', q: { text: 'Între ce ore a scăzut temperatura?', var: ['între ora 16 și ora 18', 'între ora 8 și ora 10', 'între ora 12 și ora 14'], corect: 'între ora 16 și ora 18', rostit: 'Între ce ore a scăzut temperatura?', bine: 'Bravo! Acolo linia coboară: de la optsprezece la doisprezece grade, adică a scăzut cu șase grade.', rau: 'Căutăm bucata de linie care coboară: între ora șaisprezece și ora optsprezece, de la optsprezece la doisprezece grade.' }, s: { obiecte: [GT({ aprins: [4, 5] })], creta: [] } },

  // Care grafic alegem?
  { cap: 6, c: 'C', poza: 'gandeste', t: 'Și de ce n-am desenat temperatura tot cu bare?', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Graficul cu bare compară lucruri diferite: cercuri, clase, fructe. Graficul liniar urmărește aceeași mărime în timp: pe ore, pe zile, pe luni. Linia arată dintr-o privire când mărimea crește și când scade.' },
  { c: 'B', q: { text: 'Ce grafic alegi pentru înălțimea unui copil, măsurată în fiecare an?', var: ['graficul liniar', 'graficul cu bare'], corect: 'graficul liniar', bine: 'Corect! Este același copil, iar înălțimea lui se schimbă în timp. Linia arată cum crește.', rau: 'Este același copil, măsurat an de an. Pentru o mărime care se schimbă în timp alegem graficul liniar.' } },
  { c: 'B', q: { text: 'Ce grafic alegi pentru fructele preferate ale elevilor din clasă?', var: ['graficul cu bare', 'graficul liniar'], corect: 'graficul cu bare', bine: 'Bravo! Fructele sunt lucruri diferite, pe care le comparăm.', rau: 'Fructele nu vin unul după altul în timp, ca orele. Sunt lucruri diferite, deci alegem barele.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: numărăm pătrățelele și uităm scara. Bara roboticii urcă cinci pătrățele și jumătate, dar nu sunt cinci elevi și jumătate! Fiecare pătrățel înseamnă zece: cincizeci și cinci de elevi.', s: { obiecte: [GC({ aprins: [2] })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: linia pusă unde nu are sens. Dacă unim cercurile cu o linie, ce ar însemna bucata dintre șah și dans? Nimic! Cercurile nu vin unul după altul în timp.', s: { obiecte: [ob(grafic({ ...GC_, tip: 'linie', titlu: 'Greșit: o linie între cercuri', gresit: true }))] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: pașii inegali. Pe axa timpului, orele trebuie să crească la fel, din două în două. Dacă sărim o oră, dar o desenăm la aceeași distanță, linia ne păcălește.', s: { obiecte: [], creta: ['corect: ora 8, 10, 12, 14, 16', 'greșit: ora 8, 10, 12, 16, 18'], cretaY: 150 } },
  { c: 'B', q: { text: 'Pe axa timpului scrie: ora 8, 10, 12, 16. Ce oră lipsește?', rostit: 'Pe axa timpului scrie: ora opt, zece, douăsprezece, șaisprezece. Ce oră lipsește?', var: ['ora 14', 'ora 18', 'nu lipsește nimic'], corect: 'ora 14', bine: 'Bravo! Pasul este de două ore, deci după douăsprezece vine paisprezece.', rau: 'Orele cresc din două în două: opt, zece, douăsprezece, paisprezece, șaisprezece. Lipsește ora paisprezece.' }, s: { creta: ['ora 8, 10, 12, 16'], cretaY: 150 } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Școala vrea cel puțin cincizeci de elevi la fiecare cerc. Am tras o linie punctată la cincizeci. Cercurile ale căror bare nu ajung la ea mai au nevoie de elevi.', s: { obiecte: [GC({ prag: 50 })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Sub linie sunt șahul, pictura și teatrul! La șah mai trebuie zece elevi, la pictură treizeci, la teatru cinci.', s: { obiecte: [GC({ prag: 50, aprins: [0, 3, 4] })], creta: ['50 − 40 = 10   50 − 20 = 30   50 − 45 = 5'], cretaY: 335 } },
  { c: 'B', q: { text: 'Câți elevi noi trebuie să vină, în total, la cele trei cercuri?', var: [45, 40, 50], corect: 45, bine: 'Excelent! Zece plus treizeci plus cinci fac patruzeci și cinci. Ai folosit graficul ca să iei o hotărâre.', rau: 'Adunăm ce lipsește la fiecare cerc: zece plus treizeci plus cinci fac patruzeci și cinci.' } },
  { c: 'B', poza: 'bucuros', t: 'Asta înseamnă să prelucrezi informațiile dintr-un grafic: citești valorile, compari, calculezi și tragi o concluzie.', s: { creta: [] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Un grafic are titlu, două axe și o scară.', 'Scara spune cât înseamnă un pătrățel; o alegem după cel mai mare număr.', 'Graficul cu bare compară lucruri diferite.', 'Graficul liniar arată cum se schimbă o mărime în timp.', 'Punctele se unesc în ordine, cu segmente drepte.', 'Linia urcă: crește. Coboară: scade. Orizontală: rămâne la fel.', 'Cu cât mai mult? Scădem. De câte ori? Împărțim. Totalul? Adunăm.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📚 Cuvinte noi', randuri: ['sondaj: aceeași întrebare pusă mai multor oameni', 'axă: linia pe care sunt scrise etichetele sau numerele', 'scara graficului: cât înseamnă un pătrățel', 'grafic cu bare: compară prin bare', 'grafic liniar: puncte unite printr-o linie, în timp'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Un grafic are: titlul (despre ce este), două axe și scara (cât înseamnă un pătrățel).',
    'Scara o alegem după cel mai mare număr din tabel, ca graficul să încapă pe foaie.',
    'Graficul cu bare compară lucruri diferite (cercuri, fructe, clase). Barele au aceeași lățime; contează înălțimea.',
    'Graficul liniar arată cum se schimbă o mărime în timp. Timpul stă pe axa orizontală, cu pași egali.',
    'Punctele graficului liniar se unesc în ordine, cu segmente drepte.',
    'Linia urcă: mărimea crește. Coboară: scade. Orizontală: rămâne la fel.',
    'Cu cât mai mult? Scădem. De câte ori mai mult? Împărțim. Totalul? Adunăm toate valorile.',
  ],
  cuvinte: [
    { cuvant: 'sondaj', sens: 'aceeași întrebare pusă mai multor oameni, apoi numărăm răspunsurile' },
    { cuvant: 'axă', sens: 'linia graficului pe care sunt scrise etichetele sau numerele' },
    { cuvant: 'scara graficului', sens: 'cât înseamnă un pătrățel (de exemplu, 1 pătrățel = 10 elevi)' },
    { cuvant: 'grafic cu bare', sens: 'grafic care compară valori prin bare de înălțimi diferite' },
    { cuvant: 'grafic liniar', sens: 'grafic cu puncte unite printr-o linie, care arată schimbarea în timp' },
  ],
  intrebari: [
    { q: 'Un pătrățel = 10. O bară urcă 6 pătrățele și jumătate. Ce număr arată?', r: '65 (60 + 5).' },
    { q: 'Ce grafic alegi pentru temperatura măsurată în fiecare zi a săptămânii?', r: 'Graficul liniar, pentru că temperatura se schimbă în timp.' },
    { q: 'Ce înseamnă o linie care coboară pe un grafic liniar?', r: 'Că mărimea a scăzut în acel timp.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Citește întâi scara: cât înseamnă un pătrățel. Cu cât înseamnă scădere, de câte ori înseamnă împărțire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce ne spune scara unui grafic?', null, 'cât înseamnă un pătrățel', ['despre ce este graficul', 'cel mai mic număr'], 'Scara este scrisă lângă grafic, de exemplu: 1 pătrățel = 10.'),
    e('Un pătrățel = 10 elevi. O bară urcă 7 pătrățele. Câți elevi arată?', 'Un pătrățel înseamnă zece elevi. O bară urcă șapte pătrățele. Câți elevi arată?', 70, [7, 17], 'Înmulțește numărul de pătrățele cu zece.'),
    e('Ce grafic alegi ca să compari numărul de elevi din patru clase?', null, 'graficul cu bare', ['graficul liniar'], 'Clasele sunt lucruri diferite, pe care le comparăm.'),
    e('Pe un grafic liniar, linia urcă de luni la marți. Ce s-a întâmplat?', null, 'mărimea a crescut', ['mărimea a scăzut', 'a rămas la fel'], 'Linia care urcă arată o creștere.'),
    // mediu
    e('Un pătrățel = 10. O bară urcă 3 pătrățele și jumătate. Ce număr arată?', 'Un pătrățel înseamnă zece. O bară urcă trei pătrățele și jumătate. Ce număr arată?', 35, [30, 4], 'Jumătate de pătrățel înseamnă cinci.'),
    e('Un pătrățel = 2 grade. Un punct stă la 8 pătrățele de jos. Câte grade arată?', 'Un pătrățel înseamnă două grade. Un punct stă la opt pătrățele de jos. Câte grade arată?', 16, [8, 10], 'Fiecare pătrățel înseamnă două grade.'),
    e('Cel mai mare număr din tabel este 600. Ce scară alegi?', 'Cel mai mare număr din tabel este șase sute. Ce scară alegi?', '1 pătrățel = 100', ['1 pătrățel = 1', '1 pătrățel = 1 000'], 'Scara trebuie să ajungă la cel mai mare număr în câțiva pași.'),
    e('Pe un grafic liniar, linia stă orizontală între joi și vineri. Ce înseamnă?', null, 'mărimea a rămas la fel', ['mărimea a crescut', 'mărimea a scăzut'], 'Linia nici nu urcă, nici nu coboară.'),
    e('Bare: mere 70 kg, pere 40 kg. Cu câte kilograme mai multe mere sunt?', 'Barele arată: mere, șaptezeci de kilograme; pere, patruzeci de kilograme. Cu câte kilograme mai multe mere sunt?', 30, [110, 3], 'Cu cât mai mult înseamnă scădere.'),
    // de gândire
    e('Bare: dans 90 de elevi, șah 30 de elevi. De câte ori mai mulți elevi merg la dans?', 'Barele arată: dans, nouăzeci de elevi; șah, treizeci. De câte ori mai mulți elevi merg la dans?', 3, [60, 120], 'De câte ori înseamnă împărțire: nouăzeci împărțit la treizeci.'),
    e('Ora 8: 5 grade. Ora 12: 17 grade. Cu câte grade a crescut temperatura?', 'La ora opt erau cinci grade, iar la ora douăsprezece, șaptesprezece grade. Cu câte grade a crescut temperatura?', 12, [22, 7], 'Scade numărul mic din numărul mare.'),
    e('Pe axa timpului scrie: luni, marți, joi, vineri. Ce lipsește?', null, 'miercuri', ['sâmbătă', 'nu lipsește nimic'], 'Timpul crește cu pași egali: o zi după alta.'),
    e('Bare: luni 30 de bilete, marți 45, miercuri 25. Câte bilete s-au vândut în total?', 'Barele arată: luni treizeci de bilete, marți patruzeci și cinci, miercuri douăzeci și cinci. Câte bilete s-au vândut în total?', 100, [90, 75], 'Totalul înseamnă să aduni toate barele.'),
    e('Fiecare cerc trebuie să aibă cel puțin 50 de elevi. Șahul are 35. Câți elevi mai trebuie la șah?', 'Fiecare cerc trebuie să aibă cel puțin cincizeci de elevi. Șahul are treizeci și cinci. Câți elevi mai trebuie la șah?', 15, [85, 25], 'Scade din cincizeci câți elevi are deja.'),
  ];
}

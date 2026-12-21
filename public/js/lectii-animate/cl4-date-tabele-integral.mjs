// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre datele din tabele – ce știm deja (tabelul simplu:
// titlul, capul de tabel, rândurile, coloanele, citirea unei valori); colectarea datelor (sondajul, observarea, măsurarea; o
// întrebare clară, un răspuns de fiecare; numărarea cu liniuțe grupate câte cinci; proba colectării); tabelul cu două intrări
// (capul de tabel, prima coloană, celula la întâlnirea unui rând cu o coloană); totalurile pe rânduri și pe coloane și totalul
// general verificat pe două căi; analiza și interpretarea (cel mai mare, cel mai mic, cu câte, de câte ori; concluzia
// sprijinită pe date); criteriul, extragerea și sortarea crescătoare / descrescătoare a numerelor mari; capcane (sortarea după
// prima cifră, „peste” și „cel puțin”, concluzia care nu reiese din tabel, celula goală și celula cu zero); aplicație: celula
// pătată aflată din total, cu probă, și decizia organizatorilor. Programa: date din tabele – analiza datelor, interpretare;
// extragerea și sortarea de numere dintr-un tabel pe baza unor criterii date. Date originale. Variantele De bază și Completă:
// cl4-date-tabele(-complet). Profesor: Cifo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-date-tabele-integral', baza: 'cl4-date-tabele', titlu: 'Date în tabele: analiză și interpretare', icon: '📑', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-date-tabele'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Colectăm datele', 'Tabelul cu două intrări', 'Totalurile', 'Analizăm și interpretăm', 'Extragem și sortăm', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// numerele mari, cu cifrele grupate câte trei: 12 480
const fmt = (n) => (typeof n === 'number' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n);
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// Desenează un tabel (SVG). W = lățimile coloanelor; cap = colorează capul de tabel și prima coloană; col = o coloană colorată;
// rand = rândurile colorate (rândurile de date numărate de la 1); cel = celulele colorate, [rând, coloană].
const tabel = ({ antet, rows, W, H = 46, fs = 20, cap = false, col = -1, rand: rr = [], cel = [] }) => {
  const xs = W.reduce((a, w) => [...a, a[a.length - 1] + w], [0]);
  const w = xs[xs.length - 1], nr = rows.length + 1, h = nr * H;
  const colT = antet.indexOf('Total'), randT = rows.findIndex((r) => r[0] === 'Total') + 1;
  let s = `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/><rect y="${H}" width="${W[0]}" height="${h - H}" fill="${cap ? '#fed7aa' : '#f1f5f9'}"/>`;
  if (col >= 0) s += `<rect x="${xs[col]}" y="${H}" width="${W[col]}" height="${h - H}" fill="#bbf7d0"/>`;
  for (const r of rr) s += `<rect x="0" y="${r * H}" width="${w}" height="${H}" fill="#bfdbfe"/>`;
  for (const [r, c] of cel) s += `<rect x="${xs[c]}" y="${r * H}" width="${W[c]}" height="${H}" fill="#fb923c"/>`;
  const t = (r, c, v) => `<text x="${xs[c] + W[c] / 2}" y="${r * H + H / 2 + fs * 0.35}" font-size="${fs}" font-family="Arial" font-weight="${r === 0 || c === 0 || c === colT || r === randT ? 700 : 400}" text-anchor="middle" fill="${v === '?' ? '#dc2626' : '#1e293b'}">${fmt(v)}</text>`;
  antet.forEach((a, c) => (s += t(0, c, a)));
  rows.forEach((row, i) => row.forEach((v, c) => (s += t(i + 1, c, v))));
  for (let i = 0; i <= nr; i++) s += `<line x1="0" x2="${w}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 || (randT && i === randT) ? 3 : 1.5}"/>`;
  xs.forEach((x, c) => (s += `<line y1="0" y2="${h}" x1="${x}" x2="${x}" stroke="#334155" stroke-width="${c === 1 || (colT > 0 && c === colT) ? 3 : 1.5}"/>`));
  return { img: svg(s, w, h), w, h };
};
const T = (opt, x = 312, y = 210) => { const { img, w, h } = tabel(opt); const m = Math.min(560, w); return { k: 'tabel', img, x, y, m, h: Math.round((m * h) / w) }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const sum = (a) => a.reduce((x, y) => x + y, 0);
const cuTotal = (antet, date, tot) => {
  const rows = date.map((r) => [...r, ...(tot ? [sum(r.slice(1))] : [])]);
  if (tot) rows.push(['Total', ...rows[0].slice(1).map((_, j) => sum(rows.map((r) => r[j + 1])))]);
  return { antet: [...antet, ...(tot ? ['Total'] : [])], rows };
};

// liniuțele de numărare, grupate câte cinci (a cincea taie grupa)
const liniute = (n) => {
  const g = Math.floor(n / 5), r = n % 5, W = g * 62 + r * 12 + 8;
  let s = '';
  for (let i = 0; i < g; i++) {
    const x0 = 6 + i * 62;
    for (let j = 0; j < 4; j++) s += `<line x1="${x0 + j * 11}" y1="4" x2="${x0 + j * 11}" y2="40" stroke="#fff8dc" stroke-width="3.5" stroke-linecap="round"/>`;
    s += `<line x1="${x0 - 5}" y1="34" x2="${x0 + 38}" y2="10" stroke="#fca5a5" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  for (let j = 0; j < r; j++) s += `<line x1="${6 + g * 62 + j * 12}" y1="4" x2="${6 + g * 62 + j * 12}" y2="40" stroke="#fff8dc" stroke-width="3.5" stroke-linecap="round"/>`;
  return { img: svg(s, W, 44), w: W };
};
const tally = (k, n, x, y) => { const { img, w } = liniute(n); return { k, img, m: w, h: 44, x, y }; };

// cărțile citite în vacanță (tabel simplu)
const CARTI = [['Ana', 5], ['Mihai', 3], ['Ioana', 7], ['Radu', 4]];
const carti = (opt = {}) => T({ antet: ['Elevul', 'Cărți citite'], rows: CARTI, W: [150, 170], ...opt }, 312, 200);
const TITLU0 = et('titlu', 'Cărți citite în vacanță', 312, 36);

// sondajul „Unde vrei să mergem în excursie?”, în clasele a IV-a A (26 de elevi) și a IV-a B (28 de elevi)
const EXC = [['Munte', 9, 7], ['Peșteră', 6, 8], ['Castel', 8, 9], ['Deltă', 3, 4]];
const excursie = ({ tot = false, ...rest } = {}) => T({ ...cuTotal(['Locul', 'IV A', 'IV B'], EXC, tot), W: tot ? [140, 110, 110, 110] : [150, 130, 130], ...rest });
const TITLU = et('titlu', 'Sondaj: Unde vrei să mergem în excursie?', 312, 36);

// spectatori la cinci meciuri ale echipei orașului
const MECIURI = [['meciul 1', 12480], ['meciul 2', 9875], ['meciul 3', 15300], ['meciul 4', 21050], ['meciul 5', 18600]];
const meciuri = (opt = {}) => T({ antet: ['Meciul', 'Spectatori'], rows: MECIURI, W: [150, 160], H: 44, ...opt }, 180, 220);
const TITLU2 = et('titlu', 'Spectatori la meciurile echipei', 312, 36);

// biletele vândute la Festivalul de film pentru copii; duminică dimineața, celula s-a pătat cu cerneală
const FEST = [['Vineri', 1250, 2380], ['Sâmbătă', 2640, 3175], ['Duminică', 3060, 2905]];
const festival = ({ pata = true, tot = false, ...rest } = {}) => {
  const rows = FEST.map((r) => [...r, sum(r.slice(1))]);
  if (pata) rows[2][1] = '?';
  if (tot) rows.push(['Total', ...[1, 2, 3].map((j) => sum(FEST.map((_, i) => (j === 3 ? FEST[i][1] + FEST[i][2] : FEST[i][j]))))]);
  return T({ antet: ['Ziua', 'Dimineața', 'Seara', 'Total'], rows, W: [140, 140, 140, 140], ...rest });
};
const TITLU3 = et('titlu', 'Bilete la Festivalul de film pentru copii', 312, 36);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre datele din tabele: cum le colectăm, cum le organizăm, cum le analizăm, cum extragem și sortăm numere și cum tragem concluzii.' },
  { c: 'C', poza: 'gandeste', t: 'Am auzit că există oameni care se ocupă doar cu datele. Ce face un analist de date?' },
  { c: 'B', poza: 'arata', t: 'Un analist lucrează în patru pași. Colectează datele, le organizează într-un tabel, le analizează și, la final, spune o concluzie sprijinită pe numere. Azi trecem prin toți pașii.', s: { obiecte: coloanaCuv([['p1', '1. colectăm datele'], ['p2', '2. le organizăm în tabel'], ['p3', '3. le analizăm'], ['p4', '4. tragem o concluzie']], 70, { bg: '#e0f2fe' }, 70) } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Un tabel are un titlu, care spune despre ce este vorba. Primul rând este capul de tabel: el spune ce arată fiecare coloană. Rândurile sunt orizontale, coloanele sunt verticale.', s: { obiecte: [TITLU0, carti({ cap: true })] } },
  { c: 'B', poza: 'arata', t: 'Ca să citim o valoare, căutăm rândul potrivit și mergem pe el până la coloana potrivită. Pe rândul Ioanei, în coloana Cărți citite, scrie șapte.', s: { obiecte: [TITLU0, carti({ cel: [[3, 1]] })] } },
  { c: 'B', q: { text: 'Câte cărți a citit Mihai în vacanță?', var: [3, 5, 7], corect: 3, bine: 'Corect! Pe rândul lui Mihai scrie trei.', rau: 'Caută rândul lui Mihai și mergi până la coloana Cărți citite: acolo scrie trei.' }, s: { obiecte: [TITLU0, carti()] } },
  { c: 'B', q: { text: 'Cine a citit cele mai multe cărți?', var: ['Ioana', 'Ana', 'Radu'], corect: 'Ioana', bine: 'Bravo! Șapte este cel mai mare număr din coloană.', rau: 'Comparăm numerele din coloană: cinci, trei, șapte, patru. Cel mai mare este șapte, al Ioanei.' } },

  // Colectăm datele
  { cap: 2, c: 'B', poza: 'arata', t: 'Datele se colectează prin sondaj, adică întrebând oamenii, prin observare sau prin măsurare. La un sondaj punem o întrebare clară, iar fiecare răspunde o singură dată. Clasa a patra A a răspuns la întrebarea: Unde vrei să mergem în excursie?', s: { obiecte: [TITLU, ...rand([['l1', '🏔️', 'munte'], ['l2', '🦇', 'peșteră'], ['l3', '🏰', 'castel'], ['l4', '🛶', 'deltă']], 190, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'Voturile le numărăm cu liniuțe. Grupăm liniuțele câte cinci: patru drepte, iar a cincea le taie. Așa numărăm repede, din cinci în cinci. Muntele are o grupă de cinci și încă patru: nouă voturi.', s: { obiecte: [TITLU, ...EXC.flatMap(([l, a], i) => [et(`n${i}`, l, 110, 90 + i * 62, '#fffbea', 22), tally(`t${i}`, a, 300, 90 + i * 62), et(`v${i}`, String(a), 500, 90 + i * 62, '#bbf7d0', 24)])] } },
  { c: 'B', poza: 'arata', t: 'Facem proba colectării: adunăm voturile. Nouă plus șase plus opt plus trei fac douăzeci și șase, exact câți elevi sunt în clasă. Niciun vot pierdut, niciunul în plus.', s: { obiecte: [TITLU, T({ antet: ['Locul', 'Voturi IV A'], rows: EXC.map(([l, a]) => [l, a]), W: [150, 170] }, 312, 200), et('ver', '9 + 6 + 8 + 3 = 26 de elevi', 312, 345, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte voturi arată aceste liniuțe?', rostit: 'Sunt două grupe de câte cinci liniuțe și încă trei liniuțe. Câte voturi sunt?', var: [13, 11, 23], corect: 13, bine: 'Corect! Cinci, zece, apoi încă trei: treisprezece.', rau: 'Numărăm din cinci în cinci: cinci, zece. Apoi încă trei liniuțe: treisprezece.' }, s: { obiecte: [tally('t', 13, 312, 160)] } },
  { c: 'B', q: { text: 'Într-o clasă sunt 25 de elevi, dar s-au numărat 24 de voturi. Ce înseamnă?', rostit: 'Într-o clasă sunt douăzeci și cinci de elevi, dar s-au numărat douăzeci și patru de voturi. Ce înseamnă?', var: ['lipsește un vot', 'totul este corect', 'sunt voturi în plus'], corect: 'lipsește un vot', bine: 'Bravo! Proba nu iese: un elev nu a votat sau un bilețel s-a pierdut. Verificăm din nou.', rau: 'Ar trebui să fie un vot de fiecare elev, adică douăzeci și cinci. Avem cu unul mai puțin: lipsește un vot.' }, s: { obiecte: [] } },

  // Tabelul cu două intrări
  { cap: 3, c: 'B', poza: 'arata', t: 'A votat și clasa a patra B. În loc de două tabele, facem unul singur, cu două intrări: pe rânduri stau locurile, iar pe coloane stau clasele.', s: { obiecte: [TITLU, excursie()] } },
  { c: 'B', poza: 'arata', t: 'Capul de tabel ne spune ce arată fiecare coloană. Prima coloană ne spune ce arată fiecare rând. Fiecare căsuță se numește celulă: ea stă la întâlnirea unui rând cu o coloană și răspunde la două întrebări deodată: ce loc și ce clasă.', s: { obiecte: [TITLU, excursie({ cap: true })] } },
  { c: 'B', q: { text: 'Câți elevi din clasa a IV-a B vor la peșteră?', rostit: 'Câți elevi din clasa a patra B vor la peșteră?', var: [8, 6, 14], corect: 8, bine: 'Bravo! Pe rândul Peșteră, în coloana clasei a patra B, scrie opt.', rau: 'Mergem pe rândul Peșteră până la coloana clasei a patra B: acolo scrie opt. Șase sunt în a patra A.' }, s: { obiecte: [TITLU, excursie()] } },
  { c: 'B', q: { text: 'În ce clasă au votat 9 elevi pentru castel?', rostit: 'În ce clasă au votat nouă elevi pentru castel?', var: ['a patra B', 'a patra A', 'în amândouă'], corect: 'a patra B', bine: 'Corect! Pe rândul Castel, nouă stă în coloana clasei a patra B. În a patra A sunt opt.', rau: 'Pe rândul Castel găsim opt în coloana a patra A și nouă în coloana a patra B.' } },

  // Totalurile
  { cap: 4, c: 'B', poza: 'arata', t: 'Adăugăm coloana Total: ea arată voturile fiecărui loc, din ambele clase. Muntele are nouă plus șapte, adică șaisprezece voturi.', s: { obiecte: [TITLU, excursie({ tot: true, col: 3 })] } },
  { c: 'B', poza: 'arata', t: 'Rândul Total, jos, arată câți elevi au votat în fiecare clasă: douăzeci și șase în a patra A și douăzeci și opt în a patra B. Celula din colțul din dreapta jos este totalul general.', s: { obiecte: [TITLU, excursie({ tot: true, rand: [5] })] } },
  { c: 'C', poza: 'gandeste', t: 'Totalul general îl pot afla în două feluri? Și din coloana Total, și din rândul Total?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Dacă ambele căi dau același număr, am socotit bine. Așa verificăm un tabel.', s: { obiecte: [TITLU, excursie({ tot: true, cel: [[5, 3]] }), et('ver', '26 + 28 = 54 · 16 + 14 + 17 + 7 = 54', 312, 375, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Câte voturi are castelul în total?', var: [17, 16, 8], corect: 17, bine: 'Bravo! Opt plus nouă fac șaptesprezece.', rau: 'Adunăm rândul Castel: opt din a patra A și nouă din a patra B, adică șaptesprezece.' }, s: { obiecte: [TITLU, excursie({ tot: true })] } },
  { c: 'B', q: { text: 'Câți elevi au votat în total, în ambele clase?', var: [54, 26, 28], corect: 54, bine: 'Corect! Douăzeci și șase plus douăzeci și opt fac cincizeci și patru.', rau: 'Totalul general îi cuprinde pe toți: douăzeci și șase plus douăzeci și opt, adică cincizeci și patru.' } },

  // Analizăm și interpretăm
  { cap: 5, c: 'B', poza: 'arata', t: 'A analiza înseamnă a cerceta datele: cel mai mare, cel mai mic, diferențe, totaluri. A interpreta înseamnă a spune ce înseamnă numerele. Concluzia este o propoziție adevărată, sprijinită pe date.', s: { obiecte: coloanaCuv([['a1', 'a analiza: cercetăm numerele'], ['a2', 'a interpreta: spunem ce înseamnă'], ['a3', 'concluzia: o propoziție sprijinită pe date']], 110, { bg: '#e0f2fe' }, 90) } },
  { c: 'C', poza: 'gandeste', t: 'În a patra A a câștigat muntele, cu nouă voturi. Muntele a fost primul, deci mergem pe munte!', s: { obiecte: [TITLU, excursie({ tot: true, cel: [[1, 1]] })] } },
  { c: 'B', poza: 'arata', t: 'Excursia e comună, deci decide coloana Total. Castelul are șaptesprezece voturi, muntele șaisprezece: câștigă castelul, la un singur vot. O concluzie despre toți elevii se trage din totaluri.', s: { obiecte: [TITLU, excursie({ tot: true, col: 3, cel: [[3, 3]] })] } },
  { c: 'B', q: { text: 'Cu câte voturi are castelul mai mult decât delta?', rostit: 'Castelul are șaptesprezece voturi, iar delta șapte. Cu câte voturi are castelul mai mult?', var: [10, 24, 2], corect: 10, bine: 'Bravo! Cu câte înseamnă scădere: șaptesprezece minus șapte fac zece.', rau: 'Cu câte mai mult înseamnă scădere: șaptesprezece minus șapte fac zece.' }, s: { obiecte: [TITLU, excursie({ tot: true, cel: [[3, 3], [4, 3]] })] } },
  { c: 'B', q: { text: 'De câte ori mai multe voturi are peștera decât delta?', rostit: 'Peștera are paisprezece voturi, iar delta șapte. De câte ori mai multe voturi are peștera?', var: [2, 7, 21], corect: 2, bine: 'Corect! De câte ori înseamnă împărțire: paisprezece împărțit la șapte fac doi.', rau: 'De câte ori înseamnă împărțire: paisprezece împărțit la șapte fac doi. Cu câte ar fi fost scădere.' }, s: { obiecte: [TITLU, excursie({ tot: true, cel: [[2, 3], [4, 3]] })] } },
  { c: 'B', q: { text: 'Care propoziție este o concluzie sprijinită de tabel?', var: ['delta are cele mai puține voturi', 'delta e un loc plictisitor', 'toți copiii vor la castel'], corect: 'delta are cele mai puține voturi', bine: 'Bravo! Șapte este cel mai mic total. Celelalte propoziții spun mai mult decât arată numerele.', rau: 'Delta are șapte voturi, cel mai mic total. Că ar fi plictisitoare nu scrie nicăieri, iar la castel nu vor toți copiii.' }, s: { obiecte: [TITLU, excursie({ tot: true, col: 3 })] } },

  // Extragem și sortăm
  { cap: 6, c: 'B', poza: 'arata', t: 'Criteriul este regula după care alegem numere. A extrage înseamnă a scoate din tabel doar numerele care respectă criteriul. A sorta înseamnă a le așeza crescător, de la mic la mare, sau descrescător, de la mare la mic.', s: { obiecte: coloanaCuv([['a1', 'criteriul: regula după care alegem'], ['a2', 'a extrage: scoatem numerele potrivite'], ['a3', 'a sorta: le așezăm în ordine']], 110, { bg: '#bbf7d0' }, 90) } },
  { c: 'B', poza: 'arata', t: 'Tabelul arată câți spectatori au fost la cinci meciuri. Criteriul nostru: meciurile cu peste cincisprezece mii de spectatori. Căutăm numerele mai mari decât cincisprezece mii.', s: { obiecte: [TITLU2, meciuri(), et('crit', 'criteriul: peste 15 000', 465, 130, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte meciuri au avut peste 15 000 de spectatori?', rostit: 'Câte meciuri au avut peste cincisprezece mii de spectatori?', var: [3, 2, 4], corect: 3, bine: 'Corect! Meciul trei, meciul patru și meciul cinci.', rau: 'Mai mari decât cincisprezece mii sunt: cincisprezece mii trei sute, douăzeci și una de mii cincizeci și optsprezece mii șase sute. Trei meciuri.' }, s: { obiecte: [TITLU2, meciuri({ cel: [[3, 1], [4, 1], [5, 1]] }), et('crit', 'criteriul: peste 15 000', 465, 130, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Le sortăm descrescător. Toate au cinci cifre, așa că le comparăm de la stânga la dreapta: douăzeci și una de mii, optsprezece mii șase sute, cincisprezece mii trei sute.', s: { obiecte: [TITLU2, meciuri({ cel: [[3, 1], [4, 1], [5, 1]] }), et('r1', 'descrescător:', 465, 110, '#bbf7d0'), et('s1', '21 050', 465, 170, '#bfdbfe'), et('s2', '18 600', 465, 230, '#bfdbfe'), et('s3', '15 300', 465, 290, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Care meci a avut cei mai mulți spectatori?', var: ['meciul 4', 'meciul 5', 'meciul 2'], corect: 'meciul 4', bine: 'Bravo! Douăzeci și una de mii cincizeci este primul în ordinea descrescătoare.', rau: 'Primul în ordinea descrescătoare este douăzeci și una de mii cincizeci, la meciul patru.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: sortarea numerelor mari după prima cifră. La ordinea crescătoare, unii pun nouă mii opt sute șaptezeci și cinci la sfârșit, pentru că începe cu nouă. Dar are doar patru cifre, deci este cel mai mic! Întâi numărăm cifrele.', s: { obiecte: [TITLU2, meciuri({ cel: [[2, 1]] }), et('r1', 'întâi numărăm cifrele', 465, 130, '#fecdd3')] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: cuvintele criteriului. Peste cincisprezece mii trei sute înseamnă mai mult decât el, deci fără el. Cel puțin cincisprezece mii trei sute înseamnă el sau mai mult, deci îl cuprinde și pe el.', s: { obiecte: [TITLU2, meciuri({ cel: [[3, 1]] }), et('r1', 'peste 15 300: fără el', 465, 150, '#fecdd3'), et('r2', 'cel puțin 15 300: cu el', 465, 230, '#bbf7d0')] } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: o celulă goală înseamnă că nu știm numărul. O celulă cu zero înseamnă că știm: nu a fost nimic. Iar concluzia spune doar ce arată numerele, nu ce credem noi.', s: { obiecte: [et('g', 'celulă goală: nu știm', 200, 150, '#fecdd3'), et('z', '0: nu a fost nimic', 430, 150, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Câte meciuri au avut peste 15 300 de spectatori?', rostit: 'Câte meciuri au avut peste cincisprezece mii trei sute de spectatori?', var: [2, 3, 5], corect: 2, bine: 'Corect! Doar douăzeci și una de mii cincizeci și optsprezece mii șase sute. Cu cel puțin, ar fi fost trei.', rau: 'Peste înseamnă fără cincisprezece mii trei sute. Rămân meciul patru și meciul cinci: două meciuri.' }, s: { obiecte: [TITLU2, meciuri()] } },
  { c: 'B', q: { text: 'Sortăm crescător spectatorii celor cinci meciuri. Care este primul număr?', var: ['9 875', '12 480', '21 050'], corect: '9 875', bine: 'Bravo! Are doar patru cifre, deci este cel mai mic.', rau: 'Crescător înseamnă de la mic la mare. Cel mai mic este numărul cu patru cifre: nouă mii opt sute șaptezeci și cinci.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La Festivalul de film pentru copii s-au notat biletele vândute dimineața și seara. Pe o celulă s-a vărsat cerneală! Nu mai știm câte bilete s-au vândut duminică dimineața.', s: { obiecte: [TITLU3, festival({ rand: [3] })] } },
  { c: 'B', q: { text: 'Câte bilete s-au vândut duminică dimineața?', rostit: 'Duminică s-au vândut cinci mii nouă sute șaizeci și cinci de bilete, dintre care două mii nouă sute cinci seara. Câte bilete s-au vândut dimineața?', var: ['3 060', '8 870', '3 160'], corect: '3 060', bine: 'Bravo! Din totalul zilei scădem biletele de seară: trei mii șaizeci.', rau: 'Dimineața și seara fac împreună totalul zilei. Scădem: cinci mii nouă sute șaizeci și cinci minus două mii nouă sute cinci fac trei mii șaizeci.' }, s: { obiecte: [TITLU3, festival({ rand: [3] }), et('ec', '? + 2 905 = 5 965', 312, 330, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Facem proba prin adunare: trei mii șaizeci plus două mii nouă sute cinci fac cinci mii nouă sute șaizeci și cinci. Apoi completăm rândul Total și verificăm totalul general pe două căi: cincisprezece mii patru sute zece bilete.', s: { obiecte: [TITLU3, festival({ pata: false, tot: true, cel: [[3, 1], [4, 3]] }), et('ec', '6 950 + 8 460 = 15 410 · 3 630 + 5 815 + 5 965 = 15 410', 312, 372, '#bbf7d0', 18)] } },
  { c: 'B', q: { text: 'Criteriul: spectacolele cu peste 3 000 de bilete, fără totaluri. Câte sunt?', rostit: 'Criteriul: spectacolele cu peste trei mii de bilete, fără totaluri. Câte spectacole respectă criteriul?', var: [2, 3, 1], corect: 2, bine: 'Corect! Sâmbătă seara, trei mii o sută șaptezeci și cinci, și duminică dimineața, trei mii șaizeci.', rau: 'Căutăm numerele mai mari decât trei mii, fără totaluri: trei mii o sută șaptezeci și cinci și trei mii șaizeci. Două spectacole.' }, s: { obiecte: [TITLU3, festival({ pata: false, tot: true })] } },
  { c: 'C', poza: 'gandeste', t: 'Seara s-au vândut opt mii patru sute șaizeci de bilete, iar dimineața șase mii nouă sute cincizeci. Concluzia: seara vin mai mulți spectatori.', s: { obiecte: [TITLU3, festival({ pata: false, tot: true, rand: [4] })] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Iar organizatorii pot lua o decizie: anul viitor pun mai multe filme seara. Așa folosim datele în viața reală: de la sondaj și tabel până la o hotărâre bună.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Colectăm datele: o întrebare clară, un răspuns de fiecare.', 'Numărăm cu liniuțe grupate câte cinci și facem proba.', 'În tabelul cu două intrări, celula unește un rând și o coloană.', 'Totalul general îl verificăm pe două căi.', 'Cu câte: scădere. De câte ori: împărțire.', 'Criteriul alege numerele; la sortare, numărăm întâi cifrele.', 'Concluzia spune doar ce arată datele.'] } } },
  { c: 'B', poza: 'arata', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Sondaj: întrebăm mai mulți oameni același lucru.', 'Capul de tabel: primul rând, cu titlurile coloanelor.', 'Celulă: căsuța de la întâlnirea unui rând cu o coloană.', 'Criteriu: regula după care alegem numerele.', 'A sorta: a așeza crescător sau descrescător.', 'Concluzie: propoziție adevărată, sprijinită pe date.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Analistul de date: colectează datele, le organizează în tabel, le analizează și trage o concluzie.',
    'Colectăm datele prin sondaj, observare sau măsurare. La sondaj: o întrebare clară, un singur răspuns de fiecare.',
    'Voturile se numără cu liniuțe grupate câte cinci. Proba: totalul voturilor = numărul celor care au votat.',
    'Tabelul cu două intrări: capul de tabel (sus), prima coloană (stânga), celula la întâlnirea unui rând cu o coloană.',
    'Totalul general se verifică pe două căi: din coloana Total și din rândul Total.',
    'Cu câte mai mult: scădere. De câte ori mai mult: împărțire.',
    'Criteriul alege numerele; le extragem și le sortăm crescător sau descrescător (întâi numărăm cifrele). „Cel puțin 300” îl cuprinde pe 300, „peste 300” nu.',
    'Concluzia spune doar ce arată datele din tabel.',
  ],
  cuvinte: [
    { cuvant: 'sondaj', sens: 'întrebăm mai mulți oameni același lucru și notăm răspunsurile' },
    { cuvant: 'capul de tabel', sens: 'primul rând, cu titlurile coloanelor' },
    { cuvant: 'celulă', sens: 'căsuța de la întâlnirea unui rând cu o coloană' },
    { cuvant: 'criteriu', sens: 'regula după care alegem numerele' },
    { cuvant: 'a sorta', sens: 'a așeza numerele crescător sau descrescător' },
    { cuvant: 'concluzie', sens: 'propoziție adevărată, sprijinită pe date' },
  ],
  intrebari: [
    { q: 'Câte voturi înseamnă 3 grupe de câte cinci liniuțe și încă 2 liniuțe?', r: '17 voturi' },
    { q: 'Sortează crescător: 10 200, 9 950, 12 004.', r: '9 950, 10 200, 12 004' },
    { q: 'Câte numere sunt cel puțin 500: 499, 500, 720, 350?', r: '2 (500 și 720)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește rândul și coloana. Cu câte înseamnă scădere, de câte ori înseamnă împărțire. Cel puțin îl cuprinde și pe numărul dat, peste nu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Primul rând al tabelului, cu titlurile coloanelor, se numește…', 'Cum se numește primul rând al tabelului, cu titlurile coloanelor?', 'capul de tabel', ['rândul Total', 'celula'], 'El ne spune ce arată fiecare coloană.'),
    e('Căsuța de la întâlnirea unui rând cu o coloană se numește…', 'Cum se numește căsuța de la întâlnirea unui rând cu o coloană?', 'celulă', ['criteriu', 'sondaj'], 'Fiecare număr din tabel stă într-o astfel de căsuță.'),
    e('Câte voturi arată 2 grupe de câte cinci liniuțe și încă 4?', 'Câte voturi arată două grupe de câte cinci liniuțe și încă patru liniuțe?', 14, [6, 24], 'Numără din cinci în cinci, apoi adaugă restul.'),
    e('Munte: 9 voturi în IV A și 7 în IV B. Câte în total?', 'Muntele are nouă voturi în clasa a patra A și șapte în clasa a patra B. Câte voturi are în total?', 16, [2, 15], 'Totalul înseamnă adunare.'),
    // mediu
    e('Criteriul: numerele pare. Din 14, 9, 22, 35, 8, câte extragem?', 'Criteriul: numerele pare. Din paisprezece, nouă, douăzeci și doi, treizeci și cinci și opt, câte numere extragem?', 3, [2, 5], 'Numerele pare se termină cu zero, doi, patru, șase sau opt.'),
    e('Sortăm crescător: 9 875, 12 480, 10 050. Care este primul?', 'Sortăm crescător numerele nouă mii opt sute șaptezeci și cinci, douăsprezece mii patru sute optzeci și zece mii cincizeci. Care este primul?', '9 875', ['10 050', '12 480'], 'Numără întâi cifrele.'),
    e('Câte numere sunt cel puțin 300: 250, 300, 410, 299?', 'Câte dintre numerele două sute cincizeci, trei sute, patru sute zece și două sute nouăzeci și nouă sunt cel puțin trei sute?', 2, [1, 3], 'Cel puțin trei sute îl cuprinde și pe trei sute.'),
    e('Totalul general: 54. Coloana clasei A are totalul 26. Cât are coloana clasei B?', 'Totalul general este cincizeci și patru. Coloana clasei A are totalul douăzeci și șase. Ce total are coloana clasei B?', 28, [80, 38], 'Scade din totalul general totalul cunoscut.'),
    e('Peștera: 14 voturi, delta: 7. De câte ori mai multe voturi are peștera?', 'Peștera are paisprezece voturi, iar delta șapte. De câte ori mai multe voturi are peștera?', 2, [7, 21], 'De câte ori înseamnă împărțire.'),
    e('Care este o concluzie sprijinită de un tabel cu voturi?', undefined, 'un loc are cele mai multe voturi', ['un loc este cel mai frumos', 'toată lumea vrea același loc'], 'Concluzia spune doar ce arată numerele.'),
    // de gândire
    e('Total pe zi: 4 520 de bilete. Dimineața: 1 870. Câte bilete seara?', 'Într-o zi s-au vândut patru mii cinci sute douăzeci de bilete, dintre care o mie opt sute șaptezeci dimineața. Câte bilete s-au vândut seara?', '2 650', ['6 390', '3 650'], 'Dimineața și seara fac împreună totalul zilei.'),
    e('Într-o clasă de 28 de elevi s-au numărat 30 de voturi. Ce s-a întâmplat?', 'Într-o clasă de douăzeci și opt de elevi s-au numărat treizeci de voturi. Ce s-a întâmplat?', 'sunt voturi în plus', ['lipsesc voturi', 'totul este corect'], 'Fiecare elev votează o singură dată.'),
    e('Criteriul: între 1 000 și 5 000. Din 980, 1 250, 5 300, 4 999, 3 060 extragem și sortăm crescător. Care e ultimul?', 'Criteriul: numerele între o mie și cinci mii. Extrage din nouă sute optzeci, o mie două sute cincizeci, cinci mii trei sute, patru mii nouă sute nouăzeci și nouă și trei mii șaizeci, apoi sortează crescător. Care este ultimul?', '4 999', ['5 300', '3 060', '1 250'], 'Extrage întâi numerele potrivite, apoi așază-le de la mic la mare.'),
    e('Sortăm descrescător: 21 050, 18 600, 9 875, 15 300. Care e al treilea?', 'Sortăm descrescător numerele douăzeci și una de mii cincizeci, optsprezece mii șase sute, nouă mii opt sute șaptezeci și cinci și cincisprezece mii trei sute. Care este al treilea?', '15 300', ['9 875', '18 600'], 'Descrescător înseamnă de la mare la mic.'),
  ];
}

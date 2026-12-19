// Matematică, clasa a IV-a: Date în tabele, analiză și interpretare – sondajul din cele trei clase a IV-a („Cum vii la școală?”)
// organizat într-un tabel cu două intrări; citim o celulă (rândul și coloana); totalurile pe rânduri și pe coloane, totalul general
// verificat pe două căi; diferențe; concluzii sprijinite pe date (și ce NU reiese din tabel); extragem numerele după un criteriu
// („peste 20 000”) și le sortăm descrescător, comparând numere mari. Date originale. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-date-tabele', titlu: 'Date în tabele: analiză și interpretare', icon: '📑', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-date-tabele'] };
export const CAPITOLE = ['Pornim', 'Tabelul cu două intrări', 'Analizăm', 'Extragem și sortăm', 'Regula'];

// numerele mari, cu cifrele grupate câte trei: 12 450
const fmt = (n) => (typeof n === 'number' ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n);
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// Desenează un tabel (SVG). W = lățimile coloanelor; cap = colorează capul de tabel; col = o coloană colorată;
// rand = rândurile colorate (rândurile de date numărate de la 1); cel = celulele colorate, [rând, coloană].
// Rândul și coloana „Total” sunt îngroșate și despărțite printr-o linie groasă.
const tabel = ({ antet, rows, W, H = 46, fs = 20, cap = false, col = -1, rand: rr = [], cel = [] }) => {
  const xs = W.reduce((a, w) => [...a, a[a.length - 1] + w], [0]);
  const w = xs[xs.length - 1], nr = rows.length + 1, h = nr * H;
  const colT = antet.indexOf('Total'), randT = rows.findIndex((r) => r[0] === 'Total') + 1;
  let s = `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/><rect y="${H}" width="${W[0]}" height="${h - H}" fill="${cap ? '#fde68a' : '#f1f5f9'}"/>`;
  if (col >= 0) s += `<rect x="${xs[col]}" y="${H}" width="${W[col]}" height="${h - H}" fill="#bbf7d0"/>`;
  for (const r of rr) s += `<rect x="0" y="${r * H}" width="${w}" height="${H}" fill="#bfdbfe"/>`;
  for (const [r, c] of cel) s += `<rect x="${xs[c]}" y="${r * H}" width="${W[c]}" height="${H}" fill="#fb923c"/>`;
  const t = (r, c, v) => `<text class="c" data-r="${r}" data-c="${c}" x="${xs[c] + W[c] / 2}" y="${r * H + H / 2 + fs * 0.35}" font-size="${fs}" font-family="Arial" font-weight="${r === 0 || c === 0 || c === colT || r === randT ? 700 : 400}" text-anchor="middle" fill="#1e293b">${fmt(v)}</text>`;
  antet.forEach((a, c) => (s += t(0, c, a)));
  rows.forEach((row, i) => row.forEach((v, c) => (s += t(i + 1, c, v))));
  for (let i = 0; i <= nr; i++) s += `<line x1="0" x2="${w}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 || (randT && i === randT) ? 3 : 1.5}"/>`;
  xs.forEach((x, c) => (s += `<line y1="0" y2="${h}" x1="${x}" x2="${x}" stroke="#334155" stroke-width="${c === 1 || (colT > 0 && c === colT) ? 3 : 1.5}"/>`));
  return { img: svg(s, w, h), w, h };
};
const T = (opt, x = 312, y = 205) => { const { img, w, h } = tabel(opt); const m = Math.min(560, w); return { k: 'tabel', img, x, y, m, h: Math.round((m * h) / w) }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

// sondajul „Cum vii la școală?”, în clasele a IV-a A, B și C: pe jos, bicicleta, autobuzul, mașina
const SONDAJ = [['IV A', 12, 4, 6, 5], ['IV B', 9, 6, 5, 6], ['IV C', 11, 3, 8, 4]];
const scoala = ({ tot = false, ...rest } = {}) => {
  const antet = ['Clasa', 'Pe jos', 'Bicicleta', 'Autobuzul', 'Mașina', ...(tot ? ['Total'] : [])];
  const rows = SONDAJ.map((r) => [...r, ...(tot ? [r.slice(1).reduce((a, b) => a + b, 0)] : [])]);
  if (tot) rows.push(['Total', ...antet.slice(1).map((_, j) => rows.reduce((a, r) => a + r[j + 1], 0))]);
  return T({ antet, rows, W: tot ? [80, 90, 100, 110, 90, 80] : [90, 100, 110, 120, 100], ...rest });
};
const TITLU = et('titlu', 'Sondaj: Cum vii la școală?', 312, 40, '#fde68a');

// vizitatorii grădinii botanice, pe luni
const VIZ = [['aprilie', 12450], ['mai', 18300], ['iunie', 21075], ['iulie', 25600], ['august', 24980], ['septembrie', 15200]];
const gradina = (opt = {}) => T({ antet: ['Luna', 'Vizitatori'], rows: VIZ, W: [160, 160], H: 42, ...opt }, 190, 215);
const TITLU2 = et('titlu', 'Vizitatori la grădina botanică', 312, 30, '#fde68a');
const CRIT = et('crit', 'criteriul: peste 20 000', 470, 110, '#bbf7d0', 22);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Anul trecut ai citit tabele și ai calculat totaluri. Azi devenim analiști de date: punem întrebări unui tabel și tragem concluzii.' },
  { c: 'C', poza: 'gandeste', t: 'Analiști de date? Ce face un analist?' },
  { c: 'B', poza: 'arata', t: 'Un analist lucrează în patru pași. Colectează datele, le organizează într-un tabel, le analizează și, la final, spune o concluzie sprijinită pe numere.', s: { obiecte: rand([['p1', '🗳️', 'colectăm'], ['p2', '📋', 'organizăm'], ['p3', '🔍', 'analizăm'], ['p4', '💡', 'concluzia']], 170, { m: 80 }) } },

  // Tabelul cu două intrări
  { cap: 1, c: 'B', poza: 'arata', t: 'Am făcut un sondaj în cele trei clase a patra, cu o singură întrebare: Cum vii la școală? Fiecare elev a ales un singur răspuns, iar voturile s-au numărat pe clase.', s: { obiecte: [TITLU, ...rand([['m1', '🚶', 'pe jos'], ['m2', '🚲', 'bicicleta'], ['m3', '🚌', 'autobuzul'], ['m4', '🚗', 'mașina']], 190, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'Toate răspunsurile încap într-un singur tabel, cu două intrări. Prima intrare sunt clasele, scrise pe rânduri. A doua intrare sunt răspunsurile, scrise sus, în capul de tabel.', s: { obiecte: [TITLU, scoala({ cap: true })] } },
  { c: 'B', poza: 'arata', t: 'Fiecare număr răspunde la două întrebări deodată: ce clasă și ce mijloc de transport. Pe rândul clasei a patra B, în coloana Bicicleta, scrie șase: șase elevi din a patra B vin cu bicicleta.', s: { obiecte: [TITLU, scoala({ cel: [[2, 2]] })] } },
  { c: 'B', q: { text: 'Câți elevi din clasa a IV-a C vin cu autobuzul?', rostit: 'Câți elevi din clasa a patra C vin cu autobuzul?', var: [8, 6, 5], corect: 8, bine: 'Bravo! Pe rândul clasei a patra C, în coloana Autobuzul, scrie opt.', rau: 'Mergem pe rândul clasei a patra C până la coloana Autobuzul. Acolo scrie opt.' }, s: { obiecte: [TITLU, scoala({ rand: [3] })] } },
  { c: 'B', q: { text: 'În ce clasă vin 12 elevi pe jos?', rostit: 'În ce clasă vin doisprezece elevi pe jos?', var: ['a patra A', 'a patra B', 'a patra C'], corect: 'a patra A', bine: 'Corect! În coloana Pe jos, doisprezece stă pe rândul clasei a patra A.', rau: 'Coborâm pe coloana Pe jos până găsim doisprezece: este pe rândul clasei a patra A. Nouă e la a patra B, unsprezece la a patra C.' }, s: { obiecte: [TITLU, scoala({ col: 1 })] } },

  // Analizăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum analizăm. Adăugăm coloana Total, cu toți elevii fiecărei clase, și rândul Total, cu toți elevii care vin într-un anumit fel. A patra A: doisprezece plus patru plus șase plus cinci fac douăzeci și șapte.', s: { obiecte: [TITLU, scoala({ tot: true, cel: [[1, 5]] })] } },
  { c: 'B', q: { text: 'Câți elevi vin pe jos, din toate cele trei clase?', rostit: 'Adună coloana Pe jos: doisprezece, nouă și unsprezece. Câți elevi vin pe jos?', var: [32, 27, 31], corect: 32, bine: 'Bravo! Doisprezece plus nouă fac douăzeci și unu, plus unsprezece fac treizeci și doi.', rau: 'Adunăm pe coloană: doisprezece plus nouă fac douăzeci și unu, plus unsprezece fac treizeci și doi.' }, s: { obiecte: [TITLU, scoala({ tot: true, col: 1 })] } },
  { c: 'B', poza: 'arata', t: 'Celula din colțul din dreapta jos este totalul general: șaptezeci și nouă de elevi. Îl aflăm pe două căi: adunăm totalurile claselor sau totalurile coloanelor. Dacă ies la fel, tabelul e corect.', s: { obiecte: [TITLU, scoala({ tot: true, cel: [[4, 5]] }), et('ver', '27 + 26 + 26 = 79 · 32 + 13 + 19 + 15 = 79', 312, 360, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Cu câți elevi mai mulți vin pe jos decât cu mașina?', rostit: 'Pe jos vin treizeci și doi de elevi, cu mașina cincisprezece. Cu câți elevi mai mulți vin pe jos?', var: [17, 47, 13], corect: 17, bine: 'Corect! Treizeci și doi minus cincisprezece fac șaptesprezece.', rau: 'Cu câți mai mulți înseamnă scădere: treizeci și doi minus cincisprezece fac șaptesprezece.' }, s: { obiecte: [TITLU, scoala({ tot: true, rand: [4] })] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci concluzia este: cei mai mulți elevi vin pe jos, iar cei mai puțini vin cu bicicleta.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Este o concluzie sprijinită pe numere: treizeci și doi este cel mai mare total, treisprezece cel mai mic. Dar tabelul nu ne spune de ce. Concluzia spune doar ce arată datele.' },
  { c: 'B', q: { text: 'Ce concluzie reiese din tabel?', var: ['cei mai mulți bicicliști sunt în a patra B', 'mersul pe jos e sănătos', 'a patra A are cele mai multe mașini'], corect: 'cei mai mulți bicicliști sunt în a patra B', bine: 'Bravo! Pe coloana Bicicleta, șase este cel mai mare număr, pe rândul clasei a patra B. Mersul pe jos e sănătos, dar asta nu scrie în tabel.', rau: 'O concluzie se sprijină pe numerele din tabel. Pe coloana Bicicleta, cel mai mare număr este șase, la a patra B. Și la mașini câștigă a patra B, nu a patra A.' }, s: { obiecte: [TITLU, scoala({ tot: true })] } },

  // Extragem și sortăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un tabel cu numere mari. Grădina botanică a numărat vizitatorii din fiecare lună, din aprilie până în septembrie.', s: { obiecte: [TITLU2, gradina()] } },
  { c: 'B', poza: 'arata', t: 'Vrem doar lunile cu peste douăzeci de mii de vizitatori. Aceasta este un criteriu: o regulă după care alegem. Extragem din tabel numai numerele care respectă regula.', s: { obiecte: [TITLU2, gradina(), CRIT] } },
  { c: 'B', q: { text: 'Câte luni au avut peste 20 000 de vizitatori?', rostit: 'Câte luni au avut peste douăzeci de mii de vizitatori?', var: [3, 2, 4], corect: 3, bine: 'Corect! Iunie, iulie și august. Celelalte luni au mai puțin de douăzeci de mii.', rau: 'Căutăm numerele mai mari decât douăzeci de mii. Le găsim în iunie, în iulie și în august: sunt trei luni.' } },
  { c: 'B', poza: 'arata', t: 'Sortăm numerele extrase, descrescător. Comparăm întâi miile: douăzeci și cinci de mii, douăzeci și patru de mii, douăzeci și una de mii. Ordinea este: iulie, august, iunie.', s: { obiecte: [TITLU2, gradina({ rand: [3, 4, 5] }), CRIT, et('s1', 'iulie: 25 600', 470, 180, '#bfdbfe'), et('s2', 'august: 24 980', 470, 240, '#bfdbfe'), et('s3', 'iunie: 21 075', 470, 300, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Cu câți vizitatori au fost mai mulți în iulie decât în aprilie?', rostit: 'În iulie au fost douăzeci și cinci de mii șase sute de vizitatori, iar în aprilie, douăsprezece mii patru sute cincizeci. Cu câți mai mulți în iulie?', var: ['13 150', '13 250', '38 050'], corect: '13 150', bine: 'Bravo! Douăzeci și cinci de mii șase sute minus douăsprezece mii patru sute cincizeci fac treisprezece mii o sută cincizeci.', rau: 'Cu câți mai mulți înseamnă scădere: douăzeci și cinci de mii șase sute minus douăsprezece mii patru sute cincizeci fac treisprezece mii o sută cincizeci.' }, s: { obiecte: [TITLU2, gradina({ rand: [1, 4] }), et('ec', '25 600 − 12 450 = ?', 470, 215, '#fde68a', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Concluzia mea: vara vin cei mai mulți vizitatori, iar primăvara și toamna vin mai puțini.', s: { obiecte: [TITLU2, gradina({ rand: [3, 4, 5] })] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum analizăm un tabel.', s: { obiecte: [], card: { titlu: '⭐ Date în tabele', randuri: ['Tabelul cu două intrări: date pe rânduri și pe coloane.', 'Celula răspunde la două întrebări deodată.', 'Totalul general se verifică pe două căi.', 'Criteriul este regula după care extragem numere.', 'Concluzia spune doar ce arată datele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Găsește rândul și coloana. Totalul înseamnă adunare, cu câți mai mulți înseamnă scădere. Concluzia vine doar din numere.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Într-un tabel cu două intrări, o celulă se află la întâlnirea dintre…', 'Într-un tabel cu două intrări, unde se află o celulă?', 'un rând și o coloană', ['două rânduri', 'titlu și total'], 'Rândul merge de la stânga la dreapta, coloana de sus în jos.'),
    e('Rândul unei clase: 12, 4, 6, 5. Ce scriem în coloana Total?', 'Pe rândul unei clase scrie: doisprezece, patru, șase și cinci. Ce număr scriem în coloana Total?', 27, [26, 17], 'Adună toate numerele de pe rând.'),
    e('Criteriul: mai mari decât 50. Din 48, 63, 50, 71, câte numere extragem?', 'Criteriul: numerele mai mari decât cincizeci. Din patruzeci și opt, șaizeci și trei, cincizeci și șaptezeci și unu, câte numere extragem?', 2, [3, 4], 'Cincizeci nu este mai mare decât cincizeci.'),
    e('Sortăm descrescător: 18 300, 21 075, 12 450. Care este primul?', 'Sortăm descrescător numerele optsprezece mii trei sute, douăzeci și una de mii șaptezeci și cinci și douăsprezece mii patru sute cincizeci. Care este primul?', '21 075', ['18 300', '12 450'], 'Descrescător: de la cel mai mare. Compară întâi miile.'),
    e('Mai: 18 300 de vizitatori. Iunie: 21 075. Cu câți mai mulți în iunie?', 'În mai au fost optsprezece mii trei sute de vizitatori, în iunie douăzeci și una de mii șaptezeci și cinci. Cu câți mai mulți în iunie?', '2 775', ['39 375', '3 775'], 'Scade numărul mic din numărul mare.'),
    e('Pe jos: 32 de elevi. Cu mașina: 15. Ce concluzie e corectă?', 'Pe jos vin treizeci și doi de elevi, cu mașina cincisprezece. Ce concluzie este corectă?', 'mai mulți vin pe jos', ['mașina e mai rapidă', 'toți au mașină'], 'Concluzia se sprijină doar pe numerele din tabel.'),
  ];
}

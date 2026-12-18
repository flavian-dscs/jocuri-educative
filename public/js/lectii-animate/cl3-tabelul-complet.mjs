// Matematică, clasa a III-a (varianta Completă): Tabelul – colectăm date printr-un sondaj (cu liniuțe, grupate câte
// cinci), le organizăm într-un tabel cu titlu, capul tabelului, rânduri, coloane și celule; citim o celulă (rândul și
// coloana), adăugăm coloana Total și rândul Total, verificăm totalul general pe două căi, comparăm datele; sortarea
// (alfabetică, crescătoare, descrescătoare); capcanele (rândul față de coloană, sortarea numerelor după prima cifră,
// ordinea alfabetică după a doua literă); aplicații (celula lipsă aflată din total, ziua cu cele mai multe bilete). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabelul-complet', baza: 'cl3-tabelul', titlu: 'Tabelul: celule, totaluri și sortare', icon: '📋', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabelul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// desenează un tabel (SVG). rows: rândurile de date; cap = colorează capul tabelului; cel = [rând, coloană] colorată
// (rândurile de date numărate de la 1); col = coloană colorată; rand = rând colorat; coloana și rândul „Total” sunt îngroșate
const tabel = ({ antet, rows, cap = false, cel = null, col = -1, rand = -1, W = 130, H = 48 }) => {
  const nc = antet.length, nr = rows.length + 1, w = nc * W, h = nr * H;
  let s = `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/>`;
  if (col >= 0) s += `<rect x="${col * W}" y="${H}" width="${W}" height="${rows.length * H}" fill="#bbf7d0"/>`;
  if (rand >= 1) s += `<rect x="0" y="${rand * H}" width="${w}" height="${H}" fill="#bfdbfe"/>`;
  if (cel) s += `<rect x="${cel[1] * W}" y="${cel[0] * H}" width="${W}" height="${H}" fill="#fb923c"/>`;
  const t = (x, y, v, b) => `<text x="${x}" y="${y}" font-size="21" font-family="Arial" font-weight="${b ? 700 : 400}" text-anchor="middle" fill="#1e293b">${v}</text>`;
  antet.forEach((a, j) => (s += t(j * W + W / 2, H / 2 + 7, a, true)));
  rows.forEach((r, i) => r.forEach((v, j) => (s += t(j * W + W / 2, (i + 1) * H + H / 2 + 7, v, j === 0 || antet[j] === 'Total' || r[0] === 'Total'))));
  for (let i = 0; i <= nr; i++) s += `<line x1="0" x2="${w}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 || (i === nr - 1 && rows[rows.length - 1][0] === 'Total') ? 3 : 1.5}"/>`;
  for (let j = 0; j <= nc; j++) s += `<line y1="0" y2="${h}" x1="${j * W}" x2="${j * W}" stroke="#334155" stroke-width="1.5"/>`;
  return { img: svg(s, w, h), w, h };
};
const T = (opt, x = 312, y = 212) => { const { img, w, h } = tabel(opt); const m = Math.min(560, w); return { k: 'tabel', img, x, y, m, h: Math.round((m * h) / w) }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TITLU = et('titlu', 'Fructul preferat în clasa a III-a', 312, 30, '#bfdbfe', 22);

// sondajul: câți copii au ales fiecare fruct, în clasa A și în clasa B
const FRUCTE = [['Căpșuni', 8, 6, '🍓'], ['Banane', 5, 7, '🍌'], ['Mere', 4, 5, '🍎'], ['Struguri', 7, 3, '🍇']];
const fructe = ({ cuB = true, cuTotal = false, cuRandTotal = false, ordine = FRUCTE.map((x) => x[0]), ...rest } = {}) => {
  const antet = ['Fructul', 'Clasa A', ...(cuB ? ['Clasa B'] : []), ...(cuTotal ? ['Total'] : [])];
  const rows = ordine.map((n) => { const [, a, b] = FRUCTE.find((x) => x[0] === n); return [n, a, ...(cuB ? [b] : []), ...(cuTotal ? [a + b] : [])]; });
  if (cuRandTotal) rows.push(['Total', ...antet.slice(1).map((_, j) => rows.reduce((s, r) => s + r[j + 1], 0))]);
  return T({ antet, rows, W: cuB ? 130 : 170, ...rest });
};
const DESC = ['Căpșuni', 'Banane', 'Struguri', 'Mere'];
const ALFA = ['Banane', 'Căpșuni', 'Mere', 'Struguri'];

// liniuțele din sondaj: câte patru verticale, a cincea le taie pe orizontală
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
const SONDAJ = FRUCTE.flatMap(([n, a, , e], i) => {
  const { img, w } = liniute(a), y = 70 + i * 84;
  return [{ k: `se${i}`, e, m: 50, x: 80, y }, { k: `sn${i}`, w: n, m: 26, x: 200, y }, { k: `sl${i}`, img, m: w, h: 50, x: 300 + w / 2, y }];
});

// biletele vândute la teatrul de păpuși (duminică, celula copiilor s-a șters)
const BILETE = [['Vineri', 35, 20, 55], ['Sâmbătă', 48, 37, 85], ['Duminică', 52, 29, 81]];
const teatru = ({ sters = true, ordine = BILETE.map((x) => x[0]), ...rest } = {}) => T({
  antet: ['Ziua', 'Copii', 'Adulți', 'Total'],
  rows: ordine.map((n) => { const r = BILETE.find((x) => x[0] === n); return [r[0], sters && n === 'Duminică' ? '?' : r[1], r[2], r[3]]; }),
  ...rest,
}, 312, 200);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi facem un sondaj adevărat. Adunăm date, le punem într-un tabel, le citim, le completăm și le sortăm.' },
  { c: 'C', poza: 'gandeste', t: 'Un sondaj? Adică îi întrebăm pe colegi ce le place?' },
  { c: 'B', poza: 'arata', t: 'Exact! Am întrebat fiecare copil din clasa a treia A ce fruct preferă. Pentru fiecare răspuns am tras o liniuță. A cincea liniuță o tragem peste primele patru, ca să numărăm ușor, din cinci în cinci.', s: { obiecte: SONDAJ } },
  { c: 'B', q: { text: 'Câți copii au ales căpșuni?', var: [8, 5, 3], corect: 8, bine: 'Bravo! Un grup de cinci liniuțe și încă trei liniuțe fac opt copii.', rau: 'Grupul tăiat înseamnă cinci liniuțe. Lângă el mai sunt trei. Cinci plus trei fac opt.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Liniuțele ocupă mult loc. Le mutăm într-un tabel. Orice tabel are un titlu, care ne spune despre ce este vorba: fructul preferat în clasa a treia.', s: { obiecte: [TITLU, fructe({ cuB: false })] } },
  { c: 'B', poza: 'arata', t: 'Primul rând se numește capul tabelului. El spune ce găsim în fiecare coloană. Rândurile merg de la stânga la dreapta, iar coloanele, de sus în jos.', s: { obiecte: [TITLU, fructe({ cuB: false, cap: true })] } },
  { c: 'B', poza: 'arata', t: 'Am făcut sondajul și în clasa a treia B. Pentru noile date adăugăm o coloană. Acum tabelul are cinci rânduri și trei coloane.', s: { obiecte: [TITLU, fructe({ col: 2 })] } },
  { c: 'B', poza: 'arata', t: 'Căsuța în care se întâlnesc un rând și o coloană se numește celulă. Ca s-o găsim, mergem pe rândul fructului și pe coloana clasei. În celula de pe rândul bananelor și din coloana clasei B scrie șapte.', s: { obiecte: [TITLU, fructe({ cel: [2, 2] })] } },
  { c: 'B', q: { text: 'Câți copii din clasa A preferă strugurii?', var: [7, 3, 10], corect: 7, bine: 'Corect! Pe rândul strugurilor, în coloana clasei A, scrie șapte.', rau: 'Găsim rândul strugurilor și ne oprim în coloana clasei A. În celula lor scrie șapte. Trei este în clasa B.' }, s: { obiecte: [TITLU, fructe({ rand: 4 })] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Adăugăm coloana Total. În ea scriem câți copii au ales fiecare fruct, în ambele clase. Pentru căpșuni: opt plus șase fac paisprezece.', s: { obiecte: [TITLU, fructe({ cuTotal: true, cel: [1, 3] })], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să completez eu? Banane: cinci plus șapte fac doisprezece. Mere: patru plus cinci fac nouă. Struguri: șapte plus trei fac zece.', s: { obiecte: [TITLU, fructe({ cuTotal: true, col: 3 })] } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Putem aduna și pe coloane. Jos adăugăm rândul Total. În clasa A au răspuns opt plus cinci plus patru plus șapte, adică douăzeci și patru de copii.', s: { obiecte: [TITLU, fructe({ cuTotal: true, cuRandTotal: true, cel: [5, 1] })] } },
  { c: 'B', q: { text: 'Câți copii au răspuns în clasa B?', rostit: 'Câți copii au răspuns în clasa B? Adună coloana clasei B: șase, șapte, cinci și trei.', var: [21, 24, 19], corect: 21, bine: 'Bravo! Șase plus șapte fac treisprezece, plus cinci fac optsprezece, plus trei fac douăzeci și unu.', rau: 'Adunăm pe rând: șase plus șapte fac treisprezece, plus cinci, optsprezece, plus trei, douăzeci și unu.' }, s: { obiecte: [TITLU, fructe({ cuTotal: true, cuRandTotal: true, col: 2 })] } },
  { c: 'B', poza: 'arata', t: 'Celula din colțul din dreapta jos arată câți copii au răspuns în total: patruzeci și cinci. O aflăm în două feluri, iar rezultatul trebuie să fie același. Așa verificăm tabelul!', s: { obiecte: [TITLU, fructe({ cuTotal: true, cuRandTotal: true, cel: [5, 3] }), et('ver', '24 + 21 = 45   și   14 + 12 + 9 + 10 = 45', 312, 382, '#bbf7d0', 20)] } },
  { c: 'B', q: { text: 'Cu câți copii mai mulți au ales căpșuni decât mere?', var: [5, 23, 4], corect: 5, bine: 'Corect! Comparăm totalurile: paisprezece minus nouă fac cinci.', rau: 'Cu câți mai mulți înseamnă o scădere. Căpșuni, paisprezece, mere, nouă: paisprezece minus nouă fac cinci.' }, s: { obiecte: [TITLU, fructe({ cuTotal: true, cuRandTotal: true, col: 3 })], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum sortăm datele, adică le așezăm într-o anumită ordine. Ordinea alfabetică merge după prima literă: banane, căpșuni, mere, struguri.', s: { obiecte: [et('titlu', 'alfabetic: B, C, M, S', 312, 30, '#bfdbfe'), fructe({ cuTotal: true, ordine: ALFA, col: 0 })] } },
  { c: 'B', poza: 'arata', t: 'Putem sorta și după numere. De la cel mai mic la cel mai mare, ordinea se numește crescătoare. De la cel mai mare la cel mai mic, se numește descrescătoare.', s: { obiecte: [et('titlu', 'crescător: mic → mare · descrescător: mare → mic', 312, 30, '#bfdbfe', 20), fructe({ cuTotal: true, ordine: ALFA })] } },
  { c: 'C', poza: 'bucuros', t: 'Sortez descrescător, după total: căpșuni cu paisprezece, banane cu doisprezece, struguri cu zece și mere cu nouă. Primele sunt căpșunile!', s: { obiecte: [et('titlu', 'descrescător: 14, 12, 10, 9', 312, 30, '#bbf7d0'), fructe({ cuTotal: true, ordine: DESC, col: 3 })] } },
  { c: 'B', q: { text: 'Care fruct este al treilea în ordinea crescătoare, după total?', var: ['banane', 'struguri', 'căpșuni'], corect: 'banane', bine: 'Bravo! Crescător: mere cu nouă, struguri cu zece, banane cu doisprezece. Bananele sunt al treilea.', rau: 'Crescător înseamnă de la mic la mare: mere nouă, struguri zece, banane doisprezece, căpșuni paisprezece. Al treilea: banane.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: încurcăm rândul cu coloana. Rândul stă culcat, de la stânga la dreapta, ca un rând de bănci. Coloana stă în picioare, de sus în jos, ca o coloană de clădire.', s: { obiecte: [TITLU, fructe({ cuTotal: true, rand: 3 })], creta: [] } },
  { c: 'B', q: { text: 'Ce numere sunt pe rândul merelor?', var: ['4, 5 și 9', '6, 7, 5 și 3', '8, 6 și 14'], corect: '4, 5 și 9', bine: 'Corect! Pe rândul merelor, de la stânga la dreapta: patru în clasa A, cinci în clasa B și nouă în total.', rau: 'Șase, șapte, cinci și trei sunt pe coloana clasei B. Rândul merelor merge de la stânga la dreapta: patru, cinci și nouă.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare la sortarea numerelor. Ordonăm crescător nouă, doisprezece și zece. Unii pun nouă la sfârșit, pentru că nouă e cifra cea mai mare. Greșit! Nouă are o singură cifră, deci e mai mic decât zece.', s: { obiecte: [], creta: ['greșit: 10, 12, 9', 'corect: 9, 10, 12'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e la ordinea alfabetică. Când prima literă e aceeași, ne uităm la a doua. Ioana și Ilie încep amândoi cu litera I. În alfabet, litera L vine înaintea literei O, deci Ilie este primul.', s: { obiecte: [et('n1', 'Ilie', 200, 140, '#bbf7d0', 34), et('n2', 'Ioana', 424, 140, '#bfdbfe', 34)], creta: ['I-l-ie   I-o-ana', 'L vine înaintea lui O'], cretaY: 260 } },
  { c: 'B', q: { text: 'Alfabetic, cine este primul: Sorin, Sara sau Silvia?', var: ['Sara', 'Silvia', 'Sorin'], corect: 'Sara', bine: 'Bravo! Toți încep cu S. A doua literă decide: litera A, apoi litera I, apoi litera O. Sara, Silvia, Sorin.', rau: 'Toți încep cu litera S, deci ne uităm la a doua literă. Litera A vine prima în alfabet: Sara este prima.' }, s: { obiecte: [et('n1', 'Sorin', 140, 150, '#bfdbfe', 30), et('n2', 'Sara', 312, 150, '#bfdbfe', 30), et('n3', 'Silvia', 484, 150, '#bfdbfe', 30)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La teatrul de păpuși, casiera notează biletele vândute într-un tabel. O celulă s-a șters! Nu știm câți copii au venit duminică. Dar știm totalul zilei: optzeci și unu de spectatori.', s: { obiecte: [et('titlu', 'Bilete vândute la teatrul de păpuși', 312, 30, '#bfdbfe'), teatru({ rand: 3 })], creta: [] } },
  { c: 'B', q: { text: 'Câți copii au venit duminică?', rostit: 'Duminică au venit douăzeci și nouă de adulți, iar totalul este optzeci și unu. Câți copii au venit?', var: [52, 110, 42], corect: 52, bine: 'Bravo! Din total scădem adulții: optzeci și unu minus douăzeci și nouă fac cincizeci și doi de copii.', rau: 'Copiii și adulții fac împreună totalul. Deci copiii sunt optzeci și unu minus douăzeci și nouă, adică cincizeci și doi.' }, s: { obiecte: [et('titlu', 'Bilete vândute la teatrul de păpuși', 312, 30, '#bfdbfe'), teatru({ rand: 3 }), et('ver', '? + 29 = 81, deci ? = 81 − 29', 312, 345, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Completăm celula și facem proba: cincizeci și doi plus douăzeci și nouă fac optzeci și unu. Acum sortăm zilele descrescător, după total, ca să vedem când a fost cea mai mare aglomerație.', s: { obiecte: [et('titlu', 'descrescător după total: 85, 81, 55', 312, 30, '#bbf7d0'), teatru({ sters: false, ordine: ['Sâmbătă', 'Duminică', 'Vineri'], col: 3 })], creta: ['52 + 29 = 81'], cretaY: 360 } },
  { c: 'B', q: { text: 'În ce zi s-au vândut cele mai puține bilete?', var: ['vineri', 'duminică', 'sâmbătă'], corect: 'vineri', bine: 'Corect! În ordinea descrescătoare, ultima zi are totalul cel mai mic: vineri, cu cincizeci și cinci de bilete.', rau: 'Cele mai puține bilete sunt la totalul cel mai mic. Vineri: cincizeci și cinci, mai puțin decât optzeci și unu și optzeci și cinci.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci teatrul ar trebui să pregătească cele mai multe scaune sâmbăta! Tabelul ne ajută să luăm decizii.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte părțile tabelului și cum lucrăm cu el.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tabelul', randuri: ['Un tabel are titlu, capul tabelului, rânduri și coloane.', 'Celula: locul unde se întâlnesc un rând și o coloană.', 'Totalul: adunăm pe rând sau pe coloană, apoi verificăm.', 'Sortăm alfabetic, crescător sau descrescător.', 'La numere comparăm tot numărul, nu doar prima cifră.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rândul merge de la stânga la dreapta, coloana de sus în jos. Crescător: de la mic la mare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Căsuța unde se întâlnesc un rând și o coloană se numește…', 'Cum se numește căsuța unde se întâlnesc un rând și o coloană?', 'celulă', ['titlu', 'total'], 'Fiecare căsuță a tabelului are acest nume.'),
    b('Cum merge o coloană în tabel?', null, 'de sus în jos', ['de la stânga la dreapta', 'în cerc'], 'Gândește-te la coloanele unei clădiri.'),
    b('În sondaj: un grup de 5 liniuțe și încă 4. Câți copii?', 'În sondaj sunt un grup tăiat de cinci liniuțe și încă patru liniuțe. Câți copii au răspuns?', 9, [6, 54], 'Grupul tăiat înseamnă cinci.'),
    // mediu
    e('Ordonăm crescător: 15, 9, 12. Care număr este al doilea?', 'Ordonăm crescător numerele cincisprezece, nouă și doisprezece. Care număr este al doilea?', 12, [9, 15], 'Compară tot numărul, nu doar prima cifră.'),
    e('Clasa A: 12 copii, clasa B: 15 copii. Ce scriem în celula Total?', 'În clasa A sunt doisprezece copii, iar în clasa B, cincisprezece. Ce număr scriem în celula Total?', 27, [3, 25], 'Totalul înseamnă că aduni.'),
    e('Alfabetic, cine este primul: Daria, Dan, Denisa?', 'Ordonăm alfabetic numele Daria, Dan și Denisa. Cine este primul?', 'Dan', ['Daria', 'Denisa'], 'Când primele litere sunt la fel, uită-te la următoarea literă.'),
    // de gândire
    e('Totalul unui rând este 40. O celulă are 18. Cât e în cealaltă celulă?', 'Un rând are două celule și totalul patruzeci. Într-o celulă scrie optsprezece. Ce număr s-a șters din cealaltă celulă?', 22, [58, 28], 'Scade din total numărul cunoscut, apoi fă proba prin adunare.'),
    e('Descrescător după puncte: Ana 34, Ion 43, Eva 39. Cine e al doilea?', 'Ordonăm descrescător după puncte: Ana are treizeci și patru, Ion patruzeci și trei, Eva treizeci și nouă. Cine este al doilea?', 'Eva', ['Ana', 'Ion'], 'Descrescător: de la cel mai mare la cel mai mic.'),
  ];
}

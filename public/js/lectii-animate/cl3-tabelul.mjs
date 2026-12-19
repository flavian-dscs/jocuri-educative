// Matematică, clasa a III-a: Tabelul: capul tabelului, rând, coloană, celulă; coloana „Total”; sortarea datelor (alfabetic, crescător, descrescător). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-tabelul', titlu: 'Tabelul: celule, totaluri și sortare', icon: '📋', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-tabelul'] };
export const CAPITOLE = ['Pornim', 'Părțile tabelului', 'Totalul', 'Sortarea', 'Regula'];

// concursul de lectură: cărți citite în octombrie și în noiembrie
const ELEVI = [['Ana', 4, 3], ['Radu', 6, 2], ['Ioana', 3, 2], ['Mihai', 5, 4]];
// desenează tabelul (SVG); cuTotal = coloana Total; ordine = lista numelor, în ordinea rândurilor;
// cap = colorează capul tabelului; cel = [rând, coloană] colorată (rândurile de date de la 1)
const tabel = ({ cuTotal = false, ordine = ELEVI.map((x) => x[0]), cap = false, cel = null, col = -1 } = {}) => {
  const antet = ['Elevul', 'Octombrie', 'Noiembrie', ...(cuTotal ? ['Total'] : [])];
  const rows = ordine.map((n) => { const [, o, nv] = ELEVI.find((x) => x[0] === n); return [n, o, nv, ...(cuTotal ? [o + nv] : [])]; });
  const W = 130, H = 50, nc = antet.length;
  let s = `<rect width="${nc * W}" height="${(rows.length + 1) * H}" fill="#fff"/>`;
  s += `<rect width="${nc * W}" height="${H}" fill="${cap ? '#fde68a' : '#e0f2fe'}"/>`;
  if (col >= 0) s += `<rect x="${col * W}" y="${H}" width="${W}" height="${rows.length * H}" fill="#bbf7d0"/>`;
  if (cel) s += `<rect x="${cel[1] * W}" y="${cel[0] * H}" width="${W}" height="${H}" fill="#fb923c"/>`;
  const t = (x, y, v, b) => `<text x="${x}" y="${y}" font-size="22" font-family="Arial" font-weight="${b ? 700 : 400}" text-anchor="middle" fill="#1e293b">${v}</text>`;
  antet.forEach((a, j) => (s += t(j * W + W / 2, 33, a, true)));
  rows.forEach((r, i) => r.forEach((v, j) => (s += t(j * W + W / 2, (i + 1) * H + 33, v, j === 0 || j === 3))));
  for (let i = 0; i <= rows.length + 1; i++) s += `<line x1="0" x2="${nc * W}" y1="${i * H}" y2="${i * H}" stroke="#334155" stroke-width="${i === 1 ? 3 : 1.5}"/>`;
  for (let j = 0; j <= nc; j++) s += `<line y1="0" y2="${(rows.length + 1) * H}" x1="${j * W}" x2="${j * W}" stroke="#334155" stroke-width="1.5"/>`;
  return { img: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${nc * W} ${(rows.length + 1) * H}">${s}</svg>`)}`, w: nc * W, h: (rows.length + 1) * H };
};
const T = (opt, x = 312, y = 182) => { const { img, w, h } = tabel(opt); const m = Math.min(560, w); return { k: 'tabel', img, x, y, m, h: Math.round((m * h) / w) }; };
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALFA = ['Ana', 'Ioana', 'Mihai', 'Radu'];
const DESC = ['Mihai', 'Radu', 'Ana', 'Ioana'];
const CRESC = [...DESC].reverse();

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi devenim organizatori de date: citim un tabel, îi numim părțile, îl completăm și îl ordonăm.' },
  { c: 'C', poza: 'gandeste', t: 'Tabelele le știu: au rânduri și coloane! Ce mai e de învățat?' },
  { cap: 1, c: 'B', poza: 'bucuros', t: 'Mai sunt câteva secrete! Uite tabelul concursului de lectură. Arată câte cărți a citit fiecare copil în octombrie și în noiembrie.', s: { obiecte: [T({})] } },
  { c: 'B', poza: 'arata', t: 'Primul rând se numește capul tabelului. El ne spune ce scrie în fiecare coloană: numele elevului, luna octombrie și luna noiembrie.', s: { obiecte: [T({ cap: true }), et('e1', 'capul tabelului', 312, 30)] } },
  { c: 'B', poza: 'arata', t: 'Fiecare căsuță se numește celulă. O celulă se află acolo unde se întâlnesc un rând și o coloană. Celula de pe rândul lui Radu și din coloana lui noiembrie arată doi: Radu a citit două cărți în noiembrie.', s: { obiecte: [T({ cel: [2, 2] }), et('e1', 'celula: Radu, noiembrie', 312, 30, '#fed7aa')] } },
  { c: 'B', q: { text: 'Câte cărți a citit Mihai în octombrie?', var: [5, 4, 9], corect: 5, bine: 'Bravo! Pe rândul lui Mihai, în coloana lui octombrie, scrie cinci.', rau: 'Găsim rândul lui Mihai și coborâm pe coloana lui octombrie: în celula lor scrie cinci.' }, s: { obiecte: [T({})] } },
  { c: 'B', q: { text: 'Cine a citit 3 cărți în octombrie?', rostit: 'Cine a citit trei cărți în octombrie?', var: ['Ioana', 'Ana', 'Radu'], corect: 'Ioana', bine: 'Corect! În coloana lui octombrie, trei apare pe rândul Ioanei. Ana a citit trei cărți, dar în noiembrie.', rau: 'Coborâm pe coloana lui octombrie până găsim trei: este pe rândul Ioanei.' }, s: { obiecte: [T({ col: 1 })] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Adăugăm o coloană nouă: totalul. În ea scriem câte cărți a citit fiecare în cele două luni, împreună. Ana: patru plus trei fac șapte.', s: { obiecte: [T({ cuTotal: true, cel: [1, 3] })], creta: ['4 + 3 = 7'], cretaY: 335 } },
  { c: 'B', q: { text: 'Câte cărți a citit Radu în total?', rostit: 'Radu a citit șase cărți în octombrie și două în noiembrie. Câte cărți a citit în total?', var: [8, 4, 62], corect: 8, bine: 'Bravo! Șase plus doi fac opt cărți.', rau: 'Adunăm cele două luni: șase plus doi fac opt.' }, s: { obiecte: [T({ cuTotal: true, cel: [2, 3] })], creta: ['6 + 2 = ?'] } },
  { c: 'C', poza: 'bucuros', t: 'Coloana Total e ca un rezumat: dintr-o privire văd câte cărți a citit fiecare!', s: { obiecte: [T({ cuTotal: true, col: 3 })], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Să sortăm datele înseamnă să le așezăm într-o anumită ordine. Putem ordona elevii alfabetic, după prima literă a numelui: Ana, Ioana, Mihai, Radu.', s: { obiecte: [T({ cuTotal: true, ordine: ALFA }), et('e1', 'alfabetic: A, I, M, R', 312, 30, '#bfdbfe')] } },
  { c: 'B', poza: 'arata', t: 'Sau putem ordona după total, de la cel mai mare la cel mai mic. Aceasta este ordinea descrescătoare. Așa aflăm imediat cine a câștigat concursul.', s: { obiecte: [T({ cuTotal: true, ordine: DESC, col: 3 }), et('e1', 'descrescător: 9, 8, 7, 5', 312, 30, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Cine a câștigat concursul de lectură?', var: ['Mihai', 'Radu', 'Ana'], corect: 'Mihai', bine: 'Corect! Mihai e primul în ordinea descrescătoare: nouă cărți.', rau: 'În ordinea descrescătoare, primul este cel cu totalul cel mai mare: Mihai, cu nouă cărți.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă le așez de la cel mai mic la cel mai mare?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci ordinea este crescătoare: Ioana cu cinci, Ana cu șapte, Radu cu opt și Mihai cu nouă.', s: { obiecte: [T({ cuTotal: true, ordine: CRESC, col: 3 }), et('e1', 'crescător: 5, 7, 8, 9', 312, 30, '#fde68a')] } },
  { c: 'B', q: { text: 'Cine este al doilea în ordinea crescătoare?', var: ['Ana', 'Ioana', 'Radu'], corect: 'Ana', bine: 'Bravo! Întâi Ioana cu cinci, apoi Ana cu șapte.', rau: 'Crescător înseamnă de la mic la mare: Ioana cu cinci, apoi Ana cu șapte. Ana este a doua.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte părțile tabelului și cum îl sortăm.', s: { obiecte: [], card: { titlu: '⭐ Tabelul', randuri: ['Capul tabelului spune ce conține fiecare coloană.', 'Celula: locul unde se întâlnesc un rând și o coloană.', 'Sortăm alfabetic, crescător sau descrescător.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Celula: unde se întâlnesc rândul și coloana. Crescător: de la mic la mare. Descrescător: de la mare la mic.' });
  return [
    e('Căsuța unui tabel se numește…', 'Cum se numește căsuța unui tabel?', 'celulă', ['coloană', 'rând']),
    e('Primul rând, cu titlurile coloanelor, se numește…', 'Cum se numește primul rând al tabelului, cu titlurile coloanelor?', 'capul tabelului', ['totalul', 'ultimul rând']),
    e('Ordonăm crescător: 7, 3, 9. Care număr este primul?', 'Ordonăm crescător numerele șapte, trei și nouă. Care număr este primul?', 3, [7, 9]),
    e('Ordinea de la mare la mic se numește…', 'Cum se numește ordinea de la mare la mic?', 'descrescătoare', ['crescătoare', 'alfabetică']),
    e('Alfabetic, cine este primul: Radu, Elena, Matei?', 'Ordonăm alfabetic numele Radu, Elena și Matei. Cine este primul?', 'Elena', ['Matei', 'Radu']),
    e('Ioana: 3 cărți în octombrie, 2 în noiembrie. Câte în total?', 'Ioana a citit trei cărți în octombrie și două în noiembrie. Câte cărți a citit în total?', 5, [6, 1]),
  ];
}

// Matematică, clasa a IV-a (varianta Integrală): lecția întreagă despre axa de simetrie – ce știm deja (figura simetrică,
// axa, punctele simetrice, punctele de pe axă); găsim axa prin pliere (căsuța cu trei linii de probă, rombul, paralelogramul);
// găsim axa prin desen (punct cu punct, axa la mijlocul dintre un punct și perechea lui, pe rețeaua numerotată; segmentul
// dintre perechi e perpendicular pe axă); numărul axelor (triunghiuri, dreptunghi, pătrat, cerc, hexagon regulat, litere,
// cifrele ceasului digital); completăm desenul după o axă verticală, după una orizontală și după două axe; capcane (axa la
// mijlocul figurii, nu al foii; diagonala dreptunghiului nu e axă; conturul simetric nu ajunge); decupaje din hârtie îndoită.
// Programa: axa de simetrie; stabilirea axelor (pliere, desen); completarea desenului unei figuri după o axă de simetrie.
// Variantele De bază și Completă: cl4-axa-simetrie(-complet). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-axa-simetrie-integral', baza: 'cl4-axa-simetrie', titlu: 'Axa de simetrie: găsim axa și completăm desenul', icon: '🦋', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-axa-simetrie'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Găsim axa prin pliere', 'Găsim axa prin desen', 'Câte axe?', 'Completăm desenul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

// Desenele: clasa „f” = figura, „ax” = axa de simetrie (roz, punctată), „cand” = o linie de probă, „g” = rețeaua.
// <desc> spune câte axe are figura (axe:N, axe:inf) sau că desenul e doar o parte (jumatate).
const svg = (corp, w, h, desc = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${desc ? `<desc>${desc}</desc>` : ''}${corp}</svg>`)}`;
const R = (n) => Math.round(n * 100) / 100;
const pts = (p) => p.map(([x, y]) => `${R(x)},${R(y)}`).join(' ');
const axa = (x1, y1, x2, y2) => `<line class="ax" x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="#f472b6" stroke-width="3" stroke-dasharray="7 5"/>`;
// axa care trece prin punctele p și q, prelungită puțin de ambele părți
const axaPrin = ([x1, y1], [x2, y2], ext = 0.12) => axa(x1 - (x2 - x1) * ext, y1 - (y2 - y1) * ext, x2 + (x2 - x1) * ext, y2 + (y2 - y1) * ext);
const poli = (p, f) => `<polygon class="f" points="${pts(p)}" fill="${f}" fill-opacity=".55" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
const txt = (x, y, s, c = '#fde68a', m = 14) => `<text x="${R(x)}" y="${R(y)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const mij = ([a, b], [c, d]) => [(a + c) / 2, (b + d) / 2];
const probaLinie = (x1, y1, x2, y2) => `<line class="cand" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#93c5fd" stroke-width="3" stroke-dasharray="6 5"/>`;

// figurile geometrice, în pătratul 100 × 100, cu axele lor
const H3 = 84 * Math.sqrt(3) / 2;
const TE = [[8, 90], [92, 90], [50, 90 - H3]];
const HEX = [0, 60, 120, 180, 240, 300].map((g) => [50 + 44 * Math.cos((g * Math.PI) / 180), 50 + 44 * Math.sin((g * Math.PI) / 180)]);
const FIG = {
  dreptunghi: [poli([[8, 25], [92, 25], [92, 75], [8, 75]], '#22c55e'), axa(50, 12, 50, 88) + axa(0, 50, 100, 50), 2],
  patrat: [poli([[15, 15], [85, 15], [85, 85], [15, 85]], '#a855f7'), axa(50, 3, 50, 97) + axa(3, 50, 97, 50) + axa(6, 6, 94, 94) + axa(94, 6, 6, 94), 4],
  romb: [poli([[50, 4], [80, 50], [50, 96], [20, 50]], '#f59e0b'), axa(50, 0, 50, 100) + axa(10, 50, 90, 50), 2],
  paralelogram: [poli([[6, 75], [30, 25], [94, 25], [70, 75]], '#ef4444'), probaLinie(50, 8, 50, 92) + probaLinie(0, 50, 100, 50) + probaLinie(2, 80, 98, 20), 0],
  oarecare: [poli([[8, 85], [92, 85], [30, 20]], '#3b82f6'), '', 0],
  isoscel: [poli([[50, 8], [78, 90], [22, 90]], '#22c55e'), axa(50, 0, 50, 98), 1],
  echilateral: [poli(TE, '#a855f7'), axaPrin(TE[2], mij(TE[0], TE[1])) + axaPrin(TE[0], mij(TE[1], TE[2])) + axaPrin(TE[1], mij(TE[0], TE[2])), 3],
  cerc: [`<circle class="f" cx="50" cy="50" r="40" fill="#ef4444" fill-opacity=".55" stroke="#fff" stroke-width="3"/>`, axa(50, 2, 50, 98) + axa(2, 50, 98, 50) + axa(16, 16, 84, 84) + axa(84, 16, 16, 84), 'inf'],
  hexagon: [poli(HEX, '#14b8a6'), [0, 1, 2].map((i) => axaPrin(HEX[i], HEX[i + 3], 0.04) + axaPrin(mij(HEX[i], HEX[i + 1]), mij(HEX[i + 3], HEX[(i + 4) % 6]), 0.1)).join(''), 6],
};
const FIGURA = (nume, cuAxe = true) => { const [f, a, n] = FIG[nume]; return svg(f + (cuAxe ? a : ''), 100, 100, `axe:${n}`); };

// rețeaua de pătrățele (latura 30); punctele se dau în pătrățele: [coloana, rândul]
const L = 30;
const retea = (col, rnd) => {
  let s = '';
  for (let i = 0; i <= col; i++) s += `<line class="g" x1="${i * L}" y1="0" x2="${i * L}" y2="${rnd * L}" stroke="#e2e8f0" stroke-opacity=".45" stroke-width="1.5"/>`;
  for (let j = 0; j <= rnd; j++) s += `<line class="g" x1="0" y1="${j * L}" x2="${col * L}" y2="${j * L}" stroke="#e2e8f0" stroke-opacity=".45" stroke-width="1.5"/>`;
  return s;
};
// rețeaua cu liniile verticale numerotate (0, 1, 2, …), scrise deasupra
const numerotata = (corp, col, rnd, desc) => svg(`<g transform="translate(12,28)">${retea(col, rnd)}${Array.from({ length: col + 1 }, (_, i) => txt(i * L, -10, i, '#cbd5e1', 14)).join('')}${corp}</g>`, col * L + 24, rnd * L + 36, desc);
const px = (p) => p.map(([x, y]) => [x * L, y * L]);
const punct = ([x, y], nume = '', dx = 0, dy = -10, c = '#fde68a') => `<circle class="f" cx="${x * L}" cy="${y * L}" r="6" fill="${c}"/>${nume ? txt(x * L + dx, y * L + dy, nume, c, 15) : ''}`;
const jum = (p, c = '#fde68a') => `<polyline class="f" points="${pts(px(p))}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
const cand = (x1, y1, x2, y2, et, ex, ey) => `<line class="cand" x1="${x1 * L}" y1="${y1 * L}" x2="${x2 * L}" y2="${y2 * L}" stroke="#93c5fd" stroke-width="3" stroke-dasharray="7 5"/>${txt(ex * L, ey * L, et, '#93c5fd', 16)}`;
const lega = ([x1, y1], [x2, y2]) => `<line x1="${x1 * L}" y1="${y1 * L}" x2="${x2 * L}" y2="${y2 * L}" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 4"/>`;

// A și A′ pe rețea (axa pe linia 5): punctele simetrice
const PERECHE = svg(retea(10, 6) + punct([2, 3], 'A') + punct([8, 3], 'A′') + lega([2, 3], [8, 3]) + txt(105, 82, '3') + txt(195, 82, '3') + axa(150, 0, 150, 180), 300, 180);
// A pe linia 2, A′ pe linia 8: axa la mijloc, pe linia 5
const MIJLOC = numerotata(punct([2, 3], 'A') + punct([8, 3], 'A′') + lega([2, 3], [8, 3]) + axa(150, 0, 150, 180), 10, 6, '');
// ornamentul: jumătatea din stânga (A … G), axa pe linia 5
const OJ = [[5, 1], [4, 2], [2, 2], [3, 4], [1, 6], [4, 7], [5, 8]];
const ON = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const OO = OJ.slice(1, -1).map(([x, y]) => [10 - x, y]);
const ORNAMENT = (etapa) => {
  let s = axa(150, 0, 150, 270);
  if (etapa < 2) {
    s += jum(OJ) + OJ.map((p, i) => punct(p, ON[i], i === 0 || i === 6 ? 14 : -14, i === 0 ? 0 : i === 6 ? 18 : 5)).join('');
    if (etapa === 1) s += punct(OO[0], 'B′', 16, 5, '#86efac') + lega(OJ[1], OO[0]);
  } else s += poli(px([...OJ, ...OO.slice().reverse()]), '#ef4444');
  return numerotata(s, 10, 9, etapa < 2 ? 'jumatate' : 'axe:1');
};
// desenul cu două axe: un sfert, jumătatea de sus, apoi tot (pătrățele: [coloana, rândul])
const SFERT = [[3, 0], [2, 1], [3, 1], [1, 2], [0, 3], [3, 3]];
const DOUA = (etapa) => {
  let c = SFERT;
  if (etapa >= 2) c = [...c, ...c.map(([x, y]) => [7 - x, y])];
  if (etapa >= 3) c = [...c, ...c.map(([x, y]) => [x, 7 - y])];
  const s = c.map(([x, y]) => `<rect class="f" x="${x * L}" y="${y * L}" width="${L}" height="${L}" fill="#38bdf8"/>`).join('');
  return svg(s + retea(8, 8) + axa(120, 0, 120, 240) + axa(0, 120, 240, 120), 240, 240, etapa < 3 ? 'jumatate' : 'axe:2');
};
// căsuța așezată spre stânga: axa ei e pe linia 3, nu pe linia 5 (mijlocul rețelei)
const CASA_STANGA = svg(retea(10, 7) + poli(px([[1, 6], [1, 3], [3, 1], [5, 3], [5, 6]]), '#f59e0b') + poli(px([[2.5, 6], [2.5, 4.5], [3.5, 4.5], [3.5, 6]]), '#78350f')
  + axa(90, 0, 90, 210) + cand(5, 0, 5, 7, 'mijlocul foii', 7.3, 0.6), 300, 210, 'axe:1');
// căsuța cu ușa mutată: conturul e simetric, desenul întreg nu
const CASA_USA = svg(retea(10, 7) + poli(px([[3, 6], [3, 3], [5, 1], [7, 3], [7, 6]]), '#f59e0b') + poli(px([[3.5, 6], [3.5, 4.5], [4.5, 4.5], [4.5, 6]]), '#78350f')
  + cand(5, 0, 5, 7, 'b', 5.4, 0.6), 300, 210, 'axe:0');
// cifrele ceasului digital, din bețișoare (50 × 80); segmentele: a sus, b dreapta sus, c dreapta jos, d jos, e stânga jos, f stânga sus, g mijloc
const SEG = { a: [13, 8, 37, 8], b: [40, 11, 40, 37], c: [40, 43, 40, 69], d: [13, 72, 37, 72], e: [10, 43, 10, 69], f: [10, 11, 10, 37], g: [13, 40, 37, 40] };
const CIFRE = { 0: ['abcdef', 'vo', 2], 3: ['abcdg', 'o', 1], 8: ['abcdefg', 'vo', 2], 5: ['afgcd', '', 0] };
const CIFRA = (d) => {
  const [seg, ax, n] = CIFRE[d];
  const s = [...seg].map((k) => { const [x1, y1, x2, y2] = SEG[k]; return `<line class="f" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde68a" stroke-width="7" stroke-linecap="round"/>`; }).join('');
  return svg(s + (ax.includes('v') ? axa(25, 0, 25, 80) : '') + (ax.includes('o') ? axa(0, 40, 50, 40) : ''), 50, 80, `axe:${n}`);
};
// șervețelul îndoit de două ori, cu o gaură în fiecare sfert
const SERVET = svg(poli([[6, 6], [94, 6], [94, 94], [6, 94]], '#fef3c7') + [[28, 34], [72, 34], [28, 66], [72, 66]].map(([x, y]) => `<circle class="f" cx="${x}" cy="${y}" r="7" fill="#1f2937"/>`).join('') + axa(50, 0, 50, 100) + axa(0, 50, 100, 50), 100, 100, 'axe:2');

const fig = (k, img, x, y, m, h) => ({ k, img, x, y, m, h: h || m });
const et = (k, w, x, y, bg = '#bfdbfe', m = 20) => ({ k, w, box: true, bg, m, x, y });

// din varianta De bază: literele, perechile de puncte, căsuța, racheta și săgeata
// literele de tipar, desenate din linii (în pătratul 100 × 100)
const LIT = {
  M: [[[18, 90], [18, 10], [50, 58], [82, 10], [82, 90]]], K: [[[28, 10], [28, 90]], [[74, 10], [28, 50], [74, 90]]],
  H: [[[25, 10], [25, 90]], [[75, 10], [75, 90]], [[25, 50], [75, 50]]], Z: [[[22, 10], [78, 10], [22, 90], [78, 90]]],
  X: [[[22, 10], [78, 90]], [[78, 10], [22, 90]]], Y: [[[20, 10], [50, 50], [80, 10]], [[50, 50], [50, 90]]],
};
const LAXE = { M: ['v', 1], K: ['o', 1], H: ['vo', 2], Z: ['', 0], X: ['vo', 2], Y: ['v', 1] };
const LITERA = (l, cuAxe = true) => {
  const [a, n] = LAXE[l];
  const corp = LIT[l].map((p) => `<polyline class="f" points="${pts(p)}" fill="none" stroke="#fde68a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return svg(corp + (cuAxe && a.includes('v') ? axa(50, 0, 50, 100) : '') + (cuAxe && a.includes('o') ? axa(0, 50, 100, 50) : ''), 100, 100, `axe:${n}`);
};

// perechile de puncte: A și A′, B și B′ (axa pe linia 5)
const PERECHI = svg(retea(10, 6) + punct([2, 2], 'A') + punct([8, 2], 'A′') + punct([4, 4], 'B') + punct([6, 4], 'B′') + lega([2, 2], [8, 2]) + lega([4, 4], [6, 4]) + txt(105, 52, '3') + txt(195, 52, '3') + txt(135, 112, '1') + txt(165, 112, '1') + axa(150, 0, 150, 180), 300, 180, 'axe:1');
// căsuța: cu liniile de probă a, b, c sau cu axa ei
const CASA_V = [[3, 6], [3, 3], [5, 1], [7, 3], [7, 6]];
const USA = [[4.5, 6], [4.5, 4.5], [5.5, 4.5], [5.5, 6]];
const CASA = (mod) => svg(retea(10, 7) + poli(px(CASA_V), '#f59e0b') + poli(px(USA), '#78350f')
  + (mod === 'cand' ? cand(4, 0, 4, 7, 'a', 3.6, 0.6) + cand(5, 0, 5, 7, 'b', 5.4, 0.6) + cand(0, 4, 10, 4, 'c', 0.4, 3.7)
    : axa(150, 0, 150, 210) + punct([3, 6], '', 0, 0, '#fde68a') + punct([7, 6], '', 0, 0, '#fde68a') + punct([5, 1], '', 0, 0, '#fde68a') + txt(105, 198, '2') + txt(195, 198, '2')), 300, 210, mod === 'cand' ? '' : 'axe:1');
// racheta: jumătatea din stânga (A … F), perechile, apoi racheta întreagă (axa pe linia 5)
const RJ = [[5, 1], [4, 2], [4, 5], [2, 7], [4, 6], [5, 7]];
const RN = ['A', 'B', 'C', 'D', 'E', 'F'];
const RO = RJ.slice(1, -1).map(([x, y]) => [10 - x, y]);
const RACHETA = (etapa) => {
  let s = retea(10, 8) + axa(150, 0, 150, 240);
  if (etapa < 2) {
    s += jum(RJ) + RJ.map((p, i) => punct(p, RN[i], i === 0 || i === 5 ? 0 : -14, i === 5 ? 20 : i === 0 ? -10 : 5)).join('');
    if (etapa === 1) s += RO.map((p, i) => punct(p, RN[i + 1] + '′', 16, 5, '#86efac')).join('') + lega([2, 7], [8, 7]);
  } else s += poli(px([...RJ, ...RO.slice().reverse()]), '#3b82f6');
  return svg(s, 300, 240, etapa < 2 ? 'jumatate' : 'axe:1');
};
// săgeata: axa orizontală pe linia 3
const SJ = [[1, 3], [1, 2], [5, 2], [5, 1], [8, 3]];
const SAGEATA = (tot) => svg(retea(10, 6) + axa(0, 90, 300, 90) + (tot ? poli(px([[1, 2], [5, 2], [5, 1], [8, 3], [5, 5], [5, 4], [1, 4]]), '#22c55e') : jum(SJ)), 300, 180, tot ? 'axe:1' : 'jumatate');


// dreptunghiul cu o diagonală de probă (diagonala nu este axă de simetrie)
const DR_DIAG = svg(poli([[8, 25], [92, 25], [92, 75], [8, 75]], '#22c55e') + probaLinie(8, 75, 92, 25), 100, 100, 'axe:2');

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm toată lecția despre axa de simetrie: cum o găsim prin pliere și prin desen, câte axe au figurile și cum completăm un desen după o axă.', s: { obiecte: [{ k: 'flut', e: '🦋', m: 130, x: 312, y: 165 }] } },
  { c: 'C', poza: 'gandeste', t: 'Din clasa a treia știu să îndoi o figură ca să văd dacă jumătățile se potrivesc. Ce mai e de aflat?' },
  { c: 'B', poza: 'bucuros', t: 'Destul de multe! Întâi, să ne amintim ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'O figură este simetrică dacă o putem îndoi pe o linie astfel încât cele două jumătăți să se suprapună exact. Linia aceea se numește axă de simetrie. Fluturele, frunza și multe litere sunt simetrice.', s: { obiecte: [{ k: 'flut', e: '🦋', m: 110, x: 200, y: 160 }, { k: 'fr', e: '🍁', m: 110, x: 424, y: 160 }, et('e1', 'jumătățile se suprapun exact', 312, 300, '#fbcfe8')] } },
  { c: 'B', poza: 'arata', t: 'Fiecare punct al figurii are o pereche de partea cealaltă a axei, pe același rând și la aceeași distanță de ea. Punctul A este la trei pătrățele de axă, deci și A prim. B este la un pătrățel, deci și B prim. Le numim puncte simetrice.', s: { obiecte: [fig('ret', PERECHI, 312, 170, 400, 240), et('e1', 'puncte simetrice', 312, 320, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Cum sunt așezate două puncte simetrice față de o axă?', var: ['la aceeași distanță de axă', 'unul lângă altul', 'amândouă pe axă'], corect: 'la aceeași distanță de axă', bine: 'Corect! Ele stau de o parte și de alta a axei, pe aceeași linie, la aceeași distanță. Ca tine și imaginea ta din oglindă.', rau: 'Punctele simetrice stau de o parte și de alta a axei, pe aceeași linie, la aceeași distanță de ea.' } },
  { c: 'B', q: { text: 'Un punct stă chiar pe axă. Unde este perechea lui?', var: ['rămâne pe loc', 'la un pătrățel de axă', 'nu are pereche'], corect: 'rămâne pe loc', bine: 'Bravo! Distanța lui până la axă este zero, deci perechea lui este chiar el.', rau: 'Un punct de pe axă nu se mută la îndoire. El este propria lui pereche: rămâne pe loc.' } },

  // Găsim axa prin pliere
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe căsuța de pe rețea am tras trei linii: a, b și c. Doar una dintre ele este axă de simetrie. O căutăm prin pliere: îndoim figura în gând pe fiecare linie.', s: { obiecte: [fig('ret', CASA('cand'), 312, 175, 360, 252)] } },
  { c: 'B', q: { text: 'Care linie este axa de simetrie a căsuței?', var: ['linia b', 'linia a', 'linia c'], corect: 'linia b', bine: 'Bravo! Linia b trece prin vârful acoperișului și prin mijlocul ușii. Îndoită pe ea, căsuța se suprapune exact.', rau: 'Pe linia a, partea din dreapta e mai mare. Pe linia c, acoperișul ar cădea peste pereți. Doar linia b, prin vârful acoperișului, este axă.' } },
  { c: 'B', poza: 'arata', t: 'Acum decupăm un romb și îl îndoim pe linia dintre două colțuri opuse: jumătățile se suprapun. Îl îndoim și pe cealaltă linie dintre colțuri: din nou se suprapun. Rombul are două axe, pe diagonale.', s: { obiecte: [fig('f1', FIGURA('romb'), 312, 160, 230), et('e1', 'romb: 2 axe, pe diagonale', 312, 310, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Încercăm la fel cu paralelogramul. Pe diagonală, pe verticală sau pe orizontală, colțurile nu cad unele peste altele. Paralelogramul nu are nicio axă de simetrie, deși laturile lui opuse sunt egale.', s: { obiecte: [fig('f1', FIGURA('paralelogram'), 312, 160, 230), et('e1', 'paralelogram: nicio axă', 312, 310, '#fecdd3')] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are paralelogramul?', var: [0, 1, 2], corect: 0, bine: 'Corect! Paralelogramul nu are nicio axă de simetrie. Nicio îndoire nu suprapune jumătățile.', rau: 'Pare simetric, dar nu este. Oricum l-am îndoi, colțurile ascuțite cad peste cele late. Paralelogramul nu are nicio axă.' } },

  // Găsim axa prin desen
  { cap: 3, c: 'B', poza: 'arata', t: 'Verificăm și prin desen, punct cu punct. Vârful acoperișului stă chiar pe axă, deci rămâne pe loc. Colțul din stânga jos e la două pătrățele de axă, iar colțul din dreapta jos, tot la două.', s: { obiecte: [fig('ret', CASA('axa'), 312, 175, 360, 252)] } },
  { c: 'B', poza: 'arata', t: 'Așa găsim axa și când știm doar un punct și perechea lui. Numerotăm liniile rețelei. A este pe linia doi, iar A prim pe linia opt. Axa trece exact la mijloc, pe linia cinci: câte trei pătrățele de fiecare parte.', s: { obiecte: [fig('ret', MIJLOC, 312, 170, 405, 252)] } },
  { c: 'B', q: { text: 'A e pe linia 3, iar A′ pe linia 9. Pe ce linie trece axa?', rostit: 'Punctul A este pe linia trei, iar A prim pe linia nouă. Pe ce linie trece axa?', var: [6, 5, 12], corect: 6, bine: 'Corect! Între linia trei și linia nouă sunt șase pătrățele. Jumătate din ele, trei, ne duc de la linia trei la linia șase.', rau: 'Axa stă la mijloc. Între linia trei și linia nouă sunt șase pătrățele, iar jumătate înseamnă trei. Trei plus trei egal șase.' } },
  { c: 'C', poza: 'gandeste', t: 'Linia dintre A și A prim stă culcată, iar axa stă în picioare. Sunt perpendiculare?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Segmentul care unește un punct cu perechea lui este mereu perpendicular pe axă, iar axa îl taie exact la mijloc.', s: { obiecte: [fig('ret', MIJLOC, 312, 170, 405, 252)] } },

  // Câte axe?
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum numărăm axele. Triunghiul cu toate laturile diferite nu are nicio axă. Triunghiul isoscel, cu două laturi egale, are una. Triunghiul echilateral, cu toate laturile egale, are trei.', s: { obiecte: [fig('f1', FIGURA('oarecare'), 130, 150, 160), fig('f2', FIGURA('isoscel'), 312, 150, 160), fig('f3', FIGURA('echilateral'), 494, 150, 160), et('e1', 'laturi diferite: 0', 130, 280, '#fecdd3'), et('e2', 'isoscel: 1 axă', 312, 280, '#bbf7d0'), et('e3', 'echilateral: 3 axe', 494, 280, '#e9d5ff')] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are două axe, prin mijloacele laturilor. Pătratul are patru: două prin mijloacele laturilor și două pe diagonale. Cercul are nenumărate: orice dreaptă care trece prin centrul lui.', s: { obiecte: [fig('f1', FIGURA('dreptunghi'), 130, 150, 160), fig('f2', FIGURA('patrat'), 312, 150, 160), fig('f3', FIGURA('cerc'), 494, 150, 160), et('e1', 'dreptunghi: 2 axe', 130, 280, '#bbf7d0'), et('e2', 'pătrat: 4 axe', 312, 280, '#e9d5ff'), et('e3', 'cerc: nenumărate', 494, 280, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'Cu cât o figură are mai multe laturi egale și colțuri egale, cu atât are mai multe axe. Hexagonul regulat are șase laturi egale și șase axe: trei prin colțuri opuse și trei prin mijloacele laturilor opuse.', s: { obiecte: [fig('f1', FIGURA('hexagon'), 312, 155, 230), et('e1', 'hexagon regulat: 6 axe', 312, 305, '#99f6e4')] } },
  { c: 'B', q: { text: 'Care figură are exact două axe de simetrie?', var: ['rombul', 'pătratul', 'paralelogramul'], corect: 'rombul', bine: 'Bravo! Rombul are două axe: cele două diagonale. Pătratul are patru, iar paralelogramul niciuna.', rau: 'Pătratul are patru axe, iar paralelogramul niciuna. Rombul are exact două: diagonalele lui.' }, s: { obiecte: [fig('f1', FIGURA('romb', false), 130, 160, 160), fig('f2', FIGURA('patrat', false), 312, 160, 160), fig('f3', FIGURA('paralelogram', false), 494, 160, 160)] } },
  { c: 'B', q: { text: 'Care figură are cele mai multe axe de simetrie?', var: ['hexagonul regulat', 'pătratul', 'triunghiul echilateral'], corect: 'hexagonul regulat', bine: 'Corect! Hexagonul regulat are șase axe, pătratul patru, iar triunghiul echilateral trei.', rau: 'Triunghiul echilateral are trei axe, pătratul patru, iar hexagonul regulat șase. El are cele mai multe.' }, s: { obiecte: [fig('f1', FIGURA('hexagon', false), 130, 160, 160), fig('f2', FIGURA('patrat', false), 312, 160, 160), fig('f3', FIGURA('echilateral', false), 494, 160, 160)] } },
  { c: 'B', poza: 'arata', t: 'Literele de tipar sunt și ele figuri. Litera M are o axă verticală, iar K are una orizontală. Litera H are două axe, iar Z nu are niciuna, deși pare ordonată.', s: { obiecte: [fig('f1', LITERA('M'), 90, 160, 120), fig('f2', LITERA('K'), 237, 160, 120), fig('f3', LITERA('H'), 384, 160, 120), fig('f4', LITERA('Z'), 531, 160, 120), et('e1', '1 axă', 90, 270, '#bbf7d0'), et('e2', '1 axă', 237, 270, '#bbf7d0'), et('e3', '2 axe', 384, 270, '#bfdbfe'), et('e4', 'nicio axă', 531, 270, '#fecdd3')] } },
  { c: 'B', q: { text: 'Care literă are două axe de simetrie?', var: ['X', 'Y', 'K'], corect: 'X', bine: 'Bravo! Litera X se potrivește și dacă o îndoim în picioare, și dacă o îndoim culcat.', rau: 'Litera Y are doar axa verticală, iar K doar pe cea orizontală. Litera X le are pe amândouă.' }, s: { obiecte: [fig('f1', LITERA('X', false), 130, 160, 150), fig('f2', LITERA('Y', false), 312, 160, 150), fig('f3', LITERA('K', false), 494, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Și cifrele ceasului digital, făcute din bețișoare. Cifrele zero, trei și opt au o axă orizontală, iar zero și opt au și una verticală. Cifra cinci nu are niciuna.', s: { obiecte: [fig('f1', CIFRA(0), 90, 160, 100, 160), fig('f2', CIFRA(3), 237, 160, 100, 160), fig('f3', CIFRA(8), 384, 160, 100, 160), fig('f4', CIFRA(5), 531, 160, 100, 160), et('e1', '2 axe', 90, 290, '#bfdbfe'), et('e2', '1 axă', 237, 290, '#bbf7d0'), et('e3', '2 axe', 384, 290, '#bfdbfe'), et('e4', 'nicio axă', 531, 290, '#fecdd3')] } },
  { c: 'B', q: { text: 'Scris cu cifre de ceas digital, care număr are o axă orizontală?', rostit: 'Dacă scriem numerele cu cifre de ceas digital, care număr are o axă orizontală?', var: [308, 358, 328], corect: 308, bine: 'Bravo! Cifrele trei, zero și opt au fiecare o axă orizontală, pe aceeași linie, deci tot numărul se potrivește.', rau: 'Cifrele cinci și doi nu au axă orizontală. În numărul trei sute opt, toate cifrele au una, deci și numărul întreg.' } },

  // Completăm desenul
  { cap: 5, c: 'B', poza: 'arata', t: 'Acum completăm un desen. Pe rețea avem jumătatea unei rachete și axa verticală. Colțurile au nume: de la A, sus, până la F, jos.', s: { obiecte: [fig('ret', RACHETA(0), 312, 175, 360, 288)] } },
  { c: 'B', poza: 'arata', t: 'Luăm colțurile pe rând. A și F stau pe axă, deci rămân pe loc. Colțul D e la trei pătrățele în stânga axei, așa că D prim ajunge la trei pătrățele în dreapta, pe același rând. La fel facem cu B, C și E.', s: { obiecte: [fig('ret', RACHETA(1), 312, 175, 360, 288)] } },
  { c: 'B', poza: 'bucuros', t: 'La final unim punctele în aceeași ordine, de sus în jos. Racheta este întreagă și simetrică! Proba: îndoită pe axă, se suprapune exact.', s: { obiecte: [fig('ret', RACHETA(2), 312, 175, 360, 288)] } },
  { c: 'B', q: { text: 'Colțul B e la 1 pătrățel de axă. Câte pătrățele sunt între B și perechea lui?', rostit: 'Colțul B este la un pătrățel de axă. Câte pătrățele sunt între B și perechea lui?', var: [2, 1, 4], corect: 2, bine: 'Corect! Un pătrățel până la axă și încă unul de partea cealaltă: două pătrățele.', rau: 'Perechea stă tot la un pătrățel de axă, dar de partea cealaltă. Între ele sunt două pătrățele.' } },
  { c: 'B', q: { text: 'Jumătatea rachetei avea 6 colțuri, iar 2 erau pe axă. Câte colțuri are racheta întreagă?', rostit: 'Jumătatea rachetei avea șase colțuri, iar două dintre ele erau pe axă. Câte colțuri are racheta întreagă?', var: [10, 12, 8], corect: 10, bine: 'Bravo! Colțurile de pe axă, A și F, nu se dublează. Celelalte patru primesc fiecare o pereche: șase plus patru egal zece.', rau: 'Doisprezece ar fi dacă am dubla și colțurile de pe axă. Dar A și F rămân pe loc. Doar patru colțuri primesc pereche: șase plus patru egal zece.' } },
  { c: 'B', poza: 'arata', t: 'Axa poate fi și orizontală. Atunci perechea fiecărui colț stă pe aceeași coloană, dedesubt, la aceeași distanță de axă.', s: { obiecte: [fig('ret', SAGEATA(false), 312, 170, 400, 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Am oglindit fiecare colț în jos, pe aceeași coloană. A ieșit o săgeată întreagă!', s: { obiecte: [fig('ret', SAGEATA(true), 312, 170, 400, 240)] } },
  { c: 'B', poza: 'arata', t: 'Un desen poate avea și două axe, una verticală și una orizontală. Atunci pornim de la un singur sfert, cel din stânga sus.', s: { obiecte: [fig('ret', DOUA(1), 312, 175, 300)] } },
  { c: 'B', poza: 'arata', t: 'Întâi oglindim sfertul față de axa verticală. Acum avem toată jumătatea de sus.', s: { obiecte: [fig('ret', DOUA(2), 312, 175, 300)] } },
  { c: 'B', q: { text: 'Sfertul are 6 pătrățele colorate. Câte va avea desenul întreg?', rostit: 'Sfertul are șase pătrățele colorate. Câte pătrățele colorate va avea desenul întreg?', var: [24, 12, 18], corect: 24, bine: 'Corect! Jumătatea de sus are douăsprezece pătrățele, iar oglindită în jos, încă douăsprezece: douăzeci și patru.', rau: 'Fiecare oglindire dublează desenul: șase, apoi douăsprezece, apoi douăzeci și patru. Niciun pătrățel nu stă pe axe.' } },
  { c: 'B', poza: 'bucuros', t: 'Oglindim jumătatea de sus față de axa orizontală, iar desenul e complet. Îndoit pe oricare dintre cele două axe, se suprapune exact.', s: { obiecte: [fig('ret', DOUA(3), 312, 175, 300)] } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: axa nu stă la mijlocul foii, ci la mijlocul figurii. Căsuța ocupă liniile de la unu la cinci ale rețelei, așa că axa ei este pe linia trei, nu pe linia cinci, din mijlocul foii.', s: { obiecte: [fig('ret', CASA_STANGA, 312, 175, 380, 266)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice linie care taie figura în două bucăți egale este axă. Diagonala taie dreptunghiul în două triunghiuri la fel de mari. Dar, dacă îndoim pe ea, colțurile nu cad unele peste altele.', s: { obiecte: [fig('f1', DR_DIAG, 312, 160, 230), et('e1', 'diagonala: nu e axă', 312, 310, '#fecdd3')] } },
  { c: 'B', q: { text: 'Este diagonala unui dreptunghi (care nu e pătrat) axă de simetrie?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Dreptunghiul are doar două axe, prin mijloacele laturilor. Doar la pătrat diagonalele sunt și ele axe.', rau: 'Îndoit pe diagonală, dreptunghiul nu se suprapune: colțurile ies în afară. Doar la pătrat diagonalele sunt axe.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: conturul nu ajunge. Această căsuță are conturul simetric, dar ușa ei este mutată spre stânga.', s: { obiecte: [fig('ret', CASA_USA, 312, 175, 380, 266)] } },
  { c: 'B', q: { text: 'Este linia b axă de simetrie pentru tot desenul?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Îndoită pe linia b, ușa din stânga ar cădea pe peretele gol din dreapta. Tot desenul trebuie să se potrivească.', rau: 'Conturul se potrivește, dar ușa nu: îndoită pe linia b, ea cade pe peretele gol din dreapta. Deci linia b nu este axă pentru tot desenul.' } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Simetria ne ajută la decupaje. Îndoim un șervețel pătrat de două ori, pe cele două axe, și tăiem o singură gaură, departe de îndoituri. Când îl desfacem, găsim patru găuri, câte una în fiecare sfert.', s: { obiecte: [fig('f1', SERVET, 312, 160, 230), et('e1', '1 gaură tăiată → 4 găuri', 312, 310, '#fde68a')] } },
  { c: 'B', q: { text: 'Hârtie îndoită de 2 ori, 3 găuri tăiate. Câte găuri apar la desfacere?', rostit: 'Am îndoit o hârtie de două ori, pe două axe, și am tăiat trei găuri, departe de îndoituri. Câte găuri vedem după ce o desfacem?', var: [12, 6, 3], corect: 12, bine: 'Corect! Hârtia îndoită de două ori are patru straturi, deci fiecare gaură apare de patru ori: trei ori patru egal douăsprezece.', rau: 'Fiecare gaură trece prin patru straturi, câte unul din fiecare sfert. Trei ori patru egal douăsprezece găuri.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot face și o felicitare: îndoi cartonul, desenez jumătate de fluture lângă îndoitură și decupez cu grijă, cu o foarfecă cu vârf rotunjit. Când desfac, fluturele e simetric!', s: { obiecte: [{ k: 'flut', e: '🦋', m: 110, x: 312, y: 170 }] } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Axa de simetrie împarte figura în două jumătăți care se suprapun la îndoire.', 'Găsim axa prin pliere sau prin desen, punct cu punct.', 'Perechea unui punct stă pe același rând, la aceeași distanță de axă.', 'Punctele de pe axă rămân pe loc și nu se dublează.', 'Dreptunghiul și rombul au două axe, pătratul patru, paralelogramul niciuna.', 'Cercul are nenumărate axe, prin centrul lui.', 'Completăm desenul colț cu colț, apoi unim punctele în ordine.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'O figură este simetrică dacă, îndoită pe o linie, cele două jumătăți se suprapun exact. Linia este axa de simetrie.',
    'Punctele simetrice stau de o parte și de alta a axei, pe aceeași linie, la aceeași distanță de ea. Punctele de pe axă rămân pe loc.',
    'Axa trece prin mijlocul dintre un punct și perechea lui (A pe linia 2, A′ pe linia 8 → axa pe linia 5).',
    'Număr de axe: triunghi cu laturi diferite – 0; isoscel – 1; echilateral – 3; dreptunghi – 2; romb – 2; pătrat – 4; hexagon regulat – 6; paralelogram – 0; cerc – nenumărate.',
    'Completăm desenul colț cu colț: fiecare colț primește o pereche la aceeași distanță de axă, apoi unim punctele în aceeași ordine.',
    'Cu două axe: oglindim un sfert și obținem jumătatea, apoi oglindim jumătatea.',
    'Axa stă la mijlocul figurii, nu al foii. Tot desenul trebuie să se potrivească, nu doar conturul.',
  ],
  cuvinte: [
    { cuvant: 'axă de simetrie', sens: 'linia pe care îndoim figura ca jumătățile să se suprapună' },
    { cuvant: 'simetric', sens: 'cu jumătăți care se potrivesc exact la îndoire' },
    { cuvant: 'puncte simetrice', sens: 'perechi de puncte aflate la aceeași distanță de axă, de o parte și de alta' },
    { cuvant: 'a plia', sens: 'a îndoi hârtia, ca să facem o cută' },
  ],
  intrebari: [
    { q: 'Câte axe de simetrie are pătratul?', r: '4' },
    { q: 'Axa este pe linia 6, iar punctul B pe linia 4. Pe ce linie este B′?', r: 'pe linia 8' },
    { q: 'Ce figură are laturile opuse egale, dar nicio axă de simetrie?', r: 'paralelogramul' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndoaie figura în gând pe linie: dacă jumătățile se suprapun exact, linia este axă de simetrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte axe de simetrie are pătratul?', null, 4, [2, 1], 'Două axe trec prin mijloacele laturilor și două pe diagonale.'),
    e('Câte axe de simetrie are triunghiul isoscel?', null, 1, [2, 3], 'Triunghiul isoscel are două laturi egale. Axa trece între ele.'),
    e('Care literă are o axă verticală?', null, 'A', ['F', 'N'], 'Îndoaie litera în gând, de sus în jos, pe mijloc.'),
    e('Câte axe de simetrie are paralelogramul?', null, 0, [1, 2], 'Oricum l-am îndoi, colțurile nu cad unele peste altele.'),
    // mediu
    e('A e pe linia 2, iar A′ pe linia 10. Pe ce linie trece axa?', 'Punctul A este pe linia doi, iar A prim pe linia zece. Pe ce linie trece axa?', 6, [5, 8], 'Axa stă exact la mijlocul dintre cele două puncte.'),
    e('Axa e pe linia 6. Punctul B e pe linia 4. Pe ce linie e B′?', 'Axa este pe linia șase. Punctul B este pe linia patru. Pe ce linie este B prim?', 8, [2, 10], 'B este la două pătrățele de axă. Perechea lui stă tot la două, de partea cealaltă.'),
    e('Câte axe de simetrie are hexagonul regulat?', null, 6, [3, 2], 'Trei axe trec prin colțuri opuse și trei prin mijloacele laturilor opuse.'),
    e('Câte axe de simetrie are cercul?', null, 'nenumărate', ['una', 'patru'], 'Orice dreaptă prin centru este axă.'),
    e('Care cifră de ceas digital nu are nicio axă?', null, '5', ['8', '0'], 'Cifrele 0 și 8 au două axe, iar cifra 3 are una.'),
    // de gândire
    e('Jumătatea unui desen are 9 colțuri, 3 pe axă. Câte colțuri are desenul întreg?', 'Jumătatea unui desen are nouă colțuri, iar trei dintre ele sunt pe axă. Câte colțuri are desenul întreg?', 15, [18, 12], 'Colțurile de pe axă nu se dublează. Doar celelalte primesc o pereche.'),
    e('Un desen are două axe. Sfertul lui are 7 pătrățele. Câte are desenul întreg?', 'Un desen are două axe de simetrie. Sfertul lui are șapte pătrățele colorate, niciunul pe axe. Câte pătrățele colorate are desenul întreg?', 28, [14, 21], 'Oglindim sfertul și obținem jumătatea, apoi oglindim jumătatea.'),
    e('O căsuță ocupă liniile 2–6 ale rețelei. Pe ce linie e axa ei?', 'O căsuță simetrică ocupă rețeaua de la linia doi până la linia șase. Pe ce linie este axa ei?', 4, [5, 3], 'Axa stă la mijlocul figurii, nu al foii.'),
    e('Hârtie îndoită o dată, 4 găuri tăiate departe de îndoitură. Câte găuri apar?', 'Am îndoit o hârtie o singură dată și am tăiat patru găuri, departe de îndoitură. Câte găuri vedem după ce o desfacem?', 8, [4, 16], 'Hârtia îndoită o dată are două straturi.'),
  ];
}

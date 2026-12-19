// Matematică, clasa a IV-a: Axa de simetrie – găsim axa prin pliere și prin desen (punct cu punct), alegem axa dintre mai multe
// linii, numărăm axele figurilor geometrice (triunghiuri, romb, paralelogram, dreptunghi, pătrat, cerc) și ale literelor,
// completăm desenul pe rețea după o axă verticală și după una orizontală (colțurile de pe axă rămân pe loc). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-axa-simetrie', titlu: 'Axa de simetrie: găsim axa și completăm desenul', icon: '🦋', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-axa-simetrie'] };
export const CAPITOLE = ['Pornim', 'Găsim axa', 'Câte axe?', 'Completăm desenul', 'Regula'];

// Desenele: clasa „f” = figura, „ax” = axa de simetrie (roz, punctată), „cand” = o linie de probă, „g” = rețeaua.
// <desc> spune câte axe are figura (axe:N, axe:inf) sau că desenul e doar o jumătate (jumatate).
const svg = (corp, w, h, desc = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${desc ? `<desc>${desc}</desc>` : ''}${corp}</svg>`)}`;
const R = (n) => Math.round(n * 100) / 100;
const pts = (p) => p.map(([x, y]) => `${R(x)},${R(y)}`).join(' ');
const axa = (x1, y1, x2, y2) => `<line class="ax" x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="#f472b6" stroke-width="3" stroke-dasharray="7 5"/>`;
// axa care trece prin punctele p și q, prelungită puțin de ambele părți
const axaPrin = ([x1, y1], [x2, y2], ext = 0.12) => axa(x1 - (x2 - x1) * ext, y1 - (y2 - y1) * ext, x2 + (x2 - x1) * ext, y2 + (y2 - y1) * ext);
const poli = (p, f) => `<polygon class="f" points="${pts(p)}" fill="${f}" fill-opacity=".55" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
const txt = (x, y, s, c = '#fde68a', m = 14) => `<text x="${R(x)}" y="${R(y)}" font-size="${m}" font-family="Arial" font-weight="700" fill="${c}" text-anchor="middle">${s}</text>`;
const mij = ([a, b], [c, d]) => [(a + c) / 2, (b + d) / 2];

// figurile geometrice, în pătratul 100 × 100, cu axele lor
const H3 = 84 * Math.sqrt(3) / 2;
const TE = [[8, 90], [92, 90], [50, 90 - H3]];
const FIG = {
  dreptunghi: [poli([[8, 25], [92, 25], [92, 75], [8, 75]], '#22c55e'), axa(50, 12, 50, 88) + axa(0, 50, 100, 50), 2],
  patrat: [poli([[15, 15], [85, 15], [85, 85], [15, 85]], '#a855f7'), axa(50, 3, 50, 97) + axa(3, 50, 97, 50) + axa(6, 6, 94, 94) + axa(94, 6, 6, 94), 4],
  romb: [poli([[50, 4], [80, 50], [50, 96], [20, 50]], '#f59e0b'), axa(50, 0, 50, 100) + axa(10, 50, 90, 50), 2],
  paralelogram: [poli([[6, 75], [30, 25], [94, 25], [70, 75]], '#ef4444'), '', 0],
  oarecare: [poli([[8, 85], [92, 85], [30, 20]], '#3b82f6'), '', 0],
  isoscel: [poli([[50, 8], [78, 90], [22, 90]], '#22c55e'), axa(50, 0, 50, 98), 1],
  echilateral: [poli(TE, '#a855f7'), axaPrin(TE[2], mij(TE[0], TE[1])) + axaPrin(TE[0], mij(TE[1], TE[2])) + axaPrin(TE[1], mij(TE[0], TE[2])), 3],
  cerc: [`<circle class="f" cx="50" cy="50" r="40" fill="#ef4444" fill-opacity=".55" stroke="#fff" stroke-width="3"/>`, axa(50, 2, 50, 98) + axa(2, 50, 98, 50) + axa(16, 16, 84, 84) + axa(84, 16, 16, 84), 'inf'],
};
const FIGURA = (nume, cuAxe = true) => { const [f, a, n] = FIG[nume]; return svg(f + (cuAxe ? a : ''), 100, 100, `axe:${n}`); };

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

// rețeaua de pătrățele (latura 30); punctele se dau în pătrățele: [coloana, rândul]
const L = 30;
const retea = (col, rnd) => {
  let s = '';
  for (let i = 0; i <= col; i++) s += `<line class="g" x1="${i * L}" y1="0" x2="${i * L}" y2="${rnd * L}" stroke="#e2e8f0" stroke-opacity=".45" stroke-width="1.5"/>`;
  for (let j = 0; j <= rnd; j++) s += `<line class="g" x1="0" y1="${j * L}" x2="${col * L}" y2="${j * L}" stroke="#e2e8f0" stroke-opacity=".45" stroke-width="1.5"/>`;
  return s;
};
const px = (p) => p.map(([x, y]) => [x * L, y * L]);
const punct = ([x, y], nume = '', dx = 0, dy = -10, c = '#fde68a') => `<circle class="f" cx="${x * L}" cy="${y * L}" r="6" fill="${c}"/>${nume ? txt(x * L + dx, y * L + dy, nume, c, 15) : ''}`;
const jum = (p, c = '#fde68a') => `<polyline class="f" points="${pts(px(p))}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
const cand = (x1, y1, x2, y2, et, ex, ey) => `<line class="cand" x1="${x1 * L}" y1="${y1 * L}" x2="${x2 * L}" y2="${y2 * L}" stroke="#93c5fd" stroke-width="3" stroke-dasharray="7 5"/>${txt(ex * L, ey * L, et, '#93c5fd', 18)}`;
const lega = ([x1, y1], [x2, y2]) => `<line x1="${x1 * L}" y1="${y1 * L}" x2="${x2 * L}" y2="${y2 * L}" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 4"/>`;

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

const fig = (k, img, x, y, m, h) => ({ k, img, x, y, m, h: h || m });
const et = (k, w, x, y, bg = '#bfdbfe', m = 20) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. În clasa a treia ai aflat ce este axa de simetrie. Azi devenim detectivi: găsim axele figurilor geometrice, le numărăm și completăm desene după o axă dată.' },
  { c: 'C', poza: 'gandeste', t: 'Axa de simetrie împarte figura în două jumătăți care se suprapun exact când o îndoim.', s: { obiecte: [{ k: 'flut', e: '🦋', m: 130, x: 312, y: 165 }] } },
  { c: 'B', poza: 'arata', t: 'Corect. Și încă ceva: fiecare punct al figurii are o pereche de partea cealaltă a axei, pe același rând și la aceeași distanță de ea. Punctul A este la trei pătrățele de axă, deci și A prim.', s: { obiecte: [fig('ret', PERECHI, 312, 170, 400, 240)] } },

  // Găsim axa
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe căsuța de pe rețea am tras trei linii: a, b și c. Doar una dintre ele este axă de simetrie. O căutăm prin pliere: îndoim figura în gând pe fiecare linie.', s: { obiecte: [fig('ret', CASA('cand'), 312, 175, 360, 252)] } },
  { c: 'B', q: { text: 'Care linie este axa de simetrie a căsuței?', var: ['linia b', 'linia a', 'linia c'], corect: 'linia b', bine: 'Bravo! Linia b trece prin vârful acoperișului și prin mijlocul ușii. Îndoită pe ea, căsuța se suprapune exact.', rau: 'Pe linia a, partea din dreapta e mai mare. Pe linia c, acoperișul ar cădea peste pereți. Doar linia b, prin vârful acoperișului, împarte căsuța în două jumătăți la fel.' } },
  { c: 'B', poza: 'arata', t: 'Verificăm și prin desen, punct cu punct. Vârful acoperișului stă chiar pe axă, deci rămâne pe loc. Colțul din stânga jos e la două pătrățele de axă, iar colțul din dreapta jos, tot la două.', s: { obiecte: [fig('ret', CASA('axa'), 312, 175, 360, 252)] } },
  { c: 'B', poza: 'arata', t: 'Acum două patrulatere. Rombul are toate laturile egale, iar axele lui sunt cele două diagonale, liniile dintre colțurile opuse. Paralelogramul pare la fel de cuminte, dar oricum l-am îndoi, colțurile nu cad unul peste altul.', s: { obiecte: [fig('f1', FIGURA('romb'), 190, 160, 200), fig('f2', FIGURA('paralelogram'), 434, 160, 200), et('e1', 'romb: 2 axe', 190, 300, '#fde68a'), et('e2', 'paralelogram: nicio axă', 434, 300, '#fecdd3')] } },
  { c: 'B', q: { text: 'Câte axe de simetrie are paralelogramul?', var: [0, 1, 2], corect: 0, bine: 'Corect! Paralelogramul nu are nicio axă de simetrie. Încearcă și cu o foaie decupată: nicio îndoire nu suprapune jumătățile.', rau: 'Pare simetric, dar nu este. Oricum l-am îndoi, colțurile ascuțite cad peste cele late. Paralelogramul nu are nicio axă.' } },

  // Câte axe?
  { cap: 2, c: 'B', poza: 'arata', t: 'Și triunghiurile diferă. Triunghiul cu două laturi egale, numit isoscel, are o axă. Triunghiul echilateral, cu toate laturile egale, are trei. Cel cu toate laturile diferite nu are niciuna.', s: { obiecte: [fig('f1', FIGURA('oarecare'), 130, 150, 160), fig('f2', FIGURA('isoscel'), 312, 150, 160), fig('f3', FIGURA('echilateral'), 494, 150, 160), et('e1', 'laturi diferite: 0', 130, 280, '#fecdd3'), et('e2', 'isoscel: 1 axă', 312, 280, '#bbf7d0'), et('e3', 'echilateral: 3 axe', 494, 280, '#e9d5ff')] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are două axe, prin mijlocul laturilor. Pătratul are patru: două prin mijlocul laturilor și două pe diagonale. Cercul are nenumărate: orice dreaptă care trece prin centrul lui.', s: { obiecte: [fig('f1', FIGURA('dreptunghi'), 130, 150, 160), fig('f2', FIGURA('patrat'), 312, 150, 160), fig('f3', FIGURA('cerc'), 494, 150, 160), et('e1', 'dreptunghi: 2 axe', 130, 280, '#bbf7d0'), et('e2', 'pătrat: 4 axe', 312, 280, '#e9d5ff'), et('e3', 'cerc: nenumărate', 494, 280, '#fecdd3')] } },
  { c: 'B', q: { text: 'Care figură are exact două axe de simetrie?', var: ['rombul', 'pătratul', 'paralelogramul'], corect: 'rombul', bine: 'Bravo! Rombul are două axe: cele două diagonale. Pătratul are patru, iar paralelogramul niciuna.', rau: 'Pătratul are patru axe, iar paralelogramul niciuna. Rombul are exact două: diagonalele lui.' }, s: { obiecte: [fig('f1', FIGURA('romb', false), 130, 160, 160), fig('f2', FIGURA('patrat', false), 312, 160, 160), fig('f3', FIGURA('paralelogram', false), 494, 160, 160)] } },
  { c: 'B', poza: 'arata', t: 'Literele de tipar sunt și ele figuri. Litera M are o axă verticală, iar K are una orizontală. Litera H are două axe, iar Z nu are niciuna, deși pare ordonată.', s: { obiecte: [fig('f1', LITERA('M'), 90, 160, 120), fig('f2', LITERA('K'), 237, 160, 120), fig('f3', LITERA('H'), 384, 160, 120), fig('f4', LITERA('Z'), 531, 160, 120), et('e1', '1 axă', 90, 270, '#bbf7d0'), et('e2', '1 axă', 237, 270, '#bbf7d0'), et('e3', '2 axe', 384, 270, '#bfdbfe'), et('e4', 'nicio axă', 531, 270, '#fecdd3')] } },
  { c: 'B', q: { text: 'Care literă are două axe de simetrie?', var: ['X', 'Y', 'K'], corect: 'X', bine: 'Bravo! Litera X se potrivește și dacă o îndoim în picioare, și dacă o îndoim culcat.', rau: 'Litera Y are doar axa verticală, iar K doar pe cea orizontală. Litera X le are pe amândouă.' }, s: { obiecte: [fig('f1', LITERA('X', false), 130, 160, 150), fig('f2', LITERA('Y', false), 312, 160, 150), fig('f3', LITERA('K', false), 494, 160, 150)] } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit una și în clasă: tabla este un dreptunghi, deci are două axe!' },

  // Completăm desenul
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum completăm un desen. Pe rețea avem jumătatea unei rachete și axa verticală. Colțurile au nume: de la A, sus, până la F, jos.', s: { obiecte: [fig('ret', RACHETA(0), 312, 175, 360, 288)] } },
  { c: 'B', poza: 'arata', t: 'Luăm colțurile pe rând. A și F stau pe axă, deci rămân pe loc. Colțul D e la trei pătrățele în stânga axei, așa că D prim ajunge la trei pătrățele în dreapta, pe același rând. La fel facem cu B, C și E.', s: { obiecte: [fig('ret', RACHETA(1), 312, 175, 360, 288)] } },
  { c: 'B', poza: 'bucuros', t: 'La final unim punctele în aceeași ordine, de sus în jos. Racheta este întreagă și simetrică!', s: { obiecte: [fig('ret', RACHETA(2), 312, 175, 360, 288)] } },
  { c: 'B', q: { text: 'Colțul B e la 1 pătrățel de axă. Câte pătrățele sunt între B și perechea lui?', rostit: 'Colțul B este la un pătrățel de axă. Câte pătrățele sunt între B și perechea lui?', var: [2, 1, 4], corect: 2, bine: 'Corect! Un pătrățel până la axă și încă unul de partea cealaltă: două pătrățele.', rau: 'Perechea stă tot la un pătrățel de axă, dar de partea cealaltă. Între B și B prim sunt deci două pătrățele.' } },
  { c: 'B', q: { text: 'Jumătatea rachetei avea 6 colțuri, iar 2 erau pe axă. Câte colțuri are racheta întreagă?', rostit: 'Jumătatea rachetei avea șase colțuri, iar două dintre ele erau pe axă. Câte colțuri are racheta întreagă?', var: [10, 12, 8], corect: 10, bine: 'Bravo! Colțurile de pe axă, A și F, nu se dublează. Celelalte patru primesc fiecare o pereche: șase plus patru egal zece.', rau: 'Colțurile A și F stau pe axă și nu primesc pereche. Doar celelalte patru se dublează: șase plus patru egal zece.' } },
  { c: 'B', poza: 'arata', t: 'Axa poate fi și orizontală. Atunci perechea fiecărui colț stă pe aceeași coloană, dedesubt, la aceeași distanță de axă.', s: { obiecte: [fig('ret', SAGEATA(false), 312, 170, 400, 240)] } },
  { c: 'C', poza: 'bucuros', t: 'Am oglindit fiecare colț în jos, pe aceeași coloană. A ieșit o săgeată întreagă!', s: { obiecte: [fig('ret', SAGEATA(true), 312, 170, 400, 240)] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum găsim axa și cum completăm desenul.', s: { obiecte: [], card: { titlu: '⭐ Axa de simetrie', randuri: ['Găsim axa prin pliere sau prin desen, punct cu punct.', 'Perechea unui punct stă la aceeași distanță de axă.', 'Punctele de pe axă rămân pe loc.', 'Rombul și dreptunghiul au două axe, pătratul patru, paralelogramul niciuna.', 'Completăm desenul colț cu colț, apoi unim punctele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndoaie figura în gând pe linie: dacă jumătățile se suprapun exact, linia este axă de simetrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câte axe de simetrie are rombul?', null, 2, [4, 0], 'Axele rombului sunt diagonalele lui.'),
    e('Care literă are o axă orizontală?', null, 'D', ['G', 'R']),
    e('Un punct e la 5 pătrățele de axă. Câte pătrățele sunt între el și perechea lui?', 'Un punct este la cinci pătrățele de axă. Câte pătrățele sunt între el și perechea lui?', 10, [5, 6], 'Perechea stă tot la cinci pătrățele de axă, de partea cealaltă.'),
    e('Care figură nu are nicio axă de simetrie?', null, 'paralelogramul', ['rombul', 'dreptunghiul']),
    e('Câte axe de simetrie are triunghiul echilateral?', null, 3, [1, 0], 'Fiecare axă pleacă dintr-un colț și trece prin mijlocul laturii din față.'),
    e('Jumătatea unui desen are 5 colțuri, 2 pe axă. Câte colțuri are desenul întreg?', 'Jumătatea unui desen are cinci colțuri, iar două dintre ele sunt pe axă. Câte colțuri are desenul întreg?', 8, [10, 7], 'Colțurile de pe axă nu se dublează. Doar celelalte primesc o pereche.'),
  ];
}

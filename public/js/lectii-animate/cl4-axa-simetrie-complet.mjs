// Matematică, clasa a IV-a (varianta Completă): Axa de simetrie, pe larg – figura simetrică și punctele simetrice (termenii exacți),
// stabilirea axelor prin pliere (romb, paralelogram) și prin desen (axa trece prin mijlocul dintre un punct și perechea lui, pe rețeaua
// cu linii numerotate), numărul axelor: triunghiuri, dreptunghi, pătrat, hexagon regulat, cerc; completarea desenului după o axă
// (colț cu colț, pe linii numerotate) și după două axe (sfert → jumătate → întreg); capcanele (axa e la mijlocul figurii, nu al foii;
// colțurile de pe axă nu se dublează; conturul simetric nu ajunge) și aplicații (cifrele ceasului digital, decupajul din hârtie
// îndoită de două ori). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-axa-simetrie-complet', baza: 'cl4-axa-simetrie', titlu: 'Axa de simetrie: găsim axa și completăm desenul', icon: '🦋', clasa: 4, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['4-matematica-axa-simetrie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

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

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi lucrăm pe larg cu axa de simetrie. O găsim prin pliere și prin desen, numărăm axele figurilor geometrice și completăm desene după una sau chiar după două axe.' },
  { c: 'C', poza: 'gandeste', t: 'Din clasa a treia știu să îndoi o figură ca să văd dacă jumătățile se potrivesc. Ce mai e de aflat?', s: { obiecte: [{ k: 'flut', e: '🦋', m: 130, x: 312, y: 165 }] } },
  { c: 'B', poza: 'arata', t: 'Mai multe! Întâi, cuvintele exacte. O figură este simetrică dacă are cel puțin o axă de simetrie. Două puncte aflate de o parte și de alta a axei, pe aceeași linie și la aceeași distanță de ea, se numesc puncte simetrice.', s: { obiecte: [fig('ret', PERECHE, 312, 160, 400, 240), et('e1', 'A și A′ sunt puncte simetrice', 312, 320, '#fbcfe8')] } },
  { c: 'B', q: { text: 'Cum sunt așezate două puncte simetrice față de o axă?', var: ['la aceeași distanță de axă', 'unul lângă altul', 'amândouă pe axă'], corect: 'la aceeași distanță de axă', bine: 'Corect! Ele stau de o parte și de alta a axei, pe aceeași linie, la aceeași distanță. Ca tine și imaginea ta din oglindă.', rau: 'Punctele simetrice stau de o parte și de alta a axei, pe aceeași linie, la aceeași distanță de ea. Doar punctele de pe axă sunt propria lor pereche.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima cale de a găsi axa este plierea. Decupăm un romb și îl îndoim pe linia dintre două colțuri opuse: jumătățile se suprapun. Îl îndoim și pe cealaltă diagonală: din nou se suprapun. Rombul are două axe.', s: { obiecte: [fig('f1', FIGURA('romb'), 312, 160, 230), et('e1', 'romb: 2 axe, pe diagonale', 312, 310, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Încercăm la fel cu paralelogramul. Pe diagonală, pe verticală sau pe orizontală, colțurile nu cad unele peste altele. Paralelogramul nu are nicio axă de simetrie, deși laturile lui opuse sunt egale.', s: { obiecte: [fig('f1', FIGURA('paralelogram'), 312, 160, 230), et('e1', 'paralelogram: nicio axă', 312, 310, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'A doua cale este desenul. Numerotăm liniile rețelei. Punctul A este pe linia doi, iar A prim pe linia opt. Axa trece exact la mijlocul dintre ele, pe linia cinci: câte trei pătrățele de fiecare parte.', s: { obiecte: [fig('ret', MIJLOC, 312, 170, 405, 252)] } },
  { c: 'B', q: { text: 'A e pe linia 3, iar A′ pe linia 9. Pe ce linie trece axa?', rostit: 'Punctul A este pe linia trei, iar A prim pe linia nouă. Pe ce linie trece axa?', var: [6, 5, 12], corect: 6, bine: 'Corect! Între linia trei și linia nouă sunt șase pătrățele. Jumătate din ele, trei, ne duc de la linia trei la linia șase.', rau: 'Axa stă la mijloc. Între linia trei și linia nouă sunt șase pătrățele, iar jumătate înseamnă trei. Trei plus trei egal șase: axa e pe linia șase.' } },
  { c: 'B', poza: 'arata', t: 'Acum numărăm axele. Triunghiul cu toate laturile diferite nu are nicio axă. Triunghiul isoscel, cu două laturi egale, are una. Triunghiul echilateral are trei: fiecare pleacă dintr-un colț și trece prin mijlocul laturii din față.', s: { obiecte: [fig('f1', FIGURA('oarecare'), 130, 150, 160), fig('f2', FIGURA('isoscel'), 312, 150, 160), fig('f3', FIGURA('echilateral'), 494, 150, 160), et('e1', 'laturi diferite: 0', 130, 280, '#fecdd3'), et('e2', 'isoscel: 1 axă', 312, 280, '#bbf7d0'), et('e3', 'echilateral: 3 axe', 494, 280, '#e9d5ff')] } },
  { c: 'B', poza: 'arata', t: 'Dreptunghiul are două axe, prin mijloacele laturilor. Liniile dintre colțurile lui nu sunt axe. Pătratul are patru: două prin mijloacele laturilor și două pe diagonale. Cercul are nenumărate.', s: { obiecte: [fig('f1', FIGURA('dreptunghi'), 130, 150, 160), fig('f2', FIGURA('patrat'), 312, 150, 160), fig('f3', FIGURA('cerc'), 494, 150, 160), et('e1', 'dreptunghi: 2 axe', 130, 280, '#bbf7d0'), et('e2', 'pătrat: 4 axe', 312, 280, '#e9d5ff'), et('e3', 'cerc: nenumărate', 494, 280, '#fecdd3')] } },
  { c: 'B', poza: 'arata', t: 'Cu cât o figură are mai multe laturi egale și colțuri egale, cu atât are mai multe axe. Hexagonul regulat are șase laturi egale și șase axe: trei trec prin colțuri opuse, iar trei prin mijloacele laturilor opuse.', s: { obiecte: [fig('f1', FIGURA('hexagon'), 312, 155, 230), et('e1', 'hexagon regulat: 6 axe', 312, 305, '#99f6e4')] } },
  { c: 'B', q: { text: 'Care figură are cele mai multe axe de simetrie?', var: ['hexagonul regulat', 'pătratul', 'rombul'], corect: 'hexagonul regulat', bine: 'Bravo! Hexagonul regulat are șase axe, pătratul patru, iar rombul două.', rau: 'Rombul are două axe, pătratul patru, iar hexagonul regulat șase. El are cele mai multe.' }, s: { obiecte: [fig('f1', FIGURA('hexagon', false), 130, 160, 160), fig('f2', FIGURA('patrat', false), 312, 160, 160), fig('f3', FIGURA('romb', false), 494, 160, 160)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Avem jumătatea unui ornament de brad, iar axa este pe linia cinci. Cum găsești perechea colțului B?', s: { obiecte: [fig('ret', ORNAMENT(0), 312, 180, 343, 320)] } },
  { c: 'C', poza: 'gandeste', t: 'B este pe linia patru, la un pătrățel de axă. Perechea lui, B prim, stă tot la un pătrățel, dar în dreapta: pe linia șase, pe același rând.', s: { obiecte: [fig('ret', ORNAMENT(1), 312, 180, 343, 320)] } },
  { c: 'B', q: { text: 'Axa e pe linia 5. Colțul C e pe linia 2. Pe ce linie e C′?', rostit: 'Axa este pe linia cinci. Colțul C este pe linia doi. Pe ce linie este perechea lui, C prim?', var: [8, 7, 3], corect: 8, bine: 'Bravo! C e la trei pătrățele de axă, deci C prim e tot la trei, în dreapta: cinci plus trei egal opt.', rau: 'C este la trei pătrățele în stânga axei, pentru că cinci minus doi egal trei. Perechea e la trei pătrățele în dreapta: cinci plus trei egal opt.' } },
  { c: 'B', poza: 'bucuros', t: 'Așa găsim toate perechile, apoi unim punctele în aceeași ordine. Ornamentul e gata! Proba: fiecare colț și perechea lui stau pe același rând, la aceeași distanță de axă.', s: { obiecte: [fig('ret', ORNAMENT(2), 312, 180, 343, 320)] } },
  { c: 'B', poza: 'arata', t: 'Un desen poate avea și două axe, una verticală și una orizontală. Atunci pornim de la un singur sfert din el, cel din stânga sus.', s: { obiecte: [fig('ret', DOUA(1), 312, 175, 300)] } },
  { c: 'B', poza: 'arata', t: 'Întâi oglindim sfertul față de axa verticală. Acum avem toată jumătatea de sus.', s: { obiecte: [fig('ret', DOUA(2), 312, 175, 300)] } },
  { c: 'B', q: { text: 'Sfertul are 6 pătrățele colorate. Câte va avea desenul întreg?', rostit: 'Sfertul are șase pătrățele colorate. Câte pătrățele colorate va avea desenul întreg?', var: [24, 12, 18], corect: 24, bine: 'Corect! Jumătatea de sus are douăsprezece pătrățele, iar oglindită în jos, încă douăsprezece: douăzeci și patru.', rau: 'Fiecare oglindire dublează desenul: șase, apoi douăsprezece, apoi douăzeci și patru. Niciun pătrățel nu stă pe axe.' } },
  { c: 'B', poza: 'bucuros', t: 'Oglindim jumătatea de sus față de axa orizontală, iar desenul e complet. Îndoit pe oricare dintre cele două axe, se suprapune exact.', s: { obiecte: [fig('ret', DOUA(3), 312, 175, 300)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: axa nu stă la mijlocul foii, ci la mijlocul figurii. Căsuța ocupă liniile de la unu la cinci ale rețelei, așa că axa ei este pe linia trei, nu pe linia cinci, din mijlocul foii.', s: { obiecte: [fig('ret', CASA_STANGA, 312, 175, 380, 266)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: când numărăm colțurile desenului întreg, cele de pe axă nu se dublează. Ele nu au pereche, sunt propria lor pereche. Jumătatea ornamentului avea șapte colțuri, iar A și G stăteau pe axă.', s: { obiecte: [fig('ret', ORNAMENT(0), 312, 180, 343, 320)] } },
  { c: 'B', q: { text: 'Jumătatea are 7 colțuri, 2 pe axă. Câte colțuri are ornamentul întreg?', rostit: 'Jumătatea are șapte colțuri, iar două dintre ele sunt pe axă. Câte colțuri are ornamentul întreg?', var: [12, 14, 10], corect: 12, bine: 'Bravo! Cele cinci colțuri din afara axei primesc câte o pereche: șapte plus cinci egal douăsprezece.', rau: 'Paisprezece ar fi dacă am dubla și colțurile A și G, dar ele stau pe axă. Doar cinci colțuri primesc pereche: șapte plus cinci egal douăsprezece.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: conturul nu ajunge. Această căsuță are conturul simetric, dar ușa ei este mutată spre stânga.', s: { obiecte: [fig('ret', CASA_USA, 312, 175, 380, 266)] } },
  { c: 'B', q: { text: 'Este linia b axă de simetrie pentru tot desenul?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Îndoită pe linia b, ușa din stânga ar cădea pe peretele gol din dreapta. Tot desenul, cu ușă cu tot, trebuie să se potrivească.', rau: 'Conturul se potrivește, dar ușa nu: îndoită pe linia b, ea cade pe peretele gol din dreapta. Deci linia b nu este axă pentru tot desenul.' } },
  { c: 'C', poza: 'gandeste', t: 'Am înțeles: pun axa la mijlocul figurii, nu al foii, nu dublez colțurile de pe axă și verific fiecare punct, nu doar conturul.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Simetria apare și la cifrele ceasului digital, făcute din bețișoare. Cifrele zero, trei și opt au o axă orizontală, iar zero și opt au și una verticală. Cifra cinci nu are niciuna.', s: { obiecte: [fig('f1', CIFRA(0), 90, 160, 100, 160), fig('f2', CIFRA(3), 237, 160, 100, 160), fig('f3', CIFRA(8), 384, 160, 100, 160), fig('f4', CIFRA(5), 531, 160, 100, 160), et('e1', '2 axe', 90, 290, '#bfdbfe'), et('e2', '1 axă', 237, 290, '#bbf7d0'), et('e3', '2 axe', 384, 290, '#bfdbfe'), et('e4', 'nicio axă', 531, 290, '#fecdd3')] } },
  { c: 'B', q: { text: 'Scris cu cifre de ceas digital, care număr are o axă orizontală?', rostit: 'Dacă scriem numerele cu cifre de ceas digital, care număr are o axă orizontală?', var: [308, 358, 328], corect: 308, bine: 'Bravo! Cifrele trei, zero și opt au fiecare o axă orizontală, pe aceeași linie, deci tot numărul se potrivește.', rau: 'Cifrele cinci și doi nu au axă orizontală. În numărul trei sute opt, toate cifrele au una, deci și numărul întreg.' } },
  { c: 'B', poza: 'arata', t: 'Și la decupaje. Îndoim un șervețel pătrat de două ori, pe cele două axe, și tăiem o singură gaură, departe de îndoituri. Când îl desfacem, găsim patru găuri, câte una în fiecare sfert.', s: { obiecte: [fig('f1', SERVET, 312, 160, 230), et('e1', '1 gaură tăiată → 4 găuri', 312, 310, '#fde68a')] } },
  { c: 'B', q: { text: 'Hârtie îndoită de 2 ori, 3 găuri tăiate. Câte găuri apar la desfacere?', rostit: 'Am îndoit o hârtie de două ori, pe două axe, și am tăiat trei găuri, departe de îndoituri. Câte găuri vedem după ce o desfacem?', var: [12, 6, 3], corect: 12, bine: 'Corect! Hârtia îndoită de două ori are patru straturi, deci fiecare gaură apare de patru ori: trei ori patru egal douăsprezece.', rau: 'Fiecare gaură trece prin patru straturi, câte unul din fiecare sfert. Trei ori patru egal douăsprezece găuri.' } },
  { c: 'C', poza: 'bucuros', t: 'Pot face și o felicitare: îndoi cartonul, desenez jumătate de fluture lângă îndoitură și decupez cu grijă, cu o foarfecă cu vârf rotunjit.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre axa de simetrie.', s: { obiecte: [], card: { titlu: '⭐ Axa de simetrie', randuri: ['O figură este simetrică dacă are cel puțin o axă de simetrie.', 'Punctele simetrice stau pe aceeași linie, la aceeași distanță de axă.', 'Axa trece prin mijlocul dintre un punct și perechea lui.', 'Rombul are două axe, pătratul patru, hexagonul regulat șase, paralelogramul niciuna.', 'Cu două axe: oglindim un sfert, apoi jumătatea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Îndoaie figura în gând pe linie: dacă jumătățile se suprapun exact, linia este axă de simetrie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte axe de simetrie are pătratul?', null, 4, [2, 1], 'Două axe trec prin mijloacele laturilor și două pe diagonale.'),
    b('Câte axe de simetrie are triunghiul isoscel?', null, 1, [2, 3], 'Triunghiul isoscel are două laturi egale. Axa trece între ele.'),
    b('Care literă are o axă orizontală?', null, 'E', ['N', 'Z']),
    // mediu
    e('A e pe linia 2, iar A′ pe linia 10. Pe ce linie trece axa?', 'Punctul A este pe linia doi, iar A prim pe linia zece. Pe ce linie trece axa?', 6, [5, 8], 'Axa stă exact la mijlocul dintre cele două puncte.'),
    e('Axa e pe linia 6. Punctul B e pe linia 4. Pe ce linie e B′?', 'Axa este pe linia șase. Punctul B este pe linia patru. Pe ce linie este B prim?', 8, [2, 10], 'B este la două pătrățele de axă. Perechea lui stă tot la două, de partea cealaltă.'),
    e('Câte axe de simetrie are hexagonul regulat?', null, 6, [3, 2], 'Trei axe trec prin colțuri opuse și trei prin mijloacele laturilor opuse.'),
    // de gândire
    e('Jumătatea unui desen are 9 colțuri, 3 pe axă. Câte colțuri are desenul întreg?', 'Jumătatea unui desen are nouă colțuri, iar trei dintre ele sunt pe axă. Câte colțuri are desenul întreg?', 15, [18, 12], 'Colțurile de pe axă nu se dublează. Doar celelalte primesc o pereche.'),
    e('Un desen are două axe. Sfertul lui are 7 pătrățele. Câte are desenul întreg?', 'Un desen are două axe de simetrie. Sfertul lui are șapte pătrățele colorate, niciunul pe axe. Câte pătrățele colorate are desenul întreg?', 28, [14, 21], 'Oglindim sfertul și obținem jumătatea, apoi oglindim jumătatea.'),
  ];
}

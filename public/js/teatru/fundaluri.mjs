// 🎭 Teatrul lui Kooli: locurile (fundalurile) și recuzita, desenate din cod, plat (docs/desene-animate.md §3.5):
// forme simple, culori plate cu o singură umbră, gradient doar pe cer, niciun text. Lumea are 1600 × 900.
import { forma, cerc, elipsa, drept, martisor } from './papusi.mjs';

const W = 1600;
const H = 900;
const k = 1; // fundalurile se desenează direct în pixeli de lume
const SOFT = 2.5;
const cer = (ctx, sus, jos, pana = H) => {
  const g = ctx.createLinearGradient(0, 0, 0, pana);
  g.addColorStop(0, sus);
  g.addColorStop(1, jos);
  ctx.fillStyle = g;
  ctx.fillRect(-40, -40, W + 80, pana + 40);
};
const nor = (ctx, x, y, s, cul = '#ffffff') => forma(ctx, `M${x - 60 * s} ${y}c0 -24 ${30 * s} -34 ${50 * s} -22c10 -26 ${56 * s} -26 ${66 * s} 4c22 -6 ${40 * s} 8 ${34 * s} 18Z`, cul, k, null);
const deal = (ctx, d, cul, umbra) => forma(ctx, d, cul, k, umbra, SOFT);
const copac = (ctx, x, y, s, cul = '#3f9b54') => {
  forma(ctx, drept(x - 10 * s, y - 70 * s, 20 * s, 70 * s, 4 * s), '#8a5a33', k, '#6b4425', SOFT);
  forma(ctx, cerc(x, y - 110 * s, 52 * s), cul, k, '#2f7a40', SOFT);
  forma(ctx, cerc(x - 38 * s, y - 84 * s, 34 * s), cul, k, '#2f7a40', SOFT);
  forma(ctx, cerc(x + 38 * s, y - 84 * s, 34 * s), cul, k, '#2f7a40', SOFT);
};
const floare = (ctx, x, y, cul) => {
  forma(ctx, `M${x} ${y}L${x} ${y - 16}`, null, k, '#2f7a40', 3);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; forma(ctx, cerc(x + Math.cos(a) * 5, y - 20 + Math.sin(a) * 5, 4.4), cul, k, null); }
  forma(ctx, cerc(x, y - 20, 3.4), '#ffd21f', k, null);
};
const iarba = (ctx, y, cul = '#7cc96a', umbra = '#5fae55') => {
  forma(ctx, `M-40 ${y}Q400 ${y - 30} 800 ${y - 8}T1640 ${y - 10}L1640 ${H + 40}L-40 ${H + 40}Z`, cul, k, null);
  forma(ctx, `M-40 ${y + 120}Q500 ${y + 90} 900 ${y + 115}T1640 ${y + 105}L1640 ${H + 40}L-40 ${H + 40}Z`, umbra, k, null);
};
/** Căsuța-felinar a lui Kooli (albastru și galben), la marginea Poieniței. */
function casutaFelinar(ctx, x, y, s, aprinsa) {
  forma(ctx, drept(x - 46 * s, y - 120 * s, 92 * s, 120 * s, 10 * s), '#2f55c8', k, '#1b2a5e', 3);
  forma(ctx, `M${x - 62 * s} ${y - 116 * s}L${x} ${y - 176 * s}L${x + 62 * s} ${y - 116 * s}Z`, '#f6c21c', k, '#b8890b', 3);
  forma(ctx, cerc(x, y - 186 * s, 9 * s), '#f6c21c', k, '#b8890b', 3);
  forma(ctx, drept(x - 22 * s, y - 92 * s, 44 * s, 44 * s, 22 * s), aprinsa ? '#ffe680' : '#bcd3ff', k, '#1b2a5e', 3);
  forma(ctx, drept(x - 16 * s, y - 40 * s, 32 * s, 40 * s, 6 * s), '#1f3fb0', k, '#1b2a5e', 3);
}

const LOCURI_DESEN = {
  poienita: { sol: 0.84, deseneaza: (ctx, tt) => poienita(ctx, tt, false) },
  'poienita-zori': { sol: 0.84, deseneaza: (ctx, tt) => poienita(ctx, tt, true) },
  nisip: { sol: 0.84, deseneaza: (ctx, tt) => { poienita(ctx, tt, false); groapaNisip(ctx); } },
  cer: { sol: 1.1, deseneaza: cerDeasupra },
  bucatarie: { sol: 0.84, deseneaza: bucatarie },
  biblioteca: { sol: 0.86, deseneaza: biblioteca },
  'casa-ursi': { sol: 0.86, deseneaza: casaUrsi },
  parc: { sol: 0.86, deseneaza: parc },
  piata: { sol: 0.86, deseneaza: piata },
};
export const solLoc = (loc) => (LOCURI_DESEN[loc]?.sol ?? 0.84) * H;

function poienita(ctx, tt, zori) {
  if (zori) cer(ctx, '#ffb27a', '#9fd2ff', 620);
  else cer(ctx, '#7cc4ff', '#dff1ff', 620);
  const sy = zori ? 470 : 130;
  ctx.globalAlpha = 0.35;
  forma(ctx, cerc(1320, sy, 92), zori ? '#ffd27a' : '#fff3b0', k, null);
  ctx.globalAlpha = 1;
  forma(ctx, cerc(1320, sy, 62), zori ? '#ffc94d' : '#ffe14d', k, null);
  const d = (tt * 6) % 1800;
  nor(ctx, ((200 + d) % 1800) - 100, 150, 1.2);
  nor(ctx, ((900 + d * 0.7) % 1800) - 100, 90, 0.9);
  deal(ctx, 'M-40 560Q300 420 640 540T1300 500T1700 540L1700 700L-40 700Z', '#9ed98a', null);
  deal(ctx, 'M-40 600Q420 510 820 590T1700 570L1700 720L-40 720Z', '#88cf76', null);
  copac(ctx, 1460, 640, 1.2);
  copac(ctx, 1240, 610, 0.8, '#4aa85e');
  casutaFelinar(ctx, 150, 640, 1, zori);
  // iazul
  forma(ctx, elipsa(1300, 690, 150, 34), '#7cc0ef', k, '#5aa0d6', SOFT);
  forma(ctx, 'M1256 686q8 -14 20 -4q10 -6 12 4z', '#ffffff', k, '#c9d6e6', 2);
  iarba(ctx, 660);
  for (const [x, y, c] of [[300, 760, '#ff8fb3'], [380, 790, '#ffffff'], [1080, 770, '#c79bff'], [1180, 800, '#ff8fb3'], [560, 820, '#ffffff'], [900, 830, '#ffd21f'], [80, 820, '#c79bff']]) floare(ctx, x, y, c);
}
function groapaNisip(ctx) {
  forma(ctx, 'M380 760Q800 700 1220 760L1260 860Q800 900 340 860Z', '#f3d58f', k, '#c99a4a', 5);
  forma(ctx, 'M420 790Q800 745 1180 790L1200 840Q800 870 400 840Z', '#ecc977', k, null);
}
function cerDeasupra(ctx, tt) {
  cer(ctx, '#5fb2ff', '#cfeaff', H);
  const d = (tt * 10) % 1900;
  for (const [x, y, s] of [[120, 120, 1.4], [700, 70, 1], [1250, 160, 1.6], [420, 380, 1.1], [1500, 420, 0.9], [980, 300, 0.8]]) nor(ctx, ((x + d * s * 0.5) % 1900) - 150, y, s, 'rgba(255,255,255,.9)');
  // orașul, mic, jos (departe)
  forma(ctx, 'M-40 860Q800 800 1640 860L1640 940L-40 940Z', '#9ed98a', k, null);
  for (let i = 0; i < 12; i++) { const x = 60 + i * 135; forma(ctx, drept(x, 838 - (i % 3) * 10, 50, 40, 4), i % 2 ? '#f6c21c' : '#2f55c8', k, null); forma(ctx, `M${x - 6} ${838 - (i % 3) * 10}L${x + 25} ${812 - (i % 3) * 10}L${x + 56} ${838 - (i % 3) * 10}Z`, '#e86a4a', k, null); }
  for (const [x, y] of [[300, 240], [330, 228], [1100, 520]]) forma(ctx, `M${x} ${y}q8 -8 16 0q8 -8 16 0`, null, k, '#4a5a7a', 3);
}
function interior(ctx, perete, podea) {
  ctx.fillStyle = perete;
  ctx.fillRect(-40, -40, W + 80, 760);
  ctx.fillStyle = podea;
  ctx.fillRect(-40, 700, W + 80, 240);
  forma(ctx, drept(-40, 690, W + 80, 16), '#c79a63', k, null);
}
function fereastra(ctx, x, y, w, hh, iarna) {
  forma(ctx, drept(x, y, w, hh, 10), iarna ? '#cfe8ff' : '#a9dcff', k, '#8a5a33', 8);
  if (iarna) { forma(ctx, `M${x + 4} ${y + hh - 30}Q${x + w / 2} ${y + hh - 50} ${x + w - 4} ${y + hh - 26}L${x + w - 4} ${y + hh - 4}L${x + 4} ${y + hh - 4}Z`, '#ffffff', k, null); }
  forma(ctx, `M${x + w / 2} ${y}L${x + w / 2} ${y + hh}M${x} ${y + hh / 2}L${x + w} ${y + hh / 2}`, null, k, '#8a5a33', 6);
}
function bucatarie(ctx) {
  interior(ctx, '#fff1c9', '#e5b980');
  forma(ctx, drept(-40, 470, W + 80, 10), '#f6c21c', k, null);
  fereastra(ctx, 640, 150, 320, 240, true);
  forma(ctx, drept(1180, 230, 300, 18, 4), '#a8743f', k, '#7a5129', 3);
  for (const [x, c] of [[1200, '#e86a4a'], [1260, '#2f55c8'], [1320, '#f6c21c'], [1400, '#3f9b54']]) forma(ctx, drept(x, 180, 44, 50, 8), c, k, '#1b2a5e', 2.5);
  forma(ctx, drept(120, 360, 300, 340, 12), '#f7e3b0', k, '#c79a63', 4);
  forma(ctx, drept(140, 380, 125, 300, 8), '#fbecc5', k, '#c79a63', 3);
  forma(ctx, drept(275, 380, 125, 300, 8), '#fbecc5', k, '#c79a63', 3);
}
function raft(ctx, x, y, w, nr) {
  const C = ['#e86a4a', '#2f55c8', '#f6c21c', '#3f9b54', '#9b6ad6', '#ff8fb3'];
  forma(ctx, drept(x, y, w, 26 * nr * 3.4 + 20, 8), '#2f55c8', k, '#1b2a5e', 3);
  for (let r = 0; r < nr; r++) {
    const yy = y + 14 + r * 88;
    forma(ctx, drept(x + 10, yy + 70, w - 20, 10), '#1f3fb0', k, null);
    let xx = x + 16;
    let i = r * 3;
    while (xx < x + w - 30) { const bw = 18 + ((i * 7) % 12); forma(ctx, drept(xx, yy + 10 + ((i * 5) % 14), bw, 60 - ((i * 5) % 14), 3), C[i % C.length], k, '#1b2a5e', 2); xx += bw + 4; i++; }
  }
}
function biblioteca(ctx) {
  interior(ctx, '#fef3c7', '#c79a63');
  fereastra(ctx, 640, 110, 320, 300, false);
  raft(ctx, 60, 140, 460, 6);
  raft(ctx, 1080, 140, 460, 6);
}
function casaUrsi(ctx, tt) {
  interior(ctx, '#ffe7c2', '#d9a46a');
  fereastra(ctx, 1080, 160, 260, 220, true);
  // cuptorul mare, alb, cu foc
  forma(ctx, drept(120, 260, 420, 440, 30), '#fbf7ef', k, '#c9b89a', 5);
  forma(ctx, drept(200, 420, 260, 170, 80), '#5a3a2a', k, '#3a2418', 5);
  const f = Math.sin(tt * 3) * 6;
  forma(ctx, `M260 590Q${300 + f} 500 330 560Q${350 - f} 470 380 560Q${410 + f} 510 400 590Z`, '#ff9a3c', k, null);
  forma(ctx, drept(150, 300, 360, 30, 6), '#2f55c8', k, null);
  for (let x = 160; x < 500; x += 24) forma(ctx, `M${x} 315l8 -8l8 8l-8 8z`, '#ffffff', k, null);
  // ștergarul cusut
  forma(ctx, drept(700, 220, 220, 60, 6), '#ffffff', k, '#c9b89a', 3);
  for (let x = 712; x < 910; x += 22) forma(ctx, `M${x} 250l9 -10l9 10l-9 10z`, '#e23b3b', k, null);
}
function parc(ctx, tt) {
  cer(ctx, '#a9d8ff', '#eef8ff', 600);
  forma(ctx, cerc(1350, 130, 56), '#ffe680', k, null);
  nor(ctx, 300 + ((tt * 6) % 1400), 130, 1.1);
  deal(ctx, 'M-40 560Q400 480 800 540T1700 520L1700 700L-40 700Z', '#a6d78f', null);
  iarba(ctx, 640, '#8fd07a', '#78bf68');
  // zăpada care se topește, pe margini
  for (const [x, y, w] of [[90, 690, 140], [620, 860, 180], [1460, 720, 160], [1000, 880, 120]]) forma(ctx, elipsa(x, y, w, 26), '#ffffff', k, '#d6e6f5', SOFT);
  // aleea
  forma(ctx, 'M640 960Q760 760 820 660L900 660Q940 760 1080 960Z', '#e8d8b8', k, null);
  // copacul cu creanga (dreapta)
  forma(ctx, drept(1330, 330, 40, 330, 8), '#8a5a33', k, '#6b4425', 3);
  forma(ctx, 'M1350 430Q1250 400 1150 410L1150 424Q1250 418 1346 446Z', '#8a5a33', k, '#6b4425', 3);
  forma(ctx, cerc(1350, 300, 90), '#9fcf7f', k, '#7aae60', 3);
  // toboganul (stânga)
  forma(ctx, 'M150 690L150 430L190 430L190 690M150 470L190 470M150 530L190 530M150 590L190 590M150 650L190 650', null, k, '#2f55c8', 10);
  forma(ctx, 'M190 430Q280 460 330 600L360 690L330 690L300 610Q260 490 190 460Z', '#f6c21c', k, '#b8890b', 3);
  // banca
  forma(ctx, drept(640, 600, 340, 22, 6), '#c47a3d', k, '#8a5129', 3);
  forma(ctx, drept(640, 640, 340, 24, 6), '#c47a3d', k, '#8a5129', 3);
  forma(ctx, drept(670, 662, 18, 60, 4), '#5a5a6a', k, null);
  forma(ctx, drept(932, 662, 18, 60, 4), '#5a5a6a', k, null);
  forma(ctx, elipsa(810, 602, 120, 8), '#ffffff', k, null); // zăpadă pe bancă
}
function piata(ctx) {
  cer(ctx, '#a9d8ff', '#eef8ff', 660);
  forma(ctx, drept(-40, 640, W + 80, 300), '#d9c7a6', k, null);
  for (let x = -40; x < W + 40; x += 80) forma(ctx, drept(x, 640 + ((x / 80) % 2) * 40, 80, 40), '#cbb792', k, null);
  const taraba = (x, c1, c2) => {
    forma(ctx, drept(x, 400, 300, 240, 6), '#f6efe0', k, '#a8743f', 3);
    for (let i = 0; i < 6; i++) forma(ctx, `M${x - 10 + i * 53} 340L${x + 43 + i * 53} 340L${x + 43 + i * 53} 400Q${x + 16 + i * 53} 420 ${x - 10 + i * 53} 400Z`, i % 2 ? c1 : c2, k, '#1b2a5e', 2);
    forma(ctx, drept(x + 20, 520, 260, 30, 4), '#c47a3d', k, '#8a5129', 3);
    for (let i = 0; i < 6; i++) forma(ctx, cerc(x + 45 + i * 42, 508, 14), ['#e86a4a', '#f6c21c', '#3f9b54'][i % 3], k, '#1b2a5e', 2);
  };
  taraba(40, '#e86a4a', '#ffffff');
  taraba(1240, '#3f9b54', '#ffffff');
  // taraba-pușculiță a lui Banu (la mijloc, în spatele tejghelei; tejgheaua e recuzită, în față)
  forma(ctx, drept(560, 360, 480, 300, 10), '#fbe3a0', k, '#a8743f', 3);
  forma(ctx, elipsa(800, 500, 200, 140), '#f6c445', k, '#1b2a5e', 4);
  forma(ctx, elipsa(1000, 500, 36, 30), '#f6a6a0', k, '#1b2a5e', 4);
  forma(ctx, cerc(990, 492, 5) + cerc(1010, 492, 5), '#1b2a5e', k, null);
  forma(ctx, drept(740, 368, 120, 14, 7), '#1b2a5e', k, null); // fanta pușculiței
  for (const s of [-1, 1]) forma(ctx, `M${800 + s * 110} 384L${800 + s * 150} 330L${800 + s * 160} 400Z`, '#f6a6a0', k, '#1b2a5e', 4);
}

export function deseneazaFundal(ctx, loc, tt) {
  (LOCURI_DESEN[loc] || LOCURI_DESEN.poienita).deseneaza(ctx, tt);
}

// ------------------------------------------------------------------ recuzita
const FETE_CARTONAS = { vesel: '#ffd21f', trist: '#6aa8ff', suparat: '#f2604f' };
function castel(ctx, x, y, stare, p, din) {
  const moale = stare === 'inmuiat' ? (din === 'inmuiat' ? 1 : p) : 0;
  const s = stare === 'nou' ? 1.35 : 1;
  const turnuri = stare === 'doua' ? [-50, 50] : [-60, 0, 60];
  forma(ctx, `M${x - 110 * s} ${y}L${x - 100 * s} ${y - 60 * s}L${x + 100 * s} ${y - 60 * s}L${x + 110 * s} ${y}Z`, '#e9bf6a', k, '#b8893f', 4);
  for (const [i, dx] of turnuri.entries()) {
    const hh = (i === 1 ? 120 : 95) * s;
    const inc = moale * (i - 1 || 1) * 18;
    forma(ctx, `M${x + dx * s - 22 * s} ${y - 58 * s}L${x + dx * s - 20 * s + inc} ${y - hh + moale * 30}L${x + dx * s + 20 * s + inc} ${y - hh + moale * 30}L${x + dx * s + 22 * s} ${y - 58 * s}Z`, '#f0cb7e', k, '#b8893f', 4, true);
    if (!moale) for (const q of [-14, 0, 14]) forma(ctx, drept(x + dx * s + q * s - 5 * s, y - hh - 10 * s, 10 * s, 12 * s, 2), '#f0cb7e', k, '#b8893f', 3, true);
    if (stare === 'nou' && i === 1) forma(ctx, `M${x - 26} ${y - hh - 14}c0 -14 14 -20 26 -12c8 -16 32 -12 34 4c12 0 16 12 8 18Z`, '#e3c27a', k, '#b8893f', 3, true); // norul de nisip, pentru Bombănel
  }
  forma(ctx, drept(x - 14 * s, y - 34 * s, 28 * s, 34 * s, 12 * s), '#c99a4a', k, null, 0, true);
}
function cartonas(ctx, x, y, fata, ales, tt) {
  if (ales) { ctx.globalAlpha = 0.35 + 0.15 * Math.sin(tt * 4); forma(ctx, cerc(x, y, 62), '#fff6a8', k, null); ctx.globalAlpha = 1; }
  forma(ctx, cerc(x, y, 46), '#ffffff', k, '#1b2a5e', 5);
  forma(ctx, cerc(x, y, 38), FETE_CARTONAS[fata] || '#ffd21f', k, null);
  forma(ctx, cerc(x - 13, y - 8, 5), '#1b2a5e', k, null);
  forma(ctx, cerc(x + 13, y - 8, 5), '#1b2a5e', k, null);
  const gura = fata === 'vesel' ? `M${x - 18} ${y + 8}Q${x} ${y + 26} ${x + 18} ${y + 8}` : fata === 'trist' ? `M${x - 16} ${y + 20}Q${x} ${y + 6} ${x + 16} ${y + 20}` : `M${x - 16} ${y + 16}L${x + 16} ${y + 16}`;
  forma(ctx, gura, null, k, '#1b2a5e', 5, true);
  if (fata === 'suparat') forma(ctx, `M${x - 22} ${y - 22}L${x - 6} ${y - 15}M${x + 22} ${y - 22}L${x + 6} ${y - 15}`, null, k, '#1b2a5e', 5, true);
}
function ghiocel(ctx, x, y, deschis) {
  forma(ctx, `M${x} ${y}Q${x - 4} ${y - 40} ${x + 8} ${y - 56}`, null, k, '#2f7a40', 5, true);
  forma(ctx, `M${x - 3} ${y}Q${x - 22} ${y - 26} ${x - 10} ${y - 44}`, null, k, '#3f9b54', 6, true);
  const o = deschis;
  for (const s of [-1, 0, 1]) forma(ctx, `M${x + 8} ${y - 54}Q${x + 8 + s * (4 + o * 12)} ${y - 46} ${x + 8 + s * (2 + o * 8)} ${y - 30 + o * 2}Q${x + 8} ${y - 36} ${x + 8} ${y - 54}Z`, '#ffffff', k, '#9fb5cc', 2, true);
}
let MINI = {};
/** Miniatura unui loc (pentru „pozele” de ordonat și lista de episoade), desenată o dată. */
export function miniatura(loc, w = 160, hh = 90) {
  const cheie = `${loc}:${w}`;
  if (MINI[cheie]) return MINI[cheie];
  const c = globalThis.document?.createElement('canvas');
  if (!c) return null;
  c.width = w;
  c.height = hh;
  const x = c.getContext('2d');
  x.scale(w / W, hh / H);
  deseneazaFundal(x, loc, 0);
  return (MINI[cheie] = c);
}
const ORDINE_AMESTECAT = ['piata', 'biblioteca', 'parc', 'casa-ursi'];
const ORDINE_BUNA = ['biblioteca', 'casa-ursi', 'parc', 'piata'];
function poze(ctx, x, y, stare, p, tt) {
  const n = 4;
  const w = 220;
  const gap = 30;
  const pozX = (i) => x + (i - (n - 1) / 2) * (w + gap);
  const din = stare === 'ordonat' ? ORDINE_AMESTECAT : ORDINE_BUNA;
  for (let i = 0; i < n; i++) {
    const loc = ORDINE_BUNA[i];
    const xa = pozX(ORDINE_AMESTECAT.indexOf(loc));
    const xb = pozX(i);
    // una câte una, în ordine (câte un „clic” la fiecare)
    const pi = stare === 'ordonat' ? Math.max(0, Math.min(1, p * n - i)) : 0;
    const e = pi < 0.5 ? 2 * pi * pi : 1 - (-2 * pi + 2) ** 2 / 2;
    const xx = xa + (xb - xa) * e;
    const yy = y - Math.sin(Math.PI * pi) * 40;
    forma(ctx, drept(xx - w / 2 - 8, yy - 70, w + 16, 140, 14), '#ffffff', k, '#1b2a5e', 5, true);
    const m = miniatura(loc, 220, 124);
    if (m) ctx.drawImage(m, xx - w / 2, yy - 62, w, 124);
    if (stare === 'ordonat' && pi >= 1) forma(ctx, cerc(xx + w / 2 - 6, yy - 64, 16), '#3f9b54', k, '#1b2a5e', 3, true);
  }
  void din;
  void tt;
}

/** Desenează o bucată de recuzită (starea din stareLa). */
export function deseneazaRecuzita(ctx, r, tt) {
  if (!r.vizibil) return;
  const { x, y } = r;
  const s = r.s || 1;
  ctx.save();
  if (s !== 1) { ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); }
  switch (r.r) {
    case 'castel': castel(ctx, x, y, r.stare || 'trei', r.progres, r.din); break;
    case 'galeata': forma(ctx, `M${x - 22} ${y - 40}L${x + 22} ${y - 40}L${x + 16} ${y}L${x - 16} ${y}Z`, r.cul || '#e86a4a', k, '#1b2a5e', 3.5); forma(ctx, `M${x - 20} ${y - 40}Q${x} ${y - 70} ${x + 20} ${y - 40}`, null, k, '#1b2a5e', 3); break;
    case 'felinar': {
      const aprins = r.stare === 'aprins' ? (r.din === 'aprins' ? 1 : r.progres) : 0;
      forma(ctx, drept(x - 5, y - 150, 10, 150, 3), '#2f55c8', k, '#1b2a5e', 3);
      if (aprins > 0) { ctx.globalAlpha = 0.45 * aprins; forma(ctx, cerc(x, y - 168, 46), '#ffe680', k, null); ctx.globalAlpha = 1; }
      forma(ctx, drept(x - 18, y - 190, 36, 42, 10), aprins > 0.5 ? '#ffe14d' : '#cfd9ea', k, '#1b2a5e', 3.5);
      forma(ctx, `M${x - 24} ${y - 190}L${x} ${y - 208}L${x + 24} ${y - 190}Z`, '#f6c21c', k, '#1b2a5e', 3);
      break;
    }
    case 'cartonas': cartonas(ctx, x, y, r.fata, r.stare === 'ales', tt); break;
    case 'curcubeu': {
      const a = r.stare === 'aparut' || !r.stare ? (r.din == null ? 1 : r.progres) : 0;
      ctx.globalAlpha = 0.75 * a;
      for (const [i, c] of ['#f2604f', '#ffb347', '#ffe14d', '#7cd36b', '#6aa8ff', '#9b6ad6'].entries()) forma(ctx, `M${x - 260 + i * 16} ${y}A${260 - i * 16} ${200 - i * 16} 0 0 1 ${x + 260 - i * 16} ${y}`, null, k, c, 16, true);
      ctx.globalAlpha = 1;
      break;
    }
    case 'scara-curcubeu':
      for (const [i, c] of ['#f2604f', '#ffb347', '#ffe14d', '#7cd36b', '#6aa8ff'].entries()) forma(ctx, drept(x + i * 40, y - (i + 1) * 36, 44, 18, 6), c, k, '#1b2a5e', 3);
      break;
    case 'martisor':
      martisor(ctx, x - 6, y - 26, 5.5, k);
      if (r.ghiocel !== false) ghiocel(ctx, x + 18, y + 4, 1);
      break;
    case 'punct': {
      const ap = r.stare === 'aprins' ? (r.din === 'aprins' ? 1 : r.progres) : 0;
      forma(ctx, cerc(x, y, 14), ap > 0.5 ? '#ffd21f' : '#e8e2cf', k, '#1b2a5e', 3);
      if (ap > 0) { ctx.globalAlpha = 0.4 * ap; forma(ctx, cerc(x, y, 26), '#fff3a3', k, null); ctx.globalAlpha = 1; }
      break;
    }
    case 'ghem': forma(ctx, cerc(x, y - 18, 20), '#ffffff', k, '#1b2a5e', 3); forma(ctx, `M${x - 16} ${y - 28}Q${x} ${y - 10} ${x + 16} ${y - 28}M${x - 18} ${y - 14}Q${x} ${y + 2} ${x + 18} ${y - 14}`, null, k, '#e23b3b', 4); break;
    case 'tava': {
      forma(ctx, elipsa(x, y, 70, 14), '#c9c9d6', k, '#1b2a5e', 3);
      forma(ctx, `M${x - 50} ${y - 4}Q${x} ${y - 46} ${x + 50} ${y - 4}Z`, '#e8a54a', k, '#8a5129', 3);
      for (let i = 0; i < 3; i++) { const f = (tt * 0.6 + i / 3) % 1; ctx.globalAlpha = 0.5 * (1 - f); forma(ctx, `M${x - 20 + i * 20} ${y - 40 - f * 50}q8 -10 0 -20q-8 -10 0 -20`, null, k, '#ffffff', 5, true); }
      ctx.globalAlpha = 1;
      break;
    }
    case 'carte': forma(ctx, drept(x - 22, y - 30, 44, 30, 3), '#e86a4a', k, '#1b2a5e', 3); break;
    case 'ghiocel': ghiocel(ctx, x, y, r.stare === 'deschis' ? (r.din === 'deschis' ? 1 : r.progres) : 0); break;
    case 'manusa': forma(ctx, `M${x - 16} ${y}L${x - 16} ${y - 22}Q${x - 16} ${y - 30} ${x - 8} ${y - 30}L${x + 10} ${y - 30}Q${x + 18} ${y - 28} ${x + 16} ${y - 18}L${x + 16} ${y}Z`, '#e86a4a', k, '#1b2a5e', 3); break;
    case 'moneda': {
      const rot = r.mers ? Math.cos(tt * 12) : 1;
      forma(ctx, elipsa(x, y - 16, 16 * Math.max(0.25, Math.abs(rot)), 16), '#f6c21c', k, '#1b2a5e', 3, true);
      break;
    }
    case 'poze': poze(ctx, x, y, r.stare || 'amestecat', r.progres, tt); break;
    case 'masa':
      forma(ctx, drept(x - 300, y - 150, 600, 30, 8), '#c47a3d', k, '#8a5129', 4);
      forma(ctx, drept(x - 270, y - 120, 30, 120, 4), '#a8652f', k, '#8a5129', 3);
      forma(ctx, drept(x + 240, y - 120, 30, 120, 4), '#a8652f', k, '#8a5129', 3);
      break;
    case 'tejghea':
      forma(ctx, drept(x - 240, y - 170, 480, 26, 8), '#c47a3d', k, '#8a5129', 4);
      forma(ctx, drept(x - 225, y - 146, 450, 146, 8), '#2f55c8', k, '#1b2a5e', 4);
      for (let i = 0; i < 5; i++) forma(ctx, cerc(x - 180 + i * 90, y - 74, 18), '#f6c21c', k, '#1b2a5e', 3);
      break;
    case 'sclipici':
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + tt; const rr = 30 + 20 * Math.sin(tt * 3 + i); ctx.globalAlpha = 0.6; forma(ctx, cerc(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 5), '#fff3a3', k, null, 0, true); }
      ctx.globalAlpha = 1;
      break;
    default: break;
  }
  ctx.restore();
}

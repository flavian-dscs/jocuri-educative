// Literele de mână (scrisul de la școală), desenate din trăsături, în ordinea în care se scriu.
// Unități: linia de jos = 0, linia de mijloc = 1, linia de sus = 2, sub rând = −1. y crește în sus.
// Fiecare literă: w = lățimea, s = trăsăturile (căi SVG), în ordinea scrierii; fiecare trăsătură are sensul ei.

const BREVE = (x, y = 1.45) => `M${x - 0.18} ${y} C${x - 0.12} ${y - 0.25} ${x + 0.12} ${y - 0.25} ${x + 0.18} ${y}`;
const CIRC = (x, y = 1.25) => `M${x - 0.2} ${y} L${x} ${y + 0.3} L${x + 0.2} ${y}`;
const VIRG = (x, y = -0.25) => `M${x + 0.02} ${y} C${x + 0.06} ${y - 0.15} ${x} ${y - 0.3} ${x - 0.12} ${y - 0.4}`;
const PUNCT = (x, y = 1.45) => `M${x} ${y} L${x + 0.01} ${y + 0.01}`;

// ovalul din a, d, g, q (pornește de sub linia de mijloc, din dreapta, și se învârte spre stânga)
const OVAL = 'M0.78 0.82 C0.65 1.05 0.12 1.02 0.12 0.45 C0.12 0 0.62 -0.05 0.8 0.48';
const BUCLA_SUS = 'M0 0 C0.3 0.3 0.62 1.2 0.62 1.7 C0.62 2.08 0.28 2.08 0.3 1.7';

const MICI = {
  a: { w: 1.15, s: [`${OVAL} L0.82 1 L0.8 0.18 C0.8 0 0.95 -0.02 1.15 0.18`] },
  b: { w: 1.1, s: [`${BUCLA_SUS} L0.3 0.2 C0.35 -0.02 0.8 -0.02 0.82 0.5 C0.84 0.88 0.62 1.02 0.55 0.86 C0.7 0.96 0.88 0.93 1.1 0.95`] },
  c: { w: 0.95, s: ['M0.75 0.8 C0.68 1.04 0.12 1.02 0.12 0.45 C0.12 -0.02 0.55 -0.05 0.95 0.2'] },
  d: { w: 1.15, s: [`${OVAL} L0.86 2 L0.8 0.18 C0.8 0 0.95 -0.02 1.15 0.18`] },
  e: { w: 0.95, s: ['M0.02 0.25 C0.3 0.3 0.68 0.6 0.62 0.86 C0.56 1.06 0.14 0.98 0.12 0.5 C0.1 0.02 0.55 -0.05 0.95 0.2'] },
  f: { w: 0.95, s: [`${BUCLA_SUS} L0.3 -0.7 C0.3 -1.02 0.58 -0.95 0.58 -0.62 C0.58 -0.3 0.45 -0.05 0.95 0.2`] },
  g: { w: 1.1, s: [`${OVAL} L0.82 1 L0.8 -0.6 C0.78 -1.05 0.22 -1.02 0.28 -0.62 C0.34 -0.3 0.7 -0.08 1.1 0.18`] },
  h: { w: 1.25, s: [`${BUCLA_SUS} L0.28 0 C0.36 0.62 0.56 1.02 0.76 1.02 C0.96 1.02 0.92 0.6 0.9 0.25 C0.88 0 1.02 -0.02 1.25 0.18`] },
  i: { w: 0.75, s: ['M0 0 C0.14 0.12 0.3 0.6 0.36 1 L0.32 0.2 C0.32 0 0.48 -0.02 0.75 0.2', PUNCT(0.38)] },
  j: { w: 0.85, s: ['M0 0 C0.14 0.12 0.3 0.6 0.36 1 L0.34 -0.6 C0.33 -1.05 -0.12 -1.0 -0.08 -0.6 C-0.04 -0.3 0.42 -0.1 0.85 0.18', PUNCT(0.38)] },
  k: { w: 1.25, s: [`${BUCLA_SUS} L0.28 0 C0.36 0.62 0.62 1.06 0.82 0.96 C1.02 0.82 0.72 0.5 0.4 0.5 C0.7 0.48 0.86 0.3 0.9 0.15 C0.94 0 1.04 -0.02 1.25 0.18`] },
  l: { w: 0.85, s: [`${BUCLA_SUS} L0.3 0.22 C0.3 0 0.5 -0.02 0.85 0.2`] },
  m: { w: 1.75, s: ['M0 0 C0.1 0.5 0.2 0.9 0.3 1.02 C0.36 1.02 0.3 0.3 0.26 0 C0.36 0.62 0.5 1.02 0.66 1.02 C0.86 1.02 0.8 0.5 0.76 0 C0.86 0.62 1.0 1.02 1.16 1.02 C1.36 1.02 1.32 0.6 1.32 0.25 C1.32 0 1.48 -0.02 1.75 0.18'] },
  n: { w: 1.25, s: ['M0 0 C0.1 0.5 0.2 0.9 0.3 1.02 C0.36 1.02 0.3 0.3 0.26 0 C0.36 0.62 0.56 1.02 0.76 1.02 C0.96 1.02 0.92 0.6 0.9 0.25 C0.88 0 1.02 -0.02 1.25 0.18'] },
  o: { w: 1.05, s: ['M0.66 0.98 C0.4 1.06 0.12 0.86 0.12 0.45 C0.12 0 0.62 -0.04 0.72 0.5 C0.76 0.82 0.66 1.0 0.58 0.98 C0.7 0.92 0.86 0.9 1.05 0.95'] },
  p: { w: 1.2, s: ['M0 0 C0.12 0.4 0.22 0.8 0.32 1.02 L0.3 -1 L0.32 0.55 C0.42 1.02 0.88 1.06 0.88 0.5 C0.88 0.02 0.5 -0.05 0.34 0.15 C0.6 0.04 0.92 0.05 1.2 0.2'] },
  q: { w: 1.15, s: [`${OVAL} L0.82 1 L0.8 -1 C0.86 -0.6 0.96 -0.2 1.15 0.18`] },
  r: { w: 0.85, s: ['M0 0 C0.14 0.4 0.26 0.8 0.3 1.05 C0.34 0.92 0.4 0.9 0.46 0.96 C0.54 1.04 0.56 0.98 0.52 0.8 L0.5 0.2 C0.5 0 0.66 -0.02 0.85 0.2'] },
  s: { w: 0.9, s: ['M0 0 C0.2 0.38 0.34 0.78 0.4 1.02 C0.56 0.72 0.72 0.42 0.67 0.2 C0.62 -0.06 0.22 -0.05 0.18 0.14 C0.3 0.1 0.6 0.04 0.9 0.2'] },
  t: { w: 0.9, s: ['M0 0 C0.2 0.3 0.36 0.9 0.42 1.62 L0.36 0.24 C0.36 0 0.56 -0.02 0.9 0.2', 'M0.1 1.02 L0.72 1.02'] },
  u: { w: 1.25, s: ['M0 0 C0.12 0.1 0.26 0.6 0.3 1 L0.27 0.3 C0.25 -0.06 0.72 -0.06 0.82 0.5 L0.86 1 L0.83 0.2 C0.83 0 0.98 -0.02 1.25 0.18'] },
  v: { w: 1.15, s: ['M0.02 0.72 C0.12 0.95 0.3 1.06 0.32 0.82 C0.32 0.5 0.4 0.12 0.5 0 C0.65 0.3 0.84 0.78 0.86 1 C0.9 0.8 0.98 0.76 1.15 0.82'] },
  w: { w: 1.55, s: ['M0 0.72 C0.1 0.95 0.28 1.06 0.3 0.82 C0.3 0.45 0.36 0.1 0.46 0 C0.56 0.3 0.66 0.7 0.72 0.9 C0.78 0.6 0.86 0.2 0.94 0 C1.08 0.3 1.24 0.78 1.26 1 C1.3 0.8 1.38 0.76 1.55 0.82'] },
  x: { w: 1.1, s: ['M0.02 0.72 C0.12 0.96 0.36 1.06 0.46 0.62 L0.56 0.3 C0.63 0 0.82 -0.02 1.1 0.2', 'M0.86 0.98 L0.18 0'] },
  y: { w: 1.15, s: ['M0.02 0.72 C0.12 0.95 0.3 1.06 0.3 0.82 L0.27 0.3 C0.25 -0.06 0.72 -0.06 0.82 0.5 L0.86 1 L0.82 -0.6 C0.8 -1.05 0.24 -1.02 0.3 -0.62 C0.36 -0.3 0.72 -0.08 1.15 0.18'] },
  z: { w: 1.05, s: ['M0.08 0.8 C0.2 1.04 0.6 1.06 0.66 0.86 C0.7 0.62 0.36 0.3 0.12 0.04 C0.4 0.14 0.72 0.12 0.72 -0.25 C0.72 -0.75 0.32 -1.0 0.2 -0.72 C0.15 -0.5 0.6 -0.1 1.05 0.18'] },
};
MICI['ă'] = { w: MICI.a.w, s: [...MICI.a.s, BREVE(0.48)] };
MICI['â'] = { w: MICI.a.w, s: [...MICI.a.s, CIRC(0.48)] };
MICI['î'] = { w: MICI.i.w, s: [MICI.i.s[0], CIRC(0.36)] };
MICI['ș'] = { w: MICI.s.w, s: [...MICI.s.s, VIRG(0.42)] };
MICI['ț'] = { w: MICI.t.w, s: [...MICI.t.s, VIRG(0.4)] };

const MARI = {
  A: { w: 1.55, s: ['M0.1 0 C0.4 0.8 0.7 1.7 0.92 2 L1.12 0.25 C1.14 0 1.32 -0.02 1.55 0.18', 'M0.45 0.85 L1.06 0.85'] },
  B: { w: 1.35, s: ['M0.4 1.95 L0.38 0', 'M0.4 1.95 C1.25 2.1 1.32 1.12 0.5 1.05 C1.42 1.08 1.42 -0.12 0.38 0.04'] },
  C: { w: 1.4, s: ['M1.2 1.72 C1.1 2.06 0.15 2.1 0.15 1.0 C0.15 -0.1 1.0 -0.12 1.35 0.3'] },
  D: { w: 1.5, s: ['M0.4 1.95 L0.38 0', 'M0.22 1.95 C1.62 2.1 1.62 -0.12 0.2 0.04'] },
  E: { w: 1.35, s: ['M1.1 1.75 C1.0 2.06 0.3 2.06 0.3 1.6 C0.3 1.25 0.6 1.1 0.86 1.08 C0.3 1.1 0.1 0.8 0.1 0.5 C0.1 -0.06 0.9 -0.1 1.25 0.3'] },
  F: { w: 1.3, s: ['M0.2 1.95 L1.22 1.95', 'M0.68 1.95 L0.58 0.3 C0.52 0 0.3 -0.02 0.12 0.15', 'M0.36 1.0 L0.98 1.0'] },
  G: { w: 1.45, s: ['M1.15 1.72 C1.05 2.06 0.15 2.1 0.15 1.0 C0.15 -0.1 1.12 -0.12 1.15 0.7 L1.15 0.92 L0.72 0.92'] },
  H: { w: 1.5, s: ['M0.35 2 L0.3 0', 'M1.15 2 L1.1 0.25 C1.1 0 1.26 -0.02 1.5 0.18', 'M0.3 1.0 L1.12 1.0'] },
  I: { w: 1.05, s: ['M0.2 1.9 C0.5 2.06 0.82 2.06 0.76 1.8 L0.6 0.3 C0.55 0 0.35 -0.05 0.12 0.15'] },
  J: { w: 1.3, s: ['M0.3 1.95 L1.12 1.95', 'M0.82 1.95 L0.82 0.4 C0.82 -0.12 0.2 -0.12 0.15 0.35'] },
  K: { w: 1.5, s: ['M0.35 2 L0.3 0', 'M1.15 2 L0.36 0.95 L1.1 0.25 C1.2 0.05 1.3 0.04 1.5 0.15'] },
  L: { w: 1.4, s: ['M0.92 1.7 C0.92 2.1 0.4 2.06 0.45 1.6 C0.5 1.0 0.5 0.4 0.2 0.05 C0.5 0.2 0.92 -0.06 1.35 0.15'] },
  M: { w: 1.75, s: ['M0.1 0 L0.3 2 L0.75 0.6 L1.2 2 L1.36 0.25 C1.38 0 1.52 -0.02 1.72 0.15'] },
  N: { w: 1.45, s: ['M0.1 0 L0.3 2 L1.1 0.05 L1.25 2'] },
  O: { w: 1.5, s: ['M0.8 1.96 C0.25 2.0 0.1 1.4 0.1 1.0 C0.1 0.3 0.4 0 0.75 0 C1.1 0 1.36 0.4 1.36 1.0 C1.36 1.6 1.06 2.0 0.8 1.96 C0.6 1.9 0.6 1.7 0.86 1.75'] },
  P: { w: 1.35, s: ['M0.35 1.95 L0.3 0', 'M0.35 1.95 C1.42 2.1 1.42 0.9 0.35 1.0'] },
  R: { w: 1.5, s: ['M0.35 1.95 L0.3 0', 'M0.35 1.95 C1.42 2.1 1.42 0.9 0.35 1.0 C0.72 0.9 0.9 0.4 1.1 0.15 C1.2 0 1.3 0.02 1.5 0.15'] },
  S: { w: 1.35, s: ['M1.1 1.75 C1.0 2.06 0.25 2.06 0.3 1.55 C0.35 1.1 1.16 1.0 1.16 0.5 C1.16 -0.06 0.3 -0.06 0.1 0.35'] },
  T: { w: 1.45, s: ['M0.1 1.95 L1.32 1.95', 'M0.72 1.95 L0.66 0.3 C0.6 0 0.4 -0.02 0.22 0.15'] },
  U: { w: 1.5, s: ['M0.2 2 L0.2 0.6 C0.2 -0.16 1.1 -0.16 1.1 0.6 L1.1 2 L1.1 0.25 C1.1 0 1.26 -0.02 1.5 0.18'] },
  V: { w: 1.35, s: ['M0.1 2 L0.66 0 L1.22 2'] },
  W: { w: 1.9, s: ['M0.1 2 L0.5 0 L0.92 1.4 L1.34 0 L1.76 2'] },
  X: { w: 1.4, s: ['M0.15 2 L1.22 0', 'M1.22 2 L0.15 0'] },
  Y: { w: 1.35, s: ['M0.1 2 L0.66 1.0 L1.22 2', 'M0.66 1.0 L0.66 0'] },
  Z: { w: 1.45, s: ['M0.15 1.95 L1.22 1.95 L0.15 0.05 L1.28 0.05'] },
};
MARI['Ă'] = { w: MARI.A.w, s: [...MARI.A.s, BREVE(0.92, 2.45)] };
MARI['Â'] = { w: MARI.A.w, s: [...MARI.A.s, CIRC(0.92, 2.2)] };
MARI['Î'] = { w: MARI.I.w, s: [...MARI.I.s, CIRC(0.5, 2.25)] };
MARI['Ș'] = { w: MARI.S.w, s: [...MARI.S.s, VIRG(0.62)] };
MARI['Ț'] = { w: MARI.T.w, s: [...MARI.T.s, VIRG(0.62)] };

const CIFRE = {
  0: { w: 1.15, s: ['M0.58 2 C0.08 2 0.08 0 0.58 0 C1.08 0 1.08 2 0.58 2'] },
  1: { w: 1.0, s: ['M0.2 1.4 L0.75 2 L0.75 0'] },
  2: { w: 1.2, s: ['M0.15 1.55 C0.2 2.06 1.02 2.1 1.02 1.5 C1.02 1.0 0.3 0.6 0.1 0 L1.08 0'] },
  3: { w: 1.2, s: ['M0.15 1.75 C0.4 2.1 1.02 2.06 1.02 1.55 C1.02 1.15 0.72 1.05 0.46 1.05 C0.82 1.05 1.06 0.85 1.06 0.5 C1.06 -0.1 0.3 -0.1 0.1 0.3'] },
  4: { w: 1.3, s: ['M0.82 2 L0.1 0.7 L1.18 0.7', 'M0.88 1.3 L0.88 0'] },
  5: { w: 1.2, s: ['M1.02 2 L0.32 2 L0.22 1.15 C0.5 1.35 1.06 1.3 1.06 0.65 C1.06 -0.06 0.35 -0.1 0.1 0.25'] },
  6: { w: 1.15, s: ['M0.96 1.9 C0.4 2.1 0.1 1.4 0.1 0.7 C0.1 0 1.0 -0.1 1.0 0.6 C1.0 1.2 0.3 1.2 0.12 0.7'] },
  7: { w: 1.2, s: ['M0.1 2 L1.06 2 L0.45 0'] },
  8: { w: 1.15, s: ['M0.96 1.65 C0.96 2.1 0.15 2.1 0.15 1.6 C0.15 1.1 1.0 1.0 1.0 0.5 C1.0 -0.1 0.1 -0.1 0.1 0.5 C0.1 1.0 0.96 1.15 0.96 1.65'] },
  9: { w: 1.15, s: ['M0.96 1.4 C0.8 1.0 0.1 1.0 0.1 1.45 C0.1 2.1 0.96 2.1 0.96 1.4 L0.9 0'] },
};

export const GLIFE = { ...MICI, ...MARI, ...CIFRE };

// fiecare trăsătură, ca listă de puncte la distanțe mici (în unitățile literei)
const cache = new Map();
export function puncte(ch) {
  if (cache.has(ch)) return cache.get(ch);
  const g = GLIFE[ch];
  if (!g) return null;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const r = g.s.map((d) => {
    svg.setAttribute('d', d);
    const L = svg.getTotalLength();
    const n = Math.max(2, Math.ceil(L / 0.02));
    const p = [];
    for (let i = 0; i <= n; i++) {
      const q = svg.getPointAtLength((L * i) / n);
      p.push([q.x, q.y]);
    }
    return { p, L };
  });
  const rez = { w: g.w, t: r };
  cache.set(ch, rez);
  return rez;
}

// desenează litera la (x, baza), cu u pixeli pe unitate. parte = 0..1 (pentru animație)
export function deseneaza(cx, ch, x, baza, u, { latime = 8, culoare = '#1d2a4a', dash = null, parte = 1 } = {}) {
  const g = puncte(ch);
  if (!g) return;
  const total = g.t.reduce((s, t) => s + t.L, 0);
  let ramas = total * parte;
  cx.save();
  cx.strokeStyle = culoare;
  cx.lineWidth = latime;
  cx.lineCap = 'round';
  cx.lineJoin = 'round';
  if (dash) cx.setLineDash(dash);
  for (const t of g.t) {
    if (ramas <= 0) break;
    const k = Math.min(t.p.length - 1, Math.ceil(((t.p.length - 1) * ramas) / t.L));
    ramas -= t.L;
    cx.beginPath();
    for (let i = 0; i <= k; i++) {
      const [a, b] = t.p[i];
      if (i === 0) cx.moveTo(x + a * u, baza - b * u);
      else cx.lineTo(x + a * u, baza - b * u);
    }
    if (k === 0) cx.lineTo(x + t.p[0][0] * u + 0.1, baza - t.p[0][1] * u);
    cx.stroke();
  }
  cx.restore();
}

// punctul de pornire (verde, cu numărul trăsăturii) și săgeți pe direcția scrisului
export function ajutor(cx, ch, x, baza, u, { sageti = true, marime = 1 } = {}) {
  const g = puncte(ch);
  if (!g) return;
  cx.save();
  const R = Math.max(7, u * 0.1) * marime;
  g.t.forEach((t, nr) => {
    const P = (i) => [x + t.p[i][0] * u, baza - t.p[i][1] * u];
    // săgeți la fiecare ~0.55 unități, dar nu chiar la început
    if (sageti && t.L > 0.08) {
      const n = t.p.length - 1;
      const pas = Math.max(1, Math.round((Math.max(0.55, 45 / u) / t.L) * n));
      for (let i = Math.round(pas * 0.8); i < n - 2; i += pas) {
        const [ax, ay] = P(Math.max(0, i - 2));
        const [bx, by] = P(Math.min(n, i + 2));
        const ang = Math.atan2(by - ay, bx - ax);
        const [px, py] = P(i);
        const s = R * 1.05;
        cx.save();
        cx.translate(px, py);
        cx.rotate(ang);
        cx.fillStyle = '#e4572e';
        cx.strokeStyle = '#fff';
        cx.lineWidth = 2;
        cx.beginPath();
        cx.moveTo(s, 0);
        cx.lineTo(-s * 0.7, s * 0.75);
        cx.lineTo(-s * 0.35, 0);
        cx.lineTo(-s * 0.7, -s * 0.75);
        cx.closePath();
        cx.stroke();
        cx.fill();
        cx.restore();
      }
    }
    const [sx, sy] = P(0);
    cx.fillStyle = '#2f9e44';
    cx.strokeStyle = '#fff';
    cx.lineWidth = 2.5;
    cx.beginPath();
    cx.arc(sx, sy, R, 0, Math.PI * 2);
    cx.fill();
    cx.stroke();
    if (g.t.length > 1) {
      cx.fillStyle = '#fff';
      cx.font = `800 ${Math.round(R * 1.3)}px Nunito, Arial, sans-serif`;
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillText(String(nr + 1), sx, sy + 1);
    }
  });
  cx.restore();
}

export const latimeGlifa = (ch) => GLIFE[ch]?.w || 1;

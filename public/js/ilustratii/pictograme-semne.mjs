// Pictograme (semne): vezi pictograma.mjs. Cheia e emoji-ul; desen(o) întoarce SVG centrat în (0, 0), în pătratul -50…50.
// Culori, inimi, cifre și litere pe plăcuțe, săgeți și semne, vremea, orașul și ceasurile.
// Stilul e al cărții (README.md): forme plate și rotunde, umbră blândă, o pată mică de lumină, fără contur negru gros.
// Text doar pe plăcuțele cu cifre și litere (și semnul întrebării / al exclamării).
import { uid } from './baza.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const rad = (g) => (g * Math.PI) / 180;

/** Deschide (t > 0, spre alb) sau închide (t < 0, spre maro închis) o culoare #rrggbb. */
function nuanta(hex, t) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const tinta = t > 0 ? [255, 255, 255] : [42, 26, 16];
  const a = Math.abs(t);
  return '#' + c.map((v, i) => Math.round(v + (tinta[i] - v) * a).toString(16).padStart(2, '0')).join('');
}
const lum = (cx, cy, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const umb = (d, op = 0.16) => `<path d="${d}" fill="#000" opacity="${op}"/>`;
/** Umbra unui desen întreg: același desen, închis la culoare, puțin mai jos și la dreapta. */
const umbraDe = (fn, op = 0.16, dx = 3, dy = 4) => `<g transform="translate(${dx} ${dy})" opacity="${op}">${fn('#000')}</g>`;

const FONT = "Nunito, 'Arial Rounded MT Bold', Arial, sans-serif";
const scris = (t, { x = 0, y = 0, fs = 56, c = '#fff', umbra = 0.22 } = {}) =>
  `<text x="${x}" y="${y + 3}" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="#000" opacity="${umbra}">${t}</text>` +
  `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-weight="900" font-size="${fs}" fill="${c}">${t}</text>`;

const C = {
  rosu: '#e5483d', portocaliu: '#f28c28', galben: '#f7c934', verde: '#4fae4e', albastru: '#3d8fd9',
  mov: '#8e5cc7', maro: '#8b5a2b', alb: '#fbfaf6', negru: '#2a1a10', margine: '#cfc7ba',
};

// ------------------------------------------------------------------ culori
/** Un cerc lucios de o culoare. */
function cerc(c, r = 40) {
  const a = r1(r * 0.707);
  const alb = c === C.alb;
  return `<circle cx="0" cy="0" r="${r}" fill="${c}"${alb ? ` stroke="${C.margine}" stroke-width="2.5"` : ''}/>`
    + umb(`M${a} ${-a} A${r} ${r} 0 0 1 ${-a} ${a} A${r1(r * 1.3)} ${r1(r * 1.3)} 0 0 0 ${a} ${-a} Z`, alb ? 0.08 : 0.17)
    + lum(r1(-r * 0.38), r1(-r * 0.42), r1(r * 0.26), r1(r * 0.15), c === C.negru ? 0.3 : 0.5, -40)
    + `<circle cx="${r1(-r * 0.12)}" cy="${r1(-r * 0.62)}" r="${r1(r * 0.06)}" fill="#fff" opacity=".5"/>`;
}
/** Un pătrat rotunjit, lucios. */
function patrat(c) {
  const alb = c === C.alb;
  return `<rect x="-38" y="-38" width="76" height="76" rx="16" fill="${c}"${alb ? ` stroke="${C.margine}" stroke-width="2.5"` : ''}/>`
    + umb('M38 -20 V22 A16 16 0 0 1 22 38 H-24 Q30 32 38 -20 Z', alb ? 0.08 : 0.17)
    + lum(-20, -24, 11, 6, c === C.negru ? 0.3 : 0.5, -30);
}
/** Triunghiul roșu, cu colțuri rotunjite. */
const triunghi = (c) => `<path d="M0 -34 L37 30 H-37 Z" fill="${c}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>`
  + umb('M3 -29 L40 31 Q39 35 34 35 H18 Q22 8 3 -29 Z', 0.15) + lum(-8, -6, 7, 4, 0.5, -60);

// ------------------------------------------------------------------ inimi
const INIMA = 'M0 36 C-8 30 -44 8 -44 -14 C-44 -31 -32 -40 -20 -40 C-10 -40 -3 -34 0 -26 C3 -34 10 -40 20 -40 C32 -40 44 -31 44 -14 C44 8 8 30 0 36 Z';
const INIMA_UMBRA = 'M44 -14 C44 8 8 30 0 36 C14 24 36 6 37 -14 C38 -28 30 -37 22 -40 C34 -39 44 -30 44 -14 Z';
function inima(c, s = 1) {
  const alb = c === C.alb;
  return `<g transform="translate(0 2) scale(${s})"><path d="${INIMA}" fill="${c}"${alb ? ` stroke="${C.margine}" stroke-width="2.5"` : ''}/>`
    + umb(INIMA_UMBRA, alb ? 0.08 : 0.18)
    + lum(-24, -22, 9, 5.5, c === C.negru ? 0.3 : 0.55, -40) + `<circle cx="-12" cy="-31" r="2.4" fill="#fff" opacity=".5"/></g>`;
}
const STANGA = 'M0 -26 L-7 -12 L3 0 L-5 14 L0 36 C-8 30 -44 8 -44 -14 C-44 -31 -32 -40 -20 -40 C-10 -40 -3 -34 0 -26 Z';
const DREAPTA = 'M0 -26 C3 -34 10 -40 20 -40 C32 -40 44 -31 44 -14 C44 8 8 30 0 36 L-5 14 L3 0 L-7 -12 Z';

// ------------------------------------------------------------------ plăcuțe cu cifre și litere
/** O plăcuță rotunjită, cu marginea de jos mai închisă (ca o piesă de joc). */
const placa = (c, interior) => `<rect x="-40" y="-36" width="80" height="80" rx="17" fill="${nuanta(c, -0.3)}"/>`
  + `<rect x="-40" y="-42" width="80" height="80" rx="17" fill="${c}"/>${lum(-20, -32, 12, 4.5, 0.45, -8)}${interior}`;
const CIFRE = {
  0: ['#7d8fa8', '#fff'], 1: ['#e5483d', '#fff'], 2: ['#f28c28', '#fff'], 3: ['#f7c934', '#6b3f12'], 4: ['#4fae4e', '#fff'],
  5: ['#3d8fd9', '#fff'], 6: ['#8e5cc7', '#fff'], 7: ['#e0609a', '#fff'], 8: ['#2fa3a0', '#fff'], 9: ['#a8763e', '#fff'], 10: ['#5b6fd6', '#fff'],
};
const cifra = (n) => {
  const [c, t] = CIFRE[n];
  return placa(c, scris(String(n), { y: -2, fs: n === 10 ? 46 : 60, c: t, umbra: t === '#fff' ? 0.22 : 0.1 }));
};
const litera = (l, c) => placa(c, scris(l, { y: -2, fs: 58 }));

// ------------------------------------------------------------------ săgeți
/** O săgeată plină (poligon), cu colțurile rotunjite de un contur de aceeași culoare. */
const poligon = (pt, c) => `<path d="M${pt.map((p) => p.join(' ')).join(' L')} Z" fill="${c}" stroke="${c}" stroke-width="8" stroke-linejoin="round"/>`;
const sageataSus = (c) => poligon([[0, -36], [32, -4], [12, -4], [12, 34], [-12, 34], [-12, -4], [-32, -4]], c);
const sageataDubla = (c) => poligon([[-40, 0], [-15, -25], [-15, -9], [15, -9], [15, -25], [40, 0], [15, 25], [15, 9], [-15, 9], [-15, 25]], c);
const cuUmbra = (fn, c, extra = '') => umbraDe(fn) + fn(c) + extra;

/** Vârful unei săgeți la capătul (x, y), în direcția (dx, dy). */
function varf(x, y, dx, dy, c, l = 17, w = 14) {
  const m = Math.hypot(dx, dy); dx /= m; dy /= m;
  const nx = -dy, ny = dx;
  const p = [[x + dx * l, y + dy * l], [x + nx * w - dx * 2, y + ny * w - dy * 2], [x - nx * w - dx * 2, y - ny * w - dy * 2]];
  return `<path d="M${p.map((q) => q.map(r1).join(' ')).join(' L')} Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
}
/** Un arc de cerc cu vârf de săgeată, în sensul acelor de ceas, de la unghiul a0 la a1 (grade). */
function arcSageata(r, a0, a1, c, w = 12) {
  const p = (a) => [r1(r * Math.cos(rad(a))), r1(r * Math.sin(rad(a)))];
  const [x0, y0] = p(a0); const [x1, y1] = p(a1);
  return `<path d="M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
    + varf(x1, y1, -Math.sin(rad(a1)), Math.cos(rad(a1)), c);
}
const linie = (d, c, w = 12) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ------------------------------------------------------------------ vremea
/** Un nor pufos, din cercuri, cu partea de jos mai închisă. */
function nor(cx, cy, s, c = '#f4f8fc', umbra = '#c9d8e8') {
  const cercuri = [[-22, 6, 13], [-8, -6, 17], [10, -3, 14], [22, 7, 11], [0, 9, 13]];
  const f = (col, dy) => cercuri.map(([x, y, r]) => `<circle cx="${x}" cy="${y + dy}" r="${r}" fill="${col}"/>`).join('');
  return `<g transform="translate(${cx} ${cy}) scale(${s})">${f(umbra, 3)}${f(c, 0)}${lum(-11, -13, 7, 3.5, 0.7, -20)}</g>`;
}
const raze = (cx, cy, r0, r1_, n, c, w = 5) => Array.from({ length: n }, (_, i) => {
  const a = rad((360 / n) * i - 90);
  return `<line x1="${r1(cx + Math.cos(a) * r0)}" y1="${r1(cy + Math.sin(a) * r0)}" x2="${r1(cx + Math.cos(a) * r1_)}" y2="${r1(cy + Math.sin(a) * r1_)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
}).join('');
const picatura = (x, y, s = 1, c = '#5aa9e6') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -8 Q6 0 6 4 A6 6 0 0 1 -6 4 Q-6 0 0 -8 Z" fill="${c}"/>`;
const stea = (x, y, r, c = '#ffe98a', op = 1) => `<path d="M${x} ${r1(y - r)} Q${x} ${y} ${r1(x + r)} ${y} Q${x} ${y} ${x} ${r1(y + r)} Q${x} ${y} ${r1(x - r)} ${y} Q${x} ${y} ${x} ${r1(y - r)} Z" fill="${c}" opacity="${op}"/>`;

/** Un oraș pe o plăcuță rotunjită: cerul (gradient), ce e pe cer, blocurile cu ferestre. */
function oras({ sus, jos, cer = '', bloc, bloc2, fereastra, aprinse = 0.6 }) {
  const id = uid('or');
  const blocuri = [[-42, 22, 30], [-22, 18, 50], [-6, 20, 38], [12, 16, 56], [26, 18, 32]];
  let b = '';
  blocuri.forEach(([x, w, h], i) => {
    const y = 42 - h;
    const c = i % 2 ? bloc : bloc2;
    b += `<rect x="${x}" y="${y}" width="${w}" height="${h + 2}" fill="${c}"/>`;
    if (i === 3) b += `<rect x="${x + w / 2 - 1}" y="${y - 10}" width="2" height="10" fill="${c}"/>`;
    if (i === 1) b += `<path d="M${x} ${y} L${x + w / 2} ${y - 7} L${x + w} ${y} Z" fill="${c}"/>`;
    for (let fy = y + 6; fy < 36; fy += 9) {
      for (let fx = x + 4; fx + 4 <= x + w - 3; fx += 7) {
        const k = (fx * 7 + fy * 13 + i * 5) % 10;
        if (k / 10 < aprinse) b += `<rect x="${fx}" y="${fy}" width="4" height="5" rx="1" fill="${fereastra}"/>`;
      }
    }
  });
  return `<defs><clipPath id="${id}c"><rect x="-42" y="-42" width="84" height="84" rx="16"/></clipPath>`
    + `<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sus}"/><stop offset="1" stop-color="${jos}"/></linearGradient></defs>`
    + `<g clip-path="url(#${id}c)"><rect x="-42" y="-42" width="84" height="84" fill="url(#${id}g)"/>${cer}${b}`
    + `<rect x="-42" y="36" width="84" height="8" fill="${bloc}"/></g>`
    + lum(-24, -34, 10, 3.5, 0.3, -8);
}

// ------------------------------------------------------------------ ceasuri
function ceas(ora) {
  const marcaje = Array.from({ length: 12 }, (_, i) => {
    const a = rad(i * 30 - 90);
    const r0 = i % 3 ? 29 : 26;
    return `<line x1="${r1(Math.cos(a) * r0)}" y1="${r1(Math.sin(a) * r0)}" x2="${r1(Math.cos(a) * 32)}" y2="${r1(Math.sin(a) * 32)}" stroke="${i % 3 ? '#b9a993' : '#7a6650'}" stroke-width="${i % 3 ? 2.2 : 3.4}" stroke-linecap="round"/>`;
  }).join('');
  const aH = rad((ora % 12) * 30 - 90);
  const aM = rad(-90);
  return `<circle cx="0" cy="0" r="42" fill="#5aa0d6"/>${umb('M29.7 -29.7 A42 42 0 0 1 -29.7 29.7 A54 54 0 0 0 29.7 -29.7 Z', 0.16)}`
    + `<circle cx="0" cy="0" r="36" fill="#fffaf0"/>${umb('M25 -26 A36 36 0 0 1 -26 25 A30 30 0 0 0 25 -26 Z', 0.06)}${marcaje}`
    + `<line x1="0" y1="0" x2="${r1(Math.cos(aM) * 27)}" y2="${r1(Math.sin(aM) * 27)}" stroke="#3b4e7a" stroke-width="4.5" stroke-linecap="round"/>`
    + `<line x1="0" y1="0" x2="${r1(Math.cos(aH) * 18)}" y2="${r1(Math.sin(aH) * 18)}" stroke="#e5483d" stroke-width="6.5" stroke-linecap="round"/>`
    + `<circle cx="0" cy="0" r="4.5" fill="#2a1a10"/><circle cx="-1" cy="-1" r="1.4" fill="#fff" opacity=".6"/>${lum(-24, -26, 8, 4, 0.5, -40)}`;
}

/** Un copil mic, siluetă (pentru semnul „atenție, copii”), cu talpa în (0, 0), mergând spre dreapta. */
const copil = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="1" cy="-33" r="6.5" fill="${c}"/>`
  + `<path d="M-6 -24 Q1 -28 7 -24 L6 -10 H-5 Z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`
  + `<path d="M-3 -10 L-8 0 M4 -10 L8 0 M-5 -22 L-11 -13 M6 -22 L12 -14" stroke="${c}" stroke-width="4.5" stroke-linecap="round" fill="none"/></g>`;

const desene = {
  // ---------------------------------------------------------------- culori
  '🔴': ['cerc roșu', () => cerc(C.rosu)],
  '🟠': ['cerc portocaliu', () => cerc(C.portocaliu)],
  '🟡': ['cerc galben', () => cerc(C.galben)],
  '🟢': ['cerc verde', () => cerc(C.verde)],
  '🔵': ['cerc albastru', () => cerc(C.albastru)],
  '🟣': ['cerc mov', () => cerc(C.mov)],
  '🟤': ['cerc maro', () => cerc(C.maro)],
  '⚪': ['cerc alb', () => cerc(C.alb)],
  '⚫': ['cerc negru', () => cerc(C.negru)],
  '🟥': ['pătrat roșu', () => patrat(C.rosu)],
  '🟧': ['pătrat portocaliu', () => patrat(C.portocaliu)],
  '🟨': ['pătrat galben', () => patrat(C.galben)],
  '🟩': ['pătrat verde', () => patrat(C.verde)],
  '🟦': ['pătrat albastru', () => patrat(C.albastru)],
  '🟪': ['pătrat mov', () => patrat(C.mov)],
  '🟫': ['pătrat maro', () => patrat(C.maro)],
  '⬜': ['pătrat alb', () => patrat(C.alb)],
  '⬛': ['pătrat negru', () => patrat(C.negru)],
  '🔺': ['triunghi roșu', () => triunghi(C.rosu)],

  // ---------------------------------------------------------------- inimi
  '❤️': ['inimă roșie', () => inima(C.rosu)],
  '🧡': ['inimă portocalie', () => inima(C.portocaliu)],
  '💛': ['inimă galbenă', () => inima(C.galben)],
  '💚': ['inimă verde', () => inima(C.verde)],
  '💙': ['inimă albastră', () => inima(C.albastru)],
  '💜': ['inimă mov', () => inima(C.mov)],
  '🤎': ['inimă maro', () => inima(C.maro)],
  '🖤': ['inimă neagră', () => inima(C.negru)],
  '🤍': ['inimă albă', () => inima(C.alb)],
  '💓': ['inimă care bate', () => inima('#ef5b7a', 0.78)
    + linie('M-40 -22 Q-48 -6 -40 10 M40 -22 Q48 -6 40 10', '#f5a3b5', 5)
    + linie('M-30 -34 Q-36 -30 -38 -26 M30 -34 Q36 -30 38 -26', '#f5a3b5', 4)],
  '💔': ['inimă ruptă', () => `<g transform="translate(-5 2) rotate(-7 0 30)"><path d="${STANGA}" fill="${C.rosu}"/>${lum(-24, -22, 9, 5.5, 0.55, -40)}</g>`
    + `<g transform="translate(5 2) rotate(7 0 30)"><path d="${DREAPTA}" fill="${C.rosu}"/>${umb(INIMA_UMBRA, 0.18)}</g>`],

  // ---------------------------------------------------------------- cifre și litere
  '0️⃣': ['zero', () => cifra(0)],
  '1️⃣': ['unu', () => cifra(1)],
  '2️⃣': ['doi', () => cifra(2)],
  '3️⃣': ['trei', () => cifra(3)],
  '4️⃣': ['patru', () => cifra(4)],
  '5️⃣': ['cinci', () => cifra(5)],
  '6️⃣': ['șase', () => cifra(6)],
  '7️⃣': ['șapte', () => cifra(7)],
  '8️⃣': ['opt', () => cifra(8)],
  '9️⃣': ['nouă', () => cifra(9)],
  '🔟': ['zece', () => cifra(10)],
  '🔢': ['numere', () => placa('#3d8fd9', [['1', -16, -18, '#ffd36b'], ['2', 16, -18, '#fff'], ['3', -16, 14, '#fff'], ['4', 16, 14, '#ffd36b']]
    .map(([t, x, y, c]) => scris(t, { x, y, fs: 30, c, umbra: 0.2 })).join(''))],
  '🅰️': ['litera A', () => litera('A', '#e5483d')],
  '🅱️': ['litera B', () => litera('B', '#e5483d')],
  '🅾️': ['litera O', () => litera('O', '#e5483d')],
  '🅿️': ['litera P', () => litera('P', '#3d8fd9')],

  // ---------------------------------------------------------------- săgeți și semne
  '⬆️': ['săgeată în sus', () => cuUmbra(sageataSus, C.albastru, lum(-4, -18, 4, 9, 0.4, 45))],
  '⬇️': ['săgeată în jos', () => `<g transform="rotate(180)">${umbraDe(sageataSus, 0.16, -3, -4)}${sageataSus(C.albastru)}</g>${lum(-6, 10, 3, 9, 0.4)}`],
  '🔽': ['triunghi în jos', () => placa(C.albastru, `<path d="M-20 -14 H20 L0 16 Z" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`)],
  '↔️': ['săgeată stânga-dreapta', () => cuUmbra(sageataDubla, C.albastru, lum(-14, -4, 10, 2.5, 0.4))],
  '🔄': ['săgeți în cerc', () => `<g transform="scale(-1 1)">${umbraDe((c) => arcSageata(32, 200, 320, c, 13) + arcSageata(32, 20, 140, c, 13), 0.16, -3, 4)}`
    + `${arcSageata(32, 200, 320, C.albastru, 13)}${arcSageata(32, 20, 140, C.verde, 13)}</g>`],
  '🔁': ['din nou', () => {
    const f = (c1, c2) => linie('M-30 8 V0 Q-30 -18 -12 -18 H14', c1, 11) + varf(14, -18, 1, 0, c1, 16, 13)
      + linie('M30 -8 V0 Q30 18 12 18 H-14', c2, 11) + varf(-14, 18, -1, 0, c2, 16, 13);
    return `<g transform="scale(1.15)">${umbraDe((c) => f(c, c)) + f(C.albastru, C.verde)}</g>`;
  }],
  '🔀': ['amestecate', () => {
    const a = (c) => linie('M-38 -18 H-20 C0 -18 0 18 20 18 H22', c, 10) + varf(22, 18, 1, 0, c, 16, 13);
    const b = (c) => linie('M-38 18 H-20 C0 18 0 -18 20 -18 H22', c, 10) + varf(22, -18, 1, 0, c, 16, 13);
    return `<g transform="scale(1.12)">${umbraDe((c) => a(c) + b(c)) + a(C.portocaliu) + b(C.albastru)}</g>`;
  }],
  '🔙': ['înapoi', () => {
    const f = (c) => linie('M28 28 V6 Q28 -14 8 -14 H-12', c, 12) + varf(-12, -14, -1, 0, c, 18, 15);
    return `<g transform="scale(1.25) translate(-2 -3)">${umbraDe(f) + f(C.albastru)}</g>`;
  }],
  '🔚': ['sfârșit', () => {
    const f = (c, c2) => linie('M-38 0 H6', c, 12) + varf(6, 0, 1, 0, c, 18, 16) + `<rect x="28" y="-32" width="11" height="64" rx="5.5" fill="${c2}"/>`;
    return umbraDe((c) => f(c, c)) + f(C.albastru, '#3b4e7a');
  }],
  '✅': ['bifă verde', () => placa(C.verde, linie('M-19 -2 L-6 12 L20 -16', '#fff', 12))],
  '❌': ['greșit', () => {
    const f = (c) => linie('M-26 -26 L26 26 M26 -26 L-26 26', c, 18);
    return umbraDe(f) + f(C.rosu) + lum(-17, -17, 6, 2.5, 0.45, 45);
  }],
  '🚫': ['interzis', () => `<circle cx="3" cy="4" r="36" fill="none" stroke="#000" stroke-width="12" opacity=".14"/>`
    + `<circle cx="0" cy="0" r="36" fill="#fff" stroke="${C.rosu}" stroke-width="12"/>${linie('M-24 -24 L24 24', C.rosu, 12)}${lum(-22, -30, 7, 3, 0.5, -35)}`],
  '❓': ['semnul întrebării', () => scris('?', { y: 0, fs: 104, c: C.rosu, umbra: 0.16 })],
  '❗': ['semnul exclamării', () => scris('!', { y: 0, fs: 104, c: C.rosu, umbra: 0.16 })],
  '⚠️': ['atenție', () => `<path d="M3 -30 L43 38 H-37 Z" fill="#000" opacity=".16" stroke="#000" stroke-width="12" stroke-linejoin="round"/>`
    + `<path d="M0 -34 L40 34 H-40 Z" fill="${C.galben}" stroke="${C.galben}" stroke-width="12" stroke-linejoin="round"/>`
    + `<rect x="-5.5" y="-14" width="11" height="28" rx="5.5" fill="#3a2a14"/><circle cx="0" cy="25" r="6" fill="#3a2a14"/>${lum(-10, -6, 7, 3.5, 0.5, -60)}`],
  '🛑': ['stop', () => {
    const opt = (r, dx = 0, dy = 0) => Array.from({ length: 8 }, (_, i) => `${r1(dx + r * Math.cos(rad(22.5 + i * 45)))} ${r1(dy + r * Math.sin(rad(22.5 + i * 45)))}`).join(' L');
    return `<path d="M${opt(42, 3, 4)} Z" fill="#000" opacity=".16" stroke="#000" stroke-width="5" stroke-linejoin="round"/>`
      + `<path d="M${opt(42)} Z" fill="${C.rosu}" stroke="${C.rosu}" stroke-width="5" stroke-linejoin="round"/>`
      + `<path d="M${opt(35)} Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" opacity=".9"/>`
      + `<rect x="-24" y="-7" width="48" height="14" rx="7" fill="#fff"/>${lum(-18, -24, 9, 4, 0.4, -30)}`;
  }],
  '🚸': ['atenție, copii', () => `<rect x="-32" y="-32" width="64" height="64" rx="12" transform="translate(3 4) rotate(45)" fill="#000" opacity=".16"/>`
    + `<rect x="-32" y="-32" width="64" height="64" rx="12" transform="rotate(45)" fill="${C.galben}"/>`
    + `<rect x="-26" y="-26" width="52" height="52" rx="9" transform="rotate(45)" fill="none" stroke="#3a2a14" stroke-width="2.5" opacity=".6"/>`
    + copil(-10, 22, 1.15, '#3a2a14') + copil(12, 22, 0.9, '#3a2a14') + lum(-12, -26, 5, 2.4, 0.45, -45)],
  '♨️': ['abur cald', () => linie('M-16 -6 q-8 -8 0 -16 q8 -8 0 -16 M0 -8 q-8 -8 0 -16 q8 -8 0 -16 M16 -6 q-8 -8 0 -16 q8 -8 0 -16', '#f08a7e', 5)
    + `<path d="M-38 2 H38 Q36 38 0 38 Q-36 38 -38 2 Z" fill="${C.rosu}"/>${umb('M38 2 Q36 38 0 38 Q26 30 30 2 Z', 0.16)}`
    + `<ellipse cx="0" cy="2" rx="38" ry="6" fill="${nuanta(C.rosu, 0.25)}"/>${lum(-22, 14, 6, 3, 0.5, -20)}`],
  '〰️': ['linie ondulată', () => {
    const f = (c) => linie('M-42 0 q10.5 -20 21 0 t21 0 t21 0 t21 0', c, 9);
    return umbraDe(f) + f('#3b4e7a');
  }],

  // ---------------------------------------------------------------- vremea, cerul, orașul
  '🌬️': ['vântul care suflă', () => linie('M16 -8 H40 M18 4 H46 M16 16 H36', '#8fc1e8', 5)
    + linie('M40 -8 q6 0 6 -6', '#8fc1e8', 5) + linie('M36 16 q6 0 6 6', '#8fc1e8', 5)
    + nor(-14, 2, 1.25)
    + `<path d="M-30 -2 q3 3 6 0 M-14 -2 q3 3 6 0" stroke="#5a6b85" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-31" cy="9" r="6" fill="#f2a1a8" opacity=".6"/><circle cx="-3" cy="9" r="7.5" fill="#f2a1a8" opacity=".6"/>`
    + `<ellipse cx="6" cy="4" rx="3.6" ry="4.4" fill="#5a6b85"/>`],
  '💨': ['un fuior de aer', () => linie('M-42 -14 H-6 M-34 0 H-8 M-40 14 H-4', '#9fc3e6', 5.5)
    + `<g fill="#c6d7ea"><circle cx="12" cy="-2" r="14"/><circle cx="28" cy="-10" r="11"/><circle cx="30" cy="8" r="12"/><circle cx="12" cy="14" r="9"/></g>`
    + `<g fill="#eaf2fa"><circle cx="11" cy="-4" r="13"/><circle cx="27" cy="-12" r="10"/><circle cx="29" cy="6" r="11"/><circle cx="11" cy="12" r="8"/></g>${lum(6, -10, 5, 2.5, 0.8, -20)}`],
  '🌪️': ['vârtej', () => {
    const benzi = [[-30, 38, 0], [-18, 31, 5], [-6, 24, 8], [5, 18, 6], [15, 12, 2], [24, 8, -3], [32, 5, -5]];
    return benzi.map(([y, rx, x], i) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${i ? 7 : 8}" fill="${i % 2 ? '#a9b7cb' : '#93a3ba'}"/>`
      + `<path d="M${x - rx * 0.7} ${y - 2} q${rx * 0.7} 4 ${rx * 1.4} 0" stroke="#fff" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"/>`).join('')
      + `<circle cx="-4" cy="-19" r="2.8" fill="#3b4a60"/><circle cx="12" cy="-18" r="2.8" fill="#3b4a60"/><path d="M0 -12 q4 3 8 0" stroke="#3b4a60" stroke-width="2" fill="none" stroke-linecap="round"/>`
      + `<circle cx="-12" cy="-13" r="3" fill="#e78a7a" opacity=".45"/><circle cx="20" cy="-12" r="3" fill="#e78a7a" opacity=".45"/>`;
  }],
  '🌦️': ['soare și ploaie', () => raze(-14, -16, 23, 31, 8, '#f7c934', 4.5) + `<circle cx="-14" cy="-16" r="18" fill="#f7c934"/>${lum(-20, -23, 5, 3, 0.6, -30)}`
    + nor(8, 6, 1.2) + picatura(-6, 34) + picatura(8, 38) + picatura(22, 33)],
  '🌇': ['oraș la apus', () => oras({ sus: '#f59e6b', jos: '#fdd78c', bloc: '#7a4a6a', bloc2: '#935a7c', fereastra: '#ffd27a', aprinse: 0.35,
    cer: `<circle cx="10" cy="18" r="20" fill="#ffe07a"/><circle cx="10" cy="18" r="26" fill="#ffe07a" opacity=".35"/>` })],
  '🌆': ['oraș în amurg', () => oras({ sus: '#6a5aa8', jos: '#f0907a', bloc: '#3e3460', bloc2: '#4c4074', fereastra: '#ffd27a', aprinse: 0.55,
    cer: stea(-24, -28, 2.5, '#fff6c2', 0.8) + stea(20, -32, 2, '#fff6c2', 0.7) })],
  '🌃': ['oraș noaptea', () => oras({ sus: '#16244f', jos: '#2e4a8a', bloc: '#141f45', bloc2: '#1d2a58', fereastra: '#ffe98a', aprinse: 0.7,
    cer: `<circle cx="24" cy="-24" r="9" fill="#fff7d6"/><circle cx="28" cy="-27" r="8" fill="#16244f"/>`
      + stea(-26, -28, 3) + stea(-4, -32, 2.2) + stea(6, -18, 1.6) + stea(-30, -10, 1.6) + stea(34, -6, 1.8) })],
  '🌌': ['cerul înstelat', () => {
    const id = uid('cl');
    const puncte = [[-30, 26], [-22, 14], [-14, 8], [-6, -2], [2, -8], [10, -16], [18, -22], [26, -30], [-26, 6], [-8, 12], [6, 2], [20, -6], [-18, 24], [14, -30], [30, -14], [-34, -20], [-20, -32], [32, 20]];
    return `<defs><clipPath id="${id}"><rect x="-42" y="-42" width="84" height="84" rx="16"/></clipPath></defs><g clip-path="url(#${id})">`
      + `<rect x="-42" y="-42" width="84" height="84" fill="#141f45"/>`
      + `<ellipse cx="0" cy="0" rx="46" ry="14" transform="rotate(-45)" fill="#6a6fc0" opacity=".35"/>`
      + `<ellipse cx="0" cy="0" rx="44" ry="8" transform="rotate(-45)" fill="#c7b8f0" opacity=".3"/>`
      + `<ellipse cx="0" cy="0" rx="38" ry="4" transform="rotate(-45)" fill="#fff" opacity=".35"/>`
      + puncte.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 0.9 : 1.4}" fill="#fff" opacity="${i % 2 ? 0.7 : 0.95}"/>`).join('')
      + stea(-26, -14, 3.4) + stea(24, 14, 3) + stea(-6, -30, 2.4)
      + `<path d="M-42 34 Q-20 24 0 32 Q20 26 42 30 V44 H-42 Z" fill="#1f3a3a"/></g>${lum(-24, -34, 10, 3.5, 0.25, -8)}`;
  }],
  '🕐': ['ora unu', () => ceas(1)],
  '🕑': ['ora două', () => ceas(2)],
  '🕒': ['ora trei', () => ceas(3)],
  '🕓': ['ora patru', () => ceas(4)],
  '🕘': ['ora nouă', () => ceas(9)],
  '🕛': ['ora douăsprezece', () => ceas(12)],
};

// Un cadru nevăzut (±47): potriveste() strânge pictograma pe getBBox, care nu vede grosimea liniilor;
// așa săgețile nu se taie la margini și toate semnele au aceeași mărime în căsuță.
const CADRU = '<rect x="-47" y="-47" width="94" height="94" fill="none"/>';
export default Object.fromEntries(Object.entries(desene).map(([e, [nume, fn]]) => [e, { nume, desen: () => `<g>${CADRU}${fn()}</g>` }]));

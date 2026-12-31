// 🧼 Obiecte (al treilea set) pentru ilustrațiile poveștilor și pentru pictograme: igienă, haine, mâncare,
// școală și poștă, muzică, jucării și sport, unelte, plus câteva animale (inorog, dinozaur, ghepard, leneș, păianjen).
// Fiecare obiect e desenat într-un spațiu de lucru comod (hd unități înălțime, baza în 0,0) și micșorat la h.
// Stilul: forme plate, rotunde, umbră și lumină blânde (vezi ../README.md).
import { ochi, gura, obraji, umbra, uid } from '../baza.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

/** Deschide (t > 0, spre alb) sau închide (t < 0, spre maro închis) o culoare #rrggbb. */
function nuanta(hex, t) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const tinta = t > 0 ? [255, 255, 255] : [42, 26, 16];
  const a = Math.abs(t);
  return '#' + c.map((v, i) => Math.round(v + (tinta[i] - v) * a).toString(16).padStart(2, '0')).join('');
}
const um = (rx, ry = rx * 0.16, y = 0, x = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${r1(ry)}" fill="#000" opacity=".2"/>`;
const lum = (cx, cy, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const umb = (d, op = 0.16) => `<path d="${d}" fill="#000" opacity="${op}"/>`;

/** O piesă-obiect: desenul e făcut la înălțimea hd și micșorat la h. */
const P = (nume, loc, h, hd, fn) => ({
  nume, tip: 'obiect', loc, h,
  desen: (o) => `<g transform="scale(${+(h / hd).toFixed(3)})">${fn(o || {})}</g>`,
});

/** Starea unui personaj: la „doarme” ochii sunt mereu închiși. */
const st = (o = {}) => ({ ochi: o.poza === 'doarme' ? 'inchisi' : (o.ochi || 'deschisi'), fata: o.fata || 'zambet', poza: o.poza || 'sta', v: o.v | 0 });
/** Un personaj desenat la înălțimea hd și micșorat la h. */
const pers = (nume, h, hd, fn) => ({
  nume, tip: 'personaj', h,
  desen: (o) => `<g transform="scale(${+(h / hd).toFixed(3)})">${fn(st(o || {}))}</g>`,
});
const G = (x, y, s, c, rot = 0) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${c}</g>`;
const clip = (forma, continut) => {
  const id = uid('ob3c');
  return `<defs><clipPath id="${id}">${forma}</clipPath></defs><g clip-path="url(#${id})">${continut}</g>`;
};

/** O picătură de apă (vârful în sus). */
const pic = (x, y, s = 1, c = '#8cc4ec') => `<path d="M${r1(x)} ${r1(y - 7 * s)}C${r1(x + 5 * s)} ${r1(y - s)} ${r1(x + 4.5 * s)} ${r1(y + 4 * s)} ${r1(x)} ${r1(y + 4 * s)}C${r1(x - 4.5 * s)} ${r1(y + 4 * s)} ${r1(x - 5 * s)} ${r1(y - s)} ${r1(x)} ${r1(y - 7 * s)}Z" fill="${c}"/><ellipse cx="${r1(x - 1.5 * s)}" cy="${r1(y + 0.6 * s)}" rx="${r1(1.1 * s)}" ry="${r1(1.8 * s)}" fill="#fff" opacity=".6"/>`;
/** O sclipire cu patru colțuri. */
const stea4 = (x, y, r, c = '#f2c46d') => {
  const k = r * 0.2;
  return `<path d="M${x} ${r1(y - r)}Q${r1(x + k)} ${r1(y - k)} ${r1(x + r)} ${y}Q${r1(x + k)} ${r1(y + k)} ${x} ${r1(y + r)}Q${r1(x - k)} ${r1(y + k)} ${r1(x - r)} ${y}Q${r1(x - k)} ${r1(y - k)} ${x} ${r1(y - r)}Z" fill="${c}"/>`;
};
/** O stea cu cinci colțuri, centrată în x, y. */
const stea5 = (x, y, R, c = '#f2c46d') => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const rr = i % 2 ? R * 0.48 : R;
    p.push(`${r1(x + Math.cos(a) * rr)},${r1(y + Math.sin(a) * rr)}`);
  }
  return `<polygon points="${p.join(' ')}" fill="${c}" stroke="${c}" stroke-width="${r1(R * 0.18)}" stroke-linejoin="round"/>`;
};
/** O inimioară centrată în x, y (s = mărimea; la s = 1 are cam 28 de unități lățime). */
const inima = (x, y, s, c = '#e07a6a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-16 -2 -12 -16 0 -9C12 -16 16 -2 0 8Z" fill="${c}"/>`;

/** Cartea închisă, în picioare, cu coperta spre noi. */
const carte = (nume, c) => P(nume, 'mana', 22, 100, () => {
  const d = nuanta(c, -0.25);
  return `${um(34, 4)}<path d="M20 -94 H30 Q33 -94 33 -90 V-6 Q33 -2 29 -2 H20 Z" fill="#fff4e0"/>
<path d="M24 -84 V-12 M28 -84 V-12" stroke="#e6d6bc" stroke-width="1.2"/>
<rect x="-34" y="-98" width="62" height="98" rx="6" fill="${c}"/>${umb('M14 -98 H22 Q28 -98 28 -92 V-6 Q28 0 22 0 H14 Z', 0.12)}
<rect x="-34" y="-98" width="12" height="98" rx="5" fill="${d}"/><path d="M-24 -96 V-2" stroke="#fff" stroke-width="1.6" opacity=".3"/>
<path d="M-34 -84 H-22 M-34 -14 H-22" stroke="${nuanta(c, -0.4)}" stroke-width="3"/>
<rect x="-14" y="-82" width="34" height="22" rx="5" fill="#fff4e0"/><rect x="-10" y="-78" width="26" height="14" rx="3" fill="none" stroke="${nuanta(c, 0.3)}" stroke-width="1.4"/>
<circle cx="3" cy="-34" r="9" fill="none" stroke="${nuanta(c, 0.35)}" stroke-width="2.4"/>${stea5(3, -34, 4.5, nuanta(c, 0.45))}
${lum(-14, -90, 8, 2.5, 0.35)}`;
});

/** Difuzorul: cu unde (n), fără unde sau cu o cruce moale (sunet oprit). */
const difuzor = (nume, n, cruce = false) => P(nume, 'mana', 22, 70, () => {
  const unde = [16, 28, 40].slice(0, n).map((rr) => `<path d="M${r1(6 + rr * 0.55)} ${-34 - rr * 0.8} Q${r1(6 + rr * 1.05)} -34 ${r1(6 + rr * 0.55)} ${-34 + rr * 0.8}" stroke="#f0a36b" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
  const x = cruce ? '<path d="M20 -46 L42 -24 M42 -46 L20 -24" stroke="#e07a6a" stroke-width="6.5" stroke-linecap="round"/>' : '';
  return `<rect x="-48" y="-48" width="24" height="28" rx="6" fill="#6f8fd0"/>
<path d="M-28 -46 L-4 -64 Q4 -68 4 -60 V-8 Q4 0 -4 -4 L-28 -22 Z" fill="#8aa6e0"/>${umb('M-28 -34 L4 -34 V-8 Q4 0 -4 -4 L-28 -22 Z', 0.12)}
<path d="M-2 -58 V-10" stroke="#fff" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>${lum(-40, -42, 4, 2, 0.5)}${unde}${x}`;
});

/** Nota muzicală (o optime), cu capul în x, y. */
const nota = (x, y, c, steag = true) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="${c}" transform="rotate(-22 ${x} ${y})"/>
<rect x="${x + 9}" y="${y - 74}" width="6" height="74" rx="3" fill="${c}"/>${steag ? `<path d="M${x + 12} ${y - 74} Q${x + 16} ${y - 58} ${x + 30} ${y - 50} Q${x + 42} ${y - 40} ${x + 36} ${y - 20} Q${x + 38} ${y - 36} ${x + 24} ${y - 42} Q${x + 15} ${y - 46} ${x + 12} ${y - 54} Z" fill="${c}"/>` : ''}
${lum(x - 5, y - 4, 5, 2.6, 0.4, -22)}`;

const piese = {
  // ------------------------------------------------------------------ igienă și sănătate
  '🧼': P('săpun', 'mana', 22, 104, () => {
    const bule = [[-22, -64, 11], [6, -80, 15], [30, -58, 8], [-8, -98, 6], [26, -96, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e3f2fb" opacity=".75" stroke="#9cc8e8" stroke-width="2"/><ellipse cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.38)}" rx="${r1(r * 0.3)}" ry="${r1(r * 0.2)}" fill="#fff" opacity=".9"/>`).join('');
    return `${um(44, 5)}<rect x="-44" y="-38" width="88" height="38" rx="14" fill="#ee9db5"/>${umb('M20 -38 h10 a14 14 0 0 1 14 14 v10 a14 14 0 0 1 -14 14 h-10 z', 0.12)}
<rect x="-40" y="-46" width="80" height="22" rx="11" fill="#f6bccd"/><ellipse cx="0" cy="-35" rx="24" ry="6" fill="#e48ca6" opacity=".5"/>
${lum(-24, -40, 10, 3, 0.6)}<path d="M-36 -10 H30" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>${bule}`;
  }),

  '🪥': P('periuță de dinți', 'mana', 30, 98, () => `${um(26, 3)}<g transform="translate(0 -36) rotate(-32)">
<rect x="-52" y="-6" width="66" height="12" rx="6" fill="#8aa6e0"/><rect x="-42" y="-6" width="26" height="12" rx="6" fill="#b28fd1"/>
<path d="M10 -4.5 L24 -4 V4 L10 4.5 Z" fill="#8aa6e0"/><rect x="20" y="-6" width="34" height="11" rx="5.5" fill="#8aa6e0"/>
<rect x="24" y="-21" width="28" height="16" rx="3" fill="#f4f7fb"/><rect x="24" y="-21" width="28" height="6" rx="3" fill="#bfe0f0" opacity=".8"/>
<path d="M29 -20 v14 M34 -20 v14 M39 -20 v14 M44 -20 v14 M49 -20 v14" stroke="#c9d6e6" stroke-width="1.4"/>
<path d="M23 -22 q2 -9 10 -6 q4 -8 11 -3 q6 -6 10 1 q3 4 -1 8 H25 q-4 0 -2 0 Z" fill="#c8ecdc"/>
<path d="M27 -25 q10 -6 24 -2" stroke="#e07a6a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
${lum(-30, -2.5, 14, 1.6, 0.5)}<path d="M-50 3 H52" stroke="#000" stroke-width="2" opacity=".1"/></g>`),

  '🚿': P('duș', 'perete', 44, 102, () => {
    const p = [];
    for (let i = 0; i < 5; i++) for (const [j, y] of [[0, -42], [1, -24], [2, -6]]) if ((i + j) % 2 === 0 || j === 1) p.push(pic(14 + (i - 2) * (9 + j * 3), y, 1.1));
    return `<path d="M-40 -102 V-94 Q-40 -88 -34 -88 H6 Q14 -88 14 -80 V-76" stroke="#b8c2cc" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M-38 -100 V-94" stroke="#fff" stroke-width="2" opacity=".5"/>
<path d="M2 -78 H26 L40 -58 H-12 Z" fill="#c9d3de" stroke="#c9d3de" stroke-width="4" stroke-linejoin="round"/>${umb('M18 -78 H26 L40 -58 H28 Z', 0.12)}
<ellipse cx="14" cy="-57" rx="27" ry="5" fill="#a9b4c4"/><g fill="#7d8a9c"><circle cx="0" cy="-57" r="1.5"/><circle cx="7" cy="-56" r="1.5"/><circle cx="14" cy="-57" r="1.5"/><circle cx="21" cy="-56" r="1.5"/><circle cx="28" cy="-57" r="1.5"/></g>
${lum(8, -72, 6, 2, 0.6)}${p.join('')}`;
  }),

  '🧻': P('hârtie igienică', 'jos', 20, 90, () => `${um(36, 5)}<rect x="-30" y="-80" width="60" height="72" fill="#fbf8f2"/><ellipse cx="0" cy="-8" rx="30" ry="8" fill="#fbf8f2"/>
${umb('M14 -80 H30 V-8 A30 8 0 0 1 14 -1 Z', 0.1)}<path d="M-30 -56 Q0 -48 30 -56 M-30 -32 Q0 -24 30 -32" stroke="#ece6da" stroke-width="1.4" fill="none"/>
<path d="M-12 -73 H12 V-6 L8 -1 L4 -5 L0 -1 L-4 -5 L-8 -1 L-12 -6 Z" fill="#fff"/><path d="M-12 -73 V-6" stroke="#e3dccd" stroke-width="1.6"/>
<path d="M-11 -44 H11 M-11 -20 H11" stroke="#e3dccd" stroke-width="1.4" stroke-dasharray="2 2.5"/>
<ellipse cx="0" cy="-80" rx="30" ry="8" fill="#fff"/><ellipse cx="0" cy="-80" rx="22" ry="5.6" fill="none" stroke="#ece6da" stroke-width="1.4"/>
<ellipse cx="0" cy="-80" rx="10" ry="3.4" fill="#c48a56"/><ellipse cx="0" cy="-79.5" rx="7" ry="2.2" fill="#7c4e2b"/>${lum(-20, -60, 3, 12, 0.4)}`),

  '🚽': P('toaletă', 'jos', 48, 106, () => `${um(40, 5)}
<rect x="-44" y="-98" width="34" height="46" rx="7" fill="#eef1f6"/>${umb('M-20 -98 h3 a7 7 0 0 1 7 7 v32 a7 7 0 0 1 -7 7 h-3 z', 0.08)}
<rect x="-47" y="-104" width="40" height="9" rx="4" fill="#fff"/><ellipse cx="-27" cy="-104" rx="6" ry="2.6" fill="#a9bfe8"/>
<path d="M-32 -52 H44 Q46 -30 26 -22 Q16 -18 12 -12 L14 -2 H-18 L-16 -14 Q-32 -24 -32 -52 Z" fill="#f4f6fa"/>
${umb('M-16 -14 Q-6 -20 12 -12 L14 -2 H-18 Z', 0.08)}${umb('M30 -52 H44 Q46 -30 26 -22 Q36 -34 30 -52 Z', 0.08)}
<rect x="-22" y="-6" width="40" height="6" rx="3" fill="#dfe4ec"/>
<rect x="-36" y="-58" width="84" height="9" rx="4.5" fill="#8aa6e0"/><rect x="-36" y="-64" width="82" height="8" rx="4" fill="#a9bfe8"/>
${lum(-2, -42, 16, 3, 0.7)}${lum(-34, -90, 3, 8, 0.5)}`),

  '🩺': P('stetoscop', 'mana', 28, 100, () => `${um(16, 3, 0, 30)}
<path d="M-20 -92 Q-22 -78 -16 -66 M20 -92 Q22 -78 16 -66" stroke="#b8c2cc" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<circle cx="-20" cy="-94" r="4.5" fill="#5b6475"/><circle cx="20" cy="-94" r="4.5" fill="#5b6475"/>
<path d="M-16 -66 C-16 -38 16 -38 16 -66" stroke="#6fa8a0" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M0 -45 C0 -20 34 -40 32 -18" stroke="#6fa8a0" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M-12 -60 C-12 -48 -4 -44 0 -44" stroke="#fff" stroke-width="1.6" fill="none" opacity=".45"/>
<circle cx="32" cy="-13" r="13" fill="#b8c2cc"/><circle cx="32" cy="-13" r="9" fill="#dfe5ec"/><circle cx="32" cy="-13" r="3.4" fill="#b8c2cc"/>${lum(27, -18, 3.5, 2, 0.7)}`),

  '💊': P('pastilă', 'mana', 18, 76, () => `${um(26, 3)}<g transform="translate(0 -36) rotate(-35)">
<path d="M0 -15 H-26 a15 15 0 0 0 0 30 H0 Z" fill="#e07a6a"/><path d="M0 -15 H26 a15 15 0 0 1 0 30 H0 Z" fill="#fff4e0"/>
<path d="M-41 2 a15 13 0 0 0 15 13 H26 a15 13 0 0 0 15 -13 Q0 12 -41 2 Z" fill="#000" opacity=".12"/>
<path d="M0 -15 V15" stroke="#c95f50" stroke-width="1.6" opacity=".5"/>${lum(-20, -7, 11, 3, 0.55)}${lum(18, -7, 9, 2.6, 0.7)}</g>`),

  // ------------------------------------------------------------------ haine
  '🩳': P('pantaloni scurți', 'mana', 26, 78, () => `<path d="M-40 -64 L-48 -6 Q-48 0 -42 0 H-10 Q-4 0 -3 -6 L0 -34 L3 -6 Q4 0 10 0 H42 Q48 0 48 -6 L40 -64 Z" fill="#8aa6e0"/>
${umb('M20 -64 H40 L48 -6 Q48 0 42 0 H28 Q30 -30 20 -64 Z', 0.12)}
<path d="M-47 -10 H-4 M4 -10 H47" stroke="#6f8fd0" stroke-width="3"/><path d="M-41 -60 L-47 -14 M41 -60 L47 -14" stroke="#fff" stroke-width="3" opacity=".7"/>
<rect x="-42" y="-76" width="84" height="14" rx="4" fill="#6f8fd0"/><path d="M-38 -69 H38" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-dasharray="3 3"/>
<path d="M-3 -68 q-4 10 -8 14 M3 -68 q4 10 8 14" stroke="#fff4e0" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M-28 -56 Q-18 -54 -16 -44" stroke="#6f8fd0" stroke-width="2" fill="none"/>${lum(-30, -40, 3, 12, 0.3, 8)}`),

  '👖': P('blugi', 'mana', 40, 100, () => `<path d="M-30 -88 L-36 -4 Q-36 0 -32 0 H-10 Q-6 0 -6 -4 L0 -54 L6 -4 Q6 0 10 0 H32 Q36 0 36 -4 L30 -88 Z" fill="#5b7fbf"/>
${umb('M16 -88 H30 L36 -4 Q36 0 32 0 H22 Q24 -50 16 -88 Z', 0.13)}
<path d="M-35.5 -8 H-6.5 M6.5 -8 H35.5" stroke="#86a3d8" stroke-width="5"/>
<path d="M-28 -86 Q-16 -84 -14 -72 M28 -86 Q16 -84 14 -72" stroke="#f2c46d" stroke-width="1.5" stroke-dasharray="3 2" fill="none"/>
<path d="M0 -87 V-62 Q-2 -57 -7 -61" stroke="#3f5f9c" stroke-width="1.8" fill="none"/>
<path d="M-30 -70 L-34 -10 M30 -70 L34 -10" stroke="#f2c46d" stroke-width="1.2" stroke-dasharray="3 2" opacity=".7"/>
<rect x="-31" y="-98" width="62" height="11" rx="3" fill="#4c6eac"/><path d="M-29 -92.5 H29" stroke="#f2c46d" stroke-width="1.2" stroke-dasharray="3 2"/>
<rect x="-21" y="-99" width="3.5" height="13" rx="1" fill="#3f5f9c"/><rect x="17.5" y="-99" width="3.5" height="13" rx="1" fill="#3f5f9c"/>
<circle cx="0" cy="-92.5" r="3.2" fill="#f2c46d"/>${lum(-22, -46, 3, 16, 0.25, 4)}`),

  '🩴': P('șlapi', 'jos', 12, 86, () => {
    const talpa = 'M0 -80 C16 -80 18 -56 14 -44 C12 -34 18 -20 14 -8 C10 2 -10 2 -14 -8 C-18 -20 -12 -34 -14 -44 C-18 -56 -16 -80 0 -80 Z';
    const s = (x, a, cu, cb) => `<g transform="translate(${x} -4) rotate(${a})"><path d="${talpa}" fill="#c46f3c" transform="translate(0 3)"/><path d="${talpa}" fill="#f2b06b"/>
<path d="M0 -76 C10 -76 12 -58 9 -46" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>
<path d="M-13 -42 Q-9 -60 0 -66 Q9 -60 13 -42" stroke="${cu}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="0" cy="-66" r="4.5" fill="${cb}"/><circle cx="-1.2" cy="-67.4" r="1.4" fill="#fff" opacity=".6"/></g>`;
    return `${um(44, 4)}${s(-20, -8, '#6fa8a0', '#f2c46d')}${s(20, 8, '#6fa8a0', '#f2c46d')}`;
  }),

  '🩱': P('costum de baie', 'mana', 30, 100, () => {
    const corp = 'M-24 -100 Q-22 -78 -30 -62 Q-38 -40 -28 -24 Q-12 -18 -8 0 H8 Q12 -18 28 -24 Q38 -40 30 -62 Q22 -78 24 -100 H16 Q14 -82 0 -80 Q-14 -82 -16 -100 Z';
    const buline = [[-16, -66], [10, -70], [-4, -56], [18, -50], [-20, -40], [4, -38], [-8, -24], [14, -30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#fff4e0" opacity=".85"/>`).join('');
    return `<path d="${corp}" fill="#e07a6a"/>${clip(`<path d="${corp}"/>`, `${buline}<path d="M-40 -50 Q0 -42 40 -50 V-44 Q0 -36 -40 -44 Z" fill="#f2c46d"/>${umb('M18 -100 H40 V0 H8 Q14 -20 28 -26 Q34 -40 26 -60 Q20 -78 18 -100 Z', 0.12)}`)}
<path d="M-16 -100 Q-14 -82 0 -80 Q14 -82 16 -100" stroke="#c95f50" stroke-width="2.2" fill="none"/>${lum(-24, -48, 3, 10, 0.35, 10)}`;
  }),

  '🩲': P('slip de baie', 'mana', 16, 64, () => `<path d="M-44 -56 H44 L41 -40 Q22 -30 12 -4 Q0 2 -12 -4 Q-22 -30 -41 -40 Z" fill="#6fa8a0"/>
${umb('M24 -56 H44 L41 -40 Q22 -30 12 -4 Q6 -2 4 -3 Q16 -30 24 -56 Z', 0.13)}
<path d="M-36 -53 L-30 -36 M36 -53 L30 -36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
<rect x="-45" y="-62" width="90" height="9" rx="3" fill="#5a9088"/><path d="M-3 -56 q-3 6 -7 8 M3 -56 q3 6 7 8" stroke="#fff4e0" stroke-width="2" fill="none" stroke-linecap="round"/>
${lum(-26, -46, 8, 2.5, 0.35)}`),

  '👙': P('costum de baie din două piese', 'mana', 30, 100, () => {
    const sus = 'M-20 -100 H-14 Q0 -90 14 -100 H20 Q20 -86 28 -80 L30 -58 Q0 -52 -30 -58 L-28 -80 Q-20 -86 -20 -100 Z';
    const jos = 'M-34 -42 H34 L32 -30 Q16 -22 9 -2 Q0 2 -9 -2 Q-16 -22 -32 -30 Z';
    const b = (l) => l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#e07a6a" opacity=".8"/>`).join('');
    const vol = (y, x0, x1) => Array.from({ length: Math.round((x1 - x0) / 8) }, (_, i) => `<path d="M${x0 + i * 8} ${y} q4 6 8 0" fill="#f8d98a"/>`).join('');
    return `<path d="${sus}" fill="#f2c46d"/>${clip(`<path d="${sus}"/>`, b([[-14, -84], [10, -88], [-2, -74], [18, -70], [-20, -66], [6, -62]]) + umb('M14 -100 H40 V-50 H10 Q24 -60 20 -84 Z', 0.1))}${vol(-57, -30, 30)}
<path d="${jos}" fill="#f2c46d"/>${clip(`<path d="${jos}"/>`, b([[-20, -36], [0, -34], [20, -36], [-6, -20], [8, -14]]) + umb('M16 -42 H34 L32 -30 Q16 -22 9 -2 H4 Q14 -24 16 -42 Z', 0.1))}
<rect x="-35" y="-46" width="70" height="6" rx="3" fill="#e8b84a"/>${lum(-20, -72, 3, 7, 0.35)}`;
  }),

  '👔': P('cămașă cu cravată', 'mana', 36, 100, () => {
    const cr = 'M-4 -74 H4 L10 -30 L0 -20 L-10 -30 Z';
    return `<path d="M-30 -92 L-50 -82 Q-56 -60 -58 -36 L-42 -32 L-36 -60 V-4 Q-36 0 -32 0 H32 Q36 0 36 -4 V-60 L42 -32 L58 -36 Q56 -60 50 -82 L30 -92 Q0 -84 -30 -92 Z" fill="#dfe9f6" stroke="#dfe9f6" stroke-width="3" stroke-linejoin="round"/>
${umb('M18 -88 L30 -92 L50 -82 Q56 -60 58 -36 L42 -32 L36 -60 V-4 Q36 0 32 0 H24 Q28 -50 18 -88 Z', 0.08)}
<path d="M-58 -38 L-42 -34 M58 -38 L42 -34" stroke="#c4d4ea" stroke-width="6" stroke-linecap="round"/>
<path d="M0 -82 V0" stroke="#c4d4ea" stroke-width="1.6"/><g fill="#a9b8cc"><circle cx="0" cy="-12" r="2"/></g>
<path d="M14 -66 h14 v12 q-7 4 -14 0 z" fill="none" stroke="#c4d4ea" stroke-width="1.8"/>
<path d="M-26 -93 L0 -84 L-7 -70 Z" fill="#fff" stroke="#c4d4ea" stroke-width="1.2" stroke-linejoin="round"/><path d="M26 -93 L0 -84 L7 -70 Z" fill="#fff" stroke="#c4d4ea" stroke-width="1.2" stroke-linejoin="round"/>
<path d="${cr}" fill="#e07a6a"/>${clip(`<path d="${cr}"/>`, '<path d="M-12 -62 l24 -9 M-12 -50 l24 -9 M-12 -38 l24 -9 M-12 -26 l24 -9" stroke="#f2c46d" stroke-width="2.6"/>')}
<path d="M-6 -85 H6 L4 -74 H-4 Z" fill="#c95f50"/>${lum(-24, -60, 3, 14, 0.4, 4)}`;
  }),

  '🎽': P('maiou de sport', 'mana', 30, 100, () => {
    const d = 'M-28 -100 H-18 Q0 -80 18 -100 H28 Q28 -78 36 -68 V-4 Q36 0 32 0 H-32 Q-36 0 -36 -4 V-68 Q-28 -78 -28 -100 Z';
    return `<path d="${d}" fill="#8aa6e0"/>${clip(`<path d="${d}"/>`, `<path d="M-40 -36 L40 -86 V-66 L-40 -16 Z" fill="#f2c46d"/><path d="M-40 -8 H40 V0 H-40 Z" fill="#6f8fd0"/>${umb('M20 -100 H40 V0 H24 Q30 -50 20 -100 Z', 0.12)}`)}
<path d="M-18 -100 Q0 -80 18 -100 M-28 -100 Q-28 -78 -36 -68 M28 -100 Q28 -78 36 -68" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>
${lum(-24, -54, 3, 12, 0.35, 6)}`;
  }),

  '👡': P('sanda', 'jos', 14, 50, () => `${um(48, 4)}
<path d="M-46 -6 Q-48 -14 -38 -14 H34 Q48 -14 48 -6 Q48 0 40 0 H-40 Q-46 0 -46 -6 Z" fill="#c48a56"/><path d="M-44 -12 Q-44 -17 -38 -17 H34 Q44 -17 46 -11 Z" fill="#f2d3a6"/>
<path d="M-46 -6 H48" stroke="#a36a3d" stroke-width="2"/>
<path d="M-44 -14 Q-46 -38 -32 -40 Q-26 -40 -26 -14 Z" fill="#e07a6a"/>
<path d="M-28 -34 Q-14 -44 -2 -28" stroke="#e07a6a" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M-10 -15 Q2 -38 16 -15" stroke="#e07a6a" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M19 -15 Q30 -31 42 -15" stroke="#e07a6a" stroke-width="7" fill="none" stroke-linecap="round"/>
<rect x="-6" y="-35" width="7" height="8" rx="2" fill="#f2c46d"/>
${[0, 72, 144, 216, 288].map((g) => `<circle cx="${r1(30 + Math.cos(((g - 90) * Math.PI) / 180) * 3.6)}" cy="${r1(-25 + Math.sin(((g - 90) * Math.PI) / 180) * 3.6)}" r="2.8" fill="#fff4e0"/>`).join('')}<circle cx="30" cy="-25" r="2.2" fill="#f2c46d"/>`),

  '👞': P('pantof', 'jos', 14, 50, () => `${um(48, 4)}
<path d="M-46 -6 Q-48 -34 -36 -40 Q-26 -44 -16 -38 Q-6 -32 6 -30 Q34 -28 44 -16 Q48 -10 46 -6 Z" fill="#a36a3d"/>
${umb('M-46 -14 Q0 -10 47 -12 L46 -6 H-46 Z', 0.12)}
<path d="M-40 -38 Q-28 -46 -16 -38 Q-28 -33 -40 -38 Z" fill="#5a3a22"/>
<path d="M-46 -6 H46 Q48 0 42 0 H-42 Q-46 0 -46 -6 Z" fill="#5a3a22"/><rect x="-46" y="-9" width="16" height="9" rx="2" fill="#4a2e1a"/>
<path d="M-10 -34 l7 6 M-3 -32 l7 6 M4 -31 l7 5" stroke="#f2e6d0" stroke-width="2.2" stroke-linecap="round"/>
<path d="M22 -28 Q16 -18 22 -8" stroke="#7c4e2b" stroke-width="1.6" fill="none"/>
${lum(-28, -30, 8, 2.5, 0.35, -10)}${lum(30, -21, 8, 2.5, 0.35, 15)}`),

  '🥼': P('halat alb', 'mana', 40, 100, () => `<path d="M-28 -96 L-50 -86 Q-56 -60 -60 -24 L-46 -20 L-40 -58 L-38 -4 Q-38 0 -34 0 H34 Q38 0 38 -4 L40 -58 L46 -20 L60 -24 Q56 -60 50 -86 L28 -96 Z" fill="#f7f7f3" stroke="#f7f7f3" stroke-width="3" stroke-linejoin="round"/>
${umb('M16 -94 L28 -96 L50 -86 Q56 -60 60 -24 L46 -20 L40 -58 L38 -4 Q38 0 34 0 H24 Q30 -50 16 -94 Z', 0.09)}
<path d="M-14 -96 L0 -60 L14 -96 Z" fill="#8aa6e0"/>
<path d="M-28 -96 L-14 -96 L0 -60 L-6 -50 L-20 -74 Z" fill="#e6e9ec"/><path d="M28 -96 L14 -96 L0 -60 L6 -50 L20 -74 Z" fill="#e6e9ec"/>
<path d="M0 -60 V0 M-40 -58 L-46 -22 M40 -58 L46 -22" stroke="#d8dde4" stroke-width="1.6"/>
<g fill="#c9d3de"><circle cx="-4" cy="-44" r="2.6"/><circle cx="-4" cy="-28" r="2.6"/><circle cx="-4" cy="-12" r="2.6"/></g>
<path d="M-32 -34 h16 v14 h-16 z M16 -34 h16 v14 h-16 z" fill="none" stroke="#d8dde4" stroke-width="1.8"/>
<rect x="-32" y="-77" width="4" height="13" rx="2" fill="#e07a6a"/><rect x="-27" y="-75" width="4" height="11" rx="2" fill="#6fa8a0"/><path d="M-34 -66 h14 v10 h-14 z" fill="#eceef0"/>
<path d="M-60 -26 L-46 -22 M60 -26 L46 -22" stroke="#d8dde4" stroke-width="5" stroke-linecap="round"/>${lum(-30, -56, 3, 14, 0.5, 4)}`),

  '🕶️': P('ochelari de soare', 'mana', 12, 40, () => {
    const l = 'M-46 -32 H-6 Q-4 -32 -5 -26 Q-7 -6 -24 -4 Q-42 -4 -45 -20 Z';
    return `<path d="M-46 -30 L-53 -27 M46 -30 L53 -27" stroke="#c95f50" stroke-width="3.4" stroke-linecap="round"/>
<path d="M-6 -27 Q0 -33 6 -27" stroke="#e07a6a" stroke-width="3.6" fill="none"/>
<path d="${l}" fill="#33405f" stroke="#e07a6a" stroke-width="3.6" stroke-linejoin="round"/><path d="${l}" fill="#33405f" stroke="#e07a6a" stroke-width="3.6" stroke-linejoin="round" transform="scale(-1 1)"/>
<path d="M-38 -26 L-28 -12 M-32 -28 L-22 -14 M14 -28 L24 -14 M20 -28 L30 -14" stroke="#fff" stroke-width="2.4" opacity=".4" stroke-linecap="round"/>`;
  }),

  '⛑️': P('cască de salvator', 'jos', 24, 80, () => `${um(52, 5)}
<path d="M-44 -12 Q-46 -72 0 -74 Q46 -72 44 -12 Z" fill="#e07a6a"/>${umb('M18 -70 Q44 -62 44 -12 H26 Q32 -44 18 -70 Z', 0.14)}
<path d="M-6 -73.5 Q-8 -40 -6 -14 H6 Q8 -40 6 -73.5 Z" fill="#ef9a8a"/>
<path d="M-44 -26 Q0 -32 44 -26 V-16 Q0 -22 -44 -16 Z" fill="#f2c46d"/>
<path d="M-54 -10 Q0 -22 54 -10 Q56 -4 50 -3 Q0 -12 -50 -3 Q-56 -4 -54 -10 Z" fill="#c95f50"/>
<rect x="-10" y="-56" width="20" height="14" rx="5" fill="#fff4e0"/><circle cx="0" cy="-49" r="4.5" fill="#f2c46d"/><circle cx="-1.4" cy="-50.4" r="1.4" fill="#fff"/>
${lum(-24, -54, 9, 4, 0.4, -35)}`),

  '🥽': P('ochelari de înot', 'mana', 12, 40, () => {
    const cupa = (x) => `<ellipse cx="${x}" cy="-20" rx="17" ry="13" fill="#6fa8a0"/><ellipse cx="${x}" cy="-20" rx="12.5" ry="9" fill="#9fd3ec"/><ellipse cx="${x - 4}" cy="-24" rx="4" ry="2.4" fill="#fff" opacity=".7"/><path d="M${x - 6} -14 Q${x} -11 ${x + 8} -16" stroke="#6aa9c8" stroke-width="2" fill="none" opacity=".6"/>`;
    return `<path d="M-52 -26 Q0 -4 52 -26" stroke="#5a9088" stroke-width="6" fill="none" stroke-linecap="round"/>${cupa(-21)}${cupa(21)}<path d="M-5 -21 Q0 -26 5 -21" stroke="#5a9088" stroke-width="4" fill="none"/>`;
  }),

  // ------------------------------------------------------------------ mâncare și băutură
  '🍦': P('înghețată', 'mana', 34, 102, () => {
    const con = 'M-22 -46 H22 L2 -2 Q0 1 -2 -2 Z';
    const ins = [[-14, -58, '#e07a6a', 20], [8, -62, '#7fb38f', -30], [-4, -74, '#8aa6e0', 40], [12, -80, '#f2c46d', 10], [-16, -70, '#d99ac2', -20]].map(([x, y, c, a]) => `<rect x="${x}" y="${y}" width="6" height="2.4" rx="1.2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('');
    return `<path d="${con}" fill="#e0a85e"/>${clip(`<path d="${con}"/>`, '<path d="M-30 -60 L20 0 M-18 -60 L32 0 M-6 -60 L44 0 M-42 -60 L8 0 M30 -60 L-20 0 M18 -60 L-32 0 M6 -60 L-44 0 M42 -60 L-8 0" stroke="#c48a56" stroke-width="2"/>' + umb('M6 -46 H22 L2 -2 Z', 0.14))}
<rect x="-25" y="-51" width="50" height="9" rx="4.5" fill="#d49850"/>
<ellipse cx="0" cy="-56" rx="29" ry="10" fill="#fbecd6"/><path d="M-29 -56 A29 10 0 0 0 29 -56 Q0 -50 -29 -56 Z" fill="#ecd2b0"/>
<ellipse cx="0" cy="-68" rx="23" ry="9" fill="#fbecd6"/><path d="M-23 -68 A23 9 0 0 0 23 -68 Q0 -62 -23 -68 Z" fill="#ecd2b0"/>
<ellipse cx="0" cy="-79" rx="16" ry="8" fill="#fbecd6"/><path d="M-16 -79 A16 8 0 0 0 16 -79 Q0 -74 -16 -79 Z" fill="#ecd2b0"/>
<path d="M-9 -85 Q-2 -102 6 -98 Q4 -92 9 -85 Z" fill="#fbecd6"/>${ins}${lum(-12, -70, 6, 3, 0.6)}`;
  }),

  '🥤': P('pahar cu pai', 'mana', 32, 112, () => {
    const p = 'M-26 -74 H26 L20 -4 Q20 0 16 0 H-16 Q-20 0 -20 -4 Z';
    return `<path d="M4 -86 L12 -104 L30 -110" stroke="#8aa6e0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 -86 L12 -104 L30 -110" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round" stroke-dasharray="3 5" opacity=".8"/>
<path d="${p}" fill="#e07a6a"/>${clip(`<path d="${p}"/>`, `<path d="M-30 -54 H30 V-34 H-30 Z" fill="#fff4e0"/>${[-16, -4, 8, 20].map((x) => `<circle cx="${x}" cy="-44" r="3.4" fill="#f2c46d"/>`).join('')}${umb('M10 -74 H30 V0 H8 Q14 -40 10 -74 Z', 0.14)}`)}
<path d="M-26 -82 Q0 -94 26 -82 Z" fill="#fff"/><rect x="-30" y="-84" width="60" height="10" rx="5" fill="#fbf8f2"/><path d="M-26 -79 H26" stroke="#e3dccd" stroke-width="1.4"/>
${lum(-14, -60, 3, 12, 0.4, 4)}`;
  }),

  '🧃': P('cutie de suc', 'mana', 30, 114, () => `<path d="M18 -84 V-104 L8 -112" stroke="#d99ac2" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="-26" y="-80" width="40" height="80" rx="3" fill="#f2c46d"/><path d="M14 -80 L30 -88 V-8 L14 0 Z" fill="#d9a84a"/><path d="M-26 -80 L-10 -88 H30 L14 -80 Z" fill="#f8d98a"/>
<ellipse cx="18" cy="-84" rx="3" ry="1.4" fill="#7c4e2b"/>
<path d="M-26 -62 Q-16 -68 -6 -62 T14 -62 V-20 Q4 -14 -6 -20 T-26 -20 Z" fill="#fff4e0"/>
<circle cx="-6" cy="-40" r="13" fill="#f0a36b"/><path d="M-6 -53 Q-2 -60 6 -58 Q2 -52 -6 -53 Z" fill="#7fb38f"/><circle cx="-10" cy="-44" r="3" fill="#fff" opacity=".55"/>
<circle cx="-2" cy="-36" r="1.2" fill="#d98a4e"/><circle cx="-9" cy="-34" r="1.2" fill="#d98a4e"/>${lum(-20, -72, 3, 6, 0.4)}`),

  '🥫': P('conservă', 'jos', 22, 92, () => `${um(34, 5)}<rect x="-30" y="-84" width="60" height="78" fill="#c9d3de"/><ellipse cx="0" cy="-6" rx="30" ry="7" fill="#c9d3de"/>
<path d="M-30 -72 Q0 -64 30 -72 V-20 Q0 -12 -30 -20 Z" fill="#e07a6a"/><ellipse cx="0" cy="-44" rx="18" ry="15" fill="#fff4e0"/>
<circle cx="0" cy="-42" r="9" fill="#e5554a"/><path d="M-5 -51 L0 -55 L5 -51 L0 -49 Z" fill="#5d9e4e"/><circle cx="-3" cy="-45" r="2.4" fill="#fff" opacity=".5"/>
<path d="M-30 -78 Q0 -71 30 -78 M-30 -12 Q0 -5 30 -12" stroke="#a9b4c4" stroke-width="1.8" fill="none"/>
${umb('M14 -84 H30 V-6 A30 7 0 0 1 14 0.2 Z', 0.14)}
<ellipse cx="0" cy="-84" rx="30" ry="7" fill="#dfe5ec"/><ellipse cx="0" cy="-84" rx="25" ry="5" fill="#c9d3de"/><ellipse cx="0" cy="-84" rx="18" ry="3" fill="none" stroke="#dfe5ec" stroke-width="1.4"/>
${lum(-20, -60, 3, 14, 0.4)}`),

  '🥦': P('broccoli', 'mana', 30, 100, () => {
    const spate = [[-28, -58, 16], [28, -58, 16], [0, -92, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4e8a42"/>`).join('');
    const fata = [[-16, -76, 19], [16, -76, 19], [0, -62, 18], [-24, -60, 13], [24, -60, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d9e4e"/>`).join('');
    const boabe = [[-20, -84], [-10, -70], [6, -82], [18, -70], [-2, -56], [26, -62], [-26, -64], [10, -94], [-8, -96], [14, -54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#7fb86a"/>`).join('');
    return `<path d="M-10 0 Q-8 -24 -14 -42 L14 -42 Q8 -24 10 0 Q0 4 -10 0 Z" fill="#a8cf7a"/>${umb('M4 -42 H14 Q8 -24 10 0 Q6 2 3 2 Q8 -20 4 -42 Z', 0.12)}
<path d="M0 -30 L-18 -52 M0 -30 L18 -52 M0 -34 V-58" stroke="#a8cf7a" stroke-width="8" stroke-linecap="round"/>
${spate}${fata}${boabe}<path d="M10 -90 A19 19 0 0 1 36 -64" stroke="#000" stroke-width="4" opacity=".1" fill="none"/>${lum(-18, -88, 6, 3.5, 0.35, -30)}`;
  }),

  '🧄': P('usturoi', 'mana', 20, 98, () => `${um(32, 4)}
<path d="M-6 0 L-10 6 M0 0 L0 7 M6 0 L10 6 M-12 -2 L-18 3 M12 -2 L18 3" stroke="#c9b89a" stroke-width="2" stroke-linecap="round"/>
<path d="M0 -96 Q6 -80 10 -72 Q44 -60 40 -30 Q36 -4 0 -4 Q-36 -4 -40 -30 Q-44 -60 -10 -72 Q-6 -80 0 -96 Z" fill="#f3e9df"/>
<path d="M-40 -30 Q-36 -4 0 -4 Q36 -4 40 -30 Q20 -18 0 -18 Q-20 -18 -40 -30 Z" fill="#e2c6dc" opacity=".8"/>
${umb('M10 -72 Q44 -60 40 -30 Q36 -4 0 -4 Q26 -16 24 -40 Q22 -60 10 -72 Z', 0.1)}
<path d="M-4 -74 Q-26 -50 -14 -6 M4 -74 Q26 -50 14 -6 M0 -80 V-6" stroke="#c9a3c9" stroke-width="2.4" fill="none"/>
<path d="M-24 -56 Q-34 -40 -28 -20 M24 -56 Q34 -40 28 -20" stroke="#d6b8d6" stroke-width="2" fill="none"/>
${lum(-20, -44, 5, 12, 0.6, 15)}`),

  '🫑': P('ardei', 'mana', 24, 90, () => `${um(32, 4)}
<path d="M-30 -64 Q-42 -60 -40 -40 Q-40 -12 -26 -4 Q-18 0 -12 -6 Q-6 2 0 -2 Q6 2 12 -6 Q18 0 26 -4 Q40 -12 40 -40 Q42 -60 30 -64 Q16 -70 0 -64 Q-16 -70 -30 -64 Z" fill="#5da34e"/>
${umb('M18 -66 Q42 -64 40 -40 Q40 -12 26 -4 Q18 0 12 -6 Q28 -30 18 -66 Z', 0.14)}
<path d="M-12 -60 Q-16 -30 -12 -6 M12 -60 Q16 -30 12 -6" stroke="#3f7f3a" stroke-width="2" opacity=".5" fill="none"/>
<path d="M-13 -66 Q0 -75 13 -66 Q0 -60 -13 -66 Z" fill="#3f7f3a"/><path d="M0 -68 Q0 -80 8 -86" stroke="#4c7a34" stroke-width="6" fill="none" stroke-linecap="round"/>
${lum(-26, -42, 5, 14, 0.4, 8)}`),

  '🍆': P('vânătă', 'mana', 30, 100, () => `${um(26, 4)}<g transform="rotate(25 0 -45)">
<path d="M0 -84 C16 -84 22 -66 24 -48 C28 -20 18 -2 0 -2 C-18 -2 -28 -20 -24 -48 C-22 -66 -16 -84 0 -84 Z" fill="#7a4a8f"/>
${umb('M10 -80 C20 -72 22 -62 24 -48 C28 -20 18 -2 0 -2 C14 -20 16 -50 10 -80 Z', 0.18)}
<path d="M-14 -50 C-16 -32 -12 -18 -4 -10" stroke="#fff" stroke-width="4" fill="none" opacity=".3" stroke-linecap="round"/>
<path d="M-15 -80 Q-19 -68 -10 -64 Q-4 -72 0 -66 Q4 -72 10 -64 Q19 -68 15 -80 Q0 -90 -15 -80 Z" fill="#5d9e4e"/>
<path d="M0 -86 Q2 -96 -4 -102" stroke="#4c7a34" stroke-width="5" fill="none" stroke-linecap="round"/></g>`),

  '🫛': P('păstaie de mazăre', 'mana', 16, 60, () => {
    const boabe = [-34, -21, -8, 5, 18, 31].map((x, i) => `<circle cx="${x}" cy="${r1(-30 + Math.abs(i - 2.5) * 1.6 - 2)}" r="7.5" fill="#9ccb6e"/><circle cx="${x - 2.5}" cy="${r1(-33 + Math.abs(i - 2.5) * 1.6 - 2)}" r="2" fill="#fff" opacity=".5"/>`).join('');
    return `${um(40, 4)}<path d="M-48 -32 Q-10 -56 40 -44 Q52 -40 54 -50 Q50 -30 34 -26 Q-10 -20 -48 -32 Z" fill="#5a9a48"/>${boabe}
<path d="M-50 -32 Q-14 -18 32 -22 Q46 -24 54 -48 Q52 -14 28 -8 Q-16 0 -50 -32 Z" fill="#7fb38f"/>
${umb('M-40 -20 Q-14 -6 28 -10 Q44 -14 50 -30 Q48 -12 28 -8 Q-16 0 -40 -20 Z', 0.14)}
<path d="M-50 -32 q-6 -2 -8 -9" stroke="#5a9a48" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-36 -22 Q-8 -12 26 -16" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>`;
  }),

  '🍿': P('floricele', 'mana', 30, 100, () => {
    const g = 'M-30 -62 L30 -62 L22 0 H-22 Z';
    const dungi = [0, 1, 2, 3, 4].map((i) => `<path d="M${-30 + i * 12} -62 H${-18 + i * 12} L${r1(-13.2 + i * 8.8)} 0 H${r1(-22 + i * 8.8)} Z" fill="${i % 2 ? '#fbf8f2' : '#e07a6a'}"/>`).join('');
    const puf = [[-24, -64], [-8, -70], [8, -68], [24, -64], [-18, -80], [0, -84], [16, -80], [-6, -96], [10, -94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff6dc"/><circle cx="${x - 6}" cy="${y + 3}" r="6" fill="#fff6dc"/><circle cx="${x + 6}" cy="${y + 2}" r="6" fill="#fbecc4"/><circle cx="${x + 2}" cy="${y + 2}" r="2.4" fill="#f2c46d"/>`).join('');
    return `${um(26, 4)}${puf}${clip(`<path d="${g}"/>`, dungi + umb('M12 -62 H30 L22 0 H8 Z', 0.14))}<rect x="-32" y="-65" width="64" height="7" rx="3.5" fill="#c95f50"/>${lum(-20, -40, 3, 12, 0.35, 8)}`;
  }),

  '🍟': P('cartofi prăjiți', 'mana', 30, 100, () => {
    const cart = [[-24, -80, -12], [-18, -92, -8], [-12, -86, -5], [-8, -100, -3], [2, -94, 2], [6, -84, 0], [12, -98, 6], [20, -86, 10]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} -40)"><rect x="${x - 4}" y="${y}" width="8" height="${-40 - y}" rx="2" fill="#f2c46d"/><rect x="${x - 4}" y="${y}" width="8" height="5" rx="2" fill="#e0a64a"/><rect x="${x - 3}" y="${y + 6}" width="2" height="18" fill="#fff" opacity=".35"/></g>`).join('');
    const c = 'M-30 -58 Q0 -46 30 -58 L22 -2 Q22 0 20 0 H-20 Q-22 0 -22 -2 Z';
    return `${um(26, 4)}${cart}<path d="${c}" fill="#e07a6a"/>${clip(`<path d="${c}"/>`, umb('M12 -56 H32 L22 0 H8 Z', 0.14))}
<path d="M-30 -58 Q0 -46 30 -58" stroke="#c95f50" stroke-width="3" fill="none"/>${stea5(0, -26, 9, '#f2c46d')}${lum(-18, -38, 3, 10, 0.35, 8)}`;
  }),

  '🍴': P('furculiță și cuțit', 'mana', 30, 100, () => `${um(30, 4)}
<rect x="-20" y="-50" width="12" height="50" rx="6" fill="#6fa8a0"/><path d="M-17 -50 L-18 -60 H-10 L-11 -50 Z" fill="#c9d3de"/>
<path d="M-28 -80 Q-28 -60 -14 -60 Q0 -60 0 -80 Z" fill="#c9d3de"/>
${[-27, -19.5, -12, -4.5].map((x) => `<rect x="${x - 0.5}" y="-98" width="4.5" height="22" rx="2.25" fill="#c9d3de"/>`).join('')}
<rect x="10" y="-50" width="12" height="50" rx="6" fill="#6fa8a0"/><path d="M12 -50 V-90 Q12 -100 20 -100 Q26 -96 26 -76 Q26 -58 20 -50 Z" fill="#dfe5ec"/>
<rect x="9" y="-54" width="14" height="6" rx="2" fill="#b8c2cc"/><path d="M15 -94 V-56" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>
<path d="M-24 -76 Q-22 -66 -14 -64" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>${lum(-16, -40, 1.6, 8, 0.4)}${lum(14, -40, 1.6, 8, 0.4)}`),

  '🥢': P('bețișoare', 'mana', 30, 100, () => `${um(16, 3)}
<path d="M-18 -100 H-10 L-1 -2 H-4 Z" fill="#c48a56"/><path d="M-18 -100 H-10 L-8.6 -84 H-16.6 Z" fill="#e07a6a"/>
<path d="M10 -100 H18 L5 -2 H2 Z" fill="#d9a46c"/><path d="M10 -100 H18 L16.6 -84 H8.6 Z" fill="#e07a6a"/>
<path d="M-15 -80 L-5 -10 M13 -80 L5 -10" stroke="#fff" stroke-width="1.6" opacity=".4"/>`),

  '🍮': P('cremă de zahăr ars', 'mana', 22, 64, () => `<ellipse cx="0" cy="-8" rx="48" ry="9" fill="#d8dfe8"/><ellipse cx="0" cy="-10" rx="40" ry="6" fill="#fff"/>
<path d="M-38 -12 Q0 -2 38 -12 Q30 -5 0 -5 Q-30 -5 -38 -12 Z" fill="#b8642e" opacity=".8"/>
<path d="M-32 -12 L-24 -54 Q0 -60 24 -54 L32 -12 Q0 -4 -32 -12 Z" fill="#f2c46d"/>${umb('M10 -56 Q20 -56 24 -54 L32 -12 Q22 -9 14 -8 Q18 -30 10 -56 Z', 0.12)}
<ellipse cx="0" cy="-54" rx="24" ry="6" fill="#a8582a"/>
<path d="M-24 -54 Q-24 -44 -20 -42 Q-16 -40 -16 -48 Q-12 -38 -8 -46 Q-2 -40 2 -48 Q8 -36 12 -48 Q16 -42 20 -46 Q24 -44 24 -54 Z" fill="#b8642e"/>
${lum(-8, -56, 8, 2, 0.4)}${lum(-22, -30, 3, 10, 0.4, 10)}`),

  '🥘': P('tigaie cu mâncare', 'jos', 18, 50, () => `${um(50, 5)}
<path d="M-46 -26 Q-60 -28 -58 -20 Q-56 -14 -46 -19 Z M46 -26 Q60 -28 58 -20 Q56 -14 46 -19 Z" fill="#5a5f6e"/>
<ellipse cx="0" cy="-16" rx="48" ry="15" fill="#474b58"/><ellipse cx="0" cy="-22" rx="48" ry="15" fill="#6a7080"/>
<ellipse cx="0" cy="-23" rx="42" ry="12" fill="#f2c46d"/><ellipse cx="-6" cy="-25" rx="30" ry="7" fill="#f8d98a" opacity=".7"/>
<g fill="#e07a6a"><rect x="-30" y="-28" width="14" height="4" rx="2" transform="rotate(-20 -23 -26)"/><rect x="10" y="-20" width="14" height="4" rx="2" transform="rotate(15 17 -18)"/><rect x="-6" y="-34" width="12" height="4" rx="2" transform="rotate(5 0 -32)"/></g>
<g fill="#7fb38f"><circle cx="-14" cy="-18" r="2.6"/><circle cx="4" cy="-26" r="2.6"/><circle cx="24" cy="-28" r="2.6"/><circle cx="-26" cy="-20" r="2.6"/><circle cx="14" cy="-32" r="2.6"/></g>
<path d="M18 -30 a6 6 0 1 1 10 6" stroke="#f0a36b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-20 -32 a6 6 0 1 0 10 6" stroke="#f0a36b" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M28 -16 l10 -3 a6 6 0 0 1 -10 3 Z" fill="#fff4b0"/>${lum(-30, -33, 8, 2, 0.35, -10)}`),

  // ------------------------------------------------------------------ școală, hârtie, poștă
  '📕': carte('carte roșie', '#e07a6a'),
  '📗': carte('carte verde', '#7fb38f'),

  '🖊️': P('pix', 'mana', 26, 82, () => `${um(18, 3)}<g transform="translate(0 -42) rotate(125)">
<rect x="-40" y="-6" width="64" height="12" rx="6" fill="#8aa6e0"/><rect x="-46" y="-6.5" width="26" height="13" rx="6" fill="#6f8fd0"/>
<rect x="-40" y="-10.5" width="20" height="3.6" rx="1.8" fill="#c9d3de"/><rect x="14" y="-6" width="10" height="12" fill="#5b6475"/>
<path d="M22 -6 L38 -1.5 V1.5 L22 6 Z" fill="#dfe5ec"/><circle cx="39" cy="0" r="2" fill="#3a4152"/>
<path d="M-38 -2.5 H12" stroke="#fff" stroke-width="2" opacity=".4" stroke-linecap="round"/><path d="M-44 4 H22" stroke="#000" stroke-width="2" opacity=".1"/></g>`),

  '🏷️': P('etichetă', 'mana', 18, 64, () => `${um(30, 3)}<g transform="translate(0 -30) rotate(-18)">
<path d="M-32 0 Q-46 -18 -32 -32 Q-22 -40 -26 -28" stroke="#a36a3d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M-30 -20 H34 Q40 -20 40 -14 V14 Q40 20 34 20 H-30 L-46 0 Z" fill="#f2c46d" stroke="#f2c46d" stroke-width="3" stroke-linejoin="round"/>
${umb('M-46 0 H40 V14 Q40 20 34 20 H-30 Z', 0.1)}<rect x="-20" y="-13" width="52" height="26" rx="4" fill="none" stroke="#fff4e0" stroke-width="1.8" stroke-dasharray="4 3"/>
<circle cx="-32" cy="0" r="4.6" fill="#fff4e0"/><circle cx="-32" cy="0" r="4.6" fill="none" stroke="#c99a3a" stroke-width="1.4"/>${lum(-4, -14, 14, 2, 0.4)}</g>`),

  '💌': P('scrisoare cu inimă', 'mana', 20, 68, () => `${um(44, 4)}<rect x="-46" y="-64" width="92" height="62" rx="6" fill="#fbe7e4"/>
<path d="M-46 -60 L-8 -30 M46 -60 L8 -30" stroke="#ebbcb5" stroke-width="2" fill="none"/><path d="M-44 -4 L-4 -34 Q0 -37 4 -34 L44 -4 Z" fill="#f6d3ce"/>
<path d="M-44 -62 L-4 -30 Q0 -27 4 -30 L44 -62 Z" fill="#f8dcd7"/><path d="M-44 -62 L-4 -30 Q0 -27 4 -30 L44 -62" stroke="#ebbcb5" stroke-width="2" fill="none" stroke-linejoin="round"/>
${inima(0, -34, 1, '#e07a6a')}${lum(-4, -39, 3, 2, 0.6)}`),

  '📮': P('cutie poștală', 'jos', 56, 104, () => `${um(32, 5)}<rect x="-26" y="-11" width="52" height="11" rx="3" fill="#c95f50"/>
<path d="M-22 -10 V-74 Q-22 -98 0 -98 Q22 -98 22 -74 V-10 Z" fill="#e07a6a"/>${umb('M8 -96 Q22 -90 22 -74 V-10 H10 Q14 -60 8 -96 Z', 0.14)}
<rect x="-25" y="-78" width="50" height="7" rx="3" fill="#c95f50"/><rect x="-14" y="-64" width="28" height="7" rx="3.5" fill="#5a2a22"/><path d="M-14 -65 H14" stroke="#c95f50" stroke-width="2.4" stroke-linecap="round"/>
<rect x="-12" y="-46" width="24" height="18" rx="3" fill="#d36a5a"/><circle cx="0" cy="-37" r="2.2" fill="#a84a3c"/>
<circle cx="0" cy="-100" r="4" fill="#c95f50"/>${lum(-14, -60, 3, 20, 0.35)}`),

  '📨': P('scrisoare care sosește', 'mana', 20, 68, () => `<path d="M-58 -42 H-44 M-62 -30 H-42 M-56 -18 H-44" stroke="#8aa6e0" stroke-width="3.6" stroke-linecap="round"/>
<g transform="rotate(-12 0 -34)"><rect x="-34" y="-58" width="80" height="50" rx="6" fill="#fff4e0"/>
<path d="M-32 -10 L-4 -32 M44 -10 L16 -32" stroke="#e6d6bc" stroke-width="2" fill="none"/><path d="M-32 -56 L6 -30 L44 -56" stroke="#d8c4a4" stroke-width="2.6" fill="none" stroke-linejoin="round"/>
<rect x="28" y="-54" width="12" height="14" rx="1.5" fill="#e07a6a"/><rect x="31" y="-51" width="6" height="8" rx="1" fill="#f6b3a8"/>
${umb('M-34 -18 H46 V-14 Q46 -8 40 -8 H-28 Q-34 -8 -34 -14 Z', 0.08)}</g>`),

  '📬': P('cutie de scrisori', 'jos', 50, 114, () => `${um(26, 4)}<rect x="-6" y="-62" width="12" height="62" fill="#a36a3d"/><rect x="2" y="-62" width="4" height="62" fill="#000" opacity=".15"/>
<path d="M26 -78 V-114" stroke="#c9963a" stroke-width="4" stroke-linecap="round"/><path d="M28 -114 H48 Q50 -108 48 -102 H28 Z" fill="#e07a6a"/>
<path d="M-30 -98 H24 Q38 -98 38 -84 V-58 H-30 Z" fill="#8aa6e0"/>${umb('M-30 -68 H38 V-58 H-30 Z', 0.14)}<circle cx="26" cy="-78" r="3" fill="#6f8fd0"/>
<path d="M-44 -58 V-80 Q-44 -98 -30 -98 Q-16 -98 -16 -80 V-58 Z" fill="#a9bfe8"/><rect x="-37" y="-82" width="14" height="5" rx="2.5" fill="#6f8fd0"/>
<rect x="-44" y="-92" width="22" height="14" rx="2" fill="#fff" transform="rotate(-14 -33 -85)"/><path d="M-42 -90 l9 6 l9 -8" stroke="#d8c4a4" stroke-width="1.4" fill="none" transform="rotate(-14 -33 -85)"/>
${lum(-4, -92, 18, 2.4, 0.4)}`),

  '🎟️': P('bilet', 'mana', 18, 60, () => {
    const b = 'M-44 -24 H44 V-6 A6 6 0 0 0 44 6 V24 H-44 V6 A6 6 0 0 0 -44 -6 Z';
    return `${um(30, 3)}<g transform="translate(0 -32) rotate(-12)"><path d="${b}" fill="#f2c46d"/>${clip(`<path d="${b}"/>`, `<rect x="22" y="-30" width="30" height="60" fill="#e07a6a"/>${umb('M-50 12 H50 V30 H-50 Z', 0.1)}`)}
<path d="M22 -21 V21" stroke="#fff4e0" stroke-width="2" stroke-dasharray="3 3"/><rect x="-36" y="-16" width="52" height="32" rx="4" fill="none" stroke="#fff4e0" stroke-width="1.6" stroke-dasharray="4 3"/>
${stea5(-10, 0, 10, '#fff4e0')}${stea5(33, 0, 5, '#fff4e0')}</g>`;
  }),

  '🗓️': P('calendar', 'perete', 34, 100, () => {
    const g = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) g.push(`<rect x="${-35 + c * 14.4}" y="${-64 + r * 14.5}" width="11.6" height="11" rx="2" fill="${r === 1 && c === 2 ? '#f2c46d' : '#efe7d8'}"/>`);
    return `<rect x="-42" y="-92" width="84" height="88" rx="8" fill="#fbf8f2"/>${umb('M26 -92 h8 a8 8 0 0 1 8 8 v72 a8 8 0 0 1 -8 8 h-8 z', 0.08)}
<path d="M-42 -84 Q-42 -92 -34 -92 H34 Q42 -92 42 -84 V-70 H-42 Z" fill="#e07a6a"/>${g.join('')}
<circle cx="${-35 + 2 * 14.4 + 5.8}" cy="-44" r="9" fill="none" stroke="#e07a6a" stroke-width="2.4"/>
${[-26, -10, 10, 26].map((x) => `<rect x="${x - 2.5}" y="-100" width="5" height="15" rx="2.5" fill="#8a9bb0"/>`).join('')}${lum(-24, -84, 10, 2.4, 0.35)}`;
  }),

  '🧮': P('abac', 'jos', 30, 100, () => {
    const cul = ['#e07a6a', '#f2c46d', '#7fb38f', '#8aa6e0', '#d99ac2'];
    const st = [3, 5, 2, 4, 1];
    const rand = cul.map((c, i) => {
      const y = -80 + i * 13;
      const b = [];
      for (let k = 0; k < 6; k++) {
        const x = k < st[i] ? -32 + k * 8.6 : 32 - (5 - k) * 8.6;
        b.push(`<ellipse cx="${r1(x)}" cy="${y}" rx="4.4" ry="5.6" fill="${c}"/><ellipse cx="${r1(x - 1.4)}" cy="${y - 2}" rx="1.3" ry="1.8" fill="#fff" opacity=".6"/>`);
      }
      return `<line x1="-38" y1="${y}" x2="38" y2="${y}" stroke="#a36a3d" stroke-width="2"/>${b.join('')}`;
    }).join('');
    return `${um(48, 4)}<path d="M-42 -2 L-36 -16 M42 -2 L36 -16" stroke="#7c4e2b" stroke-width="6" stroke-linecap="round"/>
<rect x="-46" y="-96" width="92" height="84" rx="6" fill="#c48a56"/><rect x="-38" y="-88" width="76" height="68" rx="3" fill="#fff4e0"/>${rand}
${umb('M-38 -26 H38 V-20 H-38 Z', 0.06)}${lum(-30, -92, 12, 1.6, 0.4)}`;
  }),

  '🎓': P('tichie de absolvent', 'mana', 20, 70, () => `${um(30, 3)}
<path d="M-26 -38 V-14 Q0 -2 26 -14 V-38 Z" fill="#33406e"/>${umb('M10 -38 H26 V-14 Q20 -10 10 -8 Z', 0.15)}
<path d="M-50 -44 L0 -26 L50 -44 L50 -40 L0 -22 L-50 -40 Z" fill="#26305a"/>
<path d="M0 -62 L50 -44 L0 -26 L-50 -44 Z" fill="#46548a"/><path d="M0 -58 L-38 -44 L0 -31" stroke="#fff" stroke-width="2" fill="none" opacity=".18"/>
<path d="M0 -44 Q24 -40 34 -36 V-14" stroke="#f2c46d" stroke-width="2.6" fill="none"/><circle cx="0" cy="-44" r="3.6" fill="#f2c46d"/>
<path d="M30 -16 H38 L41 -2 H27 Z" fill="#f2c46d"/><path d="M31 -12 V-3 M34 -12 V-3 M37 -12 V-3" stroke="#d9a63c" stroke-width="1"/>`),

  '📌': P('pioneză', 'mana', 18, 62, () => `${um(10, 2.4)}<g transform="rotate(28 0 0)">
<path d="M-1.6 -20 L0 0 L1.6 -20 Z" fill="#a9b4c4"/>
<ellipse cx="0" cy="-22" rx="17" ry="5.5" fill="#c95f50"/><path d="M-8 -25 L-6 -42 H6 L8 -25 Z" fill="#e07a6a"/>
<ellipse cx="0" cy="-46" rx="15" ry="6" fill="#c95f50"/><ellipse cx="0" cy="-48" rx="15" ry="6" fill="#e07a6a"/>${lum(-5, -50, 5, 2, 0.6)}<path d="M-3 -40 V-28" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/></g>`),

  '⌨️': P('tastatură', 'jos', 10, 40, () => {
    const t = [];
    for (let j = 0; j < 3; j++) {
      const y = -34 + j * 8.4;
      const xl = -42 - j * 1.6, xr = 42 + j * 1.6, n = 10;
      const w = (xr - xl) / n;
      for (let i = 0; i < n; i++) t.push(`<rect x="${r1(xl + i * w + 0.8)}" y="${r1(y)}" width="${r1(w - 1.6)}" height="6" rx="1.4" fill="#f4f6fa"/>`);
    }
    return `${um(52, 4)}<path d="M-50 -4 L-44 -38 H44 L50 -4 Q50 0 46 0 H-46 Q-50 0 -50 -4 Z" fill="#c9d3de"/>${umb('M-50 -5 H50 Q50 0 46 0 H-46 Q-50 0 -50 -5 Z', 0.15)}
${t.join('')}<rect x="-30" y="-9" width="60" height="6" rx="1.6" fill="#f4f6fa"/><rect x="-46" y="-9" width="13" height="6" rx="1.6" fill="#f4f6fa"/><rect x="33" y="-9" width="13" height="6" rx="1.6" fill="#f4f6fa"/>`;
  }),

  '🖨️': P('imprimantă', 'jos', 30, 100, () => `${um(46, 5)}<path d="M-24 -100 H24 V-70 H-24 Z" fill="#fff"/><path d="M-24 -100 H24" stroke="#e3dccd" stroke-width="1.4"/>
<path d="M-30 -84 H30 L34 -68 H-34 Z" fill="#a9b4c4"/>
<rect x="-46" y="-70" width="92" height="62" rx="10" fill="#c9d3de"/><rect x="-46" y="-70" width="92" height="18" rx="9" fill="#dfe5ec"/>${umb('M30 -70 h6 a10 10 0 0 1 10 10 v42 a10 10 0 0 1 -10 10 h-6 z', 0.1)}
<rect x="-34" y="-42" width="68" height="7" rx="3.5" fill="#5b6475"/>
<path d="M-28 -38 H28 L32 -4 H-32 Z" fill="#fff"/><circle cx="-14" cy="-26" r="5" fill="#f2c46d"/><path d="M-22 -10 L-8 -22 L2 -14 L10 -20 L22 -10 Z" fill="#7fb38f"/>
<circle cx="34" cy="-61" r="3.2" fill="#7fb38f"/><circle cx="24" cy="-61" r="3.2" fill="#f2c46d"/>
<rect x="-40" y="-8" width="12" height="8" rx="2" fill="#a9b4c4"/><rect x="28" y="-8" width="12" height="8" rx="2" fill="#a9b4c4"/>${lum(-28, -64, 12, 2.2, 0.5)}`),

  // ------------------------------------------------------------------ muzică
  '🎵': P('notă muzicală', 'mana', 22, 98, () => nota(-14, -16, '#5b4a8a')),

  '🎶': P('note muzicale', 'mana', 22, 104, () => {
    const c = '#6f5aa6';
    return `<ellipse cx="-26" cy="-16" rx="15" ry="11" fill="${c}" transform="rotate(-22 -26 -16)"/><ellipse cx="24" cy="-28" rx="15" ry="11" fill="${c}" transform="rotate(-22 24 -28)"/>
<rect x="-17" y="-88" width="6" height="72" rx="3" fill="${c}"/><rect x="33" y="-100" width="6" height="72" rx="3" fill="${c}"/>
<path d="M-17 -78 L39 -90 V-102 L-17 -90 Z" fill="${c}"/><path d="M-17 -64 L39 -76 V-84 L-17 -72 Z" fill="${c}"/>
${lum(-31, -20, 5, 2.6, 0.4, -22)}${lum(19, -32, 5, 2.6, 0.4, -22)}`;
  }),

  '🎼': P('portativ cu note', 'mana', 26, 84, () => {
    const lin = [-60, -52, -44, -36, -28].map((y) => `<path d="M-38 ${y} H38" stroke="#c9b89a" stroke-width="1.6"/>`).join('');
    const n = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5.4" ry="4" fill="#5b4a8a" transform="rotate(-22 ${x} ${y})"/><rect x="${x + 3.4}" y="${y - 24}" width="2.4" height="24" rx="1.2" fill="#5b4a8a"/>`;
    return `${um(40, 4)}<path d="M-46 -78 H42 Q46 -78 46 -74 V-8 Q46 -4 42 -4 H-42 Q-46 -4 -46 -8 Z" fill="#fff4e0"/>${umb('M30 -78 H42 Q46 -78 46 -74 V-8 Q46 -4 42 -4 H30 Z', 0.07)}
<path d="M46 -14 L36 -4 H42 Q46 -4 46 -8 Z" fill="#e6d6bc"/>${lin}<path d="M38 -60 V-28 M-38 -60 V-28" stroke="#c9b89a" stroke-width="2"/>
${n(-24, -36)}${n(-8, -48)}${n(8, -40)}${n(24, -52)}`;
  }),

  '🎷': P('saxofon', 'mana', 40, 104, () => {
    const a = '#e8b84a', u = '#c9963a';
    return `<path d="M-24 -100 Q-18 -106 -10 -98 L-5 -90" stroke="#3a4152" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-6 -92 Q0 -86 0 -78" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M0 -78 V-32 Q0 -10 18 -10 Q34 -10 34 -28 V-42" stroke="${a}" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M5 -76 V-32 Q5 -16 18 -16" stroke="#000" stroke-width="5" fill="none" opacity=".12"/>
<path d="M24 -40 L20 -62 Q36 -70 52 -62 L44 -40 Z" fill="${a}"/><ellipse cx="36" cy="-63" rx="16" ry="5.4" fill="${u}"/><ellipse cx="36" cy="-63" rx="11" ry="3.4" fill="#a8782a"/>
<path d="M-6 -70 V-34" stroke="${u}" stroke-width="1.6"/>
${[-68, -56, -44].map((y) => `<circle cx="0" cy="${y}" r="3.8" fill="#fff4d6"/><circle cx="0" cy="${y}" r="3.8" fill="none" stroke="${u}" stroke-width="1.2"/>`).join('')}
<path d="M-4 -76 V-40" stroke="#fff" opacity=".45" stroke-width="2.4" stroke-linecap="round"/>${lum(28, -50, 3, 8, 0.4, 10)}`;
  }),

  // ------------------------------------------------------------------ jucării, sport, petrecere
  '🎮': P('consolă de joc', 'mana', 16, 56, () => `${um(46, 4)}
<path d="M-30 -52 H30 Q48 -52 52 -32 L56 -12 Q58 0 46 0 Q38 0 32 -12 L26 -22 H-26 L-32 -12 Q-38 0 -46 0 Q-58 0 -56 -12 L-52 -32 Q-48 -52 -30 -52 Z" fill="#8a9bb0"/>
${umb('M-56 -16 Q-50 -6 -40 -6 L-32 -14 L-26 -22 H26 L32 -14 L40 -6 Q50 -6 56 -16 Q58 0 46 0 Q38 0 32 -12 L26 -22 H-26 L-32 -12 Q-38 0 -46 0 Q-58 0 -56 -16 Z', 0.15)}
<rect x="-38" y="-38" width="16" height="5.5" rx="1.6" fill="#4a5568"/><rect x="-32.75" y="-43.25" width="5.5" height="16" rx="1.6" fill="#4a5568"/>
<circle cx="30" cy="-42" r="4.4" fill="#e07a6a"/><circle cx="38" cy="-34" r="4.4" fill="#f2c46d"/><circle cx="22" cy="-34" r="4.4" fill="#8aa6e0"/><circle cx="30" cy="-26" r="4.4" fill="#7fb38f"/>
<circle cx="-12" cy="-26" r="6" fill="#5b6475"/><circle cx="12" cy="-26" r="6" fill="#5b6475"/><rect x="-8" y="-42" width="6" height="3" rx="1.5" fill="#c9d3de"/><rect x="2" y="-42" width="6" height="3" rx="1.5" fill="#c9d3de"/>
${lum(-30, -48, 12, 2.4, 0.45)}`),

  '🏐': P('minge de volei', 'jos', 22, 100, () => {
    const c = `<circle cx="0" cy="-50" r="48"/>`;
    return `${um(38, 6)}<circle cx="0" cy="-50" r="48" fill="#fbf8f0"/>${clip(c, `<path d="M2 -50 Q-6 -84 -44 -86" stroke="#f2c46d" stroke-width="17" fill="none"/>
<path d="M0 -48 Q34 -46 52 -22" stroke="#8aa6e0" stroke-width="17" fill="none"/><path d="M-2 -50 Q-30 -30 -24 6" stroke="#f2c46d" stroke-width="17" fill="none"/>
<g stroke="#c9bfa8" stroke-width="1.8" fill="none"><path d="M-6 -50 Q-14 -76 -46 -78 M10 -50 Q2 -92 -40 -96 M0 -42 Q34 -38 48 -12 M2 -56 Q38 -56 56 -32 M-8 -46 Q-36 -26 -32 6 M6 -52 Q-22 -32 -14 6"/></g>
<path d="M18 -94 a48 48 0 0 1 0 88 a40 48 0 0 0 0 -88 Z" fill="#000" opacity=".12"/>`)}${lum(-22, -76, 9, 5, 0.6, -35)}`;
  }),

  '🎾': P('minge de tenis', 'jos', 14, 100, () => `${um(38, 6)}<circle cx="0" cy="-50" r="48" fill="#d6df63"/>${clip('<circle cx="0" cy="-50" r="48"/>', `<path d="M-40 -100 Q-6 -50 -40 0 M40 -100 Q6 -50 40 0" stroke="#fbf8ea" stroke-width="6" fill="none"/>
<path d="M18 -94 a48 48 0 0 1 0 88 a40 48 0 0 0 0 -88 Z" fill="#000" opacity=".12"/>`)}${lum(-22, -76, 9, 5, 0.45, -35)}`),

  '🏈': P('minge de rugby', 'jos', 16, 60, () => `${um(40, 5)}<g transform="rotate(-20 0 -28)">
<ellipse cx="0" cy="-28" rx="46" ry="26" fill="#a36a3d"/>${clip('<ellipse cx="0" cy="-28" rx="46" ry="26"/>', '<ellipse cx="6" cy="-18" rx="46" ry="22" fill="#000" opacity=".14"/>')}
<path d="M-30 -48 Q-36 -28 -30 -8 M30 -48 Q36 -28 30 -8" stroke="#fff4e0" stroke-width="4" fill="none"/>
<path d="M-16 -44 Q0 -47 16 -44" stroke="#fff4e0" stroke-width="2.6" fill="none"/><path d="M-10 -49 v8 M-4 -50 v8 M2 -50 v8 M8 -49 v8" stroke="#fff4e0" stroke-width="2.4" stroke-linecap="round"/>
${lum(-18, -40, 10, 4, 0.3, -10)}</g>`),

  '🥅': P('poartă de fotbal', 'jos', 60, 80, () => {
    const pl = [];
    for (let x = -42; x <= 42; x += 8.4) pl.push(`M${r1(x)} -66 V0`);
    for (let y = -58; y < 0; y += 8) pl.push(`M-44 ${y} H44`);
    return `${um(56, 4)}<path d="M-50 -74 L-40 -66 V0 M50 -74 L40 -66 V0 M-40 -66 H40" stroke="#c9d3de" stroke-width="2.4" fill="none"/>
<path d="${pl.join(' ')}" stroke="#a9b4c4" stroke-width="1.3" opacity=".8"/>
<path d="M-50 0 V-74 H50 V0" stroke="#8a9bb0" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-50 0 V-74 H50 V0" stroke="#fbfbf8" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-50 -74 H50" stroke="#e07a6a" stroke-width="5" stroke-dasharray="10 10"/>`;
  }),

  '🎿': P('schiuri', 'jos', 50, 104, () => {
    const ski = 'M-5 0 Q-6 -2 -5 -6 V-86 Q-5 -100 6 -104 Q10 -104 6 -98 Q5 -94 5 -86 V-6 Q5 0 0 0 Z';
    const s = (x, a, c) => `<g transform="translate(${x} 0) rotate(${a})"><path d="${ski}" fill="${c}"/><path d="M-2 -84 V-8" stroke="#fff" stroke-width="2" opacity=".55"/><rect x="-6.5" y="-46" width="13" height="12" rx="3" fill="#5b6475"/><rect x="-5" y="-30" width="10" height="5" rx="2" fill="#8a9bb0"/></g>`;
    return `${um(26, 4)}${s(-14, 9, '#e07a6a')}${s(14, -9, '#8aa6e0')}`;
  }),

  '🛹': P('skateboard', 'jos', 12, 40, () => `${um(46, 3)}
<rect x="-36" y="-17" width="12" height="5" rx="2" fill="#a9b4c4"/><rect x="24" y="-17" width="12" height="5" rx="2" fill="#a9b4c4"/>
<circle cx="-22" cy="-8" r="5" fill="#d9a63c"/><circle cx="38" cy="-8" r="5" fill="#d9a63c"/>
<circle cx="-34" cy="-7" r="6.5" fill="#f2c46d"/><circle cx="-34" cy="-7" r="2.4" fill="#fff4e0"/><circle cx="26" cy="-7" r="6.5" fill="#f2c46d"/><circle cx="26" cy="-7" r="2.4" fill="#fff4e0"/>
<path d="M-52 -26 Q-50 -21 -44 -21 H44 Q50 -21 52 -26" stroke="#c95f50" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="-52" y="-36" width="104" height="13" rx="6.5" fill="#e07a6a"/><path d="M-30 -36 L-38 -23 M-18 -36 L-26 -23 M30 -36 L22 -23 M42 -36 L34 -23" stroke="#f2c46d" stroke-width="3.4"/>
${lum(-8, -32.5, 18, 1.6, 0.4)}`),

  '🛟': P('colac de salvare', 'jos', 30, 100, () => {
    const L = 2 * Math.PI * 34, s = r1(L / 8);
    return `${um(40, 5)}<circle cx="0" cy="-50" r="34" fill="none" stroke="#fbf8f2" stroke-width="26"/>
<circle cx="0" cy="-50" r="34" fill="none" stroke="#e07a6a" stroke-width="26" stroke-dasharray="${s} ${s}" stroke-dashoffset="${r1(s / 2)}"/>
<path d="M30 -82 A47 47 0 0 1 14 -5 A40 40 0 0 0 28 -76 Z" fill="#000" opacity=".1"/>
<circle cx="0" cy="-50" r="21" fill="none" stroke="#000" stroke-width="2" opacity=".08"/>
<circle cx="0" cy="-50" r="46" fill="none" stroke="#c9a26a" stroke-width="2.6" stroke-dasharray="26 10"/>
<path d="M-36 -70 A40 40 0 0 1 -12 -88" stroke="#fff" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }),

  '🏆': P('cupă', 'jos', 30, 100, () => `${um(30, 4)}<rect x="-26" y="-18" width="52" height="18" rx="3" fill="#a36a3d"/><rect x="-12" y="-13" width="24" height="7" rx="1.5" fill="#f2c46d"/>
<rect x="-18" y="-26" width="36" height="9" rx="3" fill="#e8b84a"/><path d="M-6 -48 H6 L8 -26 H-8 Z" fill="#e8b84a"/><ellipse cx="0" cy="-46" rx="10" ry="4" fill="#d9a63c"/>
<path d="M-30 -90 Q-50 -90 -46 -70 Q-42 -56 -20 -56 M30 -90 Q50 -90 46 -70 Q42 -56 20 -56" stroke="#e8b84a" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-34 -96 H34 Q34 -52 0 -48 Q-34 -52 -34 -96 Z" fill="#f2c46d"/>${umb('M14 -96 H34 Q34 -52 0 -48 Q20 -60 14 -96 Z', 0.14)}
<ellipse cx="0" cy="-96" rx="34" ry="5" fill="#f8d98a"/><ellipse cx="0" cy="-96" rx="28" ry="3" fill="#d9a63c"/>
${stea5(0, -74, 10, '#fff4d6')}${lum(-22, -80, 3, 10, 0.5)}`),

  '🪄': P('baghetă fermecată', 'mana', 30, 100, () => `${um(14, 3, 0, -20)}
<path d="M-22 -6 L14 -62" stroke="#3a4152" stroke-width="8" stroke-linecap="round"/><path d="M10 -56 L16 -65" stroke="#fbf8f2" stroke-width="8" stroke-linecap="round"/>
<path d="M-18 -12 L8 -52" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>
${stea4(30, -80, 13)}${stea4(8, -90, 7, '#f8d98a')}${stea4(44, -58, 7, '#f8d98a')}${stea4(40, -98, 5)}
<circle cx="22" cy="-98" r="2.2" fill="#f2c46d"/><circle cx="48" cy="-80" r="2.2" fill="#f2c46d"/><circle cx="-2" cy="-72" r="1.8" fill="#f2c46d"/>`),

  '🎉': P('tub cu confetti', 'mana', 30, 104, () => {
    const con = 'M-36 -2 L-6 -66 L22 -40 Z';
    const conf = [[22, -98, '#f2c46d', 20], [48, -78, '#d99ac2', -30], [2, -88, '#7fb38f', 45], [54, -54, '#f2c46d', 10], [32, -62, '#b28fd1', -15], [-10, -100, '#e07a6a', 30], [44, -100, '#8aa6e0', -40], [12, -76, '#8aa6e0', 60]].map(([x, y, c, a]) => `<rect x="${x}" y="${y}" width="7" height="4" rx="1.5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('');
    return `${um(16, 3, 0, -30)}<path d="M8 -54 Q12 -82 30 -76 Q44 -70 38 -94" stroke="#e07a6a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M10 -52 Q34 -54 38 -40 Q42 -26 58 -32" stroke="#7fb38f" stroke-width="3.5" fill="none" stroke-linecap="round"/>${conf}
<path d="${con}" fill="#8aa6e0"/>${clip(`<path d="${con}"/>`, '<path d="M-40 -20 L10 -60 M-40 -6 L20 -54 M-40 8 L30 -48" stroke="#f2c46d" stroke-width="6"/>' + umb('M-36 -2 L22 -40 L14 -48 Z', 0.15))}
<ellipse cx="8" cy="-53" rx="19" ry="7" fill="#6f8fd0" transform="rotate(43 8 -53)"/><ellipse cx="8" cy="-53" rx="14" ry="4" fill="#4f6fb0" transform="rotate(43 8 -53)"/>`;
  }),

  '🎊': P('glob cu confetti', 'perete', 34, 104, () => {
    const pan = [['#e07a6a', -8, 'M0 -50 Q-10 -36 -4 -22 Q2 -10 -8 -2'], ['#8aa6e0', 4, 'M2 -50 Q12 -38 4 -24 Q-2 -12 8 -4'], ['#7fb38f', 0, 'M0 -50 Q-2 -34 6 -22 Q12 -10 2 0']].map(([c, , d]) => `<path d="${d}" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('');
    const conf = [[-20, -40, '#f2c46d'], [22, -34, '#d99ac2'], [-14, -18, '#b28fd1'], [18, -14, '#f2c46d'], [-26, -6, '#8aa6e0'], [28, -48, '#7fb38f']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('');
    return `<path d="M0 -104 V-84" stroke="#a36a3d" stroke-width="2"/>${pan}${conf}
<g transform="rotate(34 0 -84)"><path d="M0 -84 A24 24 0 0 0 0 -36 Z" fill="#f2c46d"/><path d="M0 -84 A5 24 0 0 0 0 -36 Z" fill="#d9a63c"/><path d="M-12 -80 A24 24 0 0 0 -12 -40" stroke="#e07a6a" stroke-width="3" fill="none"/>${lum(-12, -66, 3, 7, 0.45)}</g>
<g transform="rotate(-34 0 -84)"><path d="M0 -84 A24 24 0 0 1 0 -36 Z" fill="#e8b84a"/><path d="M0 -84 A5 24 0 0 1 0 -36 Z" fill="#c9963a"/><path d="M12 -80 A24 24 0 0 1 12 -40" stroke="#e07a6a" stroke-width="3" fill="none"/></g>
<circle cx="0" cy="-84" r="3" fill="#c9963a"/>`;
  }),

  '📣': P('portavoce', 'mana', 24, 70, () => `<rect x="-48" y="-42" width="13" height="16" rx="4" fill="#5b6475"/>
<path d="M-16 -22 L-14 -6 Q-13 -2 -9 -2 H-4 L-6 -18 Z" fill="#5b6475"/>
<path d="M-36 -44 L22 -64 V-4 L-36 -24 Z" fill="#e07a6a"/>${umb('M-36 -34 L22 -34 V-4 L-36 -24 Z', 0.12)}<path d="M-12 -52 L0 -56 V-12 L-12 -16 Z" fill="#fff4e0"/>
<ellipse cx="22" cy="-34" rx="9" ry="30" fill="#c95f50"/><ellipse cx="24" cy="-34" rx="5.5" ry="25" fill="#a84a3c"/>
<path d="M38 -50 Q46 -34 38 -18 M47 -58 Q59 -34 47 -10" stroke="#f2c46d" stroke-width="3.8" fill="none" stroke-linecap="round"/>${lum(-20, -40, 10, 2, 0.4, -18)}`),

  '🔊': difuzor('difuzor', 3),
  '🔈': difuzor('difuzor încet', 0),
  '🔇': difuzor('difuzor oprit', 0, true),

  '⌛': P('clepsidră', 'jos', 26, 100, () => `${um(30, 4)}
<path d="M-18 -90 H18 Q18 -64 4 -52 Q2 -50 4 -48 Q18 -36 18 -10 H-18 Q-18 -36 -4 -48 Q-2 -50 -4 -52 Q-18 -64 -18 -90 Z" fill="#e3f2fb" opacity=".85"/>
<path d="M-12 -70 H12 Q10 -60 2 -53 H-2 Q-10 -60 -12 -70 Z" fill="#f2c46d"/><path d="M0 -52 V-22" stroke="#f2c46d" stroke-width="1.8"/>
<path d="M-17 -10 Q-16 -18 0 -24 Q16 -18 17 -10 Z" fill="#f2c46d"/>
<path d="M-13 -84 Q-12 -66 -4 -58 M-13 -14 Q-12 -32 -4 -42" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>
<rect x="-27" y="-90" width="5" height="80" rx="2" fill="#c48a56"/><rect x="22" y="-90" width="5" height="80" rx="2" fill="#a36a3d"/>
<rect x="-30" y="-100" width="60" height="10" rx="4" fill="#a36a3d"/><rect x="-30" y="-10" width="60" height="10" rx="4" fill="#a36a3d"/>${lum(-14, -97, 10, 1.6, 0.4)}`),

  // ------------------------------------------------------------------ unelte și altele
  '🪚': P('fierăstrău', 'mana', 22, 64, () => {
    let z = 'M-18 -19';
    for (let x = -18; x < 48; x += 6) z += ' q3 6 6 0';
    return `${um(40, 3)}<path d="M-18 -50 L48 -35 V-19 H-18 Z" fill="#dfe5ec"/>
<path d="${z} V-22 H-18 Z" fill="#b8c2cc"/><path d="M-14 -44 L46 -31" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>
${umb('M-18 -24 H50 V-18 H-18 Z', 0.1)}<circle cx="40" cy="-29" r="3" fill="#a9b4c4"/>
<path d="M-46 -62 Q-52 -62 -52 -56 V-14 Q-52 -6 -44 -6 H-20 Q-12 -6 -12 -14 V-56 Q-12 -62 -18 -62 Z M-40 -50 V-28 Q-40 -20 -32 -20 Q-24 -20 -24 -28 V-50 Q-24 -54 -28 -54 H-36 Q-40 -54 -40 -50 Z" fill="#c48a56" fill-rule="evenodd"/>
${umb('M-18 -62 Q-12 -62 -12 -56 V-14 Q-12 -6 -20 -6 H-24 Q-18 -8 -18 -16 Z', 0.15)}<circle cx="-14" cy="-46" r="2.4" fill="#a9b4c4"/><circle cx="-14" cy="-26" r="2.4" fill="#a9b4c4"/>${lum(-46, -40, 2, 10, 0.4)}`;
  }),

  '🪛': P('șurubelniță', 'mana', 24, 80, () => `${um(14, 3, 0, -26)}<g transform="translate(0 -44) rotate(-40)">
<rect x="-6" y="-3" width="42" height="6" rx="2" fill="#b8c2cc"/><path d="M36 -3 L46 -4.5 V4.5 L36 3 Z" fill="#a9b4c4"/><path d="M-4 -1 H40" stroke="#fff" stroke-width="1.6" opacity=".6"/>
<rect x="-10" y="-6" width="8" height="12" rx="2" fill="#a9b4c4"/>
<rect x="-50" y="-10" width="42" height="20" rx="10" fill="#e07a6a"/><rect x="-22" y="-10" width="6" height="20" fill="#f2c46d"/>
<path d="M-44 -4 H-26 M-44 4 H-26" stroke="#c95f50" stroke-width="2.4" stroke-linecap="round"/>${lum(-36, -6, 10, 1.8, 0.5)}</g>`),

  '🌂': P('umbrelă închisă', 'mana', 40, 104, () => `${um(12, 3)}<g transform="rotate(12 0 0)">
<path d="M0 0 V-8" stroke="#5b6475" stroke-width="3" stroke-linecap="round"/>
<path d="M0 -6 Q-12 -30 -10 -62 Q-8 -72 0 -76 Q8 -72 10 -62 Q12 -30 0 -6 Z" fill="#b28fd1"/>
<path d="M0 -8 Q-5 -40 -3 -74 M0 -8 Q6 -40 5 -72" stroke="#9673b8" stroke-width="1.6" fill="none"/>${umb('M3 -74 Q10 -70 10 -62 Q12 -30 0 -6 Q6 -36 3 -74 Z', 0.12)}
<path d="M-10 -48 Q0 -42 10 -48 V-41 Q0 -35 -10 -41 Z" fill="#8a64ad"/><circle cx="6" cy="-43" r="2.4" fill="#f2c46d"/>
<rect x="-2" y="-92" width="4" height="18" fill="#8a9bb0"/>
<path d="M0 -90 V-94 Q0 -104 -10 -104 Q-18 -104 -18 -96" stroke="#a36a3d" stroke-width="6" fill="none" stroke-linecap="round"/>${lum(-5, -54, 1.8, 10, 0.4)}</g>`),

  '☔': P('umbrelă și ploaie', 'mana', 50, 104, () => {
    const marg = 'M-48 -46 Q-40 -52 -32 -46 Q-24 -52 -16 -46 Q-8 -52 0 -46 Q8 -52 16 -46 Q24 -52 32 -46 Q40 -52 48 -46';
    return `${pic(-40, -92, 0.9)}${pic(-14, -98, 0.9)}${pic(18, -97, 0.9)}${pic(44, -90, 0.9)}${pic(-52, -64, 0.8)}${pic(54, -60, 0.8)}
<path d="M0 -48 V-12 Q0 -3 7 -3 Q13 -3 13 -9" stroke="#a36a3d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 -48 V-12" stroke="#8a9bb0" stroke-width="3.5"/>
<path d="M-48 -46 Q-46 -82 0 -84 Q46 -82 48 -46 ${marg.slice(11)} Z" fill="#e07a6a"/>
<path d="M0 -84 Q-12 -70 -16 -46 Q-8 -52 0 -46 Q8 -52 16 -46 Q12 -70 0 -84 Z" fill="#f2c46d"/>
<path d="M0 -84 Q-30 -76 -32 -46 Q-40 -52 -48 -46 Q-46 -70 -26 -80 Z" fill="#8aa6e0" opacity=".9"/>
<path d="M0 -84 Q30 -76 32 -46 Q40 -52 48 -46 Q46 -70 26 -80 Z" fill="#8aa6e0" opacity=".9"/>
${umb('M10 -82 Q44 -78 48 -46 Q40 -52 32 -46 Q24 -52 16 -46 Q14 -66 10 -82 Z', 0.12)}<circle cx="0" cy="-86" r="3" fill="#a36a3d"/>${lum(-22, -72, 8, 3, 0.35, -30)}`;
  }),

  '⛱️': P('umbrelă de plajă', 'jos', 100, 104, () => {
    const n = 6, x0 = -54, w = 108 / n;
    const fel = Array.from({ length: n }, (_, i) => {
      const a = x0 + i * w, b = a + w;
      return `<path d="M0 -102 L${r1(a)} -68 Q${r1((a + b) / 2)} -60 ${r1(b)} -68 Z" fill="${i % 2 ? '#fbf8f2' : '#e07a6a'}" stroke="${i % 2 ? '#fbf8f2' : '#e07a6a'}" stroke-width="1" stroke-linejoin="round"/>`;
    }).join('');
    return `<ellipse cx="6" cy="-2" rx="22" ry="4.5" fill="#e8d3a0"/><g transform="rotate(-8 6 0)">
<path d="M6 -2 V-100" stroke="#fbf8f2" stroke-width="4.5"/><path d="M6 -2 V-100" stroke="#e07a6a" stroke-width="4.5" stroke-dasharray="7 7"/>
<g transform="translate(6 0)">${fel}${umb('M0 -102 L54 -68 Q45 -60 36 -68 Z', 0.12)}<path d="M-54 -68 Q0 -60 54 -68" stroke="#000" stroke-width="1.6" fill="none" opacity=".08"/><circle cx="0" cy="-104" r="3.5" fill="#f2c46d"/>${lum(-20, -86, 10, 3, 0.35, -32)}</g></g>`;
  }),

  '🛍️': P('pungi de cumpărături', 'mana', 30, 92, () => `${um(46, 4)}
<path d="M4 -70 Q4 -92 16 -92 Q28 -92 28 -70" stroke="#c99a3a" stroke-width="4" fill="none"/><rect x="-6" y="-72" width="44" height="70" rx="4" fill="#f2c46d"/>${umb('M26 -72 h8 q4 0 4 4 v62 q0 4 -4 4 h-8 z', 0.13)}
<path d="M-28 -64 Q-28 -88 -14 -88 Q0 -88 0 -64" stroke="#b5779e" stroke-width="4" fill="none"/>
<path d="M-42 -64 H14 L18 -4 Q18 0 14 0 H-42 Q-46 0 -46 -4 Z" fill="#d99ac2"/><path d="M-43 -64 H14.4 L15 -56 H-43.5 Z" fill="#e8b5d4"/>
${umb('M6 -64 H14 L18 -4 Q18 0 14 0 H8 Z', 0.13)}${inima(-14, -30, 1.1, '#fff4e0')}${lum(-36, -40, 2.4, 12, 0.4)}`),

  '🛢️': P('butoi', 'jos', 40, 100, () => `${um(40, 5)}
<path d="M-30 -96 Q-42 -50 -30 -4 Q0 2 30 -4 Q42 -50 30 -96 Q0 -102 -30 -96 Z" fill="#c48a56"/>
<path d="M-15 -98 Q-22 -50 -15 -2 M0 -99 V-1 M15 -98 Q22 -50 15 -2" stroke="#a36a3d" stroke-width="1.8" fill="none"/>
${umb('M16 -97 Q30 -96 30 -96 Q42 -50 30 -4 Q22 -2 16 -1 Q26 -50 16 -97 Z', 0.15)}
<path d="M-34 -80 Q0 -73 34 -80 M-34 -20 Q0 -13 34 -20" stroke="#6e7686" stroke-width="5" fill="none"/>
<path d="M-37 -56 Q0 -50 37 -56 M-37 -44 Q0 -38 37 -44" stroke="#6e7686" stroke-width="3" fill="none" opacity=".5"/>
<ellipse cx="0" cy="-96" rx="30" ry="6" fill="#d9a46c"/><ellipse cx="0" cy="-96" rx="24" ry="4" fill="none" stroke="#b78150" stroke-width="1.4"/>
${lum(-22, -60, 3, 18, 0.35)}`),

  '🥀': P('floare ofilită', 'jos', 30, 100, () => {
    const pet = [[24, -46, 20], [34, -42, 0], [44, -46, -20], [30, -48, 10], [40, -48, -10]].map(([x, y, a], i) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="12" fill="${i < 3 ? '#a65e66' : '#c47a80'}" transform="rotate(${a} ${x} ${y})"/>`).join('');
    return `${um(18, 3)}<path d="M0 0 Q-4 -40 4 -66 Q14 -88 30 -80 Q38 -74 34 -62" stroke="#8a9a5a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<path d="M-2 -26 Q-22 -26 -28 -10 Q-12 -14 -2 -22 Z" fill="#9aa860"/><path d="M2 -46 Q20 -46 24 -30 Q10 -36 2 -42 Z" fill="#8a9a5a"/>
${pet}<path d="M28 -62 Q34 -58 40 -62 Q38 -54 34 -54 Q30 -54 28 -62 Z" fill="#7a8a4a"/>
<ellipse cx="-22" cy="-3" rx="7" ry="2.8" fill="#c47a80" transform="rotate(-12 -22 -3)"/><ellipse cx="52" cy="-2" rx="6" ry="2.4" fill="#a65e66" transform="rotate(10 52 -2)"/>`;
  }),
};

// ------------------------------------------------------------------ animalele (personaje)
const nas = (y, rx = 6, ry = 4.5, c = '#2a1a10') => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/><ellipse cx="${r1(-rx * 0.3)}" cy="${r1(y - ry * 0.35)}" rx="${r1(rx * 0.35)}" ry="${r1(ry * 0.3)}" fill="#fff" opacity=".55"/>`;
const resp = (c) => `<g class="il-respira">${c}</g>`;

/** Un patruped privit din profil (spre dreapta), cu capul spre noi. P: W, R, L, lw, B, U, cap(s), hx, hy, cs, coada, peste, gat. */
function patruped(s, P) {
  const { W, R, L, lw, B, U } = P;
  if (s.poza === 'doarme') {
    const cy = -R * 1.05, hx = W * 0.75, hy = -38 * P.cs;
    const corp = `<ellipse cx="0" cy="${r1(cy)}" rx="${W}" ry="${r1(R * 1.05)}" fill="${B}"/>`;
    return umbra(W + 8, 5) + resp(`${P.coadaD ? P.coadaD(cy) : ''}${corp}${P.peste ? clip(corp, P.peste(cy)) : ''}${lum(-W * 0.3, cy - R * 0.7, W * 0.3, 3, 0.3)}
<ellipse cx="${r1(hx - 14)}" cy="-3.5" rx="11" ry="5" fill="${P.jos || B}"/><ellipse cx="${r1(hx + 14)}" cy="-3.5" rx="11" ry="5" fill="${P.jos || B}"/>${G(hx, hy, P.cs, P.cap(s), 8)}`);
  }
  const by = -(L + R * 0.6), m = s.poza === 'merge';
  const py = r1(by + R * 0.2);
  const pic4 = (x, c, u) => `<g transform="rotate(${u} ${r1(x)} ${py})"><rect x="${r1(x - lw / 2)}" y="${py}" width="${lw}" height="${r1(-py)}" rx="${r1(lw / 2)}" fill="${c}"/>${P.copita ? `<rect x="${r1(x - lw / 2 - 0.5)}" y="${r1(-lw * 0.7)}" width="${lw + 1}" height="${r1(lw * 0.7)}" rx="2" fill="${P.copita}"/>` : ''}</g>`;
  const xf = W * 0.58, xb = -W * 0.6, d = lw * 0.85;
  const corp = `<ellipse cx="0" cy="${r1(by)}" rx="${W}" ry="${R}" fill="${B}"/>`;
  const c = pic4(xb + d, U, m ? -14 : 0) + pic4(xf + d, U, m ? 14 : 0) + (P.coada ? P.coada(by) : '')
    + pic4(xb, B, m ? 16 : 0) + pic4(xf, B, m ? -18 : 0) + corp
    + clip(corp, `${P.peste ? P.peste(by) : ''}<ellipse cx="0" cy="${r1(by + R * 0.9)}" rx="${W}" ry="${r1(R * 0.5)}" fill="${U}" opacity=".35"/>`)
    + (P.burta ? `<ellipse cx="${r1(W * 0.1)}" cy="${r1(by + R * 0.55)}" rx="${r1(W * 0.55)}" ry="${r1(R * 0.32)}" fill="${P.burta}"/>` : '')
    + lum(-W * 0.3, by - R * 0.62, W * 0.3, R * 0.14, 0.3)
    + (P.gat ? P.gat(by) : '') + G(P.hx, P.hy, P.cs, P.cap(s));
  return umbra(W + 8, 5) + resp(c);
}

// 🦄 inorogul: alb-roz, coamă pastelată, corn auriu
const INO = { B: '#fbf3f6', U: '#d9c3d6' };
const coama = (pct) => pct.map(([x, y, rr, c]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/>`).join('');
function capInorog(s) {
  const { B } = INO;
  return `<path d="M-22 -24 L-26 -48 L-8 -30 Z M22 -24 L26 -48 L8 -30 Z" fill="${B}"/><path d="M-21 -29 L-23 -42 L-13 -32 Z M21 -29 L23 -42 L13 -32 Z" fill="#f4c3d2"/>
<ellipse cx="0" cy="0" rx="30" ry="33" fill="${B}"/><path d="M-30 4 A30 33 0 0 0 30 4 A30 22 0 0 1 -30 4 Z" fill="#d9c3d6" opacity=".35"/>
<path d="M-7 -30 L0 -72 L7 -30 Z" fill="#f2c46d"/><path d="M-5 -40 L5 -44 M-4 -50 L4 -54 M-2.5 -60 L2.5 -63" stroke="#d9a63c" stroke-width="2" stroke-linecap="round"/>
${coama([[-12, -30, 9, '#f4b6c8'], [12, -30, 9, '#c9b2e6'], [-20, -22, 8, '#b6d4f0'], [0, -27, 7, '#fbe0a0']])}
<ellipse cx="0" cy="18" rx="21" ry="14" fill="#f6dbe6"/><ellipse cx="-7" cy="17" rx="2.6" ry="2" fill="#c98aa0"/><ellipse cx="7" cy="17" rx="2.6" ry="2" fill="#c98aa0"/>
${ochi(12, -4, { stare: s.ochi, r: 5, pleoapa: B })}${s.ochi === 'deschisi' ? '<path d="M-17 -10 l-4 -3 M17 -10 l4 -3" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round"/>' : ''}
${gura(25, { fata: s.fata, l: 6 })}${obraji(21, 8, 5.5)}`;
}
const inorog = (s) => patruped(s, {
  W: 40, R: 22, L: 38, lw: 10, B: INO.B, U: INO.U, copita: '#e7a9bd', cs: 1.05, hx: 44, hy: -106,
  cap: capInorog,
  gat: (by) => `<path d="M24 ${r1(by - 6)} L40 -96" stroke="${INO.B}" stroke-width="22" stroke-linecap="round"/>${coama([[24, -92, 8, '#f4b6c8'], [20, -80, 8, '#c9b2e6'], [18, -68, 7.5, '#b6d4f0'], [20, -58, 7, '#fbe0a0']])}`,
  coada: (by) => `<path d="M-38 ${r1(by - 6)} Q-58 ${r1(by - 4)} -54 ${r1(by + 24)}" stroke="#f4b6c8" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-38 ${r1(by - 2)} Q-52 ${r1(by + 6)} -46 ${r1(by + 30)}" stroke="#c9b2e6" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-40 ${r1(by + 2)} Q-46 ${r1(by + 14)} -38 ${r1(by + 30)}" stroke="#b6d4f0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  coadaD: (cy) => `<path d="M-36 ${r1(cy + 4)} Q-60 ${r1(cy + 6)} -56 -6" stroke="#f4b6c8" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-36 ${r1(cy + 10)} Q-52 ${r1(cy + 14)} -46 -4" stroke="#c9b2e6" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  jos: '#f4e6ec',
});

// 🐆 ghepardul: galben-auriu, pete maro, „lacrimile” negre de sub ochi
const GHE = { B: '#e8b860', U: '#c9963a', A: '#fbf0d8' };
function capGhepard(s) {
  const { B, A } = GHE;
  const pete = [[-14, -22], [0, -26], [14, -22], [-24, -6], [24, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#6d4326"/>`).join('');
  return `<circle cx="-24" cy="-24" r="10" fill="${B}"/><circle cx="24" cy="-24" r="10" fill="${B}"/><circle cx="-24" cy="-24" r="5" fill="#6d4326" opacity=".7"/><circle cx="24" cy="-24" r="5" fill="#6d4326" opacity=".7"/>
<circle r="32" fill="${B}"/>${pete}<ellipse cy="12" rx="18" ry="13" fill="${A}"/>
<path d="M-8 -1 Q-14 8 -12 18 M8 -1 Q14 8 12 18" stroke="#4a2e1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
${nas(6, 5.5, 4)}${ochi(12, -6, { stare: s.ochi, r: 4.6, pleoapa: B })}${gura(15, { fata: s.fata, l: 6 })}${obraji(22, 8, 5)}
<path d="M-14 12 l-14 -3 M-14 15 l-14 2 M14 12 l14 -3 M14 15 l14 2" stroke="#6d4326" stroke-width="1" opacity=".6" stroke-linecap="round"/>`;
}
const petePiele = (cx, cy, W, R) => {
  const p = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 7; c++) {
      const x = cx - W * 0.85 + c * W * 0.27 + (r % 2) * W * 0.13;
      const y = cy - R * 0.62 + r * R * 0.42;
      p.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${(r + c) % 3 ? 2.4 : 3.2}" fill="#6d4326"/>`);
    }
  }
  return p.join('');
};
const ghepard = (s) => patruped(s, {
  W: 40, R: 17, L: 36, lw: 8, B: GHE.B, U: GHE.U, burta: GHE.A, cs: 0.85, hx: 44, hy: -76,
  cap: capGhepard,
  peste: (by) => petePiele(0, by, 40, 17),
  gat: (by) => `<path d="M28 ${r1(by - 4)} L42 -72" stroke="${GHE.B}" stroke-width="16" stroke-linecap="round"/>`,
  coada: (by) => `<path d="M-38 ${r1(by - 2)} Q-62 ${r1(by + 4)} -58 ${r1(by - 26)}" stroke="${GHE.B}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-38 ${r1(by - 2)} Q-62 ${r1(by + 4)} -58 ${r1(by - 26)}" stroke="#6d4326" stroke-width="6.6" fill="none" stroke-dasharray="3 7" stroke-dashoffset="-6"/><circle cx="-58" cy="${r1(by - 27)}" r="3.6" fill="#4a2e1a"/>`,
  coadaD: (cy) => `<path d="M-36 ${r1(cy + 6)} Q-56 ${r1(cy + 14)} -36 -4" stroke="${GHE.B}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-36" cy="-4" r="3.4" fill="#4a2e1a"/>`,
});

// 🦖 dinozaurul: verde, rotund, cu plăci portocalii pe spate
const DIN = { B: '#7fb38f', U: '#5a9070', A: '#e9f0c4', Pl: '#f0a36b' };
function capDino(s) {
  const { B, A } = DIN;
  return `<ellipse cx="0" cy="0" rx="32" ry="28" fill="${B}"/><path d="M-32 2 A32 28 0 0 0 32 2 A32 18 0 0 1 -32 2 Z" fill="${DIN.U}" opacity=".35"/>
<ellipse cx="0" cy="14" rx="20" ry="10" fill="${A}"/><circle cx="-5" cy="9" r="1.6" fill="#2a1a10"/><circle cx="5" cy="9" r="1.6" fill="#2a1a10"/>
${ochi(12, -6, { stare: s.ochi, r: 5, pleoapa: B })}${gura(16, { fata: s.fata, l: 7 })}${obraji(22, 8, 5.5)}${lum(-14, -18, 9, 4, 0.3)}`;
}
const placi = (pct) => pct.map(([x, y, a, m]) => `<path d="M${-m} 0 Q0 ${-m * 2.2} ${m} 0 Z" fill="${DIN.Pl}" transform="translate(${x} ${y}) rotate(${a})"/>`).join('');
function dino(s) {
  const { B, U, A } = DIN;
  if (s.poza === 'doarme') {
    return umbra(48, 5) + resp(`${placi([[-30, -44, -30, 7], [-14, -52, -10, 8], [4, -52, 10, 8], [20, -46, 30, 7]])}
<path d="M-40 -16 Q-60 -4 -40 -2 H20" stroke="${B}" stroke-width="12" fill="none" stroke-linecap="round"/>
<ellipse cx="-6" cy="-24" rx="42" ry="24" fill="${B}"/><ellipse cx="-4" cy="-12" rx="30" ry="10" fill="${A}" opacity=".7"/>${lum(-20, -38, 12, 3, 0.3)}
${G(36, -26, 0.85, capDino(s), 8)}`);
  }
  const m = s.poza === 'merge';
  const picior = (x, c, u) => `<g transform="rotate(${u} ${x} -30)"><rect x="${x - 9}" y="-34" width="18" height="34" rx="9" fill="${c}"/><ellipse cx="${x + 4}" cy="-3" rx="13" ry="5" fill="${c}"/><circle cx="${x + 12}" cy="-3" r="2" fill="#fff4e0"/><circle cx="${x + 6}" cy="-1.5" r="2" fill="#fff4e0"/></g>`;
  return umbra(44, 5) + resp(`<path d="M-18 -38 Q-46 -36 -62 -10 Q-40 -18 -12 -20 Z" fill="${B}"/>${placi([[-50, -22, -60, 5], [-38, -32, -45, 6]])}
${picior(-6, U, m ? 14 : 0)}${placi([[-24, -60, -40, 7], [-16, -74, -25, 8], [-6, -84, -8, 7]])}
<ellipse cx="4" cy="-48" rx="28" ry="32" fill="${B}"/><path d="M-24 -40 A28 32 0 0 0 32 -40 A28 22 0 0 1 -24 -40 Z" fill="${U}" opacity=".3"/>
<ellipse cx="12" cy="-42" rx="16" ry="22" fill="${A}"/><path d="M2 -52 H22 M0 -42 H24 M2 -32 H22" stroke="#cfdca6" stroke-width="1.6"/>
${picior(14, B, m ? -14 : 0)}
<path d="M26 -60 q10 2 12 10" stroke="${B}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M24 -50 q10 2 12 9" stroke="${U}" stroke-width="6" fill="none" stroke-linecap="round"/>
${G(16, -92, 1, capDino(s))}`);
}

// 🦥 leneșul: blană maro-cenușie, mască deschisă, pete închise în jurul ochilor
const LEN = { B: '#a88c70', U: '#8a7058', A: '#ead8bd', M: '#7a5a40' };
function capLenes(s) {
  const { B, A, M } = LEN;
  const ochiL = s.ochi === 'inchisi'
    ? ochi(11, -2, { stare: 'inchisi', r: 4, culoare: '#2a1a10' })
    : `<circle cx="-11" cy="-2" r="5.6" fill="#fbf6ea"/><circle cx="11" cy="-2" r="5.6" fill="#fbf6ea"/>${ochi(11, -2, { stare: s.ochi, r: 3.8, pleoapa: M })}`;
  return `<circle r="28" fill="${B}"/><path d="M-10 -26 q4 -8 10 -2 q4 -8 10 2" fill="${B}"/><ellipse cy="3" rx="23" ry="19" fill="${A}"/>
<ellipse cx="-11" cy="-1" rx="10" ry="6.5" fill="${M}" transform="rotate(20 -11 -1)"/><ellipse cx="11" cy="-1" rx="10" ry="6.5" fill="${M}" transform="rotate(-20 11 -1)"/>
${ochiL}${nas(8, 4.5, 3.4)}${gura(14, { fata: s.fata, l: 5 })}${obraji(17, 10, 4)}`;
}
function lenes(s) {
  const { B, U, A } = LEN;
  const dorm = s.poza === 'doarme';
  const gheara = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-4 0 q0 6 -2 9 M0 0 q0 6 0 9 M4 0 q0 6 2 9" stroke="#f3e6cf" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
  const brate = dorm
    ? `<path d="M-24 -54 Q-8 -40 14 -38" stroke="${U}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M24 -54 Q8 -40 -12 -36" stroke="${B}" stroke-width="11" fill="none" stroke-linecap="round"/>`
    : `<path d="M-24 -54 Q-36 -36 -30 -16" stroke="${U}" stroke-width="11" fill="none" stroke-linecap="round"/>${gheara(-30, -14, 10)}<path d="M24 -54 Q42 -64 40 -86" stroke="${B}" stroke-width="11" fill="none" stroke-linecap="round"/>${gheara(40, -88, 180)}`;
  return umbra(36, 5) + resp(`<ellipse cx="-16" cy="-5" rx="12" ry="6" fill="${U}"/><ellipse cx="16" cy="-5" rx="12" ry="6" fill="${U}"/>${gheara(-20, -4, 20)}${gheara(20, -4, -20)}
<ellipse cx="0" cy="-34" rx="30" ry="32" fill="${B}"/><ellipse cx="0" cy="-28" rx="18" ry="20" fill="${A}" opacity=".55"/>${lum(-14, -54, 8, 3, 0.25)}
${brate}${G(0, dorm ? -74 : -80, 1, capLenes(s), dorm ? 12 : 0)}`);
}

// 🕷️ păianjenul: rotund, mov pastelat, ochi mari, prietenos
function paianjen(s) {
  const B = '#8a76c2', U = '#6f5aa6';
  const dorm = s.poza === 'doarme', m = s.poza === 'merge';
  const cy = dorm ? -30 : -44;
  const picioare = [];
  for (let i = 0; i < 4; i++) {
    for (const sg of [-1, 1]) {
      const unghi = m ? (i % 2 ? 6 : -6) * sg : 0;
      const K = dorm ? [[24, -8, 30], [30, -4, 38], [34, 0, 44], [36, 4, 50]][i] : [[30, -26, 38], [40, -18, 50], [46, -8, 60], [48, 4, 68]][i];
      const ax = sg * 16, ay = cy - 6 + i * 5, kx = sg * K[0], ky = cy + K[1], ex = sg * K[2];
      picioare.push(`<g transform="rotate(${unghi} ${ax} ${ay})"><path d="M${ax} ${ay} Q${r1((ax + kx) / 2)} ${ky - 4} ${kx} ${ky} L${ex} -3" stroke="${i % 2 ? U : B}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${ex}" cy="-3" rx="4" ry="2.8" fill="${U}"/></g>`);
    }
  }
  const och = s.ochi === 'inchisi'
    ? ochi(11, cy - 4, { stare: 'inchisi', r: 5, culoare: '#2a1a10' })
    : `<circle cx="-11" cy="${cy - 4}" r="10" fill="#fbf6ea"/><circle cx="11" cy="${cy - 4}" r="10" fill="#fbf6ea"/>${ochi(11, cy - 3, { stare: s.ochi, r: 6, pleoapa: '#fbf6ea' })}`;
  return umbra(44, 5) + resp(`${picioare.join('')}<circle cx="0" cy="${cy}" r="28" fill="${B}"/><path d="M-28 ${cy + 4} A28 28 0 0 0 28 ${cy + 4} A28 18 0 0 1 -28 ${cy + 4} Z" fill="${U}" opacity=".45"/>
${lum(-12, cy - 20, 9, 4, 0.35)}<circle cx="-14" cy="${cy - 20}" r="2.4" fill="#fff" opacity=".3"/><circle cx="16" cy="${cy - 14}" r="3" fill="${U}" opacity=".5"/>
${och}${gura(cy + 12, { fata: s.fata, l: 6 })}${obraji(19, cy + 8, 5)}`);
}

Object.assign(piese, {
  '🦄': pers('inorog', 85, 184, inorog),
  '🦖': pers('dinozaur', 70, 122, dino),
  '🐆': pers('ghepard', 75, 110, ghepard),
  '🦥': pers('leneș', 55, 110, lenes),
  '🕷️': pers('păianjen', 22, 80, paianjen),
});

export default piese;

// 🛏️ Obiectele din casă (partea 1): patul, fereastra, jucăriile, luminile, hainele, cărțile, ceasurile,
// mobila și instrumentele. Desenate în stilul mostrei „Ursulețul care număra stelele” (desen.mjs):
// forme plate și rotunde, umbră ca a doua formă mai închisă, lumină ca pată albă mică.
// Fiecare piesă are baza în (0,0) și crește în sus (y negativ). Strălucirile folosesc #il-halou din STIL.
import { ochi, gura, obraji, umbra, uid, alege, CULORI } from '../baza.mjs';

const { lemn: LEMN, lemnInchis: LEMN_I, lemnDeschis: LEMN_D } = CULORI;
const PETICE = ['#e07a6a', '#f2c46d', '#7fb38f', '#8aa6e0', '#d99ac2', '#f0a36b'];
const ALAMA = '#d9a44a';
const ALAMA_I = '#a8772e';
const HARTIE = '#fbf3df';
const lum = (x, y, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
const tr = (x, y, s = 1, r = 0, c = '') => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}${r ? ` rotate(${r})` : ''}">${c}</g>`;

/** Flacăra caldă, cu halou, cu baza în (0,0). */
const flacara = (s = 1) => `<g transform="scale(${s})"><g class="il-licar"><circle cy="-7" r="20" fill="url(#il-halou)"/><path d="M0 -15 C4 -10 6 -6 6 -3 A6 6 0 0 1 -6 -3 C-6 -7 -3 -10 0 -15Z" fill="#ffb648"/><path d="M0 -9 C2 -6 3 -4 3 -2.5 A3 3 0 0 1 -3 -2.5 C-3 -5 -1 -7 0 -9Z" fill="#fff3c4"/></g></g>`;
/** O floricică (cinci petale). */
const floare = (x, y, r = 3, c = '#f2c46d', m = '#e8823c') => {
  let p = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180;
    p += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(r * 0.75).toFixed(1)}" fill="${c}"/>`;
  }
  return `${p}<circle cx="${x}" cy="${y}" r="${(r * 0.6).toFixed(1)}" fill="${m}"/>`;
};
/** Creionul, culcat, cu vârful la dreapta, centrat în (0,0). */
const creion = (L = 44, c = '#f2c46d') => {
  const a = -L / 2;
  const b = L / 2 - 10;
  return `<rect x="${a}" y="-3.5" width="6" height="7" rx="2.5" fill="#e98fa0"/><rect x="${a + 5}" y="-3.8" width="4" height="7.6" fill="#b7bcc8"/>
<rect x="${a + 9}" y="-3.5" width="${b - a - 9}" height="7" fill="${c}"/><rect x="${a + 9}" y="0.6" width="${b - a - 9}" height="2.9" fill="#000" opacity=".12"/>
<path d="M${b} -3.5 L${b + 9} 0 L${b} 3.5Z" fill="#f1cf9c"/><path d="M${b + 6} -1.2 L${b + 9.5} 0 L${b + 6} 1.2Z" fill="#4a3a33"/>`;
};

// ---------------------------------------------------------------- patul
function pat(o = {}, cap = '') {
  const c = uid('pat');
  const sus = cap ? 'M-66 -36 C-56 -38 -48 -40 -34 -45 C-10 -55 34 -52 66 -42' : 'M-66 -37 C-52 -39 -40 -41 -26 -43 C0 -46 34 -46 66 -42';
  const jos = 'L68 -12 Q0 -7 -66 -12 Z';
  let p = '';
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) p += `<rect x="${-66 + k * 20}" y="${-58 + r * 16}" width="20" height="16" fill="${PETICE[(k + r * 2) % 6]}"/>`;
  const cearsaf = `<path d="${sus}" fill="none" stroke="#f4efe6" stroke-width="7" stroke-linecap="round"/>`;
  return `${umbra(78, 5)}
<rect x="-77" y="-86" width="12" height="86" rx="4" fill="#9a5f35"/><circle cx="-71" cy="-88" r="7.5" fill="#9a5f35"/>
<rect x="64" y="-54" width="12" height="54" rx="4" fill="#9a5f35"/><circle cx="70" cy="-56" r="7.5" fill="#9a5f35"/>
<rect x="-70" y="-86" width="5" height="86" rx="2" fill="#000" opacity=".15"/><rect x="71" y="-54" width="5" height="54" rx="2" fill="#000" opacity=".15"/>
<rect x="-75" y="-82" width="4" height="78" rx="2" fill="#fff" opacity=".12"/><rect x="66" y="-50" width="4" height="46" rx="2" fill="#fff" opacity=".12"/>
<rect x="-66" y="-42" width="132" height="14" rx="6" fill="#f4efe6"/>
<rect x="-67" y="-30" width="134" height="18" rx="5" fill="${LEMN}"/><rect x="-67" y="-18" width="134" height="6" rx="3" fill="${LEMN_I}" opacity=".6"/>
<rect x="-62" y="-27" width="124" height="3" rx="1.5" fill="${LEMN_D}" opacity=".7"/>
<ellipse cx="-44" cy="-47" rx="24" ry="10" fill="#f4efe6"/><ellipse cx="-44" cy="-43" rx="23" ry="6" fill="#e4dccd"/>${lum(-52, -51, 8, 3, 0.6)}
${cap ? tr(-42, -60, 0.6, 0, cap) : ''}
<g class="il-respira"><path d="${sus} ${jos}" fill="#c9634f"/>
<clipPath id="${c}"><path d="${sus} ${jos}"/></clipPath><g clip-path="url(#${c})" opacity=".95">${p}</g>
<path d="${sus}" transform="translate(0 5)" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3.5 3.5" opacity=".7"/>${cearsaf}</g>`;
}

// ---------------------------------------------------------------- fereastra
function fereastra() {
  const g = uid('fer');
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2f63"/><stop offset="1" stop-color="#4a63a8"/></linearGradient></defs>
<rect x="-52" y="-112" width="104" height="5" rx="2.5" fill="#3a2212"/>
<rect x="-40" y="-102" width="80" height="88" rx="8" fill="url(#${g})"/>
<path d="M-40 -34 Q-20 -46 0 -38 T40 -40 V-14 H-40Z" fill="#16352c"/><path d="M-26 -44 l-7 14 h14Z M22 -46 l-8 16 h16Z" fill="#1f4a3a"/>
<circle cx="20" cy="-82" r="9" fill="#fff7d6"/><circle cx="24" cy="-85" r="8" fill="#2a3f80"/>
<circle cx="-22" cy="-84" r="1.6" fill="#ffe98a" class="il-clipeste"/><circle cx="-12" cy="-70" r="1.2" fill="#ffe98a" class="il-clipeste" style="animation-delay:1.2s"/><circle cx="8" cy="-64" r="1" fill="#dfe6ff"/>
<path d="M-34 -96 L-14 -96 L-34 -60Z" fill="#fff" opacity=".1"/>
<rect x="-40" y="-102" width="80" height="88" rx="8" fill="none" stroke="#5b3a20" stroke-width="7"/>
<path d="M0 -102 V-14 M-40 -58 H40" stroke="#5b3a20" stroke-width="5"/>
<rect x="-48" y="-14" width="96" height="9" rx="3" fill="#4a2c17"/><rect x="-46" y="-6" width="92" height="3" rx="1.5" fill="#000" opacity=".2"/>
<path d="M-54 -108 Q-44 -60 -48 -8 L-58 -8 Q-58 -60 -58 -108Z" fill="#6a8fc9"/><path d="M54 -108 Q44 -60 48 -8 L58 -8 Q58 -60 58 -108Z" fill="#6a8fc9"/>
<path d="M-56 -108 Q-50 -60 -53 -8" stroke="#4f72ad" stroke-width="2" fill="none"/><path d="M56 -108 Q50 -60 53 -8" stroke="#4f72ad" stroke-width="2" fill="none"/>`;
}

// ---------------------------------------------------------------- ursulețul de pluș
function ursPlus(o = {}) {
  const b = '#c98a52', u = '#a56a3a', d = '#ecc9a0';
  const och = o.ochi === 'inchisi'
    ? '<path d="M-7 -31 q2.5 2 5 0 M2 -31 q2.5 2 5 0" stroke="#2a1a10" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
    : '<circle cx="-4.5" cy="-31" r="2.2" fill="#2a1a10"/><circle cx="4.5" cy="-31" r="2.2" fill="#2a1a10"/><circle cx="-3.8" cy="-31.8" r=".7" fill="#fff"/><circle cx="5.2" cy="-31.8" r=".7" fill="#fff"/>';
  return `${umbra(18, 3)}
<ellipse cx="-12" cy="-12" rx="5" ry="8" fill="${b}" transform="rotate(30 -12 -12)"/><ellipse cx="12" cy="-12" rx="5" ry="8" fill="${b}" transform="rotate(-30 12 -12)"/>
<ellipse cx="0" cy="-12" rx="12" ry="12" fill="${b}"/><ellipse cx="0" cy="-10" rx="7" ry="7.5" fill="${d}"/>
<path d="M-3 -12 h6 M-3 -9 h6" stroke="${u}" stroke-width=".8" stroke-dasharray="1.2 1"/>
<ellipse cx="-9" cy="-4" rx="7" ry="5" fill="${b}"/><ellipse cx="9" cy="-4" rx="7" ry="5" fill="${b}"/>
<circle cx="-11" cy="-4" r="3" fill="${d}"/><circle cx="11" cy="-4" r="3" fill="${d}"/>
<circle cx="-9.5" cy="-40" r="4.5" fill="${b}"/><circle cx="9.5" cy="-40" r="4.5" fill="${u}"/><circle cx="-9.5" cy="-40" r="2.2" fill="${d}"/><circle cx="9.5" cy="-40" r="2.2" fill="${d}" opacity=".8"/>
<circle cx="0" cy="-30" r="11" fill="${b}"/><path d="M-11 -29 a11 11 0 0 0 22 0 a11 8 0 0 1 -22 0" fill="${u}" opacity=".35"/>
<ellipse cx="0" cy="-26.5" rx="5.5" ry="4" fill="${d}"/><path d="M-2 -28.5 h4 l-2 2.2z" fill="#2a1a10" stroke="#2a1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M0 -26 v1.5 M-2 -24.2 q2 1.4 4 0" stroke="#2a1a10" stroke-width=".9" fill="none" stroke-linecap="round"/>
${och}<ellipse cx="-7.5" cy="-27" rx="2" ry="1.3" fill="#e78a7a" opacity=".5"/><ellipse cx="7.5" cy="-27" rx="2" ry="1.3" fill="#e78a7a" opacity=".5"/>
<path d="M-6 -20 l-5 -3 v6z M6 -20 l5 -3 v6z" fill="#d9534f"/><circle cx="0" cy="-20" r="2" fill="#b8423f"/>${lum(-4, -36, 3, 1.6, 0.35)}`;
}

// ---------------------------------------------------------------- luminile
function bec() {
  return `<g class="il-clipeste"><circle cx="0" cy="-22" r="24" fill="url(#il-halou)"/></g>
<path d="M-17 -34 l-4 -3 M17 -34 l4 -3 M-20 -20 h-5 M20 -20 h5 M0 -42 v-3" stroke="#ffd25a" stroke-width="2" stroke-linecap="round"/>
<path d="M-11 -23 a11 11 0 1 1 22 0 c0 5 -4 8 -5 13 h-12 c-1 -5 -5 -8 -5 -13z" fill="#ffe58a"/>
<path d="M4 -32 a8 8 0 0 1 3 9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M-3 -10 v-6 l1.5 -4 l1.5 3 l1.5 -3 l1.5 4 v6" stroke="#e8a23c" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
<rect x="-6" y="-10" width="12" height="7" rx="1.5" fill="#9aa3b5"/><path d="M-6 -7.5 h12 M-6 -5 h12" stroke="#7a8296" stroke-width="1"/><path d="M-3.5 -3 h7 l-2 3 h-3z" fill="#5f6678"/>`;
}
function lumanare() {
  return `<ellipse cx="0" cy="-2" rx="15" ry="4" fill="${ALAMA_I}"/><ellipse cx="0" cy="-3.5" rx="14" ry="3.5" fill="${ALAMA}"/>
<path d="M13 -4 q8 -1 7 -6 q-1 -4 -6 -2" stroke="${ALAMA}" stroke-width="2.4" fill="none"/>
<rect x="-5" y="-25" width="10" height="22" rx="2" fill="${HARTIE}"/><rect x="1" y="-25" width="4" height="22" rx="2" fill="#e8dcc0"/>
<path d="M-5 -24 q0 6 2 6 q2 0 2 -5" fill="#fff"/><ellipse cx="0" cy="-25" rx="5" ry="1.4" fill="#efe3c6"/>
<path d="M0 -25 v-3" stroke="#4a3a33" stroke-width="1.2"/>${tr(0, -27, 0.85, 0, flacara())}`;
}
function felinar() {
  return `<g class="il-licar"><circle cx="0" cy="-24" r="30" fill="url(#il-halou)"/></g>
<circle cx="0" cy="-49" r="5" fill="none" stroke="#5b4033" stroke-width="2"/>
<path d="M-9 -38 L-5 -44 H5 L9 -38Z" fill="#b5584a"/><rect x="-12" y="-39" width="24" height="4" rx="2" fill="#8f4136"/>
<rect x="-10" y="-35" width="20" height="23" rx="4" fill="#ffd98a"/><circle cx="0" cy="-22" r="9" fill="#fff3c4" opacity=".6"/>
<g transform="translate(0 -17)" class="il-licar"><path d="M0 -12 C3 -8 5 -5 5 -2.5 A5 5 0 0 1 -5 -2.5 C-5 -5 -2.5 -8 0 -12Z" fill="#ffb648"/><path d="M0 -7 C1.5 -5 2.5 -3.5 2.5 -2 A2.5 2.5 0 0 1 -2.5 -2 C-2.5 -3.5 -1 -5 0 -7Z" fill="#fff3c4"/></g>
<rect x="-3" y="-17" width="6" height="4" rx="1" fill="#c9b07a"/>
<path d="M-10 -31 V-14 M10 -31 V-14 M-4 -35 V-12 M4 -35 V-12" stroke="#5b4033" stroke-width="1.6"/>${lum(-6, -28, 1.5, 4, 0.5)}
<rect x="-13" y="-12" width="26" height="6" rx="2.5" fill="#b5584a"/><rect x="-15" y="-6" width="30" height="6" rx="3" fill="#8f4136"/>`;
}
function lanterna() {
  return `<path d="M14 -12 L52 -26 Q58 -10 52 6 L14 -6Z" fill="#fff3c4" opacity=".35" class="il-licar"/>
${umbra(22, 2.5)}
<rect x="-30" y="-14" width="30" height="11" rx="4" fill="#4f7bd1"/><rect x="-30" y="-8" width="30" height="5" rx="2.5" fill="#000" opacity=".15"/>
<path d="M0 -14 L10 -18 Q14 -9 10 0 L0 -3Z" fill="#3e66b8"/><ellipse cx="11" cy="-9" rx="3" ry="9" fill="#fff3c4"/><ellipse cx="11" cy="-9" rx="1.6" ry="6" fill="#fff"/>
<rect x="-16" y="-17" width="7" height="4" rx="1.5" fill="#e07a6a"/><path d="M-26 -14 v11 M-22 -14 v11" stroke="#2f4f94" stroke-width="1.2"/>${lum(-18, -12, 9, 1.2, 0.35)}`;
}
function lampaGaz() {
  return `<g class="il-licar"><circle cx="0" cy="-26" r="26" fill="url(#il-halou)"/></g>
<ellipse cx="0" cy="-2" rx="13" ry="3" fill="${ALAMA_I}"/>
<path d="M-12 -3 Q-15 -12 -8 -17 H8 Q15 -12 12 -3Z" fill="#7fb38f"/><path d="M2 -17 H8 Q15 -12 12 -3 H4 Q8 -10 2 -17Z" fill="#000" opacity=".14"/>${lum(-7, -10, 2, 3.5, 0.45)}
<rect x="-7" y="-21" width="14" height="5" rx="1.5" fill="${ALAMA}"/><path d="M7 -19 h4" stroke="${ALAMA}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-5 -21 Q-9 -28 -5 -32 Q-3 -35 -3 -42 H3 Q3 -35 5 -32 Q9 -28 5 -21Z" fill="#fffaf0" opacity=".42"/>
${tr(0, -23, 0.62, 0, flacara())}
<path d="M-3.5 -32 Q-7 -28 -4 -23" stroke="#fff" stroke-width="1.2" fill="none" opacity=".7"/>`;
}

// ---------------------------------------------------------------- lâna și cusutul
function ghem() {
  return `<path d="M-14 -30 L16 -4 M-4 -34 L24 -12" stroke="${LEMN_D}" stroke-width="2.4" stroke-linecap="round"/><circle cx="-14" cy="-30" r="2.4" fill="${LEMN}"/><circle cx="-4" cy="-34" r="2.4" fill="${LEMN}"/>
<path d="M8 -2 q10 2 16 -1 t14 1" stroke="#d9534f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
${umbra(13, 2.5)}<circle cx="0" cy="-12" r="12" fill="#d9534f"/>
<path d="M-9 -20 Q0 -10 -2 0 M-3 -23.5 Q8 -12 4 0 M5 -23 Q12 -16 11 -6 M-12 -14 Q-2 -14 10 -22 M-11 -6 Q2 -8 12 -16" stroke="#b03c38" stroke-width="1.4" fill="none"/>
${lum(-5, -17, 3.5, 2, 0.35, -30)}`;
}
function mosor() {
  return `${umbra(11, 2)}<ellipse cx="0" cy="-3" rx="10" ry="3" fill="${LEMN_I}"/>
<rect x="-7" y="-18" width="14" height="15" fill="#e07a6a"/><path d="M-7 -15 h14 M-7 -12 h14 M-7 -9 h14 M-7 -6 h14" stroke="#c45a4b" stroke-width=".9"/>
<rect x="2" y="-18" width="5" height="15" fill="#000" opacity=".1"/>${lum(-4, -11, 1.4, 5, 0.4)}
<rect x="-10" y="-6" width="20" height="3" fill="${LEMN}"/><ellipse cx="0" cy="-19" rx="10" ry="3" fill="${LEMN}"/><ellipse cx="0" cy="-19.5" rx="10" ry="2.6" fill="${LEMN_D}"/><ellipse cx="0" cy="-19.5" rx="2" ry=".8" fill="${LEMN_I}"/>
<path d="M7 -8 q8 1 9 6 q1 3 -3 2" stroke="#e07a6a" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
}
function ac() {
  return `<circle cx="-12" cy="-6" r="5" fill="#8aa6e0"/><circle cx="-13.5" cy="-7" r="1" fill="#5a78b8"/><circle cx="-10.5" cy="-7" r="1" fill="#5a78b8"/><circle cx="-13.5" cy="-4.5" r="1" fill="#5a78b8"/><circle cx="-10.5" cy="-4.5" r="1" fill="#5a78b8"/>
<path d="M-4 -2 L13 -26" stroke="#aeb6c6" stroke-width="2.2" stroke-linecap="round"/><path d="M-4 -2 L-5 0" stroke="#aeb6c6" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="11.6" cy="-24" rx="1" ry="2.4" fill="#fff" transform="rotate(35 11.6 -24)"/>
<path d="M11.6 -24 q8 2 6 10 q-3 8 4 12 q4 2 6 -1" stroke="#d9534f" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M11.6 -24 q-6 4 -2 9" stroke="#d9534f" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
}

// ---------------------------------------------------------------- hainele
function fular(o = {}) {
  const c = alege(['#d9534f', '#6fa8a0', '#8aa6e0', '#e8a23c'], o.v);
  const dungi = (x, y0, n) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y0 + i * 7}" width="10" height="3" fill="#fff4dc"/>`).join('');
  return `<ellipse cx="0" cy="-30" rx="15" ry="6" fill="none" stroke="${c}" stroke-width="8"/>
<path d="M-15 -30 a15 6 0 0 0 30 0" fill="none" stroke="#000" stroke-width="8" opacity=".12"/>
<path d="M-2 -27 l-8 21 h10 l6 -19z" fill="${c}"/><path d="M-10 -6 l-1 5 M-7 -6 l-1 5 M-4 -6 l-.5 5 M-1 -6 v5" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>
<g transform="rotate(16 -5 -16)">${dungi(-10, -22, 2)}</g>
<path d="M4 -27 l2 24 h10 l-4 -24z" fill="${c}"/><path d="M4 -27 l2 24 h10 l-4 -24z" fill="#000" opacity=".1"/><path d="M7 -3 v5 M10 -3 v5 M13 -3 v5 M16 -3 v5" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>
<g transform="rotate(-6 10 -14)">${dungi(5, -21, 2)}</g>${lum(-8, -33, 4, 1.2, 0.4)}`;
}
const manusa = (c) => `<rect x="-7" y="-6" width="14" height="6" rx="2" fill="#fff4dc"/><path d="M-6 -6 h12 M-6 -3 h12" stroke="${c}" stroke-width=".8" stroke-dasharray="1.5 1.5"/>
<path d="M-7 -6 V-17 Q-7 -24 0 -24 Q7 -24 7 -17 V-6Z" fill="${c}"/><ellipse cx="8" cy="-13" rx="3.4" ry="5.5" fill="${c}" transform="rotate(25 8 -13)"/>
<circle cx="-3" cy="-15" r="1.2" fill="#fff4dc"/><circle cx="2" cy="-18" r="1.2" fill="#fff4dc"/><circle cx="2" cy="-12" r="1.2" fill="#fff4dc"/>${lum(-3.5, -20, 2, 1.2, 0.35)}`;
function manusi() {
  return `${umbra(16, 2)}<path d="M-8 -4 q8 8 16 0" stroke="#fff4dc" stroke-width="1" fill="none"/>${tr(-7, 0, 1, -10, manusa('#c9534f'))}${tr(8, 0, 1, 8, manusa('#d9635f'))}`;
}
function haina(o = {}) {
  const c = alege(['#d9775f', '#6fa8a0', '#8aa6e0', '#b28fd1', '#e8a23c'], o.v);
  return `<path d="M-6 -46 Q-5 -48 0 -47 Q5 -48 6 -46 L-12 -46 Z" fill="${c}"/>
<path d="M-12 -45 Q-18 -44 -20 -36 L-24 -8 H-16 L-15 -30 L-15 0 H15 L15 -30 L16 -8 H24 L20 -36 Q18 -44 12 -45Z" fill="${c}"/>
<path d="M0 -42 L15 -30 L15 0 H0Z" fill="#000" opacity=".1"/><path d="M-24 -10 h8 v2 h-8z M16 -10 h8 v2 h-8z" fill="#fff" opacity=".35"/>
<path d="M-7 -45 L0 -34 L7 -45 L12 -45 L3 -30 H-3 L-12 -45Z" fill="#fff" opacity=".28"/><path d="M0 -34 V0" stroke="#000" stroke-width="1" opacity=".2"/>
<circle cx="-3" cy="-26" r="1.6" fill="#5b3a23"/><circle cx="-3" cy="-17" r="1.6" fill="#5b3a23"/><circle cx="-3" cy="-8" r="1.6" fill="#5b3a23"/>
<path d="M-13 -14 h7 v5 h-7z M6 -14 h7 v5 h-7z" fill="#000" opacity=".12"/>`;
}
const papuc = (c, u) => `<path d="M-19 0 H14 Q20 0 20 -5 Q20 -12 10 -12 Q2 -12 -2 -7 L-16 -6 Q-20 -5 -19 0Z" fill="${c}"/>
<path d="M-19 -2 H20 L19.5 0 H-19Z" fill="#fff" opacity=".6"/><path d="M-1 -7 Q4 -11 10 -11" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45"/>
<ellipse cx="7" cy="-15" rx="1.8" ry="4" fill="${u}" transform="rotate(-15 7 -15)"/><ellipse cx="11" cy="-15" rx="1.8" ry="4" fill="${u}" transform="rotate(12 11 -15)"/>
<ellipse cx="7" cy="-15" rx=".8" ry="2.6" fill="#f2b6c0" transform="rotate(-15 7 -15)"/><ellipse cx="11" cy="-15" rx=".8" ry="2.6" fill="#f2b6c0" transform="rotate(12 11 -15)"/>
<circle cx="12" cy="-8" r=".9" fill="#2a1a10"/><circle cx="16" cy="-8" r=".9" fill="#2a1a10"/><circle cx="14.5" cy="-6.4" r=".8" fill="#e98fa0"/>`;
function papuci() {
  return `${umbra(34, 3)}${tr(-12, -1, 0.95, 0, papuc('#4f72ad', '#eef1fb'))}${tr(10, 0, 1, 0, papuc('#6a8fd6', '#fff'))}`;
}
const soseta = (c, d) => `<path d="M-6 -26 H6 V-12 Q6 -9 10 -7 L15 -5 Q19 -2 15 0 H-1 Q-8 0 -8 -8 L-6 -12Z" fill="${c}"/>
<rect x="-6.5" y="-27" width="13" height="4" rx="1" fill="${d}"/><rect x="-6" y="-21" width="12" height="2.5" fill="${d}"/><rect x="-6" y="-16" width="12" height="2.5" fill="${d}"/>
<path d="M11 -7.4 L15 -5 Q19 -2 15 0 H11Z" fill="${d}"/><path d="M-8 -8 Q-8 0 -2 0 L-3 -8Z" fill="${d}"/><path d="M1 -26 H6 V-12 Q6 -9 10 -7 L15 -5 Q19 -2 15 0 H8 Q4 -6 1 -12Z" fill="#000" opacity=".08"/>`;
function sosete() {
  return `${umbra(22, 2.5)}${tr(-10, 0, 1, -4, soseta('#e07a6a', '#fff4dc'))}${tr(8, 0, 1, 4, soseta('#7fb38f', '#f2c46d'))}`;
}
function tricou(o = {}) {
  const c = alege(['#8aa6e0', '#f2c46d', '#7fb38f', '#e07a6a', '#d99ac2'], o.v);
  return `<path d="M-7 -24 Q0 -20 7 -24 L18 -19 L22 -11 L15 -8 L13 -12 V0 H-13 V-12 L-15 -8 L-22 -11 L-18 -19Z" fill="${c}"/>
<path d="M0 -21 Q4 -21 7 -24 L18 -19 L22 -11 L15 -8 L13 -12 V0 H0Z" fill="#000" opacity=".1"/>
<path d="M-7 -24 Q0 -18 7 -24" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>
<circle cx="0" cy="-11" r="4.5" fill="#fff" opacity=".85"/><circle cx="0" cy="-11" r="2.2" fill="#f2a93b"/>`;
}
function ie() {
  const pct = (x, y) => `<path d="M${x} ${y - 1.6} l1.6 1.6 l-1.6 1.6 l-1.6 -1.6z" fill="#c9302c"/>`;
  return `<path d="M-6 -27 Q0 -24 6 -27 L16 -23 Q24 -18 24 -6 L17 -5 L14 -15 L13 0 H-13 L-14 -15 L-17 -5 L-24 -6 Q-24 -18 -16 -23Z" fill="#fffaf0"/>
<path d="M0 -25 Q3 -25 6 -27 L16 -23 Q24 -18 24 -6 L17 -5 L14 -15 L13 0 H0Z" fill="#000" opacity=".06"/>
<path d="M-6 -27 Q0 -23 6 -27" stroke="#c9302c" stroke-width="1.4" fill="none"/>
<path d="M-23 -9 L-17 -8 M23 -9 L17 -8" stroke="#c9302c" stroke-width="2.4"/><path d="M-21 -17 L-16 -16 M21 -17 L16 -16" stroke="#2a1a10" stroke-width="1.4" stroke-dasharray="1.6 1.2"/>
${pct(-20, -12)}${pct(20, -12)}${pct(-4, -19)}${pct(4, -19)}${pct(0, -15)}
${floare(-6, -10, 1.6, '#f2c46d', '#c9302c')}${floare(6, -10, 1.6, '#f2c46d', '#c9302c')}${floare(0, -5, 1.6, '#c9302c', '#f2c46d')}`;
}
function jobenul() {
  return `<ellipse cx="0" cy="-4" rx="22" ry="5" fill="#2e2a40"/>
<path d="M-13 -5 L-12 -28 Q0 -32 12 -28 L13 -5Z" fill="#3a3550"/><path d="M3 -30 Q8 -30 12 -28 L13 -5 H5Z" fill="#000" opacity=".18"/>
<path d="M-13 -11 Q0 -8 13 -11 L12.8 -6 Q0 -3 -13 -6Z" fill="#c9534f"/>
<ellipse cx="0" cy="-28.5" rx="12" ry="3" fill="#4a4566"/>${lum(-8, -20, 1.4, 6, 0.25)}
<path d="M-22 -4 Q0 2 22 -4" stroke="#000" stroke-width="1.5" fill="none" opacity=".2"/>`;
}
function cununa() {
  let s = `<ellipse cx="0" cy="-9" rx="22" ry="7" fill="none" stroke="#4f8a45" stroke-width="3"/>`;
  const fr = [[-21, -12, -60], [-13, -16, -20], [13, -16, 20], [21, -12, 60], [-17, -3, 40], [17, -3, -40]];
  for (const [x, y, r] of fr) s += `<ellipse cx="${x}" cy="${y}" rx="2" ry="4.5" fill="#5d9e4e" transform="rotate(${r} ${x} ${y})"/>`;
  const fl = [[-4, -15, '#fff4dc'], [6, -15.5, '#f2c46d'], [-17, -8, '#f2c46d'], [-9, -3, '#fff4dc'], [0, -1.8, '#f2c46d'], [9, -3, '#e98fa0'], [17, -8, '#fff4dc'], [-12, -14, '#e98fa0']];
  for (const [x, y, c] of fl) s += floare(x, y, 2.6, c, '#e8a23c');
  return s;
}
function sapca(o = {}) {
  const c = alege(['#e07a6a', '#4f72ad', '#7fb38f', '#f2a93b'], o.v);
  return `${umbra(20, 2)}<path d="M2 -5 Q16 -7 22 -2 Q14 0 0 -1Z" fill="${c}"/><path d="M2 -4 Q16 -6 22 -2 Q14 0 0 -1Z" fill="#000" opacity=".22"/>
<path d="M-14 -2 Q-15 -20 0 -20 Q14 -20 14 -4 Q0 -1 -14 -2Z" fill="${c}"/><path d="M4 -19.5 Q14 -18 14 -4 Q8 -3 6 -3 Q10 -12 4 -19.5Z" fill="#000" opacity=".12"/>
<path d="M0 -20 Q-4 -10 -4 -2 M0 -20 Q6 -10 7 -3" stroke="#000" stroke-width=".8" fill="none" opacity=".2"/><circle cx="0" cy="-20" r="1.8" fill="#fff"/>${lum(-7, -14, 2, 3, 0.3)}`;
}
function rochie(o = {}) {
  const c = alege(['#e98fa0', '#8aa6e0', '#f2c46d', '#b28fd1', '#7fb38f'], o.v);
  let b = '';
  for (const [x, y] of [[-12, -8], [-4, -5], [5, -9], [13, -5], [-8, -14], [8, -15], [0, -12], [-15, -3], [16, -2]]) b += `<circle cx="${x}" cy="${y}" r="1.5" fill="#fff" opacity=".75"/>`;
  return `<path d="M-5 -36 L-4 -31 M5 -36 L4 -31" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-8 -32 Q0 -28 8 -32 L9 -20 Q22 -8 21 0 Q0 4 -21 0 Q-22 -8 -9 -20Z" fill="${c}"/>
<path d="M2 -19 L9 -20 Q22 -8 21 0 Q14 1.5 6 2 Q10 -8 2 -19Z" fill="#000" opacity=".12"/>${b}
<path d="M-9 -21 Q0 -18 9 -21" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M0 -20 l-4 -3 v5z M0 -20 l4 -3 v5z" fill="#fff"/>
<path d="M-21 0 Q0 4 21 0" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 2" fill="none" opacity=".7"/>`;
}
function adidas() {
  return `${umbra(22, 2.5)}<path d="M-20 -4 L-19 -15 Q-18 -18 -14 -17 L-8 -15 Q-3 -10 6 -10 Q17 -10 21 -4Z" fill="#8aa6e0"/>
<path d="M6 -10 Q17 -10 21 -4 H9 Q11 -8 6 -10Z" fill="#fff" opacity=".55"/><path d="M-19 -15 Q-18 -18 -14 -17 L-14 -6 H-20Z" fill="#000" opacity=".1"/>
<path d="M-6 -13.6 l3 2.6 M-3 -11.8 l3 2.4 M0.6 -10.6 l2.4 2.4" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
<circle cx="-9" cy="-8.5" r="2.8" fill="#f2c46d"/><rect x="-21.5" y="-17" width="3" height="7" rx="1.5" fill="#e07a6a"/>
<rect x="-21" y="-5" width="43" height="5" rx="2.4" fill="#f4efe6"/><path d="M-20 -2.4 H21" stroke="#e07a6a" stroke-width="1.2"/>`;
}
function bocanc() {
  return `${umbra(22, 2.5)}<path d="M-16 -4 L-15 -28 H-3 L-2 -14 Q12 -14 18 -9 Q22 -6 21 -4Z" fill="#8a5a36"/>
<path d="M-3 -28 L-2 -14 Q12 -14 18 -9 Q22 -6 21 -4 H8 Q10 -10 -1 -10 Z" fill="#000" opacity=".12"/>
<rect x="-17" y="-30" width="15" height="4" rx="2" fill="#c9534f"/><rect x="-18" y="-5" width="40" height="5" rx="2" fill="#4a3329"/>
<path d="M-14 0 v-2 M-8 0 v-2 M-2 0 v-2 M4 0 v-2 M10 0 v-2 M16 0 v-2" stroke="#2f201a" stroke-width="1.4"/>
<path d="M-6 -25 l4 1 M-6 -21 l5 1 M-5 -17 l6 1 M-3 -13 l7 1" stroke="#f2c46d" stroke-width="1.3" stroke-linecap="round"/>
<circle cx="-6" cy="-25" r="1" fill="${ALAMA}"/><circle cx="-6" cy="-21" r="1" fill="${ALAMA}"/><circle cx="-5" cy="-17" r="1" fill="${ALAMA}"/>${lum(-12, -16, 1.4, 6, 0.25)}`;
}

// ---------------------------------------------------------------- cărți și hârtii
const randuri = (x, y, w, n, d = 3.2, c = '#c8bba2') => Array.from({ length: n }, (_, i) => `<path d="M${x} ${(y + i * d).toFixed(1)} h${i === n - 1 ? (w * 0.6).toFixed(1) : w}" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`).join('');
function carteDeschisa() {
  return `${umbra(26, 3)}<path d="M-25 -2 L-24 -20 Q-12 -23 0 -19 Q12 -23 24 -20 L25 -2 Q12 -5 0 -1 Q-12 -5 -25 -2Z" fill="#c9534f"/>
<path d="M-22 -4 L-22 -22 Q-11 -26 0 -21 V-3 Q-11 -8 -22 -4Z" fill="${HARTIE}"/><path d="M22 -4 L22 -22 Q11 -26 0 -21 V-3 Q11 -8 22 -4Z" fill="#f3e8cf"/>
<path d="M0 -21 V-3" stroke="#d8c9a8" stroke-width="1"/>
${randuri(-19, -19.5, 15, 4, 3.3)}<g transform="translate(11 -14)"><circle cx="-3" cy="-3" r="2.6" fill="#f2c46d"/><path d="M-7 4 Q-3 -1 1 3 Q4 0 7 4Z" fill="#7fb38f"/></g>
<path d="M3 -21.5 v9 l1.6 -1.6 l1.6 1.6 v-9.6" fill="#8aa6e0"/>`;
}
const carteCulcata = (w, h, c, x = 0) => `<rect x="${x - w / 2}" y="${-h}" width="${w}" height="${h}" rx="1.5" fill="${c}"/><rect x="${x - w / 2}" y="${-h * 0.45}" width="${w}" height="${h * 0.45}" fill="#000" opacity=".1"/><path d="M${x - w / 2 + 4} ${-h} v${h} M${x + w / 2 - 4} ${-h} v${h}" stroke="#fff" stroke-width="1.2" opacity=".45"/>`;
function teanc() {
  return `${umbra(24, 3)}${carteCulcata(44, 9, '#7fb38f')}${tr(2, -9, 1, 0, carteCulcata(38, 8, '#e07a6a'))}${tr(-2, -17, 1, 0, carteCulcata(34, 7, '#8aa6e0'))}
<path d="M-22 -1 h44 M-17 -10 h40" stroke="${HARTIE}" stroke-width="1.6" opacity=".9"/>
<g transform="translate(3 -24) rotate(-6)">${carteCulcata(28, 7, '#f2c46d')}<path d="M-10 -3.5 h20" stroke="#e8823c" stroke-width="1.4"/></g>`;
}
function caiet() {
  return `${umbra(14, 2)}<rect x="-11" y="-28" width="22" height="28" rx="2" fill="#2f6e5a"/><rect x="-11" y="-28" width="5" height="28" rx="2" fill="#1f4a3a"/>
<rect x="-3" y="-21" width="11" height="7" rx="1.2" fill="#fffaf0"/>${randuri(-1, -19, 7, 2, 2.6)}
<rect x="10" y="-27" width="1.6" height="26" fill="${HARTIE}"/>${lum(4, -6, 4, 1, 0.25)}`;
}
function carteAlbastra() {
  return `${umbra(16, 2)}<path d="M-12 -28 H10 L14 -25 V0 H-8 L-12 -3Z" fill="#f3e8cf"/><path d="M10 -28 L14 -25 V0 L10 -3Z" fill="#e2d4b2"/>
<rect x="-14" y="-29" width="24" height="27" rx="2" fill="#4f72ad"/><rect x="-14" y="-29" width="4" height="27" rx="1.5" fill="#3b5a92"/>
<circle cx="0" cy="-16" r="5" fill="none" stroke="#f2c46d" stroke-width="1.4"/><circle cx="0" cy="-16" r="1.6" fill="#f2c46d"/>
<path d="M-7 -25 h14 M-7 -7 h14" stroke="#f2c46d" stroke-width="1"/>${lum(-6, -22, 1.4, 4, 0.3)}`;
}
function carnet() {
  let sp = '';
  for (let i = 0; i < 6; i++) sp += `<path d="M${-9 + i * 3.6} -27 v4" stroke="#8a8f9c" stroke-width="1.4" stroke-linecap="round"/>`;
  return `${umbra(13, 2)}<rect x="-11" y="-25" width="22" height="25" rx="2" fill="#f2c46d"/><rect x="2" y="-25" width="9" height="25" rx="2" fill="#000" opacity=".07"/>
<rect x="-11" y="-25" width="22" height="4" fill="#e8a23c"/>${sp}<rect x="-6" y="-15" width="12" height="6" rx="1" fill="#fffaf0"/>
<path d="M6 0 v-6 l2 1.5 l2 -1.5 v6" fill="#e07a6a"/>`;
}
function foaie() {
  return `<g transform="rotate(-5)">${umbra(16, 2)}<path d="M-15 -1 V-26 H9 L15 -20 V-1Z" fill="#fffaf0"/><path d="M9 -26 V-20 H15Z" fill="#e8dcc0"/>
<path d="M-11 -6 a9 9 0 0 1 18 0" stroke="#e07a6a" stroke-width="2" fill="none"/><path d="M-9 -6 a7 7 0 0 1 14 0" stroke="#f2c46d" stroke-width="2" fill="none"/><path d="M-7 -6 a5 5 0 0 1 10 0" stroke="#7fb38f" stroke-width="2" fill="none"/><path d="M-5 -6 a3 3 0 0 1 6 0" stroke="#8aa6e0" stroke-width="2" fill="none"/>
<circle cx="-8" cy="-19" r="3" fill="#f2c46d"/><path d="M-8 -24 v-1.5 M-13 -19 h-1.5 M-4.5 -22.5 l1 -1 M-11.5 -22.5 l-1 -1" stroke="#f2c46d" stroke-width="1.1" stroke-linecap="round"/>
<path d="M-14 -4 H14" stroke="#7fb38f" stroke-width="1.6"/></g>`;
}
function sul() {
  return `${umbra(16, 2)}<rect x="-12" y="-26" width="24" height="22" fill="#f3e2b8"/>${randuri(-8, -21, 16, 5, 3.3, '#b89f72')}
<rect x="-14" y="-29" width="28" height="5" rx="2.5" fill="#e6cf9d"/><ellipse cx="-14" cy="-26.5" rx="1.6" ry="2.5" fill="#c9ad74"/><ellipse cx="14" cy="-26.5" rx="1.6" ry="2.5" fill="#c9ad74"/>
<rect x="-14" y="-6" width="28" height="6" rx="3" fill="#e6cf9d"/><ellipse cx="-14" cy="-3" rx="1.8" ry="3" fill="#c9ad74"/><ellipse cx="14" cy="-3" rx="1.8" ry="3" fill="#c9ad74"/>
<path d="M-14 -4 H14" stroke="#000" stroke-width="1" opacity=".1"/><path d="M8 -5 q-2 6 -5 7 M8 -5 q2 6 5 6" stroke="#c9534f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
}
function creionPiesa() { return `${umbra(14, 2)}${tr(0, -14, 1, -40, creion(40))}`; }
function creioane() {
  const c = (col) => `<rect x="-2.6" y="-16" width="5.2" height="16" rx="1" fill="${col}"/><rect x="-2.6" y="-12" width="5.2" height="8" fill="#fff" opacity=".45"/><path d="M-2.6 -16 L0 -22 L2.6 -16Z" fill="${col}"/><rect x="0.6" y="-16" width="2" height="16" fill="#000" opacity=".12"/>`;
  return `${umbra(14, 2)}${tr(-7, 0, 1, -18, c('#e07a6a'))}${tr(7, 0, 1, 18, c('#8aa6e0'))}${tr(0, 0, 1, 0, c('#f2c46d'))}${tr(-12, 0, 1, -36, c('#7fb38f'))}`;
}
function pensula() {
  return `${umbra(12, 2)}<g transform="translate(0 -15) rotate(-50)"><rect x="-20" y="-2.2" width="24" height="4.4" rx="2.2" fill="${LEMN}"/><rect x="-20" y="-2.2" width="24" height="1.6" rx=".8" fill="#fff" opacity=".25"/>
<rect x="4" y="-3" width="6" height="6" fill="#b7bcc8"/><path d="M10 -3 Q18 -3 21 0 Q18 3 10 3Z" fill="#f1cf9c"/><path d="M15 -2.4 Q19 -2 21 0 Q19 2 15 2.4Z" fill="#4f72ad"/></g>`;
}
function rigla() {
  let t = '';
  for (let i = 0; i <= 12; i++) t += `<path d="M${-30 + i * 5} -10 v${i % 2 ? 2.5 : 4.5}" stroke="#7c4e2b" stroke-width="1"/>`;
  return `${umbra(32, 2)}<rect x="-33" y="-10" width="66" height="9" rx="1.5" fill="#f2c46d"/><rect x="-33" y="-4" width="66" height="3" rx="1" fill="#000" opacity=".1"/>${t}`;
}
function caietCreion() {
  return `${umbra(16, 2)}<rect x="-14" y="-26" width="24" height="26" rx="1.5" fill="#fffaf0"/><path d="M-14 -26 h24 v4 h-24z" fill="#e07a6a"/>
${randuri(-11, -18, 18, 5, 3.5, '#a9c0e6')}<path d="M-9 -26 v26" stroke="#e8a6a0" stroke-width=".9"/>${tr(6, -10, 0.75, -55, creion(40, '#8aa6e0'))}`;
}
function plic() {
  return `${umbra(17, 2)}<rect x="-17" y="-22" width="34" height="22" rx="2" fill="#fffaf0"/><path d="M-17 0 L-4 -11 M17 0 L4 -11" stroke="#e2d4b2" stroke-width="1.2"/>
<path d="M-17 -22 L0 -9 L17 -22Z" fill="#f1e6cc"/><path d="M-16 -21.5 L0 -9 L16 -21.5" stroke="#d8c9a8" stroke-width="1" fill="none"/>
<path d="M0 -6.5 C-3 -9 -5 -11 -3 -13 C-1.5 -14.5 0 -13 0 -12 C0 -13 1.5 -14.5 3 -13 C5 -11 3 -9 0 -6.5Z" fill="#d9534f"/>
<rect x="9" y="-20" width="6" height="7" fill="#8aa6e0" stroke="#fff" stroke-width="1" stroke-dasharray="1 .8"/>`;
}
function calendar() {
  let g = '';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) g += `<rect x="${-14 + k * 6}" y="${-18 + r * 4.5}" width="4.6" height="3.4" rx=".6" fill="${r === 3 && k > 2 ? '#f0e6d2' : '#e6dcc6'}"/>`;
  return `<rect x="-17" y="-30" width="34" height="30" rx="2.5" fill="#fffaf0"/><rect x="-17" y="-30" width="34" height="9" rx="2.5" fill="#d9534f"/><rect x="-17" y="-24" width="34" height="3" fill="#d9534f"/>
${g}<circle cx="0.3" cy="-11.8" r="3.8" fill="none" stroke="#d9534f" stroke-width="1.2"/>
<rect x="-10" y="-33" width="2.4" height="6" rx="1.2" fill="#8a8f9c"/><rect x="7.6" y="-33" width="2.4" height="6" rx="1.2" fill="#8a8f9c"/><rect x="-16" y="-3" width="32" height="2" fill="#000" opacity=".07"/>`;
}

// ---------------------------------------------------------------- ceasurile
const cadran = (r, ora = -60, min = 0) => {
  let t = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30) * Math.PI / 180;
    const l = i % 3 ? r * 0.08 : r * 0.16;
    t += `<path d="M${(Math.sin(a) * (r * 0.84)).toFixed(1)} ${(-Math.cos(a) * (r * 0.84)).toFixed(1)} L${(Math.sin(a) * (r * 0.84 - l)).toFixed(1)} ${(-Math.cos(a) * (r * 0.84 - l)).toFixed(1)}" stroke="#5b3a23" stroke-width="${(r * 0.06).toFixed(1)}" stroke-linecap="round"/>`;
  }
  return `<circle r="${r}" fill="#fff8e6"/>${t}<path d="M0 0 L${(Math.sin(ora * Math.PI / 180) * r * 0.45).toFixed(1)} ${(-Math.cos(ora * Math.PI / 180) * r * 0.45).toFixed(1)} M0 0 L${(Math.sin(min * Math.PI / 180) * r * 0.68).toFixed(1)} ${(-Math.cos(min * Math.PI / 180) * r * 0.68).toFixed(1)}" stroke="#2a1a10" stroke-width="${(r * 0.08).toFixed(1)}" stroke-linecap="round"/><circle r="${(r * 0.09).toFixed(1)}" fill="#c9534f"/>`;
};
function ceasPerete() {
  return `<rect x="-17" y="-60" width="34" height="58" rx="4" fill="${LEMN}"/><rect x="5" y="-60" width="12" height="58" rx="4" fill="#000" opacity=".12"/>
<path d="M-21 -60 Q-21 -84 0 -86 Q21 -84 21 -60Z" fill="${LEMN_I}"/><path d="M-12 -86 Q0 -94 12 -86Z" fill="${LEMN}"/><circle cx="0" cy="-92" r="3" fill="${ALAMA}"/>
<rect x="-23" y="-62" width="46" height="5" rx="2" fill="${LEMN_I}"/>
${tr(0, -70, 1, 0, `<circle r="15" fill="${ALAMA}"/>${cadran(13, -50, 60)}`)}
<rect x="-11" y="-53" width="22" height="42" rx="3" fill="#3a2212"/><rect x="-11" y="-53" width="22" height="42" rx="3" fill="#ffd98a" opacity=".12"/>
<g class="il-leagana" style="transform-origin:50% 0"><path d="M0 -53 V-22" stroke="${ALAMA}" stroke-width="1.6"/><circle cx="0" cy="-20" r="6" fill="${ALAMA}"/><circle cx="-1.6" cy="-21.6" r="2" fill="#fff" opacity=".5"/></g>
<path d="M-9 -51 L-3 -51 L-9 -40Z" fill="#fff" opacity=".12"/>
<rect x="-20" y="-6" width="40" height="5" rx="2" fill="${LEMN_I}"/><path d="M-12 -1 L-8 4 H8 L12 -1Z" fill="${LEMN_I}"/>`;
}
function desteptator() {
  return `${umbra(14, 2)}<path d="M-9 -4 l-4 4 M9 -4 l4 4" stroke="#8f4136" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-6 0 a6 6 0 0 1 12 0Z" fill="${ALAMA}" transform="translate(-8 -24) rotate(-32)"/><path d="M-6 0 a6 6 0 0 1 12 0Z" fill="${ALAMA}" transform="translate(8 -24) rotate(32)"/>
<path d="M0 -26 v-3" stroke="#8f4136" stroke-width="2"/><rect x="-2.5" y="-30" width="5" height="2" rx="1" fill="#8f4136"/>
<circle cx="0" cy="-13" r="12" fill="#d9534f"/><path d="M-12 -12 a12 12 0 0 0 24 0 a12 9 0 0 1 -24 0" fill="#000" opacity=".14"/>${tr(0, -13, 1, 0, cadran(9, -60, 60))}${lum(-6, -19, 2.5, 1.4, 0.4, -40)}`;
}
function clepsidra() {
  return `${umbra(14, 2)}<rect x="-13" y="-4" width="26" height="4" rx="2" fill="${LEMN_I}"/><rect x="-13" y="-30" width="26" height="4" rx="2" fill="${LEMN_I}"/>
<path d="M-9 -26 Q-9 -18 -1.5 -15 Q-9 -12 -9 -4 H9 Q9 -12 1.5 -15 Q9 -18 9 -26Z" fill="#e8f2fb" opacity=".75"/>
<path d="M-5 -21 Q0 -18 5 -21 Q4 -17 1 -16 H-1 Q-4 -17 -5 -21Z" fill="#f2c46d"/><path d="M0 -16 V-6" stroke="#f2c46d" stroke-width="1"/>
<path d="M-8 -4 Q-5 -10 0 -10 Q5 -10 8 -4Z" fill="#f2c46d"/><path d="M-6 -24 Q-7 -19 -3 -16.5" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>
<rect x="-12" y="-26" width="2.4" height="22" rx="1.2" fill="${LEMN}"/><rect x="9.6" y="-26" width="2.4" height="22" rx="1.2" fill="${LEMN}"/>`;
}
function ceasBuzunar() {
  return `<path d="M0 -27 Q-14 -28 -16 -14 Q-17 -5 -12 -2" stroke="#b7bcc8" stroke-width="1.6" stroke-dasharray="2 1.2" fill="none"/>
<circle cx="0" cy="-26" r="2.6" fill="none" stroke="#b7bcc8" stroke-width="1.4"/><rect x="-1.8" y="-24" width="3.6" height="3" rx="1" fill="#9aa3b5"/>
<circle cx="0" cy="-11" r="10.5" fill="#b7bcc8"/><path d="M-10.5 -10 a10.5 10.5 0 0 0 21 0 a10.5 8 0 0 1 -21 0" fill="#000" opacity=".15"/>${tr(0, -11, 1, 0, cadran(8.4, -70, 30))}${lum(-5, -16, 2, 1.1, 0.5, -40)}`;
}
function cronometru() {
  return `${umbra(13, 2)}<rect x="-2.4" y="-29" width="4.8" height="4" rx="1" fill="#7a8296"/><rect x="-4" y="-30.5" width="8" height="2.4" rx="1.2" fill="#9aa3b5"/>
<path d="M9 -22 l3 -3" stroke="#9aa3b5" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="0" cy="-13" r="12" fill="#6fa8a0"/><circle cx="0" cy="-13" r="9.5" fill="#fff8e6"/>
<path d="M0 -13 L0 -22.5 A9.5 9.5 0 0 1 8.2 -17.7Z" fill="#e07a6a" opacity=".4"/>
<path d="M0 -21 v1.6 M7 -13 h-1.6 M0 -5 v-1.6 M-7 -13 h1.6" stroke="#5b3a23" stroke-width="1"/><path d="M0 -13 L5 -18" stroke="#c9302c" stroke-width="1.3" stroke-linecap="round"/><circle cx="0" cy="-13" r="1.2" fill="#2a1a10"/>${lum(-6, -19, 2, 1.2, 0.45, -40)}`;
}

// ---------------------------------------------------------------- mobila și casa
function usa() {
  return `${umbra(40, 4)}<rect x="-38" y="-142" width="76" height="142" rx="6" fill="#4a2c17"/>
<rect x="-32" y="-136" width="64" height="136" rx="4" fill="${LEMN}"/><rect x="10" y="-136" width="22" height="136" fill="#000" opacity=".1"/>
<rect x="-25" y="-126" width="50" height="44" rx="4" fill="${LEMN_I}"/><rect x="-22" y="-123" width="44" height="38" rx="3" fill="${LEMN_D}" opacity=".55"/>
<rect x="-25" y="-70" width="50" height="58" rx="4" fill="${LEMN_I}"/><rect x="-22" y="-67" width="44" height="52" rx="3" fill="${LEMN_D}" opacity=".55"/>
<circle cx="22" cy="-74" r="4.6" fill="${ALAMA}"/><circle cx="20.8" cy="-75.4" r="1.5" fill="#fff" opacity=".6"/><rect x="19" y="-68" width="6" height="2" rx="1" fill="${ALAMA_I}"/>
<rect x="-32" y="-116" width="5" height="10" rx="1.5" fill="#5b4033"/><rect x="-32" y="-30" width="5" height="10" rx="1.5" fill="#5b4033"/>
<rect x="-44" y="-3" width="88" height="4" rx="2" fill="#3a2212"/>`;
}
function scara() {
  let t = '';
  for (let i = 0; i < 6; i++) {
    const y = -12 - i * 17;
    const w = 19 - (i * 17 + 12) * 0.05;
    t += `<rect x="${(-w).toFixed(1)}" y="${y}" width="${(2 * w).toFixed(1)}" height="5" rx="2" fill="${LEMN_D}"/><rect x="${(-w).toFixed(1)}" y="${y + 3}" width="${(2 * w).toFixed(1)}" height="2" rx="1" fill="#000" opacity=".15"/>`;
  }
  return `${umbra(26, 3)}${t}<path d="M-21 0 L-13.5 -110" stroke="${LEMN}" stroke-width="6" stroke-linecap="round"/><path d="M21 0 L13.5 -110" stroke="${LEMN}" stroke-width="6" stroke-linecap="round"/>
<path d="M22.5 0 L15 -110" stroke="#000" stroke-width="2.4" opacity=".15"/><path d="M-22 -2 L-14.8 -108" stroke="#fff" stroke-width="1.2" opacity=".2"/>`;
}
function scaun() {
  return `${umbra(26, 3)}<rect x="-17" y="-64" width="5" height="64" rx="2" fill="${LEMN_I}"/><rect x="12" y="-64" width="5" height="64" rx="2" fill="${LEMN_I}"/>
<rect x="-19" y="-66" width="38" height="9" rx="4" fill="${LEMN}"/><rect x="-19" y="-60" width="38" height="3" rx="1.5" fill="#000" opacity=".12"/>
<rect x="-8" y="-57" width="4" height="24" fill="${LEMN}"/><rect x="-2" y="-57" width="4" height="24" fill="${LEMN}"/><rect x="4" y="-57" width="4" height="24" fill="${LEMN}"/>
<path d="M-17 -36 H17 L23 -29 H-23Z" fill="${LEMN_D}"/><rect x="-23" y="-29" width="46" height="5" rx="2" fill="${LEMN}"/>
<ellipse cx="0" cy="-33" rx="16" ry="4" fill="#d9775f"/><ellipse cx="0" cy="-34" rx="12" ry="2.4" fill="#e89a82"/>
<rect x="-23" y="-24" width="5" height="24" rx="2" fill="${LEMN}"/><rect x="18" y="-24" width="5" height="24" rx="2" fill="${LEMN}"/><rect x="20" y="-24" width="3" height="24" rx="1.5" fill="#000" opacity=".15"/>`;
}
function canapea(o = {}) {
  const c = alege(['#6fa8a0', '#d9775f', '#8aa6e0', '#b28fd1'], o.v);
  return `${umbra(58, 4)}<rect x="-50" y="-6" width="5" height="6" rx="1" fill="${LEMN_I}"/><rect x="45" y="-6" width="5" height="6" rx="1" fill="${LEMN_I}"/>
<rect x="-46" y="-50" width="92" height="30" rx="10" fill="${c}"/><rect x="-46" y="-50" width="92" height="30" rx="10" fill="#000" opacity=".12"/>
<rect x="-42" y="-48" width="41" height="26" rx="8" fill="${c}"/><rect x="1" y="-48" width="41" height="26" rx="8" fill="${c}"/>
<rect x="-46" y="-26" width="92" height="20" rx="6" fill="${c}"/><rect x="-46" y="-13" width="92" height="7" rx="3.5" fill="#000" opacity=".12"/><path d="M0 -26 V-10" stroke="#000" stroke-width="1.2" opacity=".15"/>
<rect x="-58" y="-38" width="16" height="32" rx="8" fill="${c}"/><rect x="42" y="-38" width="16" height="32" rx="8" fill="${c}"/><rect x="50" y="-38" width="8" height="32" rx="4" fill="#000" opacity=".12"/>
${lum(-52, -32, 2.5, 6, 0.3)}${lum(-26, -42, 10, 2.5, 0.2)}
<g transform="rotate(-12 -30 -30)"><rect x="-38" y="-38" width="16" height="15" rx="5" fill="#f2c46d"/><circle cx="-30" cy="-30.5" r="2" fill="#e8a23c"/></g>`;
}
function cada() {
  const bula = (x, y, r, d) => `<g class="il-pluteste" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#eaf4ff" opacity=".85"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.3).toFixed(1)}" fill="#fff"/></g>`;
  return `${umbra(40, 3)}<path d="M-34 -6 l-4 6 M34 -6 l4 6 M-26 -6 l-3 6 M26 -6 l3 6" stroke="${ALAMA}" stroke-width="3" stroke-linecap="round"/>
${bula(-18, -36, 7, 0)}${bula(-6, -40, 9, 1.2)}${bula(8, -37, 7.5, 2.4)}${bula(20, -35, 6, 0.6)}${bula(2, -48, 4, 1.8)}${bula(-24, -45, 3, 3)}
<path d="M-40 -32 H40 Q40 -6 22 -6 H-22 Q-40 -6 -40 -32Z" fill="#f4f6fb"/><path d="M10 -32 H40 Q40 -6 22 -6 H8 Q20 -16 10 -32Z" fill="#000" opacity=".08"/>
<rect x="-42" y="-34" width="84" height="5" rx="2.5" fill="#fff"/><path d="M-34 -24 Q-30 -14 -20 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".9"/>
<path d="M-38 -34 V-46 Q-38 -50 -33 -50 H-28" stroke="#b7bcc8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-38" cy="-42" r="2.4" fill="#9aa3b5"/>`;
}
function oglinda() {
  const g = uid('ogl');
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f1fb"/><stop offset="1" stop-color="#a9c3e0"/></linearGradient></defs>
<path d="M-8 -50 L0 -58 L8 -50" stroke="#5b4033" stroke-width="1.2" fill="none"/><circle cx="0" cy="-58" r="1.6" fill="#5b4033"/>
<ellipse cx="0" cy="-26" rx="19" ry="26" fill="${LEMN}"/><ellipse cx="0" cy="-26" rx="19" ry="26" fill="none" stroke="${LEMN_I}" stroke-width="2"/>
<ellipse cx="0" cy="-26" rx="14" ry="21" fill="url(#${g})"/>
<path d="M-8 -36 L-1 -43 M-9 -29 L3 -41 M3 -14 L8 -19" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`;
}
function tablou() {
  return `<path d="M-14 -36 L0 -46 L14 -36" stroke="#5b4033" stroke-width="1.2" fill="none"/><circle cx="0" cy="-46" r="1.6" fill="#5b4033"/>
<rect x="-24" y="-36" width="48" height="36" rx="2" fill="${ALAMA}"/><rect x="-24" y="-36" width="48" height="36" rx="2" fill="none" stroke="${ALAMA_I}" stroke-width="1.4"/>
<rect x="-19" y="-31" width="38" height="26" fill="#bfe0f2"/>
<path d="M-19 -13 Q-8 -22 4 -15 T19 -16 V-5 H-19Z" fill="#7fb38f"/><path d="M-19 -9 Q0 -15 19 -9 V-5 H-19Z" fill="#5d9e4e"/>
<circle cx="10" cy="-24" r="3.6" fill="#f2c46d"/><path d="M-12 -26 q3 -2 6 0 q3 -2 5 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-7 -11 v-5 h6 v5z" fill="#e07a6a"/><path d="M-8 -16 l4 -3.5 l4 3.5z" fill="#8f4136"/>`;
}
function ghiveci() {
  const f = (x, y, r, c = '#5d9e4e') => `<path d="M0 0 Q${x * 0.4} ${y * 0.6} ${x} ${y}" stroke="#3f7a3a" stroke-width="1.4" fill="none"/><ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="${c}" transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y} l${(Math.sin(r * Math.PI / 180) * 6).toFixed(1)} ${(-Math.cos(r * Math.PI / 180) * 6).toFixed(1)}" stroke="#3f7a3a" stroke-width=".8" opacity=".6"/>`;
  return `${umbra(15, 2.5)}<g transform="translate(0 -17)"><g class="il-leagana">${f(-18, -8, -65, '#4f8a45')}${f(18, -9, 62)}${f(-12, -16, -38)}${f(12, -18, 36, '#4f8a45')}${f(-4, -27, -10, '#4f8a45')}${f(6, -25, 14)}</g></g>
<path d="M-11 -14 L-8 0 H8 L11 -14Z" fill="#cf7a4f"/><path d="M2 -14 L11 -14 L8 0 H1Z" fill="#000" opacity=".12"/><rect x="-13" y="-18" width="26" height="5" rx="1.5" fill="#dd8a5c"/>`;
}
function cos() {
  let w = '';
  for (let i = 0; i < 9; i++) w += `<path d="M${-18 + i * 4.5} -20 L${-15 + i * 3.75} -1" stroke="#a8772e" stroke-width="1"/>`;
  return `${umbra(22, 3)}<path d="M-14 -22 Q-16 -36 0 -36 Q16 -36 14 -22" stroke="#b5823e" stroke-width="3" fill="none"/>
<path d="M-12 -22 Q-6 -30 0 -24 Q6 -30 12 -22Z" fill="#e07a6a"/><path d="M-6 -27 l2 3 M2 -27 l2 3" stroke="#fff" stroke-width="1.2" opacity=".7"/>
<path d="M-21 -21 H21 L17 0 H-17Z" fill="#d9a65a"/>${w}<path d="M-20 -14 H20 M-19 -8 H19" stroke="#b5823e" stroke-width="2"/>
<path d="M4 -21 H21 L17 0 H2Z" fill="#000" opacity=".1"/><rect x="-22" y="-23" width="44" height="4" rx="2" fill="#c08a42"/>`;
}
function cutie() {
  return `${umbra(24, 3)}<path d="M-20 -24 L-8 -18 V0 L-20 -6Z" fill="#b57f48"/><path d="M-8 -18 L22 -22 V-4 L-8 0Z" fill="#d39c60"/>
<path d="M-20 -24 L10 -28 L22 -22 L-8 -18Z" fill="#7a5230"/>
<path d="M-20 -24 L-30 -30 L-18 -34 L-8 -28Z" fill="#c48d54" transform="translate(4 2)"/><path d="M-8 -18 L-4 -30 L26 -34 L22 -22Z" fill="#e0ad72"/>
<path d="M10 -28 L22 -22 L30 -30 L16 -36Z" fill="#c48d54"/>
<rect x="2" y="-16" width="12" height="7" fill="#fff4dc" opacity=".8" transform="skewY(-7)"/>`;
}
function cadou(o = {}) {
  const c = alege(['#d9534f', '#8aa6e0', '#7fb38f', '#b28fd1'], o.v);
  const p = '#f2c46d';
  return `${umbra(18, 2.5)}<rect x="-15" y="-20" width="30" height="20" rx="2" fill="${c}"/><rect x="2" y="-20" width="13" height="20" rx="2" fill="#000" opacity=".12"/>
<rect x="-17" y="-26" width="34" height="7" rx="2" fill="${c}"/><rect x="-17" y="-21" width="34" height="2" fill="#000" opacity=".15"/>
<rect x="-3" y="-26" width="6" height="26" fill="${p}"/><path d="M0 -26 C-6 -36 -16 -32 -10 -27Z M0 -26 C6 -36 16 -32 10 -27Z" fill="${p}" stroke="#e8a23c" stroke-width="1.2"/><circle cx="0" cy="-26.5" r="2.6" fill="#e8a23c"/>${lum(-10, -14, 1.5, 4, 0.3)}`;
}
function balon(o = {}) {
  const c = alege(['#d9534f', '#8aa6e0', '#f2c46d', '#7fb38f', '#d99ac2'], o.v);
  return `<g class="il-pluteste"><path d="M0 -36 q4 8 -2 14 t2 14 t-1 8" stroke="#8a8f9c" stroke-width="1" fill="none"/>
<ellipse cx="0" cy="-50" rx="12" ry="14.5" fill="${c}"/><path d="M-12 -50 a12 14.5 0 0 0 24 0 a12 11 0 0 1 -24 0" fill="#000" opacity=".12"/>
<path d="M-2.4 -35.6 L2.4 -35.6 L1 -33.6 H-1Z" fill="${c}"/>${lum(-5, -56, 2.6, 4.5, 0.5, 25)}</g>`;
}
function funda() {
  return `<path d="M-2 -10 L-9 -1 L-6 0 L-4 -2 L0 -9Z M2 -10 L9 -1 L6 0 L4 -2 L0 -9Z" fill="#c9302c"/>
<path d="M0 -11 C-6 -19 -16 -16 -13 -10 C-11 -5 -5 -8 0 -11Z M0 -11 C6 -19 16 -16 13 -10 C11 -5 5 -8 0 -11Z" fill="#e05a5a"/>
<path d="M-3 -12 C-7 -15 -11 -14 -11 -12" stroke="#c9302c" stroke-width="1" fill="none"/><path d="M3 -12 C7 -15 11 -14 11 -12" stroke="#c9302c" stroke-width="1" fill="none"/>
<ellipse cx="0" cy="-11" rx="3" ry="3.4" fill="#c9302c"/>${lum(-9, -14, 2, 1, 0.45)}`;
}
function zmeu() {
  const f = (x, y, c) => `<path d="M${x} ${y} l-3 -2.4 v4.8z M${x} ${y} l3 -2.4 v4.8z" fill="${c}"/>`;
  return `<g class="il-leagana"><path d="M0 -36 Q-6 -28 2 -20 T0 -4" stroke="#8a8f9c" stroke-width="1" fill="none"/>${f(-2, -29, '#d9534f')}${f(1.5, -20, '#f2c46d')}${f(0.6, -11, '#8aa6e0')}
<path d="M0 -66 L14 -50 L0 -36 L-14 -50Z" fill="#e07a6a"/><path d="M0 -66 L14 -50 L0 -50Z" fill="#f2c46d"/><path d="M0 -50 L14 -50 L0 -36Z" fill="#8aa6e0"/><path d="M-14 -50 L0 -50 L0 -36Z" fill="#7fb38f"/>
<path d="M0 -66 V-36 M-14 -50 H14" stroke="#7c4e2b" stroke-width="1.2"/>${lum(-5, -55, 2, 3.5, 0.35, 45)}</g>
<path d="M0 -36 Q-14 -20 -22 0" stroke="#c8bba2" stroke-width=".8" fill="none" opacity=".8"/>`;
}

// ---------------------------------------------------------------- instrumentele
function clopotel() {
  return `<path d="M-5 -24 Q0 -32 5 -24" stroke="#8a5a36" stroke-width="2.6" fill="none"/>
<path d="M-3 -23 H3 Q9 -21 9 -12 Q9 -6 13 -4 H-13 Q-9 -6 -9 -12 Q-9 -21 -3 -23Z" fill="${ALAMA}"/><path d="M2 -23 Q9 -21 9 -12 Q9 -6 13 -4 H5 Q7 -14 2 -23Z" fill="#000" opacity=".12"/>
<rect x="-14" y="-5" width="28" height="3" rx="1.5" fill="${ALAMA_I}"/><circle cx="0" cy="-1" r="2.6" fill="#8a5a36"/>${lum(-4, -15, 1.6, 4.5, 0.5)}`;
}
function vioara() {
  return `<path d="M14 -46 L-12 -2" stroke="${LEMN_I}" stroke-width="1.8" stroke-linecap="round"/><path d="M13 -44 L-11 -3" stroke="#f4efe6" stroke-width=".8"/>
<g transform="rotate(-14 0 -20)"><ellipse cx="0" cy="-14" rx="10.5" ry="10" fill="#c0642e"/><ellipse cx="0" cy="-29" rx="8.5" ry="8" fill="#c0642e"/><rect x="-6" y="-26" width="12" height="9" fill="#c0642e"/>
<circle cx="-8.5" cy="-21.5" r="2.6" fill="#e9e2d0" opacity="0"/><path d="M-6.5 -20 q2 1.5 0 3 M6.5 -20 q-2 1.5 0 3" stroke="#8f4520" stroke-width="1.6" fill="none"/>
<ellipse cx="3" cy="-12" rx="6" ry="8" fill="#000" opacity=".12"/>
<path d="M-4 -24 q-1 4 0 7 M4 -24 q1 4 0 7" stroke="#2a1a10" stroke-width="1" fill="none"/>
<rect x="-1.8" y="-50" width="3.6" height="34" rx="1.5" fill="#2f241c"/><circle cx="0" cy="-52" r="2.8" fill="#8f4520"/>
<rect x="-4" y="-14" width="8" height="2" rx="1" fill="#e8c27a"/><path d="M-1 -48 V-6 M1 -48 V-6" stroke="#f4efe6" stroke-width=".5"/>
<ellipse cx="-4" cy="-4.5" rx="3.6" ry="2" fill="#2f241c"/>${lum(-5, -30, 1.6, 4, 0.35)}</g>`;
}
function fluier() {
  return `${umbra(14, 2)}<g transform="translate(0 -17) rotate(-55)"><rect x="-22" y="-2.6" width="44" height="5.2" rx="2.6" fill="${LEMN_D}"/><rect x="-22" y="0.4" width="44" height="2.2" rx="1.1" fill="#000" opacity=".14"/>
<path d="M-18 -2.6 v5.2 M18 -2.6 v5.2 M-14 -2.6 v5.2" stroke="${LEMN_I}" stroke-width="1"/>
<circle cx="-4" cy="-.4" r="1.2" fill="#4a2c17"/><circle cx="2" cy="-.4" r="1.2" fill="#4a2c17"/><circle cx="8" cy="-.4" r="1.2" fill="#4a2c17"/><circle cx="14" cy="-.4" r="1.2" fill="#4a2c17"/>
<path d="M-20 -1 h4" stroke="#4a2c17" stroke-width="1.2"/><path d="M-12 -1.8 h22" stroke="#fff" stroke-width=".8" opacity=".35"/></g>`;
}
function toba() {
  let z = '';
  for (let i = 0; i < 6; i++) z += `${i ? 'L' : 'M'}${-14 + i * 5.6} ${i % 2 ? -4 : -17}`;
  return `${umbra(17, 2.5)}<path d="M-15 -18 V-4 Q0 2 15 -4 V-18Z" fill="#d9534f"/><path d="M5 -17 V0 Q12 -1 15 -4 V-18Z" fill="#000" opacity=".12"/>
<path d="${z}" stroke="#fff4dc" stroke-width="1.3" fill="none"/>
<path d="M-15 -5 Q0 1 15 -5" stroke="#f2c46d" stroke-width="2.4" fill="none"/><ellipse cx="0" cy="-18" rx="15" ry="4.5" fill="#fff4dc"/><ellipse cx="0" cy="-18" rx="15" ry="4.5" fill="none" stroke="#f2c46d" stroke-width="2"/>
<path d="M-12 -32 L2 -20 M12 -32 L-2 -20" stroke="${LEMN_D}" stroke-width="2" stroke-linecap="round"/><circle cx="-12" cy="-32" r="2.6" fill="#f4efe6"/><circle cx="12" cy="-32" r="2.6" fill="#f4efe6"/>`;
}
function chitara() {
  return `<g transform="rotate(12 0 -20)"><rect x="-2.6" y="-50" width="5.2" height="30" fill="#5b3a23"/><path d="M-4 -56 H4 L3 -49 H-3Z" fill="#7c4e2b"/>
<circle cx="-4.6" cy="-54" r="1.2" fill="#e8e2d6"/><circle cx="-4.6" cy="-51" r="1.2" fill="#e8e2d6"/><circle cx="4.6" cy="-54" r="1.2" fill="#e8e2d6"/><circle cx="4.6" cy="-51" r="1.2" fill="#e8e2d6"/>
<path d="M-2 -44 h4 M-2 -38 h4 M-2 -32 h4" stroke="#c8bba2" stroke-width=".8"/>
<ellipse cx="0" cy="-13" rx="14" ry="12" fill="#e2913f"/><ellipse cx="0" cy="-29" rx="10.5" ry="10" fill="#e2913f"/><rect x="-9" y="-28" width="18" height="10" fill="#e2913f"/>
<path d="M-7.5 -22 q3 2 0 4 M7.5 -22 q-3 2 0 4" stroke="#c0642e" stroke-width="2.4" fill="none"/>
<ellipse cx="4" cy="-12" rx="8" ry="9" fill="#000" opacity=".1"/><circle cx="0" cy="-25" r="4.4" fill="#4a2c17"/><circle cx="0" cy="-25" r="5.4" fill="none" stroke="#c0642e" stroke-width="1"/>
<rect x="-6" y="-12" width="12" height="2.6" rx="1.3" fill="#5b3a23"/><path d="M-1.5 -50 V-11 M0 -50 V-11 M1.5 -50 V-11" stroke="#f4efe6" stroke-width=".45"/>${lum(-7, -31, 1.8, 4, 0.35)}</g>`;
}
function pian() {
  let k = '';
  for (let i = 0; i < 9; i++) k += `<rect x="${-22.5 + i * 5}" y="-22" width="4.6" height="9" rx=".8" fill="#fffaf0"/>`;
  for (const i of [0, 1, 3, 4, 5, 7]) k += `<rect x="${-19.4 + i * 5}" y="-22" width="2.8" height="5.4" rx=".6" fill="#2a1a10"/>`;
  return `${umbra(26, 3)}<rect x="-22" y="-8" width="4" height="8" fill="#8f4136"/><rect x="18" y="-8" width="4" height="8" fill="#8f4136"/>
<rect x="-25" y="-42" width="50" height="22" rx="4" fill="#c9534f"/><rect x="-21" y="-38" width="42" height="12" rx="2" fill="#8f4136" opacity=".5"/>
<rect x="-26" y="-23" width="52" height="16" rx="3" fill="#c9534f"/>${k}<rect x="-26" y="-12" width="52" height="5" rx="2" fill="#000" opacity=".12"/>
<circle cx="-10" cy="-32" r="1.8" fill="#f2c46d"/><circle cx="0" cy="-32" r="1.8" fill="#f2c46d"/><circle cx="10" cy="-32" r="1.8" fill="#f2c46d"/>${lum(-18, -38, 5, 1.2, 0.3)}`;
}
function trompeta() {
  return `${umbra(22, 2)}<g transform="translate(0 -9)"><path d="M-22 -1.2 H6 M-14 4 H8" stroke="${ALAMA}" stroke-width="3" stroke-linecap="round"/>
<path d="M-14 4 Q-20 4 -20 1.4 Q-20 -1.2 -16 -1.2" stroke="${ALAMA}" stroke-width="3" fill="none"/>
<path d="M4 -2.8 L16 -8 Q19 -1 16 6 L4 0.4Z" fill="${ALAMA}"/><ellipse cx="16.5" cy="-1" rx="2.4" ry="7" fill="${ALAMA_I}"/>
<path d="M-26 -3 h4 v3.6 h-4z" fill="${ALAMA_I}"/>
<rect x="-10" y="-8" width="3" height="12" rx="1" fill="${ALAMA_I}"/><rect x="-5" y="-8" width="3" height="12" rx="1" fill="${ALAMA_I}"/><rect x="0" y="-8" width="3" height="12" rx="1" fill="${ALAMA_I}"/>
<circle cx="-8.5" cy="-9" r="1.8" fill="#f4efe6"/><circle cx="-3.5" cy="-9" r="1.8" fill="#f4efe6"/><circle cx="1.5" cy="-9" r="1.8" fill="#f4efe6"/>${lum(8, -3.5, 3, 1, 0.5, -20)}</g>`;
}
function paleta() {
  return `${umbra(20, 2)}<path d="M-18 -9 Q-20 -20 -6 -21 Q12 -22 19 -13 Q22 -6 14 -4 Q8 -3 7 -1 Q4 2 -6 0 Q-16 -2 -18 -9Z" fill="${LEMN_D}"/>
<path d="M-18 -9 Q-16 -2 -6 0 Q4 2 7 -1 Q8 -3 14 -4 Q8 -1 6 1 Q-6 4 -18 -9Z" fill="#000" opacity=".1"/><ellipse cx="3" cy="-7" rx="3.4" ry="2.6" fill="#e9e2d0"/>
<circle cx="-11" cy="-12" r="3" fill="#d9534f"/><circle cx="-4" cy="-16" r="3" fill="#f2c46d"/><circle cx="5" cy="-16" r="3" fill="#7fb38f"/><circle cx="12" cy="-12" r="3" fill="#4f72ad"/><circle cx="-9" cy="-5" r="2.6" fill="#d99ac2"/>
<path d="M-2 -2 L22 -24" stroke="${LEMN}" stroke-width="2" stroke-linecap="round"/><path d="M22 -24 l3 -3" stroke="#d9534f" stroke-width="3" stroke-linecap="round"/>`;
}
const papusa = (c, o = {}) => `<ellipse cx="0" cy="-12" rx="12" ry="12.5" fill="${c}"/><circle cx="0" cy="-28" r="9.5" fill="${c}"/>
<ellipse cx="0" cy="-10" rx="7.5" ry="8.5" fill="#fff4dc"/>${floare(0, -11, 2.4, '#e07a6a', '#f2c46d')}<ellipse cx="-4" cy="-5" rx="1.8" ry="3.4" fill="#7fb38f" transform="rotate(-30 -4 -5)"/><ellipse cx="4" cy="-5" rx="1.8" ry="3.4" fill="#7fb38f" transform="rotate(30 4 -5)"/>
<ellipse cx="0" cy="-27" rx="6.6" ry="6" fill="#f3c9a5"/><path d="M-6.6 -29 Q0 -35 6.6 -29 Q4 -32 0 -32 Q-4 -32 -6.6 -29Z" fill="#5a3a22"/>
${ochi(2.5, -27.2, { stare: o.ochi === 'inchisi' ? 'inchisi' : 'deschisi', r: 1, pleoapa: '#f3c9a5' })}${obraji(3.8, -24.6, 1.4)}${gura(-24.2, { fata: 'zambet', l: 1.2, culoare: '#c9302c' })}
<path d="M-10 -14 Q0 -20 10 -14" stroke="#fff" stroke-width="1" fill="none" opacity=".4"/>${lum(-5, -32, 2, 1, 0.35)}`;
function matrioska(o = {}) {
  return `${umbra(24, 3)}${tr(-7, 0, 1, 0, papusa('#d9534f', o))}${tr(14, 0, 0.62, 0, papusa('#4f72ad', o))}`;
}

// ---------------------------------------------------------------- piesele
/** Rotunjește coordonatele la o zecimală (SVG-ul rămâne mic). */
const r1 = (t) => t.replace(/-?\d+\.\d{2,}/g, (n) => String(+(+n).toFixed(1)));
const ob = (nume, loc, h, desen) => ({ nume, tip: 'obiect', loc, h, desen: (o = {}) => r1(desen(o || {})) });
export default {
  // cuCap(capSvg, o): patul cu un cap pe pernă (capSvg centrat în 0,0, raza ~40) și plapuma trasă până sub bărbie.
  '🛏️': { ...ob('pat', 'jos', 90, (o) => pat(o)), cuCap: (capSvg = '', o = {}) => r1(pat(o || {}, capSvg)) },
  '🪟': ob('fereastră', 'perete', 112, () => fereastra()),
  '🧸': ob('ursuleț de pluș', 'mana', 44, (o = {}) => ursPlus(o)),
  '💡': ob('bec aprins', 'mana', 46, () => bec()),
  '🕯️': ob('lumânare', 'mana', 42, () => lumanare()),
  '🏮': ob('felinar', 'mana', 54, () => felinar()),
  '🔦': ob('lanternă', 'mana', 18, () => lanterna()),
  '🪔': ob('lampă cu gaz', 'mana', 44, () => lampaGaz()),
  '🧶': ob('ghem de lână', 'mana', 34, () => ghem()),
  '🧵': ob('mosor cu ață', 'mana', 22, () => mosor()),
  '🪡': ob('ac cu ață', 'mana', 26, () => ac()),
  '🧣': ob('fular', 'mana', 36, (o = {}) => fular(o)),
  '🧤': ob('mănuși', 'mana', 24, () => manusi()),
  '🧥': ob('haină', 'mana', 47, (o = {}) => haina(o)),
  '🥿': ob('papuci', 'jos', 18, () => papuci()),
  '🧦': ob('șosete', 'mana', 28, () => sosete()),
  '👕': ob('tricou', 'mana', 24, (o = {}) => tricou(o)),
  '👚': ob('ie', 'mana', 27, () => ie()),
  '🎩': ob('pălărie', 'mana', 32, () => jobenul()),
  '👑': ob('cunună de flori', 'mana', 22, () => cununa()),
  '🧢': ob('șapcă', 'mana', 22, (o = {}) => sapca(o)),
  '👗': ob('rochiță', 'mana', 36, (o = {}) => rochie(o)),
  '👟': ob('pantof sport', 'jos', 15, () => adidas()),
  '🥾': ob('bocanc', 'jos', 30, () => bocanc()),
  '📖': ob('carte deschisă', 'mana', 26, () => carteDeschisa()),
  '📚': ob('teanc de cărți', 'mana', 38, () => teanc()),
  '📓': ob('caiet', 'mana', 28, () => caiet()),
  '📘': ob('carte', 'mana', 29, () => carteAlbastra()),
  '📒': ob('carnețel', 'mana', 27, () => carnet()),
  '📄': ob('foaie cu desen', 'mana', 27, () => foaie()),
  '📜': ob('pergament', 'mana', 29, () => sul()),
  '✏️': ob('creion', 'mana', 30, () => creionPiesa()),
  '🖍️': ob('creioane colorate', 'mana', 24, () => creioane()),
  '🖌️': ob('pensulă', 'mana', 32, () => pensula()),
  '📏': ob('riglă', 'mana', 10, () => rigla()),
  '📝': ob('caiet și creion', 'mana', 26, () => caietCreion()),
  '✉️': ob('scrisoare', 'mana', 22, () => plic()),
  '📅': ob('calendar', 'perete', 33, () => calendar()),
  '🕰️': ob('ceas cu pendul', 'perete', 96, () => ceasPerete()),
  '⏰': ob('ceas deșteptător', 'mana', 31, () => desteptator()),
  '⏳': ob('clepsidră', 'mana', 30, () => clepsidra()),
  '⌚': ob('ceas de buzunar', 'mana', 29, () => ceasBuzunar()),
  '⏱️': ob('cronometru', 'mana', 31, () => cronometru()),
  '🚪': ob('ușă', 'jos', 142, () => usa()),
  '🪜': ob('scară', 'jos', 112, () => scara()),
  '🪑': ob('scaun', 'jos', 66, () => scaun()),
  '🛋️': ob('canapea', 'jos', 50, (o = {}) => canapea(o)),
  '🛁': ob('cadă cu spumă', 'jos', 52, () => cada()),
  '🪞': ob('oglindă', 'perete', 60, () => oglinda()),
  '🖼️': ob('tablou', 'perete', 47, () => tablou()),
  '🪴': ob('ghiveci cu plantă', 'jos', 53, () => ghiveci()),
  '🧺': ob('coș', 'jos', 37, () => cos()),
  '📦': ob('cutie', 'jos', 36, () => cutie()),
  '🎁': ob('cadou', 'mana', 32, (o = {}) => cadou(o)),
  '🎈': ob('balon', 'mana', 66, (o = {}) => balon(o)),
  '🎀': ob('fundă', 'mana', 19, () => funda()),
  '🪁': ob('zmeu', 'mana', 66, () => zmeu()),
  '🔔': ob('clopoțel', 'mana', 28, () => clopotel()),
  '🎻': ob('vioară', 'mana', 52, () => vioara()),
  '🪈': ob('fluier', 'mana', 36, () => fluier()),
  '🥁': ob('tobă', 'mana', 35, () => toba()),
  '🎸': ob('chitară', 'mana', 57, () => chitara()),
  '🎹': ob('pian de jucărie', 'jos', 42, () => pian()),
  '🎺': ob('trompetă', 'mana', 20, () => trompeta()),
  '🎨': ob('paletă de pictor', 'mana', 28, () => paleta()),
  '🪆': ob('păpuși', 'mana', 38, (o = {}) => matrioska(o)),
};

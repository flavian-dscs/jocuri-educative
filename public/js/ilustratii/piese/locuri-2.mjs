// 🚦 Locuri din oraș și de pe drum (al doilea set): semafoare, pod, drum, cale ferată, macara, gară, spital,
// steagul de sosire, stația de autobuz, pompa de benzină, avioane, mașina de curse, cortul de circ.
// Baza în (0, 0), desenate în sus (y negativ), la înălțimea lor firească (un copil are 120).
// Stilul: forme plate, rotunde, umbră și lumină blânde (README.md).
import { uid } from '../baza.mjs';

const r1 = (n) => Math.round(n * 10) / 10;
const um = (rx, ry = rx * 0.16, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${r1(ry)}" fill="#000" opacity=".2"/>`;
const lum = (cx, cy, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const umb = (d, op = 0.16) => `<path d="${d}" fill="#000" opacity="${op}"/>`;

/** O piesă-obiect: desenul e făcut la înălțimea hd și micșorat la h. */
const P = (nume, h, hd, fn) => ({
  nume, tip: 'obiect', loc: 'jos', h,
  desen: (o) => `<g transform="scale(${+(h / hd).toFixed(3)})">${fn(o || {})}</g>`,
});

/** Un bec de semafor, cu cozoroc. */
const bec = (x, y, c, r = 8) => `<path d="M${x - r - 2} ${y - 1} q${r + 2} ${-r * 1.7} ${2 * r + 4} 0" fill="#2a323d"/>`
  + `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000" opacity=".12" transform="translate(1.6 1.6)"/>`
  + lum(x - r * 0.3, y - r * 0.35, r * 0.35, r * 0.22, 0.6, -30);

/** Avionul (din profil, spre dreapta), centrat pe fuzelaj. */
const avion = (roti = false) => `${roti ? `<path d="M-8 8 v8 M14 8 v8" stroke="#6b7785" stroke-width="2.6"/><circle cx="-8" cy="17" r="3.4" fill="#3a4452"/><circle cx="14" cy="17" r="3.4" fill="#3a4452"/>` : ''}
<path d="M-34 -6 L-44 -26 Q-45 -29 -41 -29 H-35 Q-32 -29 -30 -26 L-18 -6 Z" fill="#3d8fd9"/>
<path d="M-40 -2 Q-42 -9 -34 -9 H26 Q42 -9 47 1 Q44 9 30 9 H-32 Q-40 9 -40 -2 Z" fill="#f6f8fb"/>
${umb('M-40 2 Q-38 9 -32 9 H30 Q44 9 47 1 Q40 5 30 5 H-32 Q-38 5 -40 2 Z', 0.12)}
<path d="M-38 1 H40" stroke="#3d8fd9" stroke-width="2.4"/>
<path d="M34 -7 Q42 -5 45 -1 H36 Z" fill="#5a7fa8"/>
${[-24, -16, -8, 0, 8, 16, 24].map((x) => `<circle cx="${x}" cy="-3" r="2" fill="#8ec5ea"/>`).join('')}
<path d="M-4 3 L-18 22 Q-20 25 -16 25 H-10 Q-7 25 -5 22 L12 3 Z" fill="#c9d4e0"/>
<path d="M-38 -5 L-52 -9 Q-54 -5 -50 -3 L-37 0 Z" fill="#3d8fd9"/>
${lum(-14, -6, 14, 1.6, 0.8)}`;

/** O roată (de mașină), centrată în cx, cy. */
const roata = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a2a30"/><circle cx="${cx}" cy="${cy}" r="${r1(r * 0.5)}" fill="#c8ced6"/><circle cx="${cx}" cy="${cy}" r="${r1(r * 0.18)}" fill="#6b7785"/>`;

export default {
  // ---------------------------------------------------------------- pe stradă
  '🚦': P('semafor', 130, 132, () => `${um(14)}
<rect x="-12" y="-7" width="24" height="7" rx="3" fill="#59636f"/>
<rect x="-4" y="-80" width="8" height="74" fill="#6b7785"/>${umb('M1 -80 h3 v74 h-3 z', 0.18)}
<rect x="-18" y="-132" width="36" height="66" rx="10" fill="#3a4452"/>${umb('M6 -132 h2 a10 10 0 0 1 10 10 v46 a10 10 0 0 1 -10 10 h-2 z', 0.18)}
${lum(-11, -122, 3, 6, 0.25)}
${bec(0, -118, '#ef5a4c')}${bec(0, -99, '#f7c934')}${bec(0, -80, '#5cc46a')}`),

  '🚥': P('semafor orizontal', 100, 100, () => `${um(14)}
<rect x="-12" y="-7" width="24" height="7" rx="3" fill="#59636f"/>
<rect x="-4" y="-72" width="8" height="66" fill="#6b7785"/>${umb('M1 -72 h3 v66 h-3 z', 0.18)}
<rect x="-38" y="-100" width="76" height="30" rx="10" fill="#3a4452"/>${umb('M-38 -82 h76 v2 a10 10 0 0 1 -10 10 h-56 a10 10 0 0 1 -10 -10 z', 0.18)}
${lum(-26, -94, 7, 2.5, 0.25)}
${bec(-22, -84, '#ef5a4c', 8.5)}${bec(0, -84, '#f7c934', 8.5)}${bec(22, -84, '#5cc46a', 8.5)}`),

  '🚏': P('stație de autobuz', 120, 122, () => `${um(52, 5)}
<rect x="-50" y="-84" width="72" height="9" rx="4" fill="#4f8fc0"/>${umb('M-50 -78 h72 v1 a4 4 0 0 1 -4 4 h-64 a4 4 0 0 1 -4 -4 z', 0.18)}
<rect x="-46" y="-76" width="62" height="56" rx="3" fill="#cfe7f5" opacity=".75"/>
<path d="M-38 -70 l12 -6 M-30 -64 l18 -10" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>
<rect x="-48" y="-76" width="4" height="76" fill="#8a96a3"/><rect x="14" y="-76" width="4" height="76" fill="#8a96a3"/>
<rect x="-42" y="-30" width="52" height="6" rx="3" fill="#c48a56"/><path d="M-36 -24 v20 M4 -24 v20" stroke="#7c4e2b" stroke-width="3"/>
<rect x="35" y="-102" width="5" height="102" fill="#6b7785"/>${umb('M38 -102 h2 v102 h-2 z', 0.2)}
<circle cx="37.5" cy="-108" r="14" fill="#fff"/><circle cx="37.5" cy="-108" r="11.5" fill="#4fae4e"/>
<rect x="30" y="-115" width="15" height="11" rx="3" fill="#fff"/><rect x="32" y="-113" width="11" height="4" rx="1" fill="#4fae4e"/>
<circle cx="33.5" cy="-103" r="1.8" fill="#fff"/><circle cx="41.5" cy="-103" r="1.8" fill="#fff"/>${lum(32, -116, 4, 2, 0.4, -30)}`),

  '⛽': P('pompă de benzină', 70, 72, () => `${um(28, 4)}
<rect x="-26" y="-6" width="44" height="6" rx="2" fill="#8a96a3"/>
<path d="M18 -44 Q34 -44 32 -28 L30 -14 Q29 -6 22 -8" stroke="#2f3d4c" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<rect x="-22" y="-70" width="36" height="66" rx="7" fill="#e5483d"/>${umb('M4 -70 h3 a7 7 0 0 1 7 7 v52 a7 7 0 0 1 -7 7 h-3 z', 0.16)}
<rect x="-22" y="-70" width="36" height="10" rx="5" fill="#f07a6e"/>
<rect x="-15" y="-55" width="22" height="14" rx="3" fill="#2f3d4c"/><path d="M-11 -48 h6 M-2 -48 h5" stroke="#8fe39a" stroke-width="2.6" stroke-linecap="round"/>
<rect x="-15" y="-34" width="22" height="22" rx="4" fill="#fff" opacity=".85"/><circle cx="-4" cy="-23" r="5" fill="#f7c934"/>
<path d="M14 -52 h6 a3 3 0 0 1 3 3 v6 h-9 z" fill="#3a4452"/><path d="M20 -44 h8 l2 4 h-6 z" fill="#3a4452"/>
${lum(-14, -64, 5, 2, 0.5)}`),

  '💈': P('stâlp de frizerie', 60, 62, () => {
    const id = uid('frz');
    // dungile în spirală, tăiate la marginile stâlpului (fără nimic în afară, ca pictograma să se potrivească)
    const t = (y) => Math.max(-52, Math.min(-8, y));
    const dungi = [-56, -40, -24, -8, 8].map((y, i) => `<path d="M-10 ${t(y)} L10 ${t(y - 12)} V${t(y - 4)} L-10 ${t(y + 8)} Z" fill="${i % 2 ? '#3d8fd9' : '#e5483d'}"/>`).join('');
    return `${um(14, 3)}<rect x="-13" y="-8" width="26" height="8" rx="3" fill="#8a96a3"/>
<defs><clipPath id="${id}"><rect x="-10" y="-52" width="20" height="44" rx="4"/></clipPath></defs>
<rect x="-10" y="-52" width="20" height="44" rx="4" fill="#fbfaf6"/><g clip-path="url(#${id})">${dungi}</g>
${umb('M4 -52 h2 a4 4 0 0 1 4 4 v36 a4 4 0 0 1 -4 4 h-2 z', 0.18)}${lum(-5, -30, 1.8, 16, 0.6)}
<rect x="-13" y="-58" width="26" height="7" rx="3" fill="#8a96a3"/><path d="M-9 -58 a9 7 0 0 1 18 0 z" fill="#c8ced6"/><circle cx="0" cy="-62" r="2.5" fill="#c8ced6"/>`;
  }),

  '🚼': P('semnul pentru bebeluși', 80, 82, () => `${um(12, 3)}
<rect x="-3" y="-50" width="6" height="50" fill="#6b7785"/>
<rect x="-24" y="-82" width="48" height="42" rx="9" fill="#f6d36b"/>${umb('M10 -82 h5 a9 9 0 0 1 9 9 v24 a9 9 0 0 1 -9 9 h-5 z', 0.12)}
<circle cx="0" cy="-70" r="7" fill="#4a3a6a"/><path d="M-3 -77 q3 -4 6 -1" stroke="#4a3a6a" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M-8 -60 Q0 -65 8 -60 L7 -50 H-7 Z" fill="#4a3a6a"/><path d="M-7 -59 l-6 4 M7 -59 l6 4 M-4 -51 l-3 5 M4 -51 l3 5" stroke="#4a3a6a" stroke-width="3.4" stroke-linecap="round"/>
${lum(-14, -76, 5, 2, 0.5)}`),

  // ---------------------------------------------------------------- drumuri, poduri
  '🌉': P('pod', 62, 64, () => {
    const id = uid('pod');
    const stalpi = [-48, -32, -16, 0, 16, 32, 48].map((x) => {
      const y = -38 - 16 * (1 - (x / 64) ** 2);
      return `<rect x="${x - 1.5}" y="${r1(y - 10)}" width="3" height="10" fill="#7c4e2b"/>`;
    }).join('');
    const pietre = [-150, -125, -100, -80, -55, -30].map((g) => {
      const a = (g * Math.PI) / 180;
      return `<path d="M${r1(Math.cos(a) * 48)} ${r1(Math.sin(a) * 32)} L${r1(Math.cos(a) * 55)} ${r1(Math.sin(a) * 38)}" stroke="#a88c6c" stroke-width="1.6"/>`;
    }).join('');
    return `<defs><clipPath id="${id}"><path d="M-42 0 A42 26 0 0 1 42 0 Z"/></clipPath></defs>
<g clip-path="url(#${id})"><rect x="-42" y="-9" width="84" height="9" fill="#8cc7e8"/><path d="M-42 -6 q10 -3 20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>
<path d="M-62 0 V-34 Q0 -58 62 -34 V0 H48 A48 32 0 0 0 -48 0 Z" fill="#d8c3a2"/>
<path d="M-48 0 A48 32 0 0 1 48 0 H42 A42 26 0 0 0 -42 0 Z" fill="#b39a7a"/>${umb('M50 -38 Q58 -36 62 -34 V0 H50 Z', 0.12)}
${pietre}<path d="M-62 -34 Q0 -58 62 -34" stroke="#b89a76" stroke-width="4" fill="none"/>
${stalpi}<path d="M-62 -44 Q0 -66 62 -44" stroke="#a36a3d" stroke-width="4" fill="none" stroke-linecap="round"/>
${lum(-30, -40, 10, 2, 0.4, -12)}`;
  }),

  '🛣️': P('drum', 40, 42, () => {
    const dungi = [[0, -7], [-12, -18], [-23, -28], [-31, -35]].map(([y0, y1]) => {
      const w = (y) => r1(3.4 * (1 + y / 48));
      return `<path d="M${-w(y0)} ${y0} L${-w(y1)} ${y1} H${w(y1)} L${w(y0)} ${y0} Z" fill="#fff"/>`;
    }).join('');
    return `<path d="M-64 0 Q-62 -38 -22 -42 H22 Q62 -38 64 0 Z" fill="#8cc26b"/>${umb('M30 -40 Q62 -36 64 0 H44 Z', 0.1)}
<path d="M-50 0 L-9 -42 H9 L50 0 Z" fill="#7d8590"/><path d="M-44 0 L-7.5 -41 M44 0 L7.5 -41" stroke="#e8e3da" stroke-width="2"/>
${dungi}
<path d="M-56 -8 q2 -6 4 0 q2 -5 4 0 M50 -12 q2 -6 4 0 q2 -5 4 0" stroke="#5d9e4e" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }),

  '🛤️': P('cale ferată', 40, 42, () => {
    const lat = (y) => 30 - 25 * (-y / 42);
    const traverse = [-3, -12, -20, -27, -33, -38].map((y) => {
      const w = lat(y) + 7;
      return `<rect x="${r1(-w)}" y="${y - 2.4 * (1 + y / 60)}" width="${r1(2 * w)}" height="${r1(4.8 * (1 + y / 60))}" rx="1.5" fill="#8b5a2b"/>`;
    }).join('');
    return `<path d="M-46 0 L-12 -42 H12 L46 0 Z" fill="#c2ad90"/>${umb('M12 -42 L46 0 H34 Z', 0.08)}
<path d="M-40 -1 q2 -2 4 0 M30 -6 q2 -2 4 0 M-20 -20 q2 -2 3 0" stroke="#9a8468" stroke-width="1.6" fill="none"/>
${traverse}
<path d="M-30 0 L-5 -42 M30 0 L5 -42" stroke="#7a8794" stroke-width="3.6" stroke-linecap="round"/>
<path d="M-31 -1 L-6 -42 M29 -1 L4 -42" stroke="#d8e0e8" stroke-width="1.2" stroke-linecap="round"/>`;
  }),

  // ---------------------------------------------------------------- clădiri
  '🏗️': P('macara', 160, 164, () => {
    let zig = '';
    for (let y = -6; y > -136; y -= 13) zig += `M-7 ${y} L7 ${y - 13} `;
    let zigB = '';
    for (let x = -34; x < 58; x += 10) zigB += `M${x} -142 L${x + 5} -150 L${x + 10} -142 `;
    return `${um(26, 4)}
<rect x="-22" y="-10" width="44" height="10" rx="2" fill="#9aa4ad"/>${umb('M8 -10 h14 v10 h-14 z', 0.14)}
<path d="M-7 -10 V-140 M7 -10 V-140" stroke="#f2b632" stroke-width="4" stroke-linecap="round"/>
<path d="${zig}" stroke="#e0a020" stroke-width="2.2" stroke-linecap="round"/>
<path d="M0 -164 L-7 -150 M0 -164 L7 -150 M0 -164 L-34 -150 M0 -164 L58 -150" stroke="#6b7785" stroke-width="1.6"/>
<path d="M-38 -142 H60 M-38 -150 H60" stroke="#f2b632" stroke-width="3.4" stroke-linecap="round"/>
<path d="${zigB}" stroke="#e0a020" stroke-width="1.8" fill="none"/>
<rect x="-40" y="-152" width="14" height="18" rx="2" fill="#7d8590"/>${umb('M-31 -152 h3 a2 2 0 0 1 2 2 v14 a2 2 0 0 1 -2 2 h-3 z', 0.18)}
<rect x="6" y="-140" width="16" height="14" rx="3" fill="#f2b632"/><rect x="10" y="-137" width="9" height="7" rx="1.5" fill="#9fd0ee"/>
<rect x="38" y="-145" width="10" height="5" rx="1.5" fill="#59636f"/>
<path d="M43 -140 V-86" stroke="#59636f" stroke-width="1.4"/>
<path d="M43 -86 v5 a4 4 0 1 1 -5 4" stroke="#59636f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M39 -74 L43 -80 L47 -74" stroke="#59636f" stroke-width="1.2" fill="none"/>
<rect x="28" y="-74" width="30" height="7" rx="2" fill="#e07a6a"/>${umb('M28 -70 h30 v1 a2 2 0 0 1 -2 2 h-26 a2 2 0 0 1 -2 -2 z', 0.2)}
${lum(-5, -100, 1.2, 30, 0.5)}`;
  }),

  '🚉': P('gară', 100, 100, () => {
    const fer = (x) => `<path d="M${x - 7} -24 V-40 a7 7 0 0 1 14 0 V-24 Z" fill="#9fd0ee"/><path d="M${x} -46 V-24 M${x - 7} -34 h14" stroke="#fff" stroke-width="1.4"/>${lum(x - 3, -40, 2, 3, 0.5)}`;
    return `<rect x="-62" y="-9" width="124" height="9" rx="2" fill="#b7b0a6"/><rect x="-62" y="-10" width="124" height="3" fill="#f2c46d"/>
<rect x="-46" y="-66" width="92" height="56" fill="#f1d9b5"/>${umb('M30 -66 h16 v56 h-16 z', 0.1)}
<path d="M-54 -64 L0 -94 L54 -64 Z" fill="#c9604c" stroke="#c9604c" stroke-width="5" stroke-linejoin="round"/>${umb('M0 -94 L54 -64 H20 Z', 0.12)}
<circle cx="0" cy="-74" r="9" fill="#fff"/><circle cx="0" cy="-74" r="9" fill="none" stroke="#7c4e2b" stroke-width="2"/>
<path d="M0 -74 V-80 M0 -74 h4" stroke="#2a1a10" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-54 -62 H54 L48 -54 H-48 Z" fill="#6fa8a0"/>
<path d="M-10 -10 V-34 a10 10 0 0 1 20 0 V-10 Z" fill="#8b5a2b"/><path d="M0 -44 V-10" stroke="#6e4420" stroke-width="1.6"/><circle cx="5" cy="-22" r="1.4" fill="#f2c46d"/>
${fer(-30)}${fer(30)}
<path d="M-58 -10 V-38 M58 -10 V-38" stroke="#59636f" stroke-width="2.4"/><circle cx="-58" cy="-40" r="3.4" fill="#ffe98a"/><circle cx="58" cy="-40" r="3.4" fill="#ffe98a"/>
${lum(-30, -78, 8, 2, 0.35, -28)}`;
  }),

  '🏥': P('spital', 124, 124, () => {
    const fer = [];
    for (const y of [-92, -66, -40]) for (const x of [-34, -6, 22]) {
      if (y === -40 && x === -6) continue;
      fer.push(`<rect x="${x}" y="${y}" width="12" height="14" rx="2" fill="#9fd0ee"/><rect x="${x + 2}" y="${y + 2}" width="3" height="5" rx="1" fill="#fff" opacity=".6"/>`);
    }
    return `${um(54, 4)}
<rect x="-48" y="-102" width="96" height="102" rx="4" fill="#f6f3ee"/>${umb('M30 -102 h14 a4 4 0 0 1 4 4 v98 h-18 z', 0.08)}
<rect x="-48" y="-102" width="96" height="102" rx="4" fill="none" stroke="#d6dbe1" stroke-width="1.6"/>
<rect x="-50" y="-106" width="100" height="8" rx="3" fill="#8fbfe0"/>
${fer.join('')}
<rect x="-12" y="-26" width="24" height="26" rx="2" fill="#7fb9df"/><path d="M0 -26 V0" stroke="#f6f3ee" stroke-width="2"/>
<rect x="-16" y="-31" width="32" height="5" rx="2" fill="#8fbfe0"/>
<rect x="-13" y="-124" width="26" height="22" rx="5" fill="#fff"/><rect x="-13" y="-124" width="26" height="22" rx="5" fill="none" stroke="#d6dbe1" stroke-width="1.4"/>
<path d="M-3 -120 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 v-6 h5 z" fill="#e5483d" stroke="#e5483d" stroke-width="1" stroke-linejoin="round"/>
<rect x="-58" y="-3" width="116" height="3" rx="1.5" fill="#b7b0a6"/>
${lum(-38, -96, 8, 2, 0.5)}`;
  }),

  '🎪': P('cort de circ', 120, 122, () => {
    const felii = [];
    for (let i = 0; i < 8; i++) {
      const x0 = -56 + i * 14;
      felii.push(`<path d="M0 -104 L${x0} -64 Q${x0 + 7} -60 ${x0 + 14} -64 Z" fill="${i % 2 ? '#fbfaf6' : '#e5483d'}"/>`);
    }
    const pereti = [];
    for (let i = 0; i < 8; i++) {
      const x0 = -52 + i * 13;
      pereti.push(`<rect x="${x0}" y="-64" width="13" height="64" fill="${i % 2 ? '#fbfaf6' : '#e5483d'}"/>`);
    }
    return `${um(58, 5)}
${pereti.join('')}${umb('M26 -64 h26 v64 h-26 z', 0.12)}
<path d="M-14 0 V-30 Q0 -46 14 -30 V0 Z" fill="#7a3b5a"/><path d="M-14 -30 Q-10 -18 -16 0 M14 -30 Q10 -18 16 0" stroke="#f2c46d" stroke-width="2.4" fill="none"/>
${felii.join('')}${umb('M0 -104 L58 -64 Q40 -62 30 -66 Z', 0.12)}
<path d="M-58 -64 ${Array.from({ length: 8 }, (_, i) => `q7 8 14.5 0`).join(' ')}" stroke="#f2c46d" stroke-width="3" fill="none"/>
<path d="M0 -104 V-122" stroke="#7c4e2b" stroke-width="2.4"/><path d="M1 -122 L16 -117 L1 -112 Z" fill="#4fae4e"/>
<circle cx="0" cy="-104" r="3.4" fill="#f2c46d"/>${lum(-24, -86, 10, 2.4, 0.4, -36)}`;
  }),

  // ---------------------------------------------------------------- sport, călătorii
  '🏁': P('steag de sosire', 90, 92, () => {
    const und = (x) => 3 * Math.sin(x / 9);
    const cel = [];
    const n = 6, m = 4, x0 = -26, w = 9, y0 = -90, hh = 8.5;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const xa = x0 + i * w, xb = xa + w;
      const ya = y0 + j * hh, yb = ya + hh;
      cel.push(`<path d="M${xa} ${r1(ya + und(xa))} L${xb} ${r1(ya + und(xb))} L${xb} ${r1(yb + und(xb))} L${xa} ${r1(yb + und(xa))} Z" fill="${(i + j) % 2 ? '#fbfaf6' : '#2a1a10'}"/>`);
    }
    return `${um(16, 3, 0)}<ellipse cx="-30" cy="-1" rx="10" ry="3" fill="#8b6b4a"/>
<rect x="-32.5" y="-92" width="5" height="92" rx="2.5" fill="#8a96a3"/>${umb('M-29.5 -92 h2 v92 h-2 z', 0.2)}
<circle cx="-30" cy="-94" r="4" fill="#f2c46d"/>
${cel.join('')}
<path d="M${x0} ${r1(y0 + und(x0))} ${Array.from({ length: n }, (_, i) => `L${x0 + (i + 1) * w} ${r1(y0 + und(x0 + (i + 1) * w))}`).join(' ')}" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/>
${umb(`M${x0} ${y0 + m * hh} L28 ${r1(y0 + m * hh + und(28))} L28 ${r1(y0 + m * hh + und(28) - 4)} L${x0} ${y0 + m * hh - 4} Z`, 0.12)}`;
  }),

  '🏎️': P('mașină de curse', 36, 36, () => `${um(52, 3.5)}
<rect x="-58" y="-36" width="22" height="5" rx="2" fill="#2f3d4c"/><path d="M-50 -31 v10" stroke="#2f3d4c" stroke-width="3"/>
<path d="M-54 -8 V-20 Q-54 -24 -48 -24 H-20 Q-12 -32 0 -32 Q10 -32 16 -24 L48 -17 Q58 -15 58 -9 V-6 H-54 Z" fill="#e5483d"/>
${umb('M-54 -12 H58 V-6 H-54 Z', 0.18)}
<path d="M-50 -18 H40" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<circle cx="-30" cy="-18" r="6" fill="#fff"/><circle cx="-30" cy="-18" r="3.4" fill="#3d8fd9"/>
<circle cx="-2" cy="-31" r="7" fill="#f7c934"/><path d="M0 -34 h6 a3 3 0 0 1 0 5 h-6 z" fill="#2f3d4c"/>${lum(-5, -34, 2.4, 1.4, 0.6)}
<path d="M48 -10 H62 V-6 H48 Z" fill="#2f3d4c"/>
${roata(-34, -9, 9)}${roata(36, -9, 9)}
${lum(-20, -22, 12, 1.4, 0.5)}`),

  '🛫': P('avion care decolează', 64, 66, () => `<rect x="-60" y="-4" width="120" height="4" rx="2" fill="#8a96a3"/><path d="M-50 -2 h10 M-26 -2 h10 M-2 -2 h10 M22 -2 h10 M46 -2 h8" stroke="#fff" stroke-width="1.4"/>
<path d="M-56 -10 L-36 -18 M-58 -20 L-40 -26" stroke="#c9d4e0" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(6 -36) rotate(-22)">${avion(false)}</g>`),

  '🛬': P('avion care aterizează', 50, 52, () => `<rect x="-60" y="-4" width="120" height="4" rx="2" fill="#8a96a3"/><path d="M-50 -2 h10 M-26 -2 h10 M-2 -2 h10 M22 -2 h10 M46 -2 h8" stroke="#fff" stroke-width="1.4"/>
<path d="M-56 -46 L-40 -40 M-54 -34 L-40 -30" stroke="#c9d4e0" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(4 -26) rotate(12)">${avion(true)}</g>`),
};

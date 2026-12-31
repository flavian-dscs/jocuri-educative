// 🍎🚂 Piesele de ilustrație: mâncare, vase de bucătărie și vehicule (obiecte, fără fețe, fără text, fără mărci).
// Contractul și stilul: ../README.md. Fiecare piesă e desenată la o mărime de lucru (D = înălțimea desenului)
// și micșorată la înălțimea ei firească (h). Baza e în (0,0), totul în sus; vehiculele privesc spre dreapta.
import { umbra, uid } from '../baza.mjs';

// ---------------------------------------------------------------- ajutoare
/** Rotunjește coordonatele la o zecimală (SVG mic). */
const r1 = (s) => s.replace(/-?\d+\.\d{2,}/g, (n) => String(Math.round(parseFloat(n) * 10) / 10));
/** O piesă-obiect: desenul (de înălțime D) e micșorat la h. */
const ob = (nume, h, D, fn, loc = 'jos') => ({
  nume, tip: 'obiect', loc, h,
  desen: (o = {}) => `<g transform="scale(${+(h / D).toFixed(4)})">${r1(fn(o || {}))}</g>`,
});
/** Lumina: o pată albă. */
const lu = (x, y, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
/** Umbra unei forme (a doua formă, mai închisă). */
const um = (d, op = 0.16, c = '#000') => `<path d="${d}" fill="${c}" opacity="${op}"/>`;
/** O roată: cauciuc, jantă, butuc. */
const roata = (x, y, r, janta = '#d9d2c4', c = '#3b3440') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="${janta}"/><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${c}" opacity=".55"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.22}" r="${r * 0.14}" fill="#fff" opacity=".5"/>`;
/** Aburul cald de deasupra unei căni sau oale (2–3 fire unduite). */
const abur = (x, y, n = 2, l = 22, w = 3) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const dx = x + (i - (n - 1) / 2) * l * 0.55;
    s += `<path d="M${dx} ${y} q${-l * 0.25} ${-l * 0.25} 0 ${-l * 0.5} t0 ${-l * 0.5}" stroke="#fff" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${0.6 - i * 0.08}"/>`;
  }
  return `<g class="il-pluteste">${s}</g>`;
};
/** Fumul blând (bulgări albi tot mai mari și mai ușori). */
const fum = (x, y, k = 1) => `<g class="il-pluteste" fill="#fff"><circle cx="${x}" cy="${y}" r="${7 * k}" opacity=".75"/><circle cx="${x + 9 * k}" cy="${y - 15 * k}" r="${10 * k}" opacity=".6"/><circle cx="${x + 24 * k}" cy="${y - 29 * k}" r="${12 * k}" opacity=".45"/></g>`;
/** Apa de sub bărci: linia de plutire la y=0 și valuri mici dedesubt. */
const apa = (w = 60) => {
  const n = 6, p = (2 * w) / n;
  let t = `M${-w} 0`;
  for (let i = 0; i < n; i++) t += ` q${p / 4} -4 ${p / 2} 0 t${p / 2} 0`;
  return `<path d="${t} V9 H${-w} Z" fill="#6fa8d6"/><path d="${t}" stroke="#a9d0ec" stroke-width="2" fill="none"/>`
    + `<path d="M${-w * 0.7} 15 q${w * 0.12} -5 ${w * 0.24} 0 t${w * 0.24} 0" stroke="#6fa8d6" stroke-width="3" fill="none" stroke-linecap="round"/>`
    + `<path d="M${w * 0.15} 20 q${w * 0.1} -4 ${w * 0.2} 0 t${w * 0.2} 0" stroke="#8fbde0" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
};
/** Frunzuliță (pentru fructe). */
const frunza = (x, y, rot = -30, l = 16, c = '#6aa84f') => `<path d="M${x} ${y} q${l * 0.5} ${-l * 0.45} ${l} 0 q${-l * 0.5} ${l * 0.45} ${-l} 0z" fill="${c}" transform="rotate(${rot} ${x} ${y})"/><path d="M${x} ${y} h${l * 0.8}" stroke="#4f8a3a" stroke-width="1.2" transform="rotate(${rot} ${x} ${y})"/>`;
/** Un fereastră caldă (dreptunghi rotunjit cu lumină). */
const geam = (x, y, w, h, c = '#cfe4f2', rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/><path d="M${x + w * 0.25} ${y + h * 0.75} l${w * 0.35} ${-h * 0.55}" stroke="#fff" stroke-width="${Math.max(2, w * 0.12)}" opacity=".5" stroke-linecap="round"/>`;
/** Farfuria (elipsă), văzută puțin de sus. */
const farfurie = (rx = 44, y = -6, c = '#f4f1ea') => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${rx * 0.2}" fill="#d8d2c4"/><ellipse cx="0" cy="${y - 2}" rx="${rx}" ry="${rx * 0.19}" fill="${c}"/><ellipse cx="0" cy="${y - 2}" rx="${rx * 0.68}" ry="${rx * 0.12}" fill="#fff" opacity=".7"/>`;
/** Castron rotund, cu ce e în el deasupra. */
const castron = (c, c2, w = 40, h = 32, cont = '#f6ecd6') => `<path d="M${-w} ${-h} H${w} Q${w - 2} 0 0 0 Q${-w + 2} 0 ${-w} ${-h}Z" fill="${c}"/>`
  + um(`M${w * 0.4} ${-h} H${w} Q${w - 2} 0 0 0 Q${w * 0.55} ${-h * 0.2} ${w * 0.4} ${-h}Z`, 0.14)
  + `<ellipse cx="0" cy="${-h}" rx="${w}" ry="${w * 0.17}" fill="${c2}"/><ellipse cx="0" cy="${-h + 0.5}" rx="${w * 0.88}" ry="${w * 0.13}" fill="${cont}"/>`
  + lu(-w * 0.6, -h * 0.5, w * 0.08, h * 0.22, 0.4, 20);

// ---------------------------------------------------------------- fructe și legume
const mar = (c, c2) => () => `${umbra(30, 4)}<path d="M0 -76 C-20 -90 -48 -82 -48 -48 C-48 -18 -28 0 -12 0 C-6 0 -4 -4 0 -4 C4 -4 6 0 12 0 C28 0 48 -18 48 -48 C48 -82 20 -90 0 -76Z" fill="${c}"/>
${um('M8 -78 C30 -86 48 -76 48 -48 C48 -18 28 0 12 0 C34 -14 40 -50 8 -78Z', 0.16)}
${lu(-26, -54, 7, 14, 0.45, 20)}<path d="M0 -76 q2 -12 6 -18" stroke="#6b4226" stroke-width="5" fill="none" stroke-linecap="round"/>${frunza(4, -86, -25, 24)}<ellipse cx="0" cy="-74" rx="8" ry="3" fill="${c2}" opacity=".6"/>`;

const fructe = {
  '🍎': ob('măr', 16, 96, mar('#d9534a', '#a83a33'), 'mana'),
  '🍏': ob('măr verde', 16, 96, mar('#9cc95a', '#6f9a3a'), 'mana'),
  '🍐': ob('pară', 18, 104, () => `${umbra(28, 4)}<path d="M0 -94 C-12 -94 -14 -76 -18 -64 C-24 -50 -42 -42 -42 -22 C-42 -6 -24 0 0 0 C24 0 42 -6 42 -22 C42 -42 24 -50 18 -64 C14 -76 12 -94 0 -94Z" fill="#e9c94f"/>
${um('M6 -92 C14 -90 15 -74 18 -64 C24 -50 42 -42 42 -22 C42 -6 24 0 4 0 C30 -10 34 -40 14 -60 C10 -70 12 -84 6 -92Z', 0.15)}
<ellipse cx="20" cy="-24" rx="10" ry="8" fill="#e78a5a" opacity=".35"/>${lu(-22, -32, 6, 12, 0.45, 20)}<path d="M0 -92 q-2 -8 4 -12" stroke="#6b4226" stroke-width="4" fill="none" stroke-linecap="round"/>${frunza(3, -100, -20, 20)}`, 'mana'),
  '🍒': ob('cireșe', 16, 92, () => `${umbra(36, 4)}<path d="M-20 -40 Q-10 -70 8 -88 M22 -34 Q18 -64 8 -88" stroke="#6b8a3a" stroke-width="4" fill="none" stroke-linecap="round"/>${frunza(8, -88, -10, 28)}
<circle cx="-20" cy="-22" r="22" fill="#c8323f"/><circle cx="22" cy="-18" r="18" fill="#d9404a"/>${um('M-20 -44 a22 22 0 0 1 0 44 a18 22 0 0 0 0 -44z', 0.18)}${um('M22 -36 a18 18 0 0 1 0 36 a14 18 0 0 0 0 -36z', 0.18)}${lu(-28, -30, 5, 7, 0.55)}${lu(16, -26, 4, 6, 0.55)}`, 'mana'),
  '🍊': ob('portocală', 16, 96, () => `${umbra(32, 4)}<circle cx="0" cy="-44" r="44" fill="#f39a32"/>${um('M10 -87 a44 44 0 0 1 0 86 a36 44 0 0 0 0 -86z', 0.15)}
<g fill="#d9781e" opacity=".5"><circle cx="-14" cy="-30" r="2"/><circle cx="6" cy="-20" r="2"/><circle cx="18" cy="-44" r="2"/><circle cx="-24" cy="-52" r="2"/><circle cx="4" cy="-58" r="2"/></g>
${lu(-20, -60, 8, 12, 0.45, 30)}<circle cx="0" cy="-87" r="4" fill="#6b8a3a"/>${frunza(2, -88, -30, 26)}`, 'mana'),
  '🍋': ob('lămâie', 14, 70, () => `${umbra(36, 4)}<path d="M-50 -34 q-6 -4 -2 -10 q8 -26 52 -26 q44 0 52 26 q4 6 -2 10 q-6 4 -2 10 q-8 24 -48 24 q-40 0 -48 -24 q4 -6 -2 -10z" fill="#f5d34f"/>
${um('M-48 -24 q8 24 48 24 q40 0 48 -24 q-2 -4 -1 -8 q-20 20 -47 20 q-30 0 -48 -12z', 0.14)}${lu(-16, -50, 16, 5, 0.5, -8)}${frunza(30, -64, -40, 22)}`, 'mana'),
  '🍑': ob('piersică', 16, 96, () => `${umbra(32, 4)}<path d="M0 -80 C-30 -92 -48 -70 -46 -44 C-44 -14 -24 0 0 0 C24 0 44 -14 46 -44 C48 -70 30 -92 0 -80Z" fill="#f7b98a"/>
<path d="M8 -82 C34 -88 48 -68 46 -44 C44 -14 24 0 6 0 C20 -18 24 -54 8 -82Z" fill="#ee8a6e" opacity=".7"/><path d="M0 -80 C-8 -56 -8 -26 2 -4" stroke="#e07a5e" stroke-width="3" fill="none" opacity=".6"/>
${lu(-24, -52, 7, 12, 0.5, 20)}<path d="M0 -80 q0 -8 4 -12" stroke="#6b4226" stroke-width="4" fill="none" stroke-linecap="round"/>${frunza(4, -90, -20, 26)}`, 'mana'),
  '🍓': ob('căpșună', 12, 80, () => `${umbra(26, 4)}<path d="M-36 -56 C-36 -70 36 -70 36 -56 C36 -30 14 -4 0 0 C-14 -4 -36 -30 -36 -56Z" fill="#e0453f"/>
${um('M8 -66 C26 -66 36 -64 36 -56 C36 -30 14 -4 0 0 C14 -16 22 -44 8 -66Z', 0.16)}
<g fill="#f7d76a">${[[-18, -48], [0, -50], [18, -48], [-10, -34], [10, -34], [0, -20], [-22, -36], [22, -36]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.6"/>`).join('')}</g>
<path d="M-26 -64 L-12 -60 L-8 -74 L0 -62 L8 -74 L12 -60 L26 -64 L14 -54 L0 -58 L-14 -54Z" fill="#5d9e4e"/><path d="M0 -64 v-14" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>${lu(-20, -54, 4, 7, 0.45, 20)}`, 'mana'),
  '🫐': ob('afine', 10, 60, () => `${umbra(36, 4)}${[[-22, -20, 20], [20, -18, 18], [0, -38, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4f63a8"/><circle cx="${x}" cy="${y}" r="${r}" fill="#9fb0e0" opacity=".25"/>${um(`M${x + r * 0.2} ${y - r} a${r} ${r} 0 0 1 0 ${r * 2} a${r * 0.7} ${r} 0 0 0 0 ${-r * 2}z`, 0.2)}<path d="M${x - 4} ${y - r * 0.3} l4 -4 l4 4 l-4 4z" fill="#2e3f73"/>${lu(x - r * 0.45, y - r * 0.4, r * 0.18, r * 0.28, 0.5)}`).join('')}${frunza(10, -56, -20, 22)}`, 'mana'),
  '🍇': ob('struguri', 22, 110, () => `${umbra(30, 4)}<path d="M2 -88 q2 -10 -2 -18" stroke="#6b4226" stroke-width="5" fill="none" stroke-linecap="round"/>${frunza(4, -98, -15, 34, '#7fb35a')}
${[[-24, -76], [0, -78], [24, -76], [-12, -58], [12, -58], [-30, -54], [30, -54], [0, -40], [-18, -38], [18, -38], [-8, -22], [10, -22], [0, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y - 4}" r="13" fill="#8a4f9e"/><circle cx="${x + 3}" cy="${y - 1}" r="10" fill="#6c3a80" opacity=".5"/>${lu(x - 4, y - 9, 3, 4, 0.5)}`).join('')}`, 'mana'),
  '🍌': ob('banană', 12, 46, () => `${umbra(40, 4)}<path d="M-48 -26 Q-20 4 26 -6 Q44 -12 52 -34 Q56 -40 52 -42 Q46 -22 22 -20 Q-14 -18 -42 -34Z" fill="#f5d150"/>
${um('M-46 -28 Q-20 2 26 -6 Q44 -12 52 -34 Q44 -6 14 -2 Q-22 2 -46 -28Z', 0.18)}<path d="M-42 -34 l-8 -6 l-2 6 l6 8z" fill="#6b4a2a"/><path d="M52 -42 l2 -4" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>${lu(-10, -22, 16, 3, 0.45, 15)}`, 'mana'),
  '🍉': ob('felie de pepene', 18, 64, () => `${umbra(46, 5)}<path d="M-56 -60 Q0 -78 56 -60 L2 -2 Q0 0 -2 -2Z" fill="#4f9a4a"/><path d="M-48 -58 Q0 -72 48 -58 L1 -6 Q0 -5 -1 -6Z" fill="#f2f0d8"/><path d="M-44 -57 Q0 -69 44 -57 L1 -10 Q0 -9 -1 -10Z" fill="#ec5a5a"/>
${um('M8 -66 Q30 -64 44 -57 L1 -10Z', 0.12)}<g fill="#3b2a24">${[[-20, -50], [0, -52], [20, -50], [-10, -36], [10, -36], [0, -22]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.4"/>`).join('')}</g>${lu(-26, -56, 10, 2.5, 0.4, -5)}`),
  '🍅': ob('roșie', 14, 84, () => `${umbra(36, 4)}<path d="M0 -70 C-36 -72 -48 -50 -46 -32 C-44 -10 -24 0 0 0 C24 0 44 -10 46 -32 C48 -50 36 -72 0 -70Z" fill="#e2493f"/>
${um('M10 -70 C38 -68 48 -50 46 -32 C44 -10 24 0 8 0 C30 -14 34 -48 10 -70Z', 0.15)}<path d="M0 -76 L-20 -70 L-8 -64 L-14 -56 L0 -62 L14 -56 L8 -64 L20 -70Z" fill="#5d9e4e"/><path d="M0 -70 v-12" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>${lu(-24, -44, 6, 11, 0.45, 25)}`, 'mana'),
  '🥕': ob('morcov', 24, 120, () => `${umbra(18, 4)}<g class="il-leagana"><path d="M-6 -86 q-14 -18 -10 -34 M0 -86 q0 -20 6 -34 M6 -86 q16 -14 20 -28" stroke="#5d9e4e" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<path d="M-18 -86 Q0 -92 18 -86 Q16 -40 2 -2 Q0 2 -2 -2 Q-16 -40 -18 -86Z" fill="#f08a2e"/>${um('M4 -90 Q12 -89 18 -86 Q16 -40 2 -2 Q8 -46 4 -90Z', 0.15)}
<path d="M-14 -66 h8 M6 -52 h7 M-10 -36 h6 M2 -22 h4" stroke="#c8661c" stroke-width="2.4" stroke-linecap="round"/>${lu(-10, -72, 3, 8, 0.4)}`),
  '🥬': ob('salată', 18, 80, () => `${umbra(40, 5)}<path d="M-44 -20 Q-56 -52 -30 -62 Q-26 -82 0 -80 Q26 -82 30 -62 Q56 -52 44 -20 Q36 0 0 0 Q-36 0 -44 -20Z" fill="#7fb85a"/>
<path d="M-30 -10 Q-40 -40 -18 -52 Q0 -64 18 -52 Q40 -40 30 -10 Q20 0 0 0 Q-20 0 -30 -10Z" fill="#a6d176"/><path d="M0 -2 V-56 M0 -30 l-14 -12 M0 -20 l14 -12 M0 -40 l10 -10" stroke="#e8f3c8" stroke-width="3" fill="none" stroke-linecap="round"/>
${um('M20 -72 Q30 -70 30 -62 Q56 -52 44 -20 Q36 0 4 0 Q40 -20 20 -72Z', 0.12)}`),
  '🥒': ob('castravete', 10, 40, () => `${umbra(44, 4)}<path d="M-54 -14 Q-56 -28 -40 -30 L40 -34 Q58 -34 56 -18 Q54 -4 38 -4 L-40 0 Q-52 0 -54 -14Z" fill="#5f9a46"/>
${um('M-54 -14 Q-52 0 -40 0 L38 -4 Q54 -4 56 -18 Q40 -12 -54 -14Z', 0.18)}<g fill="#a8d07a">${[-36, -18, 0, 18, 36].map((x, i) => `<circle cx="${x}" cy="${-22 + (i % 2) * 6}" r="2.2"/>`).join('')}</g>${lu(-10, -26, 22, 2.5, 0.35, -3)}<path d="M56 -26 l6 -4" stroke="#4f7a36" stroke-width="3" stroke-linecap="round"/>`, 'mana'),
  '🌶️': ob('ardei', 16, 86, () => `${umbra(34, 4)}<path d="M0 -66 C-14 -72 -40 -70 -42 -46 C-44 -22 -34 -2 -18 -2 C-10 0 -6 -5 0 -5 C6 -5 10 0 18 -2 C34 -2 44 -22 42 -46 C40 -70 14 -72 0 -66Z" fill="#e2433a"/>
${um('M14 -68 C34 -68 42 -60 42 -46 C44 -22 34 -2 18 -2 C10 0 8 -4 6 -5 C28 -14 32 -46 14 -68Z', 0.16)}<path d="M-14 -60 Q-22 -34 -14 -8 M14 -60 Q20 -34 12 -8" stroke="#b8302a" stroke-width="2.6" fill="none" opacity=".5"/>
<path d="M-16 -66 Q0 -74 16 -66 Q8 -60 0 -62 Q-8 -60 -16 -66Z" fill="#5d9e4e"/><path d="M0 -66 q0 -12 10 -18" stroke="#4f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>${lu(-26, -44, 5, 12, 0.45, 10)}`, 'mana'),
  '🥔': ob('cartof', 12, 60, () => `${umbra(40, 4)}<path d="M-48 -26 Q-50 -52 -14 -56 Q20 -62 42 -46 Q56 -32 44 -12 Q30 4 -6 0 Q-46 -2 -48 -26Z" fill="#c9995c"/>
${um('M-46 -14 Q-30 4 -6 0 Q30 4 44 -12 Q52 -24 50 -34 Q34 -10 -6 -10 Q-30 -10 -46 -14Z', 0.18)}<g fill="#8f6534">${[[-26, -36], [6, -44], [24, -26], [-4, -20]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.8"/>`).join('')}</g>${lu(-22, -44, 12, 4, 0.35, -10)}`, 'mana'),
  '🧅': ob('ceapă', 16, 92, () => `${umbra(32, 4)}<path d="M0 -74 Q-8 -60 -30 -50 Q-48 -38 -44 -18 Q-38 0 0 0 Q38 0 44 -18 Q48 -38 30 -50 Q8 -60 0 -74Z" fill="#d9a05b"/>
<path d="M0 -70 Q-18 -46 -20 -24 Q-18 -4 -4 0 M0 -70 Q18 -46 20 -24 Q18 -4 4 0" stroke="#b97f3e" stroke-width="2.4" fill="none" opacity=".7"/>${um('M6 -66 Q14 -56 30 -50 Q48 -38 44 -18 Q38 0 6 0 Q32 -20 6 -66Z', 0.15)}
<path d="M0 -72 q-4 -10 -2 -20 M0 -72 q6 -8 8 -18" stroke="#7fb35a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-10 0 q4 6 10 4 q6 2 10 -4" stroke="#e8d3a8" stroke-width="2" fill="none"/>${lu(-24, -30, 5, 10, 0.4, 20)}`, 'mana'),
  '🥜': ob('arahidă', 10, 50, () => `${umbra(40, 4)}<path d="M-50 -22 Q-50 -44 -28 -44 Q-14 -44 -8 -36 Q0 -30 8 -36 Q16 -46 30 -44 Q52 -42 50 -22 Q50 -2 30 0 Q16 2 8 -8 Q0 -14 -8 -8 Q-16 2 -30 0 Q-50 -2 -50 -22Z" fill="#d9ad74"/>
<g fill="#b98a52" opacity=".7">${[[-34, -30], [-24, -16], [-38, -14], [26, -30], [36, -18], [22, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>${um('M-48 -16 Q-46 0 -30 0 Q-16 2 -8 -8 Q0 -14 8 -8 Q16 2 30 0 Q48 -2 50 -18 Q30 -6 -48 -16Z', 0.15)}${lu(-30, -38, 10, 3, 0.4, -5)}`, 'mana'),
};

// ---------------------------------------------------------------- pâine și dulciuri
const paine = {
  '🍞': ob('pâine', 22, 62, () => `${umbra(48, 5)}<path d="M-52 -6 Q-56 -18 -48 -32 Q-30 -62 0 -62 Q30 -62 48 -32 Q56 -18 52 -6 Q48 0 40 0 H-40 Q-48 0 -52 -6Z" fill="#d18c45"/>
<path d="M-52 -6 Q-48 0 -40 0 H40 Q48 0 52 -6 Q50 -14 40 -12 H-40 Q-50 -14 -52 -6Z" fill="#b8743a" opacity=".55"/>${um('M10 -60 Q34 -56 48 -32 Q56 -18 52 -6 Q48 0 40 0 H20 Q44 -26 10 -60Z', 0.14)}
<path d="M-28 -36 q8 -12 16 -16 M-6 -40 q8 -12 16 -16 M16 -36 q8 -10 14 -12" stroke="#f3d39a" stroke-width="5" fill="none" stroke-linecap="round"/>${lu(-30, -46, 10, 4, 0.35, -30)}`),
  '🥖': ob('franzelă', 14, 36, () => `${umbra(52, 4)}<g transform="rotate(-10)"><path d="M-58 -14 Q-58 -32 -40 -32 H40 Q58 -32 58 -14 Q58 4 40 4 H-40 Q-58 4 -58 -14Z" fill="#d18c45"/>
${um('M-58 -10 Q-56 4 -40 4 H40 Q58 4 58 -12 Q40 -2 -58 -10Z', 0.15)}<path d="M-38 -16 l10 -10 M-16 -16 l10 -10 M6 -16 l10 -10 M28 -16 l10 -10" stroke="#f3d39a" stroke-width="4.5" stroke-linecap="round"/>${lu(-30, -26, 16, 2.5, 0.35)}</g>`),
  '🥐': ob('cornuleț', 14, 50, () => `${umbra(46, 4)}<path d="M-52 -8 Q-56 -24 -40 -28 Q-30 -48 0 -50 Q30 -48 40 -28 Q56 -24 52 -8 Q46 -2 36 -8 Q20 -20 0 -20 Q-20 -20 -36 -8 Q-46 -2 -52 -8Z" fill="#e2a24f"/>
<path d="M-34 -38 Q-20 -32 -22 -18 M-12 -48 Q2 -38 -4 -20 M14 -47 Q20 -34 14 -20 M34 -36 Q28 -24 26 -14" stroke="#c07a2e" stroke-width="3" fill="none" stroke-linecap="round"/>
${um('M-50 -10 Q-44 -2 -36 -8 Q-20 -20 0 -20 Q20 -20 36 -8 Q44 -2 50 -10 Q40 -12 32 -16 Q16 -26 0 -26 Q-16 -26 -32 -16 Q-40 -12 -50 -10Z', 0.15)}${lu(-4, -40, 9, 3, 0.45, -5)}${lu(-30, -32, 5, 2.4, 0.4, -40)}${lu(24, -34, 5, 2.4, 0.35, 40)}`),
  '🥨': ob('covrig', 16, 64, () => `${umbra(40, 4)}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-22 -8 C-52 -10 -52 -58 -24 -60 C-8 -62 0 -48 0 -40 C0 -48 8 -62 24 -60 C52 -58 52 -10 22 -8 C10 -6 -10 -6 -22 -8 M-18 -8 L10 -44 M18 -8 L-10 -44" stroke="#b8743a" stroke-width="11"/>
<path d="M-40 -46 C-36 -56 -28 -58 -22 -56 M26 -56 C34 -56 40 -48 40 -40" stroke="#d99a55" stroke-width="3.5"/></g><g fill="#fff">${[[-38, -30], [-26, -56], [30, -54], [40, -26], [0, -10], [-4, -30], [12, -30]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="3" rx="1" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>`),
  '🥧': ob('plăcintă', 14, 40, () => `${umbra(50, 4)}<path d="M-48 -16 H48 L40 0 H-40Z" fill="#c9d6e0"/>${um('M10 -16 H48 L40 0 H6Z', 0.12)}<path d="M-46 -16 Q-42 -36 0 -38 Q42 -36 46 -16Z" fill="#e3a75a"/>
<g stroke="#c07c3a" stroke-width="4" stroke-linecap="round"><path d="M-30 -18 L-14 -34 M-8 -18 L10 -37 M14 -18 L30 -32 M-30 -32 L-14 -18 M-8 -37 L10 -18 M14 -34 L30 -18"/></g>
<path d="M-48 -16 ${Array.from({ length: 12 }, () => 'q4 -6 8 0').join(' ')}" fill="#e9b46a" stroke="#d29447" stroke-width="1.5"/>${lu(-20, -30, 12, 3, 0.35, -8)}`),
  '🍪': ob('biscuit', 12, 62, () => `${umbra(30, 4)}<path d="M0 -60 Q20 -62 28 -46 Q34 -30 26 -14 Q18 2 0 0 Q-20 2 -28 -14 Q-34 -32 -26 -46 Q-18 -60 0 -60Z" fill="#d9a05b"/>
<path d="M0 -54 Q16 -56 23 -43 Q28 -30 21 -16 Q14 -4 0 -6 Q-16 -4 -23 -16 Q-28 -30 -22 -43 Q-15 -54 0 -54Z" fill="#e6b26b"/><g fill="#5a3824">${[[-10, -42], [8, -46], [14, -26], [-14, -22], [0, -30], [6, -12]].map(([x, y]) => `<path d="M${x} ${y} l4 -2 l2 4 l-4 3 l-3 -2z"/>`).join('')}</g>${lu(-12, -48, 6, 3, 0.35, -30)}`),
  '🧀': ob('brânză', 18, 50, () => `${umbra(46, 5)}<path d="M-44 -30 L12 -50 L44 -16 Z" fill="#f8d978"/><path d="M-44 -30 L44 -16 V0 H-44Z" fill="#f2c14e"/>${um('M20 -18 L44 -16 V0 H16Z', 0.12)}
<g fill="#d9a43a"><ellipse cx="-24" cy="-14" rx="6" ry="5"/><ellipse cx="6" cy="-8" rx="4" ry="3.5"/><ellipse cx="26" cy="-6" rx="3" ry="2.5"/><circle cx="-34" cy="-4" r="2.5"/></g><g fill="#e6bd52"><ellipse cx="-6" cy="-36" rx="6" ry="2.4"/><ellipse cx="18" cy="-30" rx="4" ry="1.8"/></g>${lu(-28, -34, 12, 2, 0.45, -16)}`),
  '🎂': ob('tort', 35, 108, () => `${farfurie(56, -2)}<rect x="-46" y="-46" width="92" height="40" rx="8" fill="#f6c9d4"/><rect x="-46" y="-30" width="92" height="7" fill="#e78fa6"/>${um('M16 -46 H38 Q46 -46 46 -38 V-14 Q46 -6 38 -6 H16Z', 0.1)}
<path d="M-46 -40 q0 -6 8 -6 h76 q8 0 8 6 v4 q-4 6 -8 0 q-4 8 -10 0 q-6 8 -12 0 q-6 8 -12 0 q-6 8 -12 0 q-6 8 -12 0 q-6 8 -12 0 q-4 8 -10 0 q-4 6 -6 0z" fill="#fff8f0"/>
<rect x="-30" y="-70" width="60" height="26" rx="6" fill="#fff8f0"/><path d="M-30 -66 q0 -4 6 -4 h48 q6 0 6 4 v2 q-4 6 -8 0 q-4 6 -8 0 q-4 6 -8 0 q-4 6 -8 0 q-4 6 -8 0 q-4 6 -8 0 q-4 6 -6 0z" fill="#f6c9d4"/>
${[-16, 0, 16].map((x, i) => `<rect x="${x - 3}" y="-92" width="6" height="22" rx="2" fill="${['#8aa6e0', '#f2c46d', '#7fb38f'][i]}"/><path d="M${x - 3} -84 l6 -4 M${x - 3} -76 l6 -4" stroke="#fff" stroke-width="2" opacity=".7"/><g class="il-licar"><path d="M${x} -106 q6 7 0 12 q-6 -5 0 -12z" fill="#ffb347"/><path d="M${x} -101 q2.5 4 0 6 q-2.5 -2 0 -6z" fill="#fff3b0"/></g>`).join('')}
<circle cx="-36" cy="-48" r="4" fill="#d9404a"/><circle cx="36" cy="-48" r="4" fill="#d9404a"/>${lu(-38, -24, 3, 9, 0.4)}`),
  '🧁': ob('brioșă', 18, 76, () => `${umbra(26, 4)}<path d="M-26 -30 H26 L20 0 H-20Z" fill="#8aa6e0"/><path d="M-17 -30 L-13 0 M-6 -30 L-4 0 M6 -30 L4 0 M17 -30 L13 0" stroke="#6f8fcc" stroke-width="2.4"/>
<path d="M-30 -30 Q-34 -44 -20 -46 Q-22 -60 -4 -60 Q2 -72 14 -64 Q26 -58 22 -46 Q34 -42 30 -30Z" fill="#f4a9bf"/>${um('M10 -64 Q26 -58 22 -46 Q34 -42 30 -30 H8 Q24 -44 10 -64Z', 0.12)}
<circle cx="6" cy="-68" r="7" fill="#d9404a"/><path d="M6 -74 q2 -6 8 -8" stroke="#6b4226" stroke-width="2" fill="none"/>${lu(4, -70, 2, 2.5, 0.6)}
<g stroke-width="3" stroke-linecap="round">${[[-18, -38, '#f2c46d'], [-6, -50, '#7fb38f'], [12, -40, '#8aa6e0'], [-14, -50, '#fff'], [18, -50, '#fff']].map(([x, y, c], i) => `<path d="M${x} ${y} l3 ${i % 2 ? -2 : 2}" stroke="${c}"/>`).join('')}</g>`),
  '🍰': ob('felie de prăjitură', 16, 60, () => `${umbra(48, 5)}<path d="M-48 -30 L30 -16 V0 L-48 -14Z" fill="#f4d7a1"/><path d="M-48 -23 L30 -9 V-5 L-48 -19Z" fill="#e0607a"/><path d="M30 -16 L46 -26 V-10 L30 0Z" fill="#e8c48c"/>
<path d="M-48 -30 L30 -16 L46 -26 L-40 -36Z" fill="#fff8f0"/><path d="M-48 -30 L30 -16 V-12 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 4 -8 -1 q-4 3 -6 -2Z" fill="#fff8f0"/>
<path d="M20 -42 C14 -42 14 -28 22 -26 C30 -28 30 -42 20 -42Z" fill="#e0453f"/><path d="M14 -42 l6 -4 l6 4" stroke="#5d9e4e" stroke-width="3" fill="none" stroke-linecap="round"/>${lu(-30, -31, 12, 1.6, 0.5, 10)}`),
  '🍫': ob('ciocolată', 16, 64, () => `${umbra(30, 4)}<rect x="-28" y="-62" width="56" height="60" rx="4" fill="#6b3f2a"/>${[-48, -34].map((y) => [-24, -2].map((x) => `<rect x="${x + 2}" y="${y}" width="18" height="11" rx="2" fill="#7d4c33"/><path d="M${x + 4} ${y + 2} h12" stroke="#a06a48" stroke-width="2" stroke-linecap="round"/>`).join('')).join('')}
<path d="M-30 -24 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 V0 H-30Z" fill="#d6d9e0"/><rect x="-30" y="-20" width="60" height="20" rx="2" fill="#e07a6a"/><rect x="-30" y="-14" width="60" height="5" fill="#f2c46d"/>${um('M12 -62 H24 Q28 -62 28 -58 V0 H12Z', 0.15)}`),
  '🍬': ob('bomboană', 10, 40, () => `${umbra(36, 4)}<path d="M-20 -20 L-46 -34 Q-50 -20 -46 -6Z M20 -20 L46 -34 Q50 -20 46 -6Z" fill="#f4a9bf"/><path d="M-46 -34 l4 6 M-48 -20 h6 M-46 -6 l4 -6 M46 -34 l-4 6 M48 -20 h-6 M46 -6 l-4 -6" stroke="#e07a96" stroke-width="2"/>
<ellipse cx="0" cy="-20" rx="22" ry="17" fill="#e85d82"/><path d="M-16 -32 Q0 -20 -10 -6 M0 -37 Q14 -22 4 -3 M14 -32 Q24 -20 16 -8" stroke="#fff" stroke-width="3.5" fill="none" opacity=".75"/>${lu(-10, -28, 5, 3, 0.5, -20)}`, 'mana'),
  '🍭': ob('acadea', 30, 104, () => `${umbra(16, 3)}<rect x="-3" y="-60" width="6" height="60" rx="3" fill="#fff4e6"/><path d="M-12 -58 q12 6 0 12 q-4 -6 0 -12z M12 -58 q-12 6 0 12 q4 -6 0 -12z" fill="#8aa6e0"/>
<circle cx="0" cy="-78" r="26" fill="#f07c9a"/><path d="M0 -78 m-2 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -12 0 a11 11 0 1 1 20 0 a15 15 0 1 1 -28 0 a19 19 0 1 1 36 0 a22 22 0 0 1 -6 15" stroke="#fff4e6" stroke-width="4.5" fill="none" stroke-linecap="round"/>
${um('M8 -103 a26 26 0 0 1 0 50 a20 26 0 0 0 0 -50z', 0.12)}${lu(-12, -90, 6, 4, 0.5, -30)}`),
  '🍩': ob('gogoașă', 14, 54, () => `${umbra(30, 4)}<path d="M-28 -27 a28 26 0 1 0 56 0 a28 26 0 1 0 -56 0 M-8 -27 a8 7 0 1 1 16 0 a8 7 0 1 1 -16 0" fill="#e3a25a" fill-rule="evenodd"/>
<path d="M-24 -30 q-2 -18 24 -20 q26 2 24 20 q-2 8 -6 4 q-4 6 -8 0 q-4 4 -8 -2 a8 7 0 1 0 -4 0 q-4 6 -8 2 q-4 6 -8 0 q-4 4 -6 -4z" fill="#f4a9bf"/>
<g stroke-width="2.6" stroke-linecap="round">${[[-16, -38, '#f2c46d'], [-6, -46, '#7fb38f'], [10, -44, '#8aa6e0'], [18, -34, '#fff'], [-18, -28, '#fff'], [4, -38, '#e07a6a']].map(([x, y, c], i) => `<path d="M${x} ${y} l${i % 2 ? 3 : -3} 2" stroke="${c}"/>`).join('')}</g>${lu(-14, -42, 5, 2.5, 0.5, -30)}`),
  '🥞': ob('clătite', 16, 52, () => `${farfurie(46, -2)}${[0, 1, 2, 3].map((i) => `<ellipse cx="${(i % 2) * 3 - 1}" cy="${-12 - i * 7}" rx="34" ry="8" fill="#c98a42"/><ellipse cx="${(i % 2) * 3 - 1}" cy="${-14 - i * 7}" rx="33" ry="7" fill="#e8b065"/>`).join('')}
<path d="M-22 -40 Q0 -48 22 -40 Q20 -34 18 -36 Q16 -26 12 -36 Q0 -32 -12 -36 Q-16 -30 -18 -37 Q-22 -34 -22 -40Z" fill="#a8324a"/><circle cx="-6" cy="-44" r="3.5" fill="#4f63a8"/><circle cx="6" cy="-43" r="3.5" fill="#4f63a8"/>${lu(-18, -36, 6, 1.6, 0.45)}`),
  '🧇': ob('gofră', 14, 56, () => `${umbra(34, 4)}<rect x="-30" y="-56" width="60" height="54" rx="10" fill="#e3a75a"/><g fill="#c98a42">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${-22 + c * 16}" y="${-48 + r * 15}" width="12" height="11" rx="2"/>`).join('')).join('')}</g>
<rect x="-10" y="-62" width="20" height="12" rx="3" fill="#f8e08e"/><rect x="-10" y="-62" width="20" height="4" rx="2" fill="#fff4c4"/>${um('M14 -56 H20 Q30 -56 30 -46 V-12 Q30 -2 20 -2 H14Z', 0.12)}`),
  '🍕': ob('felie de pizza', 16, 64, () => `${umbra(20, 3)}<path d="M-32 -54 Q0 -66 32 -54 L3 -2 Q0 2 -3 -2Z" fill="#f6cf5e"/><path d="M-34 -52 Q0 -66 34 -52 L32 -58 Q0 -72 -32 -58Z" fill="#c8843e"/><path d="M-36 -56 Q0 -72 36 -56 L33 -61 Q0 -76 -33 -61Z" fill="#d99a55"/>
<path d="M-26 -50 q2 8 6 4 q2 10 6 2 M18 -48 q-2 10 -4 4 q-2 8 -6 2" stroke="#f9e08a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#d9504a"><circle cx="-12" cy="-44" r="7"/><circle cx="12" cy="-42" r="6"/><circle cx="0" cy="-22" r="5.5"/></g>${frunza(-6, -34, 40, 10, '#4f8a3a')}${lu(-16, -46, 2, 2, 0.5)}`),
  '🥪': ob('sandviș', 16, 56, () => `${umbra(42, 4)}<rect x="-42" y="-16" width="84" height="16" rx="7" fill="#e8c48c"/><rect x="-40" y="-14" width="80" height="11" rx="5" fill="#f6e7c8"/>
<path d="M-44 -18 H44 V-14 H34 L30 -8 L26 -14 H-20 L-24 -8 L-28 -14 H-44Z" fill="#f8d060"/><rect x="-40" y="-24" width="36" height="7" rx="3.5" fill="#e2493f"/><rect x="2" y="-24" width="38" height="7" rx="3.5" fill="#e2493f"/>
<path d="M-46 -24 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 q6 -8 12 0 L44 -22 H-44Z" fill="#7fb85a"/>
<path d="M-44 -28 Q-46 -54 0 -56 Q46 -54 44 -28 Q44 -24 38 -24 H-38 Q-44 -24 -44 -28Z" fill="#d6a25e"/><path d="M-38 -30 Q-38 -48 0 -50 Q38 -48 38 -30Z" fill="#f6e7c8"/>
<g fill="#d9b27a">${[[-20, -40], [-4, -44], [12, -40], [24, -34], [-28, -32], [4, -34]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="1.2"/>`).join('')}</g>${lu(-22, -46, 10, 2.5, 0.45, -10)}`),
  '🍝': ob('spaghete', 14, 44, () => `${farfurie(48, -2)}<path d="M-32 -12 Q-34 -34 0 -38 Q34 -34 32 -12 Z" fill="#f2d27a"/><g stroke="#e0b452" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M-26 -14 q8 -16 18 -2 q8 -18 20 -2 q8 -14 14 0"/><path d="M-20 -24 q10 -12 18 0 q10 -14 18 0"/></g>
<path d="M-14 -32 Q-16 -44 0 -44 Q16 -44 14 -32 Q10 -26 4 -30 Q0 -24 -6 -30 Q-12 -26 -14 -32Z" fill="#d9504a"/><circle cx="-2" cy="-38" r="5" fill="#8a4a32"/>${frunza(4, -44, -30, 10, '#4f8a3a')}`),
  '🥗': ob('salată în castron', 16, 52, () => `${umbra(40, 4)}<path d="M-30 -28 Q-36 -42 -20 -44 Q-16 -54 0 -50 Q14 -56 22 -44 Q38 -42 32 -28Z" fill="#7fb85a"/><path d="M-18 -30 q-4 -12 8 -14 q4 -8 12 -2 q10 -4 12 6z" fill="#a6d176"/>
<path d="M-24 -32 a8 8 0 0 1 16 0z" fill="#e2493f"/><path d="M10 -34 a8 8 0 0 1 16 0z" fill="#e2493f"/><circle cx="0" cy="-40" r="6" fill="#dbe9b0" stroke="#6f9a3a" stroke-width="2"/>${castron('#c48a56', '#a36a3d', 40, 28, '#7fb85a')}`),
  '🍚': ob('orez', 16, 52, () => `${umbra(40, 4)}<path d="M-34 -28 Q-30 -54 0 -54 Q30 -54 34 -28Z" fill="#fbf8f0"/><g fill="#e8e2d2">${[[-16, -40], [-4, -46], [10, -42], [20, -34], [-22, -32], [2, -34]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4"/>`).join('')}</g>
${castron('#8aa6e0', '#6f8fcc', 40, 28, '#fbf8f0')}<path d="M-26 -14 q6 4 12 0 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".75"/>`),
  '🧈': ob('unt', 10, 34, () => `${farfurie(44, -2, '#fff')}<path d="M-30 -10 L18 -10 L18 -28 L-30 -28Z" fill="#f2d062"/><path d="M-30 -28 L18 -28 L34 -36 L-14 -36Z" fill="#fbe9a2"/><path d="M18 -10 L34 -18 V-36 L18 -28Z" fill="#e3bc48"/>
<path d="M-8 -34 q8 -6 16 -2 q-4 4 -12 4z" fill="#fff6c8"/>${lu(-20, -20, 8, 2, 0.4)}`),
  '🍳': ob('tigaie cu ou', 12, 30, () => `${umbra(36, 3)}<rect x="24" y="-20" width="34" height="7" rx="3.5" fill="#6b4a3a" transform="rotate(-8 24 -16)"/><ellipse cx="-6" cy="-12" rx="34" ry="11" fill="#3e3a44"/><ellipse cx="-6" cy="-14" rx="29" ry="8.5" fill="#575262"/>
<path d="M-22 -14 Q-24 -22 -12 -22 Q-6 -26 4 -22 Q14 -22 10 -14 Q6 -8 -6 -9 Q-20 -8 -22 -14Z" fill="#fffdf6"/><ellipse cx="-5" cy="-16" rx="6" ry="4" fill="#f6b41e"/>${lu(-7, -17.5, 2, 1, 0.7)}`),
};

// ---------------------------------------------------------------- vase, căni, borcane
const vase = {
  '🍯': ob('borcan cu miere', 30, 92, () => {
    const g = uid('mi');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7b94a"/><stop offset="1" stop-color="#e08a22"/></linearGradient></defs>${umbra(40, 5)}
<rect x="-28" y="-74" width="56" height="12" rx="3" fill="#e8962e"/><path d="M-27 -64 Q-50 -58 -50 -32 Q-50 0 -22 0 H22 Q50 0 50 -32 Q50 -58 27 -64Z" fill="url(#${g})"/>
${um('M18 -63 Q50 -56 50 -32 Q50 0 22 0 H8 Q40 -12 18 -63Z', 0.14)}
<path d="M-36 -72 q-6 -10 4 -16 q32 -10 64 0 q10 6 4 16 q-8 8 -14 2 q-8 7 -16 0 q-8 7 -16 0 q-8 7 -16 0 q-6 6 -10 -2z" fill="#e0675a"/>
<g fill="#fff" opacity=".85"><circle cx="-20" cy="-80" r="2.4"/><circle cx="0" cy="-83" r="2.4"/><circle cx="20" cy="-80" r="2.4"/><circle cx="-10" cy="-74" r="2"/><circle cx="10" cy="-74" r="2"/></g>
<path d="M-32 -71 q32 6 64 0" stroke="#7c4e2b" stroke-width="3" fill="none"/><path d="M30 -71 q8 2 6 10 M30 -71 q10 -2 12 6" stroke="#7c4e2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M-20 -70 q0 16 3 20 q4 5 5 -3 q0 -10 2 -17z" fill="#f8c95a"/>
<ellipse cx="0" cy="-30" rx="22" ry="16" fill="#fff4d6"/>
<g transform="translate(0 -30)"><ellipse cx="-3" cy="-6" rx="5" ry="4" fill="#fff" opacity=".9" stroke="#c9d6e0" stroke-width="1"/><ellipse cx="4" cy="-6" rx="5" ry="4" fill="#fff" opacity=".9" stroke="#c9d6e0" stroke-width="1"/><ellipse cx="0" cy="1" rx="9" ry="6" fill="#f2b632"/><path d="M-2 -5 v12 M3 -5 v12" stroke="#5a3a22" stroke-width="2.4"/><circle cx="9" cy="0" r="3" fill="#5a3a22"/></g>
${lu(-38, -30, 4, 13, 0.4)}`;
  }),
  '🫙': ob('borcan', 26, 100, () => `${umbra(36, 5)}<rect x="-32" y="-80" width="64" height="80" rx="14" fill="#d7ecf2" opacity=".8"/>
<path d="M-32 -42 H32 V-14 Q32 0 18 0 H-18 Q-32 0 -32 -14Z" fill="#e8b960"/><g fill="#a8763a">${[[-20, -30], [-6, -36], [10, -28], [22, -36], [-14, -16], [4, -14], [18, -16], [-24, -8]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.2" transform="rotate(${i * 40} ${x} ${y})"/>`).join('')}</g>
<rect x="-32" y="-80" width="64" height="80" rx="14" fill="none" stroke="#a9cbd6" stroke-width="2.5"/><rect x="-26" y="-88" width="52" height="10" rx="3" fill="#d7ecf2" stroke="#a9cbd6" stroke-width="2"/>
<rect x="-30" y="-100" width="60" height="14" rx="4" fill="#d9b25c"/><path d="M-26 -94 h52" stroke="#b8913e" stroke-width="2" stroke-dasharray="3 3"/>${um('M16 -80 H18 Q32 -80 32 -66 V-14 Q32 0 18 0 H16Z', 0.1)}
<rect x="-24" y="-74" width="6" height="56" rx="3" fill="#fff" opacity=".55"/><rect x="-14" y="-74" width="3" height="30" rx="1.5" fill="#fff" opacity=".45"/>`),
  '🥛': ob('pahar cu lapte', 20, 64, () => `${umbra(22, 3)}<path d="M-20 -62 H20 L16 -3 Q16 0 13 0 H-13 Q-16 0 -16 -3Z" fill="#dceef5" opacity=".75"/><path d="M-19 -48 H19 L16 -3 Q16 0 13 0 H-13 Q-16 0 -16 -3Z" fill="#fffdf6"/>
<ellipse cx="0" cy="-48" rx="19" ry="3.6" fill="#fff" stroke="#efe8d6" stroke-width="1.5"/>${um('M8 -48 H19 L16 -3 Q16 0 13 0 H6Z', 0.06)}<path d="M-20 -62 H20 L16 -3 Q16 0 13 0 H-13 Q-16 0 -16 -3Z" fill="none" stroke="#b6d4df" stroke-width="2"/>
<rect x="-13" y="-56" width="4" height="48" rx="2" fill="#fff" opacity=".8"/>`, 'mana'),
  '🍵': ob('cană caldă', 20, 80, () => `${umbra(30, 4)}<path d="M22 -42 q20 -2 20 14 q0 16 -22 14" stroke="#5f9a72" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-24 -50 H24 V-8 Q24 0 16 0 H-16 Q-24 0 -24 -8Z" fill="#7fb38f"/>
${um('M8 -50 H24 V-8 Q24 0 16 0 H4 Q12 -20 8 -50Z', 0.15)}<ellipse cx="0" cy="-50" rx="24" ry="6" fill="#5f9a72"/><ellipse cx="0" cy="-49.5" rx="20" ry="4.4" fill="#f2e4c6"/>
<path d="M-6 -30 c-4 -6 -12 0 -6 6 l6 6 l6 -6 c6 -6 -2 -12 -6 -6z" fill="#fff" opacity=".85"/>${lu(-17, -30, 3, 12, 0.45)}${abur(0, -60, 3, 22)}`, 'mana'),
  '☕': ob('ceașcă', 18, 72, () => `${umbra(36, 4)}<ellipse cx="0" cy="-5" rx="36" ry="7" fill="#d8d2c4"/><ellipse cx="0" cy="-7" rx="36" ry="6.5" fill="#f6f2ea"/><path d="M20 -34 q16 -2 16 10 q0 12 -20 10" stroke="#f3eee4" stroke-width="6" fill="none"/>
<path d="M-24 -40 H24 Q24 -10 0 -10 Q-24 -10 -24 -40Z" fill="#fffaf2"/><path d="M-23.5 -30 H23.5 Q23 -26 22 -24 H-22 Q-23 -26 -23.5 -30Z" fill="#8aa6e0"/>${um('M8 -40 H24 Q24 -10 0 -10 Q16 -18 8 -40Z', 0.08)}
<ellipse cx="0" cy="-40" rx="24" ry="5" fill="#ebe4d8"/><ellipse cx="0" cy="-39.5" rx="21" ry="3.8" fill="#9a6440"/>${lu(-16, -26, 3, 8, 0.5)}${abur(0, -48, 2, 22)}`, 'mana'),
  '🫖': ob('ceainic', 30, 96, () => `${umbra(40, 5)}<path d="M-30 -52 q-26 -2 -24 18 q2 16 22 16" stroke="#c95e50" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M26 -30 q14 -2 22 -24 l8 2 q-6 30 -28 36z" fill="#e07a6a"/>
<ellipse cx="0" cy="-34" rx="36" ry="30" fill="#e07a6a"/><rect x="-24" y="-8" width="48" height="8" rx="3" fill="#c95e50"/>${um('M12 -63 a36 30 0 0 1 0 58 a24 30 0 0 0 0 -58z', 0.13)}
<g fill="#fff4e6" opacity=".85">${[[-18, -40], [0, -28], [16, -44], [-10, -20], [18, -20], [-24, -26], [4, -50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<ellipse cx="0" cy="-62" rx="20" ry="6" fill="#c95e50"/><path d="M-16 -64 Q0 -78 16 -64Z" fill="#e07a6a"/><circle cx="0" cy="-74" r="5.5" fill="#f2c46d"/>${lu(-22, -42, 5, 12, 0.4, 20)}${abur(56, -60, 2, 20, 2.6)}`),
  '🍲': ob('oală cu supă', 35, 104, () => `${umbra(48, 5)}<rect x="-54" y="-48" width="16" height="8" rx="4" fill="#3b3440"/><rect x="38" y="-48" width="16" height="8" rx="4" fill="#3b3440"/>
<path d="M-40 -52 H40 V-10 Q40 0 30 0 H-30 Q-40 0 -40 -10Z" fill="#d9604f"/>${um('M16 -52 H40 V-10 Q40 0 30 0 H14 Q24 -26 16 -52Z', 0.15)}<g fill="#fff4e6" opacity=".8">${[[-26, -36], [-8, -22], [10, -38], [-22, -12], [24, -18], [4, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>
<ellipse cx="0" cy="-52" rx="42" ry="8" fill="#b84a3c"/><ellipse cx="0" cy="-52" rx="37" ry="5.6" fill="#f0b25a"/><g fill="#7fb35a"><circle cx="-14" cy="-52" r="2.4"/><circle cx="8" cy="-50" r="2.4"/><circle cx="18" cy="-54" r="2"/></g><circle cx="-2" cy="-54" r="2.6" fill="#f08a2e"/>
${lu(-30, -30, 4, 12, 0.35)}${abur(0, -64, 3, 30, 3.4)}`),
  '🫕': ob('ceaun pe foc', 40, 112, () => `${umbra(46, 5)}<path d="M-36 -2 L30 -14 M-30 -14 L36 -2" stroke="#7c4e2b" stroke-width="9" stroke-linecap="round"/>
<g class="il-licar"><path d="M-22 -8 Q-26 -26 -10 -34 Q-12 -22 0 -36 Q4 -22 12 -32 Q26 -22 20 -8Z" fill="#f39a32"/><path d="M-10 -10 Q-12 -22 -2 -26 Q2 -18 8 -24 Q14 -16 8 -10Z" fill="#ffd25a"/></g>
<path d="M-34 -40 l-8 36 M34 -40 l8 36" stroke="#4a4048" stroke-width="5" stroke-linecap="round"/>
<path d="M-46 -86 H46 Q48 -50 24 -38 H-24 Q-48 -50 -46 -86Z" fill="#c8743e"/>${um('M18 -86 H46 Q48 -50 24 -38 H10 Q32 -56 18 -86Z', 0.16)}<path d="M-40 -70 H40" stroke="#e39a5e" stroke-width="3" opacity=".7"/>
<ellipse cx="0" cy="-86" rx="48" ry="8" fill="#a85a2c"/><ellipse cx="0" cy="-86" rx="43" ry="5.6" fill="#6b2f50"/><path d="M-48 -86 Q0 -136 48 -86" stroke="#4a4048" stroke-width="3" fill="none"/>
<rect x="8" y="-124" width="6" height="44" rx="3" fill="#c48a56" transform="rotate(18 11 -88)"/><ellipse cx="2" cy="-84" rx="8" ry="3" fill="#c48a56"/>${lu(-36, -66, 4, 12, 0.35)}${abur(-18, -96, 2, 18, 2.6)}`),
  '🥣': ob('castron', 18, 64, () => `${umbra(42, 5)}<rect x="10" y="-64" width="7" height="40" rx="3.5" fill="#c48a56" transform="rotate(28 13 -44)"/>${castron('#8aa6e0', '#6f8fcc', 42, 34)}
<g fill="#fff" opacity=".8">${[[-24, -20], [-6, -12], [14, -22], [28, -16], [-30, -30], [4, -28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><ellipse cx="-14" cy="-35" rx="6" ry="2" fill="#fff" opacity=".7"/>`),
  '🥄': ob('lingură', 16, 70, () => `${umbra(24, 3)}<g transform="rotate(35)"><rect x="-3" y="-30" width="6" height="40" rx="3" fill="#b9bdc9"/><ellipse cx="0" cy="-44" rx="11" ry="16" fill="#c9ccd6"/><ellipse cx="2" cy="-42" rx="7" ry="11" fill="#a9adba" opacity=".6"/>${lu(-4, -48, 3, 7, 0.6)}<rect x="-1.5" y="-26" width="2" height="30" rx="1" fill="#fff" opacity=".5"/></g>`, 'mana'),
  '🍽️': ob('farfurie', 14, 30, () => `${umbra(72, 4)}<ellipse cx="0" cy="-10" rx="48" ry="14" fill="#d8d2c4"/><ellipse cx="0" cy="-12" rx="48" ry="13" fill="#f6f2ea"/><ellipse cx="0" cy="-12" rx="42" ry="10.5" fill="none" stroke="#8aa6e0" stroke-width="2.4"/><ellipse cx="0" cy="-11" rx="30" ry="7" fill="#ebe4d6"/>
<g fill="#c9ccd6"><rect x="-66" y="-28" width="5" height="26" rx="2.5"/><rect x="-70" y="-34" width="13" height="9" rx="3"/><path d="M-70 -34 v-6 M-65.5 -34 v-7 M-61 -34 v-6" stroke="#c9ccd6" stroke-width="2.2" stroke-linecap="round"/><rect x="61" y="-26" width="5" height="24" rx="2.5"/><ellipse cx="63.5" cy="-32" rx="6" ry="8"/></g>${lu(-26, -16, 8, 2, 0.6)}`),
  '🍶': ob('ulcior', 30, 92, () => `${umbra(34, 5)}<path d="M18 -72 q24 -2 24 22 q0 18 -14 26" stroke="#a85a2c" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-14 -78 H14 Q12 -66 24 -54 Q40 -36 34 -16 Q28 0 0 0 Q-28 0 -34 -16 Q-40 -36 -24 -54 Q-12 -66 -14 -78Z" fill="#c8743e"/>${um('M6 -78 H14 Q12 -66 24 -54 Q40 -36 34 -16 Q28 0 4 0 Q30 -24 6 -78Z', 0.16)}
<path d="M-36 -36 Q0 -28 37 -36 L36 -24 Q0 -16 -35 -24Z" fill="#f4e6c8"/><g fill="#5f86c9">${[-24, -8, 8, 24].map((x) => `<circle cx="${x}" cy="-29" r="3.2"/>`).join('')}</g><path d="M-30 -42 Q0 -36 32 -42" stroke="#f4e6c8" stroke-width="2" fill="none"/>
<path d="M-18 -84 Q0 -78 16 -84 L14 -76 H-14Z" fill="#a85a2c"/><path d="M-18 -84 q-8 -2 -8 4 q4 0 8 2z" fill="#c8743e"/>${lu(-22, -48, 4, 10, 0.35, 20)}`),
  '🍾': ob('sticlă cu mesaj', 30, 104, () => `${umbra(24, 4)}<g transform="rotate(10 0 0)"><rect x="-6" y="-104" width="12" height="13" rx="3" fill="#c48a56"/>
<path d="M-8 -92 H8 V-74 Q20 -66 20 -52 V-6 Q20 0 14 0 H-14 Q-20 0 -20 -6 V-52 Q-20 -66 -8 -74Z" fill="#5e9e7a" opacity=".85"/>
<rect x="-10" y="-56" width="20" height="40" rx="4" fill="#f5ead0" transform="rotate(-8 0 -36)"/><path d="M-11 -56 q11 -4 21 0 M-13 -18 q12 -4 22 0" stroke="#e6d6b0" stroke-width="3" fill="none" transform="rotate(-8 0 -36)"/><path d="M-11 -38 h22" stroke="#d9604f" stroke-width="2.4" transform="rotate(-8 0 -36)"/>
${um('M8 -92 V-74 Q20 -66 20 -52 V-6 Q20 0 14 0 H6 Q14 -40 8 -92Z', 0.18)}<rect x="-15" y="-60" width="4" height="52" rx="2" fill="#fff" opacity=".45"/><rect x="-5" y="-90" width="3" height="14" rx="1.5" fill="#fff" opacity=".45"/></g>`),
  '🎑': ob('masa lunii', 40, 104, () => `${umbra(50, 5)}<path d="M-26 -60 q-10 -30 -20 -44 M-18 -60 q-2 -30 4 -44 M-22 -60 q-16 -20 -30 -26" stroke="#c9b27a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#efe2b8"><ellipse cx="-46" cy="-102" rx="5" ry="10" transform="rotate(-25 -46 -102)"/><ellipse cx="-14" cy="-102" rx="5" ry="10" transform="rotate(15 -14 -102)"/><ellipse cx="-52" cy="-86" rx="4" ry="8" transform="rotate(-60 -52 -86)"/></g>
<path d="M-32 -60 H-12 Q-8 -40 -14 -30 H-30 Q-36 -40 -32 -60Z" fill="#8aa6e0"/>
<path d="M-4 -30 H56 L50 -18 H2Z" fill="#c48a56"/><rect x="6" y="-18" width="40" height="18" fill="#a36a3d"/><rect x="18" y="-12" width="16" height="8" rx="2" fill="#7c4e2b"/>
${[[14, -38], [26, -38], [38, -38], [20, -48], [32, -48], [26, -58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.4" fill="#fbf8f0"/><circle cx="${x + 2}" cy="${y + 2}" r="4" fill="#e8e2d2" opacity=".6"/>`).join('')}${lu(-28, -50, 2, 6, 0.4)}`),
};

// ---------------------------------------------------------------- pe apă
const peApa = {
  '⛵': ob('barcă cu pânze', 90, 128, () => `<g class="il-leagana"><path d="M-2 -18 V-120" stroke="#7c4e2b" stroke-width="4.5" stroke-linecap="round"/><path d="M-2 -122 l18 5 l-18 5z" fill="#e07a6a"/>
<path d="M-6 -116 Q-30 -70 -52 -28 H-6Z" fill="#fff8ea"/>${um('M-6 -116 Q-20 -70 -28 -28 H-6Z', 0.08)}<path d="M-6 -86 L-36 -58 M-6 -58 L-44 -40" stroke="#efe2c8" stroke-width="2"/>
<path d="M2 -108 Q34 -70 52 -26 H2Z" fill="#f6dcb4"/>${um('M2 -108 Q20 -70 28 -26 H2Z', 0.08)}
<path d="M-62 -22 H64 Q56 -4 44 4 H-46 Q-56 -4 -62 -22Z" fill="#a36a3d"/><path d="M-62 -22 H64 L61 -15 H-59Z" fill="#fff4e6"/><path d="M-56 -8 H56" stroke="#7c4e2b" stroke-width="2" opacity=".6"/>${um('M20 -15 H61 Q54 -2 44 4 H16Z', 0.15)}
<circle cx="-30" cy="-6" r="3.5" fill="#e8d0a8"/><circle cx="-14" cy="-6" r="3.5" fill="#e8d0a8"/>${lu(-36, -80, 3, 14, 0.35, 25)}</g>${apa(72)}`),
  '🛶': ob('canoe', 28, 52, () => `<g class="il-leagana"><path d="M4 -50 L36 2" stroke="#7c4e2b" stroke-width="4" stroke-linecap="round"/><path d="M30 -8 q8 -4 12 2 l4 14 q-6 4 -10 0z" fill="#c48a56"/>
<path d="M-68 -26 Q-40 -10 0 -10 Q40 -10 68 -26 Q60 4 0 4 Q-60 4 -68 -26Z" fill="#c8743e"/><path d="M-68 -26 Q-40 -10 0 -10 Q40 -10 68 -26 L64 -20 Q40 -6 0 -6 Q-40 -6 -64 -20Z" fill="#7c4e2b"/>
<path d="M-50 -6 Q0 4 50 -6" stroke="#f2c46d" stroke-width="3" fill="none"/>${um('M20 -8 Q46 -12 68 -26 Q60 4 10 4Z', 0.15)}<path d="M-30 -9 v8 M30 -9 v8" stroke="#a85a2c" stroke-width="3"/>${lu(-44, -12, 10, 2, 0.35, 15)}</g>${apa(74)}`),
  '🚤': ob('barcă cu motor', 30, 46, () => `<g class="il-leagana"><path d="M10 -26 L22 -42 H30 L28 -26Z" fill="#cfe4f2" opacity=".9"/><path d="M10 -26 L22 -42" stroke="#9aa6b8" stroke-width="2.4"/><rect x="-26" y="-34" width="18" height="10" rx="4" fill="#5f86c9"/>
<path d="M-58 -26 H40 Q60 -26 70 -32 Q62 -4 36 2 H-54Z" fill="#fffaf2"/><path d="M-56 -14 H50 Q60 -16 66 -22 L64 -18 Q54 -6 36 -6 H-55Z" fill="#e07a6a"/>${um('M10 -6 H40 Q58 -8 64 -18 Q60 -4 36 2 H6Z', 0.12)}
<rect x="-64" y="-30" width="8" height="22" rx="3" fill="#6f7584"/><circle cx="20" cy="-18" r="3.4" fill="#8aa6e0"/><circle cx="-4" cy="-18" r="3.4" fill="#8aa6e0"/></g>${apa(70)}<path d="M-62 -4 q-10 -6 -6 -14 M-70 2 q-12 -2 -14 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`),
  '🚢': ob('vapor', 65, 94, () => `${fum(-6, -86, 0.9)}<g class="il-leagana"><path d="M-14 -76 H4 L6 -54 H-16Z" fill="#e07a6a"/><path d="M-14 -76 H4 V-68 H-14Z" fill="#3b3440"/>
<path d="M30 -60 V-90" stroke="#7c4e2b" stroke-width="2.5"/><path d="M30 -88 L72 -30 M30 -88 L-60 -30" stroke="#5a4a40" stroke-width="1" opacity=".6"/>${[[-48, -46], [-30, -60], [-8, -78], [44, -66], [58, -48]].map(([x, y]) => `<circle class="il-clipeste" cx="${x}" cy="${y}" r="2.6" fill="#ffd98a"/>`).join('')}
<rect x="-38" y="-56" width="66" height="30" rx="5" fill="#fffaf2"/>${um('M10 -56 H23 Q28 -56 28 -51 V-26 H10Z', 0.1)}${[-28, -12, 4].map((x) => `<rect x="${x}" y="-48" width="10" height="9" rx="2.5" fill="#ffd98a"/>`).join('')}
<path d="M-74 -28 H78 L62 4 H-62Z" fill="#3d5a80"/><path d="M-74 -28 H78 L76 -22 H-72Z" fill="#e07a6a"/>${um('M30 -22 H76 L62 4 H22Z', 0.15)}${[-46, -24, -2, 20, 42].map((x) => `<circle cx="${x}" cy="-12" r="4.6" fill="#fff4d6"/><circle cx="${x}" cy="-12" r="4.6" fill="none" stroke="#c9d6e0" stroke-width="1.6"/>`).join('')}</g>${apa(80)}`),
  '🛳️': ob('vapor mare', 80, 112, () => `${fum(-26, -104, 0.8)}${fum(14, -104, 0.8)}<g class="il-leagana">${[-30, 10].map((x) => `<path d="M${x - 8} -96 H${x + 12} L${x + 14} -68 H${x - 10}Z" fill="#e07a6a"/><path d="M${x - 8} -96 H${x + 12} V-88 H${x - 8}Z" fill="#3b3440"/>`).join('')}
<rect x="-56" y="-70" width="98" height="22" rx="6" fill="#fffaf2"/><rect x="-68" y="-50" width="124" height="24" rx="6" fill="#f4efe4"/>${[-48, -36, -24, -12, 0, 12, 24].map((x) => `<rect x="${x}" y="-64" width="8" height="8" rx="2.5" fill="#ffd98a"/>`).join('')}${[-60, -46, -32, -18, -4, 10, 24, 38].map((x) => `<rect x="${x}" y="-43" width="9" height="9" rx="2.5" fill="#cfe4f2"/>`).join('')}
${um('M20 -70 H36 Q42 -70 42 -64 V-48 H20Z M30 -50 H50 Q56 -50 56 -44 V-26 H30Z', 0.08)}<path d="M-84 -28 H88 Q84 -10 70 4 H-70 Q-80 -10 -84 -28Z" fill="#3d5a80"/><path d="M-84 -28 H88 L87 -22 H-83Z" fill="#f2c46d"/>
${um('M34 -22 H87 Q82 -8 70 4 H28Z', 0.15)}${[-58, -40, -22, -4, 14, 32, 50].map((x) => `<circle cx="${x}" cy="-11" r="4" fill="#fff4d6"/>`).join('')}</g>${apa(92)}`),
  '⛴️': ob('bac', 55, 76, () => `${fum(4, -76, 0.7)}<g class="il-leagana"><path d="M-2 -72 H14 L16 -50 H-4Z" fill="#f2c46d"/><path d="M-2 -72 H14 V-66 H-2Z" fill="#3b3440"/>
<rect x="-40" y="-52" width="74" height="24" rx="5" fill="#fffaf2"/>${[-32, -18, -4, 10, 22].map((x) => `<rect x="${x}" y="-46" width="9" height="10" rx="2.5" fill="#cfe4f2"/>`).join('')}${um('M16 -52 H29 Q34 -52 34 -47 V-28 H16Z', 0.1)}
<path d="M-50 -30 V-38 M40 -30 V-38 M-50 -36 H-40 M34 -36 H44" stroke="#9aa6b8" stroke-width="2"/><path d="M-80 -28 H82 L72 4 H-72Z" fill="#5f86c9"/><path d="M-80 -28 H82 L80 -21 H-78Z" fill="#fffaf2"/>
<path d="M-66 -14 H64" stroke="#f2c46d" stroke-width="4" stroke-linecap="round"/>${um('M30 -21 H80 L72 4 H24Z', 0.15)}</g>${apa(86)}`),
  '⚓': ob('ancoră', 35, 104, () => `${umbra(36, 4)}<circle cx="0" cy="-90" r="10" fill="none" stroke="#5a6680" stroke-width="6"/><rect x="-5" y="-82" width="10" height="72" rx="4" fill="#5a6680"/><rect x="-26" y="-70" width="52" height="9" rx="4.5" fill="#5a6680"/>
<path d="M-42 -34 Q-40 -4 0 -4 Q40 -4 42 -34" stroke="#5a6680" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-50 -30 L-42 -46 L-32 -30Z M50 -30 L42 -46 L32 -30Z" fill="#5a6680"/>
<path d="M8 -96 q20 6 6 22 q-14 14 4 26 q16 10 -2 22" stroke="#c48a56" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-3" y="-80" width="2.4" height="64" rx="1.2" fill="#fff" opacity=".35"/>`),
};

// ---------------------------------------------------------------- trenuri
const trenuri = {
  '🚂': ob('trenuleț', 70, 112, () => `${fum(-48, -112, 1)}<rect x="-72" y="-38" width="134" height="12" rx="4" fill="#3b3440"/>
<path d="M-46 -76 H18 V-34 H-46 Q-62 -34 -62 -55 Q-62 -76 -46 -76Z" fill="#4f7cc0"/><rect x="-36" y="-76" width="6" height="42" fill="#f2c46d"/><rect x="-6" y="-76" width="6" height="42" fill="#f2c46d"/>${um('M-60 -46 Q-56 -34 -46 -34 H18 V-46Z', 0.15)}
<path d="M-54 -76 V-92 h-6 l4 -12 h22 l4 12 h-6 V-76Z" fill="#3b3440"/><rect x="-58" y="-106" width="26" height="5" rx="2" fill="#f2c46d"/><path d="M-22 -76 q0 -14 10 -14 q10 0 10 14z" fill="#f2c46d"/>
<rect x="14" y="-106" width="50" height="72" rx="6" fill="#e07a6a"/><rect x="8" y="-114" width="62" height="11" rx="5" fill="#b8564a"/>${geam(24, -98, 28, 24, '#ffe7a8', 5)}${um('M50 -106 H58 Q64 -106 64 -100 V-34 H50Z', 0.12)}
<circle cx="-64" cy="-62" r="6" fill="#ffe7a8"/><circle cx="-64" cy="-62" r="10" fill="#ffe7a8" opacity=".25"/><path d="M-62 -34 L-80 -6 H-56 L-50 -34Z" fill="#e07a6a"/>
${roata(-42, -14, 14, '#f2c46d', '#c9483c')}${roata(-12, -14, 14, '#f2c46d', '#c9483c')}${roata(38, -20, 20, '#f2c46d', '#c9483c')}<rect x="-44" y="-17" width="84" height="5" rx="2.5" fill="#d9d2c4"/>${lu(-40, -68, 14, 3, 0.35)}`),
  '🚃': ob('vagon', 55, 90, () => `<rect x="-66" y="-30" width="132" height="10" rx="3" fill="#3b3440"/><rect x="-74" y="-28" width="10" height="5" rx="2" fill="#3b3440"/><rect x="64" y="-28" width="10" height="5" rx="2" fill="#3b3440"/>
<rect x="-62" y="-80" width="124" height="54" rx="8" fill="#7fb38f"/><path d="M-68 -80 Q0 -98 68 -80 Q0 -86 -68 -80Z" fill="#4f8a66"/><rect x="-64" y="-84" width="128" height="8" rx="4" fill="#4f8a66"/>
<rect x="-62" y="-40" width="124" height="6" fill="#f2c46d"/>${[-50, -18, 14].map((x) => geam(x, -70, 26, 22, '#ffe7a8', 5)).join('')}<rect x="44" y="-72" width="12" height="36" rx="3" fill="#5f9a72"/>${um('M40 -80 H54 Q62 -80 62 -72 V-26 H40Z', 0.1)}
${[-42, -20, 20, 42].map((x) => roata(x, -11, 11, '#d9d2c4')).join('')}`),
  '🚋': ob('tramvai', 80, 120, () => `<path d="M-10 -96 L10 -116 L-6 -116 M10 -116 L30 -96" stroke="#5a4a40" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M-30 -118 H40" stroke="#5a4a40" stroke-width="2"/><rect x="-22" y="-100" width="44" height="6" rx="2" fill="#5a4a40"/>
<rect x="-72" y="-96" width="144" height="76" rx="14" fill="#f2c46d"/><rect x="-72" y="-40" width="144" height="18" rx="4" fill="#e0a43a"/><rect x="-72" y="-90" width="144" height="5" fill="#fff4d6" opacity=".7"/>
${[-62, -36, -10].map((x) => geam(x, -80, 22, 26, '#ffe7a8', 4)).join('')}<rect x="18" y="-80" width="20" height="56" rx="3" fill="#e0a43a"/>${geam(20, -78, 16, 26, '#ffe7a8', 3)}${geam(44, -80, 22, 30, '#ffe7a8', 6)}
<circle cx="64" cy="-32" r="4.5" fill="#fff8d6"/>${um('M40 -96 H58 Q72 -96 72 -82 V-22 H40Z', 0.1)}<rect x="-64" y="-22" width="128" height="8" rx="3" fill="#3b3440"/>${[-44, -26, 26, 44].map((x) => roata(x, -9, 9, '#d9d2c4')).join('')}<rect x="-80" y="-1.5" width="160" height="3" rx="1" fill="#8a8590"/>`),
  '🚆': ob('tren', 55, 72, () => `<path d="M-74 -66 H34 Q66 -66 78 -30 Q80 -18 68 -18 H-74Z" fill="#f4efe4"/><path d="M-74 -40 H74 Q76 -34 72 -32 H-74Z" fill="#e07a6a"/><path d="M-74 -60 H38 Q58 -60 68 -42 H-74Z" fill="#3d5a80"/>
${[-66, -42, -18, 6].map((x) => geam(x, -58, 18, 13, '#ffe7a8', 3)).join('')}<path d="M40 -58 Q56 -58 64 -44 H40Z" fill="#cfe4f2"/>${um('M-74 -26 H74 Q74 -18 68 -18 H-74Z', 0.12)}<circle cx="70" cy="-26" r="3" fill="#fff8d6"/>
<rect x="-70" y="-20" width="136" height="8" rx="3" fill="#3b3440"/>${[-52, -34, 30, 48].map((x) => roata(x, -8, 8, '#d9d2c4')).join('')}<rect x="-80" y="-1.5" width="160" height="3" rx="1" fill="#8a8590"/>`),
  '🚇': ob('metrou', 60, 92, () => `<path d="M-84 0 V-50 Q-84 -92 0 -92 Q84 -92 84 -50 V0Z" fill="#46507a" opacity=".85"/><path d="M-74 0 V-48 Q-74 -82 0 -82 Q74 -82 74 -48 V0Z" fill="#2e3658"/>
<path d="M-66 -70 H30 Q62 -70 64 -40 V-16 H-66Z" fill="#c9ccd6"/><rect x="-66" y="-38" width="130" height="8" fill="#5f86c9"/>${[-58, -34, -10].map((x) => geam(x, -62, 18, 18, '#ffe7a8', 3)).join('')}<path d="M34 -62 Q54 -62 58 -44 H34Z" fill="#ffe7a8"/>
<circle cx="58" cy="-24" r="3.4" fill="#fff8d6"/><circle cx="58" cy="-24" r="8" fill="#fff8d6" opacity=".25"/>${um('M-66 -24 H64 V-16 H-66Z', 0.15)}<rect x="-62" y="-18" width="122" height="7" rx="3" fill="#3b3440"/>${[-44, -26, 24, 42].map((x) => roata(x, -7, 7, '#d9d2c4')).join('')}`),
  '🚞': ob('trenuleț de munte', 60, 100, () => `<path d="M-84 0 L-22 -96 L14 -50 L40 -74 L86 0Z" fill="#8fbf9c"/>${um('M-22 -96 L14 -50 L40 -74 L86 0 H20Z', 0.12)}<path d="M-22 -96 L-36 -74 L-28 -78 L-21 -70 L-13 -78 L-6 -72Z" fill="#fff"/><path d="M40 -74 L31 -62 L37 -64 L42 -58 L48 -64Z" fill="#fff"/>
<path d="M-66 -10 L-56 -28 L-46 -10Z M54 -10 L62 -24 L70 -10Z" fill="#2c614b"/><g transform="rotate(-6)"><path d="M-12 -64 L0 -76 L12 -64" stroke="#5a4a40" stroke-width="2.4" fill="none"/>
<rect x="-46" y="-64" width="92" height="44" rx="10" fill="#e07a6a"/><rect x="-46" y="-36" width="92" height="6" fill="#fff4e6"/>${[-38, -14, 10].map((x) => geam(x, -56, 18, 16, '#ffe7a8', 3)).join('')}<rect x="32" y="-56" width="8" height="24" rx="2" fill="#c9483c"/>
<rect x="-42" y="-22" width="84" height="6" rx="3" fill="#3b3440"/>${[-28, 28].map((x) => roata(x, -12, 9, '#d9d2c4')).join('')}<rect x="-60" y="-3" width="120" height="3" rx="1" fill="#8a8590"/></g>`),
};

// ---------------------------------------------------------------- pe șosea
/** Mașina rotunjoară (privește spre dreapta). opțiuni: culoare, jos (bandă), acoperiș (ce stă pe el). */
const masina = ({ c = '#e07a6a', c2 = '#c25b4c', banda = '', sus = '', pe = '' } = {}) => () => `${umbra(78, 5)}${sus}
<path d="M-52 -50 Q-44 -80 -14 -82 H22 Q48 -82 62 -50Z" fill="${c}"/>
<path d="M-40 -52 Q-34 -74 -12 -75 H-2 V-52Z" fill="#cfe4f2"/><path d="M4 -75 H20 Q42 -75 52 -52 H4Z" fill="#cfe4f2"/><path d="M-30 -56 l14 -14 M14 -56 l12 -14" stroke="#fff" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>
<path d="M-92 -24 Q-94 -50 -70 -52 H76 Q96 -50 94 -24 Q94 -14 84 -14 H-84 Q-94 -14 -92 -24Z" fill="${c}"/>${banda}${um('M-92 -26 Q-92 -14 -84 -14 H84 Q94 -14 94 -26Z', 0.14)}
<path d="M-6 -50 V-18 M-4 -36 h8" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="88" cy="-38" rx="5" ry="6" fill="#fff4b8"/><rect x="-94" y="-42" width="6" height="8" rx="2" fill="#d9404a"/>
${um('M-70 -14 a22 22 0 0 1 44 0Z M26 -14 a22 22 0 0 1 44 0Z', 0.3)}${roata(-48, -16, 16)}${roata(48, -16, 16)}${lu(-64, -44, 22, 3, 0.35)}${pe}`;

const sosea = {
  '🚗': ob('mașină', 58, 84, masina()),
  '🚕': ob('taxi', 60, 94, masina({ c: '#f2c46d', c2: '#d9a43a', sus: '<rect x="-14" y="-94" width="28" height="12" rx="4" fill="#fff4d6"/><rect x="-14" y="-86" width="28" height="4" fill="#e0a43a"/>', banda: `<g fill="#3b3440">${Array.from({ length: 16 }, (_, i) => `<rect x="${-84 + i * 10.5}" y="${-34 + (i % 2) * 5}" width="5.2" height="5"/>`).join('')}</g>` })),
  '🚓': ob('mașină de poliție', 60, 96, masina({ c: '#f4f1ea', c2: '#c9ccd6', sus: '<rect x="-22" y="-90" width="44" height="9" rx="4" fill="#3b3440"/><g class="il-clipeste"><rect x="-20" y="-96" width="18" height="9" rx="4" fill="#e0675a"/></g><g class="il-clipeste" style="animation-delay:1.6s"><rect x="2" y="-96" width="18" height="9" rx="4" fill="#5f86c9"/></g>', banda: '<path d="M-92 -38 H94 V-28 H-93Z" fill="#5f86c9"/>' })),
  '🚙': ob('mașină de teren', 62, 96, () => `${umbra(78, 5)}<rect x="-62" y="-94" width="116" height="6" rx="3" fill="#3b3440"/><path d="M-50 -92 V-88 M40 -92 V-88" stroke="#3b3440" stroke-width="3"/>
<path d="M-66 -50 V-80 Q-66 -88 -58 -88 H30 Q42 -88 52 -76 L70 -50Z" fill="#6fa8a0"/>${geam(-58, -80, 30, 26, '#cfe4f2', 4)}${geam(-22, -80, 30, 26, '#cfe4f2', 4)}<path d="M14 -80 H30 Q38 -80 44 -72 L58 -54 H14Z" fill="#cfe4f2"/>
<path d="M-90 -22 V-46 Q-90 -52 -82 -52 H80 Q94 -52 94 -38 V-22 Q94 -14 86 -14 H-82 Q-90 -14 -90 -22Z" fill="#6fa8a0"/>${um('M-90 -26 V-22 Q-90 -14 -82 -14 H86 Q94 -14 94 -22 V-26Z', 0.16)}<rect x="-90" y="-36" width="184" height="5" fill="#4f8a82"/>
<circle cx="-96" cy="-46" r="13" fill="#3b3440"/><circle cx="-96" cy="-46" r="6" fill="#4f8a82"/><ellipse cx="88" cy="-42" rx="5" ry="6" fill="#fff4b8"/>
${um('M-70 -14 a22 22 0 0 1 44 0Z M26 -14 a22 22 0 0 1 44 0Z', 0.3)}${roata(-48, -17, 17)}${roata(48, -17, 17)}${lu(-62, -46, 22, 3, 0.35)}`),
  '🚌': ob('autobuz', 70, 100, () => `${umbra(100, 5)}<path d="M-108 -26 V-86 Q-108 -98 -96 -98 H90 Q104 -98 108 -84 L114 -40 V-26 Q114 -16 104 -16 H-98 Q-108 -16 -108 -26Z" fill="#f2b04d"/>
<rect x="-108" y="-44" width="222" height="8" fill="#e07a6a"/>${[-98, -70, -42, -14, 14].map((x) => geam(x, -88, 22, 28, '#cfe4f2', 4)).join('')}<path d="M86 -88 H94 Q100 -88 102 -82 L108 -52 H86Z" fill="#cfe4f2"/>
<rect x="44" y="-88" width="30" height="66" rx="4" fill="#e0a43a"/>${geam(47, -84, 11, 36, '#cfe4f2', 2)}${geam(60, -84, 11, 36, '#cfe4f2', 2)}<rect x="-104" y="-104" width="40" height="6" rx="3" fill="#e0a43a"/>
${um('M-108 -28 V-26 Q-108 -16 -98 -16 H104 Q114 -16 114 -26 V-28Z', 0.18)}<ellipse cx="110" cy="-30" rx="4" ry="5" fill="#fff4b8"/>${um('M-90 -16 a20 20 0 0 1 40 0Z M50 -16 a20 20 0 0 1 40 0Z', 0.3)}${roata(-70, -16, 15)}${roata(70, -16, 15)}${lu(-90, -94, 40, 2.5, 0.35)}`),
  '🚚': ob('camion', 70, 100, () => `${umbra(100, 5)}<rect x="-106" y="-98" width="138" height="78" rx="6" fill="#f4efe4"/>${um('M10 -98 H26 Q32 -98 32 -92 V-20 H10Z', 0.1)}<path d="M-96 -86 H22 M-96 -32 H22" stroke="#e07a6a" stroke-width="4" stroke-linecap="round"/>
<path d="M36 -20 V-70 Q36 -76 42 -76 H74 Q86 -76 92 -64 L106 -40 V-26 Q106 -18 98 -18 H36Z" fill="#e07a6a"/><path d="M46 -68 H72 Q80 -68 84 -60 L94 -44 H46Z" fill="#cfe4f2"/><path d="M58 -48 l14 -14" stroke="#fff" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>
<path d="M52 -38 h10" stroke="#c25b4c" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="102" cy="-30" rx="4" ry="5" fill="#fff4b8"/><rect x="-106" y="-22" width="212" height="6" rx="2" fill="#3b3440"/>
${um('M-90 -16 a20 20 0 0 1 40 0Z M-50 -16 a20 20 0 0 1 40 0Z M52 -16 a20 20 0 0 1 40 0Z', 0.3)}${roata(-70, -16, 15)}${roata(-30, -16, 15)}${roata(72, -16, 15)}`),
  '🛻': ob('camionetă', 58, 92, () => `${umbra(86, 5)}<path d="M-20 -50 V-80 Q-20 -88 -12 -88 H24 Q38 -88 48 -74 L64 -50Z" fill="#8aa6e0"/><path d="M-12 -80 H22 Q32 -80 38 -72 L52 -54 H-12Z" fill="#cfe4f2"/><path d="M8 -56 l14 -18" stroke="#fff" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>
<path d="M-96 -24 V-54 H-24 V-50 H80 Q96 -48 96 -32 V-24 Q96 -14 86 -14 H-88 Q-96 -14 -96 -24Z" fill="#8aa6e0"/><path d="M-96 -54 H-26" stroke="#6f8fcc" stroke-width="4"/><rect x="-86" y="-66" width="20" height="14" rx="2" fill="#c48a56"/><rect x="-62" y="-62" width="16" height="10" rx="2" fill="#a36a3d"/>
${um('M-96 -26 V-24 Q-96 -14 -88 -14 H86 Q96 -14 96 -24 V-26Z', 0.16)}<path d="M-2 -46 V-18" stroke="#6f8fcc" stroke-width="2.4"/><ellipse cx="90" cy="-38" rx="5" ry="6" fill="#fff4b8"/>
${um('M-72 -14 a22 22 0 0 1 44 0Z M30 -14 a22 22 0 0 1 44 0Z', 0.3)}${roata(-50, -16, 16)}${roata(52, -16, 16)}`),
  '🚒': ob('mașină de pompieri', 70, 112, () => `${umbra(100, 5)}<g transform="rotate(-6 -20 -92)"><rect x="-100" y="-104" width="120" height="6" rx="2" fill="#d9d2c4"/><rect x="-100" y="-94" width="120" height="6" rx="2" fill="#d9d2c4"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-96 + i * 13}" y="-100" width="3" height="10" fill="#d9d2c4"/>`).join('')}</g>
<rect x="-104" y="-88" width="134" height="68" rx="6" fill="#d9483c"/><rect x="-96" y="-78" width="40" height="30" rx="4" fill="#b8564a"/><circle cx="-76" cy="-63" r="11" fill="#f2c46d"/><circle cx="-76" cy="-63" r="5" fill="#b8564a"/>${[-46, -24, -2].map((x) => `<rect x="${x}" y="-78" width="18" height="44" rx="3" fill="#c23c30"/>`).join('')}
<path d="M34 -20 V-78 Q34 -84 40 -84 H72 Q84 -84 90 -72 L106 -44 V-26 Q106 -18 98 -18 H34Z" fill="#d9483c"/><path d="M44 -76 H70 Q78 -76 82 -68 L94 -48 H44Z" fill="#cfe4f2"/><path d="M56 -52 l14 -16" stroke="#fff" stroke-width="3.5" opacity=".55" stroke-linecap="round"/>
<g class="il-clipeste"><rect x="56" y="-94" width="18" height="10" rx="4" fill="#8ab6f0"/></g><rect x="-104" y="-36" width="210" height="6" fill="#fff4e6"/><ellipse cx="102" cy="-30" rx="4" ry="5" fill="#fff4b8"/>
${um('M-88 -16 a20 20 0 0 1 40 0Z M52 -16 a20 20 0 0 1 40 0Z', 0.3)}${roata(-68, -16, 15)}${roata(72, -16, 15)}`),
  '🚑': ob('ambulanță', 70, 104, () => `${umbra(96, 5)}<g class="il-clipeste"><rect x="-6" y="-104" width="22" height="10" rx="4" fill="#8ab6f0"/></g>
<path d="M-100 -24 V-88 Q-100 -96 -92 -96 H30 Q44 -96 54 -82 L74 -52 H90 Q100 -50 100 -36 V-24 Q100 -14 90 -14 H-92 Q-100 -14 -100 -24Z" fill="#f7f4ee"/><path d="M36 -88 Q44 -88 50 -80 L64 -56 H36Z" fill="#cfe4f2"/>
${geam(-88, -86, 28, 22, '#cfe4f2', 4)}<rect x="-100" y="-50" width="200" height="10" fill="#e0675a"/><circle cx="-24" cy="-72" r="15" fill="#fff"/><path d="M-24 -64 c-10 -6 -12 -14 -6 -17 c3 -2 6 0 6 3 c0 -3 3 -5 6 -3 c6 3 4 11 -6 17z" fill="#e0675a"/>
${um('M-100 -26 V-24 Q-100 -14 -92 -14 H90 Q100 -14 100 -24 V-26Z', 0.12)}<path d="M20 -92 V-18" stroke="#d8d2c4" stroke-width="2.4"/><ellipse cx="96" cy="-34" rx="4" ry="5" fill="#fff4b8"/>
${um('M-82 -14 a22 22 0 0 1 44 0Z M42 -14 a22 22 0 0 1 44 0Z', 0.3)}${roata(-60, -16, 16)}${roata(64, -16, 16)}`),
  '🚜': ob('tractor', 65, 104, () => `${umbra(76, 5)}${fum(34, -96, 0.7)}<rect x="30" y="-90" width="7" height="34" rx="3" fill="#3b3440"/>
<path d="M-48 -54 V-96 Q-48 -102 -42 -102 H-2 Q4 -102 4 -96 V-54Z" fill="#5d9e4e"/>${geam(-40, -94, 34, 32, '#cfe4f2', 4)}<rect x="-54" y="-106" width="64" height="8" rx="4" fill="#4a8a3e"/>
<path d="M-60 -34 V-56 H66 Q76 -56 76 -46 V-30 Q76 -24 70 -24 H-50Z" fill="#5d9e4e"/><rect x="10" y="-52" width="56" height="5" rx="2" fill="#4a8a3e"/><path d="M20 -44 h40 M20 -38 h40" stroke="#4a8a3e" stroke-width="2.4"/><ellipse cx="74" cy="-48" rx="4" ry="5" fill="#fff4b8"/>
${roata(-30, -32, 32, '#f2c46d')}<g fill="#2a242e">${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<circle cx="${(-30 + Math.cos(a) * 31).toFixed(1)}" cy="${(-32 + Math.sin(a) * 31).toFixed(1)}" r="3"/>`; }).join('')}</g>${roata(52, -16, 16, '#f2c46d')}${lu(-40, -98, 18, 2, 0.35)}`),
  '🚲': ob('bicicletă', 55, 80, () => `${umbra(64, 4)}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="-38" cy="-26" r="24" stroke="#3b3440" stroke-width="5"/><circle cx="40" cy="-26" r="24" stroke="#3b3440" stroke-width="5"/>
<path d="M-38 -26 l12 0 M-38 -50 v48 M-62 -26 h48 M40 -50 v48 M16 -26 h48" stroke="#c9ccd6" stroke-width="1.2"/>
<path d="M-38 -26 L-14 -26 L-24 -58 M-14 -26 L26 -56 L-26 -56 M26 -56 L40 -26 M-38 -26 L-24 -58" stroke="#e07a6a" stroke-width="5"/><path d="M26 -56 L22 -70 h12" stroke="#3b3440" stroke-width="4"/></g>
<path d="M-34 -62 q8 -4 16 0 q-2 4 -16 2z" fill="#3b3440"/><circle cx="-14" cy="-26" r="5" fill="#5a5060"/><path d="M38 -72 h22 l-4 16 h-14z" fill="#c48a56"/><path d="M40 -68 h18 M41 -62 h16" stroke="#a36a3d" stroke-width="1.6"/>
<circle cx="44" cy="-76" r="3.4" fill="#f4a9bf"/><circle cx="52" cy="-78" r="3.4" fill="#f2c46d"/><circle cx="56" cy="-74" r="3" fill="#fff"/>`),
  '🛴': ob('trotinetă', 50, 80, () => `${umbra(48, 4)}<rect x="-40" y="-18" width="70" height="7" rx="3.5" fill="#5f86c9"/><path d="M28 -16 L40 -72" stroke="#c9ccd6" stroke-width="5" stroke-linecap="round"/><path d="M26 -74 h28" stroke="#3b3440" stroke-width="6" stroke-linecap="round"/>
<path d="M-44 -14 q-6 -10 2 -14" stroke="#c9ccd6" stroke-width="3" fill="none"/>${roata(-38, -9, 9)}${roata(38, -9, 9)}${lu(-24, -16, 14, 1.5, 0.5)}`),
  '🏍️': ob('motocicletă', 50, 74, () => `${umbra(60, 4)}${roata(-40, -22, 22)}${roata(42, -22, 22)}<path d="M-40 -22 L-20 -40 H18 L42 -22" stroke="#6f7584" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-28 -44 Q-30 -56 -12 -56 H6 Q22 -56 22 -42 L14 -34 H-20Z" fill="#e07a6a"/><path d="M-52 -50 Q-40 -58 -18 -54 L-16 -48 H-48Z" fill="#3b3440"/><path d="M18 -50 L30 -66 M24 -68 h14" stroke="#3b3440" stroke-width="4.5" stroke-linecap="round"/>
<path d="M28 -62 L42 -22" stroke="#9aa0ac" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="-56" r="5.5" fill="#f2c46d"/><circle cx="37" cy="-57" r="2" fill="#fff" opacity=".7"/><path d="M-10 -36 h20 v8 h-20z" fill="#6f7584"/><path d="M-30 -30 h-20" stroke="#9aa0ac" stroke-width="5" stroke-linecap="round"/>${lu(-16, -52, 8, 2, 0.45)}`),
};

// ---------------------------------------------------------------- în aer
const aer = {
  '🚀': ob('rachetă', 110, 146, () => `${umbra(44, 5)}<path d="M-30 -58 Q-54 -40 -52 0 L-30 -18Z" fill="#e07a6a"/><path d="M30 -58 Q54 -40 52 0 L30 -18Z" fill="#c95e50"/><path d="M-16 -36 H16 L10 -20 H-10Z" fill="#8a8594"/>
<path d="M0 -146 C28 -122 36 -86 30 -32 H-30 C-36 -86 -28 -122 0 -146Z" fill="#f6f1e6"/>${um('M0 -146 C28 -122 36 -86 30 -32 H12 C20 -80 16 -118 0 -146Z', 0.1)}
<path d="M0 -146 C14 -134 22 -120 26 -104 H-26 C-22 -120 -14 -134 0 -146Z" fill="#e07a6a"/><path d="M-27 -104 H27" stroke="#c95e50" stroke-width="3"/>
<circle cx="0" cy="-78" r="15" fill="#c9c2b5"/><circle cx="0" cy="-78" r="11" fill="#8aa6e0"/><path d="M-6 -82 a7 7 0 0 1 8 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M0 -58 l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="#f2c46d"/><path d="M-4 -40 h8 V0 h-8z" fill="#c95e50"/>${lu(-18, -96, 4, 16, 0.4, 8)}`),
  '🚁': ob('elicopter', 50, 78, () => `${umbra(40, 4)}<path d="M-30 -2 H38 M-20 -2 V-14 M24 -2 V-14" stroke="#6f7584" stroke-width="4" stroke-linecap="round"/><path d="M-26 -44 H-80 V-36 H-28Z" fill="#f2c46d"/><path d="M-82 -56 L-76 -36 L-86 -36Z" fill="#e0a43a"/><circle cx="-82" cy="-42" r="9" fill="#cfd6e0" opacity=".6"/>
<path d="M-38 -38 Q-38 -66 4 -66 Q40 -66 42 -36 Q42 -14 10 -14 H-24 Q-38 -14 -38 -38Z" fill="#f2c46d"/>${um('M-36 -26 Q-30 -14 -24 -14 H10 Q42 -14 42 -36 Q30 -24 -36 -26Z', 0.14)}<path d="M8 -62 Q34 -60 38 -38 H8Z" fill="#cfe4f2"/><path d="M16 -42 l12 -14" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
<rect x="-4" y="-74" width="8" height="10" fill="#6f7584"/><rect x="-70" y="-78" width="140" height="5" rx="2.5" fill="#6f7584"/><circle cx="0" cy="-76" r="5" fill="#3b3440"/>${lu(-22, -52, 10, 4, 0.4, -20)}`),
  '✈️': ob('avion', 45, 66, () => `${umbra(70, 4)}<path d="M-6 -14 V-2 M50 -16 V-2" stroke="#6f7584" stroke-width="3"/><circle cx="-6" cy="-3" r="4" fill="#3b3440"/><circle cx="50" cy="-3" r="4" fill="#3b3440"/>
<path d="M-70 -42 L-82 -66 H-66 L-44 -42Z" fill="#e07a6a"/><path d="M-76 -36 Q-80 -46 -64 -46 H56 Q86 -46 90 -30 Q86 -14 56 -14 H-60 Q-74 -18 -76 -36Z" fill="#f6f2ea"/><path d="M-74 -32 H86 Q84 -26 80 -24 H-70Z" fill="#8aa6e0"/>
${[-40, -26, -12, 2, 16, 30].map((x) => `<circle cx="${x}" cy="-36" r="3" fill="#5f86c9"/>`).join('')}<path d="M62 -42 Q78 -42 84 -34 H62Z" fill="#5f86c9"/><path d="M-14 -24 L-34 -2 H-18 L16 -24Z" fill="#c9ccd6"/>${lu(-30, -43, 30, 1.6, 0.6)}`),
  '🛸': ob('farfurie zburătoare', 45, 66, () => `${umbra(36, 4)}<g class="il-pluteste"><path d="M-24 -26 L-34 -12 M24 -26 L34 -12" stroke="#9aa0ac" stroke-width="3" stroke-linecap="round"/>
<path d="M-26 -42 Q-24 -66 0 -66 Q24 -66 26 -42Z" fill="#cfe9e4" opacity=".9"/><path d="M-12 -58 q6 -4 12 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="0" cy="-34" rx="54" ry="14" fill="#b28fd1"/><ellipse cx="0" cy="-38" rx="54" ry="10" fill="#c9aee3"/>${um('M-50 -30 Q0 -14 50 -30 Q50 -22 0 -20 Q-50 -22 -50 -30Z', 0.15)}
${[-38, -19, 0, 19, 38].map((x, i) => `<circle class="il-clipeste" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${-30 + Math.abs(x) * 0.08}" r="4" fill="${['#f2c46d', '#7fb38f', '#f4a9bf', '#8aa6e0', '#f2c46d'][i]}"/>`).join('')}</g>`),
  '🎈': ob('balon cu aer cald', 110, 150, () => `<g class="il-pluteste"><path d="M-28 -46 L-14 -18 M28 -46 L14 -18 M-8 -42 L-6 -18 M8 -42 L6 -18" stroke="#7c4e2b" stroke-width="1.8"/>
<path d="M0 -150 C44 -150 62 -118 56 -92 C50 -68 30 -54 22 -42 H-22 C-30 -54 -50 -68 -56 -92 C-62 -118 -44 -150 0 -150Z" fill="#e07a6a"/>
<path d="M0 -150 C-20 -150 -30 -118 -28 -92 C-26 -68 -16 -54 -12 -42 H12 C16 -54 26 -68 28 -92 C30 -118 20 -150 0 -150Z" fill="#f2c46d"/><path d="M0 -150 C-6 -150 -8 -118 -8 -92 C-8 -68 -4 -54 -3 -42 H3 C4 -54 8 -68 8 -92 C8 -118 6 -150 0 -150Z" fill="#fff4e6"/>
<path d="M-57 -96 Q0 -84 57 -96 L54 -86 Q0 -74 -54 -86Z" fill="#8aa6e0"/>${um('M22 -146 C50 -138 62 -114 56 -92 C50 -68 30 -54 22 -42 H14 C30 -70 40 -110 22 -146Z', 0.12)}<rect x="-22" y="-46" width="44" height="6" rx="3" fill="#a36a3d"/>
<path d="M-18 -18 H18 L14 0 H-14Z" fill="#c48a56"/><path d="M-16 -12 H16 M-15 -6 H15 M-6 -18 V0 M6 -18 V0" stroke="#a36a3d" stroke-width="1.6"/><rect x="-20" y="-21" width="40" height="5" rx="2.5" fill="#a36a3d"/>${lu(-30, -120, 8, 14, 0.35, 25)}</g>`),
  '⛺': ob('cort', 60, 86, () => `${umbra(70, 5)}<path d="M0 -86 V-96" stroke="#7c4e2b" stroke-width="3"/><path d="M0 -96 l14 4 l-14 4z" fill="#f2c46d"/>
<path d="M0 -86 L-66 -2 H66Z" fill="#e0895a"/>${um('M0 -86 L66 -2 H30Z', 0.15)}<path d="M0 -86 L-24 -2 H24Z" fill="#ffd98a"/><circle cx="0" cy="-20" r="26" fill="#fff3c4" opacity=".35" class="il-licar"/>
<path d="M0 -86 L-24 -2 H-36 Q-20 -40 0 -86Z" fill="#f0a36b"/><path d="M0 -86 L24 -2 H40 Q14 -36 0 -86Z" fill="#c96f44"/><path d="M-66 -2 l-10 2 M66 -2 l10 2" stroke="#7c4e2b" stroke-width="3" stroke-linecap="round"/>
<path d="M-50 -22 L-10 -78" stroke="#fff" stroke-width="2" opacity=".25"/>`),
};

export default { ...fructe, ...paine, ...vase, ...peApa, ...trenuri, ...sosea, ...aer };

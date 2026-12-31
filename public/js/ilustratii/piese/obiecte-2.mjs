// 🧸 Obiecte din casă, jucării și unelte (al doilea set) pentru ilustrațiile poveștilor.
// Fiecare piesă e desenată într-un spațiu de lucru comod (de obicei 100 de unități înălțime, baza în 0,0)
// și apoi micșorată la înălțimea ei firească (h). Stilul: forme plate, rotunde, umbră și lumină blânde.
import { gura, obraji, uid, alege } from '../baza.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

/** Deschide (t > 0, spre alb) sau închide (t < 0, spre maro închis) o culoare #rrggbb. */
function nuanta(hex, t) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const tinta = t > 0 ? [255, 255, 255] : [42, 26, 16];
  const a = Math.abs(t);
  return '#' + c.map((v, i) => Math.round(v + (tinta[i] - v) * a).toString(16).padStart(2, '0')).join('');
}
const um = (rx, ry = rx * 0.16, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${r1(ry)}" fill="#000" opacity=".2"/>`;
const lum = (cx, cy, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const umb = (d, op = 0.16) => `<path d="${d}" fill="#000" opacity="${op}"/>`;

/** O piesă-obiect: desenul e făcut la înălțimea hd și micșorat la h. */
const P = (nume, loc, h, hd, fn) => ({
  nume, tip: 'obiect', loc, h,
  desen: (o) => `<g transform="scale(${+(h / hd).toFixed(3)})">${fn(o || {})}</g>`,
});

/** O roată dințată (contur), centrată în cx, cy. */
function roataDintata(cx, cy, R, r, n) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n;
    const d = Math.PI / n;
    for (const [u, rr] of [[-d * 0.95, r], [-d * 0.5, R], [d * 0.5, R], [d * 0.95, r]]) p.push(`${r1(cx + Math.cos(a + u) * rr)},${r1(cy + Math.sin(a + u) * rr)}`);
  }
  return `M${p.join(' L')}Z`;
}

/** O floricică pictată (petale în jurul unui mijloc galben). */
const floare = (x, y, r, c) => [0, 72, 144, 216, 288].map((g) => `<circle cx="${r1(x + Math.cos((g - 90) * Math.PI / 180) * r)}" cy="${r1(y + Math.sin((g - 90) * Math.PI / 180) * r)}" r="${r1(r * 0.75)}" fill="${c}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r1(r * 0.6)}" fill="#f2c46d"/>`;

/** Căluțul de carusel (din profil, spre dreapta), centrat pe burtă. */
const calut = (x, y, s, corp, sa) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -2 q-8 2 -10 10" stroke="#c98a3c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M-8 4 l-6 8 M-4 5 l-3 9 M7 4 l6 4 l-1 5 M10 2 l7 2 l0 5" stroke="${corp}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="0" cy="0" rx="13" ry="7.5" fill="${corp}"/><path d="M7 -3 L13 -15 q3 -5 8 -2 l3 3 q1 3 -2 3.5 l-6 0.5 L15 2 Z" fill="${corp}"/>
<path d="M9 -5 L14 -16 q-4 1 -7 9 Z" fill="#c98a3c"/><path d="M-6 -7 q6 -3 12 0 v5 q-6 2 -12 0 Z" fill="${sa}"/><circle cx="19" cy="-12" r="1.3" fill="#2a1a10"/>
<ellipse cx="-2" cy="3" rx="9" ry="3" fill="#000" opacity=".08"/></g>`;

const piese = {
  // ------------------------------------------------------------------ jucării
  '🤖': P('robot de jucărie', 'jos', 45, 104, (o) => {
    const st = o.ochi || 'deschisi';
    const ox = 10, oy = -77;
    let och;
    if (st === 'inchisi') och = `<path d="M${-ox - 5} ${oy} q5 4 10 0 M${ox - 5} ${oy} q5 4 10 0" stroke="#3a4a5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    else {
      const ochiu = (x) => `<circle cx="${x}" cy="${oy}" r="7.5" fill="#fff"/><circle cx="${x}" cy="${oy}" r="5.2" fill="#5fb7e6"/><circle cx="${x + 1.8}" cy="${oy - 2}" r="1.7" fill="#fff"/>`;
      och = st === 'grei'
        ? `${ochiu(-ox)}${ochiu(ox)}<path d="M-18 -79 h16 M2 -79 h16 M-18 -84 h16 M2 -84 h16" stroke="#d8e0e8" stroke-width="5"/><path d="M-17 -77 h14 M3 -77 h14" stroke="#3a4a5a" stroke-width="1.6"/>`
        : `<g class="il-clipire">${ochiu(-ox)}${ochiu(ox)}</g>`;
    }
    return `${um(30)}<g class="il-respira">
<rect x="-17" y="-24" width="10" height="20" rx="4" fill="#8a9bb0"/><rect x="7" y="-24" width="10" height="20" rx="4" fill="#8a9bb0"/>
<ellipse cx="-12" cy="-4" rx="10" ry="5" fill="#e07a6a"/><ellipse cx="12" cy="-4" rx="10" ry="5" fill="#e07a6a"/>
<path d="M-25 -50 q-15 4 -14 20" stroke="#8a9bb0" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-39" cy="-28" r="5.5" fill="#e07a6a"/>
<path d="M25 -50 q14 -4 16 -18" stroke="#8a9bb0" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="41" cy="-70" r="5.5" fill="#e07a6a"/>
<rect x="-27" y="-57" width="54" height="37" rx="13" fill="#c9d3de"/>${umb('M10 -57 h4 a13 13 0 0 1 13 13 v11 a13 13 0 0 1 -13 13 h-4 z', 0.12)}
<rect x="-15" y="-50" width="30" height="20" rx="6" fill="#6fa8a0"/><circle cx="-7" cy="-40" r="3.2" fill="#f2c46d"/><circle cx="1" cy="-40" r="3.2" fill="#e07a6a"/><circle cx="9" cy="-40" r="2.4" fill="#fff" opacity=".8"/>
<rect x="-6" y="-61" width="12" height="6" fill="#8a9bb0"/>
<line x1="0" y1="-92" x2="0" y2="-99" stroke="#8a9bb0" stroke-width="2.6"/><circle class="il-clipeste" cx="0" cy="-99" r="4.6" fill="#f2c46d"/>
<circle cx="-27" cy="-76" r="5" fill="#e07a6a"/><circle cx="27" cy="-76" r="5" fill="#e07a6a"/>
<rect x="-25" y="-93" width="50" height="35" rx="15" fill="#d8e0e8"/>${umb('M12 -93 a15 15 0 0 1 13 15 v5 a15 15 0 0 1 -15 15 h-2 q12 -16 4 -35 z', 0.1)}
${lum(-14, -87, 6, 3, 0.6)}${och}${obraji(17, -67, 3.5)}${gura(-68, { fata: o.fata || 'zambet', l: 5, culoare: '#3a4a5a' })}</g>`;
  }),

  '🎠': P('carusel', 'jos', 60, 102, () => {
    const felii = [];
    for (let i = 0; i < 6; i++) {
      const x0 = -48 + i * 16;
      felii.push(`<path d="M0 -98 L${x0} -70 L${x0 + 16} -70 Z" fill="${i % 2 ? '#fff4e0' : '#e07a6a'}"/>`);
    }
    const volane = Array.from({ length: 6 }, (_, i) => `<path d="M${-48 + i * 16} -70 q8 9 16 0 Z" fill="${i % 2 ? '#fff4e0' : '#e07a6a'}"/>`).join('');
    const c = uid('cal');
    return `<defs>${calut(0, 0, 1, '#fff7ec', 'currentColor').replace('<g transform="translate(0 0) scale(1)">', `<g id="${c}">`)}</defs>${um(46)}<ellipse cx="0" cy="-10" rx="46" ry="9" fill="#a36a3d"/><rect x="-46" y="-14" width="92" height="8" fill="#a36a3d"/><ellipse cx="0" cy="-14" rx="46" ry="9" fill="#c48a56"/>
<path d="M-46 -10 a46 9 0 0 0 92 0" stroke="#f2c46d" stroke-width="1.6" fill="none" stroke-dasharray="3 4"/>
<rect x="-4" y="-72" width="8" height="58" fill="#f2c46d"/><rect x="-1" y="-72" width="2" height="58" fill="#fff" opacity=".4"/>
<line x1="-30" y1="-66" x2="-30" y2="-14" stroke="#e8b84a" stroke-width="2"/><line x1="30" y1="-66" x2="30" y2="-14" stroke="#e8b84a" stroke-width="2"/>
<use href="#${c}" transform="translate(-30 -36) scale(.75)" color="#8aa6e0"/><use href="#${c}" transform="translate(30 -40) scale(.75)" color="#7fb38f"/><ellipse cx="0" cy="-38" rx="44" ry="6" fill="#fff" opacity=".12"/>
<line x1="0" y1="-66" x2="0" y2="-12" stroke="#e8b84a" stroke-width="2.4"/><use href="#${c}" transform="translate(0 -32)" color="#e07a6a"/>
${felii.join('')}${umb('M0 -98 L48 -70 L16 -70 Z', 0.12)}${volane}<circle cx="0" cy="-99" r="4" fill="#f2c46d"/>${lum(-14, -86, 6, 2.5, 0.35, -30)}`;
  }),

  '🎡': P('roata hamsterului', 'jos', 40, 100, () => {
    const trepte = Array.from({ length: 18 }, (_, i) => {
      const a = (i * 20 * Math.PI) / 180;
      return `<line x1="${r1(Math.cos(a) * 37)}" y1="${r1(-52 + Math.sin(a) * 37)}" x2="${r1(Math.cos(a) * 43)}" y2="${r1(-52 + Math.sin(a) * 43)}"/>`;
    }).join('');
    const spite = Array.from({ length: 6 }, (_, i) => {
      const a = (i * 60 * Math.PI) / 180;
      return `<line x1="0" y1="-52" x2="${r1(Math.cos(a) * 40)}" y2="${r1(-52 + Math.sin(a) * 40)}"/>`;
    }).join('');
    return `${um(36)}<rect x="-36" y="-7" width="72" height="7" rx="3.5" fill="#e07a6a"/>
<path d="M-30 -6 L0 -52 L30 -6" stroke="#f0a36b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g stroke="#8aa6e0" stroke-width="2.4" stroke-linecap="round">${spite}</g>
<circle cx="0" cy="-52" r="44" fill="none" stroke="#6f8fd0" stroke-width="4.5"/><circle cx="0" cy="-52" r="36" fill="none" stroke="#8aa6e0" stroke-width="3"/>
<g stroke="#b6c8ee" stroke-width="2.2" stroke-linecap="round">${trepte}</g>
<path d="M30 -84 a44 44 0 0 1 10 46" stroke="#000" stroke-width="4.5" fill="none" opacity=".15"/>
<path d="M-38 -70 a44 44 0 0 1 20 -22" stroke="#fff" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>
<circle cx="0" cy="-52" r="6" fill="#f2c46d"/><circle cx="-1.5" cy="-53.5" r="2" fill="#fff" opacity=".6"/>`;
  }),

  '🪀': P('titirez', 'jos', 22, 100, () => {
    const w = (y) => 4 + (36 * (y + 6)) / -56;
    const banda = (y1, y2, c) => `<path d="M${r1(-w(y1))} ${y1} L${r1(w(y1))} ${y1} L${r1(w(y2))} ${y2} L${r1(-w(y2))} ${y2} Z" fill="${c}"/>`;
    return `${um(16, 3)}<path d="M-8 -3 q-30 -2 -40 -16 M8 -3 q30 -2 40 -16" stroke="#8a7a6a" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>
<g transform="rotate(8 0 0)"><rect x="-4" y="-99" width="8" height="20" rx="3" fill="#a36a3d"/>
<path d="M-40 -62 Q-40 -82 0 -83 Q40 -82 40 -62 L4 -6 Q0 1 -4 -6 Z" fill="#c48a56"/>
${banda(-62, -50, '#e07a6a')}${banda(-50, -40, '#f2c46d')}${banda(-40, -30, '#7fb38f')}${banda(-30, -21, '#8aa6e0')}
<path d="M-40 -62 Q0 -56 40 -62" stroke="#fff4d6" stroke-width="2.5" fill="none" opacity=".8"/>
${umb('M8 -82 Q40 -82 40 -62 L4 -6 Q0 1 -1 -4 L14 -62 Q16 -76 8 -82 Z', 0.15)}${lum(-18, -72, 9, 3.5, 0.45, -8)}</g>`;
  }),

  '⚽': P('minge de fotbal', 'jos', 22, 100, () => {
    const c = uid('min');
    const pent = (x, y, r, rot = 0) => {
      const p = [];
      for (let i = 0; i < 5; i++) {
        const a = ((rot - 90 + i * 72) * Math.PI) / 180;
        p.push(`${r1(x + Math.cos(a) * r)},${r1(y + Math.sin(a) * r)}`);
      }
      return `<polygon points="${p.join(' ')}" fill="#3a4152" stroke="#3a4152" stroke-width="3" stroke-linejoin="round"/>`;
    };
    return `${um(38, 6)}<defs><clipPath id="${c}"><circle cx="0" cy="-50" r="48"/></clipPath></defs>
<circle cx="0" cy="-50" r="48" fill="#fbf8f0"/><g clip-path="url(#${c})">
<g stroke="#b8b2a6" stroke-width="2" fill="none"><path d="M0 -64 L0 -94 M13 -46 L42 -36 M-13 -46 L-42 -36 M8 -38 L22 -12 M-8 -38 L-22 -12"/></g>
${pent(0, -52, 14)}${pent(0, -104, 16, 36)}${pent(48, -66, 16, 36)}${pent(-48, -66, 16, 36)}${pent(30, -6, 16, 36)}${pent(-30, -6, 16, 36)}
<path d="M18 -94 a48 48 0 0 1 0 88 a52 52 0 0 0 0 -88 Z" fill="#000" opacity=".12"/></g>
${lum(-20, -74, 10, 6, 0.6, -35)}`;
  }),

  '🏀': P('minge de baschet', 'jos', 24, 100, () => `${um(38, 6)}<circle cx="0" cy="-50" r="48" fill="#ea8a3e"/>
<path d="M-48 -50 H48 M0 -98 V-2 M-32 -86 Q-14 -50 -32 -14 M32 -86 Q14 -50 32 -14" stroke="#7a3d1c" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M20 -94 a48 48 0 0 1 0 88 a40 48 0 0 0 0 -88 Z" fill="#000" opacity=".14"/>${lum(-22, -76, 10, 6, 0.4, -35)}`),

  '🧩': P('piesă de puzzle', 'mana', 14, 84, () => {
    const d = 'M-36 -80 H-12 c-4 -8 0 -16 8 -16 c8 0 12 8 8 16 H28 V-56 c8 -4 16 0 16 8 c0 8 -8 12 -16 8 V-16 H4 c4 -8 0 -16 -8 -16 c-8 0 -12 8 -8 16 H-36 Z';
    return `<g transform="translate(-4 14) rotate(-8 4 -50)"><path d="${d}" fill="#7fb38f"/>${umb('M28 -56 c8 -4 16 0 16 8 c0 8 -8 12 -16 8 V-16 H4 c1 -2 1 -4 1 -6 H18 V-56 Z', 0.15)}
<path d="M-30 -74 H-14" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M-30 -74 V-30" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>${lum(-2, -88, 3, 2, 0.5)}</g>`;
  }),

  '🎲': P('zar', 'mana', 14, 84, () => {
    const st = (c) => `fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"`;
    const pc = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8ee"/>`;
    return `${um(36, 4)}<path d="M-36 -62 L-20 -78 L36 -78 L20 -62 Z" ${st('#f09a8a')}/><path d="M20 -62 L36 -78 L36 -22 L20 -6 Z" ${st('#c55d4f')}/>
<rect x="-36" y="-62" width="56" height="56" ${st('#e07a6a')}/>
${pc(-22, -48)}${pc(-8, -34)}${pc(6, -20)}<ellipse cx="0" cy="-70" rx="5" ry="2.6" fill="#fff8ee"/>
<ellipse cx="25" cy="-56" rx="2.4" ry="4" fill="#fff8ee" transform="skewY(-40)" transform-origin="25 -56"/><ellipse cx="31" cy="-24" rx="2.4" ry="4" fill="#fff8ee" transform="skewY(-40)" transform-origin="31 -24"/>
${lum(-28, -56, 4, 2.5, 0.5)}`;
  }),

  '🪃': P('bumerang', 'mana', 18, 74, () => `<path d="M-48 -14 Q-32 -66 4 -72 Q22 -74 46 -58 Q50 -52 44 -48 Q18 -60 4 -54 Q-22 -46 -36 -8 Q-44 -2 -48 -14 Z" fill="#f0a36b"/>
${umb('M-36 -8 Q-22 -46 4 -54 Q18 -60 44 -48 Q42 -46 38 -46 Q16 -54 4 -48 Q-18 -40 -32 -6 Z', 0.18)}
<g fill="#8aa6e0"><circle cx="-38" cy="-22" r="2.8"/><circle cx="-30" cy="-38" r="2.8"/><circle cx="-18" cy="-52" r="2.8"/><circle cx="18" cy="-63" r="2.8"/><circle cx="32" cy="-60" r="2.8"/></g>
<g fill="#fff4e0"><circle cx="-34" cy="-30" r="1.8"/><circle cx="-24" cy="-46" r="1.8"/><circle cx="-6" cy="-59" r="1.8"/><circle cx="8" cy="-63" r="1.8"/><circle cx="26" cy="-63" r="1.8"/></g>
<path d="M-40 -24 Q-28 -58 2 -66" stroke="#fff" stroke-width="2.5" fill="none" opacity=".4" stroke-linecap="round"/>`),

  '🛝': P('tobogan', 'jos', 80, 104, () => `${um(52, 6)}
<line x1="-46" y1="0" x2="-34" y2="-84" stroke="#d0574a" stroke-width="5" stroke-linecap="round"/><line x1="-30" y1="0" x2="-18" y2="-84" stroke="#e07a6a" stroke-width="5" stroke-linecap="round"/>
<g stroke="#8aa6e0" stroke-width="4" stroke-linecap="round"><path d="M-43 -16 H-28 M-41 -32 H-26 M-38 -48 H-23 M-36 -64 H-21"/></g>
<line x1="-14" y1="0" x2="-14" y2="-76" stroke="#6fa8a0" stroke-width="5" stroke-linecap="round"/>
<rect x="-38" y="-82" width="28" height="6" rx="2" fill="#6fa8a0"/><path d="M-36 -84 V-100 H-14 V-84" stroke="#e07a6a" stroke-width="3.5" fill="none" stroke-linejoin="round"/>
<path d="M-12 -82 C12 -82 16 -12 52 -10 L52 -2 C8 -2 2 -70 -12 -70 Z" fill="#f2c46d"/>
<path d="M-12 -82 C12 -82 16 -12 52 -10" stroke="#e0a040" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-6 -74 C8 -70 12 -26 40 -12" stroke="#fff" stroke-width="2.5" fill="none" opacity=".55" stroke-linecap="round"/>
<line x1="30" y1="-6" x2="30" y2="0" stroke="#6fa8a0" stroke-width="4"/>`),

  '🛷': P('sanie', 'jos', 28, 44, () => `${um(46, 4)}
<path d="M-44 -4 H34 q14 0 14 -14 q0 -10 -10 -10" stroke="#b5584a" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-36 -4 V-22 M-6 -4 V-22 M24 -4 V-22" stroke="#7c4e2b" stroke-width="4" stroke-linecap="round"/>
<rect x="-44" y="-30" width="82" height="9" rx="3" fill="#c48a56"/><path d="M-44 -26 H38" stroke="#a36a3d" stroke-width="1.5"/>
<rect x="-44" y="-30" width="82" height="3" rx="1.5" fill="#fff" opacity=".3"/>
<path d="M42 -26 q14 10 8 22 q-4 6 -12 4" stroke="#e9d7a8" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M-44 -4 q-4 0 -4 -4" stroke="#b5584a" stroke-width="4" fill="none" stroke-linecap="round"/>`),


  // ------------------------------------------------------------------ de purtat și de școală
  '🎒': P('ghiozdan', 'jos', 35, 100, (o) => {
    const c = alege(['#e07a6a', '#8aa6e0', '#7fb38f', '#f0a36b', '#b28fd1'], o.v);
    const d = nuanta(c, -0.22);
    return `${um(38)}<path d="M-12 -90 q12 -16 24 0" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-36 -6 q0 6 6 6 h60 q6 0 6 -6 v-62 q0 -26 -36 -26 q-36 0 -36 26 z" fill="${c}"/>
${umb('M18 -92 q18 6 18 24 v62 q0 6 -6 6 h-12 q10 -40 0 -92 z', 0.14)}
<path d="M-36 -64 q0 -28 36 -28 q36 0 36 28 v4 q-36 12 -72 0 z" fill="${d}"/>
<rect x="-16" y="-66" width="6" height="20" rx="2" fill="${nuanta(c, -0.4)}"/><rect x="10" y="-66" width="6" height="20" rx="2" fill="${nuanta(c, -0.4)}"/>
<rect x="-17.5" y="-50" width="9" height="7" rx="1.5" fill="#f2c46d"/><rect x="8.5" y="-50" width="9" height="7" rx="1.5" fill="#f2c46d"/>
<rect x="-24" y="-36" width="48" height="28" rx="9" fill="${nuanta(c, 0.25)}"/><path d="M-20 -28 H20" stroke="${d}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
<circle cx="14" cy="-18" r="4" fill="#f2c46d"/>${lum(-24, -70, 5, 10, 0.3, 20)}`;
  }),

  '👒': P('pălărie de paie', 'mana', 18, 54, () => `${um(52, 5)}<ellipse cx="0" cy="-14" rx="54" ry="13" fill="#e2bd5f"/><ellipse cx="0" cy="-16" rx="46" ry="9" fill="#ecca70"/>
<path d="M-28 -18 Q-29 -52 0 -52 Q29 -52 28 -18 Z" fill="#efd07c"/>${umb('M10 -51 Q28 -48 28 -18 h-14 q4 -18 -4 -33 z', 0.12)}
<path d="M-28 -24 Q0 -18 28 -24 L28 -17 Q0 -11 -28 -17 Z" fill="#e07a6a"/>
<path d="M22 -20 q14 -8 16 2 q-8 4 -16 -2 M22 -20 q8 10 16 14 q2 -8 -16 -14" fill="#d0574a"/><circle cx="22" cy="-20" r="3" fill="#e07a6a"/>
<path d="M-20 -32 q20 -6 40 0 M-40 -12 q40 8 80 0" stroke="#c9a24a" stroke-width="1.2" fill="none" opacity=".6"/>${lum(-12, -42, 8, 4, 0.4, -15)}`),

  '👢': P('cizme de cauciuc', 'jos', 30, 86, () => {
    const cizma = (x, c, d) => `<g transform="translate(${x} 0)"><path d="M-14 -78 H10 V-26 Q30 -26 34 -12 Q36 0 26 0 H-14 Z" fill="${c}"/>
<path d="M-14 -5 H34 Q34 0 28 0 H-14 Z" fill="${d}"/><rect x="-16" y="-84" width="28" height="9" rx="3.5" fill="${d}"/>
<g fill="#fff" opacity=".9"><circle cx="-6" cy="-64" r="3"/><circle cx="4" cy="-52" r="3"/><circle cx="-8" cy="-40" r="3"/><circle cx="3" cy="-30" r="3"/><circle cx="-6" cy="-16" r="3"/><circle cx="16" cy="-14" r="3"/><circle cx="5" cy="-66" r="2.4"/></g>
${umb('M2 -75 H10 V-26 Q30 -26 34 -12 Q35 -6 33 -5 H6 Q10 -40 2 -75 Z', 0.15)}<rect x="-11" y="-72" width="4" height="48" rx="2" fill="#fff" opacity=".3"/></g>`;
    return `${um(44, 5)}${cizma(-14, '#c55d4f', '#9e4639')}${cizma(12, '#e07a6a', '#b5584a')}`;
  }),

  '🩰': P('poante de balet', 'jos', 16, 54, () => {
    const pantof = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M-30 -6 Q-32 -20 -16 -22 Q0 -18 12 -17 Q32 -16 33 -6 Q31 0 20 0 H-24 Q-30 0 -30 -6 Z" fill="${c}"/>
<ellipse cx="-10" cy="-19" rx="14" ry="3.6" fill="${nuanta(c, -0.25)}"/><path d="M-24 -3 H24" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>${lum(18, -12, 6, 2.5, 0.45)}</g>`;
    return `${um(44, 4)}<path d="M-14 -38 q-16 -16 -8 -14 q4 2 2 12 M-8 -40 q6 -14 16 -8 q-4 6 -14 6" stroke="#f0b3c0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${pantof(-6, -12, '#eba6b4')}
<path d="M-6 -20 q-10 -24 -26 -22 q-8 2 -4 10 M-2 -20 q14 -26 32 -18 q4 6 -6 10" stroke="#f6c4cf" stroke-width="2.4" fill="none" stroke-linecap="round"/>
${pantof(8, 0, '#f6bcc8')}`;
  }),

  '👓': P('ochelari', 'mana', 10, 46, () => `<path d="M-40 -26 L-50 -34 M40 -26 L50 -34" stroke="#8a3b22" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="-22" cy="-22" r="17" fill="#dff1ff" opacity=".5"/><circle cx="22" cy="-22" r="17" fill="#dff1ff" opacity=".5"/>
<circle cx="-22" cy="-22" r="17" fill="none" stroke="#8a3b22" stroke-width="4.5"/><circle cx="22" cy="-22" r="17" fill="none" stroke="#8a3b22" stroke-width="4.5"/>
<path d="M-6 -26 q6 -7 12 0" stroke="#8a3b22" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-30 -30 q4 -5 10 -5 M14 -30 q4 -5 10 -5" stroke="#fff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>`),

  '⛸️': P('patină', 'jos', 26, 90, () => `${um(42, 4)}
<path d="M-30 -4 H36 q8 0 8 -8" stroke="#a9b8c6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30 -4 H36" stroke="#fff" stroke-width="1.2" opacity=".6"/>
<path d="M-22 -4 V-16 M22 -4 V-16" stroke="#8a9bb0" stroke-width="5" stroke-linecap="round"/>
<path d="M-26 -86 H4 Q6 -62 8 -46 Q32 -44 40 -28 Q42 -16 30 -16 H-28 Q-30 -40 -26 -86 Z" fill="#8aa6e0"/>
<path d="M-30 -20 H32 Q40 -18 40 -26 Q40 -16 30 -14 H-28 Z" fill="#5b6f9e"/><rect x="-28" y="-92" width="34" height="9" rx="4" fill="#e07a6a"/>
${umb('M-4 -84 H4 Q6 -62 8 -46 Q32 -44 40 -28 Q41 -20 36 -18 H-6 Q2 -50 -4 -84 Z', 0.12)}
<path d="M-2 -76 l10 5 M-2 -66 l10 5 M-2 -56 l11 5 M-2 -76 l10 -2 M-2 -66 l10 -2 M-2 -56 l10 -2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
<rect x="-22" y="-80" width="5" height="54" rx="2.5" fill="#fff" opacity=".3"/>`),

  '🎫': P('bilet de tren', 'mana', 12, 54, () => `<g transform="rotate(-8 0 -26)"><path d="M-48 -48 H48 V-34 A8 8 0 0 0 48 -18 V-4 H-48 V-18 A8 8 0 0 0 -48 -34 Z" fill="#f2c46d"/>
${umb('M-48 -14 H48 V-4 H-48 Z', 0.12)}<path d="M24 -46 V-6" stroke="#c9962e" stroke-width="2" stroke-dasharray="2.5 3"/>
<rect x="-40" y="-42" width="58" height="32" rx="4" fill="none" stroke="#e07a6a" stroke-width="1.8"/>
<g fill="#b5584a"><rect x="-30" y="-32" width="26" height="12" rx="2"/><rect x="-6" y="-38" width="12" height="18" rx="2"/><rect x="-26" y="-38" width="5" height="7"/></g>
<g fill="#5b3a23"><circle cx="-24" cy="-18" r="3.5"/><circle cx="-12" cy="-18" r="3.5"/><circle cx="2" cy="-18" r="3.5"/></g>
<path d="M-32 -42 q-4 -4 2 -6" stroke="#fff" stroke-width="2.5" fill="none" opacity=".7" stroke-linecap="round"/>
<circle cx="36" cy="-26" r="5" fill="#e07a6a"/><path d="M-44 -46 H20" stroke="#fff" stroke-width="2" opacity=".5"/></g>`),

  '🛌': P('sac de dormit', 'jos', 32, 34, () => `${um(52, 4)}
<ellipse cx="-38" cy="-14" rx="14" ry="10" fill="#fbf6ee"/><ellipse cx="-40" cy="-17" rx="8" ry="4" fill="#fff" opacity=".7"/>
<path d="M-28 -28 Q-34 -28 -34 -15 Q-34 -2 -24 -2 H44 Q52 -2 52 -14 Q52 -26 42 -28 Z" fill="#6fa8a0"/>
<path d="M-2 -28 V-2 M14 -28 V-2 M30 -28 V-2" stroke="#4f8a82" stroke-width="2"/>
<path d="M-28 -28 Q-36 -14 -24 -2 L-14 -2 Q-22 -14 -16 -28 Z" fill="#f2c46d"/>
<path d="M-16 -28 H44" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2.5" opacity=".8"/>
${umb('M-24 -2 H44 Q52 -2 52 -14 L52 -10 Q50 -6 44 -8 H-20 Z', 0.15)}`),

  // ------------------------------------------------------------------ cercetare și călătorie
  '🔭': P('telescop', 'jos', 70, 100, () => `${um(32)}
<path d="M0 -48 L-28 0 M0 -48 L28 0" stroke="#7c4e2b" stroke-width="4.5" stroke-linecap="round"/><path d="M0 -48 L6 -2" stroke="#5b3a23" stroke-width="4" stroke-linecap="round"/>
<g transform="rotate(-28 0 -54)">
<rect x="-46" y="-60" width="12" height="11" rx="2" fill="#c9a24a"/>
<rect x="-36" y="-63" width="58" height="17" rx="5" fill="#3e5a9a"/><rect x="18" y="-67" width="26" height="25" rx="4" fill="#2f4a85"/>
<rect x="4" y="-63.5" width="4" height="18" fill="#e8b84a"/><rect x="16" y="-67.5" width="4" height="26" fill="#e8b84a"/>
<ellipse cx="44" cy="-54.5" rx="3.5" ry="11" fill="#bfe3ff"/><ellipse cx="44" cy="-58" rx="1.5" ry="4" fill="#fff" opacity=".8"/>
<rect x="-34" y="-61" width="52" height="3.5" rx="2" fill="#fff" opacity=".3"/><rect x="-36" y="-50" width="58" height="4" rx="2" fill="#000" opacity=".15"/></g>
<circle cx="0" cy="-50" r="5.5" fill="#5b3a23"/><circle cx="-1.5" cy="-51.5" r="1.8" fill="#c48a56"/>`),

  '🔍': P('lupă', 'mana', 30, 100, (o) => {
    const m = o.coada || '#8a3b22';
    return `<line x1="12" y1="-38" x2="36" y2="-6" stroke="${m}" stroke-width="13" stroke-linecap="round"/><line x1="14" y1="-32" x2="32" y2="-8" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
<line x1="9" y1="-42" x2="15" y2="-34" stroke="#c9a24a" stroke-width="15"/>
<circle cx="-12" cy="-64" r="30" fill="#d4ecfb" opacity=".6"/><circle cx="-12" cy="-64" r="30" fill="none" stroke="#c9a24a" stroke-width="9"/>
<path d="M-12 -94 a30 30 0 0 1 29 37" stroke="#000" stroke-width="9" fill="none" opacity=".12"/>
<path d="M-30 -70 a19 19 0 0 1 14 -14" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>`;
  }),

  '🧭': P('busolă', 'mana', 20, 100, () => {
    const lin = [0, 90, 180, 270].map((g) => `<rect x="-1.5" y="-86" width="3" height="9" rx="1.5" fill="#7c4e2b" transform="rotate(${g} 0 -48)"/>`).join('');
    const pct = [45, 135, 225, 315].map((g) => `<circle cx="0" cy="-82" r="1.8" fill="#c9a24a" transform="rotate(${g} 0 -48)"/>`).join('');
    return `<circle cx="0" cy="-95" r="6" fill="none" stroke="#c9a24a" stroke-width="3.5"/>
<circle cx="0" cy="-48" r="44" fill="#c9a24a"/><circle cx="0" cy="-48" r="44" fill="none" stroke="#a5822f" stroke-width="3"/>
<circle cx="0" cy="-48" r="36" fill="#fff7e6"/>${lin}${pct}
<g transform="rotate(25 0 -48)"><path d="M0 -78 L8 -48 L-8 -48 Z" fill="#e07a6a"/><path d="M0 -18 L8 -48 L-8 -48 Z" fill="#8aa6e0"/></g>
<circle cx="0" cy="-48" r="4" fill="#c9a24a"/>
<path d="M-26 -60 a28 28 0 0 1 16 -16" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>${umb('M30 -80 a44 44 0 0 1 -30 76 a44 44 0 0 0 30 -76 Z', 0.1)}`;
  }),

  '🗺️': P('hartă', 'mana', 30, 84, () => `<path d="M-50 -10 L-17 -4 L-17 -76 L-50 -82 Z" fill="#f3e2b8"/><path d="M-17 -4 L17 -10 L17 -82 L-17 -76 Z" fill="#e3cc98"/><path d="M17 -10 L50 -4 L50 -76 L17 -82 Z" fill="#f3e2b8"/>
<path d="M-50 -46 Q-36 -52 -26 -40 T-6 -42 T16 -56 T50 -50" stroke="#6fa8d6" stroke-width="4" fill="none" stroke-linecap="round"/>
<g fill="#7fb38f"><path d="M-42 -62 l6 -12 l6 12 Z M-32 -60 l6 -12 l6 12 Z M-38 -70 l5 -10 l5 10 Z"/></g>
<g fill="#b28058"><path d="M4 -66 l9 -14 l9 14 Z"/><path d="M14 -66 l7 -10 l7 10 Z" opacity=".85"/></g>
<path d="M-40 -18 Q-22 -32 -8 -24 T22 -26 T36 -36" stroke="#d0574a" stroke-width="2.2" fill="none" stroke-dasharray="3 3" stroke-linecap="round"/>
<path d="M33 -40 l7 7 M40 -40 l-7 7" stroke="#d0574a" stroke-width="3" stroke-linecap="round"/>
${umb('M-17 -4 L17 -10 L17 -82 L-17 -76 Z', 0.06)}<path d="M-50 -82 L-17 -76 L17 -82 L50 -76" stroke="#fff" stroke-width="1.5" fill="none" opacity=".5"/>`),

  '🔬': P('microscop', 'jos', 40, 104, () => `${um(34, 5)}<rect x="-32" y="-12" width="64" height="12" rx="5" fill="#3e5a9a"/>
<path d="M18 -12 Q32 -44 12 -70" stroke="#3e5a9a" stroke-width="13" fill="none" stroke-linecap="round"/>${umb('M22 -12 Q34 -44 16 -72 Q28 -44 18 -12 Z', 0.18)}
<rect x="-26" y="-40" width="44" height="6" rx="2" fill="#2f4a85"/><rect x="-18" y="-43" width="22" height="3" rx="1" fill="#bfe3ff"/><circle cx="-7" cy="-41.5" r="1.6" fill="#7fb38f"/>
<path d="M-12 -22 l10 -6 v8 z" fill="#c9d3de"/>
<g transform="rotate(-18 -6 -52)"><rect x="-13" y="-98" width="16" height="44" rx="3" fill="#c9d3de"/><rect x="-15" y="-104" width="20" height="9" rx="2" fill="#2f4a85"/>
<rect x="-10" y="-55" width="10" height="9" rx="1.5" fill="#8a9bb0"/><rect x="-11" y="-96" width="3.5" height="38" rx="1.5" fill="#fff" opacity=".5"/></g>
<circle cx="16" cy="-50" r="7" fill="#f2c46d"/><circle cx="14" cy="-52" r="2.4" fill="#fff" opacity=".6"/>`),

  '🔮': P('glob cu zăpadă', 'mana', 28, 100, () => {
    const c = uid('glob');
    return `${um(32, 4)}<defs><clipPath id="${c}"><circle cx="0" cy="-58" r="37"/></clipPath></defs>
<circle cx="0" cy="-58" r="38" fill="#cfeaf8"/><g clip-path="url(#${c})"><rect x="-40" y="-98" width="80" height="40" fill="#a9d6ee" opacity=".7"/>
<ellipse cx="0" cy="-24" rx="44" ry="14" fill="#fbf8f0"/>
<path d="M-8 -30 L-5 -62 H5 L8 -30 Z" fill="#fbf8f0"/><path d="M-7.2 -40 H7.2 L6.6 -48 H-6.6 Z M-5.8 -56 H5.8 L5.4 -62 H-5.4 Z" fill="#e07a6a"/>
<rect x="-7" y="-70" width="14" height="8" rx="1" fill="#ffe98a" class="il-licar"/><path d="M-9 -70 L0 -78 L9 -70 Z" fill="#e07a6a"/>
<g fill="#fff" class="il-pluteste"><circle cx="-22" cy="-74" r="2"/><circle cx="18" cy="-80" r="2.2"/><circle cx="24" cy="-56" r="1.8"/><circle cx="-18" cy="-50" r="1.6"/><circle cx="-6" cy="-86" r="1.6"/><circle cx="12" cy="-44" r="1.5"/><circle cx="-28" cy="-60" r="1.4"/></g></g>
<path d="M-26 -78 a32 32 0 0 1 20 -14" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/><circle cx="0" cy="-58" r="38" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
<path d="M-32 -2 L-26 -24 H26 L32 -2 Q32 0 30 0 H-30 Q-32 0 -32 -2 Z" fill="#a36a3d"/><rect x="-28" y="-26" width="56" height="7" rx="3" fill="#7c4e2b"/>
<path d="M-24 -12 H24" stroke="#f2c46d" stroke-width="2" stroke-dasharray="4 3"/>`;
  }),

  '⚖️': P('cântar', 'jos', 28, 90, () => {
    const tic = [-60, -30, 0, 30, 60].map((g) => `<line x1="0" y1="-48" x2="0" y2="-44" stroke="#8a9bb0" stroke-width="2" transform="rotate(${g} 0 -34)"/>`).join('');
    return `${um(36, 4)}<path d="M-34 -4 L-28 -60 Q0 -66 28 -60 L34 -4 Q34 0 30 0 H-30 Q-34 0 -34 -4 Z" fill="#e07a6a"/>
${umb('M12 -62 Q20 -62 28 -60 L34 -4 Q34 0 30 0 H22 Q24 -30 12 -62 Z', 0.14)}
<rect x="-5" y="-74" width="10" height="14" fill="#a9b8c6"/>
<ellipse cx="0" cy="-76" rx="40" ry="7" fill="#a9b8c6"/><ellipse cx="0" cy="-78" rx="40" ry="6" fill="#d8e0e8"/><ellipse cx="-14" cy="-79" rx="12" ry="2" fill="#fff" opacity=".6"/>
<circle cx="0" cy="-34" r="18" fill="#fff7e6" stroke="#d8e0e8" stroke-width="3"/>${tic}
<line x1="0" y1="-34" x2="8" y2="-46" stroke="#d0574a" stroke-width="2.4" stroke-linecap="round"/><circle cx="0" cy="-34" r="2.6" fill="#3a4152"/>
${lum(-22, -48, 3, 8, 0.35, 8)}`;
  }),

  '🧳': P('valiză', 'jos', 40, 84, () => `${um(50, 5)}
<path d="M-14 -66 V-76 Q-14 -82 -8 -82 H8 Q14 -82 14 -76 V-66" stroke="#5b3a23" stroke-width="5" fill="none"/>
<rect x="-50" y="-68" width="100" height="62" rx="10" fill="#c87a4a"/>${umb('M30 -68 h10 a10 10 0 0 1 10 10 v42 a10 10 0 0 1 -10 10 h-10 z', 0.14)}
<rect x="-30" y="-68" width="8" height="62" fill="#7c4e2b"/><rect x="22" y="-68" width="8" height="62" fill="#7c4e2b"/>
<rect x="-31" y="-44" width="10" height="7" rx="1.5" fill="#f2c46d"/><rect x="21" y="-44" width="10" height="7" rx="1.5" fill="#f2c46d"/>
<circle cx="-4" cy="-26" r="9" fill="#7fb38f"/><circle cx="-4" cy="-26" r="5" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>
<rect x="0" y="-60" width="16" height="12" rx="2" fill="#8aa6e0" transform="rotate(10 8 -54)"/><rect x="-46" y="-34" width="12" height="16" rx="2" fill="#f2c46d" transform="rotate(-8 -40 -26)"/>
<rect x="-46" y="-66" width="92" height="4" rx="2" fill="#fff" opacity=".25"/>
<rect x="-44" y="-6" width="8" height="5" rx="2" fill="#5b3a23"/><rect x="36" y="-6" width="8" height="5" rx="2" fill="#5b3a23"/>`),

  '📷': P('aparat foto', 'mana', 18, 74, () => `<rect x="-14" y="-72" width="28" height="12" rx="3" fill="#8a9bb0"/><rect x="26" y="-68" width="10" height="5" rx="2" fill="#e07a6a"/>
<rect x="-46" y="-62" width="92" height="56" rx="9" fill="#7c4e2b"/><rect x="-46" y="-62" width="92" height="16" rx="8" fill="#c9d3de"/><rect x="-46" y="-50" width="92" height="4" fill="#c9d3de"/>
${umb('M30 -46 h16 v31 a9 9 0 0 1 -9 9 h-7 z', 0.15)}
<rect x="24" y="-59" width="14" height="9" rx="2" fill="#bfe3ff"/>
<circle cx="0" cy="-30" r="22" fill="#a9b8c6"/><circle cx="0" cy="-30" r="16" fill="#3a4152"/><circle cx="0" cy="-30" r="10" fill="#2f4a85"/>
<circle cx="-5" cy="-35" r="4" fill="#fff" opacity=".7"/><circle cx="4" cy="-26" r="1.8" fill="#fff" opacity=".4"/>
<rect x="-42" y="-58" width="20" height="3" rx="1.5" fill="#fff" opacity=".6"/>`),

  // ------------------------------------------------------------------ unelte
  '⚙️': P('roți dințate', 'mana', 26, 100, () => `<path d="${roataDintata(28, -22, 22, 16, 8)}" fill="#b8c4d0"/><circle cx="28" cy="-22" r="9" fill="#8a9bb0"/><circle cx="28" cy="-22" r="4" fill="#e9e2d0"/>
<path d="${roataDintata(-10, -58, 40, 32, 10)}" fill="#d9a93e"/><circle cx="-10" cy="-58" r="22" fill="#c9962e"/><circle cx="-10" cy="-58" r="18" fill="#e8b84a"/>
<circle cx="-10" cy="-58" r="8" fill="#a5822f"/><circle cx="-10" cy="-58" r="4" fill="#e9e2d0"/>
<path d="M-30 -74 a24 24 0 0 1 18 -8" stroke="#fff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/><path d="M14 -30 a16 16 0 0 1 8 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`),

  '🔧': P('cheie franceză', 'mana', 26, 100, () => `<g transform="rotate(35 0 -50)">
<path d="M6 -95.9 A17 17 0 1 1 -6 -95.9 L-6 -84 L6 -84 Z" fill="#b8c4d0"/>
<rect x="-6" y="-70" width="12" height="58" rx="5" fill="#b8c4d0"/><rect x="-7.5" y="-48" width="15" height="34" rx="6" fill="#e07a6a"/>
<circle cx="0" cy="-8" r="9" fill="none" stroke="#b8c4d0" stroke-width="6"/>
<rect x="-3.5" y="-68" width="2.5" height="18" rx="1.2" fill="#fff" opacity=".6"/><path d="M-12 -86 a13 13 0 0 0 4 14" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/>
<path d="M2 -46 h4 v30 a6 6 0 0 1 -4 3 z" fill="#000" opacity=".15"/></g>`),

  '🔨': P('ciocan', 'mana', 28, 100, () => `<g transform="rotate(-22 0 -50)">
<rect x="-5" y="-82" width="10" height="80" rx="5" fill="#c48a56"/><rect x="-3" y="-78" width="2.5" height="72" rx="1.2" fill="#fff" opacity=".3"/>
<path d="M-28 -98 H22 Q28 -98 28 -92 V-82 Q28 -76 22 -76 H-28 Z" fill="#8a9bb0"/><rect x="-32" y="-100" width="8" height="26" rx="3" fill="#a9b8c6"/>
<path d="M22 -98 Q28 -98 28 -92 V-82 Q28 -76 22 -76 Z" fill="#6f7f94"/><rect x="-24" y="-96" width="40" height="4" rx="2" fill="#fff" opacity=".35"/>
<rect x="-6" y="-24" width="12" height="20" rx="5" fill="#7c4e2b" opacity=".5"/></g>`),

  '🔑': P('cheie', 'mana', 18, 46, () => `<circle cx="-30" cy="-24" r="14" fill="none" stroke="#e8b84a" stroke-width="10"/>
<path d="M-18 -28 H42 V-20 H-18 Z" fill="#e8b84a"/><path d="M28 -20 V-8 H36 V-20 Z M16 -20 V-11 H22 V-20 Z" fill="#e8b84a"/>
<path d="M-18 -21 H42 V-20 H-18 Z" fill="#000" opacity=".15"/><path d="M-38 -34 a12 12 0 0 1 12 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
<rect x="-14" y="-27" width="50" height="2" rx="1" fill="#fff" opacity=".5"/>`),

  '🗝️': P('cheie veche', 'mana', 22, 46, () => `<g fill="none" stroke="#b07a3e" stroke-width="5"><circle cx="-38" cy="-30" r="8"/><circle cx="-38" cy="-14" r="8"/><circle cx="-48" cy="-22" r="8"/></g>
<circle cx="-40" cy="-22" r="5" fill="#b07a3e"/>
<rect x="-30" y="-25" width="70" height="7" rx="3" fill="#b07a3e"/><rect x="-26" y="-27" width="5" height="11" rx="2" fill="#8f5f2c"/>
<path d="M26 -18 V-4 H42 V-18 Z" fill="#b07a3e"/><path d="M30 -10 H36 V-4 H30 Z" fill="#8f5f2c"/>
<rect x="-18" y="-24" width="52" height="2" rx="1" fill="#f2c46d" opacity=".6"/><circle cx="-50" cy="-26" r="2" fill="#f2c46d" opacity=".6"/>`),

  '🧽': P('burete', 'mana', 12, 64, () => `<g fill="none" stroke="#a9d6ee" stroke-width="1.6" class="il-pluteste"><circle cx="-24" cy="-56" r="5"/><circle cx="-12" cy="-60" r="3"/><circle cx="20" cy="-58" r="4"/></g>
<rect x="-40" y="-46" width="80" height="16" rx="5" fill="#7fb38f"/><rect x="-40" y="-34" width="80" height="32" rx="7" fill="#f2d064"/>
${umb('M24 -34 h9 a7 7 0 0 1 7 7 v18 a7 7 0 0 1 -7 7 h-9 z', 0.12)}
<g fill="#d9b240"><ellipse cx="-26" cy="-22" rx="3.5" ry="2.5"/><ellipse cx="-10" cy="-12" rx="3" ry="2"/><ellipse cx="6" cy="-24" rx="4" ry="2.6"/><ellipse cx="22" cy="-14" rx="3" ry="2"/><ellipse cx="-30" cy="-9" rx="2.4" ry="1.8"/></g>
<rect x="-36" y="-44" width="40" height="3" rx="1.5" fill="#fff" opacity=".35"/>`),

  '🪣': P('găleată', 'jos', 30, 100, () => `${um(32)}
<path d="M-33 -72 Q0 -122 33 -72" stroke="#7d8a96" stroke-width="3.2" fill="none"/>
<path d="M-34 -78 L-26 -4 Q-26 0 -22 0 H22 Q26 0 26 -4 L34 -78 Z" fill="#a9b8c6"/>
${umb('M14 -78 H34 L26 -4 Q26 0 22 0 H12 Q20 -40 14 -78 Z', 0.14)}
<path d="M-31.5 -54 Q0 -46 31.5 -54 M-28.6 -26 Q0 -18 28.6 -26" stroke="#8a9bb0" stroke-width="3" fill="none"/>
<ellipse cx="0" cy="-78" rx="35" ry="8" fill="#d8e0e8"/><ellipse cx="0" cy="-77" rx="30" ry="5.5" fill="#6fa8d6"/><ellipse cx="-8" cy="-78" rx="10" ry="1.8" fill="#fff" opacity=".6"/>
<circle cx="-33" cy="-72" r="3" fill="#7d8a96"/><circle cx="33" cy="-72" r="3" fill="#7d8a96"/>
<rect x="-24" y="-66" width="5" height="52" rx="2.5" fill="#fff" opacity=".3" transform="rotate(-6 -22 -40)"/>`),

  '🧰': P('ladă de zestre', 'jos', 40, 84, () => `${um(54, 5)}
<rect x="-50" y="-8" width="10" height="8" rx="2" fill="#7c4e2b"/><rect x="40" y="-8" width="10" height="8" rx="2" fill="#7c4e2b"/>
<rect x="-52" y="-52" width="104" height="46" rx="4" fill="#3f6aa6"/><path d="M-54 -50 V-62 Q0 -82 54 -62 V-50 Z" fill="#335a91"/>
<rect x="-44" y="-46" width="88" height="34" rx="3" fill="#f3e2b8"/>
${floare(-26, -30, 5, '#5b84c4')}${floare(0, -30, 6, '#e07a6a')}${floare(26, -30, 5, '#5b84c4')}
<g fill="#7fb38f"><ellipse cx="-14" cy="-24" rx="5" ry="2.4" transform="rotate(-25 -14 -24)"/><ellipse cx="14" cy="-24" rx="5" ry="2.4" transform="rotate(25 14 -24)"/><ellipse cx="-36" cy="-20" rx="4" ry="2" transform="rotate(25 -36 -20)"/><ellipse cx="36" cy="-20" rx="4" ry="2" transform="rotate(-25 36 -20)"/></g>
<path d="M-40 -66 Q0 -78 40 -66" stroke="#f2c46d" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
<rect x="-5" y="-56" width="10" height="9" rx="2" fill="#e8b84a"/>${umb('M36 -52 h14 a2 2 0 0 1 2 2 v42 a2 2 0 0 1 -2 2 h-14 z', 0.14)}
<path d="M-50 -64 Q-10 -78 30 -72" stroke="#fff" stroke-width="2.5" fill="none" opacity=".3" stroke-linecap="round"/>`),

  '🧱': P('cărămizi', 'jos', 22, 60, () => {
    const c = (x, y, col) => `<rect x="${x}" y="${y}" width="30" height="17" rx="2.5" fill="${col}"/><rect x="${x + 2}" y="${y + 1.5}" width="26" height="3" rx="1.5" fill="#fff" opacity=".3"/><rect x="${x}" y="${y + 13}" width="30" height="4" rx="2" fill="#000" opacity=".15"/>`;
    return `${um(50, 4)}${c(-47, -18, '#c8664e')}${c(-15, -18, '#d47458')}${c(17, -18, '#c26048')}${c(-31, -37, '#d47458')}${c(1, -37, '#c8664e')}${c(-15, -56, '#cf6c52')}`;
  }),

  '🪤': P('cursă de șoareci', 'jos', 12, 40, () => `${um(48, 3)}<rect x="-46" y="-14" width="92" height="12" rx="3" fill="#d9a46c"/><rect x="-46" y="-6" width="92" height="4" rx="2" fill="#a36a3d"/>
<path d="M-30 -14 V-30 H6 V-14" stroke="#a9b8c6" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="-30" cy="-14" r="3.5" fill="#8a9bb0"/><circle cx="6" cy="-14" r="3.5" fill="#8a9bb0"/>
<path d="M18 -14 L40 -14 L40 -28 Z" fill="#f2c46d"/><circle cx="32" cy="-18" r="2" fill="#d9a93e"/><circle cx="37" cy="-22" r="1.4" fill="#d9a93e"/>
<rect x="-42" y="-13" width="84" height="2" rx="1" fill="#fff" opacity=".35"/>`),

  '🧯': P('stingător', 'jos', 40, 100, () => `${um(26)}
<path d="M6 -86 Q30 -86 30 -60 V-20" stroke="#3a4152" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="26" y="-22" width="8" height="10" rx="2" fill="#3a4152"/>
<rect x="-20" y="-78" width="40" height="78" rx="14" fill="#e05a4a"/>${umb('M6 -78 h0 a14 14 0 0 1 14 14 v50 a14 14 0 0 1 -14 14 h-2 q8 -40 2 -78 z', 0.15)}
<rect x="-20" y="-50" width="40" height="20" fill="#fbf2e2"/><circle cx="0" cy="-40" r="5" fill="#e05a4a"/>
<rect x="-7" y="-88" width="14" height="12" rx="2" fill="#5b6475"/><path d="M-4 -88 L-20 -96" stroke="#5b6475" stroke-width="4" stroke-linecap="round"/><path d="M4 -90 L-14 -102" stroke="#3a4152" stroke-width="4" stroke-linecap="round"/>
<rect x="-14" y="-74" width="5" height="62" rx="2.5" fill="#fff" opacity=".3"/>`),

  '🪒': P('aparat de ras', 'mana', 16, 100, () => `<g transform="rotate(15 0 -50)"><rect x="-22" y="-98" width="44" height="12" rx="4" fill="#c9d3de"/><rect x="-24" y="-94" width="48" height="4" rx="2" fill="#a9b8c6"/>
<rect x="-4" y="-88" width="8" height="10" fill="#a9b8c6"/><rect x="-7" y="-80" width="14" height="78" rx="7" fill="#6fa8a0"/>
<path d="M-7 -66 h14 M-7 -60 h14 M-7 -54 h14 M-7 -48 h14" stroke="#4f8a82" stroke-width="2"/><rect x="-4" y="-78" width="3" height="72" rx="1.5" fill="#fff" opacity=".3"/>
<rect x="-18" y="-97" width="20" height="3" rx="1.5" fill="#fff" opacity=".6"/></g>`),

  '🧷': P('ac de siguranță', 'mana', 14, 40, () => `<path d="M-30 -28 H30 M-30 -12 L30 -20" stroke="#a9b8c6" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="-36" cy="-20" r="8" fill="none" stroke="#a9b8c6" stroke-width="3"/><path d="M-41 -26 a8 8 0 0 1 8 -2" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>
<path d="M22 -34 H38 Q46 -34 46 -26 Q46 -18 38 -16 L22 -14 Z" fill="#eba6b4"/><path d="M24 -32 H38" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>`),

  '🧹': P('mătură', 'jos', 95, 102, () => `${um(26, 4)}
<rect x="-2.5" y="-102" width="5" height="62" rx="2.5" fill="#c48a56"/><rect x="-1.5" y="-100" width="1.5" height="58" fill="#fff" opacity=".3"/>
<path d="M-7 -46 H7 L24 -4 Q0 3 -24 -4 Z" fill="#e6c46a"/>
<path d="M-3 -40 L-12 -2 M1 -40 L0 0 M4 -40 L13 -2 M-5 -30 L-19 -3 M6 -30 L20 -3" stroke="#c9a24a" stroke-width="1.4"/>
${umb('M3 -46 H7 L24 -4 Q16 -1 10 0 Q12 -24 3 -46 Z', 0.12)}
<rect x="-8" y="-46" width="16" height="5" rx="1.5" fill="#d0574a"/><rect x="-10.5" y="-36" width="21" height="4" rx="1.5" fill="#d0574a"/>`),

  '✂️': P('foarfecă', 'mana', 18, 100, () => {
    const lama = (rot, c) => `<path d="M-5 -40 L-3 -96 Q1 -101 5 -96 L6 -50 Q6 -40 -5 -40 Z" fill="${c}" transform="rotate(${rot} 0 -48)"/>`;
    return `<g transform="rotate(-8 0 -48)">${lama(-13, '#c9d3de')}${lama(13, '#b8c4d0')}
<path d="M-1 -92 L0 -54" stroke="#fff" stroke-width="1.8" opacity=".7" stroke-linecap="round" transform="rotate(13 0 -48)"/>
<path d="M-3 -46 L-12 -30" stroke="#e07a6a" stroke-width="9" stroke-linecap="round"/><path d="M3 -46 L12 -30" stroke="#8aa6e0" stroke-width="9" stroke-linecap="round"/>
<ellipse cx="-15" cy="-18" rx="10" ry="13" fill="none" stroke="#e07a6a" stroke-width="7.5"/><ellipse cx="15" cy="-18" rx="10" ry="13" fill="none" stroke="#8aa6e0" stroke-width="7.5"/>
<circle cx="0" cy="-48" r="4" fill="#8a9bb0"/><circle cx="-1" cy="-49" r="1.4" fill="#fff" opacity=".7"/><path d="M-22 -24 a9 11 0 0 1 4 -8" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/></g>`;
  }),

  '🛒': P('căruță', 'jos', 70, 80, () => {
    const roata = (x) => `<circle cx="${x}" cy="-20" r="18" fill="none" stroke="#7c4e2b" stroke-width="4.5"/><g stroke="#7c4e2b" stroke-width="2.5">${[0, 60, 120].map((g) => `<line x1="${x}" y1="-37" x2="${x}" y2="-3" transform="rotate(${g} ${x} -20)"/>`).join('')}</g><circle cx="${x}" cy="-20" r="4.5" fill="#5b3a23"/>`;
    return `${um(56, 5)}<path d="M40 -34 L66 -22" stroke="#7c4e2b" stroke-width="4" stroke-linecap="round"/>
<path d="M-46 -76 Q-30 -88 -12 -80 Q6 -92 22 -80 Q38 -88 48 -74 L46 -58 H-46 Z" fill="#ecca70"/><path d="M-36 -78 l4 -6 M-14 -82 l2 -6 M10 -84 l3 -6 M32 -80 l4 -5" stroke="#d9a93e" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-52 -64 L52 -64 L46 -32 L-46 -32 Z" fill="#c48a56"/><path d="M-50 -54 H50 M-48 -43 H48" stroke="#a36a3d" stroke-width="2"/>
<path d="M-52 -64 L52 -64" stroke="#7c4e2b" stroke-width="4" stroke-linecap="round"/><path d="M-30 -64 V-32 M0 -64 V-32 M30 -64 V-32" stroke="#a36a3d" stroke-width="3"/>
${umb('M30 -64 H52 L46 -32 H30 Z', 0.12)}${roata(-30)}${roata(30)}`;
  }),

  // ------------------------------------------------------------------ casă și sunete
  '☂️': P('umbrelă', 'mana', 65, 100, (o) => {
    const c = alege(['#f2c46d', '#e07a6a', '#8aa6e0', '#7fb38f', '#d99ac2'], o.v);
    const d = nuanta(c, -0.2);
    let sc = '';
    for (let i = 0; i < 6; i++) sc += ` q-7.7 -7 -15.3 0`;
    return `<path d="M0 -50 V-6 q0 7 -7 7 q-7 0 -7 -7" stroke="#7c4e2b" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M-46 -50 Q-46 -96 0 -96 Q46 -96 46 -50${sc} Z" fill="${c}"/>
<path d="M0 -96 Q-22 -80 -15.3 -50 L0 -50 Q-8 -74 0 -96 Z M0 -96 Q22 -80 30.7 -50 L15.3 -50 Q16 -74 0 -96 Z" fill="${d}" opacity=".55"/>
<path d="M0 -96 Q-30 -82 -30.7 -50 M0 -96 Q30 -82 30.7 -50 M0 -96 V-50" stroke="${d}" stroke-width="1.5" fill="none"/>
<path d="M-38 -66 Q-36 -86 -16 -92" stroke="#fff" stroke-width="3.5" fill="none" opacity=".45" stroke-linecap="round"/>
<line x1="0" y1="-96" x2="0" y2="-102" stroke="#7c4e2b" stroke-width="3" stroke-linecap="round"/>`;
  }),

  '📻': P('radio-casetofon', 'jos', 30, 80, () => {
    const inele = [16, 11, 6].map((r) => `<circle cx="-24" cy="-32" r="${r}" fill="none" stroke="#5b3a23" stroke-width="1.6" opacity=".6"/>`).join('');
    return `${um(52, 4)}<line x1="34" y1="-64" x2="50" y2="-90" stroke="#a9b8c6" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="-90" r="2.6" fill="#a9b8c6"/>
<path d="M-30 -62 V-70 Q-30 -76 -24 -76 H24 Q30 -76 30 -70 V-62" stroke="#5b3a23" stroke-width="5" fill="none"/>
<rect x="-52" y="-64" width="104" height="58" rx="10" fill="#f0e2c4"/><rect x="-52" y="-64" width="104" height="10" rx="5" fill="#e07a6a"/><rect x="-52" y="-58" width="104" height="4" fill="#e07a6a"/>
${umb('M36 -54 h16 v38 a10 10 0 0 1 -10 10 h-6 z', 0.12)}
<circle cx="-24" cy="-32" r="20" fill="#a36a3d"/>${inele}<circle cx="-24" cy="-32" r="3" fill="#5b3a23"/>
<rect x="4" y="-48" width="40" height="22" rx="3" fill="#3a4152"/><rect x="8" y="-44" width="32" height="14" rx="2" fill="#8a9bb0"/>
<circle cx="16" cy="-37" r="4" fill="#fbf6ee"/><circle cx="32" cy="-37" r="4" fill="#fbf6ee"/><rect x="16" y="-38" width="16" height="2" fill="#fbf6ee"/>
<g fill="#5b6475"><rect x="6" y="-20" width="7" height="5" rx="1"/><rect x="15" y="-20" width="7" height="5" rx="1"/><rect x="24" y="-20" width="7" height="5" rx="1"/></g>
<circle class="il-clipeste" cx="40" cy="-17" r="3" fill="#e05a4a"/>${lum(-40, -48, 4, 2, 0.5)}
<rect x="-46" y="-8" width="10" height="4" rx="2" fill="#5b3a23"/><rect x="36" y="-8" width="10" height="4" rx="2" fill="#5b3a23"/>`;
  }),

  '📞': P('telefon cu disc', 'mana', 22, 70, () => {
    const g = Array.from({ length: 8 }, (_, i) => {
      const a = ((-60 + i * 34) * Math.PI) / 180;
      return `<circle cx="${r1(Math.cos(a) * 10)}" cy="${r1(-24 + Math.sin(a) * 10)}" r="2.6" fill="#d8c9ad"/>`;
    }).join('');
    return `${um(42, 4)}<path d="M-38 -16 q-14 4 -10 14 q4 8 -4 12" stroke="#c55d4f" stroke-width="2" fill="none" opacity=".7"/>
<path d="M-38 -4 L-30 -42 Q0 -50 30 -42 L38 -4 Q38 0 34 0 H-34 Q-38 0 -38 -4 Z" fill="#e07a6a"/>${umb('M16 -46 Q24 -44 30 -42 L38 -4 Q38 0 34 0 H26 Q28 -24 16 -46 Z', 0.14)}
<circle cx="0" cy="-24" r="15" fill="#fff7e6"/>${g}<circle cx="0" cy="-24" r="4.5" fill="#e07a6a"/>
<path d="M-44 -46 q-2 -14 10 -16 h68 q12 2 10 16 l-13 3 q-4 -9 -12 -9 h-38 q-8 0 -12 9 z" fill="#c55d4f"/>
<path d="M-30 -58 H30" stroke="#fff" stroke-width="2.5" opacity=".35" stroke-linecap="round"/>`;
  }),

  '📱': P('telefon mobil', 'mana', 18, 100, () => `<rect x="-26" y="-100" width="52" height="100" rx="9" fill="#3a4152"/>
<rect x="-22" y="-92" width="44" height="82" rx="4" fill="#a9d6ee"/>
<circle cx="0" cy="-62" r="10" fill="#f3c9a5"/><path d="M-16 -36 q0 -14 16 -14 q16 0 16 14 Z" fill="#d99ac2"/><path d="M-10 -66 q10 -12 20 0 q-2 -8 -10 -8 q-8 0 -10 8 Z" fill="#d7d2cc"/>
<circle cx="-4" cy="-62" r="1.3" fill="#2a1a10"/><circle cx="4" cy="-62" r="1.3" fill="#2a1a10"/><path d="M-3 -58 q3 2.5 6 0" stroke="#2a1a10" stroke-width="1.2" fill="none"/>
<circle cx="-9" cy="-22" r="5" fill="#7fb38f"/><circle cx="9" cy="-22" r="5" fill="#e07a6a"/>
<circle cx="0" cy="-96" r="1.5" fill="#8a9bb0"/><path d="M-18 -88 L-4 -88 L-18 -60 Z" fill="#fff" opacity=".25"/>`),

  '📺': P('televizor', 'jos', 55, 106, () => `${um(40, 5)}
<path d="M-28 -20 L-36 0 M28 -20 L36 0" stroke="#5b3a23" stroke-width="4" stroke-linecap="round"/>
<path d="M-2 -84 L-22 -104 M2 -84 L20 -102" stroke="#8a9bb0" stroke-width="2.4" stroke-linecap="round"/><circle cx="-22" cy="-104" r="2.6" fill="#8a9bb0"/><circle cx="20" cy="-102" r="2.6" fill="#8a9bb0"/>
<rect x="-46" y="-86" width="92" height="68" rx="12" fill="#c48a56"/>${umb('M28 -86 h6 a12 12 0 0 1 12 12 v44 a12 12 0 0 1 -12 12 h-6 z', 0.14)}
<rect x="-38" y="-78" width="58" height="52" rx="11" fill="#4f6f9a"/><rect x="-38" y="-78" width="58" height="52" rx="11" fill="#8fc9e8" opacity=".35" class="il-licar"/>
<path d="M-32 -70 q4 -4 12 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
<circle cx="33" cy="-68" r="5" fill="#f2c46d"/><circle cx="33" cy="-52" r="5" fill="#f2c46d"/><path d="M28 -38 h10 M28 -33 h10 M28 -28 h10" stroke="#7c4e2b" stroke-width="2" stroke-linecap="round"/>`),

  '🗄️': P('comodă', 'jos', 75, 100, () => {
    const sertar = (y, d = 0) => `<rect x="${-34 + d}" y="${y}" width="68" height="22" rx="3" fill="#c48a56"/><rect x="${-34 + d}" y="${y}" width="68" height="3" rx="1.5" fill="#fff" opacity=".25"/><circle cx="${-16 + d}" cy="${y + 11}" r="3.2" fill="#f2c46d"/><circle cx="${16 + d}" cy="${y + 11}" r="3.2" fill="#f2c46d"/>`;
    return `${um(46, 5)}<path d="M-36 -10 L-34 0 H-28 L-28 -10 Z M36 -10 L34 0 H28 L28 -10 Z" fill="#5b3a23"/>
<rect x="-40" y="-90" width="80" height="82" rx="4" fill="#a36a3d"/>${umb('M30 -90 h6 a4 4 0 0 1 4 4 v74 a4 4 0 0 1 -4 4 h-6 z', 0.15)}
<rect x="-34" y="-82" width="68" height="22" rx="3" fill="#5b3a23"/>${sertar(-84, 4)}
${sertar(-56)}${sertar(-30)}<rect x="-45" y="-95" width="90" height="7" rx="3" fill="#7c4e2b"/>`;
  }),

  '📋': P('clipboard', 'mana', 26, 100, () => {
    const rand = (y, bifa) => `<rect x="-20" y="${y - 4}" width="8" height="8" rx="1.5" fill="none" stroke="#8a9bb0" stroke-width="1.6"/>${bifa ? `<path d="M-19 ${y} l3 3 l6 -7" stroke="#5d9e4e" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}<path d="M-6 ${y} H18" stroke="#c9d3de" stroke-width="3" stroke-linecap="round"/>`;
    return `<rect x="-34" y="-92" width="68" height="92" rx="6" fill="#c48a56"/>${umb('M28 -92 a6 6 0 0 1 6 6 v80 a6 6 0 0 1 -6 6 h-4 v-92 z', 0.14)}
<rect x="-26" y="-82" width="52" height="74" rx="2" fill="#fffdf6"/>${rand(-66, 1)}${rand(-50, 1)}${rand(-34, 0)}${rand(-18, 0)}
<rect x="-14" y="-98" width="28" height="13" rx="3" fill="#a9b8c6"/><circle cx="0" cy="-94" r="2.5" fill="#6f7f94"/><rect x="-12" y="-96" width="12" height="2.5" rx="1.2" fill="#fff" opacity=".6"/>`;
  }),

  '🔖': P('semn de carte', 'mana', 22, 104, () => `<path d="M0 -96 q-8 -8 -2 -10 q6 0 2 10" stroke="#e07a6a" stroke-width="2" fill="none"/><path d="M0 -96 L-3 -84 M0 -96 L3 -84 M0 -96 L0 -84" stroke="#e07a6a" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-17 -92 H17 V-2 L0 -16 L-17 -2 Z" fill="#a36a3d"/>${umb('M8 -92 H17 V-2 L8 -9.5 Z', 0.14)}
<path d="M-12 -87 H12 V-12 L0 -22 L-12 -12 Z" fill="none" stroke="#e3c08e" stroke-width="1.4" stroke-dasharray="3 2.5"/>
<g transform="translate(-1 -54) scale(.95)"><path d="M-6 6 L-14 18 M-6 6 L-4 20" stroke="#3e6fb0" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="9" ry="7" fill="#3e6fb0"/><circle cx="6" cy="-7" r="5.5" fill="#3e6fb0"/><path d="M11 -8 l4 1.5 l-4 1.5 Z" fill="#f2c46d"/>
<path d="M-2 -2 Q-14 -16 -4 -20 Q2 -12 2 -2 Z" fill="#5b8fd0"/><path d="M-6 4 Q2 9 8 0 Q2 2 -6 4 Z" fill="#fbf6ee"/><circle cx="7.5" cy="-8" r="1.4" fill="#fff"/><circle cx="7.8" cy="-8" r=".7" fill="#2a1a10"/></g>
<rect x="-14" y="-90" width="3" height="70" rx="1.5" fill="#fff" opacity=".2"/>`),

  '💎': P('cristal', 'mana', 16, 84, () => `<path d="M-30 -80 H30 L48 -58 L0 0 L-48 -58 Z" fill="#8ec9f0"/>
<path d="M-30 -80 L-16 -58 H16 L30 -80 Z" fill="#c4e6fa"/><path d="M-30 -80 L-48 -58 H-16 Z" fill="#a9d8f5"/><path d="M30 -80 L48 -58 H16 Z" fill="#6fb3e0"/>
<path d="M-48 -58 H-16 L0 0 Z" fill="#a0d2f3"/><path d="M16 -58 H48 L0 0 Z" fill="#5fa4d6"/><path d="M-16 -58 H16 L0 0 Z" fill="#8ec9f0"/>
<path d="M-24 -74 L-14 -62" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
<g class="il-clipeste"><path d="M34 -88 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 Z" fill="#fff"/></g>`),

  '🏺': P('ulcică pictată', 'jos', 30, 96, () => `${um(28, 4)}
<path d="M12 -80 Q46 -80 36 -46" stroke="#b5643c" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-16 -92 Q-18 -84 -12 -78 Q-40 -62 -36 -30 Q-32 -2 -16 0 H16 Q32 -2 36 -30 Q40 -62 12 -78 Q18 -84 16 -92 Z" fill="#c8754a"/>
<path d="M-34 -52 Q0 -42 34 -52 L36 -30 Q0 -20 -36 -30 Z" fill="#f3e2b8"/>
<path d="M-32 -38 q4 -6 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" stroke="#7fb38f" stroke-width="2" fill="none"/>
<g fill="#b5584a"><circle cx="-20" cy="-44" r="2"/><circle cx="0" cy="-42" r="2.4"/><circle cx="20" cy="-44" r="2"/></g>
<path d="M-24 -64 q24 -8 48 0" stroke="#f3e2b8" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
${umb('M14 -76 Q40 -60 36 -30 Q32 -2 16 0 H8 Q30 -30 14 -76 Z', 0.15)}
<ellipse cx="0" cy="-92" rx="16" ry="4" fill="#8f4a2a"/><ellipse cx="0" cy="-91" rx="12" ry="2.5" fill="#5b3a23"/>
${lum(-24, -64, 4, 9, 0.35, 25)}`),

  '🪙': P('monedă', 'mana', 10, 100, () => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? 9 : 20;
      p.push(`${r1(Math.cos(a) * rr)},${r1(-50 + Math.sin(a) * rr)}`);
    }
    return `<circle cx="3" cy="-49" r="46" fill="#c9962e"/><circle cx="0" cy="-50" r="46" fill="#e8b84a"/><circle cx="0" cy="-50" r="36" fill="none" stroke="#c9962e" stroke-width="3"/>
<polygon points="${p.join(' ')}" fill="#f6d77a" stroke="#c9962e" stroke-width="2" stroke-linejoin="round"/>
<path d="M-30 -66 a34 34 0 0 1 22 -18" stroke="#fff" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }),

  '🌡️': P('termometru', 'perete', 36, 100, () => `<rect x="-15" y="-100" width="30" height="98" rx="14" fill="#c48a56"/>${umb('M5 -100 a14 14 0 0 1 10 14 v70 a14 14 0 0 1 -10 14 z', 0.14)}
<circle cx="0" cy="-92" r="2.5" fill="#7c4e2b"/>
<rect x="-4.5" y="-84" width="9" height="64" rx="4.5" fill="#fff"/><rect x="-2" y="-56" width="4" height="38" fill="#e05a4a"/><circle cx="0" cy="-17" r="8" fill="#e05a4a"/>
<path d="M6 -76 h4 M6 -68 h3 M6 -60 h4 M6 -52 h3 M6 -44 h4 M6 -36 h3 M6 -28 h4" stroke="#5b3a23" stroke-width="1.5"/>
<rect x="-3" y="-82" width="1.6" height="58" fill="#fff" opacity=".8"/><circle cx="-3" cy="-19" r="2" fill="#fff" opacity=".6"/>`),

  '🎭': P('măști de teatru', 'perete', 30, 100, () => {
    const masca = (c, fata) => `<path d="M-22 -30 Q-24 -2 0 6 Q24 -2 22 -30 Q0 -38 -22 -30 Z" fill="${c}"/><path d="M8 -33 Q22 -32 22 -30 Q24 -2 0 6 Q16 -10 8 -33 Z" fill="#000" opacity=".12"/>${fata}`;
    const vesel = `<path d="M-15 -20 q5 -7 10 0 M5 -20 q5 -7 10 0" stroke="#5b3a23" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-10 -8 q10 12 20 0 Z" fill="#5b3a23"/>${obraji(13, -12, 3.5)}`;
    const trist = `<path d="M-15 -18 q5 4 10 0 M5 -18 q5 4 10 0" stroke="#2f4a85" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-7 -4 q7 -6 14 0" stroke="#2f4a85" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<path d="M-26 -82 Q0 -102 26 -82" stroke="#e07a6a" stroke-width="2.5" fill="none"/>
<g transform="translate(18 -52) rotate(14)">${masca('#8aa6e0', trist)}</g><g transform="translate(-16 -44) rotate(-12)">${masca('#f2c46d', vesel)}</g>
<path d="M-34 -70 q4 -8 14 -10" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
  }),

  // ------------------------------------------------------------------ altele
  '🎃': P('dovleac', 'jos', 42, 92, () => `${um(58, 7)}
<ellipse cx="-38" cy="-36" rx="22" ry="33" fill="#d9712c"/><ellipse cx="38" cy="-36" rx="22" ry="33" fill="#c9682a"/>
<ellipse cx="-20" cy="-38" rx="24" ry="37" fill="#e8823a"/><ellipse cx="20" cy="-38" rx="24" ry="37" fill="#de7a34"/>
<ellipse cx="0" cy="-39" rx="22" ry="38" fill="#f29445"/>
<path d="M-6 -72 Q-2 -40 -6 -6" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/>
<path d="M30 -64 Q48 -40 34 -8" stroke="#000" stroke-width="6" fill="none" opacity=".08"/>
<path d="M-4 -74 Q-6 -86 2 -92 L8 -88 Q2 -82 4 -74 Z" fill="#6b8e3d"/>
<path d="M4 -78 Q20 -96 36 -84 Q24 -70 4 -78 Z" fill="#5d9e4e"/><path d="M8 -79 Q22 -86 32 -84" stroke="#3f7a3a" stroke-width="1.4" fill="none"/>
<path d="M-6 -78 q-12 -2 -12 -10 q0 -6 6 -4" stroke="#5d9e4e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
${lum(-12, -62, 5, 10, 0.3, 15)}`),

  '🍼': P('biberon', 'mana', 18, 100, () => `<path d="M-14 -78 Q-14 -92 0 -98 Q14 -92 14 -78 Z" fill="#f2d6a8"/><ellipse cx="-4" cy="-88" rx="2.5" ry="4" fill="#fff" opacity=".5"/>
<rect x="-20" y="-80" width="40" height="11" rx="3" fill="#8fd0c8"/><rect x="-20" y="-80" width="40" height="3" rx="1.5" fill="#fff" opacity=".4"/>
<rect x="-18" y="-70" width="36" height="70" rx="10" fill="#e4f2f8"/><path d="M-18 -42 H18 V-10 A10 10 0 0 1 8 0 H-8 A10 10 0 0 1 -18 -10 Z" fill="#fffdf6"/>
<path d="M8 -60 h6 M8 -50 h6 M8 -40 h6 M8 -30 h6 M8 -20 h6" stroke="#8fd0c8" stroke-width="1.8" stroke-linecap="round"/>
<rect x="-13" y="-64" width="5" height="56" rx="2.5" fill="#fff" opacity=".7"/>`),

  '🧴': P('sticlă de șampon', 'mana', 20, 100, () => `<path d="M10 -86 H22 Q26 -86 26 -82" stroke="#fbf6ee" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="-10" y="-92" width="22" height="10" rx="2" fill="#fbf6ee"/><rect x="-7" y="-82" width="14" height="12" fill="#fbf6ee"/>
<rect x="-22" y="-72" width="44" height="72" rx="13" fill="#8fd0c8"/>${umb('M10 -72 a13 13 0 0 1 12 13 v46 a13 13 0 0 1 -13 13 h-2 q10 -36 3 -72 z', 0.13)}
<rect x="-16" y="-54" width="32" height="34" rx="4" fill="#fbf6ee"/>
<circle cx="0" cy="-35" r="9" fill="#e05a4a"/><path d="M0 -44 q1 -4 3 -6" stroke="#7c4e2b" stroke-width="1.6" fill="none"/><ellipse cx="5" cy="-46" rx="4" ry="2" fill="#5d9e4e" transform="rotate(-25 5 -46)"/>
<circle cx="-3" cy="-38" r="2.2" fill="#fff" opacity=".6"/><rect x="-17" y="-68" width="4" height="62" rx="2" fill="#fff" opacity=".3"/>`),

  '🔋': P('baterie', 'mana', 16, 94, () => `<rect x="-9" y="-94" width="18" height="10" rx="2.5" fill="#c9d3de"/>
<rect x="-22" y="-86" width="44" height="86" rx="9" fill="#5b6475"/>${umb('M10 -86 h3 a9 9 0 0 1 9 9 v68 a9 9 0 0 1 -9 9 h-3 z', 0.15)}
<rect x="-15" y="-78" width="30" height="70" rx="4" fill="#3a4152"/>
<rect x="-12" y="-32" width="24" height="20" rx="3" fill="#8fd46a"/><rect x="-12" y="-54" width="24" height="18" rx="3" fill="#8fd46a"/><rect x="-12" y="-74" width="24" height="16" rx="3" fill="#8fd46a" opacity=".35" class="il-clipeste"/>
<rect x="-19" y="-82" width="4" height="74" rx="2" fill="#fff" opacity=".25"/>`),

  '🎏': P('zmeu-pește', 'jos', 100, 104, () => `<path d="M0 0 Q-6 -40 18 -62" stroke="#9c8a70" stroke-width="1.6" fill="none"/>
<path d="M-4 -24 l-4 -3 l1 6 Z M-4 -24 l4 -4 l1 6 Z M-2 -44 l-4 -3 l1 6 Z M-2 -44 l4 -4 l1 6 Z" fill="#e07a6a"/>
<g class="il-pluteste"><path d="M40 -80 q14 -6 22 4 q8 10 20 4 M40 -74 q14 4 18 14 q6 10 18 8" stroke="#8aa6e0" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M44 -78 q12 0 16 -6" stroke="#f2c46d" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-14 -78 Q-8 -98 18 -96 Q34 -94 42 -84 L52 -94 L50 -76 L54 -60 L42 -70 Q30 -58 14 -60 Q-10 -62 -14 -78 Z" fill="#e07a6a"/>
<path d="M2 -88 q4 6 0 12 M14 -92 q5 8 0 16 M26 -90 q5 8 0 14" stroke="#f2c46d" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-12 -72 Q10 -62 40 -72" stroke="#fff" stroke-width="2.5" fill="none" opacity=".45" stroke-linecap="round"/>
<circle cx="-4" cy="-82" r="5" fill="#fff"/><circle cx="-5" cy="-82" r="3" fill="#2a1a10"/><circle cx="-4" cy="-83.2" r="1" fill="#fff"/>
<ellipse cx="-8" cy="-75" rx="3" ry="2" fill="#f8b0a0" opacity=".8"/></g>`),

  '🎐': P('clopoței de vânt', 'perete', 40, 104, () => {
    const clopot = (x, y, c) => `<line x1="${x}" y1="-80" x2="${x}" y2="${y - 16}" stroke="#b8a888" stroke-width="1.4"/><path d="M${x - 10} ${y} Q${x - 9} ${y - 18} ${x} ${y - 18} Q${x + 9} ${y - 18} ${x + 10} ${y} Z" fill="${c}"/><rect x="${x - 11.5}" y="${y - 2}" width="23" height="4" rx="2" fill="${nuanta(c, -0.2)}"/><circle cx="${x}" cy="${y + 4}" r="2.4" fill="${nuanta(c, -0.3)}"/><ellipse cx="${x - 4}" cy="${y - 10}" rx="2" ry="4" fill="#fff" opacity=".5"/>`;
    return `<line x1="0" y1="-104" x2="0" y2="-82" stroke="#b8a888" stroke-width="1.4"/><circle cx="0" cy="-102" r="2.5" fill="none" stroke="#a9b8c6" stroke-width="1.5"/>
<ellipse cx="0" cy="-80" rx="26" ry="5" fill="#a36a3d"/><ellipse cx="0" cy="-81" rx="26" ry="4" fill="#c48a56"/>
${clopot(-18, -40, '#f2c46d')}${clopot(18, -44, '#6fa8a0')}${clopot(0, -56, '#e07a6a')}
<line x1="0" y1="-52" x2="0" y2="-32" stroke="#b8a888" stroke-width="1.2"/><path d="M-6 -32 h12 l-1 28 l-5 -5 l-5 5 Z" fill="#8aa6e0"/><path d="M-6 -32 h12 v3 h-12 Z" fill="#5f7fc0"/>`;
  }),

  '🪭': P('evantai', 'mana', 20, 64, () => {
    const n = 9;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI + (i * Math.PI) / n;
      const a1 = Math.PI + ((i + 1) * Math.PI) / n;
      const pt = (a, r) => `${r1(Math.cos(a) * r)},${r1(-8 + Math.sin(a) * r)}`;
      s += `<polygon points="${pt(a0, 12)} ${pt(a0, 54)} ${pt(a1, 54)} ${pt(a1, 12)}" fill="${i % 2 ? '#e07a6a' : '#ea9488'}"/>`;
    }
    return `<path d="M-4 -8 L-8 2 M4 -8 L8 2" stroke="#7c4e2b" stroke-width="3" stroke-linecap="round"/>${s}
<path d="M-54 -8 A54 54 0 0 1 54 -8" stroke="#f2c46d" stroke-width="3" fill="none"/>
${floare(-20, -38, 4, '#fbf6ee')}${floare(14, -42, 3.5, '#fbf6ee')}<g fill="#7fb38f"><ellipse cx="-6" cy="-34" rx="5" ry="2" transform="rotate(-20 -6 -34)"/><ellipse cx="26" cy="-30" rx="4" ry="2" transform="rotate(30 26 -30)"/></g>
<circle cx="0" cy="-8" r="4" fill="#c9962e"/><circle cx="-1" cy="-9" r="1.4" fill="#fff" opacity=".7"/>`;
  }),

  '🪢': P('frânghie', 'jos', 16, 46, () => `${um(46, 5)}
<path d="M26 -10 q16 0 22 6" stroke="#e07a6a" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-12" rx="38" ry="11" fill="none" stroke="#d0574a" stroke-width="8"/><ellipse cx="0" cy="-12" rx="38" ry="11" fill="none" stroke="#f3a596" stroke-width="2.5" stroke-dasharray="3 5"/>
<ellipse cx="0" cy="-21" rx="28" ry="8" fill="none" stroke="#e07a6a" stroke-width="8"/><ellipse cx="0" cy="-21" rx="28" ry="8" fill="none" stroke="#f6b6a8" stroke-width="2.5" stroke-dasharray="3 5"/>
<ellipse cx="0" cy="-29" rx="18" ry="5.5" fill="none" stroke="#ea8a7a" stroke-width="7.5"/><ellipse cx="0" cy="-29" rx="18" ry="5.5" fill="none" stroke="#f8c3b8" stroke-width="2.3" stroke-dasharray="3 5"/>
<path d="M-10 -34 q-14 -8 -6 -12" stroke="#ea8a7a" stroke-width="7" fill="none" stroke-linecap="round"/>`),
};

// Lupa întoarsă spre dreapta, cu mâner albastru (🔎).
piese['🔎'] = { ...piese['🔍'], nume: 'lupă (spre dreapta)', desen: (o) => `<g transform="scale(-1 1)">${piese['🔍'].desen({ ...(o || {}), coada: '#3e6fb0' })}</g>` };

export default piese;

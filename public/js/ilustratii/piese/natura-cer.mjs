// 🌙 Piesele de natură și de cer ale ilustrațiilor: luna și fazele ei, stelele, soarele, norii, vremea, planetele
// (tip 'cer', desenate centrat în 0,0, cam 30–40 unități lățime) și copacii, florile, frunzele, pietrele, focul,
// apa și zăpada (tip 'obiect', loc 'jos', cu baza în 0,0). Stilul e cel din README.md (aceeași carte ca mostra).
import { ochi, gura, obraji, umbra, uid } from '../baza.mjs';
import { brad, lunaDesen } from '../desen.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

/** Un halou moale, rotund (gradient cu id unic). */
function halou(r, c = '#fff3c4', op = 0.7, cx = 0, cy = 0, cls = '') {
  const g = uid('nh');
  return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity="${Math.round(op * 100) / 100}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle${cls ? ` class="${cls}"` : ''} cx="${cx}" cy="${cy}" r="${r1(r)}" fill="url(#${g})"/>`;
}

// ---------------------------------------------------------------- stele și sclipiri
function puncteStea(R, ri, x = 0, y = 0, n = 5) {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rr = i % 2 ? ri : R;
    p.push(`${r1(x + Math.cos(a) * rr)},${r1(y + Math.sin(a) * rr)}`);
  }
  return p;
}
/** Steaua rotunjoară, cu fațetele din dreapta puțin mai închise (ca o stea de hârtie). */
function steaRot(R, x = 0, y = 0, c = '#ffd95a', u = '#e9a93a') {
  const p = puncteStea(R, R * 0.5, x, y);
  return `<polygon points="${p.join(' ')}" fill="${c}" stroke="${c}" stroke-width="${r1(R * 0.26)}" stroke-linejoin="round"/>`
    + `<polygon points="${x},${y} ${p.slice(0, 6).join(' ')}" fill="${u}" opacity=".35"/>`
    + `<ellipse cx="${r1(x - R * 0.28)}" cy="${r1(y - R * 0.2)}" rx="${r1(R * 0.16)}" ry="${r1(R * 0.24)}" fill="#fff" opacity=".55" transform="rotate(30 ${r1(x - R * 0.28)} ${r1(y - R * 0.2)})"/>`;
}
/** O sclipire cu patru colțuri (ca la ✨). */
function sclipire(R, x, y, c = '#ffe27a', intarziere = 0) {
  const k = r1(R * 0.14);
  const d = `M${x} ${r1(y - R)} Q${r1(x + k)} ${r1(y - k)} ${r1(x + R)} ${y} Q${r1(x + k)} ${r1(y + k)} ${x} ${r1(y + R)} Q${r1(x - k)} ${r1(y + k)} ${r1(x - R)} ${y} Q${r1(x - k)} ${r1(y - k)} ${x} ${r1(y - R)}Z`;
  return `<g class="il-clipeste" style="animation-delay:${intarziere}s"><path d="${d}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r1(R * 0.22)}" fill="#fffbe6"/></g>`;
}

// ---------------------------------------------------------------- luna
/** Semiluna: discul (R) din care s-a „mușcat” cu un alt cerc (dx, dy, r). */
function semiluna(R, dx, dy, r) {
  const d = Math.hypot(dx, dy);
  const a = (R * R - r * r + d * d) / (2 * d);
  const h = Math.sqrt(R * R - a * a);
  const ux = dx / d;
  const uy = dy / d;
  const p1 = `${r1(ux * a - uy * h)} ${r1(uy * a + ux * h)}`;
  const p2 = `${r1(ux * a + uy * h)} ${r1(uy * a - ux * h)}`;
  return `M${p1} A${R} ${R} 0 1 1 ${p2} A${r} ${r} 0 0 0 ${p1}Z`;
}
const LUNA = '#fff4cc';
/** Semiluna aurie cu partea luminoasă dinăuntru (tăiată după forma ei, ca să nu iasă pe margini). */
function semilunaLuminata(d, dLum, tr) {
  const cl = uid('nl');
  return `<clipPath id="${cl}"><path d="${d}"/></clipPath><path d="${d}" fill="#ffe59a"/><path d="${dLum}" fill="${LUNA}" opacity=".85" transform="${tr}" clip-path="url(#${cl})"/>`;
}
const CRATER = '#f1dfa4';
/** Luna într-o fază: f = cât din disc e luminat (0 lună nouă … 1 lună plină), stanga = luminată pe stânga. */
function fazaLunii(f, stanga = false) {
  const R = 15;
  const rx = r1(R * Math.abs(1 - 2 * f));
  const lit = `M0 ${-R} A${R} ${R} 0 0 1 0 ${R} A${rx} ${R} 0 0 ${f < 0.5 ? 0 : 1} 0 ${-R}Z`;
  const cl = uid('nl');
  const cratere = `<circle cx="5" cy="-4" r="2.6" fill="${CRATER}"/><circle cx="9" cy="5" r="1.8" fill="${CRATER}"/><circle cx="-4" cy="6" r="2.2" fill="${CRATER}"/><circle cx="-6" cy="-6" r="1.4" fill="${CRATER}"/>`;
  return `${halou(R * (1.4 + 1.3 * f), '#fff3c4', 0.35 + 0.35 * f, 0, 0, 'il-clipeste')}
<circle r="${R}" fill="#34477f"/><circle cx="-4" cy="5" r="2.4" fill="#2c3d70"/><circle cx="5" cy="-5" r="2" fill="#2c3d70"/><circle r="${R}" fill="none" stroke="#fff7d6" stroke-width=".8" opacity=".3"/>
<g${stanga ? ' transform="scale(-1 1)"' : ''}><clipPath id="${cl}"><path d="${lit}"/></clipPath><path d="${lit}" fill="${LUNA}"/><g clip-path="url(#${cl})">${cratere}<path d="M4 -13 a14 14 0 0 1 9 9" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/></g></g>`;
}
/** Semiluna cu față somnoroasă (🌛), convexă pe stânga. */
function lunaCuFata() {
  return `${halou(34, '#fff3c4', 0.6, -6, 0, 'il-clipeste')}<g class="il-pluteste">
${semilunaLuminata(semiluna(17, 9, 0, 14), semiluna(13, 8, -1, 11.5), 'translate(-2.5 -0.5)')}
<path d="M-13.5 -4 q2.6 2.4 5.2 0" stroke="#8a5a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="-12.5" cy="2.5" rx="2.6" ry="1.7" fill="#e78a7a" opacity=".5"/><path d="M-10 6 q2 1.8 4 -0.4" stroke="#8a5a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`;
}

// ---------------------------------------------------------------- soarele și norii
function soare(r = 13, x = 0, y = 0, raze = 12, cuHalou = true) {
  let rz = '';
  for (let i = 0; i < raze; i++) {
    const a = (i * 2 * Math.PI) / raze;
    const l = i % 2 ? r + 5.5 : r + 8.5;
    rz += `<path d="M${r1(x + Math.cos(a) * (r + 3))} ${r1(y + Math.sin(a) * (r + 3))} L${r1(x + Math.cos(a) * l)} ${r1(y + Math.sin(a) * l)}"/>`;
  }
  return `${cuHalou ? halou(r * 2.5, '#ffe58a', 0.55, x, y) : ''}<g class="il-clipeste" stroke="#ffc54a" stroke-width="${r1(r * 0.28)}" stroke-linecap="round">${rz}</g>
<circle cx="${x}" cy="${y}" r="${r}" fill="#ffcf4a"/><circle cx="${r1(x - r * 0.1)}" cy="${r1(y - r * 0.1)}" r="${r1(r * 0.8)}" fill="#ffe07a"/><ellipse cx="${r1(x - r * 0.38)}" cy="${r1(y - r * 0.4)}" rx="${r1(r * 0.22)}" ry="${r1(r * 0.14)}" fill="#fff" opacity=".5" transform="rotate(-35 ${r1(x - r * 0.38)} ${r1(y - r * 0.4)})"/>`;
}
const PUFI = [[-13, 1, 9], [1, -5, 12], [14, 1, 8.5]];
/** Norul pufos (44 lat, baza la y 10), cu burta mai închisă și o pată de lumină. */
function norPufos(c = '#f7f9fd', u = '#c9d3e8', s = 1, x = 0, y = 0) {
  const forma = (fill, dx, dy) => `<g fill="${fill}"${dx || dy ? ` transform="translate(${dx} ${dy})"` : ''}>${PUFI.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}<rect x="-22" y="0" width="44.5" height="10" rx="5"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${forma(u, 1.5, 2)}${forma(c, 0, 0)}<ellipse cx="-3" cy="-10" rx="6" ry="3" fill="#fff" opacity=".7"/><ellipse cx="-15" cy="-3" rx="3.5" ry="2" fill="#fff" opacity=".6"/></g>`;
}
const picatura = (x, y, s = 1, c = '#7fb6ee') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -5 C1.5 -2.5 3.5 -0.5 3.5 1.5 A3.5 3.5 0 0 1 -3.5 1.5 C-3.5 -0.5 -1.5 -2.5 0 -5Z" fill="${c}"/>`;
const fulgMic = (x, y, r = 2.6) => `<path d="M${x} ${r1(y - r)} V${r1(y + r)} M${r1(x - r * 0.87)} ${r1(y - r / 2)} L${r1(x + r * 0.87)} ${r1(y + r / 2)} M${r1(x - r * 0.87)} ${r1(y + r / 2)} L${r1(x + r * 0.87)} ${r1(y - r / 2)}"/>`;

// ---------------------------------------------------------------- Pământul
const USCAT = {
  '🌍': 'M-6 -15 q5 -2 9 1 q4 -1 7 2 q-3 3 -7 3 q-3 1 -5 4 q-4 -1 -6 -4 q-1 -3 2 -6z M-8 -3 q6 -2 11 0 q5 1 6 5 q-2 4 -4 6 q-2 5 -3 9 q-3 0 -4 -5 q-1 -4 -4 -7 q-3 -4 -2 -8z',
  '🌎': 'M-15 -8 q4 -6 11 -6 q5 0 5 3 q-4 2 -5 6 q-2 2 -5 1 q-2 3 0 5 q-4 -1 -6 -4 q-2 -2 0 -5z M-2 3 q5 -1 8 2 q2 3 0 6 q-2 3 -3 7 q-3 -1 -3 -5 q-3 -4 -2 -10z',
  '🌏': 'M-10 -13 q6 -4 14 -2 q6 1 9 5 q-1 4 -5 4 q-2 3 -1 6 q-3 1 -5 -2 q-4 1 -6 -2 q-4 0 -6 -3 q-1 -4 0 -6z M3 6 q5 -2 9 1 q1 4 -3 6 q-5 1 -7 -2 q-1 -3 1 -5z',
};
function pamant(em) {
  const R = 15;
  const cl = uid('np');
  return `${halou(R * 1.7, '#9fd0ff', 0.45)}<clipPath id="${cl}"><circle r="${R}"/></clipPath>
<circle r="${R}" fill="#4f97dc"/><g clip-path="url(#${cl})"><path d="${USCAT[em]}" fill="#6cbb68"/><path d="${USCAT[em]}" fill="#4f9a55" transform="translate(1.2 1.2)" opacity=".5"/>
<path d="M-12 -6 q3 -2 6 0 M2 9 q4 -2 8 0 M6 -10 q3 -1.5 6 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".75"/>
<path d="${semiluna(R, -5, -5, R)}" fill="#1d2f63" opacity=".25"/></g>
<ellipse cx="-6" cy="-8" rx="4" ry="2.4" fill="#fff" opacity=".45" transform="rotate(-35 -6 -8)"/>`;
}

// ---------------------------------------------------------------- plante (ajutoare)
/** O frunză ascuțită care pornește din (x,y) spre unghiul ang (grade; -90 = în sus). */
const frunza = (x, y, ang, l, c, nerv = '') => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 0 q${r1(l / 2)} ${r1(-l * 0.42)} ${l} 0 q${r1(-l / 2)} ${r1(l * 0.42)} ${-l} 0z" fill="${c}"/>${nerv ? `<path d="M${r1(l * 0.1)} 0 h${r1(l * 0.75)}" stroke="${nerv}" stroke-width=".9" opacity=".6"/>` : ''}</g>`;
/** Petale în cerc, în jurul lui (0,0). */
const petale = (n, dist, rx, ry, c, rot = 0) => Array.from({ length: n }, (_, i) => `<ellipse cy="${-dist}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r1(rot + (i * 360) / n)})"/>`).join('');
/** Petale-capsulă (o singură linie groasă, cu capete rotunde), de la raza a la raza b. */
function capsule(n, a, b, w, c, rot = 0) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const u = ((rot + (i * 360) / n) * Math.PI) / 180;
    d += `M${r1(Math.sin(u) * a)} ${r1(-Math.cos(u) * a)}L${r1(Math.sin(u) * b)} ${r1(-Math.cos(u) * b)}`;
  }
  return `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
}
const tulpina = (d, c = '#4f8f45', w = 2.4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
/** Frunza de arțar (în sus, centrată în 0,0, cam 22 înaltă). */
const ARTAR = (() => {
  const dr = [[0, -11], [2, -7], [4.6, -8.6], [4, -4], [8.2, -5.6], [6.6, -2], [10, -1], [6, 1.6], [6.6, 4.2], [2.4, 2.6], [0.8, 4.6]];
  const st = dr.slice(1, -1).reverse().map(([x, y]) => [-x, y]);
  return `M${dr.map((p) => p.join(' ')).join(' L')} L-0.8 4.6 L${st.map((p) => p.join(' ')).join(' L')}Z`;
})();
const frunzaArtar = (x, y, ang, s, c, u) => `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="${ARTAR}" fill="${c}" stroke="${c}" stroke-width="1" stroke-linejoin="round"/><path d="M0 9 V-7 M0 1 L5 -3 M0 1 L-5 -3" stroke="${u}" stroke-width="1" fill="none" stroke-linecap="round"/></g>`;
/** O frunză ovală căzută (pentru grămăjoara de toamnă). */
const frunzaCazuta = (x, y, ang, l, c, u) => `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M${-l} 0 q${l} ${r1(-l * 0.62)} ${2 * l} 0 q${-l} ${r1(l * 0.62)} ${-2 * l} 0z" fill="${c}"/><path d="M${r1(-l * 0.8)} 0 H${r1(l * 0.9)}" stroke="${u}" stroke-width="1" opacity=".7"/></g>`;
/** Cubul de gheață, în perspectivă; baza (colțul din față) în (x,y). */
function cub(x, y, s) {
  const k = r1(s * 0.87);
  const h = r1(s / 2);
  return `<path d="M${x} ${y} l${-k} ${-h} v${-s} l${k} ${h}z" fill="#b9def5" opacity=".95"/><path d="M${x} ${y} l${k} ${-h} v${-s} l${-k} ${h}z" fill="#93c8ea" opacity=".95"/><path d="M${x} ${y - s} l${-k} ${-h} l${k} ${-h} l${k} ${h}z" fill="#e6f5ff"/>`
    + `<path d="M${r1(x - k * 0.7)} ${r1(y - s * 1.1)} l${r1(k * 0.5)} ${r1(-h * 0.5)} M${r1(x - k * 0.75)} ${r1(y - s * 0.75)} v${r1(-s * 0.35)}" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".85"/>`;
}
/** Omul de zăpadă. */
function omZapada(cuFulgi = false) {
  const fulgi = cuFulgi ? `<g class="il-pluteste" stroke="#b7c9e6" stroke-width="1.2" stroke-linecap="round">${fulgMic(-30, -70, 3)}${fulgMic(28, -84, 2.6)}${fulgMic(34, -40, 2.2)}${fulgMic(-34, -30, 2.4)}</g>` : '';
  return `${umbra(30, 5)}<ellipse cy="-1" rx="34" ry="5" fill="#eef3fb"/>
<path d="M-17 -56 L-34 -70 M-29 -66 l-1 -7 M17 -56 L33 -74 M28 -69 l6 -2" stroke="#7c4e2b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<circle cy="-25" r="25" fill="#f7f9fd"/><path d="M25 -25 a25 25 0 0 1 -44 16 a24 22 0 0 0 44 -16z" fill="#c4d3ea" opacity=".7"/>
<circle cy="-62" r="17" fill="#f7f9fd"/><path d="M17 -62 a17 17 0 0 1 -30 11 a16 14 0 0 0 30 -11z" fill="#c4d3ea" opacity=".7"/>
<circle cy="-34" r="2.6" fill="#3a3a48"/><circle cy="-22" r="2.6" fill="#3a3a48"/><circle cy="-10" r="2.6" fill="#3a3a48"/>
<path d="M-14 -50 q14 6 28 0 l0 5 q-14 6 -28 0z" fill="#e07a6a"/><path d="M5 -46 l2 16 l6 -1 l-2 -15z" fill="#e07a6a"/><path d="M6 -40 h6 M7 -35 h6" stroke="#f2c46d" stroke-width="1.6"/>
${ochi(6, -64, { r: 2.4, culoare: '#3a3a48' })}<path d="M0 -60 l11 2.6 l-11 2z" fill="#f08a3c" stroke="#f08a3c" stroke-width="1" stroke-linejoin="round"/>
${obraji(10.5, -57, 4)}<path d="M-5 -54 q5 3.6 10 0" stroke="#3a3a48" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-15 -74 q2 -15 15 -15 q13 0 15 15z" fill="#8aa6e0"/><path d="M-6 -86 q-4 5 -3 12 M5 -87 q3 5 3 13" stroke="#a5bbea" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="-17" y="-77" width="34" height="6" rx="3" fill="#6f8cc8"/><circle cy="-91" r="5" fill="#fff"/>${fulgi}`;
}

// ---------------------------------------------------------------- piesele
const CER = (nume, desen) => ({ nume, tip: 'cer', h: 40, desen });
const JOS = (nume, h, desen) => ({ nume, tip: 'obiect', loc: 'jos', h, desen });

export default {
  // -------------------------------------------------- luna
  '🌙': CER('lună', () => `${halou(36, '#fff1bf', 0.75, -5, 3, 'il-clipeste')}<g class="il-pluteste">
${semilunaLuminata(semiluna(16, 8, -6, 14), semiluna(12.5, 7.5, -5.6, 11.6), 'translate(-2 1.5)')}
<circle cx="-9" cy="6" r="2" fill="#f3d58a" opacity=".7"/><circle cx="-11.5" cy="-1" r="1.3" fill="#f3d58a" opacity=".7"/><circle cx="-4" cy="10.5" r="1.2" fill="#f3d58a" opacity=".7"/>
<path d="M-13 -5 a14 14 0 0 0 3 14" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/></g>`),
  '🌕': CER('lună plină', () => lunaDesen(0, 0, 15)),
  '🌑': CER('lună nouă', () => `${halou(26, '#b8c6f0', 0.18)}<circle r="15" fill="#2a3b6c"/><circle cx="-4" cy="5" r="2.6" fill="#22325e"/><circle cx="5" cy="-5" r="2.2" fill="#22325e"/><circle cx="7" cy="7" r="1.4" fill="#22325e"/><circle r="15" fill="none" stroke="#c9d4f5" stroke-width="1" opacity=".45"/><path d="M-10 -10 a14 14 0 0 1 9 -4" stroke="#c9d4f5" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".4"/>`),
  '🌒': CER('lună în creștere (o felie)', () => fazaLunii(0.25)),
  '🌓': CER('primul pătrar', () => fazaLunii(0.5)),
  '🌔': CER('lună aproape plină', () => fazaLunii(0.78)),
  '🌖': CER('lună în descreștere', () => fazaLunii(0.78, true)),
  '🌗': CER('ultimul pătrar', () => fazaLunii(0.5, true)),
  '🌘': CER('lună în descreștere (o felie)', () => fazaLunii(0.25, true)),
  '🌛': CER('semilună cu față', () => lunaCuFata()),
  '🌜': CER('semilună cu față', () => `<g transform="scale(-1 1)">${lunaCuFata()}</g>`),

  // -------------------------------------------------- stele
  '⭐': CER('stea', () => `${halou(30, '#ffe98a', 0.6)}<g class="il-clipeste">${steaRot(15)}</g>`),
  '🌟': CER('stea strălucitoare', () => `${halou(34, '#fff2b0', 0.85)}<g class="il-clipeste"><path d="M0 -26 V26 M-26 0 H26" stroke="#fff6c8" stroke-width="1.6" stroke-linecap="round" opacity=".8"/><path d="M-13 -13 L13 13 M-13 13 L13 -13" stroke="#fff6c8" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>${steaRot(14, 0, 0, '#ffe066', '#f0b43a')}</g>${sclipire(4, 18, -16, '#fff2b0', 0.8)}${sclipire(3, -19, 15, '#fff2b0', 1.6)}`),
  '✨': CER('sclipici', () => `${halou(28, '#fff2b0', 0.4, -3, 2)}${sclipire(14, -5, 3, '#ffe27a')}${sclipire(8, 12, -11, '#fff0a8', 1.1)}${sclipire(5.5, 13, 12, '#ffd96b', 2.1)}<circle cx="-16" cy="-12" r="1.4" fill="#fff6c8" opacity=".8"/>`),
  '💫': CER('stea care se învârte', () => `<path d="M-15 9 A17 10 -18 1 1 13 -9" stroke="#ffd96b" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-9 6 A10 6 -18 1 1 7 -6" stroke="#ffe9a0" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".45"/>${halou(16, '#fff2b0', 0.7, 13, -9)}<g class="il-clipeste">${steaRot(8, 13, -9)}</g><circle cx="-17" cy="10" r="1.6" fill="#ffe9a0" opacity=".6"/><circle cx="-12" cy="14" r="1" fill="#ffe9a0" opacity=".5"/>`),
  '🌠': CER('stea căzătoare', () => {
    const g = uid('nc');
    return `<defs><linearGradient id="${g}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></linearGradient></defs>
<path d="M-15 6 L24 -20 L-9 14z" fill="url(#${g})"/><path d="M-12 2 L18 -22 M-6 14 L22 -10" stroke="url(#${g})" stroke-width="1.4" stroke-linecap="round"/>${halou(18, '#ffe98a', 0.7, -11, 11)}<g class="il-clipeste">${steaRot(8.5, -11, 11)}</g>`;
  }),
  '☄️': CER('cometă', () => {
    const g = uid('nc');
    return `<defs><linearGradient id="${g}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".9"/><stop offset="1" stop-color="#a9c8ff" stop-opacity="0"/></linearGradient></defs>
<path d="M-16 4 Q2 -16 24 -22 Q14 -6 22 2 Q6 2 -4 16z" fill="url(#${g})"/><path d="M-10 4 Q6 -10 22 -14 M-6 10 Q8 0 24 -4" stroke="#eaf4ff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".6"/>
${halou(18, '#dff0ff', 0.8, -10, 10)}<g class="il-pluteste"><circle cx="-10" cy="10" r="7" fill="#eef6ff"/><circle cx="-11.5" cy="8.5" r="4.5" fill="#fff"/><circle cx="-7" cy="12.5" r="1.4" fill="#c9dcf2"/></g>`;
  }),

  // -------------------------------------------------- soarele, norii, vremea
  '☀️': CER('soare', () => soare(14)),
  '🌞': CER('soare zâmbitor', () => `${soare(15)}${ochi(5, -2, { r: 2, culoare: '#8a4a1a' })}${obraji(9, 4, 4)}${gura(4, { l: 4, culoare: '#8a4a1a' })}`),
  '☁️': CER('nor', () => `<g class="il-pluteste">${norPufos()}</g>`),
  '⛅': CER('soare după nor', () => `${soare(11, 7, -7)}<g class="il-pluteste">${norPufos('#f7f9fd', '#c9d3e8', 0.78, -4, 6)}</g>`),
  '🌤️': CER('soare cu un norișor', () => `${soare(13, 4, -5)}<g class="il-pluteste">${norPufos('#f7f9fd', '#c9d3e8', 0.52, -11, 11)}</g>`),
  '🌥️': CER('nori peste soare', () => `${soare(10, -11, -9, 10)}<g class="il-pluteste">${norPufos('#e9edf5', '#b7c2d8', 0.95, 1, 3)}</g>`),
  '🌧️': CER('nor cu ploaie', () => `<g class="il-pluteste">${norPufos('#c9d2e4', '#9aa8c4', 0.9, 0, -4)}</g><g class="il-clipeste">${picatura(-12, 15)}${picatura(1, 18)}${picatura(14, 15)}</g><g class="il-clipeste" style="animation-delay:1.4s">${picatura(-6, 24, 0.8)}${picatura(8, 26, 0.8)}</g>`),
  '🌨️': CER('nor cu ninsoare', () => `<g class="il-pluteste">${norPufos('#e6ebf4', '#b3c0d8', 0.9, 0, -4)}</g><g class="il-clipeste" stroke="#fff" stroke-width="1.2" stroke-linecap="round">${fulgMic(-12, 15)}${fulgMic(2, 19)}${fulgMic(15, 14)}</g><g class="il-clipeste" style="animation-delay:1.4s" fill="#fff"><circle cx="-5" cy="25" r="1.5"/><circle cx="9" cy="26" r="1.3"/><circle cx="-16" cy="23" r="1.1"/></g>`),
  '❄️': CER('fulg de zăpadă', () => {
    let b = '';
    for (let i = 0; i < 6; i++) b += `<g transform="rotate(${i * 60})"><path d="M0 0 V-16 M0 -7 l-4.5 -4 M0 -7 l4.5 -4 M0 -12 l-3 -2.6 M0 -12 l3 -2.6"/></g>`;
    return `${halou(26, '#cfe8ff', 0.5)}<g class="il-pluteste"><g class="il-clipeste" stroke="#eef7ff" stroke-width="2.4" stroke-linecap="round" fill="none">${b}</g><polygon points="${puncteStea(3.6, 3.6, 0, 0, 3).join(' ')}" fill="#d6ecff"/></g>`;
  }),
  '⚡': CER('fulger', () => `${halou(28, '#fff1a0', 0.5)}<g class="il-clipeste"><path d="M5 -20 L-9 3 H0 L-5 20 L10 -4 H1 L8 -20Z" fill="#ffd95a" stroke="#ffd95a" stroke-width="2.4" stroke-linejoin="round"/><path d="M5 -18 L-6 1 H-1 L6 -18Z" fill="#fff3b0" opacity=".7"/></g>`),
  '🌈': CER('curcubeu', () => {
    const c = ['#ef8a80', '#f5b06b', '#f7d978', '#93cf8e', '#83b2e6', '#b493d9'];
    const arce = c.map((col, i) => { const r = 21 - i * 2.5; return `<path d="M${-r} 10 A${r} ${r} 0 0 1 ${r} 10" stroke="${col}" stroke-width="2.7" fill="none"/>`; }).join('');
    const norisor = (x) => `<g fill="#f7f9fd"><circle cx="${x - 4}" cy="11" r="4.5"/><circle cx="${x + 1}" cy="8" r="5.5"/><circle cx="${x + 6}" cy="11" r="4"/><rect x="${x - 8}" y="10" width="17" height="5" rx="2.5"/></g>`;
    return `<g class="il-pluteste">${arce}${norisor(-17)}${norisor(16)}</g>`;
  }),
  '🪐': CER('planetă', () => {
    const cl = uid('np');
    return `${halou(26, '#ffd9a8', 0.35)}<g transform="rotate(-16)"><ellipse rx="22" ry="6.5" fill="none" stroke="#f3d9a6" stroke-width="3.2" opacity=".8"/>
<clipPath id="${cl}"><circle r="12"/></clipPath><circle r="12" fill="#f2b27a"/><g clip-path="url(#${cl})"><rect x="-13" y="-6" width="26" height="3.5" fill="#e39a63"/><rect x="-13" y="2" width="26" height="2.5" fill="#f6c99a"/><path d="M12 -12 A12 12 0 0 1 -12 12 A14 14 0 0 0 12 -12Z" fill="#b5653a" opacity=".3"/></g>
<path d="M-22 0 A22 6.5 0 0 0 22 0" stroke="#f7e3b8" stroke-width="3.2" fill="none"/></g><ellipse cx="-5" cy="-7" rx="3" ry="1.8" fill="#fff" opacity=".5" transform="rotate(-30 -5 -7)"/>`;
  }),
  '🌍': CER('Pământul', () => pamant('🌍')),
  '🌎': CER('Pământul', () => pamant('🌎')),
  '🌏': CER('Pământul', () => pamant('🌏')),
  '🛰️': CER('satelit', () => {
    const panou = (x) => `<rect x="${x}" y="-5" width="14" height="10" rx="1.2" fill="#5f86c9"/><path d="M${x + 4.7} -5 v10 M${x + 9.3} -5 v10 M${x} 0 h14" stroke="#9cb8e8" stroke-width=".8"/>`;
    return `<g class="il-pluteste"><g transform="rotate(-28)"><path d="M-14 0 H-8 M8 0 H14" stroke="#b7bfcc" stroke-width="1.6"/>${panou(-28)}${panou(14)}
<rect x="-8" y="-7" width="16" height="14" rx="2.5" fill="#e3b34f"/><rect x="-8" y="-7" width="8" height="14" rx="2.5" fill="#f0c86a"/><circle cx="2" cy="-1" r="2.2" fill="#8aa6e0"/>
<path d="M0 -7 V-11" stroke="#b7bfcc" stroke-width="1.4"/><path d="M-5 -11 q5 -6 10 0z" fill="#dfe4ec"/><circle cy="-14" r="1.3" fill="#e07a6a"/></g></g>`;
  }),

  // -------------------------------------------------- copaci
  '🌲': JOS('brad', 160, () => `${umbra(42, 6)}${brad(0, -28.6, 1.43, { culoare: '#2f6a50', umbra: '#1f4a3a', leagana: true })}`),
  '🌳': JOS('copac', 160, () => {
    const c = [[0, -115, 34], [-30, -98, 24], [30, -100, 24], [-20, -132, 24], [20, -134, 24], [0, -140, 20], [-40, -114, 17], [40, -116, 17], [0, -90, 22]];
    return `${umbra(44, 6)}<g class="il-leagana"><path d="M-10 0 Q-5 -40 -6 -76 L-24 -96 L-19 -100 L-4 -86 Q-3 -102 -2 -110 H4 Q6 -98 5 -88 L20 -102 L25 -98 L7 -78 Q6 -40 11 0Z" fill="#7c4e2b"/><path d="M3 0 Q5 -40 4 -78 L7 -78 Q6 -40 11 0Z" fill="#5f3a20" opacity=".5"/>
<g fill="#2f6343">${c.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><g fill="#478b4d">${c.map(([x, y, r]) => `<circle cx="${x - 2}" cy="${y - 3}" r="${r - 4}"/>`).join('')}</g>
<g fill="#6aab5e" opacity=".75"><ellipse cx="-20" cy="-140" rx="8" ry="5"/><ellipse cx="-34" cy="-108" rx="6" ry="4"/><ellipse cx="4" cy="-150" rx="6" ry="3.5"/><ellipse cx="14" cy="-120" rx="5" ry="3"/></g></g>`;
  }),
  '🎄': JOS('brad împodobit', 150, () => {
    const bile = [[-8, -40, '#e07a6a'], [12, -58, '#f2c46d'], [-14, -78, '#8aa6e0'], [6, -96, '#d99ac2'], [20, -30, '#8aa6e0'], [-22, -20, '#f2c46d'], [-2, -120, '#e07a6a'], [16, -82, '#e07a6a']];
    return `${umbra(40, 6)}${brad(0, -25, 1.25, { culoare: '#2f6a50', umbra: '#1f4a3a' })}
<path d="M-17 -88 Q2 -76 16 -96 M-27 -54 Q0 -38 26 -64 M-37 -18 Q0 0 38 -28" stroke="#f2c46d" stroke-width="1.8" fill="none" stroke-dasharray="1 3.5" stroke-linecap="round"/>
${bile.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/><circle cx="${x - 1.1}" cy="${y - 1.1}" r="1.1" fill="#fff" opacity=".6"/>`).join('')}
${halou(14, '#ffe98a', 0.6, 0, -140)}<g class="il-clipeste">${steaRot(7, 0, -140)}</g>`;
  }),
  '🌴': JOS('palmier', 150, () => {
    const fr = (a, oglinda, s, c) => `<g transform="${oglinda ? 'scale(-1 1) ' : ''}rotate(${a}) scale(${s})"><path d="M0 0 Q22 -17 46 2 Q24 -6 0 7Z" fill="${c}"/><path d="M2 2 Q23 -10 45 2" stroke="#2f6a3a" stroke-width="1.2" fill="none" opacity=".6"/><path d="M14 -5 l3 5 M24 -6 l2 5 M33 -4 l1 5" stroke="#e9e2d0" stroke-width="1" opacity=".35"/></g>`;
    return `${umbra(30, 5)}<g class="il-leagana"><path d="M-8 0 Q-4 -60 2 -118 L10 -117 Q4 -60 8 0Z" fill="#a36a3d"/><path d="M3 0 Q5 -60 7 -117 L10 -117 Q4 -60 8 0Z" fill="#7c4e2b" opacity=".5"/>${[16, 36, 56, 76, 96].map((y) => `<path d="M${r1(-7 + y * 0.075)} ${-y} q7 3 ${r1(14 - y * 0.03)} 0" stroke="#7c4e2b" stroke-width="1.6" fill="none"/>`).join('')}
<g transform="translate(6 -118)">${fr(-30, false, 0.9, '#3f8443')}${fr(-30, true, 0.9, '#3f8443')}${fr(-75, false, 0.7, '#4c9450')}${fr(12, false, 1, '#4f9a4e')}${fr(12, true, 1, '#4f9a4e')}${fr(40, false, 0.8, '#5fa857')}${fr(40, true, 0.8, '#5fa857')}
<circle cx="-3.5" cy="5" r="4.5" fill="#7c4e2b"/><circle cx="4" cy="6" r="4.5" fill="#8a5a34"/><circle cx="0" cy="10" r="4" fill="#6c4224"/><circle cx="-4.5" cy="3.5" r="1.3" fill="#fff" opacity=".3"/></g></g>`;
  }),
  '🌵': JOS('cactus', 60, () => `${umbra(22, 4)}<ellipse cy="-1" rx="24" ry="5" fill="#e8cf96"/>
<path d="M-6 -16 h-8 q-6 0 -6 -6 v-10 a3.5 3.5 0 0 1 7 0 v8 h7z M6 -26 h8 q5 0 5 -5 v-12 a3.5 3.5 0 0 0 -7 0 v10 h-6z" fill="#5fa85a"/>
<rect x="-7" y="-58" width="14" height="58" rx="7" fill="#6db865"/><path d="M0 -54 V-4 M-3.5 -52 V-6" stroke="#4e9449" stroke-width="1.2" opacity=".7"/>
<path d="M-6 -50 l-2 -1 M7 -40 l2 -1 M-6 -30 l-2 -1 M7 -18 l2 -1" stroke="#f3e6c4" stroke-width="1" stroke-linecap="round"/>
<g transform="translate(0 -59)">${capsule(5, 1.6, 3.4, 3.6, '#f29ab0')}<circle r="1.8" fill="#ffd95a"/></g>`),

  // -------------------------------------------------- plante și flori
  '🌿': JOS('rămurică verde', 40, () => `<g class="il-leagana">${tulpina('M0 0 Q2 -20 -1 -40', '#4a8a45', 2.4)}${tulpina('M-1 0 Q-6 -14 -17 -28', '#4a8a45', 2)}${tulpina('M1 0 Q8 -12 17 -25', '#4a8a45', 2)}
${frunza(-1, -40, -95, 11, '#7cb867')}${frunza(0, -33, -145, 13, '#5d9e4e', '#2f6343')}${frunza(1, -29, -35, 13, '#6aab5e', '#2f6343')}${frunza(1, -19, -155, 13, '#4f9447', '#2f6343')}${frunza(1, -14, -25, 13, '#7cb867', '#2f6343')}
${frunza(-17, -28, -120, 11, '#7cb867')}${frunza(-11, -21, -175, 11, '#5d9e4e', '#2f6343')}${frunza(-9, -17, -80, 10, '#4a8a45')}${frunza(17, -25, -60, 11, '#7cb867')}${frunza(11, -17, -5, 11, '#5d9e4e', '#2f6343')}${frunza(9, -14, -100, 10, '#4a8a45')}</g>`),
  '🌾': JOS('spice de grâu', 50, () => {
    const spic = (x, tx, ty, ang) => {
      let b = '';
      for (let i = 0; i < 5; i++) b += `M-1 ${r1(-i * 3.4 + 1)}l-2 -3.6M1 ${r1(-i * 3.4 - 0.6)}l2 -3.6`;
      return `${tulpina(`M${x} 0 Q${r1((x + tx) / 2)} ${r1(ty / 2)} ${tx} ${ty}`, '#c9963f', 1.5)}<g transform="translate(${tx} ${ty}) rotate(${ang})"><path d="${b}M0 -15v-8" stroke="#e8b85a" stroke-width="3.6" stroke-linecap="round"/><path d="M0 -16v-8" stroke="#e8b85a" stroke-width="1"/></g>`;
    };
    return `<g class="il-leagana">${spic(-4, -14, -30, -18)}${spic(4, 14, -28, 20)}${spic(-1, -4, -36, -4)}${spic(1, 6, -34, 8)}${frunza(0, -4, -130, 14, '#c9a24a')}${frunza(0, -6, -50, 13, '#d6ae55')}</g>`;
  }),
  '🌱': JOS('mlădiță', 22, () => `<ellipse cy="-1" rx="12" ry="3.5" fill="#8a5a3a"/><ellipse cx="-3" cy="-2" rx="5" ry="1.4" fill="#a36a3d"/>${tulpina('M0 -2 Q1 -8 0 -13', '#5d9e4e', 2)}
<path d="M0 -13 q-3 -8 -11 -7 q1 7 11 7z" fill="#7cc06a"/><path d="M0 -13 q2 -9 10 -9 q0 8 -10 9z" fill="#5d9e4e"/><path d="M-1 -13.5 q-4 -2.5 -7 -4" stroke="#4a8a45" stroke-width=".9" fill="none"/>`),
  '🍀': JOS('trifoi cu patru foi', 24, () => {
    const foaie = '<path d="M0 0 c-2 -2 -7 -3 -7 -7 a3.5 3.5 0 0 1 7 -1 a3.5 3.5 0 0 1 7 1 c0 4 -5 5 -7 7z"/>';
    return `${tulpina('M0 0 Q3 -8 0 -15', '#4a8a45', 1.8)}<g transform="translate(0 -15)" fill="#5fae55">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})">${foaie}</g>`).join('')}<path d="M0 -3 v-3 M3 0 h3 M0 3 v3 M-3 0 h-3" stroke="#8fcf7e" stroke-width="1" stroke-linecap="round"/></g>`;
  }),
  '🌼': JOS('floare galbenă', 38, () => {
    const f = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${capsule(12, 4, 9, 4.6, '#ffd457')}${capsule(12, 3.5, 6.5, 2, '#ffe68a', 15)}<circle r="4.2" fill="#e8913a"/><circle cx="-1.2" cy="-1.2" r="1.4" fill="#f5b25a"/></g>`;
    return `<g class="il-leagana">${tulpina('M0 0 Q-2 -14 0 -30')}${tulpina('M2 0 Q8 -8 12 -18', '#4f8f45', 2)}${frunza(-1, -8, -150, 12, '#5d9e4e', '#2f6343')}${frunza(1, -14, -30, 10, '#6aab5e', '#2f6343')}${f(12, -19, 0.65)}${f(0, -31, 1)}</g>`;
  }),
  '🌸': JOS('flori roz', 34, () => {
    const fl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${capsule(5, 3.4, 5.6, 7, '#f7b3c9')}${capsule(5, 3.4, 4.6, 3, '#fbd3e0')}<circle r="2.4" fill="#fff0c2"/><circle r="1" fill="#e57fa3"/></g>`;
    return `<g class="il-leagana">${tulpina('M0 0 Q-1 -14 -1 -26', '#4f8f45', 2)}${tulpina('M-1 0 Q-8 -8 -12 -16', '#4f8f45', 1.8)}${tulpina('M1 0 Q9 -6 13 -14', '#4f8f45', 1.8)}${frunza(0, -2, -160, 11, '#5d9e4e')}${frunza(0, -2, -20, 11, '#6aab5e')}${frunza(-1, -12, -60, 7, '#7cb867')}
${fl(-12, -17, 0.8)}${fl(13, -15, 0.75)}${fl(-1, -27, 1)}</g>`;
  }),
  '🌻': JOS('floarea-soarelui', 64, () => {
    let seminte = '';
    for (let i = 0; i < 9; i++) { const a = i * 2.4; const r = 1.8 + i * 0.6; seminte += `<circle cx="${r1(Math.cos(a) * r)}" cy="${r1(Math.sin(a) * r)}" r=".9"/>`; }
    return `<g class="il-leagana">${tulpina('M0 0 Q3 -26 0 -48', '#4f8f45', 3.4)}${frunza(1, -18, -160, 18, '#5d9e4e', '#2f6343')}${frunza(1, -28, -20, 16, '#6aab5e', '#2f6343')}
<g transform="translate(0 -52)">${capsule(14, 9, 17, 6, '#f2a922', 13)}${capsule(14, 9, 16.5, 5.6, '#ffc93c')}<circle r="9" fill="#7a4a22"/><circle r="6.5" fill="#8f5a2c"/><g fill="#c48a56">${seminte}</g><circle cx="-3" cy="-4" r="2" fill="#fff" opacity=".25"/></g></g>`;
  }),
  '🌷': JOS('lalea', 40, () => `<g class="il-leagana">${tulpina('M0 0 Q1 -14 0 -26', '#4f8f45', 2.4)}<path d="M-1 0 q-12 -6 -10 -24 q6 10 10 22z" fill="#5d9e4e"/><path d="M1 0 q11 -8 9 -22 q-6 9 -9 20z" fill="#6aab5e"/>
<path d="M-8 -34 q-1 -6 1 -10 l3.5 4 l3.5 -6 l3.5 6 l3.5 -4 q2 4 1 10 q-1 8 -8 8 q-7 0 -8 -8z" fill="#e8615a"/><path d="M0 -26 q-5 -4 -4 -14 l4 -6 l4 6 q1 10 -4 14z" fill="#d14c4c"/><ellipse cx="-5" cy="-35" rx="1.4" ry="4" fill="#fff" opacity=".35"/></g>`),
  '🌹': JOS('trandafir', 40, () => `<g class="il-leagana">${tulpina('M0 0 Q-2 -14 0 -26', '#3f7d3c', 2.2)}${frunza(-1, -10, -150, 9, '#4f8f45', '#2f6343')}${frunza(-1, -16, -30, 9, '#5d9e4e', '#2f6343')}
<path d="M-7 -26 q7 3 14 0 l-1 3 q-6 3 -12 0z" fill="#4f8f45"/><path d="M-9 -32 q-1 -8 5 -10 q4 -2 8 0 q6 2 5 10 q-1 7 -9 7 q-8 0 -9 -7z" fill="#d94a55"/>
<path d="M-4 -34 q4 -5 8 -1 q0 4 -4 4 q-3 0 -2 -3" stroke="#a8303d" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M-8 -31 q4 5 12 2 M-6 -40 q-3 3 -2 7" stroke="#b5333f" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="-5" cy="-38" rx="2" ry="1.2" fill="#fff" opacity=".3"/></g>`),
  '🌺': JOS('floare de hibiscus', 34, () => `<g class="il-leagana">${tulpina('M0 0 Q2 -12 0 -20', '#4f8f45', 2.2)}${frunza(0, -4, -160, 12, '#5d9e4e', '#2f6343')}${frunza(0, -6, -20, 12, '#4f8f45', '#2f6343')}
<g transform="translate(0 -24)">${petale(5, 7, 6.5, 8, '#ef6b7f')}${petale(5, 6, 4, 5, '#f58b9c', 36)}<circle r="3.4" fill="#c23d5c"/><path d="M0 0 L7 -9" stroke="#ffd95a" stroke-width="1.3" stroke-linecap="round"/><circle cx="7.5" cy="-9.5" r="1.4" fill="#ffd95a"/><circle cx="5.5" cy="-10" r="1" fill="#ffd95a"/></g></g>`),
  '🪻': JOS('zambilă', 42, () => {
    let fl = '';
    for (let i = 0; i < 9; i++) { const y = -18 - i * 2.6; const w = 6 - i * 0.45; fl += `<circle cx="${r1(-w / 1.6)}" cy="${r1(y)}" r="2.6" fill="${i % 2 ? '#9b7fd1' : '#b49ae0'}"/><circle cx="${r1(w / 1.6)}" cy="${r1(y - 1.3)}" r="2.6" fill="${i % 2 ? '#b49ae0' : '#8a6cc4'}"/>`; }
    return `<g class="il-leagana">${tulpina('M0 0 V-20', '#4f8f45', 2.4)}<path d="M-1 0 q-9 -6 -8 -20 q4 10 8 18z M1 0 q9 -6 8 -18 q-4 9 -8 16z" fill="#5d9e4e"/>${fl}<circle cy="-42" r="2" fill="#c9b5ec"/></g>`;
  }),
  '🪷': JOS('nufăr', 26, () => `<ellipse cy="-2" rx="26" ry="5" fill="#8cc3ef" opacity=".5"/><path d="M2 -3 L-7 -8.6 A20 5.6 0 1 0 6 -8.4Z" fill="#5d9e4e"/><path d="M2 -3 L16 -5 M2 -3 L-14 -1 M2 -3 L4 2" stroke="#4a8a45" stroke-width="1" opacity=".7"/>
<path d="M0 -6 q-16 2 -18 -6 q10 -4 18 6z M0 -6 q16 2 18 -6 q-10 -4 -18 6z" fill="#f0a3bd"/><path d="M0 -6 q-11 -3 -10 -16 q8 4 10 16z M0 -6 q11 -3 10 -16 q-8 4 -10 16z" fill="#f7b9cd"/><path d="M0 -6 q-6 -8 0 -20 q6 12 0 20z" fill="#fbd0dd"/><ellipse cx="0" cy="-8" rx="3" ry="1.6" fill="#ffd95a"/>`),
  '💐': JOS('buchet de flori', 42, () => {
    const cap = (x, y, c, m) => `<g transform="translate(${x} ${y})">${capsule(6, 2.4, 4, 4.4, c)}<circle r="2" fill="${m}"/></g>`;
    return `${frunza(-4, -22, -150, 12, '#5d9e4e')}${frunza(4, -22, -30, 12, '#6aab5e')}${frunza(0, -26, -100, 10, '#4f8f45')}${cap(-9, -30, '#f7b3c9', '#fff0c2')}${cap(9, -31, '#ffd457', '#e8913a')}${cap(0, -38, '#e8615a', '#ffd95a')}${cap(-3, -27, '#b49ae0', '#fff0c2')}${cap(5, -25, '#fbd3e0', '#e57fa3')}
<path d="M-15 -25 L-3 0 H3 L15 -25 Q0 -19 -15 -25z" fill="#f3e2c4"/><path d="M3 0 L15 -25 Q9 -22 5 -22z" fill="#e2cda6"/><path d="M-9 -26 l4 4 M9 -26 l-4 4" stroke="#e2cda6" stroke-width="1.2"/>
<path d="M-7 -11 q7 3 14 0" stroke="#e07a6a" stroke-width="2.6" fill="none"/><path d="M0 -10 q-6 -5 -8 -1 q2 4 8 1 q6 -5 8 -1 q-2 4 -8 1z" fill="#e07a6a"/><path d="M-1 -9 l-3 6 M1 -9 l3 6" stroke="#e07a6a" stroke-width="1.6" stroke-linecap="round"/><circle cy="-10" r="1.6" fill="#c9634f"/>`;
  }),
  '🌽': JOS('știulete de porumb', 36, () => {
    let b = '';
    for (let r = 0; r < 6; r++) for (let c = -1; c <= 1; c++) b += `<ellipse cx="${c * 3.6}" cy="${-10 - r * 4}" rx="1.6" ry="1.8"/>`;
    return `<ellipse cy="-21" rx="7.5" ry="16" fill="#f5cf4a"/><g fill="#ffe27a">${b}</g><path d="M-1 0 q-12 -8 -9 -28 q4 14 10 26z" fill="#6aab5e"/><path d="M1 0 q12 -8 9 -26 q-4 13 -10 24z" fill="#5d9e4e"/><path d="M0 -37 q-2 -5 1 -8 M1 -37 q3 -4 2 -8" stroke="#d6ae55" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  }),
  '🪸': JOS('coral', 36, () => `<ellipse cy="-1" rx="24" ry="4.5" fill="#e8d3a0"/>
<path d="M-4 -2 Q-6 -16 -2 -28 M-5 -14 Q-14 -18 -16 -28 M-3 -22 Q4 -26 6 -34 M-4 -8 Q6 -12 10 -22" stroke="#f08a7a" stroke-width="5" fill="none" stroke-linecap="round"/>
<g fill="#f7b0a2"><circle cx="-2" cy="-28" r="2.2"/><circle cx="-16" cy="-28" r="2.2"/><circle cx="6" cy="-34" r="2.2"/><circle cx="10" cy="-22" r="2.2"/></g>
<path d="M14 -2 Q12 -9 16 -16 M14 -7 Q19 -9 21 -14" stroke="#f2b25c" stroke-width="3.6" fill="none" stroke-linecap="round"/>`),

  // -------------------------------------------------- frunze
  '🍂': JOS('frunze uscate', 18, () => `<ellipse cy="-1" rx="27" ry="4" fill="#8a5a34" opacity=".35"/>${frunzaCazuta(-14, -4, -10, 8, '#c9573a', '#8f3a24')}${frunzaCazuta(12, -4, 15, 8, '#e8b64a', '#b5862a')}${frunzaCazuta(-3, -7, -25, 9, '#e08a3c', '#a85a24')}${frunzaCazuta(6, -11, 30, 7, '#c9573a', '#8f3a24')}${frunzaCazuta(-9, -12, 20, 7, '#e8b64a', '#b5862a')}${frunzaCazuta(1, -15, -40, 6.5, '#a8683a', '#7c4e2b')}`),
  '🍁': JOS('frunze de arțar', 22, () => `<ellipse cy="-1" rx="24" ry="4" fill="#8a5a34" opacity=".3"/>${frunzaArtar(-11, -6, -30, 0.8, '#e8b64a', '#b5862a')}${frunzaArtar(11, -6, 35, 0.8, '#e08a3c', '#a85a24')}${frunzaArtar(0, -11, -5, 1, '#d4553a', '#9a3a24')}`),
  '🍃': JOS('frunze în vânt', 28, () => `<g transform="scale(1.25)"><path d="M-24 -10 q14 -10 26 -2 q8 5 14 -2" stroke="#9cc9a0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
<g class="il-pluteste">${frunzaCazuta(-12, -18, -25, 8, '#6aab5e', '#3f7d3c')}${frunzaCazuta(10, -22, 20, 7, '#8cc46e', '#4f8f45')}</g><g class="il-pluteste" style="animation-delay:1.8s">${frunzaCazuta(16, -8, -15, 6.5, '#5d9e4e', '#2f6343')}</g>${frunzaCazuta(-4, -3, 8, 7, '#6aab5e', '#3f7d3c')}</g>`),

  // -------------------------------------------------- pădure, pietre, foc
  '🍄': JOS('ciupercă', 30, () => `<path d="M-14 0 q2 -5 4 -6 M14 0 q-1 -4 -3 -6 M-12 0 q0 -3 -2 -5" stroke="#5d9e4e" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-6 0 q-2 -10 1 -16 h10 q3 6 1 16z" fill="#f3e4c8"/><path d="M2 0 q2 -8 0 -16 h4 q3 6 0 16z" fill="#dcc8a6"/>
<path d="M-15 -14 q0 -16 15 -16 q15 0 15 16 q-15 4 -30 0z" fill="#d9534a"/><path d="M15 -14 q0 -12 -9 -15 q6 6 4 16z" fill="#b8403a" opacity=".6"/><path d="M-14 -14 q14 4 28 0 q-14 6 -28 0z" fill="#e8d2ae"/>
<g fill="#fff6ea"><circle cx="-7" cy="-22" r="2.6"/><circle cx="3" cy="-26" r="2"/><circle cx="8" cy="-18" r="2.2"/><circle cx="-11" cy="-16" r="1.4"/></g>
<g transform="translate(15 0) scale(.5)"><path d="M-5 0 q-2 -10 1 -14 h8 q3 4 1 14z" fill="#f3e4c8"/><path d="M-13 -12 q0 -14 13 -14 q13 0 13 14 q-13 4 -26 0z" fill="#d9534a"/><circle cx="-4" cy="-18" r="2.6" fill="#fff6ea"/></g>`),
  '🪨': JOS('piatră', 28, () => `${umbra(28, 4)}<path d="M-26 0 q-4 -14 6 -22 q10 -8 22 -5 q14 3 20 14 q4 9 -2 13z" fill="#9aa0a8"/><path d="M20 0 q6 -4 2 -13 q-4 -8 -12 -12 q8 10 2 25z" fill="#7e848d"/>
<path d="M-18 -18 q6 -6 16 -6" stroke="#c6cbd2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-6 -26 q8 -2 14 2 q-6 2 -14 -2z" fill="#6aab5e" opacity=".85"/><path d="M-2 -10 l5 -3 M8 -6 l3 -4" stroke="#868c95" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="30" cy="-2.5" rx="5" ry="3" fill="#a8aeb6"/><ellipse cx="31" cy="-1.6" rx="4" ry="1.6" fill="#868c95" opacity=".6"/>`),
  '🪵': JOS('buștean', 26, () => `${umbra(36, 4)}<rect x="-34" y="-22" width="60" height="22" rx="11" fill="#8a5a34"/><path d="M-30 -5 h50 M-26 -15 h30 M8 -11 h16" stroke="#6c4224" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><path d="M-30 -18 h40" stroke="#a36a3d" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="26" cy="-11" rx="8" ry="11" fill="#e0b07a"/><ellipse cx="26" cy="-11" rx="5.4" ry="7.6" fill="none" stroke="#c48a56" stroke-width="1.2"/><ellipse cx="26" cy="-11" rx="2.6" ry="3.6" fill="none" stroke="#c48a56" stroke-width="1.2"/>
${tulpina('M-12 -22 q-1 -5 1 -8', '#5d9e4e', 1.4)}${frunza(-11, -30, -150, 6, '#6aab5e')}${frunza(-11, -30, -40, 6, '#7cb867')}`),
  '🌰': JOS('ghindă și alune', 20, () => `${umbra(22, 3)}<g transform="translate(-7 0)"><path d="M-7 -11 q0 9 7 12 q7 -3 7 -12z" fill="#c98a46"/><path d="M2 -11 q0 8 -2 12 q6 -3 7 -12z" fill="#a8673a" opacity=".6"/><ellipse cx="-3.5" cy="-7" rx="1.2" ry="2.4" fill="#fff" opacity=".35"/>
<path d="M-8.5 -11 q0 -7 8.5 -7 q8.5 0 8.5 7 q-8.5 3 -17 0z" fill="#7c4e2b"/><path d="M-6 -14 l2 2 M-2 -15 l2 2 M2 -15 l2 2 M5 -13 l1.5 1.5" stroke="#5f3a20" stroke-width="1" stroke-linecap="round"/><path d="M0 -18 q1 -3 3 -3" stroke="#5f3a20" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
<g transform="translate(9 0)"><path d="M0 -14 q7 3 7 8 q0 6 -7 6 q-7 0 -7 -6 q0 -5 7 -8z" fill="#a8673a"/><path d="M-5.5 -3 q5.5 3 11 0 q-1 3 -5.5 3 q-4.5 0 -5.5 -3z" fill="#e0c08e"/><ellipse cx="-2.5" cy="-8" rx="1.2" ry="2.2" fill="#fff" opacity=".35"/></g>
<g transform="translate(20 0) scale(.65)"><path d="M0 -14 q7 3 7 8 q0 6 -7 6 q-7 0 -7 -6 q0 -5 7 -8z" fill="#9b5e34"/><path d="M-5.5 -3 q5.5 3 11 0 q-1 3 -5.5 3 q-4.5 0 -5.5 -3z" fill="#e0c08e"/></g>`),
  '🔥': JOS('foc de tabără', 44, () => `${halou(46, '#ffb85a', 0.45, 0, -14)}
<g transform="rotate(-16 0 -6)"><rect x="-22" y="-10" width="44" height="8" rx="4" fill="#7c4e2b"/><circle cx="20" cy="-6" r="3.4" fill="#c48a56"/></g><g transform="rotate(16 0 -6)"><rect x="-22" y="-10" width="44" height="8" rx="4" fill="#8a5a34"/><circle cx="-20" cy="-6" r="3.4" fill="#d9a46a"/></g>
<g class="il-leagana"><path d="M-14 -8 q-4 -14 4 -24 q0 8 5 10 q-2 -14 6 -22 q0 12 6 16 q2 -5 0 -10 q10 9 7 20 q-1 8 -7 10z" fill="#f0843a"/><path d="M-9 -8 q-3 -10 3 -16 q1 6 4 7 q0 -10 4 -16 q2 10 5 13 q4 6 1 12z" fill="#f7b542"/><path d="M-4 -8 q-2 -6 2 -10 q1 4 3 4 q1 -4 3 -6 q3 6 0 12z" fill="#ffe48a"/></g>
<g class="il-clipeste" fill="#ffd27a"><circle cx="-10" cy="-38" r="1.3"/><circle cx="9" cy="-44" r="1"/><circle cx="14" cy="-34" r="1.2"/></g>
<g fill="#8f949c"><ellipse cx="-22" cy="-2" rx="6" ry="4"/><ellipse cx="22" cy="-2" rx="6" ry="4"/><ellipse cx="-10" cy="0" rx="6" ry="3.6" fill="#a2a7ae"/><ellipse cx="3" cy="0.5" rx="6.5" ry="3.6"/><ellipse cx="15" cy="0" rx="5.5" ry="3.4" fill="#a2a7ae"/></g>`),

  // -------------------------------------------------- apă, gheață, zăpadă
  '💧': JOS('picătură de apă', 26, () => {
    const g = uid('na');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cc6f4"/><stop offset="1" stop-color="#3f86d0"/></linearGradient></defs>
<ellipse cy="-1" rx="15" ry="3.4" fill="#8cc3ef" opacity=".55"/><ellipse cy="-1" rx="20" ry="4.6" fill="none" stroke="#8cc3ef" stroke-width="1" opacity=".5"/>
<g class="il-pluteste"><path d="M0 -30 C3 -24 10 -18 10 -12 A10 10 0 0 1 -10 -12 C-10 -18 -3 -24 0 -30Z" fill="url(#${g})"/><ellipse cx="-4.5" cy="-13" rx="2.2" ry="4" fill="#fff" opacity=".55" transform="rotate(20 -4.5 -13)"/><circle cx="4" cy="-8" r="1.3" fill="#fff" opacity=".4"/></g>`;
  }),
  '💦': JOS('stropi de apă', 24, () => `<ellipse cy="-1" rx="18" ry="3.6" fill="#8cc3ef" opacity=".55"/>
<g class="il-pluteste">${picatura(-11, -12, 1.5, '#6fb1ea')}${picatura(0, -19, 1.8, '#5aa2e2')}${picatura(11, -13, 1.4, '#7fbdf0')}</g>
<g fill="#fff" opacity=".5"><ellipse cx="-12" cy="-11" rx=".9" ry="1.6"/><ellipse cx="-1.2" cy="-18" rx="1.1" ry="2"/><ellipse cx="10" cy="-12" rx=".9" ry="1.5"/></g><g fill="#8cc3ef"><circle cx="-18" cy="-6" r="1.3"/><circle cx="18" cy="-7" r="1.1"/></g>`),
  '🫧': JOS('bule de săpun', 40, () => {
    const bula = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d8eeff" fill-opacity=".3" stroke="#9fd0f0" stroke-width="1.3"/><path d="M${r1(x - r * 0.6)} ${r1(y - r * 0.3)} a${r1(r * 0.7)} ${r1(r * 0.7)} 0 0 1 ${r1(r * 0.5)} ${r1(-r * 0.4)}" stroke="#fff" stroke-width="${r1(Math.max(1, r * 0.18))}" fill="none" stroke-linecap="round"/><path d="M${r1(x + r * 0.3)} ${r1(y + r * 0.75)} a${r} ${r} 0 0 0 ${r1(r * 0.45)} ${r1(-r * 0.5)}" stroke="#f3b5d0" stroke-width="1" fill="none" opacity=".8"/>`;
    return `<g class="il-pluteste">${bula(-6, -14, 10)}${bula(10, -30, 6)}</g><g class="il-pluteste" style="animation-delay:2s">${bula(12, -10, 5)}${bula(-12, -34, 4)}${bula(2, -40, 2.6)}</g>`;
  }),
  '🧊': JOS('cuburi de gheață', 26, () => `${umbra(20, 3)}${cub(-6, 0, 12)}${cub(12, -1, 8)}`),
  '⛄': JOS('om de zăpadă', 85, () => omZapada()),
  '☃️': JOS('om de zăpadă în ninsoare', 85, () => omZapada(true)),
};

// 🏕️ Piesele noi ale Cercetașului, desenate în stilul ilustrațiilor poveștilor (public/js/ilustratii/README.md):
// căpușa, marcajele turistice de pe potecă (bandă, cruce, triunghi, punct, pe fond alb, ca în munții României),
// indicatorul de traseu, fluierul, bidonul cu apă, trusa de prim ajutor, binoclul, crema de soare și Carul Mare.
// Cheile sunt cuvinte, nu emoji: scenele cercetașului („@padure 🧒 marcaj-banda-rosie”) le pun lângă piesele obișnuite.
// Fără text în desen (indicatorul are doar liniuțe), fără sânge, fără nimic înfricoșător.

const um = (rx, ry = rx * 0.18, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${+ry.toFixed(1)}" fill="#000" opacity=".2"/>`;
const lum = (cx, cy, rx, ry, op = 0.45) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"/>`;
const ob = (nume, loc, h, desen) => ({ nume, tip: 'obiect', loc, h, desen: (o = {}) => desen(o) });

export const CULORI_MARCAJ = { rosu: '#d6453d', albastru: '#2f6fd6', galben: '#f2c230' };
export const FORME_MARCAJ = ['banda', 'cruce', 'triunghi', 'punct'];

/** Semnul de marcaj: dreptunghiul alb și forma colorată, centrat în (x, y), lat de 26·s. */
export function semnMarcaj(forma, culoare, x = 0, y = 0, s = 1) {
  const c = CULORI_MARCAJ[culoare] || culoare;
  const w = 26 * s;
  const hh = 20 * s;
  const fond = `<rect x="${x - w / 2}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${2 * s}" fill="#fbfaf5"/>`;
  let f = '';
  if (forma === 'banda') f = `<rect x="${x - w / 2}" y="${y - 3.4 * s}" width="${w}" height="${6.8 * s}" fill="${c}"/>`;
  else if (forma === 'cruce') f = `<rect x="${x - 2.6 * s}" y="${y - 7.5 * s}" width="${5.2 * s}" height="${15 * s}" fill="${c}"/><rect x="${x - 7.5 * s}" y="${y - 2.6 * s}" width="${15 * s}" height="${5.2 * s}" fill="${c}"/>`;
  else if (forma === 'triunghi') f = `<polygon points="${x},${y - 7.5 * s} ${x + 8 * s},${y + 6.5 * s} ${x - 8 * s},${y + 6.5 * s}" fill="${c}"/>`;
  else f = `<circle cx="${x}" cy="${y}" r="${6 * s}" fill="${c}"/>`;
  return fond + f;
}

/** Un trunchi de fag cu semnul de marcaj la înălțimea ochilor. */
function trunchiCuMarcaj(forma, culoare) {
  return `${um(30, 5)}
<path d="M-15 0 Q-13 -60 -12 -118 L12 -118 Q13 -60 15 0 Z" fill="#a9a29a"/>
<path d="M3 0 Q5 -60 4 -118 L12 -118 Q13 -60 15 0 Z" fill="#000" opacity=".12"/>
<path d="M-15 0 q-10 2 -16 6 M15 0 q10 2 16 6" stroke="#8d867e" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M-8 -30 q3 -6 0 -12 M6 -88 q-3 -5 0 -10" stroke="#8d867e" stroke-width="2" fill="none" stroke-linecap="round"/>
<g class="il-leagana"><ellipse cx="0" cy="-128" rx="46" ry="22" fill="#4f9a4a"/><ellipse cx="-24" cy="-118" rx="22" ry="14" fill="#5fae55"/><ellipse cx="24" cy="-120" rx="22" ry="14" fill="#468a42"/></g>
${semnMarcaj(forma, culoare, 0, -66, 0.9)}`;
}

const MARCAJE = {};
for (const [forma, culoare] of [['banda', 'rosu'], ['banda', 'albastru'], ['banda', 'galben'], ['cruce', 'rosu'], ['cruce', 'albastru'], ['cruce', 'galben'], ['triunghi', 'rosu'], ['triunghi', 'albastru'], ['triunghi', 'galben'], ['punct', 'rosu'], ['punct', 'albastru'], ['punct', 'galben']]) {
  const nume = { banda: 'bandă', cruce: 'cruce', triunghi: 'triunghi', punct: 'punct' }[forma];
  const cul = { rosu: 'roșie', albastru: 'albastră', galben: 'galbenă' }[culoare];
  const numeCul = forma === 'cruce' || forma === 'banda' ? cul : { rosu: 'roșu', albastru: 'albastru', galben: 'galben' }[culoare];
  MARCAJE[`marcaj-${forma}-${culoare}`] = ob(`marcaj: ${nume} ${numeCul}`, 'jos', 150, () => trunchiCuMarcaj(forma, culoare));
}

export const PIESE_CERCETAS = {
  ...MARCAJE,
  capusa: ob('căpușă', 'mana', 20, () => `<g transform="scale(.444)">${um(34, 5)}
<g stroke="#4a2c1c" stroke-width="3.4" stroke-linecap="round" fill="none">
<path d="M-12 -22 q-16 -6 -24 -18 M-14 -16 q-18 0 -28 -8 M-14 -10 q-18 6 -26 16 M-10 -6 q-12 12 -16 26"/>
<path d="M12 -22 q16 -6 24 -18 M14 -16 q18 0 28 -8 M14 -10 q18 6 26 16 M10 -6 q12 12 16 26"/></g>
<ellipse cx="0" cy="-15" rx="18" ry="16" fill="#8a4a2c"/>
<ellipse cx="0" cy="-22" rx="11" ry="8" fill="#5b3220"/>
<ellipse cx="0" cy="-36" rx="5.5" ry="5" fill="#3e2316"/>
${lum(-6, -12, 4, 6, 0.3)}</g>`),
  'fluier-sport': ob('fluier', 'mana', 36, () => `${um(20, 3)}
<circle cx="-10" cy="-28" r="7" fill="none" stroke="#e0b84a" stroke-width="3"/>
<path d="M-6 -24 h18 a12 12 0 1 1 -12 12 h-6 z" fill="#f0843a"/>
<rect x="-8" y="-25" width="24" height="7" rx="2" fill="#f0843a"/>
<circle cx="12" cy="-12" r="5" fill="#c9632a"/>
${lum(2, -20, 6, 2.5, 0.5)}`),
  bidon: ob('bidon cu apă', 'mana', 64, () => `${um(16, 3)}
<rect x="-13" y="-48" width="26" height="48" rx="9" fill="#3f8fd0"/>
<rect x="-13" y="-30" width="26" height="12" fill="#2f74b3"/>
<rect x="-8" y="-58" width="16" height="11" rx="3" fill="#2a3f6b"/>
<rect x="-3" y="-64" width="6" height="7" rx="2" fill="#2a3f6b"/>
${lum(-6, -38, 3, 9, 0.45)}`),
  trusa: ob('trusă de prim ajutor', 'jos', 56, () => `${um(36, 5)}
<path d="M-12 -46 q0 -10 12 -10 q12 0 12 10" stroke="#3b7d4f" stroke-width="5" fill="none"/>
<rect x="-34" y="-46" width="68" height="46" rx="8" fill="#f6f3ea"/>
<rect x="-34" y="-46" width="68" height="10" rx="5" fill="#3b7d4f"/>
<rect x="-6" y="-31" width="12" height="26" rx="2" fill="#3b9a5a"/><rect x="-13" y="-24" width="26" height="12" rx="2" fill="#3b9a5a"/>
${lum(-22, -26, 5, 10, 0.35)}`),
  indicator: ob('indicator de traseu', 'jos', 118, () => `${um(26, 4)}
<rect x="-5" y="-118" width="10" height="118" fill="#8a5a34"/><rect x="0" y="-118" width="5" height="118" fill="#000" opacity=".12"/>
<path d="M-6 -112 H48 L60 -102 L48 -92 H-6 Z" fill="#fbfaf5"/>
<path d="M6 -86 H-48 L-60 -76 L-48 -66 H6 Z" fill="#fbfaf5"/>
${semnMarcaj('banda', 'rosu', 8, -102, 0.42)}${semnMarcaj('triunghi', 'albastru', -8, -76, 0.42)}
<path d="M20 -105 h22 M20 -99 h16 M-44 -79 h22 M-44 -73 h16" stroke="#8b8f99" stroke-width="2.4" stroke-linecap="round"/>`),
  binoclu: ob('binoclu', 'mana', 30, () => `${um(22, 3)}
<rect x="-22" y="-30" width="18" height="28" rx="7" fill="#3a3f4a"/><rect x="4" y="-30" width="18" height="28" rx="7" fill="#3a3f4a"/>
<rect x="-6" y="-24" width="12" height="9" fill="#555b68"/>
<circle cx="-13" cy="-6" r="6" fill="#7fb6e6"/><circle cx="13" cy="-6" r="6" fill="#7fb6e6"/>
${lum(-15, -8, 2.2, 2.2, 0.7)}${lum(11, -8, 2.2, 2.2, 0.7)}`),
  crema: ob('cremă de soare', 'mana', 54, () => `${um(16, 3)}
<path d="M-12 -4 L-9 -46 H9 L12 -4 Q0 2 -12 -4 Z" fill="#f2c46d"/>
<rect x="-7" y="-54" width="14" height="9" rx="2" fill="#e07a6a"/>
<circle cx="0" cy="-26" r="7" fill="#f0843a"/><circle cx="0" cy="-26" r="3.4" fill="#ffe48a"/>
${lum(-5, -30, 2.2, 10, 0.4)}`),
  'carul-mare': {
    nume: 'Carul Mare și Steaua Polară', tip: 'cer', h: 60,
    desen: () => {
      const st = [[-58, 10], [-36, 2], [-18, 8], [0, 4], [6, 24], [32, 28], [36, 6]];
      const linie = `<path d="M${st.map((p) => p.join(' ')).join(' L')} L0 4" stroke="#cfd8ff" stroke-width="1.4" fill="none" opacity=".55"/>`;
      const steaua = (x, y, r, c = '#fff6c2') => `<g class="il-clipeste"><path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z" fill="${c}"/></g>`;
      return `${linie}<path d="M36 6 L44 -40" stroke="#ffe98a" stroke-width="1.4" stroke-dasharray="3 4" opacity=".8"/>${st.map(([x, y]) => steaua(x, y, 4.2)).join('')}${steaua(44, -44, 7.5, '#fff')}`;
    },
  },
};

/** Desenul mic (pictograma) al unei piese de cercetaș, ca la pictograma.mjs: înălțimea adusă la 80, pe sol. */
export function pictogramaCercetas(cheie, eticheta = '') {
  const p = PIESE_CERCETAS[cheie];
  if (!p) return null;
  const s = +(80 / Math.max(12, p.h || 60)).toFixed(3);
  const interior = p.tip === 'cer' ? `<g transform="scale(1.2)">${p.desen({})}</g>` : `<g transform="translate(0 40) scale(${s})">${p.desen({})}</g>`;
  const t = String(eticheta).replace(/[<>"&]/g, '');
  return `<svg class="picto" data-potriveste="1" viewBox="-56 -56 112 112" role="img"${t ? ` aria-label="${t}"` : ' aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg"><g class="picto-g">${interior}</g></svg>`;
}

export default PIESE_CERCETAS;

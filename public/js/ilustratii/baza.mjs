// 🎨 Piesele comune ale ilustrațiilor (folosite de toate desenele, ca să arate ca din aceeași carte).
// Regulile stilului sunt în README.md, în același dosar.

let nr = 0;
/** Un id unic pentru gradiente și clipPath (două desene pe aceeași pagină nu se încurcă). */
export const uid = (p = 'il') => `${p}${++nr}`;

/** Umbra moale de sub picioare. */
export const umbra = (rx = 30, ry = 5, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity=".22"/>`;

/** Obrajii rozalii (o pereche, simetrică față de x). */
export const obraji = (x, y, r = 5) => `<ellipse cx="${-x}" cy="${y}" rx="${r}" ry="${r * 0.65}" fill="#e78a7a" opacity=".45"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.65}" fill="#e78a7a" opacity=".45"/>`;

/**
 * Ochii (o pereche, la ±x, y). ochi: 'deschisi' | 'grei' (somnoroși) | 'inchisi' (doarme).
 * r = mărimea; culoare = a ochiului; pleoapa = culoarea blănii/pielii (pentru ochii grei).
 */
export function ochi(x, y, { stare = 'deschisi', r = 5, culoare = '#2a1a10', pleoapa = '#9b6236' } = {}) {
  if (stare === 'inchisi') {
    const a = (cx) => `<path d="M${cx - r * 1.3} ${y} q${r * 1.3} ${r * 1.1} ${r * 2.6} 0" stroke="${culoare}" stroke-width="${Math.max(1.6, r * 0.55)}" fill="none" stroke-linecap="round"/>`;
    return a(-x) + a(x);
  }
  if (stare === 'grei') {
    const a = (cx) => `<ellipse cx="${cx}" cy="${y + r * 0.2}" rx="${r}" ry="${r * 0.8}" fill="${culoare}"/><rect x="${cx - r * 1.2}" y="${y - r * 1.2}" width="${r * 2.4}" height="${r * 1.2}" fill="${pleoapa}"/><path d="M${cx - r * 1.1} ${y} q${r * 1.1} -${r * 0.5} ${r * 2.2} 0" stroke="${culoare}" stroke-width="${Math.max(1.2, r * 0.38)}" fill="none" stroke-linecap="round"/>`;
    return a(-x) + a(x);
  }
  const a = (cx) => `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${culoare}"/><circle cx="${cx + r * 0.38}" cy="${y - r * 0.42}" r="${r * 0.36}" fill="#fff"/>`;
  return `<g class="il-clipire">${a(-x)}${a(x)}</g>`;
}

/** Gura, centrată în (0,y). fata: 'zambet' | 'mirat' | 'trist' | 'neutru' | 'rade'. */
export function gura(y, { fata = 'zambet', l = 7, culoare = '#2a1a10' } = {}) {
  const w = Math.max(1.6, l * 0.32);
  if (fata === 'mirat') return `<ellipse cx="0" cy="${y + l * 0.2}" rx="${l * 0.38}" ry="${l * 0.5}" fill="${culoare}"/>`;
  if (fata === 'trist') return `<path d="M${-l} ${y + l * 0.6} q${l} -${l * 0.8} ${l * 2} 0" stroke="${culoare}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  if (fata === 'neutru') return `<path d="M${-l * 0.6} ${y} h${l * 1.2}" stroke="${culoare}" stroke-width="${w}" stroke-linecap="round"/>`;
  if (fata === 'rade') return `<path d="M${-l} ${y} q${l} ${l * 1.5} ${l * 2} 0 z" fill="${culoare}"/><path d="M${-l * 0.5} ${y + l * 0.55} q${l * 0.5} ${l * 0.45} ${l} 0" fill="#e2716a"/>`;
  return `<path d="M${-l} ${y} q${l} ${l * 0.85} ${l * 2} 0" stroke="${culoare}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
}

/** Umbra unei forme, pe partea de jos-dreapta (o a doua formă, mai închisă, peste prima). */
export const umbrire = (d, culoare = '#000', op = 0.14) => `<path d="${d}" fill="${culoare}" opacity="${op}"/>`;

/** Alege dintr-o listă după un număr (aceeași poveste → aceeași culoare la fiecare pagină). */
export const alege = (lista, n = 0) => lista[Math.abs(n | 0) % lista.length];

/** Un număr stabil din text (pentru culori care nu se schimbă de la o pagină la alta). */
export function hash(s) {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}

/** Paleta de bază a cărții (culori calde, de carte de povești; fără neon). */
export const CULORI = {
  piele: ['#f3c9a5', '#e8b48c', '#d79a6e', '#b97a52', '#8d5a3b'],
  par: ['#5a3a22', '#2f241c', '#c98a3c', '#e2b866', '#8a3b22', '#d7d2cc'],
  haine: ['#e07a6a', '#7fb38f', '#8aa6e0', '#f2c46d', '#d99ac2', '#f0a36b', '#6fa8a0', '#b28fd1'],
  lemn: '#a36a3d', lemnInchis: '#7c4e2b', lemnDeschis: '#c48a56',
  verde: '#2c614b', verdeInchis: '#1f4a3a', iarba: '#5d9e4e',
  noapte: '#1d2f63', luna: '#fff7d6', stea: '#ffe98a',
};

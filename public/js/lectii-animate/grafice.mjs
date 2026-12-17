// Desene cu creta pe tablă, pentru lecțiile de scris: elementele grafice (linii, puncte, bastonașe, zale,
// bucle, ovale, nodulețe) și literele de tipar. Fiecare desen e un SVG (ca imagine, în `img` al obiectului
// de pe tablă) în care liniile „se scriu” singure, una după alta, ca și cum ar fi trasate cu creta.

const CRETA = '#fff8dc';

/**
 * Un desen: trasee = listă de { d } (o cale SVG) sau { p: [x, y] } (un punct), în ordinea în care se scriu.
 * Opțiuni: w, h (spațiul desenului), cul (culoarea), gros (grosimea), durata (secunde pentru un traseu),
 * liniatura (liniile caietului, pe fundal), anim (false: desenul apare gata făcut), puncte (traseele
 * apar întâi punctate, ca la „unește punctele”).
 */
export function desen(trasee, { w = 300, h = 120, cul = CRETA, gros = 7, durata = 0.6, liniatura = false, anim = true, puncte = false } = {}) {
  let t = 0.2;
  const elemente = [];
  if (liniatura) for (const y of [h * 0.18, h * 0.42, h * 0.62, h * 0.86]) elemente.push(`<line x1="4" x2="${w - 4}" y1="${y}" y2="${y}" stroke="#ffffff" stroke-opacity=".22" stroke-width="2"/>`);
  for (const tr of trasee) {
    const c = tr.cul || cul;
    if (tr.p) {
      elemente.push(`<circle cx="${tr.p[0]}" cy="${tr.p[1]}" r="${tr.r || gros * 0.85}" fill="${c}" class="${anim ? 'a' : ''}" style="animation-delay:${t.toFixed(2)}s"/>`);
      t += 0.2;
      continue;
    }
    const d = tr.d.replace(/\s+/g, ' ').trim();
    if (puncte) elemente.push(`<path d="${d}" fill="none" stroke="${c}" stroke-opacity=".55" stroke-width="${gros * 0.55}" stroke-linecap="round" stroke-dasharray="0 ${gros * 2.2}"/>`);
    const dur = tr.dur || durata;
    elemente.push(`<path d="${d}" pathLength="1" fill="none" stroke="${c}" stroke-width="${tr.gros || gros}" stroke-linecap="round" stroke-linejoin="round" class="${anim ? 's' : ''}" style="animation-duration:${dur}s;animation-delay:${t.toFixed(2)}s"/>`);
    t += dur + 0.1;
  }
  const stil = `<style>.s{stroke-dasharray:1;stroke-dashoffset:1;animation:s 1s ease-in-out forwards}@keyframes s{to{stroke-dashoffset:0}}.a{opacity:0;animation:a .3s forwards}@keyframes a{to{opacity:1}}</style>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${stil}${elemente.join('')}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/** Obiectul de pe tablă pentru un desen (m = lățimea pe tablă; înălțimea după proporțiile desenului). */
export function pe(k, img, x, y, m = 300, l = null) {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) || [0, 1, 1];
  return { k, img, x, y, m, h: Math.round((m * h) / w), ...(l ? { l } : {}) };
}

// ---------- elementele grafice (în spațiul 300 × 120, linia de bază la y = 96) ----------
const de = (n, f, pas, x0 = 30) => Array.from({ length: n }, (_, i) => f(x0 + i * pas));
export const linieOrizontala = () => [{ d: 'M20 60 H280' }];
export const linieVerticala = () => de(5, (x) => ({ d: `M${x + 10} 22 V96` }), 56);
export const linieOblica = () => de(5, (x) => ({ d: `M${x + 22} 22 L${x} 96` }), 56);
export const linieFranta = () => [{ d: 'M14 96 L50 28 L86 96 L122 28 L158 96 L194 28 L230 96 L266 28 L290 70' }];
export const linieCurba = () => [{ d: 'M14 64 C44 14 74 14 104 64 S164 114 194 64 S254 14 286 54' }];
export const puncte = () => de(7, (x) => ({ p: [x, 60] }), 40, 30);
export const bastonase = () => de(6, (x) => ({ d: `M${x + 8} 30 L${x} 96` }), 46, 26);
export const bastonaseJos = () => de(5, (x) => ({ d: `M${x + 8} 30 L${x} 86 Q${x - 1} 98 ${x + 14} 92` }), 54, 30);
export const bastonaseSus = () => de(5, (x) => ({ d: `M${x - 6} 44 Q${x + 4} 28 ${x + 8} 34 L${x} 96` }), 54, 34);
/** Zale: un lanț de bucle mici, legate (ca la litera e de mână). */
export const zale = () => [{ d: `M14 96 ${de(6, (x) => `C${x + 26} 96 ${x + 36} 58 ${x + 22} 58 C${x + 8} 58 ${x + 8} 96 ${x + 42} 96`, 44, 14).join(' ')}` }];
/** Bucle sus (ca la l de mână). */
export const bucleSus = () => [{ d: `M14 96 ${de(5, (x) => `C${x + 34} 90 ${x + 44} 14 ${x + 28} 14 C${x + 12} 14 ${x + 12} 96 ${x + 52} 96`, 54, 14).join(' ')}` }];
/** Bucle jos (ca la j de mână). */
export const bucleJos = () => [{ d: `M14 40 ${de(5, (x) => `C${x + 34} 46 ${x + 44} 114 ${x + 28} 114 C${x + 12} 114 ${x + 12} 40 ${x + 52} 40`, 54, 14).join(' ')}` }];
/** Semiovale: deschise la dreapta (ca la c) și la stânga. */
export const semiovaleStanga = () => de(5, (x) => ({ d: `M${x + 30} 40 C${x + 16} 26 ${x - 4} 40 ${x} 68 C${x + 4} 96 ${x + 26} 100 ${x + 34} 86` }), 56, 24);
export const semiovaleDreapta = () => de(5, (x) => ({ d: `M${x} 40 C${x + 14} 26 ${x + 34} 40 ${x + 30} 68 C${x + 26} 96 ${x + 4} 100 ${x - 4} 86` }), 56, 24);
/** Ovale: în sens invers acelor de ceasornic, ca la litera o. */
export const ovale = () => de(4, (x) => ({ d: `M${x + 22} 38 C${x + 6} 26 ${x - 12} 44 ${x - 8} 70 C${x - 4} 96 ${x + 22} 100 ${x + 32} 80 C${x + 40} 62 ${x + 36} 40 ${x + 22} 38` }), 70, 40);
/** Nodulețe: un oval mic cu un nod sus, legat de următorul (ca la o, v, b de mână). */
export const nodulete = () => [{ d: `M10 60 C16 44 26 40 ${30 + 28} 42 ${de(4, (x) => `C${x + 12} 34 ${x + 2} 50 ${x + 4} 68 C${x + 6} 94 ${x + 30} 96 ${x + 34} 74 C${x + 36} 60 ${x + 34} 46 ${x + 28} 42 C${x + 40} 32 ${x + 50} 38 ${x + 42} 46 C${x + 36} 52 ${x + 32} 44 ${x + 40} 41 C${x + 58} 36 ${x + 78} 36 ${x + 94} 42`, 66, 30).join(' ')}` }];

// ---------- literele de tipar, din linii și cercuri (în spațiul 120 × 140) ----------
export const LITERE = {
  L: [{ d: 'M30 20 V120' }, { d: 'M30 120 H90' }],
  T: [{ d: 'M20 20 H100' }, { d: 'M60 20 V120' }],
  I: [{ d: 'M60 20 V120' }],
  H: [{ d: 'M28 20 V120' }, { d: 'M92 20 V120' }, { d: 'M28 70 H92' }],
  E: [{ d: 'M32 20 V120' }, { d: 'M32 20 H90' }, { d: 'M32 70 H80' }, { d: 'M32 120 H90' }],
  F: [{ d: 'M32 20 V120' }, { d: 'M32 20 H90' }, { d: 'M32 70 H80' }],
  A: [{ d: 'M60 18 L20 120' }, { d: 'M60 18 L100 120' }, { d: 'M36 82 H84' }],
  M: [{ d: 'M20 120 V20' }, { d: 'M20 20 L60 84' }, { d: 'M60 84 L100 20' }, { d: 'M100 20 V120' }],
  N: [{ d: 'M26 120 V20' }, { d: 'M26 20 L94 120' }, { d: 'M94 120 V20' }],
  V: [{ d: 'M20 20 L60 120' }, { d: 'M60 120 L100 20' }],
  O: [{ d: 'M60 20 C24 20 14 60 18 84 C24 116 54 124 72 118 C104 108 108 62 96 40 C88 26 76 20 60 20' }],
  C: [{ d: 'M98 38 C88 22 70 18 56 20 C26 26 14 60 20 86 C28 116 70 128 98 102' }],
};
/** O literă de tipar desenată (cu punctele de unit, dacă puncte = true). */
export const litera = (L, alt = {}) => desen(LITERE[L], { w: 120, h: 140, gros: 9, durata: 0.8, ...alt });

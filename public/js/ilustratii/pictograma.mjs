// 🖼️ Pictogramele: un singur desen mic (fără decor) în locul unui emoji, pentru butoanele de răspuns, cartonașe,
// liste și titluri (de exemplu „Citim împreună” la cei mici și jocul grupei de la grădiniță).
// Ia desenul din piesele ilustrațiilor (REG.piese) sau din pictogramele care nu au loc într-o scenă
// (fețe cu emoții, părți ale corpului, gesturi, semne, culori, cifre: pictograme-*.mjs).
// Un emoji fără desen rămâne null: cine cheamă alege ce pune în loc (de obicei un cerc colorat cu numele).
import { REG } from './index.mjs';
import corp from './pictograme-corp.mjs';
import semne from './pictograme-semne.mjs';

/** Pictogramele desenate centrat în (0, 0), într-un pătrat de -50…50. */
export const PICTO = { ...semne, ...corp };

const fara = (e) => String(e || '').replace(/\uFE0F/g, '');
// căutare fără selectorul de variantă (U+FE0F), oriunde ar fi el (și la cifre: „2️⃣” = „2⃣”)
const index = new WeakMap();
const cauta = (tabel, e) => {
  if (tabel[e]) return tabel[e];
  if (!index.has(tabel)) index.set(tabel, new Map(Object.keys(tabel).map((k) => [fara(k), tabel[k]])));
  return index.get(tabel).get(fara(e)) || null;
};

// meseriile fără piesă proprie: aceeași meserie la alt om (🧑‍🍳 → 👨‍🍳); altfel doar omul (👩‍⚕️ → 👩)
const OAMENI = ['🧑', '👨', '👩'];
function piesa(e) {
  const p = cauta(REG.piese, e);
  if (p || !String(e).includes('\u200D')) return p;
  const [om, ...rest] = fara(e).split('\u200D');
  if (!OAMENI.includes(om)) return null;
  for (const alt of OAMENI) { const q = cauta(REG.piese, [alt, ...rest].join('\u200D')); if (q) return q; }
  return cauta(REG.piese, om);
}
// grupurile: oamenii lor, unul lângă altul
const GRUPURI = {
  '👪': ['👩', '🧒', '👨'], '👨‍👩‍👧': ['👩', '👧', '👨'], '👨‍👩‍👦': ['👩', '👦', '👨'], '👩‍👦': ['👩', '👦'], '👩‍👧': ['👩', '👧'],
  '👨‍👦': ['👨', '👦'], '👨‍👧': ['👨', '👧'], '👫': ['👧', '👦'], '👭': ['👧', '👧'], '👬': ['👦', '👦'], '🧑‍🤝‍🧑': ['🧑', '🧑'],
};
const grup = (e) => GRUPURI[e] || GRUPURI[fara(e)] || null;

/** Are emoji-ul un desen (piesă sau pictogramă)? */
export const areDesen = (e) => !!(cauta(PICTO, e) || piesa(e) || grup(e));

/**
 * SVG-ul pictogramei unui emoji (șir), sau null dacă nu are desen.
 * Piesele de scenă (talpa în 0, 0, în sus până la h) sunt aduse la 80 de unități înălțime; cele de cer sunt centrate.
 * viewBox-ul e un pătrat aproximativ; potriveste() îl strânge pe desenul adevărat după ce e pe ecran.
 */
export function pictograma(e, { eticheta = '', v = 0 } = {}) {
  let interior = '';
  try {
    const p = cauta(PICTO, e);
    const g = !p && grup(e);
    if (p) interior = p.desen({ v });
    else if (g) {
      // oamenii grupului la aceeași scară (cel mai înalt ≈ 80), așezați pe același sol
      const piese = g.map((x) => cauta(REG.piese, x));
      const s = 80 / Math.max(...piese.map((q) => q.h || 100));
      const pas = 34 * (3 / Math.max(2, g.length));
      interior = piese.map((q, k) => `<g transform="translate(${((k - (g.length - 1) / 2) * pas).toFixed(1)} 40) scale(${s.toFixed(3)})">${q.desen({ v: v + k * 3, fata: 'zambet' })}</g>`).join('');
    } else {
      const q = piesa(e);
      if (!q) return null;
      const h = Math.max(12, q.h || 60);
      const s = +(80 / h).toFixed(3);
      interior = q.tip === 'cer'
        ? `<g transform="scale(${+(1.1 * s).toFixed(3)})">${q.desen({ v })}</g>`
        : `<g transform="translate(0 40) scale(${s})">${q.desen({ v, fata: 'zambet' })}</g>`;
    }
  } catch (err) {
    console.warn('pictogramă', e, err);
    return null;
  }
  const t = String(eticheta).replace(/[<>"&]/g, '');
  return `<svg class="picto" data-potriveste="1" viewBox="-56 -56 112 112" role="img"${t ? ` aria-label="${t}"` : ' aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg"><g class="picto-g">${interior}</g></svg>`;
}

/**
 * Strânge viewBox-ul fiecărei pictograme din `radacina` pe desenul ei (getBBox), cu puțin loc în jur, ca un
 * autobuz lat sau o floare subțire să umple la fel căsuța. Pictogramele ascunse (încă fără mărime) rămân cum sunt
 * și se potrivesc la următoarea chemare.
 */
export function potriveste(radacina = document) {
  for (const svg of radacina.querySelectorAll?.('svg.picto[data-potriveste]') || []) {
    try {
      const b = svg.querySelector('.picto-g').getBBox();
      if (!b.width || !b.height) continue;
      const l = Math.max(b.width, b.height) * 1.1;
      const x = b.x + b.width / 2 - l / 2;
      const y = b.y + b.height / 2 - l / 2;
      svg.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${l.toFixed(1)} ${l.toFixed(1)}`);
      svg.removeAttribute('data-potriveste');
    } catch { /* încă nu e pe ecran */ }
  }
}

/** Toate emoji-urile dintr-un text (cu variantele lor: ️, ZWJ, ton de piele, cifre cu ⃣). */
export const EMOJI = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?|[\u{1F3FB}-\u{1F3FF}])*|[0-9#*]\uFE0F?\u20E3/gu;
/** Textul fără emoji-urile lui (pentru cartonașele „🧱 propoziție”). */
export const faraEmoji = (s) => String(s || '').replace(EMOJI, '').replace(/\uFE0F/g, '').replace(/\s{2,}/g, ' ').trim();

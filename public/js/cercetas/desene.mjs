// 🎨 Desenele Cercetașului: aceleași ilustrații ca la poveștile ilustrate (public/js/ilustratii: decoruri, personaje,
// lucruri, compunerea scenei), plus piesele noi din piese.mjs (căpușa, marcajele, fluierul, bidonul…).
// Funcții pure (text SVG), deci merg și în Node: testul verifică fiecare fișă și fiecare variantă cu desen.
import { REG } from '../ilustratii/index.mjs';
import { planifica, ilustreaza, bucati, inteles } from '../ilustratii/compune.mjs';
import { pictograma, areDesen } from '../ilustratii/pictograma.mjs';
import { PIESE_CERCETAS, pictogramaCercetas } from './piese.mjs';

/** Registrul ilustrațiilor, cu piesele cercetașului adăugate (registrul poveștilor rămâne neschimbat). */
export const REG_C = { piese: { ...REG.piese, ...PIESE_CERCETAS }, decoruri: REG.decoruri };

// „departe:🐻”: un animal departe, mic, spre orizont (ursul se vede de departe, nu lângă copii)
const DEPARTE = 'departe:';
const desparte = (scena) => {
  const tot = String(scena || '').split(/\s+/).filter(Boolean);
  return { aproape: tot.filter((x) => !x.startsWith(DEPARTE)).join(' '), departe: tot.filter((x) => x.startsWith(DEPARTE)).map((x) => x.slice(DEPARTE.length)) };
};

/** Ilustrația unei fișe sau a unui cadru de clip (SVG întreg, 400 × 300). */
export function desen(scena, id = 'cercetas', text = '') {
  const { aproape, departe } = desparte(scena);
  const carte = { id, pagini: [{ scena: aproape, text }] };
  const [plan] = planifica(carte, REG_C, { timp: /🌙|⭐|carul-mare|🌕/.test(scena) ? 'noapte' : 'zi' });
  let svg = ilustreaza(carte.pagini[0], plan, { reg: REG_C, id, idx: 0 });
  departe.forEach((e, i) => {
    const p = REG_C.piese[e];
    if (!p) return;
    const s = (34 / (p.h || 100)).toFixed(3);
    // după decor (care se termină înaintea personajelor): mic, pe dealul din dreapta
    const g = `<g class="cs-departe" transform="translate(${334 - i * 40} 214) scale(-${s} ${s})">${p.desen({ v: 1 })}</g>`;
    const k = svg.indexOf('<g class="il-pers">');
    svg = k > 0 ? svg.slice(0, k) + g + svg.slice(k) : svg.replace(/<\/svg>$/, `${g}</svg>`);
  });
  return svg;
}

/** Are cheia un desen (pictogramă sau piesă de cercetaș)? */
export const areDesenC = (e) => !!PIESE_CERCETAS[e] || areDesen(e);
/** Pictograma unei chei (emoji desenat sau piesă de cercetaș), ori null. */
export const picto = (e, eticheta = '') => (PIESE_CERCETAS[e] ? pictogramaCercetas(e, eticheta) : pictograma(e, { eticheta }));

/** Ce bucăți ale unei scene nu înțelege motorul ilustrațiilor (lista goală = scena e bună). */
export function necunoscute(scena) {
  const { aproape, departe } = desparte(scena);
  return [...bucati(aproape).em.filter((e) => !inteles(e, REG_C)), ...departe.filter((e) => !REG_C.piese[e]).map((e) => DEPARTE + e)];
}
/** Câte personaje și lucruri desenate are scena (cel puțin unul, ca fișa să aibă un desen adevărat). */
export const pieseDesenate = (scena) => bucati(desparte(scena).aproape).em.filter((e) => ['personaj', 'obiect'].includes(REG_C.piese[e]?.tip)).length;

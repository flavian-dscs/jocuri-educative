// 🏝️ Ținutul Meșterilor, insula 1 „Câmpia”: lumea generată din cod (aceeași pe telefon și pe server).
// Serverul păstrează doar bucățile pe care le-a schimbat copilul; restul se face din nou de aici, la fel de fiecare dată.
// Nordul e spre z mic (busola din joc arată N spre -z).
//
//      N
//   ┌──────────────────────── far (26, 5–7) ──────┐
//   │  pădure        │ pârâu x = 38–42 │  grâul   │
//   │  sat, Kooli    │  ═══ pod ═══    │  (46–54) │
//   │  grădina       │  moara (36–38)  │          │
//   └─────────────────────────────────────────────┘
import { Lume } from '../../js/motor/lume.mjs';
import { ID } from '../../js/motor/blocuri.mjs';

export const MARIME = { x: 4, y: 2, z: 4 }; // bucăți de 16: 64 × 32 × 64 de cuburi
export const SOL = 9; // ultimul strat de iarbă (copilul stă la y = 10)
export const RAU = { x0: 38, x1: 42 }; // pârâul, de la nord la sud
export const FAR = { x: 26, z: 6, bec: [26, 16, 6], priza: [26, 10, 8], scanteie: [26, 10, 13] };

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** E uscat (insulă) în coloana (x, z)? Un cerc cu marginea puțin vălurită, plus locul farului. */
export function uscat(x, z) {
  const dx = x + 0.5 - 32;
  const dz = z + 0.5 - 32;
  const a = Math.atan2(dz, dx);
  const raza = 28 + Math.sin(a * 3) * 1.2 + Math.cos(a * 5 + 1) * 0.8;
  if (Math.hypot(dx, dz) < raza) return true;
  return Math.hypot(x + 0.5 - FAR.x, z + 0.5 - FAR.z) < 5;
}
const inRau = (x) => x >= RAU.x0 && x <= RAU.x1;

const COPACI = [[8, 44], [11, 49], [7, 52], [13, 54], [10, 40], [15, 51], [9, 14], [13, 17], [16, 13], [48, 46], [52, 50], [47, 16], [18, 56]];
const PIETRE = [[20, 22], [21, 22], [31, 46], [12, 30], [33, 18], [49, 40]];
const CUPRU = [[29, 12], [30, 13], [23, 13]];
const FLORI = [[22, 40], [24, 42], [23, 44], [26, 41], [21, 50], [25, 49], [27, 52], [30, 38], [14, 24], [17, 21]];

/** Lumea generată a insulei. */
export function genereaza() {
  const L = new Lume(MARIME);
  const put = (x, y, z, v) => L.set(x, y, z, v, { faraSalvare: true });
  for (let x = 0; x < L.X; x++)
    for (let z = 0; z < L.Z; z++) {
      const u = uscat(x, z);
      if (u && inRau(x)) {
        // pârâul: apă adâncă de 4, cu albia de nisip
        for (let y = 0; y <= 4; y++) put(x, y, z, y < 3 ? ID.piatra : ID.nisip);
        for (let y = 5; y <= SOL; y++) put(x, y, z, ID.apa);
      } else if (u) {
        const dx = x + 0.5 - 32;
        const dz = z + 0.5 - 32;
        const margine = Math.hypot(dx, dz) > 25.5 && Math.hypot(x + 0.5 - FAR.x, z + 0.5 - FAR.z) > 4;
        for (let y = 0; y <= SOL; y++) put(x, y, z, y < 6 ? ID.piatra : y < SOL ? (margine ? ID.nisip : ID.pamant) : margine ? ID.nisip : ID.iarba);
      } else {
        // marea din jur
        for (let y = 0; y <= 2; y++) put(x, y, z, ID.nisip);
        for (let y = 3; y <= SOL; y++) put(x, y, z, ID.apa);
      }
    }
  const r = rng(1234);
  // copacii: trunchi de 4 și coroană de frunze
  for (const [x, z] of COPACI) {
    for (let y = SOL + 1; y <= SOL + 4; y++) put(x, y, z, ID.trunchi);
    for (let y = SOL + 3; y <= SOL + 6; y++)
      for (let a = -1; a <= 1; a++)
        for (let b = -1; b <= 1; b++) {
          if (y <= SOL + 4 && !a && !b) continue;
          if (y === SOL + 6 && (a && b)) continue;
          if (r() < 0.08) continue;
          put(x + a, y, z + b, ID.frunze);
        }
  }
  for (const [x, z] of PIETRE) put(x, SOL + 1, z, ID.piatra);
  for (const [x, z] of CUPRU) put(x, SOL + 1, z, ID.cupru);
  for (const [x, z] of FLORI) put(x, SOL + 1, z, ID.flori);
  // câmpul de grâu, dincolo de pârâu
  for (let x = 46; x <= 54; x++)
    for (let z = 28; z <= 36; z++) {
      put(x, SOL, z, ID.pamant);
      if ((x + z) % 3 !== 0) put(x, SOL + 1, z, ID.grau);
    }
  // casa lui Ursi (scânduri, acoperiș de țiglă, ușa spre sud)
  for (let x = 27; x <= 30; x++)
    for (let z = 28; z <= 31; z++)
      for (let y = SOL + 1; y <= SOL + 3; y++) {
        const perete = x === 27 || x === 30 || z === 28 || z === 31;
        if (!perete) continue;
        if (z === 31 && x === 28 && y <= SOL + 2) continue; // ușa
        put(x, y, z, ID.scanduri);
      }
  for (let x = 26; x <= 31; x++) for (let z = 27; z <= 32; z++) put(x, SOL + 4, z, ID.tigla);
  // straturile grădinii lui Frunzi (pământ de flori, în mijlocul locului pentru gard)
  for (let x = 15; x <= 17; x++) for (let z = 45; z <= 47; z++) put(x, SOL, z, ID.pamant);
  // farul: turn de piatră albă, becul sus, priza jos (spre sud) și Piatra Scânteii
  for (let y = SOL + 1; y <= SOL + 6; y++)
    for (let x = FAR.x - 1; x <= FAR.x + 1; x++)
      for (let z = FAR.z - 1; z <= FAR.z + 1; z++) put(x, y, z, ID['piatra-far']);
  put(...FAR.bec, ID.bec);
  put(FAR.bec[0], FAR.bec[1] + 1, FAR.bec[2], ID.tigla);
  put(...FAR.priza, ID.priza);
  put(...FAR.scanteie, ID.scanteie);
  L.murdare.clear();
  L.schimbate.clear();
  return L;
}

// cuburile din lumea generată pe care copilul le poate lua (restul sunt ale insulei: casa lui Ursi, farul, pământul)
const DIN_LUME = new Set([ID.trunchi, ID.flori, ID.grau, ID.cupru]);
/** Poate copilul lua cubul? v = ce e acum, g = ce era în lumea generată, y = stratul. */
export function seIa(v, g, y) {
  if (!v || v === ID.apa) return false;
  if (v !== g) return v !== ID.bec && v !== ID.scanteie && v !== ID.priza; // pus de copil
  return DIN_LUME.has(v) || (v === ID.piatra && y > SOL);
}
/** Poate copilul pune un cub aici? (nu în pârâu sau în mare: acolo e nevoie de pod; nu peste becul farului) */
export function sePune(L, x, y, z) {
  if (!L.inauntru(x, y, z) || y <= 0) return false;
  const v = L.get(x, y, z);
  if (v && v !== ID.apa) return false;
  if (v === ID.apa) return false;
  return true;
}

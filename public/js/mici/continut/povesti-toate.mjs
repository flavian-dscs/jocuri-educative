// 📖 Poveștile săptămânilor (36, tot anul școlar), pentru 3 și 4 ani: seria 1 (săptămânile 1–8), seria 2 (9–13),
// seria 3 (14–36, câte una pe vârstă) și seriile 4 (14–25) și 5 (26–36), câte 4 pe vârstă, ca săptămânile 14–36 să aibă
// 5 povești pe vârstă, câte una pe zi (Flavian, 29.12.2026). Toate au `cartonase` pentru „🧩 Ordonează povestea” (3 la
// 3 ani, 4 la 4 ani). Pe zile, poveștile unei vârste se iau pe rând (aZilei, pentruGrupa): luni povestea din seria 3,
// apoi cele noi. Le folosesc „📚 Împreună” acasă, programul săptămânii din portalul grădiniței și „🎲 Jocul grupei”.
// Se încarcă doar fișierele nevoite: pentru o săptămână, seria ei (14–36: seria 3 și seria 4 sau 5).
const SERIA_1 = ['corpul-meu', 'familia', 'toamna', 'apa', 'ferma', 'padurea', 'iarna', 'meserii'];
const SERIA_2 = ['primavara', 'plantele', 'gazele', 'transport', 'cerul'];
const SERIA_4 = ['la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile'];
const SERIA_5 = ['timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe', 'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const SUFIXE = ['', '-2', '-3', '-4', '-5'];
/** Sufixele fișierelor unei săptămâni, în ordinea zilelor (întâi seria 3, apoi cea nouă). */
export const seriile = (saptamana) => (SERIA_1.includes(saptamana) ? [''] : SERIA_2.includes(saptamana) ? ['-2']
  : SERIA_4.includes(saptamana) ? ['-3', '-4'] : SERIA_5.includes(saptamana) ? ['-3', '-5'] : ['-3']);
const fisier = (v, x) => import(`./povesti-${v}-ani${x}.mjs`).then((m) => m.POVESTI);
const serie = (x, varste = [3, 4]) => Promise.all(varste.map((v) => fisier(v, x))).then((l) => l.flat());

/** Toate poveștile, întâi cele de 3 ani, apoi cele de 4 (fiecare pe serii); cu `varsta` (3 sau 4), doar ale ei. */
export async function toate(varsta) {
  const varste = varsta === 3 || varsta === 4 ? [varsta] : [3, 4];
  const s = (await Promise.all(SUFIXE.map((x) => serie(x, varste)))).flat();
  return varste.flatMap((v) => s.filter((p) => p.varsta === v));
}

/** Poveștile unei săptămâni (id-ul din „Ideea zilei”): întâi cele de 3 ani, apoi cele de 4. */
export async function aleSaptamanii(saptamana) {
  const l = (await Promise.all(seriile(saptamana).map((x) => serie(x)))).flat();
  return l.filter((p) => p.saptamana === saptamana).sort((a, b) => a.varsta - b.varsta);
}

/** Vârsta poveștilor pentru o grupă: mica → 3 ani, mijlocie și mare → 4 ani. */
export const varstaGrupei = (nivel) => (nivel === 'mica' ? 3 : 4);

/**
 * Poveștile cu cartonașe ale unei vârste (3 sau 4 ani), în ordinea în care se citesc pe zile; dacă vârsta nu are
 * niciuna, toate cele cu cartonașe. Ziua `zi` (1–5, luni–vineri) ia povestea `(zi − 1) mod n`: cu 5 povești, câte una
 * pe zi; cu 2, luni, miercuri și vineri prima, marți și joi a doua.
 */
export function deCitit(povesti, varsta) {
  const cu = povesti.filter((p) => p.cartonase?.length);
  const ale = cu.filter((p) => p.varsta === varsta);
  return ale.length ? ale : cu;
}
/** Povestea zilei `zi` (1–5) pentru vârsta `varsta`, sau null. Aceeași la grupă (🎲 Jocul grupei) și acasă (📚 Împreună). */
export function aZilei(povesti, varsta, zi = 1) {
  const l = deCitit(povesti, varsta);
  if (!l.length) return null;
  const k = Math.max(0, Math.round(Number(zi) || 1) - 1);
  return l[k % l.length];
}
/** Zilele (1–5) în care povestea `p` e povestea zilei, la vârsta ei; [] dacă nu intră în rotație (fără cartonașe). */
export function zileleLui(povesti, p) {
  const l = deCitit(povesti, p.varsta);
  const i = l.indexOf(p);
  return i < 0 ? [] : [1, 2, 3, 4, 5].filter((z) => (z - 1) % l.length === i);
}
/** Povestea potrivită grupei (mica → 3 ani, mijlocie și mare → 4 ani) în ziua `zi`, dintre cele cu cartonașe. */
export function pentruGrupa(povesti, nivel, zi = 1) {
  return aZilei(povesti, varstaGrupei(nivel), zi);
}

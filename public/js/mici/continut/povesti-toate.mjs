// 📖 Poveștile săptămânilor (36, tot anul școlar), pentru 3 și 4 ani: seria 1 (săptămânile 1–8), seria 2 (9–13) și
// seria 3 (14–36), toate cu `cartonase` pentru „🧩 Ordonează povestea” (3 la 3 ani, 4 la 4 ani). O săptămână poate avea
// mai multe povești pe vârstă: pe zile, se iau pe rând (aZilei, pentruGrupa). Le folosesc „📚 Împreună” acasă,
// programul săptămânii din portalul grădiniței și „🎲 Jocul grupei”. Se încarcă doar seria nevoită.
const SERIA_1 = ['corpul-meu', 'familia', 'toamna', 'apa', 'ferma', 'padurea', 'iarna', 'meserii'];
const SERIA_2 = ['primavara', 'plantele', 'gazele', 'transport', 'cerul'];
const sufix = (saptamana) => (SERIA_1.includes(saptamana) ? '' : SERIA_2.includes(saptamana) ? '-2' : '-3');
const serie = (x) => Promise.all([import(`./povesti-3-ani${x}.mjs`), import(`./povesti-4-ani${x}.mjs`)]).then(([a, b]) => [...a.POVESTI, ...b.POVESTI]);

/** Toate poveștile, întâi cele de 3 ani, apoi cele de 4 (fiecare în ordinea săptămânilor). */
export async function toate() {
  const s = await Promise.all(['', '-2', '-3'].map(serie));
  return [3, 4].flatMap((v) => s.flat().filter((p) => p.varsta === v));
}

/** Poveștile unei săptămâni (id-ul din „Ideea zilei”): întâi cele de 3 ani, apoi cele de 4. */
export async function aleSaptamanii(saptamana) {
  return (await serie(sufix(saptamana))).filter((p) => p.saptamana === saptamana).sort((a, b) => a.varsta - b.varsta);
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

// 📖 Poveștile săptămânilor (36, tot anul școlar), pentru 3 și 4 ani: seria 1 (săptămânile 1–8), seria 2 (9–13),
// seria 3 (14–36, câte una pe vârstă) și seriile 4 (14–25) și 5 (26–36), câte 4 pe vârstă, ca săptămânile 14–36 să aibă
// 5 povești pe vârstă, câte una pe zi (Flavian, 29.12.2026). Toate au `cartonase` pentru „🧩 Ordonează povestea” (3 la
// 3 ani, 4 la 4 ani). Pe zile, poveștile unei vârste se iau pe rând (aZilei, pentruGrupa): luni povestea din seria 3,
// apoi cele noi. Le folosesc „📚 Împreună” acasă, programul săptămânii din portalul grădiniței și „🎲 Jocul grupei”.
// Se încarcă doar fișierele nevoite: pentru o săptămână, seria ei (14–36: seria 3 și seria 4 sau 5).
// 📖 5 și 6 ani (31.12.2026, propunerea 7 din analiza pieței): câte o poveste pe săptămână și vârstă, pe tot anul (36 + 36),
// mai lungi, cu o problemă de rezolvat, o întrebare „Ce ai fi făcut tu?” și cartonașe (5 la 5 ani, 6 la 6 ani). Fișierele
// lor: povesti-5-ani.mjs și povesti-6-ani.mjs (săptămânile 1–8), -2 (9–13), -3 (14–25), -4 (26–36). La grupa mare
// (5–6 ani), povestea zilei se ia pe rând: luni cea de 5 ani, marți cea de 6 ani, apoi cele de 4 ani (VARSTE_GRUPEI).
const SERIA_1 = ['corpul-meu', 'familia', 'toamna', 'apa', 'ferma', 'padurea', 'iarna', 'meserii'];
const SERIA_2 = ['primavara', 'plantele', 'gazele', 'transport', 'cerul'];
const SERIA_4 = ['la-gradinita', 'emotiile', 'bunatatea', 'casa', 'hrana', 'hainele', 'cresc', 'vremea', 'petrecerea', 'povestile', 'muzica', 'culorile'];
const SERIA_5 = ['timpul', 'constructii', 'teatrul', 'exploratori', 'strada', 'oameni-munca', 'natura', 'animale-departe', 'sportul', 'ce-vreau-sa-fiu', 'scoala'];
const SUFIXE = ['', '-2', '-3', '-4', '-5'];
/** Sufixele fișierelor unei săptămâni, în ordinea zilelor (întâi seria 3, apoi cea nouă). */
export const seriile = (saptamana) => (SERIA_1.includes(saptamana) ? [''] : SERIA_2.includes(saptamana) ? ['-2']
  : SERIA_4.includes(saptamana) ? ['-3', '-4'] : SERIA_5.includes(saptamana) ? ['-3', '-5'] : ['-3']);
/** La 5 și 6 ani, câte un fișier pe bucată de an: 1–8, 9–13, 14–25, 26–36. */
export const seriile56 = (saptamana) => (SERIA_1.includes(saptamana) ? [''] : SERIA_2.includes(saptamana) ? ['-2']
  : SERIA_4.includes(saptamana) ? ['-3'] : SERIA_5.includes(saptamana) ? ['-4'] : []);
const SUFIXE_56 = ['', '-2', '-3', '-4'];
export const VARSTE = [3, 4, 5, 6];
const fisier = (v, x) => import(`./povesti-${v}-ani${x}.mjs`).then((m) => m.POVESTI);
const fisiereDe = (v, saptamana) => (saptamana === undefined ? (v >= 5 ? SUFIXE_56 : SUFIXE) : v >= 5 ? seriile56(saptamana) : seriile(saptamana));

/**
 * Toate poveștile, pe vârste (3, 4, 5, 6 ani; fiecare pe serii); cu `varsta` (3–6 sau o listă de vârste), doar ale lor,
 * în ordinea dată.
 */
export async function toate(varsta) {
  const varste = Array.isArray(varsta) ? varsta.filter((v) => VARSTE.includes(v)) : VARSTE.includes(varsta) ? [varsta] : VARSTE;
  const l = await Promise.all(varste.map((v) => Promise.all(fisiereDe(v).map((x) => fisier(v, x))).then((x) => x.flat())));
  return l.flat();
}

/** Poveștile unei săptămâni (id-ul din „Ideea zilei”), pe vârste: întâi cele de 3 ani, apoi 4, 5 și 6. */
export async function aleSaptamanii(saptamana) {
  const l = (await Promise.all(VARSTE.flatMap((v) => fisiereDe(v, saptamana).map((x) => fisier(v, x))))).flat();
  return l.filter((p) => p.saptamana === saptamana).sort((a, b) => a.varsta - b.varsta);
}

/** Vârsta poveștilor pentru o grupă: mica → 3 ani, mijlocie → 4 ani, mare → 5 ani (apoi 6 și 4, VARSTE_GRUPEI). */
export const varstaGrupei = (nivel) => (nivel === 'mica' ? 3 : nivel === 'mare' ? 5 : 4);
/** Ordinea vârstelor în care se iau poveștile zilei: la grupa mare, 5 ani, 6 ani, apoi cele de 4 ani. */
export const VARSTE_GRUPEI = { mica: [3], mijlocie: [4], mare: [5, 6, 4] };
/** Ordinea vârstelor pentru un copil (acasă): 3 → [3], 4 → [4], 5 → [5, 6, 4] (ca la grupa mare), 6 → [6, 5, 4]. */
export const varsteDeCitit = (v) => (Array.isArray(v) ? v : v === 3 ? [3] : v === 6 ? [6, 5, 4] : v === 5 ? [5, 6, 4] : [4]);
/** Grupa la care o vârstă e povestea zilei („🎲” din programul educatoarei): 3 → mica, 4 → mijlocie, 5–6 → mare. */
export const grupaVarstei = (v) => (v === 3 ? 'mica' : v >= 5 ? 'mare' : 'mijlocie');

/**
 * Poveștile cu cartonașe ale unei vârste (3–6 ani sau o listă de vârste, varsteDeCitit), în ordinea în care se citesc pe
 * zile; dacă vârstele nu au niciuna, toate cele cu cartonașe. Ziua `zi` (1–5, luni–vineri) ia povestea `(zi − 1) mod n`: cu 5 povești, câte una
 * pe zi; cu 2, luni, miercuri și vineri prima, marți și joi a doua.
 */
export function deCitit(povesti, varsta) {
  const cu = povesti.filter((p) => p.cartonase?.length);
  const ale = varsteDeCitit(varsta).flatMap((v) => cu.filter((p) => p.varsta === v));
  return ale.length ? ale : cu;
}
/** Povestea zilei `zi` (1–5) pentru vârsta `varsta`, sau null. Aceeași la grupă (🎲 Jocul grupei) și acasă (📚 Împreună). */
export function aZilei(povesti, varsta, zi = 1) {
  const l = deCitit(povesti, varsta);
  if (!l.length) return null;
  const k = Math.max(0, Math.round(Number(zi) || 1) - 1);
  return l[k % l.length];
}
/** Zilele (1–5) în care povestea `p` e povestea zilei la grupa vârstei ei; [] dacă nu intră în rotație (fără cartonașe). */
export function zileleLui(povesti, p) {
  const l = deCitit(povesti, VARSTE_GRUPEI[grupaVarstei(p.varsta)]);
  const i = l.indexOf(p);
  return i < 0 ? [] : [1, 2, 3, 4, 5].filter((z) => (z - 1) % l.length === i);
}
/** Povestea potrivită grupei (mica → 3 ani, mijlocie → 4 ani, mare → 5, 6, apoi 4 ani) în ziua `zi`, dintre cele cu cartonașe. */
export function pentruGrupa(povesti, nivel, zi = 1) {
  return aZilei(povesti, VARSTE_GRUPEI[nivel] || [varstaGrupei(nivel)], zi);
}

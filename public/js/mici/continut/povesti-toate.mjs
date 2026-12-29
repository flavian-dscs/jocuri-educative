// 📖 Poveștile săptămânilor (36, tot anul școlar), pentru 3 și 4 ani: seria 1 (săptămânile 1–8), seria 2 (9–13) și
// seria 3 (14–36, câte una la 3 ani și una la 4 ani, cu `cartonase` pentru „🧩 Ordonează povestea”). Le folosesc
// „📚 Împreună” acasă, programul săptămânii din portalul grădiniței și „🎲 Jocul grupei”. Se încarcă doar seria nevoită.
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

/** Povestea potrivită grupei (mica → 3 ani, mijlocie și mare → 4 ani), dintre cele cu cartonașe. */
export function pentruGrupa(povesti, nivel) {
  const cu = povesti.filter((p) => p.cartonase?.length);
  return cu.find((p) => p.varsta === (nivel === 'mica' ? 3 : 4)) || cu[0] || null;
}

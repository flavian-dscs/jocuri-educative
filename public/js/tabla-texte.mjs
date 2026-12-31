// 🎓 Școala jocurilor lui Kooli: ce spune Kooli la toate jocurile de masă în doi (Moara, Mancala, Pătrățelele, Damele,
// Cinci la rând, Perechi). Fiecare joc are și textele lui (<joc>-texte.mjs: lecțiile „Cum se joacă?” și sfaturile).
// Regula vocii: Kooli spune doar propoziții înregistrate (niciodată vocea telefonului), de aceea tot ce spune cu Kooli
// e o propoziție fixă, fără numele copilului. Cu familia, în balon apar și numele (acolo Kooli doar scrie).
// Le colectează scripts/voci-texte.mjs (colecția „tabla”), ca să fie înregistrate.

export const VORBE = {
  randTau: 'E rândul tău!',
  maGandesc: 'Stai puțin, mă gândesc…',
  castig: 'Bravo! M-ai bătut cinstit. Mai jucăm una?',
  pierdere: 'De data asta am câștigat eu. Data viitoare poate câștigi tu!',
  egal: 'Egalitate! Suntem la fel de buni. Mai jucăm una?',
  familie: 'Ce partidă frumoasă în familie! Mai jucați una?',
  meniuPrima: 'Acum știi regulile! Jucăm o partidă împreună?',
  meniu: 'Hai la o partidă! Cu cine jucăm?',
  lectiiGata: 'Gata, acum știi regulile!',
  renunt: 'Am strâns tabla. Jucăm altă dată!',
  arbitru: 'Eu sunt arbitrul. Vă spun al cui e rândul.',
  sfat: 'Uite, eu aș juca aici.',
  faraAjutor: 'La nivelul ăsta joci singur, fără ajutor. Tu poți!',
  nuMerge: 'Hmm, așa nu se poate. Mai încearcă!',
  lectieBine: 'Corect! Bravo!',
  lectieGresit: 'Nu chiar. Mai uită-te o dată și încearcă iar!',
  aiCastigat: 'Ai câștigat! Bravo!',
  amCastigat: 'Am câștigat eu de data asta.',
  egalitate: 'E egalitate!',
};

/** Toate textele comune de înregistrat. */
export const texteComune = () => Object.values(VORBE);

/** Textele unui joc (lecțiile, sarcinile și vorbele lui), fiecare o dată. */
export function texteJoc(LECTII, VORBE_JOC) {
  const t = [];
  for (const p of LECTII) {
    t.push(p.t);
    if (p.sarcina) t.push(p.sarcina.q);
  }
  const plat = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(plat) : x && typeof x === 'object' ? Object.values(x).flatMap(plat) : []);
  t.push(...plat(VORBE_JOC));
  return [...new Set(t)];
}

/** „1 sămânță”, „5 semințe”, „29 de semințe” (de la 20 în sus, cu „de”). */
export function cate(n, unu, multe) {
  if (n === 1) return `1 ${unu}`;
  const r = n % 100;
  return n && (r === 0 || r >= 20) ? `${n} de ${multe}` : `${n} ${multe}`;
}

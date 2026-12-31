// 🧩 Integrame: lecțiile „Cum se joacă?” și tot ce spune Kooli (o singură sursă: le arată și le citește integrame.js,
// le colectează scripts/voci-texte.mjs, colecția „integrame”, ca să fie înregistrate; cu --definitii, și ghicitorile din
// băncile de cuvinte). Regula vocii: Kooli spune doar propoziții înregistrate, niciodată cu vocea dispozitivului, așa că
// fiecare text e o propoziție fixă (fără numele copilului, fără numere schimbătoare). Până la înregistrare, Kooli scrie
// în balon și tace.

export const VORBE = {
  start: {
    gradinita: 'Uită-te la desen și ghicește cuvântul. Prima literă ți-o dau eu!',
    cp: 'Hai la integramă! Atinge un cuvânt și scrie literele cu tastele de jos.',
    scoala: 'Hai la integramă! Citește ghicitoarea și scrie cuvântul în căsuțe.',
  },
  alege: 'Întâi atinge o căsuță albă din grilă sau o ghicitoare.',
  cuvantGata: ['Bravo, ai găsit cuvântul!', 'Super, cuvântul e gata!', 'Foarte bine! Încă un cuvânt.', 'Corect! Mergem mai departe.'],
  gresit: 'Hmm, litera asta nu se potrivește aici.',
  altaLitera: 'Încearcă altă literă!',
  incrucisare: 'Uită-te și la cuvântul care trece prin căsuța asta.',
  semn: {
    Ă: 'Aproape! Aici e Ă, cu căciuliță.',
    Â: 'Aproape! Aici e Â, cu pălăriuță.',
    Î: 'Aproape! Aici e Î, cu pălăriuță.',
    Ș: 'Aproape! Aici e Ș, cu codiță.',
    Ț: 'Aproape! Aici e Ț, cu codiță.',
  },
  faraSemn: 'Aproape! Aici e litera fără semn.',
  ajutor: 'Îți arăt o literă.',
  ajutorGata: 'Ajutoarele s-au terminat la integrama asta. Încearcă tu, poți!',
  dat: 'Litera asta e dată de la început.',
  dejaBun: 'Aici e deja litera bună. Alege altă căsuță.',
  sters: 'Am șters litera. Încearcă din nou!',
  rezolvat: 'Gata! Ai rezolvat toată integrama! Bravo!',
  rezultat: 'Bravo! Mai rezolvăm o integramă?',
  nivelNou: 'Ai deschis nivelul următor!',
  toate: 'Ai rezolvat toate nivelurile materiei! Ești un maestru al integramelor!',
  continua: 'Te-am așteptat! Continuăm integrama de unde ai rămas.',
  pastrez: 'Păstrez integrama ta. O continuăm când vrei!',
  meniuPrima: 'Acum știi cum se joacă! Alege materia, apoi nivelul.',
  meniu: 'Hai la o integramă! Alege materia și nivelul.',
  niveluri: 'Alege un nivel. Cu cât nivelul e mai mare, cu atât integrama are mai multe cuvinte.',
  lectiiGata: 'Gata, acum știi să rezolvi integrame!',
  incuiat: 'Nivelul ăsta se deschide după ce rezolvi nivelul de dinainte.',
  lectieBine: 'Corect! Bravo!',
  lectieGresit: 'Nu chiar. Mai uită-te o dată și încearcă iar!',
};

/** Ce spune Kooli la o literă greșită: blând, cu un sfat (semnul literei, cuvântul care se încrucișează). */
export function deCeNu(pusa, buna, incrucisat = false) {
  const FARA = { Ă: 'A', Â: 'A', Î: 'I', Ș: 'S', Ț: 'T' };
  let t;
  if (FARA[buna] && FARA[buna] === (FARA[pusa] || pusa)) t = VORBE.semn[buna]; // A în loc de Ă (sau Â în loc de Ă)
  else if (FARA[pusa] && FARA[pusa] === buna) t = VORBE.faraSemn; // Ă în loc de A
  else t = `${VORBE.gresit} ${incrucisat ? VORBE.incrucisare : VORBE.altaLitera}`;
  return t;
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
// Integrama mică din lecții (4 coloane × 5 rânduri): 1 ➡️ CASĂ, 2 ⬇️ SOARE (din S-ul casei), 3 ➡️ URS (din R-ul soarelui).
//   C A S Ă
//   . . O .
//   . . A .
//   . U R S
//   . . E .
const L = 4;
const cel = (r, c) => r * L + c;
export const MICA = {
  lat: L,
  inalt: 5,
  cuvinte: [
    { nr: 1, c: 'CASĂ', d: 'Aici locuiești împreună cu familia ta.', poza: '🏠', dir: 'o', celule: [cel(0, 0), cel(0, 1), cel(0, 2), cel(0, 3)] },
    { nr: 2, c: 'SOARE', d: 'Strălucește pe cer ziua și ne încălzește.', poza: '☀️', dir: 'v', celule: [cel(0, 2), cel(1, 2), cel(2, 2), cel(3, 2), cel(4, 2)] },
    { nr: 3, c: 'URS', d: 'Animal mare și blănos care doarme toată iarna.', poza: '🐻', dir: 'o', celule: [cel(3, 1), cel(3, 2), cel(3, 3)] },
  ],
};
MICA.solutie = new Array(MICA.lat * MICA.inalt).fill(null);
for (const w of MICA.cuvinte) [...w.c].forEach((l, k) => (MICA.solutie[w.celule[k]] = l));
const fara = (...goale) => MICA.solutie.map((l, i) => (l == null ? null : goale.includes(i) ? '' : l));

// Un pas: t (ce spune Kooli), arata: { valori, lumina (căsuțele luminate), tinta (căsuța galbenă), ghicitori (lista) },
// nota (sub grilă), sarcina: { q, litere, bun } (copilul alege litera) sau completeaza: true (completează integrama).
export const LECTII = [
  { t: 'Aceasta e o integramă! E un joc cu cuvinte: în fiecare căsuță albă stă câte o literă.', arata: { valori: MICA.solutie }, nota: 'o integramă mică: trei cuvinte' },
  { t: 'Unele cuvinte se scriu de la stânga la dreapta, ca atunci când citești.', arata: { valori: MICA.solutie, lumina: MICA.cuvinte[0].celule }, nota: '➡️ orizontal' },
  { t: 'Alte cuvinte se scriu de sus în jos.', arata: { valori: MICA.solutie, lumina: MICA.cuvinte[1].celule }, nota: '⬇️ vertical' },
  { t: 'Fiecare cuvânt are un număr și o ghicitoare. Ghicitoarea îți spune ce cuvânt cauți. La cei mici, ghicitoarea e un desen.', arata: { valori: MICA.solutie, ghicitori: true } },
  { t: 'Unde două cuvinte se întâlnesc, ele au aceeași literă. Uite: casa și soarele au aceeași literă S.', arata: { valori: MICA.solutie, tinta: cel(0, 2) }, nota: 'o literă pentru două cuvinte' },
  { t: 'Hai să încercăm! Ghicitoarea spune: aici locuiești împreună cu familia ta.', arata: { valori: fara(cel(0, 1)), tinta: cel(0, 1), lumina: MICA.cuvinte[0].celule }, sarcina: { q: 'Ce literă lipsește?', litere: ['O', 'A', 'E', 'U'], bun: 'A' } },
  { t: 'Ai grijă la literele cu semn: Ă, Â, Î, Ș și Ț. Fiecare e o literă a ei, cu tasta ei.', arata: { valori: fara(cel(0, 3)), tinta: cel(0, 3), lumina: MICA.cuvinte[0].celule }, sarcina: { q: 'Care literă se potrivește la sfârșitul cuvântului?', litere: ['A', 'Ă', 'Â'], bun: 'Ă' } },
  { t: 'Căsuța galbenă e și în cuvântul care merge în jos, și în cel care merge spre dreapta.', arata: { valori: fara(cel(3, 2)), tinta: cel(3, 2), ghicitori: true }, sarcina: { q: 'Ce literă merge în amândouă cuvintele?', litere: ['N', 'R', 'L'], bun: 'R' } },
  { t: 'Super! Acum completăm împreună toată integrama. Atinge un cuvânt, apoi scrie literele cu tastele de jos.', completeaza: true },
  { t: 'Dacă te încurci, apasă „Ajutor”: îți arăt o literă. Nu ne grăbim, aici nu e niciun ceas.', nota: '💡' },
  { t: 'La fiecare clasă și la fiecare materie sunt cincizeci de niveluri, de la integrame mici la integrame mari. Hai să jucăm!', nota: '🎓' },
];
/** Pasul „completăm împreună”: literele date (prima din fiecare cuvânt) și cele de completat. */
export const COMPLETEAZA = MICA.solutie.map((l, i) => (l == null ? null : MICA.cuvinte.some((w) => w.celule[0] === i) ? l : ''));

/** Toate textele de înregistrat ale integramelor (lecțiile, sfaturile, laudele), fiecare o dată. */
export function texteDeInregistrat() {
  const t = [];
  for (const p of LECTII) {
    t.push(p.t);
    if (p.sarcina) t.push(p.sarcina.q);
  }
  for (const w of MICA.cuvinte) t.push(w.d);
  const plat = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(plat) : Object.values(x).flatMap(plat));
  t.push(...plat(VORBE));
  return [...new Set(t)];
}

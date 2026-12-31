// 🔢 Sudoku: lecțiile „Cum se joacă?” și tot ce spune Kooli (o singură sursă: le arată și le citește sudoku.js,
// le colectează scripts/voci-texte.mjs, colecția „sudoku”, ca să fie înregistrate).
// Regula vocii: Kooli spune doar propoziții înregistrate, niciodată cu vocea dispozitivului. De aceea fiecare text e o
// propoziție fixă, iar ajutorul se compune din bucăți fixe spuse una după alta: „Uite ce numere sunt pe linia asta.”,
// apoi fiecare număr („Doi.”, „Trei.”), apoi „Ce număr mai putem pune?”. Fără numele copilului în ce se spune.
import { grilaNoua, NIVELURI } from './sudoku-reguli.mjs';

/** Numerele, spuse fiecare ca propoziția lui. */
export const NUMAR = ['', 'Unu.', 'Doi.', 'Trei.', 'Patru.', 'Cinci.', 'Șase.', 'Șapte.', 'Opt.', 'Nouă.'];

export const VORBE = {
  linie: 'Uite ce numere sunt pe linia asta.',
  coloana: 'Acum, pe coloana asta.',
  cutie: 'Și în căsuța mare.',
  linieGoala: 'Pe linia asta nu e încă niciun număr.',
  coloanaGoala: 'Pe coloana asta nu e încă niciun număr.',
  cutieGoala: 'În căsuța mare nu e încă niciun număr.',
  intrebare: 'Ce număr mai putem pune?',
  multe: 'Aici pot merge mai multe numere.',
  altaCasuta: 'Hai să căutăm o căsuță mai ușoară, unde merge un singur număr!',
  secret: 'Îți spun eu ce număr merge aici.',
  atingeJos: 'Atinge-l jos!',
  corect: ['Corect! Bravo!', 'Super, se potrivește!', 'Foarte bine!', 'Bravo, ai găsit numărul!'],
  nuMerge: 'Hmm, aici nu merge.',
  peLinie: 'Numărul ăsta e deja pe linia asta.',
  peColoana: 'Numărul ăsta e deja pe coloana asta.',
  inCutie: 'Numărul ăsta e deja în căsuța mare.',
  maiUitaTe: 'Mai uită-te o dată pe linie, pe coloană și în căsuța mare.',
  altNumar: 'Încearcă alt număr!',
  sters: 'Am șters numărul. Încearcă din nou!',
  dat: 'Numărul ăsta e dat de la început. Alege o căsuță goală.',
  dejaBun: 'Aici ai pus deja numărul bun. Alege altă căsuță goală.',
  alege: 'Întâi atinge o căsuță goală, apoi alege numărul de jos.',
  linieGata: 'Ai completat o linie întreagă!',
  coloanaGata: 'Ai completat o coloană întreagă!',
  cutieGata: 'Ai completat o căsuță mare întreagă!',
  start: {
    mic: 'Hai să rezolvăm un Sudoku mic! Atinge o căsuță goală.',
    mijlociu: 'Hai la un Sudoku de 6 pe 6! Atinge o căsuță goală.',
    mare: 'Hai la un Sudoku mare, de 9 pe 9! Dacă te încurci, apasă „Ajutor”.',
    maestru: 'Acesta e un Sudoku de maestru! Gândește-te bine. Dacă te încurci, apasă „Ajutor”.',
  },
  continua: 'Te-am așteptat! Continuăm Sudoku-ul de unde ai rămas.',
  pastrez: 'Păstrez Sudoku-ul tău. Îl continuăm când vrei!',
  rezolvat: 'Gata! Ai rezolvat tot Sudoku-ul! Bravo!',
  rezultat: 'Bravo! Ai rezolvat Sudoku-ul. Mai facem unul?',
  meniuPrima: 'Acum știi regulile! Alege un Sudoku și hai să-l rezolvăm împreună.',
  meniu: 'Hai la un Sudoku! Alege cât de mare să fie.',
  lectiiGata: 'Gata, acum știi regulile Sudoku-ului!',
  incuiat: 'Nivelul ăsta se deschide după ce rezolvi nivelul de dinainte.',
  nivelNou: {
    mijlociu: 'Ai deschis un nivel nou: Sudoku mijlociu, de 6 pe 6!',
    mare: 'Ai deschis un nivel nou: Sudoku mare, de 9 pe 9!',
    maestru: 'Ai deschis un nivel nou: Sudoku de maestru!',
  },
  lectieBine: 'Corect! Bravo!',
  lectieGresit: 'Nu chiar. Mai uită-te o dată și încearcă iar!',
};

/**
 * Ce spune Kooli la „💡 Ajutor” pentru o căsuță: numerele de pe linie, de pe coloană și din căsuța mare
 * (vec = { linie, coloana, cutie }, ca în sudoku-reguli.mjs vecinii()).
 * Întoarce { bula: textul scris, vorbit: propozițiile fixe, una după alta }.
 */
export function explicatie(vec, candidati = null) {
  const lista = (v) => v.join(', ');
  const vorbit = [];
  const bula = [];
  const grup = (v, cu, gol, eticheta) => {
    if (v.length) {
      vorbit.push(cu, ...v.map((x) => NUMAR[x]));
      bula.push(`${eticheta}: ${lista(v)}.`);
    } else {
      vorbit.push(gol);
      bula.push(gol);
    }
  };
  grup(vec.linie, VORBE.linie, VORBE.linieGoala, 'Pe linia asta');
  grup(vec.coloana, VORBE.coloana, VORBE.coloanaGoala, 'Pe coloana asta');
  grup(vec.cutie, VORBE.cutie, VORBE.cutieGoala, 'În căsuța mare');
  if (candidati && candidati.length > 1) {
    vorbit.push(VORBE.multe, ...candidati.map((x) => NUMAR[x]), VORBE.altaCasuta);
    bula.push(`${VORBE.multe.slice(0, -1)}: ${lista(candidati)}. ${VORBE.altaCasuta}`);
  } else {
    vorbit.push(VORBE.intrebare);
    bula.push(VORBE.intrebare);
  }
  return { bula: bula.join(' '), vorbit: vorbit.join(' ') };
}
/** Al doilea „💡 Ajutor” la aceeași căsuță: Kooli spune numărul. */
export const secret = (v) => ({ bula: `${VORBE.secret} E numărul ${v}. ${VORBE.atingeJos}`, vorbit: `${VORBE.secret} ${NUMAR[v]} ${VORBE.atingeJos}` });
/** Numărul nu merge acolo: de ce (ciocniri = { linie, coloana, cutie }, ca în sudoku-reguli.mjs ciocniri()). */
export function deCeNu(cioc) {
  const motiv = cioc.linie.length ? VORBE.peLinie : cioc.coloana.length ? VORBE.peColoana : cioc.cutie.length ? VORBE.inCutie : VORBE.maiUitaTe;
  const t = `${VORBE.nuMerge} ${motiv} ${VORBE.altNumar}`;
  return { bula: t, vorbit: t };
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
// Un pas: t (ce spune Kooli), grila ({ n, bh, bw, randuri?, valori, lumina?: { linie?, coloana?, cutie? }, tinta? }),
// nota (sub grilă), sarcina: { q, bun } (copilul alege numărul de jos) sau completeaza: true (completează grila).
// Grila mică din lecții (soluția): 1 2 3 4 / 3 4 1 2 / 2 1 4 3 / 4 3 2 1
const S4 = [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1];
const mic = (valori, extra = {}) => ({ n: 4, bh: 2, bw: 2, valori, ...extra });
const goleste = (sol, goale) => sol.map((v, i) => (goale.includes(i) ? 0 : v));
const EX6 = grilaNoua(2024, 'mijlociu');
const EX9 = grilaNoua(1234, 'mare');
const N6 = NIVELURI.mijlociu;
const N9 = NIVELURI.mare;

export const LECTII = [
  { t: 'Acesta e un Sudoku! E un joc cu numere, ca un mic puzzle. Unele căsuțe au deja numere, iar pe celelalte le completezi tu.', grila: mic(goleste(S4, [1, 6, 8, 11, 13, 14])), nota: 'Sudoku mic: 4 × 4 căsuțe' },
  { t: 'Căsuțele puse una lângă alta, de la stânga la dreapta, fac o linie.', grila: mic(S4, { lumina: { linie: 1 } }), nota: 'o linie ➡️' },
  { t: 'Căsuțele puse una sub alta, de sus în jos, fac o coloană.', grila: mic(S4, { lumina: { coloana: 2 } }), nota: 'o coloană ⬇️' },
  { t: 'Liniile groase împart grila în căsuțe mari. Aici, fiecare căsuță mare are 4 căsuțe mici.', grila: mic(S4, { lumina: { cutie: 0 } }), nota: 'o căsuță mare 🟨' },
  { t: 'Regula e una singură: pe fiecare linie, pe fiecare coloană și în fiecare căsuță mare, fiecare număr apare o singură dată.', grila: mic(S4), nota: '1, 2, 3, 4: fiecare o singură dată' },
  { t: 'Hai să încercăm! Pe linia asta sunt numerele 1, 2 și 4.', grila: { n: 4, bh: 1, bw: 4, randuri: 1, valori: [1, 2, 0, 4], tinta: 2 }, sarcina: { q: 'Ce număr lipsește?', bun: 3 } },
  { t: 'Acum căutăm numărul pentru căsuța galbenă. Ne uităm pe linia ei, pe coloana ei și în căsuța ei mare.', grila: mic([0, 2, 0, 0, 3, 0, 0, 0, 0, 0, 4, 3, 4, 0, 0, 1], { tinta: 0, lumina: { linie: 0, coloana: 0, cutie: 0 } }), sarcina: { q: 'Ce număr merge în căsuța galbenă?', bun: 1 } },
  { t: 'Super! Acum completăm împreună un Sudoku întreg. Atinge o căsuță goală, apoi alege numărul de jos.', grila: mic(goleste(S4, [3, 5, 8, 14])), completeaza: true },
  { t: 'Ai rezolvat primul tău Sudoku! Când îl știi pe cel mic, trecem la unul mai mare: 6 pe 6, cu numerele de la 1 la 6. Aici, căsuța mare are 2 rânduri a câte 3 căsuțe.', grila: { n: 6, bh: N6.bh, bw: N6.bw, valori: EX6.date, lumina: { cutie: 0 } }, nota: 'Sudoku mijlociu: 6 × 6' },
  { t: 'Cel mai mare Sudoku are 9 pe 9 căsuțe, cu numerele de la 1 la 9, și 9 căsuțe mari de 3 pe 3. Așa îl joacă și oamenii mari!', grila: { n: 9, bh: N9.bh, bw: N9.bw, valori: EX9.date, lumina: { cutie: 4 } }, nota: 'Sudoku mare: 9 × 9' },
  { t: 'Dacă te încurci, apasă „Ajutor”: mă uit cu tine pe linie, pe coloană și în căsuța mare. Nu ne grăbim, aici nu e niciun ceas. Hai să jucăm!', nota: '🎓' },
];

/** Toate textele de înregistrat ale Sudoku-ului (lecțiile, ajutorul, laudele), fiecare o dată. */
export function texteDeInregistrat() {
  const t = [];
  for (const p of LECTII) {
    t.push(p.t);
    if (p.sarcina) t.push(p.sarcina.q);
  }
  const plat = (x) => (typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(plat) : Object.values(x).flatMap(plat));
  t.push(...plat(VORBE), ...NUMAR.filter(Boolean));
  return [...new Set(t)];
}

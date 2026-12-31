// 📖 „Citesc cu voce tare”: potrivirea dintre textul cărții și ce a auzit recunoașterea vocii, cuvânt cu cuvânt.
// Logică pură (fără ecran, fără microfon): o folosesc ecranul copilului (public/js/citire-voce.js), serverul (limitele
// numerelor primite) și testele (test/citire-voce.test.js).
//
// Reguli:
// - semnele de punctuație nu contează („mare.” = „mare”), nici literele mari, nici cratima („s-a” = „sa”);
// - diacriticele lipsă sau în plus („ș” față de „s”, „ă” față de „a”) = „aproape” (nu greșit): copilul a citit
//   cuvântul, doar recunoașterea l-a scris altfel sau l-a rostit puțin altfel;
// - o literă diferită la un cuvânt lung (de cel puțin 4 litere) = tot „aproape”;
// - cuvintele în plus (ezitări, repetări: „ăă”, „Dan, Dan are”) nu scad nimic;
// - un cuvânt al textului care nu se potrivește cu nimic = „sărit” (copilul vede doar un semn blând și „🔁 Mai încearcă”).
// Pe ecranul copilului nu apare niciun număr: doar cuvintele luminate, steluțele și „Bravo”. Numerele le vede părintele.

/** Cifrele pe care recunoașterea le scrie uneori în loc de cuvânt („3” în loc de „trei”). */
const NUMERE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece', 'douăzeci'];
/** Formele cu același înțeles la numere (în text „două”, „un”, „o”; recunoașterea poate scrie „2”, „1”). */
const ECHIVALENTE_NUMERE = { 1: ['unu', 'un', 'una', 'o'], 2: ['doi', 'două'], 12: ['doisprezece', 'douăsprezece'] };

/** Cheia de comparat a unui cuvânt: litere mici, ș/ț cu virgulă, fără punctuație, cratimă sau apostrof. */
export function cheie(cuvant) {
  return String(cuvant ?? '')
    .normalize('NFC')
    .toLocaleLowerCase('ro-RO')
    .replace(/ş/g, 'ș')
    .replace(/ţ/g, 'ț')
    .replace(/[^\p{L}\p{N}]/gu, '');
}
/** Cheia fără diacritice (ă â → a, î → i, ș → s, ț → t). */
export const faraDiacritice = (k) => String(k).replace(/[ăâ]/g, 'a').replace(/î/g, 'i').replace(/ș/g, 's').replace(/ț/g, 't').normalize('NFD').replace(/\p{M}/gu, '');

/** Distanța de editare (câte litere trebuie schimbate), oprită devreme peste `max`. */
export function distanta(a, b, max = 3) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let minRand = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < minRand) minRand = cur[j];
    }
    if (minRand > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/**
 * Cât de bine se potrivește un cuvânt auzit cu cel din text: 'bine' | 'aproape' | null (deloc).
 * t, a: chei (vezi cheie()).
 */
export function potrivire(t, a) {
  if (!t || !a) return null;
  if (t === a) return 'bine';
  if (/^\d+$/.test(t) && !/^\d+$/.test(a)) return potrivire(a, t); // „3” în text, „trei” auzit
  if (/^\d+$/.test(a)) {
    const n = Number(a);
    const forme = ECHIVALENTE_NUMERE[n] || (NUMERE[n] ? [NUMERE[n]] : []);
    if (forme.includes(t)) return 'bine';
    if (forme.some((f) => faraDiacritice(f) === faraDiacritice(t))) return 'aproape';
    return null;
  }
  const bt = faraDiacritice(t);
  const ba = faraDiacritice(a);
  if (bt === ba) return 'aproape'; // „ș” față de „s”: aproape
  if (Math.min(bt.length, ba.length) >= 4 && distanta(bt, ba, 1) <= 1) return 'aproape';
  return null;
}

/** Cuvintele unui text, cum se arată (cu punctuația lor) și cheia de comparat. Cele fără litere (emoji, „–”) nu se citesc. */
export function cuvinteText(text) {
  return String(text ?? '')
    .replace(/[\u2013\u2014]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((arata) => ({ arata, cheie: cheie(arata) }))
    .filter((c) => c.cheie);
}
/** Cuvintele auzite (cheile), din una sau mai multe bucăți de text recunoscut. */
export const cuvinteAuzite = (auzit) => (Array.isArray(auzit) ? auzit.join(' ') : String(auzit ?? '')).split(/\s+/).map(cheie).filter(Boolean);

// costurile alinierii: cuvântul potrivit 0, aproape 0,4, schimbat 1, sărit 1, unul în plus 0,6 (ezitările nu costă mult)
const COST = { bine: 0, aproape: 0.4, schimbat: 1, sarit: 1, inPlus: 0.6 };

/**
 * Aliniază textul cu ce s-a auzit și spune, pentru fiecare cuvânt al textului, cum a fost citit.
 * opt.inCurs: copilul încă citește — cuvintele de după ultimul citit sunt 'inca' (nu 'sarit').
 * Întoarce { cuvinte: [{ arata, cheie, stare: 'bine'|'aproape'|'sarit'|'inca', auzit }], total, bine, aproape, sarite,
 *            citite (bine + aproape), acuratete (0–100), tot (toate citite), urmatorul (indicele primului necitit) }.
 */
export function aliniaza(text, auzit, opt = {}) {
  const tinta = Array.isArray(text) ? text : cuvinteText(text);
  const aud = cuvinteAuzite(auzit);
  const n = tinta.length;
  const m = aud.length;
  // D[i][j]: costul cel mai mic pentru primele i cuvinte din text și primele j auzite
  const D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  const P = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); // 1 = diagonal, 2 = sărit (sus), 3 = în plus (stânga)
  for (let i = 1; i <= n; i++) (D[i][0] = i * COST.sarit), (P[i][0] = 2);
  for (let j = 1; j <= m; j++) (D[0][j] = j * COST.inPlus), (P[0][j] = 3);
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      const p = potrivire(tinta[i - 1].cheie, aud[j - 1]);
      const diag = D[i - 1][j - 1] + (p ? COST[p] : COST.schimbat);
      const sus = D[i - 1][j] + COST.sarit;
      const st = D[i][j - 1] + COST.inPlus;
      if (diag <= sus && diag <= st) (D[i][j] = diag), (P[i][j] = 1);
      else if (sus <= st) (D[i][j] = sus), (P[i][j] = 2);
      else (D[i][j] = st), (P[i][j] = 3);
    }
  // în timp ce citește: unde a ajuns? (cel mai bun prefix al textului pentru tot ce s-a auzit; la egalitate, mai departe)
  let iFinal = n;
  if (opt.inCurs) {
    let best = Infinity;
    for (let i = 0; i <= n; i++) {
      const cost = D[i][m];
      if (cost <= best) (best = cost), (iFinal = i);
    }
  }
  const stari = tinta.map((c) => ({ ...c, stare: 'inca', auzit: null }));
  let i = iFinal;
  let j = m;
  while (i > 0 || j > 0) {
    const pas = P[i][j];
    if (pas === 1) {
      const p = potrivire(tinta[i - 1].cheie, aud[j - 1]);
      stari[i - 1].stare = p || 'sarit';
      stari[i - 1].auzit = aud[j - 1];
      i--, j--;
    } else if (pas === 2) {
      stari[i - 1].stare = 'sarit';
      i--;
    } else j--;
  }
  if (!opt.inCurs) for (const c of stari) if (c.stare === 'inca') c.stare = 'sarit';
  return rezumat(stari);
}

/** Numerele unei liste de cuvinte cu stări (după aliniere sau după „Mai încearcă”). */
export function rezumat(cuvinte) {
  const total = cuvinte.length;
  const bine = cuvinte.filter((c) => c.stare === 'bine').length;
  const aproape = cuvinte.filter((c) => c.stare === 'aproape').length;
  const sarite = cuvinte.filter((c) => c.stare === 'sarit').length;
  const urm = cuvinte.findIndex((c) => c.stare === 'inca');
  return {
    cuvinte,
    total,
    bine,
    aproape,
    sarite,
    citite: bine + aproape,
    acuratete: acuratete(bine, aproape, total),
    tot: total > 0 && bine + aproape === total,
    urmatorul: urm === -1 ? total : urm,
  };
}

/** Acuratețea (0–100): cuvintele citite bine, cele „aproape” la jumătate. */
export const acuratete = (bine, aproape, total) => (total > 0 ? Math.round(((bine + aproape / 2) / total) * 100) : 0);

/** Cuvinte citite pe minut (doar cele citite bine sau aproape). */
export const cuvintePeMinut = (citite, secunde) => (secunde > 0 ? Math.round((citite * 60) / secunde) : 0);

/** Steluțele copilului (1–3): pentru că a încercat primește mereu cel puțin una. */
export const stele = (acur) => (acur >= 90 ? 3 : acur >= 70 ? 2 : 1);

/** Limitele pe care le verifică serverul la un rezultat primit. */
export const LIMITE = { cuvinte: 600, secunde: 1800, cpm: 300 };

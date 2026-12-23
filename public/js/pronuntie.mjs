// 🎤 „Repetă după mine”: logica pură (fără DOM, fără microfon), ca s-o putem testa (test/pronuntie.test.js).
// Copilul spune cuvântul străin la microfon; recunoașterea vocii se face DOAR pe dispozitiv (repeta-microfon.mjs),
// iar aici comparăm, îngăduitor, ce a auzit dispozitivul cu cuvântul cerut:
// fără accente și diacritice, fără articol, fără semne de punctuație, cu o potrivire aproximativă (Levenshtein).

/** Limba recunoașterii pentru fiecare materie (prima e cea dorită; următoarele, dacă dispozitivul n-o are pe prima). */
export const LIMBI = {
  engleza: ['en-GB', 'en-US'],
  franceza: ['fr-FR'],
  germana: ['de-DE'],
  spaniola: ['es-ES', 'es-US'],
  italiana: ['it-IT'],
};
/** Limba în care se citește cuvântul (vocea înregistrată). */
export const LIMBA_VOCE = { engleza: 'en-GB', franceza: 'fr-FR', germana: 'de-DE', spaniola: 'es-ES', italiana: 'it-IT' };
export const MAX_INCERCARI = 3;

const scurt = (lang) => String(lang || '').slice(0, 2).toLowerCase();
const COD_MATERIE = { en: 'engleza', fr: 'franceza', de: 'germana', es: 'spaniola', it: 'italiana' };
/** 'es-ES' / 'es' / 'spaniola' → 'es'. */
export function cod(limba) {
  if (LIMBI[limba]) return scurt(LIMBI[limba][0]);
  const c = scurt(limba);
  return COD_MATERIE[c] ? c : null;
}

// articolele de la începutul cuvântului (hotărâte și nehotărâte): „el gato” → „gato”, „l’uccello” → „uccello”
const ARTICOLE = {
  en: ['the', 'a', 'an'],
  fr: ['le', 'la', 'les', 'l', 'un', 'une', 'des'],
  de: ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen'],
  es: ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas'],
  it: ['il', 'lo', 'la', 'i', 'gli', 'le', 'l', 'un', 'uno', 'una'],
};

// numerele: recunoașterea scrie adesea „2” în loc de „dos”
const NUMERE = {
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
  fr: ['zero', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'],
  de: ['null', 'eins', 'zwei', 'drei', 'vier', 'funf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwolf'],
  es: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'],
  it: ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'],
};
const DOUAZECI = { en: 'twenty', fr: 'vingt', de: 'zwanzig', es: 'veinte', it: 'venti' };

/**
 * Textul fără diferențele care nu contează la pronunție: litere mici, fără accente și diacritice (é → e, ñ → n,
 * ü → u, ß → ss), fără punctuație (¿ ¡ ? ! . , ’ „ ” …), spațiile adunate, numerele scrise cu cifre → cuvinte.
 */
export function normalizeaza(text, limba = '') {
  const c = cod(limba);
  let t = String(text ?? '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[’'`´‘]/g, ' ')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (c && NUMERE[c]) t = t.replace(/\b\d+\b/g, (n) => (Number(n) <= 12 ? NUMERE[c][Number(n)] : Number(n) === 20 ? DOUAZECI[c] : n));
  return t;
}

/** Fără articolul de la început (unul singur): „los ojos” → „ojos”, „l uccello” → „uccello”. */
export function faraArticol(text, limba = '') {
  const c = cod(limba);
  const t = normalizeaza(text, limba);
  const art = ARTICOLE[c] || [];
  const cuv = t.split(' ');
  return cuv.length > 1 && art.includes(cuv[0]) ? cuv.slice(1).join(' ') : t;
}

/** Distanța Levenshtein (câte litere adăugate, șterse sau schimbate; două litere vecine inversate contează o dată). */
export function distanta(a, b) {
  a = [...String(a)];
  b = [...String(b)];
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let doua = null;
  let rand = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nou = [i];
    for (let j = 1; j <= b.length; j++) {
      nou[j] = Math.min(rand[j] + 1, nou[j - 1] + 1, rand[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (doua && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) nou[j] = Math.min(nou[j], doua[j - 2] + 1);
    }
    doua = rand;
    rand = nou;
  }
  return rand[b.length];
}

/** Cât de aproape e ce s-a auzit de cuvântul cerut: 1 = la fel, 0 = deloc (după normalizare, fără articol). */
export function asemanare(auzit, tinta, limba = '') {
  const a = faraArticol(auzit, limba).replace(/ /g, '');
  const b = faraArticol(tinta, limba).replace(/ /g, '');
  if (!a || !b) return 0;
  if (a === b) return 1;
  return Math.max(0, 1 - distanta(a, b) / Math.max(a.length, b.length));
}

export const PRAG_BINE = 0.75;
export const PRAG_APROAPE = 0.45;

/**
 * Verifică ce a auzit dispozitivul (una sau mai multe variante de transcriere) față de cuvântul cerut.
 * Întoarce { rezultat: 'bine' | 'aproape' | 'nu' | 'liniste', scor, auzit }.
 * Îngăduitor: ajunge ca o variantă să fie destul de apropiată, sau ca o bucată din ce s-a auzit să fie cuvântul
 * (copilul a spus „el gato, el gato!” sau „gato”).
 */
export function verifica(auzite, tinta, limba = '') {
  const lista = (Array.isArray(auzite) ? auzite : [auzite]).map((x) => String(x ?? '').trim()).filter(Boolean);
  if (!lista.length) return { rezultat: 'liniste', scor: 0, auzit: '' };
  const b = faraArticol(tinta, limba);
  const nb = b.split(' ').length;
  let best = { scor: -1, auzit: lista[0] };
  for (const a of lista) {
    let s = asemanare(a, tinta, limba);
    // o bucată de lungimea cuvântului cerut (de ex. cuvântul spus de două ori sau cu „este” înainte)
    const cuv = normalizeaza(a, limba).split(' ');
    for (let i = 0; i + nb <= cuv.length && s < 1; i++) s = Math.max(s, asemanare(cuv.slice(i, i + nb).join(' '), b, limba));
    if (s > best.scor) best = { scor: s, auzit: a };
  }
  const rezultat = best.scor >= PRAG_BINE ? 'bine' : best.scor >= PRAG_APROAPE ? 'aproape' : 'nu';
  return { rezultat, scor: Math.round(best.scor * 100) / 100, auzit: best.auzit };
}

/** Ce îi spunem copilului după o încercare. incercare = a câta a fost (1…3). */
export function mesaj(rezultat, incercare = 1) {
  if (rezultat === 'bine') return 'Bravo! Ai spus foarte bine! 🎉';
  if (incercare >= MAX_INCERCARI) return 'Bine că ai încercat! Mergem mai departe. 👍';
  if (rezultat === 'aproape') return 'Aproape! Mai încearcă. 💪';
  if (rezultat === 'liniste') return 'Nu te-am auzit. Apasă și spune mai tare. 🎤';
  return 'Mai încearcă! Ascultă încă o dată. 🔊';
}

const DIACRITICE_RO = /[ăâîșțşţ]/i;
const DA_NU = /^(da|nu)$/i;
/**
 * Cuvântul (sau propoziția scurtă) în limba străină pe care îl poate repeta copilul după ce a răspuns, sau null.
 * - „Ce înseamnă „el gato”?” / „Câți ani are Tom? „He is five.”” → ce e între ghilimele;
 * - „Cum se spune în spaniolă „pisică”?” / „Ce răspunzi?” / „¿Qué es esto?” / „Cu ce vedem?” → răspunsul corect;
 * - „Ce articol are cuvântul „gato” (pisică)?” → „el gato”;
 * - literele, numerele, Da/Nu, adevărat/fals, completările „…” și perechile nu se repetă.
 */
export function cuvantDeRepetat(ex) {
  if (!ex || !LIMBI[ex.subject] || ex.potrivire || !Array.isArray(ex.choices)) return null;
  const prompt = String(ex.prompt || '');
  const corect = String(ex.choices[ex.correctIndex] ?? '').trim();
  if (!corect || DA_NU.test(corect) || /lipsește|literă/i.test(prompt)) return null;
  const bun = (t) => !!t && t.length <= 40 && t.split(/\s+/).length <= 6 && !DIACRITICE_RO.test(t) && /\p{L}/u.test(t) && !/[_…]|\.\.\./.test(t);
  const art = prompt.match(/^Ce articol are cuvântul „([^”]+)”/);
  if (art) return bun(corect) ? `${corect} ${art[1]}` : null;
  const citate = [...prompt.matchAll(/„([^”]+)”/g)].map((m) => m[1].trim());
  // răspunsul e în limba străină: „Cum se spune…”, scrierea corectă, ce răspunzi / ce spui, sau o întrebare fără citat
  const raspunsStrain = !citate.length || /Cum se spune|scrierea corectă|răspunzi|Ce spui/i.test(prompt);
  if (raspunsStrain) return !/^\d+$/.test(corect) && bun(corect) && !ex.choices.some((x) => DIACRITICE_RO.test(String(x))) ? corect : null;
  // altfel, cuvântul străin e în enunț (de preferat cel de după „înseamnă”)
  const dupa = prompt.match(/înseamnă\s+„([^”]+)”/);
  const citat = dupa ? dupa[1].trim() : citate[0];
  return bun(citat) ? citat : null;
}

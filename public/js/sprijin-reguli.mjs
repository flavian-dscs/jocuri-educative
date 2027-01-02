// 🧩 Profilul de sprijin al elevului: regulile comune (serverul, pagina elevului, tema, jocurile, aplicația de acasă).
// Doar comutatoare de adaptare: fără diagnostic, fără câmp liber, fără numărul certificatului CES (minimizarea datelor:
// un profil de sprijin poate arăta o nevoie specială, deci e tratat ca dată sensibilă, art. 9 GDPR).
// Fișierul e mic și fără dependențe: îl importă la pornire aplicația de acasă, iar tema și jocurile îl aduc la nevoie.

/** Comutatoarele, în ordinea de pe ecran. `valori` doar la „Timp prelungit” (15 = ×1,5, 20 = ×2). */
export const COMUTATOARE = [
  { cheie: 'fara_graba', ic: '🐢', titlu: 'Fără grabă', desc: 'Fără cronometru; punctele vin doar din răspunsurile corecte, nu din viteză.' },
  { cheie: 'timp_prelungit', ic: '⏳', titlu: 'Timp prelungit', desc: 'Unde rămâne un cronometru, are mai mult timp.', valori: [[15, 'de 1,5 ori'], [20, 'de 2 ori']] },
  { cheie: 'variante_putine', ic: '🔢', titlu: 'Mai puține variante', desc: 'La întrebările cu variante vede cel mult 3, printre ele mereu răspunsul corect.' },
  { cheie: 'scris_usor', ic: '🔤', titlu: 'Scris ușor de citit', desc: 'Pe ecranele lui pornește singur scrisul „Ușor de citit”.' },
  { cheie: 'citite_kooli', ic: '🔊', titlu: 'Întrebări citite de Kooli', desc: 'Kooli îi citește singur întrebarea, doar unde există voce înregistrată.' },
  { cheie: 'tema_usoara', ic: '🌱', titlu: 'Tema pe nivelul lui', desc: 'Temele și provocarea zilei pornesc la nivelul mai ușor (Recapitulare), cu răspunsul corect arătat după o greșeală.' },
];
export const CHEI = COMUTATOARE.map((c) => c.cheie);
export const TIMP_VALORI = [15, 20];
export const MAX_VARIANTE = 3;

const bool = (v) => (v === true || v === 1 || v === '1' ? 1 : v === false || v === 0 || v === '0' || v == null ? 0 : undefined);

/**
 * Citește comutatoarele trimise (de învățător sau de părinte). Orice altă cheie (diagnostic, observații, text liber)
 * e refuzată: profilul are doar comutatoare. Întoarce { valori } sau { eroare }.
 */
export function normalizeaza(body, { partial = true } = {}) {
  const b = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const straine = Object.keys(b).filter((k) => !CHEI.includes(k));
  if (straine.length) return { eroare: 'Profilul de sprijin are doar comutatoare de adaptare (fără diagnostic și fără text liber).' };
  const valori = {};
  for (const k of CHEI) {
    if (!(k in b)) {
      if (!partial) valori[k] = 0;
      continue;
    }
    if (k === 'timp_prelungit') {
      const n = b[k] == null || b[k] === false || b[k] === 0 || b[k] === '0' ? 0 : Number(b[k]);
      if (n !== 0 && !TIMP_VALORI.includes(n)) return { eroare: '„Timp prelungit” poate fi de 1,5 ori sau de 2 ori.' };
      valori[k] = n;
    } else {
      const v = bool(b[k]);
      if (v === undefined) return { eroare: `Valoare nepermisă la „${COMUTATOARE.find((c) => c.cheie === k).titlu}”.` };
      valori[k] = v;
    }
  }
  return { valori };
}

/** Profilul ca obiect curat (toate cheile; 0 = oprit). */
export function curat(p) {
  const o = {};
  for (const k of CHEI) o[k] = k === 'timp_prelungit' ? (TIMP_VALORI.includes(Number(p?.[k])) ? Number(p[k]) : 0) : p?.[k] ? 1 : 0;
  return o;
}
export const areCeva = (p) => CHEI.some((k) => !!curat(p)[k]);

/** De câte ori mai mult timp, unde rămâne un cronometru (1 = normal). */
export const factorTimp = (p) => (Number(p?.timp_prelungit) === 20 ? 2 : Number(p?.timp_prelungit) === 15 ? 1.5 : 1);

/** Etichetele comutatoarelor pornite: „🐢 Fără grabă”, „⏳ Timp prelungit (de 2 ori)”… */
export function etichete(p) {
  const c = curat(p);
  return COMUTATOARE.filter((x) => c[x.cheie]).map((x) => `${x.ic} ${x.titlu}${x.valori ? ` (${x.valori.find(([v]) => v === c[x.cheie])?.[1] || ''})` : ''}`);
}

/**
 * Ce primesc ecranele elevului (tema, provocarea, jocurile de acasă): doar adaptările, fără cuvântul „profil”.
 * { fara_graba, timp, variante, scris, citite, nivel }
 */
export function adaptari(p) {
  const c = curat(p);
  return {
    fara_graba: !!c.fara_graba,
    timp: factorTimp(c),
    variante: c.variante_putine ? MAX_VARIANTE : null,
    scris: !!c.scris_usor,
    citite: !!c.citite_kooli,
    nivel: c.tema_usoara ? 'recapitulare' : null,
  };
}

/**
 * „Mai puține variante”: o copie a întrebării cu cel mult `max` variante, păstrând mereu răspunsul corect.
 * Se păstrează răspunsul corect și primele variante greșite, în ordinea în care erau (fără numere la întâmplare,
 * deci la fel de fiecare dată). Indexul răspunsului corect e `correctIndex` (școala, jocurile) sau `corect` (acasă).
 * `orig[i]` = indexul variantei i în întrebarea întreagă (pentru răspunsurile verificate de server după index).
 * Formatele noi (ordonează, perechi, coșuri…) și întrebările cu puține variante rămân cum sunt.
 */
export function maiPutine(ex, max = MAX_VARIANTE) {
  if (!ex || !Array.isArray(ex.choices) || ex.potrivire || ex.format) return ex;
  const camp = Number.isInteger(ex.correctIndex) ? 'correctIndex' : Number.isInteger(ex.corect) ? 'corect' : null;
  const n = ex.choices.length;
  if (!camp || n <= max || max < 2) return ex;
  const c = ex[camp];
  if (c < 0 || c >= n) return ex;
  const pastrate = new Set([c]);
  for (let i = 0; i < n && pastrate.size < max; i++) if (i !== c && String(ex.choices[i]) !== String(ex.choices[c])) pastrate.add(i);
  const orig = [...pastrate].sort((a, b) => a - b);
  const nou = { ...ex, choices: orig.map((i) => ex.choices[i]), orig };
  for (const k of ['correctIndex', 'corect']) if (Number.isInteger(ex[k])) nou[k] = orig.indexOf(ex[k]);
  return nou;
}

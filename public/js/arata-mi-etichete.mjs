// „👉 Arată-mi”: din textul unui pas din manual scoatem numele butoanelor de apăsat
// (scrise **îngroșat** sau între „ghilimele”) și le potrivim cu textul elementelor de pe ecran.
// Fără DOM aici, ca să se poată testa (test/arata-mi.test.js).

/** Text de comparat: fără emoji și semne, fără diacritice, cu litere mici. */
export function normal(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Numele de butoane dintr-un pas, în ordinea în care se caută: de la ultimul la primul
 * („În meniul **Clasa mea**, apăsați **🏫 Pagina clasei**” → întâi „🏫 Pagina clasei”).
 */
export function etichete(pas) {
  const gasite = [];
  for (const m of String(pas).matchAll(/\*\*(.+?)\*\*|„([^”]+)”/g)) {
    const bucata = m[1] ?? m[2];
    // în **„🏫 Pagina clasei”** ghilimelele sunt în interiorul îngroșării
    const interior = [...bucata.matchAll(/„([^”]+)”/g)].map((x) => x[1]);
    for (const t of interior.length ? interior : [bucata]) {
      const curat = t.replace(/^[„"]|[”"]$/g, '').trim();
      if (curat && curat.length <= 60 && !gasite.includes(curat)) gasite.push(curat);
    }
  }
  return gasite.reverse();
}

/**
 * Cât de bine se potrivește textul unui element cu un nume de buton (0 = deloc).
 * Butoanele doar cu semne (✕, ▶) se potrivesc numai exact.
 */
export function potrivire(textElement, eticheta) {
  const brut = String(textElement || '').replace(/\s+/g, ' ').trim();
  const e = normal(eticheta);
  if (!e) return brut === String(eticheta).trim() ? 3 : 0;
  const t = normal(brut);
  if (!t) return 0;
  if (t === e) return 3;
  if (t.startsWith(`${e} `) && t.length <= e.length + 25) return 2;
  if (t.length <= e.length + 25 && ` ${t} `.includes(` ${e} `)) return 1;
  return 0;
}

/** Prima linie de text a unui element: butoanele-opțiune au titlul sus și o descriere dedesubt. */
export function primaLinie(text) {
  return String(text || '').split('\n').map((x) => x.trim()).find(Boolean) || '';
}

/** Semnele dintr-un nume (emoji, „+”), fără litere, cifre și punctuație obișnuită. */
export const semne = (s) => String(s || '').replace(/\uFE0F/g, '').replace(/[\p{L}\p{N}\s.,;:!?()„”"'…-]+/gu, '');

/**
 * Departajare: dacă numele căutat are un semn (emoji, „+”) și elementul îl are și el, e mai probabil butonul bun
 * („🟢 Ușor” nu e „🔤 Ușor de citit”; „+ Bilet de ieșire” nu e „🎟️ Bilet de ieșire” din meniu).
 */
export function cuAcelasiSemn(textElement, eticheta) {
  const s = semne(eticheta);
  return s && String(textElement || '').replace(/\uFE0F/g, '').includes(s) ? 0.5 : 0;
}

/** Scorul unui element pentru un nume: textul vizibil, textul complet (și cel ascuns) sau doar prima linie. */
export function scorElement(innerText, textContent, eticheta) {
  const s = Math.max(potrivire(innerText, eticheta), potrivire(textContent, eticheta), potrivire(primaLinie(innerText), eticheta));
  return s ? s + cuAcelasiSemn(innerText || textContent, eticheta) : 0;
}

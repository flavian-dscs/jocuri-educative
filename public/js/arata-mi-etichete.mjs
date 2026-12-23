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

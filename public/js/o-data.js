// 🛡️ Un singur clic: un formular trimis de două ori la rând (dublu clic, atingere dublă pe telefon) nu se mai trimite a doua oară.
// Testarea v139: „💾 Trece plata” de două ori trecea aceeași plată de două ori. Se pune o dată, pe document, în faza de captură,
// așa că acoperă toate formularele paginii, oricum li s-a pus handlerul (onsubmit sau addEventListener).
const PAUZA = 1500; // ms: un dublu clic vine în ~300 ms; o a doua trimitere voită, după ce a apărut răspunsul, vine mai târziu

export function unSingurClic(doc = document) {
  if (doc.__unSingurClic) return;
  doc.__unSingurClic = true;
  doc.addEventListener('submit', (e) => {
    const f = e.target;
    const acum = Date.now();
    if (f.__trimisLa && acum - f.__trimisLa < PAUZA) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    f.__trimisLa = acum;
    // butoanele de trimitere arată că se lucrează (dezactivate) cât ține pauza
    const butoane = [...f.querySelectorAll('button[type="submit"], button:not([type])')].filter((b) => !b.disabled);
    butoane.forEach((b) => { b.disabled = true; });
    setTimeout(() => butoane.forEach((b) => { if (b.isConnected) b.disabled = false; }), PAUZA);
  }, true);
}

/** Un handler async pentru un buton: cât timp lucrează, butonul e dezactivat și al doilea clic nu face nimic. */
export function oData(fn) {
  let ocupat = false;
  return async function (e) {
    if (ocupat) return;
    ocupat = true;
    const b = e?.currentTarget;
    if (b && 'disabled' in b) b.disabled = true;
    try { return await fn.call(this, e); } finally { ocupat = false; if (b && b.isConnected) b.disabled = false; }
  };
}

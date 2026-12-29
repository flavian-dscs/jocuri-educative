// Catalogul lecțiilor din programă (același cu cel din jocuri: public/games/shared/lectii*.js).
const FISIERE = ['lectii', 'lectii-matematica', 'lectii-romana', 'lectii-stiinte', 'lectii-istorie-geografie', 'lectii-alte-materii', 'lectii-extracurricular', 'lectii-cp', 'lectii-stiai', 'lectii-stiai-0', 'lectii-stiai-1', 'lectii-stiai-2', 'lectii-stiai-3', 'lectii-stiai-4', 'plus-matematica', 'plus-romana', 'plus-limbi', 'plus-stiinte', 'plus-arte', 'plus-extra'];
let incarcare;

// Fișierele se descarcă în paralel, dar rulează în ordinea listei (async = false), ca înainte:
// primul face window.JOCURI_LECTII, celelalte îl completează. Pe internet lent, de câteva ori mai repede decât unul după altul.
function script(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = resolve;
    s.onerror = () => reject(new Error('Nu am putut încărca lista lecțiilor.'));
    document.head.append(s);
  });
}

/** Încarcă o singură dată fișierele cu lecții și întoarce window.JOCURI_LECTII. */
export function catalogLectii() {
  incarcare ??= (async () => {
    // la urmă, 🗓️ pachetele de sezon (Ș4): fiecare pachet e o lecție în „Tradiții românești” (public/js/sezon/scoala.js)
    if (!window.JOCURI_LECTII) await Promise.all([...FISIERE.map((f) => `/games/shared/${f}.js`), '/js/sezon/pachete.js', '/js/sezon/scoala.js'].map(script));
    return window.JOCURI_LECTII;
  })().catch((e) => {
    incarcare = null;
    throw e;
  });
  return incarcare;
}

/** Lecțiile unei clase, pe materii (cheile materiilor din bancă: explorare → stiinte) și unități. */
export function lectiiPeMaterii(L, grade) {
  const out = new Map();
  for (const l of L.pentru(grade)) {
    const m = L.materieJoc(l.subject);
    if (!out.has(m)) out.set(m, { subject: m, nume: L.nume[l.subject], unitati: new Map() });
    const g = out.get(m);
    if (!g.unitati.has(l.unitate)) g.unitati.set(l.unitate, []);
    g.unitati.get(l.unitate).push(l);
  }
  return [...out.values()];
}

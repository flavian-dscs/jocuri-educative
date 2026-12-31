// 📴 Portalul centrelor fără internet (testarea v140, J07), ca restul aplicației: eticheta versiunii în colț și service
// worker-ul (public/sw.js). Pagina portalului și modulele ei se păstrează pe dispozitiv la prima deschidere cu internet
// (sw.js le pune singur în cache, după ce controlează pagina). Datele (contul, grupele, prezența zilei, programul) le
// păstrează centru/api.js. Se încarcă la nevoie, după pornirea portalului (nu crește pornirea).
// Service worker-ul nu pune dinainte fișierele grădiniței (ESENTIALE e doar al școlii și al familiei): le cerem de aici,
// o dată, doar pe dispozitivele care deschid portalul.
const FISIERE = (B) => [`${B}.html`, '/css/centru.css', `/js${B}/app.js`, '/js/centru/portal.js', '/js/centru/api.js', '/js/centru/cuvinte.js', '/js/centru/ajutor.js', '/js/centru/fara-internet.js', '/js/ui.js', '/js/o-data.js', '/js/versiune.js', '/js/manual/cautare.mjs', '/js/limba/start.js', '/img/icon-192.png'];

export async function faraInternet(B) {
  try { (await import('../versiune.js')).versiune(); } catch { /* fără etichetă */ }
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  try {
    await navigator.serviceWorker.register('/sw.js');
    await navigator.serviceWorker.ready;
    // abia când pagina e controlată, cererile trec prin service worker și se păstrează (prima vizită pe dispozitiv)
    if (!navigator.serviceWorker.controller) await new Promise((gata) => { navigator.serviceWorker.addEventListener('controllerchange', gata, { once: true }); setTimeout(gata, 8000); });
    if (!navigator.serviceWorker.controller || !navigator.onLine) return;
    const cheie = `je:centru-pregatit:${B}`;
    const { VERSIUNE } = await import('../versiune.js');
    if (localStorage.getItem(cheie) === String(VERSIUNE)) return;
    await Promise.all(FISIERE(B).map((u) => fetch(u, { cache: 'no-cache' }).catch(() => null)));
    localStorage.setItem(cheie, String(VERSIUNE));
  } catch { /* fără service worker: portalul merge doar cu internet */ }
}

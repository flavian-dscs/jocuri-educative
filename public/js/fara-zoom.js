// Fără zoom accidental pe telefon (mai ales pe iPhone): copiii ating repede de două ori sau cu două degete,
// iar ecranul se mărea și nu mai revenea (pânza de pictat, jocurile 3D și tabla de scris preiau atingerile,
// deci nu se mai putea micșora la loc).
//  - atingerea dublă nu mai mărește pagina (touch-action: manipulation pe toată pagina);
//  - mărirea cu două degete e oprită (viewport fără zoom, plus gestul „gesturestart” de pe iPhone);
//  - în modul landscape, iPhone-ul nu mai mărește singur textul;
//  - dacă totuși pagina a rămas mărită (de exemplu după ce se întoarce telefonul), o readucem la normal.
// Doar pe paginile copiilor; pagina părintelui rămâne cu zoom (pentru cine are nevoie de text mare).
(function () {
  var st = document.createElement('style');
  st.textContent = 'html{touch-action:manipulation;-webkit-text-size-adjust:100%;text-size-adjust:100%}';
  document.head.appendChild(st);

  var NORMAL = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
  var meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', NORMAL);

  // iPhone (Safari și aplicația): mărirea cu două degete
  var opreste = function (e) { e.preventDefault(); };
  document.addEventListener('gesturestart', opreste, { passive: false });
  document.addEventListener('gesturechange', opreste, { passive: false });

  // dacă pagina a rămas mărită, o aducem înapoi la mărimea normală
  var t = null;
  function laNormal() {
    var vv = window.visualViewport;
    if (!vv || vv.scale <= 1.01) return;
    meta.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
    setTimeout(function () { meta.setAttribute('content', NORMAL); }, 60);
  }
  function curand() {
    clearTimeout(t);
    t = setTimeout(laNormal, 250);
  }
  window.addEventListener('orientationchange', curand);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', curand);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') curand(); });
})();

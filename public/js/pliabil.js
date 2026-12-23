// 📱 Telefoanele pliabile închise (Samsung Galaxy Z Fold și altele): ecranul din față e foarte îngust și lung,
// iar lecțiile, jocurile și tabla arată înghesuit. Le arătăm o dată pe sesiune un mesaj: „Deschideți telefonul”.
// Când telefonul se deschide (ecranul mare), mesajul dispare singur. Se poate continua și pe ecranul mic.
(function () {
  'use strict';
  if (window.top !== window) return; // în jocurile din tablă (iframe), mesajul îl arată pagina mare
  var CHEIE = 'pliabil:inchis';
  try {
    if (sessionStorage.getItem(CHEIE)) return;
  } catch (e) {}

  /** Ecranul din față al unui pliabil închis: îngust (cel mult 380 de puncte) și foarte lung (de 2,3 ori sau mai mult). */
  function ecranIngust() {
    var a = Math.min(screen.width, screen.height);
    var b = Math.max(screen.width, screen.height);
    if (!a || !b) return false;
    var tactil = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
    return tactil && a <= 380 && b / a >= 2.3;
  }
  window.ecranPliabilInchis = ecranIngust;

  var strat = null;
  function inchide(definitiv) {
    if (strat) strat.remove();
    strat = null;
    if (definitiv) {
      try {
        sessionStorage.setItem(CHEIE, '1');
      } catch (e) {}
    }
  }

  function arata() {
    if (strat || !document.body) return;
    var css = document.createElement('style');
    css.textContent =
      '.pliabil-strat{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(15,23,42,.72);font-family:"Nunito","Segoe UI",Arial,sans-serif}' +
      '.pliabil-card{width:min(100%,320px);background:#fff;color:#1e293b;border-radius:22px;padding:22px 18px 18px;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.4)}' +
      '.pliabil-ic{font-size:56px;line-height:1;display:inline-block;animation:pliabil-deschide 2.4s ease-in-out infinite}' +
      '.pliabil-card h2{margin:12px 0 8px;font-size:20px;line-height:1.25}' +
      '.pliabil-card p{margin:0 0 16px;font-size:16px;line-height:1.4;color:#475569}' +
      '.pliabil-card button{display:block;width:100%;min-height:48px;border:0;border-radius:14px;font:inherit;font-weight:800;font-size:16px;cursor:pointer}' +
      '.pliabil-ok{background:#2563eb;color:#fff;box-shadow:0 4px 0 #1d4ed8}' +
      '.pliabil-mic{margin-top:10px;background:#f1f5f9;color:#334155}' +
      '@keyframes pliabil-deschide{0%,35%{transform:scaleX(.55)}60%,100%{transform:scaleX(1)}}' +
      '@media print{.pliabil-strat{display:none}}';
    strat = document.createElement('div');
    strat.className = 'pliabil-strat';
    strat.setAttribute('role', 'dialog');
    strat.setAttribute('aria-modal', 'true');
    strat.setAttribute('aria-labelledby', 'pliabil-titlu');
    strat.innerHTML =
      '<div class="pliabil-card"><span class="pliabil-ic" aria-hidden="true">📱</span>' +
      '<h2 id="pliabil-titlu">Vă rugăm să deschideți telefonul</h2>' +
      '<p>Ecranul din față e prea mic pentru lecții și jocuri. Pe ecranul mare, din interior, totul se vede mai bine și se apasă mai ușor.</p>' +
      '<button type="button" class="pliabil-ok">Am deschis telefonul</button>' +
      '<button type="button" class="pliabil-mic">Rămân pe ecranul mic</button></div>';
    strat.appendChild(css);
    strat.querySelector('.pliabil-ok').onclick = function () {
      // dacă telefonul e încă închis, mesajul rămâne; dacă s-a deschis, dispare
      if (!ecranIngust()) return inchide(false);
      strat.querySelector('p').textContent = 'Încă se vede ecranul mic. Deschideți telefonul ca pe o carte: lecția trece singură pe ecranul mare.';
    };
    strat.querySelector('.pliabil-mic').onclick = function () {
      inchide(true);
    };
    document.body.appendChild(strat);
    strat.querySelector('.pliabil-ok').focus();
  }

  function verifica() {
    if (ecranIngust()) arata();
    else inchide(false); // telefonul s-a deschis: ecranul mare
  }
  var t = null;
  function intarziat() {
    clearTimeout(t);
    t = setTimeout(verifica, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verifica);
  else verifica();
  addEventListener('resize', intarziat);
  addEventListener('orientationchange', intarziat);
})();

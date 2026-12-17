// „🏠 Acasă” pentru jocurile care nu folosesc motorul comun (Țară, țară): butonul intră în locul gol din stânga barei de sus.
// În platformă (iframe), platforma închide jocul; altfel mergem acasă (aplicația familiei, dacă de acolo am venit).
(function () {
  function acasaUrl() {
    try {
      const r = document.referrer && new URL(document.referrer);
      if (r && r.origin === location.origin && (r.pathname.startsWith('/familie') || r.searchParams.has('copil'))) return '/familie';
    } catch {}
    return '/';
  }
  function iesi() {
    try {
      window.speechSynthesis?.cancel();
    } catch {}
    if (window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'jocuri:iesire' }, location.origin);
        return;
      } catch {}
    }
    location.href = acasaUrl();
  }
  function pune() {
    for (const bara of document.querySelectorAll('.topbar')) {
      if (bara.querySelector('.btn-acasa')) continue;
      const b = document.createElement('button');
      b.className = 'ghost-button btn-acasa';
      b.type = 'button';
      b.textContent = '🏠 Acasă';
      b.title = 'Ieși din joc';
      b.style.cssText = 'font-weight:800;white-space:nowrap;padding:8px 14px;color:#1d4ed8;background:#e8f0fe;border-radius:12px;border:0;';
      b.addEventListener('click', iesi);
      const loc = bara.firstElementChild;
      if (loc && loc.tagName === 'SPAN' && !loc.textContent.trim()) loc.replaceChildren(b);
      else bara.prepend(b);
    }
  }
  new MutationObserver(pune).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', pune);
})();

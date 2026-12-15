/* Decorul sezonului, după dată: ninge în decembrie și la început de ianuarie, cad flori de 1 Martie,
 * zboară baloane de 1 Iunie. Stratul nu se poate apăsa (nu încurcă jocurile) și se oprește din butonul
 * mic din colț (alegerea se ține minte pe acel calculator). Pe ecranele care cer mișcare redusă nu apare.
 * Pentru probă: ?sezon=iarna | martisor | iunie | nimic.
 */
(function () {
  'use strict';
  const PERIOADE = [
    { id: 'iarna', de: [12, 1], pana: [1, 7], semne: ['❄\uFE0E', '❅\uFE0E', '❆\uFE0E'], culoare: '#8ec5f2', cad: true, buton: '❄', titlu: 'ninsoarea' },
    { id: 'martisor', de: [3, 1], pana: [3, 8], semne: ['🌸', '🌷', '❤'], cad: true, buton: '🌸', titlu: 'florile' },
    { id: 'iunie', de: [5, 31], pana: [6, 2], semne: ['🎈', '🎈', '⭐', '🎉'], cad: false, buton: '🎈', titlu: 'baloanele' },
  ];
  function perioada() {
    const cerut = new URLSearchParams(location.search).get('sezon');
    if (cerut) return PERIOADE.find((p) => p.id === cerut) || null;
    const d = new Date();
    const zi = (d.getMonth() + 1) * 100 + d.getDate();
    return PERIOADE.find((p) => {
      const a = p.de[0] * 100 + p.de[1];
      const b = p.pana[0] * 100 + p.pana[1];
      return a <= b ? zi >= a && zi <= b : zi >= a || zi <= b; // peste Anul Nou
    }) || null;
  }
  const p = perioada();
  // în jocul deschis din platformă ninge deja pe pagina din jur (stratul ei acoperă și jocul)
  if (window.top !== window) return;
  if (!p || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.JOCURI_SEZON = p.id;
  const CHEIE = 'sezon:oprit';
  const oprit = () => localStorage.getItem(CHEIE) === p.id;
  const inJoc = false;

  const stil = document.createElement('style');
  stil.textContent = `
.sezon-strat{position:fixed;inset:0;pointer-events:none;z-index:46;overflow:hidden}
.sezon-fulg{position:absolute;top:-8vh;line-height:1;user-select:none;will-change:transform;animation-name:sezon-cade;animation-timing-function:linear;animation-iteration-count:infinite}
.sezon-fulg.sus{top:auto;bottom:-12vh;animation-name:sezon-urca}
@keyframes sezon-cade{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(var(--v),55vh) rotate(180deg)}100%{transform:translate(0,115vh) rotate(360deg)}}
@keyframes sezon-urca{0%{transform:translate(0,0)}50%{transform:translate(var(--v),-60vh)}100%{transform:translate(0,-125vh)}}
.sezon-buton{position:fixed;right:12px;bottom:12px;z-index:47;width:38px;height:38px;border-radius:50%;border:1px solid #0001;background:#ffffffd9;box-shadow:0 2px 8px #0002;font-size:18px;cursor:pointer;display:grid;place-items:center;padding:0}
.sezon-buton.oprit{opacity:.45;filter:grayscale(1)}
@media print{.sezon-strat,.sezon-buton{display:none}}`;

  let strat = null;
  function porneste() {
    if (strat || oprit()) return;
    strat = document.createElement('div');
    strat.className = 'sezon-strat';
    strat.setAttribute('aria-hidden', 'true');
    const n = Math.round((inJoc ? 14 : 26) * Math.min(1.4, Math.max(0.6, innerWidth / 1200)));
    for (let i = 0; i < n; i++) {
      const f = document.createElement('span');
      f.className = `sezon-fulg${p.cad ? '' : ' sus'}`;
      f.textContent = p.semne[i % p.semne.length];
      const marime = 12 + Math.random() * (p.id === 'iarna' ? 20 : 16);
      f.style.left = `${Math.random() * 100}%`;
      f.style.fontSize = `${marime}px`;
      f.style.opacity = String(p.id === 'iarna' ? 0.55 + Math.random() * 0.4 : 0.75);
      if (p.culoare) {
        f.style.color = p.culoare;
        f.style.textShadow = '0 0 2px #fff, 0 0 6px #fff';
      }
      f.style.setProperty('--v', `${(Math.random() - 0.5) * 80}px`);
      f.style.animationDuration = `${(p.cad ? 9 : 12) + Math.random() * 10}s`;
      f.style.animationDelay = `${-Math.random() * 18}s`;
      strat.append(f);
    }
    document.body.append(strat);
  }
  function opreste() {
    strat?.remove();
    strat = null;
  }
  function start() {
    document.head.append(stil);
    porneste();
    if (inJoc) return; // în jocuri, butonul e pe pagina din jur
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sezon-buton';
    b.textContent = p.buton;
    const titlu = () => {
      b.title = oprit() ? `Pornește ${p.titlu}` : `Oprește ${p.titlu}`;
      b.setAttribute('aria-label', b.title);
      b.classList.toggle('oprit', oprit());
    };
    b.onclick = () => {
      if (oprit()) {
        localStorage.removeItem(CHEIE);
        porneste();
      } else {
        localStorage.setItem(CHEIE, p.id);
        opreste();
      }
      titlu();
    };
    titlu();
    document.body.append(b);
  }
  // alegerea făcută în altă filă sau în pagina din jurul jocului
  addEventListener('storage', (e) => e.key === CHEIE && (oprit() ? opreste() : porneste()));
  if (document.body) start();
  else addEventListener('DOMContentLoaded', start);
})();

/* Decorul sezonului: ninge iarna, cad frunze toamna, flori primăvara, zboară fluturi vara, plus zilele speciale
 * (flori de 1 Martie, baloane de 1 Iunie). Administratorul alege din panou (Teme de sezon): după calendar,
 * mereu o anumită temă, sau oprite pentru toți; poate opri și doar unele teme. Pe fiecare calculator, butonul
 * mic din colț oprește decorul doar acolo. Stratul nu se poate apăsa (nu încurcă jocurile). Pe ecranele care
 * cer mișcare redusă nu apare.
 * Pentru probă: ?sezon=iarna | primavara | martisor | vara | iunie | toamna | nimic.
 */
(function () {
  'use strict';
  // în jocul deschis din platformă, decorul e deja pe pagina din jur (stratul ei acoperă și jocul)
  if (window.top !== window) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Temele. „de”/„pana” = [lună, zi]. Zilele speciale (scurte) au întâietate față de anotimpuri.
  const TEME = [
    { id: 'martisor', de: [3, 1], pana: [3, 8], semne: ['🌸', '🌷', '❤'], cad: true, buton: '🌸', titlu: 'florile de Mărțișor', special: true },
    { id: 'iunie', de: [5, 31], pana: [6, 2], semne: ['🎈', '🎈', '⭐', '🎉'], cad: false, buton: '🎈', titlu: 'baloanele de 1 Iunie', special: true },
    { id: 'iarna', de: [12, 1], pana: [2, 29], semne: ['❄︎', '❅︎', '❆︎'], culoare: '#8ec5f2', cad: true, buton: '❄', titlu: 'ninsoarea', mare: true },
    { id: 'primavara', de: [3, 1], pana: [5, 31], semne: ['🌸', '🌼', '🌷', '🦋'], cad: true, rar: true, buton: '🌼', titlu: 'florile de primăvară' },
    { id: 'vara', de: [6, 1], pana: [8, 31], semne: ['🦋', '🌻', '☀️', '🦋'], cad: false, rar: true, buton: '🦋', titlu: 'fluturii de vară' },
    { id: 'toamna', de: [9, 1], pana: [11, 30], semne: ['🍁', '🍂', '🍃', '🍂'], cad: true, buton: '🍁', titlu: 'frunzele de toamnă' },
  ];
  const CHEIE_SETARI = 'je:teme-sezon';
  const CHEIE_OPRIT = 'sezon:oprit';

  function inPerioada(t, d = new Date()) {
    const zi = (d.getMonth() + 1) * 100 + d.getDate();
    const a = t.de[0] * 100 + t.de[1];
    const b = t.pana[0] * 100 + t.pana[1];
    return a <= b ? zi >= a && zi <= b : zi >= a || zi <= b; // peste Anul Nou
  }
  function alege(setari) {
    const cerut = new URLSearchParams(location.search).get('sezon');
    if (cerut) return TEME.find((t) => t.id === cerut) || null;
    if (setari.mod === 'oprit') return null;
    if (setari.mod !== 'auto') return TEME.find((t) => t.id === setari.mod) || null;
    const oprite = setari.oprite || [];
    return TEME.find((t) => !oprite.includes(t.id) && inPerioada(t)) || null; // speciale întâi, apoi anotimpul
  }

  const stil = document.createElement('style');
  stil.textContent = `
.sezon-strat{position:fixed;inset:0;pointer-events:none;z-index:46;overflow:hidden}
.sezon-fulg{position:absolute;top:-8vh;line-height:1;user-select:none;will-change:transform;animation-name:sezon-cade;animation-timing-function:linear;animation-iteration-count:infinite}
.sezon-fulg.sus{top:auto;bottom:-12vh;animation-name:sezon-urca}
@keyframes sezon-cade{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(var(--v),55vh) rotate(180deg)}100%{transform:translate(0,115vh) rotate(360deg)}}
@keyframes sezon-urca{0%{transform:translate(0,0)}50%{transform:translate(var(--v),-60vh)}100%{transform:translate(0,-125vh)}}
.sezon-buton{position:fixed;right:max(12px,env(safe-area-inset-right));bottom:calc(20px + env(safe-area-inset-bottom));z-index:47;width:44px;height:44px;border-radius:50%;border:1px solid #0001;background:#ffffffd9;box-shadow:0 2px 8px #0002;font-size:18px;cursor:pointer;display:grid;place-items:center;padding:0}
.sezon-buton.oprit{opacity:.45;filter:grayscale(1)}
@media print{.sezon-strat,.sezon-buton{display:none}}`;

  let p = null;
  let strat = null;
  let buton = null;
  const opritAici = () => p && localStorage.getItem(CHEIE_OPRIT) === p.id;

  function porneste() {
    if (strat || !p || opritAici()) return;
    strat = document.createElement('div');
    strat.className = 'sezon-strat';
    strat.setAttribute('aria-hidden', 'true');
    const n = Math.round((p.rar ? 14 : 26) * Math.min(1.4, Math.max(0.6, innerWidth / 1200)));
    for (let i = 0; i < n; i++) {
      const f = document.createElement('span');
      f.className = `sezon-fulg${p.cad ? '' : ' sus'}`;
      f.textContent = p.semne[i % p.semne.length];
      f.style.left = `${Math.random() * 100}%`;
      f.style.fontSize = `${12 + Math.random() * (p.mare ? 20 : 16)}px`;
      f.style.opacity = String(p.mare ? 0.4 + Math.random() * 0.3 : 0.5); // discreți: trec și peste text
      if (p.culoare) {
        f.style.color = p.culoare;
        f.style.textShadow = '0 0 2px #fff, 0 0 6px #fff';
      }
      f.style.setProperty('--v', `${(Math.random() - 0.5) * 80}px`);
      f.style.animationDuration = `${(p.cad ? 9 : 12) + Math.random() * 10 + (p.rar ? 4 : 0)}s`;
      f.style.animationDelay = `${-Math.random() * 18}s`;
      strat.append(f);
    }
    document.body.append(strat);
  }
  function opreste() {
    strat?.remove();
    strat = null;
  }
  function arataButon() {
    if (!p) return buton?.remove(), (buton = null);
    if (!buton) {
      buton = document.createElement('button');
      buton.type = 'button';
      buton.className = 'sezon-buton';
      buton.onclick = () => {
        if (opritAici()) {
          localStorage.removeItem(CHEIE_OPRIT);
          porneste();
        } else {
          localStorage.setItem(CHEIE_OPRIT, p.id);
          opreste();
        }
        arataButon();
      };
      document.body.append(buton);
    }
    buton.textContent = p.buton;
    buton.title = opritAici() ? `Pornește ${p.titlu} (doar pe acest calculator)` : `Oprește ${p.titlu} (doar pe acest calculator)`;
    buton.setAttribute('aria-label', buton.title);
    buton.classList.toggle('oprit', opritAici());
  }
  /** Schimbă tema (la pornire și când vine alegerea administratorului de la server). */
  function aplica(setari) {
    const nou = alege(setari);
    if (nou?.id === p?.id) return;
    opreste();
    p = nou;
    window.JOCURI_SEZON = p?.id || null;
    porneste();
    arataButon();
  }

  function setariSalvate() {
    try {
      return JSON.parse(localStorage.getItem(CHEIE_SETARI)) || { mod: 'auto', oprite: [] };
    } catch {
      return { mod: 'auto', oprite: [] };
    }
  }
  function start() {
    document.head.append(stil);
    aplica(setariSalvate()); // imediat, cu ce știm (merge și fără internet)
    fetch('/api/tema-sezon', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => {
        if (!s) return;
        localStorage.setItem(CHEIE_SETARI, JSON.stringify(s));
        aplica(s);
      })
      .catch(() => {});
  }
  // alegerea făcută în altă filă (butonul din colț sau panoul administratorului)
  addEventListener('storage', (e) => {
    if (e.key === CHEIE_OPRIT) (opritAici() ? opreste() : porneste(), arataButon());
    if (e.key === CHEIE_SETARI) aplica(setariSalvate());
  });
  // panoul administratorului anunță schimbarea și în fila curentă
  addEventListener('teme-sezon', (e) => (localStorage.setItem(CHEIE_SETARI, JSON.stringify(e.detail)), aplica(e.detail)));
  if (document.body) start();
  else addEventListener('DOMContentLoaded', start);
})();

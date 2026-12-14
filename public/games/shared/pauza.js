/*
 * Pauza în joc: îngheață tot — cronometre, animații (mingea, șarpele), vocea și tastele —
 * și acoperă ecranul ca să nu se vadă întrebarea cât timp e pauză.
 * Se încarcă PRIMUL în pagina jocului, ca toate cronometrele jocului să treacă pe aici.
 */
(function () {
  'use strict';
  const W = window;
  const nativ = {
    setTimeout: W.setTimeout.bind(W),
    clearTimeout: W.clearTimeout.bind(W),
    setInterval: W.setInterval.bind(W),
    clearInterval: W.clearInterval.bind(W),
    raf: W.requestAnimationFrame ? W.requestAnimationFrame.bind(W) : null,
    caf: W.cancelAnimationFrame ? W.cancelAnimationFrame.bind(W) : null,
    perf: performance.now.bind(performance),
    dateNow: Date.now,
  };

  let pauzat = false;
  let inceputPauza = 0; // momentul (real) în care a început pauza curentă
  let totalPauza = 0; // cât a stat jocul în pauză, în total
  const acum = () => (pauzat ? inceputPauza : nativ.perf()) - totalPauza;

  // ---------- cronometre care se pot opri ----------
  const timere = new Map();
  let urmatorId = 1;

  function arma(id) {
    const t = timere.get(id);
    if (!t) return;
    const ramas = Math.max(0, t.scadent - acum());
    t.handle = nativ.setTimeout(() => {
      if (!timere.has(id)) return;
      if (t.repeta) {
        t.scadent = acum() + t.delay;
        arma(id);
      } else timere.delete(id);
      try {
        t.fn.apply(W, t.args);
      } catch (e) {
        nativ.setTimeout(() => {
          throw e;
        });
      }
    }, ramas);
  }

  function creeaza(fn, delay, args, repeta) {
    if (typeof fn !== 'function') return 0;
    const id = urmatorId++;
    const d = Math.max(0, Number(delay) || 0);
    timere.set(id, { fn, args, delay: repeta ? Math.max(4, d) : d, repeta, scadent: acum() + d, handle: null });
    if (!pauzat) arma(id);
    return id;
  }
  function sterge(id) {
    const t = timere.get(id);
    if (!t) return;
    nativ.clearTimeout(t.handle);
    timere.delete(id);
  }
  W.setTimeout = (fn, delay, ...args) => creeaza(fn, delay, args, false);
  W.setInterval = (fn, delay, ...args) => creeaza(fn, delay, args, true);
  W.clearTimeout = sterge;
  W.clearInterval = sterge;

  // ---------- animații pe cadre (requestAnimationFrame) ----------
  if (nativ.raf) {
    const asteapta = new Map(); // cadre cerute în timpul pauzei
    let rafId = 1;
    const reale = new Map();
    W.requestAnimationFrame = (cb) => {
      const id = rafId++;
      if (pauzat) asteapta.set(id, cb);
      else
        reale.set(
          id,
          nativ.raf((ts) => {
            reale.delete(id);
            if (pauzat) asteapta.set(id, cb);
            else cb(ts - totalPauza);
          })
        );
      return id;
    };
    W.cancelAnimationFrame = (id) => {
      asteapta.delete(id);
      if (reale.has(id)) nativ.caf(reale.get(id));
      reale.delete(id);
    };
    W.__pauzaReluareCadre = () => {
      const lista = [...asteapta];
      asteapta.clear();
      lista.forEach(([id, cb]) => reale.set(id, nativ.raf((ts) => (reale.delete(id), cb(ts - totalPauza)))));
    };
  }

  // timpul „jocului” stă pe loc cât e pauză
  performance.now = () => acum();
  const decalajData = nativ.dateNow() - nativ.perf();
  Date.now = () => Math.round(decalajData + acum());

  // ---------- tastele nu merg în pauză (în afară de Spațiu/Escape, care reiau jocul) ----------
  W.addEventListener(
    'keydown',
    (e) => {
      if (!pauzat) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (e.key === ' ' || e.key === 'Escape' || e.key === 'Enter') continua();
    },
    true
  );

  // ---------- ecranul de pauză ----------
  let strat = null;
  let animatiiOprite = [];

  function stil() {
    if (document.getElementById('pauza-stil')) return;
    const s = document.createElement('style');
    s.id = 'pauza-stil';
    s.textContent = `
.btn-pauza{border:0;border-radius:12px;padding:8px 14px;font:inherit;font-weight:800;cursor:pointer;
  background:#fde68a;color:#78350f;box-shadow:0 2px 0 #f59e0b;white-space:nowrap;touch-action:manipulation}
.btn-pauza:hover{background:#fcd34d}
.ico-pauza{display:inline-block;width:.75em;height:.85em;margin-right:.4em;vertical-align:-.1em;
  background:linear-gradient(90deg,currentColor 0 35%,transparent 35% 65%,currentColor 65%);border-radius:2px}
.topbar-right .btn-pauza{font-size:1em;padding:.6em 1.1em;border-radius:999px}
.pauza-strat{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:3vmin;background:linear-gradient(160deg,#1e3a8a,#4c1d95);color:#fff;font-family:inherit;text-align:center;padding:4vmin}
.pauza-strat .pauza-icon{width:min(16vmin,130px);height:min(18vmin,150px);background:linear-gradient(90deg,#fff 0 35%,transparent 35% 65%,#fff 65%);border-radius:8px}
.pauza-strat h2{margin:0;font-size:min(9vmin,72px);font-weight:900;letter-spacing:.02em}
.pauza-strat p{margin:0;font-size:min(3.6vmin,26px);opacity:.85}
.pauza-strat button{border:0;border-radius:999px;padding:.6em 1.6em;font:inherit;font-size:min(6vmin,48px);font-weight:900;
  background:#22c55e;color:#fff;box-shadow:0 .25em 0 #15803d;cursor:pointer;touch-action:manipulation}
.pauza-strat button:active{transform:translateY(.15em);box-shadow:0 .1em 0 #15803d}`;
    document.head.appendChild(s);
  }

  function pauza() {
    if (pauzat) return;
    pauzat = true;
    inceputPauza = nativ.perf();
    timere.forEach((t) => nativ.clearTimeout(t.handle));
    try {
      animatiiOprite = (document.getAnimations?.() || []).filter((a) => a.playState === 'running');
      animatiiOprite.forEach((a) => a.pause());
    } catch {
      animatiiOprite = [];
    }
    try {
      if (W.speechSynthesis?.speaking) W.speechSynthesis.pause();
    } catch {}
    stil();
    strat = document.createElement('div');
    strat.className = 'pauza-strat';
    strat.setAttribute('role', 'dialog');
    strat.setAttribute('aria-label', 'Pauză');
    const icon = document.createElement('div');
    icon.className = 'pauza-icon';
    const titlu = document.createElement('h2');
    titlu.textContent = 'Pauză';
    const text = document.createElement('p');
    text.textContent = 'Timpul s-a oprit. Jocul continuă de unde a rămas.';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '▶ Continuă';
    btn.addEventListener('click', continua);
    strat.append(icon, titlu, text, btn);
    document.body.appendChild(strat);
    actualizeazaButoane();
    btn.focus();
  }

  function continua() {
    if (!pauzat) return;
    totalPauza += nativ.perf() - inceputPauza;
    pauzat = false;
    strat?.remove();
    strat = null;
    animatiiOprite.forEach((a) => {
      try {
        a.play();
      } catch {}
    });
    animatiiOprite = [];
    try {
      if (W.speechSynthesis?.paused) W.speechSynthesis.resume();
    } catch {}
    [...timere.keys()].forEach(arma);
    W.__pauzaReluareCadre?.();
    actualizeazaButoane();
  }

  function actualizeazaButoane() {
    document.querySelectorAll('.btn-pauza').forEach((b) => b.setAttribute('aria-pressed', String(pauzat)));
  }

  function buton() {
    stil();
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn-pauza';
    b.title = 'Pune jocul pe pauză';
    const ic = document.createElement('span');
    ic.className = 'ico-pauza';
    b.append(ic, 'Pauză');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      pauza();
    });
    return b;
  }

  // Jocul „Țară, țară” are bara lui: punem butonul pe ecranele de joc (nu pe cel de setări)
  function puneInTaraTara() {
    document.querySelectorAll('.screen.challenge .topbar-right, .screen.duel .topbar-right').forEach((bara) => {
      if (!bara.querySelector('.btn-pauza')) bara.prepend(buton());
    });
  }
  const pornesteObservator = () => {
    if (!document.querySelector('meta[name="pauza-auto"]')) return;
    new MutationObserver(puneInTaraTara).observe(document.body, { childList: true, subtree: true });
    puneInTaraTara();
  };
  if (document.body) pornesteObservator();
  else document.addEventListener('DOMContentLoaded', pornesteObservator);

  W.JocPauza = {
    buton,
    pauza,
    continua,
    get activ() {
      return pauzat;
    },
  };
})();

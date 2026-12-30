// 🧪 Laboratorul digital al lui Labo: un singur motor pentru toate experimentele, cu câteva efecte refolosite
// (plutește, dizolvă, topire, culori, spumă, timp, urcă, lumină, atrage, straturi, vibrație, aer, electric, mișcare),
// conduse de datele experimentului (lab: vase, obiecte, pași, start). Fără biblioteci: DOM, CSS și Web Animations.
//
// Cum merge: Labo (poza + bula) spune ce pui → copilul atinge (sau trage) lucrul de pe tavă în vas → animația pregătirii
// → ÎNAINTE de rezultat, copilul alege ce crede că se va întâmpla → butonul de pornire → efectul → „ce s-a întâmplat”,
// „de ce” și „știai că”. Prezicerea greșită nu e pedepsită: „Surpriză! Și cercetătorii se înșală.”
// Vocea: fără voce sintetizată. Dacă există /audio/labo/<id>.mp3 (replicile din docs/experimente-replici.md), se aude;
// altfel Labo vorbește doar în bulă (la 3–6 ani citește adultul).
import { replici, LABO_COMUN } from './experimente.mjs';

const MASCOTA = 'labo'; // pozele lui Labo pe emoții: /img/mascote/emotii/labo-<emoție>.webp
// ⏱️ pentru secunde, minute, ore; 📅 pentru zile
const ceas = (zi) => (/secund|minut|or[ăe]\b|ore\b/i.test(zi) ? '⏱️' : '📅');
const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};
const asteapta = (ms) => new Promise((ok) => setTimeout(ok, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const anim = (e, kf, o) => { try { return e.animate(kf, { fill: 'forwards', easing: 'ease-in-out', ...o }).finished.catch(() => {}); } catch { return Promise.resolve(); } };
const emojiDin = (t) => (String(t).match(/^\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*\uFE0F?/u) || [''])[0];
const faraEmoji = (t) => String(t).slice(emojiDin(t).length).trim();

// ------------------------------------------------------------------ vocea lui Labo (doar înregistrări; tăcere dacă lipsesc)
const lipsa = new Set();
let audioAcum = null;
function opresteVocea() {
  try { audioAcum?.pause(); } catch { /* nimic */ }
  audioAcum = null;
}
function rosteste(id) {
  opresteVocea();
  if (!id || lipsa.has(id) || typeof Audio === 'undefined') return;
  const a = new Audio(`/audio/labo/${id}.mp3`);
  audioAcum = a;
  a.onerror = () => lipsa.add(id);
  a.play().catch(() => {});
}

// ------------------------------------------------------------------ sunete scurte (tonuri, nu voce)
let ac = null;
function nota(f = 440, dur = 0.5, vol = 0.12, fel = 'triangle') {
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = fel;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  } catch { /* fără sunet */ }
}

// ------------------------------------------------------------------ stilul
function stil() {
  if (document.getElementById('lx-stil')) return;
  document.head.append(el('style', { id: 'lx-stil' }, `
.lx { --em: clamp(26px, 7vw, 44px); display: flex; flex-direction: column; gap: 10px; color: #1e293b; max-width: 920px; margin: 0 auto; }
.lx-tabla { --em: clamp(40px, 6vw, 72px); font-size: 1.25rem; }
.lx-labo { display: flex; align-items: flex-start; gap: 10px; }
.lx-labo img { width: 72px; height: 72px; flex: none; border-radius: 50%; background: #e0f2fe; object-fit: contain; }
.lx-tabla .lx-labo img { width: 110px; height: 110px; }
.lx-bula { position: relative; flex: 1; background: #fff; border: 3px solid #bae6fd; border-radius: 18px; padding: 10px 14px; font-size: 1.08rem; line-height: 1.35; min-height: 48px; box-shadow: 0 2px 0 #0000000d; }
.lx-tabla .lx-bula { font-size: 1.6rem; }
.lx-mic .lx-bula { font-size: 1.15rem; }
.lx-bula::before { content: ''; position: absolute; left: -12px; top: 22px; border: 8px solid transparent; border-right-color: #bae6fd; }
.lx-bula.nou { animation: lx-bula .35s ease-out; }
@keyframes lx-bula { from { transform: scale(.96); opacity: .4; } }
.lx-bula small { display: block; color: #64748b; font-size: .8rem; margin-top: 4px; }
.lx-asculta { border: 0; background: #e0f2fe; border-radius: 50%; width: 44px; height: 44px; font-size: 22px; cursor: pointer; flex: none; }
.lx-scena { position: relative; height: clamp(230px, 46vw, 360px); border-radius: 22px; overflow: hidden; background: linear-gradient(#eaf6ff, #fdfdff 70%, #f3e9dc 70%); border: 3px solid #e2e8f0; touch-action: none; }
.lx-tabla .lx-scena { height: min(58vh, 560px); }
.lx-vase { position: absolute; inset: 8% 3% 4%; display: flex; align-items: flex-end; justify-content: space-around; gap: 3%; }
.lx-vas { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; flex: 0 1 auto; }
.lx-corp { position: relative; overflow: hidden; background: #ffffff66; border: 3px solid #ffffffee; box-shadow: inset 0 0 0 2px #94a3b855; }
.lx-lichid { position: absolute; left: 0; right: 0; bottom: 0; height: 0; background: #9fd3ff; transition: height 1s ease, background-color 1.6s ease, filter 1s; opacity: .9; }
.lx-strat { position: absolute; inset: 0; }
.lx-eticheta { font-size: .85rem; font-weight: 700; color: #475569; margin-top: 4px; text-align: center; white-space: nowrap; }
.lx-tabla .lx-eticheta { font-size: 1.2rem; }
.t-pahar .lx-corp { width: clamp(54px, 16vw, 110px); height: 78%; border-top: 0; border-radius: 0 0 16px 16px; }
.t-sticla .lx-corp { width: clamp(50px, 14vw, 96px); height: 72%; border-radius: 22px 22px 14px 14px; }
.t-sticla::before { content: ''; width: 34%; height: 9%; border: 3px solid #ffffffee; border-bottom: 0; box-shadow: inset 0 0 0 2px #94a3b855; background: #ffffff55; border-radius: 6px 6px 0 0; }
.t-bol .lx-corp { width: clamp(90px, 26vw, 200px); height: 48%; border-top: 0; border-radius: 0 0 50% 50% / 0 0 80% 80%; }
.t-lighean .lx-corp { width: min(86vw, 560px); max-width: 92%; height: 48%; border-top: 0; border-radius: 0 0 40% 40% / 0 0 60% 60%; }
.lx-vase:has(.t-lighean) .lx-vas { flex: 1; }
.t-lighean .lx-corp { width: 100%; }
.t-farfurie .lx-corp { width: clamp(90px, 26vw, 220px); height: 16%; border-radius: 50%; background: #fff; }
.t-farfurie.rotunda .lx-corp { height: auto; aspect-ratio: 1; width: clamp(160px, 44vw, 300px); }
.t-perete, .t-masa, .t-cutie, .t-robinet, .t-circuit, .t-rampa, .t-sfoara { flex: 1; }
.t-perete .lx-corp { width: 100%; height: 100%; background: #fffbea; border: 0; border-radius: 12px; box-shadow: inset 0 0 0 2px #fde68a; }
.t-masa .lx-corp { width: 100%; height: 100%; background: none; border: 0; box-shadow: none; overflow: visible; }
.t-masa .lx-corp::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 22%; background: linear-gradient(#d6a77a, #b98552); border-radius: 10px; }
.t-cutie .lx-corp { width: 80%; height: 55%; background: linear-gradient(#c69563, #a7743f); border: 0; border-radius: 10px; overflow: visible; }
.t-punga .lx-corp { width: clamp(90px, 26vw, 190px); height: 84%; border-radius: 8px; background: #ffffff88; border-top: 8px solid #60a5fa; }
.t-robinet .lx-corp, .t-circuit .lx-corp, .t-rampa .lx-corp, .t-sfoara .lx-corp { width: 100%; height: 100%; background: none; border: 0; box-shadow: none; overflow: visible; }
.lx-o { position: absolute; transform: translate(-50%, -50%); font-size: var(--em); line-height: 1; user-select: none; pointer-events: none; }
.lx-o.mic { font-size: calc(var(--em) * .55); }
.lx-gr { position: absolute; width: 6px; height: 6px; border-radius: 2px; background: #fff; box-shadow: 0 0 0 1px #94a3b8; }
.lx-bulaer { position: absolute; width: 9px; height: 9px; border-radius: 50%; border: 2px solid #ffffffdd; background: #ffffff55; pointer-events: none; }
.lx-fx { position: absolute; inset: 0; pointer-events: none; }
.lx-fx .lx-o { pointer-events: none; }
.lx-tava { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; min-height: 10px; }
.lx-item { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-width: 76px; min-height: 76px; padding: 6px 8px; border-radius: 18px; border: 3px solid #e2e8f0; background: #fff; cursor: grab; font: inherit; touch-action: none; }
.lx-item .ic { font-size: 34px; line-height: 1; }
.lx-item small { font-size: .75rem; font-weight: 700; color: #475569; max-width: 96px; }
.lx-mic .lx-item { min-width: 92px; min-height: 92px; } .lx-mic .lx-item .ic { font-size: 46px; }
.lx-tabla .lx-item { min-width: 110px; min-height: 110px; } .lx-tabla .lx-item .ic { font-size: 56px; } .lx-tabla .lx-item small { font-size: 1rem; }
.lx-item.acum { border-color: #f59e0b; box-shadow: 0 0 0 5px #fde68a; animation: lx-puls 1.2s ease-in-out infinite; }
.lx-item.folosit { opacity: .25; pointer-events: none; }
.lx-item[hidden] { display: none; }
.lx-item:disabled { cursor: default; }
@keyframes lx-puls { 50% { transform: scale(1.07); } }
.lx-ctrl { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
.lx-btn { min-height: 56px; padding: 8px 22px; border-radius: 999px; border: 0; background: #0ea5e9; color: #fff; font: inherit; font-size: 1.15rem; font-weight: 800; cursor: pointer; box-shadow: 0 4px 0 #0369a1; }
.lx-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 #0369a1; }
.lx-btn.alb { background: #fff; color: #0369a1; box-shadow: 0 3px 0 #bae6fd; border: 2px solid #bae6fd; }
.lx-tabla .lx-btn { min-height: 76px; font-size: 1.6rem; padding: 10px 30px; }
.lx-mic .lx-btn { min-height: 72px; min-width: 96px; font-size: 1.5rem; }
.lx-var { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; width: 100%; }
.lx-var button { min-height: 64px; border-radius: 18px; border: 3px solid #c7d2fe; background: #fff; font: inherit; font-size: 1.05rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 8px; justify-content: center; padding: 6px 10px; }
.lx-var button .e { font-size: 30px; }
.lx-mic .lx-var button { flex-direction: column; min-height: 110px; } .lx-mic .lx-var button .e { font-size: 54px; } .lx-mic .lx-var button .t { font-size: .85rem; color: #475569; }
.lx-tabla .lx-var button { min-height: 96px; font-size: 1.5rem; } .lx-tabla .lx-var button .e { font-size: 48px; }
.lx-var button.ales { border-color: #0ea5e9; background: #e0f2fe; }
.lx-final { display: grid; gap: 8px; }
.lx-final > div { border-radius: 16px; padding: 10px 14px; background: #f8fafc; border: 2px solid #e2e8f0; }
.lx-final .rez { background: #ecfdf5; border-color: #a7f3d0; }
.lx-final .dece { background: #eff6ff; border-color: #bfdbfe; }
.lx-final .stiai { background: #fffbeb; border-color: #fde68a; }
.lx-final .pred { background: #f5f3ff; border-color: #ddd6fe; }
.lx-tabla .lx-final { font-size: 1.4rem; }
.lx-capat { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.lx-et { position: absolute; transform: translate(-50%, 0); background: #fff; border-radius: 10px; padding: 2px 8px; font-size: .85rem; font-weight: 800; color: #0f172a; box-shadow: 0 1px 4px #0002; white-space: nowrap; }
.lx-tabla .lx-et { font-size: 1.2rem; }
.lx-zi { position: absolute; left: 50%; top: 4%; transform: translateX(-50%); background: #0ea5e9; color: #fff; border-radius: 999px; padding: 4px 16px; font-weight: 800; font-size: 1.05rem; }
.lx-text-zi { position: absolute; left: 4%; right: 4%; bottom: 3%; text-align: center; background: #ffffffdd; border-radius: 12px; padding: 4px 8px; font-weight: 700; font-size: .95rem; }
.lx-tabla .lx-text-zi, .lx-tabla .lx-zi { font-size: 1.4rem; }
.lx-raza { position: absolute; height: 0; transform-origin: 0 50%; }
.lx-spuma { position: absolute; left: -6%; right: -6%; bottom: 0; height: 0; border-radius: 40% 40% 10px 10px; background-image: radial-gradient(circle at 20% 30%, #fff8 0 6px, transparent 7px), radial-gradient(circle at 70% 60%, #fff8 0 5px, transparent 6px), radial-gradient(circle at 45% 80%, #fff6 0 8px, transparent 9px); background-size: 28px 28px; }
.lx-balon { position: absolute; left: 50%; width: 60%; aspect-ratio: .85; background: radial-gradient(circle at 35% 30%, #fff9, transparent 30%), #ef4444; border-radius: 50% 50% 48% 48%; transform: translate(-50%, 0) scale(.3); transform-origin: 50% 100%; }
.lx-coarda { position: absolute; height: 0; border-top: 5px solid #f8fafc; box-shadow: 0 1px 0 #94a3b8; }
.lx-magnet { position: absolute; width: calc(var(--em) * 1.8); height: calc(var(--em) * .8); display: flex; border-radius: 8px; overflow: hidden; font-weight: 800; color: #fff; font-size: calc(var(--em) * .38); transform: translate(-50%, -50%); }
.lx-magnet span { flex: 1; display: grid; place-items: center; }
.lx-magnet .n { background: #ef4444; } .lx-magnet .s { background: #3b82f6; }
.lx-final b { margin-right: 4px; }
@media (max-width: 480px) { .lx-labo img { width: 56px; height: 56px; } .lx-bula { font-size: 1rem; } .lx-item { min-width: 68px; min-height: 68px; } }
`));
}

// ------------------------------------------------------------------ motorul
/**
 * Pornește experimentul `opt.exp` în `loc`.
 * opt: { exp, mod: 'copil' | 'mic' | 'tabla', ton(fel), laGata({ prezis, corect, zona }) }
 * Întoarce { opreste }.
 */
export function laborator(loc, opt = {}) {
  stil();
  const e = opt.exp;
  const L = e.lab;
  const mod = opt.mod || 'copil';
  const ton = opt.ton || (() => {});
  const R = Object.fromEntries(replici(e));
  let oprit = false;
  let stare = 'salut';

  const img = el('img', { src: '/img/mascote/emotii/labo-salut.webp', alt: 'Labo, cercetătorul', width: 72, height: 72, draggable: 'false', onerror: (ev) => { if (!ev.target.dataset.rez) { ev.target.dataset.rez = '1'; ev.target.src = '/img/mascote/labo-192.webp'; } } });
  const bula = el('div', { class: 'lx-bula', role: 'status', 'aria-live': 'polite' });
  let replicaAcum = null;
  const asculta = el('button', { type: 'button', class: 'lx-asculta', 'aria-label': 'Ascultă din nou', title: 'Ascultă din nou', onclick: () => replicaAcum && rosteste(replicaAcum) }, '🔊');
  const scena = el('div', { class: 'lx-scena' });
  const vaseEl = el('div', { class: 'lx-vase' });
  const fx = el('div', { class: 'lx-fx' });
  scena.append(vaseEl, fx);
  const tava = el('div', { class: 'lx-tava' });
  const ctrl = el('div', { class: 'lx-ctrl' });
  const final = el('div', { class: 'lx-final' });
  const root = el('div', { class: `lx lx-${mod}` }, el('div', { class: 'lx-labo' }, img, bula, asculta), scena, tava, ctrl, final);
  loc.replaceChildren(root);

  const cap = mod === 'mic' ? null : el('small', {}, `${e.icon} ${e.titlu}`);
  function spune(id, text, emotie) {
    if (oprit) return;
    replicaAcum = id;
    bula.replaceChildren(text, cap ? cap.cloneNode(true) : '');
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (emotie && emotie !== stare) { stare = emotie; img.dataset.rez = ''; img.src = `/img/mascote/emotii/${MASCOTA}-${emotie}.webp`; }
    rosteste(id);
  }
  // vocea se oprește când pagina se schimbă (elementul iese din document)
  const paza = setInterval(() => { if (!root.isConnected) opreste(); }, 600);
  function opreste() { oprit = true; clearInterval(paza); opresteVocea(); }

  // ---- vasele
  const vase = (L.vase || []).map((v, i) => {
    const lichid = el('div', { class: 'lx-lichid' });
    const strat = el('div', { class: 'lx-strat' });
    const corp = el('div', { class: 'lx-corp' }, lichid, strat);
    const eticheta = v.eticheta ? el('div', { class: 'lx-eticheta' }, v.eticheta) : null;
    const elv = el('div', { class: `lx-vas t-${v.tip || 'pahar'}`, 'data-i': i }, corp, eticheta);
    vaseEl.append(elv);
    const V = { v, el: elv, corp, lichid, strat, nivel: 0, culoare: null };
    if (v.lichid) setLichid(V, v.lichid, v.nivel ?? 0.62, true);
    return V;
  });
  function setLichid(V, culoare, nivel, imediat) {
    if (culoare) V.culoare = culoare;
    if (nivel != null) V.nivel = nivel;
    if (imediat) V.lichid.style.transition = 'none';
    V.lichid.style.backgroundColor = V.culoare || '#9fd3ff';
    V.lichid.style.height = `${Math.max(0, Math.min(1, V.nivel)) * 100}%`;
    if (imediat) { void V.lichid.offsetWidth; V.lichid.style.transition = ''; }
  }

  // ---- unelte pentru efecte
  const K = {
    e, L, mod, scena, fx, ctrl, vase, ton, nota, asteapta, anim, rnd, el, setLichid,
    vas: (i) => vase[Math.max(0, Math.min(vase.length - 1, i ?? 0))],
    /** un desen (emoji) în vasul i, la x%, y% din vas */
    obj(i, ic, x = 50, y = 50, cls = '') {
      const s = el('span', { class: `lx-o ${cls}`, style: { left: `${x}%`, top: `${y}%` } }, ic);
      K.vas(i).strat.append(s);
      return s;
    },
    /** un desen în scena întreagă (x%, y% din scenă) */
    sus(ic, x, y, cls = '') {
      const s = el('span', { class: `lx-o ${cls}`, style: { left: `${x}%`, top: `${y}%` } }, ic);
      fx.append(s);
      return s;
    },
    eticheta(text, x, y, unde = fx) {
      const s = el('span', { class: 'lx-et', style: { left: `${x}%`, top: `${y}%` } }, text);
      unde.append(s);
      return s;
    },
    praf(i, culoare = '#fff', n = 12, y0 = 20, y1 = 55) {
      const V = K.vas(i);
      const g = [];
      for (let k = 0; k < n; k++) {
        const s = el('span', { class: 'lx-gr', style: { left: `${rnd(25, 75)}%`, top: `${rnd(-10, 0)}%`, background: culoare } });
        V.strat.append(s);
        anim(s, [{ top: s.style.top }, { top: `${rnd(y0, y1)}%` }], { duration: 700 + k * 30 });
        g.push(s);
      }
      return g;
    },
    bule(i, { x = 50, y = 92, n = 8, sus = 0, durata = 1600, culoare } = {}) {
      const V = i == null ? null : K.vas(i);
      const unde = V ? V.strat : fx;
      const varf = V ? (1 - V.nivel) * 100 + 2 : sus;
      for (let k = 0; k < n; k++) {
        const b = el('span', { class: 'lx-bulaer', style: { left: `${x + rnd(-6, 6)}%`, top: `${y}%`, ...(culoare ? { borderColor: culoare } : {}) } });
        unde.append(b);
        const d = durata * rnd(0.7, 1.2);
        b.animate([{ top: `${y}%`, opacity: 1 }, { top: `${varf}%`, opacity: 0.2 }], { duration: d, delay: k * (durata / n), easing: 'ease-in' }).finished.then(() => b.remove()).catch(() => b.remove());
      }
    },
    /** un buton mare în zona de comenzi; promite la apăsare */
    apasa(text, cls = '') {
      return new Promise((ok) => {
        const b = el('button', { type: 'button', class: `lx-btn ${cls}`, onclick: () => (ton('atinge'), b.remove(), ok()) }, text);
        ctrl.append(b);
      });
    },
    /** buton ținut apăsat: start() la apăsare, stop() la ridicare; promite după `pana` ms cumulate */
    tine(text, { start, stop, pana = 1500 } = {}) {
      return new Promise((ok) => {
        let t0 = 0;
        let tot = 0;
        let gata = false;
        const b = el('button', { type: 'button', class: 'lx-btn' }, text);
        const jos = (ev) => { ev.preventDefault(); if (t0) return; t0 = performance.now(); start?.(); };
        const sus = () => {
          if (!t0) return;
          tot += Math.max(400, performance.now() - t0); // și atingerile scurte, repetate, ajung (copiii mici)
          t0 = 0;
          stop?.();
          const pr = Math.min(100, Math.round((tot / pana) * 100));
          b.style.backgroundImage = `linear-gradient(90deg, rgba(255,255,255,.35) ${pr}%, transparent ${pr}%)`;
          if (!gata && tot >= pana) { gata = true; ok(b); setTimeout(() => { if (t0) { t0 = 0; stop?.(); } b.remove(); }, 700); }
        };
        b.addEventListener('pointerdown', jos);
        b.addEventListener('pointerup', sus);
        b.addEventListener('pointerleave', sus);
        b.addEventListener('pointercancel', sus);
        b.addEventListener('keydown', (ev) => { if (ev.key === ' ' || ev.key === 'Enter') jos(ev); });
        b.addEventListener('keyup', sus);
        ctrl.append(b);
      });
    },
    /** poziția (în % din scenă) a centrului unui element */
    pos(elem) {
      const s = scena.getBoundingClientRect();
      const r = elem.getBoundingClientRect();
      return { x: ((r.left + r.width / 2 - s.left) / s.width) * 100, y: ((r.top + r.height / 2 - s.top) / s.height) * 100, w: (r.width / s.width) * 100, h: (r.height / s.height) * 100 };
    },
  };
  const efect = (EFECTE[L.efect] || EFECTE.pluteste)(K);

  // ---- tava cu lucruri
  const obiecte = new Map((L.obiecte || []).map((o) => [o.id, o]));
  const butoane = new Map();
  let asteptat = null; // { id, ok }
  const folosite = new Set((L.pasi || []).map((p) => p.ia).filter(Boolean));
  for (const o of L.obiecte || []) {
    // pe tavă stau doar lucrurile din pași (circuitul le arată și pe celelalte, după rezultat)
    const b = el('button', { type: 'button', class: 'lx-item', 'aria-label': o.nume, title: o.nume, hidden: !folosite.has(o.id) }, el('span', { class: 'ic' }, o.ic), mod === 'mic' ? null : el('small', {}, o.nume));
    trage(b, o);
    butoane.set(o.id, b);
    tava.append(b);
  }
  function trage(b, o) {
    let start = null;
    let fantoma = null;
    b.addEventListener('pointerdown', (ev) => {
      if (b.disabled) return;
      start = { x: ev.clientX, y: ev.clientY };
      try { b.setPointerCapture(ev.pointerId); } catch { /* nimic */ }
    });
    b.addEventListener('pointermove', (ev) => {
      if (!start) return;
      if (!fantoma && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 10) {
        fantoma = el('div', { style: { position: 'fixed', zIndex: 9999, fontSize: '44px', pointerEvents: 'none', transform: 'translate(-50%, -50%)' } }, o.ic);
        document.body.append(fantoma);
      }
      if (fantoma) Object.assign(fantoma.style, { left: `${ev.clientX}px`, top: `${ev.clientY}px` });
    });
    const gata = (ev) => {
      if (!start) return;
      const tras = !!fantoma;
      fantoma?.remove();
      fantoma = null;
      start = null;
      if (tras) {
        const r = scena.getBoundingClientRect();
        const inScena = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (inScena) ales(o);
      } else ales(o);
    };
    b.addEventListener('pointerup', gata);
    b.addEventListener('pointercancel', () => { fantoma?.remove(); fantoma = null; start = null; });
    b.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ales(o); } });
  }
  function ales(o) {
    if (oprit) return;
    if (dupaAles) return dupaAles(o);
    if (!asteptat) return;
    if (asteptat.id !== o.id) {
      ton('hmm');
      const inapoi = replicaAcum;
      const text = bula.firstChild?.textContent;
      spune('labo-nu-inca', LABO_COMUN['labo-nu-inca'], 'curios');
      setTimeout(() => { if (!oprit && replicaAcum === 'labo-nu-inca') spune(inapoi, text, 'curios'); }, 2200);
      return;
    }
    ton('atinge');
    const ok = asteptat.ok;
    asteptat = null;
    ok();
  }
  let dupaAles = null; // după rezultat, unele efecte lasă lucrurile de pe tavă să fie încercate (circuitul)

  async function zboara(o, i) {
    const b = butoane.get(o.id);
    const V = K.vas(i);
    if (!b || !V) return;
    const a = b.getBoundingClientRect();
    const t = V.corp.getBoundingClientRect();
    const f = el('div', { style: { position: 'fixed', zIndex: 9999, fontSize: '40px', left: `${a.left + a.width / 2}px`, top: `${a.top + a.height / 2}px`, transform: 'translate(-50%, -50%)', pointerEvents: 'none' } }, o.ic);
    document.body.append(f);
    await anim(f, [{ left: f.style.left, top: f.style.top }, { left: `${t.left + t.width / 2}px`, top: `${t.top + Math.min(t.height / 2, 40)}px` }], { duration: 450 });
    f.remove();
  }

  /** Ce face un lucru pus în vas, dacă efectul nu se ocupă singur de el. */
  function puneObisnuit(o, i) {
    const V = K.vas(i);
    if (o.fel === 'apa') return setLichid(V, V.culoare || '#9fd3ff', Math.max(V.nivel, 0.55));
    if (o.fel === 'lichid') {
      if (!V.nivel) return setLichid(V, o.culoare, 0.55);
      const p = el('span', { style: { position: 'absolute', left: `${rnd(35, 65)}%`, top: `${(1 - V.nivel) * 100}%`, width: '34%', height: '18%', borderRadius: '50%', background: o.culoare, opacity: 0.85, filter: 'blur(4px)' } });
      V.strat.append(p);
      anim(p, [{ transform: 'translateY(0) scale(.5)' }, { transform: 'translateY(40%) scale(1)' }], { duration: 900 });
      return;
    }
    if (o.fel === 'praf') {
      const g = K.praf(i, o.culoare || '#fff', 12, 40, 60);
      if (V.nivel) setTimeout(() => g.forEach((s) => anim(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 1500 })), 1200);
      return;
    }
    K.obj(i, o.ic, rnd(35, 65), V.nivel ? 92 - V.nivel * 50 : 80);
  }

  // ---- desfășurarea
  let prezis = null;
  async function porneste() {
    spune(`${e.id}-salut`, R[`${e.id}-salut`], 'salut');
    tava.querySelectorAll('.lx-item').forEach((b) => (b.disabled = true));
    await K.apasa(mod === 'mic' ? '▶' : '▶ Începem');
    if (oprit) return;
    for (const [k, p] of (L.pasi || []).entries()) {
      if (oprit) return;
      spune(`${e.id}-pas${k + 1}`, p.t, 'curios');
      if (p.ia) {
        const b = butoane.get(p.ia);
        b.disabled = false;
        b.classList.add('acum');
        tava.querySelectorAll('.lx-item').forEach((x) => { if (x !== b && !x.classList.contains('folosit')) x.disabled = false; });
        await new Promise((ok) => (asteptat = { id: p.ia, ok }));
        if (oprit) return;
        b.classList.remove('acum');
        b.classList.add('folosit');
        const o = obiecte.get(p.ia);
        await zboara(o, p.in ?? 0);
        const r = efect.pune?.(o, p.in ?? 0);
        if (r === undefined) puneObisnuit(o, p.in ?? 0);
        else await r;
        await asteapta(350);
      } else {
        tava.querySelectorAll('.lx-item').forEach((x) => (x.disabled = true));
        await K.apasa(p.buton);
        await efect.buton?.(p);
      }
    }
    tava.querySelectorAll('.lx-item:not(.folosit)').forEach((x) => (x.disabled = true));
    if (oprit) return;
    // prezicerea, înainte de rezultat
    spune(`${e.id}-prezice`, e.prezicere.intrebare, 'ganditor');
    prezis = await new Promise((ok) => {
      const v = el('div', { class: 'lx-var', role: 'group', 'aria-label': 'Ce crezi?' }, e.prezicere.variante.map((t, i) => el('button', {
        type: 'button', 'aria-label': faraEmoji(t) || t,
        onclick: (ev) => { ton('atinge'); ev.currentTarget.classList.add('ales'); setTimeout(() => (v.remove(), ok(i)), 250); },
      }, el('span', { class: 'e' }, emojiDin(t)), el('span', { class: 't' }, faraEmoji(t)))));
      ctrl.append(v);
    });
    if (oprit) return;
    spune('labo-buna-idee', LABO_COMUN['labo-buna-idee'], 'fericit');
    await asteapta(900);
    spune(`${e.id}-start`, L.start.t, 'curios');
    await K.apasa(L.start.buton);
    if (oprit) return;
    await efect.arata?.();
    if (oprit) return;
    rezultat();
  }

  function rezultat() {
    const corect = prezis === e.prezicere.corect;
    ton('bine');
    spune(`${e.id}-rezultat`, e.rezultat, corect ? 'bravo' : 'fericit');
    const zona = el('div', { class: 'lx-capat' });
    final.replaceChildren(
      el('div', { class: 'pred' }, el('b', {}, corect ? '🎯' : '🤔'), `Ai crezut: ${faraEmoji(e.prezicere.variante[prezis]) || e.prezicere.variante[prezis]}. `, corect ? LABO_COMUN['labo-ai-ghicit'] : LABO_COMUN['labo-surpriza']),
      el('div', { class: 'rez' }, el('b', {}, '🔎 Ce s-a întâmplat:'), e.rezultat),
      el('div', { class: 'dece' }, el('b', {}, '🤓 De ce?'), e.deCe, ' ', el('button', { type: 'button', class: 'lx-asculta', 'aria-label': 'Ascultă de ce', onclick: () => rosteste(`${e.id}-dece`) }, '🔊')),
      el('div', { class: 'stiai' }, el('b', {}, '💡 Știai că'), e.stiaiCa.replace(/^Știai că\s*/i, '')),
      ...(e.doarDigital ? [el('div', { class: 'pred' }, el('b', {}, '⚠️'), LABO_COMUN['labo-doar-ecran'])] : []),
      zona);
    const dupa = efect.dupa?.();
    if (dupa) ctrl.append(dupa);
    zona.append(el('button', { type: 'button', class: 'lx-btn alb', onclick: () => (ton('atinge'), opreste(), laborator(loc, opt)) }, mod === 'mic' ? '🔁' : '🔁 Încă o dată'));
    if (efect.alege) dupaAles = (o) => efect.alege(o, butoane.get(o.id));
    // după ce citește rezultatul, Labo spune și de ce
    setTimeout(() => !oprit && rosteste(`${e.id}-dece`), 6500);
    opt.laGata?.({ prezis, corect, zona });
  }

  porneste();
  return { opreste };
}

// ================================================================== efectele
const EFECTE = {};

// ---------- plutește / se scufundă (+ bărcuța încărcată, scafandrul din sticlă)
EFECTE.pluteste = (K) => {
  const tinute = [];
  const varfApa = (V) => (1 - V.nivel) * 100;
  return {
    pune(o, i) {
      if (o.fel === 'praf') return undefined;
      const V = K.vas(i);
      const n = tinute.filter((t) => t.i === i).length;
      const pe = K.vase.length === 1 ? Math.max(1, (K.L.obiecte || []).filter((x) => x.fel !== 'praf').length) : 1;
      const x = K.vase.length === 1 ? 12 + ((n + 0.5) * 76) / pe : 50;
      const s = K.obj(i, o.ic, x, Math.max(6, varfApa(V) - 14));
      tinute.push({ o, i, s, x });
      return K.anim(s, [{ transform: 'translate(-50%, -50%) translateY(-30%)' }, { transform: 'translate(-50%, -50%)' }], { duration: 300 });
    },
    async arata() {
      const L = K.L;
      if (L.mod === 'incarca') return incarca();
      if (L.mod === 'apasa') return apasa();
      for (const [k, t] of tinute.entries()) {
        const V = K.vas(t.i);
        const sus = varfApa(V);
        const tinta = t.o.pluteste === 'mijloc' ? sus + (100 - sus) / 2 : t.o.pluteste ? sus + 2 : 86;
        K.anim(t.s, [{ top: t.s.style.top }, { top: `${Math.min(tinta + 14, 92)}%`, offset: t.o.pluteste ? 0.55 : 0.8 }, { top: `${tinta}%` }], { duration: t.o.pluteste ? 1300 : 1100, delay: k * 220, easing: 'ease-out' });
        K.bule(t.i, { x: t.x, y: sus + 8, n: 4, durata: 700 });
        setTimeout(() => K.eticheta(t.o.pluteste ? '⬆️' : '⬇️', t.x, t.o.pluteste ? Math.max(2, sus - 22) : 70, V.strat), 1300 + k * 220);
      }
      K.ton('atinge');
      await K.asteapta(1700 + tinute.length * 220);
    },
  };
  async function incarca() {
    const t = tinute[0];
    const V = K.vas(t.i);
    const sus = varfApa(V);
    await K.anim(t.s, [{ top: t.s.style.top }, { top: `${sus + 2}%` }], { duration: 700 });
    const c = K.L.incarca;
    const nr = K.eticheta('🪙 0', 50, 4, V.strat);
    for (let n = 1; ; n++) {
      const m = K.obj(t.i, c.ic, t.x + K.rnd(-4, 4), sus - 25, 'mic');
      await K.anim(m, [{ top: `${sus - 25}%` }, { top: `${sus + 2}%` }], { duration: 350 });
      m.remove();
      nr.textContent = `🪙 ${n}`;
      K.nota(300 + n * 25, 0.15, 0.06);
      if (n > c.max) {
        K.bule(t.i, { x: t.x, y: 80, n: 10, durata: 900 });
        await K.anim(t.s, [{ top: t.s.style.top || `${sus}%` }, { top: '86%' }], { duration: 900 });
        nr.textContent = `🪙 ${c.max} ✓ · a ${c.max + 1}-a: ⬇️`;
        return;
      }
      const top = `${sus + 2 + n * 1.4}%`;
      K.anim(t.s, [{ top: t.s.style.top || `${sus + 2}%` }, { top }], { duration: 300 });
      t.s.style.top = top;
      if (n < 3 || n % 4 === 0) await K.apasa(`${c.ic} +1`);
      else await K.asteapta(380);
    }
  }
  async function apasa() {
    const t = tinute[0];
    const V = K.vas(t.i);
    const sus = varfApa(V) + 4;
    t.s.style.top = `${sus}%`;
    const corp = V.corp;
    let poz = sus;
    let jos = false;
    let tic = null;
    const misca = () => {
      poz += jos ? 2.2 : -2.6;
      poz = Math.max(sus, Math.min(86, poz));
      t.s.style.top = `${poz}%`;
    };
    tic = setInterval(misca, 40);
    await K.tine(K.L.start.buton, {
      start: () => { jos = true; corp.style.transform = 'scaleX(.93)'; },
      stop: () => { jos = false; corp.style.transform = ''; },
      pana: 1600,
    });
    await K.asteapta(1200);
    clearInterval(tic);
    t.s.style.top = `${sus}%`;
  }
};

// ---------- dizolvarea (dispare / la fund / deasupra / nor de culoare / tulbure)
EFECTE.dizolva = (K) => {
  const puse = [];
  return {
    pune(o, i) {
      const V = K.vas(i);
      if (o.rez === 'nor') {
        const s = K.obj(i, o.ic, 50, Math.max(8, (1 - V.nivel) * 100 + 8), 'mic');
        puse.push({ o, i, s, g: [] });
        return Promise.resolve();
      }
      const g = K.praf(i, o.rez === 'deasupra' ? o.culoare : o.culoare || '#ffffff', o.rez === 'deasupra' ? 6 : 14, 40, 62);
      puse.push({ o, i, g });
      return Promise.resolve();
    },
    async arata() {
      const lingura = K.L.faraLingura ? [] : K.vase.map((V, i) => K.obj(i, '🥄', 50, 30, 'mic'));
      lingura.forEach((l) => K.anim(l, [{ transform: 'translate(-50%,-50%) rotate(-25deg)' }, { transform: 'translate(-50%,-50%) rotate(25deg)' }, { transform: 'translate(-50%,-50%) rotate(-25deg)' }], { duration: 600, iterations: 2 }));
      let max = 0;
      const ordine = [];
      for (const p of puse) {
        const V = K.vas(p.i);
        const d = (V.v.viteza || 3) * 600;
        max = Math.max(max, d);
        const sus = (1 - V.nivel) * 100;
        if (p.o.rez === 'dispare') p.g.forEach((s) => K.anim(s, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.2)' }], { duration: d * K.rnd(0.8, 1) }));
        if (p.o.rez === 'fund') p.g.forEach((s) => K.anim(s, [{ top: s.style.top }, { top: `${K.rnd(88, 95)}%` }], { duration: 500 }));
        if (p.o.rez === 'deasupra') p.g.forEach((s, k) => K.anim(s, [{ top: s.style.top }, { top: `${sus + 1}%`, width: '16%', height: '7%', left: `${12 + k * 13}%`, borderRadius: '50%' }], { duration: 900 }));
        if (p.o.rez === 'tulbure') {
          V.lichid.style.transition = `background-color ${d / 1000}s`;
          V.lichid.style.backgroundColor = p.o.culoare;
          p.g.forEach((s) => K.anim(s, [{ top: s.style.top, opacity: 1 }, { top: '70%', opacity: 0.2, offset: 0.5 }, { top: `${K.rnd(88, 95)}%`, opacity: 1 }], { duration: d * 1.4 }));
        }
        if (p.o.rez === 'nor') {
          const nor = K.el('span', { style: { position: 'absolute', left: '50%', top: `${sus + 12}%`, width: '20%', height: '14%', borderRadius: '50%', background: p.o.culoare, opacity: 0.7, filter: 'blur(8px)', transform: 'translate(-50%,0)' } });
          V.strat.append(nor);
          K.anim(nor, [{ width: '20%', height: '14%' }, { width: '120%', height: `${100 - sus}%`, opacity: 0.55 }], { duration: d, easing: 'ease-out' });
          setTimeout(() => K.setLichid(V, `color-mix(in srgb, ${p.o.culoare} 45%, ${V.culoare || '#fff'})`), d * 0.7);
        }
        ordine.push([d, p]);
      }
      // ce s-a terminat întâi: ceasul fiecărui vas
      ordine.sort((a, b) => a[0] - b[0]);
      for (const [d, p] of ordine) setTimeout(() => K.eticheta(`⏱️ ${Math.round(d / 600)} min`, 50, 4, K.vas(p.i).strat), d);
      await K.asteapta(max + 600);
      lingura.forEach((l) => l.remove());
    },
  };
};

// ---------- topirea gheții (cu sare, la soare, colorată)
EFECTE.topire = (K) => {
  const cuburi = [];
  return {
    pune(o, i) {
      const V = K.vas(i);
      if (o.fel === 'praf') { K.praf(i, '#fff', 8, 50, 60); return Promise.resolve(); }
      const n = cuburi.filter((c) => c.i === i).length;
      const y = V.nivel ? (1 - V.nivel) * 100 + 6 : 50;
      const s = o.culoare
        ? K.el('span', { class: 'lx-o', style: { left: `${38 + n * 24}%`, top: `${y}%`, width: 'calc(var(--em) * .9)', height: 'calc(var(--em) * .9)', borderRadius: '8px', background: o.culoare, opacity: 0.9, boxShadow: 'inset 0 0 0 3px #fff8' } })
        : K.el('span', { class: 'lx-o', style: { left: `${38 + n * 24}%`, top: `${y}%` } }, '🧊');
      V.strat.append(s);
      cuburi.push({ o, i, s });
      return K.anim(s, [{ transform: 'translate(-50%,-50%) translateY(-40%)' }, { transform: 'translate(-50%,-50%)' }], { duration: 300 });
    },
    async arata() {
      let max = 0;
      const ord = [];
      K.vase.forEach((V, i) => {
        const d = (V.v.viteza || 4) * 650;
        max = Math.max(max, d);
        ord.push([d, i]);
        for (const c of cuburi.filter((x) => x.i === i)) {
          K.anim(c.s, [{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(.15)', opacity: 0 }], { duration: d, easing: 'linear' });
          if (c.o.culoare) {
            const p = K.el('span', { style: { position: 'absolute', left: c.s.style.left, top: c.s.style.top, width: '10%', height: '10%', borderRadius: '50%', background: c.o.culoare, filter: 'blur(10px)', opacity: 0.7, transform: 'translate(-50%,-50%)' } });
            V.strat.append(p);
            K.anim(p, [{ width: '10%', height: '10%' }, { width: '110%', height: '60%', opacity: 0.4 }], { duration: d });
          }
        }
        setTimeout(() => {
          V.lichid.style.transition = `height ${d / 1000}s linear, background-color ${d / 1000}s`;
          K.setLichid(V, V.v.final || V.culoare || '#bfe3ff', (V.nivel || 0) + 0.12);
        }, 50);
      });
      ord.sort((a, b) => a[0] - b[0]);
      ord.forEach(([d, i], k) => setTimeout(() => K.eticheta(`${['🥇', '🥈', '🥉', '4'][k]} 💧`, 50, 2, K.vas(i).strat), d));
      await K.asteapta(max + 500);
    },
  };
};

// ---------- culorile (amestec, schimbare de culoare, farfuria cu drajeuri)
EFECTE.culori = (K) => {
  const L = K.L;
  let cerc = null;
  return {
    pune(o, i) {
      if (L.mod !== 'farfurie') return undefined;
      const V = K.vas(i);
      V.el.classList.add('rotunda');
      if (o.fel === 'apa') return undefined;
      const cul = V.v.culori || [];
      cerc = cul.map((c, k) => {
        const u = (k / cul.length) * Math.PI * 2;
        const s = K.el('span', { class: 'lx-gr', style: { width: '9%', height: '9%', borderRadius: '50%', left: `${50 + 40 * Math.cos(u)}%`, top: `${50 + 40 * Math.sin(u)}%`, transform: 'translate(-50%,-50%)', background: c } });
        V.strat.append(s);
        return s;
      });
      return Promise.resolve();
    },
    async arata() {
      if (L.mod === 'farfurie') return farfurie();
      K.vase.forEach((V, i) => K.obj(i, '🥄', 50, 35, 'mic'));
      K.vase.forEach((V) => V.strat.querySelectorAll('.lx-o').forEach((l) => K.anim(l, [{ transform: 'translate(-50%,-50%) rotate(-30deg)' }, { transform: 'translate(-50%,-50%) rotate(30deg)' }], { duration: 400, iterations: 4, direction: 'alternate' })));
      await K.asteapta(800);
      K.vase.forEach((V) => {
        V.strat.querySelectorAll('span:not(.lx-o)').forEach((s) => K.anim(s, [{ opacity: 0.85 }, { opacity: 0 }], { duration: 1200 }));
        V.lichid.style.transition = 'background-color 1.8s ease';
        K.setLichid(V, V.v.final || V.culoare);
      });
      await K.asteapta(2000);
      K.vase.forEach((V) => V.strat.querySelectorAll('.lx-o').forEach((l) => l.remove()));
    },
  };
  async function farfurie() {
    const V = K.vas(0);
    const cul = V.v.culori || [];
    const raze = K.el('div', { style: { position: 'absolute', inset: '0', borderRadius: '50%', background: `conic-gradient(from 0deg, ${cul.map((c, k) => `${c} ${(k / cul.length) * 100}% ${((k + 1) / cul.length) * 100}%`).join(', ')})`, opacity: 0.85 } });
    V.strat.prepend(raze);
    K.setLichid(V, '#e0f2fe', 1);
    const t0 = performance.now();
    const d = 3000;
    await new Promise((ok) => {
      const pas = (t) => {
        const p = Math.min(1, (t - t0) / d);
        const r = 47 - p * 44;
        const m = `radial-gradient(circle, transparent ${r}%, #000 ${r + 6}%)`;
        raze.style.maskImage = m;
        raze.style.webkitMaskImage = m;
        if (p < 1 && raze.isConnected) requestAnimationFrame(pas);
        else ok();
      };
      requestAnimationFrame(pas);
    });
    cerc?.forEach((s) => (s.style.opacity = 0.5));
  }
};

// ---------- spuma: vulcanul, bulele din pai, balonul care se umflă singur
EFECTE.spuma = (K) => {
  const L = K.L;
  let pai = null;
  let balon = null;
  return {
    pune(o, i) {
      const V = K.vas(i);
      if (L.mod === 'bule') { pai = K.obj(i, '🥤', 55, 45); return Promise.resolve(); }
      if (L.mod === 'balon' && !o.fel) {
        balon = K.el('div', { class: 'lx-balon', style: { bottom: '100%' } });
        V.el.style.position = 'relative';
        V.corp.parentElement.insertBefore(balon, V.corp);
        balon.style.position = 'absolute';
        balon.style.bottom = `${V.corp.offsetHeight + (V.el.querySelector('.lx-eticheta')?.offsetHeight || 0) + 6}px`;
        balon.style.width = `${V.corp.offsetWidth * 1.1}px`;
        return Promise.resolve();
      }
      return undefined;
    },
    async arata() {
      const V = K.vas(0);
      if (L.mod === 'bule') {
        let t = null;
        await K.tine(L.start.buton, {
          start: () => { t = setInterval(() => K.bule(0, { x: 55, y: 88, n: 3, durata: 900 }), 120); K.nota(120, 0.4, 0.03, 'sawtooth'); },
          stop: () => clearInterval(t),
          pana: 1400,
        });
        clearInterval(t);
        return K.asteapta(600);
      }
      const ultim = (L.obiecte || []).find((o) => o.ultim);
      if (ultim) {
        const s = K.obj(0, ultim.ic, 70, 5);
        await K.anim(s, [{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: 'translate(-50%,-50%) rotate(-100deg)' }], { duration: 500 });
        K.setLichid(V, ultim.culoare, 0.3);
        setTimeout(() => s.remove(), 600);
      }
      const spuma = K.el('div', { class: 'lx-spuma', style: { backgroundColor: V.v.spuma || '#fff' } });
      if (L.mod === 'balon') {
        // bicarbonatul cade din balon în oțet: spumă în sticlă, balonul se umflă
        K.praf(0, '#fff', 10, 55, 70);
        V.corp.append(spuma);
        await K.anim(spuma, [{ height: '0%' }, { height: '75%' }], { duration: 1600 });
        K.bule(0, { n: 12, durata: 1200 });
        if (balon) await K.anim(balon, [{ transform: 'translate(-50%,0) scale(.3)' }, { transform: 'translate(-50%,0) scale(1.25)' }], { duration: 2200, easing: 'ease-out' });
        return K.asteapta(500);
      }
      // vulcanul: spuma umple paharul, crește deasupra lui și curge pe margini (paharul rămâne la vedere)
      const culoare = V.v.spuma || '#fff';
      V.corp.append(spuma);
      Object.assign(spuma.style, { left: '0', right: '0', opacity: '.92', borderRadius: '0' });
      K.bule(0, { n: 16, durata: 1100 });
      K.nota(90, 1.2, 0.04, 'sawtooth');
      await K.anim(spuma, [{ height: '0%' }, { height: '100%' }], { duration: 1300, easing: 'ease-in', fill: 'forwards' });
      const sus = V.corp.offsetTop;
      const lat = V.corp.offsetWidth;
      const st = (x) => ({ position: 'absolute', left: `calc(50% + ${x}px)`, backgroundColor: culoare, opacity: '.92' });
      const coroana = K.el('div', { class: 'lx-spuma', style: { ...st(-lat * 0.62), width: `${lat * 1.24}px`, right: 'auto', top: `${sus}px`, bottom: 'auto', height: '0', transform: 'translateY(-100%)', borderRadius: '50% 50% 30% 30% / 70% 70% 30% 30%' } });
      V.el.append(coroana);
      await K.anim(coroana, [{ height: '0px' }, { height: `${lat * 0.55}px` }], { duration: 900, easing: 'ease-out', fill: 'forwards' });
      for (const x of [-lat * 0.6, lat * 0.46]) {
        const c = K.el('div', { class: 'lx-spuma', style: { ...st(x), width: `${lat * 0.14}px`, right: 'auto', top: `${sus}px`, bottom: 'auto', height: '0', borderRadius: '0 0 12px 12px' } });
        V.el.append(c);
        K.anim(c, [{ height: '0px' }, { height: `${V.corp.offsetHeight * 0.55}px` }], { duration: 1300, fill: 'forwards' });
      }
      await K.asteapta(1300);
    },
  };
};

// ---------- timpul: zile, ore sau minute, cadru cu cadru (semințe, cristale, circuitul apei…)
EFECTE.timp = (K) => {
  const L = K.L;
  const scene = K.vase.map(() => null);
  let zi = null;
  let text = null;
  const arataCadrul = (c) => {
    zi ||= K.el('div', { class: 'lx-zi' });
    text ||= K.el('div', { class: 'lx-text-zi' });
    K.fx.append(zi, text);
    zi.textContent = `${ceas(c.zi)} ${c.zi}`;
    text.textContent = c.t;
    K.vase.forEach((V, i) => {
      V.strat.querySelectorAll('.lx-o').forEach((s) => s.remove());
      if (V.v.intuneric) V.corp.style.background = '#33415588';
      const em = c.scene?.[i];
      if (em) {
        const s = K.obj(i, em, 50, V.nivel ? 88 - V.nivel * 60 : 62);
        K.anim(s, [{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], { duration: 500 });
        if (V.v.intuneric && /🥀/.test(em)) s.style.filter = 'saturate(.3) sepia(.6)';
      }
      const nv = c.niveluri?.[i] ?? (i === 0 ? c.nivel : null);
      if (nv != null) K.setLichid(V, c.culoare || V.culoare, nv);
      if (c.bule) K.bule(i, { n: 10, durata: 1500 });
    });
    K.ton('atinge');
  };
  return {
    pune(o, i) {
      if (o.fel === 'apa' || o.fel === 'praf') return undefined;
      const V = K.vas(i);
      if (V.v.linie != null && o.id === 'marker') {
        const l = K.el('div', { style: { position: 'absolute', left: '-6%', right: '-6%', bottom: `${V.v.linie * 100}%`, borderTop: '3px dashed #ef4444' } });
        V.corp.append(l);
        return Promise.resolve();
      }
      scene[i] = K.obj(i, o.ic, 50, 70, 'mic');
      return Promise.resolve();
    },
    async arata() {
      for (const c of L.zile || []) {
        arataCadrul(c);
        await K.asteapta(K.mod === 'tabla' ? 2600 : 2100);
      }
    },
    dupa() {
      const zile = L.zile || [];
      if (zile.length < 2) return null;
      return K.el('div', { class: 'lx-var', role: 'group', 'aria-label': 'Vezi din nou' }, zile.map((c) => K.el('button', { type: 'button', onclick: () => arataCadrul(c) }, K.el('span', { class: 'e' }, ceas(c.zi)), K.el('span', { class: 't' }, c.zi))));
    },
  };
};

// ---------- apa urcă: fâșii de șervețel între pahare, buretele, floarea în apă colorată
EFECTE.urca = (K) => {
  const L = K.L;
  const fasii = [];
  let burete = null;
  let floare = null;
  let tulpina = null;
  const puncte = (a, b, n = 16) => {
    // drum ∩ de la centrul vasului a la centrul vasului b, deasupra paharelor
    const p1 = K.pos(K.vas(a).corp);
    const p2 = K.pos(K.vas(b).corp);
    const sus = Math.min(p1.y - p1.h / 2, p2.y - p2.h / 2) - 8;
    const jos1 = p1.y + p1.h * 0.25;
    const jos2 = p2.y + p2.h * 0.25;
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      let x;
      let y;
      if (t < 0.35) { x = p1.x + (p2.x > p1.x ? 1 : -1) * 3; y = jos1 + (sus - jos1) * (t / 0.35); }
      else if (t > 0.65) { x = p2.x - (p2.x > p1.x ? 1 : -1) * 3; y = sus + (jos2 - sus) * ((t - 0.65) / 0.35); }
      else { const u = (t - 0.35) / 0.3; x = p1.x + (p2.x - p1.x) * u; y = sus - Math.sin(u * Math.PI) * 4; }
      pts.push([x, y]);
    }
    return pts;
  };
  return {
    pune(o, i) {
      const V = K.vas(i);
      if (L.mod === 'fasii') {
        const mij = Math.floor(K.vase.length / 2);
        const d = puncte(i, mij).map(([x, y]) => {
          const s = K.el('span', { style: { position: 'absolute', left: `${x}%`, top: `${y}%`, width: '14px', height: '14px', borderRadius: '4px', background: '#fff', boxShadow: '0 0 0 1px #cbd5e1', transform: 'translate(-50%,-50%)', transition: 'background-color .4s' } });
          K.fx.append(s);
          return s;
        });
        fasii.push({ i, d });
        return Promise.resolve();
      }
      if (L.mod === 'burete') {
        burete = K.el('div', { style: { position: 'absolute', left: '30%', width: '40%', bottom: '10%', height: '260%', borderRadius: '10px', background: 'linear-gradient(#fde047, #fde047)', boxShadow: 'inset 0 0 0 3px #eab308', backgroundRepeat: 'no-repeat' } });
        V.corp.style.overflow = 'visible';
        V.corp.append(burete);
        return Promise.resolve();
      }
      if (L.mod === 'tulpina') {
        V.corp.style.overflow = 'visible';
        tulpina = K.el('div', { style: { position: 'absolute', left: '48%', width: '8%', bottom: '8%', height: '150%', background: '#4caf50', borderRadius: '6px' } });
        floare = K.el('div', { style: { position: 'absolute', left: '52%', bottom: '150%', transform: 'translate(-50%, 0)', fontSize: 'calc(var(--em) * 2)', lineHeight: 1, color: '#ffffff', textShadow: '0 0 2px #94a3b8, 0 0 1px #64748b', transition: 'color 2.6s ease' } }, '✿');
        V.corp.append(tulpina, floare);
        return Promise.resolve();
      }
      return undefined;
    },
    async arata() {
      if (L.mod === 'fasii') {
        for (const f of fasii) {
          const c = K.vas(f.i).culoare;
          f.d.forEach((s, k) => setTimeout(() => (s.style.backgroundColor = c), 150 + k * 140));
          setTimeout(() => K.setLichid(K.vas(f.i), null, K.vas(f.i).nivel - 0.18), 1500);
        }
        await K.asteapta(150 + 17 * 140);
        const mij = K.vas(Math.floor(K.vase.length / 2));
        mij.lichid.style.transition = 'height 2s ease, background-color 2s';
        K.setLichid(mij, mij.v.final || '#fb8c00', 0.4);
        return K.asteapta(2200);
      }
      const V = K.vas(0);
      if (L.mod === 'burete') {
        burete.style.backgroundImage = `linear-gradient(to top, ${V.culoare} 0 100%)`;
        await K.anim(burete, [{ backgroundSize: '100% 0%', backgroundPosition: 'bottom' }, { backgroundSize: '100% 70%', backgroundPosition: 'bottom' }], { duration: 2200 });
        K.setLichid(V, null, 0.1);
        return K.asteapta(1100);
      }
      if (L.mod === 'tulpina') {
        tulpina.style.background = `linear-gradient(to top, ${V.culoare} 0 0) no-repeat, #4caf50`;
        await K.anim(tulpina, [{ backgroundSize: '100% 0%', backgroundPosition: 'bottom' }, { backgroundSize: '100% 100%', backgroundPosition: 'bottom' }], { duration: 2000 });
        floare.style.color = V.v.final || V.culoare;
        K.setLichid(V, null, V.nivel - 0.1);
        return K.asteapta(2700);
      }
    },
  };
};

// ---------- lumina: umbra (aproape – departe, sus – jos), transparent/translucid/opac, curcubeul, săgeata în pahar
EFECTE.lumina = (K) => {
  const L = K.L;
  let obiect = null;
  let umbra = null;
  let lanterna = null;
  let raza = null;
  let aprinsa = false;
  const pe = () => K.vas(0);
  const pune = {
    umbra(o) {
      const V = pe();
      if (o.id === 'lanterna') { lanterna = K.obj(0, '🔦', 10, L.inaltime ? 82 : 55); lanterna.style.transform = 'translate(-50%,-50%) scaleX(-1)'; return; }
      obiect = K.obj(0, o.ic, L.inaltime ? 45 : 52, L.inaltime ? 78 : 58);
      if (L.inaltime) {
        umbra = K.el('div', { style: { position: 'absolute', left: '45%', top: '84%', height: '6%', width: '0', background: '#1e293b', opacity: 0, borderRadius: '50%', transformOrigin: '0 50%', transition: 'width .5s, opacity .4s' } });
      } else {
        umbra = K.el('span', { class: 'lx-o', style: { left: '78%', top: '50%', filter: 'brightness(0)', opacity: 0, transition: 'transform .5s, opacity .4s' } }, o.ic);
      }
      V.strat.append(umbra);
    },
  };
  const umbraLa = (p) => {
    // p: 0 = departe/jos … 1 = aproape/sus
    if (L.inaltime) {
      lanterna.style.left = `${10 + p * 25}%`;
      lanterna.style.top = `${82 - p * 70}%`;
      lanterna.style.transform = `translate(-50%,-50%) scaleX(-1) rotate(${p * 60}deg)`;
      umbra.style.width = `${(1 - p) * 45 + 3}%`;
      umbra.style.opacity = 0.55;
      return;
    }
    lanterna.style.left = `${10 + p * 25}%`;
    umbra.style.opacity = 0.55;
    umbra.style.transform = `translate(-50%,-50%) scale(${1.2 + p * 2.2})`;
    raza.style.left = lanterna.style.left;
  };
  const aprinde = () => {
    aprinsa = true;
    raza = K.el('div', { style: { position: 'absolute', left: lanterna?.style.left || '10%', top: L.inaltime ? '0' : '15%', right: '0', bottom: L.inaltime ? '0' : '15%', background: 'linear-gradient(90deg, #fff7c2cc, #fff7c200)', clipPath: 'polygon(0 45%, 100% 0, 100% 100%, 0 55%)', pointerEvents: 'none', transition: 'left .5s' } });
    pe().strat.prepend(raza);
    if (L.mod === 'umbra') umbraLa(0);
  };
  return {
    pune(o) {
      const V = pe();
      if (L.mod === 'umbra') return (pune.umbra(o), Promise.resolve());
      if (L.mod === 'trece') { (obiect ||= []).push(o); K.obj(0, o.ic, 20 + obiect.length * 12, 88, 'mic'); return Promise.resolve(); }
      if (L.mod === 'curcubeu') { K.sus('📄', 78, 88); return Promise.resolve(); }
      if (L.mod === 'sageata') {
        V.corp.style.overflow = 'visible';
        obiect = K.el('span', { class: 'lx-o', style: { left: '50%', top: '40%', zIndex: 2 } }, '➡️');
        V.corp.prepend(obiect);
        V.lichid.style.zIndex = 1;
        return Promise.resolve();
      }
      return undefined;
    },
    buton(p) {
      if (/Aprinde/.test(p.buton) && L.mod === 'umbra') aprinde();
    },
    async arata() {
      const V = pe();
      if (L.mod === 'umbra') {
        if (!aprinsa) aprinde();
        for (let k = 0; k <= 20; k++) { umbraLa(k / 20); await K.asteapta(80); }
        return K.asteapta(600);
      }
      if (L.mod === 'trece') {
        lanterna = K.obj(0, '🔦', 8, 50);
        lanterna.style.transform = 'translate(-50%,-50%) scaleX(-1)';
        const pata = K.el('div', { style: { position: 'absolute', left: '68%', top: '50%', width: '34%', aspectRatio: '1', borderRadius: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(#fff59d, #fff59d00 70%)', transition: 'opacity .5s, filter .5s' } });
        V.strat.append(pata);
        const nume = { tot: 'transparent: trece toată lumina', putin: 'translucid: trece puțină', nimic: 'opac: nu trece, face umbră' };
        for (const o of obiect || []) {
          const s = K.obj(0, o.ic, 36, 50);
          pata.style.opacity = { tot: 1, putin: 0.45, nimic: 0 }[o.trece];
          pata.style.filter = o.trece === 'putin' ? 'blur(10px)' : 'none';
          const u = o.trece === 'nimic' ? K.obj(0, o.ic, 68, 50) : null;
          if (u) Object.assign(u.style, { filter: 'brightness(0)', opacity: 0.6, transform: 'translate(-50%,-50%) scale(1.8)' });
          const et = K.eticheta(`${o.ic} ${nume[o.trece]}`, 50, 6, V.strat);
          await K.asteapta(2300);
          s.remove();
          u?.remove();
          et.remove();
        }
        pata.style.opacity = 1;
        pata.style.filter = 'none';
        (obiect || []).forEach((o, k) => K.eticheta(`${o.ic} ${{ tot: 'transparent', putin: 'translucid', nimic: 'opac' }[o.trece]}`, 20 + k * 30, 80, V.strat));
        return;
      }
      if (L.mod === 'curcubeu') {
        const soare = K.sus('☀️', 8, 12);
        K.anim(soare, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
        const r = K.el('div', { style: { position: 'absolute', left: '10%', top: '14%', width: '48%', height: '8px', background: '#fff59d', transformOrigin: '0 50%', transform: 'rotate(28deg)', opacity: 0 } });
        K.fx.append(r);
        await K.anim(r, [{ opacity: 0 }, { opacity: 0.9 }], { duration: 700 });
        const c = K.el('div', { style: { position: 'absolute', left: '62%', top: '80%', width: '34%', height: '10%', borderRadius: '6px', background: 'linear-gradient(90deg, #e53935, #fb8c00, #fdd835, #43a047, #1e88e5, #8e24aa)', opacity: 0, filter: 'blur(1px)' } });
        K.fx.append(c);
        await K.anim(c, [{ opacity: 0 }, { opacity: 0.9 }], { duration: 1500 });
        return K.asteapta(500);
      }
      if (L.mod === 'sageata') {
        for (let k = 0; k <= 30; k++) {
          K.setLichid(V, '#bfe3ffcc', k / 30 * 0.85, true);
          if (k / 30 * 0.85 > 0.62) obiect.style.transform = 'translate(-50%,-50%) scaleX(-1)';
          await K.asteapta(70);
        }
        return K.asteapta(600);
      }
    },
    dupa() {
      if (L.mod !== 'umbra') return null;
      const r = K.el('input', { type: 'range', min: 0, max: 100, value: 100, 'aria-label': L.inaltime ? 'Lanterna: jos – sus' : 'Lanterna: departe – aproape', style: { width: 'min(100%, 420px)' }, oninput: (ev) => umbraLa(ev.target.value / 100) });
      return K.el('label', { style: { display: 'grid', gap: '4px', justifyItems: 'center', fontWeight: 700 } }, L.inaltime ? '🔦 Mută lanterna: jos ↔ sus' : '🔦 Mută lanterna: departe ↔ aproape', r);
    },
  };
};

// ---------- atrage: magnetul, balonul frecat (static), polii, magnetul prin materiale, firul de apă
EFECTE.atrage = (K) => {
  const L = K.L;
  const puse = [];
  let sursa = null;
  let fir = null;
  return {
    pune(o, i) {
      const V = K.vas(i);
      const mod = L.mod || 'magnet';
      if (mod === 'apa') {
        V.corp.style.overflow = 'visible';
        K.obj(i, '🚰', 40, 8);
        fir = K.el('div', { style: { position: 'absolute', left: '40%', top: '16%', width: '6px', height: '80%', background: '#60a5fa', borderRadius: '3px', transformOrigin: '50% 0', transition: 'transform 1.2s ease' } });
        V.corp.append(fir);
        return Promise.resolve();
      }
      if (mod === 'poli') {
        const m1 = magnet('N', 'S');
        const m2 = magnet('S', 'N');
        Object.assign(m1.style, { left: '30%', top: '60%' });
        Object.assign(m2.style, { left: '80%', top: '60%' });
        V.strat.append(m1, m2);
        puse.push(m1, m2);
        return K.anim(m2, [{ left: '80%' }, { left: '62%', offset: 0.6 }, { left: '48%' }], { duration: 900, easing: 'ease-in' }).then(() => {
          K.nota(880, 0.08, 0.1, 'square');
          K.eticheta('🤝 se trag', 40, 20, V.strat);
        });
      }
      if (mod === 'prin' && V.v.lichid) {
        puse.push(K.obj(i, o.ic, 50, 88, 'mic'));
        return Promise.resolve();
      }
      const n = o.multe || 1;
      const k0 = puse.length;
      const total = (L.obiecte || []).reduce((a, x) => a + (x.multe || 1), 0);
      for (let k = 0; k < n; k++) {
        const x = 8 + ((k0 + k + 0.5) * 84) / total;
        const s = K.obj(i, o.ic, x, mod === 'prin' ? 62 : 70, n > 1 ? 'mic' : '');
        s.dataset.atras = o.atras ? '1' : '';
        s.dataset.nume = o.nume;
        puse.push(s);
      }
      return Promise.resolve();
    },
    buton(p) {
      if (/Freacă/.test(p.buton)) {
        sursa ||= K.sus(L.sursa?.ic || '🎈', 80, 22);
        K.anim(sursa, [{ transform: 'translate(-50%,-50%) rotate(-15deg)' }, { transform: 'translate(-50%,-50%) rotate(15deg)' }], { duration: 120, iterations: 10, direction: 'alternate' });
        for (let k = 0; k < 5; k++) setTimeout(() => { const s = K.sus('✨', 80 + K.rnd(-8, 8), 22 + K.rnd(-10, 10), 'mic'); setTimeout(() => s.remove(), 500); }, k * 200);
        return K.asteapta(1300);
      }
    },
    async arata() {
      const mod = L.mod || 'magnet';
      const V = K.vas(0);
      if (mod === 'apa') {
        sursa ||= K.sus('🎈', 80, 40);
        await K.anim(sursa, [{ left: '80%' }, { left: '58%' }], { duration: 1000 });
        fir.style.transform = 'skewX(-18deg)';
        fir.style.borderRadius = '3px 3px 40px 3px';
        return K.asteapta(1500);
      }
      if (mod === 'poli') {
        const [, m2] = puse;
        await K.anim(m2, [{ left: '48%' }, { left: '80%' }], { duration: 500 });
        await K.anim(m2, [{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: 'translate(-50%,-50%) rotate(180deg)' }], { duration: 600 });
        m2.querySelectorAll('span').forEach((s) => (s.style.transform = 'rotate(180deg)'));
        await K.anim(m2, [{ left: '80%' }, { left: '56%' }], { duration: 800, easing: 'ease-out' });
        K.nota(220, 0.2, 0.08);
        await K.anim(m2, [{ left: '56%' }, { left: '84%' }], { duration: 500, easing: 'ease-out' });
        K.eticheta('🫸 se împing', 70, 20, V.strat);
        return K.asteapta(900);
      }
      if (mod === 'prin' && V.v.lichid) {
        // magnetul urcă pe peretele paharului, agrafa vine după el
        const m = K.obj(0, '🧲', 90, 88);
        const ag = puse[0];
        for (let k = 0; k <= 24; k++) {
          const y = 88 - k * 3.5;
          m.style.top = `${y}%`;
          ag.style.top = `${y}%`;
          ag.style.left = `${50 + Math.min(k, 6) * 6}%`;
          await K.asteapta(70);
        }
        K.eticheta('📎 ✓', 70, 2, V.strat);
        return K.asteapta(700);
      }
      if (mod === 'prin') {
        // fiecare material e o placă; agrafa stă pe ea, magnetul se mișcă pe dedesubt
        const m = K.obj(0, '🧲', 10, 92, 'mic');
        for (const s of puse) {
          const x = parseFloat(s.style.left);
          const ag = K.obj(0, '📎', x, 44, 'mic');
          await K.anim(m, [{ left: m.style.left }, { left: `${x}%` }], { duration: 500 });
          m.style.left = `${x}%`;
          if (s.dataset.atras) {
            await K.anim(ag, [{ left: `${x}%` }, { left: `${x + 5}%` }, { left: `${x - 5}%` }, { left: `${x}%` }], { duration: 700 });
            K.eticheta('✓', x, 18, V.strat);
          } else {
            await K.asteapta(700);
            K.eticheta('✗', x, 18, V.strat);
          }
        }
        return K.asteapta(500);
      }
      // magnetul sau balonul frecat trece pe deasupra și ia ce atrage
      const ic = L.sursa?.ic || '🧲';
      sursa ||= K.sus(ic, -10, 22);
      const prinse = [];
      const t0 = performance.now();
      const d = 3200;
      const xs = mod === 'static' ? [80, 50] : [-10, 110];
      await new Promise((ok) => {
        const pas = (t) => {
          const p = Math.min(1, (t - t0) / d);
          const x = xs[0] + (xs[1] - xs[0]) * p;
          sursa.style.left = `${x}%`;
          sursa.style.top = mod === 'static' ? `${22 + p * 18}%` : '22%';
          const ps = K.pos(sursa);
          for (const s of puse) {
            if (!s.dataset.atras || prinse.includes(s)) continue;
            const q = K.pos(s);
            if (Math.abs(q.x - ps.x) < (mod === 'static' ? 30 : 6)) {
              prinse.push(s);
              s.dataset.dx = String(K.rnd(-5, 5));
              K.nota(700 + prinse.length * 60, 0.08, 0.08, 'square');
            }
          }
          prinse.forEach((s, k) => {
            const dx = Number(s.dataset.dx) + (mod === 'static' ? (k - prinse.length / 2) * 4 : 0);
            const q = K.pos(sursa);
            const vr = V.strat.getBoundingClientRect();
            const sr = K.scena.getBoundingClientRect();
            const lx = ((q.x / 100) * sr.width + sr.left - vr.left) / vr.width * 100 + dx;
            const ly = ((q.y / 100) * sr.height + sr.top - vr.top) / vr.height * 100 + 14;
            s.style.left = `${lx}%`;
            s.style.top = `${ly}%`;
          });
          if (p < 1 && sursa.isConnected) requestAnimationFrame(pas);
          else ok();
        };
        requestAnimationFrame(pas);
      });
      if (mod !== 'static') {
        sursa.style.left = '50%';
        const lista = puse.filter((s) => s.dataset.nume);
        const da = lista.filter((s) => s.dataset.atras).map((s) => s.textContent).join(' ');
        const nu = lista.filter((s) => !s.dataset.atras).map((s) => s.textContent).join(' ');
        K.eticheta(`🧲 ${da}`, 30, 4);
        if (nu) K.eticheta(`🙅 ${nu}`, 72, 4);
        prinse.forEach((s, k) => { s.style.left = `${40 + k * 12}%`; s.style.top = '12%'; });
      }
      await K.asteapta(600);
    },
  };
  function magnet(a, b) {
    return K.el('div', { class: 'lx-magnet' }, K.el('span', { class: a.toLowerCase() }, a), K.el('span', { class: b.toLowerCase() }, b));
  }
};

// ---------- straturi de lichide (turnul), lucruri care se opresc pe un strat; uleiul și apa scuturate
EFECTE.straturi = (K) => {
  const L = K.L;
  const lichide = [];
  const solide = [];
  let amestec = null;
  const V = () => K.vas(0);
  const asaza = (ordonat) => {
    const lista = ordonat ? [...lichide].sort((a, b) => b.o.densitate - a.o.densitate) : lichide;
    const h = 0.8 / Math.max(3, lichide.length);
    lista.forEach((l, k) => { l.d.style.bottom = `${k * h * 100}%`; l.d.style.height = `${h * 100}%`; });
    return h;
  };
  return {
    pune(o) {
      if (o.fel === 'lichid') {
        const d = K.el('div', { style: { position: 'absolute', left: 0, right: 0, bottom: '0', height: '0', background: o.culoare, opacity: 0.9, transition: 'bottom 1.4s ease, height .8s ease', borderTop: '2px solid #ffffff66' } });
        V().corp.insertBefore(d, V().strat);
        lichide.push({ o, d });
        // turnat de sus: întâi stă cum a căzut (în ordinea turnării, puțin amestecat)
        asaza(false);
        d.style.filter = 'blur(1.5px)';
        return K.asteapta(400);
      }
      const s = K.obj(0, o.ic, 30 + solide.length * 40, 6, 'mic');
      solide.push({ o, s });
      return Promise.resolve();
    },
    buton(p) {
      if (!/Scutură/.test(p.buton)) return;
      K.anim(V().el, [{ transform: 'rotate(-12deg)' }, { transform: 'rotate(12deg)' }], { duration: 140, iterations: 8, direction: 'alternate' });
      lichide.forEach((l) => (l.d.style.opacity = 0));
      amestec = K.el('div', { style: { position: 'absolute', left: 0, right: 0, bottom: 0, height: `${lichide.length * 0.8 / 3 * 100}%`, backgroundColor: lichide[0]?.o.culoare, backgroundImage: `radial-gradient(circle, ${lichide[1]?.o.culoare} 0 5px, transparent 6px)`, backgroundSize: '18px 18px', transition: 'opacity 2.4s' } });
      V().corp.insertBefore(amestec, V().strat);
      return K.asteapta(1300);
    },
    async arata() {
      if (amestec) {
        lichide.forEach((l) => (l.d.style.transition = 'opacity 2.4s, bottom 1.4s'));
        asaza(true);
        lichide.forEach((l) => { l.d.style.opacity = 0.9; l.d.style.filter = 'none'; });
        amestec.style.opacity = 0;
        return K.asteapta(2600);
      }
      lichide.forEach((l) => (l.d.style.filter = 'none'));
      const h = asaza(true);
      await K.asteapta(1500);
      const ord = [...lichide].sort((a, b) => b.o.densitate - a.o.densitate);
      ord.forEach((l, k) => K.eticheta(l.o.ic, 50, 100 - (k + 0.5) * h * 100 - 4, V().strat));
      for (const { o, s } of solide) {
        // se oprește pe primul strat mai greu decât el
        let k = ord.length;
        while (k > 0 && ord[k - 1].o.densitate < o.densitate) k--;
        const top = 100 - k * h * 100 - 6;
        K.anim(s, [{ top: s.style.top }, { top: `${Math.min(92, top)}%` }], { duration: 1200, easing: 'ease-out' });
      }
      await K.asteapta(solide.length ? 1500 : 300);
    },
  };
};

// ---------- vibrația și sunetul: elastice, pahare, riglă, orez pe folie, telefonul din pahare, sunetul prin masă
EFECTE.vibratie = (K) => {
  const L = K.L;
  const corzi = [];
  let rigla = null;
  let lungime = 62;
  let orez = [];
  let fir = null;
  const ciupeste = (c) => {
    K.nota(c.o.nota, 0.9, 0.12);
    K.anim(c.d, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(3)' }, { transform: 'scaleY(1)' }], { duration: Math.max(60, 40000 / c.o.nota), iterations: 8 });
  };
  const loveste = (V) => {
    K.nota(V.v.nota, 1.1, 0.12, 'sine');
    K.anim(V.corp, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 200 });
    const u = K.eticheta('🎵', 50, 2, V.strat);
    setTimeout(() => u.remove(), 900);
  };
  const vibreazaRigla = async (scurta) => {
    lungime = scurta ? 28 : 62;
    rigla.style.width = `${lungime}%`;
    K.nota(scurta ? 330 : 140, 1.2, 0.12, 'sawtooth');
    await K.anim(rigla, [{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(0)' }], { duration: scurta ? 90 : 320, iterations: scurta ? 14 : 4 });
  };
  const loveșteOala = async () => {
    const oala = K.vas(0).strat.querySelector('[data-oala]');
    if (oala) K.anim(oala, [{ transform: 'translate(-50%,-50%) rotate(-12deg)' }, { transform: 'translate(-50%,-50%) rotate(12deg)' }, { transform: 'translate(-50%,-50%)' }], { duration: 300 });
    K.nota(110, 0.6, 0.15, 'square');
    for (let k = 0; k < 3; k++) {
      const u = K.el('div', { style: { position: 'absolute', left: '92%', top: '40%', width: '10%', aspectRatio: '1', borderRadius: '50%', border: '3px solid #0ea5e9', transform: 'translate(-50%,-50%)' } });
      K.vas(0).strat.append(u);
      K.anim(u, [{ width: '10%', opacity: 1 }, { width: '120%', opacity: 0 }], { duration: 900, delay: k * 150 }).then(() => u.remove());
    }
    await K.asteapta(250);
    orez.forEach((s) => K.anim(s, [{ transform: 'translate(-50%,-50%)' }, { transform: `translate(-50%,-50%) translateY(-${K.rnd(80, 220)}%) rotate(${K.rnd(-90, 90)}deg)` }, { transform: 'translate(-50%,-50%)' }], { duration: 450, iterations: 2 }));
    await K.asteapta(1000);
  };
  return {
    pune(o, i) {
      const V = K.vas(i);
      const mod = L.mod;
      if (mod === 'corzi') {
        const k = corzi.length;
        const d = K.el('div', { style: { position: 'absolute', left: '6%', right: '6%', top: `${25 + k * 25}%`, height: `${2 + k * 2.5}px`, background: '#fef3c7', boxShadow: '0 1px 0 #92400e' } });
        V.corp.append(d);
        corzi.push({ o, d });
        return Promise.resolve();
      }
      if (mod === 'pahare') { K.sus('🥄', 50, 10); return Promise.resolve(); }
      if (mod === 'rigla') {
        rigla = K.el('div', { style: { position: 'absolute', left: '38%', top: '74%', width: `${lungime}%`, height: '5%', background: 'repeating-linear-gradient(90deg, #fde047 0 9px, #a16207 9px 10px)', borderRadius: '3px', transformOrigin: '0 50%', transition: 'width .6s' } });
        V.corp.append(rigla);
        K.obj(i, '✋', 42, 66);
        return Promise.resolve();
      }
      if (mod === 'orez') {
        if (o.id === 'oala') { const s = K.obj(i, '🍲', 92, 40); s.dataset.oala = '1'; return Promise.resolve(); }
        V.corp.style.borderTop = '4px solid #e2e8f0';
        V.corp.style.overflow = 'visible';
        orez = Array.from({ length: 9 }, (_, k) => K.obj(i, '▫️', 18 + k * 8, -2, 'mic'));
        return Promise.resolve();
      }
      if (mod === 'fir') {
        fir = K.el('div', { style: { position: 'absolute', left: '22%', right: '22%', top: '40%', height: '22%', borderBottom: '4px solid #a16207', borderRadius: '0 0 50% 50%', transition: 'all .8s' } });
        K.fx.append(fir);
        return Promise.resolve();
      }
      if (mod === 'solide') { K.obj(i, '✏️', 85, 60); K.obj(i, '👂', 10, 40); return Promise.resolve(); }
      return undefined;
    },
    async buton(p) {
      if (L.mod === 'rigla') return vibreazaRigla(false);
      if (L.mod === 'fir') {
        K.nota(300, 0.4, 0.02);
        const v = K.sus('🗣️', 10, 30);
        const a = K.sus('…', 88, 30, 'mic');
        await K.asteapta(1200);
        v.remove();
        a.remove();
      }
    },
    async arata() {
      const mod = L.mod;
      if (mod === 'corzi') { for (const c of corzi) { ciupeste(c); await K.asteapta(900); } return; }
      if (mod === 'pahare') { for (const V of K.vase) { loveste(V); await K.asteapta(700); } return; }
      if (mod === 'rigla') { await vibreazaRigla(true); return K.asteapta(300); }
      if (mod === 'orez') return loveșteOala();
      if (mod === 'fir') {
        fir.style.height = '0';
        fir.style.top = '50%';
        fir.style.borderRadius = '0';
        await K.asteapta(900);
        K.sus('🗣️', 10, 30);
        for (let k = 0; k < 6; k++) {
          const d = K.sus('〰️', 22, 49, 'mic');
          K.anim(d, [{ left: '22%' }, { left: '78%' }], { duration: 900, delay: k * 150, fill: 'none' }).then(() => d.remove());
        }
        K.nota(420, 0.8, 0.1);
        await K.asteapta(1300);
        K.eticheta('👂 „Bună!” se aude clar', 78, 14);
        return K.asteapta(800);
      }
      if (mod === 'solide') {
        const V = K.vas(0);
        const ureche = V.strat.querySelector('.lx-o:last-child');
        if (ureche) { ureche.style.top = '72%'; ureche.style.transform = 'translate(-50%,-50%) rotate(-90deg)'; }
        for (let k = 0; k < 3; k++) {
          const u = K.el('div', { style: { position: 'absolute', left: '85%', top: '80%', width: '6%', height: '10%', borderRadius: '4px', background: '#92400e', opacity: 0.8 } });
          V.strat.append(u);
          K.anim(u, [{ left: '85%' }, { left: '12%' }], { duration: 600, delay: k * 300 }).then(() => u.remove());
          setTimeout(() => K.nota(180, 0.25, 0.2, 'square'), 600 + k * 300);
        }
        await K.asteapta(1700);
        K.eticheta('🔊 TOC! TOC! TOC!', 30, 20, V.strat);
        return K.asteapta(600);
      }
    },
    dupa() {
      const mod = L.mod;
      const rand = (...b) => K.el('div', { class: 'lx-ctrl' }, ...b);
      const btn = (t, f) => K.el('button', { type: 'button', class: 'lx-btn alb', onclick: f }, t);
      if (mod === 'corzi') return rand(...corzi.map((c) => btn(`🎵 ${c.o.nume}`, () => ciupeste(c))));
      if (mod === 'pahare') return rand(...K.vase.map((V, k) => btn(`🎵 ${k + 1}`, () => loveste(V))));
      if (mod === 'rigla') return rand(btn('📏 Lungă', () => vibreazaRigla(false)), btn('✂️ Scurtă', () => vibreazaRigla(true)));
      if (mod === 'orez') return rand(btn('🥁 Încă o dată', loveșteOala));
      return null;
    },
  };
};

// ---------- aerul: cartonul care ține apa, șervețelul care nu se udă
EFECTE.aer = (K) => {
  const L = K.L;
  let carton = null;
  let pahar = null;
  return {
    pune(o) {
      const V = K.vas(0);
      if (L.mod === 'carton') {
        V.el.style.transition = 'transform 1.2s ease';
        carton = K.el('div', { style: { position: 'absolute', left: '-14%', right: '-14%', top: '-6px', height: '8px', background: '#b45309', borderRadius: '3px' } });
        V.corp.style.overflow = 'visible';
        V.corp.append(carton);
        return Promise.resolve();
      }
      if (o.id === 'servetel') {
        pahar = K.el('div', { style: { position: 'absolute', left: '50%', top: '8%', width: '18%', height: '40%', transform: 'translateX(-50%)', border: '3px solid #fff', borderTop: '0', borderRadius: '0 0 12px 12px', background: '#ffffff33', boxShadow: 'inset 0 0 0 2px #94a3b855', transition: 'transform .8s, top 1.4s ease' } },
          K.el('span', { style: { position: 'absolute', left: '50%', bottom: '4%', transform: 'translateX(-50%)', fontSize: 'calc(var(--em) * .8)' } }, '🧻'));
        K.fx.append(pahar);
        return Promise.resolve();
      }
      pahar.style.transform = 'translateX(-50%) rotate(180deg)';
      return K.asteapta(900);
    },
    buton(p) {
      if (/Întoarce/.test(p.buton)) {
        K.vas(0).el.style.transform = 'rotate(180deg)';
        return K.asteapta(1300).then(() => {
          const c = K.pos(carton);
          const m = K.sus('✋', c.x, Math.min(94, c.y + 5));
          m.dataset.mana = '1';
        });
      }
    },
    async arata() {
      if (L.mod === 'carton') {
        const mana = K.fx.querySelector('[data-mana]');
        if (mana) await K.anim(mana, [{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: 'translate(-50%,40%)', opacity: 0 }], { duration: 700 });
        const c = K.pos(carton);
        for (let k = 0; k < 3; k++) K.sus('⬆️', c.x - 10 + k * 10, Math.min(94, c.y + 6), 'mic');
        K.eticheta('aerul împinge cartonul în sus', 50, 4);
        return K.asteapta(1600);
      }
      // paharul coboară drept în apă: înăuntru rămâne aer, șervețelul stă uscat
      pahar.style.top = '46%';
      const apaInPahar = K.el('div', { style: { position: 'absolute', left: 0, right: 0, top: 0, height: '12%', background: '#9fd3ffcc' } });
      pahar.append(apaInPahar);
      await K.asteapta(1600);
      K.eticheta('aer', 50, 58);
      await K.asteapta(800);
      pahar.style.top = '8%';
      await K.asteapta(1500);
      apaInPahar.remove();
      K.eticheta('🧻 🌵 uscat!', 50, 52);
      return K.asteapta(500);
    },
  };
};

// ---------- electric (DOAR pe ecran): electroliza apei sărate, circuitul cu conductori și izolatori
EFECTE.electric = (K) => {
  const L = K.L;
  let bec = null;
  let loc = null;
  let pus = null;
  const testate = new Map();
  const deseneazaCircuit = () => {
    const V = K.vas(0);
    const svg = `<svg viewBox="0 0 400 200" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="position:absolute;inset:0">
      <path d="M60 150 H160 M240 150 H340 V40 H230 M170 40 H60 V150" stroke="#b45309" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="30" y="80" width="60" height="40" rx="6" fill="#334155"/><rect x="40" y="88" width="20" height="24" fill="#ef4444"/><rect x="60" y="88" width="20" height="24" fill="#64748b"/>
      <text x="97" y="105" font-size="12" text-anchor="start" fill="#334155">baterie</text></svg>`;
    V.corp.insertAdjacentHTML('beforeend', svg);
    bec = K.obj(0, '💡', 50, 20);
    bec.style.filter = 'grayscale(1) brightness(.8)';
    loc = K.el('div', { style: { position: 'absolute', left: '40%', top: '75%', width: '20%', height: '0', borderTop: '4px dashed #94a3b8' } });
    V.corp.append(loc);
  };
  const incearca = async (o) => {
    pus?.remove();
    pus = K.obj(0, o.ic, 50, 75);
    await K.asteapta(400);
    const da = !!o.conduce;
    bec.style.filter = da ? 'drop-shadow(0 0 18px #fde047) drop-shadow(0 0 8px #facc15)' : 'grayscale(1) brightness(.8)';
    if (da) K.nota(660, 0.25, 0.06);
    testate.set(o.id, { o, da });
    const lista = [...testate.values()];
    K.vas(0).strat.querySelectorAll('.lx-et').forEach((x) => x.remove());
    K.eticheta(`💡 conduc: ${lista.filter((x) => x.da).map((x) => x.o.ic).join(' ') || '–'}`, 25, 2, K.vas(0).strat);
    K.eticheta(`🌑 izolatori: ${lista.filter((x) => !x.da).map((x) => x.o.ic).join(' ') || '–'}`, 75, 2, K.vas(0).strat);
  };
  return {
    pune(o, i) {
      const V = K.vas(i);
      if (L.mod === 'circuit') {
        if (!bec) deseneazaCircuit();
        pus = K.obj(0, o.ic, 50, 75);
        return Promise.resolve();
      }
      if (o.fel === 'praf') return undefined;
      // bateria cu două fire, vârfurile în apă
      V.corp.style.overflow = 'visible';
      K.obj(i, '🔋', 50, -28);
      for (const x of [28, 72]) {
        V.corp.append(K.el('div', { style: { position: 'absolute', left: `${x}%`, top: '-20%', width: '6px', height: '80%', background: x < 50 ? '#ef4444' : '#1e293b', borderRadius: '3px' } }));
      }
      return Promise.resolve();
    },
    async arata() {
      if (L.mod === 'circuit') {
        await incearca((L.obiecte || []).find((o) => o.id === (L.pasi || []).find((p) => p.ia)?.ia) || L.obiecte[0]);
        return K.asteapta(900);
      }
      const V = K.vas(0);
      for (let k = 0; k < 8; k++) {
        K.bule(0, { x: 72, y: 58, n: 6, durata: 1100 });
        K.bule(0, { x: 28, y: 58, n: 3, durata: 1100 });
        await K.asteapta(300);
      }
      // etichetele lângă pahar, de o parte și de alta (nu peste fire): ➖ firul negru, ➕ firul roșu
      const p = K.pos(V.corp);
      const dr = K.eticheta('➖ hidrogen: multe bule', p.x + p.w / 2 + 2, p.y);
      const st = K.eticheta('➕ alt gaz', p.x - p.w / 2 - 2, p.y + 12);
      dr.style.transform = 'none';
      st.style.transform = 'translate(-100%, 0)';
      K.eticheta('⚠️ doar pe ecran', 50, 86);
      return K.asteapta(500);
    },
    // după rezultat: celelalte lucruri de pe tavă se pot pune în circuit, pe rând
    alege(o, b) {
      if (L.mod !== 'circuit') return;
      b?.classList.remove('folosit');
      incearca(o);
    },
    dupa() {
      if (L.mod !== 'circuit') return null;
      K.ctrl.parentElement.querySelectorAll('.lx-item').forEach((x) => { x.hidden = false; x.disabled = false; x.classList.remove('folosit'); });
      return K.el('p', { style: { margin: 0, fontWeight: 700, textAlign: 'center' } }, '👆 Atinge alt lucru de pe tavă ca să-l pui în circuit.');
    },
  };
};

// ---------- mișcarea: mașinuța pe pantă (frecarea), racheta cu balon (acțiune – reacțiune)
EFECTE.miscare = (K) => {
  const L = K.L;
  const suprafete = [];
  let balon = null;
  let marime = 1;
  const COL = { podea: '#d6a77a', prosop: 'repeating-linear-gradient(90deg, #93c5fd 0 6px, #60a5fa 6px 12px)', folie: 'linear-gradient(90deg, #e5e7eb, #f9fafb, #d1d5db)' };
  const zboara = async (m) => {
    const V = K.vas(0);
    balon.style.left = '8%';
    balon.style.transform = `translate(-50%,-50%) scale(${m})`;
    const d = 20 + m * 50;
    const p = K.obj(0, '💨', 2, 40, 'mic');
    await K.anim(balon, [{ left: '8%' }, { left: `${Math.min(92, 8 + d)}%` }], { duration: 1300, easing: 'cubic-bezier(.2,.8,.4,1)' });
    balon.style.left = `${Math.min(92, 8 + d)}%`;
    p.remove();
    K.eticheta(`${m > 1.2 ? '🎈 mare' : '🎈 mic'}: ${Math.round(d * 4)} cm`, Math.min(88, 8 + d), m > 1.2 ? 62 : 74, V.strat);
  };
  return {
    pune(o) {
      const V = K.vas(0);
      if (L.mod === 'rampa') {
        if (!suprafete.length) {
          V.corp.append(K.el('div', { style: { position: 'absolute', left: '0', top: '30%', width: '28%', height: '58%', background: 'linear-gradient(to top right, #a16207 50%, transparent 50%)' } }));
        }
        suprafete.push(o);
        K.eticheta(`${o.ic} ${o.nume}`, 30 + suprafete.length * 18, 2, V.strat);
        return Promise.resolve();
      }
      V.corp.append(K.el('div', { class: 'lx-coarda', style: { left: '2%', right: '2%', top: '40%' } }));
      balon = K.obj(0, '🎈', 8, 40);
      balon.style.transform = 'translate(-50%,-50%) scale(.6) rotate(-90deg)';
      return Promise.resolve();
    },
    buton(p) {
      if (/Umflă/.test(p.buton)) { marime = 1.5; return K.anim(balon, [{ transform: 'translate(-50%,-50%) scale(.6)' }, { transform: 'translate(-50%,-50%) scale(1.5)' }], { duration: 900 }); }
    },
    async arata() {
      const V = K.vas(0);
      if (L.mod === 'racheta') return zboara(marime);
      const podea = K.el('div', { style: { position: 'absolute', left: '28%', right: '0', top: '86%', height: '6%' } });
      V.corp.append(podea);
      for (const [k, o] of suprafete.entries()) {
        podea.style.background = COL[o.id] || '#d6a77a';
        const m = K.obj(0, '🚗', 4, 30, 'mic');
        m.style.transform = 'translate(-50%,-50%) scaleX(-1) rotate(-35deg)';
        await K.anim(m, [{ left: '4%', top: '30%' }, { left: '27%', top: '84%' }], { duration: 600, easing: 'ease-in' });
        m.style.transform = 'translate(-50%,-50%) scaleX(-1)';
        const d = 28 + (1 - o.frecare) * 66;
        await K.anim(m, [{ left: '27%', top: '84%' }, { left: `${d}%`, top: '84%' }], { duration: 1500, easing: 'cubic-bezier(.1,.7,.3,1)' });
        m.style.left = `${d}%`;
        m.style.top = `${84 - k * 8}%`;
        K.eticheta(`${o.ic} ${Math.round((d - 27) * 3)} cm`, d, 62 - k * 12, V.strat);
        await K.asteapta(400);
      }
    },
    dupa() {
      if (L.mod !== 'racheta') return null;
      return K.el('div', { class: 'lx-ctrl' },
        K.el('button', { type: 'button', class: 'lx-btn alb', onclick: () => zboara(0.8) }, '🎈 Puțin umflat'),
        K.el('button', { type: 'button', class: 'lx-btn alb', onclick: () => zboara(1.5) }, '🎈 Mult umflat'));
    },
  };
};

export { EFECTE, rosteste, opresteVocea };

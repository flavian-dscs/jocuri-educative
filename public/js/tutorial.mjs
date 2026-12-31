// ❓ „Cum se joacă”: prezentarea unui joc la prima deschidere (ținută minte pe dispozitiv) și butonul care o redeschide.
// Patru părți scurte (🎯 ce ai de făcut, 🕹️ cum joci, 🧠 ce înveți, 📖 povestea), apoi 2–4 pași arătați pe ecran,
// cu butonul adevărat luminat, și „Am înțeles, hai să jucăm!”. Textele: public/js/tutoriale-date.mjs (o singură sursă).
// Vocea: DOAR fișierele înregistrate ale lui Kooli (public/js/voce-inregistrata.mjs + indexul chei.bin), niciodată
// vocea dispozitivului. Kooli citește singur tot cardul și fiecare pas (Flavian, 31.12.2026: copiii care nu știu să
// citească nu au de unde afla ce scrie); o propoziție încă neînregistrată e sărită, iar 🔊 repetă.
// Modul se încarcă doar la nevoie (import dinamic), din jocurile clasei (games/shared/joc.js), din aplicația
// familiei (familie.js) și din aplicația celor mici (mici/app.js, mici/joaca.js). Are stilul lui, ca să arate la fel peste tot.
import { TUTORIALE, deSpus, pasSpus } from './tutoriale-date.mjs';
import { propozitii, cheie, cale } from './voce-inregistrata.mjs';

const CHEIE = (id) => `tutorial:vazut:${id}`;
export const areTutorial = (id) => !!TUTORIALE[id];
export function vazut(id) {
  try {
    return localStorage.getItem(CHEIE(id)) === '1';
  } catch {
    return true; // fără localStorage nu-l mai arătăm singur (doar din buton)
  }
}
function marcheaza(id) {
  try {
    localStorage.setItem(CHEIE(id), '1');
  } catch {
    /* nimic */
  }
}

const CSS = `
.tut-strat { position: fixed; inset: 0; z-index: 2147483000; display: grid; place-items: center; padding: 14px; background: #0f172acc; font-family: inherit; color: #1e293b; }
.tut-card { position: relative; width: min(100%, 460px); max-height: calc(100dvh - 28px); overflow: auto; background: #fff; border-radius: 24px; padding: 18px 18px 16px; box-shadow: 0 10px 40px #0006; animation: tut-intra .25s ease-out; }
@keyframes tut-intra { from { transform: translateY(16px) scale(.97); opacity: 0; } }
.tut-sus { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.tut-sus .ic { font-size: 2.4rem; line-height: 1; }
.tut-sus h2 { margin: 0; font-size: 1.25rem; line-height: 1.15; flex: 1; }
.tut-x { border: 0; background: #f1f5f9; border-radius: 99px; width: 40px; height: 40px; font-size: 1.1rem; cursor: pointer; flex: 0 0 auto; }
.tut-voce { border: 0; background: #dbeafe; border-radius: 99px; width: 44px; height: 44px; font-size: 1.3rem; cursor: pointer; flex: 0 0 auto; }
.tut-voce.vorbeste { animation: tut-puls 1s ease-in-out infinite; }
@keyframes tut-puls { 50% { box-shadow: 0 0 0 6px #93c5fd88; } }
.tut-poveste { margin: 0 0 10px; padding: 10px 12px; border-radius: 16px; background: #fef3c7; font-weight: 700; line-height: 1.35; }
.tut-parti { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.tut-parti li { display: grid; grid-template-columns: 34px 1fr; gap: 2px 8px; align-items: start; background: #f8fafc; border-radius: 14px; padding: 8px 10px; }
.tut-parti .e { font-size: 1.45rem; line-height: 1.2; grid-row: span 2; text-align: center; }
.tut-parti b { font-size: .95rem; }
.tut-parti span { font-size: .95rem; line-height: 1.35; }
.tut-parti small { display: block; color: #475569; margin-top: 2px; font-size: .85rem; }
.tut-butoane { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.tut-butoane button { flex: 1 1 160px; min-height: 48px; border: 0; border-radius: 16px; font: inherit; font-weight: 900; font-size: 1rem; cursor: pointer; }
.tut-da { background: #16a34a; color: #fff; box-shadow: 0 4px 0 #15803d; }
.tut-da:active { transform: translateY(2px); box-shadow: 0 2px 0 #15803d; }
.tut-da.tut-gata { animation: tut-atinge 1.1s ease-in-out infinite; }
@keyframes tut-atinge { 50% { transform: scale(1.05); box-shadow: 0 4px 0 #15803d, 0 0 0 6px #86efac; } }
.tut-alt { background: #e2e8f0; color: #1e293b; }
.tut-mic .tut-poze { font-size: 3.4rem; text-align: center; line-height: 1.2; margin: 4px 0 8px; letter-spacing: 4px; }
.tut-mic .tut-parti span { font-size: 1.05rem; }
.tut-mic .tut-da { font-size: 1.6rem; min-height: 64px; }
.tut-pas-strat { position: fixed; inset: 0; z-index: 2147483000; pointer-events: auto; }
.tut-pas-fund { position: absolute; inset: 0; background: #0f172a99; }
.tut-inel { position: fixed; border-radius: 16px; box-shadow: 0 0 0 4px #fde047, 0 0 0 9999px #0f172a99; pointer-events: none; transition: all .25s ease; animation: tut-inel 1.2s ease-in-out infinite; }
@keyframes tut-inel { 50% { box-shadow: 0 0 0 8px #fde047, 0 0 0 9999px #0f172a99; } }
.tut-bula { position: fixed; left: 50%; transform: translateX(-50%); width: min(calc(100% - 24px), 380px); background: #fff; color: #1e293b; border-radius: 20px; padding: 14px; box-shadow: 0 8px 30px #0006; }
.tut-bula .rand { display: flex; gap: 10px; align-items: center; }
.tut-bula .e { font-size: 2rem; line-height: 1; }
.tut-bula p { flex: 1; margin: 0; font-weight: 800; line-height: 1.35; }
.tut-bula .nr { color: #64748b; font-size: .8rem; font-weight: 700; margin-top: 6px; }
.tut-btn { border: 0; border-radius: 99px; background: #fff; color: #1e293b; font: inherit; font-weight: 800; padding: 8px 12px; box-shadow: 0 2px 8px #0002; cursor: pointer; white-space: nowrap; }
.tut-btn.plutitor { position: fixed; left: calc(10px + env(safe-area-inset-left)); bottom: calc(10px + env(safe-area-inset-bottom)); z-index: 50; }
`;
function stil(doc = document) {
  if (doc.getElementById('tutorial-css')) return;
  const s = doc.createElement('style');
  s.id = 'tutorial-css';
  s.textContent = CSS;
  doc.head.append(s);
}
function h(tag, attrs = {}, ...copii) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
}

// ---------------------------------------------------------------- vocea înregistrată (fără vocea dispozitivului)
const INDEX = '/audio/kooli/texte/M/chei.bin';
let chei = null;
const incarcaIndex = () =>
  (incarcaIndex.p ||= fetch(INDEX)
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .then((b) => {
      if (b && b.byteLength % 4 === 0) chei = new Uint32Array(b);
    })
    .catch(() => {}));
function inIndex(k) {
  const x = parseInt(k.slice(0, 8), 16);
  let lo = 0;
  let hi = chei.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (chei[m] === x) return true;
    if (chei[m] < x) lo = m + 1;
    else hi = m - 1;
  }
  return false;
}
/** Căile fișierelor înregistrate pentru un text (propozițiile fără fișier sunt sărite); null dacă nu e niciuna. */
export async function fisiereText(text) {
  const ps = propozitii(text);
  if (!ps.length) return null;
  await incarcaIndex();
  if (!chei) return null;
  const cai = [];
  for (const p of ps) if (inIndex(await cheie('ro', p))) cai.push(await cale('ro', p));
  return cai.length ? cai : null;
}
/** Vocea cardului unui joc: povestea, ce ai de făcut, cum joci, ce înveți. */
export const fisiereVoce = (id) => fisiereText(deSpus(id));
let player = null;
let randVoce = 0;
function opresteVocea() {
  randVoce++;
  try {
    player?.pause();
  } catch {
    /* nimic */
  }
}
async function reda(cai, buton) {
  opresteVocea();
  const eu = randVoce;
  player ||= typeof Audio === 'function' ? new Audio() : null;
  if (!player) return;
  buton?.classList.add('vorbeste');
  for (const url of cai) {
    if (eu !== randVoce) break;
    await new Promise((ok) => {
      const gata = () => (clearTimeout(t), ok());
      const t = setTimeout(gata, 20000);
      player.onended = gata;
      player.onerror = gata;
      player.src = url;
      player.play().catch(gata);
    });
  }
  if (eu === randVoce) buton?.classList.remove('vorbeste');
  return eu === randVoce; // true: a spus tot (nu a fost oprit de alt pas)
}

// ---------------------------------------------------------------- prezentarea
let deschis = null;
/**
 * Arată prezentarea jocului. Fără `forta`, doar prima dată pe dispozitivul acesta.
 * Promite true când copilul a închis-o (false dacă nu s-a arătat).
 */
export function intro(id, { forta = false, cuPasi = true } = {}) {
  const t = TUTORIALE[id];
  if (!t || deschis || (!forta && vazut(id))) return Promise.resolve(false);
  stil();
  marcheaza(id); // o dată arătată, nu mai apare singură (chiar dacă e închisă cu ✕)
  return new Promise((gata) => {
    const pasi = cuPasi ? t.pasi || [] : [];
    const voce = h('button', { class: 'tut-voce', type: 'button', title: 'Ascultă-l pe Kooli', 'aria-label': 'Ascultă-l pe Kooli', hidden: true }, '🔊');
    const inchide = (cuPasiDupa) => {
      opresteVocea();
      strat.remove();
      document.removeEventListener('keydown', tasta);
      if (cuPasiDupa && pasi.length) return arataPasi(t, pasi).then(() => ((deschis = null), gata(true)));
      deschis = null;
      gata(true);
    };
    const tasta = (e) => e.key === 'Escape' && inchide(false);
    const parte = (e, titlu, text, mic = null) => h('li', {}, h('span', { class: 'e', 'aria-hidden': 'true' }, e), h('b', {}, titlu), h('span', {}, text, mic ? h('small', {}, mic) : null));
    const card = h('div', { class: `tut-card ${t.mic ? 'tut-mic' : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': `Cum se joacă: ${t.titlu}` },
      h('div', { class: 'tut-sus' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, t.icon), h('h2', {}, t.titlu), voce,
        h('button', { class: 'tut-x', type: 'button', 'aria-label': 'Închide', onclick: () => inchide(false) }, '✕')),
      t.mic && t.poze ? h('div', { class: 'tut-poze', 'aria-hidden': 'true' }, t.poze) : null,
      h('p', { class: 'tut-poveste' }, `📖 ${t.poveste}`),
      h('ul', { class: 'tut-parti' },
        parte('🎯', 'Ce ai de făcut', t.scop),
        parte('🕹️', t.mic ? 'Cum' : 'Cum joci', t.cum, t.taste || null),
        parte('🧠', 'Ce înveți', t.inveti)),
      h('div', { class: 'tut-butoane' },
        pasi.length && !t.mic ? h('button', { class: 'tut-alt', type: 'button', onclick: () => inchide(false) }, 'Sar peste') : null,
        h('button', { class: 'tut-da', type: 'button', onclick: () => inchide(true) }, t.mic ? '▶' : pasi.length ? 'Arată-mi pe ecran ▶' : 'Am înțeles, hai să jucăm!')));
    const strat = h('div', { class: 'tut-strat' }, card);
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    document.body.append(strat);
    deschis = strat;
    document.addEventListener('keydown', tasta);
    card.querySelector('.tut-da')?.focus?.({ preventScroll: true });
    // Kooli citește singur tot cardul; 🔊 repetă. După ce termină, butonul mare pulsează: „acum atinge aici”.
    fisiereVoce(id).then((cai) => {
      if (!cai || !strat.isConnected) return;
      const da = card.querySelector('.tut-da');
      const spune = () => (da?.classList.remove('tut-gata'), reda(cai, voce).then((tot) => tot && strat.isConnected && da?.classList.add('tut-gata')));
      voce.hidden = false;
      voce.onclick = spune;
      spune();
    });
  });
}

/** Pașii: butonul adevărat e luminat (dacă se vede pe ecran), cu o bulă lângă el; altfel bula e la mijloc. */
function arataPasi(t, pasi) {
  return new Promise((gata) => {
    let k = 0;
    const inel = h('div', { class: 'tut-inel' });
    const fund = h('div', { class: 'tut-pas-fund' });
    const text = h('p', {});
    const e = h('span', { class: 'e', 'aria-hidden': 'true' });
    const nr = h('div', { class: 'nr' });
    const btn = h('button', { class: 'tut-da', type: 'button' });
    const voce = h('button', { class: 'tut-voce', type: 'button', title: 'Ascultă-l pe Kooli', 'aria-label': 'Ascultă-l pe Kooli', hidden: true }, '🔊');
    const bula = h('div', { class: 'tut-bula', role: 'dialog', 'aria-live': 'polite' }, h('div', { class: 'rand' }, e, text, voce), nr, h('div', { class: 'tut-butoane' }, btn));
    const strat = h('div', { class: 'tut-pas-strat' }, fund, inel, bula);
    const gataTot = () => {
      opresteVocea();
      removeEventListener('resize', aseaza);
      strat.remove();
      gata();
    };
    const tinta = () => {
      const s = pasi[k].tinta;
      if (!s) return null;
      const el = [...document.querySelectorAll(s)].find((x) => {
        const r = x.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== 'hidden';
      });
      return el || null;
    };
    function aseaza() {
      const el = tinta();
      if (!el) {
        inel.style.display = 'none';
        fund.style.display = '';
        bula.style.top = '50%';
        bula.style.transform = 'translate(-50%, -50%)';
        return;
      }
      const r = el.getBoundingClientRect();
      fund.style.display = 'none'; // inelul întunecă singur restul ecranului
      inel.style.display = '';
      Object.assign(inel.style, { left: `${r.left - 6}px`, top: `${r.top - 6}px`, width: `${r.width + 12}px`, height: `${r.height + 12}px` });
      const jos = r.top + r.height / 2 < innerHeight / 2;
      bula.style.transform = 'translateX(-50%)';
      bula.style.top = jos ? `${Math.min(innerHeight - 170, r.bottom + 16)}px` : '';
      bula.style.bottom = jos ? '' : `${Math.min(innerHeight - 170, innerHeight - r.top + 16)}px`;
      if (!jos) bula.style.top = '';
    }
    const arata = () => {
      const p = pasi[k];
      e.textContent = p.ic || '👉';
      text.textContent = p.text;
      nr.textContent = `Pasul ${k + 1} din ${pasi.length}`;
      btn.textContent = k === pasi.length - 1 ? 'Am înțeles, hai să jucăm!' : 'Mai departe ▶';
      bula.style.bottom = '';
      aseaza();
      btn.focus?.({ preventScroll: true });
      // Kooli spune și pasul (copiii care nu citesc), apoi butonul pulsează
      opresteVocea();
      voce.hidden = true;
      btn.classList.remove('tut-gata');
      const pas = k;
      fisiereText(pasSpus(p)).then((cai) => {
        if (!cai || pas !== k || !strat.isConnected) return;
        const spune = () => (btn.classList.remove('tut-gata'), reda(cai, voce).then((tot) => tot && pas === k && btn.classList.add('tut-gata')));
        voce.hidden = false;
        voce.onclick = spune;
        spune();
      });
    };
    btn.onclick = () => (++k >= pasi.length ? gataTot() : arata());
    strat.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    addEventListener('resize', aseaza);
    document.body.append(strat);
    arata();
  });
}

/** Butonul „❓ Cum se joacă” care redeschide prezentarea (cls: clasa butoanelor din bara jocului). */
export function buton(id, { cls = 'tut-btn', text = '❓ Cum se joacă', scurt = false } = {}) {
  stil();
  return h('button', { class: cls, type: 'button', title: 'Cum se joacă', 'aria-label': 'Cum se joacă', 'data-tutorial': id, onclick: (e) => (e.stopPropagation(), intro(id, { forta: true })) }, scurt ? '❓' : text);
}

/**
 * Pentru ecranele aplicației familiei: pune „❓” în bara ecranului de acum (bara jocurilor 3D sau bara obișnuită)
 * și arată prezentarea dacă e prima dată. radacina: unde caută bara (implicit tot documentul).
 */
export function pentruEcran(id, radacina = document) {
  if (!TUTORIALE[id]) return;
  const pune = () => {
    if (radacina.querySelector?.(`[data-tutorial="${id}"]`)) return;
    const loc3d = radacina.querySelector?.('.lume-ecran .lume-sus .lume-dreapta');
    const bara = radacina.querySelector?.('.f-bara');
    if (loc3d) loc3d.prepend(buton(id, { cls: 'lume-btn', scurt: true }));
    else if (bara) bara.append(buton(id, { cls: 'btn-mic', scurt: true }));
    else radacina.querySelector?.('main.f-pagina, main')?.append(buton(id, { cls: 'tut-btn plutitor' })); // pleacă odată cu ecranul
  };
  pune();
  return intro(id);
}

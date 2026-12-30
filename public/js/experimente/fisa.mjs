// 🧪 Experimentele lui Labo: listele pe niveluri (încărcate doar când trebuie), cartonașele și fișa „🏠 Facem împreună
// acasă” (pentru părinte; aceeași, de tipărit, pentru educatoare, animator și învățător). Fără poze încărcate: nimic nu se salvează.
import { NIVELURI, ORDINE_NIVELURI, deCumparat } from './experimente.mjs';

const cache = {};
/** Experimentele unui nivel (g3 … c4). */
export async function experimenteNivel(nivel) {
  if (!NIVELURI[nivel]) return [];
  cache[nivel] ||= import(`./date/${nivel}.mjs`).then((m) => m.EXPERIMENTE || []).catch(() => []);
  return cache[nivel];
}
export async function experimentDupaId(id) {
  return (await experimenteNivel(String(id || '').split('-')[0])).find((e) => e.id === id) || null;
}
export { NIVELURI, ORDINE_NIVELURI };

const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

export const STIL_EXPERIMENTE = `
.xp-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.xp-cart { display: flex; flex-direction: column; align-items: center; gap: 4px; background: #fff; border: 2px solid #e0f2fe; border-radius: 16px; padding: 10px 8px; cursor: pointer; font: inherit; min-height: 44px; text-align: center; }
.xp-cart:hover { border-color: #7dd3fc; }
.xp-cart .em { font-size: 2.4rem; line-height: 1; }
.xp-cart b { font-size: .95rem; }
.xp-cart small { color: #64748b; font-size: .78rem; }
.xp-cart.gata { border-color: #86efac; background: #f0fdf4; }
.xp-fisa { background: #fff; border-radius: 16px; padding: 16px; color: #1e293b; display: grid; gap: 10px; }
.xp-cap { display: flex; gap: 12px; align-items: center; }
.xp-cap .em { font-size: 2.6rem; }
.xp-cap h2 { margin: 0; font-size: 1.35rem; }
.xp-cap small { color: #64748b; display: block; }
.xp-sec { border-radius: 12px; padding: 8px 12px; background: #f8fafc; border: 1px solid #e2e8f0; }
.xp-sec h3 { margin: 0 0 4px; font-size: 1rem; }
.xp-sec ul, .xp-sec ol { margin: 0; padding-left: 20px; }
.xp-sec li { margin: 2px 0; }
.xp-sig { background: #fff7ed; border-color: #fed7aa; }
.xp-cump { background: #fef2f2; border-color: #fecaca; font-weight: 700; }
.xp-dd { background: #fef2f2; border-color: #fca5a5; }
.xp-adult { background: #f5f3ff; border-color: #ddd6fe; font-size: .92rem; }
.xp-nota { font-size: .85rem; color: #64748b; margin: 0; }
.xp-mare .xp-sec, .xp-mare .xp-cap h2 { font-size: 1.3rem; }
@media print {
  body * { visibility: hidden !important; }
  .xp-tipar, .xp-tipar * { visibility: visible !important; }
  .xp-tipar { position: absolute; left: 0; top: 0; width: 100%; }
  .xp-tipar .xp-ascunde { display: none !important; }
  @page { size: A4; margin: 12mm; }
}`;
export function stilExperimente() {
  if (document.getElementById('xp-stil')) return;
  document.head.append(el('style', { id: 'xp-stil' }, STIL_EXPERIMENTE));
}

/** Cartonașul unui experiment în listă. opt: { gata, acasa } (✅ făcut pe ecran, 🏠 făcut acasă). */
export function cartonas(e, onclick, opt = {}) {
  stilExperimente();
  const b = el('button', { type: 'button', class: `xp-cart ${opt.gata ? 'gata' : ''}`, onclick, title: e.titlu },
    el('span', { class: 'em', 'aria-hidden': 'true' }, e.icon), el('b', {}, e.titlu),
    el('small', {}, e.doarDigital ? '🔬 doar pe ecran' : e.cuParinte ? '🔬 pe ecran · 🏠 cu un adult' : '🔬 pe ecran · 🏠 acasă'),
    opt.gata || opt.acasa ? el('small', {}, [opt.gata ? '✅ pe ecran' : '', opt.acasa ? '🏠 făcut acasă' : ''].filter(Boolean).join(' · ')) : null);
  return b;
}

/**
 * Fișa „🏠 Facem împreună acasă”: ce vă trebuie, pașii, siguranța, 3 întrebări pentru copil, ce se întâmplă și de ce.
 * opt: { pentruAdult (programa; educatoare / învățător), mare (proiector) }.
 * Pentru experimentele doar pe ecran (electroliza, circuitul) fișa spune de ce nu se fac acasă.
 */
export function fisaAcasa(e, opt = {}) {
  stilExperimente();
  const cump = deCumparat(e);
  const sec = (cls, titlu, ...c) => el('div', { class: `xp-sec ${cls}` }, el('h3', {}, titlu), ...c);
  if (e.doarDigital) {
    return el('div', { class: `xp-fisa ${opt.mare ? 'xp-mare' : ''}` },
      el('div', { class: 'xp-cap' }, el('span', { class: 'em' }, e.icon), el('div', {}, el('h2', {}, e.titlu), el('small', {}, NIVELURI[e.nivel]?.nume))),
      sec('xp-dd', '⚠️ Doar pe ecran', el('p', {}, e.siguranta), el('p', {}, 'Acest experiment nu are fișă pentru acasă. Îl puteți face împreună pe ecran și vorbi despre el.')),
      sec('', '❓ Întrebați copilul', el('ol', {}, e.intrebariParinte.map((q) => el('li', {}, q)))),
      sec('', '💡 Ce se întâmplă și de ce', el('p', {}, e.rezultat), el('p', {}, e.deCe)),
      opt.pentruAdult ? el('div', { class: 'xp-sec xp-adult' }, `📚 ${e.programa}`) : null);
  }
  return el('div', { class: `xp-fisa ${opt.mare ? 'xp-mare' : ''}` },
    el('div', { class: 'xp-cap' }, el('span', { class: 'em' }, e.icon), el('div', {}, el('h2', {}, e.titlu), el('small', {}, `${NIVELURI[e.nivel]?.nume} · ${e.cuParinte ? 'cu un adult lângă copil' : 'copilul poate lucra singur, cu un adult prin preajmă'}`))),
    cump.length ? el('div', { class: 'xp-sec xp-cump', role: 'note' }, `⚠️ Pentru acesta s-ar putea să nu găsiți tot în casă: aveți nevoie de ${cump.join(', ')}, de cumpărat.`) : null,
    sec('', '🧺 Ce vă trebuie (din casă)', el('ul', {}, [...e.materiale, ...cump].map((m) => el('li', {}, m)))),
    sec('', '👣 Pașii', el('ol', {}, e.pasi.map((p) => el('li', {}, p)))),
    sec('', '🤔 Înainte să începeți, întrebați', el('p', {}, `${e.prezicere.intrebare} (${e.prezicere.variante.join(' · ')})`)),
    sec('xp-sig', '🛡️ Siguranța', el('p', {}, e.siguranta)),
    sec('', '❓ Trei întrebări pentru după', el('ol', {}, e.intrebariParinte.map((q) => el('li', {}, q)))),
    sec('', '💡 Ce se întâmplă și de ce (pentru adult)', el('p', {}, e.rezultat), el('p', {}, e.deCe), el('p', { class: 'xp-nota' }, `Știați că ${e.stiaiCa}`)),
    opt.pentruAdult ? el('div', { class: 'xp-sec xp-adult' }, `📚 ${e.programa}`) : null);
}

/** Tipărește doar fișa (A4). */
export function tipareste(e, opt = {}) {
  const t = el('div', { class: 'xp-tipar' }, fisaAcasa(e, { pentruAdult: true, ...opt }));
  document.body.append(t);
  const gata = () => t.remove();
  window.addEventListener('afterprint', gata, { once: true });
  setTimeout(() => window.print(), 50);
  setTimeout(gata, 60000);
}

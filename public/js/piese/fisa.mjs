// 🔧 Piese de construit: fișele pe niveluri (încărcate doar când trebuie) și fișa arătată / tipărită, pentru piese adevărate.
// Aceeași fișă o vede educatoarea (grădiniță), animatorul (after-school), învățătorul (clasa, pe tablă) și părintele (acasă).
import { NIVELURI, ORDINE_NIVELURI, CULORI, listaPiese, toatePiesele } from './piese.mjs';
import { deseneaza } from './desen.mjs';

const cache = {};
/** Fișele unui nivel (g3 … c4). */
export async function fiseNivel(nivel) {
  if (!NIVELURI[nivel]) return [];
  cache[nivel] ||= import(`./fise/${nivel}.mjs`).then((m) => m.FISE || []).catch(() => []);
  return cache[nivel];
}
export async function fisaDupaId(id) {
  const nivel = String(id || '').split('-')[0];
  return (await fiseNivel(nivel)).find((f) => f.id === id) || null;
}
export { NIVELURI, ORDINE_NIVELURI };

const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};
const svgEl = (svg) => {
  const s = el('span', { class: 'pf-svg' });
  s.innerHTML = svg; // SVG făcut de desen.mjs doar din numere și culori (fără text de la utilizatori)
  return s;
};

function stil() {
  if (document.getElementById('piese-fisa-stil')) return;
  const s = document.createElement('style');
  s.id = 'piese-fisa-stil';
  s.textContent = `
.pf { background: #fff; border-radius: 16px; padding: 16px; color: #1e293b; }
.pf-cap { display: flex; gap: 12px; align-items: center; }
.pf-cap .em { font-size: 2.4rem; }
.pf-cap h2 { margin: 0; }
.pf-cap small { color: #64748b; display: block; }
.pf-adult { background: #f5f3ff; border-radius: 12px; padding: 8px 12px; margin: 10px 0; font-size: .95rem; }
.pf-piese { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 12px; }
.pf-piesa { display: flex; align-items: center; gap: 6px; border: 1px solid #e2e8f0; border-radius: 10px; padding: 3px 8px 3px 4px; font-weight: 700; }
.pf-piesa .pf-svg svg { width: 44px; height: auto; display: block; }
.pf-pasi { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 10px; }
.pf-pas { border: 2px solid #ede9fe; border-radius: 12px; padding: 8px; break-inside: avoid; }
.pf-pas b { color: #7c3aed; }
.pf-pas .pf-svg svg { width: 100%; height: auto; max-height: 190px; }
.pf-final { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
.pf-final > div { background: #f0f9ff; border-radius: 12px; padding: 10px; }
.pf-nota { font-size: .85rem; color: #64748b; margin-top: 10px; }
.pf-mare .pf-pas p { font-size: 1.35rem; }
.pf-mare .pf-cap h2 { font-size: 2rem; }
@media (max-width: 560px) { .pf-final { grid-template-columns: 1fr; } }
@media print {
  body * { visibility: hidden !important; }
  .pf-tipar, .pf-tipar * { visibility: visible !important; }
  .pf-tipar { position: absolute; left: 0; top: 0; width: 100%; padding: 0; }
  .pf-tipar .pf-ascunde { display: none !important; }
  @page { size: A4 landscape; margin: 10mm; }
}`;
  document.head.append(s);
}

/**
 * Fișa pentru piese adevărate: cap, pentru adult (scop, legătura cu programa), lista pieselor, pașii desenați, întrebarea
 * și provocarea. opt: { mare } (pe tablă / proiector), { pentruAdult } (implicit da), { faraRaspuns } (ascunde răspunsul).
 */
export function fisaEl(f, opt = {}) {
  stil();
  const N = NIVELURI[f.nivel];
  const lista = listaPiese(toatePiesele(f));
  const puse = [];
  const pasi = f.pasi.map((p, k) => {
    const d = deseneaza(puse.slice(), p.piese, { titlu: `Pasul ${k + 1}` });
    puse.push(...p.piese);
    return el('div', { class: 'pf-pas' }, el('b', {}, `Pasul ${k + 1}`), svgEl(d.svg), el('p', {}, p.text));
  });
  const q = f.intrebare;
  const leg = f.legatura || {};
  return el('article', { class: `pf${opt.mare ? ' pf-mare' : ''}` },
    el('div', { class: 'pf-cap' }, el('span', { class: 'em', 'aria-hidden': 'true' }, f.emoji),
      el('div', {}, el('h2', {}, f.titlu), el('small', {}, `🔧 Piese de construit · ${N?.nume || ''} · ${toatePiesele(f).length} piese · ${f.pasi.length} pași`))),
    opt.pentruAdult === false ? null : el('div', { class: 'pf-adult' },
      el('div', {}, el('b', {}, '🎯 Ce exersează: '), f.scop),
      el('div', {}, el('b', {}, `📚 ${leg.domeniu ? `Domeniul ${leg.domeniu}` : leg.materie || 'Legătura'}: `), leg.text || ''),
      ['g3'].includes(f.nivel) ? el('div', {}, '⚠️ La 3–4 ani: doar piese mari, care nu încap în gură.') : null),
    el('h3', {}, '🧺 De ce ai nevoie'),
    el('div', { class: 'pf-piese' }, lista.map((x) => {
      const [a, b] = x.marime.split('×').map(Number);
      return el('span', { class: 'pf-piesa' }, svgEl(deseneaza([], [{ x: 0, y: 0, z: 0, l: b, w: a, c: x.c }]).svg), `${x.n} × ${x.marime} ${x.culoare}`);
    })),
    el('div', { class: 'pf-pasi' }, pasi),
    el('div', { class: 'pf-final' },
      q ? el('div', {}, el('b', {}, '🤔 Întrebare: '), q.text, q.variante ? el('div', {}, `Variante: ${q.variante.join(' · ')}`) : null,
        q.variante && !opt.faraRaspuns ? el('div', { class: 'pf-nota' }, `Răspunsul: ${q.variante[q.corect]}`) : null) : null,
      f.provocare ? el('div', {}, el('b', {}, '💡 Provocare: '), f.provocare) : null),
    f.fara_piese ? el('p', { class: 'pf-nota' }, `Fără piese: ${f.fara_piese}`) : null,
    el('p', { class: 'pf-nota' }, 'Merg piese de construit de orice marcă (cu butoni). Culorile sunt o propunere: se poate construi și cu alte culori.'));
}

/** Tipărește doar fișa (A4 culcat). */
export function tipareste(f, opt = {}) {
  const t = el('div', { class: 'pf-tipar' }, fisaEl(f, { ...opt, mare: false }));
  document.body.append(t);
  const gata = () => t.remove();
  window.addEventListener('afterprint', gata, { once: true });
  setTimeout(() => window.print(), 50);
  setTimeout(gata, 60000);
}

/** Cartonașul unei fișe în listă (alegere). */
export function cartonas(f, onclick) {
  stil();
  const fin = deseneaza(toatePiesele(f), []);
  return el('button', { type: 'button', class: 'pf-cartonas', onclick, title: f.titlu },
    svgEl(fin.svg), el('b', {}, `${f.emoji} ${f.titlu}`), el('small', {}, `${toatePiesele(f).length} piese · ${f.pasi.length} pași`));
}
export const STIL_CARTONASE = `.pf-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.pf-cartonas { display: flex; flex-direction: column; align-items: center; gap: 4px; background: #fff; border: 2px solid #ede9fe; border-radius: 14px; padding: 8px; cursor: pointer; font: inherit; min-height: 44px; }
.pf-cartonas:hover { border-color: #a78bfa; }
.pf-cartonas .pf-svg svg { width: 100%; height: 100px; }
.pf-cartonas small { color: #64748b; }
.pf-cartonas.gata { border-color: #86efac; background: #f0fdf4; }`;
export { CULORI };

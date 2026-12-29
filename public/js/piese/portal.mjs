// 🔧 Piese de construit, pentru adulți: educatoarea (grădiniță, 3–6 ani), animatorul (after-school, CP–IV) și învățătorul
// (clasa). Lista fișelor pe niveluri, fișa de tipărit pentru piese adevărate și atelierul 3D mare, pe tablă sau proiector
// (copiii vin pe rând și pun piesele pasului). Nimic nu se salvează: e material de lucru, fără rezultate pe copii.
import { atelier } from './atelier.mjs';
import { fiseNivel, fisaEl, tipareste, cartonas, STIL_CARTONASE, NIVELURI } from './fisa.mjs';

const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

function stil() {
  if (document.getElementById('piese-portal-stil')) return;
  const s = document.createElement('style');
  s.id = 'piese-portal-stil';
  s.textContent = `${STIL_CARTONASE}
.pp { display: flex; flex-direction: column; gap: 12px; }
.pp-niv { display: flex; flex-wrap: wrap; gap: 6px; }
.pp-niv button, .pp-btn { min-height: 44px; border-radius: 999px; border: 2px solid #ddd6fe; background: #fff; padding: 6px 14px; font: inherit; font-weight: 700; cursor: pointer; }
.pp-niv button.activ { background: #7c3aed; color: #fff; border-color: #7c3aed; }
.pp-btn.plin { background: #7c3aed; color: #fff; border-color: #7c3aed; }
.pp-rand { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.pp-nota { color: #475569; font-size: .95rem; margin: 0; }
.pp-tabla:fullscreen { background: #f8fafc; padding: 16px; overflow: auto; }`;
  document.head.append(s);
}

/**
 * Pagina în `loc`. opt: { niveluri: ['g3','g4','g5'] sau ['cp',…], nivel (implicit), cine: 'gradinita' | 'after-school' | 'scoala' }.
 */
export async function pieseAdult(loc, opt = {}) {
  stil();
  const niveluri = (opt.niveluri || ['cp', 'c1', 'c2', 'c3', 'c4']).filter((n) => NIVELURI[n]);
  let nivel = niveluri.includes(opt.nivel) ? opt.nivel : niveluri[0];
  const rad = el('div', { class: 'pp' });
  loc.replaceChildren(rad);
  const despre = {
    gradinita: 'Fișe de construit cu piese adevărate (de orice marcă), pe vârste, legate de domeniile experiențiale. Le tipăriți pentru centrul de construcții sau le arătați pe proiector, pas cu pas: copiii vin pe rând și pun piesele pe ecran.',
    'after-school': 'Fișe de construit pe clase (CP–IV), cu o întrebare de gândire la final (numărat, simetrie, înmulțire, fracții, arii). Bune după teme, la club sau în zilele de vacanță.',
    scoala: 'Fișe de construit legate de programa clasei (matematică, explorarea mediului, arte). Le puteți face cu piese adevărate, în grupe, sau pe tablă, pas cu pas. Nu se notează și nu se salvează nimic despre elevi.',
  }[opt.cine || 'scoala'];

  async function lista() {
    const fise = await fiseNivel(nivel);
    rad.replaceChildren(
      el('p', { class: 'pp-nota' }, despre),
      el('div', { class: 'pp-niv', role: 'group', 'aria-label': 'Nivelul' }, niveluri.map((n) => el('button', { type: 'button', class: n === nivel ? 'activ' : null, 'aria-pressed': String(n === nivel), onclick: () => ((nivel = n), lista()) }, NIVELURI[n].nume))),
      fise.length ? el('div', { class: 'pf-lista' }, fise.map((f) => cartonas(f, () => fisa(f)))) : el('p', {}, 'Fișele pentru acest nivel se pregătesc.'),
      el('p', { class: 'pp-nota' }, nivel === 'g3' ? '⚠️ La 3–4 ani folosiți doar piese mari, care nu încap în gură.' : 'Merg piese de construit de orice marcă, cu butoni. Culorile din fișe sunt o propunere.'));
  }

  function fisa(f) {
    rad.replaceChildren(
      el('div', { class: 'pp-rand' },
        el('button', { type: 'button', class: 'pp-btn', onclick: lista }, '← Toate fișele'),
        el('button', { type: 'button', class: 'pp-btn', onclick: () => tipareste(f) }, '🖨️ Tipărește fișa'),
        el('button', { type: 'button', class: 'pp-btn plin', onclick: () => tabla(f) }, '📽️ Pe tablă, pas cu pas')),
      fisaEl(f));
  }

  function tabla(f) {
    const zona = el('div', { class: 'pp-tabla' });
    const ecranPlin = el('button', { type: 'button', class: 'pp-btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : zona.requestFullscreen?.()).catch?.(() => {}) }, '⛶ Ecran întreg');
    rad.replaceChildren(el('div', { class: 'pp-rand' },
      el('button', { type: 'button', class: 'pp-btn', onclick: () => fisa(f) }, '← Fișa'), ecranPlin,
      el('span', { class: 'pp-nota' }, 'Copiii vin pe rând și pun piesele care se văd șterse. Trageți cu degetul ca să rotiți placa.')), zona);
    atelier(zona, { fisa: f, mare: true });
  }
  lista();
}

/** Pagina din portalul centrului: grădinița (3–6 ani, întâi 4–5 ani) sau after-school-ul (CP–IV). */
export function pieseCentru(loc, afterSchool) {
  return pieseAdult(loc, afterSchool ? { niveluri: ['cp', 'c1', 'c2', 'c3', 'c4'], cine: 'after-school' } : { niveluri: ['g3', 'g4', 'g5'], nivel: 'g4', cine: 'gradinita' });
}

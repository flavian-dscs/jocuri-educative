// 🧪 Experimentele lui Labo, pentru adulți: educatoarea (grădiniță, 3–6 ani, pe proiector), animatorul (after-school,
// CP–IV) și învățătorul (clasa, pe tablă). Lista pe niveluri, laboratorul mare (copiii vin pe rând la ecran și pun ce spune
// Labo; adultul citește bula) și fișa de făcut cu grupa sau de trimis acasă (🖨️). Nimic nu se salvează despre copii.
import { laborator } from './laborator.mjs';
import { experimenteNivel, cartonas, fisaAcasa, tipareste, stilExperimente, NIVELURI } from './fisa.mjs';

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

function stil() {
  stilExperimente();
  if (document.getElementById('xa-stil')) return;
  document.head.append(el('style', { id: 'xa-stil' }, `
.xa { display: flex; flex-direction: column; gap: 12px; }
.xa-niv { display: flex; flex-wrap: wrap; gap: 6px; }
.xa-niv button, .xa-btn { min-height: 44px; border-radius: 999px; border: 2px solid #bae6fd; background: #fff; padding: 6px 14px; font: inherit; font-weight: 700; cursor: pointer; }
.xa-niv button.activ, .xa-btn.plin { background: #0284c7; color: #fff; border-color: #0284c7; }
.xa-rand { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.xa-nota { color: #475569; font-size: .95rem; margin: 0; }
.xa-tabla:fullscreen { background: #f8fafc; padding: 16px; overflow: auto; }`));
}

/**
 * Pagina în `loc`. opt: { niveluri: ['g3','g4','g5'] sau ['cp',…], nivel (implicit), cine: 'gradinita' | 'after-school' | 'scoala' }.
 */
export async function experimenteAdult(loc, opt = {}) {
  stil();
  const niveluri = (opt.niveluri || ['cp', 'c1', 'c2', 'c3', 'c4']).filter((n) => NIVELURI[n]);
  let nivel = niveluri.includes(opt.nivel) ? opt.nivel : niveluri[0];
  const rad = el('div', { class: 'xa' });
  loc.replaceChildren(rad);
  const cine = opt.cine || 'scoala';
  const despre = {
    gradinita: 'Experimente cu lucruri din casă, pe grupe de vârstă, legate de Domeniul Științe (cunoașterea mediului). Pe proiector, Labo spune ce punem: citiți bula cu voce tare, iar copiii vin pe rând și ating desenele. Înainte de rezultat, grupa alege ce crede că se va întâmpla. Apoi îl faceți de-adevăratelea, cu fișa.',
    'after-school': 'Experimente pe clase (CP–IV), cu lucruri din casă: pe ecran cu Labo, apoi de-adevăratelea, cu grupa, după fișă. Copiii prezic înainte de rezultat și discută „de ce”.',
    scoala: 'Experimente legate de programa clasei (Explorarea mediului, Științe ale naturii): pe tablă cu Labo, elevii vin pe rând și pun ce spune el; clasa alege prezicerea înainte de rezultat. Fișa se poate tipări pentru lucrul pe grupe sau pentru acasă. Nu se notează și nu se salvează nimic despre elevi.',
  }[cine];

  async function lista() {
    const exp = await experimenteNivel(nivel);
    rad.replaceChildren(
      el('p', { class: 'xa-nota' }, despre),
      el('div', { class: 'xa-niv', role: 'group', 'aria-label': 'Nivelul' }, niveluri.map((n) => el('button', { type: 'button', class: n === nivel ? 'activ' : null, 'aria-pressed': String(n === nivel), onclick: () => ((nivel = n), lista()) }, NIVELURI[n].nume))),
      exp.length ? el('div', { class: 'xp-lista' }, exp.map((e) => cartonas(e, () => fisa(e)))) : el('p', {}, 'Experimentele pentru acest nivel se pregătesc.'),
      el('p', { class: 'xa-nota' }, /^g/.test(nivel)
        ? '⚠️ La 3–6 ani: pahare de plastic, nimic de gustat, lucrurile mici (boabe, agrafe) doar sub ochii adultului. Electroliza și circuitul electric sunt doar pe ecran, pentru clasele mari.'
        : '⚠️ Electroliza (clasa a III-a) și circuitul electric (clasa a IV-a) sunt doar pe ecran: nu se fac cu baterii și fire, nici la clasă, nici acasă.'));
  }

  function fisa(e) {
    rad.replaceChildren(
      el('div', { class: 'xa-rand' },
        el('button', { type: 'button', class: 'xa-btn', onclick: lista }, '← Toate experimentele'),
        el('button', { type: 'button', class: 'xa-btn plin', onclick: () => tabla(e) }, '📽️ Pe tablă, cu Labo'),
        el('button', { type: 'button', class: 'xa-btn', onclick: () => tipareste(e) }, '🖨️ Tipărește fișa')),
      fisaAcasa(e, { pentruAdult: true }));
  }

  function tabla(e) {
    const zona = el('div', { class: 'xa-tabla' });
    const ecranPlin = el('button', { type: 'button', class: 'xa-btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : zona.requestFullscreen?.())?.catch?.(() => {}) }, '⛶ Ecran întreg');
    rad.replaceChildren(el('div', { class: 'xa-rand' },
      el('button', { type: 'button', class: 'xa-btn', onclick: () => fisa(e) }, '← Fișa'), ecranPlin,
      el('span', { class: 'xa-nota' }, cine === 'gradinita' ? 'Citiți cu voce tare ce spune Labo. Copiii vin pe rând și ating sau trag desenele.' : 'Elevii vin pe rând la tablă și pun ce spune Labo. Prezicerea o alege toată clasa.')), zona);
    laborator(zona, { exp: e, mod: 'tabla', laGata: ({ zona: capat }) => capat.append(el('button', { type: 'button', class: 'xa-btn', onclick: () => fisa(e) }, e.doarDigital ? '📄 Fișa' : '🏠 Fișa pentru acasă')) });
  }
  lista();
}

/** Pagina din portalul centrului: grădinița (3–6 ani, întâi 4–5 ani) sau after-school-ul (CP–IV). */
export function experimenteCentru(loc, afterSchool) {
  return experimenteAdult(loc, afterSchool ? { niveluri: ['cp', 'c1', 'c2', 'c3', 'c4'], cine: 'after-school' } : { niveluri: ['g3', 'g4', 'g5'], nivel: 'g4', cine: 'gradinita' });
}

// 🧪 Experimentele lui Labo pentru cei mici (Acasă 3–6 ani, căsuța 🧪 din /mici): cartonașe mari cu desene, laboratorul
// pe ecran în varianta „mic” (desene mari, prezicerea cu imagini), fără bănuți și fără nimic de citit pentru copil:
// ce spune Labo e scris în bulă pentru părinte (citește adultul) și se aude doar dacă există înregistrarea.
// La final: 🏠 fișa „Facem împreună acasă” pentru părinte (la 3–6 ani, mereu cu un adult) și ✓, care intră în jurnalul zilei.
import { laborator } from './laborator.mjs';
import { experimenteNivel, fisaAcasa, stilExperimente, NIVELURI } from './fisa.mjs';
import { nivelDupaVarsta } from './experimente.mjs';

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
  if (document.getElementById('xm-stil')) return;
  document.head.append(el('style', { id: 'xm-stil' }, `
.xm { display: grid; gap: 14px; width: min(100%, 760px); margin: 0 auto; }
.xm-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 12px; }
.xm-exp { aspect-ratio: 1; border: 0; border-radius: 28px; background: #e0f2fe; font-size: clamp(46px, 13vw, 64px); box-shadow: 0 6px 0 #0000001a; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; }
.xm-exp small { font-size: .78rem; font-weight: 700; color: #334155; max-width: 92%; line-height: 1.15; }
.xm-exp:nth-child(4n+2) { background: #fef3c7; } .xm-exp:nth-child(4n+3) { background: #dcfce7; } .xm-exp:nth-child(4n) { background: #fce7f3; }
.xm-varste { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.xm-varste button { min-height: 44px; border-radius: 999px; border: 2px solid #bae6fd; background: #fff; font: inherit; font-weight: 700; padding: 4px 14px; cursor: pointer; }
.xm-varste button.activ { background: #0ea5e9; color: #fff; border-color: #0ea5e9; }
.xm-rand { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }`));
}

/** o: din aplicația celor mici (varsta, bucurie, facut, urechea, ton, laFinal, maiPoate) */
export async function experimenteMici(loc, o) {
  stil();
  const ton = o.ton || (() => {});
  let nivel = nivelDupaVarsta(o.varsta || 5);
  const parinte = (t) => el('p', { class: 'm-text-parinte' }, t);

  async function lista() {
    const exp = await experimenteNivel(nivel);
    if (!loc.isConnected) return;
    o.urechea?.(() => {});
    loc.replaceChildren(el('div', { class: 'xm' },
      el('div', { class: 'm-kooli' }, el('img', { src: '/img/mascote/labo-192.webp', alt: 'Labo, cercetătorul', width: 110, height: 110 })),
      parinte('Pentru părinte: Labo, cercetătorul, face experimente cu copilul. Citiți-i ce scrie în bula lui Labo; copilul atinge desenele. Experimentele adevărate se fac doar împreună cu dumneavoastră (🏠).'),
      el('div', { class: 'xm-varste', role: 'group', 'aria-label': 'Vârsta' }, ['g3', 'g4', 'g5'].map((n) => el('button', { type: 'button', class: n === nivel ? 'activ' : null, 'aria-pressed': String(n === nivel), onclick: () => ((nivel = n), ton('atinge'), lista()) }, NIVELURI[n].scurt))),
      el('div', { class: 'xm-lista' }, exp.map((e) => el('button', { type: 'button', class: 'xm-exp', 'aria-label': e.titlu, onclick: () => (ton('atinge'), o.maiPoate && !o.maiPoate() ? o.laFinal?.() : experiment(e)) }, e.icon, el('small', {}, e.titlu))))));
  }

  function experiment(e) {
    const zona = el('div');
    loc.replaceChildren(zona);
    laborator(zona, {
      exp: e,
      mod: 'mic',
      ton: (fel) => ton(fel === 'bine' ? 'bine' : fel === 'hmm' ? 'hmm' : 'atinge'),
      laGata: ({ zona: capat }) => {
        o.bucurie?.(true);
        o.facut?.('joaca', e.id, `🧪 ${e.titlu}`); // 🌼 experimentul terminat intră în jurnalul zilei (ca o joacă)
        capat.append(
          el('button', { type: 'button', class: 'm-btn mare verde', 'aria-label': 'Facem împreună acasă', onclick: () => (ton('atinge'), impreuna(e)) }, '🏠'),
          el('button', { type: 'button', class: 'm-btn mare', 'aria-label': 'Alt experiment', onclick: () => (ton('atinge'), lista()) }, '🧪'));
      },
    });
  }

  /** Fișa pentru părinte (doar text pentru adult) și ✓, care intră în jurnalul zilei. */
  function impreuna(e) {
    let gata = false;
    const ok = el('button', { type: 'button', class: 'm-btn mare verde', 'aria-label': 'Am făcut experimentul', onclick: () => {
      if (gata) return;
      gata = true;
      ton('bine');
      o.bucurie?.(true);
      o.facut?.('joaca', `${e.id}-acasa`, `🏠 ${e.titlu}`);
      ok.textContent = '✅';
    } }, '✓');
    loc.replaceChildren(el('div', { class: 'xm' },
      parinte('Pentru părinte: tot ce vă trebuie e prin casă. La 3–6 ani, experimentul se face doar cu dumneavoastră lângă copil.'),
      fisaAcasa(e),
      parinte('Când ați terminat, apăsați ✓ (Am făcut experimentul). Nu se încarcă nicio poză.'),
      el('div', { class: 'xm-rand' }, ok, el('button', { type: 'button', class: 'm-btn mare', 'aria-label': 'Alt experiment', onclick: () => (ton('atinge'), lista()) }, '🧪'))));
  }
  lista();
}

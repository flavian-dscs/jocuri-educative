// 🔧 Piese de construit, acasă (6–10 ani): după plan (atelierul 3D, bănuți la prima fișă terminată, cu răspunsul bun),
// liber (construcția lui, salvată) și cu piese adevărate (fișa de arătat sau tipărit, pentru construit cu familia).
// Primește din familie.js: pagina, card, h, api, acasa, cronometruJoc, gataPeAzi, confetti, ton.
import { atelier } from './atelier.mjs';
import { fiseNivel, fisaEl, tipareste, cartonas, STIL_CARTONASE, NIVELURI } from './fisa.mjs';

function stil() {
  if (document.getElementById('piese-acasa-stil')) return;
  const s = document.createElement('style');
  s.id = 'piese-acasa-stil';
  s.textContent = `${STIL_CARTONASE}
.pac-file { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin: 6px 0 10px; }
.pac-file button { min-height: 44px; }
.pac-niv { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; margin-bottom: 8px; }`;
  document.head.append(s);
}

export async function pieseEcran(c, ctx, fel = 'plan') {
  const { pagina, card, h, api, acasa, cronometruJoc, gataPeAzi } = ctx;
  stil();
  pagina(card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let d;
  try {
    d = await api(`/copii/${c.id}/piese`);
  } catch (e) {
    return pagina(card(h('div', { class: 'f-eroare' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => acasa(c) }, '🗺️ Acasă'))));
  }
  if (d.ramas === 0) return gataPeAzi(c);
  const ceas = cronometruJoc(c, d.ramas, () => gataPeAzi(c));
  const iesi = () => (ceas?.opreste?.(), acasa(c));
  const bara = (sub, inapoi = iesi) => h('div', { class: 'f-bara' }, h('button', { class: 'btn-mic', title: 'Înapoi', onclick: inapoi }, '←'),
    h('div', { class: 'nume' }, '🔧 Piese de construit', h('small', {}, sub)), h('div', { class: 'dreapta' }, ceas?.pill || null));
  const file = () => h('div', { class: 'pac-file', role: 'tablist' },
    [['plan', '📐 După plan'], ['liber', '🧱 Construiesc liber'], ['adevarate', '🧺 Cu piese adevărate']].map(([id, t]) =>
      h('button', { class: `f-btn ${id === fel ? '' : 'alb'}`, role: 'tab', 'aria-selected': String(id === fel), onclick: () => ((fel = id), deseneaza()) }, t)));
  let nivel = d.nivel;
  const alegeNivel = () => (d.niveluri.length > 1 ? h('div', { class: 'pac-niv' }, d.niveluri.map((n) =>
    h('button', { class: `f-btn ${n === nivel ? '' : 'alb'}`, onclick: () => ((nivel = n), deseneaza()) }, NIVELURI[n].scurt))) : null);

  async function deseneaza() {
    if (fel === 'liber') return liber();
    const lista = await fiseNivel(nivel);
    const gata = new Set(d.gata);
    const intro = fel === 'plan'
      ? h('p', { class: 'f-mic f-centru' }, `Construiești pe ecran, pas cu pas. La prima construcție terminată, cu răspunsul bun: +${d.bani_fisa} 💰 (de ${d.fise_platite} ori pe zi).`)
      : h('p', { class: 'f-mic f-centru' }, 'Ai piese de construit acasă? Alege o fișă și construiți împreună, după desen. Merge orice fel de piese cu butoni.');
    pagina(bara(fel === 'plan' ? 'Alege ce construiești' : 'Fișe pentru piesele tale'), card(file(), alegeNivel(), intro,
      lista.length ? h('div', { class: 'pf-lista' }, lista.map((f) => {
        const b = cartonas(f, () => (fel === 'plan' ? construieste(f) : arata(f)));
        if (gata.has(f.id)) b.classList.add('gata');
        if (gata.has(f.id)) b.append(h('small', {}, '✅ construit'));
        return b;
      })) : h('p', { class: 'f-centru' }, 'Fișele se pregătesc. Revino curând!')));
  }

  function construieste(f) {
    const loc = h('div');
    pagina(bara(f.titlu, deseneaza), card(loc));
    atelier(loc, {
      fisa: f,
      ton: ctx.ton,
      laGata: async (r) => {
        if (!r.corect) return;
        try {
          const x = await api(`/copii/${c.id}/piese/gata`, { fisa: f.id, raspuns: f.intrebare.corect });
          if (!d.gata.includes(f.id)) d.gata.push(f.id);
          if (x.bani) {
            ctx.confetti?.();
            loc.append(h('p', { class: 'f-ok f-centru' }, `+${x.bani} 💰 Bravo!`));
          }
        } catch (e) {
          loc.append(h('p', { class: 'f-eroare' }, e.message));
        }
        loc.append(h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: deseneaza }, '🔧 Altă construcție'), h('button', { class: 'f-btn alb', onclick: iesi }, '🗺️ Acasă')));
      },
    });
  }

  function arata(f) {
    pagina(bara(f.titlu, deseneaza), card(fisaEl(f, { faraRaspuns: true }),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => tipareste(f) }, '🖨️ Tipărește fișa'), h('button', { class: 'f-btn', onclick: () => construieste(f) }, '📐 Construiește și pe ecran'))));
  }

  function liber() {
    const loc = h('div');
    let t = 0;
    pagina(bara('Construiește ce vrei tu'), card(file(), loc, h('p', { class: 'f-mic f-centru' }, 'Construcția ta se salvează singură. Nu primești bănuți aici: e doar pentru tine.')));
    atelier(loc, {
      nivel: d.nivel,
      salvat: d.liber,
      ton: ctx.ton,
      laSalvare: (piese) => {
        d.liber = piese;
        clearTimeout(t);
        t = setTimeout(() => api(`/copii/${c.id}/piese/liber`, { nivel: d.nivel, piese }, 'PUT').catch(() => {}), 1200);
      },
    });
  }
  deseneaza();
}

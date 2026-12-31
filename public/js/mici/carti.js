// 📖 Poveștile celor mici: cărțile de ascultat ale clasei pregătitoare (3–4 pagini, propoziții foarte scurte),
// citite de Geo, povestitorul (până are înregistrarea unei propoziții, o spune Kooli). Pagina se dă singură după ce a terminat de citit; ◀ ▶ mari pentru
// cine vrea să se întoarcă. Faza 0: fără întrebări la final (vocea lor vine cu creditele noi).
import { h } from '../ui.js';
import CARTI from '../carti/c0-ascultare.js';
import { spune, povesteste, opreste } from './voce.js';

const ANIM = ['m-a-pluteste', 'm-a-leagana', 'm-a-sare'];
// 🎨 ilustrațiile de carte (desenate din cod), aceleași ca la poveștile celor mari; până se încarcă, scena cu emoji
let ilustratii = null;
const incarcare = import('../ilustratii/index.mjs').then((m) => (ilustratii = m)).catch(() => null);

/** Raftul cu cărți; cu o.una, deschide direct o carte (pe drumul zilei) și cheamă o.laFinal la sfârșit. */
export function cartiEcran(loc, o) {
  const raft = () => {
    opreste();
    loc.replaceChildren(h('div', { class: 'm-raft' }, ...CARTI.map((c) =>
      h('button', { class: 'm-coperta', type: 'button', 'aria-label': c.t, onclick: () => citeste(c, raft) }, h('span', { class: 'm-emo' }, c.i)))));
  };
  if (o.una) {
    const vazute = JSON.parse(localStorage.getItem(`mici:carti:${o.copil}`) || '[]');
    const c = CARTI.find((x) => !vazute.includes(x.id)) || CARTI[Math.floor(Math.random() * CARTI.length)];
    return citeste(c, o.laFinal);
  }
  raft();

  function citeste(carte, laSfarsit) {
    try {
      const k = `mici:carti:${o.copil}`;
      const v = JSON.parse(localStorage.getItem(k) || '[]').filter((x) => x !== carte.id);
      localStorage.setItem(k, JSON.stringify([...v, carte.id].slice(-12)));
    } catch { /* nimic */ }
    let p = 0;
    let gen = 0;
    let desene = null;
    const scena = h('div', { class: 'm-scena' });
    const deseneazaScena = () => {
      const [sc] = carte.p[p];
      try {
        if (ilustratii) {
          desene ??= ilustratii.ilustratiiCarte({ id: carte.id, icon: carte.i, pagini: carte.p.map(([s, t]) => ({ scena: s, text: t })) }, { timp: 'zi' });
          scena.classList.add('ilustrata');
          return scena.replaceChildren(h('div', { class: 'm-ilustratie', html: desene(p) }));
        }
      } catch (e) { console.warn('ilustrație', e); }
      scena.classList.remove('ilustrata');
      scena.replaceChildren(...sc.split(/\s+/).filter(Boolean).map((e, k) => h('span', { class: `m-emo ${ANIM[k % ANIM.length]}`, style: { animationDelay: `${k * 0.3}s` } }, e)));
    };
    if (!ilustratii) incarcare.then(() => loc.isConnected && p < carte.p.length && deseneazaScena());
    const text = h('p', { class: 'm-text-pagina' });
    const inapoi = h('button', { class: 'm-btn sageata', type: 'button', 'aria-label': 'Pagina dinainte', onclick: () => arata(p - 1) }, '◀');
    const inainte = h('button', { class: 'm-btn sageata', type: 'button', 'aria-label': 'Pagina următoare', onclick: () => arata(p + 1) }, '▶');
    const puncte = h('div', { class: 'm-pasi' });
    loc.replaceChildren(h('div', { class: 'm-carte' }, puncte, scena, text, h('div', { class: 'm-rand' }, inapoi, inainte)));
    o.urechea(() => arata(p));
    async function arata(n) {
      if (n >= carte.p.length) return sfarsit();
      p = Math.max(0, n);
      const id = ++gen;
      const [, tx] = carte.p[p];
      deseneazaScena();
      text.textContent = tx; // pentru părinte: copilul ascultă
      puncte.replaceChildren(...carte.p.map((_, k) => h('span', { class: k < p ? 'facut' : k === p ? 'acum' : '' })));
      inapoi.disabled = p === 0;
      const terminat = await povesteste(tx);
      if (terminat && id === gen && loc.isConnected) setTimeout(() => id === gen && loc.isConnected && arata(p + 1), 1400);
    }
    function sfarsit() {
      gen++;
      opreste();
      o.facut?.('poveste', carte.id, carte.t); // 🌼 povestea ascultată până la capăt
      loc.replaceChildren(h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, carte.i, '🌟'),
        h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Mai departe', onclick: () => laSfarsit() }, o.una ? '➡️' : '📚')));
      spune('Bravo!');
    }
    arata(0);
  }
}

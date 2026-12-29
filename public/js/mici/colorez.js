// 🎨 Colorăm: planșele simple din Atelier (cel mult 8 zone), pictate cu degetul, cu acuarele.
// „Pensula cuminte” e mereu pornită (culoarea nu iese din contur), 8 culori mari care își spun numele.
// Fără bănuți: pictura se păstrează în galeria copilului, pe care o vede și părintele.
import { h } from '../ui.js';
import { CULORI, SPUNE } from './date.mjs';
import { spune, ton, opreste } from './voce.js';

const DOSAR = '/games/shared/planse/';
const CATEGORII = [['animale', '🐶'], ['fructe-legume', '🍎'], ['natura', '🌳'], ['apa', '🐠'], ['pasari-insecte', '🦋'], ['vehicule', '🚗']];
let acuarela = null;
const incarcaAcuarela = () => (acuarela ||= new Promise((ok, nu) => {
  if (window.Acuarela) return ok(window.Acuarela);
  const s = document.createElement('script');
  s.src = '/games/shared/acuarela.js';
  s.onload = () => ok(window.Acuarela);
  s.onerror = () => ((acuarela = null), nu(new Error('acuarela')));
  document.head.append(s);
}));
const planse = {};
const plansele = (cat) => (planse[cat] ||= fetch(DOSAR + cat + '.json').then((r) => (r.ok ? r.json() : [])).catch(() => ((delete planse[cat]), [])));

export async function colorezEcran(loc, o) {
  loc.replaceChildren(h('div', { class: 'm-incarca' }, '🎨'));
  let A;
  let index;
  try {
    [A, index] = await Promise.all([incarcaAcuarela(), fetch(DOSAR + 'index.json').then((r) => r.json())]);
  } catch {
    return loc.replaceChildren(h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, '📡'), h('button', { class: 'm-btn mare', type: 'button', onclick: () => colorezEcran(loc, o) }, '🔄')));
  }
  const simple = new Map(index.categorii.map((c) => [c.id, new Set(c.planse.filter((p) => p.zone <= 8).map((p) => p.id))]));
  let cat = 'animale';

  async function alege() {
    opreste();
    const lista = (await plansele(cat)).filter((d) => simple.get(cat)?.has(d.id)).slice(0, 18);
    if (!loc.isConnected) return;
    loc.replaceChildren(
      h('div', { class: 'm-file' }, ...CATEGORII.map(([id, ic]) => h('button', { class: `m-fila ${id === cat ? 'aleasa' : ''}`, type: 'button', onclick: () => ((cat = id), alege()) }, ic))),
      h('div', { class: 'm-grila planse' }, ...lista.map((d) => {
        const b = h('button', { class: 'm-plansa', type: 'button', 'aria-label': d.nume });
        b.append(A.miniatura(d, { marime: 150 }));
        b.onclick = () => picteaza(d);
        return b;
      })),
    );
  }

  function picteaza(desen) {
    opreste();
    const N = Math.min(900, Math.max(560, Math.round(Math.min(innerWidth, innerHeight - 200) * (devicePixelRatio || 1))));
    const P = new A.Plansa(desen, { marime: N, interactiv: true, peContur: true, raza: 22 });
    P.culoare = CULORI[0].c;
    const start = Date.now();
    const paleta = h('div', { class: 'm-paleta' });
    const deseneaza = () => paleta.replaceChildren(...CULORI.map((k) => h('button', {
      class: `m-culoare ${P.culoare === k.c ? 'aleasa' : ''}`, type: 'button', 'aria-label': k.nume, style: { '--c': k.c },
      onclick: () => ((P.culoare = k.c), (P.unealta = 'pensula'), ton('atinge'), spune(k.nume), deseneaza()),
    })));
    deseneaza();
    const gata = async () => {
      opreste();
      if (P.aPictat()) {
        const imagine = P.exporta('image/jpeg', 0.86, 800);
        o.api(`/copii/${o.copil}/desene`, { imagine, desen: desen.id, titlu: desen.nume, mod: 'cuminte', sec: Math.round((Date.now() - start) / 1000) }).catch(() => {});
        o.facut?.('pictura', desen.id, desen.nume); // 🌼 pictura salvată
      }
      P.elibereaza();
      loc.replaceChildren(h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, '🖼️'),
        h('div', { class: 'm-rand' },
          o.maiPoate() ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încă un desen', onclick: alege }, '🎨') : null,
          h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Acasă', onclick: () => o.laFinal() }, '🏠'))));
      o.bucurie?.(true);
      spune(SPUNE.ceFrumos);
    };
    o.laTimpGata?.(() => (P.aPictat() ? gata() : (P.elibereaza(), o.laFinal()))); // timpul s-a terminat: păstrăm ce a pictat
    loc.replaceChildren(h('div', { class: 'm-sevalet' }, P.el), paleta,
      h('div', { class: 'm-rand' },
        h('button', { class: 'm-btn', type: 'button', 'aria-label': 'Înapoi un pas', onclick: () => P.inapoi() }, '↩️'),
        h('button', { class: 'm-btn verde', type: 'button', 'aria-label': 'Gata', onclick: gata }, '✔️')));
  }
  if (o.desen) picteaza(o.desen); // o planșă dată (de exemplu cea a pachetului de sezon: sezon/mici.js)
  else alege();
}

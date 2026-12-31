// 🤔 Ghicitori pe tabla clasei (școala, /clasa/:id/ghicitori): învățătorul alege nivelul (implicit al clasei), pe tablă
// apare o ghicitoare mare, elevii răspund cu voce tare, iar „👀 Arată răspunsul” arată răspunsul și desenul lui.
// Aceleași 444 de ghicitori ca acasă (public/js/ghicitori/). Nu se salvează nimic despre elevi și nu e niciun buton
// de asistent: doar locul din listă, pe acest calculator, ca ora următoare să continue de unde a rămas.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

const CHEIE = (clasa, nivel) => `gh-tabla:${clasa}:${nivel}`;
const citeste = (k, implicit) => {
  try {
    return localStorage.getItem(k) ?? implicit;
  } catch {
    return implicit;
  }
};
const scrie = (k, v) => {
  try {
    localStorage.setItem(k, String(v));
  } catch { /* nimic */ }
};

export async function ghicitoriPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const [R, U] = await Promise.all([import('../ghicitori/reguli.mjs'), import('../ghicitori/ui.mjs')]);
  await U.desene();
  U.stil();
  const g0 = Math.max(0, Math.min(4, Number(c.grade) || 0));
  let nivel = R.NIVELURI[citeste(`gh-tabla:${c.id}:nivel`, '')] ? citeste(`gh-tabla:${c.id}:nivel`, '') : R.nivelDupaClasa(g0);
  let lista = [];
  let i = 0;
  let amestecat = citeste(`gh-tabla:${c.id}:amestec`, '0') === '1';

  const ecran = h('div', { class: 'gh-ecran', 'aria-live': 'polite' });
  const nivele = h('div', { class: 'gh-nivele', role: 'group', 'aria-label': 'Nivelul' });
  const rad = h('div', { class: 'gh gh-tabla' }, nivele, ecran);

  async function incarcaNivel() {
    const toate = await R.incarca(nivel);
    lista = amestecat ? R.ordine(toate, `clasa-${c.id}`) : toate;
    i = Math.max(0, Math.min(lista.length - 1, Number(citeste(CHEIE(c.id, nivel), 0)) || 0));
    deseneazaNivele();
    arata();
  }
  function deseneazaNivele() {
    nivele.replaceChildren(...R.ORDINE.map((n) => h('button', {
      type: 'button', class: n === nivel ? 'activ' : null, 'aria-pressed': String(n === nivel),
      onclick: () => ((nivel = n), scrie(`gh-tabla:${c.id}:nivel`, n), incarcaNivel()),
    }, R.NIVELURI[n].nume)));
  }
  const mergi = (k) => {
    i = (k + lista.length) % lista.length;
    scrie(CHEIE(c.id, nivel), i);
    arata();
  };

  function arata() {
    const g = lista[i];
    const raspuns = h('div', { class: 'gh-raspuns', hidden: true }, U.poza(g.desen, { eticheta: g.raspuns }), h('b', {}, g.raspuns));
    const indiciu = h('p', { class: 'gh-indiciu', hidden: true }, `💡 ${g.indiciu}`);
    const btnRaspuns = h('button', { class: 'btn btn-primary', onclick: () => { raspuns.hidden = false; btnRaspuns.disabled = true; U.potriveste(raspuns); } }, '👀 Arată răspunsul');
    // la nivelurile de 3–5 ani, desenele dintre care aleg copiii (răspund arătând sau spunând)
    const optiuni = g.optiuni ? h('div', { class: 'gh-abt mare', 'aria-label': 'Desenele dintre care aleg copiii' }, ...[...g.optiuni].sort().map((e) => U.poza(e))) : null;
    ecran.replaceChildren(...[
      h('div', { class: 'gh-nr' }, `${R.NIVELURI[nivel].nume} · ghicitoarea ${i + 1} din ${lista.length}${g.populara ? ' · ghicitoare populară' : ''}`),
      h('p', { class: 'gh-ghicitoare' }, g.text),
      optiuni, indiciu, raspuns,
      h('div', { class: 'gh-butoane' },
        h('button', { class: 'btn', onclick: () => mergi(i - 1), 'aria-label': 'Ghicitoarea dinainte' }, '⬅️'),
        h('button', { class: 'btn', onclick: () => (indiciu.hidden = false) }, '💡 Indiciu'),
        btnRaspuns,
        h('button', { class: 'btn btn-primary', onclick: () => mergi(i + 1) }, '➡️ Următoarea'),
        h('button', { class: 'btn', title: 'Ordinea ghicitorilor', onclick: () => ((amestecat = !amestecat), scrie(`gh-tabla:${c.id}:amestec`, amestecat ? 1 : 0), scrie(CHEIE(c.id, nivel), 0), incarcaNivel()) }, amestecat ? '🔢 În ordine' : '🔀 Amestecă'),
        h('button', { class: 'btn', title: 'Pe tot ecranul', onclick: () => (document.fullscreenElement ? document.exitFullscreen?.() : rad.requestFullscreen?.())?.catch?.(() => {}) }, '⛶ Ecran mare')),
    ].filter(Boolean));
    U.potriveste(ecran);
  }

  await incarcaNivel();
  return h('div', {},
    pageHead('🤔 Ghicitori', { sub: 'O ghicitoare mare pe tablă: elevii răspund cu voce tare, apoi arătați răspunsul și desenul lui. De la 3 ani la clasa a IV-a.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Ghicitori' }] }),
    h('section', { class: 'card' }, rad));
}

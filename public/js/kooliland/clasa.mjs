// 🏝️ Kooliland la clasă (tabla, școala): clasa rezolvă împreună o insulă, iar învățătorul atinge căsuțele spuse de
// elevi. Căsuțe mari, „⛶ Ecran întreg”, aceleași lecții și același „💡 Ajutor cu Kooli” ca acasă (plus „✔ Fă pasul”,
// ca învățătorul să arate pasul pe tablă). La școală nu se dau bănuți și nu se salvează nimic despre elevi; pe acest
// dispozitiv se ține minte doar la ce tablă a rămas clasa.
import * as K from './reguli.mjs';
import { VORBE } from './texte.mjs';
import { el, incarcaCss, table, partida, rc } from './tabla.mjs';
import { lectii } from './lectii.mjs';

const POZA = '/img/mascote/kooli-192.webp';
let kooli = null;
async function zi(t) {
  if (!t) return;
  try {
    kooli ||= await import('../kooli.js');
    await kooli.spuneText(t, { voce: 'M' });
  } catch { /* fără înregistrare: textul rămâne în bulă */ }
}
const citeste = (k, implicit) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? 'null') ?? implicit;
  } catch {
    return implicit;
  }
};
const scrie = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch { /* fără stocare */ }
};

/** Pagina la tablă. o: { clasaId, grad (0 = clasa pregătitoare) }. */
export async function koolilandTabla(loc, { clasaId, grad }) {
  incarcaCss();
  const niveluri = K.niveluriCopil(grad);
  const propriu = niveluri[niveluri.length - 1];
  const pref = `kl-clasa-${clasaId}`;
  let nivel = citeste(`${pref}-nivel`, propriu);
  if (!niveluri.includes(nivel)) nivel = propriu;
  let greutate = citeste(`${pref}-greutate`, 'usor');
  if (!K.ORDINE_GREUTATI.includes(greutate)) greutate = 'usor';

  const cutie = el('div', { class: 'kl-clasa' });
  const bula = el('div', { class: 'kl-bula-clasa', 'aria-live': 'polite' });
  const spune = (t, vorbit = t) => {
    bula.textContent = t;
    zi(vorbit);
  };
  const ecran = el('button', { type: 'button', class: 'kl-btn', onclick: () => comutaEcran() }, '⛶ Ecran întreg');
  const btnLectii = el('button', { type: 'button', class: 'kl-btn', onclick: () => arataLectii() }, '📜 Cum se joacă?');
  const btnInsule = el('button', { type: 'button', class: 'kl-btn', hidden: true, onclick: () => alegere() }, '← Insulele');
  const titlu = el('b', {}, '🏝️ Kooliland');
  const zona = el('div', { class: 'kl' });
  cutie.append(el('div', { class: 'kl-sus' }, btnInsule, titlu, el('span', {}, btnLectii, ' ', ecran)), el('div', { class: 'kl-bula-loc' }, el('img', { src: POZA, alt: 'Kooli', width: 64, height: 64 }), bula), zona);
  loc.replaceChildren(cutie);

  function comutaEcran() {
    const da = !cutie.classList.contains('ecran');
    cutie.classList.toggle('ecran', da);
    ecran.textContent = da ? '✕ Ieși din ecranul întreg' : '⛶ Ecran întreg';
    try {
      if (da) document.documentElement.requestFullscreen?.()?.catch?.(() => {});
      else if (document.fullscreenElement) document.exitFullscreen?.();
    } catch { /* nimic */ }
  }
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && cutie.classList.contains('ecran')) comutaEcran();
  });

  function arataLectii() {
    btnInsule.hidden = false;
    titlu.textContent = '📜 Kooliland: cum se joacă?';
    zona.replaceChildren(lectii({ kooli: POZA, spune, faPasul: true, laGata: () => alegere(VORBE.lectiiGata), apoiJoaca: '✅ Am înțeles' }));
  }

  async function alegere(mesaj = null) {
    btnInsule.hidden = true;
    titlu.textContent = '🏝️ Kooliland: alegeți insula';
    spune(mesaj || 'Pe ce insulă mergem azi? Alegeți insula și cât de grea să fie. Învățătorul atinge căsuțele spuse de elevi.', mesaj || VORBE.meniu);
    const d = await table(nivel).catch(() => null);
    const cate = (g) => (d ? d.table.filter((t) => t.g === g).length : 0);
    const facut = (g) => citeste(`${pref}-${nivel}-${g}`, 0);
    rc(zona,
      niveluri.length > 1 ? el('div', { class: 'kl-niveluri', role: 'group', 'aria-label': 'Insula' }, ...niveluri.map((id) => {
        const N = K.NIVELURI[id];
        const et = K.eticheta(id, propriu, 'clasa voastră');
        return el('button', { type: 'button', class: id === propriu ? 'propriu' : null, 'aria-pressed': String(id === nivel), onclick: () => {
          nivel = id;
          scrie(`${pref}-nivel`, id);
          alegere();
        } }, el('b', {}, `${N.icon} ${N.marime}`), el('small', {}, N.nume), et ? el('small', { class: 'et' }, et) : null);
      })) : null,
      el('p', { class: 'sj-mic' }, `Insulele pentru ${K.NIVELURI[nivel].pentru}${K.eticheta(nivel, propriu, 'clasa voastră') ? ` · ${K.eticheta(nivel, propriu, 'clasa voastră')}` : ''}`),
      el('div', { class: 'kl-greutati' }, ...K.ORDINE_GREUTATI.map((g) => {
        const G = K.GREUTATI[g];
        return el('button', { class: `kl-greutate ${g}`, type: 'button', onclick: () => {
          greutate = g;
          scrie(`${pref}-greutate`, g);
          joaca(facut(g) % Math.max(1, cate(g)));
        } }, el('span', { class: 'ic' }, G.icon), el('span', {}, el('b', {}, `${K.NIVELURI[nivel].marime} ${G.nume}`), el('small', {}, `Tabla ${(facut(g) % Math.max(1, cate(g))) + 1} din ${cate(g)} · ${G.spune}`)));
      })),
      el('label', { class: 'kl-comut' }, el('input', { type: 'checkbox', checked: citeste(`${pref}-autox`, false) || null, onchange: (e) => scrie(`${pref}-autox`, e.target.checked) }), '✕ automat în jurul lui Kooli'),
      el('p', { class: 'sj-mic' }, 'La tablă nu se dau bănuți și nu se salvează nimic despre elevi. Prima dată, apăsați „📜 Cum se joacă?”: câte o lecție scurtă pentru fiecare regulă.'),
    );
  }

  async function joaca(idx) {
    const d = await table(nivel).catch((e) => (spune(e.message), null));
    if (!d) return;
    const v = d.table.filter((t) => t.g === greutate);
    const k = ((idx % v.length) + v.length) % v.length;
    btnInsule.hidden = false;
    const N = K.NIVELURI[nivel];
    titlu.textContent = `🏝️ ${N.marime} · ${K.GREUTATI[greutate].nume} · tabla ${k + 1} din ${v.length}`;
    const joc = partida({
      t: v[k], op: { nivel, greutate }, kooli: POZA, spune, faPasul: true, mare: true,
      autoX: () => !!citeste(`${pref}-autox`, false),
      setAutoX: (da) => scrie(`${pref}-autox`, da),
      laGata: () => {
        scrie(`${pref}-${nivel}-${greutate}`, k + 1);
        spune(`🎉 ${VORBE.rezolvat}`, VORBE.rezolvat);
        zona.append(el('div', { class: 'kl-alege-tabla' },
          el('button', { type: 'button', class: 'kl-btn verde', onclick: () => joaca(k + 1) }, '➡️ Următoarea insulă'),
          el('button', { type: 'button', class: 'kl-btn', onclick: () => alegere() }, '🏝️ Alte insule')));
      },
    });
    rc(zona,
      el('div', { class: 'kl-alege-tabla' },
        el('button', { type: 'button', class: 'kl-btn', onclick: () => joaca(k - 1), 'aria-label': 'Tabla de dinainte' }, '◀'),
        el('span', {}, `Tabla ${k + 1} din ${v.length}`),
        el('button', { type: 'button', class: 'kl-btn', onclick: () => joaca(k + 1), 'aria-label': 'Tabla următoare' }, '▶')),
      joc.nod);
    spune('Hai să găsim locurile lui Kooli! Spuneți unde stă Kooli sau unde punem ✕, iar învățătorul atinge căsuța.', VORBE.start);
  }

  await alegere();
}

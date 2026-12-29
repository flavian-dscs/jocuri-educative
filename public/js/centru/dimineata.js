// ☀️ Dimineața grupei: întâlnirea de dimineață pe videoproiector, tabla interactivă sau televizorul din sală, în 3–5 minute
// (analiza pieței, grădinițe #5 și jocuri 3–6 ani #11). Ce zi e azi, anotimpul, vremea aleasă de copii prin atingere
// (fără internet), „Câți suntem azi?” (numărul copiilor prezenți din 📋 Prezența, arătat ca fețe zâmbitoare de numărat
// împreună: fără nume, fără fotografii), emoția grupei (copiii arată o față, educatoarea atinge; nu se salvează nimic pe
// copil) și ideea zilei, cu „🖥️ Arată copiilor” și „🎲 Jocul grupei”. Textele de pe ecran vorbesc copiilor („voi”).
import { h } from '../ui.js';
import { api } from './api.js';

export const ZILE = ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'];
export const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const ANOTIMPURI = [
  { nume: 'iarnă', emoji: '⛄', luni: [11, 0, 1], intrebare: 'Ce vedeți afară, iarna? Zăpadă? Copaci fără frunze?' },
  { nume: 'primăvară', emoji: '🌷', luni: [2, 3, 4], intrebare: 'Ce vedeți afară, primăvara? Flori? Muguri? Păsări care se întorc?' },
  { nume: 'vară', emoji: '🌻', luni: [5, 6, 7], intrebare: 'Ce vedeți afară, vara? Soare mult? Fructe?' },
  { nume: 'toamnă', emoji: '🍂', luni: [8, 9, 10], intrebare: 'Ce vedeți afară, toamna? Frunze colorate? Struguri?' },
];
export const VREMEA = [
  { id: 'soare', emoji: '☀️', nume: 'E soare' },
  { id: 'nori', emoji: '⛅', nume: 'E înnorat' },
  { id: 'ploaie', emoji: '🌧️', nume: 'Plouă' },
  { id: 'ninsoare', emoji: '❄️', nume: 'Ninge' },
  { id: 'vant', emoji: '💨', nume: 'Bate vântul' },
];
export const EMOTII = [
  { id: 'bucuros', emoji: '😀', nume: 'Bucuros' },
  { id: 'linistit', emoji: '😌', nume: 'Liniștit' },
  { id: 'obosit', emoji: '😴', nume: 'Obosit' },
  { id: 'trist', emoji: '😢', nume: 'Trist' },
  { id: 'suparat', emoji: '😠', nume: 'Supărat' },
];
const MAX_COPII = 40;

/** Calendarul zilei (zi = AAAA-LL-ZZ): ziua săptămânii, ieri și mâine, data, luna, anotimpul. */
export function calendar(zi) {
  const d = new Date(`${zi}T12:00:00Z`);
  const z = d.getUTCDay();
  const luna = d.getUTCMonth();
  const a = ANOTIMPURI.find((x) => x.luni.includes(luna));
  return {
    zi_sapt: ZILE[z], ieri: ZILE[(z + 6) % 7], maine: ZILE[(z + 1) % 7],
    data: `${d.getUTCDate()} ${LUNI[luna]} ${d.getUTCFullYear()}`, luna: LUNI[luna],
    anotimp: a.nume, emoji_anotimp: a.emoji, intrebare_anotimp: a.intrebare,
    zi_scoala: z >= 1 && z <= 5 ? z : 1, // pentru ideea zilei: luni–vineri; în weekend, ziua de luni
  };
}
const mare = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** „Azi: ☀️ e soare și 💨 bate vântul.” */
export function textVreme(alese) {
  const v = VREMEA.filter((x) => alese.includes(x.id)).map((x) => `${x.emoji} ${x.nume.charAt(0).toLowerCase()}${x.nume.slice(1)}`);
  if (!v.length) return '';
  return `Azi: ${v.length === 1 ? v[0] : `${v.slice(0, -1).join(', ')} și ${v[v.length - 1]}`}.`;
}

let continut = null;
async function ideea(saptamana, zi) {
  if (!saptamana) return null;
  if (!continut) continut = await (await import('/js/mici/continut/ideea-zilei-toate.mjs')).saptamani();
  const s = continut.find((x) => x.id === saptamana);
  if (!s) return null;
  return { s, z: s.zile[Math.min(zi, s.zile.length) - 1] };
}

/** Din „Azi la grupă”: ia din 📋 Prezența doar câți copii sunt prezenți azi (numărul, fără nume), apoi deschide ecranul. */
export async function pentruGrupa(url, zi, saptamana, nivel, arata, joc) {
  // prezența (doar numărul copiilor prezenți) și planul grupei (doar ce zile de sărbătoare au rămas în an: nimic despre copii)
  const [p, pl] = await Promise.all([`${url}/prezenta?zi=${zi}`, `${url}/plan`].map((u) => api.get(u).catch(() => null)));
  const c = p?.copii || [];
  const prezenti = c.some((x) => x.prezent !== null) ? c.filter((x) => x.prezent).length : null;
  const sarbatori = pl?.sarbatori ? pl.sarbatori.filter((x) => x.dupa > 0).map((x) => x.id) : null; // 🌟 cele rămase în anul grupei
  return dimineataGrupei({ zi, prezenti, total: c.length, saptamana, nivel, arata, joc, sarbatori });
}

/**
 * Deschide ecranul peste pagină. `prezenti`: câți copii sunt prezenți azi (null: prezența nu e notată încă), `total`:
 * câți copii are grupa; `arata`/`joc`: cum se deschid „Arată copiilor” și „Jocul grupei” (din portal).
 */
export async function dimineataGrupei({ zi, prezenti = null, total = 0, saptamana = null, nivel = '', arata, joc, inchide, sarbatori = null }) {
  const cal = calendar(zi);
  const id = await ideea(saptamana, cal.zi_scoala).catch(() => null);
  // 🌟 în perioada unei zile de sărbătoare (Mărțișorul, 1 Iunie…), ideea ei vine înaintea ideii săptămânii (sezon/gradinita.mjs)
  const sz = await import('/js/sezon/gradinita.mjs').then((m) => m.pachetAzi(zi, sarbatori)).catch(() => null);
  const st = { vremea: [], numar: Math.min(MAX_COPII, prezenti ?? total), numarate: 0, emotii: Object.fromEntries(EMOTII.map((e) => [e.id, 0])) };
  const PASI = ['ziua', 'anotimp', 'vremea', 'numar', 'emotii', 'idee'];
  let i = 0;
  const scena = h('div', { class: 'ac-scena dm-scena', 'aria-live': 'polite' });
  const progres = h('div', { class: 'ac-progres' });
  const inapoi = h('button', { class: 'ac-nav', type: 'button', 'aria-label': 'Înapoi', onclick: () => { if (i > 0) { i -= 1; deseneaza(); } } }, '←');
  const inainte = h('button', { class: 'ac-nav ac-inainte', type: 'button', 'aria-label': 'Înainte', onclick: () => { if (i < PASI.length - 1) { i += 1; deseneaza(); } } }, '→');
  const ecran = h('div', { class: 'ac-ecran dm-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Dimineața grupei' },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `☀️ Dimineața grupei · ${mare(cal.zi_sapt)}, ${cal.data}`), h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => gata() }, '✕ Închide')),
    scena,
    h('div', { class: 'ac-jos' }, inapoi, progres, inainte));
  const taste = (e) => {
    if (e.key === ' ' && e.target?.closest?.('.ac-scena button')) return; // spațiul pe un buton din scenă îl apasă
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); inainte.click(); }
    else if (e.key === 'ArrowLeft') inapoi.click();
    else if (e.key === 'Escape' && !document.fullscreenElement) gata();
  };
  function gata() {
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
    inchide?.();
  }
  const cadru = (...c) => h('div', { class: 'ac-cadru' }, ...c);

  // 1. ce zi e azi
  const ziua = () => cadru(
    h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '☀️'),
    h('p', { class: 'ac-mare' }, 'Bună dimineața, copii!'),
    h('p', { class: 'dm-zi' }, `Azi este ${cal.zi_sapt}`),
    h('p', { class: 'dm-data' }, cal.data),
    h('p', { class: 'ac-mic-text' }, `Ieri a fost ${cal.ieri}. Mâine va fi ${cal.maine}.`));
  // 2. anotimpul
  const anotimp = () => cadru(
    h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, cal.emoji_anotimp),
    h('p', { class: 'ac-mare' }, `Suntem în luna ${cal.luna}. Acum este ${cal.anotimp}.`),
    h('p', { class: 'ac-mic-text' }, cal.intrebare_anotimp));
  // 3. vremea, aleasă de copii prin atingere (se pot alege mai multe: plouă și bate vântul)
  function vremea() {
    const raspuns = h('p', { class: 'ac-raspuns bine', role: 'status' }, textVreme(st.vremea));
    return h('div', { class: 'dm-pas' },
      h('div', { class: 'ac-intrebare' }, h('p', { class: 'ac-mare' }, 'Cum este vremea azi? Uitați-vă pe fereastră!')),
      raspuns,
      h('div', { class: 'ac-variante' }, ...VREMEA.map((v) => h('button', { class: `ac-varianta${st.vremea.includes(v.id) ? ' arata' : ''}`, type: 'button', 'aria-pressed': st.vremea.includes(v.id) ? 'true' : 'false', onclick: (e) => {
        st.vremea = st.vremea.includes(v.id) ? st.vremea.filter((x) => x !== v.id) : [...st.vremea, v.id];
        e.currentTarget.classList.toggle('arata', st.vremea.includes(v.id));
        e.currentTarget.setAttribute('aria-pressed', st.vremea.includes(v.id) ? 'true' : 'false');
        raspuns.textContent = textVreme(st.vremea);
      } }, h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)))));
  }
  // 4. câți suntem azi: atâtea fețe câți copii prezenți; atingem fiecare față și numărăm cu voce tare
  function numar() {
    const total0 = st.numar;
    const rezultat = h('p', { class: 'ac-raspuns bine', role: 'status' });
    const fete = h('div', { class: 'dm-fete' });
    const arataRezultat = () => {
      rezultat.textContent = st.numarate >= total0 && total0 > 0 ? `Suntem ${total0} ${total0 === 1 ? 'copil' : total0 < 20 ? 'copii' : 'de copii'} azi! 🎉` : st.numarate ? `Am numărat ${st.numarate}…` : '';
    };
    const deseneazaFete = () => {
      fete.replaceChildren(...Array.from({ length: total0 }, (_, k) => h('button', { class: `dm-fata${k < st.numarate ? ' numarat' : ''}`, type: 'button', 'aria-label': k < st.numarate ? `${k + 1}` : 'Față de numărat', onclick: () => {
        if (k !== st.numarate) return; // numărăm pe rând, de la prima față
        st.numarate += 1;
        deseneazaFete();
        arataRezultat();
      } }, h('span', { 'aria-hidden': 'true' }, k < st.numarate ? '😀' : '🙂'), k < st.numarate ? h('b', {}, String(k + 1)) : null)));
    };
    deseneazaFete();
    arataRezultat();
    const ajusta = (d) => { st.numar = Math.max(0, Math.min(MAX_COPII, st.numar + d)); st.numarate = Math.min(st.numarate, st.numar); deseneaza(); };
    return h('div', { class: 'dm-pas' },
      h('p', { class: 'ac-mare' }, 'Câți suntem azi?'),
      h('p', { class: 'ac-mic-text' }, 'Atingem fețele pe rând și numărăm împreună, cu voce tare!'),
      fete, rezultat,
      h('div', { class: 'dm-adult' },
        h('button', { class: 'ac-mic dm-ajusta', type: 'button', 'aria-label': 'Un copil mai puțin', onclick: () => ajusta(-1) }, '−'),
        h('span', {}, prezenti == null ? `Prezența de azi nu este notată încă: am pus toți copiii grupei (${total}). Potriviți numărul cu − și +.` : `Din 📋 Prezența: ${prezenti} copii prezenți. Potriviți cu − și + dacă mai vine cineva.`),
        h('button', { class: 'ac-mic dm-ajusta', type: 'button', 'aria-label': 'Un copil mai mult', onclick: () => ajusta(1) }, '+'),
        st.numarate ? h('button', { class: 'ac-mic dm-ajusta', type: 'button', onclick: () => { st.numarate = 0; deseneaza(); } }, '↺ Numărăm din nou') : null));
  }
  // 5. emoția grupei: copiii arată fața, educatoarea atinge o dată pentru fiecare copil; nu se salvează nimic
  function emotii() {
    const sumar = h('p', { class: 'ac-raspuns bine', role: 'status' });
    const scrie = () => {
      const greu = st.emotii.trist + st.emotii.suparat;
      sumar.textContent = greu ? 'Cine e trist sau supărat primește azi un zâmbet și un cuvânt frumos de la voi. 💛' : Object.values(st.emotii).some(Boolean) ? 'Mulțumim că ne-ați spus cum vă simțiți!' : '';
    };
    scrie();
    return h('div', { class: 'dm-pas' },
      h('div', { class: 'ac-intrebare' }, h('p', { class: 'ac-mare' }, 'Cum vă simțiți azi? Arătați fața voastră!')),
      sumar,
      h('div', { class: 'ac-variante' }, ...EMOTII.map((e) => h('button', { class: 'ac-varianta dm-emotie', type: 'button', onclick: (ev) => {
        st.emotii[e.id] += 1;
        ev.currentTarget.querySelector('.dm-cate').textContent = String(st.emotii[e.id]);
        scrie();
      } }, h('span', { class: 'ac-emoji' }, e.emoji), h('span', {}, e.nume), h('span', { class: 'dm-cate' }, st.emotii[e.id] ? String(st.emotii[e.id]) : '')))),
      h('div', { class: 'dm-adult' },
        h('span', {}, 'Atingeți fața o dată pentru fiecare copil care o arată. Se numără doar pe ecran: nu se salvează nimic.'),
        h('button', { class: 'ac-mic dm-ajusta', type: 'button', onclick: () => { for (const k of Object.keys(st.emotii)) st.emotii[k] = 0; deseneaza(); } }, '↺ De la capăt')));
  }
  // 6. ideea zilei, cu „Arată copiilor” și „Jocul grupei”
  function idee() {
    if (sz) {
      return cadru(
        h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, sz.ziua.emoji),
        h('p', { class: 'ac-mic-text' }, `🌟 Zi de sărbătoare: ${sz.icon} ${sz.nume}${id ? ` · Săptămâna aceasta: ${id.s.emoji} ${id.s.titlu}` : ''}`),
        h('p', { class: 'ac-mare' }, `Ideea zilei: ${sz.ziua.idee}`),
        h('div', { class: 'dm-butoane' },
          h('button', { class: 'ac-mic dm-mare', type: 'button', onclick: async () => { gata(); (await import('./joc-grupa.js')).jocGrupa({ continut: (await import('/js/sezon/gradinita.mjs')).jocul(sz.id), nivel }); } }, `🎲 Jocul grupei: ${sz.nume}`),
          id && joc ? h('button', { class: 'ac-mic dm-mare', type: 'button', onclick: () => { gata(); joc(id.s.id, cal.zi_scoala, nivel); } }, `🎲 Jocul săptămânii`) : null));
    }
    if (!id) {
      return cadru(h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '🌈'),
        h('p', { class: 'ac-mare' }, 'Azi ne jucăm și învățăm împreună!'),
        h('p', { class: 'ac-mic-text' }, 'Ideea zilei apare aici când grupa are săptămâna aleasă în „🗓️ Anul grupei”.'));
    }
    const { s, z } = id;
    return cadru(
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, z.emoji),
      h('p', { class: 'ac-mic-text' }, `Săptămâna aceasta: ${s.emoji} ${s.titlu}`),
      h('p', { class: 'ac-mare' }, `Ideea zilei: ${z.idee}`),
      h('div', { class: 'dm-butoane' },
        arata ? h('button', { class: 'ac-mic dm-mare', type: 'button', onclick: () => { gata(); arata(s.id, cal.zi_scoala); } }, '🖥️ Arată copiilor') : null,
        joc ? h('button', { class: 'ac-mic dm-mare', type: 'button', onclick: () => { gata(); joc(s.id, cal.zi_scoala, nivel); } }, '🎲 Jocul grupei') : null));
  }

  function deseneaza() {
    const p = PASI[i];
    scena.classList.toggle('joc', p === 'vremea' || p === 'emotii'); // imaginile de atins stau jos, la îndemâna copiilor
    progres.replaceChildren(...PASI.map((_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })));
    inapoi.disabled = i === 0;
    inainte.disabled = i === PASI.length - 1;
    scena.replaceChildren({ ziua, anotimp, vremea, numar, emotii, idee }[p]());
  }
  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  deseneaza();
  inainte.focus();
}

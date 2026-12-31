// 🎯 Nivelul potrivit, singur (F1, acasă 6–10 ani): nivelul întrebărilor (🌱 Ușor / 🌿 Normal / 🌳 Greu) se potrivește
// după răspunsurile copilului, pe fiecare materie. Regula și nivelurile stau pe server (server/nivel-potrivit.js):
// 4 răspunsuri bune la rând → un nivel mai sus, 2 greșeli la rând → un nivel mai jos; „💪 Vreau mai greu” urcă pe loc.
// Aici: trimiterea răspunsurilor, pastila cu nivelul (doar un cuvânt prietenos, fără „slab”, fără roșu), butonul
// „Vreau mai greu”, legătura cu jocurile clasei (iframe) și cardul din zona părintelui.
import { h } from './ui.js';

export const ETICHETE = { usor: '🌱 Ușor', normal: '🌿 Normal', greu: '🌳 Greu' };
export const eticheta = (n) => ETICHETE[n] || ETICHETE.normal;

document.head.append(Object.assign(document.createElement('style'), {
  textContent: `.f-np{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:6px 0 2px}
.f-np-nivel{background:#eef8ee;color:#256029;border-radius:999px;padding:5px 12px;font-weight:800;font-size:.95rem;white-space:nowrap}
.f-np-greu{border:0;border-radius:999px;padding:6px 12px;background:#e8f0fe;color:#1d4ed8;font-weight:800;cursor:pointer;font:inherit;font-weight:800}
.f-np-greu:disabled{opacity:.6;cursor:default}
.f-np-anunt{background:#fff6dc;color:#7a4f00;border-radius:12px;padding:6px 12px;font-weight:700;text-align:center}
.f-np-joc{position:fixed;left:10px;bottom:10px;z-index:30;display:flex;gap:6px;align-items:center;flex-wrap:wrap;max-width:calc(100vw - 20px)}
.f-np-joc .f-np-nivel,.f-np-joc .f-np-greu{box-shadow:0 2px 8px rgba(0,0,0,.15)}
.f-np-joc .f-np-nivel{cursor:pointer;border:0;font:inherit;font-weight:800}
.f-np-joc.mic .f-np-greu{display:none}
.f-np-joc.mic .f-np-nivel{opacity:.75;padding:5px 9px}
.f-np-materii{display:grid;gap:6px;margin:8px 0}
.f-np-materie{display:flex;justify-content:space-between;gap:8px;align-items:center;background:#f7f8fb;border-radius:12px;padding:8px 12px;flex-wrap:wrap}`,
}));

let api = null;
/** familie.js îi dă funcția lui api (cu /api/familie în față). */
export function leaga(f) {
  api = f;
}

// starea pe copil: { potrivit, ales, materii: {materie: nivel} } (vine de la server, se actualizează la fiecare răspuns)
const stari = new Map();
const nivelLocal = (c, materie) => stari.get(c.id)?.materii?.[materie] || 'normal';
const poateUrca = (c, materie) => (stari.get(c.id)?.potrivit ?? true) && nivelLocal(c, materie) !== 'greu';
/** Ține minte un nivel venit de la server (răspuns, „mai greu”, meserii). */
export function tine(c, r) {
  if (!r?.materie) return r;
  const st = stari.get(c.id) || { potrivit: !r.ales_de_parinte, materii: {} };
  st.materii[r.materie] = r.nivel;
  st.potrivit = !r.ales_de_parinte;
  stari.set(c.id, st);
  return r;
}
/** Starea venită odată cu întrebările (joc-acasa o trimite: nivel_potrivit). */
export function primeste(c, st) {
  if (st?.materii) stari.set(c.id, { potrivit: !!st.potrivit, ales: st.ales || null, materii: { ...st.materii } });
}
export async function incarca(c) {
  try {
    primeste(c, await api(`/copii/${c.id}/nivel-potrivit`));
  } catch {}
  return stari.get(c.id) || null;
}

/** Un răspuns la o întrebare din bancă: {nivel, schimbat: 'sus'|'jos'|null} (sau null fără internet). */
export async function raporteaza(c, materie, corect) {
  if (!materie || !api) return null;
  try {
    return tine(c, await api(`/copii/${c.id}/nivel-potrivit/raspuns`, { materie, corect: !!corect }));
  } catch {
    return null;
  }
}
export async function maiGreu(c, materie) {
  try {
    return tine(c, await api(`/copii/${c.id}/nivel-potrivit/mai-greu`, { materie }));
  } catch {
    return null;
  }
}
/** n întrebări noi la materie, la nivelul de acum (după ce nivelul s-a schimbat). */
export async function intrebariNoi(c, materie, n) {
  try {
    return (await api(`/copii/${c.id}/nivel-potrivit/intrebari?materie=${encodeURIComponent(materie)}&n=${n}`)).intrebari || [];
  } catch {
    return [];
  }
}

/** Mesajul prietenos când urcă (la coborâre nu spunem nimic: pastila arată doar noul cuvânt). */
export const anuntUrcare = (r) => (r?.schimbat === 'sus' ? h('div', { class: 'f-np-anunt' }, `⬆️ Bravo! Urcăm la ${eticheta(r.nivel)}.`) : null);

/**
 * Rândul cu nivelul și „💪 Vreau mai greu”, pentru o întrebare dintr-o materie. laMaiGreu(r) se cheamă după ce
 * nivelul a urcat (ca jocul să-și schimbe întrebările rămase).
 */
export function rand(c, materie, laMaiGreu) {
  if (!materie) return null;
  const n = nivelLocal(c, materie);
  const pastila = h('span', { class: 'f-np-nivel', title: 'Nivelul întrebărilor (se potrivește singur după răspunsuri)' }, eticheta(n));
  const buton = poateUrca(c, materie)
    ? h('button', { class: 'f-np-greu', type: 'button', onclick: async () => {
      buton.disabled = true;
      const r = await maiGreu(c, materie);
      if (!r) return (buton.disabled = false);
      pastila.textContent = eticheta(r.nivel);
      buton.replaceWith(h('span', { class: 'f-np-anunt' }, r.schimbat ? `💪 Așa da! Acum: ${eticheta(r.nivel)}` : '💪 Ești deja la cel mai greu nivel!'));
      if (r.schimbat) laMaiGreu?.(r);
    } }, '💪 Vreau mai greu')
    : null;
  return h('div', { class: 'f-np' }, pastila, buton);
}

// ---------- 🎲 jocurile clasei (în iframe): nivelul pe materie merge în adresă și se schimbă din mers ----------
/** Parametrul `niveluri` pentru adresa jocului: „matematica:greu,romana:usor” (doar cele diferite de Normal). */
export function parametruJoc(c) {
  const st = stari.get(c.id);
  if (!st) return '';
  return Object.entries(st.materii || {}).filter(([, n]) => n !== 'normal').map(([m, n]) => `${m}:${n}`).join(',');
}
/**
 * Leagă un joc al clasei deschis acasă: jocul trimite fiecare răspuns al copilului (jocuri:raspuns), noi îl dăm
 * serverului și, dacă nivelul s-a schimbat, îi spunem jocului (jocuri:nivel). Întoarce rândul cu nivelul de pus
 * peste joc și funcția care primește mesajele.
 */
const SECUNDE_PASTILA = 5;
export function legaJoc(c, cadru) {
  let materie = null;
  // pastila se vede întreagă câteva secunde (la început și când se schimbă nivelul), apoi rămâne doar semnul nivelului
  // (🌱 / 🌿 / 🌳), mic, ca să nu stea peste joc; o atingere pe el o arată din nou (Flavian, 29.12.2026)
  let ultim = '';
  let ceas = null;
  const pastila = h('button', { class: 'f-np-nivel', type: 'button', title: 'Nivelul întrebărilor (se potrivește singur după răspunsuri)', onclick: () => deschide() });
  const buton = h('button', { class: 'f-np-greu', type: 'button', onclick: async () => {
    if (!materie) return;
    buton.disabled = true;
    const r = await maiGreu(c, materie);
    buton.disabled = false;
    if (r) (spuneJocului(r), arata());
  } }, '💪 Vreau mai greu');
  const nod = h('div', { class: 'f-np-joc' }, pastila, buton);
  nod.style.display = 'none';
  const spuneJocului = (r) => {
    try {
      cadru.contentWindow?.postMessage({ type: 'jocuri:nivel', materie: r.materie, nivel: r.nivel }, location.origin);
    } catch {}
  };
  const restrange = () => {
    nod.classList.add('mic');
    pastila.textContent = [...eticheta(nivelLocal(c, materie))][0];
    pastila.setAttribute('aria-label', eticheta(nivelLocal(c, materie)));
  };
  const deschide = () => {
    if (!materie) return;
    nod.classList.remove('mic');
    pastila.textContent = eticheta(nivelLocal(c, materie));
    clearTimeout(ceas);
    ceas = setTimeout(restrange, SECUNDE_PASTILA * 1000);
  };
  const arata = () => {
    if (!materie) return;
    nod.style.display = '';
    buton.style.display = poateUrca(c, materie) ? '' : 'none';
    const acum = `${materie}:${nivelLocal(c, materie)}`;
    if (acum !== ultim) ((ultim = acum), deschide());
    else if (nod.classList.contains('mic')) restrange();
    else pastila.textContent = eticheta(nivelLocal(c, materie));
  };
  const laMesaj = async (m) => {
    if (m?.type !== 'jocuri:raspuns' || !m.materie) return;
    materie = String(m.materie);
    const r = await raporteaza(c, materie, !!m.corect);
    if (r?.schimbat) spuneJocului(r);
    arata();
  };
  return { nod, laMesaj };
}

// ---------- zona părintelui ----------
/** Cardul „🎯 Nivelul întrebărilor”: potrivit singur (recomandat) sau ales de părinte; pe materie, doar „exersează la nivelul potrivit”. */
export function cardParinte(c, card) {
  const corp = h('div', {}, h('p', { class: 'f-mic' }, 'Se încarcă…'));
  const nod = card(h('h2', {}, '🎯 Nivelul întrebărilor'), corp);
  const deseneaza = (d) => {
    const salveaza = async (nivel) => {
      try {
        deseneaza(await api(`/copii/${c.id}/nivel-potrivit`, { nivel }, 'PUT'));
        stari.delete(c.id);
      } catch (e) {
        corp.prepend(h('div', { class: 'f-eroare' }, e.message));
      }
    };
    const radio = (valoare, titlu, desc) => h('label', {},
      h('input', { type: 'radio', name: `np-${c.id}`, value: String(valoare), checked: (d.ales || null) === valoare, onchange: () => salveaza(valoare) }),
      h('span', {}, titlu, desc ? h('small', {}, desc) : null));
    const materii = d.materii.length
      ? h('div', { class: 'f-np-materii' }, d.materii.map((m) => h('div', { class: 'f-np-materie' }, h('span', {}, `${m.icon} ${m.nume}: ${d.potrivit ? 'exersează la nivelul potrivit' : 'exersează la nivelul ales de dumneavoastră'}`), h('b', {}, m.eticheta))))
      : d.ales ? null : h('p', { class: 'f-mic' }, `Încă nu a jucat întrebările rapide sau jocurile clasei. Pornește de la ${c.gender === 'F' ? 'clasa ei' : 'clasa lui'}, la ${eticheta('normal')}.`);
    corp.replaceChildren(
      d.ales ? h('div', { class: 'f-ok' }, `✓ ${c.first_name} exersează acum la ${eticheta(d.ales)}, ales de dumneavoastră, la toate materiile.`) : null,
      h('p', { class: 'f-mic' }, `La întrebările rapide, la jocurile clasei, la Mină, la traseu, la animăluțe, la meserii, la Întrebări cu Kooli, în Bătălia Culorilor, la Grădină, la timpul câștigat, în Marea provocare și în casele din Oraș, nivelul se potrivește singur, pe fiecare materie: după 4 răspunsuri bune la rând, întrebările devin puțin mai grele; după 2 greșeli la rând, puțin mai ușoare. ${c.first_name} poate cere și ${c.gender === 'F' ? 'singură' : 'singur'} „💪 Vreau mai greu”.`),
      materii,
      h('h3', {}, 'Nivelul'),
      h('div', { class: 'f-alege' },
        radio(null, 'Potrivit singur (recomandat)', 'se schimbă după răspunsuri, pe fiecare materie'),
        ...[['usor', 'Ales de mine: 🌱 Ușor'], ['normal', 'Ales de mine: 🌿 Normal'], ['greu', 'Ales de mine: 🌳 Greu']].map(([n, t]) => radio(n, t, 'același nivel la toate materiile'))),
    );
  };
  api(`/copii/${c.id}/nivel-potrivit/parinte`).then(deseneaza).catch((e) => corp.replaceChildren(h('p', { class: 'f-mic' }, e.message)));
  return nod;
}

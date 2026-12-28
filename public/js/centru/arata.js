// 🖥️ „Arată copiilor”: ideea zilei pe tot ecranul (tabla interactivă, televizorul sau videoproiectorul din sală), pas cu pas.
// Educatoarea o pornește din programul săptămânii sau din „Azi la grupă” și o citește copiilor; copiii răspund atingând
// imaginile mari, așezate jos, la îndemâna lor (Flavian, 28.12: „ce pot să le arăt, cum pot să le arăt”).
// Același conținut ca „☀️ Ideea zilei” din aplicația de acasă 3–6 ani (aceeași săptămână, aceeași zi). Fără voce: Kooli
// spune doar propoziții înregistrate, iar aici citește educatoarea. Nu se salvează nimic despre copii.
import { h } from '../ui.js';

let continut = null;
async function incarca() {
  if (!continut) {
    continut = await (await import('/js/mici/continut/ideea-zilei-toate.mjs')).saptamani();
  }
  return continut;
}

/** Pașii unei zile: întrebarea, explicația (rând cu rând), mișcarea, jocul, încheierea. */
function pasi(s, z) {
  const d = z.de_ce || {};
  return [
    { fel: 'start', emoji: z.emoji, mare: d.intrebare || z.idee, mic: d.legatura || '' },
    ...(d.explicatie || []).map((r, i, toate) => ({ fel: 'text', emoji: z.emoji, mare: r, mic: `${i + 1} din ${toate.length}` })),
    d.pauza ? { fel: 'text', emoji: '🤔', mare: d.pauza, mic: 'Lăsați copiii să răspundă.' } : null,
    z.miscare ? { fel: 'text', emoji: '🤸', mare: z.miscare, mic: 'Facem împreună!' } : null,
    z.joc ? { fel: 'joc', ...z.joc } : null,
    { fel: 'final', emoji: '⭐', mare: z.idee, mic: d.lumea_reala ? `Acasă: ${d.lumea_reala}` : '', cuvant: z.cuvant_nou },
  ].filter(Boolean).map((p) => ({ ...p, sapt: s, zi: z }));
}

/**
 * Deschide ecranul peste pagină. `la`: { saptamana, zi } (zi 1–5). `inchide`: unde se întoarce la final.
 */
export async function arataCopiilor({ saptamana, zi = 1, inchide }) {
  const toate = await incarca();
  const s = toate.find((x) => x.id === saptamana);
  if (!s) throw new Error('Nu avem încă ideea zilei pentru această săptămână.');
  let ziua = Math.min(Math.max(1, Number(zi) || 1), s.zile.length);
  let lista = pasi(s, s.zile[ziua - 1]);
  let i = 0;
  const scena = h('div', { class: 'ac-scena', 'aria-live': 'polite' });
  const progres = h('div', { class: 'ac-progres' });
  const alegZi = h('select', { class: 'ac-zi', 'aria-label': 'Ziua', onchange: (e) => { ziua = Number(e.target.value); lista = pasi(s, s.zile[ziua - 1]); i = 0; arata(); } },
    ...s.zile.map((z, k) => h('option', { value: k + 1, selected: k + 1 === ziua }, `${['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'][k] || `Ziua ${k + 1}`}: ${z.emoji} ${z.idee}`)));
  const inapoi = h('button', { class: 'ac-nav', type: 'button', 'aria-label': 'Înapoi', onclick: () => { if (i > 0) { i -= 1; arata(); } } }, '←');
  const inainte = h('button', { class: 'ac-nav ac-inainte', type: 'button', 'aria-label': 'Înainte', onclick: () => { if (i < lista.length - 1) { i += 1; arata(); } } }, '→');
  const ecran = h('div', { class: 'ac-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Arată copiilor: ${s.titlu}` },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `${s.emoji} ${s.titlu}`), alegZi, h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: async () => { gata(); (await import('./joc-grupa.js')).jocGrupa({ saptamana, zi: ziua }).catch((e) => alert(e.message)); } }, '🎲 Jocul zilei'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => gata() }, '✕ Închide')),
    scena,
    h('div', { class: 'ac-jos' }, inapoi, progres, inainte));
  const taste = (e) => {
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
  function arata() {
    const p = lista[i];
    scena.classList.toggle('joc', p.fel === 'joc'); // la joc, imaginile stau jos, la îndemâna copiilor
    progres.replaceChildren(...lista.map((_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })));
    inapoi.disabled = i === 0;
    inainte.disabled = i === lista.length - 1;
    if (p.fel === 'joc') {
      const raspuns = h('p', { class: 'ac-raspuns', role: 'status' });
      scena.replaceChildren(h('div', { class: 'ac-intrebare' }, h('p', { class: 'ac-mare' }, p.intrebare)), raspuns,
        h('div', { class: 'ac-variante' }, ...p.variante.map((v, k) => h('button', { class: 'ac-varianta', type: 'button', onclick: (e) => {
          if (k === p.corect) {
            e.currentTarget.classList.add('bine');
            raspuns.textContent = `Bravo! ${v.emoji} ${v.nume}`;
            raspuns.className = 'ac-raspuns bine';
          } else {
            e.currentTarget.classList.add('nu');
            raspuns.textContent = p.indiciu ? `Mai încercăm! ${p.indiciu}` : 'Mai încercăm!';
            raspuns.className = 'ac-raspuns';
          }
        } }, h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)))));
      return;
    }
    scena.replaceChildren(h('div', { class: `ac-cadru ac-${p.fel}` },
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, p.emoji),
      h('p', { class: 'ac-mare' }, p.mare),
      p.cuvant ? h('p', { class: 'ac-cuvant' }, `Cuvântul nou: ${p.cuvant}`) : null,
      p.mic ? h('p', { class: 'ac-mic-text' }, p.mic) : null,
      p.fel === 'final' && ziua < s.zile.length ? h('button', { class: 'ac-mic', type: 'button', onclick: () => { ziua += 1; alegZi.value = String(ziua); lista = pasi(s, s.zile[ziua - 1]); i = 0; arata(); } }, 'Ziua următoare →') : null));
  }
  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  arata();
  inainte.focus();
}

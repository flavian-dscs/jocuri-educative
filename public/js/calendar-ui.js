// Calendarul școlar în pagini: banda „săptămâna 14 din 36 · modulul 2 · vacanța de iarnă peste 8 zile”
// și alegerea vacanței intersemestriale (directorul). Datele vin din server/calendar.js.
import { api } from './api.js';
import { h, toast } from './ui.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
export const dataRo = (iso) => {
  const [a, l, z] = iso.split('-').map(Number);
  return `${z} ${LUNI[l - 1]}${a !== new Date().getFullYear() ? ` ${a}` : ''}`;
};
const zile = (n) => (n === 1 ? 'o zi' : n < 20 ? `${n} zile` : `${n} de zile`);

/** Banda calendarului (se umple după ce vin datele; dispare dacă nu se pot încărca). */
export function bandaCalendar(orgId) {
  const el = h('div', { class: 'banda-calendar', hidden: true });
  api.get(`/orgs/${orgId}/calendar`).then((c) => {
    const bucati = [];
    const { azi, pozitie: p, vacanta: v } = c;
    if (azi.tip === 'vacanta') bucati.push(h('b', {}, `🏖️ E ${azi.nume}`), ` până pe ${dataRo(azi.pana)}. Seriile copiilor la provocarea zilei nu se rup.`);
    else if (azi.tip === 'libera') bucati.push(h('b', {}, `🎈 Azi e zi liberă: ${azi.nume}.`), ' Seriile copiilor nu se rup.');
    else {
      if (p?.saptamana) bucati.push(h('b', {}, `📅 Săptămâna ${p.saptamana} din ${p.din}`), p.modul ? ` · modulul ${p.modul}` : '');
      if (v) bucati.push(v.peste === 0 ? ` · ${v.nume} începe azi` : ` · ${v.nume} începe peste ${zile(v.peste)} (${dataRo(v.de)})`);
    }
    if (!bucati.length) return;
    if (c.an && !c.an.mobila && c.poateAlege) bucati.push(' · ', h('a', { href: `/scoala/${orgId}`, 'data-link': '' }, 'Alege vacanța intersemestrială'));
    el.replaceChildren(...bucati);
    el.hidden = false;
  }).catch(() => {});
  return el;
}

/** Directorul alege săptămâna vacanței intersemestriale (stabilită de inspectoratul județean). */
export function alegereVacanta(org) {
  const cont = h('div', { class: 'stack' }, h('p', { class: 'muted small se-incarca' }, 'Se încarcă…'));
  api.get(`/orgs/${org.id}/calendar`).then((c) => {
    if (!c.an) return cont.replaceChildren(h('p', { class: 'muted small' }, 'Calendarul anului școlar următor va fi adăugat după publicarea ordinului ministrului.'));
    const sel = h('select', { style: { width: 'auto' }, onchange: async (e) => {
      try {
        await api.put(`/orgs/${org.id}/setari`, { vacanta_mobila: e.target.value || null });
        toast(e.target.value ? 'Am salvat vacanța intersemestrială.' : 'Vacanța intersemestrială nu mai e aleasă.');
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } },
      h('option', { value: '' }, '— nealeasă încă —'),
      c.an.mobileOptiuni.map((l) => {
        const vineri = new Date(`${l}T12:00:00Z`);
        vineri.setUTCDate(vineri.getUTCDate() + 4);
        return h('option', { value: l, selected: l === c.an.mobila }, `${dataRo(l)} – ${dataRo(vineri.toISOString().slice(0, 10))}`);
      }));
    cont.replaceChildren(
      h('div', {}, h('b', {}, `📅 Vacanța intersemestrială ${c.an.nume}`)),
      h('div', { class: 'muted small' }, 'O stabilește inspectoratul școlar al județului (o săptămână între 15 februarie și 7 martie 2027). Celelalte vacanțe și zilele libere sunt deja în platformă, după ordinul ministrului. În vacanță, seriile copiilor la provocarea zilei nu se rup.'),
      h('div', {}, sel));
  }).catch(() => cont.replaceChildren());
  return cont;
}

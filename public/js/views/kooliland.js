// 🏝️ Kooliland la clasă (școala, /clasa/:id/kooliland): jocul de logică cu Kooli, rezolvat de toată clasa pe tablă
// (învățătorul atinge căsuțele spuse de elevi). Logica e în public/js/kooliland/clasa.mjs. Fără bănuți, fără nimic
// salvat despre elevi.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

export async function koolilandPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const grad = Math.max(0, Math.min(4, Number(c.grade) || 0));
  const loc = h('div', {}, h('p', { class: 'muted' }, 'Se încarcă…'));
  const { koolilandTabla } = await import('../kooliland/clasa.mjs');
  await koolilandTabla(loc, { clasaId: c.id, grad });
  return h('div', {},
    pageHead('🏝️ Kooliland', { sub: 'Joc de logică cu Kooli, pe tablă: câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă colorată, fără ca doi Kooli să se atingă.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Kooliland' }] }),
    h('section', { class: 'card' }, loc));
}

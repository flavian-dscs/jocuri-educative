// 🗺️ Expediția clasei (școala, /clasa/:id/expeditie): harta pe tot anul, pe care o parcurge toată clasa împreună, din
// jocurile pe tablă, lecțiile animate, lucrul în aplicație și testul săptămânii, plus activitățile fără ecran adăugate de
// învățător. Pagina și ecranele mari sunt în public/js/expeditie/expeditie.js (același modul ca la after-school).
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

export async function expeditiePagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const loc = h('div', { class: 'expeditie-clasa' }, h('p', { class: 'muted' }, 'Se încarcă…'));
  const { paginaExpeditie } = await import('../expeditie/expeditie.js');
  await paginaExpeditie(loc, { api, url: `/classes/${c.id}/expeditie`, grupa: false, cls: { card: 'card', btn: 'btn btn-primary', alb: 'btn', nota: 'muted', eroare: 'exp-eroare' } });
  return h('div', {},
    pageHead('🧭 Expediția clasei', { sub: 'O călătorie pe hartă, pe tot anul, pe care o face toată clasa împreună. Fără clasament.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Expediția' }] }),
    loc);
}

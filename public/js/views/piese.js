// 🔧 Piese de construit la clasă (școala, /clasa/:id/piese): fișele nivelului clasei (și ale celor de dinainte), de tipărit
// pentru lucrul în grupe cu piese adevărate sau pe tablă, pas cu pas. Logica e în public/js/piese/portal.mjs (aceeași ca la
// grădiniță și la after-school). Nu se salvează nimic despre elevi.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

const NIV = ['cp', 'c1', 'c2', 'c3', 'c4'];
export async function piesePagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const g = Math.max(0, Math.min(4, Number(c.grade) || 0));
  const loc = h('div', {}, h('p', { class: 'muted' }, 'Se încarcă…'));
  const { pieseAdult } = await import('../piese/portal.mjs');
  await pieseAdult(loc, { niveluri: g === 0 ? ['g5', 'cp'] : NIV.slice(Math.max(0, g - 1), g + 1), nivel: NIV[g], cine: 'scoala' });
  return h('div', {},
    pageHead('🔧 Piese de construit', { sub: 'Construcții pas cu pas, cu piese adevărate sau pe tablă, legate de programa clasei.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Piese de construit' }] }),
    h('section', { class: 'card' }, loc));
}

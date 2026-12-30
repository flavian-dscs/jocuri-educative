// 🧪 Experimentele lui Labo la clasă (școala, /clasa/:id/experimente): experimentele nivelului clasei (și ale clasei de
// dinainte), pe tablă cu Labo sau cu fișa de tipărit. Logica e în public/js/experimente/portal.mjs (aceeași ca la
// grădiniță și la after-school). Nu se salvează nimic despre elevi; la școală nu apar butoanele asistentului.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

const NIV = ['cp', 'c1', 'c2', 'c3', 'c4'];
export async function experimentePagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const g = Math.max(0, Math.min(4, Number(c.grade) || 0));
  const loc = h('div', {}, h('p', { class: 'muted' }, 'Se încarcă…'));
  const { experimenteAdult } = await import('../experimente/portal.mjs');
  await experimenteAdult(loc, { niveluri: g === 0 ? ['g5', 'cp'] : NIV.slice(Math.max(0, g - 1), g + 1), nivel: NIV[g], cine: 'scoala' });
  return h('div', {},
    pageHead('🧪 Experimentele lui Labo', { sub: 'Experimente cu lucruri din casă, pe tablă cu Labo sau cu fișa, legate de programa clasei.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Experimentele lui Labo' }] }),
    h('section', { class: 'card' }, loc));
}

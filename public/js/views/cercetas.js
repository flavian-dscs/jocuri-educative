// 🏕️ Cercetaș la clasă (școala, /clasa/:id/cercetas): sfaturi de siguranță în natură pe tablă (fișe cu desene, un clip
// scurt, mini-test cu toată clasa). Logica e în public/js/cercetas/tabla.mjs. Nu se salvează nimic despre elevi.
import { api } from '../api.js';
import { h, pageHead } from '../ui.js';

const NIV = ['cp', 'c1', 'c2', 'c3', 'c4'];
export async function cercetasPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const g = Math.max(0, Math.min(4, Number(c.grade) || 0));
  const loc = h('div', {}, h('p', { class: 'muted' }, 'Se încarcă…'));
  const { cercetasTabla } = await import('../cercetas/tabla.mjs');
  await cercetasTabla(loc, { niveluri: g === 0 ? ['g5', 'cp'] : NIV.slice(Math.max(0, g - 1), g + 1), nivel: NIV[g] });
  return h('div', {},
    pageHead('🏕️ Cercetaș', { sub: 'Cum să fim în siguranță în natură: fișe cu desene, un clip scurt și întrebări cu toată clasa, pe tablă.', crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Cercetaș' }] }),
    h('section', { class: 'card' }, loc));
}

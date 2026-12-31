// 🌲 „Cercetașul de weekend” în zona părintelui: pentru fiecare copil, ideea nivelului lui (o ieșire afară, împreună)
// și „✓ Am făcut-o” (doar un semn, fără poze: nu se încarcă nimic). Se încarcă doar când se deschide zona părintelui.
import { nivelDupaVarsta, nivelDupaClasa } from './cercetas.mjs';
import * as U from './ui.mjs';

/** loc: cardul din zona părintelui; copii: EU.copii; api: cererile familiei. */
export async function weekendParinte(loc, { copii = [], api }) {
  U.stil();
  U.pozaInBula('/img/mascote/kooli-192.webp');
  const randuri = await Promise.all(copii.map(async (c) => {
    const nivel = c.nivel === 'gradinita' ? nivelDupaVarsta(c.varsta || 5) : nivelDupaClasa(c.grade ?? 2);
    const [D, stare] = await Promise.all([U.nivelDate(nivel), api(`/copii/${c.id}/cercetas`).catch(() => null)]);
    return U.el('div', { style: 'display:grid;gap:6px' },
      U.el('b', {}, c.first_name || 'Copilul'),
      U.weekendCard(D.WEEKEND, { nivel, gata: !!stare?.weekend?.includes(nivel), laGata: () => api(`/copii/${c.id}/cercetas/weekend`, { nivel }) }));
  }));
  loc.replaceChildren(
    U.el('h2', {}, '🏕️ Cercetașul de weekend'),
    U.el('p', { class: 'f-mic' }, 'O idee pe săptămână pentru o ieșire în natură, potrivită vârstei copilului, din secțiunea 🏕️ Cercetaș. Când ați făcut-o împreună, apăsați „✓ Am făcut-o”: copilul primește abțibildul din album.'),
    ...randuri);
}

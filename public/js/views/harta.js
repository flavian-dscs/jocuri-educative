// Harta clasei pentru învățător: drumul lecțiilor, cu copiii pe lecția la care lucrează acum.
import { api } from '../api.js';
import { h, card, modal } from '../ui.js';
import { hartaEl } from '../harta.js';

export function hartaCard(c) {
  async function deschide() {
    const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
    modal({ title: `🗺️ Harta clasei ${c.name}`, body, wide: true });
    try {
      const date = await api.get(`/classes/${c.id}/harta`);
      body.replaceChildren(hartaEl(h, date, { mod: 'clasa' }));
    } catch (ex) {
      body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  }
  return card(
    '🗺️ Harta clasei',
    h('div', {},
      h('p', { class: 'muted', style: { marginTop: 0 } }, 'Drumul lecțiilor din programă, ca o aventură. Vedeți pe ce lecție lucrează fiecare copil și câți știu fiecare lecție. Copiii își văd harta lor din Provocarea zilei (butonul „Harta mea”), iar părinții, pe pagina lor.'),
      h('button', { class: 'btn btn-primary', onclick: deschide }, '🗺️ Deschide harta clasei')),
  );
}

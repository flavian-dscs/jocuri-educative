// Harta clasei pentru învățător: drumul lecțiilor, cu copiii pe lecția la care lucrează acum.
import { api } from '../api.js';
import { h, card, modal } from '../ui.js';
import { hartaEl } from '../harta.js';

export function hartaCard(c) {
  // harta se vede direct pe pagină; butonul o deschide mare, peste tot ecranul (pentru tablă)
  let cerere = null;
  const date = () => (cerere ||= api.get(`/classes/${c.id}/harta`));
  async function umple(body) {
    try {
      body.replaceChildren(hartaEl(h, await date(), { mod: 'clasa' }));
    } catch (ex) {
      cerere = null;
      body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  }
  function deschide() {
    const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
    modal({ title: `🗺️ Harta clasei ${c.name}`, body, wide: true });
    umple(body);
  }
  const peLoc = h('div', { class: 'harta-pe-loc', style: { marginTop: '12px' } }, h('p', { class: 'muted se-incarca' }, 'Se încarcă harta…'));
  umple(peLoc);
  return card(
    '🗺️ Harta clasei',
    h('div', {},
      h('p', { class: 'muted', style: { marginTop: 0 } }, 'Drumul lecțiilor din programă, ca o aventură. Vedeți pe ce lecție lucrează fiecare copil și câți știu fiecare lecție. Copiii își văd harta lor din Provocarea zilei (butonul „Harta mea”), iar părinții, pe pagina lor.'),
      h('button', { class: 'btn btn-primary', onclick: deschide }, '⛶ Harta mare, pe tablă'),
      peLoc),
  );
}

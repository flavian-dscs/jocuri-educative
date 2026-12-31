// 🍲 Porțiile pentru mâine (grădinița; încărcat la nevoie din portal.js, ca pornirea portalului să rămână mică):
// înscrișii fiecărei grupe minus absențele anunțate, meniul zilei și porțiile separate pentru alergii.
import { h } from '../ui.js';
import { api } from './api.js';

export async function portiiPagina(zi, u) {
  const { stare, B, t, pagina, card, btn, link, data, ziPlus } = u;
  const inapoi = (z) => portiiPagina(z, u);
  const r = await api.get(`${B}/${stare.org.id}/hrana/portii${zi ? `?zi=${zi}` : ''}`);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '🍲 Porțiile pentru mâine')),
    card(null,
      h('div', { class: 'g-rand nu-tipari' }, btn('◀', () => inapoi(ziPlus(r.zi, -1)), 'alb mic'), h('b', { class: 'g-zi' }, data(r.zi)), btn('▶', () => inapoi(ziPlus(r.zi, 1)), 'alb mic'), h('span', { class: 'g-spatiu' }), btn('🖨️ Tipărește', () => print(), 'alb mic')),
      r.libera ? h('p', { class: 'g-alerta' }, t(`📅 Zi liberă la grădiniță: ${r.libera}. Nu se gătește.`)) : null,
      h('p', { class: 'g-portii-total' }, h('b', {}, String(r.libera ? 0 : r.total)), ` porții din ${r.inscrisi} copii înscriși`),
      h('p', { class: 'g-mic' }, 'Înscrișii fiecărei grupe, minus absențele anunțate până acum de familii (cereri de absență sau de învoire). O absență anunțată mai târziu nu apare aici; verificați din nou dimineața.'),
      h('div', { class: 'g-scroll' }, h('table', { class: 'g-tabel' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Grupa'), h('th', {}, 'Programul'), h('th', {}, 'Înscriși'), h('th', {}, 'Anunțați absenți'), h('th', {}, 'Porții'))),
        h('tbody', {}, ...r.grupe.map((x) => h('tr', {}, h('td', { class: 'g-cap' }, x.nume), h('td', { 'data-e': 'Programul' }, x.program_text), h('td', { 'data-e': 'Înscriși' }, String(x.inscrisi)),
          h('td', { 'data-e': 'Anunțați absenți' }, String(x.absenti), x.lipsesc?.length ? h('div', { class: 'g-mic' }, x.lipsesc.join(', ')) : null), h('td', { 'data-e': 'Porții' }, h('b', {}, String(x.portii))))))))),
    card('🍽️ Meniul zilei',
      r.meniu.length
        ? h('ul', { class: 'g-lista' }, ...r.meniu.map((m) => h('li', {}, h('b', {}, `${m.masa}: `), m.fel, m.alergeni.length ? h('span', { class: 'g-mic' }, ` · ⚠️ ${m.alergeni.join(', ')}`) : null)))
        : h('p', { class: 'g-mic' }, 'Meniul zilei nu e trecut. Îl puneți la „🍽️ Meniul săptămânii”.'),
      r.alergii.length
        ? h('div', {}, h('h3', {}, '⚠️ Porții separate (alergii)'),
          h('ul', { class: 'g-lista' }, ...r.alergii.map((a) => h('li', {}, h('b', {}, `${a.masa}, fără ${a.alergen.toLowerCase()}: ${a.numar} ${a.numar === 1 ? 'porție' : 'porții'}`), a.copii ? h('span', { class: 'g-mic' }, ` (${a.copii.join(', ')})`) : null))),
          r.cu_nume ? null : h('p', { class: 'g-mic' }, t('Numele copiilor cu alergii le vede directorul.')))
        : r.meniu.length ? h('p', { class: 'g-mic' }, '✓ Niciun copil care vine nu are alergie la meniul zilei (după alergiile trecute în portal).') : null));
}

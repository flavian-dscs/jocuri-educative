// 🧸 Acasă 3–6 ani: aplicația copiilor mici. Pagina ei (/mici) nu încarcă nimic din aplicația de școală
// (familie.js, jocurile claselor, lecțiile): doar uneltele comune (ui.js, Kooli) și modulele din public/js/mici/.
import { h } from '../ui.js';
import * as Kooli from '../kooli.js';
import { api } from './api.js';

const app = document.getElementById('app');
let EU = null;
let COPIL = null;

const ecran = (...copii) => app.replaceChildren(h('main', { class: 'm-pagina' }, ...copii));
const laFamilie = (ce = '') => location.assign(`/familie${ce}`);

async function porneste() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  try {
    const devreme = window.EU_DEVREME ? await window.EU_DEVREME : null;
    window.EU_DEVREME = null;
    EU = devreme || (await api('/eu'));
  } catch {
    return ecran(h('div', { class: 'm-card' }, h('p', {}, 'Nu e conexiune la internet.'), h('button', { class: 'm-btn', onclick: porneste }, '🔄')));
  }
  if (!EU?.parinte) return laFamilie();
  const id = new URLSearchParams(location.search).get('copil');
  const mici = EU.copii.filter((c) => c.nivel === 'gradinita');
  COPIL = mici.find((c) => String(c.id) === id) || (mici.length === 1 ? mici[0] : null);
  if (!COPIL) return laFamilie();
  if (!EU.mici) return ecran(h('div', { class: 'm-card' }, h('div', { class: 'm-mare' }, '🧸'), h('p', {}, 'Varianta pentru cei mici nu este deschisă încă.'), h('button', { class: 'm-btn', onclick: () => laFamilie() }, '← Înapoi')));
  Kooli.configureaza({ api });
  Kooli.pentruCopil(COPIL);
  acasa();
}

function acasa() {
  ecran(
    h('header', { class: 'm-sus' },
      h('button', { class: 'm-lacat', 'aria-label': 'Pentru părinți', onclick: () => laFamilie('?zona=1') }, '🔒')),
    h('div', { class: 'm-kooli' }, h('img', { src: Kooli.pozaKooli(COPIL), alt: 'Kooli' })),
    h('p', { class: 'm-salut' }, `Bună, ${COPIL.first_name}!`),
  );
}

porneste();

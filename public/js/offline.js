// Tabla fără internet: descarcă dinainte jocurile și paginile portalului (prin sw.js) și arată starea conexiunii.
import { h } from './ui.js';

const ZI_KEY = 'je:offline-pregatit';
const azi = () => new Date().toISOString().slice(0, 10);
export const pregatitLa = () => localStorage.getItem(ZI_KEY);

let inCurs = null;
/** Cere service worker-ului să descarce totul. onProgres({gata, total}). Întoarce true dacă a reușit. */
export function pregateste(onProgres = () => {}) {
  if (!('serviceWorker' in navigator) || !navigator.onLine) return Promise.resolve(false);
  if (inCurs) return inCurs;
  inCurs = navigator.serviceWorker.ready
    .then(
      (reg) =>
        new Promise((gata) => {
          // fără niciun semn de la service worker un minut întreg: ne oprim (cât timp descarcă, așteptăm)
          let ceas = null;
          const rabdare = () => (clearTimeout(ceas), (ceas = setTimeout(() => (navigator.serviceWorker.removeEventListener('message', asculta), gata(false)), 60_000)));
          const asculta = (e) => {
            if (e.data?.type !== 'pregatire') return;
            rabdare();
            onProgres(e.data);
            if (e.data.terminat || e.data.eroare) {
              navigator.serviceWorker.removeEventListener('message', asculta);
              clearTimeout(ceas);
              if (e.data.terminat) localStorage.setItem(ZI_KEY, new Date().toISOString());
              gata(!!e.data.terminat);
            }
          };
          navigator.serviceWorker.addEventListener('message', asculta);
          (reg.active || navigator.serviceWorker.controller)?.postMessage({ type: 'pregateste' });
          rabdare();
        }),
    )
    .finally(() => (inCurs = null));
  return inCurs;
}

/** O dată pe zi, în liniște, pe dispozitivele profesorilor. */
let pornitAutomat = false;
export function pregatesteAutomat() {
  // o singură dată la deschiderea paginii (nu la fiecare ecran), și doar dacă azi nu s-a terminat deja
  if (pornitAutomat || (pregatitLa() || '').slice(0, 10) === azi()) return;
  // pe date mobile sau cu „economisire de date” nu descărcăm singuri
  const net = navigator.connection;
  if (net?.saveData || /(^|-)2g$|3g$/.test(net?.effectiveType || '') || net?.type === 'cellular') return;
  pornitAutomat = true;
  setTimeout(() => pregateste(), 15000);
}

/** Semnul „Fără internet” din bara de sus. */
export function semnConexiune() {
  const el = h('span', { class: 'semn-offline', title: 'Jocurile descărcate merg și fără internet. Rezultatele se salvează singure când revine conexiunea.' }, '📴 Fără internet: jocurile merg, rezultatele se salvează mai târziu');
  const arata = () => (el.hidden = navigator.onLine);
  arata();
  addEventListener('online', arata);
  addEventListener('offline', arata);
  addEventListener('fara-internet', () => (el.hidden = false));
  return el;
}

/** Cardul din „Contul meu”. */
export function cardFaraInternet() {
  const stare = h('p', { class: 'muted small' });
  const bara = h('progress', { max: 1, value: 0, hidden: true, style: { width: '100%' } });
  const scrie = () => {
    const la = pregatitLa();
    stare.textContent = la ? `✅ Pe acest dispozitiv, jocurile sunt descărcate (ultima dată: ${new Date(la).toLocaleString('ro-RO', { dateStyle: 'medium', timeStyle: 'short' })}).` : 'Jocurile nu au fost încă descărcate pe acest dispozitiv.';
  };
  scrie();
  const buton = h('button', { class: 'btn btn-primary', onclick: async () => {
    buton.disabled = true;
    bara.hidden = false;
    const ok = await pregateste(({ gata, total }) => total && ((bara.max = total), (bara.value = gata), (stare.textContent = `Se descarcă… ${gata} din ${total}`)));
    bara.hidden = true;
    buton.disabled = false;
    if (ok) scrie();
    else stare.textContent = navigator.onLine ? 'Nu am putut descărca acum. Încercați din nou.' : 'Aveți nevoie de internet ca să descărcați jocurile.';
  } }, '📥 Descarcă jocurile acum');
  return h('div', { class: 'stack' },
    h('p', { style: { margin: 0 } }, 'Dacă pică internetul în clasă, jocurile merg mai departe pe tablă. Pentru asta, deschideți platforma o dată cu internet pe calculatorul de la tablă: jocurile se descarcă singure, în fiecare zi (aproximativ 150 MB; pe telefon, doar cu butonul de mai jos).'),
    h('ul', { class: 'small', style: { margin: 0 } },
      h('li', {}, 'Merg clasele și jocurile deschise înainte pe acest calculator, cu întrebările lor.'),
      h('li', {}, 'Rezultatele, bănuții și XP-ul se salvează singure când revine internetul.'),
      h('li', {}, 'Rapoartele, temele și paginile noi au nevoie de internet.')),
    stare, bara, h('div', {}, buton));
}

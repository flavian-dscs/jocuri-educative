// 🎬 bara de jos a centrului demo (mutată din portal.js, ca pornirea portalului să rămână mică; se încarcă la nevoie).
import { h } from '../ui.js';
import { api } from './api.js';

/** u: { stare, B, t } din portal. */
export async function baraDemo({ stare, B, t }) {
  document.querySelector('.demo-bara')?.remove();
  if (!stare.org?.demo || !(stare.eu.user.is_superadmin || stare.eu.demo_admin)) return;
  let s;
  try { s = await api.get(`${B}/demo/stare`); } catch { return; }
  if (!s.activ || s.org.id !== stare.org.id) return;
  if (!document.querySelector('link[href="/css/demo-bara.css"]')) document.head.append(h('link', { rel: 'stylesheet', href: '/css/demo-bara.css' }));
  const curent = s.conturi.find((c) => c.id === s.eu);
  const mergiLa = async (url) => { try { if (window.caches) await caches.delete('je-api-v1'); } catch {} location.href = url; };
  const schimba = async (ev, id) => {
    const b = ev.currentTarget; // după await, ev.currentTarget e null: butonul se ține de la început
    b.disabled = true;
    try { mergiLa((await api.post(`${B}/demo/schimba`, { id })).url); }
    catch (e) { alert(e.message); b.disabled = false; }
  };
  const panou = h('div', { class: 'demo-panou', hidden: '' },
    h('div', { class: 'demo-cap' }, h('b', {}, t('🎬 Grădinița demo')), h('small', {}, t('Alegeți contul în care arătați grădinița. Copiii și părinții sunt inventați.'))),
    h('div', { class: 'demo-sectiune' }, h('div', { class: 'demo-titlu' }, t('La grădiniță')),
      ...s.conturi.map((c) => h('button', { class: `demo-cont${c === curent ? ' acum' : ''}`, type: 'button', onclick: (ev) => schimba(ev, c.id) }, h('b', {}, c.nume), h('span', {}, c.rol)))),
    s.parinti.length ? h('div', { class: 'demo-sectiune' }, h('div', { class: 'demo-titlu' }, 'Părinții (pagina lor, fără cont, se deschide într-o filă nouă)'),
      ...s.parinti.map((p) => h('a', { class: 'demo-cont', href: p.link, target: '_blank', rel: 'noopener' }, h('b', {}, p.nume), h('span', {}, p.rol)))) : null,
    h('div', { class: 'demo-jos' },
      h('button', { class: 'demo-actiune', type: 'button', onclick: async (ev) => {
        if (!confirm(t('Datele grădiniței demo se refac de la capăt. Ce s-a schimbat în timpul prezentării se pierde. Continuați?'))) return;
        const b = ev.currentTarget;
        b.disabled = true;
        try { await api.post(`${B}/demo`); mergiLa(B); } catch (e) { alert(e.message); b.disabled = false; }
      } }, '↻ Reîncarcă datele demo'),
      s.eu !== s.admin_id ? h('button', { class: 'demo-actiune demo-iesi', type: 'button', onclick: (ev) => schimba(ev, s.admin_id) }, 'Ieși din demo') : null));
  const buton = h('button', { class: 'demo-buton', type: 'button', 'aria-expanded': 'false', onclick: () => {
    const deschis = panou.hidden;
    panou.hidden = !deschis;
    buton.setAttribute('aria-expanded', String(deschis));
  } }, '🎬 ', h('span', {}, curent ? `${curent.nume} · ${curent.rol.split(' · ')[0]}` : 'Administratorul platformei'), ' ▾');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panou.hidden) buton.click(); });
  document.body.append(h('div', { class: 'demo-bara' }, panou, buton));
}

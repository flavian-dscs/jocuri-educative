// 📘 Pagina „Manualul aplicației”: căutare, capitole, articole pas cu pas și „Ce e nou”.
// Butonul „❔ Cum fac?” din bara de sus deschide articolele paginii curente (cumFac).
import { h, card, pageHead, modal } from '../ui.js';
import { CAPITOLE, ARTICOLE, NOUTATI, cauta, pentruPagina, dupaId, pentruParinti } from '../manual/index.js';
import { aratami } from '../arata-mi.js';
import { butonClip } from './clip-manual.js';

/** Text cu **îngroșat** → noduri (fără HTML din text). */
const text = (s) => String(s).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? h('b', {}, p) : p));

/** Adresa paginii unui articol, dacă o putem completa (școala o știm; clasa sau elevul, nu). */
function adresa(tipar, ctx) {
  if (!tipar || !tipar.includes(':orgId') || /:(?!orgId)\w+/.test(tipar) || !ctx.orgId) return tipar && !tipar.includes(':') ? tipar : null;
  return tipar.replace(':orgId', ctx.orgId);
}

export function articolEl(a, ctx = {}) {
  const unde = a.pagini.map((p) => adresa(p, ctx)).find(Boolean);
  return h('article', { class: 'manual-art', id: `art-${a.id}` },
    h('h3', {}, a.titlu),
    a.pasi.length ? h('ol', { class: 'manual-pasi' }, a.pasi.map((p) => h('li', {}, text(p)))) : null,
    a.note.length ? h('ul', { class: 'manual-note' }, a.note.map((n) => h('li', {}, text(n)))) : null,
    h('div', { class: 'manual-butoane' },
      // articolele pentru părinți sunt despre aplicația de acasă: acolo duce linkul, nu turul „Arată-mi”
      a.pasi.length && !pentruParinti(a) ? h('button', { class: 'btn btn-sm btn-primary', title: 'Vă duc pe pagină și vă arăt, pas cu pas, ce butoane să apăsați', onclick: () => aratami(a, ctx) }, '👉 Arată-mi') : null,
      a.pasi.length ? butonClip(a) : null,
      pentruParinti(a) ? h('a', { class: 'btn btn-sm', href: '/familie', target: '_blank', rel: 'noopener' }, '🏠 Aplicația pentru acasă') : null,
      unde && unde !== location.pathname ? h('a', { class: 'btn btn-sm', href: unde, 'data-link': '' }, '➡️ Deschide pagina') : null),
  );
}

/** Fereastra „❔ Cum fac?” pentru pagina pe care sunt. */
export function cumFac(tipar, ctx) {
  const lista = pentruPagina(tipar, ctx.rol, ctx.clasa ?? null);
  let m = null;
  const caut = h('input', { type: 'search', placeholder: 'Căutați în manual… (de ex. „cum adaug elevi”)', 'aria-label': 'Căutați în manual' });
  const rezultat = h('div', { class: 'stack' });
  const arata = (arts) => rezultat.replaceChildren(...(arts.length ? arts.slice(0, 8).map((a) => articolEl(a, ctx)) : [h('p', { class: 'muted' }, 'N-am găsit nimic. Scrieți altfel, sau întrebați-l pe Kooli, din colțul din dreapta jos.')]));
  caut.addEventListener('input', () => arata(caut.value.trim() ? cauta(caut.value, ctx.rol) : lista));
  arata(lista.length ? lista : []);
  if (!lista.length) rezultat.replaceChildren(h('p', { class: 'muted' }, 'Pentru pagina aceasta nu avem încă un articol. Căutați mai sus sau deschideți tot manualul.'));
  m = modal({
    title: '❔ Cum fac?',
    wide: true,
    body: h('div', { class: 'stack' }, caut, rezultat),
    actions: [h('a', { class: 'btn', href: '/manual', 'data-link': '', onclick: () => m?.close() }, '📘 Tot manualul')],
  });
  setTimeout(() => caut.focus(), 50);
  return m;
}

/** Rolul meu și școala, din starea aplicației. */
export const ctxManual = (state) => {
  const org = state.orgs?.find((o) => o.id === state.orgId) || state.orgs?.[0];
  return { rol: state.user?.is_superadmin ? null : org?.role || null, orgId: org?.id || null };
};

export async function manualPagina(state) {
  const ctx = ctxManual(state);
  const q = new URLSearchParams(location.search);
  const rol = ctx.rol;
  const caut = h('input', { type: 'search', class: 'manual-cauta', placeholder: 'Ce vreți să faceți? De ex. „cum adaug elevi”, „parola”, „plata cu ora”', 'aria-label': 'Căutați în manual', value: q.get('q') || '' });
  const rezultate = h('div', { class: 'stack' });
  const cuprins = h('div', { class: 'stack' });

  const deschis = q.get('a') && dupaId(q.get('a'));
  const capitol = (c) => {
    const ale = [...c.articole.filter((a) => !rol || a.roluri.includes(rol)), ...c.articole.filter((a) => rol && !a.roluri.includes(rol))];
    return card(`${c.titlu} (${c.articole.length})`,
      h('div', { class: 'manual-lista' }, ale.map((a) =>
        h('details', { class: 'manual-intrebare', open: deschis?.id === a.id || null },
          h('summary', {}, a.titlu, rol && !a.roluri.includes(rol) ? h('span', { class: 'muted small' }, ' · pentru alte roluri') : null),
          articolEl(a, ctx)))));
  };
  const noutati = card('🆕 Ce e nou', h('div', { class: 'stack' }, NOUTATI.map((n) => h('div', {}, h('b', {}, `Versiunea ${n.versiune}`), h('ul', {}, n.puncte.map((p) => h('li', {}, text(p))))))));
  cuprins.replaceChildren(...(deschis ? [h('div', { class: 'stack' }, card('Articolul căutat', articolEl(deschis, ctx)))] : []), ...CAPITOLE.map(capitol), noutati);

  let noteaza = null;
  const arata = () => {
    const t = caut.value.trim();
    history.replaceState(null, '', t ? `/manual?q=${encodeURIComponent(t)}` : '/manual');
    if (!t) {
      rezultate.replaceChildren();
      cuprins.hidden = false;
      return;
    }
    const gasite = cauta(t, rol);
    cuprins.hidden = true;
    clearTimeout(noteaza);
    // o căutare fără rezultat se notează (doar textul), după ce omul s-a oprit din scris
    if (!gasite.length) noteaza = setTimeout(() => fetch('/api/asistent/manual-negasit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q: t }) }).catch(() => {}), 2500);
    rezultate.replaceChildren(card(gasite.length ? `Rezultate (${gasite.length})` : 'Nu am găsit nimic',
      gasite.length
        ? h('div', { class: 'stack' }, gasite.slice(0, 15).map((a) => articolEl(a, ctx)))
        : h('p', { class: 'muted' }, 'Încercați alte cuvinte, sau întrebați-l pe Kooli, din colțul din dreapta jos. Ne puteți scrie și la contact@digitalitysmart.ro.')));
  };
  caut.addEventListener('input', arata);
  if (caut.value) arata();
  setTimeout(() => (deschis ? document.getElementById(`art-${deschis.id}`)?.scrollIntoView({ block: 'start' }) : caut.focus()), 80);
  // din Kooli: „👉 Arată-mi” deschide direct turul articolului
  if (deschis && q.get('arata') === '1' && !pentruParinti(deschis)) setTimeout(() => aratami(deschis, ctx), 150);

  return h('div', { class: 'manual' },
    pageHead('📘 Manualul aplicației', { sub: `${ARTICOLE.length} de articole, pas cu pas. Pe orice pagină, butonul „❔ Cum fac?” de sus vă arată articolele paginii respective, „👉 Arată-mi” vă duce pe pagină și luminează butoanele de apăsat, iar la articolele importante „▶️ Vezi clipul” vă arată pașii într-un clip scurt.` }),
    caut,
    rezultate,
    cuprins);
}

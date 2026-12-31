// 📘 Manualul grădiniței / after-school-ului în portal (B/ajutor, „❔ Cum fac?”): căutare, articolele rolului întâi,
// „🆕 Ce e nou” (doar citit din public/js/noutati-date.mjs, pe produs) și Kooli, asistentul din colț (testarea v140, J04).
// Se încarcă la nevoie (nu la pornirea portalului). Articolele vin din portal.js (art-gradinita.js / art-after-school.js).
import { h } from '../ui.js';
import { ceENou, faCautare, SINONIME_CENTRU } from '../manual/cautare.mjs';

const fmt = (t) => String(t).split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? h('b', {}, x) : x));

/** Un articol: titlul se deschide în jos cu pașii și notele. */
function articolEl(a, { deschis = false, altRol = false } = {}) {
  return h('details', { class: 'g-card g-articol', id: a.id, open: deschis || null },
    h('summary', {}, h('b', {}, a.titlu), altRol ? h('span', { class: 'g-muted g-mic' }, ' · pentru alt rol') : null),
    a.pasi.length ? h('ol', {}, ...a.pasi.map((p) => h('li', {}, ...fmt(p)))) : null,
    a.note.length ? h('ul', { class: 'g-note' }, ...a.note.map((p) => h('li', {}, ...fmt(p)))) : null);
}


/** Pagina manualului. u: uneltele portalului (stare, B, pagina, link, card…); AS: after-school. */
export async function ajutorPagina(articole, u, AS) {
  const { stare, B, pagina, link, card, t } = u;
  const rol = stare.info.gradinita.role;
  const admin = stare.eu.user.is_superadmin;
  const ale = admin ? articole : articole.filter((a) => a.roluri.includes(rol));
  const cauta = faCautare(articole, SINONIME_CENTRU);
  const q = new URLSearchParams(location.search);
  const deschis = q.get('a') && articole.find((a) => a.id === q.get('a'));
  const produs = AS ? 'afterSchool' : 'gradinita';
  const { NOI } = await import('../noutati-date.mjs');
  const noutati = ceENou(NOI, produs);

  const caut = h('input', { type: 'search', class: 'g-manual-cauta', placeholder: AS ? 'Ce vreți să faceți? De ex. „cum notez sosirea”, „tema”, „plata”' : 'Ce vreți să faceți? De ex. „cum notez prezența”, „meniul”, „linkul părinților”', 'aria-label': 'Căutați în manual', value: q.get('q') || '' });
  const rezultate = h('div', { class: 'g-manual-rez' });
  const cuprins = h('div', {},
    deschis ? h('div', {}, h('h2', { class: 'g-manual-cap' }, 'Articolul căutat'), articolEl(deschis, { deschis: true, altRol: !admin && !deschis.roluri.includes(rol) })) : null,
    h('h2', { class: 'g-manual-cap' }, `Pentru dumneavoastră (${ale.length})`),
    ...ale.filter((a) => a !== deschis).map((a) => articolEl(a)),
    noutati.length ? card('🆕 Ce e nou', ...noutati.map((n) => h('div', { class: 'g-noutate' }, h('b', {}, `Versiunea ${n.versiune}`), n.data ? h('span', { class: 'g-muted' }, ` · ${n.data}`) : null, h('ul', {}, ...n.puncte.map((p) => h('li', {}, ...fmt(p))))))) : null);
  const arata = () => {
    const text = caut.value.trim();
    history.replaceState(null, '', text ? `${B}/ajutor?q=${encodeURIComponent(text)}` : `${B}/ajutor`);
    if (!text) { rezultate.replaceChildren(); cuprins.hidden = false; return; }
    const gasite = cauta(text, admin ? null : rol);
    cuprins.hidden = true;
    rezultate.replaceChildren(
      h('h2', { class: 'g-manual-cap' }, gasite.length ? `Rezultate (${gasite.length})` : 'Nu am găsit nimic'),
      ...(gasite.length
        ? gasite.slice(0, 15).map((a, i) => articolEl(a, { deschis: i === 0, altRol: !admin && !a.roluri.includes(rol) }))
        : [h('p', { class: 'g-muted' }, 'Încercați alte cuvinte, sau întrebați-l pe Kooli, din colțul din dreapta jos. Ne puteți scrie și la contact@digitalitysmart.ro.')]));
  };
  caut.addEventListener('input', arata);
  pagina(
    h('div', { class: 'g-titlu' }, link('← Prima pagină', B, 'g-inapoi'), h('h1', {}, '❔ Cum fac?'),
      h('p', { class: 'g-muted' }, t(`📘 Manualul grădiniței: ${articole.length} de articole, pas cu pas. Căutați mai jos sau întrebați-l pe Kooli, din colțul din dreapta jos.`))),
    caut,
    rezultate,
    cuprins);
  if (caut.value) arata();
  setTimeout(() => (deschis ? document.getElementById(deschis.id)?.scrollIntoView({ block: 'start' }) : null), 80);
}

/** 💬 Kooli, asistentul pentru adulți (același ca în portalul școlii), cu manualul produsului. */
export async function pornesteKooli(AS, B) {
  const { asistent } = await import('../asistent.js');
  asistent({ public: AS ? 'after_school' : 'gradinita', manual: `${B}/ajutor` }).arata(true);
}

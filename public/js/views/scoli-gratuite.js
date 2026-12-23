// 🎁 Pentru noi (administratorul platformei): școlile înscrise gratuit, cu persoanele de contact.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, fmtDate, fmtNum, link } from '../ui.js';

export async function scoliGratuitePagina() {
  const d = await api.get('/platform/scoli-gratuite');
  const active = d.scoli.filter((s) => s.zile > 0);
  const persoana = (p) => h('div', { class: 'sg-persoana' },
    h('b', {}, p.name), h('span', { class: 'muted small' }, ` · ${p.role === 'director' ? 'administratorul școlii' : 'intrat cu linkul colegului'}${p.functie ? ` · ${p.functie}` : ''}`),
    h('div', { class: 'small' },
      h('a', { href: `mailto:${p.email}` }, p.email), p.confirmat ? ' ✅' : h('span', { class: 'muted', title: 'Emailul nu e încă confirmat' }, ' (neconfirmat)'),
      p.phone ? [' · ', h('a', { href: `tel:${p.phone}` }, p.phone)] : null));
  return h('div', {},
    pageHead('🎁 Școli înscrise gratuit', {
      sub: `${d.pornit ? 'Înscrierea e pornită.' : 'Înscrierea e oprită (pornește la lansare: SCOLI_GRATUIT=da).'} Lista școlilor: ${d.lista ? `${fmtNum(d.lista)} școli${d.actualizata ? `, actualizată pe ${fmtDate(d.actualizata)}` : ''}` : 'neîncărcată încă (scripts/scoli-import.mjs)'}.`,
      actions: [h('a', { class: 'btn', href: '/api/platform/scoli-gratuite.csv', download: '' }, '⬇️ Export pentru Excel')],
    }),
    h('div', { class: 'tiles' },
      tile('Școli înscrise', fmtNum(d.scoli.length)),
      tile('În perioada gratuită', fmtNum(active.length)),
      tile('Se termină în 3 zile', fmtNum(active.filter((s) => s.zile <= 3).length)),
      tile('De verificat', fmtNum(d.scoli.filter((s) => s.de_verificat).length), 'școli care nu erau în listă')),
    card(null, table([
      { label: 'Școala', render: (s) => h('div', {}, link(`/platforma/scoli/${s.id}`, s.name), h('div', { class: 'muted small' }, `${s.city || ''}, ${s.county || ''}${s.siiir ? ` · SIIIR ${s.siiir}` : ''}`), s.de_verificat ? h('span', { class: 'badge warn' }, 'de verificat') : null) },
      { label: 'Persoane de contact', render: (s) => h('div', { class: 'stack' }, s.persoane.map(persoana)) },
      { label: 'Înscrisă', render: (s) => fmtDate(s.gratuit_la) },
      { label: 'Gratuit până pe', render: (s) => h('div', {}, s.ends_on ? fmtDate(s.ends_on) : '—', h('div', { class: `small ${s.zile <= 3 ? 'text-warn' : 'muted'}` }, s.zile > 0 ? (s.zile === 1 ? 'ultima zi' : `încă ${s.zile} zile`) : 'încheiată')) },
      { label: 'Învățători', class: 'num', render: (s) => `${s.invatatori} / ${s.max_teachers ?? '—'}` },
      { label: 'Elevi', class: 'num', render: (s) => `${s.elevi} / ${s.max_students ?? '—'}` },
    ], d.scoli, { empty: 'Nicio școală înscrisă încă.' })));
}

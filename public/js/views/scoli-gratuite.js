// 🎁 Pentru noi (administratorul platformei): școlile înscrise gratuit, cu persoanele de contact.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, fmtDate, fmtNum, link, formModal, toast } from '../ui.js';

export async function scoliGratuitePagina({ refresh } = {}) {
  const d = await api.get('/platform/scoli-gratuite');
  const active = d.scoli.filter((s) => s.zile > 0);
  const persoana = (p) => h('div', { class: 'sg-persoana' },
    h('b', {}, p.name), h('span', { class: 'muted small' }, ` · ${p.role === 'director' ? 'administratorul școlii' : 'intrat cu linkul colegului'}${p.functie ? ` · ${p.functie}` : ''}`),
    h('div', { class: 'small' },
      h('a', { href: `mailto:${p.email}` }, p.email), p.confirmat ? ' ✅' : h('span', { class: 'muted', title: 'Emailul nu e încă confirmat' }, ' (neconfirmat)'),
      p.phone ? [' · ', h('a', { href: `tel:${p.phone}` }, p.phone)] : null));
  return h('div', {},
    pageHead('🎁 Școli înscrise gratuit', {
      sub: `${d.pornit ? 'Înscrierea e pornită.' : 'Înscrierea e oprită (pornește singură la lansare).'}${d.comutator === 'render' ? ' Comutatorul e pe Render (SCOLI_GRATUIT).' : ''} Lista școlilor: ${d.lista ? `${fmtNum(d.lista)} școli${d.actualizata ? `, actualizată pe ${fmtDate(d.actualizata)}` : ''}` : 'neîncărcată încă (scripts/scoli-import.mjs)'}. Până la ${d.max_invatatori} învățători pe școală; „de sunat” de la ${d.de_sunat_de_la} învățători, o clasă plină sau ultima săptămână.`,
      actions: [
        d.comutator === 'render' ? null : h('button', { class: `btn ${d.pornit ? '' : 'btn-primary'}`, type: 'button', onclick: async (e) => {
          e.target.disabled = true;
          try {
            await api.post('/platform/scoli-gratuite/pornit', { pornit: !d.pornit });
            toast(d.pornit ? 'Înscrierea gratuită e oprită.' : 'Înscrierea gratuită e pornită: pagina „Încercați gratuit” e deschisă.');
            refresh?.();
          } catch (ex) {
            toast(ex.message, 'error');
            e.target.disabled = false;
          }
        } }, d.pornit ? '⏸️ Oprește înscrierea' : '▶️ Pornește înscrierea'),
        h('a', { class: 'btn', href: '/api/platform/scoli-gratuite.csv', download: '' }, '⬇️ Export pentru Excel'),
      ],
    }),
    h('div', { class: 'tiles' },
      tile('Școli înscrise', fmtNum(d.scoli.length)),
      tile('În perioada gratuită', fmtNum(active.length)),
      tile('📞 De sunat', fmtNum(d.scoli.filter((s) => s.de_sunat).length), 'școli care cresc sau se apropie de final'),
      tile('Se termină în 3 zile', fmtNum(active.filter((s) => s.zile <= 3).length)),
      tile('De verificat', fmtNum(d.scoli.filter((s) => s.de_verificat).length), 'școli care nu erau în listă')),
    card(null, table([
      { label: 'Școala', render: (s) => h('div', {}, link(`/platforma/scoli/${s.id}`, s.name), h('div', { class: 'muted small' }, `${s.city || ''}, ${s.county || ''}${s.siiir ? ` · SIIIR ${s.siiir}` : ''}`), s.de_verificat ? h('span', { class: 'badge warn' }, 'de verificat') : null) },
      { label: 'Persoane de contact', render: (s) => h('div', { class: 'stack' }, s.persoane.map(persoana)) },
      { label: 'Înscrisă', render: (s) => fmtDate(s.gratuit_la) },
      { label: 'Gratuit până pe', render: (s) => h('div', {}, s.ends_on ? fmtDate(s.ends_on) : '—', h('div', { class: `small ${s.zile <= 3 ? 'text-warn' : 'muted'}` }, s.zile > 0 ? (s.zile === 1 ? 'ultima zi' : `încă ${s.zile} zile`) : 'încheiată')) },
      { label: 'Învățători', class: 'num', render: (s) => s.platita ? h('span', {}, `${s.invatatori}`, h('div', { class: 'small muted' }, 'licență plătită')) : `${s.invatatori} / ${d.max_invatatori}` },
      { label: 'Elevi', class: 'num', render: (s) => `${s.elevi} / ${s.max_students ?? '—'}` },
      { label: 'Echipa', render: (s) => contact(s, refresh) },
    ], [...d.scoli].sort((a, b) => b.de_sunat - a.de_sunat), { empty: 'Nicio școală înscrisă încă.' })));
}

/** „Am sunat”: notița echipei; școala nu mai apare „de sunat”. */
function contact(s, refresh) {
  const noteaza = () => formModal({
    title: `📞 ${s.name}`,
    intro: h('p', { class: 'muted' }, 'Ce ați vorbit (rămâne doar pentru echipă). Școala nu mai apare „de sunat”.'),
    fields: [{ name: 'nota', label: 'Notița', type: 'textarea', value: s.nota_contact || '', placeholder: 'De ex.: le place, vor ofertă pentru 8 clase; revin în septembrie.' }],
    submitLabel: 'Salvează',
    onSubmit: async (v, m) => {
      await api.post(`/platform/scoli-gratuite/${s.id}/contact`, { nota: v.nota });
      m.close();
      refresh?.();
    },
  });
  return h('div', { class: 'stack', style: { minWidth: '150px' } },
    s.de_sunat ? h('span', { class: 'badge warn' }, '📞 de sunat') : null,
    s.contactat_la ? h('div', { class: 'small' }, `✅ sunată pe ${fmtDate(s.contactat_la)}`, s.nota_contact ? h('div', { class: 'muted' }, s.nota_contact) : null) : null,
    h('div', { class: 'actions' },
      h('button', { class: 'btn btn-sm', type: 'button', onclick: noteaza }, s.contactat_la ? '✏️ Notița' : '📞 Am sunat'),
      s.contactat_la ? h('button', { class: 'btn btn-sm', type: 'button', title: 'Școala apare din nou „de sunat”', onclick: async () => {
        await api.post(`/platform/scoli-gratuite/${s.id}/contact`, { sterge: true });
        refresh?.();
      } }, '↺') : null));
}

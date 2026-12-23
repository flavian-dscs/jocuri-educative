// 🗂️ Biroul școlii și ⏱️ pontajul: paginile conturilor de secretariat, contabilitate și personal de proiect
// (fără clase, elevi, jocuri sau lecții). Pontajul îl folosesc și profesorii (de exemplu, în proiectul PRIMII).
import { api } from '../api.js';
import { h, card, tile, table, pageHead, toast, confirmModal, fmtNum, fmtDate, ROLE_LABEL, LICENSE_LABEL } from '../ui.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const ore = (n) => `${String(Math.round(n * 100) / 100).replace('.', ',')} ${n === 1 ? 'oră' : 'ore'}`;

/** Biroul școlii: licența, cifrele școlii, folosirea platformei (fără nume de elevi) și scurtături. */
export async function birouPagina({ params }) {
  const orgId = params.orgId;
  const info = await api.get(`/orgs/${orgId}`);
  const personalRapoarte = ['secretariat', 'contabilitate', 'director', 'superadmin'].includes(info.role);
  const [u, m] = await Promise.all([
    personalRapoarte ? api.get(`/orgs/${orgId}/usage?days=30`).catch(() => null) : null,
    api.get(`/orgs/${orgId}/members`).catch(() => ({ members: [] })),
  ]);
  const lic = info.license?.license;
  const [stareText, stareCls] = LICENSE_LABEL[info.license?.status] || ['Fără licență', 'bad'];
  const zile = Array.isArray(u?.usage) ? u.usage : u?.usage?.days || u?.usage?.perDay || [];
  const sesiuni = u ? (u.usage?.totals?.sessions ?? zile.reduce((t, z) => t + (z.sessions || 0), 0)) : null;
  const membri = m.members.filter((x) => x.active !== 0);
  return h('div', {},
    pageHead('🗂️ Biroul școlii', { sub: `${info.org.name} · ${ROLE_LABEL[info.role] || ''}. Aici găsiți licența, cifrele școlii, pontajul și documentele.` }),
    h('div', { class: 'tiles' },
      tile('Licența', h('span', { class: `badge ${stareCls}` }, stareText), lic ? `până pe ${fmtDate(lic.ends_on)}` : null),
      tile('Elevi', fmtNum(info.counts.students), lic ? `din ${fmtNum(lic.max_students)} permiși` : null),
      tile('Clase', fmtNum(info.counts.classes)),
      tile('Profesori', fmtNum(info.counts.teachers), lic ? `licența permite ${fmtNum(lic.max_teachers)}` : null),
      sesiuni != null ? tile('Ore de joc la clasă', fmtNum(sesiuni), 'sesiuni în ultimele 30 de zile') : null),
    h('div', { class: 'actions', style: { margin: '12px 0' } },
      h('a', { class: 'btn btn-primary', href: `/scoala/${orgId}/pontaj`, 'data-link': '' }, '⏱️ Pontajul'),
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/plata-cu-ora`, 'data-link': '' }, '🕐 Plata cu ora') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/alop`, 'data-link': '' }, '🧾 ALOP și CFP') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/cab`, 'data-link': '' }, '📑 Bugetul și CAB') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/opme`, 'data-link': '' }, '💸 Plăți (OPME)') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/forexebug`, 'data-link': '' }, '📅 Forexebug') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/salarii`, 'data-link': '' }, '💶 Salarii (EduSAL)') : null,
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/rapoarte`, 'data-link': '' }, '📊 Rapoarte') : null,
      h('a', { class: 'btn', href: `/scoala/${orgId}/documente`, 'data-link': '' }, '📁 Documentele proiectului')),
    u && u.topClasses.length
      ? card('Cele mai active clase (30 de zile)', table([{ label: 'Clasa', render: (c) => c.name }, { label: 'Sesiuni', class: 'num', render: (c) => fmtNum(c.sessions) }], u.topClasses))
      : null,
    card('Personalul școlii în platformă',
      membri.length
        ? table([
            { label: 'Nume', render: (x) => h('div', {}, h('b', {}, x.name), x.email ? h('div', { class: 'muted small' }, x.email) : null) },
            { label: 'Rol', render: (x) => ROLE_LABEL[x.role] || x.role },
            { label: 'Telefon', render: (x) => (x.phone ? h('a', { href: `tel:${x.phone}` }, x.phone) : '') },
          ], membri)
        : h('div', { class: 'empty' }, 'Nimeni încă.')),
    h('p', { class: 'muted small' }, 'Contul dumneavoastră nu are acces la clase, elevi, jocuri sau lecții. Pentru alte rapoarte, scrieți-ne la ', h('a', { href: 'mailto:contact@digitalitysmart.ro' }, 'contact@digitalitysmart.ro'), '.'),
  );
}

/** Pontajul: orele mele pe luna aleasă și, pentru cine are dreptul, pontajul tuturor (cu export pentru Excel). */
export async function pontajPagina({ params, refresh }) {
  const orgId = params.orgId;
  const luna = new URLSearchParams(location.search).get('luna') || '';
  const d = await api.get(`/orgs/${orgId}/pontaj${luna ? `?luna=${luna}` : ''}`);
  const mergiLa = (l) => {
    history.replaceState(null, '', `${location.pathname}?luna=${l}`);
    refresh();
  };
  const plus = (l, n) => {
    const dt = new Date(Date.UTC(Number(l.slice(0, 4)), Number(l.slice(5, 7)) - 1 + n, 1));
    return dt.toISOString().slice(0, 7);
  };
  const zi = h('input', { type: 'date', name: 'zi', required: true, max: d.azi, value: d.luna === d.azi.slice(0, 7) ? d.azi : `${d.luna}-01` });
  const nrOre = h('input', { type: 'number', name: 'ore', required: true, min: '0.25', max: '12', step: '0.25', value: '2', inputmode: 'decimal', style: { maxWidth: '110px' } });
  const activitate = h('input', { name: 'activitate', required: true, maxlength: 200, placeholder: 'de ex. Activitate remedială, clasa a II-a A' });
  const err = h('div', { class: 'form-error', role: 'alert' });
  const form = h('form', { class: 'form pontaj-form' },
    h('div', { class: 'field-row' },
      h('label', { class: 'field' }, h('span', {}, 'Ziua'), zi),
      h('label', { class: 'field' }, h('span', {}, 'Ore'), nrOre)),
    h('label', { class: 'field' }, h('span', {}, 'Activitatea'), activitate),
    err,
    h('button', { class: 'btn btn-primary', type: 'submit' }, '+ Adaugă orele'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    try {
      await api.post(`/orgs/${orgId}/pontaj`, { zi: zi.value, ore: nrOre.value, activitate: activitate.value });
      toast('Orele au fost trecute în pontaj.');
      mergiLa(zi.value.slice(0, 7));
    } catch (ex) {
      err.textContent = ex.message;
    }
  });
  const sterge = async (x) => {
    if (!(await confirmModal({ title: 'Ștergeți rândul?', message: `${fmtDate(x.zi)} · ${ore(x.ore)} · ${x.activitate}`, confirmLabel: 'Șterge', danger: true }))) return;
    await api.del(`/orgs/${orgId}/pontaj/${x.id}`);
    refresh();
  };
  const totalEu = d.eu.reduce((t, x) => t + x.ore, 0);
  return h('div', {},
    pageHead('⏱️ Pontaj', {
      sub: 'Treceți orele lucrate în fiecare zi, cu activitatea. Se pot completa ultimele două luni.',
      actions: [
        h('button', { class: 'btn', onclick: () => mergiLa(plus(d.luna, -1)) }, '‹'),
        h('b', { style: { alignSelf: 'center', minWidth: '140px', textAlign: 'center' } }, numeLuna(d.luna)),
        h('button', { class: 'btn', disabled: d.luna >= d.azi.slice(0, 7), onclick: () => mergiLa(plus(d.luna, 1)) }, '›'),
      ],
    }),
    card('Adaug ore', form),
    card(`Orele mele în ${numeLuna(d.luna)}: ${ore(totalEu)}`,
      d.eu.length
        ? table([
            { label: 'Ziua', render: (x) => fmtDate(x.zi) },
            { label: 'Ore', class: 'num', render: (x) => ore(x.ore) },
            { label: 'Activitatea', render: (x) => x.activitate },
            { label: '', render: (x) => h('button', { class: 'btn btn-sm', type: 'button', title: 'Șterge', onclick: () => sterge(x) }, '🗑️') },
          ], d.eu)
        : h('div', { class: 'empty' }, 'Încă nu ați trecut ore în luna aceasta.')),
    d.vede_tot
      ? card(`Pontajul tuturor · ${numeLuna(d.luna)}`,
          d.persoane.length
            ? table([
                { label: 'Persoana', render: (p) => h('details', {}, h('summary', {}, h('b', {}, p.nume), h('span', { class: 'muted small' }, ` · ${ROLE_LABEL[p.rol] || ''}`)),
                    h('ul', { class: 'small' }, p.intrari.map((x) => h('li', {}, `${fmtDate(x.zi)} · ${ore(x.ore)} · ${x.activitate}`)))) },
                { label: 'Zile', class: 'num', render: (p) => fmtNum(p.zile) },
                { label: 'Total', class: 'num', render: (p) => ore(p.ore) },
              ], d.persoane)
            : h('div', { class: 'empty' }, 'Nimeni nu a trecut ore în luna aceasta.'),
          [h('a', { class: 'btn btn-sm', href: `/api/orgs/${orgId}/pontaj.csv?luna=${d.luna}`, download: `pontaj-${d.luna}.csv` }, '⬇️ Export pentru Excel'),
            h('a', { class: 'btn btn-sm', href: `/scoala/${orgId}/rapoarte?tip=proiect`, 'data-link': '' }, '📊 Raportul proiectului')])
      : null,
  );
}

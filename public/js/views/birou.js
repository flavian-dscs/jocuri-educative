// 🗂️ Biroul școlii și ⏱️ pontajul: paginile conturilor de secretariat, contabilitate și personal de proiect
// (fără clase, elevi, jocuri sau lecții). Pontajul îl folosesc și profesorii (de exemplu, în proiectul PRIMII).
// Directorul semnează pontajul pe persoane și luni (✍️, semnătură internă); 🗄️ Documentele biroului: pe categorii și luni.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, toast, confirmModal, formModal, fmtNum, fmtDate, fmtDateTime, ROLE_LABEL, LICENSE_LABEL } from '../ui.js';
import { dosarAchizitie } from './licente.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const ore = (n) => `${String(Math.round(n * 100) / 100).replace('.', ',')} ${n === 1 ? 'oră' : 'ore'}`;

/** Biroul școlii: licența, cifrele școlii, folosirea platformei (fără nume de elevi) și scurtături. */
export async function birouPagina({ params }) {
  const orgId = params.orgId;
  const info = await api.get(`/orgs/${orgId}`);
  // C-22: profesorii (și învățătorii) au din birou doar pontajul și plata cu ora; restul e al conducerii și al personalului
  if (info.role === 'profesor' && !info.gradinita) return birouProfesor(orgId, info);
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
  // registrul de intrări-ieșiri: termenele care se apropie apar aici (doar directorul și secretariatul)
  const secretariat = ['secretariat', 'director', 'superadmin'].includes(info.role);
  const reg = secretariat ? await api.get(`/orgs/${orgId}/registru`).catch(() => null) : null;
  // 🧸 grădinița de stat folosește același birou: copiii, grupele și educatoarele în loc de elevi, clase și profesori
  const gr = info.gradinita;
  return h('div', {},
    pageHead(gr ? '🗂️ Biroul grădiniței' : '🗂️ Biroul școlii', { sub: gr
      ? `${info.org.name} · ${ROLE_LABEL[info.role] || ''}. Aici găsiți pontajul, registrul, documentele și contabilitatea (ALOP, CAB, OPME, Forexebug, EduSAL), ca la școală.`
      : `${info.org.name} · ${ROLE_LABEL[info.role] || ''}. Aici găsiți licența, cifrele școlii, pontajul și documentele.` }),
    gr
      ? h('div', { class: 'tiles' },
          tile('Copii', fmtNum(gr.copii), 'înscriși în portalul grădiniței'),
          tile('Grupe', fmtNum(gr.grupe)),
          tile('Educatoare', fmtNum(gr.educatoare)),
          tile('Personal în platformă', fmtNum(membri.length)))
      : h('div', { class: 'tiles' },
      tile('Licența', h('span', { class: `badge ${stareCls}` }, stareText), lic ? `până pe ${fmtDate(lic.ends_on)}` : null),
      tile('Elevi', fmtNum(info.counts.students), lic ? `din ${fmtNum(lic.max_students)} permiși` : null),
      tile('Clase', fmtNum(info.counts.classes)),
      tile('Profesori', fmtNum(info.counts.teachers), lic ? `licența permite ${fmtNum(lic.max_teachers)}` : null),
      sesiuni != null ? tile('Ore de joc la clasă', fmtNum(sesiuni), 'sesiuni în ultimele 30 de zile') : null),
    gr ? h('div', { class: 'actions', style: { margin: '12px 0 0' } }, h('a', { class: 'btn', href: '/gradinita' }, '🧸 Înapoi în portalul grădiniței')) : null,
    // scurtăturile, în aceleași grupuri ca meniul: 🗂️ Biroul școlii și 💼 Contabilitate
    h('div', { class: 'actions', style: { margin: '12px 0 8px' } },
      h('b', { class: 'muted small' }, gr ? '🗂️ Biroul grădiniței:' : '🗂️ Biroul școlii:'),
      h('a', { class: 'btn btn-primary', href: `/scoala/${orgId}/pontaj`, 'data-link': '' }, '⏱️ Pontajul'),
      info.role !== 'proiect' ? h('a', { class: 'btn', href: `/scoala/${orgId}/documente-birou`, 'data-link': '' }, '🗄️ Documentele biroului') : null,
      secretariat ? h('a', { class: 'btn', href: `/scoala/${orgId}/registru`, 'data-link': '' }, '📒 Registrul de intrări-ieșiri') : null,
      secretariat && !gr ? h('a', { class: 'btn', href: `/scoala/${orgId}/adeverinte-elevi`, 'data-link': '' }, '📄 Adeverințe pentru elevi') : null,
      gr ? null : h('a', { class: 'btn', href: `/scoala/${orgId}/documente`, 'data-link': '' }, '📁 Documentele proiectului')),
    info.role !== 'proiect'
      ? h('div', { class: 'actions', style: { margin: '0 0 12px' } },
          h('b', { class: 'muted small' }, '💼 Contabilitate:'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/plata-cu-ora`, 'data-link': '' }, '🕐 Plata cu ora'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/alop`, 'data-link': '' }, '🧾 ALOP și CFP'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/cab`, 'data-link': '' }, '📑 Bugetul și CAB'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/opme`, 'data-link': '' }, '💸 Plăți (OPME)'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/forexebug`, 'data-link': '' }, '📅 Forexebug'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/salarii`, 'data-link': '' }, '💶 Salarii (EduSAL)'),
          h('a', { class: 'btn', href: `/scoala/${orgId}/rapoarte`, 'data-link': '' }, '📊 Rapoarte'))
      : null,
    // 📦 C-N1: directorul și contabilitatea (școala; grădinița de stat: varianta pentru primărie)
    ['director', 'contabilitate', 'superadmin'].includes(info.role) && !(gr && info.org.privat) ? card(null, dosarAchizitie(orgId, { primarie: !!gr })) : null,
    reg && reg.termene.length
      ? card('⏰ Termene din registru', table([
          { label: 'Nr.', render: (t) => t.numar },
          { label: 'De la', render: (t) => t.emitent },
          { label: 'Conținutul', render: (t) => t.continut },
          { label: 'Repartizat', render: (t) => t.repartizat || '—' },
          { label: 'Termen', render: (t) => h('span', { class: t.depasit ? 'reg-depasit' : '' }, `${fmtDate(t.termen)}${t.depasit ? ' (a trecut)' : ''}`) },
        ], reg.termene), [h('a', { class: 'btn btn-sm', href: `/scoala/${orgId}/registru`, 'data-link': '' }, '📒 Registrul')])
      : null,
    !gr && ['director', 'secretariat', 'contabilitate', 'superadmin'].includes(info.role) ? structuriCard(orgId) : null,
    !gr && u && u.topClasses.length
      ? card('Cele mai active clase (30 de zile)', table([{ label: 'Clasa', render: (c) => c.name }, { label: 'Sesiuni', class: 'num', render: (c) => fmtNum(c.sessions) }], u.topClasses))
      : null,
    card(gr ? 'Personalul grădiniței în platformă' : 'Personalul școlii în platformă',
      membri.length
        ? table([
            { label: 'Nume', render: (x) => h('div', {}, h('b', {}, x.name), x.email ? h('div', { class: 'muted small' }, x.email) : null) },
            { label: 'Rol', render: (x) => (gr && x.role === 'profesor' ? 'Educatoare' : ROLE_LABEL[x.role] || x.role) },
            { label: 'Telefon', render: (x) => (x.phone ? h('a', { href: `tel:${x.phone}` }, x.phone) : '') },
          ], membri)
        : h('div', { class: 'empty' }, 'Nimeni încă.')),
    gr || ['director', 'superadmin'].includes(info.role) ? null : h('p', { class: 'muted small' }, 'Contul dumneavoastră nu are acces la clase, elevi, jocuri sau lecții. Pentru alte rapoarte, scrieți-ne la ', h('a', { href: 'mailto:contact@digitalitysmart.ro' }, 'contact@digitalitysmart.ro'), '.'),
  );
}

/** Biroul văzut de un profesor (deschis după adresă: nu e în meniul lui): doar ce îl privește, fără pagini închise. */
function birouProfesor(orgId, info) {
  return h('div', {},
    pageHead('🗂️ Biroul școlii', { sub: `${info.org.name} · ${ROLE_LABEL[info.role] || ''}. De aici completați pontajul și vedeți plata cu ora. Restul biroului (registrul, documentele, contabilitatea) îl folosesc conducerea și secretariatul.` }),
    h('div', { class: 'actions', style: { margin: '12px 0 8px' } },
      h('a', { class: 'btn btn-primary', href: `/scoala/${orgId}/pontaj`, 'data-link': '' }, '⏱️ Pontajul'),
      h('a', { class: 'btn', href: `/scoala/${orgId}/plata-cu-ora`, 'data-link': '' }, '🕐 Plata cu ora'),
      h('a', { class: 'btn', href: `/scoala/${orgId}/clasele-mele`, 'data-link': '' }, '⭐ Clasele mele')));
}

/** 🧸 Grădinițele-structură ale școlii: le văd directorul, secretariatul și contabilitatea; directorul le leagă cu codul primit. */
function structuriCard(orgId) {
  const loc = h('div');
  const desen = async () => {
    const d = await api.get(`/orgs/${orgId}/structuri`).catch(() => null);
    if (!d?.deschis) return loc.replaceChildren();
    const err = h('div', { class: 'form-error', role: 'alert' });
    const cod = h('input', { name: 'cod', required: true, maxlength: 14, placeholder: 'GR-XXXX-XXXX', autocomplete: 'off', style: { maxWidth: '180px', textTransform: 'uppercase' } });
    const form = h('form', { class: 'actions', onsubmit: async (e) => {
      e.preventDefault();
      err.textContent = '';
      try {
        const r = await api.post(`/orgs/${orgId}/structuri`, { cod: cod.value });
        toast(`${r.gradinita.name} este acum structură a școlii.`);
        desen();
      } catch (ex) { err.textContent = ex.message; }
    } }, cod, h('button', { class: 'btn btn-primary', type: 'submit' }, '🔗 Leagă grădinița'));
    loc.replaceChildren(card('🧸 Grădinițele-structură', h('div', {},
      h('p', { class: 'muted small' }, 'Grădinițele arondate școlii. Directorul, secretariatul și contabilitatea școlii intră în portalul lor din acest cont, cu același rol: grupele, prezența, porțiile și hrana pe lună.'),
      d.structuri.length
        ? table([
            { label: 'Grădinița', render: (g) => h('div', {}, h('b', {}, g.name), g.city ? h('div', { class: 'muted small' }, g.city) : null) },
            { label: 'Grupe', class: 'num', render: (g) => fmtNum(g.grupe) },
            { label: 'Copii', class: 'num', render: (g) => fmtNum(g.copii) },
            { label: '', render: (g) => h('div', { class: 'actions' },
              h('a', { class: 'btn btn-sm btn-primary', href: `/gradinita?org=${g.id}` }, '🧸 Deschide portalul'),
              d.poate_lega ? h('button', { class: 'btn btn-sm', onclick: async () => {
                if (!(await confirmModal({ title: 'Desfaceți legătura?', message: `Oamenii școlii nu mai intră în portalul grădiniței ${g.name}. Datele grădiniței rămân.`, confirmLabel: 'Desface', danger: true }))) return;
                try { await api.del(`/orgs/${orgId}/structuri/${g.id}`); toast('Legătura a fost desfăcută.'); desen(); } catch (ex) { toast(ex.message); }
              } }, 'Desface') : null) },
          ], d.structuri)
        : h('div', { class: 'empty' }, 'Nicio grădiniță legată încă.'),
      d.poate_lega
        ? h('div', { style: { marginTop: '12px' } },
            h('b', {}, 'Leagă o grădiniță'),
            h('p', { class: 'muted small' }, 'Cereți directorului grădiniței codul de legare: îl vede în portalul grădiniței, la „🏫 Școala coordonatoare”.'),
            form, err)
        : null)));
  };
  desen();
  return loc;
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
  const activitate = h('input', { name: 'activitate', required: true, maxlength: 200, placeholder: d.structura ? 'de ex. Activități cu grupa mare' : 'de ex. Activitate remedială, clasa a II-a A' });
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
    try {
      await api.del(`/orgs/${orgId}/pontaj/${x.id}`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    refresh();
  };
  const totalEu = d.eu.reduce((t, x) => t + x.ore, 0);
  const semnataMea = d.semnatura_mea && d.semnatura_mea.stare !== 'nesemnat';
  // ✍️ semnătura directorului: pe o persoană sau pe toți cei cu ore în lună
  const semneaza = async (p) => {
    const nesemnate = d.persoane.filter((x) => x.semnatura.stare !== 'semnat');
    const ce = p ? `pontajul pe ${numeLuna(d.luna)} pentru ${p.nume} (${ore(p.ore)})` : `pontajul pe ${numeLuna(d.luna)} pentru ${nesemnate.length === 1 ? 'o persoană' : `${nesemnate.length} persoane`}`;
    if (!(await confirmModal({ title: '✍️ Semnați pontajul?', message: `Semnați ${ce}. După semnare, orele lunii nu se mai pot adăuga sau șterge până nu retrageți semnătura.`, confirmLabel: '✍️ Semnează' }))) return;
    try {
      const r = await api.post(`/orgs/${orgId}/pontaj/semnaturi`, { luna: d.luna, ...(p ? { user_id: p.id } : {}) });
      toast(r.semnate === 1 ? 'Pontajul e semnat.' : r.semnate ? `Am semnat pontajul pentru ${r.semnate} persoane.` : 'Nu era nimic de semnat.');
      refresh();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const retrage = (p) =>
    formModal({
      title: '↩️ Retrageți semnătura?',
      intro: h('p', { class: 'muted small' }, `${p.nume} · ${numeLuna(d.luna)}. Luna se deschide din nou: persoana își poate corecta orele, apoi o semnați din nou. Retragerea rămâne în jurnal.`),
      fields: [{ name: 'motiv', label: 'Motivul (opțional)', placeholder: 'de ex. Corectarea orelor din 12' }],
      submitLabel: '↩️ Retrage semnătura',
      onSubmit: async (v, m) => {
        await api.post(`/orgs/${orgId}/pontaj/semnaturi/${p.semnatura.id}/retrage`, { motiv: v.motiv });
        m.close();
        toast('Semnătura a fost retrasă.');
        refresh();
      },
    });
  const stareSemnatura = (s) =>
    s.stare === 'semnat'
      ? h('span', { class: 'badge good', title: `Semnat de ${s.semnat_de}, ${fmtDateTime(s.semnat_la)}` }, `✍️ Semnat de ${s.semnat_de}, ${fmtDateTime(s.semnat_la)}`)
      : s.stare === 'modificat'
        ? h('span', { class: 'badge bad', title: `Semnat pentru ${ore(s.ore_semnate)}; acum sunt ${ore(s.ore_acum)}` }, `⚠️ Modificat după semnare (semnat de ${s.semnat_de}, ${fmtDateTime(s.semnat_la)})`)
        : h('span', { class: 'badge warn' }, 'Nesemnat');
  const deSemnat = d.persoane ? d.persoane.filter((x) => x.semnatura.stare !== 'semnat').length : 0;
  return h('div', {},
    pageHead('⏱️ Pontaj', {
      sub: 'Treceți orele lucrate în fiecare zi, cu activitatea. Se pot completa ultimele două luni.',
      actions: [
        h('button', { class: 'btn', onclick: () => mergiLa(plus(d.luna, -1)) }, '‹'),
        h('b', { style: { alignSelf: 'center', minWidth: '140px', textAlign: 'center' } }, numeLuna(d.luna)),
        h('button', { class: 'btn', disabled: d.luna >= d.azi.slice(0, 7), onclick: () => mergiLa(plus(d.luna, 1)) }, '›'),
      ],
    }),
    // 🧸 grădinița-structură: pontajul educatoarelor e la școala coordonatoare
    d.structura ? h('div', { class: 'note' }, `🧸 Orele de la ${d.structura.name} se trec aici, la școala coordonatoare: le văd și le semnează directorul, secretariatul și contabilitatea școlii.`) : null,
    d.la_scoala ? h('div', { class: 'note' }, `🧸 Grădinița e structură a școlii „${d.la_scoala.name}”: pontajul se trece la școală. `, h('a', { href: `/scoala/${d.la_scoala.id}/pontaj`, 'data-link': '' }, '⏱️ Deschide pontajul școlii')) : null,
    d.la_scoala ? null : card('Adaug ore', form),
    card(`Orele mele în ${numeLuna(d.luna)}: ${ore(totalEu)}`,
      h('div', {},
        semnataMea
          ? h('p', { class: 'small' }, stareSemnatura(d.semnatura_mea), ' ', h('span', { class: 'muted' }, 'Luna e semnată de director: orele ei nu se mai pot adăuga sau șterge. Pentru o corectură, cereți directorului să retragă semnătura.'))
          : null,
        d.eu.length
          ? table([
              { label: 'Ziua', render: (x) => fmtDate(x.zi) },
              { label: 'Ore', class: 'num', render: (x) => ore(x.ore) },
              { label: 'Activitatea', render: (x) => x.activitate },
              { label: '', render: (x) => (semnataMea ? '' : h('button', { class: 'btn btn-sm', type: 'button', title: 'Șterge', onclick: () => sterge(x) }, '🗑️')) },
            ], d.eu)
          : h('div', { class: 'empty' }, 'Încă nu ați trecut ore în luna aceasta.'))),
    d.vede_tot
      ? card(`Pontajul tuturor · ${numeLuna(d.luna)}`,
          d.persoane.length
            ? table([
                { label: 'Persoana', render: (p) => h('details', {}, h('summary', {}, h('b', {}, p.nume), h('span', { class: 'muted small' }, p.structura ? ` · ${p.rol === 'profesor' ? 'Educatoare' : ROLE_LABEL[p.rol] || ''} · 🧸 ${p.structura}` : ` · ${ROLE_LABEL[p.rol] || ''}`)),
                    h('ul', { class: 'small' }, p.intrari.map((x) => h('li', {}, `${fmtDate(x.zi)} · ${ore(x.ore)} · ${x.activitate}`)))) },
                { label: 'Zile', class: 'num', render: (p) => fmtNum(p.zile) },
                { label: 'Total', class: 'num', render: (p) => ore(p.ore) },
                { label: 'Semnătura directorului', render: (p) => stareSemnatura(p.semnatura) },
                d.poate_semna
                  ? { label: '', render: (p) => h('div', { class: 'actions' },
                      p.semnatura.stare !== 'semnat' ? h('button', { class: 'btn btn-sm btn-primary', type: 'button', onclick: () => semneaza(p) }, p.semnatura.stare === 'modificat' ? '✍️ Semnează din nou' : '✍️ Semnează pontajul') : null,
                      p.semnatura.stare !== 'nesemnat' ? h('button', { class: 'btn btn-sm', type: 'button', onclick: () => retrage(p) }, '↩️ Retrage semnătura') : null) }
                  : null,
              ].filter(Boolean), d.persoane)
            : h('div', { class: 'empty' }, 'Nimeni nu a trecut ore în luna aceasta.'),
          [d.poate_semna && deSemnat ? h('button', { class: 'btn btn-sm btn-primary', type: 'button', onclick: () => semneaza(null) }, '✍️ Semnează pontajul tuturor') : null,
            h('a', { class: 'btn btn-sm', href: `/api/orgs/${orgId}/pontaj.csv?luna=${d.luna}`, download: `pontaj-${d.luna}.csv` }, '⬇️ Export pentru Excel'),
            h('a', { class: 'btn btn-sm', href: `/scoala/${orgId}/rapoarte?tip=proiect`, 'data-link': '' }, '📊 Raportul proiectului')])
      : null,
    d.vede_tot
      ? h('p', { class: 'muted small' }, '✍️ Semnătura directorului e internă, în platformă: arată cine a verificat pontajul și când. Nu este o semnătură electronică calificată. Orele semnate se păstrează, așa că o schimbare făcută după semnare apare ca „Modificat după semnare”.')
      : null,
  );
}

// =====================================================================  🗄️ DOCUMENTELE BIROULUI
const marime = (n) => (!n ? '0 KB' : n >= 1048576 ? `${(n / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const ICON = { pdf: '📕', doc: '📘', docx: '📘', odt: '📘', xls: '📗', xlsx: '📗', ods: '📗' };

/** Documentele biroului: state de plată, contracte, decizii, adrese, pe categorii și pe luni (directorul, secretariatul, contabilitatea). */
export async function documenteBirouPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const qs = new URLSearchParams();
  if (q.get('categorie')) qs.set('categorie', q.get('categorie'));
  if (q.get('luna')) qs.set('luna', q.get('luna'));
  const d = await api.get(`/orgs/${orgId}/birou/documente${String(qs) ? `?${qs}` : ''}`);
  const numeCat = Object.fromEntries(d.categorii.map((c) => [c.cheie, c.nume]));
  const filtreaza = (cheie, val) => {
    const u = new URLSearchParams(location.search);
    if (val) u.set(cheie, val);
    else u.delete(cheie);
    history.replaceState(null, '', `${location.pathname}${String(u) ? `?${u}` : ''}`);
    refresh();
  };

  // încărcarea
  const fisier = h('input', { type: 'file', accept: d.extensii.map((e) => `.${e}`).join(','), multiple: true });
  const categorie = h('select', {}, d.categorii.map((c) => h('option', { value: c.cheie, selected: c.cheie === (d.filtru.categorie || 'state') }, c.nume)));
  const luna = h('input', { type: 'month', value: d.filtru.luna || d.luna_curenta, placeholder: 'AAAA-LL', pattern: '\\d{4}-\\d{2}', style: { maxWidth: '190px' } });
  const titlu = h('input', { placeholder: 'Titlul (opțional; altfel, numele fișierului)', maxlength: 120 });
  const stare = h('span', { class: 'muted small' });
  async function incarca() {
    const fis = [...fisier.files];
    if (!fis.length) return toast('Alegeți un fișier.', 'error');
    let bune = 0;
    for (const [i, f] of fis.entries()) {
      if (f.size > 15 * 1048576) {
        toast(`${f.name}: e mai mare de 15 MB.`, 'error');
        continue;
      }
      stare.textContent = `Se încarcă ${i + 1} din ${fis.length}: ${f.name}…`;
      const p = new URLSearchParams({ nume: f.name, categorie: categorie.value, luna: luna.value, titlu: fis.length === 1 ? titlu.value : '' });
      const r = await fetch(`/api/orgs/${orgId}/birou/documente?${p}`, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/octet-stream', 'X-Incarcare': '1' }, body: f }).catch(() => null);
      if (!r) return toast('Nu mă pot conecta la server.', 'error');
      if (!r.ok) toast(`${f.name}: ${(await r.json().catch(() => ({}))).error || 'nu s-a putut încărca.'}`, 'error');
      else bune++;
    }
    stare.textContent = '';
    if (bune) toast(bune === 1 ? 'Documentul e încărcat.' : `Am încărcat ${bune} documente.`);
    refresh();
  }
  const categorieNoua = () =>
    formModal({
      title: '➕ Categorie nouă',
      fields: [{ name: 'nume', label: 'Numele categoriei', required: true, placeholder: 'de ex. Achiziții, Inventar, Protecția muncii' }],
      submitLabel: 'Adaugă categoria',
      onSubmit: async (v, m) => {
        await api.post(`/orgs/${orgId}/birou/categorii`, { nume: v.nume });
        m.close();
        toast('Categoria a fost adăugată.');
        refresh();
      },
    });
  const scoateCategoria = async (c) => {
    if (!(await confirmModal({ title: 'Scoateți categoria?', message: c.nume, confirmLabel: 'Scoate', danger: true }))) return;
    try {
      await api.del(`/orgs/${orgId}/birou/categorii/${c.id}`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    if (d.filtru.categorie === c.cheie) filtreaza('categorie', '');
    else refresh();
  };
  const sterge = async (x) => {
    if (!(await confirmModal({ title: 'Ștergeți documentul?', message: x.titlu, confirmLabel: 'Șterge', danger: true }))) return;
    try {
      await api.del(`/orgs/${orgId}/birou/documente/${x.id}`);
    } catch (ex) {
      return toast(ex.message, 'error');
    }
    refresh();
  };

  const alegeCat = h('select', { onchange: (e) => filtreaza('categorie', e.target.value) },
    h('option', { value: '' }, 'Toate categoriile'),
    d.categorii.map((c) => h('option', { value: c.cheie, selected: c.cheie === d.filtru.categorie }, `${c.nume} (${c.documente})`)));
  const luni = [...new Set([...(d.filtru.luna ? [d.filtru.luna] : []), ...d.luni])].sort().reverse();
  const alegeLuna = h('select', { onchange: (e) => filtreaza('luna', e.target.value) },
    h('option', { value: '' }, 'Toate lunile'),
    luni.map((l) => h('option', { value: l, selected: l === d.filtru.luna }, numeLuna(l))));
  const proprii = d.categorii.filter((c) => c.proprie);

  return h('div', {},
    pageHead('🗄️ Documentele biroului', { sub: 'Statele de plată, contractele, deciziile, adresele și corespondența școlii, pe categorii și pe luni: PDF, Word sau Excel.' }),
    card('Încarc un document', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, `PDF, Word sau Excel, până la 15 MB fiecare. Le văd directorul, secretariatul și contabilitatea școlii. Ocupat: ${marime(d.ocupat)} din ${marime(d.limita)}.`),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
        h('label', { class: 'field' }, h('span', {}, 'Categoria'), categorie),
        h('label', { class: 'field' }, h('span', {}, 'Luna'), luna),
        h('label', { class: 'field', style: { flex: 1, minWidth: '220px' } }, h('span', {}, 'Titlul'), titlu),
        h('label', { class: 'field' }, h('span', {}, 'Fișierul'), fisier),
        h('button', { class: 'btn btn-primary', type: 'button', onclick: incarca }, '⬆️ Încarcă')),
      stare)),
    card(`Documentele (${d.documente.length})`,
      h('div', { class: 'stack' },
        h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
          h('label', { class: 'field' }, h('span', {}, 'Categoria'), alegeCat),
          h('label', { class: 'field' }, h('span', {}, 'Luna'), alegeLuna)),
        table([
          { label: 'Documentul', render: (x) => h('div', {}, h('a', { href: `/api/orgs/${orgId}/birou/documente/${x.id}`, download: x.nume }, `${ICON[(x.nume.split('.').pop() || '').toLowerCase()] || '📄'} ${x.titlu}`), h('div', { class: 'muted small' }, `${x.nume} · ${marime(x.marime)}`)) },
          { label: 'Categoria', render: (x) => numeCat[x.categorie] || 'Altele' },
          { label: 'Luna', render: (x) => numeLuna(x.luna) },
          { label: 'Încărcat', render: (x) => h('span', { class: 'small' }, fmtDateTime(x.created_at), x.de_la ? h('div', { class: 'muted' }, x.de_la) : null) },
          { label: '', render: (x) => (x.poate_sterge ? h('button', { class: 'btn btn-ghost btn-sm', type: 'button', title: 'Șterge', onclick: () => sterge(x) }, '🗑️') : '') },
        ], d.documente, { empty: d.filtru.categorie || d.filtru.luna ? 'Niciun document pentru ce ați ales.' : 'Încă nu sunt documente. Începeți cu statele de plată și contractele.' })),
      d.poate_categorii ? [h('button', { class: 'btn btn-sm', type: 'button', onclick: categorieNoua }, '➕ Categorie nouă')] : null),
    proprii.length
      ? card('Categoriile proprii ale școlii',
          h('ul', {}, proprii.map((c) => h('li', {}, `${c.nume} (${c.documente})`, c.poate_sterge ? [' ', h('button', { class: 'btn btn-ghost btn-sm', type: 'button', title: 'Scoate categoria', onclick: () => scoateCategoria(c) }, '🗑️')] : null))))
      : null,
    h('p', { class: 'muted small' }, 'Fiecare își poate șterge documentele încărcate; directorul le poate șterge pe toate. Categoriile noi le adaugă directorul sau secretariatul. Profesorii și personalul de proiect nu văd aceste documente.'),
  );
}

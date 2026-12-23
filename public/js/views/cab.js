// 📑 Bugetul și CAB: creditele aprobate pe articole, cât s-a angajat și cât a rămas, codurile angajamentelor primite din CAB
// (Forexebug) și lista operațiunilor de făcut acolo. Platforma nu trimite nimic în CAB: aici țineți evidența și verificați.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, formModal } from '../ui.js';
import { ARTICOLE } from './alop.js';

const lei = (b) => (b == null ? '—' : `${(b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`);
const sumaText = (b) => (b == null ? '' : String(b / 100).replace('.', ','));
const OP_ICON = { angajament: '📝', receptie: '🧾', plata_fara_cod: '⚠️' };

/** Fereastra pentru codul angajamentului din CAB (folosită și din ALOP). */
export function cabDosar(orgId, x, laSalvare) {
  const areFactura = x.lichidat != null;
  return formModal({
    title: `Datele din CAB · dosarul ${x.cod}`,
    intro: h('p', { class: 'muted' }, 'Înregistrați angajamentul în CAB (Forexebug), apoi treceți aici codul și indicatorul primite. Ele se scriu pe ordinul de plată.'),
    fields: [
      { row: [
        { name: 'cab_cod', label: 'Codul angajamentului', value: x.cab_cod || '', placeholder: 'din CAB' },
        { name: 'cab_indicator', label: 'Indicatorul angajamentului', value: x.cab_indicator || '', placeholder: 'din CAB' },
      ] },
      areFactura ? { name: 'receptie', type: 'checkbox', label: 'Recepția (factura) e înregistrată în CAB', value: !!x.cab_receptie } : null,
    ].filter(Boolean),
    submitLabel: 'Salvează',
    onSubmit: async (v, m) => {
      await api.put(`/orgs/${orgId}/alop/${x.id}/cab`, v);
      m.close();
      toast('Am salvat datele din CAB.');
      laSalvare?.();
    },
  });
}

export async function cabPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const d = await api.get(`/orgs/${orgId}/cab${q.get('an') ? `?an=${q.get('an')}` : ''}`);
  const an = d.an;

  const buget = (a) =>
    formModal({
      title: a ? `Creditele pe ${a.articol}` : 'Un articol nou în buget',
      intro: h('p', { class: 'muted' }, a
        ? `${a.sursa_text}. Acum: ${lei(a.credite)}. S-au angajat ${lei(a.angajat)}, iar creditele nu pot coborî sub această sumă.`
        : 'Creditele aprobate pe an, pe sursa de finanțare și pe articol. Modificările rămân în istoric, cu motivul.'),
      fields: [
        a ? null : h('datalist', { id: 'cab-articole' }, ARTICOLE.map((x) => h('option', { value: x }))),
        a ? null : { row: [
          { name: 'sursa', label: 'Sursa de finanțare', type: 'select', required: true, options: Object.entries(d.surse) },
          { name: 'articol', label: 'Articolul bugetar', required: true, list: 'cab-articole', placeholder: 'de ex. 20.01.01 Furnituri de birou' },
        ] },
        { name: 'credite', label: 'Credite aprobate pe an (lei)', required: true, value: sumaText(a?.credite), placeholder: 'de ex. 12.000,00' },
        { name: 'motiv', label: 'Motivul', value: a ? '' : 'Bugetul aprobat', placeholder: 'de ex. rectificare, virare de credite' },
      ].filter(Boolean),
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/cab/buget`, { an, ...(a ? { sursa: a.sursa, articol: a.articol } : {}), ...v });
        m.close();
        toast('Am salvat creditele.');
        refresh();
      },
    });

  const deschideCab = (x) => cabDosar(orgId, x, refresh);
  const anul = (n) => () => {
    history.replaceState(null, '', `${location.pathname}?an=${n}`);
    refresh();
  };

  return h('div', {},
    pageHead('📑 Bugetul și CAB', {
      sub: 'Creditele aprobate pe articole, cât s-a angajat și cât a rămas disponibil. Angajamentele și recepțiile se înregistrează tot în CAB (Forexebug); aici treceți codurile primite și vedeți ce mai e de făcut acolo.',
      actions: [
        d.eu.modifica ? h('button', { class: 'btn btn-primary', onclick: () => buget(null) }, '+ Articol în buget') : null,
        h('a', { class: 'btn', href: `/scoala/${orgId}/alop`, 'data-link': '' }, '🧾 ALOP și CFP'),
      ],
    }),
    h('div', { class: 'actions', style: { marginBottom: '12px' } },
      h('button', { class: 'btn btn-sm', onclick: anul(an - 1) }, '‹'),
      h('b', {}, `Anul ${an}`),
      h('button', { class: 'btn btn-sm', disabled: an > new Date().getFullYear(), onclick: anul(an + 1) }, '›'),
    ),
    h('div', { class: 'cab-sume' },
      [['Credite aprobate', d.total.credite], ['Angajat', d.total.angajat], ['În curs de angajare', d.total.in_lucru], ['Plătit', d.total.platit]].map(([t, v]) =>
        h('div', { class: 'card' }, h('div', { class: 'muted small' }, t), h('b', {}, lei(v))))),
    d.peste ? h('p', { class: 'form-error' }, `⚠️ ${d.peste === 1 ? 'Un articol are' : `${d.peste} articole au`} mai mult angajat și în lucru decât creditele aprobate.`) : null,
    d.fara_buget ? h('p', { class: 'muted' }, `ℹ️ ${d.fara_buget === 1 ? 'Un articol folosit în ALOP nu are' : `${d.fara_buget} articole folosite în ALOP nu au`} încă bugetul introdus: acolo nu se poate verifica disponibilul.`) : null,
    card(`De făcut în CAB (${d.de_facut.length})`,
      table([
        { label: 'Dosarul', render: (x) => h('b', {}, x.cod) },
        { label: 'Obiectul', render: (x) => h('div', { style: { minWidth: '160px' } }, x.obiect, h('div', { class: 'muted small' }, `${x.beneficiar} · ${x.articol}`)) },
        { label: 'Suma', class: 'num', render: (x) => lei(x.lichidat ?? x.suma) },
        { label: 'Ce e de făcut', render: (x) => `${OP_ICON[x.operatie]} ${x.operatie_text}` },
        { label: '', render: (x) => (d.eu.modifica ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => deschideCab(x) }, x.operatie === 'receptie' ? '✔ Recepția' : '✏️ Codul din CAB') : null) },
      ], d.de_facut, { empty: 'Nimic de înregistrat în CAB acum. 👍' })),
    card('Bugetul pe articole',
      table([
        { label: 'Sursa', render: (a) => h('span', { class: 'small' }, a.sursa_text) },
        { label: 'Articolul', render: (a) => a.articol },
        { label: 'Credite', class: 'num', render: (a) => (a.credite == null ? h('span', { class: 'muted small' }, 'neintrodus') : lei(a.credite)) },
        { label: 'Angajat', class: 'num', render: (a) => lei(a.angajat) },
        { label: 'În curs', class: 'num', render: (a) => lei(a.in_lucru) },
        { label: 'Plătit', class: 'num', render: (a) => lei(a.platit) },
        { label: 'Disponibil', class: 'num', render: (a) => (a.disponibil == null ? '—' : h('b', { style: { color: a.disponibil < 0 ? '#b91c1c' : '' } }, lei(a.disponibil))) },
        { label: '', render: (a) => (d.eu.modifica ? h('button', { class: 'btn btn-sm', onclick: () => buget(a) }, a.credite == null ? '+ Credite' : '✏️ Modifică') : null) },
      ], d.articole, { empty: 'Introduceți bugetul aprobat cu „+ Articol în buget”.' })),
    card(`Angajamentele din ${an} (${d.angajamente.length})`,
      table([
        { label: 'Dosarul', render: (x) => h('b', {}, x.cod) },
        { label: 'Obiectul', render: (x) => h('div', { style: { minWidth: '140px' } }, x.obiect, h('div', { class: 'muted small' }, x.articol)) },
        { label: 'Suma', class: 'num', render: (x) => lei(x.lichidat ?? x.suma) },
        { label: 'Codul CAB', render: (x) => (x.cab_cod ? h('span', {}, x.cab_cod, x.cab_indicator ? h('div', { class: 'muted small' }, `indicator ${x.cab_indicator}`) : null) : h('span', { class: 'badge warn' }, 'lipsește')) },
        { label: 'Recepția', render: (x) => (x.cab_receptie ? `✔ ${x.cab_receptie}` : x.lichidat != null ? h('span', { class: 'badge warn' }, 'de înregistrat') : h('span', { class: 'muted small' }, 'fără factură încă')) },
        { label: 'Plata', render: (x) => x.op || h('span', { class: 'muted small' }, '—') },
        { label: '', render: (x) => (d.eu.modifica ? h('button', { class: 'btn btn-sm', onclick: () => deschideCab(x) }, '✏️') : null) },
      ], d.angajamente, { empty: 'Încă nu există angajamente aprobate în anul acesta.' })),
    card('Istoricul bugetului',
      table([
        { label: 'Data', render: (m) => m.created_at.slice(0, 10) },
        { label: 'Articolul', render: (m) => h('div', {}, m.articol, h('div', { class: 'muted small' }, m.sursa_text)) },
        { label: 'Înainte', class: 'num', render: (m) => lei(m.inainte) },
        { label: 'După', class: 'num', render: (m) => lei(m.dupa) },
        { label: 'Motivul', render: (m) => m.motiv },
        { label: 'Cine', render: (m) => m.cine || '' },
      ], d.modificari, { empty: 'Nicio modificare încă.' })),
    card('Descărcare',
      h('div', {},
        h('p', { class: 'muted small' }, 'Situația pe articole și lista angajamentelor, pentru Excel. E un tabel de lucru, nu un fișier de import în CAB.'),
        h('a', { class: 'btn', href: `/api/orgs/${orgId}/cab.csv?an=${an}`, download: '' }, `⬇️ Bugetul și angajamentele ${an}`))),
  );
}

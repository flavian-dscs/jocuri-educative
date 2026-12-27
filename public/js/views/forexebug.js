// 📅 Forexebug: calendarul raportărilor (ce e de depus, până când, ce s-a depus, validat sau respins) și reconcilierea
// plăților din ALOP cu cele raportate. Raportările se depun tot în Forexebug: aici țineți evidența și vedeți ce urmează.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, formModal, confirmModal } from '../ui.js';
import { ARTICOLE } from './alop.js';

const lei = (b) => (b == null ? '—' : `${(b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`);
const zi = (s) => (s ? s.split('-').reverse().join('.') : '');
const SIT = {
  intarziat: ['⛔ Întârziat', 'bad'], curand: ['⏰ Termen apropiat', 'warn'], urmeaza: ['Urmează', ''], viitor: ['Mai târziu', ''],
  depus: ['📤 Depus', 'info'], validat: ['✔ Validat', 'good'], respins: ['✖ Respins', 'bad'],
};
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

export async function forexebugPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const d = await api.get(`/orgs/${orgId}/forexebug${q.get('an') ? `?an=${q.get('an')}` : ''}`);
  const an = d.an;
  const anul = (n) => () => {
    const u = new URLSearchParams(location.search);
    u.set('an', n);
    history.replaceState(null, '', `${location.pathname}?${u}`);
    refresh();
  };
  const gata = (mesaj) => (m) => {
    m.close();
    toast(mesaj);
    refresh();
  };

  const depunere = (t) =>
    formModal({
      title: `${t.cod} · ${t.text}`,
      intro: h('p', { class: 'muted' }, `Termenul: ${zi(t.termen)}. Treceți ce s-a întâmplat în Forexebug.`),
      fields: [
        { name: 'stare', label: 'Starea', type: 'select', value: t.depunere?.stare || 'depus', options: [...Object.entries(d.stari), ['', '— șterge (nedepus) —']] },
        { name: 'data', label: 'Data', type: 'date', value: t.depunere?.data || d.azi },
        { name: 'referinta', label: 'Numărul / indexul încărcării / recipisa', value: t.depunere?.referinta || '' },
        { name: 'observatii', label: 'Observații (la „Respins”, motivul)', type: 'textarea', rows: 2, value: t.depunere?.observatii || '' },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/forexebug/depuneri`, { formular_id: t.formular_id, perioada: t.perioada, ...v });
        gata('Am salvat.')(m);
      },
    });

  const formular = (f) =>
    formModal({
      title: f ? `Formularul ${f.cod}` : 'Un formular nou în calendar',
      intro: h('p', { class: 'muted' }, 'Termenul e ziua din luna de după perioadă (la anual, din luna aleasă a anului următor). Dacă pică în weekend, trece pe luni.'),
      fields: [
        { row: [
          { name: 'cod', label: 'Codul', required: true, value: f?.cod || '', disabled: !!f, placeholder: 'de ex. F1118' },
          { name: 'periodicitate', label: 'Cât de des', type: 'select', value: f?.periodicitate || 'lunar', options: Object.entries(d.periodicitati) },
        ] },
        { name: 'denumire', label: 'Denumirea', value: f?.denumire || '' },
        { row: [
          { name: 'zi_termen', label: 'Ziua termenului', type: 'number', min: 1, max: 31, required: true, value: f?.zi_termen ?? 20 },
          { name: 'luna_termen', label: 'Luna termenului (doar la anual)', type: 'number', min: 1, max: 12, value: f?.luna_termen ?? '' },
        ] },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/forexebug/formulare`, { ...v, cod: f?.cod || v.cod });
        gata('Am salvat formularul.')(m);
      },
    });

  const scoate = async (f) => {
    if (!(await confirmModal({ title: `Scot ${f.cod} din calendar?`, message: 'Depunerile trecute rămân salvate; formularul se poate adăuga din nou.', confirmLabel: 'Scoate', danger: true }))) return;
    await api.del(`/orgs/${orgId}/forexebug/formulare/${f.id}`);
    toast('Am scos formularul din calendar.');
    refresh();
  };

  const obisnuite = async () => {
    const r = await api.post(`/orgs/${orgId}/forexebug/formulare/obisnuite`, {});
    toast(r.adaugate ? `Am adăugat ${r.adaugate} formulare. Verificați termenele cu contabilul.` : 'Le aveți deja pe toate.');
    refresh();
  };

  const raportat = (r) =>
    formModal({
      title: r ? `Raportat · ${r.luna_text} · ${r.articol}` : 'O sumă raportată în Forexebug',
      intro: h('p', { class: 'muted' }, r ? `${r.sursa_text}. În ALOP s-au plătit ${lei(r.alop)} în luna aceasta.` : 'Plățile raportate pe lună, sursă și articol, din contul de execuție.'),
      fields: [
        r ? null : h('datalist', { id: 'fx-articole' }, ARTICOLE.map((x) => h('option', { value: x }))),
        r ? null : { row: [
          { name: 'luna', label: 'Luna', type: 'select', value: new Date().getMonth() + 1, options: LUNI.map((l, i) => [i + 1, l]) },
          { name: 'sursa', label: 'Sursa', type: 'select', options: Object.entries(d.surse) },
        ] },
        r ? null : { name: 'articol', label: 'Articolul', required: true, list: 'fx-articole' },
        { name: 'platit', label: 'Plătit, raportat (lei; gol = șterge)', value: r?.raportat == null ? '' : String(r.raportat / 100).replace('.', ',') },
      ].filter(Boolean),
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/forexebug/executie`, { an, ...(r ? { luna: r.luna, sursa: r.sursa, articol: r.articol } : {}), ...v });
        gata('Am salvat suma raportată.')(m);
      },
    });

  const sit = (t) => {
    const [text, cls] = SIT[t.situatie];
    return h('span', { class: `badge ${cls}` }, text);
  };
  const ed = d.eu.contabil;
  // lunile trecute deja validate se ascund (rămân la „Tot anul”), ca să se vadă ce urmează
  const tot = q.get('tot') === '1';
  const vizibile = tot ? d.termene : d.termene.filter((t) => t.situatie !== 'validat' || t.zile >= -35);
  const ascunse = d.termene.length - vizibile.length;
  const totAnul = (v) => () => {
    const u = new URLSearchParams(location.search);
    v ? u.set('tot', '1') : u.delete('tot');
    history.replaceState(null, '', `${location.pathname}${u.size ? `?${u}` : ''}`);
    refresh();
  };

  return h('div', {},
    pageHead('📅 Forexebug', {
      sub: 'Calendarul raportărilor: ce e de depus, până când, și ce s-a depus, validat sau respins. Dedesubt, plățile din ALOP comparate cu cele raportate. Raportările se întocmesc și se depun tot în Forexebug.',
      actions: [
        ed ? h('button', { class: 'btn btn-primary', onclick: () => formular(null) }, '+ Formular') : null,
        h('a', { class: 'btn', href: `/api/orgs/${orgId}/forexebug-csv?an=${an}`, download: '' }, '⬇️ Pentru Excel'),
      ],
    }),
    h('div', { class: 'actions', style: { marginBottom: '12px' } },
      h('button', { class: 'btn btn-sm', onclick: anul(an - 1) }, '‹'),
      h('b', {}, `Anul ${an}`),
      h('button', { class: 'btn btn-sm', disabled: an > new Date().getFullYear(), onclick: anul(an + 1) }, '›'),
    ),
    d.formulare.some((f) => f.de_verificat)
      ? h('p', { class: 'muted small' }, 'ℹ️ Formularele marcate „de verificat” vin din lista obișnuită. Verificați cu contabilul denumirea și termenul și corectați-le cu „✏️”.')
      : null,
    card(`⚠️ De urmărit (${d.alerte.length})`,
      table([
        { label: 'Termenul', render: (t) => h('b', {}, zi(t.termen)) },
        { label: 'Formularul', render: (t) => h('div', {}, t.cod, t.denumire ? h('div', { class: 'muted small' }, t.denumire) : null) },
        { label: 'Perioada', render: (t) => t.text },
        { label: 'Situația', render: (t) => h('div', {}, sit(t), h('div', { class: 'muted small' }, t.zile < 0 ? `de ${-t.zile} zile` : t.zile === 0 ? 'azi' : `în ${t.zile} zile`), t.depunere?.observatii ? h('div', { class: 'small' }, t.depunere.observatii) : null) },
        ed ? { label: '', render: (t) => h('button', { class: 'btn btn-sm btn-primary', onclick: () => depunere(t) }, '✏️ Trec starea') } : null,
      ].filter(Boolean), d.alerte, { empty: 'Nimic întârziat și niciun termen în următoarele 5 zile. 👍' })),
    card(`Calendarul ${an}`, h('div', {},
      table([
        { label: 'Termenul', render: (t) => zi(t.termen) },
        { label: 'Formularul', render: (t) => h('span', {}, t.cod, t.de_verificat ? h('span', { class: 'badge warn', style: { marginLeft: '6px' } }, 'de verificat') : null) },
        { label: 'Perioada', render: (t) => t.text },
        { label: 'Situația', render: sit },
        { label: 'Numărul / data', render: (t) => (t.depunere ? h('span', { class: 'small' }, `${t.depunere.referinta || ''} ${zi(t.depunere.data)}`) : '') },
        ed ? { label: '', render: (t) => h('button', { class: 'btn btn-sm', onclick: () => depunere(t) }, '✏️') } : null,
      ].filter(Boolean), vizibile, { empty: 'Adăugați formularele pe care le depune școala, cu „+ Formular”.' }),
      ascunse ? h('button', { class: 'btn btn-sm', style: { marginTop: '10px' }, onclick: totAnul(true) }, `Tot anul (încă ${ascunse} validate, mai vechi)`) : null,
      tot ? h('button', { class: 'btn btn-sm', style: { marginTop: '10px' }, onclick: totAnul(false) }, 'Doar ce urmează') : null)),
    card('Formularele din calendar',
      h('div', {},
        table([
          { label: 'Codul', render: (f) => h('b', {}, f.cod) },
          { label: 'Denumirea', render: (f) => f.denumire || h('span', { class: 'muted' }, '—') },
          { label: 'Cât de des', render: (f) => f.periodicitate_text },
          { label: 'Termenul', render: (f) => (f.periodicitate === 'anual' ? `ziua ${f.zi_termen}, luna ${f.luna_termen || 1} a anului următor` : `ziua ${f.zi_termen} a lunii următoare`) },
          ed ? { label: '', render: (f) => h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => formular(f) }, '✏️'), h('button', { class: 'btn btn-sm', onclick: () => scoate(f) }, '✖')) } : null,
        ].filter(Boolean), d.formulare, { empty: 'Niciun formular încă.' }),
        ed ? h('div', { class: 'actions', style: { marginTop: '10px' } },
          h('button', { class: 'btn', onclick: obisnuite }, '📋 Adaugă lista obișnuită'),
          h('span', { class: 'muted small' }, 'Câteva formulare lunare și trimestriale, cu termene de verificat.')) : null)),
    card(`Reconcilierea plăților ${an}${d.diferente ? ` · ${d.diferente} cu diferențe` : ''}`,
      h('div', {},
        h('p', { class: 'muted small' }, 'Plățile din ALOP (după data plății), pe lună, sursă și articol, lângă ce s-a raportat ca plătit în Forexebug. Treceți sumele din contul de execuție.'),
        table([
          { label: 'Luna', render: (r) => r.luna_text },
          { label: 'Articolul', render: (r) => h('div', {}, r.articol, h('div', { class: 'muted small' }, r.sursa_text)) },
          { label: 'În ALOP', class: 'num', render: (r) => lei(r.alop) },
          { label: 'Raportat', class: 'num', render: (r) => (r.raportat == null ? h('span', { class: 'badge warn' }, 'netrecut') : lei(r.raportat)) },
          { label: 'Diferența', class: 'num', render: (r) => (r.diferenta == null ? '' : r.diferenta === 0 ? h('span', { style: { color: '#15803d' } }, '✔ 0') : h('b', { style: { color: '#b91c1c' } }, lei(r.diferenta))) },
          ed ? { label: '', render: (r) => h('button', { class: 'btn btn-sm', onclick: () => raportat(r) }, '✏️') } : null,
        ].filter(Boolean), d.reconciliere, { empty: 'Nu există încă plăți în anul acesta.' }),
        ed ? h('button', { class: 'btn', style: { marginTop: '10px' }, onclick: () => raportat(null) }, '+ Sumă raportată') : null)),
  );
}

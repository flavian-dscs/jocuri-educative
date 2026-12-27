// 💶 Salarii (EduSAL): variabilele lunii pentru EduSAL (concedii, absențe, modificări, orele plătite cu ora aprobate)
// și verificarea statului primit din EduSAL. Salariile nu le calculăm: se calculează tot în EduSAL.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, formModal, confirmModal } from '../ui.js';

const lei = (b) => `${(b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const zi = (s) => (s ? s.split('-').reverse().join('.') : '');
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5)) - 1]} ${l.slice(0, 4)}`;
const muta = (l, k) => {
  const d = new Date(Date.UTC(Number(l.slice(0, 4)), Number(l.slice(5)) - 1 + k, 1));
  return d.toISOString().slice(0, 7);
};
const STARE_CLS = { deschisa: '', trimisa: 'info', preluata: 'good' };

export async function edusalPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const d = await api.get(`/orgs/${orgId}/salarii${q.get('luna') ? `?luna=${q.get('luna')}` : ''}`);
  const luna = d.luna;
  const la = (l) => () => {
    history.replaceState(null, '', `${location.pathname}?luna=${l}`);
    refresh();
  };
  const blocata = d.stare === 'preluata' || (d.stare === 'trimisa' && !d.eu.contabil && !d.eu.director);
  const v = d.verificare;

  const variabila = (persoana) =>
    formModal({
      title: 'O variabilă a lunii',
      intro: h('p', { class: 'muted' }, `Pentru ${numeLuna(luna)}. La concedii și absențe treceți intervalul și zilele lucrătoare; la modificări, ce se schimbă și de când.`),
      fields: [
        { name: 'persoana', label: 'Persoana', type: 'select', value: persoana || d.persoane[0]?.cheie, options: d.persoane.map((p) => [p.cheie, `${p.nume} · ${p.functie}`]) },
        { name: 'tip', label: 'Ce anume', type: 'select', options: Object.entries(d.tipuri) },
        { row: [
          { name: 'de_la', label: 'De la', type: 'date', value: `${luna}-01` },
          { name: 'pana_la', label: 'Până la (la concedii)', type: 'date' },
          { name: 'zile', label: 'Zile lucrătoare', type: 'number', min: 1, max: 31 },
        ] },
        { name: 'detalii', label: 'Detalii (la concediu medical: codul indemnizației și seria certificatului)', type: 'textarea', rows: 2 },
        { name: 'document', label: 'Documentul (cererea, decizia, certificatul)' },
      ],
      onSubmit: async (x, m) => {
        await api.post(`/orgs/${orgId}/salarii/variabile`, { luna, ...x });
        m.close();
        toast('Am trecut variabila.');
        refresh();
      },
    });

  const sterge = async (x) => {
    if (!(await confirmModal({ title: 'Ștergeți variabila?', message: `${x.tip_text} · ${x.nume}`, confirmLabel: 'Șterge', danger: true }))) return;
    await api.del(`/orgs/${orgId}/salarii/variabile/${x.id}`);
    refresh();
  };

  const flux = async (actiune, intrebare) => {
    if (intrebare && !(await confirmModal({ title: intrebare, message: '', confirmLabel: 'Da' }))) return;
    await api.post(`/orgs/${orgId}/salarii/luna`, { luna, actiune });
    toast({ trimite: 'Am trimis luna contabilității.', preia: 'Luna e preluată în EduSAL și s-a blocat.', redeschide: 'Am redeschis luna.' }[actiune]);
    refresh();
  };

  const stat = () =>
    formModal({
      title: `Statul din EduSAL · ${numeLuna(luna)}`,
      intro: h('div', {},
        h('p', {}, 'Lipiți din Excel tabelul cu o linie pe persoană, în ordinea: ', h('b', {}, 'Nume; Brut; Net; Ore PCO; Zile CO; Zile CM'), '. Capul de tabel e opțional.'),
        h('p', { class: 'muted small' }, 'Acesta e tabelul nostru de lucru: copiați coloanele potrivite din statul EduSAL. Încărcarea înlocuiește statul lunii, dacă exista.')),
      fields: [{ name: 'text', label: 'Tabelul', type: 'textarea', rows: 10, required: true, placeholder: 'Nume;Brut;Net;Ore PCO;Zile CO;Zile CM\nPopescu Ana;5.450,00;3.188,25;4;0;0' }],
      onSubmit: async (x, m) => {
        const r = await api.put(`/orgs/${orgId}/salarii/stat`, { luna, ...x });
        m.close();
        toast(`Am încărcat ${r.randuri} rânduri${r.erori ? ` · ${r.erori} nepotriviri` : ' · fără nepotriviri'}${r.nepotrivite ? ` · ${r.nepotrivite} nume negăsite` : ''}.`);
        refresh();
      },
    });

  const dosar = () =>
    formModal({
      title: 'Dosarul ALOP pentru salarii',
      intro: h('div', {},
        h('p', {}, `Se face propunerea de angajare pentru salariile din ${numeLuna(luna)} (${v.total.persoane} persoane, brut ${lei(v.total.brut)}).`),
        h('p', { class: 'muted small' }, 'Suma o luați din statul EduSAL (de regulă brutul plus contribuțiile angajatorului). Dosarul merge apoi pe drumul obișnuit: viza CFP, angajare, lichidare, ordonanțare, plată.'),
        v.erori ? h('p', { class: 'form-error' }, `⚠️ Statul are încă ${v.erori} nepotriviri.`) : null),
      fields: [
        { name: 'sursa', label: 'Sursa de finanțare', type: 'select', value: 'buget_stat', options: Object.entries(d.surse) },
        { name: 'articol', label: 'Articolul bugetar', value: d.articol_salarii },
        { name: 'suma', label: 'Suma (lei)', required: true, value: String(v.total.brut / 100).replace('.', ',') },
        v.erori ? { name: 'cu_erori', label: 'Merg mai departe cu nepotrivirile (le-am verificat)', type: 'checkbox' } : null,
      ].filter(Boolean),
      onSubmit: async (x, m) => {
        await api.post(`/orgs/${orgId}/salarii/alop`, { luna, ...x });
        m.close();
        toast('Am făcut propunerea de angajare în ALOP.');
        refresh();
      },
    });

  const stare = h('span', { class: `badge ${STARE_CLS[d.stare]}` }, d.stari[d.stare]);
  const butoane = [
    d.stare === 'deschisa' && d.eu.scrie ? h('button', { class: 'btn btn-primary', onclick: () => flux('trimite', 'Trimiteți variabilele lunii contabilității?') }, '📤 Trimite contabilității') : null,
    d.stare !== 'preluata' && d.eu.contabil ? h('button', { class: 'btn btn-primary', onclick: () => flux('preia', 'Marcați luna ca preluată în EduSAL? Variabilele se blochează.') }, '✔ Preluată în EduSAL') : null,
    d.stare !== 'deschisa' && (d.eu.contabil || d.eu.director) ? h('button', { class: 'btn', onclick: () => flux('redeschide', 'Redeschideți luna pentru corecturi?') }, '↩ Redeschide') : null,
  ].filter(Boolean);

  return h('div', {},
    pageHead('💶 Salarii (EduSAL)', {
      sub: 'Datele lunii pentru EduSAL (concedii, absențe, modificări, orele plătite cu ora aprobate) și verificarea statului primit din EduSAL. Salariile se calculează tot în EduSAL.',
      actions: [
        d.eu.scrie && !blocata ? h('button', { class: 'btn btn-primary', onclick: () => variabila(null) }, '+ Variabilă') : null,
        h('a', { class: 'btn', href: `/api/orgs/${orgId}/salarii-csv?luna=${luna}`, download: '' }, '⬇️ Pentru Excel'),
      ],
    }),
    h('div', { class: 'actions', style: { marginBottom: '12px' } },
      h('button', { class: 'btn btn-sm', onclick: la(muta(luna, -1)) }, '‹'),
      h('b', {}, numeLuna(luna)),
      h('button', { class: 'btn btn-sm', disabled: luna >= d.azi.slice(0, 7), onclick: la(muta(luna, 1)) }, '›'),
      stare,
      d.trimisa_la ? h('span', { class: 'muted small' }, `trimisă ${zi(d.trimisa_la.slice(0, 10))}`) : null,
      d.preluata_la ? h('span', { class: 'muted small' }, `preluată ${zi(d.preluata_la.slice(0, 10))}`) : null,
      ...butoane,
    ),
    d.pco_neaprobate ? h('p', { class: 'muted small' }, `⏳ ${d.pco_neaprobate} persoane au ore plătite cu ora încă neaprobate în luna aceasta. Intră în listă doar după aprobarea directorului (🕐 Plata cu ora).`) : null,
    card(`Variabilele lunii (${d.variabile.length})`,
      table([
        { label: 'Persoana', render: (x) => h('b', {}, x.nume) },
        { label: 'Ce anume', render: (x) => x.tip_text },
        { label: 'Perioada', render: (x) => (x.pana_la ? `${zi(x.de_la)} – ${zi(x.pana_la)} · ${x.zile} zile` : x.de_la ? `de la ${zi(x.de_la)}` : '') },
        { label: 'Detalii', render: (x) => h('div', {}, x.detalii, x.document ? h('div', { class: 'muted small' }, `📄 ${x.document}`) : null) },
        d.eu.scrie && !blocata ? { label: '', render: (x) => h('button', { class: 'btn btn-sm', onclick: () => sterge(x) }, '✖') } : null,
      ].filter(Boolean), d.variabile, { empty: 'Nicio variabilă în luna aceasta. Dacă nu s-a schimbat nimic, puteți trimite luna așa.' })),
    card('Pe persoane',
      table([
        { label: 'Persoana', render: (p) => h('div', {}, p.nume, h('div', { class: 'muted small' }, p.functie)) },
        { label: 'Ore plătite cu ora (aprobate)', class: 'num', render: (p) => p.ore_pco || '—' },
        { label: 'Variabile', class: 'num', render: (p) => p.variabile || '—' },
        d.eu.scrie && !blocata ? { label: '', render: (p) => h('button', { class: 'btn btn-sm', onclick: () => variabila(p.cheie) }, '+') } : null,
      ].filter(Boolean), d.persoane, { empty: 'Nu există personal în școală.' })),
    card(`Verificarea statului din EduSAL${v.total.persoane ? ` · ${v.erori} nepotriviri, ${v.atentie} de văzut` : ''}`,
      h('div', {},
        v.total.persoane
          ? h('div', { class: 'cab-sume' },
            h('div', { class: 'card' }, h('div', { class: 'muted small' }, 'Persoane în stat'), h('b', {}, String(v.total.persoane))),
            h('div', { class: 'card' }, h('div', { class: 'muted small' }, 'Total brut'), h('b', {}, lei(v.total.brut))),
            h('div', { class: 'card' }, h('div', { class: 'muted small' }, 'Total net'), h('b', {}, lei(v.total.net))),
            h('div', { class: 'card' }, h('div', { class: 'muted small' }, 'Nepotriviri'), h('b', { style: { color: v.erori ? '#b91c1c' : '#15803d' } }, String(v.erori))))
          : h('p', { class: 'muted' }, 'Statul lunii nu e încă încărcat. După ce îl primiți din EduSAL, contabilitatea îl lipește aici și aplicația îl verifică cu variabilele lunii și cu luna trecută.'),
        v.total.persoane
          ? table([
            { label: 'Persoana', render: (r) => h('div', {}, r.nume, h('div', { class: 'muted small' }, r.functie || 'negăsit în personal')) },
            { label: 'Brut', class: 'num', render: (r) => lei(r.brut) },
            { label: 'Net', class: 'num', render: (r) => lei(r.net) },
            { label: 'PCO / CO / CM', class: 'num', render: (r) => `${r.ore_pco} / ${r.zile_co} / ${r.zile_cm}` },
            { label: 'Verificarea', render: (r) => (r.erori.length || r.atentie.length
              ? h('div', {}, ...r.erori.map((e) => h('div', { style: { color: '#b91c1c' } }, `⛔ ${e}`)), ...r.atentie.map((e) => h('div', { class: 'small' }, `⚠️ ${e}`)))
              : h('span', { style: { color: '#15803d' } }, '✔ în regulă')) },
          ], v.randuri)
          : null,
        v.lipsa.length
          ? h('div', { style: { marginTop: '10px' } }, h('b', {}, 'Lipsesc din stat: '),
            v.lipsa.map((p) => `${p.nume}${p.ore_pco ? ` (are ${p.ore_pco} ore plătite cu ora aprobate)` : ''}`).join(', '))
          : null,
        h('div', { class: 'actions', style: { marginTop: '12px' } },
          d.eu.contabil && !d.dosar ? h('button', { class: v.total.persoane ? 'btn' : 'btn btn-primary', onclick: stat }, v.total.persoane ? '📋 Încarcă din nou statul' : '📋 Încarcă statul din EduSAL') : null,
          d.eu.contabil && v.total.persoane && !d.dosar ? h('button', { class: 'btn btn-primary', onclick: dosar }, '🧾 Fă dosarul ALOP pentru salarii') : null,
          d.dosar ? h('a', { class: 'btn', href: `/scoala/${orgId}/alop`, 'data-link': '' }, `🧾 Dosarul ALOP ${d.dosar.cod}`) : null),
      )),
  );
}

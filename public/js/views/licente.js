// Licențele: pagina administratorului (licențe acordate, coduri de activare, pachete) și cardul directorului.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, formModal, confirmModal, modal, licenseBadge, toast, fmtDate, fmtNum, link, PLAN_LABEL } from '../ui.js';

const PLANS = Object.entries(PLAN_LABEL);
const lei = (x) => (x != null && x !== '' ? `${fmtNum(x)} lei` : '—');
const durata = (zile) => (zile ? (zile === 30 ? '30 de zile' : `${zile} zile`) : 'tot anul școlar');
const STARI = [['', 'Toate'], ['activa', 'Active'], ['expira_curand', 'Expiră curând'], ['viitoare', 'Programate'], ['expirata', 'Expirate'], ['suspendata', 'Suspendate'], ['anulata', 'Anulate']];

/** Bara „folosit / permis”, galbenă peste 90%, roșie la limită. */
function folosire(folosit, max) {
  const p = max ? Math.min(100, Math.round((folosit / max) * 100)) : 0;
  const cul = p >= 100 ? 'var(--bad, #d64545)' : p >= 90 ? 'var(--warn, #e0a100)' : 'var(--good, #1fa463)';
  return h('div', { class: 'folosire', title: `${p}% folosit` },
    h('span', { class: 'nowrap' }, `${fmtNum(folosit)} / ${fmtNum(max)}`),
    h('div', { class: 'folosire-bara' }, h('div', { style: { width: `${p}%`, background: cul } })));
}

const reincarca = () => dispatchEvent(new PopStateEvent('popstate'));

// ---------- Acordă o licență (din pachet) ----------
/** Formularul de licență nouă. Dacă nu primește școala, o alegi din listă. Pachetul completează singur limitele, prețul și perioada. */
export async function acordaLicenta({ org = null, onDone = reincarca } = {}) {
  const [{ pachete }, scoli] = await Promise.all([api.get('/platform/pachete'), org ? null : api.get('/platform/orgs')]);
  const active = pachete.filter((p) => p.activ);
  const p0 = active[0] || {};
  const m = formModal({
    title: org ? `Licență nouă · ${org.name}` : 'Acordă o licență',
    wide: true,
    submitLabel: 'Acordă licența',
    intro: h('p', { class: 'muted small' }, 'Alegeți pachetul: limitele, prețul și perioada se completează singure. Le puteți schimba înainte să salvați. Dacă școala are deja o licență activă, cea nouă începe a doua zi după ea.'),
    fields: [
      org ? null : { name: 'org_id', label: 'Școala', type: 'select', required: true, options: [['', '— alegeți școala —'], ...scoli.orgs.filter((o) => o.active).map((o) => [o.id, `${o.name}${o.city ? ` (${o.city})` : ''}`])] },
      { name: 'pachet', label: 'Pachet', type: 'select', options: [...active.map((p) => [p.id, `${p.nume} · ${fmtNum(p.max_students)} elevi · ${durata(p.zile)}${p.pret != null ? ` · ${lei(p.pret)}` : ''}`]), ['', 'Personalizat (completez eu)']], value: p0.id ?? '' },
      { row: [
        { name: 'plan', label: 'Plan', type: 'select', options: PLANS, value: p0.plan || 'standard' },
        { name: 'price', label: 'Preț (lei)', type: 'number', min: 0, step: '0.01', value: p0.pret ?? '' },
      ] },
      { row: [
        { name: 'max_students', label: 'Număr maxim de elevi', type: 'number', min: 1, required: true, value: p0.max_students ?? 300 },
        { name: 'max_teachers', label: 'Număr maxim de profesori', type: 'number', min: 1, required: true, value: p0.max_teachers ?? 30 },
      ] },
      { row: [
        { name: 'starts_on', label: 'Valabilă de la', type: 'date', required: true },
        { name: 'ends_on', label: 'Valabilă până la', type: 'date', required: true },
      ] },
      { name: 'notes', label: 'Observații (de ex. numărul facturii sau al contractului)', type: 'textarea', rows: 2 },
    ].filter(Boolean),
    onSubmit: async (v, mm) => {
      await api.post('/platform/licente/acorda', { ...v, org_id: org ? org.id : v.org_id });
      mm.close();
      toast('Licența a fost acordată.');
      onDone();
    },
  });
  const f = m.el.querySelector('form');
  const el = (n) => f.elements[n];
  const completeaza = async () => {
    const p = active.find((x) => String(x.id) === el('pachet').value);
    if (!p) return;
    el('plan').value = p.plan;
    el('price').value = p.pret ?? '';
    el('max_students').value = p.max_students;
    el('max_teachers').value = p.max_teachers;
    const orgId = org ? org.id : el('org_id').value;
    const r = await api.get(`/platform/licente/propunere?pachet=${p.id}${orgId ? `&org=${orgId}` : ''}`);
    el('starts_on').value = r.starts_on;
    el('ends_on').value = r.ends_on;
  };
  el('pachet').addEventListener('change', completeaza);
  if (!org) el('org_id').addEventListener('change', completeaza);
  await completeaza();
  return m;
}

/** Prelungește: aceleași limite, de a doua zi după licența veche, pentru încă un an școlar (sau aceeași durată). */
export async function prelungesteLicenta(l, onDone = reincarca) {
  formModal({
    title: `Prelungește licența · ${l.org_name || ''}`.replace(/ · $/, ''),
    submitLabel: 'Prelungește',
    intro: h('p', {}, `Se creează o licență nouă, cu aceleași limite (${fmtNum(l.max_students)} elevi, ${fmtNum(l.max_teachers)} profesori), care începe a doua zi după ${fmtDate(l.ends_on)}. ${l.ends_on.endsWith('-08-31') ? 'Ține tot anul școlar următor.' : 'Are aceeași durată ca cea de acum.'}${l.plan === 'demo' ? ' Proba gratuită devine licență Standard.' : ''}`),
    fields: [{ name: 'price', label: 'Preț pentru perioada nouă (lei)', type: 'number', min: 0, step: '0.01', value: l.price ?? '' }],
    onSubmit: async (v, mm) => {
      await api.post(`/platform/licente/${l.id}/prelungeste`, v);
      mm.close();
      toast('Licența a fost prelungită.');
      onDone();
    },
  });
}

/** Suspendă / reactivează / anulează o licență (folosește ruta existentă de modificare). */
async function schimbaStare(l, status, onDone = reincarca) {
  const t = {
    suspendata: ['Suspendați licența?', 'Profesorii școlii nu vor mai putea porni jocuri până o reactivați. Datele școlii rămân.', 'Suspendă', true],
    anulata: ['Anulați licența?', 'Licența nu mai poate fi folosită. Dacă a fost greșit acordată, după anulare puteți acorda alta.', 'Anulează licența', true],
    activa: ['Reactivați licența?', 'Școala poate folosi din nou platforma, în perioada licenței.', 'Reactivează', false],
  }[status];
  if (!(await confirmModal({ title: t[0], message: t[1], confirmLabel: t[2], danger: t[3] }))) return;
  await api.put(`/platform/licenses/${l.id}`, { status });
  toast('Gata.');
  onDone();
}

/** Butoanele de pe un rând de licență (în pagina Licențe și în pagina școlii). */
export function actiuniLicenta(l, { onEdit, onDone = reincarca } = {}) {
  const st = l.state || l.status;
  return h('div', { class: 'actions nowrap' },
    ['activa', 'expira_curand', 'expirata'].includes(st) && !l.are_urmatoare ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => prelungesteLicenta(l, onDone) }, '↻ Prelungește') : null,
    onEdit ? h('button', { class: 'btn btn-sm', onclick: () => onEdit(l) }, 'Modifică') : null,
    l.status === 'activa' ? h('button', { class: 'btn btn-sm', onclick: () => schimbaStare(l, 'suspendata', onDone) }, 'Suspendă') : null,
    l.status === 'suspendata' ? h('button', { class: 'btn btn-sm', onclick: () => schimbaStare(l, 'activa', onDone) }, 'Reactivează') : null,
    l.status !== 'anulata' ? h('button', { class: 'btn btn-sm btn-danger', onclick: () => schimbaStare(l, 'anulata', onDone) }, 'Anulează') : null,
  );
}

// ---------- Pagina „Licențe” (administrator) ----------
let reimprospateazaCifrele = () => {};
async function cifre(el) {
  const r = await api.get('/platform/licente/rezumat');
  el.replaceChildren(
    tile('Școli cu licență activă', fmtNum(r.active), `din ${fmtNum(r.scoli)} școli`),
    tile('Expiră în 30 de zile', fmtNum(r.expiraCurand), r.expiraCurand ? 'de reînnoit' : null),
    tile('Expirate', fmtNum(r.expirate)),
    tile('Fără licență', fmtNum(r.faraLicenta)),
    tile('Valoarea licențelor active', lei(r.valoareActiva)),
    tile('Coduri nefolosite', fmtNum(r.coduriLibere), r.coduriFolosite ? `${fmtNum(r.coduriFolosite)} folosite` : null));
}

export async function licentePagina() {
  const tiles = h('div', { class: 'tiles' });
  reimprospateazaCifrele = () => cifre(tiles).catch(() => {});
  await cifre(tiles);
  const corp = h('div');
  const file = [['licente', '🔑 Licențe acordate'], ['coduri', '🎟️ Coduri de activare'], ['pachete', '📦 Pachete']];
  let fila = new URLSearchParams(location.search).get('fila') || 'licente';
  const butoane = h('div', { class: 'segmented', style: { marginBottom: '14px' } });
  const arata = async () => {
    butoane.replaceChildren(...file.map(([k, t]) => h('button', { class: k === fila ? 'on' : '', onclick: () => ((fila = k), history.replaceState(history.state, '', `?fila=${k}`), arata()) }, t)));
    corp.replaceChildren(h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
    corp.replaceChildren(await ({ licente: filaLicente, coduri: filaCoduri, pachete: filaPachete })[fila]());
  };
  await arata();
  return h('div', {},
    pageHead('Licențe', {
      sub: 'Acordați licențe școlilor, generați coduri de activare și stabiliți pachetele cu prețuri.',
      actions: [h('button', { class: 'btn btn-primary', onclick: () => acordaLicenta() }, '+ Acordă o licență')],
    }),
    tiles,
    butoane,
    corp);
}

async function filaLicente() {
  let stare = '';
  let q = '';
  const lista = h('div');
  const filtre = h('div', { class: 'segmented' });
  const cauta = h('input', { type: 'search', placeholder: 'Căutați școala, orașul sau codul…', class: 'cauta-licente', oninput: (e) => ((q = e.target.value), incarca()) });
  const csv = h('a', { class: 'btn btn-sm', download: '' }, '⬇️ Descarcă (Excel)');
  const editeaza = (l) =>
    formModal({
      title: `Modifică licența · ${l.org_name}`,
      fields: [
        { row: [
          { name: 'plan', label: 'Plan', type: 'select', options: PLANS, value: l.plan },
          { name: 'price', label: 'Preț (lei)', type: 'number', min: 0, step: '0.01', value: l.price ?? '' },
        ] },
        { row: [
          { name: 'max_students', label: 'Număr maxim de elevi', type: 'number', min: 1, required: true, value: l.max_students },
          { name: 'max_teachers', label: 'Număr maxim de profesori', type: 'number', min: 1, required: true, value: l.max_teachers },
        ] },
        { row: [
          { name: 'starts_on', label: 'Valabilă de la', type: 'date', required: true, value: l.starts_on },
          { name: 'ends_on', label: 'Valabilă până la', type: 'date', required: true, value: l.ends_on },
        ] },
        { name: 'notes', label: 'Observații', type: 'textarea', rows: 2, value: l.notes || '' },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/platform/licenses/${l.id}`, v);
        m.close();
        toast('Licența a fost actualizată.');
        incarca();
      },
    });
  async function incarca() {
    reimprospateazaCifrele();
    const qs = new URLSearchParams({ ...(stare ? { state: stare } : {}), ...(q ? { q } : {}) }).toString();
    csv.href = `/api/platform/licente.csv${qs ? `?${qs}` : ''}`;
    const { licenses } = await api.get(`/platform/licente${qs ? `?${qs}` : ''}`);
    filtre.replaceChildren(...STARI.map(([v, t]) => h('button', { class: v === stare ? 'on' : '', onclick: () => ((stare = v), incarca()) }, t)));
    lista.replaceChildren(table(
      [
        { label: 'Școala', render: (l) => h('div', {}, link(`/platforma/scoli/${l.org_id}`, l.org_name), h('div', { class: 'muted small' }, [l.org_city, l.cod ? `cod ${l.cod}` : null].filter(Boolean).join(' · '))) },
        { label: 'Plan', render: (l) => PLAN_LABEL[l.plan] || l.plan },
        { label: 'Perioadă', render: (l) => h('span', { class: 'nowrap' }, `${fmtDate(l.starts_on)} – ${fmtDate(l.ends_on)}`) },
        { label: 'Elevi', render: (l) => folosire(l.students_used, l.max_students) },
        { label: 'Profesori', render: (l) => folosire(l.teachers_used, l.max_teachers) },
        { label: 'Preț', class: 'num', render: (l) => lei(l.price) },
        { label: 'Stare', render: (l) => h('div', {}, licenseBadge(l.state), l.are_urmatoare && ['activa', 'expira_curand'].includes(l.state) ? h('div', { class: 'muted small' }, 'prelungită') : null) },
        { label: '', render: (l) => actiuniLicenta(l, { onEdit: editeaza, onDone: incarca }) },
      ],
      licenses,
      { empty: q || stare ? 'Nicio licență nu se potrivește.' : 'Nu ați acordat încă nicio licență. Apăsați „+ Acordă o licență”.' },
    ));
  }
  await incarca();
  return card(null, h('div', {}, h('div', { class: 'licente-filtre' }, filtre, cauta, csv), lista));
}

async function filaCoduri() {
  let stare = '';
  const lista = h('div');
  const filtre = h('div', { class: 'segmented' });
  const genereaza = async () => {
    const { pachete } = await api.get('/platform/pachete');
    formModal({
      title: 'Generează coduri de activare',
      submitLabel: 'Generează',
      intro: h('p', { class: 'muted small' }, 'Fiecare cod se folosește o singură dată. Directorul îl introduce în pagina școlii și primește licența din pachet, în continuarea celei de acum. Puteți folosi și dumneavoastră un cod direct pentru o școală.'),
      fields: [
        { name: 'pachet_id', label: 'Pachet', type: 'select', options: pachete.filter((p) => p.activ).map((p) => [p.id, `${p.nume} · ${fmtNum(p.max_students)} elevi · ${durata(p.zile)}`]) },
        { row: [
          { name: 'numar', label: 'Câte coduri', type: 'number', min: 1, max: 500, value: 1, required: true },
          { name: 'valabil_pana', label: 'Codul poate fi folosit până la (opțional)', type: 'date' },
        ] },
        { name: 'nota', label: 'Notă (de ex. partenerul sau factura)', placeholder: 'ex. Partener Edu SRL, factura 123' },
      ],
      onSubmit: async (v, m) => {
        const { coduri } = await api.post('/platform/coduri', v);
        m.close();
        arataCoduri(coduri);
        incarca();
      },
    });
  };
  const arataCoduri = (coduri) => {
    const text = coduri.join('\n');
    const mm = modal({
      title: coduri.length === 1 ? 'Codul a fost generat' : `${coduri.length} coduri generate`,
      body: h('div', { class: 'stack' }, h('div', { class: 'coduri-noi mono' }, coduri.map((c) => h('div', {}, c))), h('p', { class: 'muted small' }, 'Le găsiți oricând în lista de coduri. Dați-i fiecărei școli câte un cod.')),
      actions: [h('button', { class: 'btn', onclick: () => navigator.clipboard.writeText(text).then(() => toast('Codurile au fost copiate.'), () => toast('Nu am putut copia automat.', 'error')) }, '📋 Copiază'), h('button', { class: 'btn btn-primary', onclick: () => mm.close() }, 'Gata')],
    });
  };
  const aloca = async (c) => {
    const { orgs } = await api.get('/platform/orgs');
    formModal({
      title: `Folosește codul ${c.cod}`,
      submitLabel: 'Activează pentru școală',
      intro: h('p', { class: 'muted small' }, `Școala primește licența „${c.pachet || PLAN_LABEL[c.plan]}” (${fmtNum(c.max_students)} elevi, ${durata(c.zile)}).`),
      fields: [{ name: 'org_id', label: 'Școala', type: 'select', required: true, options: [['', '— alegeți școala —'], ...orgs.filter((o) => o.active).map((o) => [o.id, `${o.name}${o.city ? ` (${o.city})` : ''}`])] }],
      onSubmit: async (v, m) => {
        await api.post(`/platform/coduri/${c.cod}/aloca`, v);
        m.close();
        toast('Licența a fost activată pentru școală.');
        incarca();
      },
    });
  };
  const anuleaza = async (c) => {
    if (!(await confirmModal({ title: 'Anulați codul?', message: `Codul ${c.cod} nu va mai putea fi folosit.`, confirmLabel: 'Anulează codul', danger: true }))) return;
    await api.post(`/platform/coduri/${c.cod}/anuleaza`, {});
    incarca();
  };
  const ST = { liber: ['Nefolosit', 'good'], folosit: ['Folosit', 'info'], anulat: ['Anulat', ''], expirat: ['Expirat', 'bad'] };
  async function incarca() {
    reimprospateazaCifrele();
    const { coduri } = await api.get(`/platform/coduri${stare ? `?stare=${stare}` : ''}`);
    filtre.replaceChildren(...[['', 'Toate'], ['liber', 'Nefolosite'], ['folosit', 'Folosite'], ['expirat', 'Expirate'], ['anulat', 'Anulate']].map(([v, t]) => h('button', { class: v === stare ? 'on' : '', onclick: () => ((stare = v), incarca()) }, t)));
    lista.replaceChildren(table(
      [
        { label: 'Cod', render: (c) => h('b', { class: 'mono nowrap' }, c.cod) },
        { label: 'Pachet', render: (c) => h('div', {}, c.pachet || PLAN_LABEL[c.plan], h('div', { class: 'muted small' }, `${fmtNum(c.max_students)} elevi · ${durata(c.zile)}`)) },
        { label: 'Notă', render: (c) => h('span', { class: 'small' }, c.nota || '') },
        { label: 'Stare', render: (c) => h('div', {}, h('span', { class: `badge ${ST[c.stare][1]}` }, ST[c.stare][0]), c.valabil_pana && c.stare === 'liber' ? h('div', { class: 'muted small' }, `până la ${fmtDate(c.valabil_pana)}`) : null) },
        { label: 'Folosit de', render: (c) => (c.folosit_org ? h('div', {}, link(`/platforma/scoli/${c.folosit_org}`, c.org_name), h('div', { class: 'muted small' }, `${c.folosit_de_nume || ''} · ${fmtDate(c.folosit_la)}`)) : h('span', { class: 'muted' }, '—')) },
        { label: '', render: (c) => (c.stare === 'liber' ? h('div', { class: 'actions nowrap' },
          h('button', { class: 'btn btn-sm', title: 'Copiază codul', onclick: () => navigator.clipboard.writeText(c.cod).then(() => toast('Codul a fost copiat.')) }, '📋'),
          h('button', { class: 'btn btn-sm', onclick: () => aloca(c) }, 'Folosește pentru o școală'),
          h('button', { class: 'btn btn-sm btn-danger', onclick: () => anuleaza(c) }, 'Anulează')) : null) },
      ],
      coduri,
      { empty: stare ? 'Niciun cod în această categorie.' : 'Nu ați generat încă niciun cod.' },
    ));
  }
  await incarca();
  return card(null, h('div', {},
    h('div', { class: 'licente-filtre' }, filtre, h('span', { style: { flex: 1 } }), h('a', { class: 'btn btn-sm', href: '/api/platform/coduri.csv', download: '' }, '⬇️ Descarcă (Excel)'), h('button', { class: 'btn btn-sm btn-primary', onclick: genereaza }, '+ Generează coduri')),
    lista));
}

async function filaPachete() {
  const lista = h('div');
  const formular = (p = {}) =>
    formModal({
      title: p.id ? `Modifică pachetul „${p.nume}”` : 'Pachet nou',
      intro: h('p', { class: 'muted small' }, 'Pachetul e un model de licență: limite, durată și preț. Schimbările se aplică licențelor și codurilor de acum înainte, nu celor deja acordate.'),
      fields: [
        { name: 'nume', label: 'Numele pachetului', required: true, value: p.nume || '' },
        { row: [
          { name: 'plan', label: 'Plan', type: 'select', options: PLANS, value: p.plan || 'standard' },
          { name: 'pret', label: 'Preț (lei)', type: 'number', min: 0, step: '0.01', value: p.pret ?? '' },
        ] },
        { row: [
          { name: 'max_students', label: 'Număr maxim de elevi', type: 'number', min: 1, required: true, value: p.max_students ?? 300 },
          { name: 'max_teachers', label: 'Număr maxim de profesori', type: 'number', min: 1, required: true, value: p.max_teachers ?? 30 },
        ] },
        { name: 'zile', label: 'Durata', type: 'select', value: p.zile ? (['30', '90', '180', '365'].includes(String(p.zile)) ? String(p.zile) : String(p.zile)) : 'an', options: [['an', 'Tot anul școlar (până la 31 august)'], ['30', '30 de zile'], ['90', '3 luni'], ['180', '6 luni'], ['365', '12 luni'], ...(p.zile && ![30, 90, 180, 365].includes(p.zile) ? [[String(p.zile), `${p.zile} zile`]] : [])] },
        { name: 'descriere', label: 'Descriere scurtă', type: 'textarea', rows: 2, value: p.descriere || '' },
      ],
      onSubmit: async (v, m) => {
        if (p.id) await api.put(`/platform/pachete/${p.id}`, v);
        else await api.post('/platform/pachete', v);
        m.close();
        toast('Pachetul a fost salvat.');
        incarca();
      },
    });
  const comuta = async (p) => {
    await api.put(`/platform/pachete/${p.id}`, { activ: !p.activ });
    incarca();
  };
  async function incarca() {
    reimprospateazaCifrele();
    const { pachete } = await api.get('/platform/pachete');
    lista.replaceChildren(table(
      [
        { label: 'Pachet', render: (p) => h('div', {}, h('b', {}, p.nume), p.activ ? null : h('span', { class: 'badge', style: { marginLeft: '6px' } }, 'Ascuns'), h('div', { class: 'muted small' }, p.descriere || '')) },
        { label: 'Plan', render: (p) => PLAN_LABEL[p.plan] || p.plan },
        { label: 'Limite', render: (p) => h('span', { class: 'nowrap' }, `${fmtNum(p.max_students)} elevi · ${fmtNum(p.max_teachers)} profesori`) },
        { label: 'Durată', render: (p) => durata(p.zile) },
        { label: 'Preț', class: 'num', render: (p) => (p.pret != null ? lei(p.pret) : h('span', { class: 'muted' }, 'nestabilit')) },
        { label: 'Coduri libere', class: 'num', render: (p) => fmtNum(p.coduri_libere) },
        { label: '', render: (p) => h('div', { class: 'actions nowrap' }, h('button', { class: 'btn btn-sm', onclick: () => formular(p) }, 'Modifică'), h('button', { class: 'btn btn-sm', onclick: () => comuta(p) }, p.activ ? 'Ascunde' : 'Arată')) },
      ],
      pachete,
    ));
  }
  await incarca();
  return card(null, h('div', {}, h('div', { class: 'licente-filtre' }, h('p', { class: 'muted small', style: { margin: 0, flex: 1 } }, 'Pachetele apar în formularul „Acordă o licență” și la generarea codurilor. Un pachet ascuns nu mai apare acolo.'), h('button', { class: 'btn btn-sm btn-primary', onclick: () => formular() }, '+ Pachet nou')), lista));
}

// ---------- 📦 Dosarul de achiziție (C-N1): modelele pentru cumpărarea licenței din buget (server/dosar-achizitie.js) ----------
export function dosarAchizitie(orgId, { primarie = false } = {}) {
  const baza = `/api/orgs/${orgId}/dosar-achizitie`;
  return h('div', { class: 'dosar-achizitie' },
    h('b', {}, '📦 Dosarul de achiziție'),
    h('div', { class: 'muted small' }, primarie
      ? 'Modele de completat, ca primăria să cumpere licența din buget: adresa grădiniței către primărie, referatul de necesitate, justificarea utilității, specificațiile tehnice, protecția datelor, oferta de preț și cum se plătește. Vin completate cu datele grădiniței.'
      : 'Modele de completat, ca școala să cumpere licența din buget: referatul de necesitate, justificarea utilității, specificațiile tehnice, protecția datelor, oferta de preț și cum se plătește. Vin completate cu datele școlii.'),
    h('div', { class: 'actions', style: { marginTop: '6px' } },
      h('a', { class: 'btn btn-sm', href: baza, target: '_blank', rel: 'noopener' }, '📄 Deschide dosarul'),
      h('a', { class: 'btn btn-sm', href: `${baza}.zip` }, '📦 Descarcă dosarul (.zip)')));
}

// ---------- Cardul directorului: licența școlii și activarea cu un cod ----------
export function cardLicentaScoala(orgId, { laActivare } = {}) {
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const incarca = async () => {
    const { stare, licente } = await api.get(`/orgs/${orgId}/licenta`);
    const input = h('input', { name: 'cod', placeholder: 'JE-XXXX-XXXX', autocomplete: 'off', class: 'mono', style: { textTransform: 'uppercase', maxWidth: '220px' }, required: true });
    const err = h('div', { class: 'form-error' });
    const form = h('form', { class: 'activeaza-cod' }, input, h('button', { class: 'btn btn-primary', type: 'submit' }, 'Activează'), err);
    form.onsubmit = async (e) => {
      e.preventDefault();
      err.textContent = '';
      try {
        const r = await api.post(`/orgs/${orgId}/activeaza-cod`, { cod: input.value });
        toast(`Licența a fost activată: ${fmtDate(r.license.starts_on)} – ${fmtDate(r.license.ends_on)}.`);
        laActivare ? laActivare() : incarca();
      } catch (ex) {
        err.textContent = ex.message;
      }
    };
    const l = stare.license;
    // fără null-uri: replaceChildren le-ar scrie ca text („null”)
    corp.replaceChildren(...[
      h('div', {}, licenseBadge(stare.status, stare.daysLeft), l ? h('span', { style: { marginLeft: '8px' } }, `${PLAN_LABEL[l.plan] || l.plan} · ${fmtDate(l.starts_on)} – ${fmtDate(l.ends_on)} · ${fmtNum(l.max_students)} elevi, ${fmtNum(l.max_teachers)} profesori`) : null),
      licente.length > 1 ? h('details', {}, h('summary', { class: 'small' }, `Toate licențele școlii (${licente.length})`), table([
        { label: 'Plan', render: (x) => PLAN_LABEL[x.plan] || x.plan },
        { label: 'Perioadă', render: (x) => `${fmtDate(x.starts_on)} – ${fmtDate(x.ends_on)}` },
        { label: 'Stare', render: (x) => licenseBadge(x.state) },
      ], licente)) : null,
      h('div', {}, h('b', {}, '🎟️ Aveți un cod de licență?'), h('div', { class: 'muted small' }, 'Scrieți-l aici. Dacă școala are deja o licență activă, cea nouă începe după ea, așa că nu pierdeți nicio zi.')),
      form,
      h('div', { class: 'muted small' }, 'Pentru o licență nouă sau o ofertă: ', h('a', { href: 'mailto:contact@digitalitysmart.ro' }, 'contact@digitalitysmart.ro')),
      dosarAchizitie(orgId),
    ].filter(Boolean));
  };
  incarca().catch((e) => corp.replaceChildren(h('p', { class: 'form-error' }, e.message)));
  return card('🔑 Licența școlii', corp);
}

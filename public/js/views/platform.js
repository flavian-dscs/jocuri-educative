// Portalul platformei (administratorii platformei).
import { api } from '../api.js';
import {
  h,
  card,
  tile,
  table,
  pageHead,
  formModal,
  confirmModal,
  showSecret,
  searchBox,
  licenseBadge,
  toast,
  fmtDate,
  fmtNum,
  timeAgo,
  fmtDateTime,
  link,
  PLAN_LABEL,
  ROLE_LABEL,
} from '../ui.js';
import { barChart } from '../charts.js';
import { numeMaterie } from '../materii-nume.js';
import { butonRetrage } from './questions.js';
import { acordaLicenta, actiuniLicenta } from './licente.js';
import { uitaExemplu } from '../date-exemplu.js';

const ORG_TYPES = [
  ['scoala', 'Școală gimnazială / primară'],
  ['liceu', 'Liceu'],
  ['colegiu', 'Colegiu național'],
  ['gradinita', 'Grădiniță'],
  ['after_school', 'After-school'],
  ['altele', 'Altele'],
];
const PLANS = Object.entries(PLAN_LABEL);
const iso = (d) => d.toISOString().slice(0, 10);

function schoolYearDates() {
  const now = new Date();
  const y = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  return { start: iso(now), end: `${y + 1}-08-31` };
}

function licenseFields(l = {}) {
  const d = schoolYearDates();
  return [
    { row: [
      { name: 'plan', label: 'Plan', type: 'select', options: PLANS, value: l.plan || 'standard' },
      { name: 'price', label: 'Preț (lei, opțional)', type: 'number', min: 0, step: '0.01', value: l.price ?? '' },
    ] },
    { row: [
      { name: 'max_students', label: 'Număr maxim de elevi', type: 'number', min: 1, value: l.max_students ?? 300, required: true },
      { name: 'max_teachers', label: 'Număr maxim de profesori', type: 'number', min: 1, value: l.max_teachers ?? 30, required: true },
    ] },
    { row: [
      { name: 'starts_on', label: 'Valabilă de la', type: 'date', value: l.starts_on || d.start, required: true },
      { name: 'ends_on', label: 'Valabilă până la', type: 'date', value: l.ends_on || d.end, required: true },
    ] },
    { name: 'notes', label: 'Observații', type: 'textarea', rows: 2, value: l.notes || '' },
  ];
}

import { activityTable } from './jurnal-tabel.js';
export { activityTable };

// ---------- Panou general ----------
/** Intră în școala demo (o creează la prima intrare) ca director; bara 🎬 de jos schimbă apoi contul. */
async function intraInDemo(ev) {
  const b = ev.currentTarget;
  b.disabled = true;
  b.textContent = 'Pregătesc școala demo…';
  try {
    const r = await api.post('/demo/intra');
    if (window.caches) await caches.delete('je-api-v1').catch(() => {});
    location.href = r.url;
  } catch (e) {
    toast(e.message, 'error');
    b.disabled = false;
    b.textContent = '🎬 Școala demo';
  }
}

export async function dashboard() {
  const d = await api.get('/platform/dashboard');
  const t = d.totals;
  const u = d.usage;
  return h(
    'div',
    {},
    pageHead('Panou general', {
      sub: 'Situația tuturor școlilor de pe platformă',
      actions: [
        h('button', { class: 'btn', title: 'Școala demo pentru prezentări: CP–IV, 25 de elevi pe clasă, cu învățătorii, directorul și părinții. Treceți de la un cont la altul din butonul 🎬 de jos.', onclick: intraInDemo }, '🎬 Școala demo'),
        h('button', { class: 'btn btn-primary', onclick: () => createOrgModal() }, '+ Școală nouă'),
      ],
    }),
    d.intrebariRaportate
      ? h('a', { href: '/platforma/intrebari-raportate', 'data-link': '', class: 'alerta-raport' }, h('span', { class: 'alerta-ico' }, '🚩'), h('span', {}, h('b', {}, d.intrebariRaportate === 1 ? '1 întrebare raportată' : `${d.intrebariRaportate} întrebări raportate`), d.intrebariRaportate === 1 ? ' ca greșită de cei care joacă. Verificați-o →' : ' ca greșite de cei care joacă. Verificați-le →'))
      : null,
    h(
      'div',
      { class: 'tiles' },
      tile('Școli', fmtNum(t.orgs)),
      tile('Licențe active', fmtNum(t.licensesActive), t.licensesExpiring ? `${t.licensesExpiring} expiră în 30 de zile` : 'niciuna nu expiră curând'),
      tile('Licențe expirate', fmtNum(t.licensesExpired), t.withoutLicense ? `${t.withoutLicense} școli fără licență` : null),
      tile('Profesori', fmtNum(t.teachers)),
      tile('Clase', fmtNum(t.classes)),
      tile('Elevi', fmtNum(t.students)),
    ),
    h(
      'div',
      { class: 'tiles' },
      tile('Sesiuni de joc (30 zile)', fmtNum(u.totals.sessions)),
      tile('Dueluri jucate (30 zile)', fmtNum(u.totals.duels)),
      tile('Elevi care au jucat', fmtNum(u.totals.students)),
      tile('Răspunsuri corecte', fmtNum(u.totals.correct)),
    ),
    card('Sesiuni de joc pe zile (ultimele 30 de zile)', barChart(u.perDay.map((x) => ({ day: x.day, value: x.sessions })), { label: 'sesiuni de joc' })),
    h(
      'div',
      { class: 'grid grid-2', style: { marginTop: '16px' } },
      card(
        'Licențe de urmărit',
        table(
          [
            { label: 'Școala', render: (o) => link(`/platforma/scoli/${o.id}`, o.name) },
            { label: 'Stare', render: (o) => licenseBadge(o.status, o.daysLeft) },
            { label: 'Expiră / a expirat', render: (o) => fmtDate(o.license?.ends_on) },
          ],
          d.expiring,
          { empty: 'Nicio licență nu expiră în următoarele 30 de zile. 🎉' },
        ),
      ),
      card(
        'Cele mai active școli (30 zile)',
        table(
          [
            { label: 'Școala', render: (o) => link(`/platforma/scoli/${o.id}`, o.name) },
            { label: 'Localitate', render: (o) => o.city || '—' },
            { label: 'Sesiuni', class: 'num', render: (o) => fmtNum(o.sessions) },
          ],
          d.topOrgs,
          { empty: 'Încă nu s-a jucat nimic în ultimele 30 de zile.' },
        ),
      ),
    ),
    familiiCard(),
    concursCard(),
    card('Activitate recentă', activityTable(d.activity), [link('/platforma/jurnal', 'Tot jurnalul →')]),
  );
}

// ---------- Concursul național ----------
const FAZA_K = { anuntat: 'Anunțat (înscrieri)', calificare: 'Calificare', dupa_calificare: 'Urmează semifinala', semifinala: 'Semifinala', dupa_semifinala: 'Urmează finala', finala: 'Finala', incheiat: 'Încheiat' };
function concursCard() {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const camp = (label, input) => h('label', { style: { display: 'grid', gap: '4px', fontWeight: 600, fontSize: '.9rem' } }, label, input);
  const local = (iso) => {
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  function formular(c, gata) {
    const f = h('form', { style: { display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: '10px' } },
      camp('Numele ediției', h('input', { name: 'nume', required: true, value: c?.nume || '', placeholder: 'ex. Concursul național – primăvara 2027' })),
      camp('Calificarea începe', h('input', { name: 'calif_start', type: 'date', required: true, value: c?.calif_start || '' })),
      camp('Calificarea se termină', h('input', { name: 'calif_end', type: 'date', required: true, value: c?.calif_end || '' })),
      camp('Semifinala (ziua și ora)', h('input', { name: 'semi_at', type: 'datetime-local', required: true, value: c ? local(c.semi_at) : '' })),
      camp('Finala (ziua și ora)', h('input', { name: 'finala_at', type: 'datetime-local', required: true, value: c ? local(c.finala_at) : '' })),
      camp('Regulament (opțional)', h('textarea', { name: 'regulament', rows: 3 }, c?.regulament || '')),
      h('div', { class: 'actions' }, h('button', { class: 'btn btn-primary', type: 'submit' }, c ? 'Salvează' : 'Creează ediția'), h('button', { class: 'btn', type: 'button', onclick: () => gata() }, 'Renunță')));
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(f));
      v.semi_at = new Date(v.semi_at).toISOString();
      v.finala_at = new Date(v.finala_at).toISOString();
      try {
        if (c) await api.put(`/platform/concursuri/${c.id}`, v);
        else await api.post('/platform/concursuri', v);
        toast(c ? 'Ediția a fost salvată.' : 'Ediția a fost creată.');
        gata();
      } catch (e) {
        toast(e.message);
      }
    };
    return f;
  }
  function clasament(c) {
    const el = h('div', { style: { marginTop: '10px' } });
    const faza = h('select', { style: { width: 'auto' } }, ['calificare', 'semifinala', 'finala'].map((f) => h('option', { value: f }, FAZA_K[f])));
    const clasa = h('select', { style: { width: 'auto' } }, [1, 2, 3, 4].map((g) => h('option', { value: g }, `Clasa ${['I', 'a II-a', 'a III-a', 'a IV-a'][g - 1]}`)));
    const lista = h('div', {});
    const incarca = async () => {
      const r = await api.get(`/platform/concursuri/${c.id}/clasament?faza=${faza.value}&grade=${clasa.value}`);
      lista.replaceChildren(table(
        [
          { label: 'Loc', render: (x) => (x.descalificat ? '—' : x.loc) },
          { label: 'Copil', render: (x) => h('div', {}, x.nume || '(descalificat)', x.suspect ? h('span', { class: 'badge', style: { marginLeft: '6px' } }, '⚠️ de verificat') : null, h('div', { class: 'muted small' }, [x.oras, x.email].filter(Boolean).join(' · '))) },
          { label: 'Scor', class: 'num', render: (x) => x.scor ?? '' },
          { label: 'Timp', class: 'num', render: (x) => (x.timp ? `${Math.round(x.timp / 1000)} s` : '') },
          { label: 'Premiu', render: (x) => (x.nume_complet ? h('div', { class: 'small' }, `${x.nume_complet} · ${x.telefon}`, h('div', { class: 'muted' }, x.adresa)) : '') },
          { label: '', render: (x) => h('button', { class: 'btn btn-sm', onclick: async () => (await api.post(`/platform/concursuri/${c.id}/descalifica`, { student_id: x.student_id, descalificat: !x.descalificat }), incarca()) }, x.descalificat ? 'Repune în concurs' : 'Descalifică') },
        ],
        r.clasament,
        { empty: 'Nimeni în clasament încă.' },
      ));
    };
    faza.onchange = incarca;
    clasa.onchange = incarca;
    incarca().catch((e) => lista.replaceChildren(h('div', { class: 'form-error' }, e.message)));
    el.append(h('div', { class: 'actions' }, faza, clasa), lista);
    return el;
  }
  function parteneri(c, reload) {
    const f = h('form', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' } },
      h('input', { name: 'nume', required: true, placeholder: 'Partener' }),
      h('input', { name: 'premiu', placeholder: 'Premiul (ex. 3 locuri în tabără)' }),
      h('input', { name: 'link', placeholder: 'https://… (opțional)' }),
      h('input', { name: 'logo', placeholder: 'Sigla: https://… (opțional)' }),
      h('button', { class: 'btn btn-sm', type: 'submit' }, '+ Adaugă'));
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      try {
        await api.post(`/platform/concursuri/${c.id}/parteneri`, Object.fromEntries(new FormData(f)));
        reload();
      } catch (e) {
        toast(e.message);
      }
    };
    return h('div', { style: { marginTop: '10px' } },
      h('b', {}, '🤝 Parteneri și premii'),
      c.parteneri.length ? c.parteneri.map((p) => h('div', { class: 'small', style: { display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' } }, h('b', {}, p.nume), p.premiu || '', h('button', { class: 'btn btn-sm', onclick: async () => (await api.post(`/platform/concursuri/${c.id}/parteneri/${p.id}/sterge`, {}), reload()) }, 'Șterge'))) : h('p', { class: 'muted small' }, 'Niciun partener încă.'),
      f);
  }
  async function load() {
    const { concursuri } = await api.get('/platform/concursuri');
    const nou = h('div', {});
    body.replaceChildren(
      h('p', { class: 'muted' }, 'Două ediții pe an. Calificarea e deschisă tuturor (Premium: 2 încercări pe zi și antrenament); primii 10% din fiecare clasă merg în semifinală, primii 50 în finală. Locurile 1–3 primesc premiile partenerilor.'),
      h('div', { class: 'actions' }, h('button', { class: 'btn btn-primary', onclick: () => nou.replaceChildren(formular(null, load)) }, '+ Ediție nouă')),
      nou,
      concursuri.length
        ? h('div', {}, concursuri.map((c) => {
          const detalii = h('div', {});
          return h('div', { style: { border: '1px solid var(--border, #e2e8f0)', borderRadius: '10px', padding: '12px', marginTop: '10px' } },
            h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } },
              h('b', {}, c.nume), h('span', { class: 'badge' }, FAZA_K[c.faza]),
              h('span', { class: 'muted small' }, `${fmtDate(c.calif_start)} – ${fmtDate(c.calif_end)} · semifinala ${fmtDateTime(c.semi_at)} · finala ${fmtDateTime(c.finala_at)} · ${c.inscrisi} înscriși`),
              c.suspecte ? h('span', { class: 'badge', style: { background: '#fff4e5', color: '#b54708' } }, `⚠️ ${c.suspecte} rezultate de verificat`) : null),
            h('div', { class: 'actions', style: { marginTop: '8px' } },
              h('button', { class: 'btn btn-sm', onclick: () => detalii.replaceChildren(clasament(c)) }, '📊 Clasamente'),
              h('button', { class: 'btn btn-sm', onclick: () => detalii.replaceChildren(parteneri(c, load)) }, `🤝 Parteneri (${c.parteneri.length})`),
              h('button', { class: 'btn btn-sm', onclick: () => detalii.replaceChildren(formular(c, load)) }, '✏️ Modifică'),
              h('a', { class: 'btn btn-sm', href: `/api/platform/concursuri/${c.id}/export`, download: '' }, '⬇️ Câștigătorii (CSV)')),
            detalii);
        }))
        : h('p', { class: 'muted small' }, 'Nicio ediție încă.'),
    );
  }
  load().catch((e) => body.replaceChildren(h('div', { class: 'form-error' }, e.message)));
  return card('🏆 Concursul național', body);
}

// ---------- Școli ----------
/**
 * Un email care are deja cont nu se adaugă în școală fără o confirmare explicită (contul poate fi al altei școli).
 * trimite(foloseste) face cererea; întoarce răspunsul sau null dacă administratorul a renunțat.
 */
async function cuContExistent(trimite, email) {
  try {
    return await trimite(false);
  } catch (ex) {
    if (ex.status !== 409 || !/Există deja un cont/.test(ex.message)) throw ex;
    const da = await confirmModal({
      title: 'Contul există deja',
      message: `Adresa ${email} are deja un cont sKOOLplay (poate fi la altă școală). Adăugați acest cont existent? Faceți asta doar dacă persoana v-a cerut-o: directorul școlii nu îi va putea reseta parola.`,
      confirmLabel: 'Da, folosește contul existent',
    });
    return da ? trimite(true) : null;
  }
}

function createOrgModal() {
  formModal({
    title: 'Unitate nouă (școală, grădiniță, after-school)',
    wide: true,
    submitLabel: 'Creează',
    fields: [
      { legend: 'Date despre unitate', fields: [
        { name: 'name', label: 'Numele unității', required: true, placeholder: 'ex. Școala Gimnazială nr. 1 sau Grădinița „Albinuța”' },
        { row: [
          { name: 'type', label: 'Tip', type: 'select', options: ORG_TYPES },
          { name: 'cui', label: 'CUI / CIF' },
        ] },
        { name: 'privat', label: 'Grădiniță privată (doar la tipul „Grădiniță”: taxa lunară, opționalele, înscrierile online)', type: 'checkbox' },
        { row: [
          { name: 'city', label: 'Localitate' },
          { name: 'county', label: 'Județ' },
        ] },
        { row: [
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'phone', label: 'Telefon' },
        ] },
      ] },
      { legend: 'Directorul sau administratorul (primește contul de administrator al unității)', fields: [
        { row: [
          { name: 'director_name', label: 'Nume și prenume' },
          { name: 'director_email', label: 'Email', type: 'email' },
        ] },
      ] },
      { legend: 'Licență', fields: [{ name: 'with_license', label: 'Acordă o licență acum', type: 'checkbox', value: true }, ...licenseFields()] },
    ],
    onSubmit: async (v, m) => {
      const body = {
        name: v.name,
        type: v.type,
        cui: v.cui,
        city: v.city,
        county: v.county,
        email: v.email,
        phone: v.phone,
        ...(v.type === 'gradinita' && v.privat ? { privat: true } : {}),
      };
      if (v.director_email) body.director = { name: v.director_name, email: v.director_email };
      if (v.with_license) {
        body.license = { plan: v.plan, price: v.price, max_students: v.max_students, max_teachers: v.max_teachers, starts_on: v.starts_on, ends_on: v.ends_on, notes: v.notes };
      }
      const res = await cuContExistent((foloseste) => api.post('/platform/orgs', foloseste ? { ...body, director: { ...body.director, foloseste_contul: true } } : body), v.director_email);
      if (!res) return;
      m.close();
      toast(`„${res.org.name}” a fost creată.`);
      if (res.director?.tempPassword) {
        showSecret({ title: 'Contul directorului', who: res.director.name, email: res.director.email, password: res.director.tempPassword, emailTrimis: res.director.invitatie });
      } else if (res.director) {
        toast(`${res.director.name} avea deja cont și a fost adăugat(ă) ca director.`);
      }
      history.pushState(null, '', `/platforma/scoli/${res.org.id}`);
      dispatchEvent(new PopStateEvent('popstate'));
    },
  });
}

/** Conturile de părinte din aplicația pentru acasă; Premium dat manual (până vine plata). */
function familiiCard() {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  async function load() {
    const { familii, total, platitori, plata } = await api.get('/platform/familii');
    const premium = async (f, zile) => {
      await api.put(`/platform/familii/${f.id}/premium`, { zile });
      toast(zile ? `Premium pentru ${f.email}: +${zile} zile.` : `Premium oprit pentru ${f.email}.`);
      load();
    };
    body.replaceChildren(
      h('p', { class: 'muted' }, `${total} conturi de părinte, ${platitori} cu abonament plătit. Aplicația: `, h('a', { href: '/familie', target: '_blank' }, '/familie'), '.', plata ? '' : ' Plata online nu e pornită încă (lipsesc cheile Stripe în Render).'),
      table(
        [
          { label: 'Părinte', render: (f) => h('div', {}, h('b', {}, f.name || '—'), h('div', { class: 'muted small' }, f.email, f.google ? ' · Google' : '')) },
          { label: 'Copii', class: 'num', render: (f) => f.copii },
          { label: 'Premium', render: (f) => h('div', {}, f.premium_until && f.premium_until > new Date().toISOString() ? `până la ${fmtDate(f.premium_until)}` : 'Gratuit', h('div', { class: 'muted small' }, ['active', 'trialing', 'past_due'].includes(f.abonament) ? `💳 abonament ${f.abonament_plan === 'an' ? 'anual' : 'lunar'}${f.abonament_anulat ? ' (oprit)' : ''}${f.abonament === 'past_due' ? ' · plată restantă' : ''}` : f.proba_folosita ? '🎁 a folosit proba' : '')) },
          { label: 'Înscris', render: (f) => fmtDate(f.created_at) },
          { label: '', render: (f) => h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => premium(f, 30) }, '+30 zile Premium'), f.premium_until ? h('button', { class: 'btn btn-sm', onclick: () => premium(f, 0) }, 'Oprește') : null) },
        ],
        familii,
        { empty: 'Niciun părinte înscris încă.' },
      ),
    );
  }
  load().catch((e) => body.replaceChildren(h('div', { class: 'form-error' }, e.message)));
  const disc = h('div', { style: { marginTop: '14px' } });
  async function stare() {
    const d = await api.get('/platform/discutii');
    disc.replaceChildren(
      h('b', {}, '💬 „Ce discutați cu copilul” (scrise cu AI)'),
      h('p', { class: 'muted small' }, `${d.cuAi} din ${d.lectii} lecții au ideile scrise cu AI. Restul folosesc un șablon simplu până le scrie AI-ul (se scriu singure, prima dată când un copil termină lecția).`,
        d.ruleaza ? ` Se scriu acum: ${d.gata} gata, ${d.esuate} nereușite, din ${d.total}.` : ''),
      d.disponibil
        ? h('button', { class: 'btn btn-sm', disabled: d.ruleaza, onclick: async () => (await api.post('/platform/discutii/genereaza'), toast('Am pornit scrierea ideilor pentru toate lecțiile.'), stare()) }, d.ruleaza ? 'Se scriu…' : '✨ Scrie acum pentru toate lecțiile')
        : h('p', { class: 'muted small' }, 'Pentru AI, puneți cheia ANTHROPIC_API_KEY în Render.'),
    );
    if (d.ruleaza) setTimeout(() => disc.isConnected && stare(), 5000);
  }
  stare().catch(() => {});
  const push = h('div', { style: { marginTop: '14px' } });
  api.get('/platform/push').then((k) => {
    push.replaceChildren(
      h('b', {}, '📲 Notificări pe telefon'),
      h('p', { class: 'muted small' }, `${k.telefoane} telefoane abonate. `,
        k.sursa === 'env' ? 'Cheile sunt puse în Render. Totul e în regulă.' : 'Cheile au fost create de server. Copiați-le în Render (Environment), altfel la o bază de date nouă telefoanele trebuie să se aboneze din nou:'),
      k.privateKey ? h('pre', { class: 'small', style: { whiteSpace: 'pre-wrap', wordBreak: 'break-all', background: 'var(--bg-soft, #f4f6f8)', padding: '8px', borderRadius: '8px' } }, `VAPID_PUBLIC_KEY=${k.publicKey}\nVAPID_PRIVATE_KEY=${k.privateKey}`) : null,
    );
  }).catch(() => {});
  const rap = h('div', { style: { marginTop: '14px' } });
  async function raportari() {
    const { raportari } = await api.get('/platform/raportari');
    const deschise = raportari.filter((r) => r.stare === 'deschisa');
    const decide = async (r, decizie) => {
      await api.post(`/platform/raportari/${r.id}`, { decizie });
      toast(decizie === 'opreste' ? 'Prietenia a fost încheiată.' : 'Chatul a fost redeschis.');
      raportari();
    };
    rap.replaceChildren(
      h('b', {}, `🚩 Mesaje raportate în chat${deschise.length ? ` (${deschise.length} de verificat)` : ''}`),
      deschise.length
        ? h('div', {}, deschise.map((r) => h('div', { style: { border: '1px solid var(--border, #e2e8f0)', borderRadius: '10px', padding: '10px', marginTop: '8px' } },
          h('div', {}, h('b', {}, r.raportor), ' a raportat mesajul lui ', h('b', {}, r.autor), `: „${r.text}”`),
          h('div', { class: 'muted small', style: { margin: '6px 0' } }, r.context.map((m) => h('div', {}, `${m.de}: ${m.text}${m.blocat ? ' (oprit de filtru)' : ''}`))),
          h('div', { class: 'actions' },
            h('button', { class: 'btn btn-sm', onclick: () => decide(r, 'redeschide') }, 'E în regulă, redeschide chatul'),
            h('button', { class: 'btn btn-sm', onclick: () => confirm('Încheiați prietenia dintre cei doi copii?') && decide(r, 'opreste') }, 'Încheie prietenia')))))
        : h('p', { class: 'muted small' }, 'Nicio raportare de verificat.'),
    );
  }
  raportari().catch(() => {});
  // 🎒 codurile after-school-urilor: zilele de Premium pe care le dau familiilor și creditele fiecărui centru
  const coduri = h('div', { style: { marginTop: '14px' } });
  async function centre() {
    const { coduri: l, credite_pe_luna } = await api.get('/platform/coduri-centre');
    if (!l.length) return coduri.replaceChildren();
    const schimba = async (k, b) => {
      try {
        await api.put(`/platform/coduri-centre/${encodeURIComponent(k.cod)}`, b);
        toast(`Codul ${k.cod} a fost schimbat.`);
        centre();
      } catch (e) { toast(e.message); }
    };
    coduri.replaceChildren(
      h('b', {}, '🎒 Codurile after-school-urilor'),
      h('p', { class: 'muted small' }, `Codul dă familiei zile de Premium, o singură dată, fără card. Un credit = o familie venită prin centru care are abonament plătit; ${credite_pe_luna} credite = o lună gratuită din abonamentul centrului.`),
      table(
        [
          { label: 'Centrul', render: (k) => h('div', {}, h('b', {}, k.centru), k.demo ? h('div', { class: 'muted small' }, 'demo: codul nu dă zile') : null) },
          { label: 'Codul', render: (k) => h('code', {}, k.cod) },
          { label: 'Zile', class: 'num', render: (k) => k.zile },
          { label: 'Familii', render: (k) => h('div', { class: 'small' }, `${k.conectate} conectate · ${k.aduse} aduse · ${k.coduri} coduri folosite`) },
          { label: 'Credite', class: 'num', render: (k) => `${k.credite}${k.luni_gratuite ? ` (${k.luni_gratuite} luni)` : ''}` },
          { label: '', render: (k) => h('div', { class: 'actions' },
            h('button', { class: 'btn btn-sm', onclick: () => { const z = prompt(`Câte zile de Premium dă codul ${k.cod}? (7–90)`, String(k.zile)); if (z) schimba(k, { zile: Number(z) }); } }, 'Zilele'),
            h('button', { class: 'btn btn-sm', onclick: () => schimba(k, { activ: !k.activ }) }, k.activ ? 'Oprește' : 'Pornește')) },
        ],
        l,
      ),
    );
  }
  centre().catch(() => {});
  return card('👪 Familii (aplicația pentru acasă)', h('div', {}, body, disc, push, rap, coduri));
}

export async function orgs() {
  const list = h('div');
  const load = async (q = '') => {
    const { orgs } = await api.get(`/platform/orgs?q=${encodeURIComponent(q)}`);
    list.replaceChildren(
      table(
        [
          { label: 'Școala', render: (o) => h('div', {}, h('b', {}, o.name), o.active ? null : h('span', { class: 'badge', style: { marginLeft: '6px' } }, 'Dezactivată'), h('div', { class: 'muted small' }, [o.city, o.county].filter(Boolean).join(', ') || '—')) },
          { label: 'Director', render: (o) => (o.director ? h('div', {}, o.director.name, h('div', { class: 'muted small' }, o.director.email)) : h('span', { class: 'muted' }, '—')) },
          { label: 'Licență', render: (o) => h('div', {}, licenseBadge(o.license.status, o.license.daysLeft), o.license.license ? h('div', { class: 'muted small' }, `până la ${fmtDate(o.license.license.ends_on)}`) : null) },
          { label: 'Elevi', class: 'num', render: (o) => h('span', {}, fmtNum(o.counts.students), o.license.license ? h('span', { class: 'muted small' }, ` / ${fmtNum(o.license.license.max_students)}`) : null) },
          { label: 'Profesori', class: 'num', render: (o) => fmtNum(o.counts.teachers) },
          { label: 'Sesiuni 30 zile', class: 'num', render: (o) => fmtNum(o.sessions30) },
          { label: 'Ultima activitate', render: (o) => h('span', { class: 'muted small nowrap' }, timeAgo(o.counts.last_session_at)) },
        ],
        orgs,
        { onRow: (o) => go(`/platforma/scoli/${o.id}`), empty: q ? 'Nicio școală nu se potrivește căutării.' : 'Nu există încă nicio școală. Adăugați prima școală.' },
      ),
    );
  };
  await load();
  return h(
    'div',
    {},
    pageHead('Școli', { sub: 'Toate școlile de pe platformă', actions: [h('button', { class: 'btn btn-primary', onclick: createOrgModal }, '+ Școală nouă')] }),
    card(null, h('div', {}, h('div', { style: { marginBottom: '12px' } }, searchBox('Căutați după nume, localitate, județ…', load)), list)),
  );
}

function go(path) {
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

export async function orgDetail({ params, refresh }) {
  const [d, ex] = await Promise.all([api.get(`/platform/orgs/${params.id}`), api.get(`/platform/orgs/${params.id}/date-exemplu`).catch(() => null)]);
  const o = d.org;
  const reload = () => refresh();

  const editOrg = () =>
    formModal({
      title: 'Modifică școala',
      wide: true,
      fields: [
        { name: 'name', label: 'Numele școlii', value: o.name, required: true },
        { row: [
          { name: 'type', label: 'Tip', type: 'select', options: ORG_TYPES, value: o.type },
          { name: 'cui', label: 'CUI / CIF', value: o.cui || '' },
        ] },
        { row: [
          { name: 'city', label: 'Localitate', value: o.city || '' },
          { name: 'county', label: 'Județ', value: o.county || '' },
        ] },
        { name: 'address', label: 'Adresă', value: o.address || '' },
        { row: [
          { name: 'email', label: 'Email', type: 'email', value: o.email || '' },
          { name: 'phone', label: 'Telefon', value: o.phone || '' },
        ] },
        { name: 'notes', label: 'Observații interne', type: 'textarea', value: o.notes || '' },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/platform/orgs/${o.id}`, v);
        m.close();
        toast('Datele școlii au fost salvate.');
        reload();
      },
    });

  const toggleActive = async () => {
    const ok = await confirmModal({
      title: o.active ? 'Dezactivați școala?' : 'Reactivați școala?',
      message: o.active
        ? 'Profesorii școlii nu vor mai vedea școala în cont. Datele (clase, elevi, progres) se păstrează.'
        : 'Școala va fi din nou vizibilă pentru profesorii ei.',
      confirmLabel: o.active ? 'Dezactivează' : 'Reactivează',
      danger: !!o.active,
    });
    if (!ok) return;
    await api.put(`/platform/orgs/${o.id}`, { active: !o.active });
    reload();
  };

  const addLicense = () => acordaLicenta({ org: o, onDone: reload });

  const editLicense = (l) =>
    formModal({
      title: 'Modifică licența',
      fields: [
        ...licenseFields(l),
      ],
      onSubmit: async (v, m) => {
        await api.put(`/platform/licenses/${l.id}`, v);
        m.close();
        toast('Licența a fost actualizată.');
        reload();
      },
    });

  const addMember = () =>
    formModal({
      title: 'Adaugă director sau profesor',
      fields: [
        { name: 'name', label: 'Nume și prenume', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'role', label: 'Rol', type: 'select', options: [['director', 'Director'], ['profesor', 'Profesor']] },
      ],
      onSubmit: async (v, m) => {
        const res = await cuContExistent((foloseste) => api.post(`/orgs/${o.id}/members`, foloseste ? { ...v, foloseste_contul: true } : v), v.email);
        if (!res) return;
        m.close();
        if (res.tempPassword) showSecret({ title: 'Cont creat', who: res.member.name, email: res.member.email, password: res.tempPassword, emailTrimis: res.invitatie });
        else toast(`${res.member.name} avea deja cont și a fost adăugat(ă).`);
        reload();
      },
    });

  const resetPw = async (m) => {
    if (!(await confirmModal({ title: 'Resetați parola?', message: `${m.name} va primi o parolă temporară nouă, iar cea veche nu va mai funcționa.`, confirmLabel: 'Resetează' }))) return;
    const res = await api.post(`/platform/users/${m.id}/reset-password`);
    showSecret({ title: 'Parolă resetată', who: m.name, email: m.email, password: res.tempPassword });
  };

  // 📚 datele de exemplu ale contabilității (server/date-exemplu.js): doar administratorul platformei le pune și le șterge
  const ROL_EX = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
  const incarcaExemplu = () =>
    formModal({
      title: '📚 Încarcă date de exemplu (contabilitate)',
      submitLabel: '📚 Încarcă datele de exemplu',
      intro: h('div', {},
        h('p', {}, 'Punem în școală date inventate, ca să se vadă cum arată fluxul în 🕐 Plata cu ora, 🧾 ALOP și CFP, 📑 Bugetul și CAB, 💸 Plăți (OPME), 📅 Forexebug, 💶 Salarii (EduSAL), 📊 Rapoarte și 🗄️ Documentele biroului.'),
        h('p', { class: 'muted small' }, 'Furnizorii, facturile și codurile scriu „exemplu” / „EXEMPLU-…”. Pe aceste pagini școala vede banda „📚 Aici sunt date de exemplu”. Nu se fac conturi noi; un modul în care școala are deja date proprii se sare. Le scoateți oricând cu „🗑️ Șterge datele de exemplu”: pleacă doar ele.')),
      fields: [
        { name: 'user_id', label: 'În numele cui apar aprobările (directorul)', type: 'select', options: (ex?.membri || []).map((m) => [String(m.id), `${m.name} (${ROL_EX[m.role] || m.role})`]), value: String(ex?.membri?.[0]?.id || '') },
      ],
      onSubmit: async (v, m) => {
        const r = await api.post(`/platform/orgs/${o.id}/date-exemplu`, { user_id: Number(v.user_id) || null });
        m.close();
        uitaExemplu(o.id);
        toast(`Am pus datele de exemplu în: ${r.puse.map((x) => x.nume).join(', ')}.${r.sarite.length ? ` Sărite (școala avea deja date): ${r.sarite.map((x) => x.nume).join(', ')}.` : ''}`);
        reload();
      },
    });
  const stergeExemplu = async () => {
    if (!(await confirmModal({ title: 'Ștergeți datele de exemplu?', message: 'Pleacă doar datele de exemplu puse de noi (cu tot ce s-a făcut pe ele, de ex. un pas pe un dosar de exemplu). Ce a trecut școala rămâne.', confirmLabel: '🗑️ Șterge', danger: true }))) return;
    const r = await api.del(`/platform/orgs/${o.id}/date-exemplu`);
    uitaExemplu(o.id);
    toast(`Datele de exemplu au fost șterse (${fmtNum(r.sterse)} rânduri).`);
    reload();
  };
  const cardExemplu = ex
    ? card(
      '📚 Date de exemplu (contabilitate)',
      ex.are
        ? h('div', {},
          h('p', {}, h('b', {}, 'Școala are date de exemplu'), ` (${fmtNum(ex.randuri)} rânduri, puse ${fmtDateTime(ex.incarcat_la)}) în: ${ex.module.map((x) => x.nume).join(', ') || '—'}.`),
          h('p', { class: 'muted small' }, 'Pe paginile acestor module, școala vede banda „📚 Aici sunt date de exemplu, ca să vedeți cum arată fluxul. Le șterge administratorul platformei.”'))
        : h('p', { class: 'muted' }, 'Pentru o școală care vrea să vadă cum arată fluxul contabilității (plata cu ora, ALOP și CFP, bugetul și CAB, plățile, Forexebug, salariile, rapoartele): punem date inventate, marcate „exemplu”, și le scoatem când nu mai trebuie.'),
      [ex.are
        ? h('button', { class: 'btn btn-danger btn-sm', onclick: stergeExemplu }, '🗑️ Șterge datele de exemplu')
        : h('button', { class: 'btn btn-sm', onclick: incarcaExemplu, disabled: !ex.membri.length, title: ex.membri.length ? null : 'Adăugați întâi directorul școlii' }, '📚 Încarcă date de exemplu (contabilitate)')],
    )
    : null;

  const st = o.license;
  return h(
    'div',
    {},
    pageHead(o.name, {
      crumbs: [{ label: 'Școli', href: '/platforma/scoli' }, { label: o.name }],
      sub: h('span', {}, [o.city, o.county].filter(Boolean).join(', ') || '', ' ', licenseBadge(st.status, st.daysLeft), o.active ? null : h('span', { class: 'badge bad', style: { marginLeft: '6px' } }, 'Dezactivată')),
      actions: [
        // portalul organizației, după tip (Flavian, 28.12): grădinița și after-school-ul au portalul lor, școala pe al ei
        o.type === 'gradinita'
          ? h('a', { class: 'btn', href: `/gradinita?org=${o.id}` }, '🧸 Deschide portalul grădiniței')
          : o.type === 'after_school'
            ? h('a', { class: 'btn', href: `/after-school?org=${o.id}` }, '🎒 Deschide portalul after-school-ului')
            : h('a', { class: 'btn', href: `/scoala/${o.id}`, 'data-link': '' }, '🏫 Deschide portalul școlii'),
        h('button', { class: 'btn', onclick: editOrg }, '✏️ Modifică'),
        h('button', { class: `btn ${o.active ? 'btn-danger' : ''}`, onclick: toggleActive }, o.active ? 'Dezactivează' : 'Reactivează'),
      ],
    }),
    h(
      'div',
      { class: 'tiles' },
      tile('Elevi', h('span', {}, fmtNum(o.counts.students), st.license ? h('span', { class: 'muted', style: { fontSize: '1rem' } }, ` / ${fmtNum(st.license.max_students)}`) : null)),
      tile('Profesori', h('span', {}, fmtNum(o.counts.teachers), st.license ? h('span', { class: 'muted', style: { fontSize: '1rem' } }, ` / ${fmtNum(st.license.max_teachers)}`) : null)),
      tile('Clase', fmtNum(o.counts.classes)),
      tile('Sesiuni de joc (30 zile)', fmtNum(d.usage.totals.sessions)),
      tile('Dueluri (30 zile)', fmtNum(d.usage.totals.duels)),
      tile('Zile active (30)', fmtNum(d.usage.totals.activeDays)),
    ),
    card(
      'Licențe',
      table(
        [
          { label: 'Plan', render: (l) => h('b', {}, PLAN_LABEL[l.plan] || l.plan) },
          { label: 'Perioadă', render: (l) => `${fmtDate(l.starts_on)} – ${fmtDate(l.ends_on)}` },
          { label: 'Limite', render: (l) => `${fmtNum(l.max_students)} elevi · ${fmtNum(l.max_teachers)} profesori` },
          { label: 'Preț', class: 'num', render: (l) => (l.price != null ? `${fmtNum(l.price)} lei` : '—') },
          { label: 'Stare', render: (l) => licenseBadge(st.license?.id === l.id ? st.status : l.status === 'activa' && l.ends_on < new Date().toISOString().slice(0, 10) ? 'expirata' : l.status === 'activa' && l.starts_on > new Date().toISOString().slice(0, 10) ? 'viitoare' : l.status) },
          { label: '', render: (l) => actiuniLicenta({ ...l, org_name: o.name, are_urmatoare: d.licenses.some((x) => x.status === 'activa' && x.starts_on > l.starts_on) }, { onEdit: editLicense, onDone: reload }) },
        ],
        d.licenses,
        { empty: 'Școala nu are încă nicio licență.' },
      ),
      [h('button', { class: 'btn btn-primary btn-sm', onclick: addLicense }, '+ Licență nouă')],
    ),
    card('Utilizare în ultimele 30 de zile', barChart(d.usage.perDay.map((x) => ({ day: x.day, value: x.sessions })), { label: 'sesiuni de joc' })),
    h(
      'div',
      { class: 'grid grid-2', style: { marginTop: '16px' } },
      card(
        'Directori și profesori',
        table(
          [
            { label: 'Nume', render: (m) => h('div', {}, h('b', {}, m.name), h('div', { class: 'muted small' }, m.email)) },
            { label: 'Rol', render: (m) => h('span', { class: `badge ${m.role === 'director' ? 'info' : ''}` }, ROLE_LABEL[m.role]) },
            { label: 'Ultima autentificare', render: (m) => h('span', { class: 'muted small' }, m.active ? timeAgo(m.last_login_at) : 'dezactivat') },
            { label: '', render: (m) => h('button', { class: 'btn btn-sm', onclick: () => resetPw(m) }, 'Resetează parola') },
          ],
          d.members.filter((m) => m.active),
          { empty: 'Nu există încă profesori.' },
        ),
        [h('button', { class: 'btn btn-sm', onclick: addMember }, '+ Adaugă')],
      ),
      card(
        'Clase',
        table(
          [
            { label: 'Clasa', render: (c) => link(`/clasa/${c.id}`, c.name) },
            { label: 'Diriginte / învățător', render: (c) => c.homeroom_name || h('span', { class: 'muted' }, 'nealocat') },
            { label: 'Elevi', class: 'num', render: (c) => fmtNum(c.students) },
          ],
          d.classes,
          { empty: 'Școala nu are încă clase.' },
        ),
      ),
    ),
    cardExemplu,
    o.notes ? card('Observații interne', h('p', { style: { whiteSpace: 'pre-wrap' } }, o.notes)) : null,
  );
}

// ---------- Utilizatori ----------
export async function users({ user: me }) {
  const list = h('div');
  let q = '';
  const load = async () => {
    const { users } = await api.get(`/platform/users?q=${encodeURIComponent(q)}`);
    list.replaceChildren(
      table(
        [
          { label: 'Nume', render: (u) => h('div', {}, h('b', {}, u.name), h('div', { class: 'muted small' }, u.email)) },
          { label: 'Rol', render: (u) => (u.is_superadmin ? h('span', { class: 'badge info' }, 'Administrator platformă') : h('span', { class: 'small' }, u.orgs || h('span', { class: 'muted' }, 'fără școală'))) },
          { label: 'Stare', render: (u) => (u.active ? (u.must_change_password ? h('span', { class: 'badge warn' }, 'Nu s-a autentificat încă') : h('span', { class: 'badge good' }, 'Activ')) : h('span', { class: 'badge bad' }, 'Dezactivat')) },
          { label: 'Ultima autentificare', render: (u) => h('span', { class: 'muted small' }, timeAgo(u.last_login_at)) },
          {
            label: '',
            render: (u) =>
              h(
                'div',
                { class: 'actions' },
                h('button', { class: 'btn btn-sm', onclick: () => resetPw(u) }, 'Resetează parola'),
                u.id === me.id ? null : h('button', { class: `btn btn-sm ${u.active ? 'btn-danger' : ''}`, onclick: () => toggle(u) }, u.active ? 'Dezactivează' : 'Activează'),
              ),
          },
        ],
        users,
      ),
    );
  };
  const resetPw = async (u) => {
    if (!(await confirmModal({ title: 'Resetați parola?', message: `${u.name} va primi o parolă temporară nouă.`, confirmLabel: 'Resetează' }))) return;
    const res = await api.post(`/platform/users/${u.id}/reset-password`);
    showSecret({ title: 'Parolă resetată', who: u.name, email: u.email, password: res.tempPassword });
  };
  const toggle = async (u) => {
    if (u.active && !(await confirmModal({ title: 'Dezactivați contul?', message: `${u.name} nu se va mai putea autentifica.`, confirmLabel: 'Dezactivează', danger: true }))) return;
    await api.put(`/platform/users/${u.id}`, { active: !u.active });
    load();
  };
  const addAdmin = () =>
    formModal({
      title: 'Administrator nou al platformei',
      intro: h('p', { class: 'muted' }, 'Administratorii platformei văd toate școlile și pot acorda licențe. Directorii și profesorii se adaugă din pagina școlii.'),
      fields: [
        { name: 'name', label: 'Nume și prenume', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
      ],
      onSubmit: async (v, m) => {
        const res = await api.post('/platform/users', v);
        m.close();
        showSecret({ title: 'Cont creat', who: res.user.name, email: res.user.email, password: res.tempPassword, emailTrimis: res.invitatie });
        load();
      },
    });
  await load();
  return h(
    'div',
    {},
    pageHead('Utilizatori', { sub: 'Toate conturile de pe platformă', actions: [h('button', { class: 'btn btn-primary', onclick: addAdmin }, '+ Administrator platformă')] }),
    card(null, h('div', {}, h('div', { style: { marginBottom: '12px' } }, searchBox('Căutați după nume sau email…', (v) => ((q = v), load()))), list)),
  );
}

// ---------- Jurnal ----------

// ---------- Întrebări raportate (butonul 🚩 din jocuri) ----------
const STARI_RAP = [['noua', 'De verificat'], ['rezolvata', 'Rezolvate'], ['ignorata', 'Ignorate']];
export async function intrebariRaportate() {
  let stare = 'noua';
  const lista = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const file = h('div', { class: 'pastile-admin' });
  async function load() {
    const { intrebari } = await api.get(`/platform/intrebari-raportate?stare=${stare}`);
    file.replaceChildren(...STARI_RAP.map(([k, t]) => h('button', { class: `btn btn-sm ${k === stare ? 'btn-primary' : ''}`, onclick: () => ((stare = k), load()) }, t)));
    const schimba = async (q, nou) => {
      const r = await api.post(`/platform/intrebari-raportate/${q.id}`, { stare: nou });
      toast(nou === 'rezolvata' ? 'Marcată ca rezolvată.' : nou === 'ignorata' ? 'Raportarea a fost ignorată.' : 'Mutată înapoi la „De verificat”.');
      window.dispatchEvent(new CustomEvent('raportari-intrebari', { detail: r.noi }));
      load();
    };
    lista.replaceChildren(
      intrebari.length
        ? h('div', { class: 'rap-lista' }, intrebari.map((q) =>
            h('div', { class: 'rap-card' },
              h('div', { class: 'rap-sus' },
                h('span', { class: 'badge' }, numeMaterie(q.subject) || '—'),
                q.topic ? h('span', { class: 'muted small' }, q.topic) : null,
                q.raportari.length > 1 ? h('span', { class: 'badge bad' }, `raportată de ${q.raportari.length} ori`) : null,
                h('span', { class: 'muted small', style: { marginLeft: 'auto' } }, timeAgo(q.la)),
              ),
              h('div', { class: 'rap-enunt' }, q.visual ? `${q.visual} ` : '', q.prompt),
              q.choices.length ? h('ol', { class: 'rap-variante', type: 'A' }, q.choices.map((c) => h('li', { class: c === q.corect ? 'corecta' : '' }, c, c === q.corect ? ' ✔ (socotit corect)' : ''))) : null,
              h('div', { class: 'rap-motive-lista' }, q.raportari.map((r) => h('div', {}, h('b', {}, r.motiv), r.comentariu ? `: „${r.comentariu}”` : '', h('span', { class: 'muted small' }, ` · ${r.cine || 'fără cont'} · ${r.sursa || ''} · ${fmtDateTime(r.la)}`)))),
              h('div', { class: 'muted small' }, [q.gen && `Generator: ${q.gen}`, q.lectie && `Lecția: ${q.lectie}`].filter(Boolean).join(' · ')),
              h('div', { class: 'actions' },
                stare !== 'rezolvata' ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => schimba(q, 'rezolvata') }, '✔ Am reparat-o') : null,
                stare !== 'ignorata' ? h('button', { class: 'btn btn-sm', onclick: () => schimba(q, 'ignorata') }, 'Întrebarea e corectă (ignoră)') : null,
                stare !== 'noua' ? h('button', { class: 'btn btn-sm', onclick: () => schimba(q, 'noua') }, 'Înapoi la „De verificat”') : null,
              ),
            )))
        : h('p', { class: 'muted' }, stare === 'noua' ? 'Nicio întrebare de verificat. 🎉' : 'Nimic aici.'),
    );
  }
  await load();
  return h('div', {}, pageHead('Întrebări raportate', { sub: 'Întrebările pe care elevii sau profesorii le-au semnalat ca greșite, cu butonul 🚩 din jocuri' }), card(null, h('div', {}, file, lista)));
}

// ---------- Pregătirea pentru lansare: verificări, copii de siguranță, email de test ----------
export async function lansare() {
  const cont = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const mb = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
  async function load() {
    const s = await api.get('/platform/stare');
    const rand = (ok, titlu, detaliu, actiune) =>
      h('div', { class: `lans-rand ${ok === true ? 'ok' : ok === false ? 'rau' : 'info'}` },
        h('span', { class: 'lans-ic' }, ok === true ? '✅' : ok === false ? '⚠️' : 'ℹ️'),
        h('div', { class: 'lans-text' }, h('b', {}, titlu), h('div', { class: 'muted small' }, detaliu)),
        actiune || null);
    const testEmail = h('button', { class: 'btn btn-sm', disabled: !s.email.configurat, onclick: async (e) => {
      e.target.disabled = true;
      try {
        const r = await api.post('/platform/email/test');
        toast(`Email trimis la ${r.catre}. Verificați și dosarul Spam.`);
      } catch (ex) {
        toast(ex.message, 'error');
      } finally {
        e.target.disabled = false;
      }
    } }, '✉️ Trimite-mi un email de test');
    const copieAcum = h('button', { class: 'btn btn-sm', onclick: async () => {
      try {
        await api.post('/platform/copii/acum');
        toast('Copia de azi a fost făcută.');
        load();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } }, '💾 Fă copia acum');
    const toateOk = s.baza.peDisc && s.copii.ultima && s.email.configurat && !s.demo && s.cookieSigur && s.adresa;
    cont.replaceChildren(
      toateOk
        ? h('div', { class: 'lans-banner ok' }, '🚀 Totul e pregătit pentru lansare.')
        : h('div', { class: 'lans-banner' }, 'Rezolvă punctele cu ⚠️ înainte de lansare. Cele mai multe se fac din Render → serviciul jocuri-educative → Environment / Disks.'),
      card('Datele platformei', h('div', { class: 'lans-lista' },
        rand(s.baza.peDisc, 'Baza de date pe un disc permanent', s.baza.peDisc ? `Fișierul: ${s.baza.fisier}` : 'Acum datele se pot pierde la fiecare publicare. În Render: plan Starter, apoi Disks → Add disk (cale /var/data), iar DB_FILE = /var/data/platforma.db.'),
        rand(!!s.copii.externa?.pornita && !s.copii.externa.eroare, 'Copie criptată în alt loc (UE)', !s.copii.externa?.pornita
          ? (s.copii.externa?.eroare ? `Setările nu sunt bune: ${s.copii.externa.eroare}` : 'Nu e pornită. Copiile stau acum doar pe discul serverului. Se pornește din Render cu variabilele BACKUP_S3_ENDPOINT, BACKUP_S3_REGIUNE, BACKUP_S3_GALEATA, BACKUP_S3_CHEIE_ID, BACKUP_S3_SECRET și BACKUP_CHEIE (vedeți docs/copie-externa.md).')
          : s.copii.externa.eroare ? `Ultima încercare n-a mers: ${s.copii.externa.eroare}. Se reîncearcă singură la fiecare oră.`
            : s.copii.externa.la ? `Ultima copie trimisă: ${fmtDateTime(s.copii.externa.la)} (${s.copii.externa.ultima}), criptată.` : 'Pornită. Copia zilei pleacă la următoarea verificare (în cel mult o oră).'),
        rand(!!s.copii.ultima, 'Copii de siguranță zilnice', s.copii.ultima ? `Ultima: ${fmtDateTime(s.copii.ultima.data)} (${mb(s.copii.ultima.marime)}). Păstrăm ultimele ${s.copii.pastram} zile, în ${s.copii.dosar}.` : 'Încă nu există nicio copie. Prima se face singură la un minut după pornire; o puteți face și acum.', h('div', { class: 'actions' }, copieAcum, h('a', { class: 'btn btn-sm btn-primary', href: '/api/platform/copii/descarca', download: '' }, '⬇️ Descarcă o copie'))),
        s.copii.lista.length > 1 ? h('div', { class: 'muted small lans-copii' }, 'Copii recente: ', s.copii.lista.map((c) => `${c.nume.slice(10, 20)} (${mb(c.marime)})`).join(' · ')) : null,
        h('p', { class: 'muted small' }, 'Sfat: descărcați o copie o dată pe săptămână și păstrați-o și pe calculatorul dumneavoastră sau în Google Drive.'),
      )),
      card('Emailuri', h('div', { class: 'lans-lista' },
        rand(s.email.configurat, 'Trimiterea emailurilor (Brevo)', s.email.configurat ? `Expeditor: ${s.email.expeditor}` : 'Lipsesc BREVO_API_KEY și EMAIL_FROM în Render → Environment. Fără ele nu merg „Am uitat parola”, invitațiile și rezumatele pentru părinți.', testEmail),
        rand(!!s.adresa, 'Adresa platformei în linkuri', s.adresa ? s.adresa : 'Puneți PUBLIC_URL (de ex. https://jocuri.dscs.ro) în Render, ca linkurile din emailuri să ducă la adresa corectă.'),
      )),
      card('Siguranță', h('div', { class: 'lans-lista' },
        rand(!s.demo, 'Școala demo oprită', s.demo ? 'SEED_DEMO = 1: se creează „Școala Gimnazială Demo” cu parola cunoscută demo1234. Puneți SEED_DEMO = 0 și dezactivați conturile demo din Utilizatori.' : 'Nu se mai creează conturi demo.'),
        rand(s.cookieSigur, 'Conexiune sigură (HTTPS)', s.cookieSigur ? 'Sesiunile merg doar prin HTTPS.' : 'Puneți COOKIE_SECURE = 1 în Render.'),
        rand(s.parolaAdmin ? null : false, 'Parola administratorului', 'Schimbați din „Contul meu” parola contului dumneavoastră de administrator cu una lungă, pe care n-o mai folosiți în altă parte. Cheile vechi trimise pe chat sau email trebuie înlocuite (Render → Account → API keys).'),
      )),
      card('Opțional', h('div', { class: 'lans-lista' },
        rand(s.plata ? true : null, 'Plăți online (Stripe)', s.plata ? 'Configurate.' : 'Neconfigurate: abonamentele Premium pentru familii nu se pot plăti încă. Se pot porni și după lansare.'),
      )),
      card('🧸 Produsele noi (grădiniță, after-school, desene)', h('div', { class: 'lans-lista' },
        (s.produse || []).map((p) => rand(p.pornit ? true : null, p.nume,
          `${p.pornit ? 'Pornit: se vede pentru toată lumea.' : 'Oprit: nu se vede nicăieri (rămâne oprit până la lansarea lui).'}${p.comutator === 'render' ? ` Comutatorul e pe Render (${p.variabila}).` : ''}`,
          p.comutator === 'render' ? null : h('button', { class: `btn btn-sm ${p.pornit ? '' : 'btn-primary'}`, onclick: async (e) => {
            e.target.disabled = true;
            try {
              await api.post(`/platform/produse/${p.cheie}`, { pornit: !p.pornit });
              toast(p.pornit ? `${p.nume}: oprit.` : `${p.nume}: pornit.`);
              load();
            } catch (ex) {
              toast(ex.message, 'error');
              e.target.disabled = false;
            }
          } }, p.pornit ? '⏸️ Oprește' : '▶️ Pornește'))),
      )),
    );
  }
  await load();
  return h('div', {}, pageHead('Pregătire pentru lansare', { sub: 'Ce mai trebuie verificat înainte ca școlile și familiile să înceapă să folosească platforma' }), cont);
}

// ---------- Comunitatea învățătorilor: administratorul vede tot ce e împărtășit și poate scoate ce nu e potrivit ----------
export async function comunitateAdmin() {
  const lista = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const total = h('span', { class: 'muted small' });
  let cauta = '';
  async function load() {
    const qs = new URLSearchParams({ ordine: 'noi' });
    if (cauta) qs.set('q', cauta);
    const r = await api.get(`/comunitate/intrebari?${qs}`);
    total.textContent = r.total === 1 ? '1 întrebare împărtășită' : `${r.total} întrebări împărtășite`;
    lista.replaceChildren(r.questions.length
      ? h('div', { class: 'rap-lista' }, r.questions.map((q) =>
          h('div', { class: 'rap-card' },
            h('div', { class: 'rap-sus' },
              h('span', { class: 'badge' }, numeMaterie(q.subject) || '—'),
              h('span', { class: 'muted small' }, `Clasa ${q.grade === 0 ? 'pregătitoare' : q.grade}`),
              h('span', { class: 'muted small', style: { marginLeft: 'auto' } }, timeAgo(q.shared_at)),
            ),
            h('div', { class: 'rap-enunt' }, q.visual ? `${q.visual} ` : '', q.prompt),
            h('div', { class: 'muted small' }, `Răspuns: ${q.answer}`),
            h('div', { class: 'muted small' }, `✍️ ${q.autor} · ${q.scoala} · ❤️ ${q.likes}`, q.copii ? ` · luată de ${q.copii} ${q.copii === 1 ? 'dată' : 'ori'}` : ''),
            h('div', { class: 'actions' }, butonRetrage(q, load)),
          )))
      : h('div', { class: 'empty' }, cauta ? 'Nicio întrebare nu se potrivește.' : 'Încă nu a împărtășit nimeni întrebări.'));
  }
  load().catch((ex) => lista.replaceChildren(h('div', { class: 'empty' }, ex.message)));
  return h('div', {},
    pageHead('🌍 Comunitatea învățătorilor', { sub: 'Întrebările împărtășite între școli. Dacă vedeți una nepotrivită sau greșită, o scoateți din comunitate; rămâne doar în școala autorului.' }),
    card(null, h('div', {}, h('div', { class: 'actions', style: { marginBottom: '12px' } }, searchBox('Căutați…', (t) => ((cauta = t.trim()), load())), total), lista)));
}

// ---------- 📊 Statistici de utilizare (server/statistici.js) ----------
// ce secțiuni se folosesc cel mai mult în fiecare produs și ofertele Premium văzute/apăsate de fiecare familie
const NUME_SECTIUNI = {
  drum: '🗺️ Drumul', sah: '♟️ Șahul', muzeu: '🏛️ Muzeul', oras: '🏙️ Orașul Isteț', povesti: '📖 Poveștile', gradina: '🌱 Grădina',
  culori: '🎨 Bătălia Culorilor', cartile: '🃏 Jocurile de cărți', duel: '⚔️ Duelul', 'duel-live': '⚔️ Duelul live', dueluri: '⚔️ Dueluri',
  'duel-parinte': '⚔️ Duel cu părintele', magazin: '🛒 Magazinul', garderoba: '👕 Garderoba', cufar: '🧰 Cufărul', meserii: '👷 Meseriile',
  sporturi: '⚽ Sporturile', 'stiai-azi': '💡 Știai că?', animale: '🐾 Animalele', desene: '🖌️ Desenele', traseu: '🧭 Traseul',
  'trasee-mele': '🧭 Traseele mele', en: '📝 Simulări EN', 'en-parinte': '📝 EN (părinte)', trofee: '🏆 Trofeele', abtibilduri: '🌟 Abțibildurile',
  'harta-mea': '🗺️ Harta mea', raport: '📊 Raportul părintelui', 'raport-anual': '📄 Raportul anual', fise: '📄 Fișele', kooli: '🦉 Kooli',
  recapitulare: '🔁 Recapitularea', 'marea-provocare': '🏁 Marea provocare', concurs: '🏆 Concursul', comunitate: '🌍 Comunitatea', lume: '🌍 Lumea',
  'joc-online': '🎮 Joc online', 'joc-acasa': '🎮 Jocurile clasei', 'lectie-joc': '🎮 Lecția-joc', 'lectie-animata': '🎬 Lecția animată',
  'jocuri-clasice': '🎲 Jocuri clasice', promisiune: '🤝 Promisiunea', 'duel-parinte/copil': '⚔️ Duel cu părintele',
  acasa: '🏠 Pagina de start', gandesc: '🤔 Gândesc', numaram: '🔢 Numărăm', noapte: '🌙 Povestea de noapte',
  prezenta: '✅ Prezența', copii: '👧 Copiii', anunturi: '📣 Anunțurile', cereri: '✉️ Cererile', 'prezenta-luna': '📅 Tabelul lunii',
  meniu: '🍽️ Meniul', personal: '👥 Personalul', grupe: '🧸 Grupele', grupa: '🧸 Grupa', bilete: '🎟️ Biletele', educatoare: '👩‍🏫 Educatoarele',
};
const SCURT_CARLIG = { timp_gata: '⏰ minutele gata', card_plan: '⭐ cardul planului', mici_setari: '🧸 setările celor mici', mici_noapte: '🌙 povestea de noapte', plata: '💳 plata' };
const numeSectiune = (s) => NUME_SECTIUNI[s] || (s.includes('/') ? h('code', {}, '/' + s) : s);
const ascunde = (e) => String(e || '').replace(/^(.{2})[^@]*(@.*)$/, '$1***$2');

// 📣 De unde vin conturile noi (server/sursa-cont.js): codul UTM din linkul reclamei și răspunsul la „De unde ați aflat de noi?”
function cardSurse(su) {
  const coloane = (numeRand, gol) => [
    { label: numeRand, render: (x) => h('div', {}, x.cheie === null ? h('span', { class: 'muted' }, gol) : h('b', {}, x.nume || x.cheie), x.detalii.length ? h('div', { class: 'muted small' }, x.detalii.map((d) => `${d.text} (${d.n})`).join(' · ')) : null) },
    { label: 'Familii', class: 'num', render: (x) => fmtNum(x.familie) },
    { label: 'Școli', class: 'num', render: (x) => fmtNum(x.scoala) },
    { label: 'Centre', class: 'num', render: (x) => fmtNum(x.centru) },
    { label: `Ultimele ${su.zile} zile`, class: 'num', render: (x) => h('b', {}, fmtNum(x.perioada)) },
    { label: 'De la început', class: 'num', render: (x) => fmtNum(x.total) },
  ];
  return card('📣 De unde vin conturile noi', h('div', {},
    h('p', { class: 'muted' }, `Conturi noi în ultimele ${su.zile} zile: ${fmtNum(su.conturi.perioada)} (de la început: ${fmtNum(su.conturi.total)}). Sursa e codul UTM din linkul postării sau al reclamei (utm_source; dedesubt, campaniile), păstrat doar în fila browserului până la crearea contului, fără cookie. Răspunsul „De unde ați aflat de noi?” e opțional. Fără conturile demo.`),
    table(coloane('Sursa (UTM)', 'Fără cod UTM'), su.surse, { empty: 'Niciun cont încă.' }),
    h('h4', { style: { margin: '16px 0 6px' } }, 'De unde ați aflat de noi?'),
    table(coloane('Răspunsul', 'Fără răspuns'), su.raspunsuri, { empty: 'Niciun cont încă.' })));
}

export async function statistici() {
  const cont = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let zile = 30;
  const alege = h('div', { class: 'actions' }, ...[7, 30, 90].map((z) => h('button', { class: `btn btn-sm ${z === zile ? 'btn-primary' : ''}`, onclick: () => ((zile = z), load()) }, `Ultimele ${z} zile`)));
  async function load() {
    alege.querySelectorAll('button').forEach((b) => b.classList.toggle('btn-primary', b.textContent.includes(` ${zile} `)));
    const [r, su] = await Promise.all([api.get(`/platform/statistici?zile=${zile}`), api.get(`/platform/statistici/surse?zile=${zile}`).catch(() => null)]);
    const pr = r.produse.map((p) =>
      card(p.nume, h('div', {},
        h('div', { class: 'tiles' }, tile('Utilizatori activi', fmtNum(p.activi), 'conturi diferite în perioadă'), tile('Deschideri', fmtNum(p.deschideri), 'aceeași persoană: o dată la 10 minute')),
        p.pe_zile.length > 1 ? barChart(p.pe_zile.map((d) => ({ day: d.zi, value: d.activi })), { label: 'activi pe zi', height: 140 }) : null,
        table(
          [
            { label: 'Secțiunea', render: (s) => numeSectiune(s.sectiune) },
            { label: 'Deschideri', class: 'num', render: (s) => fmtNum(s.deschideri) },
            { label: 'Persoane', class: 'num', render: (s) => fmtNum(s.unici) },
            { label: '', render: (s) => h('div', { class: 'stat-bara' }, h('span', { style: { width: `${Math.round((100 * s.deschideri) / (p.sectiuni[0]?.deschideri || 1))}%` } })) },
          ],
          p.sectiuni,
          { empty: 'Nicio deschidere în perioada aleasă.' },
        ))));
    const carlige = card('⭐ Ofertele Premium (doar părinții le văd)', h('div', {},
      h('p', { class: 'muted' }, 'Pentru fiecare loc unde apare oferta: de câte ori a fost văzută și apăsată, de câte familii, și câte dintre ele au acum Premium. Familiile care au deja Premium nu se numără.'),
      table(
        [
          { label: 'Locul', render: (c) => c.nume },
          { label: 'Văzută', class: 'num', render: (c) => fmtNum(c.vazut) },
          { label: 'Apăsată', class: 'num', render: (c) => fmtNum(c.apasat) },
          { label: 'Familii', class: 'num', render: (c) => fmtNum(c.familii) },
          { label: 'Au Premium acum', class: 'num', render: (c) => fmtNum(c.premium_acum) },
        ],
        r.carlige,
      )));
    const familii = card('👪 Ofertele Premium, pe familii', h('div', {},
      h('p', { class: 'muted' }, 'Primele 100 de familii după interes (o apăsare cântărește cât trei vizualizări).'),
      table(
        [
          { label: 'Părinte', render: (f) => h('div', {}, h('b', {}, f.name || '—'), h('div', { class: 'muted small' }, ascunde(f.email))) },
          { label: 'Văzute', class: 'num', render: (f) => fmtNum(f.vazut) },
          { label: 'Apăsate', class: 'num', render: (f) => fmtNum(f.apasat) },
          { label: 'Unde', render: (f) => h('div', { class: 'muted small', style: { minWidth: '150px' } }, f.carlige.map((c) => SCURT_CARLIG[c] || c).join(' · ')) },
          { label: 'Când', render: (f) => (f.prima === f.ultima ? fmtDate(f.prima) : `${fmtDate(f.prima)} – ${fmtDate(f.ultima)}`) },
          { label: 'Acum', render: (f) => (f.premium ? '⭐ Premium' : f.plati ? '💳 a început plata' : 'Gratuit') },
        ],
        r.familii,
        { empty: 'Nicio familie nu a văzut încă o ofertă în perioada aleasă.' },
      )));
    cont.replaceChildren(...(su ? [cardSurse(su)] : []), ...pr, carlige, familii);
  }
  load().catch((e) => cont.replaceChildren(h('p', { class: 'muted' }, `Nu s-au putut încărca: ${e.message}`)));
  return h('div', {},
    pageHead('📊 Statistici de utilizare', { sub: 'Ce secțiuni se folosesc cel mai mult în fiecare produs și ce oferte Premium văd familiile. Fără nume de copii și fără ce face fiecare copil: doar numărări, păstrate 120 de zile.' }),
    alege, cont);
}

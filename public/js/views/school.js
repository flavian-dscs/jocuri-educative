// Portalul școlii: director, diriginți / învățători, profesori.
import { api } from '../api.js';
import { pastreazaSarbatori } from '../sarbatori.js';
import { bandaCalendar, alegereVacanta } from '../calendar-ui.js';
import { cardGratuit } from './inscriere-scoala.js';
import {
  h,
  card,
  tile,
  table,
  pageHead,
  formModal,
  modal,
  confirmModal,
  showSecret,
  searchBox,
  licenseBadge,
  toast,
  fmtDate,
  fmtNum,
  timeAgo,
  link,
  ROLE_LABEL,
  PLAN_LABEL,
} from '../ui.js';
import { barChart } from '../charts.js';
import { avatar } from '../avatar.js';
import { activityTable } from './jurnal-tabel.js';
import { cardLicentaScoala } from './licente.js';

export const GRADES = [
  [0, 'Clasa pregătitoare'],
  [1, 'Clasa I'],
  [2, 'Clasa a II-a'],
  [3, 'Clasa a III-a'],
  [4, 'Clasa a IV-a'],
  [5, 'Clasa a V-a'],
  [6, 'Clasa a VI-a'],
  [7, 'Clasa a VII-a'],
  [8, 'Clasa a VIII-a'],
  [9, 'Clasa a IX-a'],
  [10, 'Clasa a X-a'],
  [11, 'Clasa a XI-a'],
  [12, 'Clasa a XII-a'],
];
export const homeroomTitle = (grade) => (Number(grade) <= 4 ? 'Învățător' : 'Diriginte');

export function studentCell(s, size = 34) {
  return h(
    'div',
    { class: 'student-cell' },
    avatar(s, size),
    h('div', {}, h('b', {}, `${s.first_name} ${s.last_name}`), h('div', { class: 'muted small' }, s.rank ? `${s.rank}` : '')),
  );
}

export const levelPill = (level) => h('span', { class: 'level-pill' }, `Nv. ${level}`);
export const coins = (n) => h('span', { class: 'coins' }, h('span', { class: 'coin' }), fmtNum(n));
export const xpBar = (s) =>
  h('div', { class: 'xpbar', title: s.levelSize ? `${s.levelXp} / ${s.levelSize} XP până la nivelul următor` : 'Nivel maxim' }, h('div', { style: { width: `${s.levelSize ? Math.round((s.levelXp / s.levelSize) * 100) : 100}%` } }));

async function loadOrg(orgId) {
  return api.get(`/orgs/${orgId}`);
}

function licenseNotice(info) {
  const st = info.license;
  if (st.license?.plan === 'demo' && ['activa', 'expira_curand'].includes(st.status)) {
    return h('div', { class: 'card', style: { background: 'var(--good-bg)', marginBottom: '16px' } },
      // ultima zi e inclusă: pe 5 februarie mai e „o zi”
      h('b', {}, `🎁 ${info.org?.gratuit_la ? 'Perioada gratuită' : 'Luna gratuită'}: toate jocurile, până pe ${fmtDate(st.license.ends_on)} (${st.daysLeft + 1 === 1 ? 'ultima zi' : `încă ${st.daysLeft + 1} zile`}).`),
      h('div', { class: 'small' }, 'Pentru licența pe tot anul școlar, scrie-ne la contact@digitalitysmart.ro.'));
  }
  if (st.status === 'activa') return null;
  const msg = {
    expira_curand: `Licența școlii expiră în ${st.daysLeft} zile (${fmtDate(st.license?.ends_on)}). Pentru reînnoire scrieți-ne la contact@digitalitysmart.ro sau introduceți un cod de licență în pagina școlii.`,
    expirata: `Licența școlii a expirat la ${fmtDate(st.license?.ends_on)}. Jocurile nu mai pot fi pornite până la reînnoire (cod de licență în pagina școlii sau contact@digitalitysmart.ro).`,
    suspendata: 'Licența școlii este suspendată. Jocurile nu pot fi pornite.',
    viitoare: `Licența școlii începe la ${fmtDate(st.license?.starts_on)}.`,
    fara: 'Școala nu are încă o licență. Jocurile nu pot fi pornite.',
  }[st.status];
  return h('div', { class: 'card', style: { background: st.status === 'expira_curand' || st.status === 'viitoare' ? 'var(--warn-bg)' : 'var(--bad-bg)', marginBottom: '16px', fontWeight: 700 } }, '⚠️ ', msg);
}

// ---------- Panoul școlii ----------
export async function dashboard(ctx) {
  const { params } = ctx;
  const orgId = params.orgId;
  const info = await loadOrg(orgId);
  // panoul școlii e al directorului; profesorii ajung aici din „Școala” (de ex. de la Raportul ÎR): le arătăm clasele lor
  if (!['director', 'superadmin'].includes(info.role)) {
    ctx.navigate(`/scoala/${orgId}/clasele-mele`, { replace: true });
    return h('div');
  }
  const [u, gratuit] = await Promise.all([api.get(`/orgs/${orgId}/usage`), info.org.gratuit_la ? cardGratuit(orgId) : null]);
  const st = info.license;
  const lic = st.license;
  return h(
    'div',
    {},
    pageHead(info.org.name, { sub: `Anul școlar ${info.schoolYear} · ${ROLE_LABEL[info.role]}` }),
    gratuit || licenseNotice(info),
    h(
      'div',
      { class: 'tiles' },
      tile('Licență', licenseBadge(st.status, st.daysLeft), lic ? `${PLAN_LABEL[lic.plan] || lic.plan} · până la ${fmtDate(lic.ends_on)}` : null),
      tile('Elevi', fmtNum(info.counts.students), lic ? `din ${fmtNum(lic.max_students)} permiși` : null),
      tile('Profesori', fmtNum(info.counts.teachers), lic ? `din ${fmtNum(lic.max_teachers)} permiși` : null),
      tile('Clase', fmtNum(info.counts.classes)),
      tile('Sesiuni de joc (30 zile)', fmtNum(u.usage.totals.sessions)),
      tile('Dueluri (30 zile)', fmtNum(u.usage.totals.duels)),
    ),
    info.role === 'director' ? cardLicentaScoala(orgId, { laActivare: () => dispatchEvent(new PopStateEvent('popstate')) }) : null,
    ['director', 'superadmin'].includes(info.role) ? setariScoala(info.org) : null,
    card('Sesiuni de joc pe zile', barChart(u.usage.perDay.map((x) => ({ day: x.day, value: x.sessions })), { label: 'sesiuni de joc' })),
    h(
      'div',
      { class: 'grid grid-3', style: { marginTop: '16px' } },
      card(
        'Cele mai active clase',
        table([{ label: 'Clasa', render: (c) => link(`/clasa/${c.id}`, c.name) }, { label: 'Sesiuni', class: 'num', render: (c) => fmtNum(c.sessions) }], u.topClasses, { empty: 'Încă nu s-a jucat.' }),
      ),
      card(
        'Cei mai activi profesori',
        table([{ label: 'Profesor', render: (t) => t.name }, { label: 'Sesiuni', class: 'num', render: (t) => fmtNum(t.sessions) }], u.topTeachers, { empty: 'Încă nu s-a jucat.' }),
      ),
      card(
        'Top elevi din școală',
        table(
          [
            { label: 'Elev', render: (s) => link(`/elev/${s.id}`, studentCell(s, 28)) },
            { label: 'Clasa', render: (s) => h('span', { class: 'small' }, s.class_name || '—') },
            { label: 'Nivel', render: (s) => levelPill(s.level) },
          ],
          u.topStudents,
          { empty: 'Nu există încă elevi.' },
        ),
      ),
    ),
  );
}

/** Setările școlii (doar directorul). */
function setariScoala(org) {
  const bifa = h('input', {
    type: 'checkbox',
    checked: !!org.zi_clasament,
    onchange: async (e) => {
      try {
        await api.put(`/orgs/${org.id}/setari`, { zi_clasament: e.target.checked });
        toast(e.target.checked ? 'Elevii văd obiectivul comun al clasei la provocarea zilei.' : 'Fiecare elev își vede doar zilele lui.');
      } catch (ex) {
        e.target.checked = !e.target.checked;
        toast(ex.message, 'error');
      }
    },
  });
  const religie = h('input', {
    type: 'checkbox',
    checked: org.sarbatori_religioase !== 0,
    onchange: async (e) => {
      try {
        await api.put(`/orgs/${org.id}/setari`, { sarbatori_religioase: e.target.checked });
        org.sarbatori_religioase = e.target.checked ? 1 : 0;
        pastreazaSarbatori(org);
        toast(e.target.checked ? 'Sărbătorile religioase și poveștile din Biblie se văd din nou la școală.' : 'Sărbătorile religioase și poveștile din Biblie nu se mai văd la școală.');
      } catch (ex) {
        e.target.checked = !e.target.checked;
        toast(ex.message, 'error');
      }
    },
  });
  return card('⚙️ Setările școlii', h('div', { class: 'stack' },
    h('label', { class: 'lectie-opt' }, religie, h('span', {}, h('b', {}, '🕯️ Sărbătorile religioase și poveștile din Biblie'), h('div', { class: 'muted small' }, 'Pornit: în jocuri, cărți, Atelier și la Povești adevărate apar și Paștele, Crăciunul, colindele și poveștile din Biblie. Oprit: jocurile nu mai pun aceste întrebări, iar cărțile, modelele de colorat și poveștile acestea nu mai apar în listele școlii. Lecțiile din programă (de exemplu colindele, la Muzică) rămân; învățătorul alege dacă le predă. Acasă, familia vede tot.'))),
    h('label', { class: 'lectie-opt' }, bifa, h('span', {}, h('b', {}, '🎯 La provocarea zilei, elevii văd obiectivul comun al clasei'), h('div', { class: 'muted small' }, '„Împreună, clasa a făcut 37 de provocări săptămâna aceasta.” Elevii nu văd zilele colegilor, doar ce face clasa împreună. Dacă îl opriți, fiecare copil își vede doar zilele lui; învățătorii văd mereu zilele fiecărui elev.'))), alegereVacanta(org)));
}

// ---------- Profesori ----------
export async function teachers({ params, refresh, user }) {
  const orgId = params.orgId;
  const [info, { members }] = await Promise.all([loadOrg(orgId), api.get(`/orgs/${orgId}/members`)]);
  const ROLURI_TOATE = [
    ['profesor', 'Profesor (diriginte, învățător sau profesor de materie)'],
    ['director', 'Director / director adjunct (administrează școala)'],
    ['secretariat', 'Secretariat (biroul școlii, personal, pontaj, documente)'],
    ['contabilitate', 'Contabilitate (biroul școlii, pontaj, documente)'],
    ['proiect', 'Personal de proiect, de ex. PRIMII (pontaj și documente)'],
  ];
  const addPersonal = () =>
    formModal({
      title: 'Cont pentru secretariat, contabilitate sau proiect',
      intro: h('p', { class: 'muted' }, 'Aceste conturi nu au acces la clase, elevi, jocuri sau lecții: văd biroul școlii (licența și rapoartele, fără nume de elevi), pontajul și documentele proiectului. Nu ocupă locuri de profesor din licență și puteți face oricâte.'),
      fields: [
        { name: 'name', label: 'Nume și prenume', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'role', label: 'Tipul contului', type: 'select', options: ROLURI_TOATE.slice(2) },
      ],
      submitLabel: 'Creează contul',
      onSubmit: async (v, m) => {
        const res = await api.post(`/orgs/${orgId}/members`, v);
        m.close();
        if (res.tempPassword) showSecret({ title: 'Cont creat', who: res.member.name, email: res.member.email, password: res.tempPassword, emailTrimis: res.invitatie });
        refresh();
      },
    });
  const add = () =>
    formModal({
      title: 'Adaugă profesor',
      intro: h('p', { class: 'muted' }, 'Profesorul primește un cont cu parolă temporară. Diriginții și învățătorii se aleg apoi la fiecare clasă.'),
      fields: [
        { name: 'name', label: 'Nume și prenume', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'role', label: 'Rol în platformă', type: 'select', options: [['profesor', 'Profesor (diriginte, învățător sau profesor de materie)'], ['director', 'Director / director adjunct (administrează școala)']] },
      ],
      submitLabel: 'Adaugă',
      onSubmit: async (v, m) => {
        const res = await api.post(`/orgs/${orgId}/members`, v);
        m.close();
        if (res.tempPassword) showSecret({ title: 'Cont creat', who: res.member.name, email: res.member.email, password: res.tempPassword, emailTrimis: res.invitatie });
        else toast(`${res.member.name} avea deja cont și a fost adăugat(ă) în școală.`);
        refresh();
      },
    });
  const edit = (m) =>
    formModal({
      title: `Rolul în școală: ${m.name}`,
      fields: [{ name: 'role', label: 'Rol', type: 'select', value: m.role, options: ROLURI_TOATE }],
      onSubmit: async (v, md) => {
        await api.put(`/orgs/${orgId}/members/${m.id}`, v);
        md.close();
        toast('Rolul a fost schimbat.');
        refresh();
      },
    });
  const resetPw = async (m) => {
    if (!(await confirmModal({ title: 'Resetați parola?', message: `${m.name} va primi o parolă temporară nouă, iar cea veche nu va mai funcționa.`, confirmLabel: 'Resetează' }))) return;
    const res = await api.post(`/orgs/${orgId}/members/${m.id}/reset-password`);
    showSecret({ title: 'Parolă resetată', who: m.name, email: m.email, password: res.tempPassword });
  };
  const toggle = async (m) => {
    if (m.active && !(await confirmModal({ title: `Scoateți pe ${m.name} din școală?`, message: 'Nu va mai avea acces la clasele școlii. Dacă era diriginte sau învățător, clasa va rămâne fără diriginte până alegeți altul.', confirmLabel: 'Scoate din școală', danger: true }))) return;
    await api.put(`/orgs/${orgId}/members/${m.id}`, { active: !m.active });
    refresh();
  };
  const lic = info.license.license;
  return h(
    'div',
    {},
    pageHead('Profesori și personal', {
      // în licență intră profesorii; directorul doar dacă predă la o clasă; personalul (secretariat, contabilitate, proiect) deloc
      sub: lic ? `${members.filter((m) => m.active && (m.role === 'profesor' || (m.role === 'director' && (m.homeroom_classes || m.teaching_classes)))).length} din ${lic.max_teachers} locuri de profesor din licență. Directorul care nu predă și conturile de secretariat, contabilitate și proiect nu ocupă locuri.` : null,
      actions: [h('button', { class: 'btn', onclick: addPersonal }, '+ Secretariat, contabilitate, proiect'), h('button', { class: 'btn btn-primary', onclick: add }, '+ Adaugă profesor')],
    }),
    card(
      null,
      table(
        [
          { label: 'Nume', render: (m) => h('div', {}, h('b', {}, m.name), h('div', { class: 'muted small' }, m.email)) },
          { label: 'Rol', render: (m) => h('span', { class: `badge ${m.role === 'director' ? 'info' : ''}` }, ROLE_LABEL[m.role]) },
          { label: 'Diriginte / învățător la', class: 'num', render: (m) => fmtNum(m.homeroom_classes) + ' clase' },
          { label: 'Predă la', class: 'num', render: (m) => fmtNum(m.teaching_classes) + ' clase' },
          { label: 'Stare', render: (m) => (!m.active ? h('span', { class: 'badge bad' }, 'Scos din școală') : m.must_change_password ? h('span', { class: 'badge warn' }, 'Nu s-a autentificat') : h('span', { class: 'badge good' }, `Activ · ${timeAgo(m.last_login_at)}`)) },
          {
            label: '',
            render: (m) =>
              h(
                'div',
                { class: 'actions' },
                m.active ? h('button', { class: 'btn btn-sm', onclick: () => edit(m) }, 'Rol') : null,
                m.active ? h('button', { class: 'btn btn-sm', onclick: () => resetPw(m) }, 'Resetează parola') : null,
                m.id === user.id ? null : h('button', { class: `btn btn-sm ${m.active ? 'btn-danger' : ''}`, onclick: () => toggle(m) }, m.active ? 'Scoate' : 'Readaugă'),
              ),
          },
        ],
        members,
        { empty: 'Nu există încă profesori.' },
      ),
    ),
  );
}

// ---------- Clase ----------
export function classModal({ orgId, members, cls, onDone, schoolYear }) {
  const options = [['', '— nealocat —'], ...members.filter((m) => m.active).map((m) => [m.id, m.name])];
  formModal({
    title: cls ? `Modifică ${cls.name}` : 'Clasă nouă',
    fields: [
      { row: [
        { name: 'grade', label: 'Clasa', type: 'select', options: GRADES, value: cls?.grade ?? 0 },
        { name: 'letter', label: 'Litera (opțional)', value: cls?.letter ?? '', placeholder: 'A' },
      ] },
      { name: 'school_year', label: 'An școlar', value: cls?.school_year ?? schoolYear, required: true },
      { name: 'homeroom_user_id', label: 'Diriginte (clasele V–XII) / Învățător (clasele 0–IV)', type: 'select', options, value: cls?.homeroom_user_id ?? '' },
    ],
    onSubmit: async (v, m) => {
      if (cls) await api.put(`/classes/${cls.id}`, v);
      else await api.post(`/orgs/${orgId}/classes`, v);
      m.close();
      toast(cls ? 'Clasa a fost modificată.' : 'Clasa a fost creată.');
      onDone();
    },
  });
}

function classesTable(classes, { showRole = false } = {}) {
  return table(
    [
      { label: 'Clasa', render: (c) => h('a', { href: `/clasa/${c.id}`, 'data-link': '', class: 'link-rand' }, c.name, ' ›') },
      { label: 'An școlar', render: (c) => c.school_year },
      { label: 'Diriginte / învățător', render: (c) => (c.homeroom_name ? h('span', {}, c.homeroom_name, h('span', { class: 'muted small' }, ` (${c.homeroom_title.toLowerCase()})`)) : h('span', { class: 'badge warn' }, 'nealocat')) },
      showRole ? { label: 'Rolul meu', render: (c) => (c.rights.manage && c.is_mine && c.homeroom_user_id ? h('span', { class: 'badge info' }, 'admin clasă') : h('span', { class: 'badge' }, 'profesor')) } : null,
      { label: 'Elevi', class: 'num', render: (c) => fmtNum(c.students) },
      { label: 'Profesori', class: 'num', render: (c) => fmtNum(c.teachers) },
      { label: 'Ultimul joc', render: (c) => h('span', { class: 'muted small' }, timeAgo(c.last_played_at)) },
    ].filter(Boolean),
    classes,
    { onRow: (c) => go(`/clasa/${c.id}`), empty: 'Nu există încă clase.' },
  );
}

function go(path) {
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

export async function classes({ params, refresh }) {
  const orgId = params.orgId;
  const [info, { classes }, { members }] = await Promise.all([loadOrg(orgId), api.get(`/orgs/${orgId}/classes`), api.get(`/orgs/${orgId}/members`)]);
  const add = () => classModal({ orgId, members, onDone: refresh, schoolYear: info.schoolYear });
  const primary = classes.filter((c) => c.grade <= 4);
  const secondary = classes.filter((c) => c.grade > 4);
  return h(
    'div',
    {},
    pageHead('Toate clasele', { sub: `${classes.length} clase active`, actions: [h('button', { class: 'btn btn-primary', onclick: add }, '+ Clasă nouă')] }),
    card('Ciclul primar (pregătitoare – IV) · învățători', classesTable(primary)),
    card('Gimnaziu și liceu (V – XII) · diriginți', classesTable(secondary)),
  );
}

export async function myClasses({ params, user, refresh }) {
  const orgId = params.orgId;
  const [info, { classes }] = await Promise.all([loadOrg(orgId), api.get(`/orgs/${orgId}/classes?mine=1`)]);
  const homeroom = classes.filter((c) => c.homeroom_user_id === user.id);
  const teaching = classes.filter((c) => c.homeroom_user_id !== user.id);
  // perioada gratuită: al doilea învățător își face singur clasa
  const gratuit = info.org.gratuit_la ? await cardGratuit(orgId) : null;
  const poateFaceClasa = info.org.gratuit_la && info.role === 'profesor';
  const clasaNoua = () => formModal({
    title: 'Clasa mea',
    fields: [{ row: [
      { name: 'grade', label: 'Clasa', type: 'select', options: GRADES.filter(([g]) => g <= 4), value: 0 },
      { name: 'letter', label: 'Litera (opțional)', placeholder: 'A' },
    ] }],
    onSubmit: async (v, m) => {
      await api.post(`/orgs/${orgId}/classes`, v);
      m.close();
      toast('Clasa a fost creată. Acum adăugați elevii.');
      refresh();
    },
  });
  return h(
    'div',
    {},
    pageHead('Clasele mele', { sub: info.org.name, actions: poateFaceClasa ? [h('button', { class: 'btn btn-primary', onclick: clasaNoua }, '+ Clasa mea')] : [] }),
    bandaCalendar(orgId),
    gratuit || licenseNotice(info),
    !classes.length
      ? card(null, h('div', { class: 'empty' }, poateFaceClasa ? 'Începeți prin a vă adăuga clasa: butonul „+ Clasa mea”, sus.' : 'Nu sunteți încă alocat(ă) la nicio clasă. Directorul școlii sau dirigintele clasei vă poate adăuga.'))
      : null,
    homeroom.length ? card('Clase la care sunt diriginte / învățător', classesTable(homeroom)) : null,
    teaching.length ? card('Clase la care predau', classesTable(teaching)) : null,
  );
}

// ---------- Elevi ----------
export async function students({ params }) {
  const orgId = params.orgId;
  const info = await loadOrg(orgId);
  const list = h('div');
  const load = async (q = '') => {
    const { students } = await api.get(`/orgs/${orgId}/students?q=${encodeURIComponent(q)}`);
    list.replaceChildren(
      table(
        [
          { label: 'Elev', render: (s) => studentCell(s) },
          { label: 'Clasa', render: (s) => s.class_name },
          { label: 'Cont', render: (s) => h('span', { class: 'mono muted' }, s.username) },
          { label: 'Nivel', render: (s) => levelPill(s.level) },
          { label: 'XP', class: 'num', render: (s) => fmtNum(s.xp) },
          { label: 'Bănuți', class: 'num', render: (s) => coins(s.coins) },
        ],
        students,
        { onRow: (s) => go(`/elev/${s.id}`), empty: q ? 'Niciun elev nu se potrivește căutării.' : 'Nu există încă elevi. Elevii se adaugă din pagina fiecărei clase.' },
      ),
    );
  };
  await load();
  const lic = info.license.license;
  return h(
    'div',
    {},
    pageHead('Elevi', { sub: `${fmtNum(info.counts.students)} elevi${lic ? ` din ${fmtNum(lic.max_students)} permiși de licență` : ''}` }),
    card(null, h('div', {}, h('div', { style: { marginBottom: '12px' } }, searchBox('Căutați elev după nume sau cont…', load)), list)),
  );
}

// ---------- Jocuri ----------
// Pagină compactă, gândită pentru tabla interactivă: doar iconița și numele jocului, căutare, favorite (♥)
// și o listă derulantă cu toate jocurile. Detaliile și pornirea jocului sunt în fereastra „Detalii”.
const ROMANE = ['P', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const fara = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export async function games({ params }) {
  const orgId = params.orgId;
  const [{ games, favorite = [] }, { classes }] = await Promise.all([api.get('/games'), api.get(`/orgs/${orgId}/classes?mine=1`)]);
  const fav = new Set(favorite);
  let cauta = '';
  let doarFav = false;

  const comutaFavorit = async (g) => {
    const pune = !fav.has(g.id);
    pune ? fav.add(g.id) : fav.delete(g.id);
    deseneaza();
    try {
      await api.put(`/games/${g.id}/favorit`, { favorit: pune });
    } catch (e) {
      pune ? fav.delete(g.id) : fav.add(g.id);
      deseneaza();
      toast(e.message, 'error');
    }
  };
  const inima = (g, extra = '') =>
    h(
      'button',
      {
        class: `inima ${fav.has(g.id) ? 'pusa' : ''} ${extra}`,
        title: fav.has(g.id) ? 'Scoate de la favorite' : 'Pune la favorite',
        'aria-label': `${fav.has(g.id) ? 'Scoate' : 'Pune'} ${g.title} ${fav.has(g.id) ? 'de la' : 'la'} favorite`,
        'aria-pressed': String(fav.has(g.id)),
        onclick: (e) => {
          e.stopPropagation();
          comutaFavorit(g);
        },
      },
      fav.has(g.id) ? '♥' : '♡',
    );

  const detalii = (g) => {
    let m;
    const joaca = (c) => {
      m.close();
      go(`/clasa/${c.id}/joaca/${g.id}`);
    };
    m = modal({
      title: `${g.icon} ${g.title}`,
      body: h(
        'div',
        { class: 'joc-detalii' },
        h('p', {}, g.description),
        h('div', { class: 'small' }, h('b', {}, 'Mod: '), g.mode === 'clasa' ? 'toată clasa' : '2 elevi sau 2 echipe'),
        h('div', { class: 'small' }, h('b', {}, 'Clase: '), g.grades.map((x) => ROMANE[x]).join(', ')),
        h('div', { class: 'small' }, h('b', {}, 'Materii: '), g.subjects.join(', ')),
        classes.length
          ? h('div', { class: 'joaca-cu' }, h('b', {}, 'Joacă cu clasa:'), h('div', { class: 'actions' }, classes.map((c) => h('button', { class: 'btn btn-primary', onclick: () => joaca(c) }, `▶ ${c.name}`))))
          : h('p', { class: 'muted small' }, 'Ca să jucați, trebuie să fiți alocat(ă) la o clasă.'),
      ),
      actions: [h('button', { class: 'btn', onclick: () => comutaFavorit(g).then(() => m.close()) }, fav.has(g.id) ? '♡ Scoate de la favorite' : '♥ Pune la favorite')],
    });
  };

  const grila = h('div', { class: 'joc-grila' });
  const btnFav = h('button', {
    class: 'btn',
    'aria-pressed': 'false',
    onclick: () => {
      doarFav = !doarFav;
      deseneaza();
    },
  });
  const lista = h('select', {
    class: 'joc-lista',
    'aria-label': 'Toate jocurile',
    onchange: (e) => {
      const g = games.find((x) => x.id === e.target.value);
      e.target.value = '';
      if (g) detalii(g);
    },
  });

  function deseneaza() {
    btnFav.textContent = `${doarFav ? '♥' : '♡'} Favorite (${fav.size})`;
    btnFav.setAttribute('aria-pressed', String(doarFav));
    btnFav.classList.toggle('btn-primary', doarFav);
    lista.replaceChildren(
      h('option', { value: '' }, `📋 Toate jocurile (${games.length})…`),
      ...[...games].sort((a, b) => a.title.localeCompare(b.title, 'ro')).map((g) => h('option', { value: g.id }, `${fav.has(g.id) ? '♥ ' : ''}${g.icon} ${g.title}`)),
    );
    const q = fara(cauta.trim());
    // favoritele primele, apoi celelalte, în ordinea din catalog
    const vazute = games
      .filter((g) => (!doarFav || fav.has(g.id)) && (!q || fara(`${g.title} ${g.description} ${g.subjects.join(' ')}`).includes(q)))
      .sort((a, b) => fav.has(b.id) - fav.has(a.id));
    grila.replaceChildren(
      ...vazute.map((g) =>
        h(
          'div',
          { class: `joc-tile ${fav.has(g.id) ? 'fav' : ''}`, role: 'button', tabindex: '0', onclick: () => detalii(g), onkeydown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), detalii(g)) },
          h('span', { class: 'joc-icon', 'aria-hidden': 'true' }, g.icon),
          h('span', { class: 'joc-nume' }, g.title),
          h('span', { class: 'joc-detalii-btn' }, 'ⓘ Detalii'),
          inima(g),
        ),
      ),
      ...(vazute.length ? [] : [h('p', { class: 'muted joc-gol' }, doarFav && !fav.size ? 'Nu aveți încă jocuri favorite. Apăsați pe ♡ de lângă un joc ca să-l adăugați.' : 'Niciun joc nu se potrivește căutării.')]),
    );
  }
  deseneaza();

  return h(
    'div',
    {},
    pageHead('Jocuri', {
      sub: 'Apăsați pe un joc pentru detalii și ca să-l porniți cu clasa.',
      actions: [lista, btnFav, h('input', { class: 'search joc-cauta', type: 'search', placeholder: '🔍 Căutați un joc…', 'aria-label': 'Căutați un joc', oninput: (e) => ((cauta = e.target.value), deseneaza()) })],
    }),
    grila,
  );
}

// ---------- Jurnal ----------
export async function activity({ params }) {
  const { activity } = await api.get(`/orgs/${params.orgId}/activity`);
  return h('div', {}, pageHead('Jurnalul școlii', { sub: 'Ultimele 200 de acțiuni' }), card(null, activityTable(activity, { showOrg: false })));
}

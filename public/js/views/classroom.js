// Pagina clasei, profilul elevului și pornirea jocurilor.
import { api } from '../api.js';
import { steleElevCard } from './stele.js';
import {
  h,
  card,
  tile,
  table,
  pageHead,
  modal,
  formModal,
  confirmModal,
  toast,
  fmtNum,
  fmtDateTime,
  timeAgo,
  link,
} from '../ui.js';
import { avatar, TIERS, tierIndex } from '../avatar.js';
import { studentCell, levelPill, coins, xpBar, classModal } from './school.js';
import { alegereLectii } from './lectii-alegere.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie, procentBara } from '../materii-nume.js';
import { titluGrupa, exerseazaLectia } from './raport.js';
import { temeCard } from './teme.js';
import { biletCard } from './bilet.js';
import { fisaCard } from './fisa.js';
import { recapCard } from './recap.js';
import { ziCard } from './zi.js';
import { saptamanaCard } from './saptamana.js';
import { diplomaCard } from './diplome.js';
import { hartaCard } from './harta.js';
import { dupaJoc as mascotaDupaJoc } from './mascota.js';
import { postSauAsteapta, trimite as trimiteAsteptate, asteapta, pune, esteLocala } from '../outbox.js';
import { amestecRand, faraGrabaAmestec, vineDinAmestec } from './amestec.js';

function go(path) {
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

// ---------- Adăugare elevi ----------
function addStudentModal(classId, onDone) {
  formModal({
    title: 'Adaugă elev',
    intro: h('p', { class: 'muted' }, 'Elevului i se creează automat un cont în platformă. Nu are nevoie de parolă ca să joace.'),
    fields: [
      { row: [
        { name: 'last_name', label: 'Nume de familie', required: true },
        { name: 'first_name', label: 'Prenume', required: true },
      ] },
      { name: 'gender', label: 'Avatar', type: 'select', options: [['F', '👧 Fată'], ['M', '👦 Băiat']] },
    ],
    submitLabel: 'Adaugă',
    onSubmit: async (v, m) => {
      await api.post(`/classes/${classId}/students`, v);
      m.close();
      toast(`${v.first_name} a fost adăugat(ă) în clasă.`);
      onDone();
    },
  });
}

const GENDER_WORDS = { f: 'F', fata: 'F', fată: 'F', m: 'M', b: 'M', baiat: 'M', băiat: 'M' };

/** „Popescu Ana, F” → {last_name:'Popescu', first_name:'Ana', gender:'F'} */
export function parseStudentLines(text) {
  const out = [];
  const errors = [];
  text.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line) return;
    const parts = line.split(/[,;\t]+/).map((p) => p.trim()).filter(Boolean);
    let gender = null;
    let name = parts[0];
    if (parts.length > 1) {
      // din Excel vin coloane separate („Popescu⇥Ana⇥F”): numele e tot ce e înainte de F/M
      gender = GENDER_WORDS[parts[parts.length - 1].toLowerCase()] || null;
      name = (gender ? parts.slice(0, -1) : parts).join(' ');
    } else {
      const words = line.split(/\s+/);
      const g = GENDER_WORDS[words[words.length - 1].toLowerCase()];
      if (g && words.length > 2) {
        gender = g;
        name = words.slice(0, -1).join(' ');
      }
    }
    const words = name.split(/\s+/);
    if (words.length < 2) return errors.push(`Rândul ${i + 1}: scrie numele și prenumele („${line}”).`);
    if (!gender) return errors.push(`Rândul ${i + 1}: adaugă F (fată) sau M (băiat) la final („${line}”).`);
    out.push({ last_name: words[0], first_name: words.slice(1).join(' '), gender });
  });
  return { students: out, errors };
}

function bulkAddModal(classId, onDone) {
  const area = h('textarea', { rows: 12, placeholder: 'Popescu Ana, F\nIonescu Andrei Mihai, M\nDumitru Maria, F' });
  const preview = h('div', { class: 'muted small' });
  const err = h('div', { class: 'form-error' });
  area.addEventListener('input', () => {
    const { students, errors } = parseStudentLines(area.value);
    preview.textContent = students.length ? `${students.length} elevi gata de adăugat.` : '';
    err.textContent = errors.slice(0, 3).join(' ');
  });
  const save = h('button', { class: 'btn btn-primary' }, 'Adaugă elevii');
  const m = modal({
    title: 'Adaugă mai mulți elevi',
    wide: true,
    body: h(
      'div',
      { class: 'stack' },
      h('p', {}, 'Scrieți câte un elev pe rând: ', h('b', {}, 'Nume Prenume, F'), ' sau ', h('b', {}, 'Nume Prenume, M'), '. Puteți lipi lista direct din catalog sau din Excel.'),
      area,
      preview,
      err,
    ),
    actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), save],
  });
  save.addEventListener('click', async () => {
    const { students, errors } = parseStudentLines(area.value);
    if (errors.length) return (err.textContent = errors.slice(0, 3).join(' '));
    if (!students.length) return (err.textContent = 'Lista e goală.');
    save.disabled = true;
    try {
      const res = await api.post(`/classes/${classId}/students`, { students });
      m.close();
      toast(`${res.students.length} elevi au fost adăugați.`);
      onDone();
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      save.disabled = false;
    }
  });
}

// ---------- Pagina clasei ----------
/** În decembrie și la început de ianuarie: unde găsesc învățătorii lecțiile de iarnă. */
function bannerIarna() {
  const d = new Date();
  if (!(d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 7))) return null;
  return h('div', { class: 'banner-iarna' }, h('span', { class: 'ic' }, '⛄'), h('div', {}, h('b', {}, 'Ediția de iarnă'), h('div', { class: 'small' }, 'Lecții noi pentru toate clasele, la „Tradiții românești” → „Iarna, anotimpul sărbătorilor”: iarna în natură, probleme de iarnă, joacă și siguranță pe zăpadă. În albumul elevilor e și pagina nouă „Iarna și sărbătorile”.')));
}

export async function classPage({ params, refresh }) {
  // cele două cereri pleacă împreună (pe internet lent, un drum dus-întors mai puțin)
  const [d, { games }] = await Promise.all([api.get(`/classes/${params.id}`), api.get('/games')]);
  const c = d.class;
  const manage = d.rights.manage;

  const addTeacher = async () => {
    const { members } = await api.get(`/orgs/${c.org_id}/members`);
    const taken = new Set([...d.teachers.map((t) => t.id)]);
    // doar profesorii și directorul (secretariatul și contabilitatea nu predau la clase)
    const options = members.filter((m) => m.active && ['director', 'profesor'].includes(m.role) && !taken.has(m.id)).map((m) => [m.id, m.name]);
    if (!options.length) return toast('Toți profesorii școlii sunt deja la această clasă.', 'error');
    formModal({
      title: 'Adaugă profesor la clasă',
      intro: h('p', { class: 'muted' }, 'Profesorul va vedea elevii clasei și va putea porni jocuri cu ei.'),
      fields: [
        { name: 'user_id', label: 'Profesor', type: 'select', options },
        { name: 'subject', label: 'Materia predată', placeholder: 'ex. Matematică' },
      ],
      onSubmit: async (v, m) => {
        await api.post(`/classes/${c.id}/teachers`, v);
        m.close();
        toast('Profesorul a fost adăugat la clasă.');
        refresh();
      },
    });
  };
  const removeTeacher = async (t) => {
    if (!(await confirmModal({ title: 'Scoateți profesorul de la clasă?', message: `${t.name} nu va mai avea acces la elevii acestei clase.`, confirmLabel: 'Scoate', danger: true }))) return;
    await api.del(`/classes/${c.id}/teachers/${t.id}`);
    toast(`${t.name} a fost scos(ă) de la clasă.`);
    refresh();
  };
  const editClass = async () => {
    const { members } = await api.get(`/orgs/${c.org_id}/members`);
    classModal({ orgId: c.org_id, members, cls: c, onDone: refresh });
  };

  const ranked = [...d.students].sort((a, b) => b.xp - a.xp);
  let laClasament = false; // o singură cerere la dublu clic (testarea v139, A-10)
  const comutaClasament = (activ) => {
    if (laClasament) return;
    laClasament = true;
    api.put(`/classes/${c.id}/clasament`, { activ }).then(() => { toast(activ ? 'Clasamentul e pornit.' : 'Clasamentul e oprit.'); refresh(); }, (e) => toast(e.message, 'bad')).finally(() => { laClasament = false; });
  };
  const playable = games.filter((g) => g.grades.includes(c.grade));
  const otherGames = games.filter((g) => !g.grades.includes(c.grade));
  const licenseOk = ['activa', 'expira_curand'].includes(d.license.status);

  const playButtons = [...playable, ...otherGames].map((g) =>
    h(
      'button',
      {
        class: `btn ${playable.includes(g) ? 'btn-accent' : ''}`,
        disabled: !licenseOk || d.students.length < 2,
        title: !licenseOk ? 'Licența școlii nu este activă' : d.students.length < 2 ? 'Adăugați cel puțin 2 elevi' : playable.includes(g) ? '' : 'Jocul e gândit pentru alte clase',
        onclick: () => go(`/clasa/${c.id}/joaca/${g.id}`),
      },
      `${g.icon} ${g.title}`,
    ),
  );

  return h(
    'div',
    {},
    pageHead(c.name, {
      crumbs: [{ label: d.org.name, href: d.isOrgAdmin ? `/scoala/${d.org.id}/clase` : `/scoala/${d.org.id}/clasele-mele` }, { label: c.name }],
      sub: `Anul școlar ${c.school_year} · ${c.homeroom_title}: ${d.homeroom?.name || 'nealocat'}`,
      actions: [h('button', { class: 'btn btn-accent', onclick: () => go(`/clasa/${c.id}/azi`) }, '📋 Ce facem azi'), h('button', { class: 'btn btn-primary', onclick: () => go(`/clasa/${c.id}/raport`) }, '📊 Raport: ce le e greu'), d.isOrgAdmin ? h('button', { class: 'btn', onclick: editClass }, '✏️ Modifică clasa') : null],
    }),
    card(
      '▶ Joacă cu clasa',
      h(
        'div',
        {},
        amestecRand(c, games, { disabled: !licenseOk || d.students.length < 2, title: !licenseOk ? 'Licența școlii nu este activă' : d.students.length < 2 ? 'Adăugați cel puțin 2 elevi' : '' }),
        h('div', { class: 'actions' }, playButtons, !licenseOk ? h('span', { class: 'badge bad' }, 'Licența școlii nu este activă') : null),
      ),
    ),
    bannerIarna(),
    h('p', { class: 'muted small indiciu-meniu' }, '👈 Temele, fișele, poveștile, steluțele, mascota și celelalte sunt în meniul din stânga, la „Clasa mea”.'),
    card(
      `Elevii clasei (${d.students.length})`,
      d.students.length
        ? h(
            'div',
            { class: 'student-grid' },
            d.students.map((s) =>
              h(
                'div',
                { class: 'student-card', onclick: () => go(`/elev/${s.id}`) },
                avatar(s, 70),
                h('div', { class: 'name' }, `${s.first_name} ${s.last_name}`),
                h('div', { class: 'actions', style: { justifyContent: 'center' } }, levelPill(s.level), coins(s.coins)),
                h('div', { style: { width: '100%' } }, xpBar(s)),
                // 🧩 doar profesorii clasei văd pagina aceasta (elevii nu au cont aici); cum pagina se poate proiecta pe tablă,
                // semnul e doar o iconiță mică, fără text (textul e în title / aria-label), ca să nu atragă privirea elevilor
                s.sprijin ? h('span', { class: 'sprijin-semn', title: 'Profil de sprijin: elevul are adaptări (le văd doar profesorii clasei și directorul)', 'aria-label': 'Profil de sprijin' }, '🧩') : null,
              ),
            ),
          )
        : h('div', { class: 'empty' }, manage ? 'Clasa nu are încă elevi. Adăugați-i cu butoanele de sus.' : 'Clasa nu are încă elevi. Dirigintele/învățătorul îi poate adăuga.'),
      manage
        ? [
            h('button', { class: 'btn btn-sm', onclick: () => addStudentModal(c.id, refresh) }, '+ Elev'),
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => bulkAddModal(c.id, refresh) }, '+ Mai mulți elevi'),
          ]
        : null,
    ),
    h(
      'div',
      { class: 'grid grid-2', style: { marginTop: '16px' } },
      // 🏆 clasamentul: oprit implicit; îl pornește învățătorul clasei (Flavian, 29.12.2026). Fără el, nu apare nimic la ceilalți.
      !c.clasament && !manage ? null : !c.clasament
        ? card('🏆 Clasament', h('div', {},
            h('p', { class: 'muted' }, 'Clasamentul elevilor după XP este oprit. Dacă vreți, îl puteți porni pentru clasa dumneavoastră: arată primii 10 elevi după XP.'),
            h('button', { class: 'btn btn-sm', onclick: () => comutaClasament(true) }, '🏆 Pornește clasamentul')))
        : card(
        '🏆 Clasament',
        table(
          [
            { label: '#', render: (s) => ranked.indexOf(s) + 1 },
            { label: 'Elev', render: (s) => studentCell(s, 30) },
            { label: 'Nivel', render: (s) => levelPill(s.level) },
            { label: 'XP', class: 'num', render: (s) => fmtNum(s.xp) },
            { label: 'Bănuți', class: 'num', render: (s) => coins(s.coins) },
          ],
          ranked.slice(0, 10),
          { onRow: (s) => go(`/elev/${s.id}`), empty: 'Clasamentul apare după ce elevii joacă.' },
        ),
        manage ? h('button', { class: 'btn btn-sm', onclick: () => comutaClasament(false) }, 'Oprește clasamentul') : null,
      ),
      h(
        'div',
        {},
        card(
          'Profesorii clasei',
          h(
            'div',
            {},
            h('p', { style: { marginBottom: '10px' } }, h('b', {}, `${c.homeroom_title}: `), d.homeroom ? d.homeroom.name : h('span', { class: 'muted' }, 'nealocat')),
            table(
              [
                { label: 'Profesor', render: (t) => t.name },
                { label: 'Materia', render: (t) => t.subject || '—' },
                manage ? { label: '', render: (t) => h('button', { class: 'btn btn-sm btn-danger', onclick: () => removeTeacher(t) }, 'Scoate') } : null,
              ].filter(Boolean),
              d.teachers,
              { empty: 'Niciun alt profesor nu e alocat la clasă.' },
            ),
          ),
          manage ? [h('button', { class: 'btn btn-sm', onclick: addTeacher }, '+ Profesor')] : null,
        ),
        card(
          'Jocuri recente',
          table(
            [
              { label: 'Când', render: (s) => h('span', { class: 'small nowrap', title: fmtDateTime(s.started_at) }, timeAgo(s.started_at)) },
              { label: 'Joc', render: (s) => s.game_title },
              { label: 'Profesor', render: (s) => s.teacher_name || '—' },
              { label: 'Dueluri', class: 'num', render: (s) => fmtNum(s.duels) },
            ],
            d.sessions,
            { empty: 'Clasa nu a jucat încă.' },
          ),
        ),
      ),
    ),
  );
}

// ---------- O secțiune a clasei pe pagina ei (deschisă din meniul „Clasa mea”) ----------
const SECTIUNI = {
  recapitulare: ['🔁 Recapitularea de azi', recapCard],
  teme: ['📝 Teme pentru acasă', temeCard],
  fise: ['📄 Fișe de lucru', fisaCard],
  bilet: ['🎟️ Bilet de ieșire', biletCard],
  'provocarea-zilei': ['🔥 Provocarea zilei', ziCard],
  harta: ['🗺️ Harta clasei', hartaCard],
  diplome: ['🏆 Diplome', diplomaCard],
  parinti: ['📬 Raportul pentru părinți', saptamanaCard],
};
export const sectiuneClasa = (cheie) => async ({ params }) => {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const licenseOk = ['activa', 'expira_curand'].includes(d.license.status);
  const [titlu, fn] = SECTIUNI[cheie];
  const continut = fn(c, licenseOk);
  // același titlu și pe pagină, și pe card (de pe pagina clasei): pe pagina secțiunii rămâne doar titlul paginii (A-12)
  const cap = continut?.querySelector?.(':scope > .card-head');
  if (cap && cap.querySelector('h2')?.textContent.trim() === titlu) {
    cap.querySelector('h2').remove();
    if (!cap.querySelector('.actions')) cap.remove();
  }
  return h('div', { class: 'sectiune-clasa' },
    pageHead(titlu, { crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: titlu.replace(/^\S+\s/, '') }] }),
    continut || h('div', { class: 'empty' }, 'Nimic de arătat aici deocamdată.'));
};

// ---------- Profilul elevului ----------
/** Ce îi e greu elevului și ce știe bine (din răspunsurile din jocuri și teme, ultimele 60 de zile). */
function invatareCard(d, L) {
  const inv = d.invatare;
  if (!inv || !inv.total) return null;
  const rand = (g, greu) =>
    h(
      'div',
      { class: 'greu-item' },
      h('div', {}, h('div', { class: 'titlu' }, titluGrupa(L, g)), h('div', { class: 'muted small' }, `${numeMaterie(g.subject)} · ${g.total} răspunsuri`)),
      procentBara(h, Math.round((100 * g.ok) / g.total)),
      greu && d.class ? h('button', { class: 'btn btn-sm btn-accent', onclick: () => exerseazaLectia(d.class, L?.gaseste(g.lesson) ? g.lesson : null, titluGrupa(L, g), g.subject) }, '▶ Exersează') : h('span'),
    );
  return h(
    'div',
    { class: 'grid grid-2', style: { marginTop: '16px' } },
    card(
      `🎯 Îi e greu la (${inv.procent}% corecte în total)`,
      inv.greutati.length ? h('div', { class: 'greu-lista' }, inv.greutati.map((g) => rand(g, true))) : h('div', { class: 'empty' }, 'Nicio lecție sub 60% răspunsuri corecte. 👏'),
    ),
    card('⭐ Știe bine', inv.puncteForte.length ? h('div', { class: 'greu-lista' }, inv.puncteForte.map((g) => rand(g, false))) : h('div', { class: 'empty' }, 'Apare după mai multe răspunsuri corecte la aceeași lecție.')),
  );
}

/** Linkul privat pentru părinți: progresul copilului, temele, ce merită exersat acasă. */
async function linkParinti(s, nou = false, poateSchimba = true) {
  let r;
  try {
    r = await api.post(`/students/${s.id}/parent-link`, nou ? { nou: true } : {});
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const url = `${location.origin}${r.url}`;
  const m = modal({
    title: `👪 Pagina părinților: ${s.first_name}`,
    body: h(
      'div',
      { class: 'stack' },
      h('p', {}, 'Trimiteți linkul părinților. Ei văd nivelul, temele, jocurile și ce merită exersat acasă, fără cont și fără parolă.'),
      h('div', { class: 'actions' }, h('input', { class: 'mono', value: url, readonly: true, style: { flex: 1 }, onclick: (e) => e.target.select() }), h('button', { class: 'btn btn-primary', onclick: () => navigator.clipboard?.writeText(url).then(() => toast('Linkul a fost copiat.'), () => prompt('Copiați linkul:', url)) }, '📋 Copiază')),
      h('p', { class: 'muted small' }, poateSchimba ? 'Linkul e privat. Dacă a ajuns la cine nu trebuie, generați altul: cel vechi nu mai merge.' : 'Linkul e privat. Dacă a ajuns la cine nu trebuie, învățătorul clasei poate genera altul.'),
    ),
    actions: [
      h('a', { class: 'btn', href: r.url, target: '_blank', rel: 'noopener' }, 'Deschide pagina'),
      poateSchimba ? h('button', { class: 'btn btn-danger', onclick: () => (m.close(), linkParinti(s, true)) }, '🔄 Link nou') : null,
    ],
  });
}

/** 🧩 Locul cardului „Profil de sprijin”: views/sprijin.js vine la cerere (nu intră în pornirea aplicației). */
function cardSprijinLaCerere(s, clasa) {
  const loc = h('div', { class: 'sprijin-loc' });
  import('./sprijin.js').then((m) => loc.replaceWith(m.cardSprijin(s, clasa)), () => loc.replaceChildren(card('🧩 Profil de sprijin', h('p', { class: 'muted small' }, 'Nu s-a putut încărca. Verificați internetul.'))));
  return loc;
}

export async function studentPage({ params, refresh }) {
  const [d, L] = await Promise.all([api.get(`/students/${params.id}`), catalogLectii().catch(() => null)]);
  const s = d.student;
  const t = tierIndex(s.level);
  const next = TIERS[t + 1];

  const edit = () =>
    formModal({
      title: 'Modifică elevul',
      fields: [
        { row: [
          { name: 'last_name', label: 'Nume de familie', value: s.last_name, required: true },
          { name: 'first_name', label: 'Prenume', value: s.first_name, required: true },
        ] },
        { name: 'gender', label: 'Avatar', type: 'select', value: s.gender, options: [['F', '👧 Fată'], ['M', '👦 Băiat']] },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/students/${s.id}`, v);
        m.close();
        toast('Datele elevului au fost salvate.');
        refresh();
      },
    });
  const remove = async () => {
    if (!(await confirmModal({ title: `Scoateți pe ${s.first_name} din clasă?`, message: 'Elevul nu va mai apărea în clasă și nici în jocuri. Istoricul lui se păstrează.', confirmLabel: 'Scoate elevul', danger: true }))) return;
    await api.del(`/students/${s.id}`);
    toast('Elevul a fost scos din clasă.');
    go(d.class ? `/clasa/${d.class.id}` : '/');
  };

  return h(
    'div',
    {},
    pageHead(`${s.first_name} ${s.last_name}`, {
      crumbs: d.class ? [{ label: d.class.name, href: `/clasa/${d.class.id}` }, { label: s.first_name }] : null,
      actions: [
        h('button', { class: 'btn btn-accent', onclick: () => go(`/elev/${s.id}/album`) }, '📒 Albumul cu abțibilduri'),
        s.active && d.class ? h('button', { class: 'btn', onclick: () => linkParinti(s, false, !!d.rights?.manage) }, '👪 Link pentru părinți') : null,
        h('button', { class: 'btn', onclick: () => go(`/elev/${s.id}/sedinta`) }, '🗂️ Fișa pentru ședință'),
        ...(d.rights.manage && s.active
          ? [h('button', { class: 'btn', onclick: edit }, '✏️ Modifică'), h('button', { class: 'btn btn-danger', onclick: remove }, 'Scoate din clasă')]
          : []),
      ],
    }),
    h(
      'section',
      { class: 'card hero' },
      h('div', { class: 'hero-avatar' }, avatar(s, 196)),
      h(
        'div',
        { class: 'stack' },
        h('div', { class: 'rank' }, `${s.rank} · Nivelul ${s.level}`),
        h('div', {}, xpBar(s), h('div', { class: 'muted small', style: { marginTop: '4px' } }, s.levelSize ? `${fmtNum(s.levelXp)} / ${fmtNum(s.levelSize)} XP până la nivelul ${s.level + 1}` : 'Nivel maxim atins!')),
        h(
          'div',
          { class: 'tiles', style: { marginBottom: 0 } },
          tile('Bănuți', coins(s.coins)),
          tile('XP total', fmtNum(s.xp)),
          tile('Loc în clasă', d.place ? `#${d.place}` : '—'),
          tile('Dueluri câștigate', `${fmtNum(d.totals.wins)} / ${fmtNum(d.totals.duels)}`),
          tile('Răspunsuri corecte', fmtNum(d.totals.correct)),
        ),
        next ? h('p', { class: 'muted' }, `La nivelul ${next.from} devine `, h('b', {}, next.name), ` și primește: ${next.item.toLowerCase()}.`) : h('p', { class: 'muted' }, 'A ajuns Legendă! 👑'),
        h('p', { class: 'muted small' }, 'Cont în platformă: ', h('span', { class: 'mono' }, s.username), ' · elevul nu are nevoie de parolă ca să joace.'),
      ),
    ),
    // 🧩 profilul de sprijin (modulul se încarcă doar aici, la cerere)
    d.class ? cardSprijinLaCerere(s, d.class) : null,
    invatareCard(d, L),
    steleElevCard(d.stele),
    card(
      'Drumul eroului',
      h(
        'div',
        { class: 'level-path' },
        TIERS.map((tier, i) =>
          h(
            'div',
            { class: `level-step ${i > t ? 'locked' : ''} ${i === t ? 'current' : ''}` },
            avatar({ gender: s.gender, level: tier.from }, 84),
            h('div', {}, tier.name),
            h('div', { class: 'small' }, `nivelul ${tier.from}+`),
          ),
        ),
      ),
    ),
    card(
      'Istoric jocuri',
      table(
        [
          { label: 'Când', render: (r) => h('span', { class: 'small nowrap' }, fmtDateTime(r.created_at)) },
          { label: 'Joc', render: (r) => r.game_title },
          { label: 'Rezultat', render: (r) => (r.game_mode === 'clasa' ? h('span', { class: 'badge' }, '👫 Toată clasa') : r.won ? h('span', { class: 'badge good' }, '🏆 Câștigat') : h('span', { class: 'badge' }, 'Pierdut')) },
          { label: 'Corecte', class: 'num', render: (r) => fmtNum(r.correct) },
          { label: 'XP', class: 'num', render: (r) => `+${fmtNum(r.xp)}` },
          { label: 'Bănuți', class: 'num', render: (r) => h('span', {}, '+', coins(r.coins)) },
        ],
        d.history,
        { empty: 'Elevul nu a jucat încă.' },
      ),
    ),
  );
}

// ---------- Jocul ----------
const GAME_SETTINGS_KEY = { 'tara-tara': 'tara-tara:setari' };
const settingsKey = (game) => GAME_SETTINGS_KEY[game.id] || (game.family === 'copilarie' ? 'jocuri:setari' : null);

function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** Numele din joc, ca pe server: prenumele și cât e nevoie din numele de familie ca să nu se repete. */
function numeAfisate(students) {
  const result = new Map();
  for (let len = 1; len <= 30; len++) {
    const pending = students.filter((s) => !result.has(s.id));
    if (!pending.length) break;
    const label = (s) => `${s.first_name} ${s.last_name.slice(0, len)}${s.last_name.length > len ? '.' : ''}`.trim();
    const counts = new Map();
    for (const s of pending) counts.set(label(s), (counts.get(label(s)) || 0) + 1);
    for (const s of pending) {
      const taken = [...result.values()].includes(label(s));
      if (counts.get(label(s)) === 1 && !taken) result.set(s.id, label(s));
      else if (len === 30) result.set(s.id, `${s.first_name} ${s.last_name} (${s.id})`);
    }
  }
  return result;
}

export async function playPage({ params }) {
  const [d, { games }, { questions: profQuestions }] = await Promise.all([
    api.get(`/classes/${params.id}`),
    api.get('/games'),
    api.get(`/classes/${params.id}/questions`).catch(() => ({ questions: [] })),
  ]);
  const game = games.find((g) => g.id === params.gameId);
  if (!game) throw new Error('Jocul nu există.');
  const c = d.class;
  const alegere = alegereLectii(c, profQuestions);
  const clasa = game.mode === 'clasa'; // joc cu toată clasa: doar prezenți / absenți

  // repartizarea pe echipe: left / right / absent (la jocurile cu toată clasa: left = prezent)
  const assign = new Map();
  const split = () => shuffle(d.students).forEach((s, i) => assign.set(s.id, clasa || i % 2 === 0 ? 'left' : 'right'));
  split();
  const teamNames = { left: 'Echipa Roșie', right: 'Echipa Albastră' };

  // cum jucăm: echipă contra echipă sau 1 la 1 (doi elevi aleși); alegerea se ține minte pe clasă
  const MOD_KEY = `jocuri:mod-joc:${c.id}`;
  let mod = !clasa && localStorage.getItem(MOD_KEY) === 'unu' ? 'unu' : 'echipe';
  const [a0, b0] = shuffle(d.students);
  const duo = { left: a0?.id, right: b0?.id };
  const numeElev = (s) => `${s.first_name} ${s.last_name}`;
  const modBox = h('div', { class: 'mod-joc' });
  const reimparte = h('button', { class: 'btn', onclick: () => (split(), draw()) }, '🔀 Împarte din nou');
  const deseneazaMod = () =>
    modBox.replaceChildren(
      ...[
        ['echipe', '👥 Echipă contra echipă', 'Clasa se împarte în două echipe; elevii intră pe rând în dueluri.'],
        ['unu', '👤 1 la 1', 'Alegeți doi elevi care joacă unul împotriva celuilalt.'],
      ].map(([v, titlu, desc]) =>
        h(
          'button',
          { class: `mod-opt ${mod === v ? 'on' : ''}`, onclick: () => ((mod = v), localStorage.setItem(MOD_KEY, v), deseneazaMod(), draw()) },
          h('b', {}, titlu),
          h('span', { class: 'muted small' }, desc),
        ),
      ),
    );

  const cols = h('div', { class: 'team-cols' });
  const absentBox = h('div');
  const cycle = clasa ? { left: 'absent', absent: 'left', right: 'left' } : { left: 'right', right: 'absent', absent: 'left' };
  const chip = (s) =>
    h(
      'span',
      { class: `chip ${assign.get(s.id) === 'absent' ? 'off' : ''}`, title: 'Apăsați ca să mutați elevul', onclick: () => (assign.set(s.id, cycle[assign.get(s.id)]), draw()) },
      avatar(s, 22),
      `${s.first_name} ${s.last_name.slice(0, 1)}.`,
    );
  // 🐢 „Fără grabă” (Ș-Î1): fără cronometru, puncte doar pentru răspunsurile corecte. Implicit pornit la pregătitoare și
  // clasa I, la jocul venit din amestec și când joacă un elev cu „Fără grabă” în profilul de sprijin (🧩). Pe tablă nu
  // scrie de ce (elevii nu află cine are profil); profesorul îl poate opri sau porni, doar pentru jocul acesta.
  let fgAles = null;
  const dinAmestecFG = vineDinAmestec(c.id, game.id);
  const joacaAcum = () => {
    if (!clasa && mod === 'unu') return d.students.filter((s) => s.id === duo.left || s.id === duo.right);
    return d.students.filter((s) => (clasa ? assign.get(s.id) === 'left' : assign.get(s.id) !== 'absent'));
  };
  const fgImplicit = () => {
    if (c.grade <= 1) return { pornit: true, motiv: 'Pornit implicit la pregătitoare și clasa I.' };
    if (dinAmestecFG) return { pornit: true, motiv: 'Pornit de la „Amestecul săptămânii”.' };
    if (joacaAcum().some((s) => s.sprijin?.fara_graba)) return { pornit: true, motiv: 'Pornit implicit pentru jocul acesta.' };
    return { pornit: false, motiv: '' };
  };
  const fgAcum = () => (fgAles == null ? fgImplicit() : { pornit: fgAles, motiv: '' });
  // ⏳ timpul prelungit din profil (cel mai mare dintre elevii care joacă): doar unde rămâne cronometrul
  const timpAcum = () => Math.max(1, ...joacaAcum().map((s) => s.sprijin?.timp || 1));
  const fgBox = h('div');
  const desenFG = () => {
    const x = fgAcum();
    const inp = h('input', { type: 'checkbox', checked: x.pornit, onchange: () => ((fgAles = inp.checked), desenFG()) });
    fgBox.replaceChildren(h('label', { class: 'fara-graba-joc' }, inp, h('span', {}, h('b', {}, '🐢 Fără grabă'),
      h('small', { class: 'muted' }, 'Fără cronometru la întrebări; punctele vin doar din răspunsurile corecte, nu din viteză. Se poate schimba și pe ecranul jocului.'),
      x.motiv ? h('small', { class: 'muted' }, x.motiv) : null)));
  };
  const draw = () => {
    desenFG();
    const by = (side) => d.students.filter((s) => assign.get(s.id) === side);
    reimparte.style.display = mod === 'unu' ? 'none' : '';
    if (!clasa && mod === 'unu') {
      const alege = (side) => {
        const elev = d.students.find((s) => s.id === duo[side]);
        return h(
          'div',
          { class: `team-col ${side} unu-la-unu` },
          elev ? avatar(elev, 64) : null,
          h(
            'select',
            { onchange: (e) => ((duo[side] = Number(e.target.value)), draw()) },
            d.students.map((s) => h('option', { value: s.id, selected: s.id === duo[side], disabled: s.id === duo[side === 'left' ? 'right' : 'left'] }, numeElev(s))),
          ),
          h('div', { class: 'muted small' }, side === 'left' ? 'Jucătorul 1 (stânga)' : 'Jucătorul 2 (dreapta)'),
        );
      };
      cols.replaceChildren(alege('left'), alege('right'));
      absentBox.replaceChildren(
        h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => { const [x, y] = shuffle(d.students); duo.left = x.id; duo.right = y.id; draw(); } }, '🎲 Alege doi elevi la întâmplare'), h('span', { class: 'muted small' }, 'Doar acești doi elevi primesc bănuți și XP în acest joc.')),
      );
      return;
    }
    if (clasa) {
      cols.replaceChildren(h('div', { class: 'team-col left', style: { gridColumn: '1 / -1' } }, h('b', {}, `Prezenți: ${by('left').length} elevi`), h('div', {}, by('left').map(chip))));
      const absent = by('absent');
      absentBox.replaceChildren(absent.length ? h('div', {}, h('b', {}, 'Absenți: '), absent.map(chip)) : h('span', { class: 'muted small' }, 'Apăsați pe un elev ca să-l marcați absent. Toți elevii prezenți primesc recompensa la final.'));
      return;
    }
    cols.replaceChildren(
      ...['left', 'right'].map((side) =>
        h(
          'div',
          { class: `team-col ${side}` },
          h('input', { value: teamNames[side], maxlength: 24, style: { fontWeight: 800, marginBottom: '8px' }, oninput: (e) => (teamNames[side] = e.target.value) }),
          h('div', { class: 'muted small' }, `${by(side).length} elevi`),
          by(side).map(chip),
        ),
      ),
    );
    const absent = by('absent');
    absentBox.replaceChildren(absent.length ? h('div', {}, h('b', {}, 'Absenți: '), absent.map(chip)) : h('span', { class: 'muted small' }, 'Apăsați pe un elev ca să-l mutați în cealaltă echipă; încă o dată îl marcați absent.'));
  };
  deseneazaMod();
  draw();

  const err = h('div', { class: 'form-error' });
  const start = async () => {
    err.textContent = '';
    const lipsa = alegere.eroare?.();
    if (lipsa) {
      err.textContent = lipsa;
      alegere.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const unu = !clasa && mod === 'unu';
    const left = unu ? d.students.filter((s) => s.id === duo.left) : d.students.filter((s) => assign.get(s.id) === 'left');
    const right = unu ? d.students.filter((s) => s.id === duo.right) : d.students.filter((s) => assign.get(s.id) === 'right');
    if (unu && (!left.length || !right.length || duo.left === duo.right)) return (err.textContent = 'Alegeți doi elevi diferiți.');
    if (clasa && !left.length) return (err.textContent = 'Marcați cel puțin un elev prezent.');
    if (!clasa && (!left.length || !right.length)) return (err.textContent = 'Fiecare echipă are nevoie de cel puțin un elev.');
    let res;
    try {
      res = await api.post(`/classes/${c.id}/sessions`, { game_id: game.id });
    } catch (ex) {
      if (ex.status !== 0) return (err.textContent = ex.message);
      // fără internet: jocul pornește oricum, iar sesiunea și rezultatele se salvează când revine conexiunea
      const local = `L${Date.now()}`;
      pune(`/classes/${c.id}/sessions`, { game_id: game.id }, local);
      const nume = numeAfisate(d.students);
      res = { session: { id: local, game_id: game.id }, players: d.students.map((s) => ({ id: s.id, name: nume.get(s.id), gender: s.gender, level: s.level, xp: s.xp, coins: s.coins, reluari: [] })) };
      toast('Nu e internet: jucați liniștiți, rezultatele se salvează când revine conexiunea.');
    }
    launch(res, { left, right }, unu ? { left: numeElev(left[0]), right: numeElev(right[0]) } : { ...teamNames });
  };

  return h(
    'div',
    {},
    pageHead(`${game.icon} ${game.title}`, {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Joc' }],
      sub: game.description,
    }),
    alegere.el,
    card(
      clasa ? 'Cine e prezent' : 'Cine joacă',
      h(
        'div',
        { class: 'stack' },
        clasa ? null : modBox,
        cols,
        absentBox,
        fgBox,
        err,
        h('div', { class: 'actions' }, clasa ? null : reimparte, h('button', { class: 'btn btn-accent btn-lg', onclick: start }, '▶ Pornește jocul')),
      ),
    ),
    card(
      'Cum se câștigă bănuți și XP',
      clasa
        ? h(
            'ul',
            {},
            h('li', {}, 'Joacă toată clasa odată. Nu există câștigători și pierzători.'),
            h('li', {}, 'La final, fiecare elev prezent primește ', h('b', {}, '+5 XP'), ' și ', h('b', {}, '+1 bănuț'), ' pentru fiecare rundă jucată (cel mult 40 XP și 8 bănuți).'),
          )
        : h(
        'ul',
        {},
        h('li', {}, 'Fiecare răspuns corect: ', h('b', {}, '+10 XP'), ' și ', h('b', {}, '+2 bănuți')),
        h('li', {}, 'Câștigătorul duelului: încă ', h('b', {}, '+25 XP'), ' și ', h('b', {}, '+5 bănuți')),
        h('li', {}, 'Participare: ', h('b', {}, '+5 XP'), ' și ', h('b', {}, '+1 bănuț')),
        h('li', {}, 'Cu cât crește nivelul, cu atât avatarul primește echipament mai frumos.'),
      ),
    ),
  );

  function launch(res, teams, names) {
    const byName = new Map(res.players.map((p) => [p.name, p]));
    const nameOf = new Map(res.players.map((p) => [p.id, p.name]));
    // ce exersăm: lecțiile alese, nivelul și întrebările profesorilor (citite de shared/materii.js)
    // (un pachet de sezon ales ajunge în joc ca întrebări legate de lecția lui: sezon/alegere.js)
    const pj = alegere.pentruJoc(profQuestions);
    // 🔁 pornit din „Amestecul săptămânii” (views/amestec.js): jocul începe „Fără grabă”, o singură dată
    const faraGraba = faraGrabaAmestec(c.id, game.id);
    localStorage.setItem('jocuri:mod-intrebari', JSON.stringify(faraGraba ? { ...pj.valori, faraGraba } : pj.valori));
    localStorage.setItem('jocuri:intrebari-profesor', JSON.stringify({ items: pj.items }));
    // 🐢 Fără grabă și ⏳ timpul prelungit, pentru ecranul de pornire al jocului (shared/joc.js)
    const fg = fgAcum();
    localStorage.setItem('jocuri:fara-graba-joc', JSON.stringify({ pornit: fg.pornit || faraGraba, timp: timpAcum(), motiv: fg.motiv }));
    // întrebările greșite de fiecare elev în jocurile trecute revin în duel (după numele din joc)
    localStorage.setItem('jocuri:reluari', JSON.stringify(Object.fromEntries(res.players.filter((p) => p.reluari?.length).map((p) => [p.name, p.reluari]))));
    const key = settingsKey(game);
    if (key) {
      let saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(key) || '{}');
      } catch {}
      const grade = c.grade >= 0 && c.grade <= 4 ? c.grade : saved.grade; // și CP (0)
      localStorage.setItem(
        key,
        JSON.stringify({
          ...saved,
          ...(grade != null ? { grade } : {}),
          // materiile bifate în „Ce exersăm azi?” (cheile sunt cele din banca jocurilor)
          ...(key === 'jocuri:setari' && grade === c.grade && alegere.valori().materii.length ? { subjects: alegere.valori().materii } : {}),
          teams: {
            left: { name: names.left.trim() || 'Echipa Roșie', players: teams.left.map((s) => nameOf.get(s.id)) },
            right: { name: names.right.trim() || 'Echipa Albastră', players: teams.right.map((s) => nameOf.get(s.id)) },
          },
        }),
      );
    }

    const feed = h('div', { class: 'reward-feed' });
    const frame = h('iframe', { src: game.url, allow: 'fullscreen', title: game.title });
    let ended = false;
    const finish = async () => {
      if (ended) return;
      ended = true;
      window.removeEventListener('message', onMessage);
      stage.remove();
      feed.remove();
      document.body.style.overflow = '';
      const sesiune = `/sessions/${res.session.id}/`;
      if (esteLocala(res.session.id)) {
        // jocul a pornit fără internet: încheierea merge la coadă, după rezultate
        pune(`${sesiune}end`, {});
        const ramase = await trimiteAsteptate();
        return ramase
          ? toast('Nu e internet: rezultatele și recompensele se salvează singure când revine conexiunea.', 'error')
          : (toast('Jocul a fost salvat. Recompensele le vedeți la elevi.'), go(`/clasa/${c.id}`));
      }
      // rezultatele rămase fără internet: încheierea așteaptă după ele
      if (asteapta(sesiune) && (await trimiteAsteptate())) {
        pune(`${sesiune}end`, {});
        return toast('Nu e internet: rezultatele și recompensele se salvează singure când revine conexiunea.', 'error');
      }
      try {
        const { summary, mascota } = await api.post(`${sesiune}end`);
        showSummary(summary, mascota);
      } catch (ex) {
        if (ex.status === 0) {
          pune(`${sesiune}end`, {});
          return toast('Nu e internet: jocul se încheie și se salvează când revine conexiunea.', 'error');
        }
        toast(ex.message, 'error');
      }
    };
    const stage = h(
      'div',
      { class: 'play-stage' },
      h('div', { class: 'play-bar' }, h('span', { class: 'title' }, `${game.icon} ${game.title} · ${c.name}`), h('button', { class: 'btn btn-sm btn-accent', onclick: finish }, '🏁 Încheie și vezi recompensele')),
      frame,
    );

    async function onMessage(e) {
      if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
      const m = e.data;
      if (m?.type === 'jocuri:clasa' && clasa) {
        try {
          const r = await postSauAsteapta(`/sessions/${res.session.id}/class-reward`, { student_ids: teams.left.map((s) => s.id), rounds: m.rounds, answers: Array.isArray(m.answers) ? m.answers : [] });
          if (!r) return toast('Nu e internet: recompensele se salvează când revine conexiunea.', 'error');
          const x = r.results[0];
          if (x) showReward(feed, { ...x, name: `Toți cei ${r.results.length} elevi prezenți`, levelUp: false });
          for (const y of r.results.filter((y) => y.levelUp)) showReward(feed, y);
        } catch (ex) {
          toast(ex.message, 'error');
        }
        return;
      }
      // „🏠 Acasă” din joc: jocul se încheie aici, ca la „Încheie și vezi recompensele”
      if (m?.type === 'jocuri:iesire') return finish();
      if (m?.type !== 'jocuri:duel') return;
      const left = byName.get(m.players?.left);
      const right = byName.get(m.players?.right);
      if (!left || !right || left.id === right.id) {
        toast('Duelul nu a putut fi atribuit unor elevi din clasă (numele au fost schimbate în joc).', 'error');
        return;
      }
      try {
        const r = await postSauAsteapta(`/sessions/${res.session.id}/results`, {
          winner: m.winner,
          left: { student_id: left.id, correct: m.scores?.left ?? 0, answers: m.answers?.left || [] },
          right: { student_id: right.id, correct: m.scores?.right ?? 0, answers: m.answers?.right || [] },
        });
        if (!r) return toast('Nu e internet: duelul a fost păstrat și se salvează când revine conexiunea.', 'error');
        for (const x of r.results) showReward(feed, x);
      } catch (ex) {
        toast(ex.message, 'error');
      }
    }
    window.addEventListener('message', onMessage);
    document.body.style.overflow = 'hidden';
    document.body.append(stage, feed);
  }

  function showReward(feed, x) {
    const el = h(
      'div',
      { class: 'reward' },
      avatar({ gender: x.gender, level: x.after.level }, 40),
      h(
        'div',
        {},
        h('div', { class: 'who' }, `${x.won ? '🏆 ' : ''}${x.name}`),
        h('div', { class: 'small' }, `+${x.xp} XP · `, coins(x.coins)),
        x.levelUp ? h('div', { class: 'levelup' }, `⬆️ A urcat la nivelul ${x.after.level}!${x.after.rank !== x.before.rank ? ` Acum e ${x.after.rank}!` : ''}`) : null,
      ),
    );
    feed.append(el);
    setTimeout(() => el.remove(), x.levelUp ? 9000 : 6000);
  }

  function showSummary(summary, mascota) {
    const m = modal({
      title: '🎉 Recompensele jocului',
      wide: true,
      body: h('div', {}, mascotaDupaJoc(mascota), summary.length
        ? h(
            'div',
            { class: 'summary-list' },
            summary.map((s) =>
              h(
                'div',
                { class: 'summary-row' },
                avatar(s, 44),
                h('div', {}, h('b', {}, `${s.first_name} ${s.last_name}`), h('div', { class: 'small muted' }, clasa ? `A participat · ${s.rank}` : `${s.duels === 1 ? '1 duel' : `${s.duels} dueluri`} · ${s.wins} câștigat${s.wins === 1 ? '' : 'e'} · ${s.rank}`)),
                levelPill(s.level),
                h('div', { class: 'num' }, h('b', {}, `+${fmtNum(s.xp_gained)} XP`), h('div', {}, '+', coins(s.coins_gained))),
              ),
            ),
          )
        : h('p', { class: 'muted' }, 'Nu s-a terminat niciun duel, deci nu s-au acordat recompense.')),
      actions: [h('button', { class: 'btn btn-primary', onclick: () => m.close() }, 'Înapoi la clasă')],
      onClose: () => go(`/clasa/${c.id}`),
    });
  }
}

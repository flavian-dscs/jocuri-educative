// Raportul clasei: ce le e greu elevilor, din răspunsurile date în jocuri și teme.
import { api } from '../api.js';
import { h, card, tile, table, pageHead, modal, fmtNum, toast } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie, procentBara } from '../materii-nume.js';
import { studentCell } from './school.js';
import { temaNoua } from './teme.js';
import { biletCard } from './bilet.js';
import { calificativeCard } from './evaluare.js';
import { exportEleviCard } from './export-elevi.js';
import { fisaNoua } from './fisa.js';

function go(path) {
  history.pushState(null, '', path);
  dispatchEvent(new PopStateEvent('popstate'));
}

// jocurile cu o singură materie
const DOAR = { 'matematica-aventurilor': 'matematica', 'academia-cuvintelor': 'romana' };

const PERIOADE = [
  [7, 'Ultima săptămână'],
  [30, 'Ultima lună'],
  [90, 'Ultimele 3 luni'],
  [0, 'Tot anul'],
];

/** Titlul lecției (din programă) sau tema exercițiului. */
export function titluGrupa(L, g) {
  const l = g.lesson && L?.gaseste(g.lesson);
  return l ? l.titlu : g.topic || numeMaterie(g.subject);
}

/**
 * „Exersează asta”: alege lecția pentru următorul joc al clasei și deschide jocul ales.
 * Alegerea se scrie unde o citește cardul „Ce exersăm azi?” (jocuri:alegeri:<clasa>).
 */
export async function exerseazaLectia(cls, lessonId, titlu, subject) {
  let games;
  try {
    ({ games } = await api.get('/games'));
  } catch (e) {
    return toast(e.message, 'error');
  }
  // jocurile care folosesc lecțiile alese (Țări-orașe și Ghicește cuvântul au întrebările lor)
  const lista = games.filter((g) => g.family === 'copilarie' && !['tari-orase', 'spanzuratoarea', 'atelierul-logicii'].includes(g.id) && (DOAR[g.id] ? DOAR[g.id] === (subject || lessonId?.split('-')[1]) : true));
  const m = modal({
    title: `▶ Exersăm: ${titlu}`,
    body: h(
      'div',
      {},
      h('p', { class: 'muted' }, lessonId ? 'Alegeți jocul. Toate întrebările vor fi din această lecție, iar cele greșite de elevi revin în joc.' : `Tema nu e legată de o lecție anume: jocul va avea întrebări din toată materia (${numeMaterie(subject)}), iar cele greșite de elevi revin în joc.`),
      h(
        'div',
        { class: 'joc-alege' },
        lista.map((g) =>
          h(
            'button',
            {
              class: 'btn',
              onclick: () => {
                const k = `jocuri:alegeri:${cls.id}`;
                let vechi = {};
                try {
                  vechi = JSON.parse(localStorage.getItem(k) || '{}') || {};
                } catch {}
                localStorage.setItem(k, JSON.stringify({ nivel: 'normal', profesor: 'amestecat', ...vechi, sursa: lessonId ? 'lectie' : 'materii', amestec: null, lectii: lessonId ? [lessonId] : [], ...(!lessonId && subject ? { materii: [subject] } : {}) }));
                if (!lessonId && subject) {
                  // fără lecție: doar materia respectivă (setările jocurilor copilăriei)
                  let st = {};
                  try {
                    st = JSON.parse(localStorage.getItem('jocuri:setari') || '{}') || {};
                  } catch {}
                  localStorage.setItem('jocuri:setari', JSON.stringify({ ...st, subjects: [subject] }));
                }
                m.close();
                go(`/clasa/${cls.id}/joaca/${g.id}`);
              },
            },
            `${g.icon} ${g.title}`,
          ),
        ),
      ),
      lessonId ? h('p', { class: 'muted small', style: { marginTop: '12px' } }, 'Sau exersează acasă: ', h('button', { class: 'btn btn-sm', onclick: () => (m.close(), temaNoua(cls, { lessons: [lessonId] })) }, '📝 Dă temă din lecția asta')) : null,
    ),
  });
}

export async function raportPage({ params }) {
  const zile = PERIOADE.some(([z]) => String(z) === new URLSearchParams(location.search).get('zile')) ? Number(new URLSearchParams(location.search).get('zile')) : 30;
  const [r, L] = await Promise.all([api.get(`/classes/${params.id}/report?zile=${zile}`), catalogLectii().catch(() => null)]);
  const c = r.class;

  const perioada = h(
    'div',
    { class: 'raport-perioada' },
    PERIOADE.map(([z, t]) => h('button', { class: `btn btn-sm ${z === zile ? 'btn-primary' : ''}`, onclick: () => go(`/clasa/${c.id}/raport?zile=${z}`) }, t)),
  );
  const head = pageHead(`📊 Raportul clasei ${c.name}`, {
    crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Raport' }],
    sub: 'Ce au răspuns elevii în jocuri și în temele pentru acasă: unde greșesc cel mai des și ce merită reluat.',
  });

  if (!r.total.n) {
    return h(
      'div',
      {},
      head,
      card('Perioada', perioada),
    biletCard(c, true),
    c.grade === 0 ? null : calificativeCard(c),
    exportEleviCard(c),
      card(
        'Încă nu sunt răspunsuri',
        h(
          'div',
          { class: 'empty' },
          h('p', {}, 'Raportul se completează singur: fiecare răspuns dat de elevi în jocuri (dueluri sau cu toată clasa) și în temele pentru acasă apare aici.'),
          h('button', { class: 'btn btn-accent', onclick: () => go(`/clasa/${c.id}`) }, '▶ Mergi la clasă și pornește un joc'),
        ),
      ),
    );
  }

  const grele = r.grupe.filter((g) => g.procent < 80).slice(0, 12);
  const bune = r.grupe.filter((g) => g.procent >= 90).sort((a, b) => b.total - a.total).slice(0, 6);
  const chipuri = (lista, bun) => (lista.length ? lista.map((g) => h('span', { class: `chip-mic ${bun ? 'bun' : ''}`, title: `${g.procent}% corecte din ${g.total}` }, titluGrupa(L, g))) : h('span', { class: 'muted small' }, '—'));

  return h(
    'div',
    {},
    head,
    card('Perioada', perioada),
    biletCard(c, true),
    c.grade === 0 ? null : calificativeCard(c),
    exportEleviCard(c),
    h(
      'div',
      { class: 'tiles' },
      tile('Răspunsuri', fmtNum(r.total.n)),
      tile('Corecte', `${r.total.procent}%`),
      tile('Elevi care au răspuns', fmtNum(r.total.elevi)),
      tile('Lecții de reluat', fmtNum(grele.filter((g) => g.procent < 60).length), 'sub 60% corecte'),
    ),
    card(
      '🎯 Ce le e greu elevilor',
      grele.length
        ? h(
            'div',
            { class: 'greu-lista' },
            h('p', { class: 'muted small' }, 'Lecțiile și temele cu cele mai multe greșeli (cel puțin 3 răspunsuri). „Exersează” pornește un joc doar cu lecția respectivă.'),
            grele.map((g) =>
              h(
                'div',
                { class: 'greu-item' },
                h(
                  'div',
                  {},
                  h('div', { class: 'titlu' }, titluGrupa(L, g)),
                  h('div', { class: 'muted small' }, `${numeMaterie(g.subject)} · ${g.gresite} greșite din ${g.total} · ${g.elevi === 1 ? '1 elev' : `${g.elevi} elevi`}`),
                ),
                procentBara(h, g.procent),
                h(
                  'div',
                  { class: 'actions', style: { flexWrap: 'nowrap' } },
                  h('button', { class: 'btn btn-sm btn-accent', onclick: () => exerseazaLectia(c, L?.gaseste(g.lesson) ? g.lesson : null, titluGrupa(L, g), g.subject) }, '▶ Exersează asta'),
                  L?.gaseste(g.lesson) ? h('button', { class: 'btn btn-sm', title: 'Fișă de lucru pentru această lecție', onclick: () => fisaNoua(c, { lessons: [g.lesson] }) }, '📄 Fișă') : null,
                ),
              ),
            ),
          )
        : h('div', { class: 'empty' }, '🎉 Nicio lecție sub 80% răspunsuri corecte. Bravo, clasă!'),
    ),
    h(
      'div',
      { class: 'grid grid-2', style: { marginTop: '16px' } },
      card(
        'Pe materii',
        table(
          [
            { label: 'Materia', render: (m) => numeMaterie(m.subject) },
            { label: 'Răspunsuri', class: 'num', render: (m) => fmtNum(m.total) },
            { label: 'Corecte', render: (m) => procentBara(h, m.procent) },
          ],
          r.materii,
        ),
      ),
      card(
        '⭐ Ce știu bine',
        bune.length
          ? table(
              [
                { label: 'Lecția', render: (g) => titluGrupa(L, g) },
                { label: 'Materia', render: (g) => numeMaterie(g.subject) },
                { label: 'Corecte', render: (g) => procentBara(h, g.procent) },
              ],
              bune,
            )
          : h('div', { class: 'empty' }, 'Apare când elevii au peste 90% răspunsuri corecte la o lecție.'),
      ),
    ),
    card(
      '❓ Întrebările greșite cel mai des',
      table(
        [
          { label: 'Întrebarea', render: (q) => h('div', {}, q.prompt, h('div', { class: 'muted small' }, `${numeMaterie(q.subject)}${q.lesson || q.topic ? ` · ${titluGrupa(L, q)}` : ''}`)) },
          { label: 'Răspunsul corect', render: (q) => h('b', {}, q.answer) },
          { label: 'Greșită', class: 'num', render: (q) => `${q.gresite} din ${q.total}` },
        ],
        r.intrebari,
        { empty: 'Nicio întrebare greșită.' },
      ),
    ),
    card(
      '👧👦 Pe elevi',
      table(
        [
          { label: 'Elev', render: (e) => studentCell({ ...e, id: e.student_id }, 30) },
          { label: 'Răspunsuri', class: 'num', render: (e) => fmtNum(e.total) },
          { label: 'Corecte', render: (e) => procentBara(h, e.procent) },
          { label: 'Îi e greu la', render: (e) => chipuri(e.greutati) },
          { label: 'Știe bine', render: (e) => chipuri(e.puncteForte, true) },
        ],
        r.elevi,
        { onRow: (e) => go(`/elev/${e.student_id}`), empty: 'Răspunsurile din jocurile cu toată clasa nu sunt pe elevi; jucați dueluri sau dați o temă.' },
      ),
      h('p', { class: 'muted small' }, 'Răspunsurile din jocurile cu toată clasa intră în totaluri, dar nu sunt atribuite unui elev anume.'),
    ),
  );
}

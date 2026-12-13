// Temele pentru acasă: profesorul alege lecțiile, elevii o fac acasă cu un link / cod.
import { api } from '../api.js';
import { h, card, table, modal, toast, confirmModal, fmtDate, fieldEl } from '../ui.js';
import { catalogLectii, lectiiPeMaterii } from '../lectii.js';
import { NUME_MATERII } from '../materii-nume.js';
import { studentCell } from './school.js';

export const linkTema = (code) => `${location.origin}/tema/${code}`;

async function copiaza(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Linkul a fost copiat. Trimite-l părinților (WhatsApp, e-mail…).');
  } catch {
    prompt('Copiază linkul:', text);
  }
}

/** Fereastra cu linkul și codul temei, de trimis părinților. */
export function arataLink(t) {
  const url = linkTema(t.code);
  modal({
    title: `📝 ${t.title}`,
    body: h(
      'div',
      { class: 'stack' },
      h('p', {}, 'Trimite linkul părinților sau scrie codul pe tablă. Elevii își aleg numele și rezolvă tema, fără cont și fără parolă.'),
      h('div', { class: 'tema-cod' }, t.code),
      h('div', { class: 'actions' }, h('input', { class: 'mono', value: url, readonly: true, style: { flex: 1 }, onclick: (e) => e.target.select() }), h('button', { class: 'btn btn-primary', onclick: () => copiaza(url) }, '📋 Copiază linkul')),
      h('p', { class: 'muted small' }, `Pe orice telefon sau calculator: ${location.host}/tema → codul ${t.code}`),
    ),
  });
}

/**
 * Alegerea lecțiilor (sau a unei materii întregi), folosită la teme și la biletul de ieșire.
 * Întoarce {el, alese, materii}; onChange() e chemat la fiecare schimbare.
 */
export function pickerLectii(cls, L, lessons, onChange) {
  const alese = new Set(lessons);
  const materii = new Set();
  const grupe = L && cls.grade >= 1 && cls.grade <= 4 ? lectiiPeMaterii(L, cls.grade) : [];
  let activa = (lessons[0] && L?.gaseste(lessons[0]) && L.materieJoc(L.gaseste(lessons[0]).subject)) || grupe[0]?.subject;
  const rezumat = h('div', { class: 'muted small' });
  const taburi = h('div', { class: 'actions' });
  const lista = h('div', { class: 'lectii-lista', style: { maxHeight: '300px', overflow: 'auto' } });
  function deseneaza() {
    const lec = [...alese].map((id) => L?.gaseste(id)).filter(Boolean);
    rezumat.replaceChildren(lec.length ? `${lec.length === 1 ? 'Lecția aleasă' : `${lec.length} lecții alese`}: ${lec.map((l) => l.titlu).join(', ')}` : materii.size ? `Fără lecție anume: întrebări din ${[...materii].map((m) => NUME_MATERII[m]).join(', ')}.` : 'Alege lecțiile (sau bifează o materie întreagă).');
    taburi.replaceChildren(
      ...grupe.map((g) => {
        const n = [...g.unitati.values()].flat().filter((l) => alese.has(l.id)).length;
        return h('button', { type: 'button', class: `btn btn-sm ${g.subject === activa ? 'btn-primary' : ''}`, onclick: () => ((activa = g.subject), deseneaza()) }, g.nume, n ? ` (${n})` : materii.has(g.subject) ? ' ✔' : '');
      }),
    );
    const g = grupe.find((x) => x.subject === activa);
    lista.replaceChildren(
      ...(g
        ? [
            h('label', { class: 'lectie-opt' }, h('input', { type: 'checkbox', checked: materii.has(g.subject), onchange: (e) => (e.target.checked ? materii.add(g.subject) : materii.delete(g.subject), deseneaza()) }), h('b', {}, `Toată materia (${g.nume}), fără lecție anume`)),
            ...[...g.unitati].map(([unitate, ls]) =>
              h(
                'div',
                { class: 'lectii-unitate' },
                h('div', { class: 'lectii-titlu' }, unitate),
                ls.map((l) => h('label', { class: `lectie-opt ${alese.has(l.id) ? 'on' : ''}` }, h('input', { type: 'checkbox', checked: alese.has(l.id), onchange: (e) => (e.target.checked ? alese.add(l.id) : alese.delete(l.id), deseneaza()) }), h('span', {}, l.titlu))),
              ),
            ),
          ]
        : [h('p', { class: 'muted' }, 'Nu avem lecții pentru această clasă.')]),
    );
    onChange?.();
  }
  const el = h('div', { class: 'stack' }, taburi, lista, rezumat);
  deseneaza();
  return { el, alese, materii, titluri: () => [...alese].map((id) => L?.gaseste(id)?.titlu).filter(Boolean) };
}

/**
 * Tema nouă. lessons: lecțiile alese dinainte (ex. din raport).
 * pentruElevi: [{id, name}] = tema apare doar acestor elevi (ex. cei care au greșit la biletul de ieșire).
 */
export async function temaNoua(cls, { lessons = [], onDone, pentruElevi = [] } = {}) {
  let L = null;
  try {
    L = await catalogLectii();
  } catch {}
  const titlu = fieldEl({ name: 'title', label: 'Titlul temei', placeholder: 'ex. Adunarea până la 100', required: true });
  const titluInput = titlu.querySelector('input');
  let titluAtins = false;
  titluInput.addEventListener('input', () => (titluAtins = true));
  // `let` înainte: pickerLectii poate chema funcția încă din timpul construcției
  let P = null;
  P = pickerLectii(cls, L, lessons, () => {
    if (titluAtins || !P) return;
    const t = P.titluri();
    titluInput.value = t.length === 1 ? t[0] : t.length ? `Recapitulare: ${t.join(', ')}`.slice(0, 80) : [...P.materii].map((m) => NUME_MATERII[m]).join(', ');
  });
  const t0 = P.titluri();
  titluInput.value = t0.length === 1 ? t0[0] : t0.length ? `Recapitulare: ${t0.join(', ')}`.slice(0, 80) : '';
  const alese = P.alese;
  const materii = P.materii;

  const maine = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10);
  const err = h('div', { class: 'form-error' });
  const form = h(
    'form',
    { class: 'form' },
    h('div', { class: 'stack' }, h('b', {}, 'Ce exersează elevii?'), P.el),
    pentruElevi.length ? h('div', { class: 'badge warn', style: { justifySelf: 'start' } }, `👥 Doar pentru ${pentruElevi.length} ${pentruElevi.length === 1 ? 'elev' : 'elevi'}: ${pentruElevi.map((x) => x.name).join(', ')}`) : null,
    titlu,
    fieldEl({
      row: [
        { name: 'count', label: 'Câte întrebări', type: 'select', value: '10', options: [['5', '5'], ['10', '10'], ['15', '15'], ['20', '20']] },
        { name: 'level', label: 'Nivel', type: 'select', value: 'normal', options: [['normal', 'Normal'], ['recapitulare', 'Recapitulare (mai ușor)']] },
        { name: 'due_on', label: 'Termen', type: 'date', value: maine },
      ],
    }),
    err,
  );
  const submit = h('button', { class: 'btn btn-primary', type: 'submit' }, 'Creează tema');
  const m = modal({ title: '📝 Temă nouă pentru acasă', wide: true, body: form, actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), submit] });
  submit.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const v = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    try {
      const r = await api.post(`/classes/${cls.id}/homework`, { title: v.title, count: Number(v.count), level: v.level, due_on: v.due_on || null, lessons: [...alese], subjects: alese.size ? [] : [...materii], only_students: pentruElevi.map((x) => x.id) });
      m.close();
      arataLink(r.homework);
      onDone?.();
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
}

/** Cine a făcut tema și ce au greșit. */
export async function rezultateTema(id, onChange) {
  const d = await api.get(`/homework/${id}`);
  const t = d.homework;
  const elevi = t.only_students.length ? d.students.filter((s) => t.only_students.includes(s.id)) : d.students;
  const facut = elevi.filter((s) => s.result);
  const status = (s) => (s.result ? h('span', { class: `badge ${s.result.best_correct / s.result.total >= 0.7 ? 'good' : 'warn'}` }, `✅ ${s.result.best_correct} / ${s.result.total}`) : h('span', { class: 'badge' }, 'nu a făcut-o încă'));
  const m = modal({
    title: `📝 ${t.title}`,
    wide: true,
    body: h(
      'div',
      { class: 'stack' },
      h('p', {}, h('b', {}, `${facut.length} din ${elevi.length} elevi`), ' au trimis tema', t.due_on ? ` · termen ${fmtDate(t.due_on)}` : '', t.closed ? ' · închisă' : ''),
      table(
        [
          { label: 'Elev', render: (s) => studentCell(s, 28) },
          { label: 'Rezultat (cel mai bun)', render: status },
          { label: 'Încercări', class: 'num', render: (s) => s.result?.attempts ?? '' },
          { label: 'Trimisă', render: (s) => (s.result ? h('span', { class: 'small' }, fmtDate(s.result.first_at)) : '') },
        ],
        elevi,
      ),
      d.grele.length
        ? h(
            'div',
            {},
            h('h3', {}, 'Greșite cel mai des'),
            table(
              [
                { label: 'Întrebarea', render: (q) => q.prompt },
                { label: 'Răspunsul corect', render: (q) => h('b', {}, q.answer) },
                { label: 'Greșită', class: 'num', render: (q) => `${q.gresite} din ${q.total}` },
              ],
              d.grele,
            ),
          )
        : null,
    ),
    actions: [
      h('button', { class: 'btn btn-danger', onclick: async () => { if (await confirmModal({ title: 'Ștergi tema?', message: 'Linkul nu va mai merge. Răspunsurile elevilor rămân în raportul clasei.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); onChange?.(); } } }, 'Șterge'),
      h('button', { class: 'btn', onclick: async () => { await api.put(`/homework/${t.id}`, { active: !t.active }); m.close(); onChange?.(); } }, t.active ? '🔒 Închide tema' : '🔓 Redeschide'),
      h('button', { class: 'btn btn-primary', onclick: () => arataLink(t) }, '🔗 Linkul temei'),
    ],
  });
}

/** Cardul „Teme pentru acasă” de pe pagina clasei. */
export function temeCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted' }, 'Se încarcă…'));
  const incarca = async () => {
    try {
      const { homework, students } = await api.get(`/classes/${c.id}/homework`);
      body.replaceChildren(
        homework.length
          ? table(
              [
                { label: 'Tema', render: (t) => h('div', {}, h('b', {}, t.title), h('div', { class: 'muted small' }, `${t.count} întrebări · cod ${t.code}`, t.only_students.length ? ` · 👥 pentru ${t.only_students.length} elevi` : '')) },
                { label: 'Termen', render: (t) => (t.closed ? h('span', { class: 'badge' }, 'închisă') : t.due_on ? fmtDate(t.due_on) : '—') },
                { label: 'Au făcut-o', class: 'num', render: (t) => `${t.done} / ${t.only_students.length || students}` },
                { label: 'Media', class: 'num', render: (t) => (t.procent == null ? '—' : `${t.procent}%`) },
              ],
              homework,
              { onRow: (t) => rezultateTema(t.id, incarca) },
            )
          : h('div', { class: 'empty' }, 'Nicio temă încă. Alege lecția predată și primești un link pe care îl trimiți părinților.'),
      );
    } catch (ex) {
      body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  incarca();
  return card('📝 Teme pentru acasă', body, [h('button', { class: 'btn btn-sm btn-primary', disabled: !licenseOk, onclick: () => temaNoua(c, { onDone: incarca }) }, '+ Temă nouă')]);
}

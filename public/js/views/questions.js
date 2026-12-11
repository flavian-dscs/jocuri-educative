// Întrebările și exercițiile adăugate de profesori. Apar în toate jocurile școlii.
import { api } from '../api.js';
import { h, card, table, pageHead, modal, confirmModal, searchBox, toast, fieldEl, formValues, fmtDate } from '../ui.js';
import { catalogLectii } from '../lectii.js';

const CLASE = [[1, 'Clasa I'], [2, 'Clasa a II-a'], [3, 'Clasa a III-a'], [4, 'Clasa a IV-a']];
const ROMAN = ['', 'I', 'II', 'III', 'IV'];
const ULTIMELE = 'jocuri:ultima-intrebare';

const citeste = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) || '{}');
  } catch {
    return {};
  }
};

/** Opțiunile pentru lecție, după clasă și materie. */
function optiuniLectii(L, grade, subject) {
  const lista = L ? L.pentru(Number(grade)).filter((l) => L.materieJoc(l.subject) === subject) : [];
  return [['', lista.length ? '— nicio lecție anume (apare în toate jocurile clasei) —' : '— nu avem încă lecții pentru această materie —'], ...lista.map((l) => [l.id, `${l.unitate} › ${l.titlu}`])];
}

function selectEl(name, options, value) {
  return h('select', { name }, options.map(([v, label]) => h('option', { value: v, selected: String(v) === String(value ?? '') }, label)));
}

export async function questionsPage({ params }) {
  const orgId = params.orgId;
  const [meta, L] = await Promise.all([api.get('/questions/meta'), catalogLectii().catch(() => null)]);
  const filtru = { grade: '', subject: '', mine: false, q: '' };
  const lista = h('div');
  const total = h('span', { class: 'muted small' });

  const numeLectie = (id) => {
    const l = id && L?.gaseste(id);
    return l ? l.titlu : null;
  };
  const raspuns = (q) => {
    if (q.kind === 'alegere') return h('div', {}, h('b', {}, `✓ ${q.answer}`), h('div', { class: 'muted small' }, q.wrong.map((w) => `✗ ${w}`).join(' · ')));
    if (q.kind === 'potrivire') return h('div', { class: 'small' }, q.answer.split('\n').map((r) => h('div', {}, '🔗 ', r.replace(' = ', ' ⟷ '))));
    if (q.kind === 'propozitie' || q.kind === 'silabe') return h('b', {}, q.answer.split(' / ').join(q.kind === 'silabe' ? '' : ' '));
    return h('b', {}, q.answer);
  };

  async function incarca() {
    const qs = new URLSearchParams();
    if (filtru.grade) qs.set('grade', filtru.grade);
    if (filtru.subject) qs.set('subject', filtru.subject);
    if (filtru.mine) qs.set('mine', '1');
    if (filtru.q) qs.set('q', filtru.q);
    try {
      const r = await api.get(`/orgs/${orgId}/questions?${qs}`);
      total.textContent = `${r.total} întrebări în școală`;
      lista.replaceChildren(
        table(
          [
            { label: 'Clasa', render: (q) => ROMAN[q.grade] },
            { label: 'Materia', render: (q) => h('div', {}, meta.subjects[q.subject], numeLectie(q.lesson) ? h('div', { class: 'muted small' }, `📚 ${numeLectie(q.lesson)}`) : q.topic ? h('div', { class: 'muted small' }, q.topic) : null) },
            { label: 'Întrebarea', render: (q) => h('div', {}, q.visual ? `${q.visual} ` : '', q.prompt, q.level === 'recapitulare' ? h('span', { class: 'badge info', style: { marginLeft: '6px' } }, 'recapitulare') : null) },
            { label: 'Răspuns', render: raspuns },
            { label: 'Autor', render: (q) => h('div', { class: 'small' }, q.author || '—', h('div', { class: 'muted' }, fmtDate(q.created_at))) },
            {
              label: '',
              class: 'num',
              render: (q) =>
                q.can_edit
                  ? h(
                      'div',
                      { class: 'actions' },
                      h('button', { class: 'btn btn-sm', onclick: () => editeaza(q) }, '✏️'),
                      h('button', { class: 'btn btn-sm btn-ghost', title: 'Șterge', onclick: () => sterge(q) }, '🗑️'),
                    )
                  : null,
            },
          ],
          r.questions,
          { empty: 'Nu există încă întrebări. Apasă „Adaugă o întrebare” sau „Importă mai multe deodată”.' },
        ),
      );
    } catch (ex) {
      lista.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  }

  async function sterge(q) {
    if (!(await confirmModal({ title: 'Ștergi întrebarea?', message: `„${q.prompt}” nu va mai apărea în jocuri.`, confirmLabel: 'Șterge', danger: true }))) return;
    try {
      await api.del(`/questions/${q.id}`);
      toast('Întrebarea a fost ștearsă.');
      incarca();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  /** Câmpurile comune (clasă, materie, lecție) pentru adăugare și import. */
  function campuriBaza(val) {
    const grade = selectEl('grade', CLASE, val.grade || 2);
    const subject = selectEl('subject', Object.entries(meta.subjects), val.subject || 'matematica');
    const lesson = selectEl('lesson', optiuniLectii(L, grade.value, subject.value), val.lesson);
    const reface = () => lesson.replaceChildren(...optiuniLectii(L, grade.value, subject.value).map(([v, label]) => h('option', { value: v }, label)));
    grade.addEventListener('change', reface);
    subject.addEventListener('change', reface);
    return [
      h('div', { class: 'field-row' }, h('label', { class: 'field' }, h('span', {}, 'Clasa'), grade), h('label', { class: 'field' }, h('span', {}, 'Materia'), subject)),
      h('label', { class: 'field' }, h('span', {}, 'Lecția din programă (opțional)'), lesson, h('small', { class: 'muted' }, 'Dacă alegi lecția, întrebarea apare când învățătorul pornește un joc pentru acea lecție.')),
    ];
  }

  function editeaza(q) {
    const val = q || { ...citeste(ULTIMELE), kind: 'alegere', level: 'normal' };
    const err = h('div', { class: 'form-error' });
    const kind = selectEl('kind', Object.entries(meta.kinds), val.kind);
    const bloc = (k, ...copii) => h('div', { class: 'stack', 'data-kind': k }, ...copii);
    const wrong = val.wrong || [];
    const blocuri = [
      bloc(
        'alegere',
        fieldEl({ name: 'answer_alegere', label: 'Răspunsul corect', value: val.kind === 'alegere' ? val.answer : '' }),
        h('div', { class: 'field-row' }, [0, 1, 2].map((i) => fieldEl({ name: `wrong${i + 1}`, label: `Răspuns greșit ${i + 1}${i ? ' (opțional)' : ''}`, value: wrong[i] || '' }))),
      ),
      bloc('adevarat-fals', h('label', { class: 'field' }, h('span', {}, 'Răspunsul corect'), selectEl('answer_af', [['Adevărat', 'Adevărat'], ['Fals', 'Fals']], val.kind === 'adevarat-fals' ? val.answer : 'Adevărat'))),
      bloc('numar', fieldEl({ name: 'answer_numar', label: 'Răspunsul corect (un număr)', type: 'number', value: val.kind === 'numar' ? val.answer : '', hint: 'Jocul va propune singur și câteva numere greșite, apropiate.' })),
      bloc(
        'propozitie',
        fieldEl({ name: 'answer_propozitie', label: 'Propoziția, cu cuvintele despărțite prin „/”', placeholder: 'Ana / are / mere / roșii.', value: val.kind === 'propozitie' ? val.answer : '', hint: 'Elevii primesc cuvintele amestecate și trebuie să aleagă ordinea corectă.' }),
      ),
      bloc(
        'potrivire',
        fieldEl({
          name: 'answer_potrivire',
          label: 'Perechile, câte una pe rând: coloana A = coloana B',
          type: 'textarea',
          rows: 5,
          placeholder: 'substantivul = denumește ființe, lucruri, fenomene\nverbul = arată acțiunea\nadjectivul = arată însușirea',
          value: val.kind === 'potrivire' ? val.answer : '',
          hint: 'Între 2 și 8 perechi. În joc apar câte cel mult 4, amestecate; elevii unesc fiecare termen cu definiția lui.',
        }),
      ),
      bloc('silabe', fieldEl({ name: 'answer_silabe', label: 'Cuvântul, cu silabele despărțite prin „/”', placeholder: 'ma / ri / na', value: val.kind === 'silabe' ? val.answer : '', hint: 'Elevii primesc silabele amestecate.' })),
    ];
    const arata = () => blocuri.forEach((b) => (b.style.display = b.dataset.kind === kind.value ? '' : 'none'));
    kind.addEventListener('change', arata);
    arata();

    const form = h(
      'form',
      { class: 'form' },
      campuriBaza(val),
      h('label', { class: 'field' }, h('span', {}, 'Tipul exercițiului'), kind),
      fieldEl({ name: 'prompt', label: 'Întrebarea / cerința', type: 'textarea', rows: 2, value: val.prompt || '', placeholder: 'De exemplu: Cât face 7 + 5?' }),
      blocuri,
      h(
        'div',
        { class: 'field-row' },
        fieldEl({ name: 'visual', label: 'Imagine (emoji, opțional)', value: val.visual || '', placeholder: 'de exemplu: 🍎' }),
        fieldEl({ name: 'topic', label: 'Tema (opțional)', value: val.topic || '', placeholder: 'de exemplu: Adunarea' }),
      ),
      fieldEl({ name: 'explanation', label: 'Explicație (opțional)', type: 'textarea', rows: 2, value: val.explanation || '', hint: 'Apare după răspuns, ca elevul să înțeleagă de ce. La recapitulare ajută mult.' }),
      h('label', { class: 'field' }, h('span', {}, 'Nivel'), selectEl('level', Object.entries(meta.levels), val.level || 'normal'), h('small', { class: 'muted' }, 'Întrebările „recapitulare” sunt folosite când învățătorul pornește jocul la nivelul Recapitulare.')),
      err,
    );
    const salveaza = h('button', { class: 'btn btn-primary', type: 'submit' }, q ? 'Salvează' : 'Adaugă');
    const m = modal({
      title: q ? 'Modifică întrebarea' : 'Adaugă o întrebare',
      wide: true,
      body: form,
      actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), salveaza],
    });
    salveaza.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.textContent = '';
      const v = formValues(form);
      const body = {
        grade: Number(v.grade),
        subject: v.subject,
        lesson: v.lesson || null,
        kind: v.kind,
        prompt: v.prompt,
        visual: v.visual,
        topic: v.topic,
        explanation: v.explanation,
        level: v.level,
        answer: { alegere: v.answer_alegere, 'adevarat-fals': v.answer_af, numar: v.answer_numar, propozitie: v.answer_propozitie, silabe: v.answer_silabe, potrivire: v.answer_potrivire }[v.kind],
        wrong: v.kind === 'alegere' ? [v.wrong1, v.wrong2, v.wrong3].filter((w) => w && w.trim()) : [],
      };
      salveaza.disabled = true;
      try {
        if (q) await api.put(`/questions/${q.id}`, body);
        else await api.post(`/orgs/${orgId}/questions`, body);
        localStorage.setItem(ULTIMELE, JSON.stringify({ grade: body.grade, subject: body.subject, lesson: body.lesson, level: body.level }));
        toast(q ? 'Întrebarea a fost salvată.' : 'Întrebarea a fost adăugată. Apare de acum în jocuri.');
        m.close();
        incarca();
      } catch (ex) {
        err.textContent = ex.message;
      } finally {
        salveaza.disabled = false;
      }
    });
  }

  function importa() {
    const val = citeste(ULTIMELE);
    const err = h('div', { class: 'form-error' });
    const form = h(
      'form',
      { class: 'form' },
      h(
        'div',
        { class: 'card', style: { background: 'var(--bg)', padding: '12px' } },
        h('b', {}, 'Câte o întrebare pe rând, cu bucățile despărțite prin „|”:'),
        h(
          'ul',
          { class: 'small', style: { margin: '6px 0 0' } },
          h('li', {}, h('code', {}, 'Cât face 7 + 5? | 12 | 11 | 13 | 10'), ' — variante (primul răspuns e cel corect)'),
          h('li', {}, h('code', {}, 'Balena este un pește. | Fals'), ' — adevărat / fals'),
          h('li', {}, h('code', {}, 'Câte zile are o săptămână? | 7'), ' — răspuns cu număr'),
          h('li', {}, h('code', {}, 'Ordonează: | Ana / are / mere.'), ' — ordonează cuvintele'),
          h('li', {}, h('code', {}, 'Unește: | verbul = arată acțiunea | substantivul = denumește lucruri'), ' — unește coloana A cu coloana B'),
        ),
      ),
      campuriBaza(val),
      h(
        'div',
        { class: 'field-row' },
        h('label', { class: 'field' }, h('span', {}, 'Nivel'), selectEl('level', Object.entries(meta.levels), val.level || 'normal')),
        h('label', { class: 'field' }, h('span', {}, 'Rândurile cu „/” sunt'), selectEl('kind', [['propozitie', 'propoziții de ordonat'], ['silabe', 'cuvinte din silabe']], 'propozitie')),
      ),
      fieldEl({ name: 'topic', label: 'Tema (opțional, pentru toate)', value: '' }),
      fieldEl({ name: 'text', label: 'Întrebările (cel mult 200 de rânduri)', type: 'textarea', rows: 10, placeholder: 'Cât face 7 + 5? | 12 | 11 | 13\nSoarele este o stea. | Adevărat' }),
      err,
    );
    const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, 'Importă');
    const m = modal({ title: '📋 Importă mai multe întrebări', wide: true, body: form, actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), btn] });
    btn.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.textContent = '';
      const v = formValues(form);
      btn.disabled = true;
      try {
        const r = await api.post(`/orgs/${orgId}/questions/import`, { ...v, grade: Number(v.grade), lesson: v.lesson || null });
        localStorage.setItem(ULTIMELE, JSON.stringify({ grade: Number(v.grade), subject: v.subject, lesson: v.lesson || null, level: v.level }));
        toast(`Am adăugat ${r.imported} ${r.imported === 1 ? 'întrebare' : 'întrebări'}.`);
        m.close();
        incarca();
      } catch (ex) {
        err.textContent = ex.message;
      } finally {
        btn.disabled = false;
      }
    });
  }

  const filtre = h(
    'div',
    { class: 'actions', style: { flexWrap: 'wrap', marginBottom: '12px' } },
    h('select', { onchange: (e) => ((filtru.grade = e.target.value), incarca()) }, h('option', { value: '' }, 'Toate clasele'), CLASE.map(([v, l]) => h('option', { value: v }, l))),
    h('select', { onchange: (e) => ((filtru.subject = e.target.value), incarca()) }, h('option', { value: '' }, 'Toate materiile'), Object.entries(meta.subjects).map(([v, l]) => h('option', { value: v }, l))),
    h('label', { class: 'actions small' }, h('input', { type: 'checkbox', onchange: (e) => ((filtru.mine = e.target.checked), incarca()) }), 'Doar ale mele'),
    searchBox('Caută în întrebări…', (t) => ((filtru.q = t.trim()), incarca())),
    total,
  );

  incarca();
  return h(
    'div',
    {},
    pageHead('❓ Întrebările profesorilor', {
      sub: 'Adaugă întrebări și exerciții proprii. Apar în toate jocurile, la clasa și materia potrivite — iar dacă alegi lecția, în jocurile pornite pentru acea lecție.',
      actions: [h('button', { class: 'btn', onclick: importa }, '📋 Importă mai multe deodată'), h('button', { class: 'btn btn-primary', onclick: () => editeaza(null) }, '➕ Adaugă o întrebare')],
    }),
    card(null, h('div', {}, filtre, lista)),
  );
}

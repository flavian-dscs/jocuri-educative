// Întrebările și exercițiile adăugate de profesori. Apar în toate jocurile școlii.
import { api } from '../api.js';
import { h, card, table, pageHead, modal, confirmModal, searchBox, toast, fieldEl, formValues, fmtDate } from '../ui.js';
import { catalogLectii } from '../lectii.js';

const CLASE = [[0, 'Clasa pregătitoare'], [1, 'Clasa I'], [2, 'Clasa a II-a'], [3, 'Clasa a III-a'], [4, 'Clasa a IV-a']];
const ROMAN = ['pregătitoare', 'I', 'II', 'III', 'IV'];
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
                      h('button', { class: `btn btn-sm ${q.shared_at ? 'impartasita' : ''}`, title: q.shared_at ? `Împărtășită cu ceilalți învățători (❤️ ${q.likes}). Apăsați ca să o retrageți.` : 'Împărtășește cu învățătorii din alte școli', onclick: () => impartaseste(q) }, q.shared_at ? `🌍 ${q.likes ? `❤️${q.likes}` : ''}` : '🌍'),
                      h('button', { class: 'btn btn-sm', onclick: () => editeaza(q) }, '✏️'),
                      h('button', { class: 'btn btn-sm btn-ghost', title: 'Șterge', onclick: () => sterge(q) }, '🗑️'),
                    )
                  : null,
            },
          ],
          r.questions,
          { empty: 'Nu există încă întrebări. Apăsați „Adaugă o întrebare” sau „Importă mai multe deodată”.' },
        ),
      );
    } catch (ex) {
      lista.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  }

  async function sterge(q) {
    if (!(await confirmModal({ title: 'Ștergeți întrebarea?', message: `„${q.prompt}” nu va mai apărea în jocuri.`, confirmLabel: 'Șterge', danger: true }))) return;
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
    const grade = selectEl('grade', CLASE, val.grade ?? 2);
    const subject = selectEl('subject', Object.entries(meta.subjects), val.subject || 'matematica');
    const lesson = selectEl('lesson', optiuniLectii(L, grade.value, subject.value), val.lesson);
    const reface = () => lesson.replaceChildren(...optiuniLectii(L, grade.value, subject.value).map(([v, label]) => h('option', { value: v }, label)));
    grade.addEventListener('change', reface);
    subject.addEventListener('change', reface);
    return [
      h('div', { class: 'field-row' }, h('label', { class: 'field' }, h('span', {}, 'Clasa'), grade), h('label', { class: 'field' }, h('span', {}, 'Materia'), subject)),
      h('label', { class: 'field' }, h('span', {}, 'Lecția din programă (opțional)'), lesson, h('small', { class: 'muted' }, 'Dacă alegeți lecția, întrebarea apare când învățătorul pornește un joc pentru acea lecție.')),
    ];
  }

  /** q = întrebarea de modificat; opt.ciorna = o ciornă AI, opt.laSalvare(body) o înlocuiește fără a o trimite la server. */
  function editeaza(q, opt = {}) {
    const val = opt.ciorna || q || { ...citeste(ULTIMELE), kind: 'alegere', level: 'normal' };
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
    const salveaza = h('button', { class: 'btn btn-primary', type: 'submit' }, q || opt.ciorna ? 'Salvează' : 'Adaugă');
    const m = modal({
      title: opt.ciorna ? 'Modifică ciorna' : q ? 'Modifică întrebarea' : 'Adaugă o întrebare',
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
      if (opt.laSalvare) {
        try {
          opt.laSalvare(body);
          m.close();
        } catch (ex) {
          err.textContent = ex.message;
        }
        return;
      }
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

  /** ✨ Ciorne de întrebări scrise de AI; profesorul alege ce păstrează. */
  function genereazaAI() {
    const val = citeste(ULTIMELE);
    const err = h('div', { class: 'form-error' });
    const tipuriImplicite = ['alegere', 'adevarat-fals', 'numar'];
    const tipuri = h(
      'div',
      { class: 'actions', style: { flexWrap: 'wrap', gap: '6px 14px' } },
      Object.entries(meta.kinds).map(([k, label]) => h('label', { class: 'actions small' }, h('input', { type: 'checkbox', name: `k_${k}`, checked: tipuriImplicite.includes(k) }), label)),
    );
    const form = h(
      'form',
      { class: 'form' },
      campuriBaza(val),
      fieldEl({
        name: 'topic',
        label: 'Despre ce să fie întrebările?',
        type: 'textarea',
        rows: 3,
        placeholder: 'de exemplu: adunarea și scăderea până la 100 cu trecere peste ordin, probleme scurte din viața de zi cu zi',
        hint: 'Cu cât scrieți mai clar, cu atât întrebările sunt mai potrivite. Nu scrieți nume sau date despre elevi.',
      }),
      h('div', { class: 'field' }, h('span', {}, 'Tipuri de exerciții'), tipuri),
      h(
        'div',
        { class: 'field-row' },
        h('label', { class: 'field' }, h('span', {}, 'Câte întrebări'), selectEl('count', [[5, '5'], [10, '10'], [15, '15']], 10)),
        h('label', { class: 'field' }, h('span', {}, 'Nivel'), selectEl('level', Object.entries(meta.levels), val.level || 'normal')),
      ),
      err,
    );
    const zona = h('div', {}, form);
    const btn = h('button', { class: 'btn btn-primary', type: 'submit' }, '✨ Generează');
    const actiuni = h('div', { class: 'actions', style: { justifyContent: 'flex-end', marginTop: '14px' } }, h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), btn);
    zona.append(actiuni);
    const m = modal({ title: '✨ Întrebări noi cu AI', wide: true, body: zona });
    btn.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));

    let ultimaCerere = null;
    async function cere(body) {
      ultimaCerere = body;
      zona.replaceChildren(h('div', { class: 'empty', style: { padding: '30px 10px', textAlign: 'center' } }, h('div', { style: { fontSize: '40px' } }, '✨'), h('p', {}, 'Se scriu întrebările…'), h('p', { class: 'muted small' }, 'Durează de obicei între 20 de secunde și un minut.')));
      try {
        const r = await api.post(`/orgs/${orgId}/questions/ai`, body);
        arataCiorne(r);
      } catch (ex) {
        zona.replaceChildren(form, actiuni);
        err.textContent = ex.message;
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      err.textContent = '';
      const v = formValues(form);
      const kinds = Object.keys(meta.kinds).filter((k) => v[`k_${k}`]);
      if (!kinds.length) return (err.textContent = 'Bifați cel puțin un tip de exercițiu.');
      if ((v.topic || '').trim().length < 3) return (err.textContent = 'Scrieți despre ce să fie întrebările.');
      const lectie = v.lesson && L?.gaseste(v.lesson);
      localStorage.setItem(ULTIMELE, JSON.stringify({ grade: Number(v.grade), subject: v.subject, lesson: v.lesson || null, level: v.level }));
      cere({
        grade: Number(v.grade),
        subject: v.subject,
        lesson: v.lesson || null,
        lessonTitle: lectie ? `${lectie.unitate} › ${lectie.titlu}` : '',
        topic: v.topic.trim(),
        topicShort: lectie ? '' : v.topic.trim().split(/[,.;\n]/)[0].slice(0, 60),
        kinds,
        count: Number(v.count),
        level: v.level,
      });
    });

    function arataCiorne(r) {
      const ciorne = r.questions.map((q) => ({ q, ales: true }));
      const lista = h('div', { class: 'stack' });
      const salveaza = h('button', { class: 'btn btn-primary' });
      const numara = () => {
        const n = ciorne.filter((c) => c.ales).length;
        salveaza.textContent = `💾 Salvează ${n === 1 ? 'întrebarea bifată' : `cele ${n} bifate`}`;
        salveaza.disabled = !n;
      };
      const randeaza = () =>
        lista.replaceChildren(
          ...ciorne.map((c) =>
            h(
              'div',
              { class: 'card', style: { padding: '10px 12px', display: 'flex', gap: '10px', alignItems: 'flex-start', opacity: c.ales ? 1 : 0.5 } },
              h('input', { type: 'checkbox', checked: c.ales, style: { marginTop: '4px' }, onchange: (e) => ((c.ales = e.target.checked), randeaza(), numara()) }),
              h(
                'div',
                { style: { flex: 1 } },
                h('div', { class: 'muted small' }, meta.kinds[c.q.kind]),
                h('div', {}, c.q.visual ? `${c.q.visual} ` : '', h('b', {}, c.q.prompt)),
                raspuns(c.q),
                c.q.explanation ? h('div', { class: 'muted small' }, `💡 ${c.q.explanation}`) : null,
              ),
              h('button', { class: 'btn btn-sm', title: 'Modifică', onclick: () => editeaza(null, { ciorna: c.q, laSalvare: (body) => ((c.q = { ...c.q, ...body, wrong: body.wrong }), (c.ales = true), randeaza(), numara()) }) }, '✏️'),
            ),
          ),
        );
      randeaza();
      numara();
      salveaza.addEventListener('click', async () => {
        salveaza.disabled = true;
        try {
          const x = await api.post(`/orgs/${orgId}/questions/bulk`, { questions: ciorne.filter((c) => c.ales).map((c) => c.q) });
          toast(`Am adăugat ${x.saved} ${x.saved === 1 ? 'întrebare' : 'întrebări'}. Apar de acum în jocuri.`);
          m.close();
          incarca();
        } catch (ex) {
          toast(ex.message, 'error');
          numara();
        }
      });
      zona.replaceChildren(
        h(
          'div',
          { class: 'card', style: { background: 'var(--bg)', padding: '10px 12px', marginBottom: '10px' } },
          h('b', {}, '⚠️ Citiți fiecare întrebare înainte s-o salvați.'),
          ' AI-ul poate greși. Debifați ce nu vă place sau apăsați ✏️ ca să corectați.',
          r.skipped ? h('div', { class: 'muted small' }, `Am lăsat deoparte ${r.skipped} ${r.skipped === 1 ? 'întrebare care nu respecta' : 'întrebări care nu respectau'} regulile.`) : null,
        ),
        lista,
        h(
          'div',
          { class: 'actions', style: { justifyContent: 'flex-end', marginTop: '14px', flexWrap: 'wrap' } },
          h('button', { class: 'btn', onclick: () => (zona.replaceChildren(form, actiuni), (btn.disabled = false)) }, '↩️ Schimbă cererea'),
          h('button', { class: 'btn', onclick: () => cere(ultimaCerere) }, '🔄 Generează altele'),
          salveaza,
        ),
      );
    }
  }

  const filtre = h(
    'div',
    { class: 'actions', style: { flexWrap: 'wrap', marginBottom: '12px' } },
    h('select', { style: { width: 'auto' }, onchange: (e) => ((filtru.grade = e.target.value), incarca()) }, h('option', { value: '' }, 'Toate clasele'), CLASE.map(([v, l]) => h('option', { value: v }, l))),
    h('select', { style: { width: 'auto' }, onchange: (e) => ((filtru.subject = e.target.value), incarca()) }, h('option', { value: '' }, 'Toate materiile'), Object.entries(meta.subjects).map(([v, l]) => h('option', { value: v }, l))),
    h('label', { class: 'actions small' }, h('input', { type: 'checkbox', onchange: (e) => ((filtru.mine = e.target.checked), incarca()) }), 'Doar ale mele'),
    searchBox('Căutați în întrebări…', (t) => ((filtru.q = t.trim()), incarca())),
    total,
  );

  async function impartaseste(q) {
    const da = !q.shared_at;
    if (da && !(await confirmModal({ title: '🌍 Împărtășiți întrebarea?', message: 'Învățătorii din alte școli o vor putea vedea, aprecia cu ❤️ și adăuga în școala lor. Apăreți ca prenumele și inițiala numelui, cu numele școlii. O puteți retrage oricând.', confirmLabel: 'Da, împărtășesc' }))) return;
    try {
      await api.put(`/questions/${q.id}/impartasita`, { da });
      toast(da ? 'Mulțumim! Întrebarea apare acum în Comunitate. 🌍' : 'Întrebarea nu mai e împărtășită.');
      incarca();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  }

  // ---------- comunitatea învățătorilor ----------
  const comFiltru = { grade: '', subject: '', q: '', ordine: 'populare' };
  const comLista = h('div');
  const comTotal = h('span', { class: 'muted small' });
  async function incarcaComunitate() {
    const qs = new URLSearchParams({ orgId, ordine: comFiltru.ordine });
    if (comFiltru.grade) qs.set('grade', comFiltru.grade);
    if (comFiltru.subject) qs.set('subject', comFiltru.subject);
    if (comFiltru.q) qs.set('q', comFiltru.q);
    try {
      const r = await api.get(`/comunitate/intrebari?${qs}`);
      comTotal.textContent = r.total === 1 ? '1 întrebare împărtășită de învățători' : `${r.total} întrebări împărtășite de învățători`;
      comLista.replaceChildren(r.questions.length
        ? h('div', { class: 'comunitate-grila' }, r.questions.map(cartonas))
        : h('div', { class: 'empty' }, r.total ? 'Nicio întrebare nu se potrivește cu filtrele.' : 'Încă nu a împărtășit nimeni întrebări. Fiți primul: apăsați 🌍 lângă o întrebare de-a dumneavoastră, în fila „Școala mea”.'));
    } catch (ex) {
      comLista.replaceChildren(h('div', { class: 'empty' }, ex.message));
    }
  }
  function cartonas(q) {
    const inima = h('button', { class: `btn btn-sm inima ${q.imi_place ? 'pusa' : ''}`, title: 'Îmi place', onclick: async () => {
      try {
        const r = await api.post(`/comunitate/intrebari/${q.id}/inima`);
        q.imi_place = r.imi_place;
        inima.classList.toggle('pusa', r.imi_place);
        inima.textContent = `${r.imi_place ? '❤️' : '🤍'} ${r.likes}`;
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } }, `${q.imi_place ? '❤️' : '🤍'} ${q.likes}`);
    const ia = h('button', { class: 'btn btn-sm btn-primary', disabled: q.copiata || q.din_scoala_mea, onclick: async () => {
      try {
        await api.post(`/comunitate/intrebari/${q.id}/copiaza`, { orgId });
        ia.disabled = true;
        ia.textContent = '✓ Adăugată';
        toast('Întrebarea e acum în școala dumneavoastră și apare în jocuri.');
        incarca();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } }, q.din_scoala_mea ? 'Din școala dumneavoastră' : q.copiata ? '✓ Adăugată' : '➕ Adaugă în școala mea');
    return h('div', { class: 'comunitate-carte' },
      h('div', { class: 'muted small' }, `Clasa ${ROMAN[q.grade]} · ${meta.subjects[q.subject] || q.subject}`, numeLectie(q.lesson) ? ` · ${numeLectie(q.lesson)}` : q.topic ? ` · ${q.topic}` : ''),
      h('div', { class: 'comunitate-prompt' }, q.visual ? `${q.visual} ` : '', q.prompt),
      raspuns(q),
      h('div', { class: 'comunitate-jos' },
        h('span', { class: 'muted small' }, `✍️ ${q.autor} · ${q.scoala}`, q.copii ? ` · luată de ${q.copii} ${q.copii === 1 ? 'dată' : 'ori'}` : ''),
        h('span', { class: 'actions' }, inima, ia, q.poate_retrage ? butonRetrage(q, incarcaComunitate) : null)));
  }
  const comFiltre = h('div', { class: 'actions', style: { flexWrap: 'wrap', marginBottom: '12px' } },
    h('select', { style: { width: 'auto' }, onchange: (e) => ((comFiltru.grade = e.target.value), incarcaComunitate()) }, h('option', { value: '' }, 'Toate clasele'), CLASE.map(([v, l]) => h('option', { value: v }, l))),
    h('select', { style: { width: 'auto' }, onchange: (e) => ((comFiltru.subject = e.target.value), incarcaComunitate()) }, h('option', { value: '' }, 'Toate materiile'), Object.entries(meta.subjects).map(([v, l]) => h('option', { value: v }, l))),
    h('select', { style: { width: 'auto' }, onchange: (e) => ((comFiltru.ordine = e.target.value), incarcaComunitate()) }, h('option', { value: 'populare' }, '❤️ Cele mai apreciate'), h('option', { value: 'noi' }, '🆕 Cele mai noi')),
    searchBox('Căutați…', (t) => ((comFiltru.q = t.trim()), incarcaComunitate())),
    comTotal);

  let fila = 'scoala';
  const continut = h('div');
  const file = h('div', { class: 'unelte-file' });
  const arataFila = () => {
    file.replaceChildren(
      h('button', { class: `unelte-fila ${fila === 'scoala' ? 'aleasa' : ''}`, onclick: () => ((fila = 'scoala'), arataFila()) }, h('span', {}, '🏫'), 'Școala mea'),
      h('button', { class: `unelte-fila ${fila === 'comunitate' ? 'aleasa' : ''}`, onclick: () => ((fila = 'comunitate'), arataFila()) }, h('span', {}, '🌍'), 'Comunitatea învățătorilor'));
    if (fila === 'comunitate') {
      incarcaComunitate();
      continut.replaceChildren(card(null, h('div', {}, h('p', { class: 'muted', style: { marginTop: 0 } }, 'Întrebări împărtășite de învățători din alte școli. Puneți ❤️ celor care vă plac și adăugați-le în școala dumneavoastră: apar apoi în jocuri, la fel ca ale dumneavoastră.'), comFiltre, comLista)));
    } else continut.replaceChildren(card(null, h('div', {}, filtre, lista)));
  };
  arataFila();

  incarca();
  return h(
    'div',
    {},
    pageHead('❓ Întrebările profesorilor', {
      sub: 'Adăugați întrebări și exerciții proprii. Apar în toate jocurile, la clasa și materia potrivite — iar dacă alegeți lecția, în jocurile pornite pentru acea lecție.',
      actions: [
        meta.ai ? h('button', { class: 'btn', onclick: genereazaAI }, '✨ Generează cu AI') : null,
        h('button', { class: 'btn', onclick: importa }, '📋 Importă mai multe deodată'), h('button', { class: 'btn btn-primary', onclick: () => editeaza(null) }, '➕ Adaugă o întrebare')],
    }),
    file,
    continut,
  );
}

/** Butonul „Retrage” din comunitate: pentru autor și pentru administratorul platformei. */
export function butonRetrage(q, dupa) {
  return h('button', { class: 'btn btn-sm btn-danger', title: q.a_mea ? 'Retrage întrebarea din comunitate' : 'Scoate întrebarea din comunitate (administrator)', onclick: async () => {
    const ok = await confirmModal({
      title: '🚫 Scoateți întrebarea din comunitate?',
      message: q.a_mea ? 'Nu o vor mai vedea învățătorii din alte școli. Rămâne în școala dumneavoastră și în jocuri. Școlile care au adăugat-o deja o păstrează.' : `„${q.prompt}” nu va mai apărea în comunitate. Rămâne doar în școala autorului; școlile care au adăugat-o deja o păstrează.`,
      confirmLabel: 'Da, o scot', danger: true,
    });
    if (!ok) return;
    try {
      await api.post(`/comunitate/intrebari/${q.id}/retrage`);
      toast('Întrebarea a fost scoasă din comunitate.');
      dupa();
    } catch (ex) {
      toast(ex.message, 'error');
    }
  } }, '🚫 Retrage');
}

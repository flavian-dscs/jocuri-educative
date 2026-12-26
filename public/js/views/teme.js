// Temele pentru acasă: profesorul alege lecțiile, elevii o fac acasă cu un link / cod.
import { api } from '../api.js';
import { h, card, table, modal, toast, confirmModal, fmtDate, fieldEl, cate } from '../ui.js';
import { catalogLectii, lectiiPeMaterii } from '../lectii.js';
import { NUME_MATERII } from '../materii-nume.js';
import { studentCell } from './school.js';

export const linkTema = (code) => `${location.origin}/tema/${code}`;

async function copiaza(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('Linkul a fost copiat. Trimiteți-l părinților (WhatsApp, e-mail…).');
  } catch {
    prompt('Copiați linkul:', text);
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
      h('p', {}, 'Trimiteți linkul părinților sau scrieți codul pe tablă. Elevii își aleg numele și rezolvă tema, fără cont și fără parolă.'),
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
export function pickerLectii(cls, L, lessons, onChange, { faraMaterie = false } = {}) {
  const alese = new Set(lessons);
  const materii = new Set();
  const grupe = L && cls.grade >= 0 && cls.grade <= 4 ? lectiiPeMaterii(L, cls.grade) : []; // 0 = clasa pregătitoare
  let activa = (lessons[0] && L?.gaseste(lessons[0]) && L.materieJoc(L.gaseste(lessons[0]).subject)) || grupe[0]?.subject;
  const rezumat = h('div', { class: 'muted small' });
  const taburi = h('div', { class: 'actions' });
  const lista = h('div', { class: 'lectii-lista', style: { maxHeight: '300px', overflow: 'auto' } });
  function deseneaza() {
    const lec = [...alese].map((id) => L?.gaseste(id)).filter(Boolean);
    rezumat.replaceChildren(lec.length ? `${lec.length === 1 ? 'Lecția aleasă' : `${lec.length} lecții alese`}: ${lec.map((l) => l.titlu).join(', ')}` : materii.size ? `Fără lecție anume: întrebări din ${[...materii].map((m) => NUME_MATERII[m]).join(', ')}.` : faraMaterie ? 'Alegeți lecțiile.' : 'Alegeți lecțiile (sau bifați o materie întreagă).');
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
            faraMaterie ? null : h('label', { class: 'lectie-opt' }, h('input', { type: 'checkbox', checked: materii.has(g.subject), onchange: (e) => (e.target.checked ? materii.add(g.subject) : materii.delete(g.subject), deseneaza()) }), h('b', {}, `Toată materia (${g.nume}), fără lecție anume`)),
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
      onDone?.();
      const intrebari = genereazaIntrebari(L, r.homework);
      if (intrebari.length) {
        // întrebările se fixează acum: învățătorul le vede și le poate schimba înainte să trimită linkul
        try {
          await api.put(`/homework/${r.homework.id}/intrebari`, { questions: intrebari });
        } catch {}
        editorIntrebari({ ...r.homework, count: intrebari.length }, intrebari, { titlu: '📝 Iată întrebările temei. Le puteți schimba.', onSave: () => arataLink(r.homework) });
      } else arataLink(r.homework);
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
}


// ---------- întrebările temei: le vede, le schimbă, adaugă altele ----------
/** Alege `n` întrebări diferite din lecțiile temei (sau din toate lecțiile materiilor alese). */
export function genereazaIntrebari(L, t, n = t.count) {
  if (!L) return [];
  let lectii = (t.lessons || []).map((id) => L.gaseste(id)).filter(Boolean);
  if (!lectii.length) lectii = L.pentru(t.grade).filter((l) => (t.subjects || []).includes(L.materieJoc(l.subject)));
  const out = [];
  const vazute = new Set();
  for (let k = 0; out.length < n && k < n * 40 && lectii.length; k++) {
    const l = lectii[k % lectii.length];
    const ex = L.exercitiu(l, Math.random, t.level === 'recapitulare');
    if (!ex || !Array.isArray(ex.choices) || ex.choices.length < 2) continue;
    const cheie = (ex.visual || '') + ex.prompt;
    if (vazute.has(cheie)) continue;
    vazute.add(cheie);
    const { potrivire, ...simplu } = ex;
    out.push(simplu);
  }
  return out;
}

const corect = (q) => q.choices[q.correctIndex];
const gresite = (q) => q.choices.filter((_, i) => i !== q.correctIndex);
function amesteca(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** O întrebare scrisă sau schimbată de învățător. */
function formIntrebare(q, implicit, gata) {
  const f = h('form', { class: 'form' },
    fieldEl({ name: 'prompt', label: 'Întrebarea', value: q?.prompt || '', required: true, placeholder: 'ex. Cât face 7 + 8?' }),
    fieldEl({ name: 'corect', label: '✔ Răspunsul corect', value: q ? corect(q) : '', required: true }),
    fieldEl({ row: [0, 1, 2].map((i) => ({ name: `gresit${i}`, label: `✖ Variantă greșită ${i + 1}${i ? ' (opțional)' : ''}`, value: q ? gresite(q)[i] || '' : '', required: i === 0 })) }),
    fieldEl({ name: 'explicatie', label: 'Explicație după răspuns (opțional)', value: q?.explicatie || '' }),
  );
  const err = h('div', { class: 'form-error' });
  const m = modal({
    title: q ? '✏️ Schimbă întrebarea' : '➕ Întrebare nouă',
    body: h('div', {}, f, err),
    actions: [
      h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'),
      h('button', { class: 'btn btn-primary', onclick: () => {
        const v = Object.fromEntries(new FormData(f));
        const gr = [v.gresit0, v.gresit1, v.gresit2].map((x) => (x || '').trim()).filter(Boolean);
        const c = (v.corect || '').trim();
        if (!v.prompt.trim() || !c || !gr.length) return (err.textContent = 'Scrieți întrebarea, răspunsul corect și cel puțin o variantă greșită.');
        if (new Set([c, ...gr]).size !== gr.length + 1) return (err.textContent = 'Variantele trebuie să fie diferite între ele.');
        const choices = amesteca([c, ...gr]);
        const nou = { ...(q || implicit), prompt: v.prompt.trim(), choices, correctIndex: choices.indexOf(c) };
        if (v.explicatie.trim()) nou.explicatie = v.explicatie.trim();
        else delete nou.explicatie;
        if (q && q.prompt !== nou.prompt) delete nou.visual;
        m.close();
        gata(nou);
      } }, 'Păstrează'),
    ],
  });
}

/** Lista întrebărilor temei, cu schimbare / ștergere / adăugare. Salvează pe server la „Salvează”. */
export async function editorIntrebari(t, questions, { onSave, titlu } = {}) {
  let L = null;
  try {
    L = await catalogLectii();
  } catch {}
  let lista = (questions || []).map((q) => ({ ...q }));
  const implicit = { subject: lista[0]?.subject || 'matematica', topic: lista[0]?.topic || t.title };
  const corp = h('div', { class: 'stack' });
  const err = h('div', { class: 'form-error' });
  const deseneaza = () => corp.replaceChildren(
    h('p', { class: 'muted' }, `${lista.length} ${lista.length === 1 ? 'întrebare' : 'întrebări'}. Toți elevii primesc aceleași întrebări (variantele apar amestecate).`),
    ...lista.map((q, i) => h('div', { class: 'tema-q' },
      h('div', { class: 'tema-q-nr' }, String(i + 1)),
      h('div', { class: 'tema-q-text' },
        h('div', {}, q.visual ? `${q.visual} ` : '', h('b', {}, q.prompt)),
        h('div', { class: 'small' }, h('span', { class: 'tema-q-ok' }, `✔ ${corect(q)}`), ...gresite(q).map((g) => h('span', { class: 'tema-q-gresit' }, `✖ ${g}`)))),
      h('div', { class: 'tema-q-btn' },
        h('button', { class: 'btn btn-sm', title: 'Schimbă', onclick: () => formIntrebare(q, implicit, (nou) => ((lista[i] = nou), deseneaza())) }, '✏️'),
        L ? h('button', { class: 'btn btn-sm', title: 'Altă întrebare din lecție', onclick: () => { const alt = genereazaIntrebari(L, t, 12).find((x) => !lista.some((y) => y.prompt === x.prompt)); if (alt) (lista[i] = alt), deseneaza(); } }, '🔄') : null,
        h('button', { class: 'btn btn-sm', title: 'Șterge', disabled: lista.length <= 1, onclick: () => (lista.splice(i, 1), deseneaza()) }, '🗑️')),
    )),
    h('div', { class: 'actions' },
      h('button', { class: 'btn', disabled: lista.length >= 30, onclick: () => formIntrebare(null, implicit, (nou) => (lista.push(nou), deseneaza())) }, '➕ Scrie o întrebare'),
      L ? h('button', { class: 'btn', disabled: lista.length >= 30, onclick: () => { const alt = genereazaIntrebari(L, t, 12).find((x) => !lista.some((y) => y.prompt === x.prompt)); if (alt) (lista.push(alt), deseneaza()); } }, '🎲 Adaugă una din lecție') : null),
  );
  deseneaza();
  const m = modal({
    title: titlu || `📝 Întrebările temei „${t.title}”`,
    wide: true,
    body: h('div', {}, corp, err),
    actions: [
      h('button', { class: 'btn', onclick: () => m.close() }, 'Închide fără să salvezi'),
      h('button', { class: 'btn btn-primary', onclick: async () => {
        try {
          const r = await api.put(`/homework/${t.id}/intrebari`, { questions: lista });
          toast('Întrebările temei au fost salvate.');
          m.close();
          onSave?.(r.questions);
        } catch (ex) {
          err.textContent = ex.message;
        }
      } }, '💾 Salvează'),
    ],
  });
}

/** „8/10 prima dată, apoi 2/2 la greșeli” */
export function lantIncercari(lista) {
  return lista.map((a, i) => {
    const r = `${a.correct}/${a.total}`;
    if (i === 0) return `${r} prima dată`;
    return a.kind === 'reparare' ? `apoi ${r} la greșeli` : `apoi ${r} (a refăcut-o)`;
  }).join(', ');
}

/** Toate încercările unui elev, cu întrebările, ce a ales și răspunsul corect. */
function detaliiElev(s, incercari) {
  modal({
    title: `${s.first_name} ${s.last_name}: încercările la temă`,
    wide: true,
    body: incercari.length
      ? h('div', { class: 'stack' }, incercari.map((a, i) => h('div', { class: 'tema-incercare' },
          h('h3', {}, a.kind === 'reparare' ? '🔁 Repară greșelile' : i === 0 ? '📝 Prima dată' : '📝 A refăcut tema', ` · ${a.correct} din ${a.total} corecte`, h('span', { class: 'muted small' }, ` · ${fmtDate(a.created_at)}`)),
          a.details.length
            ? table(
                [
                  { label: '', render: (q) => (q.ok ? '✅' : '❌') },
                  { label: 'Întrebarea', render: (q) => q.p },
                  { label: 'A ales', render: (q) => (q.ales == null ? h('span', { class: 'muted' }, '—') : q.ok ? q.ales : h('span', { class: 'tema-q-gresit' }, q.ales)) },
                  { label: 'Corect', render: (q) => h('b', {}, q.a) },
                ],
                a.details,
              )
            : h('p', { class: 'muted small' }, 'Fără detalii pentru această încercare.'))))
      : h('p', { class: 'muted' }, 'Elevul a trimis tema înainte să păstrăm detaliile încercărilor. De acum încolo, fiecare încercare apare aici.'),
  });
}

/** Un buton care cere ceva serverului: eroarea (de ex. tema altui profesor) apare ca mesaj, nu se pierde. */
async function incearca(fn) {
  try {
    await fn();
  } catch (ex) {
    toast(ex.message, 'error');
  }
}

/** Cine a făcut tema și ce au greșit. */
export async function rezultateTema(id, onChange) {
  const d = await api.get(`/homework/${id}`);
  const t = d.homework;
  const elevi = t.only_students.length ? d.students.filter((s) => t.only_students.includes(s.id)) : d.students;
  const facut = elevi.filter((s) => s.result);
  const incercari = (id) => (d.incercari || []).filter((a) => a.student_id === id);
  const status = (s) => {
    if (!s.result) return h('span', { class: 'badge' }, 'nu a făcut-o încă');
    const inc = incercari(s.id);
    return h('div', {},
      h('span', { class: `badge ${s.result.best_correct / s.result.total >= 0.7 ? 'good' : 'warn'}` }, `✅ ${s.result.best_correct} / ${s.result.total}`),
      inc.length >= 2 ? h('div', { class: 'small tema-lant' }, '🔔 ', lantIncercari(inc)) : null);
  };
  const intrebariTema = d.questions || null;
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
        { onRow: (s) => s.result && detaliiElev(s, incercari(s.id)) },
      ),
      h('p', { class: 'muted small' }, 'Apăsați pe un elev ca să vedeți fiecare încercare: întrebările, ce a ales și răspunsul corect.'),
      t.kind === 'tema'
        ? h('div', {},
            h('h3', {}, `Întrebările temei${intrebariTema ? ` (${intrebariTema.length})` : ''}`),
            intrebariTema
              ? h('ol', { class: 'tema-q-lista' }, intrebariTema.map((q) => h('li', {}, q.visual ? `${q.visual} ` : '', q.prompt, ' → ', h('b', {}, q.choices[q.correctIndex]))))
              : h('p', { class: 'muted' }, 'Tema aceasta alege întrebările la deschidere. Apăsați „Întrebările temei” ca să le fixați și să le vedeți.'),
          )
        : null,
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
      h('button', { class: 'btn btn-danger', onclick: () => incearca(async () => { if (await confirmModal({ title: 'Ștergeți tema?', message: 'Linkul nu va mai merge. Răspunsurile elevilor rămân în raportul clasei.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); onChange?.(); } }) }, 'Șterge'),
      h('button', { class: 'btn', onclick: () => incearca(async () => { await api.put(`/homework/${t.id}`, { active: !t.active }); m.close(); onChange?.(); }) }, t.active ? '🔒 Închide tema' : '🔓 Redeschide'),
      t.kind === 'tema'
        ? h('button', { class: 'btn', onclick: async () => {
            let q = intrebariTema;
            if (!q) {
              let L = null;
              try {
                L = await catalogLectii();
              } catch {}
              q = genereazaIntrebari(L, t);
            }
            editorIntrebari(t, q, { onSave: () => (m.close(), rezultateTema(id, onChange)) });
          } }, '✏️ Întrebările temei')
        : null,
      h('button', { class: 'btn btn-primary', onclick: () => arataLink(t) }, '🔗 Linkul temei'),
    ],
  });
}

/** Cardul „Teme pentru acasă” de pe pagina clasei. */
export function temeCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const incarca = async () => {
    try {
      const { homework, students, noutati = [] } = await api.get(`/classes/${c.id}/homework`);
      body.replaceChildren(
        noutati.length
          ? h('div', { class: 'tema-noutati' }, h('b', {}, '🔔 Au revenit la temă'), noutati.map((n) => h('button', { class: 'tema-noutate', onclick: () => rezultateTema(n.homework_id, incarca) }, h('b', {}, n.name), ` · „${n.title}”: ${lantIncercari(n.incercari)}`)))
          : '',
        homework.length
          ? table(
              [
                { label: 'Tema', render: (t) => h('div', {}, h('b', {}, t.title), h('div', { class: 'muted small' }, `${cate(t.count, 'întrebare', 'întrebări')} · cod ${t.code}`, t.only_students.length ? ` · 👥 pentru ${cate(t.only_students.length, 'elev', 'elevi')}` : '')) },
                { label: 'Termen', render: (t) => (t.closed ? h('span', { class: 'badge' }, 'închisă') : t.due_on ? fmtDate(t.due_on) : '—') },
                { label: 'Au făcut-o', class: 'num', render: (t) => `${t.done} / ${t.only_students.length || students}` },
                { label: 'Media', class: 'num', render: (t) => (t.procent == null ? '—' : `${t.procent}%`) },
              ],
              homework,
              { onRow: (t) => rezultateTema(t.id, incarca) },
            )
          : h('div', { class: 'empty' }, 'Nicio temă încă. Alegeți lecția predată și primiți un link pe care îl trimiteți părinților.'),
      );
    } catch (ex) {
      body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  incarca();
  return card('📝 Teme pentru acasă', body, [h('button', { class: 'btn btn-sm btn-primary', disabled: !licenseOk, onclick: () => temaNoua(c, { onDone: incarca }) }, '+ Temă nouă')]);
}

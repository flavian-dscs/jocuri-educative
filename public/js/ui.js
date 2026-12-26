// Funcții mici pentru construirea interfeței, fără framework.

/** Creează un element: h('div', {class: 'x', onclick: fn}, copil1, copil2…) */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') for (const [sk, sv] of Object.entries(v)) sk.startsWith('--') ? el.style.setProperty(sk, sv) : (el.style[sk] = sv);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export const svgEl = (markup) => {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.firstChild;
};

// ---------- Formatare ----------
const dtf = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short', year: 'numeric' });
const dtfTime = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const nf = new Intl.NumberFormat('ro-RO');

/** Datele din SQLite sunt în UTC, fără „Z”. */
function parseDate(s) {
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(s + 'T00:00:00');
  return new Date(s.includes('T') || s.endsWith('Z') ? s : s.replace(' ', 'T') + 'Z');
}
export const fmtDate = (s) => (s ? dtf.format(parseDate(s)) : '—');
export const fmtDateTime = (s) => (s ? dtfTime.format(parseDate(s)) : '—');
export const fmtNum = (n) => nf.format(n ?? 0);
/** „1 elev”, „5 elevi”, „25 de elevi” (de la 20 în sus, „de”, ca în română). */
export const cate = (n, unu, multe) => (Number(n) === 1 ? `1 ${unu}` : `${n}${Number(n) % 100 >= 20 || (Number(n) && Number(n) % 100 === 0) ? ' de' : ''} ${multe}`);

const BAIETI_IN_A = new Set(['luca', 'toma', 'mihnea', 'mircea', 'horea', 'costea', 'sava', 'nicola']);

/** „Al cui”: Simona (F) → „Simonei”, Bianca → „Biancăi”, Andreea → „Andreei”, Andrei → „lui Andrei”.
 *  Dacă nu știm genul, ghicim după terminație (cu excepții ca Luca, Mihnea). */
export function alCui(nume, gen) {
  nume = String(nume || '').trim();
  if (!nume) return '';
  const parti = nume.split(/(\s+|-)/);
  const ult = parti[parti.length - 1];
  const mic = ult.toLowerCase();
  const fata = gen ? gen === 'F' : /a$/.test(mic) && !BAIETI_IN_A.has(mic);
  if (!fata || !/a$/i.test(ult)) return `lui ${nume}`;
  let nou;
  if (/[cg]a$/i.test(ult)) nou = ult.slice(0, -1) + 'ăi';
  else if (/ea$/i.test(ult)) nou = ult.slice(0, -1) + 'i';
  else nou = ult.slice(0, -1) + 'ei';
  parti[parti.length - 1] = nou;
  return parti.join('');
}

export function timeAgo(s) {
  if (!s) return 'niciodată';
  const sec = (Date.now() - parseDate(s).getTime()) / 1000;
  if (sec < 60) return 'acum câteva secunde';
  if (sec < 3600) return `acum ${Math.floor(sec / 60)} min`;
  if (sec < 86400) return `acum ${Math.floor(sec / 3600)} h`;
  const d = Math.floor(sec / 86400);
  return d === 1 ? 'ieri' : d < 30 ? `acum ${d} zile` : fmtDate(s);
}

export const ROLE_LABEL = { superadmin: 'Administrator platformă', director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
/** Conturile fără acces la clase, elevi, jocuri și lecții (biroul școlii, pontaj, documente). */
export const ROLURI_PERSONAL = ['secretariat', 'contabilitate', 'proiect'];

export const LICENSE_LABEL = {
  activa: ['Activă', 'good'],
  expira_curand: ['Expiră curând', 'warn'],
  expirata: ['Expirată', 'bad'],
  suspendata: ['Suspendată', 'bad'],
  anulata: ['Anulată', ''],
  viitoare: ['Programată', 'info'],
  fara: ['Fără licență', ''],
};

export function licenseBadge(status, daysLeft) {
  const [label, cls] = LICENSE_LABEL[status] || [status, ''];
  const extra = status === 'expira_curand' && daysLeft != null ? ` · ${daysLeft} zile` : '';
  return h('span', { class: `badge ${cls}` }, label + extra);
}

export const PLAN_LABEL = { demo: 'Demo', standard: 'Standard', premium: 'Premium' };

// ---------- Notificări ----------
let toastBox;
export function toast(message, type = 'ok') {
  toastBox ??= h('div', { class: 'toasts' });
  // în modul ecran întreg se vede doar elementul pus pe tot ecranul: mesajele trebuie să fie în el
  const unde = document.fullscreenElement || document.body;
  if (toastBox.parentNode !== unde) unde.append(toastBox);
  const t = h('div', { class: `toast ${type === 'error' ? 'error' : ''}` }, message);
  toastBox.append(t);
  setTimeout(() => t.remove(), type === 'error' ? 6000 : 3500);
}

// ---------- Ferestre modale ----------
export function modal({ title, body, actions = [], wide = false, onClose, inainteDeInchidere }) {
  const close = () => {
    back.remove();
    document.removeEventListener('keydown', onKey);
    onClose?.();
  };
  // ✕, Escape și clicul în afară: întâi întreabă (de exemplu „Închideți fără să salvați?”); m.close() din cod închide direct
  let intreaba = false;
  const cereInchiderea = async () => {
    if (intreaba) return;
    if (inainteDeInchidere) {
      intreaba = true;
      const da = await inainteDeInchidere().catch(() => false);
      intreaba = false;
      if (!da) return;
    }
    close();
  };
  // Escape închide doar fereastra de deasupra (nu și pe cea de sub o confirmare)
  const onKey = (e) => e.key === 'Escape' && [...document.querySelectorAll('.modal-back')].pop() === back && cereInchiderea();
  const foot = actions.length ? h('div', { class: 'modal-foot' }, actions) : null;
  const back = h(
    'div',
    { class: 'modal-back', onmousedown: (e) => e.target === back && cereInchiderea() },
    h(
      'div',
      { class: `modal ${wide ? 'wide' : ''}`, role: 'dialog', 'aria-modal': 'true' },
      h('div', { class: 'modal-head' }, h('h2', {}, title), h('button', { class: 'btn btn-ghost btn-sm', onclick: cereInchiderea, 'aria-label': 'Închide' }, '✕')),
      h('div', { class: 'modal-body' }, body),
      foot,
    ),
  );
  document.addEventListener('keydown', onKey);
  (document.fullscreenElement || document.body).append(back);
  back.querySelector('input, select, textarea')?.focus();
  return { close, el: back };
}

/**
 * Formular într-o fereastră modală. fields: [{name, label, type, options, value, required, placeholder}]
 * onSubmit(values) poate returna o promisiune; erorile sunt afișate în formular.
 */
export function formModal({ title, fields, submitLabel = 'Salvează', onSubmit, intro, wide }) {
  const err = h('div', { class: 'form-error' });
  const form = h('form', { class: 'form' }, intro, ...fields.map(fieldEl), err);
  const submit = h('button', { class: 'btn btn-primary', type: 'submit' }, submitLabel);
  const m = modal({
    title,
    wide,
    body: form,
    actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), submit],
  });
  submit.addEventListener('click', (e) => {
    e.preventDefault();
    form.requestSubmit();
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    submit.disabled = true;
    try {
      await onSubmit(formValues(form), m);
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
  return m;
}

/** Câmp de parolă cu un ochi 👁: apeși și vezi ce ai scris, apeși iar și se ascunde. */
export function cuOchi(input) {
  const ochi = h('button', {
    type: 'button',
    class: 'ochi-parola',
    title: 'Arată parola',
    'aria-label': 'Arată parola',
    'aria-pressed': 'false',
    style: { position: 'absolute', right: '2px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: '0', padding: '0', width: '40px', height: '40px', cursor: 'pointer', fontSize: '1.15rem', lineHeight: '1', opacity: '.75' },
  }, '👁');
  ochi.onclick = () => {
    const arata = input.type === 'password';
    input.type = arata ? 'text' : 'password';
    ochi.textContent = arata ? '🙈' : '👁';
    const t = arata ? 'Ascunde parola' : 'Arată parola';
    ochi.title = t;
    ochi.setAttribute('aria-label', t);
    ochi.setAttribute('aria-pressed', String(arata));
    input.focus();
    // când se trimite formularul, parola se ascunde din nou
    if (arata) input.form?.addEventListener('submit', () => input.type === 'text' && ochi.click(), { once: true });
  };
  input.style.paddingRight = '2.6em';
  input.style.width = '100%';
  input.style.boxSizing = 'border-box';
  return h('span', { class: 'parola-cu-ochi', style: { position: 'relative', display: 'block' } }, input, ochi);
}

export function fieldEl(f) {
  if (f instanceof Node) return f;
  if (f.row) return h('div', { class: 'field-row' }, f.row.map(fieldEl));
  if (f.legend) return h('fieldset', {}, h('legend', {}, f.legend), f.fields.map(fieldEl));
  let input;
  if (f.type === 'select') {
    input = h(
      'select',
      { name: f.name, required: f.required },
      f.options.map(([v, label]) => h('option', { value: v, selected: String(v) === String(f.value ?? '') }, label)),
    );
  } else if (f.type === 'textarea') {
    input = h('textarea', { name: f.name, rows: f.rows || 4, placeholder: f.placeholder || '', required: f.required });
    input.value = f.value ?? '';
  } else if (f.type === 'checkbox') {
    return h('label', { class: 'actions' }, h('input', { type: 'checkbox', name: f.name, checked: !!f.value }), f.label);
  } else {
    input = h('input', {
      name: f.name,
      type: f.type || 'text',
      value: f.value ?? '',
      placeholder: f.placeholder || '',
      required: f.required,
      min: f.min,
      max: f.max,
      step: f.step,
      maxLength: f.maxLength, // câmpul nu lasă să se scrie mai mult decât primește serverul
      autocomplete: f.autocomplete || 'off',
      disabled: f.disabled,
      list: f.list,
    });
  }
  return h('label', { class: 'field' }, h('span', {}, f.label), f.type === 'password' ? cuOchi(input) : input, f.hint ? h('small', { class: 'muted' }, f.hint) : null);
}

export function formValues(form) {
  const values = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    values[el.name] = el.type === 'checkbox' ? el.checked : el.value;
  }
  return values;
}

export function confirmModal({ title, message, confirmLabel = 'Confirmă', danger = false }) {
  return new Promise((resolve) => {
    let done = false;
    const m = modal({
      title,
      body: h('p', {}, message),
      onClose: () => !done && resolve(false),
      actions: [
        h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'),
        h('button', { class: `btn ${danger ? 'btn-danger' : 'btn-primary'}`, onclick: () => { done = true; m.close(); resolve(true); } }, confirmLabel),
      ],
    });
  });
}

/** Arată o parolă temporară, ca administratorul s-o poată transmite. */
export function showSecret({ title, who, email, password, emailTrimis = false }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Email: ${email}\nParolă temporară: ${password}\nAdresa: ${location.origin}`);
      toast('Datele de autentificare au fost copiate.');
    } catch {
      toast('Nu am putut copia automat. Selectează textul și copiază-l.', 'error');
    }
  };
  const m = modal({
    title,
    body: h(
      'div',
      { class: 'stack' },
      emailTrimis
        ? h('p', { class: 'nota-ok' }, `✉️ I-am trimis lui ${who} un email de bun venit, cu un link pentru alegerea parolei (valabil 7 zile). Dacă nu-l primește, transmite-i datele de mai jos.`)
        : h('p', {}, `Transmite-i lui ${who} datele de mai jos. La prima autentificare va fi rugat(ă) să-și aleagă o parolă nouă.`),
      h(
        'div',
        { class: 'secret' },
        h('div', {}, 'Adresa: ', h('b', {}, location.origin)),
        h('div', {}, 'Email: ', h('b', {}, email)),
        h('div', {}, 'Parolă temporară: ', h('span', { class: 'mono' }, password)),
      ),
      h('p', { class: 'muted small' }, 'Parola nu va mai fi afișată după ce închizi fereastra. Dacă se pierde, o poți reseta.'),
    ),
    actions: [h('button', { class: 'btn', onclick: copy }, '📋 Copiază'), h('button', { class: 'btn btn-primary', onclick: () => m.close() }, 'Am notat')],
  });
}

// ---------- Tabele ----------
/**
 * columns: [{label, render: (row) => nod|text, class}], rows, onRow(row) opțional.
 */
export function table(columns, rows, { onRow, empty = 'Nu există înregistrări.' } = {}) {
  if (!rows.length) return h('div', { class: 'empty' }, empty);
  return h(
    'div',
    { class: 'table-wrap' },
    h(
      'table',
      {},
      h('thead', {}, h('tr', {}, columns.map((c) => h('th', { class: c.class || '' }, c.label)))),
      h(
        'tbody',
        {},
        rows.map((r) =>
          h(
            'tr',
            onRow
              ? {
                class: 'clickable', tabindex: '0', role: 'button',
                onclick: (e) => !e.target.closest('button, a, select, input') && onRow(r),
                // de la tastatură: Enter sau Space deschid rândul
                onkeydown: (e) => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && (e.preventDefault(), onRow(r)),
              }
              : { class: '' },
            columns.map((c) => h('td', { class: c.class || '' }, c.render(r))),
          ),
        ),
      ),
    ),
  );
}

export function tile(label, value, note) {
  return h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, label), h('div', { class: 'tile-value' }, value), note ? h('div', { class: 'tile-note' }, note) : null);
}

export function card(title, content, actions) {
  return h('section', { class: 'card' }, title || actions ? h('div', { class: 'card-head' }, h('h2', {}, title), actions ? h('div', { class: 'actions' }, actions) : null) : null, content);
}

export function pageHead(title, { sub, crumbs, actions } = {}) {
  return h(
    'div',
    { class: 'page-head' },
    h(
      'div',
      {},
      crumbs ? h('div', { class: 'breadcrumbs' }, crumbs.map((c, i) => [i ? ' / ' : '', c.href ? h('a', { href: c.href, 'data-link': '' }, c.label) : c.label])) : null,
      h('h1', {}, title),
      sub ? h('div', { class: 'sub' }, sub) : null,
    ),
    actions ? h('div', { class: 'actions' }, actions) : null,
  );
}

export function searchBox(placeholder, onInput) {
  let t;
  return h('input', {
    class: 'search',
    type: 'search',
    placeholder,
    oninput: (e) => {
      clearTimeout(t);
      t = setTimeout(() => onInput(e.target.value), 250);
    },
  });
}

export const link = (href, ...children) => h('a', { href, 'data-link': '' }, ...children);

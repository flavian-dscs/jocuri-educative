// Fișele de lucru: exerciții din lecție, cu variante de încercuit sau cu răspuns scris, tipărite sau completate online.
// Opțional: variantele A/B, numele elevilor, foaia de răspunsuri, „Spune cu cuvintele tale”, trecerea rezultatelor.
import { api } from '../api.js';
import { h, card, table, modal, toast, confirmModal, fmtDateTime, fieldEl } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';
import { studentCell } from './school.js';
import { pickerLectii } from './teme.js';

const FB = { bine: '😀', aproape: '🙂', greu: '😕' };
const OPTIUNI = 'je:fisa-optiuni';
const bifa = (checked, titlu, nota) => {
  const inp = h('input', { type: 'checkbox', checked });
  return { inp, el: h('label', { class: 'lectie-opt' }, inp, h('span', {}, h('b', {}, titlu), nota ? h('div', { class: 'muted small' }, nota) : null)) };
};

/**
 * Fișă nouă. lessons: lecțiile propuse; pentruElevi: [{id, name}] = fișe cu numele doar acestor elevi.
 */
export async function fisaNoua(cls, { lessons, pentruElevi = [], onDone } = {}) {
  let L = null;
  try {
    L = await catalogLectii();
  } catch {}
  let propuse = lessons;
  if (!propuse) {
    try {
      propuse = JSON.parse(localStorage.getItem(`jocuri:alegeri:${cls.id}`) || 'null')?.lectii || [];
    } catch {
      propuse = [];
    }
  }
  const P = pickerLectii(cls, L, propuse.filter((id) => L?.gaseste(id)));
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem(OPTIUNI) || '{}') || {};
  } catch {}
  const nume = bifa(s.nume !== false, 'Cu numele elevilor tipărite', 'câte o fișă pentru fiecare elev. Dacă debifați: o fișă cu loc pentru nume, pe care o tipăriți de câte ori vreți.');
  const raspunsuri = bifa(s.raspunsuri !== false, 'Foaia de răspunsuri (pentru dumneavoastră)', 'se tipărește la final, pe o pagină separată.');
  const reflectie = bifa(!!s.reflectie, 'Secțiunea „Spune cu cuvintele tale”', '„Azi am învățat că…”, o căsuță pentru desen și „Cum ți s-a părut?” 😀 🙂 😕');
  const rezultate = bifa(!!s.rezultate, 'Vreau să trec rezultatele în platformă', 'după corectare bifați ✓ / ✗ pentru fiecare elev; rezultatele intră în raport, iar greșelile revin în jocuri.');
  const online = bifa(s.online !== false, 'Elevii o pot completa și online', 'fiecare elev își deschide fișa lui (varianta A sau B) pe tabletă sau telefon, cu codul fișei; se corectează singură și rezultatele intră în platformă. O puteți și tipări.');
  const err = h('div', { class: 'form-error' });
  const form = h(
    'form',
    { class: 'form' },
    h('div', { class: 'stack' }, h('b', {}, 'Din ce lecție?'), P.el),
    pentruElevi.length ? h('div', { class: 'badge warn', style: { justifySelf: 'start' } }, `👥 Doar pentru ${pentruElevi.length} ${pentruElevi.length === 1 ? 'elev' : 'elevi'}: ${pentruElevi.map((x) => x.name).join(', ')}`) : null,
    fieldEl({
      row: [
        { name: 'count', label: 'Câte exerciții', type: 'select', value: String(s.count || 10), options: [['6', '6'], ['10', '10'], ['15', '15'], ['20', '20']] },
        { name: 'tip', label: 'Exercițiile', type: 'select', value: s.tip || 'variante', options: [['variante', 'cu variante (încercuiește)'], ['scris', 'cu răspuns scris'], ['amestecat', 'amestecate']] },
      ],
    }),
    fieldEl({
      row: [
        { name: 'variante', label: 'Variante', type: 'select', value: String(s.variante || 1), options: [['1', 'aceeași fișă pentru toți'], ['2', 'două variante, A și B (să nu copieze)']] },
        { name: 'level', label: 'Nivel', type: 'select', value: s.level || 'normal', options: [['normal', 'Normal'], ['recapitulare', 'Recapitulare (mai ușor)']] },
      ],
    }),
    h('div', { class: 'stack', style: { gap: '6px' } }, online.el, nume.el, raspunsuri.el, reflectie.el, rezultate.el),
    err,
  );
  if (pentruElevi.length) (nume.inp.checked = true), (nume.inp.disabled = true);
  const submit = h('button', { class: 'btn btn-primary', type: 'submit' }, '📄 Fă fișa');
  const m = modal({ title: '📄 Fișă de lucru', wide: true, body: form, actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), submit] });
  submit.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const v = Object.fromEntries(new FormData(form));
    const options = { variante: Number(v.variante), tip: v.tip, online: online.inp.checked, nume: nume.inp.checked, raspunsuri: raspunsuri.inp.checked, reflectie: reflectie.inp.checked, rezultate: rezultate.inp.checked || online.inp.checked };
    localStorage.setItem(OPTIUNI, JSON.stringify({ ...options, count: Number(v.count), level: v.level }));
    const titluri = P.titluri();
    const title = (titluri.length ? titluri.join(', ') : [...P.materii].map(numeMaterie).join(', ')).slice(0, 80) || 'Fișă de lucru';
    submit.disabled = true;
    try {
      const r = await api.post(`/classes/${cls.id}/homework`, { kind: 'fisa', title, count: Number(v.count), level: v.level, lessons: [...P.alese], subjects: P.alese.size ? [] : [...P.materii], options, only_students: pentruElevi.map((x) => x.id) });
      m.close();
      onDone?.();
      fisaDetalii(cls, r.homework.id, onDone);
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
}

/** Previzualizarea fișei, cu tipărirea, alte exerciții și trecerea rezultatelor. */
export async function fisaDetalii(cls, id, onChange) {
  let d = await api.get(`/homework/${id}`);
  const t = d.homework;
  const o = t.options;
  const src = () => `/tema/${t.code}?mod=fisa&v=${Date.now()}`;
  const frame = h('iframe', { class: 'fisa-preview', src: src(), title: 'Previzualizarea fișei' });
  const info = h('div', { class: 'muted small' });
  const actiuni = h('div', { class: 'actions', style: { flexWrap: 'wrap' } });
  const descriere = [
    `${t.count} exerciții ${o.tip === 'scris' ? 'cu răspuns scris' : o.tip === 'amestecat' ? 'amestecate (cu variante și scrise)' : 'cu variante'}`,
    o.variante === 2 ? 'variantele A și B' : 'o singură variantă',
    o.nume ? 'cu numele elevilor' : 'fără nume',
    o.raspunsuri ? 'cu foaia de răspunsuri' : null,
    o.reflectie ? 'cu „Spune cu cuvintele tale”' : null,
    o.online ? 'se poate completa și online' : 'doar pe hârtie',
  ].filter(Boolean).join(' · ');
  const link = `${location.origin}/tema/${t.code}`;
  const online = o.online
    ? h('div', { class: 'card', style: { display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap', padding: '10px 14px' } },
        h('img', { src: `/api/qr.svg?text=${encodeURIComponent(link)}`, alt: 'Codul QR al fișei', width: 96, height: 96 }),
        h('div', { class: 'stack', style: { gap: '4px' } },
          h('b', {}, '💻 Fișa online'),
          h('div', {}, 'Elevii intră pe ', h('a', { href: link, target: '_blank', rel: 'noopener' }, link), ' sau scanează codul.'),
          h('div', {}, 'Codul fișei: ', h('b', { style: { fontSize: '1.3em', letterSpacing: '.1em' } }, t.code)),
          h('div', { class: 'muted small' }, 'Fiecare elev își alege numele și primește varianta lui. Se corectează singură; dumneavoastră puteți schimba oricând ✓ / ✗ la „Rezultatele”.')))
    : null;
  const m = modal({
    title: `📄 ${t.title}`,
    wide: true,
    body: h('div', { class: 'stack' }, h('div', { class: 'muted small' }, descriere), online, info, frame, actiuni),
    onClose: () => {
      window.removeEventListener('message', laMesaj);
      onChange?.();
    },
  });
  const laMesaj = async (ev) => {
    if (ev.origin !== location.origin || ev.data?.tip !== 'fisa-gata') return;
    d = await api.get(`/homework/${id}`);
    deseneaza();
  };
  window.addEventListener('message', laMesaj);
  function deseneaza() {
    const trecute = d.students.filter((s) => s.result).length;
    const peNet = d.students.filter((s) => s.result?.choices?.online).length;
    info.replaceChildren(o.rezultate ? `Rezultate: ${trecute} din ${t.only_students.length || d.students.length} elevi${peNet ? ` (${peNet} completate online)` : ''}.` : '');
    actiuni.replaceChildren(
      ...[
        h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește'),
        h('a', { class: 'btn', href: `/tema/${t.code}?mod=fisa`, target: '_blank', rel: 'noopener' }, '↗ Deschide separat'),
        !trecute
          ? h('button', { class: 'btn', onclick: async () => { try { await api.post(`/homework/${t.id}/regenereaza`, {}); frame.src = src(); } catch (ex) { toast(ex.message, 'error'); } } }, '🔄 Alte exerciții')
          : null,
        o.rezultate ? h('button', { class: 'btn btn-accent', disabled: !d.questions, onclick: () => rezultateFisa(d, async () => ((d = await api.get(`/homework/${id}`)), deseneaza())) }, o.online ? '✍️ Rezultatele' : '✍️ Trec rezultatele') : null,
        h('button', { class: 'btn btn-danger', onclick: async () => { if (await confirmModal({ title: 'Ștergeți fișa?', message: 'Rezultatele trecute rămân în raportul clasei.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); } } }, 'Șterge'),
      ].filter(Boolean),
    );
  }
  deseneaza();
}

const raspunsOnline = (q, r) => (r == null ? '—' : q?.scris ? String(r) : q?.choices?.[r] ?? '—');

/** După corectare: varianta fiecărui elev și ✓ / ✗ la fiecare exercițiu. */
function rezultateFisa(d, dupa) {
  const t = d.homework;
  const variante = Object.keys(d.questions);
  const elevi = t.only_students.length ? d.students.filter((s) => t.only_students.includes(s.id)) : d.students;
  // cu numele tipărite, serverul știe varianta fiecărui elev (cea de pe fișa lui)
  const stare = new Map(
    elevi.map((s) => {
      const r = s.result?.choices;
      const v = r?.varianta || (t.options.nume ? s.varianta : 'A') || 'A';
      return [s.id, { varianta: v, corecte: d.questions[v].map((_, i) => r?.corecte?.[i] ?? null), feedback: s.result?.feedback || null, online: r?.online ? r : null }];
    }),
  );
  const modificati = new Set();
  const tabel = h('div', { class: 'table-wrap' });
  const schimba = (id, fn) => (fn(stare.get(id)), modificati.add(id), deseneaza());
  function deseneaza() {
    const n = t.count;
    tabel.replaceChildren(
      h(
        'table',
        { class: 'table hartie fisa-rez' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Elev'), variante.length > 1 ? h('th', {}, 'Varianta') : null, Array.from({ length: n }, (_, i) => h('th', { class: 'num' }, i + 1)), h('th', {}, 'Total'), t.options.reflectie ? h('th', {}, 'Părere') : null)),
        h(
          'tbody',
          {},
          elevi.map((s) => {
            const st = stare.get(s.id);
            const ok = st.corecte.filter((c) => c === true).length;
            const total = st.corecte.filter((c) => c != null).length;
            return h(
              'tr',
              {},
              h('td', {}, studentCell(s, 24), st.online ? h('div', { class: 'muted small', title: st.online.reflectie ? `„${st.online.reflectie}”` : '' }, '💻 online', st.online.reflectie ? ' · ✏️' : '') : null),
              variante.length > 1 ? h('td', {}, h('div', { class: 'lit-grup' }, variante.map((v) => h('button', { type: 'button', class: `btn btn-sm lit-btn ${st.varianta === v ? 'btn-primary' : ''}`, onclick: () => schimba(s.id, (x) => (x.varianta = v)) }, v)))) : null,
              st.corecte.map((c, i) =>
                h('td', { class: 'num' }, h('button', { type: 'button', title: `${st.online && st.online.varianta === st.varianta ? `Răspunsul elevului: ${raspunsOnline(d.questions[st.varianta][i], st.online.raspunsuri?.[i])}\n` : ''}Apăsați: ✓ corect → ✗ greșit → gol`, class: `btn btn-sm lit-btn ${c === true ? 'btn-primary' : c === false ? 'lit-gresit' : ''}`, onclick: () => schimba(s.id, (x) => (x.corecte[i] = x.corecte[i] == null ? true : x.corecte[i] ? false : null)) }, c === true ? '✓' : c === false ? '✗' : '·')),
              ),
              h('td', { class: 'num' }, total ? h('b', {}, `${ok} / ${total}`) : '—'),
              t.options.reflectie ? h('td', {}, h('div', { class: 'lit-grup' }, Object.entries(FB).map(([k, em]) => h('button', { type: 'button', class: `btn btn-sm lit-btn ${st.feedback === k ? 'btn-primary' : ''}`, onclick: () => schimba(s.id, (x) => (x.feedback = x.feedback === k ? null : k)) }, em)))) : null,
            );
          }),
        ),
      ),
    );
  }
  deseneaza();
  const err = h('div', { class: 'form-error' });
  const salveaza = h('button', { class: 'btn btn-primary' }, '💾 Salvează');
  const m = modal({
    title: '✍️ Rezultatele de pe fișe',
    wide: true,
    body: h(
      'div',
      { class: 'stack' },
      h('p', { class: 'muted' }, 'Apăsați pe fiecare exercițiu: o dată ✓ (corect), încă o dată ✗ (greșit), a treia oară se golește. ', t.options.online ? 'Fișele completate online (💻) sunt deja corectate; țineți degetul / mouse-ul pe un exercițiu ca să vedeți ce a răspuns elevul. ' : '', variante.length > 1 ? 'Verificați varianta (A/B) scrisă pe fișa elevului. ' : '', 'Elevii fără nimic bifat nu sunt socotiți.'),
      h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => { for (const s of elevi) { const st = stare.get(s.id); if (st.corecte.every((c) => c == null)) { st.corecte = st.corecte.map(() => true); modificati.add(s.id); } } deseneaza(); } }, '✓ Completează cu „corect” elevii goi'), h('span', { class: 'muted small' }, 'apoi schimbați doar greșelile')),
      tabel,
      err,
    ),
    actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), salveaza],
  });
  salveaza.addEventListener('click', async () => {
    err.textContent = '';
    salveaza.disabled = true;
    try {
      const r = await api.post(`/homework/${t.id}/fisa-rezultate`, { rezultate: [...modificati].map((id) => ({ student_id: id, ...stare.get(id) })) });
      toast(`Am salvat rezultatele pentru ${r.salvate} ${r.salvate === 1 ? 'elev' : 'elevi'}.`);
      m.close();
      dupa?.();
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      salveaza.disabled = false;
    }
  });
}

/** Cardul „Fișe de lucru” de pe pagina clasei. */
export function fisaCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const incarca = async () => {
    try {
      const { fise, elevi } = await api.get(`/classes/${c.id}/fise`);
      body.replaceChildren(
        fise.length
          ? table(
              [
                { label: 'Data', render: (f) => h('span', { class: 'small' }, fmtDateTime(f.created_at)) },
                { label: 'Fișa', render: (f) => h('div', {}, h('b', {}, f.title), h('div', { class: 'muted small' }, `${f.count} exerciții`, f.options.variante === 2 ? ' · A/B' : '', f.only_students.length ? ` · 👥 ${f.only_students.length} elevi` : '')) },
                { label: 'Rezultate', render: (f) => h('div', {}, f.options.rezultate ? (f.trecute ? h('span', { class: 'small' }, `${f.trecute} / ${f.only_students.length || elevi} elevi · ${f.procent}%`) : h('span', { class: 'muted small' }, f.options.online ? 'nicio fișă trimisă' : 'netrecute')) : h('span', { class: 'muted small' }, 'doar pe hârtie'), f.options.online ? h('div', { class: 'muted small' }, `💻 online · cod ${f.code}`) : null) },
              ],
              fise.slice(0, 10),
              { onRow: (f) => fisaDetalii(c, f.id, incarca) },
            )
          : h('div', { class: 'empty' }, 'Nicio fișă încă. Alegeți lecția și primiți o fișă gata de tipărit (și de completat online), cu foaia de răspunsuri.'),
      );
    } catch (ex) {
      body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
  };
  incarca();
  return card('📄 Fișe de lucru', body, [h('button', { class: 'btn btn-sm btn-primary', disabled: !licenseOk, onclick: () => fisaNoua(c, { onDone: incarca }) }, '+ Fișă de lucru')]);
}

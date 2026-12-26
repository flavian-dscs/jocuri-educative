// Biletul de ieșire: 3–5 întrebări la finalul orei, ca învățătorul să vadă pe loc cine a înțeles lecția.
// Elevii răspund pe tabletă (cod / QR) sau pe bilețele tipărite, pe care învățătorul le trece apoi aici.
import { api } from '../api.js';
import { h, card, table, modal, toast, confirmModal, fmtDate, fmtDateTime, fieldEl } from '../ui.js';
import { catalogLectii } from '../lectii.js';
import { numeMaterie } from '../materii-nume.js';
import { studentCell } from './school.js';
import { pickerLectii, temaNoua } from './teme.js';
import { exerseazaLectia } from './raport.js';
import { fisaNoua } from './fisa.js';

const LITERE = 'ABCD';
const FB = { bine: ['😀', 'Am înțeles tot'], aproape: ['🙂', 'Aproape tot'], greu: ['😕', 'Mi-a fost greu'] };
const GRUP = {
  verde: ['💚', 'Au înțeles', 'good'],
  galben: ['💛', 'Aproape', 'warn'],
  rosu: ['🔴', 'Mai au nevoie de ajutor', 'bad'],
};
export const grupPentru = (r) => {
  const p = r.total ? r.correct / r.total : 0;
  return p >= 1 ? 'verde' : p >= 0.6 ? 'galben' : 'rosu';
};
const numeElev = (s) => `${s.first_name} ${s.last_name}`.trim();
const linkBilet = (code) => `${location.origin}/tema/${code}`;

/** Lecțiile alese azi în cardul „Ce exersăm azi?” (de acolo pornește propunerea). */
function lectiiDeAzi(cls) {
  try {
    const v = JSON.parse(localStorage.getItem(`jocuri:alegeri:${cls.id}`) || 'null');
    return Array.isArray(v?.lectii) ? v.lectii : [];
  } catch {
    return [];
  }
}

/** Fereastra „Bilet de ieșire nou”. */
export async function biletNou(cls, onDone) {
  let L = null;
  try {
    L = await catalogLectii();
  } catch {}
  const P = pickerLectii(cls, L, lectiiDeAzi(cls).filter((id) => L?.gaseste(id)));
  const err = h('div', { class: 'form-error' });
  const arata = h('input', { type: 'checkbox', checked: true });
  const parere = h('input', { type: 'checkbox', checked: true });
  const form = h(
    'form',
    { class: 'form' },
    h('p', { class: 'muted' }, 'În ultimele 5 minute din oră, elevii răspund la câteva întrebări din lecția de azi. Dumneavoastră vedeți pe loc cine a înțeles și ce trebuie reluat.'),
    h('div', { class: 'stack' }, h('b', {}, 'Din ce lecție?'), P.el),
    fieldEl({
      row: [
        { name: 'count', label: 'Câte întrebări', type: 'select', value: '3', options: [['3', '3 întrebări (recomandat)'], ['5', '5 întrebări']] },
        { name: 'close_minutes', label: 'Se închide singur după', type: 'select', value: localStorage.getItem('je:bilet-minute') || '30', options: [['10', '10 minute'], ['15', '15 minute'], ['20', '20 minute'], ['30', '30 de minute'], ['45', '45 de minute'], ['60', 'o oră'], ['0', 'nu se închide singur (îl închid eu)']] },
      ],
    }),
    h('label', { class: 'lectie-opt' }, arata, h('span', {}, h('b', {}, 'La final, elevul vede ce a greșit'), h('div', { class: 'muted small' }, 'cu răspunsul corect și explicația. Dacă debifați, elevul vede doar „Mulțumesc!”.'))),
    h('label', { class: 'lectie-opt' }, parere, h('span', {}, h('b', {}, 'Întrebare la final: „Cum ți s-a părut lecția?” 😀 🙂 😕'))),
    err,
  );
  const submit = h('button', { class: 'btn btn-primary', type: 'submit' }, '🎟️ Pornește biletul');
  const m = modal({ title: '🎟️ Bilet de ieșire', wide: true, body: form, actions: [h('button', { class: 'btn', type: 'button', onclick: () => m.close() }, 'Renunță'), submit] });
  submit.addEventListener('click', (e) => (e.preventDefault(), form.requestSubmit()));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const titluri = P.titluri();
    const title = (titluri.length ? titluri.join(', ') : [...P.materii].map(numeMaterie).join(', ')).slice(0, 80);
    submit.disabled = true;
    try {
      const minute = new FormData(form).get('close_minutes');
      localStorage.setItem('je:bilet-minute', minute);
      const r = await api.post(`/classes/${cls.id}/homework`, { close_minutes: Number(minute), kind: 'bilet', title: title || 'Bilet de ieșire', count: Number(new FormData(form).get('count')), lessons: [...P.alese], subjects: P.alese.size ? [] : [...P.materii], show_answers: arata.checked, feedback: parere.checked });
      m.close();
      onDone?.();
      biletLive(cls, r.homework.id, onDone);
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      submit.disabled = false;
    }
  });
}

/** Statistica fiecărei întrebări: câți au ales fiecare variantă. */
function statistica(d) {
  return (d.questions || []).map((q, i) => {
    const n = q.choices.map(() => 0);
    let total = 0;
    for (const s of d.students) {
      const v = s.result?.choices?.[i];
      if (Number.isInteger(v)) (n[v]++, total++);
    }
    const gresite = total - n[q.correctIndex];
    const top = n.map((x, j) => [x, j]).filter(([, j]) => j !== q.correctIndex).sort((a, b) => b[0] - a[0])[0];
    return { q, i, n, total, gresite, topGresit: top && top[0] > 0 ? { varianta: q.choices[top[1]], litera: LITERE[top[1]], elevi: top[0] } : null };
  });
}

/** Ecranul învățătorului cu rezultatele care vin pe loc. */
export async function biletLive(cls, id, onChange, opt = {}) {
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const actiuni = h('div', { class: 'actions', style: { flexWrap: 'wrap' } });
  let d = null;
  let timer = null;
  let iframe = null;
  const m = modal({
    title: opt.recap ? '🔁 Încălzire de 5 minute' : '🎟️ Bilet de ieșire',
    wide: true,
    body: h('div', {}, corp, h('div', { style: { marginTop: '14px' } }, actiuni)),
    onClose: () => {
      clearInterval(timer);
      iframe?.remove();
      window.removeEventListener('message', laMesaj);
      onChange?.();
    },
  });
  const laMesaj = (ev) => ev.origin === location.origin && ev.data?.tip === 'bilet-pregatit' && incarca();
  window.addEventListener('message', laMesaj);

  async function incarca() {
    try {
      d = await api.get(`/homework/${id}`);
      // biletul doar pentru unii copii (ex. grupa de la ora remedială): îi arătăm doar pe ei
      const doar = new Set(d.homework.only_students || []);
      if (doar.size) d.students = d.students.filter((s) => doar.has(s.id));
    } catch (ex) {
      corp.replaceChildren(h('div', { class: 'form-error' }, ex.message));
      return;
    }
    // întrebările se aleg o singură dată, de pagina biletului (are banca de întrebări): o deschidem ascuns
    if (!d.questions && !iframe) {
      iframe = h('iframe', { src: `/tema/${d.homework.code}?mod=pregateste`, style: { display: 'none' }, title: 'pregătire' });
      document.body.append(iframe);
    }
    deseneaza();
  }

  function deseneaza() {
    const t = d.homework;
    const url = linkBilet(t.code);
    const cuRezultat = d.students.filter((s) => s.result);
    const grupe = { verde: [], galben: [], rosu: [] };
    for (const s of cuRezultat) grupe[grupPentru(s.result)].push(s);
    const fb = { bine: 0, aproape: 0, greu: 0 };
    for (const s of cuRezultat) if (s.result.feedback in fb) fb[s.result.feedback]++;
    const stat = statistica(d);
    const grea = [...stat].sort((a, b) => b.gresite - a.gresite)[0];
    const lectie = t.lessons[0] || null;

    corp.replaceChildren(...[
      h('div', { class: 'bilet-sus' },
        h('div', { class: 'stack', style: { flex: 1 } },
          h('h3', { style: { margin: 0 } }, t.title),
          h('div', { class: 'muted small' }, `${t.count} întrebări · ${t.show_answers ? 'elevii văd la final ce au greșit' : 'elevii nu văd răspunsurile'}${t.feedback ? ' · cu „Cum ți s-a părut lecția?”' : ''}`),
          t.closed ? h('span', { class: 'badge' }, '🔒 Biletul e închis') : h('div', { class: 'muted small' }, t.closes_at ? `Deschis până la ${new Date(t.closes_at).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' })}, apoi se închide singur.` : 'Deschis până îl închideți dumneavoastră (🔒 Închide biletul).'),
          h('div', { class: 'stack', style: { gap: '6px' } },
            h('b', {}, '📱 Cu tableta: '),
            h('div', { class: 'tema-cod' }, t.code),
            h('div', { class: 'muted small' }, `${location.host}/tema → codul ${t.code}`),
          ),
          h('b', { style: { marginTop: '6px' } }, '📄 Fără tablete:'),
          h('div', { class: 'actions' },
            h('a', { class: 'btn', href: `${url}?mod=proiectie`, target: '_blank', rel: 'noopener' }, '📽️ Proiectează întrebările'),
            h('a', { class: 'btn', href: `${url}?mod=bilete`, target: '_blank', rel: 'noopener' }, '🖨️ Tipărește bilețelele'),
            h('button', { class: 'btn btn-accent', disabled: !d.questions, onclick: () => hartie(d, incarca) }, '✍️ Trec răspunsurile de pe hârtie'),
          ),
        ),
        h('img', { class: 'bilet-qr', src: `/api/qr.svg?text=${encodeURIComponent(url)}`, alt: `Cod QR pentru ${url}` }),
      ),
      h('div', { class: 'bilet-total' }, h('b', {}, `${cuRezultat.length} din ${d.students.length}`), ' elevi au răspuns', t.closed ? '' : h('span', { class: 'muted small' }, ' · se actualizează singur')),
      h('div', { class: 'bilet-grupe' },
        Object.entries(GRUP).map(([k, [em, txt, cls_]]) =>
          h('div', { class: `bilet-grup ${cls_}` },
            h('div', { class: 'bilet-grup-n' }, em, ' ', grupe[k].length),
            h('div', { class: 'small' }, h('b', {}, txt), ` (${k === 'verde' ? 'toate corecte' : k === 'galben' ? 'aproape toate' : 'puține corecte'})`),
            k !== 'verde' && grupe[k].length ? h('div', { class: 'small', style: { marginTop: '4px' } }, grupe[k].map(numeElev).join(', ')) : null,
          ),
        ),
      ),
      grea && grea.gresite > 0
        ? h('div', { class: 'bilet-grea' }, h('b', {}, '⚠️ Cea mai grea întrebare: '), grea.q.visual ? `${grea.q.visual} ` : '', `„${grea.q.prompt}”`, ` – ${grea.gresite} ${grea.gresite === 1 ? 'elev a greșit' : 'elevi au greșit'}.`, grea.topGresit ? h('div', { class: 'small' }, `Cel mai des au ales „${grea.topGresit.varianta}” (${grea.topGresit.elevi}). Răspunsul corect: „${grea.q.choices[grea.q.correctIndex]}”.`) : null)
        : null,
      d.questions
        ? h('div', { class: 'stack' },
            h('h3', {}, 'Pe întrebări'),
            stat.map((x) =>
              h('div', { class: 'bilet-intrebare' },
                h('div', {}, h('b', {}, `${x.i + 1}. `), x.q.visual ? `${x.q.visual} ` : '', x.q.prompt),
                x.q.choices.map((c, j) => {
                  const p = x.total ? Math.round((100 * x.n[j]) / x.total) : 0;
                  return h('div', { class: `bilet-var ${j === x.q.correctIndex ? 'corect' : ''}` }, h('span', { class: 'bilet-lit' }, LITERE[j]), h('span', { class: 'bilet-var-txt' }, c, j === x.q.correctIndex ? ' ✔' : ''), h('span', { class: 'bilet-bara' }, h('i', { style: { width: `${p}%` } })), h('span', { class: 'small num' }, x.n[j]));
                }),
              ),
            ),
          )
        : h('p', { class: 'muted' }, 'Se pregătesc întrebările…'),
      t.feedback && cuRezultat.length ? h('div', { class: 'bilet-fb' }, h('b', {}, 'Cum li s-a părut lecția: '), Object.entries(FB).map(([k, [em, txt]]) => h('span', { title: txt }, `${em} ${fb[k]}`))) : null,
    ].filter(Boolean));

    const slabi = [...grupe.rosu, ...grupe.galben];
    actiuni.replaceChildren(...[
      opt.incheie ? h('button', { class: 'btn btn-primary', onclick: async () => { if (await opt.incheie(() => m.close())) m.close(); } }, '✔ Gata recapitularea') : null,
      lectie || t.subjects[0] ? h('button', { class: 'btn btn-accent', onclick: () => exerseazaLectia(cls, lectie, t.title, t.subjects[0]) }, '▶ Exersează lecția (joc)') : null,
      slabi.length && t.lessons.length ? h('button', { class: 'btn', onclick: () => fisaNoua(cls, { lessons: t.lessons, pentruElevi: slabi.map((s) => ({ id: s.id, name: numeElev(s) })) }) }, `📄 Fișă pentru 💛🔴 (${slabi.length})`) : null,
      slabi.length ? h('button', { class: 'btn', onclick: () => temaNoua(cls, { lessons: t.lessons, pentruElevi: slabi.map((s) => ({ id: s.id, name: numeElev(s) })) }) }, `📝 Temă pentru 💛🔴 (${slabi.length})`) : null,
      opt.recap ? null : h('button', { class: `btn ${t.recall ? 'btn-primary' : ''}`, onclick: async () => { await api.put(`/homework/${t.id}`, { recall: !t.recall }); toast(t.recall ? 'Nu mai apare la ora viitoare.' : 'Data viitoare vă amintim pe pagina clasei ce e de reluat.'); incarca(); } }, t.recall ? '🔁 Se reia ora viitoare ✔' : '🔁 Reia ora viitoare'),
      h('button', { class: 'btn', onclick: async () => { await api.put(`/homework/${t.id}`, { active: t.closed }); incarca(); } }, t.closed ? '🔓 Redeschide' : '🔒 Închide biletul'),
      h('button', { class: 'btn btn-danger', onclick: async () => { if (await confirmModal({ title: 'Ștergeți biletul?', message: 'Rezultatele lui dispar din listă. Răspunsurile rămân în raportul clasei.', confirmLabel: 'Șterge', danger: true })) { await api.del(`/homework/${t.id}`); m.close(); } } }, 'Șterge'),
    ].filter(Boolean));
  }

  await incarca();
  timer = setInterval(() => d && !d.homework.closed && document.visibilityState === 'visible' && incarca(), 4000);
}

/** Varianta pe hârtie: învățătorul bifează ce a încercuit fiecare elev. */
export function hartie(d, dupa) {
  const qs = d.questions;
  const stare = new Map(d.students.map((s) => [s.id, { choices: qs.map((_, i) => s.result?.choices?.[i] ?? null), feedback: s.result?.feedback || null }]));
  const modificati = new Set();
  const tabel = h('div', { class: 'table-wrap' });
  const redeseneaza = () => tabel.replaceChildren(hartieTabel());
  function hartieTabel() {
    return h(
      'table',
      { class: 'table hartie' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Elev'), qs.map((q, i) => h('th', { title: q.prompt }, `Întrebarea ${i + 1}`, h('div', { class: 'muted small' }, `corect: ${LITERE[q.correctIndex]}`))), d.homework.feedback ? h('th', {}, 'Părere') : null)),
      h('tbody', {}, d.students.map((s) => {
        const st = stare.get(s.id);
        return h('tr', {},
          h('td', {}, studentCell(s, 26)),
          qs.map((q, i) => h('td', {}, h('div', { class: 'lit-grup' }, q.choices.map((_, j) => h('button', { type: 'button', class: `btn btn-sm lit-btn ${st.choices[i] === j ? (j === q.correctIndex ? 'btn-primary' : 'lit-gresit') : ''}`, onclick: () => { st.choices[i] = st.choices[i] === j ? null : j; modificati.add(s.id); redeseneaza(); } }, LITERE[j]))))),
          d.homework.feedback ? h('td', {}, h('div', { class: 'lit-grup' }, Object.entries(FB).map(([k, [em]]) => h('button', { type: 'button', class: `btn btn-sm lit-btn ${st.feedback === k ? 'btn-primary' : ''}`, onclick: () => { st.feedback = st.feedback === k ? null : k; modificati.add(s.id); redeseneaza(); } }, em)))) : null,
        );
      })),
    );
  }
  redeseneaza();
  const err = h('div', { class: 'form-error' });
  const salveaza = h('button', { class: 'btn btn-primary' }, '💾 Salvează');
  const m = modal({
    title: d.homework.kind === 'test' ? '✍️ Răspunsurile de pe foile de test' : '✍️ Răspunsurile de pe bilețele',
    wide: true,
    body: h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Apăsați litera încercuită de fiecare elev (albastru = corect, roșu = greșit). Apăsați din nou ca să ștergeți. Elevii fără nicio literă nu sunt socotiți.'), tabel, err),
    actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), salveaza],
  });
  salveaza.addEventListener('click', async () => {
    err.textContent = '';
    salveaza.disabled = true;
    try {
      const rezultate = [...modificati].map((id) => ({ student_id: id, ...stare.get(id) }));
      const r = await api.post(`/homework/${d.homework.id}/hartie`, { rezultate });
      toast(d.homework.kind === 'test' ? `Am salvat ${r.salvate} ${r.salvate === 1 ? 'test' : 'teste'}.` : `Am salvat ${r.salvate} ${r.salvate === 1 ? 'bilet' : 'bilete'}.`);
      m.close();
      dupa?.();
    } catch (ex) {
      err.textContent = ex.message;
    } finally {
      salveaza.disabled = false;
    }
  });
}

/** Cardul „Bilet de ieșire” de pe pagina clasei: butonul, ce e de reluat și istoricul. */
export function biletCard(c, licenseOk) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const incarca = async () => {
    let r;
    try {
      r = await api.get(`/classes/${c.id}/bilete`);
    } catch (ex) {
      return body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const deReluat = r.bilete.filter((b) => b.recall);
    body.replaceChildren(...[
      ...deReluat.map((b) =>
        h('div', { class: 'bilet-reia' },
          h('div', {}, h('b', {}, '🔁 De reluat azi: '), `„${b.title}”`, h('span', { class: 'muted small' }, ` (bilet din ${fmtDate(b.created_at)}: ${b.grup.galben + b.grup.rosu} din ${b.raspunsuri} elevi nu au înțeles tot)`)),
          h('div', { class: 'actions' },
            h('button', { class: 'btn btn-sm', onclick: () => biletLive(c, b.id, incarca) }, 'Vezi ce au greșit'),
            b.lessons[0] || b.subjects[0] ? h('button', { class: 'btn btn-sm btn-accent', onclick: () => exerseazaLectia(c, b.lessons[0] || null, b.title, b.subjects[0]) }, '▶ Reia prin joc') : null,
            h('button', { class: 'btn btn-sm btn-ghost', onclick: async () => { await api.put(`/homework/${b.id}`, { recall: false }); incarca(); } }, '✓ Am reluat'),
          ),
        ),
      ),
      r.deUrmarit.length ? h('p', { class: 'small bilet-urmarit' }, '👀 În ultimele bilete au avut des nevoie de ajutor: ', r.deUrmarit.map((s) => `${s.first_name} ${s.last_name} (${s.ori}×)`).join(', '), '.') : null,
      r.bilete.length
        ? table(
            [
              { label: 'Data', render: (b) => h('span', { class: 'small' }, fmtDateTime(b.created_at)) },
              { label: 'Lecția', render: (b) => h('div', {}, h('b', {}, b.title), b.closed ? null : h('span', { class: 'badge good', style: { marginLeft: '6px' } }, 'deschis')) },
              { label: 'Au răspuns', class: 'num', render: (b) => `${b.raspunsuri} / ${r.elevi}` },
              { label: 'Rezultat', render: (b) => (b.raspunsuri ? h('span', { class: 'small' }, `💚 ${b.grup.verde} · 💛 ${b.grup.galben} · 🔴 ${b.grup.rosu}`) : '—') },
              { label: 'Părerea lor', render: (b) => (b.feedback.bine + b.feedback.aproape + b.feedback.greu ? h('span', { class: 'small' }, `😀 ${b.feedback.bine} · 🙂 ${b.feedback.aproape} · 😕 ${b.feedback.greu}`) : '—') },
            ],
            r.bilete.slice(0, 10),
            { onRow: (b) => biletLive(c, b.id, incarca) },
          )
        : h('div', { class: 'empty' }, 'Niciun bilet încă. La finalul lecției, porniți un bilet de ieșire: 3 întrebări, 3 minute, și știți cine a înțeles.'),
    ].filter(Boolean));
  };
  incarca();
  return card('🎟️ Bilet de ieșire', body, [h('button', { class: 'btn btn-sm btn-primary', disabled: !licenseOk, onclick: () => biletNou(c, incarca) }, '+ Bilet de ieșire')]);
}

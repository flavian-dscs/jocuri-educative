// Diplomele clasei: cele primite automat, diplome date de învățător și tipărirea (și pentru toată clasa).
import { api } from '../api.js';
import { h, card, table, modal, toast, confirmModal, fmtDate } from '../ui.js';
import { studentCell } from './school.js';
import { MODELE, EXEMPLU, diplomaEl, puneCss } from '../diploma-model.js';

const PRESETURI = [
  ['📚', 'Cel mai bun cititor', 'pentru dragostea de carte și cititul frumos'],
  ['🧮', 'Micul matematician', 'pentru isteția la matematică'],
  ['🎨', 'Micul artist', 'pentru creativitate și lucrări frumoase'],
  ['🤝', 'Cel mai bun coleg', 'pentru că își ajută colegii și este un prieten bun'],
  ['💪', 'Cel mai harnic', 'pentru seriozitate și muncă în fiecare zi'],
  ['🎭', 'Pentru serbare', 'pentru participarea la serbarea clasei'],
  ['🌟', 'Pentru rezultate deosebite', 'pentru rezultatele deosebite obținute la învățătură'],
  ['🏆', 'Sfârșit de semestru', 'pentru tot ce a învățat în acest semestru'],
];

const tipar = (ids, model) => `/diploma?ids=${ids.join(',')}${model ? `&model=${model}` : ''}`;
/** Semestrul în care suntem (aproximativ: septembrie–ianuarie, februarie–august). */
function semestru() {
  const d = new Date();
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  if (m >= 9) return [`${y}-09-01`, `${y + 1}-01-31`];
  if (m === 1) return [`${y - 1}-09-01`, `${y}-01-31`];
  return [`${y}-02-01`, `${y}-08-31`];
}

/** Previzualizare mică a unui model. */
function mic(model, k = 0.2, d = EXEMPLU) {
  puneCss();
  return h('div', { class: 'dipl-mic', style: { '--k': k, width: `calc(297mm * ${k})`, height: `calc(210mm * ${k})` } }, diplomaEl(h, { ...d, model }));
}

export function alegeModel(curent, onAles) {
  let m;
  const grila = h('div', { class: 'dipl-grila' },
    MODELE.map((x) =>
      h('button', { type: 'button', class: `dipl-alege ${x.id === curent ? 'ales' : ''}`, onclick: () => (m.close(), onAles(x.id)) }, mic(x.id, 0.19), h('b', {}, `${x.id}. ${x.nume}`)),
    ),
  );
  m = modal({ title: '🎨 Alegeți modelul diplomei', wide: true, body: h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Toate modelele se tipăresc pe A4, așezat orizontal.'), grila), actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță')] });
}

export function diplomaCard(c) {
  const body = h('div', {}, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  let d = null;
  let toate = false;

  async function incarca() {
    try {
      d = await api.get(`/classes/${c.id}/diplome`);
    } catch (ex) {
      return body.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const model = MODELE.find((x) => x.id === d.model) || MODELE[0];
    const arata = toate ? d.diplome : d.diplome.slice(0, 12);
    body.replaceChildren(...[
      h('div', { class: 'dipl-sus' },
        mic(model.id, 0.12, { ...EXEMPLU, clasa: c.name }),
        h('div', { style: { flex: 1 } },
          h('div', {}, h('b', {}, 'Modelul clasei: '), `${model.id}. ${model.nume}`),
          h('div', { class: 'muted small' }, 'Diplomele vin singure când un copil învață o unitate întreagă, face provocarea zilei în 10, 30 sau 100 de zile (în total, nu neapărat la rând) ori completează o pagină din album. Le puteți da și dumneavoastră, pentru orice motiv.'),
          h('div', { class: 'actions', style: { marginTop: '8px' } },
            h('button', { class: 'btn btn-sm', onclick: () => alegeModel(d.model, async (id) => (await api.put(`/classes/${c.id}/diplome/model`, { model: id }), toast('Am schimbat modelul clasei.'), incarca())) }, '🎨 Schimbă modelul'),
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => diplomaNoua() }, '+ Diplomă'),
            h('button', { class: 'btn btn-sm', onclick: tiparesteClasa }, '🖨️ Tipărește pentru toată clasa'),
          ),
        ),
      ),
      d.diplome.length
        ? table(
            [
              { label: 'Data', render: (x) => h('span', { class: 'small' }, fmtDate(x.created_at)) },
              { label: 'Elev', render: (x) => studentCell(x, 24) },
              { label: 'Diploma', render: (x) => h('div', {}, h('b', {}, x.emoji, ' ', x.title), h('div', { class: 'muted small' }, x.text)) },
              { label: '', render: (x) => h('span', { class: `badge ${x.auto ? 'good' : ''}` }, x.auto ? 'automată' : 'de la dumneavoastră') },
              {
                label: '',
                render: (x) =>
                  h('div', { class: 'actions', style: { flexWrap: 'nowrap' } },
                    h('a', { class: 'btn btn-sm', href: tipar([x.id]), target: '_blank', rel: 'noopener', title: 'Tipărește' }, '🖨️'),
                    h('button', { class: 'btn btn-sm btn-ghost', title: 'Șterge', onclick: async () => { if (await confirmModal({ title: 'Ștergeți diploma?', message: `${x.emoji} ${x.title} – ${x.first_name} ${x.last_name}`, confirmLabel: 'Șterge', danger: true })) { await api.del(`/diplome/${x.id}`); incarca(); } } }, '🗑'),
                  ),
              },
            ],
            arata,
          )
        : h('div', { class: 'empty' }, 'Nicio diplomă încă. Prima vine singură când un copil învață o unitate întreagă.'),
      d.diplome.length > 12 ? h('button', { class: 'btn btn-sm btn-ghost', onclick: () => ((toate = !toate), incarca()) }, toate ? 'Arată mai puține' : `Arată toate (${d.diplome.length})`) : null,
    ].filter(Boolean));
  }

  /** Diplomă dată de învățător: unui copil, mai multora sau întregii clase. */
  function diplomaNoua({ totiClasa = false, preset = null } = {}) {
    const alesi = new Set(totiClasa ? d.elevi.map((s) => s.id) : []);
    const titlu = h('input', { maxlength: 60, placeholder: 'Ex.: Cel mai bun cititor' });
    const emoji = h('input', { maxlength: 4, value: '🏆', style: { width: '4em', textAlign: 'center' } });
    const text = h('input', { maxlength: 200, placeholder: 'pentru …' });
    let model = d.model;
    const modelBtn = h('button', { type: 'button', class: 'btn btn-sm' });
    const scrieModel = () => (modelBtn.textContent = `🎨 Model: ${model}. ${MODELE[model - 1].nume}`);
    scrieModel();
    modelBtn.addEventListener('click', () => alegeModel(model, (id) => ((model = id), scrieModel())));
    const pune = ([em, t, tx]) => ((emoji.value = em), (titlu.value = t), (text.value = tx));
    if (preset) pune(preset);
    const elevi = h('div', { class: 'dipl-elevi' });
    const deseneazaElevi = () =>
      elevi.replaceChildren(
        h('label', { class: 'lectie-opt' }, h('input', { type: 'checkbox', checked: alesi.size === d.elevi.length, onchange: (e) => (d.elevi.forEach((s) => (e.target.checked ? alesi.add(s.id) : alesi.delete(s.id))), deseneazaElevi()) }), h('b', {}, `Toată clasa (${d.elevi.length})`)),
        ...d.elevi.map((s) => h('label', { class: `lectie-opt ${alesi.has(s.id) ? 'on' : ''}` }, h('input', { type: 'checkbox', checked: alesi.has(s.id), onchange: (e) => (e.target.checked ? alesi.add(s.id) : alesi.delete(s.id), deseneazaElevi()) }), h('span', {}, `${s.first_name} ${s.last_name}`))),
      );
    deseneazaElevi();
    const err = h('div', { class: 'form-error' });
    const ok = h('button', { class: 'btn btn-primary' }, '🏆 Dă diploma și tipărește');
    const m = modal({
      title: '🏆 Diplomă nouă',
      wide: true,
      body: h('div', { class: 'stack' },
        h('div', { class: 'actions' }, PRESETURI.map((p) => h('button', { type: 'button', class: 'btn btn-sm', onclick: () => pune(p) }, p[0], ' ', p[1]))),
        h('div', { class: 'dipl-campuri' }, h('label', {}, 'Semn', emoji), h('label', { style: { flex: 1 } }, 'Titlul diplomei', titlu)),
        h('label', { class: 'dipl-campuri', style: { flexDirection: 'column', alignItems: 'stretch' } }, 'Pentru ce (apare sub titlu)', text),
        h('div', {}, modelBtn),
        h('b', {}, 'Cui o dați?'),
        elevi,
        err,
      ),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Renunță'), ok],
    });
    ok.addEventListener('click', async () => {
      err.textContent = '';
      if (!alesi.size) return (err.textContent = 'Alegeți cel puțin un copil.');
      // verificăm înainte să deschidem fila de tipar, ca să nu apară și să dispară o filă goală
      if (!titlu.value.trim()) return (err.textContent = 'Scrieți titlul diplomei.');
      const fer = window.open('about:blank', '_blank');
      try {
        const r = await api.post(`/classes/${c.id}/diplome`, { student_ids: [...alesi], title: titlu.value, text: text.value, emoji: emoji.value, model });
        m.close();
        toast(r.ids.length === 1 ? 'Am dat diploma.' : `Am dat ${r.ids.length} diplome.`);
        if (fer) fer.location = tipar(r.ids);
        incarca();
      } catch (ex) {
        fer?.close();
        err.textContent = ex.message;
      }
    });
  }

  /** Tipărirea pentru toată clasa: diplomele primite într-o perioadă sau o diplomă nouă pentru fiecare. */
  function tiparesteClasa() {
    const [s1, s2] = semestru();
    const de = h('input', { type: 'date', value: s1 });
    const pana = h('input', { type: 'date', value: s2 });
    const info = h('div', { class: 'muted small' });
    const btn = h('button', { class: 'btn btn-primary' }, '🖨️ Tipărește');
    let ids = [];
    const numara = async () => {
      const r = await api.get(`/classes/${c.id}/diplome?de=${de.value}&pana=${pana.value}`);
      ids = r.diplome.map((x) => x.id).reverse();
      const copii = new Set(r.diplome.map((x) => x.student_id)).size;
      info.textContent = ids.length ? `${ids.length} diplome, pentru ${copii} copii.` : 'Nicio diplomă în perioada aleasă.';
      btn.disabled = !ids.length;
    };
    de.addEventListener('change', numara);
    pana.addEventListener('change', numara);
    numara();
    btn.addEventListener('click', () => window.open(tipar(ids), '_blank'));
    const m = modal({
      title: '🖨️ Diplome pentru toată clasa',
      wide: true,
      body: h('div', { class: 'stack' },
        h('div', { class: 'dipl-opt' },
          h('h3', {}, '1. Diplomele primite într-o perioadă'),
          h('div', { class: 'dipl-campuri' }, h('label', {}, 'De la', de), h('label', {}, 'Până la', pana)),
          info,
          h('div', {}, btn),
        ),
        h('div', { class: 'dipl-opt' },
          h('h3', {}, '2. O diplomă nouă pentru fiecare copil'),
          h('p', { class: 'muted small' }, 'De exemplu, la sfârșitul semestrului sau după serbare: fiecare copil primește o diplomă cu numele lui.'),
          h('button', { class: 'btn btn-accent', onclick: () => (m.close(), diplomaNoua({ totiClasa: true, preset: PRESETURI[7] })) }, '🏆 Diplomă pentru toată clasa'),
        ),
      ),
      actions: [h('button', { class: 'btn', onclick: () => m.close() }, 'Închide')],
    });
  }

  incarca();
  return card('🏆 Diplome', body);
}

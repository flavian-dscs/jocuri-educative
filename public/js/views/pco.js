// 🕐 Plata cu ora (PCO): cadrul didactic își trece orele și trimite luna, directorul aprobă,
// secretariatul și contabilitatea văd centralizatorul, fișele individuale și statul pentru salarizare.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, confirmModal, formModal, fmtDate } from '../ui.js';

const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const DISCIPLINE = ['Comunicare în limba română', 'Matematică și explorarea mediului', 'Matematică', 'Științe ale naturii', 'Limba engleză', 'Limba franceză', 'Educație fizică', 'Muzică și mișcare', 'Arte vizuale și abilități practice', 'Dezvoltare personală', 'Educație civică', 'Istorie', 'Geografie', 'Religie', 'Informatică și TIC'];
const CLS_STARE = { deschisa: '', trimisa: 'warn', aprobata: 'good' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Fișa individuală a unei persoane pe lună, de tipărit și semnat. */
function tiparesteFisa(scoala, p, luna, motive) {
  const w = window.open('', '_blank');
  if (!w) return toast('Permiteți ferestrele noi (pop-up) pentru această pagină, ca să tipăriți fișa.');
  const randuri = p.ore.map((o, i) => `<tr><td>${i + 1}</td><td>${fmtDate(o.zi)}</td><td>${esc(o.clasa)}</td><td>${esc(o.disciplina)}</td><td class="n">${o.ore}</td><td>${esc(motive[o.motiv])}${o.inlocuit ? ` (${esc(o.inlocuit)})` : ''}</td><td>${esc(o.nota)}</td></tr>`).join('');
  w.document.write(`<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Fișa PCO · ${esc(p.nume)} · ${numeLuna(luna)}</title>
<style>body{font:13px/1.4 Arial,sans-serif;margin:24px;color:#000}h1{font-size:17px;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin:12px 0}th,td{border:1px solid #444;padding:4px 6px;text-align:left}th{background:#eee}.n{text-align:right}.semn{display:flex;justify-content:space-between;margin-top:40px}.semn div{width:40%;border-top:1px solid #000;padding-top:4px;text-align:center}@media print{button{display:none}}</style></head><body>
<p>${esc(scoala)}</p>
<h1>Fișa individuală a orelor plătite cu ora · ${numeLuna(luna)}</h1>
<p><b>${esc(p.nume)}</b> · ${esc(p.functie)} · starea: ${p.stare === 'aprobata' ? 'aprobată de director' : p.stare === 'trimisa' ? 'trimisă spre aprobare' : 'în lucru'}</p>
<table><thead><tr><th>Nr.</th><th>Ziua</th><th>Clasa</th><th>Disciplina</th><th class="n">Ore</th><th>Motivul</th><th>Observații</th></tr></thead>
<tbody>${randuri}<tr><th colspan="4">Total</th><th class="n">${p.total}</th><th colspan="2"></th></tr></tbody></table>
<div class="semn"><div>Cadrul didactic</div><div>Director</div></div>
<p><button onclick="print()">Tipărește</button></p></body></html>`);
  w.document.close();
}

export async function pcoPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const d = await api.get(`/orgs/${orgId}/pco${q.get('luna') ? `?luna=${q.get('luna')}` : ''}`);
  const info = await api.get(`/orgs/${orgId}`).catch(() => ({ org: { name: '' } }));
  const mergiLa = (l, pers) => {
    history.replaceState(null, '', `${location.pathname}?luna=${l}${pers ? `&p=${encodeURIComponent(pers)}` : ''}`);
    refresh();
  };
  const plus = (l, n) => new Date(Date.UTC(Number(l.slice(0, 4)), Number(l.slice(5, 7)) - 1 + n, 1)).toISOString().slice(0, 7);
  const ales = d.pot.scrie_tot ? q.get('p') || d.eu : d.eu;
  const p = d.persoane.find((x) => x.cheie === ales) || d.persoane.find((x) => x.cheie === d.eu);
  const actiune = async (cheie, act, text) => {
    try {
      await api.put(`/orgs/${orgId}/pco/luna`, { luna: d.luna, persoana: cheie, actiune: act });
      toast(text);
      refresh();
    } catch (ex) {
      toast(ex.message);
    }
  };

  // formularul pentru ore (pentru mine sau, la secretariat și director, pentru persoana aleasă)
  let formular = null;
  if (p && (p.cheie === d.eu || d.pot.scrie_tot)) {
    const blocat = p.stare === 'aprobata' || (p.stare === 'trimisa' && !d.pot.scrie_tot);
    const zi = h('input', { type: 'date', required: true, max: d.azi, value: d.luna === d.azi.slice(0, 7) ? d.azi : `${d.luna}-01` });
    const ore = h('input', { type: 'number', required: true, min: '1', max: '10', step: '1', value: '1', inputmode: 'numeric', style: { maxWidth: '90px' } });
    const clasa = h('input', { list: 'pco-clase', maxlength: 40, placeholder: 'de ex. Clasa a III-a B' });
    const disciplina = h('input', { list: 'pco-discipline', required: true, maxlength: 80, placeholder: 'de ex. Matematică' });
    const motiv = h('select', {}, Object.entries(d.motive).map(([k, v]) => h('option', { value: k }, v)));
    const inlocuit = h('input', { maxlength: 100, placeholder: 'numele colegului absent' });
    const randInlocuit = h('label', { class: 'field', style: { display: 'none' } }, h('span', {}, 'Colegul suplinit'), inlocuit);
    motiv.addEventListener('change', () => (randInlocuit.style.display = motiv.value === 'suplinire' ? '' : 'none'));
    const nota = h('input', { maxlength: 200, placeholder: 'opțional' });
    const err = h('div', { class: 'form-error', role: 'alert' });
    const f = h('form', { class: 'form' },
      h('datalist', { id: 'pco-clase' }, d.clase.map((c) => h('option', { value: c }))),
      h('datalist', { id: 'pco-discipline' }, DISCIPLINE.map((c) => h('option', { value: c }))),
      h('div', { class: 'field-row' }, h('label', { class: 'field' }, h('span', {}, 'Ziua'), zi), h('label', { class: 'field' }, h('span', {}, 'Ore'), ore), h('label', { class: 'field' }, h('span', {}, 'Clasa'), clasa)),
      h('div', { class: 'field-row' }, h('label', { class: 'field' }, h('span', {}, 'Disciplina'), disciplina), h('label', { class: 'field' }, h('span', {}, 'Motivul'), motiv)),
      randInlocuit,
      h('label', { class: 'field' }, h('span', {}, 'Observații'), nota),
      err,
      h('button', { class: 'btn btn-primary', type: 'submit', disabled: blocat }, '+ Adaugă orele'));
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      err.textContent = '';
      try {
        await api.post(`/orgs/${orgId}/pco/ore`, { persoana: p.cheie, zi: zi.value, ore: ore.value, clasa: clasa.value, disciplina: disciplina.value, motiv: motiv.value, inlocuit: inlocuit.value, nota: nota.value });
        toast('Orele au fost trecute.');
        mergiLa(zi.value.slice(0, 7), p.cheie);
      } catch (ex) {
        err.textContent = ex.message;
      }
    });
    formular = card(`Adaug ore${p.cheie === d.eu ? '' : ` pentru ${p.nume}`}`,
      blocat ? h('p', { class: 'muted' }, p.stare === 'aprobata' ? 'Luna e aprobată de director, deci nu se mai pot schimba orele. Pentru o corectură, directorul o poate redeschide.' : 'Luna e trimisă spre aprobare. Pentru o corectură, scrieți secretariatului.') : f);
  }

  const sterge = async (o) => {
    if (!(await confirmModal({ title: 'Ștergeți rândul?', message: `${fmtDate(o.zi)} · ${o.ore} ore · ${o.disciplina}`, confirmLabel: 'Șterge', danger: true }))) return;
    try {
      await api.del(`/orgs/${orgId}/pco/ore/${o.id}`);
      refresh();
    } catch (ex) {
      toast(ex.message);
    }
  };
  const poateSterge = (pers) => pers.stare === 'deschisa' || (pers.stare === 'trimisa' && d.pot.scrie_tot);
  const tabelOre = (pers) =>
    pers.ore.length
      ? table([
          { label: 'Ziua', render: (o) => fmtDate(o.zi) },
          { label: 'Clasa', render: (o) => o.clasa },
          { label: 'Disciplina', render: (o) => o.disciplina },
          { label: 'Ore', class: 'num', render: (o) => o.ore },
          { label: 'Motivul', render: (o) => h('span', {}, d.motive[o.motiv], o.inlocuit ? h('span', { class: 'muted small' }, ` · ${o.inlocuit}`) : null) },
          { label: '', render: (o) => (poateSterge(pers) && (pers.cheie === d.eu || d.pot.scrie_tot) ? h('button', { class: 'btn btn-sm', type: 'button', title: 'Șterge', onclick: () => sterge(o) }, '🗑️') : '') },
        ], pers.ore)
      : h('div', { class: 'empty' }, 'Nu sunt ore trecute în luna aceasta.');

  const luna = p
    ? card(`${p.cheie === d.eu ? 'Orele mele' : p.nume} · ${numeLuna(d.luna)}: ${p.total} ${p.total === 1 ? 'oră' : 'ore'}`,
        h('div', {},
          h('p', {}, 'Starea lunii: ', h('span', { class: `badge ${CLS_STARE[p.stare]}` }, d.stari[p.stare]), p.stare === 'deschisa' && p.total ? h('span', { class: 'muted small' }, ' · când ați trecut toate orele, trimiteți luna spre aprobare.') : null),
          tabelOre(p),
          h('div', { class: 'actions', style: { marginTop: '10px' } },
            p.stare === 'deschisa' && p.total && (p.cheie === d.eu || d.pot.scrie_tot) ? h('button', { class: 'btn btn-primary', onclick: () => actiune(p.cheie, 'trimite', 'Luna a fost trimisă directorului.') }, '📤 Trimite luna spre aprobare') : null,
            p.total ? h('button', { class: 'btn', onclick: () => tiparesteFisa(info.org.name, p, d.luna, d.motive) }, '🖨️ Fișa individuală') : null)))
    : null;

  // centralizatorul școlii
  let centralizator = null;
  if (d.pot.vede_tot) {
    const cuOre = d.persoane.filter((x) => x.total);
    const asteapta = cuOre.filter((x) => x.stare === 'trimisa').length;
    const adaugaExtern = () =>
      formModal({
        title: 'Cadru didactic asociat',
        intro: h('p', { class: 'muted' }, 'Pentru cadrele didactice care predau cu plata cu ora și nu au cont în platformă (de exemplu, de la altă școală sau pensionari). Nu ocupă locuri în licență.'),
        fields: [{ name: 'nume', label: 'Numele și prenumele', required: true }, { name: 'functie', label: 'Funcția / specialitatea', placeholder: 'de ex. Profesor de limba engleză' }],
        submitLabel: 'Adaugă',
        onSubmit: async (v, m) => {
          const r = await api.post(`/orgs/${orgId}/pco/externi`, v);
          m.close();
          mergiLa(d.luna, r.persoana.cheie);
        },
      });
    centralizator = card(`Centralizatorul școlii · ${numeLuna(d.luna)}`,
      h('div', {},
        h('p', { class: 'muted small' }, `${cuOre.length} ${cuOre.length === 1 ? 'persoană are' : 'persoane au'} ore în luna aceasta, ${cuOre.reduce((t, x) => t + x.total, 0)} ore în total.${asteapta ? ` ${asteapta} ${asteapta === 1 ? 'lună așteaptă' : 'luni așteaptă'} aprobarea directorului.` : ''}`),
        cuOre.length
          ? table([
              { label: 'Persoana', render: (x) => h('div', {}, h('b', {}, x.nume), h('div', { class: 'muted small' }, x.functie)) },
              ...Object.entries(d.motive).map(([k, v]) => ({ label: v.split(' (')[0], class: 'num', render: (x) => x.pe_motive[k] || '' })),
              { label: 'Total', class: 'num', render: (x) => h('b', {}, x.total) },
              { label: 'Starea', render: (x) => h('span', { class: `badge ${CLS_STARE[x.stare]}` }, d.stari[x.stare]) },
              {
                label: '',
                render: (x) => h('div', { class: 'actions' },
                  h('button', { class: 'btn btn-sm', onclick: () => mergiLa(d.luna, x.cheie) }, 'Vezi orele'),
                  d.pot.aproba && x.stare !== 'aprobata' ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => actiune(x.cheie, 'aproba', `Luna e aprobată pentru ${x.nume}.`) }, '✔ Aprobă') : null,
                  d.pot.aproba && x.stare !== 'deschisa' ? h('button', { class: 'btn btn-sm', onclick: () => actiune(x.cheie, 'redeschide', `Luna e redeschisă pentru ${x.nume}.`) }, 'Redeschide') : null,
                  h('button', { class: 'btn btn-sm', title: 'Fișa individuală', onclick: () => tiparesteFisa(info.org.name, x, d.luna, d.motive) }, '🖨️')),
              },
            ], cuOre)
          : h('div', { class: 'empty' }, 'Nimeni nu are ore plătite cu ora în luna aceasta.'),
        h('div', { class: 'actions', style: { marginTop: '10px' } },
          h('a', { class: 'btn btn-primary', href: `/api/orgs/${orgId}/pco.csv?luna=${d.luna}`, download: `plata-cu-ora-${d.luna}.csv` }, '⬇️ Statul pentru salarizare (doar aprobate)'),
          h('a', { class: 'btn', href: `/api/orgs/${orgId}/pco.csv?luna=${d.luna}&toate=1`, download: `plata-cu-ora-${d.luna}-toate.csv` }, '⬇️ Toate orele'),
          d.pot.scrie_tot ? h('button', { class: 'btn', onclick: adaugaExtern }, '+ Cadru didactic asociat') : null)));
  }

  const alegePersoana = d.pot.scrie_tot
    ? h('label', { class: 'field', style: { maxWidth: '420px' } }, h('span', {}, 'Treceți orele pentru'),
        h('select', { onchange: (e) => mergiLa(d.luna, e.target.value) }, d.persoane.map((x) => h('option', { value: x.cheie, selected: x.cheie === p?.cheie }, `${x.nume}${x.cheie === d.eu ? ' (eu)' : ''} · ${x.functie}`))))
    : null;

  return h('div', {},
    pageHead('🕐 Plata cu ora', {
      sub: 'Orele plătite cu ora, pe zile, clase și discipline: cadrul didactic le trece și trimite luna, directorul o aprobă, iar secretariatul și contabilitatea descarcă statul pentru salarizare (EduSAL).',
      actions: [
        h('button', { class: 'btn', onclick: () => mergiLa(plus(d.luna, -1), q.get('p')) }, '‹'),
        h('b', { style: { alignSelf: 'center', minWidth: '140px', textAlign: 'center' } }, numeLuna(d.luna)),
        h('button', { class: 'btn', disabled: d.luna >= d.azi.slice(0, 7), onclick: () => mergiLa(plus(d.luna, 1), q.get('p')) }, '›'),
      ],
    }),
    centralizator,
    alegePersoana,
    formular,
    luna,
  );
}

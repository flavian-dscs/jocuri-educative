// 🧾 ALOP + CFP: fiecare cheltuială e un dosar care trece prin angajare, viza CFP, aprobarea directorului, lichidare,
// ordonanțare (cu viză și aprobare) și plată. Pagina arată ce e de făcut de fiecare, ce stă blocat, execuția pe articole
// și registrul vizelor CFP.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, formModal, modal } from '../ui.js';
import { cabDosar } from './cab.js';

const lei = (b) => (b == null ? '' : `${(b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`);
const CLS = { propunere: '', viza_angajament: 'warn', angajat: '', lichidat: '', ordonantare: 'warn', viza_ordonantare: 'warn', ordonantat: 'warn', platit: 'good', anulat: 'bad' };
const CINE = { cfp: 'persoana cu CFP', director: 'director', contabilitate: 'contabilitate' };
export const ARTICOLE = [
  '20.01.01 Furnituri de birou', '20.01.02 Materiale pentru curățenie', '20.01.03 Încălzit, iluminat și forță motrică', '20.01.04 Apă, canal și salubritate',
  '20.01.05 Carburanți și lubrifianți', '20.01.08 Poștă, telecomunicații, internet', '20.01.09 Materiale și prestări de servicii cu caracter funcțional',
  '20.01.30 Alte bunuri și servicii pentru întreținere și funcționare', '20.02 Reparații curente', '20.05.30 Alte obiecte de inventar',
  '20.11 Cărți, publicații și materiale documentare', '20.13 Pregătire profesională', '20.14 Protecția muncii', '59.01 Burse',
];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const PAS = {
  propunere: '📝 Propunere de angajare', corectura: '✏️ Corectură', viza_angajament: '✅ Viza CFP pe angajament', refuz_angajament: '⛔ Refuz de viză pe angajament',
  aprobare_angajament: '✔ Angajament aprobat de director', lichidare: '🧾 Lichidare (bun de plată)', ordonantare: '📤 Ordonanțare de plată',
  viza_ordonantare: '✅ Viza CFP pe ordonanțare', refuz_ordonantare: '⛔ Refuz de viză pe ordonanțare', aprobare_ordonantare: '✔ Ordonanțare aprobată de director',
  plata: '💸 Plată', anulare: '✖ Anulat', cab: '📑 Datele din CAB', proiect: '🎯 Proiectul', opme: '💸 Lotul de plăți (OPME)', beneficiar: '🏦 IBAN / CUI beneficiar',
};

/** Fișa dosarului, de tipărit și semnat: datele cheltuielii, pașii parcurși și locurile pentru semnături. */
function tiparesteDosar(x) {
  const w = window.open('', '_blank');
  if (!w) return toast('Permiteți ferestrele noi (pop-up) pentru această pagină, ca să tipăriți fișa.');
  const d = x.dosar;
  w.document.write(`<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Dosar ALOP ${d.cod}</title>
<style>body{font:13px/1.45 Arial,sans-serif;margin:24px;color:#000}h1{font-size:17px;margin:4px 0}table{border-collapse:collapse;width:100%;margin:10px 0}th,td{border:1px solid #444;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee;width:30%}.semn{display:flex;justify-content:space-between;gap:24px;margin-top:40px}.semn div{flex:1;border-top:1px solid #000;padding-top:4px;text-align:center}@media print{button{display:none}}</style></head><body>
<p>${esc(x.scoala?.name)}${x.scoala?.cui ? ` · CIF ${esc(x.scoala.cui)}` : ''}</p>
<h1>Fișa dosarului de cheltuială nr. ${d.cod}</h1>
<table>
<tr><th>Obiectul cheltuielii</th><td>${esc(d.obiect)}</td></tr>
<tr><th>Beneficiarul</th><td>${esc(d.beneficiar)}${d.cui ? ` · CUI ${esc(d.cui)}` : ''}${d.iban ? ` · IBAN ${esc(d.iban)}` : ''}</td></tr>
<tr><th>Sursa de finanțare</th><td>${esc(d.sursa_text)}</td></tr>
<tr><th>Articolul bugetar</th><td>${esc(d.articol)}</td></tr>
${d.proiect_text ? `<tr><th>Proiectul</th><td>${esc(d.proiect_text)}</td></tr>` : ''}
<tr><th>Suma angajată</th><td>${lei(d.suma)}</td></tr>
${d.lichidat != null ? `<tr><th>Suma lichidată (de plată)</th><td>${lei(d.lichidat)} · ${esc(d.document)}</td></tr>` : ''}
${d.cab_cod ? `<tr><th>Angajamentul în CAB</th><td>cod ${esc(d.cab_cod)}${d.cab_indicator ? ` · indicator ${esc(d.cab_indicator)}` : ''}</td></tr>` : ''}
${d.op ? `<tr><th>Ordinul de plată</th><td>${esc(d.op)}</td></tr>` : ''}
<tr><th>Starea</th><td>${esc(d.stare_text)}</td></tr>
</table>
<h2 style="font-size:15px">Pașii parcurși</h2>
<table><tr><th style="width:18%">Data</th><th style="width:32%">Pasul</th><th>Detalii</th><th style="width:18%">Cine</th></tr>
${x.pasi.map((p) => `<tr><td>${esc(p.created_at.slice(0, 16).replace('T', ' '))}</td><td>${esc(PAS[p.pas] || p.pas)}</td><td>${esc(p.detalii)}</td><td>${esc(p.cine || '')}</td></tr>`).join('')}
</table>
<div class="semn"><div>Compartimentul de specialitate</div><div>Control financiar preventiv</div><div>Ordonator de credite (director)</div></div>
<p><button onclick="print()">Tipărește</button></p></body></html>`);
  w.document.close();
}

export async function alopPagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const d = await api.get(`/orgs/${orgId}/alop${q.get('an') ? `?an=${q.get('an')}` : ''}`);

  const pas = async (dosar, body, m) => {
    const r = await api.post(`/orgs/${orgId}/alop/${dosar.id}/pas`, body);
    toast(r.mesaj);
    m?.close();
    refresh();
  };
  const cuMotiv = (dosar, actiune, title, label, m0) =>
    formModal({
      title,
      fields: [{ name: 'motiv', label, type: 'textarea', rows: 3, required: true }],
      submitLabel: 'Înregistrează',
      onSubmit: async (v, m) => {
        await pas(dosar, { actiune, motiv: v.motiv }, m);
        m0?.close();
      },
    });

  /** Butoanele pasului următor, după starea dosarului și drepturile mele. */
  function butoane(x, m0) {
    const b = [];
    const btn = (text, onclick, cls = '') => b.push(h('button', { class: `btn btn-sm ${cls}`, onclick }, text));
    const simplu = async (actiune) => {
      try {
        await pas(x, { actiune }, m0);
      } catch (ex) {
        toast(ex.message);
      }
    };
    if (['propunere', 'ordonantare'].includes(x.stare) && d.eu.cfp) {
      btn('✅ Viza CFP', () => simplu('viza'), 'btn-primary');
      btn('⛔ Refuză viza', () => cuMotiv(x, 'refuz', 'Refuz de viză CFP', 'Motivul refuzului (apare în registrul CFP)', m0));
    }
    if (['viza_angajament', 'viza_ordonantare'].includes(x.stare) && d.eu.director) btn('✔ Aprobă', () => simplu('aproba'), 'btn-primary');
    if (x.stare === 'angajat' && d.eu.contabil)
      btn('🧾 Lichidează', () =>
        formModal({
          title: `Lichidare · dosarul ${x.cod}`,
          intro: h('p', { class: 'muted' }, `Înregistrați documentul justificativ și suma de plată (cel mult ${lei(x.suma)}). Prin lichidare confirmați „bun de plată”.`),
          fields: [
            { name: 'document', label: 'Documentul justificativ', required: true, placeholder: 'de ex. Factura nr. 1234 din 12.12.2026' },
            { name: 'suma', label: 'Suma de plată (lei)', required: true, value: String(x.suma / 100).replace('.', ',') },
          ],
          submitLabel: 'Lichidează',
          onSubmit: async (v, m) => {
            await pas(x, { actiune: 'lichideaza', ...v }, m);
            m0?.close();
          },
        }), 'btn-primary');
    if (x.stare === 'lichidat' && d.eu.contabil) btn('📤 Ordonanțează', () => simplu('ordonanteaza'), 'btn-primary');
    if (x.stare === 'ordonantat' && d.eu.contabil)
      btn('💸 Plata', () =>
        formModal({
          title: `Plata · dosarul ${x.cod}`,
          intro: x.cab_cod
            ? h('p', { class: 'muted' }, `Pe ordinul de plată treceți codul angajamentului ${x.cab_cod}${x.cab_indicator ? ` și indicatorul ${x.cab_indicator}` : ''}.`)
            : h('p', { class: 'form-error' }, '⚠️ Dosarul nu are încă codul angajamentului din CAB. Îl puteți trece din „📑 Codul din CAB”.'),
          // plățile multe se pot face și împreună, într-un lot, din 💸 Plăți (OPME)
          fields: [{ name: 'op', label: 'Ordinul de plată', required: true, placeholder: 'de ex. OP nr. 245 din 18.12.2026' }],
          submitLabel: 'Înregistrează plata',
          onSubmit: async (v, m) => {
            await pas(x, { actiune: 'plateste', op: v.op }, m);
            m0?.close();
          },
        }), 'btn-primary');
    if (m0 && x.stare !== 'anulat')
      btn('🎯 Proiectul', () =>
        formModal({
          title: `Proiectul · dosarul ${x.cod}`,
          intro: h('p', { class: 'muted' }, 'Cheltuielile legate de un proiect apar în 📊 Rapoarte, pe proiect.'),
          fields: [{ name: 'proiect', label: 'Proiectul', type: 'select', value: x.proiect || '', options: [['', '— nu e pe un proiect —'], ...Object.entries(d.proiecte)] }],
          onSubmit: async (v, m) => {
            await api.put(`/orgs/${orgId}/alop/${x.id}/proiect`, v);
            m.close();
            m0.close();
            toast('Am salvat proiectul dosarului.');
            refresh();
          },
        }));
    if (m0 && x.stare !== 'anulat' && d.eu.contabil) btn('📑 Codul din CAB', () => cabDosar(orgId, x, () => { m0.close(); refresh(); }));
    if (!['platit', 'anulat'].includes(x.stare) && d.eu.director) btn('✖ Anulează', () => cuMotiv(x, 'anuleaza', `Anulare · dosarul ${x.cod}`, 'Motivul anulării', m0));
    return b;
  }

  async function deschide(x) {
    const r = await api.get(`/orgs/${orgId}/alop/${x.id}`);
    const ds = r.dosar;
    let m = null;
    const inchide = { close: () => m?.close() };
    m = modal({
      title: `Dosarul ${ds.cod} · ${ds.obiect}`,
      wide: true,
      body: h('div', {},
        h('p', {}, h('span', { class: `badge ${CLS[ds.stare]}` }, ds.stare_text), ds.la_rand ? h('span', { class: 'muted small' }, ` · la rând: ${CINE[ds.la_rand]}`) : null),
        h('dl', { class: 'dl' },
          h('dt', {}, 'Beneficiarul'), h('dd', {}, ds.beneficiar, ds.cui ? ` · CUI ${ds.cui}` : '', ds.iban ? ` · ${ds.iban}` : ''),
          h('dt', {}, 'Sursa și articolul'), h('dd', {}, `${ds.sursa_text} · ${ds.articol}`),
          h('dt', {}, 'Proiectul'), h('dd', {}, ds.proiect_text || h('span', { class: 'muted' }, 'nu e pe un proiect')),
          h('dt', {}, 'Suma angajată'), h('dd', {}, lei(ds.suma)),
          ds.lichidat != null ? [h('dt', {}, 'Lichidat'), h('dd', {}, `${lei(ds.lichidat)} · ${ds.document}`)] : null,
          h('dt', {}, 'Angajamentul în CAB'), h('dd', {}, ds.cab_cod ? `cod ${ds.cab_cod}${ds.cab_indicator ? ` · indicator ${ds.cab_indicator}` : ''}${ds.cab_receptie ? ` · recepția înregistrată (${ds.cab_receptie})` : ''}` : h('span', { class: 'muted' }, 'fără cod încă')),
          ds.op ? [h('dt', {}, 'Plata'), h('dd', {}, ds.op)] : null,
        ),
        h('h3', {}, 'Pașii'),
        table([
          { label: 'Data', render: (p) => p.created_at.slice(0, 16).replace('T', ' ') },
          { label: 'Pasul', render: (p) => PAS[p.pas] || p.pas },
          { label: 'Detalii', render: (p) => p.detalii },
          { label: 'Cine', render: (p) => p.cine || '' },
        ], r.pasi),
      ),
      actions: [h('button', { class: 'btn', onclick: () => tiparesteDosar(r) }, '🖨️ Fișa dosarului'), ...butoane(ds, inchide)],
    });
  }

  const propunere = () =>
    formModal({
      title: 'Propunere de angajare a unei cheltuieli',
      intro: h('p', { class: 'muted' }, 'Pasul 1 din ALOP. După salvare, propunerea merge la viza CFP, apoi la aprobarea directorului.'),
      fields: [
        { name: 'obiect', label: 'Obiectul cheltuielii', required: true, placeholder: 'de ex. Hârtie și toner pentru secretariat' },
        { row: [{ name: 'beneficiar', label: 'Beneficiarul (furnizorul)', required: true }, { name: 'cui', label: 'CUI', placeholder: 'opțional' }] },
        { name: 'iban', label: 'IBAN-ul beneficiarului', placeholder: 'opțional, RO…' },
        { row: [{ name: 'sursa', label: 'Sursa de finanțare', type: 'select', required: true, options: Object.entries(d.surse) }, { name: 'suma', label: 'Suma (lei)', required: true, placeholder: 'de ex. 1.250,00' }] },
        h('datalist', { id: 'alop-articole' }, ARTICOLE.map((a) => h('option', { value: a }))),
        { name: 'articol', label: 'Articolul bugetar', required: true, placeholder: 'de ex. 20.01.01 Furnituri de birou', list: 'alop-articole' },
        { name: 'proiect', label: 'Proiectul (pentru raportul pe proiect)', type: 'select', value: '', options: [['', '— nu e pe un proiect —'], ...Object.entries(d.proiecte)] },
      ],
      submitLabel: 'Salvează propunerea',
      onSubmit: async (v, m) => {
        const r = await api.post(`/orgs/${orgId}/alop`, v);
        m.close();
        toast('Propunerea a fost salvată și așteaptă viza CFP.');
        if (r.avertisment) toast(r.avertisment, 'error');
        refresh();
      },
    });

  const setariCfp = () =>
    formModal({
      title: 'Persoana cu control financiar preventiv',
      intro: h('p', { class: 'muted' }, 'Doar persoana aleasă acordă sau refuză viza CFP. Dacă nu alegeți pe nimeni, viza o poate acorda oricine din contabilitate.'),
      fields: [{ name: 'cfp_user_id', label: 'Persoana', type: 'select', value: d.cfp?.id ?? '', options: [['', '— oricine din contabilitate —'], ...d.personal.map((p) => [p.id, p.name])] }],
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/alop-setari`, v);
        m.close();
        toast('Am salvat persoana cu CFP.');
        refresh();
      },
    });

  const deFacut = d.dosare.filter((x) => d.de_facut.includes(x.id));
  const blocate = d.dosare.filter((x) => x.blocat);
  const coloane = [
    { label: 'Nr.', render: (x) => h('b', {}, x.cod) },
    { label: 'Obiectul', render: (x) => h('div', { style: { minWidth: '160px' } }, x.obiect, h('div', { class: 'muted small' }, `${x.beneficiar} · ${x.articol}${x.proiect_text ? ` · 🎯 ${x.proiect_text}` : ''}`)) },
    { label: 'Suma', class: 'num', render: (x) => lei(x.lichidat ?? x.suma) },
    { label: 'Starea', render: (x) => h('div', {}, h('span', { class: `badge ${CLS[x.stare]}` }, x.stare_text), x.blocat ? h('div', { class: 'small', style: { color: '#b45309' } }, `⚠️ de ${x.zile_in_stare} zile la ${CINE[x.la_rand]}`) : null) },
  ];
  const an = d.an;

  return h('div', {},
    pageHead('🧾 ALOP și CFP', {
      sub: 'Fiecare cheltuială trece prin angajare, viza CFP, aprobarea directorului, lichidare, ordonanțare și plată. Plata propriu-zisă se face tot prin Trezorerie; aici țineți evidența, documentele și registrul vizelor.',
      actions: [
        h('button', { class: 'btn btn-primary', onclick: propunere }, '+ Propunere de angajare'),
        d.eu.director ? h('button', { class: 'btn', onclick: setariCfp }, '⚙️ Persoana cu CFP') : null,
      ],
    }),
    h('div', { class: 'actions', style: { marginBottom: '12px' } },
      h('button', { class: 'btn btn-sm', onclick: () => { history.replaceState(null, '', `${location.pathname}?an=${an - 1}`); refresh(); } }, '‹'),
      h('b', {}, `Anul ${an}`),
      h('button', { class: 'btn btn-sm', disabled: an >= new Date().getFullYear(), onclick: () => { history.replaceState(null, '', `${location.pathname}?an=${an + 1}`); refresh(); } }, '›'),
      h('span', { class: 'muted small' }, ` · persoana cu CFP: ${d.cfp?.nume || 'oricine din contabilitate'}`),
    ),
    card(`De făcut de dumneavoastră (${deFacut.length})`,
      table([...coloane, { label: '', render: (x) => h('div', { class: 'actions' }, h('button', { class: 'btn btn-sm', onclick: () => deschide(x) }, 'Deschide'), ...butoane(x, null)) }], deFacut, { empty: 'Nimic de făcut acum. 👍' })),
    blocate.length
      ? card(`⚠️ Stau de mai mult de 5 zile (${blocate.length})`, table([...coloane, { label: '', render: (x) => h('button', { class: 'btn btn-sm', onclick: () => deschide(x) }, 'Deschide') }], blocate))
      : null,
    card(`Toate dosarele din ${an} (${d.dosare.length})`, table([...coloane, { label: '', render: (x) => h('button', { class: 'btn btn-sm', onclick: () => deschide(x) }, 'Deschide') }], d.dosare, { onRow: deschide, empty: 'Încă nu există dosare în anul acesta.' })),
    card('Execuția pe articole bugetare',
      table([
        { label: 'Articolul', render: (a) => a.articol },
        { label: 'Angajat', class: 'num', render: (a) => lei(a.angajat) },
        { label: 'Ordonanțat', class: 'num', render: (a) => lei(a.ordonantat) },
        { label: 'Plătit', class: 'num', render: (a) => lei(a.platit) },
        { label: 'Rămas de plătit', class: 'num', render: (a) => lei(a.angajat - a.platit) },
      ], d.pe_articole, { empty: 'Nu există încă angajamente aprobate.' })),
    card('📒 Registrul vizelor CFP',
      h('div', {},
        h('p', { class: 'muted small' }, 'Fiecare viză și fiecare refuz primesc un număr, în ordine, pe an. Registrul se descarcă pentru Excel.'),
        h('p', {}, `Nevizate (așteaptă viza CFP): ${d.nevizate}`),
        h('a', { class: 'btn', href: `/api/orgs/${orgId}/cfp.csv?an=${an}`, download: '' }, `⬇️ Registrul CFP ${an}`))),
  );
}

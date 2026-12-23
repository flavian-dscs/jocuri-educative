// 💸 Plățile (OPME): ordonanțările aprobate se pun în loturi de plăți, verificate (IBAN, CUI, contul de la Trezorerie, codul
// din CAB) înainte de a le introduce în Forexebug. OPME se întocmește, se semnează și se trimite tot în Forexebug.
import { api } from '../api.js';
import { h, card, table, pageHead, toast, formModal } from '../ui.js';

const lei = (b) => `${(b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const CLS = { pregatit: 'warn', trimis: 'info', platit: 'good', anulat: 'bad' };

/** Borderoul lotului, de tipărit și semnat. */
function borderou(l) {
  const w = window.open('', '_blank');
  if (!w) return toast('Permiteți ferestrele noi (pop-up) pentru această pagină, ca să tipăriți borderoul.');
  w.document.write(`<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Lotul de plăți ${l.cod}</title>
<style>body{font:12px/1.4 Arial,sans-serif;margin:24px;color:#000}h1{font-size:16px}table{border-collapse:collapse;width:100%;margin:10px 0}th,td{border:1px solid #444;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}.n{text-align:right;white-space:nowrap}.semn{display:flex;justify-content:space-between;gap:24px;margin-top:40px}.semn div{flex:1;border-top:1px solid #000;padding-top:4px;text-align:center}@media print{button{display:none}}</style></head><body>
<h1>Borderoul plăților · lotul ${esc(l.cod)}</h1>
<p>Sursa: ${esc(l.sursa_text)} · Contul plătitor: ${esc(l.cont)} · Data plății: ${esc(l.data_plata.split('-').reverse().join('.'))}${l.referinta ? ` · În Forexebug: ${esc(l.referinta)}` : ''}</p>
<table><tr><th>Poz.</th><th>Dosarul</th><th>Beneficiarul</th><th>CUI</th><th>IBAN</th><th>Explicația</th><th>Cod / indicator angajament</th><th class="n">Suma</th></tr>
${l.pozitii.map((p) => `<tr><td>${p.pozitie}</td><td>${esc(p.dosar)}</td><td>${esc(p.beneficiar)}</td><td>${esc(p.cui)}</td><td>${esc(p.iban)}</td><td>${esc(p.explicatie)}</td><td>${esc(p.cab_cod)}${p.cab_indicator ? ` / ${esc(p.cab_indicator)}` : ''}</td><td class="n">${lei(p.suma)}</td></tr>`).join('')}
<tr><th colspan="7">Total (${l.pozitii.length} ${l.pozitii.length === 1 ? 'plată' : 'plăți'})</th><th class="n">${lei(l.total)}</th></tr></table>
<p style="font-size:11px">Tabel de lucru pentru introducerea în Forexebug; nu înlocuiește OPME.</p>
<div class="semn"><div>Întocmit (contabilitate)</div><div>Control financiar preventiv</div><div>Ordonator de credite (director)</div></div>
<p><button onclick="print()">Tipărește</button></p></body></html>`);
  w.document.close();
}

export async function opmePagina({ params, refresh }) {
  const orgId = params.orgId;
  const d = await api.get(`/orgs/${orgId}/opme`);
  const alese = new Set();

  const cont = (c) =>
    formModal({
      title: `Contul de la Trezorerie · ${c.nume}`,
      intro: h('p', { class: 'muted' }, 'Contul din care se plătesc cheltuielile de pe această sursă. Lăsați gol ca să-l ștergeți.'),
      fields: [{ name: 'iban', label: 'IBAN-ul școlii', value: c.iban, placeholder: 'RO.. TREZ ....' }],
      onSubmit: async (v, m) => {
        const r = await api.put(`/orgs/${orgId}/opme/conturi`, { sursa: c.sursa, iban: v.iban });
        m.close();
        toast(r.trezorerie === false ? 'Am salvat contul. Atenție: nu pare un cont de Trezorerie (TREZ).' : 'Am salvat contul.');
        refresh();
      },
    });

  const beneficiar = (x) =>
    formModal({
      title: `Beneficiarul · dosarul ${x.cod}`,
      intro: h('p', { class: 'muted' }, `${x.beneficiar}. IBAN-ul și CUI-ul se verifică după cifrele de control.`),
      fields: [
        { name: 'iban', label: 'IBAN-ul beneficiarului', value: x.iban, placeholder: 'RO…' },
        { name: 'cui', label: 'CUI', value: x.cui, placeholder: 'opțional' },
      ],
      onSubmit: async (v, m) => {
        await api.put(`/orgs/${orgId}/opme/dosar/${x.id}`, v);
        m.close();
        toast('Am salvat datele beneficiarului.');
        refresh();
      },
    });

  const lotNou = () => {
    const ids = [...alese];
    if (!ids.length) return toast('Bifați plățile care intră în lot.');
    const xs = d.de_platit.filter((x) => alese.has(x.id));
    const total = xs.reduce((s, x) => s + x.lichidat, 0);
    formModal({
      title: 'Lot nou de plăți',
      intro: h('p', { class: 'muted' }, `${xs.length} ${xs.length === 1 ? 'plată' : 'plăți'}, în total ${lei(total)}. Apoi introduceți lotul în Forexebug (OPME) și treceți aici numărul.`),
      fields: [{ name: 'data_plata', label: 'Data plății', type: 'date', required: true, value: new Date().toISOString().slice(0, 10) }],
      submitLabel: 'Pregătește lotul',
      onSubmit: async (v, m) => {
        const r = await api.post(`/orgs/${orgId}/opme`, { dosare: ids, data_plata: v.data_plata });
        m.close();
        toast(`Lotul ${r.lot.cod} e pregătit.`);
        refresh();
      },
    });
  };

  const stare = (l, actiune) => {
    if (actiune === 'platit')
      return api.post(`/orgs/${orgId}/opme/${l.id}/stare`, { actiune }).then((r) => { toast(r.mesaj); refresh(); }, (e) => toast(e.message, 'error'));
    const trimis = actiune === 'trimis';
    formModal({
      title: trimis ? `Lotul ${l.cod} · trimis în Forexebug` : `Anulez lotul ${l.cod}`,
      fields: [trimis
        ? { name: 'referinta', label: 'Numărul OPME sau al recipisei din Forexebug', required: true }
        : { name: 'motiv', label: 'Motivul anulării', type: 'textarea', rows: 3, required: true }],
      submitLabel: trimis ? 'Salvează' : 'Anulează lotul',
      onSubmit: async (v, m) => {
        const r = await api.post(`/orgs/${orgId}/opme/${l.id}/stare`, { actiune, ...v });
        m.close();
        toast(r.mesaj);
        refresh();
      },
    });
  };

  const libere = d.de_platit.filter((x) => !x.lot);
  return h('div', {},
    pageHead('💸 Plăți (OPME)', {
      sub: 'Ordonanțările aprobate în ALOP se adună în loturi de plăți, verificate înainte de Forexebug: IBAN-ul și CUI-ul beneficiarului, contul școlii de la Trezorerie, codul angajamentului. Ordinul de plată multiplu (OPME) se face, se semnează și se trimite tot în Forexebug.',
      actions: [h('a', { class: 'btn', href: `/scoala/${orgId}/alop`, 'data-link': '' }, '🧾 ALOP și CFP')],
    }),
    card(`De plătit (${libere.length})`,
      h('div', {},
        table([
          d.eu.contabil ? { label: '', render: (x) => h('input', { type: 'checkbox', 'aria-label': `Alege ${x.cod}`, disabled: x.erori.length > 0, onchange: (e) => (e.target.checked ? alese.add(x.id) : alese.delete(x.id)) }) } : null,
          { label: 'Dosarul', render: (x) => h('b', {}, x.cod) },
          { label: 'Beneficiarul', render: (x) => h('div', { style: { minWidth: '150px' } }, x.beneficiar, h('div', { class: 'muted small' }, x.iban || 'fără IBAN'), h('div', { class: 'muted small' }, x.sursa_text)) },
          { label: 'Suma', class: 'num', render: (x) => lei(x.lichidat) },
          { label: 'Verificarea', render: (x) => h('div', { class: 'small' },
            x.erori.length ? x.erori.map((e) => h('div', { style: { color: '#b91c1c' } }, `⛔ ${e}`)) : h('div', { style: { color: '#15803d' } }, '✔ gata de plată'),
            x.atentie.map((a) => h('div', { class: 'muted' }, `⚠️ ${a}`))) },
          d.eu.contabil ? { label: '', render: (x) => h('button', { class: 'btn btn-sm', onclick: () => beneficiar(x) }, '✏️ IBAN / CUI') } : null,
        ].filter(Boolean), libere, { empty: 'Nicio ordonanțare aprobată nu așteaptă plata. 👍' }),
        d.eu.contabil && libere.length ? h('div', { class: 'actions', style: { marginTop: '10px' } },
          h('button', { class: 'btn btn-primary', onclick: lotNou }, '📦 Pregătește lotul cu plățile bifate'),
          h('span', { class: 'muted small' }, 'Un lot are o singură sursă de finanțare (un singur cont plătitor).')) : null)),
    card('Loturile de plăți',
      table([
        { label: 'Lotul', render: (l) => h('b', {}, l.cod) },
        { label: 'Sursa', render: (l) => h('div', { class: 'small' }, l.sursa_text, h('div', { class: 'muted' }, `plata pe ${l.data_plata.split('-').reverse().join('.')}`)) },
        { label: 'Plăți', class: 'num', render: (l) => String(l.pozitii.length) },
        { label: 'Total', class: 'num', render: (l) => lei(l.total) },
        { label: 'Starea', render: (l) => h('div', {}, h('span', { class: `badge ${CLS[l.stare]}` }, l.stare_text), l.referinta ? h('div', { class: 'muted small' }, l.referinta) : null, l.motiv ? h('div', { class: 'muted small' }, l.motiv) : null) },
        { label: '', render: (l) => h('div', { class: 'actions' },
          h('button', { class: 'btn btn-sm', onclick: () => borderou(l) }, '🖨️ Borderou'),
          h('a', { class: 'btn btn-sm', href: `/api/orgs/${orgId}/opme-lot/${l.id}/csv`, download: '' }, '⬇️'),
          d.eu.contabil && l.stare === 'pregatit' ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => stare(l, 'trimis') }, '📤 Trimis în Forexebug') : null,
          d.eu.contabil && l.stare === 'trimis' ? h('button', { class: 'btn btn-sm btn-primary', onclick: () => stare(l, 'platit') }, '✔ Plătit') : null,
          d.eu.contabil && ['pregatit', 'trimis'].includes(l.stare) ? h('button', { class: 'btn btn-sm', onclick: () => stare(l, 'anuleaza') }, '✖') : null) },
      ], d.loturi, { empty: 'Încă nu există loturi în anul acesta.' })),
    card('Conturile școlii la Trezorerie',
      table([
        { label: 'Sursa de finanțare', render: (c) => c.nume },
        { label: 'IBAN', render: (c) => (c.iban ? h('span', {}, c.iban, c.trezorerie === false ? h('div', { class: 'small', style: { color: '#b45309' } }, '⚠️ nu pare un cont de Trezorerie') : null) : h('span', { class: 'muted' }, 'netrecut')) },
        d.eu.contabil ? { label: '', render: (c) => h('button', { class: 'btn btn-sm', onclick: () => cont(c) }, '✏️') } : null,
      ].filter(Boolean), d.conturi)),
  );
}

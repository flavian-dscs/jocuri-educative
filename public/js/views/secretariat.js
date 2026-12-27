// 📒 Registrul de intrări-ieșiri și 📄 adeverințele elevilor (secretariatul și directorul).
// Registrul: numerotare continuă pe an, căutare, anulare cu motiv (nimic nu se șterge), termene, tipărire pe lună sau
// pe an, export pentru Excel. Adeverințele: din lista clasei, cu numărul din registru pus automat și un cod de verificare.
// CNP-ul, data nașterii și domiciliul se scriu doar în fereastra de tipărire: nu se trimit la server.
import { api } from '../api.js';
import { h, card, pageHead, toast, modal, formModal, confirmModal, table, tile } from '../ui.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const zi = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('.') : '');
const dataLunga = (iso) => { const [a, l, z] = iso.slice(0, 10).split('-').map(Number); return `${z} ${LUNI[l - 1]} ${a}`; };
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const TIP = { intrare: '📥 Intrare', iesire: '📤 Ieșire' };

/** Fereastra de tipărire (A4), cu butonul care deschide tipărirea browserului. */
function tipareste(titlu, css, corp) {
  const frame = h('iframe', { class: 'ir-tipar', title: titlu });
  frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${css}</style></head><body>${corp}</body></html>`;
  modal({ title: `🖨️ ${titlu}`, wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

// ---------------------------------------------------------------- registrul
const CSS_REGISTRU = `
  @page { size: A4 landscape; margin: 10mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #111; font-size: 10.5px; margin: 0; }
  h1 { font-size: 16px; margin: 0 0 2px; } .sub { color: #444; margin: 0 0 8px; }
  table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #888; padding: 3px 5px; vertical-align: top; text-align: left; }
  th { background: #eef1f6; font-size: 10px; } td.nr { white-space: nowrap; font-weight: 600; }
  tr.anulat td { color: #777; text-decoration: line-through; } tr.anulat td.stare { text-decoration: none; color: #a00; }
  .nota { margin-top: 8px; color: #555; font-size: 9.5px; }
`;

export function registruHtml(d, scoala, perioada) {
  const rows = [...d.randuri].sort((a, b) => a.nr - b.nr);
  return `<h1>Registrul de intrări-ieșiri</h1><p class="sub">${esc(scoala)} · ${esc(perioada)} · ${rows.length} ${rows.length === 1 ? 'document' : 'documente'}</p>
  <table><tr><th>Nr.</th><th>Data</th><th>Intr./ieș.</th><th>De la / către</th><th>Conținutul pe scurt</th><th>Repartizat</th><th>Termen</th><th>Dosar</th><th>Legături</th><th>Stare</th></tr>
  ${rows.map((r) => `<tr class="${r.anulat_la ? 'anulat' : ''}"><td class="nr">${r.nr}</td><td>${zi(r.data)}</td><td>${r.tip === 'intrare' ? 'Intrare' : 'Ieșire'}</td><td>${esc(r.emitent)}</td><td>${esc(r.continut)}</td>
    <td>${esc(r.repartizat || '')}</td><td>${zi(r.termen)}</td><td>${esc(r.dosar || '')}</td>
    <td>${r.raspuns_la_text ? `răspuns la ${esc(r.raspuns_la_text)}` : ''}${r.raspunsuri.length ? `${r.raspuns_la_text ? '; ' : ''}răspuns: ${esc(r.raspunsuri.join(', '))}` : ''}</td>
    <td class="stare">${r.anulat_la ? `ANULAT: ${esc(r.anulat_motiv)}` : r.rezolvat_la ? 'rezolvat' : ''}</td></tr>`).join('')}
  </table><p class="nota">Tipărit din sKOOLplay pe ${dataLunga(new Date().toISOString())}. Numerele anulate rămân în registru, cu motivul.</p>`;
}

/** Fereastra pentru un rând nou sau pentru modificarea unuia. */
function formRand(orgId, d, rand, laFinal) {
  const nou = !rand;
  const optRasp = [['', '—'], ...d.randuri.filter((r) => !r.anulat_la && (!rand || r.id !== rand.id)).slice(0, 300).map((r) => [r.id, `${r.nr}/${zi(r.data)} · ${r.emitent.slice(0, 40)}`])];
  const optDoc = [['', '—'], ...d.documente.map((x) => [x.id, `${x.titlu} (${x.luna})`])];
  formModal({
    title: nou ? '➕ Înregistrez un document' : `✏️ Modific nr. ${rand.nr}/${zi(rand.data)}`,
    intro: nou ? h('p', { class: 'muted small' }, `Documentul primește numărul ${d.an === Number(d.azi.slice(0, 4)) ? d.urmatorul : 'următor'} din anul datei. Numărul, data și tipul nu se mai schimbă; un număr greșit se anulează.`) : null,
    submitLabel: nou ? 'Înregistrez' : 'Salvează',
    fields: [
      nou ? { row: [
        { name: 'tip', label: 'Documentul', type: 'select', options: [['intrare', '📥 a intrat'], ['iesire', '📤 a ieșit']], value: 'intrare' },
        { name: 'data', label: 'Data', type: 'date', value: d.azi, max: d.azi },
      ] } : null,
      { name: 'emitent', label: 'De la cine vine / către cine pleacă', value: rand?.emitent || '', required: true, placeholder: 'de exemplu: ISJ, Primăria, părintele elevului…' },
      { name: 'continut', label: 'Conținutul pe scurt', type: 'textarea', rows: 2, value: rand?.continut || '', required: true },
      { row: [
        { name: 'repartizat', label: 'Repartizat (cui)', value: rand?.repartizat || '' },
        { name: 'termen', label: 'Termen (opțional)', type: 'date', value: rand?.termen || '' },
        { name: 'dosar', label: 'Dosarul', value: rand?.dosar || '' },
      ] },
      { name: 'raspuns_la', label: 'Răspunde la numărul (opțional)', type: 'select', options: optRasp, value: rand?.raspuns_la || '' },
      { name: 'document_id', label: 'Documentul scanat, din Documentele biroului (opțional)', type: 'select', options: optDoc, value: rand?.document_id || '' },
    ].filter(Boolean),
    onSubmit: async (v, m) => {
      if (nou) {
        const r = await api.post(`/orgs/${orgId}/registru`, v);
        toast(`Înregistrat cu nr. ${r.numar}.`);
      } else {
        await api.put(`/orgs/${orgId}/registru/${rand.id}`, v);
        toast('Rândul a fost modificat.');
      }
      m.close();
      laFinal();
    },
  });
}

export async function registruPagina({ params }) {
  const orgId = params.orgId;
  const info = await api.get(`/orgs/${orgId}`);
  const stare = { an: null, luna: '', tip: '', q: '' };
  const corp = h('div', {});
  let cauta;

  async function incarca() {
    const qs = new URLSearchParams();
    if (stare.an) qs.set('an', stare.an);
    if (stare.luna) qs.set('luna', stare.luna);
    if (stare.tip) qs.set('tip', stare.tip);
    if (stare.q) qs.set('q', stare.q);
    const d = await api.get(`/orgs/${orgId}/registru?${qs}`);
    stare.an = d.an;
    const luni = [...new Set(d.randuri.map((r) => r.data.slice(0, 7)))];
    const intrari = d.randuri.filter((r) => r.tip === 'intrare' && !r.anulat_la).length;
    const iesiri = d.randuri.filter((r) => r.tip === 'iesire' && !r.anulat_la).length;
    const perioada = stare.luna ? numeLuna(stare.luna) : `anul ${d.an}`;
    const filtre = h('div', { class: 'actions reg-filtre' },
      h('label', { class: 'field' }, h('span', {}, 'Anul'), h('select', { onchange: (e) => { stare.an = Number(e.target.value); stare.luna = ''; incarca(); } }, d.ani.map((a) => h('option', { value: a, selected: a === d.an }, a)))),
      h('label', { class: 'field' }, h('span', {}, 'Luna'), h('select', { onchange: (e) => { stare.luna = e.target.value; incarca(); } },
        h('option', { value: '' }, 'tot anul'), luni.concat(stare.luna && !luni.includes(stare.luna) ? [stare.luna] : []).map((l) => h('option', { value: l, selected: l === stare.luna }, numeLuna(l))))),
      h('label', { class: 'field' }, h('span', {}, 'Tipul'), h('select', { onchange: (e) => { stare.tip = e.target.value; incarca(); } },
        [['', 'toate'], ['intrare', 'intrări'], ['iesire', 'ieșiri']].map(([v, t]) => h('option', { value: v, selected: v === stare.tip }, t)))),
      h('label', { class: 'field reg-cauta' }, h('span', {}, 'Caut'), (cauta = h('input', {
        type: 'search', value: stare.q, placeholder: 'număr, emitent, cuvânt, dosar…',
        onkeydown: (e) => { if (e.key === 'Enter') { stare.q = e.target.value.trim(); incarca(); } },
        onsearch: (e) => { stare.q = e.target.value.trim(); incarca(); },
      }))),
    );
    const coloane = [
      { label: 'Nr.', render: (r) => h('b', { class: r.anulat_la ? 'reg-anulat' : '' }, String(r.nr)) },
      { label: 'Data', render: (r) => zi(r.data) },
      { label: '', render: (r) => TIP[r.tip] },
      { label: 'De la / către', render: (r) => h('span', { class: r.anulat_la ? 'reg-anulat' : '' }, r.emitent) },
      { label: 'Conținutul', render: (r) => h('div', {},
        h('span', { class: r.anulat_la ? 'reg-anulat' : '' }, r.continut),
        r.raspuns_la_text ? h('div', { class: 'muted small' }, `↩ răspuns la ${r.raspuns_la_text}`) : null,
        r.raspunsuri.length ? h('div', { class: 'muted small' }, `✉️ răspuns: ${r.raspunsuri.join(', ')}`) : null,
        r.document_id ? h('div', { class: 'small' }, h('a', { href: `/api/orgs/${orgId}/birou/documente/${r.document_id}`, download: '' }, `📎 ${r.document_titlu}`)) : null,
        r.anulat_la ? h('div', { class: 'small reg-motiv' }, `Anulat: ${r.anulat_motiv}`) : null) },
      { label: 'Repartizat · termen · dosar', render: (r) => h('div', { class: 'small' },
        r.repartizat ? h('div', {}, r.repartizat) : null,
        r.termen ? h('div', { class: r.rezolvat_la || r.raspunsuri.length ? 'muted' : r.termen < d.azi ? 'reg-depasit' : '' }, `⏰ ${zi(r.termen)}${r.rezolvat_la ? ' · rezolvat' : ''}`) : null,
        r.dosar ? h('div', { class: 'muted' }, `🗂️ ${r.dosar}`) : null) },
      { label: '', render: (r) => r.anulat_la ? h('span', { class: 'badge bad' }, 'anulat') : h('div', { class: 'actions' },
        h('button', { class: 'btn btn-sm', title: 'Modific', onclick: () => formRand(orgId, d, r, incarca) }, '✏️'),
        r.termen && !r.raspunsuri.length ? h('button', { class: 'btn btn-sm', title: r.rezolvat_la ? 'Redeschid' : 'Rezolvat', onclick: async () => {
          await api.post(`/orgs/${orgId}/registru/${r.id}/rezolvat`, { inapoi: !!r.rezolvat_la });
          incarca();
        } }, r.rezolvat_la ? '↺' : '✔') : null,
        h('button', { class: 'btn btn-sm', title: 'Anulez numărul', onclick: () => formModal({
          title: `🚫 Anulez nr. ${r.nr}/${zi(r.data)}`,
          intro: h('p', { class: 'muted small' }, 'Numărul rămâne în registru, tăiat, cu motivul scris. Nu se mai folosește pentru alt document.'),
          submitLabel: 'Anulez numărul',
          fields: [{ name: 'motiv', label: 'Motivul anulării', required: true, placeholder: 'de exemplu: înregistrat de două ori' }],
          onSubmit: async (v, m) => { await api.post(`/orgs/${orgId}/registru/${r.id}/anuleaza`, v); m.close(); toast('Numărul a fost anulat.'); incarca(); },
        }) }, '🚫')) },
    ];
    corp.replaceChildren(...[
      h('div', { class: 'tiles' },
        tile('Următorul număr', String(d.urmatorul), `în ${d.an}`),
        tile('Intrări', String(intrari), perioada),
        tile('Ieșiri', String(iesiri), perioada),
        tile('Termene', String(d.termene.length), d.termene.some((t) => t.depasit) ? 'unele au trecut' : 'în următoarele 7 zile')),
      d.termene.length
        ? card('⏰ Termene care se apropie', table([
            { label: 'Nr.', render: (t) => t.numar },
            { label: 'De la', render: (t) => t.emitent },
            { label: 'Conținutul', render: (t) => t.continut },
            { label: 'Repartizat', render: (t) => t.repartizat || '—' },
            { label: 'Termen', render: (t) => h('span', { class: t.depasit ? 'reg-depasit' : '' }, `${zi(t.termen)}${t.depasit ? ' (a trecut)' : ''}`) },
          ], d.termene))
        : null,
      card(`Registrul pe ${perioada}`, h('div', {}, filtre, table(coloane, d.randuri, { empty: stare.q || stare.tip || stare.luna ? 'Nimic nu se potrivește căutării.' : 'Niciun document înregistrat încă în acest an.' })),
        [
          h('button', { class: 'btn btn-primary', onclick: () => formRand(orgId, d, null, incarca) }, '➕ Înregistrez un document'),
          h('button', { class: 'btn', onclick: () => tipareste(`Registrul de intrări-ieșiri · ${perioada}`, CSS_REGISTRU, registruHtml(d, info.org.name, perioada)) }, '🖨️ Tipăresc registrul'),
          h('a', { class: 'btn', download: `registru-${stare.luna || d.an}.csv`, href: `/api/orgs/${orgId}/registru.csv?an=${d.an}&luna=${stare.luna}` }, '⬇️ Excel'),
        ]),
      d.poate_start
        ? card('Trecerea de pe registrul de hârtie', h('div', {},
            h('p', { class: 'muted' }, `În ${d.an} nu e încă niciun document înregistrat. Dacă școala a folosit până acum registrul de hârtie, scrieți numărul de la care continuă (acum: ${d.start}). După primul document, numerotarea nu se mai schimbă.`),
            h('button', { class: 'btn', onclick: () => formModal({
              title: `Primul număr din ${d.an}`,
              fields: [{ name: 'start', label: 'Primul număr', type: 'number', min: 1, value: d.start, required: true }],
              onSubmit: async (v, m) => { await api.put(`/orgs/${orgId}/registru/start`, { an: d.an, start: Number(v.start) }); m.close(); toast('Numerotarea a fost stabilită.'); incarca(); },
            }) }, '🔢 Stabilesc primul număr')))
        : null,
    ].filter(Boolean));
    if (stare.q) cauta.focus();
  }

  await incarca();
  return h('div', {},
    pageHead('📒 Registrul de intrări-ieșiri', {
      sub: `${info.org.name}. Un rând pentru fiecare document intrat sau ieșit, cu numerotare continuă pe an. Nimic nu se șterge: un număr greșit se anulează, cu motivul scris.`,
      actions: [h('a', { class: 'btn', href: `/scoala/${orgId}/adeverinte-elevi`, 'data-link': '' }, '📄 Adeverințe pentru elevi')],
    }),
    corp);
}

// ---------------------------------------------------------------- adeverințele
const CSS_ADEV = `
  @page { size: A4; margin: 18mm 20mm; }
  body { font-family: 'Times New Roman', Georgia, serif; color: #111; font-size: 15px; margin: 0; }
  .adev { break-after: page; position: relative; min-height: 250mm; }
  .adev:last-child { break-after: auto; }
  .antet { border-bottom: 1.5px solid #222; padding-bottom: 8px; font-size: 12.5px; line-height: 1.45; }
  .antet b { font-size: 14.5px; }
  .nr { margin-top: 14px; font-size: 13.5px; }
  h1 { text-align: center; letter-spacing: .14em; font-size: 22px; margin: 46px 0 30px; }
  .text p { text-indent: 2.2em; line-height: 1.9; text-align: justify; margin: 0 0 12px; }
  .semn { display: flex; justify-content: space-between; margin-top: 64px; font-size: 14px; }
  .semn div { width: 42%; text-align: center; line-height: 1.6; }
  .ls { text-align: center; margin-top: 4px; font-size: 12px; color: #444; }
  .cod { position: absolute; bottom: 0; left: 0; right: 0; border-top: 1px solid #bbb; padding-top: 6px; font-family: system-ui, sans-serif; font-size: 10px; color: #444; }
  .anulata { color: #a00; font-weight: 700; text-align: center; font-family: system-ui, sans-serif; border: 2px solid #a00; padding: 6px; margin-top: 10px; }
`;

/** Textul final: câmpurile de la tipărire (nesalvate) se pun aici; un câmp lăsat gol devine linie de completat de mână. */
function textFinal(text, extra) {
  return String(text)
    .replace(/\{identificare\}/g, extra.identificare ? `, ${extra.identificare}` : '')
    .replace(/\{domiciliu\}/g, extra.domiciliu || '………………………………………………')
    .replace(/\{(\w+)\}/g, '…………');
}

export function adeverinteHtml(d, extra = {}, origine = location.origin) {
  const s = d.scoala;
  const antet = `<div class="antet"><b>${esc(s.nume)}</b>${s.adresa || s.localitatea ? `<br>${esc([s.adresa, s.localitatea, s.judetul ? `jud. ${s.judetul}` : ''].filter(Boolean).join(', '))}` : ''}${s.telefon || s.email ? `<br>${esc([s.telefon ? `tel. ${s.telefon}` : '', s.email].filter(Boolean).join(' · '))}` : ''}${s.cui ? `<br>CIF ${esc(s.cui)}` : ''}</div>`;
  return d.adeverinte.map((a) => {
    const ex = extra[a.cod] || {};
    const par = textFinal(a.text, ex).split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('');
    return `<section class="adev">${antet}<div class="nr">Nr. ${a.nr} din ${zi(a.data)}</div>
      <h1>ADEVERINȚĂ</h1><div class="text">${par}</div>
      ${a.anulata ? '<div class="anulata">NUMĂR ANULAT ÎN REGISTRU: adeverința nu mai este valabilă.</div>' : ''}
      <div class="semn"><div>Director,<br>${esc(s.director || '')}<br><br>…………………………</div><div>Secretar,<br>${esc(d.secretar || '')}<br><br>…………………………</div></div>
      <div class="ls">L.S.</div>
      <div class="cod">Cod de verificare: <b>${esc(a.cod)}</b> · ${esc(origine.replace(/^https?:\/\//, ''))}/verifica/${esc(a.cod)} (arată școala, numărul și data, fără date despre elev).</div></section>`;
  }).join('');
}

/** Fereastra de tipărire a adeverințelor, cu câmpurile care nu se salvează (CNP, data nașterii, domiciliul). */
function tiparesteAdeverinte(d) {
  const extra = {};
  const cuDomiciliu = d.adeverinte.some((a) => a.text.includes('{domiciliu}'));
  const cuIdent = d.adeverinte.some((a) => a.text.includes('{identificare}'));
  const frame = h('iframe', { class: 'ir-tipar', title: 'Adeverințele' });
  const randeaza = () => { frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Adeverințe</title><style>${CSS_ADEV}</style></head><body>${adeverinteHtml(d, extra)}</body></html>`; };
  const campuri = cuDomiciliu || cuIdent
    ? h('details', { class: 'adev-extra', open: d.adeverinte.length <= 3 },
        h('summary', {}, '✍️ Date de scris doar la tipărire (nu se salvează): data nașterii, CNP, domiciliul'),
        h('p', { class: 'muted small' }, 'Ce scrieți aici apare doar pe foaia tipărită și nu se trimite la server. Un câmp lăsat gol rămâne linie punctată, de completat de mână.'),
        h('div', { class: 'adev-extra-lista' }, d.adeverinte.map((a) => {
          extra[a.cod] = {};
          return h('div', { class: 'adev-extra-rand' }, h('b', {}, `${a.elev} (nr. ${a.nr})`),
            cuIdent ? h('input', { placeholder: 'născut(ă) la …, CNP … (opțional)', oninput: (e) => { extra[a.cod].identificare = e.target.value.trim(); randeaza(); } }) : null,
            cuDomiciliu && a.text.includes('{domiciliu}') ? h('input', { placeholder: 'domiciliul: localitatea, strada…', oninput: (e) => { extra[a.cod].domiciliu = e.target.value.trim(); randeaza(); } }) : null);
        })))
    : null;
  randeaza();
  modal({ title: `🖨️ ${d.adeverinte.length === 1 ? 'Adeverința' : `${d.adeverinte.length} adeverințe`}`, wide: true, body: h('div', {}, campuri, frame),
    actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

function formModel(orgId, m, laFinal) {
  formModal({
    title: `✏️ Textul modelului „${m.titlu}”`,
    wide: true,
    intro: h('div', { class: 'muted small' },
      h('p', {}, 'Puneți textul pe care îl folosește școala acum. Câmpurile între acolade se completează singure:'),
      h('p', {}, '{elevul} = „elevul” sau „eleva”, {inscris} = „înscris” sau „înscrisă”, {elev} = numele, {clasa}, {an_scolar}, {scoala}, {localitatea}, {scop}; la tipărire, fără să se salveze: {identificare} (data nașterii, CNP) și {domiciliu}.'),
      h('p', {}, 'Un rând gol între paragrafe face paragraf nou.')),
    fields: [
      { name: 'titlu', label: 'Titlul modelului (pentru registru)', value: m.titlu, required: true },
      { name: 'text', label: 'Textul adeverinței', type: 'textarea', rows: 9, value: m.text, required: true },
    ],
    onSubmit: async (v, mod) => { await api.put(`/orgs/${orgId}/adeverinte-elevi/modele/${m.cheie}`, v); mod.close(); toast('Modelul a fost salvat.'); laFinal(); },
  });
}

export async function adeverinteElevPagina({ params }) {
  const orgId = params.orgId;
  const corp = h('div', {});
  const ales = new Set();
  let model = 'elev';
  // venit din „💬 Legătura cu părinții”: elevul și scopul din cererea familiei; după emitere, cererea se rezolvă singură
  const q = new URLSearchParams(location.search);
  const dinCerere = { elev: Number(q.get('elev')) || null, scop: q.get('scop') || '', cerere: Number(q.get('cerere')) || null };
  if (dinCerere.elev) ales.add(dinCerere.elev);

  async function incarca() {
    const d = await api.get(`/orgs/${orgId}/adeverinte-elevi`);
    const m0 = () => d.modele.find((x) => x.cheie === model) || d.modele[0];
    const scop = h('input', { value: dinCerere.scop || m0().scop, placeholder: 'de exemplu: medicul de familie, angajator, bursă…' });
    const numar = h('b', {}, String(ales.size));
    const actualizeaza = () => { numar.textContent = String(ales.size); };
    const clase = h('div', { class: 'adev-clase' }, d.clase.map((c) => {
      const boxes = c.elevi.map((e) => h('input', { type: 'checkbox', checked: ales.has(e.id), onchange: (ev) => { ev.target.checked ? ales.add(e.id) : ales.delete(e.id); actualizeaza(); } }));
      return h('details', { class: 'adev-clasa', open: c.elevi.some((e) => e.id === dinCerere.elev && ales.has(e.id)) },
        h('summary', {}, h('b', {}, c.nume), h('span', { class: 'muted small' }, ` · ${c.elevi.length} elevi`),
          h('button', { class: 'btn btn-sm', type: 'button', onclick: (ev) => { ev.preventDefault(); const toti = c.elevi.every((e) => ales.has(e.id)); c.elevi.forEach((e, i) => { toti ? ales.delete(e.id) : ales.add(e.id); boxes[i].checked = !toti; }); actualizeaza(); } }, 'toată clasa')),
        h('div', { class: 'adev-elevi' }, c.elevi.map((e, i) => h('label', { class: 'adev-elev' }, boxes[i], e.nume))));
    }));
    const alegeModel = h('div', { class: 'adev-modele' }, d.modele.map((x) => h('label', { class: `adev-model ${x.cheie === model ? 'activ' : ''}` },
      h('input', { type: 'radio', name: 'model', checked: x.cheie === model, onchange: (ev) => { model = x.cheie; scop.value = x.scop; alegeModel.querySelectorAll('.adev-model').forEach((el) => el.classList.toggle('activ', el.contains(ev.target))); previz.textContent = x.text; } }),
      h('span', {}, h('b', {}, x.titlu), x.schimbat ? h('span', { class: 'muted small' }, ' · textul școlii') : null))));
    const previz = h('div', { class: 'adev-previz' }, m0().text);
    const emite = async () => {
      if (!ales.size) return toast('Alegeți cel puțin un elev.', 'error');
      if (scop.value.trim().length < 3) return toast('Scrieți la ce îi servește adeverința.', 'error');
      const ok = await confirmModal({ title: 'Emit adeverințele?', message: `Se înregistrează ${ales.size} ${ales.size === 1 ? 'adeverință' : 'adeverințe'} în registru, cu numere noi, apoi se deschide tipărirea. Verificați textul înainte de semnare.`, confirmLabel: 'Emit și tipăresc' });
      if (!ok) return;
      const r = await api.post(`/orgs/${orgId}/adeverinte-elevi`, { model, scop: scop.value.trim(), elevi: [...ales] });
      ales.clear();
      toast(`${r.adeverinte.length === 1 ? `Adeverința are nr. ${r.adeverinte[0].numar}` : `Numerele ${r.adeverinte[0].nr}–${r.adeverinte.at(-1).nr}`}.`);
      const aCererii = dinCerere.cerere && r.adeverinte.find((a) => a.student_id === dinCerere.elev);
      if (aCererii) {
        api.put(`/orgs/${orgId}/cereri/${dinCerere.cerere}`, { stare: 'rezolvata', raspuns: `Adeverința nr. ${aCererii.numar} este gata. O puteți ridica de la secretariat.`, adeverinta_id: aCererii.id })
          .then(() => toast('Cererea familiei e rezolvată: părintele a aflat că poate ridica adeverința.'))
          .catch((ex) => toast(ex.message, 'error'));
        dinCerere.cerere = null;
        dinCerere.scop = '';
      }
      tiparesteAdeverinte(r);
      incarca();
    };
    corp.replaceChildren(...[
      card('1. Modelul', h('div', {}, alegeModel, previz,
        h('div', { class: 'actions' },
          h('button', { class: 'btn btn-sm', onclick: () => formModel(orgId, m0(), incarca) }, '✏️ Pun textul școlii'),
          m0().schimbat ? h('button', { class: 'btn btn-sm', onclick: async () => { await api.put(`/orgs/${orgId}/adeverinte-elevi/modele/${model}`, { implicit: true }); toast('Am readus textul inițial.'); incarca(); } }, '↺ Textul inițial') : null),
        h('p', { class: 'muted small' }, 'Modelele sunt ale aplicației, nu formulare oficiale. Dacă școala folosește alt text, îl puneți o singură dată și rămâne.'))),
      card('2. Elevii', d.clase.length ? clase : h('div', { class: 'empty' }, 'Școala nu are încă elevi în clase.')),
      card('3. Scopul și emiterea', h('div', {},
        h('label', { class: 'field' }, h('span', {}, 'Se eliberează pentru a-i servi la…'), scop),
        h('div', { class: 'actions' }, h('span', {}, 'Elevi aleși: ', numar), h('button', { class: 'btn btn-primary', onclick: emite }, '🖨️ Emit și tipăresc')),
        h('p', { class: 'muted small' }, 'Fiecare adeverință primește singură numărul din registru (ieșire) și un cod de verificare. Data nașterii, CNP-ul și domiciliul le scrieți în fereastra de tipărire: nu se salvează.'))),
      card('Adeverințe emise recent', table([
        { label: 'Nr.', render: (a) => h('b', { class: a.anulata ? 'reg-anulat' : '' }, a.numar) },
        { label: 'Elevul', render: (a) => `${a.elev} (${a.clasa})` },
        { label: 'Adeverința', render: (a) => h('div', {}, a.titlu, h('div', { class: 'muted small' }, a.scop)) },
        { label: 'Cod', render: (a) => h('code', {}, a.cod) },
        { label: '', render: (a) => a.anulata ? h('span', { class: 'badge bad' }, 'anulată') : h('button', { class: 'btn btn-sm', onclick: async () => tiparesteAdeverinte(await api.get(`/orgs/${orgId}/adeverinte-elevi/${a.id}`)) }, '🖨️ Retipăresc') },
      ], d.emise, { empty: 'Nicio adeverință emisă încă.' })),
    ].filter(Boolean));
  }

  await incarca();
  return h('div', {},
    pageHead('📄 Adeverințe pentru elevi', {
      sub: 'Alegeți modelul, elevii și scopul: numărul din registru, data, clasa și datele școlii se pun singure. Se semnează și se ștampilează de mână, ca acum.',
      actions: [h('a', { class: 'btn', href: `/scoala/${orgId}/registru`, 'data-link': '' }, '📒 Registrul de intrări-ieșiri')],
    }),
    corp);
}


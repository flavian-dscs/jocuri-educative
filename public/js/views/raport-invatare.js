// 🧭 Raportul învățării, pentru director (consiliul de administrație și inspectorat) și, pentru clasa lui, învățătorul.
// Aceeași foaie se vede pe ecran și se tipărește: antetul școlii, numărul din registru, secțiunile, măsurile și semnătura.
// Forma pentru inspectorat nu are numele învățătorilor, iar orice grup de 1–4 copii apare „sub 5”.
import { api } from '../api.js';
import { h, card, pageHead, toast, modal } from '../ui.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const zi = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('.') : '');
const pct = (v) => (v == null ? '—' : `${v}%`);
const nr = (v) => (v == null ? '—' : String(v));
const CAL = [['FB', 'Foarte bine'], ['B', 'Bine'], ['S', 'Suficient'], ['I', 'Insuficient']];
const EN_NIV = [['formata', 'formată'], ['in_curs', 'în curs'], ['de_exersat', 'de exersat']];

/** Bara pe calificative (sau pe niveluri): lățimea după număr; „sub 5” primește o lățime mică, fără cifră. */
function bara(d, chei) {
  if (!d) return '—';
  // „sub 5” primește cam o optime din bară, cât să se citească eticheta
  const numere = chei.reduce((t, [k]) => t + (typeof d[k] === 'number' ? d[k] : 0), 0);
  const val = (v) => (typeof v === 'number' ? v : v ? Math.max(2, Math.round(numere / 7)) : 0);
  const tot = chei.reduce((t, [k]) => t + val(d[k]), 0);
  if (!tot) return '<span class="ri-gol">—</span>';
  return `<div class="ri-bara">${chei.map(([k, et]) => (val(d[k]) ? `<span class="ri-${k}" style="width:${(100 * val(d[k])) / tot}%" title="${esc(et)}: ${esc(d[k])}">${esc(k.length <= 2 ? `${k} ${d[k]}` : d[k])}</span>` : '')).join('')}</div>`;
}

/** Foaia raportului (HTML), aceeași pe ecran și la tipărire. */
export function foaieRaport(r, { masuri, numar } = {}) {
  const s = r.scoala;
  const sectiune = (titlu, corp) => `<section class="ri-sec"><h2>${esc(titlu)}</h2>${corp}</section>`;
  const tabel = (cap, randuri, gol) => (randuri.length ? `<table class="ri-t"><thead><tr>${cap.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${randuri.join('')}</tbody></table>` : `<p class="ri-gol">${esc(gol)}</p>`);
  const out = [];
  out.push(`<header class="ri-antet"><b>${esc(s.nume)}</b>${s.adresa || s.localitatea ? `<br>${esc([s.adresa, s.localitatea, s.judetul ? `jud. ${s.judetul}` : ''].filter(Boolean).join(', '))}` : ''}${s.telefon || s.email ? `<br>${esc([s.telefon ? `tel. ${s.telefon}` : '', s.email].filter(Boolean).join(' · '))}` : ''}</header>`);
  out.push(`<p class="ri-nr">Nr. ${numar ? esc(numar.replace('/', ' din ')) : '………… din ……………'}</p>`);
  out.push(`<h1>Raportul învățării</h1><p class="ri-sub">${esc(r.perioada.nume)} (${zi(r.perioada.de)} – ${zi(r.perioada.pana)}) · forma ${esc(r.forma_nume)}${r.doar_clasele_mele ? ' · doar clasele mele' : ''}</p>`);
  if (r.forma === 'inspectorat') out.push(`<p class="ri-nota">Fără nume de copii și de cadre didactice. Orice grup de 1–4 copii apare „sub 5”, ca să nu poată fi recunoscut nimeni.</p>`);

  // 1. pe scurt
  out.push(sectiune('1. Pe scurt', `<div class="ri-cifre">${r.pe_scurt.map((x) => `<div class="ri-cifra"><b>${esc(x.cifra)}${x.din != null ? ` <small>din ${esc(x.din)}</small>` : ''}</b><span>${esc(x.eticheta)}</span><p>${esc(x.sens)}</p></div>`).join('')}</div>`));

  // 2. pe clase și materii
  const rf = r.pe_clase.flatMap((c) => c.finale.map((f) => `<tr><td>${esc(c.clasa)}${c.invatator ? `<div class="ri-mic">${esc(c.invatator)}</div>` : ''}</td><td>${esc(f.materie)}<div class="ri-mic">${zi(f.zi)}</div></td><td class="ri-n">${esc(f.prezenti)}</td><td class="ri-n">${pct(f.media)}</td><td class="ri-bc">${bara(f.distributie, CAL)}${f.doar_propuse ? `<div class="ri-mic">propuse; ${esc(f.neconfirmate)} neconfirmate încă</div>` : ''}</td><td class="ri-bc">${f.initiala ? `${bara(f.initiala.distributie, CAL)}<div class="ri-mic">media ${pct(f.initiala.media)}; ${esc(f.initiala.au_urcat)} din ${esc(f.initiala.comparati)} au urcat un calificativ</div>` : '<span class="ri-mic">nu a fost dată</span>'}</td></tr>`));
  const ri0 = r.pe_clase.flatMap((c) => (c.initiale || []).map((f) => `<tr><td>${esc(c.clasa)}${c.invatator ? `<div class="ri-mic">${esc(c.invatator)}</div>` : ''}</td><td>${esc(f.materie)}<div class="ri-mic">${zi(f.zi)}</div></td><td class="ri-n">${esc(f.prezenti)}</td><td class="ri-n">${pct(f.media)}</td><td class="ri-bc">${bara(f.distributie, CAL)}${f.doar_propuse ? `<div class="ri-mic">propuse; ${esc(f.neconfirmate)} neconfirmate încă</div>` : ''}</td></tr>`));
  const rt = r.pe_clase.map((c) => `<tr><td>${esc(c.clasa)}</td><td class="ri-n">${c.teste.teste}</td><td class="ri-n">${esc(c.teste.lucrari)}</td><td class="ri-bc">${bara(c.teste.distributie, CAL)}</td></tr>`);
  out.push(sectiune('2. Pe clase și materii',
    `${ri0.length ? `<h3>Evaluarea inițială (din materia anului trecut)</h3>${tabel(['Clasa', 'Materia', 'Prezenți', 'Media', 'Calificativele'], ri0, '')}` : ''}
     <h3>Evaluarea finală</h3>${tabel(['Clasa', 'Materia', 'Prezenți', 'Media', 'Calificativele', 'La evaluarea inițială'], rf, 'Evaluarea finală nu a fost dată în această perioadă.')}
     <h3>Testele de unitate</h3>${tabel(['Clasa', 'Teste', 'Lucrări', 'Calificativele (confirmate sau propuse)'], rt, 'Nicio clasă.')}`));

  // 3. competențele
  out.push(sectiune('3. Competențele cele mai slabe',
    `<p class="ri-mic">Din ${esc(r.competente.sursa)}. Lângă fiecare: ce s-a făcut la clasă în perioadă (ore remediale, teme) și lecțiile recomandate.</p>
     ${tabel(['Clasa', 'Materia', 'Competența', 'Punctaj', 'Ce se face'], r.competente.lista.map((x) => `<tr><td>${esc(x.clasa)}</td><td>${esc(x.materie)}</td><td>${x.cod ? `<b>${esc(x.cod)}</b> ` : ''}${esc(x.text)}</td><td class="ri-n">${pct(x.procent)}</td><td class="ri-mic">${x.ore_remediale} ore remediale, ${x.teme} teme${x.lectii.length ? `<br>Lecții: ${esc(x.lectii.slice(0, 3).join('; '))}` : ''}</td></tr>`), 'Nu sunt încă destule date.')}`));

  // 4. Evaluarea Națională
  out.push(sectiune('4. Evaluarea Națională', r.en
    ? r.en.niveluri.map((nv) => `<h3>${esc(nv.nume.charAt(0).toUpperCase() + nv.nume.slice(1))}</h3>${tabel(['Proba', 'Evaluați', 'Media', 'Niveluri', 'Ariile cele mai slabe'], nv.probe.map((p) => `<tr><td>${esc(p.nume)}</td><td class="ri-n">${esc(p.evaluati)}</td><td class="ri-n">${pct(p.media)}</td><td class="ri-bc">${bara(p.distributie, EN_NIV)}</td><td class="ri-mic">${esc([...p.arii].sort((a, b) => a.procent - b.procent).slice(0, 2).map((a) => `${a.nume} (${a.procent}%)`).join('; '))}</td></tr>`), '')}
        ${nv.pii ? `<p class="ri-mic">Planuri individualizate: ${esc(nv.pii.facute)} făcute, ${esc(nv.pii.finale)} finalizate, ${esc(nv.pii.informati)} părinți informați.</p>` : ''}
        ${r.en.plan?.[nv.grade] ? `<p class="ri-mic"><b>Planul de acțiune al școlii:</b> ${esc(r.en.plan[nv.grade])}</p>` : ''}`).join('')
    : '<p class="ri-gol">Rezultatele Evaluării Naționale nu sunt încă trecute (proba e în mai).</p>'));

  // 5. învățarea remedială
  const mat = Object.entries(r.remediere.materii);
  out.push(sectiune('5. Învățarea remedială', tabel(['Clasa', 'Elevi', 'În grupe', 'PII', 'Ore', 'Prezență', ...mat.map(([, n]) => `Progres ${n}`)],
    r.remediere.clase.map((c) => `<tr><td>${esc(c.clasa)}</td><td class="ri-n">${c.elevi}</td><td class="ri-n">${esc(c.in_grupe)}</td><td class="ri-n">${esc(c.pii)}</td><td class="ri-n">${c.sedinte}</td><td class="ri-n">${pct(c.prezenta)}</td>${mat.map(([m]) => { const p = c.progres[m]; return `<td class="ri-mic">${p ? `${p.de_la}% → ${p.la}%<br>${esc(p.au_crescut)} din ${esc(p.din)} au crescut` : '—'}</td>`; }).join('')}</tr>`), 'Nicio clasă.')));

  // 6. activitatea cadrelor didactice (forma internă)
  let k = 6;
  if (r.profesori) {
    out.push(sectiune(`${k++}. Activitatea cadrelor didactice`, `<p class="ri-mic">Cifre de activitate din aplicație (la fel ca în adeverința de activitate), nu o notă. Ordinea e alfabetică.</p>
      ${tabel(['Numele', 'Lecții și jocuri', 'Teste', 'Teme', 'Ore remediale', 'Evaluări inițiale și finale'], r.profesori.map((p) => `<tr><td>${esc(p.nume)}</td><td class="ri-n">${p.lectii}</td><td class="ri-n">${p.teste}</td><td class="ri-n">${p.teme}</td><td class="ri-n">${p.ore_remediale}</td><td class="ri-n">${p.evaluari_finale}</td></tr>`), 'Nicio activitate în perioadă.')}`));
  }
  // 7. măsurile
  const text = masuri ?? r.masuri.text ?? r.masuri.ciorna;
  out.push(sectiune(`${k}. Măsurile propuse`, `<ol class="ri-masuri">${text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => `<li>${esc(l.replace(/^[-•\d.)\s]+/, ''))}</li>`).join('')}</ol>`));
  out.push(`<div class="ri-semn"><div>Data: ${zi(new Date().toISOString())}</div><div>Director,<br>${esc(r.director)}<br><br>…………………………</div></div>`);
  return out.join('\n');
}

const CSS_FOAIE = `
  .ri-foaie { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #111; font-size: 13px; line-height: 1.4; }
  .ri-antet { border-bottom: 1.5px solid #222; padding-bottom: 6px; font-size: 12px; } .ri-antet b { font-size: 14px; }
  .ri-nr { margin: 8px 0 0; font-size: 12px; }
  .ri-foaie h1 { text-align: center; font-size: 20px; margin: 18px 0 2px; } .ri-sub { text-align: center; color: #444; margin: 0 0 10px; }
  .ri-nota { background: #f3f6fb; border-radius: 8px; padding: 6px 10px; font-size: 12px; }
  .ri-sec { margin-top: 14px; break-inside: auto; } .ri-sec h2 { font-size: 15px; border-bottom: 1px solid #ccd; padding-bottom: 3px; margin: 0 0 6px; } .ri-sec h3 { font-size: 13px; margin: 10px 0 4px; }
  .ri-cifre { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .ri-cifra { border: 1px solid #ccd; border-radius: 10px; padding: 8px; } .ri-cifra b { font-size: 22px; display: block; } .ri-cifra small { font-size: 12px; color: #555; font-weight: 400; }
  .ri-cifra span { font-weight: 600; font-size: 12px; } .ri-cifra p { margin: 4px 0 0; font-size: 11.5px; color: #333; }
  .ri-t { width: 100%; border-collapse: collapse; font-size: 12px; } .ri-t th, .ri-t td { border: 1px solid #bbc; padding: 4px 6px; text-align: left; vertical-align: top; }
  .ri-t th { background: #eef1f6; font-size: 11px; } .ri-n { text-align: right; white-space: nowrap; } .ri-bc { min-width: 150px; }
  .ri-mic { font-size: 11px; color: #444; } .ri-gol { color: #666; font-style: italic; }
  .ri-bara { display: flex; height: 18px; border-radius: 5px; overflow: hidden; font-size: 10px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ri-bara span { display: flex; align-items: center; justify-content: center; color: #fff; white-space: nowrap; overflow: hidden; }
  .ri-FB, .ri-formata { background: #1b8a4b; } .ri-B { background: #4f9dde; } .ri-S, .ri-in_curs { background: #e0a526; } .ri-I, .ri-de_exersat { background: #d0463b; }
  .ri-masuri { margin: 0; padding-left: 20px; } .ri-masuri li { margin-bottom: 4px; }
  .ri-semn { display: flex; justify-content: space-between; margin-top: 28px; } .ri-semn div:last-child { text-align: center; width: 40%; }
  @media (max-width: 640px) { .ri-cifre { grid-template-columns: 1fr; } }
`;

export async function raportInvatarePagina({ params }) {
  const orgId = params.orgId;
  const stare = { perioada: '', forma: 'intern', masuri: null };
  const corp = h('div', {});
  if (!document.getElementById('ri-stil')) document.head.append(h('style', { id: 'ri-stil' }, CSS_FOAIE));

  async function incarca() {
    const qs = new URLSearchParams({ perioada: stare.perioada, forma: stare.forma });
    const r = await api.get(`/orgs/${orgId}/raport-invatare?${qs}`);
    stare.perioada = r.perioada.id;
    stare.masuri = r.masuri.text;
    const foaie = h('div', { class: 'ri-foaie card' });
    const deseneaza = () => { foaie.innerHTML = foaieRaport(r, { masuri: stare.masuri, numar: r.numar }); };
    deseneaza();
    const tipareste = () => {
      const frame = h('iframe', { class: 'ir-tipar', title: 'Raportul învățării' });
      frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Raportul învățării</title><style>@page { size: A4; margin: 14mm; } body { margin: 0; } .ri-foaie.card { border: 0; padding: 0; box-shadow: none; } ${CSS_FOAIE}</style></head><body><div class="ri-foaie card">${foaieRaport(r, { masuri: stare.masuri, numar: r.numar })}</div></body></html>`;
      modal({ title: '🖨️ Raportul învățării', wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
    };
    const zona = h('textarea', { class: 'ri-text', rows: 8, oninput: (e) => { stare.masuri = e.target.value; deseneaza(); } });
    zona.value = stare.masuri ?? r.masuri.ciorna;
    corp.replaceChildren(...[
      h('div', { class: 'actions ri-alegeri' },
        h('label', { class: 'field' }, h('span', {}, 'Perioada'), h('select', { onchange: (e) => { stare.perioada = e.target.value; incarca(); } },
          r.perioade.map((p) => h('option', { value: p.id, selected: p.id === r.perioada.id }, p.nume)))),
        r.poate_edita ? h('label', { class: 'field' }, h('span', {}, 'Forma'), h('select', { onchange: (e) => { stare.forma = e.target.value; incarca(); } },
          h('option', { value: 'intern', selected: stare.forma === 'intern' }, 'Pentru consiliul de administrație'),
          h('option', { value: 'inspectorat', selected: stare.forma === 'inspectorat' }, 'Pentru inspectorat (fără nume)'))) : null,
        h('button', { class: 'btn btn-primary', onclick: tipareste }, '🖨️ Tipăresc raportul'),
        h('a', { class: 'btn', download: `raportul-invatarii-${r.perioada.id}.csv`, href: `/api/orgs/${orgId}/raport-invatare.csv?${qs}` }, '⬇️ Excel'),
        r.poate_edita ? h('button', { class: 'btn', onclick: async () => {
          const x = await api.post(`/orgs/${orgId}/raport-invatare/numar`, { perioada: r.perioada.id, forma: r.forma });
          toast(x.nou ? `Raportul a primit nr. ${x.numar} în registru.` : `Raportul are deja nr. ${x.numar}.`);
          incarca();
        } }, r.numar ? `📒 Nr. ${r.numar}` : '📒 Iau număr din registru') : null),
      r.poate_edita
        ? card('Măsurile propuse (le rescrieți)', h('div', {},
            h('p', { class: 'muted small' }, 'Ciorna e făcută după reguli fixe din secțiunile raportului. Scrieți câte o măsură pe rând; foaia de mai jos se schimbă pe loc.'),
            zona,
            h('div', { class: 'actions' },
              h('button', { class: 'btn btn-primary', onclick: async () => { const x = await api.put(`/orgs/${orgId}/raport-invatare/masuri`, { perioada: r.perioada.id, text: zona.value }); stare.masuri = x.text; toast('Măsurile au fost salvate.'); } }, '💾 Salvez măsurile'),
              h('button', { class: 'btn', onclick: async () => { await api.put(`/orgs/${orgId}/raport-invatare/masuri`, { perioada: r.perioada.id, text: '' }); stare.masuri = null; zona.value = r.masuri.ciorna; deseneaza(); toast('Am readus ciorna.'); } }, '↺ Readuc ciorna'))))
        : null,
      foaie,
    ].filter(Boolean));
  }

  await incarca();
  return h('div', {},
    pageHead('🧭 Raportul învățării', {
      sub: 'Alegeți perioada: raportul adună evaluarea finală, testele de unitate, exercițiile, învățarea remedială și Evaluarea Națională. Forma pentru consiliul de administrație are numele claselor și ale învățătorilor; forma pentru inspectorat nu are nume, iar grupurile sub 5 copii apar „sub 5”.',
    }),
    corp);
}

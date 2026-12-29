// 📅 Planificarea calendaristică: pentru fiecare materie a clasei, propunerea aplicației (unitățile din programă, competențele,
// conținuturile, orele și săptămânile din calendarul anului școlar), pe care învățătorul o schimbă, o salvează, o tipărește
// sau o descarcă pentru Excel.
import { api } from '../api.js';
import { h, card, pageHead, toast, confirmModal, fmtDateTime } from '../ui.js';
import { tiparit } from './evaluare-nationala.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LUNI = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.'];
const zi = (s) => `${Number(s.slice(8, 10))} ${LUNI[Number(s.slice(5, 7)) - 1]}`;
const ziScurt = (s) => `${s.slice(8, 10)}.${s.slice(5, 7)}`;
const perioada = (a, b) => (a.slice(5, 7) === b.slice(5, 7) ? `${Number(a.slice(8, 10))}–${zi(b)}` : `${zi(a)} – ${zi(b)}`);
const STARE = { propunere: ['Propunerea aplicației', ''], ciorna: ['Ciornă salvată', 'warn'], finala: ['✅ Finală', 'good'] };
const ore = (n) => `${n} ${n === 1 ? 'oră' : 'ore'}`;
const eticSapt = (s) => `S${s.nr} · ${perioada(s.luni, s.vineri)}${s.modul ? ` · modulul ${s.modul}` : ''}`;

// aceeași așezare ca pe server: orele merg la rând în săptămânile de cursuri, fără cele speciale
function aseaza(randuri, oreSapt, sapt) {
  const libere = sapt.filter((s) => !s.speciala);
  let ora = 0;
  return randuri.map((r) => {
    const n = Math.max(0, Number(r.ore) || 0);
    if (!n || !oreSapt) return null;
    const a = Math.floor(ora / oreSapt);
    const b = Math.floor((ora + n - 1) / oreSapt);
    ora += n;
    const sa = libere[a];
    const sb = libere[Math.min(b, libere.length - 1)];
    return sa ? { de: sa.nr, pana: sb.nr, luni: sa.luni, vineri: sb.vineri, module: [...new Set(libere.slice(a, b + 1).map((s) => s.modul))].filter(Boolean), peste: b >= libere.length } : { peste: true };
  });
}
const textSapt = (x) => (!x ? '—' : x.de == null ? 'după sfârșitul anului' : x.de === x.pana ? `S${x.de}` : `S${x.de}–S${x.pana}`);

export async function planificarePagina({ params }) {
  const root = h('div', {});
  const base = `/classes/${params.id}`;
  const q = new URLSearchParams(location.search);
  let materie = q.get('m') || null;

  async function deseneaza() {
    if (materie) return editor();
    let d;
    try {
      d = await api.get(`${base}/planificare`);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const head = pageHead('📅 Planificarea calendaristică', {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Planificarea calendaristică' }],
      sub: `${d.clasa}, anul școlar ${d.an}: pentru fiecare materie, aplicația propune planificarea după programă și calendarul anului (${d.saptamani.length} de săptămâni de cursuri). O schimbați cum doriți, apoi o tipăriți sau o descărcați pentru Excel.`,
    });
    root.replaceChildren(...[head, avertMobila(d), setariCard(d), card('Materiile clasei', h('div', { class: 'pl-materii' }, d.materii.map((m) => {
      const [et, cls] = STARE[m.stare || 'propunere'];
      return h('button', { type: 'button', class: 'pl-materie', onclick: () => { materie = m.materie; history.replaceState(null, '', `?m=${m.materie}`); deseneaza(); } },
        h('span', { class: 'pl-materie-nume' }, m.disciplina),
        h('span', { class: 'muted small' }, `${m.ore_sapt ?? m.ore_pe_saptamana ? ore(m.ore_sapt ?? m.ore_pe_saptamana) + ' pe săptămână' : 'fără ore în planul-cadru'} · ${m.unitati} unități · ${m.lectii} lecții în aplicație`),
        h('span', { class: `badge ${cls}` }, et, m.actualizat ? ` · ${fmtDateTime(m.actualizat)}` : ''));
    }))),
    h('p', { class: 'muted small' }, 'Coloanele sunt cele obișnuite ale planificării calendaristice (unitatea de învățare, competențele specifice, conținuturile, numărul de ore, săptămâna, observațiile). Nu e un formular oficial: dacă școala sau comisia metodică cere altă formă, folosiți descărcarea pentru Excel.')].filter(Boolean));
  }

  function avertMobila(d) {
    return d.mobila_aleasa ? null : h('p', { class: 'notice' }, 'Școala nu a ales încă săptămâna vacanței intersemestriale (o alege directorul, în calendarul de pe pagina școlii). Până atunci, am socotit-o în prima săptămână posibilă; săptămânile se mută singure după alegere.');
  }

  function setariCard(d) {
    const optiuni = (ales) => [h('option', { value: '' }, '— nealeasă —'), ...d.saptamani.map((s) => h('option', { value: s.luni, selected: s.luni === ales }, eticSapt(s)))];
    const sa = h('select', {}, optiuni(d.setari.scoala_altfel));
    const sv = h('select', {}, optiuni(d.setari.saptamana_verde));
    return card('🗓️ Săptămânile fără ore obișnuite', h('form', { class: 'stack', onsubmit: async (e) => {
      e.preventDefault();
      try {
        await api.put(`${base}/planificare-setari`, { an: d.an, scoala_altfel: sa.value || null, saptamana_verde: sv.value || null });
        toast('Salvat. Săptămânile din planificări s-au mutat.');
        deseneaza();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    } },
      h('p', { class: 'muted small' }, `Alegeți săptămânile programelor „Școala altfel” și „Săptămâna verde”, cum le-a stabilit școala: în ele nu se planifică ore. Rămân ${d.disponibile} săptămâni cu ore.`),
      h('div', { class: 'pl-setari' },
        h('label', { class: 'field' }, h('span', {}, 'Școala altfel'), sa),
        h('label', { class: 'field' }, h('span', {}, 'Săptămâna verde'), sv)),
      h('div', {}, h('button', { class: 'btn', type: 'submit' }, '💾 Salvează săptămânile'))));
  }

  // ------------------------------------------------------------ editorul unei materii
  async function editor() {
    let d;
    try {
      d = await api.get(`${base}/planificare/${encodeURIComponent(materie)}`);
    } catch (ex) {
      if (ex.status === 403 && !root.childNodes.length) throw ex; // prima deschidere, fără drept: pagina „🔒 Nu aveți acces”
      return root.replaceChildren(h('div', { class: 'form-error' }, ex.message));
    }
    const inapoi = () => { materie = null; history.replaceState(null, '', location.pathname); deseneaza(); };
    let randuri = d.randuri.map(({ sapt, ...r }) => ({ ...r }));
    const oreSapt = h('input', { type: 'number', min: 1, max: 10, value: d.ore_sapt || 1, class: 'pl-ore-sapt' });
    const rezumat = h('p', { class: 'pl-rezumat' });
    const corp = h('tbody', {});
    const err = h('div', { class: 'form-error' });

    const total = () => randuri.reduce((a, r) => a + (Number(r.ore) || 0), 0);
    function actualizeaza() {
      const os = Number(oreSapt.value) || 0;
      const disp = os * d.disponibile;
      const t = total();
      const dif = disp - t;
      rezumat.replaceChildren(
        h('b', {}, `${ore(t)} planificate`), ` din ${ore(disp)} disponibile (${os} pe săptămână × ${d.disponibile} săptămâni cu ore). `,
        dif === 0 ? h('span', { class: 'badge good' }, '✓ se potrivește') : h('span', { class: 'badge warn' }, dif > 0 ? `mai sunt ${ore(dif)} de repartizat` : `${ore(-dif)} peste anul școlar`));
      const sapt = aseaza(randuri, os, d.saptamani);
      corp.querySelectorAll('[data-sapt]').forEach((td) => {
        const x = sapt[Number(td.dataset.sapt)];
        td.replaceChildren(...[h('b', {}, textSapt(x)), x?.luni ? h('div', { class: 'muted small' }, perioada(x.luni, x.vineri)) : null, x?.module?.length ? h('div', { class: 'muted small' }, `modulul ${x.module.join('–')}`) : null,
          x && d.saptamana_acum && x.de <= d.saptamana_acum && d.saptamana_acum <= x.pana ? h('div', { class: 'pl-acum' }, '📍 acum') : null].filter(Boolean));
      });
    }

    function desenRanduri() {
      corp.replaceChildren(...randuri.map((r, i) => {
        const camp = (cheie, el) => { el.value = r[cheie] ?? ''; el.oninput = () => { r[cheie] = el.type === 'number' ? Number(el.value) : el.value; if (cheie === 'ore') actualizeaza(); }; return el; };
        const muta = (k) => { const j = i + k; if (j < 0 || j >= randuri.length) return; [randuri[i], randuri[j]] = [randuri[j], randuri[i]]; desenRanduri(); };
        return h('tr', { class: r.tip === 'recap' ? 'pl-recap' : '' },
          h('td', { class: 'pl-nr' }, String(i + 1)),
          h('td', {}, camp('titlu', h('textarea', { rows: 3, maxlength: 200, 'aria-label': 'Unitatea de învățare' }))),
          h('td', {}, camp('competente', h('textarea', { rows: 3, maxlength: 300, 'aria-label': 'Competențe specifice', placeholder: 'de ex. 1.1' }))),
          h('td', {}, camp('continuturi', h('textarea', { rows: 3, maxlength: 3000, 'aria-label': 'Conținuturi' }))),
          h('td', {}, camp('ore', h('input', { type: 'number', min: 0, max: 300, class: 'pl-ore', 'aria-label': 'Numărul de ore' }))),
          h('td', { 'data-sapt': String(i), class: 'pl-sapt' }),
          h('td', {}, camp('observatii', h('textarea', { rows: 3, maxlength: 500, 'aria-label': 'Observații' }))),
          h('td', { class: 'pl-act' },
            h('button', { type: 'button', class: 'btn btn-sm', title: 'Mai sus', 'aria-label': 'Mută mai sus', onclick: () => muta(-1) }, '↑'),
            h('button', { type: 'button', class: 'btn btn-sm', title: 'Mai jos', 'aria-label': 'Mută mai jos', onclick: () => muta(1) }, '↓'),
            h('button', { type: 'button', class: 'btn btn-sm', title: 'Șterge rândul', 'aria-label': 'Șterge rândul', onclick: () => { randuri.splice(i, 1); desenRanduri(); } }, '🗑')));
      }));
      actualizeaza();
    }
    oreSapt.oninput = actualizeaza;

    async function salveaza(stare) {
      err.textContent = '';
      try {
        d = await api.put(`${base}/planificare/${encodeURIComponent(materie)}`, { an: d.an, ore_sapt: Number(oreSapt.value), stare, randuri });
        toast(stare === 'finala' ? 'Planificarea e salvată ca finală.' : 'Ciorna e salvată.');
        editor();
      } catch (ex) {
        err.textContent = ex.message;
      }
    }

    const [et, cls] = STARE[d.stare];
    const head = pageHead(`📅 ${d.disciplina}`, {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Planificarea calendaristică', href: `/clasa/${params.id}/planificare` }, { label: d.disciplina }],
      sub: `${d.clasa}, anul școlar ${d.an}. Programa: ${d.sursa?.act || 'programa școlară'}.`,
    });
    const actiuni = h('div', { class: 'actions pl-butoane' },
      h('button', { class: 'btn btn-sm', type: 'button', onclick: inapoi }, '← Toate materiile'),
      h('button', { class: 'btn', type: 'button', onclick: () => salveaza('ciorna') }, '💾 Salvează ciorna'),
      h('button', { class: 'btn btn-primary', type: 'button', onclick: () => salveaza('finala') }, '✅ Salvează ca finală'),
      h('button', { class: 'btn', type: 'button', onclick: () => tipareste(d, randuri, Number(oreSapt.value)) }, '🖨️ Tipărește'),
      h('a', { class: 'btn', download: `planificare-${d.materie}.csv`, href: `/api${base}/planificare/${encodeURIComponent(d.materie)}/csv?an=${encodeURIComponent(d.an)}` }, '⬇️ Excel'),
      d.salvata ? h('button', { class: 'btn btn-sm', type: 'button', onclick: async () => {
        if (!(await confirmModal({ title: 'Propun din nou?', message: 'Ștergeți planificarea salvată și reveniți la propunerea aplicației? Ce ați schimbat se pierde.', confirmLabel: '↺ Propune din nou', danger: true }))) return;
        await api.del(`${base}/planificare/${encodeURIComponent(materie)}?an=${encodeURIComponent(d.an)}`);
        toast('Am refăcut propunerea.');
        editor();
      } }, '↺ Propune din nou') : null);
    const tabel = h('div', { class: 'pl-tabel-loc' }, h('table', { class: 'table pl-tabel' },
      h('thead', {}, h('tr', {}, ['Nr.', 'Unitatea de învățare', 'Competențe specifice', 'Conținuturi', 'Nr. ore', 'Săptămâna', 'Observații', ''].map((t) => h('th', {}, t)))),
      corp));
    const comp = Object.entries(d.competente).filter(([, t]) => t);
    root.replaceChildren(...[head,
      h('p', {}, h('span', { class: `badge ${cls}` }, et), d.actualizat ? h('span', { class: 'muted small' }, ` · salvată ${fmtDateTime(d.actualizat)}`) : null),
      d.mobila_aleasa ? null : h('p', { class: 'notice' }, 'Școala nu a ales încă săptămâna vacanței intersemestriale: am socotit-o în prima săptămână posibilă.'),
      card('Planificarea', h('div', { class: 'stack' },
        h('div', { class: 'pl-sus' }, h('label', { class: 'field pl-camp-ore' }, h('span', {}, 'Ore pe săptămână'), oreSapt), d.ore_programa ? h('span', { class: 'muted small' }, `În planul-cadru: ${ore(d.ore_programa)} pe săptămână.`) : h('span', { class: 'muted small' }, 'Planul-cadru nu dă ore la această clasă; puneți orele hotărâte de școală.')),
        rezumat,
        tabel,
        h('div', {}, h('button', { class: 'btn btn-sm', type: 'button', onclick: () => { randuri.push({ tip: 'recap', titlu: 'Recapitulare', competente: '', continuturi: '', ore: Number(oreSapt.value) || 1, observatii: '' }); desenRanduri(); } }, '+ Rând nou')),
        err, actiuni,
        h('p', { class: 'muted small' }, 'Săptămânile se socotesc singure din ore, la rând, sărind vacanțele și săptămânile „Școala altfel” și „Săptămâna verde”. Dacă vreți o unitate în alt loc, mutați rândul cu ↑ și ↓.'))),
      d.saptamani.some((s) => s.speciala || s.libere.length) ? card('Săptămâni de reținut', h('ul', { class: 'pl-lista' },
        d.saptamani.filter((s) => s.speciala || s.libere.length).map((s) => h('li', {}, h('b', {}, eticSapt(s)), ': ', [s.speciala ? `${s.speciala} (fără ore după planificare)` : null, ...s.libere.map((l) => `zi liberă ${l}`)].filter(Boolean).join('; '))))) : null,
      comp.length ? card('Competențele specifice din programă', h('ul', { class: 'pl-lista' }, comp.map(([c, t]) => h('li', {}, h('b', {}, c), ' ', t)))) : null,
      card('Lecțiile din aplicație pentru această materie', h('ul', { class: 'pl-lista' }, d.lectii_aplicatie.map((u) => h('li', {}, `${u.titlu}: ${u.lectii} ${u.lectii === 1 ? 'lecție animată' : 'lecții animate'}`)))),
    ].filter(Boolean));
    desenRanduri();
  }

  await deseneaza();
  return root;
}

// ------------------------------------------------------------ tipărirea (A4 culcat)
function tipareste(d, randuri, oreSapt) {
  const sapt = aseaza(randuri, oreSapt, d.saptamani);
  const t = randuri.reduce((a, r) => a + (Number(r.ore) || 0), 0);
  const comp = Object.entries(d.competente).filter(([, x]) => x);
  const speciale = d.saptamani.filter((s) => s.speciala);
  const corp = `<style>@page { size: A4 landscape; margin: 12mm; } table.grila td, table.grila th { vertical-align: top; text-align: left; } td.nr, td.ore { text-align: center; } .cap { display: flex; justify-content: space-between; gap: 20px; } .cap div { line-height: 1.7; } .semn { display: flex; justify-content: space-between; margin-top: 28px; } .mic { font-size: 11px; color: #555; }</style>
  <div class="cap"><div>Școala: <b>${esc(d.scoala)}</b><br>Învățător: <b>${esc(d.invatator)}</b><br>Clasa: <b>${esc(d.clasa)}</b></div>
  <div>Disciplina: <b>${esc(d.disciplina)}</b><br>Număr de ore pe săptămână: <b>${oreSapt}</b><br>Anul școlar: <b>${esc(d.an)}</b></div></div>
  <h1 style="text-align:center">Planificare calendaristică</h1>
  <p class="mic" style="text-align:center">După programa școlară aprobată prin ${esc(d.sursa?.act || 'ordinul ministrului')} și structura anului școlar ${esc(d.an)}.</p>
  <table class="grila"><tr><th>Nr.</th><th>Unitatea de învățare</th><th>Competențe specifice</th><th>Conținuturi</th><th>Nr. ore</th><th>Săptămâna</th><th>Observații</th></tr>
  ${randuri.map((r, i) => {
    const x = sapt[i];
    return `<tr><td class="nr">${i + 1}</td><td><b>${esc(r.titlu)}</b></td><td>${esc(r.competente)}</td><td>${esc(r.continuturi)}</td><td class="ore">${esc(r.ore)}</td><td>${esc(textSapt(x))}${x?.luni ? `<br><span class="mic">${ziScurt(x.luni)}–${ziScurt(x.vineri)}</span>` : ''}</td><td>${esc(r.observatii)}</td></tr>`;
  }).join('')}
  <tr><td></td><td colspan="3"><b>Total</b></td><td class="ore"><b>${t}</b></td><td colspan="2"></td></tr></table>
  ${speciale.length ? `<p class="mic">${speciale.map((s) => `${esc(s.speciala)}: S${s.nr} (${ziScurt(s.luni)}–${ziScurt(s.vineri)})`).join(' · ')}.</p>` : ''}
  ${comp.length ? `<h2>Competențele specifice</h2><p class="mic">${comp.map(([c, x]) => `<b>${esc(c)}</b> ${esc(x)}`).join('<br>')}</p>` : ''}
  <div class="semn"><span>Întocmit,<br>${esc(d.invatator || '__________________')}</span><span>Avizat,<br>__________________</span></div>`;
  tiparit(`Planificare calendaristică · ${d.disciplina}`, corp);
}

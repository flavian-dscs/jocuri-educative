// 📋 Raportul anual de evaluare de la finalul clasei pregătitoare (Anexa nr. 1, OME nr. 6.583/2024).
// Pe fiecare domeniu: tabelul elev × competență, cu un singur nivel bifat (N, S, I). Aplicația propune nivelul din
// răspunsurile copilului la lecțiile de la CP (doar unde are destule răspunsuri); învățătorul confirmă sau schimbă.
// Se tipărește doar ce a bifat învățătorul. Raportul e confidențial și se comunică părinților.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, fmtDate } from '../ui.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const COD_NIVEL = ['N', 'S', 'I'];
const CLS_NIVEL = ['cp-n', 'cp-s', 'cp-i'];

/** Căsuța unei competențe: bifa confirmată sau, estompat, propunerea aplicației. */
function casuta({ cheie, nivel, prop, poate, onSchimba, mare = false }) {
  const propus = nivel == null && prop?.nivel != null;
  const s = h('select', {
    class: `cp-casuta ${nivel != null ? CLS_NIVEL[nivel] : propus ? 'cp-propus' : ''} ${mare ? 'cp-mare' : ''}`,
    disabled: !poate,
    title: prop ? `Propunere din ${prop.raspunsuri} răspunsuri (${prop.procent}% corecte)${prop.nivel == null ? ': prea puține pentru o propunere' : ''}` : 'Fără răspunsuri în aplicație: observația dumneavoastră',
    'aria-label': `Nivelul la ${cheie.split('.').slice(1).join('.')}`,
    onchange: async (e) => {
      const v = e.target.value === '' ? null : Number(e.target.value);
      try {
        await onSchimba(v);
        e.target.className = `cp-casuta ${v != null ? CLS_NIVEL[v] : ''} ${mare ? 'cp-mare' : ''}`;
      } catch (ex) {
        toast(ex.message, 'error');
      }
    },
  },
  h('option', { value: '' }, propus ? `${COD_NIVEL[prop.nivel]}?` : '·'),
  ...COD_NIVEL.map((c, i) => h('option', { value: String(i), selected: nivel === i }, mare ? ['N · nerealizată', 'S · realizată cu sprijin', 'I · realizată independent'][i] : c)));
  return s;
}

export async function raportCpPagina({ params, navigate }) {
  const q = new URLSearchParams(location.search);
  let d;
  try {
    d = await api.get(`/classes/${params.id}/raport-cp`);
  } catch (ex) {
    return h('div', { class: 'stack' }, pageHead('📋 Raportul anual de evaluare', { crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Raportul anual (CP)' }] }), card('Doar la clasa pregătitoare', h('p', {}, ex.message)));
  }
  const dom = d.domenii.some((x) => x.cheie === q.get('d')) ? q.get('d') : d.domenii[0].cheie;
  const base = `/clasa/${params.id}/raport-cp`;
  const total = d.domenii.reduce((a, x) => a + x.generale.reduce((b, g) => b + g.specifice.length, 0), 0);
  const finale = d.elevi.filter((e) => e.stare === 'final').length;
  const informati = d.elevi.filter((e) => e.informat_la).length;
  const reincarca = () => navigate(`${base}?d=${dom}`, { replace: true });

  const pasi = card('Cum se face raportul', h('div', { class: 'stack-sm' },
    h('ol', { class: 'stack-sm' },
      h('li', {}, h('b', {}, 'Bifați nivelul fiecărei competențe'), ', domeniu cu domeniu: N (nerealizată), S (realizată cu sprijin) sau I (realizată independent). Un singur nivel pe competență.'),
      h('li', {}, h('b', {}, 'Propunerile aplicației'), ` apar estompate, cu semnul întrebării (de exemplu „I?”). Vin din răspunsurile copilului la lecțiile de la clasa pregătitoare, doar unde are cel puțin ${d.minim} răspunsuri: de la ${d.praguri.independent}% corecte „independent”, între ${d.praguri.sprijin}% și ${d.praguri.independent - 1}% „cu sprijin”, sub ${d.praguri.sprijin}% „nerealizată”. Le confirmați (butonul ✓ de pe coloană) sau alegeți alt nivel. Ce nu ați confirmat nu se tipărește.`),
      h('li', {}, h('b', {}, 'Competențele cu 👁'), ' (mișcarea, igiena, dialogul, interesul, scrisul de mână) nu se văd din întrebări: le bifați din observațiile de la clasă și din portofoliu.'),
      h('li', {}, h('b', {}, 'Punctele tari și aspectele de remediat sau aprofundat'), ': deschideți raportul copilului. Aplicația propune câteva rânduri din bife; le rescrieți cum doriți, apoi salvați raportul ca final și îl tipăriți.'),
      h('li', {}, h('b', {}, 'Comunicarea către părinți'), ': raportul e confidențial; după ce l-ați discutat cu părintele, bifați „comunicat”. Raportul intră în portofoliul elevului și stă la baza planului individualizat de învățare de la clasa I.')),
    h('p', { class: 'muted small' }, 'Structura (domeniile, competențele și cele trei niveluri) este cea din Anexa nr. 1 la Metodologia de completare și valorificare a rapoartelor descriptive de evaluare (OME nr. 6.583/2024). Verificați că formularul primit de școală are aceleași competențe; dacă vedeți o diferență, scrieți-ne.'),
    h('div', { class: 'row-wrap' },
      h('button', { class: 'btn', onclick: () => tipareste(params.id) }, '🖨️ Toate rapoartele'),
      h('span', { class: 'muted small' }, `${finale} din ${d.elevi.length} rapoarte finale · ${informati} comunicate părinților`))));

  const taburi = h('div', { class: 'eval-taburi' }, d.domenii.map((x) => h('a', { class: `btn ${x.cheie === dom ? 'btn-primary' : ''}`, href: `${base}?d=${x.cheie}`, 'data-link': '' }, x.nume.replace(/, a capacităților.*$/, ' și învățarea'))));
  const D = d.domenii.find((x) => x.cheie === dom);
  const comp = D.generale.flatMap((g) => g.specifice);
  const rez = new Map(d.rezumat.map((r) => [r.cheie, r]));

  const confirmaBtn = (corp, titlu, eticheta) => h('button', {
    class: 'btn btn-sm', title: titlu,
    onclick: async () => {
      try {
        const r = await api.post(`/classes/${params.id}/raport-cp/confirma`, corp);
        toast(r.confirmate ? `Am confirmat ${r.confirmate} propuneri.` : 'Nu era nicio propunere neconfirmată.');
        reincarca();
      } catch (ex) {
        toast(ex.message, 'error');
      }
    },
  }, eticheta);
  const arePropuneri = (k) => d.elevi.some((e) => !(k in e.niveluri) && e.propuneri[k]?.nivel != null);

  const grila = h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila cp-grila' },
    h('tr', {}, h('th', { class: 'st' }, 'Elevul'),
      ...comp.map((c) => h('th', { title: c.text }, h('div', {}, `${c.cod}${c.obs ? ' 👁' : ''}`), d.poate && !c.obs && arePropuneri(c.cheie) ? confirmaBtn({ cheie: c.cheie }, `Confirmă propunerile la ${c.cod} pentru toată clasa`, '✓') : null)),
      h('th', {}, 'Bifate'), h('th', {}, 'Raportul'), h('th', {}, 'Comunicat')),
    ...d.elevi.map((e) => h('tr', {},
      h('td', { class: 'st' }, h('button', { class: 'link-btn', onclick: () => raportModal(params.id, e.id, d, reincarca) }, e.nume)),
      ...comp.map((c) => h('td', {}, casuta({
        cheie: c.cheie, nivel: e.niveluri[c.cheie], prop: e.propuneri[c.cheie], poate: d.poate,
        onSchimba: (v) => api.put(`/classes/${params.id}/raport-cp/elevi/${e.id}/niveluri`, { niveluri: { [c.cheie]: v } }).then((r) => { e.niveluri = r.niveluri; }),
      }))),
      h('td', {}, `${e.confirmate}/${total}`),
      h('td', {}, e.stare === 'final' ? '✅ final' : e.stare ? '📝 ciornă' : '—'),
      h('td', {}, h('label', { class: 'en-bifa', title: e.stare === 'final' ? '' : 'Salvați întâi raportul ca final' },
        h('input', {
          type: 'checkbox', checked: !!e.informat_la, disabled: !d.poate || e.stare !== 'final',
          onchange: async (ev) => {
            try {
              const r = await api.put(`/classes/${params.id}/raport-cp/elevi/${e.id}/informat`, { zi: ev.target.checked ? azi() : null });
              e.informat_la = r.informat_la;
              ev.target.nextSibling.textContent = r.informat_la ? ` ${fmtDate(r.informat_la)}` : '';
            } catch (ex) {
              ev.target.checked = !ev.target.checked;
              toast(ex.message, 'error');
            }
          },
        }), h('span', { class: 'small' }, e.informat_la ? ` ${fmtDate(e.informat_la)}` : '')))))));

  const legenda = h('div', { class: 'stack-sm cp-legenda' }, ...D.generale.map((g) => h('div', {},
    h('div', {}, h('b', {}, `${g.cod}. ${g.nume}`)),
    h('ul', {}, ...g.specifice.map((c) => {
      const r = rez.get(c.cheie);
      return h('li', {}, h('b', {}, `${c.cod}. `), c.text, c.obs ? h('span', { class: 'muted small' }, ' · 👁 observația dumneavoastră') : null,
        h('span', { class: 'muted small' }, ` · bifate: ${r.pe[2]} I, ${r.pe[1]} S, ${r.pe[0]} N${r.fara ? `, ${r.fara} fără bifă` : ''}`));
    })))));

  const domCard = card(D.nume, h('div', { class: 'stack-sm' },
    h('p', { class: 'muted small' }, 'Treceți cu mouse-ul peste codul competenței ca să vedeți textul; lista completă e sub tabel. Apăsați pe numele copilului pentru raportul lui.'),
    d.poate && comp.some((c) => !c.obs && arePropuneri(c.cheie)) ? h('div', {}, confirmaBtn({ domeniu: dom }, 'Confirmă toate propunerile neconfirmate din acest domeniu', '✓ Confirmă toate propunerile din acest domeniu')) : null,
    grila, legenda));

  return h('div', { class: 'stack' },
    pageHead('📋 Raportul anual de evaluare (clasa pregătitoare)', {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Raportul anual (CP)' }],
      sub: `${d.clasa} · anul școlar ${d.an}. Raportul de la finalul clasei pregătitoare, pe cele patru domenii de dezvoltare, pentru fiecare copil. Se finalizează în mai; aplicația vă propune nivelurile din ce au lucrat copiii, iar dumneavoastră le confirmați.`,
    }),
    pasi, taburi, domCard);
}

/** Raportul unui copil: toate domeniile, textele de la final, salvarea și tipărirea. */
async function raportModal(classId, studentId, d, laInchidere) {
  let r;
  try {
    r = await api.get(`/classes/${classId}/raport-cp/elevi/${studentId}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const tari = h('textarea', { rows: 4, disabled: !d.poate, 'aria-label': 'Puncte tari' }, r.puncte_tari);
  const lucru = h('textarea', { rows: 4, disabled: !d.poate, 'aria-label': 'Aspecte care necesită remediere sau aprofundare' }, r.de_lucrat);
  tari.value = r.puncte_tari;
  lucru.value = r.de_lucrat;
  const stare = h('p', { class: 'muted small' });
  const total = d.domenii.reduce((a, x) => a + x.generale.reduce((b, g) => b + g.specifice.length, 0), 0);
  const arataStare = () => {
    const n = Object.keys(r.niveluri).length;
    stare.textContent = `${r.stare === 'final' ? '✅ Raport final' : '📝 Ciornă'} · ${n} din ${total} competențe bifate${r.informat_la ? ` · comunicat părinților pe ${fmtDate(r.informat_la)}` : ''}.`;
  };
  arataStare();
  const domenii = d.domenii.map((D) => h('details', { class: 'cp-domeniu', open: D.cheie === d.domenii[0].cheie },
    h('summary', {}, h('b', {}, D.nume)),
    ...D.generale.map((g) => h('div', { class: 'stack-sm' },
      h('div', { class: 'small' }, h('b', {}, `${g.cod}. ${g.nume}`)),
      ...g.specifice.map((c) => h('div', { class: 'cp-rand' },
        h('span', { class: 'small' }, h('b', {}, `${c.cod}. `), c.text, c.obs ? ' 👁' : ''),
        casuta({
          cheie: c.cheie, nivel: r.niveluri[c.cheie], prop: r.propuneri[c.cheie], poate: d.poate, mare: true,
          onSchimba: (v) => api.put(`/classes/${classId}/raport-cp/elevi/${studentId}/niveluri`, { niveluri: { [c.cheie]: v } }).then((x) => {
            r.niveluri = x.niveluri;
            if (r.stare === 'final') r.stare = 'ciorna';
            arataStare();
          }),
        })))))));
  const salveaza = async (st) => {
    try {
      const x = await api.put(`/classes/${classId}/raport-cp/elevi/${studentId}`, { puncte_tari: tari.value, de_lucrat: lucru.value, ...(st ? { stare: st } : {}) });
      r.stare = x.stare;
      arataStare();
      toast(st === 'final' ? 'Raportul e salvat ca final.' : 'Am salvat.');
      return true;
    } catch (ex) {
      toast(ex.message, 'error');
      return false;
    }
  };
  const m = modal({
    title: `📋 ${r.elev.nume}`,
    wide: true,
    onClose: laInchidere,
    body: h('div', { class: 'stack' },
      stare,
      h('p', { class: 'muted small' }, 'Propunerile aplicației apar cu semnul întrebării; alegeți nivelul ca să-l confirmați. 👁 = din observația dumneavoastră.'),
      ...domenii,
      h('label', { class: 'stack-sm' }, h('b', {}, 'Puncte tari'), tari),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Aspecte care necesită remediere / aprofundare'), lucru),
      d.poate ? h('div', {}, h('button', {
        class: 'btn btn-sm',
        onclick: async () => {
          const x = await api.get(`/classes/${classId}/raport-cp/elevi/${studentId}`);
          tari.value = x.ciorna.puncte_tari;
          lucru.value = x.ciorna.de_lucrat;
          toast('Am refăcut rândurile din bife. Nu uitați să salvați.');
        },
      }, '↻ Refă rândurile din bife')) : null),
    actions: [
      h('button', { class: 'btn', onclick: async () => { if (!d.poate || (await salveaza())) tipareste(classId, studentId); } }, '🖨️ Tipărește'),
      d.poate ? h('button', { class: 'btn', onclick: () => salveaza() }, '💾 Salvează ciorna') : null,
      d.poate ? h('button', { class: 'btn btn-primary', onclick: async () => { if (await salveaza('final')) m.close(); } }, '✅ Salvează ca final') : null,
    ].filter(Boolean),
  });
}

const CSS = `
  @page { size: A4; margin: 14mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; font-size: 12px; line-height: 1.4; margin: 0; }
  .raport { page-break-after: always; } .raport:last-child { page-break-after: auto; }
  .antet { font-size: 12px; line-height: 1.9; }
  h1 { text-align: center; font-size: 18px; margin: 26px 0 4px; letter-spacing: .04em; }
  .sub { text-align: center; font-weight: 600; margin: 0 0 6px; }
  .an { text-align: center; margin: 0 0 18px; }
  .elev { margin: 12px 0 18px; line-height: 2; }
  table { width: 100%; border-collapse: collapse; margin: 0 0 12px; page-break-inside: auto; }
  tr { page-break-inside: avoid; }
  th, td { border: 1px solid #555; padding: 4px 6px; vertical-align: top; }
  th { background: #eef0f4; font-size: 11px; }
  td.c { width: 62px; text-align: center; vertical-align: middle; font-size: 14px; }
  td.g { background: #f6f7f9; font-weight: 600; }
  h2 { font-size: 13px; margin: 14px 0 6px; }
  .bloc { min-height: 60px; border-bottom: 1px dotted #999; padding: 4px 0; white-space: normal; }
  .semn { margin-top: 28px; }
  .nota { color: #666; font-size: 10px; margin-top: 18px; }
`;

function raportHtml(t, r) {
  const x = (k, i) => (r.niveluri[k] === i ? '✕' : '');
  const tabele = t.domenii.map((D) => `<table><tr><th style="text-align:left">${esc(D.nume.toUpperCase())}<br><span style="font-weight:400">Evaluare finală</span></th>${t.niveluri.map((n) => `<th>${esc(n)}</th>`).join('')}</tr>
    ${D.generale.map((g) => `<tr><td class="g" colspan="4">${esc(g.cod)}. ${esc(g.nume)}</td></tr>${g.specifice.map((c) => `<tr><td>${esc(c.cod)}. ${esc(c.text)}</td>${[0, 1, 2].map((i) => `<td class="c">${x(c.cheie, i)}</td>`).join('')}</tr>`).join('')}`).join('')}</table>`).join('');
  return `<section class="raport">
    <div class="antet">JUDEȚUL ${esc(t.judet) || '..............................'}<br>LOCALITATEA ${esc(t.localitate) || '..............................'}<br>UNITATEA DE ÎNVĂȚĂMÂNT ${esc(t.scoala)}<br>NR. ............ / ..................</div>
    <h1>RAPORT DE EVALUARE</h1>
    <p class="sub">Raport anual de evaluare a dezvoltării fizice, socioemoționale, cognitive, a limbajului și a comunicării, a dezvoltării capacităților și atitudinilor de învățare la finalul clasei pregătitoare</p>
    <p class="an">ANUL ȘCOLAR ${esc(t.an)}</p>
    <div class="elev">Numele și prenumele elevului: <b>${esc(r.nume)}</b><br>COD SIIIR ..............................</div>
    ${tabele}
    <h2>APRECIERI ȘI RECOMANDĂRI FINALE</h2>
    <b>PUNCTE TARI:</b><div class="bloc">${linii(r.puncte_tari)}</div>
    <b>ASPECTE CARE NECESITĂ REMEDIERE / APROFUNDARE:</b><div class="bloc">${linii(r.de_lucrat)}</div>
    <div class="semn">CADRU DIDACTIC,<br>${esc(t.invatator)}<br><br>_______________________________________</div>
    ${r.stare === 'final' ? '' : '<p class="nota">Ciornă: raportul nu a fost încă salvat ca final.</p>'}
  </section>`;
}

async function tipareste(classId, studentId = null) {
  let t;
  try {
    t = await api.get(`/classes/${classId}/raport-cp/tipar${studentId ? `?elev=${studentId}` : ''}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  if (!t.rapoarte.length) return toast('Nu sunt elevi în clasă.', 'error');
  const titlu = studentId ? `Raport de evaluare · ${t.rapoarte[0].nume}` : `Rapoartele de evaluare · ${t.clasa}`;
  const frame = h('iframe', { class: 'ir-tipar', title: titlu });
  frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${CSS}</style></head><body>${t.rapoarte.map((r) => raportHtml(t, r)).join('')}</body></html>`;
  modal({ title: `🖨️ ${titlu}`, wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

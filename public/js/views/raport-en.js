// 🏁 Raportul școlii după Evaluarea Națională II și IV (metodologia EN, art. 29), pentru director: pe probe și pe clase
// (media, grupele după procent, ariile, itemii cei mai slabi), câte PII s-au făcut și câți părinți au fost informați,
// apoi analiza și planul de acțiune (remediere / consolidare / menținere / accelerare), propuse după reguli fixe din
// cifre. Directorul le schimbă, le salvează și tipărește raportul. Nu e un formular oficial: e o structură propusă.
import { api } from '../api.js';
import { h, card, pageHead, toast, fmtDate, modal } from '../ui.js';

const pct = (v) => (v == null ? '—' : `${v}%`);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');
const plus = (zi, n) => {
  const d = new Date(`${zi}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const ani = () => {
  const d = new Date();
  const y = d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1;
  return [0, 1, 2].map((k) => `${y - k}-${y - k + 1}`);
};

export async function raportEnPagina({ params, navigate }) {
  const b = `/scoala/${params.orgId}`;
  const an = new URLSearchParams(location.search).get('an') || '';
  const head = (sub) => pageHead('🏁 Raportul școlii: Evaluarea Națională', { crumbs: [{ label: 'Școala', href: b }, { label: 'Raportul EN' }], sub });
  let d;
  try {
    d = await api.get(`/orgs/${params.orgId}/en/raport${an ? `?an=${encodeURIComponent(an)}` : ''}`);
  } catch (ex) {
    return h('div', { class: 'stack' }, head(''), h('div', { class: 'form-error' }, ex.message));
  }
  const alegeAn = h('select', { style: 'width:auto', onchange: () => navigate(`${b}/raport-en?an=${alegeAn.value}`) }, ...ani().map((a) => h('option', { value: a, selected: a === d.an }, `anul școlar ${a}`)));
  if (!d.niveluri.length)
    return h('div', { class: 'stack' }, head(d.scoala), h('div', { class: 'actions' }, alegeAn),
      card('Nu sunt clase a II-a sau a IV-a', h('p', {}, `În ${d.an} școala nu are clase a II-a sau a IV-a în aplicație.`)));

  // textele: cele salvate de director sau ciorna din cifre
  const txt = d.text || {};
  const camp = (val, rows = 6) => h('textarea', { rows }, val || '');
  const f = {
    analiza: camp(txt.analiza ?? d.ciorna.analiza, 7),
    concluzii: camp(txt.concluzii ?? '', 4),
    comisia: camp(txt.comisia ?? '', 2),
    plan: Object.fromEntries(d.niveluri.map((n) => [n.grade, camp(txt.plan?.[n.grade] ?? d.ciorna.plan[n.grade], 8)])),
  };
  const strange = () => ({ analiza: f.analiza.value, concluzii: f.concluzii.value, comisia: f.comisia.value, plan: Object.fromEntries(Object.entries(f.plan).map(([g, el]) => [g, el.value])) });
  const salveaza = h('button', {
    class: 'btn btn-primary',
    onclick: async () => {
      salveaza.disabled = true;
      try {
        await api.put(`/orgs/${params.orgId}/en/raport`, { an: d.an, text: strange() });
        toast('Raportul e salvat.');
      } catch (ex) {
        toast(ex.message, 'error');
      } finally {
        salveaza.disabled = false;
      }
    },
  }, '💾 Salvează textele');
  const refa = h('button', {
    class: 'btn',
    onclick: () => {
      f.analiza.value = d.ciorna.analiza;
      for (const [g, el] of Object.entries(f.plan)) el.value = d.ciorna.plan[g] || '';
      toast('Analiza și planul sunt refăcute din cifre. Salvați dacă vreți să le păstrați.');
    },
  }, '↻ Refă analiza și planul din cifre');

  const sectiune = (n) => {
    const ultima = n.probe.map((p) => p.ultima_zi).filter(Boolean).sort().at(-1);
    return card(`${n.nume[0].toUpperCase()}${n.nume.slice(1)}: ${n.clase} ${n.clase === 1 ? 'clasă' : 'clase'}, ${n.elevi} elevi`, h('div', { class: 'stack' },
      h('p', { class: 'small' }, `PII: ${n.pii.facute} făcute · ${n.pii.finale} finale · ${n.pii.informati} părinți informați.`,
        ultima ? ` Ultima probă: ${fmtDate(ultima)}; evaluarea se încheie până la ${fmtDate(plus(ultima, 7))}, raportul școlii în 5 zile după aceea (orientativ, ${fmtDate(plus(ultima, 12))}).` : ''),
      ...n.probe.map((p) => h('div', {},
        h('h3', {}, p.nume),
        p.evaluati
          ? h('p', { class: 'small' }, `${p.evaluati} elevi evaluați · media ${pct(p.media)} · ✅ ${p.distributie.formata} · 🟡 ${p.distributie.in_curs} · 🔴 ${p.distributie.de_exersat}${p.peste90 ? ` · ${p.peste90} cu 90% sau mai mult` : ''}`)
          : h('p', { class: 'muted small' }, 'Încă nu sunt trecute punctajele.'),
        h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Clasa'), h('th', {}, 'Ziua probei'), h('th', { class: 'num' }, 'Evaluați'), h('th', { class: 'num' }, 'Absenți'), h('th', { class: 'num' }, 'Media'), h('th', {}, '✅ / 🟡 / 🔴'), h('th', {}, 'Itemii cei mai slabi'))),
          h('tbody', {}, p.clase.map((c) => h('tr', {},
            h('td', {}, h('a', { href: `/clasa/${c.class_id}/evaluare-nationala?t=dupa`, 'data-link': '' }, c.clasa)),
            h('td', {}, c.zi ? fmtDate(c.zi) : h('span', { class: 'muted' }, 'netrecută')),
            h('td', { class: 'num' }, String(c.prezenti)), h('td', { class: 'num' }, String(c.absenti)), h('td', { class: 'num' }, pct(c.media)),
            h('td', {}, c.distributie && c.prezenti ? `${c.distributie.formata} / ${c.distributie.in_curs} / ${c.distributie.de_exersat}` : '—'),
            h('td', { class: 'small' }, c.slabi.map((s) => `${s.nr} (${s.procent}%)`).join(', ') || '—')))))),
        p.arii.length ? h('div', { class: 'en-arii' }, p.arii.map((a) => h('div', { class: 'en-bara' }, h('span', { class: a.procent >= 75 ? 'bun' : a.procent >= 50 ? 'mediu' : 'slab', style: `width:${Math.round(0.7 * a.procent)}px` }), h('b', {}, `${a.nume}: ${a.procent}%`)))) : null,
      )),
      h('label', { class: 'stack-sm en-raport-text' }, h('b', {}, `Planul de acțiune: ${n.nume}`), f.plan[n.grade]),
    ));
  };

  return h('div', { class: 'stack' },
    head(`${d.scoala}. Rezultatele claselor a II-a și a IV-a la Evaluarea Națională, pe probe, pe clase și pe arii, cu o ciornă de analiză și de plan de acțiune făcută din cifre, după reguli fixe. Schimbați textele, salvați-le și tipăriți raportul.`),
    h('div', { class: 'actions' }, alegeAn, salveaza, refa, h('button', { class: 'btn', onclick: () => tipar(d, strange()) }, '🖨️ Tipărește raportul')),
    h('p', { class: 'muted small' }, 'Datele vin din punctajele trecute de învățători la „🎯 Evaluarea Națională → 🏁 După Evaluarea Națională”. Grupele după procent (✅ 75%+, 🟡 50–74%, 🔴 sub 50%) sunt ale aplicației, nu nivelurile din Caietul cadrului didactic. Structura raportului e propusă de noi; nu e un formular oficial.'),
    card('Analiza rezultatelor', h('label', { class: 'stack-sm en-raport-text' }, f.analiza)),
    ...d.niveluri.map(sectiune),
    card('Concluzii și comisia', h('div', { class: 'stack' },
      h('label', { class: 'stack-sm en-raport-text' }, h('b', {}, 'Concluzii'), f.concluzii),
      h('label', { class: 'stack-sm en-raport-text' }, h('b', {}, 'Comisia de organizare și administrare a EN din școală (componența)'), f.comisia))),
  );
}

function tipar(d, t) {
  const proba = (p) => `<h3>${esc(p.nume)}</h3>${p.evaluati
    ? `<p>${p.evaluati} elevi evaluați · media ${pct(p.media)} · 75% sau mai mult: ${p.distributie.formata} · 50–74%: ${p.distributie.in_curs} · sub 50%: ${p.distributie.de_exersat}</p>`
    : '<p>Punctajele nu sunt trecute.</p>'}
    <table class="grila"><tr><th class="st">Clasa</th><th>Evaluați</th><th>Absenți</th><th>Media</th><th>75%+ / 50–74% / sub 50%</th><th>Itemii cei mai slabi</th></tr>
    ${p.clase.map((c) => `<tr><td class="st">${esc(c.clasa)}</td><td>${c.prezenti}</td><td>${c.absenti}</td><td>${pct(c.media)}</td><td>${c.distributie && c.prezenti ? `${c.distributie.formata} / ${c.distributie.in_curs} / ${c.distributie.de_exersat}` : '—'}</td><td>${c.slabi.map((s) => `${esc(s.nr)} (${s.procent}%)`).join(', ') || '—'}</td></tr>`).join('')}</table>
    ${p.arii.length ? `<table class="grila"><tr><th class="st">Aria</th><th>Din puncte (școala)</th></tr>${p.arii.map((a) => `<tr><td class="st">${esc(a.nume)}</td><td>${a.procent}%</td></tr>`).join('')}</table>` : ''}`;
  const corp = `<div class="antet"><span>${esc(d.scoala)}</span><span>Anul școlar ${esc(d.an)}</span></div>
    <h1 style="text-align:center">Raportul unității de învățământ</h1>
    <p style="text-align:center"><b>privind rezultatele la Evaluarea Națională de la finalul claselor a II-a și a IV-a</b></p>
    <h2>Analiza rezultatelor</h2><p>${linii(t.analiza || '—')}</p>
    ${d.niveluri.map((n) => `<h2>${esc(n.nume[0].toUpperCase() + n.nume.slice(1))}: ${n.clase} ${n.clase === 1 ? 'clasă' : 'clase'}, ${n.elevi} elevi</h2>
      <p>Planuri individualizate de învățare: ${n.pii.facute} făcute, ${n.pii.finale} finale; părinți informați: ${n.pii.informati}.</p>
      ${n.probe.map(proba).join('')}
      <h3>Planul de acțiune</h3><p>${linii(t.plan?.[n.grade] || '—')}</p>`).join('')}
    ${t.concluzii ? `<h2>Concluzii</h2><p>${linii(t.concluzii)}</p>` : ''}
    ${t.comisia ? `<h2>Comisia</h2><p>${linii(t.comisia)}</p>` : ''}
    <div class="semn"><span>Președintele comisiei,<br>____________________</span><span>Data: ______________</span></div>
    <p class="nota">Document intern, cu date agregate, fără numele elevilor (metodologia EN, art. 29). Structură propusă de sKOOLplay; școala o poate adapta.</p>`;
  const css = `@page { size: A4; margin: 14mm; } body { font-family: system-ui, sans-serif; color: #1d2330; font-size: 12.5px; line-height: 1.5; }
    h1 { font-size: 20px; margin: 12px 0 2px; } h2 { font-size: 15px; margin: 16px 0 6px; } h3 { font-size: 13px; margin: 12px 0 4px; }
    .antet { display: flex; justify-content: space-between; font-size: 11px; color: #555; border-bottom: 1px solid #bbb; padding-bottom: 4px; }
    table.grila { border-collapse: collapse; width: 100%; margin: 6px 0; } .grila th, .grila td { border: 1px solid #999; padding: 3px 6px; text-align: center; font-size: 11.5px; }
    .grila .st { text-align: left; } .grila th { background: #f0f2f6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .semn { display: flex; justify-content: space-between; margin-top: 34px; } .nota { color: #777; font-size: 10.5px; margin-top: 18px; border-top: 1px dashed #bbb; padding-top: 6px; }`;
  const frame = h('iframe', { class: 'ir-tipar', title: 'Raportul școlii' });
  frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Raportul școlii · EN ${esc(d.an)}</title><style>${css}</style></head><body>${corp}</body></html>`;
  modal({ title: '🖨️ Raportul școlii', wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

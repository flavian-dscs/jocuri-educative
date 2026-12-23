// 📊 Rapoarte pentru contabilitate: pe luni (ALOP pe faze, articole bugetare, OPME, plata cu ora, pontaj, EduSAL) și pe
// proiect (cheltuielile PRIMII, pontajul personalului de proiect, documentele). Doar ce e deja în platformă: nu se
// calculează nimic nou. Se descarcă pentru Excel și se tipăresc. Nu înlocuiesc raportările oficiale (Forexebug, EduSAL).
import { api } from '../api.js';
import { h, card, tile, table, pageHead } from '../ui.js';

const lei = (b) => `${((b || 0) / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const ore = (n) => String(Math.round((n || 0) * 100) / 100).replace('.', ',');
const zi = (s) => (s ? s.slice(0, 10).split('-').reverse().join('.') : '');
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
const textPerioada = (d) => (d.de_la === d.pana_la ? numeLuna(d.de_la) : `${numeLuna(d.de_la)} – ${numeLuna(d.pana_la)}`);
const total = (x) => ({ ...x, _total: true });
const b = (x, v) => (x._total ? h('b', {}, v) : v);

export async function rapoartePagina({ params, refresh }) {
  const orgId = params.orgId;
  const q = new URLSearchParams(location.search);
  const meta = await api.get(`/orgs/${orgId}/rapoarte`);
  const tip = meta.luni && q.get('tip') !== 'proiect' ? 'luni' : 'proiect';
  const qs = new URLSearchParams();
  for (const k of ['de_la', 'pana_la', 'proiect']) if (q.get(k)) qs.set(k, q.get(k));
  const d = await api.get(`/orgs/${orgId}/rapoarte/${tip}?${qs}`);
  const mergi = (sch) => {
    const n = new URLSearchParams(location.search);
    for (const [k, v] of Object.entries(sch)) (v ? n.set(k, v) : n.delete(k));
    history.replaceState(null, '', `${location.pathname}?${n}`);
    refresh();
  };

  // perioada: de la … până la …
  const deLa = h('input', { type: 'month', value: d.de_la, max: meta.azi.slice(0, 7), 'aria-label': 'De la luna' });
  const panaLa = h('input', { type: 'month', value: d.pana_la, 'aria-label': 'Până la luna' });
  const err = h('div', { class: 'form-error', role: 'alert' });
  const arata = () => {
    err.textContent = '';
    if (!deLa.value || !panaLa.value) return (err.textContent = 'Alegeți ambele luni.');
    if (deLa.value > panaLa.value) return (err.textContent = 'Luna de început trebuie să fie înaintea celei de sfârșit.');
    mergi({ de_la: deLa.value, pana_la: panaLa.value });
  };
  const csv = `/api/orgs/${orgId}/rapoarte/${tip}.csv?${new URLSearchParams({ de_la: d.de_la, pana_la: d.pana_la, ...(tip === 'proiect' ? { proiect: d.proiect } : {}) })}`;
  const bara = h('div', { class: 'card nu-tipari raport-bara' },
    h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } },
      meta.luni
        ? h('div', { class: 'actions', role: 'tablist' },
            h('button', { class: `btn ${tip === 'luni' ? 'btn-primary' : ''}`, role: 'tab', 'aria-selected': String(tip === 'luni'), onclick: () => mergi({ tip: null }) }, '📅 Pe luni'),
            h('button', { class: `btn ${tip === 'proiect' ? 'btn-primary' : ''}`, role: 'tab', 'aria-selected': String(tip === 'proiect'), onclick: () => mergi({ tip: 'proiect' }) }, '🎯 Pe proiect'))
        : null,
      tip === 'proiect' && Object.keys(meta.proiecte).length > 1
        ? h('label', { class: 'field' }, h('span', {}, 'Proiectul'), h('select', { onchange: (e) => mergi({ proiect: e.target.value }) }, Object.entries(meta.proiecte).map(([k, t]) => h('option', { value: k, selected: k === d.proiect }, t))))
        : null,
      h('label', { class: 'field' }, h('span', {}, 'De la'), deLa),
      h('label', { class: 'field' }, h('span', {}, 'Până la'), panaLa),
      h('button', { class: 'btn', onclick: arata }, 'Arată raportul'),
      h('a', { class: 'btn', href: csv, download: '' }, '⬇️ Pentru Excel'),
      h('button', { class: 'btn', onclick: () => window.print() }, '🖨️ Tipărește')),
    err);

  const titlu = tip === 'luni' ? `Raport pe luni · ${textPerioada(d)}` : `Raport pe proiect: ${d.proiect_text} · ${textPerioada(d)}`;
  return h('div', { class: 'raport-contab' },
    pageHead('📊 Rapoarte', { sub: 'Din ce e deja trecut în platformă (ALOP, CAB, OPME, plata cu ora, pontaj, EduSAL, documentele proiectului), pe luni sau pe proiect. Nu se calculează nimic nou.' }),
    bara,
    h('div', { class: 'raport-antet' },
      h('h2', {}, titlu),
      h('p', { class: 'muted small' }, `${d.scoala?.name || ''}${d.scoala?.cui ? ` · CIF ${d.scoala.cui}` : ''} · întocmit pe ${zi(meta.azi)}`),
      h('div', { class: 'note raport-nota' }, `⚠️ ${d.nota}`)),
    tip === 'luni' ? peLuni(d) : peProiect(d, orgId),
  );
}

function peLuni(d) {
  const FZ = d.faze;
  const t = d.alop.total;
  const coloaneFaze = [
    { label: 'Luna', render: (x) => b(x, x.luna_text) },
    ...FZ.map((f) => ({ label: f.text, class: 'num', render: (x) => b(x, x[f.cheie].n ? `${x[f.cheie].n} · ${lei(x[f.cheie].suma)}` : '—') })),
  ];
  return h('div', {},
    h('div', { class: 'tiles' },
      tile('Angajamente aprobate', lei(t.aprobare_angajament.suma), `${t.aprobare_angajament.n} dosare`),
      tile('Plăți', lei(t.plata.suma), `${t.plata.n} dosare`),
      tile('Plata cu ora', `${ore(d.pco_total.aprobate)} ore`, `aprobate · ${ore(d.pco_total.neaprobate)} ore neaprobate încă`),
      tile('Pontaj', `${ore(d.pontaj_total)} ore`, `${new Set(d.pontaj.map((x) => x.user_id)).size} persoane`)),
    card('🧾 ALOP pe faze, pe luni',
      h('div', {},
        h('p', { class: 'muted small' }, 'Fiecare dosar intră în luna în care a făcut pasul (propunerea, aprobarea angajamentului, lichidarea, aprobarea ordonanțării, plata). Dosarele anulate nu se numără.'),
        table(coloaneFaze, [...d.alop.pe_luni, total({ luna_text: 'Total', ...t })]),
        d.alop.anulate ? h('p', { class: 'muted small' }, `Dosare anulate în perioadă: ${d.alop.anulate}.`) : null)),
    card('📑 Pe surse și articole bugetare',
      table([
        { label: 'Sursa', render: (a) => a.sursa_text },
        { label: 'Articolul', render: (a) => a.articol },
        { label: 'Indicatorul din CAB', render: (a) => a.indicatori.join(', ') || h('span', { class: 'muted' }, '—') },
        { label: 'Angajat', class: 'num', render: (a) => lei(a.angajat) },
        { label: 'Ordonanțat', class: 'num', render: (a) => lei(a.ordonantat) },
        { label: 'Plătit', class: 'num', render: (a) => lei(a.platit) },
        { label: 'Fără cod CAB', class: 'num', render: (a) => (a.fara_cod ? h('span', { class: 'badge warn' }, String(a.fara_cod)) : '0') },
      ], d.pe_articole, { empty: 'Nicio angajare, ordonanțare sau plată în perioada aleasă.' })),
    card('💸 Loturi de plăți (OPME)',
      table([
        { label: 'Lotul', render: (l) => h('b', {}, l.cod) },
        { label: 'Data plății', render: (l) => zi(l.data_plata) },
        { label: 'Sursa', render: (l) => l.sursa_text },
        { label: 'Starea', render: (l) => h('span', { class: `badge ${l.stare === 'platit' ? 'good' : 'warn'}` }, l.stare_text) },
        { label: 'Plăți', class: 'num', render: (l) => String(l.plati) },
        { label: 'Total', class: 'num', render: (l) => lei(l.total) },
        { label: 'Nr. OPME / recipisa', render: (l) => l.referinta || '' },
      ], d.loturi, { empty: 'Niciun lot de plăți cu data în perioada aleasă.' })),
    card('🕐 Plata cu ora (PCO)',
      table([
        { label: 'Persoana', render: (x) => h('div', {}, h('b', {}, x.nume), h('div', { class: 'muted small' }, x.functie)) },
        { label: 'Luna', render: (x) => x.luna_text },
        { label: 'Ore', class: 'num', render: (x) => ore(x.ore) },
        { label: 'Starea lunii', render: (x) => h('span', { class: `badge ${x.stare === 'aprobata' ? 'good' : x.stare === 'trimisa' ? 'warn' : ''}` }, x.stare_text) },
      ], d.pco, { empty: 'Nu sunt ore plătite cu ora în perioada aleasă.' })),
    card('⏱️ Pontaj',
      table([
        { label: 'Persoana', render: (x) => b(x, x.nume) },
        { label: 'Rolul', render: (x) => x.rol_text || '' },
        { label: 'Luna', render: (x) => x.luna_text || '' },
        { label: 'Ore', class: 'num', render: (x) => b(x, ore(x.ore)) },
        { label: 'Zile', class: 'num', render: (x) => (x._total ? '' : String(x.zile)) },
        { label: 'Semnătura', render: (x) => (x._total ? '' : h('span', { class: `badge ${x.semnatura === 'semnat' ? 'good' : x.semnatura === 'modificat' ? 'bad' : 'warn'}`, title: x.semnatura_text }, { semnat: '✍️ Semnat', modificat: 'Modificat după semnare', nesemnat: 'Nesemnat' }[x.semnatura] || '')) },
      ], d.pontaj.length ? [...d.pontaj, total({ nume: 'Total', ore: d.pontaj_total })] : [], { empty: 'Nimeni nu a trecut ore în pontaj în perioada aleasă.' })),
    card('💶 Salarii (EduSAL): variabilele lunii',
      h('div', {},
        h('p', { class: 'muted small' }, 'Brutul și netul sunt cele din statul primit din EduSAL (lipit de contabilitate), nu calculate de platformă.'),
        table([
          { label: 'Luna', render: (s) => s.luna_text },
          { label: 'Starea', render: (s) => h('span', { class: `badge ${s.stare === 'preluata' ? 'good' : s.stare === 'trimisa' ? 'warn' : ''}` }, s.stare_text) },
          { label: 'Variabile', class: 'num', render: (s) => String(s.variabile) },
          { label: 'Zile CO / CM / CFP / absențe', class: 'num', render: (s) => `${s.zile_co} / ${s.zile_cm} / ${s.zile_cfp} / ${s.zile_absente}` },
          { label: 'Alte modificări', class: 'num', render: (s) => String(s.alte) },
          { label: 'Ore PCO aprobate', class: 'num', render: (s) => ore(s.ore_pco_aprobate) },
          { label: 'Statul primit', class: 'num', render: (s) => (s.stat ? `${s.stat.persoane} pers. · brut ${lei(s.stat.brut)} · net ${lei(s.stat.net)}` : h('span', { class: 'muted' }, 'neîncărcat')) },
        ], d.salarii))),
  );
}

function peProiect(d, orgId) {
  const c = d.cheltuieli;
  const fara = (text) => h('p', { class: 'muted' }, text);
  return h('div', {},
    h('div', { class: 'tiles' },
      c ? tile('Angajat', lei(c.total.angajat), `în curs de angajare: ${lei(c.total.in_curs)}`) : null,
      c ? tile('Plătit', lei(c.total.platit), `rămas de plătit: ${lei(c.total.angajat - c.total.platit)}`) : null,
      d.pontaj ? tile('Ore pontate', `${ore(d.pontaj.total)} ore`, `${d.pontaj.persoane.length} persoane, în perioada aleasă`) : null,
      d.documente ? tile('Documente', String(d.documente.total), `${d.documente.categorii.length} categorii`) : null),
    card('🧾 Cheltuielile proiectului (toate, de la început)',
      c
        ? h('div', {},
            h('p', { class: 'muted small' }, 'Dosarele din ALOP legate de proiect (la propunere sau cu „🎯 Proiectul” din fișa dosarului). Dosarele anulate nu intră.'),
            table([
              { label: 'Nr.', render: (x) => h('a', { href: `/scoala/${orgId}/alop`, 'data-link': '' }, x.cod) },
              { label: 'Obiectul', render: (x) => h('div', {}, x.obiect, h('div', { class: 'muted small' }, `${x.beneficiar} · ${x.articol}`)) },
              { label: 'Suma', class: 'num', render: (x) => lei(x.lichidat ?? x.suma) },
              { label: 'Starea', render: (x) => h('span', { class: `badge ${x.stare === 'platit' ? 'good' : ''}` }, x.stare_text) },
              { label: 'CAB', render: (x) => x.cab_cod || h('span', { class: 'muted' }, '—') },
              { label: 'Plătit la', render: (x) => zi(x.platit_la) },
            ], c.dosare, { empty: 'Niciun dosar ALOP nu e încă legat de proiect.' }),
            c.pe_articole.length
              ? table([
                  { label: 'Sursa', render: (a) => b(a, a.sursa_text) },
                  { label: 'Articolul', render: (a) => a.articol || '' },
                  { label: 'Angajat', class: 'num', render: (a) => b(a, lei(a.angajat)) },
                  { label: 'Ordonanțat', class: 'num', render: (a) => b(a, lei(a.ordonantat)) },
                  { label: 'Plătit', class: 'num', render: (a) => b(a, lei(a.platit)) },
                  { label: 'Rămas de plătit', class: 'num', render: (a) => b(a, lei(a.angajat - a.platit)) },
                ], [...c.pe_articole, total({ sursa_text: 'Total', ...c.total })])
              : null)
        : fara('Cheltuielile le văd directorul, contabilitatea și secretariatul (ca în 🧾 ALOP și CFP).')),
    c
      ? card('📅 Cheltuielile pe luni (în perioada aleasă)',
          table([
            { label: 'Luna', render: (l) => b(l, l.luna_text) },
            { label: 'Angajamente aprobate', class: 'num', render: (l) => b(l, lei(l.angajat)) },
            { label: 'Plăți', class: 'num', render: (l) => b(l, lei(l.platit)) },
          ], [...c.pe_luni, total({ luna_text: 'Total', angajat: c.pe_luni.reduce((s, l) => s + l.angajat, 0), platit: c.pe_luni.reduce((s, l) => s + l.platit, 0) })]))
      : null,
    card('⏱️ Pontajul personalului de proiect',
      d.pontaj
        ? h('div', {},
            h('p', { class: 'muted small' }, 'Echipa de proiect (din 🎯 PRIMII) și conturile de personal de proiect: toate orele trecute de ei în ⏱️ Pontaj, pe luni.'),
            table([
              { label: 'Persoana', render: (x) => b(x, x._total ? 'Total' : h('div', {}, h('b', {}, x.nume), h('div', { class: 'muted small' }, x.roluri.join(', ')))) },
              ...d.pontaj.luni.map((l, i) => ({ label: l.luna_text, class: 'num', render: (x) => b(x, ore(x._total ? d.pontaj.persoane.reduce((s, p) => s + p.luni[i].ore, 0) : x.luni[i].ore)) })),
              { label: 'Total', class: 'num', render: (x) => h('b', {}, ore(x.ore)) },
            ], d.pontaj.persoane.length ? [...d.pontaj.persoane, total({ ore: d.pontaj.total })] : [], { empty: 'Echipa de proiect nu are încă membri.' }))
        : fara('Pontajul îl văd directorul, secretariatul, contabilitatea și conducerea proiectului.')),
    card('📁 Documentele proiectului, pe categorii',
      d.documente
        ? d.documente.categorii.length
          ? h('div', {}, d.documente.categorii.map((cat) => h('div', { class: 'raport-categorie' },
              h('h3', {}, `${cat.text} (${cat.documente.length})`),
              h('ul', {}, cat.documente.map((x) => h('li', {}, x.titlu, h('span', { class: 'muted small' }, ` · ${x.nume} · ${zi(x.data)}${x.de_la ? ` · ${x.de_la}` : ''}`)))))))
          : fara('Încă nu s-a încărcat niciun document (din 📁 Documente).')
        : fara('Documentele le văd echipa proiectului și personalul școlii.')),
  );
}

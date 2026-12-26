// 📝 Evaluarea inițială și evaluarea finală la clasele I–IV, pe materiile cu test scris (cea inițială, din materia anului
// trecut, la începutul anului; comparația inițial–final pe clasă, cu legătura spre învățarea remedială): dosarul fiecărui test (matricea de specificații,
// testul de tipărit, baremul cu descriptorii de performanță), trecerea punctajelor pe itemi, calificativul propus după o
// regulă fixă și confirmat de învățător, analiza rezultatelor cu măsurile (de predat comisiei metodice).
// Testele sunt scrise de noi, pe competențele specifice din programele școlare.
import { api } from '../api.js';
import { h, card, pageHead, toast, confirmModal, fmtDate } from '../ui.js';
import { tiparit, ordinePotrivire } from './evaluare-nationala.js';

const LITERE = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const CALIF = ['FB', 'B', 'S', 'I'];
const NUME_CALIF = { FB: 'Foarte bine', B: 'Bine', S: 'Suficient', I: 'Insuficient' };
const NIVEL_COMP = { formata: ['✅', 'formată', 'ir-formata'], in_curs: ['🟡', 'în curs de formare', 'ir-in-curs'], de_recuperat: ['🔴', 'de recuperat', 'ir-neformata'] };
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');
const tabelHtml = (tb) => `<table class="grila"><tr>${tb.cap.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${tb.randuri.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
const randuri = (n) => `<div class="linii">${'<div class="linie"></div>'.repeat(n)}</div>`;
const antet = (t, ce) => `<div class="antet"><span>${esc(t.fel_nume)} · ${esc(t.clasa_nume)} · ${esc(ce)}</span><span>${esc(t.materie_nume)}</span></div>`;
const REGULA = 'Calificativul la test se propune din descriptorii atinși la itemi (FB = 4, B = 3, S = 2, I = 1; un item fără răspuns = I): media de la 3,5 în sus = FB, de la 2,5 = B, de la 1,5 = S, sub 1,5 = I. Este regula aplicației; învățătorul confirmă sau schimbă calificativul.';

// ---------- documentele de tipărit ----------
/** Matricea de specificații: competențele specifice × nivelurile cognitive, cu itemii, punctele și ponderile. */
export function matriceHtml(t) {
  const m = t.matrice;
  const niv = Object.keys(t.niveluri_cognitive);
  const sursa = t.sursa_programa?.act ? `Competențele specifice sunt din programa școlară (${esc(t.sursa_programa.act)}).` : 'Competențele specifice sunt din programa școlară în vigoare.';
  return `${antet(t, 'matricea de specificații')}
  <h1>Matricea de specificații: ${esc(t.titlu)}</h1>
  <p class="sub">${t.itemi.length} itemi · ${t.total} de puncte · ${t.durata} de minute.${t.fel === 'initial' ? ` Din programa de ${esc(t.din_clasa_nume)} (${esc(t.disciplina_programa)}).` : ''} În celule: numerele itemilor.</p>
  <table class="grila"><tr><th class="st">Competențe specifice</th>${niv.map((k) => `<th>${esc(t.niveluri_cognitive[k])}</th>`).join('')}<th>Puncte</th><th>Pondere</th></tr>
  ${m.randuri.map((r) => `<tr><td class="st"><b>${esc(r.cod)}</b> ${esc(r.text)}</td>${niv.map((k) => `<td>${r[k].join(', ') || ''}</td>`).join('')}<td>${String(r.puncte).replace('.', ',')}</td><td>${r.pondere}%</td></tr>`).join('')}
  <tr><th class="st">Total</th>${niv.map((k) => `<th>${m.coloane[k].puncte} p · ${m.coloane[k].pondere}%</th>`).join('')}<th>${m.total}</th><th>100%</th></tr></table>
  <p class="nota">${sursa} Punctele unui item cu mai multe competențe se împart egal între ele. Test scris de sKOOLplay pe competențele din programă; nu este un test oficial.</p>`;
}

/** Testul de tipărit, pentru elevi: datele elevului, textele, itemii, loc de răspuns și căsuța de punctaj. */
export function testHtml(t) {
  const texte = (t.texte || []).map((x) => `<section class="text"><h2>${esc(x.titlu)}</h2>${x.paragrafe.map((p) => `<p>${linii(p)}</p>`).join('')}${x.autor ? `<p class="sub" style="text-align:right">${esc(x.autor)}</p>` : ''}${x.tabel ? tabelHtml(x.tabel) : ''}</section>`).join('');
  const item = (it) => {
    let corp = '';
    if (it.tip === 'alegere-multipla') corp = `<ol class="intrebari">${it.intrebari.map((q) => `<li>${esc(q.text)}<div class="var">${q.variante.map((v, i) => `<span>${LITERE[i]}) ${esc(v)}</span>`).join('')}</div></li>`).join('')}</ol>`;
    else if (it.tip === 'adevarat-fals') corp = `<table class="af">${it.afirmatii.map((a, i) => `<tr><td>${LITERE[i]}) ${esc(a.text)}</td><td class="casuta">A / F</td></tr>`).join('')}</table>`;
    else if (it.tip === 'potrivire') {
      const ord = ordinePotrivire(t.id, it);
      corp = `<table class="potr">${it.perechi.map((p, i) => `<tr><td>${i + 1}. ${esc(p[0])}</td><td class="leg">____</td><td>${LITERE[i]}) ${esc(it.perechi[ord[i]][1])}</td></tr>`).join('')}</table>`;
    }
    return `<li class="item"><div class="cer"><span class="pct">____ / ${it.max} p</span><b>${it.nr}.</b> ${linii(it.cerinta)}</div>${it.tabel ? tabelHtml(it.tabel) : ''}${corp}${it.spatiu ? randuri(it.spatiu) : ''}</li>`;
  };
  return `${antet(t, 'test')}
  <h1>${esc(t.titlu)}</h1>
  <table class="date-elev"><tr><td>Numele și prenumele:</td><td class="camp"></td><td style="width:60px">Data:</td><td class="camp" style="width:120px"></td></tr></table>
  <p class="indic">Citește cu atenție fiecare cerință. Lucrează singur și scrie citeț. Ai la dispoziție ${t.durata} de minute.</p>
  ${texte}<ol class="itemi">${t.itemi.map(item).join('')}</ol>
  <p class="nota">Test scris de sKOOLplay pe competențele din programa școlară. Nu este un test oficial.</p>`;
}

/** Baremul de corectare, cu descriptorii de performanță pe fiecare item și regula calificativului. */
export function baremHtml(t) {
  const asteptat = (it) => {
    if (it.tip === 'alegere-multipla') return `<p><b>Răspunsuri:</b> ${it.intrebari.map((q, i) => `${i + 1}. ${LITERE[q.corect]}) ${esc(q.variante[q.corect])}`).join(' · ')}</p>`;
    if (it.tip === 'adevarat-fals') return `<p><b>Răspunsuri:</b> ${it.afirmatii.map((a, i) => `${LITERE[i]}) ${a.corect ? 'A' : 'F'}`).join(' · ')}</p>`;
    if (it.tip === 'potrivire') {
      const ord = ordinePotrivire(t.id, it);
      return `<p><b>Răspunsuri:</b> ${it.perechi.map((_, i) => `${i + 1} – ${LITERE[ord.indexOf(i)]}`).join(' · ')}</p>`;
    }
    return '';
  };
  const prag = (it, k) => (k === 'I' ? `sub ${it.praguri.S} p` : k === 'FB' ? `${it.praguri.FB} p` : `${it.praguri[k]}${it.praguri[k] + 1 < it.praguri[k === 'B' ? 'FB' : 'B'] ? `–${it.praguri[k === 'B' ? 'FB' : 'B'] - 1}` : ''} p`);
  return `${antet(t, 'barem și descriptori de performanță')}
  <h1>Barem: ${esc(t.titlu)}</h1>
  <p class="sub">Total ${t.total} de puncte. Pentru fiecare item se acordă un singur punctaj din barem; descriptorul atins rezultă din punctaj.</p>
  <table class="grila barem"><tr><th>Item</th><th class="st">Răspuns și punctaj</th><th class="st">Descriptori de performanță</th></tr>${t.itemi
    .map((it) => `<tr><td><b>${it.nr}</b><br><small>${it.max} p<br>CS ${esc(it.competente.join(', '))}</small></td><td class="st"><div class="cer-mica">${linii(it.cerinta)}</div>${asteptat(it)}${it.barem.map((r) => `<div><b>${r.puncte} p</b> – ${esc(r.descriere)}</div>`).join('')}</td><td class="st desc">${CALIF.map((k) => `<div><b>${k}</b> <small>(${prag(it, k)})</small> – ${esc(it.descriptori[k])}</div>`).join('')}</td></tr>`)
    .join('')}</table>
  <p><b>Calificativul la test.</b> ${esc(REGULA)}</p>
  <p class="nota">Test scris de sKOOLplay pe competențele din programa școlară. Nu este un test oficial.</p>`;
}

/** Analiza rezultatelor, de predat comisiei metodice: fără numele elevilor. */
function analizaHtml(d, t, r, masuri, cmp) {
  const cal = r.toate_confirmate ? r.confirmate_dist : null;
  const dist = cal || r.propuse;
  const pr = (n) => (r.prezenti ? `${Math.round((100 * n) / r.prezenti)}%` : '—');
  const grup = (k) => r.competente.filter((c) => c.nivel === k);
  return `${antet(t, 'analiza rezultatelor')}
  <h1>Analiza rezultatelor: ${esc(t.fel_nume.toLowerCase())}, ${esc(t.materie_nume)}</h1>
  <p class="sub">${esc(d.scoala)} · ${esc(d.clasa_nume)} · anul școlar ${esc(d.an)} · învățător: ${esc(d.invatator || '______________')} · testul din ${esc(fmtDate(r.sesiune.zi))}</p>
  <h2>1. Date generale</h2>
  <p>Elevi înscriși: <b>${r.inscrisi}</b> · au susținut testul: <b>${r.prezenti}</b> · absenți: <b>${r.absenti}</b>${r.netrecuti ? ` · fără rezultate trecute: ${r.netrecuti}` : ''}. Media punctelor: ${r.media ?? '—'}% din ${r.test.total} de puncte.</p>
  <h2>2. Calificativele${cal ? '' : ' (propuse, neconfirmate încă de învățător)'}</h2>
  <table class="grila"><tr><th>Calificativ</th>${CALIF.map((k) => `<th>${k}</th>`).join('')}</tr><tr><td>Număr de elevi</td>${CALIF.map((k) => `<td>${dist[k]}</td>`).join('')}</tr><tr><td>Procent</td>${CALIF.map((k) => `<td>${pr(dist[k])}</td>`).join('')}</tr></table>
  <h2>3. Rezultatele pe itemi</h2>
  <table class="grila"><tr><th>Item</th><th>CS</th><th>Nivel</th><th>Din puncte</th>${CALIF.map((k) => `<th>${k}</th>`).join('')}</tr>${r.itemi.map((x) => `<tr><td>${x.nr}</td><td>${esc(x.competente.join(', '))}</td><td>${esc(t.niveluri_cognitive[x.nivel])}</td><td>${x.procent ?? '—'}%</td>${CALIF.map((k) => `<td>${x.descriptori[k]}</td>`).join('')}</tr>`).join('')}</table>
  <h2>4. Competențele</h2>
  <table class="grila"><tr><th class="st">Competența specifică</th><th>Itemi</th><th>Din puncte</th><th>Starea</th></tr>${r.competente.map((c) => `<tr><td class="st"><b>${esc(c.cod)}</b> ${esc(c.text)}</td><td>${c.itemi.join(', ')}</td><td>${c.procent ?? '—'}%</td><td>${c.nivel ? NIVEL_COMP[c.nivel][1] : '—'}</td></tr>`).join('')}</table>
  <p>Formate (75% sau mai mult): ${esc(grup('formata').map((c) => c.cod).join(', ') || '—')}. În curs de formare (50–74%): ${esc(grup('in_curs').map((c) => c.cod).join(', ') || '—')}. De recuperat (sub 50%): ${esc(grup('de_recuperat').map((c) => c.cod).join(', ') || '—')}.</p>
  ${t.fel === 'final' && cmp ? `<h2>5. Comparația cu evaluarea inițială</h2>${comparatieHtml(cmp)}` : ''}
  <h2>${t.fel === 'final' && cmp ? 6 : 5}. Măsuri</h2><p>${linii(masuri || '—')}</p>
  <div class="semn"><span>Învățător: ____________________</span><span>Data: ____________</span></div>
  <p class="nota">Document de lucru pentru comisia metodică. ${esc(REGULA)}</p>`;
}

/** Comparația evaluare inițială – evaluare finală (fără numele elevilor). */
function comparatieHtml(c) {
  const pr = (d, k, n) => (n ? `${d[k]} (${Math.round((100 * d[k]) / n)}%)` : '—');
  return `<table class="grila"><tr><th class="st"></th><th>Data</th><th>Au susținut</th><th>Media</th>${CALIF.map((k) => `<th>${k}</th>`).join('')}</tr>
  ${[['Evaluarea inițială', c.initial], ['Evaluarea finală', c.final]].map(([n, x]) => `<tr><td class="st">${n}${x.doar_propuse ? ' <small>(propuse)</small>' : ''}</td><td>${esc(fmtDate(x.zi))}</td><td>${x.prezenti}</td><td>${x.media}%</td>${CALIF.map((k) => `<td>${pr(x.distributie, k, x.prezenti)}</td>`).join('')}</tr>`).join('')}</table>
  <p>Elevii care au dat ambele teste: <b>${c.elevi.comparati}</b> · au urcat cel puțin un calificativ: <b>${c.elevi.au_urcat}</b> · au rămas la același: <b>${c.elevi.la_fel}</b> · au coborât: <b>${c.elevi.au_coborat}</b>.</p>
  ${c.generale ? `<table class="grila"><tr><th class="st">Competența generală</th><th>Inițial</th><th>Final</th><th>Diferența</th></tr>${c.generale.map((g) => `<tr><td class="st"><b>${esc(g.cod)}</b> ${esc(g.text)}</td><td>${g.initial ?? '—'}%</td><td>${g.final ?? '—'}%</td><td>${g.initial != null && g.final != null ? `${g.final - g.initial > 0 ? '+' : ''}${g.final - g.initial}` : '—'}</td></tr>`).join('')}</table>` : ''}
  <p class="nota">${c.nota ? `${esc(c.nota)} ` : ''}Testul inițial verifică materia anului trecut, cel final materia anului acesta: comparația arată tendința clasei, nu o măsură exactă a progresului.</p>`;
}

/** Tabelul rezultatelor, cu numele elevilor: document intern al învățătorului. */
function tabelRezultateHtml(d, t, r) {
  return `${antet(t, 'tabelul rezultatelor')}
  <h1>Tabelul rezultatelor: ${esc(t.materie_nume)}</h1>
  <p class="sub">${esc(d.clasa_nume)} · testul din ${esc(fmtDate(r.sesiune.zi))} · ${t.itemi.length} itemi · ${t.total} de puncte. În celule: punctajul și descriptorul atins.</p>
  <table class="grila"><tr><th class="st">Elevul</th>${t.itemi.map((it) => `<th>${it.nr}<br><small>/${it.max}</small></th>`).join('')}<th>Total</th><th>Calificativ</th></tr>
  ${r.elevi.map((e) => `<tr><td class="st">${esc(e.nume)}</td>${e.absent ? `<td colspan="${t.itemi.length + 2}">absent</td>` : !e.trecut ? `<td colspan="${t.itemi.length + 2}">netrecut</td>` : `${e.puncte.map((v, i) => `<td>${v == null ? '—' : `${v}<br><small>${e.descriptori[i]}</small>`}</td>`).join('')}<td><b>${e.obtinut}</b></td><td><b>${e.calificativ || `${e.propus || '—'}?`}</b></td>`}</tr>`).join('')}</table>
  <p class="nota">Document intern al învățătorului. „?” = calificativ propus, neconfirmat încă.</p>`;
}

// ---------- pagina ----------
export async function evaluareFinalaPagina({ params, navigate }) {
  const sid = Number(new URLSearchParams(location.search).get('s')) || null;
  const base = `/clasa/${params.id}/evaluare-finala`;
  let d;
  try {
    d = await api.get(`/classes/${params.id}/ef`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  const head = pageHead('📝 Evaluarea inițială și finală', {
    crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, sid ? { label: 'Evaluările', href: base } : { label: 'Evaluările' }],
    sub: 'Evaluarea inițială la începutul anului (din materia anului trecut) și evaluarea finală la sfârșitul anului. Pentru fiecare materie cu test scris: dosarul testului (matricea de specificații, testul, baremul cu descriptorii de performanță), apoi rezultatele pe itemi, calificativele, analiza pentru comisia metodică și comparația inițial–final.',
  });
  if (!d.are) return h('div', {}, head, card('Doar la clasele I–IV', h('p', {}, 'La clasa pregătitoare nu se dau calificative: evaluarea de la sfârșitul anului se face prin raportul anual de evaluare.')));
  if (sid) return h('div', {}, head, await sesiune(d, params.id, sid, base, navigate));
  return h('div', {}, head, lista(d, params.id, base, navigate));
}

/** Rândul unei comparații inițial–final, pe ecran: media, barele calificativelor, câți elevi au urcat. */
function comparatieCard(c, classId) {
  const bare = (x) => h('div', { class: 'ef-cmp-bara', title: CALIF.map((k) => `${k}: ${x.distributie[k]}`).join(', ') },
    ...CALIF.filter((k) => x.distributie[k]).map((k) => h('span', { class: `ef-${k}`, style: `flex:${x.distributie[k]}` }, `${k} ${x.distributie[k]}`)));
  return card(`📈 ${c.materie_nume}: inițial → final`, h('div', {},
    h('div', { class: 'ef-cmp' },
      h('span', { class: 'muted small' }, 'Inițial'), h('b', {}, `${c.initial.media}%`), bare(c.initial),
      h('span', { class: 'muted small' }, 'Final'), h('b', {}, `${c.final.media}%`), bare(c.final)),
    h('p', { class: 'small' }, `Din ${c.elevi.comparati} elevi care au dat ambele teste: ${c.elevi.au_urcat} au urcat cel puțin un calificativ, ${c.elevi.la_fel} au rămas la același, ${c.elevi.au_coborat} au coborât.`),
    c.generale ? h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
      h('tr', {}, h('th', { class: 'st' }, 'Competența generală'), h('th', {}, 'Inițial'), h('th', {}, 'Final')),
      ...c.generale.map((g) => h('tr', {}, h('td', { class: 'st' }, h('b', {}, g.cod), ` ${g.text}`), h('td', {}, g.initial == null ? '—' : `${g.initial}%`), h('td', {}, g.final == null ? '—' : `${g.final}%`))))) : null,
    h('p', { class: 'muted small' }, `${c.nota ? `${c.nota} ` : ''}Testul inițial verifică materia anului trecut, cel final materia anului acesta: comparația arată tendința clasei.`),
    h('div', { class: 'en-butoane' },
      h('a', { class: 'btn btn-sm', href: `/clasa/${classId}/evaluare-finala?s=${c.initial.sesiune_id}`, 'data-link': '' }, '📊 Evaluarea inițială'),
      h('a', { class: 'btn btn-sm', href: `/clasa/${classId}/evaluare-finala?s=${c.final.sesiune_id}`, 'data-link': '' }, '📊 Evaluarea finală')),
  ));
}



async function dosar(classId, testId, fel) {
  try {
    const { test } = await api.get(`/classes/${classId}/ef/teste/${testId}`);
    if (fel === 'matrice') tiparit(`Matricea de specificații: ${test.materie_nume}`, matriceHtml(test));
    else if (fel === 'test') tiparit(`Testul: ${test.materie_nume}`, testHtml(test));
    else if (fel === 'barem') tiparit(`Baremul: ${test.materie_nume}`, baremHtml(test));
    else tiparit(`Dosarul testului: ${test.materie_nume}`, `<div class="pagina">${matriceHtml(test)}</div><div class="pagina">${testHtml(test)}</div><div class="pagina">${baremHtml(test)}</div>`);
  } catch (ex) {
    toast(ex.message, 'error');
  }
}

function lista(d, classId, base, navigate) {
  const sesiuneDe = (testId) => d.sesiuni.find((s) => s.test_id === testId);
  const incepe = async (testId) => {
    try {
      const r = await api.post(`/classes/${classId}/ef/sesiuni`, { test_id: testId, zi: azi() });
      navigate(`${base}?s=${r.id}`);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const carduri = (materii) => materii.map((m) => {
      if (!m.test) return card(m.nume, h('p', { class: 'muted' }, 'Testul pentru această materie e în pregătire.'));
      const s = sesiuneDe(m.test.id);
      return card(m.nume, h('div', {},
        h('p', {}, h('b', {}, m.test.titlu), h('span', { class: 'muted' }, ` · ${m.test.itemi} itemi · ${m.test.total} de puncte · ${m.test.durata} de minute`)),
        h('div', { class: 'en-butoane' },
          h('button', { class: 'btn btn-sm', onclick: () => dosar(classId, m.test.id, 'matrice') }, '📐 Matricea'),
          h('button', { class: 'btn btn-sm', onclick: () => dosar(classId, m.test.id, 'test') }, '📄 Testul'),
          h('button', { class: 'btn btn-sm', onclick: () => dosar(classId, m.test.id, 'barem') }, '✅ Baremul și descriptorii'),
          h('button', { class: 'btn btn-sm', onclick: () => dosar(classId, m.test.id, 'tot') }, '🗂️ Tot dosarul')),
        h('div', { class: 'ef-stare' },
          s
            ? [h('span', {}, `Dat pe ${fmtDate(s.zi)} · ${s.trecuti} ${s.trecuti === 1 ? 'elev' : 'elevi'} cu punctaje · ${s.confirmate} calificative confirmate`), h('a', { class: 'btn btn-primary btn-sm', href: `${base}?s=${s.id}`, 'data-link': '' }, '📊 Rezultatele și analiza')]
            : d.poate
              ? h('button', { class: 'btn btn-primary btn-sm', onclick: () => incepe(m.test.id) }, '✏️ Trec rezultatele')
              : h('span', { class: 'muted small' }, 'Rezultatele le trece învățătorul clasei.')),
      ));
    });
  return h('div', { class: 'stack' },
    ...(d.comparatii || []).map((c) => comparatieCard(c, classId)),
    h('h2', { class: 'ef-titlu' }, '🌱 Evaluarea inițială'),
    h('p', { class: 'muted' }, `La începutul anului, din materia anului trecut: arată de unde pornește clasa. Câte un test pe materie; ${d.clasa === 'clasa I' ? 'la clasa I, din clasa pregătitoare (învățătorul citește cerințele cu voce tare)' : 'materiile noi din acest an nu au test inițial'}.`),
    ...carduri(d.materii_initial || []),
    h('h2', { class: 'ef-titlu' }, '🏁 Evaluarea finală'),
    h('p', { class: 'muted' }, `Testele finale pentru ${d.clasa}, câte unul pe materie. Tipăriți dosarul, dați testul la clasă, apoi treceți punctajele: aplicația propune calificativele și face analiza rezultatelor.`),
    ...carduri(d.materii),
    h('p', { class: 'muted small' }, `${REGULA} Testele sunt scrise de sKOOLplay pe competențele specifice din programele școlare; nu sunt teste oficiale. Calificativele de aici nu se trec singure în catalog.`),
  );
}

async function sesiune(d, classId, sid, base, navigate) {
  let date;
  try {
    date = await api.get(`/classes/${classId}/ef/sesiuni/${sid}`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  const { test } = date;
  const zona = h('div', { class: 'stack' });
  const deseneaza = (r) => zona.replaceChildren(...[
    grila(classId, sid, test, r, date.poate, deseneaza),
    analiza(d, classId, sid, test, r, date.poate, deseneaza, date.comparatie),
    r.remediala ? remedialaCard(r.remediala, classId) : null,
    date.comparatie ? comparatieCard(date.comparatie, classId) : null,
  ].filter(Boolean));
  deseneaza(date.raport);
  const ziEl = h('input', { type: 'date', value: date.raport.sesiune.zi, disabled: !date.poate, 'aria-label': 'Data testului' });
  ziEl.onchange = async () => {
    try {
      await api.put(`/classes/${classId}/ef/sesiuni/${sid}`, { zi: ziEl.value });
      toast('Am schimbat data testului.');
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  return h('div', { class: 'stack' },
    card(`${test.materie_nume}: ${test.titlu}`, h('div', {},
      h('p', { class: 'muted' }, `${test.fel_nume}${test.fel === 'initial' ? ` (din materia de ${test.din_clasa_nume})` : ''} · ${test.clasa_nume} · ${test.itemi.length} itemi · ${test.total} de puncte · ${test.durata} de minute`),
      h('div', { class: 'en-butoane' },
        h('label', { class: 'ef-zi' }, 'Data testului: ', ziEl),
        h('button', { class: 'btn btn-sm', onclick: () => tiparit(`Dosarul testului: ${test.materie_nume}`, `<div class="pagina">${matriceHtml(test)}</div><div class="pagina">${testHtml(test)}</div><div class="pagina">${baremHtml(test)}</div>`) }, '🗂️ Dosarul testului'),
        h('button', { class: 'btn btn-sm', onclick: () => tiparit(`Baremul: ${test.materie_nume}`, baremHtml(test)) }, '✅ Baremul'),
        date.poate
          ? h('button', {
              class: 'btn btn-sm btn-danger', onclick: async () => {
                if (!(await confirmModal({ title: 'Ștergeți testul dat?', message: 'Se șterg punctajele, calificativele și măsurile trecute la acest test.', confirmLabel: 'Șterge', danger: true }))) return;
                try {
                  await api.del(`/classes/${classId}/ef/sesiuni/${sid}`);
                  navigate(base);
                } catch (ex) {
                  toast(ex.message, 'error');
                }
              },
            }, '🗑️ Șterge')
          : null),
    )),
    zona,
  );
}

/** Tabelul elev × item: punctajul din barem, descriptorul atins, totalul, calificativul propus și cel confirmat. */
function grila(classId, sid, test, r, poate, deseneaza) {
  const stare = new Map(r.elevi.map((e) => [e.id, { absent: e.absent, puncte: [...e.puncte], calificativ: e.calificativ, schimbat: false }]));
  const propus = (s) => {
    if (s.absent || s.puncte.every((v) => v == null)) return null;
    const m = test.itemi.reduce((a, it, i) => a + ({ FB: 4, B: 3, S: 2, I: 1 })[nivelItem(it, s.puncte[i] ?? 0)], 0) / test.itemi.length;
    return m >= 3.5 ? 'FB' : m >= 2.5 ? 'B' : m >= 1.5 ? 'S' : 'I';
  };
  const rand = (e) => {
    const s = stare.get(e.id);
    const totalEl = h('td', { class: 'en-total' });
    const calSel = h('select', {
      class: 'en-punct ef-calif', 'aria-label': `${e.nume}, calificativul`, disabled: !poate || s.absent,
      onchange: () => {
        s.calificativ = calSel.value || null;
        s.schimbat = true;
      },
    });
    const actualizeaza = () => {
      const p = propus(s);
      totalEl.textContent = s.absent ? 'absent' : s.puncte.every((v) => v == null) ? '—' : `${s.puncte.reduce((a, v) => a + (v || 0), 0)} / ${test.total}`;
      calSel.replaceChildren(h('option', { value: '' }, p ? `${p}?` : '—'), ...CALIF.map((k) => h('option', { value: k, selected: s.calificativ === k }, k)));
      calSel.title = p ? `Propus: ${NUME_CALIF[p]}. Alegeți calificativul ca să-l confirmați.` : '';
      calSel.disabled = !poate || s.absent;
    };
    const selecturi = test.itemi.map((it, i) => {
      const sel = h('select', {
        class: 'en-punct', 'aria-label': `${e.nume}, itemul ${it.nr}`, disabled: !poate || s.absent,
        onchange: () => {
          s.puncte[i] = sel.value === '' ? null : Number(sel.value);
          s.schimbat = true;
          coloreaza(sel, it, s.puncte[i]);
          actualizeaza();
        },
      }, h('option', { value: '' }, '—'), ...Array.from({ length: it.max + 1 }, (_, k) => h('option', { value: k, selected: s.puncte[i] === k }, String(k))));
      coloreaza(sel, it, s.puncte[i]);
      return h('td', {}, sel);
    });
    const abs = h('input', {
      type: 'checkbox', checked: s.absent, disabled: !poate, 'aria-label': `${e.nume} a lipsit`,
      onchange: () => {
        s.absent = abs.checked;
        s.schimbat = true;
        selecturi.forEach((td) => (td.firstChild.disabled = s.absent));
        actualizeaza();
      },
    });
    actualizeaza();
    return h('tr', {}, h('td', { class: 'st en-nume' }, e.nume), h('td', {}, abs), ...selecturi, totalEl, h('td', {}, calSel));
  };
  const trimite = async (url, corp, mesaj, metoda = 'put') => {
    try {
      const x = await api[metoda](url, corp);
      toast(mesaj(x));
      deseneaza(x.raport);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const salveaza = h('button', {
    class: 'btn btn-primary',
    onclick: async () => {
      const rezultate = [...stare.entries()].filter(([, s]) => s.schimbat).map(([id, s]) => (s.absent ? { student_id: id, absent: true } : s.puncte.every((v) => v == null) ? { student_id: id, sterge: true } : { student_id: id, puncte: s.puncte, calificativ: s.calificativ }));
      if (!rezultate.length) return toast('Nu ați schimbat nimic.');
      salveaza.disabled = true;
      await trimite(`/classes/${classId}/ef/sesiuni/${sid}/punctaje`, { rezultate }, (x) => `Am salvat rezultatele pentru ${x.salvate} elevi.`);
      salveaza.disabled = false;
    },
  }, '💾 Salvează');
  const confirma = h('button', {
    class: 'btn', disabled: !r.prezenti || r.toate_confirmate,
    onclick: () => {
      if ([...stare.values()].some((s) => s.schimbat)) return toast('Salvați întâi rezultatele schimbate.', 'error');
      trimite(`/classes/${classId}/ef/sesiuni/${sid}/confirma`, {}, (x) => (x.confirmate ? `Am confirmat ${x.confirmate} calificative propuse.` : 'Nu era nimic de confirmat.'), 'post');
    },
  }, '✔ Confirm calificativele propuse');
  return card('✏️ Rezultatele pe itemi', h('div', {},
    h('p', { class: 'muted small' }, poate
      ? 'Pentru fiecare elev și fiecare item alegeți punctajul din barem; culoarea arată descriptorul atins (verde FB, albastru B, galben S, roșu I). În ultima coloană, „FB?” e calificativul propus: alegeți-l ca să-l confirmați sau alegeți altul. Bifați „a lipsit” pentru elevii absenți. Puteți salva oricând.'
      : 'Rezultatele trecute de învățătorul clasei.'),
    h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila en-grila' },
      h('thead', {}, h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'A lipsit'), ...test.itemi.map((it) => h('th', { title: it.cerinta }, `${it.nr}`, h('small', {}, ` /${it.max}`))), h('th', {}, 'Total'), h('th', {}, 'Calificativ'))),
      h('tbody', {}, r.elevi.map(rand)),
    )),
    poate ? h('div', { class: 'en-butoane', style: 'margin-top:12px' }, salveaza, confirma) : null,
  ));
}
const nivelItem = (it, p) => (p == null ? null : p >= it.praguri.FB ? 'FB' : p >= it.praguri.B ? 'B' : p >= it.praguri.S ? 'S' : 'I');
function coloreaza(sel, it, p) {
  const n = nivelItem(it, p);
  for (const k of CALIF) sel.classList.toggle(`ef-${k}`, n === k);
}

function bulina(nivel, procent) {
  if (!nivel) return h('span', { class: 'ir-bulina ir-gol' }, '·');
  const [ic, t, cls] = NIVEL_COMP[nivel];
  return h('span', { class: `ir-bulina ${cls}`, title: t }, `${ic} ${procent}%`);
}

/** Analiza: calificativele, itemii, competențele și măsurile (ciorna aplicației, rescrisă de învățător). */
/** Evaluarea inițială la română și matematică: elevii cu S sau I și grupele de învățare remedială. */
function remedialaCard(x, classId) {
  return card('🧩 Legătura cu învățarea remedială', h('div', {},
    x.elevi.length
      ? h('div', {},
          h('p', { class: 'small' }, `${x.propusi} ${x.propusi === 1 ? 'elev are' : 'elevi au'} I (propuși pentru grupele ÎR) și ${x.elevi.length - x.propusi} au S (de urmărit). ${x.in_grupe} ${x.in_grupe === 1 ? 'este' : 'sunt'} deja într-o grupă ÎR.`),
          h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
            h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'Calificativ'), h('th', {}, 'În grupă ÎR')),
            ...x.elevi.map((e) => h('tr', {}, h('td', { class: 'st' }, e.nume), h('td', {}, h('b', {}, e.calificativ)), h('td', {}, e.in_grupa ? '✅ da' : e.calificativ === 'I' ? 'propus' : '—'))))))
      : h('p', {}, 'Niciun elev nu are S sau I la acest test.'),
    h('p', { class: 'muted small' }, 'Decizia de a include un copil într-o grupă ÎR e a învățătorului, după evaluarea inițială ÎR și cu acordul părintelui.'),
    h('a', { class: 'btn btn-sm', href: `/clasa/${classId}/remediere`, 'data-link': '' }, '🧩 Ore remediale (ÎR)'),
  ));
}

function analiza(d, classId, sid, test, r, poate, deseneaza, cmp) {
  if (!r.prezenti) return card('📊 Analiza rezultatelor', h('p', {}, 'Analiza apare după ce treceți rezultatele cel puțin unui elev.'));
  const dist = r.toate_confirmate ? r.confirmate_dist : r.propuse;
  const masuri = h('textarea', { rows: 8, class: 'ef-masuri', disabled: !poate, 'aria-label': 'Măsurile' });
  masuri.value = r.masuri || r.ciorna_masuri;
  const salveaza = async (txt) => {
    try {
      const x = await api.put(`/classes/${classId}/ef/sesiuni/${sid}`, { masuri: txt });
      toast('Am salvat măsurile.');
      deseneaza(x.raport);
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const bara = (p) => h('div', { class: 'en-bara' }, h('span', { style: `width:${Math.round(0.7 * (p ?? 0))}px`, class: p >= 75 ? 'bun' : p >= 50 ? 'mediu' : 'slab' }), h('b', {}, p == null ? '—' : `${p}%`));
  return h('div', { class: 'stack' },
    h('div', { class: 'tiles' },
      h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, 'Au susținut testul'), h('div', { class: 'tile-value' }, String(r.prezenti)), h('div', { class: 'tile-note' }, `din ${r.inscrisi} · ${r.absenti} absenți`)),
      h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, 'Media punctelor'), h('div', { class: 'tile-value' }, `${r.media}%`), h('div', { class: 'tile-note' }, `din ${r.test.total} de puncte`)),
      ...CALIF.map((k) => h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, `${k} · ${NUME_CALIF[k]}`), h('div', { class: 'tile-value' }, String(dist[k])), h('div', { class: 'tile-note' }, r.toate_confirmate ? 'confirmate' : 'propuse'))),
    ),
    r.toate_confirmate ? null : h('p', { class: 'muted small' }, `Calificative confirmate: ${r.confirmate} din ${r.prezenti}. Până le confirmați pe toate, analiza arată calificativele propuse.`),
    card('Pe itemi', h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
      h('tr', {}, h('th', {}, 'Item'), h('th', { class: 'st' }, 'Cerința'), h('th', {}, 'CS'), h('th', {}, 'Din puncte'), ...CALIF.map((k) => h('th', {}, k))),
      ...r.itemi.map((x) => h('tr', {}, h('td', {}, h('b', {}, String(x.nr))), h('td', { class: 'st' }, x.cerinta.split('\n')[0], h('div', { class: 'muted small' }, `${test.niveluri_cognitive[x.nivel]} · ${x.max} p`)), h('td', {}, x.competente.join(', ')), h('td', {}, bara(x.procent)), ...CALIF.map((k) => h('td', {}, String(x.descriptori[k])))))))),
    card('Pe competențe', h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
      h('tr', {}, h('th', { class: 'st' }, 'Competența specifică'), h('th', {}, 'Itemi'), h('th', {}, 'Rezultatul clasei'), h('th', { class: 'st' }, 'Lecții de reluat')),
      ...r.competente.map((c) => h('tr', {}, h('td', { class: 'st' }, h('b', {}, c.cod), ` ${c.text}`), h('td', {}, c.itemi.join(', ')), h('td', {}, bulina(c.nivel, c.procent)), h('td', { class: 'st small' }, c.nivel === 'formata' ? '—' : c.lectii.slice(0, 3).map((l) => l.titlu).join('; '))))))),
    card('Măsuri', h('div', {},
      h('p', { class: 'muted small' }, r.masuri ? 'Măsurile salvate de dumneavoastră.' : 'Ciorna aplicației, făcută după reguli fixe din rezultate (competențele sub 50% și între 50–74%, calificativele S, I și FB, itemii cei mai slabi). Rescrieți-o cum doriți și salvați.'),
      masuri,
      poate ? h('div', { class: 'en-butoane', style: 'margin-top:8px' },
        h('button', { class: 'btn btn-primary btn-sm', onclick: () => salveaza(masuri.value) }, '💾 Salvează măsurile'),
        h('button', { class: 'btn btn-sm', onclick: () => { masuri.value = r.ciorna_masuri; } }, '↺ Ciorna aplicației')) : null)),
    card('De tipărit', h('div', { class: 'en-butoane' },
      h('button', { class: 'btn', onclick: () => tiparit(`Analiza rezultatelor: ${test.materie_nume}`, analizaHtml(d, test, r, masuri.value, cmp)) }, '🖨️ Analiza rezultatelor (pentru comisie)'),
      h('button', { class: 'btn', onclick: () => tiparit(`Tabelul rezultatelor: ${test.materie_nume}`, tabelRezultateHtml(d, test, r)) }, '🖨️ Tabelul rezultatelor (cu numele elevilor)'))),
  );
}

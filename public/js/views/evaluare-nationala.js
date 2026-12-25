// 🎯 Pregătirea pentru Evaluarea Națională (clasele a II-a și a IV-a): testele de antrenament (broșura și baremul de
// tipărit), testele date clasei, trecerea punctajelor pe itemi și raportul pe itemi, pe arii și pe elevi.
// Testele sunt scrise de noi, în structura probelor din metodologie; nu sunt testele oficiale. Rezultatele nu sunt note.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, confirmModal, fmtDate } from '../ui.js';

const TABURI = [
  ['teste', '📄 Testele de antrenament'],
  ['rezultate', '📊 Testele date și rezultatele'],
];
const NIVEL = { formata: ['✅', 'formată', 'ir-formata'], in_curs: ['🟡', 'în curs de formare', 'ir-in-curs'], de_exersat: ['🔴', 'de exersat', 'ir-neformata'] };
const LITERE = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');

/** Ordinea coloanei din dreapta la itemii de potrivire: amestecată, dar mereu la fel pentru același item (broșură = barem). */
function ordinePotrivire(testId, it) {
  let x = [...`${testId}:${it.nr}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const idx = it.perechi.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) >>> 0;
    const j = x % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  if (idx.every((v, i) => v === i) && idx.length > 1) idx.push(idx.shift()); // niciodată în aceeași ordine
  return idx;
}

function bulina(nivel, procent) {
  if (!nivel) return h('span', { class: 'ir-bulina ir-gol' }, '·');
  const [ic, t, cls] = NIVEL[nivel];
  return h('span', { class: `ir-bulina ${cls}`, title: t }, `${ic} ${procent}%`);
}

/** Un document de tipărit (A4) într-o fereastră, cu butonul „Tipărește / PDF”. */
function tiparit(titlu, corp) {
  const frame = h('iframe', { class: 'ir-tipar', title: titlu });
  frame.srcdoc = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(titlu)}</title><style>${CSS_TIPAR}</style></head><body>${corp}</body></html>`;
  modal({ title: `🖨️ ${titlu}`, wide: true, body: frame, actions: [h('button', { class: 'btn btn-primary', onclick: () => frame.contentWindow?.print() }, '🖨️ Tipărește / PDF')] });
}

const tabelHtml = (tb) => `<table class="grila"><tr>${tb.cap.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${tb.randuri.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
const randuri = (n) => `<div class="linii">${'<div class="linie"></div>'.repeat(n)}</div>`;

/** Broșura testului: coperta cu numele elevului, textele, itemii, loc de răspuns și căsuța de punctaj. */
export function brosuraHtml(t) {
  const texte = (t.texte || []).map((x) => `<section class="text"><h2>${esc(x.titlu)}</h2>${x.paragrafe.map((p) => `<p>${linii(p)}</p>`).join('')}${x.tabel ? tabelHtml(x.tabel) : ''}</section>`).join('');
  const item = (it) => {
    let corp = '';
    if (it.tip === 'alegere') corp = `<div class="var">${it.variante.map((v, i) => `<span>${LITERE[i]}) ${esc(v)}</span>`).join('')}</div>`;
    else if (it.tip === 'adevarat-fals') corp = `<table class="af">${it.afirmatii.map((a) => `<tr><td>${esc(a.text)}</td><td class="casuta">A / F</td></tr>`).join('')}</table>`;
    else if (it.tip === 'potrivire') {
      const ord = ordinePotrivire(t.id, it);
      corp = `<table class="potr">${it.perechi.map((p, i) => `<tr><td>${i + 1}. ${esc(p[0])}</td><td class="leg">____</td><td>${LITERE[i]}) ${esc(it.perechi[ord[i]][1])}</td></tr>`).join('')}</table>`;
    }
    const tabel = it.tabel ? tabelHtml(it.tabel) : '';
    const spatiu = it.spatiu ? randuri(it.spatiu) : '';
    return `<li class="item"><div class="cer"><span class="pct">Punctaj: ____ / ${it.max}</span><b>${it.nr}.</b> ${linii(it.cerinta)}</div>${tabel}${corp}${spatiu}</li>`;
  };
  return `<div class="coperta">
    <div class="antet"><span>Test de antrenament pentru Evaluarea Națională · ${esc(t.clasa_nume)}</span><span>${esc(t.proba_nume)}</span></div>
    <h1>${esc(t.titlu)}</h1>
    <p class="sub">Testul ${t.nr} · ${t.durata} de minute · ${t.itemi.length} itemi · ${t.total} de puncte</p>
    <table class="date-elev"><tr><td>Numele și prenumele:</td><td class="camp"></td></tr><tr><td>Clasa:</td><td class="camp"></td></tr><tr><td>Școala:</td><td class="camp"></td></tr><tr><td>Data:</td><td class="camp"></td></tr></table>
    <p class="indic">Citește cu atenție fiecare cerință. Lucrează singur și scrie citeț. Ai la dispoziție ${t.durata} de minute.</p>
  </div>${texte}<ol class="itemi">${t.itemi.map(item).join('')}</ol>
  <p class="nota">Test de antrenament scris de sKOOLplay după structura probelor din metodologia Evaluării Naționale. Nu este un test oficial.</p>`;
}

/** Baremul: răspunsul așteptat și punctajele pe fiecare item, cu aria și competențele. */
export function baremHtml(t) {
  const asteptat = (it) => {
    if (it.tip === 'alegere') return `<p><b>Răspuns: ${LITERE[it.corect]})</b> ${esc(it.variante[it.corect])}</p>`;
    if (it.tip === 'adevarat-fals') return `<p><b>Răspuns:</b> ${it.afirmatii.map((a, i) => `${i + 1}. ${a.corect ? 'A' : 'F'}`).join(' · ')}</p>`;
    if (it.tip === 'potrivire') {
      const ord = ordinePotrivire(t.id, it);
      return `<p><b>Răspuns:</b> ${it.perechi.map((_, i) => `${i + 1} – ${LITERE[ord.indexOf(i)]}`).join(' · ')}</p>`;
    }
    return '';
  };
  return `<div class="antet"><span>Barem · test de antrenament · ${esc(t.clasa_nume)}</span><span>${esc(t.proba_nume)}</span></div>
  <h1>Barem: ${esc(t.titlu)}</h1><p class="sub">Testul ${t.nr} · total ${t.total} de puncte. Pentru fiecare item se acordă un singur punctaj, din rândurile de mai jos.</p>
  <table class="grila barem"><tr><th>Item</th><th class="st">Răspuns și punctaj</th><th>Aria</th></tr>${t.itemi
    .map((it) => `<tr><td><b>${it.nr}</b><br><small>${it.max} p</small></td><td class="st"><div class="cer-mica">${linii(it.cerinta)}</div>${asteptat(it)}${it.barem.map((r) => `<div><b>${r.puncte} p</b> – ${esc(r.descriere)}</div>`).join('')}</td><td><small>${esc(t.arii[it.arie])}<br>CS ${esc(it.competente.join(', '))}</small></td></tr>`)
    .join('')}</table>`;
}

export async function evaluareNationalaPagina({ params, navigate }) {
  const q = new URLSearchParams(location.search);
  const sid = Number(q.get('s')) || null;
  const tab = sid ? 'rezultate' : TABURI.some(([k]) => k === q.get('t')) ? q.get('t') : 'teste';
  const titlu = h('div', {});
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted' }, 'Se încarcă…'));
  const base = `/clasa/${params.id}/evaluare-nationala`;
  let d;
  try {
    d = await api.get(`/classes/${params.id}/en`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  titlu.append(
    pageHead('🎯 Evaluarea Națională', {
      crumbs: [{ label: 'Pagina clasei', href: `/clasa/${params.id}` }, { label: 'Evaluarea Națională' }],
      sub: 'Teste de antrenament pentru Evaluarea Națională, cu barem și raport pe itemi. Tipăriți testul, îl dați la clasă, treceți punctajul fiecărui elev și vedeți ce itemi au mers și ce trebuie reluat. Rezultatele nu sunt note și nu intră în catalog.',
    }),
    d.are ? h('div', { class: 'eval-taburi' }, TABURI.map(([k, t]) => h('a', { class: `btn ${k === tab ? 'btn-primary' : ''}`, href: `${base}?t=${k}`, 'data-link': '' }, t))) : null,
  );
  if (!d.are) {
    corp.replaceChildren(card('Doar la clasele a II-a și a IV-a', h('p', {}, 'Evaluarea Națională se dă la finalul claselor a II-a și a IV-a. Pentru celelalte clase, folosiți testele de unitate și evaluările din „Ore remediale”.')));
    return h('div', {}, titlu, corp);
  }
  if (sid) corp.replaceChildren(await sesiune(params.id, sid, base, navigate));
  else if (tab === 'rezultate') corp.replaceChildren(rezultate(d, base));
  else corp.replaceChildren(teste(d, params.id, base, navigate));
  return h('div', {}, titlu, corp);
}

function teste(d, classId, base, navigate) {
  const deschide = async (id, fel) => {
    try {
      const { test } = await api.get(`/classes/${classId}/en/teste/${id}`);
      if (fel === 'brosura') tiparit(`Broșura: ${test.titlu}`, brosuraHtml(test));
      else tiparit(`Baremul: ${test.titlu}`, baremHtml(test));
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const da = (t) => {
    const zi = h('input', { type: 'date', value: azi() });
    const m = modal({
      title: `▶ Dați testul „${t.titlu}”`,
      body: h('div', { class: 'stack' }, h('p', {}, 'Tipăriți broșura pentru fiecare elev, dați testul la clasă, apoi treceți aici punctajele din barem. Ziua testului:'), zi),
      actions: [
        h('button', {
          class: 'btn btn-primary',
          onclick: async (e) => {
            e.target.disabled = true;
            try {
              const { id } = await api.post(`/classes/${classId}/en/sesiuni`, { test_id: t.id, zi: zi.value });
              m.close();
              navigate(`${base}?s=${id}`);
            } catch (ex) {
              e.target.disabled = false;
              toast(ex.message, 'error');
            }
          },
        }, 'Începe trecerea punctajelor'),
      ],
    });
  };
  const date = new Map();
  for (const s of d.sesiuni) date.set(s.test_id, [...(date.get(s.test_id) || []), s]);
  return h('div', { class: 'stack' },
    card('Cum arată probele', h('div', {},
      h('p', {}, d.grade === 2
        ? 'La clasa a II-a sunt trei teste, de câte 45 de minute: scris, citit, matematică și explorarea mediului. Testul îl dă învățătorul clasei, iar fiecare test e corectat de două cadre didactice.'
        : 'La clasa a IV-a sunt două teste, de câte 60 de minute: limba română (înțelegerea textului) și matematică cu științe ale naturii. Testul îl dă un cadru didactic care nu predă la clasă.'),
      h('p', { class: 'muted small' }, 'Testele de aici sunt de antrenament, scrise de noi după structura probelor din metodologia Evaluării Naționale (OME 6.405/2025). Nu sunt testele oficiale.'),
    )),
    ...d.probe.map((p) => card(`${p.nume} · ${p.durata} de minute`, p.teste.length
      ? h('div', { class: 'en-teste' }, p.teste.map((t) => h('div', { class: 'en-test' },
          h('div', {}, h('b', {}, `Testul ${t.nr}: ${t.titlu}`), h('div', { class: 'muted small' }, `${t.itemi} itemi · ${t.total} de puncte${date.get(t.id) ? ` · ${date.get(t.id).length === 1 ? 'dat o dată' : `dat de ${date.get(t.id).length} ori`}` : ''}`)),
          h('div', { class: 'en-butoane' },
            h('button', { class: 'btn btn-sm', onclick: () => deschide(t.id, 'brosura') }, '📄 Broșura'),
            h('button', { class: 'btn btn-sm', onclick: () => deschide(t.id, 'barem') }, '✅ Baremul'),
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => da(t) }, '▶ Dați testul'),
          ))))
      : h('p', { class: 'muted' }, 'Testele pentru această probă vin în curând.'))),
  );
}

function rezultate(d, base) {
  if (!d.sesiuni.length) return card('Încă nu ați dat niciun test', h('p', {}, 'Alegeți un test din „Testele de antrenament” și apăsați „▶ Dați testul”. După ce elevii îl rezolvă, treceți aici punctajele din barem.'));
  return card('Testele date clasei', h('div', { class: 'en-teste' }, d.sesiuni.map((s) => h('a', { class: 'en-test link-card', href: `${base}?s=${s.id}`, 'data-link': '' },
    h('div', {}, h('b', {}, `${s.proba}: testul ${s.nr ?? ''} „${s.titlu}”`), h('div', { class: 'muted small' }, `${fmtDate(s.zi)} · punctaje trecute pentru ${s.trecuti} elevi`)),
    h('span', { class: 'btn btn-sm' }, 'Deschide')))));
}

async function sesiune(classId, sid, base, navigate) {
  const wrap = h('div', { class: 'stack' });
  let d;
  try {
    d = await api.get(`/classes/${classId}/en/sesiuni/${sid}`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  const { test } = d;
  const vedere = h('div', {});
  const arata = (fel) => {
    butoane.forEach((b) => b.classList.toggle('btn-primary', b.dataset.fel === fel));
    vedere.replaceChildren(fel === 'punctaje' ? grila(classId, sid, test, d, (r) => (d.raport = r)) : raportVedere(test, d.raport));
  };
  const butoane = [['punctaje', '✏️ Trec punctajele'], ['raport', '📊 Raportul']].map(([k, t]) => {
    const b = h('button', { class: 'btn', 'data-fel': k, onclick: () => arata(k) }, t);
    return b;
  });
  wrap.append(
    h('div', { class: 'en-sesiune-cap' },
      h('div', {}, h('h2', {}, `${test.proba_nume}: testul ${test.nr} „${test.titlu}”`), h('p', { class: 'muted' }, `Dat pe ${fmtDate(d.raport.sesiune.zi)} · ${test.itemi.length} itemi · ${test.total} de puncte`)),
      h('div', { class: 'en-butoane' },
        ...butoane,
        h('button', { class: 'btn', onclick: () => tiparit(`Baremul: ${test.titlu}`, baremHtml(test)) }, '✅ Baremul'),
        h('button', {
          class: 'btn btn-danger-ghost',
          onclick: async () => {
            if (!(await confirmModal({ title: 'Ștergeți testul dat?', message: 'Se șterg și punctajele trecute pentru acest test.', confirmLabel: 'Șterge', danger: true }))) return;
            try {
              await api.del(`/classes/${classId}/en/sesiuni/${sid}`);
              navigate(`${base}?t=rezultate`);
            } catch (ex) {
              toast(ex.message, 'error');
            }
          },
        }, '🗑️'),
      )),
    vedere,
  );
  arata(d.raport.prezenti ? 'raport' : 'punctaje');
  return wrap;
}

/** Tabelul elev × item: pentru fiecare item, punctajul din barem (0…max) sau „—” (fără răspuns). */
function grila(classId, sid, test, d, laSalvare) {
  const stare = new Map(d.raport.elevi.map((e) => [e.id, { absent: e.absent, puncte: [...e.puncte], schimbat: false }]));
  const totalEl = new Map();
  const total = (id) => {
    const s = stare.get(id);
    const el = totalEl.get(id);
    if (!el) return;
    el.textContent = s.absent ? 'absent' : s.puncte.every((v) => v == null) ? '—' : `${s.puncte.reduce((a, v) => a + (v || 0), 0)} / ${test.total}`;
  };
  const rand = (e) => {
    const s = stare.get(e.id);
    const selecturi = test.itemi.map((it, i) => {
      const sel = h('select', {
        class: 'en-punct', 'aria-label': `${e.nume}, itemul ${it.nr}`, disabled: s.absent,
        onchange: () => {
          s.puncte[i] = sel.value === '' ? null : Number(sel.value);
          s.schimbat = true;
          sel.classList.toggle('en-max', s.puncte[i] === it.max);
          sel.classList.toggle('en-zero', s.puncte[i] === 0);
          total(e.id);
        },
      }, h('option', { value: '' }, '—'), ...Array.from({ length: it.max + 1 }, (_, k) => h('option', { value: k, selected: s.puncte[i] === k }, String(k))));
      if (s.puncte[i] === it.max) sel.classList.add('en-max');
      if (s.puncte[i] === 0) sel.classList.add('en-zero');
      return h('td', {}, sel);
    });
    const abs = h('input', {
      type: 'checkbox', checked: s.absent, 'aria-label': `${e.nume} a lipsit`,
      onchange: () => {
        s.absent = abs.checked;
        s.schimbat = true;
        selecturi.forEach((td) => (td.firstChild.disabled = s.absent));
        total(e.id);
      },
    });
    const t = h('td', { class: 'en-total' });
    totalEl.set(e.id, t);
    total(e.id);
    return h('tr', {}, h('td', { class: 'st en-nume' }, e.nume), h('td', {}, abs), ...selecturi, t);
  };
  const salveaza = h('button', {
    class: 'btn btn-primary',
    onclick: async () => {
      const rezultate = [...stare.entries()].filter(([, s]) => s.schimbat).map(([id, s]) => (s.absent ? { student_id: id, absent: true } : s.puncte.every((v) => v == null) ? { student_id: id, sterge: true } : { student_id: id, puncte: s.puncte }));
      if (!rezultate.length) return toast('Nu ați schimbat nimic.');
      salveaza.disabled = true;
      try {
        const r = await api.put(`/classes/${classId}/en/sesiuni/${sid}/punctaje`, { rezultate });
        for (const [, s] of stare) s.schimbat = false;
        laSalvare(r.raport);
        toast(`Am salvat punctajele pentru ${r.salvate} elevi.`);
      } catch (ex) {
        toast(ex.message, 'error');
      } finally {
        salveaza.disabled = false;
      }
    },
  }, '💾 Salvează punctajele');
  return card('Punctajele pe itemi', h('div', {},
    h('p', { class: 'muted small' }, 'Pentru fiecare elev și fiecare item alegeți punctajul din barem. „—” înseamnă că elevul nu a răspuns. Bifați „a lipsit” pentru elevii absenți. Puteți salva oricând și continua mai târziu.'),
    h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila en-grila' },
      h('thead', {}, h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'A lipsit'), ...test.itemi.map((it) => h('th', { title: it.cerinta }, `${it.nr}`, h('small', {}, ` /${it.max}`))), h('th', {}, 'Total'))),
      h('tbody', {}, d.raport.elevi.map(rand)),
    )),
    h('div', { class: 'en-butoane', style: 'margin-top:12px' }, salveaza),
  ));
}

function randElev(e) {
  const nume = h('td', { class: 'st' }, e.nume);
  if (e.obtinut == null) return h('tr', {}, nume, h('td', { colspan: 4, class: 'muted' }, e.absent ? 'a lipsit' : 'fără punctaje'));
  return h('tr', {}, nume, h('td', {}, `${e.obtinut} / ${e.total}`), h('td', {}, bulina(e.nivel, e.procent)),
    h('td', { class: 'st' }, e.itemi_gresiti.join(', ') || '—'), h('td', { class: 'st small' }, e.de_reluat.slice(0, 4).map((l) => l.titlu).join('; ') || '—'));
}

function raportVedere(test, r) {
  if (!r.prezenti) return card('Raportul', h('p', {}, 'Raportul apare după ce treceți punctajele cel puțin unui elev, la „✏️ Trec punctajele”.'));
  const bara = (p) => h('div', { class: 'en-bara' }, h('span', { style: `width:${Math.round(0.7 * (p ?? 0))}px`, class: p >= 75 ? 'bun' : p >= 50 ? 'mediu' : 'slab' }), h('b', {}, p == null ? '—' : `${p}%`));
  return h('div', { class: 'stack' },
    h('div', { class: 'tiles' },
      h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, 'Elevi cu punctaje'), h('div', { class: 'tile-value' }, String(r.prezenti)), h('div', { class: 'tile-note' }, `${r.absenti} absenți · ${r.netrecuti} netrecuți`)),
      h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, 'Media clasei'), h('div', { class: 'tile-value' }, `${r.media}%`), h('div', { class: 'tile-note' }, `din ${r.test.total} de puncte`)),
      ...Object.entries(r.niveluri).map(([k, t]) => h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, `${NIVEL[k][0]} ${t}`), h('div', { class: 'tile-value' }, String(r.distributie[k])), h('div', { class: 'tile-note' }, k === 'formata' ? '75% sau mai mult' : k === 'in_curs' ? 'între 50% și 74%' : 'sub 50%'))),
    ),
    r.de_lucrat.length
      ? card('De reluat cu toată clasa', h('div', {},
          h('p', { class: 'muted small' }, 'Itemii la care clasa a luat sub 60% din puncte, de la cel mai slab. Lângă fiecare, lecțiile din aplicație care îl exersează.'),
          h('ul', { class: 'en-lista' }, r.de_lucrat.map((x) => h('li', {}, h('b', {}, `Itemul ${x.nr} (${x.procent}%): `), x.cerinta.split('\n')[0], h('div', { class: 'muted small' }, `${x.arie_nume} · lecții: ${x.lectii.map((l) => l.titlu).join('; ')}`)))),
        ))
      : null,
    card('Pe arii', h('table', { class: 'grila' }, h('tr', {}, h('th', { class: 'st' }, 'Aria'), h('th', {}, 'Itemi'), h('th', {}, 'Rezultatul clasei')),
      ...r.arii.map((a) => h('tr', {}, h('td', { class: 'st' }, a.nume), h('td', {}, a.itemi.join(', ')), h('td', {}, bulina(a.nivel, a.procent)))))),
    card('Pe itemi', h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
      h('tr', {}, h('th', {}, 'Item'), h('th', { class: 'st' }, 'Cerința'), h('th', {}, 'Punctaj maxim'), h('th', {}, 'Parțial'), h('th', {}, '0 puncte'), h('th', {}, 'Fără răspuns'), h('th', {}, 'Din puncte')),
      ...r.itemi.map((x) => h('tr', {}, h('td', {}, h('b', {}, String(x.nr))), h('td', { class: 'st' }, x.cerinta.split('\n')[0], h('div', { class: 'muted small' }, `${x.arie_nume} · ${x.max} p`)), h('td', {}, String(x.maxim)), h('td', {}, String(x.partial)), h('td', {}, String(x.zero)), h('td', {}, String(x.lipsa)), h('td', {}, bara(x.procent))))))),
    card('Pe elevi', h('div', {},
      h('div', { class: 'en-butoane', style: 'margin-bottom:10px' },
        h('button', { class: 'btn', onclick: () => tiparit('Fișele elevilor', fiseElevi(test, r)) }, '🖨️ Fișele elevilor (pentru părinți)'),
        h('button', { class: 'btn', onclick: () => tiparit('Raportul clasei', raportHtml(test, r)) }, '🖨️ Raportul clasei')),
      h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
        h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'Punctaj'), h('th', {}, 'Nivel'), h('th', { class: 'st' }, 'Itemi de reluat'), h('th', { class: 'st' }, 'Lecții recomandate')),
        ...r.elevi.map(randElev))))),
    h('p', { class: 'muted small' }, 'Nivelurile sunt calculate din procentul punctelor: ✅ 75% sau mai mult, 🟡 50–74%, 🔴 sub 50%. Rezultatele testelor de antrenament nu sunt note și nu se trec în catalog.'),
  );
}

/** Raportul clasei, de tipărit: rezultatele pe arii și pe itemi, fără nume de elevi. */
function raportHtml(test, r) {
  return `<div class="antet"><span>Raport · test de antrenament · ${esc(test.clasa_nume)}</span><span>${esc(test.proba_nume)}</span></div>
  <h1>Raportul clasei: ${esc(test.titlu)}</h1>
  <p class="sub">Testul ${test.nr}, dat pe ${esc(fmtDate(r.sesiune.zi))} · ${r.prezenti} elevi cu punctaje · media ${r.media}% din ${r.test.total} de puncte · ✅ ${r.distributie.formata} · 🟡 ${r.distributie.in_curs} · 🔴 ${r.distributie.de_exersat}</p>
  <h2>Pe arii</h2><table class="grila"><tr><th class="st">Aria</th><th>Itemi</th><th>Din puncte</th></tr>${r.arii.map((a) => `<tr><td class="st">${esc(a.nume)}</td><td>${a.itemi.join(', ')}</td><td>${a.procent}%</td></tr>`).join('')}</table>
  <h2>Pe itemi</h2><table class="grila"><tr><th>Item</th><th class="st">Aria</th><th>Maxim</th><th>Parțial</th><th>0 p</th><th>Fără răspuns</th><th>Din puncte</th></tr>${r.itemi.map((x) => `<tr><td>${x.nr}</td><td class="st">${esc(x.arie_nume)}</td><td>${x.maxim}</td><td>${x.partial}</td><td>${x.zero}</td><td>${x.lipsa}</td><td>${x.procent}%</td></tr>`).join('')}</table>
  ${r.de_lucrat.length ? `<h2>De reluat cu toată clasa</h2><ul>${r.de_lucrat.map((x) => `<li><b>Itemul ${x.nr}</b> (${x.procent}%): ${esc(x.arie_nume)}; lecții: ${esc(x.lectii.map((l) => l.titlu).join('; '))}</li>`).join('')}</ul>` : ''}
  <p class="nota">Test de antrenament, nu test oficial. Rezultatele nu sunt note și nu se trec în catalog.</p>`;
}

/** O fișă pe pagină pentru fiecare elev: punctajul, ce i-a ieșit bine, ce mai exersează și lecțiile. */
function fiseElevi(test, r) {
  return r.elevi.filter((e) => e.obtinut != null).map((e) => `<div class="pagina">
    <div class="antet"><span>Fișa elevului · test de antrenament · ${esc(test.clasa_nume)}</span><span>${esc(test.proba_nume)}</span></div>
    <h1>${esc(e.nume)}</h1>
    <p class="sub">Testul ${test.nr} „${esc(test.titlu)}”, dat pe ${esc(fmtDate(r.sesiune.zi))} · ${e.obtinut} din ${e.total} de puncte (${e.procent}%)</p>
    <h2>Pe arii</h2><table class="grila"><tr><th class="st">Aria</th><th>Din puncte</th></tr>${r.arii.map((a) => (e.arii[a.cheie] ? `<tr><td class="st">${esc(a.nume)}</td><td>${e.arii[a.cheie].procent}%</td></tr>` : '')).join('')}</table>
    <h2>Ce i-a ieșit bine</h2><p>${e.puncte_tari.length ? esc(e.puncte_tari.join(', ')) : 'Continuăm exersarea pe toate ariile.'}</p>
    <h2>Ce mai exersăm</h2><p>${e.itemi_gresiti.length ? `Itemii ${e.itemi_gresiti.join(', ')}. Lecții de reluat: ${esc(e.de_reluat.map((l) => l.titlu).join('; '))}.` : 'Toți itemii au primit punctajul maxim. Bravo!'}</p>
    <div class="semn"><span>Învățător: ____________________</span><span>Am luat la cunoștință, părinte: ____________________</span></div>
    <p class="nota">Test de antrenament, nu test oficial. Rezultatul nu este o notă și nu se trece în catalog.</p>
  </div>`).join('');
}

const CSS_TIPAR = `
  @page { size: A4; margin: 14mm; }
  body { font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; color: #1d2330; font-size: 13px; line-height: 1.5; margin: 0; }
  h1 { font-size: 20px; margin: 10px 0 4px; } h2 { font-size: 15px; margin: 14px 0 6px; }
  .antet { display: flex; justify-content: space-between; gap: 12px; font-size: 11px; color: #555; border-bottom: 1px solid #bbb; padding-bottom: 4px; }
  .sub { color: #555; font-size: 12px; } .nota { color: #777; font-size: 10.5px; margin-top: 18px; border-top: 1px dashed #bbb; padding-top: 6px; }
  .coperta { break-after: page; } .indic { margin-top: 18px; font-style: italic; }
  table.date-elev { width: 100%; margin-top: 18px; border-collapse: collapse; } .date-elev td { padding: 8px 4px; font-size: 14px; } .date-elev td:first-child { width: 170px; } .date-elev .camp { border-bottom: 1px solid #555; }
  .text { margin: 8px 0 16px; } .text p { margin: 0 0 6px; text-indent: 1.2em; font-size: 14px; }
  ol.itemi { list-style: none; padding: 0; margin: 0; } .item { margin: 0 0 16px; break-inside: avoid; }
  .cer { font-size: 13.5px; } .pct { float: right; font-size: 11px; color: #555; margin-left: 12px; border: 1px solid #999; padding: 1px 6px; border-radius: 4px; }
  .var { display: flex; flex-wrap: wrap; gap: 4px 26px; margin: 6px 0 0 18px; }
  table.af, table.potr { border-collapse: collapse; margin: 6px 0 0 18px; } .af td, .potr td { padding: 4px 8px; vertical-align: top; } .af .casuta { white-space: nowrap; border: 1px solid #999; text-align: center; width: 54px; } .potr .leg { color: #999; }
  .linii { margin: 6px 0 0 18px; } .linie { border-bottom: 1px solid #aaa; height: 26px; }
  table.grila { border-collapse: collapse; width: 100%; margin: 6px 0; } .grila th, .grila td { border: 1px solid #999; padding: 4px 6px; text-align: center; font-size: 12px; vertical-align: top; }
  .grila td.st, .grila th.st { text-align: left; } .grila th { background: #f0f2f6; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .barem .cer-mica { color: #555; font-size: 11px; margin-bottom: 4px; }
  .semn { display: flex; justify-content: space-between; margin-top: 34px; }
  .pagina { break-after: page; } .pagina:last-child { break-after: auto; }
`;

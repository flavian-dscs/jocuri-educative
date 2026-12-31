// 🎯 Pregătirea pentru Evaluarea Națională (clasele a II-a și a IV-a): testele de antrenament (broșura și baremul de
// tipărit), testele date clasei, trecerea punctajelor pe itemi și raportul pe itemi, pe arii și pe elevi.
// Testele sunt scrise de noi, în structura probelor din metodologie; nu sunt testele oficiale. Rezultatele nu sunt note.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, confirmModal, fmtDate, cate } from '../ui.js';

const TABURI = [
  ['teste', '📄 Testele de antrenament'],
  ['rezultate', '📊 Testele date și rezultatele'],
  ['dupa', '🏁 După Evaluarea Națională'],
];
const GENITIV = { 2: 'clasei a II-a', 4: 'clasei a IV-a' };
const DIRECTII = { remediere: '🔴 Remediere', consolidare: '🟡 Consolidare', aprofundare: '✅ Aprofundare' };
const plus = (zi, n) => {
  const d = new Date(`${zi}T12:00:00`);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const NIVEL = { formata: ['✅', 'formată', 'ir-formata'], in_curs: ['🟡', 'în curs de formare', 'ir-in-curs'], de_exersat: ['🔴', 'de exersat', 'ir-neformata'] };
const LITERE = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linii = (s) => esc(s).replace(/\n/g, '<br>');

/** Ordinea coloanei din dreapta la itemii de potrivire: amestecată, dar mereu la fel pentru același item (broșură = barem). */
export function ordinePotrivire(testId, it) {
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
export function tiparit(titlu, corp) {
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
  const tab = sid ? null : TABURI.some(([k]) => k === q.get('t')) ? q.get('t') : 'teste';
  const titlu = h('div', {});
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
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
      sub: 'Teste de antrenament pentru Evaluarea Națională, cu barem și raport pe itemi: tipăriți testul, îl dați la clasă, treceți punctajele și vedeți ce trebuie reluat. După proba reală, la „🏁 După Evaluarea Națională”: punctajele, planurile PII și procesul-verbal pentru părinți. Rezultatele nu sunt note și nu intră în catalog.',
    }),
    // (fără taburi la celelalte clase: append(null) ar scrie „null” pe pagină)
    ...(d.are ? [h('div', { class: 'eval-taburi' }, TABURI.map(([k, t]) => h('a', { class: `btn ${k === (tab || (d.reale.some((p) => p.sesiune?.id === sid) ? 'dupa' : 'rezultate')) ? 'btn-primary' : ''}`, href: `${base}?t=${k}`, 'data-link': '' }, t)))] : []),
  );
  if (!d.are) {
    corp.replaceChildren(card('Doar la clasele a II-a și a IV-a', h('p', {}, 'Evaluarea Națională se dă la finalul claselor a II-a și a IV-a. Pentru celelalte clase, folosiți testele de unitate și evaluările din „Ore remediale”.')));
    return h('div', {}, titlu, corp);
  }
  if (sid) corp.replaceChildren(await sesiune(params.id, sid, base, navigate, d));
  else if (tab === 'rezultate') corp.replaceChildren(rezultate(d, base));
  else if (tab === 'dupa') corp.replaceChildren(dupa(d, params.id, base, navigate));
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
    h('div', {}, h('b', {}, `${s.proba}: testul ${s.nr ?? ''} „${s.titlu}”`), h('div', { class: 'muted small' }, `${fmtDate(s.zi)} · punctaje trecute pentru ${cate(s.trecuti, 'elev', 'elevi')}`)),
    h('span', { class: 'btn btn-sm' }, 'Deschide')))));
}

async function sesiune(classId, sid, base, navigate, cls) {
  const wrap = h('div', { class: 'stack' });
  let d;
  try {
    d = await api.get(`/classes/${classId}/en/sesiuni/${sid}`);
  } catch (ex) {
    return h('div', { class: 'form-error' }, ex.message);
  }
  const { test } = d;
  const real = !!test.real;
  const inapoi = real ? `${base}?t=dupa` : `${base}?t=rezultate`;
  const vedere = h('div', {});
  const arata = (fel) => {
    butoane.forEach((b) => b.classList.toggle('btn-primary', b.dataset.fel === fel));
    vedere.replaceChildren(fel === 'punctaje' ? grila(classId, sid, test, d, (r) => (d.raport = r)) : raportVedere(test, d.raport, cls));
  };
  const butoane = [['punctaje', '✏️ Trec punctajele'], ['raport', '📊 Raportul']].map(([k, t]) => {
    const b = h('button', { class: 'btn', 'data-fel': k, onclick: () => arata(k) }, t);
    return b;
  });
  wrap.append(
    h('div', { class: 'en-sesiune-cap' },
      h('div', {},
        h('a', { href: inapoi, 'data-link': '', class: 'muted small' }, real ? '← După Evaluarea Națională' : '← Testele date'),
        h('h2', {}, real ? `Evaluarea Națională ${cls.an}: ${test.proba_nume}` : `${test.proba_nume}: testul ${test.nr} „${test.titlu}”`),
        h('p', { class: 'muted' }, `${real ? 'Proba' : 'Dat'} pe ${fmtDate(d.raport.sesiune.zi)} · ${test.itemi.length} itemi · ${test.total} de puncte`)),
      h('div', { class: 'en-butoane' },
        ...butoane,
        real
          ? h('button', { class: 'btn', onclick: () => tiparit(`Tabelul punctajelor: ${test.proba_nume}`, tabelPunctajeHtml(test, d.raport, cls)) }, '🖨️ Tabelul punctajelor')
          : h('button', { class: 'btn', onclick: () => tiparit(`Baremul: ${test.titlu}`, baremHtml(test)) }, '✅ Baremul'),
        real && !cls.poate ? null : h('button', {
          class: 'btn btn-danger-ghost',
          onclick: async () => {
            if (!(await confirmModal({ title: real ? 'Ștergeți proba și punctajele?' : 'Ștergeți testul dat?', message: real ? 'Se șterg structura probei și toate punctajele trecute. Planurile (PII) rămân.' : 'Se șterg și punctajele trecute pentru acest test.', confirmLabel: 'Șterge', danger: true }))) return;
            try {
              await api.del(`/classes/${classId}/en/sesiuni/${sid}`);
              navigate(inapoi);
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
        toast(`Am salvat punctajele pentru ${cate(r.salvate, 'elev', 'elevi')}.`);
      } catch (ex) {
        toast(ex.message, 'error');
      } finally {
        salveaza.disabled = false;
      }
    },
  }, '💾 Salvează punctajele');
  return card('Punctajele pe itemi', h('div', {},
    h('p', { class: 'muted small' }, test.real
      ? 'Treceți punctajele finale din fișele de evaluare ale școlii (cele stabilite de cei doi evaluatori), item cu item. „—” înseamnă că elevul nu a răspuns. Bifați „a lipsit” pentru elevii absenți. Puteți salva oricând și continua mai târziu.'
      : 'Pentru fiecare elev și fiecare item alegeți punctajul din barem. „—” înseamnă că elevul nu a răspuns. Bifați „a lipsit” pentru elevii absenți. Puteți salva oricând și continua mai târziu.'),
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

function raportVedere(test, r, cls) {
  const eticheta = test.real ? 'Evaluarea Națională' : 'test de antrenament';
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
        h('button', { class: 'btn', onclick: () => tiparit('Fișele elevilor', fiseElevi(test, r, cls)) }, '🖨️ Fișele elevilor (pentru părinți)'),
        h('button', { class: 'btn', onclick: () => tiparit('Raportul clasei', raportHtml(test, r, cls)) }, '🖨️ Raportul clasei')),
      h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
        h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'Punctaj'), h('th', {}, 'Nivel'), h('th', { class: 'st' }, 'Itemi de reluat'), h('th', { class: 'st' }, 'Lecții recomandate')),
        ...r.elevi.map(randElev))))),
    h('p', { class: 'muted small' }, test.real
      ? `Grupele ✅ 75% sau mai mult, 🟡 50–74%, 🔴 sub 50% sunt calculate de aplicație din procentul punctelor; nu sunt nivelurile din Caietul cadrului didactic. Rezultatele nu se afișează public și nu se trec în catalog (art. 28). ${eticheta}.`
      : 'Nivelurile sunt calculate din procentul punctelor: ✅ 75% sau mai mult, 🟡 50–74%, 🔴 sub 50%. Rezultatele testelor de antrenament nu sunt note și nu se trec în catalog.'),
  );
}

/** Raportul clasei, de tipărit: rezultatele pe arii și pe itemi, fără nume de elevi. */
function raportHtml(test, r, cls) {
  return `<div class="antet"><span>Raport · ${test.real ? `Evaluarea Națională ${esc(cls.an)}` : 'test de antrenament'} · ${esc(test.real ? cls.clasa_nume : test.clasa_nume)}</span><span>${esc(test.proba_nume)}</span></div>
  <h1>Raportul clasei: ${esc(test.real ? test.proba_nume : test.titlu)}</h1>
  <p class="sub">${test.real ? `${esc(cls.scoala)} · proba din ${esc(fmtDate(r.sesiune.zi))}` : `Testul ${test.nr}, dat pe ${esc(fmtDate(r.sesiune.zi))}`} · ${r.prezenti} elevi cu punctaje · media ${r.media}% din ${r.test.total} de puncte · ✅ ${r.distributie.formata} · 🟡 ${r.distributie.in_curs} · 🔴 ${r.distributie.de_exersat}</p>
  <h2>Pe arii</h2><table class="grila"><tr><th class="st">Aria</th><th>Itemi</th><th>Din puncte</th></tr>${r.arii.map((a) => `<tr><td class="st">${esc(a.nume)}</td><td>${a.itemi.join(', ')}</td><td>${a.procent}%</td></tr>`).join('')}</table>
  <h2>Pe itemi</h2><table class="grila"><tr><th>Item</th><th class="st">Aria</th><th>Maxim</th><th>Parțial</th><th>0 p</th><th>Fără răspuns</th><th>Din puncte</th></tr>${r.itemi.map((x) => `<tr><td>${x.nr}</td><td class="st">${esc(x.arie_nume)}</td><td>${x.maxim}</td><td>${x.partial}</td><td>${x.zero}</td><td>${x.lipsa}</td><td>${x.procent}%</td></tr>`).join('')}</table>
  ${r.de_lucrat.length ? `<h2>De reluat cu toată clasa</h2><ul>${r.de_lucrat.map((x) => `<li><b>Itemul ${x.nr}</b> (${x.procent}%): ${esc(x.arie_nume)}; lecții: ${esc(x.lectii.map((l) => l.titlu).join('; '))}</li>`).join('')}</ul>` : ''}
  <p class="nota">${test.real ? 'Document intern al școlii. Rezultatele individuale nu se afișează public și nu se trec în catalog (metodologia EN, art. 28).' : 'Test de antrenament, nu test oficial. Rezultatele nu sunt note și nu se trec în catalog.'}</p>`;
}

/** O fișă pe pagină pentru fiecare elev: punctajul, ce i-a ieșit bine, ce mai exersează și lecțiile. */
function fiseElevi(test, r, cls) {
  return r.elevi.filter((e) => e.obtinut != null).map((e) => `<div class="pagina">
    <div class="antet"><span>Fișa elevului · ${test.real ? `Evaluarea Națională ${esc(cls.an)}` : 'test de antrenament'} · ${esc(test.real ? cls.clasa_nume : test.clasa_nume)}</span><span>${esc(test.proba_nume)}</span></div>
    <h1>${esc(e.nume)}</h1>
    <p class="sub">${test.real ? `Proba din ${esc(fmtDate(r.sesiune.zi))}` : `Testul ${test.nr} „${esc(test.titlu)}”, dat pe ${esc(fmtDate(r.sesiune.zi))}`} · ${e.obtinut} din ${e.total} de puncte (${e.procent}%)</p>
    <h2>Pe arii</h2><table class="grila"><tr><th class="st">Aria</th><th>Din puncte</th></tr>${r.arii.map((a) => (e.arii[a.cheie] ? `<tr><td class="st">${esc(a.nume)}</td><td>${e.arii[a.cheie].procent}%</td></tr>` : '')).join('')}</table>
    <h2>Ce i-a ieșit bine</h2><p>${e.puncte_tari.length ? esc(e.puncte_tari.join(', ')) : 'Continuăm exersarea pe toate ariile.'}</p>
    <h2>Ce mai exersăm</h2><p>${e.itemi_gresiti.length ? `Itemii ${e.itemi_gresiti.join(', ')}. Lecții de reluat: ${esc(e.de_reluat.map((l) => l.titlu).join('; '))}.` : 'Toți itemii au primit punctajul maxim. Bravo!'}</p>
    <div class="semn"><span>Învățător: ____________________</span><span>Am luat la cunoștință, părinte: ____________________</span></div>
    <p class="nota">${test.real ? 'Document confidențial, pentru elev și familie. Rezultatul nu se trece în catalog (metodologia EN, art. 28).' : 'Test de antrenament, nu test oficial. Rezultatul nu este o notă și nu se trece în catalog.'}</p>
  </div>`).join('');
}

// =====================================================================================================================
// 🏁 După Evaluarea Națională (metodologia EN, art. 23–29): punctajele probei reale, ciornele PII, procesul-verbal.
// =====================================================================================================================
function dupa(d, classId, base, navigate) {
  const reincarca = () => navigate(`${base}?t=dupa`, { replace: true });
  const ultima = d.reale.map((p) => p.sesiune?.zi).filter(Boolean).sort().at(-1);
  const facute = d.pii.filter((x) => x.stare).length;
  const informati = d.pii.filter((x) => x.informat_la).length;
  const pasi = h('ol', { class: 'en-lista' },
    h('li', {}, h('b', {}, 'Structura fiecărei probe. '), 'Din Caietul cadrului didactic primit de școală treceți câți itemi are testul și punctajul maxim al fiecăruia. Aplicația nu ghicește structura oficială.'),
    h('li', {}, h('b', {}, 'Punctajele pe itemi. '), 'Din fișele de evaluare, cu punctajele stabilite de cei doi evaluatori. Evaluarea se încheie în cel mult 7 zile de la ultima probă (art. 23).'),
    h('li', {}, h('b', {}, 'Planurile individualizate de învățare (PII). '), 'Aplicația face o ciornă pentru fiecare elev, după rezultatele lui. O completați cu observațiile de la clasă și o finalizați (art. 28).'),
    h('li', {}, h('b', {}, 'Informarea părinților și procesul-verbal. '), 'Le prezentați rezultatele și măsurile din PII; părinții semnează procesul-verbal de luare la cunoștință (art. 28 alin. 7).'),
    h('li', {}, h('b', {}, 'Raportul școlii. '), 'Directorul îl face din datele tuturor claselor, în 5 zile de la încheierea evaluării (art. 29).'),
  );
  const proba = (p) => {
    const s = p.sesiune;
    const total = s ? s.itemi.reduce((a, it) => a + it.max, 0) : 0;
    return h('div', { class: 'en-test' },
      h('div', {}, h('b', {}, p.nume), h('div', { class: 'muted small' }, s
        ? `Proba din ${fmtDate(s.zi)} · ${s.itemi.length} itemi · ${cate(total, 'punct', 'puncte')} · punctaje trecute pentru ${cate(s.trecuti, 'elev', 'elevi')}${s.absenti ? ` · ${cate(s.absenti, 'absent', 'absenți')}` : ''}`
        : 'Structura probei nu e trecută încă.')),
      h('div', { class: 'en-butoane' },
        s ? h('a', { class: 'btn btn-sm btn-primary', href: `${base}?s=${s.id}`, 'data-link': '' }, s.trecuti ? '📊 Punctaje și raport' : '✏️ Trec punctajele') : null,
        d.poate ? h('button', { class: `btn btn-sm ${s ? '' : 'btn-primary'}`, onclick: () => structuraModal(d, classId, p, base, navigate) }, s ? '📋 Structura' : '📋 Trec structura probei') : null,
      ));
  };
  const randPii = (x) => {
    const bifa = h('input', {
      type: 'checkbox', checked: !!x.informat_la, disabled: !x.stare || !d.poate, 'aria-label': `Părintele a fost informat: ${x.nume}`,
      onchange: async () => {
        try {
          const r = await api.put(`/classes/${classId}/en/pii/${x.id}/informat`, { zi: bifa.checked ? azi() : null });
          d.pii = r.pii;
          zi.textContent = bifa.checked ? fmtDate(azi()) : '';
        } catch (ex) {
          bifa.checked = !bifa.checked;
          toast(ex.message, 'error');
        }
      },
    });
    const zi = h('span', { class: 'muted small' }, x.informat_la ? fmtDate(x.informat_la) : '');
    return h('tr', {},
      h('td', { class: 'st' }, x.nume),
      h('td', {}, x.stare === 'final' ? '✅ final' : x.stare ? '📝 ciornă' : h('span', { class: 'muted' }, '—')),
      h('td', {}, h('label', { class: 'en-bifa' }, bifa, ' ', zi)),
      h('td', {}, x.stare ? h('button', { class: 'btn btn-sm', onclick: () => piiModal(d, classId, x.id, reincarca) }, 'Deschide') : null));
  };
  const faCiorne = h('button', {
    class: 'btn btn-primary',
    onclick: async () => {
      faCiorne.disabled = true;
      try {
        const r = await api.post(`/classes/${classId}/en/pii`, {});
        toast(r.facute ? `Am făcut ${r.facute === 1 ? 'o ciornă' : `${r.facute} ciorne`}.` : 'Toți elevii au deja plan.');
        reincarca();
      } catch (ex) {
        faCiorne.disabled = false;
        toast(ex.message, 'error');
      }
    },
  }, facute ? '📝 Fă ciornele care lipsesc' : '📝 Fă ciornele PII');
  const tipar = async (fel) => {
    try {
      const { planuri } = await api.get(`/classes/${classId}/en/pii-toate`);
      if (fel === 'pv') tiparit('Procesul-verbal de informare a părinților', procesVerbalHtml(d));
      else if (!planuri.length) toast('Faceți întâi ciornele PII.');
      else tiparit('Planurile individualizate de învățare', planuri.map((x) => piiHtml(d, x.elev, x.pii)).join(''));
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  return h('div', { class: 'stack' },
    card('Ce urmează după probă', h('div', {},
      pasi,
      ultima ? h('p', { class: 'small' }, `Ultima probă trecută: ${fmtDate(ultima)}. Termene orientative: evaluarea testelor până la ${fmtDate(plus(ultima, 7))}; raportul școlii până la ${fmtDate(plus(ultima, 12))}.`) : null,
      h('p', { class: 'muted small' }, 'Aplicația nu trimite nimic în aplicația națională de colectare a rezultatelor; acolo punctajele le încarcă informaticianul sau secretarul școlii (art. 26). „🖨️ Tabelul punctajelor” îi ajută la încărcare. Rezultatele nu se afișează public și nu se trec în catalog.'),
    )),
    card(`Probele din ${d.an}`, h('div', { class: 'en-teste' }, d.reale.map(proba))),
    card('Planurile individualizate de învățare (PII)', h('div', {},
      h('p', { class: 'muted small' }, 'Ciorna se face după reguli fixe: pentru fiecare arie a probei, după procentul elevului, o măsură de 🔴 remediere (sub 50%), 🟡 consolidare (50–74%) sau ✅ aprofundare (75% sau mai mult), cu lecțiile din aplicație. Completați observațiile de la clasă și din parcursul elevului, apoi salvați planul ca final.'),
      h('div', { class: 'en-butoane', style: 'margin-bottom:10px' },
        d.poate && facute < d.pii.length ? faCiorne : null,
        h('button', { class: 'btn', onclick: () => tipar('pii') }, '🖨️ Toate planurile'),
        h('button', { class: 'btn', onclick: () => tipar('pv') }, '🖨️ Procesul-verbal')),
      h('p', { class: 'small' }, `${facute} din ${d.pii.length} elevi au plan · ${d.pii.filter((x) => x.stare === 'final').length} finale · ${informati} părinți informați`),
      h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' },
        h('tr', {}, h('th', { class: 'st' }, 'Elevul'), h('th', {}, 'Planul'), h('th', {}, 'Părinte informat'), h('th', {}, '')),
        ...d.pii.map(randPii))))),
  );
}

/** Structura probei: etichetele itemilor și punctajul maxim, din Caietul cadrului didactic; aria e opțională. */
async function structuraModal(d, classId, p, base, navigate) {
  const s = p.sesiune;
  let randuri = (s?.itemi || []).map((it) => ({ ...it }));
  const zi = h('input', { type: 'date', value: s?.zi || azi() });
  const nr = h('input', { type: 'number', min: 1, max: 40, value: randuri.length || '', placeholder: 'ex. 12', style: 'width:90px' });
  const tabel = h('tbody', {});
  const totalEl = h('b', {});
  const arii = Object.entries(p.arii);
  const deseneaza = () => {
    tabel.replaceChildren(...randuri.map((it, i) => h('tr', {},
      h('td', {}, h('input', { value: it.nr, maxlength: 8, style: 'width:60px', 'aria-label': `Eticheta itemului ${i + 1}`, oninput: (e) => (it.nr = e.target.value) })),
      h('td', {}, h('input', { type: 'number', min: 1, max: 20, value: it.max ?? '', style: 'width:64px', 'aria-label': `Punctajul maxim, itemul ${i + 1}`, oninput: (e) => { it.max = Number(e.target.value); total(); } })),
      h('td', {}, h('select', { 'aria-label': `Aria itemului ${i + 1}`, onchange: (e) => (it.arie = e.target.value || null) }, h('option', { value: '' }, '—'), ...arii.map(([k, n]) => h('option', { value: k, selected: it.arie === k }, n)))),
      h('td', { class: 'st' }, h('input', { value: it.descriere || '', maxlength: 160, placeholder: 'ce verifică itemul (opțional)', style: 'width:100%', oninput: (e) => (it.descriere = e.target.value) })),
    )));
    total();
  };
  const total = () => (totalEl.textContent = `${randuri.reduce((a, it) => a + (Number(it.max) || 0), 0)} de puncte`);
  const aplica = () => {
    const n = Math.max(1, Math.min(40, Number(nr.value) || 0));
    randuri = Array.from({ length: n }, (_, i) => randuri[i] || { nr: String(i + 1), max: '', arie: null, descriere: '' });
    deseneaza();
  };
  const preluari = h('div', { class: 'en-butoane' });
  try {
    const { alte } = await api.get(`/classes/${classId}/en/reale/${p.cheie}/alte`);
    if (alte.length) preluari.append(h('span', { class: 'small' }, 'Preia de la: '), ...alte.map((a) => h('button', { class: 'btn btn-sm', onclick: () => { randuri = a.itemi.map((it) => ({ ...it })); nr.value = randuri.length; deseneaza(); } }, `${a.clasa} (${a.itemi.length} itemi)`)));
  } catch {
    /* fără preluare */
  }
  deseneaza();
  const m = modal({
    title: `📋 Structura probei: ${p.nume}`,
    wide: true,
    body: h('div', { class: 'stack' },
      h('p', { class: 'small' }, 'Treceți structura din Caietul cadrului didactic primit de școală: câți itemi are testul, cum sunt numerotați și punctajul maxim al fiecăruia. Aria e opțională: dacă o alegeți, raportul arată rezultatele pe arii și lecțiile din aplicație potrivite.'),
      h('div', { class: 'en-butoane' }, h('label', {}, 'Ziua probei: ', zi), h('label', {}, 'Câți itemi: ', nr), h('button', { class: 'btn btn-sm', onclick: aplica }, 'Aplică'), h('span', { class: 'small' }, 'Total: ', totalEl)),
      preluari,
      h('div', { class: 'tabel-scroll' }, h('table', { class: 'grila' }, h('thead', {}, h('tr', {}, h('th', {}, 'Item'), h('th', {}, 'Maxim'), h('th', {}, 'Aria'), h('th', { class: 'st' }, 'Ce verifică'))), tabel)),
    ),
    actions: [h('button', {
      class: 'btn btn-primary',
      onclick: async (e) => {
        if (!randuri.length) return toast('Treceți câți itemi are testul și apăsați „Aplică”.', 'error');
        e.target.disabled = true;
        try {
          const { id } = await api.put(`/classes/${classId}/en/reale/${p.cheie}`, { zi: zi.value, itemi: randuri });
          m.close();
          navigate(`${base}?s=${id}`);
        } catch (ex) {
          e.target.disabled = false;
          toast(ex.message, 'error');
        }
      },
    }, s ? '💾 Salvează structura' : '💾 Salvează și trec punctajele')],
  });
}

/** Planul unui elev: rezultatele, măsurile pe direcții (de schimbat), observațiile de la clasă, familia, revizuirea. */
async function piiModal(d, classId, studentId, reincarca) {
  let x;
  try {
    x = await api.get(`/classes/${classId}/en/pii/${studentId}`);
  } catch (ex) {
    return toast(ex.message, 'error');
  }
  const p = x.pii;
  const ro = !d.poate;
  const camp = (val, rows = 2) => h('textarea', { rows, disabled: ro, style: 'width:100%' }, val || '');
  const f = { puncte_tari: camp(p.puncte_tari, 3), de_lucrat: camp(p.de_lucrat, 3), observatii: camp(p.observatii, 4), familie: camp(p.familie, 3) };
  const revizuire = h('input', { type: 'date', value: p.revizuire || '', disabled: ro });
  const responsabil = h('input', { value: p.responsabil || d.invatator || '', disabled: ro, style: 'width:100%' });
  const masuri = p.masuri.map((mm) => ({
    m: mm,
    dir: h('select', { disabled: ro }, ...Object.entries(DIRECTII).map(([k, n]) => h('option', { value: k, selected: mm.directie === k }, n))),
    ob: camp(mm.obiectiv), act: camp(mm.activitati),
  }));
  const strange = () => ({
    puncte_tari: f.puncte_tari.value, de_lucrat: f.de_lucrat.value, observatii: f.observatii.value, familie: f.familie.value,
    revizuire: revizuire.value, responsabil: responsabil.value,
    masuri: masuri.map((r) => ({ directie: r.dir.value, obiectiv: r.ob.value, activitati: r.act.value })),
  });
  const salveaza = async (stare) => {
    try {
      const r = await api.put(`/classes/${classId}/en/pii/${studentId}`, { pii: strange(), stare });
      toast(stare === 'final' ? 'Planul e salvat ca final.' : 'Ciorna e salvată.');
      m.close();
      reincarca();
      return r;
    } catch (ex) {
      toast(ex.message, 'error');
    }
  };
  const rezultate = h('ul', { class: 'en-lista' }, p.rezultate.map((r) => h('li', {}, h('b', {}, `${r.nume}: `), r.procent != null ? `${r.obtinut} din ${r.total} de puncte (${r.procent}%)` : r.absent ? 'a lipsit' : 'fără punctaje trecute')));
  const m = modal({
    title: `📝 PII: ${x.elev.nume}`,
    wide: true,
    body: h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, `${p.stare === 'final' ? '✅ Plan final' : '📝 Ciornă'} · ${d.clasa_nume} · ${d.an}. Ciorna e făcută din punctaje, după reguli fixe; o puteți schimba oricând.`),
      h('div', {}, h('b', {}, 'Rezultatele la Evaluarea Națională'), rezultate),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Puncte tari'), f.puncte_tari),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Aspecte de lucrat'), f.de_lucrat),
      h('div', { class: 'stack-sm' }, h('b', {}, 'Măsurile, pe arii'), masuri.length
        ? p.rezultate.filter((r) => masuri.some((x) => x.m.proba === r.proba)).map((r) => h('div', { class: 'en-masuri' },
            h('div', { class: 'en-masuri-cap' }, r.nume),
            ...masuri.filter((x) => x.m.proba === r.proba).map((x) => h('div', { class: 'en-masura' },
              h('div', { class: 'en-masura-cap' }, h('b', {}, x.m.arie_nume), h('span', { class: 'muted small' }, ` · ${x.m.procent}% din puncte`), x.dir),
              h('label', { class: 'stack-sm small' }, 'Obiectivul', x.ob),
              h('label', { class: 'stack-sm small' }, 'Activitățile', x.act),
              x.m.lectii?.length ? h('div', { class: 'muted small' }, `Lecții în aplicație: ${x.m.lectii.map((l) => l.titlu).join('; ')}`) : null))))
        : h('p', { class: 'muted' }, 'Fără măsuri din punctaje (elevul a lipsit sau nu are punctaje). Scrieți planul din observațiile de la clasă.')),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Observații de la clasă și din parcursul elevului'), f.observatii),
      h('label', { class: 'stack-sm' }, h('b', {}, 'Cum ajută familia'), f.familie),
      h('div', { class: 'en-butoane' }, h('label', {}, 'Revizuirea planului: ', revizuire), h('label', { style: 'flex:1' }, 'Responsabil: ', responsabil)),
    ),
    actions: [
      h('button', { class: 'btn', onclick: () => tiparit(`PII: ${x.elev.nume}`, piiHtml(d, x.elev, { ...p, ...strange(), masuri: masuri.map((r) => ({ ...r.m, directie: r.dir.value, obiectiv: r.ob.value, activitati: r.act.value })) })) }, '🖨️ Tipărește'),
      ro ? null : h('button', {
        class: 'btn',
        onclick: async () => {
          if (!(await confirmModal({ title: 'Refaceți ciorna?', message: 'Ciorna se face din nou din punctaje; ce ați scris în acest plan se pierde.', confirmLabel: 'Refă ciorna' }))) return;
          try {
            await api.post(`/classes/${classId}/en/pii`, { student_id: studentId });
            m.close();
            piiModal(d, classId, studentId, reincarca);
          } catch (ex) {
            toast(ex.message, 'error');
          }
        },
      }, '↻ Refă din punctaje'),
      ro ? null : h('button', { class: 'btn', onclick: () => salveaza('ciorna') }, '💾 Salvează ciorna'),
      ro ? null : h('button', { class: 'btn btn-primary', onclick: () => salveaza('final') }, '✅ Salvează ca final'),
    ].filter(Boolean),
  });
}

/** PII de tipărit: o pagină pentru fiecare elev, cu semnătura cadrului didactic și a părintelui. */
function piiHtml(d, elev, p) {
  const titluD = { remediere: 'Remediere', consolidare: 'Consolidare', aprofundare: 'Aprofundare' };
  return `<div class="pagina">
    <div class="antet"><span>Plan individualizat de învățare · ${esc(d.clasa_nume)} · anul școlar ${esc(d.an)}</span><span>${esc(d.scoala)}</span></div>
    <h1>${esc(elev.nume)}</h1>
    <p class="sub">Întocmit după rezultatele la Evaluarea Națională de la finalul ${GENITIV[d.grade]}, coroborate cu observațiile de la clasă.</p>
    <h2>Rezultatele</h2><table class="grila"><tr><th class="st">Proba</th><th>Rezultatul</th></tr>${p.rezultate.map((r) => `<tr><td class="st">${esc(r.nume)}</td><td>${r.procent != null ? `${r.obtinut} din ${r.total} de puncte (${r.procent}%)` : r.absent ? 'a lipsit' : '—'}</td></tr>`).join('')}</table>
    <h2>Puncte tari</h2><p>${linii(p.puncte_tari || '—')}</p>
    <h2>Aspecte de lucrat</h2><p>${linii(p.de_lucrat || '—')}</p>
    ${p.masuri.length ? `<h2>Măsurile</h2><table class="grila"><tr><th class="st">Aria</th><th>Direcția</th><th class="st">Obiectivul</th><th class="st">Activitățile</th></tr>${p.masuri.map((m) => `<tr><td class="st">${esc(m.arie_nume)}</td><td>${titluD[m.directie] || ''}</td><td class="st">${linii(m.obiectiv)}</td><td class="st">${linii(m.activitati)}${m.lectii?.length ? `<br><small>Lecții: ${esc(m.lectii.map((l) => l.titlu).join('; '))}</small>` : ''}</td></tr>`).join('')}</table>` : ''}
    ${p.observatii ? `<h2>Observații de la clasă</h2><p>${linii(p.observatii)}</p>` : ''}
    <h2>Cum ajută familia</h2><p>${linii(p.familie || '—')}</p>
    <p class="sub">Revizuirea planului: ${p.revizuire ? esc(fmtDate(p.revizuire)) : '____________'} · Responsabil: ${esc(p.responsabil || d.invatator || '____________')}</p>
    <div class="semn"><span>Cadrul didactic: ____________________</span><span>Am luat la cunoștință, părinte / reprezentant legal: ____________________</span></div>
    <p class="nota">Document confidențial, pentru elev și familie (metodologia EN, art. 28). Structură propusă de sKOOLplay; școala o poate adapta.</p>
  </div>`;
}

/** Procesul-verbal de informare a părinților (art. 28 alin. 7): elevii clasei, cu loc pentru numele și semnătura părintelui. */
function procesVerbalHtml(d) {
  return `<div class="antet"><span>${esc(d.scoala)}</span><span>${esc(d.clasa_nume)} · anul școlar ${esc(d.an)}</span></div>
  <h1 style="text-align:center">PROCES-VERBAL</h1>
  <p style="text-align:center"><b>de informare a părinților / reprezentanților legali privind rezultatele elevilor la Evaluarea Națională de la finalul ${GENITIV[d.grade]} și măsurile din planurile individualizate de învățare</b></p>
  <p>Încheiat astăzi, ______________, la ${esc(d.scoala || '____________________')}, ${esc(d.clasa_nume)}.</p>
  <p>Cadrul didactic ${esc(d.invatator || '____________________')} a prezentat fiecărui părinte / reprezentant legal rezultatele elevului la Evaluarea Națională, punctele tari, aspectele de remediat, de consolidat sau de aprofundat și măsurile prevăzute în planul individualizat de învățare, cu respectarea confidențialității datelor. Prin semnătură, părinții / reprezentanții legali confirmă că au luat la cunoștință aceste informații.</p>
  <table class="grila"><tr><th>Nr.</th><th class="st">Elevul</th><th class="st">Părintele / reprezentantul legal</th><th>Data</th><th>Semnătura</th></tr>
  ${d.pii.map((x, i) => `<tr><td>${i + 1}</td><td class="st">${esc(x.nume)}</td><td style="width:34%"></td><td style="width:13%">${x.informat_la ? esc(fmtDate(x.informat_la)) : ''}</td><td style="width:18%"></td></tr>`).join('')}</table>
  <div class="semn"><span>Cadrul didactic: ____________________</span><span>Semnătura: ____________________</span></div>
  <p class="nota">Model propus de sKOOLplay, după art. 28 alin. (7) din metodologia Evaluării Naționale II-IV-VI; școala îl poate adapta.</p>`;
}

/** Tabelul punctajelor probei: elevii pe rânduri, itemii pe coloane, pentru verificare și pentru încărcarea în aplicația națională. */
function tabelPunctajeHtml(test, r, cls) {
  return `<div class="antet"><span>${esc(cls.scoala)} · ${esc(cls.clasa_nume)}</span><span>Evaluarea Națională ${esc(cls.an)} · ${esc(test.proba_nume)}</span></div>
  <h1>Tabelul punctajelor: ${esc(test.proba_nume)}</h1>
  <p class="sub">Proba din ${esc(fmtDate(r.sesiune.zi))} · ${test.itemi.length} itemi · ${test.total} de puncte. „—” = fără răspuns.</p>
  <table class="grila"><tr><th class="st">Elevul</th>${test.itemi.map((it) => `<th>${esc(it.nr)}<br><small>/${it.max}</small></th>`).join('')}<th>Total</th></tr>
  ${r.elevi.map((e) => `<tr><td class="st">${esc(e.nume)}</td>${e.absent ? `<td colspan="${test.itemi.length + 1}">absent</td>` : !e.trecut ? `<td colspan="${test.itemi.length + 1}">netrecut</td>` : `${e.puncte.map((v) => `<td>${v == null ? '—' : v}</td>`).join('')}<td><b>${e.obtinut}</b></td>`}</tr>`).join('')}</table>
  <p class="nota">Document intern al școlii, pentru verificare și pentru încărcarea punctajelor în aplicația națională. Nu se afișează public.</p>`;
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
  ol.intrebari { margin: 6px 0 0 18px; padding-left: 18px; } ol.intrebari li { margin-bottom: 6px; } .barem td.desc div { margin-bottom: 4px; }
`;

// Literație: proba de citire fluentă (un minut, fără microfon: învățătorul atinge cuvintele greșite),
// textele din viața de zi cu zi (afiș, bilet, rețetă, orar…) cu întrebări pe trei niveluri de înțelegere
// și drumul spre celelalte resurse de citit și scris ale platformei.
import { api } from '../api.js';
import { h, card, pageHead, modal, toast, confirmModal, fmtDate } from '../ui.js';
import { cartiScoala as cartiClasa, nivelIntrebare, intrebariInPlus } from '../carti/index.js';
import { bulina } from './remediere.js';

const TABURI = [
  ['fluenta', '⏱️ Citire fluentă'],
  ['intelegere', '🔎 Înțelegerea textului'],
  ['sunete', '🔤 Sunete și silabe'],
  ['texte', '📰 Texte din viața de zi cu zi'],
  ['resurse', '📚 Resurse de citit și scris'],
];
const CLASE = ['CP', 'I', 'a II-a', 'a III-a', 'a IV-a'];
const NIVEL = { L: ['📍', 'literal', 'Răspunsul e scris în text.'], I: ['🔎', 'inferențial', 'Răspunsul se deduce din text.'], C: ['💭', 'critic', 'Părerea, scopul textului, ce lipsește.'] };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export async function literatiePagina({ params }) {
  const q = new URLSearchParams(location.search);
  const tab = TABURI.some(([k]) => k === q.get('t')) ? q.get('t') : 'fluenta';
  const corp = h('div', { class: 'stack' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă…'));
  const sus = h('div', {});
  const c = (await api.get(`/classes/${params.id}/fluenta`).catch((ex) => ({ eroare: ex.message })));
  if (c.eroare) return h('div', { class: 'form-error' }, c.eroare);
  const cls = c.clasa;
  sus.replaceChildren(pageHead('📖 Literație', {
    crumbs: [{ label: cls.name, href: `/clasa/${cls.id}` }, { label: 'Literație' }],
    sub: 'Citit, înțeles și scris, la clasă și la orele remediale: proba de citire fluentă, texte din viața de zi cu zi cu întrebări pe trei niveluri și toate cărțile și exercițiile de scris ale platformei.',
  }), h('div', { class: 'eval-taburi' }, TABURI.map(([k, t]) => h('a', { class: `btn ${k === tab ? 'btn-primary' : ''}`, href: `/clasa/${cls.id}/literatie?t=${k}`, 'data-link': '' }, t))));
  const deseneaza = async () => corp.replaceChildren(await ({ fluenta, intelegere, sunete, texte, resurse }[tab])(cls, q, deseneaza));
  await deseneaza();
  return h('div', { class: 'literatie' }, sus, corp);
}

// =====================================================================  ⏱️ CITIRE FLUENTĂ
function grafic(ms, reper) {
  if (!ms.length) return h('span', { class: 'muted small' }, '—');
  const W = 150, H = 36, max = Math.max(reper?.[1] || 0, ...ms.map((m) => m.cpm), 10);
  const x = (i) => (ms.length === 1 ? W / 2 : 4 + (i * (W - 8)) / (ms.length - 1));
  const y = (v) => H - 3 - ((H - 6) * v) / max;
  const linie = ms.map((m, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(m.cpm).toFixed(1)}`).join(' ');
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Evoluția cuvintelor pe minut">${reper ? `<rect x="0" y="${y(reper[1]).toFixed(1)}" width="${W}" height="${(y(reper[0]) - y(reper[1])).toFixed(1)}" fill="#e6f4ea"/>` : ''}<path d="${linie}" fill="none" stroke="#3b6fe0" stroke-width="2"/>${ms.map((m, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(m.cpm).toFixed(1)}" r="2.6" fill="${m.acuratete >= 95 ? '#3b6fe0' : '#e0a100'}"><title>${m.zi}: ${m.cpm} cuvinte/minut, ${m.acuratete}%</title></circle>`).join('')}</svg>`;
  const s = h('span', { class: 'lit-grafic' });
  s.innerHTML = svg;
  return s;
}

async function fluenta(cls, q, reincarca) {
  const d = await api.get(`/classes/${cls.id}/fluenta`);
  const reper = d.repere[cls.grade] || null;
  const masurati = d.elevi.filter((e) => e.masuratori.length);
  const ultima = (e) => e.masuratori[e.masuratori.length - 1];
  const sub = reper ? masurati.filter((e) => ultima(e).cpm < reper[0]) : [];
  return h('div', { class: 'stack' },
    card('Cum se face proba (1 minut)', h('div', { class: 'stack' },
      h('ol', { class: 'lit-pasi' },
        h('li', {}, 'Alegeți un text potrivit (o carte a clasei sau a clasei anterioare) și i-l dați copilului: pe hârtie sau pe un al doilea ecran.'),
        h('li', {}, 'Apăsați ▶ și copilul citește cu voce tare. Dumneavoastră atingeți pe ecran fiecare cuvânt citit greșit, sărit sau citit după mai mult de 3 secunde.'),
        h('li', {}, 'După un minut, atingeți ultimul cuvânt citit. Platforma calculează cuvintele citite corect pe minut și acuratețea.')),
      h('p', { class: 'muted small' }, reper ? `Repere orientative pentru clasa ${CLASE[cls.grade]}, spre finalul anului: ${reper[0]}–${reper[1]} cuvinte corecte pe minut, cu acuratețe de cel puțin ${d.acurateteBuna}%. Nu sunt norme oficiale; contează progresul fiecărui copil. Repetă proba o dată pe lună, cu texte de același nivel.` : 'La clasa pregătitoare, proba se poate face spre finalul anului, cu cărțile ușoare de clasa I. Contează progresul fiecărui copil.'))),
    sub.length ? h('div', { class: 'bilet-grea' }, h('b', {}, `📌 Sub reper la ultima probă (${sub.length}): `), sub.map((e) => `${e.nume} (${ultima(e).cpm})`).join(', '), h('div', { class: 'muted small' }, 'Îi puteți include în grupele de la orele remediale.')) : null,
    card(`Copiii clasei (${masurati.length} din ${d.elevi.length} au cel puțin o probă)`, h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), h('th', { class: 'num' }, 'Cuvinte/minut'), h('th', { class: 'num' }, 'Acuratețe'), h('th', {}, 'Evoluție'), h('th', {}, 'Ultima probă'), h('th', {}, ''))),
      h('tbody', {}, d.elevi.map((e) => {
        const u = ultima(e);
        const prima = e.masuratori[0];
        return h('tr', {},
          h('td', {}, e.nume),
          h('td', { class: 'num' }, u ? h('b', { class: reper && u.cpm < reper[0] ? 'ir-da' : '' }, u.cpm) : '—', u && e.masuratori.length > 1 ? h('div', { class: 'muted small' }, `${u.cpm - prima.cpm >= 0 ? '+' : ''}${u.cpm - prima.cpm} față de prima`) : null),
          h('td', { class: 'num' }, u ? `${u.acuratete}%` : '—'),
          h('td', {}, grafic(e.masuratori, reper)),
          h('td', {}, u ? h('span', { class: 'small' }, fmtDate(u.zi), h('div', { class: 'muted small' }, u.titlu)) : h('span', { class: 'muted small' }, 'nicio probă')),
          h('td', {}, h('div', { class: 'actions' },
            h('button', { class: 'btn btn-sm btn-primary', onclick: () => proba(cls, e, reincarca) }, '⏱️ Probă'),
            e.masuratori.length ? h('button', { class: 'btn btn-sm', onclick: () => istoric(e, reincarca) }, 'Istoric') : null)));
      }))))),
  );
}

function istoric(e, reincarca) {
  const m = modal({
    title: `⏱️ ${e.nume}: probele de citire`,
    wide: true,
    body: h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Textul'), h('th', { class: 'num' }, 'Citite'), h('th', { class: 'num' }, 'Greșeli'), h('th', { class: 'num' }, 'Secunde'), h('th', { class: 'num' }, 'Cuv./min'), h('th', { class: 'num' }, 'Acuratețe'), h('th', {}, ''))),
      h('tbody', {}, [...e.masuratori].reverse().map((x) => h('tr', {},
        h('td', {}, fmtDate(x.zi)), h('td', {}, x.titlu, x.nivel != null ? h('span', { class: 'muted small' }, ` · cl. ${CLASE[x.nivel]}`) : null),
        h('td', { class: 'num' }, x.citite), h('td', { class: 'num' }, x.gresite), h('td', { class: 'num' }, x.secunde), h('td', { class: 'num' }, h('b', {}, x.cpm)), h('td', { class: 'num' }, `${x.acuratete}%`),
        h('td', {}, h('button', { class: 'btn btn-ghost btn-sm', title: 'Șterge', onclick: async () => {
          if (!(await confirmModal({ title: 'Ștergeți proba?', message: `${fmtDate(x.zi)} · ${x.cpm} cuvinte/minut`, confirmLabel: 'Șterge', danger: true }))) return;
          await api.del(`/fluenta/${x.id}`);
          m.close();
          reincarca();
        } }, '🗑️'))))))),
  });
}

/** Textul unei cărți, ca listă de cuvinte (păstrăm punctuația lipită de cuvânt). */
const cuvinteDin = (carte) => carte.pagini.map((p) => p.text).join(' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);

async function proba(cls, elev, reincarca) {
  let nivel = Math.max(1, Math.min(4, cls.grade));
  let carti = [];
  let carte = null;
  const alegeClasa = h('select', { onchange: async (e) => { nivel = Number(e.target.value); await incarcaCarti(); } }, [1, 2, 3, 4].map((g) => h('option', { value: g, selected: g === nivel }, `Cărți de clasa ${CLASE[g]}`)));
  const alegeCarte = h('select', { onchange: (e) => alege(carti.find((x) => x.id === e.target.value)) });
  const zona = h('div', { class: 'lit-proba' });
  const m = modal({ title: `⏱️ Proba de citire: ${elev.nume}`, wide: true, body: h('div', { class: 'stack' }, h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Nivelul', alegeClasa), h('label', { style: { flex: 1 } }, 'Textul', alegeCarte)), zona), onClose: () => clearInterval(timer) });
  let timer = null;
  async function incarcaCarti() {
    carti = (await cartiClasa(nivel)).filter((x) => cuvinteDin(x).length >= 25);
    const dif = ['', '🟢', '🔵', '🔴'];
    alegeCarte.replaceChildren(...carti.map((x) => h('option', { value: x.id }, `${dif[x.dificultate] || ''} ${x.titlu} (${cuvinteDin(x).length} cuvinte)`)));
    alege(carti[0]);
  }
  function alege(x) {
    clearInterval(timer);
    carte = x;
    if (!carte) return zona.replaceChildren(h('p', { class: 'muted' }, 'Nu sunt texte la acest nivel.'));
    const cuv = cuvinteDin(carte);
    const gresite = new Set();
    let stare = 'gata'; // gata → citeste → final → rezultat
    let ramas = 60;
    let inceput = 0;
    let secunde = 60;
    let ultimul = null;
    const ceas = h('div', { class: 'lit-ceas' }, '1:00');
    const info = h('div', { class: 'muted small' }, 'Apăsați ▶ când copilul începe să citească. Atingeți cuvintele greșite.');
    const spans = cuv.map((w, i) => h('span', { class: 'lit-cuv', onclick: () => atinge(i) }, w));
    const text = h('div', { class: 'lit-text' }, spans.flatMap((s) => [s, ' ']));
    const butoane = h('div', { class: 'actions', style: { flexWrap: 'wrap' } });
    const rezultat = h('div', {});
    function atinge(i) {
      if (stare === 'citeste') {
        gresite.has(i) ? gresite.delete(i) : gresite.add(i);
        spans[i].classList.toggle('gresit', gresite.has(i));
      } else if (stare === 'final') {
        ultimul = i;
        spans.forEach((s, k) => s.classList.toggle('dupa', k > i));
        calculeaza();
      }
    }
    function porneste() {
      stare = 'citeste';
      inceput = Date.now();
      info.textContent = 'Copilul citește. Atingeți cuvintele greșite (încă o atingere anulează).';
      timer = setInterval(() => {
        ramas = Math.max(0, 60 - Math.floor((Date.now() - inceput) / 1000));
        ceas.textContent = `${Math.floor(ramas / 60)}:${String(ramas % 60).padStart(2, '0')}`;
        if (!ramas) opreste(60);
      }, 250);
      deseneazaButoane();
    }
    function opreste(s, totTextul = false) {
      clearInterval(timer);
      secunde = Math.max(10, s);
      ceas.classList.add('gata');
      if (totTextul) {
        ultimul = cuv.length - 1;
        stare = 'final';
        return calculeaza();
      }
      stare = 'final';
      info.textContent = '⏹ Timpul a expirat. Atingeți ultimul cuvânt citit de copil.';
      text.classList.add('alege-final');
      deseneazaButoane();
    }
    function calculeaza() {
      stare = 'rezultat';
      text.classList.remove('alege-final');
      const citite = ultimul + 1;
      const gr = [...gresite].filter((i) => i <= ultimul).length;
      const cpm = Math.round(((citite - gr) * 60) / secunde);
      const acc = citite ? Math.round((100 * (citite - gr)) / citite) : 0;
      info.textContent = 'Puteți atinge alt cuvânt ca ultim citit, dacă v-ați înșelat.';
      stare = 'final';
      rezultat.replaceChildren(h('div', { class: 'lit-rezultat' },
        h('div', {}, h('b', {}, cpm), h('span', {}, 'cuvinte corecte pe minut')),
        h('div', {}, h('b', {}, `${acc}%`), h('span', {}, 'acuratețe')),
        h('div', {}, h('b', {}, `${citite}`), h('span', {}, `cuvinte citite în ${secunde} s`)),
        h('div', {}, h('b', {}, gr), h('span', {}, 'greșeli'))),
        ...(acc < 90 ? [h('p', { class: 'muted small' }, 'ℹ️ Sub 90% acuratețe, textul e greu pentru copil acum: data viitoare alegeți unul mai ușor.')] : []));
      const nota = h('input', { maxlength: 300, placeholder: 'Observații (opțional): silabisește, sare rândul, citește fără intonație…' });
      butoane.replaceChildren(nota, h('button', { class: 'btn btn-primary', onclick: async () => {
        try {
          await api.post(`/classes/${cls.id}/fluenta`, { student_id: elev.id, text_id: carte.id, titlu: carte.titlu, nivel, cuvinte: cuv.length, citite, gresite: gr, secunde, greseli: [...gresite].filter((i) => i <= ultimul), nota: nota.value });
          toast(`Salvat: ${cpm} cuvinte corecte pe minut.`);
          m.close();
          reincarca();
        } catch (ex) {
          toast(ex.message, 'error');
        }
      } }, '💾 Salvează proba'), h('button', { class: 'btn', onclick: () => alege(carte) }, '↺ De la capăt'));
    }
    function deseneazaButoane() {
      if (stare === 'gata') butoane.replaceChildren(h('button', { class: 'btn btn-primary btn-mare', onclick: porneste }, '▶ Start (1 minut)'), h('button', { class: 'btn', onclick: () => textCopil(carte, cuv) }, '🖥️ Textul pentru copil'));
      else if (stare === 'citeste') butoane.replaceChildren(h('button', { class: 'btn', onclick: () => opreste(Math.round((Date.now() - inceput) / 1000), true) }, '🏁 A terminat textul'), h('button', { class: 'btn', onclick: () => opreste(Math.round((Date.now() - inceput) / 1000)) }, '⏹ Oprește acum'));
      else butoane.replaceChildren();
    }
    deseneazaButoane();
    zona.replaceChildren(h('div', { class: 'lit-sus' }, ceas, info), butoane, rezultat, text);
  }
  await incarcaCarti();
}

/** Textul curat, mare, într-o fereastră separată (pe al doilea ecran / tabla), sau tipărit. */
function textCopil(carte, cuv) {
  const w = window.open('', '_blank');
  if (!w) return toast('Browserul a blocat fereastra nouă.', 'error');
  w.document.write(`<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(carte.titlu)}</title><style>body{font-family:system-ui,sans-serif;max-width:900px;margin:30px auto;padding:0 20px;font-size:30px;line-height:1.7;color:#1d2330}h1{font-size:34px}button{font-size:18px}@media print{button{display:none}body{font-size:22px}}</style></head><body><button onclick="print()">🖨️ Tipărește</button><h1>${esc(carte.titlu)}</h1><p>${esc(cuv.join(' '))}</p></body></html>`);
  w.document.close();
}


// =====================================================================  🔎 ÎNȚELEGEREA TEXTULUI
async function intelegere(cls, q, reincarca) {
  const d = await api.get(`/classes/${cls.id}/intelegere`);
  const g0 = /^[0-4]$/.test(q.get('c') || '') ? Number(q.get('c')) : cls.grade >= 0 && cls.grade <= 4 ? cls.grade : 1;
  let nivel = g0;
  let carti = [];
  const alegeClasa = h('select', { onchange: async (e) => { nivel = Number(e.target.value); await incarca(); } }, [0, 1, 2, 3, 4].map((g) => h('option', { value: g, selected: g === nivel }, `Cărți de clasa ${CLASE[g]}`)));
  const alegeCarte = h('select', { onchange: (e) => arata(carti.find((x) => x.id === e.target.value)) });
  const zona = h('div', { class: 'stack' });
  async function incarca() {
    carti = await cartiClasa(nivel);
    const dif = ['', '🟢', '🔵', '🔴'];
    alegeCarte.replaceChildren(...carti.map((x) => h('option', { value: x.id }, `${dif[x.dificultate] || ''} ${x.titlu}`)));
    await arata(carti[0]);
  }
  async function arata(carte) {
    if (!carte) return zona.replaceChildren(h('p', { class: 'muted' }, 'Nu sunt cărți la acest nivel.'));
    const toate = [
      ...(carte.intrebari || []).map(([prompt, corect, gresite, pagina]) => ({ prompt, corect, gresite: String(gresite).split('|'), nivel: nivelIntrebare(prompt), pagina })),
      ...(await intrebariInPlus(carte.id)).map(([prompt, corect, gresite, nivel, pagina]) => ({ prompt, corect, gresite, nivel, pagina, noua: true })),
    ];
    // implicit: 2 literale, 2 inferențiale, 2 critice (cât sunt)
    const cate = { L: 0, I: 0, C: 0 };
    const ales = new Set(toate.map((x, i) => (cate[x.nivel]++ < 2 ? i : -1)).filter((i) => i >= 0));
    const numar = h('span', { class: 'muted small' });
    const actualizeaza = () => (numar.textContent = `${ales.size} întrebări alese`);
    actualizeaza();
    const ordine = { L: 0, I: 1, C: 2 };
    const lista = toate.map((x, i) => ({ x, i })).sort((a, b) => ordine[a.x.nivel] - ordine[b.x.nivel]);
    zona.replaceChildren(
      h('ol', { class: 'ir-tabla lit-intrebari' }, lista.map(({ x, i }) => {
        const rasp = h('span', { class: 'ir-corect', hidden: true }, `✔ ${x.corect}`);
        return h('li', {},
          h('label', { class: 'lit-alege' }, h('input', { type: 'checkbox', checked: ales.has(i), onchange: (e) => (e.target.checked ? ales.add(i) : ales.delete(i), actualizeaza()) }),
            h('span', { class: `ir-niv niv-${x.nivel}`, title: NIVEL[x.nivel][2] }, `${NIVEL[x.nivel][0]} ${NIVEL[x.nivel][1]}`)),
          ' ', h('b', {}, x.prompt), x.pagina ? h('span', { class: 'muted small' }, ` (pagina ${x.pagina})`) : null, ' ',
          h('button', { class: 'btn btn-ghost btn-sm', onclick: (e) => ((rasp.hidden = !rasp.hidden), (e.target.textContent = rasp.hidden ? '👁️ Răspunsul' : '🙈 Ascunde')) }, '👁️ Răspunsul'), rasp);
      })),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'center' } }, numar,
        h('button', { class: 'btn btn-primary', onclick: async () => {
          const alese = [...ales].sort((a, b) => ordine[toate[a].nivel] - ordine[toate[b].nivel] || a - b).map((i) => toate[i]);
          if (alese.length < 3) return toast('Alegeți cel puțin 3 întrebări.', 'error');
          if (alese.length > 8) return toast('Cel mult 8 întrebări pe bilet.', 'error');
          try {
            const r = await api.post(`/classes/${cls.id}/lectura/bilet`, { titlu: carte.titlu, sursa: carte.id, intrebari: alese.map(({ prompt, corect, gresite, nivel: n }) => ({ prompt, corect, gresite, nivel: n })) });
            const { biletLive } = await import('./bilet.js');
            biletLive(cls, r.homework.id, reincarca);
          } catch (ex) {
            toast(ex.message, 'error');
          }
        } }, '🎟️ Bilet de ieșire cu întrebările alese'),
        h('button', { class: 'btn', onclick: () => fisaCarte(carte, [...ales].sort((a, b) => a - b).map((i) => toate[i]), cls) }, '🖨️ Fișa (textul + întrebările)'),
        h('a', { class: 'btn', href: `/clasa/${cls.id}/povesti`, 'data-link': '' }, '📚 Citim cartea pe tablă')),
    );
  }
  const n = (k) => d.clasa[k];
  const sus = card('Cum înțeleg copiii ce citesc', h('div', { class: 'stack' },
    h('p', { class: 'muted small' }, d.bilete ? `Din ${d.bilete} ${d.bilete === 1 ? 'bilet de lectură' : 'bilete de lectură'} (ultimele 4 luni). ` : 'Încă nu ați dat un bilet de lectură. ', 'Întrebările sunt pe trei niveluri: ', Object.values(NIVEL).map(([ic, nn, t]) => h('span', { title: t }, `${ic} ${nn} (${t.toLowerCase().replace(/\.$/, '')})  `))),
    h('div', { class: 'lit-rezultat' }, ['L', 'I', 'C'].map((k) => h('div', {}, h('b', {}, n(k).procent == null ? '—' : `${n(k).procent}%`), h('span', {}, `${NIVEL[k][0]} ${NIVEL[k][1]} · ${n(k).n} răspunsuri`)))),
    d.bilete ? h('div', { class: 'table-wrap' }, h('table', { class: 'table ir-tabel' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Copilul'), ['L', 'I', 'C'].map((k) => h('th', {}, `${NIVEL[k][0]} ${NIVEL[k][1]}`)))),
      h('tbody', {}, d.elevi.filter((e) => e.niveluri).map((e) => h('tr', {}, h('td', {}, e.nume), ['L', 'I', 'C'].map((k) => h('td', {}, bulina(e.niveluri[k])))))))) : null));
  await incarca();
  return h('div', { class: 'stack' }, sus,
    card('Întrebări pe niveluri pentru o carte', h('div', { class: 'stack' },
      h('p', { class: 'muted small' }, 'Citiți cartea împreună (pe tablă sau tipărită), apoi alegeți întrebările. Biletul de ieșire arată pe fiecare copil cum stă la fiecare nivel. Întrebările inferențiale și critice sunt cele care lipsesc cel mai des la evaluări.'),
      h('div', { class: 'actions', style: { flexWrap: 'wrap', alignItems: 'end' } }, h('label', {}, 'Nivelul', alegeClasa), h('label', { style: { flex: 1 } }, 'Cartea', alegeCarte)),
      zona)));
}

function fisaCarte(carte, intrebari, cls) {
  const w = window.open('', '_blank');
  if (!w) return toast('Browserul a blocat fereastra nouă.', 'error');
  const q = intrebari.map((x) => {
    const v = [x.corect, ...x.gresite].sort((a, b) => a.localeCompare(b, 'ro'));
    return { ...x, v, k: v.indexOf(x.corect) };
  });
  w.document.write(`<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(carte.titlu)}</title><style>
  body{font-family:system-ui,sans-serif;color:#1d2330;max-width:780px;margin:20px auto;padding:0 14px;font-size:15px;line-height:1.5}
  .cap{display:flex;justify-content:space-between;color:#555;font-size:12px;border-bottom:1px solid #bbb;margin-bottom:10px}
  .text p{margin:0 0 8px}ol.q li{margin:0 0 12px}.var{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:4px}small{color:#777}
  .rasp{margin-top:18px;border-top:1px dashed #999;padding-top:6px;font-size:11px;color:#555}button{font-size:16px}@media print{button{display:none}}</style></head><body>
  <button onclick="print()">🖨️ Tipărește</button>
  <div class="cap"><span>${esc(cls.name)} · Numele: ____________________</span><span>Data: __________</span></div>
  <h2>${esc(carte.icon || '')} ${esc(carte.titlu)}</h2><div class="text">${carte.pagini.map((p) => `<p>${esc(p.text)}</p>`).join('')}</div>
  <h3>Răspunde la întrebări. Încercuiește răspunsul corect.</h3>
  <ol class="q">${q.map((x) => `<li><small>${NIVEL[x.nivel]?.[0] || ''}</small> <b>${esc(x.prompt)}</b><div class="var">${x.v.map((v, k) => `<span>${'ABCD'[k]}) ${esc(v)}</span>`).join('')}</div></li>`).join('')}</ol>
  <div class="rasp">Răspunsuri: ${q.map((x, i) => `${i + 1}${'ABCD'[x.k]}`).join(' · ')} · 📍 literal · 🔎 inferențial · 💭 critic</div></body></html>`);
  w.document.close();
}


// =====================================================================  🔤 SUNETE ȘI SILABE (CP, clasa I)
// [imagine, cuvânt despărțit în silabe]; cuvintele care încep cu ce, ci, che, chi, ge, gi, ghe, ghi nu intră la „primul sunet”
const CUVINTE = [
  ['🏠', 'ca-să'], ['🍎', 'măr'], ['🐱', 'pi-si-că'], ['🐕', 'câi-ne'], ['🐟', 'peș-te'], ['🥚', 'ou'], ['☀️', 'soa-re'], ['🌙', 'lu-nă'],
  ['⭐', 'stea'], ['☁️', 'nor'], ['🌸', 'floa-re'], ['🌳', 'co-pac'], ['📖', 'car-te'], ['🐴', 'cal'], ['🐑', 'oa-ie'], ['🐄', 'va-că'],
  ['🦆', 'ra-ță'], ['🐻', 'urs'], ['🐺', 'lup'], ['🦊', 'vul-pe'], ['🦔', 'a-ri-ci'], ['🐇', 'ie-pu-re'], ['🍌', 'ba-na-nă'], ['🍋', 'lă-mâ-ie'],
  ['🍐', 'pa-ră'], ['🚗', 'ma-și-nă'], ['✈️', 'a-vi-on'], ['🚂', 'tren'], ['🚲', 'bi-ci-cle-tă'], ['🔑', 'chei-e'], ['🚪', 'u-șă'], ['🛏️', 'pat'],
  ['🥄', 'lin-gu-ră'], ['👃', 'nas'], ['✋', 'mâ-nă'], ['🦶', 'pi-cior'], ['❤️', 'i-ni-mă'], ['💧', 'a-pă'], ['🔥', 'foc'], ['☂️', 'um-bre-lă'],
  ['🎁', 'ca-dou'], ['🎂', 'tort'], ['🍬', 'bom-boa-nă'], ['🥛', 'lap-te'], ['🍞', 'pâi-ne'], ['🧀', 'brân-ză'], ['🥕', 'mor-cov'], ['🍄', 'ciu-per-că'],
  ['🐝', 'al-bi-nă'], ['🦋', 'flu-tu-re'], ['🐜', 'fur-ni-că'], ['🐌', 'melc'], ['🐸', 'broas-că'], ['🐍', 'șar-pe'], ['🐳', 'ba-le-nă'], ['🐬', 'del-fin'],
  ['🚀', 'ra-che-tă'], ['🤖', 'ro-bot'], ['⚽', 'min-ge'], ['🎈', 'ba-lon'], ['🥁', 'to-bă'], ['🎸', 'chi-ta-ră'], ['🏰', 'cas-tel'], ['👑', 'co-roa-nă'],
  ['🪁', 'zmeu'], ['✏️', 'cre-ion'], ['🎒', 'ghioz-dan'], ['⌚', 'ceas'], ['🐘', 'e-le-fant'], ['🦁', 'leu'], ['🐯', 'ti-gru'], ['🐵', 'mai-mu-ță'],
];
const fara = (w) => w.replace(/-/g, '');
const silabe = (w) => w.split('-').length;
const FARA_PRIMUL = /^(ce|ci|che|chi|ge|gi|ghe|ghi)/;
const LITERE = 'ABCDEFGHIÎJLMNOPRSȘTȚUVZ'.split('');

function sunete(cls) {
  const scena = h('div', { class: 'lit-sunete' });
  let mod = 'primul';
  let runda = 0;
  let bune = 0;
  const RUNDE = 10;
  const amesteca = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const moduri = [['primul', '🔤 Primul sunet'], ['silabe', '👏 Câte silabe?'], ['citeste', '📖 Citește cuvântul']];
  const alegeMod = h('div', { class: 'actions', style: { flexWrap: 'wrap' } });
  function deseneazaModuri() {
    alegeMod.replaceChildren(...moduri.map(([k, t]) => h('button', { class: `btn ${k === mod ? 'btn-primary' : ''}`, onclick: () => ((mod = k), (runda = 0), (bune = 0), deseneazaModuri(), intrebare()) }, t)));
  }
  function intrebare() {
    if (runda >= RUNDE) {
      return scena.replaceChildren(h('div', { class: 'lit-final' }, h('div', { class: 'lit-mare' }, bune >= 8 ? '🌟' : bune >= 5 ? '👍' : '💪'), h('h2', {}, `${bune} din ${RUNDE}`),
        h('button', { class: 'btn btn-primary btn-mare', onclick: () => ((runda = 0), (bune = 0), intrebare()) }, '🔁 Încă o dată')));
    }
    const pool = mod === 'primul' ? CUVINTE.filter(([, w]) => !FARA_PRIMUL.test(w)) : CUVINTE;
    const [img, w] = pool[Math.floor(Math.random() * pool.length)];
    const cuvant = fara(w);
    let corect;
    let variante;
    let enunt;
    let arata;
    if (mod === 'primul') {
      corect = cuvant[0].toUpperCase();
      variante = amesteca([corect, ...amesteca(LITERE.filter((l) => l !== corect)).slice(0, 3)]);
      enunt = 'Cu ce sunet începe cuvântul?';
      arata = h('div', { class: 'lit-mare' }, img);
    } else if (mod === 'silabe') {
      corect = String(silabe(w));
      variante = ['1', '2', '3', '4'];
      enunt = 'Spunem cuvântul și batem din palme. Câte silabe are?';
      arata = h('div', { class: 'lit-mare' }, img);
    } else {
      corect = img;
      variante = amesteca([img, ...amesteca(CUVINTE.filter(([i]) => i !== img)).slice(0, 3).map(([i]) => i)]);
      enunt = 'Citește cuvântul și alege imaginea.';
      arata = h('div', { class: 'lit-cuvant' }, cuvant.toUpperCase());
    }
    let gata = false;
    const nota = h('div', { class: 'lit-nota' });
    const butoane = variante.map((v) => h('button', { class: 'lit-varianta', onclick: (e) => {
      if (gata) return;
      gata = true;
      const ok = v === corect;
      if (ok) bune++;
      e.currentTarget.classList.add(ok ? 'bine' : 'gresit');
      butoane.find((b) => b.dataset.v === corect)?.classList.add('bine');
      nota.replaceChildren(h('b', {}, ok ? '✅ Bravo!' : '🙂 Aproape!'), ' ', h('span', { class: 'lit-desp' }, `${img} ${w.toUpperCase().replace(/-/g, ' - ')}`), ' ',
        h('button', { class: 'btn btn-primary', onclick: () => (runda++, intrebare()) }, runda + 1 < RUNDE ? 'Mai departe ▶' : 'Gata ▶'));
    }, 'data-v': v }, v));
    scena.replaceChildren(h('div', { class: 'muted' }, `Runda ${runda + 1} din ${RUNDE} · ${bune} corecte`), h('h3', {}, enunt), arata, h('div', { class: 'lit-variante' }, butoane), nota);
  }
  deseneazaModuri();
  intrebare();
  return h('div', { class: 'stack' },
    h('p', { class: 'muted small' }, 'Pentru clasa pregătitoare și clasa I, pe tablă: copiii spun cuvântul cu voce tare, apoi aleg răspunsul. Conștiința fonologică (sunete, silabe) e baza cititului.'),
    alegeMod, card('', scena));
}

// =====================================================================  📰 TEXTE DIN VIAȚA DE ZI CU ZI
async function texte(cls, q) {
  const g = /^[0-4]$/.test(q.get('c') || '') ? Number(q.get('c')) : cls.grade >= 0 && cls.grade <= 4 ? cls.grade : 1;
  let lista = [];
  try {
    lista = (await import(`../texte-functionale/c${g}.js`)).default;
  } catch {
    lista = [];
  }
  return h('div', { class: 'stack' },
    h('div', { class: 'actions', style: { flexWrap: 'wrap' } }, [0, 1, 2, 3, 4].map((k) => h('a', { class: `btn btn-sm ${k === g ? 'btn-primary' : ''}`, href: `/clasa/${cls.id}/literatie?t=texte&c=${k}`, 'data-link': '' }, `Clasa ${CLASE[k]}`))),
    h('p', { class: 'muted small' }, 'Texte pe care copiii le întâlnesc în viața de zi cu zi. Întrebările sunt pe trei niveluri: ', Object.values(NIVEL).map(([ic, n, t]) => h('span', { title: t }, `${ic} ${n}  `)), '. Le puteți arăta pe tablă sau tipări ca fișă.'),
    lista.length
      ? h('div', { class: 'lit-grila' }, lista.map((t) => h('button', { class: 'lit-carte', onclick: () => deschideText(t, cls) }, h('span', { class: 'lit-icon' }, t.icon), h('b', {}, t.titlu), h('span', { class: 'muted small' }, TIP[t.tip] || t.tip))))
      : h('div', { class: 'empty' }, 'Textele pentru această clasă sunt în pregătire.'),
  );
}

const TIP = { afis: 'Afiș', bilet: 'Bilet', invitatie: 'Invitație', reteta: 'Rețetă', orar: 'Orar', instructiuni: 'Instrucțiuni', meniu: 'Meniu', eticheta: 'Etichetă', program: 'Program', anunt: 'Anunț', scrisoare: 'Scrisoare', email: 'E-mail', 'bilet-calatorie': 'Bilet de călătorie', harta: 'Hartă', tabel: 'Tabel', reclama: 'Reclamă', regulament: 'Regulament', fluturas: 'Fluturaș', 'carte-postala': 'Carte poștală', semne: 'Semne și pictograme' };

/** Documentul: blocurile textului, desenate ca afiș, foaie, bilet, carte poștală, etichetă sau ecran. */
function documentHtml(t) {
  const bloc = ([k, v]) => {
    if (k === 'h') return `<h1>${esc(v)}</h1>`;
    if (k === 'h2') return `<h2>${esc(v)}</h2>`;
    if (k === 'p') return `<p>${esc(v)}</p>`;
    if (k === 'mic') return `<p class="mic">${esc(v)}</p>`;
    if (k === 'nota') return `<p class="nota">${esc(v)}</p>`;
    if (k === 'semn') return `<p class="semn">${esc(v)}</p>`;
    if (k === 'icon') return `<p class="icon">${esc(v)}</p>`;
    if (k === 'li') return `<ul>${(v || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (k === 'ol') return `<ol>${(v || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
    if (k === 'kv') return `<dl>${(v || []).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`;
    if (k === 'tab') return `<table>${(v || []).map((r, i) => `<tr>${r.map((x) => (i ? `<td>${esc(x)}</td>` : `<th>${esc(x)}</th>`)).join('')}</tr>`).join('')}</table>`;
    return '';
  };
  return `<div class="doc doc-${esc(t.forma || 'foaie')}">${(t.blocuri || []).map(bloc).join('')}</div>`;
}

function deschideText(t, cls) {
  const doc = h('div', { class: 'lit-doc-zona' });
  doc.innerHTML = documentHtml(t);
  const intrebari = h('ol', { class: 'ir-tabla' }, t.intrebari.map(([qq, corect, gresite, niv]) => {
    const variante = [corect, ...gresite].sort((a, b) => a.localeCompare(b, 'ro'));
    const rasp = h('span', { class: 'ir-corect', hidden: true }, `✔ ${corect}`);
    return h('li', {}, h('span', { class: 'ir-niv', title: NIVEL[niv]?.[2] }, `${NIVEL[niv]?.[0] || ''} ${NIVEL[niv]?.[1] || ''}`), h('b', {}, qq), ' ', h('span', { class: 'ir-var' }, variante.map((v, k) => `${'ABCD'[k]}) ${v}`).join('   ')), ' ',
      h('button', { class: 'btn btn-ghost btn-sm', onclick: (e) => ((rasp.hidden = !rasp.hidden), (e.target.textContent = rasp.hidden ? '👁️ Răspunsul' : '🙈 Ascunde')) }, '👁️ Răspunsul'), rasp);
  }));
  modal({
    title: `${t.icon} ${t.titlu}`,
    wide: true,
    body: h('div', { class: 'lit-text-functional' }, doc, h('div', {}, h('h3', {}, 'Întrebări'), intrebari)),
    actions: [h('button', { class: 'btn', onclick: () => fisa(t, cls) }, '🖨️ Fișa (text + întrebări)'), h('button', { class: 'btn btn-primary', onclick: () => doc.requestFullscreen?.() }, '📽️ Pe tot ecranul')],
  });
}

function fisa(t, cls) {
  const w = window.open('', '_blank');
  if (!w) return toast('Browserul a blocat fereastra nouă.', 'error');
  const q = t.intrebari.map(([qq, corect, gresite, niv]) => {
    const v = [corect, ...gresite].sort((a, b) => a.localeCompare(b, 'ro'));
    return { qq, v, k: v.indexOf(corect), niv };
  });
  w.document.write(`<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(t.titlu)}</title><style>${CSS_DOC}
  body{font-family:system-ui,sans-serif;color:#1d2330;max-width:780px;margin:20px auto;padding:0 14px;font-size:14px}
  .cap{display:flex;justify-content:space-between;color:#555;font-size:12px;border-bottom:1px solid #bbb;margin-bottom:10px}
  ol.q li{margin:0 0 12px}.var{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:4px}small{color:#777}
  .rasp{margin-top:18px;border-top:1px dashed #999;padding-top:6px;font-size:11px;color:#555}button{font-size:16px}@media print{button{display:none}}</style></head><body>
  <button onclick="print()">🖨️ Tipărește</button>
  <div class="cap"><span>${esc(cls.name)} · Numele: ____________________</span><span>Data: __________</span></div>
  ${documentHtml(t)}
  <h3>Citește textul și încercuiește răspunsul corect.</h3>
  <ol class="q">${q.map((x) => `<li><small>${NIVEL[x.niv]?.[0] || ''}</small> <b>${esc(x.qq)}</b><div class="var">${x.v.map((v, k) => `<span>${'ABCD'[k]}) ${esc(v)}</span>`).join('')}</div></li>`).join('')}</ol>
  <div class="rasp">Răspunsuri: ${q.map((x, i) => `${i + 1}${'ABCD'[x.k]}`).join(' · ')} · 📍 literal · 🔎 inferențial · 💭 critic</div></body></html>`);
  w.document.close();
}

const CSS_DOC = `.doc{border:2px solid #333;border-radius:10px;padding:14px 18px;margin:8px 0 14px;background:#fff;line-height:1.45}
.doc h1{font-size:22px;margin:4px 0 8px}.doc h2{font-size:16px;margin:10px 0 4px}.doc .mic{font-size:12px;color:#555}
.doc .nota{background:#fff6d6;border-left:4px solid #e0a100;padding:4px 8px}.doc .semn{text-align:right;font-style:italic}
.doc .icon{font-size:30px;letter-spacing:6px}.doc table{border-collapse:collapse}.doc td,.doc th{border:1px solid #999;padding:3px 8px}
.doc dl{display:grid;grid-template-columns:max-content 1fr;gap:2px 12px}.doc dt{font-weight:700}.doc dd{margin:0}
.doc-afis{text-align:center;border-width:4px;background:#fffdf3}.doc-afis ul,.doc-afis ol{text-align:left;display:inline-block}
.doc-bilet{border-style:dashed;max-width:420px}.doc-card{border-color:#c7a4e8;background:#fcf8ff;max-width:520px}
.doc-eticheta{max-width:380px;border-radius:4px;font-size:13px}.doc-ecran{border-radius:18px;border-color:#555;background:#f7f9fc;max-width:520px}
.doc-tabel table{width:100%}`;

// =====================================================================  📚 RESURSE
async function resurse(cls) {
  const b = `/clasa/${cls.id}`;
  const r = (href, ic, t, d, extern) => h('a', { class: 'lit-resursa', href, ...(extern ? { target: '_blank', rel: 'noopener' } : { 'data-link': '' }) }, h('span', { class: 'lit-icon' }, ic), h('b', {}, t), h('span', { class: 'muted small' }, d));
  return h('div', { class: 'lit-grila' },
    r(`${b}/povesti`, '📚', 'Cărți de citit', 'Peste 380 de cărți pe niveluri (ușor, normal, greu), cu voce și întrebări de înțelegere.'),
    r(`${b}/scriem`, '✍️', 'Scriem literele', 'Literele de mână, pas cu pas, pe tablă.'),
    r(`${b}/literatie?t=texte`, '📰', 'Texte din viața de zi cu zi', 'Afișe, bilete, rețete, orare, cu întrebări pe trei niveluri.'),
    r(`${b}/literatie?t=intelegere`, '🔎', 'Înțelegerea textului', 'Întrebări literale, inferențiale și critice pentru fiecare carte, cu bilet de ieșire.'),
    r(`${b}/literatie?t=fluenta`, '⏱️', 'Citire fluentă', 'Proba de un minut: cuvinte corecte pe minut și acuratețe.'),
    r(`/lectie-animata.html?mod=predare&clasa=${cls.id}`, '🎬', 'Lecțiile animate de limba română', 'Toate competențele de citire și scriere din programă.', true),
    r(`${b}/remediere`, '🧩', 'Ore remediale (ÎR)', 'Evaluare pe competențe, grupe și ora de 45 de minute gata pregătită.'),
    r(`${b}/bilet`, '🎟️', 'Bilet de ieșire', 'Verificați în 3 minute ce au înțeles copiii din lecția de azi.'),
  );
}

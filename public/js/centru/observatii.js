// 📓 Observații, 📋 Fișa de apreciere și 📝 Raportul descriptiv (ciorna): filele grupei din portalul grădiniței, încărcate
// la nevoie din portal.js (pornirea portalului rămâne mică). Le văd doar educatoarele grupei și directorul; le scriu
// educatoarele grupei. Nimic nu se bifează singur: educatoarea alege fiecare nivel. Fără AI, fără clasamente.
// Uneltele portalului (cardul, butoanele, mesajele, navigarea, fereastra) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, card, btn, mesaj, nota, pune, dialog;
const ia = (u) => ({ stare, B, card, btn, mesaj, nota, pune, dialog } = u);
const LIT = ['A', 'B', 'C', 'D', 'E'];
const numeCopil = (c) => `${c.prenume} ${c.nume || ''}`.trim();
const scurt = (zi) => (zi ? `${zi.slice(8, 10)}.${zi.slice(5, 7)}.${zi.slice(0, 4)}` : '');
const url = (g, x = '') => `${B}/${stare.org.id}/grupe/${g.id}${x}`;
const eroare = (m) => h('p', { class: 'g-eroare', role: 'alert' }, m);
const NIV_CLASA = { A: 'verde', D: 'galben', Ns: 'rosu' };

function stil() {
  if (!document.querySelector('link[href="/css/centru-observatii.css"]')) document.head.append(h('link', { rel: 'stylesheet', href: '/css/centru-observatii.css' }));
}
/** Butoane-etichetă care se aleg (unul sau mai multe). */
function alegeri(legenda, optiuni, ales, multe, laSchimbare) {
  const set = new Set(ales);
  const fs = h('fieldset', { class: 'g-alegeri o-alegeri' }, h('legend', {}, legenda));
  for (const [k, text, titlu] of optiuni) {
    const b = h('button', { type: 'button', class: `g-chip ${set.has(k) ? 'activ' : ''}`, 'aria-pressed': String(set.has(k)), title: titlu || null }, text);
    b.onclick = () => {
      if (multe) { if (set.has(k)) set.delete(k); else set.add(k); } else { set.clear(); set.add(k); }
      for (const x of fs.querySelectorAll('button')) { const on = set.has(x.dataset.k); x.classList.toggle('activ', on); x.setAttribute('aria-pressed', String(on)); }
      laSchimbare?.([...set]);
    };
    b.dataset.k = k;
    fs.append(b);
  }
  fs.valoare = () => [...set];
  return fs;
}
/** Fereastra de tipărire: o pagină albă peste portal, cu „🖨️ Tipărește” și „✕ Închide” (nu se tipăresc). */
function tipar(titlu, ...pagini) {
  document.querySelector('.o-tipar')?.remove();
  const inchide = () => { el.remove(); document.body.classList.remove('o-tiparire'); };
  const el = h('div', { class: 'o-tipar', role: 'dialog', 'aria-label': titlu },
    h('div', { class: 'o-tipar-sus nu-tipari' }, h('b', {}, titlu), h('span', { class: 'g-spatiu' }), btn('🖨️ Tipărește', () => window.print()), btn('✕ Închide', inchide, 'alb')),
    ...pagini);
  document.body.classList.add('o-tiparire');
  document.body.append(el);
  el.querySelector('button')?.focus();
  const esc = (e) => { if (e.key === 'Escape' && document.body.contains(el)) { inchide(); document.removeEventListener('keydown', esc); } };
  document.addEventListener('keydown', esc);
}

// ================================================================ 📓 Observații
export async function filaObservatii(loc, g, _d, u, filtru = {}) {
  ia(u);
  stil();
  const q = new URLSearchParams();
  if (filtru.copil) q.set('copil', filtru.copil);
  if (filtru.domeniu) q.set('domeniu', filtru.domeniu);
  q.set('perioada', filtru.perioada || 'luna');
  const r = await api.get(url(g, `/observatii?${q}`));
  const din = (f) => filaObservatii(loc, g, _d, u, { ...filtru, ...f }).catch((e) => pune(loc, eroare(e.message)));
  pune(loc,
    r.poate_scrie ? formular(g, r, null, () => din({})) : nota('Le citiți: observațiile le scriu educatoarele grupei.'),
    goluriCard(g, r, filtru, din),
    listaCard(g, r, filtru, din));
}

function optiuniActivitate(r, alesId, alesText) {
  const s = r.saptamana;
  const ziAzi = new Date(`${r.azi}T12:00:00Z`).getUTCDay();
  const ZILE = ['', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
  const sel = h('select', { name: 'activitate', 'aria-label': 'Activitatea (opțional)' }, h('option', { value: '' }, '— fără activitate —'));
  if (s) {
    sel.append(h('option', { value: `t:${s.emoji} ${s.titlu}`, selected: alesText === `${s.emoji} ${s.titlu}` && !alesId }, `Tema săptămânii: ${s.emoji} ${s.titlu}`));
    const zile = [...new Set(s.activitati.map((a) => a.zi))].sort((a, b) => (a === ziAzi ? -1 : b === ziAzi ? 1 : a - b));
    for (const z of zile) sel.append(h('optgroup', { label: z === ziAzi ? `Azi (${ZILE[z] || z})` : ZILE[z] || `Ziua ${z}` }, ...s.activitati.filter((a) => a.zi === z).map((a) => h('option', { value: a.id, selected: a.id === alesId }, a.titlu))));
  }
  if (alesId && !s?.activitati.some((a) => a.id === alesId)) sel.append(h('option', { value: alesId, selected: true }, alesText || alesId));
  return sel;
}

/** Formularul scurt (10–20 de secunde): copiii, domeniile, textul; data și activitatea sunt opționale. */
function formular(g, r, o, gata) {
  const msg = h('div', { 'aria-live': 'polite' });
  const toti = r.copii.map((c) => c.id);
  const copii = alegeri('Copiii', [['toti', '✓ Toată grupa'], ...r.copii.map((c) => [String(c.id), numeCopil(c)])], o ? o.copii.map((c) => String(c.id)) : [], true, (v) => {
    if (v.includes('toti')) { // „Toată grupa” bifează toți copiii (și se stinge singur)
      for (const b of copii.querySelectorAll('button')) if (b.dataset.k !== 'toti' && !b.classList.contains('activ')) b.click();
      copii.querySelector('button[data-k="toti"]').click();
    }
  });
  const domenii = alegeri('Domeniul (unul sau mai multe)', LIT.map((k) => [k, `${k} · ${r.scurt[k]}`, r.domenii[k]]), o ? o.domenii : [], true);
  const contor = h('span', { class: 'g-mic' }, `${o ? o.text.length : 0}/${r.max_text}`);
  const text = h('textarea', { name: 'text', rows: 3, maxlength: r.max_text, required: true, placeholder: 'Ce ați văzut? De exemplu: a numărat 10 cuburi fără ajutor și a făcut un turn.', oninput: (e) => { contor.textContent = `${e.target.value.length}/${r.max_text}`; } }, o ? o.text : '');
  const zi = h('input', { type: 'date', name: 'zi', value: o ? o.zi : r.azi, max: r.azi, 'aria-label': 'Data' });
  const act = optiuniActivitate(r, o?.activitate_id, o?.activitate);
  const sprijin = h('p', { class: 'g-mic', 'aria-live': 'polite' });
  act.onchange = () => {
    const a = r.saptamana?.activitati.find((x) => x.id === act.value);
    sprijin.textContent = a?.dezvoltare?.length ? `Activitatea susține domeniile ${a.dezvoltare.join(', ')} (alegeți dumneavoastră ce ați observat).` : '';
  };
  const mai = h('details', { class: 'o-mai', open: !!o }, h('summary', {}, '📅 Data și activitatea (opțional)'),
    h('div', { class: 'g-rand-form' }, h('label', {}, 'Data', zi), h('label', {}, 'Activitatea', act)), sprijin);
  const salveaza = btn(o ? '💾 Salvează schimbarea' : '💾 Salvează observația', async () => {
    const ids = copii.valoare().filter((k) => k !== 'toti').map(Number).filter((id) => toti.includes(id));
    const v = act.value;
    const corp = { text: text.value, domenii: domenii.valoare(), copii: ids, zi: zi.value, activitate_id: v && !v.startsWith('t:') ? v : null, activitate_text: v.startsWith('t:') ? v.slice(2) : '' };
    salveaza.disabled = true;
    try {
      if (o) await api.put(url(g, `/observatii/${o.id}`), corp);
      else await api.post(url(g, '/observatii'), corp);
      gata(true);
    } catch (e) { mesaj(msg, e.message, false); salveaza.disabled = false; }
  });
  const corp = [copii, h('label', { class: 'o-text' }, h('span', {}, 'Ce ați observat ', contor), text), h('p', { class: 'g-mic' }, '🎤 Puteți dicta cu microfonul tastaturii telefonului.'), domenii, mai, msg, h('div', { class: 'g-rand' }, salveaza)];
  return o ? h('div', { class: 'g-form' }, ...corp) : card('✍️ Notează ce ați văzut', h('div', { class: 'g-form' }, ...corp));
}

function goluriCard(g, r, filtru, din) {
  const go = r.goluri;
  const per = alegeri('Perioada', Object.entries(r.perioade).map(([k, t]) => [k, t]), [go.perioada], false, ([p]) => din({ perioada: p }));
  const randuri = go.copii.map((c) => h('li', { class: 'o-gol' },
    h('button', { type: 'button', class: 'o-gol-nume', title: 'Vedeți observațiile copilului', onclick: () => din({ copil: c.id, domeniu: '' }) }, numeCopil(c)),
    h('span', { class: 'o-gol-dom' }, ...LIT.map((k) => h('span', { class: `o-dom${c.numar[k] ? '' : ' zero'}`, title: `${r.domenii[k]}: ${c.numar[k]}` }, `${k} ${c.numar[k]}`))),
    h('span', { class: 'g-mic' }, c.fara.length ? `Fără observații la ${c.fara.join(', ')}` : '✓ Observații la toate domeniile')));
  return card('🕳️ Golurile: unde mai e de observat',
    h('p', { class: 'g-mic' }, 'Pentru dumneavoastră: câte observații are fiecare copil la fiecare domeniu, în ordinea grupei. Nu este un clasament și nu spune nimic despre copil, doar despre caiet.'),
    per,
    go.cu_goluri ? h('p', {}, `${go.perioada_text}: la ${go.cu_goluri} din ${go.copii.length} copii lipsește cel puțin un domeniu.`) : go.copii.length ? h('p', {}, `${go.perioada_text}: fiecare copil are observații la toate domeniile.`) : null,
    go.copii.length ? h('details', { class: 'o-goluri-tot', open: filtru.goluri ?? window.matchMedia('(min-width: 900px)').matches, ontoggle: (e) => { filtru.goluri = e.target.open; } },
      h('summary', {}, `Pe fiecare copil (${go.copii.length})`), h('ul', { class: 'o-goluri' }, ...randuri)) : h('p', { class: 'g-muted' }, 'Grupa nu are încă copii.'));
}

function observatieEl(g, r, o, din) {
  return h('li', { class: 'o-obs' },
    h('div', { class: 'o-obs-cap' }, h('b', {}, scurt(o.zi)), ...o.domenii.map((k) => h('span', { class: 'o-dom', title: r.domenii[k] }, k)), h('span', { class: 'o-obs-copii' }, o.copii.map(numeCopil).join(', '))),
    h('p', { class: 'o-obs-text' }, o.text),
    o.activitate || o.autor ? h('p', { class: 'g-mic' }, [o.activitate ? `📖 ${o.activitate}` : '', o.autor ? `✍️ ${o.autor}` : '', o.schimbata ? 'schimbată' : ''].filter(Boolean).join(' · ')) : null,
    o.a_mea && r.poate_scrie ? h('div', { class: 'g-rand nu-tipari' },
      btn('✏️ Schimbă', () => { const dl = dialog('✏️ Schimbă observația', formular(g, r, o, () => { dl.close(); din({}); })); }, 'alb mic'),
      btn('🗑️ Șterge', async () => {
        if (!confirm('Ștergeți observația? Nu se mai poate recupera.')) return;
        try { await api.del(url(g, `/observatii/${o.id}`)); din({}); } catch (e) { alert(e.message); }
      }, 'alb mic')) : null);
}

function listaCard(g, r, filtru, din) {
  const copil = r.copii.find((c) => c.id === Number(filtru.copil));
  const sel = h('select', { 'aria-label': 'Copilul', onchange: (e) => din({ copil: e.target.value }) }, h('option', { value: '' }, 'Toată grupa'), ...r.copii.map((c) => h('option', { value: c.id, selected: c.id === Number(filtru.copil) }, numeCopil(c))));
  const dom = alegeri('Domeniul', [['', 'Toate'], ...LIT.map((k) => [k, k, r.domenii[k]])], [filtru.domeniu || ''], false, ([d]) => din({ domeniu: d }));
  return card(copil ? `📚 Observații: ${numeCopil(copil)}` : '📚 Observațiile grupei',
    h('div', { class: 'g-rand' }, h('label', { class: 'o-sel' }, 'Copilul ', sel)), dom,
    r.observatii.length ? h('ul', { class: 'o-obs-lista' }, ...r.observatii.map((o) => observatieEl(g, r, o, din)))
      : h('p', { class: 'g-muted' }, filtru.copil || filtru.domeniu ? 'Nicio observație cu aceste alegeri.' : 'Nicio observație încă. Prima se scrie mai sus, în câteva secunde.'),
    h('p', { class: 'g-mic' }, '🔒 Observațiile le văd doar educatoarele grupei și directorul. Părinții nu le văd.'));
}

// ================================================================ 📋 Fișa de apreciere
export async function filaFisa(loc, g, _d, u, copilId = null) {
  ia(u);
  stil();
  if (copilId) return fisaCopil(loc, g, _d, u, copilId);
  const r = await api.get(url(g, '/fisa'));
  const deschide = (id) => filaFisa(loc, g, _d, u, id).catch((e) => pune(loc, eroare(e.message)));
  const moment = h('select', { 'aria-label': 'Ce se tipărește' }, h('option', { value: '' }, 'Toate cele trei momente'), ...Object.entries(r.momente).map(([k, t]) => h('option', { value: k }, t)));
  pune(loc,
    card(`📋 Fișa de apreciere · anul școlar ${r.an.replace('-', '–')}`,
      h('p', {}, 'Pe fiecare copil, în trei momente (inițial, pe parcurs, final), alegeți la fiecare indicator: ', h('b', {}, 'A'), ' (atins), ', h('b', {}, 'D'), ' (în dezvoltare) sau ', h('b', {}, 'Ns'), ' (necesită sprijin). Lângă indicatori vedeți observațiile copilului: dumneavoastră decideți.'),
      nota(r.eticheta),
      h('div', { class: 'g-rand nu-tipari' }, moment, btn('🖨️ Tipărește toată grupa', async () => {
        try { const t = await api.get(url(g, '/fisa/tipar')); tipar('📋 Fișele grupei', ...t.copii.map((c) => paginaFisa(t, c, moment.value))); } catch (e) { alert(e.message); }
      }, 'alb'))),
    card('👧 Copiii grupei',
      r.copii.length ? h('ul', { class: 'o-fise' }, ...r.copii.map((c) => h('li', { class: 'o-fisa-rand' },
        h('b', {}, numeCopil(c)),
        h('span', { class: 'o-momente' }, ...Object.entries(r.momente).map(([k, t]) => {
          const m = c.momente[k];
          return h('span', { class: `g-eticheta ${m?.completate === r.total ? 'verde' : m?.completate ? 'galben' : ''}`, title: t }, `${t.split(' ')[1].replace(/[()]/g, '')}: ${m ? `${m.completate}/${r.total}` : '—'}`);
        })),
        Object.values(c.momente).some((m) => m?.discutat_la) ? h('span', { class: 'g-mic' }, `🗣️ discutat cu familia ${Object.values(c.momente).filter((m) => m?.discutat_la).map((m) => scurt(m.discutat_la)).join(', ')}`) : null,
        btn(r.poate_scrie ? '📋 Deschide fișa' : '📋 Vezi fișa', () => deschide(c.id), 'alb mic'))))
        : h('p', { class: 'g-muted' }, 'Grupa nu are încă copii.')));
}

async function fisaCopil(loc, g, _d, u, cid, momentAles = null) {
  const r = await api.get(url(g, `/copii/${cid}/fisa`));
  const msg = h('div', { 'aria-live': 'polite' });
  const ultim = ['finala', 'intermediara', 'initiala'].find((m) => r.fise[m]);
  const moment = momentAles || (ultim === 'finala' ? 'finala' : ultim || 'initiala');
  const f = r.fise[moment] || { niveluri: {}, alt_text: '', concluzii: '', discutat_la: null };
  const niv = { ...f.niveluri };
  const anterior = { intermediara: 'initiala', finala: 'intermediara' }[moment];
  const fAnt = anterior ? r.fise[anterior] || (anterior === 'intermediara' ? r.fise.initiala : null) : null;
  let schimbat = false;
  const stareSalv = h('span', { class: 'g-mic', 'aria-live': 'polite' });
  const murdar = () => { schimbat = true; stareSalv.textContent = 'Aveți schimbări nesalvate.'; };
  const ro = !r.poate_scrie;
  const inapoi = () => filaFisa(loc, g, _d, u).catch((e) => pune(loc, eroare(e.message)));
  const alege = (m) => { if (schimbat && !confirm('Aveți schimbări nesalvate. Le lăsați?')) return; fisaCopil(loc, g, _d, u, cid, m).catch((e) => pune(loc, eroare(e.message))); };
  const nivelBtn = (ind) => {
    const grup = h('span', { class: 'o-niv', role: 'group', 'aria-label': `Nivelul: ${ind.text}` });
    for (const k of Object.keys(r.niveluri)) {
      const b = h('button', { type: 'button', class: `o-niv-b ${niv[ind.id] === k ? `activ ${NIV_CLASA[k]}` : ''}`, 'aria-pressed': String(niv[ind.id] === k), title: r.niveluri[k], disabled: ro }, k);
      b.onclick = () => {
        niv[ind.id] = niv[ind.id] === k ? '' : k; // a doua atingere scoate nivelul
        for (const x of grup.children) { const on = niv[ind.id] === x.textContent; x.className = `o-niv-b ${on ? `activ ${NIV_CLASA[x.textContent]}` : ''}`; x.setAttribute('aria-pressed', String(on)); }
        murdar();
      };
      grup.append(b);
    }
    return grup;
  };
  const domeniu = (k) => {
    const obs = r.observatii[k] || [];
    return h('section', { class: 'o-domeniu' },
      h('h3', {}, `${k} · ${r.domenii[k]}`),
      h('div', { class: 'o-domeniu-grila' },
        h('ol', { class: 'o-indicatori' }, ...r.indicatori.filter((i) => i.domeniu === k).map((i) => h('li', {},
          h('span', { class: 'o-ind-text' }, i.text, fAnt?.niveluri?.[i.id] ? h('small', { class: 'g-mic' }, ` (înainte: ${fAnt.niveluri[i.id]})`) : null),
          nivelBtn(i)))),
        h('div', { class: 'o-domeniu-obs' }, h('b', {}, `📓 Observațiile copilului la ${k} (${obs.length})`),
          obs.length ? h('ul', {}, ...obs.slice(0, 12).map((o) => h('li', {}, h('span', { class: 'g-mic' }, `${scurt(o.zi)} `), o.text))) : h('p', { class: 'g-mic' }, 'Nicio observație la acest domeniu în anul școlar. Puteți nota una la fila „📓 Observații”.'))));
  };
  const alt = h('textarea', { rows: 2, maxlength: 1000, disabled: ro, oninput: murdar }, f.alt_text);
  const concl = h('textarea', { rows: 3, maxlength: 1500, disabled: ro, oninput: murdar }, f.concluzii);
  const discutat = h('input', { type: 'date', value: f.discutat_la || '', max: stare.info.zi, disabled: ro, onchange: murdar });
  const salveaza = btn('💾 Salvează fișa', async () => {
    salveaza.disabled = true;
    try {
      const corp = { niveluri: Object.fromEntries(r.indicatori.map((i) => [i.id, niv[i.id] || ''])), alt_text: alt.value, concluzii: concl.value, discutat_la: discutat.value || '' , an: r.an };
      const x = await api.put(url(g, `/copii/${cid}/fisa/${moment}`), corp);
      r.fise = x.fise;
      schimbat = false;
      stareSalv.textContent = '';
      mesaj(msg, '✓ Fișa e salvată.');
    } catch (e) { mesaj(msg, e.message, false); }
    salveaza.disabled = false;
  });
  const completate = r.indicatori.filter((i) => niv[i.id]).length;
  pune(loc,
    h('div', { class: 'g-rand nu-tipari' }, btn('← Toți copiii', () => { if (!schimbat || confirm('Aveți schimbări nesalvate. Le lăsați?')) inapoi(); }, 'alb mic'),
      btn('📈 Progresul', () => progres(r), 'alb mic'),
      btn('🖨️ Tipărește fișa', () => tipar(`📋 Fișa: ${numeCopil(r.copil)}`, paginaFisa(r, { ...r.copil, fise: r.fise }, '')), 'alb mic')),
    card(`📋 ${numeCopil(r.copil)} · ${r.momente[moment]}`,
      alegeri('Momentul', Object.entries(r.momente).map(([k, t]) => [k, t.replace(' (pe parcurs)', '')]), [moment], false, ([m]) => alege(m)),
      h('p', { class: 'g-mic' }, `${completate} din ${r.indicatori.length} indicatori au nivel. Un indicator fără nivel înseamnă „încă neapreciat”. A doua atingere pe un nivel îl scoate.`),
      ro ? nota('Citiți fișa: nivelurile le alege educatoarea grupei.') : null,
      nota(r.eticheta)),
    ...Object.keys(r.domenii).map(domeniu),
    card('Ce mai scrieți',
      h('label', { class: 'o-text' }, 'Alt comportament particular copilului', alt),
      h('label', { class: 'o-text' }, 'Concluzii și recomandări', concl),
      h('label', { class: 'o-text o-data' }, '🗣️ Discutat cu familia (data, opțional)', discutat),
      msg,
      r.poate_scrie ? h('div', { class: 'g-rand o-salveaza' }, salveaza, stareSalv) : null));
}

/** 📈 Progresul copilului față de el însuși: nivelurile din cele trei momente, alături. Nicio comparație cu alți copii. */
function progres(r) {
  const M = Object.keys(r.momente);
  const tabel = h('table', { class: 'o-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Indicatorul'), ...M.map((m) => h('th', {}, r.momente[m].split(' ')[1].replace(/[()]/g, ''))))),
    h('tbody', {}, ...Object.keys(r.domenii).flatMap((k) => [
      h('tr', { class: 'o-tabel-dom' }, h('td', { colspan: String(M.length + 1) }, `${k} · ${r.domenii[k]}`)),
      ...r.indicatori.filter((i) => i.domeniu === k).map((i) => {
        let ant = null;
        return h('tr', {}, h('td', {}, i.text), ...M.map((m) => {
          const v = r.fise[m]?.niveluri?.[i.id] || '';
          const ss = ant && v && v !== ant;
          if (v) ant = v;
          return h('td', { class: `o-niv-cel ${v ? NIV_CLASA[v] : ''}` }, v || '—', ss ? h('small', {}, ' ↻') : null);
        }));
      }),
    ])));
  dialog(`📈 Progresul: ${numeCopil(r.copil)}`, h('p', { class: 'g-mic' }, 'Nivelurile copilului în cele trei momente. ↻ arată un nivel schimbat față de momentul de dinainte. Progresul se citește doar față de copilul însuși.'), h('div', { class: 'o-tabel-loc' }, tabel));
}

/** O pagină de tipărit: fișa unui copil (toate momentele sau doar unul). */
function paginaFisa(r, c, doar) {
  const M = doar ? [doar] : Object.keys(r.momente);
  const text = (k) => M.map((m) => c.fise[m]?.[k] ? h('p', {}, h('b', {}, `${r.momente[m]}: `), c.fise[m][k]) : null).filter(Boolean);
  return h('section', { class: 'o-pagina' },
    h('p', { class: 'o-propusa' }, r.eticheta, ' Nu este formularul oficial.'),
    h('h2', {}, 'Fișa de apreciere a progresului individual'),
    h('p', {}, h('b', {}, numeCopil(c)), c.varsta ? ` · ${c.varsta} ani` : '', ` · ${r.grupa.nume} · anul școlar ${r.an.replace('-', '–')}`),
    h('table', { class: 'o-tabel' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Indicatorul'), ...M.map((m) => h('th', {}, r.momente[m].split(' ')[1].replace(/[()]/g, ''))))),
      h('tbody', {}, ...Object.keys(r.domenii).flatMap((k) => [
        h('tr', { class: 'o-tabel-dom' }, h('td', { colspan: String(M.length + 1) }, `${k} · ${r.domenii[k]}`)),
        ...r.indicatori.filter((i) => i.domeniu === k).map((i) => h('tr', {}, h('td', {}, i.text), ...M.map((m) => h('td', { class: 'o-niv-cel' }, c.fise[m]?.niveluri?.[i.id] || '')))),
      ]))),
    h('p', { class: 'g-mic' }, 'A = atins · D = în dezvoltare · Ns = necesită sprijin. Aprecierea nu este o ierarhizare a copiilor.'),
    ...text('alt_text').length ? [h('h3', {}, 'Alt comportament particular copilului'), ...text('alt_text')] : [],
    ...text('concluzii').length ? [h('h3', {}, 'Concluzii și recomandări'), ...text('concluzii')] : [],
    M.some((m) => c.fise[m]?.discutat_la) ? h('p', {}, '🗣️ Discutat cu familia: ', M.filter((m) => c.fise[m]?.discutat_la).map((m) => `${r.momente[m].split(' ')[1].replace(/[()]/g, '')} ${scurt(c.fise[m].discutat_la)}`).join(', ')) : null,
    h('div', { class: 'o-semnaturi' }, h('span', {}, 'Educatoare: ____________'), h('span', {}, 'Director: ____________'), h('span', {}, 'Am luat cunoștință, părinte: ____________')));
}

// ================================================================ 📝 Raportul descriptiv (ciorna)
const AVERTISMENT = 'Ciornă, nu este documentul oficial. Raportul descriptiv de evaluare se completează în mai–iunie pe formularul CNPEE, împreună cu profesorul consilier școlar, și se semnează pe hârtie.';
export async function filaRaport(loc, g, _d, u, copilId = null) {
  ia(u);
  stil();
  if (copilId) return raportCopil(loc, g, _d, u, copilId);
  const r = await api.get(url(g, '/raport'));
  const deschide = (id) => filaRaport(loc, g, _d, u, id).catch((e) => pune(loc, eroare(e.message)));
  pune(loc,
    h('p', { class: 'o-ciorna-avert', role: 'note' }, '⚠️ ', AVERTISMENT),
    card(`📝 Ciorna Raportului descriptiv · ${r.an.replace('-', '–')}`,
      h('p', {}, 'Pentru fiecare copil, aplicația pune cap la cap, fără AI, propoziții fixe din nivelurile salvate în ', h('b', {}, '📋 Fișa de apreciere'), ' (cea finală; până o completați, cea mai nouă) și din observațiile pe care le alegeți. Textul îl schimbați cum doriți și îl salvați.'),
      r.copii.length ? h('ul', { class: 'o-fise' }, ...r.copii.map((c) => h('li', { class: 'o-fisa-rand' },
        h('b', {}, numeCopil(c)),
        h('span', { class: `g-eticheta ${c.salvata_la ? 'verde' : ''}` }, c.salvata_la ? `Ciornă salvată ${scurt(c.salvata_la.slice(0, 10))}` : 'Fără ciornă'),
        h('span', { class: 'g-mic' }, c.sursa_text ? `din ${c.sursa_text.toLowerCase()}` : 'fișa nu are încă niveluri'),
        btn('📝 Deschide ciorna', () => deschide(c.id), 'alb mic'))))
        : h('p', { class: 'g-muted' }, 'Grupa nu are încă copii.')));
}

async function raportCopil(loc, g, _d, u, cid) {
  const r = await api.get(url(g, `/copii/${cid}/raport`));
  const msg = h('div', { 'aria-live': 'polite' });
  const ro = !r.poate_scrie;
  let ciorna = r.salvata || r.propunere;
  const alese = new Set(r.salvata ? r.salvata.observatii : []);
  const zone = new Map();
  const sectiuniEl = h('div', { class: 'o-sectiuni' });
  const deSalvat = h('span', { class: 'g-mic', 'aria-live': 'polite' }, r.salvata ? `Salvată ${scurt(r.salvata.actualizat_la.slice(0, 10))}.` : 'Propunere nesalvată.');
  const arata = () => {
    zone.clear();
    pune(sectiuniEl, ...ciorna.sectiuni.map((s) => {
      const t = h('textarea', { rows: 5, maxlength: 3000, disabled: ro, 'aria-label': s.titlu, oninput: () => { deSalvat.textContent = 'Aveți schimbări nesalvate.'; } }, s.text);
      zone.set(s.cheie, t);
      return h('label', { class: 'o-text o-sectiune' }, h('span', {}, s.titlu), t);
    }));
  };
  const obsLista = r.observatii.length ? h('ul', { class: 'o-alege-obs' }, ...r.observatii.map((o) => h('li', {}, h('label', { class: 'o-bifa' },
    h('input', { type: 'checkbox', checked: alese.has(o.id), disabled: ro, onchange: (e) => { if (e.target.checked) alese.add(o.id); else alese.delete(o.id); } }),
    h('span', {}, h('b', {}, `${scurt(o.zi)} `), ...o.domenii.map((k) => h('span', { class: 'o-dom', title: r.domenii[k] }, k)), ' ', o.text)))))
    : h('p', { class: 'g-mic' }, 'Copilul nu are încă observații în anul școlar.');
  const refa = btn('↻ Fă ciorna din fișă și din observațiile alese', async () => {
    if (r.salvata && !confirm('Textul de acum (și schimbările dumneavoastră) se înlocuiește cu o ciornă nouă. Continuați?')) return;
    try {
      ciorna = await api.post(url(g, `/copii/${cid}/raport/propunere`), { observatii: [...alese], an: r.an });
      arata();
      deSalvat.textContent = 'Propunere nouă, nesalvată.';
    } catch (e) { mesaj(msg, e.message, false); }
  }, 'alb');
  const salveaza = btn('💾 Salvează ciorna', async () => {
    salveaza.disabled = true;
    try {
      const x = await api.put(url(g, `/copii/${cid}/raport`), { an: r.an, sectiuni: ciorna.sectiuni.map((s) => ({ cheie: s.cheie, text: zone.get(s.cheie)?.value ?? s.text })), observatii: [...alese] });
      r.salvata = x.salvata;
      ciorna = x.salvata;
      deSalvat.textContent = `Salvată ${scurt(x.salvata.actualizat_la.slice(0, 10))}.`;
      mesaj(msg, '✓ Ciorna e salvată.');
    } catch (e) { mesaj(msg, e.message, false); }
    salveaza.disabled = false;
  });
  const sterge = btn('🗑️ Șterge ciorna', async () => {
    if (!confirm('Ștergeți ciorna salvată a copilului?')) return;
    try { await api.del(url(g, `/copii/${cid}/raport?an=${r.an}`)); raportCopil(loc, g, _d, u, cid); } catch (e) { mesaj(msg, e.message, false); }
  }, 'alb');
  const tipareste = () => tipar(`📝 Ciorna: ${numeCopil(r.copil)}`, h('section', { class: 'o-pagina' },
    h('p', { class: 'o-ciorna-avert' }, AVERTISMENT),
    h('h2', {}, 'Ciorna Raportului descriptiv'),
    h('p', {}, h('b', {}, numeCopil(r.copil)), ` · ${r.grupa.nume} · anul școlar ${r.an.replace('-', '–')}`, r.educatoare.length ? ` · educatoare: ${r.educatoare.join(', ')}` : ''),
    ...ciorna.sectiuni.flatMap((s) => [h('h3', {}, s.titlu), h('p', { class: 'o-pre' }, zone.get(s.cheie)?.value ?? s.text)]),
    h('p', { class: 'o-ciorna-avert' }, 'Ciornă de lucru. Nu este documentul oficial.')));
  arata();
  pune(loc,
    h('div', { class: 'g-rand nu-tipari' }, btn('← Toți copiii', () => filaRaport(loc, g, _d, u).catch((e) => pune(loc, eroare(e.message))), 'alb mic'), btn('🖨️ Tipărește ciorna', tipareste, 'alb mic')),
    h('p', { class: 'o-ciorna-avert', role: 'note' }, '⚠️ ', AVERTISMENT),
    card(`📝 ${numeCopil(r.copil)}`,
      h('p', { class: 'g-mic' }, ciorna.sursa_text ? `Din ${ciorna.sursa_text.toLowerCase()}${ciorna.sursa !== 'finala' ? ' (fișa finală nu are încă niveluri)' : ''} și din observațiile alese.` : 'Fișa de apreciere nu are încă niveluri: ciorna are doar observațiile alese. Completați întâi fișa.'),
      ro ? nota('Citiți ciorna: o scrie educatoarea grupei.') : null),
    card('📓 Observațiile care intră în ciornă', h('p', { class: 'g-mic' }, 'Bifați observațiile potrivite, apoi apăsați „↻ Fă ciorna…”. Intră la domeniul lor, cu data.'), obsLista, ro ? null : h('div', { class: 'g-rand' }, refa)),
    card('✏️ Textul ciornei', sectiuniEl, msg, ro ? null : h('div', { class: 'g-rand o-salveaza' }, salveaza, r.salvata ? sterge : null, deSalvat)));
}

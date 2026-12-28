// 🗓️ Anul grupei (fila din portalul grădiniței, încărcată la nevoie din portal.js, ca pornirea să rămână mică):
// cele 36 de săptămâni, trase în ordinea dorită, bifa „✓ Am terminat”, tabelele cu temele anuale și domeniile.
// Uneltele portalului (cardul, butoanele, mesajele, navigarea) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';

let stare, B, card, btn, link, mesaj, nota, mergi, pune, arataCopiilor, jocGrupa;

// Propunerea noastră e ordinea programului; educatoarea trage săptămânile (⠿) cu degetul sau mouse-ul, ori le mută cu ↑ ↓.
// Locurile goale sunt săptămâni libere (de exemplu „Școala altfel”, „Săptămâna verde” sau o temă a grădiniței).
// Bifa „✓ Am terminat” trece la săptămâna următoare; părinții grupei o văd pe pagina lor.
export async function filaAn(loc, g, _d, r = null, u = null) {
  if (u) ({ stare, B, card, btn, link, mesaj, nota, mergi, pune, arataCopiilor, jocGrupa } = u);
  if (!r) r = await api.get(`${B}/${stare.org.id}/grupe/${g.id}/plan`);
  const bife = new Set(r.bife);
  const mLoc = h('div', { 'aria-live': 'polite' });
  const poate = r.poate_schimba;
  const curenta = r.sloturi.find((s) => s.slot === r.curenta);
  const salveaza = async (ordine) => {
    try { await filaAn(loc, g, _d, await api.put(`${B}/${stare.org.id}/grupe/${g.id}/plan`, { ordine })); }
    catch (e) { mesaj(mLoc, e.message, false); }
  };
  const ordine = () => r.sloturi.map((s) => s.saptamana?.id || null);
  const muta = (de, la) => {
    if (de === la || la < 0 || la >= r.sloturi.length) return;
    const o = ordine();
    const [x] = o.splice(de, 1);
    o.splice(la, 0, x);
    salveaza(o);
  };
  const puse = new Set(ordine().filter(Boolean));
  const libere = r.saptamani.filter((s) => !puse.has(s.id));
  const facute = r.sloturi.filter((s) => s.facut).length;
  const cuTema = r.sloturi.filter((s) => s.saptamana).length;

  const cardSlot = (s, i) => {
    const w = s.saptamana;
    const nrBife = w ? w.activitati.filter((a) => bife.has(a)).length : 0;
    const el = h('li', { class: `g-an-slot${w ? '' : ' gol'}${s.facut ? ' facut' : ''}${s.slot === r.curenta ? ' curenta' : ''}`, 'data-i': String(i) },
      poate && w ? h('span', { class: 'g-an-trage', title: 'Trageți ca să mutați săptămâna', 'aria-hidden': 'true' }, '⠿') : h('span', { class: 'g-an-trage gol', 'aria-hidden': 'true' }),
      h('span', { class: 'g-an-nr' }, String(s.slot)),
      w ? h('div', { class: 'g-an-corp' },
        h('a', { href: `${B}/saptamani/${w.id}`, onclick: (e) => { e.preventDefault(); mergi(`${B}/saptamani/${w.id}?grupa=${g.id}`); } }, h('b', {}, `${w.emoji} ${w.titlu}`)),
        h('span', { class: `g-an-tema tema-${w.tema}` }, w.tema_text),
        h('span', { class: 'g-mic' }, `${s.facut ? '✓ Făcută' : s.slot === r.curenta ? '▶ În curs' : 'Urmează'} · ${nrBife}/${w.activitati.length} activități bifate`))
        : h('div', { class: 'g-an-corp' }, h('span', { class: 'g-muted' }, 'Săptămână liberă'),
          poate && libere.length ? h('select', { 'aria-label': `Puneți o temă la săptămâna ${s.slot}`, onchange: (e) => { const o = ordine(); o[i] = e.target.value; salveaza(o); } },
            h('option', { value: '' }, '+ Puneți o temă…'), ...libere.map((x) => h('option', { value: x.id }, `${x.emoji} ${x.titlu}`))) : null),
      poate && w ? h('span', { class: 'g-an-butoane' },
        btn(s.facut ? '↺' : '✓', async () => {
          try { await filaAn(loc, g, _d, await api.post(`${B}/${stare.org.id}/grupe/${g.id}/plan/${s.slot}/facut`, { facut: !s.facut })); }
          catch (e) { mesaj(mLoc, e.message, false); }
        }, s.facut ? 'alb mic' : 'mic'),
        btn('↑', () => muta(i, i - 1), 'alb mic'), btn('↓', () => muta(i, i + 1), 'alb mic'),
        btn('✕', () => { const o = ordine(); o[i] = null; salveaza(o); }, 'alb mic')) : null);
    for (const b of el.querySelectorAll('.g-an-butoane button')) {
      const t0 = b.textContent;
      if ((t0 === '↑' && i === 0) || (t0 === '↓' && i === r.sloturi.length - 1)) b.disabled = true; // prima nu urcă, ultima nu coboară
      b.setAttribute('aria-label', { '✓': `Am terminat săptămâna ${s.slot}`, '↺': `Săptămâna ${s.slot} nu e terminată`, '↑': `Mută săptămâna ${s.slot} mai sus`, '↓': `Mută săptămâna ${s.slot} mai jos`, '✕': `Scoate tema de la săptămâna ${s.slot}` }[t0] || t0);
    }
    return el;
  };
  const lista = h('ol', { class: 'g-an-lista' }, ...r.sloturi.map(cardSlot));
  if (poate) tragere(lista, muta);

  // tot anul dintr-o privire: temele anuale × domeniile experiențiale, câte activități are planul în fiecare
  const dom = Object.entries(r.domenii);
  const tabel = h('table', { class: 'g-tabel g-an-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Tema anuală'), h('th', {}, 'Săpt.'), ...dom.map(([k, v]) => h('th', { title: v }, k)))),
    h('tbody', {}, ...Object.entries(r.teme).map(([k, v]) => h('tr', {},
      h('th', {}, h('span', { class: `g-an-tema tema-${k}` }, v)),
      h('td', {}, String(r.acoperire.saptamani_pe_tema[k])),
      ...dom.map(([d]) => { const n = r.acoperire.tabel[k][d]; return h('td', { class: n ? '' : 'g-an-lipsa' }, n ? String(n) : '—'); })))));
  const dz = Object.entries(r.dezvoltari || {});
  const tabelDz = dz.length ? h('table', { class: 'g-tabel g-an-tabel' },
    h('thead', {}, h('tr', {}, h('th', {}, 'Tema anuală'), ...dz.map(([k, v]) => h('th', { title: v }, k)))),
    h('tbody', {}, ...Object.entries(r.teme).map(([k, v]) => h('tr', {},
      h('th', {}, h('span', { class: `g-an-tema tema-${k}` }, v)),
      ...dz.map(([d]) => { const n = r.acoperire.dezvoltare[k][d]; return h('td', { class: n ? '' : 'g-an-lipsa' }, n ? String(n) : '—'); }))))) : null;
  const fara = Object.entries(r.acoperire.saptamani_pe_tema).filter(([, n]) => !n).map(([k]) => `„${r.teme[k]}”`);

  pune(loc,
    card(`🗓️ Anul grupei ${g.nume}: 36 de săptămâni`,
      h('p', {}, `Anul școlar 2026–2027 are 36 de săptămâni de cursuri (Ordinul 3.194/2026), cu „Școala altfel” și „Săptămâna verde”. Ordinea de mai jos e propunerea noastră; ${poate ? 'o puteți schimba trăgând de ⠿ sau cu ↑ ↓' : 'o schimbă educatoarele grupei'}.`),
      h('p', { class: 'g-mic' }, `${facute} din ${cuTema} săptămâni cu temă sunt făcute · ${r.sloturi.length - cuTema} săptămâni libere${r.propusa ? ' · ordinea propusă (încă neschimbată)' : ''}`),
      curenta ? h('div', { class: 'g-an-acum' }, h('b', {}, `▶ Săptămâna aceasta (${curenta.slot}): ${curenta.saptamana.emoji} ${curenta.saptamana.titlu}`),
        h('span', { class: 'g-mic' }, 'Părinții grupei o văd pe pagina lor, cu mesajul săptămânii.'),
        h('div', { class: 'g-rand' }, link('📖 Deschide programul săptămânii', `${B}/saptamani/${curenta.saptamana.id}?grupa=${g.id}`, 'g-btn'),
          btn('🖥️ Arată copiilor azi', () => arataCopiilor(curenta.saptamana.id), 'alb'),
          btn('🎲 Jocul grupei', () => jocGrupa(curenta.saptamana.id, 0, g.nivel), 'alb'))) : null,
      mLoc),
    card(null, lista),
    card('🧭 Tot anul dintr-o privire',
      h('p', { class: 'g-mic' }, 'Câte activități din planul grupei cad pe fiecare temă anuală și pe fiecare domeniu experiențial (DLC limbă și comunicare, DS științe, DOS om și societate, DEC estetic și creativ, DPM psihomotric). Liniuța arată ce lipsește.'),
      h('div', { class: 'g-tabel-loc' }, tabel),
      tabelDz ? h('p', { class: 'g-mic' }, `Și pe cele 5 domenii de dezvoltare din curriculum: ${dz.map(([k, v]) => `${k}. ${v}`).join('; ')}. O activitate susține de obicei 2–3 domenii; etichetele sunt propunerile noastre.`) : null,
      tabelDz ? h('div', { class: 'g-tabel-loc' }, tabelDz) : null,
      fara.length ? nota(`Fără nicio săptămână încă: ${fara.join(', ')}. Pregătim materialul pentru tot anul.`) : null));
}

/** Tragere cu degetul sau cu mouse-ul (⠿): elementul urmează degetul, iar la ridicare se mută acolo. */
function tragere(lista, muta) {
  lista.addEventListener('pointerdown', (e) => {
    const maner = e.target.closest('.g-an-trage:not(.gol)');
    if (!maner) return;
    const el = maner.closest('.g-an-slot');
    const de = Number(el.dataset.i);
    e.preventDefault();
    maner.setPointerCapture(e.pointerId);
    const y0 = e.clientY;
    let tinta = de;
    el.classList.add('trag');
    const peste = (y) => {
      const sub = [...lista.children].filter((x) => x !== el);
      let i = sub.findIndex((x) => { const b = x.getBoundingClientRect(); return y < b.top + b.height / 2; });
      if (i < 0) i = sub.length;
      return i;
    };
    const misca = (ev) => {
      el.style.transform = `translateY(${ev.clientY - y0}px)`;
      tinta = peste(ev.clientY);
      [...lista.children].forEach((x) => x.classList.remove('aici'));
      const ref = [...lista.children].filter((x) => x !== el)[tinta];
      if (ref) ref.classList.add('aici');
      if (ev.clientY < 60) window.scrollBy(0, -12);
      else if (ev.clientY > window.innerHeight - 60) window.scrollBy(0, 12);
    };
    const gata = () => {
      maner.removeEventListener('pointermove', misca);
      maner.removeEventListener('pointerup', gata);
      maner.removeEventListener('pointercancel', gata);
      el.classList.remove('trag');
      el.style.transform = '';
      [...lista.children].forEach((x) => x.classList.remove('aici'));
      muta(de, tinta);
    };
    maner.addEventListener('pointermove', misca);
    maner.addEventListener('pointerup', gata);
    maner.addEventListener('pointercancel', gata);
  });
}

// 🗓️ Anul grupei (fila din portalul grădiniței, încărcată la nevoie din portal.js, ca pornirea să rămână mică):
// cele 36 de săptămâni, trase în ordinea dorită, bifa „✓ Am terminat”, tabelele cu temele anuale și domeniile.
// Uneltele portalului (cardul, butoanele, mesajele, navigarea) vin din portal.js, la fiecare deschidere.
import { h } from '../ui.js';
import { api } from './api.js';
import { cardSarbatori, chipuriSlot, steleHarta, deschidePachet } from '../sezon/an-sarbatori.js'; // 🌟 zilele de sărbătoare (G3)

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
          // ✓ se vede la părinți și mută grupa la săptămâna următoare: întâi o întrebare (Flavian, 01.01.2027)
          if (!s.facut && !confirm(`Bifați „${w.titlu}” (săptămâna ${s.slot}) ca terminată? Părinții grupei văd asta pe pagina lor, iar grupa trece la săptămâna următoare.`)) return;
          try { await filaAn(loc, g, _d, await api.post(`${B}/${stare.org.id}/grupe/${g.id}/plan/${s.slot}/facut`, { facut: !s.facut })); }
          catch (e) { mesaj(mLoc, e.message, false); }
        }, s.facut ? 'alb mic' : 'mic'),
        btn('↑', () => muta(i, i - 1), 'alb mic'), btn('↓', () => muta(i, i + 1), 'alb mic'),
        btn('✕', () => {
          if (!confirm(`Scoateți tema „${w.titlu}” de la săptămâna ${s.slot}? Săptămâna rămâne liberă; tema o puneți la loc oricând din „+ Puneți o temă…”.`)) return;
          const o = ordine(); o[i] = null; salveaza(o);
        }, 'alb mic')) : null);
    for (const b of el.querySelectorAll('.g-an-butoane button')) {
      const t0 = b.textContent;
      if ((t0 === '↑' && i === 0) || (t0 === '↓' && i === r.sloturi.length - 1)) b.disabled = true; // prima nu urcă, ultima nu coboară
      b.setAttribute('aria-label', { '✓': `Am terminat săptămâna ${s.slot}`, '↺': `Săptămâna ${s.slot} nu e terminată`, '↑': `Mută săptămâna ${s.slot} mai sus`, '↓': `Mută săptămâna ${s.slot} mai jos`, '✕': `Scoate tema de la săptămâna ${s.slot}` }[t0] || t0);
    }
    return chipuriSlot(el, s, r, deschide);
  };
  const reface = (nr) => filaAn(loc, g, _d, nr);
  const deschide = (id) => deschidePachet(id, g, r, { B, stare }, reface).catch((e) => mesaj(mLoc, e.message, false));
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
          btn('🎲 Jocul grupei', () => jocGrupa(curenta.saptamana.id, 0, g.nivel), 'alb'),
          btn('🗺️ Harta anului', () => hartaAnului(r, g), 'alb'), btn('🖨️ Harta pe A3', () => hartaA3(r, g), 'alb')))
        : h('div', { class: 'g-rand' }, btn('🗺️ Harta anului', () => hartaAnului(r, g), 'alb'), btn('🖨️ Harta pe A3', () => hartaA3(r, g), 'alb')),
      mLoc),
    card(null, lista),
    cardSarbatori(r, g, { card, btn, mesaj, B, stare }, reface, deschide),
    card('🧭 Tot anul dintr-o privire',
      h('p', { class: 'g-mic' }, 'Câte activități din planul grupei cad pe fiecare temă anuală și pe fiecare domeniu experiențial (DLC limbă și comunicare, DS științe, DOS om și societate, DEC estetic și creativ, DPM psihomotric). Liniuța arată ce lipsește.'),
      h('div', { class: 'g-tabel-loc' }, tabel),
      tabelDz ? h('p', { class: 'g-mic' }, `Și pe cele 5 domenii de dezvoltare din curriculum: ${dz.map(([k, v]) => `${k}. ${v}`).join('; ')}. O activitate susține de obicei 2–3 domenii; etichetele sunt propunerile noastre.`) : null,
      tabelDz ? h('div', { class: 'g-tabel-loc' }, tabelDz) : null,
      fara.length ? nota(`Fără nicio săptămână încă: ${fara.join(', ')}. Pregătim materialul pentru tot anul.`) : null));
}

// ---------------------------------------------------------------- 🗺️ harta anului grupei (pe videoproiector)
// Cele 36 de săptămâni ca un drum cu 36 de opriri: săptămânile bifate „✓ Am terminat” se aprind, mascota grupei stă
// pe săptămâna în curs, iar o săptămână nou aprinsă (sau o temă anuală terminată: „🏅 Am terminat tema!”) e sărbătorită.
// Doar de privit: fără puncte, fără clasamente. Ce a văzut deja ecranul se ține minte pe calculator (localStorage).
const TEME_HARTA = {
  'cine-sunt': ['🧒', 'Cine sunt?'], 'cand-cum-de-ce': ['🌦️', 'Când, cum, de ce?'], 'pe-pamant': ['🌍', 'Pe pământ'],
  'cine-planifica': ['🗂️', 'Cine planifică?'], 'ce-simtim': ['💗', 'Ce simțim?'], 'ce-vreau-sa-fiu': ['🚀', 'Ce vreau să fiu?'],
};
const MASCOTE = ['🐻', '🐰', '🦊', '🐢', '🦉', '🐞', '🐸', '🦁'];

/** Ce e aprins pe hartă și ce e nou de la ultima privire (săptămâni și teme terminate). */
export function stareHarta(r, vazut) {
  const aprinse = r.sloturi.filter((s) => s.saptamana && s.facut).map((s) => s.slot);
  const teme = Object.keys(r.teme).map((k) => {
    const sl = r.sloturi.filter((s) => s.saptamana?.tema === k);
    return { id: k, nume: r.teme[k], total: sl.length, facute: sl.filter((s) => s.facut).length, gata: sl.length > 0 && sl.every((s) => s.facut) };
  });
  const ultima = [...r.sloturi].filter((s) => s.saptamana && s.facut).sort((a, b) => String(a.facut_la || '').localeCompare(String(b.facut_la || '')) || a.slot - b.slot).at(-1);
  const noi = vazut ? aprinse.filter((x) => !vazut.aprinse?.includes(x)) : ultima ? [ultima.slot] : [];
  const temeNoi = teme.filter((t) => t.gata && (vazut ? !vazut.teme?.includes(t.id) : r.sloturi.some((s) => noi.includes(s.slot) && s.saptamana.tema === t.id)));
  return { aprinse, teme, noi, temeNoi };
}

/** 🖨️ Harta anului ca afiș de tipărit pe A3 (pe lat), pentru peretele grupei (harta-a3.mjs, încărcat la nevoie). */
export async function hartaA3(r, g = r.grupa) {
  const { tiparesteHartaA3 } = await import('./harta-a3.mjs');
  let mascota = null;
  try { mascota = localStorage.getItem(`je:harta-mascota-${g.id}`); } catch { /* fără localStorage: mascota de pe hartă */ }
  return tiparesteHartaA3(r, g, { h, gradinita: stare?.org?.name || '', mascota: mascota || MASCOTE[0] });
}

/** 🗺️ Deschide harta anului peste pagină. `r` e planul grupei (GET …/plan), `g` grupa. */
export function hartaAnului(r, g = r.grupa) {
  const cheie = `je:harta-${g.id}`;
  let vazut = null;
  try { vazut = JSON.parse(localStorage.getItem(cheie) || 'null'); } catch { vazut = null; }
  const { aprinse, teme, noi, temeNoi } = stareHarta(r, vazut);
  localStorage.setItem(cheie, JSON.stringify({ aprinse, teme: teme.filter((t) => t.gata).map((t) => t.id) }));
  let mascota = localStorage.getItem(`je:harta-mascota-${g.id}`) || MASCOTE[0];
  const cuTema = r.sloturi.filter((s) => s.saptamana).length;

  const harta = h('div', { class: 'ha-harta' });
  const drum = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  drum.setAttribute('class', 'ha-drum');
  drum.setAttribute('aria-hidden', 'true');
  const opriri = r.sloturi.map((s) => {
    const w = s.saptamana;
    const t = w ? TEME_HARTA[w.tema] : null;
    const stare = !w ? 'liberă' : s.facut ? 'am făcut-o' : s.slot === r.curenta ? 'acum' : 'urmează';
    return h('li', { class: `ha-oprire${w ? ` tema-h-${w.tema}` : ' gol'}${s.facut ? ' aprins' : ''}${s.slot === r.curenta ? ' curenta' : ''}${noi.includes(s.slot) ? ' nou' : ''}`, 'aria-label': `Săptămâna ${s.slot}: ${w ? `${w.titlu}, ${stare}` : 'liberă'}`, title: w ? `${w.titlu}${t ? ` · ${t[1]}` : ''}` : 'Săptămână liberă' },
      h('span', { class: 'ha-cerc', 'aria-hidden': 'true' }, w ? w.emoji : '🌿', h('span', { class: 'ha-nr' }, String(s.slot))),
      h('span', { class: 'ha-nume', 'aria-hidden': 'true' }, w ? w.titlu : 'liberă'));
  });
  steleHarta(opriri, r); // 🌟 zilele de sărbătoare: o steluță la oprirea după care vin
  const lista = h('ol', { class: 'ha-opriri' }, ...opriri);
  const mascotaEl = h('div', { class: 'ha-mascota', 'aria-hidden': 'true' }, mascota);
  harta.append(drum, lista, mascotaEl);
  const anunt = h('p', { class: 'ha-anunt', role: 'status' });
  const insigne = h('div', { class: 'ha-insigne' }, ...teme.map((t) => h('span', { class: `ha-insigna tema-h-${t.id}${t.gata ? ' gata' : ''}${temeNoi.includes(t) ? ' nou' : ''}`, title: t.nume },
    t.gata ? '🏅 ' : `${TEME_HARTA[t.id]?.[0] || '⭐'} `, TEME_HARTA[t.id]?.[1] || t.nume, h('small', {}, t.gata ? ' Am terminat tema!' : ` ${t.facute}/${t.total}`))));
  const btnMascota = h('button', { class: 'ac-mic', type: 'button', 'aria-label': 'Schimbă mascota grupei', onclick: () => {
    mascota = MASCOTE[(MASCOTE.indexOf(mascota) + 1) % MASCOTE.length];
    localStorage.setItem(`je:harta-mascota-${g.id}`, mascota);
    mascotaEl.textContent = mascota;
    btnMascota.textContent = `Mascota: ${mascota}`;
  } }, `Mascota: ${mascota}`);
  const ecran = h('div', { class: 'ac-ecran ha-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Harta anului: ${g.nume}` },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `🗺️ Harta anului · ${g.nume}`),
      h('span', { class: 'jg-echipa' }, `✨ ${aprinse.length} din ${cuTema} săptămâni`),
      h('span', { class: 'ac-spatiu' }), btnMascota,
      h('button', { class: 'ac-mic', type: 'button', onclick: () => hartaA3(r, g) }, '🖨️ Pe A3'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const x = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); x?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => inchide() }, '✕ Închide')),
    h('div', { class: 'ac-scena ha-scena' }, harta, anunt),
    h('div', { class: 'ac-jos' }, insigne));

  // drumul șerpuit: rândurile merg pe rând spre dreapta și spre stânga; liniile dintre opriri se desenează după așezare
  const coloane = () => (harta.clientWidth >= 1000 ? 9 : harta.clientWidth >= 620 ? 6 : 4);
  const centru = (el) => {
    const b = el.querySelector('.ha-cerc').getBoundingClientRect();
    const a = harta.getBoundingClientRect();
    return [b.left - a.left + b.width / 2 + harta.scrollLeft, b.top - a.top + b.height / 2 + harta.scrollTop, b.height];
  };
  // mascota stă pe drum, lângă oprire, de partea de unde a venit (rândurile șerpuiesc)
  const pozaMascota = (k, cuMers = false) => {
    const el = opriri[k];
    if (!el) { mascotaEl.hidden = true; return; }
    const [x, y, d] = centru(el);
    const dinDreapta = k > 0 && centru(opriri[k - 1])[0] > x + 4;
    const lat = mascotaEl.offsetWidth || 48;
    mascotaEl.classList.toggle('merge', cuMers);
    Object.assign(mascotaEl.style, { left: `${x + (dinDreapta ? 1 : -1) * (d / 2 + lat / 2 - 6)}px`, top: `${y + d / 2}px` });
  };
  const aseaza = () => {
    const c = coloane();
    lista.style.gridTemplateColumns = `repeat(${c}, minmax(0, 1fr))`;
    opriri.forEach((el, i) => {
      const rand = Math.floor(i / c);
      el.style.gridRow = String(rand + 1);
      el.style.gridColumn = String(rand % 2 ? c - (i % c) : (i % c) + 1);
    });
    const p = opriri.map(centru);
    drum.setAttribute('width', String(harta.scrollWidth));
    drum.setAttribute('height', String(harta.scrollHeight));
    const linie = (a, b, cls) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${cls}"/>`;
    drum.innerHTML = p.slice(1).map((b, i) => linie(p[i], b, r.sloturi[i].facut && r.sloturi[i + 1].facut ? 'aprins' : 'stins')).join('');
    pozaMascota((r.curenta || 1) - 1);
  };
  const laSchimbare = () => aseaza();
  const taste = (e) => { if (e.key === 'Escape' && !document.fullscreenElement) inchide(); };
  let ceas = null;
  function inchide() {
    clearTimeout(ceas);
    window.removeEventListener('resize', laSchimbare);
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
  }
  document.addEventListener('keydown', taste);
  window.addEventListener('resize', laSchimbare);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  aseaza();

  // 🎉 sărbătoarea: mascota pornește de la oprirea de dinainte, săptămâna nouă se aprinde cu steluțe
  if (noi.length) {
    const prima = Math.min(...noi);
    pozaMascota(Math.max(0, prima - 2));
    const s = r.sloturi.find((x) => x.slot === Math.max(...noi));
    anunt.textContent = temeNoi.length
      ? `🏅 Am terminat tema „${temeNoi.map((t) => TEME_HARTA[t.id]?.[1] || t.nume).join('”, „')}”! Bravo, grupa!`
      : `🎉 Am aprins ${noi.length === 1 ? 'o săptămână nouă' : `${noi.length} săptămâni noi`}: ${s.saptamana.emoji} ${s.saptamana.titlu}!`;
    anunt.classList.add('arata');
    for (const k of noi) {
      const el = opriri[k - 1];
      for (let j = 0; j < 8; j += 1) {
        el.append(h('span', { class: 'ha-scanteie', 'aria-hidden': 'true', style: { '--u': `${j * 45}deg` } }, ['✨', '⭐', '🎉', '💫'][j % 4]));
      }
    }
    ceas = setTimeout(() => pozaMascota((r.curenta || 1) - 1, true), 700);
  }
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

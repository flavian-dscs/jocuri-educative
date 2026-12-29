// 🌟 Zilele de sărbătoare în „🗓️ Anul grupei” (G3): Mărțișorul, 1 Decembrie, 24 Ianuarie, 8 Martie, Ziua Pământului,
// 1 Iunie și Ziua Recoltei. Fiecare stă „după săptămâna N” din plan: 2–3 zile de pauză tematică, fără să se sară
// peste vreo săptămână (cele 36 rămân pe locul lor). Educatoarea o mută, o scoate sau o bifează „✓ Am făcut”.
// Pe Harta anului apare ca o steluță mică între opriri (doar de privit: fără puncte).
// Modul se încarcă odată cu fila „Anul grupei” (an-grupa.js), nu la pornirea portalului; conținutul (gradinita.js)
// abia la deschiderea unui pachet.
import { h } from '../ui.js';
import { api } from '../centru/api.js';
import './pachete.js';

const S = globalThis.SKOOL_SEZON;
const azi = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
const continut = () => import('./gradinita.mjs');

function stil() {
  if (document.getElementById('stil-an-sarbatori')) return;
  document.head.append(h('style', { id: 'stil-an-sarbatori' }, `
    .sz-lista { list-style: none; margin: .5rem 0 0; padding: 0; display: grid; gap: .5rem; }
    .sz-rand { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .75rem; padding: .55rem .75rem; border-radius: 12px; background: #fff; border: 1px solid #e5e7eb; border-left: 6px solid var(--sz, #e11d48); }
    .sz-rand.acum { background: #fff7ed; box-shadow: 0 0 0 2px #fdba74; }
    .sz-rand.scos { opacity: .6; }
    .sz-rand .sz-nume { flex: 1 1 14rem; min-width: 0; }
    .sz-rand .sz-nume small { display: block; color: #6b7280; }
    .sz-rand select { flex: 1 1 16rem; min-width: 0; max-width: 100%; text-overflow: ellipsis; }
    .sz-lista, .sz-rand { min-width: 0; max-width: 100%; box-sizing: border-box; }
    .sz-chip { display: inline-flex; align-items: center; gap: .3rem; margin-top: .25rem; padding: .15rem .6rem; border-radius: 999px; border: 1px dashed var(--sz, #e11d48); background: #fff; font: inherit; font-size: .85rem; cursor: pointer; }
    .sz-chip.facut { border-style: solid; background: #ecfdf5; }
    .ha-oprire .ha-sarbatoare { position: absolute; z-index: 2; top: -6px; right: 6%; font-size: clamp(.9rem, 2.4vh, 1.5rem); line-height: 1; filter: grayscale(.4); opacity: .8; }
    .ha-oprire .ha-sarbatoare.facut { filter: drop-shadow(0 0 6px #fde047); opacity: 1; }
    .sz-pagina .ac-cadru { max-width: 1000px; justify-items: stretch; text-align: left; overflow: auto; }
    .sz-pagina .sz-zile { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; }
    .sz-pagina .sz-zi, .sz-pagina .sz-bloc { background: #fff; border-radius: 16px; padding: 1rem 1.2rem; box-shadow: 0 1px 6px rgba(0,0,0,.08); }
    .sz-pagina .sz-zi h3, .sz-pagina .sz-bloc h3 { margin: 0 0 .4rem; }
    .sz-pagina .sz-poveste p { font-size: 1.15rem; line-height: 1.55; }
    .sz-pagina .sz-butoane { display: flex; flex-wrap: wrap; gap: .6rem; }
  `));
}

/** Pachetele care stau după săptămâna `slot` (și nu sunt scoase). */
const dupaSlot = (r, slot) => (r.sarbatori || []).filter((x) => x.dupa === slot);

/** Chipurile din lista săptămânilor: „🌸 Mărțișorul (după săptămâna aceasta)”. Se pun în corpul rândului. */
export function chipuriSlot(el, s, r, deschide) {
  const corp = el.querySelector('.g-an-corp');
  const p = dupaSlot(r, s.slot);
  if (!corp || !p.length) return el;
  stil();
  for (const x of p) {
    corp.append(h('button', { type: 'button', class: `sz-chip${x.facut ? ' facut' : ''}`, style: `--sz:${S.pachet(x.id)?.culoare || '#e11d48'}`, title: `Zi de sărbătoare după săptămâna ${s.slot}: ${x.perioada}`, onclick: () => deschide(x.id) },
      `🌟 Apoi: ${x.icon} ${x.nume}`, x.facut ? ' ✓' : ''));
  }
  return el;
}

/** Steluța de pe Harta anului, la oprirea după care vine ziua de sărbătoare (aprinsă când e făcută). */
export function steleHarta(opriri, r) {
  stil();
  for (const x of r.sarbatori || []) {
    const el = x.dupa > 0 && opriri[x.dupa - 1];
    if (!el) continue;
    el.append(h('span', { class: `ha-sarbatoare${x.facut ? ' facut' : ''}`, title: `${x.nume}${x.facut ? ': am sărbătorit!' : ''}`, 'aria-label': `După săptămâna ${x.dupa}: ${x.nume}${x.facut ? ', sărbătorit' : ''}` }, x.facut ? '🌟' : '⭐'));
  }
}

/**
 * Cardul „🌟 Zile de sărbătoare” din fila Anul grupei. `u`: uneltele portalului (card, btn, mesaj);
 * `reface(plan)`: redesenează fila cu planul nou; `deschide(id)`: pagina pachetului.
 */
export function cardSarbatori(r, g, u, reface, deschide) {
  stil();
  const { card, btn, mesaj } = u;
  const poate = r.poate_schimba;
  const mLoc = h('div', { 'aria-live': 'polite' });
  const acum = S.active(azi()).map((p) => p.id);
  const trimite = async (id, date) => {
    try { reface(await api.post(`${u.B}/${u.stare.org.id}/grupe/${g.id}/plan/sarbatori/${id}`, date)); }
    catch (e) { mesaj(mLoc, e.message, false); }
  };
  const titluSapt = (n) => r.sloturi.find((s) => s.slot === n)?.saptamana?.titlu;
  const rand = (x) => h('li', { class: `sz-rand${acum.includes(x.id) ? ' acum' : ''}${x.dupa ? '' : ' scos'}`, style: `--sz:${S.pachet(x.id)?.culoare || '#e11d48'}` },
    h('span', { class: 'sz-nume' }, h('b', {}, `${x.icon} ${x.nume}`), h('small', {}, `${x.ziua === x.perioada ? x.perioada : `${x.ziua} (pachetul: ${x.perioada})`} · ${x.zile} zile${acum.includes(x.id) ? ' · ▶ acum e perioada lui' : ''}`)),
    poate ? h('select', { 'aria-label': `Când facem ${x.nume}`, onchange: (e) => trimite(x.id, { dupa: Number(e.target.value) }) },
      ...r.sloturi.map((s) => h('option', { value: String(s.slot), selected: s.slot === x.dupa }, `După săptămâna ${s.slot}${s.saptamana ? `: ${s.saptamana.titlu}` : ''}${s.slot === x.propus ? ' (propunerea noastră)' : ''}`)),
      h('option', { value: '0', selected: !x.dupa }, '— Nu o facem anul acesta'))
      : h('span', { class: 'g-mic' }, x.dupa ? `După săptămâna ${x.dupa}${titluSapt(x.dupa) ? `: ${titluSapt(x.dupa)}` : ''}` : 'Nu e în planul grupei'),
    btn('📖 Deschide', () => deschide(x.id), 'alb mic'),
    poate && x.dupa ? btn(x.facut ? '↺' : '✓', () => trimite(x.id, { facut: !x.facut }), x.facut ? 'alb mic' : 'mic') : x.facut ? h('span', { class: 'g-mic' }, '✓ Făcută') : null);
  const lista = h('ul', { class: 'sz-lista' }, ...(r.sarbatori || []).map(rand));
  for (const b of lista.querySelectorAll('button')) if (['✓', '↺'].includes(b.textContent)) b.setAttribute('aria-label', b.textContent === '✓' ? 'Am făcut ziua de sărbătoare' : 'Nu am făcut-o încă');
  return card('🌟 Zile de sărbătoare',
    h('p', {}, 'Pachete scurte, de 2–3 zile, pentru sărbătorile anului. Stau între săptămâni: după săptămâna aleasă, fără să se sară peste vreo temă. În fiecare: ideea zilei, Jocul grupei (8 întrebări, sortare, model), o activitate de arte; la Mărțișor și o poveste cu cartonașe de pus în ordine.'),
    lista, mLoc);
}

/** Pagina pachetului (peste portal, bună și pe videoproiector): zilele, povestea, artele și Jocul grupei. */
export async function deschidePachet(id, g, r, u, reface) {
  stil();
  const { pachetGradinita, jocul } = await continut();
  const x = pachetGradinita(id);
  if (!x) throw new Error('Ziua de sărbătoare nu există.');
  const st = (r.sarbatori || []).find((y) => y.id === id) || {};
  const ecran = h('div', { class: 'ac-ecran sz-pagina', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Zi de sărbătoare: ${x.nume}` });
  const taste = (e) => { if (e.key === 'Escape') inchide(); };
  function inchide() { document.removeEventListener('keydown', taste); ecran.remove(); document.body.classList.remove('ac-deschis'); }
  const joaca = async () => {
    try { (await import('../centru/joc-grupa.js')).jocGrupa({ continut: jocul(id), nivel: g.nivel }); }
    catch (e) { alert(e.message); }
  };
  const p = x.poveste;
  ecran.append(
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, `🌟 Zi de sărbătoare · ${x.icon} ${x.nume}`),
      h('span', { class: 'jg-echipa' }, st.dupa ? `după săptămâna ${st.dupa}` : x.perioada),
      h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: inchide }, '✕ Închide')),
    h('div', { class: 'ac-scena' }, h('div', { class: 'ac-cadru' },
      h('p', { class: 'ac-mic-text' }, x.despre),
      h('div', { class: 'sz-butoane' },
        h('button', { class: 'jg-start', type: 'button', onclick: joaca }, '🎲 Jocul grupei'),
        r.poate_schimba && st.dupa ? h('button', { class: 'ac-mic', type: 'button', onclick: async () => {
          try { const nou = await api.post(`${u.B}/${u.stare.org.id}/grupe/${g.id}/plan/sarbatori/${id}`, { facut: !st.facut }); inchide(); reface(nou); }
          catch (e) { alert(e.message); }
        } }, st.facut ? '↺ Nu am făcut-o încă' : '✓ Am făcut ziua de sărbătoare') : null),
      h('div', { class: 'sz-zile' }, ...x.zile.map((z, k) => h('div', { class: 'sz-zi' },
        h('h3', {}, `${z.emoji} Ziua ${k + 1}: ${z.titlu}`),
        h('p', {}, h('b', {}, 'Ideea zilei: '), z.idee),
        h('p', { class: 'g-mic' }, z.ce_facem)))),
      p ? h('div', { class: 'sz-bloc sz-poveste' }, h('h3', {}, `📖 Povestea: ${p.titlu}`), ...p.text.map((t) => h('p', {}, t)),
        h('p', { class: 'g-mic' }, h('b', {}, 'Întrebări după poveste: '), p.intrebari.join(' · ')),
        h('p', { class: 'g-mic' }, '🧩 Cartonașele poveștii, de pus în ordine, sunt în 🎲 Jocul grupei.')) : null,
      h('div', { class: 'sz-bloc' }, h('h3', {}, `🎨 Arte: ${x.arte.titlu}`),
        h('p', { class: 'g-mic' }, h('b', {}, 'Materiale: '), x.arte.materiale),
        h('ol', {}, ...x.arte.pasi.map((t) => h('li', {}, t)))))));
  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  return ecran;
}

// 🎈 Joacă liberă (aplicația de acasă): tabla copilului, ceasul jocului deschis de pe ea, ecranul „Gata joaca pe azi!”
// și cardul din setările copilului (zona părintelui). Se încarcă doar când e nevoie (din familie.js, cu import()).
// Regulile și minutele sunt pe server (server/joaca-libera.js); aici doar arătăm și trimitem „pulsul” la 20 de secunde.
// Fără serii, fără cutii cu noroc, fără nimic de cumpărat: joaca liberă e răsplata de după lecții.

let stilPus = false;
function stil() {
  if (stilPus) return;
  stilPus = true;
  document.head.append(Object.assign(document.createElement('style'), {
    textContent: `
.jl-lacat { text-align: center; }
.jl-lacat .jl-ic { font-size: 3.2rem; line-height: 1; margin: 4px 0 8px; }
.jl-pasi { display: flex; justify-content: center; gap: 10px; margin: 10px 0 6px; flex-wrap: wrap; }
.jl-pas { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; font-size: 1.4rem; background: #eef2ff; border: 3px dashed #c7d2fe; }
.jl-pas.facut { background: #fef3c7; border: 3px solid #f59e0b; }
.jl-bara { height: 16px; border-radius: 999px; background: #e5e7eb; overflow: hidden; margin: 10px 0; }
.jl-bara > span { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #f59e0b, #ef4444); transition: width .4s; }
.jl-asteapta .f-joc { filter: grayscale(.85); opacity: .55; cursor: default; }
.jl-tabla .f-joc.piese { background: linear-gradient(135deg, #64748b, #f59e0b); }
.f-jl-pill.putin { background: #fee2e2; }
.jl-parinte-jocuri { display: grid; gap: 6px; margin: 6px 0; }
.jl-parinte-jocuri label { display: flex; gap: 8px; align-items: center; }
`,
  }));
}
const minuteText = (n) => `${n}${n >= 20 ? ' de' : ''} ${n === 1 ? 'minut' : 'minute'}`;
/** „Mai ai o lecție și se deschide joaca liberă! 🔓” (pe tablă, cu voce). */
function textInchis(st) {
  const p = st.progres || {};
  const rest = Math.max(0, (p.trebuie || 0) - (p.facut || 0));
  if (st.motiv === 'devreme') return `Joaca liberă se deschide azi de la ora ${String(st.de).replace(/^0/, '')}. 🔓`;
  if (p.fel === 'minute') return `Mai învață ${rest === 1 ? 'un minut' : minuteText(rest)} și se deschide joaca liberă! 🔓`;
  return `Mai ai ${rest === 1 ? 'o lecție' : `${rest} lecții`} și se deschide joaca liberă! 🔓`;
}
const faraEmoji = (t) => t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim();
const azi = () => new Date().toLocaleDateString('en-CA');

/** Tabla „🎈 Joacă liberă”: închisă (cu cât mai e), deschisă (cu minutele și jocurile alese de părinte) sau gata pe azi. */
export async function tablaJoacaLibera(c, U) {
  stil();
  const { h } = U;
  U.pagina(U.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă joaca liberă… 🎈')));
  let st;
  try {
    st = await U.api(`/copii/${c.id}/joaca-libera`);
  } catch (e) {
    return U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Acasă'))));
  }
  U.stare(c, st);
  if (!st.activ) return U.acasa(c);
  if (st.motiv === 'noapte' || st.motiv === 'timp_zi') return U.gataPeAzi(c);
  if (st.motiv === 'gata' || st.motiv === 'tarziu') return gataJoaca(c, U);
  const bara = h('div', { class: 'f-bara' },
    h('button', { class: 'btn-mic', title: 'Acasă', onclick: () => U.acasa(c) }, '←'),
    h('div', { class: 'nume' }, '🎈 Joacă liberă', h('small', {}, st.deschis ? 'Te-ai descurcat la lecții: acum te joci!' : 'Întâi învățăm, apoi ne jucăm')),
    st.deschis ? h('div', { class: 'dreapta' }, h('span', { class: 'lume-btn timp f-jl-pill' }, `🎈 ${U.min(st.ramas_sec)} min`)) : null);
  const tabla = (activ) => h('div', { class: `f-jocuri jl-tabla ${activ ? '' : 'jl-asteapta'}` },
    st.jocuri.map((j) => h('button', { class: `f-joc ${j.id}`, disabled: !activ, onclick: activ ? (e) => alege(j, e.currentTarget) : null }, h('span', { class: 'ic' }, j.icon), h('b', {}, j.titlu), h('small', {}, j.sub))));
  const mesaj = h('div', {});
  async function alege(j, btn) {
    btn.disabled = true;
    let r;
    try {
      r = await U.api(`/copii/${c.id}/joaca-libera/start`, { joc: j.id });
    } catch (e) {
      btn.disabled = false;
      if (e.status === 429) return gataJoaca(c, U);
      return mesaj.replaceChildren(U.eroare(e.message));
    }
    U.deschide(c, j.id, r, ceas(c, j.id, r, U));
  }
  if (!st.jocuri.length) {
    return U.pagina(bara, U.card(h('div', { class: 'jl-lacat' }, h('div', { class: 'jl-ic' }, '🎈'),
      h('h2', {}, 'Încă nu sunt jocuri alese pentru joaca liberă.'),
      h('p', { class: 'f-sub' }, 'Roagă-i pe mama sau pe tata să aleagă jocurile, în zona părintelui.'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => U.acasa(c) }, '🗺️ Vezi drumul')))));
  }
  if (!st.deschis) {
    const p = st.progres || {};
    const t = textInchis(st);
    const pasi = p.fel === 'lectii'
      ? h('div', { class: 'jl-pasi', 'aria-label': `${p.facut} din ${p.trebuie} lecții` }, Array.from({ length: p.trebuie }, (_, i) => h('span', { class: `jl-pas ${i < p.facut ? 'facut' : ''}` }, i < p.facut ? '⭐' : '')))
      : p.fel === 'minute' ? h('div', { class: 'jl-bara', 'aria-label': `${p.facut} din ${p.trebuie} minute` }, h('span', { style: { width: `${Math.min(100, (100 * p.facut) / (p.trebuie || 1))}%` } })) : null;
    U.pagina(bara,
      U.card(h('div', { class: 'jl-lacat' },
        h('div', { class: 'jl-ic' }, '🔒'),
        h('h2', {}, t),
        pasi,
        h('p', { class: 'f-sub' }, `Apoi te joci liber ${minuteText(st.minute)}, cu jocurile de mai jos.`),
        h('p', { class: 'f-mic' }, 'Joaca liberă e răsplata ta după lecții: întâi învățăm, apoi ne jucăm! 💪'),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => U.acasa(c) }, p.fel === 'minute' ? '📚 Hai să învățăm' : '📚 La lecții')))),
      U.card(h('h2', {}, 'Te așteaptă:'), tabla(false)),
      U.kooli(c, 'acasa'));
    U.spune(c, faraEmoji(t));
    return;
  }
  const total = st.minute * 60;
  U.pagina(bara,
    U.card(
      h('h2', {}, st.folosit_sec ? `Mai ai ${minuteText(U.min(st.ramas_sec))} de joacă liberă azi.` : `Bravo! Ai ${minuteText(st.minute)} de joacă liberă azi.`),
      h('div', { class: 'jl-bara', 'aria-label': 'Cât mai ai de joacă azi' }, h('span', { style: { width: `${Math.max(0, Math.min(100, (100 * st.ramas_sec) / (total || 1)))}%` } })),
      h('p', { class: 'f-mic' }, 'Alege un joc. Ceasul 🎈 de sus îți arată cât mai ai. Când se termină, termini liniștit ce ai început.'),
      mesaj),
    U.card(tabla(true)),
    U.kooli(c, 'acasa'));
  // prima dată azi: Kooli se bucură cu copilul (o singură dată pe zi)
  const cheie = `je:jl-deschis:${c.id}`;
  let prima = false;
  try {
    prima = localStorage.getItem(cheie) !== azi();
    localStorage.setItem(cheie, azi());
  } catch {}
  if (prima && !st.folosit_sec) {
    U.confetti?.();
    U.spune(c, `Bravo, ${c.first_name}! Ai învățat azi, iar acum ai ${minuteText(st.minute)} de joacă liberă. Alege un joc!`);
  }
}

/**
 * Ceasul jocului deschis de pe tablă: la 20 de secunde (cât ecranul e la vedere), serverul numără și spune cât mai e.
 * La final: o bulă blândă, apoi (după un minut, ca să termine ce a început) „Gata joaca pe azi!”.
 */
function ceas(c, joc, st, U) {
  const { h } = U;
  let ramas = st.ramas_sec;
  let oprit = false;
  let ragaz = null;
  const arata = () => {
    for (const p of document.querySelectorAll('.f-jl-pill')) {
      p.textContent = `🎈 ${U.min(ramas)} min`;
      p.classList.toggle('putin', ramas < 120);
    }
    // jocul nu are bară cu ceas: un ceas mic, jos pe ecran (și invers: a apărut ceasul din bară, cel mic pleacă)
    if (document.querySelector('.f-jl-pill:not(.plutitor)')) document.querySelectorAll('.f-jl-plutitor').forEach((x) => x.remove());
    else if (!oprit && U.sesiune()?.copil === c.id && !document.querySelector('.f-jl-plutitor'))
      document.body.append(h('div', { class: 'f-joc-timp f-jl-plutitor' }, h('span', { class: 'lume-btn timp f-jl-pill plutitor' }, `🎈 ${U.min(ramas)} min`)));
  };
  // finalul: direct (jocul nu și-a dat finalul lui, sau tura nu s-a terminat nici după 5 minute)
  const forta = (fel) => {
    if (U.sesiune()?.copil !== c.id) return;
    U.inchide();
    if (fel === 'zi') U.gataPeAzi(c);
    else gataJoaca(c, U);
  };
  const termina = (fel) => {
    oprit = true;
    clearInterval(t);
    const s = U.sesiune();
    if (!s) return;
    s.gata = fel; // gataPeAzi() din joc știe acum că s-a terminat joaca liberă
    U.bulaTimp(fel === 'zi' ? 'Timpul de azi s-a terminat. Termină liniștit ce ai început! 🌙' : 'Gata joaca pe azi! Termină liniștit ce ai început. 🌙');
    // jocurile pe ture (șah, cărți, domino) se opresc singure la sfârșitul turei; celelalte, după un minut,
    // prin finalul lor (care strânge jocul și cheamă gataPeAzi)
    const final = () => {
      if (U.sesiune()?.copil !== c.id) return;
      if (!s.laFinal) return forta(fel);
      s.laFinal();
      ragaz = setTimeout(() => forta(fel), 5 * 60000); // dacă jocul tot nu s-a oprit
    };
    if (s.tura) final();
    else ragaz = setTimeout(final, 60000);
  };
  const t = setInterval(async () => {
    const s = U.sesiune();
    if (!s || s.copil !== c.id || s.joc !== joc) return clearInterval(t);
    if (oprit || document.visibilityState !== 'visible') return;
    try {
      const r = await U.api(`/copii/${c.id}/joaca-libera/timp`, { joc, sec: 20 });
      const j = r.joaca_libera;
      ramas = j.ramas_sec;
      s.ramas = ramas;
      U.stare(c, j);
      arata();
      if (r.ramas === 0 || j.motiv === 'noapte' || j.motiv === 'timp_zi') termina('zi');
      else if (!j.deschis) termina('joaca');
    } catch {
      /* fără internet: încercăm din nou la următorul puls */
    }
  }, 20000);
  const prima = setTimeout(arata, 1500); // după ce s-a deschis jocul
  return { opreste: () => ((oprit = true), clearInterval(t), clearTimeout(ragaz), clearTimeout(prima)) };
}

/** „Gata joaca pe azi! Mâine iar. 🌙”: fără grabă, fără nimic de cumpărat; lecțiile rămân deschise. */
export function gataJoaca(c, U) {
  stil();
  const { h } = U;
  U.inchide();
  U.pagina(U.card(
    h('div', { class: 'f-luna' }, '🌙'),
    h('h1', {}, 'Gata joaca pe azi! Mâine iar. 🌙'),
    h('p', { class: 'f-sub' }, 'Te-ai jucat frumos! Mâine, după lecții, te așteaptă iar joaca liberă.'),
    h('div', { class: 'f-mic' }, h('p', {}, 'Până atunci, poți:'),
      h('p', {}, '🗣️ Să-i povestești cuiva ce ai construit azi.'),
      h('p', {}, '📚 Să mai faci o lecție sau o poveste, dacă ai chef.')),
    h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn', onclick: () => U.acasa(c) }, '🗺️ Vezi drumul'), h('button', { class: 'f-btn alb', onclick: U.cineInvata }, '👥 Profiluri'))));
  const cheie = `je:jl-gata:${c.id}`;
  try {
    if (localStorage.getItem(cheie) === azi()) return;
    localStorage.setItem(cheie, azi());
  } catch {}
  U.spune(c, 'Gata joaca pe azi! Te-ai jucat frumos. Mâine iar!');
}

/**
 * Zona părintelui, „⚙️ Setări”: cardul „🎈 Joacă liberă” (pornită/oprită, minutele, când se deschide, jocurile, orele).
 * salveaza(camp, valoare) și radio(...) sunt cele din setările copilului (familie.js).
 */
export function cardParinte(c, d, salveaza, radio, { h, card }) {
  stil();
  const j = d.joaca_libera;
  const o = j.optiuni;
  const ora = (t) => String(t).replace(/^0/, '');
  const jocuri = h('div', { class: 'jl-parinte-jocuri' }, o.jocuri.map((x) => h('label', {},
    h('input', { type: 'checkbox', value: x.id, checked: j.jocuri.includes(x.id), onchange: () => salveaza('jl_jocuri', [...jocuri.querySelectorAll('input:checked')].map((i) => i.value)) }),
    h('span', {}, `${x.icon} ${x.titlu}`))));
  return card(h('h2', {}, '🎈 Joacă liberă'),
    h('p', { class: 'f-mic' }, `După ce ${c.first_name} își face lecțiile de azi, se deschide și timpul de joacă liberă, cu jocurile alese de dumneavoastră. Copilul vede cât mai are și, la final, „Gata joaca pe azi!”. Fără serii de zile, fără cutii cu surprize, fără nimic de cumpărat.`),
    h('label', { class: 'f-comutator' },
      h('input', { type: 'checkbox', checked: !!j.activ, onchange: (ev) => salveaza('jl', ev.target.checked ? 1 : 0) }),
      h('span', {}, h('b', {}, 'Joacă liberă după lecții'), h('small', {}, j.activ ? 'pe ecranul copilului: butonul „🎈 Joacă liberă”' : 'oprită până o porniți dumneavoastră'))),
    j.activ ? h('div', {},
      h('p', { class: 'f-mic' }, `Azi: ${j.azi_min} din ${j.minute} minute de joacă liberă.`),
      h('h3', {}, 'Câte minute pe zi?'),
      h('div', { class: 'f-alege' }, ...o.minute.map((n) => radio('jl_min', n, j.minute, `${n} minute`))),
      h('h3', {}, 'Când se deschide?'),
      h('div', { class: 'f-alege' },
        radio('jl_regula', 'lectii', j.regula, 'După lecțiile de azi', 'recomandat: câteva lecții terminate cu bine'),
        radio('jl_regula', 'minute', j.regula, 'După câteva minute de învățat', 'minutele din lecții, fără joaca liberă'),
        radio('jl_regula', 'oricand', j.regula, 'Oricând', 'fără condiție')),
      j.regula === 'lectii' ? h('div', {}, h('h3', {}, 'Câte lecții reușite azi?'),
        h('div', { class: 'f-alege' }, ...o.prag.lectii.map((n) => radio('jl_prag', n, j.prag, n === 1 ? 'o lecție' : `${n} lecții`)))) : null,
      j.regula === 'minute' ? h('div', {}, h('h3', {}, 'Câte minute de învățat azi?'),
        h('div', { class: 'f-alege' }, ...o.prag.minute.map((n) => radio('jl_prag', n, j.prag, `${n} minute`)))) : null,
      h('h3', {}, 'Ce jocuri intră în joaca liberă?'),
      jocuri,
      h('p', { class: 'f-mic' }, 'Cât e pornită, jocurile acestea apar doar pe tabla „🎈 Joacă liberă”; cele nebifate nu apar deloc. Lecțiile, poveștile, „Hai la joacă” cu întrebări, jocurile clasei și atelierul de pictură rămân mereu deschise și nu se scad din minutele de joacă.'),
      h('h3', {}, 'De la ce oră?'),
      h('div', { class: 'f-alege' }, radio('jl_de', null, j.de, 'De dimineață'), ...o.de.map((t) => radio('jl_de', t, j.de, `de la ${ora(t)}`))),
      h('h3', {}, 'Până la ce oră?'),
      h('div', { class: 'f-alege' }, radio('jl_pana', null, j.pana, 'Până la ora de culcare'), ...o.pana.map((t) => radio('jl_pana', t, j.pana, `până la ${ora(t)}`))),
      h('p', { class: 'f-mic' }, '🌙 Ora de culcare oprește oricum joaca. Dacă ați ales o limită la ⏱️ Timpul pe zi, minutele de joacă liberă intră și ele în ea. Ce s-a jucat vedeți în 📊 Săptămâna.')) : null);
}

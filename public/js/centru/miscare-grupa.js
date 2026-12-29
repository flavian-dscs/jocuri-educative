// 🐸 Mișcă-te ca… și 🗿 Statuile, pentru toată grupa, din „Azi la grupă” sau „🤸 Pauză de mișcare” (la orice grupă; la
// after-school, în „🎲 După teme”), pe videoproiector, tabla interactivă sau televizorul din sală. Aceleași jocuri ca acasă
// (public/js/mici/joaca.js), dar conduse de educatoare: ea citește rândul de sub animal și apasă butoanele; ecranul nu vorbește.
// Muzica și toba sunt generate în browser (fără voce), iar sunetul animalului e doar cel real, unde există. Nimeni nu iese din
// joc și nu se dau puncte. Datele: joc-grupa-v3.mjs.
import { h } from '../ui.js';
import { rundaMiscariGrupa, setariStatuiGrupa } from './joc-grupa-v3.mjs';

const NIVELURI = { mica: 'Grupa mică', mijlocie: 'Grupa mijlocie', mare: 'Grupa mare' };
const STIL = `
.mg-ecran .ac-scena { overflow-x: hidden; }
.mg-scena { display: grid; justify-items: center; align-content: center; gap: 2vh; }
.mg-animal { display: inline-block; font-size: clamp(5rem, min(34vh, 50vw), 20rem); line-height: 1; animation-duration: var(--bataie, .6s); animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
.mg-animal.a-greu { animation-name: mg-greu; } .mg-animal.a-sare { animation-name: mg-sare; } .mg-animal.a-zboara { animation-name: mg-zboara; }
.mg-animal.a-topaie { animation-name: mg-topaie; } .mg-animal.a-furis { animation-name: mg-furis; } .mg-animal.a-legana { animation-name: mg-legana; }
.mg-animal.a-serpuieste { animation-name: mg-serp; } .mg-animal.a-galop { animation-name: mg-galop; } .mg-animal.a-flutura { animation-name: mg-flutura; }
.mg-statuie { font-size: clamp(5rem, min(34vh, 50vw), 20rem); line-height: 1; }
.mg-statuie.dans { animation: mg-legana .5s ease-in-out infinite; }
.mg-statuie.ingheata { filter: grayscale(1); animation: none; }
.mg-note { font-size: clamp(2rem, 6vh, 4rem); }
.mg-note.oprit { visibility: hidden; }
@keyframes mg-greu { 0%, 100% { transform: rotate(-6deg) translateY(0); } 50% { transform: rotate(6deg) translateY(4%); } }
@keyframes mg-sare { 0%, 100% { transform: translateY(0) scaleY(.9); } 45% { transform: translateY(-28%) scaleY(1.05); } }
@keyframes mg-zboara { 0%, 100% { transform: translate(-8%, 0) rotate(-6deg); } 50% { transform: translate(8%, -14%) rotate(6deg); } }
@keyframes mg-topaie { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14%); } }
@keyframes mg-furis { 0%, 100% { transform: translateX(-12%); } 50% { transform: translateX(12%); } }
@keyframes mg-legana { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(10deg); } }
@keyframes mg-serp { 0%, 100% { transform: skewX(-12deg) translateX(-6%); } 50% { transform: skewX(12deg) translateX(6%); } }
@keyframes mg-galop { 0%, 100% { transform: translateY(0) rotate(0); } 30% { transform: translateY(-16%) rotate(-8deg); } 60% { transform: translateY(-4%) rotate(6deg); } }
@keyframes mg-flutura { 0%, 100% { transform: scaleX(1) translateY(0); } 50% { transform: scaleX(.75) translateY(-8%); } }
@media (prefers-reduced-motion: reduce) { .mg-animal, .mg-statuie.dans { animation: none; } }
`;
function stil() {
  if (document.getElementById('mg-stil')) return;
  document.head.append(h('style', { id: 'mg-stil' }, STIL));
}

// ── muzica generată: o melodie veselă în buclă (Statuile) sau doar toba, în ritmul animalului (Mișcă-te ca…)
let ac = null;
const ctx = () => {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
};
const MELODII = [
  [523, 659, 784, 659, 587, 523, 587, 659, 523, 659, 784, 880, 784, 659, 587, 523],
  [392, 440, 523, 440, 392, 330, 392, 440, 523, 587, 659, 587, 523, 440, 392, 392],
  [659, 587, 523, 587, 659, 659, 659, 0, 587, 587, 587, 0, 659, 784, 784, 0],
];
function muzica({ tempo = 120, melodie = null, volum = 0.18 } = {}) {
  let c;
  try { c = ctx(); } catch { return { opreste() {} }; }
  const master = c.createGain();
  master.gain.value = volum;
  master.connect(c.destination);
  const pasSec = 60 / tempo / 2;
  let pas = 0;
  let urm = c.currentTime + 0.06;
  const nota = (f, t, lung, tip = 'triangle', v = 0.5) => {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = tip; o.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + lung);
    o.connect(g).connect(master); o.start(t); o.stop(t + lung + 0.05);
  };
  const toba = (t) => {
    const o = c.createOscillator(); const g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.18);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.25);
  };
  const bucla = setInterval(() => {
    while (urm < c.currentTime + 0.25) {
      if (melodie) { const f = melodie[pas % melodie.length]; if (f) nota(f, urm, pasSec * 1.6); }
      if (pas % 2 === 0) toba(urm);
      pas += 1; urm += pasSec;
    }
  }, 60);
  return {
    opreste() {
      clearInterval(bucla);
      try { master.gain.setValueAtTime(master.gain.value, c.currentTime); master.gain.linearRampToValueAtTime(0, c.currentTime + 0.05); } catch { /* nimic */ }
      setTimeout(() => master.disconnect(), 400);
    },
  };
}

/** Deschide 🐸 Mișcă-te ca… (`fel` = 'miscare') sau 🗿 Statuile (`fel` = 'statui') peste pagină. `scolari`: la after-school
 *  (6–10 ani), toate animalele și statuile mai lungi (ca la grupa mare), fără alegerea grupei de grădiniță. */
export function miscareGrupa({ fel = 'miscare', nivel = '', scolari = false } = {}) {
  stil();
  const st = { nivel: scolari ? 'mare' : NIVELURI[nivel] ? nivel : 'mijlocie' };
  let sunetPornit = null; // muzica, toba sau sunetul animalului
  let animal = null;
  let ceas = null;
  const opreste = () => { clearTimeout(ceas); sunetPornit?.opreste(); sunetPornit = null; try { animal?.pause(); } catch { /* nimic */ } animal = null; };
  const scena = h('div', { class: 'ac-scena', 'aria-live': 'polite' });
  const progres = h('div', { class: 'ac-progres' });
  const titlu = h('span', { class: 'ac-titlu' });
  const alegNivel = scolari ? null : h('select', { class: 'ac-zi', 'aria-label': 'Grupa', onchange: (e) => { st.nivel = e.target.value; porneste(); } },
    ...Object.entries(NIVELURI).map(([k, v]) => h('option', { value: k, selected: k === st.nivel }, v)));
  const ecran = h('div', { class: 'ac-ecran mg-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': fel === 'statui' ? 'Statuile' : 'Mișcă-te ca…' },
    h('div', { class: 'ac-sus' }, titlu, alegNivel, h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => gata() }, '✕ Închide')),
    scena, h('div', { class: 'ac-jos' }, progres));
  const taste = (e) => { if (e.key === 'Escape' && !document.fullscreenElement) gata(); };
  function gata() {
    opreste();
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
  }
  const puncte = (n, i) => progres.replaceChildren(...Array.from({ length: n }, (_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })));
  const final = (ic, reia) => {
    opreste();
    progres.replaceChildren();
    scena.replaceChildren(h('div', { class: 'ac-cadru' },
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, ic),
      h('p', { class: 'ac-mare' }, 'Bravo, toată grupa!'),
      h('p', { class: 'ac-mic-text' }, 'Aplaudăm toți împreună! 👏 Acum respirăm adânc și ne liniștim.'),
      h('div', { class: 'jg-educatoare' },
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: reia }, '🔁 Încă o dată'),
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { fel = fel === 'statui' ? 'miscare' : 'statui'; porneste(); } }, fel === 'statui' ? '🐸 Mișcă-te ca…' : '🗿 Statuile'),
        h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => gata() }, '✕ Închide'))));
  };

  // 🐸 Mișcă-te ca…: 6 animale potrivite grupei; educatoarea citește rândul, toba bate în ritmul animalului
  function miscare() {
    const runda = rundaMiscariGrupa(st.nivel);
    let i = 0;
    let cuToba = true;
    const arata = () => {
      opreste();
      if (i >= runda.length) return final('🐸', miscare);
      puncte(runda.length, i);
      const m = runda[i];
      const btnToba = h('button', { class: 'ac-mic jg-mic', type: 'button', 'aria-pressed': cuToba ? 'true' : 'false', onclick: () => {
        cuToba = !cuToba; btnToba.setAttribute('aria-pressed', cuToba ? 'true' : 'false'); btnToba.textContent = cuToba ? '🥁 Toba: pornită' : '🥁 Toba: oprită';
        sunetPornit?.opreste(); sunetPornit = cuToba ? muzica({ tempo: m.ritm, volum: 0.22 }) : null;
      } }, cuToba ? '🥁 Toba: pornită' : '🥁 Toba: oprită');
      scena.replaceChildren(h('div', { class: 'mg-scena' },
        h('p', { class: 'jg-eticheta' }, '🐸 Mișcă-te ca… · toată grupa!'),
        h('span', { class: `mg-animal a-${m.anim}`, style: { '--bataie': `${(60 / m.ritm).toFixed(3)}s` }, role: 'img', 'aria-label': m.nume }, m.emoji),
        h('p', { class: 'ac-mare' }, `Ne mișcăm ca ${m.nume}!`),
        h('p', { class: 'ac-mic-text' }, m.text),
        h('div', { class: 'jg-educatoare' },
          btnToba,
          m.sunet ? h('button', { class: 'ac-mic jg-mic', type: 'button', onclick: () => { try { animal?.pause(); } catch { /* nimic */ } animal = new Audio(m.sunet); animal.play().catch(() => {}); } }, '🔊 Cum face?') : null,
          h('button', { class: 'jg-start', type: 'button', onclick: () => { i += 1; arata(); } }, i === runda.length - 1 ? 'Gata! 🎉' : '➡️ Următorul animal'))));
      if (cuToba) sunetPornit = muzica({ tempo: m.ritm, volum: 0.22 });
    };
    const inceput = () => {
      opreste();
      puncte(runda.length, -1);
      scena.replaceChildren(h('div', { class: 'ac-cadru' },
        h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '🐸'),
        h('p', { class: 'ac-mare' }, 'Ne mișcăm ca animalele!'),
        h('p', { class: 'ac-mic-text' }, 'Faceți loc în sală. Citiți rândul de sub fiecare animal; toba bate în ritmul lui. Treceți mai departe când grupa e gata.'),
        h('button', { class: 'jg-start', type: 'button', onclick: arata }, '▶ Începem')));
    };
    inceput();
  }

  // 🗿 Statuile: muzica pornește, grupa dansează; când se oprește (singură sau la „✋ Stați!”), toți îngheață ca statuile
  function statui() {
    const s = setariStatuiGrupa(st.nivel);
    let opriri = 0;
    let stare = 'gata';
    const dansator = h('span', { class: 'mg-statuie', role: 'img', 'aria-label': 'Dansăm' }, '💃');
    const note = h('span', { class: 'mg-note', 'aria-hidden': 'true' }, '🎵 🎶 🎵');
    const mesaj = h('p', { class: 'ac-mare' }, 'Când se oprește muzica, toți devenim statui!');
    const btnStop = h('button', { class: 'jg-start', type: 'button', onclick: () => { if (stare === 'dans') ingheata(); else if (stare !== 'statuie') danseaza(); } }, '▶ Pornim muzica');
    const btnPauza = h('button', { class: 'ac-mic jg-mic', type: 'button', hidden: true, onclick: () => pauza() }, '⏸ Pauză');
    function danseaza() {
      clearTimeout(ceas);
      if (opriri >= s.opriri) return final('🗿', statui);
      stare = 'dans';
      puncte(s.opriri, opriri);
      dansator.className = 'mg-statuie dans';
      dansator.textContent = ['💃', '🕺', '🧒', '🐻', '🐰', '🐸'][opriri % 6];
      note.classList.remove('oprit');
      mesaj.textContent = 'Dansăm! Când se oprește muzica, ne oprim și noi.';
      btnStop.textContent = '✋ Stați!';
      btnPauza.hidden = false;
      sunetPornit?.opreste();
      sunetPornit = muzica({ tempo: 112 + Math.round(Math.random() * 24), melodie: MELODII[opriri % MELODII.length] });
      const [a, b] = s.dans;
      ceas = setTimeout(ingheata, (a + Math.random() * (b - a)) * 1000);
    }
    function ingheata() {
      if (stare !== 'dans') return;
      clearTimeout(ceas);
      stare = 'statuie';
      sunetPornit?.opreste(); sunetPornit = null;
      opriri += 1;
      dansator.className = 'mg-statuie ingheata';
      dansator.textContent = '🗿';
      note.classList.add('oprit');
      mesaj.textContent = 'Statuile! Nimeni nu se mișcă…';
      btnStop.textContent = '🗿 Stăm…';
      // după câteva secunde de „statuie”, muzica pornește din nou (toți rămân în joc)
      ceas = setTimeout(() => { mesaj.textContent = 'Hop! Dansăm iar!'; ceas = setTimeout(danseaza, 900); }, s.statuie * 1000);
    }
    function pauza() {
      clearTimeout(ceas);
      sunetPornit?.opreste(); sunetPornit = null;
      stare = 'pauza';
      dansator.className = 'mg-statuie';
      note.classList.add('oprit');
      mesaj.textContent = 'Pauză. Respirăm adânc.';
      btnStop.textContent = '▶ Continuăm';
      btnPauza.hidden = true;
    }
    opreste();
    puncte(s.opriri, -1);
    scena.replaceChildren(h('div', { class: 'mg-scena' },
      h('p', { class: 'jg-eticheta' }, '🗿 Statuile · toată grupa!'),
      dansator, note, mesaj,
      h('p', { class: 'ac-mic-text' }, `Muzica se oprește singură de ${s.opriri} ori; „✋ Stați!” o oprește oricând. Nimeni nu iese din joc.`),
      h('div', { class: 'jg-educatoare' }, btnStop, btnPauza)));
  }

  function porneste() {
    opreste();
    titlu.textContent = fel === 'statui' ? '🗿 Statuile' : '🐸 Mișcă-te ca…';
    ecran.setAttribute('aria-label', fel === 'statui' ? 'Statuile' : 'Mișcă-te ca…');
    if (fel === 'statui') statui(); else miscare();
  }
  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  porneste();
}

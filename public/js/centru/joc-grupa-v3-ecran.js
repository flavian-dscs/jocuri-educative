// 🎲 Jocul grupei v3, pe ecran: 🔍 Ce lipsește?, 🍎 Câte puneți?, ⚖️ Unde sunt mai multe?, 🌀 Labirintul,
// 🔊 Al cui e sunetul?, 🤔 Ce facem când…? Regulile și conținutul: joc-grupa-v3.mjs. Se încarcă odată cu joc-grupa.js
// (la nevoie, nu la pornirea portalului); stilul e aici, ca să nu crească pornirea.
// Educatoarea citește tot; copiii ating imagini mari. Fără cronometru, fără voce generată: doar sunetele reale existente.
import { h } from '../ui.js';
import { faLabirint, rezolva, trece } from './joc-grupa-v3.mjs';

const CIFRE = ['0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
let audio = null;
/** Oprește sunetul pornit (la trecerea mai departe sau la închidere). */
export function opresteV3() {
  try { audio?.pause(); } catch { /* nimic */ }
  audio = null;
}
const canta = (src) => {
  opresteV3();
  const a = new Audio(src);
  a.volume = 0.8;
  audio = a;
  a.play().catch(() => {});
};
const scutura = (el) => { el.classList.remove('nu'); void el.offsetWidth; el.classList.add('nu'); };

const STIL = `
.j3-rand-poze { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.6vw; margin: 1vh 0; }
.j3-poza { display: grid; justify-items: center; align-content: center; gap: 4px; width: clamp(96px, 12vw, 210px); min-height: clamp(110px, 20vh, 230px); padding: 8px; border: 4px solid #e9e3f7; border-radius: 24px; background: #fff; box-sizing: border-box; }
.j3-poza .j3-emoji { font-size: clamp(2.6rem, 10vh, 6rem); line-height: 1; }
.j3-nume { font-size: clamp(.85rem, 2vh, 1.25rem); font-weight: 700; color: #4b5563; }
.j3-poza.gol { border: 4px dashed #7c3aed; background: #faf7ff; font-size: clamp(2.6rem, 10vh, 6rem); }
.j3-poza.gasit { border-color: #16a34a; background: #ecfdf3; animation: jg-pop .3s; }
.j3-ochi { display: grid; justify-items: center; gap: 2vh; }
.j3-ochi .ac-emoji-mare { font-size: clamp(6rem, 30vh, 16rem); }
.j3-zar-loc { display: flex; justify-content: center; align-items: center; gap: 2vw; margin: 1vh 0 0; }
.j3-zar { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 8%; width: clamp(96px, 17vh, 190px); aspect-ratio: 1; padding: 12px; border-radius: 22%; background: #fff; border: 5px solid #7c3aed; box-shadow: 0 6px 0 #c4b5fd; box-sizing: border-box; }
.j3-zar i, .j3-zece i { border-radius: 50%; }
.j3-zar i.p { background: #3b0f80; }
.j3-zece { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; width: clamp(190px, 32vh, 360px); padding: 12px; border-radius: 22px; background: #fff; border: 5px solid #7c3aed; box-sizing: border-box; }
.j3-zece i { aspect-ratio: 1; border: 3px dashed #d8cdf3; box-sizing: border-box; }
.j3-zece i.p { background: #3b0f80; border-color: #3b0f80; }
.j3-cifra { font-size: clamp(3rem, 12vh, 7rem); line-height: 1; }
.j3-cos { display: grid; justify-items: center; gap: 8px; width: min(100%, 900px); min-height: clamp(120px, 20vh, 240px); margin: 0 auto; padding: 12px; border: 5px solid #fed7aa; border-radius: 32px; background: #fff7ed; box-sizing: border-box; }
.j3-cos-cap { font-size: clamp(2.2rem, 7vh, 4rem); line-height: 1; }
.j3-cos-in { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; min-height: 1.2em; }
.j3-cos-in button { font-size: clamp(2.2rem, 7vh, 4.2rem); line-height: 1; border: 0; background: none; padding: 4px; min-width: 56px; min-height: 56px; cursor: pointer; animation: jg-pop .3s; }
.j3-buline { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.j3-buline i { width: clamp(18px, 3vh, 30px); aspect-ratio: 1; border-radius: 50%; border: 3px solid #7c3aed; box-sizing: border-box; }
.j3-buline i.p { background: #7c3aed; }
.j3-cos.plin { border-color: #16a34a; background: #ecfdf3; }
.j3-masa { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.2vw; margin-top: 1vh; }
.j3-masa button { font-size: clamp(2.4rem, 8vh, 4.6rem); line-height: 1; width: clamp(72px, 9vw, 140px); height: clamp(72px, 13vh, 140px); border: 4px solid #e9e3f7; border-radius: 22px; background: #fff; cursor: pointer; touch-action: manipulation; }
.j3-masa button.pus { visibility: hidden; }
.j3-grupuri { display: flex; justify-content: center; gap: 2vw; width: 100%; margin-top: auto; }
.j3-grup { position: relative; flex: 1 1 0; min-width: 0; max-width: 720px; min-height: clamp(180px, 40vh, 480px); display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 4px 10px; padding: 18px; border: 5px solid #fed7aa; border-radius: 32px; background: #fff7ed; font: inherit; cursor: pointer; touch-action: manipulation; }
.j3-grup + .j3-grup { border-color: #bfdbfe; background: #eff6ff; }
.j3-grup span { font-size: clamp(2.2rem, 8vh, 5rem); line-height: 1.1; }
.j3-grup.bine { border-color: #16a34a; background: #ecfdf3; }
.j3-grup.nu { animation: jg-scutura .35s; }
.j3-grup b { position: absolute; top: 8px; right: 14px; font-size: clamp(1.6rem, 5vh, 3rem); color: #3b0f80; }
.j3-lab { --l: min(calc((90vw - 28px) / var(--col)), calc(44vh / var(--rand)), 150px); display: grid; grid-template-columns: repeat(var(--col), var(--l)); grid-auto-rows: var(--l); justify-content: center; width: max-content; margin: 1vh auto 0; border: 5px solid #3b0f80; border-radius: 12px; background: #fff; touch-action: none; user-select: none; -webkit-user-select: none; }
.j3-cel { position: relative; display: grid; place-items: center; width: var(--l); height: var(--l); border: 3px solid transparent; padding: 0; margin: 0; font: inherit; font-size: calc(var(--l) * .55); line-height: 1; background: none; cursor: pointer; box-sizing: border-box; touch-action: none; }
.j3-cel.zn { border-top-color: #3b0f80; } .j3-cel.ze { border-right-color: #3b0f80; } .j3-cel.zs { border-bottom-color: #3b0f80; } .j3-cel.zv { border-left-color: #3b0f80; }
.j3-cel.drum { background: #fde68a; }
.j3-cel.casa-ok { background: #bbf7d0; }
.j3-cel.doi { font-size: calc(var(--l) * .34); }
.j3-cel.nu { animation: jg-scutura .35s; }
.j3-asculta { font: inherit; font-size: clamp(1.6rem, 5vh, 3rem); font-weight: 800; min-height: clamp(90px, 16vh, 170px); padding: 12px 40px; border: 0; border-radius: 999px; background: #f59e0b; color: #3b0f80; cursor: pointer; margin-top: 1vh; }
.j3-scena { font-size: clamp(2.6rem, 9vh, 5.5rem); line-height: 1.1; margin: .5vh 0; }
.ac-varianta.j3-vot { min-width: clamp(150px, 26vw, 420px); max-width: 520px; flex: 1 1 0; min-height: clamp(120px, 22vh, 260px); font-size: clamp(1.05rem, 2.8vh, 1.8rem); line-height: 1.25; }
.ac-varianta.j3-vot .ac-emoji { font-size: clamp(2.8rem, 10vh, 6rem); }
.ac-varianta.j3-vot.ales { border-color: #7c3aed; background: #ede4ff; }
.j3-discutie { display: grid; gap: 6px; max-width: 1200px; margin: 0 auto; padding: 10px 20px; border-radius: 22px; background: #f5f0ff; font-size: clamp(1.1rem, 2.9vh, 1.9rem); font-weight: 700; color: #3b0f80; }
.j3-nota { color: #92400e; }
@media (max-width: 700px) {
  .j3-rand-poze { gap: 6px; }
  .j3-poza { width: 74px; min-height: 86px; padding: 4px; border-radius: 16px; }
  .j3-poza .j3-emoji, .j3-poza.gol { font-size: 2.4rem; }
  .j3-nume { font-size: .7rem; }
  .j3-masa { gap: 6px; }
  .j3-cos-in button { font-size: 2rem; min-width: 48px; min-height: 48px; padding: 2px; }
  .j3-cos { min-height: 110px; }
  .j3-masa button { width: 64px; height: 64px; font-size: 2.2rem; }
  .j3-grupuri { gap: 8px; }
  .j3-grup { padding: 22px 6px 10px; min-height: 160px; border-radius: 20px; gap: 2px 4px; }
  .j3-grup span { font-size: 1.9rem; }
  .ac-varianta.j3-vot { min-width: 100%; min-height: 0; flex-basis: 100%; grid-template-columns: auto 1fr; justify-items: start; text-align: left; align-items: center; padding: 10px 14px; }
  .ac-varianta.j3-vot .ac-emoji { font-size: 2.6rem; }
}
@media (prefers-reduced-motion: reduce) { .j3-poza.gasit, .j3-cos-in button, .j3-grup.nu, .j3-cel.nu { animation: none; } }
`;
function stil() {
  if (document.getElementById('j3-stil')) return;
  document.head.append(h('style', { id: 'j3-stil' }, STIL));
}

const educ = (eticheta, onclick) => h('button', { class: 'ac-mic jg-mic', type: 'button', onclick }, eticheta);
const poza = (p, cls = '') => h('span', { class: `j3-poza ${cls}` }, h('span', { class: 'j3-emoji' }, p.emoji), h('span', { class: 'j3-nume' }, p.nume));

/** Zarul (1–6) sau, pentru 7–10, două rânduri de câte cinci buline. */
export function zar(n) {
  const P = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  if (n <= 6) return h('div', { class: 'j3-zar', role: 'img', 'aria-label': `${n} buline` }, ...Array.from({ length: 9 }, (_, k) => h('i', { class: P[n].includes(k) ? 'p' : '' })));
  return h('div', { class: 'j3-zece', role: 'img', 'aria-label': `${n} buline` }, ...Array.from({ length: 10 }, (_, k) => h('i', { class: k < n ? 'p' : '' })));
}

// ─────────────────────────────── 🔍 Ce lipsește?
function lipseste(q, c) {
  const { scena, susCu, spune, reusit, arataUrm, raspuns } = c;
  const rand = (gol) => h('div', { class: 'j3-rand-poze' }, ...q.poze.map((p, k) => (k === q.lipsa && gol ? gol : poza(p))));
  function inchide() {
    scena.classList.remove('joc');
    scena.replaceChildren(h('div', { class: 'ac-cadru j3-ochi' },
      h('div', { class: 'ac-emoji-mare', 'aria-hidden': 'true' }, '🙈'),
      h('p', { class: 'ac-mare' }, 'Închidem ochii… Una dintre imagini pleacă!'),
      h('button', { class: 'jg-start', type: 'button', onclick: deschide }, '👀 Deschideți ochii!')));
  }
  function deschide() {
    scena.classList.add('joc');
    const gol = h('span', { class: 'j3-poza gol', 'aria-label': 'Aici lipsește o imagine' }, '❓');
    const umple = () => { gol.className = 'j3-poza gasit'; gol.replaceChildren(h('span', { class: 'j3-emoji' }, q.poze[q.lipsa].emoji), h('span', { class: 'j3-nume' }, q.poze[q.lipsa].nume)); };
    const bun = q.variante[q.corect];
    const bine = (b) => { if (c.castigat()) return; b?.classList.add('bine'); umple(); reusit(`Bravo! Lipsea ${bun.emoji} ${bun.nume}.`); };
    const butoane = q.variante.map((v, k) => h('button', { class: 'ac-varianta', type: 'button', onclick: (e) => {
      if (k === q.corect) bine(e.currentTarget);
      else if (!c.castigat()) { scutura(e.currentTarget); spune(`Mai încercăm! ${v.emoji} ${v.nume} nu era pe ecran.`); }
    } }, h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)));
    scena.replaceChildren(
      susCu('Ce lipsește?', [
        educ('✓ Au răspuns bine', () => bine(butoane[q.corect])),
        educ('👁 Arată răspunsul', () => { if (c.castigat()) return; butoane[q.corect].classList.add('arata'); umple(); spune(`Lipsea ${bun.emoji} ${bun.nume}.`); arataUrm(); }),
      ], h('p', { class: 'ac-mic-text' }, 'Copiii spun ce lipsește; atingeți imaginea spusă de ei.')),
      rand(gol), raspuns, h('div', { class: 'ac-variante' }, ...butoane));
  }
  scena.replaceChildren(
    susCu(q.intrebare, [h('button', { class: 'jg-start', type: 'button', onclick: inchide }, '🙈 Închideți ochii')],
      h('p', { class: 'ac-mic-text' }, 'Numiți împreună imaginile. Când toți le-au privit, apăsați „🙈 Închideți ochii”.')),
    rand(null));
}

// ─────────────────────────────── 🍎 Câte puneți?
function cate(q, c) {
  const { scena, sus, spune, reusit, arataUrm, raspuns } = c;
  let pus = 0;
  const masa = Array.from({ length: q.total }, (_, k) => h('button', { type: 'button', 'aria-label': `${q.obiect.nume}, ${k + 1}`, onclick: (e) => pune(e.currentTarget) }, q.obiect.emoji));
  const inCos = h('div', { class: 'j3-cos-in' });
  const buline = h('div', { class: 'j3-buline', 'aria-hidden': 'true' });
  const cos = h('div', { class: 'j3-cos' }, h('span', { class: 'j3-cos-cap', 'aria-hidden': 'true' }, '🧺'), inCos, buline);
  const deseneaza = () => {
    buline.replaceChildren(...Array.from({ length: q.n }, (_, k) => h('i', { class: k < pus ? 'p' : '' })));
    cos.classList.toggle('plin', pus === q.n);
  };
  const scoate = (b, din) => {
    if (c.castigat()) return;
    din.remove(); b.classList.remove('pus'); b.disabled = false; pus -= 1; deseneaza();
    spune(pus ? `În coș: ${pus}.` : '');
  };
  function pune(b, tot = false) {
    if ((c.castigat() && !tot) || pus >= q.n || b.disabled) return;
    b.classList.add('pus'); b.disabled = true; pus += 1;
    const din = h('button', { type: 'button', 'aria-label': `Scoate ${q.obiect.nume} din coș`, onclick: () => scoate(b, din) }, q.obiect.emoji);
    inCos.append(din);
    deseneaza();
    if (tot) return;
    if (pus === q.n) reusit(`Bravo! Atâtea câte buline: ${q.n}! ${CIFRE[q.n]}`);
    else spune(`${pus}… Mai punem?`, true);
  }
  const umple = () => { for (const b of masa) if (pus < q.n) pune(b, true); };
  deseneaza();
  scena.replaceChildren(
    sus([
      educ('✓ Au răspuns bine', () => { if (c.castigat()) return; umple(); reusit(`Bravo! ${q.n}! ${CIFRE[q.n]}`); }),
      educ('👁 Arată răspunsul', () => { if (c.castigat()) return; umple(); spune(`Atâtea: ${q.n}. Numărăm împreună!`); arataUrm(); }),
    ], h('div', { class: 'j3-zar-loc' }, zar(q.n), q.cifra ? h('span', { class: 'j3-cifra', 'aria-hidden': 'true' }, CIFRE[q.n]) : null),
    h('p', { class: 'ac-mic-text' }, 'Atingeți câte o imagine de jos: merge în coș. Atinsă în coș, se întoarce pe masă.')),
    cos, raspuns, h('div', { class: 'j3-masa' }, ...masa));
}

// ─────────────────────────────── ⚖️ Unde sunt mai multe? / mai puține?
function multe(q, c) {
  const { scena, sus, spune, reusit, arataUrm, raspuns } = c;
  let butoane = [];
  const numere = () => q.grupuri.forEach((g, k) => { if (!butoane[k].querySelector('b')) butoane[k].append(h('b', {}, String(g.n))); });
  const bine = (b) => {
    if (c.castigat()) return;
    b.classList.add('bine'); numere();
    const [x, y] = [q.grupuri[q.corect].n, q.grupuri[1 - q.corect].n];
    reusit(`Bravo! ${x} sunt mai ${q.putine ? 'puține' : 'multe'} decât ${y}.`);
  };
  butoane = q.grupuri.map((g, k) => h('button', { class: 'j3-grup', type: 'button', 'aria-label': k ? 'Grupul din dreapta' : 'Grupul din stânga', onclick: (e) => {
    if (k === q.corect) bine(e.currentTarget);
    else if (!c.castigat()) { scutura(e.currentTarget); spune('Mai încercăm! Numărăm împreună, cu degetul.'); }
  } }, ...Array.from({ length: g.n }, () => h('span', { 'aria-hidden': 'true' }, g.obiect.emoji))));
  scena.replaceChildren(
    sus([
      educ('✓ Au răspuns bine', () => bine(butoane[q.corect])),
      educ('👁 Arată răspunsul', () => { if (c.castigat()) return; butoane[q.corect].classList.add('bine'); numere(); spune('Numărăm amândouă grupurile, cu voce tare.'); arataUrm(); }),
    ], h('p', { class: 'ac-mic-text' }, q.putine ? 'Copiii arată cu mâna grupul cu mai puține; atingeți-l.' : 'Copiii arată cu mâna grupul cu mai multe; atingeți-l.')),
    raspuns, h('div', { class: 'j3-grupuri' }, ...butoane));
}

// ─────────────────────────────── 🌀 Labirintul
function labirint(q0, c) {
  const { scena, sus, spune, reusit, arataUrm, raspuns } = c;
  let q = q0;
  let drum = [];
  let celule = [];
  const grila = h('div', { class: 'j3-lab', role: 'group', 'aria-label': 'Labirintul' });
  const egal = (a, b) => a[0] === b[0] && a[1] === b[1];
  const cel = ([r, k]) => celule[r * q.col + k];
  const deseneaza = () => {
    celule.forEach((el) => { el.classList.remove('drum', 'doi'); el.textContent = el.dataset.rol === 'casa' ? q.casa : ''; });
    drum.forEach((x) => cel(x).classList.add('drum'));
    const capat = cel(drum.at(-1));
    capat.textContent = capat.dataset.rol === 'casa' ? `${q.animal}${q.casa}` : q.animal;
    capat.classList.toggle('doi', capat.dataset.rol === 'casa');
  };
  const construieste = () => {
    drum = [q.start];
    grila.style.setProperty('--col', q.col);
    grila.style.setProperty('--rand', q.rand);
    celule = [];
    for (let r = 0; r < q.rand; r += 1) {
      for (let k = 0; k < q.col; k += 1) {
        const u = q.usi[r][k];
        const casa = egal([r, k], q.tinta);
        const b = h('button', { class: `j3-cel${u & 1 ? '' : ' zn'}${u & 2 ? '' : ' ze'}${u & 4 ? '' : ' zs'}${u & 8 ? '' : ' zv'}`, type: 'button', 'data-r': String(r), 'data-c': String(k), 'aria-label': casa ? 'Acasă' : `Rândul ${r + 1}, căsuța ${k + 1}` }, casa ? q.casa : '');
        if (casa) b.dataset.rol = 'casa';
        celule.push(b);
      }
    }
    grila.replaceChildren(...celule);
    deseneaza();
  };
  const ajuns = (cuStea) => {
    cel(q.tinta).classList.add('casa-ok');
    if (cuStea) reusit(`Bravo! ${q.animal} a ajuns ${q.casa}`);
    else { spune('Acesta e drumul. Îl urmărim împreună cu degetul!'); arataUrm(); }
  };
  const pas = (x, tras) => {
    if (c.castigat()) return;
    const k = drum.findIndex((y) => egal(y, x));
    if (k >= 0) { drum = drum.slice(0, k + 1); deseneaza(); return; }
    const capat = drum.at(-1);
    if (trece(q.usi, capat, x)) {
      drum.push(x); deseneaza();
      if (egal(x, q.tinta)) ajuns(true);
      else spune('');
    } else if (!tras) {
      scutura(cel(x));
      spune(Math.abs(x[0] - capat[0]) + Math.abs(x[1] - capat[1]) === 1 ? 'Pe acolo e zid! Căutăm alt drum.' : `Pornim de lângă ${q.animal}, căsuță cu căsuță.`);
    }
  };
  const dinPunct = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.j3-cel');
    return el && grila.contains(el) ? [Number(el.dataset.r), Number(el.dataset.c)] : null;
  };
  let trage = false;
  let ultima = '';
  grila.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    const x = dinPunct(e);
    if (!x) return;
    e.preventDefault();
    trage = true; ultima = String(x);
    try { grila.setPointerCapture(e.pointerId); } catch { /* fără captură */ }
    pas(x, false);
  });
  grila.addEventListener('pointermove', (e) => {
    if (!trage) return;
    const x = dinPunct(e);
    if (x && String(x) !== ultima) { ultima = String(x); pas(x, true); }
  });
  const stop = () => { trage = false; };
  grila.addEventListener('pointerup', stop);
  grila.addEventListener('pointercancel', stop);
  grila.addEventListener('click', (e) => { // tastatura (Enter / Space pe o căsuță); atingerea s-a tratat la pointerdown
    const el = e.target.closest?.('.j3-cel');
    if (el && e.detail === 0) pas([Number(el.dataset.r), Number(el.dataset.c)], false);
  });
  const solutia = (cuStea) => {
    if (c.castigat()) return;
    drum = q.drum.map((x) => [...x]); deseneaza();
    ajuns(cuStea);
  };
  const altul = () => {
    if (c.castigat()) return;
    const usi = faLabirint(q.col, q.rand);
    q = { ...q, usi, drum: rezolva(usi, q.start, q.tinta) };
    construieste(); spune('');
  };
  construieste();
  scena.replaceChildren(
    sus([
      educ('✓ Au răspuns bine', () => solutia(true)),
      educ('👁 Arată drumul', () => solutia(false)),
      educ('🔁 Alt labirint', altul),
    ], h('p', { class: 'ac-mic-text' }, `Un copil trage cu degetul (sau atinge căsuță cu căsuță) drumul de la ${q.animal} până la ${q.casa}. Prin ziduri nu se trece!`)),
    raspuns, grila);
}

// ─────────────────────────────── 🔊 Al cui e sunetul?
function sunet(q, c) {
  const { scena, sus, spune, reusit, arataUrm, raspuns } = c;
  const bun = q.variante[q.corect];
  let butoane = [];
  const bine = (b) => { if (c.castigat()) return; b?.classList.add('bine'); reusit(`Bravo! Se aude ${bun.emoji} ${bun.nume}.`); };
  butoane = q.variante.map((v, k) => h('button', { class: 'ac-varianta', type: 'button', onclick: (e) => {
    if (k === q.corect) bine(e.currentTarget);
    else if (!c.castigat()) { scutura(e.currentTarget); spune('Mai ascultăm o dată!'); canta(q.sunet.src); }
  } }, h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)));
  scena.replaceChildren(
    sus([
      educ('✓ Au răspuns bine', () => bine(butoane[q.corect])),
      educ('👁 Arată răspunsul', () => { if (c.castigat()) return; butoane[q.corect].classList.add('arata'); spune(`Se aude ${bun.emoji} ${bun.nume}.`); arataUrm(); }),
    ], h('button', { class: 'j3-asculta', type: 'button', onclick: () => canta(q.sunet.src) }, '🔊 Ascultați'),
    h('p', { class: 'ac-mic-text' }, 'Apăsați „🔊 Ascultați” de câte ori e nevoie. Copiii arată imaginea potrivită.')),
    raspuns, h('div', { class: 'ac-variante' }, ...butoane));
}

// ─────────────────────────────── 🤔 Ce facem când…?
// După alegere, în locul îndemnului apare discuția (variantele rămân pe loc, se poate alege și alta, ca să vorbim despre ea).
function ceFacem(q, c) {
  const { scena, sus, reusit } = c;
  const indemn = h('p', { class: 'ac-mic-text' }, 'Citiți variantele. Cine ar face așa? Ridicați mâna! Atingeți varianta aleasă de cei mai mulți. Nu e nimic greșit.');
  const discutie = h('div', { class: 'j3-discutie', role: 'status' });
  let butoane = [];
  function alege(k) {
    const v = q.variante[k];
    butoane.forEach((b, j) => { b.classList.toggle('ales', j === k); b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
    if (indemn.isConnected) indemn.replaceWith(discutie);
    discutie.replaceChildren(h('span', {}, `💬 ${v.discutie}`), h('span', { class: 'j3-nota' }, `💛 ${q.nota}`));
    if (!c.castigat()) reusit('⭐ O stea, pentru că ne-am gândit împreună!');
  }
  butoane = q.variante.map((v, k) => h('button', { class: 'ac-varianta j3-vot', type: 'button', 'aria-pressed': 'false', onclick: () => alege(k) },
    h('span', { class: 'ac-emoji' }, v.emoji), h('span', {}, v.nume)));
  scena.replaceChildren(
    sus([], h('p', { class: 'j3-scena', 'aria-hidden': 'true' }, q.scena), indemn),
    h('div', { class: 'ac-variante' }, ...butoane));
}

const ECRANE = { lipseste, cate, multe, labirint, sunet, cefacem: ceFacem };
/** Arată un joc v3 în `c.scena`. c = { scena, sus, susCu, spune, reusit, arataUrm, raspuns, castigat() }. */
export function arataV3(q, c) {
  stil();
  opresteV3();
  ECRANE[q.fel](q, c);
}

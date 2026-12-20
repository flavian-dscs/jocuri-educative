// 💡 Sclipi, personajul materiei „Știai că?”: un bec cu un semn de întrebare, care se luminează la fiecare
// „Știai că…?”. Are emoții animate (salut, gânditor, fericit, curios, bravo, trist), din /img/mascote/emotii;
// între ele stă „în repaus”. sclipi({ px, aprins }) îl desenează, aprinde(el, stare) îl face să reacționeze.
import { puneEmotie, incarcaEmotii, areEmotie } from './emotii.js';
import { srcMascota } from './mascote.js';

const CSS = `
.sclipi { display:inline-block; width:var(--sclipi, 120px); aspect-ratio:1; position:relative; }
.sclipi img { width:100%; height:100%; object-fit:contain; object-position:50% 100%; display:block; transition:filter .35s; }
.sclipi:not(.aprins) img { filter:saturate(.55) brightness(.97); }
.sclipi.sclipeste img:not(.emotie) { animation:scl-sari .6s cubic-bezier(.3,1.6,.5,1); }
@keyframes scl-sari { 0% { transform:translateY(0) scale(1); } 40% { transform:translateY(-14px) scale(1.06) rotate(-4deg); } 100% { transform:none; } }
@media (prefers-reduced-motion: reduce) { .sclipi img { animation:none !important; } }
`;

let stil = false;
/** Sclipi ca element: px = lățimea; aprins = becul luminat (stins = puțin mai palid). */
export function sclipi({ px = 120, aprins = true, cls = '' } = {}) {
  if (!stil) {
    stil = true;
    document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  }
  const d = document.createElement('div');
  d.className = `sclipi ${aprins ? 'aprins' : ''} ${cls}`.trim();
  d.style.setProperty('--sclipi', `${px}px`);
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', 'Sclipi');
  const img = Object.assign(document.createElement('img'), { src: srcMascota('sclipi', true), alt: '', draggable: false });
  d.append(img);
  incarcaEmotii().then(() => !d.dataset.stare && puneEmotie(img, 'sclipi', null)); // în repaus, aceeași încadrare ca animațiile
  return d;
}

/**
 * Sclipi reacționează: se aprinde și arată o emoție (implicit „curios”, ca atunci când îți spune ceva),
 * apoi revine liniștit după `ms`. Fără animații: doar sare puțin.
 */
export function aprinde(el, stare = 'curios', ms = 3600) {
  if (!el) return;
  el.classList.add('aprins');
  const img = el.querySelector('img');
  clearTimeout(el._revino);
  if (img && areEmotie('sclipi', stare)) {
    el.dataset.stare = stare;
    puneEmotie(img, 'sclipi', stare);
    el._revino = setTimeout(() => {
      delete el.dataset.stare;
      puneEmotie(img, 'sclipi', null);
    }, ms);
    return;
  }
  el.classList.remove('sclipeste');
  void el.offsetWidth;
  el.classList.add('sclipeste');
}

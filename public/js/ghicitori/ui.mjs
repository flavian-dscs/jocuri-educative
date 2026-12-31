// 🤔 Ghicitori: ce au în comun ecranele (cei mici, acasă, tabla clasei): stilul, desenele răspunsurilor și tastatura mare.
// Desenele vin din biblioteca ilustrațiilor (../ilustratii/pictograma.mjs, încărcată abia când se deschide jocul);
// un desen care lipsește rămâne un cerc colorat cu inițiala, niciodată un emoji.
import { h } from '../ui.js';

let P = null;
/** Pictogramele (încărcate o dată, la nevoie). */
export async function desene() {
  if (!P) P = await import('../ilustratii/pictograma.mjs').catch((e) => (console.warn('desene', e), {}));
  return P;
}
/** Desenul unui răspuns (elementul), după ce desene() a fost așteptat. */
export function poza(cheie, { eticheta = '', cls = '' } = {}) {
  const svg = cheie && P?.pictograma ? P.pictograma(cheie, { eticheta }) : null;
  const el = h('span', { class: `gh-poza ${cls}`.trim(), 'aria-hidden': eticheta ? null : 'true' });
  if (svg) el.innerHTML = svg;
  else el.append(h('span', { class: 'gh-poza-rezerva' }, (eticheta || '?').trim()[0]?.toUpperCase() || '?'));
  return el;
}
/** Strânge desenele pe conturul lor, după ce sunt pe ecran. */
export const potriveste = (rad) => requestAnimationFrame(() => P?.potriveste?.(rad));

export const LITERE = [...'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'];
const SEMN = new Set(['Ă', 'Â', 'Î', 'Ș', 'Ț']);
/** Tastatura mare, cu Ă Â Î Ș Ț, spațiu, cratimă și ⌫ (și tastatura calculatorului, cât e pe ecran). */
export function tastatura({ pune, sterge, trimite }) {
  const t = h('div', { class: 'gh-taste', role: 'group', 'aria-label': 'Tastatura' },
    ...LITERE.map((l) => h('button', { class: `gh-tasta${SEMN.has(l) ? ' semn' : ''}`, type: 'button', onclick: () => pune(l) }, l)),
    h('button', { class: 'gh-tasta lat', type: 'button', 'aria-label': 'Spațiu', onclick: () => pune(' ') }, '␣'),
    h('button', { class: 'gh-tasta', type: 'button', 'aria-label': 'Cratimă', onclick: () => pune('-') }, '-'),
    h('button', { class: 'gh-tasta sterge', type: 'button', 'aria-label': 'Șterge', onclick: sterge }, '⌫'));
  const tasta = (e) => {
    if (!t.isConnected) return document.removeEventListener('keydown', tasta);
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || '')) return;
    if (e.key === 'Backspace') (e.preventDefault(), sterge());
    else if (e.key === 'Enter') (e.preventDefault(), trimite?.());
    else if (e.key.length === 1 && /[\p{L} -]/u.test(e.key)) (e.preventDefault(), pune(e.key.toUpperCase()));
  };
  document.addEventListener('keydown', tasta);
  return t;
}

export function stil() {
  if (document.getElementById('gh-stil')) return;
  document.head.append(h('style', { id: 'gh-stil' }, `
.gh { display: grid; gap: 14px; width: min(100%, 760px); margin: 0 auto; }
.gh [hidden] { display: none !important; }
.gh-poza { display: inline-grid; place-items: center; width: 100%; height: 100%; }
.gh-poza svg { width: 100%; height: 100%; display: block; }
.gh-poza-rezerva { display: grid; place-items: center; width: 70%; aspect-ratio: 1; border-radius: 50%; background: #fde68a; color: #92400e; font-weight: 900; font-size: 2rem; }
.gh-bula { position: relative; background: #fff; border-radius: 22px; padding: 14px 18px; box-shadow: 0 4px 0 #0000001a; font-size: 1.15rem; line-height: 1.45; font-weight: 700; color: #1e293b; }
.gh-bula::before { content: ''; position: absolute; left: 34px; top: -12px; border: 12px solid transparent; border-top: 0; border-bottom-color: #fff; }
.gh-bula small { display: block; font-weight: 600; color: #64748b; font-size: .85rem; margin-top: 6px; }
.gh-nivele { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.gh-nivele button { min-height: 40px; border-radius: 999px; border: 2px solid #fcd34d; background: #fff; font: inherit; font-weight: 800; padding: 4px 12px; cursor: pointer; color: #78350f; }
.gh-nivele button.activ { background: #f59e0b; border-color: #f59e0b; color: #fff; }
.gh-nivele button small { font-weight: 700; opacity: .8; margin-left: 4px; }
.gh-mici .m-varianta .gh-poza { width: 96px; height: 96px; }
.gh-abt { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; min-height: 52px; }
.gh-abt .gh-poza { width: 48px; height: 48px; background: #fff7d6; border-radius: 14px; padding: 4px; box-shadow: 0 2px 0 #0000001a; }
.gh-abt.mare .gh-poza { width: 72px; height: 72px; }
.gh-ghicitoare { font-size: 1.25rem; line-height: 1.5; font-weight: 800; color: #1e293b; text-align: center; margin: 0; }
.gh-raspuns-scris { min-height: 58px; border: 3px dashed #fbbf24; border-radius: 16px; background: #fffbeb; display: flex; align-items: center; justify-content: center; font-size: 1.7rem; font-weight: 900; letter-spacing: .06em; color: #1d4ed8; padding: 4px 10px; word-break: break-word; }
.gh-raspuns-scris.gol { color: #cbd5e1; font-size: 1.1rem; letter-spacing: 0; }
.gh-raspuns-scris.rau { border-color: #fb923c; background: #fff7ed; }
.gh-variante { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.gh-var { min-height: 64px; border: 0; border-radius: 16px; background: #fff; box-shadow: 0 4px 0 #fcd34d; font: inherit; font-weight: 800; font-size: 1.1rem; color: #1e293b; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 8px; }
.gh-var .gh-poza { width: 40px; height: 40px; flex: none; }
.gh-var.bine { background: #dcfce7; box-shadow: 0 4px 0 #16a34a; }
.gh-var.nu { opacity: .4; }
.gh-var.arata { background: #fef9c3; box-shadow: 0 0 0 4px #f59e0b; }
.gh-taste { display: grid; grid-template-columns: repeat(8, 1fr); gap: 5px; width: min(100%, 520px); margin: 0 auto; }
.gh-tasta { min-height: 48px; border: 0; border-radius: 12px; background: #fff; box-shadow: 0 3px 0 #fdba74; color: #1d4ed8; font-family: inherit; font-weight: 900; font-size: 1.35rem; cursor: pointer; touch-action: manipulation; padding: 0; }
.gh-tasta.semn { color: #db2777; background: #fdf2f8; box-shadow: 0 3px 0 #f9a8d4; }
.gh-tasta.lat { grid-column: span 2; }
.gh-tasta.sterge { color: #475569; }
.gh-tasta:active { transform: translateY(2px); box-shadow: 0 1px 0 #fdba74; }
.gh-gata { text-align: center; display: grid; gap: 8px; justify-items: center; }
.gh-gata .gh-poza { width: 120px; height: 120px; }
.gh-gata b { font-size: 1.4rem; color: #166534; }
.gh-rand { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.gh-progres { height: 10px; border-radius: 999px; background: #fef3c7; overflow: hidden; }
.gh-progres span { display: block; height: 100%; background: #f59e0b; border-radius: 999px; }
.gh-mic { font-size: .9rem; color: #64748b; text-align: center; margin: 0; }
@media (max-width: 430px) { .gh-tasta { min-height: 44px; font-size: 1.15rem; border-radius: 10px; } .gh-ghicitoare { font-size: 1.12rem; } }
/* 🏫 pe tabla clasei: totul mare, de citit din fundul clasei */
.gh-tabla { width: min(100%, 1100px); }
.gh-tabla .gh-ecran { background: #fffbeb; border-radius: 24px; padding: clamp(18px, 3vw, 36px); display: grid; gap: 18px; justify-items: center; min-height: 360px; align-content: center; }
.gh-tabla .gh-nr { font-weight: 800; color: #92400e; font-size: 1.1rem; }
.gh-tabla .gh-ghicitoare { font-size: clamp(1.6rem, 3.2vw, 2.6rem); max-width: 30em; }
.gh-tabla .gh-indiciu { font-size: clamp(1.1rem, 2vw, 1.6rem); color: #b45309; font-weight: 700; margin: 0; }
.gh-tabla .gh-raspuns { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 24px; }
.gh-tabla .gh-raspuns .gh-poza { width: clamp(100px, 11vw, 160px); height: clamp(100px, 11vw, 160px); }
.gh-tabla .gh-raspuns b { font-size: clamp(2rem, 4vw, 3.4rem); color: #166534; }
.gh-tabla .gh-butoane { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
.gh-tabla .gh-butoane .btn { font-size: 1.1rem; min-height: 48px; }
.gh-tabla:fullscreen { background: #fffbeb; padding: 24px; width: 100%; overflow: auto; }
`));
}

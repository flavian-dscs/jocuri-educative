// 📺 Desene cu Kooli: lista episoadelor (cu treapta de vârstă) și playerul „🎭 Teatrul lui Kooli”, pe tot ecranul.
// Se încarcă doar la apăsarea butonului (import dinamic din aplicația de acasă și din /mici); apare doar cu comutatorul
// DESENE pornit (server/produse.js). După un episod nu pornește singur următorul: Kooli propune o joacă fără ecran.
import { h } from '../ui.js';
import { episoadePentru, fisierEpisod } from './catalog.mjs';
import { compileaza, stareLa } from './scena.mjs';
import { deseneazaCadru } from './cadru.mjs';

function stil() {
  if (document.querySelector('link[data-teatru]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/teatru.css', 'data-teatru': '1' }));
}

/**
 * opt: { varsta (copilul, ani; null = toate), inapoi(), laPornit(id), laFinal(id), auto, inregistrare,
 *        insigna (un element mic, ex. ⏱️ minutele rămase, ținut în colțul de sus pe tot parcursul) }.
 * Întoarce { inchide() }.
 */
export function deschideDesene(opt = {}) {
  stil();
  const acoperire = h('div', { class: 'tk-acoperire', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Desene cu Kooli' });
  // ecranele (lista, playerul) se schimbă în `continut`; insigna rămâne mereu în colț
  const continut = h('div', { class: 'tk-continut' });
  acoperire.append(continut, opt.insigna ? h('div', { class: 'tk-insigna' }, opt.insigna) : '');
  document.body.append(acoperire);
  let player = null;
  const inchide = () => { player?.opreste(); player = null; acoperire.remove(); };
  const iesi = () => { inchide(); opt.inapoi?.(); };
  const q = new URLSearchParams(location.search);
  const inregistrare = opt.inregistrare ?? (q.get('inregistrare') === '1' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname));

  function lista() {
    player?.opreste();
    player = null;
    const eps = episoadePentru(opt.varsta ?? null);
    const potrivit = (e) => opt.varsta == null || (opt.varsta >= e.varsta[0] && opt.varsta <= e.varsta[1]);
    continut.replaceChildren(h('div', { class: 'tk-lista' },
      h('div', { class: 'tk-lista-sus' },
        h('button', { class: 'tk-inapoi', type: 'button', 'aria-label': 'Înapoi', onclick: iesi }, '←'),
        h('h1', {}, '📺 Desene cu Kooli')),
      h('div', { class: 'tk-episoade' }, ...eps.map((e) => {
        const c = h('canvas', { width: 320, height: 180, 'aria-hidden': 'true' });
        miniaturaEpisod(e.id, c);
        return h('button', { class: `tk-ep ${potrivit(e) && opt.varsta != null ? 'potrivit' : ''}`, type: 'button', 'aria-label': `${e.titlu}, ${e.varsta[0]}–${e.varsta[1]} ani`, onclick: () => deschide(e.id) },
          c, h('span', { class: `tk-varsta ${e.varsta[0] >= 6 ? 'mare' : ''}` }, `${e.varsta[0]}–${e.varsta[1]} ani`), h('b', {}, e.titlu), h('small', {}, `${e.serie} · ${e.minute} minute`));
      })),
      h('p', { class: 'tk-nota' }, 'Vocile personajelor vin în curând; până atunci, gura lor se mișcă după cuvinte, iar replicile apar scrise dedesubt, ca să le citiți împreună.')));
  }
  async function deschide(id) {
    continut.replaceChildren(h('div', { class: 'tk-lista' }, h('p', {}, 'Se încarcă…')));
    try {
      const { pornestePlayer } = await import('./player.js');
      opt.laPornit?.(id);
      player = await pornestePlayer(continut, { id, auto: opt.auto, inregistrare, inapoi: lista, laFinal: () => opt.laFinal?.(id) });
      } catch (e) {
      console.warn('Teatrul lui Kooli:', e.gresit || e);
      continut.replaceChildren(h('div', { class: 'tk-lista' }, h('p', {}, 'Desenul nu s-a putut deschide. Verifică internetul și încearcă din nou.'), h('button', { class: 'tk-inapoi', type: 'button', onclick: lista }, '←')));
    }
  }
  if (opt.episod) deschide(opt.episod);
  else lista();
  return { inchide, deschide };
}

/** Un cadru din episod, pe miniatura din listă (desenat din date, fără imagini). */
async function miniaturaEpisod(id, canvas) {
  try {
    const ep = await (await fetch(fisierEpisod(id))).json();
    const tl = compileaza(ep);
    const s = stareLa(tl, ep.miniatura ?? tl.scene[1]?.t0 + 4);
    deseneazaCadru(canvas.getContext('2d'), s, canvas.width, canvas.height, { tt: 1 });
  } catch { /* rămâne fundalul albastru */ }
}

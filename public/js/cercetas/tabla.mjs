// 🏕️ Cercetaș la clasă (tabla, școala): învățătorul alege nivelul și tema; fișele și clipul se văd mare pe tablă, apoi
// mini-testul se face cu toată clasa (învățătorul atinge răspunsul spus de elevi, se vede răspunsul bun).
// Nu se salvează nimic despre elevi. „Cercetașul de weekend” e ideea de trimis acasă.
import * as U from './ui.mjs';
import { SPUNE } from './texte.mjs';

export async function cercetasTabla(loc, { niveluri, nivel }) {
  U.stil();
  U.pozaInBula('/img/mascote/kooli-192.webp');
  if (!document.getElementById('cs-tabla-stil')) {
    document.head.append(U.el('style', { id: 'cs-tabla-stil' }, `
.cs-tabla .cs { width: min(100%, 1100px); }
.cs-tabla.ecran { position: fixed; inset: 0; z-index: 900; background: #f6fbf3; overflow: auto; padding: 18px; }
.cs-tabla.ecran .cs-fisa .cs-desen { max-height: 62vh; }
.cs-tabla.ecran .cs-fisa { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); align-items: center; }
.cs-tabla.ecran .cs-fisa p { font-size: 1.5rem; } .cs-tabla.ecran .cs-fisa h3 { font-size: 1.8rem; }
.cs-tabla.ecran .cs-q h3 { font-size: 1.8rem; } .cs-tabla.ecran .cs-var button { font-size: 1.35rem; }
.cs-tabla.ecran .cs-scena { aspect-ratio: 4 / 3; height: 58vh; width: auto; max-width: 100%; margin: 0 auto; } .cs-tabla.ecran .cs-bula { font-size: 1.4rem; }
.cs-tabla .cs-sus { display: flex; gap: 8px; justify-content: space-between; align-items: center; flex-wrap: wrap; margin-bottom: 10px; }`));
  }
  if (!niveluri.includes(nivel)) nivel = niveluri[niveluri.length - 1];
  const propriu = nivel; // nivelul clasei: „⭐ clasa voastră”
  const cutie = U.el('div', { class: 'cs-tabla' });
  const zona = U.el('div');
  const ecran = U.el('button', { type: 'button', class: 'cs-btn alb', onclick: () => comutaEcran() }, '⛶ Ecran întreg');
  const titlu = U.el('b');
  const inapoi = U.el('button', { type: 'button', class: 'cs-btn alb', hidden: true, onclick: () => lista() }, '← Temele');
  cutie.append(U.el('div', { class: 'cs-sus' }, inapoi, titlu, ecran), zona);
  loc.replaceChildren(cutie);

  function comutaEcran() {
    const da = !cutie.classList.contains('ecran');
    cutie.classList.toggle('ecran', da);
    ecran.textContent = da ? '✕ Ieși din ecranul întreg' : '⛶ Ecran întreg';
    try { if (da) document.documentElement.requestFullscreen?.(); else if (document.fullscreenElement) document.exitFullscreen?.(); } catch { /* nimic */ }
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && cutie.classList.contains('ecran')) comutaEcran(); });

  async function lista() {
    U.taci();
    inapoi.hidden = true;
    titlu.textContent = '🏕️ Alegeți o temă';
    const D = await U.nivelDate(nivel);
    zona.replaceChildren(U.el('div', { class: 'cs' },
      U.bula(SPUNE.tabla, { vorbeste: false }).nod,
      U.niveluriBtn(niveluri, nivel, (n) => ((nivel = n), lista()), { propriu, cui: 'clasa voastră' }),
      U.listaTeme(D.TEME, { alege: (t) => parcurs(t) }),
      U.weekendCard(D.WEEKEND, { nivel }),
      U.el('p', { class: 'cs-parinte' }, 'Ideea de weekend se poate trimite familiilor. Nu se salvează nimic despre elevi.')));
  }

  function parcurs(t) {
    inapoi.hidden = false;
    titlu.textContent = `🏕️ ${t.titlu}`;
    U.fise(zona, t, { laGata: () => U.clip(zona, t.clip, { laGata: () => U.quiz(zona, t, { laGata: (r) => final(t, r) }) }) });
  }

  function final(t, r) {
    const corecte = r.filter((x, i) => x === t.quiz[i].c).length;
    const nota = { corecte, total: t.quiz.length, insigna: true };
    U.rezultat(zona, t, nota, { alta: lista, reia: () => parcurs(t) });
  }

  await lista();
}

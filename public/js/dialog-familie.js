// 💬 Ferestrele aplicației de acasă, în locul celor ale browserului (alert / confirm / prompt; testarea E-07):
// arată ca restul aplicației, au butoane mari (degete de copil, telefon ținut drept) și nu opresc pagina.
//   anunta(text)            → un mesaj cu „Am înțeles” (Promise care se termină la închidere)
//   intreaba(text, opt)     → Promise<boolean> (Da / Nu; Escape sau atingerea pe lângă = Nu)
//   cere(text, opt)         → Promise<string | null> (un câmp de scris; Anulează = null)
import { h } from './ui.js';

let stil = false;
function puneStil() {
  if (stil) return;
  stil = true;
  document.head.append(Object.assign(document.createElement('style'), {
    textContent: `.fd-strat{position:fixed;inset:0;z-index:2147483600;background:rgba(20,16,50,.55);display:grid;place-items:center;padding:16px;animation:fd-apare .15s ease-out}
.fd-cutie{background:#fff;color:#1e2a4a;border-radius:22px;padding:20px 18px 16px;width:min(100%,420px);max-height:calc(100vh - 32px);overflow:auto;box-shadow:0 16px 48px rgba(0,0,0,.3);display:grid;gap:12px;font:inherit}
.fd-cutie h2{margin:0;font-size:1.15rem}
.fd-text{margin:0;white-space:pre-line;line-height:1.45;font-size:1.02rem}
.fd-cutie input{font:inherit;font-size:1.05rem;padding:12px;border:2px solid #cfd6e4;border-radius:12px;width:100%;box-sizing:border-box}
.fd-cutie input:focus{outline:none;border-color:#2563c9}
.fd-butoane{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}
.fd-butoane button{flex:1 1 140px;min-height:48px;border:0;border-radius:14px;padding:10px 14px;font:inherit;font-weight:800;font-size:1rem;cursor:pointer}
.fd-da{background:#2563c9;color:#fff}
.fd-da.pericol{background:#d93838}
.fd-nu{background:#eef1f7;color:#1e2a4a}
.fd-butoane button:focus-visible{outline:3px solid #f5a524;outline-offset:2px}
@keyframes fd-apare{from{opacity:0}to{opacity:1}}`,
  }));
}

function fereastra({ text, titlu = null, da = 'Am înțeles', nu = null, pericol = false, camp = null }) {
  puneStil();
  return new Promise((gata) => {
    const input = camp ? h('input', { type: 'text', autocomplete: 'off', placeholder: camp.placeholder || '', 'aria-label': camp.eticheta || titlu || 'Răspuns' }) : null;
    let inchis = false;
    const inainte = document.activeElement;
    const inchide = (rez) => {
      if (inchis) return;
      inchis = true;
      removeEventListener('keydown', taste, true);
      strat.remove();
      try {
        inainte?.focus?.({ preventScroll: true });
      } catch {}
      gata(rez);
    };
    const anulat = camp ? null : nu ? false : undefined;
    const bDa = h('button', { type: 'button', class: `fd-da${pericol ? ' pericol' : ''}`, onclick: () => inchide(camp ? input.value : nu ? true : undefined) }, da);
    const bNu = nu ? h('button', { type: 'button', class: 'fd-nu', onclick: () => inchide(anulat) }, nu) : null;
    const cutie = h('div', { class: 'fd-cutie', role: nu ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-label': titlu || text.slice(0, 80) },
      titlu ? h('h2', {}, titlu) : null,
      h('p', { class: 'fd-text' }, text),
      input,
      h('div', { class: 'fd-butoane' }, bNu, bDa));
    const strat = h('div', { class: 'fd-strat', onclick: (e) => e.target === strat && inchide(anulat) }, cutie);
    function taste(e) {
      if (e.key === 'Escape') (e.preventDefault(), e.stopPropagation(), inchide(anulat));
      else if (e.key === 'Enter' && input && document.activeElement === input) (e.preventDefault(), inchide(input.value));
    }
    addEventListener('keydown', taste, true);
    // în modul ecran întreg se vede doar elementul pus pe tot ecranul: fereastra trebuie să fie în el
    (document.fullscreenElement || document.body).append(strat);
    (input || (nu && !pericol ? bDa : bNu || bDa)).focus({ preventScroll: true });
  });
}

/** Un mesaj simplu, cu „Am înțeles”. */
export const anunta = (text, { titlu = null, buton = 'Am înțeles' } = {}) => fereastra({ text: String(text ?? ''), titlu, da: buton });
/** O întrebare cu Da / Nu: true doar dacă s-a apăsat „da”. */
export const intreaba = (text, { titlu = null, da = 'Da', nu = 'Nu', pericol = false } = {}) => fereastra({ text: String(text ?? ''), titlu, da, nu, pericol });
/** Un câmp de scris: textul scris sau null (Anulează). */
export const cere = (text, { titlu = null, da = 'Confirm', nu = 'Anulează', placeholder = '', pericol = false } = {}) =>
  fereastra({ text: String(text ?? ''), titlu, da, nu, pericol, camp: { placeholder } });

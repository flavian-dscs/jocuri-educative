// 📣 „De unde ați aflat de noi?” (opțional, o atingere) și codurile UTM ținute de public/js/utm.js în sessionStorage.
// Se trimit doar odată cu crearea contului (server/sursa-cont.js); fără cookie, fără Pixel, fără Analytics.
import { h } from './ui.js';

const CHEIE_UTM = 'skp_utm';
const CHEIE_GOOGLE = 'skp_sursa_google';

// aceleași chei ca AFLAT din server/sursa-cont.js
const OPTIUNI = {
  familie: [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['google', 'Google'], ['invatatoare', 'De la învățătoare / educatoare'], ['parinte', 'De la alt părinte'], ['scoala', 'De la școală / grădiniță'], ['altul', 'Altceva']],
  scoala: [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['google', 'Google'], ['coleg', 'De la un coleg'], ['inspectorat', 'Inspectorat / CCD'], ['scoala', 'De la școală / grădiniță'], ['altul', 'Altceva']],
};

const citeste = (k) => {
  try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch { return null; }
};

/** Codurile UTM ale filei (sau {}), pentru corpul cererii de creare a contului. */
export const utmSalvat = () => citeste(CHEIE_UTM) || {};

/** După ce contul s-a făcut: nu mai trimitem nimic a doua oară. */
export function uitaSursa() {
  try { sessionStorage.removeItem(CHEIE_UTM); sessionStorage.removeItem(CHEIE_GOOGLE); } catch {}
}

let stilPus = false;
function stil() {
  if (stilPus) return;
  stilPus = true;
  document.head.append(h('style', {}, `
.de-unde { border: 0; margin: 14px 0 6px; padding: 0; min-width: 0; }
.de-unde legend { font-weight: 700; font-size: .95rem; margin-bottom: 8px; padding: 0; }
.de-unde legend small { font-weight: 400; opacity: .7; }
.de-unde-opt { display: flex; flex-wrap: wrap; gap: 6px; }
.de-unde-opt button { font: inherit; font-size: .88rem; line-height: 1.2; min-height: 36px; padding: 7px 12px; border-radius: 999px; border: 1.5px solid #c9d3e6; background: #fff; color: #1e2a4a; cursor: pointer; }
.de-unde-opt button[aria-pressed="true"] { background: #2563c9; border-color: #2563c9; color: #fff; }
.de-unde input { margin-top: 8px; width: 100%; box-sizing: border-box; }
`));
}

/**
 * Întrebarea „De unde ați aflat de noi?”: butoane (o atingere; a doua atingere anulează), „Altceva” deschide un câmp scurt.
 * tip: 'familie' | 'scoala'. Întoarce { el, valoare() } — valoare(): { utm_source, …, aflat, aflat_text }.
 */
export function intrebareDeUnde(tip = 'familie') {
  stil();
  let ales = null;
  const text = h('input', { type: 'text', maxLength: 80, placeholder: 'Scrieți pe scurt (opțional)', 'aria-label': 'De unde ați aflat de noi: altceva', hidden: true });
  const butoane = (OPTIUNI[tip] || OPTIUNI.familie).map(([cheie, nume]) => {
    const b = h('button', { type: 'button', 'aria-pressed': 'false', 'data-aflat': cheie }, nume);
    b.onclick = () => {
      ales = ales === cheie ? null : cheie;
      for (const x of butoane) x.setAttribute('aria-pressed', String(x.dataset.aflat === ales));
      text.hidden = ales !== 'altul';
      if (ales === 'altul') text.focus();
    };
    return b;
  });
  const el = h('fieldset', { class: 'de-unde' },
    h('legend', {}, 'De unde ați aflat de noi? ', h('small', {}, '(opțional)')),
    h('div', { class: 'de-unde-opt' }, ...butoane),
    text);
  return {
    el,
    valoare: () => ({ ...utmSalvat(), ...(ales ? { aflat: ales } : {}), ...(ales === 'altul' && text.value.trim() ? { aflat_text: text.value.trim().slice(0, 80) } : {}) }),
  };
}

/** Contul de familie cu Google: ținem răspunsul în filă până la întoarcerea de la Google. */
export function tineMinteGoogle(sursa) {
  try { sessionStorage.setItem(CHEIE_GOOGLE, JSON.stringify(sursa || {})); } catch {}
}

/** După întoarcerea de la Google (părintele e în cont): trimite o dată sursa ținută minte. */
export async function trimiteDupaGoogle(post) {
  const s = citeste(CHEIE_GOOGLE);
  if (!s) return;
  uitaSursa();
  if (Object.keys(s).length) await post(s).catch(() => {});
}

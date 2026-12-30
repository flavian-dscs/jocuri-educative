// 🌐 Traducerea ecranului (se încarcă doar când limba aleasă nu e româna; pornit de /js/limba/start.js).
// Aduce dicționarul limbii (/js/limba/<cod>.json), traduce ce e deja pe pagină și apoi, cu un MutationObserver, tot ce
// apare nou: textele, atributele placeholder / title / aria-label / alt, valoarea butoanelor <input>, titlul paginii,
// mesajele alert / confirm / prompt. Ce nu e în dicționar rămâne în română (nimic nu se strică).
// NU se traduc: <script>, <style>, <textarea>, <code>, ce se scrie (contenteditable, valorile câmpurilor) și tot ce e
// sub un element cu data-fara-traducere sau translate="no" (numele copiilor și ale claselor, mesajele scrise de oameni, chatul).
import { compileaza, traduce } from './potrivire.mjs';

const ATRIBUTE = ['placeholder', 'title', 'aria-label', 'alt'];
const SARI = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT', 'TEMPLATE', 'style', 'script']);
// (translate="no" e marcajul standard HTML, folosit unde contează fiecare octet: portalul centrelor)
const OPRIT = '[data-fara-traducere],[translate="no"],[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"]';
// (după atribut, nu cu isContentEditable: acela cere browserului să recalculeze stilurile la fiecare element)
const editabil = (x) => x.hasAttribute('contenteditable') && x.getAttribute('contenteditable') !== 'false';

let C = null;
// ce am scris noi: nodul → textul tradus (dacă textul s-a schimbat între timp, e scris de aplicație și îl traducem iar)
const scrise = new WeakMap();
const scriseAtr = new WeakMap(); // elementul → { atribut: valoarea scrisă de noi }

const tr = (s) => (C ? traduce(C, s) : null);

function text(n) {
  const v = n.data;
  if (!v || v.length > 2000 || scrise.get(n) === v) return;
  const t = tr(v);
  if (t != null && t !== v) {
    scrise.set(n, t);
    n.data = t;
  }
}
function atribute(el) {
  for (const a of ATRIBUTE) {
    const v = el.getAttribute(a);
    if (!v || scriseAtr.get(el)?.[a] === v) continue;
    const t = tr(v);
    if (t != null && t !== v) {
      el.setAttribute(a, t);
      const s = scriseAtr.get(el);
      if (s) s[a] = t;
      else scriseAtr.set(el, { [a]: t });
    }
  }
  if (el.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type) && el.value) {
    const t = tr(el.value);
    if (t != null && t !== el.value) el.value = t;
  }
}
const oprit = (el) => !el || SARI.has(el.tagName) || (el.closest && el.closest(OPRIT));

/** Traduce un nod și tot ce e sub el. */
function nod(n) {
  if (n.nodeType === 3) {
    if (!oprit(n.parentElement)) text(n);
    return;
  }
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (n.nodeType === 1 && oprit(n)) return;
  if (n.nodeType === 1) atribute(n);
  const w = document.createTreeWalker(n, 5 /* elemente și texte */, {
    acceptNode: (x) => (x.nodeType === 3 ? 1 : SARI.has(x.tagName) || x.hasAttribute('data-fara-traducere') || x.getAttribute('translate') === 'no' || editabil(x) ? 2 /* respinge tot sub el */ : 1),
  });
  for (let x = w.nextNode(); x; x = w.nextNode()) {
    if (x.nodeType === 3) text(x);
    else if (x.attributes.length) atribute(x);
  }
}

function porneste(dict) {
  C = compileaza(dict);
  nod(document.documentElement);
  const obs = new MutationObserver((lista) => {
    for (const m of lista) {
      if (m.type === 'childList') for (const n of m.addedNodes) nod(n);
      else if (m.type === 'characterData') { if (!oprit(m.target.parentElement)) text(m.target); }
      else if (m.target.nodeType === 1 && !oprit(m.target)) atribute(m.target);
    }
    obs.takeRecords(); // schimbările făcute chiar acum de noi nu se mai traduc a doua oară
  });
  obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...ATRIBUTE, 'value'] });
  // ferestrele browserului (alert / confirm / prompt): mesajul tradus, pe rând cu rând dacă e nevoie
  const linii = (s) => (s == null ? s : tr(String(s)) ?? String(s).split('\n').map((r) => tr(r) ?? r).join('\n'));
  for (const f of ['alert', 'confirm', 'prompt']) {
    const vechi = window[f];
    window[f] = function (mesaj, ...rest) { return vechi.call(window, linii(mesaj), ...rest); };
  }
}

/** Traducerea unui text, pentru codul care are nevoie de ea direct (de exemplu textul rostit sau un canvas). */
export const t = (s) => tr(s) ?? s;

export async function pornesteLimba(cod) {
  try {
    const r = await fetch(`/js/limba/${cod}.json`);
    if (!r.ok) throw new Error(String(r.status));
    porneste(await r.json());
    window.Limba && (window.Limba.t = t);
  } finally {
    document.documentElement.classList.remove('limba-asteapta');
  }
}

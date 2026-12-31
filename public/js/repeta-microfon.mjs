// 🎤 „Repetă după mine”: copilul spune cuvântul străin la microfon și îi spunem dacă l-a pronunțat bine.
//
// SIGURANȚA COPIILOR (obligatoriu):
// - vocea copilului NU se înregistrează, NU se salvează și NU se trimite nicăieri: nici la serverul nostru, nici
//   la altcineva. Folosim recunoașterea vocii din browser DOAR pe dispozitiv (Web Speech API cu processLocally = true;
//   în versiunile mai vechi ale Chrome: mode = 'ondevice-only').
// - dacă browserul nu știe recunoașterea pe dispozitiv (sau nu are limba), butonul NU apare: nu folosim niciodată
//   recunoașterea online, care trimite sunetul la servere externe.
// - microfonul pornește doar când copilul apasă butonul și se oprește singur după câteva secunde.
// Comparația (îngăduitoare) e în pronuntie.mjs.
import { LIMBI, LIMBA_VOCE, MAX_INCERCARI, verifica, mesaj } from './pronuntie.mjs';

const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;
const ASCULTA_MS = 5000;

/** Ce fel de recunoaștere pe dispozitiv are browserul: 'nou' (processLocally), 'vechi' (mode) sau null (deloc). */
export function felLocal(R = SR) {
  if (!R || !R.prototype) return null;
  if ('processLocally' in R.prototype && typeof R.available === 'function') return 'nou';
  if ('mode' in R.prototype && typeof R.availableOnDevice === 'function') return 'vechi';
  return null;
}
/** Microfonul se poate folosi acum? (pagină sigură, browser cu recunoaștere pe dispozitiv) */
export const existaMicrofon = () => !!felLocal() && globalThis.isSecureContext !== false && !!globalThis.navigator?.mediaDevices;

const stari = new Map(); // lang → Promise<'available'|'downloadable'|'downloading'|'unavailable'>
// 🛡️ Pe unele browsere, întrebarea „ai limba pe dispozitiv?” a închis cu totul fila (văzut în testarea dinaintea
// lansării, în Chromium fără ecran). Ca să nu se repete la fiecare lecție: înainte de întrebare punem un semn, după
// răspuns îl scoatem. Dacă fila a căzut între timp, semnul rămâne, iar data viitoare nu mai întrebăm deloc (butonul
// nu apare pe acel dispozitiv). Și nu așteptăm la nesfârșit un răspuns: după 4 s socotim că nu merge.
const SEMN = 'je:microfon-verificare';
const PICAT = 'je:microfon-picat';
const citeste = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const scrieCheie = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
if (citeste(SEMN)) {
  scrieCheie(PICAT, '1'); // ultima verificare nu s-a mai terminat: fila a căzut
  scrieCheie(SEMN, null);
}
// închiderea obișnuită a paginii în timpul verificării nu e o cădere
globalThis.addEventListener?.('pagehide', () => scrieCheie(SEMN, null));
function stareLimba(lang) {
  const fel = felLocal();
  if (!fel || citeste(PICAT)) return Promise.resolve('unavailable');
  if (!stari.has(lang))
    stari.set(lang, (async () => {
      scrieCheie(SEMN, lang);
      try {
        const intrebare = fel === 'nou' ? SR.available({ langs: [lang], processLocally: true }) : SR.availableOnDevice(lang);
        return String(await Promise.race([intrebare, new Promise((r) => setTimeout(() => r('unavailable'), 4000))]));
      } catch {
        return 'unavailable';
      } finally {
        scrieCheie(SEMN, null);
      }
    })());
  return stari.get(lang);
}

/** Are dispozitivul limba pentru recunoașterea DOAR pe dispozitiv? ('available' | 'downloadable' | … | 'unavailable').
 *  O folosește și 📖 Citesc cu voce tare (citire-voce.js), pentru limba română. */
export const stareLimbaLocala = (lang) => stareLimba(lang);

/**
 * Starea pe acest dispozitiv pentru o materie (engleza, franceza, germana, spaniola, italiana):
 * { lang, stare: 'gata' | 'descarca' | 'nu' }. „descarca” = dispozitivul poate aduce limba (o singură dată).
 */
export async function stareDispozitiv(materie) {
  const langs = LIMBI[materie];
  if (!langs || !existaMicrofon()) return { lang: null, stare: 'nu' };
  let descarca = null;
  for (const lang of langs) {
    const s = await stareLimba(lang);
    if (s === 'available') return { lang, stare: 'gata' };
    if ((s === 'downloadable' || s === 'downloading') && !descarca) descarca = lang;
  }
  return descarca ? { lang: descarca, stare: 'descarca' } : { lang: null, stare: 'nu' };
}

/** Aduce pe dispozitiv limba pentru recunoaștere (doar modelul limbii; nu trimite nimic din vocea copilului). */
async function instaleaza(lang) {
  const fel = felLocal();
  try {
    const ok = fel === 'nou' ? await SR.install({ langs: [lang], processLocally: true }) : await SR.installOnDevice(lang);
    stari.delete(lang);
    return ok !== false;
  } catch {
    return false;
  }
}

/**
 * Ascultă o dată (cel mult ASCULTA_MS) și întoarce variantele auzite. Recunoașterea e DOAR pe dispozitiv:
 * dacă browserul nu acceptă asta, nu pornește deloc (eroare 'fara-local').
 */
export function asculta(lang, ms = ASCULTA_MS) {
  return new Promise((ok, nu) => {
    const fel = felLocal();
    if (!fel) return nu(new Error('fara-local'));
    const r = new SR();
    if (fel === 'nou') r.processLocally = true;
    else r.mode = 'ondevice-only';
    // dacă setarea nu „s-a prins”, nu ascultăm (altfel sunetul ar putea pleca la un server)
    if ((fel === 'nou' && r.processLocally !== true) || (fel === 'vechi' && r.mode !== 'ondevice-only')) return nu(new Error('fara-local'));
    r.lang = lang;
    r.continuous = false;
    r.interimResults = false;
    r.maxAlternatives = 5;
    const auzite = [];
    let gata = false;
    const termina = (err) => {
      if (gata) return;
      gata = true;
      clearTimeout(ceas);
      try {
        r.abort();
      } catch {}
      err ? nu(err) : ok(auzite);
    };
    r.onresult = (e) => {
      for (const rez of e.results) for (const alt of rez) if (alt?.transcript) auzite.push(alt.transcript);
      termina();
    };
    r.onerror = (e) => termina(e.error === 'no-speech' || e.error === 'aborted' ? null : new Error(e.error || 'eroare'));
    r.onend = () => termina();
    const ceas = setTimeout(() => {
      try {
        r.stop();
      } catch {}
      setTimeout(() => termina(), 800);
    }, ms);
    try {
      r.start();
    } catch (e) {
      termina(e);
    }
  });
}

let stilPus = false;
function stil() {
  if (stilPus || typeof document === 'undefined') return;
  stilPus = true;
  const s = document.createElement('style');
  s.textContent = `
.repeta{font-size:1.1rem;margin:12px auto 4px;padding:12px 14px;border-radius:16px;background:#eef6ff;border:2px dashed #93c5fd;text-align:center;max-width:460px}
.repeta .r-cuv{font-size:1.25em;font-weight:800;color:#1e3a8a;margin:2px 0 8px}
.repeta .r-btn{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.repeta button{font:inherit;font-weight:800;border:0;border-radius:14px;padding:10px 16px;cursor:pointer;background:#2563eb;color:#fff}
.repeta button.alb{background:#fff;color:#1d4ed8;border:2px solid #bfdbfe}
.repeta button:disabled{opacity:.55;cursor:default}
.repeta .r-mesaj{min-height:1.4em;margin-top:8px;font-weight:700}
.repeta .r-mesaj.bine{color:#15803d}.repeta .r-mesaj.aproape{color:#b45309}
.repeta.asculta{border-style:solid;border-color:#ef4444;background:#fff1f2}
.repeta .r-ascult{color:#b91c1c;animation:repeta-puls 1s infinite}
@keyframes repeta-puls{50%{opacity:.4}}
.repeta .r-mic{font-size:.8em;color:#64748b;margin-top:6px}`;
  document.head.append(s);
}
const nod = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) k === 'class' ? (e.className = v) : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v);
  e.append(...copii.flat().filter((x) => x != null));
  return e;
};

/**
 * Panoul „🎤 Spune și tu” pentru un cuvânt străin. Întoarce elementul (gol și ascuns până aflăm dacă dispozitivul
 * poate asculta local; dacă nu poate, rămâne ascuns). Nu schimbă nimic la scor: e doar exercițiu.
 * o: { cuvant, materie, spune(text, lang): Promise (citește cuvântul cu vocea înregistrată),
 *      laAfisare() (panoul s-a arătat: de ex. cuvântul e rostit o dată), laGata(rezultat) }
 */
export function panouRepeta(o) {
  stil();
  const loc = nod('div', { class: 'repeta', hidden: '', role: 'group', 'aria-label': 'Repetă după mine' });
  stareDispozitiv(o.materie).then(({ lang, stare }) => {
    if (stare === 'nu') return; // nu merge pe acest dispozitiv: nu arătăm nimic
    construieste(loc, o, lang, stare);
    loc.hidden = false;
    o.laAfisare?.();
  });
  return loc;
}

function construieste(loc, o, lang, stare) {
  let incercari = 0;
  let terminat = false;
  const mesajEl = nod('div', { class: 'r-mesaj', role: 'status', 'aria-live': 'polite' });
  const asculta1 = nod('button', { type: 'button', onclick: () => apasa() }, '🎤 Spune și tu');
  const auzi = nod('button', { type: 'button', class: 'alb', onclick: () => o.spune?.(o.cuvant, LIMBA_VOCE[o.materie]) }, '🔊 Ascultă');
  const scrie = (t, cls = '') => ((mesajEl.textContent = t), (mesajEl.className = `r-mesaj ${cls}`));
  loc.append(
    nod('div', { class: 'r-titlu' }, '🎤 Repetă după mine'),
    nod('div', { class: 'r-cuv', lang }, o.cuvant),
    nod('div', { class: 'r-btn' }, auzi, asculta1),
    mesajEl,
    nod('div', { class: 'r-mic' }, '🔒 Vocea ta nu se înregistrează și nu pleacă de pe acest dispozitiv.'),
  );
  const gata = (rez) => {
    terminat = true;
    asculta1.disabled = true;
    o.laGata?.(rez);
  };
  async function apasa() {
    if (terminat || asculta1.disabled) return;
    asculta1.disabled = true;
    if (stare === 'descarca') {
      scrie('Pregătesc microfonul pe acest dispozitiv… ⏳');
      const ok = await instaleaza(lang);
      if (!ok) {
        scrie('Pe acest dispozitiv nu merge încă.');
        return;
      }
      stare = 'gata';
      asculta1.disabled = false;
      return scrie('Gata! Apasă 🎤 și spune cuvântul.');
    }
    loc.classList.add('asculta');
    scrie('');
    mesajEl.append(nod('span', { class: 'r-ascult' }, '🎤 Te ascult…'));
    let auzite;
    try {
      auzite = await asculta(lang);
    } catch (e) {
      loc.classList.remove('asculta');
      asculta1.disabled = false;
      const m = String(e?.message || '');
      if (m === 'not-allowed' || m === 'service-not-allowed') return scrie('Ca să te aud, cere-i unui părinte să dea voie la microfon.');
      if (m === 'fara-local' || m === 'language-not-supported') {
        asculta1.disabled = true;
        return scrie('Pe acest dispozitiv nu merge încă.');
      }
      return scrie('Nu te-am auzit. Mai încearcă! 🎤');
    }
    loc.classList.remove('asculta');
    const r = verifica(auzite, o.cuvant, lang);
    if (r.rezultat === 'liniste') {
      asculta1.disabled = false;
      return scrie(mesaj('liniste'));
    }
    incercari++;
    scrie(mesaj(r.rezultat, incercari), r.rezultat === 'bine' ? 'bine' : 'aproape');
    if (r.rezultat === 'bine' || incercari >= MAX_INCERCARI) return gata(r.rezultat);
    asculta1.disabled = false;
    asculta1.textContent = `🎤 Încă o dată (${incercari}/${MAX_INCERCARI})`;
  }
}

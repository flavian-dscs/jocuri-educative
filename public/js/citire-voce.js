// 📖 „Citesc cu voce tare” (pilot acasă, 6–10 ani): copilul alege o carte din bibliotecă și o citește cu voce tare;
// recunoașterea vocii (a browserului / telefonului) luminează cu verde cuvintele citite. La cuvintele sărite sau
// citite altfel: un semn blând și „🔁 Mai încearcă” (niciodată „greșit” cu roșu).
//
// CONFIDENȚIALITATEA (obligatoriu):
// - nu înregistrăm nimic: fără MediaRecorder, fără fișiere; vocea nu ajunge la serverul nostru și nici textul auzit;
//   la server trimitem DOAR numerele de la finalul cărții (cartea, cuvintele, câte citite, secundele);
// - butonul apare doar dacă părintele l-a pornit în zona lui (cu explicația despre serviciul de recunoaștere);
// - unde dispozitivul știe să asculte direct pe dispozitiv (Chrome nou pe calculator, cu limba română adusă), ascultăm
//   doar acolo; altfel folosim serviciul browserului (pe Android și în Chrome sunetul poate ajunge la Google, pe
//   iPhone la Apple), lucru spus părintelui înainte de pornire;
// - fără recunoașterea vocii (Firefox, unele iPhone-uri): „Pe acest telefon nu merge încă” și cititul obișnuit;
// - vocea dispozitivului (speechSynthesis) NU se folosește: „🔊 Ascultă” apare doar dacă există deja înregistrarea.
import { h, alCui } from './ui.js';
import * as Pot from './citire-voce-potrivire.mjs';
import { cartiClasa, DIFICULTATI } from './carti/index.js';

const LANG = 'ro-RO';
const MAX_PAGINA_MS = 90000; // o pagină: cel mult un minut și jumătate de ascultat
const LINISTE_MS = 7000; // după atâta liniște, socotim pagina citită
const CUVANT_MS = 5000; // „🔁 Mai încearcă” la un singur cuvânt
const CLASE = { 0: 'CP', 1: 'clasa I', 2: 'clasa a II-a', 3: 'clasa a III-a', 4: 'clasa a IV-a' };
const DIF_IC = { 1: '🟢', 2: '🔵', 3: '🟣' };
// același reper orientativ ca la proba de citire fluentă a școlii (server/routes/literatie.js); nu sunt norme oficiale
const REPERE = { 1: [25, 45], 2: [50, 70], 3: [70, 90], 4: [85, 110] };

const SR = () => globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;

/**
 * Cum poate asculta ACEST dispozitiv: 'local' (direct pe dispozitiv, nu pleacă nimic), 'browser' (serviciul
 * browserului / telefonului) sau 'nu' (fără recunoașterea vocii).
 */
export async function felAscultare() {
  const R = SR();
  if (!R || globalThis.isSecureContext === false) return 'nu';
  try {
    const M = await import('./repeta-microfon.mjs');
    if (M.felLocal(R) && (await M.stareLimbaLocala(LANG)) === 'available') return 'local';
  } catch {}
  return 'browser';
}

/**
 * Ascultă citirea unei pagini. o: { local, laAuzit(bucati[]), laGata(motiv) } — motiv: 'oprit' | 'liniste' | 'timp' |
 * 'permisiune' | 'internet' | 'nu-merge'. Întoarce { opreste() }. Nu înregistrează nimic: primim doar textul recunoscut,
 * pe care îl ținem în memorie cât e pagina pe ecran.
 */
export function ascultaCitirea(o) {
  const Clasa = SR();
  let oprit = false;
  let r = null;
  let vechi = []; // bucățile din pornirile de dinainte (Chrome se oprește singur după o pauză; repornim)
  let acum = [];
  const inceput = Date.now();
  let ceasLiniste = null;
  const termina = (motiv) => {
    if (oprit) return;
    oprit = true;
    clearTimeout(ceasLiniste);
    clearTimeout(ceasMax);
    try {
      r?.abort();
    } catch {}
    o.laGata?.(motiv);
  };
  const liniste = () => {
    clearTimeout(ceasLiniste);
    ceasLiniste = setTimeout(() => termina('liniste'), LINISTE_MS);
  };
  const ceasMax = setTimeout(() => termina('timp'), MAX_PAGINA_MS);
  function porneste() {
    if (oprit) return;
    if (!Clasa) return termina('nu-merge');
    r = new Clasa();
    if (o.local) {
      if ('processLocally' in r) r.processLocally = true;
      else if ('mode' in r) r.mode = 'ondevice-only';
    }
    r.lang = LANG;
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      acum = Array.from(e.results || [], (rez) => rez?.[0]?.transcript || '').filter(Boolean);
      liniste();
      o.laAuzit?.([...vechi, ...acum]);
    };
    r.onerror = (e) => {
      const er = e?.error || '';
      if (er === 'not-allowed' || er === 'service-not-allowed') termina('permisiune');
      else if (er === 'network') termina('internet');
      else if (er === 'language-not-supported' || er === 'audio-capture') termina('nu-merge');
      // 'no-speech', 'aborted': se reia la onend
    };
    r.onend = () => {
      if (oprit) return;
      vechi = [...vechi, ...acum];
      acum = [];
      if (Date.now() - inceput < MAX_PAGINA_MS) setTimeout(porneste, 150);
      else termina('timp');
    };
    try {
      r.start();
    } catch {
      termina('nu-merge');
    }
  }
  liniste();
  porneste();
  return { opreste: () => termina('oprit') };
}

// ------------------------------------------------------------------ aspectul
let stilPus = false;
function stil() {
  if (stilPus) return;
  stilPus = true;
  document.head.append(Object.assign(document.createElement('style'), {
    textContent: `
.cv{max-width:560px;margin:0 auto}
.cv-sus{display:flex;align-items:center;gap:10px;margin:4px 0 10px}
.cv-sus h1{font-size:1.3rem;margin:0;flex:1}
.cv-kooli{width:56px;height:56px;object-fit:contain;flex:none}
.cv-balon{background:#fff;border:2px solid #dbeafe;border-radius:16px;padding:8px 12px;font-weight:700;color:#1e3a8a;font-size:1rem;position:relative}
.cv-btn{font:inherit;font-weight:800;font-size:1.15rem;border:0;border-radius:18px;padding:14px 18px;min-height:56px;cursor:pointer;background:#2563eb;color:#fff;box-shadow:0 3px 0 #1e40af}
.cv-btn.alb{background:#fff;color:#1d4ed8;border:2px solid #bfdbfe;box-shadow:none}
.cv-btn.verde{background:#16a34a;box-shadow:0 3px 0 #15803d}
.cv-btn.mare{width:100%;font-size:1.3rem;min-height:68px}
.cv-btn:disabled{opacity:.55;cursor:default}
.cv-randuri{display:flex;flex-direction:column;gap:10px;margin-top:12px}
.cv-doua{display:flex;gap:10px;flex-wrap:wrap}.cv-doua>*{flex:1 1 140px}
.cv-clase{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}
.cv-clase button{font:inherit;font-weight:700;border:2px solid #cbd5e1;background:#fff;border-radius:999px;padding:8px 12px;min-height:44px;cursor:pointer}
.cv-clase button.ales{background:#1d4ed8;color:#fff;border-color:#1d4ed8}
.cv-carti{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.cv-carte{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;font:inherit;background:#fff;border:2px solid #e2e8f0;border-radius:18px;padding:12px;min-height:96px;cursor:pointer}
.cv-carte .ic{font-size:2rem;line-height:1}.cv-carte b{font-size:1.05rem}.cv-carte small{color:#64748b}
.cv-carte.citita{border-color:#86efac;background:#f0fdf4}
.cv-pagina{background:#fff;border-radius:22px;padding:16px;box-shadow:0 2px 10px rgba(15,23,42,.08)}
.cv-scena{font-size:2.6rem;text-align:center;letter-spacing:.2em;margin:4px 0 8px}
.cv-nr{color:#64748b;font-weight:700;text-align:center;margin:0 0 6px}
.cv-text{font-size:1.75rem;line-height:1.9;font-weight:700;color:#0f172a;text-align:left;word-spacing:.12em}
.cv-cuv{display:inline-block;border-radius:10px;padding:0 4px;margin:0 1px;transition:background .25s,color .25s}
.cv-cuv.bine,.cv-cuv.reusit{background:#bbf7d0;color:#14532d}
.cv-cuv.aproape{background:#d9f99d;color:#365314}
.cv-cuv.urm{box-shadow:inset 0 -4px 0 #93c5fd}
.cv-cuv.sarit{background:#fff7ed;color:#9a3412;border-bottom:3px dotted #fdba74;cursor:pointer}
.cv-ascult{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:800;color:#1d4ed8;min-height:2em;margin-top:8px;text-align:center}
.cv-ascult.on::before{content:'';width:14px;height:14px;border-radius:50%;background:#ef4444;animation:cv-puls 1s infinite}
@keyframes cv-puls{50%{opacity:.3}}
.cv-mesaj{font-weight:700;text-align:center;margin:10px 0 0;min-height:1.4em}
.cv-mic{font-size:.85rem;color:#64748b;text-align:center;margin-top:10px}
.cv-incearca{margin-top:12px;padding:12px;border:2px dashed #fdba74;border-radius:18px;background:#fffbeb;text-align:center}
.cv-incearca .cv-un{font-size:2rem;font-weight:800;color:#7c2d12;margin:4px 0 10px}
.cv-final{text-align:center}
.cv-final .cv-stele{font-size:3rem;letter-spacing:.15em;margin:6px 0}
.cv-final h2{margin:4px 0}
.cv-p-grafic{display:flex;align-items:flex-end;gap:6px;height:120px;margin:10px 0 4px;padding:0 2px;border-bottom:1px solid #cbd5e1}
.cv-p-zi{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:2px}
.cv-p-bara{width:70%;max-width:34px;background:#257de0;border-radius:4px 4px 0 0;min-height:2px}
.cv-p-bara.gol{background:transparent}
.cv-p-val{font-size:.75rem;color:#191919;font-weight:700}
.cv-p-zile{display:flex;gap:6px;padding:0 2px}.cv-p-zile span{flex:1;text-align:center;font-size:.75rem;color:#666}
.cv-p-tabel{width:100%;border-collapse:collapse;font-size:.85rem;margin-top:8px}
.cv-p-tabel td,.cv-p-tabel th{padding:4px 6px;border-bottom:1px solid #eef2f7;text-align:left}
.cv-p-explic li{margin:4px 0}`,
  }));
}

const kooliImg = (ctx) => (ctx.kooliPoza ? h('img', { class: 'cv-kooli', src: ctx.kooliPoza, alt: 'Kooli' }) : null);
const sus = (ctx, titlu, inapoi, balon) => h('div', { class: 'cv-sus' },
  kooliImg(ctx),
  h('div', { style: { flex: '1' } }, h('h1', {}, titlu), balon ? h('div', { class: 'cv-balon', role: 'status' }, balon) : null),
  h('button', { class: 'cv-btn alb', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'));

const CITITE = (id) => `je:cv-citite:${id}`;
const cartiCitite = (c) => {
  try {
    return new Set(JSON.parse(localStorage.getItem(CITITE(c.id)) || '[]'));
  } catch {
    return new Set();
  }
};
const marcheazaCitita = (c, id) => {
  try {
    const s = cartiCitite(c);
    s.add(id);
    localStorage.setItem(CITITE(c.id), JSON.stringify([...s].slice(-400)));
  } catch {}
};

// ------------------------------------------------------------------ ecranul copilului
/**
 * ctx: { pagina, api, inapoi, confetti, kooliPoza, citesteNormal() (cititul obișnuit, fără microfon), spune(text) }
 */
export async function citescEcran(c, ctx, { clasa = null } = {}) {
  stil();
  const fel = await felAscultare();
  if (fel === 'nu') {
    return ctx.pagina(h('div', { class: 'cv' },
      sus(ctx, '📖 Citesc cu voce tare', ctx.inapoi),
      h('div', { class: 'cv-pagina cv-final' },
        h('div', { class: 'cv-stele', 'aria-hidden': 'true' }, '📱'),
        h('h2', {}, 'Pe acest telefon nu merge încă.'),
        h('p', {}, 'Telefonul acesta nu știe să asculte citirea. Poți citi poveștile cu ochii sau cu voce tare, pentru tine.'),
        h('div', { class: 'cv-randuri' },
          h('button', { class: 'cv-btn mare', onclick: () => ctx.citesteNormal() }, '📚 Citesc fără microfon'),
          h('button', { class: 'cv-btn alb', onclick: ctx.inapoi }, '← Înapoi')))));
  }
  const cl = clasa ?? Math.min(4, Math.max(0, Number(c.grade) || 0));
  ctx.pagina(h('div', { class: 'cv' }, sus(ctx, '📖 Citesc cu voce tare', ctx.inapoi), h('p', { class: 'se-incarca' }, 'Se încarcă…')));
  const carti = (await cartiClasa(cl).catch(() => [])).filter((k) => k.pagini?.some((p) => Pot.cuvinteText(p.text).length));
  const citite = cartiCitite(c);
  let cate = 24;
  const lista = h('div', { class: 'cv-carti' });
  const mai = h('button', { class: 'cv-btn alb', onclick: () => ((cate += 24), deseneaza()) }, 'Arată mai multe cărți');
  function deseneaza() {
    lista.replaceChildren(...carti.slice(0, cate).map((k) => h('button', { class: `cv-carte ${citite.has(k.id) ? 'citita' : ''}`, onclick: () => citesteCarte(c, ctx, k, cl) },
      h('span', { class: 'ic', 'aria-hidden': 'true' }, k.icon || '📖'),
      h('b', {}, k.titlu),
      h('small', {}, `${DIF_IC[k.dificultate] || ''} ${DIFICULTATI[k.dificultate]?.nume || ''} · ${k.pagini.length} pagini${citite.has(k.id) ? ' · ⭐ citită' : ''}`))));
    mai.hidden = cate >= carti.length;
  }
  deseneaza();
  ctx.pagina(h('div', { class: 'cv' },
    sus(ctx, '📖 Citesc cu voce tare', ctx.inapoi, 'Alege o carte și citește-o tare. Eu ascult și văd ce ai citit!'),
    h('div', { class: 'cv-clase', role: 'group', 'aria-label': 'Cărțile pentru' },
      ...Object.entries(CLASE).map(([g, nume]) => h('button', { class: Number(g) === cl ? 'ales' : '', onclick: () => citescEcran(c, ctx, { clasa: Number(g) }) }, nume))),
    carti.length ? lista : h('p', {}, 'Nu am găsit cărți aici.'),
    mai,
    h('p', { class: 'cv-mic' }, '🔒 Nu se înregistrează nimic. Doar părintele vede cum ai citit.')));
}

/** O carte: pagină cu pagină. */
function citesteCarte(c, ctx, carte, clasa) {
  const pagini = carte.pagini.map((p) => ({ ...p, cuvinte: Pot.cuvinteText(p.text) })).filter((p) => p.cuvinte.length);
  const rez = pagini.map(() => null); // prima citire a fiecărei pagini: { rezumat, secunde }
  const reusite = pagini.map(() => new Set()); // cuvintele reușite apoi, la „Mai încearcă”
  let idx = 0;
  let asculta = null;
  let fel = 'browser';
  felAscultare().then((f) => (fel = f));
  const inapoiLaRaft = () => (asculta?.opreste(), citescEcran(c, ctx, { clasa }));

  function arataPagina() {
    asculta?.opreste();
    asculta = null;
    const p = pagini[idx];
    let stari = p.cuvinte.map((w) => ({ ...w, stare: 'inca' }));
    const textEl = h('p', { class: 'cv-text', lang: 'ro' });
    const ascultEl = h('div', { class: 'cv-ascult', role: 'status', 'aria-live': 'polite' });
    const mesajEl = h('div', { class: 'cv-mesaj', role: 'status', 'aria-live': 'polite' });
    const incearcaLoc = h('div', {});
    const butoane = h('div', { class: 'cv-randuri' });
    let inceput = 0;
    let ultimul = 0; // când s-a auzit ultimul cuvânt nou (pentru cuvintele pe minut)
    let citite = 0;

    const deseneazaText = (cuSemne) => {
      const urm = Pot.rezumat(stari).urmatorul;
      textEl.replaceChildren(...stari.map((w, i) => {
        const reusit = reusite[idx].has(i);
        const st = reusit ? 'reusit' : w.stare === 'inca' && i === urm && cuSemne ? 'urm' : w.stare === 'inca' ? '' : w.stare;
        const el = h('span', { class: `cv-cuv ${st}` }, w.arata);
        if (st === 'sarit' || st === 'aproape') {
          el.setAttribute('role', 'button');
          el.tabIndex = 0;
          el.setAttribute('aria-label', `Mai încearcă: ${w.arata}`);
          el.onclick = () => mai_incearca(i);
          el.onkeydown = (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), mai_incearca(i));
        }
        return [el, ' '];
      }).flat());
    };
    function butoaneStart() {
      butoane.replaceChildren(
        h('button', { class: 'cv-btn mare', onclick: incepe }, rez[idx] ? '🔁 Citesc pagina din nou' : '🎤 Încep să citesc'),
        rez[idx] ? h('button', { class: 'cv-btn mare verde', onclick: urmatoarea }, idx + 1 < pagini.length ? 'Pagina următoare ▶' : '🏁 Gata cartea') : null);
    }
    function incepe() {
      incearcaLoc.replaceChildren();
      stari = p.cuvinte.map((w) => ({ ...w, stare: 'inca' }));
      reusite[idx] = new Set();
      deseneazaText(true);
      mesajEl.textContent = '';
      ascultEl.className = 'cv-ascult on';
      ascultEl.textContent = 'Te ascult… citește tare și rar.';
      inceput = Date.now();
      ultimul = 0;
      citite = 0;
      butoane.replaceChildren(h('button', { class: 'cv-btn mare alb', onclick: () => asculta?.opreste() }, '✋ Gata, am citit'));
      asculta = ascultaCitirea({
        local: fel === 'local',
        laAuzit: (bucati) => {
          const r = Pot.aliniaza(p.cuvinte, bucati, { inCurs: true });
          stari = r.cuvinte;
          if (r.citite > citite) (citite = r.citite), (ultimul = Date.now());
          deseneazaText(true);
          // a ajuns la ultimul cuvânt: pagina e citită
          if (r.urmatorul >= r.total && r.cuvinte[r.total - 1]?.stare !== 'sarit') setTimeout(() => asculta?.opreste(), 400);
          else if (r.urmatorul >= r.total) setTimeout(() => asculta?.opreste(), 1200);
        },
        laGata: (motiv) => gataPagina(motiv),
      });
    }
    function gataPagina(motiv) {
      asculta = null;
      ascultEl.className = 'cv-ascult';
      ascultEl.textContent = '';
      if (motiv === 'permisiune') {
        mesajEl.textContent = 'Ca să te aud, cere-i unui părinte să dea voie la microfon.';
        return butoaneStart();
      }
      if (motiv === 'internet') {
        mesajEl.textContent = 'Telefonul are nevoie de internet ca să te audă. Mai încearcă puțin mai târziu.';
        return butoaneStart();
      }
      if (motiv === 'nu-merge') {
        mesajEl.textContent = 'Pe acest telefon nu merge încă. Poți citi cartea cu ochii.';
        return butoane.replaceChildren(h('button', { class: 'cv-btn mare', onclick: () => ctx.citesteNormal() }, '📚 Citesc fără microfon'));
      }
      // ce am auzit, socotit până la capăt (cuvintele rămase sunt „sărite”), dar fără nimic auzit: încă o dată
      const finalR = Pot.rezumat(stari.map((w) => ({ ...w, stare: w.stare === 'inca' ? 'sarit' : w.stare })));
      if (!finalR.citite) {
        stari = p.cuvinte.map((w) => ({ ...w, stare: 'inca' }));
        deseneazaText(false);
        mesajEl.textContent = 'Nu te-am auzit. Apasă 🎤 și citește mai tare. 🙂';
        return butoaneStart();
      }
      stari = finalR.cuvinte;
      const sec = Math.max(1, Math.round(((ultimul || Date.now()) - inceput) / 1000));
      rez[idx] = { r: finalR, secunde: sec };
      deseneazaText(false);
      if (finalR.tot) {
        mesajEl.textContent = finalR.aproape ? 'Bravo! Ai citit toată pagina! 🌟' : 'Bravo! Ai citit toată pagina! ⭐';
        ctx.confetti?.();
      } else mesajEl.textContent = 'Bravo! Cuvintele marcate le poți încerca din nou: atinge-le. 🙂';
      butoaneStart();
    }
    async function mai_incearca(i) {
      if (asculta) return;
      const w = stari[i];
      const auzi = h('button', { class: 'cv-btn alb', hidden: true }, '🔊 Ascultă');
      const msg = h('div', { class: 'cv-mesaj', role: 'status' });
      const buton = h('button', { class: 'cv-btn', onclick: () => asculta1() }, '🔁 Mai încearcă');
      incearcaLoc.replaceChildren(h('div', { class: 'cv-incearca' },
        h('div', {}, 'Citește tare cuvântul:'),
        h('div', { class: 'cv-un', lang: 'ro' }, w.arata.replace(/[^\p{L}\p{N}-]/gu, '')),
        h('div', { class: 'cv-doua' }, buton, auzi),
        msg));
      // 🔊 doar dacă există deja înregistrarea cuvântului (fără voce nouă, fără vocea telefonului)
      ctx.inregistrare?.(w.arata.replace(/[^\p{L}\p{N}-]/gu, '')).then((url) => {
        if (!url) return;
        auzi.hidden = false;
        auzi.onclick = () => new Audio(url).play().catch(() => {});
      }).catch(() => {});
      function asculta1() {
        buton.disabled = true;
        msg.textContent = '🎤 Te ascult…';
        let bun = false;
        const a = ascultaCitirea({
          local: fel === 'local',
          laAuzit: (bucati) => {
            if (Pot.cuvinteAuzite(bucati).some((k) => Pot.potrivire(w.cheie, k))) (bun = true), a.opreste();
          },
          laGata: (motiv) => {
            buton.disabled = false;
            if (bun) {
              reusite[idx].add(i);
              deseneazaText(false);
              incearcaLoc.replaceChildren(h('div', { class: 'cv-mesaj' }, 'Super! Acum l-ai citit! ⭐'));
              if (stari.every((x, k) => x.stare === 'bine' || reusite[idx].has(k))) mesajEl.textContent = 'Bravo! Acum ai citit toată pagina! 🌟';
            } else if (motiv === 'permisiune') msg.textContent = 'Ca să te aud, cere-i unui părinte să dea voie la microfon.';
            else msg.textContent = 'Aproape! Mai încearcă o dată, încet. 🙂';
          },
        });
        setTimeout(() => a.opreste(), CUVANT_MS);
      }
    }

    deseneazaText(false);
    if (rez[idx]) {
      stari = rez[idx].r.cuvinte;
      deseneazaText(false);
    }
    butoaneStart();
    ctx.pagina(h('div', { class: 'cv' },
      sus(ctx, `${carte.icon || '📖'} ${carte.titlu}`, inapoiLaRaft),
      h('div', { class: 'cv-pagina' },
        h('p', { class: 'cv-nr' }, `Pagina ${idx + 1} din ${pagini.length}`),
        p.scena ? h('div', { class: 'cv-scena', 'aria-hidden': 'true' }, p.scena) : null,
        textEl, ascultEl, mesajEl, incearcaLoc),
      butoane,
      h('p', { class: 'cv-mic' }, '🔒 Nu se înregistrează nimic.')));
  }
  function urmatoarea() {
    if (idx + 1 < pagini.length) {
      idx++;
      return arataPagina();
    }
    final();
  }
  async function final() {
    asculta?.opreste();
    // numerele pentru părinte: prima citire a fiecărei pagini citite
    const citite = rez.filter(Boolean);
    const cuvinte = citite.reduce((s, x) => s + x.r.total, 0);
    const bine = citite.reduce((s, x) => s + x.r.bine, 0);
    const aproape = citite.reduce((s, x) => s + x.r.aproape, 0);
    const secunde = Math.max(1, citite.reduce((s, x) => s + x.secunde, 0));
    const acur = Pot.acuratete(bine, aproape, cuvinte);
    const tot = rez.every((x, i) => x && x.r.cuvinte.every((w, k) => w.stare !== 'sarit' || reusite[i].has(k)));
    const nr = Pot.stele(acur);
    marcheazaCitita(c, carte.id);
    if (cuvinte) ctx.api(`/copii/${c.id}/citire-voce`, { text_id: carte.id, cuvinte, citite: bine + aproape, aproape, secunde }).catch(() => {});
    ctx.confetti?.();
    ctx.pagina(h('div', { class: 'cv' },
      sus(ctx, `${carte.icon || '📖'} ${carte.titlu}`, inapoiLaRaft),
      h('div', { class: 'cv-pagina cv-final' },
        h('div', { class: 'cv-stele', 'aria-label': `${nr} steluțe` }, '⭐'.repeat(nr)),
        h('h2', {}, tot ? 'Bravo, ai citit tot!' : 'Bravo! Ai citit cartea până la capăt!'),
        h('p', {}, tot ? 'Ai citit cu voce tare toată cartea. Ești un cititor adevărat! 📖' : 'Data viitoare încearcă și cuvintele marcate. Fiecare citire te face mai bun! 🌱')),
      h('div', { class: 'cv-randuri' },
        h('button', { class: 'cv-btn mare', onclick: () => citescEcran(c, ctx, { clasa }) }, '📚 Altă carte'),
        h('button', { class: 'cv-btn alb', onclick: () => ((idx = 0), rez.fill(null), arataPagina()) }, '🔁 Citesc cartea din nou'),
        h('button', { class: 'cv-btn alb', onclick: ctx.inapoi }, '← Înapoi'))));
  }
  arataPagina();
}

// ------------------------------------------------------------------ zona părintelui
const ZILE_SCURT = ['du', 'lu', 'ma', 'mi', 'jo', 'vi', 'sâ'];
const ziScurta = (zi) => ZILE_SCURT[new Date(`${zi}T12:00:00Z`).getUTCDay()];
const dataScurta = (zi) => `${zi.slice(8, 10)}.${zi.slice(5, 7)}`;

/** Ce merge pe acest dispozitiv, în cuvinte pentru părinte. */
function stareDispozitiv() {
  const el = h('p', { class: 'f-mic' }, 'Verific ce poate acest dispozitiv…');
  felAscultare().then((f) => {
    el.textContent = f === 'local'
      ? '📱 Pe acest dispozitiv, vocea este recunoscută direct pe dispozitiv: sunetul nu pleacă nicăieri.'
      : f === 'browser'
        ? '📱 Pe acest dispozitiv, recunoașterea o face serviciul browserului sau al telefonului (de obicei Google pe Android și în Chrome, Apple pe iPhone): sunetul este trimis acolo ca să fie transformat în text.'
        : '📱 Pe acest dispozitiv nu merge încă (de exemplu în Firefox sau pe unele iPhone-uri). Copilul vede „Pe acest telefon nu merge încă” și poate citi poveștile obișnuit.';
  }).catch(() => (el.textContent = '📱 Pe acest dispozitiv nu merge încă.'));
  return el;
}

function grafic(zile) {
  const max = Math.max(20, ...zile.map((z) => z.cpm || 0));
  return h('div', { role: 'img', 'aria-label': `Cuvinte pe minut, ultimele 7 zile: ${zile.map((z) => `${dataScurta(z.zi)} ${z.cpm ?? 'nimic'}`).join(', ')}` },
    h('div', { class: 'cv-p-grafic' }, ...zile.map((z) => h('div', { class: 'cv-p-zi', title: z.cpm == null ? `${dataScurta(z.zi)}: n-a citit` : `${dataScurta(z.zi)}: ${z.cpm} cuvinte pe minut, acuratețe ${z.acuratete}%, ${z.carti} ${z.carti === 1 ? 'carte' : 'cărți'}` },
      z.cpm != null ? h('span', { class: 'cv-p-val' }, String(z.cpm)) : null,
      h('div', { class: `cv-p-bara ${z.cpm == null ? 'gol' : ''}`, style: { height: `${z.cpm == null ? 0 : Math.max(3, Math.round((z.cpm / max) * 92))}%` } })))),
    h('div', { class: 'cv-p-zile', 'aria-hidden': 'true' }, ...zile.map((z) => h('span', {}, ziScurta(z.zi)))));
}

/**
 * Cardul din ⚙️ Setările copilului: explicația, pornirea (o singură dată, cu bifa), oprirea, săptămâna și ștergerea.
 * u: { api, card, intreaba(text): Promise<bool>, redeseneaza() }
 */
export function cardParinte(c, u) {
  stil();
  const loc = u.card(h('h2', {}, '📖 Citesc cu voce tare'), h('p', { class: 'f-mic se-incarca' }, 'Se încarcă…'));
  if (c.nivel === 'gradinita') return null;
  u.api(`/copii/${c.id}/citire-voce`).then((d) => deseneaza(d)).catch((e) => loc.replaceChildren(h('h2', {}, '📖 Citesc cu voce tare'), h('div', { class: 'f-eroare' }, e.message)));
  const mesaj = h('div', {});
  function deseneaza(d) {
    const a = d.acord;
    const explic = h('div', {},
      h('p', { class: 'f-mic' }, `${c.first_name} alege o carte din bibliotecă (cărțile de citit ale clasei, pe niveluri) și o citește cu voce tare, pagină cu pagină. Telefonul ascultă și luminează cu verde cuvintele citite; la cuvintele sărite sau citite altfel îi propune „🔁 Mai încearcă”. Copilul vede doar steluțe și „Bravo”. Numerele le vedeți doar dumneavoastră, aici.`),
      h('h3', {}, '🔒 Ce se întâmplă cu vocea copilului'),
      h('ul', { class: 'f-mic cv-p-explic' },
        h('li', {}, 'Noi nu înregistrăm, nu păstrăm și nu primim vocea copilului. Nici textul auzit nu ajunge la noi. Păstrăm doar numerele de la finalul cărții: ziua, cartea, câte cuvinte, cât de corect a citit și câte cuvinte pe minut.'),
        h('li', {}, h('b', {}, 'Recunoașterea vocii o face serviciul browserului sau al telefonului, nu noi. '), 'Pe telefoanele Android și în Chrome, sunetul este de obicei trimis la Google ca să fie transformat în text; pe iPhone și iPad, la Apple. Acolo se aplică regulile acelor firme. Doar pe unele dispozitive (de exemplu Chrome nou pe calculator, cu limba română adusă pe dispozitiv) recunoașterea se face chiar pe dispozitiv și sunetul nu pleacă nicăieri.'),
        h('li', {}, 'Microfonul pornește doar când copilul apasă „🎤 Încep să citesc” și se oprește singur la finalul paginii. Prima dată, telefonul vă întreabă dacă dați voie la microfon.'),
        h('li', {}, 'Puteți opri oricând de aici. Rezultatele le puteți șterge cu „🗑️ Șterge rezultatele”.')),
      stareDispozitiv());
    const parti = [h('h2', {}, '📖 Citesc cu voce tare'), mesaj];
    if (!a.activ) {
      const bifa = h('input', { type: 'checkbox' });
      const porneste = h('button', { class: 'f-btn albastru', disabled: true, onclick: async () => {
        try {
          await u.api(`/copii/${c.id}/citire-voce/acord`, { activ: true, am_citit: true }, 'PUT');
          c.citire_voce = true;
          mesaj.replaceChildren(h('div', { class: 'f-ok' }, `Pornit ✓ ${c.first_name} găsește acum „📖 Citesc cu voce tare” pe ecranul ${c.gender === 'F' ? 'ei' : 'lui'}.`));
          u.api(`/copii/${c.id}/citire-voce`).then(deseneaza);
        } catch (e) {
          mesaj.replaceChildren(h('div', { class: 'f-eroare' }, e.message));
        }
      } }, '✅ Pornesc citirea cu voce tare');
      bifa.onchange = () => (porneste.disabled = !bifa.checked);
      parti.push(h('p', { class: 'f-mic' }, h('b', {}, 'Pilot, pentru 6–10 ani. '), 'Este oprit până îl porniți dumneavoastră.'), explic,
        h('label', { class: 'f-comutator' }, bifa, h('span', {}, h('b', {}, 'Am citit și sunt de acord'), h('small', {}, `pornesc „Citesc cu voce tare” pentru ${c.first_name}`))),
        h('div', { class: 'f-rand-btn' }, porneste));
    } else {
      parti.push(h('p', { class: 'f-mic' }, `✅ Pornit${a.pornit_la ? ` din ${dataScurta(a.pornit_la.slice(0, 10))}` : ''}. ${c.first_name} găsește „📖 Citesc cu voce tare” pe ecranul ${c.gender === 'F' ? 'ei' : 'lui'}.`));
      const zile = d.zile || [];
      const cuCitit = zile.filter((z) => z.carti);
      parti.push(h('h3', {}, '📊 Ultimele 7 zile: cuvinte citite pe minut'));
      if (cuCitit.length) {
        const cl = Math.max(1, Math.min(4, Number(c.grade) || 1));
        parti.push(grafic(zile),
          h('table', { class: 'cv-p-tabel' },
            h('thead', {}, h('tr', {}, h('th', {}, 'Ziua'), h('th', {}, 'Cărți'), h('th', {}, 'Cuvinte/minut'), h('th', {}, 'Acuratețea'))),
            h('tbody', {}, ...cuCitit.map((z) => h('tr', {}, h('td', {}, `${ziScurta(z.zi)} ${dataScurta(z.zi)}`), h('td', {}, String(z.carti)), h('td', {}, String(z.cpm)), h('td', {}, `${z.acuratete}%`))))),
          h('p', { class: 'f-mic' }, `Reper orientativ spre finalul anului (${CLASE[cl]}): ${REPERE[cl][0]}–${REPERE[cl][1]} de cuvinte citite corect pe minut. Nu sunt norme oficiale; contează progresul de la o săptămână la alta. Acuratețea: cuvintele citite bine (cele „aproape”, de exemplu fără diacritice, la jumătate). Recunoașterea vocii mai greșește și ea, mai ales la cuvintele scurte.`));
      } else parti.push(h('p', { class: 'f-mic' }, 'Încă nu a citit nimic în ultimele 7 zile.'));
      parti.push(explic,
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'f-btn alb', onclick: async () => {
            try {
              await u.api(`/copii/${c.id}/citire-voce/acord`, { activ: false }, 'PUT');
              c.citire_voce = false;
              mesaj.replaceChildren(h('div', { class: 'f-ok' }, 'Oprit ✓ Butonul nu mai apare pe ecranul copilului.'));
              u.api(`/copii/${c.id}/citire-voce`).then(deseneaza);
            } catch (e) {
              mesaj.replaceChildren(h('div', { class: 'f-eroare' }, e.message));
            }
          } }, '⏸️ Opresc citirea cu voce tare'),
          d.total ? h('button', { class: 'f-btn alb', onclick: async () => {
            if (!(await u.intreaba(`Ștergeți toate rezultatele citirii cu voce tare ale ${alCui(c.first_name, c.gender)}?`))) return;
            try {
              await u.api(`/copii/${c.id}/citire-voce`, null, 'DELETE');
              mesaj.replaceChildren(h('div', { class: 'f-ok' }, 'Rezultatele au fost șterse ✓'));
              u.api(`/copii/${c.id}/citire-voce`).then(deseneaza);
            } catch (e) {
              mesaj.replaceChildren(h('div', { class: 'f-eroare' }, e.message));
            }
          } }, '🗑️ Șterge rezultatele') : null));
    }
    loc.replaceChildren(...parti);
  }
  return loc;
}

// 🏕️ Cercetaș: bucățile de ecran comune (acasă 6–10 ani, /mici 3–6 ani, tabla clasei):
// lista temelor, fișele cu desene (glisate), clipul animat (cadre desenate + bula lui Kooli), mini-testul
// (variante amestecate; la 3–5 ani, variante cu desene) și insigna desenată.
// Kooli vorbește doar cu propozițiile înregistrate (Kooli.spuneText, vocea M); fără înregistrare, textul rămâne în bulă.
// Fără cronometru și fără clasament: copilul merge în ritmul lui.
import { TEME as TEME_C, NIVELURI, ORDINE, eMic, idTema, durataCadru } from './cercetas.mjs';
import { CLIPURI } from './clipuri.mjs';
import { desen, picto } from './desene.mjs';
import { SPUNE, LAUDE, GRESIT } from './texte.mjs';

export const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

/** Datele unui nivel (încărcate doar când e nevoie). */
export const nivelDate = (nivel) => import(`./date/${nivel}.mjs`);

// ------------------------------------------------------------------ vocea lui Kooli (doar înregistrată)
let kooli = null;
export async function spune(t) {
  if (!t) return;
  try {
    kooli ||= await import('../kooli.js');
    await kooli.spuneText(t, { voce: 'M' });
  } catch { /* fără înregistrare: textul se citește din bulă */ }
}
export const taci = () => { try { kooli?.cititor?.opreste(); } catch { /* nimic */ } };

export function stil() {
  if (document.getElementById('cs-stil')) return;
  document.head.append(el('style', { id: 'cs-stil' }, `
.cs { display: grid; gap: 14px; width: min(100%, 820px); margin: 0 auto; color: #24323a; }
.cs-kooli { display: flex; gap: 10px; align-items: flex-start; }
.cs-kooli img { width: 74px; height: 74px; flex: none; }
.cs-bula { position: relative; background: #fff; border: 2px solid #d9e7d0; border-radius: 18px; padding: 10px 14px; font-size: 1.05rem; line-height: 1.35; box-shadow: 0 3px 0 #0000000d; flex: 1; min-height: 48px; }
.cs-bula::before { content: ''; position: absolute; left: -9px; top: 22px; border: 8px solid transparent; border-right-color: #d9e7d0; border-left: 0; }
.cs-teme { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.cs-tema { position: relative; border: 0; border-radius: 22px; padding: 12px 10px 14px; background: #f1f8ec; cursor: pointer; display: grid; justify-items: center; gap: 6px; font: inherit; color: inherit; box-shadow: 0 5px 0 #0000001a; }
.cs-tema svg { width: 84px; height: 84px; }
.cs-tema b { font-size: .98rem; line-height: 1.2; }
.cs-tema small { color: #5b6b62; }
.cs-tema .cs-are { position: absolute; top: 6px; right: 8px; width: 34px; height: 34px; }
.cs-niveluri { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.cs-niveluri button { min-height: 44px; border-radius: 999px; border: 2px solid #b9dcae; background: #fff; font: inherit; font-weight: 700; padding: 4px 14px; cursor: pointer; }
.cs-niveluri button.activ { background: #4f9a46; color: #fff; border-color: #4f9a46; }
.cs-niveluri button { display: grid; justify-items: center; line-height: 1.15; }
.cs-niveluri button small { font-weight: 600; font-size: .72rem; opacity: .8; }
.cs-niveluri button.propriu:not(.activ) { border-color: #4f9a46; }
.cs-nivel-acum { text-align: center; margin: 8px 0 2px; font-weight: 700; color: #3c6b35; }
.cs-fise { display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 4px 2px 8px; }
.cs-fise::-webkit-scrollbar { display: none; }
.cs-fisa { flex: 0 0 100%; scroll-snap-align: center; background: #fff; border-radius: 22px; overflow: hidden; box-shadow: 0 4px 14px #0000001a; display: grid; }
.cs-fisa .cs-desen { aspect-ratio: 4 / 3; background: #eaf4ff; }
.cs-desen svg { width: 100%; height: 100%; display: block; }
.cs-fisa .cs-txt { padding: 12px 16px 16px; display: grid; gap: 4px; }
.cs-fisa h3 { margin: 0; font-size: 1.2rem; }
.cs-fisa p { margin: 0; font-size: 1.08rem; line-height: 1.4; }
.cs-nav { display: flex; align-items: center; justify-content: center; gap: 14px; }
.cs-nav button, .cs-btn { min-height: 52px; min-width: 52px; border-radius: 999px; border: 0; background: #4f9a46; color: #fff; font: inherit; font-weight: 800; font-size: 1.05rem; padding: 6px 20px; cursor: pointer; box-shadow: 0 4px 0 #0000001f; }
.cs-nav button.alb, .cs-btn.alb { background: #fff; color: #2f5d2a; border: 2px solid #b9dcae; }
.cs-nav button:disabled { opacity: .35; }
.cs-puncte { display: flex; gap: 6px; }
.cs-puncte i { width: 10px; height: 10px; border-radius: 50%; background: #cfe3c7; }
.cs-puncte i.acum { background: #4f9a46; }
.cs-rand { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
.cs-scena { position: relative; aspect-ratio: 4 / 3; border-radius: 22px; overflow: hidden; background: #eaf4ff; box-shadow: 0 4px 14px #0000001a; }
.cs-cadru { position: absolute; inset: 0; opacity: 0; transition: opacity .7s ease; }
.cs-cadru.vizibil { opacity: 1; }
.cs-cadru .cs-cam { width: 100%; height: 100%; transform-origin: 50% 60%; }
.cs-cadru.vizibil .cs-cam { animation: var(--cs-cam) var(--cs-dur, 6s) ease-in-out forwards; }
.cs-scena.pauza .cs-cam { animation-play-state: paused !important; }
.cs-bula-clip { padding-left: 64px; min-height: 58px; display: flex; align-items: center; }
.cs-bula-clip::before { display: none; }
.cs-bula-clip img { position: absolute; left: 8px; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; }
.cs-progres { height: 6px; border-radius: 3px; background: #e2eedc; overflow: hidden; }
.cs-progres i { display: block; height: 100%; width: 0; background: #4f9a46; transition: width .4s linear; }
@keyframes cs-aproape { from { transform: scale(1); } to { transform: scale(1.12); } }
@keyframes cs-stanga { from { transform: scale(1.1) translateX(3%); } to { transform: scale(1.1) translateX(-3%); } }
@keyframes cs-dreapta { from { transform: scale(1.1) translateX(-3%); } to { transform: scale(1.1) translateX(3%); } }
@keyframes cs-sus { from { transform: scale(1.12) translateY(3%); } to { transform: scale(1.02) translateY(0); } }
.cs-q { display: grid; gap: 12px; }
.cs-q h3 { margin: 0; font-size: 1.25rem; text-align: center; }
.cs-var { display: grid; gap: 10px; }
.cs-var button { min-height: 56px; border-radius: 18px; border: 2px solid #cfe3c7; background: #fff; font: inherit; font-size: 1.05rem; text-align: left; padding: 10px 16px; cursor: pointer; color: inherit; }
.cs-var.poze { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
.cs-var.poze button { display: grid; justify-items: center; text-align: center; gap: 4px; padding: 10px; }
.cs-var.poze svg { width: min(120px, 30vw); height: min(120px, 30vw); }
.cs-var.poze small { font-size: .85rem; color: #5b6b62; }
.cs-var button.bun { background: #dcf5d2; border-color: #4f9a46; }
.cs-var button.gresit { background: #fde2dc; border-color: #e07a6a; }
.cs-var button:disabled { cursor: default; }
.cs-insigna { display: grid; justify-items: center; gap: 6px; text-align: center; }
.cs-insigna svg { width: 170px; height: 170px; animation: cs-apare .8s ease-out; }
@keyframes cs-apare { from { transform: scale(.4) rotate(-20deg); opacity: 0; } to { transform: none; opacity: 1; } }
.cs-weekend { background: #fff8e6; border: 2px dashed #f0c36b; border-radius: 18px; padding: 12px 16px; }
.cs-weekend h3 { margin: 0 0 4px; }
.cs-weekend ol { margin: 6px 0 0; padding-left: 22px; }
.cs-parinte { font-size: .92rem; color: #5b6b62; margin: 0; text-align: center; }
@media (prefers-reduced-motion: reduce) { .cs-cadru.vizibil .cs-cam, .cs-insigna svg { animation: none; } .cs-cadru { transition: none; } }
`));
}

const POZA_KOOLI = '/img/mascote/kooli-192.webp';
// la /mici, Kooli e deja în bara de sus: bula apare fără a doua poză (null)
let pozaBula = POZA_KOOLI;
export const pozaInBula = (p) => (pozaBula = p);
/** Kooli cu bula lui (textul se vede mereu; vocea, doar dacă e înregistrată). */
export function bula(text, { poza = pozaBula, vorbeste = true } = {}) {
  const b = el('div', { class: 'cs-bula', 'aria-live': 'polite' }, text);
  if (vorbeste) spune(text);
  return { nod: el('div', { class: 'cs-kooli' }, poza ? el('img', { src: poza, alt: 'Kooli', width: 74, height: 74 }) : null, b), seteaza: (t) => { b.textContent = t; if (vorbeste) spune(t); } };
}

/** Insigna desenată a unei teme (cercul în culoarea temei, panglica, desenul temei). */
export function insignaSvg(temaId, { mare = true } = {}) {
  const t = TEME_C[temaId] || TEME_C.natura;
  const p = picto(t.icon) || '';
  const interior = p.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const vb = (p.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 100 100';
  const [x0 = 0, y0 = 0, w = 100, hh = 100] = vb.split(/\s+/).map(Number);
  const s = 64 / Math.max(w, hh);
  return `<svg viewBox="0 0 120 130" role="img" aria-label="Insigna ${t.insigna}"${mare ? '' : ' class="cs-are"'}>
<path d="M38 92 L28 126 L44 118 L52 130 L60 96Z M82 92 L92 126 L76 118 L68 130 L60 96Z" fill="${t.culoare}" opacity=".85"/>
<circle cx="60" cy="56" r="50" fill="#fff7d6" stroke="#e2b23a" stroke-width="5"/>
<circle cx="60" cy="56" r="42" fill="${t.culoare}" opacity=".22"/>
<circle cx="60" cy="56" r="42" fill="none" stroke="${t.culoare}" stroke-width="3" stroke-dasharray="4 5"/>
<g transform="translate(${(60 - (x0 + w / 2) * s).toFixed(2)} ${(56 - (y0 + hh / 2) * s).toFixed(2)}) scale(${s.toFixed(3)})">${interior}</g>
</svg>`;
}

/** Lista temelor unui nivel; `are(cheie)` = are insigna. */
export function listaTeme(teme, { are = () => false, alege }) {
  return el('div', { class: 'cs-teme' }, teme.map((t) => {
    const T = TEME_C[t.tema];
    const ok = are(idTema(t));
    const icon = t.icon || T.icon; // o temă își poate avea desenul ei (ursul, căpușa)
    return el('button', { type: 'button', class: 'cs-tema', style: `background:${T.culoare}22`, 'aria-label': `${t.titlu}${ok ? ' (insignă câștigată)' : ''}`, onclick: () => alege(t) },
      el('span', { html: picto(icon) || '' }),
      el('b', {}, t.titlu),
      el('small', {}, T.nume),
      ok ? el('span', { html: insignaSvg(t.tema, { mare: false }) }) : null);
  }));
}

/** Fișele unei teme: desen mare + sfat; se glisează (sau ‹ ›). laGata: după ultima fișă. */
export function fise(loc, tema, { mic = false, laGata, textGata = 'Clipul ›' } = {}) {
  const banda = el('div', { class: 'cs-fise' }, tema.fise.map((f, i) => el('article', { class: 'cs-fisa', 'aria-label': f.titlu },
    el('div', { class: 'cs-desen', html: desen(f.scena, `cs-${idTema(tema)}-${i}`, f.text) }),
    el('div', { class: 'cs-txt' }, el('h3', {}, f.titlu), el('p', {}, f.text)))));
  const puncte = el('div', { class: 'cs-puncte', 'aria-hidden': 'true' }, tema.fise.map(() => el('i')));
  let acum = -1;
  const inapoi = el('button', { type: 'button', class: 'alb', 'aria-label': 'Fișa de dinainte', onclick: () => du(acum - 1) }, '‹');
  const inainte = el('button', { type: 'button', 'aria-label': 'Fișa următoare', onclick: () => (acum >= tema.fise.length - 1 ? (taci(), laGata?.()) : du(acum + 1)) }, '›');
  function marcheaza(i) {
    if (i === acum) return;
    acum = i;
    [...puncte.children].forEach((p, k) => p.classList.toggle('acum', k === i));
    inapoi.disabled = i === 0;
    inainte.textContent = i >= tema.fise.length - 1 ? textGata : '›';
    spune(`${tema.fise[i].titlu}. ${tema.fise[i].text}`);
  }
  const du = (i) => {
    i = Math.max(0, Math.min(tema.fise.length - 1, i));
    banda.scrollTo({ left: banda.children[i].offsetLeft - banda.offsetLeft, behavior: 'smooth' });
    marcheaza(i);
  };
  banda.addEventListener('scroll', () => {
    const i = Math.round(banda.scrollLeft / Math.max(1, banda.clientWidth));
    if (i !== acum && i >= 0 && i < tema.fise.length) marcheaza(i);
  }, { passive: true });
  loc.replaceChildren(el('div', { class: 'cs' }, banda, el('div', { class: 'cs-nav' }, inapoi, puncte, inainte),
    mic ? el('p', { class: 'cs-parinte' }, 'Pentru părinte: citiți-i copilului sfatul de sub desen și vorbiți despre el.') : null));
  marcheaza(0);
}

/** Clipul animat: cadre desenate, camera se mișcă încet, Kooli povestește în bulă. laGata: la final sau „Mai departe”. */
export function clip(loc, id, { mic = false, laGata, textGata = 'Întrebările ›' } = {}) {
  const c = CLIPURI[id];
  if (!c) return laGata?.();
  const cadre = c.cadre.map((k) => ({ ...k, text: (mic && k.mic) || k.t }));
  const scena = el('div', { class: 'cs-scena', role: 'img', 'aria-label': c.titlu });
  const noduri = cadre.map((k, i) => {
    const n = el('div', { class: 'cs-cadru', style: `--cs-cam: cs-${k.cam || 'aproape'}; --cs-dur: ${durataCadru(k.text)}s` },
      el('div', { class: 'cs-cam', html: desen(k.scena, `cs-clip-${id}-${i}`, k.text) }));
    scena.append(n);
    return n;
  });
  const textBula = el('span');
  const bulaClip = el('div', { class: 'cs-bula cs-bula-clip', 'aria-live': 'polite' }, el('img', { src: POZA_KOOLI, alt: 'Kooli', width: 48, height: 48 }), textBula);
  const progres = el('i');
  let i = -1, ceas = null, pauza = false, ramas = 0, pornit = 0;
  const pp = el('button', { type: 'button', class: 'alb', 'aria-label': 'Pauză', onclick: () => comuta() }, '⏸');
  const urm = el('button', { type: 'button', onclick: () => gata() }, 'Mai departe ›');
  function arata(k) {
    i = k;
    noduri.forEach((n, j) => n.classList.toggle('vizibil', j === k));
    textBula.textContent = cadre[k].text;
    progres.style.width = `${Math.round(((k + 1) / cadre.length) * 100)}%`;
    spune(cadre[k].text);
    porneste(durataCadru(cadre[k].text) * 1000);
  }
  function porneste(ms) {
    clearTimeout(ceas);
    ramas = ms;
    pornit = Date.now();
    ceas = setTimeout(() => {
      if (!scena.isConnected) return;
      if (i + 1 < cadre.length) arata(i + 1);
      else { urm.textContent = textGata; reia.hidden = false; pp.hidden = true; }
    }, ms);
  }
  function comuta() {
    pauza = !pauza;
    scena.classList.toggle('pauza', pauza);
    pp.textContent = pauza ? '▶' : '⏸';
    pp.setAttribute('aria-label', pauza ? 'Pornește' : 'Pauză');
    if (pauza) { clearTimeout(ceas); ramas -= Date.now() - pornit; taci(); } else porneste(Math.max(500, ramas));
  }
  const reia = el('button', { type: 'button', class: 'alb', 'aria-label': 'De la început', hidden: true, onclick: () => { reia.hidden = true; pp.hidden = false; urm.textContent = 'Mai departe ›'; arata(0); } }, '↻');
  function gata() { clearTimeout(ceas); taci(); laGata?.(); }
  loc.replaceChildren(el('div', { class: 'cs' },
    el('h3', { style: 'margin:0;text-align:center' }, `🎬 ${c.titlu}`),
    scena, bulaClip, el('div', { class: 'cs-progres' }, progres), el('div', { class: 'cs-nav' }, pp, reia, urm)));
  arata(0);
  return { opreste: () => clearTimeout(ceas) };
}

/** Amestecă indicii variantelor (răspunsul trimis rămâne indicele original). */
const amesteca = (n) => {
  const a = [...Array(n).keys()];
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
};

/** Mini-testul unei teme: o întrebare pe rând; prima alegere contează, apoi se vede răspunsul bun. */
export function quiz(loc, tema, { mic = false, laGata } = {}) {
  const raspunsuri = [];
  const kb = bula(SPUNE.quiz, { vorbeste: false });
  function intrebare(k) {
    const q = tema.quiz[k];
    const ordine = amesteca(q.v.length);
    const cuPoze = mic && Array.isArray(q.e) && q.e.length === q.v.length;
    const urm = el('button', { type: 'button', class: 'cs-btn', hidden: true, onclick: () => (k + 1 < tema.quiz.length ? intrebare(k + 1) : (taci(), laGata?.(raspunsuri))) }, k + 1 < tema.quiz.length ? 'Următoarea ›' : 'Gata ›');
    const butoane = ordine.map((i) => el('button', { type: 'button', 'aria-label': q.v[i], onclick: () => alege(i) },
      cuPoze ? el('span', { html: picto(q.e[i], q.v[i]) || '' }) : null, cuPoze ? el('small', {}, q.v[i]) : q.v[i]));
    function alege(i) {
      if (raspunsuri.length > k) return;
      raspunsuri.push(i);
      butoane.forEach((b, j) => { b.disabled = true; if (ordine[j] === q.c) b.classList.add('bun'); else if (ordine[j] === i) b.classList.add('gresit'); });
      kb.seteaza(i === q.c ? LAUDE[k % LAUDE.length] : GRESIT);
      urm.hidden = false;
      urm.focus({ preventScroll: true });
    }
    loc.replaceChildren(el('div', { class: 'cs cs-q' },
      kb.nod,
      el('p', { class: 'cs-parinte' }, `Întrebarea ${k + 1} din ${tema.quiz.length}`),
      el('h3', {}, q.q),
      el('div', { class: `cs-var ${cuPoze ? 'poze' : ''}` }, butoane),
      el('div', { class: 'cs-rand' }, urm)));
    spune(q.q);
  }
  intrebare(0);
}

/** Ecranul insignei (sau „aproape”). */
export function rezultat(loc, tema, nota, { bani = 0, alta, reia, extra = null } = {}) {
  const T = TEME_C[tema.tema];
  const castigat = nota?.insigna;
  const kb = bula(castigat ? SPUNE.insigna : SPUNE.aproape);
  loc.replaceChildren(el('div', { class: 'cs' }, kb.nod,
    castigat
      ? el('div', { class: 'cs-insigna' }, el('span', { html: insignaSvg(tema.tema) }), el('b', {}, `🏅 ${T.insigna}`),
        el('small', {}, `${nota.corecte} din ${nota.total} răspunsuri bune`), bani ? el('b', {}, `+${bani} 💰`) : null)
      : el('p', { style: 'text-align:center;font-size:1.1rem' }, `${nota?.corecte ?? 0} din ${nota?.total ?? tema.quiz.length} răspunsuri bune.`),
    extra,
    el('div', { class: 'cs-rand' },
      castigat ? null : el('button', { type: 'button', class: 'cs-btn', onclick: reia }, '↻ Încă o dată'),
      el('button', { type: 'button', class: `cs-btn ${castigat ? '' : 'alb'}`, onclick: alta }, '🏕️ Altă temă'))));
}

/** Cartonașul „Cercetașul de weekend” (pentru adult). */
export function weekendCard(W, { gata = false, laGata = null, nivel = '' } = {}) {
  const b = laGata ? el('button', { type: 'button', class: `cs-btn ${gata ? 'alb' : ''}`, disabled: gata ? true : null, onclick: async () => { b.disabled = true; try { await laGata(); b.textContent = '✅ Am făcut-o'; b.classList.add('alb'); } catch (e) { b.disabled = false; b.textContent = e.message || 'Încercați din nou'; } } }, gata ? '✅ Am făcut-o' : '✓ Am făcut-o') : null;
  return el('section', { class: 'cs-weekend' },
    el('h3', {}, `🌲 Cercetașul de weekend${nivel ? ` (${NIVELURI[nivel]?.nume || nivel})` : ''}: ${W.titlu}`),
    el('p', { style: 'margin:0' }, W.text),
    el('ol', {}, W.pasi.map((p) => el('li', {}, p))),
    el('p', { class: 'cs-parinte', style: 'text-align:left;margin-top:6px' }, 'Afară, mereu împreună cu un adult. Nu se încarcă poze.'),
    b ? el('div', { class: 'cs-rand' }, b) : null);
}

/** Butoanele de nivel (doar dacă sunt mai multe). */
// Nivelurile, cu eticheta fiecăruia, ca să știe ce deschide: al lui („⭐ clasa ta”) și cele de dinainte („mai ușor”).
// Nivelurile mai mari nu apar (Flavian, 02.01.2027: la început vede doar ce e sub el și ce e al lui).
export function eticheta(n, propriu, cui = 'clasa ta') {
  if (!propriu || !ORDINE.includes(propriu)) return '';
  return n === propriu ? `⭐ ${cui}` : ORDINE.indexOf(n) < ORDINE.indexOf(propriu) ? 'mai ușor' : 'mai greu';
}
export function niveluriBtn(niveluri, nivel, alege, { propriu = null, cui = 'clasa ta' } = {}) {
  if (!niveluri || !niveluri.length) return null;
  const et = eticheta(nivel, propriu, cui);
  const acum = el('p', { class: 'cs-nivel-acum' }, `Temele pentru ${NIVELURI[nivel].nume}${et ? ` · ${et}` : ''}`);
  if (niveluri.length < 2) return acum;
  return el('div', {}, el('div', { class: 'cs-niveluri', role: 'group', 'aria-label': 'Nivelul' }, niveluri.map((n) => {
    const e = eticheta(n, propriu, cui);
    return el('button', { type: 'button', class: [n === nivel ? 'activ' : '', n === propriu ? 'propriu' : ''].join(' ').trim() || null, 'aria-pressed': String(n === nivel), onclick: () => alege(n) }, el('span', {}, NIVELURI[n].nume), e ? el('small', {}, e) : null);
  })), acum);
}

export { eMic, idTema, TEME_C, NIVELURI };

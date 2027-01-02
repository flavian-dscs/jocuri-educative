// Kooli, prietenul copilului în aplicația familiei. Pentru copiii care încă nu citesc, totul e spus cu voce:
// - la prima intrare: salut pe nume, prezentare, „Știi să citești?” (cu proba de citit), apoi turul ecranului;
// - în colțul ecranului: apeși pe Kooli și îți spune ce e de făcut aici;
// - o dată pe zi: „Bine ai revenit, Mara!”.
import { h } from './ui.js';
import { REPLICI, PROBA_CITIT, pentruVoce } from './kooli-replici.mjs';
import { arataEmotie, kooliDupaVoce } from './emotii.js';
import { srcMascota } from './mascote.js';
import { VOCE_FATA_PE_PAUZA, propozitii, cale, limbaScurta } from './voce-inregistrata.mjs';

const AUDIO = '/audio/kooli/';
let api = null; // api-ul aplicației familiei (setat de familie.js)
export const configureaza = (o) => (api = o.api);
let copil = null; // copilul de acum: Kooli vorbește cu vocea aleasă de el
/** Vocea lui Kooli pentru copil: aleasă la prima intrare; până atunci, după copil (fetelor, Kooli fată).
 * Cât timp vocea de fată e pe pauză, toți copiii îl aud (și îl văd) pe Kooli băiat. */
export const voceKooli = (c = copil) => (VOCE_FATA_PE_PAUZA ? 'M' : c?.kooli?.voce || (c?.gender === 'F' ? 'F' : 'M'));
/** Kooli băiat sau Kooli fată, după vocea aleasă: numele personajului și poza lui. */
export const personajKooli = (c = copil) => kooliDupaVoce(voceKooli(c));
export const pozaKooli = (c = copil) => srcMascota(personajKooli(c), true);
const imgKooli = (extra = {}) => h('img', { class: 'kooli-poza', src: pozaKooli(), alt: 'Kooli', ...extra });
/** După ce copilul schimbă vocea, Kooli de pe ecran devine băiat sau fată pe loc. */
function reimprospateazaPoza() {
  for (const i of document.querySelectorAll('img.kooli-poza')) {
    i.src = pozaKooli();
    i.classList.remove('emotie');
    if (i.closest('.kooli-mare')) arataEmotie(i, personajKooli(), 'salut', { apoi: 4500 }); // „Uite-mă!”
  }
}
/** Copilul care folosește acum aplicația (null: nimeni, de exemplu în zona părintelui). */
export function pentruCopil(c) {
  copil = c;
  window.JocCititor = c ? cititor : null;
}
const T = (cheie, voce = voceKooli()) => pentruVoce(REPLICI[cheie]?.text || '', voce);

// ------------------------------------------------------------------ stilul (o singură dată)
let cuStil = false;
function stil() {
  if (cuStil) return;
  cuStil = true;
  document.head.append(h('style', {}, `
.kooli-colt { position: fixed; left: max(10px, env(safe-area-inset-left)); bottom: max(10px, env(safe-area-inset-bottom)); z-index: 60; width: 74px; height: 74px; border: 0; padding: 0; border-radius: 50%; background: #fff; box-shadow: 0 4px 14px #1f5fd155, 0 0 0 4px #fff; cursor: pointer; animation: kooli-leagan 3.2s ease-in-out infinite; }
.kooli-colt.bara { position: static; width: 44px; height: 44px; flex: none; box-shadow: 0 0 0 3px #ffd84d; animation: none; }
.kooli-bula.sus { bottom: auto; top: calc(max(10px, env(safe-area-inset-top)) + 62px); left: auto; right: max(10px, env(safe-area-inset-right)); }
.kooli-bula.sus::after { bottom: auto; top: -10px; left: auto; right: 24px; border-top: 0; border-bottom: 10px solid #fff; }
.kooli-colt img, .kooli-mare img { width: 100%; height: 100%; object-fit: contain; display: block; }
.kooli-colt.vorbeste, .kooli-mare.vorbeste { animation: kooli-vorbeste .5s ease-in-out infinite alternate; }
@keyframes kooli-leagan { 50% { transform: translateY(-5px) rotate(-4deg); } }
@keyframes kooli-vorbeste { from { transform: scale(1); } to { transform: scale(1.07) rotate(2deg); } }
.kooli-bula { position: fixed; left: max(10px, env(safe-area-inset-left)); bottom: calc(max(10px, env(safe-area-inset-bottom)) + 88px); z-index: 150; max-width: min(320px, calc(100vw - 24px)); background: #fff; border-radius: 18px; padding: 12px 14px; box-shadow: 0 6px 24px #0f172a33; font-weight: 700; font-size: 1.02rem; line-height: 1.35; color: #1f2937; display: grid; gap: 8px; }
.kooli-bula::after { content: ''; position: absolute; left: var(--coada, 28px); bottom: -10px; border: 10px solid transparent; border-top-color: #fff; border-bottom: 0; }
.kooli-bula.dedesubt::after { bottom: auto; top: -10px; border-top: 0; border-bottom: 10px solid #fff; }
.kooli-bula .rand { display: flex; gap: 6px; flex-wrap: wrap; }
.kooli-bula button { border: 0; background: #eef4ff; color: #1f5fd1; font: inherit; font-weight: 800; font-size: .92rem; padding: 8px 12px; border-radius: 12px; cursor: pointer; }
.kooli-strat { position: fixed; inset: 0; z-index: 200; background: #0f172acc; display: grid; place-items: center; padding: 18px; }
.kooli-strat.transparent { background: #0f172a99; place-items: end center; pointer-events: none; }
.kooli-strat.transparent > * { pointer-events: auto; }
.kooli-panou { position: relative; width: min(460px, 100%); max-height: calc(100dvh - 36px); overflow-y: auto; background: #fff; border-radius: 26px; padding: 18px; display: grid; justify-items: center; gap: 12px; text-align: center; box-shadow: 0 12px 40px #0006; }
.kooli-x { position: absolute; top: 10px; right: 10px; z-index: 1; width: 46px; height: 46px; border-radius: 50%; border: 0; background: #eef2f7; color: #334155; font: inherit; font-size: 1.3rem; font-weight: 900; cursor: pointer; display: grid; place-items: center; }
.kooli-x:hover, .kooli-x:focus-visible { background: #dbe4f0; outline: 3px solid #1f5fd1; }
.kooli-mare { width: 150px; height: 150px; animation: kooli-leagan 3.2s ease-in-out infinite; }
.kooli-panou .spune { font-size: 1.12rem; font-weight: 800; line-height: 1.35; color: #1f2937; }
.kooli-panou .alegeri { display: flex; gap: 14px; justify-content: center; }
.kooli-alege { width: 132px; height: 132px; border-radius: 26px; border: 4px solid #e3e7ef; background: #f8fafc; font-size: 3.6rem; display: grid; place-items: center; cursor: pointer; box-shadow: 0 5px 0 #e3e7ef; }
.kooli-alege:active { transform: translateY(4px); box-shadow: 0 1px 0 #e3e7ef; }
.kooli-alege.da { border-color: #1fa463; background: #ecfdf3; }
.kooli-alege.nu { border-color: #f59e0b; background: #fffbeb; }
.kooli-btn { border: 0; background: #1fa463; color: #fff; font: inherit; font-weight: 900; font-size: 1.25rem; padding: 14px 26px; border-radius: 18px; box-shadow: 0 5px 0 #137a48; cursor: pointer; }
.kooli-btn.alb { background: #fff; color: #1f2937; border: 2px solid #e3e7ef; box-shadow: 0 3px 0 #e3e7ef; font-size: 1rem; padding: 10px 18px; }
.kooli-btn:active { transform: translateY(4px); box-shadow: 0 1px 0 #137a48; }
.kooli-proba { font-size: clamp(1.35rem, 5.5vw, 1.8rem); font-weight: 800; line-height: 1.5; background: #fffbeb; border: 3px dashed #f59e0b; border-radius: 18px; padding: 14px 16px; color: #1f2937; }
.kooli-tinta { position: relative; z-index: 201; animation: kooli-sclipire 1.1s ease-in-out infinite; }
.f-jocuri.kooli-tinta { border-radius: 18px; background: #fff; }
@keyframes kooli-sclipire { 0%, 100% { box-shadow: 0 0 0 6px #ffd84d, 0 0 30px 10px #ffd84dcc; } 50% { box-shadow: 0 0 0 10px #ffd84d, 0 0 46px 18px #ffd84d; } }
.kooli-strat.transparent .kooli-mare { width: 84px; height: 84px; }
.kooli-strat.transparent .kooli-panou { padding: 12px 14px; gap: 8px; }
.kooli-mana { position: fixed; z-index: 202; font-size: 3rem; pointer-events: none; animation: kooli-apasa .9s ease-in-out infinite; filter: drop-shadow(0 3px 4px #0005); }
@keyframes kooli-apasa { 50% { transform: translate(-6px, -12px); } }
.kooli-alege.voce.ales { border-color: #1f5fd1; background: #eef4ff; box-shadow: 0 5px 0 #1f5fd1; }
.varianta.kooli-citeste, .pot-a.kooli-citeste { background: #fff3a3 !important; border-color: #f5c400 !important; box-shadow: 0 0 0 4px #ffd84d, 0 0 18px 4px #ffd84daa !important; transform: scale(1.04); transition: transform .15s, background .15s; }
.kooli-colt.kooli-trag { animation: kooli-zboara .35s ease-in-out infinite alternate; transform: scale(1.2); box-shadow: 0 14px 30px #1f5fd166, 0 0 0 4px #ffd84d; cursor: grabbing; }
.kooli-colt.kooli-aterizeaza { animation: kooli-aterizeaza .6s ease-out; }
@keyframes kooli-zboara { from { transform: scale(1.2) rotate(-8deg); } to { transform: scale(1.2) rotate(8deg); } }
@keyframes kooli-aterizeaza { 0% { transform: scale(1.25) translateY(-10px); } 50% { transform: scale(.9, 1.1); } 75% { transform: scale(1.06, .94); } 100% { transform: scale(1); } }
.kooli-sunet { border: 0; background: #1f5fd1; color: #fff; font: inherit; font-weight: 900; padding: 12px 18px; border-radius: 16px; cursor: pointer; }
@media (orientation: landscape) and (max-height: 760px) {
  .kooli-strat { padding: 10px; }
  .kooli-panou { width: min(680px, 100%); max-height: calc(100dvh - 20px); padding: 12px 18px; gap: 8px; }
  .kooli-mare { width: 92px; height: 92px; }
  .kooli-proba { font-size: clamp(1.1rem, 3.6vh, 1.5rem); line-height: 1.4; padding: 10px 14px; }
  .kooli-alege { width: 104px; height: 104px; font-size: 3rem; }
  .kooli-btn { padding: 11px 22px; font-size: 1.1rem; }
}
@media (orientation: landscape) and (max-height: 480px) {
  .kooli-mare { width: 58px; height: 58px; }
  .kooli-panou .spune { font-size: 1rem; }
  .kooli-proba { font-size: 1.1rem; padding: 8px 12px; }
  .kooli-alege { width: 84px; height: 84px; font-size: 2.4rem; }
  .kooli-x { width: 40px; height: 40px; top: 6px; right: 6px; }
}
`));
}

// ------------------------------------------------------------------ vocea
const player = typeof Audio === 'function' ? new Audio() : null;
let vorbireCurenta = null; // { gata }
let laBlocare = null; // dacă browserul nu ne lasă să pornim sunetul singuri
const vorbitori = new Set(); // elementele Kooli care „vorbesc” acum (se mișcă)
function opreste() {
  if (player) player.pause();
  vorbireCurenta?.gata();
}
/** Pornește un fișier; promite când s-a terminat (sau a eșuat). textul = cât să așteptăm fără sunet. */
function reda(url, text = '') {
  if (stratInchis) return Promise.resolve(false); // copilul a închis fereastra: Kooli nu mai vorbește
  opreste();
  return new Promise((ok) => {
    let terminat = false;
    const gata = (r = true) => {
      if (terminat) return;
      terminat = true;
      vorbireCurenta = null;
      vorbitori.forEach((e) => e.classList.remove('vorbeste'));
      ok(r);
    };
    vorbireCurenta = { gata };
    vorbitori.forEach((e) => e.isConnected || vorbitori.delete(e));
    vorbitori.forEach((e) => e.classList.add('vorbeste'));
    if (!player) return setTimeout(() => gata(false), 1500 + text.length * 55);
    player.onended = () => gata(true);
    player.onerror = () => gata(false);
    player.src = url;
    player.play().catch((e) => {
      if (e?.name === 'NotAllowedError' && laBlocare) laBlocare(() => player.play().catch(() => gata(false)));
      else gata(false);
    });
    setTimeout(() => gata(true), 4000 + text.length * 120); // siguranță
  });
}
const spune = (cheie, voce = voceKooli()) => reda(`${AUDIO}${voce}/${cheie}.mp3`, T(cheie, voce));
/** Salutul pe nume (de pe server); dacă nu se poate, cel înregistrat „Bună, prietene/prietenă!”. */
async function spunePeNume(c, fel) {
  const ok = await reda(`/api/familie/copii/${c.id}/kooli/${fel}.mp3?v=${voceKooli(c)}`, '');
  if (ok) return true;
  return spune(fel === 'revenit' ? 'revenit' : c.gender === 'F' ? 'salut-prietena' : 'salut-prietene');
}
const textSalut = (c, fel) => (fel === 'revenit' ? `Bine ai revenit, ${c.first_name}!` : `Bună, ${c.first_name}!`);

// ------------------------------------------------------------------ profilul copilului (citit)
const profil = (c) => (c.kooli ||= { intro: false, citeste: null, cuvinte_min: null, voce: null });
async function salveaza(c, date) {
  try {
    const r = await api(`/copii/${c.id}/kooli`, date);
    c.kooli = r.kooli;
  } catch {
    Object.assign(profil(c), date.citeste != null ? { citeste: date.citeste, cuvinte_min: date.cuvinte_min ?? null } : {}, date.intro ? { intro: true } : {}, date.voce ? { voce: date.voce } : {});
  }
}
/** Îi citim întrebările cu voce tare? Da, dacă nu citește, citește încet sau e mic și nu știm încă. */
export function citesteSingur(c) {
  // 🧩 „Întrebări citite de Kooli” (profilul de sprijin): Kooli citește mereu, doar cu vocea înregistrată
  if (c?.setari?.citite_kooli) return false;
  const k = profil(c);
  if (k.citeste === 0) return false;
  if (k.citeste === 1) return k.cuvinte_min == null || k.cuvinte_min >= 45; // fără probă: a spus părintele
  return c.grade >= 2;
}

// ------------------------------------------------------------------ Kooli în colț
const AJUTOR = { cine: 'ajutor-cine', acasa: 'ajutor-acasa', atelier: 'ajutor-atelier', pictez: 'ajutor-pictez', lectie: 'ajutor-lectie', lume: 'ajutor-lume' };
/**
 * Butonul cu Kooli: în colțul de jos al ecranului sau, unde jos sunt butoanele copilului (lecția, pictura),
 * mic, în bara de sus (inBara). Se pune în pagină și dispare odată cu ea.
 */
let coltImg = null; // Kooli din colț (salută o dată pe zi)
export function colt(c, ecran, { inBara = false } = {}) {
  stil();
  pentruCopil(c);
  const img = imgKooli();
  coltImg = img;
  const btn = h('button', { class: `kooli-colt ${inBara ? 'bara' : ''}`, title: 'Kooli te ajută', 'aria-label': 'Kooli te ajută' }, img);
  vorbitori.add(btn);
  let bula = null;
  const inchide = () => (bula?.remove(), (bula = null));
  if (!inBara) mutabil(btn, () => (inchide(), opreste()));
  btn.addEventListener('click', () => {
    if (btn.__mutat) return void (btn.__mutat = false);
    if (bula) return inchide(), opreste();
    const cheie = AJUTOR[ecran] || 'ajutor-acasa';
    const extra = [];
    if (c) {
      const k = profil(c);
      if (k.citeste !== 1) extra.push(h('button', { onclick: () => (inchide(), stiuSaCitesc(c).catch(ignoraInchis)) }, '📖 Știu să citesc'));
      else extra.push(h('button', { onclick: async () => (inchide(), await salveaza(c, { citeste: 0 }), spune('nu-mai-citesc')) }, '🙈 Citește-mi tu'));
      if (!VOCE_FATA_PE_PAUZA) extra.push(h('button', { onclick: () => (inchide(), opreste(), schimbaVoce(c).catch(ignoraInchis)) }, '🗣️ Altă voce'));
    }
    bula = h('div', { class: `kooli-bula ${inBara ? 'sus' : ''}` }, T(cheie), h('div', { class: 'rand' }, h('button', { onclick: () => spune(cheie) }, '🔁 Încă o dată'), ...extra));
    document.body.append(bula);
    if (!inBara) langa(bula, btn);
    // bula pleacă odată cu ecranul
    const paza = setInterval(() => !btn.isConnected && (clearInterval(paza), inchide(), opreste()), 500);
    spune(cheie);
  });
  return inBara ? btn : h('div', { class: 'kooli-loc' }, btn);
}

/**
 * Kooli se poate muta: ții apăsat pe el (o clipă), apoi îl plimbi pe ecran; rămâne unde l-ai lăsat
 * (ținut minte pe dispozitiv). O atingere scurtă îl întreabă, ca înainte.
 */
const LOC = 'kooli:loc';
function puneLa(btn, loc) {
  if (!loc) return;
  const w = btn.offsetWidth || 74, hh = btn.offsetHeight || 74;
  const x = Math.max(4, Math.min(innerWidth - w - 4, loc.x * innerWidth - w / 2));
  const y = Math.max(4, Math.min(innerHeight - hh - 4, loc.y * innerHeight - hh / 2));
  Object.assign(btn.style, { left: `${x}px`, top: `${y}px`, bottom: 'auto', right: 'auto' });
}
/** Bula stă lângă Kooli, oriunde l-a mutat copilul (deasupra sau dedesubt, cât încape pe ecran). */
function langa(bula, btn) {
  if (!localStorage.getItem(LOC)) return; // Kooli e la locul lui: bula are deja locul ei
  const k = btn.getBoundingClientRect(), b = bula.getBoundingClientRect();
  const x = Math.max(8, Math.min(innerWidth - b.width - 8, k.left + k.width / 2 - b.width / 2));
  const sus = k.top > b.height + 16;
  const y = sus ? k.top - b.height - 10 : Math.min(innerHeight - b.height - 8, k.bottom + 10);
  bula.classList.toggle('dedesubt', !sus);
  bula.style.setProperty('--coada', `${Math.max(12, Math.min(b.width - 32, k.left + k.width / 2 - x - 10))}px`);
  Object.assign(bula.style, { left: `${x}px`, top: `${y}px`, bottom: 'auto', right: 'auto' });
}
function mutabil(btn, laInceput) {
  let tinut = null, trag = false, start = null;
  const loc = () => { try { return JSON.parse(localStorage.getItem(LOC)); } catch { return null; } };
  requestAnimationFrame(() => puneLa(btn, loc()));
  addEventListener('resize', () => btn.isConnected && puneLa(btn, loc()));
  btn.style.touchAction = 'none';
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  btn.addEventListener('pointerdown', (e) => {
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    clearTimeout(tinut);
    tinut = setTimeout(() => {
      trag = true;
      laInceput?.();
      btn.setPointerCapture?.(start.id);
      btn.classList.add('kooli-trag');
      navigator.vibrate?.(30);
    }, 350);
  });
  btn.addEventListener('pointermove', (e) => {
    if (!start) return;
    if (!trag && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) return clearTimeout(tinut), (start = null);
    if (trag) puneLa(btn, { x: e.clientX / innerWidth, y: e.clientY / innerHeight });
  });
  const lasa = (e) => {
    clearTimeout(tinut);
    if (trag) {
      const l = { x: e.clientX / innerWidth, y: e.clientY / innerHeight };
      try { localStorage.setItem(LOC, JSON.stringify(l)); } catch { /* nu e grav */ }
      btn.classList.remove('kooli-trag');
      btn.classList.add('kooli-aterizeaza');
      setTimeout(() => btn.classList.remove('kooli-aterizeaza'), 600);
      btn.__mutat = true; // atingerea asta nu deschide bula
    }
    trag = false;
    start = null;
  };
  btn.addEventListener('pointerup', lasa);
  btn.addEventListener('pointercancel', lasa);
}

/**
 * Kooli arată spre un buton și spune o replică (bula sus, cu mânuța pe buton). Se închide la atingere
 * sau după ce a terminat de vorbit. Cu oData: doar prima dată pentru copilul ăsta.
 */
export async function explica(c, cheie, tinta, { oData = null } = {}) {
  stil();
  if (oData) {
    const k = `kooli:${oData}:${c.id}`;
    if (localStorage.getItem(k)) return;
    localStorage.setItem(k, '1');
  }
  const bula = h('div', { class: 'kooli-bula sus' }, h('div', { style: { display: 'flex', gap: '10px', alignItems: 'center' } }, imgKooli({ alt: '', style: { width: '54px', height: '54px', objectFit: 'contain', flex: 'none' } }), T(cheie)));
  document.body.append(bula);
  const stinge = arata(tinta);
  const inchide = () => (bula.remove(), stinge(), document.removeEventListener('pointerdown', inchide, true));
  document.addEventListener('pointerdown', inchide, true);
  await spune(cheie);
  setTimeout(inchide, 1500);
}

// ------------------------------------------------------------------ ferestre mari (tur, întrebări)
/** Fereastra lui Kooli se poate închide oricând (✕, Esc, „Înapoi”): pașii rămași se opresc în liniște. */
let stratInchis = false;
class Inchis extends Error {}
const ignoraInchis = (e) => { if (!(e instanceof Inchis)) throw e; };
function strat(...continut) {
  stil();
  stratInchis = false;
  const mare = h('div', { class: 'kooli-mare' }, arataEmotie(imgKooli(), personajKooli(), 'salut', { apoi: 5000 }));
  vorbitori.add(mare);
  const spuneEl = h('div', { class: 'spune' });
  const jos = h('div', { class: 'jos' });
  const x = h('button', { class: 'kooli-x', title: 'Închide', 'aria-label': 'Închide' }, '✕');
  const panou = h('div', { class: 'kooli-panou' }, x, mare, spuneEl, ...continut, jos);
  const s = h('div', { class: 'kooli-strat', role: 'dialog', 'aria-modal': 'true' }, panou);
  document.body.append(s);
  const curatari = new Set(); // ce trebuie strâns la închidere (mânuța care arată, butoane blocate)
  let inchis = false;
  const tasta = (e) => (e.key === 'Escape' || e.key === 'GoBack' || e.key === 'BrowserBack') && (e.preventDefault(), inchide());
  function inchide() {
    if (inchis) return;
    inchis = stratInchis = true;
    opreste();
    curatari.forEach((f) => f());
    s.remove();
    vorbitori.delete(mare);
    laBlocare = null;
    removeEventListener('keydown', tasta, true);
    setTimeout(() => (stratInchis = false), 300); // pașii rămași au văzut deja că e închis
  }
  x.addEventListener('click', inchide);
  addEventListener('keydown', tasta, true);
  // dacă browserul cere o atingere înainte de sunet
  laBlocare = (porneste) => jos.replaceChildren(h('button', { class: 'kooli-sunet', onclick: () => (jos.replaceChildren(), porneste()) }, '🔊 Apasă ca să-l auzi pe Kooli'));
  const viu = () => { if (inchis) throw new Inchis(); };
  return {
    s, panou, jos, viu,
    curata: (f) => (curatari.add(f), () => (curatari.delete(f), f())),
    text: (t) => (viu(), spuneEl.replaceChildren(t)),
    gata: () => (s.remove(), vorbitori.delete(mare), (laBlocare = null), removeEventListener('keydown', tasta, true)),
  };
}
const asteaptaApasare = (el) => new Promise((ok) => el.addEventListener('click', ok, { once: true }));

/** Arată spre un element al paginii: îl luminează și pune o mânuță deasupra. */
function arata(tinta) {
  if (!tinta) return () => {};
  tinta.scrollIntoView({ block: 'center', behavior: 'smooth' });
  tinta.classList.add('kooli-tinta');
  const mana = h('div', { class: 'kooli-mana' }, '👆');
  document.body.append(mana);
  let cadru;
  const pune = () => {
    const b = tinta.getBoundingClientRect();
    mana.style.left = `${Math.min(innerWidth - 60, b.left + b.width / 2 - 10)}px`;
    mana.style.top = `${Math.min(innerHeight - 70, b.bottom - 14)}px`;
    cadru = requestAnimationFrame(pune);
  };
  pune();
  return () => (cancelAnimationFrame(cadru), mana.remove(), tinta.classList.remove('kooli-tinta'));
}

// ------------------------------------------------------------------ „Știi să citești?” și proba de citit
async function intrebaCitit(c, S) {
  const da = h('button', { class: 'kooli-alege da', 'aria-label': 'Da, știu să citesc' }, '📖');
  const nu = h('button', { class: 'kooli-alege nu', 'aria-label': 'Încă nu știu să citesc' }, '🙈');
  S.text(T('citesti'));
  const alegeri = h('div', { class: 'alegeri' }, da, nu);
  S.jos.before(alegeri);
  const vorbire = spune('citesti');
  const raspuns = await Promise.race([asteaptaApasare(da).then(() => 1), asteaptaApasare(nu).then(() => 0)]);
  alegeri.remove();
  opreste();
  await vorbire;
  if (raspuns) return probaCitit(c, S);
  await salveaza(c, { citeste: 0 });
  S.text(T('nu-citeste'));
  await spune('nu-citeste');
}

async function probaCitit(c, S) {
  const fraza = PROBA_CITIT[Math.max(0, Math.min(4, c.grade))] || PROBA_CITIT[1];
  const cuvinte = fraza.split(/\s+/).filter(Boolean).length;
  S.text(T('test-citire'));
  await spune('test-citire');
  const proba = h('div', { class: 'kooli-proba' }, fraza);
  const gata = h('button', { class: 'kooli-btn' }, '✅ Gata');
  const nuPot = h('button', { class: 'kooli-btn alb' }, '🙈 E prea greu');
  S.text('Citește cu voce tare:');
  const zona = h('div', { style: { display: 'grid', gap: '12px', justifyItems: 'center' } }, proba, h('div', { class: 'alegeri' }, gata, nuPot));
  S.jos.before(zona);
  const t0 = performance.now();
  const ales = await Promise.race([asteaptaApasare(gata).then(() => 1), asteaptaApasare(nuPot).then(() => 0)]);
  const sec = Math.max(1, (performance.now() - t0) / 1000);
  zona.remove();
  if (!ales) {
    await salveaza(c, { citeste: 0 });
    S.text(T('nu-citeste'));
    return spune('nu-citeste');
  }
  const pemin = Math.round((cuvinte / sec) * 60);
  await salveaza(c, { citeste: 1, cuvinte_min: pemin });
  const cheie = citesteSingur(c) ? 'citire-bravo' : 'citire-ajut';
  S.text(T(cheie));
  await spune(cheie);
}

/** Din colț: „📖 Știu să citesc” → proba de citit, cu Kooli mare. */
async function stiuSaCitesc(c) {
  const S = strat();
  S.text(T('stiu-citi'));
  await spune('stiu-citi');
  await probaCitit(c, S);
  const ok = h('button', { class: 'kooli-btn' }, '👍 Mai departe');
  S.jos.replaceChildren(ok);
  await asteaptaApasare(ok);
  S.gata();
}

// ------------------------------------------------------------------ prima intrare și „bine ai revenit”
const azi = () => new Date().toLocaleDateString('en-CA');
/**
 * Pe ecranul de acasă al copilului: la prima intrare, turul cu Kooli; altfel, o dată pe zi, „Bine ai revenit!”.
 * repere = { jocuri, steluta } (elementele de arătat în tur).
 */
export async function laAcasa(c, repere) {
  stil();
  pentruCopil(c);
  const k = profil(c);
  if (!k.intro) return tur(c, repere).catch(ignoraInchis);
  const cheie = `kooli:revenit:${c.id}`;
  if (localStorage.getItem(cheie) === azi()) return;
  localStorage.setItem(cheie, azi());
  const bula = h('div', { class: 'kooli-bula' }, textSalut(c, 'revenit'));
  document.body.append(bula);
  if (coltImg?.isConnected) arataEmotie(coltImg, personajKooli(c), 'salut', { apoi: 4500 });
  await spunePeNume(c, 'revenit');
  setTimeout(() => bula.remove(), 2500);
}

async function tur(c, repere) {
  localStorage.setItem(`kooli:revenit:${c.id}`, azi());
  const S = strat();
  S.curata(() => salveaza(c, { intro: true })); // închis cu ✕: turul nu mai revine (Kooli rămâne în colț)
  // 1. salutul pe nume și prezentarea
  S.text(textSalut(c, 'salut'));
  await spunePeNume(c, 'salut');
  // 2. ce voce să aibă Kooli: băiat sau fată (cât timp vocea de fată e pe pauză, nu întrebăm)
  if (!VOCE_FATA_PE_PAUZA) await alegeVoce(c, S);
  S.text(T('prezentare'));
  await spune('prezentare');
  // 3. știi să citești?
  await intrebaCitit(c, S);
  await salveaza(c, { intro: true });
  // 4. jocurile, apoi steluța: fereastra coboară jos, ca să se vadă ecranul
  S.viu();
  S.s.classList.add('transparent');
  if (repere?.jocuri) {
    S.s.style.pointerEvents = 'auto'; // la jocuri doar arătăm: nu intră încă în ele
    const stinge = S.curata(arata(repere.jocuri));
    S.text(T('tur-jocuri'));
    const mai = h('button', { class: 'kooli-btn alb' }, '👍 Am înțeles');
    S.jos.replaceChildren(mai);
    repere.jocuri.style.pointerEvents = 'none';
    S.curata(() => (repere.jocuri.style.pointerEvents = ''));
    spune('tur-jocuri');
    await asteaptaApasare(mai);
    repere.jocuri.style.pointerEvents = '';
    opreste();
    stinge();
  }
  // steluța: copilul apasă pe ea și începe lecția (sau închide cu „Mai târziu”)
  S.viu();
  S.s.style.pointerEvents = 'none';
  const stinge = S.curata(arata(repere?.steluta));
  S.text(T('tur-steluta'));
  const tarziu = h('button', { class: 'kooli-btn alb' }, 'Mai târziu');
  S.jos.replaceChildren(tarziu);
  spune('tur-steluta');
  await Promise.race([asteaptaApasare(tarziu), repere?.steluta ? asteaptaApasare(repere.steluta) : new Promise(() => {})]);
  opreste();
  stinge();
  S.gata();
}

// ------------------------------------------------------------------ alegerea vocii (în tur și din colț)
/** Kooli întreabă „Ce voce vrei să am?”: 👦 / 👧, fiecare spune „Așa vorbesc eu!”, apoi butonul verde. */
async function alegeVoce(c, S) {
  let ales = voceKooli(c);
  S.text(T('alege-voce', ales));
  const buton = (v, emoji, nume) => h('button', { class: 'kooli-alege voce', 'aria-label': nume, 'data-voce': v },
    h('img', { src: srcMascota(kooliDupaVoce(v)), alt: '', style: { width: '84px', height: '84px', objectFit: 'contain', display: 'block', margin: '0 auto' } }), h('small', { style: { display: 'block', fontSize: '1rem' } }, emoji));
  const b = { M: buton('M', '👦', 'Kooli băiat'), F: buton('F', '👧', 'Kooli fată') };
  const marcheaza = () => Object.entries(b).forEach(([v, el]) => el.classList.toggle('ales', v === ales));
  marcheaza();
  const bun = h('button', { class: 'kooli-btn' }, '✅ Asta îmi place!');
  const zona = h('div', { style: { display: 'grid', gap: '14px', justifyItems: 'center' } }, h('div', { class: 'alegeri' }, b.M, b.F), bun);
  S.jos.before(zona);
  for (const [v, el] of Object.entries(b))
    el.addEventListener('click', () => {
      ales = v;
      marcheaza();
      profil(c).voce = v; // Kooli se schimbă pe loc în băiat sau fată
      reimprospateazaPoza();
      S.text(T('asa-vorbesc', v));
      spune('asa-vorbesc', v);
    });
  spune('alege-voce', ales);
  await asteaptaApasare(bun);
  opreste();
  zona.remove();
  await salveaza(c, { voce: ales });
  profil(c).voce = ales;
}
/** Din colț: „🗣️ Altă voce”. */
async function schimbaVoce(c) {
  const S = strat();
  await alegeVoce(c, S);
  S.gata();
}

// ------------------------------------------------------------------ Kooli citește întrebările din jocuri
// Fiecare propoziție (din enunț, din fiecare variantă, din textele Muzeului și ale lui „Știai că?”) are mp3-ul ei,
// înregistrat o dată cu vocea lui Kooli și publicat cu site-ul (voce-inregistrata.mjs); variantele se luminează
// cu galben cât le spune. Ce nu e încă înregistrat îl poate face serverul, dacă are vocea lui Kooli.
// Vocea dispozitivului NU se folosește niciodată: fără fișier, Kooli tace.
let citire = 0; // numărul citirii de acum: o citire nouă (sau un răspuns) o oprește pe cea veche
let faraServer = false; // serverul n-are vocea lui Kooli (de ex. fără cheie): nu-l mai întrebăm în sesiunea asta
const preluate = new Map(); // url → Promise<blobUrl|null>
const lipsesc = new Set(); // fișierele înregistrate care nu există (încă): nu le mai cerem în sesiunea asta
const STRAINE = { engleza: 'en-GB', franceza: 'fr-FR', germana: 'de-DE', spaniola: 'es-ES', italiana: 'it-IT' };
const DIACRITICE = { test: (x) => eRomanesc(String(x)) };
const eRomanesc = (x) => /[ășțşţ]/i.test(x) || (/[âî]/i.test(x) && !/[éèêëçàùûôœ’']|(^|\s)(le|la|les|un|une|des|du)(\s|$)/i.test(x)); // â/î sunt și în franceză (gâteau, s’il te plaît): acolo nu înseamnă română
function preia(url) {
  if (lipsesc.has(url)) return Promise.resolve(null);
  if (!preluate.has(url))
    preluate.set(url, fetch(url, { credentials: 'same-origin' }).then((r) => {
      if (r.status === 503 && url.startsWith('/api/')) faraServer = true;
      if (r.status === 404 && url.startsWith('/audio/')) lipsesc.add(url);
      return r.ok && /audio|mpeg|octet/.test(r.headers.get('content-type') || 'audio') ? r.blob().then((b) => URL.createObjectURL(b)) : null; // doar sunet (nu o pagină)
    }).catch(() => null).then((f) => {
      if (!f) preluate.delete(url); // n-a mers acum (rețea, serverul ocupat): data viitoare încercăm din nou
      return f;
    }));
  return preluate.get(url);
}
/** Ca preia, dar dacă n-a mers, mai încearcă de două ori, puțin mai târziu (altfel varianta s-ar sări pe tăcute). */
async function preiaSigur(url, eIncaAici = () => true) {
  for (let n = 0; n < 3; n++) {
    const f = await preia(url);
    if (f || faraServer || lipsesc.has(url) || !eIncaAici()) return f;
    await new Promise((ok) => setTimeout(ok, 800 * (n + 1)));
  }
  return null;
}
/** Fișierele înregistrate ale unui text: [{ f: blobUrl|null, t: propoziția }], în ordine. */
async function inregistrate(text, lang, voce) {
  const parti = propozitii(text);
  return Promise.all(parti.map(async (t) => ({ t, f: await cale(lang, t, voce).then((u) => preiaSigur(u)).catch(() => null) })));
}
/**
 * Pregătește (pornește descărcarea) și întoarce funcția care spune textul: vocea înregistrată, propoziție cu propoziție;
 * dacă nu e înregistrată nicio propoziție, vocea de pe server (doar în română); altfel nimic.
 * cheie = textul după care se caută fișierele înregistrate; deServer = textul trimis serverului.
 */
function pregateste(cheie, lang, id, deServer = cheie, voce = undefined, doarInregistrat = false) {
  const gata = inregistrate(cheie, lang, voce);
  return async () => {
    const fis = await gata;
    if (id !== citire) return;
    if (fis.some((x) => x.f)) {
      for (const x of fis) {
        if (id !== citire) return;
        if (x.f) await reda(x.f, x.t);
      }
      return;
    }
    if (doarInregistrat || voce || limbaScurta(lang) !== 'ro' || !copil || faraServer) return; // serverul are doar vocea lui Kooli
    const f = await preiaSigur(`/api/familie/copii/${copil.id}/voce.mp3?r=3&v=${voceKooli()}&t=${encodeURIComponent(deServer)}`, () => id === citire);
    if (f && id === citire) await reda(f, deServer);
  };
}
const lumineaza = (el, da) => el?.classList.toggle('kooli-citeste', da);
const faraEmoji = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]/gu, ' ').replace(/\s+/g, ' ').trim();
const VARIANTE = '.variante .varianta, .f-variante .f-varianta';
/** Kooli spune un text (de ex. o curiozitate, un exponat din Muzeu, numele cubului ales), cu vocea lui înregistrată.
 * voce: alt personaj cu vocea înregistrată (de ex. 'poni', la lecțiile de șah); fără ea, Kooli.
 * lang: limba textului (de ex. 'es-ES' pentru un cuvânt spaniol, la „🎤 Repetă după mine”); implicit româna. */
export async function spuneText(t, { voce, lang = 'ro-RO' } = {}) {
  cititor.opreste();
  const id = citire;
  const cheie = faraEmoji(t);
  if (!cheie) return;
  await pregateste(cheie, lang, id, (window.Joc?.vorbit || faraEmoji)(t).trim(), voce)();
}
export const cititor = {
  opreste() {
    citire++;
    opreste();
    document.querySelectorAll('.kooli-citeste').forEach((e) => e.classList.remove('kooli-citeste'));
  },
  async citeste(ex, nod) {
    cititor.opreste();
    const id = citire;
    stil();
    const vorbit = window.Joc?.vorbit || faraEmoji;
    const strain = STRAINE[ex.subject];
    const limba = (lista) => (strain && !lista.some((x) => DIACRITICE.test(x)) ? strain : 'ro-RO');
    const parti = []; // { t, lang, el }
    const adauga = (t, lang = 'ro-RO', el = null) => {
      const v = vorbit(t);
      if (v) parti.push({ t: v, lang, el });
    };
    const P = ex.potrivire;
    // formatele noi ale jocurilor (Ș1): doar textele lor exacte, și doar cu vocea deja înregistrată
    const doarInregistrat = Array.isArray(ex.vorbire);
    if (doarInregistrat) ex.vorbire.forEach((t) => adauga(t, limba(ex.vorbire)));
    else if (P) {
      adauga(P.enunt);
      const lang = limba(P.perechi.map((x) => x[0]));
      const butA = nod ? [...nod.querySelectorAll('.pot-a')] : [];
      P.perechi.forEach((p, i) => adauga(p[0], lang, butA[i]));
    } else {
      if (ex.visual) adauga(ex.visual);
      adauga(ex.prompt);
      const lang = limba(ex.choices || []);
      const but = nod ? [...nod.querySelectorAll(VARIANTE)] : [];
      // copilul a ales: Kooli tace
      if (nod && !nod.__kooliAscult) {
        nod.__kooliAscult = true;
        nod.addEventListener('pointerdown', (e) => e.target.closest?.(VARIANTE) && cititor.opreste(), true);
      }
      (ex.choices || []).forEach((x, i) => adauga(x, lang, but[i]));
    }
    const spuneri = parti.map((p) => pregateste(p.t, p.lang, id, p.t, undefined, doarInregistrat)); // toate se descarcă deodată
    for (let i = 0; i < parti.length; i++) {
      if (id !== citire || nod?.classList.contains('raspuns-dat') || (nod && !nod.isConnected)) break;
      const p = parti[i];
      lumineaza(p.el, true);
      await spuneri[i]();
      lumineaza(p.el, false);
      if (p.el) await new Promise((ok) => setTimeout(ok, 120));
    }
    if (id === citire) parti.forEach((p) => lumineaza(p.el, false));
  },
};

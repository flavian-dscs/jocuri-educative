// Kooli, prietenul copilului în aplicația familiei. Pentru copiii care încă nu citesc, totul e spus cu voce:
// - la prima intrare: salut pe nume, prezentare, „Știi să citești?” (cu proba de citit), apoi turul ecranului;
// - în colțul ecranului: apeși pe Kooli și îți spune ce e de făcut aici;
// - o dată pe zi: „Bine ai revenit, Mara!”.
import { h } from './ui.js';
import { REPLICI, PROBA_CITIT } from './kooli-replici.mjs';

const POZA = '/img/mascote/kooli-512.webp';
const AUDIO = '/audio/kooli/';
let api = null; // api-ul aplicației familiei (setat de familie.js)
export const configureaza = (o) => (api = o.api);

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
.kooli-bula::after { content: ''; position: absolute; left: 28px; bottom: -10px; border: 10px solid transparent; border-top-color: #fff; border-bottom: 0; }
.kooli-bula .rand { display: flex; gap: 6px; flex-wrap: wrap; }
.kooli-bula button { border: 0; background: #eef4ff; color: #1f5fd1; font: inherit; font-weight: 800; font-size: .92rem; padding: 8px 12px; border-radius: 12px; cursor: pointer; }
.kooli-strat { position: fixed; inset: 0; z-index: 200; background: #0f172acc; display: grid; place-items: center; padding: 18px; }
.kooli-strat.transparent { background: #0f172a99; place-items: end center; pointer-events: none; }
.kooli-strat.transparent > * { pointer-events: auto; }
.kooli-panou { width: min(460px, 100%); background: #fff; border-radius: 26px; padding: 18px; display: grid; justify-items: center; gap: 12px; text-align: center; box-shadow: 0 12px 40px #0006; }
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
.kooli-sunet { border: 0; background: #1f5fd1; color: #fff; font: inherit; font-weight: 900; padding: 12px 18px; border-radius: 16px; cursor: pointer; }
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
const spune = (cheie) => reda(AUDIO + cheie + '.mp3', REPLICI[cheie]?.text);
/** Salutul pe nume (de pe server); dacă nu se poate, cel înregistrat „Bună, prietene/prietenă!”. */
async function spunePeNume(c, fel) {
  const ok = await reda(`/api/familie/copii/${c.id}/kooli/${fel}.mp3`, '');
  if (ok) return true;
  return spune(fel === 'revenit' ? 'revenit' : c.gender === 'F' ? 'salut-prietena' : 'salut-prietene');
}
const textSalut = (c, fel) => (fel === 'revenit' ? `Bine ai revenit, ${c.first_name}!` : `Bună, ${c.first_name}!`);

// ------------------------------------------------------------------ profilul copilului (citit)
const profil = (c) => (c.kooli ||= { intro: false, citeste: null, cuvinte_min: null });
async function salveaza(c, date) {
  try {
    const r = await api(`/copii/${c.id}/kooli`, date);
    c.kooli = r.kooli;
  } catch {
    Object.assign(profil(c), date.citeste != null ? { citeste: date.citeste, cuvinte_min: date.cuvinte_min ?? null } : {}, date.intro ? { intro: true } : {});
  }
}
/** Îi citim întrebările cu voce tare? Da, dacă nu citește, citește încet sau e mic și nu știm încă. */
export function citesteSingur(c) {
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
export function colt(c, ecran, { inBara = false } = {}) {
  stil();
  const img = h('img', { src: POZA, alt: 'Kooli' });
  const btn = h('button', { class: `kooli-colt ${inBara ? 'bara' : ''}`, title: 'Kooli te ajută', 'aria-label': 'Kooli te ajută' }, img);
  vorbitori.add(btn);
  let bula = null;
  const inchide = () => (bula?.remove(), (bula = null));
  btn.addEventListener('click', () => {
    if (bula) return inchide(), opreste();
    const cheie = AJUTOR[ecran] || 'ajutor-acasa';
    const extra = [];
    if (c) {
      const k = profil(c);
      if (k.citeste !== 1) extra.push(h('button', { onclick: () => (inchide(), stiuSaCitesc(c)) }, '📖 Știu să citesc'));
      else extra.push(h('button', { onclick: async () => (inchide(), await salveaza(c, { citeste: 0 }), spune('nu-mai-citesc')) }, '🙈 Citește-mi tu'));
    }
    bula = h('div', { class: `kooli-bula ${inBara ? 'sus' : ''}` }, REPLICI[cheie].text, h('div', { class: 'rand' }, h('button', { onclick: () => spune(cheie) }, '🔁 Încă o dată'), ...extra));
    document.body.append(bula);
    // bula pleacă odată cu ecranul
    const paza = setInterval(() => !btn.isConnected && (clearInterval(paza), inchide(), opreste()), 500);
    spune(cheie);
  });
  return inBara ? btn : h('div', { class: 'kooli-loc' }, btn);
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
  const bula = h('div', { class: 'kooli-bula sus' }, h('div', { style: { display: 'flex', gap: '10px', alignItems: 'center' } }, h('img', { src: POZA, alt: '', style: { width: '54px', height: '54px', objectFit: 'contain', flex: 'none' } }), REPLICI[cheie].text));
  document.body.append(bula);
  const stinge = arata(tinta);
  const inchide = () => (bula.remove(), stinge(), document.removeEventListener('pointerdown', inchide, true));
  document.addEventListener('pointerdown', inchide, true);
  await spune(cheie);
  setTimeout(inchide, 1500);
}

// ------------------------------------------------------------------ ferestre mari (tur, întrebări)
function strat(...continut) {
  stil();
  const mare = h('div', { class: 'kooli-mare' }, h('img', { src: POZA, alt: 'Kooli' }));
  vorbitori.add(mare);
  const spuneEl = h('div', { class: 'spune' });
  const jos = h('div', { class: 'jos' });
  const panou = h('div', { class: 'kooli-panou' }, mare, spuneEl, ...continut, jos);
  const s = h('div', { class: 'kooli-strat', role: 'dialog', 'aria-modal': 'true' }, panou);
  document.body.append(s);
  // dacă browserul cere o atingere înainte de sunet
  laBlocare = (porneste) => jos.replaceChildren(h('button', { class: 'kooli-sunet', onclick: () => (jos.replaceChildren(), porneste()) }, '🔊 Apasă ca să-l auzi pe Kooli'));
  return {
    s, panou, jos,
    text: (t) => spuneEl.replaceChildren(t),
    gata: () => (s.remove(), vorbitori.delete(mare), (laBlocare = null)),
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
  S.text(REPLICI.citesti.text);
  const alegeri = h('div', { class: 'alegeri' }, da, nu);
  S.jos.before(alegeri);
  const vorbire = spune('citesti');
  const raspuns = await Promise.race([asteaptaApasare(da).then(() => 1), asteaptaApasare(nu).then(() => 0)]);
  alegeri.remove();
  opreste();
  await vorbire;
  if (raspuns) return probaCitit(c, S);
  await salveaza(c, { citeste: 0 });
  S.text(REPLICI['nu-citeste'].text);
  await spune('nu-citeste');
}

async function probaCitit(c, S) {
  const fraza = PROBA_CITIT[Math.max(0, Math.min(4, c.grade))] || PROBA_CITIT[1];
  const cuvinte = fraza.split(/\s+/).filter(Boolean).length;
  S.text(REPLICI['test-citire'].text);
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
    S.text(REPLICI['nu-citeste'].text);
    return spune('nu-citeste');
  }
  const pemin = Math.round((cuvinte / sec) * 60);
  await salveaza(c, { citeste: 1, cuvinte_min: pemin });
  const cheie = citesteSingur(c) ? 'citire-bravo' : 'citire-ajut';
  S.text(REPLICI[cheie].text);
  await spune(cheie);
}

/** Din colț: „📖 Știu să citesc” → proba de citit, cu Kooli mare. */
async function stiuSaCitesc(c) {
  const S = strat();
  S.text(REPLICI['stiu-citi'].text);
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
  const k = profil(c);
  if (!k.intro) return tur(c, repere);
  const cheie = `kooli:revenit:${c.id}`;
  if (localStorage.getItem(cheie) === azi()) return;
  localStorage.setItem(cheie, azi());
  const bula = h('div', { class: 'kooli-bula' }, textSalut(c, 'revenit'));
  document.body.append(bula);
  await spunePeNume(c, 'revenit');
  setTimeout(() => bula.remove(), 2500);
}

async function tur(c, repere) {
  localStorage.setItem(`kooli:revenit:${c.id}`, azi());
  const S = strat();
  // 1. salutul pe nume și prezentarea
  S.text(textSalut(c, 'salut'));
  await spunePeNume(c, 'salut');
  S.text(REPLICI.prezentare.text);
  await spune('prezentare');
  // 2. știi să citești?
  await intrebaCitit(c, S);
  await salveaza(c, { intro: true });
  // 3. jocurile, apoi steluța: fereastra coboară jos, ca să se vadă ecranul
  S.s.classList.add('transparent');
  if (repere?.jocuri) {
    S.s.style.pointerEvents = 'auto'; // la jocuri doar arătăm: nu intră încă în ele
    const stinge = arata(repere.jocuri);
    S.text(REPLICI['tur-jocuri'].text);
    const mai = h('button', { class: 'kooli-btn alb' }, '👍 Am înțeles');
    S.jos.replaceChildren(mai);
    repere.jocuri.style.pointerEvents = 'none';
    spune('tur-jocuri');
    await asteaptaApasare(mai);
    repere.jocuri.style.pointerEvents = '';
    opreste();
    stinge();
  }
  // steluța: copilul apasă pe ea și începe lecția (sau închide cu „Mai târziu”)
  S.s.style.pointerEvents = 'none';
  const stinge = arata(repere?.steluta);
  S.text(REPLICI['tur-steluta'].text);
  const tarziu = h('button', { class: 'kooli-btn alb' }, 'Mai târziu');
  S.jos.replaceChildren(tarziu);
  spune('tur-steluta');
  await Promise.race([asteaptaApasare(tarziu), repere?.steluta ? asteaptaApasare(repere.steluta) : new Promise(() => {})]);
  opreste();
  stinge();
  S.gata();
}

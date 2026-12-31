// 🏛️ „Muzeul meu”: holul cu sălile (ca la muzeele adevărate), sala dinozaurilor cu fișele speciilor (date reale),
// povestea fiecărui exponat (citită cu voce), întrebări cu un dinozaur care se bucură la fiecare răspuns bun,
// „Cine e mai mare?” (la scară, lângă un copil) și „Cine ar avea avantajul?” (verdict explicat cu date reale, fără violență).
import { h } from './ui.js';
import { anunta } from './dialog-familie.js';
import * as Kooli from './kooli.js';
import { imgMascota, NUME_MASCOTA } from './mascote.js';
import { imgEmotie } from './emotii.js';

// ghidul salută o dată (animat, unde avem desenul), apoi rămâne liniștit
const imgSalut = (nume) => imgEmotie(nume, 'salut', 76, { apoi: 4500 });

// Ghizii muzeului: Kooli te primește la intrare; fiecare sală are personajul ei (cel al materiei apropiate).
const GHID_SALA = { dinozauri: 'labo' };
// sălile care încă nu au conținut (apar „în curând”, până se deschid)
const SALI_VIITOARE = [
  ['🐾', 'Animalele', 'Cum arată, cum se aud, ce mănâncă', 'frunzi', 'Pregătesc sala Animalelor: vei auzi cum face fiecare animal, vei afla ce mănâncă, cât trăiește și cum e blana sau pielea lui.'],
  ['🌻', 'Plantele', 'Flori, copaci, fructe și semințe', 'frunzi', 'În sala Plantelor vom vedea cum crește o sămânță și care sunt cei mai mari copaci din lume.'],
  ['⛏️', 'Arheologia', 'Săpăm și găsim comori vechi', 'clepsi', 'La Arheologie vom săpa împreună și vom găsi oale, monede și unelte vechi. Fiecare are povestea lui!'],
  ['🪐', 'Spațiul', 'Planete, stele și astronauți', 'globi', 'În sala Spațiului zburăm printre planete și aflăm cum trăiesc astronauții.'],
  ['💎', 'Roci și cristale', 'Pietre, cristale și vulcani', 'globi', 'La Roci și cristale vei vedea pietre care strălucesc și vei afla cum se nasc în adâncul Pământului.'],
  ['🏡', 'Satul de demult', 'Case, unelte și obiceiuri', 'ursi', 'În Satul de demult îți arăt cum trăiau bunicii bunicilor noștri: casa, uneltele și obiceiurile lor.'],
  ['⚙️', 'Invențiile', 'De la roată la avion', 'sclipi', 'În sala Invențiilor aflăm cine a inventat roata, becul și avionul. Și câți inventatori români au fost!'],
];
const ID_VIITOARE = ['animale', 'plante', 'arheologie', 'spatiu', 'roci', 'satul', 'inventii'];
const SALUT_KOOLI = 'Bine ai venit în muzeul tău! Fiecare sală are un ghid care îți arată exponatele. Alege o sală, află lucruri adevărate și umple-ți vitrina!';
const SALUT_LABO = 'Eu sunt Labo și îți arăt lumea dinozaurilor! Atinge un dinozaur ca să-l cunoști, apoi răspunde la întrebări ca să-l pui în vitrina ta. Te aștept și la jocuri!';

/** Ghidul care vorbește: mascota, bula cu text și butonul 🔊. `spune(text)` schimbă ce spune. */
function ghid(c, nume, text, { auto = '' } = {}) {
  const img = h('div', { class: 'mz-ghid-img' }, imgSalut(nume));
  const bula = h('div', { class: 'mz-ghid-bula' });
  let acum = text;
  const asculta = h('button', { class: 'mz-ghid-voce', 'aria-label': 'Ascultă', onclick: () => Kooli.spuneText(acum).catch?.(() => {}) }, '🔊');
  const el = h('div', { class: 'mz-ghid' }, img, h('div', { class: 'mz-ghid-text' }, h('b', {}, NUME_MASCOTA[nume] || ''), bula), asculta);
  el.spune = (t, numeNou) => {
    acum = t;
    bula.textContent = t;
    if (numeNou && numeNou !== nume) {
      nume = numeNou;
      img.replaceChildren(imgSalut(nume));
      el.querySelector('b').textContent = NUME_MASCOTA[nume] || '';
    }
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
  };
  bula.textContent = text;
  // pentru cei care nu citesc încă: o dată pe zi, ghidul vorbește singur
  const cheie = auto && `mz-ghid-${auto}-${c.id}-${new Date().toDateString()}`;
  if (cheie && !Kooli.citesteSingur(c) && !localStorage.getItem(cheie)) {
    localStorage.setItem(cheie, '1');
    Kooli.spuneText(text).catch?.(() => {});
  }
  return el;
}
const CSS = `
.mz { max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:14px; }
.mz-sus { display:flex; align-items:center; gap:10px; justify-content:space-between; }
.mz-sus h1 { margin:0; font-size:1.35rem; }
.mz-nav { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:-4px 0 12px; }
.mz-nav .f-btn { min-width:56px; font-size:1.2rem; }
.mz-nav .mz-urm { margin:0; padding:10px 18px; font-size:1.05rem; width:auto; }
.mz-nav button:disabled { opacity:.35; }
.mz-hol { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:12px; }
.mz-sala { border:0; border-radius:20px; padding:16px 12px; text-align:center; font:inherit; cursor:pointer; color:#fff; background:linear-gradient(160deg,#16a34a,#065f46); box-shadow:0 5px 0 rgba(0,0,0,.2); display:grid; gap:4px; }
.mz-sala .ic { font-size:2.6rem; }
.mz-sala b { font-size:1.1rem; } .mz-sala small { opacity:.9; }
.mz-sala.inchisa { background:linear-gradient(160deg,#94a3b8,#64748b); cursor:default; }
.mz-sala .bara { height:8px; background:rgba(255,255,255,.3); border-radius:6px; overflow:hidden; } .mz-sala .bara span { display:block; height:100%; background:#fde047; }
.mz-jocuri { display:flex; gap:8px; flex-wrap:wrap; }
.mz-jocuri button { border:0; border-radius:14px; padding:10px 14px; font:inherit; font-weight:800; cursor:pointer; background:#fff7ed; color:#9a3412; box-shadow:0 3px 0 #fdba74; }
.mz-filtre { display:flex; gap:6px; flex-wrap:wrap; }
.mz-filtre button { border:2px solid #d1d5db; background:#fff; border-radius:999px; padding:6px 12px; font:inherit; font-weight:700; cursor:pointer; }
.mz-filtre button.ales { border-color:#16a34a; background:#dcfce7; }
.mz-grila { display:grid; grid-template-columns:repeat(auto-fill,minmax(104px,1fr)); gap:10px; }
.mz-exp { border:3px solid #e5e7eb; border-radius:18px; background:#fff; padding:10px 6px 8px; font:inherit; cursor:pointer; display:grid; justify-items:center; gap:2px; position:relative; }
.mz-exp.vazut { border-color:#f5b301; background:linear-gradient(180deg,#fffbeb,#fff); }
.mz-exp small { font-weight:800; font-size:.82rem; line-height:1.15; overflow-wrap:anywhere; min-width:0; }
.mz-exp .st { font-size:.75rem; letter-spacing:1px; }
.mz-exp .ro { position:absolute; top:4px; left:6px; font-size:.85rem; }
.mz-poza { display:inline-grid; place-items:center; line-height:1; }
.mz-poza span { display:inline-block; }
.mz-poza.mare span { animation:mz-respira 3s ease-in-out infinite; }
@keyframes mz-respira { 0%,100% { transform:translateY(0) scale(1); } 50% { transform:translateY(-4px) scale(1.03); } }
.mz-fisa { display:grid; gap:12px; text-align:center; }
.mz-cu-sunet { cursor:pointer; } .mz-cu-sunet:active { transform:scale(.96); }
.mz-fisa h1 { margin:0; font-size:1.6rem; }
.mz-fisa .pron { color:#64748b; font-weight:700; }
.mz-fisa .inseamna { font-style:italic; color:#334155; }
.mz-nu-dino { background:#fef3c7; border:2px dashed #f59e0b; border-radius:14px; padding:8px; font-weight:800; color:#92400e; }
.mz-date { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:8px; text-align:left; }
.mz-date div { background:#f8fafc; border-radius:14px; padding:10px; border:2px solid #e2e8f0; }
.mz-date b { display:block; font-size:.8rem; color:#64748b; } .mz-date span { font-weight:800; }
.mz-scara { background:linear-gradient(180deg,#e0f2fe,#f0fdf4); border-radius:16px; padding:12px; display:grid; gap:8px; text-align:left; }
.mz-scara .rand { display:flex; align-items:center; gap:8px; }
.mz-scara .rand i { display:block; height:22px; border-radius:11px; background:var(--c,#16a34a); min-width:6px; transition:width .8s cubic-bezier(.3,1.3,.5,1); }
.mz-scara .rand em { font-style:normal; font-weight:800; font-size:.85rem; white-space:nowrap; }
.mz-scara .nume { width:92px; font-weight:800; font-size:.85rem; flex:none; }
.mz-q { display:grid; gap:12px; text-align:center; }
.mz-q .enunt { font-size:1.3rem; font-weight:800; }
.mz-var { display:grid; gap:10px; }
.mz-var button { border:0; border-radius:16px; padding:14px; font:inherit; font-size:1.15rem; font-weight:800; cursor:pointer; background:#eff6ff; color:#1e3a8a; box-shadow:0 4px 0 #bfdbfe; }
.mz-var button.bun { background:#dcfce7; color:#14532d; box-shadow:0 4px 0 #86efac; }
.mz-var button.rau { background:#fee2e2; color:#7f1d1d; box-shadow:0 4px 0 #fca5a5; animation:mz-scutura .4s; }
@keyframes mz-scutura { 25% { transform:translateX(-6px); } 75% { transform:translateX(6px); } }
.mz-bravo { position:fixed; left:0; right:0; bottom:18%; height:120px; pointer-events:none; z-index:60; overflow:hidden; }
.mz-bravo .dino { position:absolute; bottom:10px; font-size:78px; animation:mz-alearga 1.6s cubic-bezier(.4,.1,.6,.9) forwards; }
.mz-bravo .dino span { display:inline-block; animation:mz-topaie .25s ease-in-out infinite alternate; }
.mz-bravo .rag { position:absolute; bottom:86px; font-weight:900; font-size:1.4rem; color:#b45309; background:#fff; border-radius:14px; padding:2px 10px; box-shadow:0 3px 10px rgba(0,0,0,.15); animation:mz-alearga 1.6s cubic-bezier(.4,.1,.6,.9) forwards; }
.mz-bravo .urma { position:absolute; bottom:4px; font-size:20px; opacity:0; animation:mz-urma 1.6s forwards; }
@keyframes mz-alearga { from { left:-110px; } to { left:110%; } }
@keyframes mz-topaie { from { transform:translateY(0) rotate(-4deg); } to { transform:translateY(-12px) rotate(4deg); } }
@keyframes mz-urma { 0% { opacity:0; } 20% { opacity:.7; } 100% { opacity:0; } }
.mz-fata { display:grid; grid-template-columns:1fr auto 1fr; gap:8px; align-items:center; }
.mz-fata .vs { font-weight:900; font-size:1.4rem; color:#dc2626; }
.mz-carte { border:3px solid #e5e7eb; border-radius:18px; padding:10px; background:#fff; display:grid; justify-items:center; gap:4px; font:inherit; cursor:pointer; }
.mz-carte.ales { border-color:#16a34a; background:#f0fdf4; }
.mz-carte b { font-size:1rem; }
.mz-verdict { background:#f8fafc; border-radius:16px; padding:14px; text-align:left; display:grid; gap:6px; border:2px solid #e2e8f0; }
.mz-verdict h3 { margin:0; }
.mz-intalnire { border-radius:12px; padding:8px 10px; font-weight:700; }
.mz-intalnire.da { background:#dcfce7; } .mz-intalnire.nu { background:#e0e7ff; }
.mz-ghid { display:flex; align-items:center; gap:10px; background:#fff; border-radius:22px; padding:10px 12px; box-shadow:0 4px 14px rgba(0,0,0,.08); border:3px solid #bae6fd; }
.mz-ghid-img { flex:none; } .mz-ghid-img img { width:76px; height:76px; object-fit:contain; animation:mz-respira 3s ease-in-out infinite; }
.mz-ghid-text { flex:1; display:grid; gap:2px; } .mz-ghid-text b { color:#0369a1; font-size:.85rem; }
.mz-ghid-bula { font-weight:700; line-height:1.35; } .mz-ghid-bula.nou { animation:mz-pop .35s cubic-bezier(.3,1.5,.5,1); }
.mz-ghid-voce { flex:none; border:0; background:#e0f2fe; border-radius:50%; width:44px; height:44px; font-size:1.3rem; cursor:pointer; }
.mz-sala .mic-ghid { width:34px; height:34px; object-fit:contain; justify-self:center; }
.mz-duel-scor { display:flex; justify-content:space-between; align-items:center; font-weight:900; background:#f8fafc; border-radius:14px; padding:8px 12px; }
.mz-duel-k { display:inline-flex; align-items:center; justify-content:center; gap:6px; } .mz-kooli-mic { width:34px; height:34px; object-fit:contain; }
.mz-duel-masa { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.mz-cdu { border-radius:20px; padding:12px 10px; display:grid; justify-items:center; gap:6px; background:linear-gradient(180deg,#fefce8,#fff); border:4px solid #facc15; text-align:center; }
.mz-cdu.kooli { border-color:#7dd3fc; background:linear-gradient(180deg,#f0f9ff,#fff); }
.mz-cdu.spate { background:repeating-linear-gradient(45deg,#0ea5e9 0 12px,#38bdf8 12px 24px); border-color:#0369a1; color:#fff; min-height:220px; align-content:center; }
.mz-cdu.spate img { width:80px; height:80px; object-fit:contain; filter:drop-shadow(0 3px 4px rgba(0,0,0,.3)); }
.mz-cdu.intoarsa { animation:mz-intoarce .45s ease-out; }
@keyframes mz-intoarce { from { transform:rotateY(90deg); } to { transform:none; } }
.mz-cdu .cine { font-size:.8rem; font-weight:800; color:#64748b; } .mz-cdu.spate .cine { color:#fff; }
.mz-cdu b { font-size:1.05rem; }
.mz-prop { width:100%; border:0; border-radius:12px; padding:8px 6px; font:inherit; font-size:.9rem; font-weight:800; background:#fff; box-shadow:0 3px 0 #e5e7eb; display:grid; gap:1px; cursor:pointer; color:#1f2937; }
.mz-prop:disabled { cursor:default; }
.mz-prop small { font-weight:700; color:#475569; font-size:.78rem; }
.mz-prop.aleasa { background:#fde68a; box-shadow:0 3px 0 #f59e0b; }
.mz-prop.castiga { background:#bbf7d0; box-shadow:0 3px 0 #22c55e; }
.mz-duel-mesaj { background:#f0fdf4; border-radius:16px; padding:12px; font-weight:800; text-align:center; display:grid; gap:8px; border:2px solid #bbf7d0; }
.mz-duel-mesaj.kooli { background:#eff6ff; border-color:#bfdbfe; }
.mz-bula { background:#fff; border:4px solid #86efac; border-radius:24px; padding:16px; animation:mz-pop .4s cubic-bezier(.3,1.5,.5,1); font-size:1.25rem; font-weight:800; line-height:1.35; }
@keyframes mz-pop { from { transform:scale(.6); opacity:0; } to { transform:none; opacity:1; } }
.mz-ghici-grila { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin-top:12px; }
.mz-ghici { border:3px solid #e5e7eb; border-radius:18px; background:#fff; padding:10px 6px; font:inherit; font-weight:800; cursor:pointer; display:grid; justify-items:center; gap:4px; }
.mz-ghici.bun { border-color:#16a34a; background:#dcfce7; } .mz-ghici.rau { border-color:#dc2626; background:#fee2e2; }
/* încărcarea unei săli: ușa muzeului se deschide, ghidul așteaptă, exponatele plutesc */
.mz-inc { display:flex; flex-direction:column; align-items:center; gap:14px; padding:18px 10px 26px; text-align:center; }
.mz-inc .usa { position:relative; width:210px; height:230px; border-radius:105px 105px 14px 14px; overflow:hidden; background:radial-gradient(circle at 50% 40%,#fef9c3,#fde68a 45%,#f59e0b); box-shadow:0 0 0 10px #92400e, 0 0 0 16px #fbbf24, 0 14px 28px rgba(0,0,0,.25); }
.mz-inc .usa .ic { position:absolute; left:50%; top:46%; transform:translate(-50%,-50%); font-size:5.2rem; animation:mzIcon 1.8s ease-in-out infinite; }
.mz-inc .canat { position:absolute; top:0; bottom:0; width:50%; background:repeating-linear-gradient(90deg,#b45309 0 22px,#92400e 22px 26px); box-shadow:inset 0 0 0 4px rgba(0,0,0,.15); }
.mz-inc .canat.st { left:0; transform-origin:left center; animation:mzUsaSt 1.6s .25s ease-in-out forwards; }
.mz-inc .canat.dr { right:0; transform-origin:right center; animation:mzUsaDr 1.6s .25s ease-in-out forwards; }
.mz-inc .canat::after { content:''; position:absolute; top:52%; width:12px; height:12px; border-radius:50%; background:#fde047; }
.mz-inc .canat.st::after { right:10px; } .mz-inc .canat.dr::after { left:10px; }
.mz-inc .pluteste { position:absolute; bottom:-30px; font-size:1.7rem; opacity:0; animation:mzPlut 3.2s ease-in infinite; }
.mz-inc .ghid-inc { display:flex; align-items:center; gap:10px; background:#fff; border-radius:18px; padding:8px 14px 8px 8px; box-shadow:0 3px 10px rgba(0,0,0,.12); max-width:440px; }
.mz-inc .ghid-inc img { width:62px; height:62px; object-fit:contain; animation:mzSalt 1.4s ease-in-out infinite; }
.mz-inc .mesaj { font-weight:800; color:#065f46; min-height:2.6em; display:flex; align-items:center; text-align:left; transition:opacity .3s; }
.mz-inc .progres { width:min(420px,88vw); height:16px; border-radius:999px; background:#e5e7eb; overflow:hidden; box-shadow:inset 0 2px 3px rgba(0,0,0,.12); }
.mz-inc .progres span { display:block; height:100%; width:4%; border-radius:999px; transition:width .35s ease-out; background:linear-gradient(90deg,#22c55e,#facc15,#22c55e); background-size:200% 100%; animation:mzLuc 1.2s linear infinite; }
.mz-inc .titlu { margin:0; font-size:1.3rem; }
@keyframes mzUsaSt { to { transform:perspective(500px) rotateY(-80deg); } }
@keyframes mzUsaDr { to { transform:perspective(500px) rotateY(80deg); } }
@keyframes mzIcon { 0%,100% { transform:translate(-50%,-50%) scale(1); } 50% { transform:translate(-50%,-56%) scale(1.08); } }
@keyframes mzPlut { 0% { transform:translateY(0) rotate(-10deg); opacity:0; } 15% { opacity:1; } 85% { opacity:1; } 100% { transform:translateY(-250px) rotate(12deg); opacity:0; } }
@keyframes mzSalt { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }
@keyframes mzLuc { to { background-position:-200% 0; } }
.mz-mai { display:flex; justify-content:center; align-items:center; gap:8px; padding:16px 0 26px; font-weight:800; color:#065f46; min-height:24px; }
.mz-mai .rotita { width:22px; height:22px; border-radius:50%; border:4px solid #bbf7d0; border-top-color:#16a34a; animation:mzRot .8s linear infinite; }
@keyframes mzRot { to { transform:rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .mz *, .mz-bravo *, .mz-inc * { animation:none !important; } .mz-inc .canat { display:none; } }
`;
let stil = false;
const puneStil = () => stil || ((stil = true), document.head.append(Object.assign(document.createElement('style'), { textContent: CSS })));

// ------------------------------------------------------------ încărcarea unei săli (cu ecran animat)
// O sală se descarcă pe bucăți de câte 50 de exponate (scripts/muzeu-bucati.mjs): la deschidere cuprinsul și primele
// 50, apoi câte 50 când copilul derulează spre capătul listei. Nu toate sălile odată, nici o sală întreagă odată.
let laProgres = null; // (fracțiune 0..1) => void, pus de ecranul de încărcare
async function citesteJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('Sala nu s-a putut deschide. Verifică internetul și încearcă din nou.');
  if (!r.body?.getReader) return r.json();
  // fără compresie știm mărimea; cu compresie, bara urcă lin după octeții primiți
  const tot = r.headers.get('content-encoding') ? 0 : Number(r.headers.get('content-length')) || 0;
  const rd = r.body.getReader();
  const bucati = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    bucati.push(value);
    n += value.length;
    laProgres?.(tot ? n / tot : 1 - Math.exp(-n / 70_000));
  }
  const tot2 = new Uint8Array(n);
  let o = 0;
  for (const b of bucati) (tot2.set(b, o), (o += b.length));
  return JSON.parse(new TextDecoder().decode(tot2));
}

const SCENA_SALA = {
  dinozauri: ['🦕', '🦖', '🥚', '🦴', '🌋', '🪨'], animale: ['🦁', '🐘', '🦒', '🐬', '🦉', '🐞'], plante: ['🌳', '🌻', '🍄', '🌵', '🌿', '🍎'],
  arheologie: ['🏺', '🪙', '⛏️', '🗿', '📜', '🦴'], spatiu: ['🪐', '🌙', '☄️', '🚀', '⭐', '🛰️'], roci: ['💎', '🪨', '🌋', '⛰️', '✨', '🔮'],
  satul: ['🏡', '🧺', '🪕', '🐓', '🌾', '🫖'], inventii: ['💡', '⚙️', '🚂', '📞', '✈️', '🔭'],
};
const MESAJE_INCARCARE = ['Se deschid ușile sălii…', 'Se aprind luminile în vitrine…', '{ghid} așază exponatele la locul lor…', 'Se șterge praful de pe vitrine…', 'Se pun etichetele cu numele…', 'Încă puțin, aproape gata!'];

/**
 * Ecranul de încărcare al unei săli (s: { id, icon, nume, ghid }). Apare doar dacă încărcarea durează peste 0,2 s,
 * ca să nu clipească degeaba. Întoarce rezultatul promisiunii, sau null dacă copilul a apăsat „← Muzeul”.
 */
async function cuIncarcare(c, u, s, promisiune) {
  let anulat = false;
  let bara = null;
  let afisat = false;
  const timere = [];
  laProgres = (f) => { if (bara) bara.style.width = `${Math.max(4, Math.min(96, Math.round(f * 100)))}%`; };
  timere.push(setTimeout(() => {
    afisat = true;
    const ghid = s.ghid || GHID_SALA[s.id] || Kooli.personajKooli(c);
    const numeGhid = NUME_MASCOTA[ghid] || 'Kooli';
    const mesaje = MESAJE_INCARCARE.map((m) => m.replace('{ghid}', numeGhid));
    const mesaj = h('span', { class: 'mesaj' }, mesaje[0]);
    bara = h('span', {});
    const emo = SCENA_SALA[s.id] || ['🏛️', '✨', '🖼️', '🔍'];
    const usa = h('div', { class: 'usa' }, h('span', { class: 'ic' }, s.icon || '🏛️'),
      ...emo.map((e, i) => h('span', { class: 'pluteste', style: { left: `${8 + i * (84 / emo.length)}%`, animationDelay: `${0.9 + i * 0.5}s` } }, e)),
      h('span', { class: 'canat st' }), h('span', { class: 'canat dr' }));
    u.pagina(h('div', { class: 'mz' },
      h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => ((anulat = true), muzeuEcran(c, u)) }, '← Muzeul'), h('span', {}), h('span', {})),
      h('div', { class: 'mz-inc', role: 'status', 'aria-live': 'polite' },
        h('h2', { class: 'titlu' }, `${s.icon || '🏛️'} ${s.nume || 'Muzeul meu'}`), usa,
        h('div', { class: 'ghid-inc' }, imgMascota(ghid, 62), mesaj),
        h('div', { class: 'progres', 'aria-hidden': 'true' }, bara))));
    let k = 0;
    timere.push(setInterval(() => {
      k = Math.min(k + 1, mesaje.length - 1);
      mesaj.style.opacity = '0';
      timere.push(setTimeout(() => ((mesaj.textContent = mesaje[k]), (mesaj.style.opacity = '1')), 300));
    }, 1700));
  }, 200));
  try {
    const rez = await promisiune;
    if (afisat && bara && !anulat) {
      bara.style.width = '100%';
      await new Promise((r) => setTimeout(r, 250)); // bara ajunge la capăt înainte să intre în sală
    }
    return anulat ? null : rez;
  } finally {
    laProgres = null;
    for (const t of timere) (clearTimeout(t), clearInterval(t));
  }
}

// ilustrațiile care există (scripts/muzeu-imagini.mjs): exponatele fără ilustrație apar cu emoji-ul lor
let IMAGINI = null;
const imagini = () => (IMAGINI ??= fetch('/img/muzeu/imagini.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
  .then((d) => Object.fromEntries(Object.entries(d).map(([sala, l]) => [sala, new Set(l)]))));
const areImagine = (im, sala, id) => im[sala]?.has(id);

// fiecare exponat are ilustrația lui (640×640, webp), în public/img/muzeu/<sala>/<exponat>.webp; altfel emoji-ul
const cuPoza = (id, im) => (id === 'dinozauri'
  ? (sp) => ({ img: areImagine(im, 'dinozauri', sp.id) ? `/img/muzeu/dinozauri/${sp.id}.webp` : null, mic: areImagine(im, 'dinozauri', sp.id) ? `/img/muzeu/dinozauri/mic/${sp.id}.webp` : null, ...sp })
  : (x) => ({ img: areImagine(im, id, x.id) ? `/img/muzeu/${id}/${x.id}.webp` : null, mic: areImagine(im, id, x.id) ? `/img/muzeu/${id}/mic/${x.id}.webp` : null, ...x }));

/**
 * Sala, încărcată pe bucăți: { id, info (nume, categorii, total, bucati…), exponate (cele venite până acum, aceeași listă
 * care crește), incarcate, maiSunt() }. `deschide(S)` aduce cuprinsul și prima bucată, `maiMulte(S)` următoarea,
 * `toateExponatele(S)` restul (pentru jocurile care au nevoie de tot pachetul).
 */
const SALI_DATE = new Map();
function salaDate(id) {
  if (!SALI_DATE.has(id)) SALI_DATE.set(id, { id, info: null, exponate: [], incarcate: 0, inCurs: null, maiSunt() { return !this.info || this.incarcate < this.info.bucati; } });
  return SALI_DATE.get(id);
}
async function deschide(S) {
  S.info ??= await citesteJson(`/js/muzeu/bucati/${S.id}-index.json`);
  if (!S.incarcate) await maiMulte(S);
  return S;
}
async function maiMulte(S) {
  if (!S.info) await deschide(S);
  if (!S.maiSunt()) return false;
  // o singură cerere odată; dacă pică (fără internet), se poate încerca din nou
  S.inCurs ??= Promise.all([citesteJson(`/js/muzeu/bucati/${S.id}-${S.incarcate + 1}.json`), imagini()])
    .then(([b, im]) => { S.exponate.push(...b.exponate.map(cuPoza(S.id, im))); S.incarcate++; })
    .finally(() => { S.inCurs = null; });
  await S.inCurs;
  return true;
}
/** Filtrul ales în fiecare sală (de grila ei), ca butoanele ◀ ▶ de pe fișă să meargă prin aceleași exponate. */
const FILTRU_NAV = {};
/** Exponatul de dinainte (pas -1) sau de după (pas 1) x, în ordinea sălii și cu filtrul ales; aduce bucăți dacă e nevoie. */
async function vecin(S, x, pas) {
  const ok = FILTRU_NAV[S.id]?.() || (() => true);
  for (;;) {
    const lista = S.exponate.filter(ok);
    const i = lista.findIndex((e) => e.id === x.id);
    const j = i + pas;
    if (i >= 0 && j >= 0 && j < lista.length) return lista[j];
    if (i < 0 || pas < 0 || !S.maiSunt()) return null;
    await maiMulte(S);
  }
}
/** Rândul ◀ Înapoi · „3 din 204” · Următorul ▶ de pe fișă; se poate și glisa pe fișă, stânga/dreapta. */
function navFisa(S, x, deschideFisa, inainte = () => {}) {
  const ok = FILTRU_NAV[S.id]?.() || (() => true);
  const lista = S.exponate.filter(ok);
  const i = lista.findIndex((e) => e.id === x.id);
  const toti = lista.length === S.exponate.length && S.info?.total;
  const ultim = i < 0 || (i === lista.length - 1 && !S.maiSunt());
  const mergi = async (pas, btn) => {
    if (btn) btn.disabled = true;
    try {
      const y = await vecin(S, x, pas);
      if (y) (inainte(), deschideFisa(y));
      else if (btn) btn.disabled = pas < 0 || !S.maiSunt();
    } catch {
      if (btn) btn.disabled = false;
    }
  };
  const inapoi = h('button', { class: 'f-btn alb', disabled: i <= 0 ? '' : null, 'aria-label': 'Exponatul de dinainte', onclick: (e) => mergi(-1, e.currentTarget) }, '◀');
  const urm = h('button', { class: 'btn-mare mz-urm', disabled: ultim ? '' : null, onclick: (e) => mergi(1, e.currentTarget) }, 'Următorul ▶');
  const rand = h('div', { class: 'mz-nav' }, inapoi, h('span', { class: 'f-mic' }, i >= 0 ? (toti ? `${i + 1} din ${S.info.total}` : `${i + 1} din ${lista.length}${S.maiSunt() ? '+' : ''}`) : ''), urm);
  // glisatul pe fișă: cel puțin 60 px pe orizontală, mai mult decât pe verticală
  let x0 = null;
  let y0 = 0;
  const glisa = (card) => {
    card.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    card.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0 && !urm.disabled) mergi(1, urm);
        else if (dx > 0 && !inapoi.disabled) mergi(-1, inapoi);
      }
    }, { passive: true });
    return card;
  };
  return { rand, glisa };
}
async function toateExponatele(S) {
  while (await maiMulte(S));
  return S.exponate;
}

/**
 * Grila sălii: arată exponatele venite și, la capăt, „Se aduc alte exponate…”. Când copilul ajunge aproape de capăt
 * (sau un filtru lasă puține pe ecran), aduce următoarea bucată și redesenează.
 */
function grilaPeBucati(S, potrivit, card) {
  const grila = h('div', { class: 'mz-grila' });
  const capat = h('div', { class: 'mz-mai', role: 'status' });
  const cutie = h('div', {}, grila, capat);
  let ocupat = false;
  let obs = null;
  const aproape = () => capat.isConnected && capat.getBoundingClientRect().top < innerHeight + 900;
  async function urmatoarea() {
    if (ocupat || !S.maiSunt()) return;
    ocupat = true;
    capat.replaceChildren(h('span', { class: 'rotita' }), ' Se aduc alte exponate…');
    try {
      await maiMulte(S);
      deseneaza();
    } catch {
      capat.replaceChildren(h('button', { class: 'f-btn alb', onclick: () => urmatoarea() }, '🔄 Nu s-au putut aduce. Încearcă din nou'));
      ocupat = false;
      return;
    }
    ocupat = false;
    if (aproape()) urmatoarea(); // încă e loc pe ecran (sau filtrul a lăsat puține): mai aducem
  }
  function deseneaza() {
    grila.replaceChildren(...S.exponate.filter(potrivit()).map(card));
    if (S.maiSunt()) capat.replaceChildren(h('span', { class: 'rotita' }), ' Se aduc alte exponate…');
    else capat.replaceChildren(grila.children.length ? '' : 'Niciun exponat aici.');
    if (!obs && 'IntersectionObserver' in window) {
      obs = new IntersectionObserver((e) => {
        if (!capat.isConnected) return obs.disconnect(); // copilul a plecat din sală
        if (e.some((x) => x.isIntersecting)) urmatoarea();
      }, { rootMargin: '0px 0px 900px 0px' });
      obs.observe(capat);
    }
    requestAnimationFrame(() => aproape() && urmatoarea());
  }
  return { el: cutie, deseneaza };
}

// ------------------------------------------------------------ ajutoare: imagine, mărimi, texte
const hash = (t) => [...String(t)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 7);
const EMOJI = { teropod: '🦖', 'reptilă marină': '🦎', pterozaur: '🪽' };
/** Imaginea speciei sau a exponatului: ilustrația (toate sălile o au), altfel emoji-ul. */
export function poza(sp, px = 64, mare = false) {
  const lat = sp.img && mare ? px * 1.7 : px * 1.15; // ilustrația, pe fișă, mai mare decât emoji-ul
  const el = h('span', { class: `mz-poza ${mare ? 'mare' : ''}`, style: { fontSize: `${px}px`, width: `${sp.img ? lat : px * 1.2}px`, height: `${sp.img ? lat : px * 1.15}px` } });
  // în grilă (poza mică) e destulă miniatura de 160 px; pe fișă, desenul întreg
  if (sp.img) el.append(h('img', { src: (!mare && lat <= 110 && sp.mic) || sp.img, alt: sp.nume_scurt || sp.nume, loading: 'lazy', decoding: 'async', style: { width: `${lat}px`, height: `${lat}px`, objectFit: 'cover', borderRadius: `${Math.max(6, Math.round(lat * 0.1))}px`, boxShadow: mare ? '0 4px 14px rgba(0,0,0,.18)' : '' } }));
  else if (sp.emoji) el.append(h('span', {}, sp.emoji)); // exponatele celorlalte săli
  else el.append(h('span', { style: { filter: `hue-rotate(${hash(sp.id) % 360}deg) saturate(1.2)`, transform: sp.grup === 'teropod' || hash(sp.id) % 2 ? 'scaleX(-1)' : '' } }, EMOJI[sp.grup] || '🦕'));
  return el;
}
let sunetSpecie = null;
/** Sunetul speciei: închipuit după rudele lor de azi (păsări, crocodili), fără răgete de film. */
export function cantaSpecia(sp) {
  try { sunetSpecie?.pause(); } catch { /* nimic */ }
  Kooli.cititor?.opreste?.();
  const a = new Audio(`/audio/sunete/dinozauri/${sp.id}.mp3`);
  a.volume = 0.5;
  sunetSpecie = a;
  a.play().catch(() => {});
}
const opresteSunetSpecie = () => { try { sunetSpecie?.pause(); } catch { /* nimic */ } sunetSpecie = null; };
/** Exponatele din celelalte săli care chiar scot un sunet (fișierele: /audio/sunete/muzeu/<sala>/<id>.mp3). */
const CU_SUNET = {
  animale: ['zimbrul', 'ursul-brun', 'lupul', 'elefantul-african', 'pelicanul-comun', 'barza-alba', 'pinguinul-imperial', 'balena-albastra', 'cameleonul', 'albina-melifera'],
  satul: ['casa-taraneasca', 'fantana-cu-cumpana', 'poarta-maramureseana', 'razboiul-de-tesut', 'furca-si-fusul', 'moara-de-apa', 'plugul-tras-de-boi', 'colindul-si-plugusorul'],
  inventii: ['roata', 'hartia', 'tiparul-lui-gutenberg', 'becul-electric', 'telefonul', 'bicicleta', 'avionul', 'internetul'],
  arheologie: ['toporul-de-piatra', 'uneltele-arheologului'],
  roci: ['stalactitele-si-stalagmitele', 'vulcanii-noroiosi', 'cuartul-si-ametistul'],
  plante: ['graul', 'bambusul', 'bradul', 'capcana-lui-venus'],
  spatiu: ['apollo-11', 'statia-spatiala-internationala'],
};
export const areSunetMuzeu = (sala, id) => !!CU_SUNET[sala]?.includes(id);
function cantaExponat(sala, x) {
  if (!areSunetMuzeu(sala, x.id)) return;
  try { sunetSpecie?.pause(); } catch { /* nimic */ }
  Kooli.cititor?.opreste?.();
  const a = new Audio(`/audio/sunete/muzeu/${sala}/${x.id}.mp3`);
  a.volume = 0.5;
  sunetSpecie = a;
  a.play().catch(() => {});
}
const nr = (x) => String(x).replace('.', ',');
/** „5 metri”, „20 de metri”, „113 milioane” (în română, „de” după numerele care se termină în 20–99 sau 00). */
const cu = (n, cuv) => { const k = Math.round(Math.abs(n)) % 100; return Number.isInteger(n) && n >= 20 && (k === 0 || k >= 20) ? `${nr(n)} de ${cuv}` : `${nr(n)} ${cuv}`; };
const LUNGIMI = [[0.6, 'cât o pisică'], [1.3, 'cât un câine mare'], [2.5, 'cât un pat'], [5, 'cât o mașină'], [9, 'cât un camion'], [15, 'cât un autobuz'], [25, 'cât două autobuze'], [Infinity, 'cât trei autobuze']];
const catLungime = (m) => LUNGIMI.find(([max]) => m <= max)[1];
function catGreutate(kg) {
  if (kg <= 5) return 'cât o pisică';
  if (kg <= 40) return 'cât un copil';
  if (kg <= 120) return 'cât un om mare';
  if (kg <= 900) return 'cât un cal';
  if (kg <= 2500) return 'cât o mașină';
  if (kg <= 9000) return 'cât un elefant';
  return `cât ${Math.round(kg / 6000)} elefanți`;
}
const textGreutate = (kg) => (kg >= 1000 ? (kg === 1000 ? 'o tonă' : cu(Math.round(kg / 100) / 10, 'tone')) : kg === 1 ? 'un kilogram' : cu(kg, 'kilograme'));
const HRANA = { carnivor: 'carne', ierbivor: 'plante', piscivor: 'pești', omnivor: 'și plante, și carne' };
const HRANA_EM = { carnivor: '🍖', ierbivor: '🌿', piscivor: '🐟', omnivor: '🍖🌿' };
const vechime = (sp) => `acum ${sp.mil_ani[0] === sp.mil_ani[1] ? cu(sp.mil_ani[0], 'milioane') : `${sp.mil_ani[0]}–${cu(sp.mil_ani[1], 'milioane')}`} de ani`;
const lungimeText = (sp) => `${sp.lungime_m === 1 ? 'un metru' : cu(sp.lungime_m, 'metri')}${sp.lungime_tip === 'anvergura' ? ' cu aripile deschise' : ''}`;
const amesteca = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const alege = (a) => a[Math.floor(Math.random() * a.length)];

/** Un dinozaur alergă peste ecran, cu urme și un „RAAAR!” — la fiecare răspuns bun. */
function bucurie(sp) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const strat = h('div', { class: 'mz-bravo' },
    ...[0, 1, 2, 3, 4, 5].map((i) => h('span', { class: 'urma', style: { left: `${10 + i * 15}%`, animationDelay: `${0.15 + i * 0.2}s` } }, sp?.emoji ? '✨' : '🐾')),
    h('div', { class: 'dino' }, sp ? poza(sp, 70) : h('span', {}, '🦖')),
    h('div', { class: 'rag' }, alege(sp && !sp.emoji ? ['RAAAR!', 'Bravo!', 'Super!', 'Corect!'] : ['Bravo!', 'Super!', 'Corect!', 'Ura!'])));
  document.body.append(strat);
  setTimeout(() => strat.remove(), 1800);
}

// ------------------------------------------------------------ întrebările unui exponat (din datele reale)
const CONTINENTE = ['America de Nord', 'America de Sud', 'Europa', 'Asia', 'Africa', 'Australia'];
function intrebariExponat(sp, toate, grade) {
  const n = sp.nume_scurt;
  const alte = toate.filter((x) => x.id !== sp.id);
  const q = [];
  const pune = (enunt, corect, gresite, explicatie) => {
    const g = amesteca([...new Set(gresite.filter((x) => x && x !== corect))]).slice(0, grade < 2 ? 2 : 3);
    if (g.length) q.push({ enunt, corect, variante: amesteca([corect, ...g]), explicatie });
  };
  pune(`Ce mânca ${n}?`, HRANA[sp.hrana], Object.values(HRANA), `${n} mânca ${HRANA[sp.hrana]}.`);
  if (sp.lungime_tip === 'corp') pune(`Cât de lung era ${n}?`, catLungime(sp.lungime_m), LUNGIMI.map((x) => x[1]).filter((x) => x !== catLungime(sp.lungime_m)), `${n} era lung de ${lungimeText(sp)}: ${catLungime(sp.lungime_m)}.`);
  pune(sp.dinozaur ? `Cu ce se apăra sau vâna ${n}?` : `Ce avea special ${n}?`, sp.arma, alte.map((x) => x.arma), `${n}: ${sp.arma}.`);
  pune(`Era ${n} un dinozaur?`, sp.dinozaur ? 'Da' : 'Nu', [sp.dinozaur ? 'Nu' : 'Da'], sp.dinozaur ? `Da, ${n} era un dinozaur.` : `Nu! ${n} a trăit în vremea dinozaurilor, dar nu era dinozaur.`);
  pune(`A trăit ${n} în același timp cu oamenii?`, 'Nu, cu mult înainte', ['Da, acum 100 de ani', 'Da, trăiește și azi'], `${n} a trăit ${vechime(sp)}. Oamenii au apărut mult mai târziu.`);
  if (sp.din_romania) pune(`Unde au fost găsite fosilele lui ${n}?`, 'în România', ['pe Lună', 'în Australia', 'în America de Sud'], `Fosilele lui ${n} au fost găsite în Transilvania, în România de azi.`);
  if (grade >= 2) {
    pune(`În ce perioadă a trăit ${n}?`, sp.perioada, ['Triasic', 'Jurasic', 'Cretacic'], `${n} a trăit în ${sp.perioada}, ${vechime(sp)}.`);
    if (!sp.din_romania) pune(`Pe ce continent au fost găsite fosilele lui ${n}?`, sp.continent[0], CONTINENTE.filter((x) => !sp.continent.includes(x)), `Fosilele lui ${n} au fost găsite în ${sp.continent.join(', ')}.`);
    pune(`Ce înseamnă numele „${sp.nume}”?`, sp.inseamna, alte.map((x) => x.inseamna), `„${sp.nume}” înseamnă „${sp.inseamna}”.`);
    if (sp.greutate_kg) pune(`Cât de greu era ${n}?`, catGreutate(sp.greutate_kg), ['cât o pisică', 'cât un copil', 'cât un cal', 'cât o mașină', 'cât un elefant', 'cât 10 elefanți'].filter((x) => x !== catGreutate(sp.greutate_kg)), `${n} cântărea cam ${textGreutate(sp.greutate_kg)}: ${catGreutate(sp.greutate_kg)}.`);
  }
  return amesteca(q).slice(0, grade < 2 ? 5 : 7);
}

/** Întrebări pe rând (variante mari, citite cu voce copiilor care nu citesc), cu bucurie la răspunsul bun. */
function intrebari(c, u, titlu, lista, sp, gata) {
  let i = 0;
  let bune = 0;
  const t0 = Date.now();
  const citeste = !Kooli.citesteSingur(c);
  function arata() {
    const q = lista[i];
    const var_ = h('div', { class: 'mz-var' });
    const nota = h('div', {});
    let raspuns = false;
    q.variante.forEach((v) => var_.append(h('button', { onclick: (e) => {
      if (raspuns) return;
      raspuns = true;
      Kooli.cititor.opreste();
      const ok = v === q.corect;
      e.currentTarget.classList.add(ok ? 'bun' : 'rau');
      if (ok) (bune++, bucurie(sp), window.Joc?.sunet?.ok?.());
      else {
        window.Joc?.sunet?.gresit?.();
        [...var_.children].find((b) => b.textContent === q.corect)?.classList.add('bun');
      }
      nota.replaceChildren(h('p', { class: 'f-sub' }, `💡 ${q.explicatie}`), h('button', { class: 'btn-mare', onclick: () => (Kooli.cititor.opreste(), ++i < lista.length ? arata() : gata(bune, lista.length, Math.round((Date.now() - t0) / 1000))) }, i < lista.length - 1 ? 'Mai departe ▶' : 'Gata!'));
      if (citeste) Kooli.spuneText(ok ? 'Corect!' : `Răspunsul bun: ${q.corect}.`).catch?.(() => {});
    } }, v)));
    u.pagina(h('div', { class: 'mz' },
      h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), u.inapoi()) }, '✖'), h('b', {}, titlu), h('span', {}, `${i + 1} / ${lista.length}`)),
      h('section', { class: 'f-card mz-q' }, sp ? h('div', {}, poza(sp, 72, true)) : null,
        h('div', { class: 'enunt' }, q.enunt, ' ', h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: () => Kooli.spuneText(`${q.enunt} ${q.variante.join('? ')}?`).catch?.(() => {}) }, '🔊')),
        var_, nota)));
    if (citeste) Kooli.spuneText(`${q.enunt} ${q.variante.join('? ')}?`).catch?.(() => {});
  }
  arata();
}

// ------------------------------------------------------------ ecranele
/** u: { pagina, api, acasa, confetti } */
export async function muzeuEcran(c, u) {
  puneStil();
  u.pagina(h('p', { class: 'f-centru' }, 'Se deschide muzeul…'));
  let st;
  try {
    st = await u.api(`/copii/${c.id}/muzeu`);
  } catch (e) {
    return u.pagina(h('div', { class: 'mz' }, h('p', {}, e.message), h('button', { class: 'f-btn', onclick: () => u.acasa(c) }, '← Acasă')));
  }
  const g = ghid(c, Kooli.personajKooli(c), SALUT_KOOLI, { auto: 'hol' });
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => u.acasa(c) }, '← Acasă'), h('h1', {}, '🏛️ Muzeul meu'), h('span', {})),
    g,
    h('div', { class: 'mz-hol' },
      ...st.sali.map((s) => h('button', { class: 'mz-sala', onclick: () => (s.id === 'dinozauri' ? salaDinozauri(c, u, s) : salaMuzeu(c, u, s.id, s)) },
        h('span', { class: 'ic' }, s.icon), h('b', {}, s.nume), h('small', {}, `${s.vazute} din ${s.total} în vitrina ta`),
        h('div', { class: 'bara' }, h('span', { style: { width: `${(100 * s.vazute) / s.total}%` } })),
        (s.ghid || GHID_SALA[s.id]) ? h('small', {}, imgMascota(s.ghid || GHID_SALA[s.id], 34, 'mic-ghid'), ` Ghid: ${NUME_MASCOTA[s.ghid || GHID_SALA[s.id]]}`) : null)),
      ...SALI_VIITOARE.filter((_, k) => !st.sali.some((s) => s.id === ID_VIITOARE[k])).map(([ic, nume, sub, cine, spune]) => h('button', { class: 'mz-sala inchisa', onclick: () => {
        g.spune(spune, cine);
        g.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (!Kooli.citesteSingur(c)) Kooli.spuneText(spune).catch?.(() => {});
      } }, h('span', { class: 'ic' }, ic), h('b', {}, nume), h('small', {}, sub), imgMascota(cine, 34, 'mic-ghid'), h('small', {}, `🔒 În curând, cu ${NUME_MASCOTA[cine]}`))))));
}

const FILTRE = [['toti', 'Toți'], ['romania', '🇷🇴 Din România'], ['carnivor', '🍖 Carnivori'], ['ierbivor', '🌿 Ierbivori'], ['nu', '❓ Nu erau dinozauri']];
let filtru = 'toti';
async function salaDinozauri(c, u, s = { id: 'dinozauri', icon: '🦖', nume: 'Dinozaurii' }) {
  puneStil();
  const S = salaDate('dinozauri');
  let st;
  try {
    const rez = await cuIncarcare(c, u, s, Promise.all([deschide(S), u.api(`/copii/${c.id}/muzeu`)]));
    if (!rez) return; // copilul s-a întors în hol
    st = rez[1];
  } catch (e) {
    return u.pagina(h('div', { class: 'mz' }, h('p', {}, e.message), h('button', { class: 'f-btn', onclick: () => muzeuEcran(c, u) }, '← Muzeul')));
  }
  const toate = S.exponate; // crește pe măsură ce vin bucățile
  const vitrina = st.sali.find((s) => s.id === 'dinozauri').vitrina;
  const filtre = h('div', { class: 'mz-filtre' });
  const potrivit = () => (sp) => ({ toti: true, romania: sp.din_romania, carnivor: sp.dinozaur && sp.hrana === 'carnivor', ierbivor: sp.dinozaur && sp.hrana === 'ierbivor', nu: !sp.dinozaur }[filtru]);
  FILTRU_NAV.dinozauri = potrivit;
  const G = grilaPeBucati(S, potrivit, (sp) => h('button', { class: `mz-exp ${vitrina[sp.id] ? 'vazut' : ''}`, onclick: () => fisa(c, u, sp, toate) },
    sp.din_romania ? h('span', { class: 'ro' }, '🇷🇴') : null, poza(sp, 46), h('small', {}, sp.nume_scurt),
    h('span', { class: 'st' }, vitrina[sp.id] ? '⭐'.repeat(vitrina[sp.id]) : '·')));
  function deseneaza() {
    filtre.replaceChildren(...FILTRE.map(([k, t]) => h('button', { class: k === filtru ? 'ales' : '', onclick: () => ((filtru = k), deseneaza()) }, t)));
    G.deseneaza();
  }
  // jocurile au nevoie de tot pachetul: restul speciilor se aduc abia când copilul alege un joc
  const joc = (porneste) => async () => {
    const tot = await cuIncarcare(c, u, s, toateExponatele(S)).catch((e) => (anunta(e.message), null));
    if (tot) porneste(c, u, tot);
  };
  const n = Object.keys(vitrina).length;
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => muzeuEcran(c, u) }, '← Muzeul'), h('h1', {}, '🦖 Lumea dinozaurilor'), h('span', {})),
    ghid(c, 'labo', n ? `Ai ${n === 1 ? 'un exponat' : cu(n, 'exponate')} din ${S.info.total} în vitrina ta. Atinge un dinozaur nou ca să-l cunoști, sau hai la un joc!` : SALUT_LABO, { auto: 'dino' }),
    h('div', { class: 'mz-jocuri' },
      h('button', { onclick: joc(duelUriasi) }, '🃏 Duelul uriașilor'),
      h('button', { onclick: joc(ceMaiMare) }, '📏 Cine e mai mare?'),
      h('button', { onclick: joc(avantaj) }, '🤔 Cine ar avea avantajul?')),
    filtre, G.el));
  deseneaza();
}

/** Bara „la scară”: specia (sau speciile) lângă un copil. */
function scara(lista) {
  const max = Math.max(1.2, ...lista.map((x) => x.lungime_m));
  const rand = (nume, m, culoare, txt) => h('div', { class: 'rand' }, h('span', { class: 'nume' }, nume), h('i', { style: { width: '0%', '--c': culoare }, 'data-w': `${(100 * m) / max}%` }), h('em', {}, txt));
  const el = h('div', { class: 'mz-scara' }, h('b', {}, '📏 La scară'),
    rand('🧒 Un copil', 1.2, '#60a5fa', '1,2 m'),
    ...lista.map((x, k) => rand(x.nume_scurt, x.lungime_m, ['#16a34a', '#ea580c'][k] || '#16a34a', `${nr(x.lungime_m)} m${x.lungime_tip === 'anvergura' ? ' (aripi)' : ''}`)));
  setTimeout(() => el.querySelectorAll('i').forEach((i) => (i.style.width = i.dataset.w)), 60);
  return el;
}

function fisa(c, u, sp, toate) {
  const date = [
    ['📏 Lungime', `${lungimeText(sp)} · ${catLungime(sp.lungime_m)}`],
    sp.greutate_kg ? ['⚖️ Greutate', `cam ${textGreutate(sp.greutate_kg)} · ${catGreutate(sp.greutate_kg)}`] : null,
    [`${HRANA_EM[sp.hrana]} Ce mânca`, HRANA[sp.hrana]],
    ['🕰️ Când a trăit', `${vechime(sp)} (${sp.perioada})`],
    ['🌍 Unde', sp.din_romania ? 'în România, în Transilvania' : sp.continent.join(', ')],
    ['🛡️ Arma lui', sp.arma],
    ['⭐ Superputerea', sp.superputere],
  ].filter(Boolean);
  const spune = () => Kooli.spuneText(`${sp.nume}. Numele înseamnă: ${sp.inseamna}.`).catch?.(() => {});
  const N = navFisa(salaDate('dinozauri'), sp, (y) => fisa(c, u, y, toate), () => (Kooli.cititor.opreste(), opresteSunetSpecie()));
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), opresteSunetSpecie(), salaDinozauri(c, u)) }, '← Sala'), h('span', {}), h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: spune }, '🔊')),
    N.glisa(h('section', { class: 'f-card mz-fisa' },
      N.rand,
      h('div', { class: 'mz-cu-sunet', title: 'Atinge-l ca să-l auzi', onclick: () => cantaSpecia(sp) }, poza(sp, 120, true)),
      h('h1', {}, sp.nume_scurt, sp.din_romania ? ' 🇷🇴' : ''),
      h('div', { class: 'pron' }, `${sp.nume} · se citește: ${sp.pronuntie}`),
      h('div', { class: 'inseamna' }, `Numele înseamnă „${sp.inseamna}”`),
      sp.dinozaur ? null : h('div', { class: 'mz-nu-dino' }, '❓ Surpriză: nu era dinozaur! A trăit în vremea lor, dar e altfel de reptilă.'),
      h('div', { class: 'mz-date' }, ...date.map(([t, v]) => h('div', {}, h('b', {}, t), h('span', {}, v)))),
      scara([sp]),
      sp.certitudine === 'medie' ? h('p', { class: 'f-mic' }, '🔬 Cercetătorii au găsit puține oase, așa că mărimea e o estimare.') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare alb', onclick: () => cantaSpecia(sp) }, '🦖 Cum se auzea?'),
        h('button', { class: 'btn-mare', onclick: () => (opresteSunetSpecie(), poveste(c, u, sp, toate)) }, '▶ Povestea lui')),
      h('p', { class: 'f-mic' }, '👂 Nimeni n-a auzit un dinozaur. Cercetătorii cred că mulți „vorbeau” cu gura închisă, ca păsările și crocodilii de azi; sunetul e închipuit după ei.')))));
  if (!Kooli.citesteSingur(c)) setTimeout(spune, 400);
}

/** Lucrurile adevărate despre specie, una câte una, citite cu voce; apoi întrebările. */
function poveste(c, u, sp, toate) {
  const fapte = c.grade < 2 ? sp.fapte.slice(0, 4) : sp.fapte;
  let i = 0;
  const auto = !Kooli.citesteSingur(c);
  const bula = h('div');
  const urm = h('button', { class: 'btn-mare' });
  const arata = () => {
    bula.replaceChildren(h('div', { class: 'mz-bula' }, h('div', { class: 'f-mic' }, `Știai că… (${i + 1} din ${fapte.length})`), fapte[i]));
    urm.textContent = i < fapte.length - 1 ? 'Următoarea ▶' : '▶ La întrebări!';
    if (auto) Kooli.spuneText(fapte[i]).catch?.(() => {});
  };
  urm.onclick = () => {
    Kooli.cititor.opreste();
    if (++i < fapte.length) return arata();
    const lista = intrebariExponat(sp, toate, c.grade);
    intrebari(c, { ...u, inapoi: () => fisa(c, u, sp, toate) }, sp.nume_scurt, lista, sp, async (bune, total, sec) => {
      let r = null;
      try {
        r = await u.api(`/copii/${c.id}/muzeu/dinozauri/${sp.id}`, { corecte: bune, total, sec });
      } catch {}
      rezultat(c, u, sp, toate, bune, total, r);
    });
  };
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), fisa(c, u, sp, toate)) }, '← Fișa'), h('b', {}, sp.nume_scurt), h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: () => Kooli.spuneText(fapte[i]).catch?.(() => {}) }, '🔊')),
    h('section', { class: 'f-card mz-fisa' }, h('div', {}, poza(sp, 110, true)), bula, h('div', { class: 'f-rand-btn' }, urm))));
  arata();
}

function rezultat(c, u, sp, toate, bune, total, r) {
  const stele = r?.stele ?? (bune >= total ? 3 : bune >= Math.ceil(total * 0.7) ? 2 : bune >= Math.ceil(total / 2) ? 1 : 0);
  if (stele) (u.confetti?.(), window.Joc?.sunet?.victorie?.());
  u.pagina(h('div', { class: 'mz' }, h('section', { class: 'f-card mz-fisa' },
    h('div', {}, poza(sp, 110, true)),
    h('div', { class: 'f-stele' }, stele ? '⭐'.repeat(stele) + '☆'.repeat(3 - stele) : '💪'),
    h('h1', {}, stele ? (r?.nou ? `${sp.nume_scurt} e acum în vitrina ta!` : 'Bravo, paleontologule!') : 'Mai încearcă o dată!'),
    h('p', { class: 'f-sub' }, `${bune} răspunsuri bune din ${total}`),
    r?.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.banuti} bănuți`)) : null,
    r ? h('p', { class: 'f-sub' }, `🏛️ Ai ${r.vazute} din ${r.din} exponate în vitrină.`) : null,
    h('div', { class: 'f-rand-btn' },
      stele < 3 ? h('button', { class: 'btn-mare', onclick: () => poveste(c, u, sp, toate) }, '🔁 Încă o dată') : null,
      h('button', { class: stele < 3 ? 'f-btn alb' : 'btn-mare', onclick: () => salaDinozauri(c, u) }, '🦖 Înapoi în sală')))));
  if (stele && !Kooli.citesteSingur(c)) Kooli.spuneText(r?.nou ? `Bravo! ${sp.nume_scurt} e acum în vitrina ta!` : 'Bravo!').catch?.(() => {});
}

// ------------------------------------------------------------ celelalte săli (animale, plante, spațiu…): același fel de exponate
const filtruSala = {};
/** O sală a muzeului: ghidul, jocul „Cine sunt eu?”, filtrele și vitrina. */
async function salaMuzeu(c, u, id, s = null) {
  puneStil();
  const S = salaDate(id);
  let st;
  try {
    const rez = await cuIncarcare(c, u, s || { id, icon: SCENA_SALA[id]?.[0] }, Promise.all([deschide(S), u.api(`/copii/${c.id}/muzeu`)]));
    if (!rez) return; // copilul s-a întors în hol
    st = rez[1];
  } catch (e) {
    return u.pagina(h('div', { class: 'mz' }, h('p', {}, e.message), h('button', { class: 'f-btn', onclick: () => muzeuEcran(c, u) }, '← Muzeul')));
  }
  const vitrina = st.sali.find((s) => s.id === id)?.vitrina || {};
  // d: sala, ca înainte (nume, ghid, categorii…); d.exponate e lista care crește pe măsură ce vin bucățile
  const d = { ...S.info, exponate: S.exponate };
  const filtre = h('div', { class: 'mz-filtre' });
  const optiuni = [['toti', 'Toate'], ...(S.info.din_romania ? [['romania', '🇷🇴 Din România']] : []), ...d.categorii];
  filtruSala[id] ??= 'toti';
  const potrivit = () => (x) => (filtruSala[id] === 'toti' ? true : filtruSala[id] === 'romania' ? x.din_romania : x.categorie === filtruSala[id]);
  FILTRU_NAV[id] = potrivit;
  const G = grilaPeBucati(S, potrivit, (x) => h('button', { class: `mz-exp ${vitrina[x.id] ? 'vazut' : ''}`, onclick: () => fisaMuzeu(c, u, d, x) },
    x.din_romania ? h('span', { class: 'ro' }, '🇷🇴') : null, poza(x, 46), h('small', {}, x.nume),
    h('span', { class: 'st' }, vitrina[x.id] ? '⭐'.repeat(vitrina[x.id]) : '·')));
  function deseneaza() {
    filtre.replaceChildren(...optiuni.map(([k, t]) => h('button', { class: k === filtruSala[id] ? 'ales' : '', onclick: () => ((filtruSala[id] = k), deseneaza()) }, t)));
    G.deseneaza();
  }
  const n = Object.keys(vitrina).length;
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), muzeuEcran(c, u)) }, '← Muzeul'), h('h1', {}, `${d.icon} ${d.nume}`), h('span', {})),
    ghid(c, d.ghid, n ? `Ai ${n === 1 ? 'un exponat' : cu(n, 'exponate')} din ${S.info.total} în vitrina ta. Atinge unul nou ca să-l cunoști, sau hai la ghicitori!` : d.salut, { auto: id }),
    h('div', { class: 'mz-jocuri' }, h('button', { onclick: () => cineSunt(c, u, d) }, '❓ Cine sunt eu?')),
    filtre, G.el));
  deseneaza();
}

function fisaMuzeu(c, u, d, x) {
  const spune = () => Kooli.spuneText(x.nume).catch?.(() => {});
  const cuSunet = areSunetMuzeu(d.id, x.id);
  const canta = () => cantaExponat(d.id, x);
  const N = navFisa(salaDate(d.id), x, (y) => fisaMuzeu(c, u, d, y), () => (Kooli.cititor.opreste(), opresteSunetSpecie()));
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), opresteSunetSpecie(), salaMuzeu(c, u, d.id)) }, '← Sala'), h('span', {}), h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: spune }, '🔊')),
    N.glisa(h('section', { class: 'f-card mz-fisa' },
      N.rand,
      cuSunet ? h('div', { class: 'mz-cu-sunet', title: 'Atinge ca să-l auzi', onclick: canta }, poza(x, 120, true)) : h('div', {}, poza(x, 120, true)),
      h('h1', {}, x.nume, x.din_romania ? ' 🇷🇴' : ''),
      h('div', { class: 'mz-date' }, ...x.date.map(([t, v]) => h('div', {}, h('b', {}, t), h('span', {}, v)))),
      d.id === 'spatiu' && cuSunet ? h('p', { class: 'f-mic' }, '👂 În spațiu nu se aude nimic, fiindcă acolo nu e aer. Sunetul e de pe Pământ, la plecarea rachetei, sau dinăuntrul stației, unde astronauții au aer.') : null,
      h('div', { class: 'f-rand-btn' },
        cuSunet ? h('button', { class: 'btn-mare alb', onclick: canta }, '🔉 Cum se aude?') : null,
        h('button', { class: 'btn-mare', onclick: () => (opresteSunetSpecie(), povesteMuzeu(c, u, d, x)) }, '▶ Află mai multe'))))));
  if (!Kooli.citesteSingur(c)) setTimeout(spune, 400);
}

/** Întrebările unui exponat, potrivite clasei: cei mici primesc doar întrebările ușoare și mai puține variante. */
function intrebariMuzeu(x, grade) {
  const mic = grade < 2;
  const lista = x.intrebari.filter((q) => !mic || !q.greu);
  return amesteca(lista).slice(0, mic ? 5 : 7).map((q) => ({ enunt: q.enunt, corect: q.corect, explicatie: q.explicatie, variante: amesteca([q.corect, ...amesteca(q.gresite).slice(0, mic ? 2 : 3)]) }));
}

function povesteMuzeu(c, u, d, x) {
  const fapte = c.grade < 2 ? x.fapte.slice(0, 4) : x.fapte;
  let i = 0;
  const auto = !Kooli.citesteSingur(c);
  const bula = h('div');
  const urm = h('button', { class: 'btn-mare' });
  const arata = () => {
    bula.replaceChildren(h('div', { class: 'mz-bula' }, h('div', { class: 'f-mic' }, `Știai că… (${i + 1} din ${fapte.length})`), fapte[i]));
    urm.textContent = i < fapte.length - 1 ? 'Următoarea ▶' : '▶ La întrebări!';
    if (auto) Kooli.spuneText(fapte[i]).catch?.(() => {});
  };
  urm.onclick = () => {
    Kooli.cititor.opreste();
    if (++i < fapte.length) return arata();
    intrebari(c, { ...u, inapoi: () => fisaMuzeu(c, u, d, x) }, x.nume, intrebariMuzeu(x, c.grade), x, async (bune, total, sec) => {
      let r = null;
      try {
        r = await u.api(`/copii/${c.id}/muzeu/${d.id}/${x.id}`, { corecte: bune, total, sec });
      } catch {}
      rezultatMuzeu(c, u, d, x, bune, total, r);
    });
  };
  u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => (Kooli.cititor.opreste(), fisaMuzeu(c, u, d, x)) }, '← Fișa'), h('b', {}, x.nume), h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: () => Kooli.spuneText(fapte[i]).catch?.(() => {}) }, '🔊')),
    h('section', { class: 'f-card mz-fisa' }, h('div', {}, poza(x, 110, true)), bula, h('div', { class: 'f-rand-btn' }, urm))));
  arata();
}

function rezultatMuzeu(c, u, d, x, bune, total, r) {
  const stele = r?.stele ?? (bune >= total ? 3 : bune >= Math.ceil(total * 0.7) ? 2 : bune >= Math.ceil(total / 2) ? 1 : 0);
  if (stele) (u.confetti?.(), window.Joc?.sunet?.victorie?.());
  u.pagina(h('div', { class: 'mz' }, h('section', { class: 'f-card mz-fisa' },
    h('div', {}, poza(x, 110, true)),
    h('div', { class: 'f-stele' }, stele ? '⭐'.repeat(stele) + '☆'.repeat(3 - stele) : '💪'),
    h('h1', {}, stele ? (r?.nou ? `${x.nume}: acum ${x.plural ? 'sunt' : 'e'} în vitrina ta!` : 'Bravo, explorator!') : 'Mai încearcă o dată!'),
    h('p', { class: 'f-sub' }, `${bune} răspunsuri bune din ${total}`),
    r?.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.banuti} bănuți`)) : null,
    r ? h('p', { class: 'f-sub' }, `🏛️ Ai ${r.vazute} din ${r.din} exponate în vitrina sălii.`) : null,
    h('div', { class: 'f-rand-btn' },
      stele < 3 ? h('button', { class: 'btn-mare', onclick: () => povesteMuzeu(c, u, d, x) }, '🔁 Încă o dată') : null,
      h('button', { class: stele < 3 ? 'f-btn alb' : 'btn-mare', onclick: () => salaMuzeu(c, u, d.id) }, `${d.icon} Înapoi în sală`)))));
  if (stele && !Kooli.citesteSingur(c)) Kooli.spuneText(r?.nou ? `Bravo! ${x.nume} ${x.plural ? 'sunt' : 'e'} acum în vitrina ta!` : 'Bravo!').catch?.(() => {});
}

/** ❓ „Cine sunt eu?”: ghicitorile sălii (fără nume), alegi exponatul potrivit. */
function cineSunt(c, u, d) {
  const RUNDE = 6;
  const runde = amesteca(d.exponate).slice(0, RUNDE);
  const nVar = c.grade < 2 ? 3 : 4;
  let i = 0;
  let bune = 0;
  const citeste = !Kooli.citesteSingur(c);
  const inapoi = () => (Kooli.cititor.opreste(), salaMuzeu(c, u, d.id));
  function arata() {
    const x = runde[i];
    const optiuni = amesteca([x, ...amesteca(d.exponate.filter((y) => y.id !== x.id)).slice(0, nVar - 1)]);
    const nota = h('div', {});
    let gata = false;
    const butoane = optiuni.map((y) => h('button', { class: 'mz-ghici', onclick: (e) => {
      if (gata) return;
      gata = true;
      Kooli.cititor.opreste();
      const ok = y.id === x.id;
      e.currentTarget.classList.add(ok ? 'bun' : 'rau');
      if (ok) (bune++, bucurie(x), window.Joc?.sunet?.ok?.());
      else (window.Joc?.sunet?.gresit?.(), butoane[optiuni.indexOf(x)].classList.add('bun'));
      nota.replaceChildren(h('p', { class: 'f-sub' }, ok ? `Corect! Sunt ${x.nume}.` : `Eram ${x.nume}.`),
        h('button', { class: 'btn-mare', onclick: () => (Kooli.cititor.opreste(), ++i < runde.length ? arata() : final()) }, i < runde.length - 1 ? 'Următoarea ▶' : 'Gata!'));
      if (citeste) Kooli.spuneText(ok ? `Corect! ${x.nume}.` : `Eram ${x.nume}.`).catch?.(() => {});
    } }, poza(y, 40), h('small', {}, y.nume)));
    u.pagina(h('div', { class: 'mz' },
      h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: inapoi }, '✖'), h('b', {}, '❓ Cine sunt eu?'), h('span', {}, `${i + 1} / ${runde.length}`)),
      h('section', { class: 'f-card mz-q' },
        h('div', { class: 'mz-bula' }, x.ghicitoare, ' ', h('button', { class: 'f-btn alb', 'aria-label': 'Ascultă', onclick: () => Kooli.spuneText(x.ghicitoare).catch?.(() => {}) }, '🔊')),
        h('div', { class: 'mz-ghici-grila' }, butoane), nota)));
    if (citeste) Kooli.spuneText(x.ghicitoare).catch?.(() => {});
  }
  function final() {
    if (bune >= runde.length - 1) (u.confetti?.(), window.Joc?.sunet?.victorie?.());
    u.pagina(h('div', { class: 'mz' }, h('section', { class: 'f-card mz-fisa' },
      h('div', { class: 'f-stele' }, bune >= runde.length ? '🏆' : bune >= runde.length / 2 ? '⭐' : '💪'),
      h('h1', {}, `Ai ghicit ${bune} din ${runde.length}!`),
      h('p', { class: 'f-sub' }, bune >= runde.length ? 'Știi sala pe de rost!' : 'Citește fișele exponatelor și încearcă din nou!'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => cineSunt(c, u, d) }, '🔁 Alte ghicitori'), h('button', { class: 'f-btn alb', onclick: inapoi }, `${d.icon} Înapoi în sală`)))));
  }
  arata();
}

// ------------------------------------------------------------ 📏 Cine e mai mare?
function ceMaiMare(c, u, toate) {
  const bune = toate.filter((x) => x.lungime_tip === 'corp');
  const runde = [];
  for (let k = 0; k < 6; k++) {
    let a;
    let b;
    let ce;
    for (let t = 0; t < 50; t++) {
      [a, b] = amesteca(bune).slice(0, 2);
      ce = c.grade >= 2 && a.greutate_kg && b.greutate_kg && k % 3 === 1 ? 'greu' : c.grade >= 2 && k % 3 === 2 ? 'vechi' : 'lung';
      const va = ce === 'lung' ? a.lungime_m : ce === 'greu' ? a.greutate_kg : a.mil_ani[0];
      const vb = ce === 'lung' ? b.lungime_m : ce === 'greu' ? b.greutate_kg : b.mil_ani[0];
      if (va !== vb && Math.max(va, vb) / Math.min(va, vb) >= 1.25) break;
    }
    runde.push({ a, b, ce });
  }
  let i = 0;
  let scor = 0;
  const intrebare = { lung: 'Care era mai lung?', greu: 'Care era mai greu?', vechi: 'Care a trăit mai demult?' };
  const val = (x, ce) => (ce === 'lung' ? x.lungime_m : ce === 'greu' ? x.greutate_kg : x.mil_ani[0]);
  const txt = (x, ce) => (ce === 'lung' ? `${nr(x.lungime_m)} m` : ce === 'greu' ? textGreutate(x.greutate_kg) : vechime(x));
  function arata() {
    const { a, b, ce } = runde[i];
    const castig = val(a, ce) > val(b, ce) ? a : b;
    const jos = h('div', {});
    let gata = false;
    const carte = (x) => h('button', { class: 'mz-carte', onclick: (e) => {
      if (gata) return;
      gata = true;
      const ok = x === castig;
      e.currentTarget.classList.add('ales');
      if (ok) (scor++, bucurie(castig), window.Joc?.sunet?.ok?.());
      else window.Joc?.sunet?.gresit?.();
      jos.replaceChildren(
        h('p', { class: 'f-sub' }, `${ok ? '✅ Corect!' : '🙂 De data asta nu.'} ${a.nume_scurt}: ${txt(a, ce)} · ${b.nume_scurt}: ${txt(b, ce)}.`),
        ce === 'lung' ? scara([a, b]) : null,
        h('button', { class: 'btn-mare', onclick: () => (++i < runde.length ? arata() : final()) }, i < runde.length - 1 ? 'Mai departe ▶' : 'Gata!'));
    } }, poza(x, 64), h('b', {}, x.nume_scurt));
    u.pagina(h('div', { class: 'mz' },
      h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => salaDinozauri(c, u) }, '✖'), h('b', {}, '📏 Cine e mai mare?'), h('span', {}, `${i + 1} / ${runde.length}`)),
      h('section', { class: 'f-card mz-q' }, h('div', { class: 'enunt' }, intrebare[ce]), h('div', { class: 'mz-fata' }, carte(a), h('span', { class: 'vs' }, 'sau'), carte(b)), jos)));
    if (!Kooli.citesteSingur(c)) Kooli.spuneText(`${intrebare[ce]} ${a.nume_scurt}? Sau ${b.nume_scurt}?`).catch?.(() => {});
  }
  function final() {
    if (scor >= 4) u.confetti?.();
    u.pagina(h('div', { class: 'mz' }, h('section', { class: 'f-card mz-fisa' }, h('div', { class: 'f-stele' }, scor >= 6 ? '🏆' : scor >= 4 ? '⭐⭐' : '💪'),
      h('h1', {}, `${scor} din ${runde.length}!`),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => ceMaiMare(c, u, toate) }, '🔁 Încă o rundă'), h('button', { class: 'f-btn alb', onclick: () => salaDinozauri(c, u) }, '🦖 Sala')))));
  }
  arata();
}

// ------------------------------------------------------------ 🤔 Cine ar avea avantajul?
const APARARE = new Set(['anchilozaur', 'ceratopsian', 'stegozaur', 'pachicefalozaur']);
/** Greutatea, sau (fără ea) o estimare din lungime față de alte specii din același grup. */
function greutateaLui(sp, toate) {
  if (sp.greutate_kg) return sp.greutate_kg;
  const rude = toate.filter((x) => x.grup === sp.grup && x.greutate_kg && x.lungime_tip === sp.lungime_tip);
  const r = rude.length ? rude.reduce((a, x) => a + x.greutate_kg / x.lungime_m ** 3, 0) / rude.length : 2;
  return Math.round(r * sp.lungime_m ** 3);
}
/** Verdictul, explicat cu date reale; și dacă cei doi chiar s-au putut întâlni. */
export function verdict(a, b, toate) {
  const motive = [];
  const mediu = (x) => (x.grup === 'reptilă marină' ? 'mare' : x.grup === 'pterozaur' ? 'aer' : 'uscat');
  const [ga, gb] = [greutateaLui(a, toate), greutateaLui(b, toate)];
  const scor = (x, g, y) => Math.log2(g) + (x.hrana === 'carnivor' && x.grup === 'teropod' ? 0.8 : 0) + (APARARE.has(x.grup) ? 1.2 : 0) + (y.hrana === 'carnivor' && x.hrana !== 'carnivor' && !APARARE.has(x.grup) ? -0.3 : 0);
  let sa = scor(a, ga, b);
  let sb = scor(b, gb, a);
  if (mediu(a) !== mediu(b)) {
    motive.push(`${a.nume_scurt} trăia ${{ mare: 'în mare', aer: 'mai mult în aer', uscat: 'pe uscat' }[mediu(a)]}, iar ${b.nume_scurt} ${{ mare: 'în mare', aer: 'mai mult în aer', uscat: 'pe uscat' }[mediu(b)]}. Probabil s-ar fi ocolit.`);
    sa = sb = 0;
  }
  const mare = ga >= gb ? a : b;
  const mic = mare === a ? b : a;
  const ori = Math.max(ga, gb) / Math.min(ga, gb);
  if (ori >= 1.3) motive.push(`${mare.nume_scurt} era cam de ${ori >= 10 ? cu(Math.round(ori), 'ori') : cu(Math.round(ori * 10) / 10, 'ori')} mai greu decât ${mic.nume_scurt}.`);
  else motive.push('Aveau cam aceeași greutate.');
  for (const x of [a, b]) {
    if (x.grup === 'teropod' && x.hrana === 'carnivor') motive.push(`${x.nume_scurt} era un vânător: ${x.arma}.`);
    else if (APARARE.has(x.grup)) motive.push(`${x.nume_scurt} se apăra bine: ${x.arma}.`);
    else motive.push(`${x.nume_scurt}: ${x.arma}.`);
  }
  const d = sa - sb;
  const castig = Math.abs(d) < 0.5 || !d ? null : d > 0 ? a : b;
  const titlu = castig ? (Math.abs(d) > 1.5 ? `Avantaj clar: ${castig.nume_scurt}` : `Avantaj: ${castig.nume_scurt}, dar ar fi fost strâns`) : 'Prea strâns ca să spunem!';
  // s-au întâlnit? (timp și loc)
  const timp = Math.max(a.mil_ani[1], b.mil_ani[1]) <= Math.min(a.mil_ani[0], b.mil_ani[0]);
  const loc = a.continent.some((x) => b.continent.includes(x));
  let intalnire;
  if (timp && loc) intalnire = { da: true, text: `S-au putut întâlni cu adevărat: au trăit în aceeași perioadă, în ${a.continent.find((x) => b.continent.includes(x))}.` };
  else if (timp) intalnire = { da: false, text: `Au trăit în aceeași perioadă, dar pe continente diferite, așa că nu s-au întâlnit.` };
  else {
    const dist = Math.max(a.mil_ani[1], b.mil_ani[1]) - Math.min(a.mil_ani[0], b.mil_ani[0]);
    intalnire = { da: false, text: `Nu s-au întâlnit niciodată: între ei sunt cam ${cu(dist, 'milioane')} de ani!` };
  }
  return { castig, titlu, motive, intalnire };
}
function avantaj(c, u, toate) {
  const pe_uscat = toate.filter((x) => x.dinozaur);
  let ales = amesteca(pe_uscat).slice(0, 2);
  function arata() {
    const [a, b] = ales;
    const v = verdict(a, b, toate);
    const jos = h('div', {});
    let gata = false;
    const carte = (x) => h('button', { class: 'mz-carte', onclick: (e) => {
      if (gata) return;
      gata = true;
      e.currentTarget.classList.add('ales');
      const ok = !v.castig || v.castig === x;
      if (ok) (bucurie(x), window.Joc?.sunet?.ok?.());
      jos.replaceChildren(h('div', { class: 'mz-verdict' },
        h('h3', {}, `🤔 ${v.titlu}`),
        h('p', {}, ok ? '✅ Ai gândit ca un paleontolog!' : '🙂 Interesantă alegere! Uite ce spun datele:'),
        ...v.motive.map((m) => h('div', {}, `• ${m}`)),
        h('div', { class: `mz-intalnire ${v.intalnire.da ? 'da' : 'nu'}` }, `${v.intalnire.da ? '🤝' : '⏳'} ${v.intalnire.text}`),
        h('p', { class: 'f-mic' }, 'În natură, animalele se ocoleau de cele mai multe ori: o încleștare era periculoasă pentru amândouă.')),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => ((ales = amesteca(pe_uscat).slice(0, 2)), arata()) }, '🔁 Altă pereche')));
      if (!Kooli.citesteSingur(c)) Kooli.spuneText(`${v.titlu}. ${v.intalnire.text}`).catch?.(() => {});
    } }, poza(x, 64), h('b', {}, x.nume_scurt), h('small', {}, `${lungimeText(x)}${x.greutate_kg ? ` · ${textGreutate(x.greutate_kg)}` : ''}`));
    u.pagina(h('div', { class: 'mz' },
      h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => salaDinozauri(c, u) }, '✖'), h('b', {}, '🤔 Cine ar avea avantajul?'), h('span', {})),
      h('section', { class: 'f-card mz-q' }, h('div', { class: 'enunt' }, 'Dacă s-ar fi întâlnit, cine crezi că ar fi avut avantajul?'),
        h('div', { class: 'mz-fata' }, carte(a), h('span', { class: 'vs' }, 'VS'), carte(b)), jos)));
  }
  arata();
}

// ------------------------------------------------------------ 🃏 Duelul uriașilor (joc de cărți cu date reale, contra lui Kooli)
// Fiecare are un teanc de cărți. Cine e la rând alege o însușire a cărții lui (lungime, greutate, cât de demult a trăit);
// cartea cu valoarea mai mare ia ambele cărți. După 10 ture (sau când cineva rămâne fără cărți), câștigă cine are mai multe.
const PROP = [
  { id: 'lungime', ic: '📏', nume: 'Lungime', val: (sp) => sp.lungime_m, text: (sp) => lungimeText(sp), mai: 'e mai lung' },
  { id: 'greutate', ic: '⚖️', nume: 'Greutate', val: (sp) => sp.greutate_kg, text: (sp) => textGreutate(sp.greutate_kg), mai: 'e mai greu' },
  { id: 'vechime', ic: '⏳', nume: 'Cât de demult', val: (sp) => sp.mil_ani[0], text: (sp) => vechime(sp), mai: 'a trăit mai demult' },
];
export const DUEL_TURE = 10;
const carti = (n) => (n === 1 ? 'o carte' : cu(n, 'cărți'));
/** Cât de „tare” e o carte la o însușire: partea din pachet pe care o întrece (0–1). */
export const puterea = (sp, p, pachet) => pachet.filter((x) => p.val(x) < p.val(sp)).length / Math.max(1, pachet.length - 1);
/** Kooli alege de obicei însușirea la care cartea lui e cea mai tare (fără să vadă cartea ta); uneori alege la întâmplare, ca un copil. */
export const alegeKooli = (sp, pachet) => (Math.random() < 0.35 ? alege(PROP) : PROP.reduce((a, p) => (puterea(sp, p, pachet) > puterea(sp, a, pachet) ? p : a), PROP[0]));
/** Rezultatul unei ture: 'tu' | 'kooli' | 'egal'. */
export function tura(a, b, p) {
  const x = p.val(a);
  const y = p.val(b);
  return x === y ? 'egal' : x > y ? 'tu' : 'kooli';
}

function duelUriasi(c, u, toate) {
  const pachet = toate.filter((sp) => sp.greutate_kg && sp.lungime_m && sp.mil_ani);
  const amestecat = amesteca(pachet);
  const jumatate = Math.min(10, Math.floor(amestecat.length / 2));
  const eu = amestecat.slice(0, jumatate);
  const el = amestecat.slice(jumatate, 2 * jumatate);
  const start = Date.now();
  let nr = 1;
  let randulMeu = true;
  const vorbeste = (t) => !Kooli.citesteSingur(c) && Kooli.spuneText(t).catch?.(() => {});

  function carte(sp, cine, { alegere = null, aleasa = null, castiga = false, intoarsa = false } = {}) {
    return h('div', { class: `mz-cdu ${cine === 'Kooli' ? 'kooli' : ''} ${intoarsa ? 'intoarsa' : ''}` },
      h('span', { class: 'cine' }, cine === 'Kooli' ? 'Cartea lui Kooli' : 'Cartea ta'),
      poza(sp, 70), h('b', {}, sp.nume_scurt),
      ...PROP.map((p) => h('button', {
        class: `mz-prop ${aleasa === p ? (castiga ? 'castiga' : 'aleasa') : ''}`,
        disabled: !alegere,
        onclick: alegere ? () => alegere(p) : null,
      }, `${p.ic} ${p.nume}`, h('small', {}, p.text(sp)))));
  }
  const spate = () => h('div', { class: 'mz-cdu spate' }, h('span', { class: 'cine' }, 'Cartea lui Kooli'), imgMascota(Kooli.personajKooli(), 80), h('b', {}, '?'));
  const kooliMic = () => imgMascota(Kooli.personajKooli(), 34, 'mz-kooli-mic');
  const scor = (t = nr) => h('div', { class: 'mz-duel-scor' }, h('span', {}, `🧒 Tu: ${eu.length}`), h('span', {}, `Tura ${Math.min(t, DUEL_TURE)} / ${DUEL_TURE}`), h('span', { class: 'mz-duel-k' }, kooliMic(), `Kooli: ${el.length}`));
  const ecran = (...x) => u.pagina(h('div', { class: 'mz' },
    h('div', { class: 'mz-sus' }, h('button', { class: 'f-btn alb', onclick: () => salaDinozauri(c, u) }, '✖'), h('b', {}, '🃏 Duelul uriașilor'), h('span', {})), ...x));

  function inceput() {
    ecran(h('section', { class: 'f-card mz-q' },
      h('div', { style: { fontSize: '3rem' } }, '🃏🦖'),
      h('div', { class: 'enunt' }, 'Tu și Kooli aveți câte un teanc de cărți cu dinozauri.'),
      h('p', {}, 'Cine e la rând alege ceva de pe cartea lui: lungimea, greutatea sau cât de demult a trăit. Cartea cu numărul mai mare ia ambele cărți. După 10 ture, câștigă cine are mai multe cărți!'),
      h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: arata }, '▶️ Hai să jucăm!'))));
    vorbeste('Duelul uriașilor! Alegi lungimea, greutatea sau cât de demult a trăit dinozaurul tău. Cartea cu numărul mai mare ia ambele cărți.');
  }

  function arata() {
    if (nr > DUEL_TURE || !eu.length || !el.length) return final();
    const a = eu[0];
    const b = el[0];
    if (randulMeu) {
      ecran(scor(), h('p', { class: 'f-sub', style: { textAlign: 'center', fontWeight: 800 } }, '👉 E rândul tău: alege ce crezi că te face să câștigi!'),
        h('div', { class: 'mz-duel-masa' }, carte(a, 'tu', { alegere: (p) => intoarce(p) }), spate()));
    } else {
      const p = alegeKooli(b, pachet);
      ecran(scor(), h('div', { class: 'mz-duel-mesaj kooli' }, h('div', { class: 'mz-duel-k' }, kooliMic(), `Kooli alege: ${p.ic} ${p.nume}`),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => intoarce(p) }, '🃏 Întoarce cărțile'))),
        h('div', { class: 'mz-duel-masa' }, carte(a, 'tu', { aleasa: p }), spate()));
      vorbeste(`Kooli alege: ${p.nume}.`);
    }
  }

  function intoarce(p) {
    const a = eu.shift();
    const b = el.shift();
    const r = tura(a, b, p);
    let mesaj;
    if (r === 'tu') {
      eu.push(a, b);
      mesaj = `${a.nume_scurt} ${p.mai}! Iei ambele cărți. 🎉`;
      window.Joc?.sunet?.ok?.();
      bucurie(a);
    } else if (r === 'kooli') {
      el.push(b, a);
      mesaj = `${b.nume_scurt} ${p.mai}. Kooli ia cărțile de data asta.`;
      window.Joc?.sunet?.gresit?.();
    } else {
      eu.push(a);
      el.push(b);
      mesaj = 'Egalitate! Fiecare își păstrează cartea.';
    }
    if (r !== 'egal') randulMeu = r === 'tu';
    nr += 1;
    // rezultatul și butonul stau deasupra cărților: pe tablă și pe telefon nu mai trebuie derulat
    ecran(scor(nr - 1),
      h('div', { class: `mz-duel-mesaj ${r === 'kooli' ? 'kooli' : ''}` },
        h('div', {}, `${p.ic} ${a.nume_scurt}: ${p.text(a)} · ${b.nume_scurt}: ${p.text(b)}`),
        h('div', { style: { fontSize: '1.15rem' } }, mesaj),
        h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: arata }, nr > DUEL_TURE || !eu.length || !el.length ? '🏁 Vezi cine a câștigat' : '➜ Tura următoare'))),
      h('div', { class: 'mz-duel-masa' }, carte(a, 'tu', { aleasa: p, castiga: r === 'tu' }), carte(b, 'Kooli', { aleasa: p, castiga: r === 'kooli', intoarsa: true })));
    window.scrollTo?.({ top: 0 });
    vorbeste(mesaj.replace('🎉', ''));
  }

  async function final() {
    const castigat = eu.length > el.length;
    const egal = eu.length === el.length;
    let r = null;
    try {
      r = await u.api(`/copii/${c.id}/muzeu/duel`, { castigat, sec: Math.round((Date.now() - start) / 1000) });
    } catch { /* jocul rămâne valabil și fără server */ }
    if (castigat) (u.confetti?.(), window.Joc?.sunet?.victorie?.());
    const titlu = castigat ? 'Ai câștigat duelul!' : egal ? 'Egalitate! Sunteți la fel de buni.' : 'Kooli a câștigat de data asta.';
    ecran(h('section', { class: 'f-card mz-fisa' },
      h('div', { style: { fontSize: '3rem' } }, castigat ? '🏆' : egal ? '🤝' : '💪'),
      h('h1', {}, titlu),
      h('p', { class: 'f-sub' }, `Tu ai ${carti(eu.length)}, Kooli are ${carti(el.length)}.`),
      r?.banuti ? h('div', { class: 'f-recompensa' }, h('span', {}, `💰 +${r.banuti} bănuți`)) : null,
      r?.castigate ? h('p', { class: 'f-sub' }, `🃏 Ai câștigat ${r.castigate === 1 ? 'un duel' : cu(r.castigate, 'dueluri')} până acum.`) : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'btn-mare', onclick: () => duelUriasi(c, u, toate) }, '🔁 Încă un joc'),
        h('button', { class: 'f-btn alb', onclick: () => salaDinozauri(c, u) }, '🦖 Înapoi în sală'))));
    vorbeste(castigat ? 'Bravo! Ai câștigat duelul uriașilor!' : egal ? 'Egalitate! Mai jucăm o dată?' : 'Kooli a câștigat de data asta. Mai încercăm?');
  }

  inceput();
}

// Lecțiile animate: mascota materiei îl învață pe copil o lecție, ca un dialog.
// Lecția se alege cu ?l=<id> (lista: lectii-animate/index.mjs); fără ?l apare lista lecțiilor.
// Copilul apare în lecție cu personajul lui (avatarul din aplicație), pune întrebări și răspunde.
// Totul se desenează în pagină (nu e un fișier video): se poate opri, relua, sări la un capitol,
// iar textul se poate corecta oricând. După lecție: 5 exerciții de recapitulare, apoi un joc.
// Modul Predare (?mod=predare&clasa=<id>): învățătorul predă lecția la tablă și dă el ritmul
// (butonul „Mai departe”, săgețile sau telecomanda de prezentare); mascota vorbește clasei, la plural,
// iar la final lecția se notează la clasă.
// Variante (de la clasa a II-a, pentru lecțiile din COMPLETE): ?nivel=baza (🌱 De bază: lecția scurtă, întrebări simple)
// sau ?nivel=complet (🚀 Aprofundată: lecția pe larg, din `<id>-complet.mjs`, cu întrebări simple și mai grele).
// La clasa a IV-a (lecțiile din INTEGRALE) și ?nivel=integral (📚 Completă: lecția întreagă, cu tot ce se predă la școală,
// din `<id>-integral.mjs`, cu Fișa lecției de tipărit). Fără ?nivel, copilul alege întâi varianta.
// Id-ul public al lecției (steluțe, drum, clasă) rămâne cel De bază.
import { avatarSVG } from './avatar.js';
import { sunet, confetti } from './sunete.js';
import * as TimpOffline from './timp-offline.mjs';
import { rostire, pronunta, pronuntaVeche, faraNumeLitere, textAfisat, variantaRostita, randRostit, grupeCate5 } from './lectii-animate/comun.mjs';
import { LISTA, COMPLETE, INTEGRALE } from './lectii-animate/index.mjs';
import { MARIME_MANA } from './lectii-animate/scris-de-mana.mjs';
import { tablaDeUrmarit } from './urmarire-litera.js';
import { NUME_MASCOTA, srcMascota } from './mascote.js';
import { puneEmotie, emotieDin, preincarca, areEmotie, srcEmotie, colegul, incarcaEmotii, kooliDupaVoce } from './emotii.js';
import { numeMaterie } from './materii-nume.js';
import { fundalMaterie, FUNDAL_PAJISTE } from './fundaluri-lectii.js';
import { tastaturaNumere, raspunsNumeric, normalizeaza } from './tastatura-numere.js';

const Q = new URLSearchParams(location.search);
const PREDARE = Q.get('mod') === 'predare';
const CLASA = Number(Q.get('clasa')) || null;
// varianta lecției aleasă (null = încă nealeasă); se păstrează în toate linkurile de după lecție
const NIVEL_CERUT = ['baza', 'complet', 'integral'].includes(Q.get('nivel')) ? Q.get('nivel') : null;
let NIVEL = 'baza'; // varianta în care rulează lecția (se stabilește în porneste)
let CU_VARIANTE = false; // lecția are și varianta Aprofundată
let CU_INTEGRALA = false; // lecția (clasa a IV-a) are și varianta Completă (lecția întreagă)
const paramNivel = () => (CU_VARIANTE ? `&nivel=${NIVEL}` : '');
// acasă, din aplicația familiei (?copil=…): copilul e cunoscut, iar steluțele se adună la Promisiunea pusă de părinte
let COPIL = (!PREDARE && Number(Q.get('copil'))) || null;
let INFO = null; // { copil, ramas, promisiune } de la /api/familie
let COPIL_OFFLINE = null; // copilul de acasă, când lecția s-a deschis fără internet (pentru limita zilnică)
const apiCopil = (url, body) =>
  fetch(`/api/familie/copii/${COPIL}${url}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined).then(async (r) => {
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(d.error || ([502, 503, 504].includes(r.status) ? 'Aplicația se actualizează chiar acum. Mai încearcă peste un minut.' : 'A apărut o eroare.')), { status: r.status });
    return d;
  });
const linkAcasa = () => `/familie?copil=${COPIL}`;
// „Cu cine joci?” din aplicația familiei, cu întrebările acestei lecții (Mina, traseul, magazinul le folosesc și ele)
const linkJoaca = () => `/familie?copil=${COPIL}&joc=lectie&din=${encodeURIComponent(ID || '')}${paramNivel()}`;
// de pe drumul copilului: după lecția animată urmează exercițiile acelei lecții
const APOI = /^[\w-]{1,80}$/.test(Q.get('apoi') || '') ? Q.get('apoi') : null;
const steluteText = (n) => (n === 1 ? 'o steluță' : `${n}${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : ''} steluțe`);
const linkLectie = (id) => `?l=${id}${PREDARE ? `&mod=predare${CLASA ? `&clasa=${CLASA}` : ''}` : COPIL ? `&copil=${COPIL}` : ''}`;
const linkLista = () => (PREDARE ? `?mod=predare${CLASA ? `&clasa=${CLASA}` : ''}` : COPIL ? `?copil=${COPIL}` : '?');

/** Bara Promisiunii: premiul, câte steluțe are și câte mai are (animată de la `inainte`). */
function baraPromisiune(pr, inainte = pr.adunate) {
  const umple = $('i', { style: { width: `${Math.round((Math.min(inainte, pr.tinta) / pr.tinta) * 100)}%` } });
  setTimeout(() => (umple.style.width = `${pr.procent}%`), 120);
  return $('div', { class: `promisiune-bara ${pr.atinsa ? 'atinsa' : ''}` },
    $('div', { class: 'em' }, pr.emoji),
    $('div', { style: { flex: '1' } },
      $('b', {}, pr.atinsa ? `Ai câștigat: ${pr.premiu}! 🎉` : `Promisiunea: ${pr.premiu}`),
      $('div', { class: 'bara' }, umple),
      $('div', {}, pr.atinsa ? 'Spune-i mamei sau tatălui: ai adunat toate steluțele!' : `${pr.adunate} din ${pr.tinta} ⭐ · mai ai ${steluteText(pr.ramas)}`)));
}
const ROMAN = ['pregătitoare', 'I', 'a II-a', 'a III-a', 'a IV-a'];
const numeClasa = (c) => (c === 0 ? 'Clasa pregătitoare' : `Clasa ${ROMAN[c]}`);
// lecția aleasă (se încarcă în porneste); ID = id-ul public (cel De bază), chiar și în varianta Completă
let M, MB, LECTIE, CAPITOLE, PASI, DOSAR, PROFESOR, ID;
const NIVELURI = {
  baza: { icon: '🌱', nume: 'De bază', text: 'Lecția scurtă, cu întrebări simple.' },
  complet: { icon: '🚀', nume: 'Aprofundată', text: 'Lecția pe larg, cu întrebări simple și mai grele. Mai multe ⭐ și bănuți!' },
  integral: { icon: '📚', nume: 'Completă', text: 'Toată lecția de la școală, cu Fișa lecției la final. Cele mai multe ⭐ și bănuți!' },
};
// variantele pe care le are lecția aleasă (doar cele cu fișier)
const variante = () => Object.keys(NIVELURI).filter((v) => v !== 'integral' || CU_INTEGRALA);
const MINUTE = { baza: '3–4', complet: '8–10', integral: '13–15' };

const $ = (tag, props = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style') Object.assign(e.style, v);
    else e.setAttribute(k, v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
const somn = (ms) => new Promise((r) => setTimeout(r, ms));
// Profesorul citește și variantele de răspuns, una câte una; varianta citită se luminează în galben
// (pentru cei mici, care nu știu încă să citească). `viu()`: nu s-a răspuns, nu s-a trecut mai departe.
let citireVariante = 0;
async function citesteVariante(butoane, valori, viu) {
  const id = ++citireVariante;
  const inca = () => id === citireVariante && viu();
  for (let i = 0; i < butoane.length && inca(); i++) {
    const t = variantaRostita(valori[i]);
    if (!t) continue;
    if (i) await somn(180);
    if (!inca()) break;
    butoane[i].classList.add('citeste');
    await spune(t, 'B');
    butoane[i].classList.remove('citeste');
  }
  butoane.forEach((b) => b.classList.remove('citeste'));
}

// ---------- personajele ----------

const MAR = (c) => `<svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M20 11c-4-4-15-3-15 8 0 10 7 18 15 16 8 2 15-6 15-16 0-11-11-12-15-8z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M20 11q1-6 5-8" stroke="#5d4037" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M21 8q6-5 11 0q-6 3-11 0z" fill="#4caf50"/><ellipse cx="12" cy="18" rx="3" ry="5" fill="#fff" opacity=".4"/></svg>`;

const FUNDAL = FUNDAL_PAJISTE; // ecranele fără lecție (lista, „gata pe azi”)

// ---------- vocea ----------
// Doar vocile înregistrate ale personajelor (fișierele audio ale lecției) – sună la fel pe orice dispozitiv.
// Vocea browserului NU se folosește niciodată în lecții: unde nu e înregistrare, textul rămâne în balon.
let cuVoce = true;
let INREG = {}; // „cine|text” → fișier (din dosarul lecției, sau cu cale întreagă, de ex. vocile lecției De bază)
const srcVoce = (fisier) => (fisier.startsWith('/') ? fisier : DOSAR + fisier);
const player = typeof Audio === 'function' ? new Audio() : null;
// volumul (0–1), reglat din glisorul de jos; același pentru lecții și jocuri, ținut minte pe dispozitiv
const citesteVolum = () => {
  const v = parseFloat(localStorage.getItem('je:volum'));
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 1;
};
let VOLUM = citesteVolum();
// accesibilitatea pusă de părinte în aplicația familiei (o scrie aplicația în localStorage):
// scris pentru dislexie, contrast mare și voce mai lentă (toate vocile din lecție, cu aceeași înălțime)
const ACCES = Object.fromEntries(['dislexie', 'contrast', 'voce-lenta'].map((k) => [k, localStorage.getItem(`je:${k}`) === '1']));
document.documentElement.classList.toggle('scris-dislexie', ACCES.dislexie);
document.documentElement.classList.toggle('contrast-mare', ACCES.contrast);
document.documentElement.classList.toggle('voce-lenta', ACCES['voce-lenta']);
const RITM_VOCE = ACCES['voce-lenta'] ? 0.85 : 1;
/** Vocea mai lentă: se pune după fiecare `src` nou (încărcarea unui fișier nou revine la ritmul implicit). */
function ritmVoce(a) {
  if (!a) return;
  a.defaultPlaybackRate = RITM_VOCE;
  a.playbackRate = RITM_VOCE;
  a.preservesPitch = true;
  a.webkitPreservesPitch = true;
}
function spune(text, cine, laInceput, gen = 'M') {
  return new Promise((gata) => {
    const durata = (1200 + text.length * 62) / RITM_VOCE; // dacă nu e voce: cât ar dura citit (mai mult, cu vocea lentă)
    let terminat = false;
    const fin = () => !terminat && ((terminat = true), vorbireaCurenta === fin && (vorbireaCurenta = null), gata());
    vorbireaCurenta?.(); // o replică nouă o încheie pe cea de dinainte
    vorbireaCurenta = fin;
    laInceput?.();
    if (!cuVoce) return void setTimeout(fin, durata);
    const vocea = cine === 'C' ? 'C' + gen : cine;
    // întâi înregistrarea cu literele rostite românește („be”, „pe”); până se reface, cea veche
    const fisier = INREG[`${vocea}|${pronunta(text)}`] || INREG[`${vocea}|${pronuntaVeche(text)}`];
    if (fisier && player) {
      player.onended = fin;
      player.onerror = () => doarText();
      player.src = srcVoce(fisier);
      ritmVoce(player);
      player.play().catch(() => doarText());
      setTimeout(fin, durata * 2.5 + 6000);
      return;
    }
    doarText();
    // fără înregistrare: replica stă în balon cât ar dura citită
    function doarText() {
      if (!terminat) setTimeout(fin, durata);
    }
  });
}
// sunete de ascultat din lecție (de ex. instrumentele muzicale): fișiere din /audio/sunete/
const playerSunet = typeof Audio === 'function' ? new Audio() : null;
function puneVolum(v) {
  VOLUM = Math.min(1, Math.max(0, v));
  if (player) player.volume = VOLUM;
  if (playerSunet) playerSunet.volume = VOLUM;
  localStorage.setItem('je:volum', String(VOLUM));
}
puneVolum(VOLUM);
let sunetulCurent = null;
function canta(fisier) {
  return new Promise((gata) => {
    if (!playerSunet || !fisier) return gata();
    let terminat = false;
    const fin = () => !terminat && ((terminat = true), sunetulCurent === fin && (sunetulCurent = null), gata());
    sunetulCurent?.();
    sunetulCurent = fin;
    playerSunet.onended = fin;
    playerSunet.onerror = fin;
    playerSunet.src = '/audio/sunete/' + fisier;
    playerSunet.play().catch(fin);
    setTimeout(fin, 12000);
  });
}
const butonAsculta = (fisier) => $('button', { class: 'btn-alb asculta', onclick: () => (tacere(), canta(fisier)) }, '🔊 Ascultă din nou');
// oprirea vorbirii încheie și replica în curs (altfel, la „Mai departe” sau la un salt, lecția ar aștepta să treacă timpul replicii)
let vorbireaCurenta = null;
const tacere = () => {
  if (player) (player.onended = null), player.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (playerSunet) (playerSunet.onended = null), playerSunet.pause();
  vorbireaCurenta?.();
  sunetulCurent?.();
};

// ---------- pagina ----------
/** Jocul de la tablă al lecției, deschis direct la clasa și materia ei (ex. clasa pregătitoare). */
function linkJocTabla() {
  const u = LECTIE.joc || '/games/quiz-arena/';
  // deschisă din clasa învățătoarei (Modul Predare): jocul pornește în clasă, cu elevii, XP-ul și mascota
  const joc = u.match(/^\/games\/([\w-]+)\/?/)?.[1];
  if (PREDARE && CLASA && joc) return `/clasa/${CLASA}/joaca/${joc}`;
  if (LECTIE.clasa == null) return u;
  return `${u}${u.includes('?') ? '&' : '?'}clasa=${encodeURIComponent(LECTIE.clasa)}${LECTIE.materie ? `&materie=${encodeURIComponent(LECTIE.materie)}` : ''}`;
}

export async function porneste() {
  const cadru = document.getElementById('cadru');
  const scena = $('div', { class: 'scena' });
  cadru.append(scena);
  // telefonul ținut drept: scena (16:9) ar ieși cât o bandă subțire, așa că o întoarcem pe lung (90°).
  // Copilul întoarce telefonul și vede lecția de ~2 ori mai mare; cu rotirea automată pornită, ecranul trece oricum pe lat.
  const potriveste = () => {
    const W = cadru.clientWidth || innerWidth, H = cadru.clientHeight || innerHeight;
    // doar pe ecranele lungi (telefonul ținut drept), nu pe cele aproape pătrate (pliabilul deschis, tableta mică)
    const pePicioare = W <= 700 && H / W >= 1.5;
    document.body.classList.toggle('scena-rotita', pePicioare);
    scena.style.transform = pePicioare ? `rotate(90deg) scale(${Math.min(W / 900, H / 1600)})` : `scale(${Math.min(W / 1600, H / 900)})`;
  };
  // pe iPhone, la rotire, „resize” vine uneori înainte ca marginile sigure (env safe-area) să se schimbe:
  // urmărim direct cadrul și mai măsurăm o dată după ce se așază ecranul
  const repotriveste = () => { potriveste(); requestAnimationFrame(potriveste); setTimeout(potriveste, 300); };
  addEventListener('resize', repotriveste);
  addEventListener('orientationchange', repotriveste);
  visualViewport?.addEventListener('resize', repotriveste);
  if (typeof ResizeObserver === 'function') new ResizeObserver(potriveste).observe(cadru);
  potriveste();
  const q = Q;
  const id = q.get('l');
  if (COPIL) {
    INFO = await apiCopil('/lectie-animata').catch((e) => {
      // fără internet: lecția merge, iar limita de azi o socotește telefonul (contul gratuit: 10 minute pe zi)
      if (!e.status) COPIL_OFFLINE = COPIL;
      COPIL = null;
      return null;
    });
    if (INFO) TimpOffline.salveaza(COPIL, INFO);
    else if (COPIL_OFFLINE && TimpOffline.ramasOffline(COPIL_OFFLINE) === 0) return gataPeAziOffline(scena);
  }
  if (INFO && INFO.ramas === 0) return gataPeAzi(scena);
  if (INFO) avertismentTimp(INFO.ramas);
  if (!id || !LISTA.includes(id)) return alegeLectia(scena);
  MB = M = await import(`./lectii-animate/${id}.mjs`);
  ID = id;
  CU_VARIANTE = COMPLETE.includes(id) && MB.LECTIE.clasa >= 2;
  CU_INTEGRALA = CU_VARIANTE && INTEGRALE.includes(id) && MB.LECTIE.clasa === 4;
  // lecția are două variante, iar copilul n-a ales încă: întâi alegerea (în Modul Predare se alege pe ecranul de start)
  if (CU_VARIANTE && !NIVEL_CERUT && !PREDARE) return alegeNivelul(scena, MB.LECTIE);
  NIVEL = CU_INTEGRALA && NIVEL_CERUT === 'integral' ? 'integral' : CU_VARIANTE && (NIVEL_CERUT === 'complet' || NIVEL_CERUT === 'integral') ? 'complet' : 'baza';
  if (NIVEL === 'integral') M = await import(`./lectii-animate/${id}-integral.mjs`).catch(() => ((NIVEL = 'complet'), null));
  if (NIVEL === 'complet') M = await import(`./lectii-animate/${id}-complet.mjs`).catch(() => ((NIVEL = 'baza'), MB));
  ({ LECTIE, CAPITOLE, PASI } = M);
  faraNumeLitere(!!LECTIE.limba); // la limbile străine, literele se spun în limba lecției
  DOSAR = `/audio/lectii/${LECTIE.id}/`;
  PROFESOR = { nume: NUME_MASCOTA[LECTIE.mascota], img: srcMascota(LECTIE.mascota, true) };
  document.title = `${LECTIE.titlu} · sKOOLplay`;
  const generala = M.TABLA !== 'mere10';
  const vociDin = (dosar) => fetch(dosar + 'voci.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  INREG = await vociDin(DOSAR);
  // în variantele lungi, exercițiile luate din lecția De bază își păstrează vocile (din dosarul ei)
  if (NIVEL !== 'baza') {
    const dosarBaza = `/audio/lectii/${ID}/`;
    for (const [k, f] of Object.entries(await vociDin(dosarBaza))) if (!(k in INREG)) INREG[k] = dosarBaza + f;
  }
  const areInregistrari = Object.keys(INREG).length > 0;
  const trezesteVocea = () => {
    // pe telefoane, vocea pornește doar după o atingere: o „trezim” acum
    if (player && areInregistrari) (player.src = srcVoce(Object.values(INREG)[0])), (player.muted = true), player.play().then(() => (player.pause(), (player.muted = false))).catch(() => (player.muted = false));
  };
  const eticNivel = CU_VARIANTE ? ` · ${NIVELURI[NIVEL].icon} ${NIVELURI[NIVEL].nume}` : '';

  const copil = INFO
    ? { nume: INFO.copil.first_name, gen: INFO.copil.gender === 'F' ? 'F' : 'M', nivel: INFO.copil.level || 1 }
    : { nume: q.get('nume') || '', gen: q.get('gen') === 'F' ? 'F' : 'M', nivel: Number(q.get('nivel')) || 8 };
  let inceput = Date.now();
  // în Modul Predare, copilul din lecție e un coleg, iar mascota vorbește toată clasa
  const COLEG = { M: 'Matei', F: 'Ioana' };
  if (PREDARE && !copil.nume) copil.nume = COLEG[copil.gen];
  const CLASA_INTREAGA = { nume: 'copii', gen: 'P' };
  const text = (t, cine = 'C') => grupeCate5(textAfisat(t, PREDARE && cine === 'B' ? CLASA_INTREAGA : copil));
  const genRostire = (cine) => (PREDARE && cine === 'B' ? 'P' : copil.gen);

  // fundal, tablă, personaje
  scena.append($('div', { class: `fundal fundal-${LECTIE.materie}`, html: fundalMaterie(LECTIE.materie) }));
  const tabla = $('div', { class: 'tabla' });
  const cadru10 = $('div', { class: 'cadru-10' }, $('b', {}, 'cutia cu 10'));
  tabla.append(cadru10);
  const CEL = [];
  for (let i = 0; i < 10; i++) {
    const x = 34 + 6 + (i % 5) * 85, y = 30 + 6 + Math.floor(i / 5) * 86;
    const c = $('div', { class: 'celula', style: { left: x + 'px', top: y + 'px', opacity: 0 } });
    CEL.push({ x, y, el: c });
    tabla.append(c);
  }
  const mere = { r: [], g: [] };
  for (let i = 0; i < 10; i++) {
    for (const k of ['r', 'g']) {
      const m = $('div', { class: 'mar', html: MAR(k === 'r' ? '#e53935' : '#7cb342'), style: { left: '300px', top: '-120px' } });
      mere[k].push(m);
      tabla.append(m);
    }
  }
  const creta = $('div', { class: 'creta' });
  // un rând prea lung nu iese din tablă: îl micșorăm cât să încapă, iar dacă rândurile ajung prea jos, le urcăm
  const potrivesteCreta = () => {
    for (const r of creta.children) {
      r.style.fontSize = '';
      const lat = creta.clientWidth;
      if (lat && r.scrollWidth > lat) r.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(r).fontSize) * (lat / r.scrollWidth) * 0.97)}px`;
    }
    const jos = creta.offsetTop + creta.offsetHeight;
    const max = tabla.clientHeight - 12;
    if (creta.children.length && jos > max) creta.style.top = `${Math.max(12, creta.offsetTop - (jos - max))}px`;
  };
  document.fonts?.ready.then(() => potrivesteCreta());
  const regula = $('div', { class: 'regula' }, $('h3', {}, '⭐ Regula pentru „peste 10”'), $('p', {}, $('i', {}, '1'), 'Completez până la 10.'), $('p', {}, $('i', {}, '2'), 'Adaug ce a rămas.'), $('p', { style: { fontSize: '30px', color: '#2c5a40' } }, '8 + 5 → 8 + 2 = 10 → 10 + 3 = 13'));
  tabla.append(creta, regula);
  scena.append(tabla);
  // tabla generală: obiecte (emoji, imagini, cuvinte, cartonașe) care apar, se mută și clipesc
  const obiecteEl = new Map();
  function deseneazaObiecte(lista) {
    const vazute = new Set();
    lista.forEach((o, j) => {
      const k = o.k ?? String(j);
      vazute.add(k);
      let el = obiecteEl.get(k);
      if (!el) {
        el = $('div', { class: 'ob' });
        Object.assign(el.style, { left: o.x + 'px', top: o.y + 'px' });
        tabla.append(el);
        obiecteEl.set(k, el);
        void el.offsetWidth;
      }
      const sig = JSON.stringify([o.e, o.img, o.w, o.l, o.m, o.h, o.c, o.box, o.bg, o.mana]);
      if (el.dataset.sig !== sig) {
        el.dataset.sig = sig;
        // scrisul de mână (lectii-animate/scris-de-mana.mjs): mana: true = textul de mână; 'si' = de tipar și, dedesubt, de mână
        const deMana = o.mana === true;
        el.replaceChildren(...[
          o.img ? $('img', { src: o.img, alt: '', style: { width: (o.m || 90) + 'px', height: (o.h || o.m || 90) + 'px' } }) : null,
          o.e ? $('span', { class: 'e', style: { fontSize: (o.m || 72) + 'px' } }, grupeCate5(o.e)) : null,
          o.w ? $('span', { class: `w${o.box ? ' box' : ''}${deMana ? ' de-mana' : ''}${o.mana === 'si' ? ' si-mana' : ''}`, style: { fontSize: Math.round((o.m || 40) * (deMana && !o.box ? MARIME_MANA : 1)) + 'px', color: o.c || null, background: o.bg || null } },
            grupeCate5(o.w), o.mana === 'si' ? $('span', { class: 'de-mana' }, o.w) : null) : null,
          o.l ? $('small', {}, o.l) : null].filter(Boolean));
      }
      Object.assign(el.style, { left: o.x + 'px', top: o.y + 'px', transitionDelay: (o.d || 0) + 's' });
      el.className = `ob vizibil ${o.lumina ? 'pulseaza' : ''} ${o.tai ? 'taiat' : ''} ${o.cls || ''}`;
    });
    for (const [k, el] of obiecteEl) if (!vazute.has(k)) el.classList.remove('vizibil', 'pulseaza');
    requestAnimationFrame(() => despartEtichete(lista));
    document.fonts?.ready.then(() => despartEtichete(lista));
  }
  // două etichete de pe tablă care s-ar suprapune trec pe două rânduri (clasa „ingust”); măsurăm după poziția
  // finală a obiectelor (o.x, o.y), nu după cea din mijlocul animației
  function despartEtichete(lista) {
    const cu = lista.map((o, j) => ({ o, el: obiecteEl.get(o.k ?? String(j)) })).filter(({ o, el }) => o.l && el?.isConnected && !(o.cls || '').includes('ingust'));
    const cutie = ({ o, el }) => {
      const s = el.querySelector(':scope > small');
      if (!s) return null;
      const w = s.offsetWidth, sus = o.y - el.offsetHeight / 2 + s.offsetTop;
      return { st: o.x - w / 2, dr: o.x + w / 2, sus, jos: sus + s.offsetHeight };
    };
    cu.forEach(({ el }) => el.classList.remove('ingust'));
    const b = cu.map(cutie);
    for (let i = 0; i < cu.length; i++) for (let j = i + 1; j < cu.length; j++) {
      const p = b[i], q = b[j];
      if (p && q && p.st < q.dr + 6 && q.st < p.dr + 6 && p.sus < q.jos && q.sus < p.jos) cu[i].el.classList.add('ingust'), cu[j].el.classList.add('ingust');
    }
  }

  const profesor = $('div', { class: 'personaj profesor' }, $('div', { class: 'umbra' }), $('img', { src: PROFESOR.img, alt: PROFESOR.nume, draggable: 'false' }));
  const pers = $('div', { class: 'personaj copil' }, $('div', { class: 'umbra' }), $('div', { class: 'gand' }, '🤔'), $('div', { class: 'mana' }, '👋'));
  const avatarEl = $('div', { class: 'avatar-svg', style: { width: '100%', height: '100%' } });
  pers.append(avatarEl);
  scena.append(profesor, pers);
  const PERS = { B: profesor, C: pers };
  // Emoțiile animate: profesorul (mascota materiei) și colegul (Dede / Ailra), unde le avem desenate;
  // altfel rămân imaginea și avatarul de acum, cu mișcările lor.
  await incarcaEmotii();
  preincarca(LECTIE.mascota);
  const colegImg = $('img', { class: 'coleg-emotie', alt: '', draggable: 'false' });
  pers.append(colegImg);
  function emotie(cine, stare) {
    if (cine === 'B') {
      const img = profesor.querySelector('img');
      profesor.classList.toggle('cu-emotie', puneEmotie(img, LECTIE.mascota, stare));
      profesor.classList.toggle('umbra-proprie', img.src.includes('/emotii/')); // animațiile au umbra lor
      return;
    }
    const nume = colegul(copil.gen);
    const anim = !!stare && areEmotie(nume, stare);
    if (anim && !colegImg.src.endsWith(srcEmotie(nume, stare))) colegImg.src = srcEmotie(nume, stare);
    pers.classList.toggle('cu-emotie', anim);
    pers.classList.toggle('umbra-proprie', anim);
  }

  const balon = { B: $('div', { class: 'balon b-profesor' }), C: $('div', { class: 'balon b-copil' }) };
  scena.append(balon.B, balon.C);
  const intrebare = $('div', { class: 'intrebare' });
  scena.append(intrebare);

  // comenzile
  const btnPauza = $('button', { title: 'Pauză' }, '⏸');
  const btnVoce = $('button', { title: 'Vocea personajului: pornită (atinge ca s-o oprești)' }, '🗣️');
  const glisorVolum = $('input', { type: 'range', class: 'volum', min: 0, max: 100, step: 5, title: 'Volumul', 'aria-label': 'Volumul' });
  glisorVolum.value = String(Math.round(VOLUM * 100));
  glisorVolum.addEventListener('input', () => puneVolum(glisorVolum.value / 100));
  glisorVolum.addEventListener('change', () => glisorVolum.blur()); // telecomanda și săgețile rămân la lecție
  const capitole = CAPITOLE.map((n, k) => $('button', { class: 'capitol', title: `Sari la: ${n}` }, $('i'), $('span', {}, `${k + 1}.`, $('b', {}, ` ${n}`))));
  // Modul Predare: redare automată (lecția merge singură, se oprește la întrebări; învățătorul o oprește când vrea)
  // sau pas cu pas („Mai departe”). Alegerea se ține minte pe calculator.
  let automat = localStorage.getItem('je_predare_ritm') !== 'manual';
  const btnUrmator = $('button', { class: 'btn-urmator', onclick: () => (automat ? comutaPauza() : urmator()) });
  const btnRitm = $('button', { class: 'btn-ritm', onclick: () => schimbaRitmul(!automat) });
  function etichete() {
    btnUrmator.textContent = automat ? (pauza ? '▶ Continuă' : '⏸ Oprește') : 'Mai departe ▶';
    btnUrmator.title = automat ? 'Oprește / continuă (spațiu sau P)' : 'Mai departe (→, spațiu sau telecomanda)';
    btnUrmator.classList.toggle('oprit', automat && pauza);
    btnRitm.textContent = automat ? '▶️ Automat' : '👆 Pas cu pas';
    btnRitm.title = automat ? 'Lecția merge singură și se oprește la întrebări. Apăsați ca s-o conduceți pas cu pas (tasta A).' : 'Apăsați ca lecția să meargă singură (tasta A).';
  }
  function schimbaRitmul(a) {
    automat = a;
    localStorage.setItem('je_predare_ritm', a ? 'automat' : 'manual');
    if (a && laUrmator) laUrmator(); // așteptam „Mai departe”: acum mergem mai departe singuri
    etichete();
  }
  const nrPas = $('span', { class: 'nr-pas' });
  scena.append($('div', { class: `comenzi ${PREDARE ? 'predare' : ''}` },
    btnPauza,
    $('button', { title: PREDARE ? 'Înapoi (←)' : 'Repetă', onclick: () => inapoi() }, PREDARE ? '◀' : '⏮'),
    btnVoce,
    glisorVolum,
    // lecțiile cu multe capitole (Completă: ~10): pe bară, doar numărul; capitolul de acum, cu numele întreg
    $('div', { class: `capitole ${CAPITOLE.length > 7 ? 'multe' : ''}` }, capitole),
    PREDARE ? nrPas : $('span', { class: 'titlu-lectie', title: LECTIE.titlu }, `${LECTIE.icon} ${LECTIE.titlu} · ${numeClasa(LECTIE.clasa)}${eticNivel}`),
    PREDARE ? btnRitm : null,
    PREDARE ? btnUrmator : null,
    $('button', { title: 'Ecran întreg', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()).catch?.(() => {}) }, '⛶')));

  // ---------- starea tablei ----------
  const stareLa = (k) => {
    const s = { cadru: false, rosii: 0, verzi: 0, mutate: 0, lumina: null, creta: [], regula: false, obiecte: [], card: null, cretaY: null };
    for (let j = 0; j <= k; j++) Object.assign(s, PASI[j].s || {});
    return s;
  };
  let cretaAcum = [];
  function deseneazaTabla(s) {
    cadru10.classList.toggle('vizibil', s.cadru);
    CEL.forEach((c, k) => {
      c.el.style.opacity = s.cadru ? 1 : 0;
      c.el.classList.toggle('pulseaza', s.lumina === 'goale' && k >= s.rosii + s.mutate);
    });
    mere.r.forEach((m, k) => {
      const viz = k < s.rosii;
      if (viz) Object.assign(m.style, { left: CEL[k].x + 3 + 'px', top: CEL[k].y + 3 + 'px', transitionDelay: `${k * 0.12}s` });
      else Object.assign(m.style, { left: '200px', top: '-120px', transitionDelay: '0s' });
      m.classList.toggle('vizibil', viz);
      m.classList.remove('pulseaza');
    });
    mere.g.forEach((m, k) => {
      const viz = k < s.verzi;
      let poz;
      if (k < s.mutate) poz = CEL[s.rosii + k];
      else {
        const j = k - s.mutate;
        poz = { x: 482 + (j % 2) * 68, y: 36 + Math.floor(j / 2) * 72 };
      }
      if (viz) Object.assign(m.style, { left: poz.x + 3 + 'px', top: poz.y + 3 + 'px', transitionDelay: `${0.4 + k * 0.1}s` });
      else Object.assign(m.style, { left: '560px', top: '-120px', transitionDelay: '0s' });
      m.classList.toggle('vizibil', viz);
      m.classList.toggle('pulseaza', viz && s.lumina === 'ramase' && k >= s.mutate);
    });
    if (s.creta.join('|') !== cretaAcum.join('|')) {
      creta.replaceChildren(...s.creta.map((r) => $('div', { class: `${r.startsWith('!') ? 'mare' : ''} ${cretaAcum.includes(r) ? '' : 'nou'}` }, r.replace(/^!/, ''))));
      cretaAcum = s.creta;
    }
    creta.style.top = s.cretaY != null ? s.cretaY + 'px' : '';
    potrivesteCreta();
    deseneazaObiecte(s.obiecte || []);
    if (generala) {
      const sig = JSON.stringify(s.card);
      if (s.card && regula.dataset.sig !== sig) {
        regula.dataset.sig = sig;
        // card.mana: un rând scris de mână (nu se citește cu voce; div, nu p, ca să nu intre în rândurile citite)
        regula.replaceChildren($('h3', {}, s.card.titlu), ...s.card.randuri.map((r, j) => $('p', {}, $('i', {}, String(j + 1)), r)),
          ...(s.card.mana ? [$('div', { class: 'rand-mana' }, $('i', {}, '✍️'), $('span', { class: 'de-mana' }, s.card.mana.replace(/(\S) (?=\S)/g, '$1\u00a0')))] : [])); // „B b” nu se rupe pe două rânduri
        // rândurile lungi nu ies din cartonaș: micșorăm scrisul doar cât e nevoie
        // (fără animație cât măsurăm, altfel citim mărimea veche)
        const h3 = regula.querySelector('h3');
        regula.style.transition = 'none';
        regula.style.fontSize = h3.style.fontSize = regula.style.gap = '';
        for (let px = 32; regula.scrollHeight > regula.clientHeight + 1 && px >= 20; px -= 2)
          (regula.style.fontSize = `${px}px`), (h3.style.fontSize = `${px + 2}px`), (regula.style.gap = `${Math.round(px / 2.6)}px`);
        void regula.offsetHeight;
        regula.style.transition = '';
      }
      s.regula = !!s.card;
    }
    regula.classList.toggle('vizibil', s.regula);
    tabla.classList.toggle('cu-regula', s.regula);
  }

  // ---------- rularea ----------
  let i = 0;
  let rulare = 0;
  let pauza = false;
  let reia = null;
  let gataLectia = null;
  const asteaptaRularea = () => (pauza ? new Promise((r) => (reia = r)) : Promise.resolve());

  // ---------- Kooli, în colțul lecției ----------
  // La o întrebare, copilul îl atinge pe Kooli și lecția „se dă înapoi”: mai ascultă explicația de dinainte,
  // apoi revine la întrebare. La exercițiile de la final, Kooli îi spune un indiciu. Fără costuri: replicile
  // explicației sunt deja înregistrate.
  let reluare = null; // { capat, k }: după pasul `capat`, lecția sare înapoi la întrebarea k
  let laIntrebare = false;
  let indiciu = null; // la exerciții: () => textul indiciului
  let kooliASpusIndemnul = false;
  // Kooli băiat sau fată, după vocea aleasă de copil în aplicație
  const KOOLI = kooliDupaVoce(INFO?.copil?.kooli_voce || (copil.gen === 'F' ? 'F' : 'M'));
  const kooliAudio = typeof Audio === 'function' ? new Audio() : null;
  const kooliBula = $('span', { class: 'bula' });
  const kooliEl = PREDARE ? null : $('button', { class: 'kooli-lectie ascuns', title: 'Kooli: mai ascultăm o dată', onclick: () => ajutorKooli() }, $('img', { src: srcMascota(KOOLI, true), alt: 'Kooli' }), kooliBula);
  if (kooliEl) scena.append(kooliEl);
  const stareKooli = (cls, text) => {
    if (!kooliEl) return;
    kooliEl.classList.remove('intreaba', 'reia', 'vorbeste');
    if (cls) kooliEl.classList.add(cls);
    kooliEl.classList.toggle('cu-emotie', puneEmotie(kooliEl.querySelector('img'), KOOLI, { intreaba: 'curios', vorbeste: 'ganditor', reia: 'curios' }[cls] || null));
    kooliBula.textContent = text || '';
  };
  // vocea lui Kooli (aceeași ca în aplicație); fără ea, înregistrarea din lecție sau doar textul
  function vorbesteKooli(t) {
    return new Promise((gata) => {
      const dispozitiv = () => spune(t, 'C', null, copil.gen).then(gata, gata);
      if (!COPIL || !kooliAudio || !cuVoce) return cuVoce ? dispozitiv() : gata();
      let terminat = false;
      const fin = () => !terminat && ((terminat = true), gata());
      kooliAudio.onended = fin;
      kooliAudio.onerror = () => !terminat && ((terminat = true), dispozitiv());
      kooliAudio.src = `/api/familie/copii/${COPIL}/voce.mp3?r=3&t=${encodeURIComponent(t)}`;
      kooliAudio.volume = VOLUM;
      ritmVoce(kooliAudio);
      kooliAudio.play().catch(() => kooliAudio.onerror());
      setTimeout(fin, (4000 + t.length * 120) / RITM_VOCE);
    });
  }
  // pașii de explicație dinaintea întrebării k (cel mult 3, fără să treacă de începutul capitolului)
  function explicatiaDinainte(k) {
    let j = k - 1;
    while (j >= 0 && PASI[j].q) j--;
    if (j < 0) return null;
    const capat = j;
    for (let n = 0; n < 2 && j > 0 && PASI[j].cap == null && !PASI[j - 1].q; n++) j--;
    return { start: j, capat };
  }
  async function ajutorKooli() {
    if (!kooliEl || kooliEl.classList.contains('vorbeste')) return;
    sunet('clic');
    if (indiciu) {
      // exercițiile de la final: un indiciu
      const t = indiciu();
      stareKooli('vorbeste', `💡 ${t}`);
      tacere();
      citireVariante++;
      await vorbesteKooli(`Îți dau un indiciu! ${t}`);
      return indiciu && stareKooli('intreaba', `💡 ${t}`);
    }
    if (i >= PASI.length) return;
    const k = i;
    const ex = laIntrebare ? explicatiaDinainte(k) : null;
    rulare++; // oprește întrebarea / replica de acum
    tacere();
    citireVariante++;
    stareKooli('vorbeste', laIntrebare ? 'Hai să mai ascultăm o dată! 👂' : 'Mai spunem o dată! 👂');
    await vorbesteKooli(laIntrebare ? 'Hai să mai ascultăm o dată explicația, apoi răspunzi!' : 'Hai să mai ascultăm o dată!');
    if (laIntrebare && ex) {
      sari(ex.start);
      reluare = { capat: ex.capat, k };
      stareKooli('reia', '👂 Ascultăm din nou…');
    } else {
      sari(k);
      stareKooli('', '');
    }
  }
  // la prima întrebare din lecție, Kooli îi arată copilului că îl poate întreba
  function indemnKooli(viu) {
    if (!kooliEl || kooliASpusIndemnul || !viu()) return;
    kooliASpusIndemnul = true;
    vorbesteKooli('Dacă nu ești sigur, atinge-mă și mai ascultăm o dată!');
  }
  function arataCapitolul() {
    const cap = PASI.map((p, k) => [p.cap, k]).filter(([c]) => c != null);
    capitole.forEach((b, k) => {
      const start = cap[k][1], sf = cap[k + 1]?.[1] ?? PASI.length;
      const p = Math.max(0, Math.min(1, (i - start) / (sf - start)));
      b.querySelector('i').style.width = `${p * 100}%`;
      b.classList.toggle('acum', i >= start && i < sf);
    });
    nrPas.textContent = `${Math.min(i + 1, PASI.length)} / ${PASI.length}`;
  }
  function ascundeTot() {
    for (const b of Object.values(balon)) b.classList.remove('vizibil');
    intrebare.classList.remove('vizibil');
    tabla.querySelector('.urm-strat')?.remove();
    intrebare.classList.remove('urm');
    for (const p of Object.values(PERS)) p.classList.remove('vorbeste', 'arata', 'saluta', 'gandeste', 'bucuros');
    emotie('B', null);
    emotie('C', null);
  }
  async function vorbeste(cine, sablon, poza, tok) {
    const nume = cine === 'B' ? PROFESOR.nume : copil.nume || 'Eu';
    balon[cine].replaceChildren($('b', { class: 'cine' }, nume), text(sablon, cine));
    balon[cine === 'B' ? 'C' : 'B'].classList.remove('vizibil');
    balon[cine].classList.add('vizibil');
    PERS[cine].classList.remove('arata', 'saluta', 'gandeste', 'bucuros');
    void PERS[cine].offsetWidth;
    if (poza) PERS[cine].classList.add(poza);
    emotie(cine, emotieDin(poza, sablon)); // din poză sau, la „arata”, din replică (bucurie, întrebare)
    await spune(rostire(sablon, genRostire(cine)), cine, () => PERS[cine].classList.add('vorbeste'), copil.gen);
    PERS[cine].classList.remove('vorbeste');
    if (tok === rulare) await somn(450);
  }
  // Cartonașul „Ține minte”: profesorul îl citește rând cu rând, iar rândul citit se luminează
  // (pentru cei mici, care nu știu încă să citească).
  async function citesteCartonas(card, tok) {
    const randuri = [regula.querySelector('h3'), ...regula.querySelectorAll('p')];
    const texte = [card.titlu, ...card.randuri].map(randRostit);
    PERS.B.classList.add('arata');
    for (let j = 0; j < texte.length && tok === rulare; j++) {
      if (!texte[j] || !randuri[j]) continue;
      randuri[j].classList.add('citeste');
      await spune(texte[j], 'B', () => PERS.B.classList.add('vorbeste'));
      PERS.B.classList.remove('vorbeste');
      randuri[j].classList.remove('citeste');
      if (tok === rulare) await somn(250);
    }
    randuri.forEach((r) => r?.classList.remove('citeste'));
  }
  // ✍️ Pasul „urm”: profesorul scrie litera de mână pe liniatura de caiet, apoi copilul o urmărește cu degetul.
  // pas.urm = { litere: 'a' sau 'A a', bine: lauda, inca: îndemnul de a mai încerca }. Nu blochează lecția:
  // „Mai departe” e mereu acolo (pentru copilul care nu vrea și pentru Modul Predare).
  async function urmareste(pas, tok) {
    const T = tablaDeUrmarit(pas.urm.litere);
    const strat = $('div', { class: 'urm-strat' }, T.el);
    tabla.append(strat);
    await vorbeste(pas.c || 'B', pas.t, pas.poza || 'arata', tok);
    if (tok !== rulare) return;
    await T.arataCum();
    if (tok !== rulare) return;
    balon.B.classList.remove('vizibil');
    emotie('B', 'curios');
    emotie('C', 'ganditor');
    const stele = $('div', { class: 'urm-stele' });
    let incercari = 0;
    await new Promise((gata) => {
      let terminat = false;
      const fin = () => !terminat && ((terminat = true), clearInterval(veghe), gata());
      const veghe = setInterval(() => (tok !== rulare || !strat.isConnected) && fin(), 200);
      let ocupat = false;
      const cuPauza = (fn) => async () => {
        if (ocupat) return;
        ocupat = true;
        try { await fn(); } finally { ocupat = false; }
      };
      const verifica = cuPauza(async () => {
        if (!T.aScris()) return;
        const r = T.verifica();
        incercari++;
        stele.textContent = '⭐'.repeat(r.stele) + '☆'.repeat(3 - r.stele);
        const bine = r.stele >= 2;
        sunet(r.stele === 3 ? 'fanfara' : bine ? 'corect' : 'gresit');
        if (r.stele === 3) confetti(40);
        emotie('B', bine ? 'fericit' : 'ganditor');
        emotie('C', bine ? 'fericit' : 'ganditor');
        await vorbeste('B', bine ? pas.urm.bine : pas.urm.inca, bine ? 'bucuros' : 'arata', tok);
        if (bine || incercari >= 3) return fin();
        T.sterge();
        stele.textContent = '';
      });
      intrebare.replaceChildren(
        $('h2', {}, '✍️ Urmărește cu degetul: ', $('span', { class: 'de-mana' }, pas.urm.litere)),
        $('div', { class: 'urm-butoane' },
          $('button', { class: 'btn-alb', onclick: cuPauza(async () => (T.sterge(), (stele.textContent = ''), await T.arataCum())) }, '👀 Arată-mi cum'),
          $('button', { class: 'btn-alb', onclick: () => (T.sterge(), (stele.textContent = '')) }, '🧽 Șterge'),
          $('button', { class: 'urm-gata', onclick: verifica }, '✅ Gata!'),
          $('button', { class: 'btn-alb urm-sari', onclick: () => (tacere(), fin()) }, 'Mai departe ➜')),
        stele);
      intrebare.classList.add('vizibil', 'urm');
    });
    intrebare.classList.remove('vizibil', 'urm');
  }
  async function intreaba(pas, tok) {
    const { text: tq, corect, bine, rau } = pas.q;
    // la lecțiile generale, răspunsul corect nu stă mereu primul; la numere păstrăm ordinea crescătoare
    const variante = generala ? [...pas.q.var].sort(() => Math.random() - 0.5) : pas.q.var;
    balon.B.classList.remove('vizibil');
    balon.C.classList.remove('vizibil');
    pers.classList.add('gandeste');
    emotie('B', 'curios');
    emotie('C', 'ganditor');
    laIntrebare = true;
    stareKooli('intreaba', 'Nu ești sigur? Atinge-mă și mai ascultăm o dată! 👂');
    const ales = await new Promise((alege) => {
      let raspuns = false;
      const butoane = variante.map((v) => $('button', { onclick: (e) => ((raspuns = true), citireVariante++, alege({ v, b: e.currentTarget })) }, grupeCate5(String(v))));
      const viu = () => !raspuns && tok === rulare && intrebare.contains(butoane[0]);
      const citesteTot = () => spune(pas.q.rostit || tq, 'B').then(() => viu() && citesteVariante(butoane, variante, viu));
      // în Modul Predare: clasa răspunde cu voce tare, iar învățătorul poate arăta direct răspunsul
      aratRaspunsul = () => alege({ v: corect, b: butoane[variante.indexOf(corect)], aratat: true });
      const repeta = $('button', { class: 'btn-alb asculta', title: 'Ascultă întrebarea din nou', onclick: () => (tacere(), citireVariante++, citesteTot()) }, '🔊 Ascultă din nou');
      intrebare.replaceChildren(...[$('h2', {}, grupeCate5(tq)), pas.q.sunet ? butonAsculta(pas.q.sunet) : PREDARE ? null : repeta, $('div', { class: `var ${variante.some((v) => String(v).length > 4) ? 'lung' : ''}` }, butoane),
        PREDARE ? $('button', { class: 'arata-raspuns', title: 'Arată răspunsul (R)', onclick: () => aratRaspunsul() }, '👁 Arată răspunsul') : null].filter(Boolean));
      intrebare.classList.add('vizibil');
      if (pas.q.sunet) spune(pas.q.rostit || tq, 'B').then(() => viu() && canta(pas.q.sunet)).then(() => viu() && citesteVariante(butoane, variante, viu)).then(() => indemnKooli(viu));
      else citesteTot().then(() => indemnKooli(viu));
      const veghe = setInterval(() => tok !== rulare && (clearInterval(veghe), alege(null)), 200);
    });
    aratRaspunsul = null;
    laIntrebare = false;
    if (!reluare) stareKooli('', '');
    if (!ales || tok !== rulare) return;
    tacere();
    if (ales.aratat) {
      ales.b?.classList.add('bine');
      sunet('clic');
      pers.classList.remove('gandeste');
      await somn(700);
      intrebare.classList.remove('vizibil');
      return vorbeste('B', rau, 'arata', tok);
    }
    const ok = ales.v === corect;
    ales.b.classList.add(ok ? 'bine' : 'rau');
    if (!ok) [...intrebare.querySelectorAll('button')].find((b) => b.textContent === grupeCate5(String(corect)))?.classList.add('bine');
    sunet(ok ? 'corect' : 'gresit');
    if (ok) scor.lectie++;
    pers.classList.remove('gandeste');
    pers.classList.add(ok ? 'bucuros' : 'gandeste');
    // Tristețea apare doar aici: copilul a greșit la o întrebare din lecție (profesorul și colegul).
    emotie('B', ok ? 'fericit' : 'trist');
    emotie('C', ok ? 'fericit' : 'trist');
    await somn(ok ? 900 : 1700);
    intrebare.classList.remove('vizibil');
    await vorbeste('B', ok ? bine : rau, ok ? 'bucuros' : 'arata', tok);
  }
  async function executa(k, tok) {
    const pas = PASI[k];
    deseneazaTabla(stareLa(k));
    arataCapitolul();
    if (pas.cap != null) tineMinteCapitolul(pas.cap);
    if (pas.q) return intreaba(pas, tok);
    if (pas.urm) return urmareste(pas, tok);
    await vorbeste(pas.c, pas.t, pas.poza, tok);
    if (generala && pas.s?.card && tok === rulare) await citesteCartonas(pas.s.card, tok);
    if (pas.sunet && tok === rulare) {
      PERS[pas.c].classList.add('asculta');
      await canta(pas.sunet);
      PERS[pas.c].classList.remove('asculta');
      if (tok === rulare) await somn(400);
    }
  }
  async function ruleaza() {
    kooliEl?.classList.remove('ascuns');
    while (i < PASI.length) {
      await asteaptaRularea();
      const tok = ++rulare;
      ascundeTot();
      await executa(i, tok);
      if (tok !== rulare) continue; // pauză sau salt: pasul se reia de unde trebuie
      if (PREDARE && !automat) {
        // pas cu pas: învățătorul dă ritmul, așteptăm „Mai departe”
        await new Promise((r) => ((laUrmator = r), btnUrmator.classList.add('asteapta')));
        btnUrmator.classList.remove('asteapta');
        laUrmator = null;
        if (tok !== rulare) continue;
      } else if (PREDARE) {
        // automat: o clipă ca să se vadă tabla, apoi pasul următor (oprirea în pauza asta nu reia replica)
        await somn(PASI[i].q ? 400 : 700);
        if (tok !== rulare && !pauza) continue; // salt
      }
      i++;
      // Kooli a dat lecția înapoi: după explicație, revenim la întrebare
      if (reluare && i > reluare.capat) {
        i = reluare.k;
        reluare = null;
        stareKooli('', '');
      }
      // la trecerea spre un capitol nou (nu primul): pauza de mișcare, dacă e timpul (cel mult una la ~5 minute)
      if (CU_PAUZA && PASI[i]?.cap > 0 && !reluare && eTimpDePauza()) {
        await pauzaMiscare();
        ultimaPauza = Date.now();
        pauzeFacute++;
      }
    }
    arataCapitolul();
    gataLectia?.();
  }
  let laUrmator = null;
  let aratRaspunsul = null;
  let inLectie = false;

  // ---------- pauza de mișcare (doar clasa a II-a, la lecțiile lungi) ----------
  // La trecerea spre un capitol nou: un minut de mișcare. Prima pauză după cel puțin 2 minute și jumătate de lecție
  // (pe la mijlocul unei lecții lungi), următoarea abia după încă ~5 minute: chiar dacă unele capitole sunt scurte,
  // nu e pauză după fiecare. Acasă, „Continuăm” se deblochează după 20 de secunde; la clasă, imediat (decide învățătorul).
  const CLASA_COPIL = PREDARE ? LECTIE.clasa : INFO?.copil.grade ?? LECTIE.clasa;
  // doar la clasa a II-a (proprietarul: fără pauză la pregătitoare și clasa I)
  const CU_PAUZA = CLASA_COPIL === 2 && (PASI.length >= 20 || NIVEL === 'complet');
  const PAUZA_MS = 60 * 1000;
  let ultimaPauza = Date.now();
  let pauzeFacute = 0;
  const eTimpDePauza = () => Date.now() - ultimaPauza >= (pauzeFacute ? 5 : 2.5) * 60 * 1000;
  let laPauza = null; // cât e pauza pe ecran: „Continuăm” (tot ce ar duce lecția mai departe trece pe aici)
  const MISCARI = PREDARE
    ? [['🙆', 'Întindeți-vă spre cer, cât de sus puteți!'], ['🦘', '10 sărituri pe loc!'], ['🔄', 'Rotiți umerii: înainte și înapoi.'], ['🚶', 'Mergeți pe loc, cu genunchii sus!'], ['🌬️', 'Respirați adânc de 3 ori: inspirați… expirați…']]
    : [['🙆', 'Întinde-te spre cer, cât de sus poți!'], ['🦘', '10 sărituri pe loc!'], ['🔄', 'Rotește umerii: înainte și înapoi.'], ['🚶', 'Mergi pe loc, cu genunchii sus!'], ['🌬️', 'Respiră adânc de 3 ori: inspiră… expiră…']];
  function pauzaMiscare() {
    return new Promise((gata) => {
      tacere();
      ascundeTot();
      stareKooli('', '');
      const R = 70, L = 2 * Math.PI * R;
      const arc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      const fond = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      for (const [c, cls] of [[fond, 'fond'], [arc, 'arc']]) for (const [k, v] of Object.entries({ cx: 85, cy: 85, r: R, class: cls })) c.setAttribute(k, v);
      arc.setAttribute('stroke-dasharray', String(L));
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 170 170');
      svg.append(fond, arc);
      const secunde = $('span', {}, '60');
      const em = $('div', { class: 'em-miscare' });
      const txt = $('div', { class: 'txt-miscare' });
      const puncte = $('div', { class: 'puncte-miscari' }, MISCARI.map(() => $('i')));
      const btn = $('button', { class: 'btn-mare', disabled: '' }, 'Continuăm ▶');
      const nota = $('div', { class: 'nota' }, PREDARE ? 'Continuați când e gata clasa.' : 'Butonul pornește în câteva secunde. Mișcă-te cu noi! 🙂');
      const ecran = $('div', { class: 'ecran' }, $('div', { class: 'card pauza-miscare' },
        $('h1', {}, '🤸 Pauză de mișcare – 1 minut'),
        $('div', { class: 'sub' }, PREDARE ? 'Toată clasa în picioare! Facem mișcările împreună.' : 'Ridică-te de pe scaun! Facem mișcările împreună.'),
        $('div', { class: 'miscare' }, $('div', { class: 'cerc-timp' }, svg, secunde), em, txt),
        puncte, btn, nota));
      scena.append(ecran);
      const start = Date.now();
      let miscareAcum = -1;
      const pas = () => {
        const t = Date.now() - start;
        const ramas = Math.max(0, Math.ceil((PAUZA_MS - t) / 1000));
        secunde.textContent = String(ramas);
        arc.setAttribute('stroke-dashoffset', String(L * Math.min(1, t / PAUZA_MS)));
        const m = Math.min(MISCARI.length - 1, Math.floor((t / PAUZA_MS) * MISCARI.length));
        if (m !== miscareAcum) {
          miscareAcum = m;
          em.textContent = MISCARI[m][0];
          txt.textContent = MISCARI[m][1];
          puncte.querySelectorAll('i').forEach((p, j) => p.classList.toggle('acum', j <= m));
          if (m) sunet('pop');
        }
        if (btn.disabled && (PREDARE || t >= 20000)) {
          btn.disabled = false;
          nota.textContent = PREDARE ? 'Continuați când e gata clasa.' : 'Când ești gata, apasă „Continuăm”.';
        }
        if (!ramas) {
          clearInterval(ceas);
          txt.textContent = PREDARE ? 'Gata! Bravo, copii! Ne așezăm și continuăm.' : 'Gata! Bravo! Te așezi și continuăm.';
          em.textContent = '🙌';
          btn.classList.add('asteapta');
          if (miscareAcum !== MISCARI.length) (miscareAcum = MISCARI.length), sunet('stea');
        }
      };
      const ceas = setInterval(pas, 250);
      pas();
      laPauza = () => {
        if (btn.disabled) return;
        clearInterval(ceas);
        laPauza = null;
        ecran.remove();
        sunet('clic');
        gata();
      };
      btn.onclick = () => laPauza?.();
    });
  }

  // ---------- reluarea: capitolul la care a ajuns copilul (7 zile, pe copil + lecție + variantă) ----------
  const CHEIE_LOC = `je:lectie-loc:${COPIL || 0}:${ID}:${NIVEL}`;
  function tineMinteCapitolul(cap) {
    if (PREDARE) return;
    try {
      if (cap > 0) localStorage.setItem(CHEIE_LOC, JSON.stringify({ cap, scor: scor.lectie, t: Date.now() }));
    } catch {
      /* fără spațiu: lecția merge mai departe */
    }
  }
  function locSalvat() {
    try {
      const l = JSON.parse(localStorage.getItem(CHEIE_LOC) || 'null');
      if (l && l.cap > 0 && l.cap < CAPITOLE.length && Date.now() - l.t < 7 * 864e5 && PASI.some((p) => p.cap === l.cap)) return l;
      localStorage.removeItem(CHEIE_LOC);
    } catch {
      /* cheia stricată: o luăm de la început */
    }
    return null;
  }
  const uitaLocul = () => {
    try {
      localStorage.removeItem(CHEIE_LOC);
    } catch {
      /* nimic */
    }
  };

  function sari(k) {
    reluare = null;
    i = Math.max(0, Math.min(PASI.length, k));
    rulare++;
    tacere();
    laUrmator?.();
    if (pauza) comutaPauza();
  }
  // „Mai departe”: după ce s-a terminat replica, trece la pasul următor; în timpul ei, o sare
  const urmator = () => (laUrmator ? laUrmator() : sari(i + 1));
  const inapoi = () => sari(i - 1);
  function comutaPauza() {
    pauza = !pauza;
    btnPauza.textContent = pauza ? '▶' : '⏸';
    if (PREDARE) etichete();
    if (pauza) (rulare++, tacere());
    else reia?.();
  }
  btnPauza.onclick = comutaPauza;
  if (PREDARE)
    addEventListener('keydown', (e) => {
      if (!inLectie || e.target.closest?.('input, textarea')) return;
      const k = e.key;
      // pauza de mișcare: telecomanda / săgeata / spațiul o încheie; celelalte taste nu mișcă lecția pe dedesubt
      if (laPauza) {
        if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) (laPauza(), e.preventDefault());
        return;
      }
      // automat: spațiul oprește / pornește (ca la un video); săgeata și telecomanda trec tot la pasul următor
      if (k === ' ' && automat) comutaPauza();
      else if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) urmator();
      else if (['ArrowLeft', 'PageUp'].includes(k)) inapoi();
      else if (k === 'r' || k === 'R') aratRaspunsul?.();
      else if (k === 'a' || k === 'A') schimbaRitmul(!automat);
      else if (k === 'p' || k === 'P' || k === 'b' || k === '.') comutaPauza();
      else return;
      e.preventDefault();
    });
  btnVoce.onclick = () => ((cuVoce = !cuVoce), (btnVoce.textContent = cuVoce ? '🗣️' : '🔇'), (btnVoce.title = cuVoce ? 'Vocea personajului: pornită (atinge ca s-o oprești)' : 'Vocea personajului: oprită (atinge ca s-o pornești)'), cuVoce || tacere());
  capitole.forEach((b, k) => (b.onclick = () => sari(PASI.findIndex((p) => p.cap === k))));
  const scor = { lectie: 0, exercitii: 0 };
  let nrExercitii = 0;

  // ---------- ecranul de start în Modul Predare ----------
  function ecranPredare() {
    etichete();
    avatarEl.innerHTML = avatarSVG({ gender: copil.gen, level: copil.nivel });
    const alege = (opt, ales, la) => $('div', { class: 'alegeri' }, opt.map(([v, n]) => $('button', { class: v === ales ? 'ales' : '', onclick: (e) => (la(v), e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === e.currentTarget))) }, n)));
    const ecran = $('div', { class: 'ecran' }, $('div', { class: `card card-predare ${CU_VARIANTE ? 'cu-variante' : ''}` },
      $('div', { class: 'eticheta-predare' }, '🧑‍🏫 Modul Predare'),
      $('h1', {}, `${LECTIE.icon} ${LECTIE.titlu}`),
      $('div', { class: 'sub' }, `${numeClasa(LECTIE.clasa)} · ${numeMaterie(LECTIE.materie)}${eticNivel} · predă ${PROFESOR.nume}, împreună cu dumneavoastră`),
      $('ul', { class: 'pasi-predare' },
        $('li', {}, $('b', {}, 'Automat: '), 'lecția merge singură, ca un film, și se oprește la fiecare întrebare. „⏸ Oprește” (sau spațiu) când vreți să explicați ceva.'),
        $('li', {}, $('b', {}, 'Pas cu pas: '), 'după fiecare replică apăsați „Mai departe ▶”, săgeata → sau telecomanda. ← înapoi. Se schimbă oricând din bară (tasta A).'),
        $('li', {}, $('b', {}, 'La întrebări, '), 'copiii răspund cu voce tare sau vin la tablă. „👁 Arată răspunsul” (tasta R) dă explicația.'),
        $('li', {}, $('b', {}, 'La final: '), 'exerciții la tablă, apoi jocul lecției. Lecția se notează la clasă.')),
      $('div', { class: 'optiuni-predare' },
        $('div', {}, $('label', {}, 'Ritmul lecției'), alege([[true, '▶️ Automat'], [false, '👆 Pas cu pas']], automat, (v) => schimbaRitmul(v))),
        $('div', {}, $('label', {}, 'Colegul din lecție'), alege([['M', `👦 ${COLEG.M}`], ['F', `👧 ${COLEG.F}`]], copil.gen, (g) => ((copil.gen = g), (copil.nume = COLEG[g]), (avatarEl.innerHTML = avatarSVG({ gender: g, level: copil.nivel }))))),
        $('div', {}, $('label', {}, 'Vocea mascotei'), alege([[true, '🗣️ Pornită'], [false, '🔇 Citesc eu']], cuVoce, (v) => ((cuVoce = v), (btnVoce.textContent = v ? '🗣️' : '🔇')))),
        // lecțiile cu variante: De bază (scurtă), Aprofundată (pe larg) și, la clasa a IV-a, Completă (lecția întreagă);
        // se reîncarcă pagina cu varianta aleasă
        CU_VARIANTE ? $('div', {}, $('label', {}, 'Varianta lecției'), alege(variante().map((v) => [v, `${NIVELURI[v].icon} ${NIVELURI[v].nume}`]), NIVEL, (v) => v !== NIVEL && location.replace(cuNivel(v)))) : null),
      $('div', { style: { display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center' } },
        $('a', { class: 'btn-alb', href: linkLista() }, '← Alte lecții'),
        M.FISA ? $('button', { class: 'btn-alb', onclick: () => arataFisa() }, '📄 Fișa lecției') : null,
        $('button', { class: 'btn-mare', onclick: () => {
          ecran.remove();
          trezesteVocea();
          inLectie = true;
          ultimaPauza = Date.now();
          ruleaza();
        } }, '▶ Începe lecția')),
      $('div', { class: 'nota' }, areInregistrari ? '🎙️ Cu vocile personajelor · ecran întreg: ⛶ jos, în dreapta' : 'Vocile acestei lecții sunt în pregătire: deocamdată textul apare în baloane.')));
    scena.append(ecran);
  }

  // ---------- ecranul de start: copilul își vede personajul ----------
  function ecranStart() {
    const intrare = $('input', { value: copil.nume, placeholder: 'Prenumele tău', maxlength: '20' });
    const prev = $('div', { class: 'av' });
    const deseneaza = () => {
      prev.innerHTML = avatarSVG({ gender: copil.gen, level: copil.nivel });
      avatarEl.innerHTML = avatarSVG({ gender: copil.gen, level: copil.nivel });
    };
    const gen = $('div', { class: 'alegeri' }, [['M', '👦 Băiat'], ['F', '👧 Fată']].map(([g, n]) => $('button', { class: g === copil.gen ? 'ales' : '', onclick: (e) => ((copil.gen = g), e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === e.currentTarget)), deseneaza()) }, n)));
    const niv = $('div', { class: 'alegeri' }, [[1, 'Începător'], [8, 'Cavaler'], [16, 'Erou'], [20, 'Legendă']].map(([l, n]) => $('button', { class: l === copil.nivel ? 'ales' : '', onclick: (e) => ((copil.nivel = l), e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.classList.toggle('ales', b === e.currentTarget)), deseneaza()) }, n)));
    deseneaza();
    const loc = locSalvat();
    const incepe = (dela) => {
      copil.nume = intrare.value.trim().replace(/^\p{Ll}/u, (c) => c.toUpperCase());
      ecran.remove();
      inceput = ultimaPauza = Date.now();
      if (dela) {
        i = PASI.findIndex((p) => p.cap === dela.cap);
        scor.lectie = Math.max(0, Math.min(Number(dela.scor) || 0, PASI.slice(0, i).filter((p) => p.q).length));
      }
      trezesteVocea();
      ruleaza();
    };
    const ecran = $('div', { class: 'ecran' }, $('div', { class: 'card' },
      $('h1', {}, `${LECTIE.icon} ${LECTIE.titlu}`),
      $('div', { class: 'sub' }, `${numeClasa(LECTIE.clasa)} · ${numeMaterie(LECTIE.materie)} · cu ${PROFESOR.nume} · lecție animată (~${MINUTE[NIVEL] || 4} minute)${eticNivel}`),
      $('div', { class: 'previzualizare' }, prev, $('div', {}, $('label', {}, 'Cum te cheamă?'), $('div', {}, intrare), gen, $('label', {}, 'Personajul tău (crește cu nivelul):'), niv)),
      // reluarea: copilul a mai început lecția (în ultimele 7 zile) și a ajuns la un capitol
      loc
        ? $('div', { class: 'reluare-cap' }, `Continui de la capitolul „${CAPITOLE[loc.cap]}”?`,
          $('div', { class: 'reluare-btn' },
            $('button', { class: 'btn-mare', onclick: () => incepe(loc) }, '▶ Da, continui'),
            $('button', { class: 'btn-alb', onclick: () => (uitaLocul(), incepe(null)) }, '⏮ De la început')))
        : $('button', { class: 'btn-mare', onclick: () => incepe(null) }, '▶ Pornește lecția'),
      M.FISA ? $('div', {}, $('button', { class: 'btn-alb', style: { marginTop: '10px' }, onclick: () => arataFisa() }, '📄 Fișa lecției')) : null,
      $('div', { class: 'nota' }, areInregistrari ? '🎙️ Cu vocile personajelor' : 'Vocile acestei lecții sunt în pregătire: deocamdată textul apare în baloane.')));
    scena.append(ecran);
  }

  // ---------- exercițiile de după lecție ----------
  // De bază: 5 exerciții simple, amestecate. Aprofundată: 3 simple (din lecția De bază), apoi 5 din varianta
  // Aprofundată, de la ușor la greu (ordinea din lecție), fără să se repete aceeași întrebare.
  // Completă (clasa a IV-a): la fel, 3 simple, apoi 7 din lecția întreagă, de la ușor la greu.
  // `deja`: întrebările date deja; la a doua încercare se aleg întâi cele noi (dacă lecția mai are).
  function listaExercitii(deja = new Set()) {
    const amestecate = (m) => {
      try {
        return (m.exercitii?.() || []).sort(() => Math.random() - 0.5);
      } catch {
        return [];
      }
    };
    const noiIntai = (l) => [...l.filter((e) => !deja.has(String(e.q))), ...l.filter((e) => deja.has(String(e.q)))];
    if (NIVEL === 'baza') return noiIntai(amestecate(M)).slice(0, 5);
    const simple = noiIntai(amestecate(MB)).slice(0, 3);
    const luate = new Set(simple.map((e) => String(e.q)));
    let grele = [];
    try {
      grele = (M.exercitii?.() || []).filter((e) => !luate.has(String(e.q)));
    } catch {
      /* exercițiile stricate nu opresc lecția */
    }
    // câte 5 (Completă: 7), răspândite pe toată scara (ușor → greu), în ordinea din lecție
    const cate = NIVEL === 'integral' ? 7 : 5;
    if (grele.length > cate) grele = [...Array(cate).keys()].map((k) => grele[Math.round((k * (grele.length - 1)) / (cate - 1))]);
    return [...simple, ...grele];
  }
  // Răspunsurile construite: când răspunsul e un număr, cam un exercițiu din două se scrie la tastatură
  // (alternativ; primul, mereu cu variante). La pregătitoare, doar numerele de cel mult două cifre.
  const deScris = (ex) => !PREDARE && !ex.sunet && raspunsNumeric(ex.corect) && (CLASA_COPIL > 0 || normalizeaza(ex.corect).length <= 2);
  // Lauda spune ce a făcut bine copilul (nu doar „bravo”)
  const LAUDA = {
    prima: 'Corect din prima! ⭐',
    indiciu: 'Ai folosit indiciul și ai reușit! 💡',
    reparat: 'Ai reparat greșeala – așa se învață! 🔧',
    serie: 'Trei la rând! 🔥',
    scris: 'Ai scris singur răspunsul! ✍️',
  };
  // ce a făcut copilul la exerciții: pentru laudă, pentru ecranul final și pentru bănuții de efort (reparate)
  let fapte = null;
  // a2 = a doua încercare (la pregătitoare, sub 8 din 10): doar exercițiile, cu altele noi dacă există
  function exercitii(a2 = false) {
    const lista = listaExercitii(a2 && fapte ? fapte.deja : new Set());
    if (!lista.length) return final();
    fapte = { a2, inceput: Date.now(), dinPrima: 0, reparate: 0, scrise: 0, serie: 0, serieMax: 0, greseli: [], ultimul: null,
      deja: new Set([...(fapte?.deja || []), ...lista.map((e) => String(e.q))]) };
    scor.exercitii = 0;
    nrExercitii = lista.length;
    let k = 0;
    let numerice = 0;
    const rezultate = [];
    const card = $('div', { class: 'card' });
    const ecran = $('div', { class: 'ecran' }, card);
    scena.append(ecran);
    kooliEl?.classList.remove('ascuns');
    let citesteEx = () => {};
    const urmatorul = () => {
      if (k >= lista.length) return ecran.remove(), final();
      const ex = lista[k];
      const acum = k;
      const scrie = deScris(ex) && numerice++ % 2 === 1;
      const variante = scrie ? [] : [...new Set(ex.var)].sort(() => Math.random() - 0.5);
      let aDoua = false; // a greșit o dată: mai are o încercare, cu indiciul
      let cuIndiciu = false; // s-a uitat la indiciu înainte să răspundă bine
      const ajutor = $('div', { class: 'ajutor', style: { display: 'none' } }, `💡 ${ex.ajutor || ''}`);
      const arataAjutor = () => ex.ajutor && ((ajutor.style.display = 'block'), (cuIndiciu = true));
      const lauda = $('div', { class: 'lauda', role: 'status' });
      const spuneLauda = (t, inca) => ((lauda.textContent = t), lauda.classList.toggle('inca', !!inca), lauda.classList.add('vizibil'));
      const puncte = () => lista.map((_, j) => $('i', { class: rezultate[j] || '' }));
      const progres = $('div', { class: 'ex-progres' }, puncte());
      const raspunsCorect = $('div', { class: 'raspuns-corect' });
      const viu = () => acum === k && card.isConnected;
      const mergiMaiDeparte = (ms) => setTimeout(() => (delete card.dataset.gata, k++, urmatorul()), ms);
      const raspunde = (ok, buton) => {
        if (card.dataset.gata) return;
        citireVariante++;
        if (ex.sunet) tacere();
        if (ok) {
          card.dataset.gata = '1';
          buton?.classList.add('bine');
          sunet('corect');
          rezultate[k] = aDoua ? 'reparat' : 'bine';
          if (aDoua) (fapte.reparate++, (fapte.serie = 0));
          else (scor.exercitii++, fapte.dinPrima++, fapte.serie++);
          if (scrie) fapte.scrise++;
          fapte.serieMax = Math.max(fapte.serieMax, fapte.serie);
          fapte.ultimul = ex;
          progres.replaceChildren(...puncte());
          spuneLauda(aDoua ? LAUDA.reparat : cuIndiciu ? LAUDA.indiciu : scrie ? LAUDA.scris : fapte.serie >= 3 && fapte.serie % 3 === 0 ? LAUDA.serie : LAUDA.prima);
          return mergiMaiDeparte(1500);
        }
        sunet('gresit');
        fapte.serie = 0;
        if (buton) (buton.classList.add('rau'), (buton.disabled = true));
        if (!aDoua) fapte.greseli.push(ex);
        // prima greșeală: apare indiciul și mai încearcă o dată (cu două variante, a doua încercare n-ar mai fi o alegere)
        if (!aDoua && (scrie || variante.length >= 3)) {
          aDoua = true;
          const cuInd = !!ex.ajutor;
          arataAjutor();
          cuIndiciu = false; // indiciul arătat după greșeală nu e „l-ai cerut tu”
          spuneLauda(cuInd ? 'Citește indiciul și mai încearcă o dată! 💡' : 'Mai încearcă o dată! 💪', true);
          if (scrie) setTimeout(() => viu() && tast.deblocheaza(), 1200);
          return;
        }
        // a doua greșeală: răspunsul corect, cu blândețe (și indiciul), și mergem mai departe
        card.dataset.gata = '1';
        if (ex.ajutor) ajutor.style.display = 'block';
        rezultate[k] = 'rau';
        progres.replaceChildren(...puncte());
        if (scrie) raspunsCorect.textContent = `Răspunsul corect: ${grupeCate5(String(ex.corect))}`;
        else [...card.querySelectorAll('.var button')].find((x) => x.textContent === grupeCate5(String(ex.corect)))?.classList.add('bine');
        spuneLauda('Uite răspunsul corect. Data viitoare îl știi! 🙂', true);
        mergiMaiDeparte(3000);
      };
      const tast = scrie ? tastaturaNumere({ corect: ex.corect, laRaspuns: (bine) => raspunde(bine, null) }) : null;
      const intrebareEx = $('div', { class: `ex-q ${String(ex.q).length > 14 ? 'lung' : ''}` }, grupeCate5(String(ex.q)));
      const asculta = ex.sunet ? butonAsculta(ex.sunet) : $('button', { class: 'btn-alb asculta', title: 'Ascultă întrebarea din nou', onclick: () => (tacere(), citireVariante++, citesteEx()) }, '🔊 Ascultă din nou');
      const btnAjutor = ex.ajutor ? $('button', { class: 'btn-alb', style: { marginTop: '16px' }, onclick: () => arataAjutor() }, '💡 Ajutor') : null;
      card.replaceChildren(...[
        $('h1', {}, a2 ? '🔁 A doua încercare' : PREDARE ? '✏️ Exerciții la tablă' : '✏️ Exerciții de recapitulare'),
        PREDARE ? $('div', { class: 'sub' }, 'Chemați câte un copil la tablă.') : null,
        progres,
        ...(scrie
          ? [$('div', { class: 'ex-scrie' },
            $('div', { class: 'stanga' }, intrebareEx, asculta, btnAjutor, ajutor),
            $('div', {}, $('div', { class: 'eticheta-scrie' }, '✏️ Scrie răspunsul'), tast, raspunsCorect))]
          : [intrebareEx, asculta,
            $('div', { class: 'intrebare vizibil', style: { position: 'static', transform: 'none', boxShadow: 'none', minWidth: 0 } },
              $('div', { class: `var ${variante.some((v) => String(v).length > 4) ? 'lung' : ''}` }, variante.map((v) => $('button', { onclick: (e) => raspunde(v === ex.corect, e.currentTarget) }, grupeCate5(String(v)))))),
            btnAjutor, ajutor]),
        lauda,
      ].filter(Boolean));
      tast?.focus({ preventScroll: true });
      // Kooli, în colț: un indiciu, dacă exercițiul are unul
      indiciu = ex.ajutor ? () => (arataAjutor(), ex.ajutor) : null;
      stareKooli(ex.ajutor ? 'intreaba' : '', ex.ajutor ? 'Ai nevoie de ajutor? Atinge-mă! 💡' : '');
      const viuEx = () => viu() && !card.dataset.gata;
      const butEx = () => [...card.querySelectorAll('.var button')];
      citesteEx = () => spune(ex.rostit || ex.q, 'B').then(() => viuEx() && citesteVariante(butEx(), variante, viuEx));
      if (ex.sunet) spune(ex.rostit || ex.q, 'B').then(() => viuEx() && canta(ex.sunet)).then(() => viuEx() && citesteVariante(butEx(), variante, viuEx));
      else citesteEx();
    };
    urmatorul();
  }

  function finalPredare() {
    const nrLectie = PASI.filter((p) => p.q).length;
    sunet('fanfara');
    confetti(120);
    const nota = $('div', { class: 'nota' }, CLASA ? 'Se notează lecția la clasă…' : '');
    if (CLASA)
      fetch(`/api/classes/${CLASA}/lectii-predate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lectie: ID, nivel: NIVEL }) })
        .then((r) => (nota.textContent = r.ok ? '✓ Am notat lecția la clasă.' : 'Lecția nu s-a putut nota (sunteți conectat la cont?).'))
        .catch(() => (nota.textContent = 'Fără internet: lecția nu s-a putut nota acum.'));
    scena.append($('div', { class: 'ecran' }, $('div', { class: 'card' },
      $('h1', {}, 'Bravo, copii! Lecția s-a încheiat 🎉'),
      $('div', { class: 'sub' }, `${LECTIE.icon} ${LECTIE.titlu}${eticNivel} · Clasa a răspuns corect: în lecție ${scor.lectie} din ${nrLectie}, la exerciții ${scor.exercitii} din ${nrExercitii}`),
      $('div', { style: { display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '14px' } },
        $('a', { class: 'btn-mare', href: linkJocTabla(), style: { textDecoration: 'none' } }, '🎮 Jocul la tablă'),
        $('button', { class: 'btn-alb', onclick: () => location.reload() }, '🔁 Reia lecția'),
        M.FISA ? $('button', { class: 'btn-alb', onclick: () => arataFisa() }, '📄 Fișa lecției') : null,
        $('a', { class: 'btn-alb', href: linkLista() }, '📚 Altă lecție'),
        CLASA ? $('a', { class: 'btn-alb', href: `/clasa/${CLASA}` }, '🏫 Înapoi la clasă') : null),
      nota)));
  }

  // „o greșeală”, „2 greșeli”, „20 de greșeli”
  const cate = (n, unu, multe) => (n === 1 ? unu : `${n}${n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : ''} ${multe}`);
  // „Ce ai făcut bine azi”: 1–3 rânduri despre ce a făcut copilul, în locul unui „bravo” general
  function bineAzi() {
    const f = fapte;
    const r = [];
    if (f) {
      r.push(f.a2 ? 'Ai mai încercat o dată – asta înseamnă curaj! 💪' : 'Ai terminat toate exercițiile ✅');
      if (f.reparate) r.push(`Ai reparat ${cate(f.reparate, 'o greșeală', 'greșeli')} 🔧`);
      if (f.scrise) r.push(`Ai scris singur ${cate(f.scrise, 'un răspuns', 'răspunsuri')} ✍️`);
      if (f.serieMax >= 3) r.push(`Ai avut ${cate(f.serieMax, '', 'răspunsuri bune')} la rând 🔥`);
      if (f.dinPrima) r.push(`Ai răspuns din prima la ${cate(f.dinPrima, 'un exercițiu', 'exerciții')} ⭐`);
    } else r.push('Ai urmărit lecția până la capăt 🎬');
    if (!f?.a2 && scor.lectie) r.push(`Ai răspuns bine la ${cate(scor.lectie, 'o întrebare', 'întrebări')} din lecție 🧠`);
    return $('div', { class: 'bine-azi' }, $('b', {}, '🌟 Ce ai făcut bine azi'), r.slice(0, 3).map((t) => $('div', {}, t)));
  }
  // „Spune de ce”: copilul explică cuiva din familie cum a gândit (doar text, fără voce nouă)
  function spuneDeCe() {
    const ex = fapte?.ultimul;
    const q = ex ? String(ex.q).replace(/\s+/g, ' ').trim() : '';
    const r = ex ? String(ex.corect) : '';
    const t = q && q.length <= 48 && r.length <= 24
      ? `cum ai aflat că la „${q}” răspunsul este ${raspunsNumeric(r) ? r : `„${r}”`}?`
      : `ce ai învățat azi despre „${LECTIE.titlu}”?`;
    return $('div', { class: 'spune-de-ce' }, `🗣️ Explică-i cuiva din familie: ${t}`);
  }
  // „Ce să reții”: exercițiile la care a greșit, cu răspunsul corect și indiciul lor
  function ceSaRetii(lista) {
    if (!lista?.length) return null;
    return $('div', { class: 'de-retinut' }, $('b', {}, '📌 Ce să reții'),
      lista.slice(0, 3).map((ex) => $('div', { class: 'rand' }, `${grupeCate5(String(ex.q))} → `, $('strong', {}, grupeCate5(String(ex.corect))), ex.ajutor ? $('small', {}, `💡 ${ex.ajutor}`) : null)));
  }

  function final() {
    indiciu = null;
    stareKooli('', '');
    kooliEl?.classList.add('ascuns');
    emotie('B', 'fericit');
    emotie('C', 'fericit');
    if (PREDARE) return finalPredare();
    uitaLocul(); // lecția s-a terminat: data viitoare începe de la capăt
    const a2 = !!fapte?.a2;
    const nrLectie = PASI.filter((p) => p.q).length;
    // a doua încercare: se socotesc doar exercițiile reluate
    const total = a2 ? scor.exercitii : scor.lectie + scor.exercitii;
    const din = a2 ? nrExercitii : nrLectie + nrExercitii;
    const stele = total >= din - 1 ? 3 : total >= din * 0.6 ? 2 : 1;
    // pregătitoarea, acasă: lecția următoare de pe drum se deschide de la 8 răspunsuri bune din 10 (la fel pe server)
    const cuPrag = !!COPIL && INFO?.copil.grade === 0;
    const trecut = !cuPrag || Math.min(total, din) >= Math.ceil((Math.max(1, din) * 8) / 10);
    if (trecut) (sunet('fanfara'), confetti(120));
    else sunet('pop');
    // acasă: steluțele se trimit la aplicația familiei (Promisiunea și mesajul pentru părinte)
    let acasa = null;
    const secLectie = Math.round((Date.now() - (a2 ? fapte.inceput : inceput)) / 1000);
    if (COPIL_OFFLINE) TimpOffline.adauga(COPIL_OFFLINE, secLectie); // fără internet: timpul lecției intră în limita de azi
    if (COPIL) {
      acasa = $('div', { class: 'acasa-rezultat' }, 'Se adună steluțele…');
      apiCopil(`/lectie-animata/${ID}/gata`, { corecte: Math.min(total, din), total: Math.max(1, din), sec: secLectie, nivel: NIVEL, reparate: fapte?.reparate || 0 })
        .then((r) => {
          if (r.promisiune_atinsa) (sunet('fanfara'), confetti(200));
          acasa.replaceChildren(...[
            r.repetata
              ? a2 ? null : $('div', {}, 'Ai mai făcut lecția asta azi, steluțele s-au adunat deja. 🙂')
              : $('div', { class: 'plus' }, `+${r.stelute} ⭐`,
                r.banuti ? $('span', { style: { color: '#a16207', marginLeft: '18px' } }, `+${r.banuti} 💰`) : null),
            // o singură monedă vizibilă (💰): XP-ul nu se mai arată, doar nivelul nou, dacă e cazul
            r.levelUp && r.level ? $('div', {}, `🎉 Nivelul ${r.level}!`) : null,
            r.abtibild ? $('div', {}, `📒 Ai primit abțibildul ${r.abtibild.icon || ''} „${r.abtibild.name}”${r.abtibild.pagina ? `, în album la „${r.abtibild.pagina}”` : ''}!`) : null,
            r.reusita === false && r.trecuta === null ? $('div', {}, '📒 Abțibildul lecției îl primești când ai cel puțin jumătate din răspunsuri bune. Poți reface lecția oricând – poți! 💪') : null,
            r.efort ? $('div', {}, `+${r.efort} 💰 pentru ${r.efort === 1 ? 'greșeala reparată' : 'greșelile reparate'}: efortul contează! 🔧`) : null,
            !r.repetata && r.bonus ? $('div', {}, `${NIVELURI[r.nivel]?.icon || '🚀'} Ai făcut lecția ${NIVELURI[r.nivel]?.nume || 'Aprofundată'}: ${r.bonus} steluțe în plus!`) : null,
            r.promisiune ? baraPromisiune(r.promisiune, r.promisiune.adunate - r.stelute) : $('div', {}, 'Steluțele tale se adună! Roagă-ți părinții să-ți pună o promisiune. 🎁'),
          ].filter(Boolean));
        })
        .catch((e) => {
          acasa.textContent = 'Fără internet: steluțele nu s-au putut trimite acum.';
          if (!e.status) TimpOffline.adauga(COPIL, secLectie);
        });
    }
    const nume = copil.nume || 'campionule';
    const ecran = $('div', { class: 'ecran' }, $('div', { class: 'card' }, ...[
      $('h1', {}, trecut ? (a2 ? `Ai reușit, ${nume}! 🎉` : `Ai terminat lecția, ${nume}! 🎉`) : `Mai ai puțin, ${nume}! 💪`),
      $('div', { class: 'stele' }, [0, 1, 2].map((k) => $('span', { class: k < stele ? '' : 'gol' }, '⭐'))),
      $('div', { class: 'sub' }, a2
        ? `A doua încercare · La exerciții: ${scor.exercitii} din ${nrExercitii}`
        : `${CU_VARIANTE ? `${NIVELURI[NIVEL].icon} Lecția ${NIVELURI[NIVEL].nume} · ` : ''}În lecție: ${scor.lectie} din ${nrLectie} · La exerciții: ${scor.exercitii} din ${nrExercitii}`),
      trecut ? null : $('div', { class: 'prag-text' }, 'Ai nevoie de 8 răspunsuri bune din 10 ca să mergi mai departe. Mai încearcă – acum știi mai mult!'),
      (!trecut && ceSaRetii(fapte?.greseli)) || bineAzi(),
      trecut ? spuneDeCe() : null,
      acasa || $('p', { style: { fontSize: '24px', color: '#334155' } }, 'În aplicație, steluțele se adună la obiectivul pus de părinte, iar părintele primește un mesaj cu ce ai învățat.'),
      $('div', { style: { display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '10px', flexWrap: 'wrap' } }, ...(!trecut
        ? [
          // pregătitoarea, sub 8 din 10: reia doar exercițiile (altele, dacă lecția mai are)
          $('button', { class: 'btn-mare', onclick: () => (sunet('clic'), ecran.remove(), exercitii(true)) }, '🔁 A doua încercare'),
          $('a', { class: 'btn-alb', href: linkAcasa() }, '🗺️ Înapoi pe drum'),
        ]
        : [
          COPIL && APOI
            ? $('a', { class: 'btn-mare', href: `${linkAcasa()}&lectie=${encodeURIComponent(APOI)}${paramNivel()}`, style: { textDecoration: 'none' } }, '✏️ Acum exercițiile!')
            : COPIL && INFO?.copil.grade === 0
              ? $('a', { class: 'btn-mare', href: linkAcasa(), style: { textDecoration: 'none' } }, '🗺️ Mai departe pe drum') // pregătitoarea: lecția următoare e pe drum
              : COPIL
                ? $('a', { class: 'btn-mare', href: linkJoaca(), style: { textDecoration: 'none' } }, '🎮 Acum un joc!') // acasă: singur, cu un prieten sau cu mama/tata (fără echipe)
                : $('a', { class: 'btn-mare', href: linkJocTabla(), style: { textDecoration: 'none' } }, '🎮 Acum un joc!'),
          COPIL && APOI ? null : COPIL ? $('a', { class: 'btn-alb', href: linkLista() }, '📚 Altă lecție') : $('button', { class: 'btn-alb', onclick: () => location.reload() }, '🔁 Lecția din nou'),
          M.FISA ? $('button', { class: 'btn-alb', onclick: () => arataFisa() }, '📄 Fișa lecției') : null,
          COPIL && INFO?.copil.grade === 0 && !APOI ? $('a', { class: 'btn-alb', href: linkJoaca() }, '🎮 Hai la joacă') : null,
          // „nu știu ce să joc”: roata alege jocul (acasă, oricare clasă)
          COPIL && !APOI ? $('a', { class: 'btn-alb', href: `${linkJoaca()}&roata=1` }, '🎡 Roata jocurilor') : null,
          COPIL && INFO?.copil.grade !== 0 ? $('a', { class: 'btn-alb', href: linkAcasa() }, '🏠 Acasă') : null,
        ]).filter(Boolean)),
    ].filter(Boolean)));
    scena.append(ecran);
  }

  // ---------- „Fișa lecției” (varianta 📚 Completă): rezumatul pe o pagină, de citit sau de tipărit ----------
  // Ideile principale, cuvintele noi și 3 întrebări; răspunsurile, jos, la „Verifică-te”.
  function arataFisa() {
    const F = M.FISA;
    if (!F || document.querySelector('.fisa-lectiei')) return;
    const foaie = $('div', { class: 'fisa-foaie' },
      $('div', { class: 'fisa-cap' }, $('b', {}, 'sKOOLplay · Fișa lecției'), $('span', {}, `${numeClasa(LECTIE.clasa)} · ${numeMaterie(LECTIE.materie)}`)),
      $('h2', {}, `${LECTIE.icon} ${LECTIE.titlu}`),
      $('div', { class: 'fisa-nume' }, 'Numele: ______________________   Data: ____________'),
      $('h3', {}, '💡 Ce am învățat'),
      $('ul', {}, (F.idei || []).map((t) => $('li', {}, t))),
      F.cuvinte?.length ? $('h3', {}, '📖 Cuvinte noi') : null,
      F.cuvinte?.length ? $('dl', {}, F.cuvinte.flatMap((c) => [$('dt', {}, c.cuvant), $('dd', {}, c.sens)])) : null,
      $('h3', {}, '✏️ Răspunde'),
      $('ol', { class: 'fisa-intrebari' }, (F.intrebari || []).map((x) => $('li', {}, x.q, $('div', { class: 'linie' }), $('div', { class: 'linie' })))),
      $('div', { class: 'fisa-raspunsuri' }, $('b', {}, 'Verifică-te: '), (F.intrebari || []).map((x, k) => $('span', {}, `${k + 1}. ${x.r} `))));
    const strat = $('div', { class: 'fisa-lectiei' },
      $('div', { class: 'fisa-bara' },
        $('button', { class: 'btn-mare', onclick: () => window.print() }, '🖨️ Tipărește'),
        $('button', { class: 'btn-alb', onclick: () => strat.remove() }, '✕ Închide')),
      foaie);
    document.body.append(strat);
  }

  gataLectia = () => ((inLectie = false), setTimeout(() => exercitii(), 600));
  PREDARE ? ecranPredare() : ecranStart();
}

// ---------- alegerea variantei: De bază, Aprofundată și, la clasa a IV-a, Completă ----------
/** Linkul paginii de acum, cu varianta aleasă. */
function cuNivel(nivel) {
  const u = new URLSearchParams(location.search);
  u.set('nivel', nivel);
  return `?${u}`;
}
function alegeNivelul(scena, l) {
  document.title = `${l.titlu} · sKOOLplay`;
  const facuta = INFO?.niveluri?.[l.id] || 0; // 1 = De bază, 2 = Aprofundată, 3 = Completă
  const optiune = (v, extra) => $('button', { class: `nivel-opt nivel-${v}`, onclick: () => (sunet('clic'), location.replace(cuNivel(v))) },
    $('span', { class: 'ic' }, NIVELURI[v].icon),
    $('b', {}, NIVELURI[v].nume),
    $('span', { class: 'txt' }, NIVELURI[v].text),
    extra ? $('span', { class: 'gata' }, extra) : null);
  // cu trei variante (clasa a IV-a), stau pe un singur rând: pe două rânduri, cardul ieșea din ecran (sus și jos)
  scena.append($('div', { class: `fundal fundal-${l.materie}`, html: fundalMaterie(l.materie) }), $('div', { class: 'ecran' }, $('div', { class: `card card-nivel ${CU_INTEGRALA ? 'trei' : ''}` },
    $('img', { class: 'mascota-nivel', src: srcMascota(l.mascota, true), alt: NUME_MASCOTA[l.mascota] || '' }),
    $('h1', {}, `${l.icon} ${l.titlu}`),
    $('div', { class: 'sub' }, `${numeClasa(l.clasa)} · ${numeMaterie(l.materie)} · Cum vrei să faci lecția?`),
    $('div', { class: `nivel-alegeri ${CU_INTEGRALA ? 'trei' : ''}` },
      optiune('baza', facuta >= 1 ? '✓ Făcută' : null),
      optiune('complet', facuta >= 2 ? '✓ Făcută' : null),
      CU_INTEGRALA ? optiune('integral', facuta === 3 ? '✓ Făcută' : null) : null),
    $('div', { class: 'nota' }, CU_INTEGRALA ? 'Fiecare variantă le cuprinde pe cele dinaintea ei. Completă: toată lecția de la școală.' : 'Lecția Aprofundată o cuprinde și pe cea De bază.'),
    $('a', { class: 'btn-alb', href: linkLista(), style: { display: 'inline-block', marginTop: '14px' } }, '← Alte lecții'))));
}

// ---------- acasă: cu 2 minute înainte de final, o bulă prietenoasă (o dată pe zi, pe copil; nu întrerupe lecția) ----------
function avertismentTimp(ramas) {
  if (ramas == null || ramas <= 0 || !INFO?.copil) return;
  const cheie = `je:avert-timp:${INFO.copil.id}`; // aceeași cheie ca în aplicația familiei: o singură dată pe zi
  setTimeout(() => {
    const azi = new Date().toLocaleDateString('en-CA');
    try {
      if (localStorage.getItem(cheie) === azi) return;
      localStorage.setItem(cheie, azi);
    } catch {}
    const b = $('div', { role: 'status', onclick: () => b.remove(), style: { position: 'fixed', top: '14px', left: '50%', transform: 'translateX(-50%)', zIndex: 80, maxWidth: '300px', background: '#fff', border: '3px solid #ffd84d', borderRadius: '18px', padding: '12px 14px', fontWeight: 800, color: '#1e3a8a', boxShadow: '0 10px 26px rgba(0,0,0,.2)', textAlign: 'center' } },
      'Mai ai timp de vreo 2 întrebări. Termină liniștit ce ai început! ⏳');
    document.body.append(b);
    sunet('clic');
    setTimeout(() => b.remove(), 8000);
  }, Math.max(0, ramas - 120) * 1000);
}

// ---------- acasă: timpul de azi s-a terminat (limita contului sau cea pusă de părinte) ----------
function gataPeAziOffline(scena) {
  scena.append($('div', { class: 'fundal', html: FUNDAL }), $('div', { class: 'ecran' }, $('div', { class: 'card' },
    $('h1', {}, '🌙 Gata pe azi!'),
    $('div', { class: 'sub' }, 'Ai lucrat frumos azi! Ne vedem mâine 🌙'),
    $('div', { class: 'sub' }, '🗣️ Povestește-i cuiva ce ai învățat azi. 🖍️ Desenează pe o foaie ce ți-a plăcut.'),
    $('a', { class: 'btn-mare', href: `/familie?copil=${COPIL_OFFLINE}`, style: { textDecoration: 'none', display: 'inline-block', marginTop: '16px' } }, '🏠 Acasă'))));
}
function gataPeAzi(scena) {
  scena.append($('div', { class: 'fundal', html: FUNDAL }), $('div', { class: 'ecran' }, $('div', { class: 'card' },
    $('h1', {}, '🌙 Gata pe azi!'),
    $('div', { class: 'sub' }, `Ai lucrat frumos azi, ${INFO.copil.first_name}! Ne vedem mâine 🌙`),
    $('div', { class: 'sub' }, '🗣️ Povestește-i cuiva ce ai învățat azi. 🖍️ Desenează pe o foaie ce ți-a plăcut.'),
    INFO.promisiune ? baraPromisiune(INFO.promisiune) : null,
    $('a', { class: 'btn-mare', href: linkAcasa(), style: { textDecoration: 'none', display: 'inline-block', marginTop: '16px' } }, '🏠 Acasă'))));
}

// ---------- lista lecțiilor (fără ?l=) ----------
async function alegeLectia(scena) {
  document.title = `${PREDARE ? 'Modul Predare' : 'Lecții animate'} · sKOOLplay`;
  const [lectii, clasa] = await Promise.all([
    // lista scurtă (titluri.json, făcută de scripts/lectii-titluri.mjs); doar dacă lipsește, citim lecțiile una câte una
    fetch('/js/lectii-animate/titluri.json')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((l) => l.filter((x) => LISTA.includes(x.id)))
      .catch(() => Promise.all(LISTA.map((id) => import(`./lectii-animate/${id}.mjs`).then((m) => m.LECTIE))).then((l) => l.filter(Boolean))),
    PREDARE && CLASA ? fetch(`/api/classes/${CLASA}/lectii-predate`).then((r) => (r.ok ? r.json() : null)).catch(() => null) : null,
  ]);
  const predate = new Map((clasa?.predate || []).map((p) => [p.lectie, p]));
  const cand = (t) => new Date(t.replace(' ', 'T') + 'Z').toLocaleDateString('ro-RO', { day: 'numeric', month: 'short' });
  const grila = $('div', { class: 'grila-lectii' });
  // căutarea: după titlu, materie și mascotă, fără diacritice și fără majuscule; se combină cu alegerea clasei
  const simplu = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const textCautare = new Map(lectii.map((l) => [l.id, simplu(`${l.titlu} ${numeMaterie(l.materie)} ${NUME_MASCOTA[l.mascota] || ''}`)]));
  let anAles = null;
  let cautat = '';
  const nimic = $('p', { class: 'cauta-nimic', hidden: true });
  const deseneaza = (an = anAles) => {
    anAles = an;
    const cuvinte = simplu(cautat).split(/\s+/).filter(Boolean);
    const potrivite = lectii.filter((l) => (an == null || l.clasa === an) && cuvinte.every((c) => textCautare.get(l.id).includes(c)));
    nimic.hidden = potrivite.length > 0;
    nimic.textContent = an != null && lectii.some((l) => cuvinte.every((c) => textCautare.get(l.id).includes(c)))
      ? `Nicio lecție la ${numeClasa(an)}. Apasă „Toate lecțiile” ca să cauți la toate clasele.`
      : 'Nu am găsit nicio lecție. Încearcă alt cuvânt.';
    grila.replaceChildren(...potrivite.map((l) => {
      const p = predate.get(l.id);
      return $('a', { class: `lectie-card ${p ? 'predata' : ''}`, href: linkLectie(l.id) },
        $('img', { src: srcMascota(l.mascota), alt: '' }),
        $('b', {}, l.titlu),
        $('small', {}, `${numeMaterie(l.materie)} · ${numeClasa(l.clasa)} · ${NUME_MASCOTA[l.mascota]}`),
        // lecțiile cu varianta Aprofundată (🚀) și, la clasa a IV-a, Completă (📚); acasă, bifată dacă copilul a terminat-o
        COMPLETE.includes(l.id) && l.clasa >= 2 ? (() => {
          const n = INFO?.niveluri?.[l.id] || 0;
          const integ = INTEGRALE.includes(l.id) && l.clasa === 4;
          const ic = integ ? '🚀📚' : '🚀';
          return $('em', { class: `racheta ${n >= (integ ? 3 : 2) ? 'facuta' : ''}`, title: n === 3 ? 'Ai făcut lecția Completă' : n === 2 ? 'Ai făcut lecția Aprofundată' : integ ? 'Are și variantele Aprofundată și Completă' : 'Are și varianta Aprofundată' }, n >= 2 ? `${ic} ✓` : ic);
        })() : null,
        p ? $('em', { class: 'bifa', title: `Predată de ${p.ori} ${p.ori === 1 ? 'dată' : 'ori'}` }, `✓ predată ${cand(p.ultima)}`) : null);
    }));
  };
  let pauza = 0;
  const cauta = $('input', {
    type: 'search', class: 'cauta-lectii', placeholder: PREDARE ? '🔍 Căutați o lecție (titlu, materie)…' : '🔍 Caută o lecție…',
    'aria-label': 'Caută o lecție', autocomplete: 'off', enterkeyhint: 'search',
    oninput: (e) => { clearTimeout(pauza); pauza = setTimeout(() => { cautat = e.target.value; deseneaza(); }, 150); },
  });
  // în Modul Predare, la o clasă (sau acasă, pentru copil): întâi lecțiile anului lui (dacă sunt)
  const an = clasa?.clasa?.grade ?? INFO?.copil.grade;
  const areAn = an != null && lectii.some((l) => l.clasa === an);
  let filtre = null;
  if (areAn) {
    const b = (eticheta, v) => $('button', { class: v === an ? 'ales' : '', onclick: (e) => (deseneaza(v), filtre.querySelectorAll('button').forEach((x) => x.classList.toggle('ales', x === e.currentTarget))) }, eticheta);
    filtre = $('div', { class: 'alegeri filtre-lectii' }, b(`${numeClasa(an)} (clasa ${PREDARE ? 'dumneavoastră' : 'ta'})`, an), b('Toate lecțiile', null));
  }
  deseneaza(areAn ? an : null);
  scena.append($('div', { class: 'fundal', html: FUNDAL }), $('div', { class: 'ecran lista-lectii' }, $('div', { class: 'card' },
    PREDARE ? $('div', { class: 'eticheta-predare' }, '🧑‍🏫 Modul Predare') : null,
    INFO ? $('a', { class: 'btn-alb inapoi-acasa', href: linkAcasa() }, '← Acasă') : null,
    $('h1', {}, PREDARE ? `🎬 Lecții la tablă${clasa ? ` · ${clasa.clasa.name}` : ''}` : '🎬 Lecții animate'),
    $('div', { class: 'sub' }, PREDARE ? 'Alegeți lecția. O predați la tablă împreună cu mascota materiei, în ritmul dumneavoastră.' : INFO ? `Alege o lecție, ${INFO.copil.first_name}! Fiecare materie are profesorul ei.` : 'Alege o lecție. Fiecare materie are profesorul ei.'),
    INFO?.promisiune ? baraPromisiune(INFO.promisiune) : null,
    cauta,
    filtre,
    nimic,
    grila)));
}

porneste();

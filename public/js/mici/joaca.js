// 🎪 Joacă (Acasă 3–6 ani): 7 jocuri noi, fără citit (docs/analiza-piata/jocuri-3-6.md, propunerile #4–#9):
// 🧩 Puzzle-ul care sună, 🌑 Umbra cui e?, 🃏 Perechi cu sunet, 🥁 Orchestra, 🐸 Mișcă-te ca…, 🗿 Statuile, 🔍 Misiuni prin casă.
// Ca în celelalte jocuri ale celor mici: Kooli spune doar propoziții înregistrate, la reușită un ton vesel și o laudă,
// la greșeală nimic care sună a greșeală (doar „Mai încearcă!” și, după 2 încercări, un indiciu). Fără cronometru,
// fără bănuți, fără serii de zile, fără oferte. Datele și greutatea după vârstă: joaca-date.mjs.
// La 🔍 Misiuni, cât timp copilul caută prin casă, minutele zilei nu curg (o.pauzaMinute).
// Pe ▶ drumul zilei (o.inDrum): jocul se deschide direct, iar la final ➡️ duce la pasul următor (în loc de 🎪);
// 🥁 Orchestra se deschide la 🎼 cântecele de urmat.
import { h } from '../ui.js';
import { SPUNE, LAUDE, NUMERE } from './date.mjs';
import {
  SPUNE_JOACA as SJ, JOCURI_JOACA, PUZZLE_POZE, SCENE, piesePuzzle, amestecaPiese, toleranta,
  intrebareUmbra, cartiPerechi, impartePerechi, INSTRUMENTE, setariEcou, ritm, rundaMiscari, setariStatui, misiuniAzi,
  CANTECE, cantecPeVarsta,
} from './joaca-date.mjs';
import { spune, sunet, ton, opreste } from './voce.js';

let laudaRand = 0;
const lauda = () => LAUDE[laudaRand++ % LAUDE.length];
const amesteca = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const pauza = (ms) => new Promise((ok) => setTimeout(ok, ms));
const emo = (e, cls = '') => h('span', { class: `m-emo ${cls}` }, e);

// ------------------------------------------------------------------ sunetele generate (WebAudio) și instrumentele
let AC = null;
function ctx() {
  AC ||= new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume().catch(() => {});
  return AC;
}
const buffere = new Map();
function incarcaSunet(url) {
  if (!buffere.has(url)) {
    buffere.set(url, fetch(url).then((r) => r.arrayBuffer())
      .then((b) => new Promise((ok, nu) => ctx().decodeAudioData(b, ok, nu))).catch(() => (buffere.delete(url), null)));
  }
  return buffere.get(url);
}
function zgomot(c, sec) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * sec), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
function nota(c, iesire, frecventa, t, durata, { tip = 'triangle', volum = 0.5 } = {}) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = tip;
  o.frequency.setValueAtTime(frecventa, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volum, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  o.connect(g).connect(iesire);
  o.start(t);
  o.stop(t + durata + 0.05);
}
function fosnet(c, iesire, t, durata, { filtru = 'bandpass', f = 5000, volum = 0.5 } = {}) {
  const s = c.createBufferSource();
  s.buffer = zgomot(c, durata + 0.05);
  const fl = c.createBiquadFilter();
  fl.type = filtru;
  fl.frequency.value = f;
  const g = c.createGain();
  g.gain.setValueAtTime(volum, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  s.connect(fl).connect(g).connect(iesire);
  s.start(t);
}
function tobaMica(c, iesire, t, volum = 0.6) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(50, t + 0.18);
  g.gain.setValueAtTime(volum, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  o.connect(g).connect(iesire);
  o.start(t);
  o.stop(t + 0.25);
}
/** Un instrument: sunetul lui înregistrat (scurtat, ca să se poată bate repede) sau unul generat. */
async function canta(instr, lung = 1.2) {
  try {
    const c = ctx();
    if (instr.generat === 'maracas') {
      const t = c.currentTime;
      fosnet(c, c.destination, t, 0.09, { f: 6000, volum: 0.7 });
      fosnet(c, c.destination, t + 0.11, 0.07, { f: 7000, volum: 0.5 });
      return;
    }
    if (instr.generat === 'tamburina') {
      const t = c.currentTime;
      tobaMica(c, c.destination, t, 0.35);
      fosnet(c, c.destination, t, 0.35, { filtru: 'highpass', f: 7000, volum: 0.45 });
      for (const [k, f] of [[0, 3200], [0.03, 4100], [0.06, 3700]]) nota(c, c.destination, f, t + k, 0.25, { tip: 'square', volum: 0.04 });
      return;
    }
    const b = await incarcaSunet(instr.sunet);
    if (!b) return;
    const s = c.createBufferSource();
    s.buffer = b;
    const g = c.createGain();
    const t = c.currentTime;
    g.gain.setValueAtTime(0.9, t);
    g.gain.setTargetAtTime(0.0001, t + lung, 0.12);
    s.connect(g).connect(c.destination);
    s.start(t);
    s.stop(t + lung + 0.7);
  } catch { /* fără sunet: nu e grav */ }
}
const MELODII = [
  [523, 659, 784, 659, 587, 523, 587, 659, 523, 659, 784, 880, 784, 659, 587, 523],
  [392, 440, 523, 440, 392, 330, 392, 440, 523, 587, 659, 587, 523, 440, 392, 392],
  [659, 587, 523, 587, 659, 659, 659, 0, 587, 587, 587, 0, 659, 784, 784, 0],
];
/**
 * Muzica generată (pentru 🗿 Statuile și toba de fundal la 🐸 Mișcă-te): o buclă veselă care se oprește brusc la .opreste().
 * Se oprește singură când elementul `loc` nu mai e pe pagină (copilul a ieșit din joc).
 */
function muzica(loc, { tempo = 120, melodie = MELODII[0], volum = 0.16 } = {}) {
  const c = ctx();
  const master = c.createGain();
  master.gain.value = volum;
  master.connect(c.destination);
  const pasSec = 60 / tempo / 2;
  let pas = 0;
  let urm = c.currentTime + 0.06;
  let pornita = true;
  const bucla = setInterval(() => {
    if (!loc.isConnected) return gata.opreste();
    while (urm < c.currentTime + 0.25) {
      const f = melodie ? melodie[pas % melodie.length] : 0;
      if (f) nota(c, master, f, urm, pasSec * 1.6, { volum: 0.5 });
      if (pas % 2 === 0) tobaMica(c, master, urm, melodie ? 0.7 : 0.9);
      else if (melodie) fosnet(c, master, urm, 0.05, { filtru: 'highpass', f: 8000, volum: 0.25 });
      if (melodie && pas % 4 === 0) nota(c, master, f ? f / 4 : 131, urm, pasSec * 3, { tip: 'sine', volum: 0.6 });
      pas++;
      urm += pasSec;
    }
  }, 60);
  const gata = {
    opreste() {
      if (!pornita) return;
      pornita = false;
      clearInterval(bucla);
      try {
        master.gain.cancelScheduledValues(c.currentTime);
        master.gain.setValueAtTime(master.gain.value, c.currentTime);
        master.gain.linearRampToValueAtTime(0, c.currentTime + 0.04);
      } catch { /* nimic */ }
      setTimeout(() => master.disconnect(), 600);
    },
  };
  return gata;
}

// ------------------------------------------------------------------ bucăți comune
/** Desenul unui instrument: emoji sau un desen SVG simplu (xilofonul, maracasul, tamburina nu au emoji peste tot). */
function desenInstrument(x) {
  if (x.emoji) return emo(x.emoji);
  const s = {
    xilofon: '<rect x="8" y="62" width="84" height="8" rx="4" fill="#8d6e63"/><rect x="12" y="20" width="12" height="46" rx="4" fill="#e5383b"/><rect x="28" y="25" width="12" height="40" rx="4" fill="#fb8500"/><rect x="44" y="30" width="12" height="34" rx="4" fill="#ffcf0a"/><rect x="60" y="35" width="12" height="28" rx="4" fill="#2f9e44"/><rect x="76" y="40" width="12" height="22" rx="4" fill="#1f5fd1"/><line x1="70" y1="88" x2="90" y2="70" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="69" r="5" fill="#e5383b"/>',
    maracas: '<rect x="27" y="52" width="8" height="38" rx="4" fill="#8d6e63" transform="rotate(-18 31 70)"/><ellipse cx="38" cy="36" rx="17" ry="22" fill="#e5383b" transform="rotate(-18 38 36)"/><rect x="62" y="52" width="8" height="38" rx="4" fill="#8d6e63" transform="rotate(18 66 70)"/><ellipse cx="62" cy="36" rx="17" ry="22" fill="#ffcf0a" transform="rotate(18 62 36)"/><circle cx="34" cy="30" r="3" fill="#fff"/><circle cx="64" cy="28" r="3" fill="#fff"/>',
    tamburina: '<circle cx="50" cy="50" r="38" fill="#ffe0b2" stroke="#e5383b" stroke-width="9"/><g fill="#ffcf0a" stroke="#b8860b" stroke-width="2"><circle cx="50" cy="12" r="6"/><circle cx="88" cy="50" r="6"/><circle cx="50" cy="88" r="6"/><circle cx="12" cy="50" r="6"/></g>',
  }[x.desen];
  const el = h('span', { class: 'm-forma' });
  el.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">${s}</svg>`;
  return el;
}
function formaSvg(id, culoare = '#ff8c42') {
  const s = { cerc: '<circle cx="50" cy="50" r="42"/>', triunghi: '<polygon points="50,8 94,90 6,90"/>', patrat: '<rect x="10" y="10" width="80" height="80" rx="6"/>' }[id];
  const el = h('span', { class: 'm-forma mare' });
  el.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="${culoare}" aria-hidden="true">${s}</svg>`;
  return el;
}
/** Stele și confetti care zboară peste un element, la final (fără sunet de „câștigat”, doar bucurie). */
function confetti(peste) {
  const strat = h('div', { class: 'm-confetti', 'aria-hidden': 'true' });
  for (let i = 0; i < 14; i++) {
    strat.append(h('span', { style: { left: `${5 + Math.random() * 90}%`, animationDelay: `${Math.random() * 0.6}s`, '--r': `${Math.round(Math.random() * 360)}deg` } }, ['🌟', '✨', '🎉', '⭐', '💛'][i % 5]));
  }
  peste.append(strat);
  setTimeout(() => strat.remove(), 3200);
}
/** Finalul unui joc: o laudă și două butoane mari, 🔁 încă o dată și 🎪 înapoi la jocuri. */
function finalJoc(loc, o, reia, mare = '🌟') {
  opreste();
  terminat(o);
  o.bucurie?.(true);
  const f = h('div', { class: 'm-final' },
    h('div', { class: 'm-mare stele' }, mare),
    h('div', { class: 'm-rand' },
      o.maiPoate() ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încă o dată', onclick: () => (ton('atinge'), reia()) }, '🔁') : null,
      butonInapoi(o)));
  loc.replaceChildren(f);
  confetti(f);
  spune(SPUNE.felicitari);
}
/** Butonul verde de la final: 🎪 înapoi la jocuri sau, pe drumul zilei, ➡️ mai departe. */
const butonInapoi = (o) => h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': o.inDrum ? 'Mai departe' : 'Înapoi la jocuri', onclick: () => (ton('atinge'), o.laFinal()) }, o.inDrum ? '➡️' : '🎪');
/** 🌼 Un joc terminat intră în jurnalul zilei (de acolo vin lucrurile noi din Poieniță și rezumatul pentru părinte). */
function terminat(o) {
  o.facut?.('joaca', o.joc || '', JOCURI_JOACA.find((j) => j.id === o.joc)?.eticheta || '');
}
const pasi = (n, i) => h('div', { class: 'm-pasi' }, ...Array.from({ length: n }, (_, k) => h('span', { class: k < i ? 'facut' : k === i ? 'acum' : '' })));
function butonProiector() {
  return h('button', {
    class: 'm-btn m-proiector-btn', type: 'button', 'aria-label': 'Pe proiector (ecran mare)',
    onclick: () => {
      ton('atinge');
      const da = document.body.classList.toggle('m-proiector');
      try {
        if (da) document.documentElement.requestFullscreen?.()?.catch?.(() => {});
        else if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {});
      } catch { /* fără ecran complet: rămâne doar mărit */ }
    },
  }, '🖥️');
}

// ------------------------------------------------------------------ meniul 🎪 Joacă
// 🤔 Ghicitori (public/js/ghicitori/mici.mjs): al optulea joc, încărcat abia când copilul îl deschide
const ghicitori = (zona, x) => import('../ghicitori/mici.mjs').then((m) => m.ghicitoriMici(zona, x));
const JOCURI = { puzzle, umbra, perechi, orchestra, miscare, statui, misiuni, ghicitori };
export function joacaEcran(loc, o) {
  const meniu = () => {
    opreste();
    document.body.classList.remove('m-proiector');
    loc.classList.remove('lat');
    o.urechea(() => spune(SJ.ceEAsta));
    loc.replaceChildren(h('nav', { class: 'm-joaca' }, ...JOCURI_JOACA.map((j) => h('button', {
      class: `m-joc-joaca j-${j.id}`, type: 'button', 'aria-label': j.eticheta, style: { background: j.culoare }, onclick: () => porneste(j.id),
    }, j.ic)),
    h('button', { class: 'm-joc-joaca j-ghicitori', type: 'button', 'aria-label': 'Ghicitori', style: { background: '#fff3c4' }, onclick: () => porneste('ghicitori') }, '🤔')));
  };
  const porneste = (id) => {
    ton('atinge');
    if (!o.maiPoate()) return o.laFinal();
    const zona = h('div', { class: 'm-zona-joc' });
    loc.replaceChildren(zona);
    JOCURI[id](zona, { ...o, joc: id, laFinal: o.inDrum ? o.laFinal : meniu });
    import('../tutorial.mjs').then((T) => T.intro(`mici-joaca-${id}`)).catch(() => {}); // ❓ prima dată: prezentarea jocului
  };
  if (o.deschide && JOCURI[o.deschide]) porneste(o.deschide);
  else meniu();
}

// ------------------------------------------------------------------ 🧩 Puzzle-ul care sună
const imagini = new Map();
const incarcaImg = (src) => {
  if (!imagini.has(src)) {
    imagini.set(src, new Promise((ok, nu) => {
      const im = new Image();
      im.onload = () => ok(im);
      im.onerror = () => (imagini.delete(src), nu(new Error('imagine')));
      im.src = src;
    }));
  }
  return imagini.get(src);
};
const FONT_EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function deseneazaScena(x, S, p) {
  const sc = SCENE[p.scena] || SCENE.ferma;
  const g = x.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, sc.cer[0]);
  g.addColorStop(1, sc.cer[1]);
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  x.fillStyle = sc.jos;
  x.beginPath();
  x.moveTo(0, S * 0.7);
  x.quadraticCurveTo(S * 0.5, S * 0.58, S, S * 0.7);
  x.lineTo(S, S);
  x.lineTo(0, S);
  x.fill();
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const [soare, stanga, dreapta] = sc.decor;
  x.font = `${Math.round(S * 0.16)}px ${FONT_EMOJI}`;
  x.fillText(soare, S * 0.84, S * 0.15);
  x.font = `${Math.round(S * 0.22)}px ${FONT_EMOJI}`;
  x.fillText(stanga, S * 0.14, S * 0.6);
  x.font = `${Math.round(S * 0.12)}px ${FONT_EMOJI}`;
  x.fillText(dreapta, S * 0.86, S * 0.82);
  x.font = `${Math.round(S * 0.42)}px ${FONT_EMOJI}`;
  x.fillText(p.emoji, S * 0.52, S * 0.6);
}
/** Poza întreagă, pătrată, într-un canvas de S×S pixeli (pictura copilului sau poza din Muzeu: decupată la mijloc). */
async function canvasPoza(p, S) {
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');
  if (p.img) {
    const im = await incarcaImg(p.img);
    const l = Math.min(im.naturalWidth, im.naturalHeight);
    x.fillStyle = '#fff';
    x.fillRect(0, 0, S, S);
    x.drawImage(im, (im.naturalWidth - l) / 2, (im.naturalHeight - l) / 2, l, l, 0, 0, S, S);
  } else deseneazaScena(x, S, p);
  return c;
}

async function puzzle(loc, o) {
  let desene = [];
  try {
    desene = ((await o.api(`/copii/${o.copil}/desene`)).desene || []).filter((d) => d.acasa).slice(0, 4);
  } catch { /* fără picturi: rămân pozele noastre */ }
  if (!loc.isConnected) return;
  const aleCopilului = desene.map((d) => ({ id: `desen-${d.id}`, img: `/api/familie/copii/${o.copil}/desene/${d.id}/imagine`, alCopilului: true }));

  const alege = () => {
    opreste();
    loc.closest('.m-loc')?.classList.remove('lat');
    const lista = [...aleCopilului, ...amesteca(PUZZLE_POZE).slice(0, aleCopilului.length ? 8 : 9)];
    o.urechea(() => spune(SJ.ceEAsta));
    loc.replaceChildren(h('div', { class: 'm-grila m-puzzle-alege' }, ...lista.map((p) => {
      const b = h('button', { class: `m-card-animal ${p.alCopilului ? 'al-meu' : ''}`, type: 'button', 'aria-label': p.alCopilului ? 'Pictura mea' : (p.nume || 'poza') });
      if (p.img) b.append(h('img', { src: p.mic || p.img, alt: '', loading: 'lazy', draggable: 'false' }));
      else canvasPoza(p, 240).then((c) => b.append(c)).catch(() => b.append(emo(p.emoji)));
      if (p.alCopilului) b.append(h('span', { class: 'm-eticheta-mea', 'aria-hidden': 'true' }, '🖼️'));
      b.onclick = () => (ton('atinge'), joaca(p));
      return b;
    })));
  };

  async function joaca(p) {
    opreste();
    const { col, rand, n, fantoma } = piesePuzzle(o.varsta);
    const lat = innerWidth > innerHeight && innerWidth >= 700;
    loc.closest('.m-loc')?.classList.toggle('lat', lat); // pe ecran lat, tabla și tava stau una lângă alta
    const W = lat ? Math.min(innerWidth - 24, 1000) : Math.min(innerWidth - 24, 760);
    const S = Math.round(Math.max(220, Math.min(520, lat ? Math.min(innerHeight - 210, (W - 16) * 0.55) : Math.min(W - 12, (innerHeight - 230) * 0.56))));
    const dpr = Math.min(2, devicePixelRatio || 1);
    loc.replaceChildren(h('div', { class: 'm-incarca' }, '🧩'));
    let sursa;
    try {
      sursa = await canvasPoza(p, Math.round(S * dpr));
    } catch {
      return alege();
    }
    if (!loc.isConnected) return;
    const tw = S / col;
    const th = S / rand;
    const tabla = h('div', { class: 'm-tabla', style: { width: `${S}px`, height: `${S}px`, '--col': col, '--rand': rand } });
    if (fantoma) {
      const f = h('canvas', { class: 'm-fantoma', width: sursa.width, height: sursa.height, style: { opacity: fantoma } });
      f.getContext('2d').drawImage(sursa, 0, 0);
      tabla.append(f);
    }
    for (let i = 0; i < n; i++) tabla.append(h('div', { class: 'm-loc-piesa', style: { left: `${(i % col) * tw}px`, top: `${Math.floor(i / col) * th}px`, width: `${tw}px`, height: `${th}px` } }));
    // piesele din tavă: cât de mari pot fi ca să încapă toate (lângă tablă pe ecran lat, sub ea pe telefon)
    const locTava = lat ? [W - S - 20, S] : [W, Math.max(140, innerHeight - S - 250)];
    let scara = 0.45;
    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c);
      scara = Math.max(scara, Math.min((locTava[0] - (c - 1) * 10) / (c * tw), (locTava[1] - (r - 1) * 10) / (r * th)));
    }
    scara = Math.min(0.9, scara);
    const tava = h('div', { class: 'm-tava', style: { '--pw': `${tw * scara}px`, '--ph': `${th * scara}px` } });
    let puse = 0;
    let aleasa = null;
    const sw = sursa.width / col;
    const sh = sursa.height / rand;
    const piese = amestecaPiese(n).map((i) => {
      const c = h('canvas', { class: 'm-piesa', width: Math.round(sw), height: Math.round(sh), 'aria-label': 'piesă' });
      c.getContext('2d').drawImage(sursa, (i % col) * sw, Math.floor(i / col) * sh, sw, sh, 0, 0, Math.round(sw), Math.round(sh));
      c.dataset.i = i;
      return c;
    });
    const pune = (c) => {
      const i = Number(c.dataset.i);
      c.classList.remove('trag', 'aleasa');
      c.classList.add('pusa');
      c.removeAttribute('style');
      Object.assign(c.style, { left: `${(i % col) * tw}px`, top: `${Math.floor(i / col) * th}px`, width: `${tw}px`, height: `${th}px` });
      tabla.append(c);
      aleasa = null;
      ton('atinge');
      puse++;
      if (puse === n) gata();
    };
    const inapoi = (c) => {
      c.classList.remove('trag');
      c.removeAttribute('style');
      c.classList.add('inapoi');
      setTimeout(() => c.classList.remove('inapoi'), 450);
    };
    const locSub = (x, y) => {
      const r = tabla.getBoundingClientRect();
      if (x < r.left || y < r.top || x > r.right || y > r.bottom) return null;
      const cx = (x - r.left) / (r.width / S);
      const cy = (y - r.top) / (r.height / S);
      return { cx, cy, slot: Math.min(rand - 1, Math.floor(cy / th)) * col + Math.min(col - 1, Math.floor(cx / tw)) };
    };
    const aproape = (c, x, y) => {
      const l = locSub(x, y);
      if (!l) return false;
      const i = Number(c.dataset.i);
      const dx = l.cx - ((i % col) + 0.5) * tw;
      const dy = l.cy - (Math.floor(i / col) + 0.5) * th;
      return Math.hypot(dx, dy) < toleranta(o.varsta) * Math.min(tw, th) || l.slot === i;
    };
    for (const c of piese) {
      c.addEventListener('pointerdown', (e) => {
        if (c.classList.contains('pusa')) return;
        e.preventDefault();
        try { c.setPointerCapture(e.pointerId); } catch { /* nimic */ }
        const r = tabla.getBoundingClientRect();
        const k = r.width / S;
        const w = tw * k;
        const hh = th * k;
        const start = [e.clientX, e.clientY];
        let mutat = false;
        const muta = (ev) => {
          if (!mutat && Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) < 8) return;
          if (!mutat) {
            mutat = true;
            c.classList.add('trag');
            c.classList.remove('aleasa');
            Object.assign(c.style, { width: `${w}px`, height: `${hh}px` });
          }
          Object.assign(c.style, { left: `${ev.clientX - w / 2}px`, top: `${ev.clientY - hh / 2}px` });
        };
        const lasa = (ev) => {
          c.removeEventListener('pointermove', muta);
          c.removeEventListener('pointerup', lasa);
          c.removeEventListener('pointercancel', lasa);
          if (!mutat) { // o atingere: piesa se alege, apoi se atinge locul ei pe tablă
            tava.querySelectorAll('.aleasa').forEach((x) => x !== c && x.classList.remove('aleasa'));
            aleasa = c.classList.toggle('aleasa') ? c : null;
            ton('atinge');
            return;
          }
          if (ev.type === 'pointerup' && aproape(c, ev.clientX, ev.clientY)) pune(c);
          else inapoi(c);
        };
        c.addEventListener('pointermove', muta);
        c.addEventListener('pointerup', lasa);
        c.addEventListener('pointercancel', lasa);
      });
    }
    tabla.addEventListener('click', (e) => {
      if (!aleasa) return;
      const l = locSub(e.clientX, e.clientY);
      if (l && l.slot === Number(aleasa.dataset.i)) pune(aleasa);
      else if (l) { // alt loc: piesa se clatină puțin (fără sunet de greșeală)
        const c = aleasa;
        c.classList.add('clatina');
        setTimeout(() => c.classList.remove('clatina'), 500);
      }
    });
    tava.append(...piese);
    const urechea = () => (p.sunet ? sunet(p.sunet) : spune(SPUNE.ceFrumos));
    o.urechea(urechea);
    const butoane = h('div', { class: 'm-rand m-puzzle-butoane' });
    const cadru = h('div', { class: `m-puzzle ${lat ? 'lat' : ''}` }, tabla, tava);
    loc.replaceChildren(cadru, butoane);

    async function gata() {
      cadru.classList.remove('lat');
      tava.remove();
      tabla.classList.add('gata');
      ton('bine');
      terminat(o);
      o.bucurie?.(true);
      confetti(tabla);
      await pauza(500);
      if (!loc.isConnected) return;
      if (p.alCopilului) await spune(SJ.uau, SPUNE.ceFrumos);
      else if ((await spune(p.nume || SJ.uau, lauda())) && p.sunet) await sunet(p.sunet);
      if (!loc.isConnected) return;
      butoane.replaceChildren(
        o.maiPoate() ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Încă un puzzle', onclick: () => (ton('atinge'), alege()) }, '🧩') : null,
        butonInapoi(o),
      );
    }
  }
  alege();
}

// ------------------------------------------------------------------ 🌑 Umbra cui e?
function umbra(loc, o, N = o.inDrum ? 3 : 5) {
  let i = 0;
  const urmatoarea = async () => {
    if (!loc.isConnected) return;
    if (i >= N || !o.maiPoate()) return finalJoc(loc, o, () => ((i = 0), urmatoarea()), '🌑🌟');
    const q = intrebareUmbra(o.varsta);
    let greseli = 0;
    let rezolvat = false;
    const silueta = emo(q.tinta.emoji, `m-silueta ${q.intoarsa ? 'intoarsa' : ''}`);
    const butoane = q.variante.map((v) => {
      const b = h('button', { class: 'm-varianta', type: 'button', 'aria-label': v.nume }, emo(v.emoji));
      b.onclick = async () => {
        if (rezolvat || b.disabled) return;
        if (v === q.tinta) {
          rezolvat = true;
          silueta.classList.add('colorata');
          b.classList.add('bine');
          butoane.forEach((x) => x !== b && x.classList.add('stins'));
          ton('bine');
          o.bucurie?.();
          await spune(v.nume, lauda());
          setTimeout(urmatoarea, 500);
          return;
        }
        greseli++;
        b.disabled = true;
        b.classList.add('nu');
        const bun = butoane[q.variante.indexOf(q.tinta)];
        if (greseli >= 2 || butoane.every((x) => x.disabled || x === bun)) bun.classList.add('indiciu');
        await spune(SPUNE.maiIncearca);
      };
      return b;
    });
    o.urechea(() => spune(SJ.ceEAsta));
    loc.replaceChildren(pasi(N, i),
      h('div', { class: 'm-perete' }, h('span', { class: 'm-lampa', 'aria-hidden': 'true' }, '💡'), silueta),
      h('div', { class: `m-variante n${butoane.length}` }, ...butoane));
    i++;
    spune(SJ.ceEAsta);
  };
  urmatoarea();
}

// ------------------------------------------------------------------ 🃏 Perechi cu sunet
function perechi(loc, o) {
  const { cuFata } = cartiPerechi(o.varsta);
  const alegeFel = () => {
    if (cuFata) return joaca(false); // la 3 ani: direct, cu cărțile cu fața în sus
    opreste();
    o.urechea(() => spune(SJ.ceEAsta));
    loc.replaceChildren(h('div', { class: 'm-rand m-alege-fel' },
      h('button', { class: 'm-joc-joaca', type: 'button', 'aria-label': 'Perechi de poze', style: { background: '#ffd6e0' }, onclick: () => (ton('atinge'), joaca(false)) }, '🃏🃏'),
      h('button', { class: 'm-joc-joaca', type: 'button', 'aria-label': 'Poza și sunetul ei', style: { background: '#fff0b3' }, onclick: () => (ton('atinge'), joaca(true)) }, '🃏🔊')));
  };
  function joaca(cuSunet) {
    opreste();
    const { coloane } = cartiPerechi(o.varsta);
    const carti = impartePerechi(o.varsta, cuSunet);
    let intoarse = [];
    let gasite = 0;
    let blocat = false;
    const fata = (c) => (c.fel === 'sunet' ? emo('🔊', 'm-carte-sunet') : c.a.img ? h('img', { src: c.a.img, alt: '', draggable: 'false' }) : emo(c.a.emoji));
    const el = carti.map((c) => {
      const b = h('button', { class: `m-carte-joc ${cuFata ? 'sus' : ''}`, type: 'button', 'aria-label': cuFata ? (c.a.nume || 'carte') : 'carte' },
        h('span', { class: 'm-carte-spate', 'aria-hidden': 'true' }, '⭐'),
        h('span', { class: 'm-carte-fata' }, fata(c)));
      b.onclick = () => atinge(c, b);
      return b;
    });
    const asculta = (c) => (cuSunet ? c.fel === 'sunet' : true) && c.a.sunet && sunet(c.a.sunet);
    async function atinge(c, b) {
      if (blocat || b.classList.contains('gasita') || intoarse.some((x) => x.b === b)) return;
      ton('atinge');
      b.classList.add(cuFata ? 'aleasa' : 'sus');
      intoarse.push({ c, b });
      asculta(c);
      if (intoarse.length < 2) return;
      blocat = true;
      const [x, y] = intoarse;
      intoarse = [];
      await pauza(cuFata ? 450 : 900);
      if (!loc.isConnected) return;
      if (x.c.a.id === y.c.a.id) {
        for (const k of [x, y]) k.b.classList.add('gasita', 'sus');
        for (const k of [x, y]) k.b.classList.remove('aleasa');
        gasite++;
        ton('bine');
        o.bucurie?.();
        blocat = false;
        if (gasite === carti.length / 2) {
          if (x.c.a.nume) await spune(x.c.a.nume, lauda());
          await pauza(400);
          if (loc.isConnected) finalJoc(loc, o, alegeFel, '🃏🌟');
        } else if (x.c.a.nume) spune(x.c.a.nume, lauda());
        return;
      }
      await pauza(cuFata ? 250 : 700);
      for (const k of [x, y]) k.b.classList.remove('aleasa', ...(cuFata ? [] : ['sus'])); // se întorc încet, fără sunet
      blocat = false;
    }
    o.urechea(() => spune(SJ.ceEAsta));
    loc.replaceChildren(h('div', { class: `m-perechi c${coloane} ${cuFata ? 'cu-fata' : ''}` }, ...el));
  }
  alegeFel();
}

// ------------------------------------------------------------------ 🥁 Orchestra
function orchestra(loc, o) {
  const alegeFel = () => {
    opreste();
    o.urechea(() => spune(SJ.asculta));
    loc.replaceChildren(h('div', { class: 'm-rand m-alege-fel' },
      h('button', { class: 'm-joc-joaca', type: 'button', 'aria-label': 'Cântă liber', style: { background: '#fff0b3' }, onclick: () => (ton('atinge'), liber()) }, '🎶'),
      h('button', { class: 'm-joc-joaca', type: 'button', 'aria-label': 'Repetă ritmul', style: { background: '#d6e8ff' }, onclick: () => (ton('atinge'), ecou()) }, '👂🔁'),
      h('button', { class: 'm-joc-joaca', type: 'button', 'aria-label': 'Cântece de urmat', style: { background: '#d7f5cf' }, onclick: () => (ton('atinge'), cantece()) }, '🎼')));
  };
  const butonInstrument = (x, laAtingere) => {
    const b = h('button', { class: `m-instrument i-${x.id}`, type: 'button', 'aria-label': x.nume, style: { background: x.culoare } }, desenInstrument(x));
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      lumineaza(b);
      canta(x);
      laAtingere?.(x, b);
    });
    b.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), lumineaza(b), canta(x), laAtingere?.(x, b)));
    return b;
  };
  const lumineaza = (b) => {
    b.classList.remove('bate');
    void b.offsetWidth;
    b.classList.add('bate');
    const n = h('span', { class: 'm-nota-zboara', 'aria-hidden': 'true' }, ['🎵', '🎶', '♪'][Math.floor(Math.random() * 3)]);
    b.append(n);
    setTimeout(() => n.remove(), 1100);
  };
  INSTRUMENTE.forEach((x) => x.sunet && incarcaSunet(x.sunet));

  function liber() {
    const spuse = new Set();
    o.urechea(() => spune(SJ.asculta));
    loc.replaceChildren(
      h('div', { class: 'm-orchestra' }, ...INSTRUMENTE.map((x) => butonInstrument(x, () => {
        if (!spuse.has(x.id)) setTimeout(() => spune(x.nume), 900); // numele, doar prima dată
        spuse.add(x.id);
      }))),
      h('div', { class: 'm-rand' }, h('button', { class: 'm-btn', type: 'button', 'aria-label': 'Repetă ritmul', onclick: () => (ton('atinge'), ecou()) }, '👂🔁')));
  }

  function ecou(N = 5) {
    const s = setariEcou(o.varsta);
    const pePagina = INSTRUMENTE.slice(0, s.instrumente);
    let runda = 0;
    let model = [];
    let pas = 0;
    let stare = 'asculta';
    let incercari = 0;
    const butoane = new Map();
    const bataie = h('div', { class: 'm-batai' });
    const deseneazaBatai = () => bataie.replaceChildren(...model.map((id, k) => {
      const x = INSTRUMENTE.find((y) => y.id === id);
      const arata = o.varsta <= 4; // la 3–4 ani se vede și instrumentul, la 5–6 doar bulina
      return h('span', { class: `m-bataie ${k < pas ? 'facut' : ''}` }, arata ? desenInstrument(x) : '');
    }));
    const instr = h('div', { class: 'm-orchestra ecou' }, ...pePagina.map((x) => {
      const b = butonInstrument(x, apasat);
      butoane.set(x.id, b);
      return b;
    }));
    async function canta_ritmul() {
      stare = 'asculta';
      pas = 0;
      deseneazaBatai();
      instr.classList.add('asculta');
      butoane.forEach((b) => b.classList.remove('indiciu'));
      await spune(SJ.asculta);
      await pauza(300);
      for (const id of model) {
        if (!loc.isConnected) return;
        const b = butoane.get(id);
        lumineaza(b);
        canta(INSTRUMENTE.find((y) => y.id === id), 0.55);
        await pauza(700);
      }
      if (!loc.isConnected) return;
      instr.classList.remove('asculta');
      stare = 'tu';
      if (incercari >= 2) butoane.get(model[0])?.classList.add('indiciu');
      spune(SJ.randulTau);
    }
    async function apasat(x) {
      if (stare !== 'tu') return;
      butoane.forEach((b) => b.classList.remove('indiciu'));
      if (x.id !== model[pas]) { // altfel decât ritmul: nimic de greșeală, doar îl ascultăm din nou
        stare = 'asteapta';
        incercari++;
        await pauza(700);
        if (loc.isConnected) canta_ritmul();
        return;
      }
      pas++;
      deseneazaBatai();
      if (incercari >= 2 && pas < model.length) butoane.get(model[pas])?.classList.add('indiciu');
      if (pas < model.length) return;
      stare = 'gata';
      await pauza(450);
      ton('bine');
      o.bucurie?.();
      await spune(lauda());
      urmatoarea();
    }
    function urmatoarea() {
      if (!loc.isConnected) return;
      if (runda >= N || !o.maiPoate()) return finalJoc(loc, o, () => ecou(N), '🥁🌟');
      runda++;
      incercari = 0;
      model = ritm(o.varsta, Math.random, pePagina);
      loc.replaceChildren(pasi(N, runda - 1), bataie, instr);
      canta_ritmul();
    }
    o.urechea(() => stare === 'tu' && canta_ritmul());
    urmatoarea();
  }

  // ---------------------------------------------------------------- 🎼 Cântecele de urmat
  // Copilul alege un cântec după desen; Kooli spune „Ascultă!” și cântecul se aude întreg (bulinele se aprind pe rând),
  // apoi „Rândul tău!”: bulina următoare clipește, iar copilul atinge instrumentul ei, în ritmul lui. Altă atingere
  // cântă și ea (e muzică), fără nimic de greșeală; după 2 atingeri pe alături, instrumentul bun se luminează.
  // La sfârșit, cântecul cântat de el se aude din nou, întreg, în tempoul lui.
  function cantece() {
    opreste();
    o.urechea(() => spune(SJ.asculta));
    loc.replaceChildren(h('div', { class: 'm-grila m-cantece' }, ...CANTECE.map((c) => h('button', {
      class: 'm-card-animal m-cantec-card', type: 'button', 'aria-label': c.eticheta, onclick: () => (ton('atinge'), cantec(c)),
    }, emo(c.ic), h('span', { class: 'm-cantec-note', 'aria-hidden': 'true' }, '🎵')))));
    spune(SJ.asculta);
  }
  function cantec(c0) {
    opreste();
    const c = cantecPeVarsta(c0, o.varsta);
    const pas = 60000 / c.tempo;
    const instr = c.instrumente.map((id) => INSTRUMENTE.find((x) => x.id === id));
    instr.forEach((x) => x.sunet && incarcaSunet(x.sunet));
    let stare = 'asculta';
    let k = 0; // bătaia de cântat acum (sare peste pauze)
    let alaturi = 0;
    const buline = c.batai.map((id) => {
      const x = INSTRUMENTE.find((y) => y.id === id);
      return h('span', { class: `m-bataie ${id === '_' ? 'pauza' : ''}` }, x ? desenInstrument(x) : '');
    });
    const masuri = [];
    for (let i = 0; i < buline.length; i += 4) masuri.push(h('div', { class: 'm-masura' }, ...buline.slice(i, i + 4)));
    const butoane = new Map();
    const tabla = h('div', { class: 'm-orchestra ecou m-cantec' }, ...instr.map((x) => {
      const b = butonInstrument(x, apasat);
      butoane.set(x.id, b);
      return b;
    }));
    const sari = () => { while (k < c.batai.length && c.batai[k] === '_') buline[k++].classList.add('facut'); };
    const arataAcum = () => {
      buline.forEach((b, i) => b.classList.toggle('acum', i === k && stare === 'tu'));
      butoane.forEach((b) => b.classList.remove('indiciu'));
      if (stare === 'tu' && alaturi >= 2) butoane.get(c.batai[k])?.classList.add('indiciu');
    };
    async function canta_tot(dupa) {
      stare = 'asculta';
      tabla.classList.add('asculta');
      buline.forEach((b) => b.classList.remove('acum', 'canta'));
      for (let i = 0; i < c.batai.length; i++) {
        if (!loc.isConnected) return;
        const id = c.batai[i];
        buline[i].classList.add('canta');
        if (id !== '_') {
          lumineaza(butoane.get(id));
          canta(INSTRUMENTE.find((y) => y.id === id), Math.min(0.9, pas / 1000 * 0.9));
        }
        await pauza(pas);
        buline[i].classList.remove('canta');
      }
      tabla.classList.remove('asculta');
      if (loc.isConnected) dupa();
    }
    async function asculta() {
      buline.forEach((b) => b.classList.remove('facut'));
      if (!(await spune(SJ.asculta)) || !loc.isConnected) return;
      await pauza(250);
      canta_tot(() => {
        stare = 'tu';
        k = 0;
        alaturi = 0;
        sari();
        arataAcum();
        spune(SJ.randulTau);
      });
    }
    async function apasat(x) {
      if (stare !== 'tu') return;
      if (x.id !== c.batai[k]) { // altfel: se aude și el, dar bulina așteaptă
        alaturi++;
        arataAcum();
        return;
      }
      buline[k].classList.add('facut');
      k++;
      alaturi = 0;
      sari();
      if (k < c.batai.length) return arataAcum();
      stare = 'gata';
      arataAcum();
      await pauza(500);
      if (!loc.isConnected) return;
      ton('bine');
      o.bucurie?.(true);
      await spune(SJ.uau);
      // cântecul lui, întreg, în tempo
      canta_tot(async () => {
        confetti(tabla);
        await spune(lauda());
        if (loc.isConnected) finalJoc(loc, o, () => cantece(), `${c.ic}🌟`);
      });
    }
    o.urechea(() => { // 👂 cântecul se aude din nou, apoi copilul îl ia de la capăt
      if (stare !== 'tu') return;
      stare = 'asculta';
      arataAcum();
      asculta();
    });
    loc.replaceChildren(
      h('div', { class: 'm-cantec-sus' }, emo(c.ic, 'm-cantec-ic')),
      h('div', { class: `m-masuri n${masuri.length}` }, ...masuri),
      tabla);
    asculta();
  }

  if (o.inDrum || o.mod === 'cantec') cantece();
  else alegeFel();
}

// ------------------------------------------------------------------ 🐸 Mișcă-te ca…
function miscare(loc, o) {
  const runda = rundaMiscari(o.varsta);
  let i = 0;
  let toba = null;
  const arata = async () => {
    toba?.opreste();
    if (!loc.isConnected) return;
    if (i >= runda.length) return finalJoc(loc, o, () => miscare(loc, o), '🐸🌟');
    const m = runda[i];
    const scena = h('div', { class: 'm-scena-miscare', style: { '--bataie': `${(60 / m.ritm).toFixed(3)}s` } },
      h('span', { class: `m-animal a-${m.anim}` }, m.emoji));
    const urechea = async () => {
      if ((await spune(m.nume, m.cuvant)) && m.sunet) await sunet(m.sunet);
    };
    o.urechea(urechea);
    loc.replaceChildren(pasi(runda.length, i), scena,
      h('p', { class: 'm-text-parinte' }, m.parinte),
      h('div', { class: 'm-rand' },
        butonProiector(),
        h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Următorul animal', onclick: () => (ton('atinge'), i++, arata()) }, '➡️')));
    toba = muzica(scena, { tempo: m.ritm, melodie: null, volum: 0.22 });
    await urechea();
  };
  arata();
}

// ------------------------------------------------------------------ 🗿 Statuile
function statui(loc, o) {
  const s = setariStatui(o.varsta);
  let opriri = 0;
  let muz = null;
  let ceas = null;
  let stare = 'dans';
  const dansator = h('span', { class: 'm-dansator' }, '💃');
  const scena = h('div', { class: 'm-scena-miscare statui' }, dansator, h('span', { class: 'm-note-dans', 'aria-hidden': 'true' }, '🎵 🎶 🎵'));
  const btnStop = h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Oprește muzica acum (pentru adult)', onclick: () => stare === 'dans' && (ton('atinge'), ingheata()) }, '✋');
  const progres = h('div');
  async function danseaza() {
    if (!loc.isConnected) return;
    if (opriri >= s.opriri || !o.maiPoate()) return finalJoc(loc, o, () => statui(loc, o), '🗿🌟');
    stare = 'dans';
    progres.replaceChildren(pasi(s.opriri, opriri));
    scena.classList.remove('ingheata');
    dansator.textContent = ['💃', '🕺', '🧒', '🐻'][opriri % 4];
    await spune(SJ.danseaza);
    if (!loc.isConnected || stare !== 'dans') return;
    muz = muzica(scena, { tempo: 112 + Math.round(Math.random() * 24), melodie: MELODII[opriri % MELODII.length] });
    const [a, b] = s.dans;
    clearTimeout(ceas);
    ceas = setTimeout(ingheata, (a + Math.random() * (b - a)) * 1000);
  }
  async function ingheata() {
    if (stare !== 'dans' || !loc.isConnected) return;
    stare = 'statuie';
    clearTimeout(ceas);
    muz?.opreste();
    scena.classList.add('ingheata');
    dansator.textContent = '🗿';
    spune(SJ.stai);
    opriri++;
    await pauza(s.statuie * 1000);
    if (!loc.isConnected) return;
    ton('bine');
    o.bucurie?.();
    await spune(SJ.hop, lauda());
    danseaza();
  }
  o.urechea(() => (stare === 'statuie' ? spune(SJ.stai) : spune(SJ.danseaza)));
  loc.replaceChildren(progres, scena, h('div', { class: 'm-rand' }, butonProiector(), btnStop));
  danseaza();
}

// ------------------------------------------------------------------ 🔍 Misiuni prin casă
function desenMisiune(m) {
  if (m.fel === 'culoare' || m.fel === 'forma') {
    const mare = formaSvg(m.forma || 'cerc', m.culoare || '#ff8c42');
    if (m.fel === 'culoare' && !m.forma) mare.classList.add('pata');
    return h('div', { class: 'm-misiune-desen' }, mare, m.exemple ? h('div', { class: 'm-exemple' }, ...m.exemple.map((e) => emo(e))) : null);
  }
  if (m.fel === 'numar' || m.fel === 'miscare') {
    return h('div', { class: `m-misiune-desen ${m.fel === 'miscare' ? 'misca' : ''}` }, h('div', { class: 'm-multe' }, ...Array.from({ length: m.n }, () => emo(m.emoji, 'unul'))));
  }
  return h('div', { class: 'm-misiune-desen' }, emo(m.emoji, 'unul mare'), m.exemple ? h('div', { class: 'm-exemple' }, ...m.exemple.slice(1).map((e) => emo(e))) : null);
}
function misiuni(loc, o) {
  const lista = misiuniAzi(o.varsta);
  let i = 0;
  const arata = async () => {
    o.pauzaMinute?.(false);
    if (!loc.isConnected) return;
    if (i >= lista.length || !o.maiPoate()) return finalJoc(loc, o, () => misiuni(loc, o), '🔍🌟');
    const m = lista[i];
    const desen = desenMisiune(m);
    let gata = false;
    const spuneMisiunea = () => spune(...m.spune);
    o.urechea(spuneMisiunea);
    const btn = h('button', { class: 'm-btn mare verde m-am-gasit', type: 'button', 'aria-label': 'Am găsit!', onclick: () => intors() }, '✅');
    loc.replaceChildren(pasi(lista.length, i),
      h('div', { class: 'm-misiune' }, desen, h('span', { class: 'm-lupa', 'aria-hidden': 'true' }, m.fel === 'miscare' ? '🤸' : '🔍')),
      h('p', { class: 'm-text-parinte' }, m.parinte),
      btn);
    const ok = await spuneMisiunea();
    // copilul pleacă prin casă: timpul de căutat nu intră în minutele zilei (ecranul doar așteaptă)
    if (ok && !gata && loc.isConnected) o.pauzaMinute?.(true);

    async function intors() {
      if (gata) return;
      gata = true;
      o.pauzaMinute?.(false);
      opreste();
      ton('bine');
      btn.remove();
      o.bucurie?.(true);
      if (m.fel !== 'miscare') await spune(SJ.teAiIntors);
      if (m.n) { // numărăm împreună ce a adus (sau săriturile): fiecare desen se aprinde pe rând
        const unii = [...desen.querySelectorAll('.unul')];
        for (let k = 0; k < unii.length; k++) {
          if (!loc.isConnected) return;
          unii[k].classList.add('numarat');
          await spune(NUMERE[k]);
        }
      }
      confetti(desen);
      await spune(lauda());
      i++;
      setTimeout(arata, 600);
    }
  };
  arata();
}

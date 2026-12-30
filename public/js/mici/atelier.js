// 🧱 Atelierul de construit (Acasă 3–6 ani; docs/analiza-piata/jocuri-3-6.md, propunerea #3): o căsuță a ei, lângă 🎨 Colorăm,
// pentru că e o joacă deschisă cu galerie, nu un joc scurt ca cele din 🎪 Joacă.
// - 🧱 Construiesc liber: piesele mari se trag din tavă pe pământ, o atingere le întoarce, culorile își spun numele;
//   un iepuraș care visează o căsuță e invitația de pornire (copilul o poate ignora);
// - 👀 Fă ca mine: un model pal (turnul, casa, podul, trenul, castelul…) și exact piesele lui în tavă; o piesă lăsată
//   aproape de locul ei se lipește singură; la final confetti și o laudă înregistrată;
// - 🖼️ Construcțiile mele: construcțiile păstrate ca date (nu ca poze), deschise din nou sau șterse.
// Fizica (blândă, deterministă) și modelele: atelier-date.mjs. Canvas 2D, fără WebGL; desenul se oprește când nimic nu se mișcă.
// Kooli spune doar propoziții înregistrate. Fără bănuți, fără cronometru, fără sunet de greșeală.
// Pe ▶ drumul zilei (o.inDrum): scena se deschide direct, iar 🧱 „înapoi la atelier” devine ➡️ „mai departe”
// (o construcție liberă de cel puțin 2 piese se păstrează singură în 🖼️ Construcțiile mele).
import { h } from '../ui.js';
import { CULORI } from './date.mjs';
import {
  SPUNE_ATELIER as SA, LAUDE_ATELIER, PIESE, FELURI, FIZICA, lumeNoua, piesaNoua, pas, linistita, lasa, intoarce, piesaLa, scoate,
  setariAtelier, modeleVarsta, tinte, verificaModel, locMagnet, instantaneu, dinInstantaneu, MAX_SALVATE,
} from './atelier-date.mjs';
import { spune, ton, opreste } from './voce.js';

let laudaRand = 0;
const lauda = () => LAUDE_ATELIER[laudaRand++ % LAUDE_ATELIER.length];
const pauza = (ms) => new Promise((ok) => setTimeout(ok, ms));
const MENIU = [
  { id: 'liber', ic: '🧱', eticheta: 'Construiesc liber', culoare: '#ffe3c7' },
  { id: 'model', ic: '👀', eticheta: 'Fă ca mine', culoare: '#d6e8ff' },
  { id: 'galerie', ic: '🖼️', eticheta: 'Construcțiile mele', culoare: '#ecdcff' },
  { id: 'pas3d', ic: '🔧', eticheta: 'Pas cu pas', culoare: '#d7f5cf' },
];

// ------------------------------------------------------------------ desenul pieselor (același pentru scenă, tavă și galerie)
const intuneca = (hex, k = 0.72) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k));
  return `rgb(${c.join(',')})`;
};
/** Conturul unei piese în coordonatele ecranului: (X, Y) e colțul de jos-stânga, U = pixeli pe unitate. */
function drum(x, p, X, Y, U) {
  const w = p.w * U;
  const hh = p.h * U;
  const r = Math.min(10, U * 0.14);
  x.beginPath();
  const rot = (l) => {
    x.moveTo(l[0][0], l[0][1]);
    for (const [a, b] of l.slice(1)) x.lineTo(a, b);
    x.closePath();
  };
  switch (p.fel) {
    case 'triunghi':
    case 'acoperis':
      if (p.r === 0) rot([[X, Y], [X + w, Y], [X + w / 2, Y - hh]]);
      else rot([[X, Y - hh], [X + w, Y - hh], [X + w / 2, Y]]);
      break;
    case 'arc': {
      const R = w * 0.25;
      if (p.r === 0) {
        x.moveTo(X, Y);
        x.lineTo(X, Y - hh);
        x.lineTo(X + w, Y - hh);
        x.lineTo(X + w, Y);
        x.lineTo(X + w / 2 + R, Y);
        x.arc(X + w / 2, Y, R, 0, Math.PI, true);
        x.closePath();
      } else {
        x.moveTo(X, Y);
        x.lineTo(X, Y - hh);
        x.lineTo(X + w / 2 - R, Y - hh);
        x.arc(X + w / 2, Y - hh, R, Math.PI, 0, true);
        x.lineTo(X + w, Y - hh);
        x.lineTo(X + w, Y);
        x.closePath();
      }
      break;
    }
    case 'roata':
      x.arc(X + w / 2, Y - hh / 2, w / 2 - 1, 0, Math.PI * 2);
      break;
    default:
      x.roundRect ? x.roundRect(X + 1, Y - hh + 1, w - 2, hh - 2, r) : x.rect(X + 1, Y - hh + 1, w - 2, hh - 2);
  }
}
function deseneazaPiesa(x, p, X, Y, U, { fantoma = false } = {}) {
  const culoare = CULORI[p.c]?.c || CULORI[0].c;
  x.save();
  x.lineJoin = 'round';
  if (fantoma) {
    drum(x, p, X, Y, U);
    x.globalAlpha = 0.22;
    x.fillStyle = culoare;
    x.fill();
    x.globalAlpha = 0.8;
    x.setLineDash([U * 0.12, U * 0.1]);
    x.lineWidth = Math.max(2, U * 0.05);
    x.strokeStyle = intuneca(culoare, 0.8);
    x.stroke();
    x.restore();
    return;
  }
  const w = p.w * U;
  const hh = p.h * U;
  if (p.fel === 'roata') {
    const cx = X + w / 2;
    const cy = Y - hh / 2;
    x.beginPath();
    x.arc(cx, cy, w / 2 - 1, 0, Math.PI * 2);
    x.fillStyle = '#3b3b48';
    x.fill();
    x.beginPath();
    x.arc(cx, cy, w * 0.3, 0, Math.PI * 2);
    x.fillStyle = culoare;
    x.fill();
    x.strokeStyle = '#fff';
    x.lineWidth = Math.max(2, U * 0.05);
    const a0 = -p.x / 0.5; // se rostogolește când se mută
    for (let k = 0; k < 3; k++) {
      const a = a0 + (k * Math.PI * 2) / 3;
      x.beginPath();
      x.moveTo(cx, cy);
      x.lineTo(cx + Math.cos(a) * w * 0.27, cy + Math.sin(a) * w * 0.27);
      x.stroke();
    }
    x.restore();
    return;
  }
  drum(x, p, X, Y, U);
  x.fillStyle = culoare;
  x.fill();
  x.lineWidth = Math.max(2, U * 0.06);
  x.strokeStyle = intuneca(culoare);
  x.stroke();
  // lumina de sus și detaliile care spun ce e piesa
  x.clip();
  x.fillStyle = 'rgba(255,255,255,.28)';
  x.fillRect(X, Y - hh, w, Math.max(4, hh * 0.18));
  if (p.fel === 'cilindru') {
    x.fillStyle = 'rgba(255,255,255,.35)';
    x.beginPath();
    if (p.r === 0) x.ellipse(X + w / 2, Y - hh + U * 0.14, w / 2 - 3, U * 0.12, 0, 0, Math.PI * 2);
    else x.ellipse(X + w - U * 0.14, Y - hh / 2, U * 0.12, hh / 2 - 3, 0, 0, Math.PI * 2);
    x.fill();
  }
  if (p.fel === 'acoperis') { // țiglele
    x.strokeStyle = 'rgba(0,0,0,.15)';
    x.lineWidth = Math.max(1.5, U * 0.03);
    for (let k = 1; k < 4; k++) {
      const yy = p.r === 0 ? Y - (hh * k) / 4 : Y - hh + (hh * k) / 4;
      x.beginPath();
      x.moveTo(X, yy);
      x.lineTo(X + w, yy);
      x.stroke();
    }
  }
  x.restore();
}
/** Miniatura unei construcții salvate (sau a unei piese din tavă). */
function miniatura(d, px = 150) {
  const c = document.createElement('canvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = c.height = Math.round(px * dpr);
  c.style.width = c.style.height = `${px}px`;
  const x = c.getContext('2d');
  x.scale(dpr, dpr);
  const piese = d.piese.map((q) => ({ fel: q.f, r: q.r, c: q.c, x: q.x, y: q.y, ...dim(q.f, q.r) }));
  const minX = Math.min(...piese.map((p) => p.x));
  const maxX = Math.max(...piese.map((p) => p.x + p.w));
  const maxY = Math.max(...piese.map((p) => p.y + p.h));
  const U = Math.min((px - 16) / Math.max(1, maxX - minX), (px - 26) / Math.max(1, maxY));
  x.fillStyle = '#e8f6ff';
  x.fillRect(0, 0, px, px);
  x.fillStyle = '#8fd16a';
  x.fillRect(0, px - 12, px, 12);
  const ox = (px - (maxX - minX) * U) / 2 - minX * U;
  for (const p of piese) deseneazaPiesa(x, p, ox + p.x * U, px - 12 - p.y * U, U);
  return c;
}
const dim = (fel, r) => {
  const p = PIESE[fel];
  return p.rastoarna && r % 2 ? { w: p.h, h: p.w } : { w: p.w, h: p.h };
};
function desenTava(fel, r, c, px = 52) {
  const p = { fel, r, c, x: 0, y: 0, ...dim(fel, r) };
  const cv = document.createElement('canvas');
  const dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = cv.height = Math.round(px * dpr);
  cv.style.width = cv.style.height = `${px}px`;
  const x = cv.getContext('2d');
  x.scale(dpr, dpr);
  const U = (px - 6) / Math.max(p.w, p.h);
  deseneazaPiesa(x, p, (px - p.w * U) / 2, px - (px - p.h * U) / 2, U);
  return cv;
}

// ------------------------------------------------------------------ sunetele moi (fără sunet de „greșit”)
let AC = null;
function tok(volum = 0.12, f = 180) {
  try {
    AC ||= new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume().catch(() => {});
    const t = AC.currentTime;
    const o = AC.createOscillator();
    const g = AC.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(volum, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(AC.destination);
    o.start(t);
    o.stop(t + 0.2);
  } catch { /* fără sunet: nu e grav */ }
}
function confetti(peste) {
  const strat = h('div', { class: 'm-confetti', 'aria-hidden': 'true' });
  for (let i = 0; i < 16; i++) {
    strat.append(h('span', { style: { left: `${5 + Math.random() * 90}%`, animationDelay: `${Math.random() * 0.6}s`, '--r': `${Math.round(Math.random() * 360)}deg` } }, ['🌟', '✨', '🎉', '⭐', '💛', '🧱'][i % 6]));
  }
  peste.append(strat);
  setTimeout(() => strat.remove(), 3200);
}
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

// ------------------------------------------------------------------ meniul atelierului
export function atelierEcran(loc, o) {
  const S = setariAtelier(o.varsta);
  let ultimModel = null;
  const meniu = () => {
    opreste();
    document.body.classList.remove('m-proiector');
    o.urechea(() => spune(SA.randulTau));
    loc.replaceChildren(h('nav', { class: 'm-joaca m-atelier-meniu' }, ...MENIU.map((m) => h('button', {
      class: `m-joc-joaca a-${m.id}`, type: 'button', 'aria-label': m.eticheta, style: { background: m.culoare },
      onclick: () => (ton('atinge'), m.id === 'galerie' ? galerie() : !o.maiPoate() ? o.laFinal() : m.id === 'pas3d' ? pasCuPas() : scena(m.id)),
    }, m.ic))));
  };

  // ---------------------------------------------------------------- 🔧 Pas cu pas (piese 3D, fișele „Piese de construit” pe vârstă)
  // Copilul alege desenul unei construcții; piesele pasului apar șterse și o atingere oriunde pune piesa cea mai apropiată.
  // Fără întrebare scrisă la final (cei mici nu citesc încă) și fără bănuți: confetti, laudă și intră în jurnalul zilei.
  async function pasCuPas() {
    opreste();
    loc.replaceChildren(h('div', { class: 'm-incarca' }, '🔧'));
    const [{ fiseNivel, cartonas, STIL_CARTONASE }, { nivelDupaVarsta }] = await Promise.all([import('../piese/fisa.mjs'), import('../piese/piese.mjs')]);
    const fise = await fiseNivel(nivelDupaVarsta(o.varsta || 5));
    if (!loc.isConnected) return;
    if (!document.getElementById('m-piese-stil')) document.head.append(h('style', { id: 'm-piese-stil' }, `${STIL_CARTONASE} .m-piese .pf-cartonas small { display: none; }`));
    o.urechea(() => spune(SA.randulTau));
    const inapoi = h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Înapoi la atelier', onclick: () => (ton('atinge'), meniu()) }, '🧱');
    loc.replaceChildren(h('div', { class: 'pf-lista m-piese' }, ...fise.map((f) => cartonas(f, () => (ton('atinge'), construieste(f))))), h('div', { class: 'm-rand' }, inapoi));
  }
  async function construieste(f) {
    const { atelier } = await import('../piese/atelier.mjs');
    const zona = h('div');
    loc.replaceChildren(zona, h('div', { class: 'm-rand' }, h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Altă construcție', onclick: () => (ton('atinge'), pasCuPas()) }, '🔧')));
    atelier(zona, {
      fisa: f, cuIntrebare: false, ton: (fel) => ton(fel === 'gata' || fel === 'bine' ? 'bine' : 'atinge'),
      laGata: () => {
        o.bucurie(true);
        spune(LAUDE_ATELIER[laudaRand++ % LAUDE_ATELIER.length]);
        o.facut?.('joaca', f.id, f.titlu); // 🌼 construcția terminată intră în jurnalul zilei (ca o joacă)
      },
    });
  }

  // ---------------------------------------------------------------- 🖼️ Construcțiile mele
  async function galerie() {
    opreste();
    loc.replaceChildren(h('div', { class: 'm-incarca' }, '🖼️'));
    let lista = [];
    try {
      lista = (await o.api(`/copii/${o.copil}/mici/constructii`)).constructii || [];
    } catch { /* fără internet: galeria goală */ }
    if (!loc.isConnected) return;
    const inapoi = h('button', { class: 'm-btn mare verde', type: 'button', 'aria-label': 'Înapoi la atelier', onclick: () => (ton('atinge'), meniu()) }, '🧱');
    if (!lista.length) {
      o.urechea(() => spune(SA.randulTau));
      return loc.replaceChildren(h('div', { class: 'm-final' }, h('div', { class: 'm-mare' }, '🖼️'),
        h('div', { class: 'm-rand' }, h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Construiesc liber', onclick: () => (ton('atinge'), scena('liber')) }, '🧱'))));
    }
    o.urechea(() => spune(SA.ceFrumos));
    loc.replaceChildren(
      h('div', { class: 'm-grila m-galerie-atelier' }, ...lista.map((k) => {
        const sterge = h('button', { class: 'm-sterge', type: 'button', 'aria-label': 'Șterge' }, '✖️');
        const card = h('div', { class: 'm-constructie' },
          h('button', { class: 'm-card-animal', type: 'button', 'aria-label': 'Deschide construcția', onclick: () => (ton('atinge'), scena('liber', { din: k.date })) }, miniatura(k.date, 140)),
          sterge);
        // prima atingere pe ✖️ o pregătește (se face 🗑️), a doua o șterge: nimic nu dispare dintr-o atingere scăpată
        sterge.onclick = async () => {
          ton('atinge');
          if (!sterge.classList.contains('sigur')) {
            sterge.classList.add('sigur');
            sterge.textContent = '🗑️';
            setTimeout(() => { if (sterge.isConnected) { sterge.classList.remove('sigur'); sterge.textContent = '✖️'; } }, 3500);
            return;
          }
          try {
            await o.api(`/copii/${o.copil}/mici/constructii/${k.id}`, null, 'DELETE');
            card.remove();
          } catch { /* rămâne */ }
        };
        return card;
      })),
      h('div', { class: 'm-rand' }, inapoi));
  }

  // ---------------------------------------------------------------- scena: liber sau „Fă ca mine”
  function scena(mod, { din = null } = {}) {
    opreste();
    const cw = Math.max(280, Math.floor(loc.getBoundingClientRect().width || innerWidth - 20));
    const rezervat = mod === 'model' ? 300 : 380; // bara de sus, tava, paleta, butoanele
    const ch = Math.max(240, Math.min(innerHeight - rezervat, cw * 0.8));
    let U = Math.max(38, Math.min(72, cw / 9));
    const W = Math.max(8, Math.floor((cw / U) * 4) / 4);
    U = cw / W;
    const SOL = Math.round(Math.max(18, U * 0.42)); // fâșia de iarbă
    const lume = din ? dinInstantaneu(din, W) : lumeNoua(W, (ch - SOL) / U);
    if (din && lume.piese.length) { // păstrată pe un ecran mai lat: o aducem la mijlocul scenei de acum
      const minX = Math.min(...lume.piese.map((p) => p.x));
      const maxX = Math.max(...lume.piese.map((p) => p.x + p.w));
      if (maxX > W) {
        const dx = Math.max(0, (W - (maxX - minX)) / 2) - minX;
        for (const p of lume.piese) p.x = Math.max(0, Math.min(W - p.w, p.x + dx));
      }
    }
    lume.W = W;
    let model = null;
    let tinteM = [];
    let rest = null; // piesele rămase în tavă (doar la „Fă ca mine”)
    if (mod === 'model') {
      const lista = modeleVarsta(o.varsta).filter((m) => m.id !== ultimModel);
      model = lista[Math.floor(Math.random() * lista.length)] || modeleVarsta(o.varsta)[0];
      ultimModel = model.id;
      const ox = Math.max(0, Math.round(((W - model.latime) / 2) * 2) / 2);
      tinteM = tinte(model, ox);
      rest = model.piese.map((p, i) => ({ i, fel: p.fel, r: S.intoarse ? p.r : 0, c: p.c, pus: false }));
    }
    let culoare = 0;
    let gata = false;
    let salvat = !!din;

    const dpr = Math.min(2, devicePixelRatio || 1);
    const cv = h('canvas', { class: 'm-atelier-scena', width: Math.round(cw * dpr), height: Math.round(ch * dpr), style: { width: `${cw}px`, height: `${ch}px`, '--rap': (cw / ch).toFixed(4) }, 'aria-label': mod === 'model' ? 'Fă ca mine' : 'Construiesc liber' });
    const x = cv.getContext('2d');
    const cadru = h('div', { class: 'm-atelier-cadru' }, cv);
    const tava = h('div', { class: 'm-tava-piese' });
    const paleta = h('div', { class: 'm-paleta m-paleta-atelier' });
    const butoane = h('div', { class: 'm-rand m-atelier-butoane' });

    // ----- desenul
    const ecranX = (wx) => wx * U;
    const ecranY = (wy) => ch - SOL - wy * U;
    function deseneaza() {
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = x.createLinearGradient(0, 0, 0, ch);
      g.addColorStop(0, '#bfe6ff');
      g.addColorStop(1, '#f2fbff');
      x.fillStyle = g;
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = '#8fd16a';
      x.fillRect(0, ch - SOL, cw, SOL);
      x.fillStyle = '#6fb84f';
      x.fillRect(0, ch - SOL, cw, 4);
      x.textAlign = 'center';
      x.textBaseline = 'alphabetic';
      if (mod === 'liber' && !lume.piese.length && !din) { // invitația: iepurașul visează o căsuță
        x.font = `${Math.round(U * 1.1)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        x.fillText('🐰', cw - U * 1.1, ch - SOL + U * 0.12);
        x.font = `${Math.round(U * 1.2)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        x.fillText('💭', cw - U * 1.9, ch - SOL - U * 1.3);
        x.font = `${Math.round(U * 0.6)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        x.fillText('🏠', cw - U * 1.9, ch - SOL - U * 1.55);
      }
      for (const t of tinteM) deseneazaPiesa(x, t, ecranX(t.x), ecranY(t.y), U, { fantoma: true });
      for (const p of lume.piese) {
        if (p.st === 'rastoarna') {
          x.save();
          const PX = ecranX(p.px);
          const PY = ecranY(p.py);
          x.translate(PX, PY);
          x.rotate(p.dir * p.unghi);
          x.translate(-PX, -PY);
          deseneazaPiesa(x, p, ecranX(p.x), ecranY(p.y), U);
          x.restore();
        } else if (p.tinut) {
          x.save();
          x.shadowColor = 'rgba(0,0,0,.25)';
          x.shadowBlur = 14;
          x.shadowOffsetY = 8;
          deseneazaPiesa(x, p, ecranX(p.x), ecranY(p.y), U);
          x.restore();
        } else deseneazaPiesa(x, p, ecranX(p.x), ecranY(p.y), U);
      }
    }

    // ----- bucla: pași ficși; se oprește când totul stă (bateria telefoanelor slabe)
    let rulez = false;
    let ultim = 0;
    let acumulat = 0;
    function cadru1(t) {
      if (!cv.isConnected) { rulez = false; return; }
      acumulat += Math.min(0.1, (t - (ultim || t)) / 1000);
      ultim = t;
      let n = 0;
      while (acumulat >= FIZICA.dt && n < 5) {
        const inainte = lume.pasi;
        pas(lume);
        if (lume.piese.some((p) => p.aterizat === inainte)) tok();
        acumulat -= FIZICA.dt;
        n++;
      }
      deseneaza();
      if (linistita(lume) && !tin) {
        rulez = false;
        ultim = 0;
        acumulat = 0;
        laLiniste();
        return;
      }
      requestAnimationFrame(cadru1);
    }
    const trezeste = () => {
      lume.miscare = true;
      if (!rulez) { rulez = true; requestAnimationFrame(cadru1); }
    };

    // ----- mâna copilului pe scenă
    let tin = null; // { p, dx, dy, id, start, mutat }
    const schimbat = () => { // construcția s-a schimbat: se poate păstra din nou
      salvat = false;
      const b = butoane.querySelector('.salveaza');
      if (b && lume.piese.length) b.disabled = false;
    };
    const lumeDin = (e) => {
      const r = cv.getBoundingClientRect();
      const sx = ((e.clientX - r.left) * cw) / r.width;
      const sy = ((e.clientY - r.top) * ch) / r.height;
      return { wx: sx / U, wy: (ch - SOL - sy) / U, inauntru: sx >= 0 && sx <= cw && sy >= -40 && sy <= ch };
    };
    const puneLa = (p, wx, wy) => {
      p.x = Math.max(0, Math.min(W - p.w, wx - p.w / 2));
      p.y = Math.max(0, wy - p.h / 2);
    };
    function lasaPiesa(p) {
      let lx = p.x;
      let ly = p.y;
      if (model) {
        const t = locMagnet(lume, p, tinteM, S.magnet);
        if (t) { lx = t.x; ly = Math.max(ly, t.y); }
      }
      lasa(lume, p, lx, ly, S.grila);
      trezeste();
    }
    cv.addEventListener('pointerdown', (e) => {
      if (gata || tin) return;
      const { wx, wy } = lumeDin(e);
      const p = piesaLa(lume, wx, wy);
      if (!p || p.st === 'rastoarna') return;
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch { /* nimic */ }
      tin = { p, dx: wx - (p.x + p.w / 2), dy: wy - (p.y + p.h / 2), id: e.pointerId, start: [e.clientX, e.clientY], mutat: false };
    });
    cv.addEventListener('pointermove', (e) => {
      if (!tin || e.pointerId !== tin.id) return;
      if (!tin.mutat && Math.hypot(e.clientX - tin.start[0], e.clientY - tin.start[1]) < 8) return;
      if (!tin.mutat) { tin.mutat = true; tin.p.tinut = true; ton('atinge'); }
      const { wx, wy } = lumeDin(e);
      puneLa(tin.p, wx - tin.dx, wy - tin.dy);
      cadruTava(e);
      trezeste();
    });
    const sfarsit = (e) => {
      if (!tin || e.pointerId !== tin.id) return;
      const { p, mutat } = tin;
      tin = null;
      tava.classList.remove('primeste');
      if (!mutat) { // o atingere: piesa se întoarce și își spune numele
        if (intoarce(lume, p)) (tok(0.1, 330), schimbat());
        spune(PIESE[p.fel].nume);
        return trezeste();
      }
      if (e.type === 'pointerup' && peTava(e)) { // dusă înapoi în tavă
        scoate(lume, p);
        if (rest) { const q = rest.find((z) => z.pus && z.fel === p.fel && z.id === p.id); if (q) { q.pus = false; q.id = null; } }
        faTava();
        schimbat();
        return trezeste();
      }
      lasaPiesa(p);
      schimbat();
    };
    cv.addEventListener('pointerup', sfarsit);
    cv.addEventListener('pointercancel', sfarsit);
    const peTava = (e) => {
      const r = tava.getBoundingClientRect();
      return e.clientY >= r.top - 10 && e.clientX >= r.left - 10 && e.clientX <= r.right + 10;
    };
    const cadruTava = (e) => tava.classList.toggle('primeste', peTava(e));

    // ----- tava: trage o piesă pe scenă sau atinge-o (cade în mijloc / la locul ei din model)
    function faTava() {
      const elemente = mod === 'model'
        ? rest.filter((z) => !z.pus).map((z) => ({ fel: z.fel, r: z.r, c: z.c, z }))
        : FELURI.map((fel) => ({ fel, r: 0, c: culoare }));
      tava.replaceChildren(...elemente.map((el) => {
        const b = h('button', { class: 'm-piesa-tava', type: 'button', 'aria-label': PIESE[el.fel].nume || 'arcul' }, desenTava(el.fel, el.r, el.c));
        b.addEventListener('pointerdown', (e) => tragDinTava(e, el, b));
        return b;
      }));
      // toate piesele sunt pe scenă, dar modelul nu e gata: un deget arată că piesele se pot muta și întoarce
      if (mod === 'model' && !elemente.length) tava.append(h('span', { class: 'm-tava-gata m-tava-indemn', 'aria-hidden': 'true' }, '👆'));
    }
    function tragDinTava(e, el, b) {
      if (gata || tin) return;
      e.preventDefault();
      if (lume.piese.length >= S.maxPiese) return;
      ton('atinge');
      const plutitor = h('div', { class: 'm-plutitor', 'aria-hidden': 'true' }, desenTava(el.fel, el.r, el.c, Math.round(U * Math.max(dim(el.fel, el.r).w, dim(el.fel, el.r).h))));
      const start = [e.clientX, e.clientY];
      let mutat = false;
      const muta = (ev) => {
        if (!mutat && Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) < 8) return;
        if (!mutat) { mutat = true; document.body.append(plutitor); }
        Object.assign(plutitor.style, { left: `${ev.clientX}px`, top: `${ev.clientY}px` });
      };
      const gataTras = (ev) => {
        removeEventListener('pointermove', muta);
        removeEventListener('pointerup', gataTras);
        removeEventListener('pointercancel', gataTras);
        plutitor.remove();
        const l = lumeDin(ev);
        if (mutat && (ev.type !== 'pointerup' || !l.inauntru)) return; // lăsată în afara scenei: rămâne în tavă
        const p = piesaNoua(lume, el.fel, { r: el.r, c: el.c });
        if (mutat) puneLa(p, l.wx, l.wy);
        else { // o atingere: piesa cade de sus, la mijloc (la „Fă ca mine”, la locul ei din model)
          // (două piese la fel, de ex. roțile: merge la locul liber cel mai apropiat, nu peste cea pusă deja)
          if (el.z) { p.x = tinteM[el.z.i].x; p.y = 99; }
          const t = el.z ? locMagnet(lume, p, tinteM, 99) || tinteM[el.z.i] : null;
          p.x = t ? t.x : Math.round((W / 2 - p.w / 2) * 2) / 2;
          p.y = Math.max(...lume.piese.filter((q) => q !== p).map((q) => q.y + q.h), 0) + 1.2;
        }
        if (el.z) { el.z.pus = true; el.z.id = p.id; }
        spune(PIESE[el.fel].nume);
        lasaPiesa(p);
        schimbat();
        faTava();
      };
      addEventListener('pointermove', muta);
      addEventListener('pointerup', gataTras);
      addEventListener('pointercancel', gataTras);
      b.blur();
    }
    function faPaleta() {
      paleta.replaceChildren(...CULORI.map((k, i) => h('button', {
        class: `m-culoare ${i === culoare ? 'aleasa' : ''}`, type: 'button', 'aria-label': k.nume, style: { '--c': k.c },
        onclick: () => { culoare = i; ton('atinge'); spune(k.nume); faPaleta(); faTava(); },
      })));
    }

    // ----- păstrarea în galerie
    async function salveaza() {
      if (!lume.piese.length) return false;
      try {
        await o.api(`/copii/${o.copil}/mici/constructii`, { date: instantaneu(lume) });
        salvat = true;
        return true;
      } catch { return false; }
    }
    const btnSalveaza = () => h('button', {
      class: `m-btn salveaza ${gata ? 'mare' : ''}`, type: 'button', 'aria-label': 'Păstrez construcția', disabled: !lume.piese.length || salvat,
      onclick: async (e) => {
        ton('atinge');
        e.currentTarget.disabled = true;
        if (await salveaza()) { tok(0.12, 520); spune(SA.ceFrumos); zbor(); }
      },
    }, '💾');
    const zbor = () => {
      const z = h('span', { class: 'm-zbor-galerie', 'aria-hidden': 'true' }, '🖼️');
      cadru.append(z);
      setTimeout(() => z.remove(), 1400);
    };
    // pe drumul zilei: ➡️ mai departe (păstrăm construcția liberă, dacă are măcar 2 piese); altfel 🧱 înapoi la atelier
    const iesire = (mare = false) => (o.inDrum
      ? h('button', { class: `m-btn verde m-mai-departe ${mare ? 'mare' : ''}`, type: 'button', 'aria-label': 'Mai departe', onclick: async () => {
        ton('atinge');
        if (mod === 'liber' && !salvat && lume.piese.length >= 2) await salveaza();
        o.laFinal();
      } }, '➡️')
      : h('button', { class: `m-btn ${mare ? 'mare verde' : ''}`, type: 'button', 'aria-label': 'Înapoi la atelier', onclick: () => (ton('atinge'), meniu()) }, '🧱'));
    function faButoane() {
      butoane.replaceChildren(...[
        iesire(),
        mod === 'liber' ? h('button', { class: 'm-btn', type: 'button', 'aria-label': 'Șterg tot', onclick: () => { ton('atinge'); lume.piese = []; salvat = false; trezeste(); faButoane(); } }, '🧹') : null,
        mod === 'liber' ? btnSalveaza() : null,
        butonProiector()].filter(Boolean));
    }

    // ----- „Fă ca mine”: verificarea, când totul stă
    function laLiniste() {
      if (!model || gata) return;
      if (!verificaModel(lume.piese, tinteM, S.toleranta).gata) return;
      gata = true;
      tinteM = [];
      deseneaza();
      bravo();
    }
    async function bravo() {
      ton('bine');
      o.bucurie?.(true);
      confetti(cadru);
      tava.replaceChildren(h('span', { class: 'm-tava-gata', 'aria-hidden': 'true' }, model.emoji));
      butoane.replaceChildren(...[
        o.maiPoate() ? h('button', { class: 'm-btn mare', type: 'button', 'aria-label': 'Alt model', onclick: () => (ton('atinge'), scena('model')) }, '🔁') : null,
        btnSalveaza(),
        iesire(true)].filter(Boolean));
      await pauza(350);
      if (cv.isConnected) await spune(SA.uau, model.nume, lauda());
    }

    // ----- 👂 și timpul zilei
    o.urechea(() => (model ? spune(SA.uite, model.nume, SA.randulTau) : spune(SA.randulTau)));
    o.laTimpGata?.(async () => { // timpul s-a terminat: păstrăm ce a construit (dacă a construit ceva), apoi acasă
      if (mod === 'liber' && !salvat && lume.piese.length >= 2) await salveaza();
      o.laFinal();
    });

    faTava();
    if (mod === 'liber') faPaleta();
    faButoane();
    loc.replaceChildren(...[cadru, tava, mod === 'liber' ? paleta : null, butoane].filter(Boolean));
    deseneaza();
    trezeste();
    if (model) spune(SA.uite, model.nume, SA.randulTau);
    else if (!din) spune(SA.randulTau);
  }

  if (o.deschide === 'liber' || o.deschide === 'model') scena(o.deschide); // venit de la „🌉 Azi la grădiniță”
  else meniu();
}
export { MAX_SALVATE };

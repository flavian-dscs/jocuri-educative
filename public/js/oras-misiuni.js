// 📋 Misiunile din Orașul sKOOLplay, 🧩 piesele de puzzle, 🗺️ harta mică, 📯 claxonul și 🌙 noaptea.
// Butoanele stau în dreapta sus, sub harta mică („aici ești tu”). „📋 Ce am de făcut” arată trei misiuni de ales:
//  📦 coletul (îl iei de pe o stradă și îl duci la o destinație de pe Drumul mare), 🙋 pasagerul, 🏁 cursa prin
//  cele 6 porți ale inelului (cu timp destul), 🤸 săriturile de pe rampă, 🅿️ parcarea de la Târg, 🧩 piesele de
//  puzzle și 🚂 trenul (aștepți la barieră până trece). La sfârșitul fiecărei misiuni: o întrebare pe măsura clasei
//  (de pe server, ca la ture) și 💰 bănuți pentru un răspuns bun (cu plafon pe zi).
// o.misiuni = { api(url, corp) → promisiune (url-uri sub /copii/:id/oras), laBani(coins), copil }.
import * as THREE from '/vendor/three/three.module.min.js';
import { PIESE } from './oras-lume.js';

const CSS = `
.om-dreapta { position: absolute; right: calc(10px + env(safe-area-inset-right)); top: 10px; z-index: 2; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; pointer-events: none; }
.om-dreapta > * { pointer-events: auto; }
.om-harta { width: 116px; height: 116px; border-radius: 18px; border: 3px solid #fff; box-shadow: 0 2px 10px #0004; background: #7cc36a; cursor: pointer; display: block; }
.om-butoane { display: flex; flex-direction: column; gap: 8px; }
.om-btn { position: relative; width: 50px; height: 50px; border: 0; border-radius: 16px; background: #ffffffe8; box-shadow: 0 2px 8px #0003; font: inherit; font-size: 1.55rem; line-height: 1; cursor: pointer; display: grid; place-items: center; }
.om-btn:active { transform: scale(.94); }
.om-btn .nr { position: absolute; top: -6px; right: -6px; min-width: 22px; padding: 2px 5px; border-radius: 99px; background: #ef4444; color: #fff; font-size: .75rem; font-weight: 900; }
.om-btn.sclipeste { animation: om-puls 1.1s ease-in-out infinite; }
@keyframes om-puls { 50% { box-shadow: 0 0 0 7px #fde04799, 0 2px 8px #0003; transform: scale(1.06); } }
.om-lista { display: grid; gap: 8px; }
.om-misiune { display: grid; grid-template-columns: 44px 1fr; gap: 4px 10px; align-items: center; border: 2px solid #1e293b1f; border-radius: 16px; padding: 10px; background: #f8fafc; }
.om-misiune.activa { background: #fff7ed; border-color: #f97316; }
.om-misiune .ic { font-size: 2rem; text-align: center; grid-row: span 2; }
.om-misiune b { font-size: 1rem; }
.om-misiune small { color: #475569; font-size: .84rem; line-height: 1.3; }
.om-misiune .f-rand-btn, .om-misiune > button { grid-column: 1 / -1; }
.om-bara { height: 14px; border-radius: 99px; background: #e2e8f0; overflow: hidden; }
.om-bara > i { display: block; height: 100%; background: linear-gradient(90deg, #a855f7, #ec4899); border-radius: 99px; }
.om-facute { display: flex; flex-wrap: wrap; gap: 6px; }
.om-mare { display: grid; justify-items: center; gap: 8px; }
.om-mare canvas { border-radius: 18px; border: 3px solid #fff; box-shadow: 0 2px 12px #0004; max-width: 100%; }
.om-puzzle { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; width: min(100%, 260px); margin: 0 auto; }
.om-puzzle span { aspect-ratio: 1; display: grid; place-items: center; border-radius: 6px; font-size: 1.3rem; background: #ede9fe; }
.om-puzzle span.gol { background: #f1f5f9; color: #cbd5e1; font-size: .9rem; }
/* 🎯 „Acum: …” (bannerul din familie.js, logica în oras-scop.mjs): ia locul etichetelor cu ținta și cu tura */
.lume-ecran.oras .oras-scop { position: absolute; left: calc(10px + env(safe-area-inset-left)); top: 10px; z-index: 2; display: flex; gap: 10px; align-items: flex-start; max-width: min(460px, calc(100% - 150px)); background: #fffffff2; color: #1e293b; border: 3px solid #f97316; border-radius: 18px; padding: 8px 10px; box-shadow: 0 3px 12px #0003; cursor: pointer; }
.oras-scop .txt { display: grid; gap: 3px; min-width: 0; }
.oras-scop .acum { font-weight: 900; font-size: .92rem; line-height: 1.25; }
.oras-scop .acum b { font-weight: 800; }
.oras-scop .unde { color: #c2410c; font-weight: 800; font-size: .8rem; }
.oras-scop .dece-rand { font-size: .8rem; color: #475569; line-height: 1.3; }
.oras-busola { flex: 0 0 auto; width: 38px; height: 38px; border-radius: 50%; background: #f97316; color: #fff; display: grid; place-items: center; font-size: 1.3rem; font-weight: 900; transition: transform .2s linear; box-shadow: 0 2px 6px #9a341266; }
.oras-scop-btns { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.oras-scop-btn { border: 0; border-radius: 99px; background: #ffedd5; color: #9a3412; font: inherit; font-weight: 800; font-size: .78rem; padding: 5px 10px; cursor: pointer; }
.oras-scop-btn[hidden], .oras-scop .unde[hidden] { display: none; }
.oras-scop.mic .dece-rand, .oras-scop.mic .oras-scop-btns { display: none; }
.oras-scop.mic .acum { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.oras-scop.nou { animation: om-puls 1.1s ease-in-out 2; }
.lume-ecran.oras.cu-scop .oras-tinta, .lume-ecran.oras.cu-scop .oras-tura, .lume-ecran.oras.cu-scop .lume-ajutor { display: none !important; }
@media (max-width: 560px) {
  .lume-ecran.oras .oras-tinta { left: 10px; transform: none; max-width: calc(100% - 150px); white-space: normal; font-size: .82rem; }
  .lume-ecran.oras .oras-tura { left: 10px; transform: none; max-width: calc(100% - 150px); top: 60px; }
  .om-harta { width: 104px; height: 104px; }
  .om-btn { width: 46px; height: 46px; font-size: 1.4rem; }
  .lume-ecran.oras .oras-scop { max-width: calc(100% - 136px); padding: 6px 8px; gap: 8px; }
  .oras-scop .acum { font-size: .82rem; }
  .oras-busola { width: 32px; height: 32px; font-size: 1.1rem; }
}
`;
function stil() {
  if (document.getElementById('oras-misiuni-css')) return;
  const s = document.createElement('style');
  s.id = 'oras-misiuni-css';
  s.textContent = CSS;
  document.head.append(s);
}
function h(tag, attrs = {}, ...copii) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'style') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
}
const sunet = (n) => window.Joc?.sunet?.[n]?.();
const alege = (l) => l[Math.floor(Math.random() * l.length)];

// misiunile oferite și misiunea pornită rămân cât e deschisă aplicația, pe copil și cartier (și după un drum cu trenul)
const MEMORIE = new Map();
let sfatDat = false;

const CALATORI = ['🧑‍🦳', '👩‍🦰', '🧒', '👵', '👨‍🍳', '🧑‍🎨', '👷', '🧑‍🚀', '👩‍🏫', '🧑‍🌾'];
export const TIPURI = {
  livrare: { icon: '📦', nume: 'Coletul' },
  pasager: { icon: '🙋', nume: 'Pasagerul' },
  cursa: { icon: '🏁', nume: 'Cursa pe Drumul mare' },
  saritura: { icon: '🤸', nume: 'Săriturile de pe rampă' },
  parcare: { icon: '🅿️', nume: 'Parcarea de la Târg' },
  puzzle: { icon: '🧩', nume: 'Piesele de puzzle' },
  tren: { icon: '🚂', nume: 'Trenul are prioritate' },
};
const PORTI = 6;

export class Misiuni {
  constructor(oras, o = {}) {
    stil();
    this.O = oras;
    this.L = oras.L;
    this.o = o;
    this.cheie = `${o.copil ?? 'x'}|${oras.g.cartier}`;
    const mem = MEMORIE.get(this.cheie) || { oferte: [], activa: null };
    MEMORIE.set(this.cheie, mem);
    this.mem = mem;
    this.luate = new Set();
    this.server = null; // starea de pe server (piese, misiuni făcute, bănuți)
    this.tHarta = 0;
    this.hud();
    this.harta = this.hartaStatica();
    if (mem.activa?.tip === 'cursa') this.pregatesteCursa(mem.activa); // reluată după un drum cu trenul
    this.incarca();
    this.taste = (e) => {
      if (e.type !== 'keydown' || e.repeat || this.O.pauza || /input|textarea/i.test(e.target?.tagName || '')) return;
      const k = e.key.toLowerCase();
      if (k === 'h') this.claxon();
      else if (k === 'm') this.hartaMare();
      else if (k === 'n') this.noapte();
      else if (k === 'j') this.panou();
    };
    window.addEventListener('keydown', this.taste);
    this.tSfat = setTimeout(() => {
      if (sfatDat || this.mem.activa || this.O.tura || this.O.oprit) return;
      sfatDat = true;
      this.O.spune('Ieși din oraș pe 🛣️ Drumul mare: tunel, rampe, trenul și 20 de piese de puzzle! Apasă 📋 ca să vezi ce ai de făcut.', 'fericit');
    }, 9000);
  }

  async incarca() {
    if (!this.o.api) return this.completeaza();
    try {
      this.server = await this.o.api(`/misiuni?cartier=${encodeURIComponent(this.O.g.cartier)}`);
      this.luate = new Set(this.server.piese);
      this.O.lume.setPieseLuate(this.server.piese);
    } catch {
      /* fără internet: piesele se strâng doar pe ecran */
    }
    this.completeaza();
  }
  /** Trei misiuni de ales (fără cea pornită). */
  completeaza() {
    const m = this.mem;
    const tipuri = Object.keys(TIPURI).filter((t) => (t !== 'puzzle' || this.luate.size < PIESE) && t !== m.activa?.tip && !m.oferte.some((x) => x.tip === t));
    while (m.oferte.length < 3 && tipuri.length) {
      const t = tipuri.splice(Math.floor(Math.random() * tipuri.length), 1)[0];
      m.oferte.push(this.creeaza(t));
    }
    this.deseneazaBtn();
  }

  // ---------------------------------------------------------------- misiunile
  langa(r) {
    const c = this.O.cladiri.find((x) => x.col === r.col && x.rand === r.rand) || this.O.cladiri[0];
    return `${c.icon} ${c.nume}`;
  }
  creeaza(tip) {
    const L = this.L;
    const T = TIPURI[tip];
    const baza = { tip, icon: T.icon, nume: T.nume, pas: 0 };
    if (tip === 'livrare' || tip === 'pasager') {
      const r = alege(L.ridicari);
      const d = alege(L.piete);
      const cine = alege(CALATORI);
      const unde = `${d.icon} ${d.nume}`;
      return {
        ...baza, cine, r, d,
        text: tip === 'livrare' ? `Ia coletul de lângă ${this.langa(r)} și du-l la ${unde}.` : `Un călător ${cine} te așteaptă lângă ${this.langa(r)}. Du-l la ${unde}.`,
      };
    }
    if (tip === 'cursa') return { ...baza, text: `Treci prin cele ${PORTI} porți de pe Drumul mare, una după alta, până se termină timpul. Placa turbo ⚡ te ajută!` };
    if (tip === 'saritura') return { ...baza, n: 0, din: 2, text: 'Ia viteză și sari de pe rampele galbene 🦘 de pe Drumul mare. Ai nevoie de 2 sărituri.' };
    if (tip === 'parcare') return { ...baza, text: 'Mergi la 🎡 Târgul și oprește exact pe locul verde din parcare. Încet și cu grijă!' };
    if (tip === 'puzzle') {
      const din = Math.min(3, PIESE - this.luate.size);
      return { ...baza, n: 0, din, text: `Găsește ${din} piese de puzzle 🧩 noi. Se ascund pe Drumul mare, în tunel, în piețe și pe străzi.` };
    }
    return { ...baza, text: 'Mergi la o barieră de cale ferată 🚂 și oprește când coboară bariera. Așteaptă până trece trenul!' };
  }

  async porneste(m) {
    if (this.O.tura) return this.O.spune('Mai întâi terminăm tura! Urmează săgeata portocalie. 🧡', 'curios');
    let id = null;
    try {
      if (this.o.api) id = (await this.o.api('/misiune/start', { tip: m.tip, cartier: this.O.g.cartier })).misiune;
    } catch (e) {
      return this.O.spune(e.message, 'ganditor');
    }
    if (this.mem.activa) this.mem.oferte.push(this.creeaza(this.mem.activa.tip));
    this.mem.oferte = this.mem.oferte.filter((x) => x !== m);
    m.id = id;
    m.pas = 0;
    m.start = performance.now();
    this.mem.activa = m;
    if (m.tip === 'cursa') this.pregatesteCursa(m);
    this.inchide();
    this.deseneazaBtn();
    window.Joc?.sunet?.start?.();
    this.O.spune(`${m.icon} ${m.text} Urmează săgeata portocalie!`, 'fericit');
  }
  renunta() {
    const m = this.mem.activa;
    if (!m) return;
    this.curataActiva();
    this.mem.oferte.push(this.creeaza(m.tip));
    this.mem.oferte = this.mem.oferte.slice(-3);
    this.deseneazaBtn();
  }
  curataActiva() {
    this.mem.activa = null;
    this.O.setTintaMisiune(null);
    this.scoateBagaj();
    for (const p of this.porti || []) this.O.scene.remove(p);
    this.porti = null;
  }

  pregatesteCursa(m) {
    const tr = this.L.traseuInel;
    const s0 = tr.aproape(this.O.p.x, this.O.p.z) + 20;
    m.porti = Array.from({ length: PORTI }, (_, i) => tr.punct(s0 + (i * tr.L) / PORTI));
    m.k = 0;
    m.pana = null;
    this.porti = m.porti.map((q, i) => {
      const g = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.35, 8, 28), new THREE.MeshBasicMaterial({ color: i ? '#f8fafc' : '#f97316', transparent: true, opacity: 0.85 }));
      g.position.set(q.x, 4.2, q.z);
      g.rotation.y = q.h;
      g.visible = i < 2;
      this.O.scene.add(g);
      return g;
    });
  }
  deseneazaPorti(m) {
    this.porti?.forEach((g, i) => {
      g.visible = i === m.k || i === m.k + 1;
      g.material.color.set(i === m.k ? '#f97316' : '#f8fafc');
    });
  }

  arataBagaj(e) {
    this.scoateBagaj();
    this.bagaj = this.O.u.textSprite(e, 1.7);
    this.O.scene.add(this.bagaj);
  }
  scoateBagaj() {
    if (this.bagaj) this.O.scene.remove(this.bagaj);
    this.bagaj = null;
  }

  /** Ce face copilul în timpul misiunii, pe fiecare cadru: unde arată săgeata și când e gata. */
  pas(dt, t) {
    const O = this.O;
    const p = O.p;
    if (this.bagaj) this.bagaj.position.set(p.x, p.y + 4.4 + Math.sin(t * 4) * 0.1, p.z);
    this.tHarta -= dt;
    if (this.tHarta <= 0) {
      this.tHarta = 0.12;
      this.deseneazaHarta();
    }
    if (O.pauza) return;
    this.piese(p);
    const m = this.mem.activa;
    if (!m || this.terminand) return;
    if (O.tura) return O.setTintaMisiune(null); // tura de lucru are întâietate; misiunea așteaptă
    const d = (q) => Math.hypot(q.x - p.x, q.z - p.z);
    const tinta = (q, text) => O.setTintaMisiune({ x: q.x, z: q.z, text });
    if (m.tip === 'livrare' || m.tip === 'pasager') {
      const bagaj = m.tip === 'livrare' ? '📦' : m.cine;
      if (m.pas === 0) {
        tinta(m.r, (x) => `${m.icon} Spre ${m.tip === 'livrare' ? 'colet' : 'călător'}: ${this.langa(m.r)} · ${x} m`);
        if (d(m.r) < 3.4 && Math.abs(p.v) < 5) {
          m.pas = 1;
          this.arataBagaj(bagaj);
          sunet('pop');
          O.spune(m.tip === 'livrare' ? `Am luat coletul! 📦 Acum îl ducem la ${m.d.icon} ${m.d.nume}.` : `${m.cine} s-a urcat! Bună ziua! Mergem la ${m.d.icon} ${m.d.nume}.`, 'fericit');
        }
      } else {
        tinta(m.d, (x) => `${bagaj} Spre ${m.d.icon} ${m.d.nume} · ${x} m`);
        if (d(m.d) < m.d.r - 1.5) this.gata(m);
      }
    } else if (m.tip === 'cursa') {
      const q = m.porti[m.k];
      const ramas = m.pana ? Math.max(0, Math.ceil((m.pana - t * 1000) / 1000)) : null;
      tinta(q, (x) => `🏁 Poarta ${m.k + 1} din ${PORTI} · ${x} m${ramas != null ? ` · ⏱️ ${ramas} s` : ''}`);
      if (m.pana && t * 1000 > m.pana) {
        m.k = 0;
        m.pana = null;
        this.deseneazaPorti(m);
        sunet('gresit');
        O.spune('Timpul a trecut! Nu-i nimic, mai încercăm o dată: înapoi la prima poartă. 🏁', 'curios');
      } else if (d(q) < 5.2) {
        sunet('pop');
        if (m.k === 0) {
          const vmax = { masina: 9, bicicleta: 7.5, autobuz: 8, pompieri: 10, curse: 11, tractor: 6.5 }[O.tip] || 9;
          m.pana = t * 1000 + ((this.L.traseuInel.L * (PORTI - 1)) / PORTI / (vmax * 0.55) + 10) * 1000;
          O.spune('Start! Treci prin porțile portocalii, una după alta. 🏁', 'fericit');
        }
        m.k++;
        if (m.k >= PORTI) {
          for (const g of this.porti || []) O.scene.remove(g);
          this.porti = null;
          return this.gata(m);
        }
        this.deseneazaPorti(m);
      }
    } else if (m.tip === 'saritura') {
      const q = this.L.rampe.reduce((a, b) => (d(a) < d(b) ? a : b));
      tinta(q, (x) => `🤸 Rampa · ${x} m · sărituri ${m.n} din ${m.din}`);
    } else if (m.tip === 'parcare') {
      const q = this.L.parcare;
      tinta(q, (x) => `🅿️ Parcarea de la Târg · ${x} m`);
      if (d(q) < 1.9 && Math.abs(p.v) < 0.35) {
        m.stat = (m.stat || 0) + dt;
        if (m.stat > 0.8) this.gata(m);
      } else m.stat = 0;
    } else if (m.tip === 'puzzle') {
      const libere = this.L.piese.map((q, i) => ({ ...q, i })).filter((q) => !this.luate.has(q.i));
      if (!libere.length) return this.gata(m);
      const q = libere.reduce((a, b) => (d(a) < d(b) ? a : b));
      tinta(q, (x) => `🧩 Piesa cea mai apropiată · ${x} m · ${m.n} din ${m.din}`);
    } else if (m.tip === 'tren') {
      const c = this.L.cale;
      const treceri = c.treceri.map((z, i) => ({ x: c.x + (p.x < c.x ? -9 : 9), z, i }));
      const q = treceri.reduce((a, b) => (d(a) < d(b) ? a : b));
      tinta(q, (x) => (m.astept ? '🚂 Așteaptă să treacă trenul…' : `🚂 Bariera · ${x} m`));
      const jos = O.lume.barieraJos(q.i);
      if (jos && Math.hypot(p.x - c.x, p.z - q.z) < 16 && Math.abs(p.v) < 0.5) {
        if (m.astept == null) O.spune('Bravo, ai oprit la barieră! Trenul are prioritate. Așteptăm să treacă. 🚂', 'fericit');
        m.astept = q.i;
      }
      if (m.astept != null && !O.lume.barieraJos(m.astept)) this.gata(m);
    }
  }
  /** Ce se întâmplă în joc (o săritură, o placă turbo) și contează pentru o misiune. */
  eveniment(tip, x = {}) {
    const m = this.mem.activa;
    if (tip === 'saritura' && x.timp > 0.35) {
      if (m?.tip === 'saritura' && !this.O.tura) {
        m.n++;
        if (m.n >= m.din) return this.gata(m);
        this.O.spune(`Ce săritură! 🤸 (${m.n} din ${m.din})`, 'bravo');
      } else if (performance.now() - (this.tSaritura || 0) > 8000) {
        this.tSaritura = performance.now();
        this.O.spune('Uau, ce săritură! 🤸', 'bravo');
      }
    }
  }

  /** 🧩 Piesele: când mașina trece prin una, e a ta (și rămâne strânsă). */
  piese(p) {
    const pl = this.L.piese;
    for (let i = 0; i < pl.length; i++) {
      if (this.luate.has(i) || Math.hypot(pl[i].x - p.x, pl[i].z - p.z) > 2.9) continue;
      this.luate.add(i);
      this.O.lume.setPieseLuate([...this.luate]);
      sunet('clopotel');
      const m = this.mem.activa;
      if (m?.tip === 'puzzle') m.n++;
      const n = this.luate.size;
      this.O.spune(n >= PIESE ? 'Ai găsit toate piesele! Puzzle-ul e gata! 🧩🎉' : `Ai găsit o piesă de puzzle! 🧩 ${n} din ${PIESE}`, 'bravo');
      this.deseneazaBtn();
      if (m?.tip === 'puzzle' && m.n >= m.din) this.gata(m);
      if (!this.o.api) continue;
      this.o.api('/piesa', { cartier: this.O.g.cartier, i }).then((r) => {
        for (const k of r.piese) this.luate.add(k);
        this.O.lume.setPieseLuate([...this.luate]);
        if (this.server) this.server.piese = r.piese;
        if (r.bani || r.insigna) {
          this.o.laBani?.(r.coins);
          this.puzzleGata(r);
        }
      }).catch(() => {});
    }
  }

  /** Drumul misiunii e gata: întrebarea de la sfârșit, apoi răsplata. */
  async gata(m) {
    if (this.terminand) return;
    this.terminand = true;
    this.O.setTintaMisiune(null);
    this.scoateBagaj();
    sunet('fanfaraMica');
    const titlu = h('h2', {}, `${m.icon} Misiune îndeplinită!`);
    const corp = h('div', { class: 'om-lista' }, h('p', { class: 'f-centru' }, 'Bravo! Acum o întrebare… 🤔'));
    this.deschide(titlu, corp);
    this.panouMisiune = true;
    let q = null;
    const cere = async () => (this.o.api && m.id ? this.o.api('/misiune/gata', { misiune: m.id }) : null);
    try {
      q = await cere();
    } catch (e) {
      if (e.status === 409) {
        await new Promise((r) => setTimeout(r, 4000));
        q = await cere().catch(() => null);
      }
    }
    const final = () => {
      this.terminand = false;
      this.panouMisiune = false;
      this.mem.activa = null;
      this.completeaza();
    };
    if (!q) {
      final();
      return corp.replaceChildren(h('p', { class: 'f-centru' }, 'Ai terminat misiunea! 🎉'), h('button', { class: 'btn-mare', onclick: () => this.inchide() }, '🚗 La volan'));
    }
    const b = q.banuti;
    const x = q.intrebare;
    this.O.spune('Hai să ne gândim împreună… 🤔', 'ganditor');
    const variante = x.choices.map((txt, i) => h('button', { class: 'f-varianta', onclick: async () => {
      variante.forEach((v) => (v.disabled = true));
      let r;
      try {
        r = await this.o.api('/misiune/raspuns', { misiune: m.id, ales: i });
      } catch (e) {
        final();
        return corp.append(h('p', { class: 'f-eroare' }, e.message), h('button', { class: 'btn-mare', onclick: () => this.inchide() }, '🚗 La volan'));
      }
      variante[r.raspuns]?.classList.add('bine');
      sunet(r.corect ? 'ok' : 'gresit');
      if (r.corect) this.O.spune(r.bani ? `Bravo! Ai câștigat ${r.bani} bănuți! 💰` : 'Bravo! Răspuns bun! 🎉', 'bravo');
      else {
        variante[i].classList.add('rau');
        this.O.spune(`Nu-i nimic! Răspunsul bun era: ${x.choices[r.raspuns]}. Data viitoare iese! 💪`, 'trist');
      }
      if (this.server) Object.assign(this.server, { facute: r.facute, total: r.total, banuti: r.banuti });
      if (r.bani) this.o.laBani?.(r.coins);
      final();
      corp.append(...[
        r.bani ? h('div', { class: 'lume-rezultat bine' }, h('span', { class: 'mare' }, `💰 +${r.bani}`), h('b', {}, 'bănuți pentru misiune!')) : null,
        r.insigna ? h('div', { class: 'lume-rezultat bine' }, h('span', { class: 'mare' }, '🏅'), h('b', {}, `Insignă nouă: ${r.insigna}`)) : null,
        h('div', { class: 'f-rand-btn' },
          h('button', { class: 'btn-mare', onclick: () => this.panou() }, '📋 Altă misiune'),
          h('button', { class: 'f-btn alb', onclick: () => this.inchide() }, '🚗 La volan'))].filter(Boolean));
      corp.lastElementChild?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    } }, txt));
    corp.replaceChildren(
      h('p', { class: 'f-mic f-centru' }, b.ramase_azi ? `Răspunde bine și primești 💰 +${b.pe_misiune} bănuți (încă ${b.ramase_azi} ${b.ramase_azi === 1 ? 'misiune' : 'misiuni'} cu bănuți azi).` : 'Azi ai adunat toți bănuții din misiuni. Răspunde pentru antrenament! 💪'),
      x.scena ? h('div', { class: 'f-vizual' }, x.scena) : null,
      h('h2', { class: 'f-intrebare' }, x.text),
      h('div', { class: 'f-variante' }, variante));
  }

  puzzleGata(r) {
    if (this.panouMisiune) return this.O.spune(`Puzzle-ul e gata! 🧩 ${r.bani ? `+${r.bani} bănuți` : ''}`, 'bravo');
    const ic = this.O.cladiri.map((c) => c.icon);
    this.deschide(h('h2', { class: 'f-centru' }, '🧩 Puzzle-ul e gata!'),
      h('div', { class: 'om-puzzle' }, Array.from({ length: PIESE }, (_, i) => h('span', {}, ic[i % ic.length]))),
      h('p', { class: 'f-centru' }, 'Ai găsit toate cele 20 de piese din cartierul acesta. Ești un adevărat explorator!'),
      r.bani ? h('div', { class: 'lume-rezultat bine' }, h('span', { class: 'mare' }, `💰 +${r.bani}`), h('b', {}, 'bănuți pentru puzzle!')) : null,
      r.insigna ? h('div', { class: 'lume-rezultat bine' }, h('span', { class: 'mare' }, '🏅'), h('b', {}, `Insignă nouă: ${r.insigna}`)) : null,
      h('button', { class: 'btn-mare', onclick: () => this.inchide() }, '🚗 La volan'));
    sunet('victorie');
  }

  // ---------------------------------------------------------------- HUD: harta mică și butoanele
  hud() {
    this.cv = h('canvas', { class: 'om-harta', title: 'Harta: atinge ca s-o vezi mare', 'aria-label': 'Harta orașului', onclick: () => this.hartaMare() });
    this.btnLista = h('button', { class: 'om-btn', title: 'Ce am de făcut', 'aria-label': 'Ce am de făcut', onclick: () => this.panou() }, '📋');
    this.btnClaxon = h('button', { class: 'om-btn', title: 'Claxonul', 'aria-label': 'Claxonul', onclick: () => this.claxon() }, '📯');
    this.btnNoapte = h('button', { class: 'om-btn', title: 'Zi sau noapte', 'aria-label': 'Zi sau noapte', onclick: () => this.noapte() }, '🌙');
    this.col = h('div', { class: 'om-dreapta' }, this.cv, h('div', { class: 'om-butoane' }, this.btnLista, this.btnClaxon, this.btnNoapte));
    this.O.el.append(this.col);
    this.strat = h('div', { class: 'lume-strat' });
    this.O.el.append(this.strat);
    if (!sfatDat) this.btnLista.classList.add('sclipeste');
  }
  deseneazaBtn() {
    // cu o misiune pornită, butonul arată semnul ei (fără număr); altfel, câte misiuni sunt de ales
    const n = this.mem.activa ? 0 : this.mem.oferte.length;
    this.btnLista.replaceChildren(this.mem.activa ? this.mem.activa.icon : '📋', n ? h('span', { class: 'nr' }, n) : null);
  }
  deschide(...copii) {
    this.O.setPauza(true);
    this.strat.classList.add('deschis');
    const p = h('div', { class: 'lume-panou mina' }, ...copii);
    this.strat.replaceChildren(p);
    return p;
  }
  inchide() {
    if (this.terminand) return;
    this.strat.classList.remove('deschis');
    this.strat.replaceChildren();
    this.O.setPauza(false);
  }

  /** 📋 Ce am de făcut: misiunea pornită, cele de ales, piesele de puzzle și ce ai făcut până acum. */
  panou() {
    if (this.terminand) return;
    this.btnLista.classList.remove('sclipeste');
    sfatDat = true;
    const m = this.mem.activa;
    const S = this.server;
    const card = (x, activa) => h('div', { class: `om-misiune ${activa ? 'activa' : ''}` },
      h('span', { class: 'ic' }, x.icon), h('b', {}, x.nume), h('small', {}, x.text),
      activa
        ? h('div', { class: 'f-rand-btn' }, h('button', { class: 'btn-mare', onclick: () => this.inchide() }, '🚗 Continui'), h('button', { class: 'f-btn alb', onclick: () => (this.renunta(), this.panou()) }, '✖ Renunț'))
        : h('button', { class: 'f-btn', disabled: this.O.tura || null, onclick: () => this.porneste(x) }, '▶ Pornesc'));
    const n = this.luate.size;
    const facute = Object.entries(S?.facute || {}).filter(([t, k]) => TIPURI[t] && k);
    this.deschide(
      h('h2', {}, '📋 Ce am de făcut'),
      this.O.tura ? h('p', { class: 'f-mic' }, 'Acum ai o tură de lucru: termin-o întâi, apoi alegi o misiune. 🧡') : null,
      m ? h('div', { class: 'om-lista' }, h('b', {}, 'Misiunea de acum'), card(m, true)) : null,
      h('div', { class: 'om-lista' }, h('b', {}, m ? 'Sau alege alta' : 'Alege o misiune'), this.mem.oferte.map((x) => card(x, false))),
      S?.banuti ? h('p', { class: 'f-mic' }, S.banuti.ramase_azi ? `💰 La fiecare misiune: o întrebare. Un răspuns bun aduce ${S.banuti.pe_misiune} bănuți (încă ${S.banuti.ramase_azi} azi).` : 'Azi ai adunat toți bănuții din misiuni. Misiunile se pot face în continuare! 💪') : null,
      h('div', { class: 'om-lista' },
        h('b', {}, `🧩 Piese de puzzle aici: ${n} din ${PIESE}`),
        h('div', { class: 'om-bara' }, h('i', { style: { width: `${(n / PIESE) * 100}%` } })),
        h('small', {}, n >= PIESE ? 'Ai găsit toate piesele din cartierul acesta! 🎉' : 'Se văd pe harta mare (atinge harta mică): mov, unde nu ai fost încă.')),
      facute.length ? h('div', { class: 'om-facute' }, facute.map(([t, k]) => h('span', { class: 'f-pill' }, `${TIPURI[t].icon} ${k}`))) : null,
      h('p', { class: 'f-mic' }, 'Pe Drumul mare: ⛰️ tunelul, 🦘 rampele, ⚡ plăcile turbo, 🚂 trenul și 4 locuri de vizitat. Cu 📯 claxonezi, cu 🌙 se face noapte.'),
      h('button', { class: 'f-btn alb', onclick: () => this.inchide() }, '🚗 La volan'));
  }

  // ---------------------------------------------------------------- 📯 claxonul și 🌙 noaptea
  claxon() {
    try {
      const A = (this.audio ||= new (window.AudioContext || window.webkitAudioContext)());
      const t = A.currentTime;
      const g = A.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      g.gain.setValueAtTime(0.18, t + 0.32);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      const f = A.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1800;
      g.connect(f).connect(A.destination);
      for (const hz of [392, 494]) {
        const o = A.createOscillator();
        o.type = 'square';
        o.frequency.value = hz;
        o.connect(g);
        o.start(t);
        o.stop(t + 0.45);
      }
    } catch {
      /* fără sunet */
    }
    const n = this.O.claxon();
    this.nClaxon = (this.nClaxon || 0) + 1;
    if (this.nClaxon % 4 === 1) this.O.spune(n ? 'Tiit-tiit! Mașinile îți răspund, iar pietonii îți fac cu mâna. 👋' : 'Tiit-tiit! 📯 Claxonul îl folosim doar când e nevoie, ca să nu-i speriem pe ceilalți.', 'fericit');
  }
  noapte() {
    const da = !this.O.eNoapte;
    this.O.setNoapte(da);
    this.btnNoapte.textContent = da ? '☀️' : '🌙';
    this.O.spune(da ? 'S-a făcut noapte! Stâlpii și farurile s-au aprins. 🌙' : 'Bună dimineața! S-a făcut iar zi. ☀️', 'curios');
  }

  // ---------------------------------------------------------------- 🗺️ harta
  /** Harta desenată o dată: străzile, Drumul mare, apa, calea ferată, clădirile și destinațiile. */
  hartaStatica() {
    const L = this.L;
    const g = this.O.g;
    const S = 2; // pixeli pe metru
    const X0 = -Math.max(L.RX + 50, ...L.piete.map((p) => Math.abs(p.x) + 25));
    const Z0 = -Math.max(L.RZ + 50, ...L.piete.map((p) => Math.abs(p.z) + 25));
    const W = Math.ceil(-X0 * 2 * S);
    const H = Math.ceil(-Z0 * 2 * S);
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');
    const X = (x) => (x - X0) * S;
    const Z = (z) => (z - Z0) * S;
    c.fillStyle = this.O.tema.iarba;
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#38bdf8';
    for (const a of L.apa) {
      if (a.fel === 'dr') c.fillRect(X(Math.max(a.x0, X0)), Z(Math.max(a.z0, Z0)), (Math.min(a.x1, -X0) - Math.max(a.x0, X0)) * S, (Math.min(a.z1, -Z0) - Math.max(a.z0, Z0)) * S);
      else {
        c.beginPath();
        c.ellipse(X(a.x), Z(a.z), a.rx * S, a.rz * S, 0, 0, Math.PI * 2);
        c.fill();
      }
    }
    // calea ferată
    c.strokeStyle = '#78350f';
    c.lineWidth = 3 * S;
    c.setLineDash([2 * S, 2 * S]);
    c.beginPath();
    c.moveTo(X(L.cale.x), Z(L.cale.z0));
    c.lineTo(X(L.cale.x), Z(L.cale.z1));
    c.stroke();
    c.setLineDash([]);
    // drumurile
    c.strokeStyle = '#475569';
    c.lineCap = 'round';
    c.lineWidth = 9 * S;
    c.beginPath();
    for (const x of g.XS) {
      c.moveTo(X(x), Z(g.ZS[0]));
      c.lineTo(X(x), Z(g.ZS[g.rows]));
    }
    for (const z of g.ZS) {
      c.moveTo(X(g.XS[0]), Z(z));
      c.lineTo(X(g.XS[g.cols]), Z(z));
    }
    for (const s of L.segmente) {
      c.moveTo(X(s.ax), Z(s.az));
      c.lineTo(X(s.bx), Z(s.bz));
    }
    c.stroke();
    c.fillStyle = '#475569';
    for (const p of L.piete) {
      c.beginPath();
      c.arc(X(p.x), Z(p.z), p.r * S, 0, Math.PI * 2);
      c.fill();
    }
    // tunelul, mai închis
    c.fillStyle = '#1e293b';
    c.fillRect(X(L.tunel.x - 6), Z(L.tunel.z0), 12 * S, (L.tunel.z1 - L.tunel.z0) * S);
    // clădirile (în culorile lor) și destinațiile
    for (const cl of this.O.cladiri) {
      const x = (cl.col - (g.cols - 1) / 2) * 24;
      const z = (cl.rand - (g.rows - 1) / 2) * 24;
      c.fillStyle = cl.culoare || '#e2e8f0';
      c.fillRect(X(x - 6.5), Z(z - 6.5), 13 * S, 13 * S);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `${11 * S}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    for (const cl of this.O.cladiri) c.fillText(cl.icon, X((cl.col - (g.cols - 1) / 2) * 24), Z((cl.rand - (g.rows - 1) / 2) * 24));
    c.font = `${16 * S}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    for (const p of L.piete) c.fillText(p.icon, X(p.x), Z(p.z));
    c.fillText('⛰️', X(L.tunel.x - 16), Z((L.tunel.z0 + L.tunel.z1) / 2));
    return { cv, S, X0, Z0, W, H };
  }
  /** Punctele care se mișcă: tu (săgeata), ținta, piesele, mașinile, trenul, prietenii. */
  puncte(c, X, Z, k, toatePiesele) {
    const O = this.O;
    const L = this.L;
    const punct = (x, z, r, cul, contur = '#fff') => {
      c.beginPath();
      c.arc(X(x), Z(z), r, 0, Math.PI * 2);
      c.fillStyle = cul;
      c.fill();
      if (contur) {
        c.lineWidth = 1.5;
        c.strokeStyle = contur;
        c.stroke();
      }
    };
    L.piese.forEach((q, i) => {
      if (this.luate.has(i)) return;
      if (toatePiesele || Math.hypot(q.x - O.p.x, q.z - O.p.z) < 45) punct(q.x, q.z, 3.2 * k, '#a855f7');
    });
    for (const a of O.lume.ai) punct(a.x, a.z, 2.2 * k, '#e2e8f0', '#334155');
    const tr = O.lume.trenS;
    c.fillStyle = '#16a34a';
    c.fillRect(X(L.cale.x) - 2.5 * k, Z(Math.min(tr.z, tr.z - tr.dir * O.lume.trenLung)), 5 * k, O.lume.trenLung * (Z(1) - Z(0)));
    for (const a of O.amici?.values() || []) if (a.m.g.visible) punct(a.x, a.z, 3 * k, '#3b82f6');
    const t = O.tinta ? { x: (O.tinta.col - (O.g.cols - 1) / 2) * 24, z: (O.tinta.rand - (O.g.rows - 1) / 2) * 24 + 12 } : O.tintaM;
    if (t) punct(t.x, t.z, 4.5 * k, '#f97316');
    // tu: o săgeată în direcția mașinii
    const p = O.p;
    c.save();
    c.translate(X(p.x), Z(p.z));
    c.rotate(-p.h + Math.PI);
    c.beginPath();
    c.moveTo(0, -7 * k);
    c.lineTo(5 * k, 5 * k);
    c.lineTo(0, 2.5 * k);
    c.lineTo(-5 * k, 5 * k);
    c.closePath();
    c.fillStyle = '#ef4444';
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = '#fff';
    c.stroke();
    c.restore();
    return t;
  }
  deseneazaHarta() {
    const cv = this.cv;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = cv.clientWidth || 116;
    if (cv.width !== Math.round(w * dpr)) cv.width = cv.height = Math.round(w * dpr);
    const c = cv.getContext('2d');
    const H = this.harta;
    const R = 75; // metri de jur împrejur
    const k = cv.width / (R * 2); // pixeli pe metru, pe harta mică
    const p = this.O.p;
    c.clearRect(0, 0, cv.width, cv.width);
    c.drawImage(H.cv, (p.x - R - H.X0) * H.S, (p.z - R - H.Z0) * H.S, R * 2 * H.S, R * 2 * H.S, 0, 0, cv.width, cv.width);
    const X = (x) => (x - p.x + R) * k;
    const Z = (z) => (z - p.z + R) * k;
    const t = this.puncte(c, X, Z, dpr * 0.9, false);
    // ținta e departe: o săgeată portocalie pe marginea hărții
    if (t && Math.hypot(t.x - p.x, t.z - p.z) > R * 0.92) {
      const u = Math.atan2(t.z - p.z, t.x - p.x);
      const r = cv.width / 2 - 8 * dpr;
      c.save();
      c.translate(cv.width / 2 + Math.cos(u) * r, cv.width / 2 + Math.sin(u) * r);
      c.rotate(u);
      c.beginPath();
      c.moveTo(7 * dpr, 0);
      c.lineTo(-5 * dpr, -5 * dpr);
      c.lineTo(-5 * dpr, 5 * dpr);
      c.closePath();
      c.fillStyle = '#f97316';
      c.fill();
      c.restore();
    }
  }
  /** Harta mare: tot cartierul, cu toate piesele negăsite. */
  hartaMare() {
    if (this.terminand) return;
    const H = this.harta;
    const lat = Math.min(window.innerWidth - 60, window.innerHeight - 220, 620);
    const cv = h('canvas', { width: Math.round(lat * 1.5), height: Math.round(lat * 1.5 * (H.H / H.W)) });
    cv.style.width = `${lat}px`;
    const c = cv.getContext('2d');
    const k = cv.width / H.W;
    const desen = () => {
      c.drawImage(H.cv, 0, 0, cv.width, cv.height);
      this.puncte(c, (x) => (x - H.X0) * H.S * k, (z) => (z - H.Z0) * H.S * k, 1.6, true);
    };
    desen();
    const ceas = setInterval(() => (cv.isConnected ? desen() : clearInterval(ceas)), 300);
    const n = this.luate.size;
    this.deschide(h('h2', {}, `🗺️ ${this.O.o.cartier?.nume || 'Orașul'}`),
      h('div', { class: 'om-mare', onclick: () => this.inchide() }, cv),
      h('p', { class: 'f-mic f-centru' }, `🔺 Tu · 🟠 unde mergi · 🟣 piese de puzzle (${n} din ${PIESE} găsite) · 🟢 trenul`),
      h('button', { class: 'f-btn alb', onclick: () => this.inchide() }, '🚗 La volan'));
  }

  distruge() {
    clearTimeout(this.tSfat);
    window.removeEventListener('keydown', this.taste);
    this.scoateBagaj();
    // misiunea pornită rămâne în memorie (o reluăm când copilul se întoarce în cartier), dar fără porțile desenate
    if (this.mem.activa?.tip === 'cursa') {
      this.mem.activa.k = 0;
      this.mem.activa.pana = null;
    }
    this.porti = null;
    try {
      this.audio?.close();
    } catch {
      /* nimic */
    }
  }
}

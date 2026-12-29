// Lumea Cuburilor: 📜 provocările de construcție (60, pe 6 insule) și 📜 „Planul meu” pentru prieteni.
// Copilul alege o insulă (🔢 Numărăm, 🔷 Forme și simetrie, 📐 Arii și perimetre, 🍕 Fracții colorate, 🏰 România în
// cuburi, 🐾 Case pentru animale), apoi o provocare. Fiecare are un plan desenat (o soluție-exemplu, văzută de sus,
// ca să se înțeleagă și fără citit). Pe insulă se marchează locul de construit (plăcuțe galbene); copilul construiește
// acolo cum vrea, iar sus se bifează regulile (aceleași ca pe server: lume-reguli.mjs). 👻 arată exemplul pe insulă,
// cub cu cub. La „✅ Gata!”, insula se salvează, serverul verifică și dă premiul (o singură dată): cuburi, câțiva
// bănuți 💰 și, la unele, animăluțe. ⭐ A doua stea: aceleași reguli, cu mai puține cuburi.
import * as THREE from '/vendor/three/three.module.min.js';
import { sarbatoare, ton } from './lume-viata.js';
import { ICON, CULORI } from './lume.js';
import * as R from './lume-reguli.mjs';

const NATURAL = new Set([1, 2, 3, 4, 11]); // iarbă, pământ, piatră, nisip, zăpadă: aici se poate construi
const ANIMAL_ICON = { pisica: '🐱', oaie: '🐑', rata: '🦆', purcel: '🐷', gaina: '🐔' };
const ANIMAL_NUME = { pisica: '🐱 Pisicuța', oaie: '🐑 Oițele', rata: '🦆 Rățuștele', purcel: '🐷 Purcelușul', gaina: '🐔 Găinușa' };
const PLAN_NOU = { w: 6, d: 6, h: 6 };
const PLAN_MAX = 40;

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const buton = (cls, text, f, titlu) => {
  const b = el('button', cls, text);
  if (titlu) b.title = titlu;
  b.onclick = (e) => (e.stopPropagation(), f());
  return b;
};

// ---------- planul desenat: cuburile văzute din colț (izometric), pe o pânză mică ----------
function nuanta(hex, k) {
  const n = parseInt((hex || '#cbd5e1').slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
/** Desenul unei construcții ([[x, y, z, cub, oricare]]), cât să încapă în px × px. */
export function desen(celule, px = 96) {
  const cv = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = cv.height = Math.round(px * dpr);
  cv.style.width = cv.style.height = `${px}px`;
  cv.className = 'lume-desen';
  const g = cv.getContext('2d');
  if (!celule.length) return cv;
  const c = Math.cos(Math.PI / 6);
  const pr = (x, y, z) => [(x - z) * c, (x + z) * 0.5 - y];
  let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [x, y, z] of celule)
    for (const [a, b, d] of [[0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0], [1, 1, 0], [0, 1, 1], [1, 1, 1]]) {
      const [sx, sy] = pr(x + a, y + b, z + d);
      x0 = Math.min(x0, sx);
      x1 = Math.max(x1, sx);
      y0 = Math.min(y0, sy);
      y1 = Math.max(y1, sy);
    }
  const W = cv.width;
  const s = (0.9 * W) / Math.max(x1 - x0, y1 - y0, 3);
  const ox = (W - (x1 - x0) * s) / 2 - x0 * s;
  const oy = (W - (y1 - y0) * s) / 2 - y0 * s;
  const are = new Set(celule.map(([x, y, z]) => `${x},${y},${z}`));
  const P = (x, y, z) => {
    const [sx, sy] = pr(x, y, z);
    return [ox + sx * s, oy + sy * s];
  };
  const fata = (pts, culoare) => {
    g.beginPath();
    pts.forEach(([a, b], k) => (k ? g.lineTo(a, b) : g.moveTo(a, b)));
    g.closePath();
    g.fillStyle = culoare;
    g.fill();
    g.stroke();
  };
  g.lineWidth = Math.max(1, s / 22);
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(15,23,42,0.45)';
  for (const [x, y, z, v, oricare] of [...celule].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]) || a[1] - b[1])) {
    const baza = oricare ? '#e2e8f0' : CULORI[v] || '#cbd5e1';
    g.globalAlpha = v === 10 ? 0.8 : 1;
    if (!are.has(`${x},${y + 1},${z}`)) fata([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], nuanta(baza, 0.25));
    if (!are.has(`${x + 1},${y},${z}`)) fata([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], nuanta(baza, -0.12));
    if (!are.has(`${x},${y},${z + 1}`)) fata([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], nuanta(baza, -0.3));
  }
  g.globalAlpha = 1;
  return cv;
}

/** Locul de construit pentru un exemplu (la fel ca pe server: un cub liber de jur împrejur, între 4 și 7). */
export function zonaPentru(celule) {
  const m = R.masuri(celule);
  const lat = (n) => Math.max(4, Math.min(7, n + 2));
  return { w: lat(m.w), d: lat(m.d), h: m.h };
}
const textPremiu = (p) => [p.premiu.bani ? `💰${p.premiu.bani}` : '', ...Object.entries(p.premiu.cuburi || {}).map(([id, n]) => `${ICON[id] || '🧱'}${n}`), ...[...new Set(p.animale || [])].map((a) => ANIMAL_ICON[a] || '')].filter(Boolean).join(' ');
const prenume = (p) => p?.first_name || 'prietenul tău';

export class Provocari {
  constructor(lume, date) {
    this.L = lume;
    this.insule = date.provocari.insule || [];
    this.lista = date.provocari.lista || [];
    this.facute = { ...(date.provocari.facute || {}) };
    this.planuri = date.provocari.planuri || { primite: [], trimise: [] };
    this.prieteni = date.prieteni || [];
    this.zona = null;
    // planul fantomă (exemplul pe insulă) și plăcuțele locului de construit
    this.matF = new THREE.MeshBasicMaterial({ map: texFantoma(), transparent: true, opacity: 0.75, depthWrite: false });
    this.geoF = new THREE.BoxGeometry(1.03, 1.03, 1.03);
    this.matZ = new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.5, depthWrite: false });
    this.geoZ = new THREE.BoxGeometry(0.92, 0.06, 0.92);
    this.fantoma = null;
    this.placi = null;
    this.banner = el('div', 'lume-plan');
    this.banner.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.banner.hidden = true;
    lume.el.append(this.banner);
    // un loc de construit început data trecută continuă
    const z = date.provocari.zona;
    if (z) {
      const ce = this.ceDin(z.tinta);
      if (ce) this.puneZona(z, ce);
    }
  }
  ceDin(tinta) {
    if (tinta === 'nou') return { tip: 'nou' };
    if (tinta.startsWith('plan:')) {
      const plan = this.planuri.primite.find((p) => `plan:${p.id}` === tinta);
      return plan && { tip: 'plan', plan };
    }
    const p = this.lista.find((x) => `p:${x.id}` === tinta);
    return p && { tip: 'p', p };
  }

  // ---------- panoul provocărilor ----------
  panou(...copii) {
    this.inchide();
    const strat = el('div', 'lume-prov');
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    const p = el('div', 'lume-prov-panou');
    p.append(...copii.filter(Boolean));
    strat.append(p);
    strat.addEventListener('click', (e) => e.target === strat && strat.remove());
    this.L.el.append(strat);
    return p;
  }
  inchide() {
    this.L.el.querySelector('.lume-prov')?.remove();
  }
  acumConstruiesti() {
    if (!this.zona) return null;
    const a = el('div', 'lume-prov-acum');
    const t = el('span');
    t.append('Acum construiești: ', el('b', '', this.titluZona()));
    a.append(t, buton('f-btn alb', '✖ Renunț', () => (this.opreste(), this.inchide(), this.L.mesaj('Ai renunțat. Poți alege altă provocare oricând. 📜'))));
    return a;
  }
  titluZona() {
    const ce = this.zona?.ce;
    if (!ce) return '';
    if (ce.tip === 'p') return `${ce.p.icon} ${ce.p.titlu}`;
    if (ce.tip === 'plan') return `${ce.plan.icon} Planul de la ${prenume(ce.plan.de_la)}`;
    return '📜 Planul meu';
  }
  /** Primul ecran: cele 6 insule, plus „Planul meu” și planurile de la prieteni. */
  deschide() {
    const gata = this.lista.filter((p) => this.facute[p.id]).length;
    const grila = el('div', 'lume-insule');
    for (const ins of this.insule) {
      const ale = this.lista.filter((p) => p.insula === ins.id);
      const f = ale.filter((p) => this.facute[p.id]).length;
      const stele = ale.filter((p) => this.facute[p.id]?.stea).length;
      const b = buton('lume-insula', '', () => this.insula(ins.id));
      b.style.background = ins.culoare;
      b.dataset.insula = ins.id;
      b.append(el('span', 'ic', ins.icon), el('b', '', ins.nume), el('small', 'cl', `clasa ${ins.clasa}`), el('small', 'pr', `✅ ${f} din ${ale.length}${stele ? ` · ⭐ ${stele}` : ''}`));
      grila.append(b);
    }
    const noi = this.planuri.primite.filter((p) => !p.construit).length;
    const prieteni = el('div', 'lume-insule doua');
    const pm = buton('lume-insula plan', '', () => this.planulMeu());
    pm.append(el('span', 'ic', '📜'), el('b', '', 'Planul meu'), el('small', 'cl', 'Fă un plan pentru un prieten'));
    const pr = buton('lume-insula plan', '', () => this.dePrieteni());
    pr.append(el('span', 'ic', '📬'), el('b', '', 'De la prieteni'), el('small', 'cl', noi ? `${noi} ${noi === 1 ? 'plan nou' : 'planuri noi'}` : 'Planurile prietenilor'));
    if (noi) pr.append(el('span', 'nou', String(noi)));
    prieteni.append(pm, pr);
    this.panou(
      el('h2', '', '📜 Provocări de construcție'),
      el('p', 'sub', `Alege o insulă și construiește! Ai făcut ${gata} din ${this.lista.length} provocări.`),
      this.acumConstruiesti(), grila, prieteni,
      buton('f-btn alb', 'Închide', () => this.inchide()));
    this.L.o.spune?.('Alege o provocare și construiește după plan!');
  }
  /** O insulă: provocările ei, de la ușor la greu, fiecare cu planul desenat. */
  insula(id) {
    const ins = this.insule.find((x) => x.id === id);
    const lista = el('div', 'lume-prov-lista');
    for (const p of this.lista.filter((x) => x.insula === id)) {
      const f = this.facute[p.id];
      const b = buton(`lume-prov-card ${f ? 'gata' : ''} ${this.zona?.ce.p?.id === p.id ? 'acum' : ''}`, '', () => this.arata(p));
      b.dataset.id = p.id;
      const t = el('span', 't');
      t.append(el('b', '', `${p.icon} ${p.titlu}`), el('small', 'tema', `clasa ${p.clasa}`), el('small', 'reg', p.reguli.map((r) => R.eticheta(r)).join(' · ')));
      const stare = f ? `✅ Gata!${p.stea ? (f.stea ? ' ⭐⭐' : ` · ⭐ a doua stea: cel mult ${R.cuburi(p.stea)}`) : ''}` : `🎁 ${textPremiu(p)}${p.stea ? ` · ⭐ cu cel mult ${R.cuburi(p.stea)}` : ''}`;
      t.append(el('small', 'pr', stare));
      b.append(desen(p.celule, 64), t);
      lista.append(b);
    }
    const sus = el('div', 'lume-prov-sus');
    sus.append(buton('f-btn alb', '← Insulele', () => this.deschide()), el('h2', '', `${ins.icon} ${ins.nume}`));
    this.panou(sus, el('p', 'sub', `Clasa ${ins.clasa}. Atinge o provocare ca să vezi planul.`), this.acumConstruiesti(), lista);
  }
  /** Planul unei provocări: desenul mare, ce ai de făcut, regulile; apoi „Construiesc”. */
  arata(p, { inapoi = () => this.insula(p.insula) } = {}) {
    const f = this.facute[p.id];
    const reg = el('ul', 'lume-reguli');
    for (const r of p.reguli) reg.append(el('li', '', R.eticheta(r)));
    if (p.stea) reg.append(el('li', 'stea', `⭐ A doua stea: aceleași reguli, cu cel mult ${R.cuburi(p.stea)}.`));
    const rand = el('div', 'rand');
    rand.append(buton('btn-mare', f ? '🏗️ Construiesc din nou' : '🏗️ Construiesc', () => (this.inchide(), this.incepe({ tip: 'p', p }))), buton('f-btn alb', '← Înapoi', inapoi));
    this.panou(
      el('h2', '', `${p.icon} ${p.titlu}`),
      el('p', 'sub', `clasa ${p.clasa}${f ? ' · ✅ ai făcut-o' : ''}${f?.stea ? ' · ⭐⭐' : ''}`),
      wrapDesen(desen(p.celule, 200)),
      el('p', 'txt', p.text), reg,
      p.muzeu ? el('p', 'muzeu', `${p.muzeu.sala_icon || '🏛️'} La Muzeul meu, în sala „${p.muzeu.sala_nume}”: ${p.muzeu.nume}.`) : null,
      el('p', 'pr', `🎁 Premiul: ${textPremiu(p)}${f ? ' (l-ai primit deja)' : ''}`),
      rand);
  }

  // ---------- 📜 „Planul meu” și planurile de la prieteni ----------
  planulMeu() {
    const lista = el('div', 'lume-prov-lista');
    for (const p of this.planuri.trimise) {
      const c = el('div', `lume-prov-card ${p.construit ? 'gata' : ''}`);
      const t = el('span', 't');
      t.append(el('b', '', `${p.icon} pentru ${prenume(p.pentru)}`), el('small', 'reg', p.reguli.map((r) => R.eticheta(r)).join(' · ')),
        el('small', 'pr', p.construit ? `✓ ${prenume(p.pentru)} a construit planul tău` : '⏳ Încă nu l-a construit'));
      c.append(desen(p.celule, 64), t);
      lista.append(c);
    }
    const sus = el('div', 'lume-prov-sus');
    sus.append(buton('f-btn alb', '← Insulele', () => this.deschide()), el('h2', '', '📜 Planul meu'));
    const fara = !this.prieteni.length;
    this.panou(sus,
      el('p', 'sub', fara ? 'Ca să trimiți un plan ai nevoie de un prieten. Roagă-ți părinții să adauge un prieten (în zona părinților, la „Prieteni”).' : 'Construiește ceva mic, alege o regulă și trimite planul unui prieten. Prietenul îl construiește pe insula lui.'),
      this.acumConstruiesti(),
      fara ? null : buton('btn-mare', '📐 Fac un plan nou', () => (this.inchide(), this.incepe({ tip: 'nou' }))),
      this.planuri.trimise.length ? el('h3', '', 'Planurile trimise') : null,
      this.planuri.trimise.length ? lista : null);
  }
  dePrieteni() {
    const lista = el('div', 'lume-prov-lista');
    for (const plan of this.planuri.primite) {
      const b = buton(`lume-prov-card ${plan.construit ? 'gata' : ''}`, '', () => (this.inchide(), this.incepe({ tip: 'plan', plan })));
      b.dataset.plan = plan.id;
      const t = el('span', 't');
      t.append(el('b', '', `${plan.icon} Planul de la ${prenume(plan.de_la)}`), el('small', 'reg', plan.reguli.map((r) => R.eticheta(r)).join(' · ')),
        el('small', 'pr', plan.construit ? '✅ L-ai construit!' : '🏗️ Atinge ca să-l construiești'));
      b.append(desen(plan.celule, 64), t);
      lista.append(b);
    }
    const sus = el('div', 'lume-prov-sus');
    sus.append(buton('f-btn alb', '← Insulele', () => this.deschide()), el('h2', '', '📬 De la prieteni'));
    this.panou(sus, el('p', 'sub', this.planuri.primite.length ? 'Planurile trimise de prietenii tăi. Construiește-le pe insula ta!' : 'Încă nu ți-a trimis nimeni un plan. Poți trimite tu primul, din „📜 Planul meu”!'), this.acumConstruiesti(), lista);
  }

  // ---------- locul de construit ----------
  marimeFor(ce) {
    if (ce.tip === 'p') return ce.p.zona;
    if (ce.tip === 'plan') return zonaPentru(ce.plan.celule);
    return PLAN_NOU;
  }
  /** Înălțimea pământului: cel mai de sus cub (orice cub) din coloană. */
  sus(x, z) {
    for (let y = this.L.Y - 1; y > 0; y--) if (this.L.get(x, y, z)) return y;
    return 0;
  }
  /** Locurile bune: pe pământ (nu pe apă, nu peste copaci sau construcții), cât mai drept, aproape de mijloc. */
  locuri(m) {
    const L = this.L;
    const cam = L.camera.position;
    const ux = cam.x - L.X / 2;
    const uz = cam.z - L.Z / 2;
    const lu = Math.hypot(ux, uz) || 1;
    const px = L.X / 2 + (ux / lu) * 3;
    const pz = L.Z / 2 + (uz / lu) * 3;
    const buni = [];
    const orient = m.w === m.d ? [[m.w, m.d]] : [[m.w, m.d], [m.d, m.w]];
    for (const strict of [true, false]) {
      for (const [w, d] of orient)
        for (let ax = 0; ax + w <= L.X; ax++)
          for (let az = 0; az + d <= L.Z; az++) {
            let min = Infinity;
            let max = -Infinity;
            let rau = 0;
            let bun = true;
            for (let dx = 0; dx < w && bun; dx++)
              for (let dz = 0; dz < d; dz++) {
                const y = this.sus(ax + dx, az + dz);
                const v = L.get(ax + dx, y, az + dz);
                if (v === 10 || v === 5 || v === 6 || y < 1) {
                  bun = false;
                  break;
                }
                if (!NATURAL.has(v)) rau++;
                min = Math.min(min, y);
                max = Math.max(max, y);
              }
            if (!bun || max + 1 + m.h > L.Y) continue;
            if (strict ? rau : rau > (w * d) / 3) continue;
            const dist = Math.hypot(ax + w / 2 - px, az + d / 2 - pz);
            buni.push({ x: ax, z: az, w, d, scor: (max - min) * 3 + rau * 2 + dist * 0.6 });
          }
      if (buni.length) break;
    }
    buni.sort((a, b) => a.scor - b.scor);
    const alese = [];
    for (const b of buni) {
      if (alese.some((a) => Math.abs(a.x - b.x) < 3 && Math.abs(a.z - b.z) < 3)) continue;
      alese.push(b);
      if (alese.length >= 8) break;
    }
    return alese;
  }
  async incepe(ce, loc = null) {
    const L = this.L;
    const m = this.marimeFor(ce);
    if (!loc) {
      this.locuriLibere = this.locuri(m);
      this.alLocului = 0;
      loc = this.locuriLibere[0];
    }
    if (!loc) return L.mesaj('Nu am găsit un loc liber pe insulă. Fă puțin loc (sapă) și încearcă din nou! ⛏️');
    try {
      await L.salveazaSigur();
      const corp = ce.tip === 'p' ? { id: ce.p.id } : ce.tip === 'plan' ? { plan: ce.plan.id } : { nou: true };
      const r = await L.o.api('zona', { ...corp, x: loc.x, z: loc.z, w: loc.w, d: loc.d });
      this.puneZona(r.zona, ce);
      L.mesaj(ce.tip === 'nou' ? '📜 Construiește planul pe plăcuțele galbene.' : '🏗️ Construiește pe plăcuțele galbene!');
      ton(660, 0.1, 0, 0.1, 'triangle', 990);
    } catch (e) {
      L.mesaj(e.message);
    }
  }
  /** 🔄 Mută locul de construit în următorul loc liber. */
  async altLoc() {
    if (!this.zona) return;
    const ce = this.zona.ce;
    if (!this.locuriLibere?.length) this.locuriLibere = this.locuri(this.marimeFor(ce));
    if (this.locuriLibere.length < 2) return this.L.mesaj('Nu mai am alt loc liber.');
    this.alLocului = ((this.alLocului || 0) + 1) % this.locuriLibere.length;
    await this.incepe(ce, this.locuriLibere[this.alLocului]);
  }
  puneZona(z, ce) {
    const fantoma = this.zona && this.zona.ce === ce ? this.zona.fantomaPornita : ce.tip === 'p' ? !!ce.p.fantoma : ce.tip === 'plan' && ce.plan.reguli[0]?.tip === 'copie';
    this.zona = { ...z, ce, fantomaPornita: fantoma };
    this.terminat = false;
    this.L.privesteSpre(z.x + z.w / 2, z.z + z.d / 2);
    this.deseneazaPlaci();
    this.laSchimbare();
  }
  jos(dx, dz) {
    return this.zona.baza[dx + dz * this.zona.w];
  }
  /** Cuburile din locul de construit, ca pe server: y de la pământul din fiecare coloană. */
  celule() {
    const z = this.zona;
    const out = [];
    for (let dz = 0; dz < z.d; dz++)
      for (let dx = 0; dx < z.w; dx++)
        for (let y = this.jos(dx, dz); y < this.L.Y; y++) {
          const v = this.L.get(z.x + dx, y, z.z + dz);
          if (v) out.push([dx, y - this.jos(dx, dz), dz, v]);
        }
    return out;
  }
  reguli() {
    const ce = this.zona?.ce;
    if (!ce) return [];
    if (ce.tip === 'p') return ce.p.reguli;
    if (ce.tip === 'plan') return ce.plan.reguli;
    return [{ tip: 'numar', min: 2, max: PLAN_MAX }];
  }
  /** Exemplul pus în mijlocul locului (rotit, dacă locul e întors). */
  exemplu() {
    const z = this.zona;
    const ce = z.ce;
    let c = ce.tip === 'p' ? ce.p.celule : ce.tip === 'plan' ? ce.plan.celule : [];
    if (!c.length) return [];
    let m = R.masuri(c);
    const ze = this.marimeFor(ce);
    if (z.w !== ze.w && z.w === ze.d) {
      c = c.map(([x, y, q, v, o]) => [m.d - 1 - q, y, x, v, o]);
      m = R.masuri(c);
    }
    const ox = Math.floor((z.w - m.w) / 2);
    const oz = Math.floor((z.d - m.d) / 2);
    return c.map(([x, y, q, v, o]) => [x + ox, y, q + oz, v, o]);
  }
  deseneazaPlaci() {
    const L = this.L;
    if (this.placi) {
      L.scene.remove(this.placi);
      this.placi.dispose();
      this.placi = null;
    }
    const z = this.zona;
    if (!z) return;
    const m = new THREE.InstancedMesh(this.geoZ, this.matZ, z.w * z.d);
    const m4 = new THREE.Matrix4();
    let k = 0;
    for (let dz = 0; dz < z.d; dz++)
      for (let dx = 0; dx < z.w; dx++) {
        m4.makeTranslation(z.x + dx + 0.5, this.jos(dx, dz) + 0.04, z.z + dz + 0.5);
        m.setMatrixAt(k++, m4);
      }
    m.renderOrder = 2;
    L.scene.add(m);
    this.placi = m;
  }

  /** După fiecare cub pus sau săpat: bifele de sus, exemplul-fantomă și plăcuțele. */
  laSchimbare() {
    const L = this.L;
    if (this.fantoma) {
      L.scene.remove(this.fantoma);
      this.fantoma.dispose();
      this.fantoma = null;
    }
    const z = this.zona;
    if (!z) {
      this.banner.hidden = true;
      this.deseneazaPlaci();
      return;
    }
    const c = this.celule();
    const rez = R.verifica(this.reguli(), c);
    this.ok = c.length > 0 && rez.every((r) => r.ok);
    // 👻 exemplul: doar cuburile care lipsesc (albe = orice cub, colorate = cubul acela)
    if (z.fantomaPornita) {
      const lipsa = this.exemplu().filter(([x, y, q, v, o]) => {
        const are = L.get(z.x + x, this.jos(x, q) + y, z.z + q);
        return o ? !are : are !== v;
      });
      if (lipsa.length) {
        const m = new THREE.InstancedMesh(this.geoF, this.matF, lipsa.length);
        const m4 = new THREE.Matrix4();
        const col = new THREE.Color();
        lipsa.forEach(([x, y, q, v, o], k) => {
          m4.makeTranslation(z.x + x + 0.5, this.jos(x, q) + y + 0.5, z.z + q + 0.5);
          m.setMatrixAt(k, m4);
          col.set(o ? '#ffffff' : CULORI[v] || '#ffffff');
          m.setColorAt(k, col);
        });
        m.renderOrder = 3;
        L.scene.add(m);
        this.fantoma = m;
      }
    }
    // bannerul: ce construiești, bifele regulilor, câte cuburi ai pus
    const ce = z.ce;
    const b = this.banner;
    b.hidden = false;
    b.replaceChildren();
    const sus = el('div', 'r1');
    const pz = buton('poza', '', () => this.mareZona(), 'Vezi planul');
    pz.append(ce.tip === 'nou' ? el('span', 'ic', '📜') : desen(ce.tip === 'p' ? ce.p.celule : ce.plan.celule, 44));
    const t = el('span', 't');
    const stea = ce.tip === 'p' && ce.p.stea ? ` · ⭐ ≤ ${ce.p.stea}` : '';
    t.append(el('b', '', this.titluZona()), el('small', '', `🧱 ${R.cuburi(c.length)}${stea}`));
    sus.append(pz, t);
    if (ce.tip !== 'nou') sus.append(buton(`mic ${z.fantomaPornita ? 'ales' : ''}`, '👻', () => ((z.fantomaPornita = !z.fantomaPornita), this.laSchimbare()), z.fantomaPornita ? 'Ascunde exemplul de pe insulă' : 'Arată exemplul pe insulă, cub cu cub'));
    sus.append(buton('mic', '🔄', () => this.altLoc(), 'Mută locul de construit'), buton('mic', '✖', () => (this.opreste(), this.L.mesaj('Ai renunțat. Găsești provocările la 📜 Provocări.')), 'Renunță'));
    const bife = el('div', 'bife');
    if (ce.tip === 'nou') bife.append(el('span', `bifa ${c.length >= 2 && c.length <= PLAN_MAX ? 'ok' : ''}`, `🧱 între 2 și ${PLAN_MAX} de cuburi`));
    else for (const r of rez) bife.append(el('span', `bifa ${r.ok ? 'ok' : ''}`, `${r.ok ? '✅' : '⬜'} ${r.text}${!r.ok && r.acum != null && r.acum !== '' && c.length ? ` · acum ${r.acum}` : ''}`));
    const gata = ce.tip === 'nou'
      ? buton(`gata ${c.length >= 2 && c.length <= PLAN_MAX ? 'poate' : ''}`, '📨 Trimite', () => this.trimite())
      : buton(`gata ${this.ok ? 'poate' : ''}`, '✅ Gata!', () => this.verifica());
    b.append(sus, bife, gata);
  }
  /** Desenul mare și ce ai de făcut (din banner). */
  mareZona() {
    const ce = this.zona?.ce;
    if (!ce) return;
    if (ce.tip === 'p') return this.arata(ce.p, { inapoi: () => this.inchide() });
    const c = ce.tip === 'plan' ? ce.plan.celule : R.normal(this.celule());
    const reg = el('ul', 'lume-reguli');
    for (const r of ce.tip === 'plan' ? ce.plan.reguli : []) reg.append(el('li', '', R.eticheta(r)));
    this.panou(el('h2', '', this.titluZona()), wrapDesen(desen(c, 200)),
      el('p', 'txt', ce.tip === 'plan' ? `${prenume(ce.plan.de_la)} ți-a trimis planul ăsta. Construiește-l pe insula ta!` : 'Construiește planul pe plăcuțele galbene, apoi apasă „📨 Trimite”.'),
      ce.tip === 'plan' ? reg : null, buton('f-btn alb', 'Închide', () => this.inchide()));
  }
  pas() {
    if (this.fantoma) this.matF.opacity = 0.55 + Math.sin(performance.now() / 260) * 0.2;
    if (this.placi) this.matZ.opacity = 0.4 + Math.sin(performance.now() / 400) * 0.12;
  }
  async opreste() {
    const aveam = !!this.zona;
    this.zona = null;
    this.laSchimbare();
    if (aveam) await this.L.o.api('zona/renunt', {}).catch(() => {});
  }

  /** ✅ Gata: întâi bifele de pe telefon, apoi serverul (pe insula salvată). */
  async verifica() {
    const L = this.L;
    const z = this.zona;
    if (!z || this.terminat) return;
    const c = this.celule();
    if (!this.ok) {
      const r = R.verifica(this.reguli(), c).find((x) => !x.ok);
      this.banner.classList.remove('nu');
      void this.banner.offsetWidth;
      this.banner.classList.add('nu');
      return L.mesaj(c.length ? `Încă nu e: ${r.text}${r.acum != null && r.acum !== '' ? ` (acum: ${r.acum})` : ''}` : 'Pune cuburile pe plăcuțele galbene. 🧱');
    }
    this.terminat = true;
    const ce = z.ce;
    try {
      await L.salveazaSigur();
      const r = await L.o.api('provocare', ce.tip === 'p' ? { id: ce.p.id } : { plan: ce.plan.id });
      if (r.inventar) L.setInventar(r.inventar);
      L.o.laBani?.(r.bani);
      this.zona = null;
      this.laSchimbare();
      if (ce.tip === 'plan') return this.gataPlan(ce.plan, r);
      this.facute = r.facute || this.facute;
      this.gataProvocare(ce.p, r, z);
    } catch (e) {
      this.terminat = false;
      L.mesaj(e.message);
    }
  }
  gataProvocare(p, r, z) {
    const L = this.L;
    const premii = [];
    if (r.premiu?.bani) premii.push(`💰 +${r.premiu.bani} ${r.premiu.bani === 1 ? 'bănuț' : 'bănuți'}`);
    for (const c of r.premiu?.cuburi || []) premii.push(`+${c.n} ${ICON[c.id] || ''} ${c.nume}`);
    const animale = [...new Set(r.premiu?.animale || [])];
    for (const an of animale) premii.push(`${ANIMAL_NUME[an] || an} ${an === 'oaie' || an === 'rata' ? 'vin' : 'vine'} pe insulă!`);
    (r.premiu?.animale || []).forEach((an, k) => L.viata.adaugaAnimal(an, { x: z.x + z.w / 2 + (k ? 0.6 : -0.6), z: z.z + z.d / 2 }, 10 + k));
    let text = `${R.cuburi(r.n)} · ${p.reguli.map((x) => R.eticheta(x)).join(' · ')}`;
    if (r.stea?.noua) premii.unshift('⭐⭐ A doua stea: cu mai puține cuburi!');
    else if (r.stea && !r.stea.are) text += ` · ⭐ A doua stea: încearcă cu cel mult ${R.cuburi(r.stea.max)}!`;
    if (r.deja && !premii.length) premii.push('Premiul l-ai primit deja data trecută.');
    if (p.muzeu) text += ` · ${p.muzeu.sala_icon || '🏛️'} Vezi și la Muzeul meu: ${p.muzeu.nume}.`;
    const urm = this.lista.find((x) => x.insula === p.insula && !this.facute[x.id]) || this.lista.find((x) => !this.facute[x.id]);
    sarbatoare(L, {
      icon: r.stea?.are ? '⭐' : p.icon,
      titlu: `Bravo! Ai construit ${p.titlu}!`,
      text,
      premii,
      butoane: [
        urm ? { t: `${urm.icon} Următoarea: ${urm.titlu}`, mare: true, f: () => this.arata(urm) } : { t: '🏗️ Construiesc liber', mare: true },
        r.stea && !r.stea.are ? { t: '⭐ Încerc cu mai puține', f: () => this.incepe({ tip: 'p', p }) } : null,
        { t: '📜 Toate provocările', f: () => this.deschide() },
      ].filter(Boolean),
    });
  }
  gataPlan(plan, r) {
    this.planuri = r.planuri || this.planuri;
    sarbatoare(this.L, {
      icon: plan.icon,
      titlu: `Bravo! Ai construit planul de la ${prenume(plan.de_la)}!`,
      text: `${prenume(plan.de_la)} va vedea că ai construit planul ✓`,
      premii: r.premiu?.bani ? [`💰 +${r.premiu.bani} bănuț`] : [],
      butoane: [{ t: '📬 Alte planuri', mare: true, f: () => this.dePrieteni() }, { t: '🏗️ Construiesc liber' }],
    });
  }

  /** 📨 Planul meu e gata: copilul alege regula (din listă), semnul și prietenii. */
  trimite() {
    const c = R.normal(this.celule());
    if (c.length < 2 || c.length > PLAN_MAX) return this.L.mesaj(`Un plan are între 2 și ${PLAN_MAX} de cuburi.`);
    const stare = { regula: 'copie', icon: R.ICONURI_PLAN[0], pentru: new Set(this.prieteni.length === 1 ? [this.prieteni[0].id] : []) };
    const reguli = el('div', 'lume-alege');
    const semne = el('div', 'lume-alege semne');
    const prieteni = el('div', 'lume-alege');
    const mesaj = el('p', 'sub');
    const trimite = buton('btn-mare', '📨 Trimite planul', async () => {
      if (!stare.pentru.size) return (mesaj.textContent = 'Alege cui trimiți planul. 👆');
      try {
        trimite.disabled = true;
        await this.L.salveazaSigur();
        const r = await this.L.o.api('planuri', { regula: stare.regula, icon: stare.icon, pentru: [...stare.pentru] });
        this.planuri = r.planuri;
        this.zona = null;
        this.laSchimbare();
        this.inchide();
        const cui = this.prieteni.filter((p) => stare.pentru.has(p.id)).map((p) => p.first_name).join(', ');
        sarbatoare(this.L, { icon: '📨', titlu: 'Planul a plecat!', text: `${cui} îl găsește la „📬 De la prieteni”. Când îl construiește, vezi aici: ✓.`, butoane: [{ t: '📜 Planul meu', mare: true, f: () => this.planulMeu() }, { t: '🏗️ Construiesc liber' }] });
      } catch (e) {
        trimite.disabled = false;
        mesaj.textContent = e.message;
      }
    });
    const deseneaza = () => {
      reguli.replaceChildren(...R.REGULI_PLAN.map((x) => {
        const reg = R.reguliPlan(x.id, c);
        const b = buton(`lume-opt ${stare.regula === x.id ? 'ales' : ''}`, '', () => ((stare.regula = x.id), deseneaza()));
        b.disabled = !reg;
        b.append(el('span', 'ic', x.icon), el('b', '', x.t), el('small', '', reg ? reg.map((q) => R.eticheta(q)).join(' · ') : x.sub));
        return b;
      }));
      semne.replaceChildren(...R.ICONURI_PLAN.map((ic) => buton(`lume-opt semn ${stare.icon === ic ? 'ales' : ''}`, ic, () => ((stare.icon = ic), deseneaza()))));
      prieteni.replaceChildren(...this.prieteni.map((p) => {
        const b = buton(`lume-opt prieten ${stare.pentru.has(p.id) ? 'ales' : ''}`, '', () => (stare.pentru.has(p.id) ? stare.pentru.delete(p.id) : stare.pentru.size < 5 && stare.pentru.add(p.id), deseneaza()));
        b.append(el('span', 'ic', p.gender === 'F' ? '👧' : '👦'), el('b', '', p.first_name), el('small', '', stare.pentru.has(p.id) ? '✓' : ''));
        return b;
      }));
    };
    deseneaza();
    this.panou(el('h2', '', '📨 Trimite planul'), wrapDesen(desen(c, 160)), el('h3', '', '1. Ce trebuie să construiască prietenul?'), reguli,
      el('h3', '', '2. Alege un semn'), semne, el('h3', '', '3. Cui îl trimiți?'), prieteni, mesaj,
      (() => {
        const r = el('div', 'rand');
        r.append(trimite, buton('f-btn alb', 'Mai construiesc', () => this.inchide()));
        return r;
      })());
  }

  distruge() {
    this.banner.remove();
    this.inchide();
  }
}

function wrapDesen(cv) {
  const d = el('div', 'lume-desen-mare');
  d.append(cv);
  return d;
}
/** Textura „fantomă”: ramă albă, mijloc aproape transparent (se colorează pe fiecare cub). */
function texFantoma() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 16;
  const g = cv.getContext('2d');
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.fillRect(0, 0, 16, 16);
  g.fillStyle = 'rgba(255,255,255,0.95)';
  g.fillRect(0, 0, 16, 2);
  g.fillRect(0, 14, 16, 2);
  g.fillRect(0, 0, 2, 16);
  g.fillRect(14, 0, 2, 16);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  return t;
}

// ---------- stilurile uneltelor noi (puse o singură dată în pagină) ----------
export function stiluri() {
  if (document.getElementById('lume-stiluri-noi')) return;
  const st = document.createElement('style');
  st.id = 'lume-stiluri-noi';
  st.textContent = `
  .lume-unelte { position: absolute; left: calc(8px + env(safe-area-inset-left)); top: 70px; display: grid; gap: 5px; z-index: 2; }
  .lume-unealta { width: 54px; min-height: 48px; border: 2px solid transparent; border-radius: 14px; background: #ffffffe0; box-shadow: 0 2px 6px #0003; display: grid; justify-items: center; align-content: center; padding: 3px 2px; font: inherit; cursor: pointer; color: #1e293b; touch-action: manipulation; }
  .lume-unealta .ic { font-size: 1.25rem; line-height: 1.1; }
  .lume-unealta small { font-size: .6rem; font-weight: 900; line-height: 1.1; }
  .lume-unealta.ales { border-color: #f59e0b; background: #fef3c7; }
  .lume-unealta.prov { background: #fde68a; }
  .lume-unealta:disabled { opacity: .45; }
  .lume-unealta.comoara { background: #1e293be6; color: #fff; }
  .lume-unealta.comoara.fierbinte { background: #dc2626; animation: lume-puls .8s ease-in-out infinite; }
  @keyframes lume-puls { 50% { transform: scale(1.08); } }
  /* pe telefonul ținut în picioare, butoanele Construiește / Explorează stau în bara de sus (nu peste Mină și magazin) */
  @media (max-width: 420px) {
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-sus .lume-moduri { position: static; transform: none; order: 5; margin: 0 auto; box-shadow: none; background: #eef2f7; }
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-vedere { top: 68px; }
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-stare { top: 118px; }
  }
  @media (max-height: 560px) { .lume-unelte { top: 8px; grid-template-columns: repeat(2, 50px); } .lume-unealta { width: 50px; min-height: 44px; } }
  .lume-plan { position: absolute; top: 60px; left: 50%; transform: translateX(-50%); z-index: 2; display: grid; gap: 5px; background: #ffffffeb; border-radius: 16px; padding: 6px 8px; box-shadow: 0 2px 10px #0003; width: max-content; max-width: min(calc(100% - 24px), 520px); }
  .lume-plan[hidden] { display: none; }
  .lume-plan.nu { animation: lume-nu .4s; }
  @keyframes lume-nu { 25% { translate: -6px 0; } 75% { translate: 6px 0; } }
  .lume-plan .r1 { display: flex; align-items: center; gap: 6px; }
  .lume-plan .poza { border: 0; background: #f1f5f9; border-radius: 10px; padding: 2px; min-width: 48px; min-height: 48px; display: grid; place-items: center; cursor: pointer; }
  .lume-plan .poza .ic { font-size: 1.6rem; }
  .lume-plan .t { display: grid; gap: 2px; min-width: 110px; flex: 1; }
  .lume-plan .t b { font-size: .9rem; line-height: 1.1; }
  .lume-plan .t small { font-size: .72rem; font-weight: 800; color: #475569; }
  .lume-plan button.mic { border: 0; background: #f1f5f9; border-radius: 10px; min-width: 40px; min-height: 40px; font-size: 1.05rem; cursor: pointer; }
  .lume-plan button.mic.ales { background: #e0e7ff; box-shadow: inset 0 0 0 2px #818cf8; }
  .lume-plan .bife { display: flex; flex-wrap: wrap; gap: 4px; max-height: 76px; overflow-y: auto; }
  .lume-plan .bifa { font-size: .72rem; font-weight: 800; background: #f1f5f9; color: #334155; border-radius: 99px; padding: 3px 8px; }
  .lume-plan .bifa.ok { background: #dcfce7; color: #166534; }
  .lume-plan .gata { border: 0; border-radius: 12px; min-height: 40px; font: inherit; font-weight: 900; background: #e2e8f0; color: #475569; cursor: pointer; }
  .lume-plan .gata.poate { background: #22c55e; color: #fff; animation: lume-puls 1s ease-in-out infinite; }
  /* pe telefon: bannerul stă în dreapta coloanei cu unelte (nu peste ea) */
  @media (max-width: 600px) { .lume-plan { top: 8px; left: 68px; right: 8px; transform: none; width: auto; max-width: none; } .lume-plan .bife { max-height: 52px; } .lume-plan .t { min-width: 0; } }
  @media (max-height: 560px) { .lume-plan { max-width: 52%; } .lume-plan .bife { max-height: 40px; } }
  .lume-prov, .lume-poza, .lume-sarbatoare { position: absolute; inset: 0; z-index: 6; display: flex; align-items: center; justify-content: center; background: #0f172a80; padding: 12px; }
  .lume-prov-panou { background: #fff; border-radius: 22px; padding: 16px; width: min(100%, 560px); max-height: 100%; overflow-y: auto; display: grid; gap: 10px; touch-action: pan-y; }
  .lume-prov-panou h2 { margin: 0; }
  .lume-prov-panou .sub { margin: 0; color: #475569; font-size: .9rem; }
  .lume-prov-acum { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; background: #fef3c7; border-radius: 14px; padding: 8px 10px; }
  .lume-prov-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 8px; }
  .lume-prov-card { display: flex; gap: 10px; align-items: center; text-align: left; border: 2px solid #e2e8f0; background: #f8fafc; border-radius: 16px; padding: 8px 10px; font: inherit; cursor: pointer; color: #1e293b; }
  .lume-prov-card .ic { font-size: 2rem; }
  .lume-prov-card .t { display: grid; gap: 1px; }
  .lume-prov-card small { font-size: .72rem; font-weight: 700; color: #475569; }
  .lume-prov-card .tema { color: #7c3aed; font-weight: 900; }
  .lume-prov-card .pr { color: #166534; font-weight: 900; }
  .lume-prov-card.gata { background: #f0fdf4; border-color: #86efac; }
  .lume-prov-card.acum { border-color: #f59e0b; background: #fffbeb; }
  .lume-prov-card .reg { color: #334155; }
  .lume-prov-card canvas { flex: none; background: #f1f5f9; border-radius: 12px; }
  .lume-prov-sus { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .lume-prov-panou h3 { margin: 4px 0 0; font-size: 1rem; }
  .lume-prov-panou .txt { margin: 0; font-weight: 700; color: #1e293b; }
  .lume-prov-panou .muzeu { margin: 0; background: #f5f3ff; color: #5b21b6; border-radius: 12px; padding: 6px 10px; font-weight: 800; font-size: .88rem; }
  .lume-prov-panou .pr { margin: 0; color: #166534; font-weight: 900; }
  .lume-prov-panou .rand { display: flex; flex-wrap: wrap; gap: 8px; }
  .lume-insule { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
  .lume-insule.doua { grid-template-columns: repeat(2, 1fr); }
  .lume-insula { position: relative; display: grid; justify-items: center; gap: 2px; text-align: center; border: 2px solid #0000001a; border-radius: 18px; padding: 10px 6px; font: inherit; cursor: pointer; color: #1e293b; background: #f8fafc; }
  .lume-insula .ic { font-size: 2.2rem; line-height: 1.1; }
  .lume-insula b { font-size: .95rem; }
  .lume-insula small { font-size: .74rem; font-weight: 800; color: #334155; }
  .lume-insula.plan { background: #fff7ed; }
  .lume-insula .nou { position: absolute; top: 6px; right: 8px; background: #ef4444; color: #fff; border-radius: 99px; min-width: 22px; padding: 1px 6px; font-weight: 900; font-size: .8rem; }
  .lume-desen-mare { display: grid; place-items: center; background: linear-gradient(#e0f2fe, #f0fdf4); border-radius: 18px; padding: 8px; }
  .lume-reguli { margin: 0; padding-left: 20px; display: grid; gap: 3px; font-weight: 700; color: #334155; }
  .lume-reguli .stea { color: #a16207; }
  .lume-alege { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 6px; }
  .lume-alege.semne { grid-template-columns: repeat(auto-fill, minmax(48px, 1fr)); }
  .lume-opt { display: grid; justify-items: start; gap: 1px; text-align: left; border: 2px solid #e2e8f0; background: #f8fafc; border-radius: 14px; padding: 6px 8px; font: inherit; cursor: pointer; color: #1e293b; }
  .lume-opt .ic { font-size: 1.3rem; }
  .lume-opt small { font-size: .7rem; font-weight: 700; color: #475569; }
  .lume-opt.semn { justify-items: center; font-size: 1.5rem; padding: 4px; }
  .lume-opt.prieten { justify-items: center; text-align: center; }
  .lume-opt.ales { border-color: #22c55e; background: #f0fdf4; }
  .lume-opt:disabled { opacity: .45; cursor: default; }
  .lume-poza-c, .lume-sarbatoare-c { position: relative; background: #fff; border-radius: 22px; padding: 14px; width: min(100%, 520px); max-height: 100%; overflow-y: auto; display: grid; gap: 10px; justify-items: center; text-align: center; }
  .lume-poza-c img { width: 100%; border-radius: 14px; box-shadow: 0 2px 10px #0003; }
  .lume-poza-c .blitz { position: absolute; inset: 0; background: #fff; border-radius: 22px; animation: lume-blitz .5s forwards; pointer-events: none; }
  @keyframes lume-blitz { to { opacity: 0; } }
  .lume-poza-c .rand, .lume-sarbatoare-c .rand { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .lume-poza-c a.btn-mare { text-decoration: none; }
  .lume-sarbatoare-c h2 { margin: 0; }
  .lume-sarbatoare-c .txt { margin: 0; color: #475569; font-weight: 700; }
  .lume-sarbatoare-c .mare { font-size: 4rem; animation: f-salt .6s; }
  .lume-sarbatoare-c .premii { display: grid; gap: 4px; }
  .lume-sarbatoare-c .premii b { background: #ecfdf3; color: #166534; border-radius: 12px; padding: 6px 12px; }
  .lume-sarbatoare .conf { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .lume-sarbatoare .conf i { position: absolute; top: -12px; width: 9px; height: 14px; border-radius: 2px; animation: lume-conf 2.2s ease-in forwards; }
  @keyframes lume-conf { to { transform: translateY(110vh) rotate(540deg); opacity: .6; } }
  @media (prefers-reduced-motion: reduce) { .lume-sarbatoare .conf { display: none; } }
  `;
  document.head.append(st);
}

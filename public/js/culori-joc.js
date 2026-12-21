// 💦 Bătălia Culorilor (3D): copilul aleargă prin parc (sau pe plajă, pe deal, în piața orașului, pe Lună) cu o stropitoare de jucărie și curăță ce murdărește parcul:
// pete de noroi, monștri din baloane, roboței și extratereștri pufoși. Fără sânge și fără moarte: o țintă stropită
// se spală și pleacă fericită (floare, confetti, dans, farfurie zburătoare). Dacă pe copil îl nimeresc prea multe
// pete, merge 3 secunde la fântână să se spele și se întoarce. Camera stă în spatele lui; ținta (+) e la mijloc,
// cu ochire ajutată pentru cei mici.
import * as THREE from '/vendor/three/three.module.min.js';
import { ARME, ABILITATI, COSTUME, TINTE, SEFI, LUMI, LADA_VALURI, SUPER_SEC, PICTEAZA_SEC, val, VALURI } from './culori-date.mjs';

const L = 30; // parcul: de la -L la L, pe x și pe z
const G_APA = 5; // cât trage în jos un strop de apă
const G_BALON = 12; // balonul cu apă zboară în arc
const CURAT_MAX = 5; // câte pete suportă copilul până merge la fântână
const VITEZA = 6.2;
const AJUTOR_OCHIRE = Math.cos((8 * Math.PI) / 180); // ținta se lipește de cine e la 8° de cruce

// ---------------------------------------------------------------- mici ajutoare de desen
const mat = (c, extra = {}) => new THREE.MeshLambertMaterial({ color: c, ...extra });
const sfera = (r, c, seg = 14) => new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg - 4)), mat(c));
const cutie = (w, hh, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), mat(c));
const cilindru = (r1, r2, hh, c, seg = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, hh, seg), mat(c));
function ochi(g, x, y, z, r = 0.16) {
  const alb = sfera(r, '#ffffff', 10);
  alb.position.set(x, y, z);
  const neg = sfera(r * 0.5, '#111827', 8);
  neg.position.set(x, y, z + r * 0.75);
  g.add(alb, neg);
}
function imagineSprite(src, w, hh, cb) {
  const img = new Image();
  img.onload = () => {
    const cv = document.createElement('canvas');
    cv.width = 240;
    cv.height = Math.round(240 * (hh / w));
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
    s.scale.set(w, hh, 1);
    cb(s);
  };
  img.src = src;
}
function textSprite(text, marime = 1.2) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  g.font = '96px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 64, 70);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false }));
  s.scale.set(marime, marime, 1);
  return s;
}
// un generator de numere mereu la fel (parcul arată la fel de fiecare dată)
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

// ---------------------------------------------------------------- țintele (fiecare are fața ei și felul ei de a pleca)
const CULORI_BALOANE = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
function modelTinta(tip, k) {
  const g = new THREE.Group();
  const corp = [];
  if (tip === 'noroi') {
    const b = sfera(0.75, '#7c4a21');
    b.scale.set(1, 0.62, 1);
    b.position.y = 0.45;
    const b2 = sfera(0.38, '#8b5a2b');
    b2.position.set(0.45, 0.3, 0.25);
    const b3 = sfera(0.3, '#6b3f1d');
    b3.position.set(-0.5, 0.25, 0.1);
    g.add(b, b2, b3);
    corp.push(b, b2, b3);
    ochi(g, -0.22, 0.72, 0.55);
    ochi(g, 0.22, 0.72, 0.55);
    return { g, corp, r: 0.85, y: 0 };
  }
  if (tip === 'balon') {
    const c = CULORI_BALOANE[k % CULORI_BALOANE.length];
    const b = sfera(0.6, c);
    b.scale.set(1, 1.15, 1);
    const u1 = sfera(0.28, CULORI_BALOANE[(k + 2) % 5]);
    u1.position.set(-0.5, 0.55, 0);
    const u2 = sfera(0.28, CULORI_BALOANE[(k + 3) % 5]);
    u2.position.set(0.5, 0.55, 0);
    const nod = cilindru(0.03, 0.03, 1.2, '#e5e7eb', 6);
    nod.position.y = -1.2;
    g.add(b, u1, u2, nod);
    corp.push(b, u1, u2);
    ochi(g, -0.2, 0.15, 0.52, 0.15);
    ochi(g, 0.2, 0.15, 0.52, 0.15);
    const gura = cutie(0.3, 0.06, 0.05, '#111827');
    gura.position.set(0, -0.15, 0.6);
    g.add(gura);
    return { g, corp, r: 0.75, y: 1.8 };
  }
  if (tip === 'robot') {
    const b = cutie(0.9, 0.9, 0.7, '#64748b');
    b.position.y = 0.85;
    const cap = cutie(0.7, 0.55, 0.6, '#94a3b8');
    cap.position.y = 1.6;
    const ant = cilindru(0.03, 0.03, 0.35, '#334155', 6);
    ant.position.y = 2.05;
    const bec = sfera(0.09, '#ef4444', 8);
    bec.position.y = 2.25;
    for (const x of [-0.25, 0.25]) {
      const p = cutie(0.22, 0.45, 0.22, '#475569');
      p.position.set(x, 0.22, 0);
      g.add(p);
    }
    g.add(b, cap, ant, bec);
    corp.push(b, cap);
    const ecran = cutie(0.5, 0.25, 0.02, '#0f172a');
    ecran.position.set(0, 1.62, 0.31);
    g.add(ecran);
    for (const x of [-0.12, 0.12]) {
      const o = sfera(0.05, '#38bdf8', 8);
      o.position.set(x, 1.63, 0.33);
      g.add(o);
    }
    return { g, corp, r: 0.8, y: 0, bec };
  }
  // extraterestrul pufos
  const b = sfera(0.65, '#a855f7');
  b.position.y = 0.75;
  g.add(b);
  corp.push(b);
  for (let i = 0; i < 7; i++) {
    const p = sfera(0.25, '#c084fc', 8);
    const u = (i / 7) * Math.PI * 2;
    p.position.set(Math.cos(u) * 0.55, 0.55 + (i % 2) * 0.25, Math.sin(u) * 0.55);
    g.add(p);
    corp.push(p);
  }
  for (const [x, y] of [[-0.22, 0.95], [0, 1.08], [0.22, 0.95]]) ochi(g, x, y, 0.55, 0.12);
  for (const x of [-0.25, 0.25]) {
    const a = cilindru(0.025, 0.025, 0.4, '#7e22ce', 6);
    a.position.set(x, 1.45, 0);
    a.rotation.z = x * 1.2;
    const v = sfera(0.08, '#fde047', 8);
    v.position.set(x * 1.6, 1.65, 0);
    g.add(a, v);
  }
  return { g, corp, r: 0.8, y: 0 };
}

/** Șeful lumii: o țintă obișnuită, mare, în culoarea lui, cu o coroniță (e „șeful”, dar e prietenos). */
const SEF_MARE = 2.2;
function modelSef(cfg) {
  const m = modelTinta(cfg.baza, 0);
  for (const c of m.corp) c.material = mat(cfg.culoare);
  const cor = new THREE.Group();
  cor.add(cilindru(0.32, 0.36, 0.14, '#facc15', 14));
  for (let i = 0; i < 5; i++) {
    const v = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 6), mat('#facc15'));
    const u = (i / 5) * Math.PI * 2;
    v.position.set(Math.cos(u) * 0.3, 0.16, Math.sin(u) * 0.3);
    cor.add(v);
  }
  cor.position.y = cfg.baza === 'robot' ? 2.4 : cfg.baza === 'extra' ? 1.5 : 1.05;
  m.g.add(cor);
  m.g.scale.setScalar(SEF_MARE);
  return { ...m, r: m.r * SEF_MARE, sc: SEF_MARE };
}

export class Arena {
  /**
   * o: { arma, abilitate, costum, lume, mod ('valuri' | 'picteaza'), avatarSVG, emoji, kooliSrc,
   *      grup: { gazda (true pe telefonul gazdei), eu (id-ul copilului), trimite(mesaj) } — jocul cu prietenii,
   *      laMesaj(text, stare), laVal(n), laCuratat(tip, total, sef), laMurdar(curat), laHud(stare), laGata(rezultat),
   *      laLada(gata) — copilul a atins lada-întrebare: UI-ul pune întrebarea și cheamă gata(true/false) }
   */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    this.arma = ARME.find((a) => a.id === o.arma) || ARME[0];
    this.abil = ABILITATI.find((a) => a.id === o.abilitate) || null;
    this.lume = LUMI.find((x) => x.id === o.lume) || LUMI[0];
    this.costum = COSTUME.find((x) => x.id === o.costum) || null;
    this.mod = o.mod === 'picteaza' ? 'picteaza' : 'valuri';
    // cu prietenii: telefonul gazdei ține valurile; ceilalți primesc țintele de la el
    this.grup = o.grup || null;
    this.oaspete = !!this.grup && !this.grup.gazda;
    this.amici = new Map();
    this.idTinta = 0;
    this.sefCfg = this.lume.sef ? SEFI[this.lume.sef] : null;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.domElement.className = 'lume-canvas';
    el.append(this.renderer.domElement);
    const sc = (this.scene = new THREE.Scene());
    sc.background = new THREE.Color(this.lume.cer);
    sc.fog = new THREE.Fog(this.lume.cer, 45, 110);
    sc.add(new THREE.HemisphereLight('#ffffff', this.lume.id === 'luna' ? '#78716c' : '#6b8f4e', 1.7));
    const soare = new THREE.DirectionalLight('#fff6dd', 1.3);
    soare.position.set(-20, 40, 15);
    sc.add(soare);
    this.camera = new THREE.PerspectiveCamera(68, 1, 0.1, 300);

    this.obstacole = []; // { x, z, r }: copacii, fântâna, băncile
    this.parc();
    this.jucator();
    if (this.oaspete) this.p.x = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 3); // nu chiar în locul gazdei

    this.tinte = [];
    this.stropi = [];
    this.bucati = []; // confetti, stropi mici, scântei
    this.flori = 0;
    this.valN = 0;
    this.deVenit = []; // ținte care încă n-au intrat în parc
    this.curatate = 0;
    this.valuriGata = 0;
    this.curat = CURAT_MAX;
    this.rez = this.arma.rez;
    this.tFoc = 0;
    this.tFaraFoc = 0;
    this.trage = false;
    this.joy = { x: 0, y: 0 };
    this.taste = {};
    this.vedere = 7.5;
    this.abilPana = 0; // abilitatea e pornită până la…
    this.abilGata = 0; // …și se poate porni iar de la
    this.laFantana = 0;
    this.superPana = 0; // super-apa de la lada-întrebare
    this.lada = null;
    this.sef = null;
    this.sefSpalat = false;
    this.t = 0;
    this.pauza = false;
    this.terminat = false;

    this.hud();
    this.evenimente();
    this.marime();
    this.ultim = performance.now();
    this.t0 = performance.now();
    this.urmatorVal = this.mod === 'picteaza' || this.oaspete ? null : 2; // primul val vine după 2 secunde
    if (this.mod === 'picteaza') this.pregatestePictura();
    const bucla = (t) => {
      if (this.oprit) return;
      this.raf = requestAnimationFrame(bucla);
      const dt = Math.max(0, Math.min(0.05, (t - this.ultim) / 1000));
      this.ultim = t;
      if (!this.pauza) this.pas(dt);
      if (this.el.clientWidth !== this.lw || this.el.clientHeight !== this.lh) this.marime();
      this.renderer.render(this.scene, this.camera);
    };
    this.raf = requestAnimationFrame(bucla);
  }

  // ---------------------------------------------------------------- parcul
  parc() {
    const sc = this.scene;
    const lu = this.lume;
    const iarba = new THREE.Mesh(new THREE.PlaneGeometry(2 * L + 40, 2 * L + 40), mat(lu.sol));
    iarba.rotation.x = -Math.PI / 2;
    sc.add(iarba);
    // aleile, în cruce, și un cerc în jurul fântânii
    for (const [w, d] of [[2 * L, 3.2], [3.2, 2 * L]]) {
      const a = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(lu.alee));
      a.rotation.x = -Math.PI / 2;
      a.position.y = 0.01;
      sc.add(a);
    }
    const cerc = new THREE.Mesh(new THREE.RingGeometry(3.6, 6, 40), mat(lu.alee));
    cerc.rotation.x = -Math.PI / 2;
    cerc.position.y = 0.015;
    sc.add(cerc);
    // fântâna din mijloc: aici se spală copilul
    const bazin = cilindru(3.4, 3.6, 0.7, '#cbd5e1', 32);
    bazin.position.y = 0.35;
    const apa = cilindru(3.0, 3.0, 0.1, '#38bdf8', 32);
    apa.position.y = 0.66;
    const stalp = cilindru(0.35, 0.5, 1.8, '#94a3b8');
    stalp.position.y = 1.4;
    const vas = cilindru(1.1, 0.4, 0.4, '#cbd5e1');
    vas.position.y = 2.3;
    this.jet = cilindru(0.12, 0.25, 1.3, '#7dd3fc');
    this.jet.position.y = 3.1;
    this.jet.material.transparent = true;
    this.jet.material.opacity = 0.75;
    sc.add(bazin, apa, stalp, vas, this.jet);
    this.obstacole.push({ x: 0, z: 0, r: 3.7 });
    // gardul viu din jur
    for (const [x, z, w, d] of [[0, -L - 0.6, 2 * L + 2.4, 1.2], [0, L + 0.6, 2 * L + 2.4, 1.2], [-L - 0.6, 0, 1.2, 2 * L], [L + 0.6, 0, 1.2, 2 * L]]) {
      const gard = cutie(w, 1.3, d, lu.gard);
      gard.position.set(x, 0.65, z);
      sc.add(gard);
    }
    // decorul, mereu în aceleași locuri, departe de alei
    const r = rng(7);
    const liber = (x, z, m) => Math.abs(x) > 2.4 + m && Math.abs(z) > 2.4 + m && Math.hypot(x, z) > 8 + m && this.obstacole.every((b) => Math.hypot(b.x - x, b.z - z) > b.r + m + 1.5);
    const locuri = (n, m, pune) => {
      for (let i = 0, k = 0; i < n && k < 500; k++) {
        const x = (r() * 2 - 1) * (L - 3);
        const z = (r() * 2 - 1) * (L - 3);
        if (!liber(x, z, m)) continue;
        pune(x, z, i++);
      }
    };
    if (lu.id !== 'parc') return this.decor(lu.id, sc, r, locuri);
    for (let i = 0, k = 0; i < 26 && k < 400; k++) {
      const x = (r() * 2 - 1) * (L - 3);
      const z = (r() * 2 - 1) * (L - 3);
      if (!liber(x, z, 1.2)) continue;
      i++;
      const tr = cilindru(0.25, 0.35, 1.8, '#7c5a3a', 8);
      tr.position.set(x, 0.9, z);
      const co = new THREE.Mesh(new THREE.ConeGeometry(1.6 + r() * 0.6, 3.2, 10), mat(i % 3 ? '#2f8f46' : '#3ca55c'));
      co.position.set(x, 3.2, z);
      sc.add(tr, co);
      this.obstacole.push({ x, z, r: 0.7 });
    }
    for (let i = 0, k = 0; i < 14 && k < 400; k++) {
      const x = (r() * 2 - 1) * (L - 3);
      const z = (r() * 2 - 1) * (L - 3);
      if (!liber(x, z, 0.8)) continue;
      i++;
      const t = sfera(0.8, '#4caf50', 10);
      t.scale.set(1.2, 0.7, 1.2);
      t.position.set(x, 0.45, z);
      sc.add(t);
      for (let j = 0; j < 4; j++) {
        const f = sfera(0.13, CULORI_BALOANE[(i + j) % 5], 6);
        f.position.set(x + Math.cos(j * 1.6) * 0.6, 0.85, z + Math.sin(j * 1.6) * 0.5);
        sc.add(f);
      }
    }
    for (const [x, z, rot] of [[6.5, 9, 0], [-6.5, -9, 0], [9, -6.5, Math.PI / 2], [-9, 6.5, Math.PI / 2]]) {
      const b = new THREE.Group();
      const sez = cutie(2.2, 0.15, 0.6, '#b45309');
      sez.position.y = 0.55;
      const sp = cutie(2.2, 0.6, 0.12, '#b45309');
      sp.position.set(0, 0.95, -0.28);
      for (const px of [-0.9, 0.9]) {
        const p = cutie(0.12, 0.55, 0.5, '#374151');
        p.position.set(px, 0.27, 0);
        b.add(p);
      }
      b.add(sez, sp);
      b.position.set(x, 0, z);
      b.rotation.y = rot;
      sc.add(b);
      this.obstacole.push({ x, z, r: 1.1 });
    }
    // un tobogan colorat, în colț
    const tob = new THREE.Group();
    const scara = cutie(0.8, 2.4, 0.8, '#3b82f6');
    scara.position.set(0, 1.2, 0);
    const pant = cutie(0.9, 0.12, 4.2, '#f97316');
    pant.position.set(0, 1.25, 2.1);
    pant.rotation.x = 0.55;
    tob.add(scara, pant);
    tob.position.set(L - 7, 0, L - 9);
    sc.add(tob);
    this.obstacole.push({ x: L - 7, z: L - 8, r: 1.6 });
  }

  /** Decorul plajei, al dealului cu zăpadă, al pieței și al bazei de pe Lună (fântâna și aleile sunt aceleași). */
  decor(id, sc, r, locuri) {
    const ob = (x, z, rr) => this.obstacole.push({ x, z, r: rr });
    if (id === 'plaja') {
      // marea, dincolo de gard, și valurile ei
      const mare = new THREE.Mesh(new THREE.PlaneGeometry(200, 60), mat('#0ea5e9'));
      mare.rotation.x = -Math.PI / 2;
      mare.position.set(0, 0.03, -L - 31);
      sc.add(mare);
      locuri(16, 1.2, (x, z, i) => { // palmieri
        const tr = cilindru(0.22, 0.32, 4, '#a16207', 8);
        tr.position.set(x, 2, z);
        tr.rotation.z = (i % 2 ? 1 : -1) * 0.12;
        sc.add(tr);
        for (let k = 0; k < 6; k++) {
          const fr = sfera(0.9, k % 2 ? '#16a34a' : '#22c55e', 8);
          const u = (k / 6) * Math.PI * 2;
          fr.scale.set(1.6, 0.18, 0.5);
          fr.position.set(x + Math.cos(u) * 1.1, 4.0, z + Math.sin(u) * 1.1);
          fr.rotation.y = -u;
          sc.add(fr);
        }
        ob(x, z, 0.6);
      });
      locuri(7, 1.4, (x, z, i) => { // castele de nisip
        const c = new THREE.Group();
        c.add(cutie(1.6, 0.8, 1.6, '#e7c27d'));
        for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) {
          const tu = cilindru(0.3, 0.35, 1.3, '#deb46a', 10);
          tu.position.set(dx, 0.25, dz);
          const v = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.5, 10), mat('#d6a85c'));
          v.position.set(dx, 1.15, dz);
          c.add(tu, v);
        }
        const steag = cutie(0.35, 0.22, 0.02, CULORI_BALOANE[i % 5]);
        steag.position.set(0.15, 1.6, 0);
        const bat = cilindru(0.02, 0.02, 0.8, '#374151', 5);
        bat.position.y = 1.3;
        c.add(steag, bat);
        c.position.set(x, 0.4, z);
        sc.add(c);
        ob(x, z, 1.3);
      });
      locuri(8, 1, (x, z, i) => { // umbrele și prosoape
        const pan = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.6, 10), mat(CULORI_BALOANE[i % 5]));
        pan.position.set(x, 2.4, z);
        const bat = cilindru(0.05, 0.05, 2.3, '#f8fafc', 6);
        bat.position.set(x, 1.15, z);
        const pros = cutie(0.9, 0.03, 1.8, CULORI_BALOANE[(i + 2) % 5]);
        pros.position.set(x + 1.2, 0.02, z);
        sc.add(pan, bat, pros);
        ob(x, z, 0.4);
      });
      return;
    }
    if (id === 'iarna') {
      locuri(28, 1.2, (x, z) => { // brazi cu zăpadă
        const tr = cilindru(0.22, 0.3, 1.2, '#7c5a3a', 8);
        tr.position.set(x, 0.6, z);
        sc.add(tr);
        for (let k = 0; k < 3; k++) {
          const co = new THREE.Mesh(new THREE.ConeGeometry(1.5 - k * 0.4, 1.6, 10), mat('#166534'));
          co.position.set(x, 1.7 + k * 0.9, z);
          const za = new THREE.Mesh(new THREE.ConeGeometry(0.7 - k * 0.18, 0.6, 10), mat('#ffffff'));
          za.position.set(x, 2.25 + k * 0.9, z);
          sc.add(co, za);
        }
        ob(x, z, 0.7);
      });
      locuri(8, 1, (x, z, i) => { // oameni de zăpadă
        const g = new THREE.Group();
        const s1 = sfera(0.7, '#ffffff');
        s1.position.y = 0.6;
        const s2 = sfera(0.5, '#ffffff');
        s2.position.y = 1.45;
        const s3 = sfera(0.35, '#ffffff');
        s3.position.y = 2.1;
        const nas = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 8), mat('#f97316'));
        nas.rotation.x = Math.PI / 2;
        nas.position.set(0, 2.1, 0.45);
        const fular = cilindru(0.42, 0.42, 0.14, CULORI_BALOANE[i % 5], 14);
        fular.position.y = 1.8;
        g.add(s1, s2, s3, nas, fular);
        ochi(g, -0.12, 2.2, 0.28, 0.06);
        ochi(g, 0.12, 2.2, 0.28, 0.06);
        g.position.set(x, 0, z);
        g.rotation.y = r() * Math.PI * 2;
        sc.add(g);
        ob(x, z, 0.8);
      });
      locuri(14, 0.6, (x, z) => { // troiene
        const tr = sfera(1, '#f8fafc', 10);
        tr.scale.set(1.4, 0.35, 1);
        tr.position.set(x, 0.1, z);
        sc.add(tr);
      });
      return;
    }
    if (id === 'oras') {
      // clădiri colorate pe margini, cu ferestre
      const cul = ['#fca5a5', '#fde68a', '#a7f3d0', '#bfdbfe', '#ddd6fe', '#fed7aa'];
      let k = 0;
      for (const latura of [0, 1, 2, 3]) {
        for (let p = -L + 6; p <= L - 6; p += 9) {
          const hh = 5 + r() * 5;
          const b = cutie(6, hh, 4, cul[k++ % cul.length]);
          const [x, z, rot] = latura === 0 ? [p, -L + 2.5, 0] : latura === 1 ? [p, L - 2.5, Math.PI] : latura === 2 ? [-L + 2.5, p, Math.PI / 2] : [L - 2.5, p, -Math.PI / 2];
          if (Math.abs(p) < 4) continue; // aleile ies din piață
          b.position.set(x, hh / 2, z);
          b.rotation.y = rot;
          sc.add(b);
          for (let e = 1.5; e < hh - 0.5; e += 1.8) {
            for (const fx of [-1.6, 0, 1.6]) {
              const fe = cutie(0.8, 0.9, 0.05, '#1e3a8a');
              fe.position.set(fx, e - hh / 2 + 0.3, 2.03);
              b.add(fe);
            }
          }
          for (let q = -2.4; q <= 2.4; q += 2.4) ob(x + (latura < 2 ? q : 0), z + (latura < 2 ? 0 : q), 1.6);
        }
      }
      locuri(12, 0.8, (x, z, i) => { // felinare și ghivece cu flori
        if (i % 2) {
          const st = cilindru(0.08, 0.1, 3.2, '#1f2937', 8);
          st.position.set(x, 1.6, z);
          const bec = sfera(0.3, '#fde047', 10);
          bec.position.set(x, 3.3, z);
          sc.add(st, bec);
          ob(x, z, 0.3);
        } else {
          const gh = cilindru(0.5, 0.4, 0.6, '#b45309', 12);
          gh.position.set(x, 0.3, z);
          sc.add(gh);
          for (let j = 0; j < 5; j++) {
            const fl = sfera(0.15, CULORI_BALOANE[(i + j) % 5], 6);
            fl.position.set(x + Math.cos(j * 1.3) * 0.3, 0.75, z + Math.sin(j * 1.3) * 0.3);
            sc.add(fl);
          }
          ob(x, z, 0.6);
        }
      });
      return;
    }
    // 🌙 Luna: cratere, pietre, cupola bazei, Pământul pe cer și stele
    locuri(14, 1.2, (x, z) => {
      const cr = new THREE.Mesh(new THREE.RingGeometry(0.9 + r(), 1.6 + r(), 20), mat('#78716c'));
      cr.rotation.x = -Math.PI / 2;
      cr.position.set(x, 0.02, z);
      sc.add(cr);
    });
    locuri(16, 1, (x, z) => {
      const pi = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5 + r() * 0.6), mat('#a8a29e'));
      pi.position.set(x, 0.3, z);
      pi.rotation.set(r() * 3, r() * 3, 0);
      sc.add(pi);
      ob(x, z, 0.8);
    });
    for (const [x, z] of [[L - 9, -L + 9], [-L + 9, L - 9]]) {
      const cup = new THREE.Mesh(new THREE.SphereGeometry(4, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e0f2fe', { transparent: true, opacity: 0.55 }));
      cup.position.set(x, 0, z);
      const ant = cilindru(0.08, 0.08, 3, '#e5e7eb', 6);
      ant.position.set(x, 5.2, z);
      const bec = sfera(0.2, '#ef4444', 8);
      bec.position.set(x, 6.8, z);
      sc.add(cup, ant, bec);
      ob(x, z, 4.2);
    }
    const pamant = sfera(9, '#3b82f6', 24);
    pamant.position.set(-60, 45, -110);
    pamant.material.fog = false;
    const cont = sfera(5, '#22c55e', 16);
    cont.position.set(-57, 47, -102);
    cont.material.fog = false;
    sc.add(pamant, cont);
    const pt = [];
    for (let i = 0; i < 300; i++) {
      const u = r() * Math.PI * 2;
      const v = 0.15 + r() * 1.3;
      pt.push(Math.cos(u) * Math.cos(v) * 140, Math.sin(v) * 140, Math.sin(u) * Math.cos(v) * 140);
    }
    const gs = new THREE.BufferGeometry();
    gs.setAttribute('position', new THREE.Float32BufferAttribute(pt, 3));
    sc.add(new THREE.Points(gs, new THREE.PointsMaterial({ color: '#ffffff', size: 0.6, fog: false })));
  }

  // ---------------------------------------------------------------- copilul, Kooli și stropitoarea
  jucator() {
    this.p = { x: 0, y: 0, z: 9, vy: 0, yaw: 0, pitch: -0.12, jos: true, sarituri: 0 };
    this.eu = new THREE.Group();
    this.scene.add(this.eu);
    if (this.o.emoji) {
      const s = textSprite(this.o.emoji, 1.5);
      s.position.y = 1.0;
      this.eu.add(s);
    } else if (this.o.avatarSVG) {
      imagineSprite(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.o.avatarSVG)}`, 1.4, 1.63, (s) => {
        s.position.y = 0.85;
        this.eu.add(s);
      });
    }
    // stropitoarea de jucărie, rotundă și colorată, în dreapta copilului
    const st = (this.stropitoare = new THREE.Group());
    const rez = sfera(0.28, this.arma.culoare, 12);
    const tub = cilindru(0.08, 0.1, 0.7, '#fbbf24', 10);
    tub.rotation.x = Math.PI / 2;
    tub.position.z = 0.4;
    const maner = cutie(0.12, 0.35, 0.14, '#f97316');
    maner.position.set(0, -0.28, -0.05);
    st.add(rez, tub, maner);
    st.position.set(-0.55, 0.95, 0.2); // x local negativ = dreapta copilului (corpul e rotit cu yaw + π)
    this.eu.add(st);
    // costumul (doar de frumusețe)
    const co = this.costum;
    if (co?.cap) {
      const s = textSprite(co.cap, 0.75);
      s.position.y = 1.95;
      this.eu.add(s);
    }
    if (co?.mantie) {
      this.mantie = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), mat(co.mantie, { side: THREE.DoubleSide }));
      this.mantie.position.set(0, 1.0, -0.12);
      this.eu.add(this.mantie);
    }
    if (co?.casca) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), mat('#e0f2fe', { transparent: true, opacity: 0.35 }));
      c.position.y = 1.32;
      this.eu.add(c);
    }
    // umbrela de la Scutul-umbrelă
    const umb = (this.umbrela = new THREE.Group());
    const pan = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.5, 8, 1, true), mat('#f43f5e', { side: THREE.DoubleSide }));
    pan.position.y = 2.3;
    const coada = cilindru(0.03, 0.03, 1.2, '#374151', 6);
    coada.position.y = 1.7;
    umb.add(pan, coada);
    umb.visible = false;
    this.eu.add(umb);
    // bula de la Bula plutitoare
    this.bula = new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 12), mat('#bae6fd', { transparent: true, opacity: 0.35 }));
    this.bula.position.y = 0.9;
    this.bula.visible = false;
    this.eu.add(this.bula);
    if (this.o.kooliSrc)
      imagineSprite(this.o.kooliSrc, this.mod === 'picteaza' ? 1.7 : 0.95, this.mod === 'picteaza' ? 1.7 : 0.95, (s) => {
        this.kooli = s;
        this.scene.add(s);
      });
  }

  // ---------------------------------------------------------------- HUD și comenzi
  hud() {
    const div = (cls, html = '') => {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html;
      this.el.append(d);
      return d;
    };
    this.cruce = div('cul-cruce', '<span></span>');
    this.pete = div('cul-pete');
    this.mesajEl = div('lume-mesaj');
    this.joyEl = div('lume-joy', '<div class="lume-joy-b"></div>');
    this.sari = div('lume-sari cul-sari', '⤒');
    this.focBtn = div('cul-foc', `<span>${this.arma.icon}</span><i></i>`);
    this.abilBtn = this.abil && !this.abil.mereu ? div('cul-abil', `<span>${this.abil.icon}</span>`) : null;
    this.radarEl = this.abil?.id === 'radar' ? div('cul-radar', '<span>➤</span>') : null;
    this.sefEl = div('cul-sef', '<b></b><i><span></span></i>');
    this.ajutor = div('lume-ajutor vizibil', matchMedia('(pointer: coarse)').matches
      ? 'Mergi cu joystick-ul și trage cu degetul pe ecran ca să te uiți. Ține apăsat 💦 ca să stropești!'
      : 'Mergi cu W A S D, privește cu mouse-ul (dă clic pe ecran). Stropești cu clic sau cu F, sari cu Space.');
    setTimeout(() => this.ajutor.classList.remove('vizibil'), 7000);
  }
  mesaj(t, ms = 2200) {
    this.mesajEl.textContent = t;
    this.mesajEl.classList.add('vizibil');
    clearTimeout(this.tMesaj);
    this.tMesaj = setTimeout(() => this.mesajEl.classList.remove('vizibil'), ms);
  }
  pata(culoare) {
    const p = document.createElement('div');
    p.className = 'cul-pata';
    p.style.setProperty('--c', culoare);
    p.style.left = `${10 + Math.random() * 70}%`;
    p.style.top = `${15 + Math.random() * 55}%`;
    this.pete.append(p);
    setTimeout(() => p.remove(), 1400);
  }
  stareHud() {
    if (this.mod === 'picteaza') return this.o.laHud?.({ mod: 'picteaza', ...this.procente(), timp: Math.ceil(this.timpRamas) });
    this.o.laHud?.({
      val: this.valN, valuri: VALURI, ramase: this.tinte.filter((x) => x.stare === 'merge').length + this.deVenit.length,
      curatate: this.curatate, curat: this.curat, curat_max: CURAT_MAX,
    });
  }

  evenimente() {
    const cv = this.renderer.domElement;
    const desktop = matchMedia('(hover: hover) and (pointer: fine)').matches;
    // joystick-ul
    const baza = this.joyEl;
    const buton = baza.firstChild;
    let joyId = null;
    const joyMut = (e) => {
      const r = baza.getBoundingClientRect();
      let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      let y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const l = Math.hypot(x, y);
      if (l > 1) {
        x /= l;
        y /= l;
      }
      this.joy = { x, y };
      buton.style.transform = `translate(${x * 32}px, ${y * 32}px)`;
    };
    baza.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      joyId = e.pointerId;
      baza.setPointerCapture(e.pointerId);
      joyMut(e);
    });
    baza.addEventListener('pointermove', (e) => e.pointerId === joyId && joyMut(e));
    const joyGata = () => {
      joyId = null;
      this.joy = { x: 0, y: 0 };
      buton.style.transform = '';
    };
    baza.addEventListener('pointerup', joyGata);
    baza.addEventListener('pointercancel', joyGata);
    // butonul de stropit (ținut apăsat) și săritura
    const tine = (el, jos, sus) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.setPointerCapture(e.pointerId);
        jos();
      });
      for (const ev of ['pointerup', 'pointercancel']) el.addEventListener(ev, () => sus?.());
    };
    tine(this.focBtn, () => (this.trage = true), () => (this.trage = false));
    tine(this.sari, () => this.saritura());
    if (this.abilBtn) tine(this.abilBtn, () => this.pornesteAbil());
    // privitul: tragi cu degetul pe ecran (sau mouse-ul, după clic, pe calculator)
    const priviri = new Map();
    let ciupit = 0;
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      if (desktop && document.pointerLockElement !== cv) {
        cv.requestPointerLock?.();
      }
      if (desktop && e.button === 0 && document.pointerLockElement === cv) this.trage = true;
      priviri.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (priviri.size === 2) {
        const [a, b] = [...priviri.values()];
        ciupit = Math.hypot(a.x - b.x, a.y - b.y);
      }
    });
    cv.addEventListener('pointermove', (e) => {
      if (desktop && document.pointerLockElement === cv) {
        this.p.yaw -= e.movementX * 0.0035;
        this.p.pitch = Math.max(-0.9, Math.min(0.6, this.p.pitch - e.movementY * 0.0035));
        return;
      }
      const q = priviri.get(e.pointerId);
      if (!q) return;
      const dx = e.clientX - q.x;
      const dy = e.clientY - q.y;
      q.x = e.clientX;
      q.y = e.clientY;
      if (priviri.size === 2) {
        const [a, b] = [...priviri.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (ciupit) this.vedere = Math.max(4, Math.min(14, this.vedere * (ciupit / d)));
        ciupit = d;
        return;
      }
      this.p.yaw -= dx * 0.007;
      this.p.pitch = Math.max(-0.9, Math.min(0.6, this.p.pitch - dy * 0.005));
    });
    const sus = (e) => {
      priviri.delete(e.pointerId);
      if (desktop && e.button === 0) this.trage = false;
    };
    cv.addEventListener('pointerup', sus);
    cv.addEventListener('pointercancel', sus);
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.vedere = Math.max(4, Math.min(14, this.vedere + Math.sign(e.deltaY)));
    }, { passive: false });
    this.tasta = (e) => {
      if (e.target?.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      const jos = e.type === 'keydown';
      this.taste[k] = jos;
      if (k === 'f' || k === 'enter') this.trage = jos;
      if (jos && k === ' ') {
        e.preventDefault();
        this.saritura();
      }
      if (jos && k === 'e') this.pornesteAbil();
    };
    window.addEventListener('keydown', this.tasta);
    window.addEventListener('keyup', this.tasta);
    this.redim = () => this.marime();
    window.addEventListener('resize', this.redim);
  }

  saritura() {
    const p = this.p;
    if (this.laFantana || this.pauza) return;
    if (p.jos) {
      p.vy = 7.5;
      p.jos = false;
      p.sarituri = 1;
    } else if (this.abil?.id === 'salt' && p.sarituri === 1) {
      p.vy = 7;
      p.sarituri = 2;
    }
  }
  pornesteAbil() {
    if (!this.abil || this.abil.mereu || this.t < this.abilGata || this.laFantana) return;
    this.abilPana = this.t + this.abil.durata;
    this.abilGata = this.t + this.abil.durata + this.abil.pauza;
    this.mesaj({ role: '🛼 Pe role, cât mai repede!', scut: '☂️ Umbrela te apără!', bula: '🫧 Plutești deasupra tuturor!' }[this.abil.id] || '', 1400);
  }
  setPauza(p) {
    this.pauza = !!p;
    this.trage = false;
    this.taste = {};
    if (this.pauza && document.pointerLockElement) document.exitPointerLock?.();
  }

  // ---------------------------------------------------------------- 👫 cu prietenii
  /** Un prieten: avatarul lui, cu numele deasupra. p = { x, y, z, yaw } sau null (a plecat). */
  setAmic(id, p, info = {}) {
    let a = this.amici.get(id);
    if (!p) {
      if (a) this.scene.remove(a.g);
      this.amici.delete(id);
      return;
    }
    if (!a) {
      const g = new THREE.Group();
      if (info.avatarSVG) imagineSprite(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(info.avatarSVG)}`, 1.4, 1.63, (s) => {
        s.position.y = 0.85;
        g.add(s);
      });
      const cv = document.createElement('canvas');
      cv.width = 256;
      cv.height = 64;
      const x = cv.getContext('2d');
      x.fillStyle = '#ffffffdd';
      x.beginPath();
      x.roundRect(4, 8, 248, 48, 22);
      x.fill();
      x.fillStyle = '#1e293b';
      x.font = 'bold 30px system-ui, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(String(info.nume || 'Prieten').slice(0, 14), 128, 33);
      const tx = new THREE.CanvasTexture(cv);
      tx.colorSpace = THREE.SRGBColorSpace;
      const et = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, depthWrite: false }));
      et.scale.set(2, 0.5, 1);
      et.position.y = 2.15;
      const st = sfera(0.25, '#38bdf8', 10);
      st.position.set(-0.55, 0.95, 0.2);
      g.add(et, st);
      this.scene.add(g);
      a = { g, x: p.x, y: p.y, z: p.z, yaw: p.yaw };
      this.amici.set(id, a);
    }
    Object.assign(a, { tx: p.x, ty: p.y, tz: p.z, tyaw: p.yaw });
  }
  mutaAmici(dt) {
    const k = Math.min(1, dt * 10);
    for (const a of this.amici.values()) {
      if (a.tx == null) continue;
      a.x += (a.tx - a.x) * k;
      a.y += (a.ty - a.y) * k;
      a.z += (a.tz - a.z) * k;
      a.g.position.set(a.x, a.y, a.z);
      a.g.rotation.y = a.tyaw + Math.PI;
    }
  }
  /** Unde e copilul (pentru prieteni). */
  pozitie() {
    const r = (x) => Math.round(x * 100) / 100;
    return { x: r(this.p.x), y: r(this.p.y), z: r(this.p.z), yaw: Math.round(this.p.yaw * 1000) / 1000 };
  }
  /** La gazdă: țintele de acum, pentru prieteni: [id, tip, x, z, y, cât mai e de spălat %, șef]. */
  stareTinte() {
    const r = (x) => Math.round(x * 10) / 10;
    return { t: 'tn', v: this.valN, l: this.tinte.filter((x) => x.stare === 'merge').map((x) => [x.id, x.tip[0], r(x.x), r(x.z), r(x.g.position.y), Math.max(0, Math.round((x.viata / x.d.viata) * 100)), x.sef ? 1 : 0]) };
  }
  /** La prieten: țintele primite de la gazdă (apar, se mută, iar cele care lipsesc pleacă). */
  aplicaTinte(v, l) {
    const TIP = { n: 'noroi', b: 'balon', r: 'robot', e: 'extra' };
    if (v !== this.valN) {
      this.valN = v;
      this.valuriGata = Math.max(this.valuriGata, v - 1);
      if (v) this.mesaj(`🌊 Valul ${v} din ${VALURI}`, 1600);
    }
    const vazute = new Set();
    for (const [id, tc, x, z, y, pct, sef] of l) {
      vazute.add(id);
      let t = this.tinte.find((q) => q.id === id);
      if (!t) {
        const tip = TIP[tc] || 'noroi';
        const s = sef ? this.sefCfg : null;
        const m = s ? modelSef(s) : modelTinta(tip, id);
        t = { id, tip, d: s || TINTE[tip], sc: 1, ...m, sef: !!s, x, z, viata: 1, stare: 'merge', u: Math.random() * 10, alb: 0, lat: 1, tAr: 99, tAtins: 0 };
        t.cy = tip === 'balon' ? 0 : 0.8 * t.sc;
        t.g.position.set(x, y, z);
        this.scene.add(t.g);
        this.tinte.push(t);
        if (s) {
          this.sef = t;
          this.sefEl.querySelector('b').textContent = `👑 ${s.nume}`;
          this.sefEl.classList.add('vizibil');
        }
      }
      t.nx = x;
      t.nz = z;
      t.ny = y;
      t.viata = (pct / 100) * t.d.viata;
      const k = pct / 100;
      for (const c of t.corp) {
        c.userData.cul ??= c.material.color.clone();
        c.material.color.copy(c.userData.cul).lerp(new THREE.Color('#ffffff'), (1 - k) * 0.6);
      }
      if (t.sef) this.sefBara();
    }
    // cele care nu mai vin în listă au fost spălate (mesajul „cur” spune de cine) sau au plecat
    for (const t of this.tinte) if (t.stare === 'merge' && !vazute.has(t.id) && !t.aflat) t.lipsa = (t.lipsa || 0) + 1;
    for (const t of this.tinte) if (t.stare === 'merge' && t.lipsa > 3) this.curata(t, -1);
    this.stareHud();
  }
  /** La prieten: gazda spune că ținta id a fost spălată de copilul `de`. */
  curatata(id, de) {
    const t = this.tinte.find((q) => q.id === id && q.stare === 'merge');
    if (t) this.curata(t, de);
  }
  /** La gazdă: un prieten a nimerit ținta id. */
  lovitura(id, dmg, de) {
    const t = this.tinte.find((q) => q.id === id && q.stare === 'merge');
    if (t) this.loveste(t, dmg, de);
  }
  /** La prieten: ținta id aruncă spre mine (sau m-a atins, dacă e o pată de noroi). */
  aruncaSpreMine(id, atins) {
    const t = this.tinte.find((q) => q.id === id && q.stare === 'merge');
    if (!t || this.laFantana) return;
    if (atins) return this.murdar('#7c4a21');
    this.arunca(t, this.p, true);
  }
  arunca(t, spre, loveste) {
    const start = new THREE.Vector3(t.x, (t.tip === 'robot' ? 1.6 : 1.1) * t.sc, t.z);
    const tinta = new THREE.Vector3(spre.x, (spre.y || 0) + 1, spre.z);
    const v = tinta.clone().sub(start);
    const dist = v.length();
    v.normalize().multiplyScalar(9);
    v.y += (G_APA * (dist / 9)) / 2;
    this.strop(start, v, G_APA, null, t.sef ? t.d.culoare : t.tip === 'robot' ? '#f97316' : '#84cc16');
    if (!loveste) this.stropi[this.stropi.length - 1].doarDeVazut = true;
  }
  /** Gazda a terminat runda (sau a plecat): la prieten, jocul se oprește. */
  gataDeLaGazda(valuri) {
    if (this.terminat) return;
    this.terminat = true;
    this.valuriGata = valuri;
    this.trage = false;
    this.mesaj(valuri >= VALURI ? `🌈 ${this.lume.curat}` : '🏁 Runda s-a terminat', 2600);
    setTimeout(() => this.o.laGata?.(this.rezultat(true)), 1800);
  }

  // ---------------------------------------------------------------- 🎨 Pictează cu Kooli
  /** Terenul e o tablă de 60×60 de pătrățele; fiecare e al nimănui (0), al copilului (1) sau al lui Kooli (2). */
  pregatestePictura() {
    const N = (this.pN = 60);
    this.pTabla = new Uint8Array(N * N);
    this.pNr = [0, 0, 0];
    // pătrățelele de sub fântână nu se pictează
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) < 3.6) this.pTabla[j * N + i] = 9;
    this.pTotal = this.pTabla.filter((x) => x === 0).length;
    const cv = (this.pCanvas = document.createElement('canvas'));
    cv.width = cv.height = N * 4;
    this.pCtx = cv.getContext('2d');
    this.pTex = new THREE.CanvasTexture(cv);
    this.pTex.colorSpace = THREE.SRGBColorSpace;
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(2 * L, 2 * L), new THREE.MeshLambertMaterial({ map: this.pTex, transparent: true, depthWrite: false }));
    pl.rotation.x = -Math.PI / 2;
    pl.position.y = 0.025;
    this.scene.add(pl);
    this.pCul = [null, this.arma.culoare === '#f8fafc' || this.arma.culoare === '#e0f2fe' ? '#38bdf8' : this.arma.culoare, '#f97316'];
    this.kp = { x: 0, z: -9, tx: 0, tz: -9, tAlege: 0 };
    this.timpRamas = PICTEAZA_SEC;
    this.pStart = 3; // 3 secunde de pregătire
    this.o.laMesaj?.(`Hai să vedem cine colorează mai mult în ${Math.round(PICTEAZA_SEC)} de secunde: tu cu albastru sau eu cu portocaliu! Stropește pe jos! 🎨`, 'salut');
  }
  picteaza(x, z, r, cine) {
    const N = this.pN;
    const ci = Math.floor(x + L);
    const cj = Math.floor(z + L);
    const rr = Math.ceil(r);
    let schimbat = false;
    for (let i = ci - rr; i <= ci + rr; i++) {
      for (let j = cj - rr; j <= cj + rr; j++) {
        if (i < 0 || j < 0 || i >= N || j >= N) continue;
        if (Math.hypot(i + 0.5 - (x + L), j + 0.5 - (z + L)) > r) continue;
        const k = j * N + i;
        const v = this.pTabla[k];
        if (v === 9 || v === cine) continue;
        this.pNr[v]--;
        this.pNr[cine]++;
        this.pTabla[k] = cine;
        this.pCtx.fillStyle = this.pCul[cine];
        this.pCtx.fillRect(i * 4, j * 4, 4, 4);
        schimbat = true;
      }
    }
    if (schimbat) this.pTex.needsUpdate = true;
  }
  procente() {
    const p = (n) => Math.round((Math.max(0, n) / this.pTotal) * 100);
    return { eu: p(this.pNr[1]), kooli: p(this.pNr[2]) };
  }
  pasPictura(dt) {
    if (this.pStart > 0) {
      this.pStart -= dt;
      if (this.pStart <= 0) this.mesaj('🎨 Start! Colorează cât mai mult!', 1600);
      return;
    }
    if (this.terminat) return;
    this.timpRamas -= dt;
    // Kooli aleargă spre locuri încă necolorate de el și pictează pe unde trece
    const k = this.kp;
    k.tAlege -= dt;
    if (k.tAlege <= 0 || Math.hypot(k.tx - k.x, k.tz - k.z) < 1) {
      k.tAlege = 2.5;
      let best = null;
      for (let s = 0; s < 24; s++) {
        const x = (Math.random() * 2 - 1) * (L - 2);
        const z = (Math.random() * 2 - 1) * (L - 2);
        const v = this.pTabla[Math.floor(z + L) * this.pN + Math.floor(x + L)];
        if (v === 9 || v === 2) continue;
        // preferă locurile apropiate și pe cele colorate de copil (le „recolorează”)
        const scor = Math.hypot(x - k.x, z - k.z) - (v === 1 ? 3 : 0);
        if (!best || scor < best.scor) best = { x, z, scor };
      }
      if (best) {
        k.tx = best.x;
        k.tz = best.z;
      }
    }
    const dx = k.tx - k.x;
    const dz = k.tz - k.z;
    const d = Math.hypot(dx, dz) || 1;
    const v = 3.6 * dt;
    k.x += (dx / d) * Math.min(v, d);
    k.z += (dz / d) * Math.min(v, d);
    for (const b of this.obstacole) {
      const ox = k.x - b.x;
      const oz = k.z - b.z;
      const od = Math.hypot(ox, oz);
      if (od < b.r + 0.6 && od > 0.001) {
        k.x = b.x + (ox / od) * (b.r + 0.6);
        k.z = b.z + (oz / od) * (b.r + 0.6);
      }
    }
    this.picteaza(k.x, k.z, 1.5, 2);
    this.stareHud();
    if (this.timpRamas <= 0) {
      this.timpRamas = 0;
      this.terminat = true;
      this.trage = false;
      const { eu, kooli } = this.procente();
      this.mesaj(eu > kooli ? '🏆 Ai colorat mai mult!' : eu === kooli ? '🤝 Egalitate!' : '🎨 Kooli a colorat mai mult de data asta!', 3000);
      setTimeout(() => this.o.laGata?.(this.rezultat(true)), 2200);
    }
  }

  // ---------------------------------------------------------------- valurile
  incepeVal() {
    this.valN++;
    this.deVenit = val(this.valN);
    if (this.sefCfg && this.valN === VALURI) this.deVenit.push('sef');
    if (LADA_VALURI.includes(this.valN) && !this.lada && !this.grup) this.puneLada();
    this.tVenire = 0;
    const noi = [...new Set(this.deVenit)];
    const nume = { noroi: 'pete de noroi', balon: 'monștri din baloane', robot: 'roboței', extra: 'extratereștri pufoși' };
    const nou = this.valN === 1 ? `Valul 1: niște pete de noroi au murdărit ${this.lume.loc}! Hai să le spălăm! 💦`
      : this.valN === 2 ? 'Valul 2: vin și monștrii din baloane! 🎈'
        : this.valN === 3 ? 'Valul 3: atenție la roboței, aruncă cu vopsea! 🤖'
          : this.valN === 4 ? 'Valul 4: au venit extratereștrii pufoși! 👽'
            : `Valul ${this.valN}: ${noi.map((x) => nume[x]).join(', ')}!`;
    this.mesaj(`🌊 Valul ${this.valN} din ${VALURI}`, 1800);
    this.o.laMesaj?.(nou, this.valN === 1 ? 'salut' : 'curios');
    this.stareHud();
  }
  /** Lada-întrebare: apare undeva, nu prea aproape; cine o atinge primește o întrebare (răspunsul bun: super-apă). */
  puneLada() {
    let x = 0;
    let z = 0;
    for (let k = 0; k < 40; k++) {
      x = (Math.random() * 2 - 1) * (L - 4);
      z = (Math.random() * 2 - 1) * (L - 4);
      const d = Math.hypot(x - this.p.x, z - this.p.z);
      if (d > 8 && d < 22 && this.obstacole.every((b) => Math.hypot(b.x - x, b.z - z) > b.r + 1.5)) break;
    }
    const g = new THREE.Group();
    const cut = cutie(1, 1, 1, '#f59e0b');
    cut.position.y = 0.5;
    const ban = cutie(1.04, 0.16, 1.04, '#b45309');
    ban.position.y = 0.5;
    const semn = textSprite('❓', 1.1);
    semn.position.y = 1.7;
    g.add(cut, ban, semn);
    g.position.set(x, 0, z);
    this.scene.add(g);
    this.lada = { g, x, z };
    this.o.laMesaj?.('📦 A apărut o ladă-întrebare! Du-te la ea: dacă răspunzi bine, primești super-apă! ⚡', 'curios');
  }
  iaLada() {
    const l = this.lada;
    this.lada = null;
    this.scene.remove(l.g);
    this.improasca(new THREE.Vector3(l.x, 1, l.z), null, 20, 4);
    if (!this.o.laLada) return this.superApa();
    this.setPauza(true);
    this.o.laLada((corect) => {
      this.setPauza(false);
      if (corect) this.superApa();
      else this.mesaj('Nu-i nimic! Următoarea ladă vine curând. 📦', 1800);
    });
  }
  superApa() {
    this.superPana = this.t + SUPER_SEC;
    this.rez = this.arma.rez;
    this.mesaj(`⚡ Super-apă! ${SUPER_SEC} secunde stropești de două ori mai tare!`, 2200);
  }
  intraTinta(tip) {
    // vin pe la marginile parcului, cât mai departe de copil
    let x = 0;
    let z = 0;
    for (let k = 0; k < 8; k++) {
      const u = Math.random() * Math.PI * 2;
      x = Math.cos(u) * (L - 2);
      z = Math.sin(u) * (L - 2);
      x = Math.max(-L + 2, Math.min(L - 2, x));
      z = Math.max(-L + 2, Math.min(L - 2, z));
      if (Math.hypot(x - this.p.x, z - this.p.z) > 18) break;
    }
    const sef = tip === 'sef' ? this.sefCfg : null;
    const m = sef ? modelSef(sef) : modelTinta(tip, this.tinte.length + this.valN);
    const d = sef || TINTE[tip];
    if (sef) tip = sef.baza;
    const t = { id: ++this.idTinta, tip, d, sc: 1, ...m, sef: !!sef, x, z, viata: d.viata, stare: 'merge', u: Math.random() * 10, tAr: 1 + Math.random() * 2, tAtins: 0, alb: 0, lat: Math.random() < 0.5 ? 1 : -1 };
    t.cy = tip === 'balon' ? 0 : 0.8 * t.sc; // înălțimea mijlocului, peste poziția grupului
    if (sef) {
      this.sef = t;
      this.sefEl.querySelector('b').textContent = `👑 ${sef.nume}`;
      this.sefEl.classList.add('vizibil');
      this.sefBara();
      this.o.laMesaj?.(`Uite! A venit ${sef.nume}! E mare și murdar, dar e prietenos. Spală-l de tot! 💦`, 'curios');
    }
    t.g.position.set(x, t.y, z);
    this.scene.add(t.g);
    this.tinte.push(t);
  }

  // ---------------------------------------------------------------- un pas al jocului
  pas(dt) {
    this.t += dt;
    const p = this.p;
    if (this.jet) this.jet.scale.y = 1 + Math.sin(this.t * 6) * 0.15;
    // valurile: primul după 2 secunde, apoi câte unul la 3 secunde după ce parcul e curat
    if (!this.terminat && this.mod === 'valuri' && !this.oaspete) {
      if (this.urmatorVal != null) {
        this.urmatorVal -= dt;
        if (this.urmatorVal <= 0) {
          this.urmatorVal = null;
          this.incepeVal();
        }
      } else if (this.deVenit.length) {
        this.tVenire -= dt;
        if (this.tVenire <= 0) {
          this.tVenire = 0.7;
          this.intraTinta(this.deVenit.shift());
          this.stareHud();
        }
      } else if (!this.tinte.some((x) => x.stare === 'merge')) {
        this.valuriGata = this.valN;
        this.o.laVal?.(this.valN);
        if (this.valN >= VALURI) {
          this.terminat = true;
          this.grup?.trimite({ t: 'gata', valuri: this.valN });
          this.mesaj(`🌈 ${this.lume.curat}`, 3000);
          setTimeout(() => this.o.laGata?.(this.rezultat(true)), 2200);
        } else {
          this.mesaj(`🌸 Valul ${this.valN} e curat!`, 2000);
          this.urmatorVal = 3;
        }
        this.stareHud();
      }
    }

    // la fântână: copilul se spală 3 secunde
    if (this.laFantana) {
      this.laFantana -= dt;
      if (this.laFantana <= 0) {
        this.laFantana = 0;
        this.curat = CURAT_MAX;
        this.o.laMurdar?.(this.curat);
        this.stareHud();
      }
    }
    if (this.mod === 'picteaza') this.pasPictura(dt);
    if (!this.laFantana) this.misca(dt);
    this.stropeste(dt);
    this.mutaStropi(dt);
    this.mutaTinte(dt);
    this.mutaBucati(dt);
    if (this.amici.size) this.mutaAmici(dt);

    // lada-întrebare: se învârte; copilul o ia când ajunge lângă ea
    if (this.lada) {
      this.lada.g.rotation.y += dt * 1.5;
      this.lada.g.position.y = Math.abs(Math.sin(this.t * 3)) * 0.25;
      if (!this.laFantana && !this.terminat && Math.hypot(p.x - this.lada.x, p.z - this.lada.z) < 1.7) this.iaLada();
    }
    this.focBtn.classList.toggle('super', this.t < this.superPana);
    // abilitatea: umbrela, bula, butonul cu timpul de așteptare
    const scut = this.abil?.id === 'scut' && this.t < this.abilPana;
    this.umbrela.visible = scut;
    this.bula.visible = this.abil?.id === 'bula' && this.t < this.abilPana;
    if (this.radarEl) {
      // săgeata arată spre cea mai apropiată țintă (sus = înainte)
      let cea = null;
      let dmin = Infinity;
      for (const x of this.tinte) {
        if (x.stare !== 'merge') continue;
        const d = Math.hypot(x.x - p.x, x.z - p.z);
        if (d < dmin) {
          dmin = d;
          cea = x;
        }
      }
      this.radarEl.classList.toggle('vizibil', !!cea && dmin > 6);
      if (cea) {
        const u = Math.atan2(-(cea.x - p.x), -(cea.z - p.z)) - p.yaw;
        this.radarEl.firstChild.style.transform = `rotate(${-u - Math.PI / 2}rad)`;
      }
    }
    if (this.abilBtn) {
      const r = this.t < this.abilGata ? (this.abilGata - this.t) / (this.abil.durata + this.abil.pauza) : 0;
      this.abilBtn.style.setProperty('--r', `${Math.round(r * 360)}deg`);
      this.abilBtn.classList.toggle('gata', r === 0);
    }

    // camera, în spatele copilului
    const dir = new THREE.Vector3(-Math.sin(p.yaw) * Math.cos(p.pitch), Math.sin(p.pitch), -Math.cos(p.yaw) * Math.cos(p.pitch));
    const cap = new THREE.Vector3(p.x, p.y + 1.6, p.z);
    const inapoi = dir.clone().negate().add(new THREE.Vector3(0, 0.25, 0)).normalize();
    const cam = cap.clone().addScaledVector(inapoi, this.vedere);
    cam.y = Math.max(0.6, cam.y);
    // un pas în dreapta: copilul nu stă chiar în mijlocul crucii
    const dr = new THREE.Vector3(Math.cos(p.yaw), 0, -Math.sin(p.yaw));
    cam.addScaledVector(dr, 0.9);
    this.camera.position.copy(cam);
    this.camera.lookAt(cap.clone().addScaledVector(dr, 0.9).addScaledVector(dir, 6));
    this.eu.position.set(p.x, p.y, p.z);
    this.eu.rotation.y = p.yaw + Math.PI;
    if (this.kooli && this.mod === 'picteaza') this.kooli.position.set(this.kp.x, 1.1 + Math.abs(Math.sin(this.t * 6)) * 0.25, this.kp.z);
    else if (this.kooli) this.kooli.position.set(p.x - Math.cos(p.yaw) * 1.1, p.y + 1.7 + Math.sin(this.t * 3) * 0.12, p.z + Math.sin(p.yaw) * 1.1);
    // mantia flutură când alergi; urma-curcubeu lasă pete de culoare
    const fuge = Math.hypot(p.x - (this.px ?? p.x), p.z - (this.pz ?? p.z)) / Math.max(dt, 0.001);
    this.px = p.x;
    this.pz = p.z;
    if (this.mantie) this.mantie.rotation.x = -Math.min(0.9, fuge * 0.08) - Math.sin(this.t * 9) * 0.06;
    if (this.costum?.urma && fuge > 1 && p.y < 0.2) {
      this.tUrma = (this.tUrma || 0) - dt;
      if (this.tUrma <= 0) {
        this.tUrma = 0.12;
        const u = new THREE.Mesh(new THREE.CircleGeometry(0.28, 10), mat(CULORI_BALOANE[Math.floor(this.t * 8) % 5]));
        u.rotation.x = -Math.PI / 2;
        u.position.set(p.x, 0.03, p.z);
        this.scene.add(u);
        this.bucati.push({ m: u, stinge: 1.6 });
      }
    }
    // ținta (+) se aprinde când e o țintă sub ea
    const ochit = this.ochit();
    this.cruce.classList.toggle('pe-tinta', !!ochit.tinta);
  }

  misca(dt) {
    const p = this.p;
    let fx = -this.joy.y;
    let sx = this.joy.x;
    const t = this.taste;
    if (t.w || t.arrowup) fx += 1;
    if (t.s || t.arrowdown) fx -= 1;
    if (t.a || t.arrowleft) sx -= 1;
    if (t.d || t.arrowright) sx += 1;
    const l = Math.hypot(fx, sx);
    if (l > 1) {
      fx /= l;
      sx /= l;
    }
    const role = this.abil?.id === 'role' && this.t < this.abilPana;
    const v = VITEZA * (role ? 1.8 : 1) * dt;
    let nx = p.x + (fx * -Math.sin(p.yaw) + sx * Math.cos(p.yaw)) * v;
    let nz = p.z + (fx * -Math.cos(p.yaw) - sx * Math.sin(p.yaw)) * v;
    nx = Math.max(-L + 0.8, Math.min(L - 0.8, nx));
    nz = Math.max(-L + 0.8, Math.min(L - 0.8, nz));
    // copacii, fântâna și băncile: alunecă pe lângă ele
    for (const b of this.obstacole) {
      const dx = nx - b.x;
      const dz = nz - b.z;
      const d = Math.hypot(dx, dz);
      const min = b.r + 0.45;
      if (d < min && d > 0.0001 && p.y < 1.2) {
        nx = b.x + (dx / d) * min;
        nz = b.z + (dz / d) * min;
      }
    }
    p.x = nx;
    p.z = nz;
    if (this.abil?.id === 'bula' && this.t < this.abilPana) {
      // plutește deasupra, încet
      p.y += (3.2 - p.y) * Math.min(1, dt * 4);
      p.vy = 0;
      return;
    }
    p.vy -= (this.lume.gravitatie || 20) * dt;
    p.y += p.vy * dt;
    if (p.y <= 0) {
      p.y = 0;
      p.vy = 0;
      p.jos = true;
      p.sarituri = 0;
    }
  }

  /** Unde arată crucea: ținta (cu ochire ajutată) sau punctul de pe jos / din depărtare. */
  ochit() {
    const o = this.camera.position;
    const d = new THREE.Vector3();
    this.camera.getWorldDirection(d);
    let cea = null;
    let best = AJUTOR_OCHIRE;
    for (const t of this.tinte) {
      if (t.stare !== 'merge') continue;
      const c = new THREE.Vector3(t.x, t.g.position.y + t.cy, t.z);
      const v = c.clone().sub(o);
      const dist = v.length();
      if (dist > 40) continue;
      const cos = v.normalize().dot(d);
      // cele apropiate au voie puțin mai departe de cruce (sunt mai mari pe ecran)
      const prag = best - (dist < 8 ? 0.02 : 0);
      if (cos > prag) {
        best = cos;
        cea = { t, c };
      }
    }
    if (cea) return { tinta: cea.t, punct: cea.c };
    const k = d.y < -0.01 ? Math.min(45, -o.y / d.y) : 45;
    return { tinta: null, punct: o.clone().addScaledVector(d, k) };
  }

  stropeste(dt) {
    const a = this.arma;
    const mag = (this.abil?.id === 'magnet' ? 2 : 1) * (this.mod === 'picteaza' ? 1.6 : 1);
    const sup = this.t < this.superPana;
    this.tFoc -= dt;
    const poate = this.trage && !this.laFantana && !this.terminat && !(this.pStart > 0);
    if (!poate) {
      this.tFaraFoc += dt;
      // rezervorul se reumple singur: repede când nu stropești…
      if (this.tFaraFoc > 0.4) this.rez = Math.min(a.rez, this.rez + dt * (a.arc ? 2.5 : 8) * mag);
    } else {
      // …și încet chiar dacă ții butonul apăsat (copiii mici țin apăsat tot timpul)
      this.tFaraFoc = 0;
      this.rez = Math.min(a.rez, this.rez + dt * (a.arc ? 0.7 : a.foc * 0.45) * mag);
    }
    this.focBtn.style.setProperty('--plin', `${Math.round((this.rez / a.rez) * 100)}%`);
    this.focBtn.classList.toggle('gol', this.rez < 1);
    if (!poate || this.tFoc > 0) return;
    if (this.rez < 1) {
      if (!this.spusGol) {
        this.spusGol = true;
        this.mesaj('💧 Stropitoarea s-a golit. Lasă butonul o clipă, se umple singură!', 1800);
      }
      return;
    }
    this.spusGol = false;
    this.tFoc = 1 / a.foc;
    if (!sup) this.rez -= 1;
    const { punct } = this.ochit();
    const p = this.p;
    const dr = new THREE.Vector3(Math.cos(this.p.yaw), 0, -Math.sin(this.p.yaw));
    const jeturi = a.jeturi || 1;
    for (let j = 0; j < jeturi; j++) {
      const ofs = jeturi > 1 && !a.evantai ? (j - (jeturi - 1) / 2) * 0.5 : 0;
      const start = new THREE.Vector3(p.x, p.y + 1.05, p.z).addScaledVector(dr, 0.55 + ofs);
      const tinta = punct.clone().addScaledVector(dr, ofs * 0.6);
      const v = tinta.clone().sub(start);
      const dist = v.length();
      v.normalize().multiplyScalar(a.viteza);
      const g = a.arc ? G_BALON : G_APA;
      // ridicăm puțin stropul, ca arcul să cadă chiar în țintă
      v.y += (g * (dist / a.viteza)) / 2;
      // pensula-curcubeu: jeturile se deschid în evantai
      if (a.evantai) v.applyAxisAngle(new THREE.Vector3(0, 1, 0), (j - (jeturi - 1) / 2) * 0.13);
      const cul = sup ? '#facc15' : a.curcubeu ? CULORI_BALOANE[(j + Math.floor(this.t * 6)) % 5] : null;
      this.strop(start, v, a.urmareste ? 0.4 : g, a, null, cul, sup ? a.dmg * 2 : a.dmg);
    }
  }
  strop(start, v, g, a, alTintei = null, cul = null, dmg = 0) {
    let m;
    if (alTintei) m = sfera(0.22, alTintei, 8);
    else if (a.arc) m = sfera(0.3, cul || CULORI_BALOANE[Math.floor(Math.random() * 5)], 10);
    else if (a.urmareste) m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), mat(cul || a.culoare, { transparent: true, opacity: 0.6 }));
    else if (a.scurt) m = sfera(0.2, cul || a.culoare, 7);
    else m = sfera(0.12, cul || a.culoare, 8);
    m.position.copy(start);
    this.scene.add(m);
    this.stropi.push({ m, v, g, a, dmg, viata: a?.scurt || (a?.urmareste ? 3 : 2.2), alTintei: !!alTintei, culoare: alTintei });
  }
  mutaStropi(dt) {
    for (let i = this.stropi.length - 1; i >= 0; i--) {
      const s = this.stropi[i];
      s.viata -= dt;
      if (s.a?.urmareste && !s.alTintei) {
        // bulele de săpun se îndreaptă singure spre cea mai apropiată țintă din față
        let cea = null;
        let dmin = 16;
        for (const t of this.tinte) {
          if (t.stare !== 'merge') continue;
          const d = Math.hypot(t.x - s.m.position.x, t.g.position.y + t.cy - s.m.position.y, t.z - s.m.position.z);
          if (d < dmin) {
            dmin = d;
            cea = t;
          }
        }
        if (cea) {
          const vrea = new THREE.Vector3(cea.x, cea.g.position.y + cea.cy, cea.z).sub(s.m.position).normalize().multiplyScalar(s.a.viteza);
          s.v.lerp(vrea, Math.min(1, dt * 3));
        }
      }
      s.v.y -= s.g * dt;
      s.m.position.addScaledVector(s.v, dt);
      const q = s.m.position;
      let gata = s.viata <= 0 || q.y < 0.05;
      if (s.doarDeVazut) {
        // stropul aruncat spre un prieten: se vede, dar nu murdărește aici
      } else if (s.alTintei) {
        // stropul unei ținte: nimerește copilul?
        const d = Math.hypot(q.x - this.p.x, q.z - this.p.z);
        if (!gata && d < 0.7 && q.y > this.p.y && q.y < this.p.y + 1.9) {
          this.murdar(s.culoare);
          gata = true;
        }
      } else if (!gata) {
        for (const t of this.tinte) {
          if (t.stare !== 'merge') continue;
          const cy = t.g.position.y + t.cy;
          if (Math.hypot(q.x - t.x, q.y - cy, q.z - t.z) < t.r + 0.25) {
            if (!s.a.stropire) this.loveste(t, s.dmg);
            gata = true;
            break;
          }
        }
      }
      if (gata) {
        if (this.mod === 'picteaza' && !s.alTintei && q.y < 0.3) this.picteaza(q.x, q.z, s.a.stropire ? s.a.stropire * 0.8 : s.a.scurt ? 1.7 : 1.6, 1);
        if (!s.alTintei && s.a.stropire) {
          // balonul cu apă se sparge: udă tot în jur
          for (const t of this.tinte) if (t.stare === 'merge' && Math.hypot(q.x - t.x, q.z - t.z) < s.a.stropire + (t.sef ? t.r : 0)) this.loveste(t, s.dmg);
          this.improasca(q, '#7dd3fc', 16, 5);
        } else this.improasca(q, s.alTintei ? s.culoare : '#bae6fd', 5, 2.5);
        this.scene.remove(s.m);
        s.m.geometry.dispose();
        this.stropi.splice(i, 1);
      }
    }
  }
  loveste(t, dmg, de = null) {
    if (this.oaspete) {
      // la prieten: doar tresare; gazda spală ținta și ne spune cine a spălat-o
      t.alb = 0.18;
      this.grup.trimite({ t: 'lov', id: t.id, dmg });
      return;
    }
    t.deLa = de ?? this.grup?.eu ?? null;
    t.viata -= dmg;
    t.alb = 0.18;
    // pe măsură ce o speli, ținta se face tot mai deschisă la culoare
    const k = Math.max(0, t.viata) / t.d.viata;
    for (const c of t.corp) {
      c.userData.cul ??= c.material.color.clone();
      c.material.color.copy(c.userData.cul).lerp(new THREE.Color('#ffffff'), (1 - k) * 0.6);
    }
    if (t.sef) this.sefBara();
    if (t.viata <= 0) this.curata(t);
  }
  sefBara() {
    const t = this.sef;
    this.sefEl.querySelector('span').style.width = `${Math.max(0, Math.round((t.viata / t.d.viata) * 100))}%`;
  }
  curata(t, de = null) {
    t.stare = 'pleaca';
    t.tPleaca = 0;
    // cu prietenii: fiecare își numără doar țintele spălate de el
    const cine = de ?? t.deLa ?? this.grup?.eu ?? null;
    if (this.grup && !this.oaspete) this.grup.trimite({ t: 'cur', id: t.id, de: cine });
    if (!this.grup || cine === this.grup.eu) this.curatate++;
    const poz = new THREE.Vector3(t.x, t.g.position.y + 0.6 * t.sc, t.z);
    if (t.sef) {
      this.sefSpalat = true;
      this.sefEl.classList.remove('vizibil');
      this.improasca(poz, null, 60, 8);
      this.mesaj(`👑 ${t.d.nume} ${t.d.gata}`, 3200);
    }
    if (t.tip === 'balon') this.improasca(poz, null, 26, 6); // confetti
    else if (t.tip === 'robot') this.improasca(poz, '#fde047', 18, 5); // scântei
    else this.improasca(poz, '#e0f2fe', 12, 3); // spumă
    if (t.tip === 'noroi') this.floare(t.x, t.z);
    if (t.tip === 'extra') {
      const f = new THREE.Group();
      const disc = cilindru(1.1, 1.1, 0.18, '#94a3b8', 20);
      const dom = sfera(0.55, '#bae6fd', 12);
      dom.position.y = 0.2;
      dom.material.transparent = true;
      dom.material.opacity = 0.7;
      f.add(disc, dom);
      f.position.set(t.x, 3.5 * t.sc, t.z);
      f.scale.setScalar(t.sc);
      this.scene.add(f);
      t.farfurie = f;
    }
    this.o.laCuratat?.(t.tip, this.curatate, t.sef ? t.d : null);
    this.stareHud();
  }
  floare(x, z) {
    if (this.flori > 90) return;
    this.flori++;
    const f = new THREE.Group();
    const tulpina = cilindru(0.04, 0.04, 0.5, '#16a34a', 6);
    tulpina.position.y = 0.25;
    const mijloc = sfera(0.11, '#fde047', 8);
    mijloc.position.y = 0.55;
    f.add(tulpina, mijloc);
    const c = CULORI_BALOANE[this.flori % 5];
    for (let i = 0; i < 5; i++) {
      const pt = sfera(0.11, c, 6);
      pt.position.set(Math.cos((i / 5) * Math.PI * 2) * 0.17, 0.55, Math.sin((i / 5) * Math.PI * 2) * 0.17);
      f.add(pt);
    }
    f.position.set(x, 0, z);
    f.scale.setScalar(0.01);
    this.scene.add(f);
    this.bucati.push({ m: f, creste: 0 });
  }
  improasca(poz, culoare, n, viteza) {
    for (let i = 0; i < n; i++) {
      const m = sfera(0.07 + Math.random() * 0.05, culoare || CULORI_BALOANE[i % 5], 5);
      m.position.copy(poz);
      const v = new THREE.Vector3((Math.random() - 0.5) * viteza, Math.random() * viteza * 0.8 + 1, (Math.random() - 0.5) * viteza);
      this.scene.add(m);
      this.bucati.push({ m, v, viata: 0.6 + Math.random() * 0.5 });
    }
  }
  mutaBucati(dt) {
    for (let i = this.bucati.length - 1; i >= 0; i--) {
      const b = this.bucati[i];
      if (b.stinge != null) {
        b.stinge -= dt;
        b.m.scale.setScalar(Math.max(0.01, Math.min(1, b.stinge)));
        if (b.stinge <= 0) {
          this.scene.remove(b.m);
          b.m.geometry.dispose();
          this.bucati.splice(i, 1);
        }
        continue;
      }
      if (b.creste != null) {
        b.creste = Math.min(1, b.creste + dt * 2.5);
        b.m.scale.setScalar(b.creste);
        if (b.creste >= 1) this.bucati.splice(i, 1);
        continue;
      }
      b.viata -= dt;
      b.v.y -= 9 * dt;
      b.m.position.addScaledVector(b.v, dt);
      if (b.viata <= 0 || b.m.position.y < 0) {
        this.scene.remove(b.m);
        b.m.geometry.dispose();
        this.bucati.splice(i, 1);
      }
    }
  }

  mutaTinte(dt) {
    const p = this.p;
    for (let i = this.tinte.length - 1; i >= 0; i--) {
      const t = this.tinte[i];
      t.u += dt;
      if (t.alb > 0) t.alb -= dt;
      if (t.stare === 'pleaca') {
        // fiecare pleacă fericit, în felul lui
        t.tPleaca += dt;
        const k = t.tPleaca;
        const kk = t.sef ? k / 2.5 : k; // șeful pleacă mai încet, să se vadă bine
        if (t.tip === 'noroi') t.g.scale.setScalar(t.sc * Math.max(0.01, 1 - kk * 1.6));
        else if (t.tip === 'balon') t.g.scale.setScalar(t.sc * Math.max(0.01, 1 - kk * 4));
        else if (t.tip === 'robot') {
          t.g.rotation.y += dt * 12;
          t.g.position.y = Math.abs(Math.sin(k * 10)) * 0.3;
          for (const c of t.corp) c.material.color.setHSL((k * 0.8 + c.id * 0.1) % 1, 0.8, 0.6);
          if (k > 1.6) t.g.scale.setScalar(t.sc * Math.max(0.01, 1 - (k - 1.6) * 3));
        } else if (t.tip === 'extra') {
          if (k > 0.5) {
            t.g.position.y = (k - 0.5) * 4;
            t.farfurie.position.y = 3.5 * t.sc + Math.max(0, k - 0.5) * 4;
          }
          t.g.rotation.y += dt * 6;
        }
        if (k > (t.tip === 'robot' ? 2 : t.tip === 'extra' ? 2.2 : t.sef ? 1.8 : 0.7)) {
          this.scene.remove(t.g);
          if (t.farfurie) this.scene.remove(t.farfurie);
          this.tinte.splice(i, 1);
        }
        continue;
      }
      if (this.oaspete) {
        // la prieten, țintele doar alunecă spre locul trimis de gazdă
        const k = Math.min(1, dt * 8);
        t.x += ((t.nx ?? t.x) - t.x) * k;
        t.z += ((t.nz ?? t.z) - t.z) * k;
        t.g.position.set(t.x, t.g.position.y + ((t.ny ?? t.g.position.y) - t.g.position.y) * k, t.z);
        t.g.rotation.y = Math.atan2(p.x - t.x, p.z - t.z);
        const puls = t.alb > 0 ? 1 + Math.sin(t.u * 50) * 0.07 : 1;
        t.g.scale.setScalar(puls * t.sc);
        continue;
      }
      // cu prietenii, fiecare țintă merge spre cel mai apropiat copil
      let cine = null;
      let tp = p;
      if (this.amici.size) {
        let dm = Math.hypot(p.x - t.x, p.z - t.z);
        for (const [id, a] of this.amici) {
          const da = Math.hypot(a.x - t.x, a.z - t.z);
          if (da < dm) {
            dm = da;
            cine = id;
            tp = a;
          }
        }
      }
      const dx = tp.x - t.x;
      const dz = tp.z - t.z;
      const d = Math.hypot(dx, dz) || 1;
      let vx = 0;
      let vz = 0;
      const sp = t.d.viteza * (1 + Math.min(0.4, this.valN * 0.04));
      if (t.tip === 'balon') {
        // baloanele plutesc în cerc în jurul copilului, la 6–10 metri
        const dorit = 7 + Math.sin(t.u * 0.7) * 2;
        const rad = (d - dorit) / Math.max(1, d);
        vx = (dx * rad - dz * 0.6 * t.lat / d * dorit / 3) * sp * 0.4;
        vz = (dz * rad + dx * 0.6 * t.lat / d * dorit / 3) * sp * 0.4;
        t.g.position.y = t.y + Math.sin(t.u * 2) * 0.4;
      } else {
        const stop = t.d.arunca ? t.d.arunca * 0.6 : 0.9;
        if (d > stop) {
          vx = (dx / d) * sp;
          vz = (dz / d) * sp;
        }
        // extratereștrii se mai feresc într-o parte
        if (t.tip === 'extra') {
          vx += (-dz / d) * Math.sin(t.u * 1.3) * 1.6 * t.lat;
          vz += (dx / d) * Math.sin(t.u * 1.3) * 1.6 * t.lat;
          t.g.position.y = Math.abs(Math.sin(t.u * 4)) * 0.6;
        } else if (t.tip === 'noroi') {
          const s = 1 + Math.sin(t.u * 6) * 0.08;
          t.g.scale.set(s * t.sc, (2 - s) * t.sc, s * t.sc);
        } else if (t.tip === 'robot') {
          t.g.position.y = Math.abs(Math.sin(t.u * 7)) * 0.08;
          if (t.bec) t.bec.material.color.set(Math.sin(t.u * 8) > 0 ? '#ef4444' : '#fca5a5');
        }
      }
      // nu se îngrămădesc unele în altele
      for (const u of this.tinte) {
        if (u === t || u.stare !== 'merge') continue;
        const ex = t.x - u.x;
        const ez = t.z - u.z;
        const e = Math.hypot(ex, ez);
        if (e < 1.6 + (t.sef || u.sef ? 2 : 0) && e > 0.001) {
          vx += (ex / e) * 1.5;
          vz += (ez / e) * 1.5;
        }
      }
      t.x = Math.max(-L + 1, Math.min(L - 1, t.x + vx * dt));
      t.z = Math.max(-L + 1, Math.min(L - 1, t.z + vz * dt));
      for (const b of this.obstacole) {
        const ox = t.x - b.x;
        const oz = t.z - b.z;
        const od = Math.hypot(ox, oz);
        if (t.tip !== 'balon' && od < b.r + 0.6 && od > 0.001) {
          t.x = b.x + (ox / od) * (b.r + 0.6);
          t.z = b.z + (oz / od) * (b.r + 0.6);
        }
      }
      t.g.position.x = t.x;
      t.g.position.z = t.z;
      t.g.rotation.y = Math.atan2(dx, dz);
      // stropită: tresare puțin (pulsează), fără să-și schimbe locul
      const puls = t.alb > 0 ? 1 + Math.sin(t.u * 50) * 0.07 : 1;
      if (t.tip === 'noroi') t.g.scale.multiplyScalar(puls);
      else t.g.scale.setScalar(puls * t.sc);
      // atacurile, mereu cu ceva care se spală: noroi, vopsea, gelatină
      if (this.laFantana || this.terminat) continue;
      const sus = p.y > 1.5; // în bulă sau în săritură mare: petele de jos nu ajung la el
      if (t.tip === 'noroi' && t.d.atinge && d < t.d.atinge) {
        if (sus && cine == null) continue;
        if (this.t - t.tAtins > 1.6) {
          t.tAtins = this.t;
          if (cine != null) this.grup.trimite({ t: 'ar', id: t.id, spre: cine, atins: 1 });
          else this.murdar('#7c4a21');
        }
      } else if (t.d.arunca && d < t.d.arunca) {
        t.tAr -= dt;
        if (t.tAr <= 0 && cine != null) {
          // aruncă spre un prieten: la el stropul e adevărat, aici doar se vede
          t.tAr = t.d.pauza * (0.8 + Math.random() * 0.4);
          this.grup.trimite({ t: 'ar', id: t.id, spre: cine });
          this.arunca(t, tp, false);
        } else if (t.tAr <= 0) {
          t.tAr = t.d.pauza * (0.8 + Math.random() * 0.4);
          const start = new THREE.Vector3(t.x, (t.tip === 'robot' ? 1.6 : 1.1) * t.sc, t.z);
          const tinta = new THREE.Vector3(p.x, p.y + 1, p.z);
          const v = tinta.clone().sub(start);
          const dist = v.length();
          const viteza = 9;
          v.normalize().multiplyScalar(viteza);
          v.y += (G_APA * (dist / viteza)) / 2;
          this.strop(start, v, G_APA, null, t.sef ? t.d.culoare : t.tip === 'robot' ? '#f97316' : '#84cc16');
        }
      }
    }
  }

  murdar(culoare) {
    if (this.laFantana || (this.abil?.id === 'scut' && this.t < this.abilPana)) return;
    this.curat--;
    this.pata(culoare);
    this.o.laMurdar?.(this.curat);
    if (this.curat <= 0) {
      // plin de noroi: 3 secunde la fântână, apoi înapoi în joc
      this.laFantana = 3;
      this.curat = 0;
      this.p.x = 0;
      this.p.z = 4.6;
      this.p.y = 0;
      this.p.vy = 0;
      this.p.yaw = 0;
      this.trage = false;
      this.mesaj('🚿 Ești plin de noroi! Te speli la fântână…', 2600);
      this.o.laMesaj?.('Hihi, te-au umplut de noroi! Te speli la fântână și revii imediat. 🚿', 'curios');
    }
    this.stareHud();
  }

  /** Ce a făcut copilul în runda asta (îl trimitem serverului). */
  rezultat(tot = false) {
    if (this.mod === 'picteaza') return { mod: 'picteaza', ...this.procente(), secunde: Math.round(PICTEAZA_SEC - this.timpRamas), tot };
    return { valuri: this.valuriGata, curatate: this.curatate, secunde: Math.round(this.t), tot, lume: this.lume.id, sef: this.sefSpalat };
  }

  marime() {
    const w = this.el.clientWidth || 300;
    const hh = this.el.clientHeight || 300;
    this.lw = this.el.clientWidth;
    this.lh = this.el.clientHeight;
    this.renderer.setSize(w, hh, false);
    this.camera.aspect = w / hh;
    this.camera.updateProjectionMatrix();
  }
  distruge() {
    this.oprit = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.tMesaj);
    if (document.pointerLockElement) document.exitPointerLock?.();
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
    window.removeEventListener('resize', this.redim);
    this.renderer.dispose();
    this.el.replaceChildren();
  }
}

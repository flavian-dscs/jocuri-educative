// 🏙️ Orașul Isteț (3D): copilul conduce o mașinuță prin centrul orașului, cu Kooli pe scaunul din dreapta.
// Străzile fac un caroiaj: 4 coloane × 5 rânduri de clădiri; Bulevardul Meseriilor (între rândurile 1 și 2)
// are trei semafoare cu treceri de pietoni. Mașina merge doar pe stradă și se oprește moale la margine;
// la semaforul roșu nu intră în intersecție. Fiecare clădire are în față un loc de oprire: acolo copilul intră.
// Grafica e făcută din cod (fără desene noi), ca să meargă și pe telefoane mai vechi.
import * as THREE from '/vendor/three/three.module.min.js';

export const PAS = 24; // distanța dintre două străzi
const DRUM = 9; // lățimea străzii
const LOT = (PAS - DRUM) / 2; // jumătate din latura unui cvartal
const XS = [-2, -1, 0, 1, 2].map((k) => k * PAS); // străzile nord–sud
const ZS = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => k * PAS); // străzile est–vest
const MARGINE_X = XS[4] + DRUM / 2;
const MARGINE_Z = ZS[5] + DRUM / 2;
const BULEVARD = ZS[2]; // între rândurile 1 și 2
const SEMAFOARE = [-PAS, 0, PAS].map((x, i) => ({ x, z: BULEVARD, faza: i * 4.5 }));
const CICLU = 14; // verde 0–7, galben 7–9, roșu 9–14
const R_MASINA = 1.3;
const VMAX = 9;

/** Centrul cvartalului unei clădiri și locul de oprire din fața ei (pe strada de la sud). */
export const centru = (c) => ({ x: (c.col - 1.5) * PAS, z: (c.rand - 2) * PAS });
export const oprire = (c) => {
  const p = centru(c);
  return { x: p.x, z: p.z + PAS / 2 };
};

function textSprite(text, marime = 1.4) {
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
/** Firma clădirii: emoji și nume, pe un panou alb rotunjit. */
function firma(icon, nume) {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 160;
  const g = cv.getContext('2d');
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#1e293b';
  g.lineWidth = 8;
  g.beginPath();
  if (g.roundRect) g.roundRect(6, 6, 500, 148, 40);
  else g.rect(6, 6, 500, 148);
  g.fill();
  g.stroke();
  g.textBaseline = 'middle';
  g.font = '88px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  g.fillText(icon, 26, 84);
  g.fillStyle = '#1e293b';
  let px = 64;
  g.font = `bold ${px}px system-ui, sans-serif`;
  while (g.measureText(nume).width > 360 && px > 30) g.font = `bold ${(px -= 4)}px system-ui, sans-serif`;
  g.fillText(nume, 130, 86);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false }));
  s.scale.set(7.2, 2.25, 1);
  return s;
}
function ferestre(culoare) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = culoare;
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#bfe3ff';
  g.strokeStyle = '#475569';
  g.lineWidth = 2;
  for (const [x, y] of [[10, 12], [38, 12]]) {
    g.fillRect(x, y, 16, 22);
    g.strokeRect(x, y, 16, 22);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function imagineSprite(src, w, h, cb) {
  const img = new Image();
  img.onload = () => {
    const cv = document.createElement('canvas');
    cv.width = 240;
    cv.height = Math.round(240 * (h / w));
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
    s.scale.set(w, h, 1);
    cb(s);
  };
  img.src = src;
}

/** Culoarea semaforului i la momentul t (secunde): 'verde' | 'galben' | 'rosu'. */
export function culoareSemafor(i, t) {
  const f = (((t + SEMAFOARE[i].faza) % CICLU) + CICLU) % CICLU;
  return f < 7 ? 'verde' : f < 9 ? 'galben' : 'rosu';
}
/** Punctul (x, z) e pe stradă, cu loc pentru mașină? */
export function peStrada(x, z, r = R_MASINA) {
  if (Math.abs(x) > MARGINE_X - r || Math.abs(z) > MARGINE_Z - r) return false;
  const lx = Math.max(XS[0], Math.min(XS[4], Math.round(x / PAS) * PAS));
  const lz = Math.max(ZS[0], Math.min(ZS[5], Math.round((z - PAS / 2) / PAS) * PAS + PAS / 2));
  return Math.abs(x - lx) <= DRUM / 2 - r || Math.abs(z - lz) <= DRUM / 2 - r;
}
const inIntersectie = (x, z, s) => Math.abs(x - s.x) < DRUM / 2 + 0.2 && Math.abs(z - s.z) < DRUM / 2 + 0.2;

export class Oras {
  /**
   * o: { cladiri, avatarSVG, emoji, kooliSrc, laCladire(c), laTinta(c), laSemafor(), laMesaj(text, stare) }
   */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    this.cladiri = o.cladiri;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.domElement.className = 'lume-canvas';
    el.append(this.renderer.domElement);
    const sc = (this.scene = new THREE.Scene());
    sc.background = new THREE.Color('#9fd8ff');
    sc.fog = new THREE.Fog('#9fd8ff', 60, 150);
    sc.add(new THREE.HemisphereLight('#ffffff', '#6b8f4e', 1.8));
    const soare = new THREE.DirectionalLight('#ffffff', 1.2);
    soare.position.set(-30, 60, 20);
    sc.add(soare);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 400);

    this.oras();
    this.semafoare();
    this.pietoni();
    this.masina();
    this.sageata();

    const start = oprire(this.cladiri.find((c) => c.id === 'casa') || this.cladiri[0]);
    this.p = { x: start.x, z: start.z + 1.5, h: Math.PI / 2, v: 0 }; // h: direcția (0 = spre +z); pornește spre est, de-a lungul străzii
    this.tinta = null;
    this.tura = false;
    this.pauza = false;
    this.laOprire = 'casa'; // clădirea la care stă acum (nu o anunțăm din nou până nu pleacă)
    this.asteapta = SEMAFOARE.map(() => false);
    this.joy = { x: 0, y: 0 };
    this.taste = {};
    this.hud();
    this.evenimente();
    this.marime();
    this.ultim = performance.now();
    this.t0 = performance.now();
    const bucla = (t) => {
      if (this.oprit) return;
      this.raf = requestAnimationFrame(bucla);
      const dt = Math.min(0.05, (t - this.ultim) / 1000);
      this.ultim = t;
      this.pas(dt);
      this.renderer.render(this.scene, this.camera);
    };
    this.raf = requestAnimationFrame(bucla);
  }

  // ---------------------------------------------------------------- orașul
  oras() {
    const sc = this.scene;
    const iarba = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: '#7cc36a' }));
    iarba.rotation.x = -Math.PI / 2;
    iarba.position.y = -0.02;
    sc.add(iarba);
    // asfaltul: un dreptunghi mare sub tot centrul; cvartalele stau deasupra lui
    const asfalt = new THREE.Mesh(new THREE.PlaneGeometry(MARGINE_X * 2, MARGINE_Z * 2), new THREE.MeshLambertMaterial({ color: '#4b5563' }));
    asfalt.rotation.x = -Math.PI / 2;
    sc.add(asfalt);
    const alb = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const galben = new THREE.MeshBasicMaterial({ color: '#facc15' });
    const linie = (x, z, w, d, m = alb) => {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
      l.rotation.x = -Math.PI / 2;
      l.position.set(x, 0.02, z);
      sc.add(l);
    };
    // marcajul din mijlocul străzilor (întrerupt); pe bulevard, galben
    for (const x of XS) for (let z = ZS[0] + DRUM / 2 + 1; z < ZS[5] - DRUM / 2; z += 4) if (!ZS.some((q) => Math.abs(z + 1 - q) < DRUM / 2 + 0.5)) linie(x, z + 1, 0.25, 2);
    for (const z of ZS) for (let x = XS[0] + DRUM / 2 + 1; x < XS[4] - DRUM / 2; x += 4) if (!XS.some((q) => Math.abs(x + 1 - q) < DRUM / 2 + 0.5)) linie(x + 1, z, 2, z === BULEVARD ? 0.4 : 0.25, z === BULEVARD ? galben : alb);
    // trecerile de pietoni, pe toate cele patru laturi ale intersecțiilor cu semafor
    for (const s of SEMAFOARE)
      for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]])
        for (let k = -3; k <= 3; k++) {
          const off = DRUM / 2 + 1.2;
          if (dz) linie(s.x + k * 1.2, s.z + dz * off, 0.6, 1.8);
          else linie(s.x + dx * off, s.z + k * 1.2, 1.8, 0.6);
        }
    // cvartalele: trotuar, iarbă, clădire, copaci
    const trotuar = new THREE.MeshLambertMaterial({ color: '#d6d3d1' });
    const gazon = new THREE.MeshLambertMaterial({ color: '#86cf6f' });
    this.locuri = [];
    for (const c of this.cladiri) {
      const { x, z } = centru(c);
      const t = new THREE.Mesh(new THREE.BoxGeometry(LOT * 2, 0.3, LOT * 2), trotuar);
      t.position.set(x, 0.15, z);
      const gz = new THREE.Mesh(new THREE.BoxGeometry(LOT * 2 - 1.6, 0.32, LOT * 2 - 1.6), gazon);
      gz.position.set(x, 0.16, z);
      sc.add(t, gz);
      this.cladire(c, x, z);
      for (const [a, b] of [[-1, -1], [1, -1]]) this.copac(x + a * (LOT - 1.1), z + b * (LOT - 1.1), 0.75);
      // locul de oprire: un dreptunghi pe stradă, în fața ușii
      const o = oprire(c);
      const loc = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 32), new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.55, depthWrite: false }));
      loc.rotation.x = -Math.PI / 2;
      loc.position.set(o.x, 0.04, o.z);
      sc.add(loc);
      this.locuri.push({ c, o, loc });
    }
    // copaci în jurul orașului
    for (let k = 0; k < 70; k++) {
      const u = (k / 70) * Math.PI * 2;
      const r = 72 + (k % 3) * 6;
      this.copac(Math.cos(u) * r * 0.85, Math.sin(u) * r, 1 + (k % 4) * 0.2);
    }
    // stâlpul ghid de la țintă (se vede de departe)
    this.far = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
    this.far.visible = false;
    sc.add(this.far);
  }

  cladire(c, x, z) {
    const sc = this.scene;
    const H = 3.4 * (c.etaje || 1) + 1;
    const W = c.id === 'gara' ? 12 : 10;
    const D = 9;
    const tex = ferestre(c.culoare || '#e2e8f0');
    tex.repeat.set(W / 4, (H - 1) / 3.4);
    const mat = new THREE.MeshLambertMaterial({ map: tex });
    const corp = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [mat, mat, new THREE.MeshLambertMaterial({ color: '#64748b' }), mat, mat, mat]);
    corp.position.set(x, H / 2 + 0.3, z - 0.6);
    sc.add(corp);
    if (c.id === 'casa') {
      const acoperis = new THREE.Mesh(new THREE.ConeGeometry(7.6, 3.6, 4), new THREE.MeshLambertMaterial({ color: '#dc2626' }));
      acoperis.rotation.y = Math.PI / 4;
      acoperis.position.set(x, H + 0.3 + 1.8, z - 0.6);
      sc.add(acoperis);
    } else {
      const acoperis = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.5, D + 0.6), new THREE.MeshLambertMaterial({ color: '#475569' }));
      acoperis.position.set(x, H + 0.55, z - 0.6);
      sc.add(acoperis);
    }
    // ușa (spre sud, spre strada cu locul de oprire)
    const usa = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 0.2), new THREE.MeshLambertMaterial({ color: '#7c4a1e' }));
    usa.position.set(x, 1.7, z - 0.6 + D / 2 + 0.05);
    sc.add(usa);
    const f = firma(c.icon, c.nume);
    f.position.set(x, H + (c.id === 'casa' ? 5.4 : 2.4), z + 1);
    sc.add(f);
    const ic = textSprite(c.icon, 2.4);
    ic.position.set(x, 4.6, z - 0.6 + D / 2 + 0.3);
    sc.add(ic);
  }

  copac(x, z, k = 1) {
    if (!this.mTrunchi) {
      this.mTrunchi = new THREE.MeshLambertMaterial({ color: '#8b5a2b' });
      this.mCoroana = new THREE.MeshLambertMaterial({ color: '#2f9e44' });
      this.gTrunchi = new THREE.CylinderGeometry(0.25, 0.3, 1.6, 6);
      this.gCoroana = new THREE.ConeGeometry(1.4, 3, 7);
    }
    const t = new THREE.Mesh(this.gTrunchi, this.mTrunchi);
    t.scale.setScalar(k);
    t.position.set(x, 0.8 * k + 0.3, z);
    const cr = new THREE.Mesh(this.gCoroana, this.mCoroana);
    cr.scale.setScalar(k);
    cr.position.set(x, 2.9 * k + 0.3, z);
    this.scene.add(t, cr);
  }

  semafoare() {
    this.lumini = SEMAFOARE.map((s) => {
      const g = new THREE.Group();
      const stalp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 4.2, 8), new THREE.MeshLambertMaterial({ color: '#334155' }));
      stalp.position.y = 2.1;
      const cutie = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.4, 0.7), new THREE.MeshLambertMaterial({ color: '#1e293b' }));
      cutie.position.y = 4.6;
      g.add(stalp, cutie);
      const becuri = {};
      [['rosu', '#ef4444', 5.35], ['galben', '#facc15', 4.6], ['verde', '#22c55e', 3.85]].forEach(([k, cul, y]) => {
        const m = new THREE.MeshBasicMaterial({ color: cul });
        for (const fata of [1, -1]) {
          const b = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), m);
          b.position.set(0, y, fata * 0.36);
          if (fata < 0) b.rotation.y = Math.PI;
          g.add(b);
        }
        becuri[k] = { m, cul: new THREE.Color(cul) };
      });
      // patru stâlpi, la colțurile intersecției, cu fața spre cei care vin
      const toate = [];
      for (const [dx, dz, rot] of [[1, 1, 0], [-1, -1, Math.PI], [1, -1, Math.PI / 2], [-1, 1, -Math.PI / 2]]) {
        const k = dx === 1 && dz === 1 ? g : g.clone();
        k.position.set(s.x + dx * (DRUM / 2 + 0.8), 0.3, s.z + dz * (DRUM / 2 + 0.8));
        k.rotation.y = rot;
        this.scene.add(k);
        toate.push(k);
      }
      return { becuri, stare: null };
    });
  }

  pietoni() {
    const fete = ['🚶', '🚶‍♀️', '🧑‍🦯', '🚶‍♂️', '👩‍👧', '🧓', '🐕'];
    this.oameni = [];
    for (let k = 0; k < 14; k++) {
      const c = this.cladiri[(k * 7) % this.cladiri.length];
      const { x, z } = centru(c);
      const s = textSprite(fete[k % fete.length], 1.6);
      this.scene.add(s);
      this.oameni.push({ s, x, z, u: (k * 1.7) % 4, v: 0.08 + (k % 3) * 0.03 });
    }
  }

  masina() {
    const g = (this.car = new THREE.Group());
    const corp = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 4), new THREE.MeshLambertMaterial({ color: this.o.culoare || '#ef4444' }));
    corp.position.y = 0.85;
    const bot = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.5, 0.2), new THREE.MeshLambertMaterial({ color: '#cbd5e1' }));
    bot.position.set(0, 0.7, 2.05);
    const parbriz = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 0.1), new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.6 }));
    parbriz.position.set(0, 1.55, 0.6);
    parbriz.rotation.x = -0.35;
    g.add(corp, bot, parbriz);
    const roata = new THREE.CylinderGeometry(0.45, 0.45, 0.35, 14);
    const mr = new THREE.MeshLambertMaterial({ color: '#111827' });
    for (const [x, z] of [[-1.2, 1.3], [1.2, 1.3], [-1.2, -1.3], [1.2, -1.3]]) {
      const r = new THREE.Mesh(roata, mr);
      r.rotation.z = Math.PI / 2;
      r.position.set(x, 0.45, z);
      g.add(r);
    }
    const far = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    for (const x of [-0.8, 0.8]) {
      const f = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), far);
      f.position.set(x, 0.95, 2.16);
      g.add(f);
    }
    this.scene.add(g);
    // copilul la volan (stânga, x local pozitiv: văzut din spate e în stânga) și Kooli în dreapta
    if (this.o.emoji) {
      const s = textSprite(this.o.emoji, 1.2);
      s.position.set(0.55, 1.95, -0.2);
      g.add(s);
    } else if (this.o.avatarSVG) {
      imagineSprite(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.o.avatarSVG)}`, 1.05, 1.22, (s) => {
        s.position.set(0.55, 1.95, -0.2);
        g.add(s);
      });
    }
    if (this.o.kooliSrc)
      imagineSprite(this.o.kooliSrc, 1.1, 1.1, (s) => {
        s.position.set(-0.6, 1.9, -0.2);
        g.add(s);
      });
  }

  sageata() {
    // o săgeată plată, culcată deasupra mașinii (se vede bine din spate și de sus)
    const f = new THREE.Shape();
    f.moveTo(0, 1.6);
    f.lineTo(1.1, 0.3);
    f.lineTo(0.4, 0.3);
    f.lineTo(0.4, -1.1);
    f.lineTo(-0.4, -1.1);
    f.lineTo(-0.4, 0.3);
    f.lineTo(-1.1, 0.3);
    f.closePath();
    const geo = new THREE.ExtrudeGeometry(f, { depth: 0.25, bevelEnabled: false });
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: '#f97316', emissive: '#9a3412', emissiveIntensity: 0.5 }));
    m.rotation.x = Math.PI / 2; // culcată: vârful spre +z
    const g = (this.ghid = new THREE.Group());
    g.add(m);
    g.visible = false;
    this.scene.add(g);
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
    this.tintaEl = div('oras-tinta');
    this.mesajEl = div('lume-mesaj');
    this.joyEl = div('lume-joy', '<div class="lume-joy-b"></div>');
    this.ajutor = div('lume-ajutor vizibil', matchMedia('(pointer: coarse)').matches
      ? 'Ține joystick-ul în sus ca să mergi, spre stânga sau spre dreapta ca să cotești. Oprește-te în cercul galben din fața unei clădiri!'
      : 'Mergi cu săgețile sau cu W A S D. Oprește-te în cercul galben din fața unei clădiri!');
    setTimeout(() => this.ajutor.classList.remove('vizibil'), 7000);
  }
  mesaj(t) {
    this.mesajEl.textContent = t;
    this.mesajEl.classList.add('vizibil');
    clearTimeout(this.tMesaj);
    this.tMesaj = setTimeout(() => this.mesajEl.classList.remove('vizibil'), 2200);
  }

  evenimente() {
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
      joyId = e.pointerId;
      baza.setPointerCapture(e.pointerId);
      joyMut(e);
    });
    baza.addEventListener('pointermove', (e) => e.pointerId === joyId && joyMut(e));
    const gata = () => {
      joyId = null;
      this.joy = { x: 0, y: 0 };
      buton.style.transform = '';
    };
    baza.addEventListener('pointerup', gata);
    baza.addEventListener('pointercancel', gata);
    this.tasta = (e) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k) && !this.pauza) e.preventDefault();
      this.taste[k] = e.type === 'keydown';
    };
    window.addEventListener('keydown', this.tasta);
    window.addEventListener('keyup', this.tasta);
    this.redim = () => this.marime();
    window.addEventListener('resize', this.redim);
  }

  /** Ținta: clădirea spre care arată săgeata (în tură, doar acolo se oprește copilul). */
  setTinta(id, { tura = false } = {}) {
    this.tinta = id ? this.cladiri.find((c) => c.id === id) || null : null;
    this.tura = !!(tura && this.tinta);
    if (this.tura && this.laOprire === id) this.laOprire = null; // e deja acolo: sarcina începe pe loc
    this.ghid.visible = !!this.tinta;
    this.far.visible = !!this.tinta;
    if (this.tinta) {
      const o = oprire(this.tinta);
      this.far.position.set(o.x, 20, o.z);
    }
    this.deseneazaTinta();
  }
  deseneazaTinta() {
    if (!this.tinta) {
      this.tintaEl.classList.remove('vizibil');
      return;
    }
    const o = oprire(this.tinta);
    const d = Math.round(Math.hypot(o.x - this.p.x, o.z - this.p.z));
    this.tintaEl.textContent = `📍 ${this.tinta.icon} ${this.tinta.nume} · ${d} m`;
    this.tintaEl.classList.add('vizibil');
  }
  /** Pune jocul pe pauză (cât timp e deschis un panou) sau îl pornește iar. */
  setPauza(p) {
    this.pauza = !!p;
    this.taste = {};
    this.p.v = 0;
  }

  // ---------------------------------------------------------------- mersul
  pas(dt) {
    const t = (performance.now() - this.t0) / 1000;
    // semafoarele
    this.lumini.forEach((L, i) => {
      const st = culoareSemafor(i, t);
      if (st !== L.stare) {
        L.stare = st;
        for (const [k, b] of Object.entries(L.becuri)) b.m.color.copy(k === st ? b.cul : b.cul.clone().multiplyScalar(0.18));
      }
    });
    // pietonii merg pe trotuar, în jurul cvartalului
    for (const om of this.oameni) {
      om.u = (om.u + om.v * dt) % 4;
      const k = Math.floor(om.u);
      const f = om.u - k;
      const L = LOT - 0.6;
      const pct = [[-L, -L], [L, -L], [L, L], [-L, L]];
      const [ax, az] = pct[k];
      const [bx, bz] = pct[(k + 1) % 4];
      om.s.position.set(om.x + ax + (bx - ax) * f, 1.1 + Math.abs(Math.sin(t * 6 + om.u)) * 0.12, om.z + az + (bz - az) * f);
    }
    for (const L of this.locuri) L.loc.material.opacity = this.tinta && L.c.id === this.tinta.id ? 0.6 + Math.sin(t * 5) * 0.35 : this.tura ? 0.15 : 0.5;
    if (this.far.visible) this.far.material.opacity = 0.22 + Math.sin(t * 3) * 0.08;

    if (!this.pauza) this.conduce(dt, t);

    // camera din spate, puțin de sus
    const p = this.p;
    const fx = Math.sin(p.h);
    const fz = Math.cos(p.h);
    this.car.position.set(p.x, 0, p.z);
    this.car.rotation.y = p.h;
    const dorit = new THREE.Vector3(p.x - fx * 10, 6.5, p.z - fz * 10);
    this.camera.position.lerp(dorit, Math.min(1, dt * 4));
    this.camera.lookAt(p.x + fx * 4, 1.2, p.z + fz * 4);
    // săgeata deasupra mașinii, spre țintă
    if (this.tinta) {
      const o = oprire(this.tinta);
      this.ghid.position.set(p.x, 3.3 + Math.sin(t * 4) * 0.12, p.z);
      this.ghid.rotation.y = Math.atan2(o.x - p.x, o.z - p.z);
      this.tTinta = (this.tTinta || 0) + dt;
      if (this.tTinta > 0.3) {
        this.tTinta = 0;
        this.deseneazaTinta();
      }
    }
  }

  conduce(dt, t) {
    const p = this.p;
    const k = this.taste;
    let fw = -this.joy.y;
    let st = this.joy.x;
    if (k.w || k.arrowup) fw += 1;
    if (k.s || k.arrowdown) fw -= 1;
    if (k.a || k.arrowleft) st -= 1;
    if (k.d || k.arrowright) st += 1;
    fw = Math.max(-1, Math.min(1, fw));
    st = Math.max(-1, Math.min(1, st));
    // doar stânga/dreapta: mașina merge încet înainte și cotește (mai ușor pentru cei mici)
    if (Math.abs(fw) < 0.25 && Math.abs(st) > 0.3) fw = 0.45;
    const tintaV = fw >= 0 ? fw * VMAX : fw * VMAX * 0.5;
    p.v += (tintaV - p.v) * Math.min(1, dt * (Math.abs(tintaV) > Math.abs(p.v) ? 2.2 : 4));
    if (Math.abs(p.v) < 0.02 && !fw) p.v = 0;
    if (Math.abs(p.v) > 0.3) p.h -= st * 1.9 * dt * Math.sign(p.v) * Math.min(1, Math.abs(p.v) / 3);

    const nx = p.x + Math.sin(p.h) * p.v * dt;
    const nz = p.z + Math.cos(p.h) * p.v * dt;
    // semaforul roșu: nu intrăm în intersecție
    for (let i = 0; i < SEMAFOARE.length; i++) {
      const s = SEMAFOARE[i];
      const acum = inIntersectie(p.x, p.z, s);
      const dupa = inIntersectie(nx, nz, s);
      const culoare = culoareSemafor(i, t);
      const d = Math.hypot(p.x - s.x, p.z - s.z);
      if (!acum && d < 11 && culoare === 'rosu' && Math.abs(p.v) < 0.6) this.asteapta[i] = true;
      if (d > 16) this.asteapta[i] = false;
      if (!acum && dupa) {
        if (culoare === 'rosu') {
          p.v = 0;
          if (t - (this.tRosu || -9) > 3) {
            this.tRosu = t;
            this.mesaj('🔴 Stop! La roșu așteptăm.');
            this.o.laMesaj?.('Semaforul e roșu. Așteptăm verdele! 🚦', 'ganditor');
          }
          return;
        }
        if (this.asteapta[i]) {
          this.asteapta[i] = false;
          this.mesaj('🟢 Bravo! Ai așteptat verdele.');
          this.o.laSemafor?.();
        }
      }
    }
    // marginea străzii: oprire moale, alunecă de-a lungul ei
    if (peStrada(nx, nz)) {
      p.x = nx;
      p.z = nz;
    } else if (peStrada(nx, p.z)) {
      p.x = nx;
      p.v *= 0.9;
    } else if (peStrada(p.x, nz)) {
      p.z = nz;
      p.v *= 0.9;
    } else {
      p.v = 0;
    }
    // locurile de oprire
    let aici = null;
    for (const L of this.locuri) if (Math.hypot(p.x - L.o.x, p.z - L.o.z) < 2.6) aici = L.c;
    if (!aici) {
      if (this.laOprire && !this.locuri.some((L) => L.c.id === this.laOprire && Math.hypot(p.x - L.o.x, p.z - L.o.z) < 5)) this.laOprire = null;
      return;
    }
    if (this.laOprire === aici.id) return;
    if (this.tura) {
      if (aici.id !== this.tinta?.id) return;
      this.laOprire = aici.id;
      p.v = 0;
      this.o.laTinta?.(aici);
    } else {
      this.laOprire = aici.id;
      p.v = 0;
      this.o.laCladire?.(aici);
    }
  }

  marime() {
    const w = this.el.clientWidth || 300;
    const h = this.el.clientHeight || 300;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  distruge() {
    this.oprit = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.tMesaj);
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
    window.removeEventListener('resize', this.redim);
    this.renderer.dispose();
    this.el.replaceChildren();
  }
}

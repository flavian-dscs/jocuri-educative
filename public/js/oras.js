// 🏙️ Orașul sKOOLplay (3D): copilul conduce o mașinuță (sau bicicleta, autobuzul, mașina de pompieri din garaj)
// prin oraș, cu Kooli pe scaunul din dreapta. Străzile fac un caroiaj: centrul are 4 coloane × 5 rânduri de clădiri,
// iar Bulevardul Meseriilor (între rândurile 1 și 2) are trei semafoare cu treceri de pietoni. Cartierele (Parcul și
// Lacul, Portul și Aeroportul, Satul) au 4 × 2 locuri, fiecare cu peisajul lui: lacul cu rațe, marea cu vapoare și
// avioane, câmpurile cu animale. 🏡 Strada personajelor (4 × 6) are casele lui Kooli și ale mascotelor materiilor:
// fiecare casă în culorile personajului, cu firma lui și cu personajul la ușă (țopăie când te apropii). Mașina merge doar pe stradă și se oprește moale la margine; la semaforul roșu nu
// intră în intersecție. Fiecare clădire are în față un loc de oprire: acolo copilul intră.
// 🛣️ Drumul mare (oras-lume.js): în jurul fiecărui cartier trece un inel de drum cu tunel, rampe, plăci turbo, poduri,
// calea ferată cu trenul și barierele, mașinile orașului și 4 destinații (Târgul, Cariera, Cabana, la nord livada).
// 📋 Misiunile, 🧩 piesele de puzzle, harta mică, claxonul și noaptea sunt în oras-misiuni.js.
// Grafica e făcută din cod (fără desene noi), ca să meargă și pe telefoane mai vechi: copacii, liniile, mașinile
// orașului și piesele se desenează „instanțiat” (un singur desen pentru toate).
import * as THREE from '/vendor/three/three.module.min.js';
import { lumeMare, Lume } from './oras-lume.js';
import { Misiuni } from './oras-misiuni.js';

export const PAS = 24; // distanța dintre două străzi
const DRUM = 9; // lățimea străzii
const LOT = (PAS - DRUM) / 2; // jumătate din latura unui cvartal
const CICLU = 14; // verde 0–7, galben 7–9, roșu 9–14
const R_MASINA = 1.3;
const VMAX = { masina: 9, bicicleta: 7.5, autobuz: 8, pompieri: 10, curse: 11, tractor: 6.5 };
const GRAVITATIE = 16;

/** Planul unui cartier: străzile nord–sud (XS) și est–vest (ZS), marginile, bulevardul și semafoarele (doar în centru). */
export function plan(cols = 4, rows = 5, cartier = 'centru') {
  const XS = Array.from({ length: cols + 1 }, (_, k) => (k - cols / 2) * PAS);
  const ZS = Array.from({ length: rows + 1 }, (_, k) => (k - rows / 2) * PAS);
  const bulevard = cartier === 'centru' ? ZS[2] : null; // între rândurile 1 și 2
  return {
    cols, rows, cartier, XS, ZS, bulevard,
    MX: XS[cols] + DRUM / 2,
    MZ: ZS[rows] + DRUM / 2,
    ox: (cols % 2) * (PAS / 2),
    oz: (rows % 2) * (PAS / 2),
    semafoare: bulevard === null ? [] : [-PAS, 0, PAS].map((x, i) => ({ x, z: bulevard, faza: i * 4.5 })),
  };
}
const CENTRU = plan();
const SEMAFOARE = CENTRU.semafoare;

/** Centrul cvartalului unei clădiri și locul de oprire din fața ei (pe strada de la sud). */
export const centru = (c, g = CENTRU) => ({ x: (c.col - (g.cols - 1) / 2) * PAS, z: (c.rand - (g.rows - 1) / 2) * PAS });
export const oprire = (c, g = CENTRU) => {
  const p = centru(c, g);
  return { x: p.x, z: p.z + PAS / 2 };
};

// peisajul fiecărui cartier
const TEME = {
  centru: { cer: '#9fd8ff', iarba: '#7cc36a', asfalt: '#4b5563', gazon: '#86cf6f', trotuar: '#d6d3d1', marcaj: true,
    oameni: ['🚶', '🚶‍♀️', '🧑‍🦯', '🚶‍♂️', '👩‍👧', '🧓', '🐕'] },
  parc: { cer: '#a7e3ff', iarba: '#6dbf5b', asfalt: '#6b7280', gazon: '#7ed36a', trotuar: '#e7d8b5', marcaj: true,
    oameni: ['🏃', '🚴', '🧒', '🐕', '👨‍👩‍👧', '🛹', '🏃‍♀️'] },
  port: { cer: '#bde7ff', iarba: '#9ccc65', asfalt: '#475569', gazon: '#a3d977', trotuar: '#cbd5e1', marcaj: true,
    oameni: ['🧑‍✈️', '👷', '🚶', '🧳', '🚶‍♀️', '🧑‍🚀', '🧑‍🔧'] },
  personaje: { cer: '#a5dcff', iarba: '#86d46f', asfalt: '#57534e', gazon: '#9ee07f', trotuar: '#fde68a', marcaj: true,
    oameni: ['🧒', '👧', '👦', '🎈', '🐕', '👨‍👩‍👧', '🧑‍🦽'] },
  sat: { cer: '#b9e6ff', iarba: '#8fc95a', asfalt: '#b08954', gazon: '#9bd46a', trotuar: '#c9a26b', marcaj: false,
    oameni: ['🧑‍🌾', '🐓', '🐕', '👵', '🐈', '🧓', '🐖'] },
};

export function textSprite(text, marime = 1.4) {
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
export function firma(icon, nume) {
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
export function peStrada(x, z, r = R_MASINA, g = CENTRU) {
  if (Math.abs(x) > g.MX - r || Math.abs(z) > g.MZ - r) return false;
  const lx = Math.max(g.XS[0], Math.min(g.XS[g.cols], Math.round((x - g.ox) / PAS) * PAS + g.ox));
  const lz = Math.max(g.ZS[0], Math.min(g.ZS[g.rows], Math.round((z - g.oz) / PAS) * PAS + g.oz));
  return Math.abs(x - lx) <= DRUM / 2 - r || Math.abs(z - lz) <= DRUM / 2 - r;
}
export const inIntersectie = (x, z, s) => Math.abs(x - s.x) < DRUM / 2 + 0.2 && Math.abs(z - s.z) < DRUM / 2 + 0.2;

export class Oras {
  /**
   * o: { cladiri, cartier: { id, cols, rows }, start, vehicul, culoare, avatarSVG, emoji, kooliSrc,
   *      laCladire(c), laTinta(c), laSemafor(), laMesaj(text, stare) }
   */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    this.cladiri = o.cladiri;
    const k = o.cartier || { id: 'centru', cols: 4, rows: 5 };
    this.g = plan(k.cols, k.rows, k.id);
    this.tema = TEME[k.id] || TEME.centru;
    this.renderer = new THREE.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2 });
    this.pr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(this.pr);
    this.renderer.domElement.className = 'lume-canvas';
    el.append(this.renderer.domElement);
    const sc = (this.scene = new THREE.Scene());
    sc.background = new THREE.Color(this.tema.cer);
    sc.fog = new THREE.Fog(this.tema.cer, 70, 190);
    this.hemi = new THREE.HemisphereLight('#ffffff', '#6b8f4e', 1.8);
    sc.add(this.hemi);
    const soare = (this.soare = new THREE.DirectionalLight('#ffffff', 1.2));
    soare.position.set(-30, 60, 20);
    sc.add(soare);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 420);

    this.L = lumeMare(this.g); // 🛣️ Drumul mare din jurul cartierului
    this.copaciOras = [];
    this.oras();
    this.u = { firma, textSprite, culoareSemafor, inIntersectie };
    this.lume = new Lume(this, this.u);
    this.peisaj();
    this.lume.finalizeaza(this.copaciOras);
    this.semafoare();
    this.pietoni();
    this.vehicul(o.vehicul, o.culoare);
    this.sageata();

    const deLa = this.cladiri.find((c) => c.id === o.start) || this.cladiri.find((c) => c.id === 'casa') || this.cladiri[0];
    const start = oprire(deLa, this.g);
    this.p = { x: start.x + (o.dx || 0), z: start.z + 1.5, h: Math.PI / 2, v: 0, y: 0, vy: 0, zbor: false }; // h: direcția (0 = spre +z); pornește spre est, de-a lungul străzii
    this.tinta = null;
    this.tura = false;
    this.pauza = false;
    this.laOprire = deLa.id; // clădirea la care stă acum (nu o anunțăm din nou până nu pleacă)
    this.asteapta = this.g.semafoare.map(() => false);
    this.joy = { x: 0, y: 0 };
    this.taste = {};
    this.hud();
    this.misiuni = new Misiuni(this, o.misiuni || {});
    this.evenimente();
    this.marime();
    this.ultim = performance.now();
    this.t0 = performance.now();
    const bucla = (t) => {
      if (this.oprit) return;
      this.raf = requestAnimationFrame(bucla);
      const dt = Math.max(0, Math.min(0.05, (t - this.ultim) / 1000)); // timpul cadrului poate fi puțin înaintea lui performance.now()
      this.ultim = t;
      this.pas(dt);
      // telefon mai slab: dacă imaginea merge sacadat, desenăm cu mai puțini pixeli (rezoluția scade treptat până la 1)
      this.cadre = (this.cadre || 0) + 1;
      if (t - (this.tCadre ??= t) > 2500) {
        const fps = (this.cadre * 1000) / (t - this.tCadre);
        if (fps < 28 && this.pr > 1) {
          this.pr = Math.max(1, this.pr - 0.25);
          this.renderer.setPixelRatio(this.pr);
          this.marime();
        }
        this.cadre = 0;
        this.tCadre = t;
      }
      // la rotirea telefonului „resize” poate veni înainte de noua așezare: verificăm la fiecare cadru
      if (this.el.clientWidth !== this.lw || this.el.clientHeight !== this.lh) this.marime();
      this.renderer.render(this.scene, this.camera);
    };
    this.raf = requestAnimationFrame(bucla);
  }

  // ---------------------------------------------------------------- orașul
  oras() {
    const sc = this.scene;
    const g = this.g;
    const T = this.tema;
    const { XS, ZS } = g;
    const XN = XS[g.cols];
    const ZN = ZS[g.rows];
    const iarba = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshLambertMaterial({ color: T.iarba }));
    iarba.rotation.x = -Math.PI / 2;
    iarba.position.y = -0.02;
    sc.add(iarba);
    // asfaltul: un dreptunghi mare sub tot cartierul; cvartalele stau deasupra lui
    const asfalt = new THREE.Mesh(new THREE.PlaneGeometry(g.MX * 2, g.MZ * 2), new THREE.MeshLambertMaterial({ color: T.asfalt }));
    asfalt.rotation.x = -Math.PI / 2;
    sc.add(asfalt);
    // liniile și trecerile de pietoni: toate într-un singur desen pe culoare (instanțe), nu sute de bucăți
    const alb = [];
    const galben = [];
    const linie = (x, z, w, d, m = alb) => m.push({ x, z, w, d });
    // marcajul din mijlocul străzilor (întrerupt); pe bulevard, galben; la sat, drum de pământ, fără marcaj
    if (T.marcaj) {
      for (const x of XS) for (let z = ZS[0] + DRUM / 2 + 1; z < ZN - DRUM / 2; z += 4) if (!ZS.some((q) => Math.abs(z + 1 - q) < DRUM / 2 + 0.5)) linie(x, z + 1, 0.25, 2);
      for (const z of ZS) for (let x = XS[0] + DRUM / 2 + 1; x < XN - DRUM / 2; x += 4) if (!XS.some((q) => Math.abs(x + 1 - q) < DRUM / 2 + 0.5)) linie(x + 1, z, 2, z === g.bulevard ? 0.4 : 0.25, z === g.bulevard ? galben : alb);
    }
    // trecerile de pietoni, pe toate cele patru laturi ale intersecțiilor cu semafor
    for (const s of g.semafoare)
      for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]])
        for (let k = -3; k <= 3; k++) {
          const off = DRUM / 2 + 1.2;
          if (dz) linie(s.x + k * 1.2, s.z + dz * off, 0.6, 1.8);
          else linie(s.x + dx * off, s.z + k * 1.2, 1.8, 0.6);
        }
    const plan = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    for (const [lista, cul] of [[alb, '#f8fafc'], [galben, '#facc15']]) {
      if (!lista.length) continue;
      const m = new THREE.InstancedMesh(plan, new THREE.MeshBasicMaterial({ color: cul }), lista.length);
      const mx = new THREE.Matrix4();
      lista.forEach((l, i) => m.setMatrixAt(i, mx.makeScale(l.w, 1, l.d).setPosition(l.x, 0.02, l.z)));
      sc.add(m);
    }
    // cvartalele: trotuar, iarbă, clădire, copaci
    const trotuar = new THREE.MeshLambertMaterial({ color: T.trotuar });
    const gazon = new THREE.MeshLambertMaterial({ color: T.gazon });
    this.mApa = new THREE.MeshLambertMaterial({ color: '#38bdf8', emissive: '#0c4a6e', emissiveIntensity: 0.15 });
    this.locuri = [];
    for (const c of this.cladiri) {
      const { x, z } = centru(c, g);
      const t = new THREE.Mesh(new THREE.BoxGeometry(LOT * 2, 0.3, LOT * 2), trotuar);
      t.position.set(x, 0.15, z);
      const gz = new THREE.Mesh(new THREE.BoxGeometry(LOT * 2 - 1.6, 0.32, LOT * 2 - 1.6), c.fel === 'apa' ? this.mApa : gazon);
      gz.position.set(x, 0.16, z);
      sc.add(t, gz);
      if (c.fel === 'apa') this.laApa(c, x, z);
      else if (c.fel === 'casa') this.casaPersonaj(c, x, z);
      else if (c.fel === 'loc') this.deVizitat(c, x, z);
      else this.cladire(c, x, z);
      if (c.fel !== 'apa') for (const [a, b] of [[-1, -1], [1, -1]]) this.copac(x + a * (LOT - 1.1), z + b * (LOT - 1.1), 0.75);
      // locul de oprire: un dreptunghi pe stradă, în fața ușii
      const o = oprire(c, g);
      const loc = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 32), new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.55, depthWrite: false }));
      loc.rotation.x = -Math.PI / 2;
      loc.position.set(o.x, 0.04, o.z);
      sc.add(loc);
      this.locuri.push({ c, o, loc });
    }
    // copacii din jurul cartierului îi pune Drumul mare (oras-lume.js), pe locurile libere
    // stâlpul ghid de la țintă (se vede de departe)
    this.far = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
    this.far.visible = false;
    sc.add(this.far);
  }

  cladire(c, x, z) {
    const sc = this.scene;
    const H = 3.4 * (c.etaje || 1) + 1;
    const W = c.id.startsWith('gara') ? 12 : 10;
    const D = 9;
    const tex = ferestre(c.culoare || '#e2e8f0');
    tex.repeat.set(W / 4, (H - 1) / 3.4);
    const mat = new THREE.MeshLambertMaterial({ map: tex });
    const corp = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [mat, mat, new THREE.MeshLambertMaterial({ color: '#64748b' }), mat, mat, mat]);
    corp.position.set(x, H / 2 + 0.3, z - 0.6);
    sc.add(corp);
    const tuguiat = c.id === 'casa' || this.g.cartier === 'sat';
    if (tuguiat) {
      const acoperis = new THREE.Mesh(new THREE.ConeGeometry(W * 0.76, 3.6, 4), new THREE.MeshLambertMaterial({ color: c.id === 'casa' ? '#dc2626' : '#b45309' }));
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
    f.position.set(x, H + (tuguiat ? 5.4 : 2.4), z + 1);
    sc.add(f);
    const ic = textSprite(c.icon, 2.4);
    ic.position.set(x, 4.6, z - 0.6 + D / 2 + 0.3);
    sc.add(ic);
  }

  /**
   * 🏡 Casa unui personaj: o căsuță în culorile lui (pereții și acoperișul), cu ferestre, ușă, coș, gard, firma
   * „Casa lui …” și personajul (poza lui) în fața ușii. La Kooli stau amândoi: Kooli băiat și Kooli fată.
   */
  casaPersonaj(c, x, z) {
    const sc = this.scene;
    const L = (cul) => new THREE.MeshLambertMaterial({ color: cul });
    const W = 8.4;
    const H = 4.6;
    const D = 7;
    const zc = z - 1.4;
    const tex = ferestre(c.culoare || '#fef3c7');
    tex.repeat.set(W / 4, 1.3);
    const mat = new THREE.MeshLambertMaterial({ map: tex });
    const corp = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [mat, mat, L('#64748b'), mat, mat, mat]);
    corp.position.set(x, H / 2 + 0.3, zc);
    const acoperis = new THREE.Mesh(new THREE.ConeGeometry(W * 0.78, 3.4, 4), L(c.acoperis || '#dc2626'));
    acoperis.rotation.y = Math.PI / 4;
    acoperis.position.set(x, H + 0.3 + 1.7, zc);
    const cos = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.2, 0.9), L('#9a3412'));
    cos.position.set(x + 2.2, H + 2.2, zc - 1.2);
    // ușa în culoarea acoperișului, cu clanță aurie
    const usa = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.7, 0.2), L(c.acoperis || '#7c4a1e'));
    usa.position.set(x, 1.65, zc + D / 2 + 0.05);
    const clanta = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), L('#facc15'));
    clanta.position.set(x + 0.6, 1.6, zc + D / 2 + 0.2);
    // aleea până la stradă
    const alee = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, LOT - D / 2 + 0.6), L('#e7e5e4'));
    alee.position.set(x, 0.34, zc + D / 2 + (LOT - D / 2 + 0.6) / 2);
    sc.add(corp, acoperis, cos, usa, clanta, alee);
    // gardul din față, cu o poartă deschisă
    const gard = L('#fafaf9');
    for (let k = -6; k <= 6; k++) {
      if (Math.abs(k) <= 1) continue;
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.18), gard);
      st.position.set(x + k * 0.55, 0.75, z + LOT - 1.1);
      sc.add(st);
    }
    for (const sx of [-1, 1]) {
      const bara = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.12, 0.12), gard);
      bara.position.set(x + sx * 2.3, 0.95, z + LOT - 1.1);
      sc.add(bara);
    }
    // firma și semnul personajului pe acoperiș
    const f = firma(c.icon, c.nume);
    f.position.set(x, H + 5, z + 1);
    sc.add(f);
    const semn = textSprite(c.icon, 2);
    semn.position.set(x, 3.6, zc + D / 2 + 0.4);
    sc.add(semn);
    // personajul la ușă (la Kooli: Kooli-ul ales de copil, băiat sau fată)
    const cine = [[c.personaj === 'kooli' ? this.o.kooli || 'kooli' : c.personaj, 0]];
    for (const [p, dx] of cine) {
      if (!p) continue;
      imagineSprite(`/img/mascote/${p}-192.webp`, 2.8, 2.8, (s) => {
        if (this.oprit) return;
        const y = 1.75;
        s.position.set(x + dx + (dx ? 0 : 2.4), y, zc + D / 2 + 1.6);
        sc.add(s);
        (this.personaje ||= []).push({ s, y, x: s.position.x, z: s.position.z, u: x + z + dx });
      });
    }
  }

  /** Un loc pe apă (Plaja lacului, Portul): apa umple lotul; în față, o căsuță cu firma; pe apă, o barcă. */
  laApa(c, x, z) {
    const sc = this.scene;
    const zc = z + LOT - 3;
    const corp = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 3.2), new THREE.MeshLambertMaterial({ map: ferestre(c.culoare || '#fef3c7') }));
    corp.position.set(x, 1.9, zc);
    const acoperis = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2, 4), new THREE.MeshLambertMaterial({ color: '#0ea5e9' }));
    acoperis.rotation.y = Math.PI / 4;
    acoperis.position.set(x, 4.5, zc);
    const ponton = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 6), new THREE.MeshLambertMaterial({ color: '#a16207' }));
    ponton.position.set(x + 3.6, 0.45, z - 0.5);
    sc.add(corp, acoperis, ponton);
    const barca = textSprite(c.id === 'portul' ? '🚤' : '🛶', 2.6);
    barca.position.set(x - 2.5, 1.2, z - 3.5);
    sc.add(barca);
    (this.plutesc ||= []).push({ s: barca, y: 1.2, u: x });
    const f = firma(c.icon, c.nume);
    f.position.set(x, 7.2, z + 1);
    sc.add(f);
    const ic = textSprite(c.icon, 2);
    ic.position.set(x, 2.4, zc + 1.8);
    sc.add(ic);
  }

  /** Un loc de vizitat (Locul de joacă, Farul, Fântâna satului): fără meserie, doar de văzut. */
  deVizitat(c, x, z) {
    const sc = this.scene;
    const L = (cul) => new THREE.MeshLambertMaterial({ color: cul });
    let H = 4;
    if (c.id === 'farul') {
      H = 14;
      for (let k = 0; k < 5; k++) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(1.5 - k * 0.12, 1.6 - k * 0.12, 2.4, 16), L(k % 2 ? '#f8fafc' : '#dc2626'));
        b.position.set(x, 0.3 + 1.2 + k * 2.4, z - 1);
        sc.add(b);
      }
      const lumina = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: '#fde047' }));
      lumina.position.set(x, 13.2, z - 1);
      sc.add(lumina);
      this.lumFar = lumina;
    } else if (c.id === 'loc-joaca') {
      const tobogan = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 6), L('#f97316'));
      tobogan.rotation.x = 0.5;
      tobogan.position.set(x - 2, 1.8, z);
      const turn = new THREE.Mesh(new THREE.BoxGeometry(2, 3.4, 2), L('#3b82f6'));
      turn.position.set(x - 2, 2, z - 3.2);
      const cadru = new THREE.Mesh(new THREE.BoxGeometry(4, 0.2, 0.2), L('#facc15'));
      cadru.position.set(x + 2.5, 3.2, z - 1);
      sc.add(tobogan, turn, cadru);
      for (const dx of [0.5, 4.5]) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3, 6), L('#facc15'));
        st.position.set(x + dx, 1.8, z - 1);
        sc.add(st);
      }
    } else if (c.id === 'piata-personaje') {
      // fântâna arteziană din piață, cu o stea deasupra
      const bazin = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.8, 24), L('#e7e5e4'));
      bazin.position.set(x, 0.7, z - 1);
      const apa = new THREE.Mesh(new THREE.CircleGeometry(2.9, 24), this.mApa);
      apa.rotation.x = -Math.PI / 2;
      apa.position.set(x, 1.12, z - 1);
      const stalp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 2.6, 12), L('#d6d3d1'));
      stalp.position.set(x, 2.2, z - 1);
      sc.add(bazin, apa, stalp);
      const stea = textSprite('⭐', 2.2);
      stea.position.set(x, 4.4, z - 1);
      sc.add(stea);
      (this.plutesc ||= []).push({ s: stea, y: 4.4, u: x });
      H = 3;
    } else if (c.id === 'carusel') {
      const baza = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.5, 24), L('#fde68a'));
      baza.position.set(x, 0.55, z - 1);
      const ax = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.2, 10), L('#facc15'));
      ax.position.set(x, 2.6, z - 1);
      const cort = new THREE.Mesh(new THREE.ConeGeometry(3.8, 2, 16), L('#ec4899'));
      cort.position.set(x, 5.4, z - 1);
      sc.add(baza, ax, cort);
      const roata = new THREE.Group();
      roata.position.set(x, 0, z - 1);
      ['🐴', '🦄', '🐴', '🦄'].forEach((e, k) => {
        const u = (k / 4) * Math.PI * 2;
        const s = textSprite(e, 1.8);
        s.position.set(Math.cos(u) * 2.4, 2, Math.sin(u) * 2.4);
        roata.add(s);
      });
      sc.add(roata);
      this.carusel = roata;
      H = 5;
    } else {
      const ghizd = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 1.4, 16), L('#9ca3af'));
      ghizd.position.set(x, 1, z - 1);
      const apa = new THREE.Mesh(new THREE.CircleGeometry(1.2, 16), this.mApa);
      apa.rotation.x = -Math.PI / 2;
      apa.position.set(x, 1.65, z - 1);
      const acoperis = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.6, 4), L('#92400e'));
      acoperis.rotation.y = Math.PI / 4;
      acoperis.position.set(x, 4.4, z - 1);
      sc.add(ghizd, apa, acoperis);
      for (const dx of [-1.3, 1.3]) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.6, 0.2), L('#78350f'));
        st.position.set(x + dx, 2.6, z - 1);
        sc.add(st);
      }
    }
    const f = firma(c.icon, c.nume);
    f.position.set(x, H + 2.4, z + 1);
    sc.add(f);
  }

  /** Peisajul din jur: lacul cu rațe, marea cu vapoare și avionul, câmpurile cu animale. */
  peisaj() {
    const sc = this.scene;
    const g = this.g;
    const suprafata = (w, d, mat, x, z, y = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, y, z);
      sc.add(m);
      return m;
    };
    this.misca = [];
    const L = this.L;
    const sprite = (t, k, x, y, z, fel, extra = {}) => {
      // florile și animalele nu stau pe Drumul mare
      if ((fel === 'fix' || fel === 'pasc') && y < 5 && !L.liber(x, z, fel === 'pasc' ? 5 : 0.6)) return;
      const sp = textSprite(t, k);
      sp.position.set(x, y, z);
      sc.add(sp);
      this.misca.push({ s: sp, fel, x, y, z, ...extra });
    };
    if (g.cartier === 'parc') {
      const lac = new THREE.Mesh(new THREE.CircleGeometry(1, 40), this.mApa);
      lac.rotation.x = -Math.PI / 2;
      lac.scale.set(36, 14, 1);
      lac.position.set(0, 0.01, -g.MZ - 20);
      sc.add(lac);
      for (let k = 0; k < 5; k++) sprite('🦆', 1.5, 0, 0.8, -g.MZ - 20, 'cerc', { rx: 8 + k * 5, rz: 3 + k * 1.8, u: k * 1.3, v: 0.25 - k * 0.03 });
      sprite('🦢', 2, 0, 1, -g.MZ - 20, 'cerc', { rx: 22, rz: 8, u: 2, v: -0.1 });
      for (let k = 0; k < 40; k++) {
        const u = k * 2.4;
        const r = 0.55 + ((k * 7) % 10) / 22;
        sprite(['🌷', '🌼', '🌻', '🌸'][k % 4], 1.2, Math.cos(u) * (g.MX + 16) * r * 1.4, 0.6, g.MZ + 6 + ((k * 13) % 20), 'fix');
      }
    } else if (g.cartier === 'port') {
      suprafata(900, 10, new THREE.MeshLambertMaterial({ color: '#fde68a' }), 0, -g.MZ - 5, 0.005);
      suprafata(1200, 600, this.mApa, 0, -g.MZ - 310, 0.006);
      sprite('🚢', 7, -60, 3.2, -g.MZ - 100, 'dus', { v: 3, de: 220 });
      sprite('⛵', 4, 30, 2, -g.MZ - 22, 'dus', { v: -4, de: 160 });
      sprite('⛴️', 5, 0, 2.6, -g.MZ - 130, 'dus', { v: 2, de: 240 });
      sprite('✈️', 5, -80, 28, 0, 'dus', { v: 14, de: 260 });
      // pista aeroportului, la sud, dincolo de Drumul mare
      const zp = L.RZ + 58;
      const xp = 80;
      suprafata(110, 12, new THREE.MeshLambertMaterial({ color: '#374151' }), xp, zp, 0.01);
      for (let x = -50; x <= 50; x += 8) suprafata(4, 0.6, new THREE.MeshBasicMaterial({ color: '#f8fafc' }), xp + x, zp, 0.02);
      for (let x = -55; x <= 55; x += 10) L.ocupat.push({ x: xp + x, z: zp, r: 7 });
      sprite('🛫', 4, xp, 2, zp, 'dus', { v: 9, de: 110, axa: 'x', cx: xp });
    } else if (g.cartier === 'personaje') {
      // baloane colorate deasupra străzii și flori de jur împrejur
      for (let k = 0; k < 8; k++) sprite('🎈', 2.2, -g.MX + 6 + k * ((g.MX * 2 - 12) / 7), 16 + (k % 3) * 2, (k % 2 ? -1 : 1) * (g.MZ + 6), 'pasc', { u: k });
      for (let k = 0; k < 36; k++) {
        const u = (k / 36) * Math.PI * 2;
        sprite(['🌷', '🌼', '🌻', '🌸'][k % 4], 1.2, Math.cos(u) * (g.MX + 8), 0.6, Math.sin(u) * (g.MZ + 8), 'fix');
      }
    } else if (g.cartier === 'sat') {
      const culori = ['#facc15', '#a16207', '#65a30d', '#fde047', '#84cc16'];
      const campuri = []; // pe câmpuri nu cresc copaci
      for (let k = 0; k < 10; k++) {
        const x = -60 + (k % 5) * 30;
        const z = k < 5 ? -g.MZ - 16 : g.MZ + 16;
        suprafata(26, 20, new THREE.MeshLambertMaterial({ color: culori[k % 5] }), x, z, 0.008);
        campuri.push({ x: x - 6, z, r: 8 }, { x: x + 6, z, r: 8 });
      }
      const fan = new THREE.MeshLambertMaterial({ color: '#eab308' });
      for (const [x, z] of [[-50, -g.MZ - 10], [40, g.MZ + 12], [-20, g.MZ + 22], [56, -g.MZ - 20]]) {
        if (!L.liber(x, z, 2.5)) continue;
        const cl = new THREE.Mesh(new THREE.ConeGeometry(2.2, 3.4, 12), fan);
        cl.position.set(x, 1.7, z);
        sc.add(cl);
      }
      const animale = ['🐄', '🐑', '🐓', '🐖', '🐐', '🐑', '🐄', '🦆'];
      animale.forEach((a, k) => sprite(a, 2, -55 + k * 15, 1.1, (k % 2 ? -1 : 1) * (g.MZ + 14 + (k % 3) * 3), 'pasc', { u: k }));
      L.ocupat.push(...campuri);
    }
  }

  /** Un copac: se strâng toți și se desenează odată (Lume.finalizeaza). */
  copac(x, z, k = 1) {
    this.copaciOras.push({ x, z, k });
  }

  semafoare() {
    this.lumini = this.g.semafoare.map((s) => {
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
    const fete = this.tema.oameni;
    this.oameni = [];
    const n = Math.min(14, this.cladiri.length + 4);
    for (let k = 0; k < n; k++) {
      const c = this.cladiri[(k * 7) % this.cladiri.length];
      const { x, z } = centru(c, this.g);
      const s = textSprite(fete[k % fete.length], 1.6);
      this.scene.add(s);
      this.oameni.push({ s, x, z, u: (k * 1.7) % 4, v: 0.08 + (k % 3) * 0.03 });
    }
  }

  /** Vehiculul ales în garaj (al copilului), fără să pornească alt joc. */
  vehicul(tip = 'masina', culoare = '#ef4444') {
    if (this.car) this.scene.remove(this.car);
    const m = this.model(tip, culoare, this.o);
    this.car = m.g;
    this.car.rotation.order = 'YXZ'; // întâi direcția, apoi înclinarea pe rampă
    this.tip = m.tip;
    this.girofar = m.girofar;
    // farurile, noaptea: o pată de lumină pe drum, în fața mașinii (fără lumini adevărate, ca să meargă repede)
    const fasc = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fef08a', transparent: true, opacity: 0.32, depthWrite: false }));
    fasc.scale.set(3.2, 1, 6);
    fasc.position.set(0, 0.06, 7);
    fasc.visible = !!this.eNoapte;
    this.fascicul = fasc;
    this.car.add(fasc);
    if (this.p) {
      this.car.position.set(this.p.x, 0, this.p.z);
      this.car.rotation.y = this.p.h;
    }
  }
  /** Modelul unui vehicul: mașina, bicicleta, autobuzul turistic sau mașina de pompieri, cu copilul și Kooli. */
  model(tipCerut = 'masina', culoare = '#ef4444', cine = {}) {
    const tip = VMAX[tipCerut] ? tipCerut : 'masina';
    const g = new THREE.Group();
    const L = (cul) => new THREE.MeshLambertMaterial({ color: cul });
    const mCorp = L(tip === 'pompieri' ? '#dc2626' : culoare || '#ef4444');
    const box = (w, h, d, m, x, y, z) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.position.set(x, y, z);
      g.add(b);
      return b;
    };
    const roti = (poz, r = 0.45, lat = 0.35) => {
      const geo = new THREE.CylinderGeometry(r, r, lat, 14);
      const mr = L('#111827');
      for (const [x, z] of poz) {
        const ro = new THREE.Mesh(geo, mr);
        ro.rotation.z = Math.PI / 2;
        ro.position.set(x, r, z);
        g.add(ro);
      }
    };
    const faruri = (y, z, dx = 0.8) => {
      const far = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
      for (const x of [-dx, dx]) {
        const f = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), far);
        f.position.set(x, y, z);
        g.add(f);
      }
    };
    // unde stau copilul (stânga, x local pozitiv: văzut din spate e în stânga) și Kooli (dreapta)
    let loc = { copil: [0.55, 1.95, -0.2], kooli: [-0.6, 1.9, -0.2] };
    let girofar = null;
    if (tip === 'bicicleta') {
      const roata = new THREE.TorusGeometry(0.6, 0.09, 8, 20);
      const mr = L('#111827');
      for (const z of [0.95, -0.95]) {
        const ro = new THREE.Mesh(roata, mr);
        ro.rotation.y = Math.PI / 2;
        ro.position.set(0, 0.62, z);
        g.add(ro);
      }
      box(0.12, 0.12, 1.9, mCorp, 0, 1.05, 0);
      const tija = box(0.12, 0.9, 0.12, mCorp, 0, 1.1, 0.75);
      tija.rotation.x = -0.3;
      box(1, 0.1, 0.1, L('#334155'), 0, 1.55, 0.9);
      box(0.5, 0.12, 0.5, L('#1f2937'), 0, 1.35, -0.3);
      box(0.7, 0.4, 0.6, L('#fbbf24'), 0, 1.2, -1.05); // scăunelul lui Kooli, în spate
      loc = { copil: [0, 2.4, -0.2], kooli: [0.15, 1.72, -1.15], k: 0.85 };
    } else if (tip === 'autobuz') {
      const tex = ferestre(culoare || '#facc15');
      tex.repeat.set(3, 1);
      const mF = new THREE.MeshLambertMaterial({ map: tex });
      const tSp = ferestre(culoare || '#facc15');
      tSp.repeat.set(1, 1);
      const mSp = new THREE.MeshLambertMaterial({ map: tSp });
      box(2.6, 1.6, 6, [mF, mF, mCorp, mCorp, mCorp, mSp], 0, 1.25, 0);
      box(2.6, 0.12, 6, L('#e2e8f0'), 0, 2.1, 0); // etajul deschis, ca la autobuzul turistic
      for (let z = -2.3; z <= 0.9; z += 1.05) for (const x of [-0.7, 0.7]) box(0.9, 0.5, 0.25, L('#2563eb'), x, 2.42, z); // scaunele
      for (const x of [-0.9, 0.9]) box(0.4, 0.3, 0.08, new THREE.MeshBasicMaterial({ color: '#ef4444' }), x, 0.8, -3.02); // stopurile
      for (const x of [-1.25, 1.25]) box(0.08, 0.5, 6, mCorp, x, 2.4, 0);
      box(2.6, 0.5, 0.08, mCorp, 0, 2.4, 3);
      roti([[-1.3, 2], [1.3, 2], [-1.3, -2], [1.3, -2]], 0.5);
      faruri(0.9, 3.02, 0.9);
      loc = { copil: [0.55, 2.85, 1.9], kooli: [-0.6, 2.8, 1.9] };
    } else if (tip === 'pompieri') {
      box(2.4, 1.5, 1.8, mCorp, 0, 1.25, 1.6);
      box(2.4, 1.1, 3.2, mCorp, 0, 1.05, -0.9);
      const parbriz = box(2.2, 0.7, 0.1, L('#bfe3ff'), 0, 1.5, 2.52);
      parbriz.material.transparent = true;
      parbriz.material.opacity = 0.6;
      const scara = box(0.9, 0.15, 3.6, L('#cbd5e1'), 0, 1.75, -0.8);
      scara.rotation.x = 0.05;
      for (let k = -1.4; k <= 0.4; k += 0.45) box(0.9, 0.08, 0.08, L('#94a3b8'), 0, 1.86, k - 0.4);
      girofar = box(0.8, 0.25, 0.4, new THREE.MeshBasicMaterial({ color: '#3b82f6' }), 0, 2.12, 1.6);
      roti([[-1.2, 1.5], [1.2, 1.5], [-1.2, -1.5], [1.2, -1.5]], 0.5);
      faruri(0.95, 2.52);
      loc = { copil: [0.55, 2.75, 1.2], kooli: [-0.6, 2.7, 1.2] };
    } else if (tip === 'curse') {
      // 🏎️ mașina de curse: joasă, cu dungă albă și eleron
      box(2.4, 0.6, 4.4, mCorp, 0, 0.62, 0);
      box(0.5, 0.62, 4.42, L('#f8fafc'), 0, 0.63, 0);
      box(2.6, 0.12, 0.7, mCorp, 0, 1.35, -2);
      for (const x of [-0.9, 0.9]) box(0.12, 0.5, 0.12, L('#1e293b'), x, 1.05, -2);
      const parbriz = box(2, 0.5, 0.1, new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.6 }), 0, 1.1, 0.7);
      parbriz.rotation.x = -0.6;
      roti([[-1.25, 1.4], [1.25, 1.4], [-1.25, -1.4], [1.25, -1.4]], 0.42, 0.45);
      faruri(0.7, 2.21);
      loc = { copil: [0.55, 1.6, -0.3], kooli: [-0.6, 1.55, -0.3] };
    } else if (tip === 'tractor') {
      // 🚜 tractorul: roțile mari în spate, cabina cu geamuri
      box(1.8, 1, 2.6, mCorp, 0, 1.2, 0.9);
      box(2, 1.9, 1.8, mCorp, 0, 1.85, -0.9);
      const geam = box(1.7, 0.8, 1.85, new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.55 }), 0, 2.5, -0.9);
      geam.renderOrder = 1;
      box(0.25, 1, 0.25, L('#1e293b'), 0.5, 2.1, 1.8);
      roti([[-1.15, -1], [1.15, -1]], 0.95, 0.6);
      roti([[-0.95, 1.5], [0.95, 1.5]], 0.5, 0.4);
      faruri(1.3, 2.21, 0.6);
      loc = { copil: [0.55, 3.3, -0.9], kooli: [-0.6, 3.25, -0.9] };
    } else {
      box(2.4, 0.9, 4, mCorp, 0, 0.85, 0);
      box(2.3, 0.5, 0.2, L('#cbd5e1'), 0, 0.7, 2.05);
      const parbriz = box(2.2, 0.7, 0.1, new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.6 }), 0, 1.55, 0.6);
      parbriz.rotation.x = -0.35;
      roti([[-1.2, 1.3], [1.2, 1.3], [-1.2, -1.3], [1.2, -1.3]]);
      faruri(0.95, 2.16);
    }
    this.scene.add(g);
    if (cine.emoji) {
      const s = textSprite(cine.emoji, 1.2);
      s.position.set(...loc.copil);
      g.add(s);
    } else if (cine.avatarSVG) {
      imagineSprite(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(cine.avatarSVG)}`, 1.05, 1.22, (s) => {
        s.position.set(...loc.copil);
        g.add(s);
      });
    }
    if (cine.kooliSrc)
      imagineSprite(cine.kooliSrc, 1.1 * (loc.k || 1), 1.1 * (loc.k || 1), (s) => {
        s.position.set(...loc.kooli);
        g.add(s);
      });
    return { g, tip, girofar, sus: loc.copil[1] + 1.1 };
  }

  // ---------------------------------------------------------------- 👫 prietenii (până la 20, în grup)
  /** Mașina unui prieten: p = { x, z, h, vehicul, hex } sau null (e în alt cartier / a plecat). info = { nume, avatarSVG, emoji }. */
  setAmic(id, p, info = {}) {
    this.amici ||= new Map();
    const a = this.amici.get(id);
    if (!p) {
      if (a) a.m.g.visible = false;
      if (this.urmez === id) this.urmeazaPrieten(false);
      return;
    }
    if (!a || a.vehicul !== p.vehicul || a.hex !== p.hex) {
      if (a) this.scene.remove(a.m.g);
      const m = this.model(p.vehicul, p.hex, { avatarSVG: info.avatarSVG, emoji: info.emoji });
      const tag = firma(info.emoji || '👫', info.nume || 'Prietenul');
      tag.scale.set(4.6, 1.45, 1);
      tag.position.set(0, m.sus + 0.9, 0);
      tag.userData.eticheta = true;
      m.g.add(tag);
      this.amici.set(id, { m, vehicul: p.vehicul, hex: p.hex, x: p.x, z: p.z, h: p.h, tx: p.x, tz: p.z, th: p.h });
      m.g.position.set(p.x, 0, p.z);
      m.g.rotation.y = p.h;
    } else {
      a.m.g.visible = true;
      // la o săritură mare (tren, altă stradă) mutăm direct; altfel alunecă lin spre noua poziție
      if (Math.hypot(p.x - a.x, p.z - a.z) > 20) Object.assign(a, { x: p.x, z: p.z, h: p.h });
      Object.assign(a, { tx: p.x, tz: p.z, th: p.h });
    }
  }
  /** Prietenul a plecat din joc: mașina lui dispare de tot. */
  scoateAmic(id) {
    const a = this.amici?.get(id);
    if (!a) return;
    this.scene.remove(a.m.g);
    this.amici.delete(id);
    if (this.urmez === id) this.urmeazaPrieten(false);
  }
  /** Un singur prieten (jocul în doi). */
  setPrieten(p, info = {}) {
    this.setAmic('prieten', p, info);
  }
  /** E mașina prietenului în cartierul meu, acum? */
  vadAmic(id) {
    return !!this.amici?.get(id)?.m.g.visible;
  }
  /** O reacție a prietenului, deasupra mașinii lui, câteva secunde. */
  reactiePrieten(text, id = 'prieten') {
    const a = this.amici?.get(id);
    if (!a || !a.m.g.visible) return;
    if (a.bula) a.m.g.remove(a.bula);
    const b = (a.bula = firma('💬', text));
    b.userData.eticheta = true;
    b.visible = a.vad !== 'aproape';
    b.scale.set(5.6, 1.75, 1);
    b.position.set(0, a.m.sus + 2.8, 0);
    a.m.g.add(b);
    clearTimeout(a.tBula);
    a.tBula = setTimeout(() => a.m.g.remove(b), 3500);
  }
  /** Săgeata arată spre un prieten (în același cartier); se oprește lângă el. */
  urmeazaPrieten(da = true, id = 'prieten') {
    this.urmez = da && this.vadAmic(id) ? id : null;
    if (this.urmez != null) {
      this.tinta = null;
      this.far.visible = false;
    }
    this.ghid.visible = this.urmez != null || !!this.tinta;
    if (this.urmez == null && !this.tinta) this.tintaEl.classList.remove('vizibil');
    return this.urmez != null;
  }
  /** Unde e copilul acum (pentru prieten). */
  pozitie() {
    return { x: Math.round(this.p.x * 100) / 100, z: Math.round(this.p.z * 100) / 100, h: Math.round(this.p.h * 1000) / 1000, v: Math.round(this.p.v * 10) / 10 };
  }
  /** Schimbă vehiculul (din garaj), fără să pornească alt joc. */
  setVehicul(tip, culoare) {
    this.vehicul(tip, culoare);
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
      ? 'Ține joystick-ul în sus ca să mergi, spre stânga sau spre dreapta ca să cotești. Oprește-te în cercul galben din fața unei clădiri sau ieși pe Drumul mare!'
      : 'Mergi cu săgețile sau cu W A S D (H: claxonul). Oprește-te în cercul galben din fața unei clădiri sau ieși pe Drumul mare!');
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
    if (this.tinta) this.urmez = null;
    this.tura = !!(tura && this.tinta);
    if (this.tura && this.laOprire === id) this.laOprire = null; // e deja acolo: sarcina începe pe loc
    this.ghid.visible = !!this.tinta;
    this.far.visible = !!this.tinta;
    if (this.tinta) {
      const o = oprire(this.tinta, this.g);
      this.far.position.set(o.x, 20, o.z);
    }
    this.deseneazaTinta();
  }
  deseneazaTinta() {
    if (!this.tinta) {
      this.tintaEl.classList.remove('vizibil');
      return;
    }
    const o = oprire(this.tinta, this.g);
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
    // pietonii merg pe trotuar, în jurul cvartalului (la claxon sar și fac cu mâna)
    for (const om of this.oameni) {
      om.u = (om.u + om.v * dt) % 4;
      const k = Math.floor(om.u);
      const f = om.u - k;
      const L = LOT - 0.6;
      const pct = [[-L, -L], [L, -L], [L, L], [-L, L]];
      const [ax, az] = pct[k];
      const [bx, bz] = pct[(k + 1) % 4];
      const sare = om.hop > t ? Math.abs(Math.sin((om.hop - t) * 9)) * 0.9 : 0;
      om.s.position.set(om.x + ax + (bx - ax) * f, 1.1 + Math.abs(Math.sin(t * 6 + om.u)) * 0.12 + sare, om.z + az + (bz - az) * f);
    }
    for (const L of this.locuri) L.loc.material.opacity = this.tinta && L.c.id === this.tinta.id ? 0.6 + Math.sin(t * 5) * 0.35 : this.tura ? 0.15 : 0.5;
    if (this.far.visible) this.far.material.opacity = 0.22 + Math.sin(t * 3) * 0.08;
    // peisajul care se mișcă: rațele pe lac, vapoarele și avionul, animalele la păscut, bărcile, farul, girofarul
    for (const m of this.misca) {
      if (m.fel === 'cerc') {
        m.u += m.v * dt;
        m.s.position.set(m.x + Math.cos(m.u) * m.rx, m.y + Math.sin(t * 2 + m.rx) * 0.08, m.z + Math.sin(m.u) * m.rz);
      } else if (m.fel === 'dus') {
        const d = (((m.x + m.v * t + m.de / 2) % m.de) + m.de) % m.de - m.de / 2;
        m.s.position.x = (m.cx || 0) + d;
      } else if (m.fel === 'pasc') {
        m.s.position.x = m.x + Math.sin(t * 0.3 + m.u) * 4;
        m.s.position.y = m.y + Math.abs(Math.sin(t * 2 + m.u)) * 0.15 + (this.hopAnimale > t ? Math.abs(Math.sin((this.hopAnimale - t) * 8)) * 1.2 : 0);
      }
    }
    for (const b of this.plutesc || []) b.s.position.y = b.y + Math.sin(t * 1.5 + b.u) * 0.15;
    if (this.carusel) this.carusel.rotation.y = t * 0.6;
    // personajele de la uși: se leagănă ușor; când mașina e aproape, țopăie (te salută)
    for (const q of this.personaje || []) {
      const aproape = this.p && Math.hypot(q.x - this.p.x, q.z - (this.p.z - 2)) < 12;
      q.s.position.y = q.y + (aproape ? Math.abs(Math.sin(t * 7 + q.u)) * 0.6 : Math.abs(Math.sin(t * 1.6 + q.u)) * 0.12);
      q.s.material.rotation = aproape ? Math.sin(t * 7 + q.u) * 0.12 : 0;
    }
    if (this.lumFar) this.lumFar.material.color.set(Math.sin(t * 3) > 0 ? '#fde047' : '#fef9c3');
    if (this.girofar) this.girofar.material.color.set(Math.sin(t * 10) > 0 ? '#3b82f6' : '#ef4444');

    const p = this.p;
    this.lume.pas(dt, t, p);
    if (!this.pauza) this.conduce(dt, t);
    else if (p.zbor) this.aterizeaza(dt);
    this.misiuni.pas(dt, t);

    // camera din spate, puțin de sus (la turbo se depărtează puțin, ca să se simtă viteza)
    const fx = Math.sin(p.h);
    const fz = Math.cos(p.h);
    this.car.position.set(p.x, p.y, p.z);
    this.car.rotation.y = p.h;
    const rp = !p.zbor && this.L.rampa(p.x, p.z);
    const panta = p.zbor ? Math.max(-0.35, Math.min(0.35, p.vy / Math.max(4, Math.abs(p.v)) * 0.6)) : rp ? rp.panta * Math.sign(Math.cos(p.h - Math.atan2(rp.q.ax, rp.q.az))) : 0;
    this.car.rotation.x += (-panta - this.car.rotation.x) * Math.min(1, dt * 10);
    const turbo = this.turboPana > t;
    const dist = turbo ? 12 : 10;
    const dorit = new THREE.Vector3(p.x - fx * dist, 6.5 + p.y * 0.7, p.z - fz * dist);
    this.camera.position.lerp(dorit, Math.min(1, dt * 4));
    this.camera.lookAt(p.x + fx * 4, 1.2 + p.y, p.z + fz * 4);
    const fov = turbo ? 70 : 60;
    if (Math.abs(this.camera.fov - fov) > 0.1) {
      this.camera.fov += (fov - this.camera.fov) * Math.min(1, dt * 3);
      this.camera.updateProjectionMatrix();
    }
    // prietenii: alunecă spre ultima poziție primită
    for (const a of this.amici?.values() || []) {
      if (!a.m.g.visible) continue;
      const k = Math.min(1, dt * 6);
      a.x += (a.tx - a.x) * k;
      a.z += (a.tz - a.z) * k;
      let dh = a.th - a.h;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      a.h += dh * k;
      a.m.g.position.set(a.x, 0, a.z);
      a.m.g.rotation.y = a.h;
      // chiar lângă cameră (în spatele nostru) ar acoperi tot ecranul: atunci nu o desenăm;
      // aproape de cameră (lângă noi) se vede mașina, dar nu și eticheta cu numele (ar fi uriașă)
      const dc = this.camera.position.distanceTo(a.m.g.position);
      const vad = dc <= 6 ? 'nu' : dc <= 13 ? 'aproape' : 'da';
      if (vad !== a.vad) {
        a.vad = vad;
        a.m.g.traverse((x) => { if (x.isSprite || x.isMesh) x.visible = vad === 'da' || (vad === 'aproape' && !x.userData.eticheta); });
      }
      if (a.m.girofar) a.m.girofar.material.color.set(Math.sin(t * 10) > 0 ? '#3b82f6' : '#ef4444');
    }
    const a = this.urmez != null ? this.amici?.get(this.urmez) : null;
    if (a) {
      const d = Math.hypot(a.x - p.x, a.z - p.z);
      this.ghid.position.set(p.x, 3.3 + p.y + Math.sin(t * 4) * 0.12, p.z);
      this.ghid.rotation.y = Math.atan2(a.x - p.x, a.z - p.z);
      this.tintaEl.textContent = `👫 Spre ${this.o.numeAmic?.(this.urmez) || 'prietenul tău'} · ${Math.round(d)} m`;
      this.tintaEl.classList.add('vizibil');
      if (d < 7) {
        const id = this.urmez;
        this.urmeazaPrieten(false);
        this.o.laPrieten?.(id);
      }
    }
    // săgeata deasupra mașinii, spre țintă
    if (this.tinta) {
      const o = oprire(this.tinta, this.g);
      this.ghid.position.set(p.x, 3.3 + p.y + Math.sin(t * 4) * 0.12, p.z);
      this.ghid.rotation.y = Math.atan2(o.x - p.x, o.z - p.z);
      this.tTinta = (this.tTinta || 0) + dt;
      if (this.tTinta > 0.3) {
        this.tTinta = 0;
        this.deseneazaTinta();
      }
    }
    // 📋 ținta misiunii (doar când nu e altă țintă: tura, harta sau un prieten au întâietate)
    const m = !this.tinta && this.urmez == null ? this.tintaM : null;
    if (m) {
      this.ghid.visible = true;
      this.far.visible = true;
      this.far.position.set(m.x, 20, m.z);
      this.ghid.position.set(p.x, 3.3 + p.y + Math.sin(t * 4) * 0.12, p.z);
      this.ghid.rotation.y = Math.atan2(m.x - p.x, m.z - p.z);
      this.tTintaM = (this.tTintaM || 0) + dt;
      if (this.tTintaM > 0.25 || !this.mVizibil) {
        this.tTintaM = 0;
        this.tintaEl.textContent = m.text(Math.round(Math.hypot(m.x - p.x, m.z - p.z)));
        this.tintaEl.classList.add('vizibil');
      }
    } else if (this.mVizibil && !this.tinta && this.urmez == null) {
      this.ghid.visible = false;
      this.far.visible = false;
      this.tintaEl.classList.remove('vizibil');
    }
    this.mVizibil = !!m;
  }
  /** Ținta unei misiuni: { x, z, text(distanța) } sau null. */
  setTintaMisiune(m) {
    this.tintaM = m || null;
  }
  /**
   * 🧭 Unde e ținta de acum (clădirea, prietenul sau ținta misiunii) față de ce vede copilul pe ecran:
   * unghi 0 = drept înainte, pozitiv = la dreapta (radiani), d = distanța în metri. null = nicio țintă.
   */
  directieTinta() {
    let q = null;
    if (this.tinta) q = oprire(this.tinta, this.g);
    else if (this.urmez != null) q = this.amici?.get(this.urmez) || null;
    else if (this.tintaM) q = this.tintaM;
    if (!q) return null;
    this.camera.updateMatrixWorld();
    const v = new THREE.Vector3(q.x, this.p.y, q.z).applyMatrix4(this.camera.matrixWorldInverse);
    return { unghi: Math.atan2(v.x, -v.z), d: Math.round(Math.hypot(q.x - this.p.x, q.z - this.p.z)) };
  }

  /** Mașina e în aer (după o rampă): cade până jos, apoi aterizează moale. */
  aterizeaza(dt) {
    const p = this.p;
    p.vy -= GRAVITATIE * dt;
    p.y += p.vy * dt;
    const sol = this.L.rampa(p.x, p.z)?.h || 0;
    if (p.y <= sol) {
      const timp = (performance.now() - this.tSarit) / 1000;
      p.y = sol;
      p.vy = 0;
      p.zbor = false;
      window.Joc?.sunet?.aterizare?.();
      this.misiuni.eveniment('saritura', { timp });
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
    // ⚡ placa turbo: 2,5 secunde mai repede
    if (!p.zbor && this.L.turboLa(p.x, p.z) && !(this.turboPana > t)) {
      this.turboPana = t + 2.5;
      window.Joc?.sunet?.swoosh?.();
      this.misiuni.eveniment('turbo');
    }
    const turbo = this.turboPana > t;
    const vmax = (VMAX[this.tip] || 9) * (turbo ? 1.6 : 1);
    if (turbo) fw = Math.max(fw, 0.9);
    const tintaV = fw >= 0 ? fw * vmax : fw * vmax * 0.5;
    if (!p.zbor) {
      p.v += (tintaV - p.v) * Math.min(1, dt * (Math.abs(tintaV) > Math.abs(p.v) ? (turbo ? 4 : 2.2) : 4));
      if (Math.abs(p.v) < 0.02 && !fw) p.v = 0;
      if (Math.abs(p.v) > 0.3) p.h -= st * 1.9 * dt * Math.sign(p.v) * Math.min(1, Math.abs(p.v) / 3);
    } else p.h -= st * 0.6 * dt * Math.sign(p.v); // în aer se poate coti doar puțin

    const nx = p.x + Math.sin(p.h) * p.v * dt;
    const nz = p.z + Math.cos(p.h) * p.v * dt;
    // semaforul roșu: nu intrăm în intersecție
    for (let i = 0; i < this.g.semafoare.length; i++) {
      const s = this.g.semafoare[i];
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
            // un singur mesaj: îl spune Kooli, în colț (nu și în mijlocul ecranului)
            if (this.o.laMesaj) this.o.laMesaj('Semaforul e roșu. Așteptăm verdele! 🚦', 'ganditor');
            else this.mesaj('🔴 Stop! La roșu așteptăm.');
          }
          return;
        }
        if (this.asteapta[i]) {
          this.asteapta[i] = false;
          if (this.o.laSemafor) this.o.laSemafor();
          else this.mesaj('🟢 Bravo! Ai așteptat verdele.');
        }
      }
    }
    // 🚂 bariera coborâtă: nu intrăm pe calea ferată
    const tr = this.L.trecere(nx, nz);
    if (tr >= 0 && this.L.trecere(p.x, p.z) < 0 && this.lume.barieraJos(tr)) {
      p.v = 0;
      if (t - (this.tBariera || -9) > 4) {
        this.tBariera = t;
        this.spune('Vine trenul! Așteptăm la barieră până trece. 🚂', 'ganditor');
      }
      return;
    }
    // 🚗 o mașină a orașului în față: ne oprim moale (nu ne lovim niciodată)
    if (this.lume.masinaInFata(p.x, p.z, nx, nz)) {
      p.v *= 0.3;
      if (Math.abs(p.v) < 0.4) p.v = 0;
      if (t - (this.tMasina || -9) > 6) {
        this.tMasina = t;
        this.spune('Atenție, o mașină! Ocolim pe lângă ea. 🚗', 'curios');
      }
      return;
    }
    // marginea străzii: oprire moale, alunecă de-a lungul ei
    const pe = (x, z) => peStrada(x, z, R_MASINA, this.g) || this.L.peDrum(x, z, R_MASINA);
    const x0 = p.x;
    const z0 = p.z;
    if (pe(nx, nz)) {
      p.x = nx;
      p.z = nz;
    } else if (pe(nx, p.z)) {
      p.x = nx;
      p.v *= 0.9;
    } else if (pe(p.x, nz)) {
      p.z = nz;
      p.v *= 0.9;
    } else {
      p.v = 0;
    }
    // 🦘 rampa: urcăm pe ea; peste creastă, cu viteză, sărim
    if (p.zbor) this.aterizeaza(dt);
    else {
      const r0 = this.L.rampa(x0, z0);
      const r1 = this.L.rampa(p.x, p.z);
      if (r0 && r1 && r0.q === r1.q && Math.sign(r0.t) !== Math.sign(r1.t) && Math.abs(p.v) > 5) {
        p.zbor = true;
        p.vy = 3 + Math.abs(p.v) * 0.45;
        p.y = r1.h;
        this.tSarit = performance.now();
        window.Joc?.sunet?.salt?.();
      } else p.y = r1?.h || 0;
    }
    if (p.zbor) return; // în aer nu oprim la clădiri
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
  /** Kooli spune ceva (în colț), sau un mesaj pe ecran dacă jocul e pornit fără Kooli. */
  spune(text, stare = 'curios') {
    if (this.o.laMesaj) this.o.laMesaj(text, stare);
    else this.mesaj(text);
  }
  /** 📯 Claxonul: pietonii sar și fac cu mâna, animalele țopăie, mașinile din jur răspund. */
  claxon() {
    const t = (performance.now() - this.t0) / 1000;
    for (const om of this.oameni) if (Math.hypot(om.s.position.x - this.p.x, om.s.position.z - this.p.z) < 30) om.hop = t + 0.7;
    this.hopAnimale = t + 0.8;
    return this.lume.claxon(this.p);
  }
  /** 🌙 Noaptea: cerul se întunecă, stâlpii și farurile se aprind. */
  setNoapte(da) {
    this.eNoapte = !!da;
    const cer = new THREE.Color(da ? '#0f1d3a' : this.tema.cer);
    this.scene.background = cer;
    this.scene.fog.color.copy(cer);
    this.hemi.intensity = da ? 0.75 : 1.8;
    this.soare.intensity = da ? 0.25 : 1.2;
    this.lume.noapte(da);
    if (this.fascicul) this.fascicul.visible = this.eNoapte;
  }

  marime() {
    const w = this.el.clientWidth || 300;
    const h = this.el.clientHeight || 300;
    this.lw = this.el.clientWidth;
    this.lh = this.el.clientHeight;
    // fără mărimi fixe în stil: pânza rămâne 100% din scenă, chiar dacă telefonul se rotește
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  distruge() {
    this.oprit = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.tMesaj);
    this.misiuni?.distruge();
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
    window.removeEventListener('resize', this.redim);
    this.renderer.dispose();
    this.el.replaceChildren();
  }
}

// ⚡ Motorul „Scânteia”: desenul 3D (three.js, deja în aplicație: public/vendor/three/).
//  - atlasul de texturi e desenat din cod (pixel-art 16 × 16, ca în Lumea Cuburilor), deci nu se descarcă nicio imagine;
//  - fiecare bucată de lume are cel mult 4 plase (opac, decupat, transparent, plăci încrucișate), dintr-un singur
//    material cu shader mic: placa din atlas se repetă pe fețele combinate (greedy), lumina e pe față (fără lumini
//    calculate), ceața ascunde marginea vederii;
//  - bucățile prea departe nu se desenează (distanța de vedere vine din calitate.mjs);
//  - raportul de pixeli e plafonat (1 / 1,25 / 1,5).
// Texturile sunt copiate și adaptate din public/js/lume.js (texturi(), canvasTex): de unificat când Lumea trece pe motor.
import * as THREE from '/vendor/three/three.module.min.js';
import { BLOCURI } from './blocuri.mjs';
import { C } from './lume.mjs';

const N = 8; // atlasul: 8 × 8 plăci de 16 px
const PX = 16;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const hex = (c) => {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const umbra = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
const zgomot = (c, amp = 0.12) => (x, y, r) => umbra(hex(c), 1 - amp / 2 + r() * amp);

// desenele plăcilor: (x, y, r) → [R, G, B, A?]
const DESENE = {
  'iarba-sus': zgomot('#5fb83a', 0.22),
  'iarba-lat': (x, y, r) => (y < 3 + (r() < 0.4 ? 1 : 0) ? umbra(hex('#5fb83a'), 0.85 + r() * 0.2) : umbra(hex('#8b5a2b'), 0.88 + r() * 0.2)),
  pamant: zgomot('#8b5a2b', 0.22),
  piatra: (x, y, r) => umbra(hex('#8a8f98'), r() < 0.12 ? 0.75 : 0.92 + r() * 0.14),
  nisip: zgomot('#e6d38a', 0.12),
  trunchi: (x, y, r) => umbra(hex('#7a5230'), (x % 4 === 0 ? 0.75 : 1) * (0.9 + r() * 0.15)),
  'trunchi-sus': (x, y) => umbra(hex('#b08850'), Math.floor(Math.hypot(x - 7.5, y - 7.5)) % 3 === 0 ? 0.8 : 1),
  frunze: (x, y, r) => (r() < 0.1 ? [0, 0, 0, 0] : umbra(hex('#3f9a3a'), r() < 0.18 ? 0.6 : 0.9 + r() * 0.2)),
  scanduri: (x, y, r) => umbra(hex('#c49a5c'), (y % 4 === 3 ? 0.7 : 1) * ((x + (y >> 2) * 5) % 8 === 0 ? 0.8 : 1) * (0.93 + r() * 0.1)),
  caramida: (x, y, r) => (y % 4 === 3 || (x + ((y >> 2) % 2) * 4) % 8 === 0 ? hex('#d9cfc0') : umbra(hex('#b5523b'), 0.88 + r() * 0.2)),
  sticla: (x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? [255, 255, 255, 230] : x + y === 9 || x + y === 11 ? [255, 255, 255, 160] : [190, 230, 255, 70]),
  apa: (x, y, r) => [...umbra(hex('#3b82f6'), 0.9 + r() * 0.15), 175],
  zapada: zgomot('#f4f8ff', 0.06),
  'lana-rosie': zgomot('#d94141', 0.1),
  'lana-galbena': zgomot('#f2c230', 0.1),
  'lana-albastra': zgomot('#3b6fd6', 0.1),
  aur: (x, y, r) => umbra(hex('#f5c542'), (x + y) % 7 === 0 ? 1.25 : 0.9 + r() * 0.15),
  diamant: (x, y, r) => (r() < 0.08 ? [255, 255, 255] : umbra(hex('#5ee7e0'), 0.85 + r() * 0.25)),
  lampa: (x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? hex('#a16207') : x === 7 || x === 8 || y === 7 || y === 8 ? hex('#fff7d6') : hex('#ffe08a')),
  trambulina: (x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? hex('#f59e0b') : hex('#38bdf8')),
  usa: (x, y, r) => (x === 0 || x === 15 || y === 0 || y === 15 ? hex('#5b3a1e') : umbra(hex('#9a6b3f'), (x % 4 === 0 ? 0.8 : 1) * (0.92 + r() * 0.12))),
  flori: (x, y) => {
    const cap = (cx, cy, c) => {
      const d = Math.abs(x - cx) + Math.abs(y - cy);
      return d === 0 ? hex('#fde047') : d <= 2 ? hex(c) : null;
    };
    const a = cap(4, 4, '#f472b6') || cap(11, 6, '#f97316');
    if (a) return a;
    if ((x === 4 && y > 6) || (x === 11 && y > 8)) return hex('#15803d');
    if ((y === 11 && (x === 5 || x === 6)) || (y === 12 && (x === 10 || x === 9))) return hex('#22c55e');
    return [0, 0, 0, 0];
  },
  // ---- plăcile noi
  gard: (x, y, r) => {
    const stalp = x <= 2 || x >= 13;
    const sipca = (y >= 3 && y <= 5) || (y >= 10 && y <= 12);
    return stalp || sipca ? umbra(hex('#a87a45'), (stalp ? 0.9 : 1) * (0.9 + r() * 0.12)) : [0, 0, 0, 0];
  },
  intrerupator: (x, y) => {
    if (x === 0 || y === 0 || x === 15 || y === 15) return hex('#334155');
    if (x >= 6 && x <= 9 && y >= 3 && y <= 8) return hex('#ef4444'); // maneta sus = deschis
    return hex('#e2e8f0');
  },
  'intrerupator-inchis': (x, y) => {
    if (x === 0 || y === 0 || x === 15 || y === 15) return hex('#334155');
    if (x >= 6 && x <= 9 && y >= 7 && y <= 12) return hex('#22c55e'); // maneta jos = închis
    return hex('#e2e8f0');
  },
  bec: (x, y) => {
    const d = Math.hypot(x - 7.5, y - 6.5);
    if (d < 5) return d < 2 ? hex('#fffbeb') : hex('#fde68a');
    if (y > 11 && x > 4 && x < 11) return hex('#94a3b8');
    return hex('#cbd5e1');
  },
  roata: (x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    const a = Math.atan2(y - 7.5, x - 7.5);
    if (d < 2) return hex('#5b3a1e');
    if (d > 6.5) return hex('#7a5230');
    return Math.abs(Math.sin(a * 4)) < 0.35 ? hex('#c49a5c') : hex('#8fb8e8');
  },
  sarma: (x, y) => (y >= 6 && y <= 9 ? (x % 4 === 0 ? hex('#b45309') : hex('#ea8a3c')) : hex('#78716c')),
  cupru: (x, y, r) => (r() < 0.18 ? umbra(hex('#ea8a3c'), 0.9 + r() * 0.2) : umbra(hex('#8a8f98'), 0.9 + r() * 0.14)),
  grau: (x, y, r) => {
    if (y < 6 && (x % 4 === 1 || x % 4 === 2)) return umbra(hex('#eab308'), 0.9 + r() * 0.2);
    if (x % 4 === 1 && y >= 6) return hex('#65a30d');
    return [0, 0, 0, 0];
  },
  scanteie: (x, y, r) => {
    const fulger = Math.abs(x - 8 + (y < 8 ? (y >> 1) - 2 : 2 - ((y - 8) >> 1))) < 2;
    return fulger ? hex('#fde047') : umbra(hex('#1e3a8a'), 0.9 + r() * 0.2);
  },
  priza: (x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? hex('#475569') : (x === 5 || x === 10) && y >= 6 && y <= 9 ? hex('#111827') : hex('#f1f5f9')),
  'piatra-far': (x, y, r) => (y % 8 === 7 ? hex('#cbd5e1') : (y >> 3) % 2 ? umbra(hex('#ef4444'), 0.95 + r() * 0.1) : umbra(hex('#f8fafc'), 0.95 + r() * 0.05)),
  tigla: (x, y, r) => umbra(hex('#c2410c'), (y % 4 === 3 ? 0.7 : 1) * (0.92 + r() * 0.12)),
};

/** Atlasul: o pânză de 128 × 128 cu toate plăcile și harta nume → număr. */
export function atlas() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = N * PX;
  const g = cv.getContext('2d');
  const img = g.createImageData(N * PX, N * PX);
  const nr = {};
  Object.keys(DESENE).forEach((nume, k) => {
    nr[nume] = k;
    const r = rng(k * 97 + 11);
    const ox = (k % N) * PX;
    const oy = Math.floor(k / N) * PX;
    for (let y = 0; y < PX; y++)
      for (let x = 0; x < PX; x++) {
        const [R, G, B, A = 255] = DESENE[nume](x, y, r);
        const i = ((oy + y) * N * PX + ox + x) * 4;
        img.data[i] = R;
        img.data[i + 1] = G;
        img.data[i + 2] = B;
        img.data[i + 3] = A;
      }
  });
  g.putImageData(img, 0, 0);
  return { cv, nr };
}

/** Iconița unui obiect pentru bara de jos: placa lui, mărită (pixel-art). */
export function iconita(at, cheie) {
  const b = BLOCURI.find((x) => x?.cheie === cheie);
  const k = at.nr[b?.tex.lat ?? cheie];
  if (k == null) return null;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 40;
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(at.cv, (k % N) * PX, Math.floor(k / N) * PX, PX, PX, 4, 4, 32, 32);
  return cv.toDataURL();
}

const VERT = `attribute vec2 uvl; attribute float placa; attribute float umbra;
uniform float N;
varying vec2 vUv; varying vec2 vPl; varying float vUm; varying float vDist;
void main() {
  vUv = uvl; vPl = vec2(mod(placa, N), floor(placa / N)); vUm = umbra;
  vec4 mv = modelViewMatrix * vec4(position, 1.0); vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = `uniform sampler2D atlas; uniform float N; uniform vec3 cer; uniform vec2 ceata; uniform float lumina; uniform float decupat; uniform float alfa;
varying vec2 vUv; varying vec2 vPl; varying float vUm; varying float vDist;
void main() {
  vec2 f = fract(vUv); f.y = 1.0 - f.y; f = clamp(f, 0.5 / 16.0, 15.5 / 16.0);
  vec4 c = texture2D(atlas, (vPl + f) / N);
  if (decupat > 0.5 && c.a < 0.5) discard;
  vec3 col = c.rgb * vUm * lumina;
  float k = smoothstep(ceata.x, ceata.y, vDist);
  gl_FragColor = vec4(mix(col, cer, k), alfa > 0.0 ? c.a * alfa : 1.0);
}`;
const rgb = (h) => hex(h).map((v) => v / 255);

export class Randare {
  /** @param el containerul; lume (lume.mjs); calitate (calitate.mjs) */
  constructor(el, lume, calitate) {
    this.el = el;
    this.lume = lume;
    this.cal = calitate;
    const n = calitate.n;
    this.renderer = new THREE.WebGLRenderer({ antialias: n.antialias, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(calitate.pixeli());
    this.renderer.domElement.className = 'sc-canvas';
    el.append(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.cer = '#a8dcff';
    this.scene.background = new THREE.Color(this.cer);
    this.camera = new THREE.PerspectiveCamera(65, 1, 0.1, 200);
    this.at = atlas();
    const tex = new THREE.CanvasTexture(this.at.cv);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.flipY = false;
    this.tex = tex;
    const uni = (o) => ({ atlas: { value: tex }, N: { value: N }, cer: { value: rgb(this.cer) }, ceata: { value: n.ceata }, lumina: { value: 1 }, decupat: { value: 0 }, alfa: { value: 0 }, ...o });
    const mat = (o, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni(o), ...extra });
    this.mat = {
      opac: mat({}),
      decupat: mat({ decupat: { value: 1 } }),
      cruce: mat({ decupat: { value: 1 } }),
      transparent: mat({ alfa: { value: 0.85 } }, { transparent: true, depthWrite: false }),
    };
    this.placi = (v, fata) => this.at.nr[BLOCURI[v]?.tex[fata]] ?? 0;
    this.plase = new Map(); // cheia bucății → { grup, cx, cy, cz }
    this.grupLume = new THREE.Group();
    this.scene.add(this.grupLume);
    // marea de dincolo de insulă
    const mare = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ color: '#4a8ff7' }));
    mare.rotation.x = -Math.PI / 2;
    mare.position.set(lume.X / 2, 9.86, lume.Z / 2);
    mare.renderOrder = -1;
    this.scene.add(mare);
    // conturul cubului țintit
    this.tinta = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)), new THREE.LineBasicMaterial({ color: '#111827' }));
    this.tinta.visible = false;
    this.scene.add(this.tinta);
    this.fantome = new THREE.Group();
    this.scene.add(this.fantome);
    this.marime();
  }
  /** Redesenează bucățile schimbate (cel mult `max` pe cadru, ca să nu sacadeze). Întoarce câte au rămas. */
  actualizeaza(max = 4) {
    const L = this.lume;
    let n = 0;
    for (const k of L.murdare) {
      if (n >= max) break;
      L.murdare.delete(k);
      const [cx, cy, cz] = k.split(',').map(Number);
      if (cx < 0 || cy < 0 || cz < 0 || cx >= L.m.x || cy >= L.m.y || cz >= L.m.z) continue;
      this.plasa(cx, cy, cz);
      n++;
    }
    return L.murdare.size;
  }
  /** Toate bucățile, de la început. */
  tot() {
    for (const [cx, cy, cz] of this.lume.chei()) this.plasa(cx, cy, cz);
    this.lume.murdare.clear();
  }
  plasa(cx, cy, cz) {
    const k = `${cx},${cy},${cz}`;
    const vechi = this.plase.get(k);
    if (vechi) {
      for (const m of vechi.grup.children) m.geometry.dispose();
      this.grupLume.remove(vechi.grup);
      this.plase.delete(k);
    }
    const o = this.lume.ochiuri(cx, cy, cz, this.placi);
    const grup = new THREE.Group();
    for (const fel of ['opac', 'decupat', 'cruce', 'transparent']) {
      const p = o[fel];
      if (!p.fete) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p.poz, 3));
      g.setAttribute('uvl', new THREE.Float32BufferAttribute(p.uv, 2));
      g.setAttribute('placa', new THREE.Float32BufferAttribute(p.placa, 1));
      g.setAttribute('umbra', new THREE.Float32BufferAttribute(p.umbra, 1));
      g.setIndex(p.idx);
      g.computeBoundingSphere();
      const m = new THREE.Mesh(g, this.mat[fel]);
      if (fel === 'transparent') m.renderOrder = 2;
      grup.add(m);
    }
    if (!grup.children.length) return;
    this.plase.set(k, { grup, cx, cy, cz });
    this.grupLume.add(grup);
  }
  /** Bucățile prea departe de cameră nu se desenează. */
  vedere(x, z) {
    const max = (this.cal.n.vedere + 0.5) * C;
    for (const p of this.plase.values()) p.grup.visible = Math.hypot(p.cx * C + 8 - x, p.cz * C + 8 - z) < max;
  }
  setCalitate(n) {
    this.renderer.setPixelRatio(this.cal.pixeli());
    for (const m of Object.values(this.mat)) m.uniforms.ceata.value = n.ceata;
    this.marime();
  }
  /** Conturul cubului țintit (sau ascuns). */
  arataTinta(hit, culoare = '#111827') {
    this.tinta.visible = !!hit;
    if (hit) {
      this.tinta.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
      this.tinta.material.color.set(culoare);
    }
  }
  /** „Fantoma”: cuburile planului care lipsesc (contur alb) și următorul de pus (galben, mai gros). */
  arataFantoma(lista, urmator) {
    this.fantome.clear();
    if (!lista?.length) return;
    const geo = (this.geoFantoma ||= new THREE.EdgesGeometry(new THREE.BoxGeometry(0.96, 0.96, 0.96)));
    const alb = (this.matFantoma ||= new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75 }));
    const galben = (this.matUrm ||= new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.45, depthWrite: false }));
    for (const [x, y, z] of lista) {
      const l = new THREE.LineSegments(geo, alb);
      l.position.set(x + 0.5, y + 0.5, z + 0.5);
      this.fantome.add(l);
    }
    if (urmator) {
      const c = new THREE.Mesh((this.cubUrm ||= new THREE.BoxGeometry(1, 1, 1)), galben);
      c.position.set(urmator.x + 0.5, urmator.y + 0.5, urmator.z + 0.5);
      c.renderOrder = 3;
      this.fantome.add(c);
      this.urmMesh = c;
    } else this.urmMesh = null;
  }
  marime() {
    const w = this.el.clientWidth || 300;
    const h = this.el.clientHeight || 300;
    this.lw = w;
    this.lh = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 75 : 62;
    this.camera.updateProjectionMatrix();
  }
  deseneaza() {
    if (this.el.clientWidth !== this.lw || this.el.clientHeight !== this.lh) this.marime();
    this.renderer.render(this.scene, this.camera);
  }
  /** Câte se desenează (pentru măsurători): apeluri de desen și triunghiuri la ultimul cadru. */
  info() {
    const r = this.renderer.info.render;
    return { apeluri: r.calls, triunghiuri: r.triangles, bucati: this.plase.size };
  }
  distruge() {
    for (const p of this.plase.values()) for (const m of p.grup.children) m.geometry.dispose();
    for (const m of Object.values(this.mat)) m.dispose();
    this.tex.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

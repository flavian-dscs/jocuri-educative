// Lumea Cuburilor: insula 3D a copilului, din cuburi.
// Două moduri: „Construiește” (macheta văzută de sus, o rotești cu degetul, atingi ca să pui sau să sapi)
// și „Explorează” (te plimbi pe insulă: joystick în stânga, privești trăgând cu degetul în dreapta).
// Texturile sunt desenate aici, din cod (pixel-art propriu).
// În plus: 📜 provocări de construcție (lume-provocari.js), animăluțe, zi și noapte, comoara zilei (lume-viata.js),
// unelte: ↩️ înapoi, 📏 linie, 🖌️ vopsește, 📸 poză; cuburi speciale: trambulină, ușă care se deschide singură, flori.
import * as THREE from '/vendor/three/three.module.min.js';
import { Viata, ton } from './lume-viata.js';
import { Provocari, stiluri } from './lume-provocari.js';

// culori de bază pentru fiecare cub (după id-ul de pe server)
const CULORI = {
  1: '#5fb83a', 2: '#8b5a2b', 3: '#8a8f98', 4: '#e6d38a', 5: '#7a5230', 6: '#3f9a3a', 7: '#c49a5c', 8: '#b5523b',
  9: '#bfe6ff', 10: '#3b82f6', 11: '#f4f8ff', 12: '#d94141', 13: '#f2c230', 14: '#3b6fd6', 15: '#f5c542', 16: '#5ee7e0', 17: '#ffe08a',
  18: '#38bdf8', 19: '#9a6b3f', 20: '#f472b6',
};
export const ICON = { 1: '🌱', 2: '🟫', 3: '🪨', 4: '🏖️', 5: '🪵', 6: '🍃', 7: '🟧', 8: '🧱', 9: '🪟', 10: '💧', 11: '❄️', 12: '🟥', 13: '🟨', 14: '🟦', 15: '🥇', 16: '💎', 17: '💡', 18: '🤸', 19: '🚪', 20: '🌸' };
export { CULORI };
const APA = 10;
const STICLA = 9;
const LAMPA = 17;
const TRAMBULINA = 18;
const USA = 19;
const FLORI = 20;
// prin ele treci (nu te opresc): apa, ușa (se deschide singură) și florile
const TRECI = new Set([0, APA, USA, FLORI]);

// ---------- texturi pixel-art ----------
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function hex(c) {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function canvasTex(desen, seed) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 16;
  const g = cv.getContext('2d');
  const img = g.createImageData(16, 16);
  const r = rng(seed);
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      const [R, G, B, A = 255] = desen(x, y, r);
      const i = (y * 16 + x) * 4;
      img.data[i] = R;
      img.data[i + 1] = G;
      img.data[i + 2] = B;
      img.data[i + 3] = A;
    }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const umbra = (c, k) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
const zgomot = (c, amp = 0.12) => (x, y, r) => umbra(c, 1 - amp / 2 + r() * amp);

function texturi() {
  const T = {};
  const baza = (id, amp) => canvasTex(zgomot(hex(CULORI[id]), amp), id * 97);
  const pamant = hex(CULORI[2]);
  const iarba = hex(CULORI[1]);
  T.iarbaSus = canvasTex(zgomot(iarba, 0.22), 11);
  T.iarbaLat = canvasTex((x, y, r) => (y < 3 + (r() < 0.4 ? 1 : 0) ? umbra(iarba, 0.85 + r() * 0.2) : umbra(pamant, 0.88 + r() * 0.2)), 12);
  T.lemnLat = canvasTex((x, y, r) => umbra(hex(CULORI[5]), (x % 4 === 0 ? 0.75 : 1) * (0.9 + r() * 0.15)), 13);
  T.lemnSus = canvasTex((x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    return umbra(hex('#b08850'), Math.floor(d) % 3 === 0 ? 0.8 : 1);
  }, 14);
  T.scanduri = canvasTex((x, y, r) => umbra(hex(CULORI[7]), (y % 4 === 3 ? 0.7 : 1) * ((x + (y >> 2) * 5) % 8 === 0 ? 0.8 : 1) * (0.93 + r() * 0.1)), 15);
  T.caramida = canvasTex((x, y, r) => {
    const rand = y >> 2;
    const mortar = y % 4 === 3 || (x + (rand % 2) * 4) % 8 === 0;
    return mortar ? hex('#d9cfc0') : umbra(hex(CULORI[8]), 0.88 + r() * 0.2);
  }, 16);
  T.sticla = canvasTex((x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? [255, 255, 255, 230] : x + y === 9 || x + y === 11 ? [255, 255, 255, 160] : [190, 230, 255, 70]), 17);
  T.apa = canvasTex((x, y, r) => [...umbra(hex(CULORI[10]), 0.9 + r() * 0.15), 170], 18);
  T.frunze = canvasTex((x, y, r) => umbra(hex(CULORI[6]), r() < 0.18 ? 0.6 : 0.9 + r() * 0.2), 19);
  T.aur = canvasTex((x, y, r) => umbra(hex(CULORI[15]), (x + y) % 7 === 0 ? 1.25 : 0.9 + r() * 0.15), 20);
  T.diamant = canvasTex((x, y, r) => (r() < 0.08 ? [255, 255, 255] : umbra(hex(CULORI[16]), 0.85 + r() * 0.25)), 21);
  T.lampa = canvasTex((x, y) => (x === 0 || y === 0 || x === 15 || y === 15 ? hex('#a16207') : (x === 7 || x === 8 || y === 7 || y === 8) ? hex('#fff7d6') : hex(CULORI[17])), 22);
  // trambulina: sus o pânză albastră cu cerc alb, pe laturi rama cu arcul în zigzag
  T.trambSus = canvasTex((x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (x === 0 || y === 0 || x === 15 || y === 15) return hex('#f59e0b');
    return d > 4.5 && d < 6 ? [255, 255, 255] : umbra(hex(CULORI[18]), d < 3 ? 1.1 : 0.95);
  }, 23);
  T.trambLat = canvasTex((x, y) => {
    if (y < 3) return hex('#f59e0b');
    if (y > 12) return hex('#64748b');
    const z = Math.abs(((x + (y - 3) * 1.3) % 6) - 3);
    return z < 1 ? hex('#e2e8f0') : hex('#334155');
  }, 24);
  // ușa: scânduri verticale, o ferestruică sus și clanța
  T.usa = canvasTex((x, y, r) => {
    if (x === 0 || x === 15 || y === 0 || y === 15) return hex('#5b3a1e');
    if (y >= 2 && y <= 5 && x >= 4 && x <= 11) return x === 7 || x === 8 || y === 4 ? hex('#5b3a1e') : hex('#bfe6ff');
    if ((x === 11 || x === 12) && (y === 9 || y === 10)) return hex('#facc15');
    return umbra(hex(CULORI[19]), (x % 4 === 0 ? 0.8 : 1) * (0.92 + r() * 0.12));
  }, 25);
  // florile: o floare roz și una galbenă, pe fond transparent
  T.flori = canvasTex((x, y) => {
    const cap = (cx, cy, c) => {
      const d = Math.abs(x - cx) + Math.abs(y - cy);
      if (d === 0) return hex('#fde047');
      if (d <= 2) return hex(c);
      return null;
    };
    const a = cap(4, 4, '#f472b6') || cap(11, 6, '#f97316');
    if (a) return a;
    if ((x === 4 && y > 6) || (x === 11 && y > 8)) return hex('#15803d');
    if ((y === 11 && (x === 5 || x === 6)) || (y === 12 && (x === 10 || x === 9))) return hex('#22c55e');
    return [0, 0, 0, 0];
  }, 26);
  T.lana = (id) => canvasTex((x, y, r) => umbra(hex(CULORI[id]), ((x + y) % 4 === 0 ? 0.88 : 1) * (0.94 + r() * 0.1)), 30 + id);
  T.baza = baza;
  return T;
}

function materiale() {
  const T = texturi();
  const L = (map, extra = {}) => new THREE.MeshLambertMaterial({ map, ...extra });
  const M = {};
  M[1] = [L(T.iarbaLat), L(T.iarbaLat), L(T.iarbaSus), L(T.baza(2, 0.2)), L(T.iarbaLat), L(T.iarbaLat)];
  M[2] = L(T.baza(2, 0.22));
  M[3] = L(canvasTex((x, y, r) => umbra(hex(CULORI[3]), r() < 0.12 ? 0.75 : 0.92 + r() * 0.14), 33));
  M[4] = L(T.baza(4, 0.12));
  M[5] = [L(T.lemnLat), L(T.lemnLat), L(T.lemnSus), L(T.lemnSus), L(T.lemnLat), L(T.lemnLat)];
  M[6] = L(T.frunze);
  M[7] = L(T.scanduri);
  M[8] = L(T.caramida);
  M[9] = L(T.sticla, { transparent: true });
  M[10] = L(T.apa, { transparent: true, depthWrite: false });
  M[11] = L(T.baza(11, 0.06));
  M[12] = L(T.lana(12));
  M[13] = L(T.lana(13));
  M[14] = L(T.lana(14));
  M[15] = L(T.aur, { emissive: '#3a2a00' });
  M[16] = L(T.diamant, { emissive: '#06302e' });
  M[17] = new THREE.MeshBasicMaterial({ map: T.lampa });
  M[18] = [L(T.trambLat), L(T.trambLat), L(T.trambSus), L(T.trambLat), L(T.trambLat), L(T.trambLat)];
  M[19] = L(T.usa);
  M[20] = new THREE.MeshLambertMaterial({ map: T.flori, alphaTest: 0.5, side: THREE.DoubleSide });
  return M;
}

// ---------- iconițele din bara de jos: cubul desenat în 3D, cu textura lui (fața de sus și cele din lateral) ----------
const iconite = {};
function iconita(mat, id) {
  if (iconite[id]) return iconite[id];
  const m = mat[id];
  if (id === FLORI || id === USA) {
    // florile și ușa nu sunt cuburi: le desenăm drept, cu desenul lor
    const cv = document.createElement('canvas');
    cv.width = cv.height = 48;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    if (id === USA) g.drawImage(m.map.image, 12, 2, 24, 44);
    else g.drawImage(m.map.image, 4, 4, 40, 40);
    return (iconite[id] = cv.toDataURL());
  }
  const fata = (i) => (Array.isArray(m) ? m[i] : m).map?.image;
  const sus = fata(2);
  const lat = fata(0);
  const cv = document.createElement('canvas');
  cv.width = cv.height = 48;
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  // fața de sus (romb), stânga și dreapta; laturile puțin mai întunecate, ca să se vadă cubul
  const pune = (img, a, b2, c, d, e, f, umbra) => {
    g.setTransform(a, b2, c, d, e, f);
    if (img) g.drawImage(img, 0, 0, 16, 16);
    else (g.fillStyle = CULORI[id]), g.fillRect(0, 0, 16, 16);
    if (umbra) (g.fillStyle = `rgba(0,0,0,${umbra})`), g.fillRect(0, 0, 16, 16);
  };
  pune(lat, 20 / 16, 10 / 16, 0, 24 / 16, 4, 14, 0.18);
  pune(lat, 20 / 16, -10 / 16, 0, 24 / 16, 24, 24, 0.34);
  pune(sus, 20 / 16, -10 / 16, 20 / 16, 10 / 16, 4, 14, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  return (iconite[id] = cv.toDataURL());
}

/** Florile: două plăci încrucișate (ca un X văzut de sus), puse jos în celulă. */
function floriGeo() {
  const parti = [Math.PI / 4, -Math.PI / 4].map((r) => new THREE.PlaneGeometry(0.85, 0.85).rotateY(r).translate(0, -0.075, 0));
  const g = new THREE.BufferGeometry();
  for (const nume of ['position', 'normal', 'uv']) {
    const a = parti.map((p) => p.getAttribute(nume).array);
    const tot = new Float32Array(a[0].length + a[1].length);
    tot.set(a[0]);
    tot.set(a[1], a[0].length);
    g.setAttribute(nume, new THREE.BufferAttribute(tot, parti[0].getAttribute(nume).itemSize));
  }
  const n = parti[0].getAttribute('position').count;
  const i0 = [...parti[0].index.array];
  g.setIndex([...i0, ...i0.map((k) => k + n)]);
  return g;
}

// ---------- lumea ----------
// vederile din Explorează: cât de departe e camera în spatele copilului
const VEDERI = [
  { d: 0, n: '👁️ Ochii mei' },
  { d: 8, n: '🧍 Aproape' },
  { d: 15, n: '🏝️ Departe' },
];
const VEDERE_MAX = 22;

/** Un text (prenume, reacție) care stă mereu cu fața spre cameră. */
function textSprite(text, inaltime, faraFundal = false) {
  const cv = document.createElement('canvas');
  const g = cv.getContext('2d');
  const font = '600 44px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + 36;
  cv.width = w;
  cv.height = 64;
  g.font = font;
  if (!faraFundal) {
    g.fillStyle = '#ffffffe6';
    g.beginPath();
    g.roundRect(0, 4, w, 56, 28);
    g.fill();
  }
  g.fillStyle = '#1e293b';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, 34);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false }));
  sp.scale.set((inaltime * w) / 64, inaltime, 1);
  sp.renderOrder = 5;
  return sp;
}

export class Lume {
  /**
   * @param el container (poziționat relativ, umple ecranul)
   * @param o { marime:{X,Y,Z}, blocuri (base64), inventar, editabil, mod, eu (avatar), avatarSVG, salveaza(base64) -> Promise<{inventar}>, laSchimbare() }
   */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    const { X, Y, Z } = o.marime;
    Object.assign(this, { X, Y, Z });
    this.b = Uint8Array.from(atob(o.blocuri), (c) => c.charCodeAt(0));
    this.inv = { ...(o.inventar || {}) };
    this.unealta = 'sapa';
    this.fel = 'unu'; // cum pui: 'unu' (un cub), 'linie' (două atingeri: de la … până la), 'vopsea' (schimbi cubul atins)
    this.istoric = []; // pentru ↩️ Înapoi: ultimele schimbări (fiecare e o listă de { i, a: înainte, b: după })
    this.mod = o.mod || 'construieste';
    // pe insula ta (nu la vizită și nu în grup) ai și uneltele în plus
    this.singur = !!o.editabil && !o.trimiteCub;
    stiluri();

    // pe telefoanele slabe: fără netezirea marginilor dacă ecranul e deja dens
    this.renderer = new THREE.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2 });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.domElement.className = 'lume-canvas';
    el.append(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#9fd8ff');
    this.scene.fog = new THREE.Fog('#9fd8ff', 40, 110);
    this.hemi = new THREE.HemisphereLight('#ffffff', '#6b8a5a', 1.6);
    this.scene.add(this.hemi);
    const soare = new THREE.DirectionalLight('#fff3d6', 1.5);
    soare.position.set(30, 50, 20);
    this.scene.add(soare);
    this.soare = soare;
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.08, 300);

    // marea din jurul insulei
    const mare = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: '#3b82f6', transparent: true, opacity: 0.85 }));
    mare.rotation.x = -Math.PI / 2;
    mare.position.set(X / 2, 1.9, Z / 2);
    this.scene.add(mare);
    this.mare = mare;
    const fund = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: '#d8c98a' }));
    fund.rotation.x = -Math.PI / 2;
    fund.position.set(X / 2, 0.98, Z / 2);
    this.scene.add(fund);

    this.mat = materiale();
    this.geo = new THREE.BoxGeometry(1, 1, 1);
    // ușa: o placă subțire cu balamaua în stânga (x = 0), ca să se poată roti când se deschide
    this.geoUsa = new THREE.BoxGeometry(1, 1, 0.16).translate(0.5, 0, 0);
    this.geoFlori = floriGeo();
    this.grup = new THREE.Group();
    this.scene.add(this.grup);
    this.viata = new Viata(this);
    this.reconstruieste();

    // contur pentru cubul țintit (în modul Explorează)
    this.tinta = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)), new THREE.LineBasicMaterial({ color: '#111827' }));
    this.tinta.visible = false;
    this.scene.add(this.tinta);

    // camera de construcție
    this.orb = { teta: -Math.PI / 4, phi: 0.95, dist: 30 };
    // jucătorul
    this.p = { x: X / 2 - 2.5, y: this.varf(Math.floor(X / 2 - 2.5), Math.floor(Z / 2 + 2.5)) + 1, z: Z / 2 + 2.5, vy: 0, jos: false, yaw: -Math.PI / 4, pitch: -0.2 };
    this.taste = {};
    this.joy = { x: 0, y: 0 };
    // în Explorează: cât de departe stă camera în spatele copilului (0 = prin ochii lui)
    const salvat = Number(localStorage.getItem('je:lume-vedere'));
    this.vedere = Number.isFinite(salvat) && localStorage.getItem('je:lume-vedere') !== null ? Math.max(0, Math.min(VEDERE_MAX, salvat)) : VEDERI[1].d;
    this.camD = this.vedere;

    this.hud();
    this.evenimente();
    this.avatar();
    this.marime();
    this.prov = this.singur && o.date?.provocari ? new Provocari(this, o.date) : null;
    this.viata.porneste(o.date);
    this.deseneazaUnelte();
    this.setMod(this.mod);
    this.ultim = performance.now();
    const bucla = (t) => {
      if (this.oprit) return;
      this.raf = requestAnimationFrame(bucla);
      const dt = Math.min(0.05, (t - this.ultim) / 1000);
      this.ultim = t;
      this.pas(dt);
      // la rotirea telefonului „resize” poate veni înainte de noua așezare: verificăm la fiecare cadru
      if (this.el.clientWidth !== this.lw || this.el.clientHeight !== this.lh) this.marime();
      this.renderer.render(this.scene, this.camera);
    };
    this.raf = requestAnimationFrame(bucla);
  }

  // ---------- date ----------
  i(x, y, z) {
    return x + z * this.X + y * this.X * this.Z;
  }
  get(x, y, z) {
    if (x < 0 || z < 0 || x >= this.X || z >= this.Z || y >= this.Y) return 0;
    if (y < 0) return 3;
    return this.b[this.i(x, y, z)];
  }
  solid(x, y, z) {
    return !TRECI.has(this.get(x, y, z));
  }
  varf(x, z) {
    for (let y = this.Y - 1; y >= 0; y--) if (this.solid(x, y, z)) return y;
    return 0;
  }
  opac(v) {
    return !TRECI.has(v) && v !== STICLA;
  }

  reconstruieste() {
    for (const m of this.grup.children) m.dispose?.();
    this.grup.clear();
    const { X, Y, Z } = this;
    const pe = new Map();
    for (let y = 0; y < Y; y++)
      for (let z = 0; z < Z; z++)
        for (let x = 0; x < X; x++) {
          const v = this.b[this.i(x, y, z)];
          if (!v) continue;
          // cuburile acoperite din toate părțile nu se desenează
          const ascuns = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every(([a, b2, c]) => {
            const n = this.get(x + a, y + b2, z + c);
            return v === APA ? n === APA || this.opac(n) : this.opac(n);
          });
          if (ascuns && y > 0) continue;
          if (!pe.has(v)) pe.set(v, []);
          pe.get(v).push([x, y, z]);
        }
    const m4 = new THREE.Matrix4();
    this.usi = [];
    this.usiMesh = null;
    for (const [v, lista] of pe) {
      if (v === USA) {
        // ușa stă de-a lungul zidului din jurul ei; se rotește pe balama când treci pe lângă ea
        this.usi = lista.map(([x, y, z]) => ({ x, y, z, rot: this.opac(this.get(x, y, z - 1)) || this.opac(this.get(x, y, z + 1)) ? Math.PI / 2 : 0, d: 0, spre: 0 }));
        this.usiMesh = new THREE.InstancedMesh(this.geoUsa, this.mat[USA], lista.length);
        this.usi.forEach((u, k) => this.pozitieUsa(k));
        this.grup.add(this.usiMesh);
        continue;
      }
      const mesh = new THREE.InstancedMesh(v === FLORI ? this.geoFlori : this.geo, this.mat[v], lista.length);
      lista.forEach(([x, y, z], k) => {
        m4.makeTranslation(x + 0.5, y + (v === APA ? 0.45 : 0.5), z + 0.5);
        if (v === APA) m4.scale(new THREE.Vector3(1, 0.9, 1)).setPosition(x + 0.5, y + 0.45, z + 0.5);
        mesh.setMatrixAt(k, m4);
      });
      if (v === APA) mesh.renderOrder = 2;
      this.grup.add(mesh);
    }
    this.viata?.laReconstruire(pe.get(LAMPA) || []);
  }
  /** Rotește macheta (în Construiește) ca locul (x, z) să fie în fața copilului. */
  privesteSpre(x, z) {
    const dx = x - this.X / 2;
    const dz = z - this.Z / 2;
    if (Math.hypot(dx, dz) < 1.5) return;
    this.orbTinta = Math.atan2(dz, dx);
  }
  /** Matricea ușii k: închisă (d = 0) sau deschisă (d = 1, rotită pe balama). */
  pozitieUsa(k) {
    const u = this.usi[k];
    const m = new THREE.Matrix4().makeTranslation(u.x + 0.5, u.y + 0.5, u.z + 0.5);
    m.multiply(new THREE.Matrix4().makeRotationY(u.rot));
    m.multiply(new THREE.Matrix4().makeTranslation(-0.5, 0, 0));
    m.multiply(new THREE.Matrix4().makeRotationY(-u.d * Math.PI * 0.5));
    this.usiMesh.setMatrixAt(k, m);
    this.usiMesh.instanceMatrix.needsUpdate = true;
  }
  /** Ușile de lângă copil se deschid singure (în Explorează), celelalte se închid. */
  pasUsi(dt) {
    if (!this.usi?.length) return;
    const p = this.p;
    const ex = this.mod === 'exploreaza';
    this.usi.forEach((u, k) => {
      const aproape = ex && Math.hypot(p.x - (u.x + 0.5), p.z - (u.z + 0.5)) < 1.7 && p.y < u.y + 1.5 && p.y > u.y - 2;
      const spre = aproape ? 1 : 0;
      if (u.d === spre) return;
      u.d = spre > u.d ? Math.min(1, u.d + dt * 4) : Math.max(0, u.d - dt * 3);
      this.pozitieUsa(k);
    });
  }

  base64() {
    let s = '';
    for (let k = 0; k < this.b.length; k += 0x8000) s += String.fromCharCode.apply(null, this.b.subarray(k, k + 0x8000));
    return btoa(s);
  }

  // ---------- acțiuni ----------
  /** Raza prin grilă (DDA): primul cub lovit și celula goală dinaintea lui. */
  raza(o, d, max = 120) {
    let x = Math.floor(o.x);
    let y = Math.floor(o.y);
    let z = Math.floor(o.z);
    const sx = Math.sign(d.x);
    const sy = Math.sign(d.y);
    const sz = Math.sign(d.z);
    const urm = (p, s, c) => (s > 0 ? c + 1 - p : p - c);
    let tx = d.x ? urm(o.x, sx, x) / Math.abs(d.x) : Infinity;
    let ty = d.y ? urm(o.y, sy, y) / Math.abs(d.y) : Infinity;
    let tz = d.z ? urm(o.z, sz, z) / Math.abs(d.z) : Infinity;
    const dx = d.x ? 1 / Math.abs(d.x) : Infinity;
    const dy = d.y ? 1 / Math.abs(d.y) : Infinity;
    const dz = d.z ? 1 / Math.abs(d.z) : Infinity;
    let prev = null;
    let t = 0;
    while (t <= max) {
      if (x >= 0 && z >= 0 && x < this.X && z < this.Z && y >= 0 && y < this.Y && this.b[this.i(x, y, z)]) return { x, y, z, prev };
      prev = { x, y, z };
      if (tx < ty && tx < tz) {
        x += sx;
        t = tx;
        tx += dx;
      } else if (ty < tz) {
        y += sy;
        t = ty;
        ty += dy;
      } else {
        z += sz;
        t = tz;
        tz += dz;
      }
    }
    return null;
  }

  actioneaza(hit) {
    if (!hit || !this.o.editabil) return;
    if (this.singur && this.fel === 'linie') return this.linie(hit);
    if (this.singur && this.fel === 'vopsea') return this.vopseste(hit);
    let schimbat = null; // pentru jocul în grup: { x, y, z, v }
    if (this.unealta === 'sapa') {
      if (hit.y === 0) return this.mesaj('Stratul de jos nu se sapă. 🪨');
      const nu = this.o.poateSapa?.(this.i(hit.x, hit.y, hit.z));
      if (nu) return this.mesaj(nu);
      const v = this.b[this.i(hit.x, hit.y, hit.z)];
      this.b[this.i(hit.x, hit.y, hit.z)] = 0;
      this.inv[v] = (this.inv[v] || 0) + 1;
      schimbat = { x: hit.x, y: hit.y, z: hit.z, v: 0, a: v };
    } else {
      const v = Number(this.unealta);
      const c = hit.prev;
      if (!c || c.x < 0 || c.z < 0 || c.x >= this.X || c.z >= this.Z || c.y < 1 || c.y >= this.Y) return;
      if (!(this.inv[v] > 0)) return this.mesaj('Nu mai ai cuburi de felul ăsta. Mergi la ⛏️ Mină!'), this.o.faraCuburi?.(this.cuburi());
      if (this.mod === 'exploreaza' && !TRECI.has(v) && this.atingeJucator(c)) return;
      if (v === FLORI && !this.solid(c.x, c.y - 1, c.z)) return this.mesaj('🌸 Florile se pun pe pământ, pe iarbă sau pe un cub.');
      this.b[this.i(c.x, c.y, c.z)] = v;
      this.inv[v]--;
      if (!this.inv[v]) delete this.inv[v];
      schimbat = { x: c.x, y: c.y, z: c.z, v, a: 0 };
    }
    this.dupaSchimbare([schimbat]);
  }
  /** După ce s-au schimbat cuburi (de copil): desenăm, salvăm, ținem minte pentru ↩️ Înapoi, verificăm planul și comoara. */
  dupaSchimbare(lista, { faraIstoric = false } = {}) {
    if (!lista.length) return;
    this.reconstruieste();
    this.deseneazaBara();
    // în grup, fiecare cub pleacă imediat la server (care îl verifică și îl arată tuturor)
    if (this.o.trimiteCub) for (const { x, y, z, v } of lista) this.o.trimiteCub({ x, y, z, v });
    else this.salveazaCurand();
    if (this.singur && !faraIstoric) {
      this.istoric.push(lista.map(({ x, y, z, v, a }) => ({ i: this.i(x, y, z), a, b: v })));
      if (this.istoric.length > 40) this.istoric.shift();
    }
    this.deseneazaUnelte?.();
    const ultim = lista[lista.length - 1];
    ton(ultim.v ? 520 : 200, 0.07, 0, 0.07, ultim.v ? 'sine' : 'square', ultim.v ? 900 : 120);
    this.o.laInventar?.(this.cuburi());
    this.prov?.laSchimbare();
    for (const c of lista) if (!c.v) this.viata.sapat(c.x, c.y, c.z);
  }
  /** 📏 Linie: prima atingere alege de unde, a doua până unde (drept, pe o singură direcție). */
  linie(hit) {
    const sapa = this.unealta === 'sapa';
    const c = sapa ? { x: hit.x, y: hit.y, z: hit.z } : hit.prev;
    if (!c || c.x < 0 || c.z < 0 || c.x >= this.X || c.z >= this.Z || c.y < 1 || c.y >= this.Y) return;
    if (!this.linieStart) {
      this.linieStart = c;
      this.marcaj.position.set(c.x + 0.5, c.y + 0.5, c.z + 0.5);
      this.marcaj.visible = true;
      return this.mesaj(sapa ? '📏 Acum atinge unde se termină șanțul.' : '📏 Acum atinge unde se termină linia.');
    }
    const s0 = this.linieStart;
    this.linieStart = null;
    this.marcaj.visible = false;
    const d = { x: c.x - s0.x, y: c.y - s0.y, z: c.z - s0.z };
    const ax = ['x', 'y', 'z'].reduce((m, k) => (Math.abs(d[k]) > Math.abs(d[m]) ? k : m), 'x');
    const n = Math.min(12, Math.abs(d[ax]));
    const pas = Math.sign(d[ax]) || 1;
    const lista = [];
    let lipsa = false;
    const v = Number(this.unealta);
    for (let k = 0; k <= n; k++) {
      const q = { ...s0, [ax]: s0[ax] + k * pas };
      if (q.y < 1 || q.y >= this.Y) continue;
      const i = this.i(q.x, q.y, q.z);
      const cur = this.b[i];
      if (sapa) {
        if (!cur) continue;
        this.b[i] = 0;
        this.inv[cur] = (this.inv[cur] || 0) + 1;
        lista.push({ ...q, v: 0, a: cur });
      } else {
        if (cur && cur !== APA) continue;
        if (!(this.inv[v] > 0)) {
          lipsa = true;
          break;
        }
        if (this.mod === 'exploreaza' && !TRECI.has(v) && this.atingeJucator(q)) continue;
        if (cur === APA) this.inv[APA] = (this.inv[APA] || 0) + 1;
        this.b[i] = v;
        this.inv[v]--;
        if (!this.inv[v]) delete this.inv[v];
        lista.push({ ...q, v, a: cur });
      }
    }
    if (lipsa) this.mesaj('Nu ai destule cuburi pentru toată linia. Mergi la ⛏️ Mină!');
    else if (lista.length > 1) this.mesaj(sapa ? `📏 Ai săpat ${lista.length} cuburi deodată!` : `📏 Ai pus ${lista.length} cuburi deodată!`);
    this.dupaSchimbare(lista);
  }
  /** 🖌️ Vopsește: cubul atins devine cubul ales jos (cel vechi se întoarce la tine). */
  vopseste(hit) {
    const v = Number(this.unealta);
    if (this.unealta === 'sapa') return this.mesaj('🖌️ Alege jos cubul cu care vopsești.');
    if (hit.y === 0) return this.mesaj('Stratul de jos nu se vopsește. 🪨');
    const i = this.i(hit.x, hit.y, hit.z);
    const cur = this.b[i];
    if (cur === v) return;
    if (!(this.inv[v] > 0)) return this.mesaj('Nu mai ai cuburi de felul ăsta. Mergi la ⛏️ Mină!');
    this.b[i] = v;
    this.inv[v]--;
    if (!this.inv[v]) delete this.inv[v];
    this.inv[cur] = (this.inv[cur] || 0) + 1;
    this.dupaSchimbare([{ x: hit.x, y: hit.y, z: hit.z, v, a: cur }]);
  }
  /** ↩️ Înapoi: desface ultima schimbare (cuburile se întorc la tine sau înapoi pe insulă). */
  inapoi() {
    const ultima = this.istoric.pop();
    if (!ultima) return this.mesaj('Nu mai e nimic de dat înapoi.');
    // de ce cuburi e nevoie ca să punem înapoi ce era (cele săpate)
    const trebuie = {};
    for (const { a, b } of ultima) if (a && a !== b) trebuie[a] = (trebuie[a] || 0) + 1 - (b === a ? 1 : 0);
    const dau = {};
    for (const { b } of ultima) if (b) dau[b] = (dau[b] || 0) + 1;
    for (const [t, n] of Object.entries(trebuie)) if ((this.inv[t] || 0) + (dau[t] || 0) < n) {
      this.deseneazaUnelte?.();
      return this.mesaj('Ai folosit deja cuburile acelea, nu le mai pot pune înapoi.');
    }
    const lista = [];
    for (const { i, a, b } of [...ultima].reverse()) {
      if (this.b[i] !== b) continue; // între timp s-a schimbat altfel
      if (b) this.inv[b] = (this.inv[b] || 0) + 1;
      if (a) {
        this.inv[a]--;
        if (!this.inv[a]) delete this.inv[a];
      }
      this.b[i] = a;
      const y = Math.floor(i / (this.X * this.Z));
      const r = i % (this.X * this.Z);
      lista.push({ x: r % this.X, y, z: Math.floor(r / this.X), v: a, a: b });
    }
    this.mesaj('↩️ Gata, am dat înapoi.');
    this.dupaSchimbare(lista, { faraIstoric: true });
  }
  atingeJucator(c) {
    const p = this.p;
    return c.x + 1 > p.x - 0.3 && c.x < p.x + 0.3 && c.z + 1 > p.z - 0.3 && c.z < p.z + 0.3 && c.y + 1 > p.y && c.y < p.y + 1.75;
  }
  salveazaCurand() {
    clearTimeout(this.tSalv);
    this.stare('💾 …');
    this.tSalv = setTimeout(async () => {
      this.tSalv = null;
      try {
        const r = await this.o.salveaza(this.base64());
        if (r?.inventar) {
          this.inv = r.inventar;
          this.deseneazaBara();
        }
        this.stare('✓ Salvat');
      } catch (e) {
        this.stare('');
        this.mesaj(e.message);
      }
    }, 1200);
  }
  setInventar(inv) {
    this.inv = { ...inv };
    this.deseneazaBara();
  }
  /** Câte cuburi mai are copilul (de orice fel). */
  cuburi() {
    return Object.values(this.inv || {}).reduce((a, n) => a + (n > 0 ? n : 0), 0);
  }

  // ---------- interfața de peste joc ----------
  hud() {
    const div = (cls, html = '') => {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html;
      this.el.append(d);
      return d;
    };
    this.bara = div('lume-bara');
    this.eticheta = div('lume-stare');
    this.mesajEl = div('lume-mesaj');
    this.cruce = div('lume-cruce', '+');
    this.joyEl = div('lume-joy', '<div class="lume-joy-b"></div>');
    this.sari = div('lume-sari', '⤒');
    this.vedereBtn = div('lume-vedere');
    this.vedereBtn.setAttribute('role', 'button');
    this.vedereBtn.title = 'Schimbă cum vezi: prin ochii tăi, de aproape sau de departe';
    this.deseneazaVedere();
    this.ajutor = div('lume-ajutor');
    if (!this.o.editabil) this.bara.style.display = 'none';
    this.deseneazaBara();
    // uneltele din stânga: provocări, înapoi, linie, vopsește, zi/noapte, poză
    this.unelte = div('lume-unelte');
    this.unelte.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.deseneazaUnelte();
    // de unde începe linia (📏): un contur galben
    this.marcaj = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.04, 1.04, 1.04)), new THREE.LineBasicMaterial({ color: '#facc15' }));
    this.marcaj.visible = false;
    this.scene.add(this.marcaj);
  }
  deseneazaUnelte() {
    if (!this.unelte) return;
    const b = (ic, t, titlu, onclick, { ales = false, oprit = false, cls = '' } = {}) => {
      const x = document.createElement('button');
      x.className = `lume-unealta ${ales ? 'ales' : ''} ${cls}`;
      x.title = titlu;
      x.disabled = oprit;
      x.innerHTML = `<span class="ic">${ic}</span><small>${t}</small>`;
      x.onclick = (e) => {
        e.stopPropagation();
        onclick();
      };
      return x;
    };
    const fel = (f, nume, ajutor) => {
      this.fel = this.fel === f ? 'unu' : f;
      this.linieStart = null;
      if (this.marcaj) this.marcaj.visible = false;
      this.deseneazaUnelte();
      this.mesaj(this.fel === f ? ajutor : '👆 Acum pui sau sapi câte un cub.');
      if (this.fel === f) this.o.laAlegere?.(nume);
    };
    const lista = [];
    if (this.prov) lista.push(b('📜', 'Provocări', 'Provocări de construcție', () => this.prov.deschide(), { cls: 'prov' }));
    if (this.singur) {
      lista.push(b('↩️', 'Înapoi', 'Dă înapoi ultima schimbare', () => this.inapoi(), { oprit: !this.istoric.length }));
      lista.push(b('📏', 'Linie', 'Pune sau sapă o linie de cuburi deodată', () => fel('linie', 'Linie', '📏 Atinge unde începe linia, apoi unde se termină.'), { ales: this.fel === 'linie' }));
      lista.push(b('🖌️', 'Vopsește', 'Schimbă un cub cu cubul ales jos', () => fel('vopsea', 'Vopsește', '🖌️ Alege jos un cub, apoi atinge cubul pe care îl schimbi.'), { ales: this.fel === 'vopsea' }));
    }
    const noapte = this.viata?.eNoapte();
    lista.push(b(noapte ? '☀️' : '🌙', noapte ? 'Zi' : 'Noapte', noapte ? 'Fă zi' : 'Fă noapte', () => this.viata.schimbaZiua()));
    lista.push(b('📸', 'Poză', 'Fă o poză insulei', () => this.poza()));
    if (this.viata?.pastila && !this.viata.com?.gasita) lista.push(this.viata.pastila);
    this.unelte.replaceChildren(...lista);
  }
  /** 📸 O poză a insulei, așa cum se vede acum (se poate păstra pe telefon). */
  poza() {
    this.renderer.render(this.scene, this.camera);
    const url = this.renderer.domElement.toDataURL('image/jpeg', 0.88);
    ton(1200, 0.05, 0, 0.12, 'square');
    ton(800, 0.08, 0.06, 0.1, 'square');
    const strat = document.createElement('div');
    strat.className = 'lume-poza';
    strat.innerHTML = `<div class="lume-poza-c"><div class="blitz"></div><img alt="Insula mea" src="${url}"><div class="rand"><a class="btn-mare" download="insula-mea.jpg" href="${url}">💾 Păstrează poza</a><button class="f-btn alb">Închide</button></div></div>`;
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    strat.querySelector('button').onclick = () => strat.remove();
    this.el.append(strat);
    this.o.laAlegere?.('Ce insulă frumoasă!');
  }
  /** Butonul de vedere arată vederea în care ești acum. */
  deseneazaVedere() {
    const v = VEDERI.reduce((a, b) => (Math.abs(b.d - this.vedere) < Math.abs(a.d - this.vedere) ? b : a));
    this.vedereBtn.textContent = v.n;
  }
  /** Trece la vederea următoare: ochii mei → aproape → departe → ochii mei. */
  urmatoareaVedere() {
    const i = VEDERI.findIndex((v) => v.d > this.vedere + 0.5);
    this.setVedere(i < 0 ? 0 : VEDERI[i].d);
    this.mesaj(this.vedere === 0 ? '👁️ Vezi prin ochii tăi.' : this.vedere < 7 ? '🧍 Te vezi din spate.' : '🏝️ Vezi insula de departe.');
  }
  setVedere(d) {
    this.vedere = Math.max(0, Math.min(VEDERE_MAX, d));
    if (this.vedere < 1) this.vedere = 0;
    try {
      localStorage.setItem('je:lume-vedere', String(Math.round(this.vedere * 10) / 10));
    } catch {
      /* fără stocare: doar nu ținem minte */
    }
    this.deseneazaVedere();
  }
  deseneazaBara() {
    if (!this.o.editabil) return;
    const tipuri = Object.keys(this.inv).map(Number).filter((k) => this.inv[k] > 0).sort((a, b) => a - b);
    if (this.unealta !== 'sapa' && !tipuri.includes(Number(this.unealta))) this.unealta = 'sapa';
    const nume = Object.fromEntries((this.o.tipuri || []).map((t) => [t.id, t.nume]));
    this.bara.replaceChildren();
    const btn = (cheie, continut, titlu) => {
      const b = document.createElement('button');
      b.className = `lume-slot ${String(this.unealta) === String(cheie) ? 'ales' : ''}`;
      b.title = titlu;
      b.innerHTML = continut;
      b.onclick = (e) => {
        e.stopPropagation();
        this.unealta = cheie;
        this.deseneazaBara();
        // copilul află ce a ales: scris pe ecran și spus de Kooli
        if (cheie === 'sapa') this.mesaj('⛏️ Sapă: atinge un cub ca să-l iei înapoi.');
        else this.mesaj(`${titlu}: ai ${this.inv[cheie]} ${this.inv[cheie] === 1 ? 'cub' : 'cuburi'}`);
        this.o.laAlegere?.(cheie === 'sapa' ? 'Sapă' : titlu);
      };
      this.bara.append(b);
    };
    btn('sapa', '<span class="ic">⛏️</span><small>Sapă</small>', 'Sapă');
    for (const t of tipuri) btn(t, `<img class="cub" src="${iconita(this.mat, t)}" alt=""><small class="n">${nume[t] || ''}</small><b class="nr">${this.inv[t]}</b>`, nume[t] || '');
    if (!tipuri.length) {
      const s = document.createElement('div');
      s.className = 'lume-gol';
      s.textContent = 'Nu ai cuburi. Mergi la ⛏️ Mină!';
      this.bara.append(s);
    }
  }
  stare(t) {
    this.eticheta.textContent = t;
  }
  mesaj(t) {
    this.mesajEl.textContent = t;
    this.mesajEl.classList.add('vizibil');
    clearTimeout(this.tMesaj);
    this.tMesaj = setTimeout(() => this.mesajEl.classList.remove('vizibil'), 2600);
  }

  setMod(m) {
    this.mod = m;
    const ex = m === 'exploreaza';
    this.cruce.style.display = ex ? '' : 'none';
    this.joyEl.style.display = ex ? '' : 'none';
    this.sari.style.display = ex ? '' : 'none';
    this.vedereBtn.style.display = ex ? '' : 'none';
    // în Explorează vedem mai larg (pe telefonul ținut în picioare, ecranul e îngust)
    this.camera.fov = ex ? 72 : 55;
    this.camera.updateProjectionMatrix();
    this.tinta.visible = false;
    if (this.sprite) this.sprite.visible = !ex || this.camD > 0.8;
    if (this.animal) this.animal.visible = !ex || this.camD > 0.8;
    this.ajutor.textContent = ex
      ? (matchMedia('(pointer: coarse)').matches ? 'Mergi cu joystick-ul. Trage cu degetul ca să te uiți în jur, ciupește ca să vezi mai departe. Atinge ecranul ca să sapi sau să pui un cub acolo unde e ținta.' : 'Mergi cu W A S D sau săgețile, sari cu Space. Trage cu mouse-ul ca să te uiți în jur, rotița sau tasta V schimbă cât de departe vezi. Dă clic ca să sapi sau să pui un cub acolo unde e ținta.')
      : 'Trage cu degetul ca să rotești insula, ciupește ca să o apropii. Alege jos un cub și atinge insula ca să-l pui.';
    this.ajutor.classList.add('vizibil');
    clearTimeout(this.tAj);
    this.tAj = setTimeout(() => this.ajutor.classList.remove('vizibil'), 5000);
    if (ex) {
      const p = this.p;
      if (this.solid(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z)) || this.solid(Math.floor(p.x), Math.floor(p.y + 1), Math.floor(p.z))) p.y = this.varf(Math.floor(p.x), Math.floor(p.z)) + 1;
    }
  }

  // ---------- avatarul copilului (în modul Construiește stă pe insulă), cu animăluțul lui ----------
  avatar() {
    if (this.o.animal) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 128;
      const g = cv.getContext('2d');
      g.font = '100px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(this.o.animal, 64, 72);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      this.animal = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
      this.animal.scale.set(1, 1, 1);
      this.scene.add(this.animal);
    }
    if (!this.o.avatarSVG) return;
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = 240;
      cv.height = 280;
      cv.getContext('2d').drawImage(img, 0, 0, 240, 280);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      this.sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
      this.sprite.scale.set(1.6, 1.87, 1);
      this.sprite.visible = this.mod !== 'exploreaza' || this.camD > 0.8;
      this.scene.add(this.sprite);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.o.avatarSVG)}`;
  }

  // ---------- control ----------
  evenimente() {
    const cv = this.renderer.domElement;
    const pointeri = new Map();
    let start = null;
    let mutat = false;
    let ciupit = 0;
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      cv.setPointerCapture(e.pointerId);
      pointeri.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeri.size === 1) {
        start = { x: e.clientX, y: e.clientY, buton: e.button };
        mutat = false;
      }
      if (pointeri.size === 2) {
        const [a, b] = [...pointeri.values()];
        ciupit = Math.hypot(a.x - b.x, a.y - b.y);
        mutat = true;
      }
    });
    cv.addEventListener('pointermove', (e) => {
      const p = pointeri.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (pointeri.size === 2) {
        const [a, b] = [...pointeri.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.mod === 'construieste' && ciupit) this.orb.dist = Math.max(8, Math.min(60, this.orb.dist * (ciupit / d)));
        else if (ciupit) this.setVedere((this.vedere || 0.9) * (ciupit / d) + (ciupit - d) * 0.02);
        ciupit = d;
        return;
      }
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) mutat = true;
      if (!mutat) return;
      if (this.mod === 'construieste') {
        this.orbTinta = null;
        this.orb.teta -= dx * 0.008;
        this.orb.phi = Math.max(0.25, Math.min(1.45, this.orb.phi - dy * 0.006));
      } else {
        this.p.yaw -= dx * 0.006;
        this.p.pitch = Math.max(-1.45, Math.min(1.45, this.p.pitch - dy * 0.006));
      }
    });
    const sus = (e) => {
      if (!pointeri.has(e.pointerId)) return;
      pointeri.delete(e.pointerId);
      if (pointeri.size === 0 && start && !mutat) this.atingere(e.clientX, e.clientY, start.buton);
      if (pointeri.size === 0) start = null;
    };
    cv.addEventListener('pointerup', sus);
    cv.addEventListener('pointercancel', (e) => pointeri.delete(e.pointerId));
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.mod === 'construieste') this.orb.dist = Math.max(8, Math.min(60, this.orb.dist * (1 + Math.sign(e.deltaY) * 0.1)));
      else this.setVedere(this.vedere + Math.sign(e.deltaY) * 1);
    }, { passive: false });
    this.vedereBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.vedereBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.urmatoareaVedere();
    });

    // joystick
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
    const joyGata = () => {
      joyId = null;
      this.joy = { x: 0, y: 0 };
      buton.style.transform = '';
    };
    baza.addEventListener('pointerup', joyGata);
    baza.addEventListener('pointercancel', joyGata);
    this.sari.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.saritura();
    });

    this.tasta = (e) => {
      if (e.target.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      this.taste[k] = e.type === 'keydown';
      if (e.type === 'keydown' && k === 'v' && this.mod === 'exploreaza') this.urmatoareaVedere();
      if (e.type === 'keydown' && k === ' ' && this.mod === 'exploreaza') {
        e.preventDefault();
        this.saritura();
      }
    };
    window.addEventListener('keydown', this.tasta);
    window.addEventListener('keyup', this.tasta);
    this.redim = () => this.marime();
    window.addEventListener('resize', this.redim);
  }

  atingere(cx, cy, buton) {
    // un animăluț atins (înaintea cuburilor): sare și te urmează puțin
    const r0 = this.renderer.domElement.getBoundingClientRect();
    const rc0 = new THREE.Raycaster();
    rc0.setFromCamera(this.mod === 'exploreaza' ? new THREE.Vector2(0, 0) : new THREE.Vector2(((cx - r0.left) / r0.width) * 2 - 1, -((cy - r0.top) / r0.height) * 2 + 1), this.camera);
    if (this.viata.atinge(rc0)) return;
    if (!this.o.editabil) return;
    const fost = this.unealta;
    if (buton === 2) this.unealta = 'sapa';
    let o;
    let d;
    if (this.mod === 'exploreaza') {
      o = this.camera.position.clone();
      d = new THREE.Vector3();
      this.camera.getWorldDirection(d); // ținta (+) e mereu în mijlocul ecranului
      const hit = this.raza(o, d, 6 + this.camD);
      this.actioneaza(hit);
    } else {
      const r = this.renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
      const rc = new THREE.Raycaster();
      rc.setFromCamera(ndc, this.camera);
      this.actioneaza(this.raza(rc.ray.origin, rc.ray.direction));
    }
    if (buton === 2) this.unealta = fost;
  }

  saritura() {
    const p = this.p;
    const inApa = this.get(Math.floor(p.x), Math.floor(p.y + 0.5), Math.floor(p.z)) === APA;
    if (p.jos || inApa) {
      p.vy = inApa ? 5 : 8.2;
      p.jos = false;
    }
  }

  ciocnire(x, y, z) {
    const r = 0.3;
    for (let bx = Math.floor(x - r); bx <= Math.floor(x + r); bx++)
      for (let by = Math.floor(y); by <= Math.floor(y + 1.7); by++)
        for (let bz = Math.floor(z - r); bz <= Math.floor(z + r); bz++) if (this.solid(bx, by, bz)) return true;
    return false;
  }

  pas(dt) {
    this.pasJucatori(dt);
    this.pasUsi(dt);
    this.viata.pas(dt);
    this.prov?.pas(dt);
    if (this.mod === 'construieste') {
      // după ce apare un plan, macheta se rotește singură spre el
      if (this.orbTinta != null) {
        let dif = this.orbTinta - this.orb.teta;
        while (dif > Math.PI) dif -= Math.PI * 2;
        while (dif < -Math.PI) dif += Math.PI * 2;
        this.orb.teta += dif * Math.min(1, dt * 3);
        this.orb.phi += (0.85 - this.orb.phi) * Math.min(1, dt * 3);
        if (Math.abs(dif) < 0.01) this.orbTinta = null;
      }
      const { teta, phi, dist } = this.orb;
      const c = new THREE.Vector3(this.X / 2, 3, this.Z / 2);
      this.camera.position.set(c.x + dist * Math.sin(phi) * Math.cos(teta), c.y + dist * Math.cos(phi), c.z + dist * Math.sin(phi) * Math.sin(teta));
      this.camera.lookAt(c);
      if (this.sprite) {
        const x = Math.floor(this.p.x);
        const z = Math.floor(this.p.z);
        this.sprite.position.set(x + 0.5, this.varf(x, z) + 1 + 0.93, z + 0.5);
      }
      if (this.animal) {
        const x = Math.floor(this.p.x) + 1;
        const z = Math.floor(this.p.z);
        this.animal.visible = true;
        this.animal.position.set(x + 0.5, this.varf(x, z) + 1 + 0.5 + Math.abs(Math.sin(performance.now() / 300)) * 0.25, z + 0.5);
      }
      return;
    }
    const p = this.p;
    // mișcare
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
    const inApa = this.get(Math.floor(p.x), Math.floor(p.y + 0.5), Math.floor(p.z)) === APA;
    const v = (inApa ? 2.6 : 4.6) * dt;
    const mx = (fx * -Math.sin(p.yaw) + sx * Math.cos(p.yaw)) * v;
    const mz = (fx * -Math.cos(p.yaw) - sx * Math.sin(p.yaw)) * v;
    const margine = (a, max) => Math.max(0.31, Math.min(max - 0.31, a));
    const pasi = (ax, val) => {
      const nx = ax === 'x' ? margine(p.x + val, this.X) : p.x;
      const nz = ax === 'z' ? margine(p.z + val, this.Z) : p.z;
      if (!this.ciocnire(nx, p.y, nz)) {
        p.x = nx;
        p.z = nz;
      } else if (p.jos && !this.ciocnire(nx, p.y + 1.05, nz) && !this.ciocnire(p.x, p.y + 1.05, p.z)) {
        p.vy = 7.2; // sare singur peste un cub
        p.jos = false;
      }
    };
    if (mx) pasi('x', mx);
    if (mz) pasi('z', mz);
    // gravitație
    p.vy -= (inApa ? 9 : 24) * dt;
    if (inApa) p.vy = Math.max(p.vy, -2.5);
    const ny = p.y + p.vy * dt;
    if (this.ciocnire(p.x, ny, p.z)) {
      const cadere = p.vy;
      if (p.vy < 0) {
        p.y = Math.floor(ny) + 1;
        p.jos = true;
      }
      p.vy = 0;
      // 🤸 trambulina te aruncă sus (cam 4 cuburi)
      if (cadere < 0 && this.get(Math.floor(p.x), p.y - 1, Math.floor(p.z)) === TRAMBULINA) {
        p.vy = 13.5;
        p.jos = false;
        ton(220, 0.25, 0, 0.12, 'sine', 660);
      }
    } else {
      p.y = ny;
      p.jos = false;
    }
    if (p.y < -4) {
      p.x = this.X / 2;
      p.z = this.Z / 2;
      p.y = this.varf(Math.floor(p.x), Math.floor(p.z)) + 1;
      p.vy = 0;
    }
    const dir = new THREE.Vector3(-Math.sin(p.yaw) * Math.cos(p.pitch), Math.sin(p.pitch), -Math.cos(p.yaw) * Math.cos(p.pitch));
    // camera: prin ochii copilului sau în spatele lui (puțin mai sus), fără să intre în cuburi
    const cap = new THREE.Vector3(p.x, p.y + 1.55, p.z);
    this.camD += (this.vedere - this.camD) * Math.min(1, dt * 8);
    let d = this.camD < 0.05 ? 0 : this.camD;
    // dacă în spate sunt cuburi, camera urcă peste ele în loc să se lipească de copil
    let inapoi = dir.clone().negate().add(new THREE.Vector3(0, 0.2, 0)).normalize();
    if (d > 0) {
      let cel = 0;
      for (const sus of [0.2, 0.7, 1.4, 3]) {
        const v = dir.clone().negate().add(new THREE.Vector3(0, sus, 0)).normalize();
        let k = 0.25;
        for (; k <= d; k += 0.2) {
          const q = cap.clone().addScaledVector(v, k);
          if (this.solid(Math.floor(q.x), Math.floor(q.y), Math.floor(q.z))) break;
        }
        const ajunge = Math.min(d, Math.max(0, k - 0.45));
        if (ajunge > cel + 0.5) {
          cel = ajunge;
          inapoi = v;
        }
        if (ajunge >= d) break;
      }
      d = cel;
    }
    this.camera.position.copy(cap).addScaledVector(inapoi, d);
    // de aproape sau de departe, camera se uită la copil și puțin în fața lui: el stă în mijlocul ecranului, ceva mai jos
    // pe ecranul culcat jos e bara de cuburi: acolo copilul urcă puțin mai sus pe ecran
    const jos = this.camera.aspect > 1.3 ? d * 0.1 : 0;
    const priveste = d > 0 ? cap.clone().add(new THREE.Vector3(0, -0.3 - jos, 0)).addScaledVector(dir, 1) : cap.clone().add(dir);
    this.camera.lookAt(priveste);
    this.raza3 = priveste.clone().sub(this.camera.position).normalize();
    const vadCopilul = d > 0.8;
    if (this.sprite) {
      this.sprite.visible = vadCopilul;
      this.sprite.position.set(p.x, p.y + 0.93, p.z);
    }
    if (this.animal) {
      this.animal.visible = vadCopilul;
      this.animal.position.set(p.x + Math.cos(p.yaw) * 0.9, p.y + 0.5 + Math.abs(Math.sin(performance.now() / 300)) * 0.2, p.z - Math.sin(p.yaw) * 0.9);
    }
    const hit = this.o.editabil ? this.raza(this.camera.position, this.raza3, 6 + d) : null;
    this.tinta.visible = !!hit;
    if (hit) this.tinta.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
  }

  // ---------- 👫 în grup: ceilalți copii și cuburile lor ----------
  /** Un cub schimbat de altcineva (sau corectat de server). */
  aplicaCub(i, v) {
    if (i < 0 || i >= this.b.length || this.b[i] === v) return;
    this.b[i] = v;
    this.deRefacut = true; // se redesenează o singură dată pe cadru, oricâte cuburi vin
  }
  /** Toată insula, din nou (după o reconectare). */
  seteazaBlocuri(base64) {
    this.b = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    this.deRefacut = true;
  }
  /** Unde e copilul acum (pentru prieteni). */
  pozitia() {
    const p = this.p;
    if (this.mod === 'construieste') {
      const x = Math.floor(p.x);
      const z = Math.floor(p.z);
      return { x: x + 0.5, y: this.varf(x, z) + 1, z: z + 0.5, yaw: p.yaw };
    }
    return { x: p.x, y: p.y, z: p.z, yaw: p.yaw };
  }
  /** Un prieten intră: avatarul lui, cu prenumele deasupra. */
  jucator(id, { nume, avatarSVG, emoji } = {}) {
    if (!this.altii) this.altii = new Map();
    if (this.altii.has(id)) return;
    const j = { grup: new THREE.Group(), poz: null, tinta: null };
    j.grup.visible = false;
    this.scene.add(j.grup);
    this.altii.set(id, j);
    const eticheta = textSprite(nume || '', 0.42);
    eticheta.position.y = 2.15;
    j.grup.add(eticheta);
    if (avatarSVG) {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas');
        cv.width = 240;
        cv.height = 280;
        cv.getContext('2d').drawImage(img, 0, 0, 240, 280);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
        sp.scale.set(1.6, 1.87, 1);
        sp.position.y = 0.93;
        j.grup.add(sp);
      };
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(avatarSVG)}`;
    } else {
      const sp = textSprite(emoji || '🙂', 1.4, true);
      sp.position.y = 0.8;
      j.grup.add(sp);
    }
  }
  scoateJucator(id) {
    const j = this.altii?.get(id);
    if (!j) return;
    this.scene.remove(j.grup);
    this.altii.delete(id);
  }
  mutaJucator(id, x, y, z, yaw) {
    const j = this.altii?.get(id);
    if (!j) return;
    j.tinta = { x, y, z, yaw };
    if (!j.poz) j.poz = { ...j.tinta };
    j.grup.visible = true;
  }
  /** O reacție deasupra prietenului, câteva secunde. */
  reactieJucator(id, text) {
    const j = this.altii?.get(id);
    if (!j) return;
    if (j.reactie) j.grup.remove(j.reactie);
    j.reactie = textSprite(text, 0.6);
    j.reactie.position.y = 2.75;
    j.grup.add(j.reactie);
    clearTimeout(j.tReactie);
    j.tReactie = setTimeout(() => j.reactie && (j.grup.remove(j.reactie), (j.reactie = null)), 3500);
  }
  pasJucatori(dt) {
    if (this.deRefacut) {
      this.deRefacut = false;
      this.reconstruieste();
    }
    if (!this.altii) return;
    const k = Math.min(1, dt * 10);
    for (const j of this.altii.values()) {
      if (!j.tinta) continue;
      for (const a of ['x', 'y', 'z']) j.poz[a] += (j.tinta[a] - j.poz[a]) * k;
      j.grup.position.set(j.poz.x, j.poz.y, j.poz.z);
    }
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
    this.viata?.distruge();
    this.prov?.distruge();
    cancelAnimationFrame(this.raf);
    clearTimeout(this.tSalv);
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
    window.removeEventListener('resize', this.redim);
    this.renderer.dispose();
    this.el.replaceChildren();
  }
  /** Salvează imediat (de ex. când copilul iese). */
  /** Salvează acum și așteaptă răspunsul (înainte de verificarea unei provocări); aruncă eroarea mai departe. */
  async salveazaSigur() {
    clearTimeout(this.tSalv);
    this.tSalv = null;
    const r = await this.o.salveaza(this.base64());
    if (r?.inventar) this.setInventar(r.inventar);
    this.stare('✓ Salvat');
    return r;
  }
  async salveazaAcum({ fortat = false } = {}) {
    if (!this.tSalv && !fortat) return;
    clearTimeout(this.tSalv);
    this.tSalv = null;
    try {
      await this.o.salveaza(this.base64());
    } catch {
      /* se vede la următoarea intrare */
    }
  }
}

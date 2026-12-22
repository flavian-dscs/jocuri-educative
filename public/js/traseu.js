// Traseul cu obstacole (3D): copilul, cu avatarul lui, sare pe platforme deasupra lavei.
// Obstacole: goluri de sărit, punți înguste, trambuline, platforme care se mișcă, platforme care dispar
// și bare care se rotesc. La fiecare 🚩 răspunde la o întrebare; cazi în lavă → revii la ultimul 🚩.
// Traseul se generează din seed (același pentru toți copiii din săptămâna respectivă).
import * as THREE from '/vendor/three/three.module.min.js';

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const CUL = { start: '#94a3b8', normal: '#60a5fa', normal2: '#a78bfa', ingust: '#f59e0b', mobil: '#34d399', dispare: '#f472b6', trambulina: '#facc15', bara: '#cbd5e1', punct: '#22c55e', final: '#fbbf24' };

/** Traseul: platforme (cutii) și bare care se rotesc. */
export function genereaza(seed, puncte, dif) {
  const r = rng(seed);
  const P = [];
  const bare = [];
  let z = 0;
  let y = 0;
  let x = 0;
  let alt = false;
  const plat = (o) => {
    const p = { w: 2.4, d: 2.4, h: 0.6, tip: 'normal', ...o };
    P.push(p);
    return p;
  };
  plat({ x: 0, y: 0, z: 0, w: 6, d: 6, tip: 'start' });
  z = 3;
  const salt = () => 1.5 + r() * (0.7 + 0.45 * dif);
  const dy = () => [-1, 0, 0, 1, 1][Math.floor(r() * 5)] * (dif >= 2 ? 1 : 0.6);
  const dx = () => (r() - 0.5) * 3;
  const pool = dif === 1 ? ['salt', 'salt', 'salt', 'ingust', 'trambulina', 'mobil'] : dif === 2 ? ['salt', 'salt', 'ingust', 'trambulina', 'mobil', 'dispare', 'bara'] : ['salt', 'ingust', 'trambulina', 'mobil', 'mobil', 'dispare', 'dispare', 'bara', 'bara'];
  for (let k = 1; k <= puncte; k++) {
    const n = 3 + dif + Math.floor(r() * 2);
    for (let j = 0; j < n; j++) {
      const tip = pool[Math.floor(r() * pool.length)];
      if (tip === 'salt') {
        const g = salt();
        y = Math.max(-1, Math.min(14, y + dy()));
        x = Math.max(-4, Math.min(4, x + dx()));
        const s = 2.6 - dif * 0.2;
        plat({ x, y, z: z + g + s / 2, w: s, d: s, tip: (alt = !alt) ? 'normal' : 'normal2' });
        z += g + s;
      } else if (tip === 'ingust') {
        const g = 1.4;
        const lung = 4 + dif;
        plat({ x, y, z: z + g + lung / 2, w: 1.1 - dif * 0.12, d: lung, tip: 'ingust' });
        z += g + lung;
      } else if (tip === 'trambulina') {
        plat({ x, y, z: z + 1.4 + 1.2, w: 2.4, d: 2.4, tip: 'trambulina' });
        z += 1.4 + 2.4;
        y += 3.2;
        plat({ x, y, z: z + 2.2 + 1.5, w: 3, d: 3, tip: (alt = !alt) ? 'normal' : 'normal2' });
        z += 2.2 + 3;
      } else if (tip === 'mobil') {
        const g = 1.5;
        plat({ x, y, z: z + g + 1.3, w: 2.6, d: 2.6, tip: 'mobil', amp: 1.8 + dif * 0.6, per: 3.6 - dif * 0.4, faza: r() * 6.28 });
        z += g + 2.6;
      } else if (tip === 'dispare') {
        for (let q = 0; q < 2 + dif; q++) {
          plat({ x: x + (q % 2 ? 0.8 : -0.8), y, z: z + 1.5 + 1, w: 2, d: 2, tip: 'dispare' });
          z += 1.5 + 2;
        }
      } else if (tip === 'bara') {
        const s = 6;
        plat({ x, y, z: z + 1.5 + s / 2, w: s, d: s, tip: 'bara' });
        bare.push({ x, y: y + 0.55, z: z + 1.5 + s / 2, len: 2.8, viteza: (1 + dif * 0.35) * (r() < 0.5 ? 1 : -1), unghi: r() * 6.28 });
        z += 1.5 + s;
      }
    }
    const final = k === puncte;
    plat({ x, y, z: z + 1.6 + 2.5, w: 5, d: 5, tip: final ? 'final' : 'punct', punct: k });
    z += 1.6 + 5;
  }
  return { platforme: P, bare, lungime: z };
}

/**
 * „Traseul meu”: traseul construit de copil din piese, în ordine (aceleași obstacole ca la traseul săptămânii,
 * cu distanțe care se pot sări sigur). La sfârșit vine sosirea 🏆; fiecare 🚩 și sosirea au câte o întrebare.
 */
export function construieste(piese) {
  const r = rng(piese.length * 7919 + 17);
  const P = [];
  const bare = [];
  let z = 3;
  let y = 0;
  let x = 0;
  let alt = false;
  let k = 0;
  const plat = (o) => P.push({ w: 2.4, d: 2.4, h: 0.6, tip: 'normal', ...o });
  const culoare = () => ((alt = !alt) ? 'normal' : 'normal2');
  plat({ x: 0, y: 0, z: 0, w: 6, d: 6, tip: 'start' });
  for (const tip of piese) {
    if (tip === 'salt' || tip === 'sus' || tip === 'jos' || tip === 'stanga' || tip === 'dreapta') {
      const g = 1.9;
      if (tip === 'sus') y = Math.min(14, y + 1);
      if (tip === 'jos') y = Math.max(-1, y - 1);
      if (tip === 'stanga') x = Math.max(-6, x - 2.2);
      if (tip === 'dreapta') x = Math.min(6, x + 2.2);
      plat({ x, y, z: z + g + 1.2, w: 2.4, d: 2.4, tip: culoare() });
      z += g + 2.4;
    } else if (tip === 'ingust') {
      plat({ x, y, z: z + 1.4 + 2.5, w: 0.95, d: 5, tip: 'ingust' });
      z += 1.4 + 5;
    } else if (tip === 'trambulina') {
      plat({ x, y, z: z + 1.4 + 1.2, w: 2.4, d: 2.4, tip: 'trambulina' });
      z += 1.4 + 2.4;
      y += 3.2;
      plat({ x, y, z: z + 2.2 + 1.5, w: 3, d: 3, tip: culoare() });
      z += 2.2 + 3;
    } else if (tip === 'mobil') {
      plat({ x, y, z: z + 1.5 + 1.3, w: 2.6, d: 2.6, tip: 'mobil', amp: 2.6, per: 3.2, faza: r() * 6.28 });
      z += 1.5 + 2.6;
    } else if (tip === 'dispare') {
      for (let q = 0; q < 3; q++) {
        plat({ x: x + (q % 2 ? 0.8 : -0.8), y, z: z + 1.5 + 1, w: 2, d: 2, tip: 'dispare' });
        z += 1.5 + 2;
      }
    } else if (tip === 'bara') {
      plat({ x, y, z: z + 1.5 + 3, w: 6, d: 6, tip: 'bara' });
      bare.push({ x, y: y + 0.55, z: z + 1.5 + 3, len: 2.8, viteza: 1.6 * (r() < 0.5 ? 1 : -1), unghi: r() * 6.28 });
      z += 1.5 + 6;
    } else if (tip === 'punct') {
      plat({ x, y, z: z + 1.6 + 2.5, w: 5, d: 5, tip: 'punct', punct: ++k });
      z += 1.6 + 5;
    }
  }
  plat({ x, y, z: z + 1.6 + 2.5, w: 5, d: 5, tip: 'final', punct: ++k });
  z += 1.6 + 5;
  return { platforme: P, bare, lungime: z, puncte: k };
}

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

export class Traseu {
  /** o: { seed, puncte, dificultate | piese (Traseul meu), avatarSVG, laPunct(k, final) -> Promise, laCadere() } */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    const T = o.piese ? construieste(o.piese) : genereaza(o.seed, o.puncte, o.dificultate);
    if (o.piese) o.puncte = T.puncte;
    this.P = T.platforme;
    this.bare = T.bare;
    this.trecute = 0;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.domElement.className = 'lume-canvas';
    el.append(this.renderer.domElement);
    const sc = (this.scene = new THREE.Scene());
    sc.background = new THREE.Color('#ffd9b3');
    sc.fog = new THREE.Fog('#ffd9b3', 30, 90);
    sc.add(new THREE.HemisphereLight('#ffffff', '#ff7a45', 1.7));
    const soare = new THREE.DirectionalLight('#ffffff', 1.3);
    soare.position.set(-10, 30, -10);
    sc.add(soare);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 300);

    // lava
    this.lava = new THREE.Mesh(new THREE.PlaneGeometry(400, 600), new THREE.MeshLambertMaterial({ color: '#ff5a1f', emissive: '#b91c1c', emissiveIntensity: 0.6 }));
    this.lava.rotation.x = -Math.PI / 2;
    this.lava.position.set(0, -8, T.lungime / 2);
    sc.add(this.lava);
    this.bule = [];
    for (let i = 0; i < 60; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.4 + Math.random() * 0.5, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffb020' }));
      b.position.set((Math.random() - 0.5) * 40, -8, Math.random() * T.lungime);
      b.userData.t = Math.random() * 4;
      sc.add(b);
      this.bule.push(b);
    }

    // platformele
    for (const p of this.P) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), new THREE.MeshLambertMaterial({ color: CUL[p.tip], transparent: p.tip === 'dispare' }));
      m.position.set(p.x, p.y - p.h / 2, p.z);
      p.m = m;
      p.cx = p.x;
      p.activ = true;
      sc.add(m);
      if (p.tip === 'trambulina') {
        const inel = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.15, 8, 24), new THREE.MeshLambertMaterial({ color: '#ef4444' }));
        inel.rotation.x = Math.PI / 2;
        inel.position.y = p.h / 2 + 0.05;
        m.add(inel);
      }
      if (p.tip === 'punct' || p.tip === 'final') {
        const stalp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3, 8), new THREE.MeshLambertMaterial({ color: '#f8fafc' }));
        stalp.position.set(p.w / 2 - 0.5, 1.5 + p.h / 2, 0);
        m.add(stalp);
        const s = textSprite(p.tip === 'final' ? '🏆' : '🚩', p.tip === 'final' ? 2.2 : 1.6);
        s.position.set(p.w / 2 - 0.5, 3.4 + p.h / 2, 0);
        m.add(s);
        p.semn = s;
      }
    }
    // barele
    for (const b of this.bare) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(b.len * 2, 0.5, 0.5), new THREE.MeshLambertMaterial({ color: '#ef4444' }));
      m.position.set(b.x, b.y, b.z);
      const ax = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.2, 12), new THREE.MeshLambertMaterial({ color: '#334155' }));
      ax.position.set(b.x, b.y - 0.3, b.z);
      sc.add(m, ax);
      b.m = m;
    }

    // jucătorul
    this.start = { x: 0, y: 0, z: 0 };
    this.p = { x: 0, y: 0, z: 0, vy: 0, kx: 0, kz: 0, jos: true, pe: null, coyote: 0, buffer: 0 };
    this.yaw = 0;
    this.umbra = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.3, depthWrite: false }));
    this.umbra.rotation.x = -Math.PI / 2;
    sc.add(this.umbra);
    this.avatar();
    if (o.animal) {
      this.animal = textSprite(o.animal, 0.9);
      this.animal.position.set(0.8, 0.5, -0.8);
      sc.add(this.animal);
    }

    this.joy = { x: 0, y: 0 };
    this.taste = {};
    this.timp = 0;
    // o.asteapta: cursa nu pornește până nu se cheamă porneste() (la cursa online, după numărătoare)
    this.pauza = !!o.asteapta;
    this.oprit_ceas = !!o.asteapta;
    this.tPoz = 0;
    this.hud();
    this.evenimente();
    this.marime();
    this.ultim = performance.now();
    const bucla = (t) => {
      if (this.oprit) return;
      this.raf = requestAnimationFrame(bucla);
      const dt = Math.min(0.04, (t - this.ultim) / 1000);
      this.ultim = t;
      this.pas(dt);
      // la rotirea telefonului „resize” poate veni înainte de noua așezare: verificăm la fiecare cadru
      if (this.el.clientWidth !== this.lw || this.el.clientHeight !== this.lh) this.marime();
      this.renderer.render(this.scene, this.camera);
    };
    this.raf = requestAnimationFrame(bucla);
  }

  avatar() {
    if (this.o.emoji) {
      // mama, tata, bunicii: un emoji în locul avatarului
      this.sprite = textSprite(this.o.emoji, 1.3);
      this.scene.add(this.sprite);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas');
      cv.width = 240;
      cv.height = 280;
      cv.getContext('2d').drawImage(img, 0, 0, 240, 280);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      this.sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: t }));
      this.sprite.scale.set(1.15, 1.34, 1);
      this.scene.add(this.sprite);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(this.o.avatarSVG)}`;
  }

  hud() {
    const div = (cls, html = '') => {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html;
      this.el.append(d);
      return d;
    };
    this.ceas = div('traseu-ceas');
    this.mesajEl = div('lume-mesaj');
    this.joyEl = div('lume-joy', '<div class="lume-joy-b"></div>');
    this.sari = div('lume-sari', '⤒');
    this.ajutor = div('lume-ajutor vizibil', matchMedia('(pointer: coarse)').matches ? 'Mergi cu joystick-ul, sari cu ⤒. Trage cu degetul ca să rotești camera. Ajungi la 🚩 și răspunzi la întrebare!' : 'Mergi cu săgețile (sau W A S D), sari cu Space. Trage cu mouse-ul ca să rotești camera. Ajungi la 🚩 și răspunzi la întrebare!');
    setTimeout(() => this.ajutor.classList.remove('vizibil'), 6000);
    this.deseneazaCeas();
  }
  deseneazaCeas() {
    const s = this.timp;
    this.ceas.textContent = `⏱️ ${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}   🚩 ${this.trecute}/${this.o.puncte}`;
  }
  mesaj(t) {
    if (typeof t === 'string') this.mesajEl.textContent = t;
    else this.mesajEl.replaceChildren(t); // un mesaj cu poza lui Kooli
    this.mesajEl.classList.add('vizibil');
    clearTimeout(this.tMesaj);
    this.tMesaj = setTimeout(() => this.mesajEl.classList.remove('vizibil'), 1800);
  }

  evenimente() {
    const cv = this.renderer.domElement;
    let trag = null;
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      cv.setPointerCapture(e.pointerId);
      trag = { id: e.pointerId, x: e.clientX };
    });
    cv.addEventListener('pointermove', (e) => {
      if (!trag || trag.id !== e.pointerId) return;
      this.yaw -= (e.clientX - trag.x) * 0.008;
      trag.x = e.clientX;
    });
    cv.addEventListener('pointerup', () => (trag = null));
    cv.addEventListener('pointercancel', () => (trag = null));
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
    this.sari.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.p.buffer = 0.15;
    });
    this.tasta = (e) => {
      const k = e.key.toLowerCase();
      this.taste[k] = e.type === 'keydown';
      if (e.type === 'keydown' && k === ' ') {
        e.preventDefault();
        this.p.buffer = 0.15;
      }
    };
    window.addEventListener('keydown', this.tasta);
    window.addEventListener('keyup', this.tasta);
    this.redim = () => this.marime();
    window.addEventListener('resize', this.redim);
  }

  // platformele care ating cutia jucătorului
  atinge(x, y, z) {
    const r = 0.3;
    for (const p of this.P) {
      if (!p.activ) continue;
      if (x + r > p.cx - p.w / 2 && x - r < p.cx + p.w / 2 && z + r > p.z - p.d / 2 && z - r < p.z + p.d / 2 && y + 1.4 > p.y - p.h && y < p.y) return p;
    }
    return null;
  }

  pas(dt) {
    const t = performance.now() / 1000;
    // platformele care se mișcă / dispar
    for (const p of this.P) {
      if (p.tip === 'mobil') {
        const nou = p.x + Math.sin(t * (6.28 / p.per) + p.faza) * p.amp;
        p.dx = nou - p.cx;
        p.cx = nou;
        p.m.position.x = nou;
      }
      if (p.tip === 'dispare') {
        if (p.cade != null) {
          p.cade -= dt;
          p.m.material.opacity = p.activ ? 0.35 + 0.65 * Math.max(0, p.cade / 0.8) : 0.12;
          if (p.cade <= 0 && p.activ) {
            p.activ = false;
            p.inapoi = 2.4;
          }
        }
        if (!p.activ) {
          p.inapoi -= dt;
          if (p.inapoi <= 0) {
            p.activ = true;
            p.cade = null;
            p.m.material.opacity = 1;
          }
        }
      }
    }
    for (const b of this.bare) {
      b.unghi += b.viteza * dt;
      b.m.rotation.y = b.unghi;
    }
    for (const b of this.bule) {
      b.userData.t += dt;
      b.position.y = -8 + Math.abs(Math.sin(b.userData.t)) * 0.6;
    }
    // ceasul merge și cât timp răspunzi (ca pe server); se oprește doar la sosire
    if (!this.terminat && !this.oprit_ceas) {
      this.timp += dt;
      this.deseneazaCeas();
    }
    if (!this.pauza) this.fizica(dt);
    if (this.ai) this.kooliPas(dt);
    if (this.rv && !this.ai) this.rv.g.position.lerp(this.rv.tinta, Math.min(1, dt * 10));
    // poziția mea, pentru celălalt jucător (cursa online) sau pentru „umbra” de la rândul următor
    if (this.o.laPozitie && !this.oprit_ceas) {
      this.tPoz += dt;
      if (this.tPoz >= (this.o.pasPozitie || 0.25)) {
        this.tPoz = 0;
        this.o.laPozitie({ x: +this.p.x.toFixed(2), y: +this.p.y.toFixed(2), z: +this.p.z.toFixed(2), k: this.trecute, t: +this.timp.toFixed(2) });
      }
    }
    // camera din spate
    const p = this.p;
    const tinta = new THREE.Vector3(p.x + Math.sin(this.yaw) * 5, p.y + 0.5, p.z + Math.cos(this.yaw) * 5);
    const dorit = new THREE.Vector3(p.x - Math.sin(this.yaw) * 7, p.y + 5, p.z - Math.cos(this.yaw) * 7);
    this.camera.position.lerp(dorit, Math.min(1, dt * 8));
    this.camera.lookAt(tinta);
    if (this.sprite) this.sprite.position.set(p.x, p.y + 0.67, p.z);
    if (this.animal) {
      // animăluțul te urmează, puțin în spate, țopăind
      const d = new THREE.Vector3(p.x - Math.sin(this.yaw) * 1.1 + Math.cos(this.yaw) * 0.7, p.y + 0.45 + Math.abs(Math.sin(t * 8)) * 0.2, p.z - Math.cos(this.yaw) * 1.1 - Math.sin(this.yaw) * 0.7);
      this.animal.position.lerp(d, Math.min(1, dt * 6));
    }
    // umbra pe platforma de dedesubt
    let sub = -8;
    for (const q of this.P) if (q.activ && Math.abs(p.x - q.cx) < q.w / 2 && Math.abs(p.z - q.z) < q.d / 2 && q.y <= p.y + 0.01 && q.y > sub) sub = q.y;
    this.umbra.position.set(p.x, sub + 0.02, p.z);
    this.umbra.visible = sub > -8;
  }

  fizica(dt) {
    const p = this.p;
    let fx = -this.joy.y;
    let sx = this.joy.x;
    const k = this.taste;
    if (k.w || k.arrowup) fx += 1;
    if (k.s || k.arrowdown) fx -= 1;
    if (k.a || k.arrowleft) sx -= 1;
    if (k.d || k.arrowright) sx += 1;
    const l = Math.hypot(fx, sx);
    if (l > 1) {
      fx /= l;
      sx /= l;
    }
    const v = 6.2;
    // înainte = (sin yaw, cos yaw); dreapta = (-cos yaw, sin yaw)
    let mx = (fx * Math.sin(this.yaw) - sx * Math.cos(this.yaw)) * v * dt + p.kx * dt;
    let mz = (fx * Math.cos(this.yaw) + sx * Math.sin(this.yaw)) * v * dt + p.kz * dt;
    p.kx *= Math.pow(0.05, dt);
    p.kz *= Math.pow(0.05, dt);
    // pe o platformă mobilă: te duce cu ea
    if (p.jos && p.pe?.tip === 'mobil') mx += p.pe.dx || 0;
    if (mx && !this.atinge(p.x + mx, p.y, p.z)) p.x += mx;
    if (mz && !this.atinge(p.x, p.y, p.z + mz)) p.z += mz;
    // săritura (cu puțină îngăduință: imediat după margine și puțin înainte de aterizare)
    p.coyote = p.jos ? 0.12 : p.coyote - dt;
    p.buffer -= dt;
    if (p.buffer > 0 && p.coyote > 0) {
      p.vy = 9.2;
      p.buffer = 0;
      p.coyote = 0;
      p.jos = false;
    }
    p.vy -= 24 * dt;
    const ny = p.y + p.vy * dt;
    const lovit = this.atinge(p.x, ny, p.z);
    if (lovit && p.vy <= 0 && p.y >= lovit.y - 0.25) {
      p.y = lovit.y;
      p.vy = 0;
      const nou = !p.jos || p.pe !== lovit;
      p.jos = true;
      p.pe = lovit;
      if (nou) this.aterizare(lovit);
    } else if (lovit && p.vy > 0) {
      p.vy = 0;
    } else {
      p.y = ny;
      p.jos = false;
      p.pe = null;
    }
    // barele care se rotesc te împing
    for (const b of this.bare) {
      if (p.y > b.y + 0.4 || p.y + 1.4 < b.y - 0.3) continue;
      const ux = Math.cos(b.unghi);
      const uz = -Math.sin(b.unghi);
      const rx = p.x - b.x;
      const rz = p.z - b.z;
      const pr = Math.max(-b.len, Math.min(b.len, rx * ux + rz * uz));
      const d = Math.hypot(rx - pr * ux, rz - pr * uz);
      if (d < 0.55) {
        const s = Math.sign(b.viteza) * Math.sign(pr || 1);
        p.kx = -uz * s * 9;
        p.kz = ux * s * 9;
        p.vy = Math.max(p.vy, 5);
        p.jos = false;
        this.mesaj('Bum! 💥');
      }
    }
    if (p.y < -6) this.cade();
  }

  aterizare(q) {
    if (q.tip === 'trambulina') {
      this.p.vy = 15;
      this.p.jos = false;
      this.p.pe = null;
    }
    if (q.tip === 'dispare' && q.cade == null) q.cade = 0.8;
    if ((q.tip === 'punct' || q.tip === 'final') && q.punct === this.trecute + 1) {
      this.pauza = true;
      this.joy = { x: 0, y: 0 };
      this.taste = {};
      this.o.laPunct(q.punct, q.tip === 'final').then(() => {
        this.trecute = q.punct;
        this.start = { x: q.cx, y: q.y, z: q.z };
        q.semn.material.opacity = 0.5;
        this.deseneazaCeas();
        if (q.tip === 'final') this.terminat = true;
        else {
          this.pauza = false;
          this.mesaj(`🚩 ${q.punct} din ${this.o.puncte}! Mai departe!`);
        }
      });
    }
  }

  /** Pornește cursa (după numărătoare): ceasul de la zero, jucătorul se poate mișca. */
  porneste() {
    this.timp = 0;
    this.oprit_ceas = false;
    this.pauza = false;
    if (this.ai) this.ai.pornit = true;
  }

  /**
   * Celălalt jucător pe același traseu, ca o „umbră” (Kooli, partenerul de acasă sau prietenul online).
   * cum: { src (imagine), svg (avatar), emoji, nume }
   */
  rival(cum) {
    const g = new THREE.Group();
    const pune = (tex, w, h) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false }));
      sp.scale.set(w, h, 1);
      sp.position.y = h / 2;
      g.add(sp);
    };
    if (cum.emoji) {
      const sp = textSprite(cum.emoji, 1.3);
      sp.position.y = 0.65;
      g.add(sp);
    } else {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement('canvas');
        const svg = !!cum.svg;
        cv.width = 240;
        cv.height = svg ? 280 : 240;
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        pune(t, svg ? 1.15 : 1.4, svg ? 1.34 : 1.4);
      };
      img.src = cum.svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cum.svg)}` : cum.src;
    }
    if (cum.nume) {
      const cv = document.createElement('canvas');
      cv.width = 256;
      cv.height = 64;
      const x = cv.getContext('2d');
      x.font = 'bold 34px system-ui, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillStyle = 'rgba(15,23,42,.72)';
      const w = Math.min(250, x.measureText(cum.nume).width + 28);
      x.beginPath();
      x.roundRect?.(128 - w / 2, 8, w, 48, 24);
      x.fill();
      x.fillStyle = '#fff';
      x.fillText(cum.nume, 128, 33);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      const et = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, depthTest: false }));
      et.scale.set(1.6, 0.4, 1);
      et.position.y = 1.75;
      g.add(et);
    }
    g.position.set(1.4, 0, 0);
    this.scene.add(g);
    this.rv = { g, tinta: new THREE.Vector3(1.4, 0, 0) };
  }
  /** Unde e acum celălalt jucător (de la telefonul lui sau din înregistrare). */
  pozitieRival(x, y, z) {
    if (this.rv) this.rv.tinta.set(x, y, z);
  }

  /**
   * Kooli aleargă singur pe traseu: din platformă în platformă, sare golurile, se oprește la 🚩 cât „răspunde”
   * (uneori greșește și mai primește o întrebare), iar Kooli începător mai și cade în lavă.
   * n: { viteza, raspuns: [min, max] secunde, greseala (0..1), cadere (0..1 pe salt), laPunct(k), laCadere(), laSosire(timp) }
   */
  kooli(n) {
    this.ai = { ...n, i: 0, f: 0, pauza: 0.8, pornit: !this.o.asteapta, steag: 0, gata: false };
    const A = this.P[0];
    this.rv?.g.position.set(A.cx + 1.4, A.y, A.z);
  }
  kooliPas(dt) {
    const a = this.ai;
    if (a.gata || !a.pornit || !this.rv) return;
    const P = this.P;
    if (a.pauza > 0) {
      a.pauza -= dt;
      const A = P[a.i];
      this.rv.g.position.set(A.cx + (a.i ? 0 : 1.4), A.y + Math.abs(Math.sin(this.timp * 3)) * (a.gandeste ? 0 : 0.08), A.z);
      return;
    }
    a.gandeste = false;
    const A = P[a.i];
    const B = P[a.i + 1];
    if (!B) return;
    const dist = Math.hypot(B.cx - A.cx, B.z - A.z) || 0.5;
    a.f += (a.viteza * dt) / dist;
    // cade în lavă la jumătatea săriturii (doar unde e gol între platforme)
    const gol = dist > Math.max(A.d, B.d) / 2 + 0.6;
    if (gol && a.cazut == null) a.cazut = Math.random() < (a.cadere || 0);
    if (a.cazut && a.f >= 0.55) {
      a.cazut = null;
      a.f = 0;
      a.i = a.steag;
      a.pauza = 1.2;
      a.laCadere?.();
      return;
    }
    if (a.f >= 1) {
      a.f = 0;
      a.cazut = null;
      a.i++;
      const Q = P[a.i];
      if (Q.tip === 'punct' || Q.tip === 'final') {
        a.steag = a.i;
        const [m, M] = a.raspuns;
        let t = m + Math.random() * (M - m);
        if (Math.random() < a.greseala) t += 4 + Math.random() * 4; // a greșit: mai primește o întrebare
        if (Q.tip === 'final') t = Math.min(t, M); // la ultima întrebare
        a.pauza = t;
        a.gandeste = true;
        a.laPunct?.(Q.punct, t);
        if (Q.tip === 'final') {
          a.gata = true;
          setTimeout(() => !this.oprit && a.laSosire?.(this.timp), t * 1000);
        }
      } else if (Q.tip === 'trambulina') a.pauza = 0.15;
      return;
    }
    const f = a.f;
    const inalt = gol ? Math.max(0.9, (B.y - A.y) + 0.9) : 0.25;
    this.rv.g.position.set(A.cx + (B.cx - A.cx) * f, A.y + (B.y - A.y) * f + Math.sin(Math.PI * f) * inalt, A.z + (B.z - A.z) * f);
  }

  cade() {
    const p = this.p;
    Object.assign(p, { x: this.start.x, y: this.start.y + 0.01, z: this.start.z, vy: 0, kx: 0, kz: 0, jos: true, pe: null });
    this.mesaj('Oops, lavă! 🔥 Încearcă din nou.');
    this.o.laCadere?.();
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
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
    window.removeEventListener('resize', this.redim);
    this.renderer.dispose();
    this.el.replaceChildren();
  }
}

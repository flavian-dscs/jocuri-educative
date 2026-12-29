// Lumea Cuburilor: insula prinde viață.
//  - 🌙 zi și noapte (cerul, stelele, luna; lămpile strălucesc noaptea), cu butonul care schimbă imediat;
//  - 🐔 animăluțe din cuburi care se plimbă pe insulă; atinse, sar și te urmează puțin (noaptea dorm);
//    unele vin după provocări (oițele în țarc, rățuștele în iaz, pisica în căsuță, purcelușul la flori);
//  - 🗝️ comoara zilei: ascunsă sub un cub de pe insulă; în Explorează afli dacă e „cald” sau „rece”.
// Totul e desenat din cod și e ușor pentru telefoanele slabe (câteva obiecte, fără lumini în plus).
import * as THREE from '/vendor/three/three.module.min.js';
import { ton, sunet } from './sunete.js';

export { ton };

const APA = 10;
const USA = 19;
const FLORI = 20;
const ZI_SEC = 300; // cât durează o zi întreagă pe insulă (secunde): ~3 minute și jumătate de zi, apoi noaptea

// ---------- animăluțele: cutii colorate lipite într-o singură formă (cu fața spre +z) ----------
// [lățime, înălțime, adâncime, x, y (jos), z, culoare]
const ANIMALE = {
  gaina: { nume: 'Găinușa', strigat: '🐔 Cot-cot!', viteza: 0.9, marime: 1, parti: [
    [0.36, 0.3, 0.44, 0, 0.16, 0, '#f8fafc'], [0.24, 0.24, 0.22, 0, 0.36, 0.22, '#f8fafc'], [0.06, 0.1, 0.14, 0, 0.6, 0.22, '#dc2626'],
    [0.1, 0.07, 0.1, 0, 0.44, 0.36, '#f59e0b'], [0.06, 0.16, 0.06, -0.09, 0, 0, '#f59e0b'], [0.06, 0.16, 0.06, 0.09, 0, 0, '#f59e0b'],
    [0.2, 0.16, 0.12, 0, 0.3, -0.26, '#e2e8f0'], [0.03, 0.05, 0.03, -0.08, 0.46, 0.33, '#111827'], [0.03, 0.05, 0.03, 0.08, 0.46, 0.33, '#111827']] },
  iepuras: { nume: 'Iepurașul', strigat: '🐰 Hop, hop!', viteza: 1.3, sare: true, parti: [
    [0.3, 0.28, 0.42, 0, 0.06, 0, '#d6d3d1'], [0.26, 0.24, 0.24, 0, 0.24, 0.24, '#d6d3d1'], [0.06, 0.24, 0.05, -0.07, 0.48, 0.24, '#d6d3d1'],
    [0.06, 0.24, 0.05, 0.07, 0.48, 0.24, '#d6d3d1'], [0.04, 0.16, 0.02, -0.07, 0.52, 0.27, '#fda4af'], [0.04, 0.16, 0.02, 0.07, 0.52, 0.27, '#fda4af'],
    [0.12, 0.12, 0.1, 0, 0.16, -0.24, '#ffffff'], [0.04, 0.05, 0.03, -0.07, 0.34, 0.36, '#111827'], [0.04, 0.05, 0.03, 0.07, 0.34, 0.36, '#111827'],
    [0.05, 0.04, 0.03, 0, 0.29, 0.37, '#f472b6']] },
  oaie: { nume: 'Oița', strigat: '🐑 Beee!', viteza: 0.7, parti: [
    [0.56, 0.44, 0.74, 0, 0.26, 0, '#f1f5f9'], [0.3, 0.3, 0.26, 0, 0.42, 0.44, '#3f3f46'], [0.32, 0.12, 0.2, 0, 0.66, 0.42, '#f1f5f9'],
    [0.12, 0.28, 0.12, -0.17, 0, 0.24, '#3f3f46'], [0.12, 0.28, 0.12, 0.17, 0, 0.24, '#3f3f46'], [0.12, 0.28, 0.12, -0.17, 0, -0.24, '#3f3f46'],
    [0.12, 0.28, 0.12, 0.17, 0, -0.24, '#3f3f46'], [0.05, 0.05, 0.03, -0.08, 0.56, 0.58, '#ffffff'], [0.05, 0.05, 0.03, 0.08, 0.56, 0.58, '#ffffff']] },
  rata: { nume: 'Rățușca', strigat: '🦆 Mac-mac!', viteza: 0.8, inoata: true, parti: [
    [0.34, 0.24, 0.46, 0, 0.06, 0, '#fde047'], [0.22, 0.22, 0.2, 0, 0.26, 0.2, '#fde047'], [0.14, 0.06, 0.14, 0, 0.32, 0.36, '#f97316'],
    [0.16, 0.1, 0.12, 0, 0.18, -0.26, '#facc15'], [0.03, 0.05, 0.03, -0.07, 0.38, 0.3, '#111827'], [0.03, 0.05, 0.03, 0.07, 0.38, 0.3, '#111827'],
    [0.06, 0.06, 0.06, -0.08, 0, 0, '#f97316'], [0.06, 0.06, 0.06, 0.08, 0, 0, '#f97316']] },
  pisica: { nume: 'Pisicuța', strigat: '🐱 Miau!', viteza: 1, parti: [
    [0.28, 0.26, 0.56, 0, 0.16, 0, '#fb923c'], [0.28, 0.26, 0.24, 0, 0.3, 0.32, '#fb923c'], [0.07, 0.09, 0.05, -0.08, 0.56, 0.32, '#ea580c'],
    [0.07, 0.09, 0.05, 0.08, 0.56, 0.32, '#ea580c'], [0.06, 0.06, 0.32, 0, 0.36, -0.36, '#ea580c'], [0.08, 0.16, 0.08, -0.09, 0, 0.18, '#fb923c'],
    [0.08, 0.16, 0.08, 0.09, 0, 0.18, '#fb923c'], [0.08, 0.16, 0.08, -0.09, 0, -0.18, '#fb923c'], [0.08, 0.16, 0.08, 0.09, 0, -0.18, '#fb923c'],
    [0.05, 0.05, 0.03, -0.07, 0.42, 0.45, '#16a34a'], [0.05, 0.05, 0.03, 0.07, 0.42, 0.45, '#16a34a'], [0.2, 0.06, 0.02, 0, 0.34, 0.45, '#fed7aa']] },
  purcel: { nume: 'Purcelușul', strigat: '🐷 Oinc-oinc!', viteza: 0.75, parti: [
    [0.46, 0.36, 0.62, 0, 0.18, 0, '#f9a8d4'], [0.32, 0.3, 0.24, 0, 0.26, 0.38, '#f9a8d4'], [0.16, 0.1, 0.06, 0, 0.32, 0.52, '#f472b6'],
    [0.08, 0.08, 0.05, -0.1, 0.56, 0.4, '#f472b6'], [0.08, 0.08, 0.05, 0.1, 0.56, 0.4, '#f472b6'],
    [0.1, 0.18, 0.1, -0.14, 0, 0.2, '#f9a8d4'], [0.1, 0.18, 0.1, 0.14, 0, 0.2, '#f9a8d4'], [0.1, 0.18, 0.1, -0.14, 0, -0.2, '#f9a8d4'],
    [0.1, 0.18, 0.1, 0.14, 0, -0.2, '#f9a8d4'], [0.04, 0.05, 0.03, -0.08, 0.44, 0.5, '#111827'], [0.04, 0.05, 0.03, 0.08, 0.44, 0.5, '#111827']] },
};

/** O formă din mai multe cutii colorate (o singură geometrie, cu culorile pe vârfuri). */
function vox(parti) {
  const poz = [];
  const nor = [];
  const cul = [];
  const c = new THREE.Color();
  for (const [w, h, d, x, y, z, culoare] of parti) {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed().translate(x, y + h / 2, z);
    poz.push(...g.getAttribute('position').array);
    nor.push(...g.getAttribute('normal').array);
    c.set(culoare);
    for (let k = 0; k < g.getAttribute('position').count; k++) cul.push(c.r, c.g, c.b);
    g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(poz, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cul, 3));
  return g;
}

/** Un emoji pe o pânză mică, ca textură de sprite (inimioara, „zzz”). */
function emojiTex(t) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  g.font = '48px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(t, 32, 36);
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}
function cercTex(interior, exterior) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, interior);
  gr.addColorStop(1, exterior);
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

const ZI = { cer: new THREE.Color('#9fd8ff'), apus: new THREE.Color('#f5a97f'), noapte: new THREE.Color('#0b1736'), mare: new THREE.Color('#3b82f6'), mareN: new THREE.Color('#1e3a8a') };

/** Fereastra de bucurie (provocare gata, comoară găsită): emoji mare, titlu, premiile și butoane. */
export function sarbatoare(lume, { icon, titlu, text, premii = [], butoane = [] }) {
  lume.el.querySelector('.lume-sarbatoare')?.remove();
  const s = document.createElement('div');
  s.className = 'lume-sarbatoare';
  s.addEventListener('pointerdown', (e) => e.stopPropagation());
  const confetti = Array.from({ length: 18 }, (_, k) => `<i style="left:${(k * 37) % 100}%;animation-delay:${(k % 6) * 0.15}s;background:${['#f2b01e', '#e4572e', '#3aa55b', '#2a6fdb', '#a35bd6', '#ff8fb1'][k % 6]}"></i>`).join('');
  s.innerHTML = `<div class="conf">${confetti}</div><div class="lume-sarbatoare-c"><div class="mare">${icon}</div><h2></h2><p class="txt"></p><div class="premii"></div><div class="rand"></div></div>`;
  s.querySelector('h2').textContent = titlu;
  s.querySelector('.txt').textContent = text || '';
  const pr = s.querySelector('.premii');
  for (const p of premii) {
    const b = document.createElement('b');
    b.textContent = p;
    pr.append(b);
  }
  const rand = s.querySelector('.rand');
  for (const { t, f, mare } of butoane.length ? butoane : [{ t: '🏗️ Construiesc mai departe', mare: true }]) {
    const b = document.createElement('button');
    b.className = mare ? 'btn-mare' : 'f-btn alb';
    b.textContent = t;
    b.onclick = () => (s.remove(), f?.());
    rand.append(b);
  }
  lume.el.append(s);
  sunet('fanfara');
  return s;
}

export class Viata {
  constructor(lume) {
    this.L = lume;
    this.t = 0.04; // momentul zilei (0..1): 0–0.6 zi, apoi apusul, noaptea, răsăritul
    this.rest = 0; // când copilul apasă 🌙 / ☀️: cât mai avem de mers repede până la noapte / zi
    this.lumina = 1;
    const { X, Z } = lume;
    const cx = X / 2;
    const cz = Z / 2;
    // stele pe bolta cerului
    const pz = [];
    const r = (() => {
      let s = 12345;
      return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    })();
    for (let k = 0; k < 260; k++) {
      const a = r() * Math.PI * 2;
      const h = 0.15 + r() * 0.85;
      const rad = 140;
      pz.push(cx + Math.cos(a) * rad * Math.sqrt(1 - h * h), 10 + h * rad, cz + Math.sin(a) * rad * Math.sqrt(1 - h * h));
    }
    const gs = new THREE.BufferGeometry();
    gs.setAttribute('position', new THREE.Float32BufferAttribute(pz, 3));
    this.stele = new THREE.Points(gs, new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    this.stele.visible = false;
    lume.scene.add(this.stele);
    this.luna = new THREE.Sprite(new THREE.SpriteMaterial({ map: cercTex('#fffbe8', '#fffbe800'), fog: false, transparent: true, opacity: 0, depthWrite: false }));
    this.luna.scale.set(14, 14, 1);
    this.luna.position.set(cx - 60, 75, cz - 70);
    lume.scene.add(this.luna);
    // strălucirea lămpilor (noaptea)
    this.texHalo = cercTex('#fff3b0cc', '#fff3b000');
    this.matHalo = new THREE.SpriteMaterial({ map: this.texHalo, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
    this.halouri = new THREE.Group();
    lume.scene.add(this.halouri);
    // animăluțele
    this.animale = [];
    this.matAnimal = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.geoAnimal = {};
    this.texInima = emojiTex('❤️');
    this.texZzz = emojiTex('💤');
    // comoara
    this.com = null;
  }

  /** După ce s-a încărcat insula: animăluțele (după provocările făcute) și comoara zilei. */
  porneste(date) {
    const L = this.L;
    const facute = date?.provocari?.facute || {};
    const lista = date?.provocari?.lista || [];
    const loc = (dx, dz) => ({ x: dx, z: dz });
    const vin = [['gaina', null], ['gaina', null], ['iepuras', null]];
    for (const p of lista) {
      const f = facute[p.id];
      if (!f || !p.animale) continue;
      // în țarc, în iaz, în căsuță, în coteț: lângă locul construit (colțul locului de construit + jumătate din el)
      const mijloc = Number.isFinite(f.x) && Number.isFinite(f.z) ? loc(f.x + (p.zona?.w || 3) / 2, f.z + (p.zona?.d || 3) / 2) : null;
      p.animale.forEach((a, k) => vin.push([a, mijloc ? { x: mijloc.x + (k ? 0.6 : -0.6), z: mijloc.z } : null]));
    }
    vin.forEach(([tip, unde], k) => this.adaugaAnimal(tip, unde, k));
    if (L.singur && L.o.api && date?.comoara && !date.comoara.gasita) {
      this.com = { ...date.comoara };
      // butonul comorii (în coloana uneltelor): arată „cald / rece”; atins, spune ce ai de făcut
      this.pastila = document.createElement('button');
      this.pastila.className = 'lume-unealta comoara';
      this.pastila.title = 'Comoara zilei';
      this.pastila.onclick = (e) => {
        e.stopPropagation();
        const t = this.textComoara();
        L.mesaj(t);
        L.o.spune?.(t.replace(/^\S+\s/, ''));
      };
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.Float32BufferAttribute(new Array(30).fill(0), 3));
      this.scantei = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#fde047', size: 7, sizeAttenuation: false, transparent: true, depthWrite: false }));
      this.scantei.visible = false;
      L.scene.add(this.scantei);
    }
  }
  adaugaAnimal(tip, unde, k) {
    const d = ANIMALE[tip];
    if (!d) return;
    this.geoAnimal[tip] ||= vox(d.parti);
    const m = new THREE.Mesh(this.geoAnimal[tip], this.matAnimal);
    const L = this.L;
    // locul de pornire: cel cerut (în țarc, în iaz…) sau un loc de uscat aproape de mijlocul insulei
    let x = unde?.x;
    let z = unde?.z;
    if (x == null || !this.pamant(x, z, d.inoata)) {
      for (let i = 0; i < 40; i++) {
        const a = (k * 2.4 + i * 0.7) % (Math.PI * 2);
        const rr = 2 + (i % 6);
        x = L.X / 2 + Math.cos(a) * rr;
        z = L.Z / 2 + Math.sin(a) * rr;
        if (this.pamant(x, z, false)) break;
      }
    }
    const g = this.pamant(x, z, true);
    const a = { tip, d, m, x, z, y: g ? g.y : 4, yaw: k * 1.7, tinta: null, astept: 0.5 + (k % 4) * 0.6, sus: 0, vy: 0, urmeaza: 0, faza: k };
    m.position.set(x, a.y, z);
    m.userData.animal = a;
    L.scene.add(m);
    this.animale.push(a);
  }
  /** Unde stă un animăluț în coloana (x, z): pe cel mai de sus cub (sau pe apă, dacă știe să înoate). */
  pamant(x, z, apaBuna) {
    const L = this.L;
    const cx = Math.floor(x);
    const cz = Math.floor(z);
    if (cx < 0 || cz < 0 || cx >= L.X || cz >= L.Z) return null;
    for (let y = L.Y - 1; y >= 0; y--) {
      const v = L.get(cx, y, cz);
      if (!v || v === FLORI || v === USA) continue;
      if (v === APA) return apaBuna ? { y: y + 0.62, apa: true } : null;
      return { y: y + 1, apa: false };
    }
    return null;
  }

  laReconstruire(lampi) {
    this.halouri.clear();
    for (const [x, y, z] of lampi.slice(0, 60)) {
      const s = new THREE.Sprite(this.matHalo);
      s.scale.set(3.2, 3.2, 1);
      s.position.set(x + 0.5, y + 0.5, z + 0.5);
      this.halouri.add(s);
    }
    // un cub pus peste comoară: scânteile rămân, dar trebuie săpat
  }

  eNoapte() {
    return this.lumina < 0.5;
  }
  schimbaZiua() {
    // spre noapte: până la t = 0.72; spre zi: până la t = 1.02 (adică dimineața devreme)
    const tinta = this.eNoapte() ? 1.02 : 0.72;
    let d = tinta - (this.t % 1);
    if (d < 0) d += 1;
    this.rest = d;
    this.L.mesaj(this.eNoapte() ? '☀️ Vine dimineața!' : '🌙 Se face noapte. Aprinde lămpile!');
    ton(this.eNoapte() ? 660 : 440, 0.3, 0, 0.08, 'triangle', this.eNoapte() ? 990 : 330);
    setTimeout(() => this.L.deseneazaUnelte(), 1400);
  }
  /** Cât de luminat e (1 ziua, 0 noaptea) în momentul t. */
  static luminaLa(t) {
    t %= 1;
    if (t < 0.6) return 1;
    if (t < 0.68) return 1 - (t - 0.6) / 0.08;
    if (t < 0.93) return 0;
    return (t - 0.93) / 0.07;
  }

  pas(dt) {
    const L = this.L;
    // ziua merge singură (încet); după 🌙 / ☀️ merge repede până la noapte / zi
    if (this.rest > 0) {
      const k = Math.min(this.rest, dt * 0.35);
      this.t += k;
      this.rest -= k;
    } else this.t += dt / ZI_SEC;
    this.t %= 1;
    const l = Viata.luminaLa(this.t);
    const eraNoapte = this.eNoapte();
    if (Math.abs(l - this.lumina) > 0.002 || !this.gata) {
      this.gata = true;
      this.lumina = l;
      const c = new THREE.Color();
      if (l < 0.5) c.lerpColors(ZI.noapte, ZI.apus, l * 2);
      else c.lerpColors(ZI.apus, ZI.cer, (l - 0.5) * 2);
      L.scene.background.copy(c);
      L.scene.fog.color.copy(c);
      L.hemi.intensity = 0.4 + 1.2 * l;
      L.soare.intensity = 0.15 + 1.35 * l;
      L.mare.material.color.lerpColors(ZI.mareN, ZI.mare, l);
      const n = 1 - l;
      this.stele.visible = n > 0.05;
      this.stele.material.opacity = n * n;
      this.luna.material.opacity = Math.max(0, n * 1.2 - 0.2);
      this.matHalo.opacity = n * 0.9;
      this.halouri.visible = n > 0.05;
      if (eraNoapte !== this.eNoapte()) L.deseneazaUnelte();
    }
    this.pasAnimale(dt);
    this.pasComoara(dt);
  }

  pasAnimale(dt) {
    const L = this.L;
    const p = L.p;
    const ex = L.mod === 'exploreaza';
    const doarme = this.lumina < 0.3;
    const acum = performance.now() / 1000;
    for (const a of this.animale) {
      const d = a.d;
      let merge = false;
      if (a.urmeaza > 0) {
        a.urmeaza -= dt;
        if (ex) {
          const dist = Math.hypot(p.x - a.x, p.z - a.z);
          a.tinta = dist > 1.6 ? { x: p.x, z: p.z } : null;
        }
      } else if (doarme) a.tinta = null;
      else if (!a.tinta) {
        a.astept -= dt;
        if (a.astept <= 0) {
          a.astept = 1 + ((a.faza * 7 + acum * 3) % 3);
          // un loc nou, aproape (rățuștele caută apă)
          for (let i = 0; i < 6; i++) {
            const u = (Math.sin(acum * 13.1 + a.faza * 5.3 + i * 2.1) + 1) * Math.PI;
            const rr = 1.5 + ((acum * 7 + i) % 3);
            const tx = a.x + Math.cos(u) * rr;
            const tz = a.z + Math.sin(u) * rr;
            const g = this.pamant(tx, tz, d.inoata);
            if (g && (!d.inoata || g.apa || i > 3)) {
              a.tinta = { x: tx, z: tz };
              break;
            }
          }
        }
      }
      const aici = this.pamant(a.x, a.z, true) || { y: a.y, apa: false };
      if (a.tinta) {
        const dx = a.tinta.x - a.x;
        const dz = a.tinta.z - a.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.15) a.tinta = null;
        else {
          const unghi = Math.atan2(dx, dz);
          let dif = unghi - a.yaw;
          while (dif > Math.PI) dif -= Math.PI * 2;
          while (dif < -Math.PI) dif += Math.PI * 2;
          a.yaw += dif * Math.min(1, dt * 6);
          const v = d.viteza * (a.urmeaza > 0 ? 2.2 : 1) * dt;
          const nx = a.x + (dx / dist) * v;
          const nz = a.z + (dz / dist) * v;
          const g = this.pamant(nx, nz, d.inoata || aici.apa);
          // pe uscat: cel mult un cub în sus sau în jos; în apă intră doar cine înoată
          if (g && Math.abs(g.y - aici.y) <= 1.05 && (d.inoata || !g.apa)) {
            a.x = nx;
            a.z = nz;
            merge = true;
          } else a.tinta = null;
        }
      }
      const jos = (this.pamant(a.x, a.z, true) || aici).y;
      a.y += (jos - a.y) * Math.min(1, dt * 12);
      if (a.sus > 0 || a.vy > 0) {
        a.vy -= 14 * dt;
        a.sus = Math.max(0, a.sus + a.vy * dt);
        if (!a.sus) a.vy = 0;
      }
      const pas = merge && !aici.apa ? Math.abs(Math.sin(acum * (d.sare ? 9 : 14) + a.faza)) * (d.sare ? 0.22 : 0.05) : 0;
      a.m.position.set(a.x, a.y + a.sus + pas, a.z);
      a.m.rotation.y = a.yaw;
      // noaptea: dorm (💤)
      if (doarme && !a.urmeaza) {
        if (!a.zzz) {
          a.zzz = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.texZzz, depthWrite: false }));
          a.zzz.scale.set(0.45, 0.45, 1);
          L.scene.add(a.zzz);
        }
        a.zzz.visible = true;
        a.zzz.position.set(a.x + 0.2, a.y + 0.85 + Math.sin(acum * 2 + a.faza) * 0.08, a.z);
      } else if (a.zzz) a.zzz.visible = false;
      if (a.inima) {
        a.inima.t -= dt;
        a.inima.s.position.set(a.x, a.y + 0.9 + (1.2 - a.inima.t) * 0.6, a.z);
        a.inima.s.material.opacity = Math.min(1, a.inima.t * 2);
        if (a.inima.t <= 0) {
          L.scene.remove(a.inima.s);
          a.inima.s.material.dispose();
          a.inima = null;
        }
      }
    }
  }

  /** Copilul a atins ecranul: dacă raza nimerește un animăluț, el sare, se bucură și te urmează. */
  atinge(raycaster) {
    if (!this.animale.length) return false;
    const hit = raycaster.intersectObjects(this.animale.map((a) => a.m), false)[0];
    if (!hit || hit.distance > 40) return false;
    const a = hit.object.userData.animal;
    a.vy = 4.2;
    a.sus = 0.01;
    a.urmeaza = this.L.mod === 'exploreaza' ? 12 : 0;
    a.tinta = null;
    if (!a.inima) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.texInima, depthWrite: false, transparent: true }));
      s.scale.set(0.5, 0.5, 1);
      this.L.scene.add(s);
      a.inima = { s, t: 1.2 };
    } else a.inima.t = 1.2;
    const f = { gaina: 880, iepuras: 1200, oaie: 300, rata: 520, pisica: 760, purcel: 240 }[a.tip] || 600;
    ton(f, 0.12, 0, 0.1, 'square', f * 0.8);
    ton(f * 1.1, 0.12, 0.14, 0.1, 'square', f * 0.7);
    this.L.mesaj(`${a.d.strigat} ${a.d.nume}${a.urmeaza ? ' vine după tine!' : ' se bucură!'}`);
    return true;
  }

  // ---------- 🗝️ comoara zilei ----------
  pasComoara(dt) {
    const c = this.com;
    if (!c || !this.pastila) return;
    const L = this.L;
    const p = L.p;
    if (c.gasita) return;
    const ex = L.mod === 'exploreaza';
    const d = Math.hypot(p.x - (c.x + 0.5), p.z - (c.z + 0.5)) + Math.max(0, Math.abs(p.y - (c.y + 1)) - 1) * 0.5;
    // cât de aproape ești: 3 fierbinte, 2 cald, 1 călduț, 0 rece (-1 = în Construiește)
    const nivel = !ex ? -1 : d < 2 ? 3 : d < 4.5 ? 2 : d < 8 ? 1 : 0;
    if (nivel !== this.nivelComoara) {
      this.nivelComoara = nivel;
      const [ic, t] = [['🗝️', 'Comoara'], ['❄️', 'Rece'], ['🌤️', 'Călduț'], ['☀️', 'Cald'], ['🔥', 'Fierbinte']][nivel + 1];
      this.pastila.innerHTML = `<span class="ic">${ic}</span><small>${t}</small>`;
      this.pastila.classList.toggle('fierbinte', nivel === 3);
      if (nivel === 3 && !this.aSpusFierbinte) {
        this.aSpusFierbinte = true;
        L.mesaj(this.textComoara());
      }
    }
    // scântei deasupra comorii, când ești aproape (și mereu în Construiește, de departe nu se văd bine)
    const vezi = ex ? d < 4 : false;
    this.scantei.visible = vezi;
    if (vezi) {
      const t = performance.now() / 1000;
      const a = this.scantei.geometry.getAttribute('position');
      for (let k = 0; k < 10; k++) {
        const u = t * 1.5 + k * 0.63;
        a.setXYZ(k, c.x + 0.5 + Math.cos(u) * 0.55, c.y + 1.05 + ((t * 0.6 + k * 0.1) % 1) * 1.1, c.z + 0.5 + Math.sin(u) * 0.55);
      }
      a.needsUpdate = true;
      this.scantei.material.opacity = 0.6 + Math.sin(t * 8) * 0.4;
    }
    // locul comorii e gol (săpat altfel): ajunge să treci prin el
    if (ex && !L.get(c.x, c.y, c.z) && Math.hypot(p.x - (c.x + 0.5), p.z - (c.z + 0.5)) < 1 && Math.abs(p.y - c.y) < 1.6) this.gaseste();
  }
  textComoara() {
    return ['🗝️ Comoara zilei e ascunsă sub un cub de pe insulă. Caut-o în 🚶 Explorează!', '❄️ Rece. Comoara e departe, mergi în altă parte!', '🌤️ Călduț. Te apropii de comoară…', '☀️ Cald! Comoara e aproape!', '🔥 Fierbinte! Sapă cubul care strălucește!'][(this.nivelComoara ?? -1) + 1];
  }
  /** Un cub săpat de copil: poate era chiar comoara. */
  sapat(x, y, z) {
    const c = this.com;
    if (c && !c.gasita && c.x === x && c.y === y && c.z === z) this.gaseste();
  }
  async gaseste() {
    const c = this.com;
    if (!c || c.gasita || this.cauta) return;
    this.cauta = true;
    const L = this.L;
    try {
      await L.salveazaSigur();
      const r = await L.o.api('comoara', { x: c.x, y: c.y, z: c.z });
      c.gasita = true;
      L.setInventar(r.inventar);
      this.scantei.visible = false;
      this.pastila.remove();
      this.pastila = null;
      L.deseneazaUnelte();
      const { ICON } = await import('./lume.js');
      sarbatoare(L, { icon: '🗝️', titlu: 'Ai găsit comoara zilei!', text: 'În cufăr erau cuburi pentru insula ta. Mâine e ascunsă altă comoară, în alt loc!', premii: [`+${r.primit.n} ${ICON[r.primit.id] || ''} ${r.primit.nume}`] });
      L.o.spune?.('Bravo! Ai găsit comoara zilei!');
    } catch (e) {
      L.mesaj(e.message);
      if (/găsit deja/.test(e.message)) c.gasita = true;
    } finally {
      this.cauta = false;
    }
  }

  distruge() {
    this.pastila?.remove();
    for (const g of Object.values(this.geoAnimal)) g.dispose();
  }
}

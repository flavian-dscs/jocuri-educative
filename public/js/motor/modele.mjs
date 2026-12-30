// ⚡ Motorul „Scânteia”: modelele.
//  - figurine din cutii colorate, lipite într-o singură geometrie cu culori pe vârfuri (ca animăluțele din lume-viata.js):
//    copilul (meșterul), cufărul, roata morii;
//  - mascotele noastre ca panouri care stau mereu cu fața spre cameră (billboard), din /img/mascote/<nume>-192.webp
//    (câțiva KB fiecare), cu numele deasupra;
//  - o lumină de bec (sprite cald) pentru farul aprins.
// `vox` e copiat din public/js/lume-viata.js; textSprite din public/js/lume.js (de unificat după mutarea jocurilor vechi).
import * as THREE from '/vendor/three/three.module.min.js';
import { miscareRedusa } from './calitate.mjs';

/** O formă din cutii: [lățime, înălțime, adâncime, x, y (jos), z, culoare]. */
export function vox(parti) {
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
const matVox = () => new THREE.MeshLambertMaterial({ vertexColors: true });

/** Un text care stă mereu cu fața spre cameră (numele personajului). */
export function textSprite(text, inaltime = 0.4) {
  const cv = document.createElement('canvas');
  const g = cv.getContext('2d');
  const font = '700 40px system-ui, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + 32;
  cv.width = w;
  cv.height = 60;
  g.font = font;
  g.fillStyle = '#ffffffee';
  g.beginPath();
  g.roundRect(0, 4, w, 52, 26);
  g.fill();
  g.fillStyle = '#1e293b';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, 32);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false }));
  sp.scale.set((inaltime * w) / 60, inaltime, 1);
  sp.renderOrder = 5;
  return sp;
}

/** Meșterul (copilul): o figurină din cutii; culoarea bluzei după fată/băiat (din profilul copilului). */
export function mester(gen = 'M') {
  const bluza = gen === 'F' ? '#ec4899' : '#2563eb';
  const g = vox([
    [0.18, 0.62, 0.2, -0.11, 0, 0, '#1e3a8a'], [0.18, 0.62, 0.2, 0.11, 0, 0, '#1e3a8a'], // picioarele
    [0.5, 0.6, 0.28, 0, 0.62, 0, bluza], // trupul
    [0.14, 0.52, 0.16, -0.33, 0.66, 0, bluza], [0.14, 0.52, 0.16, 0.33, 0.66, 0, bluza], // brațele
    [0.42, 0.42, 0.4, 0, 1.22, 0, '#f5c9a0'], // capul
    [0.46, 0.14, 0.44, 0, 1.6, 0, gen === 'F' ? '#7c2d12' : '#422006'], // părul
    [0.06, 0.06, 0.02, -0.09, 1.42, -0.2, '#111827'], [0.06, 0.06, 0.02, 0.09, 1.42, -0.2, '#111827'], // ochii (spre -z = înainte)
    [0.5, 0.1, 0.12, 0, 0.9, -0.18, '#facc15'], // centura de meșter
  ]);
  const m = new THREE.Mesh(g, matVox());
  const grup = new THREE.Group();
  grup.add(m);
  grup.userData.corp = m;
  return grup;
}

/** Mascota ca panou (billboard), cu numele deasupra. */
export function mascota(nume, eticheta, inaltime = 1.5) {
  const grup = new THREE.Group();
  const tex = new THREE.TextureLoader().load(`/img/mascote/${nume}-192.webp`);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, alphaTest: 0.3 }));
  sp.scale.set(inaltime, inaltime, 1);
  sp.position.y = inaltime / 2;
  grup.add(sp);
  const t = textSprite(eticheta, 0.36);
  t.position.y = inaltime + 0.3;
  grup.add(t);
  grup.userData.panou = sp;
  grup.userData.eticheta = t;
  return grup;
}

/** Semnul de deasupra personajului care are ceva pentru copil („!” galben, „💬”). */
export function semn(text = '❗') {
  const sp = textSprite(text, 0.5);
  sp.material.depthTest = true;
  return sp;
}

/** Cufărul cu ghicitori. */
export function cufar() {
  return new THREE.Mesh(vox([
    [0.8, 0.45, 0.55, 0, 0, 0, '#92400e'], [0.84, 0.18, 0.59, 0, 0.45, 0, '#b45309'],
    [0.86, 0.06, 0.06, 0, 0.3, -0.29, '#facc15'], [0.12, 0.16, 0.04, 0, 0.32, -0.3, '#fde047'],
  ]), matVox());
}

/** Roata morii (se învârte când moara merge): butuc, spițe și palete. */
export function roataMorii() {
  const parti = [[0.7, 0.2, 0.2, 0, -0.1, 0, '#5b3a1e']]; // osia, de-a lungul lui x
  const grup = new THREE.Group();
  for (let k = 0; k < 8; k++) {
    const g = new THREE.Mesh(vox([[0.08, 0.5, 0.5, 0, 0, 0, '#a16207'], [0.06, 0.18, 0.62, 0, 0.5, 0, '#c49a5c']]), matVox());
    g.rotation.x = (k * Math.PI) / 4;
    grup.add(g);
  }
  grup.add(new THREE.Mesh(vox(parti), matVox()));
  return grup;
}

/** Lumina caldă a becului aprins. */
export function lumina(raza = 3) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,248,200,1)');
  gr.addColorStop(0.35, 'rgba(255,220,120,0.6)');
  gr.addColorStop(1, 'rgba(255,200,80,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  sp.scale.set(raza, raza, 1);
  return sp;
}

/** Legănatul la mers (doar dacă nu e cerută mișcarea redusă). */
export function leagana(grup, merge, t) {
  const corp = grup.userData.corp || grup.userData.panou;
  if (!corp) return;
  if (miscareRedusa()) {
    corp.position.y = grup.userData.panou ? corp.scale.y / 2 : 0;
    return;
  }
  const baza = grup.userData.panou ? corp.scale.y / 2 : 0;
  corp.position.y = baza + (merge ? Math.abs(Math.sin(t * 9)) * 0.08 : Math.sin(t * 2) * 0.02);
}

/** Lumina scenei pentru figurinele din cutii (lumea are lumina ei în shader). */
export function lumini(scene) {
  scene.add(new THREE.HemisphereLight('#ffffff', '#6b8a5a', 2.2));
  const s = new THREE.DirectionalLight('#fff3d6', 1.2);
  s.position.set(30, 50, 20);
  scene.add(s);
}
export { THREE };

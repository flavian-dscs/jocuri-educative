// Scena 3D din capul paginii: cuburi cu litere și cifre, stele, zaruri și forme colorate care plutesc.
import * as THREE from '../vendor/three.module.min.js';

const canvas = document.getElementById('scena3d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function porneste() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    canvas.remove();
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 18);

  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const soare = new THREE.DirectionalLight(0xffffff, 2.2);
  soare.position.set(5, 8, 10);
  scene.add(soare);
  const roz = new THREE.PointLight(0xff2e88, 60, 40);
  roz.position.set(-8, -4, 6);
  scene.add(roz);
  const turcoaz = new THREE.PointLight(0x00c9b7, 60, 40);
  turcoaz.position.set(9, 5, 4);
  scene.add(turcoaz);

  const CULORI = [0xff2e88, 0xff8a00, 0xffd319, 0x00c9b7, 0x2d7dff, 0x7b2ff7, 0x2ed47a];
  const SIMBOLURI = ['A', '7', '+', 'Ă', '3', '?', 'B', '×', 'Ș', '5', '=', 'Î', '9', '★'];

  // Fețele cuburilor: o literă/cifră albă pe fundal colorat.
  const textura = (simbol, culoare) => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#' + culoare.toString(16).padStart(6, '0');
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(255,255,255,.25)';
    g.fillRect(8, 8, 112, 112);
    g.fillStyle = '#fff';
    g.font = '800 84px "Baloo 2", Nunito, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(simbol, 64, 70);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  // Steaua în 5 colțuri, extrudată.
  const stea = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.45 : 1;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i) stea.lineTo(x, y); else stea.moveTo(x, y);
  }
  const steaGeo = new THREE.ExtrudeGeometry(stea, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
  steaGeo.center();

  const forme = [];
  const lat = innerWidth < 700;
  const N = lat ? 14 : 26;
  for (let i = 0; i < N; i++) {
    const culoare = CULORI[i % CULORI.length];
    let mesh;
    const tip = i % 5;
    if (tip === 0 || tip === 3) {
      const mats = [];
      for (let f = 0; f < 6; f++) {
        mats.push(new THREE.MeshStandardMaterial({ map: textura(SIMBOLURI[(i + f) % SIMBOLURI.length], CULORI[(i + f) % CULORI.length]), roughness: 0.45 }));
      }
      mesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), mats);
    } else if (tip === 1) {
      mesh = new THREE.Mesh(steaGeo, new THREE.MeshStandardMaterial({ color: 0xffd319, roughness: 0.3, metalness: 0.2, emissive: 0x553300 }));
    } else if (tip === 2) {
      mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 0), new THREE.MeshStandardMaterial({ color: culoare, roughness: 0.35, flatShading: true }));
    } else {
      mesh = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.28, 18, 40), new THREE.MeshStandardMaterial({ color: culoare, roughness: 0.3 }));
    }
    // împrăștiate în jurul textului, mai mult spre dreapta pe ecrane late
    // pe telefon formele stau mai în spate și pe margini, ca să nu acopere textul
    const x = lat ? (i % 2 ? 1 : -1) * (3 + Math.random() * 4) : (Math.random() - 0.3) * 30;
    const y = (Math.random() - 0.5) * (lat ? 22 : 16);
    const z = lat ? -6 - Math.random() * 8 : -Math.random() * 12 + 2;
    mesh.position.set(x, y, z);
    mesh.rotation.set(Math.random() * 6, Math.random() * 6, 0);
    const s = 0.6 + Math.random() * 0.8;
    mesh.scale.setScalar(s);
    mesh.userData = { s, baza: mesh.position.clone(), faza: Math.random() * 6.28, viteza: 0.3 + Math.random() * 0.6, rot: (Math.random() - 0.5) * 0.02 };
    scene.add(mesh);
    forme.push(mesh);
  }

  // Confetti mărunt în fundal.
  const nr = 400;
  const poz = new Float32Array(nr * 3);
  const col = new Float32Array(nr * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < nr; i++) {
    poz[i * 3] = (Math.random() - 0.5) * 50;
    poz[i * 3 + 1] = (Math.random() - 0.5) * 30;
    poz[i * 3 + 2] = -Math.random() * 25 - 3;
    tmp.setHex(CULORI[i % CULORI.length]);
    col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(poz, 3));
  pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const puncte = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.14, vertexColors: true, transparent: true, opacity: 0.9 }));
  scene.add(puncte);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  // „Lovește” formele: click/tap → se rotesc și sar.
  const ray = new THREE.Raycaster();
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -((e.clientY - r.top) / r.height) * 2 + 1 }, camera);
    const hit = ray.intersectObjects(forme)[0];
    if (hit) hit.object.userData.impuls = 1;
  });

  const potriveste = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  potriveste();
  addEventListener('resize', potriveste);

  let vizibil = true;
  new IntersectionObserver(([e]) => { vizibil = e.isIntersecting; }).observe(canvas);

  const ceas = new THREE.Clock();
  const cadru = () => {
    requestAnimationFrame(cadru);
    if (!vizibil) return;
    const t = ceas.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    camera.position.x = mouse.x * 1.6;
    camera.position.y = -mouse.y * 1.1 - scrollY * 0.004;
    camera.lookAt(0, -scrollY * 0.004, 0);
    for (const m of forme) {
      const u = m.userData;
      m.position.y = u.baza.y + Math.sin(t * u.viteza + u.faza) * 0.6;
      m.position.x = u.baza.x + Math.cos(t * u.viteza * 0.7 + u.faza) * 0.3;
      const imp = u.impuls || 0;
      m.rotation.x += 0.004 + u.rot + imp * 0.25;
      m.rotation.y += 0.006 + u.rot + imp * 0.25;
      if (imp) {
        m.scale.setScalar(u.s * (1 + Math.sin(imp * Math.PI) * 0.4));
        u.impuls = Math.max(0, imp - 0.02);
      }
    }
    puncte.rotation.y = t * 0.02;
    renderer.render(scene, camera);
  };
  if (reduce) {
    renderer.render(scene, camera);
  } else {
    cadru();
  }
}

// Fonturile trebuie încărcate înainte să desenăm literele pe cuburi.
(document.fonts ? document.fonts.load('800 84px "Baloo 2"').catch(() => {}) : Promise.resolve()).then(porneste);

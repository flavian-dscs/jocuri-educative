// 🔧 Piese de construit: atelierul 3D (acasă, la cei mici și pe tabla clasei / proiectorul grupei).
// Două feluri: după plan (pas cu pas: piesele pasului apar „fantomă”, copilul le pune la locul lor) și liber (construiește ce
// vrea, pe placa nivelului lui). Atingere scurtă = pune piesa unde arată degetul; tras cu degetul = rotește placa.
// Fără WebGL, atelierul arată pașii desenați (fișa) și spune de ce: nimic nu se blochează.
// Nimic de aici nu trimite date: cine îl folosește primește la final { corect, piese } prin opt.laGata și decide ce face.
import * as THREE from '/vendor/three/three.module.min.js';
import { CULORI, NIVELURI, MARIMI, numeMarime, toatePiesele, aceeasiPiesa, cutie } from './piese.mjs';
import { deseneaza } from './desen.mjs';
import { intreaba } from '../dialog-familie.js';

const BUTON = 1; // lățimea unui buton în lumea 3D
const INALT = 1.2; // înălțimea unei piese
const el = (tag, attrs = {}, ...copii) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

function stil() {
  if (document.getElementById('piese-atelier-stil')) return;
  document.head.append(el('style', { id: 'piese-atelier-stil' }, `
.pa { display: flex; flex-direction: column; gap: 8px; width: 100%; font-family: inherit; }
.pa-scena { position: relative; width: 100%; height: min(62vh, 560px); min-height: 300px; border-radius: 18px; overflow: hidden; background: linear-gradient(#dbeafe, #f0f9ff); touch-action: none; }
.pa-scena canvas { display: block; width: 100%; height: 100%; }
.pa-pas { display: flex; gap: 10px; align-items: center; background: #fff; border-radius: 14px; padding: 8px 12px; box-shadow: 0 2px 0 #e2e8f0; }
.pa-pas .nr { font-weight: 900; color: #7c3aed; white-space: nowrap; }
.pa-pas .txt { flex: 1; font-size: 1.05rem; line-height: 1.35; }
.pa-pas svg { width: 110px; height: auto; flex: none; }
.pa-bara { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; }
.pa-bara button { min-width: 44px; min-height: 44px; border-radius: 12px; border: 2px solid #e2e8f0; background: #fff; font: inherit; font-weight: 800; cursor: pointer; padding: 4px 10px; }
.pa-bara button.ales { border-color: #7c3aed; box-shadow: 0 0 0 3px #ddd6fe; }
.pa-bara button:disabled { opacity: .45; cursor: default; }
.pa-cul { width: 44px; height: 44px; padding: 0 !important; }
.pa-mesaj { position: absolute; left: 50%; top: 12px; transform: translateX(-50%); background: rgba(255,255,255,.95); border-radius: 999px; padding: 6px 16px; font-weight: 800; box-shadow: 0 2px 8px rgba(0,0,0,.12); pointer-events: none; transition: opacity .3s; max-width: 92%; text-align: center; }
.pa-colt { position: absolute; right: 8px; bottom: 8px; display: flex; flex-direction: column; gap: 6px; }
.pa-colt button { width: 44px; height: 44px; border-radius: 50%; border: 0; background: rgba(255,255,255,.92); font-size: 1.2rem; box-shadow: 0 2px 6px rgba(0,0,0,.15); cursor: pointer; }
.pa-intrebare { background: #fff; border-radius: 16px; padding: 14px; text-align: center; box-shadow: 0 2px 0 #e2e8f0; }
.pa-intrebare h3 { margin: 0 0 10px; }
.pa-var { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.pa-var button { min-width: 64px; min-height: 52px; border-radius: 14px; border: 2px solid #c4b5fd; background: #f5f3ff; font: inherit; font-size: 1.2rem; font-weight: 800; cursor: pointer; }
.pa-var button.bine { background: #dcfce7; border-color: #22c55e; }
.pa-var button.rau { background: #fee2e2; border-color: #f87171; }
.pa-fara { background: #fff7ed; border-radius: 14px; padding: 12px; }
.pa-fara-pasi { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.pa-fara-pasi figure { margin: 0; background: #fff; border-radius: 10px; padding: 6px; text-align: center; }
.pa-fara-pasi svg { width: 100%; height: auto; }
.pa-mare .pa-scena { height: min(calc(100vh - 340px), 760px); }
:fullscreen .pa-mare .pa-scena { height: calc(100vh - 230px); }
.pa-mare .pa-pas .txt { font-size: 1.5rem; }
.pa-simplu .pa-bara { gap: 8px; }
.pa-simplu .pa-bara button { min-width: 60px; min-height: 60px; border-radius: 16px; font-size: 1.6rem; padding: 4px 8px; }
.pa-simplu .pa-bara button svg { width: 58px; height: 44px; display: block; }
.pa-simplu .pa-cul { width: 52px !important; min-width: 52px !important; height: 52px; min-height: 52px !important; border-radius: 50% !important; }
.pa-simplu .pa-mesaj { font-size: 2rem; padding: 4px 18px; }
.pa-simplu .pa-bara button.sigur { background: #fee2e2; border-color: #f87171; }
.pa-simplu .pa-scena { height: min(56vh, 520px); min-height: 260px; }
`));
}

/** Are dispozitivul WebGL? */
export function areWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/**
 * Pornește atelierul în `loc`.
 * opt: { fisa } pentru construit după plan, sau { nivel } pentru construit liber;
 *      mare (pe tablă / proiector: texte mari), cuIntrebare (implicit da, la plan), ton(fel), laGata({ corect, piese, fisa }),
 *      salvat (piesele construite liber data trecută), laSalvare(piese) (liber: la fiecare schimbare).
 * Întoarce { opreste() }.
 */
export function atelier(loc, opt = {}) {
  stil();
  const fisa = opt.fisa || null;
  const N = NIVELURI[fisa?.nivel || opt.nivel] || NIVELURI.c2;
  const PLACA = N.placa;
  const mici = ['g3', 'g4', 'g5'].includes(fisa?.nivel || opt.nivel);
  // simplu (cei mici, 3–6 ani, construit liber): puține piese mari desenate (fără „2×4”), culori mari, fără niciun text
  // de citit (doar ✋ / 👆), iar 🧹 cere a doua atingere în loc de întrebarea scrisă
  const simplu = !!opt.simplu && !fisa;
  const ton = opt.ton || (() => {});
  const radacina = el('div', { class: `pa${opt.mare ? ' pa-mare' : ''}${simplu ? ' pa-simplu' : ''}` });
  loc.replaceChildren(radacina);

  if (!areWebGL()) {
    radacina.append(el('div', { class: 'pa-fara' }, el('b', {}, 'Construcția 3D nu merge pe acest dispozitiv.'), ' ',
      fisa ? 'Iată pașii desenați: construiți cu piese adevărate, după desen.' : 'Puteți construi cu piese adevărate, după fișele de construit.'));
    if (fisa) {
      const puse = [];
      radacina.append(el('div', { class: 'pa-fara-pasi' }, fisa.pasi.map((p, k) => {
        const d = deseneaza(puse.slice(), p.piese, {});
        puse.push(...p.piese);
        const f = el('figure', {}, el('figcaption', {}, `${k + 1}. ${p.text}`));
        f.insertAdjacentHTML('afterbegin', d.svg);
        return f;
      })));
    }
    return { opreste() {} };
  }

  // ---------------------------------------------------------------- scena
  const scena = el('div', { class: 'pa-scena' });
  const mesaj = el('div', { class: 'pa-mesaj', style: { opacity: 0 } });
  scena.append(mesaj);
  let tMesaj = 0;
  const spune = (t, ms = 2200) => {
    mesaj.textContent = t;
    mesaj.style.opacity = 1;
    clearTimeout(tMesaj);
    tMesaj = setTimeout(() => (mesaj.style.opacity = 0), ms);
  };
  const renderer = new THREE.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2 });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0xe0f2fe);
  scena.prepend(renderer.domElement);
  const lume = new THREE.Scene();
  lume.add(new THREE.HemisphereLight(0xffffff, 0x8ea4bf, 1.15));
  const soare = new THREE.DirectionalLight(0xffffff, 1.4);
  soare.position.set(-6, 14, 9);
  lume.add(soare);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
  const centru = new THREE.Vector3(PLACA / 2, 0, PLACA / 2);
  let unghi = Math.PI / 4;
  let inaltime = 0.85; // unghiul de sus (radiani)
  let dist = PLACA * 1.9;
  const aseazaCamera = () => {
    camera.position.set(centru.x + Math.sin(unghi) * Math.cos(inaltime) * dist, Math.sin(inaltime) * dist, centru.z + Math.cos(unghi) * Math.cos(inaltime) * dist);
    camera.lookAt(centru);
  };
  // placa: verde, cu butoni
  const placa = new THREE.Group();
  const baza = new THREE.Mesh(new THREE.BoxGeometry(PLACA, 0.3, PLACA), new THREE.MeshLambertMaterial({ color: 0x66bb6a }));
  baza.position.set(PLACA / 2, -0.15, PLACA / 2);
  baza.userData.placa = true;
  placa.add(baza);
  const butonGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 14);
  const butonPlaca = new THREE.InstancedMesh(butonGeo, new THREE.MeshLambertMaterial({ color: 0x81c784 }), PLACA * PLACA);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < PLACA; i++) for (let j = 0; j < PLACA; j++) butonPlaca.setMatrixAt(i * PLACA + j, m4.makeTranslation(i + 0.5, 0.1, j + 0.5));
  placa.add(butonPlaca);
  lume.add(placa);

  // ---------------------------------------------------------------- piese
  const materiale = {};
  const mat = (c, fantoma) => (materiale[c + (fantoma ? '-f' : '')] ||= fantoma
    ? new THREE.MeshLambertMaterial({ color: CULORI[c]?.hex || '#999', transparent: true, opacity: 0.45, depthWrite: false })
    : new THREE.MeshLambertMaterial({ color: CULORI[c]?.hex || '#999' }));
  const matContur = new THREE.LineBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.9 });
  const geoCutii = {};
  const geoCutie = (l, w) => (geoCutii[`${l}x${w}`] ||= new THREE.BoxGeometry(l * BUTON - 0.04, INALT - 0.02, w * BUTON - 0.04));
  function mesh(p, fantoma = false) {
    const g = new THREE.Group();
    const corp = new THREE.Mesh(geoCutie(p.l, p.w), mat(p.c, fantoma));
    corp.position.set(p.l / 2, INALT / 2, p.w / 2);
    g.add(corp);
    // fantoma are contur (o piesă verde pe placa verde se vede și așa), care pulsează ușor
    if (fantoma) {
      const contur = new THREE.LineSegments(new THREE.EdgesGeometry(geoCutie(p.l, p.w)), matContur);
      contur.position.copy(corp.position);
      g.add(contur);
    }
    for (let i = 0; i < p.l; i++) for (let j = 0; j < p.w; j++) {
      const b = new THREE.Mesh(butonGeo, mat(p.c, fantoma));
      b.position.set(i + 0.5, INALT + 0.1, j + 0.5);
      g.add(b);
    }
    g.position.set(p.x, p.z * INALT, p.y);
    g.traverse((o) => (o.userData.piesa = p));
    return g;
  }
  const puse = []; // { p, g }
  const ocupat = new Map(); // "x,y,z" → piesa
  const k3 = (x, y, z) => `${x},${y},${z}`;
  const marcheaza = (p, cu) => {
    for (let dx = 0; dx < p.l; dx++) for (let dy = 0; dy < p.w; dy++) {
      if (cu) ocupat.set(k3(p.x + dx, p.y + dy, p.z), p);
      else ocupat.delete(k3(p.x + dx, p.y + dy, p.z));
    }
  };
  function pune(p) {
    const g = mesh(p);
    lume.add(g);
    puse.push({ p, g });
    marcheaza(p, true);
  }
  function scoateUltima() {
    const u = puse.pop();
    if (!u) return null;
    lume.remove(u.g);
    marcheaza(u.p, false);
    return u.p;
  }
  /** Cât de sus ajunge o piesă de l×w pusă cu colțul la (x, y): pe cea mai înaltă piesă de sub ea. */
  function inaltimeLa(x, y, l, w) {
    let z = 0;
    for (let dx = 0; dx < l; dx++) for (let dy = 0; dy < w; dy++) for (let zz = 30; zz >= 0; zz--) if (ocupat.has(k3(x + dx, y + dy, zz))) { z = Math.max(z, zz + 1); break; }
    return z;
  }

  // ---------------------------------------------------------------- alegerea piesei
  const marimi = simplu && opt.marimi?.length ? opt.marimi.map(([a, b]) => [Math.min(a, b), Math.max(a, b)])
    : (N.marimi ? MARIMI.filter(([a, b]) => N.marimi.includes(numeMarime(a, b))) : MARIMI).filter(([a, b]) => a <= b);
  const culori = simplu && opt.culori?.length ? opt.culori.filter((c) => CULORI[c]) : Object.keys(CULORI);
  let ales = { l: marimi[marimi.length - 1][0], w: marimi[marimi.length - 1][1], c: culori.includes('rosu') ? 'rosu' : culori[0] };
  // la cei mici, butonul mărimii e piesa desenată (în culoarea aleasă), nu „2×4”
  const desenMarime = (a, b) => {
    const s2 = el('span', { 'aria-hidden': 'true' });
    s2.innerHTML = deseneaza([], [{ x: 0, y: 0, z: 0, l: b, w: a, c: ales.c }]).svg;
    return s2;
  };
  let intors = false;
  const dim = () => (intors ? { l: ales.w, w: ales.l } : { l: ales.l, w: ales.w });
  const bara = el('div', { class: 'pa-bara', role: 'toolbar', 'aria-label': 'Piesa aleasă' });
  const barCul = el('div', { class: 'pa-bara', role: 'toolbar', 'aria-label': 'Culoarea' });
  function deseneazaBara() {
    bara.replaceChildren(
      ...marimi.map(([a, b]) => el('button', { type: 'button', class: ales.l === a && ales.w === b ? 'ales' : null, title: `Piesa de ${a}×${b}`, 'aria-label': `Piesa de ${a}×${b}`, onclick: () => { ales = { ...ales, l: a, w: b }; ton('atinge'); deseneazaBara(); arataUmbra(); } }, simplu ? desenMarime(a, b) : `${a}×${b}`)),
      el('button', { type: 'button', title: 'Întoarce piesa', 'aria-label': 'Întoarce piesa', onclick: () => { intors = !intors; ton('atinge'); arataUmbra(); if (!simplu) spune(intors ? 'Piesa e întoarsă' : 'Piesa e dreaptă', 1000); } }, '🔄'),
    );
    barCul.replaceChildren(...culori.map((c) => el('button', { type: 'button', class: `pa-cul${ales.c === c ? ' ales' : ''}`, title: CULORI[c].nume, 'aria-label': CULORI[c].nume, style: { background: CULORI[c].hex }, onclick: () => { ales = { ...ales, c }; ton('atinge'); deseneazaBara(); arataUmbra(); } })));
  }

  // umbra: unde ar cădea piesa
  let umbra = null;
  let tinta = null; // { x, y, z }
  function arataUmbra() {
    if (umbra) lume.remove(umbra);
    umbra = null;
    if (!tinta) return;
    const { l, w } = dim();
    const x = Math.max(0, Math.min(PLACA - l, tinta.x));
    const y = Math.max(0, Math.min(PLACA - w, tinta.y));
    umbra = mesh({ x, y, z: inaltimeLa(x, y, l, w), l, w, c: ales.c }, true);
    lume.add(umbra);
  }

  // ---------------------------------------------------------------- planul
  let pas = 0;
  let fantome = [];
  const asteptate = () => (fisa ? fisa.pasi[pas]?.piese.filter((q) => !puse.some((u) => aceeasiPiesa(u.p, q))) || [] : []);
  const panouPas = el('div', { class: 'pa-pas', 'aria-live': 'polite' });
  function arataPas() {
    for (const f of fantome) lume.remove(f);
    fantome = [];
    if (!fisa) return;
    const ram = asteptate();
    if (!ram.length) {
      if (pas < fisa.pasi.length - 1) {
        pas++;
        ton('bine');
        spune(`Bravo! Pasul ${pas + 1}`);
        return arataPas();
      }
      return gata();
    }
    for (const q of ram) {
      const f = mesh(q, true);
      fantome.push(f);
      lume.add(f);
    }
    const vechi = fisa.pasi.slice(0, pas).flatMap((x) => x.piese);
    const d = deseneaza(vechi, fisa.pasi[pas].piese, {});
    panouPas.innerHTML = d.svg;
    panouPas.prepend(el('span', { class: 'nr' }, `Pasul ${pas + 1}/${fisa.pasi.length}`), el('span', { class: 'txt' }, fisa.pasi[pas].text));
    // la cei mici, piesa următoare e aleasă singură (mărimea și culoarea); cei mari aleg ei
    if (mici) {
      const q = ram[0];
      ales = { l: Math.min(q.l, q.w), w: Math.max(q.l, q.w), c: q.c };
      intors = q.l > q.w;
      deseneazaBara();
    }
  }

  // ---------------------------------------------------------------- atingeri
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  function tintaDin(ev) {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const obiecte = [baza, ...puse.map((u) => u.g), ...(mici ? fantome : [])];
    const hit = ray.intersectObjects(obiecte, true)[0];
    if (!hit) return null;
    // cei mici: atingerea unei fantome alege exact locul ei
    if (hit.object.parent && fantome.includes(hit.object.parent)) return { fantoma: hit.object.userData.piesa };
    const pt = hit.point.clone().addScaledVector(hit.face ? hit.face.normal : new THREE.Vector3(0, 1, 0), 0.01);
    const { l, w } = dim();
    return { x: Math.floor(pt.x - l / 2 + 0.5), y: Math.floor(pt.z - w / 2 + 0.5) };
  }
  function puneAici(t) {
    if (t.fantoma) {
      const q = t.fantoma;
      if (!mici && (ales.c !== q.c || numeMarime(ales.l, ales.w) !== numeMarime(q.l, q.w))) return spune('Alege piesa din desen (mărimea și culoarea).');
      pune({ ...q });
      ton('pune');
      return arataPas();
    }
    const { l, w } = dim();
    const x = Math.max(0, Math.min(PLACA - l, t.x));
    const y = Math.max(0, Math.min(PLACA - w, t.y));
    const z = inaltimeLa(x, y, l, w);
    if (z > 24 || (simplu && opt.maxPiese && puse.length >= opt.maxPiese)) return spune(simplu ? '✋' : 'E prea sus!', 1000);
    const p = { x, y, z, l, w, c: ales.c };
    if (fisa) {
      let q = asteptate().find((q2) => aceeasiPiesa(p, q2, false));
      // cei mici (3–6 ani): o atingere oriunde pune piesa ștearsă cea mai apropiată de deget
      if (!q && mici) {
        const d2 = (r) => (r.x + r.l / 2 - (x + l / 2)) ** 2 + (r.y + r.w / 2 - (y + w / 2)) ** 2;
        q = asteptate().sort((a2, b2) => d2(a2) - d2(b2))[0];
        if (q) {
          pune({ ...q });
          ton('pune');
          return arataPas();
        }
      }
      if (!q) return spune('Nu e locul din plan. Uită-te la desen.');
      if (q.c !== p.c) return spune(`Locul e bun! Culoarea din plan e ${CULORI[q.c].nume}.`);
      pune(p);
      ton('pune');
      return arataPas();
    }
    pune(p);
    ton('pune');
    aseazaLocatar();
    opt.laSalvare?.(puse.map((u) => u.p));
  }
  let jos = null;
  const el3 = renderer.domElement;
  el3.addEventListener('pointerdown', (ev) => {
    jos = { x: ev.clientX, y: ev.clientY, u: unghi, h: inaltime, trag: false };
    el3.setPointerCapture?.(ev.pointerId);
  });
  el3.addEventListener('pointermove', (ev) => {
    if (jos) {
      const dx = ev.clientX - jos.x;
      const dy = ev.clientY - jos.y;
      if (Math.hypot(dx, dy) > 8) jos.trag = true;
      if (jos.trag) {
        unghi = jos.u - dx * 0.01;
        inaltime = Math.max(0.25, Math.min(1.45, jos.h + dy * 0.006));
        aseazaCamera();
      }
      return;
    }
    if (ev.pointerType === 'mouse') {
      const t = tintaDin(ev);
      tinta = t && !t.fantoma ? t : null;
      arataUmbra();
    }
  });
  el3.addEventListener('pointerup', (ev) => {
    const j = jos;
    jos = null;
    if (!j || j.trag) return;
    const t = tintaDin(ev);
    if (t) puneAici(t);
    tinta = null;
    arataUmbra();
  });
  el3.addEventListener('pointerleave', () => { tinta = null; arataUmbra(); });
  el3.addEventListener('wheel', (ev) => { ev.preventDefault(); dist = Math.max(PLACA * 0.8, Math.min(PLACA * 3.2, dist * (ev.deltaY > 0 ? 1.1 : 0.9))); aseazaCamera(); }, { passive: false });

  const colt = el('div', { class: 'pa-colt' },
    el('button', { type: 'button', title: 'Mai aproape', 'aria-label': 'Mai aproape', onclick: () => { dist = Math.max(PLACA * 0.8, dist * 0.85); aseazaCamera(); } }, '➕'),
    el('button', { type: 'button', title: 'Mai departe', 'aria-label': 'Mai departe', onclick: () => { dist = Math.min(PLACA * 3.2, dist * 1.15); aseazaCamera(); } }, '➖'),
    el('button', { type: 'button', title: 'Rotește', 'aria-label': 'Rotește placa', onclick: () => { unghi += Math.PI / 4; aseazaCamera(); } }, '🔃'));
  scena.append(colt);

  const butoane = el('div', { class: 'pa-bara' },
    el('button', { type: 'button', 'aria-label': 'Înapoi o piesă', onclick: () => {
      const p = scoateUltima();
      if (!p) return;
      ton('atinge');
      if (fisa) {
        // înapoi și peste pas, dacă piesa scoasă era din pasul de dinainte
        while (pas > 0 && !fisa.pasi[pas].piese.some((q) => puse.some((u) => aceeasiPiesa(u.p, q))) && fisa.pasi[pas - 1].piese.some((q) => aceeasiPiesa(q, p))) pas--;
        arataPas();
      } else {
        aseazaLocatar();
        opt.laSalvare?.(puse.map((u) => u.p));
      }
    } }, simplu ? '↶' : '↶ Înapoi'),
    fisa ? null : el('button', { type: 'button', 'aria-label': 'Șterg tot', onclick: async (ev) => {
      if (!puse.length) return;
      if (simplu) { // prima atingere o pregătește (🗑️), a doua șterge: nimic nu dispare dintr-o atingere scăpată
        const b = ev.currentTarget;
        if (!b.classList.contains('sigur')) {
          ton('atinge');
          b.classList.add('sigur');
          b.textContent = '🗑️';
          setTimeout(() => { if (b.isConnected) { b.classList.remove('sigur'); b.textContent = '🧹'; } }, 3500);
          return;
        }
        b.classList.remove('sigur');
        b.textContent = '🧹';
      } else if (!(await intreaba('Ștergi toată construcția?'))) return;
      ton('atinge');
      while (scoateUltima());
      aseazaLocatar();
      opt.laSalvare?.([]);
    } }, simplu ? '🧹' : '🧹 De la capăt'));

  // ---------------------------------------------------------------- 🐾 cine locuiește în casă (un emoji din albumul copilului)
  let locatar = opt.locatar || null;
  let sprite = null;
  function aseazaLocatar() {
    if (sprite) { lume.remove(sprite); sprite.material.map?.dispose(); sprite.material.dispose(); sprite = null; }
    if (!locatar || !puse.length) return;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    x.font = '104px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(locatar, 64, 70);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    const b = cutie(puse.map((u) => u.p));
    sprite.position.set((b.x0 + b.x1) / 2, 0.95, b.y1 + 0.7);
    sprite.scale.set(1.9, 1.9, 1.9);
    lume.add(sprite);
  }

  // ---------------------------------------------------------------- gata
  const zonaFinal = el('div');
  function gata() {
    for (const f of fantome) lume.remove(f);
    fantome = [];
    ton('gata');
    panouPas.replaceChildren(el('span', { class: 'nr' }, '🎉'), el('span', { class: 'txt' }, `Ai construit: ${fisa.titlu}!`));
    // privire de ansamblu: camera se dă puțin înapoi
    const b = cutie(toatePiesele(fisa));
    centru.set((b.x0 + b.x1) / 2, (b.z1 * INALT) / 3, (b.y0 + b.y1) / 2);
    aseazaCamera();
    const q = fisa.intrebare;
    if (opt.cuIntrebare === false || !q?.variante) return opt.laGata?.({ corect: null, piese: puse.map((u) => u.p), fisa });
    let raspuns = false;
    zonaFinal.replaceChildren(el('div', { class: 'pa-intrebare' }, el('h3', {}, `🤔 ${q.text}`),
      el('div', { class: 'pa-var' }, q.variante.map((v, i) => {
        const b2 = el('button', { type: 'button', onclick: () => {
          if (raspuns) return;
          if (i === q.corect) {
            raspuns = true;
            b2.classList.add('bine');
            ton('bine');
            zonaFinal.firstChild.append(el('p', {}, fisa.provocare ? `💡 Încă o provocare: ${fisa.provocare}` : 'Bravo!'));
            opt.laGata?.({ corect: true, piese: puse.map((u) => u.p), fisa });
          } else {
            b2.classList.add('rau');
            b2.disabled = true;
            ton('gresit');
            spune('Mai numără o dată, uitându-te la construcție.');
          }
        } }, v);
        return b2;
      }))));
    zonaFinal.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  }

  // ---------------------------------------------------------------- montare
  radacina.append(...(fisa ? [panouPas] : []), scena, bara, barCul, butoane, zonaFinal);
  deseneazaBara();
  if (!fisa && Array.isArray(opt.salvat)) for (const p of opt.salvat) if (p && ocupatLiber(p)) pune(p);
  function ocupatLiber(p) {
    if (![p.x, p.y, p.z, p.l, p.w].every(Number.isInteger) || !CULORI[p.c] || p.x < 0 || p.y < 0 || p.x + p.l > PLACA || p.y + p.w > PLACA) return false;
    for (let dx = 0; dx < p.l; dx++) for (let dy = 0; dy < p.w; dy++) if (ocupat.has(k3(p.x + dx, p.y + dy, p.z))) return false;
    return true;
  }
  aseazaCamera();
  const redim = () => {
    const w = scena.clientWidth || 600;
    const hgt = scena.clientHeight || 400;
    renderer.setSize(w, hgt, false);
    camera.aspect = w / hgt;
    camera.updateProjectionMatrix();
  };
  const obs = typeof ResizeObserver === 'function' ? new ResizeObserver(redim) : null;
  obs?.observe(scena);
  redim();
  let viu = true;
  const bucla = () => {
    if (!viu) return;
    if (!radacina.isConnected) return opreste();
    if (fantome.length) matContur.opacity = 0.55 + 0.45 * Math.sin(performance.now() / 260);
    renderer.render(lume, camera);
    requestAnimationFrame(bucla);
  };
  requestAnimationFrame(bucla);
  if (fisa) arataPas();
  else if (simplu) spune('👆', 2500);
  else spune('Alege piesa și culoarea, apoi atinge placa. Trage cu degetul ca să rotești.', 3500);
  aseazaLocatar();
  function opreste() {
    viu = false;
    obs?.disconnect();
    renderer.dispose();
  }
  return { opreste, piese: () => puse.map((u) => u.p), locatar: (emoji) => { locatar = emoji || null; aseazaLocatar(); } };
}

// 🛣️ Drumul mare din jurul fiecărui cartier al Orașului sKOOLplay (orașul mai mare, cerut după ce un copil de clasa I
// s-a plictisit că „harta e prea mică”). În jurul caroiajului de străzi trece un inel de drum, cu patru brațe care
// pleacă din oraș și ies, dincolo de inel, la câte o destinație: 🎡 Târgul (est, cu roata mare și parcarea),
// 🚜 Cariera de nisip (sud, cu macaraua), ⛰️ Cabana de la munte (vest, cu corturile taberei) și, la nord, livada
// (în port: debarcaderul de pe mare). Pe inel: ⛰️ tunelul prin munte, 🦘 rampele de sărituri, ⚡ plăcile turbo,
// podurile peste râu (lac, mare) și 🚂 calea ferată cu trenul care merge înainte și înapoi, cu bariere la treceri.
// Viața drumului: mașinile orașului (opresc la roșu, la barieră și în spatele copilului: nicio lovitură, doar opriri
// moi), stâlpii de iluminat (se aprind noaptea) și 🧩 piesele de puzzle ascunse peste tot (20 în fiecare cartier).
// Totul e desenat din cod, cu geometrie „instanțiată” (un singur desen pentru toți copacii, toate liniile, toate
// mașinile), ca să meargă și pe telefoane mai slabe.
import * as THREE from '/vendor/three/three.module.min.js';

const DRUM = 9;
const LAT = DRUM / 2;
export const BANDA = 2.4; // mașinile orașului merg pe banda din dreapta, la atât de mijlocul drumului
export const PIESE = 20;
const R = 1.3;

/** Numere „la întâmplare”, dar aceleași de fiecare dată pentru un cartier. */
export function aleator(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const hash = (t) => [...t].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);

const NORD = {
  centru: ['🍎', 'Livada'], personaje: ['🍎', 'Livada'], sat: ['🍎', 'Livada'],
  parc: ['🦋', 'Grădina fluturilor'], port: ['⛵', 'Debarcaderul'],
};

/** Distanța de la punctul (x, z) la segmentul ab și cât de departe pe segment cade (0–1). */
function laSegment(x, z, s) {
  const dx = s.bx - s.ax;
  const dz = s.bz - s.az;
  const l2 = dx * dx + dz * dz || 1;
  const u = Math.max(0, Math.min(1, ((x - s.ax) * dx + (z - s.az) * dz) / l2));
  return Math.hypot(x - (s.ax + dx * u), z - (s.az + dz * u));
}

/** Un drum închis (inelul, un ocol prin oraș): punctul și direcția la distanța s de la început. */
export class Traseu {
  constructor(pts) {
    this.pts = pts;
    this.cum = [0];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      this.cum.push(this.cum[i] + Math.hypot(b.x - a.x, b.z - a.z));
    }
    this.L = this.cum[pts.length];
  }
  punct(s) {
    s = ((s % this.L) + this.L) % this.L;
    let i = 0;
    while (i < this.pts.length - 1 && this.cum[i + 1] < s) i++;
    const a = this.pts[i];
    const b = this.pts[(i + 1) % this.pts.length];
    const l = this.cum[i + 1] - this.cum[i] || 1;
    const u = (s - this.cum[i]) / l;
    return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, h: Math.atan2(b.x - a.x, b.z - a.z) };
  }
  /** Cel mai apropiat loc de pe traseu (s), pentru un punct. */
  aproape(x, z) {
    let best = 0;
    let bd = Infinity;
    for (let s = 0; s < this.L; s += 2) {
      const p = this.punct(s);
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < bd) [bd, best] = [d, s];
    }
    return best;
  }
}
/** Banda din dreapta a unui drum închis (la d metri de mijloc, spre dreapta mersului). */
function banda(pts, d) {
  const n = pts.length;
  const dreapta = (a, b) => {
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    return { x: -(b.z - a.z) / l, z: (b.x - a.x) / l };
  };
  return pts.map((p, i) => {
    const n1 = dreapta(pts[(i - 1 + n) % n], p);
    const n2 = dreapta(p, pts[(i + 1) % n]);
    let mx = n1.x + n2.x;
    let mz = n1.z + n2.z;
    const ml = Math.hypot(mx, mz) || 1;
    mx /= ml;
    mz /= ml;
    const k = d / Math.max(0.5, mx * n1.x + mz * n1.z);
    return { x: p.x + mx * k, z: p.z + mz * k };
  });
}

/**
 * Planul Drumului mare pentru un cartier (fără desene): inelul, brațele cu destinațiile, apa, tunelul, rampele,
 * plăcile turbo, calea ferată, piesele de puzzle, locurile de unde iei coletele și pasagerii, traseele mașinilor.
 */
export function lumeMare(g) {
  const { MX, MZ, XS, ZS, cols, rows } = g;
  const k = g.cartier;
  const RX = MX + 38;
  const RZ = MZ + 38;
  const RC = 20;
  const cx = RX - RC;
  const cz = RZ - RC;
  const xm = XS[Math.floor(cols / 2)];
  const zm = ZS[Math.floor(rows / 2)];
  const inel = [];
  [[cx, cz], [-cx, cz], [-cx, -cz], [cx, -cz]].forEach(([ox, oz], q) => {
    for (let i = 0; i <= 6; i++) {
      const u = ((q + i / 6) * Math.PI) / 2;
      inel.push({ x: ox + Math.cos(u) * RC, z: oz + Math.sin(u) * RC });
    }
  });
  const segmente = [];
  inel.forEach((a, i) => {
    const b = inel[(i + 1) % inel.length];
    segmente.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, fel: 'inel' });
  });
  // brațele: din marginea orașului până la inel drept, apoi (afară) un drum cu serpentine până la piața destinației
  // [id, de unde pleacă, direcția, cât de lung e afară, cât de tare cotește, câte curbe, raza pieței]
  const brate = [
    ['nord', [xm, -MZ], [0, -1], 46, 7, 1, 10],
    ['sud', [xm, MZ], [0, 1], 62, 8, 2, 10],
    ['vest', [-MX, zm], [-1, 0], 84, 9, 2, 10],
    ['est', [MX, zm], [1, 0], 22, 0, 0, 13],
  ].map(([id, a, [dx, dz], lung, amp, n, raza]) => {
    const pana = Math.abs(dx) ? RX - MX : RZ - MZ; // până la inel
    const pts = [{ x: a[0], z: a[1] }, { x: a[0] + dx * pana, z: a[1] + dz * pana }];
    const pasi = Math.max(1, Math.round(lung / 6));
    for (let i = 1; i <= pasi; i++) {
      const u = i / pasi;
      const l = Math.sin(u * Math.PI * n) * amp; // pleacă și ajunge pe direcția brațului
      pts.push({ x: a[0] + dx * (pana + lung * u) - dz * l, z: a[1] + dz * (pana + lung * u) + dx * l });
    }
    const b = pts[pts.length - 1];
    return { id, pts, r: raza, p: [b.x + dx * (raza - 2), b.z + dz * (raza - 2)], afara: new Traseu([...pts.slice(1), ...pts.slice(1).reverse()]) };
  });
  for (const b of brate) for (let i = 0; i < b.pts.length - 1; i++) segmente.push({ ax: b.pts[i].x, az: b.pts[i].z, bx: b.pts[i + 1].x, bz: b.pts[i + 1].z, fel: 'brat', id: b.id });
  const N = NORD[k] || NORD.centru;
  const nume = { nord: N, sud: ['🚜', 'Cariera de nisip'], vest: ['⛰️', 'Cabana de la munte'], est: ['🎡', 'Târgul'] };
  const piete = brate.map((b) => ({ id: b.id, x: b.p[0], z: b.p[1], r: b.r, icon: nume[b.id][0], nume: nume[b.id][1] }));
  const apa = k === 'port' ? [{ fel: 'dr', x0: -900, x1: 900, z0: -900, z1: -MZ - 10 }]
    : k === 'parc' ? [{ fel: 'elipsa', x: 0, z: -MZ - 20, rx: 36, rz: 14 }]
      : k === 'sat' ? [{ fel: 'dr', x0: MX + 24, x1: MX + 32, z0: -900, z1: 900 }]
        : [{ fel: 'dr', x0: -900, x1: 900, z0: -MZ - 22, z1: -MZ - 14 }];
  const tz0 = zm + 12;
  const tunel = { x: -RX, z0: tz0, z1: Math.min(tz0 + 40, cz - 3) };
  const rampe = [{ x: -cx / 2, z: RZ, ax: 1, az: 0 }, { x: cx / 2, z: RZ, ax: 1, az: 0 }, { x: -cx / 2, z: -RZ, ax: 1, az: 0 }];
  const turbo = [
    { x: RX, z: zm - 22, ax: 0, az: 1 }, { x: -RX, z: zm - 22, ax: 0, az: 1 },
    { x: cx / 2 + 8, z: -RZ, ax: 1, az: 0 }, { x: -RX, z: (tunel.z0 + tunel.z1) / 2, ax: 0, az: 1 },
  ];
  const TX = MX + 14;
  const cale = { x: TX, z0: k === 'port' ? -MZ - 6 : -RZ - 45, z1: RZ + 45 };
  cale.treceri = [zm, RZ, ...(k === 'port' ? [] : [-RZ])];
  const parcare = { x: piete[3].x + 3, z: piete[3].z + 6 };

  const L = {
    k, MX, MZ, RX, RZ, RC, xm, zm, inel, segmente, piete, apa, tunel, rampe, turbo, cale, parcare,
    traseuInel: new Traseu(inel),
    inApa(x, z, m = 0) {
      return apa.some((a) => (a.fel === 'dr' ? x > a.x0 - m && x < a.x1 + m && z > a.z0 - m && z < a.z1 + m
        : ((x - a.x) / (a.rx + m)) ** 2 + ((z - a.z) / (a.rz + m)) ** 2 < 1));
    },
    /** E pe Drumul mare (inel, brațe, piețe), cu loc pentru mașină? */
    peDrum(x, z, r = R) {
      if (Math.abs(x) > RX + 120 || Math.abs(z) > RZ + 120) return false;
      for (const p of piete) if (Math.hypot(x - p.x, z - p.z) <= p.r - r) return true;
      for (const s of segmente) if (laSegment(x, z, s) <= LAT - r) return true;
      return false;
    },
    /** Cât de sus e mașina pe o rampă (0 în rest) și cât de departe e de creasta ei (pentru săritură). */
    rampa(x, z) {
      for (const q of rampe) {
        const t = (x - q.x) * q.ax + (z - q.z) * q.az;
        const s = Math.abs(-(x - q.x) * q.az + (z - q.z) * q.ax);
        if (Math.abs(t) < 4 && s < 3.6) return { h: 1.1 * (1 - Math.abs(t) / 4), t, q, panta: (t > 0 ? -1 : 1) * 0.275 };
      }
      return null;
    },
    turboLa(x, z) {
      return turbo.some((q) => Math.hypot(x - q.x, z - q.z) < 2.6);
    },
    /** Trecerea la nivel cu calea ferată în care intră punctul (sau -1). */
    trecere(x, z) {
      if (Math.abs(x - TX) >= 3.5) return -1;
      return cale.treceri.findIndex((tz) => Math.abs(z - tz) < LAT + 1);
    },
    /** E loc liber (fără drum, apă, oraș sau cale ferată) pentru un copac sau o decorație? */
    liber(x, z, m = 2) {
      if (Math.abs(x) < MX + m && Math.abs(z) < MZ + m) return false;
      if (Math.abs(x - TX) < 2 + m && z > cale.z0 - m && z < cale.z1 + m) return false;
      if (this.inApa(x, z, m)) return false;
      for (const p of piete) if (Math.hypot(x - p.x, z - p.z) < p.r + m) return false;
      for (const s of segmente) if (laSegment(x, z, s) < LAT + m) return false;
      for (const o of this.ocupat) if (Math.hypot(x - o.x, z - o.z) < o.r + m) return false;
      return true;
    },
    ocupat: [
      { x: -RX - 22, z: (tunel.z0 + tunel.z1) / 2, r: 16 }, { x: -RX + 19, z: (tunel.z0 + tunel.z1) / 2, r: 12 },
      { x: -RX, z: (tunel.z0 + tunel.z1) / 2, r: 9 },
    ],
  };

  // 🧩 piesele de puzzle: pe inel, în tunel, în piețe, pe brațe și pe străzile orașului
  const r = aleator(hash(`piese-${k}`));
  const piese = [];
  for (let i = 0; i < 8; i++) {
    const p = L.traseuInel.punct(((i + 0.2 + r() * 0.6) / 8) * L.traseuInel.L);
    const l = (r() - 0.5) * 3;
    piese.push({ x: p.x + Math.cos(p.h) * l, z: p.z - Math.sin(p.h) * l });
  }
  for (const u of [1 / 3, 2 / 3]) piese.push({ x: tunel.x, z: tunel.z0 + (tunel.z1 - tunel.z0) * u });
  for (const p of piete) {
    const u = r() * Math.PI * 2;
    piese.push({ x: p.x + Math.cos(u) * (p.r - 3), z: p.z + Math.sin(u) * (p.r - 3) });
  }
  // pe serpentinele de la sud și de la vest (la jumătatea drumului dinafară)
  for (const b of [brate[1], brate[2]]) piese.push(b.afara.punct(b.afara.L / 4));
  const strazi = [];
  for (let i = 0; i <= cols; i++) for (let j = 0; j < rows; j++) strazi.push({ x: XS[i], z: (ZS[j] + ZS[j + 1]) / 2, col: Math.min(i, cols - 1), rand: j });
  for (let i = strazi.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [strazi[i], strazi[j]] = [strazi[j], strazi[i]];
  }
  for (const s of strazi.slice(0, 4)) piese.push({ x: s.x, z: s.z });
  L.piese = piese;
  L.ridicari = strazi.slice(4); // de aici se iau coletele și pasagerii
  // traseele mașinilor orașului (închise), pe banda din dreapta
  const dr = (x0, z0, x1, z1) => [{ x: x0, z: z0 }, { x: x1, z: z0 }, { x: x1, z: z1 }, { x: x0, z: z1 }];
  L.trasee = [
    { pts: banda(inel, BANDA), n: 2, v: 6.5 },
    { pts: banda([...inel].reverse(), BANDA), n: 2, v: 6 },
    { pts: banda(dr(XS[0], ZS[0], XS[cols], ZS[rows]), BANDA), n: 2, v: 4.5 },
    ...(rows >= 4 ? [{ pts: banda(dr(XS[1], ZS[1], XS[cols - 1], ZS[rows - 1]), BANDA), n: 2, v: 4.5 }] : []),
  ].map((x) => ({ ...x, tr: new Traseu(x.pts) }));
  return L;
}

// ---------------------------------------------------------------- desenele
const mat = (c, extra = {}) => new THREE.MeshLambertMaterial({ color: c, ...extra });
const m4 = new THREE.Matrix4();
const q4 = new THREE.Quaternion();
const v3 = new THREE.Vector3();
const s3 = new THREE.Vector3();
const AXA_Y = new THREE.Vector3(0, 1, 0);
const tmp4 = new THREE.Matrix4();
/** Un InstancedMesh dintr-o listă de { x, y, z, h, sx, sy, sz, c } (h: rotirea în jurul verticalei). */
function instante(geo, material, lista, culori = false) {
  const m = new THREE.InstancedMesh(geo, material, Math.max(1, lista.length));
  m.count = lista.length;
  lista.forEach((o, i) => {
    q4.setFromAxisAngle(AXA_Y, o.h || 0);
    m4.compose(v3.set(o.x, o.y || 0, o.z), q4, s3.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1));
    m.setMatrixAt(i, m4);
    if (culori && o.c) m.setColorAt(i, new THREE.Color(o.c));
  });
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.frustumCulled = false; // instanțele sunt peste tot: nu ascundem tot grupul după o singură cutie
  return m;
}
/** Piesa de puzzle (forma cu două „urechi”). */
function formaPiesa() {
  const f = new THREE.Shape();
  f.moveTo(-0.8, -0.8);
  f.lineTo(0.8, -0.8);
  f.lineTo(0.8, -0.2);
  f.absarc(1.02, 0, 0.3, -2.4, 2.4, false);
  f.lineTo(0.8, 0.8);
  f.lineTo(0.2, 0.8);
  f.absarc(0, 1.02, 0.3, -0.83, 3.97, false);
  f.lineTo(-0.8, 0.8);
  f.closePath();
  const g = new THREE.ExtrudeGeometry(f, { depth: 0.35, bevelEnabled: false, curveSegments: 6 });
  g.center();
  return g;
}

/**
 * Drumul mare desenat în scena orașului, cu tot ce se mișcă pe el. o = orașul (Oras), cu scene, g, tema, L.
 * u = { firma, textSprite, culoareSemafor, inIntersectie }.
 */
export class Lume {
  constructor(o, u) {
    this.o = o;
    this.u = u;
    this.sc = o.scene;
    this.L = o.L;
    this.anim = [];
    this.copaci = [];
    this.conuri = [];
    this.lampi = [];
    this.drumuri();
    this.apa();
    this.tunel();
    this.rampeTurbo();
    this.calea();
    this.destinatii();
    this.masini();
    this.piese();
  }

  drumuri() {
    const { L } = this;
    const T = this.o.tema;
    const asfalt = mat(T.asfalt);
    const plan = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const bucati = [];
    const noduri = [];
    const linii = [];
    const balustrade = [];
    const stalpi = [];
    for (const s of L.segmente) {
      const dx = s.bx - s.ax;
      const dz = s.bz - s.az;
      const l = Math.hypot(dx, dz);
      const h = Math.atan2(dx, dz);
      bucati.push({ x: (s.ax + s.bx) / 2, y: 0.012, z: (s.az + s.bz) / 2, h, sx: DRUM, sz: l });
      noduri.push({ x: s.bx, y: 0.013, z: s.bz }, { x: s.ax, y: 0.013, z: s.az });
      const fx = dx / l;
      const fz = dz / l;
      if (T.marcaj) for (let d = 2; d < l - 1; d += 4.5) linii.push({ x: s.ax + fx * d, y: 0.03, z: s.az + fz * d, h, sx: 0.25, sz: 2 });
      // podurile: unde drumul trece peste apă, balustrade pe ambele părți
      for (let d = 0; d <= l; d += 3) {
        const x = s.ax + fx * d;
        const z = s.az + fz * d;
        if (!L.inApa(x, z, 1)) continue;
        for (const sg of [-1, 1]) {
          const px = x - fz * sg * (LAT + 0.3);
          const pz = z + fx * sg * (LAT + 0.3);
          stalpi.push({ x: px, y: 0.6, z: pz });
          balustrade.push({ x: px, y: 1.15, z: pz, h, sz: 3.05 });
        }
      }
    }
    this.sc.add(instante(plan, asfalt, bucati));
    this.sc.add(instante(new THREE.CircleGeometry(LAT, 20).rotateX(-Math.PI / 2), asfalt, noduri));
    for (const p of L.piete) {
      const c = new THREE.Mesh(new THREE.CircleGeometry(p.r, 32).rotateX(-Math.PI / 2), asfalt);
      c.position.set(p.x, 0.011, p.z);
      this.sc.add(c);
      if (L.inApa(p.x, p.z)) {
        // piața de pe apă (debarcaderul): o margine de lemn
        const t = new THREE.Mesh(new THREE.TorusGeometry(p.r + 0.2, 0.25, 6, 40).rotateX(Math.PI / 2), mat('#a16207'));
        t.position.set(p.x, 0.6, p.z);
        this.sc.add(t);
      }
    }
    if (linii.length) this.sc.add(instante(plan, new THREE.MeshBasicMaterial({ color: '#f8fafc' }), linii));
    if (stalpi.length) {
      this.sc.add(instante(new THREE.BoxGeometry(0.25, 1.2, 0.25), mat('#e2e8f0'), stalpi));
      this.sc.add(instante(new THREE.BoxGeometry(0.18, 0.18, 1), mat('#f8fafc'), balustrade));
    }
    // stâlpii de iluminat, pe marginea dinafară a inelului (noaptea se aprind)
    const tr = L.traseuInel;
    for (let s = 6; s < tr.L; s += 30) {
      const p = tr.punct(s);
      const l = Math.hypot(p.x, p.z) || 1;
      const x = p.x + (p.x / l) * (LAT + 1.2);
      const z = p.z + (p.z / l) * (LAT + 1.2);
      if (L.inApa(x, z) || L.trecere(x, z) >= 0 || Math.abs(x - L.cale.x) < 3) continue;
      this.lampi.push({ x, z });
    }
    this.sc.add(instante(new THREE.CylinderGeometry(0.12, 0.15, 5.2, 6), mat('#475569'), this.lampi.map((p) => ({ ...p, y: 2.6 }))));
    this.mBec = new THREE.MeshBasicMaterial({ color: '#cbd5e1' });
    this.sc.add(instante(new THREE.SphereGeometry(0.45, 8, 6), this.mBec, this.lampi.map((p) => ({ ...p, y: 5.3 }))));
  }

  apa() {
    const { L } = this;
    const k = L.k;
    if (k === 'port' || k === 'parc') return; // marea și lacul le desenează peisajul cartierului
    for (const a of L.apa) {
      const x0 = Math.max(a.x0, -700);
      const x1 = Math.min(a.x1, 700);
      const z0 = Math.max(a.z0, -700);
      const z1 = Math.min(a.z1, 700);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), this.o.mApa);
      m.position.set((x0 + x1) / 2, 0.006, (z0 + z1) / 2);
      this.sc.add(m);
    }
    // câteva rațe pe râu
    const lung = L.apa[0].x1 - L.apa[0].x0 > L.apa[0].z1 - L.apa[0].z0;
    for (let i = 0; i < 4; i++) {
      const s = this.u.textSprite(i % 2 ? '🦆' : '🐟', 1.4);
      const a = L.apa[0];
      const c = lung ? { x: -60 + i * 40, z: (a.z0 + a.z1) / 2 } : { x: (a.x0 + a.x1) / 2, z: -60 + i * 40 };
      s.position.set(c.x, 0.6, c.z);
      this.sc.add(s);
      this.anim.push((t) => {
        const d = Math.sin(t * 0.15 + i) * 18;
        s.position.set(c.x + (lung ? d : 0), 0.6 + Math.sin(t * 2 + i) * 0.08, c.z + (lung ? 0 : d));
      });
    }
  }

  tunel() {
    const { L } = this;
    const { x, z0, z1 } = L.tunel;
    const len = z1 - z0;
    const zc = (z0 + z1) / 2;
    const perete = mat('#57534e', { side: THREE.DoubleSide });
    const piatra = mat('#a8a29e');
    const cutie = (w, h, d, m, px, py, pz) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.position.set(px, py, pz);
      this.sc.add(b);
    };
    for (const sg of [-1, 1]) cutie(1, 9, len, perete, x + sg * (LAT + 1), 4.5, zc);
    cutie(DRUM + 3, 1, len, perete, x, 9.5, zc);
    // intrările, din piatră, și luminile din tavan
    for (const zz of [z0, z1]) {
      for (const sg of [-1, 1]) cutie(1.6, 10, 1.6, piatra, x + sg * (LAT + 1.3), 5, zz);
      cutie(DRUM + 4.2, 1.6, 1.6, piatra, x, 10.2, zz);
    }
    const lumini = [];
    for (let z = z0 + 3; z < z1; z += 5) lumini.push({ x, y: 8.9, z, sx: 1, sy: 0.2, sz: 1.6 });
    this.sc.add(instante(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#fde68a' }), lumini));
    // muntele: deasupra tunelului și de o parte și de alta (conurile se desenează toate odată, la sfârșit)
    this.conuri.push(
      { x, z: zc, y: 9.9, sx: 9.5, sy: 15, sz: len / 2 + 4, c: '#6b8e4e' },
      { x: x - 22, z: zc - 6, sx: 15, sy: 24, sz: 15, c: '#78716c', zapada: true },
      { x: x - 24, z: zc + 14, sx: 13, sy: 19, sz: 13, c: '#6b8e4e' },
      { x: x + 19, z: zc, sx: 12, sy: 16, sz: 12, c: '#7c8b5a' },
      { x: x - 40, z: zc + 2, sx: 18, sy: 30, sz: 18, c: '#78716c', zapada: true },
    );
    const f = this.u.firma('⛰️', 'Tunelul');
    f.position.set(x, 12.6, z0 - 1);
    this.sc.add(f);
  }

  rampeTurbo() {
    const { L } = this;
    const f = new THREE.Shape();
    f.moveTo(-4, 0);
    f.lineTo(0, 1.1);
    f.lineTo(4, 0);
    f.closePath();
    const geo = new THREE.ExtrudeGeometry(f, { depth: 7.2, bevelEnabled: false });
    geo.translate(0, 0, -3.6);
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 16;
    const gc = cv.getContext('2d');
    for (let i = 0; i < 8; i++) {
      gc.fillStyle = i % 2 ? '#1e293b' : '#facc15';
      gc.fillRect(i * 8, 0, 8, 16);
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(0.15, 0.15);
    const m = new THREE.MeshLambertMaterial({ map: tex });
    for (const q of L.rampe) {
      const r = new THREE.Mesh(geo, m);
      r.position.set(q.x, 0.01, q.z);
      r.rotation.y = Math.atan2(q.ax, q.az) - Math.PI / 2;
      this.sc.add(r);
      const s = this.u.textSprite('🦘', 2);
      s.position.set(q.x, 4.2, q.z - (q.ax ? LAT + 1.5 : 0));
      this.sc.add(s);
    }
    // plăcile turbo: săgeți albastre care strălucesc
    const sg = new THREE.Shape();
    sg.moveTo(0, 1.4);
    sg.lineTo(1.4, 0);
    sg.lineTo(0.7, 0);
    sg.lineTo(0.7, -1.4);
    sg.lineTo(-0.7, -1.4);
    sg.lineTo(-0.7, 0);
    sg.lineTo(-1.4, 0);
    sg.closePath();
    const sgeo = new THREE.ShapeGeometry(sg).rotateX(-Math.PI / 2);
    this.mTurbo = new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.85, depthWrite: false });
    const lista = [];
    for (const q of L.turbo) for (const d of [-1.6, 1.6]) lista.push({ x: q.x + q.ax * d, y: 0.04, z: q.z + q.az * d, h: Math.atan2(q.ax, q.az) + Math.PI });
    this.sc.add(instante(sgeo, this.mTurbo, lista));
  }

  calea() {
    const { L } = this;
    const c = L.cale;
    const lung = c.z1 - c.z0;
    const zc = (c.z0 + c.z1) / 2;
    const traverse = [];
    for (let z = c.z0; z <= c.z1; z += 1.6) traverse.push({ x: c.x, y: 0.05, z });
    this.sc.add(instante(new THREE.BoxGeometry(2.8, 0.12, 0.45), mat('#7c4a1e'), traverse));
    for (const sg of [-0.75, 0.75]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.18, lung), mat('#94a3b8'));
      s.position.set(c.x + sg, 0.16, zc);
      this.sc.add(s);
    }
    // trenul: locomotiva și trei vagoane colorate
    const tren = (this.tren = new THREE.Group());
    const cutie = (w, h, d, cul, x, y, z) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(cul));
      b.position.set(x, y, z);
      tren.add(b);
      return b;
    };
    cutie(2.6, 2.4, 6, '#16a34a', 0, 1.6, 0);
    cutie(2.6, 1.4, 2.2, '#15803d', 0, 3.4, -1.7);
    const cos = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 1.4, 10), mat('#1e293b'));
    cos.position.set(0, 3.4, 1.8);
    tren.add(cos);
    cutie(2.7, 0.5, 6.2, '#1e293b', 0, 0.45, 0);
    const far = new THREE.Mesh(new THREE.CircleGeometry(0.35, 12), new THREE.MeshBasicMaterial({ color: '#fef9c3' }));
    far.position.set(0, 1.9, 3.02);
    tren.add(far);
    ['#ef4444', '#3b82f6', '#facc15'].forEach((cul, i) => {
      cutie(2.6, 2.2, 5.6, cul, 0, 1.5, -6.6 - i * 6.2);
      cutie(2.7, 0.5, 5.8, '#1e293b', 0, 0.45, -6.6 - i * 6.2);
    });
    this.sc.add(tren);
    this.trenLung = 25;
    this.trenS = { z: c.z0 + 30, dir: 1, v: 0, asteapta: 2 };
    // barierele: câte o bară roșu-alb de fiecare parte a liniei, la fiecare trecere
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 8;
    const gc = cv.getContext('2d');
    for (let i = 0; i < 8; i++) {
      gc.fillStyle = i % 2 ? '#f8fafc' : '#dc2626';
      gc.fillRect(i * 8, 0, 8, 8);
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mBara = new THREE.MeshLambertMaterial({ map: tex });
    this.bariere = c.treceri.map((tz) => {
      const brate = [];
      const becuri = [];
      for (const sg of [-1, 1]) {
        const x = c.x + sg * 3.2;
        const zs = tz - sg * (LAT + 0.6);
        const stalp = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.6, 0.35), mat('#334155'));
        stalp.position.set(x, 0.8, zs);
        const bec = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: '#7f1d1d' }));
        bec.position.set(x, 2.1, zs);
        const piv = new THREE.Group();
        piv.position.set(x, 1.3, zs);
        const bara = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, DRUM - 0.6), mBara);
        bara.position.z = sg * ((DRUM - 0.6) / 2);
        piv.add(bara);
        piv.rotation.x = sg * -Math.PI / 2;
        this.sc.add(stalp, bec, piv);
        brate.push({ piv, sg });
        becuri.push(bec);
      }
      const semn = this.u.textSprite('🚂', 1.6);
      semn.position.set(c.x + 3.2, 3.4, tz - (LAT + 0.6));
      this.sc.add(semn);
      return { z: tz, brate, becuri, jos: false, unghi: 0 };
    });
  }

  destinatii() {
    const { L } = this;
    const [N, S, V, E] = L.piete;
    const sc = this.sc;
    const cutie = (w, h, d, cul, x, y, z, ry = 0) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof cul === 'string' ? mat(cul) : cul);
      b.position.set(x, y, z);
      b.rotation.y = ry;
      sc.add(b);
      return b;
    };
    const semn = (p, dx, dz) => {
      const f = this.u.firma(p.icon, p.nume);
      f.position.set(p.x + dx, 7.5, p.z + dz);
      sc.add(f);
    };
    // 🎡 Târgul: roata mare (cabinele stau mereu drepte), tarabele și parcarea
    const roata = new THREE.Group();
    roata.position.set(E.x + 22, 12, E.z);
    const janta = new THREE.Mesh(new THREE.TorusGeometry(9, 0.3, 6, 36), mat('#ec4899'));
    janta.rotation.y = Math.PI / 2;
    roata.add(janta);
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 18, 0.2), mat('#f8fafc'));
      sp.rotation.x = (i / 6) * Math.PI;
      roata.add(sp);
    }
    sc.add(roata);
    for (const sg of [-1, 1]) cutie(0.6, 13, 0.6, '#94a3b8', E.x + 22, 6, E.z + sg * 3.5).rotation.x = sg * 0.25;
    const cabine = instante(new THREE.BoxGeometry(1.6, 1.6, 1.6), mat('#ffffff'), Array.from({ length: 8 }, (_, i) => ({ x: 0, y: 0, z: 0, c: ['#ef4444', '#3b82f6', '#22c55e', '#facc15'][i % 4] })), true);
    sc.add(cabine);
    this.anim.push((t) => {
      roata.rotation.x = t * 0.25;
      for (let i = 0; i < 8; i++) {
        const u = t * 0.25 + (i / 8) * Math.PI * 2;
        m4.makeTranslation(E.x + 22, 12 + Math.cos(u) * 9 - 1.2, E.z + Math.sin(u) * 9);
        cabine.setMatrixAt(i, m4);
      }
      cabine.instanceMatrix.needsUpdate = true;
    });
    L.ocupat.push({ x: E.x + 22, z: E.z, r: 10 });
    const dungi = ['#ef4444', '#3b82f6', '#22c55e', '#f97316'];
    [[-0.9, '🍭'], [0.9, '🎈'], [-2.2, '🍿'], [2.2, '🧸']].forEach(([u, e], i) => {
      const x = E.x + Math.cos(u + Math.PI) * (E.r + 3);
      const z = E.z + Math.sin(u + Math.PI) * (E.r + 3);
      cutie(3, 2.2, 2.4, '#fef3c7', x, 1.1, z, -u);
      const ac = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.4, 4), mat(dungi[i]));
      ac.position.set(x, 2.9, z);
      ac.rotation.y = Math.PI / 4 - u;
      sc.add(ac);
      const s = this.u.textSprite(e, 1.6);
      s.position.set(x, 4.4, z);
      sc.add(s);
      L.ocupat.push({ x, z, r: 2.5 });
    });
    semn(E, 0, -E.r - 2);
    // 🅿️ parcarea: un dreptunghi verde, cu P
    const loc = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#22c55e', transparent: true, opacity: 0.55, depthWrite: false }));
    loc.position.set(L.parcare.x, 0.035, L.parcare.z);
    sc.add(loc);
    this.locParcare = loc;
    const p = this.u.textSprite('🅿️', 1.8);
    p.position.set(L.parcare.x, 0.9, L.parcare.z + 3.4);
    sc.add(p);

    // 🚜 Cariera de nisip: dealuri de nisip, excavatorul și macaraua care se rotește
    for (const [dx, dz, r, h] of [[-12, 12, 6, 5], [0, 16, 7, 6], [12, 12, 5, 4]]) this.conuri.push({ x: S.x + dx, z: S.z + dz, sx: r, sy: h, sz: r, c: '#fcd34d', fara: true });
    for (const [dx, dz] of [[-12, 12], [0, 16], [12, 12]]) L.ocupat.push({ x: S.x + dx, z: S.z + dz, r: 7 });
    const ex = new THREE.Group();
    ex.position.set(S.x + 14, 0, S.z - 2);
    const cx = (w, h, d, cul, x, y, z) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(cul));
      b.position.set(x, y, z);
      ex.add(b);
      return b;
    };
    cx(3, 1, 4, '#1f2937', 0, 0.5, 0);
    cx(2.6, 1.8, 2.6, '#facc15', 0, 1.9, 0);
    cx(0.5, 0.5, 4, '#eab308', 0, 2.8, 2.6).rotation.x = -0.4;
    sc.add(ex);
    L.ocupat.push({ x: S.x + 14, z: S.z - 2, r: 4 });
    const turn = cutie(1, 16, 1, '#f59e0b', S.x - 15, 8, S.z - 3);
    turn.material.color.set('#f59e0b');
    const brat = new THREE.Group();
    brat.position.set(S.x - 15, 16, S.z - 3);
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 16), mat('#f59e0b'));
    b1.position.z = 4;
    const carlig = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), mat('#64748b'));
    carlig.position.set(0, -5, 10);
    const fir = new THREE.Mesh(new THREE.BoxGeometry(0.08, 5, 0.08), mat('#1e293b'));
    fir.position.set(0, -2.5, 10);
    brat.add(b1, carlig, fir);
    sc.add(brat);
    this.anim.push((t) => (brat.rotation.y = Math.sin(t * 0.2) * 1.2));
    L.ocupat.push({ x: S.x - 15, z: S.z - 3, r: 2 });
    semn(S, 0, S.r + 2);

    // ⛰️ Cabana de la munte și tabăra: cabana de lemn, corturi, focul de tabără și animalele pădurii
    const cab = new THREE.Group();
    cab.position.set(V.x - 15, 0, V.z);
    const lemn = mat('#92400e');
    const cc = new THREE.Mesh(new THREE.BoxGeometry(7, 4, 6), lemn);
    cc.position.y = 2;
    const ac = new THREE.Mesh(new THREE.ConeGeometry(6, 3.4, 4), mat('#7f1d1d'));
    ac.rotation.y = Math.PI / 4;
    ac.position.y = 5.7;
    const us = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.6, 1.6), mat('#451a03'));
    us.position.set(3.55, 1.3, 0);
    cab.add(cc, ac, us);
    sc.add(cab);
    L.ocupat.push({ x: V.x - 15, z: V.z, r: 6 });
    ['#f97316', '#22c55e', '#3b82f6'].forEach((cul, i) => {
      const t = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.4, 4), mat(cul));
      const x = V.x - 4 + i * 4;
      const z = V.z + (i % 2 ? -1 : 1) * (V.r + 4);
      t.position.set(x, 1.2, z);
      sc.add(t);
      L.ocupat.push({ x, z, r: 2.2 });
    });
    const foc = this.u.textSprite('🔥', 1.6);
    foc.position.set(V.x - 8, 1, V.z + V.r + 4);
    sc.add(foc);
    this.anim.push((t) => (foc.scale.setScalar(1.5 + Math.sin(t * 9) * 0.12)));
    ['🦊', '🦌', '🐿️', '🦔', '🐇'].forEach((e, i) => {
      const s = this.u.textSprite(e, 1.8);
      const c0 = { x: V.x - 20 - i * 6, z: V.z - 16 + (i % 3) * 12 };
      if (!L.liber(c0.x, c0.z, 1)) c0.x -= 10;
      sc.add(s);
      this.anim.push((t) => s.position.set(c0.x + Math.sin(t * 0.4 + i) * 3, 1 + Math.abs(Math.sin(t * 3 + i)) * 0.25, c0.z + Math.cos(t * 0.3 + i) * 2));
      (this.o.animale ||= []).push(s);
    });
    semn(V, 0, -V.r - 2);

    // la nord: livada (pomii cu mere), grădina fluturilor sau debarcaderul cu bărci
    if (L.k === 'port') {
      for (const [e, dx, dz] of [['⛵', -18, -10], ['🚤', 16, -6], ['🛥️', 4, -22]]) {
        const s = this.u.textSprite(e, 3.2);
        sc.add(s);
        this.anim.push((t) => s.position.set(N.x + dx + Math.sin(t * 0.2 + dx) * 6, 1.4 + Math.sin(t * 1.4 + dx) * 0.15, N.z + dz));
      }
    } else if (L.k === 'parc') {
      for (let i = 0; i < 6; i++) {
        const s = this.u.textSprite(['🦋', '🌸', '🦋', '🌼', '🦋', '🌷'][i], 1.4);
        sc.add(s);
        const fl = i % 2;
        this.anim.push((t) => s.position.set(N.x + Math.cos(t * (fl ? 0 : 0.6) + i) * (N.r + 3 + i), fl ? 0.6 : 2.5 + Math.sin(t * 3 + i) * 0.5, N.z + Math.sin(t * (fl ? 0 : 0.6) + i) * (N.r + 3 + i)));
      }
    } else {
      for (let i = 0; i < 10; i++) {
        const u = (i / 10) * Math.PI * 2;
        const x = N.x + Math.cos(u) * (N.r + 6);
        const z = N.z + Math.sin(u) * (N.r + 6);
        if (!L.liber(x, z, 1)) continue;
        this.copaci.push({ x, z, k: 1.1, mar: true });
        L.ocupat.push({ x, z, r: 1.5 });
      }
      const m = this.u.textSprite('🍎', 1.2);
      m.position.set(N.x, 1.2, N.z - N.r - 2);
      sc.add(m);
    }
    semn(N, 0, L.k === 'port' ? N.r + 2 : -N.r - 2);
  }

  /** Copacii (cei din oraș și cei din jur) și munții: totul dintr-o dată, cu instanțe. */
  finalizeaza(copaciOras = []) {
    const { L } = this;
    const r = aleator(hash(`copaci-${L.k}`));
    const lista = [...copaciOras, ...this.copaci];
    const W = Math.max(L.RX + 70, ...L.piete.map((p) => Math.abs(p.x) + 40));
    const H = Math.max(L.RZ + 70, ...L.piete.map((p) => Math.abs(p.z) + 40));
    for (let i = 0, puse = 0; i < 3200 && puse < 380; i++) {
      const x = (r() * 2 - 1) * W;
      const z = (r() * 2 - 1) * H;
      // mai deși în pădurea de la vest și pe lângă munte
      const padure = x < -L.RX + 10;
      if (!padure && r() < 0.45) continue;
      if (!L.liber(x, z, 2.2)) continue;
      lista.push({ x, z, k: 0.9 + r() * 0.7 });
      puse++;
    }
    const tr = new THREE.CylinderGeometry(0.25, 0.3, 1.6, 6);
    const cr = new THREE.ConeGeometry(1.4, 3, 7);
    const T = lista.map((c) => ({ x: c.x, y: 0.8 * c.k + 0.3, z: c.z, sx: c.k, sy: c.k, sz: c.k }));
    const C = lista.map((c) => ({ x: c.x, y: 2.9 * c.k + 0.3, z: c.z, sx: c.k, sy: c.k, sz: c.k, c: c.mar ? '#16a34a' : r() < 0.5 ? '#2f9e44' : '#3f9e3a' }));
    this.sc.add(instante(tr, mat('#8b5a2b'), T));
    this.sc.add(instante(cr, mat('#ffffff'), C, true));
    const mere = lista.filter((c) => c.mar).flatMap((c) => [[0.7, 2.6, 0.5], [-0.6, 3.2, 0.4], [0.2, 3.6, -0.6]].map(([dx, dy, dz]) => ({ x: c.x + dx, y: dy * c.k + 0.3, z: c.z + dz })));
    if (mere.length) this.sc.add(instante(new THREE.SphereGeometry(0.28, 6, 5), mat('#ef4444'), mere));
    // munții din depărtare, ca orașul să aibă un orizont
    for (let i = 0; i < 18; i++) {
      const u = (i / 18) * Math.PI * 2 + r() * 0.2;
      const x = Math.cos(u) * (W + 60);
      const z = Math.sin(u) * (H + 60);
      const raza = 30 + r() * 20;
      if (!L.liber(x, z, raza)) continue;
      this.conuri.push({ x, z, sx: raza, sy: 30 + r() * 30, sz: raza, c: r() < 0.5 ? '#94a3b8' : '#a3b18a', zapada: r() < 0.6 });
    }
    const con = new THREE.ConeGeometry(1, 1, 8);
    const munti = this.conuri.map((c) => ({ x: c.x, y: (c.y || 0) + c.sy / 2, z: c.z, sx: c.sx, sy: c.sy, sz: c.sz, c: c.c }));
    this.sc.add(instante(con, mat('#ffffff'), munti, true));
    const zapezi = this.conuri.filter((c) => c.zapada).map((c) => ({ x: c.x, y: (c.y || 0) + c.sy * 0.86, z: c.z, sx: c.sx * 0.3, sy: c.sy * 0.3, sz: c.sz * 0.3 }));
    if (zapezi.length) this.sc.add(instante(con, mat('#f8fafc'), zapezi));
  }

  // ---------------------------------------------------------------- 🚗 mașinile orașului
  masini() {
    const culori = ['#f97316', '#0ea5e9', '#a855f7', '#22c55e', '#facc15', '#ec4899', '#14b8a6', '#f43f5e'];
    this.ai = [];
    let k = 0;
    for (const tr of this.L.trasee) for (let i = 0; i < tr.n; i++) {
      const s = (i / tr.n) * tr.tr.L + k * 7;
      const p = tr.tr.punct(s);
      this.ai.push({ tr: tr.tr, s, vmax: tr.v, v: tr.v, x: p.x, z: p.z, h: p.h, y: 0, cul: culori[k % culori.length], bip: 0 });
      k++;
    }
    const n = this.ai.length;
    this.mCorp = instante(new THREE.BoxGeometry(2.2, 0.9, 3.8), mat('#ffffff'), this.ai.map((a) => ({ x: a.x, z: a.z, c: a.cul })), true);
    this.mCabina = instante(new THREE.BoxGeometry(1.9, 0.75, 1.9), mat('#dbeafe'), this.ai.map((a) => ({ x: a.x, z: a.z })));
    this.mRoti = instante(new THREE.BoxGeometry(2.4, 0.7, 0.7), mat('#111827'), Array.from({ length: n * 2 }, () => ({ x: 0, z: 0 })));
    this.sc.add(this.mCorp, this.mCabina, this.mRoti);
    this.loc = {
      corp: new THREE.Matrix4().makeTranslation(0, 0.95, 0),
      cabina: new THREE.Matrix4().makeTranslation(0, 1.75, -0.3),
      fata: new THREE.Matrix4().makeTranslation(0, 0.4, 1.25),
      spate: new THREE.Matrix4().makeTranslation(0, 0.4, -1.25),
    };
  }

  /** Mașina copilului ar intra peste o mașină a orașului? (atunci se oprește moale) */
  masinaInFata(px, pz, nx, nz) {
    for (const a of this.ai) {
      const d = Math.hypot(nx - a.x, nz - a.z);
      if (d < 2.7 && d < Math.hypot(px - a.x, pz - a.z)) return a;
    }
    return null;
  }
  barieraJos(i) {
    return this.bariere[i]?.jos;
  }

  // ---------------------------------------------------------------- 🧩 piesele de puzzle
  piese() {
    this.mPiese = new THREE.InstancedMesh(formaPiesa(), new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#4c1d95', emissiveIntensity: 0.35 }), PIESE);
    const culori = ['#a855f7', '#f97316', '#22c55e', '#3b82f6', '#ec4899'];
    for (let i = 0; i < PIESE; i++) this.mPiese.setColorAt(i, new THREE.Color(culori[i % culori.length]));
    this.mPiese.frustumCulled = false;
    this.luate = new Set();
    this.sc.add(this.mPiese);
  }
  setPieseLuate(lista) {
    this.luate = new Set(lista);
  }

  // ---------------------------------------------------------------- pe fiecare cadru
  pas(dt, t, p) {
    for (const f of this.anim) f(t);
    // piesele se învârt și plutesc; cele luate dispar
    const pl = this.L.piese;
    for (let i = 0; i < PIESE; i++) {
      const c = pl[i];
      if (this.luate.has(i)) m4.makeScale(0, 0, 0);
      else {
        q4.setFromAxisAngle(AXA_Y, t * 2 + i);
        m4.compose(v3.set(c.x, 1.7 + Math.sin(t * 2.5 + i) * 0.25 + (this.L.rampa(c.x, c.z)?.h || 0), c.z), q4, s3.set(1, 1, 1));
      }
      this.mPiese.setMatrixAt(i, m4);
    }
    this.mPiese.instanceMatrix.needsUpdate = true;
    this.mTurbo.opacity = 0.55 + Math.sin(t * 6) * 0.3;
    if (this.locParcare) this.locParcare.material.opacity = 0.4 + Math.sin(t * 3) * 0.15;
    this.pasTren(dt, t, p);
    this.pasMasini(dt, t, p);
  }

  pasTren(dt, t, p) {
    const c = this.L.cale;
    const S = this.trenS;
    const cap = S.z;
    const coada = S.z - S.dir * this.trenLung;
    const zMin = Math.min(cap, coada);
    const zMax = Math.max(cap, coada);
    // copilul (sau o mașină) e chiar pe trecere și trenul vine: trenul frânează și așteaptă
    let liber = true;
    for (const b of this.bariere) {
      const peLinie = Math.abs(p.x - c.x) < 3.6 && Math.abs(p.z - b.z) < LAT + 1.2;
      const vine = S.dir > 0 ? b.z > cap - 2 && b.z - cap < 26 : cap - b.z > -2 && cap - b.z < 26;
      if (peLinie && vine) liber = false;
    }
    if (S.asteapta > 0) {
      S.asteapta -= dt;
      S.v = 0;
    } else {
      const capat = S.dir > 0 ? c.z1 - cap : cap - c.z0;
      const tinta = !liber ? 0 : capat < 18 ? Math.max(1.5, capat * 0.5) : 9;
      S.v += (tinta - S.v) * Math.min(1, dt * (tinta < S.v ? 3 : 0.8));
      S.z += S.dir * S.v * dt;
      if (capat < 0.5) {
        // la capăt: așteaptă, apoi pleacă înapoi (locomotiva trece în față)
        S.z = S.dir > 0 ? c.z1 - this.trenLung : c.z0 + this.trenLung;
        S.dir *= -1;
        S.asteapta = 3;
      }
    }
    this.tren.position.set(c.x, 0.1, S.z);
    this.tren.rotation.y = S.dir > 0 ? 0 : Math.PI;
    // barierele coboară când trenul e la mai puțin de 30 m de trecere
    for (const b of this.bariere) {
      const aproape = b.z > zMin - 30 && b.z < zMax + 30;
      b.jos = aproape;
      b.unghi += ((aproape ? 1 : 0) - b.unghi) * Math.min(1, dt * 2.5);
      for (const a of b.brate) a.piv.rotation.x = a.sg * -(1 - b.unghi) * (Math.PI / 2);
      const clipeste = aproape && Math.sin(t * 8) > 0;
      b.becuri.forEach((x, i) => x.material.color.set(clipeste === !!i ? '#ef4444' : '#7f1d1d'));
    }
  }

  pasMasini(dt, t, p) {
    const { culoareSemafor, inIntersectie } = this.u;
    const sem = this.o.g.semafoare;
    for (const a of this.ai) {
      const f = { x: Math.sin(a.h), z: Math.cos(a.h) };
      let stop = false;
      const inainte = a.tr.punct(a.s + 4 + a.v * 0.4);
      for (let i = 0; i < sem.length && !stop; i++) {
        if (!inIntersectie(a.x, a.z, sem[i]) && inIntersectie(inainte.x, inainte.z, sem[i]) && culoareSemafor(i, t) !== 'verde') stop = true;
      }
      const tr = this.L.trecere(inainte.x, inainte.z);
      if (tr >= 0 && this.L.trecere(a.x, a.z) < 0 && this.bariere[tr]?.jos) stop = true;
      // cineva în față, pe aceeași bandă (copilul sau altă mașină): oprim la timp
      const inFata = (x, z, prag = 7.5) => {
        const dx = x - a.x;
        const dz = z - a.z;
        const lung = dx * f.x + dz * f.z;
        const lat = Math.abs(dx * f.z - dz * f.x);
        return lung > 0 && lung < prag && lat < 2.3;
      };
      if (inFata(p.x, p.z)) {
        stop = true;
        if (Math.abs(p.v) < 0.5 && t - a.bip > 6) {
          a.bip = t;
          this.bula(a, 'Bip-bip! 🙂');
        }
      }
      // două mașini care se așteaptă una pe alta la o intersecție: după 3 secunde, una pornește (fără ciocniri: doar se strecoară)
      let deAlta = false;
      if (!stop && !(a.trece > t)) for (const b of this.ai) if (b !== a && inFata(b.x, b.z, 6.5)) deAlta = true;
      a.astepta = deAlta ? (a.astepta || 0) + dt : 0;
      if (a.astepta > 3) {
        a.trece = t + 1.5;
        a.astepta = 0;
      }
      if (deAlta) stop = true;
      const tinta = stop ? 0 : a.vmax;
      a.v += (tinta - a.v) * Math.min(1, dt * (stop ? 6 : 1.5));
      if (a.v < 0.05 && stop) a.v = 0;
      a.s += a.v * dt;
      const q = a.tr.punct(a.s);
      a.x = q.x;
      a.z = q.z;
      let dh = q.h - a.h;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      a.h += dh * Math.min(1, dt * 6);
      a.y = this.L.rampa(a.x, a.z)?.h || 0;
    }
    // desenul: corp, cabină și roți, toate din trei instanțe
    this.ai.forEach((a, i) => {
      q4.setFromAxisAngle(AXA_Y, a.h);
      m4.compose(v3.set(a.x, a.y, a.z), q4, s3.set(1, 1, 1));
      const tmp = tmp4;
      this.mCorp.setMatrixAt(i, tmp.copy(m4).multiply(this.loc.corp));
      this.mCabina.setMatrixAt(i, tmp.copy(m4).multiply(this.loc.cabina));
      this.mRoti.setMatrixAt(i * 2, tmp.copy(m4).multiply(this.loc.fata));
      this.mRoti.setMatrixAt(i * 2 + 1, tmp.copy(m4).multiply(this.loc.spate));
      if (a.eticheta) {
        a.eticheta.position.set(a.x, a.y + 4.2, a.z);
        if (t > a.eticheta.userData.pana) {
          this.sc.remove(a.eticheta);
          a.eticheta = null;
        }
      }
    });
    this.mCorp.instanceMatrix.needsUpdate = true;
    this.mCabina.instanceMatrix.needsUpdate = true;
    this.mRoti.instanceMatrix.needsUpdate = true;
  }
  /** O bulă deasupra unei mașini a orașului („Bip-bip!”), câteva secunde. */
  bula(a, text) {
    if (a.eticheta) this.sc.remove(a.eticheta);
    const b = this.u.firma('🚗', text);
    b.scale.set(4.4, 1.4, 1);
    b.userData.pana = (performance.now() - this.o.t0) / 1000 + 2.5;
    a.eticheta = b;
    this.sc.add(b);
  }
  /** Claxonul copilului: mașinile din apropiere răspund. */
  claxon(p) {
    const lista = this.ai.filter((a) => Math.hypot(a.x - p.x, a.z - p.z) < 25);
    lista.slice(0, 2).forEach((a, i) => setTimeout(() => this.bula(a, i ? 'Tiit! 👋' : 'Bip-bip! 🙂'), 400 + i * 350));
    return lista.length;
  }
  /** Noaptea: stâlpii se aprind. */
  noapte(da) {
    this.mBec.color.set(da ? '#fde047' : '#cbd5e1');
  }
}

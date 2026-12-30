// ⚡ Motorul „Scânteia”: entitățile (un ECS mic, cod pur: fără three.js, fără DOM).
// O entitate e un obiect simplu cu componente: { id, poz: {x, y, z}, yaw, corp: {r, h}, viteza,
//   comportament: { fel: 'stai' | 'plimba' | 'urmeaza' | 'mergiLa', … }, interact?: { raza, ce } }.
// Sistemele de aici mută entitățile pe lume (gravitație, pași peste un cub, ocolire simplă); desenul îl face modele.mjs.
// Fizica jucătorului e copiată și adaptată din public/js/lume.js (pasul pe axe, săritura singură peste un cub).

export const GRAVITATIE = 24;

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export class Entitati {
  constructor(lume) {
    this.lume = lume;
    this.lista = new Map();
    this.r = rng(7);
  }
  adauga(e) {
    const ent = { yaw: 0, vy: 0, jos: false, viteza: 2, corp: { r: 0.3, h: 1.6 }, comportament: { fel: 'stai' }, ...e, poz: { ...e.poz } };
    ent.acasa ||= { ...ent.poz };
    this.lista.set(ent.id, ent);
    return ent;
  }
  get(id) {
    return this.lista.get(id);
  }
  /** Entitatea cu interacțiune cea mai apropiată de (x, z), în raza ei (sau null). */
  aproape(x, z, max = 2.6) {
    let cel = null;
    let d0 = max;
    for (const e of this.lista.values()) {
      if (!e.interact) continue;
      const d = Math.hypot(e.poz.x - x, e.poz.z - z);
      if (d < Math.min(d0, e.interact.raza || max)) {
        d0 = d;
        cel = e;
      }
    }
    return cel;
  }
  /** Un pas de timp: comportamentele, apoi fizica. Întoarce true dacă s-a mișcat ceva (pentru bucla care doarme). */
  pas(dt, jucator) {
    let misc = false;
    for (const e of this.lista.values()) {
      const c = e.comportament;
      let tx = null;
      let tz = null;
      let stop = 0.15;
      if (c.fel === 'urmeaza' && jucator) {
        const d = Math.hypot(jucator.x - e.poz.x, jucator.z - e.poz.z);
        // stă alături (în dreapta, puțin în față), nu între cameră și copil
        const yaw = jucator.yaw || 0;
        const lx = jucator.x + Math.cos(yaw) * 1.6 - Math.sin(yaw) * 0.6;
        const lz = jucator.z - Math.sin(yaw) * 1.6 - Math.cos(yaw) * 0.6;
        if (Math.hypot(lx - e.poz.x, lz - e.poz.z) > (d > 4 ? 0.4 : 1.2)) {
          tx = lx;
          tz = lz;
          stop = 0.3;
        }
        // rămas prea în urmă (după un pod, o săritură): vine lângă copil
        if (d > 18) {
          e.poz.x = jucator.x - Math.sin(jucator.yaw || 0) * -1.5;
          e.poz.z = jucator.z - Math.cos(jucator.yaw || 0) * -1.5;
          e.poz.y = jucator.y + 0.5;
          misc = true;
        }
      } else if (c.fel === 'mergiLa' && c.tinta) {
        tx = c.tinta.x;
        tz = c.tinta.z;
      } else if (c.fel === 'plimba') {
        // se plimbă încet în jurul casei, cu pauze
        c.t = (c.t || 0) - dt;
        if (c.t <= 0) {
          c.t = 2 + this.r() * 4;
          const raza = c.raza || 1.5;
          c.tinta = this.r() < 0.4 ? null : { x: e.acasa.x + (this.r() * 2 - 1) * raza, z: e.acasa.z + (this.r() * 2 - 1) * raza };
        }
        if (c.tinta) {
          tx = c.tinta.x;
          tz = c.tinta.z;
        }
      }
      e.merge = false;
      if (tx != null) {
        const dx = tx - e.poz.x;
        const dz = tz - e.poz.z;
        const d = Math.hypot(dx, dz);
        if (d > stop) {
          const v = Math.min(d - stop, e.viteza * dt * (d > 6 ? 1.8 : 1));
          this.misca(e, (dx / d) * v, (dz / d) * v);
          e.yaw = Math.atan2(-dx, -dz);
          e.merge = true;
          // plimbatul de lângă casă nu ține bucla trează (când copilul stă, lumea „adoarme” și personajele se opresc)
          if (c.fel !== 'plimba') misc = true;
        } else if (c.fel === 'mergiLa') {
          c.fel = 'stai';
          c.ajuns?.();
        } else if (c.fel === 'plimba') c.tinta = null;
      }
      // fața spre copil când e aproape (cine vorbește se uită la tine)
      if (!e.merge && jucator && e.interact && Math.hypot(jucator.x - e.poz.x, jucator.z - e.poz.z) < 4) e.yaw = Math.atan2(-(jucator.x - e.poz.x), -(jucator.z - e.poz.z));
      if (this.gravitatie(e, dt) && c.fel !== 'plimba') misc = true;
    }
    return misc;
  }
  /** Pas pe axe, cu săritură singură peste un cub (ca jucătorul). */
  misca(e, mx, mz) {
    const L = this.lume;
    const { r, h } = e.corp;
    for (const [ax, val] of [['x', mx], ['z', mz]]) {
      if (!val) continue;
      const nx = ax === 'x' ? e.poz.x + val : e.poz.x;
      const nz = ax === 'z' ? e.poz.z + val : e.poz.z;
      if (nx < 0.5 || nz < 0.5 || nx > L.X - 0.5 || nz > L.Z - 0.5) continue;
      if (!L.ciocneste(nx, e.poz.y, nz, r, h)) {
        e.poz.x = nx;
        e.poz.z = nz;
      } else if (e.jos && !L.ciocneste(nx, e.poz.y + 1.05, nz, r, h) && !L.ciocneste(e.poz.x, e.poz.y + 1.05, e.poz.z, r, h)) {
        e.vy = 7.2;
        e.jos = false;
      }
    }
  }
  gravitatie(e, dt) {
    const L = this.lume;
    const y0 = e.poz.y;
    e.vy -= GRAVITATIE * dt;
    const ny = e.poz.y + e.vy * dt;
    if (L.ciocneste(e.poz.x, ny, e.poz.z, e.corp.r, e.corp.h)) {
      if (e.vy < 0) {
        e.poz.y = Math.floor(ny) + 1;
        e.jos = true;
      }
      e.vy = 0;
    } else {
      e.poz.y = ny;
      e.jos = false;
    }
    if (e.poz.y < -4) {
      e.poz = { ...e.acasa };
      e.vy = 0;
    }
    return Math.abs(e.poz.y - y0) > 1e-4;
  }
}

/**
 * Mișcarea jucătorului: intenția (înainte fx, lateral sx, între -1 și 1) rotită după yaw, pe axe, cu gravitație.
 * Întoarce true dacă s-a mișcat.
 */
export function miscaJucator(lume, p, { fx = 0, sx = 0, sari = false }, dt, viteza = 4.6) {
  const l = Math.hypot(fx, sx);
  if (l > 1) {
    fx /= l;
    sx /= l;
  }
  const x0 = p.x;
  const y0 = p.y;
  const z0 = p.z;
  const v = viteza * dt;
  const mx = (fx * -Math.sin(p.yaw) + sx * Math.cos(p.yaw)) * v;
  const mz = (fx * -Math.cos(p.yaw) - sx * Math.sin(p.yaw)) * v;
  const e = { poz: p, corp: { r: 0.3, h: 1.7 }, jos: p.jos, vy: p.vy, acasa: p.acasa || { x: x0, y: y0, z: z0 } };
  const E = (miscaJucator.E ||= new Entitati(lume));
  E.lume = lume;
  E.misca(e, mx, mz);
  if (sari && e.jos) {
    e.vy = 8.2;
    e.jos = false;
  }
  E.gravitatie(e, dt);
  if (e.poz !== p) Object.assign(p, e.poz);
  p.vy = e.vy;
  p.jos = e.jos;
  return Math.abs(p.x - x0) + Math.abs(p.y - y0) + Math.abs(p.z - z0) > 1e-4;
}

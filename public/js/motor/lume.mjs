// ⚡ Motorul „Scânteia”: lumea din cuburi, în bucăți (chunk-uri) de 16 × 16 × 16. Cod pur (fără three.js, fără DOM):
// îl folosesc la fel telefonul (desenul, mișcarea) și serverul (salvarea, verificarea construcțiilor).
//  - bucățile: Uint8Array(4096), indicele x + z·16 + y·256 (ca în Lumea Cuburilor: x, apoi z, apoi y);
//  - salvarea: fiecare bucată pe rânduri (RLE): perechi [câte (1–255), cub], apoi base64 (format în docs/motor-scanteia.md);
//  - ochiurile combinate (greedy meshing): fețele vecine la fel se unesc într-un singur dreptunghi;
//  - coliziuni AABB (cutia copilului față de cuburile pline) și raza prin grilă (DDA) pentru cubul țintit.
// Copiat și adaptat din public/js/lume.js (raza, ciocnirea, varf) — de unificat după ce jocurile vechi trec pe motor.
import { BLOCURI, eSolid, eOpac, APA } from './blocuri.mjs';

export const C = 16;
export const C3 = C * C * C;
export const ic = (x, y, z) => x + z * C + y * C * C;
const cheie = (cx, cy, cz) => `${cx},${cy},${cz}`;

// ---------------------------------------------------------------- RLE + base64
/** Bucata pe rânduri: [n1, v1, n2, v2, …], fiecare n între 1 și 255. */
export function rleCod(u8) {
  const out = [];
  let i = 0;
  while (i < u8.length) {
    const v = u8[i];
    let n = 1;
    while (i + n < u8.length && u8[i + n] === v && n < 255) n++;
    out.push(n, v);
    i += n;
  }
  return Uint8Array.from(out);
}
/** Înapoi: o bucată de 4096 de cuburi; aruncă o eroare dacă datele nu sunt bune (lungime, cuburi necunoscute). */
export function rleDecod(bytes, maxId = BLOCURI.length - 1) {
  if (!bytes || bytes.length % 2) throw new Error('bucată stricată');
  const u8 = new Uint8Array(C3);
  let p = 0;
  for (let k = 0; k < bytes.length; k += 2) {
    const n = bytes[k];
    const v = bytes[k + 1];
    if (!n || v > maxId || p + n > C3) throw new Error('bucată stricată');
    u8.fill(v, p, p + n);
    p += n;
  }
  if (p !== C3) throw new Error('bucată stricată');
  return u8;
}
export function laBase64(u8) {
  if (typeof Buffer !== 'undefined') return Buffer.from(u8).toString('base64');
  let s = '';
  for (let k = 0; k < u8.length; k += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000));
  return btoa(s);
}
export function dinBase64(t) {
  if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(String(t), 'base64'));
  return Uint8Array.from(atob(String(t)), (c) => c.charCodeAt(0));
}

// ---------------------------------------------------------------- lumea
export class Lume {
  /** @param m mărimea în bucăți { x, y, z } (de ex. 4 × 2 × 4 = 64 × 32 × 64 de cuburi) */
  constructor(m) {
    this.m = { ...m };
    this.X = m.x * C;
    this.Y = m.y * C;
    this.Z = m.z * C;
    this.b = new Map(); // cheie → Uint8Array (bucățile goale nu există)
    this.murdare = new Set(); // bucăți de redesenat
    this.schimbate = new Set(); // bucăți schimbate de la ultima salvare
  }
  inauntru(x, y, z) {
    return x >= 0 && y >= 0 && z >= 0 && x < this.X && y < this.Y && z < this.Z;
  }
  bucata(cx, cy, cz, creeaza = false) {
    const k = cheie(cx, cy, cz);
    let u = this.b.get(k);
    if (!u && creeaza) this.b.set(k, (u = new Uint8Array(C3)));
    return u;
  }
  get(x, y, z) {
    if (!this.inauntru(x, y, z)) return 0;
    const u = this.b.get(cheie(x >> 4, y >> 4, z >> 4));
    return u ? u[ic(x & 15, y & 15, z & 15)] : 0;
  }
  /** Pune un cub; ține minte bucata (și vecinele de pe margine) pentru desen și salvare. */
  set(x, y, z, v, { faraSalvare = false } = {}) {
    if (!this.inauntru(x, y, z)) return false;
    const cx = x >> 4;
    const cy = y >> 4;
    const cz = z >> 4;
    const u = this.bucata(cx, cy, cz, true);
    const i = ic(x & 15, y & 15, z & 15);
    if (u[i] === v) return false;
    u[i] = v;
    const k = cheie(cx, cy, cz);
    this.murdare.add(k);
    if (!faraSalvare) this.schimbate.add(k);
    const lx = x & 15;
    const ly = y & 15;
    const lz = z & 15;
    if (lx === 0) this.murdare.add(cheie(cx - 1, cy, cz));
    if (lx === 15) this.murdare.add(cheie(cx + 1, cy, cz));
    if (ly === 0) this.murdare.add(cheie(cx, cy - 1, cz));
    if (ly === 15) this.murdare.add(cheie(cx, cy + 1, cz));
    if (lz === 0) this.murdare.add(cheie(cx, cy, cz - 1));
    if (lz === 15) this.murdare.add(cheie(cx, cy, cz + 1));
    return true;
  }
  solid(x, y, z) {
    if (y < 0) return true;
    return eSolid(this.get(x, y, z));
  }
  /** Cel mai de sus cub plin din coloană (-1 dacă nu e niciunul). */
  varf(x, z) {
    for (let y = this.Y - 1; y >= 0; y--) if (this.solid(x, y, z)) return y;
    return -1;
  }
  /** O copie (de exemplu lumea generată, păstrată ca bază pentru diferențe). */
  copie() {
    const l = new Lume(this.m);
    for (const [k, u] of this.b) l.b.set(k, u.slice());
    return l;
  }
  /** Toate bucățile lumii (cheile), în ordine. */
  *chei() {
    for (let cy = 0; cy < this.m.y; cy++) for (let cz = 0; cz < this.m.z; cz++) for (let cx = 0; cx < this.m.x; cx++) yield [cx, cy, cz];
  }

  // ---------- salvarea: doar bucățile diferite de lumea generată
  /** Bucățile de trimis: { cx, cy, cz, rle } (rle: null = la fel ca lumea generată, se șterge de pe server). */
  exporta(baza, doar = null) {
    const out = [];
    for (const [cx, cy, cz] of this.chei()) {
      const k = cheie(cx, cy, cz);
      if (doar && !doar.has(k)) continue;
      const u = this.b.get(k) || new Uint8Array(C3);
      const g = baza.b.get(k) || new Uint8Array(C3);
      const la = u.every((v, i) => v === g[i]);
      if (la && !doar) continue;
      out.push({ cx, cy, cz, rle: la ? null : laBase64(rleCod(u)) });
    }
    return out;
  }
  /** Pune peste lume bucățile salvate ({ cx, cy, cz, rle }). */
  importa(lista) {
    for (const { cx, cy, cz, rle } of lista || []) {
      if (cx < 0 || cy < 0 || cz < 0 || cx >= this.m.x || cy >= this.m.y || cz >= this.m.z || !rle) continue;
      const k = cheie(cx, cy, cz);
      this.b.set(k, rleDecod(dinBase64(rle)));
      this.murdare.add(k);
    }
  }

  // ---------- raza prin grilă (DDA): primul cub lovit și celula goală dinaintea lui (din public/js/lume.js)
  raza(o, d, max = 8, poateLovi = (v) => v && v !== APA) {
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
      if (this.inauntru(x, y, z) && poateLovi(this.get(x, y, z))) return { x, y, z, v: this.get(x, y, z), prev, t };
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

  // ---------- coliziuni AABB: cutia (lățime 2r, înălțime h) cu baza în (x, y, z)
  ciocneste(x, y, z, r = 0.3, h = 1.7) {
    for (let bx = Math.floor(x - r); bx <= Math.floor(x + r); bx++)
      for (let by = Math.floor(y); by <= Math.floor(y + h - 0.01); by++)
        for (let bz = Math.floor(z - r); bz <= Math.floor(z + r); bz++) if (this.solid(bx, by, bz)) return true;
    return false;
  }

  // ---------- ochiurile unei bucăți
  /**
   * Fețele vizibile ale bucății (cx, cy, cz), combinate (greedy meshing), pe feluri: opac, decupat, transparent, cruce.
   * placa(v, fata) → numărul plăcii din atlas (fata: 'sus' | 'jos' | 'lat'). Întoarce pentru fiecare fel
   * { poz: number[], uv: number[], placa: number[], umbra: number[], idx: number[], fete }.
   */
  ochiuri(cx, cy, cz, placa) {
    const fel = { opac: plasa(), decupat: plasa(), transparent: plasa(), cruce: plasa() };
    const u = this.b.get(cheie(cx, cy, cz));
    if (!u) return fel;
    const ox = cx * C;
    const oy = cy * C;
    const oz = cz * C;
    const get = (x, y, z) => (x >= 0 && y >= 0 && z >= 0 && x < C && y < C && z < C ? u[ic(x, y, z)] : this.get(ox + x, oy + y, oz + z));
    const vizibil = (a, b) => {
      if (!a) return false;
      const fa = BLOCURI[a]?.fel;
      if (fa === 'cruce') return false;
      if (eOpac(b)) return false;
      if (fa === 'opac') return true;
      return a !== b; // decupat și transparent: nu între doi vecini la fel (apa lângă apă)
    };
    const mask = new Int32Array(C * C);
    for (let d = 0; d < 3; d++) {
      const ua = (d + 1) % 3;
      const va = (d + 2) % 3;
      const q = [0, 0, 0];
      q[d] = 1;
      for (const semn of [1, -1]) {
        const fata = d === 1 ? (semn > 0 ? 'sus' : 'jos') : 'lat';
        const umbra = d === 1 ? (semn > 0 ? 1 : 0.55) : d === 0 ? 0.8 : 0.68;
        for (let s = 0; s < C; s++) {
          // masca stratului s: ce față se vede spre semn
          let n = 0;
          const p = [0, 0, 0];
          p[d] = s;
          for (p[va] = 0; p[va] < C; p[va]++)
            for (p[ua] = 0; p[ua] < C; p[ua]++) {
              const a = get(p[0], p[1], p[2]);
              const b = get(p[0] + q[0] * semn, p[1] + q[1] * semn, p[2] + q[2] * semn);
              mask[n++] = vizibil(a, b) ? a * 8 + (fata === 'sus' ? 1 : fata === 'jos' ? 2 : 3) : 0;
            }
          // dreptunghiurile cât mai mari, din masca stratului
          n = 0;
          for (let j = 0; j < C; j++)
            for (let i = 0; i < C; ) {
              const m = mask[n];
              if (!m) {
                i++;
                n++;
                continue;
              }
              let w = 1;
              while (i + w < C && mask[n + w] === m) w++;
              let h = 1;
              sus: for (; j + h < C; h++)
                for (let k = 0; k < w; k++)
                  if (mask[n + k + h * C] !== m) break sus;
              const v = m >> 3;
              const pos = [0, 0, 0];
              pos[d] = s + (semn > 0 ? 1 : 0);
              pos[ua] = i;
              pos[va] = j;
              const du = [0, 0, 0];
              du[ua] = w;
              const dv = [0, 0, 0];
              dv[va] = h;
              const f = BLOCURI[v].fel === 'opac' ? fel.opac : BLOCURI[v].fel === 'decupat' ? fel.decupat : fel.transparent;
              patrat(f, [ox + pos[0], oy + pos[1], oz + pos[2]], du, dv, [q[0] * semn, q[1] * semn, q[2] * semn], placa(v, fata), umbra, v === APA ? -0.12 : 0);
              for (let l = 0; l < h; l++) for (let k = 0; k < w; k++) mask[n + k + l * C] = 0;
              i += w;
              n += w;
            }
        }
      }
    }
    // florile și grâul: două plăci încrucișate în fiecare celulă
    for (let y = 0; y < C; y++)
      for (let z = 0; z < C; z++)
        for (let x = 0; x < C; x++) {
          const v = u[ic(x, y, z)];
          if (!v || BLOCURI[v].fel !== 'cruce') continue;
          const t = placa(v, 'lat');
          const X0 = ox + x;
          const Y0 = oy + y;
          const Z0 = oz + z;
          for (const [a, b] of [[[0.15, 0.15], [0.85, 0.85]], [[0.15, 0.85], [0.85, 0.15]]]) {
            const o = [X0 + a[0], Y0, Z0 + a[1]];
            const du = [b[0] - a[0], 0, b[1] - a[1]];
            patrat(fel.cruce, o, du, [0, 0.9, 0], null, t, 0.95, 0, true);
          }
        }
    return fel;
  }
}

function plasa() {
  return { poz: [], uv: [], placa: [], umbra: [], idx: [], fete: 0 };
}
/** Un dreptunghi: colțul o, laturile du și dv, normala nrm; uv în coordonatele lumii (shader-ul repetă placa la fiecare cub). */
function patrat(f, o, du, dv, nrm, placa, umbra, coboara = 0, cruce = false) {
  const b = f.poz.length / 3;
  const v = [o, [o[0] + du[0], o[1] + du[1], o[2] + du[2]], [o[0] + du[0] + dv[0], o[1] + du[1] + dv[1], o[2] + du[2] + dv[2]], [o[0] + dv[0], o[1] + dv[1], o[2] + dv[2]]];
  for (const p of v) {
    // apa de sus stă puțin mai jos decât malul
    f.poz.push(p[0], p[1] + (coboara && nrm && nrm[1] > 0 ? coboara : 0), p[2]);
    if (cruce) f.uv.push(p === v[0] || p === v[3] ? 0 : 1, p[1] - Math.floor(o[1]));
    else if (nrm[0]) f.uv.push(p[2], p[1]);
    else if (nrm[2]) f.uv.push(p[0], p[1]);
    else f.uv.push(p[0], p[2]);
    f.placa.push(placa);
    f.umbra.push(umbra);
  }
  // ordinea vârfurilor: fața privește spre normală (pentru plăcile încrucișate: amândouă fețele)
  const cx = du[1] * dv[2] - du[2] * dv[1];
  const cy = du[2] * dv[0] - du[0] * dv[2];
  const cz = du[0] * dv[1] - du[1] * dv[0];
  if (cruce) f.idx.push(b, b + 1, b + 2, b, b + 2, b + 3, b, b + 2, b + 1, b, b + 3, b + 2);
  else if (cx * nrm[0] + cy * nrm[1] + cz * nrm[2] > 0) f.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  else f.idx.push(b, b + 2, b + 1, b, b + 3, b + 2);
  f.fete++;
}

// ⚡ Motorul „Scânteia”: construcțiile după plan (cod pur, la fel pe telefon și pe server).
// Un plan are o zonă în lume (unde se construiește), un exemplu pas cu pas („fantoma”) și reguli verificabile.
// Regulile de formă și de număr sunt cele din Lumea Cuburilor (public/js/lume-reguli.mjs, refolosit ca atare);
// motorul adaugă regulile care se uită la lumea din jur: pe apă, pe maluri, lângă apă și circuitele Scânteii.
//
// Plan: { id, zona: { x, y, z, w, h, d }, exemplu: [[dx, dy, dz, cheie]], reguli: [{ tip, …, text? }] }
// Construcția = cuburile din zonă diferite de lumea generată (puse de copil), [x, y, z, cub] față de colțul zonei.
import * as R from '../lume-reguli.mjs';
import { ID, APA, BLOCURI } from './blocuri.mjs';

const REGULI_LUME = ['peste-apa', 'pe-maluri', 'langa-apa', 'circuit'];
export const TIPURI = [...R.TIPURI, ...REGULI_LUME];

/** Cuburile puse de copil în zona planului: [[x, y, z, cub]] (față de colțul zonei). */
export function celule(plan, lume, baza) {
  const { x: X, y: Y, z: Z, w, h, d } = plan.zona;
  const out = [];
  for (let y = 0; y < h; y++)
    for (let z = 0; z < d; z++)
      for (let x = 0; x < w; x++) {
        const v = lume.get(X + x, Y + y, Z + z);
        if (v && v !== APA && v !== baza.get(X + x, Y + y, Z + z)) out.push([x, y, z, v]);
      }
  return out;
}

const inSet = (cub) => new Set((Array.isArray(cub) ? cub : [cub]).map((c) => (typeof c === 'string' ? ID[c] : c)));
const VECINI = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];

/** Drumul curentului: de la Piatra Scânteii până la priză, prin sârmă și întrerupătoare (doar cele închise, dacă `inchis`). */
export function curentAjunge(lume, zona, { conduce }) {
  const m = 2;
  const ok = (x, y, z) => x >= zona.x - m && y >= zona.y - m && z >= zona.z - m && x < zona.x + zona.w + m && y < zona.y + zona.h + m && z < zona.z + zona.d + m;
  const coada = [];
  const vazut = new Set();
  for (let y = zona.y - m; y < zona.y + zona.h + m; y++)
    for (let z = zona.z - m; z < zona.z + zona.d + m; z++)
      for (let x = zona.x - m; x < zona.x + zona.w + m; x++)
        if (lume.get(x, y, z) === ID.scanteie) {
          coada.push([x, y, z]);
          vazut.add(`${x},${y},${z}`);
        }
  for (let i = 0; i < coada.length; i++) {
    const [x, y, z] = coada[i];
    for (const [dx, dy, dz] of VECINI) {
      const p = [x + dx, y + dy, z + dz];
      const k = p.join(',');
      if (vazut.has(k) || !ok(...p)) continue;
      const v = lume.get(...p);
      if (v === ID.priza) return true;
      if (!conduce.has(v)) continue;
      vazut.add(k);
      coada.push(p);
    }
  }
  return false;
}

function regulaLume(r, c, plan, lume) {
  const Z = plan.zona;
  const abs = c.map(([x, y, z, v]) => [x + Z.x, y + Z.y, z + Z.z, v]);
  const apaSub = (x, y, z) => {
    for (let k = 1; k <= 4; k++) {
      const v = lume.get(x, y - k, z);
      if (v === APA) return true;
      if (v) return false;
    }
    return false;
  };
  switch (r.tip) {
    case 'peste-apa':
      return abs.some(([x, y, z]) => apaSub(x, y, z));
    case 'pe-maluri': {
      // capetele (pe latura lungă) stau pe pământ, iar la mijloc e apă dedesubt
      const m = R.masuri(c);
      if (!m.n) return false;
      const pe = m.w >= m.d ? 0 : 2;
      const min = Math.min(...c.map((q) => q[pe]));
      const max = Math.max(...c.map((q) => q[pe]));
      const capat = (val) => abs.filter((q) => q[pe] - (pe === 0 ? Z.x : Z.z) === val);
      const pePamant = (lista) => lista.length > 0 && lista.every(([x, y, z]) => lume.solid(x, y - 1, z) && lume.get(x, y - 1, z) !== APA);
      return max > min && pePamant(capat(min)) && pePamant(capat(max)) && abs.some(([x, y, z]) => apaSub(x, y, z));
    }
    case 'langa-apa': {
      const m = inSet(r.cub);
      return abs.some(([x, y, z, v]) => m.has(v) && VECINI.some(([dx, dy, dz]) => lume.get(x + dx, y + dy, z + dz) === APA));
    }
    case 'circuit': {
      const sarma = ID.sarma;
      const inchis = ID['intrerupator-inchis'];
      const deschis = ID.intrerupator;
      if (r.mod === 'inchis') return curentAjunge(lume, Z, { conduce: new Set([sarma, inchis]) });
      if (r.mod === 'oprit-de-intrerupator') return !curentAjunge(lume, Z, { conduce: new Set([sarma]) }) && curentAjunge(lume, Z, { conduce: new Set([sarma, inchis, deschis]) });
      return curentAjunge(lume, Z, { conduce: new Set([sarma, inchis, deschis]) });
    }
    default:
      return false;
  }
}

/** Regulile planului, bifate: [{ ok, text, acum }]. */
export function verifica(plan, lume, baza) {
  const c = celule(plan, lume, baza);
  return plan.reguli.map((r) => {
    if (REGULI_LUME.includes(r.tip)) return { ok: c.length > 0 && regulaLume(r, c, plan, lume), text: r.text || r.tip };
    // regulile din Lumea Cuburilor primesc cuburile după id (cheile din plan devin id-uri)
    const rr = { ...r, cub: r.cub == null ? undefined : Array.isArray(r.cub) ? r.cub.map((k) => (typeof k === 'string' ? ID[k] : k)) : typeof r.cub === 'string' ? ID[r.cub] : r.cub };
    if (rr.cub === undefined) delete rr.cub;
    const v = R.verificaRegula(rr, c);
    return { ok: v.ok, text: r.text || v.text, acum: v.acum };
  });
}
export const eGata = (plan, lume, baza) => verifica(plan, lume, baza).every((r) => r.ok);

/** „Fantoma” pas cu pas: următorul cub din exemplu care nu e încă la locul lui (sau null, dacă exemplul e gata). */
export function pasulUrmator(plan, lume) {
  for (const [dx, dy, dz, k] of plan.exemplu || []) {
    const x = plan.zona.x + dx;
    const y = plan.zona.y + dy;
    const z = plan.zona.z + dz;
    const vrut = ID[k];
    const are = lume.get(x, y, z);
    // întrerupătorul pus (deschis sau închis) e la locul lui
    if (are === vrut || (vrut === ID.intrerupator && are === ID['intrerupator-inchis'])) continue;
    return { x, y, z, cheie: k };
  }
  return null;
}
/** Câte cuburi din exemplu sunt puse: { puse, total }. */
export function progres(plan, lume) {
  const total = (plan.exemplu || []).length;
  let puse = 0;
  for (const [dx, dy, dz, k] of plan.exemplu || []) {
    const v = lume.get(plan.zona.x + dx, plan.zona.y + dy, plan.zona.z + dz);
    if (v === ID[k] || (ID[k] === ID.intrerupator && v === ID['intrerupator-inchis'])) puse++;
  }
  return { puse, total };
}
/** E punctul (x, y, z) în zona planului? */
export const inZona = (plan, x, y, z) => {
  const Z = plan.zona;
  return x >= Z.x && y >= Z.y && z >= Z.z && x < Z.x + Z.w && y < Z.y + Z.h && z < Z.z + Z.d;
};
/** Verifică un plan din pachetul jocului (folosit de teste): reguli cunoscute, exemplul în zonă și cu cuburi care există. */
export function planValid(plan) {
  const e = [];
  if (!plan?.id || !plan.zona) return ['fără id sau zonă'];
  for (const r of plan.reguli || []) if (!TIPURI.includes(r.tip)) e.push(`regulă necunoscută: ${r.tip}`);
  for (const [x, y, z, k] of plan.exemplu || []) {
    if (!ID[k] || !BLOCURI[ID[k]]) e.push(`cub necunoscut: ${k}`);
    if (x < 0 || y < 0 || z < 0 || x >= plan.zona.w || y >= plan.zona.h || z >= plan.zona.d) e.push(`în afara zonei: ${x},${y},${z}`);
  }
  return e;
}

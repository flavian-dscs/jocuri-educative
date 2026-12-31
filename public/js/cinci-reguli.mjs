// 🎓 Școala jocurilor lui Kooli: ⚫ Cinci la rând (jocul cu piese pe grilă, ca „X și 0”, dar până la cinci), regulile
// (aceleași în aplicație și pe server). Pe rând, fiecare pune o piesă pe o căsuță liberă. Câștigă cine face primul
// un rând de cinci (sau mai multe) piese ale lui: orizontal, vertical sau în diagonală. Tabla plină: egalitate.
// Tabla: 7 × 7 la „Ca la grădiniță”, 9 × 9 la celelalte niveluri. Căsuțele: r·N + c.
import { nivelPentru, INSIGNA_NIVEL, NIVELURI as NIV, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, hazard } from './tabla-reguli.mjs';

export { nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'cinci', nume: 'Cinci la rând', icon: '⚫', scurt: 'Pui piese pe rând și faci primul un rând de cinci.' };
export const MAX_MUTARI = 81;
export const NIVELURI = {
  gradinita: { ...NIV.gradinita, marime: 7 },
  scoala: { ...NIV.scoala, marime: 9 },
  istet: { ...NIV.istet, marime: 9 },
};
export const optiuni = (o) => optiuniTabla(o, NIVELURI);
const DIR = [[0, 1], [1, 0], [1, 1], [1, -1]];

export function nou(seed, o) {
  const op = optiuni(o);
  const N = NIVELURI[op.nivel].marime;
  return { ...stareNoua(seed, op), joc: 'cinci', N, t: Array(N * N).fill(null), linie: null };
}
export const copie = (st) => ({ ...st, t: st.t.slice() });
export const legale = (st) => (st.gata ? [] : st.t.map((x, k) => (x == null ? { k } : null)).filter(Boolean));

/** Rândul de cel puțin 5 care trece prin căsuța `k` (sau null). */
export function rand5(t, N, k) {
  const i = t[k];
  if (i == null) return null;
  const r = Math.floor(k / N);
  const c = k % N;
  for (const [dr, dc] of DIR) {
    const L = [k];
    for (const s of [1, -1]) {
      let rr = r + dr * s;
      let cc = c + dc * s;
      while (rr >= 0 && rr < N && cc >= 0 && cc < N && t[rr * N + cc] === i) {
        L.push(rr * N + cc);
        rr += dr * s;
        cc += dc * s;
      }
    }
    if (L.length >= 5) return L.sort((a, b) => a - b);
  }
  return null;
}

/** O mutare: { k } = căsuța unde pui piesa. */
export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const k = Number(m.k);
  if (!Number.isInteger(k) || k < 0 || k >= st.t.length || st.t[k] != null) throw new Error('Căsuța nu e liberă.');
  st.mutari++;
  const i = st.rand;
  st.t[k] = i;
  st.ultima = { i, k };
  const L = rand5(st.t, st.N, k);
  if (L) {
    st.linie = L;
    return termina(st, i);
  }
  st.rand = altul(i);
  if (st.t.every((x) => x != null)) return termina(st, null);
  return st;
}

/** Cât de bun e rândul pe care l-ar face `i` punând în `k`, pe o direcție: piesele la rând și capetele libere. */
function linieIn(t, N, k, i, dr, dc) {
  const r = Math.floor(k / N);
  const c = k % N;
  let n = 1;
  let libere = 0;
  for (const s of [1, -1]) {
    let rr = r + dr * s;
    let cc = c + dc * s;
    while (rr >= 0 && rr < N && cc >= 0 && cc < N && t[rr * N + cc] === i) {
      n++;
      rr += dr * s;
      cc += dc * s;
    }
    if (rr >= 0 && rr < N && cc >= 0 && cc < N && t[rr * N + cc] == null) libere++;
  }
  return [n, libere];
}
const VALOARE = (n, libere) => {
  if (n >= 5) return 100000;
  if (!libere) return 0;
  if (n === 4) return libere === 2 ? 15000 : 3000;
  if (n === 3) return libere === 2 ? 2000 : 200;
  if (n === 2) return libere === 2 ? 120 : 15;
  return libere === 2 ? 8 : 2;
};
/** Cât valorează căsuța `k` pentru `i` (ce rânduri face). */
export function valoare(t, N, k, i) {
  let v = 0;
  let trei = 0;
  for (const [dr, dc] of DIR) {
    const [n, l] = linieIn(t, N, k, i, dr, dc);
    v += VALOARE(n, l);
    if ((n === 3 && l === 2) || n === 4) trei++;
  }
  if (trei >= 2) v += 8000; // două rânduri deodată: nu se pot opri amândouă
  return v;
}
/** Căsuțele libere de lângă piese (sau mijlocul, pe tabla goală). */
function aproape(st) {
  const { N, t } = st;
  const v = [];
  t.forEach((x, k) => {
    if (x != null) return;
    const r = Math.floor(k / N);
    const c = k % N;
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if ((dr || dc) && rr >= 0 && rr < N && cc >= 0 && cc < N && t[rr * N + cc] != null) {
          v.push(k);
          return;
        }
      }
    }
  });
  return v.length ? v : [Math.floor(N / 2) * N + Math.floor(N / 2)];
}

/** Mutarea lui Kooli. Ușor: de multe ori la întâmplare, lângă piese, și uită uneori să te oprească. Mediu: se uită la
 *  rândurile lui și ale tale. Isteț: cântărește atent atacul și apărarea și caută două rânduri deodată. */
export function ai(st, nivel = st.nivel) {
  if (st.gata) return null;
  const tip = NIVELURI[nivel].ai;
  const eu = st.rand;
  const el = altul(eu);
  const loc = aproape(st);
  const [wa, wd, zg] = tip === 'usor' ? [1, 0.35, 400] : tip === 'mediu' ? [1, 0.8, 40] : [1.1, 1, 4];
  if (tip === 'usor' && hazard(st.seed, st.mutari, 5) < 0.45) return { k: loc[Math.floor(hazard(st.seed, st.mutari, 6) * loc.length)] };
  let best = null;
  loc.forEach((k, q) => {
    const v = valoare(st.t, st.N, k, eu) * wa + valoare(st.t, st.N, k, el) * wd + hazard(st.seed, st.mutari, q) * zg;
    if (!best || v > best[0]) best = [v, k];
  });
  return { k: best[1] };
}

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

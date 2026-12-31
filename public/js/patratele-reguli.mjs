// 🎓 Școala jocurilor lui Kooli: ✏️ Pătrățelele (puncte și linii), regulile (aceleași în aplicație și pe server).
// Pe o tablă cu puncte, pe rând, fiecare trage o linie între două puncte vecine (orizontal sau vertical).
//  - Cine trage a patra linie din jurul unui pătrățel îl închide: pătrățelul e al lui și mai trage o linie.
//  - Jocul se termină când toate liniile sunt trase; câștigă cine are mai multe pătrățele.
// Liniile au numere: întâi cele orizontale (rândul r = 0 … R, coloana c = 0 … C-1: r·C + c), apoi cele verticale
// (rândul r = 0 … R-1, coloana c = 0 … C: H + r·(C+1) + c), unde H = (R+1)·C. Pătrățelul (r, c) are numărul r·C + c.
// Tabla: 3 × 3 pătrățele la „Ca la grădiniță”, 4 × 4 la „Ca la școală”, 5 × 5 la „Kooli isteț”.
import { nivelPentru, INSIGNA_NIVEL, NIVELURI as NIV, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, alege, hazard } from './tabla-reguli.mjs';

export { nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'patratele', nume: 'Pătrățelele', icon: '✏️', scurt: 'Tragi linii între puncte și închizi pătrățele.' };
export const MAX_MUTARI = 80;
export const NIVELURI = {
  gradinita: { ...NIV.gradinita, marime: 3 },
  scoala: { ...NIV.scoala, marime: 4 },
  istet: { ...NIV.istet, marime: 5 },
};
export const optiuni = (o) => optiuniTabla(o, NIVELURI);

/** Geometria tablei de R × C pătrățele: liniile fiecărui pătrățel și pătrățelele fiecărei linii. */
export function geometrie(R, C) {
  const H = (R + 1) * C;
  const h = (r, c) => r * C + c;
  const v = (r, c) => H + r * (C + 1) + c;
  const laturi = [];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) laturi.push([h(r, c), h(r + 1, c), v(r, c), v(r, c + 1)]);
  const L = H + R * (C + 1);
  const cutiiLinie = Array.from({ length: L }, () => []);
  laturi.forEach((ls, b) => ls.forEach((l) => cutiiLinie[l].push(b)));
  return { R, C, H, L, h, v, laturi, cutiiLinie };
}
const GEO = new Map();
export const geo = (n) => {
  if (!GEO.has(n)) GEO.set(n, geometrie(n, n));
  return GEO.get(n);
};

export function nou(seed, o) {
  const op = optiuni(o);
  const n = NIVELURI[op.nivel].marime;
  const g = geo(n);
  return { ...stareNoua(seed, op), joc: 'patratele', n, linii: Array(g.L).fill(null), cutii: Array(n * n).fill(null) };
}
export const copie = (st) => ({ ...st, linii: st.linii.slice(), cutii: st.cutii.slice() });
/** Câte laturi trase are pătrățelul `b`. */
export const trase = (st, b) => geo(st.n).laturi[b].filter((l) => st.linii[l] != null).length;
export const scor = (st, i) => st.cutii.filter((x) => x === i).length;

export function legale(st) {
  if (st.gata) return [];
  return st.linii.map((x, l) => (x == null ? { l } : null)).filter(Boolean);
}

/** O mutare: { l } = linia trasă. */
export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const l = Number(m.l);
  const g = geo(st.n);
  if (!Number.isInteger(l) || l < 0 || l >= g.L || st.linii[l] != null) throw new Error('Linia e deja trasă.');
  st.mutari++;
  const i = st.rand;
  st.linii[l] = i;
  const inchise = g.cutiiLinie[l].filter((b) => trase(st, b) === 4);
  for (const b of inchise) st.cutii[b] = i;
  st.ultima = { i, l, inchise };
  if (st.cutii.every((x) => x != null)) {
    const a = scor(st, 0);
    const b = scor(st, 1);
    st.puncte = Math.abs(a - b);
    return termina(st, a > b ? 0 : b > a ? 1 : null);
  }
  if (!inchise.length) st.rand = altul(i);
  return st;
}

/** Liniile care închid un pătrățel acum. */
export const inchid = (st) => legale(st).filter((m) => geo(st.n).cutiiLinie[m.l].some((b) => trase(st, b) === 3));
/** Liniile „sigure”: nu fac a treia latură a niciunui pătrățel (nu-i dau nimic celuilalt). */
export const sigure = (st) => legale(st).filter((m) => geo(st.n).cutiiLinie[m.l].every((b) => trase(st, b) < 2));
/** Câte pătrățele poate lua celălalt la rând, dacă trag linia `l` (le ia pe toate, unul după altul). */
function cateDau(st, l) {
  const s = copie(st);
  s.linii[l] = st.rand;
  let n = 0;
  for (;;) {
    const m = legale(s).find((x) => geo(s.n).cutiiLinie[x.l].some((b) => trase(s, b) === 3));
    if (!m) return n;
    s.linii[m.l] = 1;
    n += geo(s.n).cutiiLinie[m.l].filter((b) => trase(s, b) === 4).length;
  }
}

/** Mutarea lui Kooli. Ușor: închide uneori pătrățele, altfel o linie la întâmplare. Mediu: închide ce poate și trage
 *  linii sigure. Isteț: la fel, iar când nu mai sunt linii sigure îi dă celuilalt cât mai puține pătrățele. */
export function ai(st, nivel = st.nivel) {
  const opt = legale(st);
  if (!opt.length) return null;
  const tip = NIVELURI[nivel].ai;
  const bune = inchid(st);
  if (tip === 'usor') {
    if (bune.length && hazard(st.seed, st.mutari, 3) < 0.6) return alege(st, bune);
    return alege(st, opt);
  }
  if (bune.length) return alege(st, bune);
  const sig = sigure(st);
  if (sig.length) return alege(st, sig);
  if (tip === 'mediu') return alege(st, opt);
  let best = null;
  for (const m of opt) {
    const d = cateDau(st, m.l);
    if (!best || d < best[0]) best = [d, m];
  }
  return best[1];
}

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

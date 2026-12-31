// 🎓 Școala jocurilor lui Kooli: 🃏 Perechi (jocul de memorie), regulile (aceleași în aplicație și pe server).
// Cărțile stau cu fața în jos; fiecare desen apare pe două cărți. La rând, întorci două cărți: dacă au același desen,
// ai găsit o pereche (o păstrezi și mai întorci două); dacă nu, se întorc la loc și e rândul celuilalt.
// Câștigă cine are mai multe perechi la final. 6 perechi la „Ca la grădiniță”, 8 la „Ca la școală”, 10 la „Kooli isteț”.
// Amestecul vine din seed-ul dat de server. Kooli „ține minte” cărțile văzute (de amândoi) doar cât îl lasă nivelul:
// dacă își amintește sau nu o carte se hotărăște din seed, din carte și din mutarea la care a văzut-o ultima dată,
// așa că serverul rejoacă exact aceleași mutări.
import { nivelPentru, INSIGNA_NIVEL, NIVELURI as NIV, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, alege, hazard, rng, amesteca } from './tabla-reguli.mjs';

export { nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'perechi', nume: 'Perechi', icon: '🃏', scurt: 'Întorci câte două cărți și ții minte unde e fiecare desen.' };
export const MAX_MUTARI = 200;
export const DESENE = ['🍎', '🐶', '⭐', '🚗', '🌸', '🐱', '🍌', '🎈', '🐟', '🌞', '🦋', '🍓'];
export const NUME_DESEN = { '🍎': 'mărul', '🐶': 'cățelul', '⭐': 'steluța', '🚗': 'mașinuța', '🌸': 'floarea', '🐱': 'pisica', '🍌': 'banana', '🎈': 'balonul', '🐟': 'peștele', '🌞': 'soarele', '🦋': 'fluturele', '🍓': 'căpșuna' };
export const NIVELURI = {
  gradinita: { ...NIV.gradinita, perechi: 6, coloane: 4, memorie: 0.3 },
  scoala: { ...NIV.scoala, perechi: 8, coloane: 4, memorie: 0.65 },
  istet: { ...NIV.istet, perechi: 10, coloane: 5, memorie: 0.95 },
};
export const optiuni = (o) => optiuniTabla(o, NIVELURI);

export function nou(seed, o) {
  const op = optiuni(o);
  const N = NIVELURI[op.nivel];
  const r = rng(seed);
  const desene = amesteca(DESENE, r).slice(0, N.perechi);
  const carti = amesteca([...desene, ...desene], r);
  return { ...stareNoua(seed, op), joc: 'perechi', carti, luate: Array(carti.length).fill(null), vazutLa: Array(carti.length).fill(-1) };
}
export const copie = (st) => ({ ...st, carti: st.carti.slice(), luate: st.luate.slice(), vazutLa: st.vazutLa.slice() });
export const perechi = (st, i) => st.luate.filter((x) => x === i).length / 2;
const libere = (st) => st.luate.map((x, k) => (x == null ? k : -1)).filter((k) => k >= 0);

export function legale(st) {
  if (st.gata) return [];
  const l = libere(st);
  const v = [];
  for (const a of l) for (const b of l) if (a < b) v.push({ a, b });
  return v;
}

/** O mutare: { a, b } = cele două cărți întoarse (diferite, încă pe masă). */
export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const a = Number(m.a);
  const b = Number(m.b);
  const n = st.carti.length;
  if (!Number.isInteger(a) || !Number.isInteger(b) || a === b || a < 0 || b < 0 || a >= n || b >= n) throw new Error('Alege două cărți diferite.');
  if (st.luate[a] != null || st.luate[b] != null) throw new Error('Cartea a fost deja luată.');
  st.mutari++;
  const i = st.rand;
  const pereche = st.carti[a] === st.carti[b];
  st.vazutLa[a] = st.mutari;
  st.vazutLa[b] = st.mutari;
  if (pereche) {
    st.luate[a] = i;
    st.luate[b] = i;
  }
  st.ultima = { i, a, b, pereche };
  if (st.luate.every((x) => x != null)) {
    const x = perechi(st, 0);
    const y = perechi(st, 1);
    st.puncte = Math.abs(x - y);
    return termina(st, x > y ? 0 : y > x ? 1 : null);
  }
  if (!pereche) st.rand = altul(i);
  return st;
}

/** Își amintește Kooli cartea `k`? (a văzut-o și memoria nivelului îl ajută) */
const tineMinte = (st, k, p) => st.vazutLa[k] >= 0 && hazard(st.seed, k, st.vazutLa[k], 11) < p;

/** Mutarea lui Kooli: întâi o pereche pe care o știe; altfel întoarce o carte necunoscută și, dacă știe unde e
 *  perechea ei, o întoarce și pe aceea; altfel încă o carte necunoscută. */
export function ai(st, nivel = st.nivel) {
  if (st.gata) return null;
  const p = NIVELURI[nivel].memorie;
  const l = libere(st);
  const stiute = l.filter((k) => tineMinte(st, k, p));
  for (const a of stiute) {
    const b = stiute.find((x) => x !== a && st.carti[x] === st.carti[a]);
    if (b != null) return { a: Math.min(a, b), b: Math.max(a, b) };
  }
  const nestiute = l.filter((k) => !stiute.includes(k));
  const nevazute = nestiute.filter((k) => st.vazutLa[k] < 0);
  const a = alege(st, nevazute.length ? nevazute : nestiute.length ? nestiute : l, 1);
  const pereche = stiute.find((x) => x !== a && st.carti[x] === st.carti[a]);
  if (pereche != null) return { a: Math.min(a, pereche), b: Math.max(a, pereche) };
  const cand = l.filter((k) => k !== a);
  const necunoscute = cand.filter((k) => !stiute.includes(k));
  const noi = necunoscute.filter((k) => st.vazutLa[k] < 0);
  const b = alege(st, noi.length ? noi : necunoscute.length ? necunoscute : cand, 2);
  return { a: Math.min(a, b), b: Math.max(a, b) };
}
/** Ajutorul pentru copil: o pereche pe care a văzut-o (cărțile întoarse deja, ținute minte perfect). */
export function sfat(st) {
  const l = libere(st);
  const vazute = l.filter((k) => st.vazutLa[k] >= 0);
  for (const a of vazute) {
    const b = vazute.find((x) => x !== a && st.carti[x] === st.carti[a]);
    if (b != null) return { a: Math.min(a, b), b: Math.max(a, b) };
  }
  return null;
}

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

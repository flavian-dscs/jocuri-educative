// 🎓 Școala jocurilor lui Kooli: 🌰 Mancala (semințele din gropi), regulile (aceleași în aplicație și pe server).
// Fiecare are un șir de gropi cu semințe și o „casă” (groapa mare). La rând, iei toate semințele dintr-o groapă de-a ta
// și le pui câte una în gropile următoare, în sensul jocului, inclusiv în casa ta (casa celuilalt o sari).
//  - Dacă ultima sămânță cade în casa ta, mai joci o dată.
//  - Dacă ultima sămânță cade într-o groapă goală de-a ta, iar în groapa din fața ei sunt semințe, le iei pe toate
//    (și sămânța ta) în casa ta.
//  - Jocul se termină când cineva nu mai are semințe în gropi; celălalt își pune semințele rămase în casa lui.
//    Câștigă cine are mai multe semințe în casă.
// Gropile: 0 … n-1 ale copilului, n = casa copilului, n+1 … 2n ale lui Kooli, 2n+1 = casa lui Kooli (sensul: 0 → 2n+1 → 0).
// La „Ca la grădiniță”: 3 gropi cu câte 3 semințe, iar copilul numără semințele din groapă înainte să le împartă.
import { nivelPentru, INSIGNA_NIVEL, NIVELURI as NIV, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, alege, ceaMaiBuna } from './tabla-reguli.mjs';

export { nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'mancala', nume: 'Mancala', icon: '🌰', scurt: 'Împarți semințele din groapă în groapă și le aduni în casa ta.' };
export const MAX_MUTARI = 300;
export const NIVELURI = {
  gradinita: { ...NIV.gradinita, gropi: 3, seminte: 3, numara: true },
  scoala: { ...NIV.scoala, gropi: 6, seminte: 4, numara: false },
  istet: { ...NIV.istet, gropi: 6, seminte: 4, numara: false },
};
export const optiuni = (o) => optiuniTabla(o, NIVELURI);

export function nou(seed, o) {
  const op = optiuni(o);
  const N = NIVELURI[op.nivel];
  const g = Array(2 * N.gropi + 2).fill(N.seminte);
  g[N.gropi] = 0;
  g[2 * N.gropi + 1] = 0;
  return { ...stareNoua(seed, op), joc: 'mancala', n: N.gropi, g };
}
export const copie = (st) => ({ ...st, g: st.g.slice() });
/** Groapa `k` (0 … n-1) a jucătorului `i`, ca indice în șir. */
export const groapa = (st, i, k) => (i === 0 ? k : st.n + 1 + k);
export const casa = (st, i) => (i === 0 ? st.n : 2 * st.n + 1);
export const alCui = (st, x) => (x < st.n ? 0 : x === st.n ? 'casa0' : x <= 2 * st.n ? 1 : 'casa1');
/** Groapa din fața gropii `x` (de partea celuilalt). */
export const inFata = (st, x) => 2 * st.n - x;
export const seminteIn = (st, i) => Array.from({ length: st.n }, (_, k) => st.g[groapa(st, i, k)]).reduce((a, b) => a + b, 0);

export function legale(st) {
  if (st.gata) return [];
  return Array.from({ length: st.n }, (_, k) => k).filter((k) => st.g[groapa(st, st.rand, k)] > 0).map((k) => ({ g: k }));
}

/** O mutare: { g } = groapa de unde iei semințele (0 … n-1, de partea ta); la grădiniță și r = câte semințe a numărat copilul. */
export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const i = st.rand;
  const k = Number(m.g);
  if (!Number.isInteger(k) || k < 0 || k >= st.n) throw new Error('Groapa nu e a ta.');
  let x = groapa(st, i, k);
  let s = st.g[x];
  if (!s) throw new Error('Groapa e goală.');
  st.mutari++;
  let bun = null;
  if (!simulare && i === 0 && st.cu === 'kooli' && NIVELURI[st.nivel].numara) {
    st.intrebari++;
    bun = Number(m.r) === s;
    if (bun) st.corecte++;
  }
  const L = st.g.length;
  const casaMea = casa(st, i);
  const casaLui = casa(st, altul(i));
  const de = x;
  st.g[x] = 0;
  const pe = [];
  while (s > 0) {
    x = (x + 1) % L;
    if (x === casaLui) continue;
    st.g[x]++;
    pe.push(x);
    s--;
  }
  let luate = 0;
  const aMea = (y) => (i === 0 ? y < st.n : y > st.n && y <= 2 * st.n);
  if (aMea(x) && st.g[x] === 1 && st.g[inFata(st, x)] > 0) {
    luate = st.g[inFata(st, x)] + 1;
    st.g[casaMea] += luate;
    st.g[x] = 0;
    st.g[inFata(st, x)] = 0;
  }
  const iar = x === casaMea;
  st.ultima = { i, g: k, de, ultima: x, iar, luate, pe, bun, numar: pe.length };
  // s-au golit gropile cuiva: fiecare își strânge semințele rămase în casa lui
  if (!seminteIn(st, 0) || !seminteIn(st, 1)) {
    for (const j of [0, 1]) {
      for (let q = 0; q < st.n; q++) {
        st.g[casa(st, j)] += st.g[groapa(st, j, q)];
        st.g[groapa(st, j, q)] = 0;
      }
    }
    const a = st.g[casa(st, 0)];
    const b = st.g[casa(st, 1)];
    st.puncte = Math.abs(a - b);
    return termina(st, a > b ? 0 : b > a ? 1 : null);
  }
  if (!iar) st.rand = altul(i);
  return st;
}

export const evalua = (st, eu) => st.g[casa(st, eu)] - st.g[casa(st, altul(eu))] + 0.1 * (seminteIn(st, eu) - seminteIn(st, altul(eu)));

/** Mutarea lui Kooli. Ușor: o groapă la întâmplare. Mediu: se uită doar la mutarea lui (mai joacă o dată, ia semințe).
 *  Isteț: se gândește 5 mutări înainte. */
export function ai(st, nivel = st.nivel) {
  const opt = legale(st);
  if (!opt.length) return null;
  const tip = NIVELURI[nivel].ai;
  const J = { legale, muta, copie };
  if (tip === 'usor') return alege(st, opt);
  if (tip === 'mediu') return ceaMaiBuna(J, st, 1, evalua, 0.8);
  return ceaMaiBuna(J, st, 5, evalua, 0.3);
}
/** Ajutorul pentru copil: mutarea lui Kooli isteț (fără numărat). */
export const sfat = (st) => ai(st, 'istet');

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

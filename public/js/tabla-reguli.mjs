// 🎓 Școala jocurilor lui Kooli: ce au la fel jocurile de masă în doi (Moara, Mancala, Pătrățelele, Damele, Cinci la rând,
// Perechi). Fiecare joc are fișierul lui de reguli (<joc>-reguli.mjs), același în aplicație și pe server, cu aceeași formă:
//   INFO, NIVELURI, nivelPentru(clasa), INSIGNA_NIVEL, optiuni(o), nou(seed, op), legale(st), muta(st, m), ai(st), rejoaca(seed, op, mutari)
// Starea are mereu: rand (0 = copilul, 1 = Kooli sau cel din familie), gata, castigator (0 / 1 / null = egal), mutari,
// ultima (ultima mutare), corecte și intrebari (răspunsurile copilului, unde jocul îl întreabă ceva).
// Kooli joacă pe 3 niveluri și e determinist: „norocul” lui vine din seed și din numărul mutării, așa că serverul
// rejoacă partida de la început, din mutările copilului (iar cu familia, din ale tuturor), și află rezultatul adevărat.

/** Generator de numere pseudo-aleatoare (mulberry32): același seed dă aceleași numere. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Un număr „la întâmplare” din [0, 1), mereu același pentru același seed și aceeași cheie (de ex. numărul mutării). */
export const hazard = (seed, ...k) => rng(k.reduce((a, x) => (Math.imul(a ^ (x + 0x9e3779b9), 0x85ebca6b) + 0x7f4a7c15) >>> 0, seed >>> 0))();
export function amesteca(v, r) {
  const a = v.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** Alege un element „la întâmplare”, dar determinist (seed-ul partidei și numărul mutării). */
export const alege = (st, v, k = 0) => v[Math.floor(hazard(st.seed, st.mutari, k) * v.length) % v.length];

// Cele trei niveluri, la fel la toate jocurile (bănuții victoriei: 1 / 2 / 3, ca la domino):
// 🧸 Ca la grădiniță (Kooli joacă ușor, aproape la întâmplare, și te ajută), 🎒 Ca la școală (Kooli e atent la ce e
// aproape, tu primești ajutor), 🧠 Kooli isteț (Kooli se gândește câteva mutări înainte, fără ajutor).
export const NIVELURI = {
  gradinita: { id: 'gradinita', nume: 'Ca la grădiniță', icon: '🧸', pentru: '5–6 ani și clasa pregătitoare', ai: 'usor', ajutor: true },
  scoala: { id: 'scoala', nume: 'Ca la școală', icon: '🎒', pentru: 'clasele I–II', ai: 'mediu', ajutor: true },
  istet: { id: 'istet', nume: 'Kooli isteț', icon: '🧠', pentru: 'clasele III–IV', ai: 'istet', ajutor: false },
};
export const nivelPentru = (clasa) => (clasa >= 3 ? 'istet' : clasa >= 1 ? 'scoala' : 'gradinita');
/** 🥈 Jucător: o victorie „Ca la școală”; 🥇 Maestru: o victorie cu „Kooli isteț”. */
export const INSIGNA_NIVEL = { jucator: 'scoala', maestru: 'istet' };

/** Opțiunile unei partide (verificate): nivelul și cu cine (Kooli sau familia, pe același telefon). */
export function optiuni(o = {}, NIV = NIVELURI) {
  const nivel = Object.hasOwn(NIV, String(o.nivel)) ? o.nivel : null;
  if (!nivel) throw new Error('Alege nivelul.');
  return { nivel, cu: o.cu === 'familie' ? 'familie' : 'kooli' };
}

/** Starea de început, comună: copilul (jucătorul 0) începe. */
export const stareNoua = (seed, op) => ({ seed: seed >>> 0, ...op, rand: 0, gata: false, castigator: null, mutari: 0, ultima: null, corecte: 0, intrebari: 0 });
export const altul = (i) => 1 - i;
export const termina = (st, castigator) => {
  st.gata = true;
  st.castigator = castigator;
  return st;
};

/**
 * Rejoacă partida de la început: mutările copilului (iar cu familia, ale tuturor); pe ale lui Kooli le face J.ai().
 * Aruncă o eroare dacă vreo mutare nu e voie.
 */
export function rejoacaJoc(J, seed, o, mutari) {
  if (!Array.isArray(mutari) || mutari.length > J.MAX_MUTARI) throw new Error('Partida lipsește.');
  const st = J.nou(seed, o);
  let k = 0;
  for (let pasi = 0; !st.gata && pasi < J.MAX_MUTARI * 2; pasi++) {
    if (st.cu === 'familie' || st.rand === 0) {
      if (k >= mutari.length) break;
      J.muta(st, mutari[k++]);
    } else J.muta(st, J.ai(st));
  }
  if (k < mutari.length) throw new Error('Prea multe mutări.');
  return st;
}

/** Căutare minimax cu tăiere alfa-beta, pentru Kooli isteț. eval(st) e din punctul de vedere al lui `eu`. */
export function minimax(J, st, adancime, eu, evalua, alfa = -Infinity, beta = Infinity) {
  if (st.gata) return st.castigator === eu ? 100000 + adancime : st.castigator == null ? 0 : -100000 - adancime;
  if (adancime <= 0) return evalua(st, eu);
  const opt = J.legale(st);
  if (!opt.length) return evalua(st, eu);
  const max = st.rand === eu;
  let best = max ? -Infinity : Infinity;
  for (const m of opt) {
    const s2 = J.copie(st);
    J.muta(s2, m, true);
    const v = minimax(J, s2, adancime - 1, eu, evalua, alfa, beta);
    if (max) {
      if (v > best) best = v;
      if (best > alfa) alfa = best;
    } else {
      if (v < best) best = v;
      if (best < beta) beta = best;
    }
    if (alfa >= beta) break;
  }
  return best;
}
/** Cea mai bună mutare după minimax (la egalitate, prima din `legale`, ca să fie deterministă).
 *  zgomot: un mic „noroc” (determinist) adăugat la scor, ca Kooli să nu joace mereu la fel. */
export function ceaMaiBuna(J, st, adancime, evalua, zgomot = 0) {
  const eu = st.rand;
  let best = null;
  J.legale(st).forEach((m, k) => {
    const s2 = J.copie(st);
    J.muta(s2, m, true);
    const v = minimax(J, s2, adancime - 1, eu, evalua) + (zgomot ? hazard(st.seed, st.mutari, k) * zgomot : 0);
    if (!best || v > best[0]) best = [v, m];
  });
  return best && best[1];
}

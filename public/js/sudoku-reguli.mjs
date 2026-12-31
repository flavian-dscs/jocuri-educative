// 🎓 Școala jocurilor lui Kooli: 🔢 Sudoku, regulile (aceleași în aplicație și pe server).
// Grila pornește dintr-un număr (seed) dat de server; generarea e deterministă, așa că serverul reface aceeași grilă
// și verifică, din mutările copilului, că a rezolvat-o el (ca la domino și la cărți).
//
// Regula, una singură: pe fiecare linie, pe fiecare coloană și în fiecare căsuță mare, fiecare număr apare o singură dată.
// Nivelurile cresc ca la Școala de șah, de la grila mică la cea mare:
//  - mic: 4 × 4, căsuțe mari de 2 × 2, numerele 1–4 (grădiniță, clasa pregătitoare);
//  - mijlociu: 6 × 6, căsuțe mari de 2 rânduri × 3 coloane, numerele 1–6 (clasele I–II);
//  - mare: 9 × 9 ușor, cu multe numere date (clasele III–IV);
//  - maestru: 9 × 9 mai greu.
// Fiecare grilă are o singură soluție și se poate rezolva doar cu judecată, fără ghicit: la primele trei niveluri,
// mereu există o căsuță unde, după ce te uiți pe linie, pe coloană și în căsuța mare, mai merge un singur număr
// (exact ce îl învață Kooli la „💡 Ajutor”); la „maestru” uneori trebuie să cauți unde poate sta un număr pe o linie.
// O mutare: { i: căsuța (0 … n·n − 1, pe linii), v: numărul (1 … n), sau 0 = șterge }.
import { rng } from './domino-reguli.mjs';

export { rng };
export const INFO = { id: 'sudoku', nume: 'Sudoku', icon: '🔢', scurt: 'Pui numerele așa încât niciunul să nu se repete pe linie, pe coloană și în căsuța mare.' };
export const MAX_MUTARI = 600;

// goale: câte căsuțe rămân de completat; logica: 'simplu' (căsuța cu un singur număr posibil) sau 'ascuns'
// (și numărul care poate sta doar într-un loc pe o linie, o coloană sau o căsuță mare); explica: Kooli spune singur,
// la fiecare căsuță atinsă, ce numere sunt pe linie, pe coloană și în căsuța mare.
export const NIVELURI = {
  mic: { id: 'mic', nume: 'Sudoku mic', icon: '🐣', marime: '4 × 4', pentru: '5–6 ani și clasa pregătitoare', n: 4, bh: 2, bw: 2, goale: 7, logica: 'simplu', explica: true, culori: true },
  mijlociu: { id: 'mijlociu', nume: 'Sudoku mijlociu', icon: '🐥', marime: '6 × 6', pentru: 'clasele I–II', n: 6, bh: 2, bw: 3, goale: 16, logica: 'simplu', explica: true },
  mare: { id: 'mare', nume: 'Sudoku mare', icon: '🦉', marime: '9 × 9', pentru: 'clasele III–IV', n: 9, bh: 3, bw: 3, goale: 38, logica: 'simplu', explica: false },
  maestru: { id: 'maestru', nume: 'Sudoku de maestru', icon: '🧠', marime: '9 × 9', pentru: 'clasa a IV-a și cei pricepuți', n: 9, bh: 3, bw: 3, goale: 53, logica: 'ascuns', explica: false },
};
export const ORDINE = Object.keys(NIVELURI);
export const nivelPentru = (clasa) => (clasa >= 3 ? 'mare' : clasa >= 1 ? 'mijlociu' : 'mic');
/** Nivelurile la care rezolvarea dă insigna: 🥈 Jucător (primul Sudoku mare) și 🥇 Maestru. */
export const INSIGNA_NIVEL = { jucator: 'mare', maestru: 'maestru' };
/** Bănuții pentru un Sudoku rezolvat, după nivel. */
export const BANI_NIVEL = { mic: 1, mijlociu: 2, mare: 3, maestru: 4 };

/** Nivelurile deschise: primul mereu; următorul, după ce copilul a rezolvat o dată nivelul dinainte. */
export function niveluriDeschise(rezolvate = [], toate = false) {
  if (toate) return ORDINE.slice();
  const d = [ORDINE[0]];
  for (let k = 1; k < ORDINE.length && rezolvate.includes(ORDINE[k - 1]); k++) d.push(ORDINE[k]);
  return d;
}

/** Opțiunile unei grile (verificate). */
export function optiuni(o = {}) {
  const nivel = Object.hasOwn(NIVELURI, String(o.nivel)) ? o.nivel : null;
  if (!nivel) throw new Error('Alege nivelul.');
  return { nivel, cu: 'kooli' };
}

// ---------------------------------------------------------------- geometria grilei
const GEOM = new Map();
/** Unitățile grilei (liniile, coloanele, căsuțele mari) și, pentru fiecare căsuță, unitățile ei. */
export function geometrie(n, bh, bw) {
  const k = `${n}:${bh}:${bw}`;
  if (GEOM.has(k)) return GEOM.get(k);
  const linii = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c));
  const coloane = Array.from({ length: n }, (_, c) => Array.from({ length: n }, (_, r) => r * n + c));
  const cutii = [];
  for (let br = 0; br < n / bh; br++) for (let bc = 0; bc < n / bw; bc++) {
    const u = [];
    for (let r = 0; r < bh; r++) for (let c = 0; c < bw; c++) u.push((br * bh + r) * n + bc * bw + c);
    cutii.push(u);
  }
  const cutieA = (i) => Math.floor(Math.floor(i / n) / bh) * (n / bw) + Math.floor((i % n) / bw);
  const unitati = [...linii, ...coloane, ...cutii];
  const vecini = Array.from({ length: n * n }, (_, i) => [...new Set([...linii[Math.floor(i / n)], ...coloane[i % n], ...cutii[cutieA(i)]])].filter((j) => j !== i));
  const g = { n, bh, bw, linii, coloane, cutii, unitati, vecini, linia: (i) => Math.floor(i / n), coloana: (i) => i % n, cutia: cutieA };
  GEOM.set(k, g);
  return g;
}
export const geometriaNivel = (nivel) => {
  const N = NIVELURI[nivel];
  return geometrie(N.n, N.bh, N.bw);
};

const bit = (v) => 1 << (v - 1);
const nrBiti = (m) => {
  let k = 0;
  for (; m; m &= m - 1) k++;
  return k;
};
const dinMasca = (m) => {
  const v = [];
  for (let x = 1; m; x++, m >>= 1) if (m & 1) v.push(x);
  return v;
};

/** Numerele care mai pot sta în căsuța i (după linie, coloană și căsuța mare), în ordine. */
export function candidati(grila, i, g) {
  let folosit = 0;
  for (const j of g.vecini[i]) if (grila[j]) folosit |= bit(grila[j]);
  const tot = (1 << g.n) - 1;
  return dinMasca(tot & ~folosit);
}

/** Ce numere sunt deja pe linia, pe coloana și în căsuța mare a căsuței i (crescător, fără căsuța i). */
export function vecinii(grila, i, g) {
  const ia = (u) => u.filter((j) => j !== i && grila[j]).map((j) => grila[j]).sort((a, b) => a - b);
  return { linie: ia(g.linii[g.linia(i)]), coloana: ia(g.coloane[g.coloana(i)]), cutie: ia(g.cutii[g.cutia(i)]) };
}

/** Unde se ciocnește numărul v pus în căsuța i: căsuțele vecine care au deja v (pe linie, coloană, căsuța mare). */
export function ciocniri(grila, i, v, g) {
  const ce = (u) => u.filter((j) => j !== i && grila[j] === v);
  return { linie: ce(g.linii[g.linia(i)]), coloana: ce(g.coloane[g.coloana(i)]), cutie: ce(g.cutii[g.cutia(i)]) };
}

/**
 * Rezolvă cu judecată (fără ghicit): pune pe rând numerele sigure. 'simplu': căsuța în care mai merge un singur număr;
 * 'ascuns': și numărul care, pe o linie, o coloană sau o căsuță mare, poate sta doar într-un loc.
 * Întoarce grila completată cât s-a putut (0 unde n-a mers).
 */
export function rezolvaLogic(grila, g, logica = 'ascuns') {
  const a = grila.slice();
  const tot = (1 << g.n) - 1;
  const masca = (i) => {
    let f = 0;
    for (const j of g.vecini[i]) if (a[j]) f |= bit(a[j]);
    return tot & ~f;
  };
  for (let schimbat = true; schimbat;) {
    schimbat = false;
    for (let i = 0; i < a.length; i++) {
      if (a[i]) continue;
      const m = masca(i);
      if (!m) return a; // fără ieșire (n-ar trebui să se întâmple la o grilă bună)
      if (nrBiti(m) === 1) {
        a[i] = dinMasca(m)[0];
        schimbat = true;
      }
    }
    if (schimbat || logica !== 'ascuns') continue;
    for (const u of g.unitati) {
      const goale = u.filter((i) => !a[i]);
      if (!goale.length) continue;
      const mastile = goale.map(masca);
      for (let v = 1; v <= g.n; v++) {
        if (u.some((i) => a[i] === v)) continue;
        const unde = goale.filter((_, k) => mastile[k] & bit(v));
        if (unde.length === 1) {
          a[unde[0]] = v;
          schimbat = true;
          break;
        }
      }
      if (schimbat) break;
    }
  }
  return a;
}

/** Câte soluții are grila (se oprește la `pana`): pentru teste și verificări. */
export function numaraSolutii(grila, g, pana = 2) {
  const a = grila.slice();
  const tot = (1 << g.n) - 1;
  let k = 0;
  const pas = () => {
    let best = -1;
    let bm = 0;
    let bc = 99;
    for (let i = 0; i < a.length; i++) {
      if (a[i]) continue;
      let f = 0;
      for (const j of g.vecini[i]) if (a[j]) f |= bit(a[j]);
      const m = tot & ~f;
      const c = nrBiti(m);
      if (c < bc) [best, bm, bc] = [i, m, c];
      if (c === 0) return;
    }
    if (best < 0) {
      k++;
      return;
    }
    for (const v of dinMasca(bm)) {
      a[best] = v;
      pas();
      if (k >= pana) break;
    }
    a[best] = 0;
  };
  pas();
  return k;
}

/** O grilă plină, bună, făcută din tiparul de bază amestecat (benzi, linii, coloane, cifre). */
function plina(N, r) {
  const { n, bh, bw } = N;
  const amesteca = (v) => {
    const a = v.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const sir = (k) => Array.from({ length: k }, (_, i) => i);
  // liniile: benzile (câte bh linii) în altă ordine, iar liniile din fiecare bandă amestecate; la fel coloanele
  const linii = amesteca(sir(n / bh)).flatMap((b) => amesteca(sir(bh)).map((x) => b * bh + x));
  const coloane = amesteca(sir(n / bw)).flatMap((s) => amesteca(sir(bw)).map((x) => s * bw + x));
  const cifre = amesteca(sir(n)).map((x) => x + 1);
  const tipar = (rr, cc) => (bw * (rr % bh) + Math.floor(rr / bh) + cc) % n;
  const intoarsa = bh === bw && r() < 0.5; // la căsuțele pătrate, grila poate fi și întoarsă pe diagonală
  const a = [];
  for (let rr = 0; rr < n; rr++) for (let cc = 0; cc < n; cc++) {
    const [x, y] = intoarsa ? [coloane[cc], linii[rr]] : [linii[rr], coloane[cc]];
    a.push(cifre[tipar(x, y)]);
  }
  return a;
}

/** Grila nouă a unei partide: { date (0 = de completat), solutie }. Aceeași pentru același seed și nivel. */
export function grilaNoua(seed, nivel) {
  const N = NIVELURI[nivel];
  const g = geometrie(N.n, N.bh, N.bw);
  const r = rng(seed);
  const solutie = plina(N, r);
  const date = solutie.slice();
  const ordine = Array.from({ length: date.length }, (_, i) => i);
  for (let i = ordine.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [ordine[i], ordine[j]] = [ordine[j], ordine[i]];
  }
  let goale = 0;
  for (const i of ordine) {
    if (goale >= N.goale) break;
    const v = date[i];
    date[i] = 0;
    // golim căsuța doar dacă grila rămâne de rezolvat cu judecată (deci și cu o singură soluție)
    if (rezolvaLogic(date, g, N.logica).every(Boolean)) goale++;
    else date[i] = v;
  }
  return { date, solutie };
}

/** Starea unei partide noi. */
export function sudokuNou(seed, o) {
  const op = optiuni(o);
  const N = NIVELURI[op.nivel];
  const { date, solutie } = grilaNoua(seed, op.nivel);
  return {
    joc: 'sudoku', ...op, n: N.n, bh: N.bh, bw: N.bw, date, solutie, grila: date.slice(),
    mutari: 0, corecte: 0, intrebari: 0, gata: false, castigator: null, ultima: null,
  };
}

export const deCompletat = (st) => st.grila.reduce((k, v, i) => k + (v === st.solutie[i] ? 0 : 1), 0);
export const eBun = (st, i) => !!st.grila[i] && st.grila[i] === st.solutie[i];

/** O mutare a copilului: pune numărul v în căsuța i (v = 0: șterge). Căsuțele date și cele deja bune nu se schimbă. */
export function muta(st, m) {
  if (st.gata) throw new Error('Sudoku-ul e gata.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (++st.mutari > MAX_MUTARI) throw new Error('Prea multe mutări.');
  const i = Number(m.i);
  const v = Number(m.v);
  if (!Number.isInteger(i) || i < 0 || i >= st.grila.length) throw new Error('Căsuța nu există.');
  if (!Number.isInteger(v) || v < 0 || v > st.n) throw new Error('Numărul nu e bun.');
  if (st.date[i]) throw new Error('Căsuța asta e dată de la început.');
  if (eBun(st, i)) throw new Error('Căsuța asta e deja completată bine.');
  st.grila[i] = v;
  let bun = null;
  if (v) {
    st.intrebari++;
    bun = v === st.solutie[i];
    if (bun) st.corecte++;
  }
  st.ultima = { i, v, bun };
  if (st.grila.every((x, k) => x === st.solutie[k])) {
    st.gata = true;
    st.castigator = 0; // rezolvat: copilul „a câștigat”
  }
  return st;
}

/** Rejoacă partida de la început, din mutările copilului. Aruncă o eroare dacă vreo mutare nu e voie. */
export function rejoaca(seed, o, mutari) {
  if (!Array.isArray(mutari) || mutari.length > MAX_MUTARI) throw new Error('Partida lipsește.');
  const st = sudokuNou(seed, o);
  for (const m of mutari) muta(st, m);
  return st;
}

/** Căsuța cea mai ușoară de completat acum (cele mai puține numere posibile), pentru „💡 Ajutor”. */
export function ceaMaiUsoara(st) {
  const g = geometrie(st.n, st.bh, st.bw);
  const curata = st.grila.map((v, i) => (v === st.solutie[i] ? v : 0)); // numerele greșite nu ajută
  let best = null;
  for (let i = 0; i < curata.length; i++) {
    if (curata[i]) continue;
    const k = candidati(curata, i, g).length;
    if (!best || k < best[1]) best = [i, k];
  }
  return best ? best[0] : null;
}

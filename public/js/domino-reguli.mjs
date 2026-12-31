// 🎓 Școala jocurilor lui Kooli: 🁫 Domino, regulile (aceleași în aplicație și pe server).
// Partida pornește dintr-un număr (seed) dat de server; amestecul pieselor și mutările personajelor sunt deterministe,
// așa că serverul poate rejuca partida de la început, din mutările copilului (ca la cărți și la șah).
// O piesă e un text „a-b” cu a ≤ b, de ex. '3-5' (3 buline și 5 buline), '0-0' (dubla goală), '6-6' (dubla de 6).
//
// Regulile (dominoul cu grămadă, cel jucat în familie):
//  - fiecare primește piese (7 în doi, 5 în trei sau patru; la nivelul grădiniță, 5 din setul până la dubla de 4);
//  - începe cine are dubla cea mai mare și o pune la mijloc (fără duble: piesa cu cele mai multe buline);
//  - pe rând, pui o piesă care are la un capăt același număr de buline ca un capăt al șirului;
//  - n-ai ce pune: iei din grămadă câte o piesă, până găsești una care se potrivește; grămada e goală: treci;
//  - câștigă cine rămâne primul fără piese; dacă nimeni nu mai poate pune (joc blocat), câștigă cine are cele mai
//    puține buline în mână;
//  - punctele: câștigătorul primește bulinele rămase în mâinile celorlalți (la școală, copilul le adună).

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
function amesteca(v, r) {
  const a = v.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const INFO = { id: 'domino', nume: 'Domino', icon: '🁫', scurt: 'Potrivești bulinele: pui piesa lângă capătul cu același număr.' };
export const JUCATORI = ['Kooli', 'Bipo', 'Sclipi']; // personajele care joacă alături de copil (în ordine)
export const MAX_MUTARI = 300;

// gradinita: 5–6 ani (setul până la dubla de 4, piesele bune se luminează, copilul numără bulinele la fiecare piesă);
// scoala: clasele I–II (setul întreg, cu ajutor; la final copilul adună punctele); istet: clasele III–IV (Kooli se gândește)
export const NIVELURI = {
  gradinita: { id: 'gradinita', nume: 'Ca la grădiniță', icon: '🧸', pentru: '5–6 ani și clasa pregătitoare', max: 4, ajutor: true, numara: true, aduna: false, ai: 'usor', jucatori: [2] },
  scoala: { id: 'scoala', nume: 'Ca la școală', icon: '🎒', pentru: 'clasele I–II', max: 6, ajutor: true, numara: false, aduna: true, ai: 'usor', jucatori: [2, 3, 4] },
  istet: { id: 'istet', nume: 'Kooli isteț', icon: '🧠', pentru: 'clasele III–IV', max: 6, ajutor: false, numara: false, aduna: true, ai: 'istet', jucatori: [2, 3, 4] },
};
export const nivelPentru = (clasa) => (clasa >= 3 ? 'istet' : clasa >= 1 ? 'scoala' : 'gradinita');
/** Nivelurile la care victoria dă insigna: 🥈 Jucător („Ca la școală”) și 🥇 Maestru („Kooli isteț”). */
export const INSIGNA_NIVEL = { jucator: 'scoala', maestru: 'istet' };

export const valori = (p) => p.split('-').map(Number);
export const buline = (p) => valori(p)[0] + valori(p)[1];
export const eDubla = (p) => valori(p)[0] === valori(p)[1];
export const suma = (mana) => mana.reduce((s, p) => s + buline(p), 0);
const NUMERE = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase'];
export const numePiesa = (p) => {
  const [a, b] = valori(p);
  return a === b ? `dubla de ${a === 0 ? 'goluri' : NUMERE[a]}` : `${NUMERE[a]}–${NUMERE[b]}`;
};

/** Setul de piese, până la dubla `max` (dubla de 6: 28 de piese). */
export function set(max = 6) {
  const s = [];
  for (let a = 0; a <= max; a++) for (let b = a; b <= max; b++) s.push(`${a}-${b}`);
  return s;
}
/** Câte piese primește fiecare. */
export const inMana = (nivel, n) => (NIVELURI[nivel].max < 6 ? 5 : n === 2 ? 7 : 5);

/** Opțiunile unei partide (verificate): nivelul, câți jucăm, cu cine (Kooli și prietenii lui sau familia). */
export function optiuni(o = {}) {
  const nivel = Object.hasOwn(NIVELURI, String(o.nivel)) ? o.nivel : null;
  if (!nivel) throw new Error('Alege nivelul.');
  const cu = o.cu === 'familie' ? 'familie' : 'kooli';
  const jucatori = cu === 'familie' ? 2 : Math.floor(Number(o.jucatori) || 2);
  if (!NIVELURI[nivel].jucatori.includes(jucatori)) throw new Error(nivel === 'gradinita' ? 'La grădiniță jucăm în doi.' : 'Domino se joacă în 2, 3 sau 4.');
  return { nivel, jucatori, cu };
}

/** Piesa care începe: dubla cea mai mare; fără duble, piesa cu cele mai multe buline. Întoarce [jucătorul, piesa]. */
function cineIncepe(maini) {
  let best = null;
  maini.forEach((m, i) => m.forEach((p) => {
    const cheie = (eDubla(p) ? 100 : 0) + buline(p) * 10 + valori(p)[1];
    if (!best || cheie > best[2]) best = [i, p, cheie];
  }));
  return best.slice(0, 2);
}

export function dominoNou(seed, o) {
  const op = optiuni(o);
  const r = rng(seed);
  const N = NIVELURI[op.nivel];
  const piese = amesteca(set(N.max), r);
  const k = inMana(op.nivel, op.jucatori);
  const maini = Array.from({ length: op.jucatori }, (_, i) => piese.slice(i * k, (i + 1) * k));
  const [rand, prima] = cineIncepe(maini);
  return {
    joc: 'domino', ...op, n: op.jucatori, max: N.max, maini, gramada: piese.slice(op.jucatori * k),
    linie: [], capete: null, rand, prima, trecute: 0, mutari: 0,
    gata: false, blocat: false, castigator: null, puncte: 0, corecte: 0, intrebari: 0, ultima: null,
  };
}

/** Unde se potrivește piesa: ['st'] / ['dr'] / ambele / niciunde. */
export function unde(st, p) {
  if (!st.capete) return p === st.prima ? ['dr'] : [];
  const [a, b] = valori(p);
  const [L, R] = st.capete;
  const u = [];
  if (a === L || b === L) u.push('st');
  if ((a === R || b === R) && !(L === R && u.length)) u.push('dr'); // capete la fel: o singură alegere
  return u;
}
/** Mutările de pus ale jucătorului `i` (de obicei cel la rând): [{ p, la }]. */
export function legale(st, i = st.rand) {
  return st.maini[i].flatMap((p) => unde(st, p).map((la) => ({ p, la })));
}
export const poatePune = (st, i = st.rand) => st.maini[i].some((p) => unde(st, p).length > 0);
/** Ce poate face cel la rând, când n-are ce pune: 'trage' (din grămadă) sau 'trec'. */
export const faraPiesa = (st) => (st.gramada.length ? 'trage' : 'trec');
/** Numărul de buline al capătului unde se lipește piesa (întrebarea de la grădiniță). */
export const capatul = (st, la) => (st.capete ? st.capete[la === 'st' ? 0 : 1] : null);
/** Copilul răspunde la întrebări doar când joacă cu Kooli (cu familia, nimeni nu e întrebat). */
const intreaba = (st, i) => i === 0 && st.cu === 'kooli';

/** O mutare a jucătorului de la rând: { t: 'pune', p, la, r? } | { t: 'trage' } | { t: 'trec' }. */
export function muta(st, m) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (++st.mutari > MAX_MUTARI) throw new Error('Partida e prea lungă.');
  const i = st.rand;
  const mana = st.maini[i];
  if (m.t === 'pune') {
    const p = String(m.p);
    const la = m.la === 'st' ? 'st' : 'dr';
    if (!mana.includes(p) || !unde(st, p).includes(la)) throw new Error('Piesa nu se potrivește acolo.');
    const [a, b] = valori(p);
    const capat = capatul(st, la);
    let bun = null;
    if (intreaba(st, i) && NIVELURI[st.nivel].numara && capat != null) {
      st.intrebari++;
      bun = Number(m.r) === capat;
      if (bun) st.corecte++;
    }
    st.maini[i] = mana.filter((x) => x !== p);
    if (!st.capete) {
      st.linie = [{ a, b, i }];
      st.capete = [a, b];
    } else if (la === 'st') {
      const [x, y] = b === st.capete[0] ? [a, b] : [b, a];
      st.linie = [{ a: x, b: y, i }, ...st.linie];
      st.capete = [x, st.capete[1]];
    } else {
      const [x, y] = a === st.capete[1] ? [a, b] : [b, a];
      st.linie = [...st.linie, { a: x, b: y, i }];
      st.capete = [st.capete[0], y];
    }
    st.trecute = 0;
    st.ultima = { t: 'pune', i, p, la, capat, bun };
    if (!st.maini[i].length) return termina(st, i, false);
    st.rand = (i + 1) % st.n;
    return st;
  }
  if (m.t === 'trage') {
    if (poatePune(st, i) || !st.gramada.length) throw new Error('Acum nu se ia din grămadă.');
    const p = st.gramada[st.gramada.length - 1];
    st.gramada = st.gramada.slice(0, -1);
    st.maini[i] = [...mana, p];
    st.ultima = { t: 'trage', i, p };
    return st; // rămâne la rând: pune piesa, dacă se potrivește, sau mai ia una
  }
  if (m.t === 'trec') {
    if (poatePune(st, i) || st.gramada.length) throw new Error('Acum nu se trece.');
    st.trecute++;
    st.ultima = { t: 'trec', i };
    if (st.trecute >= st.n) {
      // joc blocat: câștigă cine are cele mai puține buline (la egalitate, nimeni)
      const s = st.maini.map(suma);
      const min = Math.min(...s);
      const cine = s.filter((x) => x === min).length === 1 ? s.indexOf(min) : null;
      return termina(st, cine, true);
    }
    st.rand = (i + 1) % st.n;
    return st;
  }
  throw new Error('Mutare nepermisă.');
}
function termina(st, cine, blocat) {
  st.gata = true;
  st.blocat = blocat;
  st.castigator = cine;
  st.puncte = cine == null ? 0 : st.maini.reduce((s, m, k) => (k === cine ? s : s + suma(m)), 0);
  return st;
}

/** Mutarea personajului de la rând. Ușor: prima piesă bună din mână. Isteț: scapă de piesele grele și de duble
 *  și păstrează capete pentru care mai are piese (nu se uită în mâinile celorlalți). */
export function ai(st) {
  const opt = legale(st);
  if (!opt.length) return { t: faraPiesa(st) };
  if (NIVELURI[st.nivel].ai !== 'istet') return { t: 'pune', ...opt[0] };
  let best = null;
  for (const o of opt) {
    const [a, b] = valori(o.p);
    let capete = [a, b];
    if (st.capete) {
      const capat = capatul(st, o.la);
      const liber = a === capat ? b : a;
      capete = o.la === 'st' ? [liber, st.capete[1]] : [st.capete[0], liber];
    }
    const rest = st.maini[st.rand].filter((x) => x !== o.p);
    const urm = rest.filter((x) => valori(x).some((v) => capete.includes(v))).length;
    const scor = (a + b) * 2 + (a === b ? 4 : 0) + urm * 3;
    if (!best || scor > best[0]) best = [scor, o];
  }
  return { t: 'pune', ...best[1] };
}

/**
 * Rejoacă partida de la început: mutările copilului (iar cu familia, ale tuturor), cele ale personajelor le face ai().
 * Aruncă o eroare dacă vreo mutare nu e voie.
 */
export function rejoaca(seed, o, mutari) {
  if (!Array.isArray(mutari) || mutari.length > MAX_MUTARI) throw new Error('Partida lipsește.');
  const st = dominoNou(seed, o);
  let k = 0;
  for (let pasi = 0; !st.gata && pasi < MAX_MUTARI; pasi++) {
    if (st.cu === 'familie' || st.rand === 0) {
      if (k >= mutari.length) break;
      muta(st, mutari[k++]);
    } else muta(st, ai(st));
  }
  if (k < mutari.length) throw new Error('Prea multe mutări.');
  return st;
}

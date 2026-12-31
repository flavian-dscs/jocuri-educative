// 🎓 Școala jocurilor lui Kooli: 🧩 Integrame (cuvinte încrucișate pentru copii), regulile (aceleași în aplicație și pe server).
// Cuvintele și ghicitorile vin din băncile pe clase și materii (public/js/integrame/date/<clasa>.json, după programa școlară).
// Fiecare clasă (grădiniță, clasa pregătitoare, clasele I–IV) are 50 de niveluri la fiecare materie (și la „Din toate
// materiile”): un nivel e mereu aceeași integramă (se face din clasă, materie și numărul nivelului), iar integramele cresc
// de la nivelul 1 la nivelul 50 (mai multe cuvinte, cuvinte mai lungi).
//  - Grădiniță: doar cuvinte scurte care au desen (ghicitoarea e desenul, pentru copiii care încă nu citesc), cu prima
//    literă dată; 3–5 cuvinte.
//  - Clasa pregătitoare: desenul lângă ghicitoare, unde există; prima literă dată; 3–6 cuvinte.
//  - Clasele I–IV: ghicitori scrise; de la 4–6 cuvinte la nivelul 1 până la 7–10 cuvinte la nivelul 50.
// Grila e bună mereu: cuvintele se încrucișează pe aceeași literă, nu se lipesc unul de altul (orice șir de litere din grilă
// e exact un cuvânt al integramei), sunt toate legate, niciun cuvânt nu se repetă și fiecare are ghicitoarea lui.
// Partida: copilul pune litere; serverul reface integrama și rejoacă mutările, ca la Sudoku (nu se poate trișa).
// O mutare: { i: căsuța (0 … lat·inalt − 1, pe linii), l: litera (sau '' = șterge) } sau { i, a: 1 } = „💡 Ajutor”
// (Kooli arată litera căsuței; câte un ajutor pentru fiecare cuvânt).
import { rng } from './domino-reguli.mjs';
import { poza } from './integrame-poze.mjs';

export const INFO = { id: 'integrame', nume: 'Integrame', icon: '🧩', scurt: 'Cuvinte încrucișate: găsești cuvântul după ghicitoare și îl scrii în căsuțe.' };
export const MAX_MUTARI = 900;
export const NR_NIVELURI = 50;

/** Literele tastaturii (alfabetul limbii române, în ordine). */
export const LITERE = [...'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'];
const LIT = new Set(LITERE);
/** Literele cu semn și perechea lor fără semn (pentru „Aproape! Aici e Ă, cu căciuliță.”). */
export const FARA_SEMN = { Ă: 'A', Â: 'A', Î: 'I', Ș: 'S', Ț: 'T' };

// cuv: câte cuvinte are integrama la nivelul 1 și la nivelul 50; lung: cel mai lung cuvânt la nivelul 1 și la 50;
// lat: cât de lată (și cât de înaltă) poate fi grila (încape pe telefon); poze: ghicitoarea are desen; doarPoze: doar
// cuvinte cu desen; primaLitera: prima literă a fiecărui cuvânt e dată.
export const CLASE = {
  gradinita: { id: 'gradinita', nume: 'Grădiniță', grad: -1, cuv: [3, 5], lung: [5, 6], lat: 7, poze: true, doarPoze: true, primaLitera: true },
  cp: { id: 'cp', nume: 'Clasa pregătitoare', grad: 0, cuv: [3, 6], lung: [5, 7], lat: 8, poze: true, primaLitera: true },
  cl1: { id: 'cl1', nume: 'Clasa I', grad: 1, cuv: [4, 7], lung: [6, 8], lat: 9 },
  cl2: { id: 'cl2', nume: 'Clasa a II-a', grad: 2, cuv: [5, 8], lung: [7, 9], lat: 10 },
  cl3: { id: 'cl3', nume: 'Clasa a III-a', grad: 3, cuv: [5, 9], lung: [8, 9], lat: 11 },
  cl4: { id: 'cl4', nume: 'Clasa a IV-a', grad: 4, cuv: [6, 10], lung: [9, 9], lat: 12 },
};
export const ORDINE_CLASE = Object.keys(CLASE);
export const TOATE = 'toate'; // „🎲 Din toate materiile”
/** Iconițele materiilor (după id-ul din bănci). */
export const ICON_MATERIE = {
  lume: '🏡', animale: '🐾', forme: '🎨', clr: '📖', romana: '📖', mem: '🔢', mate: '🔢', dp: '💛', avap: '✂️', muzica: '🎵',
  stiinte: '🔬', civica: '🤝', istorie: '🏰', geografie: '🗺️', [TOATE]: '🎲',
};

/** Clasa potrivită copilului: grădinița după tipul copilului, altfel după clasa școlii (0 = clasa pregătitoare). */
export function clasaPentru(grad, gradinita = false) {
  if (gradinita) return 'gradinita';
  const g = Number(grad);
  if (!Number.isFinite(g)) return 'cl1';
  if (g < 0) return 'gradinita';
  if (g < 1) return 'cp';
  return `cl${Math.min(4, Math.round(g))}`;
}
export const nivelPentru = (grad) => clasaPentru(grad);

/** Insigna: 🥈 Jucător după 10 integrame rezolvate, 🥇 Maestru după nivelul 50 la o materie. */
export const INSIGNA = { jucator: 10, maestru: NR_NIVELURI };
/** Bănuții pentru o integramă rezolvată, după clasă (încă unul dacă n-a pus nicio literă greșită: pe server). */
export const BANI_CLASA = { gradinita: 1, cp: 1, cl1: 2, cl2: 2, cl3: 3, cl4: 3 };
export const baniVictorie = (op) => BANI_CLASA[op.clasa] || 0;

// ---------------------------------------------------------------- băncile de cuvinte
const lungime = (c) => [...c].length;
/** Cel mai lung cuvânt și câte cuvinte are integrama la un nivel (1 … 50). */
export function marime(clasa, nivel) {
  const C = CLASE[clasa];
  const t = (Math.max(1, Math.min(NR_NIVELURI, nivel)) - 1) / (NR_NIVELURI - 1);
  const intre = ([a, b]) => Math.min(b, a + Math.floor(t * (b - a + 1)));
  return { cuvinte: intre(C.cuv), lung: intre(C.lung) };
}
function potrivite(C, cuvinte, nivel) {
  const { lung } = marime(C.id, nivel);
  return cuvinte.filter((w) => {
    const n = lungime(w.c);
    return n >= 3 && n <= Math.min(lung, C.lat) && (!C.doarPoze || poza(w.c));
  });
}
/** Cuvintele unei materii (sau ale tuturor materiilor clasei), fără dubluri. */
function cuvinteMaterie(banca, materie) {
  const surse = materie === TOATE ? Object.values(banca.materii) : [banca.materii[materie]];
  const vazut = new Set();
  const out = [];
  for (const m of surse) for (const w of m.cuvinte) {
    if (vazut.has(w.c)) continue;
    vazut.add(w.c);
    out.push(w);
  }
  return out;
}
/** Materiile unei bănci, în ordine, plus „Din toate materiile”: [{ id, nume, icon }]. */
export function materii(banca) {
  return [
    ...Object.entries(banca.materii).map(([id, m]) => ({ id, nume: m.nume, icon: ICON_MATERIE[id] || '📚' })),
    { id: TOATE, nume: 'Din toate materiile', icon: ICON_MATERIE[TOATE] },
  ];
}

/** Numărul (seed-ul) unui nivel: același mereu, în aplicație și pe server. */
export function seedNivel(clasa, materie, nivel) {
  let x = 0x811c9dc5;
  for (const ch of `${clasa}:${materie}:${nivel}`) {
    x ^= ch.codePointAt(0);
    x = Math.imul(x, 0x01000193) >>> 0;
  }
  return (x % 2147483646) + 1;
}

/** Opțiunile unei integrame (verificate). banca: banca clasei (pentru materii); fără ea, doar forma. */
export function optiuni(o = {}, banca = null) {
  const clasa = Object.hasOwn(CLASE, String(o.clasa)) ? o.clasa : null;
  if (!clasa) throw new Error('Alege clasa.');
  const materie = String(o.materie || '');
  const are = banca ? Object.hasOwn(banca.materii, materie) : /^[a-z]{2,12}$/.test(materie);
  if (materie !== TOATE && !are) throw new Error('Alege materia.');
  const nivel = Number(o.nivel);
  if (!Number.isInteger(nivel) || nivel < 1 || nivel > NR_NIVELURI) throw new Error('Alege nivelul.');
  return { clasa, materie, nivel, cu: 'kooli' };
}
export const cheie = (op) => `${op.clasa}:${op.materie}`;

// ---------------------------------------------------------------- construirea grilei
const amesteca = (v, r) => {
  const a = v.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Așază cuvintele (în ordinea dată) într-o grilă de cel mult lat × lat, până la `tinta` cuvinte; fiecare cuvânt nou se
 * încrucișează cu unul pus deja. Întoarce lista [{ w, lit, r, c, dir: 'o' | 'v' }] sau null.
 */
function aseaza(lista, tinta, lat, r) {
  const celule = new Map(); // "r,c" → { l, o, v }
  const k = (rr, cc) => `${rr},${cc}`;
  const ocupat = (rr, cc) => celule.has(k(rr, cc));
  const asezate = [];
  let bb = null; // marginile grilei: { r0, c0, r1, c1 }
  const margini = (rr, cc, dir, n) => {
    const r1 = rr + (dir === 'v' ? n - 1 : 0);
    const c1 = cc + (dir === 'o' ? n - 1 : 0);
    return bb ? { r0: Math.min(bb.r0, rr), c0: Math.min(bb.c0, cc), r1: Math.max(bb.r1, r1), c1: Math.max(bb.c1, c1) } : { r0: rr, c0: cc, r1, c1 };
  };
  /** Câte încrucișări ar avea cuvântul pus aici (−1 = nu se poate). */
  const poate = (lit, rr, cc, dir) => {
    const dr = dir === 'v' ? 1 : 0;
    const dc = dir === 'o' ? 1 : 0;
    const n = lit.length;
    if (ocupat(rr - dr, cc - dc) || ocupat(rr + dr * n, cc + dc * n)) return -1; // nu se lipește în capete
    let cruci = 0;
    for (let i = 0; i < n; i++) {
      const R = rr + dr * i;
      const C = cc + dc * i;
      const x = celule.get(k(R, C));
      if (x) {
        if (x.l !== lit[i] || x[dir]) return -1;
        cruci++;
      } else if (dir === 'o' ? ocupat(R - 1, C) || ocupat(R + 1, C) : ocupat(R, C - 1) || ocupat(R, C + 1)) return -1; // nu se lipește pe lângă
    }
    const m = margini(rr, cc, dir, n);
    if (m.r1 - m.r0 + 1 > lat || m.c1 - m.c0 + 1 > lat) return -1;
    return cruci;
  };
  const pune = (w, lit, rr, cc, dir) => {
    for (let i = 0; i < lit.length; i++) {
      const key = k(rr + (dir === 'v' ? i : 0), cc + (dir === 'o' ? i : 0));
      const x = celule.get(key) || { l: lit[i], o: false, v: false };
      x[dir] = true;
      celule.set(key, x);
    }
    bb = margini(rr, cc, dir, lit.length);
    asezate.push({ w, lit, r: rr, c: cc, dir });
  };
  const rest = lista.slice();
  const prim = rest.shift();
  pune(prim, [...prim.c], 0, 0, r() < 0.65 ? 'o' : 'v');
  const pozeFolosite = new Set([poza(prim.c)].filter(Boolean));
  for (let trecere = 0; trecere < 2 && asezate.length < tinta; trecere++) {
    for (let q = 0; q < rest.length && asezate.length < tinta; q++) {
      const w = rest[q];
      if (!w) continue;
      const p = poza(w.c);
      if (p && pozeFolosite.has(p)) continue; // două cuvinte cu același desen s-ar încurca
      const lit = [...w.c];
      let best = null;
      for (const a of asezate) {
        const dir = a.dir === 'o' ? 'v' : 'o';
        for (let i = 0; i < a.lit.length; i++) for (let j = 0; j < lit.length; j++) {
          if (a.lit[i] !== lit[j]) continue;
          const R = a.dir === 'o' ? a.r - j : a.r + i;
          const C = a.dir === 'o' ? a.c + i : a.c - j;
          const cruci = poate(lit, R, C, dir);
          if (cruci < 1) continue;
          // mai bine: mai multe încrucișări și o grilă strânsă, cât mai pătrată; puțin la întâmplare
          const m = margini(R, C, dir, lit.length);
          const h = m.r1 - m.r0 + 1;
          const l = m.c1 - m.c0 + 1;
          const scor = cruci * 30 - h * l * 0.6 - Math.abs(h - l) * 1.5 + r() * 6;
          if (!best || scor > best.scor) best = { R, C, dir, scor };
        }
      }
      if (!best) continue;
      pune(w, lit, best.R, best.C, best.dir);
      rest[q] = null;
      if (p) pozeFolosite.add(p);
    }
  }
  return asezate.length >= tinta ? asezate : null;
}

/**
 * Integrama unui nivel: { clasa, materie, nivel, lat, inalt, cuvinte: [{ c, d, poza, nr, dir, r, col, celule }],
 * solutie (litera fiecărei căsuțe sau null), date (literele date de la început) }. Aceeași pentru aceeași bancă și nivel.
 */
export function integramaNoua(banca, o) {
  const op = optiuni(o, banca);
  const C = CLASE[op.clasa];
  if (banca.clasa !== op.clasa) throw new Error('Banca nu e a clasei.');
  const { cuvinte: tinta } = marime(op.clasa, op.nivel);
  const toate = potrivite(C, cuvinteMaterie(banca, op.materie), op.nivel);
  if (toate.length < tinta) throw new Error('Prea puține cuvinte pentru integramă.');
  // ordinea cuvintelor: aceeași pentru toată materia (amestecată o dată), pornind de la alt loc la fiecare nivel,
  // ca nivelurile să treacă pe rând prin toate cuvintele materiei
  const baza = amesteca(toate, rng(seedNivel(op.clasa, op.materie, 0)));
  const r = rng(seedNivel(op.clasa, op.materie, op.nivel));
  let asezate = null;
  for (let incercare = 0; incercare < 300 && !asezate; incercare++) {
    const start = ((op.nivel - 1) * tinta + incercare * 3) % baza.length;
    const rotita = baza.slice(start).concat(baza.slice(0, start));
    let lista = rotita;
    if (incercare < 150) {
      // primul cuvânt: unul dintre cele mai lungi de la început (celelalte se încrucișează ușor cu el)
      const fata = rotita.slice(0, Math.max(tinta * 2, 8));
      const lung = fata.reduce((x, w) => Math.max(x, lungime(w.c)), 0);
      const pi = fata.findIndex((w) => lungime(w.c) >= lung - 1);
      lista = [rotita[pi], ...rotita.filter((_, q) => q !== pi)];
    } else lista = amesteca(rotita, r);
    asezate = aseaza(lista, tinta, C.lat, r);
  }
  if (!asezate) throw new Error('Integrama nu s-a putut face.');
  // grila: tăiată la marginile cuvintelor
  const r0 = Math.min(...asezate.map((a) => a.r));
  const c0 = Math.min(...asezate.map((a) => a.c));
  const inalt = Math.max(...asezate.map((a) => a.r + (a.dir === 'v' ? a.lit.length : 1))) - r0;
  const lat = Math.max(...asezate.map((a) => a.c + (a.dir === 'o' ? a.lit.length : 1))) - c0;
  const solutie = new Array(lat * inalt).fill(null);
  const cuvinte = asezate.map((a) => {
    const rr = a.r - r0;
    const cc = a.c - c0;
    const celule = a.lit.map((l, i) => {
      const idx = (rr + (a.dir === 'v' ? i : 0)) * lat + cc + (a.dir === 'o' ? i : 0);
      solutie[idx] = l;
      return idx;
    });
    return { c: a.w.c, d: a.w.d, poza: C.poze ? poza(a.w.c) : null, dir: a.dir, r: rr, col: cc, celule };
  });
  // numerele: ca la integramele adevărate, în ordinea citirii (rând cu rând); un cuvânt orizontal și unul vertical
  // care încep în aceeași căsuță au același număr
  const inceputuri = [...new Set(cuvinte.map((w) => w.celule[0]))].sort((a, b) => a - b);
  for (const w of cuvinte) w.nr = inceputuri.indexOf(w.celule[0]) + 1;
  cuvinte.sort((a, b) => (a.dir === b.dir ? a.nr - b.nr : a.dir === 'o' ? -1 : 1));
  const date = new Array(lat * inalt).fill(null);
  if (C.primaLitera) for (const w of cuvinte) date[w.celule[0]] = solutie[w.celule[0]];
  return { ...op, lat, inalt, cuvinte, solutie, date };
}

/** Câte ajutoare („💡 Ajutor”: o literă arătată) are integrama: câte unul pentru fiecare cuvânt. */
export const maxAjutoare = (g) => g.cuvinte.length;

/** Starea unei partide noi. */
export function partidaNoua(banca, o) {
  const g = integramaNoua(banca, o);
  return {
    joc: 'integrame', ...g, grila: g.date.slice(), ajutoare: 0, maxAjutor: maxAjutoare(g),
    mutari: 0, corecte: 0, intrebari: 0, gata: false, castigator: null, ultima: null,
  };
}

export const eLitera = (st, i) => st.solutie[i] != null;
export const eBun = (st, i) => st.grila[i] != null && st.grila[i] === st.solutie[i];
export const deCompletat = (st) => st.solutie.reduce((k, l, i) => k + (l != null && st.grila[i] !== l ? 1 : 0), 0);
export const cuvantGata = (st, w) => w.celule.every((i) => st.grila[i] === st.solutie[i]);
/** Cuvintele care trec prin căsuța i. */
export const cuvinteCu = (st, i) => st.cuvinte.filter((w) => w.celule.includes(i));

/** O mutare a copilului. Literele date de la început și cele deja bune nu se mai schimbă. */
export function muta(st, m) {
  if (st.gata) throw new Error('Integrama e gata.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (++st.mutari > MAX_MUTARI) throw new Error('Prea multe mutări.');
  const i = Number(m.i);
  if (!Number.isInteger(i) || i < 0 || i >= st.solutie.length || !eLitera(st, i)) throw new Error('Căsuța nu există.');
  if (st.date[i]) throw new Error('Litera asta e dată de la început.');
  if (eBun(st, i)) throw new Error('Aici e deja litera bună.');
  let bun = null;
  if (m.a) {
    if (st.ajutoare >= st.maxAjutor) throw new Error('Ajutoarele s-au terminat.');
    st.ajutoare++;
    st.grila[i] = st.solutie[i];
    bun = true;
  } else {
    const l = typeof m.l === 'string' ? m.l.normalize('NFC').toUpperCase() : null;
    if (l !== '' && !LIT.has(l)) throw new Error('Litera nu e bună.');
    st.grila[i] = l || null;
    if (l) {
      st.intrebari++;
      bun = l === st.solutie[i];
      if (bun) st.corecte++;
    }
  }
  st.ultima = { i, l: st.grila[i], bun, ajutor: !!m.a };
  if (st.solutie.every((x, q) => x == null || st.grila[q] === x)) {
    st.gata = true;
    st.castigator = 0; // rezolvată: copilul „a câștigat”
  }
  return st;
}

/** Rejoacă partida de la început, din mutările copilului. Aruncă o eroare dacă vreo mutare nu e voie. */
export function rejoaca(banca, o, mutari) {
  if (!Array.isArray(mutari) || mutari.length > MAX_MUTARI) throw new Error('Partida lipsește.');
  const st = partidaNoua(banca, o);
  for (const m of mutari) muta(st, m);
  return st;
}

/** Nivelurile rezolvate, pe clasă și materie: { 'cp:mem': [1, 2, 5] } (din opțiunile partidelor câștigate). */
export function rezolvate(opturi) {
  const m = {};
  for (const o of opturi) {
    const k = cheie(o);
    (m[k] ||= new Set()).add(Number(o.nivel));
  }
  return Object.fromEntries(Object.entries(m).map(([k, s]) => [k, [...s].sort((a, b) => a - b)]));
}
/** Nivelul e deschis: primul mereu, următorul după ce copilul l-a rezolvat pe cel dinainte (toate, pe perioada testării). */
export function eDeschis(op, rez = {}, toate = false) {
  if (toate || op.nivel === 1) return true;
  return (rez[cheie(op)] || []).includes(op.nivel - 1);
}
/** Primul nivel nerezolvat la o clasă și materie (cel recomandat). */
export function urmatorul(rez, clasa, materie) {
  const s = new Set(rez[`${clasa}:${materie}`] || []);
  for (let n = 1; n <= NR_NIVELURI; n++) if (!s.has(n)) return n;
  return NR_NIVELURI;
}
/** Insigna: 1 = Învățăcel (lecțiile + o integramă), 2 = Jucător (10 rezolvate), 3 = Maestru (nivelul 50 la o materie). */
export function insigna(x, rez = {}) {
  if (Object.values(rez).some((v) => v.includes(INSIGNA.maestru))) return 3;
  if (x.castigate >= INSIGNA.jucator) return 2;
  return x.reguli && x.jucate > 0 ? 1 : 0;
}

/** Căsuța următoare de completat dintr-un cuvânt, după căsuța `de` (apoi de la început); null = cuvântul e gata. */
export function urmatoareaCasuta(st, w, de = null) {
  const k0 = de == null ? 0 : w.celule.indexOf(de) + 1;
  for (let q = k0; q < w.celule.length; q++) if (!eBun(st, w.celule[q])) return w.celule[q];
  for (let q = 0; q < w.celule.length; q++) if (!eBun(st, w.celule[q])) return w.celule[q];
  return null;
}

/**
 * Verifică o integramă (pentru teste): literele la locul lor, încrucișările pe aceeași literă, niciun șir de litere care
 * să nu fie un cuvânt al integramei, toate cuvintele legate, fără dubluri, ghicitoare la fiecare cuvânt.
 * Întoarce lista problemelor (goală = bună).
 */
export function verifica(g) {
  const p = [];
  const { lat, inalt, solutie } = g;
  const la = (r, c) => (r >= 0 && c >= 0 && r < inalt && c < lat ? solutie[r * lat + c] : null);
  const vazute = new Set();
  for (const w of g.cuvinte) {
    if (vazute.has(w.c)) p.push(`dublură: ${w.c}`);
    vazute.add(w.c);
    if (!(w.d && w.d.trim())) p.push(`fără ghicitoare: ${w.c}`);
    const lit = [...w.c];
    if (lit.length !== w.celule.length) p.push(`lungime: ${w.c}`);
    w.celule.forEach((idx, q) => {
      if (solutie[idx] !== lit[q]) p.push(`litera ${q} din ${w.c}`);
      if (q && idx - w.celule[q - 1] !== (w.dir === 'o' ? 1 : lat)) p.push(`căsuțe nelegate: ${w.c}`);
    });
  }
  // fiecare șir de cel puțin două litere (pe linie sau pe coloană) e exact un cuvânt al integramei
  const siruri = [];
  for (let r = 0; r < inalt; r++) for (let c = 0; c < lat; c++) {
    if (!la(r, c)) continue;
    if (!la(r, c - 1) && la(r, c + 1)) {
      const cel = [];
      for (let x = c; la(r, x); x++) cel.push(r * lat + x);
      siruri.push({ dir: 'o', cel });
    }
    if (!la(r - 1, c) && la(r + 1, c)) {
      const cel = [];
      for (let y = r; la(y, c); y++) cel.push(y * lat + c);
      siruri.push({ dir: 'v', cel });
    }
  }
  const chei = new Set(g.cuvinte.map((w) => `${w.dir}:${w.celule.join(',')}`));
  for (const s of siruri) if (!chei.has(`${s.dir}:${s.cel.join(',')}`)) p.push(`șir de litere care nu e cuvânt: ${s.cel.map((i) => solutie[i]).join('')}`);
  if (siruri.length !== g.cuvinte.length) p.push('cuvinte în plus sau lipsă');
  // fiecare căsuță cu literă e într-un cuvânt; toate cuvintele sunt legate între ele
  const inCuvant = new Set(g.cuvinte.flatMap((w) => w.celule));
  solutie.forEach((l, i) => {
    if (l != null && !inCuvant.has(i)) p.push(`literă singură în căsuța ${i}`);
  });
  const legat = new Set([0]);
  for (let schimbat = true; schimbat;) {
    schimbat = false;
    g.cuvinte.forEach((w, q) => {
      if (legat.has(q)) return;
      if (g.cuvinte.some((v, j) => legat.has(j) && v.celule.some((x) => w.celule.includes(x)))) {
        legat.add(q);
        schimbat = true;
      }
    });
  }
  if (legat.size !== g.cuvinte.length) p.push('cuvinte nelegate');
  // același număr doar pentru cuvintele care încep în aceeași căsuță
  for (const w of g.cuvinte) for (const v of g.cuvinte) if (w !== v && w.nr === v.nr && w.celule[0] !== v.celule[0]) p.push(`număr dublu: ${w.nr}`);
  return p;
}

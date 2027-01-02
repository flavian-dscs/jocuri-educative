// 🎓 Școala jocurilor lui Kooli: 🏝️ Kooliland, un joc de logică cu Kooli (genul clasic „câte unul pe rând, pe coloană
// și în fiecare zonă”, fără proprietar). Regulile, rezolvarea cu judecată (pentru „💡 Ajutor cu Kooli” și pentru cât de
// grea e o tablă) și verificarea: aceleași în aplicație, pe tablă și pe server.
//
// Regulile (exact):
//  - o tablă de N × N, împărțită în N zone colorate, fiecare dintr-o bucată;
//  - câte un Kooli, exact unul, pe fiecare rând, pe fiecare coloană și în fiecare zonă;
//  - doi Kooli nu se ating niciodată, nici pe colț (cele 8 căsuțe din jurul unui Kooli rămân goale);
//  - copilul poate pune ✕ unde știe că nu poate sta Kooli.
// Fiecare tablă are o singură soluție și se rezolvă doar cu judecată, fără ghicit (verificat când s-au făcut tablele,
// cu scripts/kooliland-genereaza.mjs, și în test/kooliland.test.js).
//
// Stările căsuțelor: 0 = goală, 1 = ✕, 2 = Kooli. O mutare: { i: căsuța (0 … N·N − 1, pe rânduri), v: 0 | 1 | 2 }.
// Tablele: { z: zonele (un șir de N·N cifre, zona fiecărei căsuțe), s: soluția (un șir de N cifre: coloana lui Kooli
// pe fiecare rând), g: 'usor' | 'normal' | 'greu' }.

export const INFO = { id: 'kooliland', nume: 'Kooliland', icon: '🏝️', scurt: 'Pui câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă, fără ca doi Kooli să se atingă.' };
export const MAX_MUTARI = 3000;

// nivelurile, după mărimea tablei (ca la Cercetaș: copilul vede nivelul clasei lui și pe cele de dinainte)
export const NIVELURI = {
  k4: { id: 'k4', n: 4, nume: 'Insula mică', icon: '🐚', marime: '4 × 4', pentru: '5–6 ani și clasa pregătitoare', clasa: 'CP' },
  k5: { id: 'k5', n: 5, nume: 'Insula cu palmieri', icon: '🌴', marime: '5 × 5', pentru: 'clasa I', clasa: 'clasa I' },
  k6: { id: 'k6', n: 6, nume: 'Insula cu far', icon: '🗼', marime: '6 × 6', pentru: 'clasa a II-a', clasa: 'clasa a II-a' },
  k7: { id: 'k7', n: 7, nume: 'Insula cu vulcan', icon: '🌋', marime: '7 × 7', pentru: 'clasa a III-a', clasa: 'clasa a III-a' },
  k8: { id: 'k8', n: 8, nume: 'Insula cea mare', icon: '🏝️', marime: '8 × 8', pentru: 'clasa a IV-a', clasa: 'clasa a IV-a' },
};
export const ORDINE = Object.keys(NIVELURI);
// greutatea = tehnica cea mai grea de care e nevoie (vezi pasLogic): ușor = doar „ultimul loc”; normal = și „zona pe
// un rând” (și „ar bloca”); greu = și „grupuri” (două zone pe două rânduri…). La 4 × 4 nu există table cu „grupuri”,
// așa că acolo „greu” înseamnă „ar bloca” (verificat pe toate tablele de 4 × 4 posibile).
export const GREUTATI = {
  usor: { id: 'usor', nume: 'ușor', icon: '🌱', spune: 'Cauți locul care a mai rămas singur pe un rând, pe o coloană sau într-o zonă.' },
  normal: { id: 'normal', nume: 'normal', icon: '🌿', spune: 'Uneori o zonă stă toată pe un singur rând, iar ce e în jur primește ✕.' },
  greu: { id: 'greu', nume: 'greu', icon: '🌳', spune: 'Uneori te uiți la mai multe zone deodată, ca un adevărat detectiv.' },
};
export const ORDINE_GREUTATI = Object.keys(GREUTATI);
/** Greutatea după tehnica cea mai grea (1 … 4) și mărimea tablei. */
export const greutateDin = (nivel, n) => (nivel <= 1 ? 'usor' : n === 4 ? (nivel === 2 ? 'normal' : 'greu') : nivel <= 3 ? 'normal' : 'greu');

/** Nivelul potrivit copilului: grădinița și clasa pregătitoare 4 × 4, clasa I 5 × 5 … clasa a IV-a 8 × 8. */
export function nivelPentru(clasa, s = null) {
  if (s?.nivel === 'gradinita') return 'k4';
  const g = Math.round(Number(clasa));
  if (!Number.isFinite(g) || g < 1) return 'k4';
  return ORDINE[Math.min(4, g)];
}
/** Nivelurile pe care le vede copilul: al lui și cele de dinainte (decizia de la Cercetaș, 02.01.2027). */
export const niveluriCopil = (clasa, s = null) => ORDINE.slice(0, ORDINE.indexOf(nivelPentru(clasa, s)) + 1);
/** Eticheta unui nivel față de nivelul copilului: „⭐ clasa ta”, „mai ușor”, „mai greu”. */
export function eticheta(nivel, propriu, cui = 'clasa ta') {
  if (!propriu || !ORDINE.includes(propriu) || !ORDINE.includes(nivel)) return '';
  return nivel === propriu ? `⭐ ${cui}` : ORDINE.indexOf(nivel) < ORDINE.indexOf(propriu) ? 'mai ușor' : 'mai greu';
}

/** Bănuții pentru o tablă rezolvată: după mărime, plus unul la „greu” (plafonul pe zi e cel al Școlii jocurilor). */
export const BANI_NIVEL = { k4: 1, k5: 1, k6: 2, k7: 2, k8: 3 };
export const baniVictorie = (op) => (BANI_NIVEL[op.nivel] || 0) + (op.greutate === 'greu' ? 1 : 0);
/** Insigna Școlii jocurilor: 🎓 lecțiile + o tablă, 🥈 10 table rezolvate, 🥇 5 table grele rezolvate. */
export const INSIGNA = { jucator: 10, maestru: 5 };
export function insigna(x, rezolvate = []) {
  if (rezolvate.filter((r) => r.greutate === 'greu').length >= INSIGNA.maestru) return 3;
  if (rezolvate.length >= INSIGNA.jucator) return 2;
  return x?.reguli && rezolvate.length > 0 ? 1 : 0;
}

/** Opțiunile unei partide (verificate). */
export function optiuni(o = {}) {
  const nivel = Object.hasOwn(NIVELURI, String(o.nivel)) ? o.nivel : null;
  if (!nivel) throw new Error('Alege insula.');
  const greutate = Object.hasOwn(GREUTATI, String(o.greutate)) ? o.greutate : 'usor';
  return { nivel, greutate, cu: 'kooli' };
}

// ---------------------------------------------------------------- geometria tablei
const GEOM = new Map();
/** Rândurile, coloanele și cele 8 căsuțe din jurul fiecărei căsuțe. */
export function geometrie(n) {
  if (GEOM.has(n)) return GEOM.get(n);
  const linii = Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => r * n + c));
  const coloane = Array.from({ length: n }, (_, c) => Array.from({ length: n }, (_, r) => r * n + c));
  const vecini = Array.from({ length: n * n }, (_, i) => {
    const r = Math.floor(i / n);
    const c = i % n;
    const v = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const rr = r + dr;
      const cc = c + dc;
      if (rr >= 0 && rr < n && cc >= 0 && cc < n) v.push(rr * n + cc);
    }
    return v;
  });
  const g = { n, linii, coloane, vecini, rand: (i) => Math.floor(i / n), col: (i) => i % n };
  GEOM.set(n, g);
  return g;
}

/** Tabla, pregătită: mărimea, zona fiecărei căsuțe, căsuțele fiecărei zone, soluția (căsuțele cu Kooli). */
export function pregateste(t) {
  const zona = Array.from(String(t.z), Number);
  const n = Math.round(Math.sqrt(zona.length));
  if (n * n !== zona.length || n < 4 || n > 9) throw new Error('Tabla nu e bună.');
  const g = geometrie(n);
  const zone = Array.from({ length: n }, () => []);
  zona.forEach((z, i) => {
    if (!(z >= 0 && z < n)) throw new Error('Tabla nu e bună.');
    zone[z].push(i);
  });
  const solutie = t.s ? Array.from(String(t.s), (c, r) => r * n + Number(c)) : null;
  return { n, g, zona, zone, solutie, greutate: t.g || null, z: String(t.z), s: t.s ? String(t.s) : null };
}

/** Zonele sunt bune: N zone, fiecare dintr-o singură bucată (vecine pe latură). */
export function zoneBune(T) {
  const { n, zona, zone } = T;
  if (zone.length !== n || zone.some((z) => !z.length)) return false;
  for (const z of zone) {
    const vazut = new Set([z[0]]);
    const coada = [z[0]];
    while (coada.length) {
      const i = coada.pop();
      const r = Math.floor(i / n);
      const c = i % n;
      for (const [rr, cc] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        const j = rr * n + cc;
        if (zona[j] === zona[i] && !vazut.has(j)) {
          vazut.add(j);
          coada.push(j);
        }
      }
    }
    if (vazut.size !== z.length) return false;
  }
  return true;
}

/** Soluția respectă regulile: un Kooli pe fiecare rând, coloană și zonă, niciunul lângă altul. */
export function solutieBuna(T, kooli) {
  const { n, g, zona } = T;
  if (kooli.length !== n) return false;
  const r = new Set(kooli.map(g.rand));
  const c = new Set(kooli.map(g.col));
  const z = new Set(kooli.map((i) => zona[i]));
  if (r.size !== n || c.size !== n || z.size !== n) return false;
  return kooli.every((i) => g.vecini[i].every((j) => !kooli.includes(j)));
}

/** Câte soluții are tabla (se oprește la `pana`), cu căutare pe rânduri: pentru generare și teste. */
export function numaraSolutii(T, pana = 2) {
  const { n, zona } = T;
  let k = 0;
  const pas = (r, coloane, zone, prev) => {
    if (r === n) {
      k++;
      return;
    }
    for (let c = 0; c < n && k < pana; c++) {
      if (coloane & (1 << c)) continue;
      if (prev >= 0 && Math.abs(prev - c) <= 1) continue;
      const z = zona[r * n + c];
      if (zone & (1 << z)) continue;
      pas(r + 1, coloane | (1 << c), zone | (1 << z), c);
    }
  };
  pas(0, 0, 0, -1);
  return k;
}
/** Toate soluțiile (cel mult `pana`), ca liste de căsuțe: pentru generare. */
export function solutii(T, pana = 2) {
  const { n, zona } = T;
  const out = [];
  const drum = [];
  const pas = (r, coloane, zone, prev) => {
    if (r === n) {
      out.push(drum.slice());
      return;
    }
    for (let c = 0; c < n && out.length < pana; c++) {
      if (coloane & (1 << c)) continue;
      if (prev >= 0 && Math.abs(prev - c) <= 1) continue;
      const z = zona[r * n + c];
      if (zone & (1 << z)) continue;
      drum.push(r * n + c);
      pas(r + 1, coloane | (1 << c), zone | (1 << z), c);
      drum.pop();
    }
  };
  pas(0, 0, 0, -1);
  return out;
}

// ---------------------------------------------------------------- regulile încălcate (roșu pe tablă)
/**
 * Ce reguli încalcă Kooli puși acum: perechile de Kooli de pe același rând, aceeași coloană, aceeași zonă sau care se
 * ating. Întoarce { celule: căsuțele cu Kooli greșiți, motive: [{ tip: 'rand' | 'coloana' | 'zona' | 'atinge', a, b }] }.
 */
export function incalcari(T, cel) {
  const { n, g, zona } = T;
  const k = [];
  cel.forEach((v, i) => v === 2 && k.push(i));
  const motive = [];
  for (let x = 0; x < k.length; x++) for (let y = x + 1; y < k.length; y++) {
    const a = k[x];
    const b = k[y];
    if (g.rand(a) === g.rand(b)) motive.push({ tip: 'rand', a, b, rand: g.rand(a) });
    else if (g.col(a) === g.col(b)) motive.push({ tip: 'coloana', a, b, col: g.col(a) });
    else if (g.vecini[a].includes(b)) motive.push({ tip: 'atinge', a, b });
    if (zona[a] === zona[b]) motive.push({ tip: 'zona', a, b, zona: zona[a] });
  }
  const celule = [...new Set(motive.flatMap((m) => [m.a, m.b]))];
  return { celule, motive };
}
/** Regulile pe care le-ar încălca un Kooli pus acum în căsuța i (față de ceilalți Kooli de pe tablă). */
export function incalcariPentru(T, cel, i) {
  const c2 = cel.slice();
  c2[i] = 2;
  return incalcari(T, c2).motive.filter((m) => m.a === i || m.b === i);
}

// ---------------------------------------------------------------- rezolvarea cu judecată
/**
 * Căsuțele blocate de Kooli deja puși: rândul, coloana și zona lui și cele 8 căsuțe din jur (ce face și „✕ automat”).
 * Întoarce o copie a stării, cu ✕ (1) în locul lor.
 */
export function blocheaza(T, a) {
  const { g, zona, zone } = T;
  const b = a.slice();
  a.forEach((v, i) => {
    if (v !== 2) return;
    for (const j of [...g.linii[g.rand(i)], ...g.coloane[g.col(i)], ...zone[zona[i]], ...g.vecini[i]]) if (j !== i && b[j] === 0) b[j] = 1;
  });
  return b;
}
/** Căsuțele blocate de un singur Kooli (pentru „✕ automat în jurul lui Kooli”: doar cele 8 din jur). */
export const inJur = (T, i) => T.g.vecini[i].slice();

const vede = (T, x, y) => {
  const { g, zona } = T;
  return x === y || g.rand(x) === g.rand(y) || g.col(x) === g.col(y) || zona[x] === zona[y] || g.vecini[x].includes(y);
};
function combinari(v, k, f) {
  const ales = [];
  const rec = (start) => {
    if (ales.length === k) return f(ales.slice());
    for (let i = start; i < v.length; i++) {
      ales.push(v[i]);
      if (rec(i + 1)) return true;
      ales.pop();
    }
    return false;
  };
  rec(0);
}

/**
 * Pasul următor, cu judecată, din starea `a` (0 goală, 1 ✕, 2 Kooli), folosind doar tehnicile până la `nivelMax`:
 *  1 · „ultimul loc”: pe un rând, o coloană sau într-o zonă a rămas un singur loc liber → acolo stă Kooli;
 *  2 · „zona pe un rând”: o zonă are locuri libere doar pe un rând (sau o coloană) → pe rândul acela, în afara zonei, ✕;
 *      și invers: un rând are locuri libere doar într-o zonă → în restul zonei, ✕;
 *  3 · „ar bloca”: un Kooli pus aici ar bloca toate locurile libere ale unei zone (ale unui rând, ale unei coloane) → ✕;
 *  4 · „grupuri”: k zone au locuri libere doar pe k rânduri (coloane) → pe acele rânduri, în afara zonelor, ✕;
 *      și invers: k rânduri (coloane) au locuri libere doar în k zone → în restul acelor zone, ✕.
 * Căsuțele blocate de Kooli deja puși (vezi `blocheaza`) se socotesc ✕ de la sine.
 * Întoarce { tip: 'pune' | 'exclude', celule, tehnica, nivel, unitati: [{ fel: 'rand' | 'coloana' | 'zona', k }], spre }
 * sau { tip: 'contradictie' } (o unitate fără loc) sau null (nu știm pasul următor).
 */
export function pasLogic(T, a, nivelMax = 4) {
  const { n, g, zona, zone } = T;
  const b = blocheaza(T, a);
  const liber = (u) => u.filter((i) => b[i] === 0);
  const areKooli = (u) => u.some((i) => b[i] === 2);
  const unit = [
    ...g.linii.map((u, k) => ({ fel: 'rand', k, u })),
    ...g.coloane.map((u, k) => ({ fel: 'coloana', k, u })),
    ...zone.map((u, k) => ({ fel: 'zona', k, u })),
  ].filter((x) => !areKooli(x.u));
  for (const x of unit) x.liber = liber(x.u);
  // contradicție: o unitate fără niciun loc
  const gol = unit.find((x) => !x.liber.length);
  if (gol) return { tip: 'contradictie', unitati: [{ fel: gol.fel, k: gol.k }] };
  // 1 · ultimul loc (întâi zonele, apoi rândurile și coloanele)
  for (const fel of ['zona', 'rand', 'coloana']) {
    const x = unit.find((y) => y.fel === fel && y.liber.length === 1);
    if (x) return { tip: 'pune', celule: x.liber, tehnica: 'ultimul', nivel: 1, unitati: [{ fel: x.fel, k: x.k }] };
  }
  if (nivelMax < 2) return null;
  const zoneLibere = unit.filter((x) => x.fel === 'zona');
  const randuri = unit.filter((x) => x.fel === 'rand');
  const coloane = unit.filter((x) => x.fel === 'coloana');
  const randDe = (i) => g.rand(i);
  const colDe = (i) => g.col(i);
  // 2 · zona pe un singur rând / o singură coloană
  for (const z of zoneLibere) {
    for (const [fel, f, linii] of [['rand', randDe, g.linii], ['coloana', colDe, g.coloane]]) {
      const s = new Set(z.liber.map(f));
      if (s.size !== 1) continue;
      const k = [...s][0];
      const ex = linii[k].filter((i) => b[i] === 0 && zona[i] !== z.k);
      if (ex.length) return { tip: 'exclude', celule: ex, tehnica: 'zonaPeRand', nivel: 2, unitati: [{ fel: 'zona', k: z.k }, { fel, k }] };
    }
  }
  // 2 · un rând (o coloană) cu locuri libere doar într-o zonă
  for (const x of [...randuri, ...coloane]) {
    const s = new Set(x.liber.map((i) => zona[i]));
    if (s.size !== 1) continue;
    const zk = [...s][0];
    const f = x.fel === 'rand' ? randDe : colDe;
    const ex = zone[zk].filter((i) => b[i] === 0 && f(i) !== x.k);
    if (ex.length) return { tip: 'exclude', celule: ex, tehnica: 'randInZona', nivel: 2, unitati: [{ fel: x.fel, k: x.k }, { fel: 'zona', k: zk }] };
  }
  if (nivelMax < 3) return null;
  // 3 · o căsuță care ar bloca toate locurile libere ale unei unități (întâi unitățile cu cele mai puține locuri)
  for (const x of unit.slice().sort((p, q) => p.liber.length - q.liber.length)) {
    const ex = [];
    for (let i = 0; i < n * n; i++) {
      if (b[i] !== 0 || x.liber.includes(i)) continue;
      if (x.liber.every((j) => vede(T, i, j))) ex.push(i);
    }
    if (ex.length) return { tip: 'exclude', celule: ex, tehnica: 'arBloca', nivel: 3, unitati: [{ fel: x.fel, k: x.k }], spre: x.liber };
  }
  if (nivelMax < 4) return null;
  // 4 · grupuri: k zone pe k rânduri (coloane), k rânduri (coloane) în k zone
  for (let k = 2; k < n; k++) {
    let gasit = null;
    for (const [fel, f, linii] of [['rand', randDe, g.linii], ['coloana', colDe, g.coloane]]) {
      if (gasit) break;
      combinari(zoneLibere, k, (zs) => {
        const s = new Set(zs.flatMap((z) => z.liber.map(f)));
        if (s.size !== k) return false;
        const zk = new Set(zs.map((z) => z.k));
        const ex = [...s].flatMap((r) => linii[r].filter((i) => b[i] === 0 && !zk.has(zona[i])));
        if (!ex.length) return false;
        gasit = { tip: 'exclude', celule: ex, tehnica: 'zonePeRanduri', nivel: 4, unitati: [...zs.map((z) => ({ fel: 'zona', k: z.k })), ...[...s].sort((p, q) => p - q).map((r) => ({ fel, k: r }))] };
        return true;
      });
    }
    for (const [lista, f] of [[randuri, randDe], [coloane, colDe]]) {
      if (gasit) break;
      combinari(lista, k, (rs) => {
        const s = new Set(rs.flatMap((x) => x.liber.map((i) => zona[i])));
        if (s.size !== k) return false;
        const rk = new Set(rs.map((x) => x.k));
        const ex = [...s].flatMap((zk) => zone[zk].filter((i) => b[i] === 0 && !rk.has(f(i))));
        if (!ex.length) return false;
        gasit = { tip: 'exclude', celule: ex, tehnica: 'randuriInZone', nivel: 4, unitati: [...rs.map((x) => ({ fel: x.fel, k: x.k })), ...[...s].sort((p, q) => p - q).map((zk) => ({ fel: 'zona', k: zk }))] };
        return true;
      });
    }
    if (gasit) return gasit;
  }
  return null;
}

/** Aplică un pas (pune Kooli sau ✕) și blochează căsuțele din jurul lui Kooli. */
export function aplicaPas(T, a, p) {
  const b = a.slice();
  if (p.tip === 'pune') for (const i of p.celule) b[i] = 2;
  if (p.tip === 'exclude') for (const i of p.celule) b[i] = 1;
  return blocheaza(T, b);
}

/**
 * Rezolvă tabla doar cu judecată (tehnicile până la `nivelMax`). Întoarce { rezolvat, nivel: tehnica cea mai grea
 * folosită, pasi: câți pași, kooli: căsuțele cu Kooli }.
 */
export function rezolvaLogic(T, nivelMax = 4, a = null) {
  let s = blocheaza(T, a || new Array(T.n * T.n).fill(0));
  let nivel = 0;
  let pasi = 0;
  const numar = (x) => x.filter((v) => v === 2).length;
  while (numar(s) < T.n) {
    const p = pasLogic(T, s, nivelMax);
    if (!p || p.tip === 'contradictie') break;
    nivel = Math.max(nivel, p.nivel);
    pasi++;
    s = aplicaPas(T, s, p);
    if (pasi > 500) break;
  }
  const kooli = [];
  s.forEach((v, i) => v === 2 && kooli.push(i));
  return { rezolvat: kooli.length === T.n && solutieBuna(T, kooli), nivel, pasi, kooli };
}
/** Greutatea tablei: tehnica cea mai grea de care e nevoie (null dacă nu se rezolvă cu judecată). */
export function greutateTabla(T) {
  for (let nv = 1; nv <= 4; nv++) if (rezolvaLogic(T, nv).rezolvat) return greutateDin(nv, T.n);
  return null;
}

/**
 * Ajutorul lui Kooli, din tabla copilului `cel`: întâi greșelile (un Kooli care încalcă o regulă, un Kooli pus unde
 * nu e locul lui, un ✕ pus peste locul lui Kooli), apoi pasul următor, cu judecată.
 * Întoarce { tip: 'incalca' | 'gresit' | 'xGresit' | 'pune' | 'exclude' | 'gata', celule, … }.
 */
export function ajutor(T, cel) {
  const sol = new Set(T.solutie);
  const inc = incalcari(T, cel);
  if (inc.motive.length) return { tip: 'incalca', celule: inc.celule, motiv: inc.motive[0] };
  const gresit = cel.findIndex((v, i) => v === 2 && !sol.has(i));
  if (gresit >= 0) return { tip: 'gresit', celule: [gresit] };
  const xGresit = cel.findIndex((v, i) => v === 1 && sol.has(i));
  if (xGresit >= 0) return { tip: 'xGresit', celule: [xGresit] };
  if (T.solutie.every((i) => cel[i] === 2)) return { tip: 'gata', celule: [] };
  const a = cel.map((v) => (v === 2 ? 2 : v === 1 ? 1 : 0));
  const p = pasLogic(T, a, 4);
  if (p && (p.tip === 'pune' || p.tip === 'exclude')) return p;
  // (n-ar trebui să se întâmple la o tablă bună): Kooli arată un loc din soluție
  const loc = T.solutie.find((i) => cel[i] !== 2);
  return { tip: 'pune', celule: [loc], tehnica: 'arata', nivel: 0, unitati: [] };
}

// ---------------------------------------------------------------- partida (aceeași în aplicație și pe server)
/** Starea unei partide noi, pe o tablă. */
export function kooliNou(t, o = {}) {
  const op = optiuni(o);
  const T = pregateste(t);
  if (T.n !== NIVELURI[op.nivel].n) throw new Error('Tabla nu e pentru insula aleasă.');
  return { joc: 'kooliland', ...op, T, n: T.n, cel: new Array(T.n * T.n).fill(0), mutari: 0, intrebari: 0, corecte: 0, gata: false, castigator: null, ultima: null };
}

/** O mutare: pune în căsuța i o stare nouă (0 goală, 1 ✕, 2 Kooli). Un Kooli care încalcă o regulă se numără greșit. */
export function muta(st, m) {
  if (st.gata) throw new Error('Tabla e rezolvată.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (++st.mutari > MAX_MUTARI) throw new Error('Prea multe mutări.');
  const i = Number(m.i);
  const v = Number(m.v);
  if (!Number.isInteger(i) || i < 0 || i >= st.cel.length) throw new Error('Căsuța nu există.');
  if (![0, 1, 2].includes(v)) throw new Error('Mutare nepermisă.');
  let incalca = [];
  if (v === 2 && st.cel[i] !== 2) {
    incalca = incalcariPentru(st.T, st.cel, i);
    st.intrebari++;
    if (!incalca.length) st.corecte++;
  }
  st.cel[i] = v;
  st.ultima = { i, v, incalca };
  if (st.T.solutie.every((k) => st.cel[k] === 2) && st.cel.filter((x) => x === 2).length === st.n) {
    st.gata = true;
    st.castigator = 0;
  }
  return st;
}

/** Rejoacă partida de la început, din mutările copilului, pe tabla `t`. */
export function rejoaca(t, o, mutari) {
  if (!Array.isArray(mutari) || mutari.length > MAX_MUTARI) throw new Error('Partida lipsește.');
  const st = kooliNou(t, o);
  for (const m of mutari) muta(st, m);
  return st;
}

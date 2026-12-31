// 🧩 Codez cu Kooli: motorul (același în aplicație și pe server).
// Copilul pune blocuri unul sub altul; la ▶ personajul (🚗 mașinuța, 🤖 roboțelul sau ✏️ creionul) face exact ce scrie
// pe blocuri, în ordine. Aici sunt: blocurile, scrierea scurtă a programelor (pentru exerciții și teste), rularea
// (o listă de pași, pe care aplicația îi animă) și verificarea exercițiului (serverul o refolosește ca să dea bănuții).
//
// Scrierea scurtă (un caracter pe bloc):
//   ^ v < >   mergi un pas în sus / jos / la stânga / la dreapta (grădiniță, clasa pregătitoare: săgețile ecranului)
//   F L R     înainte / rotește-te la stânga / rotește-te la dreapta (de la clasa I: personajul are o direcție)
//   A         aprinde becul (roboțelul, pe căsuța cu bec)
//   M J T B W S   roboțelul: ridică mâinile, sare, se învârte, bate din palme, salută, face o plecăciune
//   3{...}    repetă de 3 ori (2–12)
//   U{...}    repetă până ajungi la țintă
//   ?F{...}:{...}   dacă e drum în față (L la stânga, R la dreapta, g căsuță verde, r căsuță roșie, b bec), altfel
//   X         blocul meu (funcția); definiția vine după „|”: „X F X|3{F}R”
// Un program: { main: [noduri], fn: [noduri] | null }. Un nod: { b, ... } (vezi BLOCURI).

export const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // 0 sus, 1 dreapta, 2 jos, 3 stânga
export const MAX_PASI = 600;
export const MAX_BLOCURI = 60;

// tip: 'mers' (absolut, direcția d), 'inainte', 'roteste' (s: -1 stânga, +1 dreapta), 'act' (a: acțiunea),
// 'repeta' (n, corp), 'pana' (corp), 'daca' (c, da, nu), 'fn' (blocul meu)
export const BLOCURI = {
  sus: { c: '^', tip: 'mers', d: 0, nume: 'Sus', ic: '⬆️', cul: 'albastru' },
  dr: { c: '>', tip: 'mers', d: 1, nume: 'Dreapta', ic: '➡️', cul: 'albastru' },
  jos: { c: 'v', tip: 'mers', d: 2, nume: 'Jos', ic: '⬇️', cul: 'albastru' },
  st: { c: '<', tip: 'mers', d: 3, nume: 'Stânga', ic: '⬅️', cul: 'albastru' },
  F: { c: 'F', tip: 'inainte', nume: 'Înainte', ic: '⏫', cul: 'albastru' },
  L: { c: 'L', tip: 'roteste', s: -1, nume: 'Rotește la stânga', ic: '↶', cul: 'mov' },
  R: { c: 'R', tip: 'roteste', s: 1, nume: 'Rotește la dreapta', ic: '↷', cul: 'mov' },
  A: { c: 'A', tip: 'act', a: 'A', nume: 'Aprinde becul', ic: '💡', cul: 'galben' },
  M: { c: 'M', tip: 'act', a: 'M', nume: 'Ridică mâinile', ic: '🙌', cul: 'verde' },
  J: { c: 'J', tip: 'act', a: 'J', nume: 'Sari', ic: '🦘', cul: 'verde' },
  T: { c: 'T', tip: 'act', a: 'T', nume: 'Învârte-te', ic: '🔄', cul: 'verde' },
  B: { c: 'B', tip: 'act', a: 'B', nume: 'Bate din palme', ic: '👏', cul: 'verde' },
  W: { c: 'W', tip: 'act', a: 'W', nume: 'Salută', ic: '👋', cul: 'verde' },
  S: { c: 'S', tip: 'act', a: 'S', nume: 'Plecăciune', ic: '🙇', cul: 'verde' },
  rep: { tip: 'repeta', nume: 'Repetă', ic: '🔁', cul: 'portocaliu' },
  pana: { tip: 'pana', nume: 'Repetă până la țintă', ic: '🏁', cul: 'portocaliu' },
  daca: { tip: 'daca', nume: 'Dacă', ic: '❓', cul: 'roz' },
  dacaAltfel: { tip: 'daca', nume: 'Dacă … altfel', ic: '❔', cul: 'roz', altfel: true },
  fn: { c: 'X', tip: 'fn', nume: 'Blocul meu', ic: '⭐', cul: 'rosu' },
};
const DUPA_CARACTER = Object.fromEntries(Object.entries(BLOCURI).filter(([, b]) => b.c).map(([id, b]) => [b.c, id]));

// condițiile lui „Dacă”
export const CONDITII = {
  F: { nume: 'e drum în față', ic: '⏫' },
  L: { nume: 'e drum la stânga', ic: '⬅️' },
  R: { nume: 'e drum la dreapta', ic: '➡️' },
  g: { nume: 'sunt pe verde', ic: '🟩' },
  r: { nume: 'sunt pe roșu', ic: '🟥' },
  b: { nume: 'e un bec aici', ic: '💡' },
};

// ---------------------------------------------------------------- scrierea scurtă ↔ program
let urmId = 1;
const nod = (b, x = {}) => ({ id: urmId++, b, ...x });

/** Din scrierea scurtă face programul. Aruncă eroare dacă textul nu e bun. */
export function citeste(text) {
  const [principal, functie] = String(text || '').split('|');
  return { main: secventa(principal || ''), fn: functie != null ? secventa(functie) : null };
}
function secventa(s) {
  let i = 0;
  const lista = () => {
    const out = [];
    while (i < s.length && s[i] !== '}') out.push(unul());
    return out;
  };
  const acolada = () => {
    if (s[i] !== '{') throw new Error(`Lipsește „{” la ${i}`);
    i++;
    const l = lista();
    if (s[i] !== '}') throw new Error('Lipsește „}”');
    i++;
    return l;
  };
  const unul = () => {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      return unul();
    }
    if (/[0-9]/.test(ch)) {
      let n = '';
      while (/[0-9]/.test(s[i])) n += s[i++];
      return nod('rep', { n: Number(n), corp: acolada() });
    }
    if (ch === 'U') {
      i++;
      return nod('pana', { corp: acolada() });
    }
    if (ch === '?') {
      const c = s[i + 1];
      if (!CONDITII[c]) throw new Error(`Condiție necunoscută „${c}”`);
      i += 2;
      const da = acolada();
      let nu = null;
      if (s[i] === ':') {
        i++;
        nu = acolada();
      }
      return nod(nu ? 'dacaAltfel' : 'daca', { c, da, nu: nu || [] });
    }
    const id = DUPA_CARACTER[ch];
    if (!id) throw new Error(`Bloc necunoscut „${ch}”`);
    i++;
    return nod(id);
  };
  const l = [];
  while (i < s.length) {
    if (/\s/.test(s[i])) {
      i++;
      continue;
    }
    if (s[i] === '}') throw new Error('„}” în plus');
    l.push(unul());
  }
  return l;
}

/** Programul înapoi în scrierea scurtă (îl trimitem serverului). */
export function scrie(p) {
  const sec = (l) => (l || []).map((x) => {
    const B = BLOCURI[x.b];
    if (!B) return '';
    if (B.tip === 'repeta') return `${x.n}{${sec(x.corp)}}`;
    if (B.tip === 'pana') return `U{${sec(x.corp)}}`;
    if (B.tip === 'daca') return `?${x.c}{${sec(x.da)}}${B.altfel ? `:{${sec(x.nu)}}` : ''}`;
    return B.c;
  }).join('');
  return sec(p.main) + (p.fn ? `|${sec(p.fn)}` : '');
}

/** Câte blocuri are programul (bucla și „Dacă” se numără o dată, plus ce e înăuntru). */
export function numara(p) {
  const n = (l) => (l || []).reduce((s, x) => s + 1 + n(x.corp) + n(x.da) + n(x.nu), 0);
  return n(p.main) + (p.fn ? n(p.fn) : 0);
}
/** Ce blocuri folosește programul (id-urile din BLOCURI). */
export function folosite(p) {
  const s = new Set();
  const m = (l) => (l || []).forEach((x) => { s.add(x.b); m(x.corp); m(x.da); m(x.nu); });
  m(p.main);
  m(p.fn);
  return s;
}

// ---------------------------------------------------------------- harta
// Rândurile hărții: '.' drum, 'S' plecarea, 'G' ținta (garajul / steagul), '*' stea, 'b' bec, 'g' / 'r' drum verde / roșu,
// 'x' căsuță de colorat (creionul), iar '#', 'h', 't', '~', ' ' sunt copaci, case, tufișuri, apă și iarbă (nu se trece).
const TRECE = new Set(['.', 'S', 'G', '*', 'b', 'g', 'r', 'x']);
export const trece = (ch) => TRECE.has(ch);

export function lume(h, dir = 1) {
  const randuri = h.map((r) => [...r]);
  let x = 0;
  let y = 0;
  const stele = new Set();
  const becuri = new Set();
  const tinta = new Set();
  randuri.forEach((r, j) => r.forEach((ch, i) => {
    if (ch === 'S') {
      x = i;
      y = j;
    }
    if (ch === '*') stele.add(`${i},${j}`);
    if (ch === 'b') becuri.add(`${i},${j}`);
    if (ch === 'x') tinta.add(`${i},${j}`);
  }));
  return { randuri, w: Math.max(...randuri.map((r) => r.length)), hh: randuri.length, x, y, dir, stele, becuri, tinta };
}
const celula = (L, x, y) => (y >= 0 && y < L.hh && x >= 0 && x < L.w ? L.randuri[y][x] || ' ' : null);

// ---------------------------------------------------------------- rularea
/**
 * Rulează programul pe o hartă (sau, la dans, fără hartă). Întoarce { pasi, stare } — pașii, pentru animație:
 *  { t: 'mers', x, y, dir, nod } · { t: 'rot', dir, nod } · { t: 'act', a, nod, x, y } · { t: 'bum', x, y, dir, nod }
 *  · { t: 'test', nod, da } (un „Dacă” sau o buclă care verifică) · { t: 'stea', x, y } · { t: 'bec', x, y }
 *  · { t: 'vopsit', x, y }; stare: unde a ajuns, ce a strâns, ce a aprins, ce a colorat, acțiunile (la dans), oprit.
 */
export function ruleaza(program, harta = null, dir = 1) {
  const L = harta ? lume(harta, dir) : null;
  const st = {
    x: L ? L.x : 0, y: L ? L.y : 0, dir: L ? L.dir : dir,
    stele: new Set(), becuri: new Set(), vopsit: new Set(), actiuni: [], bum: false, prea: false, pasiMers: 0,
  };
  const pasi = [];
  let buget = MAX_PASI;
  if (L) {
    st.vopsit.add(`${st.x},${st.y}`);
    if (L.stele.has(`${st.x},${st.y}`)) st.stele.add(`${st.x},${st.y}`);
  }
  const laTinta = () => !!L && celula(L, st.x, st.y) === 'G';
  const intra = (nx, ny) => {
    const k = `${nx},${ny}`;
    st.x = nx;
    st.y = ny;
    st.pasiMers++;
    if (L.stele.has(k) && !st.stele.has(k)) {
      st.stele.add(k);
      pasi.push({ t: 'stea', x: nx, y: ny });
    }
    if (!st.vopsit.has(k)) pasi.push({ t: 'vopsit', x: nx, y: ny });
    st.vopsit.add(k);
  };
  const muta = (d, x) => {
    if (!L) return true;
    const [dx, dy] = DIR[d];
    const nx = st.x + dx;
    const ny = st.y + dy;
    const ch = celula(L, nx, ny);
    if (!ch || !trece(ch)) {
      st.bum = true;
      pasi.push({ t: 'bum', x: st.x, y: st.y, dir: st.dir, spre: [nx, ny], nod: x.id });
      return false;
    }
    intra(nx, ny);
    pasi.push({ t: 'mers', x: nx, y: ny, dir: st.dir, nod: x.id });
    return true;
  };
  const conditie = (c) => {
    if (!L) return false;
    if (c === 'g' || c === 'r' || c === 'b') return celula(L, st.x, st.y) === c;
    const d = (st.dir + (c === 'L' ? 3 : c === 'R' ? 1 : 0)) % 4;
    const ch = celula(L, st.x + DIR[d][0], st.y + DIR[d][1]);
    return !!ch && trece(ch);
  };
  // întoarce false când trebuie oprit tot (bum, prea mulți pași)
  const exec = (lista, adanc = 0) => {
    if (adanc > 12) {
      st.prea = true;
      return false;
    }
    for (const x of lista || []) {
      if (--buget < 0) {
        st.prea = true;
        return false;
      }
      const B = BLOCURI[x.b];
      if (!B) continue;
      if (B.tip === 'mers') {
        st.dir = B.d;
        if (!muta(B.d, x)) return false;
      } else if (B.tip === 'inainte') {
        if (!muta(st.dir, x)) return false;
      } else if (B.tip === 'roteste') {
        st.dir = (st.dir + (B.s > 0 ? 1 : 3)) % 4;
        pasi.push({ t: 'rot', dir: st.dir, nod: x.id });
      } else if (B.tip === 'act') {
        st.actiuni.push(B.a);
        pasi.push({ t: 'act', a: B.a, nod: x.id, x: st.x, y: st.y });
        if (B.a === 'A' && L) {
          const k = `${st.x},${st.y}`;
          if (L.becuri.has(k) && !st.becuri.has(k)) {
            st.becuri.add(k);
            pasi.push({ t: 'bec', x: st.x, y: st.y });
          }
        }
      } else if (B.tip === 'repeta') {
        const n = Math.max(1, Math.min(12, Number(x.n) || 1));
        for (let k = 0; k < n; k++) {
          pasi.push({ t: 'test', nod: x.id, da: true, runda: k + 1 });
          if (!exec(x.corp, adanc + 1)) return false;
        }
      } else if (B.tip === 'pana') {
        let tururi = 0;
        while (!laTinta()) {
          pasi.push({ t: 'test', nod: x.id, da: true });
          if (++tururi > 200 || !(x.corp || []).length) {
            st.prea = true;
            return false;
          }
          if (!exec(x.corp, adanc + 1)) return false;
        }
        pasi.push({ t: 'test', nod: x.id, da: false });
      } else if (B.tip === 'daca') {
        const da = conditie(x.c);
        pasi.push({ t: 'test', nod: x.id, da });
        if (!exec(da ? x.da : B.altfel ? x.nu : [], adanc + 1)) return false;
      } else if (B.tip === 'fn') {
        if (!exec(program.fn || [], adanc + 1)) return false;
      }
    }
    return true;
  };
  exec(program.main);
  return { pasi, stare: st, lume: L };
}

// ---------------------------------------------------------------- verificarea unui exercițiu
/**
 * Exercițiul: { tip: 'drum' | 'desen' | 'dans', harta | harti, dir, model (la dans: acțiunile, ex. 'MJMJ'),
 * blocuri (ce blocuri are copilul), max (cel mult atâtea blocuri), optim (blocurile soluției) }.
 * Întoarce { ok, motiv, stele (1–3), blocuri, rulari: [{ pasi, stare, lume }] }.
 * Motivele: 'bum', 'prea', 'tinta', 'stele', 'becuri', 'desen', 'dans', 'max', 'blocuri', 'gol'.
 */
export function verifica(ex, program) {
  const n = numara(program);
  const rez = (ok, motiv, rulari = []) => ({ ok, motiv, blocuri: n, rulari, stele: ok ? stele(ex, n) : 0 });
  if (!n) return rez(false, 'gol');
  if (n > MAX_BLOCURI) return rez(false, 'max');
  const permise = new Set(ex.blocuri || []);
  for (const b of folosite(program)) if (!permise.has(b)) return rez(false, 'blocuri');
  if (ex.max && n > ex.max) {
    // tot îl rulăm, ca să vadă ce face, dar nu e rezolvat
    const r = harti(ex).map((h) => ruleaza(program, h.harta, h.dir));
    return rez(false, 'max', r);
  }
  if (ex.tip === 'dans') {
    const r = ruleaza(program, null);
    const ok = r.stare.actiuni.join('') === ex.model && !r.stare.prea;
    return rez(ok, ok ? null : r.stare.prea ? 'prea' : 'dans', [r]);
  }
  const rulari = [];
  for (const h of harti(ex)) {
    const r = ruleaza(program, h.harta, h.dir);
    rulari.push(r);
    const m = motiv(ex, r);
    if (m) return rez(false, m, rulari);
  }
  return rez(true, null, rulari);
}
function motiv(ex, r) {
  const { stare: s, lume: L } = r;
  if (s.bum) return 'bum';
  if (s.prea) return 'prea';
  if (ex.tip === 'desen') {
    // desenul = căsuțele „x” și căsuța de plecare; creionul colorează tot pe unde trece
    const T = new Set(L.tinta).add(`${L.x},${L.y}`);
    if (s.vopsit.size !== T.size) return 'desen';
    for (const k of T) if (!s.vopsit.has(k)) return 'desen';
    return null;
  }
  if (s.stele.size < L.stele.size) return 'stele';
  if (s.becuri.size < L.becuri.size) return 'becuri';
  if (L.randuri.some((rand) => rand.includes('G')) && celula(L, s.x, s.y) !== 'G') return 'tinta';
  return null;
}
export const harti = (ex) => (ex.harti || [{ harta: ex.harta, dir: ex.dir }]).map((h) => ({ harta: h.harta, dir: h.dir ?? ex.dir ?? 1 }));

/** Stelele: 3 dacă programul e la fel de scurt ca al lui Kooli, 2 dacă e puțin mai lung, altfel 1. */
export function stele(ex, n) {
  const o = ex.optim || n;
  if (n <= o) return 3;
  if (n <= Math.ceil(o * 1.5) + 1) return 2;
  return 1;
}

// ---------------------------------------------------------------- editarea programului (în aplicație)
// Locul unde intră blocul următor: { lista: 'main' | 'fn', cale: [indice nod, 'corp' | 'da' | 'nu', …], i }.
export function listaLa(p, loc) {
  let l = loc.lista === 'fn' ? (p.fn = p.fn || []) : p.main;
  for (let k = 0; k < (loc.cale || []).length; k += 2) {
    const x = l[loc.cale[k]];
    if (!x) return null;
    l = x[loc.cale[k + 1]] = x[loc.cale[k + 1]] || [];
  }
  return l;
}
export function blocNou(id, o = {}) {
  const B = BLOCURI[id];
  if (!B) throw new Error('Bloc necunoscut');
  if (B.tip === 'repeta') return nod(id, { n: o.n || 2, corp: [] });
  if (B.tip === 'pana') return nod(id, { corp: [] });
  if (B.tip === 'daca') return nod(id, { c: o.c || 'F', da: [], nu: [] });
  return nod(id);
}
/** Copie adâncă (cu id-uri noi), pentru „Încearcă din nou” și pentru programul de pornire al exercițiului. */
export const copie = (p) => citeste(scrie(p));

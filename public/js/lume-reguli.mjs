// Lumea Cuburilor: regulile provocărilor de construcție, aceleași pe telefon (bifele din bannerul de sus) și pe server
// (care dă premiul). O construcție e o listă de cuburi [x, y, z, cub], cu y numărat de la pământ în sus, în fiecare
// coloană a locului de construit (0 = primul cub pus pe pământ). Așa, o podea pusă pe o pantă are tot un singur strat.
// O regulă e un obiect { tip, ... }; orice regulă poate primi și un filtru: `cub` (un cub sau o listă) și `y`
// (un strat: număr, sau 'sus' = stratul cel mai de sus), care aleg doar o parte din construcție.

// cuburile (id-urile de pe server): numele (la plural, pentru bife) și semnul
export const NUME_CUB = {
  1: 'iarbă', 2: 'pământ', 3: 'piatră', 4: 'nisip', 5: 'trunchi', 6: 'frunze', 7: 'scânduri', 8: 'cărămidă', 9: 'sticlă',
  10: 'apă', 11: 'zăpadă', 12: 'roșu', 13: 'galben', 14: 'albastru', 15: 'aur', 16: 'diamant', 17: 'lampă', 18: 'trambulină',
  19: 'ușă', 20: 'flori',
};
export const ICON_CUB = { 1: '🌱', 2: '🟫', 3: '🪨', 4: '🏖️', 5: '🪵', 6: '🍃', 7: '🟧', 8: '🧱', 9: '🪟', 10: '💧', 11: '❄️', 12: '🟥', 13: '🟨', 14: '🟦', 15: '🥇', 16: '💎', 17: '💡', 18: '🤸', 19: '🚪', 20: '🌸' };

// exemplele (soluțiile de pe plan), pe straturi de jos în sus; fiecare strat are rânduri (z), fiecare rând are litere (x)
//  ' ' și '.' = gol · '#' = orice cub (pe plan e alb) · celelalte litere = un cub anume (pe plan are culoarea lui)
export const LITERE = {
  '#': 7, S: 7, C: 8, P: 3, T: 5, V: 6, K: 9, W: 10, Z: 11, R: 12, G: 13, A: 14, U: 15, D: 16, L: 17, B: 18, O: 19, F: 20, N: 4, M: 2, I: 1,
};

/** Cuburile unui exemplu: [[x, y, z, cub, oricare]] (oricare = 1 la '#': pe plan se poate pune orice cub). */
export function dinStraturi(straturi) {
  const out = [];
  straturi.forEach((strat, y) =>
    strat.forEach((rand, z) =>
      [...rand].forEach((ch, x) => {
        if (ch === ' ' || ch === '.') return;
        if (!LITERE[ch]) throw new Error(`Literă necunoscută în plan: ${ch}`);
        out.push([x, y, z, LITERE[ch], ch === '#' ? 1 : 0]);
      })));
  return out;
}

const k3 = (x, y, z) => `${x},${y},${z}`;
const k2 = (x, z) => `${x},${z}`;

/** Mută construcția în colțul (0, 0) (doar pe orizontală; înălțimile rămân de la pământ). */
export function normal(c) {
  if (!c.length) return [];
  const mx = Math.min(...c.map((q) => q[0]));
  const mz = Math.min(...c.map((q) => q[2]));
  return c.map(([x, y, z, v]) => [x - mx, y, z - mz, v]);
}

/** Măsurile unei construcții: câte cuburi, lățimea × adâncimea (de sus), înălțimea, aria și perimetrul „umbrei” de sus. */
export function masuri(c) {
  const n = c.length;
  if (!n) return { n: 0, w: 0, d: 0, h: 0, arie: 0, perimetru: 0, coloane: new Map(), culori: 0 };
  const coloane = new Map();
  let x0 = Infinity;
  let x1 = -Infinity;
  let z0 = Infinity;
  let z1 = -Infinity;
  let h = 0;
  for (const [x, y, z] of c) {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    z0 = Math.min(z0, z);
    z1 = Math.max(z1, z);
    h = Math.max(h, y + 1);
    const k = k2(x, z);
    if (!coloane.has(k)) coloane.set(k, []);
    coloane.get(k).push(y);
  }
  let perimetru = 0;
  for (const k of coloane.keys()) {
    const [x, z] = k.split(',').map(Number);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!coloane.has(k2(x + dx, z + dz))) perimetru++;
  }
  return { n, w: x1 - x0 + 1, d: z1 - z0 + 1, h, x0, z0, arie: coloane.size, perimetru, coloane, culori: new Set(c.map((q) => q[3])).size };
}

/** Bucățile separate (cuburi lipite față în față). */
export function bucati(c) {
  const rest = new Map(c.map((q) => [k3(q[0], q[1], q[2]), q]));
  const out = [];
  for (const q of c) {
    const k = k3(q[0], q[1], q[2]);
    if (!rest.has(k)) continue;
    rest.delete(k);
    const b = [q];
    for (let i = 0; i < b.length; i++) {
      const [x, y, z] = b[i];
      for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        const kk = k3(x + dx, y + dy, z + dz);
        if (rest.has(kk)) {
          b.push(rest.get(kk));
          rest.delete(kk);
        }
      }
    }
    out.push(b);
  }
  return out;
}

const inSet = (cub) => (Array.isArray(cub) ? new Set(cub) : new Set([cub]));
/** Partea din construcție la care se uită regula (filtrele `cub` și `y`). */
function parte(c, r) {
  let s = c;
  if (r.cub != null && r.tip !== 'fractie' && r.tip !== 'varf' && r.tip !== 'inconjurat' && r.tip !== 'doar') {
    const m = inSet(r.cub);
    s = s.filter((q) => m.has(q[3]));
  }
  if (r.y === 'sus') {
    const top = Math.max(-1, ...s.map((q) => q[1]));
    s = s.filter((q) => q[1] === top);
  } else if (Number.isInteger(r.y)) s = s.filter((q) => q[1] === r.y);
  return s;
}

// ---------- texte ----------
export function cuburi(n) {
  if (n === 1) return '1 cub';
  return n % 100 >= 20 || (n && n % 100 === 0) ? `${n} de cuburi` : `${n} cuburi`;
}
/** Cât cere o regulă cu număr: „12”, „cel puțin 3”, „cel mult 5”, „între 2 și 4”. */
function cat(r, f = String) {
  if (r.n != null) return f(r.n);
  if (r.min != null && r.max != null) return `între ${r.min} și ${r.max}`;
  if (r.min != null) return `cel puțin ${f(r.min)}`;
  return `cel mult ${f(r.max)}`;
}
const bine = (v, r) => (r.n != null ? Math.abs(v - r.n) <= (r.tol || 0) : (r.min == null || v >= r.min) && (r.max == null || v <= r.max));
const numeCub = (cub) => (Array.isArray(cub) ? cub : [cub]).map((id) => `${ICON_CUB[id] || ''} ${NUME_CUB[id] || ''}`.trim()).join(' sau ');
const FORME = {
  patrat: '🟦 un pătrat plin',
  dreptunghi: '▭ un dreptunghi plin',
  'dreptunghi-lung': '▭ un dreptunghi plin, nu pătrat',
  contur: '🔲 o ramă (mijlocul gol)',
  'contur-patrat': '🔲 un pătrat cu mijlocul gol',
  linie: '➖ pe un singur rând',
  perete: '🧱 un perete plin',
  plin: '📦 o cutie plină',
};
const MASURA = { numar: 'număr de cuburi', arie: 'arie', perimetru: 'perimetru', inaltime: 'înălțime' };

/** Textul scurt al unei reguli (bifa din banner și lista de pe plan). */
export function eticheta(r) {
  const pre = (r.y === 'sus' ? 'sus: ' : Number.isInteger(r.y) ? `pe stratul ${r.y + 1}: ` : '') + (r.cub != null && !['fractie', 'varf', 'inconjurat', 'doar', 'numar'].includes(r.tip) ? `${numeCub(r.cub)}: ` : '');
  switch (r.tip) {
    case 'numar':
      return r.cub != null ? `${numeCub(r.cub)} × ${cat(r)}` : `🧱 ${cat(r, cuburi)}`;
    case 'inaltime':
      return `${pre}📏 înalt de ${cat(r, cuburi)}`;
    case 'dim':
      return `${pre}📐 ${r.a} pe ${r.b}`;
    case 'arie':
      return `${pre}🟩 aria ${cat(r)}`;
    case 'perimetru':
      return `${pre}🔲 perimetrul ${cat(r)}`;
    case 'forma':
      return `${pre}${FORME[r.f] || r.f}`;
    case 'fractie':
      return `${ICON_CUB[r.cub]} ${r.a}/${r.b} ${NUME_CUB[r.cub]}`;
    case 'simetrie':
      return `${pre}🪞 în oglindă`;
    case 'bucati': {
      const t = [r.marimi ? `🧩 bucăți de ${r.marimi.join(', ')} cuburi` : `🧩 ${r.n} bucăți separate`];
      if (r.fiecare?.length) t.push(`fiecare: ${r.fiecare.map((x) => eticheta(x).replace(/^\S+\s/, '')).join(', ')}`);
      if (r.la_fel?.length) t.push(`cu aceeași ${r.la_fel.map((m) => MASURA[m]).join(', ')}`);
      if (r.diferit?.length) t.push(`cu ${r.diferit.map((m) => MASURA[m]).join(', ')} diferit`);
      return t.join(', ');
    }
    case 'varf':
      return `${numeCub(r.cub)} sus de tot`;
    case 'camera':
      return `🏠 ${r.inalt > 1 ? `o cameră înaltă de ${r.inalt}` : 'o cameră'}, cu acoperiș`;
    case 'pe_sub':
      return `🚶 loc pe sub${r.min > 1 ? ` (cel puțin ${r.min})` : ''}`;
    case 'trepte':
      return `🪜 trepte de ${Array.from({ length: r.n }, (_, k) => (k + 1) * r.pas).join(', ')}`;
    case 'culori':
      return `🎨 cel puțin ${r.min} feluri de cuburi`;
    case 'inconjurat':
      return `${numeCub(r.cub)} închis de jur împrejur`;
    case 'copie':
      return r.orice ? '📜 aceeași formă ca pe plan' : '📜 la fel ca pe plan, cu aceleași cuburi';
    case 'doar':
      return `doar ${numeCub(r.cub)}`;
    case 'pe_straturi':
      return `🍰 straturi de ${r.n.join(', ')} cuburi`;
    case 'dungi':
      return `🏳️ dungi egale: ${r.culori.map((id) => ICON_CUB[id]).join(' ')}`;
    default:
      return r.tip;
  }
}

// ---------- verificarea ----------
const lin = (m) => (m.w === 1 || m.d === 1) && m.arie === m.w * m.d;
function forma(s, f) {
  const m = masuri(s);
  if (!m.n) return false;
  const plinD = m.arie === m.w * m.d;
  const contur = () => {
    if (m.w < 3 || m.d < 3 || m.arie !== 2 * m.w + 2 * m.d - 4) return false;
    for (const k of m.coloane.keys()) {
      const [x, z] = k.split(',').map(Number);
      if (x !== m.x0 && x !== m.x0 + m.w - 1 && z !== m.z0 && z !== m.z0 + m.d - 1) return false;
    }
    return true;
  };
  const coloanePline = () => [...m.coloane.values()].every((ys) => ys.length === m.h && Math.min(...ys) === 0);
  switch (f) {
    case 'patrat':
      return plinD && m.w === m.d;
    case 'dreptunghi':
      return plinD;
    case 'dreptunghi-lung':
      return plinD && m.w !== m.d;
    case 'contur':
      return contur();
    case 'contur-patrat':
      return contur() && m.w === m.d;
    case 'linie':
      return lin(m);
    case 'perete':
      return lin(m) && m.arie >= 2 && m.h >= 2 && coloanePline();
    case 'plin':
      return plinD && coloanePline();
    default:
      return false;
  }
}
function oglinda(s, axa) {
  if (s.length < 2) return false;
  const m = masuri(s);
  // o oglindă pe o latură de un singur cub nu spune nimic (orice perete subțire ar fi „în oglindă”)
  if ((axa === 'x' && m.w < 2) || (axa === 'z' && m.d < 2)) return false;
  const tot = new Map(s.map(([x, y, z, v]) => [k3(x, y, z), v]));
  return s.every(([x, y, z, v]) => (axa === 'x' ? tot.get(k3(2 * m.x0 + m.w - 1 - x, y, z)) : tot.get(k3(x, y, 2 * m.z0 + m.d - 1 - z))) === v);
}
const valoare = (s, masura) => (masura === 'numar' ? s.length : masuri(s)[masura]);

/** Camerele de la pământ: locuri goale (înalte de `inalt` cuburi), cu ceva deasupra, închise de pereți (cel mult o intrare). */
function camera(c, inalt = 1) {
  const m = masuri(c);
  if (!m.n) return 0;
  const are = new Set(c.map(([x, y, z]) => k3(x, y, z)));
  const liber = (x, z) => {
    for (let y = 0; y < inalt; y++) if (are.has(k3(x, y, z))) return false;
    return true;
  };
  const acoperit = (x, z) => (m.coloane.get(k2(x, z)) || []).some((y) => y >= inalt);
  const inauntru = (x, z) => x >= m.x0 && z >= m.z0 && x < m.x0 + m.w && z < m.z0 + m.d;
  const vazut = new Set();
  let total = 0;
  for (let x = m.x0; x < m.x0 + m.w; x++)
    for (let z = m.z0; z < m.z0 + m.d; z++) {
      if (vazut.has(k2(x, z)) || !liber(x, z) || !acoperit(x, z)) continue;
      const loc = [[x, z]];
      vazut.add(k2(x, z));
      let intrari = 0;
      for (let i = 0; i < loc.length; i++) {
        const [a, b] = loc[i];
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const [p, q] = [a + dx, b + dz];
          if (!inauntru(p, q)) intrari++;
          else if (liber(p, q)) {
            if (!acoperit(p, q)) intrari++;
            else if (!vazut.has(k2(p, q))) {
              vazut.add(k2(p, q));
              loc.push([p, q]);
            }
          }
        }
      }
      if (intrari <= 1) total += loc.length;
    }
  return total;
}
/** Construcția se potrivește cu planul (mutată și rotită oricum pe orizontală)? */
function laFel(s, tinta, orice = false) {
  if (s.length !== tinta.length) return false;
  const cheie = (c) => normal(c).map(([x, y, z, v]) => `${x},${y},${z},${orice ? 0 : v}`).sort().join(';');
  const t = cheie(tinta.map(([x, y, z, v]) => [x, y, z, v]));
  let c = s;
  for (let r = 0; r < 4; r++) {
    if (cheie(c) === t) return true;
    c = c.map(([x, y, z, v]) => [z, y, -x, v]);
  }
  return false;
}
function dungi(s, culori) {
  if (!forma(s, 'perete')) return false;
  const m = masuri(s);
  const pe = m.w >= m.d ? 0 : 2;
  const col = new Map();
  for (const q of s) {
    const k = q[pe];
    if (!col.has(k)) col.set(k, new Set());
    col.get(k).add(q[3]);
  }
  const sir = [...col.keys()].sort((a, b) => a - b).map((k) => (col.get(k).size === 1 ? [...col.get(k)][0] : -1));
  if (sir.includes(-1) || sir.length % culori.length) return false;
  const l = sir.length / culori.length;
  const asa = (ord) => sir.every((v, i) => v === ord[Math.floor(i / l)]);
  return asa(culori) || asa([...culori].reverse());
}

/** O regulă: { ok, text, acum } (acum = cât e acum, unde are sens). */
export function verificaRegula(r, c) {
  const s = parte(c, r);
  const text = eticheta(r);
  const nr = (v) => ({ ok: bine(v, r), text, acum: v });
  switch (r.tip) {
    case 'numar':
      return nr(s.length);
    case 'inaltime':
      return nr(masuri(s).h);
    case 'arie':
      return nr(masuri(s).arie);
    case 'perimetru':
      return nr(masuri(s).perimetru);
    case 'dim': {
      const m = masuri(s);
      return { ok: (m.w === r.a && m.d === r.b) || (m.w === r.b && m.d === r.a), text, acum: `${m.w} pe ${m.d}` };
    }
    case 'forma':
      return { ok: forma(s, r.f), text };
    case 'fractie': {
      const n = s.length;
      const k = s.filter((q) => q[3] === r.cub).length;
      return { ok: n > 0 && k * r.b === n * r.a, text, acum: `${k} din ${n}` };
    }
    case 'simetrie':
      return { ok: r.axa ? oglinda(s, r.axa) : oglinda(s, 'x') || oglinda(s, 'z'), text };
    case 'bucati': {
      const b = bucati(s);
      let ok = r.n == null || b.length === r.n;
      if (ok && r.marimi) ok = b.map((x) => x.length).sort((p, q) => p - q).join() === [...r.marimi].sort((p, q) => p - q).join();
      if (ok && r.fiecare) ok = b.every((x) => r.fiecare.every((f) => verificaRegula(f, normal(x)).ok));
      if (ok && r.la_fel) ok = r.la_fel.every((m) => new Set(b.map((x) => valoare(x, m))).size === 1);
      if (ok && r.diferit) ok = r.diferit.every((m) => new Set(b.map((x) => valoare(x, m))).size === b.length);
      return { ok, text, acum: `${b.length} ${b.length === 1 ? 'bucată' : 'bucăți'}` };
    }
    case 'varf': {
      const top = Math.max(-1, ...s.map((q) => q[1]));
      const sus = s.filter((q) => q[1] === top);
      const m = inSet(r.cub);
      return { ok: sus.length > 0 && sus.every((q) => m.has(q[3])), text };
    }
    case 'camera':
      return { ok: camera(s, r.inalt || 1) >= (r.min || 1), text };
    case 'pe_sub': {
      const m = masuri(s);
      const n = [...m.coloane.values()].filter((ys) => !ys.includes(0)).length;
      return { ok: n >= (r.min || 1), text, acum: n };
    }
    case 'trepte': {
      const m = masuri(s);
      if (!lin(m) || m.arie !== r.n) return { ok: false, text };
      const pe = m.w >= m.d ? 0 : 1;
      const h = [...m.coloane.entries()].map(([k, ys]) => [Number(k.split(',')[pe]), ys]).sort((a, b) => a[0] - b[0]);
      const plin = h.every(([, ys]) => ys.length === Math.max(...ys) + 1);
      const sir = h.map(([, ys]) => ys.length);
      const vrut = Array.from({ length: r.n }, (_, k) => (k + 1) * r.pas);
      return { ok: plin && (sir.join() === vrut.join() || sir.join() === [...vrut].reverse().join()), text, acum: sir.join(', ') };
    }
    case 'culori':
      return { ok: new Set(s.map((q) => q[3])).size >= r.min, text, acum: new Set(s.map((q) => q[3])).size };
    case 'inconjurat': {
      const are = new Set(s.map(([x, y, z]) => k3(x, y, z)));
      const m = inSet(r.cub);
      const ale = s.filter((q) => m.has(q[3]));
      return { ok: ale.length > 0 && ale.every(([x, y, z]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dz]) => are.has(k3(x + dx, y, z + dz)))), text };
    }
    case 'copie':
      return { ok: laFel(s, r.celule, !!r.orice), text };
    case 'doar': {
      const m = inSet(r.cub);
      return { ok: s.length > 0 && s.every((q) => m.has(q[3])), text };
    }
    case 'pe_straturi': {
      const pe = Array.from({ length: masuri(s).h }, (_, y) => s.filter((q) => q[1] === y).length);
      return { ok: pe.join() === r.n.join(), text, acum: pe.join(', ') };
    }
    case 'dungi':
      return { ok: dungi(s, r.culori), text };
    default:
      return { ok: false, text };
  }
}
/** Toate regulile: lista bifelor. */
export const verifica = (reguli, c) => reguli.map((r) => verificaRegula(r, c));
export const eGata = (reguli, c) => c.length > 0 && verifica(reguli, c).every((r) => r.ok);
export const TIPURI = ['numar', 'inaltime', 'dim', 'arie', 'perimetru', 'forma', 'fractie', 'simetrie', 'bucati', 'varf', 'camera', 'pe_sub', 'trepte', 'culori', 'inconjurat', 'copie', 'doar', 'pe_straturi', 'dungi'];

// ---------- 📜 „Planul meu”: copilul alege regula dintr-o listă (fără text scris) ----------
export const REGULI_PLAN = [
  { id: 'copie', icon: '📜', t: 'La fel ca al meu', sub: 'aceeași formă și aceleași cuburi' },
  { id: 'numar', icon: '🧱', t: 'Tot atâtea cuburi', sub: 'orice formă' },
  { id: 'inaltime', icon: '📏', t: 'La fel de înalt', sub: 'orice formă' },
  { id: 'arie', icon: '🟩', t: 'Aceeași arie', sub: 'umbra de sus are tot atâtea pătrățele' },
  { id: 'perimetru', icon: '🔲', t: 'Același perimetru', sub: 'ocolul umbrei de sus e la fel de lung' },
  { id: 'oglinda', icon: '🪞', t: 'În oglindă, cu tot atâtea cuburi', sub: 'doar dacă planul tău e în oglindă' },
];
export const ICONURI_PLAN = ['🏠', '🗼', '🌉', '🏰', '🐾', '🌸', '🚀', '⭐'];
/** Regulile unui plan, calculate din construcția copilului (null dacă regula nu se potrivește, de ex. „în oglindă”). */
export function reguliPlan(tip, c) {
  const s = normal(c);
  const m = masuri(s);
  if (tip === 'copie') return [{ tip: 'copie', celule: s.map(([x, y, z, v]) => [x, y, z, v]) }];
  if (tip === 'numar') return [{ tip: 'numar', n: m.n }];
  if (tip === 'inaltime') return [{ tip: 'inaltime', n: m.h }];
  if (tip === 'arie') return [{ tip: 'arie', n: m.arie }];
  if (tip === 'perimetru') return [{ tip: 'perimetru', n: m.perimetru }];
  if (tip === 'oglinda') return oglinda(s, 'x') || oglinda(s, 'z') ? [{ tip: 'simetrie' }, { tip: 'numar', n: m.n }] : null;
  return null;
}

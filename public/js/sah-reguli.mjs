// ♟️ Regulile șahului pentru Școala de șah: table de la 4×4 la 8×8, cu toate regulile (șah, mat, pat,
// rocadă, transformare, luarea în trecere). Același fișier e folosit în aplicație și pe server (care verifică
// răspunsurile copilului), ca regulile să fie mereu aceleași.
//
// Poziția: { w, h, b, tura, rocada, ep, faraEp }
//  - b: căsuțele, de jos în sus (rândul 1 primul), de la stânga la dreapta; piesele albe cu litere mari
//    (K regele, Q regina, R turnul, B nebunul, N calul, P pionul), cele negre cu litere mici; null = goală;
//  - tura: 'w' (albul) sau 'b' (negrul); rocada: drepturile rămase („KQkq”); ep: căsuța unde se poate lua
//    în trecere (sau null); faraEp: fără luarea în trecere (la Războiul pionilor, înainte de lecția ei);
//    faraPromo: pionul ajuns pe ultimul rând rămâne pion (înainte de lecția despre transformare).

export const NUME = { K: 'regele', Q: 'regina', R: 'turnul', B: 'nebunul', N: 'calul', P: 'pionul' };
export const VALOARE = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
export const START_8 = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

export const culoare = (p) => (p ? (p === p.toUpperCase() ? 'w' : 'b') : null);
export const tip = (p) => (p ? p.toUpperCase() : null);
const alt = (c) => (c === 'w' ? 'b' : 'w');

/** Poziția din șirul de rânduri (ca la FEN: de sus în jos, cifrele = căsuțe goale). */
export function din(fen, { tura = 'w', rocada = '', ep = null, faraEp = false, faraPromo = false } = {}) {
  const randuri = String(fen).split('/');
  const h = randuri.length;
  let w = null;
  const sus = randuri.map((r) => {
    const rand = [];
    for (const ch of r) {
      if (/\d/.test(ch)) for (let k = 0; k < Number(ch); k++) rand.push(null);
      else if (/^[KQRBNPkqrbnp]$/.test(ch)) rand.push(ch);
      else throw new Error(`Piesă necunoscută: ${ch}`);
    }
    if (w === null) w = rand.length;
    else if (rand.length !== w) throw new Error(`Rândurile nu au aceeași lungime: ${fen}`);
    return rand;
  });
  if (w < 2 || w > 8 || h < 2 || h > 8) throw new Error(`Tabla trebuie să aibă între 2 și 8 rânduri și coloane: ${fen}`);
  const b = new Array(w * h).fill(null);
  sus.forEach((rand, i) => rand.forEach((p, x) => (b[(h - 1 - i) * w + x] = p)));
  const poz = { w, h, b, tura, rocada: w === 8 && h === 8 ? rocada : '', ep: null, faraEp, faraPromo };
  if (ep) poz.ep = idx(poz, ep);
  return poz;
}

/** Șirul de rânduri al poziției (invers lui `din`). */
export function fen(poz) {
  const r = [];
  for (let y = poz.h - 1; y >= 0; y--) {
    let s = '';
    let gol = 0;
    for (let x = 0; x < poz.w; x++) {
      const p = poz.b[y * poz.w + x];
      if (!p) gol++;
      else {
        if (gol) s += gol;
        gol = 0;
        s += p;
      }
    }
    r.push(s + (gol || ''));
  }
  return r.join('/');
}

export const nume = (poz, i) => `${String.fromCharCode(97 + (i % poz.w))}${Math.floor(i / poz.w) + 1}`;
export function idx(poz, s) {
  const m = /^([a-h])([1-8])$/.exec(String(s || ''));
  if (!m) return -1;
  const x = m[1].charCodeAt(0) - 97;
  const y = Number(m[2]) - 1;
  return x < poz.w && y < poz.h ? y * poz.w + x : -1;
}
/** Căsuța e închisă la culoare? (a1 e închisă, ca pe tabla adevărată) */
export const inchisa = (poz, i) => ((i % poz.w) + Math.floor(i / poz.w)) % 2 === 0;
export const copie = (poz) => ({ ...poz, b: poz.b.slice() });

const DREPT = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const CAL = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const DIRECTII = { R: DREPT, B: DIAG, Q: [...DREPT, ...DIAG], K: [...DREPT, ...DIAG], N: CAL };

/** Căsuțele atacate de piesa de pe i (pionul atacă doar pe diagonală). */
function atacuri(poz, i) {
  const p = poz.b[i];
  const t = tip(p);
  const x0 = i % poz.w;
  const y0 = Math.floor(i / poz.w);
  const in_ = (x, y) => x >= 0 && y >= 0 && x < poz.w && y < poz.h;
  const r = [];
  if (t === 'P') {
    const dy = culoare(p) === 'w' ? 1 : -1;
    for (const dx of [-1, 1]) if (in_(x0 + dx, y0 + dy)) r.push((y0 + dy) * poz.w + x0 + dx);
    return r;
  }
  const lung = t === 'R' || t === 'B' || t === 'Q';
  for (const [dx, dy] of DIRECTII[t]) {
    let x = x0 + dx;
    let y = y0 + dy;
    while (in_(x, y)) {
      const j = y * poz.w + x;
      r.push(j);
      if (!lung || poz.b[j]) break;
      x += dx;
      y += dy;
    }
  }
  return r;
}

/** Căsuțele atacate de piesa de pe i. */
export const ataca = (poz, i) => atacuri(poz, i);

/** Căsuța i e atacată de vreo piesă de culoarea `de`? (căutăm pornind de la căsuță, e mult mai repede) */
export function atacata(poz, i, de) {
  const w = poz.w;
  const x0 = i % w;
  const y0 = Math.floor(i / w);
  const in_ = (x, y) => x >= 0 && y >= 0 && x < w && y < poz.h;
  const a = (lit) => (de === 'w' ? lit : lit.toLowerCase());
  const [P, N, B, R, Q, K] = ['P', 'N', 'B', 'R', 'Q', 'K'].map(a);
  // pionul atacă înainte pe diagonală, deci îl căutăm „în spate”
  const py = y0 + (de === 'w' ? -1 : 1);
  for (const dx of [-1, 1]) if (in_(x0 + dx, py) && poz.b[py * w + x0 + dx] === P) return true;
  for (const [dx, dy] of CAL) if (in_(x0 + dx, y0 + dy) && poz.b[(y0 + dy) * w + x0 + dx] === N) return true;
  for (const [dx, dy] of DIRECTII.K) if (in_(x0 + dx, y0 + dy) && poz.b[(y0 + dy) * w + x0 + dx] === K) return true;
  for (const [dirs, lungi] of [[DREPT, [R, Q]], [DIAG, [B, Q]]]) {
    for (const [dx, dy] of dirs) {
      let x = x0 + dx;
      let y = y0 + dy;
      while (in_(x, y)) {
        const p = poz.b[y * w + x];
        if (p) {
          if (lungi.includes(p)) return true;
          break;
        }
        x += dx;
        y += dy;
      }
    }
  }
  return false;
}
export const rege = (poz, c) => poz.b.indexOf(c === 'w' ? 'K' : 'k');
/** Regele culorii c e în șah? (pe tablele fără rege: niciodată) */
export function inSah(poz, c) {
  const k = rege(poz, c);
  return k >= 0 && atacata(poz, k, alt(c));
}

const PROMO = ['Q', 'R', 'B', 'N'];
/** Mutările piesei de pe i, fără să ne uităm dacă propriul rege rămâne în șah. */
function pseudo(poz, i) {
  const p = poz.b[i];
  if (!p) return [];
  const c = culoare(p);
  const t = tip(p);
  const w = poz.w;
  const x0 = i % w;
  const y0 = Math.floor(i / w);
  const m = [];
  const adauga = (la, extra = {}) => {
    const y = Math.floor(la / w);
    if (t === 'P' && !poz.faraPromo && (y === poz.h - 1 || y === 0)) for (const pr of PROMO) m.push({ de: i, la, ia: poz.b[la] || null, promo: pr, ...extra });
    else m.push({ de: i, la, ia: poz.b[la] || null, ...extra });
  };
  if (t === 'P') {
    const dy = c === 'w' ? 1 : -1;
    const y1 = y0 + dy;
    if (y1 >= 0 && y1 < poz.h) {
      const fata = y1 * w + x0;
      if (!poz.b[fata]) {
        adauga(fata);
        const startY = c === 'w' ? 1 : poz.h - 2;
        const y2 = y0 + 2 * dy;
        if (poz.h >= 6 && y0 === startY && y2 >= 0 && y2 < poz.h && !poz.b[y2 * w + x0]) adauga(y2 * w + x0, { dublu: true });
      }
      for (const la of atacuri(poz, i)) {
        if (poz.b[la] && culoare(poz.b[la]) !== c) adauga(la);
        else if (la === poz.ep && !poz.faraEp) m.push({ de: i, la, ia: c === 'w' ? 'p' : 'P', ep: true });
      }
    }
    return m;
  }
  for (const la of atacuri(poz, i)) if (!poz.b[la] || culoare(poz.b[la]) !== c) adauga(la);
  // rocada (doar pe tabla mare, cu regele și turnul pe locurile de start)
  if (t === 'K' && w === 8 && poz.h === 8 && poz.rocada) {
    const y = c === 'w' ? 0 : 7;
    const e = y * 8 + 4;
    if (i === e && !inSah(poz, c)) {
      const turn = c === 'w' ? 'R' : 'r';
      const [mica, mare] = c === 'w' ? ['K', 'Q'] : ['k', 'q'];
      const liber = (...xs) => xs.every((x) => !poz.b[y * 8 + x]);
      const sigur = (...xs) => xs.every((x) => !atacata(poz, y * 8 + x, alt(c)));
      if (poz.rocada.includes(mica) && poz.b[y * 8 + 7] === turn && liber(5, 6) && sigur(5, 6)) m.push({ de: i, la: y * 8 + 6, ia: null, rocada: 'mica' });
      if (poz.rocada.includes(mare) && poz.b[y * 8] === turn && liber(1, 2, 3) && sigur(2, 3)) m.push({ de: i, la: y * 8 + 2, ia: null, rocada: 'mare' });
    }
  }
  return m;
}

/**
 * Face mutarea și întoarce poziția nouă (cea veche rămâne neatinsă).
 * pastreaza: tura rămâne la același jucător (în lecții, când doar copilul mută).
 */
export function muta(poz, m, { pastreaza = false } = {}) {
  const n = copie(poz);
  const p = n.b[m.de];
  const c = culoare(p);
  n.b[m.la] = m.promo ? (c === 'w' ? m.promo : m.promo.toLowerCase()) : p;
  n.b[m.de] = null;
  if (m.ep) n.b[m.la + (c === 'w' ? -n.w : n.w)] = null;
  if (m.rocada) {
    const y = Math.floor(m.de / n.w) * n.w;
    const [dinT, laT] = m.rocada === 'mica' ? [7, 5] : [0, 3];
    n.b[y + laT] = n.b[y + dinT];
    n.b[y + dinT] = null;
  }
  if (n.rocada) {
    const scoate = (lit) => (n.rocada = n.rocada.replace(lit, ''));
    if (p === 'K') scoate('K'), scoate('Q');
    if (p === 'k') scoate('k'), scoate('q');
    for (const [sq, lit] of [[0, 'Q'], [7, 'K'], [56, 'q'], [63, 'k']]) if (m.de === sq || m.la === sq) scoate(lit);
  }
  n.ep = m.dublu && !n.faraEp ? (m.de + m.la) / 2 : null;
  if (!pastreaza) n.tura = alt(poz.tura);
  return n;
}

/** Mutările voie: ale piesei de pe i (sau ale jucătorului la mutare), fără cele care își lasă regele în șah. */
export function legale(poz, i = null, { pastreaza = false } = {}) {
  const c = i === null ? poz.tura : culoare(poz.b[i]);
  const de = i === null ? poz.b.map((p, j) => (p && culoare(p) === c ? j : -1)).filter((j) => j >= 0) : [i];
  const r = [];
  for (const j of de) for (const m of pseudo(poz, j)) if (!inSah(muta(poz, m, { pastreaza }), c)) r.push(m);
  return r;
}

/** Mutarea completă (cu rocada, luarea în trecere…) din „de unde, unde”; null dacă nu e voie. */
export function gaseste(poz, de, la, promo = null, opt = {}) {
  const d = typeof de === 'number' ? de : idx(poz, de);
  const l = typeof la === 'number' ? la : idx(poz, la);
  if (d < 0 || l < 0) return null;
  const toate = legale(poz, d, opt).filter((m) => m.la === l);
  if (!toate.length) return null;
  if (toate[0].promo) return toate.find((m) => m.promo === (promo || 'Q').toUpperCase()) || null;
  return toate[0];
}

/** 'mat' | 'pat' | 'sah' | 'joc', pentru jucătorul la mutare. */
export function stare(poz) {
  const sah = inSah(poz, poz.tura);
  if (!legale(poz).length) return sah ? 'mat' : 'pat';
  return sah ? 'sah' : 'joc';
}

/** Mutarea, în cuvinte simple pentru copii: „turnul de pe a1 pe a4”. */
export function inCuvinte(poz, m) {
  const p = poz.b[m.de];
  return `${NUME[tip(p)]} de pe ${nume(poz, m.de)} pe ${nume(poz, m.la)}`;
}

// ---------------------------------------------------------------- ⚔️ Războiul pionilor
// Doar pionii, pe tabla de 6×6: câștigă cine duce primul un pion pe ultimul rând sau cine ia toți pionii
// celuilalt. Dacă cel la mutare nu mai poate muta, e remiză.
export const RAZBOI_START = '6/pppppp/6/6/PPPPPP/6';
export const razboiStart = () => din(RAZBOI_START, { faraEp: true, faraPromo: true });

/** null (se joacă), 'w' sau 'b' (a câștigat) sau 'remiza'. */
export function razboiGata(poz) {
  // un pion ajuns pe ultimul rând (s-a transformat deja, deci căutăm orice piesă a lui acolo)
  for (let x = 0; x < poz.w; x++) {
    if (culoare(poz.b[(poz.h - 1) * poz.w + x]) === 'w') return 'w';
    if (culoare(poz.b[x]) === 'b') return 'b';
  }
  const albi = poz.b.some((p) => culoare(p) === 'w');
  const negri = poz.b.some((p) => culoare(p) === 'b');
  if (!negri) return 'w';
  if (!albi) return 'b';
  if (!legale(poz).length) return 'remiza';
  return null;
}

/** Kooli alege o mutare la Războiul pionilor (se uită 2 mutări înainte și mai greșește din când în când). */
export function razboiKooli(poz, { greseala = 0.2, rnd = Math.random } = {}) {
  const ale = legale(poz).filter((m) => !m.promo || m.promo === 'Q');
  if (!ale.length) return null;
  const c = poz.tura;
  const scor = (p) => {
    const g = razboiGata(p);
    if (g === c) return 1000;
    if (g && g !== 'remiza') return -1000;
    if (g === 'remiza') return 0;
    let s = 0;
    for (let i = 0; i < p.b.length; i++) {
      const x = p.b[i];
      if (!x) continue;
      const y = Math.floor(i / p.w);
      const inainte = culoare(x) === 'w' ? y : p.h - 1 - y;
      const v = 10 + inainte * inainte;
      s += culoare(x) === c ? v : -v;
    }
    return s;
  };
  const cauta = (p, adanc) => {
    const g = razboiGata(p);
    if (g || adanc === 0) return scor(p);
    const ms = legale(p).filter((m) => !m.promo || m.promo === 'Q');
    if (p.tura === c) return Math.max(...ms.map((m) => cauta(muta(p, m), adanc - 1)));
    return Math.min(...ms.map((m) => cauta(muta(p, m), adanc - 1)));
  };
  // câștigul imediat nu-l ratează niciodată
  const castig = ale.find((m) => razboiGata(muta(poz, m)) === c);
  if (castig) return castig;
  if (rnd() < greseala) return ale[Math.floor(rnd() * ale.length)];
  let cel = -Infinity;
  let bune = [];
  for (const m of ale) {
    const s = cauta(muta(poz, m), 2);
    if (s > cel) (cel = s), (bune = [m]);
    else if (s === cel) bune.push(m);
  }
  return bune[Math.floor(rnd() * bune.length)];
}

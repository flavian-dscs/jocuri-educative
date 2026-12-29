// ♟️ Temele centurilor 6–8 ale Școlii de șah: țintuirea, frigarea, atacul dublu, matul în 2 mutări și finalurile
// (regula pătratului, pionul care aleargă). Același fișier e folosit în aplicație (lecțiile și problemele zilei), pe
// server (care verifică răspunsul copilului) și în scripts/sah-probleme.mjs (care generează și verifică problemele).
import * as R from './sah-reguli.mjs';

const DREPT = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const LINII = { R: DREPT, B: DIAG, Q: [...DREPT, ...DIAG] };
const VAL = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 100 };
const val = (p) => VAL[R.tip(p)] || 0;
const alt = (c) => (c === 'w' ? 'b' : 'w');

/** Primele două piese de pe linia care pleacă din i în direcția (dx, dy): [căsuța1, căsuța2] (-1 = nimic). */
function raza(poz, i, dx, dy) {
  const r = [];
  let x = (i % poz.w) + dx;
  let y = Math.floor(i / poz.w) + dy;
  while (x >= 0 && y >= 0 && x < poz.w && y < poz.h && r.length < 2) {
    const j = y * poz.w + x;
    if (poz.b[j]) r.push(j);
    x += dx;
    y += dy;
  }
  return [r[0] ?? -1, r[1] ?? -1];
}

/** Liniile piesei de pe i (turnul, nebunul, regina), cu primele două piese de pe fiecare: [[a, b], …]. */
function linii(poz, i) {
  const t = R.tip(poz.b[i]);
  return (LINII[t] || []).map(([dx, dy]) => raza(poz, i, dx, dy));
}
const aCuloarei = (poz, j, c) => j >= 0 && R.culoare(poz.b[j]) === c;

/**
 * 📌 Țintuirea: piesele adversarului țintuite de piesa de pe i. Prima piesă de pe linie e a adversarului (nu regele),
 * iar în spatele ei stă regele lui sau o piesă mai valoroasă. Întoarce căsuțele pieselor țintuite.
 */
export function tintuite(poz, i) {
  const c = R.culoare(poz.b[i]);
  const r = [];
  for (const [a, b] of linii(poz, i)) {
    if (!aCuloarei(poz, a, alt(c)) || !aCuloarei(poz, b, alt(c))) continue;
    if (R.tip(poz.b[a]) === 'K') continue;
    if (R.tip(poz.b[b]) === 'K' || val(poz.b[b]) > val(poz.b[a])) r.push(a);
  }
  return r;
}

/**
 * 🍢 Frigarea: în față, regele adversarului sau o piesă mai valoroasă decât cea din spate; în spate, o piesă (nu pion)
 * care rămâne de luat când fuge cea din față. Întoarce perechile [din față, din spate].
 */
export function frigari(poz, i) {
  const c = R.culoare(poz.b[i]);
  const r = [];
  for (const [a, b] of linii(poz, i)) {
    if (!aCuloarei(poz, a, alt(c)) || !aCuloarei(poz, b, alt(c))) continue;
    if (R.tip(poz.b[b]) === 'P' || R.tip(poz.b[b]) === 'K') continue;
    if (val(poz.b[a]) > val(poz.b[b]) && (R.tip(poz.b[a]) === 'K' || val(poz.b[a]) > val(poz.b[i]))) r.push([a, b]);
  }
  return r;
}

/** ⚔️ Atacul dublu (furculița): piesele adversarului atacate de piesa de pe i, fără pioni (regele intră). */
export const atacate = (poz, i) => R.ataca(poz, i).filter((j) => poz.b[j] && R.culoare(poz.b[j]) !== R.culoare(poz.b[i]) && R.tip(poz.b[j]) !== 'P');

/** Piesa de pe i poate fi luată de adversar? */
export const inPriza = (poz, i) => R.atacata(poz, i, alt(R.culoare(poz.b[i])));

// ---------------------------------------------------------------- 🏆 matul în 2 mutări
// Transformările: doar în regină (și pentru apărare), ca să nu fie de 4 ori aceeași mutare.
const mutari = (poz) => R.legale(poz).filter((m) => !m.promo || m.promo === 'Q');
// întâi șahul (repede), abia apoi dacă mai are mutări (mai încet)
const daMat = (poz, m) => {
  const d = R.muta(poz, m);
  return R.inSah(d, d.tura) && !R.legale(d).length;
};
/** Mutările care dau mat imediat (ale celui la mutare). */
export const maturi = (poz) => mutari(poz).filter((m) => daMat(poz, m));
const areMat = (poz) => mutari(poz).some((m) => daMat(poz, m));

/** Răspunsul negrului care strică matul în 2 după prima mutare (null dacă nu există: e o mutare bună). */
export function respingere(poz, m) {
  const d = R.muta(poz, m);
  const rs = mutari(d);
  if (!rs.length) return { pat: !R.inSah(d, d.tura), mat: R.inSah(d, d.tura) };
  for (const r of rs) if (!areMat(R.muta(d, r))) return { mutare: r };
  return null;
}

/** Prima mutare e bună: nu dă mat (nici pat), iar după orice răspuns al negrului urmează mat. */
export const eCheie = (poz, m) => respingere(poz, m) === null;
/** Toate mutările bune (cheile) ale unui mat în 2. */
export const chei = (poz) => mutari(poz).filter((m) => eCheie(poz, m));

/**
 * Cum se apără negrul după cheie (aceeași alegere în aplicație și pe server): răspunsul după care albul are cele mai
 * puține maturi; la egalitate, întâi o luare, apoi prima din listă.
 */
export function aparare(poz) {
  let cel = null;
  let min = Infinity;
  for (const r of mutari(poz)) {
    const n = maturi(R.muta(poz, r)).length - (r.ia ? 0.5 : 0);
    if (n < min) (min = n), (cel = r);
  }
  return cel;
}

// ---------------------------------------------------------------- ♙ finalurile cu pioni
// Regula pătratului, rezolvată exact (cu o căutare mică): albul are doar regele, negrul doar pionul (regele negru e
// departe, deci nu e pe tablă). „Prinde” = regele alb ia pionul sau, imediat, regina nou-apărută.
const cheiePoz = (poz) => `${R.fen(poz)}${poz.tura}`;
function pas(poz) {
  return { ...poz, tura: alt(poz.tura), ep: null };
}

/** După mutarea albului (negrul la mutare): regele alb prinde pionul negru? */
export function prinde(poz, memo = new Map()) {
  const k = cheiePoz(poz);
  if (memo.has(k)) return memo.get(k);
  let r;
  const negre = poz.b.filter((p) => R.culoare(p) === 'b');
  if (!negre.length) r = true;
  else if (negre.some((p) => R.tip(p) !== 'P')) {
    // pionul s-a transformat: îl prinde doar dacă îl ia imediat (dacă e rândul albului)
    r = poz.tura === 'w' && R.legale(poz).some((m) => m.ia && R.tip(m.ia) !== 'P');
  } else if (poz.tura === 'b') {
    const ms = mutari(poz);
    r = ms.length ? ms.every((m) => prinde(R.muta(poz, m), memo)) : prinde(pas(poz), memo);
  } else {
    const ms = R.legale(poz);
    r = ms.some((m) => prinde(R.muta(poz, m), memo));
  }
  memo.set(k, r);
  return r;
}

/**
 * După mutarea albului (negrul la mutare): pionii albi aleargă și regele negru nu-i mai prinde? Albul are doar pioni,
 * negrul doar regele. Câștigă albul dacă îi apare o regină pe care regele negru n-o poate lua imediat.
 */
export function alearga(poz, memo = new Map()) {
  const k = cheiePoz(poz);
  if (memo.has(k)) return memo.get(k);
  let r;
  const regina = poz.b.some((p) => p === 'Q');
  if (poz.tura === 'b') {
    const ms = R.legale(poz);
    if (regina) r = ms.length > 0 && ms.every((m) => !m.ia || R.tip(m.ia) !== 'Q' || alearga(R.muta(poz, m), memo));
    else r = ms.length > 0 && ms.every((m) => alearga(R.muta(poz, m), memo)); // pat = remiză, nu câștig
  } else {
    const ms = mutari(poz);
    r = ms.some((m) => alearga(R.muta(poz, m), memo));
  }
  memo.set(k, r);
  return r;
}

/** Mutarea, scrisă ca în aplicație: { de: 'e2', la: 'e4', promo }. */
export const scrie = (poz, m) => ({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null });

// ---------------------------------------------------------------- ✅ verificarea problemelor
/** Mutarea m (din legale) rezolvă sarcina de tipul `tip` în poziția poz? (la 'mat2': e o primă mutare bună) */
export function accepta(tip, poz, m) {
  const d = R.muta(poz, m);
  switch (tip) {
    case 'sigur':
      return !!m.ia && !R.atacata(d, m.la, 'b');
    case 'furculita':
      return atacate(d, m.la).length >= 2;
    case 'tintuire':
      return tintuite(d, m.la).length > 0 && !inPriza(d, m.la);
    case 'frigare':
      return frigari(d, m.la).length > 0 && !inPriza(d, m.la);
    case 'mat2':
      return eCheie(poz, m);
    case 'prinde':
      return R.tip(poz.b[m.de]) === 'K' && prinde(d);
    case 'alearga':
      return alearga(d);
    default:
      return false;
  }
}

/** Poziția poate fi o problemă: 8×8, cel mult un rege de fiecare, regii nu se ating, pionii nu stau pe primul sau
 * ultimul rând, negrul nu e în șah (mută albul), iar albul are mutări. Întoarce motivul dacă nu e bună. */
export function pozitieGresita(poz) {
  if (poz.w !== 8 || poz.h !== 8) return 'tabla nu e de 8×8';
  for (const c of ['K', 'k']) if (poz.b.filter((p) => p === c).length > 1) return 'doi regi de aceeași culoare';
  const k = R.rege(poz, 'w');
  const kk = R.rege(poz, 'b');
  if (k >= 0 && kk >= 0 && Math.abs((k % 8) - (kk % 8)) <= 1 && Math.abs(Math.floor(k / 8) - Math.floor(kk / 8)) <= 1) return 'regii se ating';
  if (poz.b.some((p, i) => R.tip(p) === 'P' && (i < 8 || i >= 56))) return 'pion pe primul sau pe ultimul rând';
  if (R.inSah(poz, 'b')) return 'negrul e în șah, deși mută albul';
  if (!R.legale(poz).length) return 'albul nu are mutări';
  return null;
}

const cheieMutare = (m) => `${m.de}-${m.la}`;
/**
 * Verifică o problemă { fen, tip }: poziția e corectă, are rezolvare, iar rezolvarea e unică (`max` = câte prime
 * mutări bune sunt voie; la regula pătratului și la finalurile cu regina pot fi mai multe, dar toate merg și cel puțin
 * o mutare e greșită). La matul în 2: niciun mat dintr-o mutare și, după fiecare cheie, orice apărare a negrului
 * lasă un mat. Întoarce { ok, motiv, bune } (bune = mutările acceptate).
 */
export function valideaza({ fen, tip }, { max = 1 } = {}) {
  let poz;
  try {
    poz = R.din(fen);
  } catch (e) {
    return { ok: false, motiv: e.message, bune: [] };
  }
  const motiv = pozitieGresita(poz);
  if (motiv) return { ok: false, motiv, bune: [] };
  if (tip === 'mat2' && areMat(poz)) return { ok: false, motiv: 'are mat dintr-o mutare', bune: [] };
  const toate = mutari(poz);
  const bune = toate.filter((m) => accepta(tip, poz, m));
  const n = new Set(bune.map(cheieMutare)).size;
  if (!n) return { ok: false, motiv: 'nu are rezolvare', bune };
  if (n > max) return { ok: false, motiv: `are ${n} rezolvări`, bune };
  if (n === new Set(toate.map(cheieMutare)).size) return { ok: false, motiv: 'orice mutare e bună', bune };
  if (tip === 'mat2') {
    for (const m of bune) {
      const d = R.muta(poz, m);
      for (const r of mutari(d)) if (!areMat(R.muta(d, r))) return { ok: false, motiv: 'o apărare scapă de mat', bune };
    }
  }
  return { ok: true, motiv: null, bune };
}

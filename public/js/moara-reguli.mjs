// 🎓 Școala jocurilor lui Kooli: ⚪ Moara (țintarul), regulile (aceleași în aplicație și pe server).
// Tabla are 24 de puncte (trei pătrate unul în altul, legate la mijlocul laturilor); fiecare jucător are 9 piese.
//  1. Punerea: pe rând, fiecare pune câte o piesă pe un punct liber, până își pune toate cele 9 piese.
//  2. Mutarea: pe rând, fiecare mută o piesă pe un punct liber vecin (de-a lungul unei linii).
//  3. Săritura: cine a rămas cu 3 piese poate sări cu o piesă pe orice punct liber.
//  Moara = trei piese ale tale în linie. Când faci o moară, scoți o piesă a celuilalt (una care nu e într-o moară,
//  dacă are și altfel de piese). Pierde cine rămâne cu 2 piese sau nu mai poate muta.
//  Egalitate: 50 de mutări la rând fără nicio piesă scoasă (după ce s-au pus toate piesele).
// Punctele (indicii 0–23), pe o tablă de 7 × 7:
//   0-----------1-----------2
//   |   3-------4-------5   |
//   |   |   6---7---8   |   |
//   9---10--11      12--13--14
//   |   |   15--16--17  |   |
//   |   18------19------20  |
//   21----------22----------23
import { NIVELURI, nivelPentru, INSIGNA_NIVEL, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, alege, ceaMaiBuna, hazard } from './tabla-reguli.mjs';

export { NIVELURI, nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'moara', nume: 'Moara', icon: '⚪', scurt: 'Faci rânduri de câte trei și scoți piesele celuilalt.' };
export const MAX_MUTARI = 400;
export const PIESE = 9;
export const FARA_SCOATERE = 50; // egalitate după atâtea mutări fără piesă scoasă

export const LOC = [[0, 0], [3, 0], [6, 0], [1, 1], [3, 1], [5, 1], [2, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [1, 5], [3, 5], [5, 5], [0, 6], [3, 6], [6, 6]];
export const VECINI = [[1, 9], [0, 2, 4], [1, 14], [4, 10], [1, 3, 5, 7], [4, 13], [7, 11], [4, 6, 8], [7, 12], [0, 10, 21], [3, 9, 11, 18], [6, 10, 15], [8, 13, 17], [5, 12, 14, 20], [2, 13, 23], [11, 16], [15, 17, 19], [12, 16], [10, 19], [16, 18, 20, 22], [13, 19], [9, 22], [19, 21, 23], [14, 22]];
export const MORI = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20], [21, 22, 23],
  [0, 9, 21], [3, 10, 18], [6, 11, 15], [1, 4, 7], [16, 19, 22], [8, 12, 17], [5, 13, 20], [2, 14, 23]];
const MORI_PUNCT = LOC.map((_, i) => MORI.filter((m) => m.includes(i)));

export const optiuni = (o) => optiuniTabla(o);

export function nou(seed, o) {
  const op = optiuni(o);
  return { ...stareNoua(seed, op), joc: 'moara', tabla: Array(24).fill(null), inMana: [PIESE, PIESE], scoase: [0, 0], faraScoatere: 0 };
}
export const copie = (st) => ({ ...st, tabla: st.tabla.slice(), inMana: st.inMana.slice(), scoase: st.scoase.slice() });

export const peTabla = (st, i) => st.tabla.filter((x) => x === i).length;
export const piese = (st, i) => peTabla(st, i) + st.inMana[i];
/** Ce face jucătorul acum: 'pune' (mai are piese în mână), 'muta' sau 'sare' (a rămas cu 3 piese). */
export const faza = (st, i = st.rand) => (st.inMana[i] > 0 ? 'pune' : peTabla(st, i) === 3 ? 'sare' : 'muta');
/** Piesa de pe punctul `p` e într-o moară? */
export const inMoara = (tabla, p) => tabla[p] != null && MORI_PUNCT[p].some((m) => m.every((x) => tabla[x] === tabla[p]));
/** Ce piese ale lui `al` se pot scoate: cele care nu sunt în moară (dacă toate sunt, oricare). */
export function deScos(tabla, al) {
  const ale = tabla.map((x, k) => (x === al ? k : -1)).filter((k) => k >= 0);
  const libere = ale.filter((k) => !inMoara(tabla, k));
  return libere.length ? libere : ale;
}
/** Unde poate merge piesa de pe `de` (pentru jucătorul la rând). */
export function destinatii(st, de) {
  if (st.tabla[de] !== st.rand) return [];
  const f = faza(st);
  if (f === 'pune') return [];
  return (f === 'sare' ? LOC.map((_, k) => k) : VECINI[de]).filter((k) => st.tabla[k] == null);
}
/** Mutarea face o moară nouă? (tabla după mutare) */
const faceMoara = (tabla, la) => inMoara(tabla, la);

/** Mutările de bază, fără piesa scoasă: { t: 'pune', la } sau { t: 'muta', de, la }. */
export function pasi(st, i = st.rand) {
  if (st.inMana[i] > 0) return st.tabla.map((x, k) => (x == null ? { t: 'pune', la: k } : null)).filter(Boolean);
  const s = st.rand === i ? st : { ...st, rand: i };
  const v = [];
  st.tabla.forEach((x, de) => {
    if (x === i) for (const la of destinatii(s, de)) v.push({ t: 'muta', de, la });
  });
  return v;
}
/** Tabla după mutarea de bază (fără scoatere). */
function dupa(tabla, m, i) {
  const t = tabla.slice();
  if (m.t === 'muta') t[m.de] = null;
  t[m.la] = i;
  return t;
}
/** Mutarea de bază face moară? */
export const eMoara = (st, m) => faceMoara(dupa(st.tabla, m, st.rand), m.la);

/** Toate mutările întregi ale jucătorului la rând (cu piesa scoasă, când face moară). */
export function legale(st) {
  if (st.gata) return [];
  const i = st.rand;
  const v = [];
  for (const m of pasi(st, i)) {
    const t = dupa(st.tabla, m, i);
    if (faceMoara(t, m.la)) for (const scoate of deScos(t, altul(i))) v.push({ ...m, scoate });
    else v.push(m);
  }
  return v;
}

/** O mutare a jucătorului la rând: { t: 'pune', la, scoate? } | { t: 'muta', de, la, scoate? }. */
export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object') throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const i = st.rand;
  const el = altul(i);
  const la = Number(m.la);
  if (!Number.isInteger(la) || la < 0 || la > 23 || st.tabla[la] != null) throw new Error('Punctul nu e liber.');
  // întâi verificăm toată mutarea, apoi o facem (o mutare greșită nu schimbă nimic)
  let de = null;
  if (st.inMana[i] > 0) {
    if (m.t !== 'pune') throw new Error('Întâi îți pui toate piesele.');
  } else {
    de = Number(m.de);
    if (m.t !== 'muta' || !Number.isInteger(de) || !destinatii(st, de).includes(la)) throw new Error('Piesa nu poate merge acolo.');
  }
  const t = dupa(st.tabla, m.t === 'muta' ? { t: 'muta', de, la } : { t: 'pune', la }, i);
  const moara = faceMoara(t, la);
  const s = Number(m.scoate);
  if (moara && !deScos(t, el).includes(s)) throw new Error('Alege o piesă a celuilalt de scos.');
  if (!moara && m.scoate != null) throw new Error('Scoți o piesă doar când faci o moară.');
  st.mutari++;
  st.tabla = t;
  if (m.t === 'pune') st.inMana[i]--;
  let scoasa = null;
  if (moara) {
    st.tabla[s] = null;
    st.scoase[i]++;
    scoasa = s;
    st.faraScoatere = 0;
  } else if (!st.inMana[0] && !st.inMana[1]) st.faraScoatere++;
  st.ultima = { t: m.t, i, de, la, scoate: scoasa };
  st.rand = el;
  if (piese(st, el) < 3) return termina(st, i);
  if (!pasi(st, el).length) return termina(st, i); // celălalt nu mai poate muta
  if (st.faraScoatere >= FARA_SCOATERE) return termina(st, null);
  if (st.mutari >= MAX_MUTARI) return termina(st, null); // partida foarte lungă: remiză, nu eroare
  return st;
}

/** Câte „aproape mori” are `i`: două piese ale lui în linie și al treilea punct liber. */
function aproape(tabla, i) {
  let n = 0;
  for (const m of MORI) {
    const a = m.filter((x) => tabla[x] === i).length;
    if (a === 2 && m.some((x) => tabla[x] == null)) n++;
  }
  return n;
}
/** Cât de bine îi merge lui `eu` (pentru Kooli isteț). */
export function evalua(st, eu) {
  const el = altul(eu);
  const mob = (i) => (st.inMana[i] > 0 ? 0 : pasi(st, i).length);
  return 40 * (piese(st, eu) - piese(st, el)) + 5 * (aproape(st.tabla, eu) - aproape(st.tabla, el)) + 2 * (mob(eu) - mob(el))
    + 3 * (MORI.filter((m) => m.every((x) => st.tabla[x] === eu)).length - MORI.filter((m) => m.every((x) => st.tabla[x] === el)).length);
}

/** Mutarea lui Kooli. Ușor: de cele mai multe ori la întâmplare (face moara doar uneori). Mediu: face moara când poate,
 *  îl oprește pe celălalt când are două în linie. Isteț: se gândește 3 mutări înainte. */
export function ai(st, nivel = st.nivel) {
  const opt = legale(st);
  if (!opt.length) return null;
  const tip = NIVELURI[nivel].ai;
  if (tip === 'istet') return ceaMaiBuna({ legale, muta, copie }, st, 3, evalua, 1);
  const mori = opt.filter((m) => m.scoate != null);
  if (tip === 'usor') {
    if (mori.length && hazard(st.seed, st.mutari, 7) < 0.5) return alege(st, mori);
    return alege(st, opt);
  }
  if (mori.length) return alege(st, mori);
  return ceaMaiBuna({ legale, muta, copie }, st, 2, evalua, 3);
}

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

// 🎓 Școala jocurilor lui Kooli: 🔴 Damele, regulile (aceleași în aplicație și pe server).
// Am ales pentru copii regulile simple, pe tabla de 8 × 8 (cum se joacă de obicei acasă):
//  - fiecare are 12 piese, pe căsuțele închise din primele trei rânduri; albul (copilul, jos) începe;
//  - piesa simplă merge un pas în diagonală, înainte, pe o căsuță liberă;
//  - săritura: dacă în diagonală, lângă piesa ta, e o piesă a celuilalt și în spatele ei e liber, sari peste ea și o scoți;
//    piesa simplă sare doar înainte; săritura e OBLIGATORIE, iar dacă după o săritură poți sări din nou, sari mai departe
//    (în lanț); nu e obligatoriu să alegi lanțul cel mai lung;
//  - piesa care ajunge pe ultimul rând devine damă (👑) și mutarea se oprește acolo; dama merge și sare câte o căsuță,
//    în toate cele patru diagonale (nu „zboară” pe toată diagonala, ca să fie ușor de urmărit);
//  - câștigă cine ia toate piesele celuilalt sau îl lasă fără nicio mutare; egalitate după 60 de mutări fără nicio săritură.
// Căsuțele: r·8 + c (rândul 0 e sus, la Kooli). Pe o căsuță: null, 0 (piesă albă), 1 (piesă neagră), 2 (damă albă), 3 (damă neagră).
// O mutare: { p: [de unde, …, unde ajunge] } (la sărituri, fiecare căsuță unde aterizează piesa).
import { NIVELURI, nivelPentru, INSIGNA_NIVEL, optiuni as optiuniTabla, stareNoua, altul, termina, rejoacaJoc, alege, ceaMaiBuna } from './tabla-reguli.mjs';

export { NIVELURI, nivelPentru, INSIGNA_NIVEL };
export const INFO = { id: 'dame', nume: 'Damele', icon: '🔴', scurt: 'Sari peste piesele celuilalt și fă-ți dame.' };
export const MAX_MUTARI = 300;
export const FARA_SARITURA = 60;
export const optiuni = (o) => optiuniTabla(o);
export const neagra = (r, c) => (r + c) % 2 === 1;
export const alCui = (x) => (x == null ? null : x % 2);
export const eDama = (x) => x != null && x >= 2;

export function nou(seed, o) {
  const op = optiuni(o);
  const t = Array(64).fill(null);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (neagra(r, c)) t[r * 8 + c] = r < 3 ? 1 : r > 4 ? 0 : null;
  return { ...stareNoua(seed, op), joc: 'dame', t, luate: [0, 0], faraSaritura: 0 };
}
export const copie = (st) => ({ ...st, t: st.t.slice(), luate: st.luate.slice() });
const DIR = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const directii = (x) => (eDama(x) ? DIR : alCui(x) === 0 ? DIR.slice(0, 2) : DIR.slice(2));
const pe = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

/** Săriturile (lanțurile întregi) ale piesei de pe `de`. */
function sarituri(t, de) {
  const x = t[de];
  const eu = alCui(x);
  const rez = [];
  const cauta = (sq, drum, luate) => {
    const r = Math.floor(sq / 8);
    const c = sq % 8;
    let maiDeparte = false;
    for (const [dr, dc] of directii(x)) {
      const r1 = r + dr;
      const c1 = c + dc;
      const r2 = r + 2 * dr;
      const c2 = c + 2 * dc;
      if (!pe(r2, c2)) continue;
      const peste = r1 * 8 + c1;
      const la = r2 * 8 + c2;
      if (alCui(t[peste]) !== altul(eu) || luate.includes(peste)) continue;
      if (t[la] != null && la !== de) continue;
      maiDeparte = true;
      const devineDama = !eDama(x) && (eu === 0 ? r2 === 0 : r2 === 7);
      if (devineDama) rez.push({ p: [...drum, la], luate: [...luate, peste] }); // mutarea se oprește când devine damă
      else cauta(la, [...drum, la], [...luate, peste]);
    }
    if (!maiDeparte && drum.length > 1) rez.push({ p: drum, luate });
  };
  cauta(de, [de], []);
  return rez;
}
/** Pașii simpli ai piesei de pe `de`. */
function pasi(t, de) {
  const r = Math.floor(de / 8);
  const c = de % 8;
  return directii(t[de]).map(([dr, dc]) => [r + dr, c + dc]).filter(([a, b]) => pe(a, b) && t[a * 8 + b] == null).map(([a, b]) => ({ p: [de, a * 8 + b], luate: [] }));
}
/** Toate mutările jucătorului `i` (cu săriturile obligatorii), cu piesele luate: [{ p, luate }]. */
export function mutariCu(t, i) {
  const s = [];
  const simple = [];
  t.forEach((x, k) => {
    if (alCui(x) !== i) return;
    s.push(...sarituri(t, k));
    if (!s.length) simple.push(...pasi(t, k));
  });
  return s.length ? s : simple;
}
export const legale = (st) => (st.gata ? [] : mutariCu(st.t, st.rand).map((m) => ({ p: m.p })));
export const trebuieSaSara = (st) => mutariCu(st.t, st.rand).some((m) => m.luate.length > 0);

export function muta(st, m, simulare = false) {
  if (st.gata) throw new Error('Partida s-a terminat.');
  if (!m || typeof m !== 'object' || !Array.isArray(m.p) || m.p.length < 2 || m.p.length > 13) throw new Error('Mutare nepermisă.');
  if (st.mutari >= MAX_MUTARI && !simulare) throw new Error('Partida e prea lungă.');
  const i = st.rand;
  const p = m.p.map(Number);
  const gasit = mutariCu(st.t, i).find((x) => x.p.length === p.length && x.p.every((v, k) => v === p[k]));
  if (!gasit) throw new Error(trebuieSaSara(st) ? 'Trebuie să sari.' : 'Piesa nu poate merge acolo.');
  st.mutari++;
  const de = p[0];
  const la = p[p.length - 1];
  let x = st.t[de];
  st.t[de] = null;
  for (const k of gasit.luate) st.t[k] = null;
  const r = Math.floor(la / 8);
  const dama = !eDama(x) && (i === 0 ? r === 0 : r === 7);
  if (dama) x += 2;
  st.t[la] = x;
  st.luate[i] += gasit.luate.length;
  st.faraSaritura = gasit.luate.length ? 0 : st.faraSaritura + 1;
  st.ultima = { i, p, luate: gasit.luate, dama };
  st.rand = altul(i);
  if (!mutariCu(st.t, st.rand).length) return termina(st, i); // celălalt nu mai are piese sau mutări
  if (st.faraSaritura >= FARA_SARITURA) return termina(st, null);
  if (st.mutari >= MAX_MUTARI) return termina(st, null); // partida foarte lungă: remiză, nu eroare
  return st;
}

/** Cât de bine îi merge lui `eu`: piesele (dama valorează mai mult), cât au înaintat piesele simple, mijlocul tablei. */
export function evalua(st, eu) {
  let v = 0;
  st.t.forEach((x, k) => {
    if (x == null) return;
    const r = Math.floor(k / 8);
    const c = k % 8;
    const al = alCui(x);
    let w = eDama(x) ? 17 : 10 + (al === 0 ? 7 - r : r) * 0.5;
    if (c >= 2 && c <= 5 && r >= 2 && r <= 5) w += 0.5;
    if (!eDama(x) && (al === 0 ? r === 7 : r === 0)) w += 1; // păzește rândul din spate
    v += al === eu ? w : -w;
  });
  return v;
}

/** Mutarea lui Kooli. Ușor: la întâmplare (săritura e oricum obligatorie). Mediu: se gândește 2 mutări înainte.
 *  Isteț: se gândește 4 mutări înainte. */
export function ai(st, nivel = st.nivel) {
  const opt = legale(st);
  if (!opt.length) return null;
  const tip = NIVELURI[nivel].ai;
  const J = { legale, muta, copie };
  if (tip === 'usor') return alege(st, opt);
  if (tip === 'mediu') return ceaMaiBuna(J, st, 2, evalua, 2);
  return ceaMaiBuna(J, st, 4, evalua, 0.5);
}

export const rejoaca = (seed, o, mutari) => rejoacaJoc({ nou, muta, ai, MAX_MUTARI }, seed, o, mutari);

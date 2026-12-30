// 🎭 Teatrul lui Kooli: formele gurii (vizeme) și sincronizarea buzelor. Modul pur (fără DOM), testat în test/teatru.test.js.
//
// Cele 7 forme ale gurii când vorbește + gura închisă (docs/teatru.md, „Tabelul vizemelor”):
//   X închisă (repaus; forma ei urmează emoția: zâmbet, buze strânse, tristă…)
//   A  a, ă, h                        gura larg deschisă
//   E  e, i, î, â, s, ș, z, ț, j, ce/ci, ge/gi   deschisă lat, se văd dinții
//   O  o                              rotundă
//   U  u, w                           mică, țuguiată
//   M  m, b, p                        buzele lipite (apăsate)
//   F  f, v                           buza de jos sub dinți
//   L  l, n, t, d, r, c/k/g (tare), q, x   deschisă puțin, limba sus
//
// REGULA (docs/desene-animate.md §8): gura se mișcă DOAR la personajul care are replica de acum. `guriLa` e singurul loc
// care hotărăște gura fiecărei păpuși la fiecare cadru; desenul nu primește gura din altă parte.

export const VIZEME = ['X', 'A', 'E', 'O', 'U', 'M', 'F', 'L'];
export const CPS = 13; // caractere pe secundă, vorbit (cu tot cu spații)
export const CPS_CANTAT = 8; // cântat: mai rar
const PAUZE = { ',': 0.22, ';': 0.3, ':': 0.3, '.': 0.45, '!': 0.45, '?': 0.45, '…': 0.6, '—': 0.25, '–': 0.25, '/': 0.4 };
const VOCALE = new Set('aăâeiîou');
const MIN_FORMA = 0.06; // o formă stă cel puțin 60 ms (§7.3)

const lit = (c) => /\p{L}/u.test(c || '');

/** Forma gurii pentru litera de la poziția i (cu regulile mici ale românei: ce/ci, ge/gi, ch/gh, h după c/g). */
export function vizemaLitera(text, i) {
  const c = (text[i] || '').toLowerCase();
  const urm = (text[i + 1] || '').toLowerCase();
  const prec = (text[i - 1] || '').toLowerCase();
  if (!lit(c)) return null;
  if (c === 'a' || c === 'ă') return 'A';
  if (c === 'e' || c === 'i' || c === 'î' || c === 'â' || c === 'y') return 'E';
  if (c === 'o') return 'O';
  if (c === 'u' || c === 'w') return 'U';
  if (c === 'm' || c === 'b' || c === 'p') return 'M';
  if (c === 'f' || c === 'v') return 'F';
  if (c === 's' || c === 'ș' || c === 'ş' || c === 'z' || c === 'ț' || c === 'ţ' || c === 'j') return 'E';
  if (c === 'c' || c === 'g') return urm === 'e' || urm === 'i' ? 'E' : 'L'; // „ce/ci”, „ge/gi” se rostesc moale
  if (c === 'h') return prec === 'c' || prec === 'g' ? '' : 'A'; // „ch/gh”: h nu se aude (forma rămâne a lui c/g)
  if ('lntdrkqx'.includes(c)) return 'L';
  return 'E'; // alte litere (străine): o gură potrivit deschisă
}

/** Lipește formele prea scurte de vecina lor și unește formele la fel, una după alta. */
export function netezeste(pista, min = MIN_FORMA) {
  const out = [];
  for (const s of pista) {
    if (s.t1 - s.t0 <= 0) continue;
    const ult = out[out.length - 1];
    if (ult && ult.v === s.v && Math.abs(ult.t1 - s.t0) < 1e-6) ult.t1 = s.t1;
    else if (ult && s.t1 - s.t0 < min) ult.t1 = s.t1; // prea scurtă: o înghite cea dinainte
    else out.push({ t0: s.t0, t1: s.t1, v: s.v });
  }
  // prima formă prea scurtă: o lipim de următoarea
  if (out.length > 1 && out[0].t1 - out[0].t0 < min) { out[1].t0 = out[0].t0; out.shift(); }
  return out;
}

/**
 * Pista gurii din text, fără înregistrare (modul „după text”): literele primesc timp după greutate (vocalele mai lungi),
 * cam 13 caractere pe secundă, cu pauze la semnele de punctuație; între cuvinte gura se închide (X).
 * Întoarce { pista: [{t0,t1,v}], cuvinte: [{t0,t1,i0,i1}], durata }.
 */
export function pistaDinText(text, { cps = CPS, inceput = 0.12, coada = 0.2 } = {}) {
  const t = String(text || '');
  const greutate = (c, i) => (VOCALE.has(c.toLowerCase()) ? 1.25 : lit(c) ? (vizemaLitera(t, i) === '' ? 0 : 0.85) : c === ' ' ? 0.7 : 0);
  // timpul de vorbit: toate caracterele, cu spațiile; se împarte după greutăți
  const numarate = [...t].filter((c) => lit(c) || c === ' ').length;
  const suma = [...t].reduce((s, c, i) => s + greutate(c, i), 0) || 1;
  const unitate = numarate / cps / suma;
  const pista = [];
  const cuvinte = [];
  let tt = inceput;
  let cuv = null;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (lit(c) || (cuv && /['’-]/.test(c) && lit(t[i + 1]))) {
      if (!cuv) cuv = { t0: tt, i0: i };
      const v = lit(c) ? vizemaLitera(t, i) : '';
      const d = lit(c) ? greutate(c, i) * unitate : 0.02;
      if (v === '') { if (pista.length) pista[pista.length - 1].t1 += d; else pista.push({ t0: tt, t1: tt + d, v: 'L' }); }
      else pista.push({ t0: tt, t1: tt + d, v });
      tt += d;
      continue;
    }
    if (cuv) { cuvinte.push({ ...cuv, t1: tt, i1: i }); cuv = null; }
    let d = c === ' ' ? greutate(c, i) * unitate : 0;
    if (PAUZE[c] != null && i < t.length - 1) d += PAUZE[c];
    if (c === '.' && t[i + 1] === '.') continue; // „...”: o singură pauză
    if (d > 0) { pista.push({ t0: tt, t1: tt + d, v: 'X' }); tt += d; }
  }
  if (cuv) cuvinte.push({ ...cuv, t1: tt, i1: t.length });
  return { pista: netezeste(pista), cuvinte, durata: tt + coada };
}

/**
 * Pista din momentele literelor date de ElevenLabs („with timestamps”: alignment = { characters,
 * character_start_times_seconds, character_end_times_seconds }), salvate lângă fișierul audio.
 */
export function pistaDinAliniere(al) {
  const ch = al?.characters || [];
  const t0 = al?.character_start_times_seconds || [];
  const t1 = al?.character_end_times_seconds || [];
  const text = ch.join('');
  const pista = [];
  const cuvinte = [];
  let cuv = null;
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (lit(c)) {
      if (!cuv) cuv = { t0: t0[i], i0: i };
      const v = vizemaLitera(text, i);
      if (v === '') { if (pista.length) pista[pista.length - 1].t1 = t1[i]; }
      else pista.push({ t0: t0[i], t1: t1[i], v });
    } else {
      if (cuv) { cuvinte.push({ ...cuv, t1: t0[i], i1: i }); cuv = null; }
      pista.push({ t0: t0[i], t1: t1[i], v: 'X' });
    }
  }
  if (cuv) cuvinte.push({ ...cuv, t1: t1[ch.length - 1], i1: ch.length });
  return { pista: netezeste(pista), cuvinte, durata: t1[ch.length - 1] || 0 };
}

/**
 * Pista din amplitudinea sunetului (când există fișierul, dar nu și momentele literelor): niveluri RMS, câte unul la
 * fiecare `pas` secunde. Liniște → X, încet → M, mediu → E, tare → A (fără sunet nu se deschide niciodată gura).
 */
export function pistaDinAmplitudine(niveluri, pas = 1 / 60) {
  const max = Math.max(1e-6, ...niveluri);
  const pista = niveluri.map((n, i) => {
    const x = n / max;
    const v = x < 0.12 ? 'X' : x < 0.3 ? 'M' : x < 0.6 ? 'E' : 'A';
    return { t0: i * pas, t1: (i + 1) * pas, v };
  });
  return { pista: netezeste(pista, 0.08), cuvinte: [], durata: niveluri.length * pas };
}

/** Forma gurii la momentul t (secunde de la începutul replicii). În afara pistei: X. */
export function vizemaLa(pista, t) {
  if (!pista?.length || t < pista[0].t0 || t >= pista[pista.length - 1].t1) return 'X';
  let a = 0;
  let b = pista.length - 1;
  while (a < b) {
    const m = (a + b + 1) >> 1;
    if (pista[m].t0 <= t) a = m;
    else b = m - 1;
  }
  return t < pista[a].t1 ? pista[a].v : 'X';
}

/**
 * 🔒 Regula unui singur vorbitor. Pentru fiecare păpușă de pe scenă, forma gurii la momentul t:
 *  - doar `replica.cine` (vorbitorul replicii de acum) primește forma din pista lui;
 *  - toate celelalte păpuși sunt forțate la X (gura închisă), orice ar scrie în scenă.
 * peScena: lista personajelor de pe scenă; replica: { cine, pista } sau null; t: secunde de la începutul replicii.
 */
export function guriLa(peScena, replica, t) {
  const guri = {};
  for (const p of peScena) guri[p] = 'X';
  if (replica && replica.cine && Object.hasOwn(guri, replica.cine)) guri[replica.cine] = vizemaLa(replica.pista, t);
  return guri;
}

/** Cuvântul rostit la momentul t (pentru subtitrarea care colorează cuvântul, la 6–8 ani): indexul lui sau -1. */
export function cuvantLa(cuvinte, t) {
  for (let i = 0; i < (cuvinte || []).length; i++) if (t >= cuvinte[i].t0 && t < cuvinte[i].t1 + 0.05) return i;
  return -1;
}

// ⚡ Motorul „Scânteia”: inventarul și rețetele (cod pur, la fel pe telefon și pe server).
// Inventarul: { cheie: câte }. O rețetă: { id, din: { cheie: câte }, da: { cheie: câte }, afla?: ce trebuie să fi aflat
// copilul înainte (un mini-experiment, o explicație), unealta?: unde se face (de ex. „banc”) }.
// Rețetele nu se deblochează cu bani: se deblochează înțelegând (pasul „observă” din misiune pune `afla`).

export const MAX_STIVA = 999;

export class Inventar {
  constructor(o = {}) {
    this.o = {};
    for (const [k, n] of Object.entries(o || {})) if (Number.isInteger(n) && n > 0) this.o[k] = Math.min(MAX_STIVA, n);
  }
  are(k, n = 1) {
    return (this.o[k] || 0) >= n;
  }
  cate(k) {
    return this.o[k] || 0;
  }
  pune(k, n = 1) {
    if (!k || !(n > 0)) return;
    this.o[k] = Math.min(MAX_STIVA, (this.o[k] || 0) + n);
  }
  ia(k, n = 1) {
    if (!this.are(k, n)) return false;
    this.o[k] -= n;
    if (!this.o[k]) delete this.o[k];
    return true;
  }
  /** Obiectele, în ordinea în care au intrat. */
  lista() {
    return Object.entries(this.o).filter(([, n]) => n > 0);
  }
  json() {
    return { ...this.o };
  }
}

/** Poate copilul face rețeta acum? { ok, lipsa: { cheie: câte }, neaflat } */
export function poateFace(inv, r, aflate = new Set()) {
  const lipsa = {};
  for (const [k, n] of Object.entries(r.din || {})) if (inv.cate(k) < n) lipsa[k] = n - inv.cate(k);
  const neaflat = !!r.afla && !aflate.has(r.afla);
  return { ok: !Object.keys(lipsa).length && !neaflat, lipsa, neaflat };
}
/** Face rețeta o dată: ia ce trebuie și pune ce iese. Întoarce true dacă a mers. */
export function fa(inv, r, aflate = new Set()) {
  if (!poateFace(inv, r, aflate).ok) return false;
  for (const [k, n] of Object.entries(r.din || {})) inv.ia(k, n);
  for (const [k, n] of Object.entries(r.da || {})) inv.pune(k, n);
  return true;
}
/** De câte ori se poate face rețeta cu ce are copilul. */
export function deCateOri(inv, r) {
  return Math.min(...Object.entries(r.din || {}).map(([k, n]) => Math.floor(inv.cate(k) / n)));
}

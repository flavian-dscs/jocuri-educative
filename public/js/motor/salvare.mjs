// ⚡ Motorul „Scânteia”: salvarea și reluarea.
//  - întâi pe telefon (IndexedDB, baza „scanteia”), apoi pe server: doar bucățile schimbate de la ultima salvare (delta),
//    la 20 de secunde, când copilul iese și când fila se ascunde;
//  - fără internet: rămâne în IndexedDB cu semnul „netrimis” și pleacă la următoarea deschidere (sau când revine
//    internetul); dacă serverul are între timp o versiune mai nouă (alt telefon), câștigă serverul;
//  - premiile nu se dau din salvare: doar serverul le dă, după verificare (server/tinutul.js).

const DB = 'scanteia';
const MAGAZIE = 'lumi';
let deschisa = null;
function baza() {
  if (deschisa) return deschisa;
  deschisa = new Promise((gata, nu) => {
    if (!globalThis.indexedDB) return nu(new Error('fără IndexedDB'));
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(MAGAZIE);
    r.onsuccess = () => gata(r.result);
    r.onerror = () => nu(r.error);
  }).catch(() => null);
  return deschisa;
}
async function op(fel, ...a) {
  const db = await baza();
  if (!db) return null;
  return new Promise((gata) => {
    const t = db.transaction(MAGAZIE, fel === 'get' ? 'readonly' : 'readwrite');
    const r = t.objectStore(MAGAZIE)[fel](...a);
    r.onsuccess = () => gata(r.result ?? null);
    r.onerror = () => gata(null);
  });
}

export class Salvare {
  /**
   * @param o { cheie (copil:joc), trimite(delta) → Promise<{ versiune }>, laStare(text) }
   */
  constructor(o) {
    this.o = o;
    this.versiune = 0;
    this.trimitere = null;
  }
  citesteLocal() {
    return op('get', this.o.cheie);
  }
  scrieLocal(rec) {
    return op('put', rec, this.o.cheie);
  }
  stergeLocal() {
    return op('delete', this.o.cheie);
  }
  /**
   * Alege de unde pornește lumea: serverul sau ce a rămas netrimis pe telefon (doar dacă pornea de la aceeași versiune).
   * Întoarce { bucati, stare, deTrimis: Set(chei) | null }.
   */
  async alege(server) {
    this.versiune = server.lume.versiune;
    const loc = await this.citesteLocal().catch(() => null);
    if (loc?.netrimis && loc.versiune === server.lume.versiune && Array.isArray(loc.bucati)) {
      return { bucati: loc.bucati, stare: loc.stare, deTrimis: new Set(loc.bucati.map((b) => `${b.cx},${b.cy},${b.cz}`)), local: true };
    }
    return { bucati: server.bucati, stare: server.stare, deTrimis: null, local: false };
  }
  /**
   * Salvează: tot ce e diferit de lumea generată în IndexedDB, apoi delta la server.
   * tot: bucățile diferite de lumea generată; delta: cele schimbate de la ultima salvare. Întoarce true dacă a ajuns la server.
   */
  async salveaza({ tot, delta, stare }) {
    if (this.trimitere) await this.trimitere.catch(() => {});
    await this.scrieLocal({ bucati: tot, stare, versiune: this.versiune, netrimis: true, t: Date.now() }).catch(() => {});
    this.o.laStare?.('💾 …');
    this.trimitere = this.o.trimite({ bucati: delta, stare });
    try {
      const r = await this.trimitere;
      this.versiune = r.versiune;
      await this.scrieLocal({ bucati: tot, stare, versiune: this.versiune, netrimis: false, t: Date.now() }).catch(() => {});
      this.o.laStare?.('✓ Salvat');
      return true;
    } catch (e) {
      this.o.laStare?.(e?.status ? '⚠️ Nu s-a salvat' : '📴 Salvat pe telefon');
      if (e?.status && e.status < 500) throw e;
      return false;
    } finally {
      this.trimitere = null;
    }
  }
}

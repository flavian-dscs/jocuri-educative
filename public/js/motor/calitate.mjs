// ⚡ Motorul „Scânteia”: nivelul de calitate al aparatului (scăzut / mediu / bun), ca jocul să meargă cu 30 de cadre pe
// secundă și pe telefoanele ieftine (docs/analiza-performanta.md, bugetul din docs/motor-scanteia.md).
//  - la pornire: o estimare după memorie, procesoare și ecran (fără să desenăm nimic);
//  - în primele 3 secunde de joc: cadrele pe secundă măsurate; sub 24 coborâm un nivel (o singură dată pe nivel);
//  - alegerea se ține minte pe aparat (cheia je:motor-calitate), ca a doua oară să pornească direct bine.

export const NIVELURI = {
  scazut: { nume: 'scăzut', pixeli: 1, vedere: 3, ceata: [22, 44], antialias: false, umbre: false, animatii: 0.5 },
  mediu: { nume: 'mediu', pixeli: 1.25, vedere: 4, ceata: [30, 60], antialias: false, umbre: false, animatii: 1 },
  bun: { nume: 'bun', pixeli: 1.5, vedere: 5, ceata: [40, 80], antialias: true, umbre: false, animatii: 1 },
};
const ORDINE = ['scazut', 'mediu', 'bun'];
const CHEIE = 'je:motor-calitate';

/** Estimarea de la pornire (fără măsurători). */
export function estimeaza(nav = globalThis.navigator, ecran = globalThis.screen) {
  try {
    const salvat = globalThis.localStorage?.getItem(CHEIE);
    if (NIVELURI[salvat]) return salvat;
  } catch { /* fără stocare */ }
  const mem = nav?.deviceMemory || 4;
  const cpu = nav?.hardwareConcurrency || 4;
  const pixeli = (ecran?.width || 1280) * (ecran?.height || 720) * Math.min(globalThis.devicePixelRatio || 1, 3) ** 2;
  if (mem <= 2 || cpu <= 4) return 'scazut';
  if (mem <= 4 || pixeli > 4e6) return 'mediu';
  return 'bun';
}

export class Calitate {
  constructor(laSchimbare) {
    this.cheie = estimeaza();
    this.laSchimbare = laSchimbare;
    this.masurat = [];
    this.inceput = null;
  }
  get n() {
    return NIVELURI[this.cheie];
  }
  /** Raportul de pixeli: plafonat la 1 (scăzut) / 1,25 / 1,5 (bun). */
  pixeli() {
    return Math.min(globalThis.devicePixelRatio || 1, this.n.pixeli);
  }
  /** Cadrele pe secundă de acum (o dată pe secundă, din nucleu.mjs). */
  fps(f) {
    this.masurat.push(f);
    if (this.masurat.length < 3) return;
    const medie = this.masurat.slice(-3).reduce((a, b) => a + b, 0) / 3;
    const i = ORDINE.indexOf(this.cheie);
    if (medie < 24 && i > 0) this.seteaza(ORDINE[i - 1]);
    this.masurat = [];
  }
  seteaza(k) {
    if (!NIVELURI[k] || k === this.cheie) return;
    this.cheie = k;
    try {
      globalThis.localStorage?.setItem(CHEIE, k);
    } catch { /* fără stocare */ }
    this.laSchimbare?.(this.n, k);
  }
}

/** Mișcare redusă (prefers-reduced-motion): fără legănat, fără sărituri decorative. */
export const miscareRedusa = () => !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

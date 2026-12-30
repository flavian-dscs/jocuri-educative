// ⚡ Motorul „Scânteia”: bucla jocului și evenimentele.
//  - pas fix (30 Hz) pentru logică, desen la fiecare cadru (requestAnimationFrame);
//  - bucla „doarme” când nu se mișcă nimic (nici copilul, nici personajele, nici camera): nu mai desenăm, ca să nu
//    consumăm bateria (ca atelierul celor mici); se trezește la orice atingere sau tastă;
//  - fila ascunsă: bucla se oprește de tot.

export class Evenimente {
  constructor() {
    this.h = new Map();
  }
  on(tip, f) {
    if (!this.h.has(tip)) this.h.set(tip, new Set());
    this.h.get(tip).add(f);
    return () => this.h.get(tip)?.delete(f);
  }
  emit(tip, date) {
    for (const f of this.h.get(tip) || []) f(date);
  }
}

export class Bucla {
  /**
   * @param o { pas(dt) → true dacă s-a mișcat ceva, deseneaza(dt), pasFix = 1/30, somnDupa = 1.5 (secunde fără mișcare) }
   */
  constructor(o) {
    this.o = { pasFix: 1 / 30, somnDupa: 1.5, ...o };
    this.acum = 0;
    this.rest = 0;
    this.linistit = 0;
    this.doarme = false;
    this.oprit = true;
    this.cadre = 0;
    this.ultimFps = 0;
    this.fps = 0;
    this.vizibil = () => {
      if (document.hidden) this.pauza();
      else this.trezeste();
    };
    document.addEventListener('visibilitychange', this.vizibil);
  }
  porneste() {
    if (!this.oprit) return;
    this.oprit = false;
    this.doarme = false;
    this.ultim = performance.now();
    this.ultimFps = this.ultim;
    this.cadre = 0;
    this.raf = requestAnimationFrame((t) => this.cadru(t));
  }
  pauza() {
    this.oprit = true;
    cancelAnimationFrame(this.raf);
  }
  /** Orice atingere, tastă sau schimbare din joc trezește bucla. */
  trezeste() {
    this.linistit = 0;
    if (document.hidden) return;
    if (this.oprit || this.doarme) {
      this.doarme = false;
      this.oprit = false;
      cancelAnimationFrame(this.raf);
      this.ultim = performance.now();
      this.ultimFps = this.ultim;
      this.cadre = 0;
      this.raf = requestAnimationFrame((t) => this.cadru(t));
    }
  }
  cadru(t) {
    if (this.oprit) return;
    const dt = Math.min(0.1, (t - this.ultim) / 1000);
    this.ultim = t;
    this.rest += dt;
    let misc = false;
    let pasi = 0;
    while (this.rest >= this.o.pasFix && pasi < 4) {
      this.rest -= this.o.pasFix;
      if (this.o.pas(this.o.pasFix)) misc = true;
      pasi++;
    }
    if (pasi === 4) this.rest = 0;
    this.o.deseneaza(dt);
    // cadre pe secundă (pentru calitate.mjs și pentru măsurători)
    this.cadre++;
    if (t - this.ultimFps >= 1000) {
      this.fps = Math.round((this.cadre * 1000) / (t - this.ultimFps));
      this.cadre = 0;
      this.ultimFps = t;
      this.o.laFps?.(this.fps);
    }
    this.linistit = misc ? 0 : this.linistit + dt;
    if (this.linistit > this.o.somnDupa) {
      this.doarme = true;
      return;
    }
    this.raf = requestAnimationFrame((x) => this.cadru(x));
  }
  distruge() {
    this.pauza();
    document.removeEventListener('visibilitychange', this.vizibil);
  }
}

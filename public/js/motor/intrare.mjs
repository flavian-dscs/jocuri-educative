// ⚡ Motorul „Scânteia”: comenzile.
//  - pe telefon: joystick în stânga (mersul), tras cu degetul pe restul ecranului (privirea), atingere scurtă = acțiune
//    acolo unde atinge copilul; butoane mari în dreapta (le face hud.mjs și le leagă aici prin `apasa`);
//  - pe calculator: W A S D / săgeți, Space (sari), E (✋ iau / vorbesc), F (🧱 pun), Q (schimbă obiectul), mouse-ul trage privirea;
//  - orice intrare trezește bucla (nucleu.mjs).
// Joystick-ul e copiat și adaptat din public/js/lume.js.

export class Intrare {
  /**
   * @param el pânza (canvas) pe care se trage privirea
   * @param o { joy: elementul joystick-ului (cu un copil = butonul), laAtingere(x, y), laTasta(k), trezeste() }
   */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    this.joy = { x: 0, y: 0 };
    this.taste = {};
    this.privire = { dx: 0, dy: 0 };
    this.sari = false;
    this.pornit = true;
    const pointeri = new Map();
    let start = null;
    let mutat = false;
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      o.trezeste?.();
      el.setPointerCapture?.(e.pointerId);
      pointeri.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointeri.size === 1) {
        start = { x: e.clientX, y: e.clientY, t: performance.now() };
        mutat = false;
      }
    });
    el.addEventListener('pointermove', (e) => {
      const p = pointeri.get(e.pointerId);
      if (!p) return;
      o.trezeste?.();
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) mutat = true;
      if (!mutat) return;
      this.privire.dx += dx;
      this.privire.dy += dy;
    });
    const sus = (e) => {
      if (!pointeri.has(e.pointerId)) return;
      pointeri.delete(e.pointerId);
      if (!pointeri.size && start && !mutat && performance.now() - start.t < 600 && this.pornit) o.laAtingere?.(e.clientX, e.clientY);
      if (!pointeri.size) start = null;
    };
    el.addEventListener('pointerup', sus);
    el.addEventListener('pointercancel', (e) => pointeri.delete(e.pointerId));

    // joystick
    const baza = o.joy;
    if (baza) {
      const buton = baza.firstElementChild;
      let id = null;
      const muta = (e) => {
        const r = baza.getBoundingClientRect();
        let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        let y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const l = Math.hypot(x, y);
        if (l > 1) {
          x /= l;
          y /= l;
        }
        this.joy = { x, y };
        if (buton) buton.style.transform = `translate(${x * 34}px, ${y * 34}px)`;
        o.trezeste?.();
      };
      baza.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        id = e.pointerId;
        baza.setPointerCapture?.(e.pointerId);
        muta(e);
      });
      baza.addEventListener('pointermove', (e) => e.pointerId === id && muta(e));
      const gata = () => {
        id = null;
        this.joy = { x: 0, y: 0 };
        if (buton) buton.style.transform = '';
      };
      baza.addEventListener('pointerup', gata);
      baza.addEventListener('pointercancel', gata);
    }

    this.tasta = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName || '')) return;
      const k = e.key.toLowerCase();
      const jos = e.type === 'keydown';
      this.taste[k] = jos;
      o.trezeste?.();
      if (!jos || !this.pornit) return;
      if (k === ' ') {
        e.preventDefault();
        this.sari = true;
      }
      if (['e', 'f', 'q', 'c', 'h', 'enter', 'escape'].includes(k)) o.laTasta?.(k, e);
    };
    window.addEventListener('keydown', this.tasta);
    window.addEventListener('keyup', this.tasta);
  }
  /** Intenția de mers de acum: înainte (fx) și lateral (sx), între -1 și 1; săritura se consumă o dată. */
  citeste() {
    if (!this.pornit) return { fx: 0, sx: 0, sari: false, dx: 0, dy: 0 };
    const t = this.taste;
    let fx = -this.joy.y;
    let sx = this.joy.x;
    if (t.w || t.arrowup) fx += 1;
    if (t.s || t.arrowdown) fx -= 1;
    if (t.a || t.arrowleft) sx -= 1;
    if (t.d || t.arrowright) sx += 1;
    const out = { fx, sx, sari: this.sari, dx: this.privire.dx, dy: this.privire.dy };
    this.sari = false;
    this.privire.dx = 0;
    this.privire.dy = 0;
    return out;
  }
  /** Se mișcă ceva din comenzi? (bucla nu adoarme cât ține copilul joystick-ul) */
  activ() {
    const t = this.taste;
    return Math.abs(this.joy.x) + Math.abs(this.joy.y) > 0.05 || !!(t.w || t.a || t.s || t.d || t.arrowup || t.arrowdown || t.arrowleft || t.arrowright);
  }
  /** Oprite cât e deschis un dialog sau un panou. */
  opreste(da = true) {
    this.pornit = !da;
    if (da) {
      this.joy = { x: 0, y: 0 };
      this.taste = {};
    }
  }
  distruge() {
    window.removeEventListener('keydown', this.tasta);
    window.removeEventListener('keyup', this.tasta);
  }
}

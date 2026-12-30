// ⚡ Motorul „Scânteia”: ce se vede peste joc (HTML, nu 3D, ca să fie clar și ușor de citit cu voce).
// Regula: copilul știe MEREU ce are de făcut, unde să meargă și de ce:
//  - bannerul de sus cu ținta de acum (mereu vizibil) și săgeata spre locul ei (cu distanța), sau busola;
//  - butonul „🧭 Ce fac acum?”: ce, unde, de ce și ce mai lipsește (rețeta), spus și de Kooli;
//  - bara de sus: 💰 bănuții (singura monedă), 🗝️ cheile de lume (progres), minutele de joacă;
//  - jos: inventarul; în dreapta: butoane mari (✋ iau / 💬 vorbesc, 🧱 pun, ✨ următorul cub din plan, ⤒ sar);
//  - fișa de început a jocului: 🎯 ce ai de făcut, 🕹️ cum te miști, 🧠 ce înveți, 📖 povestea.

export function h(tag, a = {}, ...copii) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(a || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of copii.flat()) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}

const CSS = `
.sc-ecran{position:fixed;inset:0;background:#a8dcff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:"Nunito","Segoe UI",system-ui,sans-serif;color:#0f172a;z-index:50}
.sc-ecran *,.sc-ecran *:before,.sc-ecran *:after{box-sizing:border-box}
.sc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.sc-sus{position:absolute;left:8px;right:8px;top:calc(6px + env(safe-area-inset-top));display:flex;gap:6px;align-items:center;pointer-events:none}
.sc-sus>*{pointer-events:auto}
.sc-pill{background:#ffffffe8;border-radius:999px;padding:6px 12px;font-weight:800;font-size:16px;box-shadow:0 2px 6px #0002;border:0;white-space:nowrap}
button.sc-pill{cursor:pointer}
.sc-spatiu{flex:1}
.sc-tinta{position:absolute;left:50%;transform:translateX(-50%);top:calc(52px + env(safe-area-inset-top));width:min(560px,calc(100% - 16px));background:#fffbeb;border:3px solid #f59e0b;border-radius:18px;padding:8px 12px 8px 64px;box-shadow:0 4px 12px #0003;min-height:56px;pointer-events:auto}
.sc-tinta small{display:block;font-size:12px;color:#92400e;font-weight:800;letter-spacing:.02em}
.sc-tinta b{display:block;font-size:17px;line-height:1.25}
.sc-tinta i{display:block;font-size:13px;color:#475569;font-style:normal}
.sc-sageata{position:absolute;left:8px;top:50%;margin-top:-24px;width:48px;height:48px;border-radius:50%;background:#f59e0b;color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900}
.sc-sageata span{display:block;transition:transform .15s linear}
.sc-sageata em{position:absolute;bottom:-14px;left:0;right:0;text-align:center;font-size:11px;color:#92400e;font-style:normal;font-weight:800}
.sc-sageata.aici{background:#16a34a}
.sc-busola{position:absolute;right:10px;top:calc(146px + env(safe-area-inset-top));width:86px;height:86px;border-radius:50%;background:#fff;border:4px solid #1e3a8a;box-shadow:0 3px 8px #0003}
.sc-busola .ac{position:absolute;inset:0;transition:transform .1s linear}
.sc-busola .ac:before{content:"";position:absolute;left:50%;top:8px;margin-left:-6px;border:6px solid transparent;border-bottom:30px solid #dc2626}
.sc-busola .ac:after{content:"";position:absolute;left:50%;bottom:8px;margin-left:-6px;border:6px solid transparent;border-top:30px solid #64748b}
.sc-busola .n{position:absolute;inset:0;transition:transform .1s linear;font-weight:900;color:#dc2626;font-size:15px}
.sc-busola .n span{position:absolute;left:50%;top:-2px;transform:translateX(-50%);background:#fff;border-radius:6px;padding:0 3px}
.sc-cefac{position:absolute;left:8px;top:calc(124px + env(safe-area-inset-top));background:#1d4ed8;color:#fff;border:0;border-radius:16px;padding:10px 14px;font-weight:900;font-size:16px;box-shadow:0 3px 8px #0003;cursor:pointer}
.sc-reguli{position:absolute;left:8px;top:calc(176px + env(safe-area-inset-top));background:#ffffffee;border-radius:14px;padding:8px 10px;font-size:14px;max-width:min(320px,60vw);box-shadow:0 2px 8px #0002}
.sc-reguli div{padding:2px 0}.sc-reguli .ok{color:#15803d;font-weight:800}
.sc-cruce{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;color:#fff;font-size:22px;line-height:22px;text-align:center;text-shadow:0 0 3px #000;pointer-events:none}
.sc-joy{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(96px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:#ffffff40;border:3px solid #ffffff90;touch-action:none}
.sc-joy div{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:#fffffff0;box-shadow:0 2px 6px #0004}
.sc-actiuni{position:absolute;right:calc(12px + env(safe-area-inset-right));bottom:calc(96px + env(safe-area-inset-bottom));display:grid;grid-template-columns:auto auto;gap:10px;justify-items:end;align-items:end}
.sc-act{border:0;border-radius:22px;background:#fff;box-shadow:0 3px 8px #0004;font-weight:900;font-size:16px;min-width:76px;min-height:76px;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:manipulation}
.sc-act .ic{font-size:30px;line-height:1}
.sc-act small{font-size:12px;max-width:112px;text-align:center;line-height:1.1}
.sc-act.mare{background:#facc15;min-width:96px;min-height:96px;grid-column:span 2}
.sc-act.ascuns{display:none}
.sc-ocupat .sc-actiuni,.sc-ocupat .sc-joy,.sc-ocupat .sc-cruce{visibility:hidden}
.sc-act.sclipeste{animation:sc-sclip 1s infinite}
@keyframes sc-sclip{50%{box-shadow:0 0 0 6px #facc15aa}}
@media (prefers-reduced-motion:reduce){.sc-act.sclipeste{animation:none;outline:4px solid #f59e0b}}
.sc-inv{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));display:flex;gap:6px;background:#0f172a99;padding:6px;border-radius:16px;max-width:calc(100% - 16px);overflow-x:auto}
.sc-slot{position:relative;width:60px;height:60px;border-radius:12px;border:3px solid transparent;background:#ffffffd8;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;cursor:pointer;padding:0}
.sc-slot.ales{border-color:#facc15;background:#fff}
.sc-slot img{width:30px;height:30px;image-rendering:pixelated}
.sc-slot .ic{font-size:26px}
.sc-slot b{position:absolute;right:3px;bottom:1px;font-size:13px}
.sc-slot small{font-size:9px;line-height:1;max-width:56px;overflow:hidden;white-space:nowrap}
.sc-slot.atelier{background:#fde68a}
.sc-mesaj{position:absolute;left:50%;bottom:calc(180px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#0f172ae0;color:#fff;border-radius:14px;padding:10px 16px;font-weight:800;font-size:16px;opacity:0;transition:opacity .25s;pointer-events:none;max-width:86%;text-align:center}
.sc-mesaj.vizibil{opacity:1}
.sc-strat{position:absolute;inset:0;background:#0f172a80;display:flex;align-items:center;justify-content:center;padding:12px;z-index:5}
.sc-strat.jos{align-items:flex-end;background:#0f172a30}
.sc-panou{background:#fff;border-radius:22px;padding:16px;max-width:560px;width:100%;max-height:calc(100% - 24px);overflow:auto;box-shadow:0 10px 30px #0006}
.sc-panou h2{margin:0 0 8px;font-size:22px}
.sc-panou p{margin:6px 0;font-size:17px;line-height:1.35}
.sc-panou .rand{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.sc-btn{border:0;border-radius:14px;background:#e2e8f0;padding:12px 16px;font-weight:800;font-size:17px;cursor:pointer;min-height:48px}
.sc-btn.mare,.sc-btn.da{background:#facc15}
.sc-btn.verde{background:#22c55e;color:#fff}
.sc-btn:disabled{opacity:.5}
.sc-intro-p{display:grid;grid-template-columns:44px 1fr;gap:6px 10px;align-items:start;margin:8px 0}
.sc-intro-p .ic{font-size:30px}
.sc-intro-p b{display:block;font-size:17px}
.sc-intro-p span{font-size:15px;line-height:1.35}
.sc-reteta{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;border:2px solid #e2e8f0;border-radius:14px;padding:8px 10px;margin:8px 0}
.sc-reteta small{display:block;color:#475569}
.sc-dialog{position:absolute;left:0;right:0;bottom:0;padding:10px 10px calc(10px + env(safe-area-inset-bottom));z-index:6;display:flex;justify-content:center}
.sc-dialog-c{background:#fff;border-radius:22px;border:4px solid #1d4ed8;display:flex;gap:12px;padding:12px;max-width:720px;width:100%;box-shadow:0 8px 24px #0005}
.sc-dialog-poza{width:104px;height:104px;object-fit:contain;flex:none}
.sc-dialog-t{flex:1;min-width:0}
.sc-dialog-nume{font-size:18px;color:#1d4ed8}
.sc-dialog-text{margin:4px 0 8px;font-size:18px;line-height:1.35}
.sc-dialog-alegeri{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.sc-stare{position:absolute;right:10px;top:calc(122px + env(safe-area-inset-top));font-size:12px;color:#0f172a;background:#ffffffb0;border-radius:8px;padding:2px 6px;pointer-events:none}
.sc-alegere{display:block;width:100%;text-align:left;margin:6px 0}
.sc-alegere.bine{background:#bbf7d0}.sc-alegere.rau{background:#fecaca}
@media (max-width:520px){.sc-dialog-poza{width:72px;height:72px}.sc-dialog-text{font-size:16px}.sc-tinta b{font-size:15px}.sc-act{min-width:66px;min-height:66px}.sc-act.mare{min-width:84px;min-height:84px}.sc-joy{width:120px;height:120px}}
`;

export class Hud {
  /** @param el ecranul jocului; o: { laIesire, laCeFac, laActiune, laPune, laUrmator, laSari, laAtelier, laIntro, laObiect(cheie) } */
  constructor(el, o) {
    this.el = el;
    this.o = o;
    if (!document.getElementById('sc-stil')) document.head.append(h('style', { id: 'sc-stil' }, CSS));
    const opr = (e) => e.stopPropagation();
    this.bani = h('span', { class: 'sc-pill', title: 'Bănuții tăi' }, '💰 0');
    this.chei = h('span', { class: 'sc-pill', title: 'Cheile de lume: le primești când termini o misiune' }, '🗝️ 0');
    this.timp = h('span', { class: 'sc-pill', style: 'display:none' });
    this.sus = h('div', { class: 'sc-sus' },
      h('button', { class: 'sc-pill', title: 'Ieși (lumea se salvează)', onclick: () => o.laIesire?.() }, '← Ieși'),
      this.bani, this.chei, h('div', { class: 'sc-spatiu' }), this.timp,
      h('button', { class: 'sc-pill', title: 'Despre joc: ce ai de făcut, cum te miști, ce înveți', onclick: () => o.laIntro?.() }, '❔'));
    this.sageata = h('div', { class: 'sc-sageata' }, h('span', {}, '⬆'), h('em', {}, ''));
    this.tintaTitlu = h('small');
    this.tintaText = h('b');
    this.tintaDece = h('i');
    this.tinta = h('div', { class: 'sc-tinta', role: 'status', 'aria-live': 'polite', onclick: () => o.laCeFac?.() }, this.sageata, this.tintaTitlu, this.tintaText, this.tintaDece);
    this.ceFac = h('button', { class: 'sc-cefac', onclick: () => o.laCeFac?.() }, '🧭 Ce fac acum?');
    this.busola = h('div', { class: 'sc-busola', style: 'display:none', title: 'Busola: acul roșu arată nordul' }, h('div', { class: 'n' }, h('span', {}, 'N')), h('div', { class: 'ac' }));
    this.reguli = h('div', { class: 'sc-reguli', style: 'display:none' });
    this.cruce = h('div', { class: 'sc-cruce' }, '+');
    this.joy = h('div', { class: 'sc-joy', title: 'Mergi: trage butonul alb' }, h('div'));
    const act = (ic, t, f, cls = '') => h('button', { class: `sc-act ${cls}`, onclick: (e) => (opr(e), f()) }, h('span', { class: 'ic' }, ic), h('small', {}, t));
    this.btnActiune = act('✋', 'Ia', () => o.laActiune?.(), 'mare');
    this.btnUrmator = act('✨', 'Pune pe fantomă', () => o.laUrmator?.(), 'ascuns');
    this.btnPune = act('🧱', 'Pune', () => o.laPune?.());
    this.btnSari = act('⤒', 'Sari', () => o.laSari?.());
    this.actiuni = h('div', { class: 'sc-actiuni' }, this.btnActiune, this.btnUrmator, this.btnPune, this.btnSari);
    this.inv = h('div', { class: 'sc-inv' });
    this.mesajEl = h('div', { class: 'sc-mesaj', role: 'status' });
    this.stareEl = h('div', { class: 'sc-stare' });
    for (const x of [this.sus, this.tinta, this.ceFac, this.busola, this.reguli, this.joy, this.actiuni, this.inv, this.mesajEl, this.stareEl, this.cruce]) {
      if (x !== this.joy && x !== this.cruce) x.addEventListener('pointerdown', opr);
      el.append(x);
    }
  }
  setBani(n) {
    this.bani.textContent = `💰 ${n}`;
  }
  setChei(n) {
    this.chei.textContent = `🗝️ ${n}`;
  }
  setTimp(sec) {
    this.timp.style.display = sec == null ? 'none' : '';
    if (sec != null) this.timp.textContent = `⏱️ ${sec > 0 ? Math.max(1, Math.ceil(sec / 60)) : 0} min`;
  }
  /** Ținta de acum: { icon, titlu, text, de_ce }. */
  setTinta(t) {
    this.tintaTitlu.textContent = t ? `${t.icon || ''} ${t.titlu || ''}`.trim() : '';
    this.tintaText.textContent = t?.text || '';
    this.tintaDece.textContent = t?.de_ce ? `De ce? ${t.de_ce}` : '';
    this.tinta.dataset.text = t?.text || '';
  }
  /** Săgeata: unghiul spre țintă față de privirea copilului (radiani, 0 = înainte) și distanța; null = fără loc anume. */
  setSageata(unghi, dist) {
    if (unghi == null) {
      this.sageata.style.visibility = 'hidden';
      return;
    }
    this.sageata.style.visibility = '';
    const aici = dist < 3;
    this.sageata.classList.toggle('aici', aici);
    this.sageata.firstChild.textContent = aici ? '✓' : '⬆';
    this.sageata.firstChild.style.transform = aici ? '' : `rotate(${(-unghi * 180) / Math.PI}deg)`;
    this.sageata.lastChild.textContent = aici ? 'aici' : `${Math.round(dist)} m`;
  }
  /** Busola: yaw-ul copilului (null = ascunsă). Nordul e spre -z. */
  setBusola(yaw) {
    this.busola.style.display = yaw == null ? 'none' : '';
    if (yaw == null) return;
    const g = (yaw * 180) / Math.PI;
    this.busola.querySelector('.ac').style.transform = `rotate(${g}deg)`;
    this.busola.querySelector('.n').style.transform = `rotate(${g}deg)`;
  }
  /** Bifele planului (în timp ce construiește): [{ ok, text }] sau null. */
  setReguli(lista, titlu = '') {
    this.reguli.style.display = lista ? '' : 'none';
    if (!lista) return;
    this.reguli.replaceChildren(h('b', {}, titlu), ...lista.map((r) => h('div', { class: r.ok ? 'ok' : '' }, `${r.ok ? '✅' : '⬜'} ${r.text}${r.acum != null && !r.ok ? ` (acum: ${r.acum})` : ''}`)));
  }
  /** Butonul mare de acțiune: { ic, t } sau null (ascuns). */
  setActiune(a) {
    this.btnActiune.classList.toggle('ascuns', !a);
    if (!a) return;
    this.btnActiune.querySelector('.ic').textContent = a.ic;
    this.btnActiune.querySelector('small').textContent = a.t;
    this.btnActiune.classList.toggle('sclipeste', !!a.sclipeste);
  }
  setPune(a) {
    this.btnPune.classList.toggle('ascuns', !a);
    if (a) this.btnPune.querySelector('small').textContent = a;
  }
  setUrmator(a) {
    this.btnUrmator.classList.toggle('ascuns', !a);
    if (a) this.btnUrmator.querySelector('small').textContent = a;
  }
  /** Inventarul: [[cheie, câte, { icon, img, nume }]] și obiectul ales. */
  setInventar(lista, ales) {
    const sloturi = lista.map(([k, n, x]) => h('button', { class: `sc-slot ${k === ales ? 'ales' : ''}`, title: x.nume, 'data-obiect': k, onclick: () => this.o.laObiect?.(k) },
      x.img ? h('img', { src: x.img, alt: '' }) : h('span', { class: 'ic' }, x.icon), h('small', {}, x.nume), h('b', {}, n)));
    this.inv.replaceChildren(h('button', { class: 'sc-slot atelier', title: 'Atelierul: aici faci scânduri, gard, roata și sârma', onclick: () => this.o.laAtelier?.() }, h('span', { class: 'ic' }, '🔨'), h('small', {}, 'Atelier')), ...sloturi);
  }
  mesaj(t, ms = 2800) {
    this.mesajEl.textContent = t;
    this.mesajEl.classList.add('vizibil');
    clearTimeout(this.tMesaj);
    this.tMesaj = setTimeout(() => this.mesajEl.classList.remove('vizibil'), ms);
  }
  stare(t) {
    this.stareEl.textContent = t;
  }
  /** Un panou peste joc (jos: lipit de marginea de jos, ca să se vadă lumea); întoarce funcția care îl închide. */
  panou(continut, { laInchidere, jos = false } = {}) {
    const strat = h('div', { class: `sc-strat${jos ? ' jos' : ''}` }, h('div', { class: 'sc-panou', role: 'dialog' }, ...[continut].flat()));
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.el.append(strat);
    const inchide = () => {
      if (!strat.isConnected) return;
      strat.remove();
      laInchidere?.();
    };
    return inchide;
  }
  /** Fișa de început: 🎯 scop, 🕹️ cum te miști, 🧠 ce înveți, 📖 povestea. */
  intro(joc, { laGata, rosteste } = {}) {
    const i = joc.intro;
    const p = (ic, t, ...x) => h('div', { class: 'sc-intro-p' }, h('span', { class: 'ic' }, ic), h('div', {}, h('b', {}, t), ...x));
    let inchide;
    const gata = h('button', { class: 'sc-btn mare', onclick: () => (inchide(), laGata?.()) }, '▶ Hai să construim!');
    inchide = this.panou([
      h('h2', {}, `${joc.icon} ${joc.titlu}`),
      p('🎯', 'Ce ai de făcut', h('span', {}, i.scop)),
      p('🕹️', 'Cum te miști', ...i.miscare.map((m) => h('span', { style: 'display:block' }, m))),
      p('🧠', 'Ce înveți', h('span', {}, i.inveti)),
      p('📖', 'Povestea', h('span', {}, i.poveste)),
      h('div', { class: 'rand' }, gata, h('button', { class: 'sc-btn', onclick: () => rosteste?.([i.scop, i.inveti, i.poveste].join(' ')) }, '🔊 Ascultă')),
    ]);
    gata.focus?.();
    return inchide;
  }
}

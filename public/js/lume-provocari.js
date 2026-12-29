// Lumea Cuburilor: 📜 provocările de construcție.
// Copilul alege un plan (turn, pătrat, scară, steag, căsuță, far, pod, fluture în oglindă, țarc, iaz, grădină);
// pe insulă apare planul „fantomă” (cuburi transparente, colorate unde contează culoarea), pus singur într-un loc liber.
// Când toate cuburile sunt la locul lor, insula se salvează, serverul verifică și dă premiul (o singură dată):
// cuburi, câțiva bănuți 💰 și, la unele, animăluțe noi pe insulă.
import * as THREE from '/vendor/three/three.module.min.js';
import { sarbatoare, ton } from './lume-viata.js';
import { ICON, CULORI } from './lume.js';

const APA = 10;
const NATURAL = new Set([1, 2, 3, 4]); // iarbă, pământ, piatră, nisip (se pot săpa pentru iaz)
const CRESCUT = new Set([5, 6]); // trunchiul și frunzele copacilor: planul nu se pune peste ele

function potrivit(v, tip) {
  if (tip === -1) return v === 0;
  if (tip === 0) return v !== 0 && v !== APA;
  return v === tip;
}

/** Textura „fantomă”: ramă albă, mijloc aproape transparent (se colorează pe fiecare cub). */
function texFantoma() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 16;
  const g = cv.getContext('2d');
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.fillRect(0, 0, 16, 16);
  g.fillStyle = 'rgba(255,255,255,0.95)';
  g.fillRect(0, 0, 16, 2);
  g.fillRect(0, 14, 16, 2);
  g.fillRect(0, 0, 2, 16);
  g.fillRect(14, 0, 2, 16);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  return t;
}
function texSemn(text) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = '#1e293bdd';
  g.beginPath();
  g.arc(32, 32, 28, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#fde047';
  g.font = '900 42px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 32, 35);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** De ce cuburi e nevoie pentru un plan: [{ id (0 = oricare), n }] și câte trebuie săpate. */
export function necesar(p) {
  const n = {};
  let sapi = 0;
  for (const [, dy, , tip] of p.celule) {
    if (tip === -1) continue;
    if (dy < 0) sapi++;
    n[tip] = (n[tip] || 0) + 1;
  }
  return { cuburi: Object.entries(n).map(([id, k]) => ({ id: Number(id), n: k })).sort((a, b) => a.id - b.id), sapi };
}

export class Provocari {
  constructor(lume, date) {
    this.L = lume;
    this.lista = date.provocari.lista || [];
    this.facute = { ...(date.provocari.facute || {}) };
    this.activ = null;
    this.cheie = `je:lume-plan:${lume.o.cheie || ''}`;
    // planul fantomă: cuburi transparente, cu ramă
    this.matF = new THREE.MeshBasicMaterial({ map: texFantoma(), transparent: true, opacity: 0.75, depthWrite: false });
    this.geoF = new THREE.BoxGeometry(1.03, 1.03, 1.03);
    this.fantoma = null;
    this.semne = new THREE.Group();
    lume.scene.add(this.semne);
    this.texSemn = texSemn('?');
    // bannerul de sus: ce construiești și cât mai ai
    this.banner = document.createElement('div');
    this.banner.className = 'lume-plan';
    this.banner.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.banner.hidden = true;
    lume.el.append(this.banner);
    // un plan început data trecută continuă
    try {
      const s = JSON.parse(localStorage.getItem(this.cheie) || 'null');
      const p = s && this.lista.find((x) => x.id === s.id);
      if (p) this.puneLa(p, s);
    } catch {
      /* fără plan salvat */
    }
  }

  // ---------- lista provocărilor ----------
  deschide() {
    const L = this.L;
    this.inchide();
    const strat = document.createElement('div');
    strat.className = 'lume-prov';
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    const panou = document.createElement('div');
    panou.className = 'lume-prov-panou';
    const gata = this.lista.filter((p) => this.facute[p.id]).length;
    panou.innerHTML = `<h2>📜 Provocări de construcție</h2><p class="sub">Construiește după plan și primești premii! Fiecare plan te învață ceva. Ai făcut <b>${gata} din ${this.lista.length}</b>.</p>`;
    if (this.activ) {
      const acum = document.createElement('div');
      acum.className = 'lume-prov-acum';
      acum.innerHTML = `<span>Acum construiești: <b>${this.activ.p.icon} ${this.activ.p.titlu}</b></span>`;
      const x = document.createElement('button');
      x.className = 'f-btn alb';
      x.textContent = '✖ Renunț la plan';
      x.onclick = () => (this.opreste(), strat.remove(), L.mesaj('Ai renunțat la plan. Poți alege altul oricând. 📜'));
      acum.append(x);
      panou.append(acum);
    }
    const grila = document.createElement('div');
    grila.className = 'lume-prov-lista';
    for (const p of this.lista) {
      const b = document.createElement('button');
      const facuta = !!this.facute[p.id];
      b.className = `lume-prov-card ${facuta ? 'gata' : ''} ${this.activ?.p.id === p.id ? 'acum' : ''}`;
      const nec = necesar(p);
      const cuburi = nec.cuburi.map((c) => `${c.id ? ICON[c.id] || '🧱' : '🧱'}×${c.n}`).join(' ') + (nec.sapi ? ` ⛏️×${nec.sapi}` : '');
      const premiu = [p.premiu.bani ? `💰${p.premiu.bani}` : '', ...Object.entries(p.premiu.cuburi || {}).map(([id, n]) => `${ICON[id] || '🧱'}${n}`), ...(p.animale || []).filter((a, k, t) => t.indexOf(a) === k).map((a) => ({ pisica: '🐱', oaie: '🐑', rata: '🦆', purcel: '🐷' })[a] || '')].filter(Boolean).join(' ');
      b.innerHTML = `<span class="ic">${p.icon}</span><span class="t"><b></b><small class="tema"></small><small class="nec">Ai nevoie: ${cuburi}</small><small class="pr">${facuta ? '✅ Gata! Poți s-o faci din nou, de drag.' : `🎁 ${premiu}`}</small></span>`;
      b.querySelector('b').textContent = p.titlu;
      b.querySelector('.tema').textContent = p.tema;
      b.onclick = () => {
        strat.remove();
        this.incepe(p);
      };
      grila.append(b);
    }
    panou.append(grila);
    const inchide = document.createElement('button');
    inchide.className = 'f-btn alb';
    inchide.textContent = 'Închide';
    inchide.onclick = () => strat.remove();
    panou.append(inchide);
    strat.append(panou);
    strat.addEventListener('click', (e) => e.target === strat && strat.remove());
    L.el.append(strat);
    L.o.spune?.('Alege o provocare și construiește după plan!');
  }
  inchide() {
    this.L.el.querySelector('.lume-prov')?.remove();
  }

  // ---------- planul pe insulă ----------
  incepe(p) {
    this.locuriPlan = this.locuri(p);
    this.alLocului = 0;
    if (!this.locuriPlan.length) {
      this.L.mesaj('Nu am găsit un loc liber pentru plan. Fă puțin loc pe insulă (sapă) și încearcă din nou!');
      return;
    }
    this.puneLa(p, this.locuriPlan[0]);
    this.alegeCub(p);
    this.L.mesaj(`${p.icon} Planul e pe insulă! Umple cuburile transparente.`);
    this.L.o.spune?.(p.text);
    ton(660, 0.1, 0, 0.1, 'triangle', 990);
  }
  /** Alege singur jos un cub potrivit pentru plan (copiii mici nu știu încă de unde să înceapă). */
  alegeCub(p) {
    const L = this.L;
    const inv = L.inv;
    if (p.jos) {
      L.unealta = 'sapa'; // la iaz: întâi sapi groapa
    } else {
      // cubul de care e nevoie primul (cel mai de jos din plan); dacă e „orice cub”, cel din care ai cele mai multe
      const primul = [...p.celule].filter((c) => c[3] !== -1).sort((a, b) => a[1] - b[1])[0];
      const oricare = Object.keys(inv).map(Number).filter((id) => inv[id] > 0 && id !== APA && id < 15).sort((a, b) => inv[b] - inv[a]);
      const ales = (primul?.[3] > 0 && inv[primul[3]] > 0 ? primul[3] : 0) || oricare[0];
      if (!ales) return;
      L.unealta = String(ales);
    }
    L.fel = 'unu';
    L.deseneazaBara();
    L.deseneazaUnelte();
  }
  /** Mută planul în următorul loc liber. */
  altLoc() {
    if (!this.activ) return;
    if (!this.locuriPlan || this.locuriPlan.p !== this.activ.p) this.locuriPlan = this.locuri(this.activ.p);
    if (this.locuriPlan.length < 2) return this.L.mesaj('Nu mai am alt loc liber pentru planul ăsta.');
    this.alLocului = ((this.alLocului || 0) + 1) % this.locuriPlan.length;
    this.puneLa(this.activ.p, this.locuriPlan[this.alLocului]);
    this.L.mesaj('🔄 Am mutat planul.');
  }
  puneLa(p, { x, y, z, fundatie }) {
    const L = this.L;
    const celule = p.celule.map(([dx, dy, dz, tip, ascuns]) => [x + dx, y + dy, z + dz, tip, ascuns]);
    if (celule.some(([cx, cy, cz]) => cx < 0 || cz < 0 || cx >= L.X || cz >= L.Z || cy < 1 || cy >= L.Y)) return;
    // temelia: sub plan, unde pământul e mai jos, ca podeaua să fie dreaptă (orice cub)
    this.activ = { p, x, y, z, celule, fundatie: fundatie || this.temelie(p, x, y, z) };
    try {
      localStorage.setItem(this.cheie, JSON.stringify({ id: p.id, x, y, z }));
    } catch {
      /* fără stocare */
    }
    this.terminat = false;
    const w = Math.max(...p.celule.map((c) => c[0])) + 1;
    const d = Math.max(...p.celule.map((c) => c[2])) + 1;
    L.privesteSpre(x + w / 2, z + d / 2);
    this.laSchimbare();
  }
  temelie(p, x, y, z) {
    const L = this.L;
    const jos = new Map();
    for (const [dx, dy, dz, tip] of p.celule) {
      if (tip === -1) continue;
      const k = `${dx},${dz}`;
      if (!jos.has(k) || dy < jos.get(k)) jos.set(k, dy);
    }
    const min = Math.min(...jos.values());
    const out = [];
    if (p.jos) return out;
    for (const [k, dy] of jos) {
      if (dy !== min) continue;
      const [dx, dz] = k.split(',').map(Number);
      const cx = x + dx;
      const cz = z + dz;
      for (let cy = y + dy - 1; cy >= 1 && !L.solid(cx, cy, cz); cy--) out.push([cx, cy, cz]);
    }
    return out;
  }
  /** Locurile bune pentru plan: pe uscat, libere, cu cât mai puțină temelie, aproape de mijloc. */
  locuri(p) {
    const L = this.L;
    const cel = p.celule;
    const w = Math.max(...cel.map((c) => c[0])) + 1;
    const d = Math.max(...cel.map((c) => c[2])) + 1;
    // coloanele pe care „stă” planul (cele cu un cub pe rândul cel mai de jos)
    const jos = new Map();
    for (const [dx, dy, dz, tip] of cel) {
      if (tip === -1) continue;
      const k = `${dx},${dz}`;
      if (!jos.has(k) || dy < jos.get(k)) jos.set(k, dy);
    }
    const min = Math.min(...jos.values());
    const stau = [...jos].filter(([, dy]) => dy === min).map(([k]) => k.split(',').map(Number));
    const buni = [];
    // locul preferat: între mijlocul insulei și copil (partea dinspre cameră), ca planul să nu fie ascuns după copac
    const cam = L.camera.position;
    const ux = cam.x - L.X / 2;
    const uz = cam.z - L.Z / 2;
    const lu = Math.hypot(ux, uz) || 1;
    const px = L.X / 2 + (ux / lu) * 3.5;
    const pzz = L.Z / 2 + (uz / lu) * 3.5;
    for (let ax = 0; ax + w <= L.X; ax++)
      for (let az = 0; az + d <= L.Z; az++) {
        const varfuri = stau.map(([dx, dz]) => L.varf(ax + dx, az + dz));
        // pe pământ (nu pe apă și nici în vârful copacului)
        if (varfuri.some((t, k) => t < 1 || L.get(ax + stau[k][0], t + 1, az + stau[k][1]) === APA || CRESCUT.has(L.get(ax + stau[k][0], t, az + stau[k][1])))) continue;
        let ay;
        let temelie = 0;
        if (p.jos) {
          if (varfuri.some((t) => t !== varfuri[0])) continue;
          ay = varfuri[0] + 1; // stratul de jos al planului (dy = -1) e chiar pământul, de săpat
        } else {
          ay = Math.max(...varfuri) + 1;
          temelie = varfuri.reduce((s, t) => s + (ay - 1 - t), 0);
          if (temelie > 6) continue;
        }
        let bun = true;
        for (const [dx, dy, dz, tip] of cel) {
          const cx = ax + dx;
          const cy = ay + dy;
          const cz = az + dz;
          if (cy < 1 || cy >= L.Y) {
            bun = false;
            break;
          }
          const v = L.get(cx, cy, cz);
          if (dy < 0) bun = NATURAL.has(v) || v === APA;
          else if (tip === -1) bun = v === 0;
          else bun = v === 0 || (!NATURAL.has(v) && !CRESCUT.has(v) && potrivit(v, tip));
          if (!bun) break;
        }
        // deasupra planului: loc liber (ca să poți ajunge să pui cuburile)
        if (!bun) continue;
        const dist = Math.hypot(ax + w / 2 - px, az + d / 2 - pzz);
        buni.push({ x: ax, y: ay, z: az, scor: temelie * 2 + dist * 0.5 });
      }
    buni.sort((a, b) => a.scor - b.scor);
    // locuri diferite între ele (nu doar mutate cu un cub)
    const alese = [];
    for (const b of buni) {
      if (alese.some((a) => Math.abs(a.x - b.x) < 3 && Math.abs(a.z - b.z) < 3)) continue;
      alese.push(b);
      if (alese.length >= 8) break;
    }
    alese.p = p;
    return alese;
  }

  /** După fiecare cub pus sau săpat: planul se redesenează și se numără ce mai lipsește. */
  laSchimbare() {
    const a = this.activ;
    const L = this.L;
    if (this.fantoma) {
      L.scene.remove(this.fantoma);
      this.fantoma.dispose();
      this.fantoma = null;
    }
    this.semne.clear();
    if (!a) {
      this.banner.hidden = true;
      return;
    }
    const lipsa = [];
    let bune = 0;
    for (const [x, y, z, tip, ascuns] of a.celule) {
      const v = L.get(x, y, z);
      if (potrivit(v, tip)) bune++;
      else lipsa.push({ x, y, z, tip, ascuns, gresit: tip === -1 || (tip > 0 && v !== 0 && !(tip === APA && NATURAL.has(v))) });
    }
    for (const [x, y, z] of a.fundatie) {
      if (L.solid(x, y, z)) bune++;
      else lipsa.push({ x, y, z, tip: 0, temelie: true });
    }
    const tot = a.celule.length + a.fundatie.length;
    if (lipsa.length) {
      const m = new THREE.InstancedMesh(this.geoF, this.matF, lipsa.length);
      const m4 = new THREE.Matrix4();
      const c = new THREE.Color();
      lipsa.forEach((q, k) => {
        m4.makeTranslation(q.x + 0.5, q.y + 0.5, q.z + 0.5);
        m.setMatrixAt(k, m4);
        c.set(q.gresit ? '#ef4444' : q.ascuns ? '#cbd5e1' : q.temelie ? '#fde68a' : q.tip > 0 ? CULORI[q.tip] : '#ffffff');
        m.setColorAt(k, c);
        if (q.ascuns && !q.gresit) {
          const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.texSemn, depthTest: false, transparent: true }));
          s.scale.set(0.6, 0.6, 1);
          s.position.set(q.x + 0.5, q.y + 0.5, q.z + 0.5);
          s.renderOrder = 6;
          this.semne.add(s);
        }
      });
      m.renderOrder = 3;
      L.scene.add(m);
      this.fantoma = m;
    }
    const proc = Math.round((bune / tot) * 100);
    const gresite = lipsa.filter((q) => q.gresit).length;
    this.banner.hidden = false;
    this.banner.innerHTML = `<span class="ic">${a.p.icon}</span><span class="t"><b></b><span class="bara"><i style="width:${proc}%"></i></span><small>${bune} din ${tot} cuburi${gresite ? ` · 🟥 ${gresite} de schimbat` : ''}</small></span>`;
    this.banner.querySelector('b').textContent = a.p.titlu;
    const btn = (t, titlu, f) => {
      const b = document.createElement('button');
      b.textContent = t;
      b.title = titlu;
      b.onclick = (e) => (e.stopPropagation(), f());
      this.banner.append(b);
    };
    btn('🔊', 'Ascultă ce ai de făcut', () => (this.L.o.spune?.(a.p.text), this.L.mesaj(a.p.text)));
    btn('🔄', 'Mută planul în alt loc', () => this.altLoc());
    btn('✖', 'Renunță la plan', () => (this.opreste(), this.L.mesaj('Ai renunțat la plan. Îl găsești la 📜 Provocări.')));
    if (!lipsa.length && !this.terminat) this.termina();
  }
  pas() {
    if (this.fantoma) this.matF.opacity = 0.55 + Math.sin(performance.now() / 260) * 0.2;
  }
  opreste() {
    this.activ = null;
    try {
      localStorage.removeItem(this.cheie);
    } catch {
      /* fără stocare */
    }
    this.laSchimbare();
  }

  /** Planul e gata: salvăm insula, serverul verifică, apoi sărbătorim. */
  async termina() {
    const a = this.activ;
    const L = this.L;
    this.terminat = true;
    try {
      await L.salveazaSigur();
      const r = await L.o.api('provocare', { id: a.p.id, x: a.x, y: a.y, z: a.z });
      this.facute = r.facute || this.facute;
      L.setInventar(r.inventar);
      L.o.laBani?.(r.bani);
      this.opreste();
      if (r.deja) {
        sarbatoare(L, { icon: a.p.icon, titlu: `Bravo! Ai construit din nou ${a.p.titlu}!`, text: 'Premiul l-ai primit deja data trecută. Încearcă o provocare nouă!', butoane: [{ t: '📜 Altă provocare', mare: true, f: () => this.deschide() }, { t: '🏗️ Construiesc liber' }] });
        return;
      }
      const NUME = { pisica: '🐱 Pisicuța', oaie: '🐑 Oițele', rata: '🦆 Rățuștele', purcel: '🐷 Purcelușul' };
      const premii = [];
      if (r.premiu.bani) premii.push(`💰 +${r.premiu.bani} ${r.premiu.bani === 1 ? 'bănuț' : 'bănuți'}`);
      for (const c of r.premiu.cuburi) premii.push(`+${c.n} ${ICON[c.id] || ''} ${c.nume}`);
      const animale = [...new Set(r.premiu.animale)];
      for (const an of animale) premii.push(`${NUME[an] || an} ${an === 'oaie' || an === 'rata' ? 'vin' : 'vine'} pe insulă!`);
      // animăluțele noi apar chiar acum, lângă ce ai construit
      r.premiu.animale.forEach((an, k) => L.viata.adaugaAnimal(an, { x: a.x + (a.p.id === 'tarc' ? 2.5 : 1) + (k ? 0.6 : -0.6), z: a.z + (a.p.id === 'tarc' ? 2.5 : 1) }, 10 + k));
      const urm = this.lista.find((p) => !this.facute[p.id]);
      sarbatoare(L, { icon: a.p.icon, titlu: `Bravo! Ai construit ${a.p.titlu}!`, text: a.p.tema, premii, butoane: [urm ? { t: `${urm.icon} Următoarea: ${urm.titlu}`, mare: true, f: () => this.incepe(urm) } : { t: '🏗️ Construiesc liber', mare: true }, { t: '📜 Toate provocările', f: () => this.deschide() }] });
      L.o.spune?.(`Bravo! Ai construit ${a.p.titlu}!`);
    } catch (e) {
      this.terminat = false;
      L.mesaj(e.message);
    }
  }

  distruge() {
    this.banner.remove();
    this.inchide();
  }
}

// ---------- stilurile uneltelor noi (puse o singură dată în pagină) ----------
export function stiluri() {
  if (document.getElementById('lume-stiluri-noi')) return;
  const st = document.createElement('style');
  st.id = 'lume-stiluri-noi';
  st.textContent = `
  .lume-unelte { position: absolute; left: calc(8px + env(safe-area-inset-left)); top: 70px; display: grid; gap: 5px; z-index: 2; }
  .lume-unealta { width: 54px; min-height: 48px; border: 2px solid transparent; border-radius: 14px; background: #ffffffe0; box-shadow: 0 2px 6px #0003; display: grid; justify-items: center; align-content: center; padding: 3px 2px; font: inherit; cursor: pointer; color: #1e293b; touch-action: manipulation; }
  .lume-unealta .ic { font-size: 1.25rem; line-height: 1.1; }
  .lume-unealta small { font-size: .6rem; font-weight: 900; line-height: 1.1; }
  .lume-unealta.ales { border-color: #f59e0b; background: #fef3c7; }
  .lume-unealta.prov { background: #fde68a; }
  .lume-unealta:disabled { opacity: .45; }
  .lume-unealta.comoara { background: #1e293be6; color: #fff; }
  .lume-unealta.comoara.fierbinte { background: #dc2626; animation: lume-puls .8s ease-in-out infinite; }
  @keyframes lume-puls { 50% { transform: scale(1.08); } }
  /* pe telefonul ținut în picioare, butoanele Construiește / Explorează stau în bara de sus (nu peste Mină și magazin) */
  @media (max-width: 420px) {
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-sus .lume-moduri { position: static; transform: none; order: 5; margin: 0 auto; box-shadow: none; background: #eef2f7; }
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-vedere { top: 68px; }
    .lume-ecran:not(.oras):not(.traseu):not(.culori) .lume-stare { top: 118px; }
  }
  @media (max-height: 560px) { .lume-unelte { top: 8px; grid-template-columns: repeat(2, 50px); } .lume-unealta { width: 50px; min-height: 44px; } }
  .lume-plan { position: absolute; top: 60px; left: 50%; transform: translateX(-50%); z-index: 2; display: flex; align-items: center; gap: 6px; background: #ffffffeb; border-radius: 16px; padding: 6px 8px; box-shadow: 0 2px 10px #0003; width: max-content; max-width: min(calc(100% - 24px), 400px); }
  .lume-plan[hidden] { display: none; }
  .lume-plan .ic { font-size: 1.6rem; }
  .lume-plan .t { display: grid; gap: 2px; min-width: 110px; }
  .lume-plan .t b { font-size: .9rem; line-height: 1.1; }
  .lume-plan .t small { font-size: .7rem; font-weight: 800; color: #475569; }
  .lume-plan .bara { display: block; height: 8px; border-radius: 99px; background: #e2e8f0; overflow: hidden; }
  .lume-plan .bara i { display: block; height: 100%; background: linear-gradient(90deg, #22c55e, #84cc16); transition: width .3s; }
  .lume-plan button { border: 0; background: #f1f5f9; border-radius: 10px; min-width: 38px; min-height: 38px; font-size: 1.05rem; cursor: pointer; }
  @media (max-width: 420px) { .lume-plan { top: 8px; } }
  @media (max-height: 560px) { .lume-plan { max-width: 52%; } }
  .lume-prov, .lume-poza, .lume-sarbatoare { position: absolute; inset: 0; z-index: 6; display: flex; align-items: center; justify-content: center; background: #0f172a80; padding: 12px; }
  .lume-prov-panou { background: #fff; border-radius: 22px; padding: 16px; width: min(100%, 560px); max-height: 100%; overflow-y: auto; display: grid; gap: 10px; touch-action: pan-y; }
  .lume-prov-panou h2 { margin: 0; }
  .lume-prov-panou .sub { margin: 0; color: #475569; font-size: .9rem; }
  .lume-prov-acum { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; background: #fef3c7; border-radius: 14px; padding: 8px 10px; }
  .lume-prov-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; }
  .lume-prov-card { display: flex; gap: 10px; align-items: center; text-align: left; border: 2px solid #e2e8f0; background: #f8fafc; border-radius: 16px; padding: 8px 10px; font: inherit; cursor: pointer; color: #1e293b; }
  .lume-prov-card .ic { font-size: 2rem; }
  .lume-prov-card .t { display: grid; gap: 1px; }
  .lume-prov-card small { font-size: .72rem; font-weight: 700; color: #475569; }
  .lume-prov-card .tema { color: #7c3aed; font-weight: 900; }
  .lume-prov-card .pr { color: #166534; font-weight: 900; }
  .lume-prov-card.gata { background: #f0fdf4; border-color: #86efac; }
  .lume-prov-card.acum { border-color: #f59e0b; background: #fffbeb; }
  .lume-poza-c, .lume-sarbatoare-c { position: relative; background: #fff; border-radius: 22px; padding: 14px; width: min(100%, 520px); max-height: 100%; overflow-y: auto; display: grid; gap: 10px; justify-items: center; text-align: center; }
  .lume-poza-c img { width: 100%; border-radius: 14px; box-shadow: 0 2px 10px #0003; }
  .lume-poza-c .blitz { position: absolute; inset: 0; background: #fff; border-radius: 22px; animation: lume-blitz .5s forwards; pointer-events: none; }
  @keyframes lume-blitz { to { opacity: 0; } }
  .lume-poza-c .rand, .lume-sarbatoare-c .rand { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
  .lume-poza-c a.btn-mare { text-decoration: none; }
  .lume-sarbatoare-c h2 { margin: 0; }
  .lume-sarbatoare-c .txt { margin: 0; color: #475569; font-weight: 700; }
  .lume-sarbatoare-c .mare { font-size: 4rem; animation: f-salt .6s; }
  .lume-sarbatoare-c .premii { display: grid; gap: 4px; }
  .lume-sarbatoare-c .premii b { background: #ecfdf3; color: #166534; border-radius: 12px; padding: 6px 12px; }
  .lume-sarbatoare .conf { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .lume-sarbatoare .conf i { position: absolute; top: -12px; width: 9px; height: 14px; border-radius: 2px; animation: lume-conf 2.2s ease-in forwards; }
  @keyframes lume-conf { to { transform: translateY(110vh) rotate(540deg); opacity: .6; } }
  @media (prefers-reduced-motion: reduce) { .lume-sarbatoare .conf { display: none; } }
  `;
  document.head.append(st);
}

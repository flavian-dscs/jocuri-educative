// 🧱 Atelierul de construit (Acasă 3–6 ani): piesele, modelele „Fă ca mine”, fizica blândă și verificarea modelului.
// Fără nimic din pagină, ca să se poată verifica în test/mici-atelier.test.js (și ca serverul să curețe construcțiile salvate).
// Regulile (docs/analiza-piata/jocuri-3-6.md, propunerea #3):
// - piese mari: cubul, dreptunghiul, triunghiul, arcul, cilindrul, acoperișul, roata; se trag din tavă pe pământ;
//   o atingere le întoarce; culorile sunt cele 8 din 🎨 Colorăm (își spun numele);
// - fizica e blândă și deterministă: piesele cad încet, se așază una pe alta, o piesă pusă prea pe margine se răstoarnă
//   moale sau alunecă de pe un vârf; nimic nu se sparge și nimic nu sare; un pas fix (1/60 s), fără întâmplare;
// - „Fă ca mine”: un model pal (turnul, casa, podul…), 3–4 piese la 3 ani, până la 9–10 la 6 ani; verificarea iartă
//   abaterile mici și o mutare a întregii construcții; la final confetti și o laudă înregistrată;
// - Kooli spune doar propoziții deja înregistrate (SPUNE_ATELIER, numele pieselor și ale modelelor, culorile).
// Unități: o „unitate” e latura cubului. x = marginea din stânga, y = marginea de jos (pământul e la y = 0, y crește în sus).
import { CULORI } from './date.mjs';

/** Ce spune Kooli în atelier: textul exact al propozițiilor deja înregistrate. */
export const SPUNE_ATELIER = {
  uite: 'Uite!',
  randulTau: 'Rândul tău!',
  uau: 'Uau!',
  ceFrumos: 'Ce frumos!',
  felicitari: 'Felicitări!',
  hop: 'Hop!',
  ceBine: 'Ce bine!',
  ceFaci: 'Ce faci?',
};
export const LAUDE_ATELIER = ['Bravo!', 'Foarte bine!', 'Perfect!', 'Corect!'];

/**
 * Piesele. w × h: mărimea în poziția de bază (r = 0). stari: câte poziții are la atingere (2 = se întoarce, 1 = nu).
 * nume: ce spune Kooli când copilul ia piesa (doar unde e înregistrat; arcul tace).
 * sus / jos: unde se pot sprijini alte piese pe ea și unde atinge ea ce e dedesubt, ca bucăți din lățime (0–1),
 * pentru fiecare poziție. [0.5, 0.5] = un vârf (pe un vârf nu stă nimic: piesa alunecă).
 */
export const PIESE = {
  cub: { ic: '🟥', nume: 'cubul', w: 1, h: 1, stari: 1, sus: [[[0, 1]]], jos: [[[0, 1]]] },
  dreptunghi: { ic: '▬', nume: 'dreptunghiul', w: 2, h: 1, stari: 2, rastoarna: true, sus: [[[0, 1]], [[0, 1]]], jos: [[[0, 1]], [[0, 1]]] },
  triunghi: { ic: '🔺', nume: 'triunghiul', w: 1, h: 1, stari: 2, sus: [[[0.5, 0.5]], [[0, 1]]], jos: [[[0, 1]], [[0.45, 0.55]]] },
  arc: { ic: '🌉', nume: null, w: 2, h: 1, stari: 2, sus: [[[0, 1]], [[0, 0.25], [0.75, 1]]], jos: [[[0, 0.25], [0.75, 1]], [[0, 1]]] },
  cilindru: { ic: '🥫', nume: 'cilindrul', w: 1, h: 1.5, stari: 2, rastoarna: true, sus: [[[0, 1]], [[0.5, 0.5]]], jos: [[[0, 1]], [[0.45, 0.55]]] },
  acoperis: { ic: '🏠', nume: 'acoperișul', w: 2, h: 1, stari: 2, sus: [[[0.5, 0.5]], [[0, 1]]], jos: [[[0, 1]], [[0.47, 0.53]]] },
  roata: { ic: '🛞', nume: 'roata', w: 1, h: 1, stari: 1, sus: [[[0.5, 0.5]]], jos: [[[0.5, 0.5]]] },
};
export const FELURI = Object.keys(PIESE);
/** Mărimea unei piese în poziția ei: dreptunghiul și cilindrul culcați/în picioare își schimbă lățimea cu înălțimea. */
export function marime(fel, r = 0) {
  const p = PIESE[fel];
  const intors = p.rastoarna && r % 2 === 1;
  return intors ? { w: p.h, h: p.w } : { w: p.w, h: p.h };
}
const stare = (fel, r) => ((Number(r) || 0) % PIESE[fel].stari + PIESE[fel].stari) % PIESE[fel].stari;

// ------------------------------------------------------------------ fizica blândă (deterministă)
export const FIZICA = {
  dt: 1 / 60,
  g: 16, // unități/s²: cade încet, ca prin miere
  vmax: 9,
  alfa: 7, // cât de repede se înclină o piesă care se răstoarnă (rad/s²)
  omegaMax: 4,
  aluneca: 2.4, // viteza cu care alunecă de pe un vârf (unități/s)
  epsY: 0.02,
  epsX: 0.03,
  epsC: 0.03, // cât poate ieși centrul peste margine fără să se răstoarne
};

/** O lume goală: lățimea (în unități) și piesele. */
export function lumeNoua(W = 10, H = 12) {
  return { W, H, piese: [], urm: 1, pasi: 0, miscare: false };
}
/** O piesă nouă, ținută în aer (cade când e lăsată). c: indicele culorii din CULORI. */
export function piesaNoua(lume, fel, { x = 0, y = 0, r = 0, c = 0 } = {}) {
  if (!PIESE[fel]) throw new Error(`piesă necunoscută: ${fel}`);
  const rr = stare(fel, r);
  const { w, h } = marime(fel, rr);
  const p = { id: lume.urm++, fel, r: rr, c: Math.max(0, Math.min(CULORI.length - 1, c | 0)), x, y, w, h, vy: 0, st: 'cade', unghi: 0, omega: 0, dir: 0, px: 0, py: 0, tinut: false };
  limiteaza(lume, p);
  lume.piese.push(p);
  lume.miscare = true;
  return p;
}
const limiteaza = (lume, p) => {
  p.x = Math.max(0, Math.min(lume.W - p.w, p.x));
  p.y = Math.max(0, p.y);
};
const sus = (p) => p.y + p.h;
const suprapuneX = (a, b) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
const suprapun = (a, b) => suprapuneX(a, b) > FIZICA.epsX && Math.min(sus(a), sus(b)) - Math.max(a.y, b.y) > FIZICA.epsY;
const solida = (q) => !q.tinut && q.st !== 'rastoarna';
const bucati = (p, unde) => PIESE[p.fel][unde][p.r].map(([a, b]) => [p.x + a * p.w, p.x + b * p.w]);

/** Pe ce stă piesa: suprafața de sub ea (cea mai înaltă, care o atinge pe orizontală) și bucățile în care se ating. */
function sprijin(lume, p) {
  let s = 0;
  let sub = [];
  for (const q of lume.piese) {
    if (q === p || !solida(q) || suprapuneX(p, q) <= FIZICA.epsX || sus(q) > p.y + FIZICA.epsY) continue;
    if (sus(q) > s + FIZICA.epsY) { s = sus(q); sub = [q]; } else if (Math.abs(sus(q) - s) <= FIZICA.epsY) sub.push(q);
  }
  const contacte = [];
  const jos = bucati(p, 'jos');
  if (s <= FIZICA.epsY) for (const b of jos) contacte.push(b); // pământul ține toată talpa
  else {
    for (const q of sub) {
      for (const [a1, a2] of jos) {
        for (const [b1, b2] of bucati(q, 'sus')) {
          const l = Math.max(a1, b1);
          const d = Math.min(a2, b2);
          if (l <= d + 1e-9) contacte.push([l, d]);
        }
      }
    }
  }
  return { s, sub, contacte };
}

/** Un pas al lumii (dt fix). Întoarce true dacă s-a mișcat ceva. Fără Math.random: același început dă același final. */
export function pas(lume, dt = FIZICA.dt) {
  const F = FIZICA;
  let miscare = false;
  const ordine = [...lume.piese].sort((a, b) => a.y - b.y || a.id - b.id); // întâi cele de jos
  for (const p of ordine) {
    if (p.tinut) continue;
    if (p.st === 'rastoarna') {
      p.omega = Math.min(F.omegaMax, p.omega + F.alfa * dt);
      p.unghi = Math.min(Math.PI / 2, p.unghi + p.omega * dt);
      if (p.unghi >= Math.PI / 2 - 1e-9) culca(lume, p);
      miscare = true;
      continue;
    }
    if (p.st === 'aluneca') {
      const x0 = p.x;
      p.x += p.dir * F.aluneca * dt;
      let lipit = p.x <= 0 || p.x + p.w >= lume.W;
      limiteaza(lume, p);
      if (lume.piese.some((q) => q !== p && solida(q) && suprapun(p, q))) { p.x = x0; lipit = true; } // s-a sprijinit de vecin
      const sp = sprijin(lume, p);
      miscare = true;
      if (sp.s < p.y - F.epsY) { p.st = 'cade'; p.vy = 0; continue; }
      if (stabila(p, sp) || lipit) { p.st = 'sta'; p.x = Math.round(p.x * 100) / 100; if (lipit) p.necaz = 99; }
      continue;
    }
    const sp = sprijin(lume, p);
    if (p.st === 'cade' || sp.s < p.y - F.epsY) {
      if (p.st !== 'cade') { p.st = 'cade'; p.vy = 0; p.y0 = p.y; }
      p.vy = Math.max(-F.vmax, p.vy - F.g * dt);
      const ny = p.y + p.vy * dt;
      if (ny <= sp.s) {
        p.y = sp.s;
        p.vy = 0;
        p.st = 'sta';
        if ((p.y0 ?? p.y) - p.y > 0.3) p.necaz = 0; // a căzut mai jos: poate aluneca din nou (energia doar scade)
        p.y0 = undefined;
        p.aterizat = lume.pasi; // pentru sunetul moale de așezare
      } else p.y = ny;
      miscare = true;
      continue;
    }
    // stă: e bine sprijinită?
    p.y = sp.s;
    if (stabila(p, sp) || p.necaz > 8) continue; // după prea multe alunecări, piesa rămâne unde e (nimic nu se mișcă la nesfârșit)
    const cm = p.x + p.w / 2;
    const min = sp.contacte.length ? Math.min(...sp.contacte.map((c) => c[0])) : 0;
    const max = sp.contacte.length ? Math.max(...sp.contacte.map((c) => c[1])) : 0;
    if (!sp.contacte.length || max - min < 0.05) { // stă pe un vârf sau pe o pantă: alunecă spre partea unde e mai multă piesă
      const ref = sp.contacte.length ? min : sp.sub.reduce((n, q) => n + q.x + q.w / 2, 0) / (sp.sub.length || 1);
      porneste(p, 'aluneca', cm >= ref ? 1 : -1);
    } else {
      const dir = cm > max ? 1 : -1;
      if (PIESE[p.fel].rastoarna || p.fel === 'cub') {
        p.px = dir > 0 ? max : min;
        p.py = p.y;
        porneste(p, 'rastoarna', dir);
      } else porneste(p, 'aluneca', dir);
    }
    miscare = true;
  }
  lume.pasi++;
  lume.miscare = miscare;
  return miscare;
}
function porneste(p, st, dir) {
  p.necaz = (p.necaz || 0) + 1;
  p.st = st;
  p.dir = dir;
  p.unghi = 0;
  p.omega = 0;
}
function stabila(p, sp) {
  if (!sp.contacte.length) return false;
  const min = Math.min(...sp.contacte.map((c) => c[0]));
  const max = Math.max(...sp.contacte.map((c) => c[1]));
  const cm = p.x + p.w / 2;
  // o talpă dreaptă nu stă pe un singur vârf (cubul pe vârful acoperișului alunecă); roata și piesele cu vârful în jos, da
  const talpaVarf = PIESE[p.fel].jos[p.r].every(([a, b]) => b - a < 0.2);
  if (max - min < 0.05 && !talpaVarf) return false;
  return cm >= min - FIZICA.epsC && cm <= max + FIZICA.epsC;
}
/** Răsturnarea s-a terminat: piesa stă acum culcată pe o parte (rotită cu 90° în jurul muchiei), apoi cade. */
function culca(lume, p) {
  const { px, py, x, w, h } = p;
  if (p.dir > 0) { p.x = px; p.y = py - (x + w - px); } else { p.x = px - h; p.y = py - (px - x); }
  p.w = h;
  p.h = w;
  if (PIESE[p.fel].rastoarna) p.r = stare(p.fel, p.r + 1);
  p.st = 'cade';
  p.vy = 0;
  p.unghi = 0;
  p.omega = 0;
  limiteaza(lume, p);
  ridicaDinSuprapunere(lume, p);
}
/** O piesă care a ajuns peste altele (lăsată acolo sau răsturnată peste ele) se ridică deasupra lor: nimic nu intră în nimic. */
export function ridicaDinSuprapunere(lume, p) {
  for (let k = 0; k < lume.piese.length; k++) {
    const peste = lume.piese.filter((q) => q !== p && solida(q) && suprapun(p, q));
    if (!peste.length) return;
    p.y = Math.max(...peste.map(sus));
  }
}
/** Liniștită: nicio piesă nu se mai mișcă (și niciuna nu e ținută în mână). */
export const linistita = (lume) => !lume.piese.some((p) => p.tinut || p.st !== 'sta') && !lume.miscare;
/** Pașii până se liniștește (cel mult n). */
export function asaza(lume, n = 1200) {
  for (let i = 0; i < n; i++) if (!pas(lume) && linistita(lume)) return i;
  return n;
}

// ------------------------------------------------------------------ mâna copilului: ia, mută, lasă, întoarce
/** Grila pe care se așază piesa lăsată: din jumătate în jumătate la 3–4 ani, din sfert în sfert la 5–6 ani. */
export const grila = (varsta) => (Number(varsta) <= 4 ? 0.5 : 0.25);
/** Lasă piesa ținută la x (stânga), deasupra a ce e dedesubt; cade de acolo. */
export function lasa(lume, p, x, y, pasGrila = 0.5) {
  p.tinut = false;
  p.x = Math.round(x / pasGrila) * pasGrila;
  p.y = Math.max(0, y);
  limiteaza(lume, p);
  ridicaDinSuprapunere(lume, p);
  p.st = 'cade';
  p.vy = 0;
  p.necaz = 0;
  lume.miscare = true;
}
/** O atingere pe piesă: se întoarce (dreptunghiul și cilindrul se culcă / se ridică; triunghiul, arcul, acoperișul se răstoarnă). */
export function intoarce(lume, p) {
  if (PIESE[p.fel].stari < 2) return false;
  const cx = p.x + p.w / 2;
  p.r = stare(p.fel, p.r + 1);
  Object.assign(p, marime(p.fel, p.r));
  p.x = cx - p.w / 2;
  limiteaza(lume, p);
  ridicaDinSuprapunere(lume, p);
  p.st = 'cade';
  p.vy = 0;
  p.necaz = 0;
  lume.miscare = true;
  return true;
}
/** Piesa de sub deget (cea de deasupra, dacă sunt mai multe). */
export function piesaLa(lume, x, y) {
  for (let i = lume.piese.length - 1; i >= 0; i--) {
    const p = lume.piese[i];
    if (x >= p.x - 0.05 && x <= p.x + p.w + 0.05 && y >= p.y - 0.05 && y <= sus(p) + 0.05) return p;
  }
  return null;
}
export const scoate = (lume, p) => {
  lume.piese = lume.piese.filter((q) => q !== p);
  lume.miscare = true;
};

// ------------------------------------------------------------------ „Fă ca mine”: modelele
/**
 * Modelele (piesele în ordinea în care se pun, cu poziția lor de jos-stânga, în unități; c = culoarea din CULORI).
 * nume: cuvântul înregistrat al lui Kooli. Toate stau singure (testul le construiește cu fizica și verifică).
 */
export const MODELE = [
  { id: 'turn', nume: 'turnul', emoji: '🗼', piese: [['cub', 0, 0, 0, 0], ['cub', 0, 1, 0, 2], ['cub', 0, 2, 0, 3], ['triunghi', 0, 3, 0, 1]] },
  { id: 'casa', nume: 'casa', emoji: '🏠', piese: [['cub', 0, 0, 0, 1], ['cub', 1, 0, 0, 1], ['acoperis', 0, 1, 0, 0]] },
  { id: 'pod', nume: 'podul', emoji: '🌉', piese: [['dreptunghi', 0, 0, 1, 2], ['dreptunghi', 2, 0, 1, 2], ['dreptunghi', 0.5, 2, 0, 4]] },
  { id: 'masina', nume: 'o mașină', emoji: '🚗', piese: [['roata', 0, 0, 0, 7], ['roata', 1, 0, 0, 7], ['dreptunghi', 0, 1, 0, 0], ['cub', 0.5, 2, 0, 2]] },
  { id: 'tren', nume: 'trenul', emoji: '🚂', piese: [['roata', 0, 0, 0, 7], ['roata', 1, 0, 0, 7], ['dreptunghi', 0, 1, 0, 3], ['cub', 0, 2, 0, 0], ['cilindru', 1, 2, 0, 1]] },
  { id: 'racheta', nume: 'o rachetă', emoji: '🚀', piese: [['triunghi', 0, 0, 0, 0], ['dreptunghi', 1, 0, 1, 2], ['triunghi', 2, 0, 0, 0], ['dreptunghi', 1, 2, 1, 6], ['triunghi', 1, 4, 0, 0]] },
  { id: 'casa-mare', nume: 'casa', emoji: '🏡', piese: [['cub', 0, 0, 0, 1], ['cub', 1, 0, 0, 1], ['cub', 0, 1, 0, 4], ['cub', 1, 1, 0, 4], ['acoperis', 0, 2, 0, 0]] },
  { id: 'pod-arc', nume: 'podul', emoji: '🌉', piese: [['arc', 0, 0, 0, 2], ['arc', 2, 0, 0, 2], ['dreptunghi', 0, 1, 0, 3], ['dreptunghi', 2, 1, 0, 3], ['dreptunghi', 1, 2, 0, 4], ['triunghi', 0, 2, 0, 0], ['triunghi', 3, 2, 0, 0]] },
  { id: 'tren-lung', nume: 'trenul', emoji: '🚃', piese: [['roata', 0, 0, 0, 7], ['roata', 1, 0, 0, 7], ['roata', 2.5, 0, 0, 7], ['roata', 3.5, 0, 0, 7], ['dreptunghi', 0, 1, 0, 0], ['dreptunghi', 2.5, 1, 0, 2], ['cub', 0, 2, 0, 1], ['cilindru', 3, 2, 0, 3]] },
  { id: 'castel', nume: 'un castel', emoji: '🏰', piese: [
    ['dreptunghi', 0, 0, 1, 5], ['dreptunghi', 4, 0, 1, 5], ['arc', 1.5, 0, 0, 1], ['cub', 0, 2, 0, 5], ['cub', 4, 2, 0, 5],
    ['dreptunghi', 1.5, 1, 0, 2], ['acoperis', 1.5, 2, 0, 0], ['triunghi', 0, 3, 0, 0], ['triunghi', 4, 3, 0, 0]] },
].map((m) => {
  const piese = m.piese.map(([fel, x, y, r, c]) => ({ fel, x, y, r: stare(fel, r), c, ...marime(fel, stare(fel, r)) }));
  return { ...m, piese, latime: Math.max(...piese.map((p) => p.x + p.w)), inaltime: Math.max(...piese.map((p) => p.y + p.h)) };
});
/** Câte piese are un model potrivit vârstei, dacă piesele vin deja întoarse și cât de iertătoare e verificarea. */
export function setariAtelier(varsta) {
  const v = [3, 4, 5, 6].includes(Number(varsta)) ? Number(varsta) : 5;
  return {
    piese: { 3: [3, 4], 4: [3, 5], 5: [4, 8], 6: [5, 10] }[v],
    intoarse: v <= 4, // la 3–4 ani piesele din tavă vin în poziția din model; la 5–6 ani copilul le întoarce singur
    toleranta: { 3: 0.6, 4: 0.5, 5: 0.45, 6: 0.4 }[v], // cât poate fi de departe centrul unei piese de locul ei (unități)
    magnet: { 3: 0.75, 4: 0.6, 5: 0.4, 6: 0.3 }[v], // o piesă lăsată aproape de locul ei din model se lipește singură
    grila: grila(v),
    maxPiese: 40,
  };
}
export const modeleVarsta = (varsta) => {
  const [a, b] = setariAtelier(varsta).piese;
  return MODELE.filter((m) => m.piese.length >= a && m.piese.length <= b);
};
/** Piesele modelului puse la locul lor pe scenă (mutate cu ox spre dreapta). */
export const tinte = (model, ox = 0) => model.piese.map((p) => ({ ...p, x: p.x + ox }));
const aceeasiPozitie = (a, b) => a.fel === b.fel && (PIESE[a.fel].stari < 2 || stare(a.fel, a.r) === stare(b.fel, b.r));
const centru = (p) => [p.x + p.w / 2, p.y + p.h / 2];
/**
 * E construit modelul? Fiecare piesă din model are pe scenă o piesă la fel (același fel și aceeași poziție; culoarea nu
 * contează), cu centrul la cel mult `tol` unități de locul ei. Toată construcția poate fi mutată la stânga sau la dreapta.
 * Piesele în plus nu strică. Întoarce { gata, potrivite } (câte piese din model sunt la locul lor, cu cea mai bună mutare).
 */
export function verificaModel(piese, tinteModel, tol = 0.5) {
  const puse = piese.filter((p) => !p.tinut && (p.st === undefined || p.st === 'sta'));
  const mutari = new Set([0]);
  for (const t of tinteModel) for (const p of puse) if (aceeasiPozitie(p, t)) mutari.add(Math.round((p.x - t.x) * 100) / 100);
  let best = 0;
  for (const dx of mutari) {
    const libere = [...puse];
    let n = 0;
    for (const t of [...tinteModel].sort((a, b) => a.y - b.y || a.x - b.x)) {
      const [tx, ty] = centru({ ...t, x: t.x + dx });
      let ales = -1;
      let dist = Infinity;
      libere.forEach((p, i) => {
        if (!aceeasiPozitie(p, t)) return;
        const [cx, cy] = centru(p);
        const d = Math.hypot(cx - tx, cy - ty);
        if (d < dist) { dist = d; ales = i; }
      });
      if (ales >= 0 && dist <= tol) { n++; libere.splice(ales, 1); }
    }
    best = Math.max(best, n);
    if (n === tinteModel.length) return { gata: true, potrivite: n };
  }
  return { gata: false, potrivite: best };
}
/** Magnetul: locul din model (încă neocupat) cel mai apropiat de piesa lăsată, dacă e destul de aproape. */
export function locMagnet(lume, p, tinteModel, raza) {
  const ocupate = new Set();
  for (const q of lume.piese) {
    if (q === p) continue;
    const t = tinteModel.find((t2, i) => !ocupate.has(i) && aceeasiPozitie(q, t2) && Math.abs(q.x - t2.x) < 0.05 && Math.abs(q.y - t2.y) < 0.05);
    if (t) ocupate.add(tinteModel.indexOf(t));
  }
  let best = null;
  let dist = Infinity;
  tinteModel.forEach((t, i) => {
    if (ocupate.has(i) || !aceeasiPozitie(p, t)) return;
    const d = Math.abs(p.x - t.x);
    if (d < dist) { dist = d; best = t; }
  });
  return best && dist <= raza ? best : null;
}

// ------------------------------------------------------------------ construcțiile salvate (galeria)
export const MAX_SALVATE = 30;
/** O construcție ca date: lățimea scenei și piesele (fel, poziție, culoare), rotunjite. */
export const instantaneu = (lume) => ({
  v: 1, W: Math.round(lume.W * 100) / 100,
  piese: lume.piese.filter((p) => !p.tinut).map((p) => ({ f: p.fel, r: p.r, x: Math.round(p.x * 100) / 100, y: Math.round(p.y * 100) / 100, c: p.c })),
});
/** Curăță o construcție venită din afară (serverul o folosește înainte să o păstreze). null = nu e bună.
 *  v: 1 = construcția 2D (piese { f, r, x, y, c }); v: 3 = construcția 🧊 3D (piese { x, y, z, l, w, c } pe placă).
 *  animal: cine locuiește în casă (un abțibild din 📒 Album; serverul verifică dacă e al copilului). */
export function curataConstructie(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.piese)) return null;
  const animal = typeof d.animal === 'string' && /^[a-z0-9-]{1,40}$/.test(d.animal) ? { animal: d.animal } : {};
  if (d.v === 3) {
    const piese = curataPiese3d(d.piese);
    return piese ? { v: 3, piese, ...animal } : null;
  }
  const W = Number(d.W);
  if (!Number.isFinite(W) || W < 4 || W > 40) return null;
  if (!d.piese.length || d.piese.length > 60) return null;
  const piese = [];
  for (const p of d.piese) {
    if (!p || !PIESE[p.f]) return null;
    const x = Number(p.x);
    const y = Number(p.y);
    const c = Number(p.c);
    const r = Number(p.r);
    if (![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 60) || !Number.isInteger(c) || c < 0 || c >= CULORI.length || !Number.isInteger(r) || r < 0 || r > 3) return null;
    piese.push({ f: p.f, r: stare(p.f, r), x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, c });
  }
  return { v: 1, W: Math.round(W * 100) / 100, piese, ...animal };
}

// ------------------------------------------------------------------ 🧊 Construiesc în 3D (piesele cu butoni, pe placă)
/** Culorile și mărimile pieselor 3D pentru cei mici: puține, mari (lățimea 2), ușor de nimerit cu degetul. Placa: 8 butoni
 *  la 3–4 ani, 10 la 5–6 ani (nivelurile g3 și g4 din piese/piese.mjs); de aici limita de 10 de la curățare. */
export const CULORI_3D = ['rosu', 'galben', 'albastru', 'verde', 'portocaliu', 'mov'];
export const MARIMI_3D = (varsta) => (varsta <= 4 ? [[2, 2], [2, 4]] : [[2, 2], [2, 3], [2, 4]]);
export const MAX_PIESE_3D = 120;
function curataPiese3d(lista) {
  if (!lista.length || lista.length > MAX_PIESE_3D) return null;
  const piese = [];
  const ocupat = new Set();
  for (const p of lista) {
    if (!p || typeof p !== 'object') return null;
    const [x, y, z, l, w] = [p.x, p.y, p.z, p.l, p.w].map(Number);
    if (![x, y, z, l, w].every(Number.isInteger) || !CULORI_3D.includes(p.c)) return null;
    if (l < 1 || w < 1 || l > 4 || w > 4 || x < 0 || y < 0 || z < 0 || z > 24 || x + l > 10 || y + w > 10) return null;
    for (let dx = 0; dx < l; dx++) for (let dy = 0; dy < w; dy++) {
      const k = `${x + dx},${y + dy},${z}`;
      if (ocupat.has(k)) return null; // două piese în același loc: nu e o construcție adevărată
      ocupat.add(k);
    }
    piese.push({ x, y, z, l, w, c: p.c });
  }
  return piese;
}

// ------------------------------------------------------------------ 🐾 animalul din album se mută în casă
/** Abțibildurile din 📒 Album care pot locui într-o casă: animalele, păsările și gâzele (nu iazul, barca, cuibul, peștele). */
const NU_LOCUIESC = new Set(['iaz', 'barca', 'cuibul', 'pestele']);
export const poateLocui = (e) => !!e && ['animale', 'pasari', 'iaz'].includes(e.grup) && !NU_LOCUIESC.has(e.id) && !!e.emoji;
/**
 * E o casă? Unde stă animalul? 2D: o construcție cu acoperiș (acoperișul sau triunghiul cu vârful în sus) pus peste altă
 * piesă; animalul stă pe pământ, sub acoperiș. 3D: cel puțin 3 piese și măcar una pe rândul al doilea (pereți);
 * animalul stă în fața casei, la mijloc. null = nu e (încă) o casă.
 */
export function locCasa(d) {
  if (!d || !Array.isArray(d.piese)) return null;
  if (d.v === 3) {
    if (d.piese.length < 3 || !d.piese.some((p) => p.z >= 1)) return null;
    const x0 = Math.min(...d.piese.map((p) => p.x));
    const x1 = Math.max(...d.piese.map((p) => p.x + p.l));
    const y1 = Math.max(...d.piese.map((p) => p.y + p.w));
    return { x: (x0 + x1) / 2, y: y1, z: 0 };
  }
  if (d.piese.length < 3) return null;
  const acoperis = d.piese.filter((p) => (p.f === 'acoperis' || p.f === 'triunghi') && stare(p.f, p.r) === 0 && p.y >= 0.9)
    .sort((a, b) => a.y - b.y)[0];
  if (!acoperis) return null;
  return { x: acoperis.x + PIESE[acoperis.f].w / 2, y: 0 };
}
export const eCasa = (d) => !!locCasa(d);

/** O lume din construcția salvată (piesele stau unde au fost lăsate). */
export function dinInstantaneu(d, W = d.W) {
  const lume = lumeNoua(Math.max(W, d.W));
  for (const q of d.piese) {
    const p = piesaNoua(lume, q.f, { x: q.x, y: q.y, r: q.r, c: q.c });
    p.st = 'sta';
  }
  lume.miscare = true;
  return lume;
}

/** Tot ce poate spune Kooli în atelier (testul verifică fișierul înregistrat al fiecăruia). */
export function texteAtelier() {
  return [...Object.values(SPUNE_ATELIER), ...LAUDE_ATELIER, ...Object.values(PIESE).map((p) => p.nume), ...MODELE.map((m) => m.nume), ...CULORI.map((c) => c.nume)].filter(Boolean);
}

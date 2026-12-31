// 🏞️ Decorurile poveștilor adevărate (istoria României și a lumii, geografie, natură, „cum funcționează”):
// dealurile cu vii și pruni, râul cu podul de lemn, Delta Dunării, deșertul cu oaza, atelierul de casă, cetatea de piatră.
// Fiecare decor e locul întreg al paginii (400 × 300), în trei momente: noapte (implicit), seară și zi.
// Contractul: desen(o) → { spate, rama, fata, sol, cer }. Personajele și lucrurile de pe cer le pune compune.mjs.
// Ca în decoruri-natura.mjs: culorile pornesc de la cele de zi, se nuanțează după moment și se estompează
// spre orizont după depărtare (straturile mostrei aprobate).
import { uid } from './baza.mjs';

// ---------------------------------------------------------------- ajutoare
const r1 = (n) => Math.round(n * 10) / 10;
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const amesteca = (a, b, t) => {
  if (!t) return a;
  const A = hex(a);
  const B = hex(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};
/** Un șir de numere „la întâmplare”, dar mereu aceleași pentru aceeași variantă. */
function aleator(v = 0, sare = 1) {
  let a = ((v | 0) * 2654435761 + sare * 97) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Momentele zilei (aceleași ca în decoruri-natura.mjs, ca paginile să se lege între ele). */
const MOMENTE = {
  noapte: { sus: '#0b1534', mij: '#1d2f63', jos: '#2b3f78', nuanta: '#0f1d46', cat: 0.6, ceata: '#30447c', stele: 52, geam: '#ffd98a', noapte: true },
  seara: { sus: '#2f2c6a', mij: '#9a5288', jos: '#f4a468', nuanta: '#4b2d5c', cat: 0.32, ceata: '#d7909a', stele: 9, geam: '#ffd98a' },
  zi: { sus: '#62ace4', mij: '#9fd2f1', jos: '#e2f3fb', nuanta: '#000000', cat: 0, ceata: '#d2eaf6', stele: 0, geam: '#d8ecf6', zi: true },
};
function moment(timp) {
  const t = MOMENTE[timp] || MOMENTE.noapte;
  return { ...t, timp: MOMENTE[timp] ? timp : 'noapte', c: (zi, dep = 0) => amesteca(amesteca(zi, t.nuanta, t.cat), t.ceata, dep) };
}

const STIL_D = `<style>.il-d-val{animation:il-d-val 7s ease-in-out infinite alternate}
@keyframes il-d-val{from{transform:translateX(-6px)}to{transform:translateX(6px)}}
.il-d-sclipire{animation:il-d-scl 3.4s ease-in-out infinite}
@keyframes il-d-scl{0%,100%{opacity:.15}50%{opacity:.8}}
.il-d-curge{animation:il-d-curge 9s linear infinite}
@keyframes il-d-curge{0%{transform:translate(4px,-2px);opacity:0}20%,80%{opacity:1}100%{transform:translate(-14px,6px);opacity:0}}</style>`;

/** Cerul: degradeu până la orizont, stele mici noaptea (câteva și seara), strălucire caldă la orizont seara. */
function cer(t, v, { orizont = 200, stele = t.stele, sus, mij, jos, cald = '#ffd6a0' } = {}) {
  const g = uid('dacer');
  let s = `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${orizont}"><stop offset="0" stop-color="${sus || t.sus}"/><stop offset=".55" stop-color="${mij || t.mij}"/><stop offset="1" stop-color="${jos || t.jos}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>`;
  const rnd = aleator(v, 7);
  const gr = ['', '', '', ''];
  for (let i = 0; i < stele; i++) {
    const x = r1(rnd() * 400);
    const y = r1(4 + rnd() * (orizont - 30) * (t.noapte ? 1 : 0.5));
    gr[i % 4] += `<circle cx="${x}" cy="${y}" r="${r1(0.55 + rnd() * 0.75)}"/>`;
  }
  if (stele) s += `<g fill="#e4eaff"><g opacity=".4">${gr[0]}</g><g opacity=".6">${gr[1]}</g><g opacity=".8">${gr[2]}</g><g class="il-clipeste" opacity=".85">${gr[3]}</g></g>`;
  if (!t.noapte && !t.zi) {
    const h = uid('dastr');
    s += `<defs><radialGradient id="${h}"><stop offset="0" stop-color="${cald}" stop-opacity=".75"/><stop offset="1" stop-color="#ffb07a" stop-opacity="0"/></radialGradient></defs><ellipse cx="${v % 2 ? 110 : 290}" cy="${orizont}" rx="230" ry="70" fill="url(#${h})"/>`;
  }
  return s;
}

/** Conturul unui deal pe toată lățimea: puncte [x,y] unite cu curbe moi (doar „d”). */
function dealD(puncte, jos = 300) {
  let d = `M-10 ${puncte[0][1]}`;
  for (let i = 0; i < puncte.length - 1; i++) {
    const [x0, y0] = i === 0 ? [-10, puncte[0][1]] : puncte[i];
    const [x1, y1] = puncte[i + 1];
    const mx = r1((x0 + x1) / 2);
    d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return `${d} L410 ${puncte[puncte.length - 1][1]} V${jos} H-10Z`;
}
const deal = (puncte, culoare, jos = 300) => `<path d="${dealD(puncte, jos)}" fill="${culoare}"/>`;
/** O curbă netedă prin puncte (Catmull-Rom → Bézier), fără M la început dacă legat=true. */
function neted(pt, legat = false) {
  let d = legat ? `L${r1(pt[0][0])} ${r1(pt[0][1])}` : `M${r1(pt[0][0])} ${r1(pt[0][1])}`;
  for (let i = 0; i < pt.length - 1; i++) {
    const p0 = pt[i - 1] || pt[i];
    const p1 = pt[i];
    const p2 = pt[i + 1];
    const p3 = pt[i + 2] || p2;
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}
/** Oglindește peisajul (nu și cerul) pentru variantele impare, ca paginile la rând să nu fie identice. */
const oglinda = (v, s) => (v % 2 ? `<g transform="translate(400 0) scale(-1 1)">${s}</g>` : s);

// ---------------------------------------------------------------- copaci, plante, lucruri mici
const BRADUT = 'M0 -46L-8 -30L-4 -30L-11 -15L-6 -15L-14 0H14L6 -15L11 -15L4 -30L8 -30Z';
function randBrazi(t, { y, x0 = -10, x1 = 410, pas = 13, s = 0.5, dep = 0.6, v = 0, golDe = null, golLa = null, verde = '#2f7350', unde = null }) {
  const rnd = aleator(v, 11 + Math.round(y));
  const id = uid('dabr');
  let p = `<defs><path id="${id}" d="${BRADUT}"/></defs>`;
  for (let x = x0; x <= x1; x += pas * (0.75 + rnd() * 0.5)) {
    if (golDe != null && x > golDe && x < golLa) continue;
    const yy = r1((unde ? unde(x) : y) + rnd() * 4);
    p += `<use href="#${id}" transform="translate(${r1(x)} ${yy}) scale(${r2(s * (0.75 + rnd() * 0.5))})"/>`;
  }
  return `<g fill="${t.c(verde, dep)}">${p}</g>`;
}
/** Pomi rotunzi mici, departe (livezi pe deal): un cerc pe un trunchi subțire. */
function pomisori(t, puncte, { dep = 0.5, s = 1, frunza = '#4f9a4e', fructe = null } = {}) {
  const f = t.c(frunza, dep);
  const tr = t.c('#6e4a2e', dep);
  const fr = fructe ? t.c(fructe, dep) : '';
  return puncte.map(([x, y], i) => {
    const k = r2(s * (0.85 + (i % 3) * 0.12));
    return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${k})"><rect x="-1" y="-6" width="2" height="6" fill="${tr}"/><circle cy="-10" r="6" fill="${f}"/><path d="M-6 -9a6 6 0 0 0 12 0a6 4 0 0 1 -12 0Z" fill="#000" opacity=".15"/>${fr ? `<circle cx="-2.5" cy="-11" r="1.1" fill="${fr}"/><circle cx="2.2" cy="-8.5" r="1.1" fill="${fr}"/>` : ''}</g>`;
  }).join('');
}
/** Copac cu frunze (foios), cu tălpile în (x,y). fructe: culoare (prune, mere) sau nimic. */
function foios(x, y, s, t, { dep = 0, frunza = '#4f9a4e', fructe = null, leg = false, d = 0, v = 0 } = {}) {
  const f = t.c(frunza, dep);
  const u = t.c(amesteca(frunza, '#0f2a20', 0.45), dep);
  let fr = '';
  if (fructe) {
    const rnd = aleator(v, 5);
    const loc = [[-22, -66], [-6, -84], [14, -70], [24, -58], [-14, -52], [4, -98], [-28, -80], [20, -88], [0, -62], [-32, -60], [30, -76]];
    for (const [fx, fy] of loc) fr += `<ellipse cx="${r1(fx + rnd() * 4)}" cy="${r1(fy + rnd() * 4)}" rx="3" ry="3.6" fill="${t.c(fructe, dep)}"/>`;
  }
  const g = `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M-7 0L-5 -40L-16 -58L-12 -61L-2 -49L-1 -68H4L4 -50L13 -62L17 -59L6 -40L8 0Z" fill="${t.c('#6e4a2e', dep)}"/>
<circle cx="0" cy="-80" r="30" fill="${f}"/><circle cx="-26" cy="-64" r="22" fill="${f}"/><circle cx="26" cy="-64" r="22" fill="${f}"/><circle cx="-14" cy="-96" r="20" fill="${f}"/><circle cx="16" cy="-94" r="21" fill="${f}"/>
<path d="M-46 -60a22 22 0 0 0 40 12a30 30 0 0 0 30 2a22 22 0 0 0 24 -18a22 22 0 0 1 -34 6a30 30 0 0 1 -30 -2a22 22 0 0 1 -30 0Z" fill="${u}" opacity=".55"/>
<circle cx="-14" cy="-100" r="8" fill="#fff" opacity="${t.noapte ? 0.07 : 0.16}"/>${fr}</g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${d}s">${g}</g>` : g;
}
/** Plop (copac înalt și subțire), departe, pe malul râului. */
function plop(x, y, s, t, { dep = 0.4 } = {}) {
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><rect x="-1.5" y="-8" width="3" height="8" fill="${t.c('#6e4a2e', dep)}"/><path d="M0 -62q-9 18 -8 40q1 14 8 16q7 -2 8 -16q1 -22 -8 -40Z" fill="${t.c('#4a8a4e', dep)}"/><path d="M0 -62q9 18 8 40q-1 14 -8 16Z" fill="#000" opacity=".14"/></g>`;
}
/** Salcie pletoasă, cu tălpile în (x,y): coroană rotundă și ramuri care atârnă până aproape de apă. */
function salcie(x, y, s, t, { dep = 0, leg = false, d = 0 } = {}) {
  const f = t.c('#7aa84e', dep);
  const u = t.c('#55843c', dep);
  const l = t.c('#9cc466', dep);
  let fire = '';
  for (let i = 0; i < 13; i++) {
    const fx = -40 + i * 6.6;
    const lung = 46 + Math.sin(i * 1.7) * 10 + (Math.abs(fx) < 20 ? 8 : 0);
    fire += `M${r1(fx)} -88q${r1(fx * 0.25)} ${r1(lung * 0.5)} ${r1(fx * 0.12)} ${r1(lung)}`;
  }
  const g = `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M-8 0q2 -30 -2 -60q-8 -10 -14 -14l3 -3q8 4 13 10q2 -10 0 -20h6q0 12 2 18q6 -8 14 -10l2 3q-10 6 -12 14q-2 30 2 62Z" fill="${t.c('#6a4a30', dep)}"/>
<ellipse cx="0" cy="-90" rx="44" ry="22" fill="${u}"/><path d="${fire}" stroke="${f}" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="-94" rx="40" ry="18" fill="${f}"/>
<path d="M${-30} -96q6 18 4 36M-12 -100q4 22 2 46M10 -100q-2 22 2 44M28 -96q-6 16 -2 34" stroke="${l}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".7"/><ellipse cx="-12" cy="-102" rx="12" ry="5" fill="#fff" opacity="${t.noapte ? 0.06 : 0.14}"/></g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${d}s">${g}</g>` : g;
}
/** O tufă rotundă, cu baza în (x,y). */
function tufa(x, y, s, t, { culoare = '#4c8f47', dep = 0, flori = null } = {}) {
  const c = t.c(culoare, dep);
  const u = t.c(amesteca(culoare, '#0f2a20', 0.45), dep);
  const fl = flori ? `<g fill="${t.c(flori, dep)}"><circle cx="-12" cy="-16" r="2.6"/><circle cx="4" cy="-24" r="2.6"/><circle cx="14" cy="-12" r="2.6"/><circle cx="-2" cy="-10" r="2.6"/></g>` : '';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity=".15"/><circle cx="-12" cy="-10" r="12" fill="${c}"/><circle cx="10" cy="-11" r="13" fill="${c}"/><circle cx="0" cy="-19" r="13" fill="${c}"/><path d="M-24 -8a12 12 0 0 0 46 0a13 13 0 0 1 -22 6a12 12 0 0 1 -24 -6Z" fill="${u}" opacity=".6"/>${fl}</g>`;
}
/** Smocuri de iarbă (pentru stratul din față, foarte jos). */
function iarba(t, { y = 300, culoare = '#3f7f3c', locuri = [12, 70, 128, 262, 318, 384], h = 16 } = {}) {
  const c = t.c(culoare);
  const H = (f) => r1(h * f);
  return `<g fill="${c}">${locuri.map((x) => `<path d="M${x - 9} ${y}q4 -${H(0.7)} 2 -${h}q3 ${H(0.5)} 3 ${H(0.8)}q2 -${H(0.9)} 6 -${H(1.15)}q-1 ${H(0.6)} 1 ${H(1.1)}q4 -${H(0.5)} 7 -${H(0.75)}q-2 ${H(0.4)} -1 ${H(0.75)}Z"/>`).join('')}</g>`;
}
/** Licurici (noaptea și seara): puncte calde care clipesc. */
function licurici(t, puncte) {
  if (t.zi) return '';
  return puncte.map(([x, y], i) => `<g class="il-clipeste" style="animation-delay:${r1(i * 0.7)}s"><circle cx="${x}" cy="${y}" r="5" fill="#fff3a0" opacity=".25"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff6b8"/></g>`).join('');
}
/** O piatră rotunjită, cu baza în (x,y). */
function piatra(x, y, s, t, { dep = 0, culoare = '#9aa0a6' } = {}) {
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><ellipse cx="2" cy="0" rx="20" ry="3" fill="#000" opacity=".15"/><path d="M-18 0q-1 -9 7 -13q9 -5 18 -2q10 3 12 15Z" fill="${t.c(culoare, dep)}"/><path d="M8 -14q10 3 11 14H5q7 -6 3 -14Z" fill="#000" opacity=".16"/><ellipse cx="-6" cy="-9" rx="5" ry="2" fill="#fff" opacity=".25"/></g>`;
}
/** Flori mici, puncte colorate pe pajiște. */
function floricele(t, rnd, n, { x0 = 40, x1 = 360, y0 = 232, y1 = 270, culori = ['#f4c74e', '#f6f2e8', '#b79be0', '#e98fae'], v = 0, ocol = null } = {}) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    if (ocol && ocol(x, y)) continue;
    s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.8" fill="${t.c(culori[(i + v) % culori.length])}"/>`;
  }
  return s;
}
/** Căsuță mică, departe, cu fereastra luminată noaptea și seara (și fum din horn). */
function casuta(x, y, s, t, { dep = 0.2, perete = '#e9d2a6', acoperis = '#b5573f' } = {}) {
  const geam = t.zi ? t.geam : '#ffd98a';
  const lum = t.zi ? '' : `<g opacity=".2"><circle cx="-6.5" cy="-14" r="12" fill="#ffd98a" class="il-licar"/></g>`;
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><rect x="-20" y="-27" width="40" height="27" fill="${t.c(perete, dep)}"/><path d="M-20 -27h40v27h-6z" fill="#000" opacity=".1"/>
<rect x="8" y="-46" width="7" height="14" fill="${t.c('#7a5040', dep)}"/><path d="M-26 -26L0 -46L26 -26Z" fill="${t.c(acoperis, dep)}"/>
${lum}<rect x="-12" y="-19" width="11" height="10" rx="1.5" fill="${geam}" class="il-licar"/><path d="M-6.5 -19v10M-12 -14h11" stroke="${t.c('#6a4a34', dep)}" stroke-width="1.2"/>
<rect x="5" y="-16" width="8" height="16" rx="1" fill="${t.c('#8a5a3a', dep)}"/>
<g class="il-pluteste" fill="${t.zi ? '#ffffff' : '#a8b4d8'}" opacity=".4"><circle cx="12" cy="-52" r="3.5"/><circle cx="16" cy="-60" r="4.5"/><circle cx="22" cy="-70" r="5.5"/></g></g>`;
}
/** Sclipiri pe apă (mici, care se aprind și se sting). */
const sclipiri = (t, puncte) => `<g class="il-d-sclipire" fill="${t.zi ? '#ffffff' : '#fff3c4'}">${puncte.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.1 : 1.3}" style="animation-delay:${r1(i * 0.6)}s"/>`).join('')}</g>`;
/** Stuf (trestie) cu panicule pufoase, cu baza în (x,y); h = înălțimea. */
function stuf(x, y, h, t, { dep = 0, n = 7, leg = true, d = 0 } = {}) {
  const tul = t.c('#7d9a4a', dep);
  const tulU = t.c('#5f7f3a', dep);
  const pan = t.c('#c9a46a', dep);
  let q = '';
  const lat = (n - 1) * 2.5;
  if (h > 30) {
    let fr = '';
    for (let i = 0; i < n; i++) {
      const dx = r1(-lat + (i * lat * 2) / Math.max(1, n - 1));
      const sp = dx >= 0 ? 1 : -1;
      const hh = r1(h * (0.3 + ((i * 29) % 7) / 30));
      fr += `M${r1(dx - 2)} 0q${r1(sp * 2)} ${r1(-hh * 0.6)} ${r1(sp * hh * 0.35)} ${-hh}q${r1(-sp * hh * 0.12)} ${r1(hh * 0.5)} ${r1(-sp * hh * 0.35 + 4)} ${hh}Z`;
    }
    q += `<path d="${fr}" fill="${tulU}"/>`;
  }
  const tije = ['', ''];
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 5;
    const hh = h * (0.72 + ((i * 37) % 10) / 34);
    const cx = dx + (dx >= 0 ? 4 : -4) + ((i * 13) % 5) - 2;
    tije[i % 2] += `M${r1(dx)} 0Q${r1(dx)} ${r1(-hh * 0.6)} ${r1(cx)} ${r1(-hh)}`;
    if (i % 2 === 0) q += `<ellipse cx="${r1(cx + (cx > dx ? 1.5 : -1.5))}" cy="${r1(-hh - 6)}" rx="3" ry="8" transform="rotate(${cx > dx ? 14 : -14} ${r1(cx)} ${r1(-hh - 6)})" fill="${pan}"/>`;
    // frunze lungi, înclinate
    if (i % 3 === 1) q += `<path d="M${r1(dx)} ${r1(-hh * 0.35)}q${dx >= 0 ? 10 : -10} -6 ${dx >= 0 ? 18 : -18} 2q${dx >= 0 ? -9 : 9} -2 ${dx >= 0 ? -18 : 18} 0Z" fill="${tul}"/>`;
  }
  q += `<g stroke-width="2" fill="none" stroke-linecap="round"><path d="${tije[0]}" stroke="${tul}"/><path d="${tije[1]}" stroke="${tulU}"/></g>`;
  const g = `<g transform="translate(${r1(x)} ${r1(y)})">${q}</g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${r1(d)}s">${g}</g>` : g;
}
/** Un nufăr pe apă (frunză rotundă cu o crestătură și, uneori, floarea albă sau galbenă). */
function nufar(x, y, s, t, { floare = null, frunza = '#4f9a52', apa = '#3f86b0' } = {}) {
  const fl = floare ? `<g transform="translate(-2 -2)"><path d="M-6 0q0 -6 2 -8q2 3 4 3q2 0 4 -3q2 2 2 8Z" fill="${t.c(floare)}"/><path d="M-2 0q0 -6 2 -9q2 3 2 9Z" fill="${t.c(amesteca(floare, '#ffffff', 0.5))}"/><circle cx="0" cy="-3" r="1.2" fill="${t.c('#f4c74e')}"/></g>` : '';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M0 0a14 5 0 1 0 0.1 0Z" fill="${t.c(frunza)}"/><path d="M0 0l9 -3a14 5 0 0 0 -9 -2Z" fill="${apa}"/>${fl}</g>`;
}
/** Un șir de unde pe apă, care se mișcă încet. */
function unde(t, linii, { op, w = 1.5, k = 0 } = {}) {
  const c = t.zi ? '#ffffff' : '#fff3c4';
  const d = linii.map(([x, y, l]) => `M${x} ${y}h${l}`).join('');
  return `<path class="il-d-val" style="animation-delay:${-k * 1.7}s" d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op ?? (t.zi ? 0.5 : 0.3)}"/>`;
}

// ---------------------------------------------------------------- 1. dealurile cu vii și livezi
/** Rânduri de vie pe un deal: linii punctate (butucii), tăiate după forma dealului. */
function randuriVie(t, d, { y0, y1, pas = 6, dep = 0.3, inclinare = 0.06, x0 = -10, x1 = 410 }) {
  const id = uid('davie');
  let rd = '';
  for (let y = y0; y <= y1; y += pas) rd += `M${x0} ${r1(y)}q${r1((x1 - x0) / 2)} ${r1(-(x1 - x0) * inclinare)} ${x1 - x0} ${r1((x1 - x0) * inclinare * 0.4)}`;
  const w = r1(Math.max(1.6, pas * 0.45));
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})"><path d="${rd}" stroke="${t.c('#4f8a3a', dep)}" stroke-width="${w}" stroke-dasharray="${r1(w * 0.9)} ${r1(w * 0.7)}" stroke-linecap="round" fill="none"/><path d="${rd}" transform="translate(0 ${r1(w * 0.8)})" stroke="#000" stroke-width="${r1(w * 0.5)}" fill="none" opacity=".08"/></g>`;
}
/** Butuci de vie pe araci, în prim-plan (pe o margine), cu ciorchini. */
function spalier(x, y, t, { n = 4, pas = 18, s = 1, struguri = '#6a4a9a' } = {}) {
  const lemn = t.c('#8a6040');
  const f = t.c('#5c9a44');
  const fu = t.c('#477f36');
  const st = t.c(struguri);
  let q = `<path d="M-6 -44H${r1(n * pas - pas + 6)}M-6 -30H${r1(n * pas - pas + 6)}" stroke="${t.c('#b9b2a2')}" stroke-width=".9" opacity=".7"/>`;
  q += `<rect x="-10" y="-52" width="${(n - 1) * pas + 20}" height="20" rx="10" fill="${fu}"/>`;
  for (let i = 0; i < n; i++) {
    const cx = i * pas;
    q += `<rect x="${cx - 1.5}" y="-50" width="3" height="50" rx="1" fill="${lemn}"/>`;
    q += `<g fill="${i % 2 ? fu : f}"><circle cx="${cx - 6}" cy="-44" r="7"/><circle cx="${cx + 5}" cy="-46" r="7.5"/><circle cx="${cx}" cy="-36" r="7"/><circle cx="${cx + 9}" cy="-33" r="5"/></g>`;
    q += `<g fill="${st}"><circle cx="${cx - 4}" cy="-27" r="2.2"/><circle cx="${cx}" cy="-27" r="2.2"/><circle cx="${cx - 2}" cy="-23.6" r="2.2"/><circle cx="${cx + 2}" cy="-24" r="2"/><circle cx="${cx}" cy="-20.4" r="2"/></g><circle cx="${cx - 3}" cy="-28" r=".8" fill="#fff" opacity=".5"/>`;
  }
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><ellipse cx="${r1((n - 1) * pas / 2)}" cy="0" rx="${r1(n * pas / 2 + 4)}" ry="3" fill="#000" opacity=".14"/>${q}</g>`;
}

function dealDecor(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 21);
  let p = '';
  // depărtarea: dealuri line, pale, cu livezi (puncte) și o pădure pe culme
  p += deal([[0, 170], [100, 160], [210, 172], [320, 156], [400, 166]], t.c('#7aa876', 0.78));
  p += randBrazi(t, { y: 166, x0: 250, x1: 400, pas: 8, s: 0.34, dep: 0.74, v, unde: (x) => 164 - Math.sin((x - 250) / 40) * 5 });
  const d1 = dealD([[0, 186], [90, 172], [190, 186], [300, 176], [400, 184]]);
  p += `<path d="${d1}" fill="${t.c('#86b46a', 0.55)}"/>`;
  p += randuriVie(t, d1, { y0: 170, y1: 196, pas: 4.5, dep: 0.55, inclinare: 0.03, x0: 110, x1: 296 });
  p += pomisori(t, [[300, 184], [314, 182], [328, 181], [306, 191], [320, 189], [370, 186], [384, 187], [376, 193]], { dep: 0.55, s: 0.6, frunza: '#4f8f4c' });
  p += casuta(350, 186, 0.42, t, { dep: 0.45 });
  // dealul din mijloc: via în rânduri pe coasta din stânga și livada de pruni în dreapta
  const d2 = dealD([[0, 196], [70, 184], [170, 204], [280, 196], [400, 186]]);
  p += `<path d="${d2}" fill="${t.c('#8fbe6a', 0.32)}"/>`;
  p += randuriVie(t, d2, { y0: 184, y1: 216, pas: 5.5, dep: 0.32, inclinare: 0.05, x0: 40, x1: 214 });
  p += `<path d="M214 216q8 -10 20 -16" stroke="${t.c('#c9b07a', 0.32)}" stroke-width="2.4" fill="none" opacity=".6"/>`;
  p += pomisori(t, [[280, 203], [298, 200], [316, 198], [334, 195], [352, 193], [370, 191], [290, 211], [308, 208], [326, 205], [344, 203], [362, 200], [384, 197]], { dep: 0.3, s: 0.95, frunza: '#5a9a4e', fructe: '#5a4a9a' });
  p += casuta(240, 202, 0.5, t, { dep: 0.32, perete: '#f1e3c4', acoperis: '#8a5a44' });
  // pajiștea din față, unde stau personajele
  p += deal([[0, 226], [140, 218], [270, 226], [400, 216]], t.c('#78b257'));
  p += `<ellipse cx="200" cy="260" rx="186" ry="28" fill="${t.c('#86bd62')}"/>`;
  p += `<path d="M228 300q-10 -22 2 -36q12 -14 -2 -30q-4 -4 2 -8" stroke="${t.c('#c9b07a')}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".45"/>`;
  p += floricele(t, rnd, 14, { y0: 234, y1: 272, v, ocol: (x) => Math.abs(x - 228) < 12 });
  // margini: un prun mare cu prune brumării (stânga) și vița de vie pe araci (dreapta)
  p += foios(46, 262, 1.12, t, { fructe: '#5c4aa0', frunza: '#4f9a4e', leg: true, d: 0.4, v });
  p += tufa(98, 258, 0.75, t, { flori: '#f6f2e8' });
  p += spalier(330, 262, t, { n: 4, pas: 19, s: 1.08 });
  p += `<g transform="translate(110 268)"><path d="M-8 0q-1 -6 3 -8h10q4 2 3 8Z" fill="${t.c('#b97a4a')}"/><path d="M-9 -8h18" stroke="${t.c('#8a5a34')}" stroke-width="2"/><g fill="${t.c('#5c4aa0')}"><circle cx="-4" cy="-10" r="2.6"/><circle cx="1" cy="-11" r="2.6"/><circle cx="5" cy="-9" r="2.4"/><circle cx="-1" cy="-13" r="2.4"/></g></g>`;
  p += licurici(t, [[150, 204], [276, 214], [120, 182], [350, 176], [190, 226]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 186 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { culoare: '#4f8f44', locuri: [10, 66, 130, 280, 336, 392], h: 14 }),
    sol: 252,
    cer: { x: 70, y: 14, w: 260, h: 108 },
  };
}

// ---------------------------------------------------------------- 2. râul cu sălcii și podul de lemn
function rau(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 22);
  const apa = t.c('#5aa6c8');
  const apaJos = t.c('#3f86b0');
  let p = '';
  // dealurile din depărtare, cu o vale în mijloc, de unde vine râul
  p += deal([[0, 172], [110, 160], [200, 184], [290, 158], [400, 170]], t.c('#6f9f78', 0.76));
  p += randBrazi(t, { y: 176, pas: 10, s: 0.42, dep: 0.7, v, golDe: 160, golLa: 246, unde: (x) => 172 - Math.sin(x / 50) * 4 + (Math.abs(x - 200) < 60 ? 6 : 0) });
  p += deal([[0, 192], [100, 182], [200, 192], [310, 180], [400, 190]], t.c('#7fb06a', 0.5));
  p += `<g opacity=".7"><path d="M250 190q50 -9 110 -12l6 4q-56 4 -112 13Z" fill="${t.c('#d8c06a', 0.5)}"/><path d="M30 186q40 -6 80 -6l8 5q-42 2 -84 6Z" fill="${t.c('#a8c46a', 0.5)}"/></g>`;
  p += plop(150, 192, 0.5, t, { dep: 0.5 }) + plop(160, 193, 0.42, t, { dep: 0.5 }) + plop(262, 192, 0.55, t, { dep: 0.5 }) + plop(274, 191, 0.46, t, { dep: 0.5 });
  // malul celălalt, verde, și pajiștea din față
  p += deal([[0, 208], [130, 200], [260, 206], [400, 198]], t.c('#78b257', 0.2));
  // râul: vine din depărtare (îngust), se lărgește spre noi și cotește spre stânga
  const cent = [[203, 182, 4], [184, 187, 9], [206, 193, 14], [213, 201, 19], [208, 208, 25], [180, 215, 31], [118, 221, 38], [34, 226, 44], [-40, 228, 48]];
  const sus = [];
  const jos = [];
  cent.forEach(([x, y, w], i) => {
    const a = cent[Math.max(0, i - 1)];
    const b = cent[Math.min(cent.length - 1, i + 1)];
    const dxn = -(b[1] - a[1]);
    const dyn = b[0] - a[0];
    const l = Math.hypot(dxn, dyn) || 1;
    const nx = dxn / l;
    const ny = dyn / l;
    sus.push([x - nx * w * 0.5, y - ny * w * 0.5]);
    jos.push([x + nx * w * 0.5, y + ny * w * 0.5]);
  });
  const rd = `${neted(sus)}${neted(jos.reverse(), true)}Z`;
  const g = uid('darau');
  p += `<path d="${rd}" fill="${t.c('#c9b07a')}" stroke="${t.c('#c9b07a')}" stroke-width="3" stroke-linejoin="round" opacity=".9"/>`;
  p += `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="186" x2="0" y2="250"><stop offset="0" stop-color="${amesteca(apa, t.jos, 0.3)}"/><stop offset="1" stop-color="${apaJos}"/></linearGradient></defs><path d="${rd}" fill="url(#${g})"/>`;
  // curgerea: dâre care alunecă la vale
  const sc = t.zi ? '#ffffff' : '#fff3c4';
  p += `<g stroke="${sc}" stroke-linecap="round" fill="none" opacity="${t.zi ? 0.55 : 0.35}">${[[190, 188, 5, -5], [204, 196, 6, -3], [206, 206, 8, 0], [176, 214, 12, -2], [120, 222, 16, -4.5], [60, 226, 18, -6.5], [150, 218, 10, -1], [90, 230, 14, -3.4], [30, 232, 14, -7.8]].map(([x, y, l, dl]) => `<path class="il-d-curge" style="animation-delay:${dl}s" d="M${x} ${y}q${r1(l / 2)} -1.4 ${l} 0" stroke-width="1.6"/>`).join('')}</g>`;
  p += sclipiri(t, [[188, 188], [210, 194], [208, 208], [160, 216], [96, 224], [60, 230]]);
  // podul de lemn, departe, peste râul îngust
  const lemn = t.c('#a0703f', 0.3);
  const lemnU = t.c('#7c4e2b', 0.3);
  p += `<g transform="translate(213 199) scale(1.1)"><path d="M-22 4q22 -12 44 0v3q-22 -10 -44 0Z" fill="${lemn}"/><path d="M-22 7q22 -10 44 0" stroke="${lemnU}" stroke-width="1" fill="none"/><path d="M-20 2q20 -12 40 0M-20 -4q20 -12 40 0" stroke="${lemnU}" stroke-width="1.2" fill="none"/><path d="M-20 2v-6M-10 -3v-7M0 -5v-6M10 -3v-7M20 2v-6" stroke="${lemnU}" stroke-width="1.4"/><path d="M-14 6v6M14 6v6" stroke="${lemnU}" stroke-width="2"/></g>`;
  // malul din față: pietricele, nisip, pajiște
  p += `<path d="M-10 238q40 -4 90 -8q60 -6 120 -10q100 -4 210 -6V300H-10Z" fill="${t.c('#72ad55')}"/>`;
  p += `<path d="M-10 238q40 -4 90 -8q60 -6 120 -10q20 -1 34 0q-14 3 -34 4q-60 4 -120 10q-50 4 -90 8Z" fill="${t.c('#c9b07a')}" opacity=".6"/>`;
  p += `<ellipse cx="210" cy="264" rx="176" ry="26" fill="${t.c('#80b860')}" opacity=".85"/>`;
  p += `<g fill="${t.c('#a7a59e')}"><ellipse cx="96" cy="234" rx="4" ry="2"/><ellipse cx="108" cy="232" rx="2.6" ry="1.5"/><ellipse cx="62" cy="238" rx="3" ry="1.7"/></g>`;
  p += floricele(t, rnd, 12, { x0: 110, x1: 340, y0: 236, y1: 274, v });
  // sălciile: una mare pe malul din stânga (atârnă spre apă), una în dreapta; papură la mal
  p += salcie(352, 214, 0.62, t, { dep: 0.18, leg: true, d: 1 });
  p += salcie(28, 252, 1.22, t, { leg: true, d: 0.2 });
  p += stuf(84, 240, 30, t, { n: 5, d: 0.5 }) + stuf(70, 244, 24, t, { n: 4, d: 1.1 });
  p += tufa(372, 262, 1.1, t, { flori: '#f6f2e8' }) + piatra(318, 268, 1, t) + piatra(130, 272, 0.8, t);
  p += licurici(t, [[110, 206], [300, 196], [240, 214], [330, 230]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 188 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [14, 80, 300, 360, 396], h: 15 }),
    sol: 254,
    cer: { x: 70, y: 14, w: 260, h: 110 },
  };
}

// ---------------------------------------------------------------- 3. Delta Dunării
function delta(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const apa = t.c('#5aa6c0');
  const apaJos = t.c('#3a7fa6');
  const g = uid('dadelta');
  let p = '';
  // apa până la orizont (deltă: totul e plat), cu ostroave de stuf și sălcii departe
  p += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${amesteca(apa, t.jos, 0.45)}"/><stop offset="1" stop-color="${apaJos}"/></linearGradient></defs><rect x="-10" y="180" width="420" height="64" fill="url(#${g})"/>`;
  const insula = (x, y, w, h, dep) => {
    let s = `<path d="M${x - w} ${y}q${r1(w * 0.2)} ${-h} ${r1(w * 0.5)} ${-h}q${r1(w * 0.3)} -2 ${r1(w * 0.5)} 1q${r1(w * 0.4)} -3 ${r1(w * 0.5)} 0q${r1(w * 0.3)} 0 ${r1(w * 0.5)} ${h - 1}Z" fill="${t.c('#8a9a5a', dep)}"/>`;
    s += `<path d="M${x - w + 4} ${y - h * 0.4}h${w * 2 - 8}" stroke="${t.c('#c9b07a', dep)}" stroke-width="1.4" stroke-dasharray="1.5 2.5" opacity=".7"/>`;
    return s;
  };
  p += insula(60, 182, 80, 7, 0.75) + insula(250, 182, 50, 5, 0.78) + insula(360, 182, 60, 8, 0.75);
  p += `<g fill="${t.c('#5f8f52', 0.7)}"><ellipse cx="34" cy="174" rx="9" ry="7"/><ellipse cx="46" cy="172" rx="7" ry="8"/><ellipse cx="344" cy="173" rx="8" ry="8"/><ellipse cx="356" cy="175" rx="6" ry="6"/></g>`;
  p += `<g fill="${t.c('#6e4a2e', 0.7)}"><rect x="39.5" y="177" width="1.4" height="5"/><rect x="349.5" y="178" width="1.4" height="4"/></g>`;
  // ostroave mai aproape: stuful se strânge pe margini, canalul se deschide la mijloc
  p += `<path d="M-10 196q30 -10 70 -8q40 2 64 8q-20 8 -70 8q-40 0 -64 -2Z" fill="${t.c('#7f9a4e', 0.45)}"/><path d="M276 194q40 -10 80 -8q30 2 54 6v10q-60 4 -134 -8Z" fill="${t.c('#7f9a4e', 0.45)}"/>`;
  p += stuf(20, 196, 20, t, { dep: 0.42, n: 7, leg: false }) + stuf(70, 194, 16, t, { dep: 0.45, n: 6, leg: false }) + stuf(330, 194, 18, t, { dep: 0.45, n: 7, leg: false }) + stuf(380, 196, 22, t, { dep: 0.42, n: 6, leg: false });
  // undele și sclipirile
  p += unde(t, [[150, 192, 18], [206, 196, 12], [236, 190, 10], [128, 210, 20], [250, 207, 24], [176, 222, 26], [110, 232, 14], [276, 228, 18]]);
  p += sclipiri(t, [[190, 204], [242, 196], [150, 218], [268, 216], [214, 230]]);
  // barca pescarului, departe pe canal
  const barca = t.c('#3e3a3a', 0.4);
  p += `<g transform="translate(248 196)"><path d="M-14 -1h28l-4 4h-20Z" fill="${barca}"/><path d="M-14 -1l-3 -3l3 1ZM14 -1l3 -3l-3 1Z" fill="${barca}"/><path d="M-2 -1l-10 -9" stroke="${t.c('#8a6040', 0.4)}" stroke-width="1.1"/><path d="M8 -1l3 5" stroke="${t.c('#8a6040', 0.4)}" stroke-width="1.1"/><path d="M-12 3h24" stroke="#fff" stroke-width=".8" opacity=".25"/></g>`;
  // păsările de baltă, mici, departe: egrete pe mal; ziua și seara, pelicani în zbor jos
  const egreta = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${t.c('#f6f4ee', 0.35)}"><ellipse cx="0" cy="-6" rx="3.6" ry="2.2"/><path d="M2.4 -7q2 -3 0.5 -6q-1 -2 1 -3l2.6 .6l-2.4 .4q-1 1 0 3q1.4 3 -1 5Z"/><path d="M-.5 -4v4M1 -4v4" stroke="${t.c('#3a3a3a', 0.35)}" stroke-width=".6"/></g>`;
  p += egreta(42, 196, 1.5) + egreta(58, 195, 1.2) + egreta(350, 194, 1.4);
  if (!t.noapte) {
    const pel = (x, y, s) => `<path d="M${x - 7 * s} ${y}q${r1(3.5 * s)} ${r1(-3 * s)} ${r1(7 * s)} 0q${r1(3.5 * s)} ${r1(-3 * s)} ${r1(7 * s)} 0" stroke="${t.zi ? '#ffffff' : '#ffe9d6'}" stroke-width="${r1(1.6 * s)}" fill="none" stroke-linecap="round"/>`;
    p += `<g class="il-pluteste" opacity=".85">${pel(118, 164, 1)}${pel(132, 160, 0.8)}${pel(140, 168, 0.9)}${pel(296, 158, 0.7)}${pel(306, 162, 0.6)}</g>`;
  }
  // nuferi albi și galbeni în apa din fața stufului
  p += nufar(108, 220, 0.8, t, { floare: '#f6f2ec', apa: apaJos }) + nufar(132, 230, 0.65, t, { apa: apaJos }) + nufar(92, 236, 0.7, t, { floare: '#f6d35c', apa: apaJos });
  p += nufar(290, 222, 0.75, t, { apa: apaJos }) + nufar(312, 232, 0.9, t, { floare: '#f6f2ec', apa: apaJos }) + nufar(268, 236, 0.6, t, { floare: '#f6f2ec', apa: apaJos });
  // malul din față: pământ moale și iarbă, cu stuf înalt pe ambele margini
  p += `<path d="M-10 244q60 -6 120 -4q90 4 180 -2q60 -4 120 0V300H-10Z" fill="${t.c('#6faa55')}"/><path d="M-10 244q60 -6 120 -4q90 4 180 -2q60 -4 120 0v4q-60 -4 -120 0q-90 6 -180 2q-60 -2 -120 4Z" fill="${t.c('#8a7a52')}" opacity=".5"/>`;
  p += `<ellipse cx="200" cy="268" rx="170" ry="22" fill="${t.c('#7db862')}" opacity=".8"/>`;
  p += floricele(t, aleator(v, 23), 10, { x0: 70, x1: 330, y0: 250, y1: 280, v, culori: ['#f6d35c', '#b79be0', '#f6f2e8', '#e98fae'] });
  p += stuf(16, 256, 100, t, { n: 12, d: 0 }) + stuf(54, 250, 66, t, { n: 8, d: 0.8 }) + stuf(84, 248, 40, t, { n: 5, d: 1.5 });
  p += stuf(390, 258, 96, t, { n: 11, d: 0.4 }) + stuf(352, 252, 62, t, { n: 7, d: 1 }) + stuf(318, 248, 38, t, { n: 5, d: 1.6 });
  p += licurici(t, [[120, 200], [300, 206], [200, 186], [76, 214]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 182 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { culoare: '#4f8a3c', locuri: [24, 90, 300, 378], h: 15 }),
    sol: 256,
    cer: { x: 70, y: 14, w: 260, h: 112 },
  };
}

// ---------------------------------------------------------------- 4. deșertul cu dune și oaza
/** Palmier cu tălpile în (x,y): trunchi curbat, inelat, și frunze lungi arcuite. */
function palmier(x, y, s, t, { dep = 0, aplecat = 1, leg = false, d = 0, curmale = true } = {}) {
  const tr = t.c('#9a7048', dep);
  const tu = t.c('#7a5434', dep);
  const f = t.c('#4f9a52', dep);
  const fu = t.c('#3a7a44', dep);
  const k = aplecat;
  let inele = '';
  for (let i = 1; i < 8; i++) inele += `M${r1(-4 + k * i * 1.6)} ${-i * 12}l8 -1.5`;
  const fr = (a, l, c) => `<path transform="translate(${r1(k * 12)} -92) rotate(${a})" d="M0 0q${r1(l * 0.5)} ${r1(-l * 0.32)} ${l} ${r1(l * 0.18)}q${r1(-l * 0.5)} ${r1(-l * 0.1)} ${-l} ${r1(-l * 0.18)}Z" fill="${c}"/>`;
  const g = `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M-5 0q${r1(k * 4)} -50 ${r1(k * 13)} -92h7q${r1(-k * 6)} 44 ${r1(-k * 4)} 92Z" fill="${tr}"/><path d="${inele}" stroke="${tu}" stroke-width="1.6"/>
${fr(-160, 40, fu)}${fr(-20, 40, fu)}${fr(-120, 44, f)}${fr(-60, 44, f)}${fr(-90, 30, f)}${fr(170, 38, f)}${fr(10, 38, f)}
${curmale ? `<g fill="${t.c('#c9772f', dep)}"><circle cx="${r1(k * 12 - 4)}" cy="-87" r="2.4"/><circle cx="${r1(k * 12)}" cy="-85" r="2.4"/><circle cx="${r1(k * 12 + 4)}" cy="-87" r="2.4"/></g>` : ''}</g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${d}s">${g}</g>` : g;
}
/** Cactus cu brațe, cu baza în (x,y). */
function cactus(x, y, s, t, { dep = 0 } = {}) {
  const c = t.c('#5f9a5a', dep);
  const u = t.c('#467f46', dep);
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><ellipse cx="0" cy="0" rx="16" ry="3" fill="#000" opacity=".15"/><path d="M-6 0v-52a6 6 0 0 1 12 0v52Z" fill="${c}"/><path d="M-6 -24h-8a5 5 0 0 1 -5 -5v-14a4 4 0 0 1 8 0v11h5Z" fill="${c}"/><path d="M6 -32h7a5 5 0 0 0 5 -5v-10a4 4 0 0 0 -8 0v7h-4Z" fill="${c}"/><path d="M2 -56a6 6 0 0 1 4 4v52h-4Z" fill="${u}"/><path d="M-2 -50v44M-15 -40v8M14 -44v5" stroke="${u}" stroke-width="1.2" stroke-linecap="round"/><circle cx="0" cy="-58" r="2.6" fill="${t.c('#f08ab0', dep)}"/></g>`;
}
function desert(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 24);
  // nisipul rămâne cald și noaptea (puțin mai mult decât restul)
  const n = (c, dep = 0) => (t.noapte ? amesteca(t.c(c, dep), '#a8906a', 0.22) : t.c(c, dep));
  let p = '';
  // dunele din depărtare, cu creasta luminată de o parte și umbrită de cealaltă
  const duna = (x, y, w, h, dep, cul) => {
    const st = x - w;
    const dr = x + w * 1.1;
    return `<path d="M${st} ${y}Q${r1(x - w * 0.45)} ${r1(y - h * 0.9)} ${x} ${y - h}Q${r1(x + w * 0.5)} ${r1(y - h * 0.7)} ${r1(dr)} ${y}Z" fill="${n(cul, dep)}"/><path d="M${x} ${y - h}Q${r1(x + w * 0.5)} ${r1(y - h * 0.7)} ${r1(dr)} ${y}H${r1(x + w * 0.15)}Q${r1(x + w * 0.2)} ${r1(y - h * 0.5)} ${x} ${y - h}Z" fill="#7a4a2a" opacity=".16"/>`;
  };
  p += `<rect x="-10" y="185" width="420" height="40" fill="${n('#e6bf7e', 0.6)}"/>`;
  p += duna(70, 186, 110, 30, 0.72, '#e2b878') + duna(250, 188, 120, 22, 0.75, '#e2b878') + duna(380, 186, 90, 34, 0.7, '#e2b878');
  // oaza departe: un ochi de apă și palmieri mici
  p += `<ellipse cx="300" cy="190" rx="34" ry="3.6" fill="${t.c('#5aa6c8', 0.5)}"/><path d="M270 190q30 -8 62 0" stroke="${t.c('#6a9a4a', 0.55)}" stroke-width="3" fill="none"/>`;
  p += palmier(280, 190, 0.22, t, { dep: 0.55, curmale: false }) + palmier(292, 191, 0.28, t, { dep: 0.55, aplecat: -0.6, curmale: false }) + palmier(316, 190, 0.25, t, { dep: 0.55, curmale: false }) + palmier(326, 191, 0.19, t, { dep: 0.55, aplecat: -1, curmale: false });
  p += duna(40, 206, 150, 26, 0.45, '#e8c07c') + duna(360, 204, 130, 22, 0.45, '#e8c07c');
  p += `<path d="M-10 214q80 -16 150 -10q60 6 110 0q80 -10 160 0V300H-10Z" fill="${n('#eac683', 0.25)}"/>`;
  // nisipul din față, cu valuri fine de vânt
  p += `<path d="M-10 230q70 -10 140 -6q90 6 160 -2q60 -6 120 2V300H-10Z" fill="${n('#f0cf8e')}"/>`;
  p += `<ellipse cx="200" cy="266" rx="190" ry="28" fill="${n('#f5d99c')}" opacity=".8"/>`;
  let vn = '';
  for (let i = 0; i < 9; i++) {
    const x = r1(20 + i * 42 + rnd() * 16);
    const y = r1(238 + ((i * 7) % 5) * 8 + rnd() * 6);
    vn += `M${x} ${y}q10 -3 20 0t20 0`;
  }
  p += `<path d="${vn}" stroke="${n('#c99a5a')}" stroke-width="1.3" fill="none" opacity=".45" stroke-linecap="round"/>`;
  // margini: un palmier mare cu curmale (stânga), cactuși și pietre (dreapta)
  p += palmier(40, 262, 1.25, t, { leg: true, d: 0.3 });
  p += palmier(76, 248, 0.8, t, { aplecat: -0.8, leg: true, d: 1.2, dep: 0.1, curmale: false });
  p += cactus(352, 262, 1.05, t) + cactus(384, 246, 0.6, t, { dep: 0.1 });
  p += piatra(316, 268, 0.9, t, { culoare: '#c49a6a' }) + piatra(110, 274, 0.7, t, { culoare: '#c49a6a' });
  p += `<g stroke="${t.c('#9aa65a')}" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M128 252q-2 -8 -8 -12M130 252q0 -10 3 -14M132 252q4 -6 9 -8"/><path d="M290 256q-2 -7 -7 -10M292 256q1 -9 4 -12M294 256q4 -5 8 -6"/></g>`;
  return {
    spate: STIL_D + cer(t, v, { orizont: 190, ...(t.zi ? { sus: '#5aa2dc', mij: '#9ccbec', jos: '#f4ecd6' } : {}), cald: '#ffc98a' }) + oglinda(v, p),
    rama: '',
    fata: `<g fill="${n('#e6bf7e')}" opacity=".7"><ellipse cx="34" cy="297" rx="54" ry="8"/><ellipse cx="368" cy="298" rx="60" ry="9"/></g>`,
    sol: 254,
    cer: { x: 70, y: 14, w: 260, h: 116 },
  };
}

// ---------------------------------------------------------------- 5. atelierul de casă (cum funcționează)
const halou = (id, c = '#ffd98a', a = 0.7) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".45" stop-color="${c}" stop-opacity="${r1(a * 0.35)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
function atelier(o = {}) {
  const t = moment(o.timp);
  const timp = t.timp;
  const v = Math.abs(o.v | 0);
  const id = uid('daat');
  const perete = ['#e9dcc0', '#dfe6d4', '#efd9c4'][v % 3];
  const f = { x: 140, y: 30, w: 120, h: 88 };
  let s = `<defs>${halou(id + 'l', '#ffd27a', timp === 'noapte' ? 0.6 : 0.4)}</defs>`;
  // pereții: tencuială caldă, lambriu de scânduri jos, grinda de sus
  s += `<rect width="400" height="240" fill="${perete}"/>`;
  let sc = '';
  for (let x = 0; x < 400; x += 16) sc += `M${x} 168V236`;
  s += `<rect y="166" width="400" height="72" fill="#b98656"/><path d="${sc}" stroke="#9a6a40" stroke-width="1.4"/><rect y="164" width="400" height="5" fill="#8a5a34"/>`;
  s += `<rect width="400" height="12" fill="#6b4226"/><rect y="11" width="400" height="3" fill="#4a2c17"/>`;
  // fereastra (cerul de afară) — rama e în „rama”
  const tc = (c) => amesteca(c, MOMENTE[timp].nuanta, MOMENTE[timp].cat);
  const gc = uid('daatc');
  const cs = timp === 'noapte' ? ['#0b1534', '#2b3f78'] : timp === 'seara' ? ['#3a3274', '#f2a466'] : ['#6cb3e8', '#d4f0fb'];
  s += `<defs><linearGradient id="${gc}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cs[0]}"/><stop offset="1" stop-color="${cs[1]}"/></linearGradient></defs><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="url(#${gc})"/>`;
  if (timp !== 'zi') {
    const rnd = aleator(v, 25);
    let st = '';
    for (let i = 0; i < (timp === 'noapte' ? 16 : 4); i++) st += `<circle cx="${r1(f.x + 4 + rnd() * (f.w - 8))}" cy="${r1(f.y + 4 + rnd() * f.h * 0.5)}" r="${r1(0.6 + rnd() * 0.6)}"/>`;
    s += `<g fill="#e4eaff" opacity=".75">${st}</g>`;
  }
  s += `<path d="M${f.x} ${f.y + f.h - 14}q30 -12 56 -4q30 -10 52 -2V${f.y + f.h}H${f.x}Z" fill="${tc('#8fbf7a')}"/><path d="M${f.x + 70} ${f.y + f.h - 12}l6 -14l6 14Z" fill="${tc('#3f7f52')}"/><path d="M${f.x + 82} ${f.y + f.h - 10}l5 -11l5 11Z" fill="${tc('#3f7f52')}"/>`;
  // raftul din stânga: borcane colorate, cărți, o cutie, un ghiveci
  const lemn = '#8a5a34';
  const lemnD = '#a8744a';
  s += `<rect x="6" y="40" width="88" height="196" fill="#7c4e2b" opacity=".25"/><rect x="4" y="40" width="5" height="196" fill="${lemn}"/><rect x="91" y="40" width="5" height="196" fill="${lemn}"/>`;
  [86, 136, 186].forEach((y) => (s += `<rect x="2" y="${y}" width="96" height="6" rx="1.5" fill="${lemnD}"/><rect x="2" y="${y + 5}" width="96" height="2" fill="#000" opacity=".15"/>`));
  const lich = [['#e07a6a', '#8aa6e0', '#f2c46d'], ['#7fb38f', '#d99ac2', '#f0a36b'], ['#8aa6e0', '#f2c46d', '#7fb38f']][v % 3];
  const borcan = (x, y, w, h, c) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="#dcecf2" opacity=".6"/><rect x="${x + 1.5}" y="${r1(y - h * 0.6)}" width="${w - 3}" height="${r1(h * 0.6 - 1.5)}" rx="2" fill="${c}" opacity=".85"/><rect x="${x + 1}" y="${y - h - 4}" width="${w - 2}" height="5" rx="1" fill="#c48a56"/><rect x="${x + 2.5}" y="${y - h + 3}" width="2" height="${r1(h * 0.5)}" rx="1" fill="#fff" opacity=".6"/>`;
  s += borcan(12, 86, 16, 22, lich[0]) + borcan(32, 86, 13, 28, lich[1]) + borcan(50, 86, 18, 18, lich[2]);
  s += `<g transform="translate(74 86)"><path d="M0 0h14l-2 -10h-10Z" fill="#d9794f"/><path d="M7 -10q-8 -6 -6 -16q6 4 6 16q2 -12 10 -14q0 10 -10 14" fill="#5d9e4e"/></g>`;
  s += `<rect x="12" y="110" width="8" height="26" fill="#7fb38f"/><rect x="21" y="106" width="9" height="30" fill="#e07a6a"/><rect x="31" y="113" width="7" height="23" fill="#f2c46d"/><rect x="40" y="110" width="9" height="26" fill="#8aa6e0" transform="rotate(12 40 136)"/>`;
  s += `<rect x="58" y="116" width="32" height="20" rx="2" fill="#c9a06a"/><path d="M58 122h32" stroke="#a07a4a" stroke-width="2"/><rect x="70" y="124" width="8" height="5" rx="1" fill="#f6ecd6"/>`;
  s += borcan(10, 186, 20, 26, lich[2]) + `<g transform="translate(40 186)"><circle cx="10" cy="-12" r="11" fill="#9aa3ad"/><circle cx="10" cy="-12" r="4" fill="#6a737d"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="7.5" y="-27" width="5" height="6" fill="#9aa3ad" transform="rotate(${a} 10 -12)"/>`).join('')}</g><g transform="translate(66 186)"><rect x="0" y="-18" width="22" height="18" rx="2" fill="#6f95c4"/><rect x="0" y="-18" width="22" height="5" fill="#4f78b0"/></g>`;
  // panoul cu unelte deasupra băncii (dreapta)
  s += `<rect x="286" y="56" width="108" height="96" rx="3" fill="#d7b98c"/><rect x="286" y="56" width="108" height="96" rx="3" fill="none" stroke="#a8744a" stroke-width="3"/>`;
  let gauri = '';
  for (let y = 66; y < 148; y += 10) for (let x = 296; x < 392; x += 10) gauri += `M${x} ${y}h0`;
  s += `<path d="${gauri}" stroke="#a8875a" stroke-width="1.6" stroke-linecap="round"/>`;
  // ciocanul, cheia, cleștele, șurubelnița, fierăstrăul mic
  s += `<g transform="translate(302 70)"><rect x="-2" y="0" width="4" height="40" rx="2" fill="#b07a46"/><rect x="-9" y="-6" width="18" height="9" rx="2" fill="#6a737d"/></g>`;
  s += `<g transform="translate(324 66)"><path d="M-2 4h4v38h-4Z" fill="#9aa3ad"/><path d="M-7 0a7 7 0 1 0 14 0h-4v4h-6v-4Z" fill="#9aa3ad"/><circle cy="44" r="4.5" fill="none" stroke="#9aa3ad" stroke-width="3"/></g>`;
  s += `<g transform="translate(346 66)"><path d="M-3 0l3 22l3 -22Z" fill="#6a737d"/><path d="M0 22l-6 26M0 22l6 26" stroke="#e07a6a" stroke-width="4.5" stroke-linecap="round"/><circle cy="22" r="2.4" fill="#4a535d"/></g>`;
  s += `<g transform="translate(366 64)"><rect x="-1" y="20" width="2" height="22" fill="#9aa3ad"/><rect x="-3.5" y="0" width="7" height="22" rx="3" fill="#f2c46d"/><path d="M-3.5 8h7M-3.5 13h7" stroke="#d9a43a" stroke-width="1.2"/></g>`;
  s += `<g transform="translate(382 66)"><path d="M-4 0h8v8h-8Z" fill="#b07a46"/><path d="M-3 8h6l1 40l-8 -6Z" fill="#c2c9d0"/><path d="M-4 42l1 -2l1 2l1 -2l1 2l1 -2l1 2" stroke="#8a939d" stroke-width="1" fill="none"/></g>`;
  s += `<g transform="translate(318 126)"><path d="M-12 0v-10a12 12 0 0 1 24 0v10h-7v-10a5 5 0 0 0 -10 0v10Z" fill="#d9574a"/><rect x="-12" y="-4" width="7" height="4" fill="#e4e8ec"/><rect x="5" y="-4" width="7" height="4" fill="#e4e8ec"/></g>`;
  s += `<path d="M346 120q8 -10 16 0q8 10 16 0" stroke="#c48a3c" stroke-width="2.4" fill="none"/><path d="M346 128q8 -10 16 0q8 10 16 0" stroke="#b5573f" stroke-width="2.4" fill="none"/>`;
  // banca de lucru, cu o menghină, un bec, o baterie, un magnet și o cutie cu șuruburi
  s += `<rect x="278" y="186" width="124" height="10" rx="2" fill="#b07a46"/><rect x="278" y="194" width="124" height="3" fill="#000" opacity=".18"/><rect x="286" y="196" width="8" height="40" fill="#8a5a34"/><rect x="386" y="196" width="8" height="40" fill="#8a5a34"/><rect x="286" y="218" width="108" height="5" fill="#7c4e2b"/>`;
  s += `<g transform="translate(292 186)"><rect x="0" y="-10" width="20" height="10" rx="1.5" fill="#5f7f9a"/><rect x="18" y="-14" width="5" height="14" fill="#4f6a82"/><rect x="-1" y="-14" width="5" height="14" fill="#4f6a82"/><path d="M11 -5h18" stroke="#9aa3ad" stroke-width="2"/></g>`;
  s += `<g transform="translate(332 186)"><rect x="-4" y="-6" width="8" height="6" rx="1" fill="#9aa3ad"/><path d="M-3 -6v-3h6v3" fill="#c2c9d0"/><circle cy="-15" r="8" fill="${timp === 'zi' ? '#f4f0dc' : '#fff1b0'}" opacity=".95"/><path d="M-2 -9v-5l2 -2l2 2v5" stroke="#c48a3c" stroke-width="1" fill="none"/><circle cx="-3" cy="-18" r="2" fill="#fff" opacity=".7"/></g>`;
  s += `<g transform="translate(350 186)"><rect x="0" y="-16" width="9" height="16" rx="1.5" fill="#2f3650"/><rect x="0" y="-16" width="9" height="5" rx="1.5" fill="#d9a43a"/><rect x="3" y="-19" width="3" height="3" fill="#9aa3ad"/></g>`;
  s += `<g transform="translate(372 186)"><path d="M-10 0v-8a10 10 0 0 1 20 0v8h-5v-8a5 5 0 0 0 -10 0v8Z" fill="#d9574a"/><rect x="-10" y="-3" width="5" height="3" fill="#e4e8ec"/><rect x="5" y="-3" width="5" height="3" fill="#e4e8ec"/></g>`;
  s += `<path d="M340 186q4 6 12 -2" stroke="#d9574a" stroke-width="1.2" fill="none"/><path d="M336 186q4 8 14 0" stroke="#2f3650" stroke-width="1.2" fill="none"/>`;
  s += `<g transform="translate(330 236)"><rect x="-22" y="-18" width="44" height="18" rx="2" fill="#a8744a"/><path d="M-22 -12h44" stroke="#8a5a34" stroke-width="2"/><rect x="-6" y="-9" width="12" height="4" rx="1" fill="#6a4a30"/></g>`;
  // podeaua
  let pl = '';
  for (let i = -1; i < 9; i++) {
    const x0 = i * 50 + 10;
    pl += `M${x0} 238L${r1(x0 + (x0 - 200) * 0.45)} 300`;
  }
  s += `<rect y="238" width="400" height="62" fill="#7a5233"/><path d="${pl}M0 262H400" stroke="#5f3e25" stroke-width="2" fill="none"/><rect y="235" width="400" height="5" fill="#5a3a22"/>`;
  s += `<path d="M300 300l-4 -16l10 2l4 14Z" fill="#c9a06a" opacity=".5"/><path d="M104 276q8 -4 14 0q-6 4 -14 0Z" fill="#e0c79a" opacity=".6"/>`;
  // lumina: noaptea umbră albastră și lampa caldă de deasupra băncii
  if (timp === 'noapte') s += `<rect width="400" height="300" fill="#121a40" opacity=".38"/>`;
  if (timp === 'seara') s += `<rect width="400" height="300" fill="#7a3b52" opacity=".12"/>`;
  if (timp !== 'zi') s += `<g class="il-licar"><circle cx="336" cy="70" r="${timp === 'noapte' ? 190 : 140}" fill="url(#${id}l)"/></g><g class="il-licar"><circle cx="332" cy="171" r="40" fill="url(#${id}l)"/></g>`;
  s += `<path d="M336 14v30" stroke="#3a2a1a" stroke-width="1.6"/><path d="M318 58q18 -20 36 0Z" fill="#4b9a78"/><path d="M318 58h36" stroke="#3a7a5e" stroke-width="2"/><ellipse cx="336" cy="60" rx="7" ry="4.5" fill="${timp === 'zi' ? '#f6ecd6' : '#fff1b8'}"/>`;
  // pata de lumină de la fereastră, pe podea
  const pc = timp === 'noapte' ? ['#cfe0ff', 0.06] : timp === 'seara' ? ['#ffb36b', 0.18] : ['#fff6d8', 0.24];
  s += `<path d="M${f.x + 10} 238H${f.x + f.w - 10}L${f.x + f.w + 10} 300H${f.x - 10}Z" fill="${pc[0]}" opacity="${pc[1]}"/>`;
  // rama ferestrei, pervazul cu un ghiveci și o lupă (stau peste lună și stele)
  const L = timp === 'noapte' ? '#4a3524' : '#6b4226';
  const rama = `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="none" stroke="${L}" stroke-width="8"/><path d="M${f.x + f.w / 2} ${f.y}V${f.y + f.h}" stroke="${L}" stroke-width="5"/><path d="M${f.x} ${f.y + 34}H${f.x + f.w}" stroke="${L}" stroke-width="4"/>
<rect x="${f.x - 10}" y="${f.y + f.h + 2}" width="${f.w + 20}" height="8" rx="2" fill="${L}"/>
<g transform="translate(${f.x + 14} ${f.y + f.h + 2})"><path d="M-7 0h14l-2 -10h-10Z" fill="#c4623f"/><circle cy="-15" r="6" fill="#5d9e4e"/><circle cx="-5" cy="-12" r="4" fill="#4f8a45"/><circle cx="5" cy="-12" r="4" fill="#6aa85a"/></g>
<g transform="translate(${f.x + f.w - 16} ${f.y + f.h + 2}) rotate(-20)"><circle cy="-8" r="6" fill="#cfe6f2" opacity=".7" stroke="#6a4a30" stroke-width="2"/><path d="M0 -2v8" stroke="#6a4a30" stroke-width="3" stroke-linecap="round"/></g>`;
  let fata = '';
  for (let x = 100; x < 300; x += 7) fata += `M${x} 290v5`;
  fata = `<rect x="96" y="282" width="208" height="18" rx="3" fill="${timp === 'noapte' ? '#5a4a6a' : '#8a6a9a'}" opacity=".8"/><path d="${fata}" stroke="#e9dcc0" stroke-width="1.4" opacity=".6"/>`;
  // variantele impare au raftul și banca schimbate între ele (fereastra rămâne la mijloc)
  return { spate: oglinda(v, s), rama, fata, sol: 254, cer: { x: f.x + 6, y: f.y + 6, w: f.w - 12, h: f.h - 30 } };
}

// ---------------------------------------------------------------- 6. cetatea de piatră pe deal
function cetate(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 26);
  let p = '';
  // munții și dealurile din depărtare, cu păduri de brad
  p += deal([[0, 164], [70, 150], [160, 170], [230, 166], [300, 174], [400, 170]], t.c('#7d8fae', 0.72));
  p += deal([[0, 182], [110, 172], [210, 186], [300, 178], [400, 184]], t.c('#5f9a62', 0.55));
  p += randBrazi(t, { y: 186, x0: -10, x1: 200, pas: 9, s: 0.45, dep: 0.55, v, unde: (x) => 182 - Math.sin(x / 40) * 5 });
  // dealul cetății, în dreapta, cu drumul care urcă spre poartă
  const dc = dealD([[0, 214], [150, 208], [240, 196], [318, 170], [400, 166]]);
  p += `<path d="${dc}" fill="${t.c('#6aa45a', 0.34)}"/>`;
  // cetatea: zidurile cu creneluri, turnuri cu acoperișuri de țiglă, poarta de lemn, ferestre înguste
  const dep = 0.3;
  const zid = t.c('#cbbfa6', dep);
  const zidU = t.c('#a99c84', dep);
  const tig = t.c('#a4503a', dep);
  const geam = t.zi ? t.c('#3a3a4a', dep) : '#ffd98a';
  const lum = (x, y) => (t.zi ? '' : `<g opacity=".2"><circle cx="${x}" cy="${y}" r="5" fill="#ffd98a" class="il-licar"/></g>`);
  const crenel = (x0, x1, y) => {
    let c = '';
    for (let x = x0; x < x1 - 2; x += 7) c += `M${x} ${y}v-5h4v5`;
    return `<path d="${c}" fill="${zid}"/>`;
  };
  const turn = (x, y, w, h, { varf = true } = {}) => {
    let s = `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${zid}"/><rect x="${r1(x + w * 0.15)}" y="${y - h}" width="${r1(w * 0.35)}" height="${h}" fill="#000" opacity=".12"/>`;
    s += `<rect x="${r1(x - w / 2 - 2)}" y="${y - h - 3}" width="${w + 4}" height="4" fill="${zidU}"/>`;
    if (varf) s += `<path d="M${r1(x - w / 2 - 4)} ${y - h - 3}L${x} ${r1(y - h - 3 - w * 0.95)}L${r1(x + w / 2 + 4)} ${y - h - 3}Z" fill="${tig}"/><path d="M${x} ${r1(y - h - 3 - w * 0.95)}L${r1(x + w / 2 + 4)} ${y - h - 3}H${x}Z" fill="#000" opacity=".14"/>`;
    else s += crenel(r1(x - w / 2 - 2), r1(x + w / 2 + 2), y - h - 3);
    s += lum(x - 1, y - h * 0.62) + `<rect x="${x - 2.2}" y="${r1(y - h * 0.7)}" width="4.4" height="8" rx="2.2" fill="${geam}"${t.zi ? '' : ' class="il-licar"'}/>`;
    return s;
  };
  let c = '';
  // zidul de jos, care coboară pe coasta dealului, cu un turn mic de pază
  c += `<path d="M262 166L226 188" stroke="${zid}" stroke-width="5" stroke-dasharray="3.5 3"/><path d="M262 168L226 190V202L262 182Z" fill="${zid}"/><path d="M262 176L226 197V202L262 182Z" fill="#000" opacity=".1"/>`;
  c += turn(226, 202, 14, 24, { varf: false });
  // pietrele zidului: câteva rânduri subțiri, nu sute de forme
  c += `<path d="M262 178V146h120V178Z" fill="${zid}"/>`;
  c += crenel(262, 384, 146);
  c += `<path d="M266 156h112M266 166h112M280 146v10M300 156v10M330 146v10M356 156v10M346 166v10M290 166v10" stroke="${zidU}" stroke-width="1" opacity=".8"/>`;
  c += turn(322, 146, 30, 30);
  c += turn(262, 178, 22, 52) + turn(382, 178, 22, 46, { varf: v % 3 !== 2 }) + turn(298, 176, 16, 40, { varf: false });
  c += `<path d="M314 178v-14a8 8 0 0 1 16 0v14Z" fill="${t.c('#6a4a30', dep)}"/><path d="M322 156v22M314 168h16" stroke="${t.c('#4a3220', dep)}" stroke-width="1.2"/>`;
  c += `<rect x="346" y="152" width="4" height="7" rx="2" fill="${geam}"/>${lum(348, 156)}`;
  c += `<path d="M254 178h138v4h-138Z" fill="#000" opacity=".1"/>`;
  p += c;
  // pajiștea din față
  p += deal([[0, 232], [140, 226], [260, 232], [400, 222]], t.c('#72ad55'));
  p += `<ellipse cx="120" cy="268" rx="120" ry="24" fill="${t.c('#80b860')}" opacity=".8"/><ellipse cx="330" cy="272" rx="90" ry="20" fill="${t.c('#80b860')}" opacity=".8"/>`;
  // drumul care urcă: din fața paginii, pe la poalele dealului, până la poartă
  const dr = t.c('#d6bd8a', 0.1);
  p += `<path d="M322 180q-6 10 -30 14q-34 6 -38 18q-2 10 -44 18q-40 8 -40 26q0 20 10 44h46q-14 -24 -4 -36q12 -12 44 -18q40 -8 44 -22q4 -12 18 -20q14 -8 6 -24Z" fill="${dr}" opacity=".8"/>`;
  p += floricele(t, rnd, 12, { x0: 30, x1: 380, y0: 240, y1: 276, v, ocol: (x, y) => x > 190 && x < 260 });
  // margini: un stejar și un brad (stânga), tufe și pietre
  p += foios(38, 262, 1.18, t, { frunza: '#4c9450', leg: true, d: 0.5 });
  p += foios(92, 236, 0.62, t, { dep: 0.2, frunza: '#5a9a4c', leg: true, d: 1.1 });
  p += tufa(370, 266, 1, t) + piatra(116, 270, 0.9, t) + piatra(336, 246, 0.7, t, { dep: 0.1 });
  p += licurici(t, [[150, 210], [100, 196], [230, 222], [360, 214]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 186 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [10, 70, 130, 300, 352, 396], h: 14 }),
    sol: 254,
    cer: { x: 60, y: 14, w: 200, h: 100 },
  };
}

// ---------------------------------------------------------------- registrul
export default {
  // cuvintele se caută ca început de cuvânt („deal” prinde și „dealul”, „dealurile”), deci listăm doar formele de bază,
  // cu și fără diacritice; cuvintele care pot însemna și altceva („rău”, „vie”, „vad”, „cui”) lipsesc
  deal: {
    nume: 'dealuri cu vii și livezi',
    potriviri: ['🍇'],
    cuvinte: ['deal', 'colină', 'colina', 'coline', 'podgorie', 'podgoria', 'podgorii', 'viță de vie', 'vita de vie', 'viile', 'struguri', 'ciorchine', 'prun', 'magiun', 'subcarpați', 'subcarpati', 'gospodărie', 'gospodarie', 'gospodăria', 'gospodaria', 'stupină', 'stupina'],
    desen: dealDecor,
  },
  rau: {
    nume: 'râu',
    potriviri: [],
    cuvinte: ['fluviu', 'dunăre', 'dunare', 'dunării', 'dunarii', 'mureș', 'mures', 'oltul', 'prutul', 'nilul', 'râuri', 'rauri', 'pod de lemn', 'podul de lemn', 'luntre', 'pârâu', 'parau', 'albia'],
    desen: rau,
  },
  delta: {
    nume: 'Delta Dunării',
    potriviri: ['🛶'],
    cuvinte: ['delta', 'deltă', 'deltei', 'stuf', 'pelican', 'canal', 'lotcă', 'lotca', 'egretă', 'egreta', 'egrete', 'stârc', 'starc', 'cormoran', 'ostrov', 'ostroave', 'sulina', 'tulcea'],
    desen: delta,
  },
  desert: {
    nume: 'deșert',
    potriviri: ['🐪', '🐫', '🌵', '🏜️'],
    cuvinte: ['deșert', 'desert', 'pustiu', 'dune', 'oază', 'oaza', 'oaze', 'cămilă', 'camila', 'cămile', 'camile', 'caravană', 'caravana', 'caravane', 'sahara', 'egipt', 'piramide', 'faraon', 'beduin', 'drumul mătăsii', 'drumul matasii', 'curmale', 'palmier'],
    desen: desert,
  },
  atelier: {
    nume: 'atelier',
    potriviri: ['🧲', '🧪', '⚗️', '🔬'],
    cuvinte: ['atelier', 'laborator', 'experiment', 'magnet', 'inventator', 'invenție', 'inventie', 'invenția', 'inventia', 'tipar', 'tipografie', 'banc de lucru', 'bancul de lucru', 'menghină', 'menghina', 'unelte', 'circuit', 'electricitate', 'curent electric'],
    desen: atelier,
  },
  cetate: {
    nume: 'cetate de piatră',
    potriviri: ['🏯', '⚔️'],
    cuvinte: ['cetate', 'cetățuie', 'cetatuie', 'fortăreață', 'fortareata', 'fortăreața', 'zidurile cetății', 'zidurile cetatii', 'turnuri', 'creneluri', 'sarmizegetusa', 'dacii', 'dacilor', 'dacic', 'domnitor', 'voievod', 'oastea', 'oștenii', 'ostenii'],
    desen: cetate,
  },
};

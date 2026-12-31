// 🌲 Decorurile de afară, din natură: pădure, munte, lac, mare, iarnă, grădină, câmp, nori, spațiu, cer, livadă.
// Fiecare decor e locul întreg al paginii (400 × 300), în trei momente: noapte (implicit), seară și zi.
// Contractul: desen(o) → { spate, rama, fata, sol, cer }. Personajele și lucrurile de pe cer le pune compune.mjs.
// Culorile se pornesc de la cele de zi și se „nuanțează” după moment (noaptea albastru adânc, seara violet-cald),
// iar lucrurile din depărtare se estompează spre culoarea orizontului, ca straturile din mostra aprobată.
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

/** Momentele zilei: cerul și cum se nuanțează culorile. */
const MOMENTE = {
  noapte: { sus: '#0b1534', mij: '#1d2f63', jos: '#2b3f78', nuanta: '#0f1d46', cat: 0.6, ceata: '#30447c', stele: 52, geam: '#ffd98a', noapte: true },
  seara: { sus: '#2f2c6a', mij: '#9a5288', jos: '#f4a468', nuanta: '#4b2d5c', cat: 0.32, ceata: '#d7909a', stele: 9, geam: '#ffd98a' },
  zi: { sus: '#62ace4', mij: '#9fd2f1', jos: '#e2f3fb', nuanta: '#000000', cat: 0, ceata: '#d2eaf6', stele: 0, geam: '#d8ecf6', zi: true },
};
function moment(timp) {
  const t = MOMENTE[timp] || MOMENTE.noapte;
  // culoarea de zi → nuanțată după moment → estompată spre orizont după depărtare (0 aproape … 1 la orizont)
  return { ...t, c: (zi, dep = 0) => amesteca(amesteca(zi, t.nuanta, t.cat), t.ceata, dep) };
}

const STIL_D = `<style>.il-d-val{animation:il-d-val 7s ease-in-out infinite alternate}
@keyframes il-d-val{from{transform:translateX(-6px)}to{transform:translateX(6px)}}
.il-d-spuma{animation:il-d-spuma 5s ease-in-out infinite}
@keyframes il-d-spuma{0%,100%{transform:translateY(0);opacity:.85}50%{transform:translateY(3px);opacity:.55}}
.il-d-sclipire{animation:il-d-scl 3.4s ease-in-out infinite}
@keyframes il-d-scl{0%,100%{opacity:.15}50%{opacity:.8}}</style>`;

/** Cerul: degradeu până la orizont, stele mici noaptea (câteva și seara), strălucire caldă la orizont seara. */
function cer(t, v, { orizont = 200, stele = t.stele, sus, mij, jos } = {}) {
  const g = uid('dcer');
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
    const h = uid('dstr');
    s += `<defs><radialGradient id="${h}"><stop offset="0" stop-color="#ffd6a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffb07a" stop-opacity="0"/></radialGradient></defs><ellipse cx="${v % 2 ? 110 : 290}" cy="${orizont}" rx="230" ry="70" fill="url(#${h})"/>`;
  }
  return s;
}

/** Un deal (sau un rând de dealuri) pe toată lățimea: puncte [x,y] unite cu curbe moi. */
function deal(puncte, culoare, jos = 300) {
  let d = `M-10 ${puncte[0][1]}`;
  for (let i = 0; i < puncte.length - 1; i++) {
    const [x0, y0] = i === 0 ? [-10, puncte[0][1]] : puncte[i];
    const [x1, y1] = puncte[i + 1];
    const mx = r1((x0 + x1) / 2);
    d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return `<path d="${d} L410 ${puncte[puncte.length - 1][1]} V${jos} H-10Z" fill="${culoare}"/>`;
}

// ---------------------------------------------------------------- copaci și plante
const BRAD = 'M0 -112L-20 -74L-10 -76L-30 -42L-15 -44L-38 -12L38 -12L15 -44L30 -42L10 -76L20 -74Z';
const BRAD_U = 'M0 -112L20 -74L10 -76L30 -42L15 -44L38 -12L0 -12Z';
/** Brad cu tălpile trunchiului în (x,y). */
function brad(x, y, s, t, { dep = 0, zapada = false, leg = false, d = 0, verde = '#2f7350' } = {}) {
  const z = zapada
    ? `<g fill="${t.c('#f4f8ff', dep * 0.6)}"><path d="M0 -112L-10 -93q5 4 10 0q5 4 10 0Z"/><path d="M-20 -74q4 -7 10 -4q5 -5 10 -1q5 -5 10 1q6 -4 10 4l-10 -2q-5 3 -10 0q-5 3 -10 0Z"/><path d="M-30 -42q5 -7 12 -4q6 -5 12 -1q6 -5 12 1q7 -4 12 4q-6 -2 -12 0q-6 3 -12 0q-6 3 -12 0Z"/><path d="M-38 -12q6 -8 15 -5q7 -6 15 -2q8 -6 16 1q8 -5 15 2q4 1 7 4q-9 -2 -17 0q-8 3 -15 0q-8 3 -16 0q-8 3 -20 0Z"/></g>`
    : '';
  const g = `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><rect x="-4" y="-14" width="8" height="14" rx="2" fill="${t.c('#5a3a24', dep)}"/><path d="${BRAD}" fill="${t.c(verde, dep)}"/><path d="${BRAD_U}" fill="${t.c('#1d4a35', dep)}" opacity=".5"/>${z}</g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${d}s">${g}</g>` : g;
}
/** Un brăduț mic de departe (o singură formă, fără trunchi). */
const BRADUT = 'M0 -46L-8 -30L-4 -30L-11 -15L-6 -15L-14 0H14L6 -15L11 -15L4 -30L8 -30Z';
function randBrazi(t, { y, x0 = -10, x1 = 410, pas = 13, s = 0.5, dep = 0.6, v = 0, golDe = null, golLa = null, zapada = false, verde = '#2f7350', unde = null }) {
  const rnd = aleator(v, 11 + Math.round(y));
  const id = uid('dbr');
  let p = `<defs><path id="${id}" d="${BRADUT}"/>${zapada ? `<path id="${id}z" d="M0 -46L-5 -36q5 3 10 0Z" fill="${t.c('#f4f8ff', dep)}"/>` : ''}</defs>`;
  for (let x = x0; x <= x1; x += pas * (0.75 + rnd() * 0.5)) {
    if (golDe != null && x > golDe && x < golLa) continue;
    const yy = r1((unde ? unde(x) : y) + rnd() * 4);
    const tr = `translate(${r1(x)} ${yy}) scale(${r2(s * (0.75 + rnd() * 0.5))})`;
    p += `<use href="#${id}" transform="${tr}"/>`;
    if (zapada) p += `<use href="#${id}z" transform="${tr}"/>`;
  }
  return `<g fill="${t.c(verde, dep)}">${p}</g>`;
}
/** Copac cu frunze (foios), cu tălpile în (x,y). fructe: culoare (mere, pere) sau nimic. */
function foios(x, y, s, t, { dep = 0, frunza = '#4f9a4e', fructe = null, leg = false, d = 0, zapada = false, v = 0 } = {}) {
  const f = t.c(frunza, dep);
  const u = t.c(amesteca(frunza, '#0f2a20', 0.45), dep);
  let fr = '';
  if (fructe) {
    const rnd = aleator(v, 5);
    const loc = [[-22, -66], [-6, -84], [14, -70], [24, -58], [-14, -52], [4, -98], [-28, -80], [20, -88], [0, -62]];
    for (const [fx, fy] of loc) fr += `<circle cx="${r1(fx + rnd() * 4)}" cy="${r1(fy + rnd() * 4)}" r="3.6" fill="${t.c(fructe, dep)}"/>`;
  }
  const z = zapada ? `<g fill="${t.c('#f4f8ff', dep * 0.6)}"><path d="M-30 -84q8 -16 22 -24q14 -6 26 2q14 8 14 22q-8 -10 -18 -12q-10 -2 -18 4q-10 2 -26 8Z"/><path d="M-44 -64q4 -10 14 -12q-4 6 -2 10q-6 -2 -12 2Z"/><path d="M44 -64q-2 -10 -12 -14q2 6 0 10q6 -1 12 4Z"/></g>` : '';
  const g = `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M-7 0L-5 -40L-16 -58L-12 -61L-2 -49L-1 -68H4L4 -50L13 -62L17 -59L6 -40L8 0Z" fill="${t.c('#6e4a2e', dep)}"/>
<circle cx="0" cy="-80" r="30" fill="${f}"/><circle cx="-26" cy="-64" r="22" fill="${f}"/><circle cx="26" cy="-64" r="22" fill="${f}"/><circle cx="-14" cy="-96" r="20" fill="${f}"/><circle cx="16" cy="-94" r="21" fill="${f}"/>
<path d="M-46 -60a22 22 0 0 0 40 12a30 30 0 0 0 30 2a22 22 0 0 0 24 -18a22 22 0 0 1 -34 6a30 30 0 0 1 -30 -2a22 22 0 0 1 -30 0Z" fill="${u}" opacity=".55"/>
<circle cx="-14" cy="-100" r="8" fill="#fff" opacity="${t.noapte ? 0.07 : 0.16}"/>${fr}${z}</g>`;
  return leg ? `<g class="il-leagana" style="animation-delay:${d}s">${g}</g>` : g;
}
/** O tufă rotundă, cu baza în (x,y). */
function tufa(x, y, s, t, { culoare = '#4c8f47', dep = 0, flori = null } = {}) {
  const c = t.c(culoare, dep);
  const u = t.c(amesteca(culoare, '#0f2a20', 0.45), dep);
  const fl = flori ? `<g fill="${t.c(flori, dep)}"><circle cx="-12" cy="-16" r="2.6"/><circle cx="4" cy="-24" r="2.6"/><circle cx="14" cy="-12" r="2.6"/><circle cx="-2" cy="-10" r="2.6"/></g>` : '';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><ellipse cx="0" cy="0" rx="24" ry="4" fill="#000" opacity=".15"/><circle cx="-12" cy="-10" r="12" fill="${c}"/><circle cx="10" cy="-11" r="13" fill="${c}"/><circle cx="0" cy="-19" r="13" fill="${c}"/><path d="M-24 -8a12 12 0 0 0 46 0a13 13 0 0 1 -22 6a12 12 0 0 1 -24 -6Z" fill="${u}" opacity=".6"/>${fl}</g>`;
}
/** O floare mică (tulpină + petale), cu baza în (x,y). */
function floare(x, y, s, t, culoare, { dep = 0 } = {}) {
  const c = t.c(culoare, dep);
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><path d="M0 0q-2 -8 0 -16" stroke="${t.c('#3f7f3c', dep)}" stroke-width="1.6" fill="none"/><g fill="${c}"><circle cx="0" cy="-20.5" r="2.6"/><circle cx="-3.6" cy="-17.6" r="2.6"/><circle cx="3.6" cy="-17.6" r="2.6"/><circle cx="-2.2" cy="-13.6" r="2.6"/><circle cx="2.2" cy="-13.6" r="2.6"/></g><circle cx="0" cy="-17" r="2" fill="${t.c('#f6d35c', dep)}"/></g>`;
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
/** Căsuță mică, departe, cu fereastra luminată noaptea și seara (și fum din horn). */
function casuta(x, y, s, t, { dep = 0.2, zapada = false, perete = '#e9d2a6', acoperis = '#b5573f' } = {}) {
  const geam = t.zi ? t.geam : '#ffd98a';
  const lum = t.zi ? '' : `<g opacity=".2"><circle cx="-6.5" cy="-14" r="12" fill="#ffd98a" class="il-licar"/></g>`;
  const z = zapada ? `<path d="M-26 -27L0 -48L26 -27q-4 3 -8 0q-5 4 -10 0q-4 4 -9 0q-5 4 -10 0q-4 3 -9 0Z" fill="${t.c('#f4f8ff', dep * 0.5)}"/><path d="M-26 0q13 -4 26 -1q14 -3 26 1V2H-26Z" fill="${t.c('#f4f8ff', dep * 0.5)}"/>` : '';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})"><rect x="-20" y="-27" width="40" height="27" fill="${t.c(perete, dep)}"/><path d="M-20 -27h40v27h-6z" fill="#000" opacity=".1"/>
<rect x="8" y="-46" width="7" height="14" fill="${t.c('#7a5040', dep)}"/><path d="M-26 -26L0 -46L26 -26Z" fill="${t.c(acoperis, dep)}"/>
${lum}<rect x="-12" y="-19" width="11" height="10" rx="1.5" fill="${geam}" class="il-licar"/><path d="M-6.5 -19v10M-12 -14h11" stroke="${t.c('#6a4a34', dep)}" stroke-width="1.2"/>
<rect x="5" y="-16" width="8" height="16" rx="1" fill="${t.c('#8a5a3a', dep)}"/>${z}
<g class="il-pluteste" fill="${t.zi ? '#ffffff' : '#a8b4d8'}" opacity=".4"><circle cx="12" cy="-52" r="3.5"/><circle cx="16" cy="-60" r="4.5"/><circle cx="22" cy="-70" r="5.5"/></g></g>`;
}
/** Coroane de frunze care atârnă din colțurile de sus (rama pădurii). */
function crengi(t, { frunza = '#3f8a4a' } = {}) {
  const c = t.c(amesteca(frunza, '#0f2a20', 0.3));
  const u = t.c(amesteca(frunza, '#0f2a20', 0.6));
  const l = t.c(amesteca(frunza, '#ffffff', 0.12));
  const colt = (oglinda) => `<g transform="${oglinda ? 'translate(400 6) scale(-1.25 1.25)' : 'translate(0 6) scale(1.25)'}"><g class="il-leagana" style="animation-delay:${oglinda ? 1.3 : 0}s">
<path d="M-10 22q44 -8 96 -28" stroke="${t.c('#4e3422')}" stroke-width="5" fill="none" stroke-linecap="round"/>
<g fill="${c}"><circle cx="4" cy="-6" r="30"/><circle cx="42" cy="-12" r="22"/><circle cx="-6" cy="30" r="18"/><circle cx="72" cy="-14" r="14"/></g>
<g fill="${u}"><circle cx="18" cy="12" r="13"/><circle cx="50" cy="2" r="9"/><circle cx="2" cy="40" r="9"/></g>
<g fill="${l}" opacity=".5"><circle cx="-4" cy="-14" r="10"/><circle cx="38" cy="-20" r="7"/></g>
<g fill="${c}"><ellipse cx="30" cy="22" rx="3.6" ry="6" transform="rotate(-20 30 22)"/><ellipse cx="60" cy="12" rx="3.2" ry="5.4" transform="rotate(15 60 12)"/><ellipse cx="84" cy="0" rx="3" ry="5" transform="rotate(-10 84 0)"/><ellipse cx="12" cy="52" rx="3.2" ry="5.4" transform="rotate(10 12 52)"/></g></g></g>`;
  return colt(false) + colt(true);
}
/** Ferigă (🌿) cu baza în (x,y): frunze arcuite cu foliole scurte. */
function feriga(x, y, s, t, { dep = 0 } = {}) {
  const fr = (a, l) => {
    let d = `M0 0q3 ${r1(-l / 2)} 0 ${-l}`;
    for (let i = 1; i < 6; i++) {
      const yy = r1(-l * (0.12 + i * 0.15));
      const w = r1(5.5 - i * 0.7);
      d += `M0 ${yy}l${-w} -2.6M0 ${yy}l${w} -2.6`;
    }
    return `<path transform="rotate(${a})" d="${d}"/>`;
  };
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r2(s)})" stroke="${t.c('#4f9a52', dep)}" stroke-width="2.2" stroke-linecap="round" fill="none">${fr(-48, 20)}${fr(-20, 26)}${fr(8, 28)}${fr(36, 23)}${fr(60, 17)}</g>`;
}
/** Oglindește peisajul (nu și cerul) pentru variantele impare, ca paginile la rând să nu fie identice. */
const oglinda = (v, s) => (v % 2 ? `<g transform="translate(400 0) scale(-1 1)">${s}</g>` : s);

// ---------------------------------------------------------------- decorurile
function padure(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 3);
  let p = '';
  // depărtarea: deal pal cu brăduți, apoi un rând mai aproape, cu poiana deschisă la mijloc
  p += deal([[0, 176], [90, 166], [200, 180], [310, 164], [400, 174]], t.c('#5c9a68', 0.8));
  p += randBrazi(t, { y: 184, pas: 9, s: 0.55, dep: 0.72, v, unde: (x) => 182 - Math.sin(x / 60) * 6 });
  p += deal([[0, 198], [120, 194], [230, 204], [400, 194]], t.c('#4f8c55', 0.5));
  p += randBrazi(t, { y: 206, pas: 12, s: 0.85, dep: 0.5, v: v + 1, golDe: 150 + rnd() * 10, golLa: 246 + rnd() * 10 });
  p += randBrazi(t, { y: 228, pas: 15, s: 1.35, dep: 0.3, v: v + 2, golDe: 112, golLa: 288, unde: (x) => 226 + Math.abs(x - 200) / 40 });
  // pajiștea și poiana
  p += deal([[0, 222], [140, 218], [260, 224], [400, 218]], t.c('#5f9e52'));
  p += `<ellipse cx="200" cy="256" rx="170" ry="30" fill="${t.c('#7cb65f')}"/><ellipse cx="200" cy="254" rx="120" ry="18" fill="${t.c('#88c06a')}" opacity=".8"/>`;
  p += `<path d="M186 300q14 -30 6 -48q-6 -18 12 -30q6 -2 8 0q-12 12 -4 28q12 22 2 50Z" fill="${t.c('#c9b07a')}" opacity=".5"/>`;
  // flori mici în poiană
  const culori = ['#f6f2e8', '#f4c74e', '#e98fae', '#b79be0'];
  for (let i = 0; i < 9; i++) {
    const x = 104 + rnd() * 196;
    const y = 238 + rnd() * 30;
    if (Math.abs(x - 200) < 26) continue;
    p += `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.8" fill="${t.c(culori[(i + v) % culori.length])}"/>`;
  }
  // marginea pădurii din jurul poienii: brazi mijlocii, tot mai mici spre mijloc
  // margini: copaci mari, tufe, ciuperci, ferigi
  p += foios(64, 238, 0.95, t, { dep: 0.15, leg: true, d: 0.6, frunza: v % 3 === 1 ? '#6aa04a' : '#4f9a4e' });
  p += brad(28, 266, 1.7, t, { leg: true, d: 0 });
  p += brad(338, 240, 1.05, t, { dep: 0.15, leg: true, d: 1.2 });
  p += foios(372, 268, 1.32, t, { leg: true, d: 0.3, frunza: v % 3 === 2 ? '#c9893c' : '#4c9450' });
  p += tufa(96, 252, 0.9, t) + tufa(318, 258, 1, t, { flori: v % 2 ? '#f4c74e' : '#e98fae' });
  p += feriga(112, 262, 0.9, t) + feriga(296, 270, 1, t) + feriga(52, 276, 1.1, t);
  p += `<g transform="translate(78 266)"><rect x="-2" y="-8" width="4" height="8" rx="2" fill="${t.c('#f1e6d2')}"/><path d="M-8 -7q8 -12 16 0Z" fill="${t.c('#d9574a')}"/><circle cx="-2" cy="-9" r="1.3" fill="#fff" opacity=".8"/><rect x="7" y="-5" width="3" height="5" rx="1.5" fill="${t.c('#f1e6d2')}"/><path d="M4 -4q4.5 -8 9 0Z" fill="${t.c('#d9574a')}"/></g>`;
  p += licurici(t, [[110, 200], [300, 188], [84, 160], [330, 214], [250, 170], [146, 222]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 200 }) + oglinda(v, p),
    rama: crengi(t, { frunza: v % 3 === 2 ? '#5a9a40' : '#3f8a4a' }),
    fata: iarba(t, { locuri: [8, 60, 118, 286, 344, 396] }),
    sol: 250,
    cer: { x: 80, y: 14, w: 240, h: 106 },
  };
}

function munte(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 4);
  const z = t.c('#f6f9ff', 0.3);
  // piscurile din depărtare: cele înalte pe margini, cele joase la mijloc
  const pisc = (x, y, w, h, dep, cul) => {
    const st = x - w;
    const dr = x + w;
    const X = (f) => r1(x + w * f);
    const Y = (f) => r1(y - h * f);
    return `<path d="M${st} ${y}L${X(-0.3)} ${Y(0.6)}L${x} ${y - h}L${X(0.35)} ${Y(0.55)}L${dr} ${y}V${y + 20}H${st}Z" fill="${t.c(cul, dep)}"/><path d="M${x} ${y - h}L${X(0.35)} ${Y(0.55)}L${dr} ${y}H${X(0.1)}Z" fill="#000" opacity=".12"/><path d="M${X(-0.3)} ${Y(0.6)}L${x} ${y - h}L${X(0.35)} ${Y(0.55)}L${X(0.22)} ${Y(0.5)}L${X(0.1)} ${Y(0.6)}L${X(-0.02)} ${Y(0.5)}L${X(-0.16)} ${Y(0.58)}Z" fill="${z}"/>`;
  };
  let p = '';
  p += pisc(200, 196, 110, 74, 0.72, '#8d95b8');
  p += pisc(40, 196, 120, 136, 0.55, '#7e88ae') + pisc(372, 196, 120, 124, 0.55, '#7e88ae');
  p += pisc(126, 200, 70, 70, 0.5, '#7a85a8') + pisc(300, 200, 80, 88, 0.5, '#7a85a8');
  p += deal([[0, 200], [100, 192], [210, 204], [320, 190], [400, 198]], t.c('#5f9a62', 0.5));
  p += randBrazi(t, { y: 204, pas: 13, s: 0.5, dep: 0.45, v, golDe: 110, golLa: 290, unde: (x) => 202 - Math.sin(x / 50) * 4 });
  p += casuta(316, 210, 0.55, t, { dep: 0.3, perete: '#c48a56', acoperis: '#6e4629' });
  // pajiștea de munte, cu pietre și flori
  p += deal([[0, 224], [150, 216], [280, 226], [400, 214]], t.c('#78b257'));
  p += `<ellipse cx="200" cy="260" rx="190" ry="30" fill="${t.c('#86bd62')}"/>`;
  p += piatra(64, 250, 1.4, t) + piatra(88, 256, 0.8, t) + piatra(342, 262, 1.6, t) + piatra(310, 236, 0.7, t, { dep: 0.2 });
  p += brad(22, 262, 1.25, t, { leg: true }) + brad(380, 250, 1.05, t, { leg: true, d: 0.9, dep: 0.1 });
  const cul = ['#f4c74e', '#f6f2e8', '#b79be0', '#e98fae'];
  for (let i = 0; i < 12; i++) {
    const x = 40 + rnd() * 320;
    const y = 232 + rnd() * 36;
    p += `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.9" fill="${t.c(cul[(i + v) % 4])}"/>`;
  }
  p += floare(110, 274, 0.9, t, '#f4c74e') + floare(122, 278, 0.7, t, '#f6f2e8') + floare(290, 276, 0.85, t, '#b79be0');
  return {
    spate: STIL_D + cer(t, v, { orizont: 196 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { culoare: '#4f8f44', locuri: [20, 76, 330, 388], h: 13 }),
    sol: 252,
    cer: { x: 100, y: 12, w: 200, h: 96 },
  };
}

function lac(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const apa = t.c('#5aa6c8');
  const apaJos = t.c('#3f86b0');
  const g = uid('dapa');
  let p = '';
  p += deal([[0, 176], [80, 164], [190, 178], [300, 160], [400, 172]], t.c('#6aa070', 0.75));
  p += randBrazi(t, { y: 184, pas: 12, s: 0.46, dep: 0.62, v, unde: (x) => 182 - Math.sin(x / 55) * 4 });
  // apa, cu reflexii care se mișcă încet
  p += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${amesteca(apa, t.jos, 0.35)}"/><stop offset="1" stop-color="${apaJos}"/></linearGradient></defs><rect x="-10" y="186" width="420" height="44" fill="url(#${g})"/>`;
  const sclip = t.zi ? '#ffffff' : '#fff3c4';
  p += `<g class="il-d-val" stroke="${sclip}" stroke-linecap="round" opacity="${t.zi ? 0.5 : 0.32}"><path d="M160 193h22M214 196h12M124 204h16M240 203h26M180 214h28M96 221h14M266 219h18" stroke-width="1.5"/></g>`;
  p += `<g class="il-d-sclipire" fill="${sclip}"><circle cx="196" cy="208" r="1.3"/><circle cx="252" cy="196" r="1.1"/><circle cx="140" cy="214" r="1.1"/></g>`;
  // nuferi pe apă
  const nufar = (x, y, s, floare) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0a14 5 0 1 0 0.1 0Z" fill="${t.c('#4f9a52')}"/><path d="M0 0l9 -3a14 5 0 0 0 -9 -2Z" fill="${apaJos}"/>${floare ? `<g transform="translate(-2 -2)"><path d="M-6 0q0 -6 2 -8q2 3 4 3q2 0 4 -3q2 2 2 8Z" fill="${t.c('#f4b6c8')}"/><path d="M-2 0q0 -6 2 -9q2 3 2 9Z" fill="${t.c('#fbe3ea')}"/></g>` : ''}</g>`;
  p += nufar(120, 212, 0.9, true) + nufar(150, 220, 0.7, false) + nufar(268, 210, 0.8, false) + nufar(292, 222, 1, true);
  // malul din față
  p += `<path d="M-10 226q60 -6 120 -2q90 6 180 -4q60 -4 120 2V300H-10Z" fill="${t.c('#6faa55')}"/><path d="M-10 226q60 -6 120 -2q90 6 180 -4q60 -4 120 2v4q-60 -4 -120 0q-90 8 -180 2q-60 -4 -120 2Z" fill="${t.c('#c9b07a')}" opacity=".55"/>`;
  p += `<ellipse cx="200" cy="262" rx="170" ry="24" fill="${t.c('#7db862')}" opacity=".8"/>`;
  // stuful: smocuri pe margini, cu păpuri
  const stuf = (x, y, s) => {
    let q = '';
    const fire = [[-10, -50, -6], [-4, -64, -2], [2, -58, 3], [8, -46, 8], [-14, -38, -12], [12, -34, 14]];
    for (const [dx, h, cx] of fire) q += `<path d="M${dx} 0Q${dx} ${r1(h * 0.6)} ${cx} ${h}" stroke="${t.c('#5c8f3e')}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    q += `<rect x="-6" y="-60" width="5" height="16" rx="2.5" fill="${t.c('#8a5a34')}"/><rect x="1" y="-54" width="5" height="14" rx="2.5" fill="${t.c('#7c4e2b')}"/>`;
    return `<g class="il-leagana" style="animation-delay:${r1(x / 100)}s"><g transform="translate(${x} ${y}) scale(${s})">${q}</g></g>`;
  };
  p += stuf(34, 236, 1.3) + stuf(70, 232, 0.9) + stuf(352, 234, 1.2) + stuf(384, 240, 1.4) + stuf(318, 228, 0.7);
  p += foios(16, 230, 0.85, t, { dep: 0.1, frunza: '#5a9a4c', leg: true, d: 0.4 });
  p += piatra(104, 262, 1, t) + piatra(300, 270, 1.2, t);
  p += licurici(t, [[90, 196], [312, 200], [240, 180], [60, 170]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 186 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [14, 82, 300, 370], h: 15 }),
    sol: 252,
    cer: { x: 70, y: 14, w: 260, h: 110 },
  };
}

function mare(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const g = uid('dmare');
  const m = t.c('#3f9fc8');
  const mJos = t.c('#2f86b4');
  const sclip = t.zi ? '#ffffff' : '#fff3c4';
  let p = '';
  // marea până la orizont, cu insula și farul în depărtare
  p += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${amesteca(m, t.jos, 0.4)}"/><stop offset="1" stop-color="${mJos}"/></linearGradient></defs><rect x="-10" y="176" width="420" height="70" fill="url(#${g})"/>`;
  p += `<path d="M300 177q14 -12 30 -10q18 0 28 10Z" fill="${t.c('#4f8a58', 0.6)}"/><path d="M326 168q-2 -12 2 -20" stroke="${t.c('#7a5a3a', 0.6)}" stroke-width="2" fill="none"/><g fill="${t.c('#4f8a58', 0.6)}"><path d="M328 148q-10 -2 -14 4q8 -4 14 -2Z"/><path d="M328 148q10 -3 15 3q-8 -3 -15 -1Z"/><path d="M328 148q-4 -8 -12 -8q8 2 12 8Z"/><path d="M328 148q6 -8 13 -6q-8 1 -13 6Z"/></g>`;
  p += `<g transform="translate(64 177)"><path d="M-4 0l1.5 -24h5L4 0Z" fill="${t.c('#f4efe6', 0.4)}"/><path d="M-3.2 -8h6.4v4h-6.4zM-2.6 -18h5.2v4h-5.2z" fill="${t.c('#d9574a', 0.4)}"/><rect x="-3.5" y="-29" width="7" height="5" rx="1" fill="${t.zi ? '#f4efe6' : '#ffe9a0'}" class="il-licar"/>${t.zi ? '' : '<g opacity=".3"><circle cx="0" cy="-26.5" r="9" fill="#ffe9a0" class="il-licar"/></g>'}<path d="M-5 -29l5 -4l5 4Z" fill="${t.c('#d9574a', 0.4)}"/></g>`;
  p += `<g transform="translate(150 182)"><path d="M-9 0h18l-3 4h-12Z" fill="${t.c('#c97a4a', 0.5)}"/><path d="M0 -1v-14l8 13Z" fill="${t.c('#f6f2e8', 0.5)}"/></g>`;
  // valurile: creste mici, în rânduri care se mișcă încet (mai mici în depărtare)
  const rnd = aleator(v, 6);
  p += `<path d="M-10 196q100 -3 210 0t210 0V210q-100 -3 -210 0t-210 0Z" fill="#fff" opacity=".06"/><path d="M-10 214q100 -3 210 0t210 0V228q-100 -3 -210 0t-210 0Z" fill="#fff" opacity=".07"/>`;
  [[187, 8, 6], [200, 11, 6], [215, 15, 5], [229, 19, 5]].forEach(([y, w, n], k) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const x = r1(((i + rnd() * 0.7) * 420) / n - 10);
      d += `M${x} ${r1(y + rnd() * 4)}q${r1(w / 2)} ${r1(-w / 4)} ${w} 0`;
    }
    p += `<path class="il-d-val" style="animation-delay:${-k * 1.7}s" d="${d}" stroke="${sclip}" stroke-width="${r1(1.2 + k * 0.3)}" fill="none" stroke-linecap="round" opacity="${t.zi ? 0.6 : 0.3}"/>`;
  });
  p += `<g class="il-d-sclipire" fill="${sclip}"><circle cx="180" cy="194" r="1.3"/><circle cx="236" cy="186" r="1.1"/><circle cx="120" cy="210" r="1.2"/><circle cx="276" cy="220" r="1.2"/></g>`;
  // plaja: spuma care vine și pleacă, nisipul ud, nisipul uscat (noaptea nisipul rămâne puțin cald)
  const nisip = (c) => (t.noapte ? amesteca(t.c(c), '#a8906a', 0.3) : t.c(c));
  p += `<path d="M-10 236q50 -8 100 -2q70 8 140 -2q90 -10 180 2V300H-10Z" fill="${nisip('#d9b98a')}"/>`;
  p += `<path class="il-d-spuma" d="M-10 234q50 -8 100 -2q70 8 140 -2q90 -10 180 2v5q-90 -10 -180 0q-70 9 -140 1q-50 -6 -100 2Z" fill="${t.zi ? '#ffffff' : t.c('#eaf4fb')}" opacity=".85"/>`;
  p += `<path d="M-10 242q60 -4 120 0q90 6 180 -2q60 -4 120 2V300H-10Z" fill="${nisip('#ecd3a2')}"/><ellipse cx="200" cy="270" rx="200" ry="26" fill="${nisip('#f2dcae')}" opacity=".7"/>`;
  // scoici, o stea de mare, ierburi de dună pe margini
  p += `<g transform="translate(96 274)"><path d="M-7 0q-1 -9 7 -10q8 1 7 10Z" fill="${t.c('#f0a8a0')}"/><path d="M-4 -1l3 -8M0 0v-9M4 -1l-3 -8" stroke="${t.c('#d98078')}" stroke-width="1"/></g>`;
  p += `<g transform="translate(310 282) rotate(14)"><path d="M0 -9l2.6 5.4l6 .6l-4.4 4l1.4 6l-5.6 -3l-5.6 3l1.4 -6l-4.4 -4l6 -.6Z" fill="${t.c('#f08a5a')}"/><circle r="1.4" fill="${t.c('#ffd6a0')}"/></g>`;
  p += `<g transform="translate(258 262)"><path d="M0 0q-6 -1 -6 -6q0 -5 6 -5q8 0 8 7q0 4 -8 4Z" fill="${t.c('#f6e7d0')}"/><path d="M0 -6q3 -1 4 2" stroke="${t.c('#c9a47a')}" stroke-width="1" fill="none"/></g>`;
  const duna = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${t.c('#8aa65a')}" stroke-width="2" fill="none" stroke-linecap="round"><path d="M0 0q-4 -14 -12 -22M2 0q0 -16 4 -28M4 0q6 -12 14 -18M-2 0q-8 -8 -18 -10"/></g>`;
  p += duna(26, 262, 1.2) + duna(48, 258, 0.8) + duna(374, 264, 1.3);
  return {
    spate: STIL_D + cer(t, v, { orizont: 178 }) + oglinda(v, p),
    rama: '',
    fata: `<g fill="${t.noapte ? amesteca(t.c('#d9b98a'), '#a8906a', 0.3) : t.c('#d9b98a')}" opacity=".7"><ellipse cx="40" cy="296" rx="50" ry="8"/><ellipse cx="360" cy="298" rx="60" ry="9"/></g>`,
    sol: 254,
    cer: { x: 60, y: 14, w: 280, h: 120 },
  };
}

function iarna(o = {}) {
  const tt = moment(o.timp);
  // iarna: cerul de seară e mai rece, iar zăpada rămâne luminoasă
  const t = { ...tt, c: (zi, dep = 0) => amesteca(amesteca(zi, tt.nuanta, tt.cat * 0.85), tt.ceata, dep) };
  const v = Math.abs(o.v | 0);
  const zap = '#f2f6fd';
  const zapU = '#c9d6ec';
  let p = '';
  p += deal([[0, 180], [100, 168], [210, 184], [330, 166], [400, 178]], t.c('#e6eef9', 0.55));
  p += randBrazi(t, { y: 188, pas: 12, s: 0.42, dep: 0.55, v, zapada: true, unde: (x) => 184 - Math.sin(x / 58) * 5, golDe: 286, golLa: 352 });
  // căsuța din depărtare, pe deal, cu fereastra luminată
  p += deal([[0, 206], [130, 198], [250, 208], [330, 194], [400, 200]], t.c('#eaf0fa', 0.3));
  p += brad(254, 204, 0.36, t, { dep: 0.3, zapada: true }) + brad(318, 200, 0.42, t, { dep: 0.3, zapada: true });
  p += casuta(288, 202, 0.8, t, { dep: 0.25, zapada: true });
  p += casuta(132, 198, 0.46, t, { dep: 0.4, zapada: true, perete: '#d9b88a', acoperis: '#8a4a3a' });
  // zăpada din față, cu umbre albăstrui și urme mici
  p += deal([[0, 224], [150, 218], [270, 226], [400, 218]], t.c(zap));
  p += `<path d="M-10 236q80 -10 160 -2q50 6 100 0" stroke="${t.c(zapU)}" stroke-width="5" fill="none" opacity=".5"/><ellipse cx="200" cy="268" rx="200" ry="26" fill="${t.c('#ffffff')}" opacity=".45"/>`;
  p += brad(30, 268, 1.6, t, { zapada: true, leg: true }) + brad(84, 244, 0.95, t, { zapada: true, dep: 0.12, leg: true, d: 0.8 });
  p += brad(376, 272, 1.5, t, { zapada: true, leg: true, d: 0.4 }) + brad(338, 244, 0.85, t, { zapada: true, dep: 0.12, leg: true, d: 1.1 });
  p += `<g fill="${t.c(zapU)}" opacity=".7"><ellipse cx="60" cy="272" rx="30" ry="5"/><ellipse cx="350" cy="276" rx="36" ry="5"/></g>`;
  // sclipiri pe zăpadă
  p += `<g class="il-d-sclipire" fill="#ffffff"><circle cx="128" cy="262" r="1.2"/><circle cx="244" cy="276" r="1.2"/><circle cx="296" cy="252" r="1"/><circle cx="168" cy="284" r="1"/></g>`;
  return {
    spate: STIL_D + cer(tt, v, { orizont: 196, ...(tt.noapte ? {} : tt.zi ? { sus: '#7bb6e2', mij: '#b9dcf2', jos: '#eef7fc' } : { sus: '#2b2f6e', mij: '#7a5a9a', jos: '#e8a888' }) }) + oglinda(v, p),
    rama: '',
    fata: `<g fill="${t.c('#ffffff')}" opacity=".8"><ellipse cx="30" cy="298" rx="50" ry="10"/><ellipse cx="372" cy="298" rx="56" ry="11"/></g>`,
    sol: 252,
    cer: { x: 70, y: 14, w: 260, h: 110 },
  };
}

function gradina(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 9);
  let p = '';
  p += deal([[0, 182], [110, 172], [220, 186], [330, 170], [400, 180]], t.c('#78ab6a', 0.75));
  p += randBrazi(t, { y: 186, pas: 18, s: 0.34, dep: 0.7, v, verde: '#3f7f52' });
  p += deal([[0, 198], [140, 192], [260, 200], [400, 192]], t.c('#6aa45a', 0.45));
  // gardul de lemn din spate
  const lemn = t.c('#c9945c');
  const lemnU = t.c('#9a6a3e');
  let sc = '';
  let um = '';
  for (let x = -6; x < 410; x += 17) {
    sc += `M${x} 236V204l5 -6l5 6V236Z`;
    um += `M${x + 5} 198l5 6V236h-5Z`;
  }
  p += `<rect x="-10" y="206" width="420" height="5" rx="2" fill="${lemnU}"/><rect x="-10" y="220" width="420" height="5" rx="2" fill="${lemnU}"/><path d="${sc}" fill="${lemn}"/><path d="${um}" fill="#000" opacity=".12"/>`;
  // iarba grădinii
  p += `<path d="M-10 232q100 -6 210 -2q100 4 210 -2V300H-10Z" fill="${t.c('#6aac52')}"/><ellipse cx="200" cy="262" rx="160" ry="24" fill="${t.c('#7cba60')}" opacity=".8"/>`;
  // flori înalte lângă gard (nalbe, floarea-soarelui) și straturi de flori
  const cul = ['#e98fae', '#f4c74e', '#f6f2e8', '#e07a6a', '#b79be0', '#f0a36b'];
  const nalba = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0V-40" stroke="${t.c('#3f7f3c')}" stroke-width="2"/><ellipse cx="-5" cy="-14" rx="5" ry="2.4" fill="${t.c('#4f9a4e')}" transform="rotate(-30 -5 -14)"/><g fill="${t.c(c)}"><circle cy="-22" r="4"/><circle cy="-30" r="3.6"/><circle cy="-37" r="3"/><circle cy="-43" r="2.2"/></g><g fill="${t.c('#f6e7a0')}"><circle cy="-22" r="1.2"/><circle cy="-30" r="1"/></g></g>`;
  const soare = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-54" stroke="${t.c('#4f8a3c')}" stroke-width="3"/><ellipse cx="7" cy="-26" rx="8" ry="3.6" fill="${t.c('#4f9a4e')}" transform="rotate(-25 7 -26)"/><g fill="${t.c('#f4c03a')}">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="-66" rx="3" ry="7" transform="rotate(${i * 36} 0 -58)"/>`).join('')}</g><circle cy="-58" r="6" fill="${t.c('#8a5a2a')}"/></g>`;
  p += soare(22, 240, 1.15) + soare(44, 236, 0.9) + soare(380, 242, 1.1);
  for (let i = 0; i < 6; i++) p += nalba(r1(70 + i * 16 + rnd() * 6) + (i > 2 ? 190 : 0), 236, cul[(i + v) % cul.length]);
  p += tufa(64, 258, 1.1, t, { flori: cul[(v + 1) % cul.length] }) + tufa(340, 260, 1.15, t, { flori: cul[(v + 3) % cul.length] });
  p += foios(372, 230, 0.9, t, { dep: 0.1, fructe: '#d9473c', leg: true, d: 0.5, v, frunza: '#56a04e' });
  const strat = (x, y, w) => {
    let q = `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="6" fill="${t.c('#8a5a3a')}" opacity=".55"/>`;
    for (let i = 0; i < 5; i++) q += floare(r1(x - w + 6 + i * ((w * 2 - 12) / 4)), y + 2, 0.7, t, cul[(i + v + 2) % cul.length]);
    return q;
  };
  p += strat(56, 280, 34) + strat(348, 282, 36);
  // un fluture de lumină noaptea: licurici
  p += licurici(t, [[120, 206], [290, 196], [200, 184], [86, 178]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 196 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [120, 180, 236, 290], h: 12 }),
    sol: 254,
    cer: { x: 70, y: 14, w: 260, h: 110 },
  };
}

function camp(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const grau = t.c('#ecc65c');
  const grauU = t.c('#c99a3c');
  let p = '';
  // dealurile din depărtare, cu ogoare în fâșii și un copac singur
  p += deal([[0, 178], [90, 166], [200, 180], [320, 162], [400, 174]], t.c('#86b46a', 0.7));
  p += `<g opacity=".75"><path d="M190 182q60 -14 140 -22l8 6q-70 8 -140 22Z" fill="${t.c('#e0c46a', 0.6)}"/><path d="M200 190q60 -12 150 -20l6 6q-80 8 -150 20Z" fill="${t.c('#a8c46a', 0.6)}"/><path d="M20 176q40 -8 80 -10l12 8q-40 2 -88 8Z" fill="${t.c('#d4b070', 0.6)}"/></g>`;
  p += foios(300, 168, 0.34, t, { dep: 0.55 });
  p += deal([[0, 198], [130, 190], [260, 200], [400, 190]], t.c('#9cbf62', 0.4));
  // căpița din lan
  const capita = (x, y, s, dep = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="4" fill="#000" opacity=".15"/><path d="M-22 0q-3 -28 22 -44q25 16 22 44Z" fill="${t.c('#e6c060', dep)}"/><path d="M0 -44q25 16 22 44H6q6 -26 -6 -44Z" fill="#000" opacity=".12"/><path d="M-16 -12q16 -4 32 0M-12 -26q12 -3 24 0M-18 -4q8 -2 14 0" stroke="${t.c('#b8903c', dep)}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M0 -44v-7" stroke="${t.c('#7c5a34', dep)}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  p += capita(316, 204, 0.6, 0.35) + capita(346, 206, 0.45, 0.4);
  // lanul de grâu: marginea de sus din spice, tulpini fine
  let sp = '';
  for (let x = -10; x < 412; x += 7) sp += `q3.5 ${r1(-4 - 3 * Math.abs(Math.sin(x * 1.7)))} 7 ${r1(Math.sin(x / 9) * 1.2)}`;
  let tu = '';
  for (let x = -6; x < 410; x += 11) tu += `M${x} ${r1(214 + 4 * Math.abs(Math.sin(x)))}q1 6 0 ${r1(8 + 6 * Math.abs(Math.sin(x * 3)))}`;
  p += `<path d="M-10 212${sp}V250H-10Z" fill="${grau}"/><path d="${tu}" stroke="${grauU}" stroke-width="1.2" fill="none" opacity=".3"/><path d="M-10 232q100 -4 210 0t210 0V250H-10Z" fill="${grauU}" opacity=".35"/>`;
  // pajiștea cosită din față, unde stau personajele
  p += `<path d="M-10 242q60 -6 120 -2q90 6 180 -2q60 -4 120 2V300H-10Z" fill="${t.c('#a9c45e')}"/><ellipse cx="200" cy="268" rx="180" ry="24" fill="${t.c('#bcd06a')}" opacity=".7"/>`;
  p += `<path d="M-10 243q60 -6 120 -2q90 6 180 -2q60 -4 120 2" stroke="${grauU}" stroke-width="3" fill="none" stroke-dasharray="2 4" opacity=".6"/>`;
  p += capita(36, 256, 1.2) + capita(372, 252, 1.05);
  // spice mari pe margini și maci
  const spic = (x, y, s, d) => `<g class="il-leagana" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q2 -30 -2 -60" stroke="${grauU}" stroke-width="2" fill="none"/><g fill="${grau}">${[0, 1, 2, 3].map((i) => `<ellipse cx="-4" cy="${-58 + i * 6}" rx="2.4" ry="4.4" transform="rotate(-25 -4 ${-58 + i * 6})"/><ellipse cx="1" cy="${-60 + i * 6}" rx="2.4" ry="4.4" transform="rotate(25 1 ${-60 + i * 6})"/>`).join('')}</g></g></g>`;
  p += spic(70, 252, 0.8, 0) + spic(82, 256, 0.7, 0.7) + spic(326, 254, 0.8, 0.3);
  const mac = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0q1 -8 0 -14" stroke="${t.c('#4f8a3c')}" stroke-width="1.4" fill="none"/><circle cy="-16" r="4" fill="${t.c('#e04a3c')}"/><circle cy="-16" r="1.3" fill="${t.c('#2a1a10')}"/></g>`;
  p += mac(100, 244) + mac(112, 240) + mac(290, 242) + mac(304, 246) + mac(150, 238);
  p += licurici(t, [[140, 200], [270, 192], [210, 180]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 186 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { culoare: '#86a84a', locuri: [10, 66, 334, 392], h: 13 }),
    sol: 256,
    cer: { x: 70, y: 14, w: 260, h: 110 },
  };
}

function nori(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  // culorile norilor: luminați de lună (albăstrui), de apus (piersică-roz) sau albi
  const n = t.noapte ? ['#c3cdec', '#a7b4df', '#8d9cc9', '#6f80b6'] : t.zi ? ['#ffffff', '#f2f7fc', '#dfeaf6', '#c4d6ea'] : ['#ffe2cc', '#f7c2b8', '#d99aae', '#a77a9e'];
  const pufos = (y, raze, cul, umbra, extra = '') => {
    let s = '';
    let x = -20;
    let i = 0;
    while (x < 430) {
      const rr = raze[i % raze.length];
      s += `<circle cx="${x}" cy="${y}" r="${rr}"/>`;
      x = r1(x + rr * 1.3);
      i++;
    }
    return `<g ${extra}><g fill="${cul}">${s}<rect x="-20" y="${y}" width="450" height="${300 - y}"/></g><rect x="-20" y="${y + 6}" width="450" height="${300 - y}" fill="${umbra}" opacity=".25"/></g>`;
  };
  let p = '';
  p += pufos(190, [10, 14, 9, 12, 16, 11], n[3], n[3], 'class="il-nor" opacity=".8"');
  p += pufos(206, [16, 22, 14, 19, 24, 15], n[2], n[3], 'class="il-nor" style="animation-delay:-12s;animation-direction:alternate-reverse"');
  // norii mici care plutesc în depărtare
  const norisor = (x, y, s, c) => `<g class="il-pluteste" style="animation-delay:${r1(x / 80)}s"><g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse rx="26" ry="8"/><circle cx="-10" cy="-6" r="10"/><circle cx="8" cy="-9" r="12"/></g></g>`;
  p += norisor(46, 150, 0.9, n[1]) + norisor(350, 136, 1.1, n[1]) + norisor(300, 172, 0.6, n[2]);
  // norul mare pe care stau personajele: sus plat și moale
  const nm = `<path d="M-10 300V246q10 -22 34 -14q12 -24 40 -14q20 -16 46 -2q60 -6 160 0q26 -14 46 2q28 -10 40 14q24 -8 54 14V300Z" fill="${n[0]}"/>
<path d="M-10 262q60 8 120 2q90 -6 180 0q60 4 120 -4V300H-10Z" fill="${n[1]}" opacity=".9"/><path d="M-10 282q80 6 200 0q120 -6 220 4V300H-10Z" fill="${n[2]}" opacity=".7"/>
<g fill="#fff" opacity="${t.zi ? 0.8 : 0.35}"><ellipse cx="62" cy="226" rx="14" ry="4"/><ellipse cx="330" cy="226" rx="16" ry="4"/><ellipse cx="200" cy="244" rx="70" ry="3"/></g>`;
  p += nm;
  return {
    spate: STIL_D + cer(t, v, { orizont: 210, stele: t.noapte ? 70 : t.stele }) + oglinda(v, p),
    rama: '',
    fata: '',
    sol: 248,
    cer: { x: 50, y: 12, w: 300, h: 120 },
  };
}

function spatiu(o = {}) {
  const timp = o.timp || 'noapte';
  const v = Math.abs(o.v | 0);
  // spațiul e mereu „noapte”; seara are mai mult violet, ziua e mai luminos și mai albastru
  const cul = {
    noapte: { sus: '#070f2c', mij: '#16245a', jos: '#2a3878', ceata: '#3b3f86', sol: '#b8b4d6' },
    seara: { sus: '#140c34', mij: '#3a2468', jos: '#7a3f86', ceata: '#6a4a96', sol: '#c9b4d6' },
    zi: { sus: '#16226a', mij: '#2f4aa0', jos: '#5a78c8', ceata: '#5a6ab8', sol: '#cfcbe6' },
  }[timp];
  if (!cul) return spatiu({ ...o, timp: 'noapte' });
  const t = { ...MOMENTE.noapte, ...cul, c: (c) => c };
  let p = '';
  // nebuloasă moale și planetele din depărtare
  const nb = uid('dneb');
  p += `<defs><radialGradient id="${nb}"><stop offset="0" stop-color="${timp === 'seara' ? '#e08ac0' : '#8a7ae0'}" stop-opacity=".35"/><stop offset="1" stop-color="#8a7ae0" stop-opacity="0"/></radialGradient></defs><ellipse cx="${v % 2 ? 300 : 110}" cy="120" rx="150" ry="60" fill="url(#${nb})"/>`;
  const planeta = (x, y, r, a, b, inel) => `<g class="il-pluteste" style="animation-delay:${r1(x / 70)}s"><circle cx="${x}" cy="${y}" r="${r1(r * 1.8)}" fill="${a}" opacity=".12"/>${inel ? `<ellipse cx="${x}" cy="${y}" rx="${r1(r * 1.9)}" ry="${r1(r * 0.5)}" fill="none" stroke="${inel}" stroke-width="${r1(r * 0.28)}" opacity=".9"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><path d="M${x - r} ${y}a${r} ${r} 0 0 0 ${r * 2} 0a${r} ${r1(r * 0.7)} 0 0 1 ${-r * 2} 0Z" fill="${b}" opacity=".6"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.4)}" r="${r1(r * 0.22)}" fill="#fff" opacity=".35"/>${inel ? `<path d="M${r1(x - r * 1.9)} ${y}a${r1(r * 1.9)} ${r1(r * 0.5)} 0 0 0 ${r1(r * 3.8)} 0" fill="none" stroke="${inel}" stroke-width="${r1(r * 0.28)}"/>` : ''}</g>`;
  p += planeta(54, 150, 14, '#f0b26a', '#c9784a', '#f6dca0');
  p += planeta(352, 176, 9, '#e0736a', '#a8504a');
  p += `<g class="il-pluteste" style="animation-delay:2s"><circle cx="330" cy="110" r="6" fill="#5aa6e0"/><path d="M326 107q3 -3 6 0q-1 4 -5 3Z M331 112q3 -1 4 1q-2 2 -4 0Z" fill="#6ac08a"/><circle cx="328" cy="108" r="1.6" fill="#fff" opacity=".4"/></g>`;
  p += `<circle cx="86" cy="196" r="3.4" fill="#b9a6e8"/><circle cx="262" cy="196" r="2.4" fill="#9ad6d0"/>`;
  // suprafața micii planete: prietenoasă, liliachie, cu cratere rotunde și pietricele
  const s = cul.sol;
  const sU = amesteca(s, '#3a2f6a', 0.35);
  p += `<ellipse cx="200" cy="940" rx="760" ry="712" fill="${amesteca(s, '#ffffff', 0.25)}" opacity=".35"/><ellipse cx="200" cy="944" rx="760" ry="712" fill="${s}"/>`;
  const crater = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${r1(w * 0.32)}" fill="${sU}"/><ellipse cx="${x}" cy="${r1(y - w * 0.06)}" rx="${r1(w * 0.8)}" ry="${r1(w * 0.22)}" fill="${amesteca(s, '#3a2f6a', 0.2)}"/><path d="M${x - w} ${y}a${w} ${r1(w * 0.32)} 0 0 0 ${w * 2} 0" fill="none" stroke="#fff" stroke-width="1.4" opacity=".35"/>`;
  p += crater(52, 252, 26) + crater(352, 262, 30) + crater(116, 282, 18) + crater(296, 240, 12) + crater(232, 290, 14);
  p += `<g fill="${sU}"><circle cx="160" cy="268" r="2.6"/><circle cx="250" cy="262" r="2"/><circle cx="88" cy="238" r="2.2"/><circle cx="332" cy="242" r="2.4"/></g>`;
  p += `<g transform="translate(22 244)"><path d="M-20 0q-2 -6 4 -8q4 -5 10 -3q6 -4 12 0q8 2 8 11Z" fill="${amesteca(s, '#3a2f6a', 0.25)}"/><path d="M6 -11q8 2 8 11H2q6 -5 4 -11Z" fill="#000" opacity=".12"/></g>`;
  p += `<g transform="translate(382 252)"><path d="M-16 0q-1 -5 4 -7q4 -4 9 -2q5 -3 9 1q6 2 6 8Z" fill="${amesteca(s, '#3a2f6a', 0.25)}"/></g>`;
  return {
    spate: STIL_D + cer(t, v, { orizont: 240, stele: timp === 'zi' ? 50 : 80 }) + oglinda(v, p),
    rama: '',
    fata: '',
    sol: 250,
    cer: { x: 80, y: 12, w: 240, h: 120 },
  };
}

function cerDecor(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const rnd = aleator(v, 2);
  let p = '';
  p += deal([[0, 184], [100, 170], [220, 188], [330, 172], [400, 182]], t.c('#7fb06c', 0.75));
  p += foios(256, 182, 0.22, t, { dep: 0.7 }) + foios(270, 184, 0.18, t, { dep: 0.72 }) + foios(86, 176, 0.2, t, { dep: 0.7 });
  p += deal([[0, 204], [120, 194], [250, 206], [400, 196]], t.c('#6aa65a', 0.4));
  p += deal([[0, 226], [150, 220], [270, 226], [400, 218]], t.c('#6aac52'));
  p += `<ellipse cx="200" cy="262" rx="190" ry="28" fill="${t.c('#7cba60')}" opacity=".85"/>`;
  p += foios(30, 256, 1.2, t, { leg: true }) + foios(86, 238, 0.7, t, { dep: 0.15, leg: true, d: 0.9, frunza: '#5ea24c' });
  p += foios(368, 262, 1.05, t, { leg: true, d: 0.4, frunza: '#4c9450' }) + brad(334, 236, 0.7, t, { dep: 0.18, leg: true, d: 1.4 });
  p += tufa(112, 256, 0.8, t) + tufa(300, 262, 0.9, t, { flori: '#f4c74e' });
  const cul = ['#f6f2e8', '#f4c74e', '#e98fae'];
  for (let i = 0; i < 8; i++) p += `<circle cx="${r1(70 + rnd() * 260)}" cy="${r1(240 + rnd() * 34)}" r="1.8" fill="${t.c(cul[i % 3])}"/>`;
  p += licurici(t, [[120, 210], [292, 196], [70, 180]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 196 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [10, 64, 336, 392], h: 13 }),
    sol: 252,
    cer: { x: 60, y: 14, w: 280, h: 114 },
  };
}

function livada(o = {}) {
  const t = moment(o.timp);
  const v = Math.abs(o.v | 0);
  const fruct = ['#d9473c', '#e8a53a', '#d9473c', '#c94a6a'][v % 4];
  let p = '';
  // dealul cu rânduri de pomi care urcă spre depărtare
  p += deal([[0, 176], [120, 160], [240, 172], [400, 156]], t.c('#86b46a', 0.7));
  const pomisor = (x, y, s, dep) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><rect x="-2" y="-14" width="4" height="14" fill="${t.c('#6e4a2e', dep)}"/><g fill="${t.c('#5aa24e', dep)}"><circle cy="-24" r="12"/><circle cx="-9" cy="-17" r="8"/><circle cx="9" cy="-17" r="8"/></g><g fill="${t.c(fruct, dep)}"><circle cx="-6" cy="-24" r="2"/><circle cx="5" cy="-18" r="2"/><circle cx="3" cy="-29" r="2"/></g></g>`;
  for (let i = 0; i < 10; i++) p += pomisor(14 + i * 42, 172 - i * 1.6, 0.55, 0.62);
  p += deal([[0, 200], [130, 186], [260, 196], [400, 182]], t.c('#7ab060', 0.4));
  for (let i = 0; i < 7; i++) p += pomisor(20 + i * 60, 198 - i * 2.4, 0.95, 0.38);
  p += deal([[0, 226], [150, 218], [270, 226], [400, 216]], t.c('#6aac52'));
  p += `<ellipse cx="200" cy="262" rx="190" ry="28" fill="${t.c('#7cba60')}" opacity=".85"/>`;
  // pomii mari de pe margini, cu fructe căzute în iarbă
  p += foios(34, 258, 1.15, t, { leg: true, fructe: fruct, v, frunza: '#5aa24e' });
  p += foios(372, 262, 1.1, t, { leg: true, d: 0.7, fructe: fruct, v: v + 2, frunza: '#4f9a4e' });
  p += `<g fill="${t.c(fruct)}"><circle cx="58" cy="268" r="3.4"/><circle cx="76" cy="272" r="3.4"/><circle cx="344" cy="274" r="3.4"/></g>`;
  // stupii: căsuțe colorate de lemn
  const stup = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-11" y="-4" width="22" height="4" fill="${t.c('#7c4e2b')}"/><rect x="-9" y="-24" width="18" height="20" rx="1" fill="${t.c(c)}"/><path d="M-9 -17h18M-9 -10h18" stroke="#000" stroke-opacity=".15"/><path d="M-12 -24l12 -8l12 8Z" fill="${t.c('#a85a3e')}"/><rect x="-3" y="-8" width="6" height="2.4" rx="1" fill="#2a1a10" opacity=".7"/></g>`;
  p += stup(300, 246, '#f2c46d') + stup(322, 242, '#8aa6e0') + stup(96, 244, '#e07a6a');
  p += tufa(116, 258, 0.7, t, { flori: '#f6f2e8' });
  p += licurici(t, [[150, 206], [262, 196], [200, 176]]);
  return {
    spate: STIL_D + cer(t, v, { orizont: 186 }) + oglinda(v, p),
    rama: '',
    fata: iarba(t, { locuri: [12, 66, 334, 390], h: 13 }),
    sol: 254,
    cer: { x: 70, y: 12, w: 260, h: 110 },
  };
}

export default {
  padure: {
    nume: 'pădure',
    potriviri: ['🌲', '🌳', '🍂', '🍁', '🍄', '🌰', '🪵', '🍃'],
    cuvinte: ['pădure', 'padure', 'pădurii', 'padurii', 'pădurea', 'padurea', 'poiană', 'poiana', 'poienii', 'poieniță', 'luminiș', 'luminis', 'copac', 'copaci', 'copacului', 'brad', 'brazi', 'stejar', 'fag', 'fagi', 'alun', 'tufiș', 'tufis', 'potecă', 'poteca', 'scorbură', 'scorbura', 'frunze', 'ciuperci'],
    desen: padure,
  },
  munte: {
    nume: 'munte',
    potriviri: ['🏔️', '⛰️', '🗻', '🏕️', '🌄'],
    cuvinte: ['munte', 'munți', 'munti', 'muntelui', 'muntele', 'munții', 'muntii', 'pisc', 'piscuri', 'vârf', 'varf', 'vârful', 'varful', 'creastă', 'creasta', 'stâncă', 'stanca', 'pajiște', 'pajiste', 'cabană', 'cabana', 'cort', 'capră neagră', 'marmotă', 'marmota'],
    desen: munte,
  },
  lac: {
    nume: 'lac',
    potriviri: ['🏞️', '🪷', '🦆', '🐸', '🦢', '🎣'],
    cuvinte: ['lac', 'lacul', 'lacului', 'baltă', 'balta', 'bălții', 'baltii', 'râu', 'rau', 'râul', 'raul', 'râului', 'raului', 'pârâu', 'parau', 'pârâul', 'paraul', 'iaz', 'mal', 'malul', 'stuf', 'stufului', 'nufăr', 'nufar', 'nuferi', 'trestie', 'deltă', 'delta', 'heleșteu', 'helesteu'],
    desen: lac,
  },
  mare: {
    nume: 'mare',
    potriviri: ['🌊', '🏖️', '🏝️', '🐚', '🦀', '⛵', '🐬', '🗼'],
    cuvinte: ['la mare', 'marea', 'mării', 'marii', 'plajă', 'plaja', 'plajei', 'nisip', 'nisipul', 'val', 'valuri', 'valurile', 'țărm', 'tarm', 'țărmul', 'tarmul', 'ocean', 'oceanul', 'insulă', 'insula', 'scoică', 'scoica', 'scoici', 'far', 'farul', 'golf'],
    desen: mare,
  },
  iarna: {
    nume: 'iarnă',
    potriviri: ['❄️', '⛄', '☃️', '🌨️', '🛷', '🎿', '🧣'],
    cuvinte: ['iarnă', 'iarna', 'iernii', 'zăpadă', 'zapada', 'zăpada', 'zăpezii', 'zapezii', 'omăt', 'omat', 'fulgi', 'fulg de nea', 'ninge', 'ningea', 'ninsoare', 'sanie', 'sania', 'om de zăpadă', 'om de zapada', 'ger', 'înghețat', 'inghetat', 'troian', 'nămeți', 'nameti'],
    desen: iarna,
  },
  gradina: {
    nume: 'grădină',
    potriviri: ['🌻', '🌷', '🌹', '🌸', '🌼', '🌺', '💐', '🪻', '🦋', '🐌', '🐛', '🥕'],
    cuvinte: ['grădină', 'gradina', 'grădina', 'grădinii', 'gradinii', 'grădiniță de flori', 'flori', 'florile', 'floare', 'gard', 'gardul', 'curte', 'curtea', 'curții', 'curtii', 'strat', 'straturi', 'răsaduri', 'rasaduri', 'trandafir', 'lalele', 'floarea-soarelui', 'legume', 'stropitoare'],
    desen: gradina,
  },
  camp: {
    nume: 'câmp',
    potriviri: ['🌾', '🌽', '🚜'],
    cuvinte: ['câmp', 'camp', 'câmpul', 'campul', 'câmpului', 'campului', 'câmpie', 'campie', 'lan', 'lanul', 'grâu', 'grau', 'grâul', 'graul', 'fân', 'fan', 'fânul', 'fanul', 'fâneață', 'faneata', 'căpiță', 'capita', 'căpițe', 'capite', 'ogor', 'holdă', 'holda', 'spice', 'mac', 'maci', 'secerat', 'pășune', 'pasune'],
    desen: camp,
  },
  nori: {
    nume: 'nori',
    potriviri: ['☁️', '🌥️', '⛅', '🎈', '🪁', '🌫️'],
    cuvinte: ['nori', 'norii', 'norilor', 'nor', 'norul', 'norișor', 'norisor', 'deasupra norilor', 'printre nori', 'cerul înalt'],
    desen: nori,
  },
  spatiu: {
    nume: 'spațiu',
    potriviri: ['🪐', '🚀', '🌍', '🌎', '🌏', '🛰️', '☄️', '🌌', '👽', '🛸', '👩‍🚀', '👨‍🚀', '🧑‍🚀'],
    cuvinte: ['spațiu', 'spatiu', 'spațiul', 'spatiul', 'cosmos', 'planetă', 'planeta', 'planete', 'planetele', 'rachetă', 'racheta', 'astronaut', 'astronautul', 'galaxie', 'galaxia', 'cometă', 'cometa', 'asteroid', 'pe lună', 'pe luna', 'marte', 'saturn', 'jupiter', 'sistemul solar', 'orbită', 'orbita', 'constelație', 'constelatie'],
    desen: spatiu,
  },
  cer: {
    nume: 'afară',
    potriviri: ['🌅', '🌇', '🌆', '☀️', '🌞', '🌤️', '🌈', '🌱', '🌿'],
    cuvinte: ['afară', 'afara', 'deal', 'dealuri', 'dealul', 'colină', 'colina', 'iarbă', 'iarba', 'pajiște verde', 'apus', 'răsărit', 'rasarit', 'curcubeu'],
    desen: cerDecor,
  },
  livada: {
    nume: 'livadă',
    potriviri: ['🍎', '🍏', '🍐', '🍒', '🍑', '🐝', '🍯'],
    cuvinte: ['livadă', 'livada', 'livezii', 'livezi', 'pom', 'pomi', 'pomul', 'pomii', 'pomi fructiferi', 'mărul', 'marul', 'meri', 'pere', 'cireș', 'cires', 'cireșe', 'cirese', 'prun', 'prune', 'stup', 'stupi', 'stupii', 'albine', 'stupină', 'stupina', 'fructe', 'cules'],
    desen: livada,
  },
};

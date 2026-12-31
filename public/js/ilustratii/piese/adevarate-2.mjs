// 🧭 Piesele poveștilor adevărate (al doilea set): istorie, geografie, natură, credințe și „cum funcționează”.
// Oameni cu meserii și stări (savanți, profesor, alpinist, înotător, horă), animale (pelican, capră neagră,
// dinozaur, microb), steaguri pe catarg, clădiri, unelte și lucruri de știință, desenate din cod.
// Oamenii folosesc aceleași bucăți ca în oameni.mjs (capul cu raza 40, trupul cu aceleași proporții),
// ca să arate ca din aceeași carte. Obiectele se desenează la o înălțime de lucru (hd) și se micșorează la h.
import { ochi, gura, obraji, umbra, uid, alege, CULORI } from '../baza.mjs';

const f = (n) => Math.round(n * 10) / 10;
function amesteca(a, b, t) {
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const c = (s) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t);
  return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
}
const inchis = (c, t = 0.22) => amesteca(c, '#2a1a10', t);
const deschis = (c, t = 0.35) => amesteca(c, '#ffffff', t);
const um = (rx, ry = rx * 0.14, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${f(ry)}" fill="#000" opacity=".2"/>`;
const lum = (cx, cy, rx, ry, op = 0.45, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const umb = (d, op = 0.16) => `<path d="${d}" fill="#000" opacity="${op}"/>`;
const pl = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L');

/** O piesă-obiect: desenul e făcut la înălțimea hd și micșorat la h. */
const P = (nume, loc, h, hd, fn) => ({
  nume, tip: 'obiect', loc, h,
  desen: (o) => `<g transform="scale(${+(h / hd).toFixed(3)})">${fn(o || {})}</g>`,
});
/** O piesă de cer (centrată în 0,0, cam 40 de unități). */
const CER = (nume, fn, h = 40) => ({ nume, tip: 'cer', h, desen: (o) => fn(o || {}) });

/** Un singur ochi (pentru capetele din profil), în stilul celor din baza.mjs. */
function ochi1(x, y, r, stare = 'deschisi', pleoapa = '#fff') {
  const c = '#2a1a10';
  if (stare === 'inchisi') return `<path d="M${f(x - r * 1.3)} ${f(y)} q${f(r * 1.3)} ${f(r * 1.1)} ${f(r * 2.6)} 0" stroke="${c}" stroke-width="${f(Math.max(1.4, r * 0.55))}" fill="none" stroke-linecap="round"/>`;
  if (stare === 'grei') return `<ellipse cx="${f(x)}" cy="${f(y + r * 0.2)}" rx="${r}" ry="${f(r * 0.8)}" fill="${c}"/><rect x="${f(x - r * 1.2)}" y="${f(y - r * 1.2)}" width="${f(r * 2.4)}" height="${f(r * 1.2)}" fill="${pleoapa}"/><path d="M${f(x - r * 1.1)} ${f(y)} q${f(r * 1.1)} ${f(-r * 0.5)} ${f(r * 2.2)} 0" stroke="${c}" stroke-width="${f(Math.max(1.1, r * 0.38))}" fill="none" stroke-linecap="round"/>`;
  return `<g class="il-clipire"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${r}" ry="${f(r * 1.15)}" fill="${c}"/><circle cx="${f(x + r * 0.38)}" cy="${f(y - r * 0.42)}" r="${f(r * 0.36)}" fill="#fff"/></g>`;
}
/** O stea cu cinci colțuri. */
function stea5(cx, cy, R, rr = R * 0.45) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? rr : R;
    p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]);
  }
  return pl(p) + 'Z';
}

// ================================================================ OAMENII
const PIELE = CULORI.piele;
const PAR = CULORI.par.slice(0, 5);
const PAR_INCHIS = ['#5a3a22', '#2f241c', '#3d2a1c'];
const HAINE = CULORI.haine;
const JOS = ['#4f6493', '#6b5242', '#3f6f62', '#6d5a8f', '#55709a', '#8a5a44'];
const PANTOFI = ['#7c4e2b', '#c9634f', '#4a5f8a', '#5b3a23', '#3f6f62'];
const r = (v, k) => (Math.imul((v | 0) + k * 7919, 2654435761) >>> 8) & 0xffff;
function chip(v) {
  const ip = Math.abs(v | 0) % PIELE.length;
  return { piele: PIELE[ip], par: ip >= 3 ? alege(PAR_INCHIS, r(v, 0)) : alege(PAR, r(v, 0)) };
}

function parSpate(s, c) {
  if (s === 'lung') return `<path d="M-45 -6 C-49 -48 -22 -53 0 -53 C22 -53 49 -48 45 -6 L50 58 Q26 70 0 64 Q-26 70 -50 58Z" fill="${c}"/>`;
  if (s === 'coada') return `<path d="M28 -38 C60 -44 70 -6 54 30 C52 8 44 -12 24 -22Z" fill="${c}"/>`;
  if (s === 'coc') return `<circle cx="0" cy="-47" r="16" fill="${c}"/><path d="M-10 -52 q10 -8 20 0" stroke="${inchis(c, 0.15)}" stroke-width="2.4" fill="none"/>`;
  return '';
}
function parFata(s, c) {
  const u = `fill="${c}"`;
  if (s === 'scurt') return `<path d="M-39 2 C-45 -38 -22 -48 0 -48 C24 -48 45 -37 39 2 C37 -12 33 -20 26 -23 C20 -14 8 -16 3 -25 C-5 -16 -19 -14 -25 -23 C-32 -18 -36 -10 -39 2Z" ${u}/><path d="M-2 -46 q6 -11 15 -6 q-8 1 -9 7z" ${u}/>`;
  if (s === 'barbat') return `<path d="M-36 0 C-42 -40 -18 -47 2 -47 C26 -47 42 -37 36 0 C35 -16 31 -24 24 -27 C10 -24 -6 -26 -16 -31 C-24 -24 -32 -16 -36 0Z" ${u}/>`;
  if (s === 'lung' || s === 'coada') return `<path d="M-39 6 C-45 -40 -20 -49 2 -49 C24 -49 45 -38 39 6 C35 -12 27 -22 12 -25 C0 -18 -20 -20 -30 -10 Q-36 -2 -39 6Z" ${u}/>`;
  if (s === 'coc') return `<path d="M-38 4 C-43 -40 -20 -47 0 -47 C20 -47 43 -40 38 4 C36 -16 22 -29 0 -29 C-22 -29 -36 -16 -38 4Z" ${u}/><path d="M-26 -36 q14 -6 22 4 M8 -34 q12 -4 20 8" stroke="${inchis(c, 0.12)}" stroke-width="2" fill="none"/>`;
  if (s === 'chel') return `<path d="M-35 -18 q-9 10 -6 24 q5 3 9 -1 q-2 -12 3 -19z M35 -18 q9 10 6 24 q-5 3 -9 -1 q2 -12 -3 -19z" ${u}/><ellipse cx="-12" cy="-28" rx="8" ry="4" fill="#fff" opacity=".3" transform="rotate(-25 -12 -28)"/>`;
  if (s === 'ras') return `<ellipse cx="-12" cy="-28" rx="9" ry="4.5" fill="#fff" opacity=".32" transform="rotate(-25 -12 -28)"/>`;
  return '';
}
const ochelari = (y, ex) => `<g fill="none" stroke="#6b4a32" stroke-width="2.4"><circle cx="${-ex}" cy="${y}" r="9.5"/><circle cx="${ex}" cy="${y}" r="9.5"/><path d="M${-ex + 9.5} ${y - 1} q${ex - 9.5} -4 ${(ex - 9.5) * 2} 0"/></g><path d="M${-ex - 5} ${y - 4} l4 -3 M${ex - 5} ${y - 4} l4 -3" stroke="#fff" stroke-width="1.6" opacity=".6"/>`;
const mustata = (c) => `<path d="M0 12 C-6 7 -17 9 -21 18 C-13 15 -6 18 0 15 C6 18 13 15 21 18 C17 9 6 7 0 12Z" fill="${c}"/>`;
const barba = (c) => `<path d="M-34 4 C-36 32 -18 54 0 54 C18 54 36 32 34 4 C30 20 20 26 0 26 C-20 26 -30 20 -34 4Z" fill="${c}"/><path d="M-10 44 q10 6 20 0" stroke="${inchis(c, 0.12)}" stroke-width="2" fill="none"/>`;

/** Capul (raza 40, centrat în 0,0), împărțit în ce stă în spate și ce stă în față. */
function capParti(c, o = {}) {
  const mic = c.varsta === 'copil';
  const p = c.piele;
  const rx = mic ? 38 : 34;
  const ry = mic ? 37 : 39;
  const ey = mic ? 4 : 0;
  const ex = mic ? 14 : 12;
  const er = mic ? 6.2 : c.varsta === 'batran' ? 4.3 : 4.8;
  const spate = parSpate(c.parStil, c.par) + (c.capSpate || '');
  let fata = '';
  if (!['lung'].includes(c.parStil)) fata += `<circle cx="${-rx}" cy="5" r="7.5" fill="${p}"/><circle cx="${rx}" cy="5" r="7.5" fill="${p}"/><circle cx="${-rx}" cy="5" r="3.6" fill="${inchis(p, 0.18)}"/><circle cx="${rx}" cy="5" r="3.6" fill="${inchis(p, 0.18)}"/>`;
  fata += `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${p}"/><path d="M${-rx} 6 a${rx} ${ry - 6} 0 0 0 ${rx * 2} 0 a${rx} ${ry - 14} 0 0 1 ${-rx * 2} 0Z" fill="${inchis(p, 0.3)}" opacity=".16"/>`;
  fata += ochi(ex, ey, { stare: o.ochi || 'deschisi', r: er, pleoapa: p });
  const sc = c.sprancene || inchis(c.par, 0.1);
  if (c.spr === 'ingrijorat') fata += `<path d="M${-ex - 7} ${ey - 9} L${-ex + 5} ${ey - 14} M${ex + 7} ${ey - 9} L${ex - 5} ${ey - 14}" stroke="${sc}" stroke-width="2.6" stroke-linecap="round"/>`;
  else if (c.spr === 'mandru') fata += `<path d="M${-ex - 7} ${ey - 14} L${-ex + 6} ${ey - 10} M${ex + 7} ${ey - 14} L${ex - 6} ${ey - 10}" stroke="${sc}" stroke-width="2.8" stroke-linecap="round"/>`;
  else if (!mic) fata += `<path d="M${-ex - 6} ${ey - 11} q6 -4 12 -1 M${ex - 6} ${ey - 12} q6 -3 12 1" stroke="${sc}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  fata += `<ellipse cx="0" cy="${ey + 8}" rx="${mic ? 3.4 : 3.8}" ry="2.6" fill="${inchis(p, 0.25)}"/>`;
  fata += obraji(mic ? 24 : 20, ey + 13, mic ? 6.5 : 5);
  if (c.imbujorat) fata += obraji(mic ? 24 : 20, ey + 13, mic ? 8 : 7);
  const gy = ey + (c.mustata ? 22 : mic ? 17 : 18);
  if (c.barba) fata += barba(c.barba);
  fata += gura(gy, { fata: o.fata || 'zambet', l: mic ? 6 : 5.5 });
  if (c.mustata) fata += mustata(c.mustata);
  fata += parFata(c.parStil, c.par);
  if (c.ochelari) fata += ochelari(ey + 1, ex + 1);
  if (c.palarie) fata += c.palarie;
  if (c.capFata) fata += c.capFata;
  return { spate, fata };
}
const capIntreg = (c, o) => { const h = capParti(c, o); return h.spate + h.fata; };

const GEO = {
  copil: { H: 120, k: 0.68, n: -64, hip: -30, u: 15, t: 15, lw: 8.5, aw: 7, hem: -20 },
  adult: { H: 150, k: 0.63, n: -100, hip: -56, u: 20, t: 17, lw: 10, aw: 8, hem: -38 },
  batran: { H: 145, k: 0.64, n: -93, hip: -50, u: 21, t: 21, lw: 10, aw: 8, hem: -26 },
};
const geo = (c) => ({ ...GEO[c.varsta], ...(c.G || {}) });

/** Omul în picioare, cu brațele și picioarele date (sau cele obișnuite). Talpa în (0,0). */
function trup(c, o = {}) {
  const G = geo(c);
  const { k, n, hip, u, t, lw, aw } = G;
  const cy = -G.H + 44 * k;
  const F = (x) => (typeof x === 'function' ? x(G, cy) : x);
  const hd = capParti(c, o);
  const bx = u - 2.5;
  const by = n + 5;
  const merge = o.poza === 'merge' || c.merge;
  const pic = F(c.picioare) || (merge ? [[[-lw * 0.5, hip], [-lw * 1.9, -5]], [[lw * 0.5, hip], [lw * 2.1, -4]]] : [[[-lw * 0.62, hip], [-lw * 0.72, -4]], [[lw * 0.62, hip], [lw * 0.72, -4]]]);
  const br = F(c.brate) || (merge ? [[[-bx, by], [-u - 7, hip - 6]], [[bx, by], [u + 9, hip - 7]]] : [[[-bx, by], [-u - 5, hip]], [[bx, by], [u + 5, hip]]]);
  const rochie = c.fel === 'rochie';
  const p = c.piele;
  let s = F(c.inSpate) || '';
  s += `<g transform="translate(0 ${f(cy)}) scale(${k})">${hd.spate}</g>`;
  const culPic = rochie ? c.ciorapi || p : c.jos;
  for (const l of pic) s += `<path d="${pl(l)}" stroke="${culPic}" stroke-width="${lw}" fill="none"/>`;
  for (const l of pic) {
    const [x2, y2] = l[l.length - 1];
    s += `<ellipse cx="${f(x2 + (x2 < 0 ? -1.5 : 2))}" cy="${f(y2 + 0.5)}" rx="${f(lw * 0.9)}" ry="${f(lw * 0.52)}" fill="${c.pantofi || '#5b3a23'}"/>`;
  }
  const jl = rochie ? G.hem : hip + 3;
  const lj = rochie ? u + (c.poala || 10) : t;
  s += `<path d="M${-u + 5} ${n} Q${-u} ${n} ${-u - 0.5} ${n + 8} L${-lj} ${jl} Q0 ${jl + 4} ${lj} ${jl} L${u + 0.5} ${n + 8} Q${u} ${n} ${u - 5} ${n}Z" fill="${c.sus}"/>`;
  s += `<path d="M2 ${n} L${u - 5} ${n} Q${u} ${n} ${u + 0.5} ${n + 8} L${lj} ${jl} Q${f(lj / 2)} ${jl + 3} 2 ${jl + 4}Z" fill="#000" opacity=".1"/>`;
  if (!c.faraGuler) s += `<path d="M-7 ${n - 0.5} q7 7 14 0Z" fill="${c.guler || deschis(c.sus, 0.6)}"/>`;
  s += F(c.peste) || '';
  const mc = c.manecaCul || c.sus;
  for (const l of br) {
    s += `<path d="${pl(l)}" stroke="${mc}" stroke-width="${aw}" fill="none"/>`;
    const [x2, y2] = l[l.length - 1];
    s += `<circle cx="${f(x2)}" cy="${f(y2)}" r="${f(aw * 0.64)}" fill="${p}"/>`;
  }
  const mS = br[0][br[0].length - 1];
  const mD = br[1][br[1].length - 1];
  if (c.inMana) s += `<g transform="translate(${f(mD[0])} ${f(mD[1])})">${c.inMana}</g>`;
  if (c.inManaS) s += `<g transform="translate(${f(mS[0])} ${f(mS[1])})">${c.inManaS}</g>`;
  s += `<g transform="translate(0 ${f(cy)}) scale(${k})">${hd.fata}</g>`;
  s += F(c.deasupra) || '';
  const inc = c.inclin || 0;
  return `${c.faraUmbra ? '' : umbra(merge ? 26 : 22, 4.5)}<g class="il-respira"><g stroke-linecap="round" stroke-linejoin="round"${inc ? ` transform="rotate(${inc} 0 -4)"` : ''}>${s}</g></g>`;
}

/** Culcat pe o parte, ghemuit, cu mâinile sub obraz și ochii închiși. */
function culcat(c, o) {
  const rochie = c.fel === 'rochie';
  const sus = c.sus;
  const jos = rochie ? c.sus : c.jos;
  const p = c.piele;
  const hd = capParti({ ...c, capFata: c.capFataDoarme || '' }, { ...o, ochi: 'inchisi', fata: o.fata === 'mirat' ? 'zambet' : o.fata });
  const sc = c.varsta === 'copil' ? 1 : 1.12;
  const pic = rochie ? c.ciorapi || p : jos;
  const cap = 'translate(-38 -25) rotate(-16) scale(.54)';
  const lin = (x1, y1, x2, y2, cul, w) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${cul}" stroke-width="${w}"/>`;
  return `<g transform="scale(${sc})"><g class="il-respira" stroke-linecap="round">${umbra(52, 5)}
<g transform="${cap}">${hd.spate}</g>
${lin(30, -9, 44, -6, pic, 9)}<ellipse cx="48" cy="-5" rx="8" ry="4.6" fill="${c.pantofi || '#5b3a23'}"/>
<path d="M2 -6 C0 -26 16 -34 32 -28 C42 -24 44 -14 38 -8 Q30 -2 18 -2 L4 -2Z" fill="${jos}"/>
<path d="M30 -28 C42 -24 44 -14 38 -8 Q30 -2 22 -2 C34 -8 36 -20 30 -28Z" fill="#000" opacity=".12"/>
<path d="M-38 -6 C-38 -28 -16 -36 2 -32 C16 -28 18 -12 12 -2 L-32 0Z" fill="${sus}"/>
<path d="M-2 -33 C12 -29 18 -16 12 -2 L4 -1 C10 -14 6 -26 -2 -33Z" fill="#000" opacity=".1"/>
${lin(-6, -26, -18, -12, c.manecaCul || sus, 7)}
<ellipse cx="-26" cy="-6" rx="9" ry="5" fill="${p}"/><ellipse cx="-19" cy="-11" rx="5" ry="4" fill="${p}"/>
<g transform="${cap}">${hd.fata}</g></g></g>`;
}

/** O piesă-om: desc(v, o) dă descrierea; ochii și fața au valori implicite potrivite emoji-ului. */
const OM = (nume, h, desc, { ochiImplicit, fataImplicit, doarme } = {}) => ({
  nume, tip: 'personaj', h,
  desen: (o = {}) => {
    const c = desc(o.v | 0, o);
    const o2 = { ...o, ochi: o.ochi || ochiImplicit, fata: o.fata || fataImplicit };
    if (o.poza === 'doarme') return doarme ? doarme(c, o) : culcat(c, o);
    return trup(c, o2);
  },
  cap: (o = {}) => capIntreg(desc(o.v | 0, o), { ...o, ochi: o.ochi || ochiImplicit, fata: o.fata || fataImplicit }),
});

const barbat = (v, extra = {}) => ({ varsta: 'adult', ...chip(v + 2), parStil: 'barbat', sus: alege(HAINE, r(v, 14)), jos: alege(JOS, r(v, 9)), pantofi: alege(PANTOFI, r(v, 7) + 3), mustata: r(v, 15) % 3 === 0 ? inchis(chip(v + 2).par, 0.1) : null, ...extra });
const femeie = (v, extra = {}) => ({ varsta: 'adult', ...chip(v + 1), parStil: alege(['lung', 'coc', 'coada'], r(v, 12)), sus: alege(HAINE, r(v, 13)), jos: alege(JOS, r(v, 9)), pantofi: alege(PANTOFI, r(v, 7)), ...extra });
const copil = (v, extra = {}) => {
  const fata = r(v, 30) & 1;
  return { varsta: 'copil', ...chip(v + 7), parStil: fata ? alege(['coada', 'lung'], r(v, 1)) : 'scurt', sus: alege(HAINE, r(v, 3)), jos: alege(JOS, r(v, 9)), pantofi: alege(PANTOFI, r(v, 7)), ...extra };
};
const omOarecare = (v, extra) => (r(v, 31) & 1 ? femeie(v, extra) : barbat(v, extra));

// ------------------------------------------------ bucăți (în coordonatele capului: raza 40)
const picatura = (x, y, s = 1, c = '#8cc8ee') => `<path d="M${x} ${y} q${f(-5 * s)} ${f(8 * s)} 0 ${f(11 * s)} q${f(5 * s)} ${f(-3 * s)} 0 ${f(-11 * s)}z" fill="${c}"/><ellipse cx="${f(x - 1 * s)}" cy="${f(y + 7 * s)}" rx="${f(1.1 * s)}" ry="${f(1.8 * s)}" fill="#fff" opacity=".7"/>`;
const coroana = `<path d="M-26 -36 L-30 -62 L-14 -48 L0 -68 L14 -48 L30 -62 L26 -36Z" fill="#f2c46d"/><rect x="-27" y="-40" width="54" height="8" rx="3" fill="#d9a43a"/><circle cx="0" cy="-52" r="4" fill="#e05a6a"/><circle cx="-16" cy="-44" r="2.6" fill="#8aa6e0"/><circle cx="16" cy="-44" r="2.6" fill="#7fb38f"/>`;
const caciulaMos = `<path d="M-40 -16 C-38 -58 22 -70 46 -40 Q58 -24 54 -4 L46 -6 Q44 -28 30 -36 C18 -26 -12 -24 -40 -16Z" fill="#d9534a"/><path d="M8 -54 C24 -58 38 -52 46 -40 Q40 -46 30 -46Z" fill="#000" opacity=".12"/><rect x="-44" y="-26" width="88" height="15" rx="7.5" fill="#fbf8f2"/><circle cx="52" cy="-4" r="8" fill="#fbf8f2"/>`;
const palarieTurist = `<ellipse cx="0" cy="-22" rx="52" ry="9" fill="#8a7a4a"/><path d="M-30 -22 C-30 -56 30 -56 30 -22Z" fill="#a8975f"/><path d="M-30 -30 Q0 -25 30 -30 L30 -23 Q0 -18 -30 -23Z" fill="#6b5a35"/>`;
const palarieHora = `<ellipse cx="0" cy="-26" rx="46" ry="8" fill="#3a2f2a"/><path d="M-28 -26 C-28 -54 28 -54 28 -26Z" fill="#4a3d36"/><path d="M-28 -33 Q0 -29 28 -33 V-27 Q0 -23 -28 -27Z" fill="#c9634f"/><circle cx="22" cy="-34" r="4.5" fill="#e05a6a"/><circle cx="16" cy="-36" r="3" fill="#f2c46d"/>`;
const cascaAlpinist = `<path d="M-40 -8 C-44 -58 44 -58 40 -8Z" fill="#e07a6a"/><path d="M-8 -52 h16 v40 h-16z" fill="#c9634f" opacity=".5"/><rect x="-44" y="-12" width="88" height="7" rx="3.5" fill="#c9634f"/><path d="M-36 -6 Q-30 26 -10 36 M36 -6 Q30 26 10 36" stroke="#4a4a4a" stroke-width="2.4" fill="none"/>`;
const ochelariProtectie = `<rect x="-30" y="-36" width="60" height="16" rx="8" fill="#bfe3f2" stroke="#5f7a8a" stroke-width="3"/><path d="M-22 -32 l6 -2 M8 -32 l6 -2" stroke="#fff" stroke-width="2"/>`;
const casca = `<path d="M-38 -4 C-42 -50 42 -50 38 -4 Q0 -16 -38 -4Z" fill="#e07a6a"/><path d="M-20 -38 q12 -6 26 -2" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/><g transform="translate(0 -14)"><rect x="-28" y="-6" width="22" height="12" rx="6" fill="#8fd0ea" stroke="#3f5a6a" stroke-width="2.4"/><rect x="6" y="-6" width="22" height="12" rx="6" fill="#8fd0ea" stroke="#3f5a6a" stroke-width="2.4"/></g>`;

// ------------------------------------------------ bucăți pe trup
const halat = (G) => `<path d="M${-G.u - 1} ${G.n + 6} Q${-G.u} ${G.n} ${-G.u + 6} ${G.n} L-5 ${G.n} L-3 ${G.hip + 22} L${-G.t - 6} ${G.hip + 22}Z M${G.u + 1} ${G.n + 6} Q${G.u} ${G.n} ${G.u - 6} ${G.n} L5 ${G.n} L3 ${G.hip + 22} L${G.t + 6} ${G.hip + 22}Z" fill="#f7f5f0"/><path d="M5 ${G.n} L3 ${G.hip + 22} L${G.t + 6} ${G.hip + 22} L${G.u + 1} ${G.n + 6}Z" fill="#000" opacity=".06"/><path d="M-5 ${G.n} L-11 ${G.n + 14} L-4 ${G.n + 19} M5 ${G.n} L11 ${G.n + 14} L4 ${G.n + 19}" stroke="#d8d3c8" stroke-width="2" fill="none"/><path d="M${-G.u + 4} ${G.n + 10} v-4" stroke="#5f86c9" stroke-width="2.6"/><path d="M${-G.t - 2} ${G.hip + 6} h9 M${G.t + 2} ${G.hip + 6} h-9" stroke="#d8d3c8" stroke-width="2"/>`;
const vesta = (c) => (G) => `<path d="M${-G.u + 1} ${G.n + 2} L-5 ${G.n + 2} L-3 ${G.hip + 2} L${-G.t} ${G.hip + 2}Z M${G.u - 1} ${G.n + 2} L5 ${G.n + 2} L3 ${G.hip + 2} L${G.t} ${G.hip + 2}Z" fill="${c}"/><circle cx="-6" cy="${G.n + 16}" r="1.6" fill="${inchis(c, 0.3)}"/><circle cx="-6" cy="${G.n + 28}" r="1.6" fill="${inchis(c, 0.3)}"/>`;
const centura = (c) => (G) => `<rect x="${-G.t - 0.5}" y="${G.hip - 2}" width="${G.t * 2 + 1}" height="5" fill="${c}"/>`;
const carte = `<rect x="-14" y="-12" width="16" height="13" rx="1.5" fill="#6f8fb0"/><rect x="-12" y="-11" width="12" height="10" fill="#fbf3e2"/>`;
const bec = `<circle cx="0" cy="-14" r="16" fill="#ffe98a" opacity=".35" class="il-clipeste"/><path d="M-4 -2 h8 v-4 h-8z" fill="#9aa4b2"/><circle cx="0" cy="-14" r="8" fill="#ffe27a"/><path d="M-2 -8 q2 -5 4 0" stroke="#e0a030" stroke-width="1.2" fill="none"/><circle cx="-3" cy="-17" r="2" fill="#fff" opacity=".7"/>`;
const clipboard = `<rect x="-12" y="-20" width="20" height="26" rx="2" fill="#c48a56"/><rect x="-10" y="-16" width="16" height="20" fill="#fbf8f2"/><rect x="-6" y="-22" width="8" height="4" rx="1" fill="#9aa4b2"/><path d="M-9 -6 l3 0 l2 -6 l3 10 l2 -7 l2 3 h3" stroke="#d9534a" stroke-width="1.4" fill="none"/>`;
const toiag = `<path d="M2 30 L2 -40" stroke="#8a5a34" stroke-width="3.4" stroke-linecap="round"/>`;
const sac = `<path d="M-6 -2 C-28 -6 -34 22 -26 40 Q-10 48 6 40 C12 24 8 4 -6 -2Z" fill="#a8764a"/><path d="M-12 0 q6 -6 12 0" stroke="#7c4e2b" stroke-width="3" fill="none"/><path d="M-20 18 q4 10 2 18" stroke="#000" stroke-width="2" opacity=".12" fill="none"/>`;
const bol = `<path d="M-12 -4 Q-12 6 0 6 Q12 6 12 -4Z" fill="#6b4a32"/><ellipse cx="0" cy="-4" rx="12" ry="2.6" fill="#8a6446"/>`;
const rucsac = (c) => (G) => `<rect x="${-G.u - 5}" y="${G.n + 4}" width="${G.u * 2 + 10}" height="${G.hip - G.n}" rx="8" fill="${c}"/><rect x="${-G.u - 3}" y="${G.n - 4}" width="${G.u * 2 + 6}" height="12" rx="6" fill="${inchis(c, 0.15)}"/>`;
const bretele = (c) => (G) => `<path d="M${-G.u + 6} ${G.n} L${-G.u + 4} ${G.hip}" stroke="${c}" stroke-width="3.4"/><path d="M${G.u - 6} ${G.n} L${G.u - 4} ${G.hip}" stroke="${c}" stroke-width="3.4"/>`;

// ------------------------------------------------ poze speciale
/** Înotătorul: capul și un braț deasupra valurilor. */
function inotator(o = {}) {
  const c = barbat((o.v | 0) + 1, { mustata: null, palarie: casca });
  const doarme = o.poza === 'doarme';
  const hd = capParti(c, { ...o, ochi: doarme ? 'inchisi' : o.ochi });
  const ap = `<path d="M-60 -12 Q-45 -20 -30 -12 T0 -12 T30 -12 T60 -12 V0 H-60Z" fill="#6fb3d9"/><path d="M-60 -12 Q-45 -20 -30 -12 T0 -12 T30 -12 T60 -12" stroke="#d8f0fb" stroke-width="2.6" fill="none"/>`;
  if (doarme) {
    return `<g class="il-pluteste">${ap}<ellipse cx="10" cy="-12" rx="22" ry="6" fill="${c.sus}"/><ellipse cx="40" cy="-12" rx="5" ry="3.5" fill="${c.piele}"/><ellipse cx="34" cy="-12" rx="4" ry="3" fill="${c.piele}"/>
<g transform="translate(-22 -18) rotate(-80) scale(.36)">${hd.spate}${hd.fata}</g><path d="M-60 -6 Q-45 -12 -30 -6 T0 -6 T30 -6 T60 -6 V0 H-60Z" fill="#4f9cc9" opacity=".8"/></g>`;
  }
  return `<g class="il-respira"><path d="M-60 -10 Q-45 -18 -30 -10 T0 -10 T30 -10 T60 -10 V0 H-60Z" fill="#8cc6e4"/>
<path d="M8 -20 Q20 -50 44 -40" stroke="${c.piele}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="45" cy="-39" r="4.5" fill="${c.piele}"/>
<ellipse cx="0" cy="-16" rx="18" ry="7" fill="${c.piele}"/><g transform="translate(0 -32) scale(.42)">${hd.spate}${hd.fata}</g>
${ap}<g fill="#fff" opacity=".85"><circle cx="50" cy="-30" r="2"/><circle cx="56" cy="-24" r="1.6"/><circle cx="-26" cy="-18" r="1.8"/><circle cx="-32" cy="-24" r="1.3"/></g></g>`;
}

/** Doi luptători prieteni (ca la Olimpiada veche): se țin de umeri, fără lovituri. */
function luptatori(o = {}) {
  const v = o.v | 0;
  const tunica = (vv, cul) => barbat(vv, { sus: cul, jos: chip(vv + 2).piele, pantofi: inchis(chip(vv + 2).piele, 0.2), faraGuler: true, mustata: null,
    peste: centura('#a36a3d'), manecaCul: chip(vv + 2).piele });
  if (o.poza === 'doarme') {
    return `<g transform="translate(-14 0) scale(.62)">${culcat(tunica(v, '#f4ead8'), o)}</g><g transform="translate(26 0) scale(.62)">${culcat(tunica(v + 3, '#e9d9bf'), o)}</g>`;
  }
  const A = tunica(v, '#f4ead8');
  const B = tunica(v + 3, '#e9d9bf');
  const bA = (G) => [[[-17.5, -95], [-26, -76], [-24, -58]], [[17.5, -95], [34, -98], [46, -102]]];
  return `<g transform="translate(-24 0) scale(.82) rotate(8 0 0)">${trup({ ...A, brate: bA, faraUmbra: true }, o)}</g>
<g transform="translate(24 0) scale(-.82 .82) rotate(8 0 0)">${trup({ ...B, brate: bA, faraUmbra: true }, { ...o, fata: o.fata || 'rade' })}</g>${umbra(52, 5)}`;
}

/** Alpinistul care urcă pe o stâncă. */
function alpinist(o = {}) {
  const c = barbat((o.v | 0) + 4, { palarie: cascaAlpinist, sus: '#e07a6a', jos: '#4f6493', pantofi: '#5b3a23', mustata: null,
    inSpate: rucsac('#4f8a5e'), peste: (G) => bretele('#2f5a3e')(G) + `<path d="M${-G.u} ${G.n + 6} Q0 ${G.n + 26} ${G.u} ${G.hip}" stroke="#f2c46d" stroke-width="3" fill="none"/>`,
    brate: (G) => [[[-17.5, -95], [-30, -80], [-34, -62]], [[17.5, -95], [26, -118], [30, -136]]],
    picioare: (G) => [[[-6, -56], [-8, -4]], [[6, -56], [22, -42], [24, -26]]] });
  const stanca = `<path d="M14 0 L16 -26 L30 -28 L26 -60 L22 -100 L30 -128 L50 -140 L66 -128 L70 -90 L64 -46 L72 0Z" fill="#9a9184"/><path d="M50 -140 L66 -128 L70 -90 L64 -46 L72 0 H52 L58 -50 L60 -96Z" fill="#000" opacity=".14"/><path d="M14 -26 H32" stroke="#b6ad9f" stroke-width="3"/><path d="M28 -98 l12 -4 M34 -70 l10 2" stroke="#7d756a" stroke-width="2.4" stroke-linecap="round"/>`;
  return `${stanca}<g transform="translate(-8 0)">${trup(c, o)}</g>`;
}

// ================================================================ ANIMALELE
/** Pelicanul din Deltă, cu punga de sub cioc. */
function pelican(o = {}) {
  return `<g transform="translate(-8 0)">${pelicanBrut(o)}</g>`;
}
function pelicanBrut(o = {}) {
  const st = o.ochi || 'deschisi';
  const alb = '#f7f4ee';
  if (o.poza === 'doarme') {
    return `${umbra(32, 4)}<g class="il-respira"><path d="M-30 -14 L-44 -12 L-30 -8Z" fill="#e6e2da"/><ellipse cx="-2" cy="-16" rx="30" ry="15" fill="${alb}"/><path d="M-28 -20 Q-6 -30 16 -20 Q2 -8 -26 -10Z" fill="#e6e2da"/><path d="M-28 -20 L-40 -14 L-26 -12Z" fill="#4a4a4a"/>
<circle cx="12" cy="-30" r="9" fill="${alb}"/><path d="M16 -32 L48 -20 Q50 -18 46 -17 L18 -26Z" fill="#f2c46d"/><path d="M18 -26 L46 -17 Q36 -8 24 -12 Q16 -16 16 -22Z" fill="#f0a36b"/>${ochi1(13, -32, 2, 'inchisi')}</g>`;
  }
  if (o.poza === 'zboara') {
    return `<g class="il-pluteste"><path d="M-6 -44 Q-28 -78 -50 -72 Q-34 -56 -14 -38Z" fill="#e6e2da"/><path d="M-50 -72 L-40 -60 L-33 -69Z" fill="#4a4a4a"/>
<path d="M-40 -40 L-54 -44 L-40 -34Z" fill="#e6e2da"/><ellipse cx="-6" cy="-38" rx="34" ry="11" fill="${alb}"/><circle cx="24" cy="-44" r="9" fill="${alb}"/>
<path d="M28 -46 L62 -40 Q64 -38 60 -37 L30 -39Z" fill="#f2c46d"/><path d="M30 -39 L60 -37 Q50 -26 38 -28 Q28 -30 28 -36Z" fill="#f0a36b"/>${ochi1(25, -46, 2.2, st, alb)}
<path d="M0 -40 Q18 -78 44 -76 Q28 -60 12 -36Z" fill="#efebe3"/><path d="M44 -76 L32 -68 L38 -63Z" fill="#4a4a4a"/></g>`;
  }
  return `${umbra(28, 4)}<g class="il-respira"><path d="M-6 -14 L-8 -2 M4 -14 L6 -2" stroke="#f0a35a" stroke-width="3" stroke-linecap="round"/><path d="M-14 0 L-8 -3 L-2 0Z M0 0 L6 -3 L12 0Z" fill="#f0a35a"/>
<path d="M-30 -32 L-44 -30 L-30 -24Z" fill="#e6e2da"/><ellipse cx="-4" cy="-28" rx="28" ry="17" fill="${alb}"/><path d="M-30 -24 Q-6 -6 22 -22 Q14 -10 -4 -11 Q-22 -12 -30 -24Z" fill="#000" opacity=".06"/>
<path d="M-28 -34 Q-6 -44 14 -32 Q0 -20 -26 -22Z" fill="#e6e2da"/><path d="M-28 -34 L-40 -27 L-25 -23Z" fill="#4a4a4a"/>
<path d="M14 -34 Q8 -48 16 -58" stroke="${alb}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="20" cy="-61" r="9" fill="${alb}"/><path d="M16 -69 q-4 -6 2 -6 q0 4 3 5" fill="#f2d98a"/>
<path d="M24 -65 L64 -59 Q66 -57 62 -56 L26 -58Z" fill="#f2c46d"/><path d="M26 -58 L62 -56 Q52 -38 36 -40 Q24 -42 24 -52Z" fill="#f0a36b"/><path d="M32 -50 q10 4 20 -2" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>${ochi1(21, -63, 2.2, st, alb)}</g>`;
}
const capPelican = (o = {}) => `<circle cx="0" cy="-6" r="32" fill="#f7f4ee"/><path d="M-6 -36 q-6 -12 4 -12 q0 6 6 8" fill="#f2d98a"/>${ochi(12, -12, { stare: o.ochi || 'deschisi', r: 4.6, pleoapa: '#f7f4ee' })}${obraji(20, 0, 5)}
<path d="M-10 4 Q-16 32 0 46 Q16 32 10 4Z" fill="#f0a36b"/><path d="M-5 2 L5 2 L1 44 L-1 44Z" fill="#f2c46d"/>`;

/** Capra neagră, cu coarnele mici întoarse ca un cârlig. */
function capraNeagra(o = {}) {
  const st = o.ochi || 'deschisi';
  const B = '#7a4a2a';
  const Bi = '#5c3820';
  const fata = '#f1e6d2';
  const corn = (x) => `<path d="M${x} -7 Q${x + 1} -17 ${x - 3} -20 Q${x - 7} -21 ${x - 6} -16" stroke="#2a1a10" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
  const cap = (x, y, stare) => `<g transform="translate(${x} ${y})">${corn(-1)}${corn(3)}<path d="M-6 -3 L-15 -10 L-5 -9Z" fill="${B}"/>
<path d="M-8 -2 Q-8 -10 0 -10 Q7 -10 9 -3 L15 5 Q16 10 11 11 Q4 11 -2 6 Q-8 3 -8 -2Z" fill="${fata}"/><path d="M-1 -10 Q2 -4 7 1 L13 9 L10 10 L4 4 Q-1 -1 -4 -9Z" fill="#3a2a20"/>
<circle cx="2" cy="-3.5" r="3" fill="${fata}"/>${ochi1(2, -3.5, 1.8, stare, fata)}<ellipse cx="13" cy="7" rx="1.6" ry="1.2" fill="#2a1a10"/></g>`;
  if (o.poza === 'doarme') {
    return `${umbra(36, 4)}<g class="il-respira"><path d="M-30 -12 l-6 -3 l6 -2Z" fill="${Bi}"/><ellipse cx="-2" cy="-13" rx="30" ry="13" fill="${B}"/><path d="M-28 -20 Q-2 -28 24 -20" stroke="#3a2a20" stroke-width="3" fill="none"/>
<ellipse cx="-16" cy="-3" rx="9" ry="3.6" fill="${Bi}"/><ellipse cx="12" cy="-3" rx="9" ry="3.6" fill="${Bi}"/><path d="M16 -18 Q22 -26 24 -28" stroke="${B}" stroke-width="12" stroke-linecap="round"/>${cap(28, -32, 'inchisi')}</g>`;
  }
  const merge = o.poza === 'merge';
  const pic = merge ? [[-24, -28, -30], [-14, -28, -10], [14, -28, 8], [22, -28, 28]] : [[-24, -28, -25], [-14, -28, -14], [14, -28, 14], [22, -28, 23]];
  return `${umbra(32, 4)}<g class="il-respira">${pic.map(([a, b, c], i) => `<path d="M${a} ${b} L${c} -3" stroke="${i % 2 ? B : Bi}" stroke-width="6.5" stroke-linecap="round"/><path d="M${c - 3.5} -4 h7 v3 h-7z" fill="#2a1a10"/>`).join('')}
<path d="M-32 -40 l-6 -2 l5 -4Z" fill="#3a2a20"/><ellipse cx="-4" cy="-38" rx="30" ry="15" fill="${B}"/><path d="M-26 -30 Q-4 -20 20 -30 Q10 -25 -4 -25 Q-18 -25 -26 -30Z" fill="#a7764e"/><path d="M-30 -44 Q-4 -56 22 -46" stroke="#3a2a20" stroke-width="3" fill="none"/>
<path d="M14 -42 Q22 -52 26 -58" stroke="${B}" stroke-width="14" stroke-linecap="round"/>${cap(30, -62, st)}</g>`;
}
const capCapraNeagra = (o = {}) => `<path d="M-16 -24 Q-20 -54 -8 -58 Q2 -58 -2 -48 M16 -24 Q20 -54 8 -58 Q-2 -58 2 -48" stroke="#2a1a10" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M-24 -18 L-46 -26 L-26 -6Z M24 -18 L46 -26 L26 -6Z" fill="#7a4e30"/><path d="M-26 -16 C-30 -40 30 -40 26 -16 L16 30 Q0 42 -16 30Z" fill="#efe4d0"/>
<path d="M-20 -26 L-18 0 L-8 28 L-12 30 L-26 2Z M20 -26 L18 0 L8 28 L12 30 L26 2Z" fill="#3a2a20"/><circle cx="-15" cy="-6" r="6" fill="#efe4d0"/><circle cx="15" cy="-6" r="6" fill="#efe4d0"/>
${ochi(15, -6, { stare: o.ochi || 'deschisi', r: 3.8, pleoapa: '#efe4d0' })}<ellipse cx="-5" cy="30" rx="2.4" ry="1.8" fill="#3a2a20"/><ellipse cx="5" cy="30" rx="2.4" ry="1.8" fill="#3a2a20"/>${gura(32, { fata: o.fata || 'zambet', l: 4 })}`;

/** Dinozaurul cu gât lung, blând și rotunjor. */
function dinozaur(o = {}) {
  const V = '#8cc47a';
  const Vi = '#6fa862';
  const burta = '#dcebb4';
  const fata = (x, y, stare, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="12" fill="${V}"/><ellipse cx="6" cy="4" rx="10" ry="6" fill="${burta}" opacity=".7"/>${ochi(5, -3, { stare, r: 2.8, pleoapa: V })}${obraji(10, 3, 3)}${gura(5, { fata: o.fata || 'zambet', l: 3.2 })}<circle cx="12" cy="-1" r="1" fill="#3f6a3a"/></g>`;
  const pete = `<g fill="${Vi}"><circle cx="-24" cy="-58" r="4"/><circle cx="-8" cy="-64" r="3.4"/><circle cx="-34" cy="-48" r="3"/><circle cx="6" cy="-58" r="2.6"/></g>`;
  if (o.poza === 'doarme') {
    return `${umbra(52, 5)}<g class="il-respira"><path d="M-36 -14 Q-60 -10 -54 2 Q-30 4 -4 0Z" fill="${V}"/><ellipse cx="-4" cy="-22" rx="40" ry="20" fill="${V}"/><path d="M-34 -10 Q-4 4 28 -12 Q10 -4 -4 -4 Q-22 -4 -34 -10Z" fill="${burta}"/>
<g fill="${Vi}"><circle cx="-18" cy="-32" r="4"/><circle cx="-2" cy="-36" r="3.2"/><circle cx="-30" cy="-24" r="2.8"/></g><path d="M26 -26 Q44 -28 46 -12" stroke="${V}" stroke-width="13" fill="none" stroke-linecap="round"/>${fata(44, -10, 'inchisi', 0.9)}</g>`;
  }
  const merge = o.poza === 'merge';
  const pic = merge ? [[-36, -28, -40], [-20, -26, -14], [8, -26, 14], [22, -28, 18]] : [[-36, -28, -36], [-20, -26, -20], [8, -26, 8], [22, -28, 22]];
  return `${umbra(54, 5)}<g class="il-respira"><path d="M-44 -48 Q-70 -40 -78 -12 Q-62 -22 -40 -30Z" fill="${V}"/>
${pic.map(([x, y, x2], i) => `<path d="M${x - 6} ${y} L${x2 - 6} -3 Q${x2} 1 ${x2 + 6} -3 L${x + 6} ${y}Z" fill="${i === 0 || i === 2 ? Vi : V}"/>`).join('')}
<ellipse cx="-10" cy="-44" rx="40" ry="24" fill="${V}"/><path d="M-42 -34 Q-10 -12 26 -32 Q12 -22 -10 -21 Q-30 -22 -42 -34Z" fill="${burta}"/>${pete}
<path d="M8 -54 C20 -84 24 -100 34 -114 L50 -108 C40 -96 34 -78 30 -46Z" fill="${V}"/><path d="M30 -46 C34 -78 40 -96 50 -108 L44 -110 C34 -96 28 -78 24 -48Z" fill="${burta}" opacity=".6"/>${fata(46, -116, o.ochi || 'deschisi')}</g>`;
}
const capDinozaur = (o = {}) => `<ellipse cx="0" cy="0" rx="38" ry="34" fill="#8cc47a"/><ellipse cx="0" cy="14" rx="26" ry="15" fill="#dcebb4" opacity=".75"/><g fill="#6fa862"><circle cx="-18" cy="-24" r="4"/><circle cx="0" cy="-30" r="3.4"/><circle cx="16" cy="-26" r="3"/></g>
${ochi(14, -4, { stare: o.ochi || 'deschisi', r: 5.6, pleoapa: '#8cc47a' })}${obraji(24, 8, 6)}<circle cx="-5" cy="8" r="1.8" fill="#3f6a3a"/><circle cx="5" cy="8" r="1.8" fill="#3f6a3a"/>${gura(16, { fata: o.fata || 'zambet', l: 7 })}`;

/** Microbul: o bobiță verde, prietenoasă, cu perișori. */
function microb(o = {}) {
  const st = o.poza === 'doarme' ? 'inchisi' : o.ochi || 'deschisi';
  let p = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    p += `<path d="M${f(Math.cos(a) * 20)} ${f(-24 + Math.sin(a) * 18)} L${f(Math.cos(a) * 26)} ${f(-24 + Math.sin(a) * 24)}" stroke="#6fae5a" stroke-width="2.6" stroke-linecap="round"/><circle cx="${f(Math.cos(a) * 27)}" cy="${f(-24 + Math.sin(a) * 25)}" r="2.2" fill="#6fae5a"/>`;
  }
  const sq = o.poza === 'doarme' ? ' transform="translate(0 4) scale(1.12 .86)"' : '';
  return `<g transform="scale(.4)">${umbra(22, 4)}<g class="il-respira"${sq}>${p}<path d="M0 -44 C14 -46 24 -36 22 -22 C22 -8 12 -2 0 -3 C-14 -2 -24 -10 -22 -24 C-22 -38 -12 -44 0 -44Z" fill="#9fd27f"/>
<g fill="#7fbf62"><circle cx="-12" cy="-34" r="3.2"/><circle cx="14" cy="-12" r="2.6"/><circle cx="-14" cy="-12" r="2"/></g>${lum(-8, -38, 5, 3, 0.5, -30)}${ochi(7, -26, { stare: st, r: 3.4, pleoapa: '#9fd27f' })}${obraji(13, -18, 3.4)}${gura(-17, { fata: o.fata || 'zambet', l: 4 })}</g></g>`;
}

// ================================================================ OBIECTELE
/** Steag pe catarg; dungi: 'v' (verticale) sau 'o' (orizontale), plus un desen la mijloc. */
function steag(culori, dir, mijloc = '') {
  return () => {
    const id = uid('stg');
    const W = 66;
    const H = 44;
    const n = culori.length;
    const dungi = culori.map((c, i) => (dir === 'v'
      ? `<rect x="${f(3 + (W * i) / n)}" y="-124" width="${f(W / n + 0.5)}" height="60" fill="${c}"/>`
      : `<rect x="0" y="${i ? f(-118 + (H * i) / n) : -126}" width="72" height="${f((i === n - 1 ? -66 : -118 + (H * (i + 1)) / n) - (i ? -118 + (H * i) / n : -126) + 0.5)}" fill="${c}"/>`)).join('');
    return `${um(14, 3)}<rect x="-2.5" y="-126" width="5" height="126" rx="2" fill="#8a6a4a"/><circle cx="0" cy="-128" r="4.5" fill="#f2c46d"/>
<defs><clipPath id="${id}"><path d="M3 -118 Q19 -123 35 -118 T67 -118 L67 -74 Q51 -69 35 -74 T3 -74Z"/></clipPath></defs>
<g class="il-leagana"><g clip-path="url(#${id})">${dungi}${mijloc}<rect x="11" y="-124" width="14" height="60" fill="#fff" opacity=".12"/><rect x="43" y="-124" width="14" height="60" fill="#000" opacity=".08"/></g></g>`;
  };
}

/** Pubela de reciclare cu semnul ei pictat (sticlă de plastic, hârtie sau borcan de sticlă). */
function pubela(c, semn) {
  return () => `${um(40, 5)}<circle cx="-24" cy="-6" r="7" fill="#3b3440"/><circle cx="24" cy="-6" r="7" fill="#3b3440"/><circle cx="-24" cy="-6" r="2.6" fill="#9aa4b2"/><circle cx="24" cy="-6" r="2.6" fill="#9aa4b2"/>
<path d="M-34 -78 H34 L29 -8 Q28 -4 24 -4 H-24 Q-28 -4 -29 -8Z" fill="${c}"/><path d="M8 -78 H34 L29 -8 Q28 -4 24 -4 H6Z" fill="#000" opacity=".1"/><path d="M-26 -66 L-23 -14" stroke="#fff" stroke-width="3" opacity=".25" stroke-linecap="round"/>
<rect x="-40" y="-90" width="80" height="14" rx="5" fill="${inchis(c, 0.18)}"/><rect x="-12" y="-96" width="24" height="7" rx="3" fill="${inchis(c, 0.3)}"/>
<circle cx="0" cy="-46" r="17" fill="#fff" opacity=".9"/>${semn}`;
}

const piese = {
  // ------------------------------------------------------------------ oamenii
  '🧎': OM('om îngenuncheat', 112, (v) => omOarecare(v, { fel: 'lung', G: { H: 112, n: -62, hip: -24 }, picioare: [],
    inSpate: `<ellipse cx="-25" cy="-3.5" rx="6" ry="3.6" fill="#f4efe6"/><ellipse cx="25" cy="-3.5" rx="6" ry="3.6" fill="#f4efe6"/>`,
    peste: (G) => { const j = omOarecare(v, {}).jos; return `<path d="M-17 -28 L17 -28 Q25 -16 24 -6 Q24 -2 18 -2 L3 -2 Q0 -4 -3 -2 L-18 -2 Q-24 -2 -24 -6 Q-25 -16 -17 -28Z" fill="${j}"/><path d="M0 -24 V-4" stroke="${inchis(j, 0.25)}" stroke-width="2"/><path d="M2 -28 L17 -28 Q25 -16 24 -6 Q24 -2 18 -2 L3 -2Z" fill="#000" opacity=".1"/>`; },
    brate: (G) => [[[-17.5, -57], [-24, -36], [-16, -14]], [[17.5, -57], [24, -36], [16, -14]]] })),
  '🤒': OM('om bolnav, înfășurat în pătură', 150, (v) => {
    const c = omOarecare(v, { fel: 'lung', imbujorat: true });
    const pled = alege(['#8aa6e0', '#d99ac2', '#7fb38f', '#f0a36b'], v >> 1);
    const id = uid('pld');
    const forma = 'M-24 -104 Q0 -114 24 -104 Q38 -60 34 -12 Q0 -4 -34 -12 Q-38 -60 -24 -104Z';
    return { ...c, pantofi: '#e9a3b8', jos: '#b9d4f0', faraGuler: true,
      capFata: `<g transform="rotate(-14 4 22)"><rect x="4" y="19" width="26" height="5" rx="2.5" fill="#f4f4f4"/><circle cx="30" cy="21.5" r="3.4" fill="#e05a5a"/></g><rect x="-26" y="-26" width="22" height="11" rx="3" fill="#fff" opacity=".9" transform="rotate(-8 -15 -20)"/>`,
      peste: `<defs><clipPath id="${id}"><path d="${forma}"/></clipPath></defs><path d="${forma}" fill="${pled}"/><g clip-path="url(#${id})" stroke="${deschis(pled, 0.45)}" stroke-width="4" opacity=".8"><path d="M-40 -70 H40 M-40 -40 H40 M-16 -120 V0 M16 -120 V0"/></g><path d="M4 -104 Q12 -60 6 -8 L34 -12 Q38 -60 24 -104Z" fill="#000" opacity=".1"/><path d="M-6 -106 Q-2 -60 -4 -8" stroke="${inchis(pled, 0.2)}" stroke-width="2.4" fill="none"/>`,
      brate: [[[-8, -84], [-5, -82]], [[0, -86], [3, -83]]], manecaCul: pled };
  }, { ochiImplicit: 'grei', fataImplicit: 'trist' }),
  '🧑‍🦲': OM('om cu capul ras', 150, (v) => ({ ...barbat(v, { mustata: null }), parStil: 'ras', fel: 'rochie', poala: 6, G: { hem: -8 }, sus: '#e8963a', pantofi: '#8a5a34', ciorapi: chip(v + 2).piele,
    peste: (G) => `<path d="M${-G.u - 0.5} ${G.n + 8} Q-6 ${G.n - 2} ${G.u} ${G.n + 2} L${G.u + 6} ${G.n + 30} Q0 ${G.n + 18} ${-G.u - 2} ${G.n + 30}Z" fill="#c9742a"/>`,
    brate: (G) => [[[-17.5, -95], [-20, -74], [-8, -66]], [[17.5, -95], [20, -74], [8, -66]]], inMana: `<g transform="translate(-8 4)">${bol}</g>` })),
  '🎅': OM('Moș Crăciun', 145, (v) => ({ varsta: 'batran', piele: PIELE[Math.abs(v) % 3], par: '#f4f1ec', parStil: 'chel', sprancene: '#f4f1ec', mustata: '#f4f1ec', barba: '#f4f1ec', imbujorat: true,
    palarie: caciulaMos, sus: '#d9534a', jos: '#d9534a', fel: 'lung', pantofi: '#3a2f2a', faraGuler: true,
    peste: (G) => `<path d="M${-G.t - 3} ${G.hip - 2} L${G.t + 3} ${G.hip - 2} L${G.t + 5} ${G.hip + 12} Q0 ${G.hip + 16} ${-G.t - 5} ${G.hip + 12}Z" fill="#d9534a"/><rect x="${-G.t - 5}" y="${G.hip + 9}" width="${G.t * 2 + 10}" height="7" rx="3.5" fill="#fbf8f2"/><path d="M0 ${G.n + 18} V${G.hip + 10}" stroke="#fbf8f2" stroke-width="5"/><rect x="${-G.t - 2}" y="${G.hip - 6}" width="${G.t * 2 + 4}" height="6" fill="#3a2f2a"/><rect x="-5" y="${G.hip - 7}" width="10" height="8" rx="1.5" fill="none" stroke="#f2c46d" stroke-width="2"/>`,
    brate: (G) => [[[-18.5, -88], [-28, -70], [-26, -52]], [[18.5, -88], [24, -96], [24, -102]]], inMana: `<g transform="translate(6 0)">${sac}</g>` })),
  '👨‍🔬': OM('om de știință', 150, (v) => barbat(v, { ochelari: true, sus: '#cfe0ea', jos: '#55606f', manecaCul: '#f7f5f0', guler: '#fff', peste: halat,
    brate: (G) => [[[-17.5, -95], [-26, -74], [-25, -56]], [[17.5, -95], [32, -86], [34, -110]]], inMana: bec })),
  '👩‍🔬': OM('femeie de știință', 150, (v) => femeie(v, { parStil: alege(['coc', 'coada'], v), sus: '#f2c46d', jos: '#4f6493', manecaCul: '#f7f5f0', peste: halat, palarie: ochelariProtectie,
    brate: (G) => [[[-17.5, -95], [-26, -74], [-25, -56]], [[17.5, -95], [26, -78], [12, -74]]], inMana: `<g transform="translate(-2 6)">${clipboard}</g>` })),
  '😅': OM('copil transpirat', 120, (v) => copil(v, { imbujorat: true, capFata: picatura(34, -34, 1.3) + picatura(-40, -10, 1), brate: (G, cy) => [[[-12.5, -59], [-20, -30]], [[12.5, -59], [24, -72], [18, -106]]] }), { fataImplicit: 'rade' }),
  '🧑‍🏫': OM('profesor', 150, (v) => ({ ...barbat(v, {}), par: '#b8b2aa', sprancene: '#9c958c', mustata: '#b8b2aa', ochelari: true, sus: '#e9e2d3', jos: '#5c5a4a', peste: vesta('#7c5c44'),
    brate: (G) => [[[-17.5, -95], [-26, -76], [-20, -62]], [[17.5, -95], [30, -100], [32, -122]]], inManaS: carte,
    deasupra: `<path d="M32 -126 V-134" stroke="${chip(v + 2).piele}" stroke-width="3.4" stroke-linecap="round"/>` })),
  '🚶‍♂️': OM('turist cu rucsac', 150, (v) => barbat(v + 5, { palarie: palarieTurist, sus: '#7fb38f', jos: '#6b5242', merge: true, inSpate: rucsac('#c9634f'), peste: bretele('#8a3b2a'), inMana: toiag })),
  '🤼': { nume: 'doi luptători prieteni', tip: 'personaj', h: 125, desen: luptatori, cap: (o = {}) => capIntreg(barbat(o.v | 0, { mustata: null }), o) },
  '🕺': OM('om care joacă hora', 150, (v) => barbat(v, { palarie: palarieHora, sus: '#f6f2ea', jos: '#f0ebe2', pantofi: '#6b4a32', guler: '#c9634f',
    peste: (G) => vesta('#3a2f2a')(G) + `<rect x="${-G.t - 0.5}" y="${G.hip - 6}" width="${G.t * 2 + 1}" height="9" fill="#c9634f"/><path d="M${-G.t} ${G.hip - 2} H${G.t}" stroke="#f2c46d" stroke-width="2" stroke-dasharray="3 3"/><path d="M-9 ${G.n + 10} l2 4 l-2 4 M9 ${G.n + 10} l-2 4 l2 4" stroke="#c9634f" stroke-width="2" fill="none"/>`,
    picioare: [[[-6, -56], [-8, -4]], [[6, -56], [22, -36], [16, -18]]], brate: [[[-17.5, -95], [-34, -86], [-48, -90]], [[17.5, -95], [34, -86], [48, -90]]], inclin: -4 }), { fataImplicit: 'rade' }),
  '🧗': { nume: 'alpinist', tip: 'personaj', h: 150, desen: alpinist, cap: (o = {}) => capIntreg(barbat((o.v | 0) + 4, { palarie: cascaAlpinist, mustata: null }), o) },
  '🏊': { nume: 'înotător', tip: 'personaj', h: 45, desen: inotator, cap: (o = {}) => capIntreg(barbat((o.v | 0) + 1, { mustata: null, palarie: casca }), o) },
  '😢': OM('om trist', 150, (v) => omOarecare(v + 3, { fel: 'lung', capFata: picatura(-13, 6, 1.1) + picatura(14, 10, 0.9), brate: [[[-17.5, -95], [-20, -70], [-5, -64]], [[17.5, -95], [20, -70], [5, -64]]] }), { fataImplicit: 'trist' }),
  '😤': OM('rege mândru', 150, (v) => barbat(v, { mustata: inchis(chip(v + 2).par, 0.1), palarie: coroana, spr: 'mandru', sus: '#4f6fa8', jos: '#f0ebe2', guler: '#f2c46d',
    capFata: `<g fill="#fff" opacity=".85"><circle cx="-14" cy="22" r="4"/><circle cx="-21" cy="27" r="5"/><circle cx="14" cy="22" r="4"/><circle cx="21" cy="27" r="5"/></g>`,
    inSpate: `<path d="M-20 -98 L-30 -6 Q0 2 30 -6 L20 -98Z" fill="#c9534a"/>`, peste: centura('#f2c46d'),
    brate: [[[-17.5, -95], [-22, -76], [10, -80]], [[17.5, -95], [22, -74], [-10, -78]]] }), { fataImplicit: 'neutru' }),
  '😰': OM('om îngrijorat', 150, (v) => barbat(v + 1, { spr: 'ingrijorat', sus: '#7c9a6e', jos: '#6b5242', merge: true, peste: centura('#7c4e2b'), capFata: picatura(30, -30, 1.3) + picatura(-36, -18, 1),
    brate: [[[-17.5, -95], [-30, -100], [-22, -116]], [[17.5, -95], [30, -100], [22, -116]]] }), { fataImplicit: 'mirat' }),
  '🤐': OM('om care tace', 150, (v) => omOarecare(v + 2, { fel: 'lung', brate: [[[-17.5, -95], [-22, -76], [-25, -56]], [[17.5, -95], [26, -98], [9, -103]]],
    deasupra: (G) => { const pp = omOarecare(v + 2, {}).piele; return `<path d="M7 -104 L3 -119" stroke="${inchis(pp, 0.3)}" stroke-width="5.4" stroke-linecap="round"/><path d="M7 -104 L3 -119" stroke="${pp}" stroke-width="3.6" stroke-linecap="round"/>`; } }), { fataImplicit: 'neutru' }),

  // ------------------------------------------------------------------ animalele
  '👜': { nume: 'pelican cu punga plină', tip: 'personaj', h: 70, desen: pelican, cap: capPelican },
  '🪝': { nume: 'capră neagră', tip: 'personaj', h: 80, desen: capraNeagra, cap: capCapraNeagra },
  '🦕': { nume: 'dinozaur cu gât lung', tip: 'personaj', h: 130, desen: dinozaur, cap: capDinozaur },
  '🦠': { nume: 'microb', tip: 'personaj', h: 20, desen: microb },
};

// ------------------------------------------------------------------ obiectele
const roata = (x, y, rr) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="#3b3440"/><circle cx="${x}" cy="${y}" r="${f(rr * 0.45)}" fill="#9aa4b2"/>`;
const steleUE = Array.from({ length: 12 }, (_, i) => stea5(35 + Math.cos((i * Math.PI) / 6) * 12.5, -96 + Math.sin((i * Math.PI) / 6) * 12.5, 2.9)).join('');
function frunzeArc(cx, cy, R, a0, a1, n, rx, ry, culori) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * i) / (n - 1);
    const rad = (a * Math.PI) / 180;
    const x = cx + Math.cos(rad) * R;
    const y = cy + Math.sin(rad) * R;
    const rot = a + 90 + (i % 2 ? 28 : -28) * Math.sign(a1 - a0);
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" fill="${culori[i % culori.length]}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})"/>`;
  }
  return s;
}
function zimtat(cx, cy, R, rr, n) {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n;
    const q = i % 2 ? rr : R;
    p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]);
  }
  return pl(p) + 'Z';
}
function sageti() {
  const V = [[0, -88], [19, -55], [-19, -55]];
  let s = '';
  for (let i = 0; i < 3; i++) {
    const [ax, ay] = V[i];
    const [bx, by] = V[(i + 1) % 3];
    const dx = bx - ax;
    const dy = by - ay;
    const L = Math.hypot(dx, dy);
    const ux = dx / L;
    const uy = dy / L;
    const sx = ax + dx * 0.2;
    const sy = ay + dy * 0.2;
    const ex = ax + dx * 0.68;
    const ey = ay + dy * 0.68;
    s += `<path d="M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}" stroke="#4f9a5a" stroke-width="6" stroke-linecap="round"/><path d="${pl([[ex + ux * 9, ey + uy * 9], [ex - uy * 7, ey + ux * 7], [ex + uy * 7, ey - ux * 7]])}Z" fill="#4f9a5a"/>`;
  }
  return s;
}

Object.assign(piese, {
  // ------------------------------------------------------------------ pe cer
  '🔆': CER('soare puternic de vară', () => {
    let rz = '';
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const l = i % 2 ? 22 : 27;
      rz += `M${f(Math.cos(a) * 18)} ${f(Math.sin(a) * 18)} L${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
    }
    return `<circle r="29" fill="#fff3b0" opacity=".2" class="il-clipeste"/><path d="${rz}" stroke="#ffd24a" stroke-width="3.2" stroke-linecap="round" class="il-clipeste"/><circle r="15" fill="#f9b93a"/><circle r="12.5" fill="#ffd45e"/>${lum(-5, -5, 4.5, 3, 0.5, -30)}`;
  }, 56),
  '🎇': CER('artificii', () => {
    const foc = (x, y, R, c, n) => {
      let d = '';
      let p = '';
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * Math.PI) / n;
        d += `M${f(x + Math.cos(a) * R * 0.35)} ${f(y + Math.sin(a) * R * 0.35)} L${f(x + Math.cos(a) * R)} ${f(y + Math.sin(a) * R)}`;
        p += `<circle cx="${f(x + Math.cos(a) * (R + 2.6))}" cy="${f(y + Math.sin(a) * (R + 2.6))}" r="1.4"/>`;
      }
      return `<g class="il-clipeste"><path d="${d}" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><g fill="${c}">${p}</g></g>`;
    };
    return `<path d="M-8 30 Q-10 14 -8 4" stroke="#ffd45e" stroke-width="1.4" opacity=".6" stroke-dasharray="2 3" fill="none"/>${foc(-8, -4, 14, '#ffd45e', 12)}${foc(13, -12, 9, '#f08aa8', 10)}${foc(12, 13, 7, '#8fd0ea', 8)}<circle cx="-8" cy="-4" r="2.4" fill="#fff"/><circle cx="13" cy="-12" r="1.6" fill="#fff"/>`;
  }, 50),
  '🪂': CER('parașută', (o) => {
    const id = uid('par');
    const dom = 'M-26 -8 Q-28 -34 0 -34 Q28 -34 26 -8 Q19.5 -12 13 -8 Q6.5 -12 0 -8 Q-6.5 -12 -13 -8 Q-19.5 -12 -26 -8Z';
    const c = ['#e07a6a', '#fbf8f2', '#f2c46d', '#fbf8f2', '#e07a6a'];
    const p = alege(PIELE, o.v | 0);
    return `<g class="il-pluteste"><path d="M-26 -8 L-3 16 M-13 -8 L-2 16 M0 -8 V16 M13 -8 L2 16 M26 -8 L3 16" stroke="#6b5a4a" stroke-width=".8"/>
<defs><clipPath id="${id}"><path d="${dom}"/></clipPath></defs><g clip-path="url(#${id})">${c.map((k, i) => `<rect x="${f(-28 + i * 11.2)}" y="-36" width="11.4" height="30" fill="${k}"/>`).join('')}<path d="M0 -36 H30 V-6 H0Z" fill="#000" opacity=".08"/></g>${lum(-12, -26, 6, 3, 0.5, -30)}
<path d="M-2.4 22 L-4 30 M2.4 22 L4 30" stroke="#4f6493" stroke-width="2.6" stroke-linecap="round"/><path d="M-4 16 H4 L4.5 24 H-4.5Z" fill="#e07a6a"/><path d="M-4 17 L-7 12 M4 17 L7 12" stroke="#e07a6a" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="12" r="4.4" fill="${p}"/><path d="M-4.4 11 Q-4 6.5 0 6.6 Q4 6.5 4.4 11Z" fill="#f2c46d"/></g>`;
  }, 64),

  // ------------------------------------------------------------------ „cum funcționează”
  '🦶': P('picior pe pedala de frână', 'jos', 40, 110, () => `${um(46, 4)}<rect x="-56" y="-10" width="112" height="10" rx="3" fill="#6b6f7c"/>
<path d="M22 -108 Q28 -70 12 -46" stroke="#5a6070" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="22" cy="-108" r="5" fill="#3b3440"/>
<g transform="rotate(-22 8 -40)"><rect x="-14" y="-44" width="42" height="10" rx="4" fill="#3b3440"/><path d="M-8 -42 h30" stroke="#6b6f7c" stroke-width="1.6" stroke-dasharray="3 3"/>
<path d="M-16 -62 L-40 -112" stroke="#4f6493" stroke-width="18" stroke-linecap="round"/><path d="M-24 -46 Q-28 -62 -12 -64 L2 -64 Q12 -58 24 -56 Q36 -54 36 -46Z" fill="#e07a6a"/><rect x="-26" y="-48" width="64" height="5" rx="2.5" fill="#fbf8f2"/><path d="M4 -62 l6 6 M10 -60 l5 5" stroke="#fbf8f2" stroke-width="1.6"/></g>
<path d="M44 -54 q8 6 6 16 M52 -62 q10 8 8 24" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/>`),
  '🦺': P('vestă reflectorizantă', 'mana', 30, 100, () => `${um(38, 4)}<path d="M-30 -92 L-14 -96 L0 -58 L14 -96 L30 -92 Q30 -76 40 -66 L38 -6 Q0 2 -38 -6 L-40 -66 Q-30 -76 -30 -92Z" fill="#f39a32"/>
<path d="M2 -60 L14 -96 L30 -92 Q30 -76 40 -66 L38 -6 Q20 -2 2 -2Z" fill="#000" opacity=".08"/><path d="M-39 -48 L39 -48 L39 -38 L-39 -38Z M-38 -26 L38 -26 L38 -16 L-38 -16Z" fill="#e8eef2"/><path d="M-39 -46 H39 M-38 -24 H38" stroke="#fff" stroke-width="1.6"/>
<path d="M0 -58 V-3" stroke="#c9742a" stroke-width="2.4"/><path d="M-28 -84 l2 18" stroke="#fff" stroke-width="3" opacity=".3" stroke-linecap="round"/>`),
  '📎': P('agrafă', 'mana', 14, 100, () => `${um(24, 3)}<g transform="rotate(25 4 -50)"><path d="M-8 -16 V-78 a14 14 0 0 1 28 0 V-22 a9 9 0 0 1 -18 0 V-68" stroke="#8d99a8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-8 -24 V-78 a14 14 0 0 1 12 -14" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>`),
  '🔩': P('șurub cu piuliță', 'mana', 16, 100, () => `${um(24, 3)}<rect x="-9" y="-82" width="18" height="78" rx="3" fill="#a9b3bf"/><path d="M-9 -74 l18 -5 M-9 -64 l18 -5 M-9 -20 l18 -5 M-9 -10 l18 -5" stroke="#7d8896" stroke-width="2"/>
<rect x="-22" y="-98" width="44" height="18" rx="3" fill="#9aa4b2"/><path d="M-8 -98 V-80 M8 -98 V-80" stroke="#7d8896" stroke-width="2"/><rect x="-22" y="-98" width="44" height="5" rx="2.5" fill="#c4ccd6"/>
<rect x="-25" y="-46" width="50" height="18" rx="2" fill="#8d99a8"/><path d="M-9 -46 V-28 M9 -46 V-28" stroke="#6f7a88" stroke-width="2"/><rect x="-25" y="-46" width="50" height="5" rx="2" fill="#b6bfcb"/>${lum(-4, -64, 2, 10, 0.4)}`),
  '🔘': P('întrerupător', 'perete', 22, 100, () => `<rect x="-40" y="-96" width="80" height="92" rx="14" fill="#f4efe4"/><path d="M8 -96 H26 Q40 -96 40 -82 V-18 Q40 -4 26 -4 H8Z" fill="#000" opacity=".06"/>
<rect x="-17" y="-77" width="34" height="54" rx="7" fill="#d9d1c0"/><rect x="-13" y="-73" width="26" height="25" rx="4" fill="#fffaf0"/><rect x="-13" y="-48" width="26" height="21" rx="4" fill="#e3dccd"/>
<circle cx="0" cy="-64" r="3" fill="#f2c46d" class="il-clipeste"/><circle cx="0" cy="-88" r="2.6" fill="#cfc6b3"/><circle cx="0" cy="-12" r="2.6" fill="#cfc6b3"/>`),
  '🥏': P('farfurie de aruncat', 'mana', 12, 60, () => `${um(34, 4)}<path d="M-60 -38 h-10 M-58 -28 h-14 M-60 -18 h-8" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
<g transform="rotate(-12 0 -30)"><ellipse cx="0" cy="-27" rx="44" ry="14" fill="#c9534a"/><ellipse cx="0" cy="-32" rx="44" ry="14" fill="#e07a6a"/><ellipse cx="0" cy="-33" rx="30" ry="8" fill="none" stroke="#f3a99c" stroke-width="2.4"/>${lum(-16, -38, 10, 3, 0.5)}</g>`),
  '🛩️': P('avion vechi cu elice', 'jos', 45, 72, () => `${um(58, 4)}<path d="M-2 -26 L-6 -8 M16 -26 L20 -8" stroke="#6b5a4a" stroke-width="2.6"/>${roata(-6, -7, 6.5)}${roata(20, -7, 6.5)}
<ellipse cx="4" cy="-27" rx="44" ry="5" fill="#d2bb8c"/><path d="M-62 -44 L-72 -64 L-58 -64 L-48 -46Z" fill="#c9634f"/><ellipse cx="-60" cy="-42" rx="12" ry="3" fill="#d2bb8c"/>
<path d="M-66 -40 Q-70 -47 -60 -47 L30 -46 Q46 -44 48 -35 Q46 -27 30 -27 L-60 -36Z" fill="#efe3c6"/><path d="M-60 -36 L30 -27 Q46 -27 48 -35 Q30 -32 -62 -39Z" fill="#000" opacity=".08"/><path d="M4 -46 Q10 -52 18 -46Z" fill="#5a4636"/>
<path d="M-24 -30 V-55 M-6 -30 V-56 M28 -30 V-56" stroke="#8a6a4a" stroke-width="2"/><ellipse cx="2" cy="-58" rx="50" ry="6" fill="#e6d4ab"/><path d="M-48 -57 Q2 -52 52 -57" stroke="#c9b083" stroke-width="2" fill="none"/>
<circle cx="49" cy="-35" r="6" fill="#8a8f9a"/><ellipse cx="55" cy="-35" rx="4" ry="21" fill="#fff" opacity=".3"/><path d="M55 -55 Q58 -35 55 -15" stroke="#7c4e2b" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
  '☎️': P('telefon vechi cu disc', 'jos', 28, 82, () => {
    let g = '';
    for (let i = 0; i < 10; i++) {
      const a = ((-60 + i * 30) * Math.PI) / 180;
      g += `<circle cx="${f(Math.cos(a) * 11.5)}" cy="${f(-26 + Math.sin(a) * 11.5)}" r="2.7"/>`;
    }
    return `${um(42, 4)}<path d="M-36 -4 L-28 -46 Q-26 -52 -18 -52 H18 Q26 -52 28 -46 L36 -4 Q36 0 32 0 H-32 Q-36 0 -36 -4Z" fill="#c9534a"/><path d="M6 -52 H18 Q26 -52 28 -46 L36 -4 Q36 0 32 0 H14Z" fill="#000" opacity=".1"/>
<circle cx="0" cy="-26" r="17" fill="#f6efe2"/><g fill="#d98a7f">${g}</g><circle cx="0" cy="-26" r="5" fill="#e9dfcd"/>
<path d="M-34 -14 c-8 0 -9 -6 -5 -8 c4 -2 4 -8 -4 -8 c-8 0 -8 -6 -4 -8 c4 -2 4 -8 -2 -10 c-4 -1 -6 -4 -4 -8" stroke="#a8423a" stroke-width="2.4" fill="none"/>
<path d="M-40 -60 Q-42 -78 -30 -78 H30 Q42 -78 40 -60 Q38 -54 30 -56 L26 -66 H-26 L-30 -56 Q-38 -54 -40 -60Z" fill="#a8423a"/><path d="M-28 -75 H24" stroke="#fff" stroke-width="2.4" opacity=".3" stroke-linecap="round"/>`;
  }),
  '📶': P('router cu semnal', 'jos', 28, 64, () => `${um(38, 4)}<path d="M-24 -26 L-30 -54 M24 -26 L30 -54" stroke="#3b3f4a" stroke-width="4" stroke-linecap="round"/><rect x="-30" y="-8" width="10" height="5" rx="2" fill="#3b3f4a"/><rect x="20" y="-8" width="10" height="5" rx="2" fill="#3b3f4a"/>
<rect x="-36" y="-28" width="72" height="22" rx="7" fill="#4a5568"/><rect x="-36" y="-28" width="72" height="8" rx="4" fill="#5d6b80"/>
<g class="il-clipeste"><circle cx="-22" cy="-14" r="2.4" fill="#7fe08a"/><circle cx="-12" cy="-14" r="2.4" fill="#8fd0ea"/><circle cx="-2" cy="-14" r="2.4" fill="#7fe08a"/></g>
<g fill="none" stroke="#5fb7e6" stroke-width="3.6" stroke-linecap="round" class="il-clipeste"><path d="M-7 -40 a9 9 0 0 1 14 0"/><path d="M-15 -48 a20 20 0 0 1 30 0"/><path d="M-23 -56 a31 31 0 0 1 46 0"/></g><circle cx="0" cy="-35" r="3" fill="#5fb7e6"/>`),
  '🔒': P('lacăt', 'mana', 18, 100, () => `${um(30, 4)}<path d="M-18 -50 V-70 a18 18 0 0 1 36 0 V-50" stroke="#9aa4b2" stroke-width="9" fill="none"/><path d="M-20 -66 a16 16 0 0 1 10 -18" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>
<rect x="-30" y="-56" width="60" height="52" rx="10" fill="#e8b84a"/><path d="M4 -56 H20 Q30 -56 30 -46 V-14 Q30 -4 20 -4 H4Z" fill="#000" opacity=".1"/>${lum(-18, -44, 4, 7, 0.45)}
<circle cx="0" cy="-34" r="6" fill="#7a5a20"/><path d="M-3 -32 L-4 -18 H4 L3 -32Z" fill="#7a5a20"/>`),
  '📍': P('semn pe hartă', 'jos', 30, 100, () => `<path d="M-58 -8 L-30 -22 L0 -12 L30 -24 L58 -12 L30 2 L0 -8 L-30 4Z" fill="#f4ead0"/><path d="M-30 -22 L0 -12 L0 -8 L-30 4Z M30 -24 L58 -12 L30 2Z" fill="#000" opacity=".07"/>
<path d="M-48 -8 Q-34 -16 -20 -6 M10 -12 Q26 -6 44 -14" stroke="#7fb8dc" stroke-width="2.6" fill="none"/><ellipse cx="-34" cy="-2" rx="10" ry="4" fill="#9fc58a"/><ellipse cx="32" cy="-14" rx="9" ry="3.6" fill="#c9b07a"/>
<ellipse cx="0" cy="-12" rx="8" ry="2.6" fill="#000" opacity=".2"/><path d="M0 -12 C-6 -28 -22 -42 -22 -62 A22 22 0 0 1 22 -62 C22 -42 6 -28 0 -12Z" fill="#d9534a"/><path d="M6 -82 A22 22 0 0 1 22 -62 C22 -42 6 -28 0 -12 C10 -34 16 -50 6 -82Z" fill="#000" opacity=".1"/>
<circle cx="0" cy="-62" r="8" fill="#fbf3e2"/>${lum(-10, -72, 4, 6, 0.45, 30)}`),
  '📈': P('seismograf', 'jos', 40, 100, () => `${um(56, 5)}<rect x="-56" y="-22" width="112" height="20" rx="6" fill="#7c8696"/><rect x="-56" y="-22" width="112" height="6" rx="3" fill="#9aa4b2"/>
<rect x="-44" y="-30" width="6" height="10" fill="#5a6070"/><rect x="28" y="-30" width="6" height="10" fill="#5a6070"/><rect x="-46" y="-68" width="80" height="42" rx="5" fill="#fbf8f0"/><ellipse cx="-46" cy="-47" rx="5" ry="21" fill="#9aa4b2"/><ellipse cx="34" cy="-47" rx="5" ry="21" fill="#b6bfcb"/>
<path d="M-38 -47 H-32 L-29 -51 L-26 -43 L-23 -53 L-19 -39 L-15 -59 L-11 -35 L-7 -62 L-3 -37 L1 -55 L5 -42 L9 -50 L13 -45 L18 -47 H24" stroke="#d9534a" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M-44 -64 H32" stroke="#000" opacity=".06" stroke-width="4"/>
<rect x="42" y="-98" width="8" height="78" rx="3" fill="#5a6070"/><path d="M46 -88 L26 -60 L25 -50" stroke="#5a6070" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M22 -50 h6 l-3 5z" fill="#3b3440"/><circle cx="46" cy="-94" r="7" fill="#3b3440"/>`),
  '🛗': P('lift', 'jos', 110, 110, () => `${um(54, 4)}<rect x="-46" y="-110" width="92" height="110" rx="4" fill="#b9bfc9"/><rect x="-38" y="-96" width="37.5" height="96" fill="#d9dee6"/><rect x="0.5" y="-96" width="37.5" height="96" fill="#cdd3dc"/>
<path d="M-30 -90 V-6 M8 -90 V-6" stroke="#fff" stroke-width="4" opacity=".45"/><path d="M0 -96 V0" stroke="#8d96a3" stroke-width="1.6"/><rect x="-15" y="-107" width="30" height="9" rx="2" fill="#2f3a4a"/><path d="M-4 -100 L0 -105 L4 -100Z" fill="#7fe08a" class="il-clipeste"/>
<rect x="50" y="-64" width="13" height="28" rx="3" fill="#b9bfc9"/><circle cx="56.5" cy="-56" r="3.8" fill="#f4efe4"/><circle cx="56.5" cy="-44" r="3.8" fill="#f4efe4"/><path d="M54.5 -55 l2 -2.4 l2 2.4z M54.5 -45 l2 2.4 l2 -2.4z" fill="#5a6070"/>`),
  '🟡': P('pubelă galbenă (plastic și metal)', 'jos', 50, 100, pubela('#f2c84b', `<path d="M-4 -61 h8 v4 q6 4 6 10 v15 q0 3 -3 3 h-14 q-3 0 -3 -3 v-15 q0 -6 6 -10z" fill="#e0aa30"/><path d="M-6 -48 h12" stroke="#fff" stroke-width="2.4"/>`)),
  '🔵': P('pubelă albastră (hârtie și carton)', 'jos', 50, 100, pubela('#5f86c9', `<path d="M-9 -56 L9 -58 L11 -34 L-7 -32Z" fill="#9fb7e0"/><rect x="-11" y="-58" width="20" height="24" rx="1.5" fill="#5f86c9"/><path d="M-7 -52 h12 M-7 -47 h12 M-7 -42 h8" stroke="#fff" stroke-width="2"/>`)),
  '🟢': P('pubelă verde (sticlă)', 'jos', 50, 100, pubela('#5fa86a', `<path d="M-3 -63 h6 v7 q6 4 6 11 v14 q0 2 -2 2 h-14 q-2 0 -2 -2 v-14 q0 -7 6 -11z" fill="#3f8a4f"/><path d="M-4 -46 v10" stroke="#fff" stroke-width="2.4" opacity=".6" stroke-linecap="round"/>`)),
  '🚛': P('mașina de gunoi', 'jos', 70, 100, () => `${um(104, 5)}<path d="M-104 -32 V-84 Q-104 -96 -90 -96 H30 V-32Z" fill="#6fa86a"/><path d="M-104 -34 V-80 Q-118 -76 -118 -56 V-34Z" fill="#4f8a50"/>
<path d="M-80 -92 V-38 M-56 -92 V-38 M-32 -92 V-38 M-8 -92 V-38" stroke="#5a9456" stroke-width="3"/><rect x="-104" y="-52" width="134" height="6" fill="#f2c46d"/>${lum(-60, -88, 30, 3, 0.25)}
<path d="M34 -32 V-86 Q34 -92 40 -92 H70 Q80 -92 86 -80 L100 -56 Q104 -50 104 -42 V-32Z" fill="#f0a36b"/><path d="M46 -84 H70 Q76 -84 80 -76 L90 -58 H46Z" fill="#cfe7f2"/><path d="M52 -80 l8 0 l-6 14" stroke="#fff" stroke-width="2.4" opacity=".6" fill="none"/>
<rect x="-112" y="-36" width="218" height="12" rx="4" fill="#4a4f5c"/><circle cx="100" cy="-44" r="3.4" fill="#ffe98a"/>${roata(-74, -16, 15)}${roata(-38, -16, 15)}${roata(70, -16, 15)}`),
  '♻️': P('semnul reciclării', 'jos', 60, 100, () => `${um(16, 3)}<rect x="-3" y="-40" width="6" height="40" fill="#8d99a8"/><circle cx="0" cy="-66" r="33" fill="#fbf8f0"/><circle cx="0" cy="-66" r="31" fill="none" stroke="#4f9a5a" stroke-width="4"/>${sageti()}`),
  '🏪': P('magazin', 'jos', 110, 110, () => `${um(66, 5)}<rect x="-58" y="-96" width="116" height="96" fill="#f3e3c8"/><rect x="20" y="-96" width="38" height="96" fill="#000" opacity=".06"/><rect x="-62" y="-104" width="124" height="10" rx="3" fill="#a36a3d"/>
<rect x="-36" y="-92" width="72" height="13" rx="4" fill="#6fa8a0"/><circle cx="-26" cy="-85.5" r="3" fill="#f2c46d"/><circle cx="26" cy="-85.5" r="3" fill="#f2c46d"/>
${Array.from({ length: 8 }, (_, i) => { const x = -60 + i * 15; return `<path d="M${x} -76 H${x + 15} V-64 Q${x + 7.5} -56 ${x} -64Z" fill="${i % 2 ? '#fbf8f2' : '#d9534a'}"/>`; }).join('')}
<rect x="-50" y="-54" width="58" height="40" rx="3" fill="#cfe7f2"/><path d="M-50 -40 H8 M-50 -26 H8" stroke="#a36a3d" stroke-width="2"/><g fill="#e07a6a"><circle cx="-42" cy="-45" r="4"/><circle cx="-34" cy="-45" r="4"/></g><rect x="-22" y="-50" width="7" height="10" rx="2" fill="#7fb38f"/><rect x="-12" y="-50" width="7" height="10" rx="2" fill="#f2c46d"/><rect x="-44" y="-36" width="16" height="10" rx="2" fill="#f0a36b"/><rect x="-20" y="-36" width="20" height="10" rx="2" fill="#8aa6e0"/>
<rect x="16" y="-56" width="30" height="56" rx="3" fill="#7c4e2b"/><rect x="21" y="-50" width="20" height="22" rx="2" fill="#cfe7f2"/><circle cx="40" cy="-24" r="2" fill="#f2c46d"/><rect x="-56" y="-12" width="24" height="12" fill="#c48a56"/><g fill="#f39a32"><circle cx="-50" cy="-14" r="4"/><circle cx="-42" cy="-15" r="4"/><circle cx="-46" cy="-19" r="4"/></g>`),
  '👏': P('aplauze', 'mana', 22, 80, (o) => {
    const p = alege(PIELE, o.v | 0);
    const m = alege(HAINE, (o.v | 0) + 1);
    const mana = (tr, deget, umbr) => `<g transform="${tr}"><rect x="-12" y="-4" width="24" height="12" rx="3" fill="${m}"/><path d="M-10 0 Q-12 -30 -10 -44 Q-9 -55 0 -55 Q9 -55 10 -44 L11 0Z" fill="${p}"/>${deget}<path d="M-3 -46 V-26 M4 -46 V-26" stroke="#000" stroke-width="1.4" opacity=".1"/>${umbr ? `<path d="M2 -55 Q9 -55 10 -44 L11 0 H4Z" fill="#000" opacity=".08"/>` : ''}</g>`;
    return `${um(30, 3)}${mana('translate(-16 -10) rotate(10)', `<path d="M10 -24 Q22 -30 20 -38 Q16 -40 10 -34" fill="${p}"/>`, false)}${mana('translate(2 -8) rotate(26)', `<path d="M-10 -22 Q-22 -26 -21 -35 Q-17 -38 -10 -32" fill="${p}"/>`, true)}
<g stroke="#f2c46d" stroke-width="3" stroke-linecap="round"><path d="M12 -70 l2 -10 M24 -66 l8 -7 M32 -56 l10 -2"/></g><path d="M-36 -48 q-6 10 0 20" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>`;
  }),
  '🏙️': P('oraș mare', 'jos', 150, 150, () => {
    const cl = [[-72, -86, 30, '#c9b8a6'], [-44, -128, 30, '#8aa6c9'], [-16, -100, 26, '#e0b48a'], [8, -148, 30, '#9fb7a8'], [36, -112, 34, '#d9a3a0']];
    let s = um(76, 5);
    for (const [x, y, w, c] of cl) {
      let ferestre = '';
      for (let yy = y + 10; yy < -14; yy += 13) for (let xx = x + 5; xx < x + w - 6; xx += 9) ferestre += `M${xx} ${yy}h5v7h-5z`;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${-y}" fill="${c}"/><rect x="${x + w * 0.6}" y="${y}" width="${f(w * 0.4)}" height="${-y}" fill="#000" opacity=".08"/><path d="${ferestre}" fill="#fff4c4" opacity=".85"/>`;
    }
    s += `<path d="M23 -148 V-162" stroke="#7d8896" stroke-width="2.4"/><circle cx="23" cy="-163" r="2.4" fill="#e05a5a"/><rect x="-78" y="-8" width="156" height="8" fill="#7d8896"/><circle cx="-62" cy="-14" r="8" fill="#6fae5a"/><circle cx="64" cy="-14" r="9" fill="#6fae5a"/><rect x="-63" y="-8" width="2.4" height="6" fill="#7c4e2b"/><rect x="63" y="-8" width="2.4" height="6" fill="#7c4e2b"/>`;
    return s;
  }),

  // ------------------------------------------------------------------ natură și locuri
  '💥': P('praf și pietre de la o explozie', 'jos', 60, 100, () => {
    const stea = (R, rr, n, c) => `<path d="${zimtat(0, -52, R, rr, n)}" fill="${c}"/>`;
    return `${stea(50, 30, 11, '#ffd45e')}${stea(32, 18, 11, '#ffb347')}<g fill="#8a7a6a"><path d="M-48 -84 l8 -4 l4 7 l-7 4z"/><path d="M42 -82 l7 2 l-2 8 l-8 -3z"/><path d="M-18 -98 l6 -2 l2 6 l-6 2z"/><path d="M26 -100 l5 3 l-3 5 l-5 -3z"/></g>
<g fill="#ddd2bd"><circle cx="-34" cy="-24" r="17"/><circle cx="-10" cy="-22" r="22"/><circle cx="18" cy="-24" r="20"/><circle cx="38" cy="-18" r="14"/><circle cx="-48" cy="-12" r="11"/><circle cx="4" cy="-40" r="14"/></g><path d="M-58 -4 Q0 4 52 -4 Q48 -14 30 -10 Q0 -2 -40 -10Z" fill="#000" opacity=".08"/>${lum(-16, -34, 8, 4, 0.5)}`;
  }),
  '🌀': P('vârtej în apă', 'jos', 30, 46, () => {
    const p = [];
    for (let i = 0; i <= 46; i++) {
      const a = i * 0.36;
      const q = 2 + i * 0.92;
      p.push([Math.cos(a) * q, -22 + Math.sin(a) * q * 0.4]);
    }
    return `<ellipse cx="0" cy="-22" rx="60" ry="22" fill="#5fa3c9"/><ellipse cx="0" cy="-22" rx="26" ry="10" fill="#3f7fa8"/><path d="${pl(p)}" stroke="#d8f0fb" stroke-width="2.6" fill="none" stroke-linecap="round"/><g fill="#fff" opacity=".8"><circle cx="-50" cy="-30" r="2"/><circle cx="46" cy="-12" r="2.4"/><circle cx="52" cy="-26" r="1.6"/></g>`;
  }),
  '🌫️': P('ceață deasă', 'jos', 70, 100, () => `<g class="il-pluteste" fill="#f4f6f8"><rect x="-150" y="-92" width="190" height="20" rx="10" opacity=".45"/><rect x="-60" y="-66" width="210" height="22" rx="11" opacity=".55"/><rect x="-150" y="-40" width="230" height="24" rx="12" opacity=".6"/><rect x="-20" y="-20" width="170" height="20" rx="10" opacity=".5"/>
<circle cx="-110" cy="-50" r="18" opacity=".4"/><circle cx="96" cy="-74" r="16" opacity=".4"/><circle cx="20" cy="-28" r="20" opacity=".35"/></g>`),
  '🚰': P('robinet cu apă', 'jos', 45, 104, () => `${um(46, 4)}<path d="M-32 -22 H52 L46 -4 Q44 0 38 0 H-26 Q-30 0 -32 -4Z" fill="#eef1f5"/><path d="M-32 -22 H52 V-18 H-32Z" fill="#cfd8e2"/><ellipse cx="10" cy="-19" rx="26" ry="3" fill="#8fbfd9" opacity=".6"/>
<rect x="-50" y="-102" width="18" height="30" rx="4" fill="#c9d1db"/><path d="M-36 -88 H-6 Q8 -88 8 -74 V-68" stroke="#aeb8c4" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-36 -91 H-8" stroke="#fff" stroke-width="2.4" opacity=".6"/>
<path d="M-24 -96 V-104" stroke="#8d99a8" stroke-width="4"/><rect x="-32" y="-110" width="16" height="7" rx="3" fill="#8d99a8"/>
<path d="M8 -66 Q8 -52 10 -46 Q13 -34 24 -28" stroke="#8fd0ea" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="18" cy="-46" rx="7" ry="10" fill="#c9d1db" transform="rotate(-20 18 -46)"/><path d="M22 -36 L40 -12" stroke="#c9d1db" stroke-width="4" stroke-linecap="round"/>${lum(15, -50, 2, 4, 0.6)}
<g fill="#8fd0ea"><circle cx="28" cy="-24" r="1.8"/><circle cx="4" cy="-38" r="1.4"/></g>`),
  '🤲': P('mâini care dăruiesc', 'mana', 24, 80, (o) => {
    const p = alege(PIELE, o.v | 0);
    const m = alege(HAINE, (o.v | 0) + 2);
    const mana = `<path d="M-50 -18 L-38 -28 L-30 -14 L-42 -6Z" fill="${m}"/><path d="M0 -6 Q-20 -2 -36 -14 Q-44 -22 -42 -30 Q-36 -28 -28 -28 Q-14 -26 0 -26Z" fill="${p}"/><g fill="${p}"><ellipse cx="-34" cy="-30" rx="5" ry="3.4"/><ellipse cx="-24" cy="-29" rx="5" ry="3.4"/><ellipse cx="-14" cy="-28" rx="5" ry="3.4"/><ellipse cx="-5" cy="-27.5" rx="5" ry="3.4"/></g>`;
    return `${um(40, 4, -2)}<circle cx="0" cy="-46" r="20" fill="#ffe2b0" opacity=".45" class="il-clipeste"/><path d="M0 -30 C-16 -38 -18 -52 -10 -56 C-4 -58 0 -52 0 -50 C0 -52 4 -58 10 -56 C18 -52 16 -38 0 -30Z" fill="#e05a6a"/>${lum(-7, -50, 3, 2, 0.6, -30)}
${mana}<g transform="scale(-1 1)">${mana}</g><path d="M0 -8 V-25" stroke="#000" stroke-width="1.4" opacity=".14"/>`;
  }),
  '🚧': P('barieră la graniță', 'jos', 45, 100, () => `${um(70, 4)}<rect x="-62" y="-60" width="14" height="60" rx="3" fill="#8d99a8"/><path d="M62 -56 V0 M54 0 H70 M56 -64 L62 -56 L68 -64" stroke="#8d99a8" stroke-width="5" fill="none" stroke-linecap="round"/>
<rect x="-56" y="-64" width="122" height="10" rx="5" fill="#fbf8f2"/><path d="${Array.from({ length: 7 }, (_, i) => `M${-44 + i * 16} -64 h8 v10 h-8z`).join('')}" fill="#d9534a"/>
<rect x="-68" y="-74" width="26" height="22" rx="4" fill="#d9534a"/><rect x="-68" y="-74" width="26" height="6" rx="3" fill="#fff" opacity=".25"/><circle cx="-55" cy="-78" r="3.6" fill="#ffd45e" class="il-clipeste"/>`),
  '📢': P('portavoce', 'mana', 20, 80, () => `${um(36, 4)}<path d="M-12 -32 L-16 -12" stroke="#4a4f5c" stroke-width="7" stroke-linecap="round"/><rect x="-36" y="-47" width="13" height="13" rx="3" fill="#4a4f5c"/>
<path d="M-24 -47 L-24 -34 L14 -18 Q22 -40 14 -62Z" fill="#e07a6a"/><path d="M-6 -54 L-6 -26" stroke="#fbf8f2" stroke-width="5"/><ellipse cx="16" cy="-40" rx="7" ry="22" fill="#c9534a"/><ellipse cx="17" cy="-40" rx="4.5" ry="17" fill="#7a3a33"/>
<path d="M30 -54 q8 14 0 28 M38 -62 q12 22 0 44" stroke="#f2c46d" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  '⭕': P('cerc de stâlpi (sanctuarul dacic)', 'jos', 50, 60, () => {
    const st = [];
    for (let i = 0; i < 16; i++) {
      const a = (i * 2 * Math.PI) / 16 + 0.1;
      st.push([Math.cos(a) * 48, -14 + Math.sin(a) * 11, Math.sin(a)]);
    }
    st.sort((a, b) => a[1] - b[1]);
    const stalpi = st.map(([x, y, d]) => {
      const h = 20 + 7 * (d + 1);
      const c = d < 0 ? '#7a5a3e' : '#8f6a48';
      return `<rect x="${f(x - 3)}" y="${f(y - h)}" width="6" height="${f(h)}" rx="1.5" fill="${c}"/><rect x="${f(x - 3)}" y="${f(y - h)}" width="6" height="3" rx="1.5" fill="#b08660"/>`;
    }).join('');
    return `<ellipse cx="0" cy="-12" rx="60" ry="14" fill="#8fb377"/><ellipse cx="0" cy="-14" rx="49" ry="11" fill="none" stroke="#d6cdbb" stroke-width="3.4"/>${stalpi}`;
  }),
  '🥇': P('cloșca cu puii de aur', 'jos', 30, 80, () => {
    const pui = (x, s) => `<g transform="translate(${x} -16) scale(${s})"><ellipse cx="0" cy="-8" rx="8" ry="7" fill="#e8b84a"/><circle cx="6" cy="-15" r="5" fill="#f2c84b"/><path d="M10 -15 l4 1 l-4 2z" fill="#c7922e"/><circle cx="7" cy="-16" r="1.2" fill="#a8423a"/></g>`;
    return `${um(56, 5)}<ellipse cx="0" cy="-8" rx="56" ry="10" fill="#c7922e"/><ellipse cx="0" cy="-11" rx="52" ry="8" fill="#e8b84a"/><ellipse cx="0" cy="-11" rx="40" ry="5" fill="none" stroke="#f6d77a" stroke-width="1.6"/>
<path d="M-24 -38 L-38 -60 L-22 -50 Z" fill="#c7922e"/><ellipse cx="-4" cy="-34" rx="23" ry="17" fill="#e8b84a"/><path d="M-18 -36 Q-4 -24 12 -34" stroke="#c7922e" stroke-width="2.4" fill="none"/><path d="M10 -40 Q14 -50 14 -54" stroke="#e8b84a" stroke-width="10" stroke-linecap="round"/><circle cx="15" cy="-56" r="8.5" fill="#f2c84b"/>
<path d="M22 -57 l7 2 l-7 3z" fill="#c7922e"/><path d="M10 -63 q2 -5 5 -2 q2 -4 5 0 q1 3 -2 4z" fill="#c9534a"/><circle cx="17" cy="-57" r="1.8" fill="#a8423a"/><g fill="#c9534a"><circle cx="-12" cy="-30" r="2"/><circle cx="-2" cy="-26" r="2"/><circle cx="4" cy="-36" r="2"/></g>${lum(-10, -42, 8, 4, 0.45, -15)}
${pui(-38, 1)}${pui(30, 0.9)}${pui(44, 0.8)}<g fill="#fff" class="il-clipeste"><path d="M-30 -60 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z"/><path d="M40 -46 l1.4 4 l4 1.4 l-4 1.4 l-1.4 4 l-1.4 -4 l-4 -1.4 l4 -1.4z"/></g>`;
  }),
  '🏚️': P('ruinele unei cetăți vechi', 'jos', 90, 100, () => `${um(72, 4)}<path d="M-70 0 Q-60 -10 -30 -10 H40 Q64 -10 72 0Z" fill="#cdbf9e"/><path d="M-60 -10 V-46 H-44 V-56 H-30 V-40 H-14 V-50 H2 V-30 H18 V-10Z" fill="#e3d3b0"/>
<path d="M-60 -22 H18 M-60 -34 H-30 M-14 -40 H2 M-52 -22 V-34 M-36 -10 V-22 M-20 -22 V-34 M-4 -10 V-22 M10 -22 V-30 M-40 -46 V-56" stroke="#c4b18c" stroke-width="2" fill="none"/>
<rect x="28" y="-84" width="15" height="74" fill="#efe6d2"/><path d="M32 -82 V-12 M37 -82 V-12" stroke="#d6cbb2" stroke-width="1.6"/><rect x="24" y="-90" width="23" height="7" rx="2" fill="#e3d8c0"/><rect x="25" y="-14" width="21" height="5" fill="#d6cbb2"/>
<path d="M52 -10 V-42 L56 -46 L59 -40 L63 -45 L65 -40 V-10Z" fill="#efe6d2"/><path d="M56 -40 V-12" stroke="#d6cbb2" stroke-width="1.6"/><rect x="-48" y="-12" width="26" height="12" rx="5" fill="#e3d8c0"/><ellipse cx="-22" cy="-6" rx="3" ry="6" fill="#d6cbb2"/>
<path d="M-66 -2 l2 -8 l2 8 M-62 -2 l3 -6 M8 -10 l2 -7 l2 7 M66 -2 l-2 -7 l-2 7" stroke="#6f9e5a" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  '👁️': P('tăbliță cu hieroglife', 'jos', 50, 100, () => `${um(44, 4)}<path d="M-40 0 V-80 Q-40 -96 -24 -96 H24 Q40 -96 40 -80 V0Z" fill="#e3c48c"/><path d="M14 -96 H24 Q40 -96 40 -80 V0 H14Z" fill="#000" opacity=".07"/><path d="M-13 -88 V-8 M13 -88 V-8" stroke="#c9a86a" stroke-width="2"/>
<path d="M-32 -64 Q-30 -76 -22 -76 Q-18 -80 -16 -78 L-12 -77 L-16 -75 Q-16 -66 -24 -62Z" fill="#3f6fa8"/><path d="M-24 -62 V-56 M-20 -63 V-56" stroke="#3f6fa8" stroke-width="1.8"/>
<path d="M-34 -40 l4 -4 l4 4 l4 -4 l4 4 l4 -4 M-34 -30 l4 -4 l4 4 l4 -4 l4 4 l4 -4" stroke="#3f6fa8" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
<path d="M-10 -70 Q0 -80 10 -70 Q0 -62 -10 -70Z" fill="#fbf3e2" stroke="#8a5a34" stroke-width="2"/><circle cx="0" cy="-70" r="3" fill="#2a1a10"/>
<path d="M-7 -46 Q0 -54 7 -46 V-34 H-7Z" fill="#c9534a"/><path d="M-9 -34 H9" stroke="#8a5a34" stroke-width="2"/>
<path d="M20 -80 v12 h12" stroke="#8a5a34" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 -36 Q25 -48 32 -36Z" fill="#c9534a"/><path d="M25 -60 v-14 M21 -68 l4 -6 l4 6" stroke="#4f8a5e" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  '🫒': P('cunună de măslin', 'mana', 22, 80, () => `${um(32, 4)}<path d="M-6 -12 A28 28 0 1 1 6 -12" stroke="#7c6a3a" stroke-width="2.2" fill="none"/>${frunzeArc(0, -40, 28, 100, 262, 13, 9, 3.4, ['#7a9a52', '#9db07a'])}${frunzeArc(0, -40, 28, 80, -82, 13, 9, 3.4, ['#7a9a52', '#9db07a'])}<g fill="#5a3a5a"><circle cx="-26" cy="-26" r="2.6"/><circle cx="25" cy="-50" r="2.6"/><circle cx="20" cy="-22" r="2.4"/></g>`),
  '💵': P('bani de hârtie', 'mana', 14, 60, () => `${um(40, 4)}<rect x="-42" y="-40" width="84" height="34" rx="3" fill="#8fb57a" transform="rotate(-8 0 -22)"/><rect x="-42" y="-34" width="84" height="34" rx="3" fill="#b5d39a"/><rect x="-37" y="-29" width="74" height="24" rx="2" fill="none" stroke="#7fa86a" stroke-width="2"/>
<circle cx="0" cy="-17" r="9" fill="#d6e8c4" stroke="#7fa86a" stroke-width="2"/><path d="${zimtat(0, -17, 5, 2.6, 6)}" fill="#7fa86a"/><circle cx="-27" cy="-17" r="3" fill="#7fa86a"/><circle cx="27" cy="-17" r="3" fill="#7fa86a"/>`),
  '🔤': P('litere de tipar din metal', 'jos', 22, 60, () => {
    const semne = ['<circle cx="0" cy="0" r="2.4"/>', '<rect x="-1.2" y="-3" width="2.4" height="6"/>', '<path d="M-3 2 L0 -3 L3 2Z"/>', '<rect x="-3" y="-1.2" width="6" height="2.4"/>', '<path d="M-3 -2 Q0 4 3 -2" stroke="#3b3f4a" stroke-width="1.6" fill="none"/>', '<circle cx="0" cy="0" r="2.6" fill="none" stroke="#3b3f4a" stroke-width="1.6"/>'];
    let b = '';
    for (let i = 0; i < 6; i++) {
      const x = -46 + i * 15;
      b += `<path d="M${x} -42 l4 -5 h12 l-4 5z" fill="#c4ccd6"/><rect x="${x}" y="-42" width="12" height="18" fill="#9aa4b2"/><path d="M${x + 12} -42 l4 -5 v18 l-4 5z" fill="#7d8896"/><g transform="translate(${x + 8} -44.5) scale(1 .5)" fill="#3b3f4a">${semne[i]}</g>`;
    }
    return `${um(56, 4)}<rect x="-56" y="-26" width="112" height="24" rx="3" fill="#a36a3d"/><rect x="-56" y="-26" width="112" height="6" rx="3" fill="#c48a56"/>${b}`;
  }),
  '⛓️': P('lanț de fier', 'jos', 30, 60, () => {
    let z = '';
    const n = 13;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = -52 + 104 * t;
      const y = -46 + 110 * t * (1 - t);
      const ang = (Math.atan2(110 * (1 - 2 * t), 104) * 180) / Math.PI;
      z += i % 2
        ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6" ry="1.8" fill="#5a6070" transform="rotate(${f(ang)} ${f(x)} ${f(y)})"/>`
        : `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6" ry="4" fill="none" stroke="#6b7280" stroke-width="2.8" transform="rotate(${f(ang)} ${f(x)} ${f(y)})"/>`;
    }
    return `${um(60, 4)}<rect x="-62" y="-56" width="10" height="56" rx="3" fill="#8a6446"/><rect x="52" y="-56" width="10" height="56" rx="3" fill="#8a6446"/><rect x="-62" y="-56" width="10" height="5" rx="2" fill="#a8805c"/><rect x="52" y="-56" width="10" height="5" rx="2" fill="#a8805c"/>${z}`;
  }),
  '🪧': P('pancartă', 'mana', 50, 100, () => `${um(20, 3)}<rect x="-3" y="-60" width="6" height="60" rx="2" fill="#a36a3d"/><rect x="-36" y="-100" width="72" height="46" rx="3" fill="#fbf3e2"/><path d="M14 -100 H33 Q36 -100 36 -97 V-57 Q36 -54 33 -54 H14Z" fill="#000" opacity=".06"/>
<path d="M0 -64 C-18 -74 -20 -88 -10 -92 C-4 -94 0 -88 0 -86 C0 -88 4 -94 10 -92 C20 -88 18 -74 0 -64Z" fill="#d9534a"/>${lum(-8, -86, 3, 2, 0.6, -30)}<path d="M-30 -96 l8 0 M22 -60 l8 0" stroke="#f2c46d" stroke-width="5" opacity=".8"/>`),
  '💺': P('scaun de autobuz', 'jos', 55, 100, () => `${um(38, 4)}<path d="M-18 -30 L-22 -2 M18 -30 L22 -2" stroke="#8d99a8" stroke-width="5" stroke-linecap="round"/><path d="M-26 -2 H-16 M16 -2 H26" stroke="#6b7280" stroke-width="4" stroke-linecap="round"/>
<path d="M-24 -100 V-108 H16 V-100" stroke="#c9d1db" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30 -40 L-34 -92 Q-34 -100 -26 -100 H18 Q26 -100 26 -92 L28 -40Z" fill="#5f86c9"/><path d="M6 -100 H18 Q26 -100 26 -92 L28 -40 H8Z" fill="#000" opacity=".1"/>
<rect x="-31" y="-98" width="54" height="13" rx="4" fill="#e9eef4"/><g fill="#8aa6e0"><circle cx="-18" cy="-70" r="2"/><circle cx="-4" cy="-62" r="2"/><circle cx="10" cy="-72" r="2"/><circle cx="-16" cy="-52" r="2"/><circle cx="12" cy="-54" r="2"/></g><rect x="-34" y="-42" width="64" height="14" rx="6" fill="#4f6fa8"/>`),
  '🏅': P('medalie', 'mana', 22, 100, () => `${um(24, 3)}<path d="M-26 -100 L-12 -100 L4 -54 L-10 -54Z" fill="#5f86c9"/><path d="M26 -100 L12 -100 L-4 -54 L10 -54Z" fill="#d9534a"/><circle cx="0" cy="-32" r="26" fill="#c7922e"/><circle cx="0" cy="-34" r="25" fill="#e8b84a"/>
<circle cx="0" cy="-34" r="18" fill="#f2c84b" stroke="#c7922e" stroke-width="2"/><path d="${stea5(0, -34, 10)}" fill="#c7922e"/>${lum(-12, -46, 5, 3, 0.5, -30)}`),
  '🩶': P('fag cu scoarța netedă și cenușie', 'jos', 160, 160, () => `${um(46, 6)}<path d="M-18 0 Q-10 -8 -10 -26 L10 -26 Q10 -8 18 0Z" fill="#9a9c99"/><path d="M-10 -22 L-7 -112 L7 -112 L10 -22Z" fill="#a9aba7"/><path d="M2 -110 L7 -112 L10 -22 L4 -22Z" fill="#000" opacity=".1"/>
<path d="M-5 -26 L-4 -106" stroke="#c9cbc6" stroke-width="3"/><path d="M1 -48 q3 -2 5 0 M-5 -74 q3 -2 5 0 M2 -92 q2 -1.4 4 0" stroke="#6f716d" stroke-width="1.6" fill="none"/><path d="M-4 -98 L-22 -118 M4 -102 L22 -124" stroke="#a9aba7" stroke-width="5" stroke-linecap="round"/>
<g class="il-leagana"><g fill="#6fae5a"><circle cx="0" cy="-128" r="32"/><circle cx="-30" cy="-112" r="22"/><circle cx="30" cy="-112" r="22"/><circle cx="-18" cy="-144" r="20"/><circle cx="18" cy="-146" r="20"/></g><path d="M10 -100 Q38 -96 50 -112 Q46 -128 30 -132 Q20 -112 10 -100Z" fill="#5d9e4e"/><g fill="#8ec46f"><circle cx="-14" cy="-140" r="6"/><circle cx="-34" cy="-118" r="4.4"/><circle cx="6" cy="-150" r="4"/></g></g>`),
  '🛖': P('colibă din lemn cu acoperiș de paie', 'jos', 100, 104, () => `${um(56, 5)}<path d="M-40 0 V-46 Q0 -54 40 -46 V0Z" fill="#a36a3d"/><path d="M-30 -48 V0 M-20 -49 V0 M-10 -50 V0 M10 -50 V0 M20 -49 V0 M30 -48 V0" stroke="#8a5a34" stroke-width="2"/><path d="M14 -50 Q30 -49 40 -46 V0 H14Z" fill="#000" opacity=".12"/>
<path d="M-9 0 V-28 Q0 -36 9 -28 V0Z" fill="#5b3a23"/><path d="M-58 -40 Q0 -56 58 -40 L4 -102 Q0 -106 -4 -102Z" fill="#d9b46a"/><path d="M0 -102 L4 -102 L58 -40 Q34 -48 16 -50Z" fill="#000" opacity=".1"/>
<path d="M-2 -98 L-40 -44 M0 -98 L-18 -50 M2 -98 L18 -50 M4 -98 L40 -44" stroke="#b8914a" stroke-width="2" fill="none"/><path d="M-58 -40 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l4 4" stroke="#c9a35a" stroke-width="2.4" fill="none"/>`),
  '🏜️': P('dune de nisip', 'jos', 50, 60, () => `<path d="M-92 0 Q-60 -52 -20 -42 Q10 -34 44 -6 L50 0Z" fill="#e8c88a"/><path d="M-20 -42 Q10 -34 44 -6 L50 0 H8 Q4 -24 -20 -42Z" fill="#d9b06e"/>
<path d="M-40 0 Q0 -38 40 -32 Q70 -28 92 0Z" fill="#f2d79e"/><path d="M40 -32 Q70 -28 92 0 H52 Q56 -18 40 -32Z" fill="#dfbc7c"/><path d="M-60 -26 q10 -4 20 -2 M-24 -14 q12 -6 24 -4 M6 -20 q10 -4 20 -2" stroke="#d9b06e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M-74 0 l-2 -8 M-72 0 l1 -10 M-70 0 l4 -7 M66 0 l-3 -7 M68 0 l0 -10 M70 0 l3 -8" stroke="#7a9a52" stroke-width="2" stroke-linecap="round"/>`),
  '🗑️': P('coș de gunoi', 'jos', 40, 100, () => `${um(32, 4)}<path d="M-28 -78 H28 L23 -4 Q22 0 18 0 H-18 Q-22 0 -23 -4Z" fill="#8d99a8"/><path d="M6 -78 H28 L23 -4 Q22 0 18 0 H4Z" fill="#000" opacity=".1"/><path d="M-14 -72 L-12 -6 M0 -72 V-6 M14 -72 L12 -6" stroke="#7a8594" stroke-width="2.4"/>
<path d="M-30 -78 Q-20 -72 -10 -78 Q0 -72 10 -78 Q20 -72 30 -78 V-84 H-30Z" fill="#4f8a5e"/><rect x="-32" y="-90" width="64" height="8" rx="4" fill="#a9b3bf"/>${lum(-20, -50, 2.4, 18, 0.35)}`),
  '💗': P('garofița Pietrei Craiului', 'jos', 30, 100, () => {
    const fl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${zimtat(0, 0, 14, 11, 20)}" fill="#d96aa6"/><circle r="7.5" fill="#a83a7a"/><circle r="3" fill="#f6d0e4"/>${lum(-6, -6, 3, 2, 0.4, -30)}</g>`;
    return `${um(34, 4)}<path d="M0 0 Q-6 -30 -18 -60 M0 0 Q4 -40 6 -76 M0 0 Q12 -26 24 -56" stroke="#6f9466" stroke-width="2.4" fill="none"/><path d="M-4 0 Q-24 -8 -34 -22 M-2 0 Q-14 -12 -20 -26 M2 0 Q16 -10 30 -20 M4 0 Q22 -4 38 -10 M0 0 Q-2 -14 -6 -24" stroke="#8aa58a" stroke-width="2" fill="none" stroke-linecap="round"/>
${fl(-18, -60, 1)}${fl(6, -76, 1.1)}${fl(24, -56, 0.9)}<ellipse cx="-30" cy="-40" rx="3" ry="5" fill="#d96aa6" transform="rotate(-30 -30 -40)"/>`;
  }),
  '☸️': P('floare de lotus pe apă', 'jos', 30, 70, () => {
    const pet = (rot, c, s = 1) => `<path d="M0 0 Q-9 -16 0 -34 Q9 -16 0 0Z" fill="${c}" transform="translate(0 -16) rotate(${rot}) scale(${s})"/>`;
    return `<ellipse cx="0" cy="-12" rx="60" ry="12" fill="#6fb3d9"/><path d="M-46 -8 q10 -3 20 0 M24 -6 q10 -3 20 0" stroke="#d8f0fb" stroke-width="1.6" fill="none"/><path d="M-36 -10 m-18 0 a18 6 0 1 0 36 0 a18 6 0 1 0 -36 0" fill="#6fae5a"/><path d="M-36 -10 L-22 -15 L-20 -11Z" fill="#6fb3d9"/><ellipse cx="38" cy="-9" rx="15" ry="5" fill="#5d9e4e"/>
${pet(-70, '#f3c2d2', 0.8)}${pet(70, '#f3c2d2', 0.8)}${pet(-40, '#f3b6c8')}${pet(40, '#f3b6c8')}${pet(-18, '#e98bb0')}${pet(18, '#e98bb0')}${pet(0, '#f09ab8')}<ellipse cx="0" cy="-18" rx="7" ry="3" fill="#f2c46d"/>`;
  }),

  // ------------------------------------------------------------------ steaguri pe catarg
  '🇪🇺': P('steagul Uniunii Europene', 'jos', 120, 130, steag(['#3553a8'], 'o', `<path d="${steleUE}" fill="#f2c84b"/>`)),
  '🇫🇷': P('steagul Franței', 'jos', 120, 130, steag(['#3a5ba8', '#f6f4ef', '#d9534a'], 'v')),
  '🇧🇴': P('steagul Boliviei', 'jos', 120, 130, steag(['#d6453d', '#f2c84b', '#2e8b57'], 'o')),
  '🇺🇳': P('steagul ONU', 'jos', 120, 130, steag(['#6fa8dc'], 'o', `<g fill="none" stroke="#fff" stroke-width="1.5"><circle cx="35" cy="-96" r="8"/><ellipse cx="35" cy="-96" rx="3.4" ry="8"/><path d="M27 -96 H43"/></g>${frunzeArc(35, -96, 12.5, 105, 250, 6, 2.6, 1.2, ['#fff'])}${frunzeArc(35, -96, 12.5, 75, -70, 6, 2.6, 1.2, ['#fff'])}`)),
  '🇮🇳': P('steagul Indiei', 'jos', 120, 130, steag(['#f29a3a', '#f6f4ef', '#2e8b45'], 'o', `<circle cx="35" cy="-96" r="5.6" fill="none" stroke="#2f3f8f" stroke-width="1.3"/><path d="${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M35 -96 L${f(35 + Math.cos(a) * 5.4)} ${f(-96 + Math.sin(a) * 5.4)}`; }).join('')}" stroke="#2f3f8f" stroke-width=".7"/><circle cx="35" cy="-96" r="1.2" fill="#2f3f8f"/>`)),
});

// Numerele lungi (din calcule) se rotunjesc la o zecimală, ca SVG-ul să rămână mic.
const curata = (svg) => svg.replace(/-?\d+\.\d{4,}/g, (n) => String(f(+n)));
for (const p of Object.values(piese)) {
  const d = p.desen;
  p.desen = (o) => curata(d(o));
  if (p.cap) { const c = p.cap; p.cap = (o) => curata(c(o)); }
}

export default piese;

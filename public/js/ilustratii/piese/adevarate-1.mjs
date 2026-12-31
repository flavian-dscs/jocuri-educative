// 🛡️🏛️🌊 Piesele poveștilor adevărate (partea 1): istorie, geografie, natură, credințe și „cum funcționează”.
// Clădiri (templu antic, cetate, biserică de lemn, moschee, sinagogă, școală, bloc, fabrică), peisaje (munți, vulcan,
// insulă, val), oameni (ostaș, meșter, cercetător), animale (cămile, bou), insecte și lucruri mici (scut, magnet, laptop).
// Stilul mostrei „Ursulețul care număra stelele” (desen.mjs): forme plate și rotunde, umbră ca a doua formă mai închisă,
// lumină ca pată albă mică. Baza în (0,0), totul în sus. Fără arme ridicate, fără simboluri religioase, fără text.
import { ochi, gura, obraji, umbra, uid, alege, CULORI } from '../baza.mjs';
import OAMENI from './oameni.mjs';

// ---------------------------------------------------------------- ajutoare mici
const f = (n) => Math.round(n * 10) / 10;
const OP = (o) => ` opacity="${o}"`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const fl = (c) => (c ? ` fill="${c}"` : '');
const E = (cx, cy, rx, ry, c, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${fl(c)}${x}/>`;
const C = (cx, cy, r, c, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}"${fl(c)}${x}/>`;
const R = (x, y, w, h, rx, c, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}${fl(c)}${e}/>`;
const P = (d, c, x = '') => `<path d="${d}"${fl(c)}${x}/>`;
const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const ROT = (a, x, y) => ` transform="rotate(${a} ${x} ${y})"`;
const lum = (x, y, rx, ry, op = 0.45, rot = 0) => E(x, y, rx, ry, '#fff', OP(op) + (rot ? ROT(rot, x, y) : ''));
const umb = (d, op = 0.14) => P(d, '#000', OP(op));
/** Cel mult o zecimală la coordonate (ajutoarele din baza.mjs lasă uneori mai multe); opacitatea și scara rămân neatinse. */
const curat = (s) => s.replace(/(opacity="[^"]*"|scale\([^)]*\))|(-?\d+\.\d{2,})/g, (m, pastrat) => pastrat || String(f(+m)));
function amesteca(a, b, t) {
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const c = (s) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t);
  return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
}
const inchis = (c, t = 0.22) => amesteca(c, '#2a1a10', t);
const deschis = (c, t = 0.35) => amesteca(c, '#ffffff', t);
const stare = (o) => (o.poza === 'doarme' ? 'inchisi' : o.ochi || 'deschisi');
/** Piesa mică desenată mare (H unități) și micșorată la h. */
const mic = (h, H, s) => G(`scale(${f((h / H) * 100) / 100})`, s);

// ================================================================ OAMENII
// Capul (fața, părul, pielea) vine din oameni.mjs, ca să fie aceiași oameni din aceeași carte; trupul și hainele sunt ale noastre.
const GA = { n: -100, hip: -56, u: 20, t: 17, lw: 10, aw: 8, hem: -38, cy: -122.3, k: 0.63 };
const PIELE = CULORI.piele;
/** Desparte capul în ce stă în spatele trupului (părul lung, cocul) și restul (fața). */
function imparteCap(svg) {
  const i = svg.search(/<circle cx="-3[48]" cy="5" r="7\.5"|<ellipse cx="0" cy="0"/);
  return i > 0 ? { spate: svg.slice(0, i), fata: svg.slice(i) } : { spate: '', fata: svg };
}
const pieleDin = (svg) => (svg.match(/<ellipse cx="0" cy="0" rx="[\d.]+" ry="[\d.]+" fill="(#[0-9a-fA-F]{6})"/) || [])[1] || PIELE[1];

/**
 * Un om în picioare, cu hainele lui. desc(v, o) → { baza (emoji din oameni.mjs, pentru cap), sus, jos, pantofi,
 * fel: 'lung' | 'tunica' | 'palton', guler, maneca, picioare ('piele' = picioare goale), jambiere, peste(G), brat: 'jos' | 'tine' | 'ridica',
 * inMana, capPeste (în coordonatele capului, raza 40), capSub (sub față, de ex. părul creț din spate) }.
 */
function omAdev(nume, desc, h = 150, extra = {}) {
  const capDe = (c, o) => OAMENI[c.baza].cap({ ...o, v: c.vb ?? (o.v | 0) });
  return {
    nume, tip: 'personaj', h,
    desen: (o = {}) => {
      const v = o.v | 0;
      const c = desc(v, o);
      if (c.fata && !o.fata) o = { ...o, fata: c.fata };
      if (o.poza === 'doarme') return OAMENI[c.baza].desen({ ...o, v: c.vb ?? v });
      const capSvg = capDe(c, o);
      const hd = imparteCap(capSvg);
      const p = pieleDin(capSvg);
      const { n, hip, u, t, lw, aw, hem, cy, k } = GA;
      const merge = o.poza === 'merge';
      let s = G(`translate(0 ${cy}) scale(${k})`, (c.capSub || '') + hd.spate);
      const pic = merge ? [[-5, hip, -19, -5], [5, hip, 21, -4]] : [[-6.2, hip, -7.2, -4], [6.2, hip, 7.2, -4]];
      const culPic = c.picioare === 'piele' ? p : c.picioare || c.jos;
      for (const [x1, y1, x2, y2] of pic) {
        s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${culPic}" stroke-width="${lw}"/>`;
        if (c.jambiere) s += `<path d="M${f(x1 + (x2 - x1) * 0.55)} ${f(y1 + (y2 - y1) * 0.55)} L${x2} ${y2}" stroke="${c.jambiere}" stroke-width="${lw + 0.6}"/>`;
        s += E(f(x2 + (x2 < 0 ? -1.5 : 2)), f(y2 + 0.5), 9, 5.2, c.pantofi || '#5b3a23');
        if (c.picioare === 'piele') s += L(`M${f(x2 - 4)} ${f(y2 - 4)} l8 2`, c.pantofi || '#8a5a34', 2.2);
      }
      const lung = c.fel === 'tunica' ? 1 : c.fel === 'palton' ? 2 : 0;
      const jl = lung === 1 ? hem : lung === 2 ? hem + 6 : hip + 3;
      const lj = lung ? u + (lung === 2 ? 5 : 8) : t;
      s += P(`M${-u + 5} ${n} Q${-u} ${n} ${-u - 0.5} ${n + 8} L${-lj} ${jl} Q0 ${jl + 4} ${lj} ${jl} L${u + 0.5} ${n + 8} Q${u} ${n} ${u - 5} ${n}Z`, c.sus);
      s += umb(`M2 ${n} L${u - 5} ${n} Q${u} ${n} ${u + 0.5} ${n + 8} L${lj} ${jl} Q${lj / 2} ${jl + 3} 2 ${jl + 4}Z`, 0.1);
      if (c.guler !== false) s += P(`M-7 ${n - 0.5} q7 7 14 0Z`, c.guler || deschis(c.sus, 0.6));
      if (c.peste) s += c.peste(GA);
      const bx = u - 2.5;
      const by = n + 5;
      let bS = [[-bx, by], [-u - 5, hip]];
      let bD = [[bx, by], [u + 5, hip]];
      if (merge) { bS = [[-bx, by], [-u - 7, hip - 6]]; bD = [[bx, by], [u + 9, hip - 7]]; }
      if (c.brat === 'tine') bD = [[bx, by], [u + 4, hip - 10]];
      if (c.brat === 'ridica') { bS = [[-bx, by], [-u - 9, n + 24], [-u - 17, n + 6]]; bD = [[bx, by], [u + 9, n + 24], [u + 17, n + 6]]; }
      for (const b of [bS, bD]) {
        const d = 'M' + b.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L');
        s += `<path d="${d}" stroke="${c.maneca || c.sus}" stroke-width="${aw}" fill="none"/>`;
        const [hx, hy] = b[b.length - 1];
        s += C(f(hx), f(hy), 5.1, p);
      }
      if (c.inMana) s += G(`translate(${f(bD[bD.length - 1][0])} ${f(bD[bD.length - 1][1])})`, c.inMana);
      s += G(`translate(0 ${cy}) scale(${k})`, hd.fata + (c.capPeste || ''));
      return `${umbra(merge ? 26 : 22, 4.5)}<g class="il-respira"><g stroke-linecap="round" stroke-linejoin="round">${curat(s)}</g></g>`;
    },
    cap: (o = {}) => { const c = desc(o.v | 0, o); if (c.fata && !o.fata) o = { ...o, fata: c.fata }; const hd = imparteCap(capDe(c, o)); return curat(hd.spate + (c.capSub || '') + hd.fata + (c.capPeste || '')); },
    ...extra,
  };
}

// ---------------------------------------------------------------- pălării și lucruri în mână
/** Casca ostașului (rotundă, cu creastă), în coordonatele capului. */
const cascaOstas = `<path d="M-44 -16 C-46 -72 46 -72 44 -16Z" fill="#6f7b5e"/><path d="M-4 -66 Q0 -74 4 -66 L5 -18 L-5 -18Z" fill="#5d6850"/>
<path d="M-56 -14 Q0 -30 56 -14 Q0 -4 -56 -14Z" fill="#5d6850"/>${lum(-20, -46, 9, 5, 0.3, -30)}`;
/** Casca de speolog, cu lanterna aprinsă în frunte. */
const cascaSpeo = `<path d="M-42 -14 C-44 -66 44 -66 42 -14Z" fill="#f0a36b"/><path d="M-50 -12 Q0 -26 50 -12 Q0 -4 -50 -12Z" fill="#d9864f"/>
<circle cx="0" cy="-34" r="22" fill="url(#il-halou)"/><rect x="-9" y="-44" width="18" height="15" rx="5" fill="#8c96a3"/><circle cx="0" cy="-36.5" r="5.5" fill="#fff6c2" class="il-licar"/>${lum(-24, -40, 7, 4, 0.35, -30)}`;
const sapcaMester = `<path d="M-40 -14 C-42 -52 40 -52 40 -14Z" fill="#6b5a48"/><path d="M14 -16 Q44 -20 54 -10 Q38 -6 12 -10Z" fill="#54463a"/><path d="M-40 -14 Q0 -22 40 -14" stroke="#54463a" stroke-width="3" fill="none"/>`;
const caciulaBlana = (c) => `<path d="M-38 -16 C-40 -64 40 -64 38 -16Z" fill="${c}"/><rect x="-42" y="-24" width="84" height="14" rx="7" fill="${inchis(c, 0.18)}"/><g fill="${deschis(c, 0.2)}" opacity=".5"><circle cx="-16" cy="-44" r="4"/><circle cx="6" cy="-50" r="4"/><circle cx="20" cy="-38" r="4"/></g>`;
const ciocan = `<rect x="-1.8" y="-6" width="3.6" height="24" rx="1.6" fill="#c48a56"/><rect x="-8" y="15" width="16" height="7.5" rx="2" fill="#8c96a3"/><rect x="-8" y="15" width="16" height="2.4" rx="1" fill="#fff" opacity=".35"/>`;
const lanterna = `<path d="M5 1 L34 -10 Q42 10 34 28 L5 7Z" fill="#fff3b0" opacity=".22"/><rect x="-4" y="-3" width="9" height="14" rx="2.5" fill="#5f6f8f" transform="rotate(-70 0 4)"/><circle cx="5" cy="4" r="3.8" fill="#fff6c2" class="il-licar"/>`;
const sacosa = `<path d="M-4 3 L-7 10 M4 3 L7 10" stroke="#6b4a32" stroke-width="1.8"/><rect x="-10" y="9" width="20" height="17" rx="4" fill="#c9634f"/><path d="M-10 15 h20" stroke="#fff" stroke-width="1.4" opacity=".4"/>`;
/** Părul creț (bucle), în coordonatele capului: în spate și deasupra frunții. */
const bucle = (c) => {
  let s = '';
  const pts = [[-40, -4], [-44, -20], [-38, -36], [-26, -46], [-10, -52], [8, -52], [24, -47], [37, -36], [43, -20], [40, -4]];
  for (const [x, y] of pts) s += C(x, y, 11, c);
  return s;
};
const bucleFata = (c) => `${C(-22, -36, 10, c)}${C(-6, -42, 11, c)}${C(12, -42, 11, c)}${C(27, -33, 10, c)}<g fill="#fff" opacity=".18">${C(-8, -46, 3)}${C(12, -46, 3)}</g>`;
/** Hainele de ostaș: centura, nasturii, buzunarele. */
const echipOstas = (G2) => `<rect x="${-G2.u - 4}" y="${G2.hip - 3}" width="${G2.u * 2 + 8}" height="6" rx="2" fill="#6b4a32"/><rect x="-3.5" y="${G2.hip - 3}" width="7" height="6" rx="1.5" fill="#d9a44a"/>
<g fill="#d9b25a">${C(-5, G2.n + 10, 1.7)}${C(5, G2.n + 10, 1.7)}${C(-5, G2.n + 22, 1.7)}${C(5, G2.n + 22, 1.7)}${C(-5, G2.n + 34, 1.7)}${C(5, G2.n + 34, 1.7)}</g>
<rect x="-17" y="${G2.n + 12}" width="9" height="7" rx="1.5" fill="#000" opacity=".12"/><rect x="8" y="${G2.n + 12}" width="9" height="7" rx="1.5" fill="#000" opacity=".12"/>`;
const sortPiele = (G2) => `<path d="M-13 ${G2.n + 8} L13 ${G2.n + 8} L16 ${G2.hem + 4} Q0 ${G2.hem + 8} -16 ${G2.hem + 4}Z" fill="#a36a3d"/><path d="M-9 ${G2.n + 1} L-8 ${G2.n + 9} M9 ${G2.n + 1} L8 ${G2.n + 9}" stroke="#7c4e2b" stroke-width="2.4"/><rect x="-7" y="${G2.n + 22}" width="14" height="9" rx="2" fill="#7c4e2b"/>`;
const halat = (acc) => (G2) => `<path d="M-2 ${G2.n} L0 ${G2.hem + 9} L2 ${G2.n}Z" fill="${acc}"/><path d="M0 ${G2.n + 2} V${G2.hem + 9}" stroke="#d6d0c4" stroke-width="1.4"/>
<rect x="-17" y="${G2.hip - 4}" width="10" height="9" rx="2" fill="#e4ded2"/><rect x="8" y="${G2.n + 12}" width="8" height="7" rx="1.5" fill="#e4ded2"/><path d="M10 ${G2.n + 12} v-4" stroke="#5f86c9" stroke-width="2"/>`;
const centuraSfoara = (G2) => `<path d="M${-G2.u - 2} ${G2.hip - 2} Q0 ${G2.hip + 3} ${G2.u + 2} ${G2.hip - 2}" stroke="#c9a35a" stroke-width="3" fill="none"/><path d="M6 ${G2.hip} l2 10 M9 ${G2.hip - 0.5} l4 9" stroke="#c9a35a" stroke-width="2"/>`;
const tivTunica = (G2) => `<path d="M-27 ${G2.hem - 4} Q0 ${G2.hem + 1} 27 ${G2.hem - 4}" stroke="#5f86c9" stroke-width="3.4" fill="none"/>`;
const nasturiPalton = (G2) => `<g fill="#000" opacity=".25">${C(-4, G2.n + 14, 2)}${C(-4, G2.n + 28, 2)}${C(-4, G2.n + 42, 2)}</g><path d="M0 ${G2.n + 4} L-2 ${G2.hem + 9}" stroke="#000" stroke-width="1.4" opacity=".15"/>`;
const PARCRET = ['#3d2a1c', '#2f241c', '#5a3a22', '#8a3b22'];

// ---------------------------------------------------------------- omul care meditează (stă turcește)
function meditatie(o = {}) {
  const v = o.v | 0;
  if (o.poza === 'doarme') return OAMENI['👨'].desen({ ...o, v: v + 4 });
  const capSvg = OAMENI['👨'].cap({ ...o, v: v + 4, ochi: o.ochi || 'inchisi' });
  const p = pieleDin(capSvg);
  const sus = alege(['#6fa8a0', '#e8dcc6', '#8aa6e0', '#f0a36b'], v);
  const jos = alege(['#55709a', '#6b5242', '#7c9a6e', '#8a6fa8'], v >> 1);
  let s = P('M-38 -8 C-40 -22 -20 -24 0 -22 C20 -24 40 -22 38 -8Z', jos);
  s += L('M-34 -9 L14 -12', inchis(jos, 0.12), 13) + E(19, -12, 6.5, 4.5, p);
  s += L('M34 -6 L-14 -4', jos, 13) + umb('M0 -11 L34 -13 L40 -6 L34 1 L0 2Z', 0.1) + E(-19, -4, 6.5, 4.5, p);
  s += P('M-15 -66 Q-20 -66 -20 -58 L-18 -18 Q0 -14 18 -18 L20 -58 Q20 -66 15 -66Z', sus) + umb('M2 -66 L15 -66 Q20 -66 20 -58 L18 -18 Q10 -15 2 -15Z', 0.1);
  s += P('M-7 -66.5 q7 7 14 0Z', deschis(sus, 0.6));
  s += `<g stroke="${sus}" stroke-width="8" fill="none"><path d="M-17.5 -61 L-28 -38 L-28 -19"/><path d="M17.5 -61 L28 -38 L28 -19"/></g>`;
  s += C(-28, -17, 5.1, p) + C(28, -17, 5.1, p);
  s += G('translate(0 -88) scale(.63)', capSvg);
  return `${umbra(42, 5)}<g class="il-respira"><g stroke-linecap="round" stroke-linejoin="round">${curat(s)}</g></g>`;
}

// ================================================================ CĂMILELE (o cocoașă și două cocoașe)
const CAMILA = { b: '#dcae6a', u: '#b9884a', d: '#f2d9a8', copita: '#a8824e' };
const CAMILA2 = { b: '#bd8a57', u: '#946539', d: '#e6c99c', copita: '#7c5a38' };
function capCamila(o = {}, c = CAMILA) {
  const st = stare(o);
  let s = E(-25, -24, 6, 11, c.b, ROT(-35, -25, -24)) + E(25, -24, 6, 11, c.b, ROT(35, 25, -24));
  s += E(-25, -24, 3, 6, c.u, ROT(-35, -25, -24)) + E(25, -24, 3, 6, c.u, ROT(35, 25, -24));
  s += E(0, -8, 23, 28, c.b) + umb('M-23 -4 C-20 14 20 14 23 -4 C18 6 -18 6 -23 -4Z', 0.12);
  s += C(-9, -33, 7, c.u) + C(0, -37, 8, c.u) + C(9, -33, 7, c.u);
  s += E(0, 14, 20, 15, c.d) + L('M-9 9 q-3 -3 0 -6 M9 9 q3 -3 0 -6', c.u, 2.2) + lum(-9, 6, 5, 2.4, 0.35);
  s += ochi(10, -10, { stare: st, r: 5, pleoapa: c.b });
  if (st === 'deschisi') s += L('M-15 -17 l-2 -3 M-10 -18 v-4 M15 -17 l2 -3 M10 -18 v-4', '#2a1a10', 1.4);
  s += gura(21, { fata: o.fata || 'zambet', l: 5 }) + obraji(18, 4, 4);
  return s;
}
function picior4(x, y, l, w, c, rot = 0, copita = '#a8824e', genunchi = true) {
  let s = R(f(x - w / 2), y, w, l, f(w / 2), c);
  if (genunchi) s += E(x, f(y + l * 0.52), f(w * 0.62), f(w * 0.55), c);
  s += E(f(x + 1.5), f(y + l - 2), f(w * 0.85), f(w * 0.42), copita);
  return rot ? `<g${ROT(rot, x, y)}>${s}</g>` : s;
}
function camila(o = {}, doua = false) {
  const c = doua ? CAMILA2 : CAMILA;
  const p = o.poza || 'sta';
  const k = 0.82;
  const cocoase = (y) => doua
    ? P(`M-34 ${y + 6} C-32 ${y - 24} -6 ${y - 24} -4 ${y + 4}Z M4 ${y + 4} C6 ${y - 26} 32 ${y - 26} 32 ${y + 6}Z`, c.b) + L(`M-28 ${y - 12} q8 -8 18 -2 M10 ${y - 14} q8 -8 18 -2`, c.u, 3)
    : P(`M-28 ${y + 4} C-24 ${y - 36} 16 ${y - 36} 22 ${y + 2}Z`, c.b) + lum(-10, y - 20, 8, 4, 0.3, -20);
  const desaga = (y) => doua ? R(-8, y - 2, 16, 26, 3, '#c9634f') + P(`M-8 ${y + 8} h16 M-8 ${y + 16} h16`, 'none', ` stroke="#f2c46d" stroke-width="2.4"`)
    + E(-14, y + 30, 7, 9, '#8aa6e0') + E(14, y + 30, 7, 9, '#7fb38f') + L(`M-8 ${y + 24} l-4 0 M8 ${y + 24} l4 0`, '#f2c46d', 2) : '';
  if (p === 'doarme') {
    let s = L('M-48 -30 C-58 -20 -56 -8 -50 -4', c.u, 3.4) + E(-50, -3, 4, 5, c.u);
    s += E(-30, -5, 18, 6, c.u) + E(26, -5, 18, 6, c.u);
    s += cocoase(-40) + E(0, -26, 50, 22, c.b) + umb('M-50 -22 C-46 0 46 0 50 -22 C40 -8 -40 -8 -50 -22Z', 0.15) + desaga(-44);
    s += P('M32 -40 C46 -44 56 -48 62 -52 L68 -38 C58 -30 48 -22 38 -14Z', c.b);
    s += G('translate(68 -44) scale(.5)', capCamila({ ...o, ochi: 'inchisi' }, c));
    return umbra(48, 5) + G(`scale(${k}) translate(-14 0)`, `<g class="il-respira">${curat(s)}</g>`);
  }
  const m = p === 'merge';
  let s = L('M-46 -88 C-54 -76 -52 -60 -50 -50', c.u, 3.4) + E(-50, -47, 4, 6, c.u);
  s += picior4(-38, -72, 72, 10, c.u, m ? -10 : 0, c.copita) + picior4(26, -72, 72, 10, c.u, m ? 10 : 0, c.copita);
  s += cocoase(-96) + E(0, -82, 48, 22, c.b) + umb('M-48 -78 C-44 -56 44 -56 48 -78 C38 -64 -38 -64 -48 -78Z', 0.15) + desaga(-98);
  s += picior4(-26, -70, 70, 10, c.b, m ? 12 : 0, c.copita) + picior4(36, -70, 70, 10, c.b, m ? -12 : 0, c.copita);
  s += P('M30 -96 C44 -98 50 -106 52 -122 L68 -120 C66 -100 60 -82 44 -66Z', c.b) + umb('M60 -110 C60 -96 56 -84 46 -70 L44 -76 C52 -86 56 -98 56 -110Z', 0.12);
  s += G('translate(62 -130) scale(.52)', capCamila(o, c));
  return umbra(44, 5) + G(`scale(${k}) translate(-12 0)`, `<g class="il-respira">${curat(s)}</g>`);
}

// ================================================================ BOUL (bou sur românesc, cu coarne mari, blânde)
const BOU = { b: '#d9d2c7', u: '#aaa093', bot: '#cbbcb0', corn: '#f1e6cc', copita: '#5a4c42' };
function capBou(o = {}, c = BOU) {
  const st = stare(o);
  const corn = (m) => G(`scale(${m} 1)`, P('M18 -24 C32 -28 44 -36 44 -56 C50 -50 52 -34 42 -24 C36 -18 28 -16 18 -16Z', c.corn) + P('M43 -48 C44 -52 44 -54 44 -56 C49 -51 51 -43 48 -37Z', '#9a8a74'));
  let s = corn(1) + corn(-1);
  s += E(-34, -8, 13, 6, c.b, ROT(15, -34, -8)) + E(34, -8, 13, 6, c.b, ROT(-15, 34, -8));
  s += E(-34, -8, 7, 3, '#d9a7a0', ROT(15, -34, -8)) + E(34, -8, 7, 3, '#d9a7a0', ROT(-15, 34, -8));
  s += P('M-26 -18 C-28 -36 28 -36 26 -18 L23 10 C21 26 -21 26 -23 10Z', c.b) + umb('M-24 4 C-22 22 22 22 24 4 L23 12 C20 26 -20 26 -23 12Z', 0.1);
  s += C(-8, -30, 6, c.u) + C(1, -33, 6.5, c.u) + C(9, -30, 5.5, c.u) + E(-12, -8, 9, 8, c.u, OP(0.45)) + E(12, -8, 9, 8, c.u, OP(0.45));
  s += E(0, 18, 21, 13, '#8f857a') + E(-8, 16, 3.4, 4.4, '#4f4640') + E(8, 16, 3.4, 4.4, '#4f4640') + lum(-12, 11, 5, 2.4, 0.35);
  s += ochi(12, -8, { stare: st, r: 5.4, pleoapa: c.b });
  s += gura(26, { fata: o.fata || 'zambet', l: 5 }) + obraji(22, 4, 4.5);
  return s;
}
function bou(o = {}) {
  const c = BOU;
  const p = o.poza || 'sta';
  const k = 0.86;
  if (p === 'doarme') {
    let s = L('M-56 -24 C-68 -16 -68 -4 -58 -2', c.u, 4) + E(-57, -2, 6, 4, c.u);
    s += E(-28, -5, 20, 7, c.u) + E(-4, -26, 52, 24, c.b) + umb('M-56 -22 C-50 0 48 0 48 -22 C38 -8 -46 -8 -56 -22Z', 0.15);
    s += E(26, -5, 18, 7, c.b) + E(42, -5, 7, 5, c.copita);
    s += G('translate(44 -38) scale(.6)', capBou({ ...o, ochi: 'inchisi' }, c));
    return umbra(48, 5) + G(`scale(${k})`, `<g class="il-respira">${curat(s)}</g>`);
  }
  const m = p === 'merge';
  let s = L('M-56 -92 C-66 -74 -64 -54 -62 -36', c.b, 4) + E(-62, -32, 5, 9, c.u);
  s += picior4(-44, -64, 64, 14, c.u, m ? -10 : 0, c.copita, false) + picior4(18, -64, 64, 14, c.u, m ? 10 : 0, c.copita, false);
  s += E(-8, -78, 52, 28, c.b) + E(22, -96, 18, 10, c.b) + umb('M-60 -72 C-54 -46 40 -46 44 -72 C32 -56 -46 -56 -60 -72Z', 0.15);
  s += picior4(-34, -62, 62, 14, c.b, m ? 12 : 0, c.copita, false) + picior4(28, -62, 62, 14, c.b, m ? -12 : 0, c.copita, false);
  s += P('M30 -66 C32 -46 42 -40 48 -50 L50 -72Z', inchis(c.b, 0.08));
  s += G('translate(46 -92) scale(.68)', capBou(o, c));
  return umbra(48, 5) + G(`scale(${k}) translate(-4 0)`, `<g class="il-respira">${curat(s)}</g>`);
}

// ================================================================ ȚÂNȚARUL și MUSCA (mici, drăguțe)
const zborSau = (o, s, umbraR = 12) => (o.poza === 'zboara' ? `<g class="il-pluteste">${s}</g>` : umbra(umbraR, 2.4) + s);
function tantar(o = {}) {
  const p = o.poza || 'sta';
  const st = stare(o);
  const z = p === 'zboara';
  const d = p === 'doarme';
  const pic = d ? 'M-6 -10 l-8 9 M0 -10 l-2 10 M5 -10 l6 10' : z ? 'M-4 -20 l-8 14 l-4 6 M0 -20 l-2 16 l-2 6 M4 -20 l4 16 l2 6' : 'M-4 -20 l-12 4 l-6 16 M0 -20 l-2 8 l-2 12 M4 -20 l10 2 l8 18';
  const y = d ? 10 : 0;
  let s = L(pic, '#6b5848', 1.6);
  s += G(`translate(0 ${y})`, `<g opacity=".8">${E(-8, -38, 12, 4.5, '#eef6ff', ` stroke="#c8dcef"${ROT(z ? -40 : -24, -8, -38)}`)}${E(-4, -36, 10, 4, '#f6fbff', ` stroke="#c8dcef"${ROT(z ? -8 : -6, -4, -36)}`)}</g>
${E(-16, -20, 14, 5, '#b39a82', ROT(-16, -16, -20))}<path d="M-24 -20 l1 6 M-18 -22 l1 6 M-12 -23 l1 6" stroke="#7d6a58" stroke-width="2" transform="rotate(-16 -16 -20)"/>${C(-1, -24, 6.5, '#9c8672')}
${L('M15 -28 l9 4', '#6b5848', 1.6)}${L('M8 -35 q-2 -6 -6 -8 M12 -35 q2 -6 6 -8', '#6b5848', 1.2)}${G('translate(10 -28)', C(0, 0, 8.5, '#b39a82') + obraji(5, 4, 2) + ochi(3.4, -1.5, { stare: st, r: 2.5, pleoapa: '#b39a82' }) + gura(4, { fata: o.fata || 'zambet', l: 2 }))}`);
  return zborSau(o, mic(14, 44, curat(s)), 6);
}
function musca(o = {}) {
  const p = o.poza || 'sta';
  const st = stare(o);
  const z = p === 'zboara';
  const d = p === 'doarme';
  const y = d ? 6 : 0;
  const pic = d ? '' : z ? 'M-4 -8 l-3 7 M2 -8 l-1 8 M7 -8 l2 7' : 'M-6 -8 l-5 8 M0 -8 v8 M6 -8 l5 8';
  let s = pic ? L(pic, '#3a3e4e', 2) : '';
  const fata = `${C(0, 0, 9, '#4a4f63')}${E(-4.2, -1.5, 4.6, 5.4, '#c0574e')}${E(4.2, -1.5, 4.6, 5.4, '#c0574e')}${ochi(4.2, -1.5, { stare: st, r: 2.2, pleoapa: '#c0574e' })}${obraji(6, 5, 1.8)}${gura(4.6, { fata: o.fata || 'zambet', l: 2, culoare: '#f4efe6' })}${L('M-2 -8 q-2 -5 -5 -6 M2 -8 q2 -5 5 -6', '#3a3e4e', 1.2)}`;
  s += G(`translate(0 ${y})`, `<g opacity=".8">${E(-8, -24, 11, 5, '#eef6ff', ` stroke="#c8dcef"${ROT(z ? -40 : -20, -8, -24)}`)}${E(-2, -24, 10, 4.5, '#f6fbff', ` stroke="#c8dcef"${ROT(z ? -70 : -50, -2, -24)}`)}</g>
${E(-9, -13, 11, 8, '#3f6363')}${lum(-11, -17, 5, 2.2, 0.35, -10)}${C(1, -14, 7.5, '#4a4f63')}${G('translate(12 -15)', fata)}`);
  return zborSau(o, mic(12, 30, curat(s)), 6);
}

// ================================================================ CLĂDIRILE (tip obiect, loc jos)
const PIATRA = '#c9bca7';
const MARMURA = '#f3ecdc';
const MARMURA_U = '#ddd1b8';
/** Ferestruica arcuită (sus rotundă), cu colțul de jos în (x, y). */
const arc = (x, y, w, h, c = '') => P(`M${x} ${y} v${-(h - w / 2)} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}Z`, c);
/** Fereastra cu ramă și cruce de lemn (de casă). */
const geam = (x, y, w, h, rama = '#5f86c9', sticla = '#bfe0f0') => R(x - 1.5, y - 1.5, w + 3, h + 3, 1.5, rama) + R(x, y, w, h, 1, sticla) + `<path d="M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}" stroke="${rama}" stroke-width="1.6"/>` + R(x + 1.5, y + 1.5, w / 2 - 3, h / 2 - 3, 0.5, '#fff', OP(0.4));

function templuAntic() {
  let s = umbra(74, 5) + R(-70, -10, 140, 10, 2, MARMURA_U) + R(-64, -18, 128, 9, 2, '#e6dcc6') + R(-58, -25, 116, 8, 2, '#efe7d6');
  s += R(-52, -94, 104, 69, 0, '#cbbd9f') + umb('M-52 -94 h104 v10 h-104Z', 0.12);
  for (const x of [-44, -22, 0, 22, 44]) {
    s += R(x - 6, -92, 12, 67, 1, MARMURA) + R(x + 1.5, -92, 4.5, 67, 0, '#000', OP(0.08)) + `<path d="M${x - 2} -90 v63" stroke="${MARMURA_U}" stroke-width="1.2"/>`;
    s += R(x - 8.5, -97, 17, 5, 1.5, '#e6dcc6') + R(x - 8, -29, 16, 4, 1.5, '#e6dcc6');
  }
  s += R(-62, -107, 124, 11, 2, '#efe7d6') + R(-62, -100, 124, 3, 0, MARMURA_U);
  for (let x = -54; x <= 54; x += 12) s += R(x - 2, -106, 4, 5, 0.5, MARMURA_U);
  s += P('M-66 -106 L0 -134 L66 -106Z', MARMURA) + P('M-50 -109.5 L0 -128 L50 -109.5Z', '#e6dcc6') + L('M-67 -105 L0 -135 L67 -105', '#d6c8ab', 3);
  s += umb('M0 -134 L66 -106 L0 -106Z', 0.08) + lum(-40, -60, 3, 22, 0.35);
  return s;
}

function cetate() {
  let s = umbra(80, 6);
  const zimti = (x0, x1, y, c) => { let z = ''; for (let x = x0; x + 8 <= x1 + 0.1; x += 14) z += R(x, y - 8, 8, 9, 1, c); return z; };
  s += R(-18, -114, 36, 50, 0, '#b8ab96') + P('M-24 -112 L0 -150 L24 -112Z', '#b5584a') + umb('M0 -150 L24 -112 L0 -112Z', 0.15) + arc(-4, -94, 8, 13, '#4a3a30');
  s += R(-58, -72, 116, 72, 0, '#c4b8a4') + zimti(-56, 56, -72, '#c4b8a4');
  s += `<g fill="#000" opacity=".08">${R(-48, -60, 14, 7, 1)}${R(-22, -48, 14, 7, 1)}${R(22, -62, 14, 7, 1)}${R(34, -40, 14, 7, 1)}${R(-40, -30, 14, 7, 1)}</g>`;
  s += `<g fill="#fff" opacity=".18">${R(-34, -54, 12, 6, 1)}${R(10, -50, 12, 6, 1)}${R(-50, -16, 12, 6, 1)}</g>`;
  for (const x of [-60, 60]) {
    s += R(x - 17, -112, 34, 112, 0, '#cfc4b1') + R(x + 2, -112, 15, 112, 0, '#000', OP(0.1));
    s += P(`M${x - 21} -110 L${x} -148 L${x + 21} -110Z`, '#b5584a') + umb(`M${x} -148 L${x + 21} -110 L${x} -110Z`, 0.15) + R(x - 21, -112, 42, 5, 1, '#9c4a3e');
    s += arc(x - 4, -78, 8, 14, '#4a3a30') + arc(x - 4, -44, 8, 14, '#4a3a30');
  }
  s += R(-17, -36, 34, 36, 0, '#a99c88') + arc(-13, 0, 26, 32, '#6b4226') + `<path d="M-6 -24 v24 M0 -27 v27 M6 -24 v24" stroke="#5b3a23" stroke-width="1.5"/>` + C(7, -12, 1.6, '#e8c27a');
  s += lum(-66, -80, 3, 20, 0.3);
  return s;
}

function bisericaLemn() {
  let s = umbra(56, 5) + R(-44, -8, 88, 8, 2, '#a89c8c');
  s += R(-40, -50, 80, 42, 0, '#8a5a34');
  for (let y = -46; y < -8; y += 7) s += `<path d="M-40 ${y} h80" stroke="#6e4528" stroke-width="1.4"/>`;
  s += R(-8, -34, 16, 26, 3, '#5b3a23') + C(4, -21, 1.4, '#e8c27a') + arc(-30, -22, 9, 13, '#f2d08a') + arc(21, -22, 9, 13, '#f2d08a');
  s += P('M-54 -44 L-40 -56 L40 -56 L54 -44Z', '#5b4434');
  s += P('M-46 -54 L-22 -90 L22 -90 L46 -54Z', '#6a4f3c') + umb('M0 -90 L22 -90 L46 -54 L0 -54Z', 0.15);
  for (let y = -62; y > -88; y -= 8) { const w = 46 - ((-54 - y) / 36) * 24; s += `<path d="M${f(-w)} ${y} h${f(w * 2)}" stroke="#4e3a2c" stroke-width="1.2" stroke-dasharray="3 3"/>`; }
  s += R(-10, -116, 20, 28, 0, '#8a5a34') + R(5, -116, 5, 28, 0, '#000', OP(0.12)) + R(-14, -120, 28, 5, 1, '#5b3a23') + `<g fill="#3a2818">${arc(-7.5, -103, 4.5, 9)}${arc(-2.25, -103, 4.5, 9)}${arc(3, -103, 4.5, 9)}</g>`;
  s += P('M-11 -119 L0 -168 L11 -119Z', '#6a4f3c') + umb('M0 -168 L11 -119 L0 -119Z', 0.15);
  s += P('M-15 -119 L-12.5 -133 L-10 -119Z M10 -119 L12.5 -133 L15 -119Z', '#6a4f3c') + L('M0 -168 V-172', '#a8772e', 1.6) + C(0, -173, 2, '#d9a44a');
  s += lum(-34, -36, 3, 9, 0.25);
  return s;
}

function moschee() {
  let s = umbra(64, 5);
  s += G('translate(-8 0)', R(-46, -62, 92, 62, 2, '#f1e6d0') + umb('M10 -62 h36 v62 h-36Z', 0.08) + R(-48, -64, 96, 6, 2, '#d9c49e')
    + R(-30, -74, 60, 12, 0, '#e6d8bc') + P('M-30 -74 C-30 -110 30 -110 30 -74Z', '#8fb8c9') + umb('M0 -101 C18 -100 30 -90 30 -74 L0 -74Z', 0.14) + lum(-14, -92, 6, 4, 0.4, -30)
    + L('M0 -101 V-110', '#d9a44a', 1.8) + C(0, -111, 2.6, '#d9a44a')
    + arc(-11, 0, 22, 30, '#8a5a34') + arc(-8, 0, 16, 25, '#a36a3d') + `<g fill="#9cc3d6">${arc(-38, -26, 10, 18)}${arc(-24, -26, 10, 18)}${arc(14, -26, 10, 18)}${arc(28, -26, 10, 18)}</g>`
    + R(50, -130, 11, 130, 2, '#f1e6d0') + umb('M56 -130 h5 v130 h-5Z', 0.1) + R(46, -106, 19, 5, 2, '#d9c49e') + R(47, -126, 17, 4, 2, '#d9c49e')
    + arc(53, -112, 5, 8, '#9cc3d6') + P('M49 -130 L55.5 -146 L62 -130Z', '#8fb8c9') + C(55.5, -148, 2, '#d9a44a'));
  return s;
}

function sinagoga() {
  let s = umbra(64, 5);
  s += R(-40, -92, 80, 92, 0, '#e7c79a') + P('M-42 -92 L0 -112 L42 -92Z', '#d9b27a') + R(-42, -94, 84, 4, 1, '#c99a62');
  s += C(0, -66, 14, '#9cc3d6') + `<circle cx="0" cy="-66" r="14" fill="none" stroke="#c99a62" stroke-width="3"/><path d="M0 -80 V-52 M-14 -66 H14 M-10 -76 L10 -56 M10 -76 L-10 -56" stroke="#c99a62" stroke-width="1.6"/>` + C(0, -66, 4, '#c99a62');
  s += arc(-13, 0, 26, 36, '#8a5a34') + `<path d="M0 -36 V0" stroke="#6b4226" stroke-width="1.6"/>` + R(-18, -3, 36, 3, 1, '#b99a72');
  for (const x of [-48, 48]) {
    s += R(x - 12, -114, 24, 114, 0, '#ddb986') + R(x + 2, -114, 10, 114, 0, '#000', OP(0.08)) + R(x - 13, -116, 26, 4, 1, '#c99a62');
    s += P(`M${x - 12} -116 C${x - 13} -128 ${x - 2} -128 ${x} -140 C${x + 2} -128 ${x + 13} -128 ${x + 12} -116Z`, '#7f9cb0') + C(x, -142, 2, '#d9a44a');
    s += arc(x - 4, -76, 8, 16, '#9cc3d6') + arc(x - 4, -36, 8, 16, '#9cc3d6');
  }
  s += `<path d="M-40 -40 h80" stroke="#c99a62" stroke-width="2.4"/>` + lum(-56, -60, 2.5, 18, 0.3);
  return s;
}

function templuHindus() {
  let s = umbra(66, 5) + R(-64, -10, 128, 10, 2, '#c98a4e') + R(-58, -16, 116, 7, 2, '#d99c5e');
  s += R(-56, -48, 50, 32, 0, '#eab57a') + P('M-60 -48 L-31 -72 L-2 -48Z', '#e0a466') + `<path d="M-52 -56 h42 M-46 -63 h30" stroke="#c98a4e" stroke-width="2"/>` + C(-31, -74, 3, '#d9a44a');
  for (const x of [-50, -38, -24, -12]) s += R(x - 2, -46, 4, 30, 1, '#f3cc98');
  s += R(-6, -54, 52, 38, 0, '#eab57a') + umb('M20 -54 h26 v38 h-26Z', 0.08);
  s += P('M-4 -52 C-6 -92 6 -122 20 -130 C34 -122 46 -92 44 -52Z', '#e3a868') + umb('M20 -130 C34 -122 46 -92 44 -52 L20 -52Z', 0.12);
  for (let i = 1; i < 7; i++) { const y = -52 - i * 11; const w = 24 * Math.sqrt(1 - Math.pow((i * 11) / 80, 2)); s += `<path d="M${f(20 - w)} ${y} Q20 ${y + 3} ${f(20 + w)} ${y}" stroke="#c98a4e" stroke-width="1.8" fill="none"/>`; }
  s += `<path d="M20 -128 V-54" stroke="#c98a4e" stroke-width="1.6"/>` + E(20, -131, 9, 3.6, '#d99c5e') + P('M16 -134 C14 -140 26 -140 24 -134Z', '#d9a44a') + C(20, -142, 2, '#d9a44a');
  s += arc(12, -16, 16, 24, '#6b4226') + lum(-48, -36, 2.5, 8, 0.3) + lum(6, -90, 3, 16, 0.3);
  return s;
}

function scoala() {
  let s = umbra(78, 5) + R(-72, -62, 144, 62, 0, '#f2e2c4') + umb('M30 -62 h42 v62 h-42Z', 0.06);
  s += P('M-78 -60 L-64 -84 L64 -84 L78 -60Z', '#b5584a') + R(-78, -62, 156, 4, 1, '#9c4a3e');
  for (const x of [-62, -44, 30, 48]) for (const y of [-52, -28]) s += geam(x, y, 14, 16, '#ffffff', '#bfe0f0');
  s += R(-22, -76, 44, 76, 0, '#f7ead2') + P('M-28 -74 L0 -98 L28 -74Z', '#b5584a') + C(0, -82, 6.5, '#fffaf0') + L('M0 -82 v-4 M0 -82 l3 2', '#5b3a23', 1.4);
  s += R(-6, -114, 12, 16, 0, '#f7ead2') + P('M-9 -113 L0 -124 L9 -113Z', '#b5584a') + C(0, -106, 3, '#d9a44a') + geam(-8, -64, 16, 14, '#ffffff', '#bfe0f0');
  s += R(-12, -32, 24, 32, 2, '#7c4e2b') + `<path d="M0 -32 v32" stroke="#5b3a23" stroke-width="1.6"/>` + C(-3, -16, 1.4, '#e8c27a') + C(3, -16, 1.4, '#e8c27a') + R(-18, -3, 36, 3, 1, '#c9bca7');
  return s;
}

function bloc(o = {}) {
  const bal = ['#e07a6a', '#f2c46d', '#7fb38f', '#8aa6e0'];
  let s = umbra(52, 5) + R(-44, -146, 88, 146, 2, '#ebe3d4') + umb('M14 -146 h30 v146 h-30Z', 0.08) + R(-47, -150, 94, 6, 2, '#bdb3a2');
  s += L('M-24 -150 v-10 M-30 -158 h12 M26 -150 v-8', '#8c96a3', 1.6);
  for (let i = 0; i < 7; i++) {
    const y = -138 + i * 17;
    for (const x of [-36, -14, 8, 26]) s += R(x, y, 12, 10, 1, (i * 7 + x) % 5 === 1 ? '#ffe39a' : '#bcd8ea');
    if (i < 6) s += R(-38, y + 8, 16, 5, 1, alege(bal, i + (o.v | 0))) + R(6, y + 8, 16, 5, 1, alege(bal, i + 2 + (o.v | 0)));
  }
  s += R(-11, -18, 22, 18, 1, '#7c6a5a') + `<path d="M0 -18 v18" stroke="#5b4a3e" stroke-width="1.4"/>` + R(-15, -21, 30, 4, 1, '#bdb3a2');
  return s;
}

function fabrica() {
  let s = umbra(72, 5) + R(-64, -58, 104, 58, 0, '#c9735a') + umb('M10 -58 h30 v58 h-30Z', 0.1);
  s += P('M-64 -58 L-64 -80 L-30 -58 L-30 -80 L4 -58 L4 -80 L38 -58Z', '#8c96a3') + `<g fill="#bfe0f0">${P('M-63 -60 L-63 -77 L-60 -75 L-60 -60Z')}${P('M-29 -60 L-29 -77 L-26 -75 L-26 -60Z')}${P('M5 -60 L5 -77 L8 -75 L8 -60Z')}</g>`;
  s += `<g fill="#fff" opacity=".12">${R(-56, -46, 12, 5, 0)}${R(-24, -38, 12, 5, 0)}${R(14, -46, 12, 5, 0)}</g>`;
  for (const x of [-56, -40, 16]) s += arc(x, -24, 12, 18, '#f2d08a');
  s += R(-22, -32, 26, 32, 1, '#6b5242') + `<path d="M-22 -22 h26 M-22 -12 h26" stroke="#5b4436" stroke-width="1.6"/>`;
  s += R(44, -120, 16, 120, 1, '#b5634e') + R(52, -120, 8, 120, 0, '#000', OP(0.1)) + R(42, -124, 20, 6, 2, '#9c5242') + R(44, -100, 16, 3, 0, '#9c5242') + R(44, -80, 16, 3, 0, '#9c5242');
  s += `<g class="il-pluteste" fill="#d6d6dc" opacity=".85">${C(54, -134, 9)}${C(64, -144, 11)}${C(78, -150, 9)}</g>`;
  return s;
}

function arena() {
  let s = '';
  const zid = 'M-78 0 V-88 Q-40 -96 0 -96 Q30 -96 48 -92 V-70 L62 -70 V-46 L76 -46 V0Z';
  s += P(zid, '#e6d2aa') + umb('M30 -95 Q40 -94 48 -92 V-70 L62 -70 V-46 L76 -46 V0 L30 0Z', 0.1);
  s += `<path d="M-78 -24 H76 M-78 -48 H62 M-78 -72 H48" stroke="#cdb689" stroke-width="2.4"/>`;
  let a = '';
  for (let x = -72; x < 70; x += 16) a += arc(x, -2, 10, 18, '');
  for (let x = -72; x < 56; x += 16) a += arc(x, -26, 10, 18, '');
  for (let x = -72; x < 42; x += 16) a += arc(x, -50, 10, 18, '');
  for (let x = -70; x < 40; x += 16) a += R(x, -86, 6, 6, 1, '');
  s += `<g fill="#9c845e">${a}</g>` + lum(-60, -60, 3, 18, 0.25);
  return umbra(72, 6) + G('scale(.9 1)', s);
}

function columna() {
  let s = umbra(32, 5) + R(-28, -4, 56, 4, 1, '#c9bb9f') + R(-24, -28, 48, 24, 2, '#ddd1b8') + R(-27, -32, 54, 6, 2, '#ebe2cf');
  s += R(-14, -146, 28, 114, 0, '#efe7d6');
  for (let y = -34; y > -146; y -= 14) s += `<path d="M-14 ${y} L14 ${y - 10}" stroke="#d3c5a8" stroke-width="2.6"/>` + `<g fill="#d3c5a8">${C(-6, y - 8, 1.6)}${C(4, y - 11, 1.6)}</g>`;
  s += R(4, -146, 10, 114, 0, '#000', OP(0.08)) + R(-19, -152, 38, 7, 2, '#ebe2cf') + R(-14, -160, 28, 9, 2, '#ddd1b8') + lum(-8, -90, 2.5, 30, 0.35);
  return s;
}

// ---------------------------------------------------------------- casele
function casaSat(perete = '#f4efe6', acoperis = '#b5584a', rama = '#5f86c9') {
  let s = R(-46, -52, 92, 52, 0, perete) + R(-48, -9, 96, 9, 0, '#7f9cc0') + umb('M14 -52 h32 v52 h-32Z', 0.07);
  s += P('M-58 -48 L-36 -88 L36 -88 L58 -48Z', acoperis) + umb('M0 -88 L36 -88 L58 -48 L0 -48Z', 0.12);
  s += `<path d="M-50 -60 h100 M-44 -72 h88" stroke="${inchis(acoperis, 0.15)}" stroke-width="1.6"/>`;
  s += R(20, -98, 9, 18, 1, '#c9735a') + R(18, -100, 13, 4, 1, '#a85e48');
  s += R(-34, -38, 16, 29, 2, '#7c4e2b') + C(-21, -24, 1.4, '#e8c27a') + geam(-2, -40, 16, 16, rama, '#ffe39a') + geam(24, -40, 16, 16, rama, '#bfe0f0');
  return s;
}
const pom = (x, y, s = 1, fruct = '#7a5aa8') => G(`translate(${x} ${y}) scale(${s})`, R(-3, -30, 6, 30, 2, '#7c4e2b') + C(0, -40, 18, '#5d9e4e') + C(-12, -32, 12, '#4f8a43') + C(12, -34, 13, '#6aac58') + `<g fill="${fruct}">${C(-8, -40, 2.6)}${C(6, -46, 2.6)}${C(10, -32, 2.6)}${C(-12, -28, 2.6)}</g>` + lum(-6, -50, 5, 3, 0.3));
const brazi = (x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`, R(-2, -8, 4, 8, 1, '#6b4226') + P('M-12 -6 L0 -34 L12 -6Z', '#2f6a4f') + P('M0 -34 L12 -6 L0 -6Z', '#245a42'));
function gospodarie() {
  let s = umbra(66, 6) + G('translate(-4 0) scale(.82)', casaSat()) + pom(-50, 0, 0.8);
  let gard = '';
  for (let x = 40; x <= 61; x += 7) gard += R(x, -18, 5, 18, 1.5, '#c48a56');
  s += gard + R(38, -14, 28, 3, 1, '#a36a3d') + R(38, -7, 28, 3, 1, '#a36a3d');
  s += `<g>${C(-30, -3, 3, '#e07a6a')}${C(-22, -4, 3, '#f2c46d')}${C(24, -3, 3, '#d99ac2')}${C(32, -4, 3, '#e07a6a')}</g>`;
  return s;
}
/** O căsuță simplă, din spate (pentru sat). */
const casuta2 = (x, y, s, perete, acop) => G(`translate(${x} ${y}) scale(${s})`, R(-34, -40, 68, 40, 0, perete) + umb('M10 -40 h24 v40 h-24Z', 0.08) + P('M-42 -38 L-24 -66 L24 -66 L42 -38Z', acop) + umb('M0 -66 L24 -66 L42 -38 L0 -38Z', 0.12)
  + R(-22, -28, 13, 13, 1, '#ffe39a') + R(6, -28, 13, 13, 1, '#bfe0f0') + R(12, -74, 7, 12, 1, '#c9735a'));
function catun() {
  return umbra(66, 6) + casuta2(-32, -16, 0.66, '#f2e2c4', '#8a5a44') + casuta2(34, -20, 0.62, '#eef0f4', '#c9634f')
    + brazi(58, -2, 0.8) + brazi(-56, 0, 0.7) + G('scale(.68)', casaSat());
}
function tabara() {
  let s = umbra(70, 6) + brazi(-64, 0, 1.4);
  s += P('M-52 0 L-20 -56 L12 0Z', '#e07a6a') + P('M-20 -56 L12 0 L-6 0Z', '#000', OP(0.12)) + P('M-28 0 L-20 -28 L-12 0Z', '#7a3a32') + L('M-20 -56 l-4 -8 M-20 -56 l4 -8', '#7c4e2b', 2);
  s += P('M18 0 L38 -34 L58 0Z', '#f2c46d') + P('M38 -34 L58 0 L46 0Z', '#000', OP(0.12)) + P('M33 0 L38 -16 L43 0Z', '#a8772e');
  s += G('translate(-2 2)', `<g class="il-licar"><circle cy="-10" r="22" fill="url(#il-halou)"/><path d="M0 -22 C6 -16 8 -10 8 -6 A8 8 0 0 1 -8 -6 C-8 -12 -4 -16 0 -22Z" fill="#ffb648"/><path d="M0 -13 C3 -10 4 -7 4 -5 A4 4 0 0 1 -4 -5 C-4 -8 -2 -10 0 -13Z" fill="#fff3c4"/></g>`
    + R(-12, -4, 24, 4, 2, '#7c4e2b', ROT(12, 0, -2)) + R(-12, -4, 24, 4, 2, '#8a5a34', ROT(-12, 0, -2)));
  return s;
}

// ================================================================ PEISAJELE (munți, vulcan, insulă, val, plajă)
function munteZapada() {
  let s = umbra(84, 5);
  s += P('M-88 0 L-52 -86 L-16 0Z', '#9fadcc') + P('M-52 -86 L-44 -66 L-50 -70 L-56 -64 L-60 -68Z', '#f6f8fc');
  s += P('M8 0 L50 -106 L90 0Z', '#7d8db3') + P('M50 -106 L62 -76 L54 -80 L48 -72 L40 -80Z', '#f6f8fc');
  s += P('M-74 0 L-6 -146 Q0 -152 6 -146 L72 0Z', '#8a98bd') + umb('M0 -150 Q3 -149 6 -146 L72 0 L20 0 L4 -60 L10 -100Z', 0.14);
  s += P('M-22 -112 L-6 -146 Q0 -152 6 -146 L22 -112 L13 -104 L6 -114 L-2 -102 L-10 -113Z', '#f6f8fc') + umb('M3 -149 L6 -146 L22 -112 L13 -104 L8 -112Z', 0.08);
  s += P('M-90 0 Q-62 -20 -30 -12 Q0 -24 30 -12 Q60 -22 90 0Z', '#6f9e5a') + lum(-30, -60, 4, 22, 0.18, 25);
  return s;
}
function munteStanca() {
  let s = umbra(80, 5) + P('M-84 0 L-44 -74 L-26 -54 L6 -128 Q10 -134 16 -126 L48 -70 L60 -82 L86 0Z', '#a3907a');
  s += umb('M16 -126 L48 -70 L60 -82 L86 0 L24 0 L14 -60Z', 0.15) + P('M6 -128 Q10 -134 16 -126 L24 -112 L14 -116 L8 -108 L0 -112Z', '#c4b39c');
  s += L('M-30 -40 l10 -6 M30 -60 l-8 10 M-50 -30 l6 -10', '#7c6d5a', 2);
  s += P('M-88 0 Q-60 -22 -26 -14 Q4 -26 34 -14 Q62 -24 88 0Z', '#6f9e5a') + brazi(-58, -6, 0.8) + brazi(-44, -10, 0.95) + brazi(52, -8, 0.85) + brazi(66, -4, 0.7);
  return s;
}
function vulcan() {
  let s = umbra(82, 5) + `<circle cx="0" cy="-98" r="34" fill="url(#il-halou)"/>`;
  s += P('M-82 0 L-26 -94 Q0 -100 26 -94 L82 0Z', '#8d6e58') + umb('M0 -97 Q14 -97 26 -94 L82 0 L18 0Z', 0.15);
  s += E(0, -94, 26, 5.5, '#e8823c') + E(0, -95, 18, 3, '#ffd36b');
  s += P('M-10 -92 C-12 -80 -4 -70 -9 -56 C0 -64 4 -78 4 -92Z', '#f0a040') + P('M12 -92 C14 -84 20 -78 20 -70 C26 -78 22 -86 20 -92Z', '#f0a040');
  s += P('M-84 0 Q-56 -18 -24 -10 Q6 -20 36 -10 Q62 -18 84 0Z', '#7a9a52');
  s += `<g class="il-pluteste" fill="#c9c2bc" opacity=".9">${C(-6, -114, 13)}${C(10, -126, 15)}${C(-8, -138, 11)}${C(6, -148, 8)}</g>`;
  return s;
}
function insula() {
  let s = E(0, -6, 80, 11, '#6fb3d2') + E(0, -7, 66, 7, '#8ccbe3') + L('M-70 -4 q6 -3 12 0 M52 -3 q6 -3 12 0', '#f4fbff', 1.6, OP(0.8));
  s += P('M-56 -6 C-46 -28 46 -28 56 -6Z', '#ecd08f') + umb('M10 -24 C34 -22 50 -14 56 -6 L10 -6Z', 0.1) + E(-30, -10, 9, 5, '#9aa4b2');
  s += L('M-4 -22 C-2 -50 4 -70 12 -86', '#a36a3d', 6) + L('M-3 -34 l6 1 M-1 -48 l6 1 M3 -62 l6 2 M8 -74 l5 2', '#7c4e2b', 1.6);
  const frunza = (a, l) => `<path d="M0 0 C${f(l * 0.3)} -10 ${f(l * 0.7)} -10 ${l} 4 C${f(l * 0.7)} -2 ${f(l * 0.3)} -2 0 0Z" fill="#4f8a43" transform="rotate(${a})"/>`;
  s += G('translate(12 -88)', frunza(-170, 34) + frunza(-130, 30) + frunza(-30, 30) + frunza(10, 34) + frunza(-80, 22) + `<g fill="#7c4e2b">${C(-3, 4, 3.4)}${C(3, 5, 3.4)}</g>`);
  return s;
}
function peisajRau() {
  let s = P('M-84 -36 L-46 -100 L-22 -66 L16 -110 L84 -36Z', '#9fadcc') + P('M-46 -100 L-38 -86 L-46 -88 L-52 -84Z M16 -110 L28 -92 L18 -94 L10 -88Z', '#f6f8fc');
  s += P('M-86 0 V-32 Q-54 -62 -12 -42 Q30 -66 86 -36 V0Z', '#86b46a') + P('M-86 0 V-18 Q-50 -40 -14 -20 L-6 0Z', '#6f9e5a') + P('M86 0 V-22 Q50 -40 18 -24 L14 0Z', '#5d8f4e');
  s += P('M-4 -46 C-12 -36 10 -30 2 -20 C-8 -10 -30 -6 -34 0 L22 0 C16 -6 26 -12 22 -20 C14 -30 4 -36 6 -46Z', '#7fc0de');
  s += L('M0 -38 q4 2 6 0 M-2 -16 q5 2 9 0 M-10 -6 q6 2 12 0', '#f4fbff', 1.4, OP(0.8)) + brazi(-62, -16, 0.8) + brazi(-48, -12, 0.95) + brazi(58, -16, 0.8) + pom(44, -2, 0.55, '#e05a6a');
  return s;
}
function rasaritMunte() {
  let s = `<circle cx="0" cy="-78" r="56" fill="url(#il-halou)"/>`;
  for (let i = 0; i < 9; i++) { const a = (-160 + i * 17.5) * Math.PI / 180; s += L(`M${f(Math.cos(a) * 34)} ${f(-78 + Math.sin(a) * 34)} L${f(Math.cos(a) * 48)} ${f(-78 + Math.sin(a) * 48)}`, '#ffd36b', 3, OP(0.8)); }
  s += C(0, -78, 26, '#ffc86b') + C(0, -78, 19, '#ffdb8a');
  s += P('M-84 0 L-34 -82 L-6 -52 L32 -100 L84 0Z', '#8b78a8') + umb('M32 -100 L84 0 L40 0 L28 -60Z', 0.15) + P('M-34 -82 L-26 -68 L-34 -71 L-40 -66Z M32 -100 L42 -82 L33 -86 L26 -78Z', '#f7d6c8');
  s += P('M-86 0 Q-56 -22 -20 -12 Q16 -26 50 -12 Q70 -18 86 0Z', '#6a5d8c');
  return s;
}
function val() {
  let s = P('M-78 0 C-80 -40 -44 -76 0 -72 C32 -70 50 -50 42 -28 C38 -40 26 -48 14 -42 C2 -36 0 -22 8 -12 C20 0 52 -4 78 -8 L78 0Z', '#4f8fc0');
  s += P('M-62 0 C-64 -34 -34 -62 0 -62 C-22 -52 -38 -30 -34 0Z', '#6fb0d8') + umb('M8 -12 C20 0 52 -4 78 -8 L78 0 L-4 0Z', 0.12);
  s += `<g fill="#f4fbff">${C(-2, -72, 6)}${C(12, -70, 6.5)}${C(25, -64, 6)}${C(35, -54, 5)}${C(41, -42, 4)}${C(42, -31, 3)}${C(-14, -70, 4)}</g>`;
  s += `<g fill="#f4fbff" class="il-pluteste">${C(52, -54, 2.6)}${C(58, -44, 2)}${C(48, -66, 2)}</g>` + L('M-70 -4 q8 -4 16 0 q8 4 16 0 M30 -6 q8 -4 16 0 q8 4 16 0', '#f4fbff', 2, OP(0.8)) + lum(-40, -40, 4, 14, 0.25, 30);
  return s;
}
function plaja() {
  let s = E(4, -12, 76, 8, '#7fc0de') + L('M-60 -14 q8 -3 16 0 M30 -15 q8 -3 16 0', '#f4fbff', 1.6, OP(0.8));
  s += E(0, -5, 80, 9, '#ecd08f') + umb('M20 -13 C50 -12 76 -8 80 -5 C70 2 40 4 20 4Z', 0.08);
  s += R(4, -12, 34, 10, 2, '#8aa6e0', ROT(-6, 21, -7)) + `<path d="M8 -9 h28" stroke="#fff" stroke-width="2" opacity=".6" transform="rotate(-6 21 -7)"/>`;
  s += L('M-18 -2 L-14 -64', '#c48a56', 2.6);
  s += P('M-52 -52 Q-14 -86 24 -52 Q14 -58 5 -52 Q-4 -60 -14 -52 Q-24 -60 -33 -52 Q-42 -58 -52 -52Z', '#e07a6a');
  s += P('M-33 -52 Q-26 -74 -15 -73 Q-24 -60 -24 -55Z M-5 -55 Q-6 -70 -12 -74 Q2 -70 5 -52Z', '#fffaf0', OP(0.9)) + C(-14, -74, 2.2, '#c9634f');
  s += P('M-48 -6 l2 -6 l2 6 l6 -1 l-5 4 l3 5 l-6 -3 l-5 3 l2 -5 l-5 -4Z', '#f0a36b') + P('M50 -4 C52 -12 62 -12 64 -4Z', '#f3c6c0') + L('M57 -11 v6 M53 -9 l2 4 M61 -9 l-2 4', '#d99a92', 1);
  return s;
}
function gaura() {
  return E(0, -4, 36, 10, '#a8825a') + E(0, -5, 27, 6.5, '#3a2a20') + P('M-27 -5 A27 6.5 0 0 1 27 -5 A27 4 0 0 0 -27 -5Z', '#000', OP(0.3))
    + E(-30, -2, 4, 2.5, '#9aa4b2') + E(32, -1, 3, 2, '#9aa4b2') + E(20, 3, 3.5, 2, '#8a7a66') + lum(-18, -10, 8, 2, 0.2);
}

// ================================================================ CERUL (artificii, furtună, răsărit)
const norFurtuna = (c = '#8e99b5', u = '#6f7a96') => `${C(-22, 0, 16, c)}${C(2, -10, 22, c)}${C(24, 0, 16, c)}${R(-38, -2, 78, 16, 8, c)}${R(-36, 6, 74, 8, 4, u, OP(0.6))}${lum(-6, -20, 9, 4, 0.3)}`;
const fulger = (x, y, s = 1) => G(`translate(${x} ${y}) scale(${s})`, `<path d="M4 0 L-8 20 L0 20 L-6 38 L12 14 L4 14 L10 0Z" fill="#ffd84a" class="il-clipeste"/>`);
function artificii() {
  const foc = (x, y, r, c, d) => {
    let s = '';
    let d2 = '';
    for (let i = 0; i < 10; i++) {
      const a = (i * 36 + d) * Math.PI / 180;
      d2 += `M${f(x + Math.cos(a) * r * 0.35)} ${f(y + Math.sin(a) * r * 0.35)}L${f(x + Math.cos(a) * r * 0.85)} ${f(y + Math.sin(a) * r * 0.85)}`;
      s += C(f(x + Math.cos(a) * r), f(y + Math.sin(a) * r), 2);
    }
    return `<g class="il-clipeste" style="animation-delay:${d / 20}s">${C(x, y, r * 0.9, c, OP(0.15))}${L(d2, c, 2.4)}<g fill="${c}">${s}</g>${C(x, y, 3, '#fff6c2')}</g>`;
  };
  return foc(-14, -4, 28, '#f2c46d', 0) + foc(26, -22, 20, '#e98aa8', 15) + foc(28, 22, 16, '#8ac7e8', 8);
}
const furtunaPloaie = () => L('M-26 22 l-5 12 M-12 24 l-5 12 M14 24 l-5 12 M28 22 l-5 12 M-20 40 l-4 9 M20 40 l-4 9', '#9cc3e6', 2.4) + fulger(-2, 10, 0.9) + norFurtuna();
const furtunaFulger = () => fulger(-6, 8, 1.1) + fulger(20, 12, 0.6) + norFurtuna('#7f8aa8', '#5f6a88');
function soareRasare() {
  let s = `<circle r="46" fill="url(#il-halou)"/>`;
  for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; s += L(`M${f(Math.cos(a) * 30)} ${f(Math.sin(a) * 30)} L${f(Math.cos(a) * 42)} ${f(Math.sin(a) * 42)}`, '#ffb36b', 3.2, OP(0.75)); }
  return s + C(0, 0, 24, '#ff9f5a') + C(-3, -3, 18, '#ffbf6e') + lum(-8, -10, 6, 3.5, 0.4, -30) + R(-46, 8, 58, 6, 3, '#f7b0a8', OP(0.85)) + R(-6, 17, 52, 5, 2.5, '#f5c2b8', OP(0.8));
}

// ================================================================ STEAGURILE (pe catarg, fără stemă)
/** Catargul cu steagul fluturând; continut = dungile, desenate în dreptunghiul 0..W × 0..H. */
function steag(h, continut, W = 58, H = 38) {
  const id = uid('stg');
  const forma = `M0 0 C${f(W * 0.3)} -5 ${f(W * 0.6)} 5 ${W} 0 L${W} ${H} C${f(W * 0.6)} ${H + 5} ${f(W * 0.3)} ${H - 5} 0 ${H}Z`;
  const pliuri = `<path d="M${f(W * 0.18)} -2 C${f(W * 0.24)} ${H * 0.3} ${f(W * 0.12)} ${H * 0.7} ${f(W * 0.18)} ${H + 2} L${f(W * 0.34)} ${H + 1} C${f(W * 0.38)} ${H * 0.7} ${f(W * 0.3)} ${H * 0.3} ${f(W * 0.34)} -1Z" fill="#000" opacity=".1"/><path d="M${f(W * 0.62)} 1 C${f(W * 0.68)} ${H * 0.3} ${f(W * 0.58)} ${H * 0.7} ${f(W * 0.62)} ${H + 3} L${f(W * 0.76)} ${H + 2} C${f(W * 0.8)} ${H * 0.7} ${f(W * 0.72)} ${H * 0.3} ${f(W * 0.76)} 0Z" fill="#fff" opacity=".14"/>`;
  return E(-28, 0, 16, 3, '#000', OP(0.22)) + R(-37, -5, 18, 5, 2, '#9aa4b2') + R(-30, -h, 4, h - 4, 1.5, '#c9ccd2') + R(-28.5, -h, 1.5, h - 4, 0, '#fff', OP(0.5)) + C(-28, -h - 2, 3.4, '#d9a44a')
    + G(`translate(-26 ${-h + 4})`, `<clipPath id="${id}"><path d="${forma}"/></clipPath><g clip-path="url(#${id})">${continut}${pliuri}</g>`);
}
const steagRo = () => steag(110, R(0, -6, 20, 52, 0, '#2b4f9e') + R(19.4, -6, 19.4, 52, 0, '#f6cf3a') + R(38.7, -6, 20, 52, 0, '#d8343a'));
function steagSua() {
  let s = '';
  for (let i = 0; i < 13; i++) s += R(0, f(-3 + i * 3.3), 58, 3.4, 0, i % 2 ? '#fbf8f2' : '#c8353e');
  s += R(0, -3, 26, 22.7, 0, '#2f4a8a');
  let st = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < (r % 2 ? 4 : 5); c++) st += C(f(3.4 + c * 4.8 + (r % 2 ? 2.4 : 0)), f(1.6 + r * 4.6), 1.1);
  return steag(110, s + `<g fill="#fff">${st}</g>`);
}
function steagRosu() {
  const id = uid('stg');
  const forma = 'M0 0 C14 2 30 8 48 16 C30 22 14 30 0 34Z';
  return E(-23, 0, 14, 3, '#000', OP(0.22)) + R(-31, -5, 16, 5, 2, '#9aa4b2') + R(-25, -90, 4, 86, 1.5, '#c9ccd2') + C(-23, -92, 3.2, '#d9a44a')
    + G('translate(-21 -86)', `<clipPath id="${id}"><path d="${forma}"/></clipPath><g clip-path="url(#${id})">${R(0, 0, 50, 36, 0, '#d8343a')}<path d="M18 0 C22 12 16 24 20 36 L28 36 C24 24 30 12 26 0Z" fill="#000" opacity=".12"/></g>`);
}

// ================================================================ LUCRURILE
function scut() {
  let pete = '';
  for (let i = 0; i < 14; i++) { const a = i * (360 / 14) * Math.PI / 180; pete += C(f(Math.cos(a) * 14.5), f(Math.sin(a) * 16.5), 1.8); }
  return umbra(20, 3.5) + G('translate(0 -25)', E(0, 0, 22, 25, '#b9b2a6') + E(0, 0, 19, 22, '#b5584a') + umb('M0 -22 A19 22 0 0 1 0 22 A15 22 0 0 0 0 -22Z', 0.15)
    + `<ellipse cx="0" cy="0" rx="11" ry="13" fill="none" stroke="#f2c46d" stroke-width="2"/><g fill="#f2c46d">${pete}</g>`
    + E(0, 0, 7.5, 8.5, '#a8772e') + E(0, 0, 6, 7, '#d9a44a') + lum(-2, -3, 2.4, 2, 0.6) + lum(-11, -12, 5, 3, 0.35, -40));
}
function sabiiBlazon() {
  const sabie = (a) => G(`rotate(${a} 0 -24)`, R(-2.8, -60, 5.6, 46, 2.8, '#e3e8ee') + R(-0.6, -57, 1.2, 40, 0.6, '#b7bfca') + R(-9, -15, 18, 4, 2, '#d9a44a') + R(-2, -11, 4, 9, 1.5, '#7c4e2b') + C(0, -1, 3, '#d9a44a'));
  return umbra(20, 3) + G('translate(0 -3)', sabie(-34) + sabie(34) + P('M-10 -34 H10 V-24 C10 -16 4 -11 0 -9 C-4 -11 -10 -16 -10 -24Z', '#5f86c9')
    + P('M-10 -34 H0 V-9 C-4 -11 -10 -16 -10 -24Z', '#fff', OP(0.12)) + P('M-10 -25 L10 -31 V-27 L-10 -21Z', '#f2c46d') + lum(-5, -30, 2.4, 1.4, 0.5));
}
function arc2() {
  let s = umbra(22, 3.5);
  s += L('M-12 -2 C-36 -16 -36 -50 -12 -62', '#a36a3d', 4.5) + L('M-12 -2 L-12 -62', '#efe7d6', 1.2) + R(-33, -38, 6, 10, 2, '#7c4e2b');
  s += G('rotate(8 12 0)', L('M8 -40 L6 -58 M12 -40 L13 -60 M16 -40 L19 -56', '#c48a56', 1.6)
    + E(6, -55, 3, 6, '#e07a6a', ROT(-6, 6, -55)) + E(13, -57, 3, 6, '#f2c46d', ROT(3, 13, -57)) + E(19, -53, 3, 6, '#fbf8f2', ROT(12, 19, -53)) + L('M6 -60 v8 M13 -62 v8 M19 -58 v8', '#c48a56', 1)
    + R(3, -42, 18, 42, 5, '#8a5a34') + R(3, -42, 18, 6, 3, '#6b4226') + R(14, -40, 7, 40, 3, '#000', OP(0.12)) + L('M6 -30 h12 M6 -14 h12', '#c48a56', 1.6));
  return s;
}
function laptop() {
  return umbra(36, 3) + R(-27, -46, 54, 38, 4, '#5f6677') + R(-24, -43, 48, 32, 2, '#9fd3ec') + R(-24, -25, 48, 14, 0, '#5aa3cf')
    + C(14, -36, 4, '#ffe39a') + P('M-14 -24 C-8 -34 4 -32 8 -26 L12 -30 L11 -23 C4 -20 -8 -18 -14 -24Z', '#8fa6bd') + C(3, -27, 1, '#2a1a10')
    + L('M-20 -15 q4 -2 8 0 M6 -14 q4 -2 8 0', '#e8f6fc', 1.2) + P('M-36 0 L-29 -8 L29 -8 L36 0Z', '#c7ccd4') + R(-20, -6, 40, 2.4, 1, '#a9aeb8') + R(-8, -2.5, 16, 2, 1, '#a9aeb8') + lum(-16, -40, 6, 2, 0.35);
}
function calculator() {
  return umbra(46, 3) + G('translate(-8 0)', R(-30, -48, 60, 38, 4, '#4f5668') + R(-27, -45, 54, 32, 2, '#e9f1f8') + R(-23, -41, 22, 14, 1.5, '#8aa6e0') + R(2, -41, 21, 6, 1.5, '#f2c46d') + R(2, -33, 21, 6, 1.5, '#7fb38f') + R(-23, -24, 46, 7, 1.5, '#d99ac2')
    + R(-4, -10, 8, 6, 0, '#6b7280') + E(0, -4, 14, 3, '#5f6677') + P('M-30 0 L-26 -4 L26 -4 L30 0Z', '#cfd5de')
    + R(36, -42, 18, 42, 3, '#5f6677') + R(39, -38, 12, 2, 1, '#8c96a3') + R(39, -33, 12, 2, 1, '#8c96a3') + C(45, -8, 1.8, '#7fdc8a', ' class="il-clipeste"') + lum(-18, -42, 5, 1.6, 0.4));
}
function magnet() {
  return G('translate(0 -2)', L('M-10 -2 V-18 A10 10 0 0 1 10 -18 V-2', '#d9534a', 9).replace('round', 'butt') + R(-14.5, -6, 9, 7, 1, '#c7ccd4') + R(5.5, -6, 9, 7, 1, '#c7ccd4')
    + L('M-6 -24 A7 7 0 0 1 2 -27', '#fff', 2, OP(0.45)) + L('M-19 -26 l-4 -3 M-20 -18 l-5 0 M19 -26 l4 -3 M20 -18 l5 0', '#f2c46d', 1.6, ' class="il-clipeste"')) + L('M7 2 h8 a2.5 2.5 0 0 1 0 5 h-9 a2 2 0 0 1 0 -4 h7', '#9aa4b2', 1.6);
}
function sacBani() {
  return umbra(26, 3.5) + P('M-15 -28 C-32 -20 -32 0 -14 0 L14 0 C32 0 32 -20 15 -28Z', '#c9a46a') + umb('M4 -28 L15 -28 C32 -20 32 0 14 0 L4 0Z', 0.14)
    + P('M-10 -27 C-17 -31 -15 -38 -8 -35 C-5 -40 5 -40 8 -35 C15 -38 17 -31 10 -27Z', '#d9b67c') + R(-12, -30, 24, 4.5, 2, '#8a5a34') + L('M-8 -14 q4 4 0 8', '#a8824e', 1.4) + lum(-14, -18, 4, 7, 0.3)
    + `<g>${E(22, -2, 7, 2.6, '#c9952a')}${E(22, -4, 7, 2.6, '#f2c046')}${E(22, -6.5, 7, 2.6, '#c9952a')}${E(22, -8.5, 7, 2.6, '#f2c046')}${E(-24, -1.5, 6, 2.4, '#f2c046')}${E(-14, 1, 5, 2, '#f2c046')}</g>`;
}
function roata() {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += C(f(Math.cos(a) * 7), f(Math.sin(a) * 7), 1.5, '#6b7280'); }
  let t = '';
  for (let i = 0; i < 16; i++) { const a = i * 22.5 * Math.PI / 180; t += `<path d="M${f(Math.cos(a) * 17)} ${f(Math.sin(a) * 17)} L${f(Math.cos(a) * 20)} ${f(Math.sin(a) * 20)}" stroke="#2c2e38" stroke-width="2.6"/>`; }
  return umbra(18, 3) + G('translate(0 -20)', C(0, 0, 20, '#3d3f4c') + t + C(0, 0, 13, '#c7ccd4') + C(0, 0, 10, '#aeb5bf') + s + C(0, 0, 3.5, '#8c96a3') + lum(-9, -9, 4, 2, 0.4, -45) + lum(-12, -12, 3, 1.5, 0.25, -45));
}
function antena() {
  let s = umbra(22, 3) + R(-22, -4, 44, 4, 1, '#9aa4b2') + L('M-16 -2 L-4 -110 M16 -2 L4 -110', '#9aa4b2', 3);
  s += L('M-15 -12 L13 -30 L-11 -48 L10 -66 L-8 -84 L6 -100 M15 -12 L-13 -30 L11 -48 L-10 -66 L8 -84 L-6 -100', '#b7bfca', 1.4);
  s += R(-14, -122, 7, 20, 1.5, '#eef1f6') + R(7, -122, 7, 20, 1.5, '#eef1f6') + R(-2, -128, 4, 26, 1, '#c9ccd2');
  s += G('rotate(-25 -16 -82)', E(-16, -82, 6, 12, '#f4f7fb') + E(-14.5, -82, 3.5, 9, '#d8dee8') + L('M-16 -82 l8 0', '#9aa4b2', 2));
  s += C(0, -130, 2.6, '#e05a6a', ' class="il-clipeste"');
  s += `<g class="il-clipeste">${L('M22 -124 q7 8 0 16 M30 -130 q12 14 0 28 M-22 -124 q-7 8 0 16 M-30 -130 q-12 14 0 28', '#f2c46d', 2.4)}</g>`;
  return s;
}
function solnita() {
  return G('translate(0 0)', P('M-9 -20 L-11 0 L11 0 L9 -20Z', '#dfeaf3', OP(0.95)) + P('M-10 -10 L-11 0 L11 0 L10 -10Z', '#fff') + R(-7, -18, 3, 14, 1.5, '#fff', OP(0.6))
    + P('M-10 -19 C-10 -31 10 -31 10 -19Z', '#c7ccd4') + R(-10.5, -21, 21, 3, 1.5, '#aeb5bf') + `<g fill="#6b7280">${C(-4, -25, 1.1)}${C(0, -27, 1.1)}${C(4, -25, 1.1)}</g>` + `<g fill="#fff">${C(15, -1, 1.2)}${C(18, -3, 1)}${C(14, -4, 0.9)}</g>`);
}
function oase() {
  const os = (L2, c) => R(-L2, -3.5, L2 * 2, 7, 3.5, c) + C(-L2, -3.5, 4, c) + C(-L2, 3.5, 4, c) + C(L2, -3.5, 4, c) + C(L2, 3.5, 4, c);
  return umbra(24, 3) + G('translate(6 -10) rotate(-24)', os(11, '#e6dcc6')) + G('translate(-2 -6) rotate(6)', os(15, '#f4ecdb') + R(-12, -2, 22, 2, 1, '#fff', OP(0.5)));
}
function aparatBlit() {
  return G('translate(0 0)', R(-16, -20, 32, 20, 4, '#4f5668') + R(-7, -24, 14, 5, 2, '#4f5668') + R(-16, -14, 32, 3, 0, '#3f4555') + C(0, -10, 7.5, '#8c96a3') + C(0, -10, 5, '#2f3442') + C(-1.8, -12, 1.6, '#fff', OP(0.7)) + R(9, -18, 5, 3, 1, '#f2c46d')
    + `<g class="il-clipeste">${P('M-16 -32 l2 5 5 1 -5 2 -2 5 -2 -5 -5 -2 5 -1Z', '#fff6c2')}${L('M-23 -36 l-3 -3 M-16 -40 v-4 M-9 -36 l3 -3', '#ffe98a', 1.6)}</g>`);
}
function bucium() {
  let s = umbra(40, 3);
  s += P('M-43.2 -2.2 L32.5 -32.5 L27.5 -43.5 L-44.8 -5.8Z', '#c48a56') + P('M-44 -4 L30 -38 L32.5 -32.5 L-43.2 -2.2Z', '#000', OP(0.12));
  s += E(34, -40, 4.5, 12, '#c48a56', ROT(-24.7, 34, -40)) + E(35, -40, 2.6, 9, '#7c4e2b', ROT(-24.7, 34, -40));
  for (const t of [0.15, 0.35, 0.55, 0.75]) { const x = -44 + 74 * t; const y = -4 - 34 * t; const w = 2 + 4 * t + 1; s += L(`M${f(x - 0.418 * w)} ${f(y - 0.909 * w)} L${f(x + 0.418 * w)} ${f(y + 0.909 * w)}`, '#7c4e2b', 2); }
  return s + R(-48, -6, 5, 4, 1.5, '#a8772e', ROT(-24.7, -46, -4)) + L('M-30 -10 L20 -32', '#fff', 1.2, OP(0.35));
}
function jurnal() {
  return R(-14, -30, 30, 30, 3, '#c9634f') + `<path d="M-6 -30 v30 M2 -30 v30 M10 -30 v30 M-14 -22 h30 M-14 -14 h30 M-14 -6 h30" stroke="#fff" stroke-width="2.4" opacity=".28"/>`
    + R(14, -29, 2.6, 28, 1, '#fbf3df') + R(-14, -30, 5, 30, 2, '#a84f3e') + R(11, -18, 7, 7, 1.5, '#d9a44a') + R(4, -30, 3, 36, 1, '#f2c46d', OP(0.9)) + lum(-6, -26, 5, 1.6, 0.4);
}
function tarnacop() {
  return umbra(22, 3) + E(18, -3, 12, 5, '#9aa4b2') + L('M-18 -1 L12 -38', '#c48a56', 4.5) + L('M-3 -50 Q16 -46 30 -24', '#8c96a3', 5) + R(8, -43, 8, 8, 2, '#6b7280', ROT(-50, 12, -39)) + L('M-1 -49 Q12 -47 22 -36', '#fff', 1.2, OP(0.4));
}
const plasture = () => G('translate(0 -8) rotate(-20)', R(-18, -6, 36, 12, 6, '#f2c49a') + R(-6, -5, 12, 10, 2, '#f7dcc0') + `<g fill="#d9a67a">${C(-13, -2, 0.9)}${C(-13, 2, 0.9)}${C(13, -2, 0.9)}${C(13, 2, 0.9)}</g>` + R(-15, -5, 8, 2, 1, '#fff', OP(0.4)));
const inel = () => `<ellipse cx="0" cy="-7" rx="8" ry="6.5" fill="none" stroke="#e0b04a" stroke-width="3"/><path d="M-6 -11 a8 6.5 0 0 1 6 -2.5" stroke="#fff3c4" stroke-width="1.2" fill="none"/>${P('M-4 -14 L0 -19 L4 -14 L0 -10Z', '#8ac7e8')}${P('M-4 -14 L0 -19 L0 -14Z', '#fff', OP(0.5))}${G('translate(7 -20)', P('M0 -3 L.8 -.8 L3 0 L.8 .8 L0 3 L-.8 .8 L-3 0 L-.8 -.8Z', '#fff6c2', ' class="il-clipeste"'))}`;
const fasole = () => G('translate(0 -4)', P('M-16 0 C-18 -8 -10 -10 -6 -7 C-3 -5 -1 -6 0 -2 C1 3 -12 5 -16 0Z', '#b5634e') + lum(-11, -5, 3, 1.2, 0.4)
  + P('M2 2 C0 -6 8 -8 12 -5 C15 -3 17 -4 18 0 C19 5 6 7 2 2Z', '#efe3c8') + L('M10 -4 C10 -10 8 -12 6 -14', '#6aac58', 1.6) + P('M6 -14 C2 -16 0 -13 1 -11 C4 -11 6 -12 6 -14Z M7 -14 C9 -18 13 -17 13 -15 C11 -13 9 -13 7 -14Z', '#6aac58'));
const echer = () => P('M-16 0 L-16 -28 L14 0Z M-12 -4 L-12 -16 L0 -4Z', '#f2c46d', ' fill-rule="evenodd" opacity=".9"') + L('M-12 0 v-3 M-6 0 v-3 M0 0 v-3 M6 0 v-3 M-16 -6 h3 M-16 -12 h3 M-16 -18 h3', '#a8772e', 1.1) + lum(-14, -20, 1, 4, 0.5);
const stecher = () => R(-6, -32, 3, 9, 1, '#c7ccd4') + R(3, -32, 3, 9, 1, '#c7ccd4') + R(-10, -24, 20, 16, 4, '#f4f1ea') + R(4, -24, 6, 16, 3, '#000', OP(0.08)) + R(-4, -9, 8, 4, 1.5, '#dcd6ca') + L('M0 -5 C0 4 -18 2 -16 -6 C-14 -12 -24 -12 -26 -4', '#4f5668', 3);
const microfon = () => G('rotate(-14 0 0)', P('M-4 -16 L-2.6 0 L2.6 0 L4 -16Z', '#4f5668') + C(0, -23, 8.5, '#9aa4b2') + `<path d="M-8 -23 h16 M-6 -28 h12 M-6 -18 h12 M0 -31 v16 M-5 -30 v14 M5 -30 v14" stroke="#7d8794" stroke-width=".9"/>` + R(-6, -16, 12, 3, 1, '#d9a44a') + lum(-3, -27, 3, 2, 0.45));
function undita() {
  return umbra(24, 3) + E(-28, -3, 10, 5, '#9aa4b2') + L('M-34 0 L-14 -24', '#7c4e2b', 4) + L('M-14 -24 L36 -70', '#a36a3d', 2.4) + C(-18, -14, 4.5, '#8c96a3') + C(-18, -14, 1.6, '#5f6677')
    + L('M36 -70 Q46 -44 42 -16', '#e9eef4', 1) + `<g class="il-pluteste">${E(42, -15, 3.4, 4, '#fbf8f2')}${P('M38.6 -15 A3.4 4 0 0 1 45.4 -15Z', '#e05a6a')}${L('M42 -19 v-4', '#5b3a23', 1)}</g>`;
}
const eprubeta = () => R(-13, -14, 3, 14, 1, '#8a5a34') + R(10, -14, 3, 14, 1, '#8a5a34') + P('M-5 -34 L-5 -5 A5 5 0 0 0 5 -5 L5 -34Z', '#e9f1f8', OP(0.9)) + P('M-5 -18 L-5 -5 A5 5 0 0 0 5 -5 L5 -18Z', '#7fc77a')
  + R(-6.5, -36, 13, 3, 1.5, '#cfd8e6') + `<g fill="#fff" opacity=".8" class="il-pluteste">${C(-1, -12, 1.6)}${C(2, -22, 1.2)}${C(-1, -27, 0.9)}</g>` + R(-15, -16, 30, 4, 2, '#a36a3d') + R(-3.6, -32, 1.6, 26, 0.8, '#fff', OP(0.6));
const stilou = () => G('translate(0 -14) rotate(40)', R(-3.6, -20, 7.2, 24, 3.6, '#2f4572') + R(-3.7, -10, 7.4, 3, 0, '#d9a44a') + L('M2.5 -18 v8', '#d9a44a', 1.2) + P('M-3 4 L0 15 L3 4Z', '#d9a44a') + L('M0 7 v6', '#7c5a24', 0.8) + R(-2.4, -18, 1.6, 20, 0.8, '#fff', OP(0.3)));
const pana = () => G('translate(2 -16)', P('M0 2 C2 -12 10 -26 20 -34 C18 -20 10 -6 2 4Z', '#f4efe6') + L('M1 4 C6 -10 12 -22 20 -34', '#c9bba4', 1.2) + L('M5 -6 l5 -1 M8 -14 l5 -1 M12 -22 l4 0', '#ddd2bf', 1)) + R(-12, -12, 24, 12, 3, '#2f3a52') + R(-6, -16, 12, 5, 1.5, '#2f3a52') + R(-9, -10, 4, 8, 2, '#fff', OP(0.25));
function urna() {
  return umbra(24, 3) + R(-20, -26, 40, 26, 3, '#c48a56') + R(-22, -30, 44, 6, 2, '#a36a3d') + R(-8, -29, 16, 2.4, 1, '#4a3020') + R(6, -26, 14, 26, 2, '#000', OP(0.1))
    + G('rotate(-6 0 -34)', R(-7, -44, 14, 16, 1, '#fbf8f2') + L('M-4 -40 h8 M-4 -36 h6', '#c7ccd4', 1.2)) + R(-14, -18, 28, 4, 1, '#a36a3d', OP(0.5));
}
const ziar = () => G('rotate(-6 0 -10)', P('M-18 -24 L16 -24 L16 0 L-18 0Z', '#efebe2') + R(-15, -21, 28, 4, 1, '#8c96a3') + R(-15, -14, 12, 10, 1, '#9cc3d6') + L('M0 -13 h13 M0 -9 h13 M0 -5 h10 M-15 -2 h28', '#b7bcc8', 1.2) + P('M-18 0 L-18 -24 L-15 -22 L-15 2Z', '#000', OP(0.1)));
function topor() {
  return umbra(24, 3) + R(-20, -20, 40, 20, 4, '#a36a3d') + `<path d="M-14 -16 v14 M-4 -16 v16 M10 -16 v15" stroke="#7c4e2b" stroke-width="1.4"/>` + E(0, -20, 20, 5.5, '#e2b98a') + `<ellipse cx="0" cy="-20" rx="12" ry="3.2" fill="none" stroke="#c9955e" stroke-width="1"/>`
    + L('M2 -24 L22 -52', '#c48a56', 4) + P('M-10 -20 C-12 -26 -10 -32 -5 -34 L5 -27 L3 -21Z', '#9aa4b2') + L('M-8 -24 C-9 -28 -7 -31 -5 -32', '#fff', 1, OP(0.5));
}
const uleiTurnat = () => P('M-2 -24 C2 -18 5 -14 5 -8', 'none', ' stroke="#f2c046" stroke-width="2.4" stroke-linecap="round"') + P('M-8 -8 Q5 6 18 -8Z', '#e9e2d3') + E(5, -8, 13, 2.4, '#f2c046')
  + G('translate(-21 -35) rotate(120)', R(-6, -16, 12, 21, 4, '#f6dc8a', OP(0.92)) + R(-2.8, -22, 5.6, 8, 1.5, '#f6dc8a', OP(0.92)) + R(-6, -6, 12, 11, 3, '#f2c046') + R(-3.4, -23, 6.8, 2.4, 1, '#e6c66a') + R(-4, -14, 2, 15, 1, '#fff', OP(0.5)));
const plamani = () => R(-2.5, -36, 5, 13, 2, '#e9b9b0') + L('M0 -24 L-6 -18 M0 -24 L6 -18', '#e9b9b0', 3)
  + P('M-3 -20 C-6 -26 -17 -27 -21 -16 C-25 -4 -21 2 -12 2 C-6 2 -3 -2 -3 -8Z', '#f2a0a8') + P('M3 -20 C6 -26 17 -27 21 -16 C25 -4 21 2 12 2 C6 2 3 -2 3 -8Z', '#ee93a0')
  + lum(-15, -16, 3, 5, 0.4, 20) + lum(11, -16, 2.4, 4, 0.3, -20) + L('M-10 -12 l-5 4 M10 -12 l5 4', '#d97a88', 1.2);

// ================================================================ PIESELE
const ob = (nume, h, desen, loc = 'jos') => ({ nume, tip: 'obiect', loc, h, desen: (o = {}) => curat(desen(o)) });
const cer = (nume, h, desen) => ({ nume, tip: 'cer', h, desen: () => curat(desen()) });

export default {
  // --- cele mai folosite
  '🛡️': ob('scut', 50, scut),
  '🌊': ob('val de mare', 76, val),
  '🏛️': ob('templu antic', 136, templuAntic),
  '🏔️': ob('munte cu zăpadă', 150, munteZapada),
  '🏡': ob('casă cu grădină', 92, gospodarie),
  '🏰': ob('cetate', 150, cetate),
  '⛪': ob('biserică de lemn', 160, bisericaLemn),
  '🇷🇴': ob('steagul României', 112, steagRo),
  '⚔️': ob('săbii încrucișate (blazon)', 54, sabiiBlazon),
  '🧑‍🔧': omAdev('meșter', (v) => ({ baza: '👨', vb: v + 1, sus: alege(['#c9634f', '#6f8fb0', '#7c9a6e', '#e8dcc6'], v), jos: '#5c5a4a', pantofi: '#5b3a23', peste: sortPiele, capPeste: sapcaMester, inMana: ciocan, brat: 'tine' })),
  '🏹': ob('arc de vânătoare', 56, arc2),
  '🐪': { nume: 'cămilă', tip: 'personaj', h: 125, desen: (o = {}) => camila(o), cap: (o = {}) => G('translate(0 8)', curat(capCamila(o))) },
  '🏠': ob('casă', 100, () => umbra(60, 5) + casaSat()),
  '💻': ob('laptop', 46, laptop),
  '🪖': omAdev('ostaș', (v) => ({ baza: '👨', vb: v + 2, sus: '#7d876a', jos: '#6b7458', jambiere: '#a39f88', pantofi: '#4a3a2c', fel: 'palton', guler: '#6b7458', peste: echipOstas, capPeste: cascaOstas })),
  '🕌': ob('moschee', 150, moschee),
  '🧲': ob('magnet', 30, magnet, 'mana'),
  '🌋': ob('vulcan', 156, vulcan),
  '🏝️': ob('insulă', 100, insula),
  '🐫': { nume: 'cămilă cu două cocoașe', tip: 'personaj', h: 125, desen: (o = {}) => camila(o, true), cap: (o = {}) => G('translate(0 8)', curat(capCamila(o, CAMILA2))) },
  '🏭': ob('fabrică', 150, fabrica),
  '💰': ob('sac cu bani', 38, sacBani),
  '🛞': ob('roată', 40, roata),
  '⛰️': ob('munte', 132, munteStanca),
  '🏞️': ob('vale cu râu', 110, peisajRau),
  '🌄': ob('răsărit la munte', 134, rasaritMunte),
  '🎆': cer('artificii', 60, artificii),
  '📡': ob('antenă', 132, antena),
  '🏢': ob('bloc', 158, bloc),
  '🧂': ob('solniță', 28, solnita, 'mana'),
  '🦴': ob('oase', 18, oase),
  '🏘️': ob('case de sat', 100, catun),
  '🏖️': ob('plajă', 86, plaja),
  '🌅': cer('soare la răsărit', 60, soareRasare),
  '🕍': ob('sinagogă', 144, sinagoga),
  '🧘': { nume: 'om care meditează', tip: 'personaj', h: 115, desen: meditatie, cap: (o = {}) => curat(OAMENI['👨'].cap({ ...o, v: (o.v | 0) + 4 })) },
  '🫁': ob('plămâni', 36, plamani, 'mana'),
  '🦟': { nume: 'țânțar', tip: 'personaj', h: 14, desen: tantar },
  '🧑‍🔬': omAdev('cercetător', (v) => ({ baza: v & 1 ? '👩' : '👨', vb: v + 3, sus: '#f4f1ea', jos: '#55606f', pantofi: '#5b3a23', fel: 'palton', guler: alege(['#8aa6e0', '#7fb38f', '#e07a6a'], v), peste: halat(alege(['#8aa6e0', '#7fb38f', '#e07a6a'], v)), capPeste: cascaSpeo, inMana: lanterna, brat: 'tine' })),
  '📸': ob('aparat foto cu bliț', 32, aparatBlit, 'mana'),
  '📯': ob('bucium', 48, bucium),
  '🗿': ob('monument (columnă)', 160, columna),
  '🏫': ob('școală', 124, scoala),
  '🧍': omAdev('om care stă la coadă', (v) => ({ baza: v & 1 ? '👩' : '👨', vb: v + 5, sus: alege(['#8a6f5a', '#6f7f99', '#7a6a8a', '#6b7a62'], v), jos: '#4f5464', pantofi: '#4a3a2c', fel: 'palton', peste: nasturiPalton, capPeste: v & 2 ? caciulaBlana(alege(['#5b4436', '#4a4a52'], v)) : '', inMana: sacosa })),
  '🏕️': ob('tabără cu corturi', 76, tabara),
  '📔': ob('jurnal', 30, jurnal, 'mana'),
  '⛏️': ob('târnăcop', 50, tarnacop),
  '🐂': { nume: 'bou', tip: 'personaj', h: 115, desen: bou, cap: (o = {}) => curat(capBou(o)) },
  '🩹': ob('plasture', 14, plasture, 'mana'),
  '💍': ob('inel', 20, inel, 'mana'),
  '🛕': ob('templu hindus', 144, templuHindus),
  '⛈️': cer('furtună cu ploaie', 60, furtunaPloaie),
  '🫘': ob('boabe de fasole', 14, fasole, 'mana'),
  '📐': ob('echer', 28, echer, 'mana'),
  '🔌': ob('ștecher', 32, stecher, 'mana'),
  '🎤': ob('microfon', 32, microfon, 'mana'),
  '🖥️': ob('calculator', 48, calculator),
  '🕳️': ob('groapă', 14, gaura),
  '🎣': ob('undiță', 70, undita),
  '🏟️': ob('arenă romană', 100, arena),
  '🧪': ob('eprubetă', 36, eprubeta, 'mana'),
  '🖋️': ob('stilou', 32, stilou, 'mana'),
  '🚩': ob('steag roșu', 94, steagRosu),
  '🗳️': ob('urnă de vot', 44, urna),
  '📰': ob('ziar', 26, ziar, 'mana'),
  '🧑‍🦱': omAdev('om cu păr creț', (v) => ({ baza: '👨', vb: v + 6, sus: '#f4efe6', fel: 'tunica', picioare: 'piele', pantofi: '#8a5a34', guler: '#e4ddd0', peste: (G2) => tivTunica(G2) + centuraSfoara(G2), capSub: bucle(alege(PARCRET, v)), capPeste: bucleFata(alege(PARCRET, v)) })),
  '🪓': ob('topor în butuc', 52, topor),
  '✒️': ob('pană de scris și călimară', 36, pana, 'mana'),
  '🇺🇸': ob('steagul SUA', 112, steagSua),
  '🪰': { nume: 'muscă', tip: 'personaj', h: 12, desen: musca },
  '🫗': ob('ulei turnat', 34, uleiTurnat, 'mana'),
  '🌩️': cer('nor cu fulgere', 60, furtunaFulger),
  '🤷': omAdev('om care ridică din umeri', (v, o) => ({ baza: '👨', vb: v + 7, sus: alege(['#8aa6e0', '#e07a6a', '#7fb38f', '#f2c46d'], v), jos: '#5c5a4a', pantofi: '#5b3a23', brat: 'ridica', fata: 'neutru' }), 150),
};

// 🌲 Animalele pădurii (și câteva animale de departe), pentru ilustrațiile poveștilor.
// Stilul e cel al mostrei („Ursulețul care număra stelele”): forme rotunde, plate, fețe mari și blânde.
// Corpurile privesc spre dreapta, fețele spre noi. Contractul pieselor e în ../README.md.
import { ochi, gura, obraji, umbra, uid, alege } from '../baza.mjs';

// ---------------------------------------------------------------- ajutoare
const r = (n) => Math.round(n * 10) / 10;
const G = (x, y, s, c, rot = 0) => `<g transform="translate(${r(x)} ${r(y)})${rot ? ` rotate(${rot})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${c}</g>`;
const OGL = (c) => `<g transform="scale(-1 1)">${c}</g>`;
const pereche = (c) => c + OGL(c);
const resp = (c) => `<g class="il-respira">${c}</g>`;
/** Starea: la „doarme” ochii sunt mereu închiși. */
const st = (o = {}) => ({ ochi: o.poza === 'doarme' ? 'inchisi' : (o.ochi || 'deschisi'), fata: o.fata || 'zambet', poza: o.poza || 'sta', v: o.v | 0 });
const nas = (y, rx = 6, ry = 4.5, c = '#2a1a10') => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/><ellipse cx="${r(-rx * 0.3)}" cy="${r(y - ry * 0.35)}" rx="${r(rx * 0.35)}" ry="${r(ry * 0.3)}" fill="#fff" opacity=".55"/>`;
const lum = (x, y, rx, ry) => `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(rx)}" ry="${r(ry)}" fill="#fff" opacity=".28"/>`;
/** Umbra de jos a unui oval (a doua formă, mai închisă). */
const umbOval = (cx, cy, rx, ry, c, op = 0.3) => `<path d="M${r(cx - rx)} ${r(cy)}a${r(rx)} ${r(ry)} 0 0 0 ${r(2 * rx)} 0a${r(rx)} ${r(ry * 0.65)} 0 0 1 ${r(-2 * rx)} 0" fill="${c}" opacity="${op}"/>`;
/** Ochi pe un disc deschis (bufniță, bursuc, panda: ochiul închis la culoare ar dispărea pe blana închisă). */
const ochiDisc = (dx, y, s, { r: ro = 5, rd = 8.5, disc = '#fbf6ea', inchis = '#2a1a10' } = {}) => s.ochi === 'inchisi'
  ? ochi(dx, y, { stare: 'inchisi', r: ro, culoare: inchis })
  : `<circle cx="${-dx}" cy="${y}" r="${rd}" fill="${disc}"/><circle cx="${dx}" cy="${y}" r="${rd}" fill="${disc}"/>${ochi(dx, y, { stare: s.ochi, r: ro, pleoapa: disc })}`;
const gene = (dx, y, ro, s) => s.ochi === 'deschisi' ? pereche(`<path d="M${r(-dx - ro * 0.9)} ${r(y - ro * 0.9)} l-3.5 -2.5 M${r(-dx - ro * 1.1)} ${r(y - ro * 0.3)} l-4 -0.5" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round"/>`) : '';
const mustati = (x, y, c = '#6d4326') => pereche(`<path d="M${-x} ${y} l-14 -3 M${-x} ${y + 3} l-14 2" stroke="${c}" stroke-width="1" stroke-linecap="round" opacity=".7"/>`);
/** Țepii (ariciul): un contur zimțat pe un arc de elipsă. */
function tepi(cx, cy, rx, ry, n, a0, a1, L) {
  const p = [];
  for (let i = 0; i <= n * 2; i++) {
    const a = a0 + ((a1 - a0) * i) / (n * 2);
    const k = i % 2 ? L : 0;
    p.push(`${r(cx + (rx + k) * Math.cos(a))} ${r(cy + (ry + k) * Math.sin(a))}`);
  }
  return p.join(' L');
}
/** Coada culcată în fața corpului (vulpe, lup), cu vârful de altă culoare. */
function coadaJos(cx, W2, B, U, varf, x1) {
  const a = r(cx - W2 + 4), b = r(x1);
  const d = `M${a} -16C${r(a - 8)} -8 ${r(a - 2)} 0 ${r(a + 10)} 0L${b} 0C${r(b + 8)} 0 ${r(b + 10)} -8 ${r(b + 4)} -12C${r(b - 8)} -13 ${r(a + 10)} -12 ${a} -16Z`;
  return `<path d="${d}" fill="${U}" opacity=".5" transform="translate(0 1.5)"/><path d="${d}" fill="${B}"/>` + clip(`<path d="${d}"/>`, `<circle cx="${r(b + 4)}" cy="-5" r="8" fill="${varf}"/>`)
    + `<path d="M${r(b + 4)} -12C${r(b - 8)} -13 ${r(a + 10)} -12 ${a} -16" stroke="${U}" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/>`;
}
const clip = (forma, continut) => { const c = uid('ap'); return `<clipPath id="${c}">${forma}</clipPath><g clip-path="url(#${c})">${continut}</g>`; };

// ---------------------------------------------------------------- corpuri comune
/**
 * Un patruped din profil, cu fața spre noi. P: W, R (jumătățile corpului), L (picioarele), lw (grosimea lor),
 * B/U (blana, umbra), burta, jos (șosete), copita, cap(s), cs (scara capului), hx/hy (unde stă capul),
 * gat (grosimea gâtului), coada(by), peste(by) (pete, dungi), plus pentru somn: W2, R2, coadaC(W2,R2,cx), hyD.
 */
function patruped(o, P) {
  const s = st(o);
  if (s.poza === 'doarme') return culcat(s, P);
  const { W, R, L, lw = 8, B, U } = P;
  const by = r(-(L + R * 0.7)), m = s.poza === 'merge';
  const py = r(by + R * 0.2);
  const pic = (x, c, u) => `<g${u ? ` transform="rotate(${u} ${r(x)} ${py})"` : ''}><rect x="${r(x - lw / 2)}" y="${py}" width="${lw}" height="${r(-py)}" rx="${r(lw / 2)}" fill="${c}"/>`
    + (P.jos ? `<rect x="${r(x - lw / 2)}" y="${r(-L * 0.45)}" width="${lw}" height="${r(L * 0.45)}" rx="${r(lw / 2)}" fill="${P.jos}"/>` : '')
    + (P.copita ? `<rect x="${r(x - lw / 2 - 0.5)}" y="${r(-lw * 0.6)}" width="${lw + 1}" height="${r(lw * 0.6)}" rx="1.5" fill="${P.copita}"/>` : '') + '</g>';
  const xf = W * 0.58, xb = -W * 0.6, d = lw * (P.d || 0.85);
  const corp = `<ellipse cx="0" cy="${by}" rx="${W}" ry="${R}" fill="${B}"/>${umbOval(0, by, W, R, U)}`
    + (P.burta ? `<ellipse cx="${r(W * 0.12)}" cy="${r(by + R * 0.5)}" rx="${r(W * 0.6)}" ry="${r(R * 0.36)}" fill="${P.burta}"/>` : '')
    + (P.peste ? clip(`<ellipse cx="0" cy="${by}" rx="${W}" ry="${R}"/>`, P.peste(by)) : '')
    + lum(-W * 0.3, by - R * 0.6, W * 0.3, R * 0.16);
  const gat = P.gat ? `<path d="M${r(W * 0.45)} ${r(by - R * 0.1)} L${P.hx} ${P.hy}" stroke="${B}" stroke-width="${P.gat}" stroke-linecap="round"/>${P.gatX ? P.gatX(by) : ''}` : '';
  const c = pic(xb + d, U, m ? -14 : 0) + pic(xf + d, U, m ? 14 : 0) + (P.coada ? P.coada(by) : '')
    + pic(xb, B, m ? 16 : 0) + pic(xf, B, m ? -18 : 0) + corp + gat + G(P.hx, P.hy, P.cs, P.cap(s));
  return umbra(W + 8, 5) + resp(c);
}
/** Animalul culcat, ghemuit, cu capul pe lăbuțe și ochii închiși. */
function culcat(s, P) {
  const { B, U } = P;
  const W2 = P.W2 || Math.min(46, P.W * 1.1), R2 = P.R2 || Math.min(24, P.R * 1.15);
  const cx = -W2 * 0.15, cy = -R2;
  const cs = P.csD || P.cs, hr = 40 * cs;
  const hx = P.hxD ?? cx + W2 * 0.72, hy = P.hyD ?? -hr * 0.92;
  const laba = P.jos || B;
  const gat = P.hyD ? `<path d="M${r(cx + W2 * 0.5)} ${r(cy)} L${r(hx)} ${r(hy)}" stroke="${B}" stroke-width="${P.gat || 12}" stroke-linecap="round"/>` : '';
  const c = `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(W2)}" ry="${r(R2)}" fill="${B}"/>${umbOval(cx, cy, W2, R2, U)}`
    + `<ellipse cx="${r(cx - W2 * 0.45)}" cy="${r(cy + R2 * 0.18)}" rx="${r(W2 * 0.4)}" ry="${r(R2 * 0.72)}" fill="${U}" opacity=".25"/>`
    + (P.peste ? clip(`<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(W2)}" ry="${r(R2)}"/>`, P.peste(cy)) : '')
    + lum(cx - W2 * 0.2, cy - R2 * 0.6, W2 * 0.3, R2 * 0.15)
    + (P.coadaC ? P.coadaC(W2, R2, cx) : '') + gat
    + [hx - hr * 0.7, hx + hr * 0.62].map((x) => `<ellipse cx="${r(x)}" cy="-3.5" rx="${r(hr * 0.34)}" ry="${r(hr * 0.18)}" fill="${laba}"/>` + (P.copita ? `<ellipse cx="${r(x + hr * 0.36)}" cy="-3.5" rx="${r(hr * 0.12)}" ry="${r(hr * 0.17)}" fill="${P.copita}"/>` : '')).join('')
    + G(hx, hy, cs, P.cap(s), 7);
  return umbra(W2 + 6, 5, 0) + resp(c);
}

// ---------------------------------------------------------------- 🐻 ursul (după mostră), ursul alb, panda, koala
const URS = { B: '#9b6236', U: '#7a4a27', A: '#e3b98a' };
const URS_ALB = { B: '#f1eee6', U: '#a9b4c4', A: '#fbfaf6', In: '#d9dde4' };
function capUrs(s, P = URS) {
  const { B, U, A } = P;
  return `<circle cx="-30" cy="-30" r="14" fill="${B}"/><circle cx="30" cy="-30" r="14" fill="${B}"/><circle cx="-30" cy="-30" r="7" fill="${P.In || A}"/><circle cx="30" cy="-30" r="7" fill="${P.In || A}"/>`
    + `<circle r="38" fill="${B}"/>${umbOval(0, 4, 38, 38, U, 0.35)}<ellipse cy="10" rx="18" ry="14" fill="${A}"/>${nas(3, 7, 5)}`
    + ochi(12, -7, { stare: s.ochi, r: 5, pleoapa: B }) + gura(15, { fata: s.fata, l: 7 }) + obraji(24, 10, 6);
}
function capPanda(s) {
  const N = '#2f2a2e', W = '#f7f4ee';
  return `<circle cx="-29" cy="-29" r="13" fill="${N}"/><circle cx="29" cy="-29" r="13" fill="${N}"/><circle r="38" fill="${W}"/>${umbOval(0, 4, 38, 38, '#b9bec8', 0.35)}`
    + pereche(`<ellipse cx="-13" cy="-5" rx="10" ry="13" fill="${N}" transform="rotate(30 -13 -5)"/>`)
    + `<ellipse cy="11" rx="16" ry="12" fill="#fff"/>${nas(5, 6.5, 4.5, N)}` + ochiDisc(12, -6, s, { r: 3.8, rd: 5.8, disc: '#fff', inchis: '#fff' })
    + gura(15, { fata: s.fata, l: 6 }) + obraji(25, 10, 5.5);
}
function capKoala(s) {
  const B = '#9aa2ad', U = '#7b8390', A = '#eef0f3';
  return pereche(`<circle cx="-32" cy="-20" r="18" fill="${B}"/><circle cx="-32" cy="-20" r="11" fill="${A}"/>`)
    + `<ellipse cy="2" rx="35" ry="32" fill="${B}"/>${umbOval(0, 4, 35, 32, U)}<ellipse cy="14" rx="18" ry="12" fill="#c3c8cf"/>`
    + ochi(16, -6, { stare: s.ochi, r: 4.8, pleoapa: B }) + `<ellipse cx="0" cy="6" rx="9" ry="12" fill="#3a3436"/><ellipse cx="-3" cy="1" rx="2.5" ry="3.5" fill="#fff" opacity=".45"/>`
    + gura(22, { fata: s.fata, l: 5 }) + obraji(24, 10, 5);
}
/** Ursul în picioare (din mostră), cu pas la „merge”. scala: 1 = ursul mostrei (~148 de unități). */
function ursCorp(o, P, capF, sc, extra = {}) {
  const s = st(o), { B, U, A } = P, m = s.poza === 'merge';
  if (s.poza === 'doarme') {
    const c = `<ellipse cx="-12" cy="-24" rx="46" ry="24" fill="${B}"/>${umbOval(-12, -24, 46, 24, U)}`
      + `<ellipse cx="-34" cy="-20" rx="18" ry="17" fill="${U}" opacity=".3"/><ellipse cx="-50" cy="-10" rx="7" ry="8" fill="${P.M || A}"/>`
      + lum(-20, -42, 16, 4)
      + `<ellipse cx="10" cy="-6" rx="13" ry="6.5" fill="${P.M || B}"/><ellipse cx="46" cy="-6" rx="12" ry="6" fill="${P.M || B}"/>`
      + G(28, -30, 0.68, capF(s), 8);
    return G(0, 0, r(sc / 0.82), umbra(54, 5) + resp(c));
  }
  const M = P.M || U, bM = P.M || B;
  const brat = (x, u) => `<ellipse cx="${x}" cy="-50" rx="10" ry="20" fill="${bM}" transform="rotate(${u} ${x} -50)"/>`;
  const c = `<ellipse cx="${m ? -20 : -16}" cy="${m ? -10 : -8}" rx="13" ry="9" fill="${M}"/><ellipse cx="${m ? 20 : 16}" cy="-8" rx="13" ry="9" fill="${M}"/>`
    + `<ellipse cx="0" cy="-44" rx="32" ry="38" fill="${B}"/>${umbOval(0, -44, 32, 38, U, 0.25)}<ellipse cx="0" cy="-38" rx="20" ry="24" fill="${A}" opacity=".9"/>${extra.burta || ''}`
    + brat(-30, m ? 34 : 20) + brat(30, m ? -36 : -20) + G(0, -104, 1, capF(s));
  return G(0, 0, sc, `<ellipse cx="0" cy="0" rx="36" ry="6" fill="#000" opacity=".22"/>` + resp(c));
}
const urs = (o) => ursCorp(o, URS, (s) => capUrs(s), 0.82);
const ursAlb = (o) => ursCorp(o, URS_ALB, (s) => capUrs(s, URS_ALB), 0.82);

// ---------------------------------------------------------------- capetele (centrate în 0,0, raza ~40)
function capVulpe(s) {
  const B = '#e2793a', A = '#fdf3e4';
  return pereche(`<path d="M-38 -6 L-31 -54 L-6 -30Z" fill="${B}"/><path d="M-32 -14 L-29 -43 L-14 -30Z" fill="#f7cdb0"/><path d="M-31 -54 L-33.5 -42 L-23 -46Z" fill="#4a2c1a"/>`)
    + `<path d="M0 -32C26 -32 40 -15 43 4C34 13 20 26 0 32C-20 26 -34 13 -43 4C-40 -15 -26 -32 0 -32Z" fill="${B}"/>`
    + `<path d="M-43 4C-30 1 -15 5 0 13C15 5 30 1 43 4C34 15 20 27 0 32C-20 27 -34 15 -43 4Z" fill="${A}"/>`
    + lum(-12, -20, 9, 4) + ochi(14, -6, { stare: s.ochi, r: 5.5, pleoapa: B }) + nas(15, 6, 4.5) + gura(21, { fata: s.fata, l: 4.5 }) + obraji(25, 8, 5);
}
function capLup(s) {
  const B = '#8f99aa', U = '#6f798a', A = '#eef0f3';
  return pereche(`<path d="M-37 -8 L-30 -52 L-8 -32Z" fill="${B}"/><path d="M-31 -16 L-28.5 -42 L-15 -32Z" fill="#dcc6c4"/>`)
    + `<path d="M0 -34C24 -34 37 -18 38 -2L46 4L38 9L42 15L32 17C24 27 12 32 0 32C-12 32 -24 27 -32 17L-42 15L-38 9L-46 4L-38 -2C-37 -18 -24 -34 0 -34Z" fill="${B}"/>`
    + `<path d="M-7 -34Q0 -16 7 -34Z" fill="${U}" opacity=".5"/>`
    + `<path d="M-31 6C-20 1 -9 7 0 7C9 7 20 1 31 6C27 22 13 31 0 31C-13 31 -27 22 -31 6Z" fill="${A}"/>`
    + pereche(`<ellipse cx="-14" cy="-17" rx="4.5" ry="2.2" fill="#c3cad5"/>`)
    + ochi(14, -6, { stare: s.ochi, r: 6, pleoapa: B }) + nas(12, 7, 5) + gura(20, { fata: s.fata, l: 5 }) + obraji(25, 9, 4.5);
}
function capCaprioara(s) {
  const B = '#b9773f', A = '#f4e1c3';
  return pereche(`<ellipse cx="-34" cy="-20" rx="17" ry="8.5" fill="${B}" transform="rotate(-28 -34 -20)"/><ellipse cx="-34" cy="-20" rx="11" ry="4.5" fill="#f2c4a8" transform="rotate(-28 -34 -20)"/>`)
    + `<ellipse cy="-2" rx="29" ry="32" fill="${B}"/>${umbOval(0, -2, 29, 32, '#965a2c', 0.25)}<path d="M0 -31Q8 -14 0 -6Q-8 -14 0 -31Z" fill="${A}" opacity=".55"/>`
    + `<ellipse cy="17" rx="17" ry="13" fill="${A}"/>` + ochi(13, -6, { stare: s.ochi, r: 6.5, pleoapa: B }) + gene(13, -6, 6.5, s)
    + nas(12, 6.5, 4.5) + gura(20, { fata: s.fata, l: 4.5 }) + obraji(21, 7, 4.5);
}
function capVeverita(s) {
  const B = '#cf6a30', A = '#f8e0bd';
  return pereche(`<path d="M-30 -14 L-31 -50 Q-20 -46 -12 -28Z" fill="${B}"/><path d="M-27 -20 L-28 -42 Q-21 -38 -16 -28Z" fill="#f2b89a"/><path d="M-31 -50 q-5 -7 0 -12 M-31 -50 q2 -8 8 -10" stroke="${B}" stroke-width="3" fill="none" stroke-linecap="round"/>`)
    + `<circle r="32" fill="${B}"/>${umbOval(0, 2, 32, 30, '#a9501f', 0.25)}` + pereche(`<ellipse cx="-16" cy="13" rx="13" ry="10" fill="${A}"/>`) + `<ellipse cy="10" rx="11" ry="9" fill="${A}"/>`
    + lum(-10, -18, 8, 3.5) + ochi(13, -6, { stare: s.ochi, r: 6.5, pleoapa: B }) + nas(6, 4, 3, '#5a2e1e') + gura(12, { fata: s.fata, l: 4 }) + obraji(22, 6, 4.5);
}
function capCastor(s) {
  const B = '#8d5b36', U = '#6d4326', A = '#d9b48c';
  return pereche(`<circle cx="-27" cy="-24" r="8" fill="${B}"/><circle cx="-27" cy="-24" r="4" fill="${U}"/>`)
    + `<ellipse rx="33" ry="31" fill="${B}"/>${umbOval(0, 2, 33, 29, U, 0.3)}<ellipse cy="13" rx="19" ry="13" fill="${A}"/>` + lum(-11, -18, 9, 4)
    + ochi(13, -8, { stare: s.ochi, r: 5.5, pleoapa: B }) + nas(6, 7, 4.5) + gura(13, { fata: s.fata, l: 5 })
    + `<rect x="-5" y="16" width="10" height="9" rx="2" fill="#fffaf0"/><path d="M0 16.5v8" stroke="#d9cbb0" stroke-width="1"/>`
    + pereche('<circle cx="-12" cy="12" r=".9" fill="#6d4326"/><circle cx="-14" cy="16" r=".9" fill="#6d4326"/>') + obraji(24, 4, 4.5);
}
function capVidra(s) {
  const B = '#7d5537', U = '#5f3e27', A = '#ecd5b5';
  return pereche(`<circle cx="-28" cy="-16" r="7" fill="${B}"/><circle cx="-28" cy="-16" r="3.5" fill="${U}"/>`)
    + `<ellipse rx="34" ry="28" fill="${B}"/><path d="M-32 4C-20 -4 20 -4 32 4C28 22 14 29 0 29C-14 29 -28 22 -32 4Z" fill="${A}"/>`
    + pereche(`<circle cx="-7" cy="13" r="8" fill="#f6e7d1"/>`) + lum(-12, -19, 8, 3)
    + ochi(13, -6, { stare: s.ochi, r: 5.5, pleoapa: B }) + nas(7, 6, 4.2, '#3a2418') + gura(17, { fata: s.fata, l: 4 }) + mustati(10, 13, '#9b7656') + obraji(24, 5, 4.5);
}
function capBursuc(s) {
  const W = '#f5f2ea', D = '#34302e';
  return pereche(`<ellipse cx="-26" cy="-23" rx="8.5" ry="7.5" fill="${W}"/><ellipse cx="-26" cy="-22" rx="5.5" ry="5" fill="${D}"/>`)
    + `<path d="M0 -30C24 -30 36 -14 36 2C36 20 16 34 0 34C-16 34 -36 20 -36 2C-36 -14 -24 -30 0 -30Z" fill="${W}"/>`
    + pereche(`<path d="M-31 -10C-34 2 -30 10 -24 16C-28 8 -30 0 -31 -10Z" fill="#9a9ba2"/><path d="M-20 -30C-14 -28 -9 -14 -8 -2C-7 10 -5 18 -3 25C-11 21 -19 10 -22 -2C-25 -14 -26 -26 -20 -30Z" fill="${D}"/>`)
    + ochiDisc(14, -5, s, { r: 4, rd: 6.5, disc: '#fbf8f2', inchis: '#f5f2ea' }) + nas(25, 6.5, 4.5, D) + gura(30, { fata: s.fata, l: 3.5 }) + obraji(22, 14, 4);
}
function capMistret(s) {
  const B = '#7a5338', U = '#5a3b27', S = '#c99579', D = '#4a3122';
  return pereche(`<path d="M-26 -16 L-40 -40 L-12 -28Z" fill="${B}"/><path d="M-26 -21 L-35 -36 L-17 -28Z" fill="#b07d62"/>`)
    + `<path d="M-10 -28 L-7 -42 L-3 -31 L1 -44 L4 -31 L9 -40 L11 -27Z" fill="${D}"/>`
    + `<ellipse rx="34" ry="30" fill="${B}"/>${umbOval(0, 0, 34, 30, U, 0.3)}` + lum(-12, -18, 9, 4)
    + ochi(14, -9, { stare: s.ochi, r: 5, pleoapa: B }) + `<ellipse cy="10" rx="16" ry="12" fill="${S}"/>`
    + pereche(`<ellipse cx="-6" cy="10" rx="2.6" ry="3.8" fill="#7a4a3a"/><path d="M-15 21q-6 -2 -6 -9q3 4 7 5Z" fill="#fff6e6"/>`)
    + gura(25, { fata: s.fata, l: 4.5 }) + obraji(25, 2, 5);
}
function capLiliac(s) {
  const B = '#6b6082', F = '#c9a68b';
  return pereche(`<path d="M-30 -6 L-34 -52 L-8 -26Z" fill="${B}"/><path d="M-28 -12 L-30 -42 L-14 -26Z" fill="#e6a9a9"/>`)
    + `<circle r="30" fill="${B}"/><path d="M-6 -30 L0 -38 L6 -30Z" fill="${B}"/><ellipse cy="6" rx="22" ry="18" fill="${F}"/>`
    + ochi(11, -2, { stare: s.ochi, r: 6, pleoapa: F }) + `<ellipse cy="9" rx="4" ry="3" fill="#4a3040"/>` + gura(14, { fata: s.fata, l: 4 }) + obraji(17, 9, 4);
}
function capBufnita(s) {
  const B = '#8c6a4a', U = '#6b4f34', D = '#fff8e6';
  const cioc = s.fata === 'mirat' || s.fata === 'rade' ? '<path d="M-5 6 L0 12 L5 6Z M-4 14 L0 18 L4 14Z" fill="#e8a23c"/>' : '<path d="M-5 6 L0 16 L5 6Z" fill="#e8a23c"/>';
  return pereche(`<path d="M-30 -18 L-32 -48 L-12 -30Z" fill="${B}"/>`) + `<circle r="36" fill="${B}"/>${umbOval(0, 4, 36, 32, U, 0.3)}`
    + pereche(`<circle cx="-13" cy="-4" r="15" fill="#c2a079"/>`)
    + '<path d="M-12 -24 q3 -3 6 0 M6 -24 q3 -3 6 0 M-3 -28 q3 -3 6 0" stroke="#6b4f34" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
    + ochiDisc(13, -4, s, { r: 6, rd: 11, disc: D }) + cioc + obraji(25, 10, 4.5);
}
function capVultur(s) {
  const W = '#f4efe6', B = '#6e4b32';
  return `<path d="M-30 14Q0 44 30 14L36 34Q0 56 -36 34Z" fill="${B}"/><circle cy="-2" r="34" fill="${W}"/>${umbOval(0, -2, 34, 30, '#c9bda9', 0.35)}`
    + `<path d="M-9 -34 L-5 -43 L-1 -35 L3 -44 L7 -35 L10 -33Z" fill="${W}"/>` + lum(-12, -22, 9, 4)
    + ochi(13, -8, { stare: s.ochi, r: 6, pleoapa: W }) + obraji(22, 6, 4.5)
    + (s.fata === 'mirat' || s.fata === 'rade'
      ? '<path d="M-9 2C-9 -4 9 -4 9 2C9 6 6 9 0 10C-6 9 -9 6 -9 2Z" fill="#f2b63c"/><path d="M-6 13C-4 12 4 12 6 13C5 18 2 21 0 22C-2 21 -5 18 -6 13Z" fill="#e09a26"/>'
      : '<path d="M-9 2C-9 -4 9 -4 9 2C9 10 4 16 0 21C-1 17 -3 15 -6 13C-8 11 -9 6 -9 2Z" fill="#f2b63c"/><path d="M-7 8Q0 12 7 8" stroke="#c98a1e" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
}
function capCioara(s) {
  const B = '#3a4054', S = '#566079';
  return `<circle r="34" fill="${B}"/><path d="M-20 -26Q0 -38 20 -26Q0 -32 -20 -26Z" fill="${S}"/>` + lum(-12, -20, 9, 4)
    + ochiDisc(13, -6, s, { r: 5.5, rd: 9.5, disc: '#eceef3' })
    + (s.fata === 'mirat' || s.fata === 'rade' ? '<path d="M-7 6 L0 4 L7 6 L0 14Z M-5 16 L0 22 L5 16Z" fill="#6a7080"/>' : '<path d="M-7 6Q0 2 7 6L0 22Z" fill="#6a7080"/><path d="M-4 7Q0 5 4 7" stroke="#9aa0ad" stroke-width="1.4" fill="none"/>')
    + obraji(22, 10, 4.5);
}
function capArici(s) {
  const F = '#ecca9c';
  return `<path d="M${tepi(0, 0, 30, 30, 9, Math.PI * 1.02, Math.PI * 1.98, 14)} Z" fill="#7b5b40"/><path d="M${tepi(0, 2, 26, 26, 7, Math.PI * 1.08, Math.PI * 1.92, 8)} Z" fill="#5e4431"/>`
    + pereche(`<circle cx="-22" cy="-12" r="6" fill="#d6ab78"/>`) + `<ellipse cy="4" rx="27" ry="25" fill="${F}"/>${umbOval(0, 4, 27, 25, '#c49564', 0.3)}<ellipse cy="12" rx="12" ry="9" fill="#f6dcb4"/>`
    + ochi(11, -3, { stare: s.ochi, r: 5, pleoapa: F }) + nas(8, 5, 4) + gura(15, { fata: s.fata, l: 4 }) + obraji(18, 7, 4);
}
function capZimbru(s) {
  const B = '#6b4630', M = '#8f6240', D = '#3a2619';
  return pereche(`<path d="M-22 -14Q-50 -14 -48 -40Q-40 -24 -20 -24Z" fill="#d9ccb0"/><path d="M-48 -40Q-46 -32 -42 -29L-45 -28Q-48 -33 -48 -40Z" fill="#8a7c66"/><ellipse cx="-34" cy="-4" rx="10" ry="5" fill="${B}" transform="rotate(18 -34 -4)"/>`)
    + `<circle cx="-16" cy="-24" r="14" fill="${M}"/><circle cx="16" cy="-24" r="14" fill="${M}"/><circle cy="-29" r="16" fill="${M}"/>`
    + `<ellipse rx="28" ry="30" fill="${B}"/>${umbOval(0, 0, 28, 30, D, 0.25)}<path d="M-20 -22Q-10 -10 0 -18Q10 -10 20 -22Q10 -30 0 -28Q-10 -30 -20 -22Z" fill="${M}"/>`
    + `<path d="M-12 25Q0 46 12 25Z" fill="${M}"/><ellipse cy="16" rx="17" ry="12" fill="#4a3022"/>`
    + ochi(13, -4, { stare: s.ochi, r: 5, pleoapa: B }) + nas(12, 7, 4.5, '#24160e') + gura(21, { fata: s.fata, l: 4, culoare: '#e9d6c0' }) + obraji(22, 7, 4);
}
const CAPRE = [
  { B: '#f3efe6', U: '#cfc6b5', A: '#f4ddd2' }, { B: '#a5744b', U: '#845832', A: '#e2c6a4' },
  { B: '#5b4a40', U: '#40332b', A: '#c9b29a' }, { B: '#c9c2b6', U: '#a49c8f', A: '#ece2d6' },
];
function capCapra(s) {
  const { B, U, A } = alege(CAPRE, s.v);
  return pereche(`<path d="M-11 -26Q-14 -50 -30 -54Q-22 -44 -20 -25Z" fill="#d8c7a4"/><path d="M-14 -34l-6 2M-15 -42l-7 1" stroke="#b9a47e" stroke-width="1.4"/><ellipse cx="-33" cy="-8" rx="15" ry="6" fill="${B}" transform="rotate(14 -33 -8)"/><ellipse cx="-33" cy="-8" rx="9" ry="3" fill="#f0b9a8" transform="rotate(14 -33 -8)"/>`)
    + `<ellipse rx="25" ry="31" fill="${B}"/>${umbOval(0, 0, 25, 31, U, 0.3)}<path d="M-6 26Q0 46 6 26Z" fill="${U}"/><ellipse cy="17" rx="16" ry="12" fill="${A}"/>` + lum(-9, -18, 7, 3.5)
    + ochi(12, -6, { stare: s.ochi, r: 5.5, pleoapa: B }) + pereche('<ellipse cx="-5" cy="13" rx="1.8" ry="2.4" fill="#6b4a3a"/>') + gura(21, { fata: s.fata, l: 4 }) + obraji(19, 6, 4);
}
function capGirafa(s) {
  const B = '#f1c15e', A = '#f8e2ad';
  return pereche(`<path d="M-9 -26L-12 -46" stroke="${B}" stroke-width="6" stroke-linecap="round"/><circle cx="-12" cy="-47" r="5" fill="#8a5a30"/><ellipse cx="-30" cy="-14" rx="13" ry="6" fill="${B}" transform="rotate(-20 -30 -14)"/><ellipse cx="-30" cy="-14" rx="8" ry="3" fill="#f0b9a0" transform="rotate(-20 -30 -14)"/>`)
    + `<ellipse rx="26" ry="31" fill="${B}"/>${umbOval(0, 0, 26, 31, '#c8813a', 0.25)}<circle cx="-12" cy="-22" r="4.5" fill="#d9944a"/><circle cx="10" cy="-25" r="3.5" fill="#d9944a"/><circle cx="0" cy="-16" r="3" fill="#d9944a"/>`
    + `<ellipse cy="16" rx="19" ry="14" fill="${A}"/>` + ochi(12, -6, { stare: s.ochi, r: 5.5, pleoapa: B }) + gene(12, -6, 5.5, s)
    + pereche('<ellipse cx="-6" cy="11" rx="1.8" ry="2.6" fill="#8a5a30"/>') + gura(20, { fata: s.fata, l: 4.5 }) + obraji(20, 6, 4);
}
function capLeu(s) {
  const B = '#efb35a', M = '#c4702e', M2 = '#d98a3a';
  let coama = '';
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; coama += `<circle cx="${r(36 * Math.cos(a))}" cy="${r(36 * Math.sin(a) - 2)}" r="14" fill="${M}"/>`; }
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) * Math.PI) / 6; coama += `<circle cx="${r(30 * Math.cos(a))}" cy="${r(30 * Math.sin(a) - 2)}" r="10" fill="${M2}"/>`; }
  return coama + pereche(`<circle cx="-20" cy="-22" r="7.5" fill="${B}"/><circle cx="-20" cy="-22" r="3.5" fill="#d98a5a"/>`)
    + `<circle r="28" fill="${B}"/>` + lum(-10, -16, 7, 3) + pereche('<ellipse cx="-7" cy="12" rx="9" ry="7.5" fill="#fbe3b8"/>')
    + ochi(11, -6, { stare: s.ochi, r: 5, pleoapa: B }) + `<path d="M-6 4h12l-6 6Z" fill="#8a4a30" stroke="#8a4a30" stroke-width="2" stroke-linejoin="round"/>` + gura(16, { fata: s.fata, l: 4 }) + obraji(20, 6, 4.5);
}
function capTigru(s) {
  const B = '#ef8f3a', W = '#fbf3e6', D = '#3a2418';
  return pereche(`<circle cx="-24" cy="-24" r="9" fill="${B}"/><circle cx="-24" cy="-24" r="5" fill="${W}"/>`)
    + `<ellipse rx="34" ry="30" fill="${B}"/>` + pereche(`<ellipse cx="-13" cy="12" rx="15" ry="11" fill="${W}"/><path d="M-34 -4l12 2l-12 4Z M-33 7l10 0l-9 4Z M-12 -27l2 8l4 -1Z" fill="${D}"/><ellipse cx="-14" cy="-17" rx="5" ry="2.5" fill="${W}"/>`)
    + `<path d="M0 -30l-3 8l3 3l3 -3Z" fill="${D}"/>` + ochi(12, -7, { stare: s.ochi, r: 5.5, pleoapa: B })
    + `<path d="M-5 3h10l-5 5Z" fill="#e7807a" stroke="#e7807a" stroke-width="2" stroke-linejoin="round"/>` + gura(14, { fata: s.fata, l: 4 }) + obraji(22, 7, 4.5);
}
function capElefant(s) {
  const B = '#a8b0bf', U = '#8a93a4';
  return pereche(`<ellipse cx="-34" cy="-4" rx="22" ry="26" fill="${B}"/><ellipse cx="-36" cy="-3" rx="14" ry="18" fill="#e8b7b7" opacity=".75"/>`)
    + `<ellipse cy="-6" rx="28" ry="28" fill="${B}"/>${umbOval(0, -6, 28, 28, U, 0.3)}` + lum(-10, -24, 8, 3.5)
    + `<path d="M-8 4L-8 28Q-8 42 4 42Q10 41 9 35Q2 36 3 28L8 4Z" fill="${B}"/><path d="M-7 18h11M-7 25h11M-6 32h9" stroke="${U}" stroke-width="1.4" opacity=".6"/>`
    + ochi(13, -10, { stare: s.ochi, r: 5, pleoapa: B }) + G(16, 10, 1, gura(0, { fata: s.fata, l: 3.5 })) + obraji(20, 4, 5);
}
function capHipopotam(s) {
  const B = '#a99cbc', U = '#8c7fa0', M = '#bdb1cf';
  return pereche(`<ellipse cx="-20" cy="-30" rx="6.5" ry="5.5" fill="${B}"/><ellipse cx="-20" cy="-30" rx="3" ry="2.5" fill="#e6a9b5"/><circle cx="-12" cy="-18" r="9" fill="${B}"/>`)
    + `<ellipse cy="-10" rx="26" ry="22" fill="${B}"/><ellipse cy="12" rx="36" ry="21" fill="${M}"/>${umbOval(0, 12, 36, 21, U, 0.3)}` + lum(-10, -22, 8, 3)
    + ochi(12, -18, { stare: s.ochi, r: 4.5, pleoapa: B }) + pereche('<ellipse cx="-12" cy="2" rx="3" ry="2.4" fill="#7a6d8e"/>') + gura(17, { fata: s.fata, l: 9 }) + obraji(26, 12, 5);
}
function capRinocer(s) {
  const B = '#a6a29a', U = '#86827a';
  return pereche(`<ellipse cx="-22" cy="-30" rx="6" ry="11" fill="${B}" transform="rotate(-22 -22 -30)"/>`)
    + `<ellipse rx="28" ry="30" fill="${B}"/>${umbOval(0, 0, 28, 30, U, 0.3)}<ellipse cy="14" rx="20" ry="15" fill="#bab6ae"/>`
    + `<path d="M-9 8Q-6 -18 6 -30Q2 -10 9 8Z" fill="#f1e7d2"/><path d="M6 -30Q2 -10 9 8L4 8Q0 -12 6 -30Z" fill="#cfc2a6"/><path d="M-5 -16Q-3 -26 2 -30Q0 -22 3 -16Z" fill="#f1e7d2" transform="translate(0 -6)"/>`
    + ochi(17, -9, { stare: s.ochi, r: 4.5, pleoapa: B }) + pereche('<ellipse cx="-7" cy="15" rx="2" ry="2.6" fill="#6e6a62"/>') + gura(23, { fata: s.fata, l: 5 }) + obraji(22, 8, 4.5);
}
function capZebra(s) {
  const W = '#fbfaf6', D = '#2f2b2b';
  return `<path d="M-8 -28L-6 -42L-1 -32L3 -44L6 -31L11 -38L10 -26Z" fill="${D}"/>` + pereche(`<ellipse cx="-20" cy="-30" rx="6" ry="12" fill="${W}" transform="rotate(-25 -20 -30)"/><ellipse cx="-23" cy="-38" rx="4" ry="5" fill="${D}" transform="rotate(-25 -23 -38)"/>`)
    + `<ellipse rx="24" ry="32" fill="${W}"/>${umbOval(0, 0, 24, 32, '#c9c4bc', 0.3)}`
    + clip('<ellipse rx="24" ry="32"/>', `<path d="M-24 -22Q0 -12 24 -22M-24 -12Q0 -4 24 -12M-26 4L-14 6M26 4L14 6M-26 12L-14 12M26 12L14 12" stroke="${D}" stroke-width="3.5" fill="none"/>`)
    + `<ellipse cy="19" rx="17" ry="13" fill="#4a4446"/>` + ochi(12, -2, { stare: s.ochi, r: 5, pleoapa: W }) + pereche('<ellipse cx="-6" cy="16" rx="2" ry="2.6" fill="#1e1a1a"/>')
    + gura(24, { fata: s.fata, l: 4, culoare: '#f2eded' }) + obraji(19, 8, 4);
}
function capLama(s) {
  const B = '#ecdcbc', A = '#f9f1e2';
  return pereche(`<path d="M-13 -26Q-26 -56 -13 -58Q-6 -44 -5 -28Z" fill="${B}"/><path d="M-12 -30Q-20 -50 -13 -52Q-9 -42 -8 -30Z" fill="#e8c2b0"/>`)
    + `<ellipse rx="22" ry="30" fill="${B}"/>${umbOval(0, 0, 22, 30, '#c4a87c', 0.35)}<circle cx="-8" cy="-28" r="8" fill="${A}"/><circle cx="8" cy="-28" r="8" fill="${A}"/><circle cy="-33" r="9" fill="${A}"/>`
    + `<ellipse cy="16" rx="15" ry="12" fill="${A}"/>` + ochi(11, -5, { stare: s.ochi, r: 5, pleoapa: B }) + gene(11, -5, 5, s)
    + '<path d="M-4 11L0 14L4 11" stroke="#6b4a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>' + gura(19, { fata: s.fata, l: 3.5 }) + obraji(17, 6, 4);
}
function capCangur(s) {
  const B = '#c98f5a', A = '#f0d7b5';
  return pereche(`<ellipse cx="-16" cy="-36" rx="8" ry="18" fill="${B}" transform="rotate(-16 -16 -36)"/><ellipse cx="-16" cy="-34" rx="4" ry="12" fill="#ecb9a0" transform="rotate(-16 -16 -34)"/>`)
    + `<ellipse rx="26" ry="28" fill="${B}"/>${umbOval(0, 0, 26, 28, '#a8703f', 0.3)}<ellipse cy="15" rx="15" ry="11" fill="${A}"/>` + lum(-9, -16, 7, 3)
    + ochi(11, -6, { stare: s.ochi, r: 5.5, pleoapa: B }) + nas(10, 4.5, 3.2) + gura(17, { fata: s.fata, l: 4 }) + obraji(19, 6, 4);
}
function capMaimuta(s) {
  const B = '#8a5a3a', F = '#f0caa0';
  return pereche(`<circle cx="-32" cy="0" r="10" fill="${B}"/><circle cx="-32" cy="0" r="6" fill="${F}"/>`)
    + `<circle r="32" fill="${B}"/>` + pereche(`<circle cx="-10" cy="-6" r="12" fill="${F}"/>`) + `<ellipse cy="10" rx="20" ry="15" fill="${F}"/>`
    + ochi(10, -6, { stare: s.ochi, r: 5, pleoapa: F }) + pereche('<ellipse cx="-3" cy="5" rx="1.6" ry="2" fill="#6b4226"/>') + gura(14, { fata: s.fata, l: 6 }) + obraji(19, 8, 4.5);
}
function capCrocodil(s) {
  const B = '#6aa84f', U = '#4f8a3a';
  return pereche(`<circle cx="-15" cy="-24" r="12" fill="${B}"/>`) + `<ellipse cy="-10" rx="32" ry="22" fill="${B}"/><path d="M-20 -6C-20 -10 20 -10 20 -6L18 30C16 40 -16 40 -18 30Z" fill="${B}"/>`
    + `<path d="M-19 14C-14 22 14 22 19 14" stroke="${U}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-15 18l2 4l2 -3M11 18l2 3l2 -4" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>`
    + umbOval(0, 26, 18, 12, U, 0.3) + pereche('<ellipse cx="-6" cy="30" rx="2.4" ry="1.8" fill="#2f5a22"/>') + '<circle cx="-8" cy="-14" r="2" fill="#4f8a3a"/><circle cx="6" cy="-16" r="2" fill="#4f8a3a"/><circle cx="0" cy="-8" r="1.6" fill="#4f8a3a"/>'
    + ochiDisc(15, -25, s, { r: 5, rd: 8, disc: '#f6f1d8' }) + obraji(26, -6, 5) + (s.fata === 'mirat' ? '<ellipse cx="0" cy="18" rx="4" ry="3" fill="#2f5a22"/>' : '');
}

// ---------------------------------------------------------------- 🦔 ariciul
function arici(o) {
  const s = st(o), Q = '#7b5b40', Qd = '#5e4431', F = '#ecca9c', Fd = '#d6ab78';
  if (s.poza === 'doarme') {
    return umbra(26, 4.5) + resp(`<path d="M${tepi(0, -21, 19, 18, 16, 0, Math.PI * 2, 8)} Z" fill="${Q}"/><circle cx="0" cy="-20" r="16" fill="${Qd}"/>`
      + '<path d="M-10 -30l-4 -5M-2 -33l0 -6M7 -31l3 -5M-14 -20l-6 -2M12 -22l5 -3" stroke="#a98262" stroke-width="1.6" stroke-linecap="round"/>'
      + `<ellipse cx="12" cy="-10" rx="11" ry="8" fill="${F}"/><ellipse cx="21" cy="-9" rx="3" ry="2.6" fill="#2a1a10"/>`
      + G(10, -12, 1, ochi(3.5, 0, { stare: 'inchisi', r: 1.8 })) + `<ellipse cx="14" cy="-7" rx="2.5" ry="1.6" fill="#e78a7a" opacity=".5"/>`);
  }
  const m = s.poza === 'merge';
  const corp = `<path d="M${tepi(-4, -16, 26, 15, 11, Math.PI * 0.94, Math.PI * 2.06, 8)} L22 -4 L-30 -4Z" fill="${Q}"/><ellipse cx="-4" cy="-14" rx="23" ry="11" fill="${Qd}"/>`
    + '<path d="M-20 -24l-3 -6M-10 -28l-1 -6M0 -29l1 -6M10 -27l3 -5M-26 -16l-6 -2M-14 -18l-3 -5M-2 -20l0 -5M8 -19l3 -4" stroke="#a98262" stroke-width="1.6" stroke-linecap="round"/>'
    + `<ellipse cx="0" cy="-5" rx="24" ry="5" fill="${Fd}"/>`;
  const fata = `<path d="M6 -24C18 -30 30 -22 40 -13C43 -10 41 -6 37 -6C26 -4 14 -3 7 -7Z" fill="${F}"/><circle cx="11" cy="-25" r="4.5" fill="${Fd}"/>`
    + G(22, -17, 1, ochi(4.6, 0, { stare: s.ochi, r: 2.6, pleoapa: F })) + `<ellipse cx="40" cy="-11" rx="3.2" ry="2.8" fill="#2a1a10"/><circle cx="39" cy="-12" r=".9" fill="#fff" opacity=".6"/>`
    + G(31, -8, 1, gura(0, { fata: s.fata, l: 2.6 })) + `<ellipse cx="27" cy="-12" rx="3" ry="2" fill="#e78a7a" opacity=".5"/>`;
  const pic = `<ellipse cx="${m ? -18 : -14}" cy="-2.5" rx="5" ry="2.6" fill="${Fd}"/><ellipse cx="${m ? 22 : 17}" cy="-2.5" rx="5" ry="2.6" fill="${Fd}"/>`;
  return umbra(30, 4.5) + resp(pic + corp + fata);
}

// ---------------------------------------------------------------- 🐿️ veverița, 🦫 castorul, 🦦 vidra (stau în două lăbuțe)
const VEV = { B: '#cf6a30', U: '#a9501f', A: '#f8e0bd' };
const coadaVev = (x, y, B) => `<path class="il-leagana" d="M${x} ${y}C${x - 22} ${y + 2} ${x - 36} ${y - 16} ${x - 30} ${y - 34}C${x - 26} ${y - 48} ${x - 10} ${y - 56} ${x} ${y - 50}C${x + 6} ${y - 46} ${x + 4} ${y - 38} ${x - 2} ${y - 38}C${x - 10} ${y - 40} ${x - 18} ${y - 34} ${x - 16} ${y - 24}C${x - 14} ${y - 14} ${x - 6} ${y - 10} ${x + 2} ${y - 10}Z" fill="${B}"/><path d="M${x - 4} ${y - 4}C${x - 24} ${y - 6} ${x - 30} ${y - 22} ${x - 25} ${y - 34}C${x - 21} ${y - 44} ${x - 10} ${y - 49} ${x - 3} ${y - 46}" stroke="#e8935a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
function veverita(o) {
  const s = st(o), { B, U, A } = VEV;
  if (s.poza === 'merge') return patruped(o, { W: 15, R: 9, L: 9, lw: 5, B, U, burta: A, cap: capVeverita, cs: 0.42, hx: 16, hy: -30, coada: (by) => coadaVev(-12, by + 4, B) });
  if (s.poza === 'doarme') {
    return umbra(30, 4.5) + resp(`<ellipse cx="-4" cy="-15" rx="24" ry="15" fill="${B}"/>${umbOval(-4, -15, 24, 15, U)}`
      + `<path d="M-28 -10C-34 -34 -2 -46 22 -30C26 -26 26 -22 22 -20C10 -30 -10 -30 -18 -12Z" fill="${B}"/><path d="M-26 -14C-28 -30 -4 -40 16 -30" stroke="#e8935a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`
      + `<ellipse cx="4" cy="-3" rx="6" ry="3" fill="${U}"/><ellipse cx="22" cy="-3" rx="6" ry="3" fill="${U}"/>` + G(13, -14, 0.36, capVeverita(s), 8));
  }
  const c = coadaVev(-6, -6, B)
    + `<ellipse cx="2" cy="-18" rx="13" ry="16" fill="${B}"/><ellipse cx="-5" cy="-10" rx="10" ry="9" fill="${U}" opacity=".35"/><ellipse cx="5" cy="-16" rx="8" ry="11" fill="${A}"/>`
    + `<ellipse cx="-4" cy="-2" rx="7" ry="3" fill="${U}"/><ellipse cx="8" cy="-2" rx="8.5" ry="3.3" fill="${U}"/>`
    + '<ellipse cx="9" cy="-21" rx="4.5" ry="5.5" fill="#b5743a"/><path d="M4.5 -24q4.5 -4 9 0z" fill="#7a4a24" stroke="#7a4a24" stroke-width="1.5" stroke-linejoin="round"/>'
    + `<ellipse cx="5" cy="-20" rx="3" ry="3.5" fill="${B}"/><ellipse cx="13" cy="-20" rx="3" ry="3.5" fill="${B}"/>` + G(4, -36, 0.43, capVeverita(s));
  return umbra(24, 4) + resp(c);
}
const CAS = { B: '#8d5b36', U: '#6d4326', A: '#d9b48c', T: '#5a3e2e' };
const coadaCastor = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="6.5" fill="${CAS.T}" transform="rotate(-6 ${x} ${y})"/><path d="M${x - 10} ${y - 3}l5 6M${x - 4} ${y - 4}l5 7M${x + 2} ${y - 4}l5 7M${x - 12} ${y + 2}l20 -5" stroke="#43301f" stroke-width="1.2" opacity=".6"/>`;
function castor(o) {
  const s = st(o), { B, U, A, T } = CAS;
  if (s.poza === 'merge') return patruped(o, { W: 22, R: 13, L: 7, lw: 7, B, U, burta: A, jos: T, cap: capCastor, cs: 0.44, hx: 22, hy: -28, coada: (by) => coadaCastor(-32, by + 10) });
  if (s.poza === 'doarme') return culcat(s, { W2: 34, R2: 17, B, U, jos: T, cap: capCastor, cs: 0.44, coadaC: (W2, R2, cx) => coadaCastor(cx - W2 - 4, -5) });
  const c = coadaCastor(-24, -5) + `<ellipse cx="2" cy="-20" rx="17" ry="19" fill="${B}"/>${umbOval(2, -20, 17, 19, U)}<ellipse cx="5" cy="-17" rx="11" ry="13" fill="${A}"/>`
    + `<ellipse cx="-5" cy="-2" rx="8" ry="3.5" fill="${T}"/><ellipse cx="10" cy="-2" rx="8.5" ry="3.5" fill="${T}"/><ellipse cx="13" cy="-24" rx="4" ry="7" fill="${B}" transform="rotate(-30 13 -24)"/>`
    + G(3, -40, 0.45, capCastor(s));
  return umbra(30, 4.5, -6) + resp(c);
}
const VID = { B: '#7d5537', U: '#5f3e27', A: '#ecd5b5' };
const coadaVidra = (x, y, B) => `<path d="M${x} ${y - 6}C${x - 14} ${y - 4} ${x - 28} ${y - 4} ${x - 40} ${y - 14}C${x - 32} ${y - 1} ${x - 16} ${y + 2} ${x + 2} ${y}Z" fill="${B}"/>`;
function vidra(o) {
  const s = st(o), { B, U, A } = VID;
  if (s.poza === 'merge') return patruped(o, { W: 25, R: 9, L: 8, lw: 6, B, U, burta: A, cap: capVidra, cs: 0.4, hx: 25, hy: -24, coada: (by) => coadaVidra(-20, by + 4, B) });
  if (s.poza === 'doarme') return culcat(s, { W2: 36, R2: 15, B, U, cap: capVidra, cs: 0.42, coadaC: (W2, R2, cx) => `<path d="M${r(cx - W2 + 6)} -6C${r(cx - W2 - 10)} -2 ${r(cx - 10)} 2 ${r(cx + 14)} -2C${r(cx)} -5 ${r(cx - W2)} -8 ${r(cx - W2 + 6)} -10Z" fill="${B}"/>` });
  const c = coadaVidra(-4, 0, B) + `<ellipse cx="0" cy="-22" rx="12" ry="20" fill="${B}"/>${umbOval(0, -22, 12, 20, U)}<ellipse cx="3" cy="-24" rx="7" ry="14" fill="${A}"/>`
    + `<ellipse cx="-5" cy="-2" rx="6" ry="3" fill="${U}"/><ellipse cx="5" cy="-2" rx="7" ry="3" fill="${U}"/><ellipse cx="5" cy="-30" rx="3.5" ry="3" fill="${B}"/><ellipse cx="11" cy="-29" rx="3.5" ry="3" fill="${B}"/>`
    + G(3, -42, 0.4, capVidra(s));
  return umbra(26, 4, -8) + resp(c);
}

// ---------------------------------------------------------------- păsările: 🦉 bufnița, 🦅 vulturul, 🐦‍⬛ cioara
function bufnitaP(o) {
  const s = st(o), B = '#8c6a4a', U = '#6b4f34', A = '#dcc39c';
  const burta = (cy) => `<ellipse cx="0" cy="${cy}" rx="12" ry="13" fill="${A}"/><path d="M-6 ${cy - 4}l3 2.5l3 -2.5M1 ${cy - 4}l3 2.5l3 -2.5M-3 ${cy + 3}l3 2.5l3 -2.5" stroke="#b39368" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  const gheare = '<path d="M-7 -4v4M-4 -4v4M4 -4v4M7 -4v4" stroke="#e8a23c" stroke-width="2" stroke-linecap="round"/>';
  if (s.poza === 'zboara') {
    const aripa = `<path d="M-14 -36C-28 -50 -46 -50 -58 -42C-54 -38 -54 -34 -50 -30C-46 -32 -44 -28 -42 -24C-38 -26 -34 -22 -32 -18C-26 -22 -20 -24 -14 -24Z" fill="${U}"/><path d="M-20 -34C-30 -42 -42 -44 -50 -40" stroke="${A}" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>`;
    return umbra(18, 3.5) + `<g class="il-pluteste">${pereche(aripa)}<ellipse cx="0" cy="-26" rx="17" ry="18" fill="${B}"/>${burta(-22)}<path d="M-6 -9l-2 4M6 -9l2 4" stroke="#e8a23c" stroke-width="2" stroke-linecap="round"/>${G(0, -42, 0.44, capBufnita(s))}</g>`;
  }
  if (s.poza === 'doarme') {
    return umbra(24, 4.5) + resp(`<ellipse cx="0" cy="-20" rx="23" ry="20" fill="${B}"/>${burta(-15)}${pereche(`<path d="M-22 -26C-26 -14 -20 -4 -8 -2C-14 -10 -16 -20 -22 -26Z" fill="${U}"/>`)}${G(0, -36, 0.44, capBufnita(s))}`);
  }
  return umbra(20, 4) + resp(`${gheare}<ellipse cx="0" cy="-20" rx="19" ry="20" fill="${B}"/>${umbOval(0, -20, 19, 20, U, 0.25)}${burta(-16)}${pereche(`<path d="M-17 -30C-24 -20 -22 -8 -13 -3C-15 -12 -15 -22 -17 -30Z" fill="${U}"/>`)}${G(0, -37, 0.46, capBufnita(s))}`);
}
function vultur(o) {
  const s = st(o), B = '#6e4b32', U = '#553824', P = '#8a6446';
  const picioare = '<ellipse cx="-7" cy="-9" rx="6" ry="8" fill="#6e4b32"/><ellipse cx="7" cy="-9" rx="6" ry="8" fill="#6e4b32"/><path d="M-11 -1h8M3 -1h8" stroke="#f2b63c" stroke-width="3" stroke-linecap="round"/>';
  if (s.poza === 'zboara') {
    const aripa = `<path d="M-12 -40C-28 -58 -46 -60 -60 -52L-55 -46L-60 -41L-52 -37L-56 -31L-46 -30L-46 -25C-34 -28 -22 -28 -12 -26Z" fill="${B}"/><path d="M-14 -38C-28 -50 -40 -52 -50 -48C-40 -44 -28 -40 -14 -32Z" fill="${P}"/>`;
    return umbra(18, 3.5) + `<g class="il-pluteste">${pereche(aripa)}<path d="M-6 -16L0 -4L6 -16Z" fill="${U}"/><ellipse cx="0" cy="-30" rx="15" ry="18" fill="${B}"/><ellipse cx="0" cy="-28" rx="9" ry="12" fill="${P}"/>${G(0, -52, 0.4, capVultur(s))}</g>`;
  }
  if (s.poza === 'doarme') {
    return umbra(26, 4.5) + resp(`<path d="M-18 -10L-34 -4L-30 0L-14 -4Z" fill="${U}"/><ellipse cx="0" cy="-22" rx="24" ry="21" fill="${B}"/>${umbOval(0, -22, 24, 21, U, 0.3)}<ellipse cx="2" cy="-18" rx="13" ry="13" fill="${P}"/>${pereche(`<path d="M-23 -30C-28 -16 -22 -6 -8 -2C-14 -12 -16 -22 -23 -30Z" fill="${U}"/>`)}${G(4, -38, 0.4, capVultur(s), 6)}`);
  }
  return umbra(24, 4.5) + resp(`<path d="M-8 -14L-24 -2L-18 1L-4 -8Z" fill="${U}"/>${picioare}<ellipse cx="0" cy="-30" rx="19" ry="23" fill="${B}"/>${umbOval(0, -30, 19, 23, U, 0.25)}<ellipse cx="0" cy="-28" rx="11" ry="15" fill="${P}"/>${pereche(`<path d="M-18 -42C-27 -30 -24 -14 -13 -8C-16 -20 -16 -32 -18 -42Z" fill="${U}"/>`)}${G(0, -53, 0.42, capVultur(s))}`);
}
function cioara(o) {
  const s = st(o), B = '#3a4054', U = '#282d3c', S = '#566079';
  if (s.poza === 'zboara') {
    const aripa = `<path d="M-4 -20C-12 -34 -24 -40 -36 -38L-32 -34L-36 -30L-29 -28L-31 -24L-22 -23C-16 -20 -10 -18 -4 -14Z" fill="${U}"/>`;
    return umbra(12, 3) + `<g class="il-pluteste">${pereche(aripa)}<path d="M-5 -10L0 -2L5 -10Z" fill="${U}"/><ellipse cx="0" cy="-16" rx="10" ry="10" fill="${B}"/>${G(0, -27, 0.3, capCioara(s))}</g>`;
  }
  if (s.poza === 'doarme') return umbra(18, 3.5) + resp(`<path d="M-12 -8L-24 -4L-22 0L-10 -3Z" fill="${U}"/><ellipse cx="0" cy="-13" rx="16" ry="13" fill="${B}"/><path d="M-14 -14C-10 -24 6 -24 12 -16C4 -18 -6 -16 -14 -8Z" fill="${S}" opacity=".6"/>${G(4, -21, 0.28, capCioara(s), 6)}`);
  return umbra(14, 3.5) + resp(`<path d="M-2 -8l-1 8M4 -8l1 8M-6 0h5M2 0h5" stroke="#4a4d58" stroke-width="1.8" stroke-linecap="round"/><path d="M-10 -14L-24 -8L-22 -4L-8 -8Z" fill="${U}"/><ellipse cx="0" cy="-15" rx="13" ry="10" fill="${B}"/><ellipse cx="-3" cy="-15" rx="10" ry="6.5" fill="${U}" transform="rotate(-12 -3 -15)"/><path d="M-10 -17Q-4 -21 4 -18" stroke="${S}" stroke-width="1.6" fill="none" stroke-linecap="round"/>${G(4, -27, 0.28, capCioara(s))}`);
}

// ---------------------------------------------------------------- 🦇 liliacul
function liliac(o) {
  const s = st(o), B = '#6b6082', U = '#4f4664', M = '#8a7ea0';
  if (s.poza === 'doarme') {
    return `<path d="M-30 -44Q0 -49 30 -42" stroke="#6b4a30" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-3 -44v4M3 -44v4" stroke="${U}" stroke-width="2" stroke-linecap="round"/>`
      + resp(`<ellipse cx="0" cy="-27" rx="11" ry="15" fill="${M}"/><path d="M-10 -34Q0 -26 2 -14M10 -36Q2 -28 -1 -14" stroke="${U}" stroke-width="1.6" fill="none" opacity=".7"/>${G(0, -11, 0.3, capLiliac(s), 180)}`);
  }
  const aripaZ = `<path d="M-6 -20C-16 -32 -32 -36 -46 -30C-42 -24 -40 -20 -40 -14C-36 -18 -32 -16 -30 -12C-26 -16 -20 -14 -18 -10C-14 -14 -10 -14 -6 -12Z" fill="${M}"/><path d="M-6 -20C-16 -32 -32 -36 -46 -30M-10 -19L-30 -13M-10 -18L-18 -10M-12 -22L-40 -15" stroke="${B}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const aripaS = `<path d="M-7 -20C-18 -22 -22 -12 -21 0C-17 -4 -14 -2 -12 2C-10 -4 -8 -6 -5 -4Z" fill="${M}"/><path d="M-7 -20C-18 -22 -22 -12 -21 0" stroke="${B}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const corp = `<ellipse cx="0" cy="-12" rx="9" ry="11" fill="${B}"/><ellipse cx="0" cy="-10" rx="5.5" ry="7" fill="#8a7a92"/>`;
  if (s.poza === 'zboara') return umbra(14, 3) + `<g class="il-pluteste">${pereche(aripaZ)}${corp}${G(0, -24, 0.3, capLiliac(s))}</g>`;
  return umbra(14, 3) + resp(`${pereche(aripaS)}<path d="M-3 -2v2M3 -2v2" stroke="${U}" stroke-width="2" stroke-linecap="round"/>${corp}${G(0, -24, 0.3, capLiliac(s))}`);
}

// ---------------------------------------------------------------- 🐉 dragonul (prietenos, rotunjor, aripi mici)
const DRAGONI = [
  { B: '#7cc46e', U: '#57a04f', M: '#c3e7b2' }, { B: '#a98ad8', U: '#8268ba', M: '#ddd0f3' },
  { B: '#6fb2e6', U: '#4c8dc8', M: '#c8e3f7' }, { B: '#f2a65a', U: '#d4833b', M: '#fcd8ae' },
];
const BRONZ = { B: '#c99a5b', U: '#a4773e', M: '#efdab3' };
const BURTA_D = '#fbe8b8', CORN = '#fff3d6';
function capDragon(s, p) {
  const { B, U, M } = p;
  return pereche(`<path d="M-30 -12Q-52 -26 -55 -4Q-47 6 -32 2Z" fill="${B}"/><path d="M-34 -8Q-46 -16 -49 -4Q-43 2 -34 0Z" fill="${M}"/><path d="M-20 -24Q-27 -44 -17 -52Q-14 -40 -7 -30Z" fill="${CORN}"/>`)
    + `<ellipse cy="-2" rx="38" ry="31" fill="${B}"/>${umbOval(0, -2, 38, 31, U, 0.3)}<path d="M-6 -31Q0 -43 6 -31Z" fill="${CORN}"/>`
    + `<ellipse cy="15" rx="24" ry="14" fill="${M}"/>` + pereche(`<ellipse cx="-7" cy="10" rx="2.4" ry="1.7" fill="${U}"/>`) + lum(-14, -18, 9, 4)
    + ochi(15, -8, { stare: s.ochi, r: 7.5, pleoapa: B }) + (s.ochi === 'deschisi' ? '<circle cx="-17.5" cy="-5.5" r="1.4" fill="#fff" opacity=".8"/><circle cx="12.5" cy="-5.5" r="1.4" fill="#fff" opacity=".8"/>' : '')
    + gura(21, { fata: s.fata, l: 6 }) + obraji(27, 8, 5.5);
}
function dragon(o, lista) {
  const s = st(o), p = alege(lista, s.v), { B, U, M } = p;
  const capD = capDragon(s, p);
  const spini = (pts) => pts.map(([x, y, u]) => `<path d="M-3.5 0Q0 -9 3.5 0Z" fill="${CORN}" transform="translate(${x} ${y}) rotate(${u})"/>`).join('');
  if (s.poza === 'doarme') {
    const c = `<path d="M-48 -14C-58 2 -20 4 20 0C34 -1 44 -4 52 -12C44 -8 26 -7 12 -7Z" fill="${B}"/><path d="M52 -12C56 -18 62 -16 60 -10C58 -6 54 -8 52 -12Z" fill="${U}"/>`
      + spini([[-40, -46, -60], [-26, -50, -25], [-10, -51, 0], [6, -49, 20]])
      + `<ellipse cx="-8" cy="-24" rx="44" ry="24" fill="${B}"/>${umbOval(-8, -24, 44, 24, U)}<path d="M-30 -40C-24 -58 -6 -64 10 -58C6 -54 6 -50 8 -46C2 -48 -2 -46 -4 -42C-10 -45 -16 -44 -18 -40C-22 -42 -26 -42 -30 -40Z" fill="${M}"/><path d="M-30 -40C-24 -58 -6 -64 10 -58M-20 -52L-4 -42M-12 -57L8 -46" stroke="${B}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
      + lum(-24, -36, 12, 3.5) + `<path d="M-40 -4C-20 4 20 3 38 -4" stroke="${U}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>`
      + `<ellipse cx="14" cy="-5" rx="11" ry="5.5" fill="${B}"/><ellipse cx="40" cy="-5" rx="10" ry="5" fill="${B}"/>` + G(28, -28, 0.54, capD, 7);
    return umbra(56, 5) + resp(c);
  }
  const zb = s.poza === 'zboara', m = s.poza === 'merge';
  const aripa = `<g transform="translate(-22 -76) rotate(${zb ? 18 : 0}) scale(${zb ? 1.35 : 1}) translate(18 92)"><path d="M-20 -78C-30 -100 -48 -110 -58 -102C-54 -96 -54 -92 -56 -86C-50 -88 -46 -84 -46 -78C-40 -82 -34 -80 -32 -72Z" fill="${M}"/><path d="M-20 -78C-30 -100 -48 -110 -58 -102M-28 -90L-50 -88M-28 -84L-44 -78" stroke="${B}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  const coada = `<path d="M-14 -16C-40 -12 -58 -24 -54 -44C-53 -50 -49 -54 -45 -56C-47 -48 -46 -36 -30 -33C-24 -32 -18 -32 -14 -34Z" fill="${B}"/><path d="M-14 -16C-40 -12 -58 -24 -54 -44C-52 -30 -38 -22 -14 -24Z" fill="${U}" opacity=".35"/><path d="M-45 -56C-53 -58 -57 -66 -53 -72C-49 -67 -43 -65 -39 -65C-39 -61 -41 -58 -45 -56Z" fill="${U}"/>`
    + spini([[-34, -16, -100], [-46, -22, -120], [-53, -34, -150]]);
  const laba = (x, y, u = 0) => `<g transform="rotate(${u} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="14" ry="8" fill="${B}"/><circle cx="${x - 7}" cy="${y + 4}" r="2.4" fill="${CORN}"/><circle cx="${x}" cy="${y + 5}" r="2.4" fill="${CORN}"/><circle cx="${x + 7}" cy="${y + 4}" r="2.4" fill="${CORN}"/></g>`;
  const corp = pereche(aripa) + coada
    + (zb ? laba(-16, -9, 20) + laba(16, -9, -20) : laba(-18, -8) + (m ? laba(20, -14, -14) : laba(18, -8)))
    + `<ellipse cx="0" cy="-46" rx="32" ry="40" fill="${B}"/>${umbOval(0, -46, 32, 40, U, 0.25)}<ellipse cx="2" cy="-40" rx="21" ry="30" fill="${BURTA_D}"/>`
    + '<path d="M-16 -58q18 6 36 0M-19 -46q20 6 40 0M-19 -34q20 6 40 0M-16 -22q17 5 34 0" stroke="#ead08f" stroke-width="2" fill="none" stroke-linecap="round"/>'
    + `<ellipse cx="-28" cy="-56" rx="7" ry="12" fill="${B}" transform="rotate(${m ? 50 : 30} -28 -56)"/><ellipse cx="29" cy="-56" rx="7" ry="12" fill="${B}" transform="rotate(${m ? -50 : -30} 29 -56)"/>`
    + G(2, -92, 0.8, capD);
  return zb ? umbra(30, 4) + `<g class="il-pluteste"><g transform="translate(0 -12)">${corp}</g></g>` : umbra(40, 5) + resp(corp);
}

// ---------------------------------------------------------------- 🦘 cangurul, 🐒 maimuța, 🐊 crocodilul
function cangur(o) {
  const s = st(o), B = '#c98f5a', U = '#a8703f', A = '#f0d7b5';
  if (s.poza === 'doarme') return culcat(s, { W2: 40, R2: 20, B, U, cap: capCangur, cs: 0.42, coadaC: (W2, R2, cx) => `<path d="M${r(cx - W2 + 8)} -12C${r(cx - W2 - 8)} -8 ${r(cx - W2 - 14)} -2 ${r(cx - W2 - 18)} -1C${r(cx - W2)} 1 ${r(cx - W2 + 10)} -2 ${r(cx - W2 + 14)} -6Z" fill="${B}"/>` });
  const c = `<path d="M-8 -26C-24 -18 -40 -6 -50 -2C-36 0 -18 -4 -4 -12Z" fill="${B}"/><ellipse cx="-2" cy="-22" rx="15" ry="18" fill="${B}"/><ellipse cx="8" cy="-3" rx="18" ry="4" fill="${U}"/>`
    + `<ellipse cx="4" cy="-46" rx="16" ry="26" fill="${B}" transform="rotate(10 4 -46)"/>${umbOval(4, -46, 16, 26, U, 0.2)}<ellipse cx="8" cy="-40" rx="10" ry="17" fill="${A}" transform="rotate(10 8 -40)"/><path d="M0 -36Q9 -30 17 -36" stroke="#d9b38c" stroke-width="2" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="16" cy="-52" rx="3.5" ry="8" fill="${B}" transform="rotate(-30 16 -52)"/>` + G(10, -76, 0.5, capCangur(s));
  return umbra(34, 4.5, -6) + resp(c);
}
function maimuta(o) {
  const s = st(o), B = '#8a5a3a', U = '#6b4226', F = '#f0caa0';
  if (s.poza === 'doarme') return culcat(s, { W2: 30, R2: 18, B, U, cap: capMaimuta, cs: 0.46, coadaC: (W2, R2, cx) => `<path d="M${r(cx - W2 + 4)} -8C${r(cx - W2 - 16)} -8 ${r(cx - W2 - 16)} -26 ${r(cx - W2 - 6)} -26" stroke="${B}" stroke-width="4" fill="none" stroke-linecap="round"/>` });
  const c = `<path d="M-10 -10C-30 -8 -36 -30 -26 -40C-18 -46 -10 -38 -16 -32" stroke="${B}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="0" cy="-22" rx="15" ry="18" fill="${B}"/>${umbOval(0, -22, 15, 18, U, 0.25)}<ellipse cx="0" cy="-20" rx="9" ry="12" fill="${F}"/>`
    + `<ellipse cx="-9" cy="-6" rx="7" ry="6" fill="${B}"/><ellipse cx="9" cy="-6" rx="7" ry="6" fill="${B}"/><ellipse cx="-11" cy="-2" rx="5" ry="2.6" fill="${F}"/><ellipse cx="11" cy="-2" rx="5" ry="2.6" fill="${F}"/>`
    + `<path d="M-13 -32Q-22 -20 -12 -12M13 -32Q22 -20 12 -12" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>` + G(0, -46, 0.5, capMaimuta(s));
  return umbra(22, 4) + resp(c);
}
function crocodil(o) {
  const s = st(o), B = '#6aa84f', U = '#4f8a3a', A = '#d6e6a0';
  const m = s.poza === 'merge', dorm = s.poza === 'doarme';
  const ochiC = G(37, -20, 1, ochiDisc(5, 0, s, { r: 2.6, rd: 4, disc: '#f6f1d8' }));
  const c = `<path d="M-14 -16C-34 -14 -50 -10 -62 -2C-46 0 -30 -2 -14 -4Z" fill="${B}"/>`
    + (dorm ? '' : `<ellipse cx="${m ? -22 : -18}" cy="-4" rx="6" ry="5" fill="${U}"/><ellipse cx="${m ? 20 : 16}" cy="-4" rx="6" ry="5" fill="${U}"/>`)
    + `<ellipse cx="0" cy="-12" rx="28" ry="10" fill="${B}"/><path d="M-22 -7Q0 -2 24 -7" stroke="${A}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    + '<path d="M-24 -21l3 -4l3 4M-14 -22l3 -4l3 4M-4 -22l3 -4l3 4M6 -22l3 -4l3 4" fill="#4f8a3a"/>'
    + (dorm ? '' : `<ellipse cx="${m ? -12 : -14}" cy="-4" rx="6" ry="5" fill="${B}"/><ellipse cx="${m ? 26 : 22}" cy="-4" rx="6" ry="5" fill="${B}"/>`)
    + `<path d="M20 -22C30 -28 44 -26 46 -20C56 -18 62 -14 62 -10C62 -5 56 -3 48 -3C36 -2 24 -3 18 -6Z" fill="${B}"/>`
    + '<circle cx="33" cy="-21" r="5.5" fill="#6aa84f"/><circle cx="42" cy="-21" r="5.5" fill="#6aa84f"/>' + ochiC
    + `<ellipse cx="59" cy="-13" rx="1.6" ry="1.2" fill="${U}"/>` + G(46, -7, 1, `<path d="M-12 0q14 3 26 -2" stroke="#2f5a22" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)
    + `<ellipse cx="44" cy="-11" rx="3" ry="2" fill="#e78a7a" opacity=".45"/>`;
  return umbra(52, 4) + resp(c);
}

// ---------------------------------------------------------------- configurațiile patrupedelor
const P = {
  vulpe: { W: 26, R: 13, L: 22, lw: 7, B: '#e2793a', U: '#b85a26', burta: '#fdf3e4', jos: '#4a2c1a', cap: capVulpe, cs: 0.5, hx: 24, hy: -50, gat: 14,
    coada: (by) => { const d = `M-20 ${by - 4}C-30 ${by - 18} -48 ${by - 24} -57 ${by - 15}C-53 ${by - 3} -40 ${by + 8} -20 ${by + 5}Z`; return `<g class="il-leagana"><path d="${d}" fill="#e2793a"/>${clip(`<path d="${d}"/>`, `<circle cx="-57" cy="${by - 14}" r="9" fill="#fdf3e4"/><path d="M-50 ${by + 4}C-38 ${by + 6} -28 ${by + 4} -20 ${by + 2}" stroke="#b85a26" stroke-width="6" opacity=".35" fill="none"/>`)}</g>`; },
    W2: 34, R2: 17, coadaC: (W2, R2, cx) => coadaJos(cx, W2, '#e2793a', '#b85a26', '#fdf3e4', cx + W2 * 0.5) },
  lup: { W: 30, R: 15, L: 26, lw: 8, B: '#8f99aa', U: '#6c7686', burta: '#eef0f3', cap: capLup, cs: 0.55, hx: 28, hy: -58, gat: 17,
    coada: (by) => { const d = `M-26 ${by - 7}C-40 ${by - 8} -52 ${by + 2} -56 ${by + 16}C-48 ${by + 20} -38 ${by + 14} -26 ${by + 4}Z`; return `<g class="il-leagana"><path d="${d}" fill="#8f99aa"/>${clip(`<path d="${d}"/>`, `<circle cx="-56" cy="${by + 16}" r="8" fill="#5d6676"/>`)}</g>`; },
    W2: 38, R2: 19, coadaC: (W2, R2, cx) => coadaJos(cx, W2, '#8f99aa', '#6c7686', '#5d6676', cx + W2 * 0.45) },
  caprioara: { W: 28, R: 14, L: 44, lw: 6.5, B: '#b9773f', U: '#94592b', burta: '#f4e1c3', copita: '#3a2a1e', cap: capCaprioara, cs: 0.58, hx: 26, hy: -94, gat: 16, d: 1.3,
    gatX: (by) => `<path d="M${25} ${by - 2} L30 -84" stroke="#f4e1c3" stroke-width="5" stroke-linecap="round" opacity=".6"/>`,
    coada: (by) => `<ellipse cx="-28" cy="${by - 8}" rx="4" ry="6" fill="#b9773f" transform="rotate(-30 -28 ${by - 8})"/><ellipse cx="-27" cy="${by - 6}" rx="2.5" ry="4" fill="#fff6e6" transform="rotate(-30 -27 ${by - 6})"/>`,
    peste: (by) => [[-14, -6], [-4, -9], [6, -7], [-9, 0], [2, -1], [-20, 1]].map(([x, y]) => `<ellipse cx="${x}" cy="${r(by + y)}" rx="2.6" ry="2" fill="#fff6e6" opacity=".85"/>`).join(''),
    W2: 36, R2: 18, hxD: 22, hyD: -42, gat: 13 },
  bursuc: { W: 28, R: 14, L: 11, lw: 8, B: '#8e9199', U: '#6b6e76', burta: '#5d6067', jos: '#3e3d42', cap: capBursuc, cs: 0.5, hx: 28, hy: -30,
    coada: (by) => `<ellipse cx="-29" cy="${r(by - 2)}" rx="7" ry="4" fill="#a9acb3" transform="rotate(-20 -29 ${r(by - 2)})"/>`, W2: 36, R2: 17 },
  mistret: { W: 32, R: 20, L: 18, lw: 9, B: '#6e4b34', U: '#55382a', burta: '#8a6248', copita: '#3b2a20', cap: capMistret, cs: 0.6, hx: 30, hy: -48,
    peste: (by) => `<path d="M-26 ${by - 14}L-22 ${by - 22}L-18 ${by - 16}L-13 ${by - 24}L-8 ${by - 18}L-3 ${by - 25}L2 ${by - 18}L7 ${by - 24}L12 ${by - 17}L18 ${by - 22}L20 ${by - 10}L-26 ${by - 8}Z" fill="#4a3122"/>`,
    coada: (by) => `<path d="M-31 ${by - 6}q-8 -2 -8 6q0 6 5 4" stroke="#6e4b34" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, W2: 40, R2: 22 },
  zimbru: { W: 36, R: 24, L: 24, lw: 11, B: '#6b4630', U: '#523422', burta: '#5c3c28', copita: '#2f1f15', cap: capZimbru, cs: 0.64, hx: 34, hy: -50,
    peste: (by) => `<ellipse cx="12" cy="${by - 10}" rx="28" ry="22" fill="#8f6240"/><path d="M-8 ${by - 12}q4 6 0 12M4 ${by - 18}q4 6 0 12M16 ${by - 20}q4 6 0 12" stroke="#7a5233" stroke-width="2" fill="none"/>`,
    coada: (by) => `<path d="M-35 ${by - 6}q-6 8 -4 20" stroke="#6b4630" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-39" cy="${by + 16}" rx="3" ry="5" fill="#3a2619"/>`, W2: 44, R2: 24 },
  girafa: { W: 26, R: 15, L: 50, lw: 6.5, B: '#f1c15e', U: '#d39a45', burta: '#f8e2ad', copita: '#6b4226', cap: capGirafa, cs: 0.54, hx: 30, hy: -126, gat: 17, d: 1.2,
    gatX: (by) => [[16, -74, 4], [20, -88, 4.5], [24, -101, 4], [27, -113, 3.5], [21, -78, 2.5], [25, -94, 2.5]].map(([x, y, q]) => `<rect x="${x - q}" y="${y - q}" width="${2 * q}" height="${2 * q}" rx="${q * 0.6}" fill="#c8813a"/>`).join('') + `<path d="M8 ${by - 14}L22 -122" stroke="#a8652a" stroke-width="3.5" stroke-linecap="round"/>`,
    peste: (by) => [[-16, -6], [-4, -8], [8, -6], [-10, 3], [3, 2], [16, 1], [-22, 2]].map(([x, y]) => `<rect x="${x - 4}" y="${r(by + y - 3.5)}" width="8" height="7" rx="3" fill="#c8813a"/>`).join(''),
    coada: (by) => `<path d="M-25 ${by - 4}q-6 8 -5 18" stroke="#f1c15e" stroke-width="2.5" fill="none"/><ellipse cx="-30" cy="${by + 15}" rx="2.5" ry="4" fill="#6b4226"/>`, W2: 34, R2: 17, hxD: 22, hyD: -46 },
  zebra: { W: 32, R: 17, L: 38, lw: 8, B: '#fbfaf6', U: '#c9c4bc', copita: '#2f2b2b', cap: capZebra, cs: 0.55, hx: 32, hy: -88, gat: 15,
    gatX: (by) => `<path d="M14 ${by - 16}L28 -102" stroke="#2f2b2b" stroke-width="4" stroke-linecap="round"/><path d="M18 ${by - 6}l8 -4M21 ${by - 14}l8 -4M24 ${by - 22}l8 -4" stroke="#2f2b2b" stroke-width="3" stroke-linecap="round"/>`,
    peste: (by) => [-24, -14, -4, 6, 16, 26].map((x) => `<path d="M${x} ${by - 20}q4 10 0 20q-3 10 2 20" stroke="#2f2b2b" stroke-width="3.5" fill="none"/>`).join(''),
    coada: (by) => `<path d="M-31 ${by - 4}q-6 8 -4 18" stroke="#2f2b2b" stroke-width="2.5" fill="none"/>`, W2: 40, R2: 19, hxD: 26, hyD: -40 },
  leu: { W: 32, R: 16, L: 24, lw: 9, B: '#efb35a', U: '#c98d3a', burta: '#fbe3b8', cap: capLeu, cs: 0.52, hx: 30, hy: -60,
    coada: (by) => `<path d="M-31 ${by - 4}C-44 ${by - 6} -48 ${by - 20} -52 ${by - 24}" stroke="#efb35a" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="-53" cy="${by - 26}" rx="4" ry="5.5" fill="#c4702e"/>`, W2: 38, R2: 18 },
  tigru: { W: 32, R: 16, L: 22, lw: 8, B: '#ef8f3a', U: '#c86e24', burta: '#fbf3e6', cap: capTigru, cs: 0.55, hx: 32, hy: -54,
    peste: (by) => [-26, -16, -6, 4, 14].map((x) => `<path d="M${x} ${by - 18}q5 8 1 15" stroke="#3a2418" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join(''),
    coada: (by) => `<path d="M-33 ${by - 4}C-46 ${by - 6} -50 ${by - 18} -50 ${by - 28}" stroke="#ef8f3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-33 ${by - 4}C-46 ${by - 6} -50 ${by - 18} -50 ${by - 28}" stroke="#3a2418" stroke-width="5" fill="none" stroke-dasharray="3 6"/>`, W2: 40, R2: 18 },
  elefant: { W: 32, R: 26, L: 24, lw: 15, B: '#a8b0bf', U: '#8a93a4', cap: capElefant, cs: 0.62, hx: 24, hy: -64,
    coada: (by) => `<path d="M-31 ${by - 4}q-6 8 -4 16" stroke="#a8b0bf" stroke-width="2.5" fill="none"/>`, W2: 44, R2: 26 },
  hipopotam: { W: 36, R: 22, L: 12, lw: 13, B: '#a99cbc', U: '#8c7fa0', cap: capHipopotam, cs: 0.62, hx: 32, hy: -38, W2: 44, R2: 24 },
  rinocer: { W: 36, R: 22, L: 18, lw: 12, B: '#a6a29a', U: '#86827a', cap: capRinocer, cs: 0.6, hx: 32, hy: -44, W2: 44, R2: 24,
    coada: (by) => `<path d="M-35 ${by - 4}q-5 8 -3 14" stroke="#a6a29a" stroke-width="2.5" fill="none"/>` },
  lama: { W: 24, R: 15, L: 34, lw: 6.5, B: '#ecdcbc', U: '#c4a87c', burta: '#f6ecd8', copita: '#8a6a4a', cap: capLama, cs: 0.46, hx: 24, hy: -98, gat: 15,
    coada: (by) => `<circle cx="-24" cy="${by - 6}" r="5" fill="#fbf5ea"/>`, W2: 32, R2: 17, hxD: 20, hyD: -44 },
};
const PANDA = { B: '#f7f4ee', U: '#b9bec8', A: '#fff', M: '#2f2a2e' };
const KOALA = { B: '#9aa2ad', U: '#7b8390', A: '#eef0f3' };

// ---------------------------------------------------------------- exportul
const pers = (nume, h, desen, cap) => ({ nume, tip: 'personaj', h, desen: (o = {}) => desen(o), cap: cap ? (o = {}) => cap(st(o)) : undefined });

export default {
  '🦉': pers('bufniță', 55, bufnitaP, capBufnita),
  '🦔': pers('arici', 45, arici, capArici),
  '🐻': pers('urs', 120, urs, (s) => capUrs(s)),
  '🦌': pers('căprioară', 115, (o) => patruped(o, P.caprioara), capCaprioara),
  '🐿️': pers('veveriță', 55, veverita, capVeverita),
  '🦫': pers('castor', 55, castor, capCastor),
  '🦊': pers('vulpe', 75, (o) => patruped(o, P.vulpe), capVulpe),
  '🐺': pers('lup', 85, (o) => patruped(o, P.lup), capLup),
  '🦡': pers('bursuc', 55, (o) => patruped(o, P.bursuc), capBursuc),
  '🐗': pers('mistreț', 80, (o) => patruped(o, P.mistret), capMistret),
  '🦇': pers('liliac', 35, liliac, capLiliac),
  '🦅': pers('vultur', 70, vultur, capVultur),
  '🐻‍❄️': pers('urs alb', 120, ursAlb, (s) => capUrs(s, URS_ALB)),
  '🦬': pers('zimbru', 90, (o) => patruped(o, P.zimbru), capZimbru),
  '🐐': pers('capră', 80, (o) => patruped(o, { ...P.capra, ...alegeCapra(o) }), capCapra),
  '🦦': pers('vidră', 55, vidra, capVidra),
  '🦒': pers('girafă', 150, (o) => patruped(o, P.girafa), capGirafa),
  '🐦‍⬛': pers('cioară', 36, cioara, capCioara),
  '🐉': pers('dragon', 130, (o) => dragon(o, DRAGONI), (s) => capDragon(s, alege(DRAGONI, s.v))),
  '🐲': pers('dragon', 130, (o) => dragon(o, [BRONZ, ...DRAGONI]), (s) => capDragon(s, alege([BRONZ, ...DRAGONI], s.v))),
  '🦁': pers('leu', 90, (o) => patruped(o, P.leu), capLeu),
  '🐘': pers('elefant', 100, (o) => patruped(o, P.elefant), capElefant),
  '🐼': pers('panda', 100, (o) => ursCorp(o, PANDA, capPanda, 0.68), capPanda),
  '🐨': pers('koala', 60, (o) => ursCorp(o, KOALA, capKoala, 0.42), capKoala),
  '🦘': pers('cangur', 100, cangur, capCangur),
  '🐒': pers('maimuță', 65, maimuta, capMaimuta),
  '🦓': pers('zebră', 110, (o) => patruped(o, P.zebra), capZebra),
  '🦙': pers('lamă', 125, (o) => patruped(o, P.lama), capLama),
  '🐊': pers('crocodil', 32, crocodil, capCrocodil),
  '🦛': pers('hipopotam', 65, (o) => patruped(o, P.hipopotam), capHipopotam),
  '🦏': pers('rinocer', 70, (o) => patruped(o, P.rinocer), capRinocer),
  '🐯': pers('tigru', 80, (o) => patruped(o, P.tigru), capTigru),
  '🐅': pers('tigru', 80, (o) => patruped(o, P.tigru), capTigru),
};
function alegeCapra(o = {}) { const c = alege(CAPRE, o.v | 0); return { B: c.B, U: c.U, burta: c.A }; }
P.capra = { W: 27, R: 14, L: 28, lw: 6.5, B: '#f3efe6', U: '#cfc6b5', copita: '#4a3a30', cap: capCapra, cs: 0.48, hx: 25, hy: -62, gat: 12,
  coada: (by) => `<path d="M-26 ${by - 6}l-6 -8l8 3Z" fill="#cfc6b5"/>`, W2: 34, R2: 17 };

// 🐈 Animalele de casă și de la fermă, pentru ilustrațiile poveștilor (stilul mostrei „Ursulețul care număra stelele”).
// Fiecare animal: pozele „sta”, „doarme” (ghemuit, ochi închiși), „merge” (un pas; păsările și „zboara”) și cap(o).
// Fiecare animal e desenat într-un spațiu al lui, cu capul cam de raza 38 (ca la ursuleț), apoi micșorat la înălțimea firească h.
// Pisica și câinele își schimbă blana după o.v (aceeași poveste → aceeași blană).
import { ochi, gura, obraji, umbra, uid, alege } from '../baza.mjs';

// ---------------------------------------------------------------- ajutoare mici
const r1 = (n) => Math.round(n * 10) / 10;
const OP = (o) => ` opacity="${o}"`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const E = (cx, cy, rx, ry, f, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"${x}/>`;
const C = (cx, cy, r, f, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${x}/>`;
const P = (d, f, x = '') => `<path d="${d}" fill="${f}"${x}/>`;
const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const ROT = (a, x, y) => ` transform="rotate(${a} ${x} ${y})"`;
const NOAPTE = '#2a1a10';
/** Starea ochilor: în somn sunt mereu închiși. */
const stare = (o) => (o.poza === 'doarme' ? 'inchisi' : o.ochi || 'deschisi');
/** Un singur ochi (pentru capetele din profil). */
const unOchi = (x, y, st, r, pleoapa) => G(`translate(${x} ${y})`, ochi(0, 0, { stare: st, r, pleoapa }));
/** Un singur obraz. */
const unObraz = (x, y, r = 5) => E(x, y, r, r1(r * 0.65), '#e78a7a', OP(0.45));
/** Mustățile (perechi), din dreptul botului spre afară. */
const mustati = (x, y, c, l = 17) => L(`M${x} ${y}l${l} -3M${x} ${y + 4}l${l} 2M${-x} ${y}l${-l} -3M${-x} ${y + 4}l${-l} 2`, c, 1.3, OP(0.85));
/** Un picior (dreptunghi rotunjit), prins sus în (x,y); rot > 0 îl duce înapoi, rot < 0 înainte. Talpa: lăbuță (ovală) sau copită. */
function picior(x, y, w, l, f, { rot = 0, laba = null, copita = null } = {}) {
  let s = `<rect x="${r1(x - w / 2)}" y="${y}" width="${w}" height="${l}" rx="${r1(w / 2)}" fill="${f}"/>`;
  if (laba) s += E(r1(x + w * 0.15), r1(y + l - w * 0.3), r1(w * 0.68), r1(w * 0.45), laba);
  if (copita) s += `<rect x="${r1(x - w / 2)}" y="${r1(y + l - w * 0.6)}" width="${w}" height="${r1(w * 0.6)}" rx="${r1(w * 0.25)}" fill="${copita}"/>`;
  return rot ? `<g${ROT(rot, x, y)}>${s}</g>` : s;
}
/** Piesa întreagă: umbra pe sol (în unitățile finale), apoi desenul micșorat, cu respirația blândă. */
const intreg = (k, s, ru = 22, ry = 4) => umbra(ru, ry) + G(`scale(${k})`, `<g class="il-respira">${curat(s)}</g>`);
/** Cel mult o zecimală la coordonate (ajutoarele din baza.mjs lasă uneori mai multe); opacitatea și scara rămân neatinse. */
const curat = (s) => s.replace(/(opacity="[^"]*"|scale\([^)]*\))|(-?\d+\.\d{2,})/g, (m, pastrat) => pastrat || String(r1(+m)));
/** Coada: o linie groasă, cu dungi (dacă blana are). */
const coada = (d, c, w, dungi) => L(d, c, w) + (dungi ? L(d, dungi, w, ` stroke-dasharray="4 9"`) : '');

// ================================================================ PISICA
const PISICI = [
  { b: '#c99c6c', u: '#93673e', d: '#8d5f37', bot: '#f6e6cf', must: '#fff' }, // tărcată
  { b: '#ee9d52', u: '#c46e2d', d: '#c9682a', bot: '#fdecd5', must: '#fff' }, // portocalie
  { b: '#a6a8b5', u: '#75788a', d: '#787b8d', bot: '#eeeff4', must: '#fff' }, // gri
  { b: '#3e353a', u: '#211b1f', bot: '#f7f2eb', must: '#e2dad2', alb: true, inchis: true }, // neagră cu alb
  { b: '#f8f3eb', u: '#d6cab9', bot: '#ffffff', must: '#b5a593', urechi: '#f2a5a2' }, // albă
];
const PISICA_NEAGRA = { b: '#352e32', u: '#1a1518', bot: '#4b4146', must: '#cfc5bd', inchis: true, gura: '#d9cdc3' };

function capPisica(o = {}, c = PISICI[0]) {
  const st = stare(o);
  let s = P('M-37 4C-38 -12 -35 -20 -32 -24L-29 -54Q-28 -60 -23 -57L-6 -35Q0 -36 6 -35L23 -57Q28 -60 29 -54L32 -24C35 -20 38 -12 37 4C35 24 19 33 0 33C-19 33 -35 24 -37 4Z', c.b);
  s += P('M-26 -49L-24 -30L-12 -35ZM26 -49L24 -30L12 -35Z', c.urechi || '#e9a19c', OP(0.8));
  s += P('M-37 6C-35 24 -19 33 0 33C19 33 35 24 37 6C28 21 -28 21 -37 6Z', c.u, OP(0.3));
  if (c.d) s += L('M0 -33v8M-8 -32l2 7M8 -32l-2 7M-34 0h5M-33 8h4M34 0h-5M33 8h-4', c.d, 3);
  if (c.alb) s += P('M-3 -24Q0 -27 3 -24L8 -4C26 0 28 24 0 27C-28 24 -26 0 -8 -4Z', c.bot);
  s += E(-6.5, 12, 8.5, 6.5, c.bot) + E(6.5, 12, 8.5, 6.5, c.bot);
  if (c.inchis && st !== 'inchisi') {
    s += E(-14, -4, 7.5, 8, '#d9d36c') + E(14, -4, 7.5, 8, '#d9d36c');
    if (st === 'grei') s += `<rect x="-22" y="-13" width="16" height="9" fill="${c.b}"/><rect x="6" y="-13" width="16" height="9" fill="${c.b}"/>`;
  }
  s += ochi(14, -4, { stare: st, r: 5.5, pleoapa: c.b, culoare: c.inchis && st === 'inchisi' ? c.must : NOAPTE });
  s += P('M-4.5 4.5h9q-1 3.5 -4.5 5q-3.5 -1.5 -4.5 -5Z', '#e48b8e');
  s += gura(13, { fata: o.fata || 'zambet', l: 4.5, culoare: c.gura || NOAPTE });
  s += mustati(16, 9, c.must) + obraji(23, 9, 5);
  return s;
}
function pisica(o = {}, c = PISICI[0]) {
  const p = o.poza || 'sta';
  const labe = c.alb ? c.bot : c.b;
  if (p === 'doarme') {
    let s = E(-6, -22, 50, 22, c.b) + P('M-56 -22C-56 -4 -30 0 -6 0C20 0 40 -6 44 -18C30 -8 -40 -8 -56 -22Z', c.u, OP(0.3));
    if (c.d) s += L('M-34 -42q4 6 2 12M-20 -44q4 6 2 12M-6 -44q4 6 2 12', c.d, 3);
    s += coada('M-50 -8C-40 8 16 6 38 -4', c.b, 10, c.d);
    s += E(26, -6, 13, 6, labe);
    s += G('translate(26 -28) rotate(6) scale(.8)', capPisica({ ...o, ochi: 'inchisi' }, c));
    return intreg(0.34, s, 20, 3.5);
  }
  if (p === 'merge') {
    let s = coada('M-44 -66C-66 -74 -70 -104 -58 -118', c.b, 10, c.d);
    s += picior(-34, -64, 12, 64, c.u, { rot: 10, laba: c.u }) + picior(22, -64, 12, 64, c.u, { rot: -10, laba: c.u });
    s += E(-6, -64, 46, 22, c.b) + P('M-50 -58C-44 -42 30 -40 38 -58C30 -48 -40 -48 -50 -58Z', c.u, OP(0.3));
    if (c.d) s += L('M-30 -84q4 7 2 14M-16 -86q4 7 2 14M-2 -86q4 7 2 14', c.d, 3);
    s += picior(-42, -62, 12, 62, c.b, { rot: -12, laba: labe }) + picior(30, -62, 12, 62, c.b, { rot: 14, laba: labe });
    s += G('translate(36 -96) scale(.85)', capPisica(o, c));
    return intreg(0.34, s, 22, 3.5);
  }
  let s = coada('M20 -8C46 -6 56 -30 46 -50', c.b, 10, c.d);
  s += E(-21, -17, 15, 17, c.b) + E(21, -17, 15, 17, c.b);
  s += P('M-24 -6C-32 -32 -28 -66 -12 -86L12 -86C28 -66 32 -32 24 -6Z', c.b);
  s += P('M12 -86C28 -66 32 -32 24 -6L16 -6C22 -32 20 -62 8 -84Z', c.u, OP(0.3));
  s += P('M-11 -82Q0 -74 11 -82C17 -58 13 -34 0 -26C-13 -34 -17 -58 -11 -82Z', c.bot, OP(0.9));
  if (c.d) s += L('M-22 -26h-8M-22 -17h-9M22 -26h8M22 -17h9', c.d, 3);
  s += E(-9, -5, 8.5, 6, labe) + E(9, -5, 8.5, 6, labe) + L('M-12 -3v-3M-7 -3v-3M7 -3v-3M12 -3v-3', c.u, 1.2, OP(0.5));
  s += G('translate(0 -104)', capPisica(o, c));
  return intreg(0.335, s, 18, 3.5);
}

// ================================================================ CÂINELE
const CAINI = [
  { b: '#b0743f', u: '#7f512b', ur: '#7c4a26', bot: '#eccca2' }, // maro
  { b: '#dfb780', u: '#b48a56', ur: '#b27c47', bot: '#f8e9d1' }, // bej
  { b: '#f6efe4', u: '#d6cab9', ur: '#9b6a3f', bot: '#ffffff', pata: '#a8743f' }, // alb cu pete
  { b: '#3c3336', u: '#211b1d', ur: '#2a2325', bot: '#caa070', inchis: true }, // negru
];
const CAINE_GHID = { b: '#e2ab5e', u: '#b8803a', ur: '#c98d42', bot: '#f6deb4', ham: '#3f6fb5' };
const PUDELI = [
  { b: '#f0c596', u: '#cf9c66', bot: '#fbe3c6', ur: '#e7b680' },
  { b: '#f8f3ec', u: '#d3c6b5', bot: '#ffffff', ur: '#ece2d5' },
  { b: '#b9b8c2', u: '#8d8c98', bot: '#dedde4', ur: '#acabb6' },
];

function capCaine(o = {}, c = CAINI[0]) {
  const st = stare(o);
  if (c.pudel) return capPudel(o, c);
  let s = P('M-34 -2C-36 -24 -20 -34 0 -34C20 -34 36 -24 34 -2C34 20 20 32 0 32C-20 32 -34 20 -34 -2Z', c.b);
  s += P('M-34 2C-33 22 -18 32 0 32C18 32 33 22 34 2C26 20 -26 20 -34 2Z', c.u, OP(0.3));
  if (c.pata) s += E(14, -9, 12, 11, c.pata);
  s += E(0, 14, 18, 14, c.bot);
  s += P('M-21 -30C-40 -38 -50 -12 -46 10C-44 21 -33 21 -31 10C-29 -2 -24 -15 -21 -30Z', c.ur);
  s += P('M21 -30C40 -38 50 -12 46 10C44 21 33 21 31 10C29 -2 24 -15 21 -30Z', c.ur);
  if (c.inchis) s += E(-13, -17, 4.5, 2.6, c.bot) + E(13, -17, 4.5, 2.6, c.bot);
  if (c.inchis && st !== 'inchisi') {
    s += E(-13, -7, 7, 7.5, '#c98d4e') + E(13, -7, 7, 7.5, '#c98d4e');
    if (st === 'grei') s += `<rect x="-21" y="-15.5" width="16" height="8.5" fill="${c.b}"/><rect x="5" y="-15.5" width="16" height="8.5" fill="${c.b}"/>`;
  }
  const cul = c.inchis && st === 'inchisi' ? '#d8cdc4' : NOAPTE;
  s += G('translate(-13 -7)', ochi(0, 0, { stare: st, r: 5.5, pleoapa: c.b, culoare: cul }));
  s += G('translate(13 -7)', ochi(0, 0, { stare: st, r: 5.5, pleoapa: c.pata || c.b, culoare: cul }));
  s += E(0, 5, 8, 5.5, NOAPTE) + E(-2.2, 3.4, 2.6, 1.4, '#fff', OP(0.6)) + L('M0 10v4', NOAPTE, 2);
  const f = o.fata || 'zambet';
  if (f === 'zambet') s += P('M-3.5 17.5q3.5 9 7 0Z', '#e9787a');
  s += gura(15, { fata: f, l: 6 }) + obraji(24, 10, 5);
  return s;
}
function capPudel(o, c) {
  const st = stare(o);
  const puf = (pts, f) => pts.map(([x, y, r]) => C(x, y, r, f)).join('');
  const ur = [[-26, 0, 9], [-28, 12, 10], [-26, 24, 9]];
  let s = puf(ur, c.ur) + puf(ur.map(([x, y, r]) => [-x, y, r]), c.ur);
  s += E(0, 0, 24, 28, c.b) + P('M-24 4C-22 22 -12 28 0 28C12 28 22 22 24 4C16 18 -16 18 -24 4Z', c.u, OP(0.3));
  s += puf([[-12, -27, 12], [0, -36, 14], [12, -27, 12], [-5, -22, 10], [6, -22, 10]], c.ur);
  s += E(0, 15, 14, 12, c.bot);
  s += ochi(11, -5, { stare: st, r: 5, pleoapa: c.b });
  s += E(0, 8, 6.5, 4.8, NOAPTE) + E(-1.8, 6.6, 2.2, 1.2, '#fff', OP(0.6)) + L('M0 12v3', NOAPTE, 1.8);
  s += gura(16, { fata: o.fata || 'zambet', l: 5 }) + obraji(19, 8, 4.5);
  return s;
}
function caine(o = {}, c = CAINI[0]) {
  const p = o.poza || 'sta';
  const pud = c.pudel;
  const puf = (x, y, r, f = c.ur) => C(x, y, r, f) + C(x - r * 0.5, y - r * 0.4, r * 0.7, f) + C(x + r * 0.5, y - r * 0.3, r * 0.7, f);
  if (p === 'doarme') {
    let s = L('M-50 -14C-48 4 10 8 34 0', c.b, 9);
    s += E(-6, -22, 50, 23, c.b) + P('M-56 -22C-56 -4 -30 0 -6 0C20 0 40 -6 44 -18C30 -8 -40 -8 -56 -22Z', c.u, OP(0.3));
    if (c.pata) s += E(-20, -34, 14, 9, c.pata);
    if (pud) s += puf(-30, -30, 16) + puf(0, -38, 16);
    s += E(26, -6, 14, 6.5, c.b);
    s += G('translate(28 -26) rotate(8) scale(.78)', capCaine({ ...o, ochi: 'inchisi' }, c));
    return intreg(pud ? 0.43 : 0.46, s, 26, 4);
  }
  if (p === 'merge') {
    let s = L('M-46 -70C-62 -82 -64 -102 -56 -112', c.b, 9) + (pud ? C(-56, -114, 10, c.ur) : '');
    s += picior(-34, -66, 13, 66, c.u, { rot: 10, laba: c.u }) + picior(22, -66, 13, 66, c.u, { rot: -10, laba: c.u });
    s += E(-6, -66, 46, 24, c.b) + P('M-50 -60C-44 -42 30 -40 38 -60C30 -50 -40 -50 -50 -60Z', c.u, OP(0.3));
    if (c.pata) s += E(-18, -76, 15, 11, c.pata);
    if (pud) s += puf(-28, -72, 18) + puf(16, -76, 20);
    if (c.ham) s += L('M10 -88v24M-30 -88v24', c.ham, 6) + L('M-30 -90h40', c.ham, 6) + L('M-12 -90v-22h26v18', '#8a5a34', 4);
    s += picior(-42, -64, 13, 64, c.b, { rot: -12, laba: c.b }) + picior(30, -64, 13, 64, c.b, { rot: 14, laba: c.b });
    if (pud) s += C(-48, -8, 8, c.ur) + C(44, -10, 8, c.ur);
    s += G('translate(36 -98) scale(.85)', capCaine(o, c));
    return intreg(pud ? 0.43 : 0.46, s, 30, 4);
  }
  let s = L('M20 -12C40 -14 48 -32 44 -48', c.b, 9) + (pud ? C(44, -50, 10, c.ur) : '');
  s += E(-22, -18, 16, 18, c.b) + E(22, -18, 16, 18, c.b);
  if (c.pata) s += E(-24, -22, 10, 9, c.pata);
  s += P('M-24 -6C-30 -34 -26 -62 -14 -80L14 -80C26 -62 30 -34 24 -6Z', c.b);
  s += P('M14 -80C26 -62 30 -34 24 -6L16 -6C22 -34 20 -60 8 -78Z', c.u, OP(0.3));
  s += P('M-12 -76Q0 -68 12 -76C18 -56 14 -38 0 -32C-14 -38 -18 -56 -12 -76Z', c.bot, OP(0.9));
  if (pud) s += puf(0, -60, 22) + puf(-22, -18, 13) + puf(22, -18, 13);
  s += picior(-9, -46, 12, 46, c.b) + picior(9, -46, 12, 46, c.b);
  s += E(-10, -5, 9, 6, c.b) + E(10, -5, 9, 6, c.b) + L('M-13 -3v-3M-8 -3v-3M8 -3v-3M13 -3v-3', c.u, 1.2, OP(0.5));
  if (pud) s += C(-10, -8, 8, c.ur) + C(10, -8, 8, c.ur);
  if (c.ham) s += L('M-22 -62Q0 -50 22 -62', c.ham, 6) + L('M-20 -48Q0 -38 20 -48', c.ham, 5) + C(0, -42, 3.5, '#f2c46d');
  s += G('translate(0 -100)', capCaine(o, c));
  return intreg(pud ? 0.43 : 0.46, s, 22, 4);
}

// ================================================================ IEPURELE
const IEPURI = [
  { b: '#bda68a', u: '#8d7557', bot: '#f6ede0' }, // cenușiu-maro
  { b: '#f8f4ee', u: '#d8cdbf', bot: '#ffffff' }, // alb
  { b: '#a9a7b1', u: '#7b7986', bot: '#efeef3' }, // gri
  { b: '#a77a52', u: '#7a5433', bot: '#f1dfc8' }, // maro
];
function capIepure(o = {}, c = IEPURI[0], culcate = false) {
  const st = stare(o);
  const roz = '#f2acae';
  let s = culcate
    ? E(-28, -20, 26, 8.5, c.b, ROT(10, -28, -20)) + E(-28, -20, 19, 4.5, roz, ROT(10, -28, -20)) + E(-24, -12, 26, 8.5, c.u, ROT(4, -24, -12))
    : `<g${ROT(-9, -13, -24)}>${E(-13, -54, 9.5, 28, c.b)}${E(-13, -52, 5, 20, roz)}</g><g${ROT(11, 13, -24)}>${E(13, -54, 9.5, 28, c.b)}${E(13, -52, 5, 20, roz)}</g>`;
  s += E(0, 0, 32, 29, c.b) + P('M-32 2C-30 20 -16 29 0 29C16 29 30 20 32 2C24 18 -24 18 -32 2Z', c.u, OP(0.3));
  s += E(-6, 11, 8, 6.5, c.bot) + E(6, 11, 8, 6.5, c.bot);
  s += ochi(12, -5, { stare: st, r: 5.5, pleoapa: c.b });
  s += E(0, 5, 4.5, 3.3, '#e58a8a');
  const f = o.fata || 'zambet';
  s += gura(12.5, { fata: f, l: 4.5 });
  if (f === 'zambet') s += `<rect x="-2.8" y="16" width="5.6" height="5" rx="1.2" fill="#fff"/>`;
  s += mustati(14, 9, c.b === '#f8f4ee' ? '#b9ab9b' : '#fff', 15) + obraji(21, 9, 5);
  return s;
}
function iepure(o = {}, c = IEPURI[0], fata = false) {
  const p = o.poza || 'sta';
  if (p === 'doarme') {
    let s = C(-46, -18, 9, '#fff') + E(-4, -20, 46, 20, c.b) + P('M-50 -20C-50 -4 -26 0 -4 0C20 0 38 -6 42 -16C28 -8 -36 -8 -50 -20Z', c.u, OP(0.3));
    s += E(24, -5, 12, 5.5, c.b);
    s += G('translate(28 -26) scale(.78)', capIepure({ ...o, ochi: 'inchisi' }, c, true));
    return intreg(0.31, s, 16, 3);
  }
  if (p === 'merge') {
    let s = C(-36, -30, 9, '#fff') + E(-26, -6, 20, 6, c.u, ROT(10, -26, -6)) + E(-14, -26, 22, 20, c.b);
    s += `<g${ROT(-18, 6, -36)}>${E(6, -36, 26, 20, c.b)}${E(12, -30, 14, 12, c.bot, OP(0.85))}</g>`;
    s += P('M-36 -22C-34 -8 -22 -5 -10 -6C2 -8 10 -12 12 -18C0 -14 -26 -12 -36 -22Z', c.u, OP(0.3));
    s += E(22, -9, 5.5, 10, c.u, ROT(-15, 22, -9)) + E(32, -10, 5.5, 11, c.b, ROT(-28, 32, -10));
    s += G('translate(26 -66) scale(.9)', capIepure(o, c));
    return intreg(0.31, s, 18, 3);
  }
  if (fata) {
    let s = E(-20, -20, 18, 20, c.b) + E(20, -20, 18, 20, c.b);
    s += P('M-22 -8C-28 -34 -24 -56 -10 -66L10 -66C24 -56 28 -34 22 -8Z', c.b);
    s += P('M-12 -60Q0 -54 12 -60C16 -42 12 -24 0 -18C-12 -24 -16 -42 -12 -60Z', c.bot, OP(0.9));
    s += E(-18, -5, 15, 6, c.b) + E(18, -5, 15, 6, c.b) + E(-8, -34, 6, 8, c.b) + E(8, -34, 6, 8, c.b);
    s += G('translate(0 -84)', capIepure(o, c));
    return intreg(0.31, s, 16, 3);
  }
  let s = C(-34, -22, 9, '#fff');
  s += E(-12, -22, 24, 22, c.b) + E(4, -38, 24, 30, c.b) + E(10, -34, 13, 22, c.bot, OP(0.9));
  s += P('M-36 -18C-34 -4 -20 0 -8 0C10 0 22 -6 26 -14C10 -8 -24 -8 -36 -18Z', c.u, OP(0.3));
  s += E(-2, -5, 22, 6, c.b) + E(16, -8, 6, 9, c.b) + E(27, -9, 6, 9, c.b);
  s += G('translate(10 -80)', capIepure(o, c));
  return intreg(0.31, s, 16, 3);
}

// ================================================================ HAMSTERUL (și marmota din povești)
const HAMSTERI = [
  { b: '#e4a75e', u: '#b97a36', bot: '#fbf1e2' }, // auriu
  { b: '#a77d58', u: '#7a5638', bot: '#efe1cc' }, // maro (marmotă)
  { b: '#c9b8a6', u: '#9a8775', bot: '#fbf7f1' }, // crem
];
const ROZ_LABE = '#f2b4a6';
function capHamster(o = {}, c = HAMSTERI[0]) {
  const st = stare(o);
  let s = C(-23, -24, 11, c.b) + C(23, -24, 11, c.b) + C(-23, -24, 6, '#efa49e') + C(23, -24, 6, '#efa49e');
  s += E(0, 0, 35, 31, c.b) + E(-19, 10, 14, 12, c.bot) + E(19, 10, 14, 12, c.bot) + E(0, 13, 10, 9, c.bot);
  s += P('M-35 2C-33 20 -18 31 0 31C18 31 33 20 35 2C28 22 -28 22 -35 2Z', c.u, OP(0.22));
  s += ochi(12, -7, { stare: st, r: 5, pleoapa: c.b });
  s += E(0, 3, 3.8, 2.8, '#e48b8e') + gura(8.5, { fata: o.fata || 'zambet', l: 4 });
  s += mustati(10, 4, '#d6c4b0', 15) + obraji(23, 6, 5);
  return s;
}
function hamster(o = {}, c = HAMSTERI[0]) {
  const p = o.poza || 'sta';
  if (p === 'doarme') {
    let s = E(-4, -28, 44, 28, c.b) + P('M-48 -26C-46 -8 -26 0 -4 0C18 0 36 -8 40 -22C26 -10 -34 -10 -48 -26Z', c.u, OP(0.25));
    s += E(-30, -4, 9, 4.5, ROZ_LABE) + E(26, -6, 8, 4, ROZ_LABE);
    s += G('translate(18 -30) scale(.8)', capHamster({ ...o, ochi: 'inchisi' }, c));
    return intreg(0.27, s, 12, 2.5);
  }
  if (p === 'merge') {
    let s = C(-42, -26, 5, c.u) + E(-30, -6, 8, 6, ROZ_LABE) + E(14, -6, 8, 6, ROZ_LABE);
    s += E(-8, -32, 38, 28, c.b) + E(-4, -20, 26, 14, c.bot) + E(-38, -5, 8, 5, ROZ_LABE, ROT(-20, -38, -5)) + E(26, -6, 8, 5, ROZ_LABE, ROT(20, 26, -6));
    s += G('translate(22 -50) scale(.85)', capHamster(o, c));
    return intreg(0.27, s, 12, 2.5);
  }
  let s = E(0, -36, 36, 34, c.b) + E(0, -30, 25, 26, c.bot);
  s += P('M-36 -34C-36 -12 -20 -2 0 -2C20 -2 36 -12 36 -34C30 -16 -30 -16 -36 -34Z', c.u, OP(0.22));
  s += E(-15, -4, 10, 5, ROZ_LABE) + E(15, -4, 10, 5, ROZ_LABE) + E(-7, -41, 6.5, 5, ROZ_LABE) + E(7, -41, 6.5, 5, ROZ_LABE);
  s += G('translate(0 -74)', capHamster(o, c));
  return intreg(0.26, s, 10, 2.5);
}

// ================================================================ ȘOARECELE (și pârșul)
const SOARECI = [
  { b: '#aaa4a9', u: '#7d777d', bot: '#ece7e8' }, // cenușiu
  { b: '#b58c68', u: '#865f40', bot: '#f2e3d1' }, // maroniu
];
const COADA_SOR = '#e6a5a4';
function capSoarece(o = {}, c = SOARECI[0]) {
  const st = stare(o);
  let s = C(-25, -24, 17, c.b) + C(25, -24, 17, c.b) + C(-25, -24, 11, '#f2b2b2') + C(25, -24, 11, '#f2b2b2');
  s += E(0, 0, 29, 27, c.b) + P('M-29 2C-27 20 -14 27 0 27C14 27 27 20 29 2C22 18 -22 18 -29 2Z', c.u, OP(0.25));
  s += E(0, 12, 13, 10, c.bot);
  s += ochi(11, -5, { stare: st, r: 5.5, pleoapa: c.b });
  s += C(0, 7, 4, '#e48b8e') + E(-1.2, 5.8, 1.4, 1, '#fff', OP(0.6)) + gura(13, { fata: o.fata || 'zambet', l: 3.6 });
  s += mustati(10, 9, '#fff', 18) + obraji(19, 8, 4.5);
  return s;
}
function soarece(o = {}, c = SOARECI[0], lateral = false) {
  const p = o.poza || 'sta';
  if (p === 'doarme') {
    let s = L('M-40 -12C-60 -8 -64 -24 -52 -30', COADA_SOR, 3.5);
    s += E(-6, -22, 38, 22, c.b) + P('M-44 -20C-42 -4 -24 0 -6 0C14 0 30 -6 32 -16C20 -8 -32 -8 -44 -20Z', c.u, OP(0.25));
    s += E(20, -5, 8, 4, COADA_SOR) + G('translate(22 -26) scale(.8)', capSoarece({ ...o, ochi: 'inchisi' }, c));
    return intreg(0.27, s, 12, 2.5);
  }
  if (lateral || p === 'merge') {
    const pas = p === 'merge';
    let s = L('M-34 -16C-58 -10 -66 -30 -52 -38', COADA_SOR, 3.5);
    s += E(-20, -4, 7, 4, COADA_SOR, pas ? ROT(-25, -20, -4) : '') + E(14, -4, 7, 4, COADA_SOR, pas ? ROT(25, 14, -4) : '');
    s += E(-6, -22, 32, 21, c.b) + E(0, -14, 22, 9, c.bot, OP(0.9)) + P('M-38 -20C-36 -6 -22 -1 -6 -1C10 -1 22 -6 24 -14C12 -8 -26 -8 -38 -20Z', c.u, OP(0.25));
    s += E(-26, -4, 7, 4, COADA_SOR) + E(20, -4, 7, 4, COADA_SOR);
    s += G('translate(24 -40) scale(.85)', capSoarece(o, c));
    return intreg(0.27, s, 12, 2.5);
  }
  let s = L('M16 -6C40 -4 50 -24 40 -36C34 -44 26 -36 32 -30', COADA_SOR, 3.5);
  s += P('M-20 -4C-28 -24 -22 -42 -10 -50L10 -50C22 -42 28 -24 20 -4Z', c.b) + P('M-10 -46Q0 -40 10 -46C14 -32 10 -16 0 -12C-10 -16 -14 -32 -10 -46Z', c.bot, OP(0.9));
  s += E(-10, -3, 9, 4.5, COADA_SOR) + E(10, -3, 9, 4.5, COADA_SOR) + E(-7, -36, 5, 4, COADA_SOR) + E(7, -36, 5, 4, COADA_SOR);
  s += G('translate(0 -64)', capSoarece(o, c));
  return intreg(0.27, s, 10, 2.5);
}

// ================================================================ OAIA și BERBECUL
const LANA = '#f7f1e4';
const LANA_U = '#d9cfbd';
const FATA_OAIE = '#ecccb3';
const PICIOR_OAIE = '#6b5651';
function lana(cx, cy, rx, ry, n, r, f) {
  let s = E(cx, cy, rx, ry, f);
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n;
    s += C(r1(cx + Math.cos(a) * rx), r1(cy + Math.sin(a) * ry), r, f);
  }
  return s;
}
function capOaie(o = {}, berbec = false) {
  const st = stare(o);
  let s = E(-27, 0, 13, 6.5, FATA_OAIE, ROT(20, -27, 0)) + E(27, 0, 13, 6.5, FATA_OAIE, ROT(-20, 27, 0));
  s += E(-27, 0, 8, 3.5, '#e9a3a0', ROT(20, -27, 0)) + E(27, 0, 8, 3.5, '#e9a3a0', ROT(-20, 27, 0));
  s += E(0, 6, 21, 26, FATA_OAIE) + P('M-21 8C-20 24 -10 32 0 32C10 32 20 24 21 8C14 22 -14 22 -21 8Z', '#c9a189', OP(0.35));
  s += lana(0, -20, 14, 6, 7, 8, LANA);
  if (berbec) {
    const corn = (m) => G(`scale(${m} 1)`, L('M14 -14C30 -28 46 -12 40 2C34 14 20 10 22 -2C24 -8 30 -6 30 -2', '#cfae7e', 8) + L('M18 -18l4 6M28 -22l0 7M38 -16l-4 5', '#a8875a', 1.6));
    s += corn(1) + corn(-1);
  }
  s += ochi(9, 3, { stare: st, r: 5, pleoapa: FATA_OAIE });
  s += E(-4, 18, 2, 1.4, '#9a6a5a') + E(4, 18, 2, 1.4, '#9a6a5a') + gura(22, { fata: o.fata || 'zambet', l: 4 }) + obraji(15, 13, 4.5);
  return s;
}
function oaie(o = {}, berbec = false) {
  const p = o.poza || 'sta';
  if (p === 'doarme') {
    let s = lana(-2, -30, 44, 18, 11, 13, LANA_U).replace(/<(ellipse|circle) /g, '<$1 transform="translate(2 3)" ') + lana(-2, -30, 44, 18, 11, 13, LANA);
    s += G('translate(40 -28) rotate(10) scale(.8)', capOaie({ ...o, ochi: 'inchisi' }, berbec));
    return intreg(berbec ? 0.76 : 0.73, s, 40, 5);
  }
  const m = p === 'merge';
  const pic = (x, rot, f) => picior(x, -34, 8, 34, f, { rot: m ? rot : 0, copita: '#3e302d' });
  let s = pic(-28, -12, '#4e3e3a') + pic(20, 12, '#4e3e3a');
  s += lana(-4, -50, 40, 22, 11, 13, LANA_U).replace(/<(ellipse|circle) /g, '<$1 transform="translate(2 3)" ') + lana(-4, -50, 40, 22, 11, 13, LANA);
  s += C(-20, -66, 6, '#fff', OP(0.5)) + C(2, -70, 5, '#fff', OP(0.45));
  s += pic(-36, 14, PICIOR_OAIE) + pic(12, -14, PICIOR_OAIE);
  s += G('translate(40 -66) scale(.85)', capOaie(o, berbec));
  return intreg(berbec ? 0.76 : 0.73, s, 40, 5);
}

// ================================================================ VACA (și vițelul)
const VACI = [
  { b: '#f8f3eb', u: '#d7ccbc', pata: '#3b3236', coada: '#3b3236' }, // bălțată, alb cu negru
  { b: '#f8f3eb', u: '#d7ccbc', pata: '#b8662f', coada: '#8a4a22' }, // bălțată, alb cu roșcat
  { b: '#b96f3b', u: '#8a4e26', pata: '#f8f3eb', coada: '#6e3c1c' }, // roșcată
];
const BOT_VACA = '#f4b8ad';
function capVaca(o = {}, c = VACI[0], vitel = false) {
  const st = stare(o);
  let s = '';
  if (!vitel) s += P('M-16 -24C-22 -36 -20 -46 -12 -46C-14 -40 -12 -32 -8 -26Z', '#efe3c6') + P('M16 -24C22 -36 20 -46 12 -46C14 -40 12 -32 8 -26Z', '#efe3c6');
  s += E(-37, -14, 14, 7, c.b, ROT(-18, -37, -14)) + E(37, -14, 14, 7, c.pata, ROT(18, 37, -14));
  s += E(-37, -14, 8, 3.6, BOT_VACA, ROT(-18, -37, -14)) + E(37, -14, 8, 3.6, BOT_VACA, ROT(18, 37, -14));
  s += P('M-28 -14C-30 -34 30 -34 28 -14L27 6C26 18 -26 18 -27 6Z', c.b);
  s += P('M6 -31C18 -31 28 -26 28 -14L27 -6C20 -10 14 -18 6 -31Z', c.pata);
  s += P('M-6 -31Q0 -40 6 -31Q0 -34 -6 -31Z', c.b === '#f8f3eb' ? c.b : c.pata);
  s += E(0, 14, 26, 16, BOT_VACA) + E(-9, 12, 3.4, 4.4, '#c97c75') + E(9, 12, 3.4, 4.4, '#c97c75') + E(-14, 7, 5, 2.5, '#fff', OP(0.4));
  s += ochi(13, -10, { stare: st, r: 5.5, pleoapa: c.b });
  s += gura(22, { fata: o.fata || 'zambet', l: 6 }) + obraji(26, 0, 4.5);
  return s;
}
function vaca(o = {}, c = VACI[0], vitel = false) {
  const p = o.poza || 'sta';
  const cid = uid('vc');
  const copita = '#5a4740';
  const pete = (cx, cy, rx, ry) => `<clipPath id="${cid}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>${E(cx, cy, rx, ry, c.b)}<g clip-path="url(#${cid})">${E(cx - rx * 0.45, cy - ry * 0.5, rx * 0.34, ry * 0.5, c.pata)}${E(cx + rx * 0.25, cy + ry * 0.15, rx * 0.26, ry * 0.55, c.pata, ROT(20, cx + rx * 0.25, cy + ry * 0.15))}${E(cx + rx * 0.85, cy - ry * 0.7, rx * 0.2, ry * 0.4, c.pata)}</g>${P(`M${cx - rx} ${cy + 4}C${cx - rx} ${cy + ry + 2} ${cx + rx} ${cy + ry + 2} ${cx + rx} ${cy + 4}C${cx + rx * 0.6} ${cy + ry * 0.8} ${cx - rx * 0.6} ${cy + ry * 0.8} ${cx - rx} ${cy + 4}Z`, c.u, OP(0.3))}`;
  if (p === 'doarme') {
    let s = L('M-70 -20C-86 -14 -84 0 -72 0', c.b, 4) + E(-72, 0, 6, 4, c.coada);
    s += E(-40, -8, 22, 8, c.u) + pete(-18, -30, 56, 30) + E(26, -8, 20, 7, c.b) + E(44, -8, 6, 6, copita);
    s += G('translate(44 -44) rotate(10) scale(.9)', capVaca({ ...o, ochi: 'inchisi' }, c, vitel));
    return intreg(vitel ? 0.6 : 0.72, s, 44, 5);
  }
  const m = p === 'merge';
  const lp = vitel ? 52 : 60;
  const w = vitel ? 12 : 15;
  let s = L(`M-70 ${-lp - 28}C-82 ${-lp - 12} -80 ${-lp + 8} -78 ${-lp + 20}`, c.b, 4) + E(-78, -lp + 24, 5, 8, c.coada);
  s += picior(-54, -lp, w, lp, c.u, { rot: m ? -10 : 0, copita }) + picior(12, -lp, w, lp, c.u, { rot: m ? 10 : 0, copita });
  s += pete(-22, -lp - 20, vitel ? 48 : 56, vitel ? 26 : 32);
  if (!vitel) s += E(-14, -lp + 10, 11, 8, BOT_VACA) + L(`M-19 ${-lp + 16}v4M-14 ${-lp + 17}v4M-9 ${-lp + 16}v4`, BOT_VACA, 3);
  s += picior(-64, -lp + 2, w, lp - 2, c.b, { rot: m ? 12 : 0, copita }) + picior(22, -lp + 2, w, lp - 2, c.b, { rot: m ? -14 : 0, copita });
  s += P(`M10 ${-lp - 40}C24 ${-lp - 48} 38 ${-lp - 46} 44 ${-lp - 36}L40 ${-lp}C30 ${-lp + 4} 20 ${-lp + 2} 14 ${-lp - 2}Z`, c.b);
  if (!vitel) s += L(`M22 ${-lp - 14}Q34 ${-lp - 6} 46 ${-lp - 12}`, '#b5584a', 4) + P(`M30 ${-lp - 8}h10l3 12h-16Z`, '#f2c046') + C(35, -lp + 6, 2.5, '#b8862a');
  s += G(`translate(44 ${-lp - 48}) scale(${vitel ? 0.95 : 0.9})`, capVaca(o, c, vitel));
  return intreg(vitel ? 0.6 : 0.79, s, 44, 5);
}

// ================================================================ PORCUL (și purcelușul)
const PORC = { b: '#f4aaa9', u: '#d8858a', bot: '#f9c6c4', rat: '#f7bdbd', nari: '#c0646e' };
function capPorc(o = {}, c = PORC) {
  const st = stare(o);
  const ureche = (m) => G(`scale(${m} 1)`, P('M8 -26C14 -36 30 -40 36 -34C40 -28 34 -14 24 -10Z', c.b) + P('M14 -26C20 -32 30 -34 33 -31C35 -27 31 -19 25 -16Z', c.u, OP(0.6)));
  let s = E(0, 0, 30, 27, c.b) + P('M-30 2C-28 20 -14 27 0 27C14 27 28 20 30 2C22 18 -22 18 -30 2Z', c.u, OP(0.3));
  s += ureche(1) + ureche(-1);
  s += E(0, 8, 13, 9.5, c.u) + E(0, 7, 12, 8.5, c.rat) + E(-4.5, 7, 2.4, 3.6, c.nari) + E(4.5, 7, 2.4, 3.6, c.nari);
  s += ochi(13, -9, { stare: st, r: 4.8, pleoapa: c.b });
  s += gura(20, { fata: o.fata || 'zambet', l: 4.5 }) + obraji(21, 8, 5);
  return s;
}
function porc(o = {}, pui = false) {
  const c = PORC;
  const p = o.poza || 'sta';
  const k = pui ? 0.57 : 0.78;
  const cap = pui ? 1.12 : 1;
  if (p === 'doarme') {
    let s = E(-8, -26, 44, 26, c.b) + P('M-52 -24C-50 -6 -30 0 -8 0C14 0 32 -6 36 -18C22 -8 -38 -8 -52 -24Z', c.u, OP(0.3));
    s += L('M-50 -34c-8 -6 -14 2 -8 6c6 3 8 -6 2 -10', c.u, 3) + E(22, -5, 12, 5, c.u);
    s += G(`translate(30 -28) rotate(6) scale(${cap * 0.85})`, capPorc({ ...o, ochi: 'inchisi' }, c));
    return intreg(k, s, 32, 4);
  }
  const m = p === 'merge';
  const pic = (x, rot, f, l) => picior(x, -l, 12, l, f, { rot: m ? rot : 0, copita: '#c97c82' });
  let s = L('M-48 -46c-8 -6 -14 2 -8 6c6 3 8 -6 2 -10', c.u, 3);
  s += pic(-34, -10, c.u, 24) + pic(12, 10, c.u, 24);
  s += E(-8, -38, 42, 28, c.b) + P('M-50 -34C-48 -16 -28 -10 -8 -10C14 -10 32 -16 34 -30C20 -20 -38 -20 -50 -34Z', c.u, OP(0.3)) + E(-20, -54, 10, 5, '#fff', OP(0.3));
  s += pic(-42, 12, c.b, 22) + pic(20, -12, c.b, 22);
  s += G(`translate(30 ${pui ? -56 : -52}) scale(${cap})`, capPorc(o, c));
  return intreg(k, s, 32, 4);
}

// ================================================================ CALUL și MĂGĂRUȘUL
const CAI = [
  { b: '#ac6d3c', u: '#7c4b26', bot: '#c9916a', coama: '#4b2e1c', copita: '#3d2a20', stea: '#fbf5ec' }, // murg
  { b: '#f7f2ea', u: '#d6cbbb', bot: '#f2d6cd', coama: '#e2d9cd', copita: '#9c9088' }, // alb
  { b: '#e1b46a', u: '#b5863e', bot: '#f2d6a8', coama: '#f8eed9', copita: '#7c5a36' }, // bălan
  { b: '#6f4b36', u: '#4a3022', bot: '#8e6852', coama: '#2c2019', copita: '#241a15', stea: '#fbf5ec' }, // roib închis
];
const CAL_BATRAN = { b: '#7c5640', u: '#553826', bot: '#a07e68', coama: '#d4cdc5', copita: '#33261f', stea: '#fbf5ec' };
const MAGAR = { b: '#a39b95', u: '#77706b', bot: '#efe8df', coama: '#5b5450', copita: '#3e3835' };
function capCal(o = {}, c = CAI[0], magar = false) {
  const st = stare(o);
  let s = '';
  if (magar) {
    s += `<g${ROT(-28, -16, -26)}>${E(-16, -50, 7.5, 24, c.u)}</g><g${ROT(-12, -8, -26)}>${E(-8, -52, 8, 25, c.b)}${E(-8, -54, 4, 17, '#e3cfc3')}${E(-8, -72, 6, 6, c.coama, OP(0.8))}</g>`;
  } else {
    s += P('M-24 -22L-26 -46Q-24 -49 -21 -46L-12 -28Z', c.u) + P('M-16 -26L-14 -50Q-12 -53 -9 -50L-2 -30Z', c.b) + P('M-13 -31L-12 -45L-6 -32Z', c.u, OP(0.5));
  }
  s += P('M-24 -14C-26 -30 -10 -38 4 -32C14 -28 22 -16 30 -2C38 10 36 24 24 28C14 31 4 28 -4 22C-16 14 -24 4 -24 -14Z', c.b);
  s += P('M-24 -8C-22 6 -12 16 -2 22C6 27 14 30 22 28C10 24 -4 14 -24 -8Z', c.u, OP(0.3));
  if (c.stea) s += P('M-4 -30C2 -30 4 -26 4 -20L14 0C10 2 8 0 6 -4L-4 -22Z', c.stea, OP(0.95));
  s += P('M18 6C26 2 36 6 37 16C38 24 32 29 24 28C18 27 12 22 12 16C12 11 14 8 18 6Z', c.bot);
  s += E(30, 13, 2.2, 3.2, c.u);
  if (magar) s += E(0, -10, 8.5, 8.5, c.bot, OP(0.55));
  else s += P('M-18 -28C-10 -34 0 -32 4 -24C-2 -26 -6 -24 -8 -18C-10 -24 -14 -26 -18 -22Z', c.coama);
  s += unOchi(0, -10, st, 5.5, c.b);
  s += G('translate(24 24) rotate(-10) scale(.75)', gura(0, { fata: o.fata || 'zambet', l: 5 })) + unObraz(8, 9, 5.5);
  return s;
}
function cal(o = {}, c = CAI[0], magar = false) {
  const p = o.poza || 'sta';
  const k = magar ? 0.47 : 0.71;
  const coama = magar
    ? (y) => L(`M4 ${y + 2}C10 ${y - 22} 22 ${y - 40} 38 ${y - 50}`, c.coama, 7, ' stroke-dasharray="1 5"') + L(`M4 ${y + 2}C10 ${y - 22} 22 ${y - 40} 38 ${y - 50}`, c.coama, 4)
    : (y) => P(`M0 ${y + 4}C6 ${y - 20} 20 ${y - 40} 36 ${y - 50}L42 ${y - 42}C34 ${y - 38} 30 ${y - 32} 28 ${y - 26}C24 ${y - 30} 22 ${y - 22} 20 ${y - 16}C16 ${y - 18} 14 ${y - 10} 14 ${y - 4}C10 ${y - 6} 8 ${y} 8 ${y + 4}Z`, c.coama);
  const coadaCal = (x, y, a = 0) => `<g${ROT(a, x, y)}>${magar
    ? L(`M${x} ${y}C${x - 10} ${y + 14} ${x - 12} ${y + 34} ${x - 10} ${y + 50}`, c.b, 4) + E(x - 10, y + 54, 5, 9, c.coama)
    : P(`M${x + 2} ${y - 4}C${x - 18} ${y + 4} ${x - 22} ${y + 38} ${x - 14} ${y + 62}C${x - 10} ${y + 50} ${x - 6} ${y + 30} ${x + 4} ${y + 16}Z`, c.coama) + P(`M${x} ${y + 4}C${x - 8} ${y + 20} ${x - 6} ${y + 44} ${x - 2} ${y + 58}C${x + 2} ${y + 42} ${x + 2} ${y + 24} ${x + 6} ${y + 12}Z`, c.coama, OP(0.75))}</g>`;
  if (p === 'doarme') {
    let s = coadaCal(-72, -36, 50) + E(-44, -8, 22, 8, c.u);
    s += E(-20, -28, 56, 26, c.b) + P('M-76 -26C-74 -6 -46 0 -20 0C8 0 30 -6 34 -18C14 -8 -56 -8 -76 -26Z', c.u, OP(0.3));
    s += P('M14 -40C24 -58 34 -66 46 -66L58 -44C48 -40 40 -30 34 -14Z', c.b) + G('translate(12 -18) scale(1 .55)', coama(-40));
    s += E(22, -7, 24, 7, c.b) + E(44, -7, 6, 6, c.copita);
    s += G('translate(62 -40) rotate(30) scale(.9)', capCal({ ...o, ochi: 'inchisi' }, c, magar));
    return intreg(k, s, 44, 5);
  }
  const m = p === 'merge';
  const lp = magar ? 50 : 60;
  const pic = (x, rot, f, l) => picior(x, -l, 13, l, f, { rot: m ? rot : 0, copita: c.copita });
  let s = coadaCal(-78, -lp - 32, m ? 12 : 4);
  s += pic(-58, -10, c.u, lp) + pic(10, 12, c.u, lp);
  s += E(-26, -lp - 16, 54, 28, c.b) + P(`M-80 ${-lp - 12}C-78 ${-lp + 10} -50 ${-lp + 12} -26 ${-lp + 12}C2 ${-lp + 12} 24 ${-lp + 6} 28 ${-lp - 8}C10 ${-lp + 2} -60 ${-lp + 2} -80 ${-lp - 12}Z`, c.u, OP(0.3));
  if (magar) s += E(-24, -lp + 4, 36, 8, c.bot, OP(0.8));
  s += pic(-70, 14, c.b, lp - 1) + pic(20, -16, c.b, lp - 1);
  s += P(`M2 ${-lp - 34}C12 ${-lp - 60} 24 ${-lp - 76} 40 ${-lp - 80}L58 ${-lp - 58}C46 ${-lp - 50} 38 ${-lp - 34} 30 ${-lp - 10}Z`, c.b) + coama(-lp - 32);
  s += G(`translate(56 ${-lp - 72}) rotate(10)`, capCal(o, c, magar));
  return intreg(k, s, 44, 5);
}

// ================================================================ PĂSĂRILE DE CURTE
const PICIOR_PASARE = '#eba23a';
const CREASTA = '#e04a3f';
const GAINI = [
  { b: '#c97b43', u: '#9a5528', coada: '#7a3e22' }, // roșcată
  { b: '#f8f3eb', u: '#d9cdbd', coada: '#e6ddd0' }, // albă
  { b: '#6e5d55', u: '#4b3e38', coada: '#33292c' }, // neagră
];
const COCOS = { b: '#b84c2f', u: '#86331f', gat: '#eba63e', coada: ['#2c5a4e', '#3b3a6a', '#2c5a4e'] };
/** Capul păsării de curte, din profil, centrat în (0,0), raza 15. creasta: 1 găină, 1.6 cocoș. */
function capPasare(o, c, creasta = 1) {
  const st = stare(o);
  const f = o.fata || 'zambet';
  let s = G(`scale(${creasta})`, P('M-9 -11C-12 -19 -6 -23 -3 -16C-3 -25 6 -25 5 -16C8 -23 15 -19 10 -10Z', CREASTA));
  s += C(0, 0, 15, c.cap || c.gat || c.b);
  s += G(`scale(${creasta > 1 ? 1.3 : 1})`, P('M8 5C6 15 14 18 15 7Z', CREASTA));
  s += f === 'mirat' || f === 'rade' ? P('M12 -6L24 -3L12 0Z', '#f0a43a') + P('M12 2L21 5L12 6Z', '#d98a2a') : P('M12 -5L24 0L12 5Z', '#f0a43a') + P('M12 0H23', '#c97f22');
  s += unOchi(4, -3, st, 3.8, c.cap || c.gat || c.b) + unObraz(-1, 6, 3.5);
  return s;
}
function gaina(o = {}, c = GAINI[0]) {
  const p = o.poza || 'sta';
  const jos = p === 'doarme' ? 9 : 0;
  let s = '';
  if (p === 'sta' || p === 'merge') s += L(p === 'merge' ? 'M-6 -10v10M8 -10l7 5' : 'M-6 -10v10M8 -10v10', PICIOR_PASARE, 3) + L(p === 'merge' ? 'M-11 0h9M14 -5l5 3' : 'M-11 0h9M3 0h9', PICIOR_PASARE, 2.5);
  if (p === 'zboara') s += L('M-6 -10l-4 8M8 -10l-2 9', PICIOR_PASARE, 3);
  let b = P('M-26 -40C-36 -58 -32 -72 -22 -68C-22 -56 -18 -48 -14 -44Z', c.coada) + P('M-30 -34C-46 -46 -46 -60 -36 -60C-32 -50 -26 -42 -22 -38Z', c.coada) + P('M-30 -28C-46 -32 -50 -44 -42 -46C-36 -38 -30 -34 -24 -32Z', c.coada, OP(0.85));
  if (p === 'zboara') b += P('M-6 -40C-24 -62 -14 -82 2 -78C2 -66 4 -54 6 -42Z', c.u);
  b += E(-2, -30, 30, 23, c.b) + P('M2 -48C12 -62 30 -64 33 -52C36 -40 30 -28 20 -20Z', c.b);
  b += P('M-32 -28C-30 -12 -16 -7 -2 -7C14 -7 26 -14 28 -24C14 -16 -20 -16 -32 -28Z', c.u, OP(0.3));
  b += p === 'zboara' ? P('M-12 -36C-28 -56 -20 -74 -6 -72C-4 -58 0 -48 4 -38Z', c.u) : P('M-22 -32C-18 -42 4 -44 12 -34C8 -22 -10 -18 -22 -32Z', c.u) + L('M-14 -30l6 4M-6 -32l6 5', c.b, 1.6, OP(0.6));
  b += G(p === 'doarme' ? 'translate(18 -50)' : 'translate(22 -58)', capPasare({ ...o, ochi: p === 'doarme' ? 'inchisi' : o.ochi }, c));
  s += G(`translate(0 ${jos + (p === 'zboara' ? -12 : 0)})`, b);
  return intreg(0.53, s, 18, 3);
}
function cocos(o = {}) {
  const c = COCOS;
  const p = o.poza || 'sta';
  const jos = p === 'doarme' ? 20 : p === 'zboara' ? -12 : 0;
  let s = '';
  if (p === 'sta' || p === 'merge') s += L(p === 'merge' ? 'M-6 -22v22M8 -22l8 12' : 'M-6 -22v22M8 -22v22', PICIOR_PASARE, 3.5) + L(p === 'merge' ? 'M-12 0h11M16 -10l6 3' : 'M-12 0h11M3 0h11', PICIOR_PASARE, 2.5);
  if (p === 'zboara') s += L('M-6 -22l-4 12M8 -22l-2 12', PICIOR_PASARE, 3.5);
  let b = L('M-24 -54C-42 -84 -68 -76 -62 -46', c.coada[0], 8) + L('M-26 -48C-50 -68 -70 -52 -60 -30', c.coada[1], 7) + L('M-26 -42C-46 -50 -58 -36 -50 -22', c.coada[2], 6);
  if (p === 'zboara') b += P('M-6 -52C-24 -74 -14 -94 2 -90C2 -78 4 -66 6 -54Z', c.u);
  b += E(-4, -44, 28, 22, c.b) + P('M-32 -42C-30 -26 -18 -22 -4 -22C12 -22 22 -28 24 -38C10 -30 -20 -30 -32 -42Z', c.u, OP(0.3));
  b += P('M0 -60C6 -78 20 -86 30 -82C36 -70 32 -48 20 -34C10 -36 2 -46 0 -60Z', c.gat) + L('M8 -64l4 10M16 -66l3 12M24 -64l0 12', '#d08a2a', 1.6, OP(0.7));
  b += p === 'zboara' ? P('M-12 -48C-28 -68 -20 -86 -6 -84C-4 -70 0 -60 4 -50Z', c.u) : P('M-24 -46C-20 -56 2 -58 10 -48C6 -36 -12 -32 -24 -46Z', c.u) + L('M-16 -44l6 4M-8 -46l6 5', c.b, 1.6, OP(0.6));
  b += G(p === 'doarme' ? 'translate(18 -70)' : 'translate(22 -80)', capPasare({ ...o, ochi: p === 'doarme' ? 'inchisi' : o.ochi }, c, 1.6));
  s += G(`translate(0 ${jos})`, b);
  return intreg(0.5, s, 18, 3);
}
function capPuiF(o) {
  const f = o.fata || 'zambet';
  return C(0, 0, 14, PUI.b) + L('M-1 -14q-1 -6 3 -7M2 -14q3 -5 7 -3', PUI.u, 2) + ochi(5.5, -2, { stare: stare(o), r: 3.4, pleoapa: PUI.b }) + P(f === 'mirat' || f === 'rade' ? 'M-3.5 3h7l-3.5 6Z' : 'M-4 3h8l-4 5Z', '#f0a03a') + obraji(10, 4, 2.8);
}
function capPuiP(o) {
  const f = o.fata || 'zambet';
  return C(0, 0, 12, PUI.b) + L('M-2 -11q0 -6 4 -6M1 -11q3 -5 7 -2', PUI.u, 2) + P(f === 'mirat' || f === 'rade' ? 'M11 -4l8 1l-8 3ZM11 1l6 2l-6 1Z' : 'M11 -3l8 3l-8 3Z', '#f0a03a') + unOchi(4, -2, stare(o), 3.4, PUI.b) + unObraz(0, 5, 2.8);
}
const capPuiFata = (o = {}) => G('scale(2.6) translate(0 2)', capPuiF(o));
const capPuiProfil = (o = {}) => G('scale(2.7) translate(-4 3)', capPuiP(o));
// puiul de găină: din profil (🐤), din față (🐥), din ou (🐣)
const PUI = { b: '#f7d04a', u: '#e2a92b' };
function pui(o = {}, fel = 'profil') {
  const c = PUI;
  const st = stare(o);
  const p = o.poza || 'sta';
  const f = o.fata || 'zambet';
  const cioc = f === 'mirat' || f === 'rade';
  if (fel === 'ou') {
    let s = E(-17, -20, 5, 7, c.u, ROT(-30, -17, -20)) + E(17, -20, 5, 7, c.u, ROT(30, 17, -20));
    s += G('translate(0 -26)', capPuiF(o));
    s += P('M-11 -34C-10 -46 10 -46 11 -34L7 -37L3 -33L-1 -37L-5 -33L-9 -37Z', '#fbf6ea');
    s += P('M-20 -16C-20 -4 -12 0 0 0C12 0 20 -4 20 -16L14 -21L8 -15L2 -21L-4 -15L-10 -21L-16 -15Z', '#fbf6ea') + P('M20 -16C20 -4 12 0 0 0C10 -4 16 -10 17 -18Z', '#d9cdb8', OP(0.6));
    return intreg(0.46, s, 9, 2);
  }
  if (fel === 'fata' && p !== 'doarme') {
    let s = L('M-6 -3v3M6 -3v3', PICIOR_PASARE, 2.4) + L('M-9 0h6M3 0h6', PICIOR_PASARE, 2);
    const ar = p === 'zboara' ? [-40, 40] : [20, -20];
    s += E(-17, -22, 6, 10, c.u, ROT(ar[0], -17, -22)) + E(17, -22, 6, 10, c.u, ROT(ar[1], 17, -22));
    s += E(0, -18, 18, 16, c.b) + G('translate(0 -36)', capPuiF(o));
    return intreg(0.42, s, 9, 2);
  }
  const jos = p === 'doarme' ? 4 : 0;
  let s = '';
  if (p !== 'doarme') s += L(p === 'merge' ? 'M-4 -4v4M4 -4l4 3' : 'M-4 -4v4M4 -4v4', PICIOR_PASARE, 2.2) + L('M-7 0h5', PICIOR_PASARE, 2);
  let b = E(-2, -18, 18, 15, c.b) + P('M-6 -12C-14 -12 -22 -20 -20 -30C-14 -24 -8 -22 -2 -22Z', c.b);
  b += p === 'zboara' ? P('M-8 -22C-18 -36 -10 -46 0 -42C0 -34 2 -28 2 -22Z', c.u) : E(-6, -18, 9, 6.5, c.u, ROT(15, -6, -18));
  const cy = p === 'doarme' ? -28 : -34;
  b += G(`translate(10 ${cy})`, capPuiP({ ...o, ochi: p === 'doarme' ? 'inchisi' : st }));
  s += G(`translate(0 ${jos + (p === 'zboara' ? -6 : 0)})`, b);
  return intreg(0.44, s, 9, 2);
}
// rața
const RATE = [
  { b: '#f8f4ec', u: '#d8cdbd' }, // albă
  { b: '#f6d04d', u: '#e0aa2e' }, // galbenă
  { b: '#c9b8a2', u: '#9a8670', cap: '#3d7a5c', piept: '#9a5a3a' }, // sălbatică
];
function rata(o = {}, c = RATE[0]) {
  const p = o.poza || 'sta';
  const st = stare(o);
  const ciocC = '#f0a03a';
  let s = '';
  if (p === 'sta' || p === 'merge') s += L(p === 'merge' ? 'M-4 -6v6M8 -6l5 4' : 'M-4 -6v6M8 -6v6', ciocC, 3) + P(p === 'merge' ? 'M-10 1h11l-4 -3ZM12 -2l8 4l-1 -5Z' : 'M-10 1h11l-4 -3ZM2 1h11l-4 -3Z', ciocC);
  const jos = p === 'doarme' ? 5 : p === 'zboara' ? -10 : 0;
  let b = '';
  if (p === 'zboara') b += P('M-8 -30C-28 -52 -16 -72 0 -66C0 -52 4 -40 8 -30Z', c.u);
  b += P('M-36 -24C-40 -12 -26 -4 -2 -4C22 -4 34 -12 34 -24C34 -32 26 -36 16 -34L-26 -34C-32 -38 -38 -42 -46 -42C-40 -36 -38 -30 -36 -24Z', c.b);
  if (c.piept) b += P('M16 -34C26 -36 34 -30 34 -22C34 -14 28 -10 22 -8C24 -18 22 -28 16 -34Z', c.piept);
  b += P('M-38 -20C-34 -8 -20 -4 -2 -4C20 -4 32 -10 34 -20C24 -12 -20 -12 -38 -20Z', c.u, OP(0.3));
  const hx = p === 'doarme' ? 16 : 22;
  const hy = p === 'doarme' ? -42 : -56;
  b += P(`M8 -28C${hx - 14} ${hy + 10} ${hx - 10} ${hy + 4} ${hx - 6} ${hy}L${hx + 10} ${hy + 4}C${hx + 6} ${hy + 14} ${hx + 4} -38 28 -26Z`, c.cap ? c.b : c.b);
  if (c.cap) b += L(`M${hx - 7} ${hy + 12}L${hx + 7} ${hy + 14}`, '#fff', 2.5);
  b += p === 'zboara' ? P('M-14 -26C-34 -46 -24 -64 -8 -60C-6 -46 0 -36 4 -28Z', c.u) : P('M-26 -22C-22 -32 4 -34 14 -24C6 -14 -14 -12 -26 -22Z', c.u);
  b += G(`translate(${hx} ${hy})`, capRataMic({ ...o, ochi: p === 'doarme' ? 'inchisi' : st }, c));
  s += G(`translate(0 ${jos})`, b);
  return intreg(0.62, s, 20, 3);
}
function capRataMic(o, c) {
  const cc = c.cap || c.b;
  const f = o.fata || 'zambet';
  return C(0, 0, 14, cc) + P(f === 'mirat' || f === 'rade' ? 'M10 -4C18 -7 26 -5 28 -2L11 0ZM11 3L26 4C24 8 16 9 10 6Z' : 'M10 -2C18 -4 26 -2 28 2C26 6 18 7 10 5Z', '#f0a03a') + L('M14 2h10', '#c97f22', 1.2) + unOchi(3, -4, stare(o), 3.6, cc) + unObraz(-2, 5, 3.2);
}
const capRata = (o = {}, c = RATE[0]) => G('scale(2.2) translate(-7 0)', capRataMic(o, c));
function capCurcanMic(o) {
  return C(0, 0, 12, '#b9cfe3') + ochi(4.5, -2, { stare: stare(o), r: 3.2, pleoapa: '#b9cfe3' }) + P('M-3.5 2h7l-3.5 5Z', '#f0b03c') + P('M2 4C6 10 8 16 4 18C2 14 0 10 0 6Z', '#d9473e') + obraji(8, 4, 2.8);
}
// curcanul, din față, cu coada ca un evantai
function curcan(o = {}) {
  const st = stare(o);
  const p = o.poza || 'sta';
  const cul = ['#b8683a', '#d9a353', '#8a4f2c'];
  let ev = '';
  for (let i = 0; i < 9; i++) {
    const a = -80 + i * 20;
    ev += `<g${ROT(a, 0, -30)}>${E(0, -62, 10, 30, cul[i % 3])}${E(0, -86, 7, 6, '#f4e2bd', OP(0.9))}</g>`;
  }
  let s = '';
  if (p !== 'doarme') s += L('M-8 -8v8M8 -8v8', PICIOR_PASARE, 3) + L('M-12 0h8M4 0h8', PICIOR_PASARE, 2.5);
  let b = (p === 'doarme' ? G('translate(0 2) scale(.82)', ev) : ev) + E(0, -28, 24, 24, '#7a5236') + E(0, -24, 15, 17, '#93653f') + E(-19, -26, 9, 16, '#664330', ROT(15, -19, -26)) + E(19, -26, 9, 16, '#664330', ROT(-15, 19, -26));
  b += P('M-6 -46C-6 -50 6 -50 6 -46L5 -38H-5Z', '#a9c2d9') + G('translate(0 -56)', capCurcanMic({ ...o, ochi: p === 'doarme' ? 'inchisi' : st }));
  s += G(`translate(0 ${p === 'doarme' ? 10 : 0})`, b);
  return intreg(0.6, s, 20, 3);
}

// ================================================================ piesele
const PIS = (o) => alege(PISICI, o.v);
const personaj = (nume, h, desen, cap) => ({ nume, tip: 'personaj', h, desen: (o = {}) => desen(o || {}), cap: (o = {}) => curat(cap(o || {})) });

export default {
  '🐈': personaj('pisică', 55, (o) => pisica(o, PIS(o)), (o) => G('translate(0 10)', capPisica(o, PIS(o)))),
  '🐱': personaj('pisică', 55, (o) => pisica(o, PIS(o)), (o) => G('translate(0 10)', capPisica(o, PIS(o)))),
  '😺': personaj('pisică', 55, (o) => pisica({ fata: 'rade', ...o }, PIS(o)), (o) => G('translate(0 10)', capPisica({ fata: 'rade', ...o }, PIS(o)))),
  '🐈‍⬛': personaj('pisică neagră', 55, (o) => pisica(o, PISICA_NEAGRA), (o) => G('translate(0 10)', capPisica(o, PISICA_NEAGRA))),
  '🐕': personaj('câine', 65, (o) => caine(o, alege(CAINI, o.v)), (o) => capCaine(o, alege(CAINI, o.v))),
  '🐶': personaj('cățel', 65, (o) => caine(o, alege(CAINI, o.v)), (o) => capCaine(o, alege(CAINI, o.v))),
  '🦮': personaj('câine-ghid', 65, (o) => caine(o, CAINE_GHID), (o) => capCaine(o, CAINE_GHID)),
  '🐩': personaj('pudel', 65, (o) => caine(o, { ...alege(PUDELI, o.v), pudel: true }), (o) => capPudel(o, alege(PUDELI, o.v))),
  '🐇': personaj('iepure', 50, (o) => iepure(o, alege(IEPURI, o.v)), (o) => G('translate(0 14) scale(.9)', capIepure(o, alege(IEPURI, o.v)))),
  '🐰': personaj('iepuraș', 50, (o) => iepure(o, alege(IEPURI, o.v), true), (o) => G('translate(0 14) scale(.9)', capIepure(o, alege(IEPURI, o.v)))),
  '🐹': personaj('hamster', 28, (o) => hamster(o, alege(HAMSTERI, o.v)), (o) => capHamster(o, alege(HAMSTERI, o.v))),
  '🐭': personaj('șoricel', 28, (o) => soarece(o, alege(SOARECI, o.v)), (o) => capSoarece(o, alege(SOARECI, o.v))),
  '🐁': personaj('șoricel', 28, (o) => soarece(o, alege(SOARECI, o.v), true), (o) => capSoarece(o, alege(SOARECI, o.v))),
  '🐑': personaj('oaie', 75, (o) => oaie(o), (o) => capOaie(o)),
  '🐏': personaj('berbec', 80, (o) => oaie(o, true), (o) => capOaie(o, true)),
  '🐄': personaj('vacă', 120, (o) => vaca(o, alege(VACI, o.v)), (o) => capVaca(o, alege(VACI, o.v))),
  '🐮': personaj('vițel', 90, (o) => vaca(o, alege(VACI, o.v), true), (o) => capVaca(o, alege(VACI, o.v), true)),
  '🐷': personaj('purceluș', 55, (o) => porc(o, true), (o) => capPorc(o)),
  '🐖': personaj('porc', 70, (o) => porc(o), (o) => capPorc(o)),
  '🐴': personaj('cal', 130, (o) => cal(o, alege(CAI, o.v)), (o) => G('translate(-6 10)', capCal(o, alege(CAI, o.v)))),
  '🐎': personaj('cal', 130, (o) => cal(o, CAL_BATRAN), (o) => G('translate(-6 10)', capCal(o, CAL_BATRAN))),
  '🫏': personaj('măgăruș', 100, (o) => cal(o, MAGAR, true), (o) => G('translate(-6 14) scale(.9)', capCal(o, MAGAR, true))),
  '🐔': personaj('găină', 45, (o) => gaina(o, alege(GAINI, o.v)), (o) => G('translate(-6 6) scale(2.2)', capPasare(o, alege(GAINI, o.v)))),
  '🐓': personaj('cocoș', 55, (o) => cocos(o), (o) => G('translate(-6 12) scale(1.8)', capPasare(o, COCOS, 1.6))),
  '🐤': personaj('puișor', 22, (o) => pui(o), (o) => capPuiProfil(o)),
  '🐥': personaj('puișor', 22, (o) => pui(o, 'fata'), (o) => capPuiFata(o)),
  '🐣': personaj('puișor din ou', 22, (o) => pui(o, 'ou'), (o) => capPuiFata(o)),
  '🦆': personaj('rață', 45, (o) => rata(o, alege(RATE, o.v)), (o) => capRata(o, alege(RATE, o.v))),
  '🦃': personaj('curcan', 60, (o) => curcan(o), (o) => G('scale(3) translate(0 -4)', capCurcanMic(o))),
};

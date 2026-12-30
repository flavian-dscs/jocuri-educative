// 🎭 Teatrul lui Kooli: păpușile. Fiecare personaj e desenat din cod, în straturi (stil 2D plat, docs/desene-animate.md §3.5):
// umbră pe sol → picioare → corp (cu flacăra / norul / aripile) → față (ochi, sprâncene, gură) → accesorii → brațe.
// Coordonatele păpușii: înălțimea = 100 de unități, picioarele la (0, 0), capul spre y = -100. Mărimea în scenă vine
// DOAR din catalog.mjs (PERSONAJE[p].inaltime), deci același personaj are aceleași proporții în orice cadru.
//
// Gura: păpușa primește forma în `st.gura` (X, A, E, O, U, M, F, L), calculată de guriLa (vizeme.mjs) și nimic altceva;
// X = gura închisă, desenată după emoție (zâmbet, buze strânse, tristă…).
// Accesoriile (ochelarii lui Kooli și ai lui Bufi, toca, diploma, ia lui Ursi, moneda și șapca lui Banu) sunt desenate
// în păpușă: o scenă nu le poate scoate.

const NAVY = '#1b2a5e';
const GURA_IN = '#6d1f2e';
const LIMBA = '#e36d7e';
const DINTI = '#ffffff';
const GALBEN = '#f6c21c';
const ALBASTRU = '#2448c9';
const OBRAJI = 'rgba(247,140,170,.55)';
const CONTUR = 4.2; // grosimea conturului, în pixeli de lume (la fel la toate personajele)

// ------------------------------------------------------------------ unelte de desen
const CACHE = new Map();
const P2 = (d) => {
  let p = CACHE.get(d);
  if (!p) { p = new Path2D(d); if (CACHE.size < 4000) CACHE.set(d, p); }
  return p;
};
const n = (x) => Math.round(x * 10) / 10;
export const cerc = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
export const elipsa = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
export const drept = (x, y, w, hh, r = 0) => (r ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${hh - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(hh - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z` : `M${x} ${y}h${w}v${hh}h${-w}Z`);
/** Umple și conturează o formă (d = text SVG). k = câte unități de păpușă are un pixel de lume. */
export function forma(ctx, d, f, k, s = NAVY, w = CONTUR, dinamic = false) {
  const p = dinamic ? new Path2D(d) : P2(d);
  if (f) { ctx.fillStyle = f; ctx.fill(p); }
  if (s) { ctx.strokeStyle = s; ctx.lineWidth = w * k; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(p); }
}
const linie = (ctx, d, s, w, k) => { ctx.strokeStyle = s; ctx.lineWidth = w * k; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(P2(d)); };
/** Text scris pe corp (numele mascotei): galben, scris de mână, mic. */
function nume(ctx, t, x, y, marime, rot, k, cul = '#ffd21f') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.font = `italic 800 ${marime}px "Trebuchet MS", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 2.6 * k;
  ctx.strokeStyle = NAVY;
  ctx.lineJoin = 'round';
  ctx.strokeText(t, 0, 0);
  ctx.fillStyle = cul;
  ctx.fillText(t, 0, 0);
  ctx.restore();
}
const rad = (g) => (g * Math.PI) / 180;
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// ------------------------------------------------------------------ fața: emoțiile
// sprInt: cât coboară capătul dinspre nas al sprâncenei (minus = urcă: tristețe, grijă); sprY: toată sprânceana în sus
// pleoapaSus / pleoapaJos: cât acoperă pleoapa (0–1); ochiK: mărimea ochilor; inchis: gura închisă (X) după emoție
export const FETE = {
  neutru: { sprInt: 0, sprY: 0, pleoapaSus: 0, pleoapaJos: 0, ochiK: 1, pupila: 1, inchis: 'zambet' },
  fericit: { sprInt: -1.5, sprY: -2.5, pleoapaSus: 0, pleoapaJos: 0.32, ochiK: 1, pupila: 1, inchis: 'zambetMare', obraji: true },
  trist: { sprInt: -4.5, sprY: -1, pleoapaSus: 0.3, pleoapaJos: 0, ochiK: 0.95, pupila: 1, inchis: 'trist' },
  mirat: { sprInt: -1, sprY: -5, pleoapaSus: 0, pleoapaJos: 0, ochiK: 1.15, pupila: 0.9, inchis: 'mic' },
  ganditor: { sprInt: 2, sprY: -2, sprAsim: 4, pleoapaSus: 0.15, pleoapaJos: 0, ochiK: 1, pupila: 1, inchis: 'stramb', privire: { x: 0.5, y: -0.7 } },
  speriat: { sprInt: -4, sprY: -4.5, pleoapaSus: 0, pleoapaJos: 0, ochiK: 1.18, pupila: 0.72, inchis: 'val' },
  bosumflat: { sprInt: 5.5, sprY: 1, pleoapaSus: 0.38, pleoapaJos: 0, ochiK: 0.95, pupila: 1, inchis: 'strans' },
  curios: { sprInt: 0, sprY: -2, sprAsim: 3, pleoapaSus: 0, pleoapaJos: 0, ochiK: 1.06, pupila: 1, inchis: 'zambet' },
  jenat: { sprInt: -2.5, sprY: -1, pleoapaSus: 0.12, pleoapaJos: 0.1, ochiK: 1, pupila: 1, inchis: 'zambetMic', obraji: true, privire: { x: -0.6, y: 0.4 } },
};

/** Clipitul: la 2–5 secunde, 0,13 s, același pentru același moment (merge și la derulare înapoi). */
function clipeste(id, tt) {
  const per = 2.6 + (hash(id) % 23) / 10;
  const faza = (hash(`${id}x`) % 100) / 100 * per;
  const x = (tt + faza) % per;
  return x < 0.13;
}

/** Ochii, sprâncenele și obrajii. F = fața din păpușă; st = starea actorului. */
function ochi(ctx, F, st, tt, k, piele) {
  const E = FETE[st.emotie] || FETE.neutru;
  const O = F.ochi;
  const priv = st.privire && (st.privire.x || st.privire.y) ? st.privire : E.privire || { x: 0, y: 0 };
  const inchisi = clipeste(st.p, tt) && !st.faraClipit;
  for (const [i, c] of [O.st, O.dr].entries()) {
    const rx = O.rx * E.ochiK;
    const ry = O.ry * E.ochiK;
    const d = elipsa(c[0], c[1], rx, ry);
    if (inchisi) {
      linie(ctx, `M${c[0] - rx} ${c[1] + 1}Q${c[0]} ${c[1] + ry * 0.55} ${c[0] + rx} ${c[1] + 1}`, NAVY, 3.2, k);
      continue;
    }
    forma(ctx, d, '#fff', k, NAVY, 2.4);
    ctx.save();
    ctx.clip(P2(d));
    const ir = O.iris * E.ochiK;
    const ix = c[0] + priv.x * (rx - ir) * 0.75;
    const iy = c[1] + priv.y * (ry - ir) * 0.6 + (E.pleoapaJos ? 0.5 : 0);
    forma(ctx, cerc(ix, iy, ir), O.cul || '#2f7fe0', k, null);
    forma(ctx, cerc(ix, iy, ir * 0.52 * E.pupila), '#111a33', k, null);
    forma(ctx, cerc(ix + ir * 0.35, iy - ir * 0.38, ir * 0.3), '#fff', k, null);
    // pleoapele (în culoarea pielii), după emoție
    const sus = E.pleoapaSus + (st.emotie === 'ganditor' && i === 0 ? 0.1 : 0);
    if (sus > 0) {
      ctx.fillStyle = piele;
      const yy = c[1] - ry + 2 * ry * sus;
      const inc = st.emotie === 'bosumflat' ? (i === 0 ? -1 : 1) * ry * 0.35 : st.emotie === 'trist' ? (i === 0 ? 1 : -1) * ry * 0.3 : 0;
      ctx.beginPath();
      ctx.moveTo(c[0] - rx - 2, c[1] - ry - 2);
      ctx.lineTo(c[0] + rx + 2, c[1] - ry - 2);
      ctx.lineTo(c[0] + rx + 2, yy - inc);
      ctx.lineTo(c[0] - rx - 2, yy + inc);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = 2.2 * k;
      ctx.beginPath();
      ctx.moveTo(c[0] - rx, yy + inc);
      ctx.lineTo(c[0] + rx, yy - inc);
      ctx.stroke();
    }
    if (E.pleoapaJos > 0) {
      ctx.fillStyle = piele;
      ctx.beginPath();
      ctx.moveTo(c[0] - rx - 2, c[1] + ry + 2);
      ctx.lineTo(c[0] - rx - 2, c[1] + ry * (1 - 2 * E.pleoapaJos) + 2);
      ctx.quadraticCurveTo(c[0], c[1] + ry * (1 - 2 * E.pleoapaJos) - ry * 0.7, c[0] + rx + 2, c[1] + ry * (1 - 2 * E.pleoapaJos) + 2);
      ctx.lineTo(c[0] + rx + 2, c[1] + ry + 2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    if (E.pleoapaJos > 0) linie(ctx, `M${c[0] - rx} ${c[1] + ry * (1 - 2 * E.pleoapaJos) + 2}Q${c[0]} ${c[1] + ry * (1 - 2 * E.pleoapaJos) - ry * 0.7} ${c[0] + rx} ${c[1] + ry * (1 - 2 * E.pleoapaJos) + 2}`, NAVY, 2.2, k);
  }
  // sprâncenele
  const S = F.spr;
  if (S) {
    for (const [i, c] of [O.st, O.dr].entries()) {
      const semn = i === 0 ? 1 : -1; // capătul dinspre nas: spre centru
      const y = S.y + E.sprY + (E.sprAsim && i === 1 ? -E.sprAsim : 0);
      const xi = c[0] + semn * S.lung * 0.5;
      const xe = c[0] - semn * S.lung * 0.5;
      const curb = st.emotie === 'fericit' || st.emotie === 'mirat' ? -2.5 : st.emotie === 'trist' ? 1 : -1;
      linie(ctx, `M${n(xe)} ${n(y)}Q${n(c[0])} ${n(y + curb - E.sprInt * 0.3)} ${n(xi)} ${n(y + E.sprInt)}`, S.cul || NAVY, S.gros || 3.4, k);
    }
  }
  if ((E.obraji || F.obraji?.mereu) && F.obraji) for (const c of [F.obraji.st, F.obraji.dr]) forma(ctx, elipsa(c[0], c[1], F.obraji.r, F.obraji.r * 0.7), F.obraji.cul || OBRAJI, k, null);
}

/** Gura: o formă de vorbire (A E O U M F L) sau închisă (X), după emoție. G = { x, y, w }. */
export function deseneazaGura(ctx, G, v, emotie, k) {
  const { x, y, w } = G;
  const E = FETE[emotie] || FETE.neutru;
  if (!v || v === 'X') {
    const l = w / 2;
    const d = {
      zambet: `M${x - l} ${y - 1}Q${x} ${y + l * 0.55} ${x + l} ${y - 1}`,
      zambetMare: `M${x - l * 1.15} ${y - 2}Q${x} ${y + l * 0.85} ${x + l * 1.15} ${y - 2}`,
      zambetMic: `M${x - l * 0.6} ${y}Q${x} ${y + l * 0.35} ${x + l * 0.6} ${y}`,
      trist: `M${x - l * 0.8} ${y + 2}Q${x} ${y - l * 0.45} ${x + l * 0.8} ${y + 2}`,
      mic: `M${x - l * 0.3} ${y}L${x + l * 0.3} ${y}`,
      stramb: `M${x - l * 0.7} ${y + 1}Q${x} ${y + 1} ${x + l * 0.7} ${y - 2}`,
      val: `M${x - l * 0.8} ${y}q${l * 0.27} ${-l * 0.25} ${l * 0.53} 0t${l * 0.53} 0t${l * 0.53} 0`,
      strans: `M${x - l * 0.6} ${y + 1.5}Q${x} ${y - 1.5} ${x + l * 0.6} ${y + 1.5}`,
    }[E.inchis] || `M${x - l} ${y}Q${x} ${y + l * 0.5} ${x + l} ${y}`;
    linie(ctx, d, NAVY, 3.2, k);
    return;
  }
  const deschis = (rx, ry, dinti, limba, dy = 0) => {
    const d = `M${x - rx} ${y + dy}C${x - rx} ${y + dy + ry * 1.3} ${x + rx} ${y + dy + ry * 1.3} ${x + rx} ${y + dy}C${x + rx} ${y + dy - ry * 0.7} ${x - rx} ${y + dy - ry * 0.7} ${x - rx} ${y + dy}Z`;
    ctx.save();
    forma(ctx, d, GURA_IN, k, null);
    ctx.clip(P2(d));
    if (limba) forma(ctx, elipsa(x, y + dy + ry * 0.9, rx * 0.7, ry * 0.55), LIMBA, k, null);
    if (dinti) forma(ctx, drept(x - rx, y + dy - ry, rx * 2, ry * 0.75), DINTI, k, null);
    ctx.restore();
    forma(ctx, d, null, k, NAVY, 2.8);
  };
  if (v === 'A') deschis(w * 0.42, w * 0.42, true, true);
  else if (v === 'E') deschis(w * 0.5, w * 0.24, true, false);
  else if (v === 'O') deschis(w * 0.28, w * 0.34, false, true);
  else if (v === 'U') deschis(w * 0.17, w * 0.2, false, false);
  else if (v === 'L') deschis(w * 0.36, w * 0.26, true, true);
  else if (v === 'F') { deschis(w * 0.36, w * 0.13, true, false); linie(ctx, `M${x - w * 0.3} ${y + w * 0.16}Q${x} ${y + w * 0.26} ${x + w * 0.3} ${y + w * 0.16}`, NAVY, 2.8, k); }
  else if (v === 'M') { linie(ctx, `M${x - w * 0.36} ${y}L${x + w * 0.36} ${y}`, NAVY, 4, k); linie(ctx, `M${x - w * 0.2} ${y + 2.6}Q${x} ${y + 3.6} ${x + w * 0.2} ${y + 2.6}`, NAVY, 2, k); }
}
/** Ciocul (Bufi): partea de jos coboară după forma gurii. */
function cioc(ctx, G, v, emotie, k) {
  const des = { X: 0, M: 0, U: 1.6, F: 1.2, L: 2.2, E: 2.6, O: 3.4, A: 4.6 }[v || 'X'] ?? 0;
  const { x, y, w } = G;
  forma(ctx, `M${x - w / 2} ${y}L${x + w / 2} ${y}L${x} ${y + w * 0.45 + des * 0.4}Z`, '#e8902a', k, NAVY, 2.4); // jos
  if (des > 0) forma(ctx, `M${x - w * 0.34} ${y + 0.6}L${x + w * 0.34} ${y + 0.6}L${x} ${y + des}Z`, GURA_IN, k, null);
  forma(ctx, `M${x - w / 2} ${y}Q${x} ${y - w * 0.55} ${x + w / 2} ${y}L${x} ${y + w * 0.5 - des * 0.25}Z`, '#f5a623', k, NAVY, 2.4); // sus
  if (emotie === 'fericit' || emotie === 'neutru' || emotie === 'curios') linie(ctx, `M${x - w * 0.9} ${y + 1}Q${x - w * 0.7} ${y + 3} ${x - w * 0.5} ${y + 1.5}M${x + w * 0.9} ${y + 1}Q${x + w * 0.7} ${y + 3} ${x + w * 0.5} ${y + 1.5}`, NAVY, 1.8, k);
}

// ------------------------------------------------------------------ brațele și picioarele
// Pozițiile brațelor: unghiuri (s = umărul, de la „jos” spre afară; c = cotul, îndoit spre corp) sau ținte (mâna merge
// la ochi, la gură, la bărbie…), cu cinematică inversă pe două segmente.
const POZE = {
  jos: { s: 16, c: 8 },
  salut: { s: 140, c: -25, flutura: true },
  palma: { s: 55, c: 70 },
  sus: { s: 158, c: 0 },
  arata: { s: 92, c: -4 },
};
function pozeBrate(gest, tt, R) {
  const j = R?.poze?.jos || POZE.jos;
  switch (gest) {
    case 'salut': return { st: j, dr: POZE.salut };
    case 'palma': return { st: j, dr: POZE.palma };
    case 'arata': return { st: j, dr: POZE.arata };
    case 'sus': return { st: POZE.sus, dr: POZE.sus };
    case 'barbie': return { st: j, dr: { tinta: 'barbie' } };
    case 'ochi': return { st: { tinta: 'ochiSt' }, dr: { tinta: 'ochiDr' } };
    case 'gura': return { st: { tinta: 'guraSt' }, dr: { tinta: 'guraDr' } };
    case 'palnie': return { st: { tinta: 'palnieSt' }, dr: { tinta: 'palnieDr' } };
    case 'floare': return { st: j, dr: { tinta: 'nas' } };
    case 'lumanare': return { st: j, dr: { tinta: 'lumanare' } };
    case 'incrucisat': return { st: { tinta: 'pieptDr' }, dr: { tinta: 'pieptSt' } };
    case 'tine': return { st: j, dr: { tinta: 'inFata' } };
    case 'numara': return { st: { tinta: 'numaraSt' }, dr: { tinta: 'numaraDr', bate: true } };
    default: return { st: j, dr: j };
  }
}
function tintaMana(R, nume) {
  const F = R.fata;
  const g = F.gura;
  const o = F.ochi;
  const pc = R.piept;
  const lat = R.latPiept;
  return {
    barbie: [g.x + 2, g.y + g.w * 0.75],
    ochiSt: [o.st[0], o.st[1] + 1], ochiDr: [o.dr[0], o.dr[1] + 1],
    guraSt: [g.x - 3, g.y + 2], guraDr: [g.x + 3, g.y + 3],
    palnieSt: [g.x - g.w * 0.9, g.y], palnieDr: [g.x + g.w * 0.9, g.y],
    nas: [g.x + 1, g.y - 4],
    lumanare: [g.x + g.w * 0.4, g.y + g.w * 0.9],
    pieptSt: [pc[0] - lat * 0.3, pc[1]], pieptDr: [pc[0] + lat * 0.3, pc[1] + 2],
    inFata: [pc[0] + lat * 0.55, pc[1] - 2],
    numaraSt: [pc[0] - lat * 0.25, pc[1] - 6], numaraDr: [pc[0] + lat * 0.3, pc[1] - 8],
  }[nume];
}
/** Un braț: umăr → cot → mână (două segmente groase) + mănușa (cu manșetă) sau mâna. */
function brat(ctx, R, parte, poza, tt, k, st) {
  const B = R.brate;
  const S = parte < 0 ? B.umar.st : B.umar.dr;
  let E;
  let M;
  if (poza.tinta) {
    let T = tintaMana(R, poza.tinta);
    if (poza.bate) T = [T[0], T[1] + Math.sin(tt * 7) * 1.5];
    const dx = T[0] - S[0];
    const dy = T[1] - S[1];
    const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(B.l1 - B.l2) + 0.5), B.l1 + B.l2 - 0.3);
    const a = Math.atan2(dy, dx);
    const cos = (B.l1 * B.l1 + d * d - B.l2 * B.l2) / (2 * B.l1 * d);
    const u = Math.acos(Math.max(-1, Math.min(1, cos)));
    // din cele două coate posibile: cel mai depărtat de corp (spre afară și în jos)
    const e1 = [S[0] + Math.cos(a + u) * B.l1, S[1] + Math.sin(a + u) * B.l1];
    const e2 = [S[0] + Math.cos(a - u) * B.l1, S[1] + Math.sin(a - u) * B.l1];
    E = parte * e1[0] + e1[1] * 0.3 > parte * e2[0] + e2[1] * 0.3 ? e1 : e2;
    M = [S[0] + Math.cos(a) * d, S[1] + Math.sin(a) * d];
  } else {
    const s = rad(poza.s);
    const fl = poza.flutura ? Math.sin(tt * 8) * 16 : 0;
    const c = rad(poza.s - poza.c + fl);
    E = [S[0] + parte * Math.sin(s) * B.l1, S[1] + Math.cos(s) * B.l1];
    M = [E[0] + parte * Math.sin(c) * B.l2, E[1] + Math.cos(c) * B.l2];
  }
  const d = `M${n(S[0])} ${n(S[1])}L${n(E[0])} ${n(E[1])}L${n(M[0])} ${n(M[1])}`;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const p = new Path2D(d);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = B.gros + 2 * CONTUR * k;
  ctx.stroke(p);
  ctx.strokeStyle = B.cul;
  ctx.lineWidth = B.gros;
  ctx.stroke(p);
  if (B.maneca) { // mâneca (de altă culoare) pe primul segment
    const q = new Path2D(`M${n(S[0])} ${n(S[1])}L${n(E[0])} ${n(E[1])}`);
    ctx.strokeStyle = B.maneca;
    ctx.lineWidth = B.gros + 1;
    ctx.stroke(q);
  }
  if (B.manseta) {
    const ux = M[0] - E[0];
    const uy = M[1] - E[1];
    const l = Math.hypot(ux, uy) || 1;
    const c0 = [M[0] - (ux / l) * B.mana * 1.25, M[1] - (uy / l) * B.mana * 1.25];
    const c1 = [M[0] - (ux / l) * B.mana * 0.55, M[1] - (uy / l) * B.mana * 0.55];
    const q = new Path2D(`M${n(c0[0])} ${n(c0[1])}L${n(c1[0])} ${n(c1[1])}`);
    ctx.lineCap = 'butt';
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = B.gros + 3 + 2 * CONTUR * k;
    ctx.stroke(q);
    ctx.strokeStyle = B.manseta;
    ctx.lineWidth = B.gros + 3;
    ctx.stroke(q);
    ctx.lineCap = 'round';
  }
  forma(ctx, cerc(M[0], M[1], B.mana), B.manusa || B.cul, k, NAVY, CONTUR, true);
  return M;
}
function picioare(ctx, R, st, tt, k) {
  const L = R.picioare;
  if (!L) return;
  const pas = st.merge && !st.zbor ? Math.sin(tt * 9) : 0;
  for (const [i, s] of [L.sold.st, L.sold.dr].entries()) {
    const sw = (i === 0 ? 1 : -1) * pas;
    const fx = s[0] + sw * L.lung * 0.35;
    const fy = -L.talpa - Math.max(0, -sw) * 2;
    if (L.cul) {
      const p = new Path2D(`M${s[0]} ${s[1]}L${n(fx)} ${n(fy - 1)}`);
      ctx.lineCap = 'round';
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = L.gros + 2 * CONTUR * k;
      ctx.stroke(p);
      ctx.strokeStyle = L.cul;
      ctx.lineWidth = L.gros;
      ctx.stroke(p);
    }
    const P = L.pantof;
    const px = fx + (i === 0 ? -P.rx * 0.25 : P.rx * 0.25);
    forma(ctx, `M${n(px - P.rx)} ${n(fy + P.ry * 0.6)}C${n(px - P.rx)} ${n(fy - P.ry * 1.3)} ${n(px + P.rx)} ${n(fy - P.ry * 1.3)} ${n(px + P.rx)} ${n(fy + P.ry * 0.6)}Z`, P.cul, k, NAVY, CONTUR, true);
    if (P.talpa) forma(ctx, drept(n(px - P.rx), n(fy + P.ry * 0.25), n(P.rx * 2), n(P.ry * 0.75), n(P.ry * 0.3)), P.talpa, k, NAVY, CONTUR * 0.7, true);
  }
}
/** Mărțișorul purtat: șnur alb-roșu cu fundiță (ex. Ursi pe ie, Bufi pe aripă, Zum ca un fular). */
export function martisor(ctx, x, y, s, k) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const kk = k / s;
  linie(ctx, 'M0 0C-6 -5 -8 2 -2 2M0 0C6 -5 8 2 2 2', '#e23b3b', 2.6, kk);
  linie(ctx, 'M0 0C-5 -3 -6 1 -2 1M0 0C5 -3 6 1 2 1', '#ffffff', 1.4, kk);
  linie(ctx, 'M-1 1L-3 8M1 1L3 8', '#e23b3b', 1.8, kk);
  forma(ctx, cerc(0, 0.5, 1.8), '#ffffff', kk, '#e23b3b', 1.2, true);
  ctx.restore();
}

// ------------------------------------------------------------------ personajele
// Fiecare păpușă: { culoare (pleoapele), fata: { ochi, spr, gura, obraji }, brate, picioare, piept, latPiept,
//   corp(ctx, st, tt, k), fataExtra?, accesorii?, nume? }. Desenul comun e în deseneazaPapusa.

function flacara(tt, lean = 0) {
  // vârfurile flăcării (sus-stânga) se leagănă încet: unde sinusoidale, fără pâlpâit rapid
  const a = Math.sin(tt * 2.3) * 2.2 + lean * 10;
  const b = Math.sin(tt * 3.1 + 1) * 2 + lean * 8;
  const c = Math.sin(tt * 2.7 + 2) * 1.8 + lean * 6;
  return `M0 -10C18 -10 31 -23 31 -40C31 -53 25 -62 16 -69C10 -74 4 -80 ${n(-2 + a * 0.3)} -88C${n(-6 + a * 0.6)} -93 ${n(-13 + a)} -98 ${n(-22 + a)} ${n(-100 + Math.abs(a) * 0.2)}C${n(-17 + a * 0.7)} -94 ${n(-16 + b * 0.5)} -89 ${n(-17 + b * 0.5)} -85C${n(-21 + b * 0.7)} -89 ${n(-28 + b)} -92 ${n(-35 + b)} -91C${n(-29 + b * 0.6)} -86 ${n(-27 + c * 0.4)} -81 -27 -76C${n(-30 + c * 0.5)} -78 ${n(-34 + c)} -79 ${n(-38 + c)} -78C-33 -71 -31 -62 -31 -40C-31 -23 -18 -10 0 -10Z`;
}

export const PAPUSI = {
  kooli: {
    culoare: '#2448c9',
    fata: { ochi: { st: [-10, -50], dr: [10, -50], rx: 7.4, ry: 8.4, iris: 5, cul: '#3a8df0' }, spr: { y: -65, lung: 9, cul: '#0f1d4d' }, gura: { x: 0, y: -31, w: 14 }, obraji: { st: [-19, -36], dr: [19, -36], r: 4 } },
    brate: { umar: { st: [-27, -35], dr: [27, -35] }, l1: 11, l2: 11, gros: 6, cul: '#2448c9', manusa: '#2f5be0', manseta: GALBEN, mana: 5.2 },
    picioare: { sold: { st: [-10, -13], dr: [10, -13] }, lung: 8, gros: 6.5, cul: '#2448c9', talpa: 2.2, pantof: { cul: '#2f5be0', talpa: GALBEN, rx: 9.5, ry: 4.6 } },
    piept: [0, -27], latPiept: 40, poarta: [-15, -24],
    corp(ctx, st, tt, k) {
      const lean = st.misc.find((m) => m.fel === 'apleaca') ? Math.sin(Math.PI * st.misc.find((m) => m.fel === 'apleaca').p) : 0;
      const d = flacara(tt, lean);
      const stralucire = st.misc.some((m) => m.fel === 'sclipeste') ? 1.6 : 1;
      ctx.globalAlpha = 0.55;
      forma(ctx, d, null, k, '#8fd8ff', CONTUR * 3.4 * stralucire, true); // conturul luminos, albastru-deschis
      ctx.globalAlpha = 1;
      forma(ctx, d, '#2448c9', k, NAVY, CONTUR, true);
      forma(ctx, 'M31 -40C31 -23 18 -10 0 -10C14 -14 25 -25 26 -40C26 -51 22 -59 15 -66C24 -60 31 -52 31 -40Z', '#1a37a5', k, null);
      ctx.globalAlpha = 0.7;
      linie(ctx, `M-25 -56C-26 -70 -23 -82 ${n(-17 + Math.sin(tt * 2.3) * 0.8)} -93`, '#a8e2ff', 2.4, k);
      ctx.globalAlpha = 1;
    },
    accesorii(ctx, st, tt, k) {
      if (st.spate) return;
      const O = this.fata.ochi;
      // ochelarii rotunzi, groși, galben-aurii (nu se scot niciodată)
      linie(ctx, 'M-21 -52L-30 -55M21 -52L30 -55', '#e0a800', 2.6, k);
      for (const c of [O.st, O.dr]) forma(ctx, cerc(c[0], c[1], 11.2), null, k, NAVY, 6.6);
      for (const c of [O.st, O.dr]) forma(ctx, cerc(c[0], c[1], 11.2), null, k, GALBEN, 3.6);
      linie(ctx, 'M-1.5 -52Q0 -54.5 1.5 -52', GALBEN, 3, k);
      // insigna-scut aurie
      forma(ctx, 'M17 -32h7v3.5q0 4.5 -3.5 6q-3.5 -1.5 -3.5 -6z', GALBEN, k, NAVY, 2);
    },
    nume: (ctx, k) => nume(ctx, 'Kooli', 0, -18, 10.5, -7, k),
    // ⚡ Kooli Fulger (6–8 ani): pelerina galbenă de erou, cu fulgerul albastru; se vede pe lângă corp și flutură ușor
    pelerina(ctx, st, tt, k) {
      const f = Math.sin(tt * 2.4) * 2.5;
      forma(ctx, `M-22 -50Q-40 -32 ${n(-46 - f)} -3Q-30 3 0 -1Q30 3 ${n(46 + f)} -3Q40 -32 22 -50Z`, GALBEN, k, NAVY, CONTUR, true);
      forma(ctx, `M${n(-40 - f * 0.6)} -30l-5 9h5l-4 9l9 -12h-5l4 -6z`, '#2448c9', k, NAVY, 1.4, true);
      if (st.spate) forma(ctx, 'M-4 -40l-8 14h8l-6 14l14 -18h-8l6 -10z', '#2448c9', k, NAVY, 1.8);
    },
  },

  zum: {
    culoare: '#facc15',
    fata: { ochi: { st: [-10, -63], dr: [10, -63], rx: 8, ry: 9.5, iris: 5.4, cul: '#2f6fd6' }, spr: { y: -78, lung: 8, gros: 3.2 }, gura: { x: 0, y: -47, w: 12 } },
    brate: { umar: { st: [-23, -55], dr: [23, -55] }, l1: 10, l2: 9, gros: 4.5, cul: '#facc15', mana: 4.4 },
    piept: [0, -45], latPiept: 40, poarta: [0, -38],
    corp(ctx, st, tt, k) {
      const halo = 0.22 + Math.sin(tt * 2.4) * 0.05;
      ctx.globalAlpha = halo;
      forma(ctx, cerc(0, -60, 46), '#fde047', k, null);
      ctx.globalAlpha = 1;
      const d = 'M-6 -84L18 -104L13 -82C24 -74 28 -62 26 -52C24 -40 15 -34 8 -32L-14 0L-6 -33C-20 -37 -28 -48 -27 -60C-26 -72 -17 -82 -6 -84Z';
      forma(ctx, d, '#facc15', k, NAVY, CONTUR);
      forma(ctx, 'M18 -104L13 -82C22 -75 26 -64 25 -54C21 -66 15 -76 8 -82Z', '#f2b705', k, null);
      if (st.merge || st.misc.some((m) => m.fel === 'sclipeste')) { // sclipici când zboară
        for (let i = 0; i < 4; i++) {
          const a = tt * 3 + i * 1.6;
          const r = 40 + (i % 2) * 12;
          const x = Math.cos(a) * r;
          const y = -60 + Math.sin(a) * r * 0.7;
          ctx.globalAlpha = 0.5 + 0.5 * Math.sin(tt * 4 + i);
          forma(ctx, `M${n(x)} ${n(y - 5)}L${n(x + 1.5)} ${n(y - 1.5)}L${n(x + 5)} ${n(y)}L${n(x + 1.5)} ${n(y + 1.5)}L${n(x)} ${n(y + 5)}L${n(x - 1.5)} ${n(y + 1.5)}L${n(x - 5)} ${n(y)}L${n(x - 1.5)} ${n(y - 1.5)}Z`, '#fff3a3', k, null, 0, true);
        }
        ctx.globalAlpha = 1;
      }
    },
  },

  bombanel: {
    culoare: '#b9c3d1',
    fata: { ochi: { st: [-14, -55], dr: [16, -55], rx: 8.5, ry: 10, iris: 5.6, cul: '#41526e' }, spr: { y: -71, lung: 11, gros: 4 }, gura: { x: 1, y: -31, w: 18 }, obraji: { st: [-30, -38], dr: [32, -38], r: 6 } },
    brate: { umar: { st: [-32, -26], dr: [34, -26] }, l1: 16, l2: 15, gros: 9, cul: '#b9c3d1', mana: 6.5 },
    poze: { jos: { s: 62, c: 70 } },
    piept: [1, -22], latPiept: 30, poarta: [-26, -20],
    culoareDupa(emotie) {
      return { bosumflat: '#8d9bb0', trist: '#a4aec0', neutru: '#bac4d2', mirat: '#c6cfdb', speriat: '#c6cfdb', curios: '#cdd5e0', ganditor: '#bac4d2', jenat: '#dfe5ee', fericit: '#eef2f7' }[emotie] || '#bac4d2';
    },
    corp(ctx, st, tt, k) {
      const cul = this.culoareDupa(st.emotie);
      this.culoare = cul;
      this.brate.cul = cul;
      const cercuri = [[-45, -32, 30], [-18, -60, 36], [20, -63, 37], [50, -34, 28]];
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = CONTUR * 2 * k;
      for (const [x, y, r] of cercuri) ctx.stroke(P2(cerc(x, y, r)));
      ctx.stroke(P2(drept(-60, -50, 120, 48, 22)));
      ctx.fillStyle = cul;
      for (const [x, y, r] of cercuri) ctx.fill(P2(cerc(x, y, r)));
      ctx.fill(P2(drept(-60, -50, 120, 48, 22)));
      ctx.globalAlpha = 0.16;
      forma(ctx, 'M-60 -26C-40 -8 40 -8 60 -26L60 -24C60 -10 50 -2 38 -2L-38 -2C-50 -2 -60 -10 -60 -24Z', '#1b2a5e', k, null);
      ctx.globalAlpha = 1;
    },
  },

  inimi: {
    culoare: '#f8c630',
    fata: { ochi: { st: [-11, -72], dr: [11, -72], rx: 7, ry: 8.4, iris: 4.9, cul: '#2f7fe0' }, spr: { y: -85, lung: 8 }, gura: { x: 0, y: -59, w: 12 }, obraji: { st: [-21, -62], dr: [21, -62], r: 4.4, mereu: true } },
    brate: { umar: { st: [-38, -66], dr: [38, -66] }, l1: 12, l2: 11, gros: 5.5, cul: '#f8c630', manusa: ALBASTRU, mana: 5 },
    picioare: { sold: { st: [-9, -30], dr: [9, -30] }, lung: 26, gros: 6, cul: '#f8c630', talpa: 2.4, pantof: { cul: ALBASTRU, rx: 9.5, ry: 5 } },
    piept: [0, -55], latPiept: 50, poarta: [-24, -56],
    corp(ctx, st, tt, k) {
      const d = 'M0 -26C-20 -40 -45 -55 -45 -76C-45 -92 -31 -100 -19 -98C-9 -97 -3 -92 0 -86C3 -92 9 -97 19 -98C31 -100 45 -92 45 -76C45 -55 20 -40 0 -26Z';
      forma(ctx, d, null, k, NAVY, CONTUR * 2.6);
      forma(ctx, d, '#f8c630', k, ALBASTRU, CONTUR * 1.4);
      if (!st.spate) forma(ctx, 'M0 -40C-14 -50 -33 -60 -33 -75C-33 -86 -24 -91 -16 -90C-9 -89 -3 -85 0 -80C3 -85 9 -89 16 -90C24 -91 33 -86 33 -75C33 -60 14 -50 0 -40Z', '#fcecc6', k, null);
    },
    nume: (ctx, k) => nume(ctx, 'Inimi', 0, -43, 9, -5, k),
  },

  bufi: {
    culoare: '#f2c230',
    fata: { ochi: { st: [-11, -61], dr: [11, -61], rx: 7.6, ry: 8.6, iris: 5.2, cul: '#2f7fe0' }, spr: { y: -76, lung: 8, cul: '#8a5a12' }, gura: { x: 0, y: -52, w: 8, cioc: true } },
    brate: { umar: { st: [-29, -48], dr: [29, -48] }, l1: 12, l2: 12, gros: 8.5, cul: '#2a50c8', mana: 5 },
    picioare: { sold: { st: [-11, -12], dr: [11, -12] }, lung: 7, gros: 5, cul: '#e8902a', talpa: 2.2, pantof: { cul: ALBASTRU, talpa: GALBEN, rx: 9, ry: 4.4 } },
    piept: [0, -36], latPiept: 46, poarta: [-22, -44],
    corp(ctx, st, tt, k) {
      forma(ctx, 'M-25 -74L-21 -88L-13 -78ZM25 -74L21 -88L13 -78Z', '#f2c230', k, NAVY, CONTUR);
      forma(ctx, elipsa(0, -46, 33, 37), '#f2c230', k, NAVY, CONTUR);
      forma(ctx, 'M24 -70C33 -58 34 -36 24 -20C30 -36 30 -56 22 -68Z', '#d9a71e', k, null);
      if (!st.spate) {
        forma(ctx, cerc(-11, -61, 13), '#fbe7b5', k, null);
        forma(ctx, cerc(11, -61, 13), '#fbe7b5', k, null);
        forma(ctx, elipsa(0, -30, 19, 17), '#fbe7b5', k, null);
        for (const [x, y] of [[-8, -38], [0, -40], [8, -38], [-4, -32], [4, -32]]) linie(ctx, `M${x - 2} ${y}q2 2 4 0`, '#e2b85a', 1.4, k);
      }
    },
    accesorii(ctx, st, tt, k) {
      // toca de absolvent albastră cu ciucure galben (nu se scoate)
      forma(ctx, drept(-15, -92, 30, 9, 2), '#1f3fb0', k, NAVY, CONTUR * 0.8);
      forma(ctx, 'M-33 -94L0 -105L33 -94L0 -84Z', ALBASTRU, k, NAVY, CONTUR * 0.8);
      const leg = Math.sin(tt * 1.7) * 1.5;
      linie(ctx, `M0 -95L22 -93L${n(24 + leg)} -80`, GALBEN, 2.2, k);
      forma(ctx, drept(n(21 + leg), -82, 6, 7, 2), GALBEN, k, NAVY, 1.4, true);
      if (st.spate) return;
      const O = this.fata.ochi;
      for (const c of [O.st, O.dr]) forma(ctx, cerc(c[0], c[1], 11), null, k, NAVY, 6.2);
      for (const c of [O.st, O.dr]) forma(ctx, cerc(c[0], c[1], 11), null, k, GALBEN, 3.4);
      linie(ctx, 'M-1.5 -62Q0 -64 1.5 -62', GALBEN, 2.6, k);
    },
    // diploma în aripa stângă (mereu)
    inMana: { st: (ctx, x, y, k) => { forma(ctx, drept(x - 4, y - 13, 8, 18, 3), '#fbf1d6', k, NAVY, 2.4, true); linie(ctx, `M${n(x - 4)} ${n(y - 3)}h8`, '#e0a800', 2.2, k); } },
    nume: (ctx, k) => nume(ctx, 'Bufi', 0, -28, 10, -6, k),
  },

  ursi: {
    culoare: '#2f55c8',
    fata: { ochi: { st: [-8, -85], dr: [8, -85], rx: 4.4, ry: 5.2, iris: 3.4, cul: '#2f7fe0' }, spr: { y: -93, lung: 6, gros: 2.8 }, gura: { x: 0, y: -70.5, w: 8 }, obraji: { st: [-14, -77], dr: [14, -77], r: 3.4, mereu: true } },
    brate: { umar: { st: [-19, -57], dr: [19, -57] }, l1: 14, l2: 13, gros: 7.5, cul: '#2f55c8', maneca: '#f6f4ec', mana: 5.2 },
    picioare: { sold: { st: [-10, -27], dr: [10, -27] }, lung: 22, gros: 9, cul: '#2f55c8', talpa: 2.2, pantof: { cul: '#1f3a9a', talpa: GALBEN, rx: 8.5, ry: 4.4 } },
    piept: [0, -46], latPiept: 40, poarta: [-13, -58],
    corp(ctx, st, tt, k) {
      // capul, urechile
      for (const x of [-15, 15]) { forma(ctx, cerc(x, -95, 7), '#2f55c8', k, NAVY, CONTUR); forma(ctx, cerc(x, -95, 3.5), '#f0c75e', k, null); }
      forma(ctx, cerc(0, -80, 19), '#2f55c8', k, NAVY, CONTUR);
      // ia: albă, cu broderie albastră (nu se scoate)
      const ie = 'M-18 -63L18 -63Q24 -60 25 -50L27 -26L-27 -26L-25 -50Q-24 -60 -18 -63Z';
      forma(ctx, ie, '#f6f4ec', k, NAVY, CONTUR);
      if (!st.spate) {
        for (const bx of [-13, 13]) for (let y = -58; y < -42; y += 5.5) forma(ctx, `M${bx} ${y - 2.4}L${bx + 2.4} ${y}L${bx} ${y + 2.4}L${bx - 2.4} ${y}Z`, ALBASTRU, k, null);
        linie(ctx, 'M-12 -61l2 2l2 -2l2 2l2 -2M4 -61l2 2l2 -2l2 2l2 -2', ALBASTRU, 1.4, k);
        forma(ctx, elipsa(0, -73, 10, 7.5), '#f0c75e', k, NAVY, 2.2);
        forma(ctx, elipsa(0, -76.5, 3.6, 2.6), '#162048', k, null);
      }
      linie(ctx, 'M-26 -29l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2l2 2l2 -2', ALBASTRU, 1.3, k);
      forma(ctx, drept(-26, -40, 52, 6, 2), '#1f3fb0', k, NAVY, 2.2);
    },
    nume: (ctx, k) => nume(ctx, 'Ursi', 0, -50, 8.5, -6, k),
  },

  banu: {
    culoare: '#f6c445',
    fata: { ochi: { st: [-10, -73], dr: [10, -73], rx: 5.8, ry: 6.8, iris: 4.2, cul: '#2f7fe0' }, spr: { y: -83, lung: 6.5, gros: 2.8 }, gura: { x: 0, y: -53, w: 11 }, obraji: { st: [-18, -61], dr: [18, -61], r: 4, mereu: true } },
    brate: { umar: { st: [-19, -40], dr: [19, -40] }, l1: 11, l2: 10, gros: 6, cul: '#f6c445', manusa: ALBASTRU, mana: 4.8 },
    picioare: { sold: { st: [-9, -14], dr: [9, -14] }, lung: 10, gros: 7, cul: '#f6c445', talpa: 2.2, pantof: { cul: ALBASTRU, rx: 8.5, ry: 4.6 } },
    piept: [0, -30], latPiept: 38, poarta: [-12, -40],
    corp(ctx, st, tt, k) {
      linie(ctx, 'M19 -20c6 0 7 -6 3 -7c-4 -1 -4 4 1 4', NAVY, 4.4, k);
      linie(ctx, 'M19 -20c6 0 7 -6 3 -7c-4 -1 -4 4 1 4', '#f6c445', 2, k);
      forma(ctx, elipsa(0, -30, 21, 19), '#f6c445', k, NAVY, CONTUR);
      if (!st.spate) forma(ctx, 'M-17 -44Q0 -36 17 -44L19 -22Q0 -12 -19 -22Z', ALBASTRU, k, NAVY, 2.4);
      for (const s of [-1, 1]) forma(ctx, `M${s * 13} -84L${s * 25} -96L${s * 22} -78Z`, '#f6a6a0', k, NAVY, CONTUR);
      forma(ctx, cerc(0, -68, 24), '#f6c445', k, NAVY, CONTUR);
      if (!st.spate) {
        forma(ctx, elipsa(0, -61, 9, 6.5), '#f6a6a0', k, NAVY, 2.4);
        forma(ctx, elipsa(-3, -61, 1.6, 2.2), '#a2504a', k, null);
        forma(ctx, elipsa(3, -61, 1.6, 2.2), '#a2504a', k, null);
      }
    },
    accesorii(ctx, st, tt, k) {
      // șapca albastră cu moneda
      forma(ctx, 'M-21 -82C-21 -98 21 -98 21 -82Z', ALBASTRU, k, NAVY, CONTUR);
      forma(ctx, 'M8 -83C16 -86 28 -84 30 -80C24 -79 14 -80 6 -81Z', '#1f3fb0', k, NAVY, 2.6);
      forma(ctx, cerc(0, -91, 3.4), GALBEN, k, NAVY, 1.6);
      if (st.spate) return;
      forma(ctx, 'M0 -45L-7 -49L-7 -41ZM0 -45L7 -49L7 -41Z', GALBEN, k, NAVY, 1.8);
    },
    // moneda în mâna dreaptă (mereu)
    inMana: { dr: (ctx, x, y, k) => { forma(ctx, cerc(x + 2, y - 5, 6.5), GALBEN, k, NAVY, 2.4, true); forma(ctx, `M${n(x + 2)} ${n(y - 9)}l1.2 2.6l2.8 .3l-2.1 1.9l.6 2.8l-2.5 -1.4l-2.5 1.4l.6 -2.8l-2.1 -1.9l2.8 -.3Z`, '#e0a800', k, null, 0, true); } },
    nume: (ctx, k) => nume(ctx, 'Banu', 0, -30, 8.5, -5, k),
  },

  ana: {
    culoare: '#f2c39b',
    fata: { ochi: { st: [-8, -74], dr: [8, -74], rx: 4.6, ry: 5.6, iris: 3.6, cul: '#5a3a22' }, spr: { y: -83, lung: 6, cul: '#4a2c1d', gros: 2.6 }, gura: { x: 0, y: -63.5, w: 9 }, obraji: { st: [-13, -67], dr: [13, -67], r: 3.2, mereu: true } },
    brate: { umar: { st: [-14, -53], dr: [14, -53] }, l1: 13, l2: 12, gros: 6, cul: '#2f9e63', manusa: '#f2c39b', mana: 4 },
    picioare: { sold: { st: [-7, -25], dr: [7, -25] }, lung: 19, gros: 6, cul: '#2b3a6b', talpa: 2.4, pantof: { cul: '#d8432f', rx: 7.5, ry: 4.6 } },
    piept: [0, -44], latPiept: 30, poarta: [-8, -50],
    corp(ctx, st, tt, k) {
      // codițele (în spate), capul, bretonul
      for (const s of [-1, 1]) { forma(ctx, cerc(s * 23, -78, 8.5), '#4a2c1d', k, NAVY, CONTUR); forma(ctx, cerc(s * 17, -80, 2.6), '#e23b3b', k, null); }
      forma(ctx, cerc(0, -78, 22.5), '#4a2c1d', k, NAVY, CONTUR);
      forma(ctx, 'M-14 -56L14 -56Q20 -50 22 -24L-22 -24Q-20 -50 -14 -56Z', '#2f9e63', k, NAVY, CONTUR);
      if (!st.spate) {
        forma(ctx, drept(5, -40, 11, 9, 2), '#267f50', k, NAVY, 2); // buzunarul mare (mărțișoarele)
        for (const y of [-50, -42, -34]) forma(ctx, cerc(-3, y, 1.6), GALBEN, k, null);
        forma(ctx, cerc(0, -74, 20), '#f2c39b', k, NAVY, CONTUR);
        forma(ctx, 'M-20 -78Q-16 -98 0 -97Q16 -98 20 -78Q12 -88 3 -86Q-8 -91 -20 -78Z', '#4a2c1d', k, null);
        linie(ctx, 'M-1.5 -68q1.5 1.6 3 0', '#c98d6a', 1.6, k);
      }
    },
  },

  matei: {
    culoare: '#e6ae84',
    fata: { ochi: { st: [-8, -74], dr: [8, -74], rx: 4.6, ry: 5.6, iris: 3.6, cul: '#3d6a9c' }, spr: { y: -83, lung: 6, cul: '#5a3418', gros: 2.6 }, gura: { x: 0, y: -63.5, w: 9 }, obraji: { st: [-13, -67], dr: [13, -67], r: 3, mereu: true } },
    brate: { umar: { st: [-14, -53], dr: [14, -53] }, l1: 13, l2: 12, gros: 6, cul: '#e6ae84', maneca: '#f28b2c', mana: 4 },
    picioare: { sold: { st: [-7, -26], dr: [7, -26] }, lung: 20, gros: 7, cul: '#2f62b8', talpa: 2.4, pantof: { cul: '#ffffff', talpa: '#e23b3b', rx: 8, ry: 4.4 } },
    piept: [0, -44], latPiept: 30, poarta: [-8, -50],
    corp(ctx, st, tt, k) {
      forma(ctx, 'M-14 -56L14 -56Q19 -48 20 -30L-20 -30Q-19 -48 -14 -56Z', '#f28b2c', k, NAVY, CONTUR);
      forma(ctx, 'M-12 -46L12 -46L15 -26L-15 -26Z', '#2f62b8', k, NAVY, 2.6); // salopeta
      linie(ctx, 'M-10 -46L-12 -56M10 -46L12 -56', '#2f62b8', 3, k);
      if (!st.spate) forma(ctx, cerc(0, -38, 2), GALBEN, k, null);
      forma(ctx, cerc(0, -75, 20.5), '#e6ae84', k, NAVY, CONTUR);
      const par = [[-16, -86, 8], [-6, -93, 9], [6, -93, 9], [16, -86, 8], [-20, -78, 5.5], [20, -78, 5.5]];
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = CONTUR * 2 * k;
      for (const [x, y, r] of par) ctx.stroke(P2(cerc(x, y, r)));
      ctx.fillStyle = '#7b4a2b';
      for (const [x, y, r] of par) ctx.fill(P2(cerc(x, y, r)));
      if (st.spate) forma(ctx, cerc(0, -76, 19), '#7b4a2b', k, null);
      else {
        linie(ctx, 'M-1.5 -68q1.5 1.6 3 0', '#b97d58', 1.6, k);
        for (const [x, y] of [[-12, -70], [-10, -68], [10, -68], [12, -70]]) forma(ctx, cerc(x, y, 0.8), '#b97d58', k, null);
      }
    },
  },
};
for (const p of Object.values(PAPUSI)) for (const m of ['corp', 'accesorii']) if (p[m]) p[m] = p[m].bind(p);

/** Picăturile de ploaie sub Bombănel (în coordonatele lumii): ușoară, tare sau „bună” (măruntă, liniștită). */
export function ploaie(ctx, x, yNor, latime, ySol, fel, tt, k) {
  const nr = fel === 'tare' ? 26 : fel === 'buna' ? 18 : 12;
  const v = fel === 'tare' ? 520 : 320;
  ctx.strokeStyle = fel === 'buna' ? 'rgba(120,170,235,.75)' : 'rgba(80,130,210,.85)';
  ctx.lineWidth = (fel === 'tare' ? 4 : 3) * k;
  ctx.lineCap = 'round';
  const L = ySol - yNor;
  if (L <= 0) return;
  ctx.beginPath();
  for (let i = 0; i < nr; i++) {
    const fx = x + ((((i * 73) % 100) / 100) - 0.5) * latime;
    const y = yNor + (((tt * v + i * 97) % L) + L) % L;
    ctx.moveTo(fx, y);
    ctx.lineTo(fx - 2, y + (fel === 'tare' ? 22 : 14));
  }
  ctx.stroke();
}

/**
 * Desenează un actor (starea din stareLa) în coordonatele lumii. `s` = pixeli de lume pe unitate de păpușă (inaltimePx/100).
 * Gura vine doar din a.gura (guriLa). opt.faraMiscare: fără tumbe și sărituri (prefers-reduced-motion).
 */
export function deseneazaPapusa(ctx, a, tt, s, opt = {}) {
  const R = PAPUSI[a.p];
  if (!R || !a.vizibil) return;
  const k = 1 / s; // un pixel de lume, în unități de păpușă
  const faza = (hash(a.p) % 100) / 16;
  const misc = opt.faraMiscare ? a.misc.filter((m) => !['tumba', 'sari', 'tremura'].includes(m.fel)) : a.misc;
  let dy = 0;
  let dx = 0;
  let rot = a.rot || 0;
  let sx = 1;
  let sy = 1 + Math.sin(tt * 1.9 + faza) * 0.012; // respirația
  if (R.picioare == null || a.zbor) dy += Math.sin(tt * 2.2 + faza) * 3; // plutește
  if (a.merge && !a.zbor && R.picioare) dy -= Math.abs(Math.sin(tt * 9)) * 2.5;
  for (const m of misc) {
    if (m.fel === 'sari') dy -= Math.sin(Math.PI * m.p) * 30;
    else if (m.fel === 'tumba') rot += 360 * m.p;
    else if (m.fel === 'da') dy += Math.sin(m.t * 12) * 1.6;
    else if (m.fel === 'rade') dy -= Math.abs(Math.sin(m.t * 10)) * 2.2; // râde din umeri, cu gura închisă
    else if (m.fel === 'tremura') dx += Math.sin(m.t * 30) * 0.8;
    else if (m.fel === 'umfla') { const u = 1 + 0.09 * Math.min(1, m.p * 4, (1 - m.p) * 5); sx *= u; sy *= u; }
    else if (m.fel === 'leagana') rot += Math.sin(m.t * 2.6) * 6 * Math.min(1, m.t, (m.dur - m.t));
    else if (m.fel === 'respira') { const r = Math.sin(Math.PI * 2 * m.p); sy *= 1 + 0.04 * r; sx *= 1 + 0.02 * r; }
  }
  if (a.p === 'bombanel' && a.ploaie) {
    const lat = 150 * s * 0.8;
    ploaie(ctx, a.x, a.y - 6 * s, lat, opt.sol ?? a.y + 480, a.ploaie, tt, 1);
  }
  ctx.save();
  ctx.translate(a.x + dx * s, a.y + dy * s);
  // umbra pe sol (doar cine stă pe pământ)
  if (R.picioare && !opt.faraUmbra) { ctx.globalAlpha = 0.18; ctx.fillStyle = '#1b2a5e'; ctx.beginPath(); ctx.ellipse(0, -dy * s, 34 * s * (R.latPiept / 40), 5 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.scale(s, s);
  if (rot) { ctx.translate(0, -50); ctx.rotate(rad(rot)); ctx.translate(0, 50); }
  ctx.scale(sx, sy);
  const st = { ...a, misc };
  if (a.costum === 'erou' && R.pelerina) R.pelerina(ctx, st, tt, k);
  picioare(ctx, R, st, tt, k);
  R.corp(ctx, st, tt, k);
  if (!st.spate) {
    ochi(ctx, R.fata, st, tt, k, R.culoare);
    if (R.fata.gura.cioc) cioc(ctx, R.fata.gura, a.gura, a.emotie, k);
    else deseneazaGura(ctx, R.fata.gura, a.gura, a.emotie, k);
    R.nume?.(ctx, k);
    const lac = misc.find((m) => m.fel === 'lacrima');
    if (lac) { const o = R.fata.ochi.dr; forma(ctx, `M${o[0] + 3} ${o[1] + 6 + lac.p * 22}q3 5 0 7q-3 -2 0 -7z`, '#7fb8f2', k, NAVY, 1.6, true); }
  }
  R.accesorii?.(ctx, st, tt, k);
  if (a.poarta === 'martisor' && R.poarta) martisor(ctx, R.poarta[0], R.poarta[1], a.p === 'zum' ? 1.6 : 1, k);
  const poze = pozeBrate(st.gest, tt, R);
  const mSt = brat(ctx, R, -1, poze.st, tt, k, st);
  const mDr = brat(ctx, R, 1, poze.dr, tt, k, st);
  R.inMana?.st?.(ctx, mSt[0], mSt[1], k);
  R.inMana?.dr?.(ctx, mDr[0], mDr[1], k);
  ctx.restore();
}

// Pictograme (corp): vezi pictograma.mjs. Cheia e emoji-ul; desen(o) întoarce SVG centrat în (0, 0), în pătratul -50…50.
// Fețe cu emoții (toate din aceeași fata(): o față rotundă, galben-cald, ca un abțibild), maimuțele, părțile corpului,
// gesturile (din aceleași degete și palme), copiii în mișcare și bulele de vorbă.
import { alege, CULORI } from './baza.mjs';

const f = (n) => Math.round(n * 10) / 10;
function amesteca(a, b, t) {
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const c = (s) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t);
  return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
}
const inchis = (c, t = 0.22) => amesteca(c, '#2a1a10', t);
const deschis = (c, t = 0.35) => amesteca(c, '#ffffff', t);

const IN = '#2a1a10';
const ROZ = '#e9787a';
const LACRIMA = '#7fc0ef';
const GALBEN = '#ffcd5c';
const v0 = (o) => ((o && o.v) | 0);
/** Pielea mâinilor și a copiilor (după o.v; implicit una caldă, care se vede pe fundal deschis). */
const piele = (o, k = 0) => alege(CULORI.piele, v0(o) + 1 + k);
const haina = (o, k = 0) => alege(CULORI.haine, v0(o) + k);
const parDe = (o) => (Math.abs(v0(o) + 1) % 5 >= 3 ? '#2f241c' : alege(['#5a3a22', '#8a3b22', '#c98a3c'], v0(o)));

const linie = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const lumina = (x, y, rx, ry, rot = -35, op = 0.45) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="${op}"/>`;
const g = (t, s) => `<g transform="${t}">${s}</g>`;

// ---------------------------------------------------------------- bucăți mici
function inima(x, y, s = 10, c = '#e05a6a') {
  const k = s / 18;
  return `<path d="M12 21C12 21 3 14.5 3 8.6A4.6 4.6 0 0 1 12 6.4A4.6 4.6 0 0 1 21 8.6C21 14.5 12 21 12 21Z" fill="${c}" transform="translate(${x} ${y}) scale(${f(k)}) translate(-12 -13)"/>`
    + `<ellipse cx="${f(x - 3.6 * k)}" cy="${f(y - 4.6 * k)}" rx="${f(1.8 * k)}" ry="${f(1.1 * k)}" fill="#fff" opacity=".5"/>`;
}
function lacrima(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C-2 3.5 -6 7.5 -6 11A6 6 0 0 0 6 11C6 7.5 2 3.5 0 0Z" fill="${LACRIMA}"/><ellipse cx="-2" cy="10" rx="1.6" ry="2.4" fill="#fff" opacity=".6"/></g>`;
}
function z(x, y, s, c = '#5b74b8') {
  return linie(`M${x} ${y}h${s}l${-s} ${s}h${s}`, c, f(Math.max(2.2, s * 0.26)));
}
function steluta(x, y, s = 6, c = '#f2c46d') {
  return `<path d="M${x} ${y - s}Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y}Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s}Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y}Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z" fill="${c}"/>`;
}

// ---------------------------------------------------------------- fețele
/** Capul rotund, cu umbra pe dreapta-jos și lumina sus-stânga. */
function rotund(c = GALBEN, r = 44) {
  const a = f(r * 0.707);
  return `<circle r="${r}" fill="${c}"/><path d="M${a} ${-a}A${r} ${r} 0 0 1 ${-a} ${a}A${f(r * 1.05)} ${f(r * 1.05)} 0 0 0 ${a} ${-a}Z" fill="${inchis(c, 0.45)}" opacity=".2"/>${lumina(f(-r * 0.45), f(-r * 0.56), f(r * 0.24), f(r * 0.12))}`;
}

/** Un ochi la (x, y). tip: d (deschis), mare, fericit (∩), inchis (∪), strans (> <), grei, mic, spirala, clipit. */
function unOchi(tip, x, y, dr = 1) {
  if (tip === 'fericit') return linie(`M${x - 6.5} ${y + 2.5}Q${x} ${y - 6.5} ${x + 6.5} ${y + 2.5}`, IN, 3.4);
  if (tip === 'inchis') return linie(`M${x - 6.5} ${y - 1}Q${x} ${y + 5.5} ${x + 6.5} ${y - 1}`, IN, 3.2);
  if (tip === 'trist') return linie(`M${x - 6} ${y + 1}Q${x} ${y + 4.5} ${x + 6} ${y + 1}`, IN, 3) ; // privire în jos
  if (tip === 'strans') return linie(`M${x - 5 * dr} ${y - 5.5}L${x + 5 * dr} ${y}L${x - 5 * dr} ${y + 5.5}`, IN, 3.4);
  if (tip === 'mic') return `<circle cx="${x}" cy="${y}" r="3.4" fill="${IN}"/>`;
  if (tip === 'grei') return `<path d="M${x - 6} ${y - 0.5}A6 6.5 0 0 0 ${x + 6} ${y - 0.5}Z" fill="${IN}"/>${linie(`M${x - 7} ${y - 1}Q${x} ${y - 2.5} ${x + 7} ${y - 1}`, IN, 2.6)}<circle cx="${x + 2.4}" cy="${y + 2}" r="1.3" fill="#fff"/>`;
  if (tip === 'spirala') return linie(`M${x} ${y}m0 -1.2a1.2 1.2 0 1 1 -1.5 1.6a3.2 3.2 0 1 1 4.4 2.4a5.6 5.6 0 1 1 -1.2 -10.2`, IN, 2.4);
  if (tip === 'mare') return `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="10" fill="#fff"/><ellipse cx="${x}" cy="${y}" rx="8.5" ry="10" fill="#9db3c8" opacity=".25" transform="translate(1.2 1.2)"/><ellipse cx="${x}" cy="${y + 1}" rx="5" ry="5.8" fill="${IN}"/><circle cx="${x + 1.8}" cy="${y - 1.2}" r="1.9" fill="#fff"/>`;
  if (tip === 'sus') return `<ellipse cx="${x}" cy="${y}" rx="5.4" ry="6.6" fill="${IN}"/><circle cx="${x + 1.2}" cy="${y - 3.2}" r="2" fill="#fff"/>`;
  return `<ellipse cx="${x}" cy="${y}" rx="5.4" ry="6.6" fill="${IN}"/><circle cx="${x + 2}" cy="${y - 2.4}" r="2" fill="#fff"/>`;
}

/** Sprâncenele (o pereche simetrică). t > 0: încruntate (capătul dinăuntru jos); t < 0: triste / îngrijorate. */
function sprancene(t, y = -21, { x = 15, l = 7, arc = 1.6, w = 3.2, dif = 0 } = {}) {
  const d = (s, tt) => `M${x - l} ${y + tt}Q${x} ${y - arc - (s ? dif : 0)} ${x + l} ${y - tt}`;
  return linie(d(0, t), IN, w) + g('scale(-1 1)', linie(d(1, t), IN, w));
}

/** Gurile. y = locul gurii. */
function oGura(tip, y = 14) {
  switch (tip) {
    case 'zambet': return linie(`M-13 ${y}Q0 ${y + 14} 13 ${y}`, IN, 3.6);
    case 'zambetMic': return linie(`M-9 ${y + 2}Q0 ${y + 9} 9 ${y + 2}`, IN, 3.4);
    case 'rade': return `<path d="M-15 ${y - 2}Q0 ${y + 28} 15 ${y - 2}Z" fill="${IN}"/><path d="M-9 ${y + 8}Q0 ${y + 2} 9 ${y + 8}Q4 ${y + 12.5} 0 ${y + 12.6}Q-4 ${y + 12.5} -9 ${y + 8}Z" fill="${ROZ}"/>`;
    case 'dinti': return `<path d="M-16 ${y - 3}Q0 ${y + 28} 16 ${y - 3}Z" fill="${IN}"/><path d="M-16 ${y - 3}H16L13.2 ${y + 2}Q0 ${y + 4} -13.2 ${y + 2}Z" fill="#fff"/><path d="M-8 ${y + 9}Q0 ${y + 4} 8 ${y + 9}Q4 ${y + 12.4} 0 ${y + 12.5}Q-4 ${y + 12.4} -8 ${y + 9}Z" fill="${ROZ}"/>`;
    case 'dintiTot': return `<path d="M-19 ${y - 4}Q0 ${y + 30} 19 ${y - 4}Z" fill="${IN}"/><path d="M-16.5 ${y - 2.4}Q0 ${y + 24} 16.5 ${y - 2.4}Z" fill="#fff"/>${linie(`M-15 ${y + 3}Q0 ${y + 8} 15 ${y + 3}`, '#9db3c8', 1.6)}`;
    case 'mirat': return `<ellipse cx="0" cy="${y + 5}" rx="7" ry="8.5" fill="${IN}"/><ellipse cx="0" cy="${y + 10}" rx="4.2" ry="2.6" fill="${ROZ}"/>`;
    case 'o': return `<ellipse cx="0" cy="${y + 5}" rx="4.2" ry="5" fill="${IN}"/>`;
    case 'trist': return linie(`M-11 ${y + 8}Q0 ${y - 2} 11 ${y + 8}`, IN, 3.6);
    case 'tristMic': return linie(`M-8 ${y + 7}Q0 ${y + 1} 8 ${y + 7}`, IN, 3.4);
    case 'neutru': return linie(`M-10 ${y + 4}H10`, IN, 3.6);
    case 'strambat': return linie(`M-11 ${y + 7}Q-1 ${y + 1} 11 ${y + 2}`, IN, 3.6);
    case 'val': return linie(`M-12 ${y + 4}q3 -4 6 0t6 0t6 0t6 0`, IN, 3.2);
    case 'limba': return `${linie(`M-12 ${y}Q0 ${y + 9} 12 ${y}`, IN, 3.6)}<path d="M-6.5 ${y + 3}Q-7.5 ${y + 17} 0 ${y + 17}Q7.5 ${y + 17} 6.5 ${y + 3}Z" fill="${ROZ}"/>${linie(`M0 ${y + 6}V${y + 11}`, '#c95a60', 1.6)}`;
    case 'limbaMare': return `<path d="M-15 ${y - 3}Q0 ${y + 20} 15 ${y - 3}Z" fill="${IN}"/><path d="M-7.5 ${y + 3}Q-8.5 ${y + 21} 0 ${y + 21}Q8.5 ${y + 21} 7.5 ${y + 3}Z" fill="${ROZ}"/>${linie(`M0 ${y + 7}V${y + 14}`, '#c95a60', 1.6)}`;
    case 'gustos': return `${linie(`M-12 ${y}Q0 ${y + 12} 12 ${y}`, IN, 3.6)}<ellipse cx="9.5" cy="${y + 4.5}" rx="4.6" ry="6.4" transform="rotate(-35 9.5 ${y + 4.5})" fill="${ROZ}"/>`;
    case 'cascat': return `<ellipse cx="0" cy="${y + 6}" rx="9.5" ry="12" fill="${IN}"/><ellipse cx="0" cy="${y + 13}" rx="6" ry="4" fill="${ROZ}"/>`;
    case 'plans': return `<path d="M-14 ${y + 10}Q0 ${y - 6} 14 ${y + 10}Q14 ${y + 17} 0 ${y + 17}Q-14 ${y + 17} -14 ${y + 10}Z" fill="${IN}"/><path d="M-8 ${y + 15}Q0 ${y + 10} 8 ${y + 15}Q0 ${y + 18} -8 ${y + 15}Z" fill="${ROZ}"/>`;
    case 'speriat': return `<path d="M-10 ${y + 9}Q0 ${y - 2} 10 ${y + 9}Q0 ${y + 13} -10 ${y + 9}Z" fill="${IN}"/>`;
    case 'tipat': return `<ellipse cx="0" cy="${y + 7}" rx="7.5" ry="12" fill="${IN}"/><ellipse cx="0" cy="${y + 14}" rx="4.5" ry="3.2" fill="${ROZ}"/>`;
    case 'clantan': return `<rect x="-15" y="${y}" width="30" height="13" rx="6" fill="${IN}"/><rect x="-13.2" y="${y + 1.6}" width="26.4" height="9.8" rx="4.6" fill="#fff"/>${linie(`M-13 ${y + 6.5}H13M-6.5 ${y + 2}V${y + 11}M0 ${y + 2}V${y + 11}M6.5 ${y + 2}V${y + 11}`, '#9db3c8', 1.4)}`;
    case 'pupic': return linie(`M-2 ${y}q6 2 0 5q6 2 0 5`, IN, 3);
    default: return '';
  }
}

/** Fața întreagă. ochi = tip (sau [stâng, drept]); spr = înclinarea sprâncenelor (null = fără); gura = tip. */
function fata({ ochi = 'd', spr = null, sprY = -21, gura = 'zambet', guraY = 14, c = GALBEN, obraji = false, sub = '', peste = '', sprOpt = {}, ochiY = -6 } = {}) {
  const [os, od] = Array.isArray(ochi) ? ochi : [ochi, ochi];
  const ob = obraji ? `<ellipse cx="-25" cy="9" rx="${obraji === 'mari' ? 9 : 6.5}" ry="${obraji === 'mari' ? 6 : 4.2}" fill="#f0766a" opacity="${obraji === 'mari' ? 0.6 : 0.42}"/><ellipse cx="25" cy="9" rx="${obraji === 'mari' ? 9 : 6.5}" ry="${obraji === 'mari' ? 6 : 4.2}" fill="#f0766a" opacity="${obraji === 'mari' ? 0.6 : 0.42}"/>` : '';
  return `<g>${sub}${rotund(c)}${ob}${spr === null ? '' : sprancene(spr, sprY, sprOpt)}${unOchi(os, -15, ochiY, 1)}${unOchi(od, 15, ochiY, -1)}${oGura(gura, guraY)}${peste}</g>`;
}
const F = (nume, opt) => ({ nume, desen: () => fata(typeof opt === 'function' ? opt() : opt) });

// ---------------------------------------------------------------- mâinile (aceleași degete peste tot)
/** Un deget: o capsulă care pleacă din (x, y) în sus (rotită cu `ung` grade), cu o dungă mai închisă pe dreapta. */
function deget(x, y, L, w, ung, c) {
  const h = f(L + w / 2);
  return `<g transform="translate(${x} ${y}) rotate(${ung})"><rect x="${f(-w / 2)}" y="${-L}" width="${w}" height="${h}" rx="${f(w / 2)}" fill="${c}"/><rect x="${f(w * 0.12)}" y="${f(-L + w * 0.35)}" width="${f(w * 0.36)}" height="${f(L - w * 0.2)}" rx="${f(w * 0.18)}" fill="${inchis(c, 0.5)}" opacity=".16"/><ellipse cx="${f(-w * 0.15)}" cy="${f(-L + w * 0.45)}" rx="${f(w * 0.16)}" ry="${f(w * 0.3)}" fill="#fff" opacity=".35"/></g>`;
}
const manseta = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="${inchis(c, 0.2)}" opacity=".45"/>`;

/**
 * Palma deschisă (cu fața spre noi, degetul mare în stânga). desfac: 0 = degete lipite, 1 = răsfirate.
 * Palma e în jurul lui (0, 6), cu mâneca jos; încape în -30…30 lat și -44…42 înalt.
 */
function palma(o = {}, { desfac = 0, c = piele(o), maneca = haina(o, 2), cuManeca = true } = {}) {
  const ung = [-5 - 17 * desfac, -1.5 - 5 * desfac, 2 + 5 * desfac, 6 + 16 * desfac];
  const xs = [-11.4, -3.8, 3.8, 11.4];
  const L = [23, 27, 25, 19];
  return `<g>${cuManeca ? manseta(-14, 30, 28, 14, maneca) : ''}<rect x="-12" y="18" width="24" height="16" fill="${c}"/>`
    + xs.map((x, i) => deget(x, -6, L[i], 8.8, ung[i], c)).join('')
    + deget(-13, 10, 19, 10.5, -42 - 22 * desfac, c)
    + `<rect x="-17" y="-12" width="34" height="36" rx="13" fill="${c}"/>`
    + `<path d="M9 -12Q17 -12 17 -1V11Q17 24 4 24Q13 14 9 -12Z" fill="${inchis(c, 0.5)}" opacity=".16"/>`
    + linie('M-9 20Q-10 8 -3 1', inchis(c, 0.45), 1.6, ' opacity=".35"')
    + linie('M-4 -2Q4 -4 11 -1', inchis(c, 0.45), 1.6, ' opacity=".3"')
    + lumina(-6, -5, 6, 3.4, -20, 0.3) + '</g>';
}

/** Pumnul văzut din față (degetele îndoite, degetul mare peste ele). sus = care degete stau drepte: [arătător, mijlociu, inelar, mic]. */
function pumn(o = {}, { sus = [0, 0, 0, 0], ung = [-4, 3, 6, 10], L = [30, 32, 29, 23], c = piele(o), maneca = haina(o, 2), mare = 'peste', cuManeca = true } = {}) {
  const xs = [-13.5, -4.5, 4.5, 13.5];
  const drepte = xs.map((x, i) => (sus[i] ? deget(x, -4, L[i], 9, ung[i], c) : '')).join('');
  const indoite = xs.map((x, i) => (sus[i] ? '' : `<rect x="${x - 4.75}" y="-17" width="9.5" height="22" rx="4.75" fill="${c}"/><rect x="${x - 4.75}" y="-5" width="9.5" height="10" rx="4.75" fill="${inchis(c, 0.5)}" opacity=".16"/><rect x="${f(x + 1.4)}" y="-15" width="3" height="16" rx="1.5" fill="${inchis(c, 0.5)}" opacity=".14"/><ellipse cx="${f(x - 1.4)}" cy="-13" rx="2" ry="2.6" fill="#fff" opacity=".35"/>`)).join('');
  const dm = mare === 'peste'
    ? `<rect x="-21" y="1" width="${sus[1] ? 22 : 28}" height="10.5" rx="5.25" fill="${c}"/><rect x="-21" y="6.5" width="${sus[1] ? 22 : 28}" height="5" rx="2.5" fill="${inchis(c, 0.5)}" opacity=".18"/>`
    : '';
  return `<g>${cuManeca ? manseta(-15, 28, 30, 14, maneca) : ''}<rect x="-12" y="18" width="24" height="14" fill="${c}"/>${drepte}<rect x="-18.5" y="-10" width="37" height="36" rx="13" fill="${c}"/><path d="M10 -8Q18.5 -6 18.5 4V12Q18.5 26 4 26Q14 14 10 -8Z" fill="${inchis(c, 0.5)}" opacity=".15"/>${indoite}${dm}</g>`;
}

/** Degetul mare în sus (pumn din lateral). Pentru 👎 se întoarce cu 180°. */
function degetMare(o = {}) {
  const c = piele(o);
  const fs = [0, 1, 2, 3].map((i) => `<rect x="-8" y="${-5 + i * 8}" width="29" height="9" rx="4.5" fill="${c}"/><rect x="-8" y="${-0.5 + i * 8}" width="29" height="4.5" rx="2.25" fill="${inchis(c, 0.5)}" opacity=".16"/>`).join('');
  return `<g>${manseta(-24, 24, 26, 16, haina(o, 2))}<rect x="-18" y="-6" width="32" height="34" rx="12" fill="${c}"/>${deget(-10, 0, 30, 12.5, -6, c)}${fs}<path d="M-18 14Q-18 28 -6 28H2Q-12 22 -14 4Z" fill="${inchis(c, 0.5)}" opacity=".14"/>${lumina(17, -2, 2.2, 1.6, 0, 0.4)}</g>`;
}

/** Linii de mișcare (arcuri mici), în jurul unui punct. */
const miscare = (x, y, r, a0, a1, c = '#8aa6e0', w = 3.2) => {
  const p = (a, rr) => `${f(x + rr * Math.cos((a * Math.PI) / 180))} ${f(y + rr * Math.sin((a * Math.PI) / 180))}`;
  return linie(`M${p(a0, r)}A${r} ${r} 0 0 1 ${p(a1, r)}`, c, w) + linie(`M${p(a0 + 6, r + 7)}A${r + 7} ${r + 7} 0 0 1 ${p(a1 - 6, r + 7)}`, c, w, ' opacity=".6"');
};

// ---------------------------------------------------------------- copiii (din față și din profil)
function capFata(x, y, r, o, { ochi = 'd', gura: gr = 'zambet' } = {}) {
  const p = piele(o);
  const par = parDe(o);
  const oc = ochi === 'inchis'
    ? linie(`M${f(x - r * 0.52)} ${f(y + r * 0.08)}q${f(r * 0.15)} ${f(r * 0.14)} ${f(r * 0.3)} 0M${f(x + r * 0.22)} ${f(y + r * 0.08)}q${f(r * 0.15)} ${f(r * 0.14)} ${f(r * 0.3)} 0`, IN, f(r * 0.12))
    : `<ellipse cx="${f(x - r * 0.37)}" cy="${f(y + r * 0.1)}" rx="${f(r * 0.11)}" ry="${f(r * 0.14)}" fill="${IN}"/><ellipse cx="${f(x + r * 0.37)}" cy="${f(y + r * 0.1)}" rx="${f(r * 0.11)}" ry="${f(r * 0.14)}" fill="${IN}"/>`;
  const gu = gr === 'neutru'
    ? linie(`M${f(x - r * 0.2)} ${f(y + r * 0.5)}h${f(r * 0.4)}`, IN, f(r * 0.1))
    : gr === 'invers' ? linie(`M${f(x - r * 0.28)} ${f(y + r * 0.62)}q${f(r * 0.28)} ${f(-r * 0.26)} ${f(r * 0.56)} 0`, IN, f(r * 0.1))
    : gr === 'o' ? `<ellipse cx="${x}" cy="${f(y + r * 0.52)}" rx="${f(r * 0.13)}" ry="${f(r * 0.16)}" fill="${IN}"/>`
      : linie(`M${f(x - r * 0.28)} ${f(y + r * 0.42)}q${f(r * 0.28)} ${f(r * 0.26)} ${f(r * 0.56)} 0`, IN, f(r * 0.1));
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${p}"/><path d="M${f(x + r * 0.6)} ${f(y - r * 0.6)}A${r} ${r} 0 0 1 ${f(x - r * 0.3)} ${f(y + r * 0.95)}A${r} ${r} 0 0 0 ${f(x + r * 0.6)} ${f(y - r * 0.6)}Z" fill="${inchis(p, 0.5)}" opacity=".12"/>`
    + `<path d="M${f(x - r * 1.04)} ${f(y + r * 0.12)}C${f(x - r * 1.1)} ${f(y - r * 1.3)} ${f(x + r * 1.1)} ${f(y - r * 1.3)} ${f(x + r * 1.04)} ${f(y + r * 0.12)}C${f(x + r * 0.85)} ${f(y - r * 0.3)} ${f(x + r * 0.45)} ${f(y - r * 0.5)} ${f(x + r * 0.1)} ${f(y - r * 0.38)}C${f(x - r * 0.2)} ${f(y - r * 0.55)} ${f(x - r * 0.75)} ${f(y - r * 0.45)} ${f(x - r * 1.04)} ${f(y + r * 0.12)}Z" fill="${par}"/>`
    + `<ellipse cx="${f(x - r * 0.62)}" cy="${f(y + r * 0.4)}" rx="${f(r * 0.17)}" ry="${f(r * 0.11)}" fill="#e78a7a" opacity=".5"/><ellipse cx="${f(x + r * 0.62)}" cy="${f(y + r * 0.4)}" rx="${f(r * 0.17)}" ry="${f(r * 0.11)}" fill="#e78a7a" opacity=".5"/>`
    + oc + gu + lumina(f(x - r * 0.45), f(y - r * 0.55), f(r * 0.2), f(r * 0.09), -30, 0.35);
}
/** Capul din profil, cu fața spre dreapta. */
function capProfil(x, y, r, o, { ochi = 'd', gura: gr = 'zambet', casca = null } = {}) {
  const p = piele(o);
  const par = parDe(o);
  const oc = ochi === 'inchis'
    ? linie(`M${f(x + r * 0.3)} ${f(y - r * 0.02)}q${f(r * 0.13)} ${f(r * 0.14)} ${f(r * 0.26)} 0`, IN, f(r * 0.12))
    : `<ellipse cx="${f(x + r * 0.45)}" cy="${f(y - r * 0.04)}" rx="${f(r * 0.11)}" ry="${f(r * 0.14)}" fill="${IN}"/>`;
  const gu = gr === 'vorbeste'
    ? `<path d="M${f(x + r * 0.55)} ${f(y + r * 0.38)}Q${f(x + r * 0.78)} ${f(y + r * 0.3)} ${f(x + r * 1.0)} ${f(y + r * 0.34)}Q${f(x + r * 0.9)} ${f(y + r * 0.72)} ${f(x + r * 0.6)} ${f(y + r * 0.56)}Z" fill="${IN}"/>`
    : linie(`M${f(x + r * 0.58)} ${f(y + r * 0.45)}q${f(r * 0.2)} ${f(r * 0.1)} ${f(r * 0.34)} ${f(-r * 0.08)}`, IN, f(r * 0.1));
  const cap = casca
    ? `<path d="M${f(x - r * 1.08)} ${f(y - r * 0.05)}C${f(x - r * 1.1)} ${f(y - r * 1.35)} ${f(x + r * 1.05)} ${f(y - r * 1.35)} ${f(x + r * 1.05)} ${f(y - r * 0.2)}Z" fill="${casca}"/><path d="M${f(x - r * 0.9)} ${f(y - r * 0.12)}H${f(x + r * 1.2)}" stroke="${inchis(casca, 0.25)}" stroke-width="${f(r * 0.18)}" stroke-linecap="round"/>${lumina(f(x - r * 0.2), f(y - r * 0.85), f(r * 0.3), f(r * 0.1), -10, 0.4)}`
    : `<path d="M${f(x - r * 1.04)} ${f(y + r * 0.3)}C${f(x - r * 1.2)} ${f(y - r * 0.9)} ${f(x - r * 0.1)} ${f(y - r * 1.35)} ${f(x + r * 0.85)} ${f(y - r * 0.6)}C${f(x + r * 0.55)} ${f(y - r * 0.38)} ${f(x + r * 0.15)} ${f(y - r * 0.42)} ${f(x - r * 0.1)} ${f(y - r * 0.25)}C${f(x - r * 0.25)} ${f(y + r * 0.05)} ${f(x - r * 0.55)} ${f(y + r * 0.5)} ${f(x - r * 1.04)} ${f(y + r * 0.3)}Z" fill="${par}"/>`;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${p}"/><circle cx="${f(x + r * 0.98)}" cy="${f(y + r * 0.12)}" r="${f(r * 0.18)}" fill="${p}"/>`
    + `<path d="M${f(x + r * 0.2)} ${f(y + r * 0.95)}A${r} ${r} 0 0 1 ${f(x - r)} ${y}A${r} ${r} 0 0 0 ${f(x + r * 0.2)} ${f(y + r * 0.95)}Z" fill="${inchis(p, 0.5)}" opacity=".12"/>`
    + cap + `<ellipse cx="${f(x - r * 0.15)}" cy="${f(y + r * 0.12)}" rx="${f(r * 0.16)}" ry="${f(r * 0.22)}" fill="${inchis(p, 0.12)}"/>`
    + `<ellipse cx="${f(x + r * 0.5)}" cy="${f(y + r * 0.35)}" rx="${f(r * 0.17)}" ry="${f(r * 0.11)}" fill="#e78a7a" opacity=".5"/>` + oc + gu;
}
/** Trupul din față (tricou, pantaloni, pantofi), umerii la y = -12. brate = SVG-ul brațelor (desenat în spatele mâinilor). */
function trupFata(o, brate, { picioare = true } = {}) {
  const h = haina(o);
  const jos = alege(['#4f6493', '#6b5242', '#3f6f62', '#6d5a8f'], v0(o));
  const p = piele(o);
  const pic = picioare
    ? `<rect x="-12" y="12" width="10" height="24" rx="4" fill="${jos}"/><rect x="2" y="12" width="10" height="24" rx="4" fill="${jos}"/><rect x="-12" y="12" width="24" height="10" rx="3" fill="${jos}"/><ellipse cx="-8" cy="38" rx="8" ry="4.6" fill="#7c4e2b"/><ellipse cx="8" cy="38" rx="8" ry="4.6" fill="#7c4e2b"/>`
    : '';
  return `${pic}<path d="M-13 -11Q0 -15 13 -11Q16 0 15 16Q0 19 -15 16Q-16 0 -13 -11Z" fill="${h}"/><path d="M5 -13Q14 -11 15 0L15 16Q9 17 4 17Q10 2 5 -13Z" fill="${inchis(h, 0.4)}" opacity=".2"/><rect x="-4" y="-17" width="8" height="7" fill="${p}"/>${brate}`;
}
/** Un braț (mânecă + mână rotundă) pe drumul d, care se termină în (hx, hy). */
const brat = (d, hx, hy, o, w = 7.5) => linie(d, haina(o), w) + `<circle cx="${hx}" cy="${hy}" r="${f(w * 0.62)}" fill="${piele(o)}"/>`;
const picior = (d, o, w = 8.5) => linie(d, alege(['#4f6493', '#6b5242', '#3f6f62', '#6d5a8f'], v0(o)), w);
const pantof = (x, y, rot, o) => `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="4.2" transform="rotate(${rot} ${x} ${y})" fill="#7c4e2b"/>`;

// ---------------------------------------------------------------- maimuța
const BLANA = '#a0663b';
const BOT = '#f2cfa2';
function maimuta(maini) {
  return `<g transform="translate(0 2)">`
    + `<circle cx="-36" cy="2" r="11.5" fill="${BLANA}"/><circle cx="-36" cy="2" r="6.5" fill="${BOT}"/><circle cx="36" cy="2" r="11.5" fill="${BLANA}"/><circle cx="36" cy="2" r="6.5" fill="${BOT}"/>`
    + `<circle r="35" fill="${BLANA}"/><path d="M-4 -34Q2 -44 10 -38Q4 -38 3 -33Z" fill="${BLANA}"/>`
    + `<path d="M24 -24A35 35 0 0 1 -24 26A37 37 0 0 0 24 -24Z" fill="${inchis(BLANA, 0.5)}" opacity=".22"/>`
    + `<circle cx="-11" cy="-5" r="13.5" fill="${BOT}"/><circle cx="11" cy="-5" r="13.5" fill="${BOT}"/><ellipse cx="0" cy="13" rx="22" ry="15" fill="${BOT}"/>`
    + `<circle cx="-11" cy="-5" r="4.4" fill="${IN}"/><circle cx="-9.6" cy="-6.6" r="1.5" fill="#fff"/><circle cx="11" cy="-5" r="4.4" fill="${IN}"/><circle cx="12.4" cy="-6.6" r="1.5" fill="#fff"/>`
    + `<ellipse cx="-3.5" cy="7" rx="1.8" ry="1.3" fill="${IN}" opacity=".7"/><ellipse cx="3.5" cy="7" rx="1.8" ry="1.3" fill="${IN}" opacity=".7"/>`
    + linie('M-10 15Q0 23 10 15', IN, 3) + `<ellipse cx="-17" cy="10" rx="4.6" ry="3" fill="#e78a7a" opacity=".45"/><ellipse cx="17" cy="10" rx="4.6" ry="3" fill="#e78a7a" opacity=".45"/>`
    + lumina(-16, -24, 8, 4, -30, 0.35) + maini + '</g>';
}
/** O mână de maimuță: brațul cu blană și palma mai deschisă, cu patru degete; rotită cu `ung`. */
const PALMA_M = '#d9a06e';
function labuta(x, y, ung, s = 1.15) {
  return g(`translate(${x} ${y}) rotate(${ung}) scale(${s})`, `<rect x="-6" y="2" width="12" height="28" rx="6" fill="${BLANA}"/>`
    + [-7.2, -2.4, 2.4, 7.2].map((xx, i) => deget(xx, -2, [12, 14, 13, 10][i], 4.8, [-10, -3, 3, 10][i], PALMA_M)).join('')
    + deget(-8, 6, 9, 5.4, -55, PALMA_M)
    + `<ellipse cx="0" cy="3" rx="10" ry="8.5" fill="${PALMA_M}"/><ellipse cx="2" cy="6" rx="7" ry="4" fill="${inchis(PALMA_M, 0.5)}" opacity=".16"/>`);
}

// ---------------------------------------------------------------- tabelul
export default {
  // ----- fețe
  '😴': { nume: 'doarme', desen: () => fata({ ochi: 'inchis', gura: 'o', guraY: 12, spr: -1, sprY: -19, obraji: true, peste: z(16, -40, 9) + z(29, -50, 12) }) },
  '😊': F('fericit', { ochi: 'fericit', gura: 'zambet', obraji: 'mari' }),
  '😠': F('supărat', { ochi: 'd', spr: 5.5, sprY: -19, gura: 'trist', guraY: 15 }),
  '😄': F('vesel', { ochi: 'fericit', gura: 'rade', guraY: 13, obraji: true }),
  '🤗': {
    nume: 'îmbrățișare',
    desen: () => {
      const m = (s) => g(`scale(${s} 1) translate(-28 28) rotate(-30) scale(.44)`, palma({}, { c: '#f7b84a', cuManeca: false, desfac: 0.5 }));
      return fata({ ochi: 'fericit', gura: 'zambet', guraY: 6, obraji: true, peste: m(1) + m(-1) });
    },
  },
  '🤫': {
    nume: 'liniște',
    desen: () => `<g transform="translate(0 -3)">${fata({ ochi: 'd', spr: -1, gura: '', peste: `<ellipse cx="0" cy="14" rx="8" ry="4.5" fill="${IN}"/>` + g('translate(9 30) scale(.68)', pumn({}, { sus: [1, 0, 0, 0], ung: [0, 0, 0, 0], c: '#f7b84a', cuManeca: false })) })}</g>`,
  },
  '😮': F('mirat', { ochi: 'd', spr: -1.5, sprY: -23, sprOpt: { arc: 4 }, gura: 'mirat', guraY: 12 }),
  '😨': F('speriat', { ochi: 'mare', spr: -4, sprY: -24, gura: 'speriat', guraY: 14, sub: '', peste: lacrima(31, -26, 1.1, 20) }),
  '🤔': {
    nume: 'se gândește',
    desen: () => `<g transform="translate(0 -4)">${fata({ ochi: ['sus', 'sus'], gura: 'strambat', guraY: 10, peste: linie('M-22 -23Q-15 -26 -8 -22', IN, 3.2) + linie('M8 -27Q15 -33 23 -28', IN, 3.2) + g('translate(-10 38) rotate(-28) scale(.56)', pumn({}, { sus: [1, 0, 0, 0], ung: [0, 0, 0, 0], c: '#f7b84a', cuManeca: false })) })}</g>`,
  },
  '😟': F('îngrijorat', { ochi: 'd', spr: -4.5, sprY: -22, gura: 'trist', guraY: 14 }),
  '🙂': F('zâmbește', { ochi: 'd', gura: 'zambetMic', guraY: 12 }),
  '😋': F('gustos', { ochi: 'fericit', gura: 'gustos', guraY: 12, obraji: true }),
  '😭': F('plânge', { ochi: 'inchis', spr: -4.5, sprY: -20, gura: 'plans', guraY: 10, peste: lacrima(-21, 0, 1.2) + lacrima(21, 0, 1.2) + lacrima(-28, 15, 0.9) + lacrima(28, 15, 0.9) }),
  '🥶': {
    nume: 'îi e frig',
    desen: () => {
      const c = '#a9cdee';
      const turturi = `<path d="M-30 -32Q-27 -20 -24 -36Z M-14 -40Q-12 -27 -8 -42Z M6 -42Q9 -30 12 -41Z M24 -36Q27 -24 30 -32Z" fill="#fff" opacity=".85"/>`;
      return fata({ c, ochi: 'mare', spr: -3, sprY: -23, gura: 'clantan', guraY: 12, peste: turturi + steluta(-38, -34, 5, '#fff') + steluta(38, 28, 4, '#fff') });
    },
  },
  '😂': F('râde cu lacrimi', { ochi: 'fericit', gura: 'rade', guraY: 12, peste: lacrima(-29, -3, 1.3, 30) + lacrima(29, -3, 1.3, -30) }),
  '😝': F('strâmbătură', { ochi: 'strans', gura: 'limbaMare', guraY: 12 }),
  '😁': F('zâmbet larg', { ochi: 'fericit', gura: 'dintiTot', guraY: 12, obraji: true }),
  '😶': F('fără cuvinte', { ochi: 'd', ochiY: -2 }),
  '🥱': {
    nume: 'căscat',
    desen: () => fata({ ochi: 'inchis', ochiY: -8, spr: -2.5, sprY: -21, gura: 'cascat', guraY: 6, peste: lacrima(-27, -2, 0.8, 30) }),
  },
  '😌': F('liniștit', { ochi: 'inchis', spr: -1.5, sprY: -19, gura: 'zambet', guraY: 13, obraji: true }),
  '😔': F('trist', { ochi: 'trist', ochiY: -3, spr: -4, sprY: -18, gura: 'tristMic', guraY: 16 }),
  '🥵': {
    nume: 'îi e cald',
    desen: () => fata({ c: '#f59a63', ochi: 'grei', spr: -2, sprY: -20, gura: 'limbaMare', guraY: 11, peste: lacrima(34, -30, 1.2, -10) + lacrima(-37, -18, 1, 15) + lacrima(28, 8, 0.9, -20) }),
  },
  '😎': {
    nume: 'cu ochelari de soare',
    desen: () => {
      const oc = `<path d="M-30 -12H-3Q-2 4 -14 5Q-28 5 -30 -12Z M30 -12H3Q2 4 14 5Q28 5 30 -12Z" fill="#1d2f63"/>${linie('M-36 -11H36', '#1d2f63', 3.2)}${lumina(-21, -6, 4.5, 2, -20, 0.5)}${lumina(10, -6, 4.5, 2, -20, 0.5)}`;
      return fata({ ochi: ['', ''], gura: 'zambet', guraY: 15, peste: oc });
    },
  },
  '😣': F('se străduiește', { ochi: 'strans', spr: -3, sprY: -19, gura: 'val', guraY: 14 }),
  '😳': F('rușinat', { ochi: 'mare', spr: -1.5, sprY: -24, sprOpt: { arc: 3 }, gura: 'o', guraY: 12, obraji: 'mari' }),
  '🙁': F('cam trist', { ochi: 'd', gura: 'tristMic', guraY: 14 }),
  '🥳': {
    nume: 'petrecere',
    desen: () => {
      const palarie = `<g transform="translate(-22 -36) rotate(-25)"><path d="M0 -26L-14 8Q0 14 14 8Z" fill="#8aa6e0"/><path d="M-5 -13L5 -10M-9 -2L8 2" stroke="#f2c46d" stroke-width="4" stroke-linecap="round"/><path d="M0 -26L14 8Q8 11 2 12Z" fill="#1d2f63" opacity=".14"/><circle cx="0" cy="-27" r="4.5" fill="#e05a6a"/></g>`;
      const tr = `<path d="M6 16L30 22L30 28L6 22Z" fill="#e05a6a"/><path d="M30 22Q44 20 44 28Q44 34 36 31" fill="none" stroke="#f2c46d" stroke-width="4.5" stroke-linecap="round"/>`;
      const conf = `<rect x="28" y="-40" width="5" height="8" rx="1.5" fill="#7fb38f" transform="rotate(30 30 -36)"/><rect x="40" y="-14" width="5" height="8" rx="1.5" fill="#e05a6a" transform="rotate(-20 42 -10)"/><circle cx="-42" cy="10" r="3" fill="#f2c46d"/><circle cx="18" cy="-44" r="3" fill="#d99ac2"/><rect x="-44" y="-8" width="4" height="7" rx="1.5" fill="#8aa6e0" transform="rotate(40 -42 -5)"/>`;
      return fata({ ochi: 'fericit', gura: '', obraji: true, peste: tr + palarie + conf });
    },
  },
  '😕': F('nedumerit', { ochi: 'd', gura: 'strambat', guraY: 13, peste: linie('M-22 -20Q-15 -22 -8 -20', IN, 3.2) + linie('M8 -24Q15 -29 22 -23', IN, 3.2) }),
  '😉': F('face cu ochiul', { ochi: ['d', 'fericit'], gura: 'zambet', guraY: 13, obraji: true }),
  '😡': F('foarte supărat', { c: '#f28a6b', ochi: 'd', spr: 7, sprY: -18, sprOpt: { w: 4 }, gura: 'trist', guraY: 15 }),
  '😖': F('încurcat', { ochi: 'strans', spr: -2.5, sprY: -20, gura: 'val', guraY: 14, obraji: true }),
  '😐': F('așa și așa', { ochi: 'd', gura: 'neutru', guraY: 12 }),
  '😛': F('scoate limba', { ochi: 'd', gura: 'limba', guraY: 12 }),
  '😀': F('zâmbet mare', { ochi: 'd', gura: 'dinti', guraY: 13 }),
  '😱': {
    nume: 'vai!',
    desen: () => {
      const m = (s) => g(`scale(${s} 1) translate(-36 20) rotate(-8) scale(.42)`, palma({}, { c: '#f7b84a', cuManeca: false }));
      return fata({ ochi: 'mare', spr: -3.5, sprY: -25, gura: 'tipat', guraY: 6, peste: m(1) + m(-1) });
    },
  },
  '🥰': F('drăgăstos', { ochi: 'fericit', gura: 'zambet', guraY: 12, obraji: true, peste: inima(-35, -30, 13) + inima(38, -16, 11) + inima(30, 32, 10) }),
  '🤧': {
    nume: 'strănută',
    desen: () => {
      const bat = `<path d="M-16 4L-4 -2L8 2L20 -4L18 10L22 20L8 24L-6 28L-14 18Z" fill="#f4f8fc" stroke="#f4f8fc" stroke-width="5" stroke-linejoin="round"/><path d="M22 20L8 24L-6 28L-2 18L12 14Z" fill="#9db3c8" opacity=".3"/>${linie('M-8 8Q2 12 12 6M-6 18Q4 20 14 16', '#9db3c8', 1.6, ' opacity=".8"')}`;
      const mana = g('translate(22 34) rotate(-20) scale(.42)', pumn({}, { c: '#f7b84a', cuManeca: false }));
      return fata({ ochi: 'inchis', spr: -3.5, sprY: -20, gura: '', peste: bat + mana + linie('M-30 14L-38 12M-30 22L-38 24', '#9db3c8', 2.6) + lacrima(30, -28, 0.9, -15) });
    },
  },
  '🤪': {
    nume: 'năzdrăvan',
    desen: () => `<g transform="rotate(-10)">${fata({ ochi: ['mic', 'mare'], gura: 'limbaMare', guraY: 12, obraji: true, peste: linie('M-22 -18Q-15 -21 -8 -17', IN, 3) + linie('M7 -28Q15 -34 24 -28', IN, 3) })}</g>`,
  },
  '😞': F('dezamăgit', { ochi: 'inchis', ochiY: -4, spr: -3.5, sprY: -18, gura: 'trist', guraY: 15 }),
  '😵': F('amețit', { ochi: 'spirala', spr: -1.5, sprY: -22, gura: 'o', guraY: 12, peste: steluta(-34, -34, 5) + steluta(36, -30, 4) }),
  '😷': {
    nume: 'cu mască',
    desen: () => {
      const m = `<path d="M-30 4Q0 -2 30 4Q32 22 18 30Q0 36 -18 30Q-32 22 -30 4Z" fill="#dfeefa"/><path d="M30 4Q32 22 18 30Q0 36 -18 30Q6 28 14 22Q24 14 22 3Z" fill="#7d9fc2" opacity=".25"/>${linie('M-24 13Q0 9 24 13M-22 21Q0 18 22 21', '#9db3c8', 1.6)}${linie('M-30 6L-42 -4M30 6L42 -4M-28 22L-41 14M28 22L41 14', '#c9d9ea', 2.4)}`;
      return fata({ ochi: 'd', spr: -1, sprY: -21, gura: '', peste: m });
    },
  },
  '🤕': {
    nume: 'cu bandaj',
    desen: () => {
      const b = `<path d="M-43 -16Q0 -34 43 -16L42 -6Q0 -24 -42 -6Z" fill="#fff8ee"/><path d="M-42 -6Q0 -24 42 -6L43 -12Q0 -28 -43 -12Z" fill="#c9b79c" opacity=".3"/>${linie('M-20 -23L-17 -13M2 -27L4 -17M22 -24L22 -14', '#e7d8c0', 1.6)}<rect x="18" y="-38" width="16" height="9" rx="3" fill="#f3d3a8" transform="rotate(30 26 -34)"/>`;
      return fata({ ochi: 'd', ochiY: -2, gura: 'tristMic', guraY: 14, peste: b });
    },
  },
  '😹': {
    nume: 'pisică râzând',
    desen: () => {
      const c = '#f4a45c';
      const urechi = `<path d="M-38 -10L-34 -44L-10 -30Z M38 -10L34 -44L10 -30Z" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><path d="M-32 -18L-31 -36L-18 -28Z M32 -18L31 -36L18 -28Z" fill="#f6b3b0"/>`;
      const cap = `<ellipse cx="0" cy="4" rx="41" ry="36" fill="${c}"/><path d="M30 -20A41 36 0 0 1 -28 30A44 38 0 0 0 30 -20Z" fill="${inchis(c, 0.5)}" opacity=".2"/>${linie('M-6 -30V-22M0 -32V-22M6 -30V-22', inchis(c, 0.3), 3)}<ellipse cx="0" cy="18" rx="22" ry="15" fill="#fff1df"/>`;
      const mustati = linie('M-20 14L-42 10M-20 20L-42 22M20 14L42 10M20 20L42 22', inchis(c, 0.35), 1.8, ' opacity=".7"');
      return `<g>${urechi}${cap}${unOchi('fericit', -15, -6)}${unOchi('fericit', 15, -6)}<path d="M-4 8H4L0 12Z" fill="#e2716a" stroke="#e2716a" stroke-width="2" stroke-linejoin="round"/><path d="M-11 15Q0 38 11 15Q0 19 -11 15Z" fill="${IN}"/><path d="M-6 24Q0 20 6 24Q0 30 -6 24Z" fill="${ROZ}"/>${mustati}${lacrima(-28, -2, 1.1, 30)}${lacrima(28, -2, 1.1, -30)}${lumina(-18, -16, 7, 3.5, -30, 0.35)}</g>`;
    },
  },
  '💤': { nume: 'somn', desen: () => `<g>${z(-30, 8, 20, '#5b74b8')}${z(-2, -14, 15, '#7d93cf')}${z(20, -32, 11, '#a3b4e3')}</g>` },

  // ----- maimuțele
  '🙈': { nume: 'nu văd', desen: () => maimuta(labuta(-13, -3, 22) + labuta(13, -3, -22)) },
  '🙉': { nume: 'nu aud', desen: () => maimuta(labuta(-36, 2, -8) + labuta(36, 2, 8)) },
  '🙊': { nume: 'nu spun', desen: () => maimuta(labuta(-9, 16, 48) + labuta(9, 19, -48)) },

  // ----- părțile corpului
  '👂': {
    nume: 'ureche',
    desen: (o) => {
      const c = piele(o);
      return `<g><path d="M-6 -40C18 -42 32 -24 30 -4C28 12 16 16 12 28C8 40 -6 44 -15 36C-21 30 -16 22 -10 16C-20 6 -27 -6 -24 -20C-20 -32 -14 -39 -6 -40Z" fill="${c}"/><path d="M30 -4C28 12 16 16 12 28C8 40 -6 44 -15 36C0 38 6 26 12 14C20 6 26 0 30 -4Z" fill="${inchis(c, 0.5)}" opacity=".18"/>${linie('M-12 -16C-10 -28 14 -30 16 -10C17 0 8 4 5 12', inchis(c, 0.35), 5, ' opacity=".55"')}<ellipse cx="-2" cy="-2" rx="7" ry="9" fill="${inchis(c, 0.35)}" opacity=".4"/>${lumina(-8, -30, 7, 3.5, -25, 0.4)}</g>`;
    },
  },
  '👀': {
    nume: 'ochi',
    desen: () => {
      const unul = (x) => `<ellipse cx="${x}" cy="0" rx="19" ry="25" fill="#fff"/><path d="M${x + 13} -18A19 25 0 0 1 ${x - 12} 19A20 26 0 0 0 ${x + 13} -18Z" fill="#9db3c8" opacity=".35"/><circle cx="${x - 6}" cy="4" r="10" fill="#7a4a26"/><circle cx="${x - 6}" cy="4" r="5.5" fill="${IN}"/><circle cx="${x - 2.5}" cy="0.5" r="3" fill="#fff"/>`;
      return `<g><ellipse cx="-20" cy="27" rx="16" ry="3" fill="#000" opacity=".1"/><ellipse cx="20" cy="27" rx="16" ry="3" fill="#000" opacity=".1"/>${unul(-20)}${unul(20)}</g>`;
    },
  },
  '👃': {
    nume: 'nas',
    desen: (o) => {
      const c = piele(o);
      return `<g><path d="M-7 -38C-7 -22 -11 -8 -18 2C-27 9 -25 24 -13 25C-9 29 -3 27 0 25C3 27 9 29 13 25C25 24 27 9 18 2C11 -8 7 -22 7 -38Z" fill="${c}"/><path d="M7 -38C7 -22 11 -8 18 2C27 9 25 24 13 25C9 29 3 27 0 25C14 20 16 6 8 -4C4 -14 2 -26 2 -38Z" fill="${inchis(c, 0.5)}" opacity=".18"/><ellipse cx="-8" cy="18" rx="4.2" ry="2.8" fill="${inchis(c, 0.6)}" opacity=".55"/><ellipse cx="8" cy="18" rx="4.2" ry="2.8" fill="${inchis(c, 0.6)}" opacity=".55"/>${lumina(-3, 6, 4.5, 3, -20, 0.45)}${lumina(-3, -24, 1.6, 6, 0, 0.3)}</g>`;
    },
  },
  '👄': {
    nume: 'gură',
    desen: () => `<g><path d="M-36 -2C-26 -12 -16 -20 -7 -16Q0 -12 7 -16C16 -20 26 -12 36 -2Q0 2 -36 -2Z" fill="#d45f62"/><path d="M-36 -2Q0 2 36 -2C28 16 14 22 0 22C-14 22 -28 16 -36 -2Z" fill="#e8787a"/><path d="M36 -2C28 16 14 22 0 22C14 16 22 8 28 -1Z" fill="#a8434a" opacity=".22"/>${linie('M-35 -2Q0 4 35 -2', '#8e3a40', 2.4, ' opacity=".6"')}${lumina(-9, 11, 8, 3, -5, 0.5)}${lumina(-16, -10, 4, 1.6, -25, 0.4)}</g>`,
  },
  '👅': {
    nume: 'limbă',
    desen: () => `<g><path d="M-34 -18Q0 -4 34 -18Q28 10 0 12Q-28 10 -34 -18Z" fill="${IN}"/>${linie('M-34 -18Q0 -4 34 -18', '#e8787a', 5)}<path d="M-14 0Q-17 38 0 38Q17 38 14 0Q0 6 -14 0Z" fill="#ef8a8f"/><path d="M14 0Q17 38 0 38Q12 30 8 4Z" fill="#c95a60" opacity=".25"/>${linie('M0 6V24', '#c95a60', 2.4)}${lumina(-7, 18, 3, 6, -10, 0.45)}</g>`,
  },
  '🦷': {
    nume: 'dinte',
    desen: () => `<g><path d="M-26 -24C-26 -40 -11 -40 0 -33C11 -40 26 -40 26 -24C26 -10 22 0 20 14C18 30 13 40 7 40C1 40 3 24 0 24C-3 24 -1 40 -7 40C-13 40 -18 30 -20 14C-22 0 -26 -10 -26 -24Z" fill="#fffdf7"/><path d="M26 -24C26 -10 22 0 20 14C18 30 13 40 7 40C12 28 12 10 16 -4C19 -16 20 -26 16 -34C22 -33 26 -30 26 -24Z" fill="#9db3c8" opacity=".35"/><ellipse cx="-9" cy="-11" rx="3.4" ry="4.2" fill="${IN}"/><ellipse cx="9" cy="-11" rx="3.4" ry="4.2" fill="${IN}"/><circle cx="-7.8" cy="-12.6" r="1.3" fill="#fff"/><circle cx="10.2" cy="-12.6" r="1.3" fill="#fff"/>${linie('M-7 0Q0 7 7 0', IN, 2.8)}<ellipse cx="-16" cy="-2" rx="4.5" ry="3" fill="#f0766a" opacity=".4"/><ellipse cx="16" cy="-2" rx="4.5" ry="3" fill="#f0766a" opacity=".4"/>${lumina(-16, -28, 6, 3, -25, 0.8)}${steluta(32, -36, 7)}</g>`,
  },
  '💪': {
    nume: 'putere',
    desen: (o) => {
      const c = piele(o);
      const h = haina(o);
      const d = inchis(c, 0.5);
      return `<g transform="translate(4 4)"><path d="M-28 12C-20 -6 2 -8 10 6C16 12 26 16 28 26C30 36 22 38 16 38H-28Z" fill="${c}"/><path d="M10 32C8 16 6 2 5 -14H23C24 2 27 16 30 28Z" fill="${c}"/><path d="M23 -14C24 2 27 16 30 28C27 24 22 20 19 -14Z" fill="${d}" opacity=".16"/><rect x="-1" y="-40" width="29" height="30" rx="13" fill="${c}"/>${linie('M2 -31H9M2 -24H10M2 -17H9', d, 2.2, ' opacity=".3"')}<rect x="0" y="-16" width="20" height="9" rx="4.5" fill="${c}" transform="rotate(-14 10 -12)"/><path d="M28 -24Q28 -10 15 -10H10Q24 -14 24 -34Z" fill="${d}" opacity=".15"/>${lumina(6, -34, 5, 2.4, -10, 0.4)}<path d="M-28 30H16Q26 30 28 24Q30 36 22 38H-28Z" fill="${d}" opacity=".16"/>${lumina(-8, 0, 8, 3.5, -15, 0.45)}<path d="M-46 6Q-36 0 -26 4L-24 40H-42Q-48 40 -48 32Z" fill="${h}"/><rect x="-28" y="4" width="4" height="36" fill="${inchis(h, 0.3)}" opacity=".35"/>${steluta(-30, -18, 6)}${steluta(-16, -32, 4)}</g>`;
    },
  },
  '🦵': {
    nume: 'picior',
    desen: (o) => {
      const c = piele(o);
      const h = haina(o, 2);
      return `<g transform="translate(2 0)">${linie('M-8 -38L6 -2L-6 28', c, 17)}${linie('M-3 -30L9 -2', inchis(c, 0.5), 5, ' opacity=".14"')}<g transform="translate(-8 -44) rotate(-20)"><rect x="-12" y="-4" width="24" height="20" rx="5" fill="${h}"/><rect x="-12" y="12" width="24" height="4" rx="2" fill="${inchis(h, 0.25)}" opacity=".5"/></g><ellipse cx="4" cy="-3" rx="4" ry="5" fill="#fff" opacity=".3"/><g transform="translate(-3.4 16) rotate(21.8)"><rect x="-9.5" y="0" width="19" height="14" fill="#fff8ee"/><rect x="-9.5" y="0" width="19" height="3.6" fill="#e07a6a"/></g><path d="M-16 26Q-18 42 -8 44H20Q28 44 27 37Q25 31 13 30L2 26Z" fill="#e07a6a"/><path d="M-17 39Q-14 46 -8 46H20Q28 46 28 40Z" fill="#fff8ee"/><path d="M27 37Q25 31 13 30L8 30Q20 34 22 40Z" fill="#a8434a" opacity=".2"/>${lumina(10, 35, 4, 2, -10, 0.45)}</g>`;
    },
  },
  '🧠': {
    nume: 'creier',
    desen: () => {
      const c = '#f4a7b9';
      const d = inchis(c, 0.3);
      const bule = [[-20, -6, 18], [-6, -20, 18], [12, -19, 18], [24, -4, 17], [-14, 12, 16], [12, 12, 16], [0, 0, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
      return `<g>${bule}<path d="M36 -4Q40 20 22 26Q8 32 -4 28Q14 22 24 8Q30 0 36 -4Z" fill="${d}" opacity=".25"/>${linie('M-30 -10Q-24 -16 -18 -12M-12 -30Q-4 -26 -6 -18M14 -32Q8 -26 14 -20M30 -14Q24 -10 28 -2M-28 12Q-22 6 -16 10', d, 2.6, ' opacity=".6"')}<ellipse cx="-9" cy="2" rx="3.4" ry="4.2" fill="${IN}"/><ellipse cx="9" cy="2" rx="3.4" ry="4.2" fill="${IN}"/><circle cx="-7.8" cy="0.6" r="1.3" fill="#fff"/><circle cx="10.2" cy="0.6" r="1.3" fill="#fff"/>${linie('M-6 12Q0 17 6 12', IN, 2.6)}${lumina(-14, -24, 7, 3.4, -30, 0.45)}</g>`;
    },
  },
  '👣': {
    nume: 'urme de pași',
    desen: () => {
      const c = '#c48a56';
      const talpa = (x, y, rot, oglinda) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${oglinda} 1)"><path d="M1 -10C9 -10 11 -1 9 8C7 16 7 22 1 22C-5 22 -8 16 -8 8C-9 -1 -7 -10 1 -10Z" fill="${c}"/><path d="M9 8C7 16 7 22 1 22C5 16 4 8 7 -2Q10 2 9 8Z" fill="${inchis(c, 0.5)}" opacity=".2"/>${[[-6, -16, 4.2], [0, -19, 3.4], [5.5, -18, 3], [9.5, -15, 2.6], [12, -10.5, 2.2]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('')}</g>`;
      return `<g>${talpa(-14, 14, -10, -1)}${talpa(14, -14, 10, 1)}</g>`;
    },
  },
  '🐾': {
    nume: 'urme de lăbuțe',
    desen: () => {
      const c = '#9b6a43';
      const laba = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse cx="0" cy="6" rx="10" ry="8.5" fill="${c}"/>`
        + [[-10, -6, 4], [-3.5, -11, 4.2], [3.5, -11, 4.2], [10, -6, 4]].map(([dx, dy, r]) => `<ellipse cx="${dx}" cy="${dy}" rx="${r}" ry="${r * 1.2}" fill="${c}"/>`).join('')
        + `<ellipse cx="-3" cy="3" rx="3" ry="2" fill="#fff" opacity=".3"/></g>`;
      return `<g>${laba(-18, 18, -15)}${laba(16, -16, 15)}</g>`;
    },
  },
  '✋': { nume: 'palmă', desen: (o) => palma(o, { desfac: 0 }) },
  '🖐️': { nume: 'mână deschisă', desen: (o) => palma(o, { desfac: 1 }) },

  // ----- gesturile
  '🤝': {
    nume: 'strângere de mână',
    desen: (o) => {
      const a = piele(o);
      const b = piele(o, 2);
      const fa = [0, 1, 2, 3].map((i) => `<rect x="${4 + i * 7}" y="${-10 + (i === 3 ? 2 : 0)}" width="7.4" height="${i === 3 ? 19 : 23}" rx="3.7" fill="${a}"/><rect x="${4 + i * 7}" y="${4 + (i === 3 ? 0 : 0)}" width="7.4" height="${i === 3 ? 7 : 9}" rx="3.7" fill="${inchis(a, 0.5)}" opacity=".15"/><rect x="${f(8.6 + i * 7)}" y="-6" width="2.4" height="14" rx="1.2" fill="${inchis(a, 0.5)}" opacity=".16"/>`).join('');
      return `<g transform="rotate(-14) scale(1 1.18)">${manseta(-50, -12, 16, 28, haina(o, 2))}${manseta(34, -12, 16, 28, haina(o, 5))}<rect x="-38" y="-8" width="12" height="20" fill="${a}"/><rect x="26" y="-8" width="10" height="20" fill="${b}"/><rect x="-14" y="-12" width="48" height="26" rx="12" fill="${b}"/><rect x="-14" y="6" width="48" height="8" rx="4" fill="${inchis(b, 0.5)}" opacity=".16"/><rect x="-34" y="-12" width="44" height="26" rx="12" fill="${a}"/><rect x="-34" y="5" width="44" height="9" rx="4.5" fill="${inchis(a, 0.5)}" opacity=".15"/>${fa}<rect x="-14" y="-19" width="28" height="10" rx="5" fill="${b}"/><rect x="-14" y="-14" width="28" height="5" rx="2.5" fill="${inchis(b, 0.5)}" opacity=".18"/>${lumina(-24, -5, 5, 2.4, -10, 0.4)}${lumina(8, -16, 3, 1.4, 0, 0.4)}</g>`;
    },
  },
  '👋': { nume: 'salut', desen: (o) => `<g>${g('rotate(-18) translate(0 -2)', palma(o, { desfac: 0.5 }))}${miscare(-4, -8, 34, 200, 245)}${miscare(4, -8, 34, -65, -20)}</g>` },
  '🙌': {
    nume: 'bravo',
    desen: (o) => `<g>${g('translate(-20 8) rotate(-12) scale(-.62 .62)', palma(o, { desfac: 0.25 }))}${g('translate(20 8) rotate(12) scale(.62)', palma(o, { desfac: 0.25 }))}${linie('M-32 -38L-36 -46M-20 -42L-20 -50M20 -42L20 -50M32 -38L36 -46M0 -36V-46', '#f2c46d', 3.4)}</g>`,
  },
  '🙅': {
    nume: 'nu',
    desen: (o) => g('translate(0 6)', trupFata(o, brat('M-12 -8L-17 8L12 -16', 12, -16, o) + brat('M12 -8L17 8L-12 -16', -12, -16, o)) + capFata(0, -30, 15, o, { gura: 'neutru' })),
  },
  '🙆': {
    nume: 'bine',
    desen: (o) => g('translate(0 10) scale(.92)', trupFata(o, brat('M-12 -8C-34 -20 -30 -60 -3 -58', -3, -58, o) + brat('M12 -8C34 -20 30 -60 3 -58', 3, -58, o)) + capFata(0, -29, 15, o)),
  },
  '👍': { nume: 'bravo', desen: (o) => degetMare(o) },
  '👎': { nume: 'nu e bine', desen: (o) => g('rotate(180)', degetMare(o)) },
  '☝️': { nume: 'un deget', desen: (o) => pumn(o, { sus: [1, 0, 0, 0], ung: [0, 0, 0, 0] }) },
  '👆': { nume: 'sus', desen: (o) => `<g>${g('translate(0 6)', pumn(o, { sus: [1, 0, 0, 0], ung: [8, 0, 0, 0] }))}${linie('M-16 -36L-8 -46L0 -36', '#8aa6e0', 3.4)}</g>` },
  '👇': { nume: 'jos', desen: (o) => `<g>${g('rotate(180) translate(0 6)', pumn(o, { sus: [1, 0, 0, 0], ung: [8, 0, 0, 0] }))}${linie('M16 36L8 46L0 36', '#8aa6e0', 3.4)}</g>` },
  '👐': {
    nume: 'mâini deschise',
    desen: (o) => `<g>${g('translate(-21 4) rotate(-28) scale(-.6 .6)', palma(o, { desfac: 0.6 }))}${g('translate(21 4) rotate(28) scale(.6)', palma(o, { desfac: 0.6 }))}</g>`,
  },
  '🤏': {
    nume: 'puțin',
    desen: (o) => {
      const c = piele(o);
      const d = inchis(c, 0.5);
      const fs = [0, 1, 2].map((i) => `<rect x="-4" y="${9 + i * 8}" width="20" height="8.6" rx="4.3" fill="${c}"/><rect x="-4" y="${13.3 + i * 8}" width="20" height="4.3" rx="2.15" fill="${d}" opacity=".16"/>`).join('');
      return `<g transform="translate(0 2)">${manseta(-20, 32, 28, 14, haina(o, 2))}<rect x="-16" y="22" width="20" height="14" fill="${c}"/>${deget(-5, -4, 24, 9, 70, c)}<rect x="-20" y="-6" width="30" height="40" rx="13" fill="${c}"/>${fs}<path d="M-20 16Q-20 34 -6 34H2Q-14 28 -16 8Z" fill="${d}" opacity=".14"/>${deget(-12, 5, 30, 10.5, 84, c)}${linie('M25 -8L29 -8M25 -3L29 -3', '#8aa6e0', 2.4)}</g>`;
    },
  },
  '✊': { nume: 'pumn', desen: (o) => pumn(o) },
  '✌️': { nume: 'victorie', desen: (o) => pumn(o, { sus: [1, 1, 0, 0], ung: [-14, 10, 0, 0] }) },
  '🤜': {
    nume: 'pumn de prieteni',
    desen: (o) => {
      const c = piele(o);
      const fs = [0, 1, 2, 3].map((i) => `<rect x="0" y="${-17 + i * 8.6}" width="22" height="9.2" rx="4.6" fill="${c}"/><rect x="0" y="${-12.4 + i * 8.6}" width="22" height="4.6" rx="2.3" fill="${inchis(c, 0.5)}" opacity=".15"/>`).join('');
      return `<g transform="translate(6 0)">${manseta(-44, -12, 18, 26, haina(o, 2))}<rect x="-30" y="-10" width="14" height="22" fill="${c}"/><rect x="-22" y="-18" width="38" height="36" rx="13" fill="${c}"/>${fs}<rect x="-14" y="-24" width="26" height="10" rx="5" fill="${c}"/><rect x="-14" y="-19" width="26" height="5" rx="2.5" fill="${inchis(c, 0.5)}" opacity=".16"/><path d="M-22 6Q-22 18 -10 18H0Q-14 14 -18 -4Z" fill="${inchis(c, 0.5)}" opacity=".14"/>${lumina(-6, -20, 4, 1.6, 0, 0.4)}${linie('M-52 -6H-48M-54 4H-48M-52 14H-48', '#8aa6e0', 3)}</g>`;
    },
  },
  '👌': {
    nume: 'e în regulă',
    desen: (o) => {
      const c = piele(o);
      return `<g transform="translate(4 0)">${manseta(-14, 28, 28, 14, haina(o, 2))}<rect x="-11" y="16" width="22" height="16" fill="${c}"/>${deget(-1, -4, 27, 8.8, 4, c)}${deget(7, -2, 25, 8.8, 13, c)}${deget(14, 2, 20, 8.8, 23, c)}<circle cx="-17" cy="-12" r="10" fill="none" stroke="${c}" stroke-width="9"/><rect x="-17" y="-8" width="33" height="34" rx="13" fill="${c}"/><path d="M8 -8Q16 -6 16 4V12Q16 26 4 26Q13 14 8 -8Z" fill="${inchis(c, 0.5)}" opacity=".15"/>${linie('M-27 -16Q-28 -10 -25 -6', inchis(c, 0.45), 1.8, ' opacity=".4"')}${lumina(-18, -24, 4, 2, -10, 0.4)}</g>`;
    },
  },
  '✍️': {
    nume: 'scrie',
    desen: (o) => {
      const c = piele(o);
      const foaie = `<g transform="rotate(-6)"><rect x="-46" y="14" width="80" height="30" rx="5" fill="#fffaf0"/><rect x="-46" y="37" width="80" height="7" rx="3.5" fill="#c9b79c" opacity=".25"/>${linie('M-40 24H28M-40 32H28', '#b9cbe6', 1.4)}${linie('M-40 28q4 -6 7 0t7 0t7 0', '#1d2f63', 2.2)}</g>`;
      const curbe = [0, 1, 2].map((i) => `<rect x="-9" y="${-6 + i * 6.5}" width="20" height="7" rx="3.5" fill="${c}"/><rect x="-9" y="${-2.5 + i * 6.5}" width="20" height="3.5" rx="1.75" fill="${inchis(c, 0.5)}" opacity=".15"/>`).join('');
      const tot = `<rect x="-4" y="-40" width="8" height="66" fill="#f2c46d"/><rect x="0.8" y="-40" width="3.2" height="66" fill="#d99a3a" opacity=".5"/><path d="M-4 26L0 38L4 26Z" fill="#e8c39a"/><path d="M-1.4 34L0 38L1.4 34Z" fill="${IN}"/><rect x="-4" y="-48" width="8" height="9" rx="2" fill="#e88a9a"/>`
        + manseta(2, -46, 26, 16, haina(o, 2)) + `<rect x="6" y="-34" width="16" height="10" fill="${c}"/><rect x="0" y="-28" width="26" height="30" rx="12" fill="${c}"/>${curbe}${deget(-5, -10, 16, 8.5, 205, c)}${deget(-1, -2, 18, 8.5, 178, c)}<path d="M26 -10Q26 2 14 2H8Q20 -4 22 -20Z" fill="${inchis(c, 0.5)}" opacity=".14"/>`;
      return `<g>${foaie}${g('translate(-1 -6) rotate(35)', tot)}</g>`;
    },
  },
  '🙏': {
    nume: 'mulțumesc',
    desen: (o) => {
      const c = piele(o);
      const jum = (s, cc) => `<g transform="scale(${s} 1)"><path d="M-1 -42C-8 -42 -15 -28 -17 -8C-18 6 -16 18 -12 28L-1 28Z" fill="${cc}"/><rect x="-9" y="-6" width="7.5" height="22" rx="3.75" fill="${inchis(cc, 0.12)}"/>${linie('M-7 -34Q-11 -22 -12 -10', inchis(cc, 0.45), 1.5, ' opacity=".35"')}${manseta(-18, 26, 17, 16, haina(o, 2))}</g>`;
      return `<g>${jum(-1, inchis(c, 0.08))}${jum(1, c)}${lumina(-10, -24, 2.4, 6, 10, 0.35)}${steluta(-28, -30, 6)}${steluta(28, -34, 5)}${steluta(32, -16, 3.5)}</g>`;
    },
  },

  // ----- oameni și vorbe
  '🙇': {
    nume: 'plecăciune',
    desen: (o) => {
      const h = haina(o);
      return `<g transform="translate(-2 2)">${picior('M-14 6L-14 38', o, 10)}${pantof(-10, 40, 0, o)}${linie('M-14 4L10 -10', h, 12)}${linie('M8 -8L11 14', h, 6.5)}<circle cx="11" cy="16" r="4.2" fill="${piele(o)}"/>${g('rotate(35 22 0)', capProfil(22, 0, 12, o, { ochi: 'inchis' }))}</g>`;
    },
  },
  '🤸': {
    nume: 'roata',
    desen: (o) => `<g>${linie('M-40 44H40', '#c9b79c', 3, ' opacity=".7"')}${g('translate(0 -4) rotate(168)', trupFata(o, brat('M-12 -8L-28 -38', -28, -38, o) + brat('M12 -8L28 -38', 28, -38, o), { picioare: false }) + picior('M-6 14L-22 40', o, 9) + picior('M6 14L22 40', o, 9) + pantof(-23, 43, -35, o) + pantof(23, 43, 35, o) + capFata(0, -30, 14, o, { gura: 'invers' }))}${linie('M-34 -30Q-44 -10 -40 8', '#8aa6e0', 3, ' opacity=".7"')}${linie('M34 -36Q44 -18 42 0', '#8aa6e0', 3, ' opacity=".7"')}</g>`,
  },
  '🚴': {
    nume: 'bicicletă',
    desen: (o) => {
      const roata = (x) => `<circle cx="${x}" cy="24" r="16" fill="none" stroke="#3d4a66" stroke-width="5"/><circle cx="${x}" cy="24" r="12" fill="none" stroke="#9db3c8" stroke-width="1.4" opacity=".7"/><circle cx="${x}" cy="24" r="3" fill="#9db3c8"/>`;
      const cadru = linie('M-25 24L-8 2L2 24Z M2 24L18 0L25 24 M-8 2L18 0 M18 0L16 -8L22 -10', '#e05a6a', 4.2) + `<rect x="-14" y="-3" width="13" height="5" rx="2.5" fill="#5b3a23"/>`;
      return `<g transform="translate(0 -2)">${roata(-25)}${roata(25)}${cadru}${picior('M-7 -6L8 6L4 24', o, 8)}${pantof(6, 25, 0, o)}${linie('M-8 -6L6 -24', haina(o), 12)}${linie('M6 -22L19 -9', haina(o), 6.5)}<circle cx="20" cy="-9" r="3.8" fill="${piele(o)}"/>${capProfil(11, -34, 11, o, { casca: '#7fb38f' })}</g>`;
    },
  },
  '🤹': {
    nume: 'jonglerie',
    desen: (o) => `<g transform="translate(0 12) scale(.86)">${trupFata(o, brat('M-12 -8L-24 -6L-26 -22', -26, -22, o) + brat('M12 -8L24 -6L26 -22', 26, -22, o))}${capFata(0, -30, 15, o)}<circle cx="-30" cy="-38" r="7" fill="#e05a6a"/><circle cx="0" cy="-60" r="7" fill="#f2c46d"/><circle cx="30" cy="-38" r="7" fill="#7fb38f"/>${lumina(-32, -40, 2.4, 1.5, 0, 0.5)}${lumina(-2, -62, 2.4, 1.5, 0, 0.5)}${lumina(28, -40, 2.4, 1.5, 0, 0.5)}${linie('M-30 -48Q-22 -62 -10 -62M10 -62Q22 -62 30 -48', '#c9b79c', 2, ' stroke-dasharray="2 5" opacity=".8"')}</g>`,
  },
  '⛷️': {
    nume: 'schi',
    desen: (o) => {
      const h = haina(o);
      return `<g><path d="M-50 18L50 40V50H-50Z" fill="#eef4fb"/><path d="M-50 18L50 40V44L-50 22Z" fill="#9db3c8" opacity=".3"/>${linie('M-36 20L30 35Q36 36 37 32', '#e05a6a', 4)}${linie('M18 -2L-28 26', '#7c4e2b', 2.4)}${picior('M-10 6L6 12L-4 26', o, 9)}${picior('M-8 6L2 16L8 28', o, 9)}${linie('M-10 6L4 -16', h, 13)}${linie('M4 -14L16 -2', h, 6.5)}<circle cx="17" cy="-2" r="3.8" fill="${piele(o)}"/>${linie('M2 -18Q-12 -20 -20 -12', '#e05a6a', 4.5)}${capProfil(12, -26, 11, o, { casca: '#8aa6e0' })}<circle cx="11" cy="-39" r="4.6" fill="#fff"/><circle cx="-30" cy="40" r="3" fill="#fff"/><circle cx="-18" cy="44" r="2.2" fill="#fff"/></g>`;
    },
  },
  '🚣': {
    nume: 'barcă cu vâsle',
    desen: (o) => {
      const h = haina(o);
      return `<g>${linie('M-26 -12L30 30', '#a36a3d', 3.6)}<ellipse cx="32" cy="32" rx="5" ry="9" transform="rotate(-50 32 32)" fill="#a36a3d"/>${linie('M-2 4L-2 -14', h, 13)}${linie('M-2 -12L-14 -4', h, 6.5)}<circle cx="-14" cy="-4" r="3.8" fill="${piele(o)}"/>${capProfil(-1, -26, 11, o)}<path d="M-42 4H42Q36 28 0 28Q-36 28 -42 4Z" fill="#c48a56"/><path d="M-42 4H42L41 9H-41Z" fill="#7c4e2b" opacity=".6"/><path d="M42 4Q36 28 0 28Q26 22 34 6Z" fill="#7c4e2b" opacity=".25"/><path d="M-48 30Q-40 24 -32 30T-16 30T0 30T16 30T32 30T48 30V44Q0 50 -48 44Z" fill="#8ac6e0"/>${linie('M-36 38Q-30 34 -24 38M8 40Q14 36 20 40', '#fff', 2, ' opacity=".7"')}</g>`;
    },
  },
  '👥': {
    nume: 'oameni',
    desen: () => {
      const om = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-16" r="15" fill="${c}"/><path d="M-27 34Q-28 2 0 2Q28 2 27 34Z" fill="${c}"/><path d="M27 34Q28 8 10 3Q20 16 18 34Z" fill="${inchis(c, 0.4)}" opacity=".2"/>${lumina(-6, -24, 5, 2.6, -30, 0.4)}</g>`;
      return `<g>${om(15, -8, '#b9a3df', 0.9)}${om(-12, 4, '#8aa6e0', 1)}</g>`;
    },
  },
  '👤': {
    nume: 'om',
    desen: () => {
      const c = '#8aa6e0';
      return `<g transform="translate(0 2)"><circle cx="0" cy="-20" r="20" fill="${c}"/><path d="M-36 44Q-38 2 0 2Q38 2 36 44Z" fill="${c}"/><path d="M36 44Q38 10 14 3Q28 20 24 44Z" fill="${inchis(c, 0.4)}" opacity=".2"/><path d="M14 -36A20 20 0 0 1 -6 0A21 21 0 0 0 14 -36Z" fill="${inchis(c, 0.4)}" opacity=".18"/>${lumina(-8, -30, 6, 3, -30, 0.4)}</g>`;
    },
  },
  '💬': {
    nume: 'vorbă',
    desen: () => `<g><path d="M-30 -32H30Q44 -32 44 -18V8Q44 22 30 22H-6L-24 38L-20 22H-30Q-44 22 -44 8V-18Q-44 -32 -30 -32Z" fill="#9db3c8" opacity=".35" transform="translate(3 3)"/><path d="M-30 -32H30Q44 -32 44 -18V8Q44 22 30 22H-6L-24 38L-20 22H-30Q-44 22 -44 8V-18Q-44 -32 -30 -32Z" fill="#fff"/><circle cx="-16" cy="-5" r="5.5" fill="#8aa6e0"/><circle cx="0" cy="-5" r="5.5" fill="#8aa6e0"/><circle cx="16" cy="-5" r="5.5" fill="#8aa6e0"/></g>`,
  },
  '🗣️': {
    nume: 'vorbește',
    desen: (o) => {
      const h = haina(o);
      return `<g transform="translate(-6 0)"><path d="M-34 46Q-36 20 -12 18Q8 18 12 46Z" fill="${h}"/><rect x="-16" y="8" width="12" height="14" fill="${piele(o)}"/>${capProfil(-10, -8, 24, o, { gura: 'vorbeste' })}${linie('M26 -6Q31 2 26 10M34 -14Q43 2 34 18M42 -22Q55 2 42 26', '#e07a6a', 3.4)}</g>`;
    },
  },
  '💭': {
    nume: 'gând',
    desen: () => {
      const nor = (dx, dy, c, op = 1) => `<g transform="translate(${dx} ${dy})" fill="${c}" opacity="${op}"><circle cx="-22" cy="-6" r="16"/><circle cx="-4" cy="-18" r="18"/><circle cx="18" cy="-12" r="16"/><circle cx="26" cy="4" r="13"/><circle cx="4" cy="6" r="16"/><circle cx="-18" cy="8" r="13"/><circle cx="-30" cy="40" r="4.5"/><circle cx="-20" cy="28" r="7"/></g>`;
      return `<g>${nor(3, 3, '#9db3c8', 0.35)}${nor(0, 0, '#fff')}</g>`;
    },
  },
  '🗯️': {
    nume: 'strigăt',
    desen: () => {
      const n = 12;
      let d = '';
      for (let i = 0; i < n * 2; i++) {
        const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? 31 : 42;
        d += `${i ? 'L' : 'M'}${f(r * Math.cos(a))} ${f(r * Math.sin(a) * 0.86)}`;
      }
      const forma = `<path d="${d}Z" stroke-linejoin="round" stroke-width="7"`;
      return `<g>${forma} fill="#9db3c8" stroke="#9db3c8" opacity=".35" transform="translate(3 3)"/>${forma} fill="#fff" stroke="#fff"/><rect x="-5" y="-24" width="10" height="30" rx="5" fill="#e07a6a"/><circle cx="0" cy="17" r="5.5" fill="#e07a6a"/></g>`;
    },
  },
};

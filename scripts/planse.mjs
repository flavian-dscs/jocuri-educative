// Generează planșele de colorat ale Atelierului de pictură din desenele Twemoji (CC-BY 4.0).
// Fiecare formă colorată din emoji devine o zonă de pictat; formele foarte mici sau subțiri
// (ochi, mustăți, sclipiri) rămân desenate gata („fix”), ca să nu chinuim copiii cu ele.
//
// Folosire (o singură dată, într-un dosar temporar):
//   mkdir /tmp/planse && cd /tmp/planse && npm i @twemoji/svg@15 svgpath svgson
//   PLANSE_MODULE=/tmp/planse node scripts/planse.mjs
// Rezultatul: public/games/shared/planse/index.json + câte un fișier pe categorie.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { CATEGORII, PLANSE } from './planse-lista.mjs';

const MOD = process.env.PLANSE_MODULE;
if (!MOD) throw new Error('Setează PLANSE_MODULE (dosarul cu @twemoji/svg, svgpath și svgson).');
const req = createRequire(path.join(MOD, 'x.js'));
const svgpath = req('svgpath');
const { parseSync } = req('svgson');
const DOSAR_SVG = path.join(MOD, 'node_modules/@twemoji/svg');
const IESIRE = path.resolve('public/games/shared/planse');

const L = 400; // foaia Acuarelei
const SCARA = (L * 0.86) / 36;
const DEPL = (L - 36 * SCARA) / 2;

/** Codul fișierului Twemoji pentru un emoji (fără FE0F, ca în Twemoji). */
function cod(e) {
  const cps = [...e].map((c) => c.codePointAt(0));
  const fara = cps.filter((c) => c !== 0xfe0f);
  const nume = (l) => l.map((c) => c.toString(16)).join('-');
  for (const v of [nume(fara), nume(cps)]) if (fs.existsSync(path.join(DOSAR_SVG, v + '.svg'))) return v;
  return null;
}

const nr = (v, d = 0) => (v == null ? d : parseFloat(v));
function caleDin(el) {
  const a = el.attributes;
  switch (el.name) {
    case 'path': return a.d;
    case 'circle': {
      const cx = nr(a.cx), cy = nr(a.cy), r = nr(a.r);
      return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    }
    case 'ellipse': {
      const cx = nr(a.cx), cy = nr(a.cy), rx = nr(a.rx), ry = nr(a.ry);
      return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
    }
    case 'rect': {
      const x = nr(a.x), y = nr(a.y), w = nr(a.width), h = nr(a.height);
      const rx = Math.min(nr(a.rx, nr(a.ry)), w / 2), ry = Math.min(nr(a.ry, rx), h / 2);
      if (!rx) return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
      return `M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z`;
    }
    case 'polygon':
    case 'polyline': {
      const p = a.points.trim().split(/[\s,]+/).map(Number);
      let d = `M${p[0]} ${p[1]}`;
      for (let i = 2; i < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`;
      return d + (el.name === 'polygon' ? 'Z' : '');
    }
  }
  return null;
}

/** Aria (aproximativă) și perimetrul unei căi, în unitățile foii. */
function masura(d) {
  const sub = [];
  let cur = null, x = 0, y = 0;
  const pune = (px, py) => cur.push([px, py]);
  svgpath(d).abs().unarc().unshort().iterate((s) => {
    const [c] = s;
    if (c === 'M') { cur = []; sub.push(cur); x = s[1]; y = s[2]; pune(x, y); return; }
    if (!cur) { cur = []; sub.push(cur); pune(x, y); }
    if (c === 'L') { x = s[1]; y = s[2]; pune(x, y); }
    else if (c === 'H') { x = s[1]; pune(x, y); }
    else if (c === 'V') { y = s[1]; pune(x, y); }
    else if (c === 'C' || c === 'Q') {
      const p0 = [x, y];
      const pts = c === 'C' ? [[s[1], s[2]], [s[3], s[4]], [s[5], s[6]]] : [[s[1], s[2]], [s[3], s[4]]];
      for (let k = 1; k <= 10; k++) {
        const t = k / 10, u = 1 - t;
        let px, py;
        if (c === 'C') {
          px = u * u * u * p0[0] + 3 * u * u * t * pts[0][0] + 3 * u * t * t * pts[1][0] + t * t * t * pts[2][0];
          py = u * u * u * p0[1] + 3 * u * u * t * pts[0][1] + 3 * u * t * t * pts[1][1] + t * t * t * pts[2][1];
        } else {
          px = u * u * p0[0] + 2 * u * t * pts[0][0] + t * t * pts[1][0];
          py = u * u * p0[1] + 2 * u * t * pts[0][1] + t * t * pts[1][1];
        }
        pune(px, py);
      }
      x = pts.at(-1)[0]; y = pts.at(-1)[1];
    } else if (c === 'Z') { if (cur.length) { x = cur[0][0]; y = cur[0][1]; } cur = null; }
  });
  let arie = 0, perim = 0;
  for (const p of sub) {
    let a = 0;
    for (let i = 0; i < p.length; i++) {
      const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length];
      a += x1 * y2 - x2 * y1;
      perim += Math.hypot(x2 - x1, y2 - y1);
    }
    arie += Math.abs(a) / 2;
  }
  return { arie, perim };
}

function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const NUME_CULORI = [
  ['roșie', '#dd2e44'], ['portocalie', '#f4900c'], ['galbenă', '#ffcc4d'], ['verde', '#77b255'], ['albastră', '#55acee'],
  ['bleu', '#bbddf5'], ['mov', '#aa8ed6'], ['roz', '#f4abba'], ['maro', '#a0522d'], ['bej', '#f7dece'],
  ['gri', '#99aab5'], ['albă', '#f5f8fa'], ['neagră', '#292f33'], ['aurie', '#e2a610'],
];
function numeCuloare(hex) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  let best = null, dist = Infinity;
  for (const [nume, h] of NUME_CULORI) {
    const m = parseInt(h.slice(1), 16);
    const d = (c[0] - ((m >> 16) & 255)) ** 2 + (c[1] - ((m >> 8) & 255)) ** 2 + (c[2] - (m & 255)) ** 2;
    if (d < dist) (dist = d), (best = nume);
  }
  return best;
}
function normCuloare(f) {
  if (!f) return '#000000';
  f = f.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(f)) f = '#' + [...f.slice(1)].map((c) => c + c).join('');
  if (/^#[0-9a-f]{6}$/.test(f)) return f;
  const NUMITE = { black: '#000000', white: '#ffffff', red: '#ff0000' };
  return NUMITE[f] || null;
}

function planșa(id, nume, icon, svg) {
  if (/gradient|clipPath|<mask|opacity|<use|<image|<text/i.test(svg)) return { motiv: 'efecte' };
  const radacina = parseSync(svg);
  const piese = [];
  const umbla = (el, fillMostenit, transf) => {
    const a = el.attributes || {};
    const fill = a.fill ?? fillMostenit;
    const t = (transf + ' ' + (a.transform || '')).trim();
    if (el.name === 'g' || el.name === 'svg') {
      for (const c of el.children || []) umbla(c, fill, t);
      return;
    }
    const d = caleDin(el);
    if (!d || fill === 'none') return;
    const culoare = normCuloare(fill);
    if (!culoare) return;
    const cale = svgpath(d).transform(`translate(${DEPL} ${DEPL}) scale(${SCARA}) ${t}`).round(1).toString();
    piese.push({ cale, culoare, regula: a['fill-rule'] === 'evenodd' ? 'evenodd' : undefined });
  };
  umbla(radacina, undefined, '');
  if (piese.some((p) => p.regula)) return { motiv: 'evenodd' };
  // ce se pictează și ce rămâne desenat
  for (const p of piese) {
    const { arie, perim } = masura(p.cale);
    const rotund = perim ? (4 * Math.PI * arie) / (perim * perim) : 0;
    p.arie = arie;
    p.fix = arie < 160 || (rotund < 0.12 && arie < 2600) || (lum(p.culoare) < 0.18 && arie < 1800);
  }
  const deP = piese.filter((p) => !p.fix);
  if (deP.length < 2) return { motiv: 'prea puține zone' };
  if (deP.length > 30) return { motiv: 'prea multe zone' };
  if (!deP.some((p) => p.arie > 4000)) return { motiv: 'zone prea mici' };
  const numarate = {};
  return {
    desen: {
      id, nume, icon,
      piese: piese.map((p) => {
        if (p.fix) return ['', p.cale, p.culoare, 1];
        const c = numeCuloare(p.culoare);
        numarate[c] = (numarate[c] || 0) + 1;
        return [`partea ${c}${numarate[c] > 1 ? ' ' + numarate[c] : ''}`, p.cale, p.culoare];
      }),
    },
  };
}

fs.mkdirSync(IESIRE, { recursive: true });
const pe = Object.fromEntries(CATEGORII.map((c) => [c.id, []]));
const respinse = [];
const vazute = new Set();
for (const [emoji, nume, cat] of PLANSE) {
  const c = cod(emoji);
  if (!c) { respinse.push([emoji, nume, 'lipsește']); continue; }
  if (vazute.has(c)) { respinse.push([emoji, nume, 'dublură']); continue; }
  vazute.add(c);
  const r = planșa('e' + c, nume, emoji, fs.readFileSync(path.join(DOSAR_SVG, c + '.svg'), 'utf8'));
  if (!r.desen) { respinse.push([emoji, nume, r.motiv]); continue; }
  pe[cat].push(r.desen);
}
const index = {
  credit: 'Desenele planșelor: Twemoji (© Twitter, Inc. și alții), licență CC-BY 4.0',
  categorii: CATEGORII.map((c) => ({ ...c, planse: pe[c.id].map((d) => ({ id: d.id, nume: d.nume, icon: d.icon, zone: d.piese.filter((p) => !p[3]).length })) })),
};
for (const c of CATEGORII) fs.writeFileSync(path.join(IESIRE, c.id + '.json'), JSON.stringify(pe[c.id]));
fs.writeFileSync(path.join(IESIRE, 'index.json'), JSON.stringify(index));
const total = Object.values(pe).reduce((s, l) => s + l.length, 0);
console.log(`Planșe: ${total}. Respinse: ${respinse.length}`);
for (const r of respinse) console.log('  ', r.join(' · '));

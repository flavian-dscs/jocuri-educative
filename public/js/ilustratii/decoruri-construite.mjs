// 🏠 Decorurile construite de om (camere, case, sat, oraș, castel, gară, far, parc) și locurile-adăpost
// (vizuina, scorbura, peștera). Fiecare decor e pagina întreagă (400 × 300), în noapte, seară și zi.
// Contractul: desen(o) → { spate, rama, fata, sol, cer }. Personajele, lucrurile și ce e pe cer le pune compunerea.
import { uid } from './baza.mjs';
import { brad } from './desen.mjs';

// ---------------------------------------------------------------- ajutoare
const r = (n) => Math.round(n * 10) / 10;
const hex = (c) => (c.length === 4 ? [1, 2, 3].map((i) => parseInt(c[i] + c[i], 16)) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
/** Amestecă două culori (t = 0 → a, t = 1 → b). */
const mix = (a, b, t) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const rnd = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const momentul = (o) => (o.timp === 'zi' || o.timp === 'seara' ? o.timp : 'noapte');
const variant = (o) => Math.abs(o.v | 0);
/** Tenta momentului pentru lucrurile de afară: noaptea albastră, seara violet-caldă, ziua neschimbată. */
const TINTA = { noapte: ['#162452', 0.6], seara: ['#5e3a6e', 0.3], zi: ['#ffffff', 0] };
const tinta = (timp) => (c, f = 1) => {
  const [b, t] = TINTA[timp];
  return t ? mix(c, b, Math.min(1, t * f)) : c;
};

const CER = {
  noapte: [['0', '#0b1534'], ['1', '#2b3f78']],
  seara: [['0', '#2f3272'], ['.5', '#94558a'], ['1', '#f3a35f']],
  zi: [['0', '#6cb3e8'], ['1', '#d4f0fb']],
};
const grad = (id, stops, vert = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vert ? 0 : 1}" y2="${vert ? 1 : 0}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const halouDef = (id, c = '#ffd98a', a = 0.7) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset=".45" stop-color="${c}" stop-opacity="${r(a * 0.35)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;

/** Stele mici și dese (trei mărimi), într-un dreptunghi. */
function stele(x, y, w, h, n, seed = 0) {
  const p = ['', '', ''];
  for (let i = 0; i < n; i++) {
    const sx = r(x + rnd(i, seed) * w);
    const sy = r(y + rnd(i + 0.5, seed + 7) * h);
    p[i % 3] += `M${sx} ${sy}h0`;
  }
  return p.map((d, k) => (d ? `<path d="${d}" stroke="#e6ecff" stroke-width="${r(1.2 + k * 0.6)}" stroke-linecap="round" opacity="${r(0.4 + k * 0.15)}"/>` : '')).join('');
}
/** Cerul (degradeul momentului) și, noaptea, stelele mici. */
function cer(timp, x, y, w, h, { n = 60, seed = 0, inalt = 0.8 } = {}) {
  const g = uid('dc');
  let s = `<defs>${grad(g, CER[timp])}</defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`;
  if (timp === 'noapte') s += stele(x, y, w, h * inalt, n, seed);
  if (timp === 'seara') s += stele(x, y, w, h * 0.3, Math.round(n / 5), seed);
  return s;
}
/** O fereastră văzută de afară: luminată noaptea, cu reflex ziua. */
function geam(x, y, w, h, timp, { aprins = true, rama = '#5b3a23', cruce = true, rx = 2 } = {}) {
  const c = timp === 'zi' ? '#bfe3f4' : aprins ? (timp === 'noapte' ? '#ffd98a' : '#ffcf7a') : (timp === 'noapte' ? '#2b3a6b' : '#8b7aa6');
  let s = '';
  if (aprins && timp === 'noapte') s += `<rect x="${r(x - 3)}" y="${r(y - 3)}" width="${r(w + 6)}" height="${r(h + 6)}" rx="4" fill="#ffd98a" opacity=".22"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"${aprins && timp !== 'zi' ? ' class="il-licar"' : ''}/>`;
  if (timp === 'zi') s += `<path d="M${r(x + w * 0.2)} ${r(y + h - 2)} L${r(x + w * 0.75)} ${r(y + 2)}" stroke="#fff" stroke-width="${r(Math.max(1.5, w / 6))}" opacity=".5"/>`;
  if (cruce) s += `<path d="M${r(x + w / 2)} ${y}v${h}M${x} ${r(y + h / 2)}h${w}" stroke="${rama}" stroke-width="${r(Math.max(1.2, w / 12))}"/>`;
  return s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${rama}" stroke-width="${r(Math.max(1.4, w / 10))}"/>`;
}
/** Un felinar de stradă; noaptea și seara are halou și lumină pe jos. */
function felinar(x, y, h, timp, gl, { culoare = '#2f3650' } = {}) {
  const c = timp === 'zi' ? '#4a5470' : culoare;
  const lum = timp === 'zi' ? '#e9eef3' : '#ffe7a6';
  let s = '';
  if (timp !== 'zi') s += `<ellipse cx="${x}" cy="${y + 2}" rx="34" ry="6" fill="#ffd98a" opacity="${timp === 'noapte' ? 0.22 : 0.12}"/>`;
  s += `<rect x="${x - 2}" y="${y - h}" width="4" height="${h}" fill="${c}"/><rect x="${x - 5}" y="${y - 6}" width="10" height="6" rx="2" fill="${c}"/>`;
  s += `<path d="M${x - 7} ${y - h} h14 l-3 -16 h-8z" fill="${lum}"${timp !== 'zi' ? ' class="il-licar"' : ''}/><path d="M${x - 9} ${y - h - 16} h18 l-9 -7z" fill="${c}"/><rect x="${x - 8}" y="${y - h}" width="16" height="3" rx="1" fill="${c}"/>`;
  if (timp !== 'zi') s += `<circle class="il-licar" cx="${x}" cy="${y - h - 8}" r="${timp === 'noapte' ? 30 : 20}" fill="url(#${gl})"/>`;
  return s;
}
/** Un copac rotund, cu coroana din trei bucle, care se leagănă. */
function copac(x, y, s, t, { frunze = '#5f9e4f', d = 0, fructe = '' } = {}) {
  const fr = t(frunze), um = t(mix(frunze, '#173828', 0.35)), tr = t('#6b4226');
  const fx = fructe ? [[-24, -64], [14, -96], [26, -70], [-6, -80], [-30, -86]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.6" fill="${t(fructe)}"/>`).join('') : '';
  return `<g class="il-leagana" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})">
<path d="M-7 0 L-4 -50 L4 -50 L7 0Z" fill="${tr}"/><path d="M-1 -48 L-14 -64 M2 -50 L14 -66" stroke="${tr}" stroke-width="4" stroke-linecap="round"/>
<circle cx="-24" cy="-70" r="24" fill="${fr}"/><circle cx="24" cy="-72" r="24" fill="${fr}"/><circle cx="0" cy="-94" r="30" fill="${fr}"/>
<path d="M-46 -64 Q-24 -40 0 -52 Q24 -38 47 -66 Q44 -46 24 -48 Q0 -38 -24 -46 Q-42 -46 -46 -64Z" fill="${um}" opacity=".6"/>
<circle cx="-10" cy="-106" r="9" fill="#fff" opacity=".12"/>${fx}</g></g>`;
}
/** O frunză mică (pentru culcușuri). */
const frunza = (x, y, a, c, s = 1) => `<path d="M0 -7Q6 0 0 7Q-6 0 0 -7Z" transform="translate(${r(x)} ${r(y)}) rotate(${a}) scale(${s})" fill="${c}"/>`;
/** Lumina caldă a unei lămpi (halou mare) în interior. */
const lumina = (x, y, rad, gl) => `<g class="il-licar"><circle cx="${x}" cy="${y}" r="${rad}" fill="url(#${gl})"/></g>`;
/** Umbrirea camerei după moment (noaptea albastră, seara caldă). */
function umbrire(timp, noapte = 0.32) {
  if (timp === 'noapte') return `<rect width="400" height="300" fill="#121a40" opacity="${noapte}"/>`;
  if (timp === 'seara') return `<rect width="400" height="300" fill="#7a3b52" opacity=".13"/>`;
  return '';
}
/** Dealurile din depărtare, după moment. */
const DEALURI = { noapte: ['#2a3f74', '#1f3363', '#182a52'], seara: ['#9a6a92', '#7a5584', '#5d4673'], zi: ['#b4dba4', '#97ca86', '#7fba6c'] };

/** Ce se vede pe geam din casă: cerul și, jos, dealul cu brazi sau acoperișurile vecinilor. */
function afara(timp, f, v, fel = v % 2) {
  const t = tinta(timp);
  const b = f.y + f.h;
  const k = uid('dk');
  let s = `<clipPath id="${k}"><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}"/></clipPath><g clip-path="url(#${k})">` + cer(timp, f.x, f.y, f.w, f.h, { n: Math.round(f.w / 3), seed: v });
  s += `<path d="M${f.x} ${r(b - f.h * 0.22)} Q${r(f.x + f.w * 0.35)} ${r(b - f.h * 0.34)} ${r(f.x + f.w * 0.7)} ${r(b - f.h * 0.24)} T${f.x + f.w} ${r(b - f.h * 0.28)} V${b} H${f.x}Z" fill="${DEALURI[timp][0]}"/>`;
  if (fel === 0) {
    const k = f.w / 124;
    [[0.1, 0.3], [0.24, 0.38], [0.5, 0.26], [0.68, 0.34], [0.9, 0.42]].forEach(([a, sc]) => {
      s += brad(r(f.x + f.w * a), r(b - 3), r(sc * k), { culoare: t('#2c614b'), umbra: t('#1f4a3a') });
    });
  } else {
    [[0.1, 26, '#e8d2b0', '#b5584a'], [0.42, 30, '#f1e3c4', '#8a5a44'], [0.74, 24, '#dcc7a8', '#b5584a']].forEach(([a, w, zid, acop], i) => {
      const x = r(f.x + f.w * a), hh = 18 + (i % 2) * 6, y = b - hh;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${t(zid)}"/><path d="M${r(x - 4)} ${y} L${r(x + w / 2)} ${y - 13} L${r(x + w + 4)} ${y}Z" fill="${t(acop)}"/>`;
      s += geam(r(x + w / 2 - 5), y + 5, 10, 8, timp, { aprins: i !== 1, rama: t('#6b4a3a'), cruce: false, rx: 1 });
    });
  }
  return s + '</g>';
}
/** Rama ferestrei de cameră, cu pervaz și perdele (stă peste lună și stele). */
function ramaFereastra(f, timp, { lemn = '#4a2c17', perdea = '#6a8fc9', rx = 10 } = {}) {
  const pd = timp === 'noapte' ? mix(perdea, '#121a40', 0.28) : timp === 'seara' ? mix(perdea, '#b25a4a', 0.12) : perdea;
  const pu = mix(pd, '#000', 0.18);
  const L = timp === 'noapte' ? mix(lemn, '#121a40', 0.2) : lemn;
  const { x, y, w, h } = f;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${L}" stroke-width="9"/>
<path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${L}" stroke-width="6"/>
<rect x="${x - 10}" y="${y + h + 2}" width="${w + 20}" height="9" rx="3" fill="${L}"/>
<path d="M${x - 18} ${y - 10} Q${x + 10} ${y + h / 2} ${x - 4} ${y + h + 10} L${x - 24} ${y + h + 10}Z" fill="${pd}"/><path d="M${x - 14} ${y - 8} Q${x + 2} ${y + h / 2} ${x - 8} ${y + h + 10}" stroke="${pu}" stroke-width="3" fill="none"/>
<path d="M${x + w + 18} ${y - 10} Q${x + w - 10} ${y + h / 2} ${x + w + 4} ${y + h + 10} L${x + w + 24} ${y + h + 10}Z" fill="${pd}"/><path d="M${x + w + 14} ${y - 8} Q${x + w - 2} ${y + h / 2} ${x + w + 8} ${y + h + 10}" stroke="${pu}" stroke-width="3" fill="none"/>
<rect x="${x - 28}" y="${y - 14}" width="${w + 56}" height="6" rx="3" fill="#3a2212"/><circle cx="${x - 28}" cy="${y - 11}" r="4.5" fill="#3a2212"/><circle cx="${x + w + 28}" cy="${y - 11}" r="4.5" fill="#3a2212"/>`;
}
/** Pata de lumină de la fereastră, pe podea. */
function pataLumina(timp, x1, x2, y, dx = -70) {
  const c = timp === 'noapte' ? ['#cfe0ff', 0.07] : timp === 'seara' ? ['#ffb36b', 0.2] : ['#fff6d8', 0.26];
  return `<path d="M${x1} ${y} H${x2} L${x2 + dx + 10} 300 H${x1 + dx - 10}Z" fill="${c[0]}" opacity="${c[1]}"/>`;
}
/** Podeaua de scânduri, cu liniile spre adânc. */
function podea(y, c = '#6b4428', linie = '#55341d') {
  let p = '';
  for (let i = -1; i < 9; i++) {
    const x0 = i * 50 + 10;
    p += `M${x0} ${y}L${r(x0 + (x0 - 200) * 0.45)} 300`;
  }
  return `<rect y="${y}" width="400" height="${300 - y}" fill="${c}"/><path d="${p}M0 ${y + 22}H400" stroke="${linie}" stroke-width="2" fill="none"/><rect y="${y - 4}" width="400" height="6" fill="${mix(c, '#2a1a10', 0.35)}"/><rect y="${y - 4}" width="400" height="1.5" fill="#fff" opacity=".12"/>`;
}

// ---------------------------------------------------------------- 1. dormitorul copilului
const RAFT = {
  carti: (x) => `<rect x="${x}" y="-24" width="9" height="24" fill="#7fb38f"/><rect x="${x + 10}" y="-28" width="8" height="28" fill="#8aa6e0"/><rect x="${x + 19}" y="-21" width="10" height="21" fill="#e07a6a"/><rect x="${x + 31}" y="-22" width="7" height="22" fill="#f2c46d" transform="rotate(14 ${x + 31} 0)"/>`,
  planta: (x) => `<path d="M${x + 8} -14 q-12 -10 -8 -24 q8 8 8 24 q2 -18 12 -22 q2 14 -12 22" fill="#5d9e4e"/><path d="M${x} -14 h16 l-2 14 h-12z" fill="#d9794f"/><rect x="${x - 1}" y="-16" width="18" height="4" rx="1" fill="#c4623f"/>`,
  minge: (x) => `<circle cx="${x + 9}" cy="-9" r="9" fill="#e07a6a"/><path d="M${x} -9 q9 -6 18 0" stroke="#fff4d6" stroke-width="3" fill="none"/><path d="M${x + 9} -18 q-5 9 0 18" stroke="#f2c46d" stroke-width="3" fill="none"/>`,
  borcan: (x, timp) => `<rect x="${x}" y="-24" width="18" height="24" rx="5" fill="#cfe6f2" opacity=".55"/><rect x="${x + 2}" y="-28" width="14" height="5" rx="1" fill="#c48a56"/>${[[5, -8], [12, -14], [7, -18], [13, -6]].map(([a, b]) => `<circle class="il-clipeste" style="animation-delay:${a / 5}s" cx="${x + a}" cy="${b}" r="1.8" fill="#ffe98a"/>`).join('')}${timp === 'zi' ? '' : `<circle cx="${x + 9}" cy="-12" r="16" fill="#ffe98a" opacity=".16"/>`}`,
  barcuta: (x) => `<path d="M${x} -8 h28 l-5 8 h-18z" fill="#e07a6a"/><path d="M${x + 14} -8 v-24 l11 20z" fill="#fff4e6"/><path d="M${x + 13} -8 v-20 l-9 18z" fill="#8aa6e0"/>`,
};
const SETURI = [['carti', 'planta'], ['minge', 'carti', 'borcan'], ['barcuta', 'carti'], ['planta', 'borcan', 'minge'], ['carti', 'barcuta', 'borcan']];
const DESENE = [
  (x, y) => `<rect x="${x}" y="${y}" width="40" height="30" fill="#bfe3f4"/><path d="M${x} ${y + 30} q12 -16 22 -8 q8 -10 18 0 v8z" fill="#7fb38f"/><circle cx="${x + 31}" cy="${y + 9}" r="5" fill="#f2c46d"/>`,
  (x, y) => `<rect x="${x}" y="${y}" width="40" height="30" fill="#fdf6e8"/>${['#e07a6a', '#f2c46d', '#7fb38f', '#8aa6e0'].map((c, i) => `<path d="M${x + 6 + i * 3} ${y + 26} a${14 - i * 3} ${14 - i * 3} 0 0 1 ${28 - i * 6} 0" stroke="${c}" stroke-width="3" fill="none"/>`).join('')}`,
  (x, y) => `<rect x="${x}" y="${y}" width="40" height="30" fill="#fdf6e8"/><rect x="${x + 11}" y="${y + 14}" width="18" height="14" fill="#e07a6a"/><path d="M${x + 8} ${y + 15} l12 -10 l12 10z" fill="#8a5a44"/><rect x="${x + 17}" y="${y + 20}" width="6" height="8" fill="#7c4e2b"/>`,
  (x, y) => `<rect x="${x}" y="${y}" width="40" height="30" fill="#cfe6f2"/><path d="M${x} ${y + 24} q5 -4 10 0 t10 0 t10 0 t10 0 v6 h-40z" fill="#6f9fc8"/><path d="M${x + 12} ${y + 20} h16 l-3 4 h-10z" fill="#e07a6a"/><path d="M${x + 20} ${y + 20} v-12 l6 10z" fill="#fff"/>`,
];

function dormitor(o = {}) {
  const timp = momentul(o), v = variant(o);
  const fel = v % 3; // 0 lemn, 1 tapet cu buline, 2 albastru pal
  const f = { x: 226, y: 36, w: 122, h: 108 };
  const id = uid('dd');
  const gl = id + 'g';
  let s = `<defs>${halouDef(gl, '#ffcf7a', timp === 'noapte' ? 0.55 : 0.35)}</defs>`;
  if (fel === 0) {
    s += '<rect width="400" height="234" fill="#5f3a20"/>';
    for (let i = 0; i < 13; i++) s += `<rect y="${i * 18}" width="400" height="17" fill="${i % 2 ? '#7a4b2a' : '#86532f'}"/><circle cx="${(i * 71 + 30) % 400}" cy="${i * 18 + 8}" r="2.4" fill="#5f3a20" opacity=".6"/>`;
  } else {
    const baza = fel === 1 ? '#efcfbb' : '#b7cfe5';
    const model = fel === 1
      ? '<circle cx="7" cy="7" r="3.4" fill="#f9e6d8"/><circle cx="21" cy="21" r="3.4" fill="#e3ab98"/>'
      : '<rect width="9" height="28" fill="#c5d9ec"/><path d="M20 9l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="#e6eff8"/>';
    s += `<defs><pattern id="${id}p" width="28" height="28" patternUnits="userSpaceOnUse">${model}</pattern></defs><rect width="400" height="234" fill="${baza}"/><rect width="400" height="168" fill="url(#${id}p)"/>`;
    let pan = '';
    for (let x = 14; x < 400; x += 52) pan += `<rect x="${x}" y="180" width="38" height="44" rx="3"/>`;
    s += `<rect y="168" width="400" height="66" fill="${fel === 1 ? '#f4e8d8' : '#eef0ea'}"/><g fill="none" stroke="#000" opacity=".08" stroke-width="2">${pan}</g><rect y="163" width="400" height="7" rx="2" fill="${fel === 1 ? '#c99572' : '#87a3c2'}"/>`;
  }
  // tablou desenat de copil
  s += `<g><rect x="50" y="10" width="48" height="38" rx="2" fill="${fel === 0 ? '#4a2c17' : '#c48a56'}"/>${DESENE[(v >> 1) % 4](54, 14)}</g>`;
  // raftul cu lucruri
  s += `<rect x="20" y="88" width="126" height="7" rx="2" fill="#4a2c17"/><path d="M34 95 l6 10 h4 l-4 -10z M124 95 l-6 10 h-4 l4 -10z" fill="#4a2c17"/>`;
  const set = SETURI[(v >> 1) % SETURI.length];
  set.forEach((k, i) => { s += `<g transform="translate(${26 + i * (set.length > 2 ? 30 : 44)} 88)">${RAFT[k](0, timp)}</g>`; });
  // podeaua, covorul, cufărul cu jucării
  s += podea(234);
  const cov = [['#b5584a', '#f2c46d'], ['#6f9fc8', '#f4efe6'], ['#7fb38f', '#f6dd9a'], ['#c97aa8', '#fff3e0']][(v >> 2) % 4];
  s += `<ellipse cx="196" cy="268" rx="134" ry="22" fill="${cov[0]}"/><ellipse cx="196" cy="268" rx="110" ry="15" fill="none" stroke="${cov[1]}" stroke-width="3" stroke-dasharray="7 5"/>`;
  s += `<g><rect x="350" y="200" width="56" height="34" rx="4" fill="#c48a56"/><rect x="350" y="200" width="56" height="7" fill="#a36a3d"/><circle cx="364" cy="198" r="8" fill="#8aa6e0"/><rect x="374" y="188" width="12" height="12" rx="2" fill="#f2c46d" transform="rotate(12 380 194)"/><rect x="352" y="214" width="52" height="4" fill="#a36a3d" opacity=".6"/></g>`;
  // ghirlanda de luminițe (la camerele cu tapet)
  let ghir = '';
  if (fel !== 0) {
    ghir = `<path d="M0 6 Q50 30 100 10 Q150 32 200 8" stroke="#5b4a3a" stroke-width="1.4" fill="none"/>`;
    const bec = ['#f2c46d', '#e07a6a', '#7fb38f', '#8aa6e0', '#d99ac2'];
    [[12, 12], [36, 19], [60, 20], [84, 14], [112, 15], [138, 21], [164, 18], [188, 11]].forEach(([x, y], i) => {
      ghir += `<g class="il-licar" style="animation-delay:${r(i * 0.3)}s">${timp !== 'zi' ? `<circle cx="${x}" cy="${y + 4}" r="6" fill="${bec[i % 5]}" opacity=".3"/>` : ''}<ellipse cx="${x}" cy="${y + 4}" rx="2.6" ry="3.6" fill="${bec[i % 5]}"/></g>`;
    });
  }
  // lumina: camera se umbrește, veioza luminează cald
  s += umbrire(timp, fel === 0 ? 0.2 : 0.34);
  if (timp !== 'zi') s += lumina(130, 64, timp === 'noapte' ? 200 : 150, gl);
  s += ghir;
  // veioza pe raft
  const ab = timp === 'zi' ? '#f2c46d' : '#ffe3a1';
  s += `<g transform="translate(130 88)"><ellipse cx="0" cy="-2" rx="9" ry="3" fill="#7c4e2b"/><rect x="-1.5" y="-20" width="3" height="18" fill="#7c4e2b"/><path d="M-15 -18 L15 -18 L9 -38 L-9 -38Z" fill="${ab}"${timp !== 'zi' ? ' class="il-licar"' : ''}/><path d="M-15 -18 L15 -18" stroke="#e0a64a" stroke-width="2"/>${timp !== 'zi' ? '<path d="M-15 -18 L15 -18 L26 6 L-26 6Z" fill="#ffe3a1" opacity=".18"/>' : ''}</g>`;
  // geamul (cerul) și lumina de la el
  s += afara(timp, f, v);
  s += pataLumina(timp, f.x, f.x + f.w, 234);
  const perdea = ['#6a8fc9', '#7fb38f', '#e8a35f'][fel];
  const rama = ramaFereastra(f, timp, { perdea });
  // franjurii covorului, peste personaje (foarte jos)
  let fata = '';
  for (let x = 120; x <= 272; x += 8) fata += `M${x} ${r(288.5 - Math.abs(x - 196) * 0.06)}v5`;
  fata = `<path d="${fata}" stroke="${mix(cov[0], '#000', timp === 'noapte' ? 0.35 : 0.1)}" stroke-width="2" stroke-linecap="round"/>`;
  return { spate: s, rama, fata, sol: 252, cer: { x: f.x, y: f.y, w: f.w, h: f.h } };
}

// ---------------------------------------------------------------- 2. casa bunicilor (bucătăria)
function casa(o = {}) {
  const timp = momentul(o), v = variant(o);
  const f = { x: 258, y: 46, w: 90, h: 92 };
  const id = uid('dk');
  const gl = id + 'g', gf = id + 'f';
  let s = `<defs>${halouDef(gl, '#ffcf7a', timp === 'noapte' ? 0.55 : 0.35)}${halouDef(gf, '#ff9a4a', 0.6)}
<pattern id="${id}t" width="20" height="18" patternUnits="userSpaceOnUse"><rect width="20" height="18" fill="#efe2c6"/><path d="M0 .5H20M.5 0V18" stroke="#cdb994" stroke-width="1.4"/><path d="M10 4l5 5-5 5-5-5z" fill="${['#5f9a8a', '#6f8fc8', '#c76a55'][v % 3]}"/><circle cx="10" cy="9" r="1.6" fill="#efe2c6"/></pattern>
<pattern id="${id}m" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#fbf6ee"/><rect width="7" height="7" fill="#d4534a"/><rect x="7" y="7" width="7" height="7" fill="#d4534a"/></pattern></defs>`;
  // pereții văruiți, brâul albastru, grinda
  s += `<rect width="400" height="234" fill="#f2e8d3"/><rect y="186" width="400" height="48" fill="#6f95c4"/><path d="M0 186 H400" stroke="#4f78b0" stroke-width="4"/><path d="M0 192 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5" stroke="#f2e8d3" stroke-width="1.6" fill="none" opacity=".8"/>`;
  s += `<rect width="400" height="14" fill="#6b4226"/><rect y="12" width="400" height="3" fill="#4a2c17"/>`;
  // blidarul cu farfurii pictate
  s += `<rect x="104" y="66" width="82" height="5" rx="1" fill="#7c4e2b"/>`;
  [[120, '#3d6fb0', '#c9463d'], [145, '#c9463d', '#3d8a6a'], [170, '#3d8a6a', '#3d6fb0']].forEach(([x, a, b]) => {
    s += `<circle cx="${x}" cy="52" r="12" fill="#f6ecd6"/><circle cx="${x}" cy="52" r="9" fill="none" stroke="${a}" stroke-width="2"/><circle cx="${x}" cy="52" r="4" fill="${b}"/>${[0, 72, 144, 216, 288].map((g) => `<circle cx="${r(x + Math.cos(g * Math.PI / 180) * 6.5)}" cy="${r(52 + Math.sin(g * Math.PI / 180) * 6.5)}" r="1.2" fill="${b}"/>`).join('')}`;
  });
  // mănunchiuri de buruieni uscate pe grindă
  s += `<path d="M232 14 v10" stroke="#7c4e2b" stroke-width="1.4"/><path d="M232 26 q-10 10 -12 26 M232 26 q-3 12 -2 30 M232 26 q4 12 8 28 M232 26 q10 8 12 22" stroke="#6f8a48" stroke-width="1.6" fill="none"/>${[[222, 44], [226, 52], [231, 48], [236, 54], [240, 46], [243, 40], [219, 36]].map(([x, y], i) => frunza(x, y, i * 40, i % 2 ? '#8aa05c' : '#a3b56a', 0.7)).join('')}<circle cx="226" cy="40" r="2" fill="#d99ac2"/><circle cx="238" cy="44" r="2" fill="#f2c46d"/><rect x="228" y="22" width="8" height="5" rx="1" fill="#c9463d"/>`;
  // soba de teracotă
  s += `<g><rect x="6" y="208" width="92" height="26" rx="3" fill="#b89f78"/><rect x="12" y="72" width="80" height="138" fill="url(#${id}t)"/><rect x="12" y="72" width="80" height="138" fill="none" stroke="#b89f78" stroke-width="3"/>
<path d="M6 72 h92 v-8 h-6 v-6 h-80 v6 h-6z" fill="#d9c7a3"/><rect x="18" y="46" width="68" height="12" fill="#efe2c6"/><rect x="14" y="40" width="76" height="7" rx="2" fill="#d9c7a3"/>
<rect x="30" y="158" width="44" height="34" rx="4" fill="#3a2f2a"/><rect x="35" y="163" width="34" height="24" rx="3" fill="${timp === 'zi' ? '#c4622f' : '#ff9a3c'}" class="il-licar"/><path d="M40 187 q4 -12 8 -4 q3 -10 6 -2 q4 -9 8 2" fill="#ffd36b"/><path d="M30 175 h44" stroke="#3a2f2a" stroke-width="3"/>
<path d="M12 120 h80" stroke="#b89f78" stroke-width="3"/></g>`;
  // masa cu față de masă și ulciorul
  s += `<g><rect x="322" y="200" width="6" height="34" fill="#7c4e2b"/><rect x="392" y="200" width="6" height="34" fill="#7c4e2b"/><path d="M314 192 h92 v24 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3 l-6 -3 l-6 3z" fill="url(#${id}m)"/><rect x="314" y="190" width="92" height="4" fill="#fbf6ee"/>
<path d="M350 190 q-8 -2 -8 -14 q0 -10 6 -14 v-6 h12 v6 q6 4 6 14 q0 12 -8 14z" fill="#c4703f"/><path d="M366 168 q8 2 4 12" stroke="#c4703f" stroke-width="3" fill="none"/><path d="M344 174 h20" stroke="#f2e8d3" stroke-width="2" opacity=".7"/></g>`;
  // podeaua și preșul vărgat
  s += podea(234, '#8a5a36', '#6e4527');
  const dungi = ['#c9463d', '#f2c46d', '#3d8a6a', '#f6ecd6', '#3d6fb0', '#f6ecd6'];
  let pres = '';
  for (let i = 0; i < 22; i++) pres += `<rect x="${86 + i * 10}" y="250" width="10" height="34" fill="${dungi[(i + v) % 6]}"/>`;
  s += `<g opacity=".95">${pres}</g><rect x="86" y="250" width="220" height="34" fill="none" stroke="#000" opacity=".1" stroke-width="2"/>`;
  // lumina
  s += umbrire(timp, 0.42);
  if (timp !== 'zi') s += lumina(200, 52, timp === 'noapte' ? 210 : 150, gl) + `<g class="il-licar"><circle cx="52" cy="186" r="70" fill="url(#${gf})"/></g>`;
  // lampa atârnată
  s += `<path d="M200 15 v24" stroke="#3a2a1a" stroke-width="1.6"/><path d="M184 50 q16 -16 32 0z" fill="${timp === 'zi' ? '#3d8a6a' : '#4b9a78'}"/><ellipse cx="200" cy="51" rx="6" ry="4" fill="${timp === 'zi' ? '#f6ecd6' : '#fff1b8'}"/>`;
  s += afara(timp, f, v, 1 - (v % 2));
  s += pataLumina(timp, f.x, f.x + f.w, 234, -60);
  // rama: fereastra vopsită albastru, perdeaua cusută, mușcata
  const L = timp === 'noapte' ? '#3e5f8e' : '#4f78b0';
  const pz = timp === 'noapte' ? '#c9cbd6' : '#fbf6ee';
  let cus = '';
  for (let x = f.x - 8; x < f.x + f.w + 8; x += 8) cus += `M${x} ${f.y + 10} l4 4 l4 -4`;
  const rama = `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="none" stroke="${L}" stroke-width="8"/><path d="M${f.x + f.w / 2} ${f.y}V${f.y + f.h}M${f.x} ${f.y + f.h / 2}H${f.x + f.w}" stroke="${L}" stroke-width="5"/>
<rect x="${f.x - 10}" y="${f.y + f.h}" width="${f.w + 20}" height="8" rx="2" fill="${L}"/>
<path d="M${f.x - 10} ${f.y - 6} H${f.x + f.w + 10} V${f.y + 18} Q${f.x + f.w * 0.75} ${f.y + 26} ${f.x + f.w / 2} ${f.y + 18} Q${f.x + f.w * 0.25} ${f.y + 26} ${f.x - 10} ${f.y + 18}Z" fill="${pz}"/><path d="${cus}" stroke="#c9463d" stroke-width="1.6" fill="none"/>
<path d="M${f.x - 10} ${f.y + 16} Q${f.x + 4} ${f.y + 60} ${f.x - 2} ${f.y + f.h} H${f.x - 14}Z" fill="${pz}" opacity=".92"/><path d="M${f.x + f.w + 10} ${f.y + 16} Q${f.x + f.w - 4} ${f.y + 60} ${f.x + f.w + 2} ${f.y + f.h} H${f.x + f.w + 14}Z" fill="${pz}" opacity=".92"/>
<g transform="translate(${f.x + f.w - 18} ${f.y + f.h})"><path d="M-9 0 h18 l-2 -12 h-14z" fill="#c4623f"/><path d="M0 -12 q-10 -6 -12 -16 M0 -12 q8 -8 12 -14 M0 -12 v-16" stroke="#4f8a45" stroke-width="2" fill="none"/><circle cx="-12" cy="-29" r="5" fill="#e0453f"/><circle cx="12" cy="-27" r="5" fill="#e0453f"/><circle cx="0" cy="-31" r="5.5" fill="#f05a4f"/></g>`;
  let fata = '';
  for (let x = 88; x < 306; x += 6) fata += `M${x} 284v6`;
  fata = `<path d="${fata}" stroke="#e9dcc0" stroke-width="1.6" opacity="${timp === 'noapte' ? 0.6 : 0.9}"/>`;
  return { spate: s, rama, fata, sol: 254, cer: { x: f.x + 6, y: f.y + 26, w: f.w - 12, h: f.h - 30 } };
}

// ---------------------------------------------------------------- 3. vizuina (sub pământ)
function vizuina(o = {}) {
  const timp = momentul(o), v = variant(o);
  const gaura = v % 2 === 0;
  const id = uid('dv');
  const gl = id + 'g';
  const zi = timp === 'zi';
  let s = `<defs><radialGradient id="${id}c" cx=".5" cy=".55" r=".65"><stop offset="0" stop-color="${zi ? '#a8774c' : '#94653f'}"/><stop offset="1" stop-color="${zi ? '#6e4729' : '#5a3920'}"/></radialGradient>${halouDef(gl, '#ffd27a', timp === 'noapte' ? 0.6 : 0.4)}</defs>`;
  s += `<rect width="400" height="300" fill="#3a2416"/><path d="M0 300 V200 Q4 70 200 54 Q396 70 400 200 V300Z" fill="url(#${id}c)"/>`;
  // pietricele și straturi în pereți
  s += `<g fill="#5a3a22" opacity=".55"><ellipse cx="40" cy="150" rx="8" ry="5"/><ellipse cx="62" cy="186" rx="5" ry="3"/><ellipse cx="356" cy="140" rx="9" ry="5"/><ellipse cx="372" cy="180" rx="6" ry="4"/><ellipse cx="330" cy="112" rx="5" ry="3"/></g>
<path d="M14 120 Q60 112 90 124 M310 124 Q350 110 390 122" stroke="#4e321d" stroke-width="3" fill="none" opacity=".5"/>`;
  // tunelul de intrare (în stânga): la capăt se vede afară
  const iesire = timp === 'noapte' ? '#2a3a70' : timp === 'seara' ? '#e9a070' : '#d8eef7';
  s += `<path d="M14 236 V196 Q14 160 46 160 Q78 160 78 196 V236Z" fill="#2a1a0f"/><path d="M30 236 V206 Q30 184 46 184 Q62 184 62 206 V236Z" fill="${mix(iesire, '#2a1a0f', 0.45)}"/><path d="M38 236 V214 Q38 202 46 202 Q54 202 54 214 V236Z" fill="${iesire}" opacity=".9"/>`;
  // rădăcinile care atârnă din tavan
  s += `<g stroke="#4a2e1a" stroke-linecap="round" fill="none"><path d="M70 104 q6 22 -4 40 q-4 10 2 22" stroke-width="4"/><path d="M68 140 q-10 6 -12 16" stroke-width="2"/><path d="M128 72 q-4 20 6 34 q6 10 0 22" stroke-width="4"/><path d="M132 102 q10 2 14 12" stroke-width="2"/><path d="M178 58 q4 16 -2 30" stroke-width="3"/><path d="M236 58 q-6 18 4 34 q4 8 -2 14" stroke-width="4"/><path d="M238 90 q-10 4 -12 14" stroke-width="2"/><path d="M342 104 q-8 24 2 40" stroke-width="4"/><path d="M340 128 q10 4 12 16" stroke-width="2"/></g>`;
  // nișa cu ghinde și o ciupercă
  s += `<path d="M322 208 q0 -24 26 -24 q26 0 26 24z" fill="#4e321d"/><ellipse cx="338" cy="206" rx="6" ry="5" fill="#a8693a"/><path d="M332 203 q6 -6 12 0z" fill="#6b4226"/><ellipse cx="356" cy="206" rx="6" ry="5" fill="#b9783f"/><path d="M350 203 q6 -6 12 0z" fill="#6b4226"/><circle cx="347" cy="199" r="3" fill="#c9463d"/>`;
  s += `<path d="M300 238 v-10" stroke="#f1e3c8" stroke-width="5" stroke-linecap="round"/><path d="M290 230 q10 -16 20 0z" fill="#e07a6a"/><circle cx="296" cy="226" r="1.6" fill="#fff"/><circle cx="304" cy="225" r="1.4" fill="#fff"/>`;
  // podeaua
  s += `<path d="M0 240 Q200 226 400 240 V300 H0Z" fill="#5a3b23"/><path d="M0 240 Q200 226 400 240" stroke="#7a5233" stroke-width="3" fill="none"/>`;
  // culcușul de frunze (jos, plat, sub personaje)
  const fc = ['#d9772f', '#e8a23c', '#c4542f', '#b9873c', '#e0b24a'];
  s += `<ellipse cx="200" cy="256" rx="84" ry="13" fill="#8a5a2a"/>`;
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    s += frunza(200 + Math.cos(a) * (40 + (i % 3) * 20), 256 + Math.sin(a) * 8, (i * 47) % 180, fc[i % 5], 1.1);
  }
  for (let i = 0; i < 10; i++) s += frunza(146 + i * 12, 252 + (i % 3) * 3, (i * 67) % 180, fc[(i + 2) % 5], 1.2);
  // borcanul cu licurici, atârnat de o rădăcină
  s += `<path d="M96 72 q-2 18 2 34" stroke="#4a2e1a" stroke-width="2.4" fill="none"/>`;
  s += umbrire(timp, 0.3);
  if (!zi) s += lumina(98, 120, timp === 'noapte' ? 190 : 140, gl);
  s += `<g><rect x="88" y="106" width="20" height="24" rx="6" fill="#d8eef2" opacity=".5"/><rect x="90" y="102" width="16" height="5" rx="1" fill="#a36a3d"/>${[[94, 114], [102, 120], [97, 124], [103, 111]].map(([x, y], i) => `<circle class="il-clipeste" style="animation-delay:${r(i * 0.7)}s" cx="${x}" cy="${y}" r="2" fill="#fff0a0"/>`).join('')}</g>`;
  const H = { x: 300, y: 64, rx: 36, ry: 28 };
  let rama = `${gaura ? `<mask id="${id}m"><rect width="400" height="300" fill="#fff"/><ellipse cx="${H.x}" cy="${H.y}" rx="${H.rx}" ry="${H.ry}" fill="#000"/></mask>` : ''}<path d="M0 0 H400 V200 Q396 70 200 54 Q4 70 0 200Z" fill="#3a2416"${gaura ? ` mask="url(#${id}m)"` : ''}/>
<path d="M0 200 Q4 70 200 54 Q396 70 400 200" stroke="#2a1a0f" stroke-width="6" fill="none" opacity=".6"${gaura ? ` mask="url(#${id}m)"` : ''}/>
<g fill="#4e321d"><ellipse cx="60" cy="40" rx="10" ry="6"/><ellipse cx="150" cy="22" rx="7" ry="4"/><ellipse cx="380" cy="60" rx="8" ry="5"/><ellipse cx="24" cy="96" rx="6" ry="4"/></g>`;
  let cerD = null;
  if (gaura) {
    cerD = { x: H.x - 24, y: H.y - 18, w: 48, h: 36 };
    s += `<clipPath id="${id}k"><ellipse cx="${H.x}" cy="${H.y}" rx="${H.rx}" ry="${H.ry}"/></clipPath><g clip-path="url(#${id}k)">${cer(timp, H.x - H.rx, H.y - H.ry, H.rx * 2, H.ry * 2, { n: 14, seed: v })}</g>`;
    rama += `<ellipse cx="${H.x}" cy="${H.y}" rx="${H.rx + 2}" ry="${H.ry + 2}" fill="none" stroke="#2a1a0f" stroke-width="6"/>
<path d="M266 46 l-6 -8 l8 4 l-1 -10 l5 9 M330 44 l6 -7 l-2 9 l7 -5 l-4 8 M290 36 l-2 -9 l4 6 l3 -8 l1 10 M312 37 l2 -8 l1 8" stroke="${tinta(timp)('#5d9e4e')}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M288 38 q-4 16 2 28 q3 6 0 12" stroke="#4a2e1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M272 84 L328 84 L356 238 L236 238Z" fill="${timp === 'noapte' ? '#cfe0ff' : '#fff1c2'}" opacity="${timp === 'noapte' ? 0.06 : 0.12}"/>`;
  }
  return { spate: s, rama, fata: '', sol: 252, cer: cerD };
}

// ---------------------------------------------------------------- 4. scorbura (în trunchiul copacului)
function scorbura(o = {}) {
  const timp = momentul(o), v = variant(o);
  const id = uid('ds');
  const gl = id + 'g';
  const zi = timp === 'zi';
  const W = { cx: 270, cy: 98, r: 36 };
  let s = `<defs><radialGradient id="${id}w" cx=".45" cy=".45" r=".7"><stop offset="0" stop-color="#d49a62"/><stop offset="1" stop-color="#94592f"/></radialGradient>${halouDef(gl, '#ffd27a', timp === 'noapte' ? 0.6 : 0.4)}</defs>`;
  s += `<rect width="400" height="300" fill="#5b3a23"/><path d="M28 300 V170 Q28 28 200 22 Q372 28 372 170 V300Z" fill="url(#${id}w)"/>`;
  // fibrele lemnului și un nod
  s += `<g stroke="#8a5530" fill="none" opacity=".45" stroke-width="2"><path d="M60 90 q-10 70 6 140"/><path d="M96 50 q-14 90 0 180"/><path d="M146 30 q-8 40 2 70"/><path d="M262 30 q10 30 0 30"/><path d="M318 120 q12 60 -4 110"/><path d="M350 100 q8 70 -4 130"/></g>
<g fill="none" stroke="#8a5530" opacity=".55"><ellipse cx="76" cy="168" rx="14" ry="20" stroke-width="2.4"/><ellipse cx="76" cy="168" rx="7" ry="11" stroke-width="2"/></g><ellipse cx="76" cy="168" rx="3" ry="5" fill="#7c4a28" opacity=".6"/>`;
  // ciupercile-raft cu ghinde
  s += `<path d="M28 132 q40 -6 62 4 q-4 10 -24 10 q-24 0 -38 -6z" fill="#e9cf9e"/><path d="M28 134 q36 2 60 4" stroke="#c9a873" stroke-width="2" fill="none"/>
${[44, 60, 74].map((x, i) => `<g transform="translate(${x} 126)${i === 2 ? ' rotate(20)' : ''}"><ellipse cx="0" cy="1" rx="5.5" ry="7" fill="#d8954e"/><ellipse cx="-2" cy="0" rx="1.6" ry="3" fill="#fff" opacity=".35"/><path d="M-7 -3 q7 -8 14 0z" fill="#6b4226"/><path d="M0 -7 v-3" stroke="#6b4226" stroke-width="1.6"/></g>`).join('')}
<path d="M372 196 q-36 -4 -56 6 q4 9 22 9 q22 0 34 -6z" fill="#e9cf9e"/><path d="M372 198 q-34 1 -54 6" stroke="#c9a873" stroke-width="2" fill="none"/><circle cx="340" cy="192" r="6" fill="#c9463d"/><circle cx="352" cy="190" r="5" fill="#d9574a"/><path d="M340 186 l2 -4 M352 185 l1 -4" stroke="#4f8a45" stroke-width="1.6"/>`;
  // podeaua: mușchi moale
  s += `<path d="M28 240 Q200 226 372 240 V300 H28Z" fill="#8a5d34"/><path d="M28 240 Q200 226 372 240" stroke="#a8743f" stroke-width="3" fill="none"/>
<g fill="#6f8f45"><ellipse cx="62" cy="250" rx="30" ry="12"/><ellipse cx="338" cy="252" rx="30" ry="12"/></g><g fill="#88a855"><circle cx="50" cy="244" r="8"/><circle cx="70" cy="242" r="9"/><circle cx="330" cy="244" r="9"/><circle cx="350" cy="246" r="7"/></g>
<ellipse cx="200" cy="262" rx="96" ry="14" fill="#c9a36a"/><ellipse cx="200" cy="262" rx="80" ry="9" fill="none" stroke="#a8803f" stroke-width="2" stroke-dasharray="5 4"/>
${[[96, 276, 30, '#d9772f'], [300, 280, -40, '#e8a23c'], [120, 290, 70, '#c4542f'], [280, 292, 10, '#b9873c']].map(([x, y, a, c]) => frunza(x, y, a, c, 1.3)).join('')}`;
  // geamul rotund (cerul) cu crenguța de afară
  const t = tinta(timp);
  s += `<circle cx="${W.cx}" cy="${W.cy}" r="${W.r}" fill="#3a2414"/>` + `<clipPath id="${id}k"><circle cx="${W.cx}" cy="${W.cy}" r="${W.r}"/></clipPath><g clip-path="url(#${id}k)">${cer(timp, W.cx - W.r, W.cy - W.r, W.r * 2, W.r * 2, { n: 16, seed: v })}
<path d="M250 112 q30 -10 60 4 q14 6 34 0" stroke="${t('#6b4226')}" stroke-width="5" fill="none"/>${[[268, 106, -30], [288, 110, 20], [312, 116, -10], [330, 118, 40]].map(([x, y, a]) => frunza(x, y - 5, a, t('#5d9e4e'), 1.3)).join('')}</g>`;
  // felinarul atârnat
  s += `<path d="M150 22 v38" stroke="#3a2a1a" stroke-width="1.6"/>`;
  s += umbrire(timp, 0.28);
  if (!zi) s += lumina(150, 74, timp === 'noapte' ? 190 : 140, gl);
  s += `<g transform="translate(150 60)"><path d="M-6 0 h12 l2 4 h-16z" fill="#4a3a2a"/><rect x="-7" y="4" width="14" height="18" rx="3" fill="${zi ? '#f2e2b0' : '#ffe08a'}"${zi ? '' : ' class="il-licar"'}/><path d="M-7 13 h14 M0 4 v18" stroke="#4a3a2a" stroke-width="1.4"/><rect x="-8" y="22" width="16" height="3" rx="1" fill="#4a3a2a"/></g>`;
  if (zi || timp === 'seara') s += `<path d="M240 118 L300 78 L240 250 L130 250Z" fill="${zi ? '#fff6d8' : '#ffb36b'}" opacity=".14"/>`;
  // rama: scoarța din jur și rama geamului
  let coaja = '';
  for (let i = 0; i < 9; i++) { const x = i < 5 ? 4 + i * 5 : 376 + (i - 5) * 6; coaja += `M${x} 0 q-4 80 2 150 q4 80 -2 150`; }
  const rama = `<path d="M0 0 H400 V300 H372 V170 Q372 28 200 22 Q28 28 28 170 V300 H0Z" fill="#5b3a23"/><path d="${coaja}" stroke="#3f2715" stroke-width="2.4" fill="none" opacity=".7"/>
<path d="M28 300 V170 Q28 28 200 22 Q372 28 372 170 V300" stroke="#c9935c" stroke-width="5" fill="none"/>
<circle cx="${W.cx}" cy="${W.cy}" r="${W.r + 3}" fill="none" stroke="#7c4e2b" stroke-width="9"/><path d="M${W.cx} ${W.cy - W.r}V${W.cy + W.r}M${W.cx - W.r} ${W.cy}H${W.cx + W.r}" stroke="#7c4e2b" stroke-width="4"/>
<path d="M${W.cx - 44} ${W.cy + 30} q-8 14 4 22 q4 -10 -4 -22" fill="#5d9e4e"/><path d="M${W.cx + 34} ${W.cy - 36} q14 -4 18 8 q-12 2 -18 -8" fill="#5d9e4e"/>`;
  return { spate: s, rama, fata: '', sol: 252, cer: { x: W.cx - 26, y: W.cy - 26, w: 52, h: 52 } };
}

// ---------------------------------------------------------------- 5. satul (curte de la țară)
function sat(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('dt');
  let s = cer(timp, 0, 0, 400, 300, { n: 70, seed: v, inalt: 0.55 });
  const D = DEALURI[timp];
  s += `<path d="M0 176 Q80 150 170 168 T330 160 T400 166 V300 H0Z" fill="${D[0]}"/>`;
  // căsuțele din depărtare
  [[176, 162, 0.9], [204, 172, 0.8], [252, 158, 1], [296, 166, 0.8], [150, 172, 0.7]].forEach(([x, y, k]) => { s += `<circle cx="${x}" cy="${y}" r="${r(7 * k)}" fill="${t('#5f9a62', 1.3)}"/>`; });
  [[160, 166, 1], [216, 160, 0.9], [236, 170, 0.8], [270, 162, 1], [310, 170, 0.8]].forEach(([x, y, k], i) => {
    s += `<g transform="translate(${x} ${y}) scale(${k})"><rect x="0" y="0" width="14" height="9" fill="${t('#e6d6b8', 1.2)}"/><path d="M-2 0 l9 -7 l9 7z" fill="${t('#9a5a44', 1.2)}"/><rect x="5" y="3" width="4" height="3" fill="${timp === 'zi' ? '#9cc7dd' : i === 2 ? t('#5a4a4a') : '#ffd98a'}"${timp === 'zi' ? '' : ' class="il-licar"'}/>${timp === 'noapte' && i !== 2 ? '<circle cx="7" cy="4.5" r="6" fill="#ffd98a" opacity=".18"/>' : ''}</g>`;
  });
  s += `<path d="M0 198 Q100 184 200 196 T400 192 V300 H0Z" fill="${D[1]}"/>`;
  // curtea
  s += `<rect y="222" width="400" height="78" fill="${t('#7fb35f')}"/><path d="M0 222 H400" stroke="${t('#6a9e4e')}" stroke-width="3"/>`;
  // gardul de nuiele
  let par = '', nui = '';
  for (let x = 6; x < 400; x += 26) par += `<rect x="${x}" y="192" width="4" height="36" rx="2"/>`;
  for (let k = 0; k < 4; k++) nui += `<path d="M0 ${200 + k * 6} q13 ${k % 2 ? 3 : -3} 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0" stroke-width="3.4"/>`;
  s += `<g fill="${t('#6b4a2c')}">${par}</g><g fill="none" stroke="${t('#9a7244')}">${nui}</g>`;
  // floricelele de lângă gard
  const flori = [['#e0453f', '#f2c46d'], ['#d99ac2', '#fff3e0'], ['#f2a33c', '#8aa6e0']][v % 3];
  [134, 150, 170, 236, 254, 276].forEach((x, i) => {
    s += `<path d="M${x} 226 v-12" stroke="${t('#4f8a45')}" stroke-width="1.6"/><circle cx="${x}" cy="${212 - (i % 2) * 3}" r="3.6" fill="${t(flori[i % 2], 0.7)}"/>`;
  });
  // copacul (în spatele fântânii)
  s += copac(374, 226, 1.1, t, { frunze: '#5a9a4c', d: 0.6, fructe: v % 2 ? '#e0453f' : '' });
  // fântâna cu acoperiș
  const pi = t('#b8b4ad'), pu = t('#8f8a84'), lm = t('#7c4e2b');
  s += `<g><rect x="326" y="168" width="5" height="44" fill="${lm}"/><rect x="363" y="168" width="5" height="44" fill="${lm}"/><path d="M318 172 L347 150 L376 172Z" fill="${t('#8a5a44')}"/><path d="M347 150 L376 172 H347Z" fill="#000" opacity=".15"/>
<rect x="329" y="178" width="36" height="4" fill="${lm}"/><path d="M347 182 v12" stroke="${t('#4a3a2a')}" stroke-width="1.4"/><path d="M341 194 h12 l-2 9 h-8z" fill="${t('#8a6a48')}"/>
<path d="M322 208 h50 v26 q-25 8 -50 0z" fill="${pi}"/><path d="M322 208 h50" stroke="${pu}" stroke-width="4"/><path d="M330 214 h12 M350 214 h14 M326 222 h14 M346 222 h14 M336 230 h14" stroke="${pu}" stroke-width="2"/></g>`;
  // cărarea de la ușă
  s += `<path d="M86 232 Q120 250 200 262 Q300 276 330 300 H230 Q200 286 150 276 Q90 262 70 236Z" fill="${t('#d9c08a')}"/><g fill="${t('#b9a070')}"><ellipse cx="160" cy="268" rx="4" ry="2"/><ellipse cx="246" cy="284" rx="5" ry="2"/><ellipse cx="110" cy="248" rx="3" ry="1.6"/></g>`;
  // casa cu prispă
  const zid = t('#f4ecdb'), br = t('#5d86bf'), ac = t('#7a5a44'), stalp = t('#8a5a36');
  s += `<g><rect x="-6" y="140" width="122" height="90" fill="${zid}"/><rect x="-6" y="212" width="122" height="18" fill="${br}"/>
${geam(14, 156, 22, 24, timp, { rama: t('#4f78b0') })}${geam(56, 156, 22, 24, timp, { rama: t('#4f78b0'), aprins: v % 2 === 0 })}
<rect x="90" y="158" width="18" height="54" rx="2" fill="${t('#7c4e2b')}"/><circle cx="104" cy="186" r="1.8" fill="${t('#e8c27a')}"/>
<path d="M-14 142 L22 88 L96 88 L132 142Z" fill="${ac}"/><path d="M59 88 L96 88 L132 142 L59 142Z" fill="#000" opacity=".12"/>
<path d="M-6 112 H120 M-10 126 H126" stroke="#000" stroke-width="1.6" opacity=".15"/>
<rect x="66" y="74" width="12" height="22" fill="${t('#9a7a6a')}"/>
<rect x="-8" y="226" width="134" height="8" fill="${t('#6b4226')}"/>
${[2, 44, 120].map((x) => `<rect x="${x}" y="142" width="6" height="86" fill="${stalp}"/><path d="M${x - 4} 150 h14" stroke="${stalp}" stroke-width="3"/>`).join('')}</g>`;
  if (timp !== 'zi') s += `<g class="il-pluteste"><circle cx="72" cy="62" r="6" fill="#aab4d4" opacity=".3"/><circle cx="80" cy="48" r="8" fill="#aab4d4" opacity=".22"/></g>`;
  // fire de iarbă, jos
  const fata = `<path d="M8 300 q2 -14 -2 -22 M14 300 q0 -10 6 -18 M384 300 q-2 -14 2 -24 M392 300 q2 -10 -4 -18 M376 300 q-1 -8 -6 -14" stroke="${t('#4f8a45')}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return { spate: s, rama: '', fata, sol: 252, cer: { x: 136, y: 14, w: 190, h: 100 } };
}

// ---------------------------------------------------------------- 6. orașul (stradă cu blocuri)
function oras(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('do');
  const gl = id + 'g';
  let s = `<defs>${halouDef(gl, '#ffe2a0', 0.7)}</defs>` + cer(timp, 0, 0, 400, 300, { n: 60, seed: v, inalt: 0.45 });
  // blocurile din depărtare, cu ferestre mici
  const dep = [[70, 150, 34], [100, 128, 30], [126, 160, 26], [148, 120, 36], [182, 146, 28], [206, 134, 34], [236, 156, 26], [258, 124, 32], [286, 148, 30], [312, 138, 30]];
  const cd = timp === 'zi' ? '#9fb7cf' : timp === 'seara' ? '#7a6a96' : '#2e3f72';
  let bl = '', fer = '';
  dep.forEach(([x, y, w], i) => {
    bl += `<rect x="${x}" y="${y}" width="${w}" height="${216 - y}"/>`;
    for (let yy = y + 8; yy < 206; yy += 11) for (let xx = x + 5; xx < x + w - 5; xx += 8) if (((xx * 7 + yy * 3 + i + v) % 5) < 2) fer += `M${xx} ${yy}h3v4h-3z`;
  });
  const cf = timp === 'zi' ? '#bccfe0' : timp === 'seara' ? '#8f7aa6' : '#26366a';
  s += `<path d="M60 216 V150 h20 v-14 h24 v24 h16 v-30 h28 v20 h20 v-12 h26 v32 h18 v-26 h30 v16 h22 v-20 h26 v34 h20 V216Z" fill="${cf}"/>`;
  s += `<g fill="${cd}">${bl}</g><path d="${fer}" fill="${timp === 'zi' ? '#c7dcec' : '#ffd98a'}" opacity="${timp === 'zi' ? 0.7 : 0.75}"/>`;
  [[132, 214], [196, 214], [262, 214]].forEach(([x, y], i) => { s += `<rect x="${x - 1.5}" y="${y - 12}" width="3" height="12" fill="${t('#5a4030')}"/><circle cx="${x}" cy="${y - 20}" r="${11 - (i % 2) * 2}" fill="${t('#5f9a5a')}"/><circle cx="${x - 3}" cy="${y - 24}" r="4" fill="#fff" opacity=".1"/>`; });
  // strada
  s += `<rect y="214" width="400" height="24" fill="${t('#5a5f6e')}"/><path d="M6 226 H400" stroke="${t('#e8e2cf')}" stroke-width="2" stroke-dasharray="16 14"/>`;
  // trotuarul
  let dale = '';
  for (let x = 0; x <= 400; x += 34) dale += `M${x} 244 L${r(x + (x - 200) * 0.3)} 300`;
  s += `<rect y="238" width="400" height="6" fill="${t('#9a958c')}"/><rect y="244" width="400" height="56" fill="${t('#c8c0b2')}"/><path d="${dale}M0 268 H400" stroke="${t('#aaa293')}" stroke-width="1.6" fill="none"/>`;
  // blocul din stânga
  const bz = t(['#e7c9a0', '#cfd9c4', '#e8b9a6'][v % 3]);
  let gb = '';
  for (let k = 0; k < 6; k++) for (let c = 0; c < 3; c++) gb += geam(6 + c * 24, 50 + k * 30, 14, 16, timp, { aprins: ((k * 3 + c + v) % 4) !== 1, rama: t('#7a6a5a'), cruce: false, rx: 1 });
  s += `<g><rect x="-4" y="34" width="86" height="210" fill="${bz}"/><rect x="-4" y="30" width="90" height="6" fill="${t('#9a8a7a')}"/>${gb}<rect x="28" y="222" width="22" height="22" fill="${t('#7c4e2b')}"/><rect x="82" y="34" width="5" height="210" fill="#000" opacity=".12"/></g>`;
  // casele din dreapta
  s += `<g><rect x="318" y="150" width="52" height="94" fill="${t('#f1dfb8')}"/><path d="M312 152 L344 118 L376 152Z" fill="${t('#c8634f')}"/>${geam(326, 166, 14, 16, timp, { rama: t('#7c4e2b') })}${geam(348, 166, 14, 16, timp, { rama: t('#7c4e2b'), aprins: v % 2 === 1 })}${geam(326, 198, 14, 16, timp, { rama: t('#7c4e2b'), aprins: false })}<rect x="348" y="208" width="14" height="36" fill="${t('#6b4226')}"/>
<rect x="370" y="110" width="40" height="134" fill="${t('#9db8d6')}"/><rect x="368" y="104" width="44" height="7" fill="${t('#6f86a8')}"/>${geam(378, 124, 12, 16, timp, { rama: t('#4f6a8a'), cruce: false })}${geam(378, 156, 12, 16, timp, { rama: t('#4f6a8a'), cruce: false, aprins: false })}${geam(378, 188, 12, 16, timp, { rama: t('#4f6a8a'), cruce: false })}</g>`;
  // felinarele
  s += felinar(98, 246, 104, timp, gl) + felinar(304, 246, 104, timp, gl);
  const fata = `<rect y="294" width="400" height="6" fill="${t('#aaa293')}" opacity=".5"/>`;
  return { spate: s, rama: '', fata, sol: 256, cer: { x: 112, y: 14, w: 180, h: 96 } };
}

// ---------------------------------------------------------------- 7. castelul de poveste (pe deal, în dreapta)
function castel(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  let s = cer(timp, 0, 0, 400, 300, { n: 70, seed: v, inalt: 0.55 });
  const D = DEALURI[timp];
  s += `<path d="M0 190 Q60 160 130 178 Q200 192 240 176 L400 150 V300 H0Z" fill="${D[0]}"/>`;
  // dealul castelului
  s += `<path d="M150 230 Q220 176 262 156 Q300 146 340 150 Q380 154 400 168 V300 H150Z" fill="${D[1]}"/>`;
  // castelul (pastel, prietenos)
  const zid = t('#f5e6d0'), um = t('#e2cdb0'), a1 = t(['#6f8fd0', '#8a7ad0', '#5fa8a0'][v % 3]), a2 = t('#e07a6a');
  const fe = (x, y, w = 8, h = 12) => `<path d="M${x} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}z" fill="${timp === 'zi' ? '#7aa6c8' : '#ffd98a'}"${timp === 'zi' ? '' : ' class="il-licar"'}/>`;
  const steag = (x, y, c) => `<path d="M${x} ${y} v-14" stroke="${t('#6b4a3a')}" stroke-width="1.4"/><path d="M${x} ${y - 14} l12 3 l-12 4z" fill="${t(c)}"/>`;
  let crenel = '';
  for (let x = 262; x < 338; x += 10) crenel += `<rect x="${x}" y="106" width="6" height="6"/>`;
  s += `<g transform="translate(300 152) scale(.86) translate(-300 -152)">
<rect x="262" y="112" width="76" height="40" fill="${zid}"/><g fill="${zid}">${crenel}</g>
<rect x="286" y="78" width="28" height="74" fill="${zid}"/><path d="M282 80 L300 38 L318 80Z" fill="${a1}"/><path d="M300 38 L318 80 H300Z" fill="#000" opacity=".12"/>${steag(300, 40, '#f2c46d')}
<rect x="248" y="96" width="20" height="56" fill="${um}"/><path d="M244 98 L258 66 L272 98Z" fill="${a2}"/>${steag(258, 68, '#7fb38f')}
<rect x="332" y="96" width="20" height="56" fill="${um}"/><path d="M328 98 L342 66 L356 98Z" fill="${a2}"/>${steag(342, 68, '#8aa6e0')}
${fe(296, 90)}${fe(254, 110, 7, 11)}${fe(338, 110, 7, 11)}${fe(272, 124, 6, 9)}${fe(322, 124, 6, 9)}
<path d="M292 152 v-12 a8 8 0 0 1 16 0 v12z" fill="${t('#8a5a36')}"/></g>
<path d="M236 160 Q270 146 300 150 Q340 146 372 160 Q330 158 300 156 Q270 156 236 160Z" fill="${D[1]}"/>`;
  // pajiștea din față și drumul care urcă spre castel
  s += `<path d="M0 232 Q120 218 220 230 T400 226 V300 H0Z" fill="${t('#7fb35f')}"/>`;
  s += `<path d="M150 300 Q170 262 240 238 Q294 216 296 178 L297 154 L303 154 L304 180 Q306 226 262 250 Q228 270 240 300Z" fill="${t('#e6d3a0')}"/><path d="M150 300 Q170 262 240 238 Q294 216 296 178 L297 154" stroke="${t('#c9b583')}" stroke-width="2" fill="none"/>`;
  // copacii din stânga
  s += copac(26, 236, 1.2, t, { frunze: '#5a9a4c' }) + copac(78, 232, 0.8, t, { frunze: '#6aa955', d: 1.2 });
  // flori
  const fc = ['#f2c46d', '#e07a6a', '#d99ac2', '#fff3e0'];
  let fl = '';
  for (let i = 0; i < 16; i++) { const x = (i * 59 + v * 13) % 400, y = 266 + (i * 23) % 30; if (x > 160 && x < 240) continue; fl += `<circle cx="${x}" cy="${y}" r="2.6" fill="${t(fc[i % 4], 0.7)}"/>`; }
  s += fl;
  const fata = `<path d="M6 300 q2 -14 -2 -22 M14 300 q0 -10 6 -18 M388 300 q-2 -14 2 -24 M396 300 q2 -10 -4 -18" stroke="${t('#4f8a45')}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return { spate: s, rama: '', fata, sol: 252, cer: { x: 36, y: 14, w: 196, h: 104 } };
}

// ---------------------------------------------------------------- 8. sala de clasă
function clasa(o = {}) {
  const timp = momentul(o), v = variant(o);
  const f = { x: 288, y: 42, w: 78, h: 100 };
  const id = uid('dl');
  const gl = id + 'g';
  const perete = ['#efe6cf', '#d8e8d4', '#f3e5b9'][v % 3];
  let s = `<defs>${halouDef(gl, '#fff0c8', 0.4)}</defs><rect width="400" height="234" fill="${perete}"/><rect y="176" width="400" height="58" fill="${mix(perete, '#8a6a48', 0.25)}"/><rect y="173" width="400" height="5" fill="${mix(perete, '#6b4226', 0.45)}"/>`;
  // ceasul (fără cifre)
  s += `<circle cx="54" cy="32" r="16" fill="#fbf8f0" stroke="#4a5470" stroke-width="3"/>${[0, 90, 180, 270].map((g) => `<path d="M${r(54 + Math.cos(g * Math.PI / 180) * 11)} ${r(32 + Math.sin(g * Math.PI / 180) * 11)} l${r(Math.cos(g * Math.PI / 180) * 2)} ${r(Math.sin(g * Math.PI / 180) * 2)}" stroke="#4a5470" stroke-width="2"/>`).join('')}<path d="M54 32 v-9 M54 32 l7 3" stroke="#2a2a3a" stroke-width="2" stroke-linecap="round"/>`;
  // desenele copiilor, prinse în pioneze
  s += `<g><rect x="14" y="60" width="28" height="34" fill="#fff" transform="rotate(-4 28 77)"/><circle cx="28" cy="72" r="7" fill="#f2c46d"/><path d="M18 88 q10 -8 20 0" stroke="#7fb38f" stroke-width="3" fill="none"/>
<rect x="48" y="64" width="28" height="34" fill="#fff" transform="rotate(5 62 81)"/><path d="M62 92 v-14" stroke="#4f8a45" stroke-width="2"/><circle cx="62" cy="74" r="5" fill="#e07a6a"/><circle cx="62" cy="74" r="2" fill="#f2c46d"/>
<rect x="82" y="58" width="16" height="22" fill="#fff" transform="rotate(-6 90 69)"/><path d="M85 76 l5 -10 l5 10z" fill="#8aa6e0"/>
<circle cx="28" cy="60" r="2" fill="#e0453f"/><circle cx="62" cy="64" r="2" fill="#3d6fb0"/><circle cx="90" cy="58" r="2" fill="#e0a63c"/></g>`;
  // tabla (fără scris)
  s += `<rect x="108" y="32" width="160" height="86" rx="3" fill="#8a5a36"/><rect x="114" y="38" width="148" height="74" fill="#2f5a48"/><g fill="#fff" opacity=".06"><ellipse cx="160" cy="66" rx="30" ry="10"/><ellipse cx="226" cy="86" rx="24" ry="8"/></g>
<rect x="104" y="116" width="168" height="6" rx="2" fill="#7c4e2b"/><rect x="132" y="112" width="12" height="4" rx="1" fill="#fbf8f0"/><rect x="150" y="113" width="9" height="3" rx="1" fill="#f2c46d"/><rect x="236" y="110" width="20" height="6" rx="1" fill="#4a5470"/><rect x="236" y="110" width="20" height="3" fill="#e8c27a"/>`;
  // podeaua
  s += podea(234, '#b98a5a', '#9a6e44');
  // băncile (pe margini)
  const banca = (x) => `<g transform="translate(${x} 0)"><rect x="14" y="182" width="40" height="16" rx="3" fill="#7fa8c8"/><rect x="31" y="196" width="5" height="12" fill="#4a5470"/><rect x="0" y="200" width="70" height="7" rx="2" fill="#d9a066"/><rect x="2" y="207" width="66" height="14" fill="#c48a56"/><rect x="4" y="221" width="5" height="32" fill="#4a5470"/><rect x="61" y="221" width="5" height="32" fill="#4a5470"/></g>`;
  s += banca(-10) + `<g><rect x="18" y="186" width="24" height="16" rx="2" fill="#e07a6a"/><rect x="18" y="186" width="24" height="4" fill="#c4623f"/></g>`;
  s += banca(340) + `<g><circle cx="370" cy="180" r="13" fill="#6fa8d8"/><path d="M362 172 q6 4 4 10 q6 2 10 -2 M372 188 q4 -4 8 -2" stroke="#7fb38f" stroke-width="3" fill="none"/><path d="M370 193 v6 M362 200 h16" stroke="#4a5470" stroke-width="2.4"/></g>`;
  s += umbrire(timp, 0.36);
  if (timp !== 'zi') s += lumina(200, 0, 230, gl);
  s += afara(timp, f, v, 1);
  s += pataLumina(timp, f.x, f.x + f.w, 234, -80);
  let rama = `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="none" stroke="${timp === 'noapte' ? '#c8ccd8' : '#f6f4ee'}" stroke-width="7"/><path d="M${f.x + f.w / 2} ${f.y}V${f.y + f.h}M${f.x} ${f.y + f.h * 0.4}H${f.x + f.w}" stroke="${timp === 'noapte' ? '#c8ccd8' : '#f6f4ee'}" stroke-width="5"/><rect x="${f.x - 8}" y="${f.y + f.h}" width="${f.w + 16}" height="7" rx="2" fill="${timp === 'noapte' ? '#b0b4c2' : '#e4e0d6'}"/>`;
  rama += `<g transform="translate(${f.x + 16} ${f.y + f.h})"><path d="M-7 0 h14 l-2 -10 h-10z" fill="#d9794f"/><path d="M0 -10 q-8 -6 -8 -16 q6 4 8 16 q0 -12 8 -16 q2 10 -8 16" fill="#5d9e4e"/></g>`;
  return { spate: s, rama, fata: '', sol: 254, cer: { ...f } };
}

// ---------------------------------------------------------------- 9. gara (peronul și șinele)
function gara(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('dg');
  const gl = id + 'g';
  let s = `<defs>${halouDef(gl, '#ffe2a0', 0.7)}</defs>` + cer(timp, 0, 0, 400, 300, { n: 60, seed: v, inalt: 0.5 });
  const D = DEALURI[timp];
  s += `<path d="M0 186 Q90 164 190 180 T400 172 V300 H0Z" fill="${D[0]}"/><path d="M0 204 Q120 190 240 200 T400 196 V300 H0Z" fill="${D[1]}"/>`;
  [[150, 196, 0.32], [176, 194, 0.42], [262, 190, 0.36], [290, 192, 0.3]].forEach(([x, y, k]) => { s += brad(x, y, k, { culoare: t('#2c614b', 1.2), umbra: t('#1f4a3a', 1.2) }); });
  // semaforul de cale ferată, dincolo de șine
  s += `<rect x="372" y="150" width="4" height="58" fill="${t('#4a5470')}"/><rect x="364" y="132" width="20" height="30" rx="6" fill="${t('#2f3650')}"/><circle cx="374" cy="141" r="4.4" fill="${timp === 'zi' ? '#8a3b36' : '#e0453f'}"/><circle cx="374" cy="153" r="4.4" fill="${timp === 'zi' ? '#6fd06f' : '#7ff07a'}"/>${timp !== 'zi' ? '<circle cx="374" cy="153" r="8" fill="#7ff07a" opacity=".25"/>' : ''}`;
  // șinele
  let trav = '';
  for (let x = -4; x < 404; x += 16) trav += `<path d="M${x} 214 L${x - 4} 234" />`;
  s += `<rect y="208" width="400" height="30" fill="${t('#6d6670')}"/><g stroke="${t('#7a5638')}" stroke-width="6">${trav}</g>
<path d="M0 216 H400 M0 230 H400" stroke="${t('#a8b0c0')}" stroke-width="3"/><path d="M0 215 H400 M0 229 H400" stroke="#fff" stroke-width="1" opacity=".35"/>`;
  // peronul
  let dale = '';
  for (let x = 0; x <= 400; x += 30) dale += `M${x} 248 L${r(x + (x - 200) * 0.35)} 300`;
  s += `<rect y="236" width="400" height="64" fill="${t('#c9c1b4')}"/><rect y="236" width="400" height="6" fill="${t('#e2dbcf')}"/><rect y="244" width="400" height="3" fill="${t('#f2c43a')}"/><path d="${dale}M0 272 H400" stroke="${t('#aea596')}" stroke-width="1.6" fill="none"/>`;
  // clădirea gării și streașina, în stânga
  const zid = t(['#e8c99a', '#e9b8a0', '#d9d0b4'][v % 3]);
  s += `<g><rect x="-6" y="102" width="64" height="148" fill="${zid}"/>${geam(8, 124, 18, 26, timp, { rama: t('#6b4226') })}${geam(8, 172, 18, 26, timp, { rama: t('#6b4226'), aprins: v % 2 === 0 })}<rect x="34" y="196" width="18" height="54" rx="2" fill="${t('#6b4226')}"/>
<path d="M-10 92 L120 86 L122 100 L-10 104Z" fill="${t('#a8473a')}"/><path d="M-6 104 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0" fill="none" stroke="${t('#f0e2c4')}" stroke-width="2.4"/>
<rect x="104" y="100" width="5" height="150" fill="${t('#3f6b5a')}"/><path d="M84 104 L106 124" stroke="${t('#3f6b5a')}" stroke-width="3"/>
<path d="M78 101 v8" stroke="${t('#3f6b5a')}" stroke-width="2"/><circle cx="78" cy="120" r="12" fill="${t('#fbf8f0')}" stroke="${t('#3f6b5a')}" stroke-width="3"/><path d="M78 120 v-7 M78 120 l5 3" stroke="${t('#2a2a3a')}" stroke-width="1.8" stroke-linecap="round"/></g>`;
  // banca și felinarul, în dreapta
  s += `<g><rect x="340" y="240" width="58" height="5" rx="2" fill="${t('#a36a3d')}"/><rect x="340" y="226" width="58" height="5" rx="2" fill="${t('#a36a3d')}"/><path d="M346 245 v14 M392 245 v14 M346 226 v20 M392 226 v20" stroke="${t('#3f6b5a')}" stroke-width="3"/></g>`;
  s += felinar(318, 252, 112, timp, gl, { culoare: '#2f4a44' });
  if (timp !== 'zi') s += `<g opacity=".5"><circle cx="17" cy="150" r="34" fill="url(#${gl})"/></g>`;
  const fata = '';
  return { spate: s, rama: '', fata, sol: 256, sine: 230, cer: { x: 126, y: 14, w: 210, h: 96 } };
}

// ---------------------------------------------------------------- 10. farul (țărm, stânci, mare)
const STIL_FAR = `<style>.il-d-val{animation:il-d-val 6s ease-in-out infinite alternate}@keyframes il-d-val{from{transform:translateX(-7px)}to{transform:translateX(7px)}}
.il-d-raza{animation:il-d-raza 10s ease-in-out infinite;transform-box:view-box}@keyframes il-d-raza{0%,100%{transform:scaleX(1);opacity:.9}25%,75%{opacity:.05}50%{transform:scaleX(-1);opacity:.9}}</style>`;
function far(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('df');
  const gl = id + 'g';
  const MARE = { noapte: ['#22396e', '#16295a'], seara: ['#8a6a9a', '#4e4a80'], zi: ['#62acdc', '#3a7fb6'] }[timp];
  let s = STIL_FAR + `<defs>${halouDef(gl, '#fff1b0', 0.8)}${grad(id + 'm', [['0', MARE[0]], ['1', MARE[1]]])}${grad(id + 'r', [['0', '#fff3c0', 0], ['1', '#fff3c0', 0.5]], false)}</defs>`;
  s += cer(timp, 0, 0, 400, 300, { n: 70, seed: v, inalt: 0.5 });
  // raza farului (se rotește încet)
  const lx = 322, ly = 64;
  if (timp !== 'zi') s += `<g class="il-d-raza" style="transform-origin:${lx}px ${ly}px"><path d="M${lx} ${ly - 4} L${lx - 250} ${ly - 40} L${lx - 250} ${ly + 30} L${lx} ${ly + 4}Z" fill="url(#${id}r)" opacity="${timp === 'noapte' ? 1 : 0.5}"/></g>`;
  // marea
  s += `<rect y="170" width="400" height="74" fill="url(#${id}m)"/><path d="M0 170 H400" stroke="${timp === 'zi' ? '#d4f0fb' : timp === 'seara' ? '#f3c08a' : '#4a62a0'}" stroke-width="2" opacity=".8"/>`;
  s += `<path d="M60 172 q10 -8 22 -8 q12 0 20 8z" fill="${t('#4f7a5a', 1.2)}"/>`;
  let val = '';
  [[40, 186], [150, 182], [250, 192], [90, 204], [200, 212], [300, 206], [30, 222], [140, 228], [240, 224]].forEach(([x, y]) => { val += `M${x} ${y} q8 -5 16 0 t16 0`; });
  s += `<g class="il-d-val"><path d="${val}" stroke="${timp === 'zi' ? '#e6f6fd' : timp === 'seara' ? '#f6c9a0' : '#7d93cc'}" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>`;
  // stâncile farului și ale țărmului
  const st = t('#8a8f9e'), su = t('#6a6f80');
  s += `<path d="M262 244 Q266 210 290 204 Q300 188 326 190 Q350 184 366 196 Q392 196 404 210 V250 H262Z" fill="${st}"/><path d="M300 200 Q330 196 360 206 Q380 210 404 214 V250 H330Z" fill="${su}" opacity=".6"/>`;
  s += `<path d="M-6 250 Q-4 212 22 204 Q46 196 64 214 Q80 222 82 250Z" fill="${st}"/><path d="M30 206 Q56 204 66 222 Q76 232 80 250 H40Z" fill="${su}" opacity=".6"/>`;
  // casa paznicului
  s += `<g><rect x="350" y="170" width="44" height="28" fill="${t('#f1e6d2')}"/><path d="M346 172 L372 152 L398 172Z" fill="${t('#c8634f')}"/>${geam(358, 178, 12, 11, timp, { rama: t('#4f6a8a') })}</g>`;
  // farul
  const alb = t('#f4efe6'), ros = t('#d9574a');
  s += `<g><path d="M302 200 L308 80 L336 80 L342 200Z" fill="${alb}"/>
<path d="M304.1 170 L340 170 L341 190 L303.5 190Z M305.9 132 L338.1 132 L339.1 152 L304.9 152Z M307.4 96 L336.6 96 L337.4 114 L306.6 114Z" fill="${ros}"/>
<path d="M322 80 L336 80 L342 200 L322 200Z" fill="#000" opacity=".1"/><path d="M316 200 v-16 a6 6 0 0 1 12 0 v16z" fill="${t('#4a5470')}"/><rect x="318" y="140" width="6" height="8" rx="3" fill="${timp === 'zi' ? '#5a6a8a' : '#ffd98a'}"/>
<rect x="298" y="74" width="48" height="7" rx="2" fill="${t('#3a3f55')}"/><path d="M300 74 v-6 h44 v6" fill="none" stroke="${t('#3a3f55')}" stroke-width="2"/>
<rect x="310" y="52" width="24" height="20" fill="${timp === 'zi' ? '#cfe6f2' : '#fff1b0'}"/><path d="M316 52 v20 M322 52 v20 M328 52 v20" stroke="${t('#3a3f55')}" stroke-width="1.6"/>
<path d="M306 54 L322 34 L338 54Z" fill="${ros}"/><circle cx="322" cy="32" r="3" fill="${t('#3a3f55')}"/></g>`;
  if (timp !== 'zi') s += `<circle class="il-licar" cx="${lx}" cy="${ly - 2}" r="${timp === 'noapte' ? 34 : 24}" fill="url(#${gl})"/>`;
  // plaja
  const ni = t('#ead5a4', 0.6);
  s += `<path d="M0 240 Q100 232 200 238 T400 236 V300 H0Z" fill="${ni}"/><g class="il-d-val"><path d="M-10 240 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="${timp === 'noapte' ? '#a9b8de' : '#fff'}" stroke-width="3" fill="none" opacity=".75"/></g>`;
  s += `<g fill="${t('#c9b07e')}"><ellipse cx="60" cy="276" rx="5" ry="3"/><ellipse cx="350" cy="282" rx="6" ry="3"/><ellipse cx="300" cy="266" rx="3" ry="2"/></g><path d="M100 286 q4 -8 8 0z" fill="${t('#f0a3a0')}"/>`;
  return { spate: s, rama: '', fata: '', sol: 256, cer: { x: 30, y: 14, w: 240, h: 112 } };
}

// ---------------------------------------------------------------- 11. parcul
function parc(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('dp');
  const gl = id + 'g';
  let s = `<defs>${halouDef(gl, '#ffe2a0', 0.7)}</defs>` + cer(timp, 0, 0, 400, 300, { n: 60, seed: v, inalt: 0.5 });
  const D = DEALURI[timp];
  s += `<path d="M0 190 Q100 172 200 186 T400 180 V300 H0Z" fill="${D[0]}"/>`;
  // rândul de copaci din depărtare
  let tufe = '';
  [[60, 186, 20], [92, 180, 24], [128, 188, 18], [272, 184, 20], [306, 178, 26], [344, 186, 20]].forEach(([x, y, rr]) => { tufe += `<circle cx="${x}" cy="${y}" r="${rr}"/><rect x="${x - 2}" y="${y}" width="4" height="18"/>`; });
  s += `<g fill="${t('#5f9a62', 1.3)}">${tufe}</g>`;
  // locul de joacă din depărtare (leagăn și tobogan)
  const lj = t('#c86a5a', 1.2), lj2 = t('#e2b85a', 1.2);
  s += `<g opacity=".9"><path d="M214 206 L224 180 L234 206 M246 206 L256 180 L266 206 M222 182 H258" stroke="${lj}" stroke-width="2.4" fill="none"/><path d="M232 182 v14 M246 182 v14" stroke="${t('#555', 1.2)}" stroke-width="1"/><rect x="229" y="195" width="20" height="3" fill="${lj2}"/>
<path d="M276 206 v-24 M284 206 v-24 M276 188 h8 M276 196 h8" stroke="${lj2}" stroke-width="2"/><path d="M284 182 Q300 186 306 206" stroke="${lj}" stroke-width="4" fill="none"/></g>`;
  // iarba și aleea
  s += `<rect y="204" width="400" height="96" fill="${t('#86bf62')}"/><path d="M0 204 Q200 198 400 204" stroke="${t('#76ad55')}" stroke-width="3" fill="none"/>`;
  s += `<path d="M184 206 Q170 240 60 300 H340 Q232 240 216 206Z" fill="${t('#e6d3a2')}"/><path d="M184 206 Q170 240 60 300 M216 206 Q232 240 340 300" stroke="${t('#c9b583')}" stroke-width="3" fill="none"/>`;
  // gardul viu din dreapta și straturile de flori
  s += `<path d="M300 222 q10 -16 24 -8 q12 -12 26 -2 q14 -10 28 2 q12 -6 26 4 V236 H300Z" fill="${t('#4f8a45')}"/>`;
  const fc = [['#e0453f', '#f2c46d'], ['#d99ac2', '#f2c46d'], ['#f2a33c', '#fff3e0']][v % 3];
  let lalele = '';
  for (let i = 0; i < 7; i++) { const x = 16 + i * 11, y = 274 + (i % 2) * 6; lalele += `<path d="M${x} ${y + 14} v-12" stroke="${t('#4f8a45')}" stroke-width="2"/><path d="M${x - 4} ${y} q4 -10 8 0 q-4 5 -8 0z" fill="${t(fc[i % 2], 0.7)}"/>`; }
  // copacii mari, pe margini
  s += copac(34, 236, 1.35, t, { frunze: '#5a9a4c' }) + copac(374, 232, 1.2, t, { frunze: '#6aa955', d: 0.9 });
  // banca din dreapta
  const lb = t('#a36a3d'), fb = t('#3f4660');
  s += `<g><rect x="312" y="218" width="64" height="5" rx="2" fill="${lb}"/><rect x="312" y="210" width="64" height="5" rx="2" fill="${lb}"/><rect x="310" y="230" width="68" height="6" rx="2" fill="${lb}"/><path d="M318 236 v16 M370 236 v16 M316 212 v24 M372 212 v24" stroke="${fb}" stroke-width="3"/></g>`;
  s += felinar(88, 250, 110, timp, gl);
  const fata = `<g>${lalele}</g><path d="M392 300 q-2 -14 2 -22 M384 300 q0 -10 -6 -18" stroke="${t('#4f8a45')}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  return { spate: s, rama: '', fata, sol: 254, cer: { x: 100, y: 14, w: 200, h: 100 } };
}

// ---------------------------------------------------------------- 12. peștera cu cristale
function pestera(o = {}) {
  const timp = momentul(o), v = variant(o);
  const id = uid('dz');
  const zi = timp === 'zi';
  let s = `<defs><radialGradient id="${id}c" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="${zi ? '#5a4f90' : '#4a3f7e'}"/><stop offset="1" stop-color="#211a44"/></radialGradient>
${halouDef(id + 'v', '#c9a6ff', 0.55)}${halouDef(id + 't', '#7fe8dc', 0.55)}${halouDef(id + 'r', '#ffb3d6', 0.5)}</defs>`;
  s += `<rect width="400" height="300" fill="#1c1638"/><path d="M0 300 V160 Q10 40 200 30 Q390 40 400 160 V300Z" fill="url(#${id}c)"/>`;
  // gura peșterii din spate, spre afară
  s += `<ellipse cx="120" cy="70" rx="30" ry="22" fill="#151030"/><clipPath id="${id}k"><ellipse cx="120" cy="70" rx="26" ry="19"/></clipPath><g clip-path="url(#${id}k)">${cer(timp, 94, 51, 52, 38, { n: 10, seed: v })}</g>`;
  if (zi) s += `<path d="M104 84 L136 84 L190 240 L90 240Z" fill="#fff6d8" opacity=".08"/>`;
  // pietrele rotunde din pereți și trecerea din spate
  s += `<g fill="#3a3172" opacity=".8"><ellipse cx="30" cy="190" rx="26" ry="34"/><ellipse cx="370" cy="176" rx="28" ry="38"/><ellipse cx="70" cy="140" rx="18" ry="22"/><ellipse cx="336" cy="120" rx="16" ry="20"/></g>
<g fill="#5a4f9a" opacity=".35"><ellipse cx="24" cy="178" rx="10" ry="14"/><ellipse cx="362" cy="162" rx="10" ry="15"/></g>
<path d="M164 226 V196 Q164 158 200 158 Q236 158 236 196 V226Z" fill="#241d4c"/><g class="il-licar"><circle cx="200" cy="208" r="22" fill="url(#${id}t)"/></g><path d="M194 226 l-4 -14 l6 6 l4 -12 l4 12 l6 -6 l-4 14z" fill="#4fc4b8" opacity=".8"/>
<path d="M0 220 Q60 186 120 204 Q150 214 164 212 M236 212 Q260 210 300 202 Q350 196 400 192 V300 H0 V220" fill="#2e2660" opacity=".75"/>`;
  // stalactitele (rotunjite, blânde)
  const sta = [[40, 120, 30], [72, 86, 34], [168, 34, 22], [214, 32, 30], [262, 40, 22], [318, 70, 36], [356, 104, 28]];
  s += `<g fill="#3e3578">${sta.map(([x, y, l]) => `<path d="M${x - 9} ${y - 4} Q${x - 3} ${y + l * 0.6} ${x} ${y + l} Q${x + 3} ${y + l * 0.6} ${x + 9} ${y - 4}Z"/>`).join('')}</g><g fill="#6a5fb0" opacity=".45">${sta.map(([x, y, l]) => `<path d="M${x - 6} ${y} Q${x - 3} ${y + l * 0.5} ${x - 1} ${y + l * 0.8} L${x - 3} ${y}Z"/>`).join('')}</g>`;
  // podeaua
  s += `<path d="M0 238 Q200 226 400 238 V300 H0Z" fill="#30285e"/><path d="M0 238 Q200 226 400 238" stroke="#463c82" stroke-width="3" fill="none"/>`;
  // lacul care strălucește
  s += `<g opacity=".6"><ellipse cx="320" cy="272" rx="52" ry="10" fill="#4fb8c0" class="il-licar"/></g><path d="M290 270 h20 M318 274 h26 M300 278 h12" stroke="#bff4f0" stroke-width="1.6" opacity=".6"/>`;
  // cristalele
  const cristal = (x, y, h, a, c, cl) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-6 0 L-6 ${-h + 8} L0 ${-h} L6 ${-h + 8} L6 0Z" fill="${c}"/><path d="M-6 0 L-6 ${-h + 8} L0 ${-h} L0 0Z" fill="${cl}" opacity=".7"/><path d="M-3 -4 L-3 ${-h + 10}" stroke="#fff" stroke-width="1.4" opacity=".5"/></g>`;
  const grup = (x, y, s2, c, cl, gid) => `<g class="il-licar"><circle cx="${x}" cy="${r(y - 20 * s2)}" r="${r(44 * s2)}" fill="url(#${gid})"/></g><g transform="translate(${x} ${y}) scale(${s2})">${cristal(-12, 0, 30, -22, c, cl)}${cristal(12, 0, 34, 20, c, cl)}${cristal(0, 0, 48, 0, c, cl)}${cristal(-22, 2, 18, -40, c, cl)}</g>`;
  s += grup(44, 248, 1.1, '#9d7fe0', '#d6c4ff', id + 'v') + grup(358, 246, 1.2, '#4fc4b8', '#b8f4ec', id + 't') + grup(102, 232, 0.55, '#e88ab8', '#ffd0e6', id + 'r') + grup(296, 228, 0.5, '#9d7fe0', '#d6c4ff', id + 'v');
  s += `<g class="il-licar"><circle cx="292" cy="44" r="22" fill="url(#${id}r)"/></g><g transform="translate(292 36) rotate(180) scale(.5)">${cristal(0, 0, 40, 0, '#e88ab8', '#ffd0e6')}${cristal(-10, 0, 26, 24, '#e88ab8', '#ffd0e6')}${cristal(10, 0, 22, -24, '#e88ab8', '#ffd0e6')}</g>`;
  // puncte de lumină care plutesc
  s += `<g class="il-pluteste">${[[150, 150], [258, 132], [214, 100], [120, 186], [284, 176], [180, 72]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 2)}" fill="${i % 2 ? '#bff4f0' : '#e6d6ff'}" opacity=".8"/>`).join('')}</g>`;
  // ciupercuțe care luminează
  s += `<g><path d="M72 264 v-8 M80 266 v-6" stroke="#d8d0f0" stroke-width="2.6"/><path d="M66 257 q6 -10 12 0z M75 261 q5 -8 10 0z" fill="#7fe8dc"/></g>`;
  // sclipiri
  const sc = [[60, 200], [370, 190], [110, 214], [300, 210], [250, 60], [30, 230], [340, 230]];
  s += sc.map(([x, y], i) => `<path class="il-clipeste" style="animation-delay:${(i * 0.45).toFixed(1)}s" d="M${x} ${y - 5} q1 4 5 5 q-4 1 -5 5 q-1 -4 -5 -5 q4 -1 5 -5z" fill="#fff"/>`).join('');
  if (timp === 'noapte') s += '<rect width="400" height="300" fill="#0b0a24" opacity=".15"/>';
  return { spate: s, rama: '', fata: '', sol: 252, cer: null };
}

// ---------------------------------------------------------------- 13. balconul blocului
function balcon(o = {}) {
  const timp = momentul(o), v = variant(o);
  const t = tinta(timp);
  const id = uid('db');
  let s = cer(timp, 0, 0, 400, 300, { n: 90, seed: v, inalt: 0.62 });
  // orașul de jos: acoperișuri și blocuri cu ferestre aprinse
  const cd = timp === 'zi' ? '#a9bfd6' : timp === 'seara' ? '#7a6a96' : '#2b3c70';
  const cd2 = timp === 'zi' ? '#8ea7c2' : timp === 'seara' ? '#5f5284' : '#22335f';
  let b1 = '', b2 = '', fer = '';
  [[40, 156, 40], [84, 148, 30], [118, 164, 44], [166, 152, 34], [204, 160, 40], [248, 146, 32], [284, 158, 44], [332, 150, 36]].forEach(([x, y, w], i) => {
    b1 += `<rect x="${x}" y="${y}" width="${w}" height="${246 - y}"/>`;
    for (let yy = y + 8; yy < 180; yy += 12) for (let xx = x + 5; xx < x + w - 4; xx += 9) if (((xx + yy + i + v) % 4) === 0) fer += `M${xx} ${yy}h3v4h-3z`;
  });
  [[50, 176, 46], [104, 182, 40], [150, 172, 48], [204, 180, 42], [250, 174, 50], [306, 180, 44]].forEach(([x, y, w], i) => {
    b2 += `<rect x="${x}" y="${y}" width="${w}" height="${246 - y}"/><path d="M${x - 3} ${y} l${w / 2 + 3} -10 l${w / 2 + 3} 10z"/>`;
    for (let yy = y + 6; yy < 244; yy += 14) for (let xx = x + 6; xx < x + w - 4; xx += 10) if ((xx + yy + i + v) % 3) fer += `M${xx} ${yy}h4v5h-4z`;
  });
  s += `<g fill="${cd}">${b1}</g><g fill="${cd2}">${b2}</g><path d="${fer}" fill="${timp === 'zi' ? '#cfe2ee' : '#ffd98a'}" opacity=".85"/>`;
  // peretele blocului nostru și ușa balconului (stânga)
  const zid = t(['#e2cdb0', '#cfd9e2', '#e8c4b0'][v % 3]);
  const usa = timp === 'zi' ? '#cfe6f2' : timp === 'seara' ? '#ffcf8a' : '#ffd98a';
  s += `<rect x="-2" y="0" width="52" height="244" fill="${zid}"/><rect x="48" y="0" width="5" height="244" fill="#000" opacity=".12"/>
<rect x="10" y="92" width="34" height="152" fill="${usa}"${timp === 'zi' ? '' : ' class="il-licar"'}/>${timp === 'noapte' ? '<rect x="4" y="86" width="46" height="160" fill="#ffd98a" opacity=".15"/>' : ''}<path d="M10 92 h34 v152 h-34z M27 92 v152 M10 160 h34" fill="none" stroke="${t('#f4f0e8')}" stroke-width="4"/><path d="M14 96 q8 40 2 70 h-4 z" fill="${t('#e07a6a')}" opacity=".7"/>`;
  s += `<rect x="370" y="70" width="34" height="174" fill="${zid}"/><rect x="366" y="70" width="5" height="174" fill="#000" opacity=".12"/>`;
  // ghirlanda de luminițe (seara și noaptea)
  let rama = '';
  if (timp !== 'zi') {
    rama += `<path d="M48 112 Q130 152 210 134 Q290 118 370 138" stroke="#3d3a4a" stroke-width="1.4" fill="none"/>`;
    const bec = ['#ffd98a', '#ffb08a', '#ffe9b0'];
    [[70, 122], [94, 132], [120, 138], [146, 139], [172, 137], [198, 134], [226, 128], [254, 124], [282, 122], [310, 124], [338, 129], [360, 134]].forEach(([x, y], i) => {
      rama += `<g class="il-licar" style="animation-delay:${(i * 0.3).toFixed(1)}s"><circle cx="${x}" cy="${y + 4}" r="6" fill="${bec[i % 3]}" opacity=".3"/><circle cx="${x}" cy="${y + 4}" r="2.6" fill="${bec[i % 3]}"/></g>`;
    });
  }
  // balustrada
  let bare = '';
  for (let x = 58; x < 370; x += 14) bare += `M${x} 200 V244`;
  const mt = t('#4a5470');
  s += `<path d="${bare}" stroke="${mt}" stroke-width="3"/><rect x="50" y="192" width="320" height="8" rx="3" fill="${t('#5a6480')}"/><rect x="50" y="240" width="320" height="5" fill="${mt}"/>`;
  // jardinierele cu mușcate pe balustradă
  const fl = [['#e0453f', '#f05a4f'], ['#d96aa8', '#f08ac0'], ['#e0453f', '#f2a33c']][v % 3];
  const jard = (x) => `<g><path d="M${x} 192 h54 l-4 -14 h-46z" fill="${t('#c4623f')}"/><path d="M${x + 6} 178 q4 -10 10 -6 q4 -10 12 -4 q6 -8 12 0 q6 -6 10 4" fill="${t('#4f8a45')}"/>${[8, 20, 32, 44].map((d, i) => `<circle cx="${x + d}" cy="${172 - (i % 2) * 4}" r="4.4" fill="${t(fl[i % 2], 0.6)}"/>`).join('')}</g>`;
  s += jard(62) + jard(304);
  // podeaua balconului
  let gr = '';
  for (let x = 0; x <= 400; x += 32) gr += `M${x} 246 L${r(x + (x - 200) * 0.4)} 300`;
  s += `<rect y="244" width="400" height="56" fill="${t('#c2ad92')}"/><path d="${gr}M0 270 H400" stroke="${t('#a8937a')}" stroke-width="1.6" fill="none"/>`;
  // ghivecele de pe jos
  s += `<g><path d="M352 262 h34 l-4 -26 h-26z" fill="${t('#d9794f')}"/><path d="M369 236 q-20 -20 -12 -46 q10 20 12 46 q0 -30 16 -40 q4 24 -16 40" fill="${t('#5d9e4e')}"/></g>`;
  if (timp === 'noapte') s += `<path d="M10 244 h34 L80 300 H-30Z" fill="#ffd98a" opacity=".1"/>`;
  return { spate: s, rama, fata: '', sol: 256, cer: { x: 64, y: 12, w: 290, h: 100 } };
}

// ---------------------------------------------------------------- exportul
export default {
  dormitor: {
    nume: 'dormitorul copilului',
    potriviri: ['🛏️', '🪟', '💤', '🧸', '🛌', '🪔'],
    cuvinte: ['camera', 'camerei', 'cameră', 'dormitor', 'dormitorul', 'pat', 'patul', 'patuc', 'pătuț', 'patut', 'pernă', 'perna', 'plapuma', 'plapuma', 'plăpumă', 'pătură', 'patura', 'veioză', 'veioza', 'fereastra', 'fereastră', 'geam', 'geamul'],
    desen: dormitor,
  },
  casa: {
    nume: 'casa bunicilor',
    potriviri: ['🍲', '🍞', '🥛', '🫖', '🧶', '👵'],
    cuvinte: ['bucătărie', 'bucatarie', 'bucătăria', 'bucataria', 'sobă', 'soba', 'cuptor', 'cuptorul', 'bunica', 'bunicii', 'bunici', 'ceai', 'ciorbă', 'ciorba', 'supă', 'supa', 'masa', 'masă', 'plăcintă', 'placinta', 'cozonac'],
    desen: casa,
  },
  vizuina: {
    nume: 'vizuină',
    potriviri: ['🕳️'],
    cuvinte: ['vizuină', 'vizuina', 'vizuinei', 'bârlog', 'barlog', 'bârlogul', 'barlogul', 'culcuș', 'culcus', 'sub pământ', 'sub pamant', 'tunel', 'tunelul'],
    desen: vizuina,
  },
  scorbura: {
    nume: 'scorbură',
    potriviri: [],
    cuvinte: ['scorbură', 'scorbura', 'scorburii', 'scorbura ei', 'trunchi', 'trunchiul', 'scorbura lui'],
    desen: scorbura,
  },
  sat: {
    nume: 'sat',
    potriviri: ['🏡', '🏠', '🏘️', '🏚️'],
    cuvinte: ['sat', 'satul', 'satului', 'curte', 'curtea', 'curții', 'curtii', 'prispă', 'prispa', 'fântână', 'fantana', 'gard', 'gardul', 'la țară', 'la tara', 'căsuță', 'casuta'],
    desen: sat,
  },
  oras: {
    nume: 'oraș',
    potriviri: ['🏙️', '🌆', '🏢', '🌃'],
    cuvinte: ['oraș', 'oras', 'orașul', 'orasul', 'orașului', 'orasului', 'stradă', 'strada', 'străzile', 'strazile', 'bloc', 'blocul', 'blocuri', 'felinare', 'felinarele', 'trotuar'],
    desen: oras,
  },
  castel: {
    nume: 'castel',
    potriviri: ['🏰'],
    cuvinte: ['castel', 'castelul', 'castelului', 'palat', 'palatul', 'regat', 'regatul', 'prințesă', 'printesa', 'rege', 'regele'],
    desen: castel,
  },
  clasa: {
    nume: 'sala de clasă',
    potriviri: ['🏫'],
    cuvinte: ['școală', 'scoala', 'școala', 'școlii', 'scolii', 'clasă', 'clasa', 'clasei', 'tabla', 'tablă', 'bancă', 'banca', 'învățătoare', 'invatatoare', 'doamna învățătoare'],
    desen: clasa,
  },
  gara: {
    nume: 'gară',
    potriviri: ['🚉', '🛤️'],
    cuvinte: ['gară', 'gara', 'gării', 'garii', 'peron', 'peronul', 'stație', 'statie', 'stația', 'statia', 'șine', 'sine', 'șinele', 'sinele', 'calea ferată', 'calea ferata'],
    desen: gara,
  },
  far: {
    nume: 'far',
    potriviri: ['🗼'],
    cuvinte: ['far', 'farul', 'farului', 'paznicul farului', 'țărm', 'tarm', 'țărmul', 'tarmul', 'stânci', 'stanci'],
    desen: far,
  },
  parc: {
    nume: 'parc',
    potriviri: [],
    cuvinte: ['parc', 'parcul', 'parcului', 'aleea', 'alee', 'leagăn', 'leagan', 'tobogan', 'locul de joacă', 'locul de joaca', 'banca din parc'],
    desen: parc,
  },
  pestera: {
    nume: 'peșteră',
    potriviri: [],
    cuvinte: ['peșteră', 'pestera', 'peștera', 'peșterii', 'pesterii', 'cristale', 'cristalele', 'stalactite', 'grotă', 'grota'],
    desen: pestera,
  },
  balcon: {
    nume: 'balcon',
    potriviri: [],
    cuvinte: ['balcon', 'balconul', 'balconului', 'pe balcon', 'balustrada', 'balustradă'],
    desen: balcon,
  },
};

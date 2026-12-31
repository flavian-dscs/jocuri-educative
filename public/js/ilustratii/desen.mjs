// 🎨 Ilustrațiile poveștilor, desenate din cod (SVG), ca într-o carte de povești: fără emoji, fără poze.
// Fiecare pagină are o scenă întreagă: locul (cerul, pădurea, camera), personajele cu poza și ochii lor și
// lucrurile din jur. Mișcările sunt blânde (stelele clipesc, brazii se leagănă, ursulețul respiră).
// Desenul se face pe o pânză de 400 × 300 și umple tot ecranul (preserveAspectRatio slice): ce e important stă
// în mijloc (x 60–340, y 40–260), ca să se vadă și pe telefon ținut vertical, și pe tabletă.
// Funcțiile întorc text SVG, așa că merg și în aplicație, și în Node (pentru mostre și teste).

let nrId = 0;
const id = (p) => `${p}${++nrId}`;

// ---------------------------------------------------------------- culori
export const PALETA = {
  noapte: ['#0b1534', '#1d2f63', '#33467f'],
  ursBlana: '#9b6236', ursUmbra: '#7a4a27', ursBot: '#e3b98a', ursMama: '#8a5733', ursMamaUmbra: '#6c4224',
  lemn: '#a36a3d', lemnInchis: '#7c4e2b', lemnDeschis: '#c48a56',
  brad: '#1f4a3a', bradDeschis: '#2c614b', bradNoapte: '#16352c',
  luna: '#fff7d6', stea: '#ffe98a', fereastraLumina: '#ffd98a',
};

// ---------------------------------------------------------------- stilul animațiilor (o dată pe pagină)
export const STIL = `<defs><radialGradient id="il-halou"><stop offset="0" stop-color="#fff6c2" stop-opacity=".75"/><stop offset=".35" stop-color="#ffe98a" stop-opacity=".28"/><stop offset="1" stop-color="#ffe98a" stop-opacity="0"/></radialGradient></defs><style>
.il-clipeste{animation:il-clip 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes il-clip{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.7;transform:scale(.86)}}
.il-apare{animation:il-apare 1.6s ease-out both}
@keyframes il-apare{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
.il-leagana{animation:il-leag 5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes il-leag{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.il-respira{animation:il-resp 4.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes il-resp{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.035)}}
.il-pluteste{animation:il-plut 6s ease-in-out infinite}
@keyframes il-plut{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.il-nor{animation:il-nor 40s linear infinite alternate}
@keyframes il-nor{from{transform:translateX(-14px)}to{transform:translateX(14px)}}
.il-z{animation:il-z 3.6s ease-in-out infinite;opacity:0}
@keyframes il-z{0%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translate(14px,-26px) scale(1.1)}}
.il-vant{animation:il-vant 4s ease-in-out infinite}
@keyframes il-vant{0%{opacity:0;transform:translateX(-20px)}40%{opacity:.7}100%{opacity:0;transform:translateX(30px)}}
.il-licar{animation:il-licar 2.4s ease-in-out infinite}
@keyframes il-licar{0%,100%{opacity:.93}50%{opacity:1}}
.il-clipire{animation:il-clipire 5s infinite;transform-box:fill-box;transform-origin:center}
@keyframes il-clipire{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@media (prefers-reduced-motion:reduce){[class^="il-"],[class*=" il-"]{animation:none!important;opacity:1!important}}
</style>`;

// ---------------------------------------------------------------- cerul de noapte
/** Cerul de noapte cu degradeu, stele mici de fundal (fixe, prin hash) și luna. */
export function cerNoapte({ luna = { x: 320, y: 62, r: 26 }, steleMici = 40, sus = '#0b1534', jos = '#2b3f78' } = {}) {
  const g = id('cer');
  const gl = id('glow');
  let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sus}"/><stop offset="1" stop-color="${jos}"/></linearGradient>
<radialGradient id="${gl}"><stop offset="0" stop-color="#fff3c4" stop-opacity=".7"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="300" fill="url(#${g})"/>`;
  for (let i = 0; i < steleMici; i++) {
    const x = (i * 97 + 13) % 400;
    const y = (i * 53 + 7) % 170;
    s += `<circle cx="${x}" cy="${y}" r="${0.6 + (i % 3) * 0.35}" fill="#dfe6ff" opacity="${0.35 + (i % 4) * 0.12}"/>`;
  }
  if (luna) s += lunaDesen(luna.x, luna.y, luna.r, gl);
  return s;
}
export function lunaDesen(x, y, r, glow) {
  const gl = glow || id('glow');
  const def = glow ? '' : `<defs><radialGradient id="${gl}"><stop offset="0" stop-color="#fff3c4" stop-opacity=".7"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient></defs>`;
  return `${def}<g class="il-licar"><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#${gl})"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="${PALETA.luna}"/>
<circle cx="${x}" cy="${y}" r="${r * 1.12}" fill="#fffbe8" opacity=".35"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.2}" r="${r * 0.16}" fill="#f3e6b4"/><circle cx="${x + r * 0.3}" cy="${y + r * 0.3}" r="${r * 0.11}" fill="#f3e6b4"/><circle cx="${x + r * 0.15}" cy="${y - r * 0.45}" r="${r * 0.08}" fill="#f3e6b4"/></g>`;
}
/** O stea mare cu cinci colțuri, care clipește. nou: apare acum (cu animație). */
export function stea(x, y, r = 7, { nou = false, intarziere = 0 } = {}) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    p.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  const anim = nou ? `class="il-apare" style="animation-delay:${intarziere}s;transform-box:fill-box;transform-origin:center"` : '';
  return `<g ${anim}><g class="il-clipeste" style="animation-delay:${(x % 7) / 3}s"><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#il-halou)"/><polygon points="${p.join(' ')}" fill="${PALETA.stea}" stroke="#fff8d6" stroke-width="1" stroke-linejoin="round"/></g></g>`;
}
/** Un nor subțire, care trece încet. */
export function nor(x, y, s = 1, culoare = '#8d9cc9', opac = 0.55) {
  return `<g class="il-nor"><g transform="translate(${x} ${y}) scale(${s})" fill="${culoare}" opacity="${opac}"><ellipse cx="0" cy="0" rx="34" ry="9"/><ellipse cx="-14" cy="-6" rx="16" ry="9"/><ellipse cx="10" cy="-8" rx="18" ry="10"/></g></g>`;
}

// ---------------------------------------------------------------- natura
/** Un brad stilizat (trei etaje), care se leagănă dacă vrei. */
export function brad(x, y, s = 1, { culoare = PALETA.brad, umbra = PALETA.bradNoapte, leagana = false, intarziere = 0 } = {}) {
  const t = `<path d="M0 -92 L-20 -54 L-10 -56 L-30 -22 L-15 -24 L-38 8 L38 8 L15 -24 L30 -22 L10 -56 L20 -54 Z" fill="${culoare}"/>
<path d="M0 -92 L20 -54 L10 -56 L30 -22 L15 -24 L38 8 L0 8 Z" fill="${umbra}" opacity=".55"/><rect x="-4" y="8" width="8" height="12" rx="2" fill="#4a3020"/>`;
  const g = `<g transform="translate(${x} ${y}) scale(${s})">${t}</g>`;
  return leagana ? `<g class="il-leagana" style="animation-delay:${intarziere}s">${g}</g>` : g;
}
/** Dealuri în straturi, de la depărtare (mai deschise) la aproape. */
export function dealuri(culori = ['#24386a', '#1b2d55', '#142342']) {
  return `<path d="M0 205 Q70 170 140 195 T280 185 T400 190 V300 H0Z" fill="${culori[0]}"/>
<path d="M0 230 Q90 205 180 228 T360 220 T400 222 V300 H0Z" fill="${culori[1]}"/>
<path d="M0 262 Q120 242 240 258 T400 250 V300 H0Z" fill="${culori[2]}"/>`;
}
/** Liniile de vânt, care trec ușor. */
export function vant(x, y, n = 3) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<path class="il-vant" style="animation-delay:${i * 1.1}s" d="M${x} ${y + i * 16} q24 -10 48 0 t48 0" fill="none" stroke="#c8d6ff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`;
  return s;
}

// ---------------------------------------------------------------- casa de lemn (afară)
/** Căsuța de lemn de la marginea pădurii, cu fereastra luminată și (dacă vrei) ursulețul în ea. */
export function casuta(x, y, s = 1, { ursInFereastra = true } = {}) {
  const lemne = Array.from({ length: 6 }, (_, i) => `<rect x="-62" y="${-70 + i * 12}" width="124" height="11" rx="5" fill="${i % 2 ? PALETA.lemn : PALETA.lemnDeschis}"/>`).join('');
  const urs = ursInFereastra ? `<g transform="translate(0 -36) scale(.42)">${capUrs({ ochi: 'deschisi' })}</g>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="0" cy="2" rx="86" ry="8" fill="#0a1328" opacity=".45"/>
${lemne}
<path d="M-76 -66 L0 -122 L76 -66 Z" fill="#5b3a23"/><path d="M-76 -66 L0 -122 L0 -66 Z" fill="#6e4629"/>
<rect x="30" y="-126" width="14" height="30" fill="#5b4033"/><rect x="27" y="-130" width="20" height="6" rx="2" fill="#4a3329"/>
<g class="il-pluteste"><circle cx="38" cy="-140" r="6" fill="#9aa6c9" opacity=".35"/><circle cx="46" cy="-152" r="8" fill="#9aa6c9" opacity=".25"/></g>
<rect x="-22" y="-58" width="44" height="40" rx="5" fill="${PALETA.fereastraLumina}" class="il-licar"/>
<circle cx="0" cy="-38" r="34" fill="#ffd98a" opacity=".18"/>
${urs}
<rect x="-22" y="-58" width="44" height="40" rx="5" fill="none" stroke="#5b3a23" stroke-width="4"/><line x1="0" y1="-58" x2="0" y2="-18" stroke="#5b3a23" stroke-width="3"/>
<rect x="-28" y="-20" width="56" height="6" rx="2" fill="#5b3a23"/>
<rect x="34" y="-50" width="22" height="50" rx="3" fill="#6b4226"/><circle cx="51" cy="-24" r="2" fill="#e8c27a"/>
</g>`;
}

// ---------------------------------------------------------------- ursulețul (și mama lui)
/** Capul ursului, centrat în (0,0). ochi: 'deschisi' | 'grei' (pe jumătate închiși) | 'inchisi' (doarme). */
export function capUrs({ ochi = 'deschisi', blana = PALETA.ursBlana, umbra = PALETA.ursUmbra, bot = PALETA.ursBot, zambet = true, funda = null } = {}) {
  const och = ochi === 'inchisi'
    ? `<path d="M-19 -6 q7 6 14 0" stroke="#2a1a10" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M5 -6 q7 6 14 0" stroke="#2a1a10" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : ochi === 'grei'
      ? `<ellipse cx="-12" cy="-6" rx="5" ry="4" fill="#2a1a10"/><ellipse cx="12" cy="-6" rx="5" ry="4" fill="#2a1a10"/><path d="M-18 -9 h12 M6 -9 h12" stroke="${blana}" stroke-width="5"/><path d="M-18 -7 q6 -3 12 0 M6 -7 q6 -3 12 0" stroke="#2a1a10" stroke-width="2" fill="none"/>`
      : `<g class="il-clipire"><ellipse cx="-12" cy="-7" rx="5" ry="6" fill="#2a1a10"/><ellipse cx="12" cy="-7" rx="5" ry="6" fill="#2a1a10"/><circle cx="-10" cy="-9" r="1.8" fill="#fff"/><circle cx="14" cy="-9" r="1.8" fill="#fff"/></g>`;
  const gura = zambet ? `<path d="M-7 15 q7 6 14 0" stroke="#2a1a10" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M-5 15 h10" stroke="#2a1a10" stroke-width="2.4" stroke-linecap="round"/>`;
  const f = funda ? `<g transform="translate(26 -34) rotate(18)"><path d="M0 0 l-12 -8 v16 z M0 0 l12 -8 v16 z" fill="${funda}"/><circle r="4" fill="${funda}" stroke="#0003"/></g>` : '';
  return `<circle cx="-30" cy="-30" r="14" fill="${blana}"/><circle cx="30" cy="-30" r="14" fill="${blana}"/>
<circle cx="-30" cy="-30" r="7" fill="${bot}"/><circle cx="30" cy="-30" r="7" fill="${bot}"/>
<circle cx="0" cy="0" r="38" fill="${blana}"/><path d="M-38 4 a38 38 0 0 0 76 0 a38 30 0 0 1 -76 0" fill="${umbra}" opacity=".35"/>
<ellipse cx="0" cy="10" rx="18" ry="14" fill="${bot}"/><ellipse cx="0" cy="3" rx="7" ry="5" fill="#2a1a10"/><ellipse cx="-2" cy="1.5" rx="2" ry="1.2" fill="#fff" opacity=".6"/>
${och}${gura}
<ellipse cx="-24" cy="10" rx="6" ry="4" fill="#e78a7a" opacity=".45"/><ellipse cx="24" cy="10" rx="6" ry="4" fill="#e78a7a" opacity=".45"/>${f}`;
}
/** Ursulețul în picioare, privind înainte, centrat la tălpi în (x,y). */
export function ursInPicioare(x, y, s = 1, opt = {}) {
  const { blana = PALETA.ursBlana, umbra = PALETA.ursUmbra, bot = PALETA.ursBot } = opt;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="il-respira">
<ellipse cx="0" cy="0" rx="34" ry="6" fill="#000" opacity=".25"/>
<ellipse cx="-16" cy="-8" rx="13" ry="9" fill="${umbra}"/><ellipse cx="16" cy="-8" rx="13" ry="9" fill="${umbra}"/>
<ellipse cx="0" cy="-44" rx="32" ry="38" fill="${blana}"/><ellipse cx="0" cy="-38" rx="20" ry="24" fill="${bot}" opacity=".9"/>
<ellipse cx="-30" cy="-50" rx="10" ry="20" fill="${blana}" transform="rotate(20 -30 -50)"/><ellipse cx="30" cy="-50" rx="10" ry="20" fill="${blana}" transform="rotate(-20 30 -50)"/>
<g transform="translate(0 -104)">${capUrs(opt)}</g></g></g>`;
}
/** Ursulețul văzut din spate, la fereastră (cu nasul lipit de geam). */
export function ursDinSpate(x, y, s = 1) {
  const { ursBlana: b, ursUmbra: u } = PALETA;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="il-respira">
<ellipse cx="0" cy="0" rx="36" ry="6" fill="#000" opacity=".25"/>
<ellipse cx="0" cy="-42" rx="33" ry="38" fill="${b}"/><ellipse cx="0" cy="-12" rx="22" ry="10" fill="${u}" opacity=".5"/>
<circle cx="0" cy="-4" r="7" fill="${u}"/>
<ellipse cx="-31" cy="-62" rx="10" ry="22" fill="${b}" transform="rotate(-25 -31 -62)"/><ellipse cx="31" cy="-62" rx="10" ry="22" fill="${b}" transform="rotate(25 31 -62)"/>
<circle cx="-30" cy="-132" r="14" fill="${b}"/><circle cx="30" cy="-132" r="14" fill="${b}"/>
<circle cx="0" cy="-104" r="38" fill="${b}"/><path d="M-30 -86 a38 38 0 0 0 60 0" fill="${u}" opacity=".35"/></g></g>`;
}
/** Ursulețul în pat, sub pătura cu petice, cu capul pe pernă. ochi ca la capUrs. */
export function ursInPat(x, y, s = 1, { ochi = 'deschisi', zzz = false } = {}) {
  const petice = ['#e07a6a', '#f2c46d', '#7fb38f', '#8aa6e0', '#d99ac2', '#f0a36b'];
  let p = '';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) p += `<rect x="${-96 + c * 32}" y="${-6 + r * 26}" width="32" height="26" fill="${petice[(c + r * 2) % 6]}"/>`;
  const z = zzz ? `<g transform="translate(-14 -112)" font-family="Georgia,serif" font-weight="700" fill="#e9eeff">
<text class="il-z" x="0" y="0" font-size="20">z</text><text class="il-z" style="animation-delay:1.2s" x="10" y="-6" font-size="26">z</text><text class="il-z" style="animation-delay:2.4s" x="22" y="-14" font-size="32">Z</text></g>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
<rect x="-116" y="-70" width="16" height="104" rx="5" fill="${PALETA.lemnInchis}"/><circle cx="-108" cy="-74" r="10" fill="${PALETA.lemnInchis}"/>
<rect x="100" y="-30" width="16" height="64" rx="5" fill="${PALETA.lemnInchis}"/><circle cx="108" cy="-34" r="10" fill="${PALETA.lemnInchis}"/>
<rect x="-104" y="0" width="208" height="30" rx="6" fill="${PALETA.lemn}"/>
<ellipse cx="-58" cy="-30" rx="40" ry="18" fill="#f4efe6"/><ellipse cx="-58" cy="-26" rx="40" ry="12" fill="#e4dccd"/>
<g transform="translate(-56 -58) scale(.78)">${capUrs({ ochi })}</g>
<g class="il-respira"><path d="M-104 -8 Q-60 -28 0 -24 Q60 -22 104 -10 V44 H-104 Z" fill="#c9634f"/>
<clipPath id="pt${++nrId}"><path d="M-100 -6 Q-60 -24 0 -20 Q60 -18 100 -8 V44 H-100 Z"/></clipPath>
<g clip-path="url(#pt${nrId})" opacity=".95">${p}</g>
<path d="M-100 -6 Q-60 -24 0 -20 Q60 -18 100 -8" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/>
<ellipse cx="-40" cy="-22" rx="11" ry="7" fill="${PALETA.ursBlana}"/></g>
${z}</g>`;
}
/** Mama ursoaică, aplecată ușor, cu o pătură sau cu laba întinsă. */
export function mamaUrs(x, y, s = 1, { ochi = 'deschisi' } = {}) {
  const b = PALETA.ursMama;
  const u = PALETA.ursMamaUmbra;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="il-respira">
<ellipse cx="0" cy="0" rx="44" ry="7" fill="#000" opacity=".25"/>
<ellipse cx="-20" cy="-9" rx="16" ry="10" fill="${u}"/><ellipse cx="20" cy="-9" rx="16" ry="10" fill="${u}"/>
<ellipse cx="0" cy="-58" rx="42" ry="52" fill="${b}"/>
<path d="M-34 -78 Q0 -60 34 -78 L30 -10 Q0 4 -30 -10 Z" fill="#f3e2c4"/><path d="M-34 -78 Q0 -60 34 -78" fill="none" stroke="#d98a8a" stroke-width="4"/>
<circle cx="-12" cy="-48" r="3" fill="#d98a8a"/><circle cx="10" cy="-36" r="3" fill="#d98a8a"/><circle cx="-4" cy="-24" r="3" fill="#d98a8a"/>
<ellipse cx="-44" cy="-62" rx="12" ry="26" fill="${b}" transform="rotate(30 -44 -62)"/>
<ellipse cx="46" cy="-74" rx="12" ry="28" fill="${b}" transform="rotate(-62 46 -74)"/>
<g transform="translate(6 -134) rotate(-10) scale(1.08)">${capUrs({ ochi, blana: b, umbra: u, funda: '#d98a8a' })}</g></g></g>`;
}
/** Borcanul cu miere, pe raft. */
export function borcanMiere(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -30 h28 v4 q6 4 6 12 v18 q0 8 -8 8 h-24 q-8 0 -8 -8 v-18 q0 -8 6 -12 z" fill="#f2a93b" opacity=".95"/>
<rect x="-16" y="-36" width="32" height="8" rx="2" fill="#c97b3a"/><path d="M-16 -32 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="#f2a93b"/>
<rect x="-10" y="-18" width="20" height="12" rx="2" fill="#fff4d6"/><path d="M-6 -12 h12" stroke="#c97b3a" stroke-width="2"/>
<ellipse cx="-8" cy="-16" rx="3" ry="6" fill="#fff" opacity=".35"/></g>`;
}
/** Bufnița pe o creangă. ochi: 'deschisi' | 'inchisi'. */
export function bufnita(x, y, s = 1, { ochi = 'deschisi' } = {}) {
  const o = ochi === 'inchisi'
    ? '<path d="M-14 -34 q6 5 12 0 M2 -34 q6 5 12 0" stroke="#3a2a1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : '<circle cx="-8" cy="-34" r="9" fill="#fff8e6"/><circle cx="8" cy="-34" r="9" fill="#fff8e6"/><g class="il-clipire"><circle cx="-8" cy="-34" r="5" fill="#2a1a10"/><circle cx="8" cy="-34" r="5" fill="#2a1a10"/><circle cx="-6.5" cy="-35.5" r="1.6" fill="#fff"/><circle cx="9.5" cy="-35.5" r="1.6" fill="#fff"/></g>';
  return `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-70 4 Q0 -6 70 8" stroke="#4a3020" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 4 q12 -14 26 -14" stroke="#4a3020" stroke-width="4" fill="none"/>
<ellipse cx="54" cy="-12" rx="8" ry="4" fill="#2c614b" transform="rotate(-20 54 -12)"/>
<g class="il-respira"><ellipse cx="0" cy="-22" rx="22" ry="26" fill="#8c6a4a"/><ellipse cx="0" cy="-16" rx="14" ry="17" fill="#d9c09a"/>
<path d="M-6 -12 l6 4 l6 -4 M-6 -4 l6 4 l6 -4" stroke="#a5875f" stroke-width="1.6" fill="none"/>
<path d="M-18 -50 l6 10 l6 -6 z M18 -50 l-6 10 l-6 -6 z" fill="#8c6a4a"/>${o}<path d="M-3 -26 l3 5 l3 -5 z" fill="#e8a23c"/>
<path d="M-8 2 v5 M-4 2 v5 M4 2 v5 M8 2 v5" stroke="#e8a23c" stroke-width="2"/></g></g>`;
}

// ---------------------------------------------------------------- camera (înăuntru)
/** Camera de lemn a ursulețului: peretele din bârne, podeaua, fereastra mare (cu ce se vede afară) și raftul. */
export function camera({ afara = '', fereastra = { x: 230, y: 40, w: 140, h: 120 }, raft = true, lampa = true } = {}) {
  const f = fereastra;
  const cid = id('fer');
  const barne = Array.from({ length: 13 }, (_, i) => `<rect x="0" y="${i * 18}" width="400" height="17" fill="${i % 2 ? '#7a4b2a' : '#86532f'}"/><circle cx="${(i * 71) % 400}" cy="${i * 18 + 8}" r="2.4" fill="#5f3a20" opacity=".6"/>`).join('');
  return `<defs><clipPath id="${cid}"><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="10"/></clipPath>
<radialGradient id="${cid}l" cx=".25" cy=".35" r=".8"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="240" fill="#5f3a20"/>${barne}
${lampa ? `<g class="il-licar"><rect x="0" y="0" width="400" height="300" fill="url(#${cid}l)"/></g>` : ''}
<rect x="0" y="234" width="400" height="66" fill="#5e3a22"/><path d="M0 234 H400" stroke="#3f2615" stroke-width="3"/>
${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 56} 234 L${i * 56 - 30} 300" stroke="#4d2f1b" stroke-width="2"/>`).join('')}
<ellipse cx="150" cy="268" rx="120" ry="22" fill="#b5584a" opacity=".9"/><ellipse cx="150" cy="268" rx="96" ry="15" fill="none" stroke="#f2c46d" stroke-width="3" stroke-dasharray="6 5"/>
<g clip-path="url(#${cid})">${afara}</g>
<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="10" fill="none" stroke="#4a2c17" stroke-width="9"/>
<line x1="${f.x + f.w / 2}" y1="${f.y}" x2="${f.x + f.w / 2}" y2="${f.y + f.h}" stroke="#4a2c17" stroke-width="6"/><line x1="${f.x}" y1="${f.y + f.h / 2}" x2="${f.x + f.w}" y2="${f.y + f.h / 2}" stroke="#4a2c17" stroke-width="6"/>
<rect x="${f.x - 10}" y="${f.y + f.h + 2}" width="${f.w + 20}" height="9" rx="3" fill="#4a2c17"/>
<path d="M${f.x - 18} ${f.y - 10} Q${f.x + 8} ${f.y + f.h / 2} ${f.x - 4} ${f.y + f.h + 10} L${f.x - 22} ${f.y + f.h + 10} Z" fill="#6a8fc9"/>
<path d="M${f.x + f.w + 18} ${f.y - 10} Q${f.x + f.w - 8} ${f.y + f.h / 2} ${f.x + f.w + 4} ${f.y + f.h + 10} L${f.x + f.w + 22} ${f.y + f.h + 10} Z" fill="#6a8fc9"/>
<rect x="${f.x - 26}" y="${f.y - 14}" width="${f.w + 52}" height="6" rx="3" fill="#3a2212"/>
${raft ? `<rect x="22" y="78" width="110" height="7" rx="2" fill="#4a2c17"/>${borcanMiere(48, 76, 0.8)}<rect x="74" y="56" width="10" height="20" fill="#7fb38f"/><rect x="86" y="52" width="9" height="24" fill="#8aa6e0"/><rect x="97" y="58" width="11" height="18" fill="#e07a6a"/>` : ''}`;
}

/** Pagina întreagă: învelește desenul într-un SVG care umple ecranul. */
export function pagina(continut, { eticheta = '' } = {}) {
  return `<svg class="il-pagina" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${eticheta.replace(/"/g, '')}" xmlns="http://www.w3.org/2000/svg">${STIL}${continut}</svg>`;
}

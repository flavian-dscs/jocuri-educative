// Scenele animate ale poveștilor adevărate: un peisaj desenat (munte, mare, cetate…) și, peste el, emoji care se mișcă.
// Scena unei pagini e un șir: „@munte 🐑> 🧑‍🌾 ☀️^”.
//   @nume    peisajul din spate (vezi FUNDALURI)
//   emoji>   merge spre dreapta și înapoi      emoji<   merge spre stânga și înapoi
//   emoji~   se leagănă pe valuri               emoji!   se ciocnește (luptă, lovitură de ciocan)
//   emoji^   urcă încet (soarele, zidurile)     emoji*   sclipește
//   emoji+   crește (o plantă, un copac)        fără semn: plutește ușor
// Desenele sunt făcute aici, în cod (forme simple); nu sunt fotografii și nu arată oameni adevărați.
export const MISCARI = { '>': 'dreapta', '<': 'stanga', '~': 'valuri', '!': 'lupta', '^': 'urca', '*': 'sclipeste', '+': 'creste' };

const cer = (a, b) => `<defs><linearGradient id="adc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="220" fill="url(#adc)"/>`;
const nori = '<g class="ad-nori" fill="#fff" opacity=".85"><ellipse cx="70" cy="40" rx="30" ry="11"/><ellipse cx="92" cy="34" rx="20" ry="10"/><ellipse cx="300" cy="28" rx="26" ry="9"/><ellipse cx="320" cy="23" rx="16" ry="8"/></g>';
const soare = '<circle class="ad-soare" cx="345" cy="45" r="20" fill="#ffd34d"/>';
const munti = (z = '#7d8aa6') => `<polygon points="0,170 60,80 110,140 170,50 240,150 300,70 360,130 400,95 400,220 0,220" fill="${z}"/><polygon points="170,50 152,82 166,76 178,86 190,74" fill="#fff"/><polygon points="300,70 286,94 298,89 308,97 318,88" fill="#fff"/><polygon points="60,80 48,100 60,96 70,102" fill="#fff"/>`;
const iarba = (y = 180, c = '#7cc36a') => `<rect y="${y}" width="400" height="${220 - y}" fill="${c}"/>`;
const brad = (x, y, s = 1, c = '#2f6b3a') => `<polygon points="${x},${y - 46 * s} ${x - 16 * s},${y} ${x + 16 * s},${y}" fill="${c}"/><rect x="${x - 2 * s}" y="${y}" width="${4 * s}" height="${8 * s}" fill="#6b4a2b"/>`;
const valuri = (y, c) => `<g class="ad-valuri"><path d="M-40 ${y} q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V220 H-40 Z" fill="${c}"/></g>`;

const FUNDALURI = {
  munte: () => cer('#9fd3ff', '#e8f5ff') + nori + munti() + iarba(178, '#6db35c'),
  deal: () => cer('#a8dcff', '#f0f9ff') + nori + soare + '<path d="M0 150 Q80 100 160 145 T320 135 T400 140 V220 H0Z" fill="#8fcf72"/><path d="M0 180 Q100 140 200 175 T400 170 V220 H0Z" fill="#6fb85a"/>',
  camp: () => cer('#ffe7a8', '#fff8e1') + soare + '<rect y="140" width="400" height="80" fill="#e7b93c"/>' + Array.from({ length: 9 }, (_, i) => `<path d="M${-40 + i * 55} 220 L${150 + i * 14} 140" stroke="#c9952a" stroke-width="3"/>`).join(''),
  stepa: () => cer('#ffd9a0', '#fff3dd') + soare + '<rect y="160" width="400" height="60" fill="#d8b56a"/>' + Array.from({ length: 14 }, (_, i) => `<path d="M${12 + i * 29} 175 l-5 -14 M${12 + i * 29} 175 l5 -15 M${12 + i * 29} 175 l0 -17" stroke="#a88a3e" stroke-width="2"/>`).join(''),
  padure: () => cer('#bfe7c0', '#eefaf0') + nori + iarba(176, '#5d9e4e') + [30, 75, 120, 170, 215, 260, 310, 355, 390].map((x, i) => brad(x, 178 - (i % 2) * 6, 1.1 + (i % 3) * 0.25, i % 2 ? '#2f6b3a' : '#3c8048')).join(''),
  mare: () => cer('#8fd0ff', '#dff2ff') + nori + soare + valuri(150, '#3d8ed8') + valuri(170, '#2a6fb5') + '<path d="M0 205 Q200 190 400 205 V220 H0Z" fill="#f3dca2"/>',
  rau: () => cer('#a8dcff', '#eef8ff') + nori + iarba(140, '#7cc36a') + '<path class="ad-apa" d="M0 200 C90 170 140 210 220 180 S350 160 400 175 V220 H0Z" fill="#4a9be0"/>',
  delta: () => cer('#ffd6a8', '#fff1df') + soare + valuri(160, '#4f9fcf') + Array.from({ length: 22 }, (_, i) => `<path class="ad-stuf" style="--i:${i % 5}" d="M${6 + i * 18} 220 Q${10 + i * 18} 170 ${4 + i * 18} ${150 + (i % 4) * 6}" stroke="#8a7a3a" stroke-width="3" fill="none"/>`).join(''),
  lac: () => cer('#b5e0ff', '#eaf7ff') + nori + '<path d="M0 120 Q100 70 200 90 T400 110 V220 H0Z" fill="#4f8a43"/>' + '<ellipse class="ad-apa" cx="200" cy="175" rx="150" ry="32" fill="#3f8fd0"/>' + [40, 85, 315, 360].map((x) => brad(x, 150, 1, '#2f6b3a')).join(''),
  cetate: () => cer('#b7d6f5', '#eef5fd') + nori + '<path d="M0 190 Q200 130 400 190 V220 H0Z" fill="#7aa95f"/><rect x="90" y="110" width="220" height="70" fill="#b9a98c"/>' + Array.from({ length: 11 }, (_, i) => `<rect x="${90 + i * 20}" y="100" width="12" height="12" fill="#b9a98c"/>`).join('') + '<rect x="70" y="85" width="40" height="95" fill="#a89878"/><rect x="290" y="85" width="40" height="95" fill="#a89878"/><path d="M182 180 V145 a18 18 0 0 1 36 0 V180Z" fill="#5a4630"/>',
  oras: () => cer('#ffe3b8', '#fff7ea') + soare + iarba(185, '#cfc29a') + '<polygon points="110,95 200,60 290,95" fill="#e9dfc8"/><rect x="110" y="95" width="180" height="10" fill="#ddd2b8"/>' + [120, 150, 180, 210, 240, 270].map((x) => `<rect x="${x}" y="105" width="12" height="75" fill="#efe6d2"/>`).join('') + '<rect x="105" y="180" width="190" height="8" fill="#d6caa9"/>',
  sat: () => cer('#a8dcff', '#f2faff') + nori + soare + iarba(170, '#86c56c') + [[60, 140], [190, 132], [310, 142]].map(([x, y]) => `<rect x="${x}" y="${y}" width="60" height="40" fill="#f6efe0"/><polygon points="${x - 8},${y} ${x + 30},${y - 28} ${x + 68},${y}" fill="#a0522d"/><rect x="${x + 24}" y="${y + 16}" width="12" height="24" fill="#7a5230"/>`).join(''),
  pestera: () => '<rect width="400" height="220" fill="#2b2a33"/><path d="M40 220 V120 Q200 -10 360 120 V220Z" fill="#4a4757"/>' + [80, 120, 165, 210, 255, 300].map((x, i) => `<polygon points="${x - 7},40 ${x + 7},40 ${x},${70 + (i % 3) * 14}" fill="#6a6678"/>`).join('') + '<rect y="200" width="400" height="20" fill="#3a3844"/>',
  cer: () => cer('#7cc4ff', '#e6f5ff') + nori + soare,
  desert: () => cer('#ffcf8a', '#fff1d6') + soare + '<path d="M0 170 Q70 130 150 165 T300 150 T400 160 V220 H0Z" fill="#e8bf6a"/><path d="M0 195 Q120 160 230 190 T400 185 V220 H0Z" fill="#d9a94f"/>',
  spatiu: () => '<rect width="400" height="220" fill="#0b1230"/>' + [[30, 40], [80, 120], [130, 30], [175, 170], [240, 60], [290, 140], [350, 35], [380, 180], [60, 190], [205, 110]].map(([x, y], i) => `<circle class="ad-stea" style="animation-delay:${i * 0.3}s" cx="${x}" cy="${y}" r="${1.5 + (i % 3) * 0.6}" fill="#fff"/>`).join('') + '<circle cx="320" cy="200" r="70" fill="#3b78c4"/><path d="M270 170 q25 -15 45 5 t40 -5" stroke="#5fb35f" stroke-width="12" fill="none" opacity=".8"/>',
  casa: () => '<rect width="400" height="220" fill="#fbe9d0"/><rect y="170" width="400" height="50" fill="#c8915a"/>' + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 50} 170 V220" stroke="#b07c48" stroke-width="2"/>`).join('') + '<rect x="250" y="40" width="100" height="80" rx="4" fill="#bfe6ff" stroke="#fff" stroke-width="6"/><path d="M300 40 V120 M250 80 H350" stroke="#fff" stroke-width="4"/>',
  atelier: () => '<rect width="400" height="220" fill="#e3e8ee"/><rect y="175" width="400" height="45" fill="#8a96a3"/><rect x="40" y="135" width="320" height="14" fill="#a0703f"/><rect x="55" y="149" width="10" height="26" fill="#7d5530"/><rect x="335" y="149" width="10" height="26" fill="#7d5530"/>' + [[70, 50], [130, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#9aa6b3" stroke-width="8" stroke-dasharray="7 5"/>`).join('') + '<rect x="230" y="30" width="130" height="80" fill="#cfd6de" stroke="#b5bec8" stroke-width="4"/>',
  biserica: () => cer('#a8dcff', '#f2faff') + nori + soare + iarba(180, '#7fbf66') + '<rect x="150" y="100" width="100" height="80" fill="#f4ede0"/><polygon points="140,100 200,62 260,100" fill="#8a4b2a"/><rect x="185" y="40" width="30" height="40" fill="#f4ede0"/><polygon points="180,40 200,22 220,40" fill="#8a4b2a"/><path d="M200 6 V22 M193 12 H207" stroke="#c9a227" stroke-width="3"/><path d="M188 180 V150 a12 12 0 0 1 24 0 V180Z" fill="#6b4a2e"/>',
  castel: () => cer('#b7d6f5', '#eef5fd') + nori + munti() + iarba(185, '#6db35c') + '<rect x="130" y="95" width="140" height="90" fill="#d9c9a8"/><rect x="110" y="70" width="35" height="115" fill="#cbb994"/><rect x="255" y="70" width="35" height="115" fill="#cbb994"/><polygon points="105,70 127,35 150,70" fill="#7b3f3f"/><polygon points="250,70 272,35 295,70" fill="#7b3f3f"/><polygon points="170,95 200,55 230,95" fill="#7b3f3f"/><path d="M188 185 V160 a12 12 0 0 1 24 0 V185Z" fill="#5a4630"/>',
  noapte: () => cer('#0f1b3d', '#2b3f78') + '<circle cx="330" cy="45" r="18" fill="#fff6c8"/>' + [[40, 30], [90, 60], [150, 25], [210, 55], [260, 30], [370, 90]].map(([x, y]) => `<circle class="ad-stea" cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('') + munti('#2c3557'),
};
export const NUME_FUNDALURI = Object.keys(FUNDALURI);

/** Desfăcut: { fundal, actori: [{ e, m }] } dintr-un șir de scenă. */
export function citesteScena(scena) {
  let fundal = null;
  const actori = [];
  for (const t of String(scena || '').split(/\s+/).filter(Boolean)) {
    if (t.startsWith('@')) fundal = t.slice(1);
    else {
      const m = MISCARI[t.slice(-1)];
      actori.push({ e: m ? t.slice(0, -1) : t, m: m || 'pluteste' });
    }
  }
  return { fundal, actori };
}

/** Elementul scenei (are nevoie de h din ui.js). */
export function scenaAdevarata(h, scena, cheie = '') {
  const { fundal, actori } = citesteScena(scena);
  const fundalEl = h('div', { class: 'ad-fundal', 'aria-hidden': 'true' });
  // desenele sunt constante din acest fișier, nu text venit din afară
  fundalEl.innerHTML = `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">${(FUNDALURI[fundal] || FUNDALURI.cer)()}</svg>`;
  const marime = actori.length <= 2 ? 'a2' : actori.length <= 4 ? 'a4' : 'a6';
  return h('div', { class: `ad-teatru ${marime}` }, fundalEl,
    h('div', { class: 'ad-actori' }, actori.map(({ e, m }, i) => h('span', { class: `ad-actor ad-m-${m}`, style: { '--i': String(i), '--d': `${2.4 + ((cheie.length + i * 7) % 9) / 4}s` } }, e))));
}

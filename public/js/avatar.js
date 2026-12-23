// Avatarul elevului: un personaj desenat în SVG, care arată tot mai bine pe măsură ce crește nivelul.
// Toți elevii pornesc la fel; diferă doar fata / băiatul.

export const TIERS = [
  { from: 1, name: 'Începător', shirt: '#9aa3b2', cape: null, item: 'Tricou simplu' },
  { from: 3, name: 'Ucenic', shirt: '#4f8df0', cape: null, item: 'Tricou cu stea' },
  { from: 5, name: 'Explorator', shirt: '#2fa36b', cape: null, item: 'Șapcă / bentiță cu floare' },
  { from: 8, name: 'Cavaler', shirt: '#e0524a', cape: '#b3261e', item: 'Mantie și scut' },
  { from: 12, name: 'Campion', shirt: '#3b6fd6', cape: '#1f4aa0', item: 'Medalie de aur' },
  { from: 16, name: 'Erou', shirt: '#7c4dde', cape: '#5a2fb8', item: 'Aripi' },
  { from: 20, name: 'Legendă', shirt: '#1e2a4a', cape: '#f5a524', item: 'Coroană și aură' },
];

export function tierIndex(level) {
  let t = 0;
  TIERS.forEach((tier, i) => {
    if (level >= tier.from) t = i;
  });
  return t;
}

let uid = 0;
// Garderoba: culorile și obiectele cumpărate cu bănuți (vezi server/garderoba.js).
const PIELE = { 'piele-1': ['#f6c9a0', '#e9b285'], 'piele-2': ['#e3b085', '#cf9a6c'], 'piele-3': ['#c68a5e', '#ad7349'], 'piele-4': ['#8d5a3b', '#774a2f'] };
const PAR = { 'par-negru': '#1f1a1a', 'par-blond': '#e8c15a', 'par-roscat': '#c4521e', 'par-albastru': '#3b82f6', 'par-roz': '#f472b6', 'par-verde': '#22c55e' };
const TRICOU = { 'tricou-rosu': '#e0524a', 'tricou-portocaliu': '#f08a24', 'tricou-galben': '#f2c230', 'tricou-verde': '#2fa36b', 'tricou-turcoaz': '#14b8a6', 'tricou-mov': '#8b5cf6', 'tricou-negru': '#2b2f3a' };
const heart = (x, y, r, fill) => `<path d="M${x} ${y + r * 0.9} C${x - r * 1.6} ${y - r * 0.2} ${x - r * 0.7} ${y - r * 1.3} ${x} ${y - r * 0.35} C${x + r * 0.7} ${y - r * 1.3} ${x + r * 1.6} ${y - r * 0.2} ${x} ${y + r * 0.9} Z" fill="${fill}"/>`;

function star(cx, cy, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
}

/** Returnează codul SVG al avatarului. */
export function avatarSVG({ gender = 'M', level = 1, tinuta } = {}) {
  const id = `av${++uid}`;
  const T = tinuta || {};
  const t = tierIndex(level);
  const tier = { ...TIERS[t] };
  if (TRICOU[T.tricou]) tier.shirt = TRICOU[T.tricou];
  if (T.tricou === 'tricou-auriu') tier.shirt = `url(#${id}gold)`;
  const [SKIN, SKIN_SHADE] = PIELE[T.piele] || PIELE['piele-1'];
  const girl = gender === 'F';
  const hair = T.par === 'par-curcubeu' ? `url(#${id}rb)` : PAR[T.par] || (girl ? '#7a3e1d' : '#4a2c17');
  if (T.spate) tier.cape = null;
  const gold = '#f5b82e';
  const parts = [];

  parts.push(`<defs>
    <radialGradient id="${id}aura"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e09a12"/></linearGradient>
    <linearGradient id="${id}wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9f2"/></linearGradient>
    <linearGradient id="${id}rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ef4444"/><stop offset=".25" stop-color="#f59e0b"/><stop offset=".5" stop-color="#22c55e"/><stop offset=".75" stop-color="#3b82f6"/><stop offset="1" stop-color="#a855f7"/></linearGradient>
    <radialGradient id="${id}fl" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#e0f2fe"/><stop offset=".5" stop-color="#38bdf8"/><stop offset="1" stop-color="#2563eb"/></radialGradient>
  </defs>`);
  const efectTier = !T.efect;

  // Efecte în spate
  if (T.efect === 'aura-curcubeu') ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'].forEach((c, i) => parts.push(`<circle cx="60" cy="72" r="${58 - i * 5}" fill="none" stroke="${c}" stroke-width="4" opacity=".45"/>`));
  if (T.efect === 'aura-campion') {
    for (let k = 0; k < 12; k++) parts.push(`<path d="M60 72 L${60 + 64 * Math.cos((k * Math.PI) / 6 - 0.13)} ${72 + 64 * Math.sin((k * Math.PI) / 6 - 0.13)} L${60 + 64 * Math.cos((k * Math.PI) / 6 + 0.13)} ${72 + 64 * Math.sin((k * Math.PI) / 6 + 0.13)} Z" fill="#fde68a" opacity=".55"/>`);
    parts.push(`<circle cx="60" cy="72" r="56" fill="none" stroke="#f5b82e" stroke-width="4" opacity=".7"/><circle cx="60" cy="72" r="48" fill="none" stroke="#fde68a" stroke-width="2" opacity=".8"/>`);
  }
  if (T.efect === 'flacari') {
    for (const [x, hgt] of [[16, 46], [30, 60], [90, 60], [104, 46], [60, 24]]) parts.push(`<path d="M${x - 10} 140 Q${x - 12} ${140 - hgt * 0.6} ${x} ${140 - hgt} Q${x + 12} ${140 - hgt * 0.6} ${x + 10} 140 Z" fill="url(#${id}fl)" opacity=".85"/>`);
  }

  // Obiecte pe spate (din garderobă)
  if (T.spate === 'mantie-rosie' || T.spate === 'mantie-albastra') {
    const c = T.spate === 'mantie-rosie' ? ['#d93a32', '#a3221b'] : ['#3b6fd6', '#1f4aa0'];
    parts.push(`<path d="M40 82 L80 82 L100 132 Q60 142 20 132 Z" fill="${c[0]}"/><path d="M60 84 L60 138" stroke="${c[1]}" stroke-width="2" opacity=".5"/>`);
  }
  if (T.spate === 'mantie-aurie') parts.push(`<path d="M38 82 L82 82 L104 134 Q60 144 16 134 Z" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1.5"/><path d="M16 134 Q60 144 104 134" fill="none" stroke="#b91c1c" stroke-width="3"/>${star(30, 122, 4, '#fff7cc')}${star(90, 122, 4, '#fff7cc')}`);
  if (T.spate === 'aripi-aurii') {
    const w = 'M42 90 C18 60 -2 70 4 100 C12 94 18 98 22 104 C16 110 26 118 42 106 Z';
    parts.push(`<path d="${w}" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1.5"/>`, `<path d="${w}" transform="translate(120 0) scale(-1 1)" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1.5"/>`);
    parts.push(`<path d="M36 88 C24 76 14 78 12 90 M34 96 C24 90 16 94 14 100" fill="none" stroke="#fff7cc" stroke-width="1.5" opacity=".8"/><path d="M84 88 C96 76 106 78 108 90 M86 96 C96 90 104 94 106 100" fill="none" stroke="#fff7cc" stroke-width="1.5" opacity=".8"/>`);
  }
  if (T.spate === 'aripi-fluture') {
    for (const sx of [1, -1]) {
      const g = sx === 1 ? '' : ' transform="translate(120 0) scale(-1 1)"';
      parts.push(`<g${g}><ellipse cx="22" cy="78" rx="20" ry="16" fill="#f472b6" stroke="#be185d" stroke-width="1.5" transform="rotate(-25 22 78)"/><ellipse cx="26" cy="104" rx="13" ry="10" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.5" transform="rotate(20 26 104)"/><circle cx="20" cy="76" r="5" fill="#fde68a"/></g>`);
    }
  }
  if (T.spate === 'aripi-dragon') {
    const w = 'M44 88 L6 58 L12 74 L2 78 L14 90 L4 98 L20 104 L16 114 L42 104 Z';
    parts.push(`<path d="${w}" fill="#16a34a" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>`, `<path d="${w}" transform="translate(120 0) scale(-1 1)" fill="#16a34a" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>`);
  }
  if (T.spate === 'rucsac-reactie') {
    for (const x of [18, 90]) parts.push(`<path d="M${x + 2} 112 Q${x + 6} 132 ${x + 6} 136 Q${x + 6} 132 ${x + 10} 112 Z" fill="url(#${id}fl)"/><rect x="${x}" y="76" width="12" height="38" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/><rect x="${x}" y="84" width="12" height="4" fill="#ef4444"/>`);
  }
  if (T.spate === 'rucsac') parts.push(`<rect x="31" y="78" width="58" height="40" rx="10" fill="#8b5a2b"/>`);

  // Aură (Legendă)
  if (t >= 6 && efectTier) parts.push(`<circle cx="60" cy="72" r="62" fill="url(#${id}aura)"/>`);

  // Aripi (Erou+)
  if (t >= 5 && !T.spate) {
    const wing = 'M42 90 C22 68 4 76 8 98 C14 94 20 98 24 102 C20 108 28 114 42 106 Z';
    parts.push(`<path d="${wing}" fill="url(#${id}wing)" stroke="#aebbe0" stroke-width="1.5"/>`);
    parts.push(`<path d="${wing}" transform="translate(120 0) scale(-1 1)" fill="url(#${id}wing)" stroke="#aebbe0" stroke-width="1.5"/>`);
  }

  // Mantie (Cavaler+)
  if (tier.cape) {
    parts.push(`<path d="M40 82 L80 82 L96 128 Q60 138 24 128 Z" fill="${tier.cape}"/>`);
    if (t >= 4) parts.push(`<path d="M24 128 Q60 138 96 128" fill="none" stroke="${gold}" stroke-width="3"/>`);
  }

  // Păr lung în spate (fată)
  if (girl) {
    parts.push(`<path d="M22 50 C19 -2 101 -2 98 50 L100 94 C94 99 86 95 86 88 L86 62 L34 62 L34 88 C34 95 26 99 20 94 Z" fill="${hair}"/>`);
  }

  // Picioare și încălțări
  const legs = girl ? SKIN : '#3b4660';
  parts.push(`<rect x="45" y="110" width="12" height="18" rx="5" fill="${legs}"/>`);
  parts.push(`<rect x="63" y="110" width="12" height="18" rx="5" fill="${legs}"/>`);
  const shoe = t >= 4 ? `url(#${id}gold)` : t >= 2 ? '#e0524a' : '#59627a';
  parts.push(`<ellipse cx="50" cy="129" rx="9" ry="5" fill="${shoe}"/><ellipse cx="70" cy="129" rx="9" ry="5" fill="${shoe}"/>`);

  // Brațe
  parts.push(`<rect x="27" y="84" width="13" height="25" rx="6.5" fill="${tier.shirt}"/>`);
  parts.push(`<rect x="80" y="84" width="13" height="25" rx="6.5" fill="${tier.shirt}"/>`);
  parts.push(`<circle cx="33.5" cy="110" r="6" fill="${SKIN}"/><circle cx="86.5" cy="110" r="6" fill="${SKIN}"/>`);

  // Corp
  parts.push(`<rect x="38" y="80" width="44" height="34" rx="12" fill="${tier.shirt}"/>`);
  if (girl) parts.push(`<path d="M37 104 L83 104 L89 121 Q60 126 31 121 Z" fill="${t >= 6 ? `url(#${id}gold)` : '#e86a9a'}"/>`);
  else parts.push(`<rect x="38" y="104" width="44" height="9" rx="3" fill="#3b4660"/>`);
  if (T.spate === 'rucsac' || T.spate === 'rucsac-reactie') parts.push(`<rect x="43" y="80" width="5" height="26" rx="2" fill="#5b3a1a"/><rect x="72" y="80" width="5" height="26" rx="2" fill="#5b3a1a"/>`);
  if (t >= 4 && !girl) parts.push(`<rect x="38" y="103" width="44" height="4" fill="url(#${id}gold)"/>`);

  // Emblema de pe tricou
  if (t === 1 || t === 2) parts.push(star(60, 94, 7, '#ffe27a'));
  if (t >= 3) {
    parts.push(`<path d="M52 87 L68 87 L68 96 Q68 103 60 106 Q52 103 52 96 Z" fill="${t >= 6 ? `url(#${id}gold)` : '#ffffff'}" stroke="${gold}" stroke-width="1.5"/>`);
    parts.push(star(60, 95, 4.5, t >= 6 ? '#1e2a4a' : tier.cape));
  }
  // Medalie (Campion+)
  if (t >= 4) {
    parts.push(`<path d="M50 80 L60 96 L70 80" fill="none" stroke="#e0524a" stroke-width="4"/>`);
    parts.push(`<circle cx="60" cy="99" r="6" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1"/>`);
  }

  // Cap
  parts.push(`<rect x="54" y="74" width="12" height="9" rx="3" fill="${SKIN_SHADE}"/>`);
  parts.push(`<circle cx="60" cy="50" r="32" fill="${SKIN}"/>`);
  parts.push(`<ellipse cx="28.5" cy="54" rx="4" ry="6" fill="${SKIN_SHADE}"/><ellipse cx="91.5" cy="54" rx="4" ry="6" fill="${SKIN_SHADE}"/>`);

  // Față
  parts.push(`<ellipse cx="48" cy="55" rx="4.2" ry="5.2" fill="#24283a"/><ellipse cx="72" cy="55" rx="4.2" ry="5.2" fill="#24283a"/>`);
  parts.push(`<circle cx="49.6" cy="53" r="1.6" fill="#fff"/><circle cx="73.6" cy="53" r="1.6" fill="#fff"/>`);
  if (girl) {
    parts.push(`<path d="M43 50 L41 47 M46 49 L45 45.5 M77 50 L79 47 M74 49 L75 45.5" stroke="#24283a" stroke-width="1.4" stroke-linecap="round"/>`);
  }
  parts.push(`<circle cx="41" cy="65" r="4.5" fill="#ff8f8f" opacity=".45"/><circle cx="79" cy="65" r="4.5" fill="#ff8f8f" opacity=".45"/>`);
  const smile = t >= 3 ? 'M51 65 Q60 75 69 65 Q60 70 51 65 Z' : 'M52 66 Q60 72 68 66';
  parts.push(t >= 3 ? `<path d="${smile}" fill="#b8434b"/>` : `<path d="${smile}" fill="none" stroke="#b8434b" stroke-width="2.4" stroke-linecap="round"/>`);

  // Păr (față): acoperă tot creștetul (altfel copiii par cheli), cu breton și o șuviță lucioasă
  if (girl) {
    parts.push(`<path d="M26 56 C21 2 99 2 94 56 C90 44 80 36 64 38 C60 42 54 42 50 38 C40 40 31 46 26 56 Z" fill="${hair}"/>`);
    parts.push(`<path d="M40 26 Q52 18 66 20" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>`);
  } else {
    parts.push(`<path d="M26 54 C21 4 99 4 94 54 C91 45 86 40 80 42 C77 36 70 34 64 38 C58 33 50 34 46 40 C40 37 33 42 30 48 C29 50 27 52 26 54 Z" fill="${hair}"/>`);
    if (!T.cap && t < 2) parts.push(`<path d="M56 18 Q60 10 66 14 M50 19 Q52 12 57 13" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>`); // moțul (nu iese de sub șapcă)
    parts.push(`<path d="M40 27 Q50 20 62 21" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>`);
  }

  // Ochelari / mască
  if (T.fata === 'ochelari-soare') parts.push(`<rect x="38" y="48" width="20" height="13" rx="5" fill="#1f2937"/><rect x="62" y="48" width="20" height="13" rx="5" fill="#1f2937"/><path d="M58 53 L62 53 M38 52 L29 49 M82 52 L91 49" stroke="#1f2937" stroke-width="2.5"/><path d="M42 51 L48 51" stroke="#fff" stroke-width="2" opacity=".6"/>`);
  if (T.fata === 'ochelari-rotunzi') parts.push(`<circle cx="48" cy="55" r="9" fill="#e0f2fe" fill-opacity=".25" stroke="#b45309" stroke-width="2.5"/><circle cx="72" cy="55" r="9" fill="#e0f2fe" fill-opacity=".25" stroke="#b45309" stroke-width="2.5"/><path d="M57 54 Q60 51 63 54 M39 54 L29 51 M81 54 L91 51" fill="none" stroke="#b45309" stroke-width="2.5"/>`);
  if (T.fata === 'masca-erou') parts.push(`<path fill-rule="evenodd" d="M30 52 Q32 44 46 46 Q60 50 74 46 Q88 44 90 52 Q88 62 74 62 Q66 61 60 57 Q54 61 46 62 Q32 62 30 52 Z M42 55 A6 5 0 1 0 54 55 A6 5 0 1 0 42 55 Z M66 55 A6 5 0 1 0 78 55 A6 5 0 1 0 66 55 Z" fill="#dc2626"/>`);
  if (T.fata === 'ochelari-inima') parts.push(heart(48, 55, 9, '#ec4899'), heart(72, 55, 9, '#ec4899'), `<path d="M57 53 L63 53" stroke="#be185d" stroke-width="2.5"/>`);

  // Accesorii pe cap (din garderobă)
  const cap = T.cap;
  if (cap === 'sapca') parts.push(`<path d="M29 44 C29 12 91 12 91 44 Q60 35 29 44 Z" fill="#2563eb"/><path d="M84 41 Q104 40 107 47 Q92 48 82 46 Z" fill="#1d4ed8"/><circle cx="60" cy="16" r="3" fill="#fff"/>`);
  if (cap === 'caciula') parts.push(`<path d="M28 44 C28 10 92 10 92 44 Z" fill="#e0524a"/><rect x="26" y="38" width="68" height="10" rx="5" fill="#fff"/><circle cx="60" cy="10" r="8" fill="#fff"/>`);
  if (cap === 'flori') {
    parts.push(`<path d="M30 40 Q60 14 90 40" fill="none" stroke="#4d7c0f" stroke-width="4" stroke-linecap="round"/>`);
    [[33, 38, '#f472b6'], [45, 27, '#facc15'], [60, 23, '#f87171'], [75, 27, '#a78bfa'], [87, 38, '#60a5fa']].forEach(([x, y, c]) => {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        parts.push(`<circle cx="${(x + 4 * Math.cos(a)).toFixed(1)}" cy="${(y + 4 * Math.sin(a)).toFixed(1)}" r="3.4" fill="${c}"/>`);
      }
      parts.push(`<circle cx="${x}" cy="${y}" r="2.4" fill="#fff7c2"/>`);
    });
  }
  if (cap === 'urechi-pisica') parts.push(`<path d="M30 40 Q60 14 90 40" fill="none" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/><path d="M32 34 L36 8 L52 24 Z M88 34 L84 8 L68 24 Z" fill="#1f2937"/><path d="M36 28 L38 15 L46 24 Z M84 28 L82 15 L74 24 Z" fill="#f9a8d4"/>`);
  if (cap === 'casti') parts.push(`<path d="M26 54 C24 10 96 10 94 54" fill="none" stroke="#24283a" stroke-width="6"/><rect x="18" y="44" width="14" height="22" rx="6" fill="#22d3ee" stroke="#24283a" stroke-width="3"/><rect x="88" y="44" width="14" height="22" rx="6" fill="#22d3ee" stroke="#24283a" stroke-width="3"/><path d="M25 64 Q30 76 44 72" fill="none" stroke="#24283a" stroke-width="3"/><circle cx="45" cy="72" r="3" fill="#24283a"/>`);
  if (cap === 'palarie-pirat') parts.push(`<path d="M20 34 Q60 46 100 34 Q92 6 60 4 Q28 6 20 34 Z" fill="#1f2937"/><path d="M20 34 Q60 46 100 34" fill="none" stroke="#f5b82e" stroke-width="3"/><circle cx="60" cy="20" r="6" fill="#fff"/><path d="M56 30 L64 34 M64 30 L56 34" stroke="#fff" stroke-width="2"/>`);
  if (cap === 'palarie-vrajitor') parts.push(`<path d="M36 32 L66 0 L84 32 Z" fill="#6d28d9"/><ellipse cx="60" cy="32" rx="36" ry="7" fill="#5b21b6"/><rect x="38" y="25" width="44" height="5" fill="#f5b82e"/>${star(62, 14, 5, '#fde68a')}${star(72, 22, 3, '#fde68a')}`);
  if (cap === 'coroana') parts.push(`<path d="M38 26 L42 6 L51 18 L60 2 L69 18 L78 6 L82 26 Z" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1.2"/><circle cx="60" cy="18" r="3" fill="#e0524a"/><circle cx="48" cy="21" r="2.2" fill="#3b74d6"/><circle cx="72" cy="21" r="2.2" fill="#2fa36b"/>`);
  if (cap === 'cununa-lauri') {
    const frunze = [];
    for (let k = 0; k < 7; k++) {
      const a = Math.PI + (k / 6) * Math.PI * 0.42; // partea stângă a frunții
      for (const sx of [1, -1]) {
        const x = 60 + sx * 34 * Math.cos(a);
        const y = 34 + 22 * Math.sin(a);
        const rot = sx * ((a * 180) / Math.PI - 180) + (sx === 1 ? -60 : 60);
        frunze.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.4" fill="${k % 2 ? '#2f9e44' : '#40c057'}" stroke="#1b5e20" stroke-width=".8" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
      }
    }
    parts.push(`<path d="M26 36 Q60 4 94 36" fill="none" stroke="#c47a00" stroke-width="2.5"/>${frunze.join('')}<circle cx="60" cy="13" r="3.5" fill="url(#${id}gold)" stroke="#c47a00"/>`);
  }
  if (cap === 'casca-cosmonaut') parts.push(`<circle cx="60" cy="50" r="40" fill="#bfe3ff" fill-opacity=".28" stroke="#e5e7eb" stroke-width="5"/><path d="M34 30 Q44 18 58 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><rect x="40" y="84" width="40" height="7" rx="3" fill="#cbd5e1"/>`);
  // uniformele din „De-a meseriile”
  if (cap === 'boneta-doctor') parts.push(`<path d="M29 43 C28 12 92 12 91 43 Z" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/><rect x="28" y="38" width="64" height="8" rx="4" fill="#e2e8f0"/><rect x="56" y="18" width="8" height="18" rx="1.5" fill="#e11d48"/><rect x="51" y="23" width="18" height="8" rx="1.5" fill="#e11d48"/>`);
  if (cap === 'casca-pompier') parts.push(`<path d="M28 44 C26 6 94 6 92 44 Z" fill="#dc2626"/><path d="M60 9 L60 42" stroke="#991b1b" stroke-width="3"/><path d="M16 43 Q60 55 104 43 Q102 51 60 53 Q18 51 16 43 Z" fill="#b91c1c"/><path d="M51 20 L69 20 L69 31 Q60 38 51 31 Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>`);
  if (cap === 'sapca-mecanic') parts.push(`<path d="M29 42 C29 12 91 12 91 42 Z" fill="#475569"/><path d="M33 41 Q60 35 87 41 Q86 50 60 50 Q34 50 33 41 Z" fill="#334155"/><circle cx="60" cy="27" r="6" fill="#f97316"/><path d="M57 27 L63 27 M60 24 L60 30" stroke="#fff" stroke-width="2"/>`);
  if (cap === 'chipiu-politist') parts.push(`<path d="M22 29 Q60 12 98 29 L90 40 L30 40 Z" fill="#1e3a8a"/><rect x="30" y="37" width="60" height="7" fill="#111827"/><path d="M34 43 Q60 51 86 43 L84 48 Q60 55 36 48 Z" fill="#0f172a"/><path d="M60 23 L65 27 L63 33 L57 33 L55 27 Z" fill="#fbbf24"/>`);
  if (cap === 'cozoroc-vanzator') parts.push(`<rect x="27" y="33" width="66" height="9" rx="4.5" fill="#16a34a"/><path d="M33 40 Q60 34 87 40 Q85 51 60 51 Q35 51 33 40 Z" fill="#15803d"/><circle cx="60" cy="37" r="3" fill="#fde047"/>`);
  if (cap === 'toca-profesor') parts.push(`<path d="M36 34 L84 34 L82 22 L38 22 Z" fill="#111827"/><path d="M60 6 L102 19 L60 32 L18 19 Z" fill="#1f2937"/><path d="M94 21 L94 38" stroke="#f5b82e" stroke-width="2"/><circle cx="94" cy="40" r="3.2" fill="#f5b82e"/>`);
  if (cap === 'chipiu-pilot') parts.push(`<path d="M22 29 Q60 12 98 29 L90 40 L30 40 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="30" y="37" width="60" height="7" fill="#111827"/><path d="M34 43 Q60 51 86 43 L84 48 Q60 55 36 48 Z" fill="#0f172a"/><path d="M46 29 Q53 24 60 29 Q67 24 74 29 Q67 32 60 31 Q53 32 46 29 Z" fill="#f5b82e"/><circle cx="60" cy="29" r="2.6" fill="#b45309"/>`);
  if (cap === 'sapca-sofer') parts.push(`<path d="M25 31 Q60 15 95 31 L90 42 L30 42 Z" fill="#1d4ed8"/><rect x="30" y="36" width="60" height="6" fill="#facc15"/><path d="M34 42 Q60 50 86 42 L84 47 Q60 54 36 47 Z" fill="#1e3a8a"/><rect x="55" y="24" width="10" height="7" rx="2" fill="#facc15"/>`);
  if (cap === 'toca-bucatar') parts.push(`<path d="M34 42 L34 26 Q22 24 25 13 Q29 3 42 7 Q48 -1 60 3 Q72 -1 78 7 Q91 3 95 13 Q98 24 86 26 L86 42 Z" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/><path d="M46 12 L48 26 M60 8 L60 26 M74 12 L72 26" stroke="#e2e8f0" stroke-width="2"/><rect x="31" y="35" width="58" height="9" rx="3" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>`);
  if (cap === 'boneta-veterinar') parts.push(`<path d="M29 43 C28 12 92 12 91 43 Z" fill="#34d399"/><rect x="28" y="38" width="64" height="8" rx="4" fill="#10b981"/><ellipse cx="60" cy="31" rx="6" ry="5" fill="#fff"/><circle cx="51" cy="23" r="2.6" fill="#fff"/><circle cx="56.5" cy="19" r="2.6" fill="#fff"/><circle cx="63.5" cy="19" r="2.6" fill="#fff"/><circle cx="69" cy="23" r="2.6" fill="#fff"/>`);
  if (cap === 'casca-constructor') parts.push(`<path d="M28 42 C26 7 94 7 92 42 Z" fill="#facc15"/><path d="M60 9 L60 41" stroke="#eab308" stroke-width="6"/><path d="M42 14 Q38 26 38 41 M78 14 Q82 26 82 41" fill="none" stroke="#eab308" stroke-width="2.5"/><path d="M17 41 Q60 50 103 41 L101 47 Q60 55 19 47 Z" fill="#eab308"/>`);
  if (cap === 'bandana-frizer') parts.push(`<path d="M27 42 C27 13 93 13 93 42 Q60 33 27 42 Z" fill="#a855f7"/><path d="M27 42 Q60 33 93 42" fill="none" stroke="#7e22ce" stroke-width="3.5"/><path d="M91 39 L106 45 L101 53 Z" fill="#9333ea"/><circle cx="44" cy="27" r="2.4" fill="#f5d0fe"/><circle cx="58" cy="21" r="2.4" fill="#f5d0fe"/><circle cx="72" cy="25" r="2.4" fill="#f5d0fe"/><circle cx="82" cy="33" r="2.4" fill="#f5d0fe"/>`);
  if (cap === 'palarie-fermier') parts.push(`<ellipse cx="60" cy="38" rx="47" ry="9" fill="#eab308"/><path d="M35 38 Q35 13 60 13 Q85 13 85 38 Z" fill="#facc15"/><rect x="35" y="29" width="50" height="6" fill="#dc2626"/><path d="M22 38 Q60 46 98 38 M44 17 L46 28 M60 14 L60 28 M76 17 L74 28" fill="none" stroke="#ca8a04" stroke-width="1.4"/>`);
  if (cap === 'casca-astronaut') parts.push(`<path d="M22 56 C18 0 102 0 98 56" fill="none" stroke="#f8fafc" stroke-width="10"/><path d="M22 56 C18 0 102 0 98 56" fill="none" stroke="#94a3b8" stroke-width="1.5"/><circle cx="18" cy="56" r="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><circle cx="102" cy="56" r="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M60 8 L60 0" stroke="#94a3b8" stroke-width="2"/><circle cx="60" cy="2" r="3" fill="#ef4444"/><rect x="50" y="9" width="20" height="6" rx="2" fill="#2563eb"/>`);
  if (cap === 'sapca-programator') parts.push(`<path d="M29 42 C29 12 91 12 91 42 Z" fill="#0f172a"/><path d="M33 41 Q60 35 87 41 Q86 50 60 50 Q34 50 33 41 Z" fill="#1e293b"/><text x="60" y="33" text-anchor="middle" font-size="12" font-weight="900" fill="#22d3ee" font-family="monospace">&lt;/&gt;</text>`);
  if (cap === 'boneta-cofetar') parts.push(`<path d="M32 42 L32 27 Q23 21 29 13 Q37 5 48 11 Q60 2 72 11 Q83 5 91 13 Q97 21 88 27 L88 42 Z" fill="#fbcfe8" stroke="#f472b6" stroke-width="1.5"/><rect x="30" y="35" width="60" height="8" rx="3" fill="#f9a8d4"/><circle cx="60" cy="9" r="5" fill="#e11d48"/><path d="M60 4 Q63 -1 68 1" stroke="#16a34a" stroke-width="2" fill="none"/>`);
  if (cap === 'chipiu-postas') parts.push(`<path d="M22 29 Q60 12 98 29 L90 40 L30 40 Z" fill="#2563eb"/><rect x="30" y="37" width="60" height="7" fill="#facc15"/><path d="M34 43 Q60 51 86 43 L84 48 Q60 55 36 48 Z" fill="#1e3a8a"/><rect x="52" y="22" width="16" height="11" rx="1.5" fill="#fff"/><path d="M52 22 L60 29 L68 22" fill="none" stroke="#2563eb" stroke-width="1.6"/>`);
  if (cap === 'bereta-pictor') parts.push(`<ellipse cx="56" cy="30" rx="38" ry="13" fill="#dc2626" transform="rotate(-8 56 30)"/><path d="M27 40 Q58 48 90 36" fill="none" stroke="#991b1b" stroke-width="4" stroke-linecap="round"/><path d="M56 17 L58 10" stroke="#991b1b" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="27" r="3" fill="#facc15"/><circle cx="70" cy="21" r="2.4" fill="#3b82f6"/>`);
  if (cap === 'bentita-fotbal') parts.push(`<path d="M27 39 Q60 25 93 39 L93 47 Q60 33 27 47 Z" fill="#16a34a"/><path d="M27 43 Q60 29 93 43" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="60" cy="34" r="6" fill="#fff" stroke="#111827" stroke-width="1.2"/><path d="M60 31 L63 33 L62 36.5 L58 36.5 L57 33 Z" fill="#111827"/>`);
  if (cap === 'palarie-muzician') parts.push(`<rect x="40" y="4" width="40" height="32" rx="3" fill="#111827"/><ellipse cx="60" cy="36" rx="33" ry="6" fill="#1f2937"/><rect x="40" y="26" width="40" height="5" fill="#a855f7"/><text x="60" y="21" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">♪</text>`);
  if (cap === 'boneta-dentist') parts.push(`<path d="M29 43 C28 12 92 12 91 43 Z" fill="#7dd3fc"/><rect x="28" y="38" width="64" height="8" rx="4" fill="#38bdf8"/><path d="M52 19 Q52 14 57 15 Q60 16.5 63 15 Q68 14 68 19 Q68 26 65.5 32 Q63.5 35 62.5 30 Q60 25 57.5 30 Q56.5 35 54.5 32 Q52 26 52 19 Z" fill="#fff" stroke="#0284c7" stroke-width="1.3"/>`);
  if (cap === 'bereta-bibliotecar') parts.push(`<ellipse cx="58" cy="30" rx="37" ry="12.5" fill="#047857" transform="rotate(-6 58 30)"/><path d="M27 40 Q58 47 90 37" fill="none" stroke="#065f46" stroke-width="4" stroke-linecap="round"/><path d="M58 18 L59 11" stroke="#065f46" stroke-width="3" stroke-linecap="round"/><path d="M48 24 L58 27 L58 35 L48 32 Z" fill="#fff" stroke="#78350f" stroke-width="1.2"/><path d="M68 24 L58 27 L58 35 L68 32 Z" fill="#fef3c7" stroke="#78350f" stroke-width="1.2"/>`);
  if (cap === 'palarie-padurar') parts.push(`<ellipse cx="60" cy="39" rx="46" ry="8" fill="#4d7c0f"/><path d="M37 39 Q37 13 60 11 Q83 13 83 39 Z" fill="#65a30d"/><path d="M60 12 L60 22 M48 16 L52 24 M72 16 L68 24" stroke="#4d7c0f" stroke-width="2"/><rect x="37" y="31" width="46" height="6" fill="#713f12"/><path d="M60 16 L66 24 L63 24 L67 30 L53 30 L57 24 L54 24 Z" fill="#14532d"/>`);
  if (cap === 'boneta-marinar') parts.push(`<path d="M30 40 Q30 20 60 18 Q90 20 90 40 Z" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/><rect x="29" y="34" width="62" height="8" rx="3" fill="#1d4ed8"/><path d="M87 40 L98 55 L93 56 Z M84 41 L90 58 L85 58 Z" fill="#1e3a8a"/><path d="M60 22 L60 31 M56 25 L64 25 M54.5 28 Q60 34 65.5 28" stroke="#1e3a8a" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  if (cap === 'palarie-actor') parts.push(`<ellipse cx="58" cy="39" rx="45" ry="8" fill="#7f1d1d"/><path d="M38 39 Q38 15 58 14 Q78 15 78 39 Z" fill="#991b1b"/><rect x="38" y="30" width="40" height="5" fill="#facc15"/><path d="M74 31 Q96 8 109 3 Q101 18 80 33 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1"/><path d="M78 30 Q93 15 104 7" fill="none" stroke="#d97706" stroke-width="1"/>`);

  // Accesorii pe cap (după nivel)
  if (cap) {
    // obiectul din garderobă înlocuiește accesoriul nivelului
  } else if (t >= 6) {
    parts.push(`<path d="M38 26 L42 6 L51 18 L60 2 L69 18 L78 6 L82 26 Z" fill="url(#${id}gold)" stroke="#c47a00" stroke-width="1.2"/>`);
    parts.push(`<circle cx="60" cy="18" r="3" fill="#e0524a"/><circle cx="48" cy="21" r="2.2" fill="#3b74d6"/><circle cx="72" cy="21" r="2.2" fill="#2fa36b"/>`);
  } else if (t >= 2) {
    if (girl) {
      const band = t >= 5 ? `url(#${id}gold)` : '#e86a9a';
      parts.push(`<path d="M30 40 Q60 14 90 40" fill="none" stroke="${band}" stroke-width="5" stroke-linecap="round"/>`);
      const fx = 38, fy = 31;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        parts.push(`<circle cx="${(fx + 4.5 * Math.cos(a)).toFixed(1)}" cy="${(fy + 4.5 * Math.sin(a)).toFixed(1)}" r="3.6" fill="#fff4a8"/>`);
      }
      parts.push(`<circle cx="${fx}" cy="${fy}" r="2.8" fill="#f5a524"/>`);
    } else {
      const capC = t >= 5 ? '#7c4dde' : t >= 3 ? '#b3261e' : '#2fa36b';
      parts.push(`<path d="M29 44 C29 12 91 12 91 44 Q60 35 29 44 Z" fill="${capC}"/>`);
      parts.push(`<path d="M84 41 Q104 40 107 47 Q92 48 82 46 Z" fill="${capC}" opacity=".85"/>`);
      parts.push(t >= 4 ? star(60, 28, 6, gold) : `<circle cx="60" cy="16" r="3" fill="#fff" opacity=".7"/>`);
    }
  } else if (girl) {
    // agrafă simplă
    parts.push(`<rect x="72" y="30" width="12" height="5" rx="2.5" fill="#e86a9a" transform="rotate(-20 78 32)"/>`);
  }

  // Efecte în față
  if (T.efect === 'sclipiri') parts.push(star(14, 30, 6, '#ffd45c'), star(106, 24, 5, '#ffd45c'), star(104, 112, 4, '#ffd45c'), star(16, 116, 4, '#ffd45c'), star(10, 74, 3, '#fff1a8'), star(110, 70, 3, '#fff1a8'));
  if (T.efect === 'inimioare') parts.push(heart(14, 30, 6, '#f43f5e'), heart(106, 26, 5, '#ec4899'), heart(106, 108, 5, '#f43f5e'), heart(14, 112, 4, '#ec4899'));
  if (T.efect === 'stele-campion') parts.push(star(12, 28, 8, '#f5b82e'), star(108, 24, 7, '#f5b82e'), star(108, 110, 6, '#f5b82e'), star(12, 114, 6, '#f5b82e'), star(8, 70, 4, '#fde68a'), star(112, 66, 4, '#fde68a'), star(60, 4, 4, '#fde68a'));
  if (T.efect === 'note') parts.push(`<text x="6" y="36" font-size="18" fill="#6366f1">♪</text><text x="98" y="30" font-size="16" fill="#ec4899">♫</text><text x="100" y="116" font-size="14" fill="#14b8a6">♪</text><text x="8" y="118" font-size="14" fill="#f59e0b">♫</text>`);

  // Sclipiri (Legendă)
  if (t >= 6 && efectTier) {
    parts.push(star(14, 30, 6, '#ffd45c'), star(106, 24, 5, '#ffd45c'), star(104, 112, 4, '#ffd45c'), star(16, 116, 4, '#ffd45c'));
  }

  return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar ${tier.name}">${parts.join('')}</svg>`;
}

/** Element <span> cu avatarul, la dimensiunea dată (lățime în px). */
export function avatar({ gender, level, tinuta }, size = 40) {
  const span = document.createElement('span');
  span.className = 'avatar';
  span.style.width = `${size}px`;
  span.style.height = `${Math.round(size * (140 / 120))}px`;
  span.innerHTML = avatarSVG({ gender, level, tinuta });
  return span;
}

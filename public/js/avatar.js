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
const SKIN = '#f6c9a0';
const SKIN_SHADE = '#e9b285';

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
export function avatarSVG({ gender = 'M', level = 1 } = {}) {
  const id = `av${++uid}`;
  const t = tierIndex(level);
  const tier = TIERS[t];
  const girl = gender === 'F';
  const hair = girl ? '#7a3e1d' : '#4a2c17';
  const gold = '#f5b82e';
  const parts = [];

  parts.push(`<defs>
    <radialGradient id="${id}aura"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e09a12"/></linearGradient>
    <linearGradient id="${id}wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd9f2"/></linearGradient>
  </defs>`);

  // Aură (Legendă)
  if (t >= 6) parts.push(`<circle cx="60" cy="72" r="62" fill="url(#${id}aura)"/>`);

  // Aripi (Erou+)
  if (t >= 5) {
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
    parts.push(`<path d="M23 50 C21 14 99 14 97 50 L99 94 C93 99 86 95 86 88 L86 62 L34 62 L34 88 C34 95 27 99 21 94 Z" fill="${hair}"/>`);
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

  // Păr (față)
  if (girl) {
    parts.push(`<path d="M28 52 C24 18 96 18 92 52 C86 40 72 33 57 37 C46 40 36 45 28 52 Z" fill="${hair}"/>`);
  } else {
    parts.push(`<path d="M27 52 C24 18 96 18 93 52 C88 42 82 38 76 40 C72 34 64 33 58 37 C52 33 44 35 40 41 C35 40 30 44 27 52 Z" fill="${hair}"/>`);
  }

  // Accesorii pe cap
  if (t >= 6) {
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

  // Sclipiri (Legendă)
  if (t >= 6) {
    parts.push(star(14, 30, 6, '#ffd45c'), star(106, 24, 5, '#ffd45c'), star(104, 112, 4, '#ffd45c'), star(16, 116, 4, '#ffd45c'));
  }

  return `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar ${tier.name}">${parts.join('')}</svg>`;
}

/** Element <span> cu avatarul, la dimensiunea dată (lățime în px). */
export function avatar({ gender, level }, size = 40) {
  const span = document.createElement('span');
  span.className = 'avatar';
  span.style.width = `${size}px`;
  span.style.height = `${Math.round(size * (140 / 120))}px`;
  span.innerHTML = avatarSVG({ gender, level });
  return span;
}

// 💡 Sclipi, personajul materiei „Știai că?”: un bec cu filamentul în formă de semn de întrebare,
// care se aprinde la fiecare „Știai că…?”. Desenat în SVG (albastru + galben, ca celelalte mascote),
// ca să se poată anima: sclipi({ aprins }) și aprinde(el) pentru o sclipire.
const SVG = `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
  <radialGradient id="scl-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6a8" stop-opacity=".95"/><stop offset=".55" stop-color="#ffe14d" stop-opacity=".45"/><stop offset="1" stop-color="#ffd000" stop-opacity="0"/></radialGradient>
  <radialGradient id="scl-sticla" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe36b"/><stop offset="1" stop-color="#f6b700"/></radialGradient>
  <linearGradient id="scl-baza" x1="0" x2="1"><stop offset="0" stop-color="#1d4fb8"/><stop offset=".45" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4fb8"/></linearGradient>
</defs>
<circle class="scl-glow" cx="100" cy="92" r="98" fill="url(#scl-glow)"/>
<g class="scl-raze" stroke="#ffc400" stroke-width="7" stroke-linecap="round">
  <line x1="100" y1="2" x2="100" y2="14"/><line x1="30" y1="28" x2="39" y2="37"/><line x1="170" y1="28" x2="161" y2="37"/>
  <line x1="4" y1="95" x2="17" y2="95"/><line x1="196" y1="95" x2="183" y2="95"/>
</g>
<g class="scl-brate" stroke="#2563eb" stroke-width="9" stroke-linecap="round" fill="none">
  <path class="scl-brat-s" d="M58 150 Q34 160 28 140"/><path class="scl-brat-d" d="M142 150 Q168 150 174 126"/>
</g>
<circle cx="27" cy="137" r="9" fill="#ffd21f" stroke="#e0a200" stroke-width="3"/>
<circle class="scl-mana" cx="175" cy="122" r="9" fill="#ffd21f" stroke="#e0a200" stroke-width="3"/>
<path d="M100 20 C 142 20 168 50 168 88 C 168 118 148 136 138 152 C 133 160 132 166 132 172 L 68 172 C 68 166 67 160 62 152 C 52 136 32 118 32 88 C 32 50 58 20 100 20 Z" fill="url(#scl-sticla)" stroke="#e0a200" stroke-width="5"/>
<ellipse cx="70" cy="58" rx="14" ry="22" fill="#fff" opacity=".7" transform="rotate(28 70 58)"/>
<path class="scl-filament" d="M86 52 Q86 36 101 36 Q116 36 116 50 Q116 60 106 65 Q101 68 101 77" fill="none" stroke="#ff8a00" stroke-width="7" stroke-linecap="round"/>
<circle class="scl-filament-punct" cx="101" cy="89" r="5" fill="#ff8a00"/>
<g class="scl-ochi"><ellipse cx="78" cy="112" rx="9" ry="11" fill="#1e293b"/><ellipse cx="122" cy="112" rx="9" ry="11" fill="#1e293b"/>
<circle cx="81" cy="108" r="3.5" fill="#fff"/><circle cx="125" cy="108" r="3.5" fill="#fff"/></g>
<ellipse cx="64" cy="128" rx="8" ry="5" fill="#ff8fa3" opacity=".6"/><ellipse cx="136" cy="128" rx="8" ry="5" fill="#ff8fa3" opacity=".6"/>
<path d="M86 128 Q100 142 114 128" fill="#c2410c" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
<rect x="64" y="170" width="72" height="44" rx="9" fill="url(#scl-baza)" stroke="#173f94" stroke-width="3"/>
<path d="M66 184 H134 M66 198 H134" stroke="#173f94" stroke-width="3" opacity=".55"/>
<text x="100" y="196" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="17" fill="#fff" letter-spacing="1">SCLIPI</text>
<path d="M78 214 H122 L112 230 H88 Z" fill="#173f94"/>
<circle cx="100" cy="234" r="7" fill="#0f2a66"/>
</svg>`;

const CSS = `
.sclipi { display:inline-block; width:var(--sclipi, 120px); aspect-ratio:200/250; position:relative; }
.sclipi svg { width:100%; height:100%; overflow:visible; display:block; }
.sclipi .scl-glow, .sclipi .scl-raze { opacity:0; transition:opacity .35s; }
.sclipi .scl-filament, .sclipi .scl-filament-punct { transition:stroke .3s, fill .3s; }
.sclipi.aprins .scl-glow { opacity:1; animation:scl-puls 2.4s ease-in-out infinite; transform-origin:100px 92px; }
.sclipi.aprins .scl-raze { opacity:1; animation:scl-raze 2.4s ease-in-out infinite; transform-origin:100px 92px; }
.sclipi.aprins .scl-filament { stroke:#ff5a00; filter:drop-shadow(0 0 4px #fff3a0); }
.sclipi.aprins .scl-filament-punct { fill:#ff5a00; }
.sclipi .scl-brat-d, .sclipi .scl-mana { transform-origin:142px 150px; animation:scl-salut 3s ease-in-out infinite; }
.sclipi .scl-ochi { transform-origin:100px 112px; animation:scl-clipit 4.5s infinite; }
.sclipi.sclipeste svg { animation:scl-sari .6s cubic-bezier(.3,1.6,.5,1); }
@keyframes scl-puls { 0%,100% { transform:scale(.94); } 50% { transform:scale(1.06); } }
@keyframes scl-raze { 0%,100% { transform:scale(1); opacity:.85; } 50% { transform:scale(1.08); opacity:1; } }
@keyframes scl-salut { 0%,70%,100% { transform:rotate(0); } 78% { transform:rotate(-14deg); } 86% { transform:rotate(8deg); } 94% { transform:rotate(-8deg); } }
@keyframes scl-clipit { 0%,92%,100% { transform:scaleY(1); } 95% { transform:scaleY(.1); } }
@keyframes scl-sari { 0% { transform:translateY(0) scale(1); } 40% { transform:translateY(-14px) scale(1.06) rotate(-4deg); } 100% { transform:none; } }
@media (prefers-reduced-motion: reduce) { .sclipi * { animation:none !important; } }
`;

let stil = false;
/** Sclipi ca element: px = lățimea; aprins = becul luminat. */
export function sclipi({ px = 120, aprins = true, cls = '' } = {}) {
  if (!stil) {
    stil = true;
    document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));
  }
  const d = document.createElement('div');
  d.className = `sclipi ${aprins ? 'aprins' : ''} ${cls}`.trim();
  d.style.setProperty('--sclipi', `${px}px`);
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', 'Sclipi');
  d.innerHTML = SVG;
  return d;
}

/** O sclipire: becul se aprinde (dacă era stins) și sare puțin. */
export function aprinde(el) {
  if (!el) return;
  el.classList.add('aprins');
  el.classList.remove('sclipeste');
  void el.offsetWidth;
  el.classList.add('sclipeste');
}

export const SCLIPI_SVG = SVG;

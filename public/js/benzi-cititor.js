// ⚡ Kooli Fulger: cititorul de benzi desenate animate, același acasă (familie.js) și la școală (views/povesti.js).
// Fiecare panou e o scenă desenată din decor, personaje (mascotele, Bombănel, Zum, emoji) și efecte animate.
// Trei feluri de citire: 🔊 Ascult (vocea lui Kooli citește și dă pagina singură), 🖼️ Spun eu (doar imaginile:
// copilul își imaginează și povestește), 📖 Citesc eu (textul, fără voce). La CP, panoul se arată întâi singur,
// câteva clipe, ca cel mic să se uite și să ghicească ce se întâmplă, apoi se aude textul.
import { h, svgEl } from './ui.js';
import { citeste as citesteVoce, opreste as opresteVocea } from './voce.js';
import { propozitii } from './voce-inregistrata.mjs';
import { VOLUME, volum, episoadeDeschise, EPISOADE, dataEpisod, dataScurta } from './benzi/index.js';

function css() {
  if (document.querySelector('link[href="/css/benzi.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/benzi.css' }));
}

// ------------------------------------------------------------------ locurile
// cer: degradeul de sus în jos; sol: culoarea pământului (și cât de înalt e, %); decor: [emoji, x, y (unde stă), mărime]
const ORAS = [['🏢', 9, 74, 30], ['🏠', 27, 76, 18], ['🌳', 42, 78, 20], ['🏫', 62, 74, 28], ['🏠', 80, 76, 18], ['🌳', 95, 78, 18]];
export const LOCURI = {
  oras: { cer: ['#7dd3fc', '#e0f2fe'], sol: ['#86efac', 24], decor: ORAS },
  'oras-noapte': { cer: ['#0b1437', '#1e3a8a'], sol: ['#1e293b', 24], decor: [...ORAS, ['🌙', 88, 22, 12]], intuneric: 0.35 },
  'oras-gri': { cer: ['#d4d4d8', '#f4f4f5'], sol: ['#a1a1aa', 24], decor: ORAS, gri: true },
  furtuna: { cer: ['#1f2937', '#64748b'], sol: ['#365314', 22], decor: [['🏠', 15, 78, 20], ['🌳', 35, 78, 22], ['🏡', 70, 78, 24], ['🌲', 90, 78, 22], ['☁️', 20, 18, 16], ['☁️', 70, 14, 18]] },
  casa: { cer: ['#fde68a', '#fef3c7'], sol: ['#c2410c', 14], decor: [['🪟', 18, 52, 24], ['🖼️', 50, 34, 12], ['🛋️', 78, 88, 24], ['🪴', 94, 88, 16], ['💡', 50, 12, 8]] },
  'casa-noapte': { cer: ['#1e1b4b', '#3730a3'], sol: ['#431407', 14], decor: [['🪟', 18, 52, 24], ['🖼️', 50, 34, 12], ['🛋️', 78, 88, 24], ['🪴', 94, 88, 16]], intuneric: 0.25 },
  gradina: { cer: ['#93c5fd', '#dbeafe'], sol: ['#4ade80', 26], decor: [['🌻', 8, 84, 16], ['🌷', 22, 86, 10], ['🌳', 58, 76, 24], ['🏡', 84, 76, 28], ['🌼', 40, 90, 8]] },
  'gradina-noapte': { cer: ['#0f172a', '#1e3a8a'], sol: ['#14532d', 26], decor: [['🌻', 8, 84, 16], ['🌳', 58, 76, 24], ['🏡', 84, 76, 28]], intuneric: 0.3 },
  parc: { cer: ['#7dd3fc', '#bae6fd'], sol: ['#4ade80', 26], decor: [['🌳', 7, 76, 30], ['🌳', 93, 76, 30], ['🛝', 72, 82, 20], ['🌼', 30, 90, 8], ['🌷', 50, 92, 7]] },
  'parc-ploaie': { cer: ['#64748b', '#94a3b8'], sol: ['#15803d', 26], decor: [['🌳', 7, 76, 30], ['🌳', 93, 76, 30], ['🛝', 72, 82, 20]], efect: 'ploaie' },
  scoala: { cer: ['#fef9c3', '#fefce8'], sol: ['#a16207', 14], decor: [['📚', 88, 86, 12], ['🪴', 8, 88, 16], ['🕒', 88, 18, 10]], tabla: true },
  cer: { cer: ['#38bdf8', '#e0f2fe'], decor: [['☁️', 12, 30, 14], ['☁️', 45, 18, 10], ['☁️', 80, 36, 16], ['☁️', 62, 80, 12], ['🐦', 30, 52, 6]] },
  'cer-noapte': { cer: ['#020617', '#1e3a8a'], decor: [['🌙', 82, 26, 14], ['☁️', 20, 70, 14]], stele: true },
  nori: { cer: ['#1d4ed8', '#93c5fd'], sol: ['#f8fafc', 18], decor: [['☁️', 10, 86, 22], ['☁️', 35, 90, 18], ['☁️', 62, 88, 22], ['☁️', 90, 86, 20]] },
  turn: { cer: ['#0f172a', '#334155'], sol: ['#1f2937', 16], decor: [['🗼', 50, 86, 70], ['🏠', 12, 86, 14], ['🏢', 88, 86, 22]], stele: true },
  piata: { cer: ['#7dd3fc', '#e0f2fe'], sol: ['#d6d3d1', 26], decor: [['🏛️', 14, 76, 28], ['⛲', 50, 80, 22], ['🏪', 86, 76, 24], ['🎪', 70, 74, 18]] },
  'piata-noapte': { cer: ['#0b1437', '#312e81'], sol: ['#44403c', 26], decor: [['🏛️', 14, 76, 28], ['🎄', 50, 78, 40], ['🏪', 86, 76, 24]], stele: true },
  brutarie: { cer: ['#ffedd5', '#fff7ed'], sol: ['#92400e', 16], decor: [['🥖', 12, 70, 12], ['🥐', 28, 70, 10], ['🍞', 44, 70, 11], ['🧁', 60, 70, 10], ['🥨', 76, 70, 10]], raft: true },
  iarna: { cer: ['#bfdbfe', '#eff6ff'], sol: ['#f8fafc', 26], decor: [['🌲', 8, 76, 28], ['🏠', 30, 76, 18], ['⛄', 82, 84, 18], ['🌲', 95, 76, 24]], efect: 'ninsoare' },
  'iarna-noapte': { cer: ['#0b1437', '#1e3a8a'], sol: ['#cbd5e1', 26], decor: [['🌲', 8, 76, 28], ['🏠', 30, 76, 18], ['⛄', 82, 84, 18]], efect: 'ninsoare', stele: true },
  biblioteca: { cer: ['#fef3c7', '#fffbeb'], sol: ['#78350f', 14], decor: [['📚', 10, 40, 14], ['📚', 26, 40, 14], ['📚', 74, 40, 14], ['📚', 90, 40, 14], ['🪑', 50, 88, 14]], raft: true },
  munte: { cer: ['#7dd3fc', '#e0f2fe'], sol: ['#65a30d', 20], decor: [['🏔️', 25, 82, 46], ['⛰️', 70, 82, 38], ['🌲', 92, 84, 18], ['🌲', 6, 84, 16]] },
  mare: { cer: ['#38bdf8', '#e0f2fe'], sol: ['#0284c7', 30], decor: [['⛵', 70, 76, 14], ['🌴', 10, 78, 28], ['🐚', 30, 92, 6], ['☀️', 86, 22, 14]] },
  spatiu: { cer: ['#020617', '#1e1b4b'], decor: [['🪐', 82, 32, 18], ['🌍', 16, 88, 22], ['☄️', 48, 22, 10]], stele: true },
  laborator: { cer: ['#ecfeff', '#cffafe'], sol: ['#0e7490', 14], decor: [['🔬', 12, 86, 16], ['⚗️', 30, 86, 12], ['🧪', 86, 86, 12], ['💡', 50, 14, 8]], tabla: true },
  'cetate-nori': { cer: ['#4338ca', '#c7d2fe'], sol: ['#f8fafc', 22], decor: [['🏰', 50, 80, 46], ['☁️', 10, 84, 24], ['☁️', 90, 84, 24], ['✨', 30, 30, 8], ['✨', 74, 22, 8]] },
};

// ------------------------------------------------------------------ personajele noi (desenate aici, ca SVG)
const SPRANCENE = {
  bosumflat: '<path d="M64 52 L92 62 M136 52 L108 62" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>',
  trist: '<path d="M66 62 L92 54 M134 62 L108 54" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/>',
  fericit: '<path d="M68 56 Q80 46 92 56 M108 56 Q120 46 132 56" stroke="#1f2937" stroke-width="5" fill="none" stroke-linecap="round"/>',
  mirat: '<path d="M68 48 Q80 40 92 48 M108 48 Q120 40 132 48" stroke="#1f2937" stroke-width="5" fill="none" stroke-linecap="round"/>',
};
const GURA = {
  bosumflat: '<path d="M84 106 Q100 94 116 106" stroke="#1f2937" stroke-width="6" fill="none" stroke-linecap="round"/>',
  trist: '<path d="M86 108 Q100 98 114 108" stroke="#1f2937" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M132 84 q6 10 0 14 q-6 -4 0 -14z" fill="#60a5fa"/>',
  fericit: '<path d="M80 96 Q100 120 120 96 Z" fill="#7f1d1d" stroke="#1f2937" stroke-width="4" stroke-linejoin="round"/><circle cx="66" cy="94" r="8" fill="#f9a8d4" opacity=".7"/><circle cx="134" cy="94" r="8" fill="#f9a8d4" opacity=".7"/>',
  mirat: '<ellipse cx="100" cy="104" rx="8" ry="10" fill="#7f1d1d" stroke="#1f2937" stroke-width="4"/>',
};
/** Bombănel, norul morocănos: bosumflat | trist | fericit | mirat. */
export function svgBombanel(e = 'bosumflat') {
  const s = SPRANCENE[e] ? e : 'bosumflat';
  const culoare = s === 'fericit' ? '#e5e7eb' : s === 'trist' ? '#9ca3af' : '#94a3b8';
  return `<svg class="pers" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g fill="${culoare}" stroke="#475569" stroke-width="3">
      <circle cx="52" cy="88" r="34"/><circle cx="86" cy="62" r="40"/><circle cx="126" cy="58" r="42"/><circle cx="160" cy="88" r="32"/>
      <rect x="48" y="78" width="116" height="52" rx="26"/>
    </g>
    <g fill="${culoare}"><circle cx="86" cy="66" r="36"/><circle cx="126" cy="62" r="38"/><rect x="52" y="82" width="108" height="44" rx="22"/></g>
    <ellipse cx="80" cy="76" rx="12" ry="14" fill="#fff"/><ellipse cx="120" cy="76" rx="12" ry="14" fill="#fff"/>
    <circle cx="${s === 'trist' ? 80 : 82}" cy="${s === 'trist' ? 80 : 78}" r="6" fill="#111827"/><circle cx="${s === 'trist' ? 120 : 118}" cy="${s === 'trist' ? 80 : 78}" r="6" fill="#111827"/>
    ${SPRANCENE[s]}${GURA[s]}
  </svg>`;
}
/** Zum, scânteia prietenă (o mică steluță-fulger): fericit | speriat | mirat | trist. */
export function svgZum(e = 'fericit') {
  const gura = {
    fericit: '<path d="M43 66 Q51 76 59 66" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    speriat: '<ellipse cx="51" cy="69" rx="4" ry="5" fill="#7c2d12"/>',
    mirat: '<circle cx="51" cy="69" r="3.5" fill="#7c2d12"/>',
    trist: '<path d="M44 71 Q51 64 58 71" stroke="#7c2d12" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
  }[e] || '';
  return `<svg class="pers" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="52" cy="58" r="44" fill="#fde047" opacity=".25"/>
    <polygon points="62,2 18,66 46,66 34,118 86,48 58,48 76,2" fill="#facc15" stroke="#ea580c" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="44" cy="54" rx="6" ry="7" fill="#fff"/><ellipse cx="59" cy="54" rx="6" ry="7" fill="#fff"/>
    <circle cx="${e === 'speriat' ? 44 : 45}" cy="${e === 'trist' ? 57 : 55}" r="3.2" fill="#111827"/><circle cx="${e === 'speriat' ? 59 : 60}" cy="${e === 'trist' ? 57 : 55}" r="3.2" fill="#111827"/>
    ${gura}
  </svg>`;
}
/** Umbrel (volumul 2): umbra jucăușă cu pensula, care fuge de lumină. */
export function svgUmbrel(e = 'siret') {
  const gura = e === 'trist' ? '<path d="M40 70 Q50 62 60 70" stroke="#e2e8f0" stroke-width="3" fill="none"/>' : e === 'fericit' ? '<path d="M38 64 Q50 76 62 64" stroke="#e2e8f0" stroke-width="3" fill="none"/>' : '<path d="M38 66 Q50 72 64 62" stroke="#e2e8f0" stroke-width="3" fill="none"/>';
  return `<svg class="pers" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M50 6 C80 6 90 40 88 70 C86 100 96 112 92 124 L78 116 L66 126 L52 116 L38 126 L26 116 L10 124 C6 110 14 100 12 70 C10 40 20 6 50 6Z" fill="#334155" opacity=".92"/>
    <ellipse cx="38" cy="48" rx="8" ry="10" fill="#fde047"/><ellipse cx="62" cy="48" rx="8" ry="10" fill="#fde047"/>
    <circle cx="39" cy="50" r="3.5" fill="#111827"/><circle cx="61" cy="50" r="3.5" fill="#111827"/>
    ${gura}
  </svg>`;
}
const SVG_PERS = { bombanel: svgBombanel, zum: svgZum, umbrel: svgUmbrel };
export const PERSONAJE_SVG = Object.keys(SVG_PERS);
export const EMOTII_MASCOTE = ['bravo', 'curios', 'fericit', 'ganditor', 'repaus', 'salut', 'trist'];
const CAPE = `<svg class="pelerina" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M28 0 L72 0 Q94 58 100 100 Q75 92 50 100 Q25 92 0 100 Q6 58 28 0Z" fill="#facc15" stroke="#b45309" stroke-width="3"/>
  <path d="M56 22 L40 56 L52 56 L44 84 L64 48 L52 48 L60 22Z" fill="#1d4ed8"/>
</svg>`;

const pct = (v) => `${v}%`;
function actorEl(a, i) {
  const cls = ['bz-actor', a.erou ? 'erou' : '', a.slab ? 'slab' : '', a.oglinda ? 'oglinda' : '', a.a ? `bz-a-${a.a}` : ''].filter(Boolean).join(' ');
  const st = { left: pct(a.x ?? 50), top: pct(a.y ?? 88), height: `${a.m ?? 40}cqh`, '--i': String(i) };
  if (a.intarziere) st.animationDelay = `${a.intarziere}s`;
  let corp;
  if (a.em) corp = h('span', { class: 'em', style: { fontSize: `${a.m ?? 20}cqh` } }, a.em);
  else if (SVG_PERS[a.p]) corp = svgEl(SVG_PERS[a.p](a.e));
  else {
    const e = a.p === 'kooli' && a.e === 'doarme' ? 'doarme' : EMOTII_MASCOTE.includes(a.e) ? a.e : 'repaus';
    corp = h('img', { src: `/img/mascote/emotii/${a.p}-${e}.webp`, alt: '', draggable: false, decoding: 'async' });
  }
  const interior = [a.erou && !a.em ? svgEl(CAPE) : null, corp, a.erou && !a.em ? h('span', { class: 'emblema', style: { fontSize: `${(a.m ?? 40) * 0.16}cqh` } }, '⚡') : null];
  return h('div', { class: cls, style: st }, h('div', { class: 'corp' }, interior));
}

const BOLT = '<svg viewBox="0 0 60 160" xmlns="http://www.w3.org/2000/svg"><polygon points="34,0 6,78 26,78 14,160 56,62 34,62 48,0" fill="#fffde7" stroke="#fde047" stroke-width="3"/></svg>';
function efectEl(ef, panou) {
  const lista = [];
  for (const e of String(ef || '').split(/\s+/).filter(Boolean)) {
    if (e === 'fulger') {
      lista.push(h('div', { class: 'bz-efect fulger-cer' }, svgEl(BOLT), Object.assign(svgEl(BOLT), { style: 'left:62%;height:55%' })));
      lista.push(h('div', { class: 'bz-efect fulger' }));
      lista[lista.length - 2].firstChild.style.left = '18%';
    } else if (e === 'scantei' || e === 'inimi') {
      const em = e === 'scantei' ? ['⚡', '✨', '⚡', '✨', '💫', '⚡', '✨', '⚡'] : ['💛', '💙', '💛', '💖', '💙', '💛'];
      const [cx, cy] = panou.centru || [50, 50];
      lista.push(h('div', { class: `bz-efect ${e}` }, em.map((x, i) => h('span', { style: { left: pct(cx - 18 + ((i * 37) % 36)), top: pct(cy - 25 + ((i * 23) % 40)), '--i': String(i) } }, x))));
    } else if (e === 'stele') {
      lista.push(h('div', { class: 'bz-efect stele' }, Array.from({ length: 18 }, (_, i) => h('span', { style: { left: pct((i * 53) % 100), top: pct((i * 29) % 55), '--i': String(i % 7), fontSize: `${2 + (i % 3)}cqh` } }, i % 5 ? '·' : '✦'))));
    } else if (e === 'intuneric' || e === 'lumina') {
      const [lx, ly] = panou.centru || [50, 60];
      lista.push(h('div', { class: `bz-efect ${e}`, style: { '--lx': pct(lx), '--ly': pct(ly), '--lr': e === 'intuneric' ? `${panou.raza ?? 0}%` : '0%' } }));
    } else if (['ploaie', 'ninsoare', 'viteza', 'curcubeu'].includes(e)) lista.push(h('div', { class: `bz-efect ${e}` }));
  }
  return lista;
}

/** Un panou desenat (fără text). */
export function scenaPanou(p) {
  const loc = LOCURI[p.loc] || LOCURI.oras;
  const ef = [loc.efect, p.efect].filter(Boolean).join(' ');
  const strat = h('div', { class: 'bz-strat' });
  if (loc.stele && !/stele/.test(ef)) strat.append(...efectEl('stele', p));
  if (loc.sol) strat.append(h('div', { class: 'bz-sol', style: { height: pct(loc.sol[1]), background: `linear-gradient(${loc.sol[0]}, ${loc.sol[0]}cc)` } }));
  if (loc.tabla) strat.append(h('div', { class: 'bz-decor', style: { left: '50%', top: '52%', width: '40%', height: '34%', background: '#166534', border: '1cqh solid #92400e', borderRadius: '1cqh' } }));
  if (loc.raft) strat.append(h('div', { class: 'bz-decor', style: { left: '50%', top: '72%', width: '92%', height: '3cqh', background: '#92400e', borderRadius: '1cqh' } }));
  for (const [em, x, y, m] of p.faraDecor ? [] : loc.decor || []) strat.append(h('span', { class: 'bz-decor', style: { left: pct(x), top: pct(y), fontSize: `${m}cqh` } }, em));
  for (const [em, x, y, m] of p.decor || []) strat.append(h('span', { class: 'bz-decor', style: { left: pct(x), top: pct(y), fontSize: `${m}cqh` } }, em));
  if (loc.intuneric && !/lumina/.test(ef)) strat.append(h('div', { class: 'bz-efect', style: { background: `rgba(2,6,23,${loc.intuneric})`, zIndex: 0 } }));
  // orașul fără culori: decorul se face gri, personajele își păstrează culorile
  if (loc.gri || /\bgri\b/.test(ef)) strat.append(h('div', { class: 'bz-efect gri' }));
  // efectele de fundal (fulgerul de pe cer) stau în spatele personajelor, restul în față
  const efecte = efectEl(ef, p);
  strat.append(...efecte.filter((e) => e.classList.contains('fulger-cer')));
  (p.actori || []).forEach((a, i) => strat.append(actorEl(a, i)));
  strat.append(...efecte.filter((e) => !e.classList.contains('fulger-cer')));
  const scena = h('div', { class: `bz-scena ${p.zguduie ? 'zguduie' : ''} ${p.zoom ? 'zoom' : ''}`, style: { background: `linear-gradient(${loc.cer[0]}, ${loc.cer[1]})` } }, strat);
  if (p.zoom) {
    const a = p.actori?.[p.zoom === true ? 0 : p.zoom] || { x: 50, y: 60 };
    scena.style.setProperty('--zx', pct(a.x ?? 50));
    scena.style.setProperty('--zy', pct((a.y ?? 80) - (a.m ?? 40) / 2));
  }
  if (p.sunet) scena.append(h('div', { class: 'bz-sunet', style: { left: pct(p.sunetPoz?.[0] ?? 70), top: pct(p.sunetPoz?.[1] ?? 22) } }, p.sunet));
  return scena;
}

/** Textele unui panou, în ordinea în care se citesc: caseta, textul de jos, apoi baloanele. */
export const texteleCititeAle = (p) => [p.caseta, p.text, ...(p.baloane || []).map((b) => b.t)].filter((t) => t && String(t).trim());

function panouEl(p, opt = {}) {
  const scena = scenaPanou(p);
  const piese = []; // [element, text] în ordinea citirii
  if (p.caseta) {
    const c = h('div', { class: 'bz-caseta' }, p.caseta);
    scena.append(c);
    piese.push([c, p.caseta]);
  }
  const jos = p.text ? h('div', { class: 'bz-text' }) : null;
  if (jos) {
    const props = propozitii(p.text);
    jos.append(...props.flatMap((t, i) => [i ? ' ' : '', h('span', { class: 'prop' }, t)]));
    piese.push([jos, p.text]);
  }
  for (const b of p.baloane || []) {
    const a = p.actori?.[b.a] || { x: 50, y: 70, m: 30 };
    const x = Math.max(16, Math.min(84, (a.x ?? 50) + (b.dx ?? 0)));
    const sus = Math.max(14, (a.y ?? 88) - (a.m ?? 40) - 3 + (b.dy ?? 0));
    const el = h('div', { class: `bz-balon ${b.fel || ''}`, style: { left: pct(x), top: pct(sus), '--coada': pct(50 + ((a.x ?? 50) - x) * 1.2) } }, b.t);
    scena.append(el);
    piese.push([el, b.t]);
  }
  const el = h('div', { class: 'bz-panou' }, scena, jos);
  return { el, piese, p, opt };
}

// ------------------------------------------------------------------ cititorul unui episod
const MODURI = { asculta: '🔊 Ascult', singur: '🖼️ Spun eu', citesc: '📖 Citesc eu' };
const asteapta = (ms) => new Promise((ok) => setTimeout(ok, ms));
const cheieMod = 'je:bz:mod';

/**
 * Deschide un episod în container. opt: { volum, cp (litere mari, pauză de privit), inapoi(), urmatorul(), laFinal(ep) }
 */
export function citesteEpisod(container, ep, opt = {}) {
  css();
  const cp = Boolean(opt.cp);
  let mod = (() => { try { return MODURI[localStorage.getItem(cheieMod)] ? localStorage.getItem(cheieMod) : 'asculta'; } catch { return 'asculta'; } })();
  const pagini = ep.panouri.map((x) => (x.grila ? x.grila : [x]));
  let idx = 0;
  let rulare = 0;
  let pornit = mod === 'asculta';
  let gata = false;
  let faraVoce = false;
  const radacina = h('div', { class: `bz ${cp ? 'cp' : ''}` });
  const pagEl = h('div', { class: 'bz-pagina' });
  const nr = h('span', { class: 'bz-sfat' });
  const energie = h('i', { style: { width: '0%' } });
  const nota = h('div', { class: 'bz-sfat', hidden: true }, '🔇 Vocea pentru acest episod vine curând. Între timp, povestea se poate citi cu ochii.');
  const btnInapoi = h('button', { class: 'bz-btn', 'aria-label': 'Panoul de dinainte', onclick: () => mergi(-1) }, '◀');
  const btnInainte = h('button', { class: 'bz-btn galben', 'aria-label': 'Panoul următor', onclick: () => mergi(1) }, '▶');
  const btnPlay = h('button', { class: 'bz-btn albastru', 'aria-label': 'Citește / pauză', onclick: () => (pornit ? pauza() : porneste()) }, '⏸');
  const moduri = h('div', { class: 'bz-volume' });
  const deseneazaModuri = () => moduri.replaceChildren(...Object.entries(MODURI).map(([k, t]) => h('button', { class: `bz-btn ${k === mod ? 'ales' : ''}`, onclick: () => schimbaMod(k) }, t)));

  function schimbaMod(k) {
    mod = k;
    try { localStorage.setItem(cheieMod, k); } catch {}
    radacina.classList.toggle('doar-imagini', k === 'singur');
    deseneazaModuri();
    opresteVocea();
    rulare++;
    pornit = k === 'asculta';
    actualizeaza();
    if (pornit) ruleaza();
  }
  function actualizeaza() {
    btnPlay.textContent = pornit ? '⏸' : '▶️';
    btnPlay.hidden = mod !== 'asculta';
    btnInapoi.disabled = idx === 0;
    nr.textContent = `${idx + 1} / ${pagini.length}`;
    energie.style.width = `${Math.round(((idx + 1) / pagini.length) * 100)}%`;
  }
  let curente = [];
  function arata() {
    const grup = pagini[idx];
    curente = grup.map((p) => panouEl(p, { cp }));
    pagEl.className = `bz-pagina ${grup.length > 1 ? `grila g${Math.min(4, grup.length)}` : ''}`;
    if (grup.length > 1) curente.forEach((c, i) => c.el.classList.add(i ? 'urmeaza' : 'acum'));
    pagEl.replaceChildren(...curente.map((c) => c.el));
    actualizeaza();
    requestAnimationFrame(potriveste);
  }
  // la tablă: banda se micșorează cât să încapă pe ecran cu textul și cu ◀ ⏸ ▶ (fără derulare)
  function potriveste() {
    if (!pagEl.isConnected) return;
    radacina.style.maxWidth = '';
    const cutie = document.fullscreenElement;
    const sus = pagEl.getBoundingClientRect().top + (cutie ? cutie.scrollTop : window.scrollY);
    const comenzi = radacina.querySelector('.bz-comenzi');
    const demo = document.querySelector('.demo-bara') ? 56 : 0; // bara școlii demo, jos
    const loc = window.innerHeight - sus - demo - (comenzi ? comenzi.offsetHeight + 44 : 100); // + spațiul dintre rânduri și o margine jos
    const scene = [...pagEl.querySelectorAll('.bz-scena')];
    const stanga = Math.min(...scene.map((x) => x.offsetLeft));
    const inaltScene = scene.filter((x) => x.offsetLeft === stanga).reduce((t, x) => t + x.offsetHeight, 0);
    const rest = pagEl.offsetHeight - inaltScene; // textul și marginile, care nu se micșorează
    if (!inaltScene || pagEl.offsetHeight <= loc || loc - rest < 150) return;
    const lat = (pagEl.offsetWidth * (loc - rest)) / inaltScene;
    radacina.style.maxWidth = `${Math.max(480, Math.round(lat))}px`;
  }
  const laSchimbare = () => (pagEl.isConnected ? potriveste() : (window.removeEventListener('resize', laSchimbare), document.removeEventListener('fullscreenchange', laEcran)));
  const laEcran = () => setTimeout(laSchimbare, 60);
  window.addEventListener('resize', laSchimbare);
  document.addEventListener('fullscreenchange', laEcran);
  function marcheaza(el, on) {
    if (!el) return;
    el.classList.toggle('acum', on);
  }
  /** Citește pagina curentă: panou după panou; true dacă a ajuns la capăt. */
  async function citestePagina(eu) {
    for (let k = 0; k < curente.length; k++) {
      const c = curente[k];
      if (curente.length > 1) curente.forEach((x, j) => (x.el.classList.toggle('acum', j === k), x.el.classList.toggle('urmeaza', j > k)));
      // întâi privim: animațiile pornesc, copilul se uită (la CP, mai mult)
      await asteapta(k === 0 ? (cp ? 2200 : 1300) : 900);
      if (eu !== rulare) return false;
      for (const [el, text] of c.piese) {
        const props = propozitii(text);
        const spanuri = el.classList.contains('bz-text') ? [...el.querySelectorAll('.prop')] : null;
        el.classList.add('acum');
        const ok = await new Promise((gata) => {
          citesteVoce(props, {
            onPropozitie: (i) => spanuri?.forEach((s, j) => s.classList.toggle('acum', j === i)),
            onGata: () => gata(true),
            onEroare: () => gata(false),
          });
        });
        el.classList.remove('acum');
        spanuri?.forEach((s) => s.classList.remove('acum'));
        if (eu !== rulare) return false;
        if (!ok) {
          // fără voce: lăsăm timp de citit cu ochii (cam 2,5 cuvinte pe secundă)
          faraVoce = true;
          nota.hidden = false;
          await asteapta(Math.max(2500, text.split(/\s+/).length * 400));
          if (eu !== rulare) return false;
        }
      }
    }
    return true;
  }
  async function ruleaza() {
    const eu = ++rulare;
    while (pornit && eu === rulare) {
      const ok = await citestePagina(eu);
      if (!ok || eu !== rulare || !pornit) return;
      await asteapta(700);
      if (eu !== rulare || !pornit) return;
      if (idx >= pagini.length - 1) return final();
      idx++;
      arata();
    }
  }
  function porneste() {
    pornit = true;
    actualizeaza();
    ruleaza();
  }
  function pauza() {
    pornit = false;
    rulare++;
    opresteVocea();
    actualizeaza();
  }
  function mergi(d) {
    opresteVocea();
    rulare++;
    if (d > 0 && idx >= pagini.length - 1) return final();
    idx = Math.max(0, Math.min(pagini.length - 1, idx + d));
    arata();
    if (mod !== 'asculta') curente.forEach((c) => c.el.classList.remove('urmeaza'));
    if (pornit) ruleaza();
  }
  function final() {
    opresteVocea();
    rulare++;
    pornit = false;
    if (!gata) opt.laFinal?.(ep);
    gata = true;
    const vaUrma = ep.final === 'va-urma';
    const urm = opt.urmatorul?.();
    radacina.replaceChildren(
      bara(),
      h('div', { class: 'bz-coperta bz-final' },
        h('div', {},
          vaUrma ? h('div', { class: 'va-urma' }, 'Va urma…') : h('div', { class: 'titlu-mare' }, '⚡ Sfârșit de episod!'),
          h('p', {}, vaUrma ? 'Ce crezi că se va întâmpla mai departe? Povestește-i cuiva!' : 'Kooli are energie plină, datorită ție!'),
          urm?.disponibil ? h('button', { class: 'bz-btn galben', onclick: urm.deschide }, `▶ Episodul ${urm.nr}`) : urm ? h('p', {}, `⏳ Episodul ${urm.nr} apare ${dataScurta(urm.data)}.`) : null,
          h('div', { class: 'bz-volume', style: { justifyContent: 'center', marginTop: '10px' } },
            h('button', { class: 'bz-btn', onclick: () => { gata = false; idx = 0; radacina.replaceChildren(...corp().filter(Boolean)); arata(); if (mod === 'asculta') porneste(); } }, '🔁 Din nou'),
            opt.inapoi ? h('button', { class: 'bz-btn', onclick: () => (opresteVocea(), opt.inapoi()) }, '📚 Toate episoadele') : null))),
    );
  }
  const bara = () => h('div', { class: 'bz-bara' },
    opt.inapoi ? h('button', { class: 'bz-btn', title: 'Înapoi', onclick: () => (opresteVocea(), rulare++, opt.inapoi()) }, '←') : null,
    h('div', { class: 'titlu' }, `${ep.icon || '⚡'} ${ep.titlu}`, h('small', {}, `Kooli Fulger · Volumul ${opt.volum?.nr ?? ''} · Episodul ${ep.nr}`)),
    h('span', { title: 'Energia lui Kooli' }, '⚡'), h('div', { class: 'bz-energie' }, energie));
  const corp = () => [
    bara(),
    moduri,
    pagEl,
    h('div', { class: 'bz-bara bz-comenzi', style: { justifyContent: 'center' } }, btnInapoi, btnPlay, btnInainte, nr),
    mod === 'singur' ? h('div', { class: 'bz-sfat' }, '🖼️ Uită-te la imagini și spune tu ce se întâmplă. Apoi treci mai departe cu ▶.') : null,
    nota,
  ];
  deseneazaModuri();
  radacina.classList.toggle('doar-imagini', mod === 'singur');
  radacina.replaceChildren(...corp().filter(Boolean));
  container.replaceChildren(radacina);
  arata();
  if (pornit) ruleaza();
  // ieșirea din ecran oprește vocea
  const obs = new MutationObserver(() => {
    if (!radacina.isConnected) {
      obs.disconnect();
      rulare++;
      opresteVocea();
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });
  return { opreste: () => (rulare++, opresteVocea()), get faraVoce() { return faraVoce; } };
}

// ------------------------------------------------------------------ raftul cu volume și episoade
const cheieCitite = (cine) => `je:bz:citite:${cine}`;
export const citite = (cine) => { try { return new Set(JSON.parse(localStorage.getItem(cheieCitite(cine)) || '[]')); } catch { return new Set(); } };
const marcheazaCitit = (cine, id) => {
  const s = citite(cine);
  s.add(id);
  try { localStorage.setItem(cheieCitite(cine), JSON.stringify([...s])); } catch {}
};

/**
 * Raftul „Kooli Fulger”. opt: { clasa (0–4), cine (cheia pentru „citite”), inapoi(), toateVolumele (la școală),
 * laCitit(ep, volum) (ex. bănuți acasă), azi }
 */
// pe perioada testării (serverul spune), toate episoadele sunt deschise; fără internet, merge calendarul obișnuit
let TESTARE = null;
const peTestare = () => (TESTARE ??= fetch('/api/testare').then((r) => (r.ok ? r.json() : {})).then((d) => !!d.testare).catch(() => { TESTARE = null; return false; }));

export async function raftBenzi(container, opt = {}) {
  css();
  const clasa = Math.max(0, Math.min(4, Number(opt.clasa) || 0));
  let vNr = opt.volum || clasa + 1;
  const testare = opt.azi ? false : await peTestare();
  const deschise = testare ? EPISOADE : episoadeDeschise(opt.azi);
  const maxVol = opt.toateVolumele ? 5 : clasa + 1;
  container.replaceChildren(h('p', { class: 'bz-sfat se-incarca' }, 'Se încarcă…'));
  const v = await volum(vNr);
  const cit = citite(opt.cine || 'eu');
  const raft = () => raftBenzi(container, { ...opt, volum: vNr });
  const deschide = (ep) => citesteEpisod(container, ep, {
    volum: v,
    cp: v.clasa === 0,
    inapoi: raft,
    laFinal: (e) => { marcheazaCitit(opt.cine || 'eu', e.id); opt.laCitit?.(e, v); },
    urmatorul: () => {
      const urm = v.episoade.find((x) => x.nr === ep.nr + 1);
      if (!urm) return null;
      return { nr: urm.nr, disponibil: urm.nr <= deschise, data: dataEpisod(urm.nr), deschide: () => deschide(urm) };
    },
  });
  const volume = VOLUME.filter((x) => x.nr <= maxVol);
  container.replaceChildren(h('div', { class: 'bz' },
    h('div', { class: 'bz-bara' },
      opt.inapoi ? h('button', { class: 'bz-btn', title: 'Înapoi', onclick: opt.inapoi }, '←') : null,
      h('div', { class: 'titlu' }, '⚡ Kooli Fulger', h('small', {}, 'Benzi desenate cu Kooli super-erou · un episod nou în fiecare luni'))),
    volume.length > 1 ? h('div', { class: 'bz-volume' }, volume.map((x) => h('button', { class: `bz-btn ${x.nr === vNr ? 'ales' : ''}`, onclick: () => { vNr = x.nr; raft(); } }, `Vol. ${x.nr} · ${x.clasa === 0 ? 'CP' : `Clasa ${['', 'I', 'a II-a', 'a III-a', 'a IV-a'][x.clasa]}`}`))) : null,
    h('div', { class: 'bz-coperta' },
      h('img', { src: '/img/mascote/emotii/kooli-bravo.webp', alt: '', style: { width: '96px', height: '96px', filter: 'drop-shadow(0 0 10px #ffe066)' } }),
      h('div', {}, h('div', { class: 'titlu-mare' }, `Kooli Fulger`), h('b', {}, `Volumul ${vNr}: ${VOLUME[vNr - 1].titlu}`), h('p', {}, VOLUME[vNr - 1].desc))),
    !v ? h('p', { class: 'bz-sfat' }, 'Acest volum vine curând.') : h('div', { class: 'bz-raft' }, v.episoade.map((ep) => {
      const deschis = ep.nr <= deschise;
      const nou = deschis && ep.nr === deschise && !cit.has(ep.id);
      return h('button', {
        class: `bz-ep ${deschis ? '' : 'blocat'} ${cit.has(ep.id) ? 'citit' : ''} ${nou ? 'nou' : ''}`,
        disabled: !deschis,
        onclick: () => deschis && deschide(ep),
        title: deschis ? ep.titlu : `Apare ${dataScurta(dataEpisod(ep.nr))}`,
      },
      h('span', { class: 'nr' }, ep.nr), h('span', { class: 'ic' }, deschis ? ep.icon || '⚡' : '🔒'),
      h('b', {}, deschis ? ep.titlu : 'Episod nou în curând'),
      h('small', {}, nou ? '✨ Nou!' : deschis ? `${ep.panouri.length} pagini` : `apare ${dataScurta(dataEpisod(ep.nr))}`));
    })),
    testare ? h('p', { class: 'bz-sfat' }, '🧪 Pe perioada testării, toate episoadele sunt deschise. După lansare apare câte unul nou în fiecare luni.') : null,
    h('p', { class: 'bz-sfat' }, '🔊 Ascult: Kooli citește povestea. 🖼️ Spun eu: doar imaginile, tu povestești. 📖 Citesc eu: citești singur.'),
  ));
}

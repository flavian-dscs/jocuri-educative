// 🧩 Codez cu Kooli: desenele (SVG, fără imagini): harta cu drum, copaci, case, apă, stele, becuri, garajul și steagul;
// mașinuța văzută de sus, roboțelul, creionul; roboțelul mare care dansează; iconițele blocurilor.
const C = 40; // latura unei căsuțe

const copac = (x, y) => `<g transform="translate(${x + 20} ${y + 22})"><ellipse cx="0" cy="14" rx="13" ry="4" fill="#3f7d3a" opacity=".35"/><rect x="-3" y="2" width="6" height="12" rx="2" fill="#8a5a33"/><circle r="12" cy="-2" fill="#3e9b4f"/><circle r="8" cx="-5" cy="-6" fill="#58b865"/><circle r="3" cx="4" cy="-8" fill="#8fd98f" opacity=".8"/></g>`;
const tufis = (x, y) => `<g transform="translate(${x + 20} ${y + 24})"><ellipse cx="0" cy="8" rx="14" ry="4" fill="#3f7d3a" opacity=".3"/><circle r="8" cx="-6" fill="#4fae5c"/><circle r="9" cx="5" cy="-2" fill="#5fc06b"/><circle r="2.4" cx="-4" cy="-3" fill="#f472b6"/><circle r="2.4" cx="6" cy="-6" fill="#fde047"/></g>`;
const casa = (x, y) => `<g transform="translate(${x + 20} ${y + 22})"><rect x="-13" y="-4" width="26" height="18" rx="2" fill="#fde7c7" stroke="#c9905a" stroke-width="1.5"/><path d="M-16 -3 L0 -16 L16 -3 Z" fill="#e2725b"/><rect x="-4" y="5" width="8" height="9" rx="1.5" fill="#a5673f"/><rect x="-11" y="0" width="6" height="5" fill="#9ad4f5"/><rect x="5" y="0" width="6" height="5" fill="#9ad4f5"/></g>`;
const apa = (x, y) => `<g><rect x="${x + 1}" y="${y + 1}" width="38" height="38" rx="9" fill="#7cc8f2"/><path d="M${x + 7} ${y + 16} q5 -4 10 0 t10 0 t10 0 M${x + 5} ${y + 27} q5 -4 10 0 t10 0 t10 0" fill="none" stroke="#e0f4ff" stroke-width="2.2" stroke-linecap="round"/></g>`;
const stea = (x, y, cls = '') => `<g class="cd-stea ${cls}" data-k="${x / C},${y / C}" transform="translate(${x + 20} ${y + 20})"><path d="M0 -12 L3.5 -4 L12 -3.6 L5.4 2 L7.4 10.6 L0 6 L-7.4 10.6 L-5.4 2 L-12 -3.6 L-3.5 -4 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5" stroke-linejoin="round"/></g>`;
const bec = (x, y) => `<g class="cd-bec" data-k="${x / C},${y / C}" transform="translate(${x + 20} ${y + 19})"><circle class="cd-halou" r="16" fill="#fde047" opacity="0"/><path d="M-7 -2 a7 7 0 1 1 14 0 c0 4 -3 5 -3 8 h-8 c0 -3 -3 -4 -3 -8 Z" class="cd-sticla" fill="#e5e7eb" stroke="#94a3b8" stroke-width="1.4"/><rect x="-4" y="7" width="8" height="5" rx="1.5" fill="#94a3b8"/></g>`;
const garaj = (x, y) => `<g transform="translate(${x + 20} ${y + 21})"><path d="M-15 14 V-4 L0 -15 L15 -4 V14 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/><rect x="-9" y="0" width="18" height="14" rx="2" fill="#f59e0b"/><path d="M-9 4 H9 M-9 8 H9 M-9 12 H9" stroke="#b45309" stroke-width="1"/></g>`;
const steag = (x, y) => `<g transform="translate(${x + 20} ${y + 20})"><ellipse cy="15" rx="9" ry="3" fill="#000" opacity=".15"/><rect x="-6" y="-15" width="2.6" height="30" rx="1.2" fill="#64748b"/><path d="M-3.4 -15 L13 -9 L-3.4 -3 Z" fill="#ef4444"/></g>`;

/** Harta: { randuri, w, hh } (din motor.lume). actor: 'masina' | 'robot' | 'creion'. */
export function hartaSvg(L, actor) {
  const w = L.w * C;
  const hh = L.hh * C;
  const desen = actor === 'creion';
  let jos = `<rect width="${w}" height="${hh}" rx="14" fill="${desen ? '#fffdf7' : '#bde59b'}"/>`;
  let sus = '';
  L.randuri.forEach((r, j) => r.forEach((ch, i) => {
    const x = i * C;
    const y = j * C;
    if (desen) {
      jos += `<rect x="${x + 2}" y="${y + 2}" width="36" height="36" rx="7" fill="${ch === 'x' || ch === 'S' ? '#ede9fe' : '#f8fafc'}" stroke="${ch === 'x' || ch === 'S' ? '#8b5cf6' : '#e2e8f0'}" stroke-width="${ch === 'x' || ch === 'S' ? 2 : 1}" stroke-dasharray="${ch === 'x' || ch === 'S' ? '4 3' : ''}"/>`;
      return;
    }
    const drum = '.SG*bgr'.includes(ch);
    if (drum) {
      const cul = ch === 'g' ? '#86efac' : ch === 'r' ? '#fca5a5' : '#e8dcc6';
      jos += `<rect x="${x + 1.5}" y="${y + 1.5}" width="37" height="37" rx="8" fill="${cul}" stroke="#cdbb9a" stroke-width="1"/>`;
      if (ch === 'g' || ch === 'r') jos += `<circle cx="${x + 20}" cy="${y + 20}" r="6" fill="${ch === 'g' ? '#16a34a' : '#dc2626'}" opacity=".55"/>`;
    }
    if (ch === '#') sus += copac(x, y);
    else if (ch === 't') sus += tufis(x, y);
    else if (ch === 'h') sus += casa(x, y);
    else if (ch === '~') jos += apa(x, y);
    else if (ch === '*') sus += stea(x, y);
    else if (ch === 'b') sus += bec(x, y);
    else if (ch === 'G') sus += actor === 'masina' ? garaj(x, y) : steag(x, y);
  }));
  return `<svg class="cd-harta" viewBox="-4 -4 ${w + 8} ${hh + 8}" xmlns="http://www.w3.org/2000/svg">${jos}<g class="cd-vopsit"></g>${sus}<g class="cd-actor-loc"></g></svg>`;
}

/** Personajul de pe hartă, desenat cu fața spre dreapta (se rotește după direcție, în afară de roboțel). */
export function actorSvg(actor) {
  if (actor === 'masina') {
    return `<g class="cd-corp"><ellipse cx="1" cy="2" rx="17" ry="12" fill="#000" opacity=".15"/><rect x="-13" y="-13" width="7" height="5" rx="2" fill="#1f2937"/><rect x="5" y="-13" width="7" height="5" rx="2" fill="#1f2937"/><rect x="-13" y="8" width="7" height="5" rx="2" fill="#1f2937"/><rect x="5" y="8" width="7" height="5" rx="2" fill="#1f2937"/><rect x="-16" y="-10" width="32" height="20" rx="8" fill="#ef4444"/><rect x="2" y="-7" width="7" height="14" rx="3" fill="#bae6fd"/><rect x="-11" y="-7" width="8" height="14" rx="3" fill="#fecaca"/><circle cx="15" cy="-6" r="2" fill="#fde047"/><circle cx="15" cy="6" r="2" fill="#fde047"/></g>`;
  }
  if (actor === 'creion') {
    return `<g class="cd-corp"><ellipse cx="0" cy="4" rx="15" ry="6" fill="#000" opacity=".12"/><rect x="-14" y="-5" width="20" height="10" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1"/><rect x="-17" y="-5" width="5" height="10" rx="2" fill="#f9a8d4"/><path d="M6 -5 L16 0 L6 5 Z" fill="#fde7c7"/><path d="M12.5 -1.8 L16 0 L12.5 1.8 Z" fill="#6d28d9"/></g>`;
  }
  // roboțelul: privit din față; săgeata de sub el arată încotro se uită
  return `<g class="cd-sageata"><path d="M10 -5 L17 0 L10 5 Z" fill="#0ea5e9"/></g><g class="cd-corp cd-robot-mic"><ellipse cx="0" cy="15" rx="11" ry="3" fill="#000" opacity=".15"/><rect x="-3" y="-17" width="2" height="5" fill="#64748b"/><circle cx="-2" cy="-18" r="2.4" class="cd-antena" fill="#f87171"/><rect x="-10" y="-13" width="20" height="13" rx="5" fill="#bfdbfe" stroke="#3b82f6" stroke-width="1.4"/><circle cx="-4" cy="-7" r="2.2" fill="#1e3a8a"/><circle cx="4" cy="-7" r="2.2" fill="#1e3a8a"/><rect x="-8" y="1" width="16" height="11" rx="3" fill="#60a5fa"/><rect x="-6" y="12" width="4" height="3" rx="1" fill="#1e40af"/><rect x="2" y="12" width="4" height="3" rx="1" fill="#1e40af"/></g>`;
}
export const ROT = [-90, 0, 90, 180];
export const C_CASUTA = C;

// ---------------------------------------------------------------- roboțelul mare (dansul)
/** Roboțelul care dansează; fiecare mișcare e o clasă CSS (cd-p-M, cd-p-J …) pusă pe <svg> câteva clipe. */
export function robotMare(culoare = '#60a5fa', eticheta = '') {
  return `<svg class="cd-dansator" viewBox="-60 -80 120 150" xmlns="http://www.w3.org/2000/svg" aria-label="${eticheta}">
  <ellipse class="cd-umbra" cx="0" cy="62" rx="30" ry="6" fill="#000" opacity=".15"/>
  <g class="cd-tot"><g class="cd-trunchi">
    <g class="cd-mana-st"><rect x="-42" y="-6" width="10" height="34" rx="5" fill="${culoare}" stroke="#1e40af" stroke-width="2"/><circle cx="-37" cy="31" r="6.5" fill="#bfdbfe" stroke="#1e40af" stroke-width="2"/></g>
    <g class="cd-mana-dr"><rect x="32" y="-6" width="10" height="34" rx="5" fill="${culoare}" stroke="#1e40af" stroke-width="2"/><circle cx="37" cy="31" r="6.5" fill="#bfdbfe" stroke="#1e40af" stroke-width="2"/></g>
    <rect x="-30" y="-10" width="60" height="46" rx="12" fill="${culoare}" stroke="#1e40af" stroke-width="2.4"/>
    <rect x="-14" y="2" width="28" height="18" rx="5" fill="#dbeafe"/><circle cx="-6" cy="11" r="3" fill="#f87171"/><circle cx="6" cy="11" r="3" fill="#34d399"/>
    <g class="cd-cap"><rect x="-2" y="-66" width="4" height="12" fill="#64748b"/><circle class="cd-antena" cx="0" cy="-68" r="5" fill="#fbbf24"/>
      <rect x="-26" y="-56" width="52" height="42" rx="14" fill="#dbeafe" stroke="#1e40af" stroke-width="2.4"/>
      <circle cx="-10" cy="-38" r="5.5" fill="#1e3a8a"/><circle cx="10" cy="-38" r="5.5" fill="#1e3a8a"/><circle cx="-8.5" cy="-40" r="1.8" fill="#fff"/><circle cx="11.5" cy="-40" r="1.8" fill="#fff"/>
      <path d="M-9 -25 Q0 -18 9 -25" fill="none" stroke="#1e3a8a" stroke-width="2.6" stroke-linecap="round"/><circle cx="-18" cy="-27" r="3.5" fill="#fda4af" opacity=".7"/><circle cx="18" cy="-27" r="3.5" fill="#fda4af" opacity=".7"/></g>
  </g>
  <rect x="-20" y="36" width="12" height="20" rx="4" fill="${culoare}" stroke="#1e40af" stroke-width="2"/><rect x="8" y="36" width="12" height="20" rx="4" fill="${culoare}" stroke="#1e40af" stroke-width="2"/>
  <rect x="-24" y="54" width="18" height="7" rx="3.5" fill="#1e40af"/><rect x="6" y="54" width="18" height="7" rx="3.5" fill="#1e40af"/></g></svg>`;
}

// ---------------------------------------------------------------- iconițele blocurilor
const sag = (rot, cul = '#fff') => `<svg viewBox="-20 -20 40 40"><g transform="rotate(${rot})"><path d="M-12 0 H8 M2 -8 L11 0 L2 8" fill="none" stroke="${cul}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const rotire = (s) => `<svg viewBox="-20 -20 40 40"><g transform="scale(${s} 1)"><path d="M-8 10 A11 11 0 1 1 9 4" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M-14 3 L-8 11 L-1 4" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const omulet = (poza) => `<svg viewBox="-20 -22 40 44"><g fill="#fff" stroke="#fff" stroke-linecap="round" stroke-width="4">${poza}</g></svg>`;
const POZE = {
  M: '<circle cx="0" cy="-12" r="5" stroke="none"/><path d="M0 -6 V8 M-10 -16 L-5 -3 M10 -16 L5 -3 M0 8 L-6 18 M0 8 L6 18" fill="none"/>',
  J: '<circle cx="0" cy="-15" r="5" stroke="none"/><path d="M0 -9 V4 M-9 -6 L0 -3 L9 -6 M0 4 L-8 10 M0 4 L8 10 M-12 18 H12" fill="none" stroke-dasharray=""/>',
  T: '<path d="M-12 -4 A12 12 0 1 1 -6 10" fill="none"/><path d="M-15 2 L-6 11 L1 3" fill="none"/>',
  B: '<path d="M-12 -10 L-2 0 M12 -10 L2 0 M-4 -14 L-6 -18 M4 -14 L6 -18 M0 -12 V-17" fill="none"/><circle cx="0" cy="6" r="6" stroke="none"/>',
  W: '<circle cx="-4" cy="-6" r="5" stroke="none"/><path d="M-4 0 V14 M-4 4 L-12 10 M-4 4 L8 -10 M8 -14 L14 -18 M11 -6 L17 -8" fill="none"/>',
  S: '<circle cx="8" cy="-2" r="5" stroke="none"/><path d="M4 2 L-8 -4 L-8 16 M-2 0 L2 12" fill="none"/>',
};
const becIc = '<svg viewBox="-20 -20 40 40"><path d="M-8 -3 a8 8 0 1 1 16 0 c0 5 -4 6 -4 10 h-8 c0 -4 -4 -5 -4 -10 Z" fill="#fff"/><rect x="-4" y="9" width="8" height="5" rx="1.5" fill="#fff" opacity=".8"/></svg>';
const repIc = '<svg viewBox="-20 -20 40 40"><path d="M-11 -2 A11 11 0 0 1 9 -7 M11 2 A11 11 0 0 1 -9 7" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round"/><path d="M5 -13 L10 -7 L3 -4 M-5 13 L-10 7 L-3 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const panaIc = '<svg viewBox="-20 -20 40 40"><rect x="-11" y="-14" width="2.8" height="28" rx="1.4" fill="#fff"/><path d="M-8 -14 H12 V0 H-8 Z" fill="#fff" opacity=".35"/><path d="M-8 -14 h5 v5 h-5 z M2 -14 h5 v5 h-5 z M-3 -9 h5 v5 h-5 z M7 -9 h5 v5 h-5 z M-8 -4 h5 v4 h-5 z M2 -4 h5 v4 h-5 z" fill="#fff"/></svg>';
const dacaIc = '<svg viewBox="-20 -20 40 40"><path d="M-7 -6 a7 7 0 1 1 10 6 c-3 2 -3 3 -3 7" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="0" cy="14" r="2.8" fill="#fff"/></svg>';
const fnIc = '<svg viewBox="-20 -20 40 40"><path d="M0 -15 L4.4 -5 L15 -4.6 L6.8 2.4 L9.4 13.4 L0 7.6 L-9.4 13.4 L-6.8 2.4 L-15 -4.6 L-4.4 -5 Z" fill="#fff"/></svg>';
export const ICON_BLOC = {
  sus: sag(-90), dr: sag(0), jos: sag(90), st: sag(180), F: sag(-90),
  L: rotire(-1), R: rotire(1), A: becIc,
  M: omulet(POZE.M), J: omulet(POZE.J), T: omulet(POZE.T), B: omulet(POZE.B), W: omulet(POZE.W), S: omulet(POZE.S),
  rep: repIc, pana: panaIc, daca: dacaIc, dacaAltfel: dacaIc, fn: fnIc,
};
// condițiile lui „Dacă”: o căsuță cu drum în față / stânga / dreapta, verde, roșie, bec
export const ICON_COND = {
  F: '<svg viewBox="-20 -20 40 40"><rect x="-6" y="-17" width="12" height="34" rx="3" fill="#e8dcc6"/><path d="M0 8 V-10 M-6 -4 L0 -11 L6 -4" fill="none" stroke="#475569" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  L: '<svg viewBox="-20 -20 40 40"><path d="M6 17 V-4 H-17" fill="none" stroke="#e8dcc6" stroke-width="12" stroke-linejoin="round"/><path d="M6 12 V-4 H-10 M-4 -10 L-11 -4 L-4 2" fill="none" stroke="#475569" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  R: '<svg viewBox="-20 -20 40 40"><path d="M-6 17 V-4 H17" fill="none" stroke="#e8dcc6" stroke-width="12" stroke-linejoin="round"/><path d="M-6 12 V-4 H10 M4 -10 L11 -4 L4 2" fill="none" stroke="#475569" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  g: '<svg viewBox="-20 -20 40 40"><rect x="-15" y="-15" width="30" height="30" rx="7" fill="#86efac" stroke="#16a34a" stroke-width="2"/><circle r="6" fill="#16a34a"/></svg>',
  r: '<svg viewBox="-20 -20 40 40"><rect x="-15" y="-15" width="30" height="30" rx="7" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/><circle r="6" fill="#dc2626"/></svg>',
  b: `<svg viewBox="-20 -20 40 40"><path d="M-8 -3 a8 8 0 1 1 16 0 c0 5 -4 6 -4 10 h-8 c0 -4 -4 -5 -4 -10 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/><rect x="-4" y="9" width="8" height="5" rx="1.5" fill="#94a3b8"/></svg>`,
};

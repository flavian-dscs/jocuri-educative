// 🎨 Piesele mici, de apă și păsările: gâze, broaște, pești, delfini, balene, păsări, cuiburi, ouă, pene.
// Stilul e cel al mostrei („Ursulețul care număra stelele”): forme plate și rotunde, fețe drăguțe, fără contur.
// Fiecare piesă e desenată la o mărime comodă (D unități) și micșorată la înălțimea ei firească (h).
// Contractul pieselor și regulile stilului: ../README.md.
import { ochi, gura, obraji, uid, alege } from '../baza.mjs';

// ---------------------------------------------------------------- ajutoare
/** Rotunjește numerele lungi (cel mult o zecimală), ca SVG-ul să rămână mic. */
const r1 = (s) => s.replace(/-?\d+\.\d{2,}/g, (m) => String(Math.round(+m * 10) / 10));
/** Micșorează desenul făcut la mărimea D la înălțimea firească h. */
const piesa = (h, D, s) => `<g transform="scale(${+(h / D).toFixed(3)})">${r1(s)}</g>`;
/** Starea: poza, ochii (cine doarme are ochii închiși), fața, varianta. */
const st = (o = {}) => {
  const poza = o.poza || 'sta';
  return { poza, ochi: o.ochi || (poza === 'doarme' ? 'inchisi' : 'deschisi'), fata: o.fata || 'zambet', v: o.v || 0 };
};
const umbraM = (rx, ry = rx * 0.2, cx = 0) => `<ellipse cx="${cx}" cy="0" rx="${rx}" ry="${ry}" fill="#000" opacity=".2"/>`;
const resp = (s) => `<g class="il-respira">${s}</g>`;
const plut = (s) => `<g class="il-pluteste">${s}</g>`;
const tr = (x, y, s, k) => `<g transform="translate(${x} ${y})${k ? ` scale(${k})` : ''}">${s}</g>`;

/** Un singur ochi (pentru capetele din profil). */
function unOchi(x, y, stare = 'deschisi', r = 4, pl = '#999', c = '#2a1a10') {
  if (stare === 'inchisi') return `<path d="M${x - r * 1.2} ${y} q${r * 1.2} ${r} ${r * 2.4} 0" stroke="${c}" stroke-width="${Math.max(1.4, r * 0.5)}" fill="none" stroke-linecap="round"/>`;
  if (stare === 'grei') return `<ellipse cx="${x}" cy="${y + r * 0.2}" rx="${r}" ry="${r * 0.8}" fill="${c}"/><rect x="${x - r * 1.2}" y="${y - r * 1.25}" width="${r * 2.4}" height="${r * 1.25}" fill="${pl}"/><path d="M${x - r * 1.1} ${y} q${r * 1.1} ${-r * 0.5} ${r * 2.2} 0" stroke="${c}" stroke-width="${Math.max(1.2, r * 0.38)}" fill="none" stroke-linecap="round"/>`;
  return `<g class="il-clipire"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${c}"/><circle cx="${x + r * 0.38}" cy="${y - r * 0.42}" r="${r * 0.36}" fill="#fff"/></g>`;
}
/** Ochi cu albul ochiului (pentru fețele închise la culoare și pentru pești). */
function ochiAlb(x, y, stare, r, pl) {
  if (stare === 'inchisi') return unOchi(x, y, 'inchisi', r * 0.85);
  const alb = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  if (stare === 'grei') return `${alb}<path d="M${x - r} ${y} a${r} ${r} 0 0 1 ${r * 2} 0 Z" fill="${pl}"/><circle cx="${x + r * 0.15}" cy="${y + r * 0.3}" r="${r * 0.5}" fill="#2a1a10"/><path d="M${x - r} ${y} h${r * 2}" stroke="#2a1a10" stroke-width="${Math.max(1, r * 0.25)}" stroke-linecap="round"/>`;
  return `${alb}<g class="il-clipire"><circle cx="${x + r * 0.2}" cy="${y + r * 0.05}" r="${r * 0.62}" fill="#2a1a10"/><circle cx="${x + r * 0.42}" cy="${y - r * 0.2}" r="${r * 0.22}" fill="#fff"/></g>`;
}
/** Sprâncenele triste (o pereche). */
const triste = (x, y, l = 4, c = '#2a1a10') => (`<path d="M${-x - l} ${y - l * 0.5} L${-x + l * 0.6} ${y}" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/><path d="M${x + l} ${y - l * 0.5} L${x - l * 0.6} ${y}" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>`);
/** Gura mică, din profil (o linie lângă cioc / bot). */
const guraProfil = (x, y, fata, l = 4) => fata === 'mirat'
  ? `<ellipse cx="${x}" cy="${y + 1}" rx="${l * 0.4}" ry="${l * 0.5}" fill="#2a1a10"/>`
  : fata === 'trist' ? `<path d="M${x - l} ${y + l * 0.4} q${l * 0.8} ${-l * 0.6} ${l * 1.6} 0" stroke="#2a1a10" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    : fata === 'rade' ? `<path d="M${x - l} ${y - 1} q${l} ${l * 1.4} ${l * 2} 0 z" fill="#2a1a10"/>`
      : `<path d="M${x - l} ${y} q${l} ${fata === 'neutru' ? 0 : l * 0.7} ${l * 2} 0" stroke="#2a1a10" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
/** Ciocul mic, din față. Pentru „mirat” și „râde” e deschis. */
function cioc(y, fata, c = '#e8a23c', l = 4) {
  if (fata === 'mirat' || fata === 'rade') return `<path d="M${-l} ${y} L${l} ${y} L0 ${y + l * 0.9} Z" fill="${c}"/><path d="M${-l * 0.6} ${y + l * 1.3} L${l * 0.6} ${y + l * 1.3} L0 ${y + l * 2} Z" fill="${c}" opacity=".85"/><ellipse cx="0" cy="${y + l * 1.1}" rx="${l * 0.5}" ry="${l * 0.3}" fill="#7a2a20"/>`;
  return `<path d="M${-l} ${y} Q0 ${y - l * 0.4} ${l} ${y} L0 ${y + l * 1.5} Z" fill="${c}"/><path d="M${-l * 0.5} ${y + 0.3} Q0 ${y} ${l * 0.5} ${y + 0.3}" stroke="#fff" stroke-width="1" opacity=".5" fill="none"/>`;
}
/** O spirală (pentru cochilia melcului). */
function spirala(cx, cy, r, ture = 2.3) {
  const n = 40;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = t * ture * Math.PI * 2;
    const rr = r * (0.12 + 0.88 * t);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d;
}

// ---------------------------------------------------------------- păsărelele (🐦, 🦜, 🕊️)
// Corpul e din profil (privește spre dreapta), capul e din față: așa au fețe drăguțe, ca bufnița din mostră.
const PASARI = [
  { nume: 'vrabie', corp: '#a9774c', burta: '#efe0c4', cap: '#b4845a', aripa: '#7a4e2b', coada: '#7a4e2b', cioc: '#7a6048', picior: '#c98a5a', dungi: '#e2c38e',
    fata: '<path d="M-16 -4 A16.5 16.5 0 0 1 16 -4 Q8 -9 0 -9 Q-8 -9 -16 -4Z" fill="#8a5a36"/><ellipse cx="-9" cy="5" rx="6" ry="5" fill="#ece3d2"/><ellipse cx="9" cy="5" rx="6" ry="5" fill="#ece3d2"/><path d="M-4 7 q4 5 8 0 v4 q-4 3 -8 0z" fill="#5a4030"/>' },
  { nume: 'pițigoi', corp: '#8fac58', burta: '#f3cf4a', cap: '#2e3042', aripa: '#6f8fb8', coada: '#4e6a8f', cioc: '#3a3a44', picior: '#7a8090', dunga: '#2e3042', dungi: '#e8eef5',
    fata: '<ellipse cx="-8" cy="1" rx="7.5" ry="7.5" fill="#f7f4ec"/><ellipse cx="8" cy="1" rx="7.5" ry="7.5" fill="#f7f4ec"/><path d="M-3 8 h6 l-1 6 h-4z" fill="#2e3042"/>' },
  { nume: 'măcăleandru', corp: '#9b7a55', burta: '#f1e6d6', cap: '#9b7a55', aripa: '#7d5f40', coada: '#7d5f40', cioc: '#5a4636', picior: '#b88a6a', piept: '#ef8a48',
    fata: '<path d="M-14 -3 Q0 -9 14 -3 Q17 10 0 16 Q-17 10 -14 -3Z" fill="#ef8a48"/>' },
  { nume: 'sticlete', corp: '#c9a27a', burta: '#f3e8d8', cap: '#f5efe4', aripa: '#33303a', coada: '#33303a', cioc: '#e8d2b0', picior: '#c9a090', dungi: '#f2c84a',
    fata: '<path d="M-16 -5 A16.5 16.5 0 0 1 16 -5 Q0 -12 -16 -5Z" fill="#33303a"/><path d="M-10 -5 Q0 -9 10 -5 Q12 6 0 11 Q-12 6 -10 -5Z" fill="#d9483a"/>' },
  { nume: 'mierlă', corp: '#3e3744', burta: '#4a4250', cap: '#3e3744', aripa: '#2f2934', coada: '#2f2934', cioc: '#f0a030', picior: '#8a6a50',
    fata: '<circle cx="-6" cy="-2" r="4.8" fill="#f0a030"/><circle cx="6" cy="-2" r="4.8" fill="#f0a030"/>' },
];
const PAPAGAL = { nume: 'papagal', corp: '#5db04c', burta: '#8fcc5a', cap: '#5db04c', aripa: '#f2c84a', coada: '#3f8f5a', cioc: '#efe2c0', picior: '#9a9aa8', carlig: true, lunga: true, dungi: '#e8a838',
  fata: '<path d="M-14 -8 Q0 -20 14 -8 Q0 -12 -14 -8Z" fill="#e0583a"/><ellipse cx="-6" cy="-1" rx="6" ry="6" fill="#f3f0d8"/><ellipse cx="6" cy="-1" rx="6" ry="6" fill="#f3f0d8"/>' };
const PORUMBEL = { nume: 'porumbel', corp: '#a3abbd', burta: '#bfc6d4', cap: '#8f98ad', aripa: '#8a92a8', coada: '#6f7790', cioc: '#6b5a5a', picior: '#d9707a', dungi: '#55596c', gat: true,
  fata: '<circle cx="-6" cy="-2" r="4.6" fill="#f0b050"/><circle cx="6" cy="-2" r="4.6" fill="#f0b050"/><ellipse cx="0" cy="3" rx="3" ry="2" fill="#eef0f4"/>' };

/** Capul păsării, din față, centrat în (0,0), raza 17. */
function capPasare(c, s) {
  const lid = c.cap;
  const ciocS = c.carlig
    ? `<path d="M-4.5 2 Q0 -1 4.5 2 Q6 9 1 12 Q0 9 -2 8 Q-5 6 -4.5 2Z" fill="${c.cioc}"/><path d="M-3 7 Q0 10 2 8" stroke="#9a8a6a" stroke-width="1" fill="none"/>`
    : cioc(3, s.fata, c.cioc, 4);
  return `<circle r="17" fill="${c.cap}"/>${c.fata || ''}<path d="M-16 4 A17 17 0 0 0 16 4 A17 13 0 0 1 -16 4Z" fill="#000" opacity=".1"/>
${obraji(10, 6, 3.2)}${ochi(6, -2, { stare: s.ochi, r: 3.2, pleoapa: lid })}${s.fata === 'trist' ? triste(6, -8, 3) : ''}${ciocS}
<ellipse cx="-6" cy="-11" rx="4" ry="2" fill="#fff" opacity=".3"/>`;
}
/** Păsărica întreagă (desen la mărimea 64). */
function pasare(c, o) {
  const s = st(o);
  const aripaDungi = c.dungi ? `<path d="M-11 -31 l7 3 M-13 -25 l7 3" stroke="${c.dungi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>` : '';
  const gat = c.gat ? '<path d="M-6 -40 Q6 -46 18 -38 Q14 -30 2 -30 Q-6 -32 -6 -40Z" fill="#7fae96" opacity=".8"/><path d="M0 -38 Q8 -42 16 -36" stroke="#a585c0" stroke-width="3" fill="none" opacity=".7"/>' : '';
  const piept = c.piept ? `<ellipse cx="6" cy="-30" rx="12" ry="9" fill="${c.piept}"/>` : '';
  const dunga = c.dunga ? `<path d="M7 -34 Q6 -24 5 -12" stroke="${c.dunga}" stroke-width="4" stroke-linecap="round" fill="none"/>` : '';
  const coadaL = c.lunga ? `<path d="M-12 -24 L-40 -6 Q-42 -2 -36 -4 L-10 -16Z" fill="${c.coada}"/><path d="M-30 -10 L-40 -6 Q-42 -2 -36 -4Z" fill="#4a8fd0"/>`
    : '<path d="M-12 -28 L-34 -40 Q-37 -34 -33 -30 L-36 -25 Q-31 -18 -12 -18Z" fill="COADA"/>'.replace('COADA', c.coada);
  const corp = (k = 1) => `<ellipse cx="0" cy="-26" rx="${19 * k}" ry="${17 * k}" fill="${c.corp}"/><ellipse cx="4" cy="-21" rx="${13 * k}" ry="${12 * k}" fill="${c.burta}"/>${piept}${dunga}${gat}
<path d="M-19 -24 A19 17 0 0 0 19 -24 A19 12 0 0 1 -19 -24Z" fill="#000" opacity=".1"/>`;
  const aripa = `<path d="M-17 -33 Q-4 -42 7 -31 Q3 -18 -12 -16 Q-21 -22 -17 -33Z" fill="${c.aripa}"/>${aripaDungi}`;
  const picioare = (merge) => `<path d="${merge ? 'M-4 -11 L-9 0 M5 -11 L10 0' : 'M-5 -11 V0 M5 -11 V0'}" stroke="${c.picior}" stroke-width="2.2" stroke-linecap="round"/><path d="${merge ? 'M-13 0 h7 M7 0 h7' : 'M-9 0 h7 M2 0 h7'}" stroke="${c.picior}" stroke-width="2" stroke-linecap="round"/>`;
  if (s.poza === 'doarme') {
    return `${umbraM(22)}${resp(`${coadaL.replace(/-28|-24/, '-22')}<path d="M-5 -6 V0 M5 -6 V0" stroke="${c.picior}" stroke-width="2.2" stroke-linecap="round"/>
<ellipse cx="0" cy="-20" rx="23" ry="19" fill="${c.corp}"/><ellipse cx="4" cy="-15" rx="16" ry="12" fill="${c.burta}"/>${piept.replace('cy="-30"', 'cy="-24"')}
<path d="M-23 -18 A23 19 0 0 0 23 -18 A23 13 0 0 1 -23 -18Z" fill="#000" opacity=".1"/>
<path d="M-20 -26 Q-4 -34 10 -22 Q6 -8 -12 -6 Q-24 -12 -20 -26Z" fill="${c.aripa}"/>${tr(6, -36, capPasare(c, s), 0.95)}`)}`;
  }
  if (s.poza === 'zboara') {
    return `<g transform="rotate(-6 0 -30)">${coadaL}<path d="M-2 -36 Q-18 -68 -34 -60 Q-24 -44 -10 -30Z" fill="${c.aripa}" opacity=".85"/>
${corp()}<path d="M-6 -10 l-4 4 M4 -10 l-3 4" stroke="${c.picior}" stroke-width="2" stroke-linecap="round"/>
<path d="M0 -34 Q8 -70 30 -64 Q22 -44 8 -28Z" fill="${c.aripa}"/>${aripaDungi.replace('M-11 -31 l7 3 M-13 -25 l7 3', 'M10 -54 l8 3 M7 -46 l8 3')}${tr(5, -46, capPasare(c, s))}</g>`;
  }
  const merge = s.poza === 'merge';
  return `${umbraM(20)}${resp(`${coadaL}${picioare(merge)}${corp()}${aripa}${tr(5, -46, capPasare(c, s))}`)}`;
}

// ---------------------------------------------------------------- gâzele
function melc(o) {
  const s = st(o);
  const [cc, cu] = alege([['#d98c4e', '#a9622f'], ['#c98aa8', '#9f5f82'], ['#e2b45a', '#b5843a'], ['#a6b46a', '#77854a']], s.v);
  const piele = '#e9c9a0';
  const casa = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cc}"/><path d="M${x - r} ${y + 2} A${r} ${r} 0 0 0 ${x + r} ${y + 2} A${r} ${r * 0.7} 0 0 1 ${x - r} ${y + 2}Z" fill="#000" opacity=".12"/>
<path d="${spirala(x + 1, y + 1, r * 0.78)}" stroke="${cu}" stroke-width="${r * 0.16}" fill="none" stroke-linecap="round"/><ellipse cx="${x - r * 0.45}" cy="${y - r * 0.55}" rx="${r * 0.28}" ry="${r * 0.16}" fill="#fff" opacity=".45" transform="rotate(-30 ${x - r * 0.45} ${y - r * 0.55})"/>`;
  const fata = `${obraji(6, 3, 2.4)}${ochi(3.6, -2, { stare: s.ochi, r: 2.3, pleoapa: piele })}${s.fata === 'trist' ? triste(3.6, -6, 2) : ''}${gura(2.5, { fata: s.fata, l: 2.6 })}`;
  if (s.poza === 'doarme') {
    return `${umbraM(22)}${resp(`<path d="M-20 0 Q-22 -6 -14 -6 L20 -6 Q26 -6 24 0Z" fill="${piele}"/>${casa(-2, -22, 20)}${tr(16, -8, `<circle r="7.5" fill="${piele}"/>${fata}`)}`)}`;
  }
  const dx = s.poza === 'merge' ? 4 : 0;
  return `${umbraM(28)}${resp(`<path d="M-30 0 Q-34 -6 -24 -7 L${14 + dx} -7 Q${22 + dx} -9 ${24 + dx} -20 Q${25 + dx} -33 ${33 + dx} -33 Q${42 + dx} -33 ${41 + dx} -20 L${41 + dx} -5 Q${41 + dx} 0 ${35 + dx} 0Z" fill="${piele}"/>
<path d="M-30 0 L${35 + dx} 0 Q${41 + dx} 0 ${41 + dx} -4 L-26 -4Z" fill="#000" opacity=".1"/>
<path d="M${30 + dx} -36 L${27 + dx} -46 M${37 + dx} -36 L${40 + dx} -46" stroke="${piele}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${27 + dx}" cy="-47" r="2.6" fill="${piele}"/><circle cx="${40 + dx}" cy="-47" r="2.6" fill="${piele}"/>
${casa(-4, -25, 19)}${tr(33 + dx, -26, fata)}`)}`;
}

function albina(o) {
  const s = st(o);
  const g = uid('alb');
  const y = s.poza === 'doarme' ? 10 : 0;
  const aripi = s.poza === 'doarme'
    ? '<ellipse cx="-6" cy="-34" rx="12" ry="6" fill="#eef6ff" opacity=".85" transform="rotate(10 -6 -34)"/>'
    : `<g opacity=".85"><ellipse cx="-8" cy="-48" rx="8" ry="13" fill="#eef6ff" stroke="#c8dcef" transform="rotate(-28 -8 -48)"/><ellipse cx="3" cy="-50" rx="7" ry="12" fill="#f6fbff" stroke="#c8dcef" transform="rotate(${s.poza === 'zboara' ? 24 : 12} 3 -50)"/></g>`;
  const corp = `<clipPath id="${g}"><ellipse cx="-3" cy="-28" rx="17" ry="13"/></clipPath><ellipse cx="-3" cy="-28" rx="17" ry="13" fill="#f6c945"/>
<g clip-path="url(#${g})"><rect x="-12" y="-42" width="5" height="28" fill="#4a3020"/><rect x="-2" y="-42" width="5" height="28" fill="#4a3020"/><path d="M-20 -24 A17 13 0 0 0 14 -24 V-10 H-20Z" fill="#000" opacity=".12"/></g>
<path d="M-20 -28 l-5 1 l5 2" fill="#4a3020"/>`;
  const cap = `<circle r="11" fill="#f8d35a"/><path d="M-4 -10 Q-6 -18 -10 -19 M4 -10 Q6 -18 10 -19" stroke="#4a3020" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-10" cy="-19" r="2" fill="#4a3020"/><circle cx="10" cy="-19" r="2" fill="#4a3020"/>
${obraji(6.5, 3, 2.4)}${ochi(4, -1, { stare: s.ochi, r: 2.5, pleoapa: '#f8d35a' })}${s.fata === 'trist' ? triste(4, -5, 2) : ''}${gura(3, { fata: s.fata, l: 2.6 })}`;
  const picioare = s.poza === 'doarme' ? '' : '<path d="M-8 -16 l-1 5 M-2 -15 l0 5 M4 -16 l1 5" stroke="#4a3020" stroke-width="1.6" stroke-linecap="round"/>';
  const tot = `${picioare}${aripi.includes('rotate(10') ? '' : aripi}${corp}${aripi.includes('rotate(10') ? aripi : ''}${tr(13, -31, cap)}`;
  if (s.poza === 'doarme') return `${umbraM(20)}${resp(tr(0, y, tot))}`;
  if (s.poza === 'zboara') return plut(tot);
  return `${umbraM(12, 2.4)}${plut(tot)}`;
}

function furnica(o) {
  const s = st(o);
  const c = '#a8503a';
  const cd = '#7a3a28';
  const dorm = s.poza === 'doarme';
  const picioare = dorm
    ? `<path d="M-8 -6 l-5 6 M-2 -6 l0 6 M4 -6 l5 6" stroke="${cd}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<path d="M-5 -13 l-8 5 l-3 8 M-2 -12 l-2 6 l-1 6 M1 -13 l6 5 l2 8" stroke="${cd}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dy = dorm ? 6 : 0;
  const cap = `<circle r="10" fill="${c}"/><path d="M-10 2 A10 10 0 0 0 10 2 A10 7 0 0 1 -10 2Z" fill="#000" opacity=".12"/><path d="M-3 -9 Q-4 -17 -9 -19 M3 -9 Q6 -16 11 -17" stroke="${cd}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-9" cy="-19" r="2" fill="${cd}"/><circle cx="11" cy="-17" r="2" fill="${cd}"/>
<ellipse cx="-3" cy="-5" rx="3" ry="1.6" fill="#fff" opacity=".3"/>${ochiAlb(-3.8, -1, s.ochi, 3.4, c)}${ochiAlb(3.8, -1, s.ochi, 3.4, c).replace(/^/, '')}${obraji(6.5, 4, 2)}${gura(5, { fata: s.fata, l: 2.4, culoare: '#3a1a10' })}`;
  return `${umbraM(18)}${resp(`${picioare}${tr(0, dy, `<ellipse cx="-17" cy="-14" rx="11" ry="8.5" fill="${c}"/><ellipse cx="-19" cy="-17" rx="4" ry="2" fill="#fff" opacity=".3"/><ellipse cx="-3" cy="-14" rx="5.5" ry="4.5" fill="${c}"/>${tr(11, -20, cap)}`)}`)}`;
}

function fluture(o) {
  const s = st(o);
  const [ca, ce] = alege([['#f2a04a', '#d06a2a'], ['#8fb0ea', '#5878c4'], ['#f2b0cc', '#d0789e'], ['#f6d65a', '#d9a03a'], ['#f4efe4', '#cfc4b0']], s.v);
  const sus = `<path d="M1 -30 C6 -56 34 -60 31 -40 C29 -30 16 -28 1 -27Z" fill="${ca}"/><path d="M31 -40 C29 -30 16 -28 1 -27 C14 -32 24 -34 31 -40Z" fill="${ce}" opacity=".6"/>
<circle cx="20" cy="-45" r="4.5" fill="#fff" opacity=".7"/><circle cx="27" cy="-38" r="2" fill="${ce}"/>`;
  const jos = `<path d="M1 -25 C14 -26 26 -19 22 -9 C18 0 6 -6 1 -21Z" fill="${ca}"/><circle cx="14" cy="-14" r="3.6" fill="${ce}"/><circle cx="14" cy="-14" r="1.6" fill="#fff" opacity=".7"/>`;
  const aripi = (k) => `<g transform="scale(${k} 1)">${sus}${jos}</g><g transform="scale(${-k} 1)">${sus}${jos}</g>`;
  const cap = `<circle r="7" fill="#6a4e62"/><path d="M-2 -6 Q-5 -14 -9 -14 Q-12 -14 -10 -11 M2 -6 Q5 -14 9 -14 Q12 -14 10 -11" stroke="#5a3e52" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${ochiAlb(-2.8, -0.5, s.ochi, 2.4, '#6a4e62')}${ochiAlb(2.8, -0.5, s.ochi, 2.4, '#6a4e62')}${obraji(4.5, 3, 1.6)}${gura(3, { fata: s.fata, l: 1.8, culoare: '#fff' })}`;
  const corp = `<ellipse cx="0" cy="-20" rx="3" ry="13" fill="#5a3e52"/><path d="M-2.5 -24 h5 M-2.5 -18 h5 M-2.5 -12 h5" stroke="#7a5e72" stroke-width="1"/>${tr(0, -36, cap)}`;
  if (s.poza === 'doarme') {
    return `${umbraM(18, 2.4)}${resp(`<path d="M-4 -8 C-14 -30 -6 -50 6 -52 C12 -44 8 -24 -4 -8Z" fill="${ce}"/><path d="M-2 -8 C-4 -30 10 -50 22 -48 C26 -36 14 -18 -2 -8Z" fill="${ca}"/>
<circle cx="12" cy="-38" r="3.6" fill="#fff" opacity=".7"/><circle cx="8" cy="-26" r="2.2" fill="${ce}"/>
<ellipse cx="-2" cy="-6" rx="12" ry="3.4" fill="#5a3e52"/>${tr(13, -8, cap)}`)}`;
  }
  if (s.poza === 'zboara') return plut(`<g transform="rotate(-8 0 -26)">${aripi(1.05)}${corp}</g>`);
  return `${umbraM(10, 2)}${aripi(0.82)}${corp}`;
}

function greiere(o) {
  const s = st(o);
  const [c, cd] = alege([['#86b84e', '#5f8f36'], ['#9a7a4a', '#6e5430']], s.v);
  const dorm = s.poza === 'doarme';
  const dy = dorm ? 5 : 0;
  const cap = `<circle r="9" fill="${c}"/><path d="M-1 -8 Q-12 -22 -32 -22 M3 -8 Q-4 -24 -24 -30" stroke="${cd}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
${obraji(5.5, 3, 2)}${ochi(3.4, -1.5, { stare: s.ochi, r: 2.2, pleoapa: c })}${s.fata === 'trist' ? triste(3.4, -5, 2) : ''}${gura(3, { fata: s.fata, l: 2.2 })}`;
  const picioare = dorm ? `<path d="M-2 -6 l-3 6 M6 -6 l2 6" stroke="${cd}" stroke-width="1.8" stroke-linecap="round"/>`
    : `<path d="M-2 -10 l-3 10 M6 -10 l3 10" stroke="${cd}" stroke-width="1.8" stroke-linecap="round"/>`;
  return `${umbraM(20)}${resp(`${picioare}${tr(0, dy, `<ellipse cx="-8" cy="-13" rx="18" ry="7.5" fill="${c}"/><path d="M-24 -16 Q-10 -26 8 -18 Q-6 -12 -24 -12Z" fill="${cd}" opacity=".7"/>
<path d="M-26 -12 L-27 ${dorm ? -5 : 0}" stroke="${cd}" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="-14" cy="-20" rx="12" ry="4.2" fill="${c}" transform="rotate(-22 -14 -20)"/><path d="M-22 -18 L-26 -12" stroke="${cd}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M-6 -22 l-4 -2 l4 6z" fill="${cd}" opacity=".4"/>${tr(13, -19, cap)}`)}`)}`;
}

function buburuza(o) {
  const s = st(o);
  const fata = `<circle r="7.5" fill="#33303e"/><path d="M-2 -7 Q-4 -12 -7 -12 M2 -7 Q4 -12 7 -12" stroke="#33303e" stroke-width="1.3" fill="none" stroke-linecap="round"/>
${s.ochi === 'inchisi' ? ochi(2.8, 0, { stare: 'inchisi', r: 1.5, culoare: '#fff' }) : `${ochiAlb(-2.8, -0.5, s.ochi, 2.5, '#33303e')}${ochiAlb(2.8, -0.5, s.ochi, 2.5, '#33303e')}`}
${obraji(5, 3.5, 1.6)}${gura(3.6, { fata: s.fata, l: 1.8, culoare: '#fff' })}`;
  return `${umbraM(18)}${resp(`<path d="M-10 -3 l-2 3 M-2 -3 v3 M6 -3 l2 3" stroke="#33303e" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-17 -3 Q-17 -27 1 -27 Q16 -27 17 -3Z" fill="#e0483a"/><path d="M1 -27 Q3 -14 1 -3" stroke="#33303e" stroke-width="1.4" fill="none"/>
<circle cx="-8" cy="-16" r="3.4" fill="#33303e"/><circle cx="-11" cy="-7" r="2.6" fill="#33303e"/><circle cx="8" cy="-17" r="3" fill="#33303e"/><circle cx="10" cy="-8" r="2.8" fill="#33303e"/><circle cx="-2" cy="-22" r="1.8" fill="#33303e"/>
<path d="M-17 -6 Q0 -2 17 -6 L17 -3 L-17 -3Z" fill="#000" opacity=".14"/><ellipse cx="-6" cy="-22" rx="4.5" ry="2.2" fill="#fff" opacity=".45" transform="rotate(-20 -6 -22)"/>
${tr(18, -9, fata)}`)}`;
}

function gandac(o) {
  const s = st(o);
  const g = uid('lic');
  const fata = `<circle r="7.5" fill="#c08a58"/><path d="M-2 -7 Q-6 -14 -10 -14 M2 -7 Q2 -14 6 -16" stroke="#6e4428" stroke-width="1.3" fill="none" stroke-linecap="round"/>
${obraji(4.8, 3, 1.7)}${ochi(2.8, -1, { stare: s.ochi, r: 1.9, pleoapa: '#c08a58' })}${s.fata === 'trist' ? triste(2.8, -4.5, 1.6) : ''}${gura(2.6, { fata: s.fata, l: 1.9 })}`;
  return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="#fff2a0" stop-opacity=".9"/><stop offset=".45" stop-color="#e6f08a" stop-opacity=".35"/><stop offset="1" stop-color="#e6f08a" stop-opacity="0"/></radialGradient></defs>
${umbraM(18)}<circle cx="-14" cy="-8" r="15" fill="url(#${g})" class="il-licar"/>${resp(`<path d="M-8 -4 l-2 4 M0 -4 v4 M7 -4 l2 4" stroke="#5a3a22" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="-12" cy="-8" rx="7" ry="5" fill="#f6cf62"/><path d="M-15 -11 v6 M-11 -12 v7" stroke="#e0a840" stroke-width="1"/>
<path d="M-12 -7 Q-14 -24 2 -24 Q14 -24 15 -6 Q2 -2 -12 -7Z" fill="#8a5a36"/><path d="M2 -24 Q4 -14 2 -4" stroke="#6e4428" stroke-width="1.2" fill="none"/>
<ellipse cx="-4" cy="-19" rx="4.5" ry="2" fill="#fff" opacity=".35" transform="rotate(-20 -4 -19)"/>${tr(18, -11, fata)}`)}`;
}

function omida(o) {
  const s = st(o);
  const [c1, c2] = alege([['#8cc65a', '#76b24a'], ['#a6c95a', '#8cb048']], s.v);
  const dorm = s.poza === 'doarme';
  const pct = dorm ? [[-26, -7], [-16, -7], [-6, -7], [4, -7]] : [[-28, -8], [-19, -13], [-9, -17], [2, -16], [11, -11]];
  const seg = pct.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${dorm ? 7 : 7.5}" fill="${i % 2 ? c2 : c1}"/><ellipse cx="${x}" cy="${y - 4}" rx="2" ry="1.2" fill="#f6e27a" opacity=".8"/><path d="M${x - 2} ${y + 6} v3 M${x + 2} ${y + 6} v3" stroke="#4f7a32" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  const [hx, hy] = dorm ? [16, -9] : [23, -17];
  const cap = `<circle r="10" fill="${c1}"/><path d="M-3 -9 Q-5 -15 -8 -16 M3 -9 Q5 -15 8 -16" stroke="#4f7a32" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="-8" cy="-16" r="2" fill="#f2c84a"/><circle cx="8" cy="-16" r="2" fill="#f2c84a"/>
${obraji(6, 3, 2.2)}${ochi(3.6, -1.5, { stare: s.ochi, r: 2.3, pleoapa: c1 })}${s.fata === 'trist' ? triste(3.6, -5, 2) : ''}${gura(3, { fata: s.fata, l: 2.4 })}`;
  return `${umbraM(dorm ? 26 : 30)}${resp(`${seg}${tr(hx, hy, cap)}`)}`;
}

function rama(o) {
  const s = st(o);
  const c = '#e8a0a0';
  const fata = `<circle r="8" fill="${c}"/>${obraji(4.6, 3, 1.8)}${ochi(2.8, -1.5, { stare: s.ochi, r: 1.8, pleoapa: c })}${s.fata === 'trist' ? triste(2.8, -4.5, 1.6) : ''}${gura(2.5, { fata: s.fata, l: 2 })}`;
  if (s.poza === 'doarme') {
    return `${umbraM(24, 3)}${resp(`<path d="M-24 -5 q6 -8 12 0 t12 0 t6 -2" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-18 -9 v6 M-6 -7 v6" stroke="#d07a7a" stroke-width="1.2"/>${tr(12, -8, fata)}`)}`;
  }
  return `<ellipse cx="0" cy="-1" rx="20" ry="5" fill="#8a5a36"/><ellipse cx="0" cy="-3" rx="12" ry="3" fill="#6e4428"/>
${resp(`<path d="M-3 -2 C-6 -14 10 -18 6 -30" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-2 -8 l8 -1 M2 -16 l7 2" stroke="#d07a7a" stroke-width="1.2"/>${tr(6, -32, fata)}`)}
<path d="M-16 -2 q3 -4 7 -1 M10 -3 q4 -3 7 0" stroke="#6e4428" stroke-width="2" fill="none" stroke-linecap="round"/>`;
}

function panza() {
  const cx = 0, cy = -54;
  const pts = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.2; return [Math.cos(a), Math.sin(a)]; });
  let fire = pts.map(([x, y]) => `M${cx} ${cy} L${(cx + x * 36).toFixed(1)} ${(cy + y * 34).toFixed(1)}`).join(' ');
  for (const k of [10, 19, 28]) fire += ` M${pts.map(([x, y]) => `${(cx + x * k).toFixed(1)} ${(cy + y * k * 0.94).toFixed(1)}`).join(' L')}Z`;
  const picaturi = [[12, -66], [-16, -44], [22, -42], [-6, -76], [-24, -62], [6, -32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#bfe3f5"/><circle cx="${x - 0.7}" cy="${y - 0.7}" r=".8" fill="#fff"/>`).join('');
  const pai = '<path d="M-40 0 Q-42 -50 -36 -96" stroke="#6e9a4e" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M40 0 Q44 -50 38 -94" stroke="#6e9a4e" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="-30" cy="-70" rx="8" ry="3" fill="#7fb35a" transform="rotate(-30 -30 -70)"/><ellipse cx="34" cy="-36" rx="8" ry="3" fill="#7fb35a" transform="rotate(30 34 -36)"/>';
  const paianjen = `<path d="M22 -88 V-80" stroke="#8a96a6" stroke-width=".8"/><g transform="translate(22 -76)"><path d="M-3 -1 l-5 -3 l-2 3 M-3 1 l-6 1 l-1 3 M3 -1 l5 -3 l2 3 M3 1 l6 1 l1 3" stroke="#4a4058" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle r="4.5" fill="#5a4e6a"/><circle cx="-1.6" cy="-.6" r="1.4" fill="#fff"/><circle cx="1.6" cy="-.6" r="1.4" fill="#fff"/><circle cx="-1.4" cy="-.4" r=".7" fill="#2a1a10"/><circle cx="1.8" cy="-.4" r=".7" fill="#2a1a10"/></g>`;
  return `${umbraM(46, 4)}${pai}<path d="${fire}" stroke="#aab7c6" stroke-width="1.6" fill="none" opacity=".9"/><path d="${fire}" stroke="#f4f8fc" stroke-width=".8" fill="none"/>${picaturi}${paianjen}`;
}

// ---------------------------------------------------------------- broasca, țestoasa, șopârla, șarpele
const VERDE = '#7cc05a', VERDE_I = '#5f9f46';
function capBroasca(s) {
  const och = (x) => {
    const b = `<circle cx="${x}" cy="-58" r="11" fill="${VERDE}"/>`;
    if (s.ochi === 'inchisi') return `${b}${unOchi(x, -57, 'inchisi', 5)}`;
    if (s.ochi === 'grei') return `${b}<circle cx="${x}" cy="-58" r="8" fill="#fff"/><circle cx="${x + 1}" cy="-55.5" r="4" fill="#2a1a10"/><path d="M${x - 8.5} -57 a8.5 8.5 0 0 1 17 0Z" fill="${VERDE}"/><path d="M${x - 8} -57 h16" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round"/>`;
    return `${b}<circle cx="${x}" cy="-58" r="8" fill="#fff"/><g class="il-clipire"><circle cx="${x + 1}" cy="-57" r="4.6" fill="#2a1a10"/><circle cx="${x + 2.6}" cy="-59" r="1.6" fill="#fff"/></g>`;
  };
  return `<ellipse cx="0" cy="-44" rx="30" ry="18" fill="${VERDE}"/>${och(-14)}${och(14)}<path d="M-30 -42 A30 18 0 0 0 30 -42 A30 12 0 0 1 -30 -42Z" fill="#000" opacity=".1"/>
<circle cx="-4" cy="-48" r="1.3" fill="${VERDE_I}"/><circle cx="4" cy="-48" r="1.3" fill="${VERDE_I}"/>${obraji(19, -40, 4.5)}${gura(-41, { fata: s.fata, l: 10 })}${s.fata === 'trist' ? triste(14, -71, 4) : ''}
<ellipse cx="-20" cy="-66" rx="3" ry="1.8" fill="#fff" opacity=".4"/>`;
}
function broasca(o) {
  const s = st(o);
  const k = s.poza === 'doarme' ? 0.82 : 1;
  return `${umbraM(32, 5)}${resp(`<g transform="scale(1 ${k})"><ellipse cx="-22" cy="-9" rx="14" ry="9" fill="${VERDE_I}"/><ellipse cx="22" cy="-9" rx="14" ry="9" fill="${VERDE_I}"/>
<ellipse cx="-30" cy="-2" rx="9" ry="3.5" fill="${VERDE_I}"/><ellipse cx="30" cy="-2" rx="9" ry="3.5" fill="${VERDE_I}"/>
<ellipse cx="0" cy="-22" rx="24" ry="21" fill="${VERDE}"/><ellipse cx="0" cy="-16" rx="15" ry="13" fill="#e2efb0"/>
<ellipse cx="-11" cy="-6" rx="5" ry="7" fill="${VERDE}"/><ellipse cx="11" cy="-6" rx="5" ry="7" fill="${VERDE}"/><path d="M-15 -1 h8 M7 -1 h8" stroke="${VERDE_I}" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="-16" cy="-28" r="2.4" fill="${VERDE_I}" opacity=".7"/><circle cx="17" cy="-22" r="2" fill="${VERDE_I}" opacity=".7"/>
${s.poza === 'doarme' ? tr(0, 8, capBroasca(s)) : capBroasca(s)}</g>`)}`;
}

function testoasa(o) {
  const s = st(o);
  const piele = '#a3cf78';
  const dorm = s.poza === 'doarme';
  const m = s.poza === 'merge';
  const cap = `<circle r="13" fill="${piele}"/>${obraji(7.5, 4, 2.8)}${ochi(4.6, -2, { stare: s.ochi, r: 2.8, pleoapa: piele })}${s.fata === 'trist' ? triste(4.6, -7, 2.4) : ''}${gura(3.5, { fata: s.fata, l: 3.4 })}<ellipse cx="-4" cy="-8" rx="3" ry="1.6" fill="#fff" opacity=".35"/>`;
  const picioare = dorm ? '' : `<ellipse cx="-26" cy="-5" rx="6.5" ry="7" fill="#8fbd66"/><ellipse cx="${m ? -6 : -10}" cy="-5" rx="6.5" ry="7" fill="${piele}"/><ellipse cx="${m ? 4 : 8}" cy="-5" rx="6.5" ry="7" fill="#8fbd66"/><ellipse cx="${m ? 22 : 18}" cy="-5" rx="6.5" ry="7" fill="${piele}"/>`;
  const placi = '<path d="M-14 -40 l8 -6 h10 l6 6 l-4 9 h-14z" fill="#9ab865"/><path d="M-32 -24 q2 -10 10 -14 l6 8 l-4 9 h-12z" fill="#9ab865"/><path d="M14 -40 q8 4 12 12 l-6 6 h-8 l-4 -9z" fill="#9ab865"/><path d="M-12 -21 h12 l4 -8 M-2 -31 l-4 10" stroke="#6a8a40" stroke-width="1" fill="none" opacity=".5"/>';
  const coaja = `<path d="M-38 -14 Q-38 -52 -6 -52 Q26 -52 26 -14Z" fill="#7a9a4a"/>${placi}<path d="M-38 -14 Q-6 -24 26 -14 L26 -14 Q-6 -10 -38 -14Z" fill="#000" opacity=".1"/>
<rect x="-41" y="-17" width="70" height="7" rx="3.5" fill="#c9b26a"/><ellipse cx="-18" cy="-44" rx="6" ry="2.6" fill="#fff" opacity=".3" transform="rotate(-20 -18 -44)"/>`;
  if (dorm) return `${umbraM(34, 5)}${resp(`<g transform="translate(0 6)">${coaja}${tr(26, -14, cap, 0.62)}</g>`)}`;
  return `${umbraM(36, 5)}${resp(`<path d="M-38 -14 l-8 3 l8 2z" fill="${piele}"/>${picioare}<path d="M20 -16 Q30 -18 32 -28" stroke="${piele}" stroke-width="10" fill="none" stroke-linecap="round"/>${coaja}${tr(36, -32, cap)}`)}`;
}

function sopirla(o) {
  const s = st(o);
  const c = '#3a3d55', p = '#f2c84a';
  const dorm = s.poza === 'doarme';
  const cap = `<ellipse rx="9" ry="7.5" fill="${c}"/>${s.ochi === 'inchisi' ? ochi(3.4, -1, { stare: 'inchisi', r: 1.7, culoare: '#fff' }) : `${ochiAlb(-3.4, -1.5, s.ochi, 2.6, c)}${ochiAlb(3.4, -1.5, s.ochi, 2.6, c)}`}${obraji(5.5, 3, 1.8)}${gura(2.4, { fata: s.fata, l: 2, culoare: '#f6e7d0' })}<circle cx="-5" cy="-5" r="1.3" fill="${p}"/>`;
  const coada = dorm ? `<path d="M-14 -6 Q-30 -6 -30 -14 Q-30 -20 -22 -18" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M-14 -9 Q-30 -10 -34 -4 Q-37 0 -32 -2" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const picioare = dorm ? '' : `<path d="M-10 -6 l-4 6 M-4 -6 l2 6 M6 -6 l-2 6 M11 -6 l3 6" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  return `${umbraM(24, 3.5)}${resp(`${coada}${picioare}<ellipse cx="0" cy="${dorm ? -5 : -9}" rx="16" ry="6" fill="${c}"/>
<circle cx="-8" cy="${dorm ? -7 : -11}" r="1.8" fill="${p}"/><circle cx="-1" cy="${dorm ? -6 : -10}" r="2" fill="${p}"/><circle cx="6" cy="${dorm ? -7 : -11}" r="1.6" fill="${p}"/><circle cx="-24" cy="${dorm ? -15 : -7}" r="1.4" fill="${p}"/>
${tr(18, dorm ? -7 : -14, cap)}`)}`;
}

function sarpe(o) {
  const s = st(o);
  const c = '#7cc05a', cb = '#e8e29a', cd = '#5f9f46';
  const cap = `<ellipse rx="11" ry="9" fill="${c}"/><ellipse cx="0" cy="4" rx="7" ry="3.5" fill="${cb}" opacity=".7"/>${obraji(7, 3, 2.4)}${ochi(4.2, -2, { stare: s.ochi, r: 2.6, pleoapa: c })}${s.fata === 'trist' ? triste(4.2, -6, 2) : ''}${gura(3, { fata: s.fata, l: 2.8 })}<ellipse cx="-4" cy="-6" rx="3" ry="1.4" fill="#fff" opacity=".35"/>`;
  const pete = (y, rx) => `<circle cx="${-rx * 0.55}" cy="${y - 2}" r="1.8" fill="#f2c84a"/><circle cx="0" cy="${y - 3}" r="1.8" fill="#f2c84a"/><circle cx="${rx * 0.55}" cy="${y - 2}" r="1.8" fill="#f2c84a"/>`;
  const inel = (y, rx, ry) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/><path d="M${-rx} ${y} A${rx} ${ry} 0 0 0 ${rx} ${y} A${rx} ${ry * 0.6} 0 0 1 ${-rx} ${y}Z" fill="${cd}" opacity=".6"/>${pete(y, rx)}`;
  if (s.poza === 'doarme') return `${umbraM(26, 4)}${resp(`<path d="M-26 -4 q-6 2 -2 -4" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>${inel(-7, 25, 7.5)}${inel(-14, 18, 6)}${tr(6, -20, cap, 0.9)}`)}`;
  return `${umbraM(28, 4)}${resp(`<path d="M-24 -4 q-8 2 -6 -6" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>${inel(-8, 26, 8)}${inel(-18, 20, 7)}${inel(-27, 14, 6)}
<path d="M6 -30 Q16 -34 12 -42" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>${tr(12, -46, cap)}`)}`;
}

// ---------------------------------------------------------------- peștii și ce mai e prin apă (baza în 0,0 = în apă)
function peste(o, tropical = false) {
  const s = st(o);
  const [c, cs, cb] = tropical ? ['#f28a3a', '#e06a2a', '#f9c27a']
    : alege([['#93b8da', '#6488b8', '#e8f1f7'], ['#e8b84e', '#c98d2e', '#f8e6b0'], ['#9cc48a', '#6f9a5e', '#e8f2dc'], ['#e09a92', '#c06e66', '#f8e2dc']], s.v);
  const coada = tropical
    ? `<path d="M-14 -20 C-30 -40 -44 -34 -40 -22 C-44 -10 -30 -2 -14 -18Z" fill="${cb}" opacity=".9"/><path d="M-18 -20 L-38 -28 M-18 -19 L-38 -16" stroke="${cs}" stroke-width="1.2" opacity=".5"/>`
    : `<path d="M-18 -20 L-36 -33 Q-31 -20 -36 -7Z" fill="${cs}"/>`;
  const inotatoare = tropical
    ? `<path d="M-8 -32 Q2 -46 16 -33Z" fill="${cb}" opacity=".9"/><path d="M-4 -8 Q2 0 10 -8Z" fill="${cb}" opacity=".9"/>`
    : `<path d="M-6 -33 Q4 -42 14 -33Z" fill="${cs}"/><path d="M-4 -8 Q2 -2 8 -8Z" fill="${cs}"/>`;
  const corp = tropical ? `<ellipse cx="4" cy="-20" rx="21" ry="15" fill="${c}"/><path d="M-4 -24 a3 3 0 0 0 0 5 M2 -22 a3 3 0 0 0 0 5 M-4 -16 a3 3 0 0 0 0 5" stroke="${cs}" stroke-width="1" fill="none" opacity=".6"/>`
    : `<ellipse cx="4" cy="-20" rx="24" ry="14" fill="${c}"/><path d="M-19 -24 Q4 -38 27 -22 Q4 -30 -19 -24Z" fill="${cs}" opacity=".5"/>
<path d="M-6 -24 a3 3 0 0 0 0 5 M0 -22 a3 3 0 0 0 0 5 M-6 -16 a3 3 0 0 0 0 5" stroke="${cs}" stroke-width="1" fill="none" opacity=".6"/>`;
  const x = tropical ? 13 : 15;
  const ochiul = ochiAlb(x, -23, s.ochi, 5, c);
  const g = uid('pb');
  const tot = `${coada}${inotatoare}${corp}<clipPath id="${g}">${corp.match(/<ellipse[^>]*>/)[0]}</clipPath><ellipse cx="6" cy="-7" rx="22" ry="8" fill="${cb}" opacity=".85" clip-path="url(#${g})"/>
<path d="M${x - 6} -28 q-3 8 0 14" stroke="${cs}" stroke-width="1.4" fill="none" opacity=".7"/><path d="M4 -20 q6 2 6 8 q-6 -1 -6 -8z" fill="${cs}" opacity=".8"/>
${ochiul}${s.fata === 'trist' ? `<path d="M${x - 4} -30 l6 1" stroke="#2a1a10" stroke-width="1.2"/>` : ''}<circle cx="${x + 1}" cy="-15" r="2.4" fill="#e78a7a" opacity=".45"/>${guraProfil(x + 8, -16, s.fata, 2.2)}
<ellipse cx="-2" cy="-28" rx="5" ry="1.8" fill="#fff" opacity=".35"/>`;
  if (s.poza === 'doarme') return plut(`<g transform="rotate(-5 0 -20)">${tot}</g><circle cx="${x + 16}" cy="-34" r="2" fill="none" stroke="#cfe8f5" stroke-width="1"/><circle cx="${x + 20}" cy="-42" r="3" fill="none" stroke="#cfe8f5" stroke-width="1"/>`);
  return plut(tot);
}

function delfin(o) {
  const s = st(o);
  const c = '#6f9fcf', cb = '#dcecf5', cs = '#5a88b8';
  if (s.poza === 'doarme') {
    return plut(`<path d="M-46 -8 l-6 -8 l10 2 l-2 -8 l8 10 Q-20 -30 12 -28 Q30 -26 36 -18 L48 -16 Q50 -12 46 -11 L34 -10 Q26 0 4 0 L-30 0 Q-40 -2 -46 -8Z" fill="${c}"/>
<path d="M-28 -2 Q0 -6 34 -10 Q24 0 4 0 L-28 0Z" fill="${cb}"/><path d="M-6 -27 l-6 -12 l14 10z" fill="${cs}"/>
${unOchi(24, -18, 'inchisi', 3)}${guraProfil(40, -12, s.fata, 3)}<circle cx="26" cy="-11" r="2.4" fill="#e78a7a" opacity=".45"/>
<path d="M-56 0 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#cfe8f5" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
  }
  const corp = `<path d="M-12 -4 C-22 -40 -16 -72 6 -88 C14 -94 24 -94 30 -88 L44 -84 Q47 -80 43 -78 L31 -77 C26 -58 22 -30 14 -4Z" fill="${c}"/>
<path d="M2 -60 C10 -66 20 -72 30 -77 C26 -58 22 -30 14 -4 L4 -4 C14 -30 14 -46 2 -60Z" fill="${cb}"/>
<path d="M-16 -56 L-32 -48 L-17 -42Z" fill="${cs}"/><path d="M15 -52 Q32 -46 32 -34 Q22 -40 12 -42Z" fill="${cs}"/>
<path d="M-12 -4 C-20 -36 -12 -66 2 -82" stroke="#fff" stroke-width="2.4" fill="none" opacity=".25" stroke-linecap="round"/>
${unOchi(22, -82, s.ochi, 3.6, c)}${s.fata === 'trist' ? '<path d="M18 -89 l7 2" stroke="#2a1a10" stroke-width="1.4"/>' : ''}<circle cx="26" cy="-74" r="3" fill="#e78a7a" opacity=".45"/>
${s.fata === 'mirat' ? '<ellipse cx="34" cy="-76" rx="2" ry="2.4" fill="#2a1a10"/>' : `<path d="M31 -78 q6 ${s.fata === 'trist' ? -2 : 3} 12 0" stroke="#2a1a10" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}`;
  const stropi = '<path d="M-38 0 q8 -9 16 0 q8 -12 16 -1 q8 -13 17 0 q8 -11 16 0 q8 -8 15 1Z" fill="#cfe8f5"/><circle cx="-26" cy="-16" r="2.6" fill="#cfe8f5"/><circle cx="26" cy="-14" r="2.2" fill="#cfe8f5"/><circle cx="-18" cy="-24" r="1.6" fill="#cfe8f5"/><circle cx="32" cy="-24" r="1.4" fill="#cfe8f5"/>';
  return `${resp(corp)}${stropi}`;
}

function balena(o, mama = false) {
  const s = st(o);
  const [c, cb, cs] = mama ? ['#4f74a8', '#c8d8e8', '#3f6090'] : ['#6b96cf', '#d6e6f2', '#5580b8'];
  const dorm = s.poza === 'doarme';
  const jet = dorm ? '' : mama
    ? '<g class="il-pluteste" fill="#cfe8f5"><path d="M14 -62 Q12 -84 0 -96 Q14 -90 18 -78 Q22 -90 36 -96 Q24 -84 22 -62Z"/><circle cx="-2" cy="-92" r="3"/><circle cx="38" cy="-92" r="3"/><circle cx="8" cy="-100" r="2.4"/><circle cx="28" cy="-100" r="2.4"/></g>'
    : '<g class="il-pluteste" fill="#cfe8f5"><path d="M16 -60 Q14 -72 6 -78 Q16 -76 19 -68 Q22 -76 32 -78 Q24 -72 22 -60Z"/><circle cx="4" cy="-82" r="2.4"/><circle cx="34" cy="-82" r="2.4"/></g>';
  const coadaY = dorm ? -16 : mama ? -50 : -40;
  const corp = `<path d="M60 -16 Q66 -60 20 -62 Q-14 -64 -36 -34 Q-44 -24 -52 ${coadaY + 14} L-50 ${coadaY + 6} Q-46 -10 -36 -4 Q-10 2 30 0 Q58 -2 60 -16Z" fill="${c}"/>
<path d="M-58 ${coadaY} Q-46 ${coadaY + 4} -52 ${coadaY + 16} Q-60 ${coadaY + 10} -68 ${coadaY + 2} Q-62 ${coadaY + 2} -58 ${coadaY}Z" fill="${c}"/><path d="M-50 ${coadaY + 2} Q-46 ${coadaY - 8} -36 ${coadaY - 8} Q-40 ${coadaY + 4} -52 ${coadaY + 14}Z" fill="${c}"/>
<path d="M-20 -6 Q20 -18 60 -16 Q58 -2 30 0 Q-6 2 -20 -6Z" fill="${cb}"/><path d="M0 -6 q14 -4 28 -5 M6 -2 q14 -3 26 -4" stroke="${cs}" stroke-width="1.2" fill="none" opacity=".5"/>
<path d="M10 -22 Q22 -14 18 -4 Q8 -12 10 -22Z" fill="${cs}"/><ellipse cx="0" cy="-50" rx="12" ry="4" fill="#fff" opacity=".2" transform="rotate(-12 0 -50)"/>`;
  const fata = `${unOchi(36, -30, s.ochi, mama ? 3.6 : 4.2, c)}${s.fata === 'trist' ? '<path d="M31 -38 l9 2" stroke="#2a1a10" stroke-width="1.6"/>' : ''}<circle cx="42" cy="-22" r="4" fill="#e78a7a" opacity=".45"/>
${s.fata === 'mirat' ? '<ellipse cx="52" cy="-18" rx="2.4" ry="3" fill="#2a1a10"/>' : `<path d="M44 -16 q8 ${s.fata === 'trist' ? -2 : 4} 15 -2" stroke="#2a1a10" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}`;
  const val = '<path d="M-68 0 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#cfe8f5" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return `${jet}${resp(corp + fata)}${val}`;
}

function crab(o) {
  const s = st(o);
  const c = '#e8643e', cd = '#c04a2a';
  const dorm = s.poza === 'doarme';
  const cleste = (sx) => `<g transform="scale(${sx} 1)"><path d="M16 -18 Q26 ${dorm ? -14 : -24} 26 ${dorm ? -10 : -30}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
<g transform="translate(28 ${dorm ? -8 : -34})"><circle r="7.5" fill="${c}"/><path d="M1 -7 L8 -3 L1 0Z" fill="#f4e8dc"/><ellipse cx="-2" cy="-3" rx="2.4" ry="1.5" fill="#fff" opacity=".4"/></g></g>`;
  const picioare = (sx) => `<path transform="scale(${sx} 1)" d="M14 -12 q8 2 12 10 M12 -9 q6 3 8 9 M8 -7 q4 3 4 7" stroke="${cd}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const ochiS = (x) => dorm ? `<path d="M${x * 0.6} -24 Q${x} -28 ${x * 1.4} -26" stroke="${c}" stroke-width="2.4" fill="none"/>` : `<path d="M${x * 0.7} -24 L${x} -34" stroke="${c}" stroke-width="2.4"/>`;
  const oy = dorm ? -27 : -37;
  return `${umbraM(28, 4)}${resp(`${picioare(1)}${picioare(-1)}${cleste(1)}${cleste(-1)}${ochiS(-7)}${ochiS(7)}
<ellipse cx="0" cy="-15" rx="20" ry="13" fill="${c}"/><path d="M-20 -14 A20 13 0 0 0 20 -14 A20 8 0 0 1 -20 -14Z" fill="#000" opacity=".12"/>
<circle cx="-7" cy="${oy}" r="5" fill="${c}"/><circle cx="7" cy="${oy}" r="5" fill="${c}"/>${ochiAlb(-7, oy, s.ochi, 3.8, c)}${ochiAlb(7, oy, s.ochi, 3.8, c)}
${obraji(11, -12, 3)}${gura(-13, { fata: s.fata, l: 4 })}<circle cx="-12" cy="-20" r="1.6" fill="#f6a07a"/><circle cx="13" cy="-21" r="1.3" fill="#f6a07a"/><ellipse cx="-6" cy="-23" rx="4" ry="1.8" fill="#fff" opacity=".3"/>`)}`;
}

function rac(o) {
  const s = st(o);
  const c = '#b8583a', cd = '#8e3f26', cl = '#d27a56';
  const dorm = s.poza === 'doarme';
  const segm = [[-12, -13, 9], [-21, -12, 8], [-29, -11, 7], [-36, -10, 6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.85}" fill="${c}"/><path d="M${x - r * 0.5} ${y - r * 0.7} q${r * 0.5} ${r * 0.6} 0 ${r * 1.4}" stroke="${cd}" stroke-width="1" fill="none" opacity=".6"/>`).reverse().join('');
  const coada = `<path d="M-40 -10 L-50 -18 Q-52 -10 -50 -2Z" fill="${c}"/><path d="M-41 -10 L-52 -10" stroke="${cd}" stroke-width="1"/>`;
  const cl1 = `<path d="M10 -14 Q20 ${dorm ? -8 : -18} 28 ${dorm ? -8 : -22}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(34 ${dorm ? -7 : -24}) rotate(${dorm ? 0 : -20})"><ellipse rx="9" ry="5.5" fill="${c}"/><path d="M3 -1 L11 -3 L11 1Z" fill="#f4e8dc"/></g>`;
  const fata = `${ochiAlb(-3.8, -2, s.ochi, 3.4, cl)}${ochiAlb(3.8, -2, s.ochi, 3.4, cl)}${obraji(6.5, 3, 2.2)}${gura(3.5, { fata: s.fata, l: 2.6 })}`;
  return `${umbraM(36, 4)}${resp(`<path d="M-24 -6 l-3 6 M-16 -6 l-2 6 M-6 -6 l0 6 M2 -6 l2 6" stroke="${cd}" stroke-width="2" stroke-linecap="round"/>
<path d="M14 -20 Q4 -44 -30 -40 M16 -20 Q12 -40 -14 -46" stroke="${cd}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${coada}${segm}<ellipse cx="4" cy="-14" rx="14" ry="10" fill="${c}"/><path d="M-10 -13 A14 10 0 0 0 18 -13 A14 6 0 0 1 -10 -13Z" fill="#000" opacity=".12"/>
${cl1}<path d="M12 -20 L13 -24 M19 -20 L20 -24" stroke="${c}" stroke-width="2"/>${tr(17, -13, `<circle r="9.5" fill="${cl}"/>${fata}`)}`)}`;
}

function caracatita(o) {
  const s = st(o);
  const c = '#e07aa0', cd = '#c45e86', cl = '#f2a8c4';
  const dorm = s.poza === 'doarme';
  const brate = dorm
    ? [[-16, 'q-10 8 -22 6 q-4 -2 -1 -5'], [-6, 'q-4 8 -10 8'], [6, 'q4 8 10 8'], [16, 'q10 8 22 6 q4 -2 1 -5']]
    : [[-18, 'q-6 14 -22 16 q-7 0 -5 -6'], [-10, 'q-4 16 -12 20 q-5 1 -4 -4'], [-2, 'q0 18 -6 22'], [4, 'q2 18 8 22'], [12, 'q4 16 12 20 q5 1 4 -4'], [18, 'q6 14 22 16 q7 0 5 -6']];
  const y0 = dorm ? -12 : -26;
  const br = brate.map(([x, d]) => `<path d="M${x} ${y0} ${d}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('');
  const vent = brate.map(([x]) => `<circle cx="${x * 1.2}" cy="${y0 + 9}" r="1.3" fill="${cl}"/>`).join('');
  const cy = dorm ? -30 : -48;
  return `${umbraM(30, 4)}${resp(`${br}${vent}<ellipse cx="0" cy="${cy}" rx="27" ry="25" fill="${c}"/><path d="M-27 ${cy + 4} A27 25 0 0 0 27 ${cy + 4} A27 15 0 0 1 -27 ${cy + 4}Z" fill="${cd}" opacity=".5"/>
<circle cx="-14" cy="${cy - 12}" r="3" fill="${cl}"/><circle cx="12" cy="${cy - 16}" r="2.2" fill="${cl}"/><circle cx="18" cy="${cy - 6}" r="1.8" fill="${cl}"/><ellipse cx="-8" cy="${cy - 18}" rx="6" ry="3" fill="#fff" opacity=".35"/>
${ochi(9, cy + 2, { stare: s.ochi, r: 4.4, pleoapa: c })}${s.fata === 'trist' ? triste(9, cy - 6, 3) : ''}${obraji(16, cy + 10, 4)}${gura(cy + 11, { fata: s.fata, l: 4.5 })}`)}`;
}

function calmar(o) {
  const s = st(o);
  const c = '#f2a68c', cd = '#d9846a';
  const dorm = s.poza === 'doarme';
  const g = dorm ? 'scale(1 .88)' : '';
  const brate = [-10, -5, 0, 5, 10].map((x, i) => `<path d="M${x} -30 q${i % 2 ? 4 : -4} 10 0 18 q${i % 2 ? -4 : 4} 6 ${x * 0.3} 10" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`).join('');
  return `${umbraM(18, 4)}${resp(`<g transform="${g}">${brate}<path d="M-14 -40 Q-16 -76 0 -94 Q16 -76 14 -40Z" fill="${c}"/><path d="M-10 -76 L-24 -86 Q-22 -72 -12 -66Z M10 -76 L24 -86 Q22 -72 12 -66Z" fill="${cd}"/>
<circle cx="-5" cy="-70" r="2" fill="${cd}"/><circle cx="4" cy="-80" r="1.6" fill="${cd}"/><circle cx="6" cy="-62" r="1.8" fill="${cd}"/><ellipse cx="-5" cy="-82" rx="2.5" ry="6" fill="#fff" opacity=".3"/>
<ellipse cx="0" cy="-36" rx="15" ry="12" fill="${c}"/>${ochi(6, -38, { stare: s.ochi, r: 3.6, pleoapa: c })}${s.fata === 'trist' ? triste(6, -44, 2.6) : ''}${obraji(11, -31, 3)}${gura(-31, { fata: s.fata, l: 3.2 })}</g>`)}`;
}

function rechin(o) {
  const s = st(o);
  const c = '#7f9ab4', cb = '#eef2f6', cd = '#6a84a0';
  const tot = `<path d="M-44 -20 L-58 -40 Q-52 -22 -60 -2Z" fill="${c}"/><path d="M-6 -36 Q2 -58 12 -36Z" fill="${c}"/>
<path d="M54 -20 Q50 -38 20 -38 Q-20 -38 -46 -20 Q-20 -4 20 -4 Q48 -4 54 -20Z" fill="${c}"/><path d="M-30 -14 Q0 -2 30 -6 Q46 -8 52 -16 Q40 -12 20 -12 Q-10 -12 -30 -14Z" fill="${cb}"/>
<path d="M6 -14 Q16 -2 22 -2 Q16 -12 14 -16Z" fill="${cd}"/><path d="M20 -28 q-2 5 0 10 M24 -28 q-2 5 0 10 M28 -27 q-2 5 0 9" stroke="${cd}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-32" rx="12" ry="2.4" fill="#fff" opacity=".25"/>${ochiAlb(38, -25, s.ochi, 4.4, c)}${s.fata === 'trist' ? '<path d="M34 -32 l7 1" stroke="#2a1a10" stroke-width="1.4"/>' : ''}<circle cx="38" cy="-16" r="3" fill="#e78a7a" opacity=".45"/>${guraProfil(46, -14, s.fata, 3.4)}`;
  return plut(s.poza === 'doarme' ? `<g transform="rotate(-4 0 -20)">${tot}</g>` : tot);
}

function pesteBalon(o) {
  const s = st(o);
  const c = '#f2d27a', cd = '#d9a84a', cb = '#faeac0';
  const tepi = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; const x = Math.cos(a), y = Math.sin(a); return `<path d="M${(x * 23 - y * 3).toFixed(1)} ${(-30 + y * 23 + x * 3).toFixed(1)} L${(x * 29).toFixed(1)} ${(-30 + y * 29).toFixed(1)} L${(x * 23 + y * 3).toFixed(1)} ${(-30 + y * 23 - x * 3).toFixed(1)}Z" fill="${cd}"/>`; }).join('');
  const tot = `<path d="M-24 -30 L-34 -38 Q-31 -30 -34 -22Z" fill="${cd}"/>${tepi}<circle cx="0" cy="-30" r="24" fill="${c}"/><path d="M-22 -24 Q0 -8 22 -24 Q20 -8 0 -6 Q-20 -8 -22 -24Z" fill="${cb}"/>
<circle cx="-10" cy="-44" r="2" fill="${cd}"/><circle cx="-2" cy="-48" r="1.6" fill="${cd}"/><circle cx="-16" cy="-36" r="1.6" fill="${cd}"/><path d="M-2 -24 q8 2 8 10 q-8 -2 -8 -10z" fill="${cd}"/>
<ellipse cx="-8" cy="-46" rx="6" ry="3" fill="#fff" opacity=".35"/>${ochi(8, -33, { stare: s.ochi, r: 4.2, pleoapa: c })}${s.fata === 'trist' ? triste(8, -40, 3) : ''}${obraji(14, -24, 3.4)}${s.fata === 'zambet' ? '<ellipse cx="0" cy="-22" rx="3" ry="2.6" fill="#c9605a"/>' : gura(-24, { fata: s.fata, l: 3.4 })}`;
  return plut(s.poza === 'doarme' ? `<g transform="rotate(-6 0 -30)">${tot}</g>` : tot);
}

function crevete(o) {
  const s = st(o);
  const c = '#f2967a', cd = '#d9765a';
  const tot = `<path d="M18 -26 Q-12 -34 -18 -16 Q-20 -6 -8 -5" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M4 -34 q-1 8 2 14 M-6 -32 q0 8 4 12 M-14 -26 q4 6 8 8 M-18 -16 q6 2 10 1" stroke="${cd}" stroke-width="1.4" fill="none" opacity=".7"/>
<path d="M-8 -5 L-18 -1 L-14 2 L-6 0 L-16 6 L-6 4Z" fill="${cd}"/><path d="M0 -20 l-2 6 M6 -21 l-1 6 M12 -22 l0 6" stroke="${cd}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M24 -30 Q34 -42 44 -36 M24 -28 Q36 -36 46 -26" stroke="${cd}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle cx="20" cy="-26" r="8" fill="${c}"/>${ochiAlb(20, -29, s.ochi, 3.6, c)}<circle cx="24" cy="-22" r="2" fill="#e05a5a" opacity=".35"/>${guraProfil(25, -21, s.fata, 2)}
<ellipse cx="-2" cy="-31" rx="5" ry="1.6" fill="#fff" opacity=".35"/>`;
  return `${umbraM(18, 2.4)}${resp(tot)}`;
}

function meduza(o) {
  const s = st(o);
  const c = '#d9a6e6', cl = '#efd2f5';
  const dorm = s.poza === 'doarme';
  const tent = [-16, -8, 0, 8, 16].map((x, i) => `<path d="M${x} -40 q${i % 2 ? 5 : -5} 8 0 16 q${i % 2 ? -5 : 5} 8 0 ${dorm ? 10 : 18}" stroke="${cl}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`).join('');
  return plut(`${tent}<path d="M-26 -40 Q-26 -74 0 -74 Q26 -74 26 -40 Q20 -35 13 -40 Q6 -35 0 -40 Q-6 -35 -13 -40 Q-20 -35 -26 -40Z" fill="${c}" opacity=".92"/>
<path d="M-18 -46 Q-18 -66 0 -68" stroke="#fff" stroke-width="3" fill="none" opacity=".4" stroke-linecap="round"/>
${ochi(8, -54, { stare: s.ochi, r: 3.6, pleoapa: c })}${s.fata === 'trist' ? triste(8, -60, 2.6) : ''}${obraji(14, -47, 3.4)}${gura(-48, { fata: s.fata, l: 3.4 })}`);
}

/** Capul balenei, din față (pentru fereastră sau pernă). */
function capBalena(s, mama) {
  const [c, cb] = mama ? ['#4f74a8', '#c8d8e8'] : ['#6b96cf', '#d6e6f2'];
  return `<ellipse rx="40" ry="34" fill="${c}"/><path d="M-36 10 Q0 40 36 10 Q30 32 0 34 Q-30 32 -36 10Z" fill="${cb}"/><ellipse cx="-14" cy="-20" rx="9" ry="4" fill="#fff" opacity=".25"/>
${ochi(16, -4, { stare: s.ochi, r: mama ? 4.4 : 5.4, pleoapa: c })}${s.fata === 'trist' ? triste(16, -13, 4) : ''}${obraji(26, 8, 5.5)}${gura(10, { fata: s.fata, l: 10 })}`;
}

// ---------------------------------------------------------------- foca, pinguinul (cu cap)
function capFoca(s) {
  return `<circle r="17" fill="#929dac"/><path d="M-16 4 A17 17 0 0 0 16 4 A17 12 0 0 1 -16 4Z" fill="#000" opacity=".1"/><ellipse cx="0" cy="6" rx="9" ry="6.5" fill="#d3d9e0"/>
<ellipse cx="0" cy="2.5" rx="3.6" ry="2.6" fill="#2a1a10"/><ellipse cx="-1" cy="1.6" rx="1.2" ry=".7" fill="#fff" opacity=".6"/>
<path d="M-5 7 l-10 -2 M-5 9 l-10 2 M5 7 l10 -2 M5 9 l10 2" stroke="#6e7888" stroke-width=".9" stroke-linecap="round"/>
${ochi(7, -4, { stare: s.ochi, r: 3.4, pleoapa: '#929dac' })}${s.fata === 'trist' ? triste(7, -10, 3) : ''}${obraji(11, 4, 2.8)}${s.fata === 'zambet' ? '' : gura(10, { fata: s.fata, l: 2.6 })}<ellipse cx="-6" cy="-11" rx="4" ry="2" fill="#fff" opacity=".3"/>`;
}
function foca(o) {
  const s = st(o);
  const c = '#929dac', cb = '#c9d0d8';
  const dorm = s.poza === 'doarme';
  const corp = `<path d="M-50 -14 L-58 -22 Q-56 -12 -60 -4 Q-54 -6 -48 -8Z" fill="${c}"/><path d="M-46 -6 Q-36 -28 2 -30 Q20 -30 24 -18 Q28 -4 18 0 L-38 0 Q-48 0 -46 -6Z" fill="${c}"/>
<path d="M-36 -2 Q-10 -10 22 -6 Q22 0 18 0 L-38 0Z" fill="${cb}"/><path d="M4 -8 Q14 -2 10 2 Q0 0 -2 -4Z" fill="#7e8a9a"/>
<circle cx="-24" cy="-20" r="2" fill="#7e8a9a"/><circle cx="-14" cy="-24" r="1.6" fill="#7e8a9a"/><circle cx="-30" cy="-12" r="1.4" fill="#7e8a9a"/>`;
  return `${umbraM(40, 4)}${resp(`${corp}${tr(dorm ? 28 : 24, dorm ? -16 : -40, capFoca(s), dorm ? 0.9 : 1)}`)}`;
}

function capPinguin(s) {
  return `<circle r="19" fill="#2e3854"/><path d="M0 -4 Q-4 -12 -9 -11 Q-16 -8 -14 2 Q-12 12 0 14 Q12 12 14 2 Q16 -8 9 -11 Q4 -12 0 -4Z" fill="#f6f3ec"/>
${ochi(6, -1, { stare: s.ochi, r: 3.2, pleoapa: '#f6f3ec' })}${s.fata === 'trist' ? triste(6, -7, 3) : ''}${obraji(10, 6, 2.8)}${cioc(4, s.fata, '#f0a03a', 4)}<ellipse cx="-8" cy="-14" rx="4" ry="2" fill="#fff" opacity=".25"/>`;
}
function pinguin(o) {
  const s = st(o);
  const c = '#2e3854';
  const dorm = s.poza === 'doarme';
  const rot = s.poza === 'merge' ? 'rotate(-6 0 0)' : '';
  return `${umbraM(24, 4)}${resp(`<g transform="${rot}"><ellipse cx="-9" cy="-2" rx="8" ry="3.5" fill="#f0a03a"/><ellipse cx="9" cy="-2" rx="8" ry="3.5" fill="#f0a03a"/>
<ellipse cx="-21" cy="-32" rx="6" ry="16" fill="${c}" transform="rotate(${dorm ? 8 : 16} -21 -32)"/><ellipse cx="21" cy="-32" rx="6" ry="16" fill="${c}" transform="rotate(${dorm ? -8 : -16} 21 -32)"/>
<ellipse cx="0" cy="-32" rx="22" ry="30" fill="${c}"/><ellipse cx="0" cy="-28" rx="15" ry="23" fill="#f6f3ec"/><path d="M-15 -20 A15 23 0 0 0 15 -20 A15 14 0 0 1 -15 -20Z" fill="#000" opacity=".07"/>
${tr(0, dorm ? -58 : -62, capPinguin(s), dorm ? 0.95 : 1)}</g>`)}`;
}

// ---------------------------------------------------------------- păsările cu gât lung (din profil)
/** Capul din profil: cerc, ciocul spre dreapta, un ochi mare. */
function capProfil(s, { c, r = 10, cioc: cc, ciocD, extra = '' }) {
  return `<circle r="${r}" fill="${c}"/><path d="${ciocD}" fill="${cc}"/>${extra}${unOchi(r * 0.25, -r * 0.2, s.ochi, r * 0.26, c)}${s.fata === 'trist' ? `<path d="M${-r * 0.1} ${-r * 0.62} l${r * 0.5} ${r * 0.12}" stroke="#2a1a10" stroke-width="1.3"/>` : ''}
<circle cx="${r * 0.3}" cy="${r * 0.42}" r="${r * 0.26}" fill="#e78a7a" opacity=".45"/>${s.fata === 'mirat' || s.fata === 'rade' ? `<path d="${ciocD}" fill="#000" opacity=".15" transform="translate(0 ${r * 0.15})"/>` : ''}`;
}
const CAP_LEBADA = (s) => capProfil(s, { c: '#f8f6f0', r: 10, cioc: '#f08a3a', ciocD: 'M7 -4 L22 1 Q20 5 8 6Z', extra: '<path d="M5 -5 Q10 -6 10 0 Q10 5 6 6 Q8 0 5 -5Z" fill="#3a3540"/>' });
const CAP_GASCA = (s) => capProfil(s, { c: '#f3f0e8', r: 10, cioc: '#f0923a', ciocD: 'M7 -3 L20 1 Q19 5 7 5Z' });
const CAP_BARZA = (s) => capProfil(s, { c: '#f8f6f0', r: 8.5, cioc: '#e8543a', ciocD: 'M6 -2.5 L30 4 L6 4Z' });
const CAP_DODO = (s) => capProfil(s, { c: '#a69a8e', r: 14, cioc: '#e8d8a0', ciocD: 'M8 -8 Q28 -8 30 4 Q30 12 24 12 Q24 6 18 6 L8 8Z', extra: '<path d="M24 12 Q30 12 30 4 Q28 8 24 8Z" fill="#c9b870"/><path d="M-6 -12 q-4 -6 0 -8 q2 4 4 6" fill="#a69a8e"/>' });

function lebada(o) {
  const s = st(o);
  const alb = '#f8f6f0', umb = '#dcd8ce';
  const corp = '<path d="M-44 -26 Q-40 -16 -30 -16 Q-46 -2 -26 0 L22 0 Q38 -2 36 -16 Q34 -26 22 -26 Q-6 -24 -30 -30 Q-40 -34 -44 -26Z" fill="ALB"/><path d="M-30 -18 Q-6 -30 18 -20 Q10 -8 -12 -8 Q-26 -10 -30 -18Z" fill="UMB"/><path d="M-26 0 L22 0 Q34 -2 36 -10 Q10 -4 -26 -4Z" fill="#000" opacity=".08"/>'.replace('ALB', alb).replace('UMB', umb);
  const val = '<path d="M-52 0 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#cfe8f5" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if (s.poza === 'doarme') return `${resp(`${corp}<path d="M24 -20 Q34 -34 18 -36 Q2 -36 -4 -30" stroke="${alb}" stroke-width="9" fill="none" stroke-linecap="round"/>${tr(-8, -32, `<g transform="scale(-1 1) rotate(10)">${CAP_LEBADA(s)}</g>`)}`)}${val}`;
  return `${resp(`${corp}<path d="M24 -20 C42 -38 6 -58 18 -78" stroke="${alb}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M28 -24 C40 -40 10 -56 22 -74" stroke="${umb}" stroke-width="2.4" fill="none" opacity=".6"/>${tr(20, -84, CAP_LEBADA(s))}`)}${val}`;
}

function gasca(o) {
  const s = st(o);
  const alb = '#f3f0e8', gri = '#cfc9be';
  const dorm = s.poza === 'doarme';
  const picioare = dorm ? '<path d="M-2 -24 V0" stroke="#f0923a" stroke-width="3" stroke-linecap="round"/><path d="M-8 0 h12" stroke="#f0923a" stroke-width="3" stroke-linecap="round"/>'
    : `<path d="M-6 -24 L${s.poza === 'merge' ? -12 : -7} 0 M6 -24 L${s.poza === 'merge' ? 12 : 7} 0" stroke="#f0923a" stroke-width="3" stroke-linecap="round"/><path d="M${s.poza === 'merge' ? -18 : -13} 0 h11 M${s.poza === 'merge' ? 7 : 2} 0 h11" stroke="#f0923a" stroke-width="3" stroke-linecap="round"/>`;
  const corp = `<path d="M-40 -48 L-26 -40 Q-36 -28 -20 -20 Q0 -14 18 -22 Q30 -30 24 -44 Q18 -56 0 -54 Q-20 -52 -40 -48Z" fill="${alb}"/>
<path d="M-30 -42 Q-6 -54 14 -40 Q2 -28 -16 -28 Q-30 -32 -30 -42Z" fill="${gri}"/><path d="M-22 -38 q10 -6 20 0 M-18 -33 q8 -4 16 0" stroke="#b5aea2" stroke-width="1.4" fill="none"/><path d="M-26 -24 Q0 -14 22 -26 Q10 -16 -4 -16 Q-18 -16 -26 -24Z" fill="#000" opacity=".07"/>`;
  if (dorm) return `${umbraM(30, 4)}${resp(`${picioare}${corp}${tr(10, -54, `<g transform="scale(-1 1) rotate(20)">${CAP_GASCA(s)}</g>`)}`)}`;
  return `${umbraM(30, 4)}${resp(`${picioare}${corp}<path d="M16 -44 Q24 -62 20 -82" stroke="${alb}" stroke-width="10" fill="none" stroke-linecap="round"/>${tr(22, -88, CAP_GASCA(s))}`)}`;
}

function barza(o) {
  const s = st(o);
  const alb = '#f8f6f0', negru = '#2e2c36', rosu = '#e8543a';
  if (s.poza === 'zboara') {
    return `<g transform="translate(0 -36)"><path d="M-30 2 L-60 6" stroke="${rosu}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M-14 -2 C-24 -26 -40 -40 -56 -44 C-48 -30 -38 -12 -2 2Z" fill="#e9e5dd"/><path d="M-56 -44 C-50 -36 -46 -30 -40 -22 L-32 -28 C-40 -36 -48 -42 -56 -44Z" fill="${negru}"/>
<ellipse cx="-6" cy="1" rx="26" ry="8.5" fill="${alb}"/><path d="M-30 0 l-10 -3 l2 7z" fill="${alb}"/><path d="M14 -1 Q24 -4 30 -6" stroke="${alb}" stroke-width="6" stroke-linecap="round"/>
<path d="M-10 -2 C-8 -30 10 -50 26 -56 C24 -40 22 -18 10 2Z" fill="${alb}"/><path d="M26 -56 C24 -44 23 -34 20 -24 L10 -28 C14 -40 18 -50 26 -56Z" fill="${negru}"/>${tr(33, -7, CAP_BARZA(s), 0.9)}</g>`;
  }
  const dorm = s.poza === 'doarme';
  const picioare = dorm ? `<path d="M2 -42 L2 0" stroke="${rosu}" stroke-width="2.6" stroke-linecap="round"/><path d="M2 -26 L-6 -32 L2 -38" stroke="${rosu}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M-4 0 h12" stroke="${rosu}" stroke-width="2.4" stroke-linecap="round"/>`
    : `<path d="M-4 -42 L-6 -22 L-4 0 M6 -42 L8 -22 L${s.poza === 'merge' ? 14 : 6} 0" stroke="${rosu}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 0 h11 M${s.poza === 'merge' ? 9 : 1} 0 h11" stroke="${rosu}" stroke-width="2.4" stroke-linecap="round"/>`;
  const corp = `<path d="M-36 -46 Q-28 -40 -24 -42 Q-20 -36 0 -38 Q16 -40 20 -52 Q20 -64 2 -64 Q-18 -62 -36 -46Z" fill="${alb}"/>
<path d="M-36 -46 Q-28 -40 -24 -42 Q-16 -38 -2 -40 Q10 -44 12 -52 Q-6 -56 -22 -52 Q-30 -50 -36 -46Z" fill="${negru}"/><path d="M-30 -44 l-8 2 M-24 -42 l-8 4" stroke="${negru}" stroke-width="2" stroke-linecap="round"/>`;
  if (dorm) return `${umbraM(18, 3)}${resp(`${picioare}${corp}<path d="M12 -56 Q20 -62 14 -68" stroke="${alb}" stroke-width="8" fill="none" stroke-linecap="round"/>${tr(13, -68, `<g transform="rotate(96)">${CAP_BARZA(s)}</g>`)}`)}`;
  return `${umbraM(18, 3)}${resp(`${picioare}${corp}<path d="M14 -58 Q26 -70 18 -86" stroke="${alb}" stroke-width="7" fill="none" stroke-linecap="round"/>${tr(19, -90, CAP_BARZA(s))}`)}`;
}

function dodo(o) {
  const s = st(o);
  const c = '#a69a8e', cb = '#cdc2b6';
  const dorm = s.poza === 'doarme';
  const picioare = dorm ? '' : `<path d="M-8 -12 V0 M8 -12 V0" stroke="#e8c24a" stroke-width="4" stroke-linecap="round"/><path d="M-14 0 h11 M3 0 h11" stroke="#e8c24a" stroke-width="3" stroke-linecap="round"/>`;
  const dy = dorm ? 10 : 0;
  return `${umbraM(30, 4)}${resp(`${picioare}${tr(0, dy, `<path d="M-30 -40 q-12 -6 -8 -14 q4 6 8 4 q-4 -8 2 -12 q2 8 6 8Z" fill="#f6f1e6"/>
<ellipse cx="0" cy="-34" rx="30" ry="25" fill="${c}"/><ellipse cx="6" cy="-26" rx="19" ry="16" fill="${cb}"/><path d="M-22 -40 Q-8 -48 4 -38 Q0 -26 -14 -24 Q-24 -28 -22 -40Z" fill="#8f8378"/>
<path d="M-30 -30 A30 25 0 0 0 30 -30 A30 16 0 0 1 -30 -30Z" fill="#000" opacity=".08"/>${tr(16, -62, CAP_DODO(s))}`)}`)}`;
}

/** Capul păunului, din față, centrat în (0,0). */
function capPaun(s) {
  const albastru = '#2f6fbf';
  return `<circle r="11" fill="${albastru}"/><path d="M-2 -10 l-4 -9 M0 -11 v-10 M2 -10 l4 -9" stroke="${albastru}" stroke-width="1.2"/><circle cx="-6" cy="-19" r="2" fill="${albastru}"/><circle cx="0" cy="-21" r="2" fill="${albastru}"/><circle cx="6" cy="-19" r="2" fill="${albastru}"/>
<path d="M-9 -3 Q-6 -6 -2 -3 M9 -3 Q6 -6 2 -3" stroke="#f6f3ec" stroke-width="2.4" fill="none" stroke-linecap="round"/>${ochi(4.4, -1, { stare: s.ochi, r: 2.4, pleoapa: albastru })}${s.fata === 'trist' ? triste(4.4, -6, 2) : ''}${obraji(7, 4, 2)}${cioc(3, s.fata, '#e8d2a0', 3)}`;
}
function paun(o) {
  const s = st(o);
  const albastru = '#2f6fbf';
  const dorm = s.poza === 'doarme';
  const ochiPana = (x, y, k = 1) => `<ellipse cx="${x}" cy="${y}" rx="${7 * k}" ry="${8.5 * k}" fill="#4fae7a"/><ellipse cx="${x}" cy="${y + 0.5}" rx="${4.6 * k}" ry="${5.6 * k}" fill="#f2c84a"/><ellipse cx="${x}" cy="${y + 1}" rx="${2.8 * k}" ry="${3.4 * k}" fill="#2a4f9a"/>`;
  let coada = '';
  if (dorm) coada = `<path d="M-10 -24 Q-40 -20 -56 -6 Q-30 -4 -6 -12Z" fill="#2f8a6a"/>${ochiPana(-44, -10, 0.6)}${ochiPana(-30, -14, 0.6)}`;
  else {
    coada = '<path d="M-52 -30 Q-56 -98 0 -104 Q56 -98 52 -30 Q26 -18 0 -20 Q-26 -18 -52 -30Z" fill="#2f8a6a"/><path d="M-40 -32 Q-42 -86 0 -90 Q42 -86 40 -32Z" fill="#3a9a74"/>';
    for (const [x, y, k] of [[-40, -48, 0.9], [-36, -72, 0.9], [-18, -88, 0.95], [0, -94, 1], [18, -88, 0.95], [36, -72, 0.9], [40, -48, 0.9], [-20, -62, 0.8], [0, -70, 0.85], [20, -62, 0.8]]) coada += ochiPana(x, y, k);
  }
  const cap = capPaun(s);
  return `${umbraM(26, 4)}${resp(`${coada}<path d="M-6 -12 V0 M6 -12 V0" stroke="#9a8a7a" stroke-width="2.6" stroke-linecap="round"/><path d="M-11 0 h9 M2 0 h9" stroke="#9a8a7a" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="0" cy="-26" rx="15" ry="17" fill="${albastru}"/><path d="M-12 -30 Q0 -40 12 -30 Q8 -14 0 -12 Q-8 -14 -12 -30Z" fill="#8a7a5a"/><path d="M-6 -36 Q-6 -46 0 -${dorm ? 46 : 52} Q6 -46 6 -36Z" fill="${albastru}"/>
${tr(0, dorm ? -50 : -56, cap)}`)}`;
}

// ---------------------------------------------------------------- obiectele: cuib, ou, pană, scoică
const OU_D = 'M0 0 C-11 0 -12 -12 -10 -18 C-8 -26 -3 -30 0 -30 C3 -30 8 -26 10 -18 C12 -12 11 0 0 0Z';
function cuib(ou) {
  const oua = ou ? [[-10, -16, '#a9d6e6'], [10, -16, '#a9d6e6'], [0, -18, '#bde0ec']].map(([x, y, c]) => `<g transform="translate(${x} ${y}) scale(.42)"><path d="${OU_D}" fill="${c}"/><circle cx="-4" cy="-18" r="1.8" fill="#7fb0c4"/><circle cx="3" cy="-10" r="1.6" fill="#7fb0c4"/><ellipse cx="-4" cy="-22" rx="2.4" ry="4" fill="#fff" opacity=".5"/></g>`).join('') : '<path d="M-6 -20 q4 -6 8 -2 q4 -4 6 0" stroke="#efe6d6" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const crengi = '<path d="M-24 -16 q12 4 24 -2 q12 4 22 0 M-22 -10 q10 4 22 0 q10 4 20 -2 M-18 -5 q10 3 18 0 q8 3 16 -1" stroke="#7c4e2b" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-20 -14 q8 -2 14 2 M4 -12 q8 -3 16 1 M-10 -7 q8 -2 12 1" stroke="#c48a56" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M22 -18 l8 -5 M-22 -18 l-9 -3 M18 -6 l7 2" stroke="#7c4e2b" stroke-width="1.6" stroke-linecap="round"/>';
  return `${umbraM(28, 3.5)}<ellipse cx="0" cy="-18" rx="24" ry="7" fill="#5b3a20"/>${oua}<path d="M-26 -18 Q-24 0 0 0 Q24 0 26 -18 Q0 -10 -26 -18Z" fill="#a06a3d"/>${crengi}`;
}

function pana(o = {}) {
  const [c, cd] = alege([['#f2e6d0', '#b08a5a'], ['#dfe6ef', '#8a9ab0'], ['#e8b88a', '#a0623a']], o.v || 0);
  return `<g transform="rotate(38 0 -26)"><path d="M0 4 L0 -52" stroke="#a0886a" stroke-width="1.6" stroke-linecap="round"/>
<path d="M0 -6 C-12 -14 -14 -40 0 -56 C14 -40 12 -14 0 -6Z" fill="${c}"/><path d="M0 -6 C12 -14 14 -40 0 -56Z" fill="#000" opacity=".08"/>
<path d="M0 -42 C-6 -46 -8 -50 -5 -53 C-2 -54 0 -56 0 -56 C2 -54 6 -52 6 -48 C6 -46 3 -44 0 -42Z" fill="${cd}" opacity=".8"/>
<path d="M-9 -24 l5 3 M8 -30 l-4 3 M-10 -34 l5 2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/><path d="M0 -10 L0 -50" stroke="#fff" stroke-width=".8" opacity=".7"/></g>`;
}

function scoica() {
  const raze = [-58, -38, -19, 0, 19, 38, 58].map((a) => { const r = (a * Math.PI) / 180; return `M0 -2 L${(Math.sin(r) * 20).toFixed(1)} ${(-2 - Math.cos(r) * 20).toFixed(1)}`; }).join(' ');
  return `${umbraM(18, 3)}<path d="M-7 -2 h14 l3 -4 h-20z" fill="#e8c8b8"/><path d="M0 -1 L-19 -15 Q-20 -24 -12 -28 Q-6 -32 0 -32 Q6 -32 12 -28 Q20 -24 19 -15Z" fill="#f7e8da"/>
<path d="${raze}" stroke="#e9a9a0" stroke-width="2" stroke-linecap="round"/><path d="M0 -1 L19 -15 Q20 -24 12 -28 L0 -1Z" fill="#000" opacity=".06"/>
<path d="M-19 -15 Q-20 -24 -12 -28 Q-6 -32 0 -32 Q6 -32 12 -28 Q20 -24 19 -15" stroke="#f2c0b4" stroke-width="2" fill="none"/><ellipse cx="-8" cy="-24" rx="3" ry="1.6" fill="#fff" opacity=".6"/>`;
}

// ---------------------------------------------------------------- lista pieselor
const pasarePiesa = (c, h, nume) => ({
  nume, tip: 'personaj', h,
  desen: (o = {}) => piesa(h, 64, pasare(c, o)),
  cap: (o = {}) => r1(tr(0, 0, capPasare(c, st(o)), 2.35)),
});

export default {
  '🐦': {
    nume: 'pasăre', tip: 'personaj', h: 28,
    desen: (o = {}) => piesa(28, 64, pasare(alege(PASARI, o.v), o)),
    cap: (o = {}) => r1(tr(0, 0, capPasare(alege(PASARI, o.v), st(o)), 2.35)),
  },
  '🦜': pasarePiesa(PAPAGAL, 40, 'papagal'),
  '🕊️': pasarePiesa(PORUMBEL, 30, 'porumbel'),
  '🐌': { nume: 'melc', tip: 'personaj', h: 25, desen: (o = {}) => piesa(25, 47, melc(o)) },
  '🐝': { nume: 'albină', tip: 'personaj', h: 20, desen: (o = {}) => piesa(20, 58, albina(o)) },
  '🐜': { nume: 'furnică', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 38, furnica(o)) },
  '🦋': { nume: 'fluture', tip: 'personaj', h: 22, desen: (o = {}) => piesa(22, 56, fluture(o)) },
  '🦗': { nume: 'greiere', tip: 'personaj', h: 18, desen: (o = {}) => piesa(18, 36, greiere(o)) },
  '🐞': { nume: 'buburuză', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 30, buburuza(o)) },
  '🪲': { nume: 'gândăcel', tip: 'personaj', h: 16, desen: (o = {}) => piesa(16, 30, gandac(o)) },
  '🐛': { nume: 'omidă', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 36, omida(o)) },
  '🪱': { nume: 'râmă', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 42, rama(o)) },
  '🕸️': { nume: 'pânză de păianjen', tip: 'obiect', loc: 'jos', h: 45, desen: () => piesa(45, 96, panza()) },
  '🐸': {
    nume: 'broscuță', tip: 'personaj', h: 30, desen: (o = {}) => piesa(30, 70, broasca(o)),
    cap: (o = {}) => r1(`<g transform="scale(1.3) translate(0 50)">${capBroasca(st(o))}</g>`),
  },
  '🐢': {
    nume: 'broască țestoasă', tip: 'personaj', h: 30, desen: (o = {}) => piesa(30, 54, testoasa(o)),
    cap: (o = {}) => r1(tr(0, 0, `<circle r="13" fill="#a3cf78"/>${obraji(7.5, 4, 2.8)}${ochi(4.6, -2, { stare: st(o).ochi, r: 2.8, pleoapa: '#a3cf78' })}${gura(3.5, { fata: st(o).fata, l: 3.4 })}<ellipse cx="-4" cy="-8" rx="3" ry="1.6" fill="#fff" opacity=".35"/>`, 3)),
  },
  '🦎': { nume: 'salamandră', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 22, sopirla(o)) },
  '🐍': { nume: 'șarpe', tip: 'personaj', h: 20, desen: (o = {}) => piesa(20, 56, sarpe(o)) },
  '🐟': { nume: 'pește', tip: 'personaj', h: 35, desen: (o = {}) => piesa(35, 42, peste(o)) },
  '🐠': { nume: 'peștișor auriu', tip: 'personaj', h: 30, desen: (o = {}) => piesa(30, 46, peste(o, true)) },
  '🐬': {
    nume: 'delfin', tip: 'personaj', h: 90, desen: (o = {}) => piesa(90, 96, delfin(o)),
    cap: (o = {}) => { const s = st(o); return r1(`<circle r="36" fill="#6f9fcf"/><ellipse cx="0" cy="16" rx="24" ry="16" fill="#dcecf5"/><ellipse cx="0" cy="24" rx="12" ry="9" fill="#cfe2ee"/><ellipse cx="-12" cy="-22" rx="8" ry="4" fill="#fff" opacity=".3"/>${ochi(14, -4, { stare: s.ochi, r: 6, pleoapa: '#6f9fcf' })}${s.fata === 'trist' ? triste(14, -14, 5) : ''}${obraji(24, 10, 6)}${gura(14, { fata: s.fata, l: 9 })}<circle cx="0" cy="-30" r="3" fill="#5a88b8"/>`); },
  },
  '🐋': { nume: 'balenă', tip: 'personaj', h: 150, desen: (o = {}) => piesa(150, 86, balena(o)), cap: (o = {}) => r1(capBalena(st(o))) },
  '🐳': { nume: 'balenă mare', tip: 'personaj', h: 150, desen: (o = {}) => piesa(150, 100, balena(o, true)), cap: (o = {}) => r1(capBalena(st(o), true)) },
  '🦀': { nume: 'crab', tip: 'personaj', h: 20, desen: (o = {}) => piesa(20, 44, crab(o)) },
  '🦞': { nume: 'rac', tip: 'personaj', h: 22, desen: (o = {}) => piesa(22, 46, rac(o)) },
  '🐙': { nume: 'caracatiță', tip: 'personaj', h: 40, desen: (o = {}) => piesa(40, 74, caracatita(o)) },
  '🦑': { nume: 'calmar', tip: 'personaj', h: 45, desen: (o = {}) => piesa(45, 94, calmar(o)) },
  '🦈': { nume: 'rechin', tip: 'personaj', h: 40, desen: (o = {}) => piesa(40, 58, rechin(o)) },
  '🐡': { nume: 'pește-balon', tip: 'personaj', h: 30, desen: (o = {}) => piesa(30, 60, pesteBalon(o)) },
  '🦐': { nume: 'crevete', tip: 'personaj', h: 14, desen: (o = {}) => piesa(14, 40, crevete(o)) },
  '🪼': { nume: 'meduză', tip: 'personaj', h: 35, desen: (o = {}) => piesa(35, 76, meduza(o)) },
  '🦭': { nume: 'focă', tip: 'personaj', h: 40, desen: (o = {}) => piesa(40, 58, foca(o)), cap: (o = {}) => r1(tr(0, 0, capFoca(st(o)), 2.35)) },
  '🐧': { nume: 'pinguin', tip: 'personaj', h: 40, desen: (o = {}) => piesa(40, 82, pinguin(o)), cap: (o = {}) => r1(tr(0, 0, capPinguin(st(o)), 2.1)) },
  '🦢': { nume: 'lebădă', tip: 'personaj', h: 70, desen: (o = {}) => piesa(70, 94, lebada(o)), cap: (o = {}) => r1(tr(-6, 0, CAP_LEBADA(st(o)), 3.4)) },
  '🪿': { nume: 'gâscă', tip: 'personaj', h: 55, desen: (o = {}) => piesa(55, 98, gasca(o)), cap: (o = {}) => r1(tr(-6, 0, CAP_GASCA(st(o)), 3.4)) },
  '🦩': { nume: 'barză', tip: 'personaj', h: 75, desen: (o = {}) => piesa(75, 100, barza(o)), cap: (o = {}) => r1(tr(-14, 0, CAP_BARZA(st(o)), 3.4)) },
  '🦤': { nume: 'dodo', tip: 'personaj', h: 45, desen: (o = {}) => piesa(45, 82, dodo(o)), cap: (o = {}) => r1(tr(-10, 0, CAP_DODO(st(o)), 2.4)) },
  '🦚': { nume: 'păun', tip: 'personaj', h: 70, desen: (o = {}) => piesa(70, 106, paun(o)), cap: (o = {}) => r1(tr(0, 6, capPaun(st(o)), 2.6)) },
  '🪺': { nume: 'cuib cu ouă', tip: 'obiect', loc: 'jos', h: 22, desen: () => piesa(22, 30, cuib(true)) },
  '🪹': { nume: 'cuib', tip: 'obiect', loc: 'jos', h: 18, desen: () => piesa(18, 28, cuib(false)) },
  '🥚': { nume: 'ou', tip: 'obiect', loc: 'jos', h: 14, desen: (o = {}) => piesa(14, 30, `${umbraM(10, 2)}<path d="${OU_D}" fill="${(o.v || 0) % 2 ? '#ecd2ae' : '#f7efe2'}"/><path d="M4 -29 C9 -25 12 -16 10 -8 C8 -2 4 0 0 0 C6 -6 8 -18 4 -29Z" fill="#000" opacity=".08"/><ellipse cx="-4" cy="-20" rx="2.6" ry="5" fill="#fff" opacity=".6" transform="rotate(15 -4 -20)"/>`) },
  '🪶': { nume: 'pană', tip: 'obiect', loc: 'jos', h: 24, desen: (o = {}) => piesa(24, 50, pana(o)) },
  '🐚': { nume: 'scoică', tip: 'obiect', loc: 'jos', h: 18, desen: () => piesa(18, 33, scoica()) },
};

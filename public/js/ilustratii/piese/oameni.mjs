// 👧👦👴👵👩👨 Oamenii din povești: copii, părinți, bunici, meserii și personaje blânde de basm, desenați din cod.
// Toți se fac din aceleași bucăți (capul, părul, trupul, hainele), ca să arate ca din aceeași carte.
// Pielea, părul și hainele se aleg după o.v: aceeași poveste → același copil la fiecare pagină.
import { ochi, gura, obraji, umbra, alege, CULORI } from '../baza.mjs';

const f = (n) => Math.round(n * 10) / 10;
function amesteca(a, b, t) {
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const c = (s) => Math.round(((x >> s) & 255) * (1 - t) + ((y >> s) & 255) * t);
  return '#' + ((1 << 24) | (c(16) << 16) | (c(8) << 8) | c(0)).toString(16).slice(1);
}
const inchis = (c, t = 0.22) => amesteca(c, '#2a1a10', t);
const deschis = (c, t = 0.35) => amesteca(c, '#ffffff', t);

// ---------------------------------------------------------------- culori
const PIELE = CULORI.piele;
const PAR = CULORI.par.slice(0, 5);
const PAR_INCHIS = ['#5a3a22', '#2f241c', '#3d2a1c'];
const ALB = '#ece7e0';
const HAINE = CULORI.haine;
const JOS = ['#4f6493', '#6b5242', '#3f6f62', '#6d5a8f', '#55709a', '#8a5a44'];
const PANTOFI = ['#7c4e2b', '#c9634f', '#4a5f8a', '#5b3a23', '#3f6f62'];
const ACCENT = ['#e05a6a', '#f2c46d', '#8aa6e0', '#d99ac2', '#7fb38f'];
/** Un număr amestecat din v și k: din același v ies alegeri diferite pentru păr, haine, pantofi (dar mereu aceleași). */
const r = (v, k) => (Math.imul((v | 0) + k * 7919, 2654435761) >>> 8) & 0xffff;

/** Pielea și părul după v: la pielea mai închisă, părul e închis. */
function chip(v) {
  const ip = Math.abs(v | 0) % PIELE.length;
  const piele = PIELE[ip];
  const par = ip >= 3 ? alege(PAR_INCHIS, r(v, 0)) : alege(PAR, r(v, 0));
  return { piele, par };
}

// ---------------------------------------------------------------- părul (cap cu raza 40, centrat în 0,0)
function parSpate(s, c) {
  if (s === 'breton') return `<path d="M-46 -4 C-49 -47 -22 -53 0 -53 C22 -53 49 -47 46 -4 L47 30 Q38 40 28 32 L-28 32 Q-38 40 -47 30Z" fill="${c}"/>`;
  if (s === 'lung') return `<path d="M-45 -6 C-49 -48 -22 -53 0 -53 C22 -53 49 -48 45 -6 L50 58 Q26 70 0 64 Q-26 70 -50 58Z" fill="${c}"/>`;
  if (s === 'codite') return `<g fill="${c}"><ellipse cx="-50" cy="16" rx="11" ry="20" transform="rotate(20 -50 16)"/><ellipse cx="50" cy="16" rx="11" ry="20" transform="rotate(-20 50 16)"/></g>`;
  if (s === 'coada') return `<path d="M28 -38 C60 -44 70 -6 54 30 C52 8 44 -12 24 -22Z" fill="${c}"/>`;
  if (s === 'coc') return `<circle cx="0" cy="-47" r="16" fill="${c}"/><path d="M-10 -52 q10 -8 20 0" stroke="${inchis(c, 0.15)}" stroke-width="2.4" fill="none"/>`;
  return '';
}
function parFata(s, c, accent = '#e05a6a') {
  const u = `fill="${c}"`;
  if (s === 'scurt') return `<path d="M-39 2 C-45 -38 -22 -48 0 -48 C24 -48 45 -37 39 2 C37 -12 33 -20 26 -23 C20 -14 8 -16 3 -25 C-5 -16 -19 -14 -25 -23 C-32 -18 -36 -10 -39 2Z" ${u}/><path d="M-2 -46 q6 -11 15 -6 q-8 1 -9 7z" ${u}/>`;
  if (s === 'barbat') return `<path d="M-36 0 C-42 -40 -18 -47 2 -47 C26 -47 42 -37 36 0 C35 -16 31 -24 24 -27 C10 -24 -6 -26 -16 -31 C-24 -24 -32 -16 -36 0Z" ${u}/>`;
  if (s === 'breton') return `<path d="M-38 -2 C-42 -42 -20 -49 0 -49 C20 -49 42 -42 38 -2 C35 -12 31 -15 26 -15 C14 -19 -14 -19 -26 -15 C-31 -15 -35 -12 -38 -2Z" ${u}/>`;
  if (s === 'codite') return `<path d="M-39 4 C-45 -40 -20 -49 0 -49 C20 -49 45 -40 39 4 C36 -14 24 -27 0 -30 C-24 -27 -36 -14 -39 4Z" ${u}/><path d="M0 -47 V-33" stroke="${inchis(c, 0.25)}" stroke-width="2" stroke-linecap="round"/><circle cx="-42" cy="-2" r="5" fill="${accent}"/><circle cx="42" cy="-2" r="5" fill="${accent}"/>`;
  if (s === 'lung' || s === 'coada') return `<path d="M-39 6 C-45 -40 -20 -49 2 -49 C24 -49 45 -38 39 6 C35 -12 27 -22 12 -25 C0 -18 -20 -20 -30 -10 Q-36 -2 -39 6Z" ${u}/>${s === 'coada' ? `<circle cx="34" cy="-30" r="5" fill="${accent}"/>` : ''}`;
  if (s === 'coc') return `<path d="M-38 4 C-43 -40 -20 -47 0 -47 C20 -47 43 -40 38 4 C36 -16 22 -29 0 -29 C-22 -29 -36 -16 -38 4Z" ${u}/><path d="M-26 -36 q14 -6 22 4 M8 -34 q12 -4 20 8" stroke="${inchis(c, 0.12)}" stroke-width="2" fill="none"/>`;
  if (s === 'chel') return `<path d="M-35 -18 q-9 10 -6 24 q5 3 9 -1 q-2 -12 3 -19z M35 -18 q9 10 6 24 q-5 3 -9 -1 q2 -12 -3 -19z" ${u}/><ellipse cx="-12" cy="-28" rx="8" ry="4" fill="#fff" opacity=".3" transform="rotate(-25 -12 -28)"/>`;
  if (s === 'bebe') return `<path d="M-4 -38 q2 -12 12 -10 q-6 2 -6 8 q0 4 4 4" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  return '';
}

// ---------------------------------------------------------------- accesoriile capului
const ochelari = (y, ex) => `<g fill="none" stroke="#6b4a32" stroke-width="2.4"><circle cx="${-ex}" cy="${y}" r="9.5"/><circle cx="${ex}" cy="${y}" r="9.5"/><path d="M${-ex + 9.5} ${y - 1} q${ex - 9.5} -4 ${(ex - 9.5) * 2} 0"/></g><path d="M${-ex - 5} ${y - 4} l4 -3 M${ex - 5} ${y - 4} l4 -3" stroke="#fff" stroke-width="1.6" opacity=".6"/>`;
const mustata = (c) => `<path d="M0 12 C-6 7 -17 9 -21 18 C-13 15 -6 18 0 15 C6 18 13 15 21 18 C17 9 6 7 0 12Z" fill="${c}"/>`;
const barba = (c) => `<path d="M-34 4 C-36 32 -18 54 0 54 C18 54 36 32 34 4 C30 20 20 26 0 26 C-20 26 -30 20 -34 4Z" fill="${c}"/><path d="M-10 44 q10 6 20 0" stroke="${inchis(c, 0.12)}" stroke-width="2" fill="none"/>`;
function basma(c) {
  const d = deschis(c, 0.55);
  return {
    spate: `<path d="M-45 16 C-52 -50 52 -50 45 16 Q42 34 22 38 L0 46 L-22 38 Q-42 34 -45 16Z" fill="${c}"/>`,
    fata: `<path d="M-39 2 C-42 -42 42 -42 39 2 C30 -18 -30 -18 -39 2Z" fill="${c}"/><g fill="${d}"><circle cx="-16" cy="-30" r="2.6"/><circle cx="4" cy="-34" r="2.6"/><circle cx="22" cy="-26" r="2.6"/><circle cx="-30" cy="-12" r="2.6"/><circle cx="31" cy="-8" r="2.6"/></g><path d="M-6 44 l6 -6 l6 6 l-2 12 l-4 -6 l-4 6z" fill="${inchis(c, 0.15)}"/>`,
  };
}

/** Capul întreg, cu raza 40, centrat în (0,0), împărțit în ce stă în spate (păr lung) și ce stă în față. */
function capParti(c, o = {}) {
  const v = c.varsta;
  const p = c.piele;
  const mic = v === 'copil' || v === 'bebe' || v === 'mic';
  const rx = mic ? 38 : 34;
  const ry = mic ? 37 : 39;
  const ey = v === 'bebe' ? 8 : mic ? 4 : 0;
  const ex = mic ? 14 : 12;
  const er = mic ? 6.2 : v === 'batran' ? 4.3 : 4.8;
  const bm = c.basma ? basma(c.basma) : null;
  let spate = (bm ? bm.spate : parSpate(c.parStil, c.par)) + (c.capSpate || '');
  let fata = '';
  if (!['breton', 'lung'].includes(c.parStil) && !bm) fata += c.urechiAscutite
    ? `<path d="M-30 -2 L-56 -18 L-34 14Z M30 -2 L56 -18 L34 14Z" fill="${p}"/><path d="M-34 2 L-49 -12 L-35 9Z M34 2 L49 -12 L35 9Z" fill="${inchis(p, 0.18)}" opacity=".6"/>`
    : `<circle cx="${-rx}" cy="5" r="7.5" fill="${p}"/><circle cx="${rx}" cy="5" r="7.5" fill="${p}"/><circle cx="${-rx}" cy="5" r="3.6" fill="${inchis(p, 0.18)}"/><circle cx="${rx}" cy="5" r="3.6" fill="${inchis(p, 0.18)}"/>`;
  fata += `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${p}"/><path d="M${-rx} 6 a${rx} ${ry - 6} 0 0 0 ${rx * 2} 0 a${rx} ${ry - 14} 0 0 1 ${-rx * 2} 0Z" fill="${inchis(p, 0.3)}" opacity=".16"/>`;
  fata += ochi(ex, ey, { stare: o.ochi || 'deschisi', r: er, pleoapa: p });
  if (!mic) fata += `<path d="M${-ex - 6} ${ey - 11} q6 -4 12 -1 M${ex - 6} ${ey - 12} q6 -3 12 1" stroke="${c.sprancene || inchis(c.par, 0.1)}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  fata += `<ellipse cx="0" cy="${ey + 8}" rx="${mic ? 3.4 : 3.8}" ry="2.6" fill="${inchis(p, 0.25)}"/>`;
  fata += obraji(mic ? 24 : 20, ey + 13, mic ? 6.5 : 5);
  const gy = ey + (c.mustata ? 22 : mic ? 17 : 18);
  if (c.barba) fata += barba(c.barba);
  fata += gura(gy, { fata: o.fata || 'zambet', l: mic ? 6 : 5.5 });
  if (c.mustata) fata += mustata(c.mustata);
  fata += bm ? bm.fata : parFata(c.parStil, c.par, c.accent);
  if (c.ochelari) fata += ochelari(ey + 1, ex + 1);
  if (c.palarie) fata += c.palarie;
  return { spate, fata };
}
const capIntreg = (c, o) => { const h = capParti(c, o); return h.spate + h.fata; };

// ---------------------------------------------------------------- trupul
const GEO = {
  copil: { H: 120, k: 0.68, n: -64, hip: -30, u: 15, t: 15, lw: 8.5, aw: 7, hem: -20 },
  adult: { H: 150, k: 0.63, n: -100, hip: -56, u: 20, t: 17, lw: 10, aw: 8, hem: -38 },
  batran: { H: 145, k: 0.64, n: -93, hip: -50, u: 21, t: 21, lw: 10, aw: 8, hem: -26 },
};
GEO.mic = GEO.copil;
const linie = (x1, y1, x2, y2, c, w) => `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="${c}" stroke-width="${w}"/>`;
const rotund = (s) => `<g stroke-linecap="round" stroke-linejoin="round">${s}</g>`;

/** Omul în picioare (sta) sau cu un pas (merge). Talpa în (0,0). */
function inPicioare(c, o) {
  const G = GEO[c.varsta];
  const { k, n, hip, u, t, lw, aw } = G;
  const cy = -G.H + 44 * k;
  const poza = o.poza || 'sta';
  const merge = poza === 'merge';
  const fuga = poza === 'alearga';
  const dans = poza === 'danseaza';
  const pij = o.pijama && c.pijama !== false;
  const sus = pij ? c.pijamaCul || '#9fc3e8' : c.sus;
  const jos = pij ? sus : c.jos;
  const fel = pij ? 'pijama' : c.fel; // 'tricou' | 'rochie' | 'scurti' | 'lung' | 'pijama'
  const p = c.piele;
  const hd = capParti(c, o);
  let s = '';
  s += `<g transform="translate(0 ${f(cy)}) scale(${k})">${hd.spate}</g>`;
  // picioarele
  const pic = fuga ? [[[-lw * 0.4, hip], [-lw * 1.5, hip * 0.42], [-lw * 3.1, hip * 0.42]], [[lw * 0.4, hip], [lw * 2.1, hip * 0.55], [lw * 2.4, -4]]]
    : dans ? [[[-lw * 0.5, hip], [-lw * 0.6, -4]], [[lw * 0.5, hip], [lw * 2, hip * 0.5], [lw * 0.5, hip * 0.3]]]
      : merge ? [[[-lw * 0.5, hip], [-lw * 1.9, -5]], [[lw * 0.5, hip], [lw * 2.1, -4]]]
        : [[[-lw * 0.62, hip], [-lw * 0.72, -4]], [[lw * 0.62, hip], [lw * 0.72, -4]]];
  const culPic = fel === 'rochie' || fel === 'scurti' ? (c.ciorapi || p) : jos;
  for (const l of pic) s += `<path d="M${l.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L')}" stroke="${culPic}" stroke-width="${lw}" fill="none"/>`;
  if (fel === 'scurti') s += `<path d="M${-t - 1} ${hip - 4} L${-t - 2} ${hip + 9} L-1 ${hip + 9} L0 ${hip + 3} L1 ${hip + 9} L${t + 2} ${hip + 9} L${t + 1} ${hip - 4}Z" fill="${jos}"/>`;
  const pant = pij ? deschis(sus, 0.5) : c.pantofi;
  for (const l of pic) { const [x2, y2] = l[l.length - 1]; s += `<ellipse cx="${f(x2 + (x2 < 0 ? -1.5 : 2))}" cy="${f(y2 + 0.5)}" rx="${f(lw * 0.9)}" ry="${f(lw * 0.52)}" fill="${pant}"/>`; }
  // trunchiul (sau rochia)
  const rochie = fel === 'rochie';
  const jl = rochie ? G.hem : hip + 3;
  const lj = rochie ? u + (dans ? 15 : c.varsta === 'copil' ? 9 : 10) : t;
  const corp = `M${-u + 5} ${n} Q${-u} ${n} ${-u - 0.5} ${n + 8} L${-lj} ${jl} Q0 ${jl + 4} ${lj} ${jl} L${u + 0.5} ${n + 8} Q${u} ${n} ${u - 5} ${n}Z`;
  s += `<path d="${corp}" fill="${sus}"/>`;
  s += `<path d="M2 ${n} L${u - 5} ${n} Q${u} ${n} ${u + 0.5} ${n + 8} L${lj} ${jl} Q${lj / 2} ${jl + 3} 2 ${jl + 4}Z" fill="#000" opacity=".1"/>`;
  if (rochie && c.talie !== false) s += `<path d="M${-u - 0.3} ${f(n + (hip - n) * 0.45)} L${u + 0.3} ${f(n + (hip - n) * 0.45)}" stroke="${inchis(sus, 0.18)}" stroke-width="2.4"/>`;
  if (pij) {
    s += `<g fill="#fff" opacity=".55">`;
    for (let i = 0; i < 5; i++) s += `<circle cx="${f(-u * 0.55 + (i % 3) * u * 0.55)}" cy="${f(n + 7 + i * (hip - n - 8) / 5)}" r="1.8"/>`;
    s += `</g>`;
  } else if (c.model === 'dungi') {
    for (let y = n + 7; y < jl - 2; y += 7) s += `<path d="M${f(-u)} ${f(y)} H${f(u)}" stroke="${deschis(sus, 0.55)}" stroke-width="2.4"/>`;
  } else if (c.model === 'buline') {
    s += `<g fill="${deschis(sus, 0.6)}">`;
    for (let i = 0; i < 6; i++) s += `<circle cx="${f(-u * 0.6 + (i % 3) * u * 0.6 + (i > 2 ? u * 0.3 : 0))}" cy="${f(n + 10 + Math.floor(i / 3) * (jl - n - 14) / 2 + (rochie ? 4 : 0))}" r="2"/>`;
    s += `</g>`;
  }
  if (!c.faraGuler) s += `<path d="M-7 ${n - 0.5} q7 7 14 0Z" fill="${c.guler || deschis(sus, 0.6)}"/>`;
  if (c.peste) s += c.peste(G, merge);
  // brațele
  const bx = u - 2.5;
  const by = n + 5;
  let mS = fuga ? [-u - 10, hip - 8] : merge ? [-u - 7, hip - 6] : [-u - 5, hip];
  let mD = fuga ? [u + 9, n + 2] : merge ? [u + 9, hip - 7] : [u + 5, hip];
  if (c.brat === 'sus' || c.brat === 'ambele') mD = [u + 21, n - 18];
  if (c.brat === 'ambele') mS = [-u - 21, n - 18];
  if (c.brat === 'tine') mD = [u + 4, hip - 10];
  const manecaScurta = !pij && (c.maneca === 'scurta');
  for (const [x0, [x2, y2]] of [[-bx, mS], [bx, mD]]) {
    if (manecaScurta) {
      s += linie(x0, by, x2, y2, p, aw);
      s += linie(x0, by, x0 + (x2 - x0) * 0.3, by + (y2 - by) * 0.3, sus, aw + 1);
    } else s += linie(x0, by, x2, y2, (!pij && c.manecaCul) || sus, aw);
    s += `<circle cx="${f(x2)}" cy="${f(y2)}" r="${f(aw * 0.64)}" fill="${p}"/>`;
  }
  if (c.inMana) s += `<g transform="translate(${f(mD[0])} ${f(mD[1])})">${c.inMana}</g>`;
  s += `<g transform="translate(0 ${f(cy)}) scale(${k})">${hd.fata}</g>`;
  const inclin = fuga ? 8 : dans ? -5 : 0;
  return `${umbra(merge || fuga ? 26 : 22, 4.5)}<g class="il-respira">${rotund(inclin ? `<g transform="rotate(${inclin} 0 -4)">${s}</g>` : s)}</g>`;
}

/** Culcat pe o parte, ghemuit (genunchii la piept), cu mâinile sub obraz și ochii închiși. */
function culcat(c, o) {
  const pij = o.pijama && c.pijama !== false;
  const sus = pij ? c.pijamaCul || '#9fc3e8' : c.sus;
  const rochie = !pij && c.fel === 'rochie';
  const jos = pij ? sus : rochie ? c.sus : c.jos;
  const p = c.piele;
  const hd = capParti(c, { ...o, ochi: 'inchisi' });
  const sc = c.varsta === 'copil' || c.varsta === 'mic' ? 1 : 1.12;
  const pic = rochie || (!pij && c.fel === 'scurti') ? (c.ciorapi || p) : jos;
  const pant = pij ? deschis(sus, 0.5) : c.pantofi;
  const cap = `translate(-38 -25) rotate(-16) scale(.54)`;
  return `<g transform="scale(${sc})"><g class="il-respira" stroke-linecap="round">${umbra(52, 5)}
<g transform="${cap}">${hd.spate}</g>
${linie(30, -9, 44, -6, pic, 9)}<ellipse cx="48" cy="-5" rx="8" ry="4.6" fill="${pant}"/>
<path d="M2 -6 C0 -26 16 -34 32 -28 C42 -24 44 -14 38 -8 Q30 -2 18 -2 L4 -2Z" fill="${jos}"/>
<path d="M30 -28 C42 -24 44 -14 38 -8 Q30 -2 22 -2 C34 -8 36 -20 30 -28Z" fill="#000" opacity=".12"/>
<path d="M-38 -6 C-38 -28 -16 -36 2 -32 C16 -28 18 -12 12 -2 L-32 0Z" fill="${sus}"/>
<path d="M-2 -33 C12 -29 18 -16 12 -2 L4 -1 C10 -14 6 -26 -2 -33Z" fill="#000" opacity=".1"/>
${rochie ? `<path d="M10 -4 Q24 0 34 -4 L32 -1 Q20 2 8 0Z" fill="${inchis(sus, 0.15)}"/>` : ''}
${linie(-6, -26, -18, -12, pij || c.maneca !== 'scurta' ? (!pij && c.manecaCul) || sus : p, 7)}
<ellipse cx="-26" cy="-6" rx="9" ry="5" fill="${p}"/><ellipse cx="-19" cy="-11" rx="5" ry="4" fill="${p}"/>
<g transform="${cap}">${hd.fata}</g></g></g>`;
}

/** Face o piesă-personaj din descrierea lui (o funcție de v și o). */
const om = (nume, h, desc, extra = {}) => ({
  nume, tip: 'personaj', h,
  desen: (o = {}) => {
    const c = desc(o.v | 0, o);
    if (!o.poza && c.poza) o = { ...o, poza: c.poza };
    const s = o.poza === 'doarme' ? culcat(c, o) : inPicioare(c, o);
    const sc = h / GEO[c.varsta].H;
    return Math.abs(sc - 1) > 0.01 ? `<g transform="scale(${f(sc * 100) / 100})">${s}</g>` : s;
  },
  cap: (o = {}) => capIntreg(desc(o.v | 0, o), o),
  ...extra,
});

// ---------------------------------------------------------------- pălăriile (în coordonatele capului)
const sapca = (c) => `<path d="M-38 -12 C-40 -46 40 -46 38 -12Z" fill="${c}"/><path d="M20 -14 Q46 -16 56 -8 Q40 -4 18 -8Z" fill="${inchis(c, 0.2)}"/><circle cx="0" cy="-43" r="3.5" fill="${inchis(c, 0.2)}"/>`;
const palariePaie = `<ellipse cx="0" cy="-20" rx="58" ry="11" fill="#e6c27a"/><path d="M-30 -20 C-30 -54 30 -54 30 -20Z" fill="#edcf8c"/><path d="M-30 -26 Q0 -20 30 -26 L30 -20 Q0 -14 -30 -20Z" fill="#c9634f"/><path d="M-44 -18 q44 10 88 0" stroke="#c9a35a" stroke-width="2" fill="none"/>`;
const caciula = (c) => `<path d="M-38 -14 C-40 -60 40 -60 38 -14Z" fill="${c}"/><path d="M-40 -10 Q0 -22 40 -10 L38 -20 Q0 -30 -38 -20Z" fill="${inchis(c, 0.15)}"/><g fill="${inchis(c, 0.25)}" opacity=".5"><circle cx="-18" cy="-38" r="3"/><circle cx="6" cy="-44" r="3"/><circle cx="22" cy="-32" r="3"/></g>`;
const bonetaBucatar = `<path d="M-30 -22 C-50 -30 -44 -66 -22 -60 C-18 -80 18 -80 22 -60 C44 -66 50 -30 30 -22Z" fill="#fbf8f2"/><rect x="-31" y="-30" width="62" height="14" rx="4" fill="#ece6da"/><path d="M-8 -58 q8 -6 16 0" stroke="#e2dacb" stroke-width="2.4" fill="none"/>`;
const coroana = (c = '#f2c46d') => `<path d="M-26 -36 L-30 -62 L-14 -48 L0 -68 L14 -48 L30 -62 L26 -36Z" fill="${c}"/><rect x="-27" y="-40" width="54" height="8" rx="3" fill="${inchis(c, 0.15)}"/><circle cx="0" cy="-52" r="4" fill="#e05a6a"/><circle cx="-16" cy="-44" r="2.6" fill="#8aa6e0"/><circle cx="16" cy="-44" r="2.6" fill="#7fb38f"/>`;
const coif = `<path d="M-40 -10 C-42 -56 42 -56 40 -10Z" fill="#f2c046"/><rect x="-46" y="-14" width="92" height="9" rx="4" fill="#e0aa30"/><path d="M-4 -52 h8 v40 h-8z" fill="#ffd772" opacity=".7"/>`;
const chipiu = `<path d="M-36 -18 C-40 -50 40 -50 36 -18Z" fill="#3f5a8f"/><path d="M-40 -18 L40 -18 L36 -10 L-36 -10Z" fill="#2f4572"/><path d="M-34 -12 Q0 2 34 -12 Q20 -6 0 -6 Q-20 -6 -34 -12Z" fill="#253a60"/><circle cx="0" cy="-32" r="7" fill="#f2c46d"/><circle cx="0" cy="-32" r="3.5" fill="#e0aa30"/>`;
const palarieAscutita = (c, inalt = 70, varf = '#f2c46d') => `<path d="M-40 -14 Q0 -26 40 -14 L12 ${-14 - inalt * 0.6} Q4 ${-14 - inalt} -18 ${-10 - inalt}Z" fill="${c}"/><path d="M-44 -12 Q0 -26 44 -12 Q0 -4 -44 -12Z" fill="${inchis(c, 0.18)}"/><circle cx="-18" cy="${-10 - inalt}" r="6" fill="${varf}"/>`;
const palariePetale = `<g fill="#f09ab8"><ellipse cx="-22" cy="-32" rx="17" ry="10" transform="rotate(-25 -22 -32)"/><ellipse cx="22" cy="-32" rx="17" ry="10" transform="rotate(25 22 -32)"/><ellipse cx="0" cy="-40" rx="15" ry="12"/></g><circle cx="0" cy="-38" r="6" fill="#f2c46d"/><path d="M-6 -48 q-8 -16 -16 -18 M6 -48 q8 -16 16 -18" stroke="#6f9e5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const casca = (id) => `<circle cx="0" cy="2" r="52" fill="#dff0ff" opacity=".22"/><circle cx="0" cy="2" r="52" fill="none" stroke="#e9eef6" stroke-width="5"/><path d="M-30 -34 q14 -14 32 -12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/><rect x="-36" y="46" width="72" height="12" rx="6" fill="#cfd8e6"/>`;

// ---------------------------------------------------------------- bucăți pe trup
const sort = (c) => (G) => `<path d="M${-G.t + 2} ${f(G.n + (G.hip - G.n) * 0.42)} L${G.t - 2} ${f(G.n + (G.hip - G.n) * 0.42)} L${G.t + 3} ${G.hem + 2} Q0 ${G.hem + 5} ${-G.t - 3} ${G.hem + 2}Z" fill="${c}"/><path d="M-8 ${G.n + 1} L-6 ${f(G.n + (G.hip - G.n) * 0.42)} M8 ${G.n + 1} L6 ${f(G.n + (G.hip - G.n) * 0.42)}" stroke="${c}" stroke-width="2.4"/><path d="M${-G.t + 4} ${f(G.hem - 6)} Q0 ${f(G.hem - 3)} ${G.t - 4} ${f(G.hem - 6)}" stroke="${inchis(c, 0.12)}" stroke-width="1.6" fill="none"/>`;
const vesta = (c) => (G) => `<path d="M${-G.u + 1} ${G.n + 2} L-5 ${G.n + 2} L-3 ${G.hip + 2} L${-G.t} ${G.hip + 2}Z M${G.u - 1} ${G.n + 2} L5 ${G.n + 2} L3 ${G.hip + 2} L${G.t} ${G.hip + 2}Z" fill="${c}"/><circle cx="-6" cy="${f(G.n + 16)}" r="1.6" fill="${inchis(c, 0.3)}"/><circle cx="-6" cy="${f(G.n + 28)}" r="1.6" fill="${inchis(c, 0.3)}"/>`;
const sal = (c) => (G) => `<path d="M${-G.u - 1.5} ${G.n + 8} Q${-G.u + 2} ${G.n - 1} -6 ${G.n} L0 ${G.n + 20} L6 ${G.n} Q${G.u - 2} ${G.n - 1} ${G.u + 1.5} ${G.n + 8} L${G.u - 2} ${G.n + 18} L0 ${G.n + 30} L${-G.u + 2} ${G.n + 18}Z" fill="${c}"/><circle cx="0" cy="${G.n + 12}" r="3" fill="${inchis(c, 0.15)}"/>`;
const salopeta = (c) => (G) => `<path d="M${-G.t + 1} ${G.n + 14} L${G.t - 1} ${G.n + 14} L${G.t} ${G.hip + 3} Q0 ${G.hip + 6} ${-G.t} ${G.hip + 3}Z" fill="${c}"/><path d="M${-G.u + 5} ${G.n} L${-G.t + 3} ${G.n + 15} M${G.u - 5} ${G.n} L${G.t - 3} ${G.n + 15}" stroke="${c}" stroke-width="3.4"/><rect x="-6" y="${G.n + 18}" width="12" height="8" rx="2" fill="${inchis(c, 0.12)}"/>`;
const cravata = (G) => `<path d="M0 ${G.n + 2} l-3 4 l3 18 l3 -18z" fill="#c9634f"/>`;
const centura = (c) => (G) => `<rect x="${-G.t - 0.5}" y="${G.hip - 2}" width="${G.t * 2 + 1}" height="5" fill="${c}"/>`;
const aripi = `<g opacity=".7" class="il-leagana" fill="#e3f1ff"><ellipse cx="-30" cy="-64" rx="18" ry="28" transform="rotate(-30 -30 -64)"/><ellipse cx="30" cy="-64" rx="18" ry="28" transform="rotate(30 30 -64)"/><ellipse cx="-24" cy="-40" rx="11" ry="16" transform="rotate(-50 -24 -40)"/><ellipse cx="24" cy="-40" rx="11" ry="16" transform="rotate(50 24 -40)"/></g>`;
const bagheta = `<path d="M0 0 L8 -22" stroke="#c48a56" stroke-width="2.4" stroke-linecap="round"/><path d="M8 -31 l2.4 5 5.4 .6 -4 3.6 1.2 5.4 -5 -2.8 -5 2.8 1.2 -5.4 -4 -3.6 5.4 -.6z" fill="#ffe98a" class="il-clipeste"/>`;
const felinarMic = `<path d="M0 0 v6" stroke="#5b3a23" stroke-width="1.6"/><rect x="-5" y="6" width="10" height="13" rx="3" fill="#ffd98a" class="il-licar"/><circle cx="0" cy="12" r="10" fill="#ffe98a" opacity=".3"/><rect x="-6" y="4" width="12" height="3" rx="1" fill="#5b3a23"/>`;
const carte = `<rect x="-2" y="-12" width="16" height="12" rx="1.5" fill="#c9634f"/><rect x="0" y="-11" width="12" height="9" fill="#fbf3e2"/>`;
const cheie = `<path d="M0 0 L10 -14" stroke="#9aa4b2" stroke-width="3" stroke-linecap="round"/><path d="M8 -16 a5 5 0 1 1 6 4 l-2 -3z" fill="#9aa4b2"/>`;
const toiag = `<path d="M2 26 L2 -36 Q2 -48 12 -48 Q20 -48 20 -40" stroke="#8a5a34" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
const sucitor = `<rect x="-2" y="-4" width="20" height="7" rx="3.5" fill="#d9a86a"/>`;
const paine = `<ellipse cx="8" cy="-4" rx="12" ry="6" fill="#d9944a"/><path d="M2 -7 l3 4 M8 -8 l3 4 M14 -7 l2 3" stroke="#f4d39a" stroke-width="1.6"/>`;

// ---------------------------------------------------------------- copiii
const copila = (v, o, extra = {}) => {
  const { piele, par } = chip(v);
  return { varsta: 'copil', piele, par, parStil: alege(['codite', 'breton', 'coada', 'lung'], r(v, 1)), accent: alege(ACCENT, r(v, 2)),
    sus: alege(HAINE, r(v, 3)), fel: 'rochie', maneca: 'scurta', ciorapi: r(v, 4) & 1 ? alege(['#f2d6b8', '#e9a3b8', '#b6c9ea', '#f4efe6'], r(v, 5)) : null,
    model: alege([null, 'buline', null, 'dungi'], r(v, 6)), pantofi: alege(PANTOFI, r(v, 7)), pijamaCul: alege(['#f3b6c8', '#b9d4f0', '#c8e3b8', '#f6d9a0'], r(v, 8)), ...extra };
};
const baiat = (v, o, extra = {}) => {
  const { piele, par } = chip(v);
  return { varsta: 'copil', piele, par, parStil: 'scurt', sus: alege(HAINE, r(v, 3) + 2), jos: alege(JOS, r(v, 9)), fel: r(v, 10) % 3 ? 'lung' : 'scurti',
    maneca: r(v, 11) & 1 ? 'scurta' : null, model: alege([null, 'dungi', null], r(v, 6)), pantofi: alege(PANTOFI, r(v, 7)), pijamaCul: alege(['#9fc3e8', '#a8d5b4', '#f2c46d', '#c4b3e3'], r(v, 8)), ...extra };
};

// ---------------------------------------------------------------- adulții
const femeie = (v, o, extra = {}) => {
  const { piele, par } = chip(v + 1);
  return { varsta: 'adult', piele, par, parStil: alege(['lung', 'coc', 'coada', 'breton'], r(v, 12)), accent: alege(ACCENT, r(v, 2)),
    sus: alege(HAINE, r(v, 13)), fel: r(v, 27) % 3 ? 'rochie' : 'lung', jos: alege(JOS, r(v, 9)), maneca: r(v, 11) & 1 ? 'scurta' : null, model: alege([null, null, 'buline'], r(v, 6)), pantofi: alege(PANTOFI, r(v, 7)), pijama: false, ...extra };
};
const barbat = (v, o, extra = {}) => {
  const { piele, par } = chip(v + 2);
  return { varsta: 'adult', piele, par, parStil: 'barbat', sus: alege(HAINE, r(v, 14)), jos: alege(JOS, r(v, 9)), fel: 'lung',
    mustata: r(v, 15) % 3 === 0 ? inchis(par, 0.1) : null, pantofi: alege(PANTOFI, r(v, 7) + 3), pijama: false, ...extra };
};
const bunica = (v, o, extra = {}) => {
  const ip = Math.abs(v | 0) % PIELE.length;
  const b = r(v, 16) % 3; // 0: ochelari, 1: basma, 2: amândouă
  return { varsta: 'batran', piele: PIELE[ip], par: ALB, parStil: 'coc', sprancene: '#cfc8bf',
    ochelari: b !== 1, basma: b ? alege(['#c9634f', '#6fa8a0', '#8aa6e0', '#d99ac2'], r(v, 17)) : null,
    sus: alege(['#8a6fa8', '#6f8fb0', '#b0706a', '#7c9a6e'], r(v, 18)), fel: 'rochie', talie: false, model: r(v, 6) & 1 ? 'buline' : null,
    peste: (G) => sort(alege(['#f4ead8', '#f2d7d0', '#e3ecd9'], r(v, 19)))(G) + sal(alege(['#c9634f', '#7fb38f', '#8aa6e0', '#b28fd1'], r(v, 20)))(G), pantofi: '#5b3a23', pijama: false, ...extra };
};
const bunic = (v, o, extra = {}) => {
  const ip = Math.abs((v | 0) + 2) % PIELE.length;
  return { varsta: 'batran', piele: PIELE[ip], par: ALB, parStil: 'chel', sprancene: '#d8d2ca',
    mustata: ALB, barba: r(v, 21) & 1 ? ALB : null, palarie: r(v, 22) % 3 === 0 ? sapca(alege(['#6b7f6a', '#7c5c44', '#5f6f8f'], r(v, 23))) : '',
    sus: alege(['#e9e2d3', '#cfe0ea', '#e8d6c2'], r(v, 24)), jos: alege(['#6b5242', '#55606f', '#5c5a4a'], r(v, 9)), fel: 'lung',
    peste: r(v, 25) % 3 ? vesta(alege(['#7c5c44', '#5f7a5a', '#6a6f8f', '#8a5a44'], r(v, 26))) : null, pantofi: '#5b3a23', pijama: false, ...extra };
};

// ---------------------------------------------------------------- bebelușul (stă în fund)
function bebe(o = {}) {
  const v = o.v | 0;
  const { piele, par } = chip(v);
  const c = { varsta: 'bebe', piele, par, parStil: 'bebe' };
  const hd = capIntreg(c, o);
  const hn = alege(['#f6d9a0', '#b9d4f0', '#f3b6c8', '#c8e3b8'], v >> 2);
  if (o.poza === 'doarme') {
    return `<g class="il-respira">${umbra(30, 4)}<ellipse cx="6" cy="-12" rx="26" ry="13" fill="${hn}"/><ellipse cx="26" cy="-6" rx="7" ry="5" fill="${piele}"/><ellipse cx="-8" cy="-6" rx="7" ry="4.5" fill="${piele}"/>
<g transform="translate(-20 -20) rotate(-12) scale(.42)">${capIntreg(c, { ...o, ochi: 'inchisi' })}</g></g>`;
  }
  return `<g class="il-respira">${umbra(24, 4)}
<ellipse cx="-12" cy="-5" rx="9" ry="6" fill="${hn}"/><ellipse cx="14" cy="-5" rx="9" ry="6" fill="${hn}"/><circle cx="-19" cy="-5" r="4.5" fill="${piele}"/><circle cx="21" cy="-5" r="4.5" fill="${piele}"/>
<ellipse cx="1" cy="-18" rx="17" ry="16" fill="${hn}"/><path d="M4 -33 C16 -30 20 -16 14 -4 L6 -3 C12 -14 10 -26 4 -33Z" fill="#000" opacity=".08"/><circle cx="1" cy="-17" r="2" fill="${deschis(hn, 0.5)}"/>
${rotund(linie(-12, -27, -19, -16, hn, 6) + linie(14, -27, 21, -16, hn, 6))}<circle cx="-19" cy="-15" r="3.8" fill="${piele}"/><circle cx="21" cy="-15" r="3.8" fill="${piele}"/>
<g transform="translate(1 -48) scale(.5)">${hd}</g></g>`;
}

// ---------------------------------------------------------------- personajele mici de basm (desenate ca un copil, apoi micșorate)
const zbor = (s, o) => (o.poza === 'zboara' ? `<g class="il-pluteste"><g transform="translate(0 -26) rotate(-8)">${s}</g></g>` : s);
const mic = (nume, h, desc, aripiSpate = '') => ({
  nume, tip: 'personaj', h,
  desen: (o = {}) => {
    const c = desc(o.v | 0, o);
    const sc = f((h / 120) * 100) / 100;
    if (o.poza === 'doarme') return `<g transform="scale(${f(sc * 1.15 * 100) / 100})">${culcat(c, o)}</g>`;
    return zbor(`<g transform="scale(${sc})">${aripiSpate}${inPicioare(c, { ...o, poza: o.poza === 'zboara' ? 'merge' : o.poza })}</g>`, o);
  },
  cap: (o = {}) => capIntreg(desc(o.v | 0, o), o),
});

// ---------------------------------------------------------------- piesele
export default {
  '👧': om('fetiță', 120, (v, o) => copila(v, o)),
  '👦': om('băiat', 120, (v, o) => baiat(v, o)),
  '👴': om('bunic', 145, (v, o) => bunic(v, o)),
  '👵': om('bunică', 145, (v, o) => bunica(v, o)),
  '👩': om('mama', 150, (v, o) => femeie(v, o)),
  '👨': om('tata', 150, (v, o) => barbat(v, o)),
  '🧒': om('copil', 120, (v, o) => (r(v, 30) & 1 ? baiat(v + 7, o) : copila(v + 7, o))),
  '👶': { nume: 'bebeluș', tip: 'personaj', h: 60, desen: bebe, cap: (o = {}) => capIntreg({ varsta: 'bebe', ...chip(o.v | 0), parStil: 'bebe' }, o) },
  '🧓': om('bătrân', 145, (v, o) => bunic(v, o, { palarie: sapca('#7c5c44'), barba: null })),
  '🧔': om('om cu barbă', 150, (v, o) => {
    const c = barbat(v, o);
    return { ...c, barba: c.par, mustata: c.par, palarie: v & 2 ? caciula('#7c5c44') : '', sus: alege(['#c9634f', '#6f8fb0', '#7c9a6e'], v), peste: vesta('#8a5a44') };
  }),
  '👨‍🌾': om('fermier', 150, (v, o) => {
    const c = barbat(v, o);
    return { ...c, mustata: inchis(c.par, 0.1), palarie: palariePaie, sus: '#e07a6a', model: 'dungi', jos: '#4f6493', peste: salopeta('#4f6493'), faraGuler: true };
  }),
  '🧑‍🌾': om('cioban', 150, (v, o) => {
    const c = barbat(v, o);
    return { ...c, palarie: caciula('#4a3a30'), sus: '#f4efe6', jos: '#f0ebe2', guler: '#c9634f', peste: (G) => vesta('#6b4a32')(G) + centura('#c9634f')(G), inMana: toiag, brat: 'tine' };
  }),
  '👩‍🚀': om('astronaută', 150, (v, o) => {
    const c = femeie(v, o, { parStil: 'coada' });
    return { ...c, sus: '#5f86c9', jos: '#5f86c9', fel: 'lung', model: null, maneca: null, pantofi: '#3f5a8f', faraGuler: true,
      peste: (G) => `<rect x="-14" y="${G.n + 10}" width="9" height="7" rx="2" fill="#f2c46d"/><rect x="5" y="${G.n + 10}" width="9" height="7" rx="2" fill="#e07a6a"/>` + centura('#3f5a8f')(G) };
  }),
  '🧑‍🚀': om('astronaut', 150, (v, o) => {
    const c = barbat(v, o, { mustata: null });
    return { ...c, sus: '#eef1f6', jos: '#e3e7ee', manecaCul: '#e3e7ee', pantofi: '#9aa4b2', faraGuler: true, palarie: casca(),
      peste: (G) => `<rect x="-11" y="${G.n + 10}" width="22" height="14" rx="3" fill="#cfd8e6"/><circle cx="-5" cy="${G.n + 17}" r="2.4" fill="#e07a6a"/><circle cx="3" cy="${G.n + 17}" r="2.4" fill="#7fb38f"/>` + centura('#8aa6e0')(G) };
  }),
  '👩‍🏫': om('învățătoare', 150, (v, o) => femeie(v, o, { fel: 'rochie', ochelari: true, parStil: alege(['coc', 'breton', 'lung'], v), sus: alege(['#6fa8a0', '#b28fd1', '#8aa6e0'], v >> 2), peste: vesta('#f2c46d'), inMana: carte, brat: 'tine', model: null })),
  '👨‍🔧': om('electrician', 150, (v, o) => {
    const c = barbat(v, o);
    return { ...c, palarie: sapca('#f0a36b'), sus: '#5f7fae', jos: '#4f6493', peste: (G) => salopeta('#4f6493')(G) + `<rect x="${G.t - 9}" y="${G.hip - 1}" width="10" height="9" rx="2" fill="#f0a36b"/>`, inMana: cheie };
  }),
  '🧚': mic('zână', 50, (v, o) => copila(v, o, { parStil: alege(['lung', 'coada', 'breton'], v), sus: alege(['#f3b6c8', '#c8b6f0', '#b6e0d2'], v >> 2), palarie: palariePetale, model: null, ciorapi: '#f7dce6', pantofi: '#e07a9a', inMana: bagheta, pijama: false }), aripi),
  '🧝': mic('spiriduș', 55, (v, o) => {
    const c = baiat(v, o);
    return { ...c, urechiAscutite: true, palarie: palarieAscutita('#4f8a5e', 60), sus: '#6fae74', jos: '#4f6493', fel: 'lung', model: null, maneca: null, pantofi: '#8a5a34', peste: centura('#8a5a34'), inMana: felinarMic, brat: 'tine', pijama: false };
  }),
  '🧙': mic('pitic', 60, (v, o) => ({ varsta: 'mic', piele: PIELE[1], par: ALB, parStil: 'chel', mustata: ALB, barba: ALB, sprancene: ALB,
    palarie: palarieAscutita(alege(['#c9634f', '#4f6fa8', '#5f8a5a'], v), 64, '#fff'), sus: alege(['#4f6fa8', '#c9634f', '#7c9a6e'], v + 1), jos: '#6b5242', fel: 'lung', pantofi: '#5b3a23', peste: centura('#5b3a23'), pijama: false })),
  '💃': om('fetiță care dansează', 120, (v, o) => copila(v, o, { brat: 'ambele', poza: 'danseaza', model: null })),
  '🏃': om('copil care aleargă', 120, (v, o) => (r(v, 30) & 1 ? baiat(v + 3, o, { poza: 'alearga' }) : copila(v + 3, o, { poza: 'alearga' }))),
  '🚶': om('om care merge', 150, (v, o) => (r(v, 30) & 1 ? femeie(v, o, { poza: 'merge' }) : barbat(v, o, { poza: 'merge' }))),
  '🙋': om('copil cu mâna sus', 120, (v, o) => (r(v, 30) & 1 ? baiat(v + 5, o, { brat: 'sus' }) : copila(v + 5, o, { brat: 'sus' }))),
  '🧑': om('om', 150, (v, o) => barbat(v, o, { peste: cravata, sus: '#e9eef4', jos: '#4f5a73' })),
  '👱': om('bărbat blond', 150, (v, o) => barbat(v, o, { par: '#e2b866', piele: PIELE[0], mustata: null })),
  '👱‍♀️': om('femeie blondă', 150, (v, o) => femeie(v, o, { fel: 'rochie', par: '#e2b866', piele: PIELE[0], parStil: 'lung' })),
  '👩‍🍳': om('bucătăreasă', 150, (v, o) => femeie(v, o, { parStil: 'coc', palarie: bonetaBucatar, sus: '#fbf8f2', manecaCul: '#fbf8f2', maneca: null, fel: 'rochie', model: null, peste: sort('#f3b6c8'), inMana: sucitor, brat: 'tine' })),
  '👨‍🍳': om('brutar', 150, (v, o) => barbat(v, o, { mustata: '#5a3a22', palarie: bonetaBucatar, sus: '#fbf8f2', jos: '#6b6f7c', peste: (G) => sort('#e8dcc6')({ ...G, hem: G.hip + 14 }), inMana: paine, brat: 'tine' })),
  '👮': om('polițist', 150, (v, o) => barbat(v, o, { palarie: chipiu, sus: '#4f6b9f', jos: '#2f4572', guler: '#dfe6f2', peste: (G) => `<circle cx="-9" cy="${G.n + 14}" r="4" fill="#f2c46d"/>` + centura('#2f4572')(G) })),
  '🤴': om('prinț', 150, (v, o) => barbat(v, o, { mustata: null, palarie: coroana(), sus: '#4f6fa8', jos: '#f0ebe2', guler: '#f2c46d',
    peste: (G) => `<path d="M${-G.u} ${G.n + 4} L${-G.u - 8} ${G.hip + 30} L${-G.u + 4} ${G.hip + 30}Z M${G.u} ${G.n + 4} L${G.u + 8} ${G.hip + 30} L${G.u - 4} ${G.hip + 30}Z" fill="#c9634f"/>` + centura('#f2c46d')(G) })),
  '👸': om('prințesă', 150, (v, o) => femeie(v, o, { fel: 'rochie', parStil: 'lung', palarie: coroana(), sus: alege(['#d99ac2', '#b28fd1', '#8ac0d9'], v), model: null, maneca: null,
    peste: (G) => `<path d="M${-G.u - 10} ${G.hem} Q0 ${G.hem + 8} ${G.u + 10} ${G.hem} L${G.u + 14} ${G.hem + 30} Q0 ${G.hem + 36} ${-G.u - 14} ${G.hem + 30}Z" fill="${alege(['#d99ac2', '#b28fd1', '#8ac0d9'], v)}"/>` })),
  '👷': om('muncitor', 150, (v, o) => barbat(v, o, { palarie: coif, sus: '#7f9cc9', jos: '#4f6493', peste: (G) => `<path d="M${-G.u + 2} ${G.n + 2} L-6 ${G.n + 2} L-4 ${G.hip + 2} L${-G.t} ${G.hip + 2}Z M${G.u - 2} ${G.n + 2} L6 ${G.n + 2} L4 ${G.hip + 2} L${G.t} ${G.hip + 2}Z" fill="#f0a36b"/><path d="M${-G.u + 1} ${G.n + 22} H-5 M5 ${G.n + 22} H${G.u - 1}" stroke="#fff3c4" stroke-width="3"/>` })),
};

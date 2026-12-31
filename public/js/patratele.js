// 🎓 Școala jocurilor lui Kooli: ✏️ Pătrățelele. Drumul comun (lecții, Kooli pe 3 niveluri, familia, insigna) e în
// scoala-tabla.js; aici sunt tabla (puncte și linii, în SVG, cu ținte mari pentru degete), lecțiile și ce spune Kooli.
// Regulile: patratele-reguli.mjs.
import { tablaEcran } from './scoala-tabla.js';
import * as R from './patratele-reguli.mjs';
import { VORBE, LECTII } from './patratele-texte.mjs';
import { cate } from './tabla-texte.mjs';

const CUL = ['#16a34a', '#7c3aed'];
const FOND = ['#bbf7d0', '#ddd6fe'];
const SEMN = ['⭐', '💜'];
export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="6" fill="${FOND[i]}" stroke="${CUL[i]}" stroke-width="4"/><text x="20" y="27" font-size="18" text-anchor="middle">${SEMN[i]}</text></svg>`;
const S = 100;
const M = 34;

/** Tabla, ca markup SVG. o: { n, linii (null/0/1 pe fiecare linie), cutii, lumina, tinte, pericol, sfat, ultima, atinse, poate } */
function tablaSvg(o) {
  const { n } = o;
  const g = R.geo(n);
  const W = 2 * M + n * S;
  const are = (v, x) => (v ? v.includes(x) : false);
  const capete = (l) => {
    if (l < g.H) {
      const r = Math.floor(l / n);
      const c = l % n;
      return [M + c * S, M + r * S, M + (c + 1) * S, M + r * S];
    }
    const k = l - g.H;
    const r = Math.floor(k / (n + 1));
    const c = k % (n + 1);
    return [M + c * S, M + r * S, M + c * S, M + (r + 1) * S];
  };
  let s = `<svg class="pt-svg" viewBox="0 0 ${W} ${W}" role="img" aria-label="tabla de pătrățele">`;
  s += `<rect x="2" y="2" width="${W - 4}" height="${W - 4}" rx="22" fill="#fffdf5" stroke="#bae6fd" stroke-width="4"/>`;
  o.cutii.forEach((x, b) => {
    if (x == null) return;
    const r = Math.floor(b / n);
    const c = b % n;
    s += `<rect x="${M + c * S + 6}" y="${M + r * S + 6}" width="${S - 12}" height="${S - 12}" rx="10" fill="${FOND[x]}"/><text x="${M + c * S + S / 2}" y="${M + r * S + S / 2 + 15}" font-size="42" text-anchor="middle">${SEMN[x]}</text>`;
  });
  for (let l = 0; l < g.L; l++) {
    const [x1, y1, x2, y2] = capete(l);
    const x = o.linii[l];
    if (are(o.lumina, l)) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fde047" stroke-width="26" stroke-linecap="round"/>`;
    if (are(o.sfat, l)) s += `<line class="mr-sfat" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f59e0b" stroke-width="26" stroke-linecap="round"/>`;
    if (x != null) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${CUL[x]}" stroke-width="12" stroke-linecap="round"/>`;
    else if (are(o.tinte, l)) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#22c55e" stroke-width="8" stroke-dasharray="12 10" stroke-linecap="round"/>`;
    else if (are(o.pericol, l)) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fca5a5" stroke-width="6" stroke-dasharray="6 10" stroke-linecap="round"/>`;
    else if (o.poate) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e2e8f0" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>`;
    if (o.ultima === l) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>`;
  }
  for (let r = 0; r <= n; r++) for (let c = 0; c <= n; c++) s += `<circle cx="${M + c * S}" cy="${M + r * S}" r="10" fill="#334155"/>`;
  // țintele de atins, mari (fără să acopere punctele)
  for (let l = 0; l < g.L; l++) {
    if (o.linii[l] != null) continue;
    const [x1, y1, x2, y2] = capete(l);
    s += y1 === y2 ? `<rect data-t="${l}" x="${x1 + 14}" y="${y1 - 30}" width="${S - 28}" height="60" fill="transparent" style="cursor:pointer"/>` : `<rect data-t="${l}" x="${x1 - 30}" y="${y1 + 14}" width="60" height="${S - 28}" fill="transparent" style="cursor:pointer"/>`;
  }
  return `${s}</svg>`;
}
function cutie(onLinie) {
  const el = document.createElement('div');
  el.className = 'pt-tabla';
  if (onLinie) el.addEventListener('click', (e) => {
    const t = e.target.closest?.('[data-t]');
    if (t) onLinie(Number(t.dataset.t));
  });
  return el;
}

function demo(d, { atinge }) {
  const g = R.geo(d.n);
  const linii = Array(g.L).fill(null);
  for (const [l, i] of d.linii || []) linii[l] = i;
  const cutii = d.toate ? d.toate.slice() : Array(d.n * d.n).fill(null);
  if (d.toate) linii.fill(0);
  for (const [b, i] of d.cutii || []) cutii[b] = i;
  const atinse = [];
  const el = cutie(atinge ? (l) => {
    if (atinge(l)) {
      linii[l] = 0;
      atinse.push(l);
      deseneaza();
    }
  } : null);
  const deseneaza = () => (el.innerHTML = tablaSvg({ n: d.n, linii, cutii, lumina: [...(d.lumina || []), ...atinse], poate: !!atinge }));
  deseneaza();
  return el;
}

function tabla(s, ctx) {
  const el = cutie((l) => {
    if (!ctx.poate()) return;
    if (s.linii[l] != null) return;
    ctx.muta({ l });
  });
  const deseneaza = () => {
    const randul = ctx.poate();
    const sf = ctx.sfat();
    const sig = randul && ctx.ajutor ? new Set(R.sigure(s).map((m) => m.l)) : null;
    el.innerHTML = tablaSvg({
      n: s.n, linii: s.linii, cutii: s.cutii, ultima: s.ultima?.l, poate: randul,
      tinte: randul && ctx.ajutor ? R.inchid(s).map((m) => m.l) : [],
      pericol: sig ? R.legale(s).map((m) => m.l).filter((l) => !sig.has(l) && !R.inchid(s).some((m) => m.l === l)) : [],
      sfat: sf ? [sf.l] : [],
    });
  };
  return { el, deseneaza };
}

export const PATRATELE = {
  id: 'patratele', nume: 'Pătrățelele', icon: '✏️', laJoc: 'pătrățele', R, LECTII, semn, tabla, demo,
  nivelText: (id, cu) => ({ gradinita: `tabla de 3 × 3${cu === 'familie' ? '' : '; Kooli joacă ușor'}`, scoala: `tabla de 4 × 4${cu === 'familie' ? '' : '; Kooli nu-ți dă pătrățele'}`, istet: `tabla de 5 × 5${cu === 'familie' ? '' : '; Kooli joacă atent până la capăt'}` }[id]),
  scor: (s, i) => String(R.scor(s, i)),
  start: () => VORBE.start,
  indemn: (s, ctx) => (ctx.ajutor && R.inchid(s).length ? VORBE.inchide : ctx.ajutor && !R.sigure(s).length ? VORBE.trage : ctx.ajutor ? `${VORBE.trage} ${VORBE.atentie}` : VORBE.trage),
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u) return null;
    const k = u.inchise.length;
    if (ctx.familie) return k ? { t: `${ctx.cine(u.i)} a închis ${k === 1 ? 'un pătrățel' : cate(k, 'pătrățel', 'pătrățele')} și mai trage o linie!`, stare: 'fericit' } : null;
    if (u.i === 0) return k ? { t: k > 1 ? VORBE.bravoMulte : VORBE.bravo, stare: 'bravo' } : null;
    return { t: k ? VORBE.amInchis : VORBE.amTras, stare: k ? 'fericit' : null };
  },
  detalii: (s, { nume, familie }) => [familie ? `${nume[0]}: ${R.scor(s, 0)} ⭐ · ${nume[1]}: ${R.scor(s, 1)} 💜` : `Ai închis ${cate(R.scor(s, 0), 'pătrățel', 'pătrățele')} ⭐, Kooli a închis ${R.scor(s, 1)} 💜.`],
};

export function patrateleEcran(c, st, U) {
  tablaEcran(c, st, U, PATRATELE);
}

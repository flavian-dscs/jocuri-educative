// 🎓 Școala jocurilor lui Kooli: ⚫ Cinci la rând. Drumul comun (lecții, Kooli pe 3 niveluri, familia, insigna) e în
// scoala-tabla.js; aici sunt grila (căsuțe-butoane mari, piesele din CSS), lecțiile și ce spune Kooli.
// Regulile: cinci-reguli.mjs.
import { h } from './ui.js';
import { tablaEcran } from './scoala-tabla.js';
import * as R from './cinci-reguli.mjs';
import { VORBE, LECTII } from './cinci-texte.mjs';

export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="${i ? '#1e293b' : '#fffdf5'}" stroke="${i ? '#020617' : '#94a3b8'}" stroke-width="4"/></svg>`;

/** Grila: o: { N, t, lumina, tinte, sfat, ultima, linie, atinge(k) } */
function grilaEl(o) {
  const are = (v, k) => (v ? v.includes(k) : false);
  const el = h('div', { class: `c5-grila n${o.N}`, style: { '--n': o.N } });
  o.t.forEach((x, k) => {
    const cls = ['c5-c'];
    if (are(o.lumina, k) || are(o.linie, k)) cls.push('lum');
    if (are(o.tinte, k)) cls.push('tinta');
    if (are(o.sfat, k)) cls.push('sfat');
    if (o.ultima === k) cls.push('ultima');
    const p = x != null ? h('i', { class: `c5-p p${x}` }) : null;
    el.append(o.atinge ? h('button', { class: cls.join(' '), type: 'button', 'data-t': k, 'aria-label': `rândul ${Math.floor(k / o.N) + 1}, coloana ${(k % o.N) + 1}${x != null ? (x ? ': piesă neagră' : ': piesă albă') : ''}`, onclick: () => o.atinge(k) }, p) : h('span', { class: cls.join(' ') }, p));
  });
  return el;
}

function demo(d, { atinge }) {
  const t = Array(d.N * d.N).fill(null);
  for (const [k, x] of Object.entries(d.piese || {})) t[k] = x;
  const wrap = h('div', { class: 'c5-wrap' });
  const deseneaza = () => wrap.replaceChildren(grilaEl({ N: d.N, t, lumina: d.lumina, atinge: atinge ? (k) => {
    if (t[k] == null && atinge(k)) {
      t[k] = 0;
      deseneaza();
    }
  } : null }));
  deseneaza();
  return wrap;
}

/** Căsuțele unde cel la rând câștigă acum (cinci la rând) sau unde celălalt ar câștiga (de oprit). */
const castiga = (s, i) => R.legale(s).map((m) => m.k).filter((k) => {
  const t = s.t.slice();
  t[k] = i;
  return !!R.rand5(t, s.N, k);
});

function tabla(s, ctx) {
  const wrap = h('div', { class: 'c5-wrap' });
  const deseneaza = () => {
    const randul = ctx.poate();
    const sf = ctx.sfat();
    const tinte = randul && ctx.ajutor ? [...castiga(s, s.rand), ...castiga(s, 1 - s.rand)] : [];
    wrap.replaceChildren(grilaEl({ N: s.N, t: s.t, ultima: s.ultima?.k, linie: s.linie, tinte, sfat: sf ? [sf.k] : [], atinge: randul ? (k) => {
      if (s.t[k] != null) return ctx.spune(VORBE.ocupata, 'ganditor');
      ctx.muta({ k });
    } : null }));
  };
  return { el: wrap, deseneaza };
}

export const CINCI = {
  id: 'cinci', nume: 'Cinci la rând', icon: '⚫', laJoc: 'Cinci la rând', R, LECTII, semn, tabla, demo,
  familieNiveluri: ['gradinita', 'scoala'],
  nivelText: (id, cu) => ({ gradinita: `tabla de 7 × 7${cu === 'familie' ? '' : '; Kooli joacă ușor'}`, scoala: `tabla de 9 × 9${cu === 'familie' ? '' : '; Kooli e atent'}`, istet: `tabla de 9 × 9${cu === 'familie' ? '' : '; Kooli caută două rânduri deodată'}` }[id]),
  start: () => VORBE.start,
  indemn: (s, ctx) => {
    if (!ctx.ajutor) return VORBE.pune;
    if (castiga(s, s.rand).length) return VORBE.castigi;
    if (castiga(s, 1 - s.rand).length) return ctx.familie ? VORBE.opresteFamilie : VORBE.opreste;
    return VORBE.pune;
  },
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u || ctx.familie || u.i === 0) return null;
    // a oprit Kooli un rând de-al copilului?
    const t = s.t.slice();
    t[u.k] = 0;
    return { t: R.rand5(t, s.N, u.k) ? VORBE.amOprit : VORBE.amPus };
  },
  detalii: (s, { nume, familie }) => (s.castigator == null ? ['Tabla s-a umplut și nimeni n-a făcut cinci la rând.'] : [familie ? `${nume[s.castigator]} a făcut cinci la rând!` : s.castigator === 0 ? 'Ai făcut cinci la rând! ✅' : 'Kooli a făcut cinci la rând.']),
};

export function cinciEcran(c, st, U) {
  tablaEcran(c, st, U, CINCI);
}

// 🎓 Școala jocurilor lui Kooli: 🔴 Damele. Drumul comun (lecții, Kooli pe 3 niveluri, familia, insigna) e în
// scoala-tabla.js; aici sunt tabla de 8 × 8 (căsuțe-butoane, piesele desenate din CSS), lecțiile și ce spune Kooli.
// Regulile (8 × 8, săritura obligatorie, în lanț, dama merge câte o căsuță în toate diagonalele): dame-reguli.mjs.
import { h } from './ui.js';
import { tablaEcran } from './scoala-tabla.js';
import * as R from './dame-reguli.mjs';
import { VORBE, LECTII } from './dame-texte.mjs';

export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="${i ? '#334155' : '#fffdf5'}" stroke="${i ? '#0f172a' : '#94a3b8'}" stroke-width="4"/><circle cx="20" cy="20" r="8" fill="none" stroke="${i ? '#64748b' : '#cbd5e1'}" stroke-width="3"/></svg>`;

/** Tabla: o: { t (64), lumina, tinte, ales, drum, sfat, ultima, luate, atinge(k) } */
function tablaEl(o) {
  const are = (v, k) => (v ? v.includes(k) : false);
  const el = h('div', { class: 'dm8-tabla' });
  for (let k = 0; k < 64; k++) {
    const r = Math.floor(k / 8);
    const c = k % 8;
    if (!R.neagra(r, c)) {
      el.append(h('span', { class: 'dm8-c alba' }));
      continue;
    }
    const x = o.t[k];
    const cls = ['dm8-c', 'neagra'];
    if (are(o.lumina, k)) cls.push('lum');
    if (o.ales === k) cls.push('ales');
    if (are(o.drum, k)) cls.push('drum');
    if (are(o.sfat, k)) cls.push('sfat');
    if (are(o.ultima, k)) cls.push('ultima');
    if (are(o.luate, k)) cls.push('luata');
    const piesa = x != null ? h('i', { class: `dm8-p p${R.alCui(x)}${R.eDama(x) ? ' dama' : ''}` }, R.eDama(x) ? '👑' : '') : null;
    const tinta = are(o.tinte, k) ? h('b', { class: 'dm8-tinta' }) : null;
    el.append(o.atinge ? h('button', { class: cls.join(' '), type: 'button', 'data-t': k, 'aria-label': `rândul ${8 - r}, coloana ${c + 1}${x != null ? (R.alCui(x) ? ': piesă neagră' : ': piesă albă') : ''}`, onclick: () => o.atinge(k) }, piesa, tinta) : h('span', { class: cls.join(' ') }, piesa, tinta));
  }
  return el;
}

function demo(d, { atinge }) {
  const t = Array(64).fill(null);
  for (const [k, x] of Object.entries(d.piese || {})) t[k] = x;
  const wrap = h('div', { class: 'dm8-wrap' });
  const atinse = [];
  const deseneaza = () => wrap.replaceChildren(tablaEl({ t, lumina: [...(d.lumina || []), ...(d.toateNegre ? [...Array(64).keys()].filter((k) => R.neagra(Math.floor(k / 8), k % 8)) : []), ...atinse], tinte: d.tinte, drum: d.drum,
    atinge: atinge ? (k) => {
      if (atinge(k)) {
        atinse.push(k);
        deseneaza();
      }
    } : null }));
  deseneaza();
  return wrap;
}

function tabla(s, ctx) {
  const wrap = h('div', { class: 'dm8-wrap' });
  let drum = []; // căsuțele alese până acum (piesa, apoi aterizările)
  const potrivite = () => R.legale(s).filter((m) => drum.every((v, k) => m.p[k] === v));
  const deseneaza = () => {
    const randul = ctx.poate();
    const u = s.ultima;
    const o = { t: s.t, ultima: u ? [u.p[0], u.p[u.p.length - 1]] : [] };
    if (randul) {
      const opt = R.legale(s);
      if (!drum.length) {
        if (ctx.ajutor || R.trebuieSaSara(s)) o.lumina = [...new Set(opt.map((m) => m.p[0]))];
      } else {
        o.ales = drum[0];
        o.drum = drum.slice(1);
        o.tinte = [...new Set(potrivite().map((m) => m.p[drum.length]).filter((v) => v != null))];
      }
      const sf = ctx.sfat();
      if (sf) o.sfat = sf.p;
      o.atinge = atinge;
    }
    wrap.replaceChildren(tablaEl(o));
  };
  const atinge = (k) => {
    if (!ctx.poate()) return;
    const opt = R.legale(s);
    // o piesă de-a ta: o alegi (din nou)
    if (R.alCui(s.t[k]) === s.rand && (drum.length <= 1)) {
      if (!opt.some((m) => m.p[0] === k)) {
        drum = [];
        deseneaza();
        return ctx.spune(R.trebuieSaSara(s) ? (ctx.familie ? VORBE.trebuieSariFamilie : VORBE.trebuieSari) : VORBE.nuPoate, 'ganditor');
      }
      drum = [k];
      return deseneaza();
    }
    if (!drum.length) return ctx.spune(VORBE.alege, 'ganditor');
    const urm = potrivite().filter((m) => m.p[drum.length] === k);
    if (!urm.length) return;
    drum = [...drum, k];
    const gata = urm.find((m) => m.p.length === drum.length);
    if (gata) {
      drum = [];
      return ctx.muta({ p: gata.p });
    }
    deseneaza();
    ctx.spune(VORBE.maiSari, 'curios');
  };
  return { el: wrap, deseneaza };
}

export const DAME = {
  id: 'dame', nume: 'Damele', icon: '🔴', laJoc: 'dame', R, LECTII, semn, tabla, demo,
  familieNiveluri: ['scoala'],
  nivelText: (id, cu) => (cu === 'familie' ? 'tabla de 8 × 8, săritura obligatorie' : { gradinita: 'Kooli mută la întâmplare', scoala: 'Kooli se gândește 2 mutări înainte', istet: 'Kooli se gândește 4 mutări înainte' }[id]),
  scor: (s, i) => String(s.t.filter((x) => R.alCui(x) === i).length),
  start: () => VORBE.start,
  indemn: (s, ctx) => (R.trebuieSaSara(s) ? (ctx.familie ? VORBE.trebuieSariFamilie : VORBE.trebuieSari) : VORBE.alege),
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u) return null;
    const k = u.luate.length;
    if (ctx.familie) {
      const p = [];
      if (k) p.push(`${ctx.cine(u.i)} a luat ${k === 1 ? 'o piesă' : `${k} piese`}!`);
      if (u.dama) p.push(`${ctx.cine(u.i)} are o damă! 👑`);
      return p.length ? { t: p.join(' '), stare: 'fericit' } : null;
    }
    if (u.i === 0) {
      const p = [];
      if (k) p.push(k > 1 ? VORBE.bravoMulte : VORBE.bravoLuat);
      if (u.dama) p.push(VORBE.bravoDama);
      return p.length ? { t: p.join(' '), stare: 'bravo' } : null;
    }
    return { t: [k ? VORBE.amLuat : VORBE.amMutat, u.dama ? VORBE.amDama : ''].filter(Boolean).join(' '), stare: k ? 'fericit' : null };
  },
  detalii: (s, { nume, familie }) => [familie ? `${nume[0]} a luat ${s.luate[0]} piese, ${nume[1]} a luat ${s.luate[1]}.` : `Ai luat ${s.luate[0]} ${s.luate[0] === 1 ? 'piesă' : 'piese'}, Kooli a luat ${s.luate[1]}.`],
};

export function dameEcran(c, st, U) {
  tablaEcran(c, st, U, DAME);
}

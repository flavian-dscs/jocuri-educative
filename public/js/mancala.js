// 🎓 Școala jocurilor lui Kooli: 🌰 Mancala. Drumul comun (lecții, Kooli pe 3 niveluri, familia, insigna) e în
// scoala-tabla.js; aici sunt tabla (gropile cu semințe desenate), lecțiile și ce spune Kooli. Regulile: mancala-reguli.mjs.
// Pe telefon, tabla stă în picioare: gropile copilului în stânga (de sus în jos), casa lui jos; gropile celuilalt în
// dreapta (de jos în sus), casa lui sus. Așa se vede sensul în care se împart semințele.
import { h } from './ui.js';
import { tablaEcran } from './scoala-tabla.js';
import * as R from './mancala-reguli.mjs';
import { VORBE, LECTII } from './mancala-texte.mjs';
import { cate } from './tabla-texte.mjs';

const CUL = ['#a16207', '#65a30d', '#b45309', '#15803d', '#ca8a04', '#7c2d12'];
export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="17" ry="13" fill="${i ? '#ede9fe' : '#dcfce7'}" stroke="${i ? '#7c3aed' : '#16a34a'}" stroke-width="4"/><circle cx="15" cy="20" r="4" fill="#a16207"/><circle cx="25" cy="18" r="4" fill="#65a30d"/></svg>`;

/** Semințele dintr-o groapă, desenate (până la 24; peste, doar numărul). */
const seminte = (n, mare = false) => h('span', { class: `mc-seminte${mare ? ' mare' : ''}` }, ...Array.from({ length: Math.min(n, 24) }, (_, k) => h('i', { style: { background: CUL[(k * 7 + n) % CUL.length] } })));

/** Tabla: o: { n, g, lumina, nou, de, ascunde (fără numere în gropi), sens, ales, tinte, sfat, atinge(x) } */
function tablaEl(o) {
  const { n, g } = o;
  const are = (v, x) => (v ? v.includes(x) : false);
  const gr = (x) => {
    const cls = `mc-groapa ${x < n ? 'a0' : 'a1'}${are(o.lumina, x) ? ' lum' : ''}${are(o.nou, x) ? ' nou' : ''}${o.de === x ? ' de' : ''}${are(o.tinte, x) ? ' tinta' : ''}${are(o.sfat, x) ? ' sfat' : ''}`;
    const continut = [seminte(g[x]), o.ascunde ? null : h('b', { class: 'mc-nr' }, String(g[x]))];
    return o.atinge ? h('button', { class: cls, type: 'button', 'data-t': x, 'aria-label': `groapa cu ${g[x]} ${g[x] === 1 ? 'sămânță' : 'semințe'}`, onclick: () => o.atinge(x) }, ...continut) : h('span', { class: cls }, ...continut);
  };
  const casa = (x, cine) => h('div', { class: `mc-casa ${cine}${are(o.lumina, x) ? ' lum' : ''}${are(o.nou, x) ? ' nou' : ''}` }, h('small', {}, cine === 'a0' ? (o.nume?.[0] ? `🏠 Casa: ${o.nume[0]}` : '🏠 Casa ta') : (o.nume?.[1] ? `🏠 Casa: ${o.nume[1]}` : '🏠 Casa mea')), seminte(g[x], true), h('b', { class: 'mc-nr' }, String(g[x])));
  const randuri = Array.from({ length: n }, (_, r) => h('div', { class: 'mc-rand' }, gr(r), o.sens ? h('span', { class: 'mc-sens' }, r < n - 1 ? '⬇️' : '↘️', '⬆️') : null, gr(2 * n - r)));
  return h('div', { class: `mc-tabla n${n}` }, casa(2 * n + 1, 'a1'), h('div', { class: 'mc-gropi' }, ...randuri), casa(n, 'a0'));
}

function demo(d, { atinge }) {
  const wrap = h('div', { class: 'mc-wrap' });
  const atinse = [];
  const deseneaza = () => rc(tablaEl({ ...d, lumina: [...(d.lumina || []), ...atinse], atinge: atinge ? (x) => {
    if (atinge(x)) {
      atinse.push(x);
      deseneaza();
    }
  } : null }));
  const rc = (el) => wrap.replaceChildren(el);
  deseneaza();
  return wrap;
}

function tabla(s, ctx) {
  const el = h('div', { class: 'mc-wrap' });
  const N = R.NIVELURI[s.nivel];
  const numara = N.numara && !ctx.familie;
  const deseneaza = () => {
    const randul = ctx.poate();
    const u = s.ultima;
    // ajutorul: gropile din care mai joci o dată sau iei semințe
    const tinte = randul && ctx.ajutor ? R.legale(s).filter((m) => {
      const s2 = R.copie(s);
      R.muta(s2, m, true);
      return s2.ultima.iar || s2.ultima.luate;
    }).map((m) => R.groapa(s, s.rand, m.g)) : [];
    const sf = ctx.sfat();
    el.replaceChildren(tablaEl({
      n: s.n, g: s.g, nume: ctx.familie ? ctx.nume : null, ascunde: N.numara, tinte,
      nou: u ? [...u.pe.slice(-12), ...(u.luate ? [R.casa(s, u.i)] : [])] : [], de: u?.de,
      sfat: sf ? [R.groapa(s, s.rand, sf.g)] : [],
      atinge: (x) => atinge(x),
    }));
  };
  const atinge = (x) => {
    if (!ctx.poate()) return;
    const i = s.rand;
    const mine = i === 0 ? x < s.n : x > s.n && x < 2 * s.n + 1;
    if (!mine) return ctx.spune(ctx.familie ? VORBE.alege : VORBE.aLui, 'ganditor');
    if (!s.g[x]) return ctx.spune(VORBE.goala, 'ganditor');
    const k = i === 0 ? x : x - s.n - 1;
    if (!numara) return ctx.muta({ g: k });
    // la grădiniță: copilul numără semințele din groapă înainte să le împartă
    const v = s.g[x];
    const variante = [...new Set([v - 1, v, v + 1, v + 2].filter((y) => y > 0))].slice(0, 3).sort((a, b) => a - b);
    ctx.spune(VORBE.numara, 'curios');
    ctx.deschide(h('h3', {}, VORBE.numara), h('div', { class: 'mc-numara' }, seminte(v, true)),
      h('div', { class: 'dm-variante' }, ...variante.map((r) => h('button', { class: 'f-btn dm-nr', type: 'button', onclick: () => {
        ctx.inchide();
        ctx.muta({ g: k, r });
      } }, String(r)))),
      h('button', { class: 'f-btn alb mic', type: 'button', onclick: () => ctx.inchide() }, 'Altă groapă'));
  };
  return { el, deseneaza };
}

export const MANCALA = {
  id: 'mancala', nume: 'Mancala', icon: '🌰', laJoc: 'mancala', R, LECTII, semn, tabla, demo,
  baniText: 'Cu Kooli primești bănuți când câștigi și, la grădiniță, când numeri bine semințele.',
  familieNiveluri: ['gradinita', 'scoala'],
  nivelText: (id, cu) => (cu === 'familie' ? { gradinita: '3 gropi cu câte 3 semințe', scoala: '6 gropi cu câte 4 semințe' }[id] : ({ gradinita: '3 gropi cu câte 3 semințe; numeri semințele, Kooli joacă ușor', scoala: '6 gropi cu câte 4 semințe; Kooli se uită la mutarea lui', istet: '6 gropi cu câte 4 semințe; Kooli se gândește 5 mutări înainte' }[id])),
  scor: (s, i) => `🏠 ${s.g[R.casa(s, i)]}`,
  start: (s, ctx) => (R.NIVELURI[s.nivel].numara && !ctx.familie ? VORBE.startNumara : VORBE.start),
  indemn: (s, ctx) => (R.NIVELURI[s.nivel].numara && !ctx.familie ? VORBE.alegeNumara : VORBE.alege),
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u) return null;
    if (ctx.familie) {
      if (u.iar) return { t: `${ctx.cine(u.i)} a ajuns în casă și mai joacă o dată!` };
      if (u.luate) return { t: `${ctx.cine(u.i)} a luat ${cate(u.luate, 'sămânță', 'semințe')}!`, stare: 'fericit' };
      return null;
    }
    if (u.i === 0) {
      const parti = [];
      if (u.bun === true) parti.push(VORBE.numaraBine);
      if (u.bun === false) parti.push(VORBE.numaraRau);
      if (u.iar) parti.push(VORBE.iarTu);
      if (u.luate) parti.push(VORBE.luateTu);
      return parti.length ? { t: parti.join(' '), stare: u.bun === false ? 'ganditor' : 'bravo' } : null;
    }
    return { t: u.iar ? VORBE.iarEu : u.luate ? VORBE.luateEu : VORBE.amImpartit, stare: u.luate ? 'fericit' : null };
  },
  sfatText: () => null,
  detalii: (s, { nume, familie }) => {
    const a = s.g[R.casa(s, 0)];
    const b = s.g[R.casa(s, 1)];
    return [familie ? `${nume[0]}: ${cate(a, 'sămânță', 'semințe')} · ${nume[1]}: ${cate(b, 'sămânță', 'semințe')}.` : `Ai strâns ${cate(a, 'sămânță', 'semințe')} în casă, Kooli a strâns ${b}.`];
  },
};

export function mancalaEcran(c, st, U) {
  tablaEcran(c, st, U, MANCALA);
}

// 🎓 Școala jocurilor lui Kooli: 🃏 Perechi (jocul de memorie). Drumul comun (lecții, Kooli pe 3 niveluri, familia,
// insigna) e în scoala-tabla.js; aici sunt cărțile (butoane mari, desenele sunt emoji), lecțiile și ce spune Kooli.
// Regulile: perechi-reguli.mjs. Ultimele două cărți întoarse rămân la vedere până întoarce cineva altă carte.
import { h } from './ui.js';
import { tablaEcran } from './scoala-tabla.js';
import * as R from './perechi-reguli.mjs';
import { VORBE, LECTII } from './perechi-texte.mjs';

export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="8" y="4" width="24" height="32" rx="5" fill="${i ? '#ede9fe' : '#dcfce7'}" stroke="${i ? '#7c3aed' : '#16a34a'}" stroke-width="4"/></svg>`;

/** Cărțile: o: { coloane, carti, fata(k), luate, lumina, sfat, nou, atinge(k) } */
function cartiEl(o) {
  const are = (v, k) => (v ? v.includes(k) : false);
  const el = h('div', { class: 'pr-carti', style: { '--col': o.coloane } });
  o.carti.forEach((d, k) => {
    const luata = o.luate?.[k];
    const sus = luata != null || o.fata(k);
    const cls = ['pr-carte', sus ? 'sus' : 'jos'];
    if (luata != null) cls.push(`a${luata}`);
    if (are(o.lumina, k)) cls.push('lum');
    if (are(o.sfat, k)) cls.push('sfat');
    if (are(o.nou, k)) cls.push('nou');
    const fata = sus ? h('span', { class: 'pr-desen' }, d) : h('span', { class: 'pr-spate' });
    el.append(o.atinge && luata == null ? h('button', { class: cls.join(' '), type: 'button', 'data-t': k, 'aria-label': sus ? R.NUME_DESEN[d] || 'carte' : 'carte cu fața în jos', onclick: () => o.atinge(k) }, fata) : h('span', { class: cls.join(' ') }, fata));
  });
  return el;
}

function demo(d, { atinge }) {
  const wrap = h('div', { class: 'pr-wrap' });
  const fata = new Set(d.fata || []);
  const luate = Array(d.carti.length).fill(null);
  for (const [k, i] of d.luate || []) luate[k] = i;
  const deseneaza = () => wrap.replaceChildren(cartiEl({ coloane: d.coloane, carti: d.carti, fata: (k) => fata.has(k), luate, lumina: d.lumina, atinge: atinge ? (k) => {
    if (atinge(k)) {
      fata.add(k);
      deseneaza();
    }
  } : null }));
  deseneaza();
  return wrap;
}

function tabla(s, ctx) {
  const wrap = h('div', { class: 'pr-wrap' });
  const N = R.NIVELURI[s.nivel];
  let prima = null;
  let ascunsLa = -1; // mutarea după care ultimele două cărți nu se mai arată (cineva a întors altă carte)
  const deseneaza = () => {
    const randul = ctx.poate();
    const u = s.ultima;
    const arataUltima = u && ascunsLa !== s.mutari;
    const sf = ctx.sfat();
    wrap.replaceChildren(cartiEl({
      coloane: N.coloane, carti: s.carti, luate: s.luate,
      fata: (k) => k === prima || (arataUltima && (k === u.a || k === u.b)),
      nou: arataUltima && u.i === 1 && !ctx.familie ? [u.a, u.b] : [],
      sfat: sf && randul ? [sf.a, sf.b] : [],
      atinge: randul ? atinge : null,
    }));
  };
  const atinge = (k) => {
    if (!ctx.poate()) return;
    if (s.luate[k] != null) return ctx.spune(VORBE.luata, 'ganditor');
    if (prima == null) {
      prima = k;
      ascunsLa = s.mutari;
      deseneaza();
      return;
    }
    if (k === prima) return;
    const m = { a: Math.min(prima, k), b: Math.max(prima, k) };
    prima = null;
    ctx.muta(m);
  };
  return { el: wrap, deseneaza };
}

export const PERECHI = {
  id: 'perechi', nume: 'Perechi', icon: '🃏', laJoc: 'Perechi', R, LECTII, semn, tabla, demo,
  pauzaKooli: 1700,
  faraSfat: VORBE.faraSfat,
  nivelText: (id, cu) => ({ gradinita: `6 perechi${cu === 'familie' ? '' : '; Kooli uită des'}`, scoala: `8 perechi${cu === 'familie' ? '' : '; Kooli ține minte multe'}`, istet: `10 perechi${cu === 'familie' ? '' : '; Kooli ține minte aproape tot'}` }[id]),
  familieText: 'Toți văd cărțile întoarse, așa că fiți atenți amândoi!',
  scor: (s, i) => String(R.perechi(s, i)),
  start: () => VORBE.start,
  indemn: () => VORBE.intoarce,
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u) return null;
    const desen = s.carti[u.a];
    if (ctx.familie) return u.pereche ? { t: `${ctx.cine(u.i)} a găsit o pereche: ${desen}!`, stare: 'fericit' } : { t: VORBE.diferite };
    if (u.i === 0) return u.pereche ? { t: VORBE.bravo, stare: 'bravo' } : { t: VORBE.diferite, stare: 'ganditor' };
    return u.pereche ? { t: VORBE.amGasit, stare: 'fericit' } : { t: VORBE.nuAmGasit };
  },
  detalii: (s, { nume, familie }) => [familie ? `${nume[0]}: ${R.perechi(s, 0)} perechi · ${nume[1]}: ${R.perechi(s, 1)} perechi.` : `Ai găsit ${R.perechi(s, 0)} ${R.perechi(s, 0) === 1 ? 'pereche' : 'perechi'}, Kooli a găsit ${R.perechi(s, 1)}.`],
};

export function perechiEcran(c, st, U) {
  tablaEcran(c, st, U, PERECHI);
}

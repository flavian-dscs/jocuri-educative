// 🎓 Școala jocurilor lui Kooli: ⚪ Moara (țintarul). Drumul comun (lecții, Kooli pe 3 niveluri, familia, insigna)
// e în scoala-tabla.js; aici sunt doar tabla (desenată în SVG), lecțiile și ce spune Kooli. Regulile: moara-reguli.mjs.
import { tablaEcran } from './scoala-tabla.js';
import * as R from './moara-reguli.mjs';
import { VORBE, LECTII } from './moara-texte.mjs';

const P = (k) => R.LOC[k].map((v) => 50 + v * 100);
const LINII = [[0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23], [0, 21], [3, 18], [6, 15], [1, 7], [16, 22], [8, 17], [5, 20], [2, 23]];
const PIESA = ['#fffdf5', '#334155'];
const MARGINE = ['#334155', '#0f172a'];
export const semn = (i) => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="${PIESA[i]}" stroke="${MARGINE[i]}" stroke-width="4"/></svg>`;

/** Tabla, ca markup SVG. o: tabla (24 × null/0/1), lumina, tinte (punctele unde se poate merge), scos (piese de scos),
 *  ales (piesa aleasă), sfat (punctele sfatului), mori (indicii morilor de arătat), sageata [de, la], atins (puncte de atins). */
function tablaSvg(o) {
  const t = o.tabla;
  const has = (v, k) => (v ? v.includes(k) : false);
  let s = '<svg class="mr-svg" viewBox="0 0 700 700" role="img" aria-label="tabla de moară">';
  s += '<rect x="6" y="6" width="688" height="688" rx="40" fill="#fde7c2" stroke="#b45309" stroke-width="8"/>';
  s += LINII.map(([a, b]) => `<line x1="${P(a)[0]}" y1="${P(a)[1]}" x2="${P(b)[0]}" y2="${P(b)[1]}" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>`).join('');
  for (const mi of o.mori || []) {
    const m = R.MORI[mi];
    s += `<line x1="${P(m[0])[0]}" y1="${P(m[0])[1]}" x2="${P(m[2])[0]}" y2="${P(m[2])[1]}" stroke="#16a34a" stroke-width="30" stroke-linecap="round" opacity=".45"/>`;
  }
  if (o.sageata) {
    const [a, b] = o.sageata.map(P);
    s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2563eb" stroke-width="12" stroke-dasharray="20 14" stroke-linecap="round"/>`;
    s += `<circle cx="${b[0]}" cy="${b[1]}" r="30" fill="none" stroke="#2563eb" stroke-width="8"/>`;
  }
  for (let k = 0; k < 24; k++) {
    const [x, y] = P(k);
    const v = t[k];
    if (has(o.lumina, k)) s += `<circle cx="${x}" cy="${y}" r="44" fill="#fde047" opacity=".75"/>`;
    if (has(o.sfat, k)) s += `<circle class="mr-sfat" cx="${x}" cy="${y}" r="47" fill="none" stroke="#f59e0b" stroke-width="10"/>`;
    if (v == null) s += `<circle cx="${x}" cy="${y}" r="13" fill="#92400e"/>`;
    else s += `<circle cx="${x}" cy="${y}" r="36" fill="${PIESA[v]}" stroke="${MARGINE[v]}" stroke-width="7"/>${v === 0 ? `<circle cx="${x - 10}" cy="${y - 10}" r="9" fill="#fff"/>` : `<circle cx="${x - 10}" cy="${y - 10}" r="8" fill="#64748b"/>`}`;
    if (has(o.ultima, k)) s += `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#7c3aed" stroke-width="5" stroke-dasharray="8 7"/>`;
    if (o.ales === k) s += `<circle cx="${x}" cy="${y}" r="45" fill="none" stroke="#16a34a" stroke-width="10"/>`;
    if (has(o.tinte, k)) s += `<circle cx="${x}" cy="${y}" r="22" fill="#22c55e" stroke="#fff" stroke-width="5"/>`;
    if (has(o.scos, k)) s += `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#dc2626" stroke-width="9" stroke-dasharray="14 9"/>`;
    if (has(o.atins, k)) s += `<text x="${x}" y="${y + 14}" font-size="40" text-anchor="middle">✅</text>`;
    // ținta de atins: mare, pentru degete mici
    s += `<circle data-p="${k}" cx="${x}" cy="${y}" r="49" fill="transparent" style="cursor:pointer"/>`;
  }
  return `${s}</svg>`;
}
const tablaDin = (piese) => {
  const t = Array(24).fill(null);
  for (const i of [0, 1]) for (const k of piese?.[i] || []) t[k] = i;
  return t;
};
function cutie(markup, onPunct) {
  const el = document.createElement('div');
  el.className = 'mr-tabla';
  el.innerHTML = markup;
  if (onPunct) {
    el.addEventListener('click', (e) => {
      const p = e.target.closest?.('[data-p]');
      if (p) onPunct(Number(p.dataset.p));
    });
  }
  return el;
}

/** Tabla din lecții. */
function demo(d, { atinge }) {
  const atins = [];
  const deseneaza = () => {
    el.innerHTML = tablaSvg({ tabla: tablaDin(d.piese), lumina: d.lumina, mori: d.mori, sageata: d.sageata, atins });
    if (d.mana) el.append(mana(9, 9));
  };
  const el = cutie('', atinge ? (k) => {
    if (atinge(k)) {
      atins.push(k);
      deseneaza();
    }
  } : null);
  deseneaza();
  return el;
}
const mana = (a, b) => {
  const r = document.createElement('div');
  r.className = 'mr-mana';
  r.innerHTML = [0, 1].map((i) => `<span>${semn(i).repeat(i ? b : a)}</span>`).join('');
  return r;
};

/** Tabla partidei: alegi piesa, apoi punctul; când faci o moară, alegi piesa de scos. */
function tabla(s, ctx) {
  let ales = null; // piesa aleasă (la mutare)
  let deScos = null; // mutarea care face moară, până alegi piesa de scos
  const el = cutie('', (k) => atinge(k));
  const deseneaza = () => {
    const randul = ctx.poate();
    const o = { tabla: s.tabla, ales, ultima: s.ultima ? [s.ultima.la] : [] };
    if (randul) {
      const f = R.faza(s);
      if (deScos) o.scos = R.deScos(dupa(s.tabla, deScos, s.rand), 1 - s.rand);
      else if (f === 'pune') o.tinte = ctx.ajutor ? s.tabla.map((x, k) => (x == null ? k : -1)).filter((k) => k >= 0 && R.eMoara(s, { t: 'pune', la: k })) : [];
      else if (ales != null) o.tinte = R.destinatii(s, ales);
      else o.lumina = s.tabla.map((x, k) => (x === s.rand && R.destinatii(s, k).length ? k : -1)).filter((k) => k >= 0);
      const sf = ctx.sfat();
      if (sf) o.sfat = [sf.de, sf.la, sf.scoate].filter((x) => x != null);
    }
    el.innerHTML = tablaSvg(o);
  };
  const dupa = (t, m, i) => {
    const x = t.slice();
    if (m.t === 'muta') x[m.de] = null;
    x[m.la] = i;
    return x;
  };
  const trimite = (m) => {
    if (R.eMoara(s, m)) {
      deScos = m;
      ales = null;
      deseneaza();
      return ctx.spune(ctx.familie ? VORBE.moaraTaFamilie : VORBE.moaraTa, 'bravo');
    }
    ales = null;
    ctx.muta(m);
  };
  const atinge = (k) => {
    if (!ctx.poate()) return;
    if (deScos) {
      const t = dupa(s.tabla, deScos, s.rand);
      if (t[k] !== 1 - s.rand) return;
      if (!R.deScos(t, 1 - s.rand).includes(k)) return ctx.spune(VORBE.nuPoateScoate, 'ganditor');
      const m = { ...deScos, scoate: k };
      deScos = null;
      return ctx.muta(m);
    }
    const f = R.faza(s);
    if (f === 'pune') {
      if (s.tabla[k] != null) return ctx.spune(VORBE.pune, 'ganditor');
      return trimite({ t: 'pune', la: k });
    }
    if (s.tabla[k] === s.rand) {
      ales = R.destinatii(s, k).length ? k : null;
      if (ales == null) ctx.spune(VORBE.alegePiesa, 'ganditor');
      return deseneaza();
    }
    if (ales != null && s.tabla[k] == null && R.destinatii(s, ales).includes(k)) return trimite({ t: 'muta', de: ales, la: k });
    if (ales == null) ctx.spune(VORBE.alegePiesa, 'ganditor');
  };
  return { el, deseneaza };
}

/** Amenințarea: celălalt are două piese în linie și al treilea punct e liber. */
const ameninta = (s) => R.MORI.some((m) => m.filter((x) => s.tabla[x] === 1 - s.rand).length === 2 && m.some((x) => s.tabla[x] == null));

export const MOARA = {
  id: 'moara', nume: 'Moara', icon: '⚪', laJoc: 'moară', R, LECTII, semn, tabla, demo,
  nivelText: (id, cu) => (cu === 'familie' ? 'tabla cu 24 de puncte, câte 9 piese' : { gradinita: 'Kooli joacă ușor', scoala: 'Kooli e atent la mori', istet: 'Kooli se gândește 3 mutări înainte' }[id]),
  familieNiveluri: ['scoala'],
  scor: (s, i) => (s.inMana[i] ? `🖐️ ${s.inMana[i]}` : String(R.peTabla(s, i))),
  start: () => VORBE.start,
  indemn: (s, ctx) => {
    const f = R.faza(s);
    const baza = f === 'pune' ? VORBE.pune : f === 'sare' ? VORBE.sare : VORBE.muta;
    if (ctx.ajutor && ameninta(s)) return `${ctx.familie ? VORBE.atentieFamilie : VORBE.atentie} ${baza}`;
    return baza;
  },
  descrie: (s, ctx) => {
    const u = s.ultima;
    if (!u) return null;
    if (ctx.familie) return u.scoate != null ? { t: `${ctx.cine(u.i)} a făcut o moară și a scos o piesă!`, stare: 'bravo' } : null;
    if (u.i === 0) return u.scoate != null ? { t: VORBE.bravoMoara, stare: 'bravo' } : null;
    if (u.scoate != null) return { t: VORBE.moaraMea, stare: 'fericit' };
    return { t: u.t === 'pune' ? VORBE.amPus : R.VECINI[u.de].includes(u.la) ? VORBE.amMutat : VORBE.amSarit };
  },
  detalii: (s, { nume, familie }) => [familie ? `${nume[0]} a scos ${s.scoase[0]} ${s.scoase[0] === 1 ? 'piesă' : 'piese'}, ${nume[1]} a scos ${s.scoase[1]}.` : `Ai scos ${s.scoase[0]} ${s.scoase[0] === 1 ? 'piesă' : 'piese'}, Kooli a scos ${s.scoase[1]}.`],
};

export function moaraEcran(c, st, U) {
  tablaEcran(c, st, U, MOARA);
}

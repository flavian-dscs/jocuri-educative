// ♟️ Școala de șah a lui Kooli: Pioni predă, Kooli învață alături de copil (și mai greșește, ca să-l corecteze
// copilul). Ecranele: Școala (treptele, centurile), lecția (pașii lui Pioni și sarcinile pe tablă), Războiul
// pionilor cu Kooli și colecția de table și piese. Regulile și lecțiile sunt în sah-reguli.mjs și sah-scoala.mjs
// (aceleași pe server, care verifică răspunsurile și dă steluțele, bănuții și centurile).
import { h } from './ui.js';
import { imgMascota } from './mascote.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import { personajKooli } from './kooli.js';
import * as R from './sah-reguli.mjs';
import * as S from './sah-scoala.mjs';

let U = null; // uneltele din familie.js: pagina, api, acasa, confetti, cronometruJoc, gataPeAzi
let colectie = { tabla: 'clasica', piese: 'clasic' };

function incarcaCss() {
  if (document.querySelector('link[href="/css/sah.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/sah.css' }));
}

// ---------------------------------------------------------------- piesele (desenate de noi)
const BAZA = 'M9 37.5h27a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2z';
const CORP_REGAL = 'M12.5 28H32.5V31H12.5Z M14 31H31L32.5 37.5H12.5Z';
const FORME = {
  P: { p: ['M16.5 18.5h12l-1.5 3.5h-9z', 'M18 22h9c0 6 2.5 10.5 6 15.5H12c3.5-5 6-9.5 6-15.5z'], c: [[22.5, 12, 5.5]] },
  R: { p: ['M11 8H16V11.5H20V8H25V11.5H29V8H34V16H11Z', 'M14 16H31L30 33H15Z', 'M11.5 33H33.5V37.5H11.5Z'] },
  B: { p: ['M22.5 9.5C16 14 14.5 20 16.5 25H28.5C30.5 20 29 14 22.5 9.5Z', 'M15.5 25H29.5V28.5H15.5Z', 'M17 28.5H28L30.5 37.5H14.5Z'], c: [[22.5, 7, 2.5]], d: ['M25.5 13.5L21 19'] },
  N: { p: ['M13.5 37.5C13.5 30 16.5 26 20 23C16.5 23.5 12.5 24.5 10 22.5C8.5 21.2 9 18.8 10.8 17.6L17 13.2C18 10 20 7.4 22 6.2L23.2 8.8C25.5 8.3 28.2 8.8 30.2 10C34.2 12.6 35.6 18 35.1 24C34.8 29 33.3 33 32.3 37.5Z'], d: ['M27.5 10.8C30.6 14 32 20 31.4 26.5'], o: [[21, 13.2, 1.4], [11.8, 19.8, 0.8]] },
  Q: { p: ['M12.5 28L9 13L14.5 20.5L15.5 10L19.8 19L22.5 7.5L25.2 19L29.5 10L30.5 20.5L36 13L32.5 28Z', CORP_REGAL], c: [[9, 13, 2], [15.5, 10, 2], [22.5, 7.5, 2], [29.5, 10, 2], [36, 13, 2]] },
  K: { p: ['M21 2.5H24V5.5H27V8.5H24V11H21V8.5H18V5.5H21Z', 'M22.5 11C15 11 9.5 14.5 10.8 20.5C11.7 24.2 13 26 13.5 28H31.5C32 26 33.3 24.2 34.2 20.5C35.5 14.5 30 11 22.5 11Z', CORP_REGAL], d: ['M22.5 12.5V27'] },
};
const setul = (id) => S.SETURI.find((x) => x.id === id) || S.SETURI[0];
/** Piesa, ca <svg> (text), în culorile setului ales. */
export function piesaSVG(p, setId = colectie.piese) {
  const f = FORME[R.tip(p)];
  if (!f) return '';
  const alb = R.culoare(p) === 'w';
  const [fill, stroke] = alb ? setul(setId).alb : setul(setId).negru;
  const det = alb ? stroke : 'rgba(255,255,255,.85)';
  const st = `fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"`;
  return `<svg viewBox="0 0 45 45" class="sah-piesa ${alb ? 'alba' : 'neagra'}" aria-hidden="true">`
    + `<path d="${BAZA}" ${st}/>`
    + f.p.map((d) => `<path d="${d}" ${st}/>`).join('')
    + (f.c || []).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${st}/>`).join('')
    + (f.d || []).map((d) => `<path d="${d}" fill="none" stroke="${det}" stroke-width="1.5" stroke-linecap="round"/>`).join('')
    + (f.o || []).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${det}"/>`).join('')
    + '</svg>';
}
const piesaEl = (p, setId) => {
  const s = h('span', { class: 'sah-piesa-el' });
  s.innerHTML = piesaSVG(p, setId);
  return s;
};

/** Centura, desenată: banda, nodul și cele două capete. */
export function centuraSVG(t, px = 56, stinsa = false) {
  const s = h('span', { class: `sah-centura${stinsa ? ' stinsa' : ''}`, title: t.centura });
  s.innerHTML = `<svg viewBox="0 0 64 40" width="${px}" height="${Math.round((px * 40) / 64)}" aria-hidden="true">`
    + `<rect x="2" y="12" width="60" height="10" rx="3" fill="${t.culoare}" stroke="${t.margine}" stroke-width="1.5"/>`
    + `<path d="M27 23L21 38H28L32 27Z M37 23L43 38H36L32 27Z" fill="${t.culoare}" stroke="${t.margine}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<rect x="24" y="8" width="16" height="18" rx="3" fill="${t.culoare}" stroke="${t.margine}" stroke-width="1.5"/></svg>`;
  return s;
}

// ---------------------------------------------------------------- tabla
/**
 * Tabla de șah, cu albul jos. opt.atinge(i) e chemat la atingerea unei căsuțe.
 * Întoarce elementul și funcțiile: deseneaza(poz), marcaje({ lum, puncte, ales, stea, ultima, bun, gresit }), sageti([[de, la]]).
 */
function tablaEl(poz0, { atinge = () => {}, tablaId = colectie.tabla, setId = colectie.piese, mica = false } = {}) {
  const t = S.TABLE.find((x) => x.id === tablaId) || S.TABLE[0];
  const grid = h('div', { class: 'sah-grid' });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'sah-sageti');
  const el = h('div', { class: `sah-tabla${mica ? ' mica' : ''}`, style: `--sah-a:${t.a};--sah-b:${t.b}` }, grid, svg);
  let poz = poz0;
  let casute = [];
  const ordine = (p) => {
    const r = [];
    for (let y = p.h - 1; y >= 0; y--) for (let x = 0; x < p.w; x++) r.push(y * p.w + x);
    return r;
  };
  function deseneaza(p, { anim = null } = {}) {
    const schimbat = !casute.length || p.w !== poz.w || p.h !== poz.h;
    poz = p;
    if (schimbat) {
      grid.style.gridTemplateColumns = `repeat(${p.w}, minmax(0, 1fr))`;
      grid.style.gridTemplateRows = `repeat(${p.h}, minmax(0, 1fr))`;
      el.style.setProperty('--sah-w', p.w);
      casute = [];
      grid.replaceChildren(...ordine(p).map((i) => {
        const x = i % p.w;
        const y = Math.floor(i / p.w);
        const b = h('button', { class: `sah-c ${R.inchisa(p, i) ? 'inchisa' : 'deschisa'}`, 'data-i': i, 'aria-label': R.nume(p, i), onclick: () => atinge(i) },
          y === 0 ? h('i', { class: 'lit' }, String.fromCharCode(97 + x)) : null,
          x === 0 ? h('i', { class: 'cif' }, String(y + 1)) : null);
        casute[i] = b;
        return b;
      }));
      svg.setAttribute('viewBox', `0 0 ${p.w * 10} ${p.h * 10}`);
    }
    for (let i = 0; i < p.b.length; i++) {
      const b = casute[i];
      const vechi = b.querySelector('.sah-piesa-el');
      if (vechi && vechi.dataset.p === (p.b[i] || '')) continue;
      vechi?.remove();
      if (p.b[i]) {
        const pe = piesaEl(p.b[i], setId);
        pe.dataset.p = p.b[i];
        if (anim === i) pe.classList.add('vine');
        b.prepend(pe);
      }
    }
  }
  function marcaje({ lum = [], puncte = [], ales = null, stea = null, ultima = null, bun = null, gresit = null } = {}) {
    const lumS = new Set(lum.map((s) => (typeof s === 'number' ? s : R.idx(poz, s))));
    const ptS = new Set(puncte);
    const ultS = new Set(ultima || []);
    const steaI = stea == null ? -1 : typeof stea === 'number' ? stea : R.idx(poz, stea);
    casute.forEach((b, i) => {
      b.classList.toggle('lum', lumS.has(i));
      b.classList.toggle('punct', ptS.has(i) && !poz.b[i]);
      b.classList.toggle('inel', ptS.has(i) && !!poz.b[i]);
      b.classList.toggle('ales', ales === i);
      b.classList.toggle('ultima', ultS.has(i));
      b.classList.toggle('stea', steaI === i);
    });
    for (const [i, cls] of [[bun, 'bun'], [gresit, 'gresit']]) {
      if (i == null || !casute[i]) continue;
      casute[i].classList.remove(cls);
      void casute[i].offsetWidth;
      casute[i].classList.add(cls);
      setTimeout(() => casute[i]?.classList.remove(cls), 900);
    }
  }
  function sageti(lista = []) {
    const c = (s) => {
      const i = typeof s === 'number' ? s : R.idx(poz, s);
      return [(i % poz.w) * 10 + 5, (poz.h - 1 - Math.floor(i / poz.w)) * 10 + 5];
    };
    svg.innerHTML = '<defs><marker id="sah-varf" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f97316"/></marker></defs>'
      + lista.map(([a, b]) => {
        const [x1, y1] = c(a);
        const [x2, y2] = c(b);
        const d = Math.hypot(x2 - x1, y2 - y1) || 1;
        return `<line x1="${x1}" y1="${y1}" x2="${x2 - ((x2 - x1) / d) * 2.5}" y2="${y2 - ((y2 - y1) / d) * 2.5}" stroke="#f97316" stroke-width="1.6" stroke-linecap="round" marker-end="url(#sah-varf)" opacity=".9"/>`;
      }).join('');
  }
  deseneaza(poz0);
  return { el, deseneaza, marcaje, sageti, get poz() { return poz; } };
}

/** Alegerea piesei la transformare: regină, turn, nebun, cal. */
function alegePromo(alb) {
  return new Promise((gata) => {
    const fundal = h('div', { class: 'sah-promo-fundal' });
    const inchide = (x) => (fundal.remove(), gata(x));
    fundal.append(h('div', { class: 'sah-promo' }, h('b', {}, 'În ce se transformă pionul?'),
      h('div', { class: 'sah-promo-ales' }, ...['Q', 'R', 'B', 'N'].map((t) => {
        const b = h('button', { class: 'sah-promo-btn', 'aria-label': R.NUME[t], onclick: () => inchide(t) });
        b.innerHTML = piesaSVG(alb ? t : t.toLowerCase());
        return b;
      }))));
    document.body.append(fundal);
  });
}

// ---------------------------------------------------------------- Pioni și Kooli
function vorbitor(nume, cine, text) {
  const img = imgEmotie(nume, 'salut', 64, { apoi: 3000 });
  const bula = h('div', { class: 'sah-bula' }, text);
  const el = h('div', { class: `sah-vorbitor ${cine}` }, h('div', { class: 'sah-vorbitor-img' }, img), h('div', { class: 'sah-vorbitor-text' }, h('b', {}, cine === 'pioni' ? 'Pioni' : 'Kooli'), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, nume, stare, { apoi: 2200 });
  };
  return el;
}

const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sah-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));

// ---------------------------------------------------------------- 🏫 Școala de șah
export async function sahEcran(c, unelte) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/sah`);
  } catch (e) {
    return U.pagina(h('section', { class: 'f-card' }, h('p', { class: 'f-centru' }, e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: () => U.acasa(c) }, '← Înapoi'))));
  }
  colectie = { tabla: st.colectie.tabla, piese: st.colectie.piese };
  scoala(c, st);
}

function scoala(c, st, mesaj = null) {
  const toate = [...st.trepte, ...st.viitoare.map((t) => ({ ...t, viitoare: true }))];
  const curenta = st.trepte.find((t) => !t.are) || null;
  const terminate = st.trepte.reduce((n, t) => n + t.lectii.filter((l) => l.stele).length, 0);
  const total = st.trepte.reduce((n, t) => n + t.lectii.length, 0);
  const pioni = vorbitor('pioni', 'pioni', mesaj || (terminate === 0
    ? `Salut, ${c.first_name}! Eu sunt Pioni. Aici înveți șah pas cu pas, cu mine și cu Kooli. Fiecare treaptă terminată îți aduce o centură!`
    : curenta ? `Bine ai revenit, ${c.first_name}! Ai terminat ${terminate} din ${total} lecții. Urmează ${curenta.centura.toLowerCase()}!` : `Bravo, ${c.first_name}! Ai toate centurile de până acum. Strategiile vin curând!`));
  const centuri = h('div', { class: 'sah-centuri' }, ...toate.map((t) => h('div', { class: `sah-centuri-x${t.are ? ' are' : ''}` }, centuraSVG(t, 52, !t.are), h('small', {}, t.centura.replace('Centura ', '')))));
  const lectieBtn = (t, l) => h('button', {
    class: `sah-lectie${l.stele ? ' facuta' : ''}${l.deschisa ? '' : ' inchisa'}`,
    disabled: !l.deschisa,
    onclick: () => deschideLectie(c, st, l.id),
  }, h('span', { class: 'ic' }, l.deschisa ? l.icon : '🔒'), h('b', {}, l.titlu), h('small', {}, l.stele ? '⭐'.repeat(l.stele) + '☆'.repeat(3 - l.stele) : l.deschisa ? 'Începe!' : 'Termină lecția de dinainte'));
  const trepte = toate.map((t, i) => h('section', { class: `sah-treapta${t.viitoare ? ' viitoare' : ''}`, style: `--centura:${t.culoare};--centura-m:${t.margine}` },
    h('div', { class: 'sah-treapta-cap' }, centuraSVG(t, 44, !t.are), h('div', {}, h('b', {}, `Treapta ${i + 1} · ${t.centura}`), h('small', {}, `${t.titlu} · tabla ${t.tabla}`)),
      t.are ? h('button', { class: 'f-btn albastru mic', onclick: () => diplomaCentura(c, t) }, '🖨️ Diploma') : null),
    t.viitoare ? h('p', { class: 'sah-curand' }, 'Vine curând: deschiderea, regele la adăpost și primele maturi.')
      : h('div', { class: 'sah-lectii' }, ...t.lectii.map((l) => lectieBtn(t, l)))));
  const R_ = st.razboi;
  U.pagina(
    bara('♟️ Școala de șah', () => U.acasa(c), h('span', { class: 'f-pill' }, `💰 ${st.coins}`)),
    pioni,
    st.testare ? h('p', { class: 'sah-testare' }, '🧪 Toate lecțiile sunt deschise pentru testare.') : null,
    centuri,
    problemeZilei(c, st),
    h('div', { class: 'sah-jocuri' },
      h('button', { class: `sah-joc${R_.deschis ? '' : ' inchis'}`, disabled: !R_.deschis, onclick: () => razboiEcran(c, st) },
        h('span', { class: 'ic' }, R_.deschis ? '🏁' : '🔒'), h('b', {}, 'Războiul pionilor'),
        h('small', {}, R_.deschis ? `Cu Kooli · ${R_.castigate} victorii` : 'Se deschide după lecția „Războiul pionilor”')),
      h('button', { class: 'sah-joc', onclick: () => colectieEcran(c, st) }, h('span', { class: 'ic' }, '🎨'), h('b', {}, 'Colecția mea'), h('small', {}, 'Table și piese noi, pe bănuți'))),
    ...trepte,
  );
}

// ---------------------------------------------------------------- 🧩 problemele zilei
function problemeZilei(c, st) {
  const P = st.probleme;
  if (!P) return null;
  const facute = P.niveluri.reduce((n, x) => n + x.probleme.filter((p) => p.stele).length, 0);
  const urm = P.praguri.find((x) => !x.luat);
  return h('section', { class: 'sah-zilei' },
    h('div', { class: 'sah-zilei-cap' },
      h('div', {}, h('b', {}, '🧩 Problemele zilei'), h('small', {}, `Câte 3 pe fiecare nivel, noi în fiecare zi · azi ai rezolvat ${facute}`)),
      h('div', { class: `sah-serie${P.serie_azi ? ' azi' : ''}`, title: 'Zile la rând cu cel puțin o problemă rezolvată' }, h('b', {}, `🔥 ${P.serie}`), h('small', {}, P.serie === 1 ? 'zi la rând' : 'zile la rând'))),
    !P.serie_azi && P.serie ? h('p', { class: 'sah-zilei-nota' }, `Rezolvă o problemă azi ca să nu pierzi seria de ${P.serie} ${P.serie === 1 ? 'zi' : 'zile'}! 🔥`) : null,
    urm ? h('p', { class: 'sah-zilei-nota mic' }, `La ${urm.zile} zile la rând: +${urm.bani} 💰`) : null,
    h('div', { class: 'sah-niveluri' }, ...P.niveluri.map((n) => h('button', {
      class: `sah-nivel${n.deschis ? '' : ' inchis'}`,
      style: `--nivel:${n.culoare}`,
      disabled: !n.deschis,
      onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : problemeEcran(c, st, n.id)),
    }, h('span', { class: 'ic' }, n.deschis ? n.icon : '🔒'), h('b', {}, `${n.id}. ${n.titlu}`),
      h('small', {}, n.deschis ? n.probleme.map((p) => (p.stele ? '⭐' : '◻️')).join(' ') : `Se deschide cu ${String(n.cere || '').toLowerCase()}`)))));
}

function problemeEcran(c, st, nivelId, kStart = null) {
  const n = () => st.probleme.niveluri.find((x) => x.id === nivelId);
  let k = kStart ?? Math.max(0, n().probleme.findIndex((p) => !p.stele));
  let poz;
  let sel = null;
  let ocupat = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const pioni = vorbitor('pioni', 'pioni', '');
  const tabla = tablaEl(R.din('8/8/8/8/8/8/8/8'), { atinge: (x) => atinge(x) });
  const puncte = h('div', { class: 'sah-puncte' });
  const jos = h('div', { class: 'sah-actiuni' });
  const iesi = () => (ceas.opreste(), sahEcran(c, U));
  U.pagina(bara(`${n().icon} ${n().titlu}`, iesi, ceas.pill), pioni, puncte, h('div', { class: 'sah-loc' }, tabla.el), jos);
  const marc = (extra = {}) => tabla.marcaje({ ales: sel, puncte: sel === null ? [] : R.legale(poz, sel).map((m) => m.la), ...extra });
  const desenPuncte = () => puncte.replaceChildren(...n().probleme.map((p, i) => h('button', {
    class: `sah-punct${i === k ? ' acum' : ''}${p.stele ? ' gata' : ''}`,
    onclick: () => (ocupat ? null : (k = i, arata())),
  }, p.stele ? '⭐'.repeat(p.stele) : `${i + 1}`)));
  function arata() {
    const p = n().probleme[k];
    poz = R.din(p.fen);
    sel = null;
    tabla.deseneaza(poz);
    tabla.sageti([]);
    marc();
    desenPuncte();
    jos.replaceChildren(
      p.stele ? null : h('button', { class: 'f-btn alb', onclick: () => indiciu() }, '💡 Indiciu'),
      h('button', { class: 'f-btn alb', onclick: iesi }, '♟️ Școala de șah'));
    pioni.spune(p.stele ? `Ai rezolvat-o deja: ${'⭐'.repeat(p.stele)}. Alege alt număr de sus.` : `${p.text}${p.gresite ? ' Mai încearcă!' : ''}`, 'curios');
  }
  async function indiciu() {
    if (ocupat) return;
    try {
      const r = await U.api(`/copii/${c.id}/sah/indiciu`, { nivel: nivelId, k });
      n().probleme[k].indiciu = true;
      sel = R.idx(poz, r.de);
      marc({ lum: [r.de] });
      pioni.spune(`Uite, mută piesa de pe ${r.de}. Unde o duci? 🤔`, 'ganditor');
    } catch (e) {
      pioni.spune(e.message);
    }
  }
  async function trimite(m) {
    ocupat = true;
    const inainte = poz;
    poz = R.muta(poz, m);
    tabla.deseneaza(poz, { anim: m.la });
    sel = null;
    marc({ ultima: [m.de, m.la] });
    let r;
    try {
      r = await U.api(`/copii/${c.id}/sah/problema`, { nivel: nivelId, k, mutare: { de: R.nume(inainte, m.de), la: R.nume(inainte, m.la), promo: m.promo } });
    } catch (e) {
      ocupat = false;
      poz = inainte;
      tabla.deseneaza(poz);
      marc();
      return pioni.spune(e.message);
    }
    st.probleme = r.probleme;
    if (r.coins != null) st.coins = r.coins;
    if (!r.corect) {
      marc({ gresit: m.la, ultima: [m.de, m.la] });
      pioni.spune(['Nu e asta. Mai uită-te o dată! 🤔', 'Aproape! Mai încearcă.', 'Hmm, nu. Gândește-te ce poate face negrul.'][n().probleme[k].gresite % 3], 'ganditor');
      return setTimeout(() => {
        poz = inainte;
        tabla.deseneaza(poz);
        marc();
        ocupat = false;
      }, 1100);
    }
    marc({ bun: m.la, ultima: [m.de, m.la] });
    window.Joc?.sunet?.ok?.();
    desenPuncte();
    const lipsa = n().probleme.findIndex((p) => !p.stele);
    const premiu = (r.premii || []).map((x) => ` Seria de ${x.zile} zile: +${x.bani} 💰!`).join('');
    if (r.premii?.length) U.confetti?.();
    pioni.spune(`${r.deja ? 'Bravo!' : `Bravo, ${c.first_name}! ${'⭐'.repeat(r.stele)}`}${r.bani ? ` +${r.bani} 💰` : ''}${premiu}${lipsa < 0 ? ' Ai terminat problemele nivelului pe azi!' : ''}`, 'bravo');
    jos.replaceChildren(
      lipsa >= 0 ? h('button', { class: 'f-btn verde', onclick: () => ((k = lipsa), (ocupat = false), arata()) }, '➡️ Următoarea') : null,
      h('button', { class: 'f-btn alb', onclick: iesi }, '♟️ Școala de șah'));
  }
  function atinge(x) {
    if (ocupat || n().probleme[k].stele) return;
    const p = poz.b[x];
    if (p && R.culoare(p) === 'w') {
      sel = x;
      return marc();
    }
    if (sel === null) return;
    const m = R.gaseste(poz, sel, x);
    if (!m) {
      marc({ gresit: x });
      return pioni.spune(`${R.NUME[R.tip(poz.b[sel])][0].toUpperCase()}${R.NUME[R.tip(poz.b[sel])].slice(1)} nu poate merge acolo.`);
    }
    trimite(m);
  }
  arata();
}

async function deschideLectie(c, st, id) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  lectieEcran(c, st, S.LECTIE[id]);
}

// ---------------------------------------------------------------- 📖 lecția
function lectieEcran(c, st, L) {
  const pasi = S.pasiCuPozitie(L);
  const sarcini = pasi.filter(S.eSarcina);
  const raspunsuri = [];
  let greseli = 0;
  let i = 0;
  let curata = () => {};
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const pioni = vorbitor('pioni', 'pioni', '');
  const kooli = vorbitor(personajKooli(c), 'kooli', '');
  kooli.hidden = true;
  const progres = h('div', { class: 'sah-progres' }, ...pasi.map(() => h('i')));
  const tava = h('div', { class: 'sah-tava' });
  const actiuni = h('div', { class: 'sah-actiuni' });
  const contor = h('div', { class: 'sah-contor' });
  let tabla = tablaEl(S.pozitie(pasi[0]), { atinge: (x) => atinge(x) });
  let atinge = () => {};
  const loc = h('div', { class: 'sah-loc' }, tabla.el);
  const iesi = () => (ceas.opreste(), curata(), sahEcran(c, U));
  U.pagina(bara(`${L.icon} ${L.titlu}`, iesi, ceas.pill), progres, pioni, kooli, contor, loc, tava, actiuni);
  const text = (t) => String(t || '').replaceAll('{nume}', c.first_name);
  const mergi = () => {
    i++;
    if (i < pasi.length) arata();
    else termina();
  };
  const btn = (t, f, cls = 'albastru') => h('button', { class: `f-btn ${cls}`, onclick: f }, t);
  const bravo = ['Bravo!', 'Foarte bine!', 'Exact!', 'Super!', 'Așa da!'];
  const laudă = () => bravo[Math.floor(Math.random() * bravo.length)];

  function arata() {
    curata();
    curata = () => {};
    const pp = pasi[i];
    let poz = S.pozitie(pp);
    progres.querySelectorAll('i').forEach((x, k) => {
      x.classList.toggle('gata', k < i);
      x.classList.toggle('acum', k === i);
    });
    kooli.hidden = true;
    contor.textContent = '';
    tava.replaceChildren();
    actiuni.replaceChildren();
    tabla.deseneaza(poz);
    tabla.marcaje({});
    tabla.sageti([]);
    loc.hidden = pp.tip === 'alege';
    atinge = () => {};
    window.scrollTo({ top: 0, behavior: 'smooth' });
    pioni.spune(text(pp.t), i === 0 ? 'salut' : null);

    if (!S.eSarcina(pp)) {
      const lum = [...(pp.lumineaza || [])];
      const puncte = pp.mutariDin ? R.legale(poz, R.idx(poz, pp.mutariDin), { pastreaza: true }).map((m) => m.la) : [];
      tabla.marcaje({ lum: pp.mutariDin ? [...lum, pp.mutariDin] : lum, puncte });
      tabla.sageti(pp.sageti || []);
      if (pp.arataMutare) {
        const m = R.gaseste(poz, ...pp.arataMutare);
        const t = setTimeout(() => {
          tabla.deseneaza(R.muta(poz, m), { anim: m.la });
          tabla.marcaje({ ultima: [m.de, m.la] });
          tabla.sageti([pp.arataMutare]);
        }, 900);
        curata = () => clearTimeout(t);
      }
      actiuni.append(btn(i === pasi.length - 1 ? 'Gata ✔' : 'Mai departe ▶', mergi));
      return;
    }

    const nr = sarcini.indexOf(pp);
    const rezolvat = (r, mesaj = laudă()) => {
      raspunsuri[nr] = r;
      pioni.spune(mesaj, 'bravo');
      atinge = () => {};
      actiuni.replaceChildren();
      setTimeout(() => mergi(), 1100);
    };
    const gresit = (mesaj) => {
      greseli++;
      pioni.spune(mesaj, 'trist');
    };

    if (pp.tip === 'casuta') {
      atinge = (x) => {
        if (R.nume(poz, x) === pp.tinta) {
          tabla.marcaje({ lum: [x], bun: x });
          rezolvat(pp.tinta);
        } else {
          tabla.marcaje({ gresit: x });
          gresit(`Aceea e ${R.nume(poz, x)}. Caută litera de jos și numărul din stânga.`);
        }
      };
      return;
    }

    if (pp.tip === 'atinge') {
      const ales = new Set();
      const piesa = R.idx(poz, pp.piesa);
      const bune = new Set(R.legale(poz, piesa, { pastreaza: true }).map((m) => m.la));
      const redesen = () => tabla.marcaje({ lum: [piesa, ...ales] });
      redesen();
      atinge = (x) => {
        if (x === piesa) return;
        ales.has(x) ? ales.delete(x) : ales.add(x);
        redesen();
      };
      actiuni.append(btn('Gata ✔', () => {
        const r = [...ales].map((x) => R.nume(poz, x));
        if (S.verifica(pp, r)) return rezolvat(r);
        const rele = [...ales].filter((x) => !bune.has(x));
        const lipsa = [...bune].filter((x) => !ales.has(x)).length;
        for (const x of rele) ales.delete(x);
        redesen();
        rele.forEach((x) => tabla.marcaje({ lum: [piesa, ...ales], gresit: x }));
        gresit(rele.length ? `Acolo ${R.NUME[R.tip(poz.b[piesa])]} nu poate merge. Am scos căsuțele greșite.` : `Mai sunt ${lipsa === 1 ? 'o căsuță' : `${lipsa} căsuțe`}. Caută bine!`);
      }));
      return;
    }

    if (pp.tip === 'alege') {
      const variante = h('div', { class: 'sah-variante' }, ...pp.variante.map((v, k) => {
        const b = h('button', { class: 'sah-varianta', onclick: () => {
          if (k === pp.corect) {
            b.classList.add('bun');
            rezolvat(k);
          } else {
            b.classList.add('gresit');
            b.disabled = true;
            gresit('Nu e asta. Mai încearcă!');
          }
        } }, v);
        return b;
      }));
      actiuni.append(variante);
      return;
    }

    if (pp.tip === 'kooli') {
      kooli.hidden = false;
      kooli.spune(text(pp.t), 'curios');
      pioni.spune('Ce zici, are Kooli dreptate?');
      if (pp.mutare) {
        tabla.marcaje({ ultima: pp.mutare.map((s) => R.idx(poz, s)) });
        tabla.sageti([pp.mutare]);
      }
      if (pp.lumineaza) tabla.marcaje({ lum: pp.lumineaza });
      if (pp.stea) tabla.marcaje({ stea: pp.stea });
      const bun = pp.corect ?? !!R.gaseste(poz, pp.mutare[0], pp.mutare[1]);
      const raspunde = (r) => {
        actiuni.replaceChildren();
        if (r === bun) pioni.spune(`${laudă()} ${pp.dece}`, 'bravo');
        else gresit(`Hmm, nu. ${pp.dece}`);
        kooli.spune(r === bun ? (bun ? 'Mulțumesc! Am mutat bine!' : 'Mulțumesc că m-ai corectat!') : 'Acum am înțeles!', bun ? 'fericit' : 'ganditor');
        raspunsuri[nr] = bun;
        actiuni.append(btn(i === pasi.length - 1 ? 'Gata ✔' : 'Mai departe ▶', mergi));
      };
      actiuni.append(h('div', { class: 'sah-da-nu' }, btn('👍 Bine', () => raspunde(true), 'verde'), btn('👎 Greșit', () => raspunde(false), 'rosu')));
      return;
    }

    // sarcinile pe tablă: copilul mută (du, ia: de mai multe ori, fără adversar; celelalte: o mutare)
    const multe = pp.tip === 'du' || pp.tip === 'ia';
    const opt = { pastreaza: multe };
    const facute = [];
    let sel = null;
    const start = poz;
    const luate = [];
    const marc = (extra = {}) => tabla.marcaje({ stea: pp.tip === 'du' ? pp.tinta : null, ales: sel, ultima: facute.length ? [R.idx(poz, facute.at(-1).de), R.idx(poz, facute.at(-1).la)] : null, ...extra });
    const arataContor = () => (contor.textContent = multe ? `Mutări: ${facute.length} din ${pp.max}` : '');
    const deLaCapat = () => {
      poz = start;
      facute.length = 0;
      luate.length = 0;
      sel = null;
      tava.replaceChildren();
      tabla.deseneaza(poz);
      marc();
      arataContor();
    };
    marc();
    arataContor();
    const atingeSarcina = async (x) => {
      const p = poz.b[x];
      if (p && R.culoare(p) === 'w') {
        sel = x;
        return marc();
      }
      if (sel === null) return;
      const toate = R.legale(poz, sel, opt).filter((m) => m.la === x);
      if (!toate.length) {
        const unde = R.legale(poz, sel, opt).map((m) => m.la);
        tabla.marcaje({ ales: sel, puncte: unde, gresit: x, stea: pp.tip === 'du' ? pp.tinta : null });
        const cine = R.NUME[R.tip(poz.b[sel])];
        const sah = !multe && R.inSah(poz, 'w');
        gresit(unde.length ? (sah ? 'Nu ai voie: regele tău ar rămâne în șah. Uite ce mutări sunt voie.' : `${cine[0].toUpperCase()}${cine.slice(1)} nu merge așa. Uite unde poate merge.`) : `${cine[0].toUpperCase()}${cine.slice(1)} nu are unde să meargă acum.`);
        return;
      }
      let m = toate[0];
      if (m.promo) {
        const ce = await alegePromo(true);
        m = toate.find((y) => y.promo === ce);
      }
      const r1 = { de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null };
      if (m.ia) {
        luate.push(m.ia);
        tava.append(piesaEl(m.ia));
      }
      facute.push(r1);
      const dupa = R.muta(poz, m, opt);
      tabla.deseneaza(dupa, { anim: m.la });
      poz = dupa;
      sel = null;
      marc();
      arataContor();
      if (multe) {
        if (S.verifica(pp, facute)) return rezolvat(facute.slice());
        if (facute.length >= pp.max) {
          gresit(pp.tip === 'du' ? `Nu ai ajuns la steluță în ${pp.max} ${pp.max === 1 ? 'mutare' : 'mutări'}. Mai încearcă!` : 'Au mai rămas piese negre. Mai încearcă!');
          atinge = () => {};
          setTimeout(() => {
            deLaCapat();
            atinge = atingeSarcina;
          }, 1300);
        }
        return;
      }
      if (S.verifica(pp, r1)) return rezolvat(r1, pp.tip === 'mat' ? 'Șah mat! Bravo!' : pp.tip === 'sah' ? 'Șah! Bravo!' : laudă());
      const st2 = R.stare(dupa);
      const motiv = {
        sah: 'Nu e șah: regele negru nu e atacat.',
        mat: st2 === 'pat' ? 'Atenție! Asta e pat, nu mat: e remiză. Mai încearcă!' : st2 === 'sah' ? 'E șah, dar regele negru mai poate scăpa. Caută matul!' : 'Nu e mat. Mai încearcă!',
        scapa: pp.cum === 'ia' ? 'Ai scăpat, dar eu ți-am cerut să iei piesa care dă șah.' : pp.cum === 'acopera' ? 'Ai scăpat, dar eu ți-am cerut să pui o piesă între ele.' : pp.cum === 'rege' ? 'Ai scăpat, dar eu ți-am cerut să muți regele.' : 'Mai încearcă!',
        sigur: m.ia ? 'Piesa ta poate fi luată acum! Caută o piesă neagră pe care nu o apără nimeni.' : 'Trebuie să iei o piesă neagră.',
        rocada: 'Asta nu e rocada. Atinge regele, apoi căsuța unde ajunge: două căsuțe spre turn.',
        transforma: pp.siSah ? 'Piesa nouă nu dă șah. Gândește-te la cal!' : `Transformă pionul în ${R.NUME[pp.in] || 'piesa cerută'}.`,
        trecere: 'Asta nu e luarea în trecere. Pionul tău merge pe diagonală, în spatele pionului negru.',
      }[pp.tip];
      gresit(motiv || 'Mai încearcă!');
      atinge = () => {};
      setTimeout(() => {
        deLaCapat();
        atinge = atingeSarcina;
      }, 1500);
    };
    atinge = atingeSarcina;
  }

  async function termina() {
    curata();
    ceas.opreste();
    actiuni.replaceChildren(h('p', { class: 'f-centru' }, 'Se salvează…'));
    let r;
    try {
      r = await U.api(`/copii/${c.id}/sah/lectie`, { lectie: L.id, raspunsuri, greseli });
    } catch (e) {
      actiuni.replaceChildren(h('p', { class: 'f-eroare' }, e.message), btn('Încearcă din nou', termina));
      return;
    }
    rezultatLectie(c, L, r);
  }
  arata();
}

function rezultatLectie(c, L, r) {
  const x = r.rezultat;
  U.confetti?.();
  const t = x.centura;
  const pioni = vorbitor('pioni', 'pioni', t ? `Felicitări, ${c.first_name}! Ai terminat treapta și ai câștigat ${t.centura.toLowerCase()}!` : x.stele === 3 ? `Perfect, ${c.first_name}! Ai învățat „${L.titlu}”.` : `Bravo, ${c.first_name}! Ai terminat „${L.titlu}”. Poți reface lecția pentru mai multe steluțe.`);
  const urm = x.urmatoarea;
  U.pagina(
    bara('♟️ Școala de șah', () => scoala(c, r)),
    pioni,
    h('section', { class: 'f-card sah-rezultat' },
      h('div', { class: 'sah-stele' }, ...[1, 2, 3].map((k) => h('span', { class: k <= x.stele ? 'da' : 'nu' }, '⭐'))),
      x.bani ? h('p', { class: 'sah-bani' }, `+${x.bani} 💰 bănuți`) : h('p', { class: 'f-mic f-centru' }, x.record ? '' : 'Ai mai făcut lecția: bănuții vin doar pentru steluțe noi.'),
      t ? h('div', { class: 'sah-centura-noua' }, centuraSVG(t, 140), h('b', {}, t.centura), h('small', {}, t.titlu), h('button', { class: 'f-btn albastru', onclick: () => diplomaCentura(c, { ...t, la: new Date().toISOString() }) }, '🖨️ Diploma mea')) : null,
      h('div', { class: 'f-rand-btn' },
        x.razboi_nou ? h('button', { class: 'f-btn verde', onclick: () => razboiEcran(c, r) }, '🏁 Joacă Războiul pionilor') : null,
        urm ? h('button', { class: 'f-btn albastru', onclick: () => (r.ramas === 0 ? U.gataPeAzi(c) : lectieEcran(c, r, S.LECTIE[urm.id])) }, `${urm.icon} Lecția următoare: ${urm.titlu}`) : null,
        h('button', { class: 'f-btn alb', onclick: () => scoala(c, r) }, '♟️ Școala de șah'))));
  if (t) arataEmotie(pioni.querySelector('img'), 'pioni', 'fericit', { apoi: 4000 });
}

function diplomaCentura(c, t) {
  const la = t.la ? new Date(`${String(t.la).replace(' ', 'T')}${/Z|\+/.test(String(t.la)) ? '' : 'Z'}`) : new Date();
  const foaie = h('div', { class: 'f-tipar f-diploma' },
    h('div', { class: 'cadru' },
      h('div', { class: 'sigla' }, h('img', { src: '/img/logo/skoolplay.webp', alt: 'sKOOLplay' })),
      h('h1', {}, 'DIPLOMĂ'),
      h('p', {}, 'se acordă elevului / elevei'),
      h('h2', {}, c.first_name),
      h('p', {}, 'pentru'),
      h('h3', {}, t.centura),
      h('div', { class: 'sah-diploma-centura' }, centuraSVG(t, 220)),
      h('p', {}, `la Școala de șah a lui Kooli · ${t.titlu}`),
      h('p', { class: 'mic' }, `sKOOLplay · ${la.toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' })}`)));
  document.querySelector('.f-tipar')?.remove();
  document.body.append(foaie);
  window.print();
}

// ---------------------------------------------------------------- 🏁 Războiul pionilor
function razboiEcran(c, st) {
  let poz = R.razboiStart();
  let mutari = [];
  let sel = null;
  let gata = false;
  let gandeste = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const kooli = vorbitor(personajKooli(c), 'kooli', `Hai la Războiul pionilor, ${c.first_name}! Tu ai albele și muți primul. Câștigă cine ajunge primul pe ultimul rând!`);
  const tabla = tablaEl(poz, { atinge: (x) => atinge(x) });
  const jos = h('div', { class: 'sah-actiuni' });
  const iesi = () => (ceas.opreste(), sahEcran(c, U));
  const inapoiBtn = h('button', { class: 'f-btn alb', onclick: () => inapoi() }, '↶ Mută înapoi');
  U.pagina(bara('🏁 Războiul pionilor', iesi, ceas.pill), kooli, h('div', { class: 'sah-loc' }, tabla.el), jos);
  jos.append(inapoiBtn, h('button', { class: 'f-btn alb', onclick: () => joc_nou() }, '🔄 Joc nou'));
  const ultima = () => (mutari.length ? [R.idx(poz, mutari.at(-1).de), R.idx(poz, mutari.at(-1).la)] : null);
  const marc = () => tabla.marcaje({ ales: sel, puncte: sel === null ? [] : R.legale(poz, sel).map((m) => m.la), ultima: ultima() });
  function joc_nou() {
    poz = R.razboiStart();
    mutari = [];
    sel = null;
    gata = false;
    tabla.deseneaza(poz);
    marc();
    kooli.spune('Joc nou! Tu începi.', 'salut');
  }
  function inapoi() {
    if (gandeste || gata || mutari.length < 2) return;
    mutari = mutari.slice(0, -2);
    poz = R.razboiStart();
    for (const x of mutari) poz = R.muta(poz, R.gaseste(poz, x.de, x.la));
    sel = null;
    tabla.deseneaza(poz);
    marc();
    kooli.spune('Bine, mai încearcă o dată!');
  }
  function muta(m) {
    mutari.push({ de: R.nume(poz, m.de), la: R.nume(poz, m.la) });
    poz = R.muta(poz, m);
    tabla.deseneaza(poz, { anim: m.la });
    sel = null;
    marc();
    return R.razboiGata(poz);
  }
  async function final(cine) {
    gata = true;
    let r = null;
    try {
      r = await U.api(`/copii/${c.id}/sah/razboi`, { mutari });
      Object.assign(st, r);
    } catch {
      /* fără internet: jocul s-a terminat oricum */
    }
    const x = r?.rezultat;
    if (cine === 'w') {
      U.confetti?.();
      kooli.spune(`Ai câștigat, ${c.first_name}! ${x?.bani ? `Primești ${x.bani} bănuți!` : 'Bravo!'} Mai jucăm?`, 'bravo');
    } else if (cine === 'b') kooli.spune('Am câștigat eu de data asta! Dar ai jucat frumos. Mai jucăm?', 'fericit');
    else kooli.spune('Nimeni nu mai poate muta: e remiză! Mai jucăm?', 'ganditor');
  }
  let atinge = (x) => {
    if (gata || gandeste) return;
    const p = poz.b[x];
    if (p && R.culoare(p) === 'w') {
      sel = x;
      return marc();
    }
    if (sel === null) return;
    const m = R.gaseste(poz, sel, x);
    if (!m) {
      tabla.marcaje({ ales: sel, puncte: R.legale(poz, sel).map((y) => y.la), gresit: x, ultima: ultima() });
      return kooli.spune('Pionul nu merge așa. Uite unde poate merge.');
    }
    const g = muta(m);
    if (g) return final(g);
    gandeste = true;
    kooli.spune('Mă gândesc…', 'ganditor');
    setTimeout(() => {
      const k = R.razboiKooli(poz, { greseala: 0.35 }); // Kooli mai greșește, ca și copiii mici să poată câștiga
      const g2 = muta(k);
      gandeste = false;
      if (g2) return final(g2);
      kooli.spune(['Rândul tău!', 'Hai, mută!', 'Ce faci acum?', 'Atenție la pionii mei!'][mutari.length % 4]);
    }, 700);
  };
  marc();
}

// ---------------------------------------------------------------- 🎨 Colecția
function colectieEcran(c, st, mesaj = null) {
  const col = st.colectie;
  const mini = (tablaId, setId) => {
    const t = tablaEl(R.din('rn/NK', {}), { tablaId, setId, mica: true });
    return t.el;
  };
  const cumpara = async (fel, x) => {
    try {
      const r = await U.api(`/copii/${c.id}/sah/colectie`, { [fel]: x.id });
      st.colectie = r.colectie;
      st.coins = r.coins;
      colectie = { tabla: r.colectie.tabla, piese: r.colectie.piese };
      colectieEcran(c, st, r.cumparat ? `Ai cumpărat „${x.nume}”! Arată super.` : `Ai ales „${x.nume}”.`);
    } catch (e) {
      colectieEcran(c, st, e.message);
    }
  };
  const obiect = (fel, x, ales, previz) => h('button', { class: `sah-obiect${ales ? ' ales' : ''}${x.are ? '' : ' nou'}`, onclick: () => (ales ? null : cumpara(fel, x)) },
    previz, h('b', {}, x.nume), h('small', {}, ales ? '✔ Folosit acum' : x.are ? 'Alege' : `💰 ${x.pret}`));
  U.pagina(
    bara('🎨 Colecția mea', () => scoala(c, st), h('span', { class: 'f-pill' }, `💰 ${st.coins}`)),
    vorbitor('pioni', 'pioni', mesaj || 'Alege-ți tabla și piesele preferate. Cele noi le cumperi cu bănuții din lecții și din Războiul pionilor.'),
    h('h2', { class: 'sah-titlu' }, 'Table'),
    h('div', { class: 'sah-obiecte' }, ...col.table.map((x) => obiect('tabla', x, x.id === col.tabla, mini(x.id, col.piese)))),
    h('h2', { class: 'sah-titlu' }, 'Seturi de piese'),
    h('div', { class: 'sah-obiecte' }, ...col.seturi.map((x) => obiect('piese', x, x.id === col.piese, mini(col.tabla, x.id)))),
  );
}

// ♟️ Școala de șah a lui Kooli: Poni predă, Kooli învață alături de copil (și mai greșește, ca să-l corecteze
// copilul). Ecranele: Școala (treptele, centurile), lecția (pașii lui Poni și sarcinile pe tablă), Războiul
// pionilor cu Kooli și colecția de table și piese. Regulile și lecțiile sunt în sah-reguli.mjs și sah-scoala.mjs
// (aceleași pe server, care verifică răspunsurile și dă steluțele, bănuții și centurile).
import { h } from './ui.js';
import { imgMascota } from './mascote.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import { personajKooli, spuneText, cititor } from './kooli.js';
import * as R from './sah-reguli.mjs';
import * as S from './sah-scoala.mjs';
import * as AI from './sah-pioni.mjs';
import * as T from './sah-tactici.mjs';
import * as M from './sah-mic.mjs';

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
function tablaEl(poz0, { atinge = () => {}, tablaId = colectie.tabla, setId = colectie.piese, mica = false, intoarsa = false } = {}) {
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
    return intoarsa ? r.reverse() : r; // cu negrele, copilul vede tabla din partea lui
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
          y === (intoarsa ? p.h - 1 : 0) ? h('i', { class: 'lit' }, String.fromCharCode(97 + x)) : null,
          x === (intoarsa ? p.w - 1 : 0) ? h('i', { class: 'cif' }, String(y + 1)) : null);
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
      const x = (i % poz.w) * 10 + 5;
      const y = (poz.h - 1 - Math.floor(i / poz.w)) * 10 + 5;
      return intoarsa ? [poz.w * 10 - x, poz.h * 10 - y] : [x, y];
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

// ---------------------------------------------------------------- Poni și Kooli
// Vocea: Poni (profesorul de șah) cu vocea lui, Kooli cu a lui, înregistrate, propoziție cu propoziție; niciodată vocea
// dispozitivului. Replicile spuse în același moment (Kooli, apoi Poni) se aud pe rând; una nouă, mai târziu, le oprește pe cele vechi.
let randVoce = Promise.resolve();
let ultimaVoce = 0;
let rundaVoce = 0;
function vorbeste(t, voce) {
  const acum = Date.now();
  if (acum - ultimaVoce > 400) {
    rundaVoce++;
    cititor.opreste();
    randVoce = Promise.resolve();
  }
  ultimaVoce = acum;
  const r = rundaVoce;
  randVoce = randVoce.then(() => (r === rundaVoce ? spuneText(t, { voce }) : null)).catch(() => {});
}
const opresteVocea = () => (rundaVoce++, cititor.opreste());
/** doarInregistrat: Kooli spune doar propozițiile înregistrate (la lecțiile de citit și la Șahul mic, care nu au voce nouă). */
function vorbitor(nume, cine, text, { doarInregistrat = false } = {}) {
  const img = imgEmotie(nume, 'salut', 64, { apoi: 3000 });
  const bula = h('div', { class: 'sah-bula' }, text);
  const el = h('div', { class: `sah-vorbitor ${cine}` }, h('div', { class: 'sah-vorbitor-img' }, img), h('div', { class: 'sah-vorbitor-text' }, h('b', {}, cine === 'pioni' ? 'Poni' : 'Kooli'), bula));
  el.spune = (t, stare = null) => {
    bula.textContent = t;
    vorbeste(t, cine === 'pioni' ? 'poni' : doarInregistrat ? 'M' : undefined);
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
  opresteVocea();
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
  const pioni = vorbitor('poni', 'pioni', mesaj || (terminate === 0
    ? `Salut, ${c.first_name}! Eu sunt Poni. Aici înveți șah pas cu pas, cu mine și cu Kooli. Fiecare treaptă terminată îți aduce o centură!`
    : curenta ? `Bine ai revenit, ${c.first_name}! Ai terminat ${terminate} din ${total} lecții. Urmează ${curenta.centura.toLowerCase()}!` : `Bravo, ${c.first_name}! Ai toate centurile! Acum joacă partide cu mine și ajungi campion.`));
  const centuri = h('div', { class: 'sah-centuri' }, ...toate.map((t) => h('div', { class: `sah-centuri-x${t.are ? ' are' : ''}` }, centuraSVG(t, 52, !t.are), h('small', {}, t.centura.replace('Centura ', '')))));
  const lectieBtn = (t, l) => h('button', {
    class: `sah-lectie${l.stele ? ' facuta' : ''}${l.deschisa ? '' : ' inchisa'}`,
    disabled: !l.deschisa,
    onclick: () => deschideLectie(c, st, l.id),
  }, h('span', { class: 'ic' }, l.deschisa ? l.icon : '🔒'), h('b', {}, l.titlu), h('small', {}, l.stele ? '⭐'.repeat(l.stele) + '☆'.repeat(3 - l.stele) : l.deschisa ? 'Începe!' : 'Termină lecția de dinainte'));
  const trepte = toate.map((t, i) => h('section', { class: `sah-treapta${t.viitoare ? ' viitoare' : ''}`, style: `--centura:${t.culoare};--centura-m:${t.margine}` },
    h('div', { class: 'sah-treapta-cap' }, centuraSVG(t, 44, !t.are), h('div', {}, h('b', {}, `Treapta ${i + 1} · ${t.centura}`), h('small', {}, `${t.titlu} · tabla ${t.tabla}`, t.citire ? h('span', { class: 'sah-de-citit' }, '📖 de citit') : null)),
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
    c.grade <= 1 ? micBtn(c, st, true) : null,
    h('div', { class: 'sah-jocuri' },
      partideBtn(c, st),
      h('button', { class: `sah-joc${R_.deschis ? '' : ' inchis'}`, disabled: !R_.deschis, onclick: () => razboiEcran(c, st) },
        h('span', { class: 'ic' }, R_.deschis ? '🏁' : '🔒'), h('b', {}, 'Războiul pionilor'),
        h('small', {}, R_.deschis ? `Cu Kooli · ${R_.castigate} victorii` : 'Se deschide după lecția „Războiul pionilor”')),
      h('button', { class: 'sah-joc', onclick: () => colectieEcran(c, st) }, h('span', { class: 'ic' }, '🎨'), h('b', {}, 'Colecția mea'), h('small', {}, 'Table și piese noi, pe bănuți')),
      c.grade <= 1 ? null : micBtn(c, st)),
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
  let prima = null; // la „mat în 2”: prima mutare bună, după care negrul s-a apărat
  let dupaPrima = null; // poziția după apărarea negrului
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const pioni = vorbitor('poni', 'pioni', '');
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
    prima = null;
    dupaPrima = null;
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
      const r = await U.api(`/copii/${c.id}/sah/indiciu`, { nivel: nivelId, k, ...(prima ? { mutari: [prima] } : {}) });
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
    const mat2 = n().probleme[k].tip === 'mat2';
    const x = { de: R.nume(inainte, m.de), la: R.nume(inainte, m.la), promo: m.promo };
    poz = R.muta(poz, m);
    tabla.deseneaza(poz, { anim: m.la });
    sel = null;
    marc({ ultima: [m.de, m.la] });
    let r;
    try {
      r = await U.api(`/copii/${c.id}/sah/problema`, mat2 ? { nivel: nivelId, k, mutari: prima ? [prima, x] : [x] } : { nivel: nivelId, k, mutare: x });
    } catch (e) {
      ocupat = false;
      poz = inainte;
      tabla.deseneaza(poz);
      marc();
      return pioni.spune(e.message);
    }
    st.probleme = r.probleme;
    if (r.coins != null) st.coins = r.coins;
    if (mat2 && r.corect && r.jumatate) {
      // prima mutare e bună: negrul se apără, apoi copilul dă matul
      prima = x;
      const dupa = poz;
      return setTimeout(() => {
        const a = R.gaseste(dupa, r.raspuns.de, r.raspuns.la, r.raspuns.promo);
        poz = R.muta(dupa, a);
        dupaPrima = poz;
        tabla.deseneaza(poz, { anim: a.la });
        marc({ ultima: [a.de, a.la] });
        pioni.spune(`Bine! Negrul se apără: ${R.inCuvinte(dupa, a)}. Acum dă mat!`, 'bravo');
        ocupat = false;
      }, 700);
    }
    if (mat2 && !r.corect) {
      // prima mutare greșită: Poni arată cum se apără negrul; a doua greșită: înapoi după apărarea negrului
      const dupa = poz;
      const a = r.respins ? R.gaseste(dupa, r.respins.de, r.respins.la, r.respins.promo) : null;
      if (a) {
        setTimeout(() => {
          tabla.deseneaza(R.muta(dupa, a), { anim: a.la });
          marc({ ultima: [a.de, a.la], gresit: a.la });
        }, 500);
      }
      pioni.spune(r.jumatate ? 'Nu e mat: regele negru mai scapă. Mai încearcă a doua mutare!'
        : a ? `Negrul se apără așa: ${R.inCuvinte(dupa, a)}. După asta nu mai e mat. Caută altă primă mutare!`
          : r.pat ? 'Atenție, asta e pat! Caută altă primă mutare.' : 'Nu e asta. Caută o primă mutare după care orice face negrul, urmează mat.', 'ganditor');
      return setTimeout(() => {
        poz = r.jumatate && dupaPrima ? dupaPrima : R.din(n().probleme[k].fen);
        if (!r.jumatate) prima = null;
        tabla.deseneaza(poz);
        marc();
        ocupat = false;
      }, a ? 2600 : 1400);
    }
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
    pioni.spune(`${mat2 ? 'Șah mat! ' : ''}${r.deja ? 'Bravo!' : `Bravo, ${c.first_name}! ${'⭐'.repeat(r.stele)}`}${r.bani ? ` +${r.bani} 💰` : ''}${premiu}${lipsa < 0 ? ' Ai terminat problemele nivelului pe azi!' : ''}`, 'bravo');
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
  // lecțiile centurilor 6–8 sunt de citit: fără voce nouă (Poni spune doar propozițiile înregistrate)
  const deCitit = S.deCitit(L.treapta);
  const pioni = vorbitor('poni', 'pioni', '');
  const kooli = vorbitor(personajKooli(c), 'kooli', '', { doarInregistrat: deCitit });
  kooli.hidden = true;
  const notaCitit = !deCitit ? null : c.grade <= 1
    ? h('p', { class: 'sah-nota-citit' }, '📖 Pentru părinte: lecția aceasta se citește. Vă rugăm să-i citiți copilului, cu voce tare, ce spun Poni și Kooli.')
    : h('p', { class: 'sah-nota-citit' }, '📖 Lecție de citit: citește cu atenție ce spune Poni.');
  const progres = h('div', { class: 'sah-progres' }, ...pasi.map(() => h('i')));
  const tava = h('div', { class: 'sah-tava' });
  const actiuni = h('div', { class: 'sah-actiuni' });
  const contor = h('div', { class: 'sah-contor' });
  let tabla = tablaEl(S.pozitie(pasi[0]), { atinge: (x) => atinge(x) });
  let atinge = () => {};
  const loc = h('div', { class: 'sah-loc' }, tabla.el);
  const iesi = () => (ceas.opreste(), curata(), opresteVocea(), sahEcran(c, U));
  U.pagina(bara(`${L.icon} ${L.titlu}`, iesi, ceas.pill), notaCitit, progres, pioni, kooli, contor, loc, tava, actiuni);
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
      if (pp.tip === 'mat2') {
        const x = S.mat2(start, facute);
        if (x.stare === 'mat') return rezolvat(facute.slice(), 'Șah mat în două mutări! Bravo!');
        atinge = () => {};
        if (x.stare === 'cheie') {
          // negrul se apără, apoi copilul dă matul
          pioni.spune('Bine! Acum mută negrul…', 'bravo');
          setTimeout(() => {
            poz = x.dupa;
            tabla.deseneaza(poz, { anim: x.aparare.la });
            tabla.marcaje({ ultima: [x.aparare.de, x.aparare.la] });
            pioni.spune(`Negrul se apără: ${R.inCuvinte(dupa, x.aparare)}. Acum dă mat!`);
            atinge = atingeSarcina;
          }, 800);
          return;
        }
        if (x.stare === 'nu-mat') {
          gresit('Nu e mat: regele negru mai scapă. Mai încearcă a doua mutare!');
          setTimeout(() => {
            poz = x.dupa;
            facute.length = 1;
            tabla.deseneaza(poz);
            tabla.marcaje({ ultima: [x.aparare.de, x.aparare.la] });
            atinge = atingeSarcina;
          }, 1300);
          return;
        }
        const a = x.respins;
        if (a) setTimeout(() => tabla.deseneaza(R.muta(dupa, a), { anim: a.la }), 500);
        gresit(a ? `Negrul se apără așa: ${R.inCuvinte(dupa, a)}. După asta nu mai e mat. Caută altă primă mutare!` : x.pat ? 'Atenție, asta e pat! Caută altă primă mutare.' : 'Caută o primă mutare după care, orice ar face negrul, urmează mat.');
        setTimeout(() => {
          deLaCapat();
          atinge = atingeSarcina;
        }, a ? 2600 : 1500);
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
        salveaza: R.nume(poz, m.de) !== pp.piesa ? `Mută piesa atacată, cea de pe ${pp.piesa}.` : 'Acolo piesa ta poate fi luată! Caută o căsuță pe care nu o atacă nimeni.',
        furculita: 'Piesa ta nu atacă două piese deodată. Caută căsuța de unde le atacă pe amândouă!',
        tintuire: T.tintuite(dupa, m.la).length ? 'Ai țintuit piesa, dar piesa ta poate fi luată! Caută o căsuță sigură.' : 'Nu e o țintuire. Caută o linie pe care, în spatele piesei negre, stă regele sau o piesă mai valoroasă.',
        frigare: T.frigari(dupa, m.la).length ? 'E o frigare, dar piesa ta poate fi luată! Caută o căsuță sigură.' : 'Nu e o frigare. În față trebuie să fie regele sau o piesă mare, iar în spatele ei altă piesă.',
        prinde: R.tip(dupa.b[m.la]) !== 'K' ? 'Mută regele!' : 'De acolo, regele tău nu mai ajunge pionul. Intră în pătratul lui!',
        alearga: 'Așa, regele negru intră în pătrat și prinde pionul. Mai încearcă!',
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
  const pioni = vorbitor('poni', 'pioni', t ? `Felicitări, ${c.first_name}! Ai terminat treapta și ai câștigat ${t.centura.toLowerCase()}!` : x.stele === 3 ? `Perfect, ${c.first_name}! Ai învățat „${L.titlu}”.` : `Bravo, ${c.first_name}! Ai terminat „${L.titlu}”. Poți reface lecția pentru mai multe steluțe.`);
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
  if (t) arataEmotie(pioni.querySelector('img'), 'poni', 'fericit', { apoi: 4000 });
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

// ---------------------------------------------------------------- 🐣 Șahul mic (5–7 ani)
// Jocuri pe tabla de 6×6, fără cronometru de joc și fără clasament: Războiul pionilor și șahul pe tabla mică, cu Kooli,
// cu Poni sau cu familia, pe același telefon. Regulile și adversarii sunt în sah-mic.mjs (aceleași pe server).
function micBtn(c, st, mare = false) {
  const X = st.mic;
  if (!X) return null;
  const castig = X.jocuri.reduce((n, j) => n + j.castigate, 0);
  return h('button', { class: `sah-joc sah-mic-btn${mare ? ' mare' : ''}`, onclick: () => micMeniu(c, st) },
    h('span', { class: 'ic' }, '🐣'), h('b', {}, 'Șahul mic'),
    h('small', {}, `Războiul pionilor și șahul pe tabla mică, de la 5 ani${castig ? ` · ${castig} ${castig === 1 ? 'victorie' : 'victorii'}` : ''}`));
}

function micMeniu(c, st) {
  const X = st.mic;
  const porneste = (joc, cu) => (st.ramas === 0 ? U.gataPeAzi(c) : micJoc(c, st, { joc, cu }));
  const previz = (joc) => {
    const t = tablaEl(M.startMic(joc), { mica: true });
    t.el.classList.add('sah-mic-previz');
    return t.el;
  };
  const card = (j) => h('section', { class: 'f-card sah-mic-joc' },
    h('div', { class: 'sah-mic-cap' }, h('span', { class: 'ic' }, j.icon), h('div', {}, h('b', {}, j.titlu), h('small', {}, j.jucate ? `${j.castigate} ${j.castigate === 1 ? 'victorie' : 'victorii'} din ${j.jucate}` : 'Tabla de 6 pe 6'))),
    h('div', { class: 'sah-mic-corp' }, previz(j.id), h('p', {}, j.text)),
    h('div', { class: 'sah-mic-cu' },
      ...X.adversari.map((a) => h('button', { class: 'f-btn verde', onclick: () => porneste(j.id, a.id) }, a.id === 'poni' ? imgMascota('poni', 22, 'sah-poni-mic') : `${a.icon} `, a.titlu)),
      h('button', { class: 'f-btn alb', onclick: () => porneste(j.id, 'familie') }, '👨‍👩‍👧 Cu familia')));
  U.pagina(
    bara('🐣 Șahul mic', () => scoala(c, st), h('span', { class: 'f-pill' }, `💰 ${st.coins}`)),
    vorbitor(personajKooli(c), 'kooli', `Hai să ne jucăm, ${c.first_name}! Alege un joc și cu cine joci. Nu ne grăbim: aici nu e niciun ceas.`, { doarInregistrat: true }),
    ...X.jocuri.map(card),
    h('p', { class: 'sah-zilei-nota mic' }, `O victorie cu Kooli sau cu Poni: +${X.bani} 💰, pentru primele ${X.pe_zi} victorii din zi (împreună cu Războiul pionilor) · azi: ${X.platite_azi} din ${X.pe_zi}. Jocurile cu familia sunt de plăcere.`),
    c.grade <= 1 ? h('p', { class: 'sah-nota-citit' }, '📖 Pentru părinte: citiți-i copilului regulile de pe fiecare joc. Partidele cu familia se joacă pe rând, pe același telefon.') : null,
  );
}

function micJoc(c, st, { joc, cu }) {
  const J = M.JOCURI_MIC.find((x) => x.id === joc);
  const cuAdversar = cu !== 'familie';
  const A = M.ADVERSARI_MIC.find((x) => x.id === cu);
  let poz = M.startMic(joc);
  let mutari = [];
  let vazute = new Map([[M.cheieMic(poz), 1]]);
  let sel = null;
  let gata = false;
  let gandeste = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const cine = cu === 'poni' ? vorbitor('poni', 'pioni', '') : vorbitor(personajKooli(c), 'kooli', '', { doarInregistrat: true });
  const spune = (t, stare) => cine.spune(t, stare);
  const tabla = tablaEl(poz, { atinge: (x) => atinge(x) });
  const tura = h('div', { class: 'sah-tura' });
  const jos = h('div', { class: 'sah-actiuni' });
  const iesi = () => (ceas.opreste(), micMeniu(c, st));
  U.pagina(bara(`${J.icon} ${J.titlu}`, iesi, ceas.pill), cine, tura, h('div', { class: 'sah-loc' }, tabla.el), jos);
  const ultima = () => (mutari.length ? [R.idx(poz, mutari.at(-1).de), R.idx(poz, mutari.at(-1).la)] : null);
  const marc = (extra = {}) => tabla.marcaje({ ales: sel, puncte: sel === null ? [] : M.mutariMic(joc, poz, sel).map((m) => m.la), ultima: ultima(), lum: R.inSah(poz, poz.tura) ? [R.rege(poz, poz.tura)] : [], ...extra });
  function deseneaza(anim = null) {
    tabla.deseneaza(poz, { anim });
    marc();
    tura.replaceChildren(gata ? '' : cuAdversar ? (poz.tura === 'w' ? '👉 Rândul tău' : `${A.titlu.replace('Cu ', '')} se gândește…`) : poz.tura === 'w' ? '⚪ Mută albul' : '⚫ Mută negrul');
    tura.className = `sah-tura${poz.tura === 'b' && !gata ? ' negru' : ''}`;
    jos.replaceChildren(
      gata ? null : h('button', { class: 'f-btn alb', disabled: gandeste || !mutari.length, onclick: inapoi }, '↶ Mută înapoi'),
      h('button', { class: `f-btn ${gata ? 'verde' : 'alb'}`, onclick: () => micJoc(c, st, { joc, cu }) }, '🔄 Joc nou'),
      h('button', { class: 'f-btn alb', onclick: iesi }, '🐣 Șahul mic'));
  }
  function rejoaca(lista) {
    poz = M.startMic(joc);
    mutari = [];
    vazute = new Map([[M.cheieMic(poz), 1]]);
    for (const x of lista) aplica(M.gasesteMic(joc, poz, R.idx(poz, x.de), R.idx(poz, x.la), x.promo));
    sel = null;
  }
  function aplica(m) {
    mutari.push({ de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null });
    poz = R.muta(poz, m);
    vazute.set(M.cheieMic(poz), (vazute.get(M.cheieMic(poz)) || 0) + 1);
  }
  function inapoi() {
    if (gandeste || gata || !mutari.length) return;
    // cu Kooli sau cu Poni: și mutarea lor, ca să fie din nou rândul copilului
    rejoaca(mutari.slice(0, Math.max(0, mutari.length - (cuAdversar && poz.tura === 'w' ? 2 : 1))));
    deseneaza();
    spune('Bine, mai încearcă o dată!');
  }
  async function final(f) {
    gata = true;
    sel = null;
    deseneaza();
    let r = null;
    try {
      r = await U.api(`/copii/${c.id}/sah/mic`, { joc, cu, mutari });
      Object.assign(st, r);
    } catch {
      /* fără internet: jocul s-a terminat oricum */
    }
    const x = r?.rezultat;
    const castiga = x ? x.castiga : f.castiga;
    const cum = x?.cum || f.cum;
    const de_ce = ['capat', 'toti'].includes(cum) ? ` (${M.FINAL_MIC[cum]})` : cum === 'mat' ? ': șah mat' : '';
    if (!castiga) return spune(`${M.FINAL_MIC[cum] || 'Remiză!'} Mai jucăm?`, 'ganditor');
    U.confetti?.();
    if (!cuAdversar) return spune(`A câștigat ${castiga === 'w' ? 'albul ⚪' : 'negrul ⚫'}${de_ce}! Bravo amândurora!`, 'bravo');
    if (castiga === 'w') spune(`Ai câștigat, ${c.first_name}${de_ce}! ${x?.bani ? `Primești ${x.bani} bănuți!` : 'Bravo!'} Mai jucăm?`, 'bravo');
    else spune('Am câștigat eu de data asta! Dar ai jucat frumos. Mai jucăm?', 'fericit');
  }
  const verificaFinal = () => {
    const f = M.gataMic(joc, poz, vazute, mutari.length);
    if (f) final(f);
    return !!f;
  };
  function randulAdversarului() {
    gandeste = true;
    deseneaza();
    setTimeout(() => {
      const m = M.mutareAdversar(joc, poz, cu);
      gandeste = false;
      if (!m) return verificaFinal();
      aplica(m);
      deseneaza(m.la);
      if (verificaFinal()) return;
      spune(R.inSah(poz, 'w') ? 'Șah! Salvează-ți regele.' : ['Rândul tău!', 'Hai, mută!', 'Ce faci acum?', 'Atenție la piesele mele!'][mutari.length % 4]);
    }, 650);
  }
  async function atinge(x) {
    if (gata || gandeste || (cuAdversar && poz.tura !== 'w')) return;
    const p = poz.b[x];
    if (p && R.culoare(p) === poz.tura) {
      sel = x;
      return marc();
    }
    if (sel === null) return;
    const toate = M.mutariMic(joc, poz, sel).filter((m) => m.la === x);
    if (!toate.length) {
      marc({ gresit: x });
      const n = R.NUME[R.tip(poz.b[sel])];
      return spune(M.mutariMic(joc, poz, sel).length ? `${n[0].toUpperCase()}${n.slice(1)} nu merge așa. Uite unde poate merge.` : R.inSah(poz, poz.tura) ? 'Regele e în șah: întâi salvează-l!' : `${n[0].toUpperCase()}${n.slice(1)} nu are unde să meargă acum.`);
    }
    let m = toate[0];
    if (m.promo) {
      const ce = await alegePromo(poz.tura === 'w');
      m = toate.find((y) => y.promo === ce) || toate[0];
    }
    aplica(m);
    sel = null;
    deseneaza(m.la);
    if (verificaFinal()) return;
    if (cuAdversar) randulAdversarului();
  }
  deseneaza();
  spune(joc === 'pioni'
    ? (cuAdversar ? `Hai la Războiul pionilor, ${c.first_name}! Tu ai albele și muți primul. Câștigă cine ajunge primul pe ultimul rând!` : 'Războiul pionilor în familie! Albul mută primul. Dați telefonul de la unul la altul, pe rând.')
    : (cuAdversar ? `Șahul pe tabla mică! Tu ai albele și muți primul. Pionii merg câte o căsuță. Câștigă cine dă mat.` : 'Șahul pe tabla mică, în familie! Albul mută primul. Dați telefonul de la unul la altul, pe rând.'), 'salut');
}

// ---------------------------------------------------------------- ♟️ Partidele: cu Poni și cu familia
const salvata = (c) => {
  try {
    return JSON.parse(localStorage.getItem(`je:sah-partida:${c.id}`) || 'null');
  } catch {
    return null;
  }
};
const salveaza = (c, x) => {
  try {
    if (x) localStorage.setItem(`je:sah-partida:${c.id}`, JSON.stringify(x));
    else localStorage.removeItem(`je:sah-partida:${c.id}`);
  } catch {
    /* fără spațiu: partida nu se poate relua, dar se joacă */
  }
};

function partideBtn(c, st) {
  const P = st.partide;
  if (!P) return null;
  const castig = P.pioni.reduce((n, x) => n + x.castigate, 0);
  return h('button', { class: `sah-joc mare${P.deschise ? '' : ' inchis'}`, disabled: !P.deschise, onclick: () => partideEcran(c, st) },
    h('span', { class: 'ic' }, P.deschise ? '♟️' : '🔒'), h('b', {}, 'Partide de șah'),
    h('small', {}, P.deschise ? `Cu Poni, cu familia sau cu prietenii${castig ? ` · ${castig} ${castig === 1 ? 'victorie' : 'victorii'}` : ''}` : `Se deschide după lecția „${P.lectie}”`),
    P.deschise && (st.prieteni?.randul_meu || st.prieteni?.invitatii) ? h('span', { class: 'sah-insigna' }, st.prieteni.invitatii ? `${st.prieteni.invitatii} ${st.prieteni.invitatii === 1 ? 'invitație' : 'invitații'}` : 'E rândul tău!') : null);
}

function partideEcran(c, st, mesaj = null) {
  const P = st.partide;
  let culoare = 'w';
  const veche = salvata(c);
  const culori = h('div', { class: 'sah-culori' }, ...[['w', '⚪ Albele'], ['b', '⚫ Negrele'], ['?', '🎲 La întâmplare']].map(([v, t]) => {
    const b = h('button', { class: `sah-culoare${v === culoare ? ' ales' : ''}`, onclick: () => {
      culoare = v;
      culori.querySelectorAll('.sah-culoare').forEach((x) => x.classList.toggle('ales', x === b));
    } }, t);
    return b;
  }));
  const porneste = (o) => (st.ramas === 0 ? U.gataPeAzi(c) : partidaEcran(c, st, o));
  const nivel = (x) => h('button', { class: `sah-pioni-nivel${x.deschis ? '' : ' inchis'}`, disabled: !x.deschis, onclick: () => porneste({ cu: 'pioni', nivel: x.n, culoare: culoare === '?' ? (Math.random() < 0.5 ? 'w' : 'b') : culoare }) },
    h('span', { class: 'ic' }, x.deschis ? x.icon : '🔒'),
    h('b', {}, `${x.n}. ${x.titlu}`),
    h('small', {}, x.deschis ? x.text : `Câștigă o partidă la nivelul ${x.n - 1} ca să-l deschizi.`),
    h('span', { class: 'sah-pioni-scor' }, x.jucate ? `🏆 ${x.castigate} din ${x.jucate}` : x.deschis ? `+${x.bani} 💰 la victorie` : ''));
  U.pagina(
    bara('♟️ Partide de șah', () => scoala(c, st), h('span', { class: 'f-pill' }, `💰 ${st.coins}`)),
    vorbitor('poni', 'pioni', mesaj || `Hai să jucăm o partidă adevărată, ${c.first_name}! Alege cu ce piese joci și cât de tare să joc eu. Când mă învingi, se deschide nivelul următor.`),
    veche ? h('div', { class: 'sah-continua' }, h('span', {}, `Ai o partidă neterminată ${veche.cu === 'familie' ? 'cu familia' : `cu Poni (nivelul ${veche.nivel})`}.`),
      h('button', { class: 'f-btn verde mic', onclick: () => porneste(veche) }, '▶️ Continuă')) : null,
    h('h2', { class: 'sah-titlu' }, imgMascota('poni', 34, 'sah-poni-mic'), ' Cu Poni'),
    culori,
    h('div', { class: 'sah-pioni-niveluri' }, ...P.pioni.map(nivel)),
    h('p', { class: 'sah-zilei-nota mic' }, `Bănuți pentru primele ${P.pe_zi} victorii din fiecare zi · azi: ${P.platite_azi} din ${P.pe_zi}`),
    h('h2', { class: 'sah-titlu' }, '🧑‍🤝‍🧑 Cu prietenii'),
    sectiunePrieteni(c, st),
    h('h2', { class: 'sah-titlu' }, '👨‍👩‍👧 Cu familia'),
    h('button', { class: 'sah-joc lat', onclick: () => porneste({ cu: 'familie' }) }, h('span', { class: 'ic' }, '👨‍👩‍👧'), h('b', {}, 'Joacă cu mama, tata, frații sau bunicii'),
      h('small', {}, `Pe același telefon, pe rând: albul, apoi negrul${P.familie ? ` · ${P.familie} ${P.familie === 1 ? 'partidă jucată' : 'partide jucate'}` : ''}`)),
  );
}

/** Piesele luate până acum de fiecare (din ce lipsește față de început). */
function luate(poz) {
  const start = { P: 8, N: 2, B: 2, R: 2, Q: 1 };
  const r = { w: [], b: [] }; // r.w = piesele negre luate de alb
  for (const t of ['Q', 'R', 'B', 'N', 'P']) {
    for (const [c, lit] of [['b', t], ['w', t.toLowerCase()]]) {
      const are = poz.b.filter((x) => x === lit).length;
      for (let k = are; k < start[t]; k++) r[c === 'b' ? 'b' : 'w'].push(c === 'b' ? t : lit);
    }
  }
  return r; // r.b = piesele albe pierdute (luate de negru), r.w = piesele negre pierdute (luate de alb)
}

function partidaEcran(c, st, { cu, nivel = 1, culoare = 'w', mutari: reluate = [] }) {
  const cuPioni = cu === 'pioni';
  const eu = cuPioni ? culoare : null; // la familie mută pe rând albul și negrul
  const N = cuPioni ? AI.NIVELURI_PIONI[nivel - 1] : null;
  let poz = AI.startPartida();
  let mutari = [];
  let vazute = new Map([[AI.cheie(poz), 1]]);
  let sel = null;
  let gata = false;
  let gandeste = false;
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const pioni = vorbitor('poni', 'pioni', cuPioni
    ? `${N.icon} ${N.titlu}. Tu ai ${eu === 'w' ? 'albele și muți primul' : 'negrele, eu mut primul'}. Mult succes, ${c.first_name}!`
    : 'Partidă în familie! Albul mută primul. Dați telefonul de la unul la altul, pe rând.');
  const tabla = tablaEl(poz, { atinge: (x) => atinge(x), intoarsa: eu === 'b' });
  const tavaSus = h('div', { class: 'sah-luate' });
  const tavaJos = h('div', { class: 'sah-luate' });
  const tura = h('div', { class: 'sah-tura' });
  const jos = h('div', { class: 'sah-actiuni' });
  const iesi = () => (ceas.opreste(), sahEcran(c, U));
  U.pagina(bara(cuPioni ? h('span', { class: 'sah-cu-poni' }, imgMascota('poni', 28, 'sah-poni-mic'), N.titlu) : '👨‍👩‍👧 Partidă în familie', iesi, ceas.pill), pioni, tura, tavaSus, h('div', { class: 'sah-loc' }, tabla.el), tavaJos, jos);

  const ultima = () => {
    if (!mutari.length) return null;
    const x = mutari.at(-1);
    return [R.idx(poz, x.de), R.idx(poz, x.la)];
  };
  const cineMuta = () => (gata ? null : poz.tura);
  const pot = () => !gata && !gandeste && (!cuPioni || poz.tura === eu);
  function deseneazaTot(anim = null) {
    tabla.deseneaza(poz, { anim });
    const sah = R.inSah(poz, poz.tura) ? [R.rege(poz, poz.tura)] : [];
    tabla.marcaje({ ales: sel, puncte: sel === null ? [] : R.legale(poz, sel).map((m) => m.la), ultima: ultima(), lum: sah });
    const l = luate(poz);
    const jos_ = eu === 'b' ? 'b' : 'w';
    const arata = (el, lista) => el.replaceChildren(...lista.map((p) => piesaEl(p)));
    arata(tavaJos, jos_ === 'w' ? l.w : l.b); // ce am luat eu (cel de jos)
    arata(tavaSus, jos_ === 'w' ? l.b : l.w);
    const c_ = cineMuta();
    tura.replaceChildren(gata ? '' : cuPioni ? (c_ === eu ? '👉 Rândul tău' : h('span', { class: 'sah-cu-poni' }, imgMascota('poni', 24, 'sah-poni-mic'), 'Poni se gândește…')) : c_ === 'w' ? '⚪ Mută albul' : '⚫ Mută negrul');
    tura.className = `sah-tura${c_ === 'b' ? ' negru' : ''}`;
    butoane();
  }
  function butoane() {
    const lista = [];
    if (!gata) {
      lista.push(h('button', { class: 'f-btn alb', onclick: inapoi, disabled: gandeste || mutari.length < (cuPioni ? (eu === 'w' ? 2 : 3) : 1) }, '↶ Mută înapoi'));
      lista.push(h('button', { class: 'f-btn alb', onclick: renunta }, cuPioni ? '🏳️ Renunț' : '🏁 Gata partida'));
    } else {
      lista.push(h('button', { class: 'f-btn verde', onclick: () => partidaEcran(c, st, { cu, nivel, culoare }) }, '🔄 Încă o partidă'));
      lista.push(h('button', { class: 'f-btn alb', onclick: () => partideEcran(c, st) }, '♟️ Alte partide'));
    }
    jos.replaceChildren(...lista);
  }
  const pastreaza = () => salveaza(c, gata ? null : { cu, nivel, culoare, mutari });
  function aplica(m, { anim = true } = {}) {
    const x = { de: R.nume(poz, m.de), la: R.nume(poz, m.la), promo: m.promo || null };
    const inainte = poz;
    poz = R.muta(poz, m);
    mutari.push(x);
    const k = AI.cheie(poz);
    vazute.set(k, (vazute.get(k) || 0) + 1);
    sel = null;
    if (anim) deseneazaTot(m.la);
    return inainte;
  }
  function rejoaca(lista) {
    poz = AI.startPartida();
    mutari = [];
    vazute = new Map([[AI.cheie(poz), 1]]);
    for (const x of lista) {
      const m = R.gaseste(poz, x.de, x.la, x.promo);
      if (!m) break;
      aplica(m, { anim: false });
    }
    sel = null;
  }
  function inapoi() {
    if (gandeste || gata) return;
    // cu Poni: și mutarea lui, ca să fie din nou rândul copilului
    let cate = cuPioni ? 2 : 1;
    if (cuPioni && poz.tura !== eu) cate = 1;
    rejoaca(mutari.slice(0, Math.max(0, mutari.length - cate)));
    pastreaza();
    deseneazaTot();
    pioni.spune(cuPioni ? 'Bine, mai încearcă o dată! Gândește-te: ce atacă piesele mele?' : 'Mutarea a fost luată înapoi.');
  }
  function renunta() {
    if (gata) return;
    const fundal = h('div', { class: 'sah-promo-fundal' });
    const inchide = () => fundal.remove();
    const optiuni = cuPioni
      ? [h('button', { class: 'f-btn rosu', onclick: () => (inchide(), final(null, true)) }, '🏳️ Da, renunț'), h('button', { class: 'f-btn alb', onclick: inchide }, 'Mai joc')]
      : [h('button', { class: 'f-btn alb', onclick: () => (inchide(), final(null, 'w')) }, '⚪ Albul renunță'), h('button', { class: 'f-btn alb', onclick: () => (inchide(), final(null, 'b')) }, '⚫ Negrul renunță'),
        h('button', { class: 'f-btn alb', onclick: () => (inchide(), final(null, 'remiza')) }, '🤝 Remiză'), h('button', { class: 'f-btn alb', onclick: inchide }, 'Mai jucăm')];
    fundal.append(h('div', { class: 'sah-promo' }, h('b', {}, cuPioni ? 'Sigur vrei să renunți la partidă?' : 'Cum se termină partida?'), h('div', { class: 'sah-renunt' }, ...optiuni)));
    document.body.append(fundal);
  }
  async function final(f, renunt = false) {
    gata = true;
    sel = null;
    salveaza(c, null);
    deseneazaTot();
    let r = null;
    try {
      r = await U.api(`/copii/${c.id}/sah/partida`, { cu, nivel, culoare: eu || 'w', mutari, renunt: renunt === 'remiza' ? true : renunt });
      Object.assign(st, r);
    } catch {
      /* fără internet: partida s-a terminat oricum */
    }
    const x = r?.rezultat;
    const cum = x?.cum || f?.cum || 'renunt';
    const castiga = x ? x.castiga : f?.castiga ?? null;
    const remizaText = AI.FINAL_TEXT[cum] || 'Remiză!';
    if (cuPioni) {
      if (castiga === eu) {
        U.confetti?.();
        pioni.spune(`${cum === 'mat' ? 'Șah mat! ' : ''}Ai câștigat, ${c.first_name}! ${x?.bani ? `Primești ${x.bani} bănuți! ` : ''}${x?.nivel_nou ? `Ai deschis nivelul „${x.nivel_nou.titlu}”!` : 'Bravo!'}`, 'bravo');
      } else if (castiga) pioni.spune(cum === 'renunt' ? 'Nu-i nimic! Fiecare partidă te învață ceva. Mai jucăm?' : 'Șah mat! Am câștigat eu de data asta. Uită-te cum am atacat și încearcă din nou!', 'fericit');
      else pioni.spune(`${remizaText} Mai jucăm?`, 'ganditor');
    } else if (castiga) {
      U.confetti?.();
      pioni.spune(`${cum === 'mat' ? 'Șah mat! ' : ''}A câștigat ${castiga === 'w' ? 'albul ⚪' : 'negrul ⚫'}! Bravo amândurora pentru partidă!`, 'bravo');
    } else pioni.spune(cum === 'renunt' ? 'Remiză! Ați jucat frumos amândoi.' : remizaText, 'fericit');
    butoane();
  }
  function verificaFinal() {
    const f = AI.finalPartida(poz, vazute, mutari.length);
    if (f) final(f);
    return !!f;
  }
  function randulLuiPioni() {
    if (gata || poz.tura === eu) return;
    gandeste = true;
    deseneazaTot();
    // întâi se vede mesajul, apoi se gândește
    setTimeout(() => {
      if (gata) return;
      const m = AI.mutarePioni(poz, nivel, { vazute });
      gandeste = false;
      if (!m) return verificaFinal();
      const inainte = aplica(m);
      pastreaza();
      if (verificaFinal()) return;
      pioni.spune(comentariu(inainte, m));
    }, 450);
  }
  /** Ce spune Poni după mutarea lui; la nivelurile 1 și 2 îl mai și avertizează pe copil. */
  function comentariu(inainte, m) {
    if (R.inSah(poz, eu)) return 'Șah! Salvează-ți regele.';
    if (nivel <= 2) {
      // o piesă a copilului atacată și neapărată
      for (let i = 0; i < 64; i++) {
        const p = poz.b[i];
        if (!p || R.culoare(p) !== eu || R.tip(p) === 'K' || R.tip(p) === 'P') continue;
        if (R.atacata(poz, i, poz.tura === 'w' ? 'b' : 'w') && !R.atacata({ ...poz, b: poz.b.map((x, j) => (j === i ? null : x)) }, i, eu)) {
          return R.tip(p) === 'Q' ? `Atenție: regina de pe ${R.nume(poz, i)} e atacată și n-o apără nimeni!` : `Atenție: ${R.NUME[R.tip(p)]} de pe ${R.nume(poz, i)} e atacat și nu-l apără nimeni!`;
        }
      }
    }
    if (m.ia) return `Am luat ${R.NUME[R.tip(m.ia)]}! Rândul tău.`;
    if (m.rocada) return 'Am făcut rocada: regele meu e la adăpost.';
    return ['Rândul tău!', 'Hm, ce faci acum?', 'Gândește-te bine înainte să muți.', 'Ai grijă la piesele tale!', 'Caută o mutare bună!'][mutari.length % 5];
  }
  let atinge = async (x) => {
    if (!pot()) return;
    const juc = poz.tura;
    const p = poz.b[x];
    if (p && R.culoare(p) === juc) {
      sel = x;
      return deseneazaTot();
    }
    if (sel === null) return;
    const toate = R.legale(poz, sel).filter((m) => m.la === x);
    if (!toate.length) {
      const unde = R.legale(poz, sel).map((m) => m.la);
      tabla.marcaje({ ales: sel, puncte: unde, gresit: x, ultima: ultima() });
      const cine = R.NUME[R.tip(poz.b[sel])];
      const C = `${cine[0].toUpperCase()}${cine.slice(1)}`;
      return pioni.spune(!unde.length ? `${C} nu are unde să meargă acum.` : R.inSah(poz, juc) ? 'Regele e în șah! Alege o mutare care îl salvează.' : `${C} nu merge acolo. Uite unde poate merge.`);
    }
    let m = toate[0];
    if (m.promo) {
      const ce = await alegePromo(juc === 'w');
      m = toate.find((y) => y.promo === ce);
    }
    aplica(m);
    pastreaza();
    if (verificaFinal()) return;
    if (cuPioni) randulLuiPioni();
    else pioni.spune(R.inSah(poz, poz.tura) ? `Șah! ${poz.tura === 'w' ? 'Albul' : 'Negrul'} trebuie să-și salveze regele.` : `${poz.tura === 'w' ? '⚪ Albul' : '⚫ Negrul'} mută.`);
  };
  if (reluate.length) {
    rejoaca(reluate);
    pioni.spune('Am pus piesele cum le lăsasem. Continuăm!');
  }
  deseneazaTot();
  if (!verificaFinal() && cuPioni && poz.tura !== eu) randulLuiPioni();
}

// ---------------------------------------------------------------- 🧑‍🤝‍🧑 Șah cu prietenii (live sau pe rând)
const numeCu = (p) => p.cu?.first_name || 'prietenul tău';
const MOD = { live: '⚡ Live', rand: '🐢 Pe rând' };

/** Secțiunea din „Partide de șah”: invitațiile primite, partidele începute, butonul de invitat. */
function sectiunePrieteni(c, st) {
  const loc = h('div', { class: 'sah-prieteni' }, h('p', { class: 'sah-zilei-nota mic se-incarca' }, 'Se încarcă…'));
  (async () => {
    let d;
    try {
      d = await U.api(`/copii/${c.id}/sah/prieteni`);
    } catch (e) {
      return loc.replaceChildren(h('p', { class: 'sah-zilei-nota mic' }, e.message));
    }
    const rand = (p, ...dreapta) => h('div', { class: `sah-prieten-rand${p.randul_meu ? ' randul-meu' : ''}` },
      h('span', { class: 'ic' }, p.eu === 'w' ? '⚪' : '⚫'),
      h('div', {}, h('b', {}, numeCu(p)), h('small', {}, `${MOD[p.mod]} · ${p.stare === 'invitat' ? (p.eu_am_invitat ? 'așteptăm să accepte' : 'te invită la o partidă') : p.stare === 'gata' ? (p.castigat ? '🏆 ai câștigat' : p.castigat === false ? 'a câștigat el' : '🤝 remiză') : p.randul_meu ? '👉 e rândul tău' : `așteptăm mutarea lui ${numeCu(p)}`}`)),
      h('div', { class: 'sah-prieten-btn' }, ...dreapta));
    const deschide = (p) => partidaPrieten(c, st, p.id);
    const raspunde = async (p, da) => {
      try {
        if (da) {
          await U.api(`/copii/${c.id}/sah/prieteni/${p.id}/accept`, {});
          return deschide(p);
        }
        await U.api(`/copii/${c.id}/sah/prieteni/${p.id}/refuz`, {});
        partideEcran(c, st);
      } catch (e) {
        partideEcran(c, st, e.message);
      }
    };
    const lista = [
      ...d.invitatii.map((p) => rand(p, h('button', { class: 'f-btn verde mic', onclick: () => raspunde(p, true) }, '✅ Joc'), h('button', { class: 'f-btn alb mic', onclick: () => raspunde(p, false) }, 'Nu'))),
      ...d.partide.map((p) => rand(p, h('button', { class: `f-btn ${p.randul_meu ? 'verde' : 'alb'} mic`, onclick: () => deschide(p) }, p.randul_meu ? '▶️ Mută' : '👀 Vezi'))),
      ...d.trimise.map((p) => rand(p, h('button', { class: 'f-btn alb mic', onclick: () => deschide(p) }, '⏳'))),
      ...d.terminate.slice(0, 3).map((p) => rand(p, h('button', { class: 'f-btn alb mic', onclick: () => deschide(p) }, '👀'))),
    ];
    loc.replaceChildren(
      ...lista,
      d.prieteni.length
        ? h('button', { class: 'sah-joc lat', onclick: () => invitaPrieten(c, st, d) }, h('span', { class: 'ic' }, '✉️'), h('b', {}, 'Invită un prieten la o partidă'),
          h('small', {}, 'Live, acum, sau pe rând, când aveți timp. Fără chat: doar reacții.'))
        : h('p', { class: 'sah-zilei-nota mic' }, 'Încă nu ai prieteni în aplicație. Îi adaugi din pagina „Prietenii mei”, cu codul de prieten.'),
    );
  })();
  return loc;
}

function invitaPrieten(c, st, d, mesaj = null) {
  let mod = 'live';
  let culoare = '?';
  const alege = (lista, val, set) => {
    const el = h('div', { class: 'sah-culori' }, ...lista.map(([v, t]) => {
      const b = h('button', { class: `sah-culoare${v === val ? ' ales' : ''}`, onclick: () => {
        set(v);
        el.querySelectorAll('.sah-culoare').forEach((x) => x.classList.toggle('ales', x === b));
      } }, t);
      return b;
    }));
    return el;
  };
  const trimite = async (x) => {
    try {
      const p = await U.api(`/copii/${c.id}/sah/prieteni`, { spre: x.id, mod, culoare });
      if (mod === 'live') return partidaPrieten(c, st, p.id);
      partideEcran(c, st, `Gata! ${x.first_name} vede invitația în Școala de șah. Când acceptă, partida apare la „Cu prietenii”.`);
    } catch (e) {
      invitaPrieten(c, st, d, e.message);
    }
  };
  U.pagina(
    bara('✉️ Invită un prieten', () => partideEcran(c, st)),
    vorbitor('poni', 'pioni', mesaj || 'Alege cum jucați și cu ce piese, apoi atinge prietenul. La o partidă live, el primește invitația pe loc.'),
    h('h2', { class: 'sah-titlu' }, 'Cum jucați?'),
    alege([['live', '⚡ Acum, live'], ['rand', '🐢 Pe rând']], mod, (v) => (mod = v)),
    h('p', { class: 'sah-zilei-nota mic' }, 'Live: jucați acum, amândoi deodată. Pe rând: fiecare mută când are timp, chiar și peste o zi.'),
    h('h2', { class: 'sah-titlu' }, 'Tu joci cu'),
    alege([['w', '⚪ Albele'], ['b', '⚫ Negrele'], ['?', '🎲 La întâmplare']], culoare, (v) => (culoare = v)),
    h('h2', { class: 'sah-titlu' }, 'Prietenul'),
    h('div', { class: 'sah-prieteni-alege' }, ...d.prieteni.map((x) => h('button', { class: 'sah-prieten-alege', onclick: () => trimite(x) }, h('span', { class: 'ic' }, x.gender === 'F' ? '👧' : '👦'), h('b', {}, x.nume)))),
  );
}

/** Partida cu un prieten: fiecare pe telefonul lui; starea vine de la server (cerere „lungă”). */
async function partidaPrieten(c, st, pid) {
  let d;
  let reactii = [];
  try {
    [d, { reactii }] = await Promise.all([U.api(`/copii/${c.id}/sah/prieteni/${pid}`), U.api(`/copii/${c.id}/sah/prieteni`)]);
  } catch (e) {
    return partideEcran(c, st, e.message);
  }
  const eu = d.eu;
  let poz = AI.startPartida();
  let sel = null;
  let trimit = false;
  let deschis = true;
  let vazuteReactii = d.reactii.at(-1)?.n || 0;
  const ceas = U.cronometruJoc(c, st.ramas, () => U.gataPeAzi(c), { tura: true });
  const pioni = vorbitor('poni', 'pioni', '');
  const tabla = tablaEl(poz, { atinge: (x) => atinge(x), intoarsa: eu === 'b' });
  const tura = h('div', { class: 'sah-tura' });
  const prieten = h('div', { class: 'sah-prieten-cap' });
  const bulaPrieten = h('div', { class: 'sah-reactie-primita' });
  const tavaSus = h('div', { class: 'sah-luate' });
  const tavaJos = h('div', { class: 'sah-luate' });
  const reactiiBara = h('div', { class: 'sah-reactii' }, ...reactii.map((r, i) => h('button', { class: 'sah-reactie', onclick: () => trimiteReactie(i) }, r)));
  const jos = h('div', { class: 'sah-actiuni' });
  const iesi = () => {
    deschis = false;
    ceas.opreste();
    partideEcran(c, st);
  };
  U.pagina(bara(`♟️ Cu ${numeCu(d)}`, iesi, ceas.pill), pioni, prieten, bulaPrieten, tura, tavaSus, h('div', { class: 'sah-loc' }, tabla.el), tavaJos, reactiiBara, jos);

  const rejoaca = () => {
    poz = AI.startPartida();
    for (const x of d.mutari) poz = R.muta(poz, R.gaseste(poz, x.de, x.la, x.promo));
  };
  const ultima = () => (d.mutari.length ? [R.idx(poz, d.mutari.at(-1).de), R.idx(poz, d.mutari.at(-1).la)] : null);
  function deseneaza(anim = null) {
    tabla.deseneaza(poz, { anim });
    const sah = d.stare === 'joc' && R.inSah(poz, poz.tura) ? [R.rege(poz, poz.tura)] : [];
    tabla.marcaje({ ales: sel, puncte: sel === null ? [] : R.legale(poz, sel).map((m) => m.la), ultima: ultima(), lum: sah });
    const l = luate(poz);
    const arata = (el, lista) => el.replaceChildren(...lista.map((p) => piesaEl(p)));
    arata(tavaJos, eu === 'w' ? l.w : l.b);
    arata(tavaSus, eu === 'w' ? l.b : l.w);
    prieten.replaceChildren(h('span', {}, `${eu === 'w' ? '⚫' : '⚪'} ${numeCu(d)}`), h('small', { class: d.el_conectat ? 'pe-loc' : '' }, d.el_conectat ? '🟢 e aici acum' : d.mod === 'rand' ? '🐢 pe rând' : '⚪ nu e pe partidă'));
    tura.textContent = d.stare === 'joc' ? (d.randul_meu ? '👉 Rândul tău' : `⏳ Mută ${numeCu(d)}…`) : '';
    tura.className = `sah-tura${d.randul_meu ? '' : ' negru'}`;
    reactiiBara.hidden = d.stare !== 'joc';
    const btn = [];
    if (d.stare === 'invitat') btn.push(h('button', { class: 'f-btn alb', onclick: () => renunta() }, d.eu_am_invitat ? '✖ Anulez invitația' : 'Nu acum'));
    if (d.stare === 'joc') btn.push(h('button', { class: 'f-btn alb', onclick: () => renunta() }, '🏳️ Renunț'));
    if (d.stare !== 'joc' && d.stare !== 'invitat') btn.push(h('button', { class: 'f-btn verde', onclick: iesi }, '♟️ Înapoi la partide'));
    jos.replaceChildren(...btn);
  }
  function spuneStarea() {
    if (d.stare === 'invitat') return pioni.spune(d.eu_am_invitat ? `Am trimis invitația. Așteptăm să accepte ${numeCu(d)}…` : `${numeCu(d)} te invită la o partidă!`, 'curios');
    if (d.stare === 'refuzat' || d.stare === 'expirat' || d.stare === 'anulat') return pioni.spune(d.stare === 'refuzat' ? `${numeCu(d)} nu poate juca acum. Încearcă mai târziu!` : d.stare === 'expirat' ? 'Invitația a expirat. Poate data viitoare!' : 'Invitația a fost anulată.', 'ganditor');
    if (d.stare === 'gata') {
      const cum = d.cum === 'mat' ? 'Șah mat! ' : d.cum === 'renunt' ? '' : d.cum === 'parasita' ? 'Partida a stat prea mult fără mutări. ' : '';
      if (d.castigat) {
        U.confetti?.();
        return pioni.spune(`${cum}Ai câștigat, ${c.first_name}!${d.bani ? ` Primești ${d.bani} bănuți!` : ''}${d.cum === 'renunt' ? ` ${numeCu(d)} a renunțat.` : ''}`, 'bravo');
      }
      if (d.castigat === false) return pioni.spune(`${cum}A câștigat ${numeCu(d)} de data asta. Joc frumos! Mai faceți o partidă?`, 'fericit');
      return pioni.spune(d.cum === 'parasita' ? `${cum}E remiză.` : AI.FINAL_TEXT[d.cum] || 'Remiză!', 'ganditor');
    }
    if (R.inSah(poz, poz.tura)) return pioni.spune(d.randul_meu ? 'Șah! Salvează-ți regele.' : `Ai dat șah! Acum mută ${numeCu(d)}.`);
    pioni.spune(d.randul_meu ? (d.mutari.length ? 'Rândul tău! Gândește-te bine.' : `Tu începi, ${c.first_name}! Ai albele.`) : `Așteptăm mutarea lui ${numeCu(d)}.${d.mod === 'rand' ? ' Poți ieși: partida te așteaptă aici.' : ''}`);
  }
  function primeste(nou) {
    const mutareNoua = nou.mutari.length !== d.mutari.length;
    const stareNoua = nou.stare !== d.stare;
    d = nou;
    if (mutareNoua) {
      rejoaca();
      sel = null;
    }
    for (const r of d.reactii.filter((x) => x.n > vazuteReactii)) {
      vazuteReactii = r.n;
      if (r.cine !== eu) {
        bulaPrieten.textContent = `${numeCu(d)}: ${reactii[r.r] || ''}`;
        bulaPrieten.classList.remove('nou');
        void bulaPrieten.offsetWidth;
        bulaPrieten.classList.add('nou');
      }
    }
    deseneaza(mutareNoua && d.mutari.length ? R.idx(poz, d.mutari.at(-1).la) : null);
    if (mutareNoua || stareNoua) spuneStarea();
  }
  async function urmareste() {
    while (deschis && document.body.contains(tabla.el) && ['invitat', 'joc'].includes(d.stare)) {
      try {
        const nou = await U.api(`/copii/${c.id}/sah/prieteni/${pid}?dupa=${d.ev}`);
        if (!deschis) return;
        primeste(nou);
      } catch {
        await new Promise((r) => setTimeout(r, 3000));
      }
    }
  }
  async function trimiteReactie(i) {
    try {
      primeste(await U.api(`/copii/${c.id}/sah/prieteni/${pid}/reactie`, { r: i }));
      bulaPrieten.textContent = `Tu: ${reactii[i]}`;
    } catch (e) {
      pioni.spune(e.message);
    }
  }
  function renunta() {
    if (d.stare === 'invitat') {
      U.api(`/copii/${c.id}/sah/prieteni/${pid}/refuz`, {}).then(primeste, () => {});
      return;
    }
    const fundal = h('div', { class: 'sah-promo-fundal' });
    const inchide = () => fundal.remove();
    fundal.append(h('div', { class: 'sah-promo' }, h('b', {}, 'Sigur vrei să renunți la partidă?'), h('div', { class: 'sah-renunt' },
      h('button', { class: 'f-btn rosu', onclick: () => (inchide(), U.api(`/copii/${c.id}/sah/prieteni/${pid}/renunt`, {}).then(primeste, () => {})) }, '🏳️ Da, renunț'),
      h('button', { class: 'f-btn alb', onclick: inchide }, 'Mai joc'))));
    document.body.append(fundal);
  }
  let atinge = async (x) => {
    if (d.stare !== 'joc' || !d.randul_meu || trimit) return;
    const p = poz.b[x];
    if (p && R.culoare(p) === eu) {
      sel = x;
      return deseneaza();
    }
    if (sel === null) return;
    const toate = R.legale(poz, sel).filter((m) => m.la === x);
    if (!toate.length) {
      tabla.marcaje({ ales: sel, puncte: R.legale(poz, sel).map((m) => m.la), gresit: x, ultima: ultima() });
      return pioni.spune(R.inSah(poz, eu) ? 'Regele e în șah! Alege o mutare care îl salvează.' : 'Piesa nu merge acolo. Uite unde poate merge.');
    }
    let m = toate[0];
    if (m.promo) {
      const ce = await alegePromo(eu === 'w');
      m = toate.find((y) => y.promo === ce);
    }
    trimit = true;
    // o arătăm imediat; dacă serverul nu o primește, revenim
    const inainte = poz;
    poz = R.muta(poz, m);
    sel = null;
    tabla.deseneaza(poz, { anim: m.la });
    try {
      primeste(await U.api(`/copii/${c.id}/sah/prieteni/${pid}/muta`, { de: R.nume(inainte, m.de), la: R.nume(inainte, m.la), promo: m.promo || null, n: d.mutari.length }));
    } catch (e) {
      poz = inainte;
      deseneaza();
      pioni.spune(e.message);
    }
    trimit = false;
  };
  rejoaca();
  deseneaza();
  spuneStarea();
  urmareste();
}

/** Deschis din invitația live (fereastra de oriunde din aplicație). */
export async function sahPrieten(c, unelte, pid) {
  U = unelte;
  incarcaCss();
  let st;
  try {
    st = await U.api(`/copii/${c.id}/sah`);
  } catch {
    return sahEcran(c, unelte);
  }
  colectie = { tabla: st.colectie.tabla, piese: st.colectie.piese };
  partidaPrieten(c, st, pid);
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
    vorbitor('poni', 'pioni', mesaj || 'Alege-ți tabla și piesele preferate. Cele noi le cumperi cu bănuții din lecții și din Războiul pionilor.'),
    h('h2', { class: 'sah-titlu' }, 'Table'),
    h('div', { class: 'sah-obiecte' }, ...col.table.map((x) => obiect('tabla', x, x.id === col.tabla, mini(x.id, col.piese)))),
    h('h2', { class: 'sah-titlu' }, 'Seturi de piese'),
    h('div', { class: 'sah-obiecte' }, ...col.seturi.map((x) => obiect('piese', x, x.id === col.piese, mini(col.tabla, x.id)))),
  );
}

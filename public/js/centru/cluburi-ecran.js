// 🖥️ Clubul de șah pe proiector (încărcat la nevoie din cluburi.js): lecțiile Școlii de șah a lui Poni și problemele zilei,
// pe tabla mare, pas cu pas. Animatorul citește textul; un copil vine la ecran și arată mutarea; „👀 Arată răspunsul”
// luminează căsuța sau mutarea bună. Aceleași lecții și probleme ca în aplicația pentru acasă (sah-scoala.mjs,
// sah-probleme.mjs), cu aceleași reguli (sah-reguli.mjs). Fără voce, fără puncte și fără nimic salvat despre copii.
import { h } from '../ui.js';
import * as R from '../sah-reguli.mjs';
import * as S from '../sah-scoala.mjs';
import { NIVELURI, PROBLEME } from '../sah-probleme.mjs';

const PIESE = { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' };
const SVG = 'http://www.w3.org/2000/svg';
const mare = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const text = (t) => String(t || '').replaceAll('{nume}', 'prieteni');

/** Tabla: albul jos, literele și cifrele pe margine; marcaje = { lum, puncte, stea, sol, sageti: [[de, la]] } (indici). */
export function tabla(poz, mk = {}) {
  const lum = new Set(mk.lum || []);
  const puncte = new Set(mk.puncte || []);
  const sol = new Set(mk.sol || []);
  const casute = [];
  for (let y = poz.h - 1; y >= 0; y--) {
    for (let x = 0; x < poz.w; x++) {
      const i = y * poz.w + x;
      const p = poz.b[i];
      casute.push(h('div', { class: `kc-c ${R.inchisa(poz, i) ? 'inchisa' : 'deschisa'}${lum.has(i) ? ' lum' : ''}${sol.has(i) ? ' sol' : ''}`, title: R.nume(poz, i) },
        p ? h('span', { class: `kc-p ${R.culoare(p) === 'w' ? 'alba' : 'neagra'}`, 'aria-label': `${R.NUME[R.tip(p)]} ${R.culoare(p) === 'w' ? 'alb' : 'negru'}` }, `${PIESE[R.tip(p)]}\uFE0E`) : null,
        puncte.has(i) ? h('span', { class: `kc-punct${p ? ' ia' : ''}`, 'aria-hidden': 'true' }) : null,
        mk.stea === i ? h('span', { class: 'kc-stea', 'aria-label': 'steluța' }, '⭐') : null,
        y === 0 ? h('span', { class: 'kc-lit', 'aria-hidden': 'true' }, String.fromCharCode(97 + x)) : null,
        x === 0 ? h('span', { class: 'kc-cif', 'aria-hidden': 'true' }, String(y + 1)) : null));
    }
  }
  const el = h('div', { class: 'kc-tabla', style: { '--w': poz.w, '--h': poz.h }, role: 'img', 'aria-label': `Tabla de ${poz.w} pe ${poz.h}` }, ...casute);
  if (mk.sageti?.length) {
    const s = document.createElementNS(SVG, 'svg');
    s.setAttribute('class', 'kc-sageti');
    s.setAttribute('viewBox', `0 0 ${poz.w} ${poz.h}`);
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<defs><marker id="kc-varf" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker></defs>';
    const centru = (i) => [(i % poz.w) + 0.5, poz.h - 1 - Math.floor(i / poz.w) + 0.5];
    for (const [de, la] of mk.sageti) {
      const [x1, y1] = centru(de);
      const [x2, y2] = centru(la);
      const l = document.createElementNS(SVG, 'line');
      for (const [k, v] of Object.entries({ x1, y1, x2, y2, stroke: '#2563eb', 'stroke-width': 0.14, 'stroke-linecap': 'round', opacity: 0.85, 'marker-end': 'url(#kc-varf)' })) l.setAttribute(k, v);
      s.append(l);
    }
    el.append(s);
  }
  return el;
}

/** Mutarea bună a unei sarcini cu o singură mutare (mat, șah, scapă, ia fără să pierzi…). */
function solutie(pp, poz) {
  for (const m of R.legale(poz)) if (S.verifica(pp, { de: m.de, la: m.la, promo: m.promo })) return m;
  return null;
}

/** Ce se vede la un pas: marcajele de la început și, la sarcini, răspunsul. */
function pasul(pp) {
  const poz = S.pozitie(pp);
  const ix = (s) => R.idx(poz, s);
  const mk = { lum: (pp.lumineaza || []).map(ix), sageti: (pp.sageti || []).map(([a, b]) => [ix(a), ix(b)]) };
  if (pp.arataMutare) mk.sageti.push(pp.arataMutare.map(ix));
  if (pp.mutariDin) mk.puncte = R.legale(poz, ix(pp.mutariDin), { pastreaza: true }).map((m) => m.la);
  if (pp.stea) mk.stea = ix(pp.stea);
  if (pp.tip === 'du') mk.stea = ix(pp.tinta);
  if (pp.tip === 'kooli' && pp.mutare) mk.sageti.push(pp.mutare.map(ix));
  let raspuns = null;
  if (S.eSarcina(pp)) {
    if (pp.tip === 'casuta') raspuns = { mk: { lum: [ix(pp.tinta)] }, text: `Căsuța ${pp.tinta}.` };
    else if (pp.tip === 'atinge') {
      const m = R.legale(poz, ix(pp.piesa), { pastreaza: true });
      raspuns = { mk: { puncte: m.map((x) => x.la) }, text: `${m.length} ${m.length === 1 ? 'căsuță' : 'căsuțe'}.` };
    } else if (pp.tip === 'alege') raspuns = { varianta: pp.corect, text: `Răspunsul: ${pp.variante[pp.corect]}.` };
    else if (pp.tip === 'kooli') {
      const bun = pp.corect ?? !!R.gaseste(poz, pp.mutare[0], pp.mutare[1]);
      raspuns = { text: pp.dece || (bun ? 'Bine!' : 'Greșit!') };
    } else if (pp.tip === 'du' || pp.tip === 'ia') raspuns = { text: pp.tip === 'du' ? `Un copil vine la tablă și duce piesa la steluță, în cel mult ${pp.max} mutări.` : `Un copil vine la tablă și ia toate piesele negre, în cel mult ${pp.max} mutări.` };
    else {
      const m = solutie(pp, poz);
      raspuns = m ? { mk: { sol: [m.de, m.la], sageti: [[m.de, m.la]] }, text: `${mare(R.inCuvinte(poz, m))}.` } : { text: 'Lăsați copiii să caute împreună.' };
    }
  }
  return { poz, mk, raspuns, t: text(pp.t), variante: pp.tip === 'alege' ? pp.variante : null };
}

/** Pașii de pe ecran: lecțiile (toți pașii lor) și problemele zilei de pe un nivel (de la un loc ales la întâmplare). */
export function pasi(arata, rnd = Math.random) {
  const lista = [];
  for (const id of arata.lectii || []) {
    const l = S.LECTIE[id];
    if (!l) continue;
    const pp = S.pasiCuPozitie(l);
    pp.forEach((p, k) => lista.push({ eticheta: `${l.icon} ${l.titlu} · ${k + 1} din ${pp.length}`, pp: p }));
  }
  const pr = arata.probleme;
  if (pr && NIVELURI[pr.nivel - 1]) {
    const nv = NIVELURI[pr.nivel - 1];
    const toate = PROBLEME[pr.nivel - 1];
    const start = Math.floor(rnd() * toate.length);
    const cate = Math.min(pr.cate || 5, toate.length);
    for (let k = 0; k < cate; k++) {
      const [fen, tip] = toate[(start + k) % toate.length];
      const t = typeof nv.text === 'string' ? nv.text : nv.text[tip];
      lista.push({ eticheta: `${nv.icon} ${nv.titlu} · problema ${k + 1} din ${cate}`, pp: { tip, t, poz: { fen } } });
    }
  }
  return lista;
}

/** Deschide ecranul peste pagină. */
export function peProiector(arata, titlu) {
  const lista = pasi(arata);
  if (!lista.length) throw new Error('Nu am găsit lecțiile acestei ședințe.');
  let i = 0;
  const scena = h('div', { class: 'ac-scena kc-scena', 'aria-live': 'polite' });
  const progres = h('div', { class: 'ac-progres' });
  const inapoi = h('button', { class: 'ac-nav', type: 'button', 'aria-label': 'Înapoi', onclick: () => { if (i > 0) { i -= 1; arataPas(); } } }, '←');
  const inainte = h('button', { class: 'ac-nav ac-inainte', type: 'button', 'aria-label': 'Înainte', onclick: () => { if (i < lista.length - 1) { i += 1; arataPas(); } } }, '→');
  const ecran = h('div', { class: 'ac-ecran kc-ecran', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Pe proiector: ${titlu}` },
    h('div', { class: 'ac-sus' },
      h('span', { class: 'ac-titlu' }, titlu), h('span', { class: 'ac-spatiu' }),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => { const r = document.fullscreenElement ? document.exitFullscreen() : ecran.requestFullscreen?.(); r?.catch?.(() => {}); } }, '⛶ Tot ecranul'),
      h('button', { class: 'ac-mic', type: 'button', onclick: () => gata() }, '✕ Închide')),
    scena,
    h('div', { class: 'ac-jos' }, inapoi, progres, inainte));
  const taste = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); inainte.click(); } else if (e.key === 'ArrowLeft') inapoi.click();
    else if (e.key === 'Escape' && !document.fullscreenElement) gata();
  };
  function gata() {
    document.removeEventListener('keydown', taste);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ecran.remove();
    document.body.classList.remove('ac-deschis');
  }
  function arataPas() {
    const x = lista[i];
    const p = pasul(x.pp);
    progres.replaceChildren(...(lista.length <= 30 ? lista.map((_, k) => h('span', { class: `ac-punct${k === i ? ' acum' : k < i ? ' gata' : ''}` })) : [h('span', { class: 'kc-numar' }, `${i + 1} din ${lista.length}`)]));
    inapoi.disabled = i === 0;
    inainte.disabled = i === lista.length - 1;
    const loc = h('div', { class: 'kc-tabla-loc' }, tabla(p.poz, p.mk));
    const rasp = h('p', { class: 'ac-raspuns kc-raspuns', role: 'status' });
    const variante = p.variante ? h('ol', { class: 'kc-variante', type: 'A' }, ...p.variante.map((v) => h('li', {}, v))) : null;
    const buton = p.raspuns ? h('button', { class: 'ac-mic kc-arata', type: 'button', onclick: () => {
      rasp.textContent = p.raspuns.text;
      rasp.classList.add('bine');
      if (p.raspuns.mk) loc.replaceChildren(tabla(p.poz, { ...p.mk, ...p.raspuns.mk, sageti: [...(p.mk.sageti || []), ...(p.raspuns.mk.sageti || [])] }));
      if (p.raspuns.varianta != null) variante?.children[p.raspuns.varianta]?.classList.add('bine');
      buton.disabled = true;
    } }, '👀 Arată răspunsul') : null;
    scena.replaceChildren(h('div', { class: 'kc-pas' }, loc,
      h('div', { class: 'kc-text' }, h('p', { class: 'kc-eticheta' }, x.eticheta), h('p', { class: 'ac-mare kc-mare' }, p.t), variante, buton, rasp)));
  }
  document.addEventListener('keydown', taste);
  document.body.classList.add('ac-deschis');
  document.body.append(ecran);
  arataPas();
  inainte.focus();
}

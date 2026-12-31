// 🧩 Codez cu Kooli: ecranele (aceleași acasă, 6–10 ani, și la cei mici, 3–6 ani, unde apare doar grădinița).
//  - hub: clasele (grădiniță → clasa a IV-a), capitolele clasei cu progresul, 🎨 Atelierul liber;
//  - lecția capitolului: Kooli explică blocul nou, pas cu pas, și îl arată pe hartă (programul rulează singur);
//  - exercițiul: harta (sau roboțelul care dansează), blocurile de pus, programul copilului, ▶ Pornește, 💡 Ajutor;
//  - atelierul liber: codează ce vrea, fără verificare.
// Blocurile se pun atingându-le (fără tras cu degetul): intră acolo unde e linia de inserare; un bloc atins se alege,
// iar următorul intră după el. Verificarea e în motor.mjs, iar serverul o refă înainte să dea bănuții.
import { h, svgEl } from '../ui.js';
import * as Kooli from '../kooli.js';
import * as M from './motor.mjs';
import { CLASE_CODARE, EXERCITII, clasaPentru } from './niveluri.mjs';
import { hartaSvg, actorSvg, robotMare, ICON_BLOC, ICON_COND, ROT, C_CASUTA } from './desen.mjs';
import { SCOP, MOTIV, BRAVO, STELE_TXT, VORBE } from './texte.mjs';

let U = null; // { copil, api, spune, kooli, inapoi, confetti, mic, clasa }
let ST = null; // starea de la server: { rezolvate: { id: stele }, coins, bani_azi, plafon, testare }
let RAD = null;
let VITEZA = 1; // 0 încet, 1 normal, 2 repede
let OPRIT = false; // ⏹ Oprește: animația se oprește la pasul următor
const rc = (el, ...x) => el.replaceChildren(...x.flat().filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
// Kooli vorbește doar cu propoziții înregistrate; un mesaj din mai multe propoziții fixe se spune pe bucăți, una după alta
let randZi = 0;
const zi = async (t) => {
  const r = ++randZi;
  for (const x of [t].flat().filter(Boolean)) {
    if (r !== randZi) return;
    try { await U.spune?.(x); } catch { /* fără voce */ }
  }
};
const durata = () => [800, 480, 230][VITEZA];
const ic = (svg, cls = 'cd-ic') => h('span', { class: cls, html: svg || '' });
const cheieLectie = (id) => `codare:lectie:${U.copil.id}:${id}`;
const vazutLectia = (id) => { try { return !!localStorage.getItem(cheieLectie(id)); } catch { return false; } };
const notezLectia = (id) => { try { localStorage.setItem(cheieLectie(id), '1'); } catch { /* fără stocare */ } };

function incarcaCss() {
  if (document.querySelector('link[href="/css/codare.css"]')) return;
  document.head.append(h('link', { rel: 'stylesheet', href: '/css/codare.css' }));
}

/** Kooli cu bula lui; .spune(text) schimbă bula și o rostește. */
function kooliBula(text, { mic = false } = {}) {
  const bula = h('div', { class: 'cd-bula' }, [text].flat().join(' '));
  let ultim = text;
  const img = U.kooli ? U.kooli(mic ? 52 : 64) : null;
  const el = h('div', { class: 'cd-kooli' }, img ? h('div', { class: 'cd-kooli-img' }, img) : null, bula,
    U.spune ? h('button', { class: 'cd-asculta', type: 'button', 'aria-label': 'Ascultă', onclick: () => zi(ultim) }, '🔊') : null);
  el.spune = (t, { tacut = false } = {}) => {
    bula.textContent = [t].flat().join(' ');
    ultim = t;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (!tacut) zi(t);
  };
  return el;
}
const bara = (titlu, inapoi) => h('div', { class: 'cd-bara' },
  h('button', { class: 'cd-btn alb mic', type: 'button', 'aria-label': 'Înapoi', onclick: () => { OPRIT = true; inapoi(); } }, '←'),
  h('div', { class: 'cd-titlu' }, titlu),
  !U.mic && ST ? h('span', { class: 'cd-pill' }, `💰 ${ST.coins ?? 0}`) : h('span'));

// ---------------------------------------------------------------- pornirea și hub-ul
/** Deschide Codez cu Kooli în `radacina`. unelte: { copil, api, spune, kooli(px), inapoi, confetti, mic, clasa }. */
export async function codareEcran(radacina, unelte) {
  // implicit: poza lui Kooli și doar vocea lui înregistrată (niciodată vocea dispozitivului)
  U = {
    spune: (t) => Kooli.spuneText(t, { voce: 'M' }),
    kooli: (px) => h('img', { src: Kooli.pozaKooli(unelte.copil), alt: 'Kooli', width: px, height: px, draggable: 'false' }),
    ...unelte,
  };
  RAD = radacina;
  incarcaCss();
  RAD.classList.add('cd-rad');
  rc(RAD, h('p', { class: 'cd-incarca' }, 'Se încarcă…'));
  try {
    ST = await U.api(`/copii/${U.copil.id}/codare`);
  } catch (e) {
    ST = { rezolvate: {}, coins: 0, eroare: e.message };
  }
  const recomandat = U.mic ? 'g' : clasaPentru(U.clasa ?? ST.clasa);
  if (U.deschide && EXERCITII[U.deschide]) return joc(EXERCITII[U.deschide]); // direct la un exercițiu (verificări)
  hub(recomandat, true);
}

const clase = () => (U.mic ? CLASE_CODARE.filter((c) => c.id === 'g') : CLASE_CODARE);
const rezolvat = (id) => ST.rezolvate?.[id] || 0;
const nrRezolvate = (cap) => cap.exercitii.filter((e) => rezolvat(e.id)).length;
const steleCap = (cap) => cap.exercitii.reduce((s, e) => s + rezolvat(e.id), 0);
function capDeschis(cls, k) {
  if (ST.testare || k === 0) return true;
  const ant = cls.capitole[k - 1];
  return nrRezolvate(ant) >= Math.ceil(ant.exercitii.length * 0.6);
}
const exDeschis = (cap, k) => ST.testare || k === 0 || !!rezolvat(cap.exercitii[k - 1].id);

function hub(idClasa, primaData = false) {
  const cls = clase().find((c) => c.id === idClasa) || clase()[0];
  const total = Object.keys(ST.rezolvate || {}).length;
  const kooli = kooliBula(total ? VORBE.revenire : VORBE.salut);
  const tab = (c) => h('button', { class: `cd-tab${c.id === cls.id ? ' ales' : ''}`, type: 'button', style: { '--cul': c.culoare }, onclick: () => hub(c.id) },
    h('b', {}, c.nume), h('small', {}, c.varsta));
  const capitol = (cap, k) => {
    const des = capDeschis(cls, k);
    const n = nrRezolvate(cap);
    return h('button', { class: `cd-capitol${des ? '' : ' incuiat'}${n === cap.exercitii.length ? ' gata' : ''}`, type: 'button', style: { '--cul': cls.culoare },
      onclick: () => (des ? (vazutLectia(cap.id) ? capitolEcran(cls, cap) : lectie(cls, cap, 0)) : kooli.spune(VORBE.incuiat)) },
    h('span', { class: 'cd-capitol-nr' }, des ? String(k + 1) : '🔒'),
    h('span', { class: 'cd-capitol-txt' }, h('b', {}, cap.nume), h('small', {}, `${n} din ${cap.exercitii.length} exerciții · ⭐ ${steleCap(cap)}`),
      h('span', { class: 'cd-bara-progres' }, h('span', { style: { width: `${Math.round((100 * n) / cap.exercitii.length)}%` } }))));
  };
  rc(RAD,
    bara('🧩 Codez cu Kooli', () => U.inapoi()),
    kooli,
    clase().length > 1 ? h('div', { class: 'cd-taburi' }, ...clase().map(tab)) : null,
    h('div', { class: 'cd-capitole' }, ...cls.capitole.map(capitol)),
    h('button', { class: 'cd-atelier-btn', type: 'button', onclick: () => atelier(cls) },
      h('span', { class: 'cd-atelier-ic' }, '🎨'), h('span', {}, h('b', {}, 'Atelierul liber'), h('small', {}, 'Codezi ce vrei tu: mașinuța, creionul sau dansul roboțelului'))),
    ST.eroare ? h('p', { class: 'cd-mic' }, `Progresul nu s-a putut încărca: ${ST.eroare}`) : null,
    !U.mic ? h('p', { class: 'cd-mic' }, `💰 Primești un bănuț pentru fiecare exercițiu rezolvat prima dată (cel mult ${ST.plafon ?? 10} pe zi).${ST.testare ? ' 🧪 Pe perioada testării, toate capitolele sunt deschise.' : ''}`) : null,
  );
  if (primaData) zi(total ? VORBE.revenire : VORBE.salut);
}

function capitolEcran(cls, cap) {
  const kooli = kooliBula(`${cap.nume}: ${nrRezolvate(cap)} din ${cap.exercitii.length} exerciții rezolvate.`);
  const tile = (e, k) => {
    const des = exDeschis(cap, k);
    const s = rezolvat(e.id);
    return h('button', { class: `cd-ex${des ? '' : ' incuiat'}${s ? ' gata' : ''}`, type: 'button', style: { '--cul': cls.culoare },
      onclick: () => (des ? joc(e) : kooli.spune(VORBE.incuiatEx)), 'aria-label': `Exercițiul ${k + 1}` },
    h('b', {}, des ? String(k + 1) : '🔒'), h('span', { class: 'cd-ex-stele' }, s ? '★'.repeat(s) + '☆'.repeat(3 - s) : ''));
  };
  rc(RAD,
    bara(`${cap.nume}`, () => hub(cls.id)),
    kooli,
    h('button', { class: 'cd-btn mov lat', type: 'button', onclick: () => lectie(cls, cap, 0) }, '📖 Lecția: cum funcționează'),
    h('div', { class: 'cd-exercitii' }, ...cap.exercitii.map(tile)),
  );
}

// ---------------------------------------------------------------- lecția, pas cu pas
function lectie(cls, cap, i) {
  OPRIT = true;
  setTimeout(() => { OPRIT = false; }, 60);
  const pas = cap.lectie[i];
  const ultim = i === cap.lectie.length - 1;
  const kooli = kooliBula(pas.t);
  const zona = h('div', { class: 'cd-demo' });
  let scena = null;
  if (pas.demo) {
    scena = scenaPentru(pas.demo, 0);
    const prog = M.citeste(pas.demo.sol);
    zona.append(scena.el, h('div', { class: 'cd-prog cd-prog-demo' }, programEl(prog, { citire: true })));
    const arata = async () => {
      scena.reset();
      await pauza(500);
      await scena.anima(M.ruleaza(prog, scena.harta?.harta || null, scena.harta?.dir).pasi, zona);
    };
    zona.append(h('button', { class: 'cd-btn alb mic', type: 'button', onclick: arata }, '▶ Arată din nou'));
    setTimeout(arata, 900);
  }
  rc(RAD,
    bara(`📖 ${cap.nume} · ${i + 1}/${cap.lectie.length}`, () => (vazutLectia(cap.id) ? capitolEcran(cls, cap) : hub(cls.id))),
    kooli,
    zona,
    h('div', { class: 'cd-rand' },
      i > 0 ? h('button', { class: 'cd-btn alb', type: 'button', onclick: () => lectie(cls, cap, i - 1) }, '◀ Înapoi') : h('span'),
      h('button', { class: 'cd-btn verde', type: 'button', onclick: () => {
        if (!ultim) return lectie(cls, cap, i + 1);
        notezLectia(cap.id);
        const prim = cap.exercitii.find((e, k) => exDeschis(cap, k) && !rezolvat(e.id));
        return prim ? joc(prim) : capitolEcran(cls, cap);
      } }, ultim ? 'Hai la exerciții! ▶' : 'Mai departe ▶')),
  );
  zi(pas.t);
}

// ---------------------------------------------------------------- scena: harta sau scena de dans
/** Scena unui exercițiu (harta j). Întoarce { el, harta, reset(), anima(pasi, zonaProgram) }. */
function scenaPentru(ex, j = 0, { model = null } = {}) {
  if (ex.tip === 'dans') return scenaDans(ex, model);
  const hh = M.harti(ex)[j] || M.harti(ex)[0];
  const el = h('div', { class: `cd-scena ${ex.actor}` });
  let L;
  let actor;
  let unghi = 0;
  const pune = (x, y, dir, fara = false) => {
    const tinta = ROT[dir];
    let d = ((tinta - unghi) % 360 + 540) % 360 - 180; // cel mai scurt drum de rotire
    unghi += d;
    actor.style.transition = fara ? 'none' : `transform ${durata() * 0.85}ms ease`;
    actor.style.transform = `translate(${x * C_CASUTA + 20}px, ${y * C_CASUTA + 20}px)`;
    const rot = actor.querySelector(ex.actor === 'robot' ? '.cd-sageata' : '.cd-rot');
    if (rot) {
      rot.style.transition = fara ? 'none' : `transform ${durata() * 0.7}ms ease`;
      rot.style.transform = `rotate(${unghi}deg)`;
    }
  };
  const vopseste = (x, y) => {
    if (ex.actor !== 'creion') return;
    const g = el.querySelector('.cd-vopsit');
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    Object.entries({ x: x * C_CASUTA + 3, y: y * C_CASUTA + 3, width: 34, height: 34, rx: 7, fill: '#8b5cf6', class: 'cd-pata' }).forEach(([k, v]) => r.setAttribute(k, v));
    g.append(r);
  };
  const reset = () => {
    L = M.lume(hh.harta, hh.dir);
    el.replaceChildren(svgEl(hartaSvg(L, ex.actor)));
    const loc = el.querySelector('.cd-actor-loc');
    loc.innerHTML = ex.actor === 'robot'
      ? `<g class="cd-actor">${actorSvg('robot')}</g>`
      : `<g class="cd-actor"><g class="cd-rot">${actorSvg(ex.actor)}</g></g>`;
    actor = loc.querySelector('.cd-actor');
    unghi = ROT[hh.dir];
    pune(L.x, L.y, hh.dir, true);
    vopseste(L.x, L.y);
  };
  reset();
  const anima = async (pasi, zonaProg) => {
    let ultimNod = null;
    for (const p of pasi) {
      if (OPRIT) break;
      if (p.nod != null && zonaProg) {
        zonaProg.querySelectorAll('.ruleaza').forEach((x) => x.classList.remove('ruleaza'));
        zonaProg.querySelector(`[data-id="${p.nod}"]`)?.classList.add('ruleaza');
        ultimNod = p.nod;
      }
      if (p.t === 'mers') {
        pune(p.x, p.y, p.dir);
        await pauza(durata());
      } else if (p.t === 'rot') {
        pune(...pozitie(actor), p.dir);
        await pauza(durata() * 0.8);
      } else if (p.t === 'vopsit') vopseste(p.x, p.y);
      else if (p.t === 'stea') el.querySelector(`.cd-stea[data-k="${p.x},${p.y}"]`)?.classList.add('luata');
      else if (p.t === 'bec') el.querySelector(`.cd-bec[data-k="${p.x},${p.y}"]`)?.classList.add('aprins');
      else if (p.t === 'act') {
        actor.classList.remove('cd-clipeste');
        void actor.getBBox?.();
        actor.classList.add('cd-clipeste');
        await pauza(durata() * 0.8);
      } else if (p.t === 'test') await pauza(durata() * 0.35);
      else if (p.t === 'bum') {
        if (p.dir != null) pune(...pozitie(actor), p.dir);
        actor.classList.add('cd-bum');
        await pauza(durata() + 200);
      }
    }
    void ultimNod;
  };
  // poziția curentă (căsuța), din transform
  const pozitie = (a) => {
    const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(a.style.transform);
    return m ? [(Number(m[1]) - 20) / C_CASUTA, (Number(m[2]) - 20) / C_CASUTA] : [0, 0];
  };
  return { el, harta: hh, reset, anima };
}

const POZE_DANS = { M: 'Ridică mâinile', J: 'Sare', T: 'Se învârte', B: 'Bate din palme', W: 'Salută', S: 'Plecăciune', A: 'Aprinde becul' };
function scenaDans(ex, cuModel) {
  const el = h('div', { class: 'cd-scena dans' });
  const model = ex.model ? h('div', { class: 'cd-dans-model' }, h('div', { class: 'cd-eticheta' }, 'Modelul'), svgEl(robotMare('#fca5a5', 'roboțelul-model'))) : null;
  const eu = h('div', { class: 'cd-dans-eu' }, h('div', { class: 'cd-eticheta' }, ex.model ? 'Roboțelul tău' : 'Roboțelul'), svgEl(robotMare('#60a5fa', 'roboțelul tău')));
  const sir = h('div', { class: 'cd-dans-sir' });
  el.append(h('div', { class: 'cd-dans-scena' }, model, eu), sir);
  const misca = async (cine, a) => {
    const s = cine.querySelector('svg');
    s.classList.remove(...[...s.classList].filter((c) => c.startsWith('cd-p-')));
    void s.getBBox?.();
    s.classList.add(`cd-p-${a}`);
    await pauza(Math.max(650, durata() * 1.4));
    s.classList.remove(`cd-p-${a}`);
    await pauza(120);
  };
  const reset = () => sir.replaceChildren();
  const arataModel = async () => {
    reset();
    for (const a of ex.model || '') {
      sir.append(h('span', { class: 'cd-dans-pas', title: POZE_DANS[a] }, ic(ICON_BLOC[a])));
      await misca(model, a);
    }
  };
  const anima = async (pasi, zonaProg) => {
    reset();
    let k = 0;
    for (const p of pasi) {
      if (OPRIT) break;
      if (p.nod != null && zonaProg) {
        zonaProg.querySelectorAll('.ruleaza').forEach((x) => x.classList.remove('ruleaza'));
        zonaProg.querySelector(`[data-id="${p.nod}"]`)?.classList.add('ruleaza');
      }
      if (p.t === 'act') {
        const bun = !ex.model || ex.model[k] === p.a;
        sir.append(h('span', { class: `cd-dans-pas${bun ? '' : ' rau'}`, title: POZE_DANS[p.a] }, ic(ICON_BLOC[p.a])));
        await misca(eu, p.a);
        k++;
        if (!bun || (ex.model && k > ex.model.length)) break;
      } else if (p.t === 'test') await pauza(durata() * 0.3);
    }
  };
  void cuModel;
  return { el, harta: null, reset, anima, arataModel };
}

// ---------------------------------------------------------------- programul: desenat din noduri
/**
 * Programul copilului, ca blocuri puse unul sub altul. o: { citire, loc (linia de inserare), ales (id), laAtingere(loc, nod),
 * laNumar(nod, +1|-1), laConditie(nod), conditii, mic }.
 */
function programEl(p, o = {}) {
  const lista = (l, numeLista, cale) => {
    const el = h('div', { class: 'cd-lista' });
    const linia = () => h('div', { class: 'cd-linie', 'aria-hidden': 'true' });
    const aici = (i) => o.loc && o.loc.lista === numeLista && String(o.loc.cale) === String(cale) && o.loc.i === i;
    l.forEach((x, i) => {
      if (aici(i)) el.append(linia());
      el.append(blocEl(x, i, numeLista, cale));
    });
    if (aici(l.length)) el.append(linia());
    if (!o.citire) {
      el.append(h('button', { class: `cd-slot${aici(l.length) ? ' activ' : ''}`, type: 'button', 'aria-label': 'Pune aici',
        onclick: (ev) => { ev.stopPropagation(); o.laAtingere?.({ lista: numeLista, cale, i: l.length }, null); } }, l.length ? '+' : '+ pune aici'));
    }
    return el;
  };
  const blocEl = (x, i, numeLista, cale) => {
    const B = M.BLOCURI[x.b];
    const atinge = (ev) => { ev.stopPropagation(); o.laAtingere?.({ lista: numeLista, cale, i: i + 1 }, x); };
    const cls = `cd-bloc cul-${B.cul}${o.ales === x.id ? ' ales' : ''}`;
    const eticheta = o.mic ? null : h('span', { class: 'cd-bloc-txt' }, B.nume);
    if (B.tip === 'repeta' || B.tip === 'pana' || B.tip === 'daca') {
      const cap = h('div', { class: 'cd-bloc-cap', onclick: atinge }, ic(ICON_BLOC[x.b]));
      if (B.tip === 'repeta') {
        cap.append(h('span', { class: 'cd-bloc-txt' }, 'Repetă'),
          o.citire ? null : h('button', { class: 'cd-nr-btn', type: 'button', 'aria-label': 'Mai puțin', onclick: (ev) => { ev.stopPropagation(); o.laNumar?.(x, -1); } }, '−'),
          h('b', { class: 'cd-nr' }, String(x.n)),
          o.citire ? null : h('button', { class: 'cd-nr-btn', type: 'button', 'aria-label': 'Mai mult', onclick: (ev) => { ev.stopPropagation(); o.laNumar?.(x, 1); } }, '+'),
          h('span', { class: 'cd-bloc-txt' }, 'ori'));
      } else if (B.tip === 'pana') {
        cap.append(h('span', { class: 'cd-bloc-txt' }, 'Repetă până la țintă'));
      } else {
        const C = M.CONDITII[x.c];
        cap.append(h('span', { class: 'cd-bloc-txt' }, 'Dacă'),
          h('button', { class: 'cd-cond', type: 'button', disabled: !!o.citire, onclick: (ev) => { ev.stopPropagation(); o.laConditie?.(x); } }, ic(ICON_COND[x.c], 'cd-ic mic'), C.nume));
      }
      const corp = B.tip === 'daca' ? x.da : x.corp;
      const el = h('div', { class: `${cls} cd-c`, 'data-id': x.id }, cap, h('div', { class: 'cd-corp-c' }, lista(corp, numeLista, [...cale, i, B.tip === 'daca' ? 'da' : 'corp'])));
      if (B.tip === 'daca' && B.altfel) {
        el.append(h('div', { class: 'cd-bloc-cap altfel', onclick: atinge }, h('span', { class: 'cd-bloc-txt' }, 'altfel')),
          h('div', { class: 'cd-corp-c' }, lista(x.nu, numeLista, [...cale, i, 'nu'])));
      }
      el.append(h('div', { class: 'cd-bloc-coada' }));
      return el;
    }
    return h(o.citire ? 'div' : 'button', { class: cls, type: o.citire ? null : 'button', 'data-id': x.id, onclick: o.citire ? null : atinge, 'aria-label': B.nume }, ic(ICON_BLOC[x.b]), eticheta);
  };
  const el = h('div', { class: 'cd-program' }, lista(p.main, 'main', []));
  if (p.fn) {
    el.append(h('div', { class: 'cd-fn-titlu' }, ic(ICON_BLOC.fn), ' Blocul meu face așa:'), h('div', { class: 'cd-fn' }, lista(p.fn, 'fn', [])));
  }
  return el;
}

// ---------------------------------------------------------------- exercițiul
function scopul(ex) {
  if (ex.dat) return SCOP.repara;
  if (ex.tip === 'dans') return SCOP.dans;
  if (ex.tip === 'desen') return SCOP.desen;
  const h0 = (ex.harta || ex.harti[0].harta).join('');
  const becuri = h0.includes('b');
  const stele = h0.includes('*');
  const tinta = h0.includes('G');
  const s = becuri ? (tinta ? SCOP.becuriTinta : SCOP.becuri) : stele ? SCOP.stele[ex.actor] || SCOP.stele.masina : SCOP.drum[ex.actor] || SCOP.drum.masina;
  return ex.harti ? [s, SCOP.doua] : s;
}
function conditiiPermise(ex) {
  const s = new Set((ex.sol.match(/\?(.)/g) || []).map((x) => x[1]));
  if (['F', 'L', 'R'].some((c) => s.has(c))) ['F', 'L', 'R'].forEach((c) => s.add(c));
  if (!s.size) ['F', 'L', 'R'].forEach((c) => s.add(c));
  return [...s];
}
const capitolul = (ex) => {
  for (const cls of CLASE_CODARE) for (const cap of cls.capitole) if (cap.id === ex.capitol) return { cls, cap };
  return {};
};

function joc(ex, { atelierLiber = null } = {}) {
  const { cls, cap } = atelierLiber ? { cls: atelierLiber.cls, cap: null } : capitolul(ex);
  const mic = U.mic || cls?.id === 'g';
  const areFn = ex.blocuri.includes('fn');
  const initial = () => {
    const p = ex.dat ? M.citeste(ex.dat) : { main: [], fn: null };
    if (areFn && !p.fn) p.fn = [];
    return p;
  };
  let prog = initial();
  let loc = { lista: 'main', cale: [], i: prog.main.length };
  let ales = null;
  let ajutor = 0;
  let incercari = 0;
  let ruleaza = false;
  let hartaJ = 0;
  const conds = conditiiPermise(ex);

  const scop = atelierLiber ? VORBE.atelier : [scopul(ex), ex.max ? SCOP.max(ex.max) : null].flat().filter(Boolean);
  const kooli = kooliBula(scop, { mic });
  const zonaScena = h('div', { class: 'cd-zona-scena' });
  const taburi = h('div', { class: 'cd-taburi-harti' });
  let scena = null;
  const pregatesteScena = () => {
    scena = scenaPentru(ex, hartaJ);
    rc(zonaScena, scena.el, ex.tip === 'dans' && ex.model ? h('button', { class: 'cd-btn alb mic', type: 'button', onclick: () => !ruleaza && scena.arataModel() }, '👀 Privește modelul') : null);
    if (ex.harti) {
      rc(taburi, ...ex.harti.map((_, j) => h('button', { class: `cd-tab-harta${j === hartaJ ? ' ales' : ''}`, type: 'button', onclick: () => { if (ruleaza) return; hartaJ = j; pregatesteScena(); } }, `Harta ${j + 1}`)));
    }
  };
  pregatesteScena();

  const zonaProg = h('div', { class: 'cd-prog' });
  const contor = h('span', { class: 'cd-contor' });
  const ajutorEl = h('div', { class: 'cd-ajutor' });
  const desenProg = () => {
    rc(zonaProg, programEl(prog, {
      loc, ales, mic, conditii: conds,
      laAtingere: (l, x) => {
        if (ruleaza) return;
        loc = l;
        ales = x ? x.id : null;
        desenProg();
      },
      laNumar: (x, d) => {
        if (ruleaza) return;
        x.n = Math.max(2, Math.min(12, x.n + d));
        desenProg();
      },
      laConditie: (x) => {
        if (ruleaza) return;
        x.c = conds[(conds.indexOf(x.c) + 1) % conds.length];
        desenProg();
      },
    }));
    const n = M.numara(prog);
    contor.textContent = ex.max ? `${n} / ${ex.max} blocuri` : `${n} ${n === 1 ? 'bloc' : 'blocuri'}`;
    contor.classList.toggle('peste', !!ex.max && n > ex.max);
  };
  const pune = (id) => {
    if (ruleaza) return;
    if (M.numara(prog) >= M.MAX_BLOCURI) return;
    const l = M.listaLa(prog, loc);
    if (!l) return;
    const x = M.blocNou(id, { c: conds[0] });
    l.splice(loc.i, 0, x);
    const B = M.BLOCURI[id];
    if (B.tip === 'repeta' || B.tip === 'pana' || B.tip === 'daca') {
      loc = { lista: loc.lista, cale: [...loc.cale, loc.i, B.tip === 'daca' ? 'da' : 'corp'], i: 0 };
      ales = null;
    } else {
      loc = { ...loc, i: loc.i + 1 };
      ales = x.id;
    }
    desenProg();
    scena.reset();
  };
  const sterge = () => {
    if (ruleaza) return;
    const l = M.listaLa(prog, loc);
    if (l && loc.i > 0) {
      l.splice(loc.i - 1, 1);
      loc = { ...loc, i: loc.i - 1 };
    } else if (loc.cale.length) {
      // linia e la începutul unei bucle: ieșim din ea, după bloc
      const cale = loc.cale.slice(0, -2);
      const idx = loc.cale[loc.cale.length - 2];
      loc = { lista: loc.lista, cale, i: idx + 1 };
    }
    ales = null;
    desenProg();
    scena.reset();
  };
  const goleste = () => {
    if (ruleaza) return;
    prog = initial();
    loc = { lista: 'main', cale: [], i: prog.main.length };
    ales = null;
    desenProg();
    scena.reset();
  };

  const paleta = h('div', { class: `cd-paleta${mic ? ' mic' : ''}` }, ...ex.blocuri.map((id) => {
    const B = M.BLOCURI[id];
    return h('button', { class: `cd-bloc cul-${B.cul} cd-pal`, type: 'button', 'aria-label': B.nume, onclick: () => pune(id) }, ic(ICON_BLOC[id]), mic ? null : h('span', { class: 'cd-bloc-txt' }, B.nume));
  }));

  const btnPorneste = h('button', { class: 'cd-btn verde mare', type: 'button', onclick: () => (ruleaza ? (OPRIT = true) : porneste()) }, '▶ Pornește');
  const btnViteza = h('button', { class: 'cd-btn alb mic', type: 'button', 'aria-label': 'Viteza', onclick: () => { VITEZA = (VITEZA + 1) % 3; btnViteza.textContent = ['🐢', '🚶', '🐇'][VITEZA]; } }, ['🐢', '🚶', '🐇'][VITEZA]);
  const rezultat = h('div', { class: 'cd-rezultat' });

  async function porneste() {
    if (ruleaza) return;
    rezultat.replaceChildren();
    if (!M.numara(prog)) return kooli.spune(MOTIV.gol);
    ruleaza = true;
    OPRIT = false;
    btnPorneste.textContent = '⏹ Oprește';
    btnPorneste.classList.replace('verde', 'rosu');
    RAD.classList.add('cd-ruleaza');
    try {
      if (atelierLiber) {
        scena.reset();
        const r = M.ruleaza(prog, scena.harta?.harta || null, scena.harta?.dir);
        await scena.anima(r.pasi, zonaProg);
        return;
      }
      const v = M.verifica(ex, prog);
      // rulăm hărțile pe rând (la cele cu două hărți), ca să vadă copilul unde merge și unde nu
      const nrHarti = ex.harti ? ex.harti.length : 1;
      for (let j = 0; j < Math.max(1, v.rulari.length) && j < nrHarti; j++) {
        if (ex.harti && j !== hartaJ) {
          hartaJ = j;
          pregatesteScena();
          kooli.spune(VORBE.harta2);
          await pauza(700);
        } else scena.reset();
        await pauza(250);
        const r = v.rulari[j] || M.ruleaza(prog, scena.harta?.harta || null, scena.harta?.dir);
        await scena.anima(r.pasi, zonaProg);
        if (OPRIT) break;
      }
      if (OPRIT) return kooli.spune(VORBE.oprit);
      if (v.ok) return castig(v);
      incercari++;
      const m = v.motiv === 'max' && !ex.blocuri.some((b) => b === 'rep' || b === 'fn') ? MOTIV.maxFara : MOTIV[v.motiv] || MOTIV.tinta;
      kooli.spune(m);
      rezultat.replaceChildren(h('div', { class: 'cd-nu' }, h('b', {}, '🤔 Încă nu'), h('span', {}, m)),
        h('button', { class: 'cd-btn alb', type: 'button', onclick: () => { rezultat.replaceChildren(); scena.reset(); } }, '↺ Încearcă din nou'));
      if (incercari >= 2 && !ajutor) btnAjutor.classList.add('pulseaza');
    } finally {
      ruleaza = false;
      OPRIT = false;
      btnPorneste.textContent = '▶ Pornește';
      btnPorneste.classList.replace('rosu', 'verde');
      RAD.classList.remove('cd-ruleaza');
      zonaProg.querySelectorAll('.ruleaza').forEach((x) => x.classList.remove('ruleaza'));
    }
  }

  async function castig(v) {
    const txt = BRAVO[Math.floor(Math.random() * BRAVO.length)];
    kooli.spune([txt, STELE_TXT[v.stele]]);
    U.confetti?.();
    const salvare = h('small', { class: 'cd-mic' }, 'Se salvează…');
    const urm = urmatorul(ex);
    rezultat.replaceChildren(h('div', { class: 'cd-da' },
      h('div', { class: 'cd-stele-mari' }, ...[1, 2, 3].map((k) => h('span', { class: k <= v.stele ? 'plin' : '' }, '★'))),
      h('b', {}, txt), h('span', {}, STELE_TXT[v.stele]), salvare),
    h('div', { class: 'cd-rand' },
      h('button', { class: 'cd-btn alb', type: 'button', onclick: () => { rezultat.replaceChildren(); scena.reset(); } }, '↺ Mai încerc'),
      urm ? h('button', { class: 'cd-btn verde', type: 'button', onclick: () => joc(urm) }, 'Următorul ▶')
        : h('button', { class: 'cd-btn verde', type: 'button', onclick: () => capitolEcran(cls, cap) }, 'Gata capitolul ✓')));
    try {
      const r = await U.api(`/copii/${U.copil.id}/codare/rezolvat`, { id: ex.id, program: M.scrie(prog) });
      ST = { ...ST, ...r.stare };
      salvare.textContent = r.bani ? `💰 +${r.bani} ${r.bani === 1 ? 'bănuț' : 'bănuți'}` : r.nou ? 'Salvat ✓' : '';
      if (!urm && cap) setTimeout(() => kooli.spune(VORBE.capitolGata), 2500);
    } catch (e) {
      salvare.textContent = `Nu s-a putut salva: ${e.message}`;
    }
  }

  const btnAjutor = h('button', { class: 'cd-btn galben mic', type: 'button', onclick: () => {
    const sol = M.citeste(ex.sol);
    const tot = sol.main.length + (sol.fn ? 1 : 0);
    ajutor = Math.min(tot, ajutor + 1);
    btnAjutor.classList.remove('pulseaza');
    const arata = { main: sol.main.slice(0, ajutor), fn: ajutor >= tot && sol.fn ? sol.fn : null };
    kooli.spune(ajutor >= tot ? VORBE.ajutorTot : ajutor === 1 ? VORBE.ajutor : VORBE.ajutorMai);
    rc(ajutorEl, h('div', { class: 'cd-ajutor-titlu' }, '💡 Programul lui Kooli începe așa:'), programEl(arata, { citire: true, mic }));
  } }, '💡 Ajutor');

  rc(RAD,
    bara(atelierLiber ? '🎨 Atelierul liber' : `${cap.nume} · ${ex.nr}/${cap.exercitii.length}`, () => (atelierLiber ? atelier(cls) : capitolEcran(cls, cap))),
    kooli,
    h('div', { class: 'cd-joc' },
      h('div', { class: 'cd-stanga' }, taburi, zonaScena, h('div', { class: 'cd-rand cd-comenzi' }, btnPorneste, btnViteza), rezultat),
      h('div', { class: 'cd-dreapta' },
        h('div', { class: 'cd-sectiune' }, h('div', { class: 'cd-sectiune-titlu' }, 'Blocurile'), paleta),
        h('div', { class: 'cd-sectiune' }, h('div', { class: 'cd-sectiune-titlu' }, 'Programul meu', contor), zonaProg,
          h('div', { class: 'cd-rand cd-unelte' },
            h('button', { class: 'cd-btn alb mic', type: 'button', onclick: sterge }, '⌫ Șterge'),
            h('button', { class: 'cd-btn alb mic', type: 'button', onclick: goleste }, ex.dat ? '↺ Ca la început' : '🗑 Golește'),
            atelierLiber ? null : btnAjutor)),
        ajutorEl)),
  );
  desenProg();
  zi(scop);
  // la dans, modelul își arată dansul singur, o dată, ca să știe copilul ce are de copiat
  if (ex.tip === 'dans' && ex.model) setTimeout(() => { if (!ruleaza && scena.el.isConnected) scena.arataModel(); }, 1400);
}

function urmatorul(ex) {
  const { cap } = capitolul(ex);
  if (!cap) return null;
  return cap.exercitii[ex.nr] || null;
}

// ---------------------------------------------------------------- 🎨 atelierul liber
function atelier(cls) {
  const ultim = cls.capitole[cls.capitole.length - 1];
  const toate = [...new Set(cls.capitole.flatMap((c) => c.blocuri))];
  const fara = (l) => toate.filter((b) => !l.includes(b));
  const DANS = ['M', 'J', 'T', 'B', 'W', 'S'];
  const relativ = toate.includes('F');
  const camp = (n, ch = '.') => Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => (i === 1 && j === n - 2 ? 'S' : ch)).join(''));
  const drum = () => {
    const r = camp(8).map((rand) => [...rand]);
    [[3, 2], [5, 5], [2, 5], [6, 1]].forEach(([x, y]) => { r[y][x] = '#'; });
    return r.map((x) => x.join(''));
  };
  const optiuni = [
    { id: 'masina', nume: 'Mașinuța', ic: '🚗', ex: { tip: 'drum', actor: 'masina', harta: drum(), dir: relativ ? 0 : 1, blocuri: fara([...DANS, 'A', 'pana']) } },
    { id: 'creion', nume: 'Creionul', ic: '✏️', ex: { tip: 'desen', actor: 'creion', harta: camp(8), dir: relativ ? 0 : 1, blocuri: fara([...DANS, 'A', 'pana', 'daca', 'dacaAltfel']) } },
    { id: 'dans', nume: 'Dansul roboțelului', ic: '🤖', ex: { tip: 'dans', actor: 'robot', blocuri: toate.filter((b) => [...DANS, 'rep', 'fn'].includes(b)).concat(toate.some((b) => DANS.includes(b)) ? [] : ['M', 'J', 'B', 'W']) } },
  ];
  void ultim;
  const kooli = kooliBula(VORBE.atelier);
  rc(RAD,
    bara('🎨 Atelierul liber', () => hub(cls.id)),
    kooli,
    h('div', { class: 'cd-atelier-alege' }, ...optiuni.map((o) => h('button', { class: 'cd-atelier-opt', type: 'button', onclick: () => joc({ ...o.ex, id: `atelier-${o.id}`, sol: '', optim: 0 }, { atelierLiber: { cls } }) },
      h('span', { class: 'cd-atelier-ic' }, o.ic), h('b', {}, o.nume)))),
  );
}

export { EXERCITII };

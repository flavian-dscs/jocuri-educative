// 🎭 Teatrul lui Kooli: scenele ca date → cronologia episodului → starea fiecărui cadru. Modul pur (fără DOM).
//  - valideaza(ep): regulile de continuitate verificate în cod (o replică = un vorbitor, aflat pe scenă și în cadru…)
//  - compileaza(ep, { voci }): timpul fiecărei scene, al fiecărui pas și al fiecărei replici (din fișierul audio, dacă
//    există, altfel din text) + pista gurii
//  - stareLa(cronologie, t): unde e fiecare personaj, ce emoție are, încotro se uită, camera, recuzita, gurile (doar
//    prin guriLa: o singură gură deschisă, a vorbitorului)
// Formatul e descris în docs/teatru.md.
import { PERSONAJE, EMOTII, GESTURI, MISCARI, PRIVIRI, LOCURI, RECUZITA, PLOI, MUZICI, SUNETE, CAMERE, KOOLI_H, LUME, cheieReplica } from './catalog.mjs';
import { pistaDinText, guriLa, cuvantLa, CPS_CANTAT } from './vizeme.mjs';

const TIPURI = ['replica', 'cantec', 'cor', 'intrebare', 'pauza', 'muzica', 'actiune'];
const INTERZISE = ['gura', 'vizema', 'vizeme', 'vorbeste', 'buze', 'm', 'marime', 'scara', 'inaltime']; // gura și mărimea nu se scriu în scenă
const EMOJI = /\p{Extended_Pictographic}/u;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const usor = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2); // ease-in-out

/** Ce fel de pas este. */
export function tipPas(s) {
  if (s.alegeri || s.ordine) return 'intrebare';
  if (s.canta != null) return 'cantec';
  if (s.cor != null) return 'cor';
  if (s.cine != null || s.text != null) return 'replica';
  if (s.pauza != null) return 'pauza';
  if (s.muzica != null && s.dur != null) return 'muzica';
  return 'actiune';
}
const textPas = (s) => (s.canta ?? s.text ?? s.cor ?? '');
const areVorbitor = (tip) => tip === 'replica' || tip === 'cantec' || tip === 'intrebare';

// ------------------------------------------------------------------------------------------- cronologia
/**
 * voci: manifestul vocilor înregistrate { [cheie]: { d: durata în secunde, al: are momentele literelor } }.
 * Întoarce { ep, durata, scene, replici, capitole, muzici, sunete }.
 */
export function compileaza(ep, { voci = {} } = {}) {
  let t = 0;
  const replici = [];
  const capitole = [];
  const muzici = [];
  const sunete = [];
  const scene = ep.scene.map((sc, si) => {
    const t0 = t;
    if (sc.capitol) capitole.push({ titlu: sc.capitol, t0, scena: si });
    const ev = []; // evenimentele scenei: { t, a }
    const pasi = sc.pasi.map((s, pi) => {
      const tip = tipPas(s);
      const p = { ...s, tip, t0: t };
      let d = 0;
      if (areVorbitor(tip) || tip === 'cor') {
        const text = textPas(s);
        const cantat = tip === 'cantec' || tip === 'cor';
        const cheie = areVorbitor(tip) ? cheieReplica(s.cine, text) : null;
        const v = cheie ? voci[cheie] : null;
        let { pista, cuvinte, durata } = pistaDinText(text, cantat ? { cps: CPS_CANTAT } : {});
        if (v?.d) { // înregistrat: durata vine din fișier; până sosesc momentele literelor, pista din text, întinsă
          const k = v.d / durata;
          pista = pista.map((x) => ({ ...x, t0: x.t0 * k, t1: x.t1 * k }));
          cuvinte = cuvinte.map((x) => ({ ...x, t0: x.t0 * k, t1: x.t1 * k }));
          durata = v.d;
        }
        const r = { cine: areVorbitor(tip) ? s.cine : null, text, cantat, tip, t0: t, t1: t + durata, pista, cuvinte, cheie, audio: !!v, aliniere: !!v?.al, scena: si, pas: pi };
        replici.push(r);
        p.replica = r;
        d = durata + (s.dupa ?? (cantat ? 0.5 : 0.4));
        if (tip === 'intrebare') { p.asteaptaT0 = t + d; d += s.asteapta; }
        if (tip === 'cantec') muzici.push({ id: s.muzica || 'cantec', t0: t, t1: t + durata + 0.3 });
        if (tip === 'cor') muzici.push({ id: s.muzica || 'generic', t0: t, t1: t + Math.max(durata, s.dur || 0) });
        // emoția și gestul vorbitorului: emoția rămâne, gestul ține cât replica
        if (r.cine) {
          if (s.emotie) ev.push({ t, a: { p: s.cine, emotie: s.emotie } });
          if (s.gest) { ev.push({ t, a: { p: s.cine, gest: s.gest, _gestReplica: true } }); ev.push({ t: r.t1 + 0.25, a: { p: s.cine, _gestInapoi: true } }); }
        }
      } else if (tip === 'pauza') d = s.pauza;
      else if (tip === 'muzica') { d = s.dur; muzici.push({ id: s.muzica, t0: t, t1: t + s.dur }); }
      d = Math.max(d, s.dur || 0);
      // muzica pusă pe o replică, o pauză sau o acțiune ține până la sfârșitul scenei
      if (s.muzica && !['muzica', 'cantec', 'cor'].includes(tip)) muzici.push({ id: s.muzica, t0: t, t1: null });
      if (s.sunet) for (const x of [].concat(s.sunet)) sunete.push(typeof x === 'string' ? { id: x, t } : { id: x.id, t: t + (x.la || 0) });
      for (const a of s.fa || []) {
        ev.push({ t: t + (a.la || 0), a });
        if (a.sunet) sunete.push({ id: a.sunet, t: t + (a.la || 0) });
      }
      p.t1 = t + d;
      t += d;
      return p;
    });
    t = Math.max(t, t0 + (sc.min || 0));
    for (const m of muzici) if (m.t1 == null) m.t1 = t;
    ev.forEach((e, i) => (e.i = i));
    ev.sort((a, b) => a.t - b.t || a.i - b.i);
    return { ...sc, si, t0, t1: t, pasi, ev };
  });
  return { ep, durata: t, scene, replici, capitole, muzici, sunete };
}

/** Pista gurii unei replici primită mai târziu (momentele literelor sau amplitudinea fișierului audio). */
export function seteazaPista(r, { pista, cuvinte }) {
  r.pista = pista;
  if (cuvinte?.length) r.cuvinte = cuvinte;
}

// ------------------------------------------------------------------------------------------- starea la un moment
export const inaltimePx = (p) => (PERSONAJE[p]?.inaltime || 1) * KOOLI_H;
const H = inaltimePx;
const px = (x) => (x / 100) * LUME.w;
const py = (y) => (y / 100) * LUME.h;

function pozCamera(c, A) {
  const z = typeof c.z === 'number' ? c.z : CAMERE[c.la] || 1;
  let cx = LUME.w / 2;
  let cy = LUME.h / 2;
  if (typeof c.pe === 'string' && A[c.pe]) { const a = A[c.pe]; const poz = a.mers ? interpPoz(a.mers, Infinity) : a; cx = poz.x; cy = poz.y - H(c.pe) * 0.55; }
  else if (Array.isArray(c.pe)) { cx = px(c.pe[0]); cy = py(c.pe[1]); }
  const hw = LUME.w / 2 / z;
  const hh = LUME.h / 2 / z;
  return { cx: clamp(cx, hw, LUME.w - hw), cy: clamp(cy, hh, LUME.h - hh), z };
}
function interpPoz(m, t) {
  const p = m.dur > 0 ? usor(clamp((t - m.t0) / m.dur, 0, 1)) : 1;
  return { x: m.din.x + (m.la.x - m.din.x) * p, y: m.din.y + (m.la.y - m.din.y) * p };
}
function camAt(m, t) {
  const p = m.dur > 0 ? usor(clamp((t - m.t0) / m.dur, 0, 1)) : 1;
  return { cx: m.din.cx + (m.la.cx - m.din.cx) * p, cy: m.din.cy + (m.la.cy - m.din.cy) * p, z: m.din.z + (m.la.z - m.din.z) * p };
}

/** Starea episodului la momentul t (secunde). faraMiscare: camera sare direct la cadrul final (prefers-reduced-motion). */
export function stareLa(tl, t, { faraMiscare = false } = {}) {
  t = clamp(t, 0, Math.max(0, tl.durata - 1e-6));
  let si = 0;
  while (si < tl.scene.length - 1 && tl.scene[si + 1].t0 <= t) si++;
  const sc = tl.scene[si];
  const A = {};
  for (const a of sc.actori) {
    A[a.p] = { p: a.p, x: px(a.x), y: py(a.y), emotie: a.emotie || 'neutru', gest: a.gest || 'jos', privire: a.privire || null, spate: !!a.spate,
      vizibil: !a.ascuns, poarta: a.poarta || null, ploaie: a.ploaie || null, rot: a.rot || 0, misc: [], mers: null, rotM: null, gestInainte: null, iesePana: null,
      costum: tl.ep.costume?.[a.p] || null }; // costumul ține tot episodul (ex. Kooli Fulger: pelerina de erou)
  }
  const R = {};
  for (const [i, r] of (sc.recuzita || []).entries()) {
    const id = r.id || `${r.r}${i}`;
    R[id] = { ...r, id, x: px(r.x), y: py(r.y), vizibil: !r.ascuns, stare: r.stare ?? null, trecere: null, mers: null };
  }
  const c0 = sc.camera || { la: 'larg' };
  let cam = pozCamera(c0.de ? { la: c0.de, pe: c0.pe } : c0, A);
  let camMers = c0.de && c0.la ? { t0: sc.t0 + (c0.la_ || 0), dur: c0.dur ?? (sc.t1 - sc.t0), din: cam, laDef: c0 } : null;
  const pozA = (a, tt) => (a.mers ? interpPoz(a.mers, tt) : { x: a.x, y: a.y });
  for (const e of sc.ev) {
    if (e.t > t) break;
    const a = e.a;
    if (a.camera) {
      const curent = camMers ? camAt({ ...camMers, la: pozCamera(camMers.laDef, A) }, e.t) : cam;
      camMers = { t0: e.t, dur: a.dur ?? 2, din: curent, laDef: a.camera };
      continue;
    }
    if (a.r) {
      const r = R[a.r] || Object.values(R).find((x) => x.r === a.r);
      if (!r) continue;
      if (a.apare != null) r.vizibil = !!a.apare;
      if (a.stare !== undefined) { r.trecere = { din: r.stare, t0: e.t, dur: a.dur ?? 0.6 }; r.stare = a.stare; }
      if (a.mergi) { const din = r.mers ? interpPoz(r.mers, e.t) : { x: r.x, y: r.y }; r.mers = { t0: e.t, dur: a.dur ?? 1, din, la: { x: px(a.mergi[0]), y: py(a.mergi[1]) } }; }
      continue;
    }
    const x = A[a.p];
    if (!x) continue;
    if (a.emotie) x.emotie = a.emotie;
    if (a._gestReplica) { x.gestInainte = x.gest; x.gest = a.gest; }
    else if (a._gestInapoi) { x.gest = x.gestInainte ?? 'jos'; x.gestInainte = null; }
    else if (a.gest) { x.gest = a.gest; x.gestInainte = null; }
    if (a.privire !== undefined) x.privire = a.privire;
    if (a.spate != null) x.spate = !!a.spate;
    if (a.poarta !== undefined) x.poarta = a.poarta;
    if (a.ploaie !== undefined) x.ploaie = a.ploaie;
    if (a.apare != null) x.vizibil = !!a.apare;
    if (a.misca) x.misc.push({ fel: a.misca, t0: e.t, dur: a.dur ?? 1 });
    if (a.rot != null) {
      const din = x.rotM ? x.rotM.din + (x.rotM.la - x.rotM.din) * usor(clamp((e.t - x.rotM.t0) / x.rotM.dur, 0, 1)) : x.rot;
      x.rotM = { t0: e.t, dur: a.dur ?? 0.8, din, la: a.rot };
    }
    if (a.mergi || a.intra || a.iese) {
      let din = pozA(x, e.t);
      let la;
      if (a.intra) {
        x.vizibil = true;
        const ix = a.intra === 'stanga' ? -12 : a.intra === 'dreapta' ? 112 : (x.x / LUME.w) * 100;
        const iy = a.intra === 'sus' ? -25 : a.intra === 'jos' ? 130 : (x.y / LUME.h) * 100;
        din = { x: px(ix), y: py(iy) };
        la = a.mergi ? { x: px(a.mergi[0]), y: py(a.mergi[1]) } : { x: x.x, y: x.y };
      } else if (a.iese) {
        const ix = a.iese === 'stanga' ? -12 : a.iese === 'dreapta' ? 112 : (din.x / LUME.w) * 100;
        const iy = a.iese === 'sus' ? -25 : a.iese === 'jos' ? 130 : (din.y / LUME.h) * 100;
        la = { x: px(ix), y: py(iy) };
        x.iesePana = e.t + (a.dur ?? 1.5);
      } else la = { x: px(a.mergi[0]), y: py(a.mergi[1]) };
      x.mers = { t0: e.t, dur: a.dur ?? 1.5, din, la, zbor: !!a.zbor };
    }
  }
  if (camMers) cam = camAt({ ...camMers, la: pozCamera(camMers.laDef, A) }, faraMiscare ? Infinity : t);

  const peScena = [];
  const actori = Object.values(A).map((a) => {
    const poz = pozA(a, t);
    if (a.iesePana != null && t >= a.iesePana) a.vizibil = false;
    const merge = !!a.mers && t >= a.mers.t0 && t < a.mers.t0 + a.mers.dur && Math.hypot(a.mers.la.x - a.mers.din.x, a.mers.la.y - a.mers.din.y) > 4;
    if (a.vizibil) peScena.push(a.p);
    const rot = a.rotM ? a.rotM.din + (a.rotM.la - a.rotM.din) * usor(clamp((t - a.rotM.t0) / a.rotM.dur, 0, 1)) : a.rot;
    const misc = a.misc.filter((m) => t >= m.t0 && t < m.t0 + m.dur).map((m) => ({ fel: m.fel, p: (t - m.t0) / m.dur, t: t - m.t0, dur: m.dur }));
    return { p: a.p, costum: a.costum, x: poz.x, y: poz.y, emotie: a.emotie, gest: a.gest, privireSet: a.privire, spate: a.spate, vizibil: a.vizibil, poarta: a.poarta, ploaie: a.ploaie, rot, misc, merge, zbor: merge && !!a.mers?.zbor };
  });

  // replica de acum (doar partea vorbită; pauza de după nu mișcă gura)
  const pas = sc.pasi.find((p) => t >= p.t0 && t < p.t1) || null;
  const r = pas?.replica && t >= pas.replica.t0 && t < pas.replica.t1 ? pas.replica : null;
  const vorb = r?.cine && peScena.includes(r.cine) ? r : null;
  const guri = guriLa(peScena, vorb ? { cine: vorb.cine, pista: vorb.pista } : null, r ? t - r.t0 : 0);

  // privirea: ascultătorii se uită la vorbitor (§8.1 regula 4), dacă scena nu spune altfel
  const dupa = Object.fromEntries(actori.map((a) => [a.p, a]));
  const spre = (a, b) => {
    const dx = b.x - a.x;
    const dy = (b.y - H(b.p) * 0.6) - (a.y - H(a.p) * 0.6);
    const n = Math.hypot(dx, dy) || 1;
    return { x: dx / n, y: clamp(dy / n, -0.8, 0.8) };
  };
  const DIR = { fata: { x: 0, y: 0 }, camera: { x: 0, y: 0 }, stanga: { x: -1, y: 0 }, dreapta: { x: 1, y: 0 }, sus: { x: 0.15, y: -1 }, jos: { x: 0, y: 0.8 } };
  for (const a of actori) {
    const set = a.privireSet;
    if (vorb && a.p === vorb.cine && pas?.privire) a.privire = DIR[pas.privire] || (dupa[pas.privire] ? spre(a, dupa[pas.privire]) : DIR.fata);
    else if (set && DIR[set]) a.privire = DIR[set];
    else if (set && dupa[set]?.vizibil) a.privire = spre(a, dupa[set]);
    else if (vorb && a.p !== vorb.cine && dupa[vorb.cine]) a.privire = spre(a, dupa[vorb.cine]);
    else if (vorb && a.p === vorb.cine) {
      const altii = actori.filter((b) => b.vizibil && b.p !== a.p);
      a.privire = altii.length ? spre(a, { p: altii[0].p, x: altii.reduce((s, b) => s + b.x, 0) / altii.length, y: altii.reduce((s, b) => s + b.y, 0) / altii.length }) : DIR.fata;
    } else a.privire = DIR.fata;
    a.privireCamera = (vorb && a.p === vorb.cine && pas?.privire === 'camera') || set === 'camera';
    a.vorbeste = !!vorb && vorb.cine === a.p;
    a.gura = guri[a.p] ?? 'X'; // 🔒 singura sursă a gurii: guriLa
  }
  const recuzita = Object.values(R).map((x) => {
    const poz = x.mers ? interpPoz(x.mers, t) : { x: x.x, y: x.y };
    const tr = x.trecere ? clamp((t - x.trecere.t0) / x.trecere.dur, 0, 1) : 1;
    return { ...x, x: poz.x, y: poz.y, progres: tr, din: x.trecere?.din ?? null };
  });
  const asteapta = pas?.tip === 'intrebare' && t >= pas.asteaptaT0 ? { pas, t0: pas.asteaptaT0, t1: pas.t1 } : null;
  return {
    t, si, scena: sc, loc: sc.loc, camera: cam, actori, recuzita, guri, peScena, pas,
    replica: r ? { cine: r.cine, text: r.text, cantat: r.cantat, cor: r.tip === 'cor', cuvant: cuvantLa(r.cuvinte, t - r.t0), cuvinte: r.cuvinte } : null,
    asteapta,
  };
}

/** Dreptunghiul văzut de cameră, în lume. */
export function cadruCamera(c) {
  const hw = LUME.w / 2 / c.z;
  const hh = LUME.h / 2 / c.z;
  return { x0: c.cx - hw, x1: c.cx + hw, y0: c.cy - hh, y1: c.cy + hh };
}

// ------------------------------------------------------------------------------------------- validarea
/** Toate greșelile episodului (o listă goală = episodul se poate încărca). */
export function valideaza(ep) {
  const g = [];
  if (!ep || typeof ep !== 'object') return ['episodul lipsește'];
  for (const k of ['id', 'titlu', 'serie']) if (!ep[k]) g.push(`lipsește ${k}`);
  if (!Array.isArray(ep.varsta) || ep.varsta.length !== 2) g.push('varsta: [de la, până la]');
  if (!Array.isArray(ep.scene) || !ep.scene.length) return [...g, 'nicio scenă'];
  for (const p of ep.personaje || []) if (!PERSONAJE[p]) g.push(`personaj necunoscut în listă: ${p}`);
  for (const [p, c] of Object.entries(ep.costume || {})) if (p !== 'kooli' || c !== 'erou') g.push(`costum necunoscut: ${p}/${c} (există doar kooli/erou)`);
  const ids = new Set();
  const cheiInterzise = (o, unde) => { for (const k of Object.keys(o || {})) if (INTERZISE.includes(k)) g.push(`${unde}: „${k}” nu se scrie în scenă (gura o hotărăște codul, mărimea e fixă)`); };
  ep.scene.forEach((sc, si) => {
    const u = `scena ${sc.id || si}`;
    if (!sc.id) g.push(`${u}: fără id`);
    else if (ids.has(sc.id)) g.push(`${u}: id dublu`);
    ids.add(sc.id);
    if (!LOCURI.includes(sc.loc)) g.push(`${u}: loc necunoscut ${sc.loc}`);
    if (!Array.isArray(sc.actori)) g.push(`${u}: fără actori`);
    const act = new Set();
    for (const a of sc.actori || []) {
      cheiInterzise(a, `${u}, ${a.p}`);
      if (!PERSONAJE[a.p]) g.push(`${u}: personaj necunoscut ${a.p}`);
      if (act.has(a.p)) g.push(`${u}: ${a.p} apare de două ori`);
      act.add(a.p);
      if (ep.personaje && !ep.personaje.includes(a.p)) g.push(`${u}: ${a.p} nu e în lista personajelor episodului`);
      if (a.emotie && !EMOTII.includes(a.emotie)) g.push(`${u}: emoție necunoscută ${a.emotie}`);
      if (a.gest && !GESTURI.includes(a.gest)) g.push(`${u}: gest necunoscut ${a.gest}`);
      if (typeof a.x !== 'number' || typeof a.y !== 'number') g.push(`${u}: ${a.p} fără poziție`);
    }
    const rec = new Set((sc.recuzita || []).map((r, i) => r.id || `${r.r}${i}`));
    for (const r of sc.recuzita || []) if (!RECUZITA.includes(r.r)) g.push(`${u}: recuzită necunoscută ${r.r}`);
    const tinta = (a, unde) => {
      if (a.camera) { if (a.camera.la && !CAMERE[a.camera.la]) g.push(`${unde}: cadru de cameră necunoscut ${a.camera.la}`); return; }
      if (a.r) { if (!rec.has(a.r) && !(sc.recuzita || []).some((x) => x.r === a.r)) g.push(`${unde}: recuzita ${a.r} nu e în scenă`); return; }
      if (!act.has(a.p)) g.push(`${unde}: ${a.p} nu e în scenă`);
      cheiInterzise(a, unde);
      if (a.emotie && !EMOTII.includes(a.emotie)) g.push(`${unde}: emoție necunoscută ${a.emotie}`);
      if (a.gest && !GESTURI.includes(a.gest)) g.push(`${unde}: gest necunoscut ${a.gest}`);
      if (a.misca && !MISCARI.includes(a.misca)) g.push(`${unde}: mișcare necunoscută ${a.misca}`);
      if (a.privire && !PRIVIRI.includes(a.privire) && !act.has(a.privire)) g.push(`${unde}: privire necunoscută ${a.privire}`);
      if (a.ploaie && !PLOI.includes(a.ploaie)) g.push(`${unde}: ploaie necunoscută ${a.ploaie}`);
      if (a.sunet && !SUNETE.includes(a.sunet)) g.push(`${unde}: sunet necunoscut ${a.sunet}`);
    };
    for (const k of ['de', 'la']) if (sc.camera?.[k] && !CAMERE[sc.camera[k]]) g.push(`${u}: cadru de cameră necunoscut ${sc.camera[k]}`);
    if (!Array.isArray(sc.pasi) || !sc.pasi.length) g.push(`${u}: fără pași`);
    (sc.pasi || []).forEach((s, pi) => {
      const up = `${u}, pasul ${pi + 1}`;
      cheiInterzise(s, up);
      const tip = tipPas(s);
      if (!TIPURI.includes(tip)) g.push(`${up}: tip necunoscut`);
      if (Array.isArray(s.cine)) g.push(`${up}: o replică are un singur vorbitor`);
      if (areVorbitor(tip)) {
        if (!s.cine) g.push(`${up}: replică fără vorbitor („cine”)`);
        else if (!act.has(s.cine)) g.push(`${up}: vorbitorul ${s.cine} nu e pe scenă`);
        const tx = textPas(s);
        if (!String(tx).trim()) g.push(`${up}: replică fără text`);
        if (EMOJI.test(tx)) g.push(`${up}: fără emoji în replici`);
        if (s.emotie && !EMOTII.includes(s.emotie)) g.push(`${up}: emoție necunoscută ${s.emotie}`);
        if (s.gest && !GESTURI.includes(s.gest)) g.push(`${up}: gest necunoscut ${s.gest}`);
      }
      if (tip === 'cor' && s.cine) g.push(`${up}: corul nu are personaj vizibil`);
      if (tip === 'intrebare') {
        if (!(s.alegeri?.length >= 2) && !(s.ordine?.length >= 2)) g.push(`${up}: întrebarea are alegeri sau ordine`);
        if (!(s.asteapta > 0)) g.push(`${up}: întrebarea spune cât așteaptă („asteapta”)`);
      }
      if (s.muzica && !MUZICI.includes(s.muzica)) g.push(`${up}: muzică necunoscută ${s.muzica}`);
      for (const x of [].concat(s.sunet || [])) if (!SUNETE.includes(typeof x === 'string' ? x : x.id)) g.push(`${up}: sunet necunoscut`);
      for (const a of s.fa || []) tinta(a, up);
    });
  });
  if (g.length) return g;

  // regulile care cer timpul: vorbitorul e vizibil și în cadru; o singură gură deschisă; stânga/dreapta; clipiri rare
  const tl = compileaza(ep);
  for (const r of tl.replici) {
    if (!r.cine) continue;
    const u = `scena ${tl.scene[r.scena].id}, „${r.text.slice(0, 30)}”`;
    for (const f of [0.05, 0.5, 0.95]) {
      const s = stareLa(tl, r.t0 + (r.t1 - r.t0) * f);
      const a = s.actori.find((x) => x.p === r.cine);
      if (!a?.vizibil) { g.push(`${u}: ${r.cine} nu e pe scenă când vorbește`); break; }
      if (a.spate) { g.push(`${u}: ${r.cine} vorbește cu spatele (gura trebuie să se vadă)`); break; }
      const c = cadruCamera(s.camera);
      // fața (ochii și gura) trebuie să fie în cadru, nu doar personajul
      const m = (c.x1 - c.x0) * 0.02;
      const fata = PERSONAJE[r.cine].fata || [0.7, 0.6];
      const afara = fata.some((fr) => { const y = a.y - H(a.p) * fr; return a.x < c.x0 + m || a.x > c.x1 - m || y < c.y0 + m || y > c.y1 - m; });
      if (afara) { g.push(`${u}: fața lui ${r.cine} nu se vede în cadru când vorbește`); break; }
      const deschise = Object.entries(s.guri).filter(([, v]) => v !== 'X').map(([p]) => p);
      if (deschise.some((p) => p !== r.cine)) { g.push(`${u}: altă gură deschisă (${deschise})`); break; }
    }
  }
  for (const sc of tl.scene) {
    // regula celor 180°: personajele de pe sol nu-și schimbă ordinea stânga–dreapta într-o scenă (afară de „trece”)
    const sol = sc.actori.filter((a) => !PERSONAJE[a.p]?.zboara).map((a) => a.p);
    const treceri = sc.ev.filter((e) => e.a.trece).map((e) => [e.t, e.t + (e.a.dur ?? 1.5)]);
    let inainte = null;
    for (let t = sc.t0; t < sc.t1; t += 0.5) {
      if (treceri.some(([a, b]) => t >= a - 0.1 && t <= b + 0.1)) { inainte = null; continue; }
      const s = stareLa(tl, t);
      const o = s.actori.filter((a) => sol.includes(a.p) && a.vizibil).sort((a, b) => a.x - b.x).map((a) => a.p);
      if (inainte) {
        const comune = o.filter((p) => inainte.includes(p));
        const v = inainte.filter((p) => comune.includes(p));
        if (comune.join() !== v.join()) { g.push(`scena ${sc.id}: personajele își schimbă partea ecranului (${v} → ${comune})`); break; }
      }
      inainte = o;
    }
    // fără clipiri rapide: aceeași recuzită nu-și schimbă starea mai des de 3 ori pe secundă
    const schimbari = {};
    for (const e of sc.ev) if (e.a.r && e.a.stare !== undefined) (schimbari[e.a.r] ||= []).push(e.t);
    for (const [r, ts] of Object.entries(schimbari)) for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] < 1 / 3) g.push(`scena ${sc.id}: ${r} clipește prea repede`);
  }
  return g;
}

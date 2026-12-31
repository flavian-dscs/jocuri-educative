// 🎓 Școala jocurilor lui Kooli: 🧩 Integrame (cuvinte încrucișate pentru copii, pe clase și materii).
// Kooli îl învață pe copil cum se joacă (lecțiile „Cum se joacă?”, pas cu pas, cu mici sarcini, ca la Sudoku), apoi
// copilul alege clasa (implicit a lui), materia și nivelul (50 la fiecare materie, deschise pe rând) și completează
// cuvintele după ghicitori; la grădiniță și la clasa pregătitoare, ghicitoarea are desen și prima literă e dată.
// Tastatură mare, cu literele românești (Ă Â Î Ș Ț); o literă greșită se arată blând (portocaliu), iar Kooli spune un
// sfat; „💡 Ajutor” arată o literă (câte un ajutor pentru fiecare cuvânt). Fără ceas care grăbește, fără clasamente.
// Regulile și verificarea: integrame-reguli.mjs (aceleași pe server, care reface integrama și dă bănuții);
// tot ce spune Kooli: integrame-texte.mjs (doar propoziții fixe, înregistrate).
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import * as I from './integrame-reguli.mjs';
import { VORBE, LECTII, MICA, COMPLETEAZA, deCeNu } from './integrame-texte.mjs';

let U = null; // uneltele din familie.js (+ inapoi: întoarcerea în Școala jocurilor)
let KOOLI = null;
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const greseala = (e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.inapoi()) }, '← Înapoi'))));
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sj-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill sj-bani' }, `💰 ${n}`);
const joc = (st) => st.jocuri.find((j) => j.id === 'integrame');
const SAGEATA = { o: '➡️', v: '⬇️' };

// băncile de cuvinte, încărcate o dată pe clasă
const BANCI = new Map();
async function banca(clasa) {
  if (!BANCI.has(clasa)) {
    BANCI.set(clasa, fetch(`/js/integrame/date/${clasa}.json`).then((r) => {
      if (!r.ok) throw new Error('Cuvintele nu s-au putut încărca. Verificați internetul și încercați din nou.');
      return r.json();
    }).catch((e) => {
      BANCI.delete(clasa);
      throw e;
    }));
  }
  return BANCI.get(clasa);
}

/** Kooli, cu emoția lui; spune(bula, stare, vorbit): scrie textul și îl spune (doar propozițiile înregistrate). */
function vorbitor(text) {
  const img = imgEmotie(KOOLI, 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'sj-bula' }, text);
  let ultim = text;
  const zi = (t) => U.spune?.(t, { voce: 'M' })?.catch?.(() => {});
  const asculta = U.spune ? h('button', { class: 'sj-asculta', type: 'button', 'aria-label': 'Ascultă', title: 'Ascultă', onclick: () => zi(ultim) }, '🔊') : null;
  const el = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, img), h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, 'Kooli'), bula), asculta);
  el.spune = (t, stare = null, vorbit = t) => {
    bula.textContent = t;
    ultim = vorbit;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, KOOLI, stare, { apoi: 2200 });
    zi(vorbit);
  };
  el.zi = zi;
  return el;
}

// ---------------------------------------------------------------- 🧩 grila, ghicitorile, tastatura
/**
 * Grila. g: { lat, inalt, cuvinte, solutie }; valori: litera din fiecare căsuță ('' = goală, null = fără căsuță);
 * o: { stare(i) → clase, lumina (căsuțele cuvântului ales), ales (căsuța aleasă), tinta, onclick(i) }.
 */
function grilaEl(g, valori, o = {}) {
  const nr = new Map();
  for (const w of g.cuvinte) nr.set(w.celule[0], w.nr);
  const lum = new Set(o.lumina || []);
  const el = h('div', { class: `ig-grila${g.lat >= 10 ? ' mare' : g.lat <= 5 ? ' mica' : ''}`, style: { '--lat': g.lat, '--inalt': g.inalt } });
  for (let i = 0; i < g.lat * g.inalt; i++) {
    if (g.solutie[i] == null) {
      el.append(h('span', { class: 'ig-c gol', 'aria-hidden': 'true' }));
      continue;
    }
    const cls = ['ig-c'];
    if (lum.has(i)) cls.push('lum');
    if (o.ales === i) cls.push('ales');
    if (o.tinta === i) cls.push('tinta');
    if (o.stare) cls.push(...o.stare(i));
    const v = valori[i] || '';
    const r = Math.floor(i / g.lat) + 1;
    const c = (i % g.lat) + 1;
    const copii = [nr.has(i) ? h('small', { class: 'ig-nr' }, String(nr.get(i))) : null, h('span', { class: 'ig-l' }, v)].filter(Boolean);
    el.append(o.onclick
      ? h('button', { class: cls.join(' '), type: 'button', 'aria-label': `rândul ${r}, coloana ${c}${v ? `: ${v}` : ', goală'}`, onclick: () => o.onclick(i) }, ...copii)
      : h('span', { class: cls.join(' ') }, ...copii));
  }
  return el;
}
/** O ghicitoare: numărul, săgeata, desenul (dacă are) și propoziția. */
const ghicitoareEl = (w, o = {}) => h(o.onclick ? 'button' : 'div', { class: `ig-gh${o.ales ? ' ales' : ''}${o.gata ? ' gata' : ''}`, type: o.onclick ? 'button' : undefined, onclick: o.onclick },
  h('b', { class: 'ig-gh-nr' }, `${w.nr} ${SAGEATA[w.dir]}`),
  w.poza ? h('span', { class: 'ig-gh-poza', 'aria-hidden': 'true' }, w.poza) : null,
  h('span', { class: 'ig-gh-d' }, w.d),
  o.gata ? h('span', { class: 'ig-gh-ok' }, '✅') : null);
/** Tastatura: literele alfabetului, mari, și ⌫. */
function tastaturaEl(onLitera, onSterge, { litere = I.LITERE } = {}) {
  return h('div', { class: `ig-taste${litere.length < 10 ? ' putine' : ''}` },
    ...litere.map((l) => h('button', { class: `ig-tasta${I.FARA_SEMN[l] ? ' semn' : ''}`, type: 'button', 'data-l': l, onclick: (e) => onLitera(l, e.currentTarget) }, l)),
    onSterge ? h('button', { class: 'ig-tasta sterge', type: 'button', 'aria-label': 'Șterge', onclick: onSterge }, '⌫') : null);
}

const salvat = (c) => {
  try {
    return JSON.parse(localStorage.getItem(`ig-partida-${c.id}`) || 'null');
  } catch {
    return null;
  }
};
const salveaza = (c, x) => {
  try {
    if (x) localStorage.setItem(`ig-partida-${c.id}`, JSON.stringify(x));
    else localStorage.removeItem(`ig-partida-${c.id}`);
  } catch { /* fără stocare */ }
};
// clasa și materia alese ultima dată (pe telefon)
const alegere = (c, x) => {
  try {
    if (x) localStorage.setItem(`ig-alegere-${c.id}`, JSON.stringify(x));
    return JSON.parse(localStorage.getItem(`ig-alegere-${c.id}`) || 'null');
  } catch {
    return x || null;
  }
};

// ---------------------------------------------------------------- 🏠 ecranul integramelor
/** Deschide integramele. st = starea Școlii jocurilor (de la server). */
export function integrameEcran(c, st, unelte) {
  U = unelte;
  KOOLI = U.personajKooli(c);
  if (!joc(st).reguli) return lectii(c, st, true);
  meniu(c, st);
}

export const INSIGNE = [null, { ic: '🎓', nume: 'Învățăcel' }, { ic: '🥈', nume: 'Jucător' }, { ic: '🥇', nume: 'Maestru' }];
const URMATOAREA = ['Parcurge lecțiile și rezolvă o integramă: primești insigna 🎓 Învățăcel.', 'Rezolvă 10 integrame: primești insigna 🥈 Jucător.', 'Ajungi la nivelul 50 la o materie: primești insigna 🥇 Maestru.', 'Ai toate insignele la integrame! Ești un adevărat maestru. 🥇'];
const nrRezolvate = (x) => Object.values(x.rezolvate || {}).reduce((k, v) => k + v.length, 0);

async function meniu(c, st, mesaj = null, clasaAleasa = null) {
  const x = joc(st);
  const rec = st.niveluri?.integrame || 'cl1';
  const ales = alegere(c);
  const clasa = clasaAleasa || ales?.clasa || rec;
  const kooli = vorbitor('');
  const ins = INSIGNE[x.insigna];
  const inceput = salvat(c);
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  const materiiEl = h('div', { class: 'sj-optiuni' }, h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…'));
  const clase = h('div', { class: 'ig-clase' }, ...I.ORDINE_CLASE.map((id) => h('button', { class: `ig-clasa${id === clasa ? ' ales' : ''}`, type: 'button', onclick: () => {
    alegere(c, { ...(alegere(c) || {}), clasa: id });
    meniu(c, st, null, id);
  } }, I.CLASE[id].nume, id === rec ? ' ⭐' : '')));
  U.pagina(
    bara('🧩 Integrame', () => U.inapoi(), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' },
      inceput ? h('button', { class: 'sj-pas kooli', type: 'button', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : joaca(c, st, inceput.p, inceput.mutari)) },
        h('span', { class: 'ic' }, '▶️'), h('span', { class: 'txt' }, h('b', {}, 'Continuă integrama începută'), h('small', {}, `${I.CLASE[inceput.p.opt.clasa].nume} · nivelul ${inceput.p.opt.nivel}`))) : null,
      h('button', { class: `sj-pas${x.reguli ? ' facut' : ''}`, type: 'button', onclick: () => lectii(c, st, false) }, h('span', { class: 'ic' }, '📜'), h('span', { class: 'txt' }, h('b', {}, 'Cum se joacă?'), h('small', {}, 'Kooli îți arată, pas cu pas')))),
    U.card(h('h3', { class: 'sj-h' }, '🎒 Alege clasa'), clase, h('p', { class: 'sj-mic' }, '⭐ = clasa ta. Poți alege și altă clasă, mai mică sau mai mare.')),
    U.card(h('h3', { class: 'sj-h' }, '📚 Alege materia'), materiiEl),
    U.card(
      h('h3', { class: 'sj-h' }, ins ? `${ins.ic} Insigna ta: ${ins.nume} la integrame` : '🎖️ Insigna de integrame'),
      h('div', { class: 'sj-insigne' }, ...INSIGNE.slice(1).map((i, k) => h('span', { class: `sj-insigna${x.insigna > k ? ' are' : ''}` }, h('b', {}, i.ic), h('small', {}, i.nume)))),
      h('p', { class: 'sj-mic' }, URMATOAREA[x.insigna]),
      h('p', { class: 'sj-mic' }, `💰 Primești bănuți pentru fiecare integramă rezolvată (mai mulți la clasele mari) și încă unul dacă n-ai pus nicio literă greșită. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'integramă' : 'integrame'}.`)),
  );
  kooli.spune(mesaj || (inceput ? VORBE.continua : x.jucate ? VORBE.meniu : VORBE.meniuPrima), 'salut');
  let b;
  try {
    b = await banca(clasa);
  } catch (e) {
    return rc(materiiEl, U.eroare(e.message));
  }
  rc(materiiEl, ...I.materii(b).map((m) => {
    const rez = (x.rezolvate || {})[`${clasa}:${m.id}`] || [];
    return h('button', { class: 'sj-optiune ig-materie', type: 'button', onclick: () => {
      alegere(c, { clasa, materie: m.id });
      niveluri(c, st, clasa, m);
    } },
    h('span', { class: 'ic' }, m.icon),
    h('span', {}, h('b', {}, m.nume, rez.length >= I.NR_NIVELURI ? ' 🥇' : ''),
      h('small', {}, rez.length ? `${rez.length} din ${I.NR_NIVELURI} niveluri rezolvate` : `${I.NR_NIVELURI} de niveluri`),
      h('span', { class: 'ig-bara-progres', 'aria-hidden': 'true' }, h('span', { style: { width: `${(rez.length / I.NR_NIVELURI) * 100}%` } }))));
  }));
}

/** Cele 50 de niveluri ale unei materii. */
function niveluri(c, st, clasa, m, mesaj = null) {
  const x = joc(st);
  const rez = new Set((x.rezolvate || {})[`${clasa}:${m.id}`] || []);
  const urm = I.urmatorul(x.rezolvate || {}, clasa, m.id);
  const kooli = vorbitor('');
  const deschis = (n) => I.eDeschis({ clasa, materie: m.id, nivel: n }, x.rezolvate || {}, st.testare);
  const porneste_ = (n) => {
    if (!deschis(n)) return kooli.spune(VORBE.incuiat, 'ganditor');
    if (st.ramas === 0) return U.gataPeAzi(c);
    porneste(c, st, { clasa, materie: m.id, nivel: n }, m);
  };
  const N = I.marime(clasa, urm);
  U.pagina(
    bara(`${m.icon} ${m.nume}`, () => meniu(c, st, null, clasa), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' }, h('button', { class: 'sj-pas kooli', type: 'button', onclick: () => porneste_(urm) },
      h('span', { class: 'ic' }, '🧩'), h('span', { class: 'txt' }, h('b', {}, rez.has(urm) ? `Joacă iar nivelul ${urm}` : `Nivelul ${urm}`), h('small', {}, `${I.CLASE[clasa].nume} · ${N.cuvinte} cuvinte`)))),
    U.card(h('h3', { class: 'sj-h' }, `Nivelurile (${rez.size} din ${I.NR_NIVELURI} rezolvate)`),
      h('div', { class: 'ig-niveluri' }, ...Array.from({ length: I.NR_NIVELURI }, (_, k) => {
        const n = k + 1;
        const d = deschis(n);
        return h('button', { class: `ig-nivel${rez.has(n) ? ' rezolvat' : ''}${d ? '' : ' incuiat'}${n === urm ? ' urm' : ''}`, type: 'button', 'aria-label': `Nivelul ${n}${rez.has(n) ? ', rezolvat' : d ? '' : ', încuiat'}`, onclick: () => porneste_(n) }, d ? String(n) : '🔒', rez.has(n) ? h('small', {}, '✅') : null);
      })),
      st.testare ? h('p', { class: 'sj-mic' }, '🧪 Pe perioada testării, toate nivelurile sunt deschise. Altfel se deschid pe rând: rezolvi un nivel și se deschide următorul.') : h('p', { class: 'sj-mic' }, 'Nivelurile se deschid pe rând: rezolvi un nivel și se deschide următorul.')),
  );
  kooli.spune(mesaj || VORBE.niveluri, 'curios');
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
function lectii(c, st, apoiJoaca) {
  let i = 0;
  const kooli = vorbitor('');
  const masa = h('div', { class: 'ig-lectie-masa' });
  const ghicitori = h('div', { class: 'ig-ghicitori mica' });
  const nota = h('p', { class: 'dm-lectie-nota ig-nota' });
  const sarcina = h('div', { class: 'dm-sarcina' });
  const puncte = h('div', { class: 'sj-puncte' });
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = h('button', { class: 'f-btn verde', onclick: () => (i < LECTII.length - 1 ? arata(i + 1) : gata()) }, 'Mai departe →');
  const arata = (k) => {
    i = Math.max(0, Math.min(LECTII.length - 1, k));
    const p = LECTII[i];
    kooli.spune(p.t, i === LECTII.length - 1 ? 'bravo' : i % 2 ? 'curios' : null, p.sarcina ? `${p.t} ${p.sarcina.q}` : p.t);
    nota.textContent = p.nota || '';
    nota.style.display = p.nota ? '' : 'none';
    rc(puncte, ...LECTII.map((_, k2) => h('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === LECTII.length - 1 ? (apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles') : 'Mai departe →';
    inainte.disabled = !!(p.sarcina || p.completeaza);
    rc(sarcina);
    rc(ghicitori);
    if (p.completeaza) return completeaza();
    if (!p.arata) {
      rc(masa);
      masa.style.display = 'none';
      return;
    }
    masa.style.display = '';
    const A = p.arata;
    rc(masa, grilaEl(MICA, A.valori, { lumina: A.lumina, tinta: A.tinta }));
    if (A.ghicitori) rc(ghicitori, ...MICA.cuvinte.map((w) => ghicitoareEl(w, { ales: A.tinta != null && w.celule.includes(A.tinta) })));
    if (!p.sarcina) return;
    const s = p.sarcina;
    rc(sarcina, h('p', { class: 'dm-q' }, s.q), tastaturaEl((l, btn) => {
      if (l === s.bun) {
        btn.classList.add('bine');
        sarcina.querySelectorAll('button').forEach((b) => (b.disabled = true));
        rc(masa, grilaEl(MICA, A.valori.map((v, k2) => (k2 === A.tinta ? l : v)), { lumina: A.lumina, stare: (k2) => (k2 === A.tinta ? ['bun', 'nou'] : []) }));
        kooli.spune(VORBE.lectieBine, 'bravo');
        inainte.disabled = false;
      } else {
        btn.classList.add('rau');
        btn.disabled = true;
        const t = MICA.solutie[A.tinta];
        const sfat = deCeNu(l, t, false);
        kooli.spune(sfat.startsWith('Aproape') ? sfat : VORBE.lectieGresit, 'ganditor');
      }
    }, null, { litere: s.litere }));
  };
  // pasul „completăm împreună”: integrama mică întreagă, cu tastatura dedesubt (prima literă a fiecărui cuvânt e dată)
  const completeaza = () => {
    masa.style.display = '';
    const val = COMPLETEAZA.slice();
    let w = MICA.cuvinte[0];
    let ales = w.celule.find((k) => !val[k]);
    const urmatoarea = () => {
      for (const v of [w, ...MICA.cuvinte]) {
        const k = v.celule.find((q) => !val[q]);
        if (k != null) return [v, k];
      }
      return [null, null];
    };
    const deseneaza = () => {
      rc(masa, grilaEl(MICA, val, { lumina: w?.celule, ales, stare: (k) => (val[k] && COMPLETEAZA[k] === '' ? ['bun'] : COMPLETEAZA[k] ? ['dat'] : []), onclick: (k) => {
        if (COMPLETEAZA[k]) return kooli.spune(VORBE.dat, 'ganditor');
        if (val[k]) return kooli.spune(VORBE.dejaBun);
        const lista = MICA.cuvinte.filter((v) => v.celule.includes(k));
        w = lista.length > 1 && lista[0] === w ? lista[1] : lista[0];
        ales = k;
        deseneaza();
        kooli.spune(w.d, 'curios');
      } }));
      rc(ghicitori, ...MICA.cuvinte.map((v) => ghicitoareEl(v, { ales: v === w, gata: v.celule.every((q) => val[q]) })));
    };
    rc(sarcina, tastaturaEl((l) => {
      if (ales == null) return kooli.spune(VORBE.alege);
      if (l !== MICA.solutie[ales]) return kooli.spune(deCeNu(l, MICA.solutie[ales], MICA.cuvinte.filter((v) => v.celule.includes(ales)).length > 1), 'ganditor');
      val[ales] = l;
      const terminat = w.celule.every((q) => val[q]);
      [w, ales] = urmatoarea();
      deseneaza();
      if (ales == null) {
        kooli.spune(VORBE.rezolvat, 'bravo');
        U.confetti?.();
        inainte.disabled = false;
      } else if (terminat) kooli.spune(VORBE.cuvantGata[0], 'bravo');
    }, null));
    deseneaza();
  };
  const gata = async () => {
    inainte.disabled = true;
    try {
      Object.assign(st, await U.api(`/copii/${c.id}/scoala-jocuri/reguli`, { joc: 'integrame' }));
    } catch { /* lecțiile s-au văzut oricum */ }
    if (apoiJoaca) {
      const clasa = st.niveluri?.integrame || 'cl1';
      try {
        const b = await banca(clasa);
        const m = I.materii(b)[0];
        alegere(c, { clasa, materie: m.id });
        return porneste(c, st, { clasa, materie: m.id, nivel: 1 }, m);
      } catch { /* mai departe, la meniu */ }
    }
    meniu(c, st, VORBE.lectiiGata);
  };
  const cartea = U.card(masa, nota, ghicitori, sarcina, puncte, h('div', { class: 'f-rand-btn' }, inapoi, inainte));
  cartea.classList.add('dm-lectie', 'ig-lectie');
  U.pagina(bara('📜 Integrame: cum se joacă?', () => (joc(st).reguli ? meniu(c, st) : U.inapoi())), kooli, cartea);
  arata(0);
}

// ---------------------------------------------------------------- 🧩 partida
async function porneste(c, st, opt, m = null) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/scoala-jocuri/start`, { joc: 'integrame', ...opt });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  joaca(c, st, p, [], m);
}

/** Trimite integrama rezolvată la server și arată rezultatul. */
async function termina(c, st, p, mutari, m) {
  p.ceas?.opreste();
  const x = joc(st);
  const inainte = { insigna: x.insigna };
  let r;
  try {
    r = await U.api(`/copii/${c.id}/scoala-jocuri/gata`, { id: p.id, mutari });
  } catch (e) {
    return greseala(e, () => meniu(c, st));
  }
  salveaza(c, null);
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  rezultatEcran(c, st, p, rezultat, inainte, m);
}

async function joaca(c, st, p, deLa = [], m = null) {
  U.pagina(U.card(h('p', { class: 'f-centru se-incarca' }, 'Se încarcă…')));
  let s;
  let b;
  try {
    b = await banca(p.opt.clasa);
    s = I.partidaNoua(b, p.opt);
  } catch (e) {
    return greseala(e, () => meniu(c, st));
  }
  const materie = m || I.materii(b).find((x) => x.id === p.opt.materie) || { id: p.opt.materie, nume: '', icon: '🧩' };
  const C = I.CLASE[s.clasa];
  const mutari = [];
  try {
    for (const mu of deLa) {
      I.muta(s, mu);
      mutari.push(mu);
    }
  } catch { /* o mutare salvată nu se mai potrivește: continuăm de unde se poate */ }
  let w = s.cuvinte.find((x) => !I.cuvantGata(s, x)) || s.cuvinte[0]; // cuvântul ales
  let ales = I.urmatoareaCasuta(s, w); // căsuța aleasă
  let gata = false;
  let lauda = 0;
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor('');
  const zona = h('div', { class: 'ig-zona' });
  const ghicitoare = h('div', { class: 'ig-curenta' });
  const actiuni = h('div', { class: 'sd-actiuni' });
  const lista = h('div', { class: 'ig-ghicitori' });
  const pastreaza = () => salveaza(c, { p: { id: p.id, seed: p.seed, opt: p.opt }, mutari });

  const alegeCuvant = (x, casuta = null) => {
    w = x;
    ales = casuta != null && !I.eBun(s, casuta) && !s.date[casuta] ? casuta : I.urmatoareaCasuta(s, x);
    deseneaza();
    if (C.poze || C.doarPoze) kooli.zi(x.d); // la cei mici, Kooli citește ghicitoarea (când e înregistrată)
  };
  const deseneaza = () => {
    rc(zona, grilaEl(s, s.grila, {
      lumina: w?.celule, ales,
      stare: (i) => [...(s.date[i] ? ['dat'] : s.grila[i] ? [I.eBun(s, i) ? 'bun' : 'gresit'] : []), ...(s.ultima?.i === i && s.ultima.bun ? ['nou'] : [])],
      onclick: atinge,
    }));
    rc(ghicitoare, w ? ghicitoareEl(w, { ales: true, gata: I.cuvantGata(s, w) }) : null,
      w ? h('button', { class: 'sj-asculta ig-asculta', type: 'button', 'aria-label': 'Ascultă ghicitoarea', onclick: () => kooli.zi(w.d) }, '🔊') : null);
    const rest = I.deCompletat(s);
    const ajRamase = s.maxAjutor - s.ajutoare;
    rc(actiuni,
      h('button', { class: 'f-btn sd-ajutor', type: 'button', disabled: ajRamase <= 0, onclick: ajutor }, `💡 Ajutor (${ajRamase})`),
      h('span', { class: 'sd-rest' }, rest === 1 ? 'Mai e o literă' : `Mai sunt ${rest} ${rest >= 20 ? 'de litere' : 'litere'}`));
    const sect = (dir, titlu) => {
      const cuv = s.cuvinte.filter((x) => x.dir === dir);
      return cuv.length ? h('div', { class: 'ig-sect' }, h('h4', {}, titlu), ...cuv.map((x) => ghicitoareEl(x, { ales: x === w, gata: I.cuvantGata(s, x), onclick: () => alegeCuvant(x) }))) : null;
    };
    rc(lista, sect('o', '➡️ Orizontal'), sect('v', '⬇️ Vertical'));
  };
  const atinge = (i) => {
    if (gata) return;
    if (s.date[i]) return kooli.spune(VORBE.dat, 'ganditor');
    const cu = I.cuvinteCu(s, i);
    // a doua atingere pe aceeași căsuță de încrucișare schimbă cuvântul (orizontal ↔ vertical)
    const x = cu.length > 1 && ales === i && cu[0] === w ? cu[1] : cu.includes(w) && cu.length > 1 && ales !== i ? w : cu[0];
    if (I.eBun(s, i)) {
      alegeCuvant(x);
      return kooli.spune(VORBE.dejaBun);
    }
    alegeCuvant(x, i);
  };
  const urmatorulCuvant = () => {
    const k = s.cuvinte.indexOf(w);
    for (let q = 1; q <= s.cuvinte.length; q++) {
      const x = s.cuvinte[(k + q) % s.cuvinte.length];
      if (!I.cuvantGata(s, x)) return x;
    }
    return null;
  };
  const pune = (l) => {
    if (gata) return;
    if (ales == null) return kooli.spune(VORBE.alege, 'curios');
    const i = ales;
    I.muta(s, { i, l });
    mutari.push({ i, l });
    pastreaza();
    if (!s.ultima.bun) {
      deseneaza();
      return kooli.spune(deCeNu(l, s.solutie[i], I.cuvinteCu(s, i).length > 1), 'ganditor');
    }
    if (s.gata) return final();
    if (I.cuvantGata(s, w)) {
      kooli.spune(VORBE.cuvantGata[lauda++ % VORBE.cuvantGata.length], 'bravo');
      const urm = urmatorulCuvant();
      if (urm) return alegeCuvant(urm);
    }
    ales = I.urmatoareaCasuta(s, w, i);
    deseneaza();
  };
  const sterge = () => {
    if (gata || ales == null) return;
    let i = ales;
    if (!s.grila[i] || I.eBun(s, i)) {
      // căsuța e goală: ștergem litera greșită de dinainte, din același cuvânt
      const k = w.celule.indexOf(i);
      const inainte = w.celule.slice(0, k).reverse().find((q) => s.grila[q] && !I.eBun(s, q) && !s.date[q]);
      if (inainte == null) return;
      i = inainte;
    }
    I.muta(s, { i, l: '' });
    mutari.push({ i, l: '' });
    pastreaza();
    ales = i;
    deseneaza();
    kooli.spune(VORBE.sters);
  };
  const ajutor = () => {
    if (gata) return;
    if (s.ajutoare >= s.maxAjutor) return kooli.spune(VORBE.ajutorGata, 'ganditor');
    if (!w || I.cuvantGata(s, w)) w = urmatorulCuvant();
    if (!w) return;
    const i = ales != null && w.celule.includes(ales) && !I.eBun(s, ales) ? ales : I.urmatoareaCasuta(s, w);
    I.muta(s, { i, a: 1 });
    mutari.push({ i, a: 1 });
    pastreaza();
    if (s.gata) return final();
    kooli.spune(VORBE.ajutor, 'fericit');
    if (I.cuvantGata(s, w)) {
      const urm = urmatorulCuvant();
      if (urm) return alegeCuvant(urm);
    }
    ales = I.urmatoareaCasuta(s, w, i);
    deseneaza();
  };
  const final = async () => {
    gata = true;
    ales = null;
    deseneaza();
    document.removeEventListener('keydown', tasta);
    kooli.spune(VORBE.rezolvat, 'bravo');
    U.confetti?.();
    await pauza(1800);
    termina(c, st, p, mutari, materie);
  };
  // pe calculator: și tastatura obișnuită
  const tasta = (e) => {
    if (!document.body.contains(zona)) return document.removeEventListener('keydown', tasta);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      return sterge();
    }
    const l = e.key.length === 1 ? e.key.toLocaleUpperCase('ro-RO') : '';
    if (I.LITERE.includes(l)) {
      e.preventDefault();
      pune(l);
    }
  };
  document.addEventListener('keydown', tasta);

  const titlu = `🧩 ${materie.icon} Nivelul ${s.nivel}`;
  U.pagina(bara(titlu, () => {
    if (gata) return;
    document.removeEventListener('keydown', tasta);
    ceas.opreste?.();
    if (mutari.length) pastreaza();
    niveluri(c, st, s.clasa, materie, mutari.length ? VORBE.pastrez : null);
  }, ceas.pill), kooli,
  h('div', { class: 'ig-masa' }, h('p', { class: 'ig-sub' }, `${C.nume} · ${materie.nume}`), zona, ghicitoare, actiuni, tastaturaEl(pune, sterge)),
  U.card(h('h3', { class: 'sj-h' }, '📋 Ghicitorile'), lista));
  deseneaza();
  kooli.spune(deLa.length ? VORBE.continua : VORBE.start[C.doarPoze ? 'gradinita' : C.poze ? 'cp' : 'scoala'], 'salut');
  if (s.gata) final();
}

function rezultatEcran(c, st, p, r, inainte, m) {
  const x = joc(st);
  const op = p.opt;
  const greseli = Math.max(0, r.intrebari - r.corecte);
  const insNoua = x.insigna > inainte.insigna ? INSIGNE[x.insigna] : null;
  const urm = op.nivel < I.NR_NIVELURI ? op.nivel + 1 : null;
  const toate = !urm;
  const kooli = vorbitor('');
  U.pagina(
    bara('🧩 Integrame', () => niveluri(c, st, op.clasa, m), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'sj-final' }, `🏆 Ai rezolvat nivelul ${op.nivel}!`),
      h('p', { class: 'sj-detaliu' }, `${m.icon} ${m.nume} · ${I.CLASE[op.clasa].nume}`),
      h('p', { class: 'sj-detaliu' }, greseli ? `Ai corectat singur ${greseli === 1 ? 'o literă' : `${greseli} ${greseli >= 20 ? 'de litere' : 'litere'}`}: așa se învață! 💪` : 'Fără nicio literă greșită! ✅'),
      urm ? h('p', { class: 'sj-insigna-noua' }, `🔓 Nivelul ${urm} e deschis`) : null,
      insNoua ? h('p', { class: 'sj-insigna-noua' }, `🎖️ Insignă nouă: ${insNoua.ic} ${insNoua.nume} la integrame!`) : null,
      r.bani ? h('p', { class: 'sj-castig' }, `+${r.bani} 💰 bănuți`) : st.platite_azi >= st.pe_zi ? h('p', { class: 'sj-mic' }, 'Bănuții din Școala jocurilor s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        urm ? h('button', { class: 'f-btn verde', type: 'button', onclick: () => porneste(c, st, { ...op, nivel: urm }, m) }, `⬆️ Nivelul ${urm}`) : null,
        h('button', { class: 'f-btn alb', type: 'button', onclick: () => meniu(c, st, null, op.clasa) }, '🧩 Altă materie'))),
  );
  if (insNoua || toate) U.confetti?.();
  const t = toate ? VORBE.toate : `${VORBE.rezultat} ${VORBE.nivelNou}`;
  setTimeout(() => kooli.spune(t, 'bravo'), 300);
}

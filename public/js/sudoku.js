// 🎓 Școala jocurilor lui Kooli: 🔢 Sudoku. Kooli îl învață pe copil regula (lecțiile „Cum se joacă?”, pas cu pas,
// cu mici sarcini, ca la Școala de șah), apoi rezolvă împreună grile tot mai mari: 4 × 4, 6 × 6, 9 × 9 ușor și 9 × 9
// de maestru (fiecare nivel se deschide după ce copilul l-a rezolvat o dată pe cel dinainte).
// La „💡 Ajutor”, Kooli se uită cu copilul pe linia, pe coloana și în căsuța mare a căsuței alese și spune ce numere
// sunt deja acolo (la grilele mici, singur, la fiecare căsuță atinsă). Fără ceas care grăbește, fără clasamente:
// numerele puse greșit se arată blând, iar Kooli îl încurajează.
// Grila, regulile și verificarea sunt în sudoku-reguli.mjs (aceleași pe server, care refac grila din seed și dau
// bănuții); tot ce spune Kooli e în sudoku-texte.mjs (doar propoziții fixe, înregistrate).
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import * as S from './sudoku-reguli.mjs';
import { VORBE, LECTII, explicatie, secret, deCeNu } from './sudoku-texte.mjs';

let U = null; // uneltele din familie.js (+ inapoi: întoarcerea în Școala jocurilor)
let KOOLI = null; // Kooli băiat sau fată, după copil
const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const greseala = (e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.inapoi()) }, '← Înapoi'))));
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sj-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill sj-bani' }, `💰 ${n}`);
const joc = (st) => st.jocuri.find((j) => j.id === 'sudoku');

/** Kooli, cu emoția lui animată; spune(bula, stare, vorbit): scrie textul și îl spune (doar propozițiile înregistrate). */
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
  return el;
}

// ---------------------------------------------------------------- 🔢 grila și tastele cu numere
/**
 * Grila, desenată din butoane. o: { n, bh, bw, randuri, valori, date (căsuțele date), stare(i) → clase în plus,
 * lumina: { linie, coloana, cutie } (numerele lor), ales, culori (fiecare număr cu culoarea lui), onclick(i) }.
 */
function grilaEl(o) {
  const { n, bh, bw, valori } = o;
  const randuri = o.randuri || n;
  const L = o.lumina || {};
  const g = bh * bw === n && randuri === n ? S.geometrie(n, bh, bw) : null;
  const el = h('div', { class: `sd-grila n${n}${o.culori ? ' culori' : ''}`, style: { '--n': n } });
  for (let i = 0; i < randuri * n; i++) {
    const r = Math.floor(i / n);
    const c = i % n;
    const v = valori[i];
    const cls = ['sd-c'];
    if ((c + 1) % bw === 0 && c < n - 1) cls.push('dr');
    if ((r + 1) % bh === 0 && r < randuri - 1) cls.push('jos');
    if (o.date ? o.date[i] : v) cls.push('dat');
    if (v) cls.push(`v${v}`);
    if (L.linie === r) cls.push('lum');
    if (L.coloana === c) cls.push('lum');
    if (g && L.cutie != null && g.cutia(i) === L.cutie) cls.push('lum');
    if (o.ales === i) cls.push('ales');
    if (o.stare) cls.push(...o.stare(i));
    const txt = v ? String(v) : '';
    el.append(o.onclick
      ? h('button', { class: cls.join(' '), type: 'button', 'aria-label': `linia ${r + 1}, coloana ${c + 1}${v ? `: ${v}` : ', goală'}`, onclick: () => o.onclick(i) }, txt)
      : h('span', { class: cls.join(' ') }, txt));
  }
  return el;
}
/** Tastele cu numere (1 … n), mari, pentru degete mici. */
function tasteEl(n, onclick, { culori = false } = {}) {
  return h('div', { class: `sd-taste n${n}${culori ? ' culori' : ''}` }, ...Array.from({ length: n }, (_, k) => h('button', { class: `sd-tasta v${k + 1}`, type: 'button', onclick: (e) => onclick(k + 1, e.currentTarget) }, String(k + 1))));
}
const salvat = (c) => {
  try {
    return JSON.parse(localStorage.getItem(`sd-partida-${c.id}`) || 'null');
  } catch {
    return null;
  }
};
const salveaza = (c, x) => {
  try {
    if (x) localStorage.setItem(`sd-partida-${c.id}`, JSON.stringify(x));
    else localStorage.removeItem(`sd-partida-${c.id}`);
  } catch { /* fără stocare */ }
};

// ---------------------------------------------------------------- 🏠 ecranul Sudoku-ului
/** Deschide Sudoku-ul. st = starea Școlii jocurilor (de la server). */
export function sudokuEcran(c, st, unelte) {
  U = unelte;
  KOOLI = U.personajKooli(c);
  if (!joc(st).reguli) return lectii(c, st, true);
  meniu(c, st);
}

export const INSIGNE = [null, { ic: '🎓', nume: 'Învățăcel' }, { ic: '🥈', nume: 'Jucător' }, { ic: '🥇', nume: 'Maestru' }];
const URMATOAREA = ['Parcurge lecțiile și rezolvă un Sudoku: primești insigna 🎓 Învățăcel.', 'Rezolvă un Sudoku mare, de 9 × 9: primești insigna 🥈 Jucător.', 'Rezolvă un Sudoku de maestru: primești insigna 🥇 Maestru.', 'Ai toate insignele de Sudoku! Ești un adevărat maestru. 🥇'];

function meniu(c, st, mesaj = null) {
  const x = joc(st);
  const kooli = vorbitor('');
  const ins = INSIGNE[x.insigna];
  const deschise = x.deschise || [S.ORDINE[0]];
  const rec = st.niveluri?.sudoku;
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  const inceput = salvat(c);
  const nivel = (id, k) => {
    const N = S.NIVELURI[id];
    const des = deschise.includes(id);
    const rez = x.castig.includes(id);
    return h('button', { class: `sj-optiune sd-nivel${id === rec && des ? ' recomandat' : ''}${des ? '' : ' incuiat'}`, type: 'button', onclick: () => {
      if (!des) return kooli.spune(VORBE.incuiat, 'ganditor');
      if (st.ramas === 0) return U.gataPeAzi(c);
      porneste(c, st, { nivel: id });
    } },
    h('span', { class: 'ic' }, des ? N.icon : '🔒'),
    h('span', {}, h('b', {}, `${N.nume} · ${N.marime}`, rez ? ' ✅' : ''),
      h('small', {}, des ? `Numerele de la 1 la ${N.n} · pentru ${N.pentru}${id === rec ? ' · potrivit pentru tine ⭐' : ''}` : `Se deschide după ce rezolvi „${S.NIVELURI[S.ORDINE[k - 1]].nume}”`)));
  };
  U.pagina(
    bara('🔢 Sudoku', () => U.inapoi(), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' },
      inceput ? h('button', { class: 'sj-pas kooli', type: 'button', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : joaca(c, st, inceput.p, inceput.mutari)) },
        h('span', { class: 'ic' }, '▶️'), h('span', { class: 'txt' }, h('b', {}, 'Continuă Sudoku-ul început'), h('small', {}, `${S.NIVELURI[inceput.p.opt.nivel].nume} · ${S.NIVELURI[inceput.p.opt.nivel].marime}`))) : null,
      h('button', { class: `sj-pas${x.reguli ? ' facut' : ''}`, type: 'button', onclick: () => lectii(c, st, false) }, h('span', { class: 'ic' }, '📜'), h('span', { class: 'txt' }, h('b', {}, 'Cum se joacă?'), h('small', {}, 'Kooli îți arată regula, pas cu pas')))),
    U.card(h('h3', { class: 'sj-h' }, 'Alege Sudoku-ul'), h('div', { class: 'sj-optiuni' }, ...S.ORDINE.map(nivel)),
      st.testare ? h('p', { class: 'sj-mic' }, '🧪 Pe perioada testării, toate nivelurile sunt deschise. Altfel se deschid pe rând: rezolvi o dată un nivel și se deschide următorul.') : h('p', { class: 'sj-mic' }, 'Nivelurile se deschid pe rând: rezolvi o dată un nivel și se deschide următorul.')),
    U.card(
      h('h3', { class: 'sj-h' }, ins ? `${ins.ic} Insigna ta: ${ins.nume} la Sudoku` : '🎖️ Insigna de Sudoku'),
      h('div', { class: 'sj-insigne' }, ...INSIGNE.slice(1).map((i, k) => h('span', { class: `sj-insigna${x.insigna > k ? ' are' : ''}` }, h('b', {}, i.ic), h('small', {}, i.nume)))),
      h('p', { class: 'sj-mic' }, URMATOAREA[x.insigna]),
      h('p', { class: 'sj-mic' }, `💰 Primești bănuți pentru fiecare Sudoku rezolvat (mai mulți la grilele mari) și încă unul dacă n-ai pus niciun număr greșit. Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'Sudoku' : 'Sudoku-uri'}.`)),
  );
  kooli.spune(mesaj || (inceput ? VORBE.continua : x.jucate ? VORBE.meniu : VORBE.meniuPrima), 'salut');
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
function lectii(c, st, apoiJoaca) {
  let i = 0;
  const kooli = vorbitor('');
  const masa = h('div', { class: 'sd-lectie-masa' });
  const nota = h('p', { class: 'dm-lectie-nota sd-nota' });
  const sarcina = h('div', { class: 'dm-sarcina' });
  const puncte = h('div', { class: 'sj-puncte' });
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = h('button', { class: 'f-btn verde', onclick: () => (i < LECTII.length - 1 ? arata(i + 1) : gata()) }, 'Mai departe →');
  const arata = (k) => {
    i = Math.max(0, Math.min(LECTII.length - 1, k));
    const p = LECTII[i];
    const G = p.grila;
    const vorbit = p.sarcina ? `${p.t} ${p.sarcina.q}` : p.t;
    kooli.spune(p.t, i === LECTII.length - 1 ? 'bravo' : i % 2 ? 'curios' : null, vorbit);
    nota.textContent = p.nota || '';
    nota.style.display = p.nota ? '' : 'none';
    rc(puncte, ...LECTII.map((_, k2) => h('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === LECTII.length - 1 ? (apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles') : 'Mai departe →';
    inainte.disabled = !!(p.sarcina || p.completeaza);
    rc(sarcina);
    if (!G) {
      rc(masa);
      masa.style.display = 'none';
      return;
    }
    masa.style.display = '';
    const culori = G.n === 4;
    const tinta = (k2) => (G.tinta === k2 ? ['tinta'] : []);
    if (p.completeaza) return completeaza(p, G, culori);
    rc(masa, grilaEl({ ...G, lumina: G.lumina, culori, stare: tinta }));
    if (!p.sarcina) return;
    const s = p.sarcina;
    rc(sarcina, h('p', { class: 'dm-q' }, s.q), tasteEl(G.n, (v, btn) => {
      if (v === s.bun) {
        btn.classList.add('bine');
        sarcina.querySelectorAll('button').forEach((b) => (b.disabled = true));
        rc(masa, grilaEl({ ...G, valori: G.valori.map((x, k2) => (k2 === G.tinta ? v : x)), lumina: G.lumina, culori, stare: (k2) => (k2 === G.tinta ? ['bun', 'nou'] : []) }));
        kooli.spune(VORBE.lectieBine, 'bravo');
        inainte.disabled = false;
      } else {
        btn.classList.add('rau');
        btn.disabled = true;
        // Kooli arată cum se gândește: ce e pe linie, pe coloană și în căsuța mare
        if (G.randuri === 1) kooli.spune(VORBE.lectieGresit, 'ganditor');
        else {
          const e = explicatie(S.vecinii(G.valori, G.tinta, S.geometrie(G.n, G.bh, G.bw)));
          kooli.spune(`${VORBE.lectieGresit} ${e.bula}`, 'ganditor', `${VORBE.lectieGresit} ${e.vorbit}`);
        }
      }
    }, { culori }));
  };
  // pasul „completăm împreună”: grila mică întreagă, cu tastele dedesubt
  const completeaza = (p, G, culori) => {
    const g = S.geometrie(G.n, G.bh, G.bw);
    const sol = G.valori.slice();
    const goale = G.valori.map((v, k) => (v ? null : k)).filter((k) => k != null);
    // soluția: grila mică se completează singură cu judecată
    const plin = S.rezolvaLogic(G.valori, g, 'simplu');
    goale.forEach((k) => (sol[k] = plin[k]));
    const val = G.valori.slice();
    let ales = goale[0];
    const deseneaza = () => {
      rc(masa, grilaEl({ ...G, valori: val, date: G.valori, ales, culori, lumina: ales == null ? {} : { linie: g.linia(ales), coloana: g.coloana(ales), cutie: g.cutia(ales) }, onclick: (k) => {
        if (G.valori[k]) return kooli.spune(VORBE.dat, 'ganditor');
        if (val[k]) return kooli.spune(VORBE.dejaBun);
        ales = k;
        deseneaza();
        const e = explicatie(S.vecinii(val, k, g));
        kooli.spune(e.bula, 'curios', e.vorbit);
      }, stare: (k) => (val[k] && !G.valori[k] ? ['bun'] : []) }));
    };
    rc(sarcina, tasteEl(G.n, (v) => {
      if (ales == null) return kooli.spune(VORBE.alege);
      if (v !== sol[ales]) return kooli.spune(deCeNu(S.ciocniri(val, ales, v, g)).bula, 'ganditor');
      val[ales] = v;
      const urm = goale.find((k) => !val[k]);
      ales = urm ?? null;
      deseneaza();
      if (urm == null) {
        kooli.spune(VORBE.rezolvat, 'bravo');
        U.confetti?.();
        inainte.disabled = false;
      } else {
        const e = explicatie(S.vecinii(val, urm, g));
        kooli.spune(`${VORBE.corect[0]} ${e.bula}`, 'bravo', `${VORBE.corect[0]} ${e.vorbit}`);
      }
    }, { culori }));
    deseneaza();
  };
  const gata = async () => {
    inainte.disabled = true;
    try {
      Object.assign(st, await U.api(`/copii/${c.id}/scoala-jocuri/reguli`, { joc: 'sudoku' }));
    } catch { /* lecțiile s-au văzut oricum */ }
    if (apoiJoaca) porneste(c, st, { nivel: S.ORDINE[0] });
    else meniu(c, st, VORBE.lectiiGata);
  };
  const cartea = U.card(masa, nota, sarcina, puncte, h('div', { class: 'f-rand-btn' }, inapoi, inainte));
  cartea.classList.add('dm-lectie', 'sd-lectie');
  U.pagina(bara('📜 Sudoku: cum se joacă?', () => (joc(st).reguli ? meniu(c, st) : U.inapoi())), kooli, cartea);
  arata(0);
}

// ---------------------------------------------------------------- 🔢 partida
async function porneste(c, st, opt) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/scoala-jocuri/start`, { joc: 'sudoku', ...opt });
  } catch (e) {
    return meniu(c, st, e.message);
  }
  joaca(c, st, p, []);
}

/** Trimite grila rezolvată la server și arată rezultatul. */
async function termina(c, st, p, mutari) {
  p.ceas?.opreste();
  const x = joc(st);
  const inainte = { insigna: x.insigna, deschise: (x.deschise || []).slice() };
  let r;
  try {
    r = await U.api(`/copii/${c.id}/scoala-jocuri/gata`, { id: p.id, mutari });
  } catch (e) {
    return greseala(e, () => meniu(c, st));
  }
  salveaza(c, null);
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  rezultatEcran(c, st, p, rezultat, inainte);
}

function joaca(c, st, p, deLa = []) {
  const s = S.sudokuNou(p.seed, p.opt);
  const N = S.NIVELURI[s.nivel];
  const g = S.geometrie(s.n, s.bh, s.bw);
  const mutari = [];
  try {
    for (const m of deLa) {
      S.muta(s, m);
      mutari.push(m);
    }
  } catch { /* o mutare salvată nu se mai potrivește: continuăm de unde se poate */ }
  let ales = null;
  let explicat = null; // căsuța pentru care Kooli a explicat deja (al doilea „Ajutor” spune numărul)
  let ciocnite = [];
  let gata = false;
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor('');
  const zona = h('div', { class: 'sd-zona' });
  const taste = h('div', {});
  const actiuni = h('div', { class: 'sd-actiuni' });
  const curata = () => s.grila.map((v, i) => (v === s.solutie[i] ? v : 0)); // fără numerele greșite
  const bune = (u) => u.every((i) => s.grila[i] === s.solutie[i]);
  const pastreaza = () => salveaza(c, { p: { id: p.id, seed: p.seed, opt: p.opt }, mutari });

  const deseneaza = () => {
    rc(zona, grilaEl({
      n: s.n, bh: s.bh, bw: s.bw, valori: s.grila, date: s.date, ales, culori: N.culori,
      lumina: ales == null ? {} : { linie: g.linia(ales), coloana: g.coloana(ales), cutie: g.cutia(ales) },
      stare: (i) => [...(s.date[i] ? [] : s.grila[i] ? [s.grila[i] === s.solutie[i] ? 'bun' : 'gresit'] : []), ...(ciocnite.includes(i) ? ['cioc'] : []), ...(s.ultima?.i === i && s.ultima.bun ? ['nou'] : [])],
      onclick: atinge,
    }));
    const rest = S.deCompletat(s);
    rc(actiuni,
      h('button', { class: 'f-btn sd-ajutor', type: 'button', onclick: ajutor }, '💡 Ajutor'),
      ales != null && s.grila[ales] && !S.eBun(s, ales) ? h('button', { class: 'f-btn alb', type: 'button', onclick: sterge }, '🧽 Șterge') : null,
      h('span', { class: 'sd-rest' }, rest === 1 ? 'Mai e o căsuță' : `Mai sunt ${rest} căsuțe`));
  };
  const explica = (i) => {
    const cur = curata();
    const e = explicatie(S.vecinii(cur, i, g), S.candidati(cur, i, g));
    explicat = i;
    kooli.spune(e.bula, 'curios', e.vorbit);
  };
  const atinge = (i) => {
    if (gata) return;
    ciocnite = [];
    if (s.date[i]) {
      ales = null;
      deseneaza();
      return kooli.spune(VORBE.dat, 'ganditor');
    }
    if (S.eBun(s, i)) {
      ales = null;
      deseneaza();
      return kooli.spune(VORBE.dejaBun);
    }
    ales = i;
    deseneaza();
    if (N.explica && explicat !== i) explica(i);
  };
  const pune = (v) => {
    if (gata) return;
    if (ales == null) return kooli.spune(VORBE.alege, 'curios');
    const i = ales;
    const cioc = S.ciocniri(curata(), i, v, g);
    S.muta(s, { i, v });
    mutari.push({ i, v });
    pastreaza();
    if (!s.ultima.bun) {
      ciocnite = [...cioc.linie, ...cioc.coloana, ...cioc.cutie];
      deseneaza();
      const e = deCeNu(cioc);
      return kooli.spune(e.bula, 'ganditor', e.vorbit);
    }
    ciocnite = [];
    ales = null;
    explicat = null;
    // laudă; la o linie, o coloană sau o căsuță mare întreagă, Kooli se bucură mai tare
    const gataU = bune(g.linii[g.linia(i)]) ? VORBE.linieGata : bune(g.coloane[g.coloana(i)]) ? VORBE.coloanaGata : bune(g.cutii[g.cutia(i)]) ? VORBE.cutieGata : null;
    deseneaza();
    if (s.gata) return final();
    kooli.spune(gataU || VORBE.corect[s.corecte % VORBE.corect.length], 'bravo');
  };
  const sterge = () => {
    if (ales == null || !s.grila[ales] || S.eBun(s, ales)) return;
    S.muta(s, { i: ales, v: 0 });
    mutari.push({ i: ales, v: 0 });
    pastreaza();
    ciocnite = [];
    deseneaza();
    kooli.spune(VORBE.sters);
  };
  const ajutor = () => {
    if (gata) return;
    ciocnite = [];
    if (ales == null || S.eBun(s, ales)) {
      ales = S.ceaMaiUsoara(s);
      if (ales == null) return;
      explicat = null;
    }
    deseneaza();
    if (explicat === ales) {
      const e = secret(s.solutie[ales]);
      return kooli.spune(e.bula, 'fericit', e.vorbit);
    }
    explica(ales);
  };
  const final = async () => {
    gata = true;
    ales = null;
    deseneaza();
    kooli.spune(VORBE.rezolvat, 'bravo');
    U.confetti?.();
    await pauza(1800);
    termina(c, st, p, mutari);
  };

  U.pagina(bara(`🔢 ${N.nume} · ${N.marime}`, () => {
    if (gata) return;
    ceas.opreste?.();
    if (mutari.length) pastreaza();
    meniu(c, st, mutari.length ? VORBE.pastrez : null);
  }, ceas.pill), kooli, h('div', { class: `sd-masa n${s.n}` }, zona, taste, actiuni));
  rc(taste, tasteEl(s.n, pune, { culori: N.culori }));
  deseneaza();
  kooli.spune(deLa.length ? VORBE.continua : VORBE.start[s.nivel], 'salut');
  if (s.gata) final();
}

function rezultatEcran(c, st, p, r, inainte) {
  const x = joc(st);
  const N = S.NIVELURI[p.opt.nivel];
  const greseli = Math.max(0, r.intrebari - r.corecte);
  const nouDeschis = (x.deschise || []).find((id) => !inainte.deschise.includes(id));
  const insNoua = x.insigna > inainte.insigna ? INSIGNE[x.insigna] : null;
  const urm = S.ORDINE[S.ORDINE.indexOf(p.opt.nivel) + 1];
  const kooli = vorbitor('');
  U.pagina(
    bara('🔢 Sudoku', () => meniu(c, st), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'sj-final' }, `🏆 Ai rezolvat ${N.nume}!`),
      h('p', { class: 'sj-detaliu' }, `Ai completat ${r.corecte} ${r.corecte === 1 ? 'căsuță' : r.corecte >= 20 ? 'de căsuțe' : 'căsuțe'}.`),
      h('p', { class: 'sj-detaliu' }, greseli ? `Ai corectat singur ${greseli === 1 ? 'un număr' : `${greseli} numere`}: așa se învață! 💪` : 'Fără niciun număr greșit! ✅'),
      nouDeschis ? h('p', { class: 'sj-insigna-noua' }, `🔓 Nivel nou: ${S.NIVELURI[nouDeschis].icon} ${S.NIVELURI[nouDeschis].nume} (${S.NIVELURI[nouDeschis].marime})`) : null,
      insNoua ? h('p', { class: 'sj-insigna-noua' }, `🎖️ Insignă nouă: ${insNoua.ic} ${insNoua.nume} la Sudoku!`) : null,
      r.bani ? h('p', { class: 'sj-castig' }, `+${r.bani} 💰 bănuți`) : st.platite_azi >= st.pe_zi ? h('p', { class: 'sj-mic' }, 'Bănuții din Școala jocurilor s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn verde', type: 'button', onclick: () => porneste(c, st, { nivel: p.opt.nivel }) }, '🔁 Încă un Sudoku'),
        urm && (x.deschise || []).includes(urm) ? h('button', { class: 'f-btn', type: 'button', onclick: () => porneste(c, st, { nivel: urm }) }, `⬆️ ${S.NIVELURI[urm].nume}`) : null,
        h('button', { class: 'f-btn alb', type: 'button', onclick: () => meniu(c, st) }, '🔢 Înapoi la Sudoku'))),
  );
  if (insNoua || nouDeschis) U.confetti?.();
  const t = nouDeschis ? `${VORBE.rezultat} ${VORBE.nivelNou[nouDeschis]}` : VORBE.rezultat;
  setTimeout(() => kooli.spune(t, 'bravo'), 300);
}

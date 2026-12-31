// 🎓 Școala jocurilor lui Kooli: drumul comun al jocurilor de masă în doi (⚪ Moara, 🌰 Mancala, ✏️ Pătrățelele,
// 🔴 Damele, ⚫ Cinci la rând, 🃏 Perechi): 📜 „Cum se joacă?” (lecțiile pas cu pas, prima dată singure, cu mici sarcini)
// → joc cu Kooli pe 3 niveluri → joc cu familia pe același telefon (Kooli e arbitrul) → insigna jocului (3 trepte).
// Fără ceas care grăbește și fără clasamente. Kooli joacă aici, pe telefon (mutările lui vin din <joc>-reguli.mjs,
// deterministe), iar la final serverul rejoacă partida din mutările copilului și dă bănuții (server/scoala-jocuri.js).
// Fiecare joc dă aici doar ce are al lui: regulile (G.R), lecțiile (G.LECTII), tabla (G.tabla), desenul din lecții
// (G.demo) și ce spune Kooli după o mutare (G.descrie) sau când e rândul cuiva (G.indemn).
import { h } from './ui.js';
import { imgEmotie, arataEmotie } from './emotii.js';
import { VORBE } from './tabla-texte.mjs';

let U = null; // uneltele din familie.js (+ inapoi: întoarcerea în Școala jocurilor)
let KOOLI = null; // Kooli băiat sau fată, după copil
export const rc = (el, ...x) => el.replaceChildren(...x.filter((y) => y != null && y !== false));
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const greseala = (e, inapoi) => U.pagina(U.card(U.eroare(e.message), h('div', { class: 'f-rand-btn' }, h('button', { class: 'f-btn alb', onclick: inapoi || (() => U.inapoi()) }, '← Înapoi'))));
const bara = (titlu, inapoi, ...dreapta) => h('div', { class: 'f-bara sj-bara' },
  h('button', { class: 'f-btn alb mic', onclick: inapoi, 'aria-label': 'Înapoi' }, '←'),
  h('div', { class: 'nume' }, titlu),
  h('div', { class: 'dreapta' }, ...dreapta));
const bani = (n) => h('span', { class: 'f-pill sj-bani' }, `💰 ${n}`);
const jocDin = (st, G) => st.jocuri.find((j) => j.id === G.id) || { reguli: false, jucate: 0, castigate: 0, familie: 0, insigna: 0, castig: [] };

/** Kooli, cu emoția lui animată; spune(bula, stare, vorbit): scrie textul și îl spune (doar propozițiile înregistrate). */
export function vorbitor(text, titlu = 'Kooli') {
  const img = imgEmotie(KOOLI, 'salut', 60, { apoi: 3000 });
  const bula = h('div', { class: 'sj-bula' }, text);
  let ultim = text;
  const zi = (t) => U.spune?.(t, { voce: 'M' })?.catch?.(() => {});
  const asculta = U.spune ? h('button', { class: 'sj-asculta', type: 'button', 'aria-label': 'Ascultă', title: 'Ascultă', onclick: () => zi(ultim) }, '🔊') : null;
  const el = h('div', { class: 'sj-vorbitor' }, h('div', { class: 'sj-vorbitor-img' }, img), h('div', { class: 'sj-vorbitor-txt' }, h('b', {}, titlu), bula), asculta);
  el.spune = (t, stare = null, vorbit = t) => {
    bula.textContent = t;
    ultim = vorbit;
    bula.classList.remove('nou');
    void bula.offsetWidth;
    bula.classList.add('nou');
    if (stare) arataEmotie(img, KOOLI, stare, { apoi: 2200 });
    if (vorbit) zi(vorbit);
  };
  return el;
}

export const INSIGNE = [null, { ic: '🎓', nume: 'Învățăcel' }, { ic: '🥈', nume: 'Jucător' }, { ic: '🥇', nume: 'Maestru' }];
const URMATOAREA = ['Parcurge lecțiile și joacă o partidă: primești insigna 🎓 Învățăcel.', 'Câștigă o partidă „Ca la școală”: primești insigna 🥈 Jucător.', 'Câștigă o partidă cu „Kooli isteț”: primești insigna 🥇 Maestru.'];

// ---------------------------------------------------------------- 🏠 ecranul jocului
/** Deschide un joc de masă. st = starea Școlii jocurilor (de la server); G = jocul (vezi capul fișierului). */
export function tablaEcran(c, st, unelte, G) {
  U = unelte;
  KOOLI = U.personajKooli(c);
  if (!jocDin(st, G).reguli) return lectii(c, st, G, true);
  meniu(c, st, G);
}

function meniu(c, st, G, mesaj = null) {
  const x = jocDin(st, G);
  const kooli = vorbitor(mesaj || (x.jucate || x.familie ? VORBE.meniu : VORBE.meniuPrima));
  const ins = INSIGNE[x.insigna];
  const pas = (ic, b, s, cls, onclick) => h('button', { class: `sj-pas ${cls}`, type: 'button', onclick }, h('span', { class: 'ic' }, ic), h('span', { class: 'txt' }, h('b', {}, b), h('small', {}, s)));
  const ramase = Math.max(0, st.pe_zi - st.platite_azi);
  U.pagina(
    bara(`${G.icon} ${G.nume}`, () => U.inapoi(), bani(st.coins)),
    kooli,
    h('div', { class: 'sj-pasi' },
      pas('📜', 'Cum se joacă?', 'Kooli îți arată regulile, pas cu pas', x.reguli ? 'facut' : '', () => lectii(c, st, G, false)),
      pas(imgEmotie(KOOLI, 'fericit', 40), 'Joc cu Kooli', x.jucate ? `Ai jucat ${x.jucate} ${x.jucate === 1 ? 'partidă' : 'partide'} · ai câștigat ${x.castigate}` : '3 niveluri: grădiniță, școală, isteț', 'kooli', () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, G, 'kooli'))),
      pas('👨‍👩‍👧', 'Joc cu familia', x.familie ? `Ați jucat ${x.familie} ${x.familie === 1 ? 'partidă' : 'partide'} în familie` : 'În doi pe același telefon, pe rând', 'familie', () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, G, 'familie')))),
    U.card(
      h('h3', { class: 'sj-h' }, ins ? `${ins.ic} Insigna ta: ${ins.nume} la ${G.laJoc}` : `🎖️ Insigna de ${G.laJoc}`),
      h('div', { class: 'sj-insigne' }, ...INSIGNE.slice(1).map((i, k) => h('span', { class: `sj-insigna${x.insigna > k ? ' are' : ''}` }, h('b', {}, i.ic), h('small', {}, i.nume)))),
      h('p', { class: 'sj-mic' }, URMATOAREA[x.insigna] || `Ai toate insignele la ${G.laJoc}! Ești un adevărat maestru. 🥇`),
      h('p', { class: 'sj-mic' }, `💰 ${G.baniText || 'Cu Kooli primești bănuți când câștigi.'} Azi mai poți primi bănuți la ${ramase} ${ramase === 1 ? 'partidă' : 'partide'}.`)),
  );
  if (mesaj) setTimeout(() => kooli.spune(mesaj), 200);
}

// ---------------------------------------------------------------- 📜 „Cum se joacă?”: lecțiile, pas cu pas
// Un pas: t (ce spune Kooli), demo (ce se vede pe tablă, desenat de G.demo), nota (sub tablă) și, la unii pași,
// sarcina: { q, variante: [text sau număr], bun } (alege răspunsul) sau { q, atinge: [id-urile bune] } (atinge pe tablă).
// Copilul trece mai departe doar după răspunsul bun (fără grabă și fără pedeapsă).
function lectii(c, st, G, apoiJoaca) {
  const L = G.LECTII;
  let i = 0;
  const kooli = vorbitor('');
  const masa = h('div', { class: `tb-lectie-masa ${G.id}` });
  const nota = h('p', { class: 'dm-lectie-nota' });
  const sarcina = h('div', { class: 'dm-sarcina' });
  const puncte = h('div', { class: 'sj-puncte' });
  const inapoi = h('button', { class: 'f-btn alb', onclick: () => arata(i - 1) }, '← Înapoi');
  const inainte = h('button', { class: 'f-btn verde', onclick: () => (i < L.length - 1 ? arata(i + 1) : gata()) }, 'Mai departe →');
  const bine = () => {
    kooli.spune(VORBE.lectieBine, 'bravo');
    inainte.disabled = false;
  };
  const arata = (k) => {
    i = Math.max(0, Math.min(L.length - 1, k));
    const p = L[i];
    kooli.spune(p.t, i === L.length - 1 ? 'bravo' : i % 2 ? 'curios' : null);
    const s = p.sarcina;
    let rezolvat = false;
    const demo = p.demo ? G.demo(p.demo, {
      atinge: s?.atinge ? (id) => {
        if (rezolvat) return false;
        if (s.atinge.includes(id)) {
          rezolvat = true;
          bine();
          return true;
        }
        kooli.spune(VORBE.lectieGresit, 'ganditor');
        return false;
      } : null,
    }) : null;
    rc(masa, demo);
    masa.style.display = demo ? '' : 'none';
    nota.textContent = p.nota || '';
    nota.style.display = p.nota ? '' : 'none';
    rc(puncte, ...L.map((_, k2) => h('span', { class: k2 === i ? 'activ' : k2 < i ? 'trecut' : '' })));
    inapoi.disabled = i === 0;
    inainte.textContent = i === L.length - 1 ? (apoiJoaca ? '✅ Am înțeles! Hai să jucăm' : '✅ Am înțeles') : 'Mai departe →';
    inainte.disabled = !!s;
    if (!s) return rc(sarcina);
    if (s.atinge) return rc(sarcina, h('p', { class: 'dm-q' }, s.q));
    rc(sarcina, h('p', { class: 'dm-q' }, s.q), h('div', { class: 'dm-variante' }, ...s.variante.map((v) => {
      const b = h('button', { class: `f-btn ${typeof v === 'number' ? 'dm-nr' : 'tb-var'}`, type: 'button' }, String(v));
      b.onclick = () => {
        if (v === s.bun) {
          b.classList.add('bine');
          sarcina.querySelectorAll('button').forEach((y) => (y.disabled = true));
          bine();
        } else {
          b.classList.add('rau');
          b.disabled = true;
          kooli.spune(VORBE.lectieGresit, 'ganditor');
        }
      };
      return b;
    })));
  };
  const gata = async () => {
    inainte.disabled = true;
    try {
      Object.assign(st, await U.api(`/copii/${c.id}/scoala-jocuri/reguli`, { joc: G.id }));
    } catch { /* lecțiile s-au văzut oricum */ }
    if (apoiJoaca) optiuni(c, st, G, 'kooli');
    else meniu(c, st, G, VORBE.lectiiGata);
  };
  const cartea = U.card(masa, nota, sarcina, puncte, h('div', { class: 'f-rand-btn' }, inapoi, inainte));
  cartea.classList.add('dm-lectie');
  U.pagina(bara(`📜 ${G.nume}: cum se joacă?`, () => (jocDin(st, G).reguli ? meniu(c, st, G) : U.inapoi())), kooli, cartea);
  arata(0);
}

// ---------------------------------------------------------------- ⚙️ înainte de partidă
const PARTENERI = ['Mama', 'Tata', 'Fratele', 'Sora', 'Bunica', 'Bunicul', 'Un prieten'];
function optiuni(c, st, G, cu) {
  let partener = (() => {
    try {
      return localStorage.getItem(`dm-partener-${c.id}`) || 'Mama';
    } catch {
      return 'Mama';
    }
  })();
  const cine = h('div', {});
  const arataCine = () => {
    if (cu !== 'familie') return rc(cine);
    rc(cine, h('h3', { class: 'sj-h' }, 'Cu cine joci?'), h('div', { class: 'dm-parteneri' }, ...PARTENERI.map((n) => h('button', { class: `sj-nr${n === partener ? ' ales' : ''}`, type: 'button', onclick: () => ((partener = n), arataCine()) }, n))));
  };
  arataCine();
  const rec = st.niveluri?.[G.id];
  const nivel = (id) => {
    const N = G.R.NIVELURI[id];
    const e = id === rec;
    return h('button', { class: `sj-optiune${e ? ' recomandat' : ''}`, type: 'button', onclick: () => {
      try {
        if (cu === 'familie') localStorage.setItem(`dm-partener-${c.id}`, partener);
      } catch { /* fără stocare */ }
      porneste(c, st, G, { nivel: id, cu }, partener);
    } },
    h('span', { class: 'ic' }, N.icon),
    h('span', {}, h('b', {}, N.nume), h('small', {}, `${G.nivelText(id, cu)}${cu === 'familie' ? '' : N.ajutor ? ' · cu ajutorul lui Kooli' : ' · fără ajutor'} · pentru ${N.pentru}${e ? ' · potrivit pentru tine ⭐' : ''}`)));
  };
  // în familie, doar tablele care chiar diferă (nivelul lui Kooli nu contează); o singură tablă = un singur buton
  const ids = cu === 'familie' && G.familieNiveluri ? G.familieNiveluri : Object.keys(G.R.NIVELURI);
  const unul = (id) => h('button', { class: 'sj-optiune recomandat', type: 'button', onclick: () => {
    try {
      localStorage.setItem(`dm-partener-${c.id}`, partener);
    } catch { /* fără stocare */ }
    porneste(c, st, G, { nivel: id, cu }, partener);
  } }, h('span', { class: 'ic' }, G.icon), h('span', {}, h('b', {}, 'Hai să jucăm!'), h('small', {}, G.nivelText(id, cu))));
  U.pagina(bara(cu === 'familie' ? `👨‍👩‍👧 ${G.nume} cu familia` : `${G.icon} ${G.nume} cu Kooli`, () => meniu(c, st, G)),
    U.card(cine, h('h3', { class: 'sj-h' }, cu === 'familie' ? (ids.length === 1 ? 'Tabla' : 'Alege tabla') : 'Alege nivelul'), h('div', { class: 'sj-optiuni' }, ...(ids.length === 1 ? [unul(ids[0])] : ids.map(nivel))),
      cu === 'familie' ? h('p', { class: 'sj-mic' }, `Jucați pe același telefon, pe rând. ${G.familieText || 'Kooli e arbitrul: spune al cui e rândul.'}`) : null,
      h('p', { class: 'sj-mic' }, h('button', { class: 'sj-link', type: 'button', onclick: () => lectii(c, st, G, false) }, '📜 Vreau să revăd regulile'))));
}

async function porneste(c, st, G, opt, partener) {
  if (st.ramas === 0) return U.gataPeAzi(c);
  let p;
  try {
    p = await U.api(`/copii/${c.id}/scoala-jocuri/start`, { joc: G.id, ...opt });
  } catch (e) {
    return meniu(c, st, G, e.message);
  }
  joaca(c, st, G, p, partener);
}

/** Trimite partida la server și arată rezultatul. */
async function termina(c, st, G, p, s, mutari, extra = {}) {
  p.ceas?.opreste();
  const inainte = jocDin(st, G).insigna;
  let r;
  try {
    r = await U.api(`/copii/${c.id}/scoala-jocuri/gata`, { id: p.id, mutari, ...(extra.renunt ? { renunt: true } : {}) });
  } catch (e) {
    return greseala(e, () => meniu(c, st, G));
  }
  const { rezultat, ...nou } = r;
  Object.assign(st, nou);
  if (extra.renunt) return meniu(c, st, G, VORBE.renunt);
  rezultatEcran(c, st, G, p, s, rezultat, extra, inainte);
}

// ---------------------------------------------------------------- 🎲 partida
function joaca(c, st, G, p, partener) {
  const R = G.R;
  const s = R.nou(p.seed, p.opt);
  const N = R.NIVELURI[s.nivel];
  const familie = s.cu === 'familie';
  const nume = familie ? [c.first_name, partener] : ['Tu', 'Kooli'];
  const mutari = [];
  let ocupat = false;
  let sfat = null; // mutarea arătată de „💡 Ajutor”
  const ceas = (p.ceas = U.cronometruJoc(c, st.ramas, () => (st.ramas = 0)));
  const kooli = vorbitor('', familie ? 'Kooli, arbitrul' : 'Kooli');
  const om = (i) => familie || i === 0;
  const ctx = {
    familie, nume, N, c,
    ajutor: familie || N.ajutor,
    cine: (i) => nume[i],
    eu: (i) => !familie && i === 0,
    poate: () => !ocupat && !s.gata && om(s.rand),
    spune: (t, stare = null, vorbit = t) => kooli.spune(t, stare, vorbit),
    sfat: () => sfat,
    muta: (m) => muta(m),
    deschide: (...x) => ((modal.style.display = ''), rc(modal, h('div', { class: 'dm-modal-card' }, ...x))),
    inchide: () => (modal.style.display = 'none'),
  };
  const info = h('div', { class: 'tb-info' });
  const actiuni = h('div', { class: 'tb-actiuni' });
  const modal = h('div', { class: 'dm-modal', style: { display: 'none' } });
  const tabla = G.tabla(s, ctx);
  // al cui e rândul: cele două „piese” ale jucătorilor, cu cel de la rând luminat
  const jucator = (i) => h('span', { class: `tb-jucator j${i}${s.rand === i && !s.gata ? ' rand' : ''}` },
    !familie && i === 1 ? imgEmotie(KOOLI, 'salut', 28) : h('span', { class: 'tb-om' }, i === 0 ? '🧒' : '🧑'),
    h('span', { class: `tb-semn j${i}`, html: G.semn ? G.semn(i) : '' }), h('b', {}, nume[i]), G.scor ? h('span', { class: 'tb-scor' }, G.scor(s, i)) : null);
  const deseneaza = () => {
    rc(info, jucator(0), jucator(1));
    tabla.deseneaza();
    const randul = ctx.poate();
    rc(actiuni,
      randul && ctx.ajutor ? h('button', { class: 'f-btn alb mic', type: 'button', onclick: ajuta }, '💡 Ajutor') : null,
      !randul && !s.gata ? h('small', { class: 'tb-asteapta' }, familie ? '' : VORBE.maGandesc) : null);
  };
  const ajuta = () => {
    if (!ctx.poate()) return;
    sfat = (R.sfat || R.ai)(R.copie(s), familie ? 'scoala' : 'istet');
    if (!sfat) return kooli.spune(G.faraSfat || VORBE.sfat, 'ganditor');
    deseneaza();
    const t = G.sfatText?.(s, sfat, ctx) || VORBE.sfat;
    kooli.spune(t, 'curios');
  };
  const indemn = () => {
    if (s.gata) return;
    const t = G.indemn(s, ctx);
    if (familie) kooli.spune(`${nume[s.rand]}, ${t.charAt(0).toLowerCase()}${t.slice(1)}`, null, t);
    else kooli.spune(t);
  };
  const spuneMutarea = () => {
    const d = G.descrie(s, ctx);
    if (d) kooli.spune(d.t, d.stare || null, d.vorbit ?? d.t);
    return d;
  };

  async function muta(m) {
    if (!ctx.poate()) return false;
    try {
      R.muta(s, m);
    } catch (e) {
      kooli.spune(VORBE.nuMerge, 'ganditor');
      return false;
    }
    ocupat = true;
    sfat = null;
    mutari.push(m);
    if (familie) {
      // Kooli, arbitrul: ce s-a întâmplat și al cui e rândul
      const d = G.descrie(s, ctx);
      deseneaza();
      ocupat = false;
      deseneaza();
      if (s.gata) {
        if (d) kooli.spune(d.t, d.stare || null, d.vorbit ?? d.t);
        await pauza(900);
        final();
        return true;
      }
      const t = G.indemn(s, ctx);
      kooli.spune(`${d ? `${d.t} ` : ''}${nume[s.rand]}, ${t.charAt(0).toLowerCase()}${t.slice(1)}`, d?.stare || null, t);
      return true;
    }
    spuneMutarea();
    deseneaza();
    let dKooli = null;
    if (!s.gata && !om(s.rand)) await pauza(900);
    while (!s.gata && !om(s.rand)) {
      deseneaza();
      await pauza(500);
      R.muta(s, R.ai(s));
      dKooli = spuneMutarea() || { t: '' };
      deseneaza();
      await pauza(G.pauzaKooli || 900);
    }
    ocupat = false;
    deseneaza();
    if (s.gata) {
      await pauza(700);
      final();
      return true;
    }
    // după mutarea lui Kooli rămâne în balon ce a făcut el; dacă tot copilul e la rând (de ex. după o groapă câștigată), îi spunem ce urmează
    if (!dKooli) setTimeout(() => ctx.poate() && indemn(), 700);
    else kooli.spune(`${dKooli.t} ${VORBE.randTau}`.trim(), dKooli.stare || null, `${dKooli.vorbit ?? dKooli.t} ${VORBE.randTau}`.trim());
    return true;
  }

  const final = async () => {
    const t = s.castigator == null ? VORBE.egalitate : familie ? `🏆 A câștigat ${nume[s.castigator]}!` : s.castigator === 0 ? VORBE.aiCastigat : VORBE.amCastigat;
    kooli.spune(t, s.castigator === 0 ? 'bravo' : null, familie && s.castigator != null ? '' : t);
    deseneaza();
    await pauza(1600);
    termina(c, st, G, p, s, mutari, familie ? { nume } : {});
  };

  U.pagina(bara(familie ? `👨‍👩‍👧 ${G.nume}` : `${G.icon} ${G.nume} · ${N.icon} ${N.nume}`, () => {
    if (confirm('Ieși din partidă? Partida nu se termină și nu primești bănuți.')) termina(c, st, G, p, s, mutari, { renunt: true });
  }, ceas.pill), kooli, h('div', { class: `tb-masa ${G.id}` }, info, tabla.el, actiuni), modal);
  deseneaza();
  if (familie) kooli.spune(`${VORBE.arbitru} ${nume[0]} începe.`, null, VORBE.arbitru);
  else kooli.spune(G.start?.(s, ctx) || G.indemn(s, ctx));
}

function rezultatEcran(c, st, G, p, s, r, extra, insignaInainte) {
  const familie = p.opt.cu === 'familie';
  const x = jocDin(st, G);
  const nume = extra.nume || ['Tu', 'Kooli'];
  const titlu = familie ? (r.castigator == null ? '🤝 Egalitate!' : `🏆 A câștigat ${nume[r.castigator] || ''}!`)
    : { castig: '🏆 Ai câștigat!', pierdere: '🙂 De data asta a câștigat Kooli', egal: '🤝 Egalitate!' }[r.rezultat] || 'Gata!';
  const detalii = G.detalii ? G.detalii(s, { familie, nume, eu: (i) => !familie && i === 0 }) : [];
  if (!familie && r.intrebari) detalii.push(`Ai răspuns corect de ${r.corecte} din ${r.intrebari} ori.`);
  const t = familie ? VORBE.familie : r.rezultat === 'castig' ? VORBE.castig : r.rezultat === 'egal' ? VORBE.egal : VORBE.pierdere;
  const kooli = vorbitor(t);
  const insNoua = x.insigna > insignaInainte ? INSIGNE[x.insigna] : null;
  U.pagina(
    bara(`${G.icon} ${G.nume}`, () => meniu(c, st, G), bani(st.coins)),
    kooli,
    U.card(h('h2', { class: 'sj-final' }, titlu), ...detalii.map((d) => h('p', { class: 'sj-detaliu' }, d)),
      insNoua ? h('p', { class: 'sj-insigna-noua' }, `🎖️ Insignă nouă: ${insNoua.ic} ${insNoua.nume} la ${G.laJoc}!`) : null,
      r.bani ? h('p', { class: 'sj-castig' }, `+${r.bani} 💰 bănuți`) : !familie && st.platite_azi >= st.pe_zi ? h('p', { class: 'sj-mic' }, 'Bănuții din Școala jocurilor s-au terminat pe azi. Poți juca în continuare, de plăcere!') : null,
      h('div', { class: 'f-rand-btn' },
        h('button', { class: 'f-btn verde', type: 'button', onclick: () => (st.ramas === 0 ? U.gataPeAzi(c) : optiuni(c, st, G, p.opt.cu)) }, '🔁 Încă o partidă'),
        h('button', { class: 'f-btn alb', type: 'button', onclick: () => meniu(c, st, G) }, `${G.icon} Înapoi la ${G.laJoc}`))),
  );
  if (r.rezultat === 'castig' || insNoua) U.confetti?.();
  setTimeout(() => kooli.spune(t, r.rezultat === 'castig' ? 'bravo' : 'fericit'), 300);
}
